export const DIRS = [{x:1,y:0,name:'right'},{x:0,y:1,name:'down'},{x:-1,y:0,name:'left'},{x:0,y:-1,name:'up'}];
const key = p => `${p.x},${p.y}`;
export function neighbors(p, cols, rows) { return DIRS.map(d=>({x:p.x+d.x,y:p.y+d.y,dir:d})).filter(n=>n.x>=0&&n.y>=0&&n.x<cols&&n.y<rows); }
function flood(start, blocked, cols, rows) { const q=[start], seen=new Set([key(start)]); while(q.length){const p=q.shift(); for(const n of neighbors(p,cols,rows)){const k=key(n); if(!blocked.has(k)&&!seen.has(k)){seen.add(k);q.push(n);}}} return seen.size; }
export function chooseDirection({snake, apple, obstacles, cols, rows, previousDirection}) {
  const blocked = new Set([...snake.slice(0,-1), ...obstacles].map(key));
  const start=snake[0], target=apple, q=[{p:start,path:[]}], seen=new Set([key(start)]); let best=null;
  while(q.length){const cur=q.shift(); if(cur.p.x===target.x&&cur.p.y===target.y){best=cur.path;break;} for(const n of neighbors(cur.p,cols,rows)){const k=key(n); if(!blocked.has(k)&&!seen.has(k)){seen.add(k);q.push({p:n,path:[...cur.path,n.dir]});}}}
  const candidates = best?.length ? [best[0], ...DIRS.map(d=>d).filter(d=>d.name!==best[0].name)] : DIRS;
  let pick=null, score=-Infinity;
  for(const d of candidates){const p={x:start.x+d.x,y:start.y+d.y}; if(p.x<0||p.y<0||p.x>=cols||p.y>=rows||blocked.has(key(p))) continue; const area=flood(p,new Set([...blocked,key(p)]),cols,rows); const distance=Math.abs(p.x-target.x)+Math.abs(p.y-target.y); const repeat=previousDirection&&previousDirection.name===d.name?0.25:0; const s=area*3-distance*1.4-repeat; if(s>score){score=s;pick=d;}}
  return pick || previousDirection || DIRS[0];
}
export const pointKey=key;
