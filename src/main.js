(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d", { alpha: false });
  const positionLabel = document.getElementById("position");
  const joystick = document.getElementById("joystick");
  const knob = document.getElementById("joystick-knob");
  const actionButton = document.getElementById("action-button");
  const craftButton = document.getElementById("craft-button");
  const inventoryPanel = document.getElementById("inventory-panel");
  const inventoryText = document.getElementById("inventory-text");
  const craftPanel = document.getElementById("craft-panel");
  const messageLabel = document.getElementById("game-message");

  // Resolução lógica fixa: o navegador amplia o Canvas sem borrar os pixels.
  const VIEW_W = 480;
  const VIEW_H = 270;
  const TILE = 16;
  const MAP_W = 64;
  const MAP_H = 48;
  const WORLD_W = MAP_W * TILE;
  const WORLD_H = MAP_H * TILE;

  const player = {
    x: WORLD_W / 2,
    y: WORLD_H / 2,
    speed: 78,
    radius: 5,
    direction: 1
  };

  const camera = { x: 0, y: 0 };
  const keys = new Set();
  const touchInput = { x: 0, y: 0 };
  let lastTime = 0;
  let joystickPointer = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(VIEW_W * dpr);
    canvas.height = Math.round(VIEW_H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  // Gerador pseudoaleatório determinístico para manter o mapa igual entre sessões.
  function randomFrom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  const random = randomFrom(1705);
  const trees = [];
  const grassDetails = [];
  const rocks = [];
  const pickups = [];
  const inventory = { wood: 0, stone: 0, leaves: 0, grass: 0 };
  const tools = { hatchet: null, pickaxe: null };
  let messageTimer = 0;
  let currentTarget = null;
  const itemNames = { wood: "Madeira", stone: "Pedra", leaves: "Folhas", grass: "Grama" };

  for (let y = 0; y < MAP_H; y++) {
    for (let x = 0; x < MAP_W; x++) {
      if (random() > 0.91 && Math.hypot(x * TILE - player.x, y * TILE - player.y) > 42) {
        trees.push({
          x: x * TILE + 8,
          y: y * TILE + 8,
          shade: Math.floor(random() * 3)
        });
      } else if (random() > 0.78) {
        grassDetails.push({
          x: x * TILE + Math.floor(random() * 14),
          y: y * TILE + Math.floor(random() * 14),
          shade: Math.floor(random() * 3)
        });
      }
    }
  }

  // Recursos de chão: podem ser recolhidos sem ferramentas.
  for (let i = 0; i < 180; i++) {
    const x = 24 + random() * (WORLD_W - 48);
    const y = 24 + random() * (WORLD_H - 48);
    if (Math.hypot(x - player.x, y - player.y) < 48) continue;
    const roll = random();
    const type = roll < 0.25 ? "wood" : roll < 0.5 ? "stone" : roll < 0.75 ? "leaves" : "grass";
    pickups.push({ x, y, type, amount: type === "wood" || type === "stone" ? 1 : 2, active: true });
  }

  // Pequeno conjunto inicial perto do ponto de partida para permitir fabricar a primeira ferramenta.
  [
    ["wood", 1, -18, -12], ["wood", 1, 18, 12], ["wood", 1, -12, 20],
    ["stone", 1, 22, -18], ["stone", 1, -22, 8], ["stone", 1, 8, -24],
    ["grass", 2, 12, 26], ["grass", 2, -28, -18],
    ["leaves", 2, 28, 20], ["leaves", 2, -18, -28]
  ].forEach(([type, amount, dx, dy]) => {
    pickups.push({ x: player.x + dx, y: player.y + dy, type, amount, active: true });
  });

  for (let i = 0; i < 55; i++) {
    const x = 24 + random() * (WORLD_W - 48);
    const y = 24 + random() * (WORLD_H - 48);
    if (Math.hypot(x - player.x, y - player.y) < 70) continue;
    rocks.push({ x, y, active: true });
  }

  function drawWorld() {
    ctx.fillStyle = "#527b45";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    const startX = Math.max(0, Math.floor(camera.x / TILE));
    const startY = Math.max(0, Math.floor(camera.y / TILE));
    const endX = Math.min(MAP_W, Math.ceil((camera.x + VIEW_W) / TILE) + 1);
    const endY = Math.min(MAP_H, Math.ceil((camera.y + VIEW_H) / TILE) + 1);

    for (let ty = startY; ty < endY; ty++) {
      for (let tx = startX; tx < endX; tx++) {
        const variant = (tx * 13 + ty * 7) % 4;
        ctx.fillStyle = ["#527b45", "#567f48", "#507742", "#58814a"][variant];
        ctx.fillRect(tx * TILE - camera.x, ty * TILE - camera.y, TILE, TILE);
      }
    }

    for (const detail of grassDetails) {
      if (detail.x < camera.x - 2 || detail.y < camera.y - 2 ||
          detail.x > camera.x + VIEW_W || detail.y > camera.y + VIEW_H) continue;
      ctx.fillStyle = ["#719653", "#426c3b", "#83a65b"][detail.shade];
      ctx.fillRect(Math.floor(detail.x - camera.x), Math.floor(detail.y - camera.y), 2, 2);
    }

    // Recursos recolhíveis no chão.
    for (const node of pickups) {
      if (!node.active) continue;
      const sx = Math.floor(node.x - camera.x);
      const sy = Math.floor(node.y - camera.y);
      if (sx < -8 || sy < -8 || sx > VIEW_W + 8 || sy > VIEW_H + 8) continue;
      if (node.type === "wood") {
        ctx.fillStyle = "#8b6840"; ctx.fillRect(sx - 3, sy - 1, 7, 3);
        ctx.fillStyle = "#c39a5d"; ctx.fillRect(sx - 2, sy - 2, 4, 1);
      } else if (node.type === "stone") {
        ctx.fillStyle = "#8b9184"; ctx.fillRect(sx - 3, sy - 2, 6, 5);
        ctx.fillStyle = "#c1c6b8"; ctx.fillRect(sx - 2, sy - 2, 3, 2);
      } else if (node.type === "leaves") {
        ctx.fillStyle = "#a0b75b"; ctx.fillRect(sx - 3, sy - 2, 6, 4);
        ctx.fillStyle = "#d1d987"; ctx.fillRect(sx - 1, sy - 2, 2, 2);
      } else {
        ctx.fillStyle = "#9bb85a"; ctx.fillRect(sx - 2, sy - 3, 2, 6);
        ctx.fillRect(sx + 1, sy - 2, 2, 5);
      }
    }

    for (const rock of rocks) {
      if (!rock.active) continue;
      const sx = Math.floor(rock.x - camera.x);
      const sy = Math.floor(rock.y - camera.y);
      if (sx < -10 || sy < -10 || sx > VIEW_W + 10 || sy > VIEW_H + 10) continue;
      ctx.fillStyle = "#777f78";
      ctx.fillRect(sx - 6, sy - 4, 12, 8);
      ctx.fillStyle = "#aeb7a9";
      ctx.fillRect(sx - 3, sy - 4, 5, 3);
    }

    // Árvores desenhadas antes do personagem: o personagem pode passar visualmente à frente.
    for (const tree of trees) {
      const sx = Math.floor(tree.x - camera.x);
      const sy = Math.floor(tree.y - camera.y);
      if (sx < -24 || sy < -32 || sx > VIEW_W + 24 || sy > VIEW_H + 24) continue;
      const greens = ["#294e32", "#315a36", "#24462e"];
      ctx.fillStyle = "#493b2b";
      ctx.fillRect(sx - 2, sy + 1, 5, 10);
      ctx.fillStyle = greens[tree.shade];
      ctx.fillRect(sx - 8, sy - 8, 16, 12);
      ctx.fillRect(sx - 5, sy - 13, 10, 8);
      ctx.fillStyle = "#6e9650";
      ctx.fillRect(sx - 5, sy - 8, 4, 3);
      ctx.fillRect(sx + 2, sy - 3, 3, 2);
      ctx.fillStyle = "rgba(17, 35, 21, .22)";
      ctx.fillRect(sx - 8, sy + 9, 16, 3);
    }
  }

  function drawPlayer() {
    const x = Math.round(player.x - camera.x);
    const y = Math.round(player.y - camera.y);

    // Sombra
    ctx.fillStyle = "rgba(20, 39, 23, .35)";
    ctx.fillRect(x - 6, y + 5, 12, 3);

    // Brilho discreto do espírito
    ctx.fillStyle = "rgba(207, 239, 166, .12)";
    ctx.fillRect(x - 9, y - 12, 18, 22);

    // Corpo em pixel art provisório
    ctx.fillStyle = "#c5dda0";
    ctx.fillRect(x - 5, y - 8, 10, 12);
    ctx.fillRect(x - 7, y - 4, 14, 6);
    ctx.fillRect(x - 4, y + 3, 3, 4);
    ctx.fillRect(x + 1, y + 3, 3, 4);
    ctx.fillStyle = "#e6efc9";
    ctx.fillRect(x - 3, y - 10, 6, 3);
    ctx.fillStyle = "#263b2b";
    ctx.fillRect(x - 3, y - 3, 2, 2);
    ctx.fillRect(x + 2, y - 3, 2, 2);
    ctx.fillStyle = "#91b879";
    ctx.fillRect(x - 2, y + 1, 4, 1);
  }

  function updateCamera() {
    camera.x = Math.max(0, Math.min(WORLD_W - VIEW_W, player.x - VIEW_W / 2));
    camera.y = Math.max(0, Math.min(WORLD_H - VIEW_H, player.y - VIEW_H / 2));
  }

  function getMovement() {
    let x = touchInput.x;
    let y = touchInput.y;

    if (keys.has("ArrowLeft") || keys.has("a")) x -= 1;
    if (keys.has("ArrowRight") || keys.has("d")) x += 1;
    if (keys.has("ArrowUp") || keys.has("w")) y -= 1;
    if (keys.has("ArrowDown") || keys.has("s")) y += 1;

    const length = Math.hypot(x, y);
    if (length > 1) {
      x /= length;
      y /= length;
    }
    return { x, y };
  }

  function update(delta) {
    const movement = getMovement();
    player.x += movement.x * player.speed * delta;
    player.y += movement.y * player.speed * delta;

    player.x = Math.max(player.radius, Math.min(WORLD_W - player.radius, player.x));
    player.y = Math.max(player.radius, Math.min(WORLD_H - player.radius, player.y));

    if (movement.x < -0.1) player.direction = -1;
    if (movement.x > 0.1) player.direction = 1;

    updateCamera();
    positionLabel.textContent =
      Math.floor(player.x / TILE) + ", " + Math.floor(player.y / TILE);
    updateNearbyTarget();
    if (messageTimer > 0) {
      messageTimer -= delta;
      if (messageTimer <= 0) messageLabel.textContent = "";
    }
  }

  function showMessage(message) {
    messageLabel.textContent = message;
    messageTimer = 2.5;
  }

  function updateInventoryUI() {
    const lines = Object.keys(itemNames).map(key => itemNames[key] + ": " + inventory[key]);
    lines.push("Machadinha: " + (tools.hatchet ? tools.hatchet.durability + "/" + tools.hatchet.maxDurability : "não fabricada"));
    lines.push("Picareta: " + (tools.pickaxe ? tools.pickaxe.durability + "/" + tools.pickaxe.maxDurability : "não fabricada"));
    inventoryText.textContent = lines.join(String.fromCharCode(10));
  }

  function updateNearbyTarget() {
    let best = null;
    let bestDistance = 30;
    const candidates = [];
    for (const node of pickups) if (node.active) candidates.push({ kind: "pickup", node });
    for (const tree of trees) candidates.push({ kind: "tree", node: tree });
    for (const rock of rocks) if (rock.active) candidates.push({ kind: "rock", node: rock });
    for (const candidate of candidates) {
      const distance = Math.hypot(candidate.node.x - player.x, candidate.node.y - player.y);
      if (distance < bestDistance) { bestDistance = distance; best = candidate; }
    }
    currentTarget = best;
    actionButton.disabled = !best;
    if (!best) actionButton.textContent = "Nada por perto";
    else if (best.kind === "tree") actionButton.textContent = tools.hatchet ? "Cortar árvore" : "Precisa de machadinha";
    else if (best.kind === "rock") actionButton.textContent = tools.pickaxe ? "Quebrar rocha" : "Precisa de picareta";
    else actionButton.textContent = "Coletar " + itemNames[best.node.type];
  }

  function interact() {
    if (!currentTarget) return;
    const { kind, node } = currentTarget;
    if (kind === "pickup") {
      inventory[node.type] += node.amount;
      node.active = false;
      showMessage("+" + node.amount + " " + itemNames[node.type]);
    } else if (kind === "tree") {
      if (!tools.hatchet) { showMessage("Você precisa fabricar uma machadinha."); return; }
      inventory.wood += 6;
      damageTool("hatchet");
      trees.splice(trees.indexOf(node), 1);
      showMessage("+6 Madeira");
    } else if (kind === "rock") {
      if (!tools.pickaxe) { showMessage("Você precisa fabricar uma picareta."); return; }
      inventory.stone += 4;
      damageTool("pickaxe");
      node.active = false;
      showMessage("+4 Pedra");
    }
    updateInventoryUI();
    updateNearbyTarget();
  }

  function damageTool(id) {
    const tool = tools[id];
    if (!tool) return;
    tool.durability -= 1;
    if (tool.durability <= 0) {
      tools[id] = null;
      showMessage((id === "hatchet" ? "Machadinha" : "Picareta") + " quebrou!");
    }
  }

  function craftTool(id) {
    const recipe = id === "hatchet"
      ? { wood: 3, stone: 2, grass: 2 }
      : { wood: 3, stone: 3, grass: 2 };
    const name = id === "hatchet" ? "Machadinha" : "Picareta";
    if (tools[id]) { showMessage(name + " já está fabricada."); return; }
    const missing = Object.keys(recipe).filter(key => inventory[key] < recipe[key]);
    if (missing.length) {
      showMessage("Faltam materiais: " + missing.map(key => itemNames[key]).join(", "));
      return;
    }
    for (const key of Object.keys(recipe)) inventory[key] -= recipe[key];
    tools[id] = { name: name + " improvisada", durability: 20, maxDurability: 20 };
    updateInventoryUI();
    showMessage(name + " fabricada!");
    craftPanel.hidden = true;
  }

  function render() {
    drawWorld();
    drawPlayer();
  }

  function frame(timestamp) {
    const delta = Math.min((timestamp - lastTime) / 1000 || 0, 0.05);
    lastTime = timestamp;
    update(delta);
    render();
    requestAnimationFrame(frame);
  }

  function updateJoystick(event) {
    const rect = joystick.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxDistance = rect.width * 0.32;
    let dx = event.clientX - centerX;
    let dy = event.clientY - centerY;
    const distance = Math.hypot(dx, dy);

    if (distance > maxDistance) {
      dx = (dx / distance) * maxDistance;
      dy = (dy / distance) * maxDistance;
    }

    touchInput.x = dx / maxDistance;
    touchInput.y = dy / maxDistance;
    knob.style.left = "calc(50% + " + dx + "px)";
    knob.style.top = "calc(50% + " + dy + "px)";
  }

  function resetJoystick() {
    touchInput.x = 0;
    touchInput.y = 0;
    knob.style.left = "50%";
    knob.style.top = "50%";
    joystickPointer = null;
  }

  joystick.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    joystickPointer = event.pointerId;
    joystick.setPointerCapture(event.pointerId);
    updateJoystick(event);
  });

  joystick.addEventListener("pointermove", (event) => {
    if (event.pointerId === joystickPointer) updateJoystick(event);
  });

  joystick.addEventListener("pointerup", (event) => {
    if (event.pointerId === joystickPointer) resetJoystick();
  });

  joystick.addEventListener("pointercancel", resetJoystick);

  window.addEventListener("keydown", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (key === "e") interact();
    if (key === "i") inventoryPanel.hidden = !inventoryPanel.hidden;
    if (key === "c") craftPanel.hidden = !craftPanel.hidden;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(key)) {
      event.preventDefault();
    }
    keys.add(key);
  });

  window.addEventListener("keyup", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.delete(key);
  });

  window.addEventListener("blur", () => {
    keys.clear();
    resetJoystick();
  });

  actionButton.addEventListener("click", interact);
  craftButton.addEventListener("click", () => { craftPanel.hidden = !craftPanel.hidden; });
  document.getElementById("craft-hatchet").addEventListener("click", () => craftTool("hatchet"));
  document.getElementById("craft-pickaxe").addEventListener("click", () => craftTool("pickaxe"));
  document.getElementById("inventory-button").addEventListener("click", () => {
    inventoryPanel.hidden = !inventoryPanel.hidden;
  });
  document.getElementById("close-inventory").addEventListener("click", () => { inventoryPanel.hidden = true; });
  document.getElementById("close-craft").addEventListener("click", () => { craftPanel.hidden = true; });
  window.addEventListener("resize", resizeCanvas);

  updateInventoryUI();
  resizeCanvas();
  updateCamera();
  requestAnimationFrame(frame);
})();
