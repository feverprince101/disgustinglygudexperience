import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ParametricGeometry } from 'three/addons/geometries/ParametricGeometry.js';

/* ================= SETTINGS YOU CAN EDIT ================= */
const ARTIST = { telegram:'nubianme', phone:'+251966221480', phoneLabel:'+251 96 622 1480', email:'feverprince101@gmail.com',
  instagram:'https://www.instagram.com/disgustinglygud/', igdm:'https://ig.me/m/disgustinglygud', whatsapp:'https://wa.me/251966221480' };
// Prices, card pack and artwork descriptions live in settings.js (easy to edit)
const SET=window.COMPOUND_SETTINGS||{};
const CURRENCY=SET.currency||'Br';
const SCALE={A5:.30,A4:.40,A3:.52,A2:.66,A1:.82};
const SIZES=(SET.sizes||[{id:'A5',mm:'148 × 210 mm',print:500,frame:2000},{id:'A4',mm:'210 × 297 mm',print:900,frame:2500},{id:'A3',mm:'297 × 420 mm',print:1600,frame:3200},
  {id:'A2',mm:'420 × 594 mm',print:2800,frame:4000},{id:'A1',mm:'594 × 841 mm',print:4500,frame:5000}]).map(z=>({id:z.id,mm:z.mm,price:z.print,frame:z.frame,scale:SCALE[z.id]||.5}));
const CARD_PACK=SET.cardPack||{title:'Mini card pack',sub:'All 18 illustrations as small A6 cards',price:1200};
const DESC=SET.descriptions||{};
const PLACEHOLDER_PRICES=SET.pricesArePlaceholders!==false;

/* ================= ARTWORKS ================= */
const ART = [
  ['work-1','Evening Record',773/1024,'Digital work'], ['work-2','Two Player',778/1024,'Digital work'],
  ['work-3','Videobet',773/1024,'Digital work'],       ['work-4','The Hand',777/1024,'Digital work'],
  ['work-5','Whispers',774/1024,'Digital work'],       ['work-6','Gari',1024/716,'Digital work'],
  ['work-7','Morning Table',775/1024,'Digital work'],  ['work-8','White Crown',773/1024,'Digital work'],
  ['work-9','Blue Study',1024/854,'Digital work'],     ['work-10','Self, Framed',768/1024,'Digital work'],
  ['sketch-1','Shadow Study I',1017/1024,'Sketchbook'],['sketch-2','Shadow Study II',1017/1024,'Sketchbook'],
  ['sketch-3','Piano Page',1011/1024,'Sketchbook'],    ['sketch-4','Spike Head',826/1024,'Sketchbook'],
  ['sketch-5','Gallery Wall',1021/1024,'Sketchbook'],  ['sketch-6','Red Room',982/1024,'Sketchbook'],
  ['sketch-7','Can I Say Something?',1024/1013,'Sketchbook'], ['sketch-8','Living Room Shrine',1024/1016,'Sketchbook'],
].map(([f,t,a,k],i)=>({file:`sm/${f}.jpg`,key:f,title:(SET.titles||{})[f]||t,aspect:a,kind:k,i,found:false}));

const C = { ink:0x1d1410, cobalt:0x2f56b0, red:0xb5402a, ochre:0xd99a3a, sun:0xf3c56b, cream:0xf6e6c8,
  clay:0xa9542f, leaf:0x5f8a3a, leafDk:0x3f6a2e, skin:0x7a4a2e, skin2:0x5a3420, teal:0x2f8a7a, pink:0xe58a8a };
const rnd=(a,b)=>a+Math.random()*(b-a);
const angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const $=id=>document.getElementById(id);

/* ================= RENDERER ================= */
const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFShadowMap;
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x3f6fc4);
scene.fog=new THREE.Fog(0xf0b96a,60,122);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,400);
scene.add(new THREE.HemisphereLight(0xfff1d6,0x9a5a34,1.6));
const sunLight=new THREE.DirectionalLight(0xfff0d0,2.2);
sunLight.position.set(30,45,20); sunLight.castShadow=true; sunLight.shadow.mapSize.set(2048,2048); sunLight.shadow.bias=-.0006; sunLight.shadow.normalBias=.03;
Object.assign(sunLight.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:150}); scene.add(sunLight);
const envTex=new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer),.04).texture;

const grad=new THREE.DataTexture(new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),3,1);
grad.minFilter=grad.magFilter=THREE.NearestFilter; grad.needsUpdate=true;
const mats={};
function toon(color,map){ const k=color+'|'+(map?map.uuid:''); if(!mats[k]) mats[k]=new THREE.MeshToonMaterial({color,map,gradientMap:grad}); return mats[k]; }
const inkMat=new THREE.MeshBasicMaterial({color:C.ink,side:THREE.BackSide});
function mesh(geo,mat,outline=.05){ const m=new THREE.Mesh(geo,mat); m.castShadow=m.receiveShadow=true;
  if(outline){ const o=new THREE.Mesh(geo,inkMat); o.scale.setScalar(1+outline); o.raycast=()=>{}; m.add(o); } return m; }
function at(o,x,y,z){ o.position.set(x,y,z); return o; }

function canvasTex(w,h,draw,repeat){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; if(repeat){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...repeat);} return t; }
const groundTex=canvasTex(512,512,(g,w,h)=>{ g.fillStyle='#d4904f'; g.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){g.strokeStyle=['#c47c40','#dca064','#b86e38','#e2ad70'][i%4];g.lineWidth=rnd(1,3);g.globalAlpha=.55;
    const x=rnd(0,w),y=rnd(0,h);g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(-14,14),y+rnd(-4,4));g.stroke();}},[18,18]);
const thatchTex=canvasTex(256,256,(g,w,h)=>{ g.fillStyle='#e0a83c'; g.fillRect(0,0,w,h);
  for(let i=0;i<500;i++){g.strokeStyle=['#b87a24','#f0c45a','#9a6418','#f6d27a'][i%4];g.lineWidth=rnd(1,3);
    const x=rnd(0,w);g.beginPath();g.moveTo(x,rnd(-20,h));g.lineTo(x+rnd(-6,6),rnd(0,h+20));g.stroke();}
  g.fillStyle='#8a5a1a';for(let y=40;y<h;y+=64)g.fillRect(0,y,w,4);},[6,1]);
function wallTex(base,band,pattern){ return canvasTex(512,256,(g,w,h)=>{ g.fillStyle=base; g.fillRect(0,0,w,h);
  for(let i=0;i<260;i++){g.fillStyle='rgba(255,255,255,.08)';g.fillRect(rnd(0,w),rnd(0,h),rnd(2,10),rnd(1,4));g.fillStyle='rgba(0,0,0,.07)';g.fillRect(rnd(0,w),rnd(0,h),rnd(2,8),rnd(1,3));}
  g.fillStyle=band; g.fillRect(0,h*.78,w,h*.22);
  if(pattern){g.fillStyle=pattern;for(let x=0;x<w;x+=32){g.beginPath();g.moveTo(x,h*.78);g.lineTo(x+16,h*.7);g.lineTo(x+32,h*.78);g.fill();}}
  g.fillStyle='#1d1410'; g.fillRect(0,h*.77,w,3);},[3,1]); }
const walls=[wallTex('#2f56b0','#b5402a','#f3c56b'),wallTex('#c9824a','#7a3a1e','#f6e6c8'),wallTex('#f0dcb4','#2f56b0','#b5402a'),
  wallTex('#b5402a','#1d1410','#f3c56b'),wallTex('#d99a3a','#2f8a7a','#f6e6c8'),wallTex('#e7c79a','#a9542f',null)];
const rugTex=canvasTex(256,256,(g,w,h)=>{ g.fillStyle='#b5402a'; g.fillRect(0,0,w,h); g.strokeStyle='#f3c56b'; g.lineWidth=10; g.strokeRect(14,14,w-28,h-28);
  g.fillStyle='#2f56b0'; for(let y=50;y<h-40;y+=40) for(let x=50;x<w-40;x+=40){g.beginPath();g.moveTo(x,y-14);g.lineTo(x+14,y);g.lineTo(x,y+14);g.lineTo(x-14,y);g.fill();}});
const clothTex=(a,b)=>canvasTex(64,64,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle=b;for(let x=0;x<w;x+=16)g.fillRect(x,0,8,h);});
function signTex(text,bg='#f3c56b',fg='#1d1410',w=512,h=128,size=54){ return canvasTex(w,h,(g)=>{ g.fillStyle=bg; g.fillRect(0,0,w,h);
  g.strokeStyle='#1d1410'; g.lineWidth=8; g.strokeRect(4,4,w-8,h-8); g.fillStyle=fg;
  do{ g.font=`bold ${size}px "Noto Serif Ethiopic", Fraunces, serif`; size-=2; } while(g.measureText(text).width>w-36 && size>10);
  g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,w/2,h/2+4); }); }
function sign(parent,text,x,y,z,w=4,h=1,opts){ const t=signTex(text,...(opts||[]));
  [0,Math.PI].forEach(r=>{ const b=at(new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t})),x,y,z+(r?-.01:.01)); b.rotation.y=r; parent.add(b); }); }

/* ================= ILLUSTRATED PANORAMA WALL (the town keeps going) ================= */
function paintPanorama(){
  const W=4096,H=1160, cv=document.createElement('canvas'); cv.width=W; cv.height=H; const g=cv.getContext('2d');
  const rowOf=y=>(105-y)/110*H, base=rowOf(0), INK='#1d1410';
  const sk=g.createLinearGradient(0,0,0,base); sk.addColorStop(0,'#3f6fc4'); sk.addColorStop(.5,'#8fb8e6'); sk.addColorStop(.82,'#f3d9a0'); sk.addColorStop(1,'#f0b96a');
  g.fillStyle=sk; g.fillRect(0,0,W,H); g.lineJoin=g.lineCap='round';
  const wrap=(x,w,fn)=>{ fn(x); if(x-w<0) fn(x+W); if(x+w>W) fn(x-W); };
  wrap(700,200,x=>{ const cy=rowOf(48); g.strokeStyle='#f6d27a'; g.lineWidth=10;
    for(let a=0;a<12;a++){ const c=Math.cos(a/12*6.283),s=Math.sin(a/12*6.283); g.beginPath(); g.moveTo(x+c*105,cy+s*105); g.lineTo(x+c*150,cy+s*150); g.stroke(); }
    g.fillStyle='#fde9b6'; g.strokeStyle=INK; g.lineWidth=7; g.beginPath(); g.arc(x,cy,85,0,7); g.fill(); g.stroke(); });
  const cloud=(x,y,s)=>wrap(x,280*s,xx=>{ const cs=[[0,0,62],[68,-30,58],[140,-6,64],[70,20,52],[-62,16,48],[205,18,44],[-110,26,34]];
    g.lineWidth=8; g.strokeStyle=INK; cs.forEach(([a,b,r])=>{g.beginPath();g.arc(xx+a*s,y+b*s,r*s,0,7);g.stroke();});
    g.fillStyle='#fbf3e2'; cs.forEach(([a,b,r])=>{g.beginPath();g.arc(xx+a*s,y+b*s,r*s,0,7);g.fill();});
    g.fillStyle='rgba(143,184,230,.3)'; cs.forEach(([a,b,r])=>{g.beginPath();g.arc(xx+a*s+r*s*.12,y+b*s+r*s*.22,r*s*.7,0,7);g.fill();}); });
  for(let i=0;i<13;i++) cloud(i/13*W+rnd(-60,60), rnd(rowOf(78),rowOf(38)), rnd(.65,1.3));
  const ridge=(seed,amps)=>x=>amps.reduce((s,[k,a],i)=>s+Math.sin(x/W*Math.PI*2*k+seed*(i+1)*1.7)*a,0);
  function range(b,f,fill,flat,strata){ const Y=x=>{ let y=b+f(x); if(flat!=null) y=Math.max(y,flat); return y; };
    g.beginPath(); g.moveTo(0,H); for(let x=0;x<=W;x+=8) g.lineTo(x,Y(x)); g.lineTo(W,H); g.closePath(); g.fillStyle=fill; g.fill();
    if(strata){ g.save(); g.clip(); g.strokeStyle=strata; g.lineWidth=5; for(let y=flat-10;y<H;y+=26){ g.beginPath(); for(let x=0;x<=W;x+=40) g.lineTo(x,y+Math.sin(x*.01+y)*5); g.stroke(); } g.restore(); }
    g.lineWidth=7; g.strokeStyle=INK; g.beginPath(); for(let x=0;x<=W;x+=8) x?g.lineTo(x,Y(x)):g.moveTo(x,Y(x)); g.stroke(); }
  range(rowOf(26),ridge(1,[[3,95],[7,45],[13,22]]),'#8d9fd0');
  range(rowOf(15),ridge(2,[[2,80],[5,60],[11,26]]),'#b07a52',rowOf(21),'rgba(122,58,30,.35)');
  const hill=ridge(3,[[4,40],[9,25],[17,12]]);
  range(rowOf(6),hill,'#6f9a45');
  for(let i=0;i<120;i++){ const x=rnd(0,W),y=rowOf(6)+hill(x)+rnd(10,60);
    wrap(x,20,xx=>{ g.fillStyle=['#4f7a3a','#7f9a7a','#3f6a2e'][i%3]; g.strokeStyle=INK; g.lineWidth=4; g.beginPath(); g.ellipse(xx,y-30,10,30,0,0,7); g.fill(); g.stroke(); }); }
  const B=base+6;
  const tree=(x,o)=>{ g.lineWidth=5; g.strokeStyle=INK;
    if(o.k==='acacia'){ g.fillStyle='#5a3a22'; g.beginPath(); g.moveTo(x-6,B); g.lineTo(x-3,B-o.h); g.lineTo(x+3,B-o.h); g.lineTo(x+6,B); g.closePath(); g.fill(); g.stroke();
      g.fillStyle='#5f8a3a'; g.beginPath(); g.ellipse(x,B-o.h-8,o.w,15,0,0,7); g.fill(); g.stroke(); return; }
    const bl=[[0,-o.h,o.w*.45],[-o.w*.35,-o.h*.8,o.w*.36],[o.w*.35,-o.h*.78,o.w*.38],[0,-o.h*.68,o.w*.34]];
    g.fillStyle='#5a3a22'; g.fillRect(x-5,B-o.h*.7,10,o.h*.7); g.strokeRect(x-5,B-o.h*.7,10,o.h*.7);
    bl.forEach(([a,b,r])=>{g.beginPath();g.arc(x+a,B+b,r,0,7);g.stroke();}); g.fillStyle=o.c; bl.forEach(([a,b,r])=>{g.beginPath();g.arc(x+a,B+b,r,0,7);g.fill();}); };
  for(let tx=0;tx<W;tx+=rnd(70,190)){ if(Math.random()<.25) continue;
    const o=Math.random()<.35?{k:'acacia',h:rnd(50,85),w:rnd(50,85)}:{k:'round',h:rnd(60,100),w:rnd(55,85),c:['#9b6bd0','#5f8a3a','#4f7a3a','#7aa84a'][Math.floor(rnd(0,4))]};
    wrap(tx,(o.w||60)+20,x=>tree(x,o)); }
  const gg=g.createLinearGradient(0,B-2,0,H); gg.addColorStop(0,'#d99a55'); gg.addColorStop(1,'#f0b96a'); g.fillStyle=gg; g.fillRect(0,B-2,W,H-B+2);
  g.lineWidth=6; g.strokeStyle=INK; g.beginPath(); g.moveTo(0,B-2); g.lineTo(W,B-2); g.stroke();
  const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=THREE.RepeatWrapping; t.repeat.x=2; t.anisotropy=8; return t;
}
const pano=new THREE.Mesh(new THREE.CylinderGeometry(124,124,110,96,1,true),new THREE.MeshBasicMaterial({map:paintPanorama(),side:THREE.BackSide,fog:false}));
pano.position.y=50; scene.add(pano);

/* ================= WORLD ================= */
const colliders=[],mapItems=[],interactables=[];
const ground=mesh(new THREE.CircleGeometry(126,64),toon(0xffffff,groundTex),0); ground.rotation.x=-Math.PI/2; ground.castShadow=false; scene.add(ground);
function addInteract(o){ interactables.push(o); if(o.obj) o.obj.traverse(m=>m.userData.item=o); return o; }

function gojo(x,z,{r=3.2,h=2.6,wall=0,face=0}={}){
  const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=face;
  g.add(at(mesh(new THREE.CylinderGeometry(r,r*1.04,h,28),toon(0xffffff,walls[wall])),0,h/2,0));
  g.add(at(mesh(new THREE.ConeGeometry(r*1.35,r*1.15,28,1,true),new THREE.MeshToonMaterial({map:thatchTex,gradientMap:grad,side:THREE.DoubleSide}),.03),0,h+r*.55,0));
  const ring=at(mesh(new THREE.TorusGeometry(r*1.32,.12,6,28),toon(0x8a5a1a)),0,h-.02,0); ring.rotation.x=Math.PI/2; g.add(ring);
  g.add(at(mesh(new THREE.CylinderGeometry(.08,.08,1.3,6),toon(C.ink)),0,h+r*1.15+.4,0));
  g.add(at(mesh(new THREE.SphereGeometry(.22,10,8),toon(C.sun)),0,h+r*1.15+1.05,0));
  const door=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.9),new THREE.MeshBasicMaterial({color:0x140d09}));
  const da=Math.PI*.42; door.position.set(Math.sin(da)*(r+.03),.95,Math.cos(da)*(r+.03)); door.rotation.y=da; g.add(door);
  const st=mesh(new THREE.BoxGeometry(1.6,.18,.8),toon(C.clay)); st.position.set(Math.sin(da)*(r+.4),.09,Math.cos(da)*(r+.4)); st.rotation.y=da; g.add(st);
  scene.add(g); colliders.push({x,z,r:r+.5}); mapItems.push({type:'hut',x,z,r}); return g;
}

const loader=new THREE.TextureLoader(); const artMeshes=[]; let loaded=0;
const artTex=ART.map(a=>{ const done=()=>{ if(++loaded===ART.length) ready(); };
  const t=loader.load(a.file,done,undefined,done); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; });
function hangArt(art,parent,lx,ly,lz,ry,maxW=1.7,maxH=1.9){
  let w=maxW,h=w/art.aspect; if(h>maxH){h=maxH;w=h*art.aspect;}
  const grp=new THREE.Group(); grp.position.set(lx,ly,lz); grp.rotation.y=ry;
  grp.add(at(mesh(new THREE.BoxGeometry(w+.22,h+.22,.1),toon(C.ink),0),0,0,-.04));
  grp.add(at(mesh(new THREE.BoxGeometry(w+.12,h+.12,.11),toon(C.cream),0),0,0,-.03));
  grp.add(at(new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:artTex[art.i]})),0,0,.03));
  parent.add(grp); grp.updateWorldMatrix(true,false);
  const wp=new THREE.Vector3(); grp.getWorldPosition(wp);
  const n=new THREE.Vector3(0,0,1).applyQuaternion(grp.getWorldQuaternion(new THREE.Quaternion()));
  art.pos=wp.clone().addScaledVector(n,1.8); art.pos.y=0; art.mesh=grp; artMeshes.push(art); mapItems.push({type:'art',art});
  addInteract({type:'art',art,pos:art.pos,r:3.4,obj:grp,label:()=>`View “${art.title}”`});
}
function displayWall(x,z,face,art,color=C.cream){
  const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=face; scene.add(g);
  g.add(at(mesh(new THREE.BoxGeometry(2.6,3,.45),toon(color)),0,1.5,0));
  const cap=mesh(new THREE.CylinderGeometry(.55,.55,3,3,1,false,Math.PI/2),toon(0xffffff,thatchTex),.04); cap.rotation.z=Math.PI/2; g.add(at(cap,0,3.2,0));
  hangArt(art,g,0,1.55,.26,0,1.9,2.2); colliders.push({x,z,r:1.3});
}
function acacia(x,z,s=1){
  const g=new THREE.Group(); g.position.set(x,0,z); g.scale.setScalar(s); g.rotation.y=rnd(0,6);
  const t=mesh(new THREE.CylinderGeometry(.22,.38,4.2,7),toon(0x5a3a22)); t.position.y=2.1; t.rotation.z=.08; g.add(t);
  const b1=mesh(new THREE.CylinderGeometry(.1,.16,2.2,6),toon(0x5a3a22)); b1.position.set(.7,4.3,0); b1.rotation.z=-.7; g.add(b1);
  const b2=mesh(new THREE.CylinderGeometry(.1,.16,2,6),toon(0x5a3a22)); b2.position.set(-.6,4.2,.2); b2.rotation.z=.75; g.add(b2);
  [[0,5.2,0,3.6],[1.6,5,.3,2.2],[-1.5,4.9,-.2,2.3]].forEach(([a,b,c,r],i)=>{ const cn=mesh(new THREE.SphereGeometry(r,10,6),toon(i?C.leafDk:C.leaf)); cn.scale.y=.28; cn.position.set(a,b,c); g.add(cn); });
  scene.add(g); colliders.push({x,z,r:.7*s}); mapItems.push({type:'tree',x,z});
}
function bush(x,z){ const b=mesh(new THREE.SphereGeometry(rnd(.5,.9),8,6),toon([C.leaf,C.leafDk,0x7a9a3a][Math.floor(rnd(0,3))]),.06); b.scale.y=.7; at(b,x,.35,z); scene.add(b); }

/* -------- people -------- */
function person({shirt=C.cream,pants=C.ink,skin=C.skin,hair='afro',netela=false,dress=false}={}){
  const g=new THREE.Group(); const legL=new THREE.Group(),legR=new THREE.Group();
  [legL,legR].forEach((l,i)=>{ l.position.set(i?-.14:.14,.95,0); l.add(at(mesh(new THREE.CylinderGeometry(.1,.09,.95,6),toon(pants),.06),0,-.47,0));
    l.add(at(mesh(new THREE.BoxGeometry(.18,.1,.3),toon(C.ink),.05),0,-.95,.06)); g.add(l); });
  const body=dress?mesh(new THREE.CylinderGeometry(.24,.48,1.4,10),toon(shirt),.05):mesh(new THREE.CylinderGeometry(.27,.24,.8,10),toon(shirt),.05);
  body.position.y=dress?1.05:1.35; g.add(body);
  if(dress){ g.add(at(mesh(new THREE.CylinderGeometry(.485,.49,.14,10),toon(C.cobalt),.03),0,.42,0)); legL.visible=legR.visible=false; }
  const armL=new THREE.Group(),armR=new THREE.Group();
  [armL,armR].forEach((a,i)=>{ a.position.set(i?-.36:.36,1.68,0); a.add(at(mesh(new THREE.CylinderGeometry(.075,.065,.72,6),toon(shirt),.07),0,-.36,0));
    a.add(at(mesh(new THREE.SphereGeometry(.08,6,6),toon(skin),.06),0,-.74,0)); g.add(a); });
  g.add(at(mesh(new THREE.CylinderGeometry(.08,.09,.14,6),toon(skin),.06),0,1.8,0));
  const head=mesh(new THREE.SphereGeometry(.24,14,12),toon(skin),.06); head.position.y=2.05; head.scale.set(.92,1.08,.95); g.add(head);
  [-.08,.08].forEach(x=>head.add(at(new THREE.Mesh(new THREE.SphereGeometry(.03,6,6),new THREE.MeshBasicMaterial({color:C.ink})),x,.02,.22)));
  if(hair==='afro'){ head.add(at(mesh(new THREE.SphereGeometry(.31,10,8),toon(C.ink),.03),0,.12,-.04)); }
  if(hair==='short'){ head.add(at(mesh(new THREE.SphereGeometry(.255,10,8,0,Math.PI*2,0,Math.PI*.5),toon(C.ink),.03),0,.03,-.01)); }
  if(hair==='locs'){ for(let i=0;i<14;i++){const a=i/14*Math.PI*2; const l=mesh(new THREE.CylinderGeometry(.035,.03,.5,4),toon(C.ink),0);
    l.position.set(Math.sin(a)*.2,-.05,Math.cos(a)*.2-.04); if(Math.cos(a)>.6){ l.position.y=.18; l.scale.y=.3; } head.add(l);} head.add(at(mesh(new THREE.SphereGeometry(.25,8,6),toon(C.ink),0),0,.08,-.03)); }
  if(hair==='white'){ const w=mesh(new THREE.SphereGeometry(.26,10,8),toon(0xf4f1ea),.04); w.scale.y=.6; head.add(at(w,0,.1,-.03)); }
  if(netela||hair==='netela'){ const nm=new THREE.MeshToonMaterial({color:0xf6f1e4,gradientMap:grad,side:THREE.DoubleSide});
    g.add(at(mesh(new THREE.ConeGeometry(.55,1.3,12,1,true),nm,.04),0,1.55,0));
    head.add(at(mesh(new THREE.SphereGeometry(.29,10,8,0,Math.PI*2,0,Math.PI*.6),nm,.04),0,.02,-.02)); }
  g.userData={legL,legR,armL,armR,head,phase:rnd(0,6),waveT:0};
  g.traverse(o=>{ if(o.isMesh) o.castShadow=true; }); return g;
}
function animatePerson(p,speed,t,dt){
  const u=p.userData, s=Math.sin(t*10*Math.min(speed,1.6)+u.phase)*Math.min(speed,1)*.7;
  u.legL.rotation.x=s; u.legR.rotation.x=-s; u.armL.rotation.x=-s*.8; u.armR.rotation.x=s*.8; u.armR.rotation.z=0;
  if(speed<.05) u.head.rotation.y=Math.sin(t*.7+u.phase)*.35;
  if(u.seated) u.legL.rotation.x=u.legR.rotation.x=-1.4;
  if(u.waveT>0){ u.waveT-=dt; u.armR.rotation.x=0; u.armR.rotation.z=-2.6+Math.sin(t*14)*.35; }
}

/* -------- market stalls -------- */
const villagers=[];
function stall(x,z,face,cloth){
  const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=face; scene.add(g);
  [[-1.4,-1],[1.4,-1],[-1.4,1],[1.4,1]].forEach(([a,b])=>g.add(at(mesh(new THREE.CylinderGeometry(.07,.08,2.6,5),toon(0x6a4426)),a,1.3,b)));
  const roof=mesh(new THREE.BoxGeometry(3.4,.08,2.6),toon(0xffffff,cloth),.04); roof.position.y=2.65; roof.rotation.x=-.12; g.add(roof);
  g.add(at(mesh(new THREE.BoxGeometry(3,.15,1.2),toon(0x8a5a32)),0,.9,.3));
  g.add(at(mesh(new THREE.BoxGeometry(3,.85,.1),toon(0x6a4426)),0,.45,.88));
  return g;
}
function goods(g,x){ const cols=[C.red,C.sun,0xe07a2a,C.leaf,0x7a3a1e,C.cream];
  for(let i=0;i<5;i++){ const px=-1.15+i*.58;
    g.add(at(mesh(new THREE.CylinderGeometry(.24,.17,.16,10),toon([C.ochre,0x9a6a3a][i%2]),.06),px,1.05,.3));
    g.add(at(mesh(new THREE.ConeGeometry(.22,.28,10),toon(cols[(i+Math.floor(x))%cols.length]),.05),px,1.26,.3)); }
  g.add(at(mesh(new THREE.CylinderGeometry(.3,.4,.6,12),toon(0xffffff,clothTex('#d99a3a','#b5402a')),.05),1.9,.3,.9));
  g.add(at(mesh(new THREE.ConeGeometry(.35,.5,12),toon(0xffffff,clothTex('#2f56b0','#f3c56b')),.05),1.9,.85,.9)); }
function seller(g){ const s=person({shirt:[C.cobalt,C.teal,C.pink,C.red][Math.floor(rnd(0,4))],dress:Math.random()<.6,netela:Math.random()<.5}); s.position.set(0,0,-.5); g.add(s); villagers.push(s); return s; }

/* ================= LAYOUT ================= */
[-2.6,-1.9,-1.15,-.4,.35,1.1,1.85,2.55].forEach((a,i)=>{
  const x=Math.cos(a)*24,z=Math.sin(a)*24, hut=gojo(x,z,{wall:i%walls.length,face:Math.atan2(-x,-z),r:rnd(3,3.6)});
  hangArt(ART[i],hut,0,1.4,hut.children[0].geometry.parameters.radiusTop+.08,0,1.9,2.0);
});
displayWall(-9,-6,.5,ART[8]); displayWall(9,-7,-.5,ART[9],0xe7c79a); displayWall(-3,-13,0,ART[10],0xf0dcb4); displayWall(4,-14,-.1,ART[11]);
acacia(-12,9,1.5);

/* -------- the shiny brown Beetle in the middle -------- */
/* -------- the Beetle: copper brown like the street photo, matte -------- */
const BODY_COL=0x8c4a22;                       // copper / caramel brown from the reference
const chrome=toon(0xdcd6cc);
const CAR={x:0,z:0,rot:.6};
const beetle=new THREE.Group(); beetle.position.set(CAR.x,0,CAR.z); beetle.rotation.y=CAR.rot; scene.add(beetle);
{ // one continuous side silhouette (z → roof height), rear → front: low engine lid, high round roof, steep windscreen, short sloping hood
  const prof=new THREE.SplineCurve([[-2.1,.5],[-2.0,.66],[-1.75,.86],[-1.35,1.08],[-.95,1.3],[-.45,1.45],[0,1.5],[.35,1.47],[.62,1.3],[.9,1.02],[1.3,.95],[1.7,.88],[1.95,.74],[2.1,.5]]
    .map(([z,h])=>new THREE.Vector2(z,h)));
  const pts=prof.getPoints(400);
  const H=z=>{ for(let i=1;i<pts.length;i++) if(pts[i].x>=z){ const a=pts[i-1],b=pts[i],t=(z-a.x)/((b.x-a.x)||1); return a.y+(b.y-a.y)*t; } return pts[pts.length-1].y; };
  const Y0=.36, MID=.82, N=2.6, L=2.1;
  const halfW=z=>.76*Math.pow(Math.max(0,1-Math.pow(Math.abs(z)/L,6)),1/3);      // blunt, rounded nose and tail in plan view
  const se=c=>Math.sign(c)*Math.pow(Math.abs(c),2/N);                             // soft-box cross-section
  const geo=new ParametricGeometry((u,v,target)=>{ const z=-L+u*2*L, top=Math.max(H(z),MID+.02), th=-v*Math.PI*2;
    const cx=se(Math.cos(th)), sy=se(Math.sin(th));
    const y=sy>=0?MID+sy*(top-MID):MID+sy*(MID-Y0);
    const tumble=sy>0?1-.3*Math.pow(sy,1.6)*Math.min(1,(top-MID)/.5):1;           // cabin narrows towards the roof
    target.set(cx*halfW(z)*tumble,y,z); },150,72);
  // paint windows straight onto the body: split side windows, windscreen, small rear window
  const pos=geo.attributes.position, col=new Float32Array(pos.count*3), cB=new THREE.Color(BODY_COL), cG=new THREE.Color(0x26323a);
  for(let i=0;i<pos.count;i++){ const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),top=H(z);
    const side=y>1.04&&y<top-.1&&z>-1.02&&z<.6&&!(z>-.22&&z<-.12);
    const front=z>=.6&&z<.9&&y>1.0&&Math.abs(x)<.52;
    const rear=z<-1.02&&z>-1.38&&y>1.02&&Math.abs(x)<.36;
    const c=(side||front||rear)?cG:cB; col[i*3]=c.r; col[i*3+1]=c.g; col[i*3+2]=c.b; }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.computeVertexNormals();
  beetle.add(mesh(geo,new THREE.MeshToonMaterial({vertexColors:true,gradientMap:grad}),.022));
  // separate round fenders, wheels with chrome hubcaps
  const fenderMat=new THREE.MeshToonMaterial({color:BODY_COL,gradientMap:grad,side:THREE.DoubleSide});
  [[1.32,.78],[-1.36,.84]].forEach(([fz,rz])=>[-1,1].forEach(sx=>{
    const f=mesh(new THREE.SphereGeometry(1,26,12,0,Math.PI*2,0,Math.PI/2),fenderMat,.04); f.scale.set(.3,.6,rz); f.position.set(sx*.7,.36,fz); beetle.add(f);
    const tire=mesh(new THREE.CylinderGeometry(.37,.37,.24,22),toon(0x15100c),.03); tire.rotation.z=Math.PI/2; beetle.add(at(tire,sx*.76,.37,fz));
    const hub=mesh(new THREE.CylinderGeometry(.21,.21,.26,18),chrome,.02); hub.rotation.z=Math.PI/2; beetle.add(at(hub,sx*.77,.37,fz));
    const cap=mesh(new THREE.SphereGeometry(.12,12,8),chrome,.03); cap.scale.x=.4; beetle.add(at(cap,sx*.9,.37,fz)); }));
  [-1,1].forEach(sx=>{
    const hl=mesh(new THREE.CylinderGeometry(.14,.15,.16,18),chrome,.05); hl.rotation.x=Math.PI/2; beetle.add(at(hl,sx*.7,.8,1.84));            // upright headlights on the fenders
    const lens=new THREE.Mesh(new THREE.CircleGeometry(.11,18),new THREE.MeshBasicMaterial({color:0xfff3cf})); beetle.add(at(lens,sx*.7,.8,1.925));
    const tl=mesh(new THREE.SphereGeometry(.1,12,8),toon(C.red),.06); tl.scale.set(.7,1.3,.6); beetle.add(at(tl,sx*.72,.78,-1.95));             // tail lights
    beetle.add(at(mesh(new THREE.BoxGeometry(.24,.06,1.1),toon(0x22201e),.05),sx*.84,.34,-.02));                                                 // running boards
    beetle.add(at(mesh(new THREE.BoxGeometry(.03,.04,.16),chrome,.08),sx*.735,.95,-.4));                                                         // door handles
    const hornL=mesh(new THREE.SphereGeometry(.07,10,8),chrome,.06); hornL.scale.set(1,.6,.4); beetle.add(at(hornL,sx*.42,.6,2.02)); });
  const mirrorArm=mesh(new THREE.CylinderGeometry(.015,.015,.18,5),chrome,.1); mirrorArm.rotation.z=Math.PI/2.4; beetle.add(at(mirrorArm,-.8,1.05,.5));
  { const m=mesh(new THREE.CylinderGeometry(.07,.07,.03,12),chrome,.08); m.rotation.x=Math.PI/2; beetle.add(at(m,-.88,1.1,.5)); }
  // chrome blade bumpers with overriders
  [1,-1].forEach(sz=>{ beetle.add(at(mesh(new THREE.BoxGeometry(1.75,.1,.1),chrome,.05),0,.46,sz*2.16));
    [-.42,.42].forEach(x=>beetle.add(at(mesh(new THREE.BoxGeometry(.07,.3,.08),chrome,.06),x,.55,sz*2.17)));
    [-.8,.8].forEach(x=>beetle.add(at(mesh(new THREE.BoxGeometry(.08,.08,.25),chrome,.05),x,.46,sz*2.05))); });
  // engine-lid vents and plate at the back, hood trim at the front
  for(let i=0;i<4;i++){ const v=mesh(new THREE.BoxGeometry(.34,.025,.03),toon(0x2a1a10),0); v.rotation.x=-.75; beetle.add(at(v,0,.97-i*.05,-1.72-i*.045)); }
  const plate=new THREE.Mesh(new THREE.PlaneGeometry(.5,.26),new THREE.MeshBasicMaterial({map:signTex('ኢት AA · 2-0026','#f6f1e4','#1d3f8a',256,128,30)}));
  plate.rotation.y=Math.PI; plate.rotation.x=-.25; beetle.add(at(plate,0,.66,-2.07));
  const trim=mesh(new THREE.BoxGeometry(.04,.02,.8),chrome,0); trim.rotation.x=.12; beetle.add(at(trim,0,.955,1.5));
  beetle.traverse(o=>{ if(o.isMesh) o.castShadow=true; }); }
colliders.push({x:CAR.x,z:CAR.z,r:2.4}); mapItems.push({type:'car',x:CAR.x,z:CAR.z});
addInteract({type:'car',pos:new THREE.Vector3(CAR.x+Math.cos(CAR.rot)*3.3,0,CAR.z-Math.sin(CAR.rot)*3.3),r:3.6,obj:beetle,label:()=>'Honk the Beetle'});

/* -------- MARKET -------- */
const MK={x:40,z:4};
const cloths=[clothTex('#b5402a','#f3c56b'),clothTex('#2f56b0','#f6e6c8'),clothTex('#2f8a7a','#f3c56b'),clothTex('#e58a8a','#f6e6c8')];
[[MK.x-4,MK.z-8,0],[MK.x+4,MK.z-8,0],[MK.x-4,MK.z+8,Math.PI],[MK.x+4,MK.z+8,Math.PI]].forEach(([x,z,f],i)=>{
  const g=stall(x,z,f,cloths[i]); goods(g,x); seller(g); colliders.push({x,z,r:2}); mapItems.push({type:'stall',x,z}); });
displayWall(MK.x-9,MK.z-3,Math.PI/2,ART[12],0xf0dcb4); displayWall(MK.x-9,MK.z+3,Math.PI/2,ART[13]);
displayWall(MK.x,MK.z-13,0,ART[14],0xe7c79a); displayWall(MK.x,MK.z+13,Math.PI,ART[15]);
{ const b=new THREE.Group(); b.position.set(MK.x-12,0,MK.z); b.rotation.y=Math.PI/2; scene.add(b);
  [-2.2,2.2].forEach(x=>b.add(at(mesh(new THREE.CylinderGeometry(.1,.12,4,6),toon(0x6a4426)),x,2,0))); sign(b,'ገበያ · MARKET',0,3.6,0,4.2,1.05);
  colliders.push({x:MK.x-12,z:MK.z+2.2,r:.3},{x:MK.x-12,z:MK.z-2.2,r:.3}); }
mapItems.push({type:'label',x:MK.x,z:MK.z,text:'Market'});

/* -------- PRINT SHOP stand -------- */
{ const x=MK.x+11,z=MK.z, g=stall(x,z,-Math.PI/2,clothTex('#f3c56b','#1d1410')); g.scale.set(1.3,1.15,1.2);
  const board=new THREE.Group(); board.position.set(0,1.75,-1.05); g.add(board);
  board.add(at(mesh(new THREE.BoxGeometry(2.9,1.45,.08),toon(0x8a5a32),.03),0,0,0));
  ART.forEach((a,i)=>{ const col=i%6,row=Math.floor(i/6),rz=rnd(-.06,.06);
    const bd=new THREE.Mesh(new THREE.PlaneGeometry(.42,.46),new THREE.MeshBasicMaterial({color:0xffffff})); bd.position.set(-1.15+col*.46,.44-row*.44,.045); bd.rotation.z=rz; board.add(bd);
    const card=new THREE.Mesh(new THREE.PlaneGeometry(.36,.4),new THREE.MeshBasicMaterial({map:artTex[i]})); card.position.set(-1.15+col*.46,.44-row*.44,.05); card.rotation.z=rz; board.add(card); });
  g.add(at(mesh(new THREE.CylinderGeometry(.35,.3,.5,12),toon(0xffffff,clothTex('#d99a3a','#b5402a')),.05),1.95,.25,.6));
  for(let i=0;i<5;i++){ const r=mesh(new THREE.CylinderGeometry(.06,.06,.9,8),toon([0xf6f1e4,C.sun,C.pink,0x9ad0c2,0xf6f1e4][i]),.08); r.position.set(1.85+rnd(-.12,.12),.7,.6+rnd(-.12,.12)); r.rotation.set(rnd(-.2,.2),0,rnd(-.25,.25)); g.add(r); }
  const sb=new THREE.Mesh(new THREE.PlaneGeometry(.92,.68),new THREE.MeshBasicMaterial({color:C.ink})); sb.position.set(-.6,1.15,.45); sb.rotation.x=-.5; g.add(sb);
  const sample=new THREE.Mesh(new THREE.PlaneGeometry(.8,.56),new THREE.MeshBasicMaterial({map:artTex[5]})); sample.position.set(-.6,1.16,.46); sample.rotation.x=-.5; g.add(sample);
  const s=seller(g); s.position.set(.6,0,-.4);
  const sg=new THREE.Group(); sg.position.set(0,3.55,1.25); g.add(sg); sign(sg,'ህትመት · PRINT SHOP',0,0,0,3.4,.8,['#1d1410','#f3c56b']);
  colliders.push({x,z,r:2.6}); mapItems.push({type:'shop',x,z}); mapItems.push({type:'label',x,z:z-5,text:'Prints'});
  addInteract({type:'shop',pos:new THREE.Vector3(x-3.8,0,z),r:3.6,obj:g,label:()=>'Browse the Print Shop'}); }

/* -------- COFFEE CEREMONY -------- */
const CF={x:-38,z:6};
acacia(CF.x-4,CF.z-3,1.3);
const rug=new THREE.Mesh(new THREE.PlaneGeometry(5,5),toon(0xffffff,rugTex)); rug.rotation.x=-Math.PI/2; rug.position.set(CF.x,.02,CF.z); rug.receiveShadow=true; scene.add(rug);
for(let i=0;i<160;i++){ const a=rnd(0,6.28),r=rnd(0,2.6); const gr=new THREE.Mesh(new THREE.PlaneGeometry(.04,rnd(.2,.4)),new THREE.MeshBasicMaterial({color:i%2?0x5f8a3a:0x7aa84a,side:THREE.DoubleSide}));
  gr.position.set(CF.x+Math.cos(a)*r,.12,CF.z+Math.sin(a)*r); gr.rotation.set(rnd(-.4,.4),rnd(0,3),rnd(-.4,.4)); scene.add(gr); }
scene.add(at(mesh(new THREE.BoxGeometry(1.4,.35,.8),toon(0x6a4426)),CF.x,.18,CF.z));
for(let i=0;i<6;i++) scene.add(at(mesh(new THREE.CylinderGeometry(.07,.05,.1,8),toon(C.cream),.08),CF.x-.5+(i%3)*.5,.41,CF.z-.18+Math.floor(i/3)*.36));
{ const j=new THREE.Group(); j.position.set(CF.x+1.3,0,CF.z+.4); scene.add(j);
  j.add(at(mesh(new THREE.SphereGeometry(.32,14,12),toon(0x2a1a12),.06),0,.32,0)); j.add(at(mesh(new THREE.CylinderGeometry(.06,.1,.45,8),toon(0x2a1a12),.08),0,.8,0));
  const sp=mesh(new THREE.CylinderGeometry(.03,.05,.4,6),toon(0x2a1a12),.1); sp.position.set(.28,.55,0); sp.rotation.z=-.8; j.add(sp); }
scene.add(at(mesh(new THREE.CylinderGeometry(.35,.3,.3,10),toon(C.ink)),CF.x+1.3,.15,CF.z+1.3));
const coal=new THREE.Mesh(new THREE.CircleGeometry(.28,10),new THREE.MeshBasicMaterial({color:0xff7a2a})); coal.rotation.x=-Math.PI/2; coal.position.set(CF.x+1.3,.31,CF.z+1.3); scene.add(coal);
scene.add(at(mesh(new THREE.CylinderGeometry(.12,.08,.2,8),toon(C.clay)),CF.x-1.4,.1,CF.z+1.1));
const smoke=[]; for(let i=0;i<14;i++){ const s=new THREE.Mesh(new THREE.SphereGeometry(.12,6,6),new THREE.MeshBasicMaterial({color:0xf6f1e4,transparent:true,opacity:.6})); s.userData.t=i/14; scene.add(s); smoke.push(s); }
[[{shirt:0xf6f1e4,dress:true,netela:true,skin:C.skin2},CF.x+.9,CF.z+1.1,-2.4],[{shirt:C.cobalt,hair:'white'},CF.x-1.2,CF.z-1.1,.6],[{shirt:C.red,hair:'locs',skin:C.skin2},CF.x+.3,CF.z-1.5,0]]
  .forEach(([o,x,z,r])=>{ const p=person(o); p.position.set(x,-.5,z); p.rotation.y=r; p.userData.seated=true; scene.add(p); villagers.push(p); });
colliders.push({x:CF.x,z:CF.z,r:2.4});
displayWall(CF.x-6,CF.z+6,2.3,ART[16]); displayWall(CF.x+5,CF.z+8,-2.6,ART[17],0xf0dcb4);
addInteract({type:'about',pos:new THREE.Vector3(CF.x+2.8,0,CF.z-1.5),r:3.6,obj:rug,label:()=>'Sit for coffee · About Nebyou'});
mapItems.push({type:'label',x:CF.x,z:CF.z,text:'Coffee'});

/* -------- TELEPHONE stand (contact) -------- */
{ const x=10,z=40, g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=Math.atan2(-x,47-z); scene.add(g);
  g.add(at(mesh(new THREE.BoxGeometry(1.7,2.5,1.2),toon(C.cobalt)),0,1.25,0));
  g.add(at(mesh(new THREE.BoxGeometry(2,.2,1.5),toon(C.sun)),0,2.6,0));
  g.add(at(mesh(new THREE.BoxGeometry(1.3,1.5,.08),toon(0x15204a),0),0,1.35,.6));
  g.add(at(mesh(new THREE.BoxGeometry(.45,.6,.22),toon(C.red),.06),0,1.5,.68));
  const hs=mesh(new THREE.CapsuleGeometry(.06,.36,4,8),toon(C.ink),.08); hs.rotation.z=Math.PI/2; g.add(at(hs,0,1.86,.8));
  g.add(at(new THREE.Mesh(new THREE.TorusGeometry(.12,.015,6,16),new THREE.MeshBasicMaterial({color:C.ink})),-.3,1.55,.8));
  const sg=new THREE.Group(); sg.position.set(0,3.2,0); g.add(sg); sign(sg,'ስልክ · CONTACT ME',0,0,0,2.6,.6,['#f3c56b','#1d1410']);
  g.add(at(mesh(new THREE.CylinderGeometry(.3,.3,.5,10),toon(C.ochre)),1.4,.25,.6));
  colliders.push({x,z,r:1.3}); mapItems.push({type:'label',x,z,text:'Contact'});
  const front=new THREE.Vector3(0,0,2.4).applyAxisAngle(new THREE.Vector3(0,1,0),g.rotation.y).add(g.position);
  addInteract({type:'phone',pos:front,r:3.2,obj:g,label:()=>'Contact me'}); }

/* -------- JOB / CV stand -------- */
{ const x=-10,z=40, g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=Math.atan2(-x,47-z); scene.add(g);
  g.add(at(mesh(new THREE.BoxGeometry(2.4,.12,1.1),toon(0x8a5a32)),0,1,0));
  [[-1.05,-.45],[1.05,-.45],[-1.05,.45],[1.05,.45]].forEach(([a,b])=>g.add(at(mesh(new THREE.BoxGeometry(.1,1,.1),toon(0x6a4426)),a,.5,b)));
  for(let i=0;i<3;i++) g.add(at(mesh(new THREE.BoxGeometry(.5,.05+i*.04,.7),toon(0xfbf6ea),.06),-.6+i*.6,1.08+i*.02,.05));
  g.add(at(mesh(new THREE.CylinderGeometry(.06,.06,.3,8),toon(C.red),.08),.95,1.2,.2));
  const nb=new THREE.Group(); nb.position.set(0,2.1,-.6); g.add(nb);
  nb.add(at(mesh(new THREE.BoxGeometry(2.6,1.5,.1),toon(0xc9a06a)),0,0,0));
  [-1.2,1.2].forEach(a=>g.add(at(mesh(new THREE.CylinderGeometry(.06,.06,2.9,6),toon(0x6a4426)),a,1.45,-.66)));
  const cvTex=canvasTex(256,340,c=>{ c.fillStyle='#fbf6ea'; c.fillRect(0,0,256,340); c.fillStyle='#1d1410'; c.font='bold 30px Fraunces,serif'; c.fillText('CV',20,46);
    c.font='bold 18px Inter'; c.fillText('Nebyou Elias',20,80); c.fillStyle='#b5402a'; c.fillRect(20,92,90,5); c.fillStyle='#8a7a6a'; for(let y=120;y<320;y+=18) c.fillRect(20,y,rnd(120,210),7); });
  nb.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.75,1),new THREE.MeshBasicMaterial({map:cvTex})),-.6,0,.06));
  const meTex=loader.load('me/about-4.jpg'); meTex.colorSpace=THREE.SRGBColorSpace;
  nb.add(at(mesh(new THREE.BoxGeometry(.72,.94,.03),toon(0xffffff),0),.55,0,.05)); nb.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.62,.83),new THREE.MeshBasicMaterial({map:meTex})),.55,0,.075));
  const sg=new THREE.Group(); sg.position.set(0,3.25,-.6); g.add(sg); sign(sg,'ሥራ · HIRE ME',0,0,0,2.4,.6,['#b5402a','#f6e6c8']);
  colliders.push({x,z,r:1.6}); mapItems.push({type:'label',x,z,text:'CV'});
  const front=new THREE.Vector3(0,0,2.3).applyAxisAngle(new THREE.Vector3(0,1,0),g.rotation.y).add(g.position);
  addInteract({type:'cv',pos:front,r:3.2,obj:g,label:()=>'Read my CV · Hire me'}); }

/* -------- fence, trees, bushes, chickens, walkers -------- */
const fenceR=54;
for(let i=0;i<220;i++){ const a=i/220*Math.PI*2; if(Math.abs(a-Math.PI/2)<.06) continue;
  const p=mesh(new THREE.CylinderGeometry(.08,.1,rnd(1.4,1.9),5),toon(0x6a4426),.08); at(p,Math.cos(a)*fenceR,.8,Math.sin(a)*fenceR); p.rotation.z=rnd(-.08,.08); scene.add(p); }
[[-16,18],[15,20],[-28,-18],[27,-22],[-46,-20],[46,26],[-22,36],[24,36],[-44,30],[34,-40],[-6,-44],[52,-8]].forEach(([x,z])=>acacia(x,z,rnd(.9,1.25)));
for(let i=0;i<50;i++){ const a=rnd(0,6.28),r=rnd(8,50),x=Math.cos(a)*r,z=Math.sin(a)*r; if(colliders.some(c=>Math.hypot(c.x-x,c.z-z)<c.r+1.5)) continue; bush(x,z); }
const chickens=[]; for(let i=0;i<6;i++){ const c=new THREE.Group(); c.position.set(rnd(-8,8),0,rnd(8,16));
  c.add(at(mesh(new THREE.SphereGeometry(.22,8,6),toon(i%2?0xf6f1e4:0xa9542f),.08),0,.3,0)); c.add(at(mesh(new THREE.SphereGeometry(.12,8,6),toon(i%2?0xf6f1e4:0xa9542f),.08),0,.55,.16));
  const bk=at(mesh(new THREE.ConeGeometry(.04,.1,4),toon(C.sun),.1),0,.55,.3); bk.rotation.x=Math.PI/2; c.add(bk); c.add(at(mesh(new THREE.BoxGeometry(.03,.08,.1),toon(C.red),.1),0,.68,.16));
  c.userData={dir:rnd(0,6),t:rnd(0,3)}; scene.add(c); chickens.push(c); }
const walkers=[];
[[17.5,0,C.teal,'afro',false],[19,1.4,C.pink,'afro',true],[6.5,2.8,C.sun,'locs',false],[7.5,4.2,0xf6f1e4,'white',false],[7,5.1,C.red,'afro',true]].forEach(([r,a0,shirt,hair,dress],i)=>{
  const p=person({shirt,hair,dress,netela:dress,skin:i%2?C.skin2:C.skin}); scene.add(p);
  walkers.push({p,r,a:a0,speed:(i%2?1:-1)*rnd(.05,.09),cx:i===4?MK.x:(i===3?CAR.x:i===2?CF.x:0),cz:i===4?MK.z:(i===3?CAR.z:i===2?CF.z:0)}); });

/* -------- farm animals -------- */
const animals=[];
function animal(kind,hx,hz,hr){
  const g=new THREE.Group(), legs=[]; let head;
  const leg=(x,z,h,r,col)=>{ const l=new THREE.Group(); l.position.set(x,h,z); l.add(at(mesh(new THREE.CylinderGeometry(r,r*.85,h,6),toon(col),.08),0,-h/2,0)); g.add(l); legs.push(l); };
  if(kind==='sheep'){
    const b=mesh(new THREE.SphereGeometry(.5,12,10),toon(0xf4efe4),.05); b.scale.set(1,.85,1.35); b.position.y=.8; g.add(b);
    [[.25,.98,.35],[-.25,.98,-.3],[0,1.12,0]].forEach(([x,y,z])=>g.add(at(mesh(new THREE.SphereGeometry(.3,10,8),toon(0xf4efe4),.05),x,y,z)));
    head=new THREE.Group(); head.position.set(0,.95,.7); g.add(head);
    head.add(at(mesh(new THREE.SphereGeometry(.2,10,8),toon(0x2a2420),.06),0,0,.12));
    [-1,1].forEach(sd=>head.add(at(mesh(new THREE.BoxGeometry(.18,.06,.08),toon(0x2a2420),.08),sd*.2,.05,.05)));
    [[.22,.4],[-.22,.4],[.22,-.4],[-.22,-.4]].forEach(([x,z])=>leg(x,z,.5,.05,0x2a2420));
  } else if(kind==='goat'){ const col=[0x8a5a32,0xf2ede4,0x3a2a20][Math.floor(rnd(0,3))];
    const b=mesh(new THREE.BoxGeometry(.5,.45,1),toon(col),.05); b.position.y=.82; g.add(b);
    head=new THREE.Group(); head.position.set(0,1.1,.55); g.add(head);
    const hd=mesh(new THREE.BoxGeometry(.24,.26,.4),toon(col),.06); hd.position.set(0,.05,.15); hd.rotation.x=.4; head.add(hd);
    [-1,1].forEach(sd=>{ const h=mesh(new THREE.ConeGeometry(.04,.3,5),toon(0x5a4a3a),.08); h.position.set(sd*.08,.3,0); h.rotation.x=-.6; head.add(h); });
    head.add(at(mesh(new THREE.ConeGeometry(.04,.14,5),toon(0x2a2420),.08),0,-.18,.28));
    const tl=mesh(new THREE.ConeGeometry(.04,.18,5),toon(col),.08); tl.position.set(0,1.1,-.5); tl.rotation.x=-.6; g.add(tl);
    [[.17,.35],[-.17,.35],[.17,-.35],[-.17,-.35]].forEach(([x,z])=>leg(x,z,.6,.04,col));
  } else { const col=[0x8a4a2a,0x2a2420,0xf0e6d6,0xa86a3a][Math.floor(rnd(0,4))];   // humped Ethiopian cattle
    const b=mesh(new THREE.BoxGeometry(.8,.75,1.7),toon(col),.04); b.position.y=1.15; g.add(b);
    g.add(at(mesh(new THREE.SphereGeometry(.28,10,8),toon(col),.05),0,1.58,.5));
    head=new THREE.Group(); head.position.set(0,1.35,.9); g.add(head);
    const hd=mesh(new THREE.BoxGeometry(.4,.42,.6),toon(col),.05); hd.position.set(0,0,.25); hd.rotation.x=.35; head.add(hd);
    head.add(at(mesh(new THREE.BoxGeometry(.34,.2,.12),toon(0xe7b8a0),.06),0,-.14,.52));
    [-1,1].forEach(sd=>{ const h=mesh(new THREE.ConeGeometry(.05,.55,6),toon(0xf0e6d6),.08); h.position.set(sd*.25,.35,.1); h.rotation.z=-sd*.5; head.add(h); });
    const tl=mesh(new THREE.CylinderGeometry(.03,.03,.8,5),toon(col),.08); tl.position.set(0,1,-.88); tl.rotation.x=.25; g.add(tl);
    [[.28,.62],[-.28,.62],[.28,-.62],[-.28,-.62]].forEach(([x,z])=>leg(x,z,.8,.08,col));
  }
  g.position.set(hx+rnd(-hr,hr)*.6,0,hz+rnd(-hr,hr)*.6); g.rotation.y=rnd(0,6);
  g.userData={legs,head,dir:g.rotation.y,t:rnd(0,3),walk:false,hx,hz,hr,ph:rnd(0,6),sp:kind==='cattle'?.7:.9,big:kind==='cattle'};
  g.traverse(o=>{ if(o.isMesh) o.castShadow=true; }); scene.add(g); animals.push(g); mapItems.push({type:'animal',a:g}); return g;
}
for(let i=0;i<4;i++) animal('sheep',26,-32,8);
for(let i=0;i<3;i++) animal('goat',26,-32,8);
for(let i=0;i<3;i++) animal('cattle',-32,24,8);
mapItems.push({type:'label',x:26,z:-32,text:'Sheep'},{type:'label',x:-32,z:24,text:'Cattle'});

/* -------- a cat on a stool by the car -------- */
const catSide=new THREE.Vector3(-Math.cos(CAR.rot),0,Math.sin(CAR.rot));
const cat=new THREE.Group(); cat.position.set(0,1.46,-.15); cat.rotation.y=-Math.PI/2; beetle.add(cat);   // sitting on the roof, looking out the side
const catCol=0xe08a3a;
{ const cb=mesh(new THREE.SphereGeometry(.22,12,10),toon(catCol),.06); cb.scale.set(1,1.15,1.1); cb.position.y=.2; cat.add(cb);
  [-1,1].forEach(sd=>cat.add(at(mesh(new THREE.SphereGeometry(.07,8,6),toon(0xfbf3e2),.08),sd*.09,.04,.17))); }
const catHead=new THREE.Group(); catHead.position.set(0,.5,.06); cat.add(catHead);
catHead.add(mesh(new THREE.SphereGeometry(.15,12,10),toon(catCol),.06));
[-1,1].forEach(sd=>{ const e=mesh(new THREE.ConeGeometry(.06,.13,4),toon(catCol),.08); e.position.set(sd*.09,.13,0); e.rotation.z=-sd*.25; catHead.add(e); });
const catEyes=[-1,1].map(sd=>{ const e=new THREE.Mesh(new THREE.SphereGeometry(.024,6,6),new THREE.MeshBasicMaterial({color:C.ink})); e.position.set(sd*.055,.02,.135); catHead.add(e); return e; });
catHead.add(at(new THREE.Mesh(new THREE.SphereGeometry(.018,6,6),new THREE.MeshBasicMaterial({color:0xe58a8a})),0,-.03,.15));
const catTail=new THREE.Group(); catTail.position.set(0,.06,-.22); cat.add(catTail);
{ const tm=mesh(new THREE.CylinderGeometry(.03,.025,.42,6),toon(catCol),.1); tm.position.y=.2; tm.rotation.x=-.35; catTail.add(tm); }
let catPetT=0;
const heartTex=canvasTex(64,64,g=>{ g.fillStyle='#e0455a'; g.strokeStyle='#1d1410'; g.lineWidth=4; g.beginPath(); g.moveTo(32,54); g.bezierCurveTo(4,34,8,8,32,20); g.bezierCurveTo(56,8,60,34,32,54); g.fill(); g.stroke(); });
const hearts=[];
function petCat(){ catPetT=2.5; purr(); toast('Purrrr… 🐈 The cat likes you.');
  const wp=catHead.getWorldPosition(new THREE.Vector3());
  for(let i=0;i<5;i++){ const h=new THREE.Sprite(new THREE.SpriteMaterial({map:heartTex,transparent:true})); h.scale.setScalar(.28);
    h.position.copy(wp).add(new THREE.Vector3(rnd(-.3,.3),.25+i*.12,rnd(-.3,.3))); h.userData.life=1.4+i*.18; scene.add(h); hearts.push(h); } }
addInteract({type:'cat',pos:new THREE.Vector3(CAR.x+catSide.x*2.6,0,CAR.z+catSide.z*2.6),r:2.4,obj:cat,label:()=>'Pet the cat 🐈'});

/* -------- community tree, easel and visitor paintings -------- */
const CT={x:-22,z:-36};
acacia(CT.x,CT.z,1.45);
const toC=new THREE.Vector2(-CT.x,-CT.z).normalize();
const easel=new THREE.Group(); easel.position.set(CT.x+toC.x*5.5,0,CT.z+toC.y*5.5); easel.rotation.y=Math.atan2(toC.x,toC.y); scene.add(easel);
{ const wood=toon(0x8a5a32);
  [[-.42,-.1],[.42,.1]].forEach(([x,rz])=>{ const l=mesh(new THREE.BoxGeometry(.08,2.4,.08),wood,.08); l.position.set(x,1.15,0); l.rotation.set(-.12,0,rz); easel.add(l); });
  const bl=mesh(new THREE.BoxGeometry(.08,2.3,.08),wood,.08); bl.position.set(0,1.08,-.42); bl.rotation.x=.38; easel.add(bl);
  easel.add(at(mesh(new THREE.BoxGeometry(1.15,.08,.2),wood,.06),0,.86,.14));
  const cv=mesh(new THREE.BoxGeometry(1,1.3,.05),toon(0xfdfbf5),.04); cv.position.set(0,1.58,.1); cv.rotation.x=-.12; easel.add(cv);
  const st=new THREE.Group(); st.position.set(1.05,0,.35); easel.add(st);
  st.add(at(mesh(new THREE.CylinderGeometry(.26,.26,.08,12),toon(C.ochre)),0,.6,0));
  [0,2.1,4.2].forEach(a=>st.add(at(mesh(new THREE.CylinderGeometry(.03,.035,.6,5),toon(0x6a4426),.08),Math.cos(a)*.18,.3,Math.sin(a)*.18)));
  const pl=mesh(new THREE.CylinderGeometry(.22,.22,.03,16),toon(0xc9a06a),.06); pl.position.y=.66; st.add(pl);
  [C.red,C.sun,C.cobalt,C.leaf,C.cream,C.pink].forEach((c,i)=>st.add(at(mesh(new THREE.SphereGeometry(.04,6,5),toon(c),0),Math.cos(i)*.13,.69,Math.sin(i)*.13))); }
colliders.push({x:easel.position.x,z:easel.position.z,r:.8});
addInteract({type:'paint',pos:new THREE.Vector3(easel.position.x+toC.x*2,0,easel.position.z+toC.y*2),r:2.8,obj:easel,label:()=>'Paint on the easel 🎨'});
mapItems.push({type:'label',x:CT.x,z:CT.z,text:'Paint'});
const SLOTS=8, slots=[];
for(let i=0;i<SLOTS;i++){ const a=i/SLOTS*Math.PI*2+.3; slots.push({x:CT.x+Math.cos(a)*3.4,z:CT.z+Math.sin(a)*3.4,g:null}); }
let paintings=[]; if(!window.COMPOUND_BACKEND){ try{ paintings=JSON.parse(localStorage.getItem('compound-paintings')||'[]'); }catch{} }
function hangPainting(pt,idx){
  const sl=slots[idx%SLOTS];
  const g=new THREE.Group(); g.position.set(sl.x,0,sl.z); g.rotation.y=Math.atan2(sl.x-CT.x,sl.z-CT.z); scene.add(g);
  const tex=new THREE.TextureLoader().load(pt.img); tex.colorSpace=THREE.SRGBColorSpace;
  const sw=new THREE.Group(); sw.position.y=6.3; sw.userData.ph=rnd(0,6); g.add(sw);
  [-.38,.38].forEach(x=>sw.add(at(new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,2.6,4),new THREE.MeshBasicMaterial({color:C.ink})),x,-1.3,0)));
  sw.add(at(mesh(new THREE.BoxGeometry(1.04,1.36,.06),toon(0x6a4426),0),0,-3.25,-.02));
  sw.add(at(new THREE.Mesh(new THREE.PlaneGeometry(.9,1.2),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide})),0,-3.25,.02));
  sl.g=g; sl.sw=sw;
  sl.item=addInteract({type:'painting',pt,pos:new THREE.Vector3(sl.x+Math.sin(g.rotation.y)*1.5,0,sl.z+Math.cos(g.rotation.y)*1.5),r:2.2,obj:g,
    label:()=>`View “${pt.title||'Untitled'}” by ${pt.by||'a visitor'}`});
}
function rehangAll(){ slots.forEach(sl=>{ if(sl.g){ scene.remove(sl.g); const k=interactables.indexOf(sl.item); if(k>=0) interactables.splice(k,1); sl.g=sl.sw=null; } });
  paintings.forEach((p,i)=>hangPainting(p,i)); }
function addPainting(pt,share=true){ paintings.push(pt); while(paintings.length>SLOTS) paintings.shift(); rehangAll();
  if(!share) return;
  if(sb) savePainting(pt);   // upload to the backend so everyone sees it
  else { try{ localStorage.setItem('compound-paintings',JSON.stringify(paintings)); }catch{} net.send({t:'paint',id:myId,pt}); } }
rehangAll();

/* ================= PLAYER & CHARACTER CREATOR ================= */
const LOOK_OPTS={ skin:[0x9a6a48,0x7a4a2e,0x5a3420,0x3e2416], hair:['afro','locs','short','bald','netela'],
  shirt:[0x2f8a7a,0xb5402a,0x2f56b0,0xf3c56b,0xe58a8a,0xf6f1e4,0x1d1410], pants:[0x2a2420,0x2f56b0,0x6a4426,0xe7c79a] };
let look=JSON.parse(localStorage.getItem('compound-look')||'null')||{skin:0x7a4a2e,hair:'locs',shirt:0x2f8a7a,pants:0x2a2420};
let myName=localStorage.getItem('compound-name')||'';
let player=person(look); player.position.set(0,0,46); player.rotation.y=Math.PI; scene.add(player);
function rebuildPlayer(){ const p=person(look); p.position.copy(player.position); p.rotation.y=player.rotation.y; scene.remove(player); player=p; scene.add(player); }
function buildCreator(){
  const mk=(id,key,vals,isChip)=>{ const box=$(id); box.innerHTML='';
    vals.forEach(v=>{ const b=document.createElement('button'); if(isChip) b.textContent=v[0].toUpperCase()+v.slice(1); else b.style.background='#'+v.toString(16).padStart(6,'0');
      if(look[key]===v) b.classList.add('on'); b.onclick=()=>{ look[key]=v; box.querySelectorAll('button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); rebuildPlayer(); }; box.appendChild(b); }); };
  mk('swSkin','skin',LOOK_OPTS.skin); mk('swHair','hair',LOOK_OPTS.hair,true); mk('swShirt','shirt',LOOK_OPTS.shirt); mk('swPants','pants',LOOK_OPTS.pants);
  $('nm').value=myName;
}
buildCreator();

/* ================= CONTROLS ================= */
let mode='intro';                         // intro → create → play
let yaw=0,pitch=.38,zoom=8,userYawT=99;
let moveTarget=null,pendingItem=null;
const keys={};
addEventListener('keydown',e=>{ if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA') return;
  keys[e.code]=true; if(mode!=='play') return;
  if(e.code==='KeyE'||e.code==='Enter') interact(); if(e.code==='KeyQ') wave(); if(e.code==='Escape') closeAll();
  if(/Key[WASD]|Arrow/.test(e.code)){ moveTarget=pendingItem=null; marker.visible=false; } });
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('blur',()=>{ for(const k in keys) keys[k]=false; });

let down=null;
canvas.addEventListener('pointerdown',e=>{ down={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,drag:false}; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove',e=>{ if(!down) return; if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>6) down.drag=true;
  if(down.drag){ yaw-=(e.clientX-down.lx)*.005; pitch=Math.min(1.1,Math.max(.1,pitch+(e.clientY-down.ly)*.003)); userYawT=0; } down.lx=e.clientX; down.ly=e.clientY; });
canvas.addEventListener('pointerup',e=>{ if(down&&!down.drag&&mode==='play'&&!isOpen()) clickWorld(e.clientX,e.clientY); down=null; });
canvas.addEventListener('wheel',e=>{ zoom=Math.min(15,Math.max(4,zoom+e.deltaY*.01)); e.preventDefault(); },{passive:false});
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
const marker=new THREE.Mesh(new THREE.RingGeometry(.35,.5,24),new THREE.MeshBasicMaterial({color:C.ink,transparent:true,opacity:.8})); marker.rotation.x=-Math.PI/2; marker.visible=false; scene.add(marker);
function clickWorld(cx,cy){
  ndc.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1); ray.setFromCamera(ndc,camera);
  const h=ray.intersectObjects(scene.children,true).find(h=>h.object!==pano&&h.object!==marker&&!player.getObjectById(h.object.id));
  if(!h) return; let o=h.object; while(o&&!o.userData.item) o=o.parent; if(!o) return;
  const it=o.userData.item;
  if(Math.hypot(it.pos.x-player.position.x,it.pos.z-player.position.z)<it.r+2.5) openItem(it); else toast('Walk a little closer to open this');
}
const joy=$('joy'),knob=$('knob'),joyV={x:0,y:0};
if(matchMedia('(pointer:coarse)').matches) document.body.classList.add('touch');
function setJoy(on){ document.body.classList.toggle('joyon',on); $('joyBtn').classList.toggle('on',on); joyV.x=joyV.y=0; knob.style.transform=''; }
setJoy(document.body.classList.contains('touch'));
$('joyBtn').onclick=()=>setJoy(!document.body.classList.contains('joyon'));
joy.addEventListener('pointerdown',e=>{ joy.setPointerCapture(e.pointerId); moveJoy(e); moveTarget=pendingItem=null; marker.visible=false; });
joy.addEventListener('pointermove',e=>{ if(e.buttons||e.pointerType==='touch') moveJoy(e); });
joy.addEventListener('pointerup',()=>{ joyV.x=joyV.y=0; knob.style.transform=''; });
function moveJoy(e){ const r=joy.getBoundingClientRect(); let x=(e.clientX-r.left-60)/45,y=(e.clientY-r.top-60)/45; const l=Math.hypot(x,y); if(l>1){x/=l;y/=l;}
  joyV.x=x; joyV.y=y; knob.style.transform=`translate(${x*35}px,${y*35}px)`; }

/* ================= INTERACTION / UI ================= */
const promptEl=$('prompt'); let target=null;
promptEl.addEventListener('click',interact);
function toast(msg,ms=2600){ const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove('show'),ms); }
function isOpen(){ return !!document.querySelector('.overlay.open'); }
function interact(){ if(target&&!isOpen()) openItem(target); }
function openItem(it){
  moveTarget=pendingItem=null; marker.visible=false;
  if(it.type==='art'){ const a=it.art; $('artImg').src=a.file; $('artT').textContent=a.title;
    $('artN').textContent=`${a.kind.toUpperCase()} · №${String(a.i+1).padStart(2,'0')} / 18`;
    $('artD').textContent=DESC[a.key]||''; $('artBuy').onclick=()=>{ closeAll(); openShop(a.i); };
    $('artBuy').style.display=''; $('artView').classList.add('open'); track('art_view',a.key); if(!a.found){ a.found=true; updateFound(); } }
  else if(it.type==='painting'){ const pt=it.pt; $('artImg').src=pt.img; $('artT').textContent=pt.title||'Untitled';
    $('artN').textContent='VISITOR PAINTING · COMMUNITY TREE'; $('artD').textContent=`Painted by ${pt.by||'a visitor'}.`; $('artBuy').style.display='none'; $('artView').classList.add('open'); }
  else if(it.type==='paint'){ $('pBy').value=$('pBy').value||myName||''; $('paintView').classList.add('open'); }
  else if(it.type==='cat') petCat();
  else if(it.type==='about'){ $('aboutView').classList.add('open'); track('coffee'); }
  else if(it.type==='shop'){ openShop(); track('shop_open'); }
  else if(it.type==='phone'){ ring(); $('contactView').classList.add('open'); track('contact'); }
  else if(it.type==='cv'){ $('cvView').classList.add('open'); track('cv'); }
  else if(it.type==='car'){ honk(); toast('Beep beep! 🚗'); }
}
function closeAll(){ document.querySelectorAll('.overlay').forEach(o=>o.classList.remove('open')); }
document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('click',e=>{ if(e.target===o||e.target.classList.contains('close')) closeAll(); }));
function updateFound(){ const n=ART.filter(a=>a.found).length; $('found').textContent=`${n} / ${ART.length} works found`; if(n&&n===ART.length) toast(`🎉 You found all ${n} works!`,4000); }

let actx; const ac=()=>actx||(actx=new (window.AudioContext||window.webkitAudioContext)());
function tone(f,d,type='square',when=0,vol=.08){ try{ const a=ac(),o=a.createOscillator(),g=a.createGain(); o.type=type; o.frequency.value=f; g.gain.value=vol;
  o.connect(g); g.connect(a.destination); o.start(a.currentTime+when); g.gain.setTargetAtTime(0,a.currentTime+when+d*.7,.03); o.stop(a.currentTime+when+d); }catch{} }
function honk(){ tone(392,.18,'square',0); tone(330,.25,'square',.2); }
function purr(){ try{ const a=ac(),o=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),lfo=a.createOscillator(),lg=a.createGain();
  o.type='sawtooth'; o.frequency.value=46; f.type='lowpass'; f.frequency.value=260; lfo.frequency.value=22; lg.gain.value=.05; g.gain.value=.06;
  lfo.connect(lg); lg.connect(g.gain); o.connect(f); f.connect(g); g.connect(a.destination); o.start(); lfo.start();
  g.gain.setTargetAtTime(0,a.currentTime+1.6,.25); o.stop(a.currentTime+2.4); lfo.stop(a.currentTime+2.4); }catch{} }
function ring(){ for(let i=0;i<4;i++){ tone(880,.08,'sine',i*.12,.06); tone(660,.08,'sine',i*.12+.06,.06); } }

$('contactLinks').innerHTML=`
  <a class="btn" href="tel:${ARTIST.phone}">📞 Call ${ARTIST.phoneLabel}</a>
  <a class="btn alt" href="https://t.me/${ARTIST.telegram}" target="_blank" rel="noopener">✈️ Telegram @${ARTIST.telegram}</a>
  <a class="btn alt" href="${ARTIST.whatsapp}" target="_blank" rel="noopener">💬 WhatsApp</a>
  <a class="btn alt" href="mailto:${ARTIST.email}">✉️ ${ARTIST.email}</a>
  <a class="btn alt" href="${ARTIST.igdm}" target="_blank" rel="noopener">📷 Instagram DM</a>
  <a class="btn alt" href="${ARTIST.instagram}" target="_blank" rel="noopener">🖼 @disgustinglygud</a>`;
$('hireTg').href=`https://t.me/${ARTIST.telegram}`;

/* ================= EASEL / PAINTING TOOL ================= */
const PALETTE=['#1d1410','#ffffff','#7a7a7a','#c9c2b8','#b5402a','#e0455a','#e58a8a','#f6c1a0','#e07a2a','#f3c56b','#f6e27a','#a9542f',
               '#6a4426','#d4904f','#5f8a3a','#3f6a2e','#9ad0c2','#2f8a7a','#2f56b0','#1d3f8a','#8fb8e6','#9b6bd0','#5a2a6a','#f6e6c8'];
const pc=$('pc'),px=pc.getContext('2d'); let pColor=PALETTE[0],pSize=14,pHist=[];
const PAPER='#fffdf7';
function pSnap(){ pHist.push(px.getImageData(0,0,pc.width,pc.height)); if(pHist.length>25) pHist.shift(); }
function pReset(){ px.fillStyle=PAPER; px.fillRect(0,0,pc.width,pc.height); pHist=[]; }
pReset();
$('pal').innerHTML=PALETTE.map((c,i)=>`<button style="background:${c}" data-c="${c}" class="${i?'':'on'}" aria-label="colour ${c}"></button>`).join('');
$('pal').querySelectorAll('button').forEach(b=>b.onclick=()=>{ pColor=b.dataset.c; $('pal').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); });
const BRUSH=[5,14,34];
$('brushes').innerHTML=BRUSH.map((s,i)=>`<button data-s="${s}" class="${i===1?'on':''}" aria-label="brush ${['small','medium','large'][i]}"><i style="width:${[6,14,26][i]}px;height:${[6,14,26][i]}px"></i></button>`).join('');
$('brushes').querySelectorAll('button').forEach(b=>b.onclick=()=>{ pSize=+b.dataset.s; $('brushes').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); });
let pDown=false,pLast=null;
const pPos=e=>{ const r=pc.getBoundingClientRect(); return {x:(e.clientX-r.left)/r.width*pc.width,y:(e.clientY-r.top)/r.height*pc.height}; };
pc.addEventListener('pointerdown',e=>{ pc.setPointerCapture(e.pointerId); pSnap(); pDown=true; pLast=pPos(e);
  px.fillStyle=pColor; px.beginPath(); px.arc(pLast.x,pLast.y,pSize/2,0,7); px.fill(); });
pc.addEventListener('pointermove',e=>{ if(!pDown) return; const q=pPos(e); px.strokeStyle=pColor; px.lineWidth=pSize; px.lineCap=px.lineJoin='round';
  px.beginPath(); px.moveTo(pLast.x,pLast.y); px.lineTo(q.x,q.y); px.stroke(); pLast=q; });
pc.addEventListener('pointerup',()=>pDown=false); pc.addEventListener('pointercancel',()=>pDown=false);
$('pUndo').onclick=()=>{ const h=pHist.pop(); if(h) px.putImageData(h,0,0); };
$('pClear').onclick=()=>{ pSnap(); px.fillStyle=PAPER; px.fillRect(0,0,pc.width,pc.height); };
$('pFile').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const img=new Image();
  img.onload=()=>{ pSnap(); px.fillStyle=PAPER; px.fillRect(0,0,pc.width,pc.height);
    const k=Math.max(pc.width/img.width,pc.height/img.height),w=img.width*k,h=img.height*k; px.drawImage(img,(pc.width-w)/2,(pc.height-h)/2,w,h); URL.revokeObjectURL(img.src); };
  img.src=URL.createObjectURL(f); e.target.value=''; };
$('pHang').onclick=()=>{ const sm=document.createElement('canvas'); sm.width=450; sm.height=600; sm.getContext('2d').drawImage(pc,0,0,450,600);
  addPainting({img:sm.toDataURL('image/jpeg',.8),title:$('pTitle').value.trim()||'Untitled',by:$('pBy').value.trim()||myName||'a visitor'});
  track('paint'); closeAll(); pReset(); $('pTitle').value=''; toast('🌳 Your painting is hanging under the community tree!',3800); };

/* ================= PRINT SHOP ================= */
const fmt=n=>n.toLocaleString('en-US')+' '+CURRENCY;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let bag=JSON.parse(localStorage.getItem('compound-bag')||'[]');
function saveBag(){ localStorage.setItem('compound-bag',JSON.stringify(bag)); $('bagBtn').textContent=`🛍 Bag (${bag.reduce((s,b)=>s+b.qty,0)})`; }
function shopShow(which){ $('shopGrid').hidden=which!=='grid'; $('shopDetail').hidden=which!=='detail'; $('bagView').hidden=which!=='bag'; $('shopView').querySelector('.sheet').scrollTop=0; }
function openShop(i){ renderGrid(); if(i!=null) renderDetail(i); $('shopView').classList.add('open'); }
$('bagBtn').onclick=()=>renderBag();
function renderGrid(){
  $('cards').innerHTML=`<div class="card pack" data-i="pack"><div class="im">18<br>cards</div><b>${CARD_PACK.title}</b><span>${fmt(CARD_PACK.price)}</span></div>`+
    ART.map(a=>`<div class="card" data-i="${a.i}"><div class="im" style="background-image:url(${a.file})"></div><b>${a.title}</b><span>from ${fmt(SIZES[0].price)}</span></div>`).join('');
  $('cards').querySelectorAll('.card').forEach(c=>c.onclick=()=>c.dataset.i==='pack'?renderPack():renderDetail(+c.dataset.i));
  shopShow('grid');
}
function renderDetail(i){
  const a=ART[i]; let size=SIZES[2],qty=1,framed=false;
  $('shopDetail').innerHTML=`<button class="back" id="bk">← All prints</button><div class="detail">
    <div class="wallprev"><span class="lbl" id="lbl"></span><div class="frame" id="fr"><img src="${a.file}" alt=""></div><div class="sofa"></div></div>
    <div><div style="font-size:12px;letter-spacing:.1em;color:#b5402a;font-weight:700">${a.kind.toUpperCase()} · №${String(i+1).padStart(2,'0')}</div>
      <h2 style="font-family:Fraunces,serif;font-size:40px;line-height:1;margin:6px 0 10px">${a.title}</h2>
      <div style="font-size:13px;font-weight:700;margin-top:16px">CHOOSE A SIZE</div>
      <div class="sizes" id="sz">${SIZES.map(s=>`<button data-id="${s.id}">${s.id}<small>${fmt(s.price)}</small></button>`).join('')}</div>
      <div style="font-size:13px;opacity:.75" id="mm"></div>
      <div style="font-size:13px;font-weight:700;margin-top:16px">FINISH</div>
      <div class="finish" id="fin"><button data-f="0">Print only</button><button data-f="1" id="finF">Framed</button></div>
      <div class="qty"><button id="qm">−</button><b id="qv">1</b><button id="qp">+</button></div>
      <div class="price" id="pr"></div>
      <button class="btn" id="add">Add to bag</button>
      ${PLACEHOLDER_PRICES?'<p class="note">Prices shown are placeholders until Nebyou confirms them.</p>':''}</div></div>`;
  const upd=()=>{ $('sz').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.id===size.id));
    const portrait=a.aspect<1; $('fr').style.width=(size.scale*(portrait?62:90))+'%'; $('fr').className='frame '+(framed?'framed':'unframed');
    $('fin').querySelectorAll('button').forEach(b=>b.classList.toggle('on',(b.dataset.f==='1')===framed)); $('finF').textContent=`Framed +${fmt(size.frame)}`;
    $('lbl').textContent=`${size.id} · ${size.mm}${framed?' · framed':''} · shown above a sofa`; $('mm').textContent=`${size.id} is ${size.mm}${portrait?'':' (landscape)'}`;
    $('qv').textContent=qty; $('pr').textContent=fmt((size.price+(framed?size.frame:0))*qty); };
  $('fin').querySelectorAll('button').forEach(b=>b.onclick=()=>{ framed=b.dataset.f==='1'; upd(); });
  $('sz').querySelectorAll('button').forEach(b=>b.onclick=()=>{ size=SIZES.find(s=>s.id===b.dataset.id); upd(); });
  $('qm').onclick=()=>{ qty=Math.max(1,qty-1); upd(); }; $('qp').onclick=()=>{ qty=Math.min(20,qty+1); upd(); };
  $('bk').onclick=renderGrid;
  $('add').onclick=()=>{ const ex=bag.find(b=>b.art===i&&b.size===size.id&&!!b.framed===framed); if(ex) ex.qty+=qty;
    else bag.push({art:i,size:size.id,framed,qty,price:size.price+(framed?size.frame:0)}); saveBag(); toast(`Added ${a.title} (${size.id}${framed?', framed':''}) to your bag`); renderBag(); };
  upd(); shopShow('detail');
}
function renderPack(){
  $('shopDetail').innerHTML=`<button class="back" id="bk">← All prints</button><div class="detail">
    <div class="wallprev" style="flex-wrap:wrap;gap:8px;padding:20px;align-content:center">${ART.map(a=>`<img src="${a.file}" alt="" style="width:15%;aspect-ratio:2/3;object-fit:cover;border:3px solid #fff;outline:2px solid #1d1410;transform:rotate(${(Math.random()*8-4).toFixed(1)}deg)">`).join('')}</div>
    <div><h2 style="font-family:Fraunces,serif;font-size:40px;line-height:1;margin:6px 0 10px">${CARD_PACK.title}</h2><p style="line-height:1.6">${CARD_PACK.sub}.</p>
    <div class="price">${fmt(CARD_PACK.price)}</div><button class="btn" id="add">Add to bag</button>
    ${PLACEHOLDER_PRICES?'<p class="note">Price shown is a placeholder until Nebyou confirms it.</p>':''}</div></div>`;
  $('bk').onclick=renderGrid;
  $('add').onclick=()=>{ const ex=bag.find(b=>b.art==='pack'); if(ex) ex.qty++; else bag.push({art:'pack',size:'A6 ×18',qty:1,price:CARD_PACK.price}); saveBag(); toast('Added the card pack'); renderBag(); };
  shopShow('detail');
}
const itemName=b=>b.art==='pack'?CARD_PACK.title:ART[b.art].title;
function orderText(f){ const total=bag.reduce((s,b)=>s+b.price*b.qty,0);
  return `🖼 New print order — The Compound\n\nName: ${f.name}\nPhone: ${f.phone}\nDelivery: ${f.addr||'-'}\nNote: ${f.note||'-'}\n\n`+
    bag.map(b=>`• ${itemName(b)} — ${b.size}${b.framed?' framed':''} × ${b.qty} = ${fmt(b.price*b.qty)}`).join('\n')+`\n\nTotal: ${fmt(total)}`; }
function renderBag(){
  const total=bag.reduce((s,b)=>s+b.price*b.qty,0);
  $('bagView').innerHTML=`<button class="back" id="bk">← Keep shopping</button>
    <h3 style="font-family:Fraunces,serif;font-size:28px;margin-bottom:6px">Your bag</h3>
    ${bag.length?bag.map((b,k)=>`<div class="bagrow"><div class="im" style="background-image:url(${b.art==='pack'?ART[0].file:ART[b.art].file})"></div>
      <div><b>${itemName(b)}</b><div style="font-size:13px;opacity:.75">${b.size}${b.framed?' · framed':''} · qty ${b.qty}</div></div>
      <b style="margin-left:auto">${fmt(b.price*b.qty)}</b><button class="x" data-k="${k}" aria-label="Remove">×</button></div>`).join('')+
      `<div class="price" style="text-align:right">Total ${fmt(total)}</div>
      <div class="form"><input id="fName" placeholder="Your name *" value="${esc(myName)}"><input id="fPhone" placeholder="Phone number *" inputmode="tel">
      <input id="fAddr" placeholder="Delivery area / address" style="grid-column:1/-1"><textarea id="fNote" placeholder="Anything else? (framing, gift note…)"></textarea></div>
      <div style="font-size:13px;font-weight:700">YOUR ORDER MESSAGE FOR TELEGRAM</div>
      <textarea class="msgbox" id="msg" readonly></textarea>
      <div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn dark" id="sendTg">✈️ Copy &amp; open Telegram</button><button class="btn alt" id="copyMsg">📋 Copy message</button></div>
      <p class="note">Payment is arranged on Telegram: send this message to @${ARTIST.telegram} and Nebyou will reply with the payment and delivery details.</p>`
    :`<p style="margin:20px 0">Your bag is empty. Pick a print you love.</p>`}`;
  $('bk').onclick=renderGrid;
  $('bagView').querySelectorAll('.x').forEach(x=>x.onclick=()=>{ bag.splice(+x.dataset.k,1); saveBag(); renderBag(); });
  const form=()=>({name:$('fName').value.trim(),phone:$('fPhone').value.trim(),addr:$('fAddr').value.trim(),note:$('fNote').value.trim()});
  const ok=f=>{ if(!f.name||!f.phone){ toast('Please add your name and phone number'); return false; } return true; };
  if(!$('msg')){ shopShow('bag'); return; }
  const upMsg=()=>$('msg').value=orderText(form()); ['fName','fPhone','fAddr','fNote'].forEach(id=>$(id).addEventListener('input',upMsg)); upMsg();
  const copy=async()=>{ try{ await navigator.clipboard.writeText($('msg').value); return true; }catch{ $('msg').select(); try{ return document.execCommand('copy'); }catch{ return false; } } };
  $('copyMsg').onclick=async()=>{ if(!ok(form())) return; toast(await copy()?'Message copied':'Select the message and copy it'); };
  $('sendTg').onclick=async()=>{ const f=form(); if(!ok(f)) return; saveOrder(f); const c=await copy(); toast(c?'Message copied. Paste it in the Telegram chat.':'Copy the message, then paste it in Telegram.',4000);
    window.open(`https://t.me/${ARTIST.telegram}`,'_blank','noopener'); };
  shopShow('bag');
}
saveBag();

/* ================= MULTIPLAYER (prototype: tabs in the same browser) ================= */
const myId=Math.random().toString(36).slice(2,9);
const BACKEND=window.COMPOUND_BACKEND||null;
let sb=null, rt=null;
const chan=(!BACKEND&&'BroadcastChannel' in window)?new BroadcastChannel('compound-v1'):null;
const net={ send(m){ if(rt) rt.send({type:'broadcast',event:'m',payload:m}); else if(chan) chan.postMessage(m); } };
const remotes=new Map(),tagsEl=$('tags');
function makeTag(name,me){ const d=document.createElement('div'); d.className='tag'+(me?' me':''); d.innerHTML='<span class="n"></span><span class="w">👋</span>'; d.querySelector('.n').textContent=name; tagsEl.appendChild(d); return d; }
const myTag=makeTag('',true); myTag.style.display='none';
function wave(){ if(mode!=='play') return; player.userData.waveT=2; myTag.classList.add('waving'); setTimeout(()=>myTag.classList.remove('waving'),2000);
  net.send({t:'wave',id:myId,name:myName}); track('wave'); }
$('waveBtn').onclick=wave;
function onNet(m){
  if(!m||m.id===myId) return;
  if(m.t==='paint'){ addPainting(m.pt,false); toast(`${m.pt.by||'Someone'} hung a painting on the community tree 🌳`); return; }
  if(m.t==='bye'){ const r=remotes.get(m.id); if(r){ scene.remove(r.p); r.tag.remove(); remotes.delete(m.id); updateOnline(); } return; }
  let r=remotes.get(m.id);
  if(!r&&m.t==='s'){ const p=person(m.look); p.position.set(m.x,0,m.z); scene.add(p); r={p,tag:makeTag(m.name),x:m.x,z:m.z,rot:m.r,moving:false,last:0};
    remotes.set(m.id,r); updateOnline(); toast(`${m.name} entered the compound`); }
  if(!r) return; r.last=performance.now();
  if(m.t==='s'){ r.x=m.x; r.z=m.z; r.rot=m.r; r.moving=m.moving; const n=r.tag.querySelector('.n'); if(n.textContent!==m.name) n.textContent=m.name; }
  if(m.t==='wave'){ r.p.userData.waveT=2; r.tag.classList.add('waving'); setTimeout(()=>r.tag.classList.remove('waving'),2000);
    if(Math.hypot(r.p.position.x-player.position.x,r.p.position.z-player.position.z)<18) toast(`👋 ${m.name} waved at you. Press Q to wave back.`); }
}
if(chan) chan.onmessage=({data})=>onNet(data);
function updateOnline(){ $('online').textContent=`👥 ${remotes.size+1} here`; }
addEventListener('pagehide',()=>net.send({t:'bye',id:myId}));
let lastSend=0;
async function startBackend(){
  if(!BACKEND) return;
  try{
    const { createClient }=await import('https://esm.sh/@supabase/supabase-js@2');
    sb=createClient(BACKEND.url,BACKEND.key,{auth:{persistSession:false}});
    if(!sessionStorage.getItem('compound-visit')){ sessionStorage.setItem('compound-visit','1');
      let ref=null; try{ ref=document.referrer?new URL(document.referrer).hostname.slice(0,120):null; }catch{}
      sb.from('visits').insert({visitor_id:VID,device:matchMedia('(pointer:coarse)').matches?'mobile':'desktop',referrer:ref}).then(({error})=>{ if(error) console.warn(error); }); }
    if(evQueue.length) sb.from('events').insert(evQueue.splice(0)).then(()=>{});
    loadNewArtworks();
    const ch=sb.channel('compound-village',{config:{broadcast:{self:false}}});
    ch.on('broadcast',{event:'m'},({payload})=>onNet(payload)).subscribe(st=>{ if(st==='SUBSCRIBED'){ rt=ch; lastSend=0; } });
    const { data,error }=await sb.from('paintings').select('title,painter,image_path').order('created_at',{ascending:false}).limit(SLOTS);
    if(error) throw error;
    paintings=data.reverse().map(r=>({title:r.title,by:r.painter,img:sb.storage.from('paintings').getPublicUrl(r.image_path).data.publicUrl}));
    rehangAll();
  }catch(e){ console.warn('Backend unavailable, running offline',e); }
}
const VID=(()=>{ let v=localStorage.getItem('compound-vid'); if(!v){ v=Math.random().toString(36).slice(2)+Date.now().toString(36); localStorage.setItem('compound-vid',v); } return v; })();
const evQueue=[];
function track(type,ref){ const row={visitor_id:VID,type,ref:ref==null?null:String(ref).slice(0,80)};
  if(sb) sb.from('events').insert(row).then(()=>{}); else if(BACKEND) evQueue.push(row); }
let lastOrderSig='';
function saveOrder(f){ if(!sb) return; const sig=JSON.stringify([bag,f]); if(sig===lastOrderSig) return; lastOrderSig=sig;
  sb.from('orders').insert({customer_name:f.name.slice(0,80),phone:f.phone.slice(0,40),address:(f.addr||'').slice(0,200)||null,note:(f.note||'').slice(0,500)||null,
    items:bag.map(b=>({title:itemName(b),size:b.size,framed:!!b.framed,qty:b.qty,price:b.price})),total:bag.reduce((s,b)=>s+b.price*b.qty,0)}).then(({error})=>{ if(error) console.warn(error); });
  track('order'); }
// display walls for artworks added from the admin page: along the path from the entrance to the courtyard
const NEW_SLOTS=[[-5.5,38,Math.PI/2],[5.5,38,-Math.PI/2],[-5.5,34,Math.PI/2],[5.5,34,-Math.PI/2],[-5.5,30,Math.PI/2],[5.5,30,-Math.PI/2],[5.5,26,-Math.PI/2],
  [-9.5,34,Math.PI/2],[9.5,34,-Math.PI/2],[-9.5,30,Math.PI/2],[9.5,30,-Math.PI/2]];
async function loadNewArtworks(){
  const {data,error}=await sb.from('artworks').select('id,title,description,kind,image_path,aspect').eq('visible',true).order('created_at',{ascending:false}).limit(NEW_SLOTS.length);
  if(error||!data?.length) return;
  data.forEach((r,n)=>{ const a={file:sb.storage.from('artworks').getPublicUrl(r.image_path).data.publicUrl,key:'db-'+r.id,title:r.title,aspect:r.aspect||.75,kind:r.kind,i:ART.length,found:false};
    DESC[a.key]=r.description||''; ART.push(a);
    const t=loader.load(a.file); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; artTex.push(t);
    const [x,z,f]=NEW_SLOTS[n]; displayWall(x,z,f,a,[C.cream,0xf0dcb4,0xe7c79a][n%3]); });
  mapItems.push({type:'label',x:0,z:31,text:'New works'}); updateFound();
}
async function savePainting(pt){
  try{
    const blob=await (await fetch(pt.img)).blob(), path=`${Date.now()}-${Math.random().toString(36).slice(2,8)}.jpg`;
    const up=await sb.storage.from('paintings').upload(path,blob,{contentType:'image/jpeg'}); if(up.error) throw up.error;
    const ins=await sb.from('paintings').insert({title:(pt.title||'Untitled').slice(0,60),painter:(pt.by||'a visitor').slice(0,30),image_path:path}); if(ins.error) throw ins.error;
    const shared={title:pt.title,by:pt.by,img:sb.storage.from('paintings').getPublicUrl(path).data.publicUrl};
    net.send({t:'paint',id:myId,pt:shared});
  }catch(e){ console.warn(e); toast('Your painting is hanging here, but it could not be shared. Please try again.',4500); }
}
startBackend();

/* ================= MINIMAP ================= */
const mc=$('map').getContext('2d');
function drawMap(){
  const S=300,k=S/2/58; mc.clearRect(0,0,S,S); mc.save(); mc.translate(S/2,S/2);
  mc.fillStyle='#e9b45a'; mc.beginPath(); mc.arc(0,0,S/2,0,7); mc.fill();
  mc.strokeStyle='#6a4426'; mc.lineWidth=3; mc.setLineDash([4,4]); mc.beginPath(); mc.arc(0,0,fenceR*k,0,7); mc.stroke(); mc.setLineDash([]);
  for(const it of mapItems){
    if(it.type==='hut'){ mc.fillStyle='#b5402a'; mc.beginPath(); mc.arc(it.x*k,it.z*k,it.r*k,0,7); mc.fill(); }
    if(it.type==='tree'){ mc.fillStyle='#5f8a3a'; mc.beginPath(); mc.arc(it.x*k,it.z*k,4,0,7); mc.fill(); }
    if(it.type==='stall'){ mc.fillStyle='#2f56b0'; mc.fillRect(it.x*k-5,it.z*k-5,10,10); }
    if(it.type==='shop'){ mc.fillStyle='#1d1410'; mc.fillRect(it.x*k-7,it.z*k-7,14,14); }
    if(it.type==='car'){ mc.fillStyle='#7a3612'; mc.beginPath(); mc.ellipse(it.x*k,it.z*k,6,9,-CAR.rot,0,7); mc.fill(); }
    if(it.type==='animal'){ mc.fillStyle='#fbf3e2'; mc.strokeStyle='#1d1410'; mc.lineWidth=1.5; mc.beginPath(); mc.arc(it.a.position.x*k,it.a.position.z*k,3.5,0,7); mc.fill(); mc.stroke(); }
    if(it.type==='label'){ mc.fillStyle='#1d1410'; mc.font='bold 15px Inter'; mc.textAlign='center'; mc.fillText(it.text,it.x*k,it.z*k-12); }
  }
  for(const a of artMeshes){ mc.fillStyle=a.found?'#1d1410':'#fff6d8'; mc.strokeStyle='#1d1410'; mc.lineWidth=2; mc.beginPath(); mc.arc(a.pos.x*k,a.pos.z*k,5,0,7); mc.fill(); mc.stroke(); }
  for(const r of remotes.values()){ mc.fillStyle='#e58a8a'; mc.strokeStyle='#1d1410'; mc.beginPath(); mc.arc(r.p.position.x*k,r.p.position.z*k,7,0,7); mc.fill(); mc.stroke(); }
  mc.translate(player.position.x*k,player.position.z*k); mc.rotate(-player.rotation.y+Math.PI);
  mc.fillStyle='#2f8a7a'; mc.strokeStyle='#1d1410'; mc.lineWidth=3; mc.beginPath(); mc.moveTo(0,-11); mc.lineTo(8,8); mc.lineTo(-8,8); mc.closePath(); mc.fill(); mc.stroke();
  mc.restore();
}

/* ================= LOOP ================= */
const clock=new THREE.Clock();
const camPos=new THREE.Vector3(),camLook=new THREE.Vector3(),tmpV=new THREE.Vector3(),one=new THREE.Vector3(1,1,1),big=new THREE.Vector3(1.06,1.06,1);
function snapCam(){ camLook.set(player.position.x,1.7,player.position.z); camera.position.set(player.position.x+Math.sin(yaw)*zoom,4.5,player.position.z+Math.cos(yaw)*zoom); }
function placeTag(el,obj,h){ tmpV.set(obj.position.x,obj.position.y+h,obj.position.z).project(camera);
  if(tmpV.z>1||Math.abs(tmpV.x)>1.1||Math.abs(tmpV.y)>1.1){ el.style.display='none'; return; }
  el.style.display=''; el.style.transform=`translate(${(tmpV.x*.5+.5)*innerWidth}px,${(-tmpV.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`; }
function step(){
  const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
  let speed=0,jl=0; const p=player;
  if(mode==='play'&&!isOpen()){
    const fwdKey=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);
    const turnKey=(keys.KeyA||keys.ArrowLeft?1:0)-(keys.KeyD||keys.ArrowRight?1:0);
    jl=Math.hypot(joyV.x,joyV.y);
    const run=keys.ShiftLeft||keys.ShiftRight;
    if(Math.abs(turnKey)>.15) p.rotation.y+=turnKey*2.6*dt;
    if(jl>.15){ const fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);
      const mx=rx*joyV.x-fx*joyV.y, mz=rz*joyV.x-fz*joyV.y, v=(jl>.92?7.5:4.8)*Math.min(jl,1);
      p.rotation.y+=angDiff(Math.atan2(mx,mz),p.rotation.y)*Math.min(1,dt*10);
      p.position.x+=mx/jl*v*dt; p.position.z+=mz/jl*v*dt; speed=v/4.8; }
    else if(Math.abs(fwdKey)>.15){ const v=(fwdKey>0?(run?9:4.8):3)*Math.min(Math.abs(fwdKey),1)*Math.sign(fwdKey);
      p.position.x+=Math.sin(p.rotation.y)*v*dt; p.position.z+=Math.cos(p.rotation.y)*v*dt; speed=Math.abs(v)/4.8; }
    else if(moveTarget){ const dx=moveTarget.x-p.position.x,dz=moveTarget.z-p.position.z,d=Math.hypot(dx,dz);
      if(d<(pendingItem?1.2:.25)){ const it=pendingItem; moveTarget=pendingItem=null; marker.visible=false;
        if(it){ if(it.type==='art'){ const f=it.art.mesh.getWorldPosition(new THREE.Vector3()); p.rotation.y=Math.atan2(f.x-p.position.x,f.z-p.position.z); } openItem(it); } }
      else { const v=d>14?9:4.8; p.rotation.y+=angDiff(Math.atan2(dx,dz),p.rotation.y)*Math.min(1,dt*10);
        p.position.x+=dx/d*v*dt; p.position.z+=dz/d*v*dt; speed=v/4.8; } }
  }
  if(mode==='create') p.rotation.y+=dt*.6;
  for(const c of colliders){ const dx=p.position.x-c.x,dz=p.position.z-c.z,d=Math.hypot(dx,dz),m=c.r+.4; if(d<m&&d>0){ p.position.x=c.x+dx/d*m; p.position.z=c.z+dz/d*m; } }
  for(const a of animals){ const r=a.userData.big?1.2:.6,dx=p.position.x-a.position.x,dz=p.position.z-a.position.z,d=Math.hypot(dx,dz);
    if(d<r+.4&&d>0){ p.position.x=a.position.x+dx/d*(r+.4); p.position.z=a.position.z+dz/d*(r+.4); } }
  const pr=Math.hypot(p.position.x,p.position.z); if(pr>fenceR-1.2){ p.position.x*=(fenceR-1.2)/pr; p.position.z*=(fenceR-1.2)/pr; }
  animatePerson(p,speed,t,dt);
  marker.material.opacity=.5+Math.sin(t*8)*.3;

  userYawT+=dt;
  if(mode==='play'){
    if(speed>.1&&userYawT>1.5) yaw+=angDiff(p.rotation.y+Math.PI,yaw)*Math.min(1,dt*(jl>.15?.9:2.2));   // camera swings in behind you
    let dist=2;
    for(let d=1.2;d<=zoom;d+=.2){ const cx=p.position.x+Math.sin(yaw)*Math.cos(pitch)*d,cz=p.position.z+Math.cos(yaw)*Math.cos(pitch)*d;
      if(colliders.some(c=>c.r>.9&&Math.hypot(cx-c.x,cz-c.z)<c.r+(c.r>2.5?1.3:.5))) break; dist=Math.max(2,d); }
    camPos.set(p.position.x+Math.sin(yaw)*Math.cos(pitch)*dist,1.6+Math.sin(pitch)*dist,p.position.z+Math.cos(yaw)*Math.cos(pitch)*dist);
    camera.position.lerp(camPos,1-Math.pow(.0005,dt)); camLook.lerp(tmpV.set(p.position.x,1.7,p.position.z),1-Math.pow(.0005,dt)); camera.lookAt(camLook);
  } else if(mode==='create'){
    camera.position.lerp(tmpV.set(p.position.x+1.2,2.1,p.position.z-4.2),1-Math.pow(.01,dt)); camLook.set(p.position.x+1.1,1.3,p.position.z); camera.lookAt(camLook);
  } else { const a=t*.06; camera.position.set(Math.sin(a)*42,20,Math.cos(a)*42); camera.lookAt(0,2,0); }

  for(const v of villagers) animatePerson(v,0,t,dt);
  for(const w of walkers){ w.a+=w.speed*dt*14/w.r; const x=w.cx+Math.cos(w.a)*w.r,z=w.cz+Math.sin(w.a)*w.r;
    w.p.rotation.y=Math.atan2(x-w.p.position.x,z-w.p.position.z); w.p.position.set(x,0,z); animatePerson(w.p,.7,t,dt); }
  for(const c of chickens){ c.userData.t-=dt; if(c.userData.t<0){ c.userData.dir+=rnd(-2,2); c.userData.t=rnd(.6,2.5); }
    const pd=Math.hypot(c.position.x-p.position.x,c.position.z-p.position.z),sp=pd<3?3:.6;
    if(pd<3) c.userData.dir=Math.atan2(c.position.x-p.position.x,c.position.z-p.position.z);
    if(Math.hypot(c.position.x-CAR.x,c.position.z-CAR.z)<2.8) c.userData.dir=Math.atan2(c.position.x-CAR.x,c.position.z-CAR.z);
    if(Math.hypot(c.position.x,c.position.z-12)>9) c.userData.dir=Math.atan2(-c.position.x,12-c.position.z);
    c.position.x+=Math.sin(c.userData.dir)*sp*dt; c.position.z+=Math.cos(c.userData.dir)*sp*dt; c.rotation.y=c.userData.dir;
    c.children[1].position.y=.55+Math.abs(Math.sin(t*8+c.userData.dir))*.06; }
  for(const s of smoke){ s.userData.t=(s.userData.t+dt*.25)%1; const u=s.userData.t; s.position.set(CF.x-1.4+Math.sin(u*9+t)*.25*u,.25+u*3.2,CF.z+1.1+Math.cos(u*7)*.15*u); s.scale.setScalar(.5+u*2.2); s.material.opacity=.55*(1-u); }
  coal.material.color.setHSL(.06,1,.5+Math.sin(t*6)*.08);
  for(const a of animals){ const u=a.userData; u.t-=dt;
    if(u.t<0){ u.walk=Math.random()<.45; u.t=rnd(1.5,4); if(u.walk) u.dir+=rnd(-1.5,1.5); }
    const pd=Math.hypot(a.position.x-p.position.x,a.position.z-p.position.z), scared=pd<2.6;
    if(scared){ u.walk=true; u.dir=Math.atan2(a.position.x-p.position.x,a.position.z-p.position.z); u.t=Math.max(u.t,.8); }
    if(Math.hypot(a.position.x-u.hx,a.position.z-u.hz)>u.hr) u.dir=Math.atan2(u.hx-a.position.x,u.hz-a.position.z);
    a.rotation.y+=angDiff(u.dir,a.rotation.y)*Math.min(1,dt*3);
    const v=u.walk?u.sp*(scared?2.2:1):0; a.position.x+=Math.sin(a.rotation.y)*v*dt; a.position.z+=Math.cos(a.rotation.y)*v*dt;
    const sw=u.walk?Math.sin(t*8+u.ph)*.5:0; u.legs.forEach((l,i)=>l.rotation.x=(i===0||i===3)?sw:-sw);
    u.head.rotation.x+=((u.walk?0:(Math.sin(t*.35+u.ph)>-.2?.6+Math.sin(t*2+u.ph)*.12:0))-u.head.rotation.x)*Math.min(1,dt*4); }
  catPetT=Math.max(0,catPetT-dt); const petting=catPetT>0;
  catTail.rotation.z=Math.sin(t*(petting?7:2))*.5;
  catEyes.forEach(e=>e.scale.y=petting?.2:(Math.sin(t*.9)>.98?.15:1));
  catHead.rotation.z=petting?Math.sin(t*4)*.18:Math.sin(t*.5)*.06;
  for(let i=hearts.length-1;i>=0;i--){ const h=hearts[i]; h.userData.life-=dt; h.position.y+=dt*.7; h.material.opacity=Math.min(1,h.userData.life);
    if(h.userData.life<=0){ scene.remove(h); hearts.splice(i,1); } }
  for(const sl of slots) if(sl.sw) sl.sw.rotation.x=Math.sin(t*1.2+sl.sw.userData.ph)*.04;

  if(mode==='play'){ let best=null,bd=1e9;
    for(const it of interactables){ const d=Math.hypot(it.pos.x-p.position.x,it.pos.z-p.position.z); if(d<it.r&&d<bd){bd=d;best=it;} }
    if(best!==target){ target=best;
      if(target){ promptEl.innerHTML=(document.body.classList.contains('touch')?'':'<kbd>E</kbd>')+esc(target.label()); promptEl.classList.add('show'); } else promptEl.classList.remove('show'); } }
  for(const a of artMeshes) a.mesh.scale.lerp(target&&target.art===a?big:one,.15);

  const now=performance.now();
  if((rt||chan)&&mode==='play'&&(now-lastSend>(speed>.1?150:2000)||(speed>.1)!==step.lastMoving)){ lastSend=now; step.lastMoving=speed>.1; net.send({t:'s',id:myId,name:myName,look,x:+p.position.x.toFixed(2),z:+p.position.z.toFixed(2),r:+p.rotation.y.toFixed(2),moving:speed>.1}); }
  for(const [id,r] of remotes){ if(now-r.last>6000){ scene.remove(r.p); r.tag.remove(); remotes.delete(id); updateOnline(); continue; }
    r.p.position.x+=(r.x-r.p.position.x)*Math.min(1,dt*10); r.p.position.z+=(r.z-r.p.position.z)*Math.min(1,dt*10);
    r.p.rotation.y+=angDiff(r.rot,r.p.rotation.y)*Math.min(1,dt*10); animatePerson(r.p,r.moving?1:0,t,dt); placeTag(r.tag,r.p,2.75); }
  if(mode==='play'){ myTag.querySelector('.n').textContent=myName||'You'; placeTag(myTag,p,2.75); } else myTag.style.display='none';

  drawMap(); renderer.render(scene,camera); requestAnimationFrame(step);
}
step();

/* ================= FLOW: intro → creator → play ================= */
function ready(){ const b=$('enter'); b.disabled=false; b.textContent='Enter the compound →'; }
$('enter').onclick=()=>{ $('intro').style.display='none'; mode='create'; player.position.set(0,0,46); player.rotation.y=Math.PI; $('creator').classList.add('open'); setTimeout(()=>$('nm').focus(),300); };
$('go').onclick=()=>{ myName=($('nm').value.trim()||'Guest '+Math.floor(rnd(10,99))).slice(0,16);
  localStorage.setItem('compound-name',myName); localStorage.setItem('compound-look',JSON.stringify(look));
  $('creator').classList.remove('open'); mode='play'; track('enter'); player.rotation.y=Math.PI; yaw=0; snapCam(); toast(`Welcome, ${myName}! Walk with W/S and A/D, or the 🕹 joystick.`,3800); };
$('nm').addEventListener('keydown',e=>{ if(e.key==='Enter') $('go').click(); });
addEventListener('resize',()=>{ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight); });

// share/test link: ?at=x,z,yaw  &open=create|shop|pack|bag|cv|contact|art:N|detail:N
const qs=new URLSearchParams(location.search);
if(qs.get('at')||qs.get('open')){ const [x,z,y]=(qs.get('at')||'0,46,0').split(',').map(Number); $('intro').style.display='none';
  myName=myName||'Guest'; player.position.set(x,0,z); yaw=y||0; player.rotation.y=yaw+Math.PI; mode='play'; snapCam();
  const o=qs.get('open')||'';
  if(o==='create'){ mode='create'; $('creator').classList.add('open'); }
  if(o==='shop') openShop(); if(o.startsWith('detail:')) openShop(+o.split(':')[1]); if(o==='pack'){ openShop(); renderPack(); }
  if(o==='bag'){ if(!bag.length){ bag=[{art:5,size:'A3',qty:1,price:1600},{art:'pack',size:'A6 ×18',qty:1,price:1200}]; saveBag(); } openShop(); renderBag(); }
  if(qs.get('hide')){ player.visible=false; myTag.style.visibility='hidden'; }
  if(o==='cv') $('cvView').classList.add('open'); if(o==='paint') $('paintView').classList.add('open'); if(o==='cat') petCat();
 if(o==='contact') $('contactView').classList.add('open');
  if(o.startsWith('art:')) openItem({type:'art',art:ART[+o.split(':')[1]]}); }
window.__dbg={get player(){return player},ART,get mode(){return mode},interactables,remotes};
