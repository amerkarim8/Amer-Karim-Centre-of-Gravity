(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.CgLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('\u0627\u0643\u062a\u0628 '+label+' \u0631\u0642\u0645\u064b\u0627.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-6)return x.toExponential(4).replace(/^-/,'\u2212');return x.toFixed(4).replace(/0+$/,'').replace(/\.$/,'').replace(/^-/,'\u2212');}
function centroid(raw){
  const lines=String(raw).split('\n').map(l=>l.trim()).filter(Boolean);
  if(lines.length<2)throw Error('\u0623\u062f\u062e\u0644 \u0645\u0633\u062a\u0637\u064a\u0644\u064a\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060c \u0648\u0627\u062d\u062f\u064b\u0627 \u0645\u0646\u0647\u0645\u0627 \u064a\u0645\u0643\u0646 \u0642\u0637\u0639\u0647.');
  const parts=lines.map((line,i)=>{
    const tok=line.replace(/[\u060c;]/g,' ').split(/\s+/).filter(Boolean);
    if(tok.length!==5)throw Error('\u0627\u0644\u0633\u0637\u0631 '+(i+1)+': \u0627\u0643\u062a\u0628 \u0627\u0644\u0625\u0634\u0627\u0631\u0629 \u062b\u0645 \u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0627\u0631\u062a\u0641\u0627\u0639 \u062b\u0645 \u0625\u062d\u062f\u0627\u062b\u064a\u064a \u0627\u0644\u0631\u0643\u0646\u060c \u062e\u0645\u0633\u0629 \u0623\u0631\u0642\u0627\u0645.');
    let sign;const t0=tok[0];
    if(t0==='+')sign=1;else if(t0==='-'||t0==='\u2212')sign=-1;else throw Error('\u0627\u0644\u0633\u0637\u0631 '+(i+1)+': \u0627\u0628\u062f\u0623 \u0628\u0625\u0634\u0627\u0631\u0629 + \u0644\u0644\u062c\u0632\u0621 \u0627\u0644\u0645\u0636\u0627\u0641 \u0623\u0648 \u2212 \u0644\u0644\u062c\u0632\u0621 \u0627\u0644\u0645\u0642\u0637\u0648\u0639.');
    const w=num(tok[1],'\u0627\u0644\u0639\u0631\u0636'),h=num(tok[2],'\u0627\u0644\u0627\u0631\u062a\u0641\u0627\u0639'),x=num(tok[3],'\u0627\u0644\u0625\u062d\u062f\u0627\u062b\u064a \u0627\u0644\u0623\u0641\u0642\u064a'),y=num(tok[4],'\u0627\u0644\u0625\u062d\u062f\u0627\u062b\u064a \u0627\u0644\u0631\u0623\u0633\u064a');
    if(w<=0||h<=0)throw Error('\u0627\u0644\u0633\u0637\u0631 '+(i+1)+': \u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0627\u0631\u062a\u0641\u0627\u0639 \u064a\u062c\u0628 \u0623\u0646 \u064a\u0643\u0648\u0646\u0627 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631.');
    const area=sign*w*h;
    return {sign,w,h,x,y,area,cx:x+w/2,cy:y+h/2};
  });
  const area=parts.reduce((s,p)=>s+p.area,0);
  if(Math.abs(area)<1e-12)throw Error('\u0627\u0644\u0623\u062c\u0632\u0627\u0621 \u0627\u0644\u0645\u0642\u0637\u0648\u0639\u0629 \u062a\u0633\u0627\u0648\u064a \u0627\u0644\u0645\u0633\u0627\u062d\u0629 \u0643\u0644\u0647\u0627\u060c \u0641\u0644\u0627 \u062a\u0628\u0642\u0649 \u0635\u0641\u064a\u062d\u0629.');
  if(area<0)throw Error('\u0627\u0644\u0642\u0637\u0639 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0627\u0644\u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0645\u0636\u0627\u0641\u0629\u060c \u0641\u0631\u0627\u062c\u0639 \u0627\u0644\u0623\u062c\u0632\u0627\u0621.');
  const x=parts.reduce((s,p)=>s+p.area*p.cx,0)/area,y=parts.reduce((s,p)=>s+p.area*p.cy,0)/area;
  return {parts,area,x,y};
}
function stability(b,h,theta,mu){
  const B=num(b,'\u0639\u0631\u0636 \u0627\u0644\u0642\u0627\u0639\u062f\u0629'),H=num(h,'\u0627\u0631\u062a\u0641\u0627\u0639 \u0645\u0631\u0643\u0632 \u0627\u0644\u062b\u0642\u0644'),T=num(theta,'\u0632\u0627\u0648\u064a\u0629 \u0627\u0644\u0645\u064a\u0644'),M=num(mu,'\u0645\u0639\u0627\u0645\u0644 \u0627\u0644\u0627\u062d\u062a\u0643\u0627\u0643');
  if(B<=0||H<=0)throw Error('\u0639\u0631\u0636 \u0627\u0644\u0642\u0627\u0639\u062f\u0629 \u0648\u0627\u0631\u062a\u0641\u0627\u0639 \u0645\u0631\u0643\u0632 \u0627\u0644\u062b\u0642\u0644 \u064a\u062c\u0628 \u0623\u0646 \u064a\u0643\u0648\u0646\u0627 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631.');
  if(T<0||T>=90)throw Error('\u0632\u0627\u0648\u064a\u0629 \u0627\u0644\u0645\u064a\u0644 \u062a\u0643\u0648\u0646 \u0628\u064a\u0646 \u0635\u0641\u0631 \u06488\u0669 \u062f\u0631\u062c\u0629.');
  if(M<0)throw Error('\u0645\u0639\u0627\u0645\u0644 \u0627\u0644\u0627\u062d\u062a\u0643\u0627\u0643 \u0644\u0627 \u064a\u0643\u0648\u0646 \u0633\u0627\u0644\u0628\u064b\u0627.');
  const limit=B/(2*H),tanT=Math.tan(T*Math.PI/180),topples=tanT>limit+1e-12,slides=tanT>M+1e-12;
  let first='none';
  if(topples&&slides)first=Math.abs(limit-M)<1e-12?'both':(limit<M?'topple':'slide');
  else if(topples)first='topple';else if(slides)first='slide';
  return {limit,tan:tanT,topples,slides,first};
}
function hang(x,y){
  const X=num(x,'\u0627\u0644\u0628\u0639\u062f \u0627\u0644\u0623\u0641\u0642\u064a'),Y=num(y,'\u0627\u0644\u0628\u0639\u062f \u0627\u0644\u0631\u0623\u0633\u064a');
  if(X<0)throw Error('\u0627\u0644\u0628\u0639\u062f \u0627\u0644\u0623\u0641\u0642\u064a \u0644\u0627 \u064a\u0643\u0648\u0646 \u0633\u0627\u0644\u0628\u064b\u0627.');
  if(Y<=0)throw Error('\u0627\u0644\u0628\u0639\u062f \u0627\u0644\u0631\u0623\u0633\u064a \u064a\u062c\u0628 \u0623\u0646 \u064a\u0643\u0648\u0646 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631.');
  const turn=Math.atan2(X,Y)*180/Math.PI;
  return {turn,edge:90-turn};
}
return {centroid,stability,hang,fmt};
}));
