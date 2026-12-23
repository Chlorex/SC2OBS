export const intersects=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
export function rectangle(tile,d){return tile.rect||{x:tile.x/d.columns*10000,y:tile.y/d.rows*10000,w:10000/d.columns,h:10000/d.rows};}
export function validRectangle(r){return r&&['x','y','w','h'].every(k=>Number.isFinite(r[k]))&&r.x>=0&&r.y>=0&&r.w>=100&&r.h>=100&&r.x+r.w<=10001&&r.y+r.h<=10001;}
export function fits(r,tiles,d,except){return validRectangle(r)&&!tiles.some(t=>t.id!==except&&intersects(r,rectangle(t,d)));}
export function firstSpace(tiles,d){for(let size of [2500,1250,625])for(let y=0;y+size<=10000;y+=size)for(let x=0;x+size<=10000;x+=size){const r={x,y,w:size,h:size};if(fits(r,tiles,d))return r;}return null;}
export function snapRectangle(value,width,height,step,edge){
 const r={...value},sx=step/width*10000,sy=step/height*10000,snap=(v,s)=>Math.round(v/s)*s;
 if(!edge){r.x=snap(r.x,sx);r.y=snap(r.y,sy);r.x=Math.max(0,Math.min(10000-r.w,r.x));r.y=Math.max(0,Math.min(10000-r.h,r.y));}
 else{if(edge.includes('w')){const right=r.x+r.w;r.x=Math.max(0,snap(r.x,sx));r.w=right-r.x;}if(edge.includes('n')){const bottom=r.y+r.h;r.y=Math.max(0,snap(r.y,sy));r.h=bottom-r.y;}if(edge.includes('e'))r.w=Math.min(10000,snap(r.x+r.w,sx))-r.x;if(edge.includes('s'))r.h=Math.min(10000,snap(r.y+r.h,sy))-r.y;}
 return r;
}
export function dockRectangle(value,tiles,d,id,width,height,step,edge){
 const r={...value},nearX=step/width*10000,nearY=step/height*10000;
 for(const tile of tiles){if(tile.id===id)continue;const o=rectangle(tile,d);
  if(r.y<o.y+o.h&&r.y+r.h>o.y){if(!edge){if(Math.abs(r.x+r.w-o.x)<nearX)r.x=o.x-r.w;else if(Math.abs(r.x-o.x-o.w)<nearX)r.x=o.x+o.w;}else{if(edge.includes('e')&&Math.abs(r.x+r.w-o.x)<nearX)r.w=o.x-r.x;if(edge.includes('w')&&Math.abs(r.x-o.x-o.w)<nearX){const right=r.x+r.w;r.x=o.x+o.w;r.w=right-r.x;}}}
  if(r.x<o.x+o.w&&r.x+r.w>o.x){if(!edge){if(Math.abs(r.y+r.h-o.y)<nearY)r.y=o.y-r.h;else if(Math.abs(r.y-o.y-o.h)<nearY)r.y=o.y+o.h;}else{if(edge.includes('s')&&Math.abs(r.y+r.h-o.y)<nearY)r.h=o.y-r.y;if(edge.includes('n')&&Math.abs(r.y-o.y-o.h)<nearY){const bottom=r.y+r.h;r.y=o.y+o.h;r.h=bottom-r.y;}}}
 }return r;
}
