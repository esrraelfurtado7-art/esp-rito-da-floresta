(() => {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d", { alpha: false });
  const positionLabel = document.getElementById("position");
  const joystick = document.getElementById("joystick");
  const knob = document.getElementById("joystick-knob");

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

  window.addEventListener("resize", resizeCanvas);

  resizeCanvas();
  updateCamera();
  requestAnimationFrame(frame);
})();
