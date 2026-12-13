export function parseColor(input){
  if(typeof input!=='string') throw new RangeError('color must be a string');
  const s=input.trim().toLowerCase();
  const hex=s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if(hex){
    let h=hex[1];
    if(h.length===3) h=h.split('').map(c=>c+c).join('');
    return {r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16)};
  }
  const rgb=s.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/);
  if(rgb) return {r:Number(rgb[1]),g:Number(rgb[2]),b:Number(rgb[3])};
  throw new RangeError('expected #rgb, #rrggbb, or rgb(r,g,b)');
}
function luminance({r,g,b}){
  const f=v=>{const c=v/255;return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);};
  return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b);
}
export function contrastRatio(fg,bg){
  const l1=luminance(parseColor(fg)),l2=luminance(parseColor(bg));
  const [hi,lo]=l1>=l2?[l1,l2]:[l2,l1];
  return Math.round(((hi+0.05)/(lo+0.05))*100)/100;
}
export function checkContrast(fg,bg){
  const ratio=contrastRatio(fg,bg);
  return {ratio,aaNormal:ratio>=4.5,aaLarge:ratio>=3,aaaNormal:ratio>=7,aaaLarge:ratio>=4.5};
}
export function bestTextOn(bg){
  return contrastRatio('#000000',bg)>=contrastRatio('#ffffff',bg)?'#000000':'#ffffff';
}
