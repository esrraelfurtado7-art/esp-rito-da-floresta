"use strict";
// Uso: node tools/recortar-solo.cjs folha-de-solo.png
const sharp=require("sharp");
const assert=require("node:assert/strict");
const targets=[[44,73,49],[88,72,46],[37,62,48],[65,74,51]];
const size=32;
const mix=(a,b,t)=>a*(1-t)+b*t;
(async()=>{
  assert(process.argv.length===3,"Forneça a folha de solo.");
  const {width,height}=await sharp(process.argv[2]).metadata();
  const w=Math.floor(width/2), h=Math.floor(height/2);
  const atlas=Buffer.alloc(size*2*size*2*3);
  for(let n=0;n<4;n++){
    const x=n%2,y=n>>1;
    const raw=await sharp(process.argv[2])
      .extract({left:x*w+12,top:y*h+12,width:w-24,height:h-24})
      .removeAlpha().resize({width:size,height:size,fit:"fill",kernel:"nearest"}).raw().toBuffer();
    const means=[0,0,0];
    for(let i=0;i<raw.length;i++) means[i%3]+=raw[i]/(size*size);
    const texture=(a,b,c)=>raw[(b*size+a)*3+c];
    for(let ty=0;ty<size;ty++)for(let tx=0;tx<size;tx++){
      const ax=Math.max(0,1-Math.min(tx,size-1-tx)/5)*.5;
      const ay=Math.max(0,1-Math.min(ty,size-1-ty)/5)*.5;
      for(let c=0;c<3;c++){
        const p=mix(texture(tx,ty,c),texture(size-1-tx,ty,c),ax);
        const q=mix(texture(tx,size-1-ty,c),texture(size-1-tx,size-1-ty,c),ax);
        const detail=(mix(p,q,ay)-means[c])*.7;
        const v=Math.max(0,Math.min(255,targets[n][c]+detail));
        atlas[((y*size+ty)*size*2+x*size+tx)*3+c]=Math.round(v);
      }
    }
  }
  await sharp(atlas,{raw:{width:size*2,height:size*2,channels:3}}).png().toFile("assets/solo.png");
})().catch(e=>{console.error(e);process.exitCode=1;});
