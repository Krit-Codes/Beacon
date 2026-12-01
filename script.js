{
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>v<a?a:v>b?b:v, r1=v=>Math.round(v*10)/10, r2=v=>Math.round(v*100)/100;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let usingTouch=false;
const CH=[
 {name:'Ren Kagari',tech:'Thunderclap Lunge',ult:'domain',ultName:'Storm Cathedral',col:0xffd23f,css:'#ffd23f',hp:100,spd:7.6,pow:1,far:1,shirt:0x1b2140,pants:0x101219,sleeve:0x1b2140,hair:0x15151c,domS:{tick:5,slow:.8,stun:.4,rate:.7},perk:'Lightning strikes you every 0.7 seconds for 5 damage and paralyses you, Ren moves 30% faster, his lunge recharges in 0.6s and every hit adds a bolt.',desc:'Rushdown. A lightning lunge closes any gap.'},
 {name:'Mio Sumikawa',tech:'Ink Serpent Volley',ult:'domain',ultName:'Drowned Ink Garden',col:0x2de2c4,css:'#2de2c4',hp:92,spd:7.1,pow:.95,far:1,shirt:0x182033,pants:0x182033,sleeve:0x182033,hair:0x10303a,domS:{tick:4,slow:.5,auto:1,noDash:1},perk:'Ink lashes you every second for 4 damage, ink volleys fire nonstop, you are slowed 50% and cannot dash, and her specials cost half.',desc:'Zoner. A spread of ink cubes.'},
 {name:'Daigo Tetsuya',tech:'Iron Bell Quake',ult:'final',ultName:'Iron Buddha',col:0xff7a2f,css:'#ff7a2f',hp:122,spd:6.2,pow:1.22,far:0,big:1.15,shirt:0x3a2f2a,pants:0x2a221e,sleeve:0x3a2f2a,hair:0,perk:'Grows giant, takes 40% less damage, can\'t be staggered, heals 15 and hits 1.5× harder for 10 seconds.',desc:'Bruiser. A square shockwave you have to jump over.'},
 {name:'Kenji Hoshino',tech:'Gravity Pull',ult:'domain',ultName:'Event Horizon Hall',col:0x8f7bff,css:'#8f7bff',hp:98,spd:6.8,pow:1,far:1,shirt:0x2b2f3d,pants:0x1c1f29,sleeve:0x2b2f3d,hair:0x1d2a5c,domS:{tick:4,slow:.45,noJump:1,freeze:1},perk:'Gravity pins you completely still for 2 seconds when it opens and again every 3 seconds, slams you every second, slows you 55%, stops jumping, and Hollow Purple charges twice as fast for half the cost.',desc:'Controller. Yanks you into punching range from far away.'},
 {name:'Aya Kurobane',tech:'Flicker Step',ult:'final',ultName:'Crimson Overdrive',col:0xff4d6d,css:'#ff4d6d',hp:90,spd:8.1,pow:1,far:1,shirt:0x18181c,pants:0x18181c,sleeve:0x18181c,hair:0x121212,perk:'Near-endless dashes, four jumps, can\'t be staggered and hits 1.5× harder for 10 seconds.',desc:'Assassin. Blinks behind you and kicks.'},
 {name:'Taro Ishikawa',tech:'Echo Clap',ult:'final',ultName:'Resonance Mode',col:0xc9d1dc,css:'#c9d1dc',hp:110,spd:6.8,pow:1.1,far:0,shirt:0x2f4a3a,pants:0x3a3c44,sleeve:null,hair:0x5a3a22,perk:'Both claps become free with only a half-second break between them, he can\'t be staggered and hits 1.5× harder for 10 seconds.',desc:'Brawler. A thunderclap blast up close.'},
 {name:'Kaito Akabane',tech:'Piercing Blood',ult:'final',ultName:'Flowing Red Scale',col:0xe33b6f,css:'#e33b6f',hp:100,spd:7,pow:1.05,far:1,shirt:0x2a1420,pants:0x1a1016,sleeve:0x2a1420,hair:0x4a1020,perk:'Moves faster, Piercing Blood recharges in half a second, Supernova is free, can\'t be staggered and hits 1.5× harder for 10 seconds.',desc:'Marksman. Compresses his blood into a beam that pierces everything in a line.'},
 {name:'Nanase Tsurugi',tech:'Hairpin',ult:'final',ultName:'Straw Doll Frenzy',col:0xff8fd1,css:'#ff8fd1',hp:94,spd:7.3,pow:1,far:1,shirt:0x1c2433,pants:0x1c2433,sleeve:0x1c2433,hair:0x1f4a32,perk:'Throws five nails at once, her third punch often lands a Black Flash, Resonance is free, can\'t be staggered and hits 1.5× harder for 10 seconds.',desc:'Trickster. Hammered nails mark you, then Resonance detonates every mark from anywhere.'},
 {name:'Shin Kurosawa',tech:'Divine Dogs',ult:'domain',ultName:'Chimera Shadow Garden',col:0x58c4ff,css:'#58c4ff',hp:98,spd:7.2,pow:1,far:1,shirt:0x161a28,pants:0x10131c,sleeve:0x161a28,hair:0x1a2448,domS:{tick:4,slow:.6,auto:'dog'},perk:'Shadow wolves bite from the floor every second, more wolves hunt you on their own, you are slowed 40%, Shin dashes almost nonstop, and his special becomes Elephant Drop.',desc:'Summoner. Shadow wolves hunt you, a shadow toad drags you in, and inside his domain an elephant falls from the sky.'},
 {name:'Ryo Kamishiro',tech:'Dismantle',ult:'domain',ultName:'Shrine of Endless Cuts',col:0xff3b3b,css:'#ff3b3b',hp:104,spd:7,pow:1.05,far:1,shirt:0xe8e4da,pants:0x2a2a30,sleeve:0xe8e4da,hair:0x111114,domS:{tick:3,slow:.75,rate:.35},perk:'Invisible cuts land three times a second, you are slowed 25% and Dismantle recharges in half a second.',desc:'Executioner. Flying slashes at range and a Cleave that cuts deeper the tougher you are.'}
];
const ATK={
 L1:{su:.07,ac:.09,rc:.2,rng:2.1,dmg:5,stun:.4,kb:2,vy:0,next:'L2',chain:1},
 L2:{su:.07,ac:.09,rc:.22,rng:2.1,dmg:5,stun:.4,kb:2,vy:0,next:'L3',chain:1},
 L3:{su:.09,ac:.1,rc:.26,rng:2.2,dmg:7,stun:.5,kb:2.5,vy:0,next:'L4',chain:1},
 L4:{su:.13,ac:.1,rc:.4,rng:2.4,dmg:9,stun:.65,kb:11,vy:4,chain:1},
 BR:{su:.05,ac:.56,rc:.35,rng:2.4,dmg:2.2,stun:.45,kb:.8,vy:0,barrage:1,chain:1},
 A3:{su:.08,ac:.12,rc:.3,rng:2.6,dmg:6,stun:.6,kb:6,vy:2,chain:1},
 DA:{su:.04,ac:.2,rc:.3,rng:2.2,dmg:7,stun:.55,kb:6,vy:1,multi:1,dashAtk:1,chain:1},
 SW:{su:.12,ac:.12,rc:.42,rng:2.5,dmg:8,stun:1.1,kb:1.5,vy:7,multi:1,chain:1},
 H:{su:.34,ac:.12,rc:.42,rng:2.7,dmg:13,stun:.75,kb:11,vy:5,heavy:1},
 UP:{su:.16,ac:.14,rc:.36,rng:2.3,dmg:9,stun:1,kb:1,vy:9,multi:1},
 A1:{su:.06,ac:.08,rc:.18,rng:2.4,dmg:4,stun:.55,kb:1,vy:3.2,next:'A2',chain:1},
 A2:{su:.06,ac:.08,rc:.2,rng:2.4,dmg:4,stun:.55,kb:1,vy:3.2,next:'A3',chain:1},
 DS:{su:.12,ac:.3,rc:.35,rng:2.6,dmg:12,stun:.9,kb:2,vy:-22,heavy:1,multi:1}
};
let fidSeq=0;
const DUMMY={name:'Training dummy',tech:'',ult:'none',col:0xe63a2e,css:'#e63a2e',hp:500,spd:0,pow:0,shirt:0xa07a45,pants:0x7a5a32,sleeve:0xa07a45,hair:0};
const TECH=[
 {su:.12,ac:.3,rc:.3,rng:1.9,dmg:11,stun:.6,kb:9,vy:2,lunge:22},
 {su:.22,ac:.05,rc:.35,shoot:1},
 {su:.38,ac:.05,rc:.45,slam:1},
 {su:.22,ac:.05,rc:.35,pull:1},
 {su:.1,ac:.05,rc:.3,blink:1},
 {su:.25,ac:.08,rc:.35,clap:1},
 {su:.35,ac:.05,rc:.35,beam:1},
 {su:.18,ac:.05,rc:.3,nails:1},
 {su:.25,ac:.05,rc:.3,dog:1},
 {su:.15,ac:.05,rc:.25,slashes:1}
];
const SP=[
 {ar:2.5,n:'Divergent Fist',d:'a punch whose cursed energy lands a second time a beat later',cost:20,cd:3,su:.1,ac:.1,rc:.32,rng:2.2},
 {n:'Cursed Speech',d:'"Don\'t move." freezes you anywhere in range for a second, at a small cost to her own health',cost:35,cd:7,su:.3,ac:.05,rc:.4},
 {ar:2.5,n:'Ratio Technique',d:'a 7:3 strike that crits for double damage if it lands at the sweet-spot distance',cost:20,cd:3.5,su:.3,ac:.1,rc:.4,rng:2.7},
 {n:'Hollow Purple',d:'merges red and blue energy into a giant purple blast that tears through everything in a line',cost:50,cd:6,su:.9,ac:.05,rc:.5},
 {ar:9,n:'Projection Rush',d:'locks into frame-perfect motion and rushes in for three rapid hits',cost:25,cd:4,su:.05,ac:.36,rc:.3},
 {n:'Boogie Woogie',d:'claps to swap places with you instantly, hurting and dazing you every time',cost:15,cd:2.5,su:.15,ac:.05,rc:.25},
 {n:'Supernova',d:'bursts a ring of compressed blood orbs that blast everyone near him',cost:25,cd:5,su:.35,ac:.05,rc:.4,ar:4},
 {n:'Resonance',d:'strikes a straw doll to detonate every nail mark on you from any distance, unblockable',cost:20,cd:3,su:.25,ac:.05,rc:.35,ar:28},
 {n:'Shadow Toad',d:'a shadow toad bursts up under you and its tongue yanks you to him; inside his domain it becomes Elephant Drop, a giant shadow elephant falling on you',cost:25,cd:5,su:.25,ac:.05,rc:.35,ar:13},
 {n:'Cleave',d:'a close cut that deals more damage the more maximum health you have',cost:25,cd:4,su:.2,ac:.1,rc:.4,rng:2.8,ar:2.7}
];
const SP3FAST={...SP[3],su:.45};
const ARENA=29.4, DOMR=13;
const DEFB={fwd:'KeyW',back:'KeyS',left:'KeyA',right:'KeyD',jump:'Space',dash:'ShiftLeft',light:'KeyJ',heavy:'KeyK',tech:'KeyL',block:'KeyI',ult:'KeyU',p2:'KeyO',rct:'KeyR',sd:'KeyT',cam:'KeyV'};
const ACTS=[['fwd','Move forward'],['back','Move back'],['left','Strafe left'],['right','Strafe right'],['jump','Jump'],['dash','Dash'],['light','Light attack'],['heavy','Heavy attack'],['tech','Technique'],['block','Block (hold)'],['p2','Special technique'],['ult','Domain / final form'],['rct','Reverse cursed technique (hold)'],['sd','Simple domain'],['cam','Switch camera']];
let B={...DEFB},camMode='tp';
let sens=4,camYaw=0,camPitch=-.32;
try{const s=JSON.parse(localStorage.getItem('dd-binds')||'{}');const miss=[];for(const k in DEFB){if(typeof s[k]==='string')B[k]=s[k];else miss.push(k)}
 for(const k of miss){const used=Object.keys(B).filter(a=>a!==k).map(a=>B[a]);if(used.includes(B[k]))B[k]=['ControlLeft','KeyE','KeyF','KeyG','KeyZ','KeyX','KeyC','KeyB'].find(c=>!used.includes(c))||null}
 if(s.cam_mode==='fp')camMode='fp';if(s.sens>=1&&s.sens<=10)sens=s.sens|0}catch(e){}
function saveB(){try{localStorage.setItem('dd-binds',JSON.stringify({...B,cam_mode:camMode,sens}))}catch(e){}}
const KN={Space:'Space',ShiftLeft:'L-Shift',ShiftRight:'R-Shift',ControlLeft:'L-Ctrl',ControlRight:'R-Ctrl',AltLeft:'L-Alt',AltRight:'R-Alt',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Tab:'Tab',CapsLock:'Caps',Enter:'Enter',Backquote:'`',Comma:',',Period:'.',Slash:'/',Semicolon:';',Quote:"'",BracketLeft:'[',BracketRight:']',Minus:'-',Equal:'=',Backslash:'\\'};
const keyName=c=>!c?'—':c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c.startsWith('Numpad')?'Num '+c.slice(6):KN[c]||c;

/* ---------- scene ---------- */
const renderer=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true});renderer.localClippingEnabled=true;
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene();
const BASE=new THREE.Color(0x151a2b);
scene.background=BASE.clone();scene.fog=new THREE.Fog(BASE.clone(),40,120);
const cam=new THREE.PerspectiveCamera(60,1,.05,250);cam.position.set(0,4,10);scene.add(cam);
const hemi=new THREE.HemisphereLight(0x9aa6ff,0x24140f,.75);scene.add(hemi);
const moonL=new THREE.DirectionalLight(0xffd6c8,.95);moonL.position.set(-12,22,10);scene.add(moonL);
const rim=new THREE.DirectionalLight(0x6f7dff,.45);rim.position.set(10,8,-14);scene.add(rim);
const fill=new THREE.PointLight(0xff5040,.6,45);fill.position.set(0,9,0);scene.add(fill);
let baseFov=60;
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;baseFov=w<h?72:60;cam.fov=camMode==='fp'?baseFov+12:baseFov;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const mat=(col,em)=>new THREE.MeshLambertMaterial({color:col,emissive:em?col:0,emissiveIntensity:em||0});
const BOX=new THREE.BoxGeometry(1,1,1);
function cube(w,h,d,m,x,y,z,parent){const o=new THREE.Mesh(BOX,m);o.scale.set(w,h,d);o.position.set(x,y,z);(parent||scene).add(o);return o}

const _n0=scene.children.length;
function groundTex(){
 const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),n=48,s=1024/n;
 x.fillStyle='#121319';x.fillRect(0,0,1024,1024);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=`hsl(232,7%,${15+Math.random()*9}%)`;x.fillRect(i*s+1,j*s+1,s-2,s-2)}
 x.strokeStyle='rgba(230,58,46,.7)';x.lineWidth=7;for(const r of[110,170,184,330])x.strokeRect(512-r,512-r,r*2,r*2);
 x.lineWidth=4;x.strokeRect(512-80,512-80,160,160);
 x.strokeStyle='rgba(239,230,210,.3)';x.lineWidth=8;x.strokeRect(20,20,984,984);
 const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.anisotropy=4;return t}
cube(61,.6,61,new THREE.MeshLambertMaterial({map:groundTex()}),0,-.3,0);
{const wm=mat(0x3a3a44),wm2=mat(0x2e2e37);for(let i=-30;i<=30;i+=2){if(Math.abs(i)<4)continue;for(const [x,z] of[[i,-30.6],[i,30.6],[-30.6,i],[30.6,i]])cube(2,.7+(i%4?0:.5),1,(i%4?wm:wm2),x,.35,z).rotation.y=Math.abs(x)>30?Math.PI/2:0}}
cube(260,.1,260,mat(0x0e0f16),0,-.6,0);
const moon=cube(14,14,14,new THREE.MeshBasicMaterial({color:0xffcab8,fog:false}),-55,42,-95);moon.rotation.set(.3,.5,.1);
const halo=cube(20,20,20,new THREE.MeshBasicMaterial({color:0xe63a2e,transparent:true,opacity:.16,fog:false}),-55,42,-95);halo.rotation.copy(moon.rotation);
function torii(z,ry){const g=new THREE.Group(),red=mat(0xb3261e),blk=mat(0x111114);
 for(const s of[-1,1])cube(.9,9.5,.9,red,s*5,4.75,0,g);
 cube(14.5,.75,1.1,blk,0,9.6,0,g);cube(12,.55,.7,red,0,8,0,g);cube(.6,1.6,.5,blk,0,8.8,0,g);
 g.position.z=z;g.rotation.y=ry;scene.add(g)}
torii(-42,0);torii(42,Math.PI);
const stone=mat(0x4a4a52),glow=mat(0xffa860,1.2);
for(const [lx,lz] of[[-32,-32],[0,-33],[32,-32],[33,0],[32,32],[0,33],[-32,32],[-33,0],[-16,-33],[16,-33],[-16,33],[16,33],[33,-16],[33,16],[-33,-16],[-33,16]]){const g=new THREE.Group();
 cube(.9,.4,.9,stone,0,.2,0,g);cube(.36,1.2,.36,stone,0,1,0,g);cube(.7,.6,.7,glow,0,1.9,0,g);cube(1.1,.25,1.1,stone,0,2.33,0,g);cube(.6,.25,.6,stone,0,2.58,0,g);
 g.position.set(lx,0,lz);scene.add(g)}
const trunk=mat(0x3b2618),leaf=mat(0x10221b),leaf2=mat(0x16301f);
for(let i=0;i<110;i++){const x=(Math.random()-.5)*170,z=(Math.random()-.5)*170;if(Math.max(Math.abs(x),Math.abs(z))<37||(Math.abs(x)<9))continue;
 const h=2.5+Math.random()*2.5,w=2.6+Math.random()*1.8;cube(.9,h,.9,trunk,x,h/2,z);cube(w,2.2,w,Math.random()<.5?leaf:leaf2,x,h+.8,z);cube(w*.6,1.4,w*.6,leaf,x,h+2.5,z)}
const arenaG=new THREE.Group();for(const o of scene.children.slice(_n0))arenaG.add(o);scene.add(arenaG);

/* ---------- particles: small squares, big glows, twinkles ---------- */
const PMAX=900,tc=new THREE.Color();
function mkPoints(size){const g=new THREE.BufferGeometry(),P=new Float32Array(PMAX*3),C=new Float32Array(PMAX*3);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));
 const o=new THREE.Points(g,new THREE.PointsMaterial({size,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));o.frustumCulled=false;scene.add(o);return{g,P,C,list:[]}}
const PS=[mkPoints(.15),mkPoints(.45)];
function pt(x,y,z,vx,vy,vz,col,life,grav,mode){const L=PS[mode===1?1:0].list;if(L.length>=PMAX)L.shift();tc.setHex(col);L.push({x,y,z,vx,vy,vz,life,max:life,r:tc.r,g:tc.g,b:tc.b,grav:grav||0,tw:mode===2})}
function emit(x,y,z,n,col,spd,life,grav,mode){for(let i=0;i<n;i++){const a=Math.random()*6.283,b=Math.random()*2-1,s=spd*(.4+Math.random()*.6),q=Math.sqrt(1-b*b);pt(x,y,z,Math.cos(a)*q*s,b*s,Math.sin(a)*q*s,col,life*(.6+Math.random()*.4),grav,mode)}}
function updParts(dt){const tm=performance.now()/1000;for(const S of PS){const L=S.list;let j=0;for(let i=0;i<L.length;i++){const p=L[i];p.life-=dt;if(p.life<=0)continue;p.vy-=p.grav*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const d=Math.exp(-2.5*dt);p.vx*=d;p.vz*=d;L[j++]=p}L.length=j;
 for(let i=0;i<PMAX;i++){const o=i*3;if(i<j){const p=L[i];let k=p.life/p.max;if(p.tw)k*=.35+.65*Math.abs(Math.sin(tm*14+i));S.P[o]=p.x;S.P[o+1]=p.y;S.P[o+2]=p.z;S.C[o]=p.r*k;S.C[o+1]=p.g*k;S.C[o+2]=p.b*k}else S.P[o+1]=-999}
 S.g.attributes.position.needsUpdate=true;S.g.attributes.color.needsUpdate=true}}
function sqOutline(size,th,col,op){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false}),h=size/2;
 for(const [x,z,w,d] of[[0,h,size+th,th],[0,-h,size+th,th],[h,0,th,size],[-h,0,th,size]]){const b=new THREE.Mesh(BOX,m);b.scale.set(w,.03,d);b.position.set(x,0,z);g.add(b)}
 g.userData.m=m;scene.add(g);return g}

/* ---------- line effects: streaks, lightning, starburst flashes, square shockwaves, screen fx ---------- */
const SMAX=900,sGeo=new THREE.BoxGeometry(1,1,1);sGeo.translate(0,0,-.5);
const sMesh=new THREE.InstancedMesh(sGeo,new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),SMAX);
sMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);sMesh.setColorAt(0,new THREE.Color(0,0,0));sMesh.count=0;sMesh.frustumCulled=false;scene.add(sMesh);
const streaks=[],dum=new THREE.Object3D();
function streak(x,y,z,vx,vy,vz,col,life,len,w,grav,dx,dy,dz){if(streaks.length>=SMAX)streaks.shift();tc.setHex(col);streaks.push({x,y,z,vx,vy,vz,life,max:life,len,w,grav:grav||0,r:tc.r,g:tc.g,b:tc.b,dx:dx==null?vx:dx,dy:dy==null?vy:dy,dz:dz==null?vz:dz})}
function burst(x,y,z,n,col,spd,life,len,w,upBias){for(let i=0;i<n;i++){const a=Math.random()*6.283,b=Math.random()*2-1+(upBias||0),q=Math.sqrt(Math.max(0,1-b*b)),s=spd*(.5+Math.random()*.5);streak(x,y,z,Math.cos(a)*q*s,b*s,Math.sin(a)*q*s,col,life*(.6+Math.random()*.4),len,w)}}
function bolt(ax,ay,az,bx,by,bz,col,life,w){const n=8;let px=ax,py=ay,pz=az;const L=Math.hypot(bx-ax,by-ay,bz-az),j=Math.min(.6,L*.12);
 for(let i=1;i<=n;i++){const k=i/n,J=i<n?j:0,nx=ax+(bx-ax)*k+(Math.random()-.5)*J*2,ny=ay+(by-ay)*k+(Math.random()-.5)*J*2,nz=az+(bz-az)*k+(Math.random()-.5)*J*2;
  const dx=nx-px,dy=ny-py,dz=nz-pz;streak(nx,ny,nz,0,0,0,col,life,Math.hypot(dx,dy,dz)||.01,w||.07,0,dx,dy,dz);streak(nx,ny,nz,0,0,0,0xffffff,life*.6,Math.hypot(dx,dy,dz)||.01,(w||.07)*.4,0,dx,dy,dz);px=nx;py=ny;pz=nz}}
function updStreaks(dt){let j=0;for(const s of streaks){s.life-=dt;if(s.life<=0)continue;s.vy-=s.grav*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;const d=Math.exp(-3*dt);s.vx*=d;s.vz*=d;streaks[j++]=s}streaks.length=j;
 for(let i=0;i<j;i++){const s=streaks[i],k=s.life/s.max;let dx=s.vx,dy=s.vy,dz=s.vz;if(dx*dx+dy*dy+dz*dz<1e-4){dx=s.dx;dy=s.dy;dz=s.dz}if(Math.abs(dx)<1e-5&&Math.abs(dz)<1e-5)dx=1e-4;
  dum.position.set(s.x,s.y,s.z);dum.lookAt(s.x+dx,s.y+dy,s.z+dz);const w=s.w*(.35+.65*k);dum.scale.set(w,w,s.len*(.4+.6*k));dum.updateMatrix();sMesh.setMatrixAt(i,dum.matrix);tc.setRGB(s.r*k,s.g*k,s.b*k);sMesh.setColorAt(i,tc)}
 sMesh.count=j;sMesh.instanceMatrix.needsUpdate=true;if(sMesh.instanceColor)sMesh.instanceColor.needsUpdate=true}
function rayTex(rays,long){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.translate(128,128);x.globalCompositeOperation='lighter';
 for(let i=0;i<rays;i++){const a=i/rays*6.283+(long?0:Math.random()*.2),L=long?(i%2?60:126):70+Math.random()*56,w=long?(i%2?4:7):2+Math.random()*4;const g=x.createLinearGradient(0,0,Math.cos(a)*L,Math.sin(a)*L);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.strokeStyle=g;x.lineWidth=w;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*L,Math.sin(a)*L);x.stroke()}
 x.fillStyle='#fff';x.fillRect(-14,-14,28,28);x.rotate(.785);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(-20,-20,40,40);return new THREE.CanvasTexture(c)}
const STAR=rayTex(18,false),CROSS=rayTex(8,true);
const flashes=[];
function flash(x,y,z,col,size,life,tex){const m=new THREE.SpriteMaterial({map:tex||STAR,color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,rotation:Math.random()*6.283});const sp=new THREE.Sprite(m);sp.position.set(x,y,z);sp.scale.set(.01,.01,1);scene.add(sp);flashes.push({sp,life,max:life,size})}
function updFlashes(dt){for(let i=flashes.length-1;i>=0;i--){const f=flashes[i];f.life-=dt;const k=f.life/f.max;if(k<=0){scene.remove(f.sp);f.sp.material.dispose();flashes.splice(i,1);continue}const sc=f.size*(.35+.65*(1-k*k));f.sp.scale.set(sc,sc,1);f.sp.material.opacity=Math.min(1,k*1.6)}}
const shocks=[];
function shockSq(x,y,z,col,size,life,th){const g=sqOutline(2,th||.14,col,.9);g.userData.m.blending=THREE.AdditiveBlending;g.position.set(x,y,z);g.rotation.y=Math.random()*1.57;shocks.push({g,life,max:life,size})}
function updShocks(dt){for(let i=shocks.length-1;i>=0;i--){const f=shocks[i];f.life-=dt;const k=f.life/f.max;if(k<=0){scene.remove(f.g);shocks.splice(i,1);continue}const s=Math.max(.01,f.size*(1-k*k*k));f.g.scale.set(s,1,s);f.g.userData.m.opacity=k*.9}}
const fxc=$('#fx'),fx2=fxc.getContext('2d');let speedT=0,speedC='255,255,255',fxDirty=false;
function speedLines(t,c){if(RM)return;speedT=Math.max(speedT,t);speedC=c||'255,255,255'}
function screenFlash(col,op,ms){if(RM)return;try{$('#flash2').animate([{opacity:op,background:col},{opacity:0,background:col}],{duration:ms||150,easing:'ease-out'})}catch(e){}}
function drawSpeed(dt){if(speedT<=0){if(fxDirty){fx2.clearRect(0,0,fxc.width,fxc.height);fxDirty=false}return}speedT-=dt;fxDirty=true;
 if(fxc.width!==innerWidth||fxc.height!==innerHeight){fxc.width=innerWidth;fxc.height=innerHeight}
 const W=fxc.width,H=fxc.height,cx=W/2,cy=H/2,Rr=Math.hypot(W,H)/2;fx2.clearRect(0,0,W,H);fx2.strokeStyle=`rgba(${speedC},${Math.min(1,speedT*4)*.55})`;
 for(let i=0;i<80;i++){const a=Math.random()*6.283,r0=Rr*(.42+Math.random()*.32);fx2.lineWidth=1+Math.random()*3.5;fx2.beginPath();fx2.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);fx2.lineTo(cx+Math.cos(a)*Rr,cy+Math.sin(a)*Rr);fx2.stroke()}}
function ambient(){const r=Math.random();
 if(r<.35)pt((Math.random()-.5)*60,0,(Math.random()-.5)*60,(Math.random()-.5)*.4,.9+Math.random(),(Math.random()-.5)*.4,0xe63a2e,3.5);
 else if(r<.5)pt((Math.random()-.5)*58,.5+Math.random()*3,(Math.random()-.5)*58,(Math.random()-.5)*.6,(Math.random()-.5)*.3,(Math.random()-.5)*.6,0x8f6bff,3,0,2);
 else if(r<.58){const L=[[-32,-32],[32,-32],[32,32],[-32,32],[0,-33],[0,33],[33,0],[-33,0]][Math.random()*8|0];pt(L[0]+(Math.random()-.5)*4,1+Math.random()*3,L[1]+(Math.random()-.5)*4,(Math.random()-.5)*.5,(Math.random()-.5)*.5,(Math.random()-.5)*.5,0xffc860,2.5,0,2)}}

/* ---------- audio ---------- */
let AC=null,nbuf=null;
function audio(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*.5|0;nbuf=AC.createBuffer(1,n,AC.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}if(AC.state==='suspended')AC.resume()}catch(e){AC=null}}
function tone(f,dur,type,vol,slide){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,f*slide),t+dur);g.gain.setValueAtTime(vol||.15,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02)}
function noise(dur,vol,freq){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nbuf;f.type='bandpass';f.frequency.value=freq||1200;f.Q.value=.8;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+dur)}
const sfx={hit:()=>{noise(.12,.35,900);tone(140,.16,'sine',.35,.4)},block:()=>{tone(1100,.05,'square',.06);noise(.05,.15,3000)},whiff:()=>noise(.07,.07,2500),tick:()=>tone(520,.08,'triangle',.08),
 bf:()=>{noise(.35,.6,500);tone(70,.6,'sawtooth',.3,.3);tone(1800,.25,'square',.08,.2)},dom:()=>{tone(55,2.2,'sawtooth',.16,2.5);tone(82,2.2,'sine',.2,1.5)},cast:()=>tone(300,.9,'triangle',.1,3),
 ff:()=>{tone(110,1.4,'sawtooth',.18,3);noise(.6,.3,400)},dash:()=>noise(.15,.12,1800),jump:()=>tone(300,.1,'sine',.06,1.8),shoot:()=>tone(700,.2,'square',.05,.4),slam:()=>{noise(.4,.5,200);tone(60,.4,'sine',.4,.5)},
 pull:()=>tone(180,.35,'sawtooth',.12,.3),blink:()=>{tone(1400,.12,'square',.06,.3);noise(.08,.15,4000)},clap:()=>{noise(.25,.6,1500);tone(90,.3,'square',.2,.5)},speech:()=>{tone(160,.5,'sawtooth',.15,.6);noise(.3,.2,700)},purple:()=>{tone(90,1,'sawtooth',.25,4);noise(.6,.4,300)},heal:()=>tone(660,.15,'sine',.04,1.5),ko:()=>tone(220,1,'triangle',.25,.25),gong:()=>{tone(196,1.4,'sine',.22);tone(392,1,'sine',.08)}};

/* ---------- game state ---------- */
let training=false,cull=false,cullNet=false,fighters=[],myId='me',mode='menu',online=false,role='host',net=null,me=null,opp=null,preview=null,paused=false;
let match={rd:0,rn:0,ph:'lobby',phT:0,sc:[0,0],t:99,w:-1};
let outHits=[],hitSeq=0,lastHit=0,oppPeer=null,oppName='',lastPres=null,oppKo=false,oppRm=false,wantRm=0,lostT=0,prevPh='',hitstop=0,shake=0,banT=0,joinT=0;
let sel=0,myName='';
const tmpV=new THREE.Vector3(),look=new THREE.Vector3(),camT=new THREE.Vector3();
const myIdx=()=>role==='host'?0:1;
const cheb=(ax,az,bx,bz)=>Math.max(Math.abs(ax-bx),Math.abs(az-bz));

/* ---------- fighter (all boxes) ---------- */
class Fighter{
 constructor(ci,puppet,cdef){this.id='f'+(++fidSeq);this.marks={};this.trapK={};this.gy=0;this.ci=ci;this.c=cdef||CH[ci];this.dummy=ci<0;this.puppet=puppet;this.build();this.reset(0)}
 build(){
  const c=this.c,id=this.ci,g=this.g=new THREE.Group();scene.add(g);
  const body=this.body=new THREE.Group();g.add(body);this.base=c.big||1;body.scale.setScalar(this.base);
  const skin=mat(id<0?0xc9a35a:0xe2b48f),shirt=mat(c.shirt),pants=mat(c.pants),sleeve=c.sleeve==null?skin:mat(c.sleeve),dark=mat(0x0b0b10),hair=mat(c.hair||0x111111),trim=mat(c.col,.3),white=mat(0xf4f1ea);
  this.hand=mat(c.col,.9);
  const B=(w,h,d,m,x,y,z,p)=>cube(w,h,d,m,x,y,z,p);
  const leg=s=>{const h=new THREE.Group();h.position.set(s*.125,.75,0);body.add(h);B(.25,.75,.25,pants,0,-.375,0,h);B(.26,.12,.28,dark,0,-.69,.01,h);return h};
  this.lR=leg(-1);this.lL=leg(1);
  const torso=this.torso=new THREE.Group();torso.position.y=.75;body.add(torso);
  B(.5,.75,.25,shirt,0,.375,0,torso);B(.52,.08,.27,trim,0,.04,0,torso);
  const head=this.head=new THREE.Group();head.position.y=.75;torso.add(head);
  B(.5,.5,.5,skin,0,.25,0,head);
  B(.12,.08,.02,white,-.11,.24,.255,head);B(.12,.08,.02,white,.11,.24,.255,head);
  B(.06,.08,.025,dark,-.08,.24,.258,head);B(.06,.08,.025,dark,.08,.24,.258,head);
  B(.16,.04,.02,mat(0x9a5a4a),0,.1,.255,head);
  const H=(w,h,d,x,y,z,m)=>B(w,h,d,m||hair,x,y,z,head);
  if(id<0){const x1=B(.16,.04,.03,dark,-.11,.24,.27,head),x2=B(.16,.04,.03,dark,-.11,.24,.27,head),x3=B(.16,.04,.03,dark,.11,.24,.27,head),x4=B(.16,.04,.03,dark,.11,.24,.27,head);x1.rotation.z=x3.rotation.z=.785;x2.rotation.z=x4.rotation.z=-.785;
   B(.54,.1,.54,mat(0xb08a48),0,.5,0,head);B(.3,.3,.03,mat(0xe63a2e),0,.42,.13,torso);B(.18,.18,.04,mat(0xf4f1ea),0,.42,.135,torso);B(.52,.06,.27,mat(0x5a4022),0,.15,0,torso)}
  else if(id===0){H(.54,.14,.54,0,.55,0);H(.54,.34,.1,0,.34,-.23);H(.08,.2,.5,-.25,.38,0);H(.08,.2,.5,.25,.38,0);
   for(const [x,z] of[[-.15,.1],[.12,.12],[0,-.1],[-.18,-.15],[.18,-.12]]){const k=H(.14,.18,.14,x,.68,z);k.rotation.set(.3*z*3,.785,.3*x*3)}
   H(.1,.16,.56,.16,.6,0,mat(c.col,.4));B(.53,.08,.53,mat(c.col,.5),0,.42,0,head)}
  else if(id===1){H(.54,.12,.54,0,.55,0);H(.54,.85,.12,0,.05,-.27);H(.08,.4,.3,-.27,.25,.1);H(.08,.4,.3,.27,.25,.1);H(.5,.1,.06,0,.46,.26);
   B(.08,.08,.08,mat(c.col,.8),.2,.47,.28,head);B(.56,.26,.31,mat(0x101828),0,-.08,0,torso);B(.12,.4,.02,trim,0,.4,.13,torso)}
  else if(id===2){B(.5,.04,.02,dark,0,.33,.255,head);
   for(let i=0;i<8;i++){const a=i/8*6.283;B(.08,.08,.08,mat(0x6b3a1e),Math.sin(a)*.25,.72,Math.cos(a)*.15,torso)}
   const sash=B(.12,.9,.27,mat(c.col,.25),0,.38,0,torso);sash.rotation.z=.6}
  else if(id===3){H(.54,.14,.54,0,.55,0);H(.54,.3,.1,0,.36,-.23);H(.3,.12,.08,-.1,.48,.25);H(.08,.18,.4,-.25,.4,0);H(.08,.18,.4,.25,.4,0);
   for(const x of[-.11,.11])B(.16,.12,.02,dark,x,.24,.27,head);B(.08,.03,.02,dark,0,.26,.27,head);
   B(.54,.5,.06,shirt,0,-.24,-.14,torso);B(.06,.75,.02,trim,-.16,.375,.13,torso);B(.06,.75,.02,trim,.16,.375,.13,torso)}
  else if(id===4){H(.54,.14,.54,0,.55,0);H(.54,.3,.1,0,.36,-.23);H(.5,.12,.06,0,.44,.26);H(.08,.25,.4,-.26,.35,0);H(.08,.25,.4,.26,.35,0);
   const pt_=H(.16,.45,.16,0,.25,-.36);pt_.rotation.x=.35;H(.17,.12,.17,0,.02,-.44,mat(c.col,.5));
   B(.56,.13,.31,mat(c.col,.35),0,.72,0,torso);B(.14,.35,.05,mat(c.col,.35),.12,.5,-.16,torso)}
  else if(id===6){H(.54,.14,.54,0,.55,0);H(.54,.32,.1,0,.35,-.23);H(.5,.1,.06,0,.46,.26);H(.08,.24,.42,-.26,.37,0);H(.08,.24,.42,.26,.37,0);H(.16,.16,.16,.15,.66,.05);
   B(.06,.08,.027,mat(c.col,.9),-.08,.24,.26,head);B(.06,.08,.027,mat(c.col,.9),.08,.24,.26,head);B(.56,.2,.3,mat(0x3a1a28),0,.8,0,torso);B(.54,.5,.06,shirt,0,-.24,-.14,torso);B(.05,.75,.02,trim,0,.375,.13,torso)}
  else if(id===7){H(.54,.12,.54,0,.55,0);H(.54,.32,.1,0,.36,-.23);H(.5,.12,.06,0,.45,.26);for(const sx of[-.34,.34]){H(.14,.14,.14,sx,.45,-.08);H(.12,.45,.12,sx,.16,-.1)}
   B(.06,.06,.06,mat(c.col,.8),-.2,.5,.27,head);B(.56,.24,.31,mat(0x141a26),0,-.08,0,torso);B(.07,.32,.07,mat(0x6b4a2a),.3,.02,.12,torso);B(.22,.1,.12,mat(0x8a8a96),.3,.2,.12,torso)}
  else if(id===8){H(.54,.14,.54,0,.55,0);H(.54,.32,.1,0,.35,-.23);for(const [x,z] of[[-.16,.12],[.14,.14],[0,-.1],[.2,-.12],[-.2,-.06]]){const k=H(.16,.16,.16,x,.66,z);k.rotation.y=.6}H(.46,.1,.06,0,.45,.26);
   B(.6,.3,.16,mat(0x0e111b),0,.74,-.19,torso);B(.3,.16,.02,mat(c.col,.6),0,.55,.13,torso)}
  else if(id===9){H(.54,.14,.54,0,.55,0);H(.54,.34,.1,0,.34,-.23);H(.5,.1,.06,0,.46,.26);H(.14,.14,.14,0,.5,-.3);H(.12,.75,.12,0,.05,-.34);
   const sc=B(.03,.22,.02,mat(0xa04040),.12,.27,.258,head);sc.rotation.z=.3;B(.52,.1,.27,mat(c.col,.4),0,.12,0,torso);B(.12,.75,.02,mat(0xcfc8b8),-.08,.375,.13,torso).rotation.z=.25}
  else{H(.54,.12,.54,0,.55,0);H(.54,.3,.1,0,.36,-.23);for(const [x,z] of[[-.14,.16],[.15,.1],[.02,-.12],[-.2,-.08]])H(.18,.12,.18,x,.64,z);H(.4,.1,.08,.04,.47,.25);
   B(.04,.04,.02,mat(0x8a5a4a),.16,.36,.255,head)}
  const arm=s=>{const sh=new THREE.Group();sh.position.set(s*.375,.7,0);torso.add(sh);
   B(.25,.55,.25,sleeve,0,-.225,0,sh);if(id===5)B(.26,.1,.26,mat(c.col,.3),0,-.46,0,sh);
   const f=B(.25,.2,.25,this.hand,0,-.6,0,sh);sh.userData.fist=f;return sh};
  this.aR=arm(-1);this.aL=arm(1);
  this.mats=[];g.traverse(o=>{if(o.isMesh&&!this.mats.includes(o.material))this.mats.push(o.material)});this.mats0=this.mats.map(m=>[m.emissive.getHex(),m.emissiveIntensity]);this.hf=0;this.hfOn=false;
  this.sh=cube(.8,.02,.8,new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.42,depthWrite:false}),0,.02,0);
  this.ring=sqOutline(1.7,.1,this.puppet?0xe63a2e:0xefe6d2,.75);
  this.sdM=sqOutline(2.6,.1,0xffffff,.9);this.sdM.visible=false;this.ds=0;this.domG=c.ult==='domain'?buildDomain(this):null;
 }
 setRing(col){this.ring.userData.m.color.setHex(col)}
 dispose(){for(const o of[this.g,this.sh,this.ring,this.domG,this.sdM])if(o)scene.remove(o)}
 reset(side){
  this.p=new THREE.Vector3(side?7:-7,0,0);this.np=this.p.clone();this.lastP=this.p.clone();
  this.vy=0;this.kx=0;this.kz=0;this.hp=this.c.hp;this.trail=this.hp;this.ce=25;this.stun=0;this.inv=0;this.dashCD=0;this.techCD=0;this.jumps=0;this.autoT=1;this.spCD=0;this.spiked=false;this.react=null;this.lastHitAt=0;this.sd=0;this.pend=null;
  this.queued=false;this.bfN=false;this.bfC=false;this.dom=0;this.ff=0;this.domC={x:0,z:0};this.domTick=1;this.blocking=false;this.ko=false;
  this.yaw=side?-Math.PI/2:Math.PI/2;this.yawT=this.yaw;this.dash={x:0,z:0};this.mv=0;this.setSt('idle');
 }
 setSt(s){if(s!==this.st)this.arcDone=false;this.st=s;this.stT=0;this.hitDone=false;this.fired=false;this.dived=false;this.rushN=0;this.rushT=0;this.brN=0;this.brT=0;this.arcDone=false}
 tryCancel(I){const gr=this.p.y<=this.gy+.001;
  if(I.tech&&this.ce>=this.techCost()&&this.techCD<=0){this.ce-=this.techCost();this.techCD=this.techCDv();this.setSt('T');if(this.ci===2&&gr)this.vy=6;if(this.ci===0)sfx.dash();flash(this.p.x,this.p.y+1.2,this.p.z,this.c.col,2.2,.15);return true}
  if(I.p2&&this.ce>=this.spCost()&&this.spCD<=0){this.ce-=this.spCost();this.spCD=this.ci===5&&this.ff>0?.5:SP[this.ci].cd;this.setSt('P');if(this.ci===3)sfx.cast();flash(this.p.x,this.p.y+1.2,this.p.z,this.c.col,2.2,.15);return true}
  return false}
 atkData(){return this.st==='T'?TECH[this.ci]:this.st==='P'?(this.ci===3&&this.dom>0?SP3FAST:SP[this.ci]):ATK[this.st]}
 spCost(){return (this.ci===5||this.ci===6||this.ci===7)&&this.ff>0?0:SP[this.ci].cost*(this.dom>0&&(this.ci===1||this.ci===3)?.5:1)}
 techCost(){return this.ci===5&&this.ff>0?0:15}
 techCDv(){const i=this.ci;if(this.ff>0&&(i===5||i===6))return .5;if(this.dom>0&&(i===0||i===9))return i===0?.6:.5;return this.dom>0?1.2:2.4}
 pw(){return this.c.pow*(this.dom>0?1.4:1)*(this.ff>0?1.5:1)}
 cone(T,deg){if(this.sure||this.aimYaw==null)return true;const dx=T.p.x-this.p.x,dz=T.p.z-this.p.z,d=Math.hypot(dx,dz);if(d<1)return true;return(dx*Math.sin(this.yaw)+dz*Math.cos(this.yaw))/d>Math.cos(deg*Math.PI/180)}
 traps(){const out=[];for(const X of fighters){if(X.dom<=0)continue;if(X===this){out.push(X);continue}const k=X.id+':'+X.domC.x.toFixed(1)+','+X.domC.z.toFixed(1);if(this.trapK[k]==null)this.trapK[k]=Math.hypot(this.p.x-X.domC.x,this.p.z-X.domC.z)<DOMR+3;if(this.trapK[k])out.push(X)}return out}
 inDomOf(T){return T.dom>0&&cheb(this.p.x,this.p.z,T.domC.x,T.domC.z)<DOMR}
 update(dt,I,T,live){
  if(this.csLock)return;
  const c=this.c;this.stT+=dt;this.stun-=dt;this.inv-=dt;this.dashCD-=dt;this.techCD-=dt;this.spCD-=dt;if(this.hq>0)this.hq-=dt;if(this.dashEndT>0)this.dashEndT-=dt;if(this.cqT>0)this.cqT-=dt;if(this.sd>0)this.sd-=dt;
  if(this.ff>0)this.ff-=dt;if(this.dom>0&&!this.ko)this.hp=Math.min(c.hp,this.hp+2*dt);
  if(this.pend){this.pend.t-=dt;if(this.pend.t<=0){const q=this.pend;this.pend=null;if(!q.T.ko){const X=q.T.p.x,Y=q.T.p.y+1.3,Z=q.T.p.z;flash(X,Y,Z,c.col,3.5,.25,CROSS);shockSq(X,Y-1.2,Z,c.col,2.2,.3,.12);burst(X,Y,Z,14,c.col,18,.25,1,.06);deliver(this,q.T,{dmg:q.dmg,kx:q.fx*8,kz:q.fz*8,stun:.5,vy:2,f:0})}}}
  if(this.dom>0){this.dom-=dt;this.domTick-=dt;
   if(this.domTick<=0){this.domTick=c.domS.rate||1;for(const V of domVictims(this,T)){domTickFx(this,V);deliver(this,V,{dmg:c.domS.tick,kx:0,kz:0,stun:c.domS.stun||0,vy:0,f:4})}}
   if(c.domS.freeze){this.frzT-=dt;if(this.frzT<=0){this.frzT=3;for(const T of domVictims(this,T)){const X=T.p.x,Y=T.p.y,Z=T.p.z;
    for(let i=0;i<16;i++){const a=i/16*6.283;streak(X+Math.cos(a)*1.6,Y+3,Z+Math.sin(a)*1.6,-Math.cos(a)*4,-14,-Math.sin(a)*4,i%2?c.col:0xffffff,.4,1.8,.07)}
    shockSq(X,.06,Z,c.col,2,.6,.2);flash(X,Y+1.2,Z,c.col,4,.4,CROSS);sfx.pull();
    deliver(this,T,{dmg:0,kx:0,kz:0,stun:this.frzFirst?2.2:1.4,vy:0,f:4})}this.frzFirst=false}}
   if(c.domS.auto&&!T.ko){this.autoT-=dt;if(this.autoT<=0){this.autoT=c.domS.auto==='dog'?2:.9;const dx=T.p.x-this.p.x,dz=T.p.z-this.p.z,d=Math.hypot(dx,dz)||1;if(c.domS.auto==='dog'){const pr=spawnProj(this,'dog',this.p.x+dz/d*1.5,this.p.y,this.p.z-dx/d*1.5,dx/d*14,dz/d*14);pr.tgt=T}else spawnProj(this,'orb',this.p.x,this.p.y+2.4,this.p.z,dx/d*14,dz/d*14)}}}
  const dx=T.p.x-this.p.x,dz=T.p.z-this.p.z,d=Math.hypot(dx,dz)||1;let fx=dx/d,fz=dz/d;
  if(this.aimYaw!=null){if(!this.ko)this.yaw=this.aimYaw;fx=Math.sin(this.yaw);fz=Math.cos(this.yaw)}
  else if(!this.ko)this.yaw=Math.atan2(fx,fz);
  this.sure=this.dom>0&&!T.ko&&T.inDomOf(this);const afx=this.sure?dx/d:fx,afz=this.sure?dz/d:fz;
  this.gy=cull?groundAt(this.p.x,this.p.z,this.p.y):0;const ground=this.p.y<=this.gy+.001;if(ground)this.jumps=0;
  let mx=0,mz=0,spd=c.spd*(this.ff>0?(this.ci===6?1.4:1.25):1)*(this.ci===0&&this.dom>0?1.3:1);const DX=cull?fighters.find(x=>x!==this&&x.dom>0&&this.inDomOf(x)):(this.inDomOf(T)?T:null),inD=!!DX&&!(this.sd>0);
  if(inD)spd*=DX.c.domS.slow;
  this.blocking=false;
  if(this.ko){}
  else if(this.stun>0){if(this.st!=='stun')this.setSt('stun')}
  else{
   if(this.st==='stun')this.setSt('idle');
   const a=this.atkData();
   if(a)this.runAtk(a,dt,T,afx,afz,d,I);
   else if(this.st==='dash'&&I.light&&this.stT>.03){this.setSt('DA');this.queued=false}
   else if(this.st==='dash'){this.p.x+=this.dash.x*19*dt;this.p.z+=this.dash.z*19*dt;
    for(let i=0;i<2;i++)streak(this.p.x+(Math.random()-.5)*.6,this.p.y+.3+Math.random()*1.6,this.p.z+(Math.random()-.5)*.6,this.dash.x*.5,0,this.dash.z*.5,i?0xffffff:c.col,.22,1.8,.04);
    if(this.p.y<.05&&Math.random()<.5)pt(this.p.x,.1,this.p.z,(Math.random()-.5)*2,.6,(Math.random()-.5)*2,0x6a6a78,.5,0,1);if(this.stT>.2){this.dashEndT=.6;this.setSt('idle')}}
   else if(this.st==='dom'){if(this.stT>1.6&&!(cs&&cs.type==='clash')){this.openDomain(this.p.x,this.p.z);this.setSt('idle')}}
   else if(this.st==='rct'){if(!I.rct||this.ce<=0||this.hp>=c.hp)this.setSt('idle');else{this.ce=Math.max(0,this.ce-20*dt);this.hp=Math.min(c.hp,this.hp+6*dt);if(Math.random()<.8)pt(this.p.x+(Math.random()-.5)*1.4,this.p.y+Math.random()*.5,this.p.z+(Math.random()-.5)*1.4,0,2.5,0,0xb8ffd0,.9,0,2);if(Math.random()<.25)streak(this.p.x+(Math.random()-.5)*1.2,this.p.y+.2,this.p.z+(Math.random()-.5)*1.2,0,4,0,0xd8ffe8,.4,.8,.03)}}
   else if(this.st==='ffc'){if(this.stT>1.2){this.ff=10;if(this.ci===2)this.hp=Math.min(c.hp,this.hp+15);this.setSt('idle');onFinal(this)}}
   else{
    const ix=I.mx,iz=I.mz,il=Math.hypot(ix,iz);
    if(I.block&&ground)this.blocking=true;
    if(I.ult&&this.ce>=100&&this.dom<=0&&this.ff<=0&&c.ult!=='none'){this.ce=0;this.inv=1.8;const dm=c.ult==='domain';this.setSt(dm?'dom':'ffc');dm?sfx.cast():sfx.ff();startCS(dm?'dom':'ff',this)}
    else if(I.sd&&this.ce>=30&&this.sd<=0){this.ce-=30;this.sd=4;sfx.block();shockSq(this.p.x,.06,this.p.z,0xffffff,1.3,.35,.1);flash(this.p.x,this.p.y+1,this.p.z,0xffffff,2,.18)}
    else if(I.rct&&ground&&this.ce>1&&this.hp<c.hp){this.setSt('rct');sfx.heal()}
    else if(I.dash&&this.dashCD<=0&&!(inD&&DX.c.domS.noDash)){let vx=-fx,vz=-fz;if(il>0){vx=(fx*iz-fz*ix)/il;vz=(fz*iz+fx*ix)/il}this.dash={x:vx,z:vz};this.dashCD=(this.ff>0&&this.ci===4)||(this.dom>0&&this.ci===8)?.15:.55;this.inv=.18;this.setSt('dash');sfx.dash();if(this===me)speedLines(.18);flash(this.p.x,this.p.y+1,this.p.z,c.col,1.5,.12)}
    else if(I.light&&!this.blocking){this.setSt(ground?'L1':'A1');this.queued=false;this.bfC=false;if(!ground)this.vy=clamp(this.vy,-1,1.5)}
    else if(I.heavy&&!this.blocking){this.queued=false;this.dashH=this.dashEndT>0&&behindOf(this,T);if(!ground)this.setSt('DS');else this.setSt(I.mz>.5?'UP':I.mz<-.5?'SW':'H')}
    else if(I.tech&&!this.blocking&&this.ce>=this.techCost()&&this.techCD<=0){this.ce-=this.techCost();this.techCD=this.techCDv();this.setSt('T');if(this.ci===2&&ground)this.vy=6;if(this.ci===0)sfx.dash()}
    else if(I.p2&&!this.blocking&&this.ce>=this.spCost()&&this.spCD<=0){this.ce-=this.spCost();this.spCD=this.ci===5&&this.ff>0?.5:SP[this.ci].cd;this.setSt('P');if(this.ci===3)sfx.cast()}
    else{
     const maxJ=this.ff>0&&this.ci===4?4:2,noJ=inD&&DX.c.domS.noJump;
     if(I.jump&&!this.blocking&&!noJ&&(ground||this.jumps<maxJ)){const air=!ground;this.vy=air?10:9.5;this.jumps=air?Math.max(this.jumps,1)+1:1;sfx.jump();
      if(air){shockSq(this.p.x,this.p.y+.05,this.p.z,c.col,1.6,.3,.1);for(let i=0;i<8;i++){const a=i/8*6.283;streak(this.p.x+Math.cos(a)*.4,this.p.y,this.p.z+Math.sin(a)*.4,Math.cos(a)*3,-6,Math.sin(a)*3,i%2?0xffffff:c.col,.25,.9,.04)}flash(this.p.x,this.p.y+.2,this.p.z,c.col,1.6,.15);tone(520,.08,'sine',.05,1.6)}
      else for(let i=0;i<6;i++)pt(this.p.x,.1,this.p.z,(Math.random()-.5)*3,.8,(Math.random()-.5)*3,0x6a6a78,.5,0,1)}
     const sp=spd*(this.blocking?.3:1),n=Math.max(1,il);
     if(il>0){mx=(fx*iz-fz*ix)/n*sp;mz=(fz*iz+fx*ix)/n*sp}
     const ns=this.blocking?'blk':!ground?'air':il>0?'run':'idle';if(this.st!==ns)this.setSt(ns);
    }
   }
  }
  this.p.x+=(mx+this.kx)*dt;this.p.z+=(mz+this.kz)*dt;const k=Math.exp(-5*dt);this.kx*=k;this.kz*=k;
  const fallV=this.vy,G=this.stun>0&&this.p.y>0?13:(this.st==='A1'||this.st==='A2')&&this.p.y>0?5:26;this.vy-=G*dt;this.p.y+=this.vy*dt;if(this.p.y<this.gy){this.p.y=this.gy;this.vy=0;
   if(this.spiked){this.spiked=false;this.vy=6;cracks(this.p.x,this.gy,this.p.z,0xffffff,7,2.2);this.stun=Math.max(this.stun,.45);shockSq(this.p.x,.06,this.p.z,0xffffff,2.4,.35,.14);flash(this.p.x,.4,this.p.z,0xffffff,2.6,.2);for(let i=0;i<12;i++){const a=i/12*6.283;pt(this.p.x+Math.cos(a)*.5,.1,this.p.z+Math.sin(a)*.5,Math.cos(a)*5,1.5,Math.sin(a)*5,0x8a8a96,.6,4,1)}shake=Math.max(shake,.35);sfx.slam()}
   else if(this.air&&fallV<-8){shockSq(this.p.x,.05,this.p.z,0x9a9aa8,1.4,.3,.08);for(let i=0;i<8;i++){const a=i/8*6.283;pt(this.p.x+Math.cos(a)*.4,.1,this.p.z+Math.sin(a)*.4,Math.cos(a)*3,.5,Math.sin(a)*3,0x6a6a78,.5,0,1)}}}
  this.air=this.p.y>this.gy+.01;
  const BB=cull?CULLB:ARENA;this.p.x=clamp(this.p.x,-BB,BB);this.p.z=clamp(this.p.z,-BB,BB);if(cull)collideB(this);
  for(const X of(cull?this.traps():[this,T]))if(X.dom>0){const ddx=this.p.x-X.domC.x,ddz=this.p.z-X.domC.z,r=Math.hypot(ddx,ddz)||1e-3,M=DOMR-.9;
   if(r>M){if(r>M+2&&X!==this){flash(this.p.x,1.2,this.p.z,X.c.col,3,.25,CROSS);burst(this.p.x,1.2,this.p.z,12,X.c.col,14,.3,1,.05)}this.p.x=X.domC.x+ddx/r*M;this.p.z=X.domC.z+ddz/r*M;if(r<M+2&&Math.random()<.3)pt(this.p.x,this.p.y+1,this.p.z,0,1,0,X.c.col,.4)}
   if(this.p.y>DOMR*.7){this.p.y=DOMR*.7;this.vy=Math.min(this.vy,0)}}
  if(live&&!this.ko)this.ce=Math.min(100,this.ce+dt*(training&&this===me?12:2));
 }
 runAtk(a,dt,T,fx,fz,d,I){
  const t=this.stT,end=a.su+a.ac+a.rc,c=this.c;
  if(this.st==='UP'&&this.hitDone&&t>a.su+a.ac&&I.jump){this.setSt('air');this.vy=11;this.jumps=1;sfx.jump();return}
  if(a.chain&&I.heavy){this.hq=.6;this.qMz=I.mz}
  if(a.chain&&(I.tech||I.p2)){this.cq=I.tech?'tech':'p2';this.cqT=.6}
  if(a.chain&&this.cq&&this.cqT>0&&t>a.su+a.ac*.5){const q=this.cq;this.cq=null;if(this.tryCancel({tech:q==='tech',p2:q==='p2'}))return}
  if(a.chain&&!this.queued&&t>.03&&I.light&&a.next&&!(this.hq>0)){this.queued='light';this.qFwd=I.mz>.5;this.bfN=this.st==='L2'&&t>=end-.14}
  if(this.st==='DS'&&this.p.y>this.gy){if(t<a.su)this.vy=0;else if(!this.dived){this.dived=true;this.vy=-20}}
  if((this.st==='A1'||this.st==='A2')&&t<.02)this.vy=clamp(this.vy,-1,1.5);
  if(this.st==='DS'&&this.p.y<=this.gy+.001&&!this.fired&&t>.05){this.fired=true;cracks(this.p.x,this.gy,this.p.z,this.c.col,6,1.8);shockSq(this.p.x,.06,this.p.z,this.c.col,2,.3,.12);for(let i=0;i<10;i++){const q=i/10*6.283;pt(this.p.x+Math.cos(q)*.5,.1,this.p.z+Math.sin(q)*.5,Math.cos(q)*4,1,Math.sin(q)*4,0x8a8a96,.5,4,1)}shake=Math.max(shake,.2)}
  if(this.st==='P'){if(t>=a.su&&t<a.su+a.ac)this.runSP(a,dt,T,fx,fz,d)}
  else if(t>=a.su&&t<a.su+a.ac){
   if(a.lunge){
    if(d>1.15||this.aimYaw!=null){this.p.x+=fx*a.lunge*dt;this.p.z+=fz*a.lunge*dt}
    if(Math.random()<.6)bolt(this.p.x-fx*2.2,this.p.y+.6+Math.random(),this.p.z-fz*2.2,this.p.x,this.p.y+1,this.p.z,c.col,.18,.06);
    streak(this.p.x,this.p.y+.4+Math.random()*1.4,this.p.z,fx*.5,0,fz*.5,0xffffff,.2,2.2,.04);emit(this.p.x,this.p.y+1,this.p.z,2,c.col,2.5,.4);
    if(!this.hitDone&&d<a.rng&&Math.abs(T.p.y-this.p.y)<1.6&&this.cone(T,60)){this.hitDone=true;this.strike(T,a,fx,fz,false)}
   }else if(a.shoot&&!this.fired){this.fired=true;sfx.shoot();flash(this.p.x+fx,this.p.y+1.25,this.p.z+fz,c.col,1.8,.15);
    for(const o of[-.28,0,.28]){const ca=Math.cos(o),sa=Math.sin(o);spawnProj(this,'orb',this.p.x+fx*.8,this.p.y+1.25,this.p.z+fz*.8,(fx*ca-fz*sa)*16,(fx*sa+fz*ca)*16)}
   }else if(a.slam&&!this.fired){this.fired=true;spawnProj(this,'ring',this.p.x,this.gy,this.p.z,0,0);cracks(this.p.x,this.gy,this.p.z,c.col,10,3.2);shake=Math.max(shake,.4);sfx.slam();emit(this.p.x,.3,this.p.z,25,0x8a8a96,8,.7,10,1);flash(this.p.x,.4,this.p.z,c.col,4,.25);burst(this.p.x,.3,this.p.z,20,c.col,18,.35,1.2,.07,.7);screenFlash('#fff',.15,100)}
   else if(a.beam&&!this.fired){this.fired=true;const sx=this.p.x+fx*.6,sy=this.p.y+1.45,sz=this.p.z+fz*.6,L=26;sfx.purple();
    flash(sx,sy,sz,c.col,3,.25,CROSS);for(let k2=0;k2<5;k2++)streak(sx+fx*L,sy+(Math.random()-.5)*.2,sz+fz*L,0,0,0,k2?c.col:0xffffff,.3,L,k2?.06:.12,0,fx,0,fz);
    spawnProj(this,'beam',sx,sy,sz,fx,fz).r=L;if(this===me)speedLines(.15,'227,59,111');
    for(const X of tgtList(this,T)){const qx=X.p.x-sx,qz=X.p.z-sz,al=qx*fx+qz*fz;if(al<0||al>L)continue;const pd=Math.abs(qx*fz-qz*fx);if(pd<.95&&Math.abs(X.p.y+1.1-sy)<1.6){flash(X.p.x,sy,X.p.z,c.col,2.6,.2);deliver(this,X,{dmg:13*this.pw(),kx:fx*6,kz:fz*6,stun:.45,vy:1,f:0});this.ce=Math.min(100,this.ce+5)}}}
   else if(a.nails&&!this.fired){this.fired=true;sfx.shoot();noise(.08,.2,4000);const n=this.ff>0?5:3;for(let k2=0;k2<n;k2++){const o=(k2-(n-1)/2)*.07,ca=Math.cos(o),sa=Math.sin(o);spawnProj(this,'nail',this.p.x+fx*.7,this.p.y+1.4,this.p.z+fz*.7,(fx*ca-fz*sa)*32,(fx*sa+fz*ca)*32)}}
   else if(a.dog&&!this.fired){this.fired=true;sfx.pull();for(const side of[-1,1]){const x0=this.p.x-fz*side*1.3,z0=this.p.z+fx*side*1.3;const pr=spawnProj(this,'dog',x0,this.p.y,z0,fx*14,fz*14);pr.tgt=T;flash(x0,this.p.y+.6,z0,0x101830,2.5,.3);shockSq(x0,this.p.y+.06,z0,c.col,1.2,.4,.08)}}
   else if(a.slashes&&!this.fired){this.fired=true;noise(.12,.35,5000);for(const tl of[-.55,.55]){const pr=spawnProj(this,'slash',this.p.x+fx*.8,this.p.y+1.3,this.p.z+fz*.8,fx*34,fz*34);pr.tilt=tl}}
   else if(a.pull&&!this.fired){this.fired=true;sfx.pull();const ok=(d<11||this.sure)&&!T.ko&&this.cone(T,25),L=ok?d:8;
    for(let i=0;i<14;i++){const k=Math.random();streak(this.p.x+fx*L*k,this.p.y+1.2+(ok?(T.p.y-this.p.y)*k:0),this.p.z+fz*L*k,-fx*14,0,-fz*14,i%3?c.col:0xffffff,.3,1.4,.05)}
    flash(this.p.x+fx*L,this.p.y+1.2,this.p.z+fz*L,c.col,2.4,.2);
    if(ok)this.hitWith(T,{dmg:6*this.pw(),kx:-fx*13,kz:-fz*13,stun:.65,vy:1,f:0});}
   else if(a.blink&&!this.fired){this.fired=true;sfx.blink();
    if((d<12||this.sure)&&!T.ko&&this.cone(T,30)){flash(this.p.x,this.p.y+1,this.p.z,c.col,2.5,.2);const ox=this.p.x,oz=this.p.z;this.p.x=clamp(T.p.x+fx*1.3,-ARENA,ARENA);this.p.z=clamp(T.p.z+fz*1.3,-ARENA,ARENA);this.p.y=T.p.y;flash(this.p.x,this.p.y+1,this.p.z,c.col,2.5,.2);streak(this.p.x,this.p.y+1,this.p.z,0,0,0,c.col,.25,Math.hypot(this.p.x-ox,this.p.z-oz)||.1,.06,0,this.p.x-ox,0,this.p.z-oz+1e-4);if(this===me)speedLines(.2,'255,77,109');
     this.hitWith(T,{dmg:10*this.pw(),kx:-fx*7,kz:-fz*7,stun:.6,vy:3,f:0})}}
   else if(a.clap&&!this.fired){this.fired=true;sfx.clap();shake=Math.max(shake,.3);flash(this.p.x+fx*.7,this.p.y+1.3,this.p.z+fz*.7,0xffffff,3,.18,CROSS);
    for(let i=0;i<26;i++){const o=(Math.random()-.5)*1.1,s=14+Math.random()*10,ca=Math.cos(o),sa=Math.sin(o);streak(this.p.x+fx*.6,this.p.y+1.3,this.p.z+fz*.6,(fx*ca-fz*sa)*s,(Math.random()-.5)*4,(fx*sa+fz*ca)*s,i%2?c.col:0xffffff,.3,1.2,.05)}
    if(d<5&&Math.abs(T.p.y-this.p.y)<2&&!T.ko&&this.cone(T,60))this.hitWith(T,{dmg:9*this.pw(),kx:fx*14,kz:fz*14,stun:.5,vy:3,f:0})}
    else if(a.barrage){this.brT-=dt;if(this.brT<=0&&this.brN<7){this.brT=.08;const fin=this.brN===6;this.brN++;const hx=this.p.x+fx*1.2+(Math.random()-.5)*.8,hy=this.p.y+1.1+Math.random()*.7,hz=this.p.z+fz*1.2+(Math.random()-.5)*.8;
     streak(hx,hy,hz,fx*9,0,fz*9,Math.random()<.5?0xffffff:this.c.col,.12,1,.07);if(Math.random()<.5)flash(hx,hy,hz,0xffffff,1.1,.08);
     if(d<a.rng&&Math.abs(T.p.y-this.p.y)<1.7&&this.cone(T,70)&&!T.ko)this.strike(T,fin?{...a,dmg:7,kb:12,stun:.7,vy:4,heavy:1}:a,fx,fz,false);else if(fin)sfx.whiff()}}
    else if(a.rng&&!this.hitDone){
    if(d<a.rng&&Math.abs(T.p.y-this.p.y)<1.7&&this.cone(T,70)){this.hitDone=true;this.strike(T,a,fx,fz,this.st==='L3'&&this.bfC)}else if(!a.multi){this.hitDone=true;sfx.whiff()}}
  }
  if(a.dashAtk&&t<a.su+a.ac&&d>1.2){this.p.x+=fx*16*dt;this.p.z+=fz*16*dt}
  else if(a.rng&&!a.lunge&&t<a.su+a.ac&&d>1.3){this.p.x+=fx*2.5*dt;this.p.z+=fz*2.5*dt}
  if(t>=end){
   if(this.queued==='light'&&a.next){const n=this.st==='L3'&&this.qFwd?'BR':a.next,bf=this.bfN;this.setSt(n);this.queued=false;this.bfC=n==='L3'&&(bf||Math.random()<(this.ci===7&&this.ff>0?.4:.05))}
   else if(this.hq>0&&a.chain){const air=this.p.y>this.gy+.3;this.queued=false;this.hq=0;this.setSt(air?'DS':this.qMz>.5?'UP':this.qMz<-.5?'SW':'H')}
   else this.setSt('idle');
  }
 }
 runSP(a,dt,T,fx,fz,d){const c=this.c,id=this.ci,near=Math.abs(T.p.y-this.p.y)<1.6;
  if(id===0){if(!this.hitDone){this.hitDone=true;if(d<a.rng&&near&&!T.ko&&this.cone(T,70)){this.hitWith(T,{dmg:7*this.pw(),kx:fx*2,kz:fz*2,stun:.7,vy:0,f:0});this.pend={t:.28,T,dmg:9*this.pw(),fx,fz}}else sfx.whiff()}}
  else if(id===1){if(!this.fired){this.fired=true;sfx.speech();this.hp=Math.max(1,this.hp-4);
   for(let i=0;i<3;i++)setTimeout(()=>shockSq(this.p.x,this.p.y+1.7,this.p.z,c.col,3+i*2,.45,.1),i*90);
   for(let i=0;i<20;i++){const o=(Math.random()-.5)*.8,s=16+Math.random()*8,ca=Math.cos(o),sa=Math.sin(o);streak(this.p.x+fx*.4,this.p.y+1.7,this.p.z+fz*.4,(fx*ca-fz*sa)*s,0,(fx*sa+fz*ca)*s,i%2?c.col:0xffffff,.45,1.3,.05)}
   if((d<14||this.sure)&&!T.ko&&this.cone(T,35)){flash(T.p.x,T.p.y+1.4,T.p.z,c.col,2.5,.3,CROSS);this.hitWith(T,{dmg:4,kx:0,kz:0,stun:1.1,vy:0,f:4})}}}
  else if(id===2){if(!this.hitDone){this.hitDone=true;if(d<a.rng&&near&&!T.ko&&this.cone(T,70)){const weak=d>=1.6&&d<=2.4;this.hitWith(T,{dmg:(weak?18:9)*this.pw(),kx:fx*(weak?12:6),kz:fz*(weak?12:6),stun:weak?.9:.5,vy:weak?4:1,f:weak?16:2})}else sfx.whiff()}}
  else if(id===3){if(!this.fired){this.fired=true;flash(this.p.x+fx*1.3,this.p.y+1.3,this.p.z+fz*1.3,0xb066ff,6,.4,CROSS);flash(this.p.x+fx*1.3,this.p.y+1.3,this.p.z+fz*1.3,0xffffff,3,.2);screenFlash('#9b4dff',.35,250);if(this===me)speedLines(.35,'190,120,255');spawnProj(this,'purple',this.p.x+fx*1.3,this.p.y+1.3,this.p.z+fz*1.3,fx*22,fz*22);sfx.purple();shake=Math.max(shake,.6)}}
  else if(id===4){if(d>1.1){this.p.x+=fx*30*dt;this.p.z+=fz*30*dt}emit(this.p.x,this.p.y+1,this.p.z,3,c.col,2,.3);this.rushT-=dt;
   streak(this.p.x,this.p.y+.4+Math.random()*1.4,this.p.z,fx*.5,0,fz*.5,Math.random()<.5?0xffffff:c.col,.18,2,.04);if(this===me&&this.stT<.1)speedLines(.3,'255,77,109');
   if(this.rushT<=0&&d<1.9&&near&&this.rushN<3&&!T.ko&&this.cone(T,70)){this.rushT=.1;this.rushN++;this.hitWith(T,{dmg:4*this.pw(),kx:fx*3,kz:fz*3,stun:.35,vy:0,f:0})}}
  else if(id===6){if(!this.fired){this.fired=true;sfx.slam();const X=this.p.x,Y=this.p.y+1.2,Z=this.p.z;flash(X,Y,Z,c.col,6,.35,CROSS);shockSq(X,.06,Z,c.col,4.5,.4,.2);
   for(let k2=0;k2<8;k2++){const q=k2/8*6.283;flash(X+Math.cos(q)*3,Y,Z+Math.sin(q)*3,c.col,2,.3);burst(X+Math.cos(q)*3,Y,Z+Math.sin(q)*3,5,c.col,12,.3,.8,.06)}
   for(const V of tgtList(this,T)){const qx=V.p.x-X,qz=V.p.z-Z,dd=Math.hypot(qx,qz)||1;if(dd<4.6&&Math.abs(V.p.y-this.p.y)<2.5)deliver(this,V,{dmg:14*this.pw(),kx:qx/dd*10,kz:qz/dd*10,stun:.6,vy:4,f:2})}}}
  else if(id===7){if(!this.fired){this.fired=true;const m=this.marks[T.id]||0;
   if(m>0&&d<28&&!T.ko){this.marks[T.id]=0;const X=T.p.x,Y=T.p.y+1.3,Z=T.p.z;flash(X,Y,Z,c.col,4+m,.35,CROSS);for(let k2=0;k2<10+m*5;k2++){const q=Math.random()*6.283,u2=Math.random()*2-1;streak(X,Y,Z,Math.cos(q)*14,u2*14,Math.sin(q)*14,k2%2?c.col:0xffffff,.3,1,.05)}
    flash(this.p.x,this.p.y+1.2,this.p.z,c.col,2.5,.25);sfx.bf();this.hitWith(T,{dmg:(6+8*m)*this.pw(),kx:0,kz:0,stun:.55+.1*m,vy:0,f:4})}
   else{sfx.whiff();flash(this.p.x+fx,this.p.y+1.2,this.p.z+fz,0x777777,1.2,.15)}}}
  else if(id===8){if(!this.fired){this.fired=true;const G=T.gy||0;
   if(this.dom>0){if((d<22||this.sure)&&!T.ko){const pr=spawnProj(this,'eleph',T.p.x,G+24,T.p.z,0,0);pr.tgt=T;sfx.cast();shockSq(T.p.x,G+.06,T.p.z,0x05070d,3.6,1.2,.6);flash(T.p.x,G+20,T.p.z,c.col,6,.4,CROSS);if(this===me)speedLines(.3)}else sfx.whiff()}
   else if((d<13||this.sure)&&!T.ko&&this.cone(T,30)){const pr=spawnProj(this,'toad',T.p.x,G,T.p.z,0,0);pr.rotY=Math.atan2(this.p.x-T.p.x,this.p.z-T.p.z);sfx.pull();shockSq(T.p.x,G+.06,T.p.z,0x0a0f1c,1.8,.6,.4);
    streak(this.p.x+fx*.6,this.p.y+1.1,this.p.z+fz*.6,0,0,0,0xff6f9a,.35,Math.max(1,d),.12,0,-fx,0,-fz);this.hitWith(T,{dmg:5*this.pw(),kx:-fx*11,kz:-fz*11,stun:.9,vy:1,f:4})}else sfx.whiff()}}
  else if(id===9){if(!this.hitDone){this.hitDone=true;if(d<a.rng&&near&&!T.ko&&this.cone(T,70)){const X=T.p.x,Y=T.p.y+1.2,Z=T.p.z;flash(X,Y,Z,c.col,4,.3,CROSS);
    for(let k2=0;k2<6;k2++){const q=Math.random()*3.14;streak(X+Math.cos(q)*1.4,Y+Math.sin(q)*1.4,Z,-Math.cos(q)*30,-Math.sin(q)*30,0,k2%2?c.col:0xffffff,.18,2.8,.05)}
    this.hitWith(T,{dmg:(10+T.c.hp*.12)*this.pw(),kx:fx*9,kz:fz*9,stun:.7,vy:3,f:2})}else sfx.whiff()}}
  else{if(!this.fired){this.fired=true;sfx.clap();
   if((d<15||this.sure)&&!T.ko&&this.cone(T,30)){const ox=this.p.x,oz=this.p.z;flash(ox,1.2,oz,0xffffff,3,.25,CROSS);flash(T.p.x,1.2,T.p.z,0xffffff,3,.25,CROSS);bolt(ox,1.2,oz,T.p.x,1.2,T.p.z,c.col,.3,.08);this.p.x=T.p.x;this.p.z=T.p.z;deliver(this,T,{dmg:7*this.pw(),kx:ox,kz:oz,stun:.4,vy:0,f:8})}else sfx.whiff()}}
 }
 openDomain(x,z){this.dom=9;this.domC={x,z};this.domTick=.6;this.autoT=.5;this.frzT=0;this.frzFirst=true;this.ds=Math.max(this.ds,.01);onDomain(this)}
 hitWith(T,h){deliver(this,T,h);this.ce=Math.min(100,this.ce+7)}
 strike(T,a,fx,fz,crit){
  let dmg=a.dmg*this.pw(),kb=a.kb,stun=a.stun,vy=a.vy;
  let bfc=false;if(this.st==='H'&&this.dashH&&!T.ko){crit=true;bfc=true;this.dashH=false}
  if(crit){dmg*=2.5;kb*=1.5;stun+=.3;vy+=3}
  if(this.ci===0&&this.dom>0){dmg+=3;bolt(T.p.x,12,T.p.z,T.p.x,T.p.y+1.2,T.p.z,this.c.col,.25,.08)}
  deliver(this,T,{dmg,kx:fx*kb,kz:fz*kb,stun,vy,f:(crit?1:0)|(a.heavy?2:0)|(bfc?64:0)});
  if(bfc)startBF(this,T);
  if((this.st==='UP'||this.st==='DS')&&!T.ko){const now=performance.now();if(this.usT!==T.id||now-this.usLast>2600)this.usN=0;this.usN=(this.usN||0)+1;this.usT=T.id;this.usLast=now;
   if(this.usN>=6){this.usN=0;startSky(this,T);deliver(this,T,{dmg:0,kx:0,kz:0,stun:3.6,vy:0,f:32|4})}}
  this.ce=Math.min(100,this.ce+(crit?25:7));
 }
 receive(h,src){
  if(this.ko||this.inv>0)return;if(src&&src!==this.id){this.lastAtk=src;this.lastAtkAt=performance.now()}
  if(h.f&8){const BB=cull?CULLB:ARENA;this.p.x=clamp(h.kx,-BB,BB);this.p.z=clamp(h.kz,-BB,BB);if(this.ff<=0){this.stun=h.stun;this.setSt('stun')}this.hp=Math.max(this.dummy?1:0,this.hp-clamp(h.dmg||0,0,20));this.hf=.12;this.react={x:Math.sin(this.yaw),z:Math.cos(this.yaw),t:.35};this.lastHitAt=performance.now();if(this.hp<=0&&!this.ko){this.ko=true;this.ff=0;this.setSt('ko');sfx.ko()}flash(this.p.x,1.2,this.p.z,0xffffff,2.5,.2);burst(this.p.x,1.2,this.p.z,10,0xffffff,10,.2,.6,.04);return}
  if(h.f&16){flash(this.p.x,this.p.y+1.3,this.p.z,0xffd060,4,.3,CROSS);sfx.bf()}
  if(h.f&32){const A=fById(src,this);if(A&&!(cs&&cs.type==='sky'))startSky(A,this)}
  if(h.f&64){const A=fById(src,this);if(A&&!(cs&&cs.type==='bf'))startBF(A,this)}
  const blk=this.blocking&&!(h.f&4),armor=this.ff>0;let d=h.dmg;this.lastHitAt=performance.now();
  if(!(h.f&4)){this.react={x:h.kx||Math.sin(this.yaw+Math.PI),z:h.kz||Math.cos(this.yaw+Math.PI),t:blk?.18:.35};if(!blk)this.hf=.12}
  if(h.vy<0&&!blk&&!armor)this.spiked=true;
  if(armor)d*=this.ci===2?.6:.8;
  if(blk){d*=h.f&2?.35:.15;this.kx=h.kx*.3;this.kz=h.kz*.3;spark(this,true);sfx.block()}
  else{
   if(h.stun>0&&!armor){this.stun=h.stun;this.setSt('stun');this.queued=false;this.kx=h.kx;this.kz=h.kz;if(h.vy)this.vy=h.vy}
   if(h.f&4){sfx.tick();flash(this.p.x,this.p.y+1.2,this.p.z,0xffffff,1.2,.12);burst(this.p.x,this.p.y+1.2,this.p.z,5,0xffffff,8,.15,.5,.04)}
   else{spark(this,false,(h.f&2)||h.dmg>=12,h.col);if(h.f&1)blackFlash(this);else sfx.hit()}
  }
  this.hp=Math.max(this.dummy?1:0,this.hp-d);this.ce=Math.min(100,this.ce+(blk?2:4));
  if(this.hp<=0&&!this.ko){this.ko=true;this.ff=0;this.setSt('ko');if(!cull||this===me||src===myId||src===(me&&me.id)){slowT=.9;fovK=Math.max(fovK,9);impactFrame(80);flash(this.p.x,this.p.y+1.2,this.p.z,0xffffff,6,.4,CROSS)}this.vy=6;this.kx=this.kx||h.kx;this.kz=this.kz||h.kz;sfx.ko();shake=Math.max(shake,.5)}
 }
 applyNet(P){
  const NB=cull?75:35;this.np.set(clamp(+P.x||0,-NB,NB),clamp(+P.y||0,0,60),clamp(+P.z||0,-NB,NB));
  if(this.np.distanceTo(this.p)>6)this.p.copy(this.np);
  this.yawT=+P.f||0;
  const s=String(P.a||'idle').slice(0,5);if(s!==this.st){this.arcDone=false;if((s==='dom'||s==='ffc')&&this.c.ult!=='none')startCS(s==='dom'?'dom':'ff',this);this.st=s;this.stT=0}
  this.hp=clamp(+P.hp||0,0,200);this.ce=clamp(+P.ce||0,0,100);this.ko=s==='ko';
  if(Array.isArray(P.dm)){const was=this.dom>0;this.dom=clamp(+P.dm[2]||0,0,10);this.domC={x:clamp(+P.dm[0]||0,-35,35),z:clamp(+P.dm[1]||0,-35,35)};if(!was&&this.dom>0)onDomain(this)}else this.dom=0;
  this.sd=clamp(+P.sd||0,0,5);const wasF=this.ff>0;this.ff=clamp(+P.ff||0,0,12);if(!wasF&&this.ff>0)onFinal(this);
 }
 puppetStep(dt){this.stT+=dt;if(this.csLock)return;const k=1-Math.exp(-14*dt);this.p.lerp(this.np,k);let dy=this.yawT-this.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));this.yaw+=dy*k}
 pose(dt){
  const t=this.stT,st=this.st,P={rx:-1.1,lx:-1.1,rz:.25,lz:-.25,llx:0,lrx:0,tx:0,ty:0,by:0,tz:0,hx:0,hz:0,sy:0,cy:0};
  const mvd=Math.hypot(this.p.x-this.lastP.x,this.p.z-this.lastP.z)/Math.max(dt,1e-4);this.lastP.copy(this.p);this.mv+=(mvd-this.mv)*Math.min(1,dt*10);
  const time=performance.now()/1000;P.by=Math.sin(time*3)*.02;
  const a=ATK[st]||(st==='T'?TECH[this.ci]:st==='P'?SP[this.ci]:null),act=a&&t>=a.su;
  if(st==='P'&&this.ci===3&&!act){for(const [arm,col] of[[this.aR,0xff3030],[this.aL,0x3a6bff]]){arm.userData.fist.getWorldPosition(tmpV);const ox=(Math.random()-.5)*2.4,oy=(Math.random()-.5)*2.4,oz=(Math.random()-.5)*2.4;streak(tmpV.x+ox,tmpV.y+oy,tmpV.z+oz,-ox*5,-oy*5,-oz*5,col,.2,.7,.05);pt(tmpV.x,tmpV.y,tmpV.z,0,0,0,col,.15,0,1)}}
  switch(st){
   case 'run':case 'idle':if(this.mv>1){const ph=time*13;P.llx=Math.sin(ph)*.8;P.lrx=-Math.sin(ph)*.8;P.rx=-1+Math.sin(ph)*.4;P.lx=-1-Math.sin(ph)*.4;P.tx=.1;P.by=Math.abs(Math.sin(ph))*.07}break;
   case 'air':P.llx=-.9;P.lrx=-.3;P.rx=P.lx=-2.4;break;
   case 'blk':P.rx=P.lx=-1.5;P.rz=.8;P.lz=-.8;P.tx=.1;break;
   case 'L1':case 'A1':P.rx=act?-1.68:-.6;P.rz=act?-.05:.35;P.ty=act?-.55:.3;P.tx=act?.2:.05;P.lx=-1.35;if(st==='A1'){P.llx=-.9;P.lrx=-.4}break;
   case 'L2':case 'A2':P.lx=act?-1.68:-.6;P.lz=act?.05:-.35;P.ty=act?.55:-.3;P.tx=act?.2:.05;P.rx=-1.35;if(st==='A2'){P.llx=-.4;P.lrx=-.9}break;
   case 'L3':P.rx=act?-1.5:-1.1;P.rz=act?-1:.7;P.ty=act?-.95:.55;P.tx=.14;P.lx=-1.3;break;
   case 'BR':{const w=Math.sin(t*70);P.rx=-1.6+w*.5;P.lx=-1.6-w*.5;P.rz=.1;P.lz=-.1;P.ty=w*.35;P.tx=.25;break}
   case 'A3':P.lrx=act?-1.6:.3;P.llx=-.6;P.sy=act?-2.8:.4;P.rx=P.lx=-.7;P.rz=.7;P.lz=-.7;break;
   case 'DA':P.rx=act?-1.75:-.6;P.tx=act?.55:.3;P.lx=.4;P.llx=.4;P.lrx=-.5;break;
   case 'SW':P.cy=-.35;P.lrx=act?-1.45:.3;P.llx=.6;P.sy=act?-1.3:.4;P.tx=.25;P.rx=P.lx=-.4;break;
   case 'L4':P.lrx=act?-1.75:.45;P.tx=act?-.3:.1;P.sy=act?-1.4:.35;P.rx=P.lx=-.5;P.rz=.6;P.lz=-.6;break;
   case 'UP':P.rx=act?-3.05:.75;P.rz=act?.12:.25;P.tx=act?-.35:.4;P.ty=act?-.4:.35;P.cy=act?.1:-.2;P.lx=-.9;P.llx=act?0:-.5;P.lrx=act?0:.3;break;
   case 'DS':P.rx=P.lx=act?-.6:-3.05;P.rz=P.lz=0;P.tx=act?.8:-.35;P.llx=-1;P.lrx=-.9;break;
   case 'H':P.rx=act?-1.7:.7;P.lx=act?-1.5:-.4;P.ty=act?-.55:.7;P.tx=act?.25:-.1;break;
   case 'T':
    if(this.ci===0){P.rx=P.lx=-1.55;P.tx=act?.55:.2}
    else if(this.ci===1){P.rx=act?-1.62:-1;P.lx=-.5;P.ty=act?-.3:.3}
    else if(this.ci===2){P.rx=P.lx=act?-1.1:-3;P.rz=P.lz=0;P.tx=act?.5:-.2}
    else if(this.ci===3){P.rx=act?.4:-1.62;P.lx=-.6;P.ty=act?.4:-.2}
    else if(this.ci===4){P.lrx=act?-1.6:.4;P.tx=act?-.3:.2}
    else if(this.ci===6){P.rx=P.lx=act?-1.6:-1.2;P.rz=.35;P.lz=-.35;P.tx=act?-.15:.1}
    else if(this.ci===7){P.rx=act?-1.75:.9;P.ty=act?-.45:.4;P.tx=act?.2:-.1}
    else if(this.ci===8){P.rx=P.lx=-1.45;P.rz=.85;P.lz=-.85;P.cy=-.05}
    else if(this.ci===9){P.rx=-1.6;P.rz=act?-1.1:.8;P.ty=act?-.8:.5;P.tx=.15}
    else{P.rx=P.lx=-1.55;P.rz=act?.15:-.7;P.lz=act?-.15:.7}break;
   case 'P':
    if(this.ci===0){P.rx=act?-1.62:-.5;P.ty=act?-.45:.2;P.rz=0}
    else if(this.ci===1){P.rx=P.lx=-2.5;P.rz=.7;P.lz=-.7}
    else if(this.ci===2){P.rx=act?-1.7:.7;P.ty=act?-.55:.7;P.tx=act?.25:-.1}
    else if(this.ci===3){P.rx=P.lx=-1.5;P.rz=act?.4:-.6;P.lz=act?-.4:.6}
    else if(this.ci===4){P.rx=P.lx=-1.55;P.tx=.5}
    else if(this.ci===6){P.rx=P.lx=-.4;P.rz=-1.3;P.lz=1.3;P.tx=-.2;P.cy=act?.05:-.15}
    else if(this.ci===7){P.rx=act?-.8:-2.9;P.rz=0;P.tx=act?.4:-.2}
    else if(this.ci===8){P.rx=P.lx=-.9;P.tx=.3;P.rz=.2;P.lz=-.2}
    else if(this.ci===9){P.rx=P.lx=act?-1:-3;P.rz=P.lz=0;P.tx=act?.5:-.3}
    else{P.rx=P.lx=-1.55;P.rz=act?.15:-.7;P.lz=act?-.15:.7}break;
   case 'rct':P.rx=P.lx=-.3;P.rz=-.45;P.lz=.45;P.tx=-.1;break;
   case 'dash':P.tx=.55;P.rx=P.lx=.8;P.llx=.5;P.lrx=-.4;break;
   case 'stun':P.tx=-.45;P.rx=P.lx=.3;P.rz=.6;P.lz=-.6;break;
   case 'dom':P.rx=P.lx=-1.45;P.rz=.85;P.lz=-.85;break;
   case 'ffc':P.rx=P.lx=-2.9;P.rz=-.3;P.lz=.3;P.tx=-.2;break;
  }
  if(st==='stun'&&this.p.y>.3){P.rx=P.lx=-2.6;P.llx=-.4;P.lrx=.3}
  if(this.react&&this.react.t>0){this.react.t-=dt;const k2=Math.max(0,this.react.t/.35),Lh=Math.hypot(this.react.x,this.react.z)||1,hx=this.react.x/Lh,hz=this.react.z/Lh,sy=Math.sin(this.yaw),cy=Math.cos(this.yaw),f=hx*sy+hz*cy,sd=-hx*cy+hz*sy;
   P.tx+=f*.95*k2;P.tz-=sd*.75*k2;P.hx=f*.7*k2;P.hz=-sd*.9*k2;P.rx+=1*k2;P.lx+=1*k2;P.rz+=.5*k2;P.lz-=.5*k2;P.cy-=.1*k2}
  const k=1-Math.exp(-22*dt),L=(o,p,v)=>{o[p]+=(v-o[p])*k};
  L(this.torso.rotation,'z',P.tz);L(this.head.rotation,'x',P.hx);L(this.head.rotation,'z',P.hz);L(this.body.rotation,'y',P.sy);
  L(this.aR.rotation,'x',P.rx);L(this.aL.rotation,'x',P.lx);L(this.aR.rotation,'z',P.rz);L(this.aL.rotation,'z',P.lz);
  L(this.lR.rotation,'x',P.lrx);L(this.lL.rotation,'x',P.llx);L(this.torso.rotation,'x',P.tx);L(this.torso.rotation,'y',P.ty);
  L(this.body.rotation,'x',st==='ko'?-Math.PI/2:st==='stun'&&this.p.y>.3?-.75:0);this.body.position.y=st==='ko'?.25:P.by+P.cy;
  const sc=this.base*(this.ff>0?1.25:1),cs=this.body.scale.x;this.body.scale.setScalar(cs+(sc-cs)*Math.min(1,dt*6));
  this.hand.emissiveIntensity=this.ff>0?2+Math.sin(time*20)*.6:.9;
  this.g.position.copy(this.p);this.g.rotation.y=this.yaw;
  if(cull&&this.puppet)this.gy=groundAt(this.p.x,this.p.z,this.p.y);const gy0=this.gy||0,hh=this.p.y-gy0;this.sh.position.set(this.p.x,gy0+.02,this.p.z);this.sh.scale.set(.8/(1+hh*.3),.02,.8/(1+hh*.3));
  if(hh>6&&this.vy<-4||(this.puppet&&hh>6))for(let i=0;i<2;i++)streak(this.p.x+(Math.random()-.5),this.p.y+Math.random()*2,this.p.z+(Math.random()-.5),0,4,0,i?0xffffff:this.c.col,.25,2.5,.05);this.sh.rotation.y=this.yaw;
  this.ring.position.set(this.p.x,gy0+.03,this.p.z);this.ring.rotation.y=this.yaw;
  this.sdM.visible=this.sd>0;if(this.sd>0){this.sdM.position.set(this.p.x,.06,this.p.z);this.sdM.rotation.y=performance.now()/600}
  const sy=Math.sin(this.yaw),cy=Math.cos(this.yaw);
  if(st==='dash'||st==='DA'||st==='BR'||(st==='T'&&(this.ci===0||this.ci===4))||(st==='P'&&this.ci===4)){this.ghT=(this.ghT||0)-dt;if(this.ghT<=0){this.ghT=.05;afterimage(this)}}
  if(act&&!this.arcDone&&ARCS[st]){this.arcDone=true;arcFx(this,ARCS[st])}
  if(a&&act&&t<a.su+a.ac+.05){(st==='L2'?this.aL:this.aR).userData.fist.getWorldPosition(tmpV);streak(tmpV.x,tmpV.y,tmpV.z,sy*7,0,cy*7,Math.random()<.5?0xffffff:this.c.col,.12,.9,.05);pt(tmpV.x,tmpV.y,tmpV.z,(Math.random()-.5),(Math.random()-.5),(Math.random()-.5),this.c.col,.25)}
  if(this.ce>=100&&!this.ko){if(Math.random()<.5)pt(this.p.x+(Math.random()-.5)*.9,this.p.y+Math.random()*2,this.p.z+(Math.random()-.5)*.9,0,1.6,0,this.c.col,.7,0,2);if(Math.random()<.25)streak(this.p.x+(Math.random()-.5)*1,this.p.y+Math.random()*.6,this.p.z+(Math.random()-.5)*1,0,5,0,this.c.col,.3,1,.035)}
  if(this.ff>0&&!this.ko){for(let i=0;i<2;i++)streak(this.p.x+(Math.random()-.5)*1.5,this.p.y+Math.random()*1.5,this.p.z+(Math.random()-.5)*1.5,0,6+Math.random()*4,0,Math.random()<.35?0xffffff:this.c.col,.35,1.3,.05);
   pt(this.p.x+(Math.random()-.5)*1.4,this.p.y+Math.random()*2.6,this.p.z+(Math.random()-.5)*1.4,0,2,0,this.c.col,.6,0,1);
   if(Math.random()<.06){const a2=Math.random()*6.283;bolt(this.p.x+Math.cos(a2)*.9,this.p.y+.3,this.p.z+Math.sin(a2)*.9,this.p.x+Math.cos(a2+1)*.9,this.p.y+2.6,this.p.z+Math.sin(a2+1)*.9,this.c.col,.15,.05)}}
  if(st==='dom'||st==='ffc'){const a2=Math.random()*6.283,r=2+Math.random()*2;streak(this.p.x+Math.cos(a2)*r,this.p.y+Math.random()*3,this.p.z+Math.sin(a2)*r,-Math.cos(a2)*r*5,0,-Math.sin(a2)*r*5,this.c.col,.25,1.2,.05);pt(this.p.x,this.p.y+1.3,this.p.z,0,0,0,0xffffff,.1,0,1)}
  this.trail=this.trail<this.hp?this.hp:this.trail-(this.trail-this.hp)*Math.min(1,dt*2.5);
  if(this.hf>0){this.hf-=dt;const kf=Math.max(0,this.hf)/.12;for(const m of this.mats){m.emissive.setHex(0xffffff);m.emissiveIntensity=kf*1.1}this.hfOn=true}
  else if(this.hfOn){this.hfOn=false;this.mats.forEach((m,i)=>{m.emissive.setHex(this.mats0[i][0]);m.emissiveIntensity=this.mats0[i][1]})}
  this.updDomain(dt);
 }
 updDomain(dt){
  if(!this.domG)return;
  if(cs&&cs.type==='clash'&&(cs.a===this||cs.b===this))return;
  const on=this.dom>0,was=this.ds;
  this.ds=on?Math.min(1,this.ds+dt/1.5):Math.max(0,this.ds-dt*1.8);
  const g=this.domG,u=g.userData;g.visible=this.ds>0;if(!this.ds)return;
  const k=this.ds,R=DOMR,G=cull?groundAt(this.domC.x,this.domC.z,99)*0:0;g.scale.setScalar(1);g.position.set(this.domC.x,0,this.domC.z);
  const fs=Math.max(.01,Math.min(1,k*3.5));u.floor.scale.setScalar(fs);u.edge.scale.setScalar(fs);
  const hb=clamp((k-.15)/.85,0,1),he=on?1-Math.pow(1-hb,2):hb;u.plane.constant=-1+he*(R+2);u.det.scale.set(1,Math.max(.01,clamp((k-.5)/.5,0,1)),1);
  if(on&&k<1){const h=-1+he*(R+2);for(let i=0;i<4;i++)domBlock(this,h);for(let i=0;i<6;i++){const a=Math.random()*6.283,y=Math.max(.1,Math.min(R-.5,h)),r=Math.sqrt(Math.max(0,R*R-y*y));streak(this.domC.x+Math.cos(a)*r,y,this.domC.z+Math.sin(a)*r,-Math.sin(a)*6,0,Math.cos(a)*6,Math.random()<.5?this.c.col:0xffffff,.25,1.6,.08)}if(Math.random()<.2)noise(.1,.08,300)}
  if(on&&was<1&&this.ds>=1){u.pulse=1;flash(this.domC.x,R*.6,this.domC.z,this.c.col,14,.6,CROSS);shockSq(this.domC.x,.08,this.domC.z,0xffffff,R,.6,.3);shake=Math.max(shake,.35);screenFlash(this.c.css,.25,250);tone(110,.8,'sawtooth',.12,.5)}
  animDomainDetail(this,dt);
  if(on)for(let i=0;i<3;i++){const ra=Math.sqrt(Math.random())*DOMR*.9,aa=Math.random()*6.283,x=this.domC.x+Math.cos(aa)*ra,z=this.domC.z+Math.sin(aa)*ra;
   if(this.ci===0){if(i===0&&Math.random()<.35){bolt(x,12,z,x+(Math.random()-.5)*2,0,z+(Math.random()-.5)*2,Math.random()<.4?0xffffff:this.c.col,.22,.09);flash(x,.3,z,this.c.col,2.5,.18);shockSq(x,.06,z,this.c.col,1,.3,.08)}else pt(x,9+Math.random()*3,z,0,-30,0,this.c.col,.3)}
   else if(this.ci===1){pt(x,.2,z,0,1.3,0,this.c.col,2.2,0,i===0?1:0);if(i===0&&Math.random()<.4)streak(x,.2,z,Math.sin(performance.now()/300+x)*2,3,Math.cos(performance.now()/300+z)*2,0x0f8f80,1,1.2,.06)}
   else if(this.ci===3){streak(x,8+Math.random()*3,z,0,-26,0,i?this.c.col:0xffffff,.4,2.2,.04);if(i===0&&Math.random()<.2)shockSq(x,.06,z,this.c.col,1.2,.4,.06)}
   else if(this.ci===8){if(i===0)streak(x,0,z,0,5,0,0x1a2440,.5,1.4,.1);else pt(x,.3,z,0,.8,0,this.c.col,1.2,0,2)}
   else{if(i===0&&Math.random()<.5){const q=Math.random()*3.14;streak(x,1+Math.random()*4,z,Math.cos(q)*40,Math.sin(q)*12,Math.sin(q)*40,Math.random()<.5?0xffffff:this.c.col,.15,3,.04)}}}
 }
}

/* ---------- domains (spheres) ---------- */
function buildDomain(F){const c=F.c,ci=F.ci,R=DOMR,g=new THREE.Group();g.visible=false;scene.add(g);const u=g.userData;u.spin=[];
 const tint={0:0x17140a,1:0x031a1c,3:0x04030d,8:0x020308,9:0x1c0406}[ci]||0x0a0a12;
 const inner=new THREE.Mesh(new THREE.SphereGeometry(R,48,24),new THREE.MeshBasicMaterial({color:tint,side:THREE.BackSide,fog:false}));g.add(inner);
 const shell=new THREE.Mesh(new THREE.SphereGeometry(R*1.004,48,24),new THREE.MeshBasicMaterial({color:new THREE.Color(c.col).multiplyScalar(.13),fog:false}));g.add(shell);u.shell=shell;
 const glow=new THREE.Mesh(new THREE.SphereGeometry(R*1.03,48,24),new THREE.MeshBasicMaterial({color:c.col,transparent:true,opacity:.12,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));g.add(glow);u.glow=glow;
 const lat=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(R*.99,2)),new THREE.LineBasicMaterial({color:c.col,transparent:true,opacity:.5,fog:false}));g.add(lat);u.lat=lat;
 const floor=new THREE.Mesh(new THREE.CircleGeometry(R,64),new THREE.MeshBasicMaterial({color:tint,transparent:true,opacity:.97,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.position.y=.015;g.add(floor);
 const edge=new THREE.Mesh(new THREE.RingGeometry(R-.35,R,96),new THREE.MeshBasicMaterial({color:c.col,side:THREE.DoubleSide,transparent:true,opacity:.9}));edge.rotation.x=-Math.PI/2;edge.position.y=.03;g.add(edge);
 if(ci===0){const st=mat(0x2a2a32),cap=mat(c.col,.9);
  for(let i=0;i<10;i++){const a=i/10*6.283,x=Math.cos(a)*R*.74,z=Math.sin(a)*R*.74;cube(1,8,1,st,x,4,z,g);cube(1.5,.5,1.5,cap,x,8.25,z,g);cube(1.5,.4,1.5,st,x,.2,z,g);const b=cube(.5,.5,R*.74*.63,st,Math.cos(a+.314)*R*.7,8.6,Math.sin(a+.314)*R*.7,g);b.rotation.y=-(a+.314)}
  const cl=new THREE.Group();g.add(cl);const cm=mat(0x34343e),cm2=mat(0x26262e);for(let i=0;i<18;i++){const s2=2+Math.random()*3,a=Math.random()*6.283,r=Math.random()*8;cube(s2,s2*.45,s2,i%2?cm:cm2,Math.cos(a)*r,9.5+Math.random()*1.6,Math.sin(a)*r,cl)}u.spin.push([cl,'y',.1]);
  for(let i=0;i<4;i++){const r=3+i*2.4;const m=new THREE.Mesh(new THREE.RingGeometry(r,r+.08,64),new THREE.MeshBasicMaterial({color:c.col,transparent:true,opacity:.35,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=.04;g.add(m)}}
 else if(ci===1){floor.material.color.setHex(0x064441);floor.material.opacity=.75;const rm=mat(0x0b4f4a),tm=mat(c.col,.9),pad=mat(0x0d6b5f);u.reeds=[];
  for(let i=0;i<30;i++){const r=3+Math.random()*(R-4),a=Math.random()*6.283,h=1.5+Math.random()*3.8,rg=new THREE.Group();rg.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.add(rg);cube(.14,h,.14,rm,0,h/2,0,rg);cube(.28,.28,.28,tm,0,h,0,rg);u.reeds.push(rg)}
  for(let i=0;i<16;i++){const r=2+Math.random()*(R-3),a=Math.random()*6.283;cube(.9,.05,.9,pad,Math.cos(a)*r,.05,Math.sin(a)*r,g).rotation.y=Math.random()*3}
  const drops=new THREE.Group();g.add(drops);for(let i=0;i<20;i++){const a=Math.random()*6.283,r=Math.random()*(R-2);cube(.3,.3,.3,tm,Math.cos(a)*r,2+Math.random()*7,Math.sin(a)*r,drops)}u.spin.push([drops,'y',-.15])}
 else if(ci===3){floor.material.color.setHex(0x050410);
  const N=520,P=new Float32Array(N*3);for(let i=0;i<N;i++){const th=Math.random()*6.283,ph=Math.acos(Math.random()),rr=R*.97;P[i*3]=Math.cos(th)*Math.sin(ph)*rr;P[i*3+1]=Math.cos(ph)*rr;P[i*3+2]=Math.sin(th)*Math.sin(ph)*rr}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(P,3));const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.13,fog:false}));g.add(stars);u.spin.push([stars,'y',.02]);
  const bh=new THREE.Mesh(new THREE.SphereGeometry(1.8,24,16),new THREE.MeshBasicMaterial({color:0,fog:false}));bh.position.y=8.4;g.add(bh);
  const r1=new THREE.Mesh(new THREE.TorusGeometry(3.2,.28,8,64),new THREE.MeshBasicMaterial({color:c.col,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,fog:false}));r1.position.y=8.4;r1.rotation.x=1.25;g.add(r1);u.spin.push([r1,'z',1.3]);
  const r2=new THREE.Mesh(new THREE.TorusGeometry(4.4,.14,8,64),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,fog:false}));r2.position.y=8.4;r2.rotation.x=1.3;g.add(r2);u.spin.push([r2,'z',-.7]);
  const deb=new THREE.Group();g.add(deb);const dm=mat(0x3a3550);for(let i=0;i<26;i++){const a=Math.random()*6.283,r=4+Math.random()*(R-5),s2=.3+Math.random()*.8;cube(s2,s2,s2,dm,Math.cos(a)*r,1+Math.random()*7,Math.sin(a)*r,deb).rotation.set(Math.random()*3,Math.random()*3,0)}u.spin.push([deb,'y',.25])}
 else if(ci===8){floor.material.color.setHex(0x010207);const tm2=mat(0x0a0f1c),tip=mat(c.col,.9);u.reeds=[];
  for(let i=0;i<34;i++){const r=2.5+Math.random()*(R-3.5),a=Math.random()*6.283,h=1+Math.random()*4.5,rg=new THREE.Group();rg.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.add(rg);cube(.22,h,.22,tm2,0,h/2,0,rg);cube(.12,.12,.12,tip,0,h+.1,0,rg);u.reeds.push(rg)}
  const fl=new THREE.Group();g.add(fl);for(let i=0;i<14;i++){const a=Math.random()*6.283,r=Math.random()*(R-3);const e2=cube(.5,.2,.08,tip,Math.cos(a)*r,3+Math.random()*6,Math.sin(a)*r,fl);e2.rotation.y=a}u.spin.push([fl,'y',.12])}
 else if(ci===9){floor.material.color.setHex(0x220406);const sl=mat(c.col,.8);for(let i=0;i<30;i++){const a=Math.random()*6.283,r=Math.random()*(R-2);cube(2+Math.random()*2.5,.03,.08,sl,Math.cos(a)*r,.04,Math.sin(a)*r,g).rotation.y=Math.random()*3.14}
  const bl=new THREE.Group();g.add(bl);const bm=mat(0xd8d8e0,.3);for(let i=0;i<18;i++){const a=i/18*6.283,r=6+Math.random()*4;const b2=cube(2.6,.06,.3,bm,Math.cos(a)*r,2+Math.random()*7,Math.sin(a)*r,bl);b2.rotation.set(Math.random(),a,Math.random()-.5)}u.spin.push([bl,'y',.5])}
 const lat2=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(R*1.012,3)),new THREE.LineBasicMaterial({color:c.col,transparent:true,opacity:.75,fog:false}));g.add(lat2);u.lat2=lat2;
 const keep=[inner,shell,glow,lat,lat2,floor,edge],det=new THREE.Group();for(const o of g.children.slice())if(!keep.includes(o))det.add(o);g.add(det);u.det=det;u.floor=floor;u.edge=edge;u.inner=inner;
 u.plane=new THREE.Plane(new THREE.Vector3(0,-1,0),999);for(const m of[inner.material,shell.material,glow.material,lat.material,lat2.material])m.clippingPlanes=[u.plane];
 return g}
const dblocks=[];
function domBlock(F,h){if(dblocks.length>90)return;const R=DOMR,a=Math.random()*6.283,y=Math.random()*Math.max(.5,Math.min(R-.3,h)),r=Math.sqrt(Math.max(0,R*R-y*y)),ex=F.domC.x+Math.cos(a)*r,ez=F.domC.z+Math.sin(a)*r,o=6+Math.random()*7;
 const m=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:Math.random()<.35?F.c.col:0x0c0c14}));const s2=.5+Math.random()*1;m.scale.set(s2,s2,s2);scene.add(m);dblocks.push({m,sx:ex+Math.cos(a)*o,sy:y+(Math.random()-.2)*7,sz:ez+Math.sin(a)*o,ex,ey:y,ez,t:0,col:F.c.col})}
function updBlocks(dt){for(let i=dblocks.length-1;i>=0;i--){const b=dblocks[i];b.t+=dt/.42;const k=Math.min(1,b.t),e=k*k;b.m.position.set(b.sx+(b.ex-b.sx)*e,b.sy+(b.ey-b.sy)*e,b.sz+(b.ez-b.sz)*e);b.m.rotation.x+=dt*7;b.m.rotation.y+=dt*5;
 if(k>=1){scene.remove(b.m);b.m.material.dispose();if(Math.random()<.3)flash(b.ex,b.ey,b.ez,b.col,1.6,.15);dblocks.splice(i,1)}}}
function camInDomain(){if(!me||cs)return;const list=cull?fighters:[me,opp];for(const X of list){if(!X||X.dom<=0||X.ds<.6)continue;if(X!==me&&!me.inDomOf(X))continue;
 const dx=cam.position.x-X.domC.x,dz=cam.position.z-X.domC.z,r=Math.hypot(dx,dz)||1e-3,M=DOMR-.8;if(r>M){cam.position.x=X.domC.x+dx/r*M;cam.position.z=X.domC.z+dz/r*M}
 const rr=Math.min(r,M),ym=Math.sqrt(Math.max(1,DOMR*DOMR-rr*rr))-.7;if(cam.position.y>ym)cam.position.y=ym}}
function animDomainDetail(F,dt){const u=F.domG.userData,tm=performance.now()/1000;u.glow.material.opacity=.1+Math.sin(tm*4)*.04+(u.pulse||0)*.4;u.lat.material.opacity=.5+(u.pulse||0)*.5;u.pulse=Math.max(0,(u.pulse||0)-dt*1.2);u.lat.rotation.y+=dt*.06;u.lat2.rotation.y-=dt*.04;u.lat2.material.opacity=.6+(u.pulse||0)*.4;for(const [o,ax,sp] of u.spin)o.rotation[ax]+=dt*sp;if(u.reeds)u.reeds.forEach((r,i)=>{r.rotation.z=Math.sin(tm*1.6+i)*.15;r.rotation.x=Math.cos(tm*1.3+i*.7)*.1})}
/* ---------- cutscenes ---------- */
let cs=null,clashCD=0,clashId=0,lastCw=0,pendCw=null;const shards=[];
function lbText(t,s2,col){const e=$('#csT');e.firstChild.textContent=t;e.lastChild.textContent=s2||'';if(col)e.style.setProperty('--c',col);e.classList.remove('show');void e.offsetWidth;e.classList.add('show')}
function lbOn(t,s2,col){$('#lb').classList.add('on');$('#hud').classList.add('cs');lbText(t,s2,col)}
function lbOff(){$('#lb').classList.remove('on');$('#csT').classList.remove('show');$('#hud').classList.remove('cs')}
function startCS(type,f){if(cs&&(cs.type==='clash'||cs.type==='sky'||cs.type==='bf'))return;if(cull&&(!me||(f!==me&&Math.hypot(f.p.x-me.p.x,f.p.z-me.p.z)>DOMR+8)))return;cs={type,f,t:0,dur:type==='dom'?3.4:1.3};lbOn(type==='dom'?'Domain Expansion':'Final Form',f.c.ultName,f.c.css)}
function startClash(){const a=me,b=opp;cs={type:'clash',t:0,dur:3.8,a,b,ca:{x:a.dom>0?a.domC.x:a.p.x,z:a.dom>0?a.domC.z:a.p.z},cb:{x:b.dom>0?b.domC.x:b.p.x,z:b.dom>0?b.domC.z:b.p.z},verdict:null,broke:false,bt:0};
 for(const f of online?[me]:[me,opp]){f.dom=0;f.inv=4;if(f.st!=='dom')f.setSt('dom');f.stT=0}
 const fa=a.hp/a.c.hp,fb=b.hp/b.c.hp;
 if(!online)cs.verdict=fa>fb?a:fb>fa?b:(Math.random()<.5?a:b);
 else if(role==='host'){const w=fa>=fb?0:1;match.cw=[++clashId,w];cs.verdict=w===0?me:opp}
 else if(pendCw&&performance.now()-pendCw.at<4000){cs.verdict=pendCw.w===1?me:opp;pendCw=null}
 lbOn('Domain Clash',a.c.ultName+'  vs  '+b.c.ultName,'#fff');sfx.dom();screenFlash('#fff',.5,300);shake=.5}
function shatter(F,c0,r){F.domG.visible=false;const col=F.c.col;r=Math.max(r,3);
 for(let i=0;i<70;i++){const th=Math.random()*6.283,ph=Math.random()*Math.PI*.5,x=c0.x+Math.cos(th)*Math.cos(ph)*r,y=Math.sin(ph)*r,z=c0.z+Math.sin(th)*Math.cos(ph)*r;
  const m=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:i%4?col:0xffffff,transparent:true}));const s2=.3+Math.random()*1;m.scale.set(s2,s2*.25+.08,s2);m.position.set(x,y,z);scene.add(m);const v=8+Math.random()*12;
  shards.push({m,vx:(x-c0.x)/r*v,vy:y/r*v+4,vz:(z-c0.z)/r*v,rx:Math.random()*9,rz:Math.random()*9,life:1.8})}
 flash(c0.x,r*.5,c0.z,0xffffff,16,.6,CROSS);flash(c0.x,r*.5,c0.z,col,10,.5);burst(c0.x,r*.4,c0.z,50,col,32,.5,2.2,.09);screenFlash('#fff',.65,380);shake=.9;sfx.bf();noise(.8,.5,250)}
function updShards(dt){for(let i=shards.length-1;i>=0;i--){const q=shards[i];q.life-=dt;if(q.life<=0){scene.remove(q.m);q.m.material.dispose();shards.splice(i,1);continue}q.vy-=22*dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;if(q.m.position.y<.1){q.m.position.y=.1;q.vy*=-.3;q.vx*=.6;q.vz*=.6}q.m.rotation.x+=q.rx*dt;q.m.rotation.z+=q.rz*dt;q.m.material.opacity=Math.min(1,q.life)}}
function fById(id,self){if(cull)return byId(id);return self===me?opp:me}
function behindOf(a,T){if(!T||T.ko||!T.p)return false;const dx=a.p.x-T.p.x,dz=a.p.z-T.p.z,d=Math.hypot(dx,dz)||1;return d<4.5&&(dx*Math.sin(T.yaw)+dz*Math.cos(T.yaw))/d<-.25}
function csCam(){if(!cs||(cs.type!=='sky'&&cs.type!=='bf'))return false;const t=cs.t;
 if(cs.type==='sky'){const A=cs.a,B2=cs.b,g=cs.g,sx=Math.cos(A.yaw),sz=-Math.sin(A.yaw);
  if(t<.7){cam.position.set(g.x+sx*7,g.y+1.4,g.z+sz*7);look.set(B2.p.x,B2.p.y+1,B2.p.z)}
  else if(t<1.5){cam.position.set(g.x+sx*10,B2.p.y+3,g.z+sz*10);look.set(g.x,B2.p.y+1.5,g.z)}
  else if(t<2.25){cam.position.set(g.x+sx*5,g.y+17,g.z+sz*5+.01);look.set(g.x,g.y,g.z)}
  else{const k=(t-2.25)/1.15;cam.position.set(g.x+sx*(6+k*5),g.y+2+k*3,g.z+sz*(6+k*5));look.set(g.x,g.y+.8,g.z)}}
 else{const A=cs.a,B2=cs.b,mx=(A.p.x+B2.p.x)/2,mz=(A.p.z+B2.p.z)/2,dx=B2.p.x-A.p.x,dz=B2.p.z-A.p.z,dl=Math.hypot(dx,dz)||1,ang=.4+t*.45,px=-dz/dl,pz=dx/dl;
  cam.position.set(mx+(px*Math.cos(ang)+dx/dl*Math.sin(ang))*3.6,(A.p.y+B2.p.y)/2+1.5,mz+(pz*Math.cos(ang)+dz/dl*Math.sin(ang))*3.6);look.set(mx,(A.p.y+B2.p.y)/2+1.2,mz)}
 if(me){me.g.visible=true}vm.visible=false;$('#cross').hidden=true;return true}
function startSky(a,b){if(cs&&(cs.type==='clash'||cs.type==='sky'))return;const G=cull?groundAt(b.p.x,b.p.z,b.p.y+.5):0;
 cs={type:'sky',f:a,t:0,dur:3.4,a,b,g:{x:b.p.x,z:b.p.z,y:G},sa:a.p.clone(),sb:b.p.clone(),i1:false,i2:false};a.csLock=b.csLock=true;b.stun=Math.max(b.stun,3.6);if(!b.puppet&&!b.ko)b.setSt('stun');
 lbOn('Heavenfall Slam','',a.c.css);sfx.slam();flash(b.p.x,b.p.y+1.2,b.p.z,a.c.col,4,.3,CROSS);speedLines(.6,'255,255,255')}
function startBF(a,b){if(cs&&(cs.type==='clash'||cs.type==='sky'||cs.type==='bf'))return;cs={type:'bf',f:a,t:0,dur:1.7,a,b};lbOn('Black Flash','',a.c.css);slowT=Math.max(slowT,1.5);
 if(!RM)for(let i=1;i<4;i++)setTimeout(()=>{impactFrame(55);const f=$('#flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')},i*190)}
function skyImpact(x,y,z,col,big){cracks(x,y,z,col,big?16:10,big?5.5:3);shockSq(x,y+.06,z,col,big?7:4,.6,.35);shockSq(x,y+.07,z,0xffffff,big?4.5:2.5,.45,.2);flash(x,y+.8,z,0xffffff,big?12:7,.45,CROSS);flash(x,y+.8,z,col,big?8:5,.4);
 burst(x,y+.5,z,big?50:30,col,big?34:24,.5,2,.09,.5);emit(x,y+.3,z,40,0x8a8a96,10,.9,10,1);impactFrame(big?130:90);screenFlash('#fff',big?.6:.4,300);shake=Math.max(shake,big?1:.7);fovK=Math.max(fovK,big?12:8);sfx.slam();if(big)sfx.bf()}
function updCS(dt){if(!cs)return;cs.t+=dt;
 if(cs.type==='sky'){const A=cs.a,B2=cs.b,t=cs.t,g=cs.g,G=g.y,e=x=>1-Math.pow(1-clamp(x,0,1),3),ei=x=>Math.pow(clamp(x,0,1),3),sx=Math.cos(A.yaw),sz=-Math.sin(A.yaw);let ya,yb,off;
  if(t<.7){yb=cs.sb.y+(G+26-cs.sb.y)*e(t/.7);ya=cs.sa.y+(G+20-cs.sa.y)*e(t/.8);off=1.3}
  else if(t<1.5){const k=(t-.7)/.8;yb=G+26+k*2;ya=G+20+11*e(k*1.2);off=1.3*(1-k)}
  else if(t<1.95){const k=ei((t-1.5)/.45);yb=G+28-28*k;ya=G+31-28*k;off=0}
  else if(t<2.2){yb=G;ya=G+3-2.1*ei((t-1.95)/.25);off=0}else{yb=G;ya=G+.9;off=0}
  B2.p.set(g.x,yb,g.z);B2.np.copy(B2.p);A.p.set(g.x+sx*off,ya,g.z+sz*off);A.np.copy(A.p);A.vy=B2.vy=0;
  A.st=t<.7?'UP':t<1.5?'air':'DS';A.stT=1;B2.st=t>=1.95?'ko':'stun';
  if(t<1.95){streak(B2.p.x+(Math.random()-.5),B2.p.y+Math.random()*2,B2.p.z+(Math.random()-.5),0,t<1.5?-8:30,0,0xffffff,.25,3,.05);streak(A.p.x+(Math.random()-.5),A.p.y+Math.random()*2,A.p.z+(Math.random()-.5),0,t<1.5?-8:30,0,A.c.col,.25,3,.05)}
  if(t>1.45&&t<1.55)speedLines(.5,'255,255,255');
  if(!cs.i1&&t>=1.95){cs.i1=true;skyImpact(g.x,G,g.z,0xffffff,true)}
  if(!cs.i2&&t>=2.2){cs.i2=true;skyImpact(g.x,G,g.z,A.c.col,false);if(!A.puppet)deliver(A,B2,{dmg:38*A.pw(),kx:0,kz:0,stun:1.3,vy:4,f:2})}
  if(t>=cs.dur){A.csLock=B2.csLock=false;if(B2.st==='ko'&&!B2.ko)B2.setSt('stun');if(!A.puppet){A.setSt('air');A.vy=7}cs=null;lbOff()}return}
 if(cs.type==='bf'){const B2=cs.b;if(Math.random()<.35){const a2=Math.random()*6.283,l=2+Math.random()*2.5;bolt(B2.p.x,B2.p.y+1.3,B2.p.z,B2.p.x+Math.cos(a2)*l,B2.p.y+1.3+(Math.random()-.4)*2.4,B2.p.z+Math.sin(a2)*l,Math.random()<.6?0xff2020:0xffffff,.18,.09)}
  if(cs.t>=cs.dur){cs=null;lbOff()}return}
 if(cs.type!=='clash'){if(cs.t>=cs.dur){cs=null;lbOff()}return}
 const A=cs.a,Bf=cs.b,dx=cs.cb.x-cs.ca.x,dz=cs.cb.z-cs.ca.z,dist=Math.hypot(dx,dz)||1,ux=dx/dist,uz=dz/dist,grow=Math.min(1,cs.t/1.1),meet=dist/2+1.5;
 let ra=Math.min(DOMR,meet)*grow,rb=ra;const push=Math.sin(cs.t*6)*1.1*grow;ra+=push;rb-=push;
 if(cs.broke){const q=Math.min(1,(cs.t-cs.bt)/.6);if(cs.verdict===A){ra=ra+(DOMR-ra)*q;rb=0}else{rb=rb+(DOMR-rb)*q;ra=0}}
 for(const [F,c0,r] of[[A,cs.ca,ra],[Bf,cs.cb,rb]]){const g=F.domG;if(!g)continue;const u2=g.userData;u2.plane.constant=999;u2.floor.scale.setScalar(1);u2.edge.scale.setScalar(1);u2.det.scale.set(1,1,1);g.visible=r>.05;g.position.set(c0.x,0,c0.z);g.scale.setScalar(Math.max(.01,r/DOMR));animDomainDetail(F,dt)}
 if(!cs.broke&&grow>.55){const mx=cs.ca.x+ux*ra,mz=cs.ca.z+uz*ra;
  for(let i=0;i<3;i++){const y=Math.random()*ra*.85,o=(Math.random()-.5)*ra*1.5,px=mx-uz*o,pz=mz+ux*o;bolt(px,y,pz,px+(Math.random()-.5)*4,y+(Math.random()-.5)*4,pz+(Math.random()-.5)*4,i===0?A.c.col:i===1?Bf.c.col:0xffffff,.16,.09)}
  if(Math.random()<.35)flash(mx,1+Math.random()*5,mz,0xffffff,5,.22,CROSS);if(Math.random()<.5)streak(mx,Math.random()*6,mz,(Math.random()-.5)*20,(Math.random()-.5)*10,(Math.random()-.5)*20,0xffffff,.3,1.5,.06);shake=Math.max(shake,.3);if(Math.random()<.08)noise(.15,.25,600)}
 if(!cs.broke&&cs.t>2.4&&cs.verdict){cs.broke=true;cs.bt=cs.t;const L=cs.verdict===A?Bf:A;impactFrame(130);shatter(L,L===A?cs.ca:cs.cb,L===A?ra:rb);lbText('Domain Expansion',cs.verdict.c.ultName,cs.verdict.c.css)}
 if(cs.t>=cs.dur)endClash()}
function endClash(){const W=cs.broke?cs.verdict:null,A=cs.a,Bf=cs.b,C=cs;cs=null;lbOff();clashCD=3;
 for(const F of[A,Bf]){const local=F===me||(!online&&F===opp);F.ds=F===W?1:0;if(F.domG&&F!==W)F.domG.visible=false;if(!local)continue;if(F.st==='dom')F.setSt('idle');F.inv=0;
  if(F===W){const c0=F===A?C.ca:C.cb;F.openDomain(c0.x,c0.z)}else{F.dom=0;if(W){F.stun=1.2;F.setSt('stun')}}}}
/* ---------- combat helpers ---------- */
let comboN=0,comboDmg=0,comboT=0;const pops=[];
function pop(x,y,z,txt,crit){const e=document.createElement('span');e.className='pop'+(crit?' crit':'');e.textContent=txt;$('#pops').append(e);pops.push({e,x:x+(Math.random()-.5)*.6,y,z,t:0})}
function updPops(dt){for(let i=pops.length-1;i>=0;i--){const p=pops[i];p.t+=dt;if(p.t>.9){p.e.remove();pops.splice(i,1);continue}tmpV.set(p.x,p.y+p.t*1.3,p.z).project(cam);if(tmpV.z>1){p.e.style.opacity=0;continue}
 p.e.style.transform=`translate(${(tmpV.x*.5+.5)*innerWidth}px,${(-tmpV.y*.5+.5)*innerHeight}px) translate(-50%,-50%) scale(${1+Math.max(0,.15-p.t)*3})`;p.e.style.opacity=1-p.t/.9}}
function deliver(att,T,h){
 if(att===me&&h.dmg>0){comboN=comboT>0?comboN+1:1;comboDmg=(comboT>0?comboDmg:0)+h.dmg;comboT=1.4;if(training)pop(T.p.x,T.p.y+2.3,T.p.z,String(Math.round(h.dmg)),!!(h.f&17))}
 if(T.puppet){if(!(h.f&4)){T.react={x:h.kx||1e-3,z:h.kz,t:.35};T.hf=.12}if(cull){cullOut.push([++hitSeq,att.id,T.id,r1(h.dmg),r2(h.kx),r2(h.kz),r2(h.stun),r2(h.vy),h.f]);if(cullOut.length>12)cullOut.shift()}else{outHits.push([++hitSeq,r1(h.dmg),r2(h.kx),r2(h.kz),r2(h.stun),r2(h.vy),h.f]);if(outHits.length>8)outHits.shift()}
  if(!(h.f&4))spark(T,false,(h.f&2)||h.dmg>=12,att.c.col);if(h.f&16)flash(T.p.x,T.p.y+1.3,T.p.z,0xffd060,4,.3,CROSS);if(h.f&1)blackFlash(T);else if(!(h.f&4))sfx.hit()}
 else{h.col=att.c.col;T.receive(h,att.id)}
 hitstop=Math.max(hitstop,h.f&1?.14:h.f&4?0:.05);
}
let slowT=0,fovK=0;const ghosts=[],cracksL=[];
function impactFrame(ms){if(RM)return;const g=$('#gl');g.classList.add('imp');setTimeout(()=>g.classList.remove('imp'),ms)}
function afterimage(f,col){if(ghosts.length>30)return;const g=f.g.clone(true),m=new THREE.MeshBasicMaterial({color:col||f.c.col,transparent:true,opacity:.42,depthWrite:false,blending:THREE.AdditiveBlending});g.traverse(o=>{if(o.isMesh)o.material=m});scene.add(g);ghosts.push({g,m,t:.32})}
function updGhosts(dt){for(let i=ghosts.length-1;i>=0;i--){const q=ghosts[i];q.t-=dt;q.m.opacity=Math.max(0,q.t/.32*.42);if(q.t<=0){scene.remove(q.g);q.m.dispose();ghosts.splice(i,1)}}
 for(let i=cracksL.length-1;i>=0;i--){const q=cracksL[i];q.t-=dt;q.m.material.opacity=Math.min(.85,q.t);if(q.t<=0){scene.remove(q.m);q.m.material.dispose();cracksL.splice(i,1)}}}
function cracks(x,y,z,col,n,len){for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.4,L=len*(.5+Math.random()*.6),m=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:0x07070b,transparent:true,opacity:.85,depthWrite:false}));
  m.scale.set(.12,.02,L);m.position.set(x+Math.sin(a)*L/2,y+.03,z+Math.cos(a)*L/2);m.rotation.y=a;scene.add(m);cracksL.push({m,t:2.2});streak(x+Math.sin(a)*L,y+.06,z+Math.cos(a)*L,0,0,0,col,.5,L,.05,0,Math.sin(a),0,Math.cos(a))}
 for(let i=0;i<10;i++){const m=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:0x5a5a66,transparent:true}));const s2=.15+Math.random()*.3;m.scale.set(s2,s2,s2);m.position.set(x,y+.2,z);scene.add(m);const a=Math.random()*6.283,v=3+Math.random()*5;shards.push({m,vx:Math.cos(a)*v,vy:5+Math.random()*6,vz:Math.sin(a)*v,rx:Math.random()*9,rz:Math.random()*9,life:1.1})}}
const ARCS={L3:[1.4,-1.3,1.1,1.3],L4:[1,-2.6,2.6,1.6],A3:[1.2,-3.1,3.1,1.5],SW:[.35,-1.6,1.6,1.7],H:[1.5,-1.2,1.2,1.5],UP:'v',DS:'d'};
function arcFx(f,A){const n=12,sc=f.body.scale.x;let px=null,py,pz;
 for(let i=0;i<n;i++){const k=i/(n-1);let x,y,z;
  if(A==='v'||A==='d'){const th=A==='v'?-1.2+k*2.6:1.8-k*2.6,r=1.3*sc;x=f.p.x+Math.sin(f.yaw)*Math.cos(th)*r;z=f.p.z+Math.cos(f.yaw)*Math.cos(th)*r;y=f.p.y+1.2*sc+Math.sin(th)*r}
  else{const ang=f.yaw-(A[1]+(A[2]-A[1])*k),r=A[3]*sc;x=f.p.x+Math.sin(ang)*r;z=f.p.z+Math.cos(ang)*r;y=f.p.y+A[0]*sc}
  if(px!==null){const dx=x-px,dy=y-py,dz=z-pz,L=Math.hypot(dx,dy,dz)||.01,w=.03+.09*Math.sin(k*Math.PI);streak(x,y,z,0,0,0,0xffffff,.16+k*.06,L,w,0,dx,dy,dz);streak(x,y,z,0,0,0,f.c.col,.24+k*.06,L,w*1.8,0,dx,dy,dz)}
  px=x;py=y;pz=z}}
function spark(T,blk,big,col){const x=T.p.x,y=T.p.y+1.3,z=T.p.z;col=col||0xe63a2e;
 if(blk){flash(x,y,z,0x9fd8ff,1.6,.14);burst(x,y,z,9,0x9fd8ff,10,.18,.5,.04);shockSq(x,y-1.25,z,0x9fd8ff,1.3,.25);return}
 flash(x,y,z,0xfff1d0,big?3.2:1.9,big?.22:.14);flash(x,y,z,col,big?2.4:1.3,.16,CROSS);burst(x,y,z,big?18:10,0xffffff,big?22:15,.2,big?1.2:.7,.05);burst(x,y,z,big?10:6,col,big?16:11,.25,.7,.06);emit(x,y,z,6,0xffd0a0,5,.35,6);
 if(big){shockSq(x,T.gy+.05||.05,z,0xffffff,2.6,.35);screenFlash('#fff',.22,110);impactFrame(45);fovK=Math.max(fovK,5)}}
function blackFlash(T){const x=T.p.x,y=T.p.y+1.3,z=T.p.z;flash(x,y,z,0xff2020,7,.4,CROSS);flash(x,y,z,0xffffff,3.5,.2);flash(x,y,z,0xff2020,4,.3);
 for(let i=0;i<8;i++){const a=Math.random()*6.283,l=2.5+Math.random()*3;bolt(x,y,z,x+Math.cos(a)*l,y+(Math.random()-.35)*2.5,z+Math.sin(a)*l,i%3?0xff2020:0xffffff,.32,.1)}
 burst(x,y,z,30,0xff2a2a,28,.3,1.5,.07);shockSq(x,.05,z,0xff2a2a,4.5,.45,.22);speedLines(.4,'230,58,46');emit(x,y,z,30,0xff4040,10,.6,2,1);shake=Math.max(shake,.7);hitstop=.14;sfx.bf();
 if(!RM){const f=$('#flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}impactFrame(110);fovK=Math.max(fovK,10);cracks(x,T.gy||0,z,0xff2a2a,8,2.4)}
function onDomain(f){sfx.dom();f.ds=Math.max(f.ds,.01);shake=Math.max(shake,.4);const x=f.p.x,z=f.p.z;
 flash(x,1.5,z,f.c.col,10,.6,CROSS);flash(x,1.5,z,0xffffff,5,.3);shockSq(x,.06,z,f.c.col,DOMR,.7,.4);shockSq(x,.06,z,0xffffff,DOMR*.7,.5,.2);
 for(let i=0;i<10;i++){const a=i/10*6.283;bolt(x,1,z,x+Math.cos(a)*DOMR,.2+Math.random()*6,z+Math.sin(a)*DOMR,f.c.col,.5,.1)}
 burst(x,1.5,z,40,f.c.col,30,.5,2,.08);screenFlash(f.c.css,.4,400);speedLines(.5,'255,255,255')}
function onFinal(f){sfx.ff();shake=Math.max(shake,.5);const x=f.p.x,y=f.p.y,z=f.p.z;
 flash(x,y+1.4,z,f.c.col,7,.5,CROSS);flash(x,y+1.4,z,0xffffff,3,.25);shockSq(x,.06,z,f.c.col,6,.6,.3);
 for(let i=0;i<8;i++){const a=Math.random()*6.283;bolt(x+Math.cos(a)*.8,y,z+Math.sin(a)*.8,x+Math.cos(a)*1.6,y+4+Math.random()*3,z+Math.sin(a)*1.6,i%2?f.c.col:0xffffff,.4,.09)}
 burst(x,y+1.3,z,30,f.c.col,22,.45,1.6,.07,.6);screenFlash(f.c.css,.3,300);speedLines(.4,'255,255,255')}

/* ---------- projectiles ---------- */
const projs=[],netProjs={};let projSeq=0;
const white=new THREE.MeshBasicMaterial({color:0xffffff});
const PT={orb:0,ring:1,purple:2,nail:3,dog:4,slash:5,beam:6,eleph:7,toad:8},PTN=['orb','ring','purple','nail','dog','slash','beam','eleph','toad'];
function tgtList(own,T){return cull?fighters.filter(f=>f!==own&&!f.ko&&!f.hiddenDrop):(T&&!T.ko?[T]:[])}
function domVictims(F,T){return (cull?fighters.filter(f=>f!==F):[T]).filter(V=>V&&!V.ko&&V.inDomOf(F)&&!(V.sd>0))}
function domTickFx(F,V){const c=F.c,X=V.p.x,Y=V.p.y,Z=V.p.z;
 if(F.ci===0){bolt(X+(Math.random()-.5),14,Z+(Math.random()-.5),X,Y+1.2,Z,0xffffff,.3,.13);bolt(X,14,Z,X,Y+1,Z,c.col,.3,.09);flash(X,Y+1.2,Z,c.col,3,.2)}
 else if(F.ci===1){for(let i=0;i<8;i++){const a=i/8*6.283;streak(X+Math.cos(a)*.9,0,Z+Math.sin(a)*.9,-Math.cos(a)*2,14,-Math.sin(a)*2,i%2?c.col:0x0f8f80,.35,1.6,.09)}flash(X,Y+1,Z,c.col,2.5,.2)}
 else if(F.ci===8){for(let i=0;i<7;i++){const a=i/7*6.283;streak(X+Math.cos(a)*.8,Y,Z+Math.sin(a)*.8,-Math.cos(a)*1.2,16,-Math.sin(a)*1.2,i%2?0x1a2440:c.col,.35,1.8,.12)}flash(X,Y+.5,Z,c.col,2.2,.2)}
 else if(F.ci===9){for(let i=0;i<3;i++){const q=Math.random()*3.14;streak(X+Math.cos(q),Y+1.2+Math.sin(q),Z,-Math.cos(q)*30,-Math.sin(q)*30,(Math.random()-.5)*6,i?c.col:0xffffff,.15,2.4,.04)}flash(X,Y+1.2,Z,c.col,1.8,.12)}
 else{shockSq(X,.06,Z,c.col,2.2,.35,.18);for(let i=0;i<8;i++)streak(X+(Math.random()-.5)*1.6,Y+5,Z+(Math.random()-.5)*1.6,0,-30,0,i%2?0xffffff:c.col,.25,2,.06);flash(X,Y+1,Z,c.col,2.6,.2)}}
function projMesh(type,col){let m;
 if(type==='orb'){m=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:col}));m.scale.setScalar(.42);const core=new THREE.Mesh(BOX,white);core.scale.setScalar(.5);m.add(core);scene.add(m)}
 else if(type==='purple'){m=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:0x9b4dff}));m.scale.setScalar(1.5);const core=new THREE.Mesh(BOX,white);core.scale.setScalar(.45);m.add(core);scene.add(m)}
 else if(type==='nail'){m=new THREE.Group();cube(.07,.07,.55,new THREE.MeshBasicMaterial({color:0xd8dde6}),0,0,0,m);cube(.16,.16,.05,new THREE.MeshBasicMaterial({color:col}),0,0,-.27,m);scene.add(m)}
 else if(type==='dog'){m=new THREE.Group();const bm=new THREE.MeshLambertMaterial({color:0x0c1020}),em=new THREE.MeshBasicMaterial({color:col});cube(.5,.45,1,bm,0,.55,0,m);cube(.42,.4,.42,bm,0,.85,.6,m);cube(.1,.18,.1,bm,-.14,1.12,.55,m);cube(.1,.18,.1,bm,.14,1.12,.55,m);cube(.08,.06,.02,em,-.1,.9,.82,m);cube(.08,.06,.02,em,.1,.9,.82,m);
  for(const [x,z] of[[-.18,.35],[.18,.35],[-.18,-.35],[.18,-.35]])cube(.12,.35,.12,bm,x,.18,z,m);cube(.08,.08,.4,bm,0,.75,-.65,m).rotation.x=-.6;scene.add(m)}
 else if(type==='slash'){m=new THREE.Group();cube(2.6,.06,.22,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}),0,0,0,m);cube(2.9,.1,.1,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}),0,0,-.1,m);scene.add(m)}
 else if(type==='beam'){m=new THREE.Group();scene.add(m)}
 else if(type==='eleph'){m=new THREE.Group();const bm=new THREE.MeshLambertMaterial({color:0x121826}),dk=new THREE.MeshLambertMaterial({color:0x0a0e18}),em=new THREE.MeshBasicMaterial({color:col}),wh=new THREE.MeshLambertMaterial({color:0xe8e4da});
  cube(3,2.4,4.4,bm,0,0,0,m);cube(2.2,2,1.6,bm,0,.5,2.7,m);for(const [x,z] of[[-1,1.4],[1,1.4],[-1,-1.4],[1,-1.4]])cube(.9,2,.9,dk,x,-2,z,m);
  cube(.6,.8,.6,bm,0,-.4,3.6,m);cube(.5,.8,.5,bm,0,-1.1,3.75,m);cube(.4,.7,.4,bm,0,-1.75,3.9,m);cube(.25,1.8,1.5,dk,-1.25,.6,2.4,m).rotation.y=.3;cube(.25,1.8,1.5,dk,1.25,.6,2.4,m).rotation.y=-.3;
  cube(.2,.2,1,wh,-.7,-.4,3.6,m).rotation.x=.5;cube(.2,.2,1,wh,.7,-.4,3.6,m).rotation.x=.5;cube(.28,.2,.05,em,-.6,.9,3.51,m);cube(.28,.2,.05,em,.6,.9,3.51,m);cube(.2,.2,1.2,dk,0,.6,-2.6,m).rotation.x=-.6;m.scale.setScalar(1.2);scene.add(m)}
 else if(type==='toad'){m=new THREE.Group();const bm=new THREE.MeshLambertMaterial({color:0x14201a}),em=new THREE.MeshBasicMaterial({color:col}),pk=new THREE.MeshBasicMaterial({color:0xff6f9a});cube(1.6,1,1.8,bm,0,.5,0,m);cube(1.3,.8,1,bm,0,1,.6,m);cube(.35,.35,.35,em,-.42,1.48,.85,m);cube(.35,.35,.35,em,.42,1.48,.85,m);cube(.9,.12,.2,pk,0,.75,1.12,m);for(const x of[-.85,.85])cube(.5,.5,1.1,bm,x,.25,-.4,m);scene.add(m)}
 else m=sqOutline(2,.22,col,.9);
 return m}
function spawnProj(own,type,x,y,z,vx,vz){const p={id:++projSeq,own,type,x,y,z,vx,vz,life:{orb:1.6,purple:1.4,nail:.6,dog:2.6,slash:.6,beam:.2,eleph:3.2,toad:.9}[type]||.65,r:.01,hit:0,hits:new Set(),mesh:projMesh(type,own.c.col),tgt:null,tilt:0};projs.push(p);return p}
function projHit(p,X,rad,hy){return !X.ko&&!p.hits.has(X)&&Math.hypot(X.p.x-p.x,X.p.z-p.z)<rad&&Math.abs(X.p.y+1.1-p.y)<hy}
function updProjs(dt){
 for(let i=projs.length-1;i>=0;i--){const p=projs[i],own=p.own,pw=own.pw(),TL=cull?tgtList(own,null):[own===me?opp:me].filter(f=>f&&!f.ko);p.life-=dt;
  let T=p.tgt&&!p.tgt.ko?p.tgt:null;if(!T){let bd=1e9;for(const X of TL){const dd=Math.hypot(X.p.x-p.x,X.p.z-p.z);if(dd<bd){bd=dd;T=X}}}
  const yaw=Math.atan2(p.vx,p.vz);
  if(p.type==='orb'){const sp=16;if(T){const dx=T.p.x-p.x,dz=T.p.z-p.z,d=Math.hypot(dx,dz)||1,k=Math.min(1,dt*(own.sure?7:.7));p.vx+=(dx/d*sp-p.vx)*k;p.vz+=(dz/d*sp-p.vz)*k;p.y+=(T.p.y+1.2-p.y)*Math.min(1,dt*2)}
   const n=Math.hypot(p.vx,p.vz)||1;p.vx*=sp/n;p.vz*=sp/n;p.x+=p.vx*dt;p.z+=p.vz*dt;streak(p.x,p.y,p.z,p.vx*.01,0,p.vz*.01,own.c.col,.2,1.4,.14);pt(p.x,p.y,p.z,(Math.random()-.5),(Math.random()-.5),(Math.random()-.5),0xffffff,.3);
   for(const X of TL)if(projHit(p,X,.85,1.3)){deliver(own,X,{dmg:6*pw,kx:p.vx/sp*4,kz:p.vz/sp*4,stun:.35,vy:0,f:0});own.ce=Math.min(100,own.ce+4);p.life=0;break}
   p.mesh.position.set(p.x,p.y,p.z);p.mesh.rotation.y+=dt*8;p.mesh.rotation.x+=dt*5}
  else if(p.type==='purple'){p.x+=p.vx*dt;p.z+=p.vz*dt;for(let j=0;j<3;j++){const ox=(Math.random()-.5)*1.6,oy=(Math.random()-.5)*1.6;streak(p.x+(-p.vz/22)*ox,p.y+oy,p.z+(p.vx/22)*ox,p.vx*.02,0,p.vz*.02,j===0?0xff3030:j===1?0x3a6bff:0xb066ff,.35,3,.09)}pt(p.x,p.y,p.z,(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6,0xd0a0ff,.4,0,1);
   for(const X of TL)if(projHit(p,X,1.4,1.9)){p.hits.add(X);const sp=Math.hypot(p.vx,p.vz)||1;flash(p.x,p.y,p.z,0xb066ff,8,.45,CROSS);shockSq(X.p.x,.06,X.p.z,0xb066ff,4,.45,.2);burst(p.x,p.y,p.z,30,0xb066ff,26,.35,1.5,.07);deliver(own,X,{dmg:30*pw,kx:p.vx/sp*16,kz:p.vz/sp*16,stun:.9,vy:5,f:2})}
   p.mesh.position.set(p.x,p.y,p.z);p.mesh.rotation.y+=dt*6;p.mesh.rotation.z+=dt*4}
  else if(p.type==='nail'){p.x+=p.vx*dt;p.z+=p.vz*dt;streak(p.x,p.y,p.z,p.vx*.01,0,p.vz*.01,own.c.col,.12,.9,.04);
   for(const X of TL)if(projHit(p,X,.7,1.2)){own.marks[X.id]=Math.min(3,(own.marks[X.id]||0)+1);flash(p.x,p.y,p.z,own.c.col,1.4,.15);deliver(own,X,{dmg:4*pw,kx:p.vx/32*2,kz:p.vz/32*2,stun:.25,vy:0,f:0});p.life=0;break}
   p.mesh.position.set(p.x,p.y,p.z);p.mesh.rotation.y=yaw}
  else if(p.type==='dog'){const sp=14;if(T){const dx=T.p.x-p.x,dz=T.p.z-p.z,d=Math.hypot(dx,dz)||1,k=Math.min(1,dt*4);p.vx+=(dx/d*sp-p.vx)*k;p.vz+=(dz/d*sp-p.vz)*k}
   p.x+=p.vx*dt;p.z+=p.vz*dt;p.y=cull?groundAt(p.x,p.z,p.y+.5):0;if(Math.random()<.5)pt(p.x,p.y+.3,p.z,0,.5,0,0x1a2440,.5,0,1);
   for(const X of TL)if(!X.ko&&Math.hypot(X.p.x-p.x,X.p.z-p.z)<1.1&&Math.abs(X.p.y-p.y)<1.6){flash(p.x,p.y+.8,p.z,own.c.col,2.4,.2);burst(p.x,p.y+.8,p.z,10,0x223355,10,.3,.8,.06);deliver(own,X,{dmg:9*pw,kx:p.vx/sp*6,kz:p.vz/sp*6,stun:.5,vy:2,f:0});p.life=0;break}
   p.mesh.position.set(p.x,p.y+Math.abs(Math.sin(p.life*18))*.15,p.z);p.mesh.rotation.y=Math.atan2(p.vx,p.vz)}
  else if(p.type==='slash'){p.x+=p.vx*dt;p.z+=p.vz*dt;streak(p.x,p.y,p.z,p.vx*.01,0,p.vz*.01,own.c.col,.12,1.6,.05);
   for(const X of TL)if(projHit(p,X,1.3,1.5)){p.hits.add(X);flash(X.p.x,X.p.y+1.2,X.p.z,0xffffff,2,.15);deliver(own,X,{dmg:8*pw,kx:p.vx/34*4,kz:p.vz/34*4,stun:.35,vy:0,f:0})}
   p.mesh.position.set(p.x,p.y,p.z);p.mesh.rotation.set(0,yaw,p.tilt)}
  else if(p.type==='beam'){}
  else if(p.type==='eleph'){const G=cull?groundAt(p.x,p.z,p.y):0;
   if(!p.landed){if(T&&own.sure&&p.y>G+6){p.x+=(T.p.x-p.x)*Math.min(1,dt*4);p.z+=(T.p.z-p.z)*Math.min(1,dt*4)}p.vy2=(p.vy2||-6)-50*dt;p.y+=p.vy2*dt;if(Math.random()<.7)streak(p.x+(Math.random()-.5)*3,p.y+2+Math.random()*3,p.z+(Math.random()-.5)*3,0,24,0,Math.random()<.5?own.c.col:0xffffff,.3,3,.08);
    if(p.y<=G){p.y=G;p.landed=true;p.life=1.1;skyImpact(p.x,G,p.z,own.c.col,true);for(const X of TL){const dd=Math.hypot(X.p.x-p.x,X.p.z-p.z)||1;if(dd<3.8&&Math.abs(X.p.y-G)<4)deliver(own,X,{dmg:30*pw,kx:(X.p.x-p.x)/dd*8,kz:(X.p.z-p.z)/dd*8,stun:1.3,vy:7,f:6})}}}
   const sy=p.landed?Math.max(.03,Math.min(1,p.life/.5)):1;p.mesh.scale.set(1.2,1.2*sy,1.2);p.mesh.position.set(p.x,p.y+2.9*sy,p.z);p.mesh.rotation.y=p.rotY||(p.rotY=Math.random()*6.28)}
  else if(p.type==='toad'){const k=1-p.life/.9;p.mesh.position.set(p.x,p.y-1.2+Math.min(1.2,k*6),p.z);p.mesh.rotation.y=p.rotY||0;if(k>.7)p.mesh.scale.setScalar(Math.max(.01,(1-k)/.3))}
  else{p.r=Math.max(.01,9*(1-p.life/.65));
   for(const X of TL){const dd=cheb(X.p.x,X.p.z,p.x,p.z),dx=X.p.x-p.x,dz=X.p.z-p.z,dl=Math.hypot(dx,dz)||1,gy=cull?groundAt(X.p.x,X.p.z,X.p.y):0;if(!p.hits.has(X)&&!X.ko&&Math.abs(dd-p.r)<.9&&X.p.y<gy+.7&&Math.abs(gy-p.y)<1){p.hits.add(X);deliver(own,X,{dmg:12*pw,kx:dx/dl*8,kz:dz/dl*8,stun:.8,vy:6,f:2})}}
   p.mesh.position.set(p.x,p.y+.08,p.z);p.mesh.scale.set(p.r,1,p.r);p.mesh.userData.m.opacity=Math.max(0,p.life/.65);
   for(let j=0;j<2;j++){const e=(Math.random()*2-1)*p.r,sd=Math.random()<.5?p.r:-p.r,X=j?p.x+sd:p.x+e,Z=j?p.z+e:p.z+sd;streak(X,p.y+.1,Z,0,5,0,own.c.col,.25,1,.05);pt(X,p.y+.2,Z,(Math.random()-.5),2,(Math.random()-.5),0x8a8a96,.5,0,1)}}
  if(cull&&p.type!=='ring'&&p.type!=='dog'&&p.type!=='beam'&&p.type!=='eleph'&&p.type!=='toad'&&p.y<groundAt(p.x,p.z,99)&&blockedAt(p.x,p.z,p.y)){flash(p.x,p.y,p.z,own.c.col,1.4,.15);p.life=0}
  if(Math.abs(p.x)>90||Math.abs(p.z)>90)p.life=0;
  if(p.life<=0){scene.remove(p.mesh);projs.splice(i,1)}}
}
function projList(owners){return projs.filter(p=>owners.includes(p.own)).slice(0,14).map(p=>[p.id%1e5,PT[p.type],r1(p.x),r1(p.y),r1(p.z),r1(p.r),r2(p.rotY!=null?p.rotY:Math.atan2(p.vx,p.vz)),p.own.ci,r2(p.tilt||0)])}
function syncNetProj(list,key){const M=netProjs[key]||(netProjs[key]=new Map()),seen=new Set();
 if(Array.isArray(list))for(const q of list.slice(0,16)){if(!Array.isArray(q))continue;const id=+q[0],ty=PTN[q[1]|0]||'orb',ci=clamp(q[7]|0,0,CH.length-1),col=CH[ci].col;seen.add(id);let m=M.get(id);
  if(!m){m=projMesh(ty,col);m.userData.ty=ty;M.set(id,m);if(ty==='beam'){const L=clamp(+q[5]||20,1,30),yw=+q[6]||0,fx=Math.sin(yw),fz=Math.cos(yw);flash(+q[2],+q[3],+q[4],col,3,.25,CROSS);for(let k=0;k<4;k++)streak(+q[2]+fx*L,+q[3],+q[4]+fz*L,0,0,0,k?col:0xffffff,.3,L,k?.06:.12,0,fx,0,fz)}}
  const x=+q[2]||0,y=+q[3]||0,z=+q[4]||0,yw=+q[6]||0;
  if(ty==='ring'){m.position.set(x,y+.08,z);const r=clamp(+q[5]||.01,.01,10);m.scale.set(r,1,r)}
  else if(ty==='purple'){m.position.set(x,y,z);m.rotation.y+=.12;for(let j=0;j<3;j++)pt(x+(Math.random()-.5)*1.4,y+(Math.random()-.5)*1.4,z+(Math.random()-.5)*1.4,0,0,0,j%2?0xff3030:0x7a3bff,.5)}
  else if(ty==='eleph'){m.position.set(x,y+2.9,z);m.rotation.y=yw;if(!m.userData.imp&&y<=(cull?groundAt(x,z,y+1):0)+.05){m.userData.imp=1;skyImpact(x,y,z,col,true)}}
  else if(ty==='toad'){m.position.set(x,y,z);m.rotation.y=yw}
  else if(ty!=='beam'){m.position.set(x,y,z);if(ty==='orb')m.rotation.y+=.15;else m.rotation.set(0,yw,+q[8]||0);streak(x,y+(ty==='dog'?.6:0),z,Math.sin(yw)*.05,0,Math.cos(yw)*.05,col,.18,1.2,ty==='orb'?.14:.05)}}
 for(const [id,m] of M)if(!seen.has(id)){scene.remove(m);M.delete(id)}}
function clearNetProj(key){const M=netProjs[key];if(!M)return;for(const m of M.values())scene.remove(m);delete netProjs[key]}
function clearProjs(){for(const p of projs)scene.remove(p.mesh);projs.length=0;for(const k in netProjs)clearNetProj(k)}

/* ---------- first-person arms ---------- */
const vm=new THREE.Group();cam.add(vm);vm.visible=false;let vmR=null,vmL=null;
function buildVM(c){while(vm.children.length)vm.remove(vm.children[0]);
 const sl=c.sleeve==null?mat(0xe2b48f):mat(c.sleeve),hd=mat(c.col,.9);
 const mk=s=>{const g=new THREE.Group();cube(.2,.2,.62,sl,0,0,-.22,g);cube(.22,.22,.18,hd,0,0,-.6,g);g.position.set(s*.3,-.32,-.3);vm.add(g);g.userData.s=s;return g};
 vmR=mk(1);vmL=mk(-1)}
function animVM(dt){if(!vmR||!me)return;const st=me.st,a=ATK[st]||(st==='T'?TECH[me.ci]:null),act=a&&me.stT>=a.su&&me.stT<a.su+a.ac+.08,time=performance.now()/1000;
 const bob=me.mv>1?Math.sin(time*13)*.03:Math.sin(time*2)*.01;
 const T={R:[.3,-.32+bob,-.3,0],L:[-.3,-.32-bob,-.3,0]};
 if(st==='L1'&&act)T.R=[.12,-.2,-.75,0];
 if(st==='L2'&&act)T.L=[-.12,-.2,-.75,0];
 if((st==='H'||st==='T'||st==='P')&&act){T.R=[.1,-.18,-.8,0];if(st==='T'&&me.ci!==3)T.L=[-.1,-.18,-.8,0]}
 if((st==='H')&&!act)T.R=[.42,-.2,-.05,0];
 if(st==='blk')T.R=[.08,-.22,-.45,.6],T.L=[-.08,-.22,-.45,-.6];
 if(st==='dom'||st==='ffc')T.R=[.06,-.12,-.5,.4],T.L=[-.06,-.12,-.5,-.4];
 if(st==='L3'&&act)T.R=[.32,-.15,-.65,.7];
 if(st==='BR'){const w=Math.sin(me.stT*70);T.R=[.14,-.2,-.5-w*.25,0];T.L=[-.14,-.2,-.5+w*.25,0]}
 if(st==='DA'&&act)T.R=[.12,-.18,-.8,0];
 if(st==='A1'&&act)T.R=[.12,-.2,-.75,0];if(st==='A2'&&act)T.L=[-.12,-.2,-.75,0];
 if(st==='UP')T.R=act?[.15,.12,-.55,0]:[.32,-.55,-.25,0];
 if(st==='DS'){T.R=act?[.12,-.45,-.6,0]:[.12,.08,-.45,0];T.L=act?[-.12,-.45,-.6,0]:[-.12,.08,-.45,0]}
 if(st==='stun'||st==='L4')T.R=[.35,-.45,-.2,0],T.L=[-.35,-.45,-.2,0];
 const k=1-Math.exp(-25*dt);for(const [g,v] of[[vmR,T.R],[vmL,T.L]]){g.position.x+=(v[0]-g.position.x)*k;g.position.y+=(v[1]-g.position.y)*k;g.position.z+=(v[2]-g.position.z)*k;g.rotation.z+=(v[3]-g.rotation.z)*k}}
function setCam(m){camMode=m;saveB();resize();document.querySelectorAll('#camseg button').forEach(b=>b.classList.toggle('on',b.dataset.cam===m))}
function reqLock(){try{const r=gl.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function exitLock(){try{if(document.pointerLockElement)document.exitPointerLock()}catch(e){}}
function toggleCam(){setCam(camMode==='tp'?'fp':'tp')}

/* ---------- input ---------- */
const gl=$('#gl');
addEventListener('mousemove',e=>{if(mode!=='game'||usingTouch||!$('#settings').hidden||!$('#end').hidden||!$('#lobby').hidden)return;const k=.0006*sens;camYaw-=(e.movementX||0)*k;camPitch=clamp(camPitch-(e.movementY||0)*k,-1.1,.75)});
const keys={},press={},touch={mx:0,mz:0,block:false,rct:false,p:{}};let listening=null;
addEventListener('keydown',e=>{
 if(listening){e.preventDefault();if(e.code!=='Escape'){const old=B[listening];for(const a in B)if(B[a]===e.code&&a!==listening)B[a]=old;B[listening]=e.code;saveB();keyHint()}listening=null;renderBinds();return}
 if(e.target.tagName==='INPUT'||mode!=='game')return;
 if(e.code==='Escape'){e.preventDefault();if(performance.now()-setAt<400)return;if($('#settings').hidden)openSettings(true);else{openSettings(false);if(!usingTouch)reqLock()}return}
 if(!$('#settings').hidden)return;
 if(Object.values(B).includes(e.code)||e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault();
 if(e.code===B.cam){if(!e.repeat)toggleCam();return}
 if(!keys[e.code])press[e.code]=1;keys[e.code]=1});
addEventListener('keyup',e=>{keys[e.code]=0});
addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
gl.addEventListener('mousedown',e=>{if(mode!=='game'||usingTouch)return;if(document.pointerLockElement!==gl){reqLock();return}if(e.button===0)press.M0=1;if(e.button===2)press.M2=1});
gl.addEventListener('contextmenu',e=>e.preventDefault());
function readInput(){
 const K=a=>!!keys[B[a]],P=a=>!!press[B[a]];
 const I={mx:clamp((K('right')?1:0)-(K('left')?1:0)+touch.mx,-1,1),mz:clamp((K('fwd')?1:0)-(K('back')?1:0)+touch.mz,-1,1),
  jump:P('jump')||touch.p.jump,dash:P('dash')||touch.p.dash,light:P('light')||press.M0||touch.p.light,heavy:P('heavy')||press.M2||touch.p.heavy,
  tech:P('tech')||touch.p.tech,block:K('block')||touch.block,ult:P('ult')||touch.p.ult,
  p2:P('p2')||touch.p.p2,rct:K('rct')||touch.rct,sd:P('sd')||touch.p.sd};
 clearPress();return I}
function clearPress(){for(const k in press)delete press[k];touch.p={}}
const BLANK={mx:0,mz:0,block:false};
{const st=$('#stick'),kn=st.firstElementChild;let id=null;
 const mv=e=>{const r=st.getBoundingClientRect();let x=e.clientX-r.left-70,y=e.clientY-r.top-70;x=clamp(x,-48,48);y=clamp(y,-48,48);kn.style.transform=`translate(${x}px,${y}px)`;touch.mx=x/48;touch.mz=-y/48};
 st.addEventListener('pointerdown',e=>{id=e.pointerId;st.setPointerCapture(id);mv(e)});
 st.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
 const up=e=>{if(e.pointerId!==id)return;id=null;kn.style.transform='';touch.mx=touch.mz=0};
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 for(const b of document.querySelectorAll('#tbtns button')){const k=b.dataset.b;
  b.addEventListener('pointerdown',e=>{e.preventDefault();if(k==='cam')toggleCam();else if(k==='block')touch.block=true;else if(k==='rct')touch.rct=true;else touch.p[k]=1});
  const rel=()=>{if(k==='block')touch.block=false;if(k==='rct')touch.rct=false};b.addEventListener('pointerup',rel);b.addEventListener('pointercancel',rel);b.addEventListener('pointerleave',rel)}}

/* ---------- settings ---------- */
function renderBinds(){$('#binds').innerHTML=ACTS.map(([a,l])=>`<span>${l}</span><button data-a="${a}" class="${listening===a?'wait':''}">${listening===a?'Press a key…':keyName(B[a]).replace(/[<>&]/g,'')}</button>`).join('')}
$('#binds').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;listening=b.dataset.a;renderBinds()});
$('#camseg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setCam(b.dataset.cam)});
$('#sens').addEventListener('input',e=>{sens=clamp(+e.target.value||4,1,10);saveB()});
$('#bReset').onclick=()=>{B={...DEFB};saveB();renderBinds();keyHint()};
let setAt=0;
function openSettings(on){if(on)setAt=performance.now();listening=null;renderBinds();setCam(camMode);$('#sens').value=sens;if(on)exitLock();const g=mode==='game';$('#sClose').textContent=g?'Resume':'Done';$('#sLeave').hidden=!g;$('#settings').hidden=!on;paused=on&&mode==='game'&&!online;for(const k in keys)keys[k]=0}
$('#sClose').onclick=()=>{openSettings(false);if(mode==='game'&&!usingTouch)reqLock()};$('#mset').onclick=()=>openSettings(true);$('#sLeave').onclick=()=>leaveGame();
const AB=[['light','Light'],['heavy','Heavy'],['tech','Tech'],['p2','Special'],['ult','Ult'],['dash','Dash'],['rct','Heal'],['sd','Simple']];let abEls=[];
function keyHint(){const esc=t=>String(t).replace(/[<>&]/g,'');$('#abil').innerHTML=AB.map(([a,l])=>`<span data-a="${a}"><kbd>${esc(keyName(B[a]))}</kbd>${a==='ult'&&me?(me.c.ult==='domain'?'Domain':'Final form'):l}</span>`).join('');abEls=[...document.querySelectorAll('#abil span')];
 if(me)hudEls.p1.ce.querySelector('em').textContent=(me.c.ult==='domain'?'Domain':'Final form')+' ready · '+keyName(B.ult)}

/* ---------- AI ---------- */
const COMBOS=[[['l',.24],['l',.24],['l',.26],['lf',.9]],[['l',.24],['l',.24],['sw',.42],['j',.16],['j',.14],['l',.2],['l',.2],['l',.22],['h',.6]],[['l',.24],['l',.26],['t',.6]],[['l',.24],['l',.24],['l',.28],['p',.7]],[['l',.24],['l',.24],['l',.26],['l',.45]],[['l',.24],['l',.24],['up',.42],['j',.16],['j',.14],['l',.2],['l',.22],['h',.6]],[['l',.24],['l',.3],['h',.6]],[['l',.24],['l',.24],['l',.26],['up',.42],['j',.16],['j',.14],['h',.6]]];
function aiInput(f,T,dt){
 const A=f.ai,c=f.c,I={mx:0,mz:0,block:false};A.t-=dt;A.cool=(A.cool||0)-dt;A.blockT=(A.blockT||0)-dt;if(!A.strafe)A.strafe=1;
 const dx=T.p.x-f.p.x,dz=T.p.z-f.p.z,d=Math.hypot(dx,dz),hpF=f.hp/c.hp,ground=f.p.y<=.001;
 const tAtk=['L1','L2','L3','L4','H','UP','A1','A2','DS','T','P'].includes(T.st);
 for(const p of projs){if(p.own===f)continue;const px=f.p.x-p.x,pz=f.p.z-p.z,pd=Math.hypot(px,pz);
  if((p.type==='purple'||p.type==='orb')&&pd<(p.type==='purple'?14:6)&&(p.vx*px+p.vz*pz)>0&&f.dashCD<=0&&Math.random()<(p.type==='purple'?.6:.08)){I.dash=1;I.mx=A.strafe;return I}
  if(p.type==='ring'&&ground&&Math.abs(cheb(f.p.x,f.p.z,p.x,p.z)-p.r)<2.4&&Math.random()<.7){I.jump=1;return I}}
 if(A.mode!=='retreat'&&A.mode!=='heal'&&hpF<.4&&f.ce>=20&&A.cool<=0&&!(T.dom>0)&&!training){if(Math.random()<.55){A.mode='retreat';A.rt=1.2+Math.random()*1.3;A.seq=null}else A.cool=5}
 if(A.mode==='retreat'){A.rt-=dt;if(d<3){A.mode='fight';A.cool=3.5}else if(d>8.5||A.rt<=0)A.mode='heal';else{I.mz=-1;I.mx=A.strafe*.6;if(d<4.5&&f.dashCD<=0&&Math.random()<.5)I.dash=1;if(Math.random()<.01)A.strafe=-A.strafe;return I}}
 if(A.mode==='heal'){if(d<5.5||f.ce<3||hpF>.65){A.mode='fight';A.cool=d<5.5?4:7}else{I.rct=true;if(tAtk&&d<7&&Math.random()<.3){A.mode='fight';A.cool=4}return I}}
 if(A.blockT>0){I.block=true;return I}
 if(A.seq&&A.seq.length){A.sqT-=dt;if(d>1.7)I.mz=1;if(A.sqT<=0){const q=A.seq.shift();A.sqT=q[1];if(q[0]==='l')I.light=1;else if(q[0]==='lf'){I.light=1;I.mz=1}else if(q[0]==='up'){I.heavy=1;I.mz=1}else if(q[0]==='sw'){I.heavy=1;I.mz=-1}else if(q[0]==='t')I.tech=1;else if(q[0]==='p')I.p2=1;else if(q[0]==='j')I.jump=1;else I.heavy=1}if(d>5&&f.p.y<.1)A.seq=null;return I}
 if(A.t<=0){A.t=.15+Math.random()*.25;const r=Math.random();if(Math.random()<.3)A.strafe=-A.strafe;
  const S=SP[f.ci],spOk=f.ce>=f.spCost()&&f.spCD<=0&&d<(S.ar||12)&&(f.ci!==7||(f.marks[T.id]||0)>0);
  if(f.inDomOf(T)&&f.sd<=0&&f.ce>=30)A.act='sd';
  else if(f.ce>=100&&r<.6)A.act='ult';
  else if(tAtk&&d<3.2&&r<.5){A.blockT=.35+Math.random()*.25;A.act='wait'}
  else if(spOk&&r<.35)A.act='sp';
  else if(d>7)A.act=c.far&&f.ce>=15&&r<.4?'tech':r<.45?'dash':'approach';
  else if(d>2.2)A.act=f.ci===1&&r<.4&&f.ce>=15?'tech':r<.25?'dash':'approach';
  else if(r<.72){A.seq=COMBOS[Math.random()*COMBOS.length|0].map(x=>x.slice());A.sqT=0;A.act='wait'}
  else A.act=r<.86&&!c.far&&f.ce>=15?'tech':r<.94?'back':'jump'}
 switch(A.act){
  case 'approach':I.mz=1;I.mx=A.strafe*.45;break;case 'dash':I.mz=1;I.dash=1;A.act='approach';break;
  case 'tech':I.tech=1;A.act='wait';break;case 'sp':I.p2=1;A.act='wait';break;case 'sd':I.sd=1;A.act='wait';break;
  case 'back':I.mz=-1;I.mx=A.strafe;break;case 'jump':I.jump=1;I.mz=1;A.act='approach';break;case 'ult':I.ult=1;A.act='wait';break}
 return I}

/* ---------- network ---------- */
let roomNS=null;
const roomP=(async()=>{try{if(window.claude&&typeof window.claude.use==='function')roomNS=await window.claude.use('room')}catch(e){roomNS=null}return roomNS})();
const clean=s=>String(s||'').replace(/[\u0000-\u001f]/g,'').slice(0,14)||'Sorcerer';
function sendNet(){
 if(!net)return;const m=me;
 const P={v:2,role,c:m.ci,n:myName,x:r2(m.p.x),y:r2(m.p.y),z:r2(m.p.z),f:r2(m.yaw),a:m.st,hp:r1(m.hp),ce:Math.round(m.ce),
  dm:m.dom>0?[r1(m.domC.x),r1(m.domC.z),r1(m.dom)]:0,ff:r1(Math.max(0,m.ff)),sd:r1(Math.max(0,m.sd)),h:outHits,pj:projList([m]),
  ko:m.ko?match.rd:0,rm:wantRm};
 if(role==='host'){P.rd=match.rd;P.rn=match.rn;P.ph=match.ph;P.sc=match.sc;P.t=Math.max(0,Math.ceil(match.t));P.w=match.w;P.cw=match.cw||0}
 net.presence(P).catch(()=>{})}
function netRead(dt){
 let o=null;
 try{for(const p of net.peers()){if(p.sameTab)continue;const P=p.presence;if(P&&P.v===2&&P.role===(role==='host'?'guest':'host')){o=p;break}}}catch(e){}
 if(!o){if(opp){lostT+=dt;if(lostT>4){removeOpp();if(match.ph!=='lobby')endScreen('Opponent left','Your friend disconnected from the party.')}}
  else if(role==='guest'){joinT+=dt;if(joinT>9)$('#lmsg').textContent='No one is hosting that code yet. Check the code, or ask your friend to create the party first. Still waiting…'}
  return}
 lostT=0;const P=o.presence,ci=clamp(P.c|0,0,CH.length-1);
 if(!opp||oppPeer!==o.peer||opp.ci!==ci){removeOpp();opp=new Fighter(ci,true);oppPeer=o.peer;oppName=clean(P.n);
  lastHit=Array.isArray(P.h)?P.h.reduce((m,h)=>Math.max(m,Array.isArray(h)?+h[0]||0:0),0):0;lastCw=Array.isArray(P.cw)?+P.cw[0]||0:0;opp.applyNet(P);opp.p.copy(opp.np)}
 if(P!==lastPres){lastPres=P;opp.applyNet(P);oppName=clean(P.n);
  if(Array.isArray(P.h))for(const h of P.h){if(!Array.isArray(h))continue;const id=+h[0]||0;if(id>lastHit){lastHit=id;
   if(match.ph==='fight')me.receive({dmg:clamp(+h[1]||0,0,60),kx:clamp(+h[2]||0,-36,36),kz:clamp(+h[3]||0,-36,36),stun:clamp(+h[4]||0,0,4),vy:clamp(+h[5]||0,-25,15),f:h[6]&127})}}
  syncNetProj(P.pj,'opp');
  if(role==='guest'){const rd=+P.rd||0;if(rd>0&&rd!==match.rd){match.rd=rd;me.reset(1);camYaw=me.yaw;camPitch=-.32;clearProjs();wantRm=0}
   if(['lobby','intro','ready','fight','end','over'].includes(P.ph))match.ph=P.ph;
   if(Array.isArray(P.sc))match.sc=[clamp(P.sc[0]|0,0,9),clamp(P.sc[1]|0,0,9)];
   match.t=clamp(+P.t||0,0,99);match.w=P.w===0||P.w===1?P.w:-1;match.rn=clamp(P.rn|0,0,99)}
  if(role==='guest'&&Array.isArray(P.cw)&&(+P.cw[0]||0)>lastCw){lastCw=+P.cw[0];const w=+P.cw[1]===1?1:0;if(cs&&cs.type==='clash'&&!cs.verdict)cs.verdict=w===1?me:opp;else pendCw={w,at:performance.now()}}
  oppKo=match.rd>0&&+P.ko===match.rd;oppRm=!!P.rm}
}
function removeOpp(){if(opp){opp.dispose();opp=null}oppPeer=null;lastPres=null;oppKo=false;oppRm=false;clearNetProj('opp')}

/* ---------- match flow ---------- */
function startRound(n){match.rd++;match.rn=n;match.ph='ready';match.phT=2.4;match.t=99;match.w=-1;me.reset(0);camYaw=me.yaw;camPitch=-.32;if(!online)opp.reset(1);clearProjs();wantRm=0}
function hostLogic(dt){
 const m=match;m.phT-=dt;
 switch(m.ph){
  case 'lobby':if(opp){m.ph='intro';m.phT=2.4}break;
  case 'intro':if(m.phT<=0)startRound(1);break;
  case 'ready':if(m.phT<=0)m.ph='fight';break;
  case 'fight':{if(!cs)m.t-=dt;const ok=online?oppKo:opp.ko;
   if(me.ko||ok||m.t<=0){let w;if(me.ko&&ok)w=-1;else if(me.ko)w=1;else if(ok)w=0;else{const a=me.hp/me.c.hp,b=opp.hp/opp.c.hp;w=a>b?0:b>a?1:-1}
    if(w>=0)m.sc[w]++;m.w=w;m.ph='end';m.phT=3.2}break}
  case 'end':if(m.phT<=0){if(m.sc[0]>=2||m.sc[1]>=2)m.ph='over';else startRound(m.rn+1)}break;
  case 'over':if(wantRm&&(online?oppRm:true)){m.sc=[0,0];startRound(1)}break;
 }}
function phaseUI(){
 if(match.ph===prevPh)return;const p=match.ph;prevPh=p;
 if(p!=='lobby')$('#lobby').hidden=true;
 if(p!=='over'&&p!=='left')$('#end').hidden=true;
 if(p==='intro'&&opp)banner(online?oppName+' has entered':'Training bout',CH[opp.ci].name,2.2);
 if(p==='ready')banner('Round '+match.rn,'',1.6);
 if(p==='fight'){if(training)banner('Combo practice','The dummy resets after 2 seconds',1.2);else banner('Fight!','',.8);sfx.gong()}
 if(p==='end'){const mi=myIdx(),anyKo=me.ko||(opp&&opp.ko);banner(match.w===-1?'Draw':match.w===mi?'Round won':'Round lost',anyKo?'KO':'Time up',2.6)}
 if(p==='over'){showEnd();exitLock()}
}
function showEnd(){const mi=myIdx(),won=match.sc[mi]>match.sc[1-mi];
 $('#etitle').textContent=won?'Victory':'Defeat';$('#escore').textContent=`Final score ${match.sc[mi]} – ${match.sc[1-mi]}`;
 $('#emsg').textContent=won?'Your technique held. Run it back?':'You were exorcised this time. Run it back?';
 $('#rematch').hidden=false;$('#rematch').textContent='Rematch';$('#rematch').disabled=false;$('#end').hidden=false}
function endScreen(t,msg){exitLock();match.ph='left';prevPh='left';$('#etitle').textContent=t;$('#escore').textContent='';$('#emsg').textContent=msg;$('#rematch').hidden=true;$('#end').hidden=false}
$('#rematch').onclick=()=>{audio();if(cull){if(!cullNet||role==='host')cullStart();return}wantRm=1;if(!usingTouch)reqLock();if(online){$('#rematch').textContent='Waiting for opponent…';$('#rematch').disabled=true}};

/* ---------- UI ---------- */
function banner(t,s,d){const b=$('#banner');b.textContent=t;if(s){const sm=document.createElement('small');sm.textContent=s;b.append(sm)}b.classList.remove('show');void b.offsetWidth;b.classList.add('show');b.style.opacity=1;banT=d||1.5}
const hudEls={};
for(const id of['p1','p2']){const r=$('#'+id);hudEls[id]={r,n:r.querySelector('.n'),i:r.querySelector('.hp i'),b:r.querySelector('.hp b'),ce:r.querySelector('.ce'),s:r.querySelector('.ce s'),pips:r.querySelectorAll('.pips i'),last:''}}
function setBar(id,f,name,wins){const e=hudEls[id];
 if(e.last!==name){e.n.textContent=name;e.last=name}
 if(!f){e.i.style.width=e.b.style.width='0%';e.s.style.width='0%';return}
 e.r.style.setProperty('--c',f.c.css);
 e.i.style.width=(f.hp/f.c.hp*100)+'%';e.b.style.width=(f.trail/f.c.hp*100)+'%';e.s.style.width=f.ce+'%';e.ce.classList.toggle('full',f.ce>=100&&f.dom<=0&&f.ff<=0);
 e.pips.forEach((p,i)=>p.classList.toggle('on',i<wins))}
function abilState(){if(!me)return;const S={tech:me.ce>=15&&me.techCD<=0,p2:me.ce>=me.spCost()&&me.spCD<=0,ult:me.ce>=100&&me.dom<=0&&me.ff<=0,dash:me.dashCD<=0,rct:me.ce>1,sd:me.ce>=30&&me.sd<=0};for(const e of abEls){const a=e.dataset.a;e.classList.toggle('off',a in S&&!S[a])}}
let dt0=0;
function hud(){abilState();const mi=myIdx();setBar('p1',me,myName+' · '+me.c.name.split(' ')[0],match.sc[mi]);setBar('p2',opp,opp?(opp.dummy?'Training dummy':(online?oppName:'CPU')+' · '+opp.c.name.split(' ')[0]):'Waiting…',match.sc[1-mi]);
 comboT-=dt0;const cb=$('#combo'),show=comboN>=2&&comboT>0;if(cb.hidden===show){cb.hidden=!show}if(show){cb.firstChild.textContent=comboN+' hits';cb.lastChild.textContent=Math.round(comboDmg)+' damage'+(comboN>=15?' · CURSED':comboN>=10?' · BRUTAL':comboN>=6?' · GREAT':comboN>=3?' · GOOD':'')}
 const c=training?'∞':String(Math.max(0,Math.ceil(match.t)));const ce=$('#clock');if(ce.textContent!==c)ce.textContent=c}
function renderRoster(){$('#roster').innerHTML=CH.map((c,i)=>`<button class="fc${i===sel?' on':''}" data-i="${i}" style="--c:${c.css}" aria-pressed="${i===sel}"><b>${c.name}</b><small>${c.tech}</small><i class="${c.ult==='final'?'ff':''}">${c.ult==='domain'?'Domain':'Final form'}</i></button>`).join('');
 const c=CH[sel];$('#desc').textContent=`${c.desc} Special: ${SP[sel].n}, ${SP[sel].d}. ${c.ult==='domain'?'Domain':'Final form'}: ${c.ultName}. ${c.ult==='domain'?'Nobody can leave it, every attack inside is a sure hit, and the caster hits 40% harder and slowly heals. ':''}${c.perk} Health ${c.hp}, speed ${c.spd}, power ×${c.pow}.`}
$('#roster').addEventListener('click',e=>{const b=e.target.closest('.fc');if(!b)return;sel=+b.dataset.i;renderRoster();buildPreview();save()});
function save(){try{localStorage.setItem('dd',JSON.stringify({sel,name:$('#name').value}))}catch(e){}}
try{const s=JSON.parse(localStorage.getItem('dd')||'{}');if(s.sel>=0&&s.sel<CH.length)sel=s.sel|0;if(s.name)$('#name').value=String(s.name).slice(0,14)}catch(e){}
if(!$('#name').value)$('#name').value='Sorcerer'+Math.floor(10+Math.random()*90);
$('#name').addEventListener('change',save);
renderRoster();
function buildPreview(){if(preview)preview.dispose();preview=new Fighter(sel,false);preview.reset(0);preview.p.set(0,0,0);preview.ce=100}
buildPreview();setCam(camMode);
function status(t){$('#status').textContent=t}

function startGame(){lobT=0;
 mode='game';myName=clean($('#name').value);save();
 if(preview){preview.dispose();preview=null}
 me=new Fighter(sel,false);me.reset(myIdx());buildVM(me.c);
 match={rd:0,rn:0,ph:'lobby',phT:0,sc:[0,0],t:99,w:-1};prevPh='';outHits=[];hitSeq=0;lastHit=0;wantRm=0;lostT=0;joinT=0;clearProjs();paused=false;
 camYaw=me.yaw;camPitch=-.32;if(!usingTouch)reqLock();
 $('#menu').hidden=true;$('#settings').hidden=true;$('#hud').hidden=false;$('#end').hidden=true;$('#touch').hidden=!usingTouch;$('#abil').hidden=usingTouch;status('');keyHint();
}
function leaveGame(){
 if(net){net.leave().catch(()=>{});net=null}
 exitLock();document.body.classList.remove('play');training=false;if(cull){for(const f of fighters)if(f!==me)f.dispose();fighters=[];cull=false;cullNet=false;if(city)city.visible=false;arenaG.visible=true;scene.fog.far=120;$('#hud').classList.remove('cullm');for(const k in tagEls){tagEls[k].remove();delete tagEls[k]}feed=[];$('#lplayers').hidden=true;$('#lstart').hidden=true;$('#resp').textContent=''}cs=null;lbOff();clashCD=0;comboN=0;comboT=0;for(const p of pops)p.e.remove();pops.length=0;removeOpp();if(me){me.dispose();me=null}clearProjs();online=false;mode='menu';paused=false;vm.visible=false;
 for(const s of['#hud','#end','#lobby','#touch','#settings'])$(s).hidden=true;$('#menu').hidden=false;
 scene.background.copy(BASE);buildPreview();
}
const CODECH='abcdefghjkmnpqrstuvwxyz23456789';
async function goOnline(host,code){
 audio();status('Connecting…');$('#create').disabled=$('#join').disabled=true;
 const ns=await Promise.race([roomP,new Promise(r=>setTimeout(()=>r(null),11000))]);
 $('#create').disabled=$('#join').disabled=false;
 if(!ns){status('Online play isn\'t available in this view. Both players need to be signed in to Claude and have this page shared with them. Practice vs CPU works anywhere.');return}
 try{net=await ns.join('dd-'+code)}catch(e){status('Couldn\'t open that party ('+clean(e&&e.code||'error')+'). Try again in a moment.');return}
 if(!host){status('Finding the party…');const m=await detectMode();if(!m){status('No one is hosting that code yet. Check the code, or ask your friend to create the party first.');try{net.leave()}catch(e){}net=null;return}
  if(m===3){status('');online=true;cullNet=true;role='guest';myId='p'+Math.random().toString(36).slice(2,8);enterCull();showCullLobby(code,false);return}}
 online=true;role=host?'host':'guest';startGame();
 $('#ltitle').textContent=host?'Your party code':'Joining party';$('#pcode').textContent=code.toUpperCase();
 $('#lmsg').textContent=host?'Send this code to your friend. The fight starts as soon as they join.':'Waiting for the host…';
 $('#copy').hidden=!host;$('#copy').textContent='Copy code';$('#lobby').hidden=false;
}
$('#create').onclick=()=>{training=false;let c='';for(let i=0;i<5;i++)c+=CODECH[Math.floor(Math.random()*CODECH.length)];goOnline(true,c)};
$('#join').onclick=()=>{training=false;const c=$('#code').value.trim().toLowerCase();if(!/^[a-z0-9]{5}$/.test(c)){status('Party codes are 5 letters or numbers.');$('#code').focus();return}goOnline(false,c)};
$('#code').addEventListener('keydown',e=>{if(e.key==='Enter')$('#join').click()});
$('#train').onclick=()=>{audio();online=false;role='host';training=true;startGame();opp=new Fighter(-1,false,DUMMY);opp.reset(1);opp.p.set(0,0,4);opp.np.copy(opp.p);opp.setRing(0xe63a2e);opp.aimYaw=Math.PI;match.ph='fight';camYaw=0;camPitch=-.32;me.p.set(0,0,-3);me.yaw=0;opp.home={x:0,z:4}};
$('#cpu').onclick=()=>{audio();online=false;role='host';training=false;startGame();let oc=Math.floor(Math.random()*CH.length);if(oc===sel)oc=(oc+1)%CH.length;opp=new Fighter(oc,true);opp.puppet=false;opp.ai={t:0,act:'approach',strafe:1}};
$('#copy').onclick=()=>{const c=$('#pcode').textContent,b=$('#copy');try{navigator.clipboard.writeText(c).then(()=>b.textContent='Copied',()=>b.textContent='Copy failed, select the code above')}catch(e){b.textContent='Copy failed, select the code above'}};
$('#lcancel').onclick=leaveGame;$('#emenu').onclick=leaveGame;
let hadLock=false,lockFail=false;
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement===gl){hadLock=true;return}if(hadLock&&mode==='game'&&$('#settings').hidden&&$('#end').hidden&&!usingTouch)openSettings(true);hadLock=false});
document.addEventListener('pointerlockerror',()=>{lockFail=true});
addEventListener('touchstart',()=>{if(usingTouch)return;usingTouch=true;exitLock();if(mode==='game'){$('#touch').hidden=false;$('#abil').hidden=true}},{passive:true});
{const tp={};gl.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')tp[e.pointerId]=[e.clientX,e.clientY]});
 gl.addEventListener('pointermove',e=>{const q=tp[e.pointerId];if(!q||mode!=='game')return;camYaw-=(e.clientX-q[0])*.006;camPitch=clamp(camPitch-(e.clientY-q[1])*.006,-1.1,.75);q[0]=e.clientX;q[1]=e.clientY});
 const te=e=>{delete tp[e.pointerId]};gl.addEventListener('pointerup',te);gl.addEventListener('pointercancel',te)}

/* ---------- culling games ---------- */
const CULLB=68,BOTN=['Akane','Botan','Chika','Daichi','Eiji','Fumi','Goro','Hina','Isamu','Jun','Kaede','Rin','Sora','Taiga','Yui','Kenta'];
const GHOST={id:'ghost',p:new THREE.Vector3(9999,0,9999),dom:0,ko:true,sd:0,st:'idle',c:{hp:100,domS:{}},domC:{x:0,z:0},inDomOf(){return false}};
let city=null,blds=[],cgPh='lobby',prevCg='',scores={},names={},feed=[],cullWin=null,koSeq=0,myKo=0,cullOut=[],kfSeq=0,kfList=[],kfSeen=0,hitSeen={},koSeenP={},curT=null,cgHostSeen=0;const tagEls={};
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function facadeTex(R,base){const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,64,128);
 for(let i=0;i<4;i++)for(let j=0;j<8;j++){x.fillStyle=R()<.33?(R()<.5?'#ffd98a':'#ffeec4'):'#171a24';x.fillRect(5+i*15,6+j*15,9,9)}const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;return t}
function cityTex(){const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),S=1024/150,P=v=>(v+75)*S;
 x.fillStyle='#24252d';x.fillRect(0,0,1024,1024);for(let i=0;i<5000;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.04})`;x.fillRect(Math.random()*1024,Math.random()*1024,2,2)}
 for(let gx=-3;gx<=3;gx++)for(let gz=-3;gz<=3;gz++){const cx=P(gx*20),cz=P(gz*20),h=10.5*S;x.fillStyle='#3a3c46';x.fillRect(cx-h,cz-h,h*2,h*2);x.fillStyle='#30323b';x.fillRect(cx-h+5,cz-h+5,h*2-10,h*2-10)}
 x.strokeStyle='rgba(255,210,90,.55)';x.lineWidth=2;x.setLineDash([10,10]);for(let k=-4;k<=3;k++){const v=P(k*20+10);x.beginPath();x.moveTo(v,0);x.lineTo(v,1024);x.stroke();x.beginPath();x.moveTo(0,v);x.lineTo(1024,v);x.stroke()}
 x.setLineDash([]);x.strokeStyle='rgba(230,58,46,.7)';x.lineWidth=5;const c0=P(0);for(const r of[6,8.5])x.strokeRect(c0-r*S,c0-r*S,r*2*S,r*2*S);
 const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function buildCity(){if(city)return;city=new THREE.Group();scene.add(city);const R=rng(1337);
 cube(150,.6,150,new THREE.MeshLambertMaterial({map:cityTex()}),0,-.3,0,city);cube(400,.1,400,mat(0x0e0f16),0,-.62,0,city);
 const facs=['#3a3d48','#45434a','#343a44','#4a4038'].map(b=>new THREE.MeshLambertMaterial({map:facadeTex(R,b)})),roofM=mat(0x2a2c34),crate=mat(0x6b4a2a),glow=mat(0xffc870,1.2),pole=mat(0x3a3a44);blds=[];
 for(let gx=-3;gx<=3;gx++)for(let gz=-3;gz<=3;gz++){const cx=gx*20,cz=gz*20;if((gx===0&&gz===0)||(Math.abs(gx)+Math.abs(gz)===2&&R()<.4))continue;
  const two=R()<.4;for(let k=0;k<(two?2:1);k++){const w=two?2.5+R()*2:3.5+R()*4,dp=3.5+R()*4,hs=[1.6,2.6,3.4,5,8,12,16][Math.floor(R()*7)],ox=two?(k?4.8:-4.8):(R()-.5)*2,oz=(R()-.5)*2,x=cx+ox,z=cz+oz;
   cube(w*2,hs,dp*2,facs[Math.floor(R()*4)],x,hs/2,z,city);cube(w*2+.3,.25,dp*2+.3,roofM,x,hs+.12,z,city);blds.push({x,z,hw:w+.15,hd:dp+.15,h:hs+.25})}
  if(R()<.6){const x=cx+(R()-.5)*12,z=cz+(R()<.5?-9:9);cube(1.6,1.2,1.6,crate,x,.6,z,city);blds.push({x,z,hw:.8,hd:.8,h:1.2})}}
 for(let gx=-3;gx<=2;gx++)for(let gz=-3;gz<=2;gz++){const x=gx*20+10.8,z=gz*20+10.8;cube(.22,5,.22,pole,x,2.5,z,city);cube(.9,.2,.9,pole,x,5.05,z,city);cube(.7,.15,.7,glow,x,4.88,z,city)}
 const bm=new THREE.MeshBasicMaterial({color:0xe63a2e,transparent:true,opacity:.08,side:THREE.DoubleSide,depthWrite:false}),rim=new THREE.MeshBasicMaterial({color:0xe63a2e});const W=CULLB+1.2;
 for(const [x,z,w,d] of[[0,W,2*W,.2],[0,-W,2*W,.2],[W,0,.2,2*W],[-W,0,.2,2*W]]){cube(w,26,d,bm,x,13,z,city);cube(w,.25,d+.1,rim,x,.15,z,city);for(let v=-W;v<=W;v+=8)cube(d>1?.25:.12,26,d>1?.12:.25,new THREE.MeshBasicMaterial({color:0xe63a2e,transparent:true,opacity:.35}),d>1?x:v,13,d>1?v:z,city)}
 city.visible=false}
function groundAt(x,z,y){let g=0;for(const b of blds){if(b.h>g&&b.h<=y+.6&&Math.abs(x-b.x)<b.hw+.25&&Math.abs(z-b.z)<b.hd+.25)g=b.h}return g}
function blockedAt(x,z,y){for(const b of blds)if(y<b.h&&Math.abs(x-b.x)<b.hw&&Math.abs(z-b.z)<b.hd)return true;return false}
function collideB(f){for(const b of blds){const dx=f.p.x-b.x,dz=f.p.z-b.z,ox=b.hw+.4-Math.abs(dx),oz=b.hd+.4-Math.abs(dz);if(ox>0&&oz>0&&f.p.y<b.h-.35){if(ox<oz)f.p.x+=Math.sign(dx||1)*ox;else f.p.z+=Math.sign(dz||1)*oz}}}
function camBlock(px,py,pz,cx,cy,cz){let tmin=1;const dx=cx-px,dy=cy-py,dz=cz-pz;
 for(const b of blds){let t0=0,t1=1,ok=true;for(const [o,d,mn,mx] of[[px,dx,b.x-b.hw,b.x+b.hw],[py,dy,0,b.h],[pz,dz,b.z-b.hd,b.z+b.hd]]){if(Math.abs(d)<1e-6){if(o<mn||o>mx){ok=false;break}}else{let a=(mn-o)/d,c2=(mx-o)/d;if(a>c2){const q=a;a=c2;c2=q}t0=Math.max(t0,a);t1=Math.min(t1,c2);if(t0>t1){ok=false;break}}}if(ok&&t0<tmin)tmin=t0}return tmin}
const byId=id=>fighters.find(f=>f.id===id);
const nm=id=>id===myId?'You':(names[id]||'Someone');
function removeF(f){f.dispose();const i=fighters.indexOf(f);if(i>=0)fighters.splice(i,1);clearNetProj(f.id);if(tagEls[f.id]){tagEls[f.id].remove();delete tagEls[f.id]}}
function makeBot(i,ci){const b=new Fighter(ci,false);b.isBot=true;b.id='b'+i;b.ai={t:0,act:'approach',strafe:1};b.name=botNames[i%botNames.length];names[b.id]=b.name;return b}
function dropIn(f){let x,z,n=0;do{x=(Math.random()*2-1)*(CULLB-6);z=(Math.random()*2-1)*(CULLB-6);n++}while(n<40&&(blockedAt(x,z,.5)||fighters.some(o=>o!==f&&Math.hypot(o.p.x-x,o.p.z-z)<12)));
 f.reset(0);f.p.set(x,34+Math.random()*10,z);f.np.copy(f.p);f.vy=-6;f.ko=false;f.koHandled=false;f.koT=0;f.ce=40;f.lastAtk=null;f.trapK={};f.marks={};f.tgt=null;f.body.rotation.set(0,0,0);f.setSt('air');
 if(f===me){camYaw=Math.atan2(-x,-z);camPitch=-.45}}
function pickAimTarget(m){let best=null,bs=1e9;const sy=Math.sin(camYaw),cy=Math.cos(camYaw);
 for(const f of fighters){if(f===m||f.ko)continue;const dx=f.p.x-m.p.x,dz=f.p.z-m.p.z,d=Math.hypot(dx,dz);if(d>32)continue;const ang=Math.acos(clamp(d<.01?1:(dx*sy+dz*cy)/d,-1,1));if(ang>1.25&&d>3)continue;const sc=ang*14+d+Math.abs(f.p.y-m.p.y)*.5;if(sc<bs){bs=sc;best=f}}return best}
function botTarget(f,dt){f.tgtT=(f.tgtT||0)-dt;const now=performance.now();
 if(f.lastAtk&&now-f.lastAtkAt<2500){const a=byId(f.lastAtk);if(a&&!a.ko&&a!==f){f.tgt=a;return a}}
 if(!f.tgt||f.tgt.ko||!fighters.includes(f.tgt)||f.tgtT<=0){f.tgtT=3+Math.random()*3;let best=null,bs=1e9;
  for(const o of fighters){if(o===f||o.ko)continue;let sc=Math.hypot(o.p.x-f.p.x,o.p.z-f.p.z)+Math.random()*6;
   if(!o.isBot){sc+=12;if(fighters.some(b=>b.isBot&&b!==f&&b.tgt===o))sc+=1000}if(sc<bs){bs=sc;best=o}}f.tgt=best}
 return f.tgt}
function pushFeed(k,v){feed.unshift({t:5,text:k&&k!==v?nm(k)+' knocked out '+nm(v):nm(v)+' went down'});if(feed.length>4)feed.pop()}
function addKO(k,v){if(cgPh!=='play')return;if(k&&k!==v&&scores[k]!=null){scores[k]++;if(k===myId)sfx.gong()}kfList.push([++kfSeq,k||'',v]);if(kfList.length>5)kfList.shift();pushFeed(k,v);if(k&&scores[k]>=10){cgPh='over';cullWin=k}}
function enterCull(){lobT=0;cull=true;training=false;buildCity();city.visible=true;arenaG.visible=false;scene.fog.far=170;
 fighters=[];names={};scores={};feed=[];hitSeen={};koSeenP={};cullOut=[];myKo=0;koSeq=0;kfSeen=0;kfList=[];cgPh='lobby';prevCg='lobby';cullWin=null;
 startGame();me.id=myId;fighters.push(me);names[myId]=myName;scores[myId]=0;me.p.set(0,0,0);me.yaw=0;camYaw=0;$('#hud').classList.add('cullm')}
function showCullLobby(code,host){$('#ltitle').textContent=host?'Culling party code':'Culling party';$('#pcode').textContent=code.toUpperCase();
 $('#lmsg').textContent=host?'Send this code to friends (up to 3). Bots fill the empty slots. Start whenever you are ready.':'Waiting for the host to start the culling games…';
 $('#copy').hidden=!host;$('#copy').textContent='Copy code';$('#lplayers').hidden=false;$('#lstart').hidden=!host;$('#lobby').hidden=false}
let botNames=BOTN.slice();
function cullStart(){for(const f of fighters.slice())if(f.isBot)removeF(f);botNames=BOTN.slice().sort(()=>Math.random()-.5);
 const nb=Math.max(0,8-fighters.length);for(let i=0;i<nb;i++)fighters.push(makeBot(i,Math.floor(Math.random()*CH.length)));
 scores={};for(const f of fighters)scores[f.id]=0;cullWin=null;kfList=[];feed=[];for(const f of fighters)if(!f.puppet)dropIn(f);clearProjs();
 cgPh='play';$('#lobby').hidden=true;$('#end').hidden=true;if(!usingTouch)reqLock()}
function applyHits(src,list){if(!Array.isArray(list))return;for(const h of list){if(!Array.isArray(h))continue;const sq=+h[0]||0;if(sq<=(hitSeen[src]||0))continue;hitSeen[src]=sq;const tg=byId(String(h[2]));
 if(tg&&!tg.puppet&&cgPh!=='over')tg.receive({dmg:clamp(+h[3]||0,0,80),kx:clamp(+h[4]||0,-75,75),kz:clamp(+h[5]||0,-75,75),stun:clamp(+h[6]||0,0,4),vy:clamp(+h[7]||0,-25,15),f:h[8]&127},String(h[1]||'').slice(0,12))}}
const maxSeq=l=>Array.isArray(l)?l.reduce((m,h)=>Math.max(m,Array.isArray(h)?+h[0]||0:0),0):0;
function applyHostState(P){const ph=['lobby','play','over'].includes(P.ph)?P.ph:cgPh;cgPh=ph;
 if(P.sc&&typeof P.sc==='object'){const n={};for(const k in P.sc)if(/^[a-z0-9]{1,12}$/i.test(k))n[k]=clamp(+P.sc[k]|0,0,99);scores=n}
 cullWin=P.win?String(P.win).slice(0,12):null;
 if(P.bn&&typeof P.bn==='object')for(const k in P.bn)if(/^b\d+$/.test(k))names[k]=clean(P.bn[k]);
 if(Array.isArray(P.kf))for(const e of P.kf){if(!Array.isArray(e))continue;const sq=+e[0]||0;if(sq>kfSeen){kfSeen=sq;pushFeed(String(e[1]||'').slice(0,12),String(e[2]||'').slice(0,12))}}
 const ids=new Set();if(Array.isArray(P.bots))for(const q of P.bots.slice(0,10)){if(!Array.isArray(q))continue;const id=String(q[0]);if(!/^b\d+$/.test(id))continue;ids.add(id);const ci=clamp(q[1]|0,0,CH.length-1);let f=byId(id);
  if(!f||f.ci!==ci){if(f)removeF(f);f=new Fighter(ci,true);f.id=id;f.isBot=true;fighters.push(f);f.applyNet({x:q[2],y:q[3],z:q[4]});f.p.copy(f.np)}
  if(q!==f.lastQ){f.lastQ=q;f.applyNet({x:q[2],y:q[3],z:q[4],f:q[5],a:q[6],hp:q[7],ce:q[8],dm:+q[11]>0?[q[9],q[10],q[11]]:0,ff:q[12],sd:q[13]})}}
 for(const f of fighters.slice())if(f.isBot&&!ids.has(f.id))removeF(f)}
function cullNetRead(dt){let ps=[];try{ps=net.peers()}catch(e){}const seen=new Set();let host=null;
 for(const pe of ps){if(pe.sameTab)continue;const P=pe.presence;if(!P||P.v!==3)continue;const pid=String(P.id||'');if(!/^p[a-z0-9]{1,10}$/.test(pid))continue;seen.add(pid);if(P.role==='host')host=P;
  const ci=clamp(P.c|0,0,CH.length-1);let f=byId(pid);
  if(!f||f.ci!==ci){if(f)removeF(f);f=new Fighter(ci,true);f.id=pid;f.isBot=false;fighters.push(f);hitSeen[pid]=maxSeq(P.h);koSeenP[pid]=Array.isArray(P.ko)?+P.ko[0]||0:0;f.applyNet(P);f.p.copy(f.np);if(role==='host'&&scores[pid]==null)scores[pid]=0}
  names[pid]=clean(P.n);f.lastSeen=0;
  if(P!==f.lastPres){f.lastPres=P;f.applyNet(P);applyHits(pid,P.h);syncNetProj(P.pj,pid);
   if(role==='host'&&Array.isArray(P.ko)&&(+P.ko[0]||0)>koSeenP[pid]){koSeenP[pid]=+P.ko[0];addKO(String(P.ko[1]||'').slice(0,12),pid)}}}
 if(role==='guest'){if(host){cgHostSeen=0;applyHostState(host)}else if(cgPh!=='left'){cgHostSeen+=dt;if(cgHostSeen>5){cgPh='left';endScreen('Host left','The party host left the culling games.')}}}
 for(const f of fighters.slice()){if(f===me||f.isBot)continue;if(!seen.has(f.id)){f.lastSeen=(f.lastSeen||0)+dt;if(f.lastSeen>4){removeF(f);if(role==='host')delete scores[f.id]}}}}
function stOf(f){return{x:r2(f.p.x),y:r2(f.p.y),z:r2(f.p.z),f:r2(f.yaw),a:f.st,hp:r1(f.hp),ce:Math.round(f.ce),dm:f.dom>0?[r1(f.domC.x),r1(f.domC.z),r1(f.dom)]:0,ff:r1(Math.max(0,f.ff)),sd:r1(Math.max(0,f.sd))}}
function cullSend(){if(!net)return;const P={v:3,cm:1,role,id:myId,c:me.ci,n:myName,...stOf(me),h:cullOut,pj:projList(role==='host'?fighters.filter(f=>!f.puppet):[me]),ko:myKo||0};
 if(role==='host'){P.ph=cgPh;P.sc=scores;P.win=cullWin||0;P.kf=kfList;const bn={};P.bots=fighters.filter(f=>f.isBot).map(b=>{bn[b.id]=b.name;const q=stOf(b);return[b.id,b.ci,q.x,q.y,q.z,q.f,q.a,q.hp,q.ce,b.dom>0?r1(b.domC.x):0,b.dom>0?r1(b.domC.z):0,b.dom>0?r1(b.dom):0,q.ff,q.sd]});P.bn=bn}
 net.presence(P).catch(()=>{})}
async function detectMode(){for(let i=0;i<50;i++){try{for(const p of net.peers()){if(p.sameTab)continue;const P=p.presence;if(P&&P.role==='host'&&(P.v===2||P.v===3))return P.v}}catch(e){}await new Promise(r=>setTimeout(r,200))}return 0}
function cgPhaseUI(){if(cgPh===prevCg)return;const was=prevCg;prevCg=cgPh;
 if(cgPh==='play'){$('#lobby').hidden=true;$('#end').hidden=true;if(role==='guest'&&cullNet){dropIn(me);clearProjs();if(!usingTouch)reqLock()}banner('The culling games begin','First to 10 points wins',1.8)}
 if(cgPh==='over'){const w=cullWin;$('#etitle').textContent=w===myId?'Victory':'Game over';$('#escore').textContent=(w?nm(w)+(w===myId?' win':' wins')+' the culling games':'');
  $('#emsg').textContent=Object.keys(scores).sort((a,b)=>scores[b]-scores[a]).slice(0,8).map(k=>nm(k)+' '+scores[k]).join(' · ');
  const can=!cullNet||role==='host';$('#rematch').hidden=!can;$('#rematch').disabled=false;$('#rematch').textContent='Play again';$('#end').hidden=false;exitLock()}}
function tagsUpd(){const seen=new Set();for(const f of fighters){if(f===me||f.ko)continue;tmpV.set(f.p.x,f.p.y+2.55*f.body.scale.x,f.p.z);if(tmpV.distanceTo(cam.position)>55)continue;tmpV.project(cam);if(tmpV.z>1||Math.abs(tmpV.x)>1.05||Math.abs(tmpV.y)>1.05)continue;seen.add(f.id);
  let e=tagEls[f.id];if(!e){e=document.createElement('div');e.className='ntag';e.innerHTML='<span></span><i><b></b></i>';$('#tags').append(e);tagEls[f.id]=e}
  const t=(names[f.id]||'?')+(f.isBot?'':' · player');if(e.firstChild.textContent!==t)e.firstChild.textContent=t;e.style.setProperty('--c',f.c.css);e.lastChild.firstChild.style.width=(f.hp/f.c.hp*100)+'%';e.classList.toggle('tg',f===curT);
  e.style.transform=`translate(${(tmpV.x*.5+.5)*innerWidth}px,${(-tmpV.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`}
 for(const k in tagEls)if(!seen.has(k)){tagEls[k].remove();delete tagEls[k]}}
let lobT=0;
function hudCull(dt){if(cullNet&&role==='host'&&cgPh==='lobby'){lobT+=dt;if(lobT>15&&lobT-dt<=15&&fighters.filter(f=>!f.isBot).length<2)$('#lmsg').textContent="No one has joined yet. Your friend must open this page while signed in to Claude, and you need to invite them by email from the page's Share menu: people who open a public link can't join parties. Then they type the code into Join."}abilState();setBar('p1',me,myName+' · '+me.c.name.split(' ')[0],0);
 comboT-=dt;const cb=$('#combo'),show=comboN>=2&&comboT>0;if(cb.hidden===show)cb.hidden=!show;if(show){cb.firstChild.textContent=comboN+' hits';cb.lastChild.textContent=Math.round(comboDmg)+' damage'+(comboN>=15?' · CURSED':comboN>=10?' · BRUTAL':comboN>=6?' · GREAT':comboN>=3?' · GOOD':'')}
 const rows=Object.keys(scores).sort((a,b)=>scores[b]-scores[a]).slice(0,8).map(k=>`<div class="${k===myId?'me':''}"><span>${nm(k).replace(/[<>&"']/g,'')}</span><b>${scores[k]|0}</b></div>`).join('');const br=$('#brows');if(br.dataset.h!==rows){br.dataset.h=rows;br.innerHTML=rows}
 for(const f of feed)f.t-=dt;while(feed.length&&feed[feed.length-1].t<=0)feed.pop();const ft=feed.map(f=>f.text).join('\n');const fe=$('#feed');if(fe.dataset.t!==ft){fe.dataset.t=ft;fe.textContent='';for(const f of feed){const d=document.createElement('div');d.textContent=f.text;fe.append(d)}}
 const rs=me.ko&&cgPh==='play'?'Respawning in '+Math.max(1,Math.ceil(3.5-(me.koT||0))):cgPh==='lobby'&&$('#lobby').hidden?'Waiting for the host…':'';const re=$('#resp');if(re.textContent!==rs)re.textContent=rs;
 if(cgPh==='lobby'&&!$('#lobby').hidden){const hs=fighters.filter(f=>!f.isBot);const txt=hs.map(f=>(f===me?'You':names[f.id]||'?')+' · '+f.c.name.split(' ')[0]).join('\n')+'\n+ '+Math.max(0,8-hs.length)+' bots';const lp=$('#lplayers');if(lp.textContent!==txt)lp.textContent=txt}
 tagsUpd();updPops(dt)}
function stepCull(dt){
 if(cullNet)cullNetRead(dt);
 const live=cgPh==='play',ts=slowT>0?.3:1,sdt=(hitstop>0?dt*.12:dt)*ts;hitstop-=dt;slowT-=dt;
 me.aimYaw=camYaw;curT=pickAimTarget(me);
 const canAct=!me.ko&&cgPh!=='over'&&$('#lobby').hidden;
 const I=canAct?(!cs?readInput():cs.f!==me&&cs.type==='dom'?{mx:0,mz:0,block:false,ult:readInput().ult}:(clearPress(),BLANK)):(clearPress(),BLANK);
 if(!paused||cullNet){
  me.update(sdt,I,curT||GHOST,live);
  for(const f of fighters){if(f===me)continue;if(f.puppet){f.puppetStep(dt);continue}
   const T=live?botTarget(f,dt):null;
   if(T&&!f.ko){const ty=Math.atan2(T.p.x-f.p.x,T.p.z-f.p.z);if(f.aimYaw==null)f.aimYaw=ty;let dy=ty-f.aimYaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));f.aimYaw+=clamp(dy,-5*dt,5*dt)}
   f.update(sdt,live&&!f.ko&&T&&!cs?aiInput(f,T,sdt):BLANK,T||GHOST,live)}
  for(const a of fighters){if(a.puppet||a.ko)continue;for(const b of fighters){if(a===b||b.ko)continue;const dx=a.p.x-b.p.x,dz=a.p.z-b.p.z,d=Math.hypot(dx,dz);if(d<1.1&&d>1e-4&&Math.abs(a.p.y-b.p.y)<1.8){const pu=(1.1-d)*(b.puppet?1:.5);a.p.x+=dx/d*pu;a.p.z+=dz/d*pu}}}
  updProjs(sdt);
  for(const f of fighters){if(f.puppet)continue;if(f.ko){f.koT=(f.koT||0)+dt;if(!f.koHandled){f.koHandled=true;const k=f.lastAtk&&performance.now()-f.lastAtkAt<8000?f.lastAtk:'';if(!cullNet||role==='host')addKO(k,f.id);else{koSeq++;myKo=[koSeq,k]}}if(f.koT>3.5&&cgPh==='play')dropIn(f)}}
 }else clearPress();
 for(const f of fighters)f.pose(dt);
 for(const f of fighters)if(f!==me)f.setRing(f===curT?0xe63a2e:f.isBot?0x55556a:0x58c4ff);
 if(cullNet)cullSend();
 updCS(dt);cgPhaseUI();
 const fp=camMode==='fp'&&!me.ko;me.g.visible=!fp;vm.visible=fp;
 const cp=Math.cos(camPitch),dX=Math.sin(camYaw)*cp,dY=Math.sin(camPitch),dZ=Math.cos(camYaw)*cp;
 if(me.ko){camT.set(me.p.x+7,me.p.y+9,me.p.z+7);cam.position.lerp(camT,1-Math.exp(-3*dt));look.set(me.p.x,me.p.y,me.p.z)}
 else if(fp){const s=me.body.scale.x;cam.position.set(me.p.x+Math.sin(me.yaw)*.18,me.p.y+1.62*s,me.p.z+Math.cos(me.yaw)*.18);look.set(cam.position.x+dX,cam.position.y+dY,cam.position.z+dZ);animVM(dt)}
 else{const px=me.p.x,py=me.p.y+2.4,pz=me.p.z,rx=-Math.cos(camYaw),rz=Math.sin(camYaw);let cx=px-dX*7.5+rx*1.6,cy=Math.max(.6,py-dY*7.5),cz=pz-dZ*7.5+rz*1.6;const t=camBlock(px,py,pz,cx,cy,cz);
  if(t<1){const k=Math.max(.1,t-.06);cam.position.set(px+(cx-px)*k,py+(cy-py)*k,pz+(cz-pz)*k)}else{camT.set(cx,cy,cz);cam.position.lerp(camT,1-Math.exp(-20*dt))}look.set(cam.position.x+dX,cam.position.y+dY,cam.position.z+dZ)}
 if(cs&&csCam()){}
 else if(cs&&cs.type!=='clash'){const f=cs.f,k=cs.t/cs.dur,sc=f.body.scale.x;
  if(k<.5){const a=f.yaw+(k-.25)*1.3;cam.position.set(f.p.x+Math.sin(a)*1.7*sc,f.p.y+1.75*sc,f.p.z+Math.cos(a)*1.7*sc);look.set(f.p.x,f.p.y+1.62*sc,f.p.z)}
  else{const q=(k-.5)/.5,e=1-Math.pow(1-q,3),a=f.yaw+.7+q*.9,D=cs.type==='dom'?3+e*29:3+e*4,H=cs.type==='dom'?1.6+e*13:.5+e*.6;cam.position.set(f.p.x+Math.sin(a)*D,f.p.y+H,f.p.z+Math.cos(a)*D);look.set(f.p.x,f.p.y+(cs.type==='dom'?1.6+e*2.5:2.1),f.p.z)}
  me.g.visible=true;vm.visible=false}
 camInDomain();
 if(shake>0&&!RM){const s=fp?shake*.3:shake;cam.position.x+=(Math.random()-.5)*s;cam.position.y+=(Math.random()-.5)*s}
 shake=Math.max(0,shake-dt*1.8);cam.lookAt(look);
 const ui=$('#settings').hidden&&$('#end').hidden&&$('#lobby').hidden;$('#cross').hidden=!!cs||me.ko;
 $('#lockMsg').hidden=!(ui&&!usingTouch&&!lockFail&&document.pointerLockElement!==gl);document.body.classList.toggle('play',ui&&!usingTouch);
 hudCull(dt)}
$('#cgSolo').onclick=()=>{audio();online=false;cullNet=false;role='host';myId='me';enterCull();cullStart()};
$('#cgParty').onclick=async()=>{audio();status('Connecting…');const ns=await Promise.race([roomP,new Promise(r=>setTimeout(()=>r(null),11000))]);
 if(!ns){status('Online play isn\'t available in this view. Everyone needs to be signed in to Claude and have this page shared with them. Solo vs bots works anywhere.');return}
 let c='';for(let i=0;i<5;i++)c+=CODECH[Math.floor(Math.random()*CODECH.length)];
 try{net=await ns.join('dd-'+c)}catch(e){status('Couldn\'t open a party ('+clean(e&&e.code||'error')+'). Try again in a moment.');return}
 status('');online=true;cullNet=true;role='host';myId='p'+Math.random().toString(36).slice(2,8);enterCull();showCullLobby(c,true)};
$('#lstart').onclick=()=>{audio();cullStart()};

/* ---------- loop ---------- */
let last=performance.now();
function sceneTint(dt){const d=(cull?fighters.filter(f=>f.dom>0&&(f===me||(me&&me.inDomOf(f)))):[me,opp,preview]).find(f=>f&&f.dom>0);tc.copy(BASE);if(d)tc.setHex(d.c.col).multiplyScalar(.2);
 scene.background.lerp(tc,1-Math.exp(-3*dt));scene.fog.color.copy(scene.background);
 hemi.intensity=.75+(d&&d.ci===0&&Math.random()<.05?1.6:0)}
function step(dt){
 if(online)netRead(dt);
 if(online&&role==='host'&&!opp&&match.ph==='lobby'){lobT+=dt;if(lobT>15&&lobT-dt<=15)$('#lmsg').textContent="No one has joined yet. Your friend must open this page while signed in to Claude, and you need to invite them by email from the page's Share menu: people who open a public link can't join parties. Then they type the code into Join."}
 me.aimYaw=opp?camYaw:null;ambient();
 if(opp&&!online&&!opp.ko&&!training){const ty=Math.atan2(me.p.x-opp.p.x,me.p.z-opp.p.z);if(opp.aimYaw==null)opp.aimYaw=ty;let dy=ty-opp.aimYaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));opp.aimYaw+=clamp(dy,-5*dt,5*dt)}
 if(!paused){
  const live=match.ph==='fight',ts=slowT>0?.3:1,sdt=(hitstop>0?dt*.12:dt)*ts;hitstop-=dt;slowT-=dt;
  const I=live&&!me.ko?(!cs?readInput():cs.type==='dom'&&cs.f!==me?{mx:0,mz:0,block:false,ult:readInput().ult}:(clearPress(),BLANK)):(clearPress(),BLANK);
  if(opp){
   me.update(sdt,I,opp,live);
   if(online)opp.puppetStep(dt);else{let AI=BLANK;if(live&&!opp.ko&&!training){if(!cs)AI=aiInput(opp,me,sdt);else if(cs.type==='dom'&&cs.f===me&&!cs.aiTry){cs.aiTry=1;if(opp.ce>=100&&opp.c.ult==='domain'&&Math.random()<.65)AI={mx:0,mz:0,block:false,ult:1}}}opp.update(sdt,AI,me,live)}
   const dx=me.p.x-opp.p.x,dz=me.p.z-opp.p.z,d=Math.hypot(dx,dz);
   if(d<1.1&&d>1e-4&&!me.ko&&!opp.ko){const push=1.1-d;if(online){me.p.x+=dx/d*push;me.p.z+=dz/d*push}else{me.p.x+=dx/d*push/2;me.p.z+=dz/d*push/2;opp.p.x-=dx/d*push/2;opp.p.z-=dz/d*push/2}}
   updProjs(sdt);
   clashCD-=dt;if((!cs||cs.type!=='clash')&&clashCD<=0&&me.c.ult==='domain'&&opp.c.ult==='domain'&&(me.st==='dom'||me.dom>0)&&(opp.st==='dom'||opp.dom>0)&&!me.ko&&!opp.ko)startClash();
  }
  if(role==='host'&&!training)hostLogic(dt);
  if(training&&opp){if(performance.now()-opp.lastHitAt>2000){opp.hp=opp.c.hp;if(opp.p.y<=0&&opp.stun<=0){opp.p.x+=(opp.home.x-opp.p.x)*Math.min(1,dt*3);opp.p.z+=(opp.home.z-opp.p.z)*Math.min(1,dt*3)}}}
 }else clearPress();
 if(opp)opp.pose(dt);
 me.pose(dt);
 phaseUI();
 if(online)sendNet();
 const fp=camMode==='fp'&&opp&&!me.ko,sl=!!opp;
 me.g.visible=!fp;vm.visible=fp;$('#cross').hidden=!sl;const ui=$('#settings').hidden&&$('#end').hidden&&$('#lobby').hidden;
 $('#lockMsg').hidden=!(sl&&ui&&!usingTouch&&!lockFail&&document.pointerLockElement!==gl);document.body.classList.toggle('play',ui&&!usingTouch);
 const cp=Math.cos(camPitch),dX=Math.sin(camYaw)*cp,dY=Math.sin(camPitch),dZ=Math.cos(camYaw)*cp;
 if(fp){const s=me.body.scale.x;cam.position.set(me.p.x+Math.sin(me.yaw)*.18,me.p.y+1.62*s,me.p.z+Math.cos(me.yaw)*.18);if(sl)look.set(cam.position.x+dX,cam.position.y+dY,cam.position.z+dZ);else look.set(opp.p.x,opp.p.y+1.3,opp.p.z);animVM(dt)}
 else if(sl){const px=me.p.x,py=me.p.y+2.4,pz=me.p.z,rx=-Math.cos(camYaw),rz=Math.sin(camYaw);
  camT.set(px-dX*7.5+rx*1.6,Math.max(.6,py-dY*7.5),pz-dZ*7.5+rz*1.6);cam.position.lerp(camT,1-Math.exp(-20*dt));look.set(cam.position.x+dX,cam.position.y+dY,cam.position.z+dZ)}
 else if(opp){const a=me.p,b=opp.p,dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||1,ux=dx/d,uz=dz/d,back=7.6+Math.max(0,d-5)*.4;
  camT.set(a.x+ux*back+uz*2,4.8+Math.max(0,d-8)*.15+a.y*.5,a.z+uz*back-ux*2);
  cam.position.lerp(camT,1-Math.exp(-6*dt));look.set(a.x*.45+b.x*.55,1.3+(a.y+b.y)*.3,a.z*.45+b.z*.55)}
 else{const th=performance.now()/4000;cam.position.set(me.p.x+Math.sin(th)*7,3,me.p.z+Math.cos(th)*7);look.set(me.p.x,1.2,me.p.z)}
 updCS(dt);
 if(cs&&csCam()){}
 else if(cs){if(cs.type==='clash'){const mx=(cs.ca.x+cs.cb.x)/2,mz=(cs.ca.z+cs.cb.z)/2,dx=cs.cb.x-cs.ca.x,dz=cs.cb.z-cs.ca.z,dl=Math.hypot(dx,dz)||1,px=-dz/dl,pz=dx/dl,ang=-.35+cs.t*.18,D=dl*.8+19;
   cam.position.set(mx+(px*Math.cos(ang)+dx/dl*Math.sin(ang))*D,6+cs.t*.9,mz+(pz*Math.cos(ang)+dz/dl*Math.sin(ang))*D);look.set(mx,3.5,mz)}
  else{const f=cs.f,k=cs.t/cs.dur,sc=f.body.scale.x;
   if(k<.5){const a=f.yaw+(k-.25)*1.3;cam.position.set(f.p.x+Math.sin(a)*1.7*sc,f.p.y+1.75*sc,f.p.z+Math.cos(a)*1.7*sc);look.set(f.p.x,f.p.y+1.62*sc,f.p.z)}
   else{const q=(k-.5)/.5,e=1-Math.pow(1-q,3),a=f.yaw+.7+q*.9,D=cs.type==='dom'?3+e*29:3+e*4,H=cs.type==='dom'?1.6+e*13:.5+e*.6;cam.position.set(f.p.x+Math.sin(a)*D,f.p.y+H,f.p.z+Math.cos(a)*D);look.set(f.p.x,f.p.y+(cs.type==='dom'?1.6+e*2.5:2.1),f.p.z)}}
  me.g.visible=true;vm.visible=false;$('#cross').hidden=true}
 camInDomain();
 if(shake>0&&!RM){const s=fp?shake*.3:shake;cam.position.x+=(Math.random()-.5)*s;cam.position.y+=(Math.random()-.5)*s}
 shake=Math.max(0,shake-dt*1.8);
 cam.lookAt(look);
 dt0=dt;hud();updPops(dt);
}
function frame(now){
 requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
 try{
  if(mode==='menu'&&preview){const th=now/1000*.22,W=innerWidth>760;cam.position.set(Math.sin(th)*5.5,2.2,Math.cos(th)*5.5);
   const rx=Math.cos(th),rz=-Math.sin(th);look.set(W?-rx*1.7:0,W?1.15:.5,W?-rz*1.7:0);cam.lookAt(look);preview.yaw=th;preview.pose(dt);
   ambient()}
  else if(mode==='game'&&me)(cull?stepCull:step)(dt);
 }catch(err){console.error(err)}
 if(banT>0){banT-=Math.max(dt,.016);if(banT<=0){const b=$('#banner');b.classList.remove('show');b.style.opacity=0}}
 {const tf=(camMode==='fp'&&mode==='game'?baseFov+12:baseFov)-fovK;if(Math.abs(cam.fov-tf)>.01){cam.fov+=(tf-cam.fov)*Math.min(1,dt*18);cam.updateProjectionMatrix()}fovK=Math.max(0,fovK-dt*22)}
 updParts(dt);updStreaks(dt);updFlashes(dt);updShocks(dt);updShards(dt);updGhosts(dt);updBlocks(dt);drawSpeed(dt);sceneTint(dt);renderer.render(scene,cam);
}
requestAnimationFrame(frame);
}
