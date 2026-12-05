"use strict";
// Uso: node tools/recortar-sprites.cjs folha-personagem.png folha-floresta.png
// Requer "sharp" apenas para reprocessar as folhas, nunca para jogar.
const sharp = require("sharp");
const assert = require("node:assert/strict");

async function atlas(source, destination, cells, tile, character) {
  const {data, info:{width,height}}=await sharp(source).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const sprites=[];
  for (let row=0;row<cells;row++) for(let col=0;col<cells;col++){
    const x0=Math.round(col*width/cells), x1=Math.round((col+1)*width/cells);
    const y0=Math.round(row*height/cells), y1=Math.round((row+1)*height/cells);
    let left=x1, top=y1, right=x0-1,bottom=y0-1, foreground=0;
    for (let y=y0;y<y1;y++) for(let x=x0;x<x1;x++){
      const i=(y*width+x)*4;
      const [r,g,b,a]=[data[i],data[i+1],data[i+2],data[i+3]];
      if (a<128 || (r>55 && b>55 && r-g>20 && b-g>17 && b>=r*.62)) {data[i+3]=0;continue;}
      foreground++;
      left=Math.min(x,left);top=Math.min(y,top);right=Math.max(x,right);bottom=Math.max(y,bottom);
    }
    assert(foreground>(x1-x0)*(y1-y0)*.035, "Célula sem sprite: "+col+","+row);
    assert(left>x0 && right<x1-1 && top>y0 && bottom<y1-1, "Sprite cruza célula: "+col+","+row);
    const w=right-left+1,h=bottom-top+1;
    const bytes=Buffer.alloc(w*h*4);
    for(let j=0;j<h;j++) data.copy(bytes,j*w*4,((top+j)*width+left)*4,((top+j)*width+left+w)*4);
    sprites.push({row,col,w,h,bytes});
  }
  const common=28/Math.max(...sprites.map(s=>Math.max(s.w,s.h)));
  const composite=[];
  for(const {row,col,w,h,bytes} of sprites){
    const scale=character?common:Math.min(60/w,60/h);
    const sw=Math.round(w*scale), sh=Math.round(h*scale);
    const resized=await sharp(bytes,{raw:{width:w,height:h,channels:4}})
      .resize({width:sw,height:sh,fit:"fill",kernel:"nearest"}).png().toBuffer();
    composite.push({input:resized,left:col*tile+Math.floor((tile-sw)/2),top:row*tile+tile-3-sh});
  }
  await sharp({create:{width:cells*tile,height:cells*tile,channels:4,background:"#00000000"}})
    .composite(composite).png({palette:true,colours:128,dither:0}).toFile(destination);
}
(async()=>{
  assert(process.argv.length===4,"Forneça as duas folhas.");
  await atlas(process.argv[2],"assets/espirito.png",4,32,true);
  await atlas(process.argv[3],"assets/floresta.png",3,64,false);
})().catch(e=>{console.error(e);process.exitCode=1;});
