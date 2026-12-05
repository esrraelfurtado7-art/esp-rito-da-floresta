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
  let VIEW_W = 480;
  let VIEW_H = 270;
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
    face: "down", moving: false, step: 0, action: 0
  };

  const camera = { x: 0, y: 0 };
  const keys = new Set();
  const touchInput = { x: 0, y: 0 };
  let lastTime = 0;
  let joystickPointer = null;
  let clock = 0;
  let reduceMotion = false;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  reduceMotion = calm.matches;
  calm.addEventListener?.("change", event => { reduceMotion = event.matches; });
  const art = window.ForestArt;
  const ground = art.terrain(WORLD_W,WORLD_H);
  const particles = [];
  const motes = Array.from({length:32}, (_,i) => ({
    x:art.hash(i,i*5)*WORLD_W, y:art.hash(i*11,i)*WORLD_H, phase:i*.81
  }));

  function resizeCanvas() {
    const {width, height} = canvas.getBoundingClientRect();
    const scale = Math.max(width / 480, height / 460, .01);
    VIEW_W = Math.max(1, Math.round(width / scale));
    VIEW_H = Math.max(1, Math.round(height / scale));
    canvas.width = VIEW_W;
    canvas.height = VIEW_H;
    updateCamera();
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

  const isVisible = ({x,y}, pad=36) =>
    x >= camera.x-pad && x <= camera.x+VIEW_W+pad &&
    y >= camera.y-pad && y <= camera.y+VIEW_H+pad;

  function drawWorld() {
    const cx = Math.round(camera.x);
    const cy = Math.round(camera.y);
    ctx.drawImage(ground,cx,cy,VIEW_W,VIEW_H,0,0,VIEW_W,VIEW_H);
    for (const detail of grassDetails) {
      if (!isVisible(detail,16)) continue;
      const { x,y,shade } = detail;
      if (shade===2 && art.hash(x,y)>.45) {
        art.prop(ctx,art.hash(y,x)>.72?"fungi":"fern",x-cx,y-cy,15,15);
      } else {
        ctx.fillStyle=["#4b6540","#203926","#647447"][shade];
        ctx.fillRect(x-cx,y-cy,2,1);
      }
    }

    for (const node of pickups) {
      if (!node.active || !isVisible(node,14)) continue;
      const x=Math.round(node.x-cx), y=Math.round(node.y-cy);
      art.shadow(ctx,x,y+2,10,4);
      if (!art.prop(ctx,node.type,x,y,15,15)) {
        ctx.fillStyle={wood:"#bc9861",stone:"#aeb7a9",grass:"#92ac5d",leaves:"#d5b063"}[node.type];
        ctx.fillRect(x-3,y-2,6,4);
      }
    }

    if (currentTarget) {
      const {node,kind}=currentTarget;
      const x=Math.round(node.x-cx), y=Math.round(node.y-cy);
      const w=kind==="pickup"?8:12;
      ctx.strokeStyle="#e9d78e";
      ctx.globalAlpha=reduceMotion ? .8 : .68+Math.sin(clock*4)*.18;
      ctx.beginPath();ctx.ellipse(x,y+1,w,w*.45,0,0,Math.PI*2);ctx.stroke();
      ctx.globalAlpha=1;
    }

    const depth=[{kind:"player",node:player}];
    for (const node of trees) if(isVisible(node,62)) depth.push({kind:"tree",node});
    for (const node of rocks) if(node.active && isVisible(node)) depth.push({kind:"rock",node});
    depth.sort((a,b)=>a.node.y-b.node.y);
    for (const {kind,node} of depth) {
      const x=Math.round(node.x-cx),y=Math.round(node.y-cy);
      if (kind==="player") {
        if (!art.character(ctx,x,y,player.face,player.moving,player.step,player.action,reduceMotion?0:clock)) {
          art.shadow(ctx,x,y+1,12,4);
          ctx.fillStyle="#d6e3a2";ctx.fillRect(x-4,y-12,8,12);
          ctx.fillStyle="#7fa655";ctx.fillRect(x-7,y-15,14,6);
        }
      } else if(kind==="tree") {
        const variant=node.shade===2?"pine":"oak";
        const size=variant==="pine"?51:49+node.shade*6;
        art.shadow(ctx,x,y+2,27,7);
        if (!art.prop(ctx,variant,x,y,size,size)) {
          ctx.fillStyle="#453b2d";ctx.fillRect(x-2,y-12,5,14);
          ctx.fillStyle="#284f32";ctx.fillRect(x-10,y-29,20,20);
        }
      } else {
        art.shadow(ctx,x,y+2,24,6);
        if (!art.prop(ctx,"rock",x,y,29,29)) {
          ctx.fillStyle="#798477";ctx.fillRect(x-8,y-8,16,10);
        }
      }
    }

    if (!reduceMotion) {
      for (const mote of motes) {
        const x=Math.round(mote.x-cx+Math.sin(clock*.8+mote.phase)*12);
        const y=Math.round(mote.y-cy+Math.cos(clock*.65+mote.phase)*8);
        if(x<0||y<0||x>=VIEW_W||y>=VIEW_H) continue;
        const glow=(1+Math.sin(clock*1.7+mote.phase))/2;
        ctx.fillStyle=glow>.75?"#cad98c":"#6a8855";
        ctx.fillRect(x,y,glow>.75?2:1,1);
      }
      for (const p of particles) {
        ctx.globalAlpha=Math.min(1,p.life*3);
        ctx.fillStyle=p.color;
        ctx.fillRect(Math.round(p.x-cx),Math.round(p.y-cy),2,2);
      }
      ctx.globalAlpha=1;
    }
  }

  function burst(node,color) {
    if (reduceMotion) return;
    for (let i=0;i<8;i++) {
      const angle=i*Math.PI/4;
      particles.push({x:node.x,y:node.y-5,dx:Math.cos(angle)*25,dy:Math.sin(angle)*25-10,life:.45,color});
    }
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

    clock += delta;
    player.moving = Math.hypot(movement.x,movement.y) > .1;
    if (player.moving) {
      player.step += delta;
      if (Math.abs(movement.x)>Math.abs(movement.y)) player.face=movement.x<0?"left":"right";
      else player.face=movement.y<0?"up":"down";
    } else player.step=0;
    player.action = Math.max(0,player.action-delta);
    for (let i=particles.length-1;i>=0;i--) {
      const p=particles[i];
      p.life-=delta;
      if(p.life<=0) particles.splice(i,1);
      else {p.x+=p.dx*delta;p.y+=p.dy*delta;p.dy+=35*delta;}
    }

    updateCamera();
    const position = Math.floor(player.x / TILE) + ", " + Math.floor(player.y / TILE);
    if (positionLabel.textContent !== position) positionLabel.textContent = position;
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
    const scan = (list, kind) => {
      for (const node of list) {
        if (node.active === false) continue;
        const dx=node.x-player.x,dy=node.y-player.y;
        if(Math.abs(dx)>=bestDistance || Math.abs(dy)>=bestDistance) continue;
        const distance=Math.hypot(dx,dy);
        if(distance<bestDistance) { bestDistance=distance;best={kind,node}; }
      }
    };
    scan(pickups,"pickup");scan(trees,"tree");scan(rocks,"rock");
    currentTarget = best;
    if (actionButton.disabled === !!best) actionButton.disabled = !best;
    const label = !best ? "Nada por perto" : best.kind==="tree"
      ? (tools.hatchet?"Cortar árvore":"Precisa de machadinha") : best.kind==="rock"
      ? (tools.pickaxe?"Quebrar rocha":"Precisa de picareta") : "Coletar " + itemNames[best.node.type];
    if (actionButton.textContent !== label) actionButton.textContent = label;
  }

  function interact() {
    if (!currentTarget) return;
    const { kind, node } = currentTarget;
    if (kind === "pickup") {
      inventory[node.type] += node.amount;
      node.active = false;
      showMessage("+" + node.amount + " " + itemNames[node.type]);
      burst(node,"#d4ce79");
    } else if (kind === "tree") {
      if (!tools.hatchet) { showMessage("Você precisa fabricar uma machadinha."); return; }
      inventory.wood += 6;
      const broken = damageTool("hatchet");
      trees.splice(trees.indexOf(node), 1);
      showMessage(broken ? "+6 Madeira · Machadinha quebrou!" : "+6 Madeira");
      burst(node,"#c0925d");
    } else if (kind === "rock") {
      if (!tools.pickaxe) { showMessage("Você precisa fabricar uma picareta."); return; }
      inventory.stone += 4;
      const broken = damageTool("pickaxe");
      node.active = false;
      showMessage(broken ? "+4 Pedra · Picareta quebrou!" : "+4 Pedra");
      burst(node,"#b3c6bd");
    }
    player.action = .44;
    updateInventoryUI();
    updateNearbyTarget();
  }

  function damageTool(id) {
    const tool = tools[id];
    if (!tool) return false;
    tool.durability -= 1;
    if (tool.durability <= 0) {
      tools[id] = null;
      return true;
    }
    return false;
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
  joystick.addEventListener("lostpointercapture", (event) => { if (event.pointerId === joystickPointer) resetJoystick(); });

  window.addEventListener("keydown", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (key === "e" && !event.repeat) interact();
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
