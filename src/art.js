(() => {
  "use strict";

  function load(url) {
    const image = new Image();
    image.src = url;
    return image;
  }
  const hero = load("assets/espirito.png");
  const props = load("assets/floresta.png");
  const soil = load("assets/solo.png");
  const ready = (image) => image.complete && image.naturalWidth > 0;
  const cells = { oak:[0,0], pine:[1,0], rock:[2,0], wood:[0,1], stone:[1,1], grass:[2,1], leaves:[0,2], fungi:[1,2], fern:[2,2] };

  function hash(x, y) {
    return ((Math.imul(x + 337, 374761393) ^ Math.imul(y + 971, 668265263)) >>> 0) / 4294967296;
  }

  function terrain(width, height) {
    const layer = document.createElement("canvas");
    layer.width = width;
    layer.height = height;
    const ctx = layer.getContext("2d", { alpha: false });
    const grass = ["#263f2c","#2b462f","#2a442e","#304b32","#28412e"];
    const dirt = ["#414935","#444b35","#474b32","#484f36"];
    const path = (x) => height/2 + Math.sin((x-width/2)/68)*19 + Math.sin((x-width/2)/135)*17;
    for (let y=0;y<height;y+=8) {
      for (let x=0;x<width;x+=8) {
        const n=hash(x,y);
        const trail=Math.abs(y-path(x))<9+n*15 || Math.hypot((x-width/2)*.78,y-height/2)<35+n*11;
        const palette=trail?dirt:grass;
        ctx.fillStyle=palette[Math.floor(n*palette.length)];
        ctx.fillRect(x,y,8,8);
        if (n>.45) {
          ctx.fillStyle=trail?(n>.75?"#5c5840":"#383f30"):(n>.75?"#49623d":"#203c2a");
          ctx.fillRect(x+Math.floor(hash(y,x)*6),y+Math.floor(n*5),n>.75?3:2,1);
        }
      }
    }
    const paint = () => {
      const source = document.createElement("canvas");
      source.width = source.height = 64;
      const tileContext = source.getContext("2d", { willReadFrequently:true });
      tileContext.drawImage(soil,0,0);
      const tex = tileContext.getImageData(0,0,64,64).data;
      const out = ctx.createImageData(width,height);
      const dest = out.data;
      const pathY = Array.from({length:width}, (_,x)=>path(x));
      const rollX = Array.from({length:width},(_,x)=>Math.sin(x*.064)*3.9+Math.sin(x*.151)*2);
      const mossX = Array.from({length:width},(_,x)=>Math.sin(x*.021)*.22+Math.sin(x*.048)*.14);
      const smooth = (v) => (v<=0?0:v>=1?1:v*v*(3-2*v));
      for (let y=0;y<height;y++) {
        const mossY = Math.sin(y*.026)*.24+Math.cos(y*.071)*.12;
        for(let x=0;x<width;x++){
          const lateral=Math.abs(y-pathY[x])-rollX[x];
          const clearing=Math.hypot((x-width/2)*.77,y-height/2)-rollX[x];
          const distance=Math.min(lateral+22,clearing);
          const dirt=1-smooth((distance-27)/10);
          const edge=(1-dirt)*(1-smooth((distance-34)/13));
          const moss=(1-dirt-edge)*smooth((mossX[x]+mossY+.08)*1.5);
          const grass=1-dirt-edge-moss;
          const i=((y&31)*64+(x&31))*4;
          const j=(y*width+x)*4;
          const shade=1+mossX[x]*.12+mossY*.1;
          for(let c=0;c<3;c++) dest[j+c]=(tex[i+c]*grass+tex[i+128+c]*dirt+tex[i+8192+c]*moss+tex[i+8320+c]*edge)*shade;
          dest[j+3]=255;
        }
      }
      ctx.putImageData(out,0,0);
    };
    if (ready(soil)) paint();
    else soil.addEventListener("load",paint,{once:true});
    return layer;
  }

  function shadow(ctx,x,y,w,h) {
    ctx.fillStyle="#0c17139c";
    ctx.fillRect(x-w/2+2,y-h/2,w-4,h);
    ctx.fillRect(x-w/2,y-h/2+1,w,h-2);
  }

  function prop(ctx,key,x,y,w,h) {
    if (!ready(props)) return false;
    const [col,row] = cells[key];
    ctx.drawImage(props,col*64,row*64,64,64,Math.round(x-w/2),Math.round(y-h+4),w,h);
    return true;
  }

  function character(ctx,x,y,face,moving,time,action,idleTime) {
    if (!ready(hero)) return false;
    const row=action>0?3:face==="up"?2:face==="down"?0:1;
    const col=action>0?Math.min(3,Math.floor((.44-action)*10)):moving?Math.floor(time*9)%4:1;
    const mirror=face==="right" && action<=0;
    const bob=!moving && !action && Math.floor(idleTime*2)%4===3?1:0;
    shadow(ctx,x,y+1,19,4);
    ctx.save();
    ctx.translate(x,y+bob);
    if(mirror) ctx.scale(-1,1);
    ctx.drawImage(hero,Math.max(0,col)*32,row*32,32,32,-16,-29,32,32);
    ctx.restore();
    return true;
  }
  window.ForestArt = { terrain, shadow, prop, character, hash };
})();
