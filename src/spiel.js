import * as T from 'three';
import {PI,TAU,sin,cos,abs,min,max,sqrt,pow,floor,round,exp,atan2,hypot,clamp,mix,smooth,damp,wrap,vec,scene,camera,renderer,state,random,run,guide,finish,stats,$,setText,axes,held,flash,impact,moment,view,sound,ambience,load,store,meter,mmss} from './engine.js';
import {photo,group,mesh,mat,loft,unlit,instances,grid,paint,clouds,world,motes,glow,shade,box,rod,disc,label,bake,orb,torus,tube,noiseMap} from './art.js';
import {person} from './people.js';
import {grainMap,sandstone} from './rock.js';
import sandBild from './bilder/sand.webp';
import felsBild from './bilder/fels.webp';
const [sandFoto,cliff]=await Promise.all([photo(sandBild),photo(felsBild)]);

const r=random(563),length=770,duration=42;
const gates=[[115,3],[251,0,true],[374,-12],[489,10],[576,0,true],[698,-2]];
let x,d,v,speed,yaw,dive,under,breach,grip,loose,lastArch,clock,failed,thump,cool,hold,day,lean,blocked;
const rings=[],giant=[],tail=[],airDust=[],torches=[],guides=[];
let mount,avatar,cape,sand,terrain,underworld,lantern,star,light,gateFog;
const grit=motes(scene,2400,0xf3b568,.14,{opacity:.95}),dust=motes(scene,950,0xffbd66,4.45,{opacity:.23});
const flakes=motes(scene,430,0xffd675,.19,{opacity:.78});
const spray=motes(scene,490,0xffbd76,9,{opacity:.44});
const seed=Float32Array.from({length:6*2400},()=>r());
const worn=grainMap(84,false);
function worm(){
  const raw=paint(512,256,(c,w,h)=>{
    c.drawImage(worn.image,0,0,w,h);
    const dice=random(863);
    for(let i=0;i<34;i++){
      let x=dice(0,w),y=dice(0,h);c.lineWidth=dice(1,4);c.strokeStyle=i%3?'#392a27a2':'#ffdfb397';
      c.beginPath();c.moveTo(x,y);
      const dir=dice(-4,4);
      for(let j=0;j<10;j++){x+=dir+dice(-1,1);y+=dice(4,9);c.lineTo(x,y)}c.stroke();
    }
  });
  const shell=mat(0x94786a,{map:raw,bumpMap:raw,bumpScale:.32,roughness:.43,metalness:.24,emissiveMap:raw,emissive:0x6a4539,emissiveIntensity:.49});
  const edge=mat(0xc59365,{roughness:.5}),horn=mat(0x2d2330),gap=mat(0x291e25);
  const unit=new T.Group();
  loft(unit,shell,[[-1.85,3.14],[-1.65,3.47],[-1.28,3.64],[-.93,3.72],[-.6,3.75],[.38,3.69],[.84,3.53],[1.22,3.29],[1.62,3.03]],34);
  loft(unit,edge,[[-1.21,3.641],[-1,3.771],[-.89,3.763],[-.65,3.744]],34);
  loft(unit,gap,[[.85,3.553],[.94,3.587],[1.11,3.525],[1.35,3.26]],34);
  for(let i=0;i<15;i++){
    const a=TAU*(i+.5)/15;
    const plate=group(unit,3.58*sin(a),-.52,3.58*cos(a));plate.rotation.y=a;
    const fin=loft(plate,horn,[[-.89,0,0,0,.49],[-.51,.21,.08,0,.31],[-.16,.27,.15,0,.21],[.31,.25,.13,0,.098],[1.02,0,0,0,-.076]],7);
    fin.scale.z=1.15;
  }
  bake(unit);
  for(let i=0;i<33;i++){
    const g=group();rings.push(g);
    const o=unit.clone();o.rotation.set(-PI/2,(i%3)*.06,0);g.add(o);
    if(i%3!==0&&i<12){
      const scratch=mat(0xb8834c);
      const side=i%2?1:-1;
      for(let j=0;j<3;j++){
        const points=[];
        for(let l=0;l<=6;l++){
          const a=side*(.22+l*.043+j*.037+.014*sin(l*3+i*8));
          const f=-.31+l*.155+.067*sin(5*l+j+i);
          points.push(vec(3.757*sin(a),3.755*cos(a),f));
        }
        tube(g,scratch,points,.018,4,8);
      }
    }
    if(i===0){
      const snout=group(g);snout.rotation.x=-PI/2;
      loft(snout,shell,[[1.04,3.46],[1.61,3.34],[2.5,2.84],[3.6,1.67],[3.84,.3],[3.86,0]],28);
      for(const s of [-1,1]){
        const antenna=loft(snout,edge,[[0,.54],[.73,.45],[1.34,.27],[2.1,0]],8,s*2.35,1.29,1.96);
        antenna.rotation.x=.71;antenna.rotation.z=-s*.19;
      }
    }
  }
  for(let i=0;i<25;i++){
    const o=unit.clone();scene.add(o);giant.push(o);
    if(i===0){
      loft(o,shell,[[.68,3.55],[2.28,3.81],[3.79,3.37],[4.67,2.1],[4.91,.54],[4.94,0]],28);
      for(let k=0;k<11;k++){
        const a=k*TAU/11;
        const crown=group(o,3.21*sin(a),1.74,3.21*cos(a));crown.rotation.y=a;
        const spine=loft(crown,edge,[[0,.612,.26],[1.3,.57,.53,0,.49],[2.41,.4,.32,0,.74],[3.7,0,0,0,.39]],9);
        spine.rotation.z=.16;
        orb(crown,unlit(0xffbe53),.14,.42,.13,0,1.35,1.01,8);
      }
    }
  }
  mount=group(rings[3],0,3.74,0);mount.rotation.y=PI;
  const leather=mat(0x642e1f),brass=mat(0xd99344);
  for(const s of [-1,1]){
    torus(rings[3],leather,3.77,.093,0,0,s*.69,40);
    rod(mount,brass,vec(.52*s,.09,.38),vec(.52*s,.77,.53),.046);
    box(mount,leather,.21,.15,1.3,s*.36,.046,0);
    tube(mount,leather,[vec(s*.5,.69,.52),vec(s*1.6,.15,2.52),vec(s*2.68,-1,6.17),vec(s*2.4,-1.7,8.3)],.052);
  }
  avatar=person(mount,{shirt:0xcd4c2b,pants:0x43313c,skin:0x99512e,gloves:0x271c23,helmet:0xf9cf82,sleeve:true});
  cape=mesh(mount,grid(6,22,()=>[0,0,0]),mat(0xed4424,{side:T.DoubleSide,emissive:0x9b2516,emissiveIntensity:.71}));
  cape.frustumCulled=false;
  torus(avatar.head,leather,.119,.024,0,.159,0).rotation.x=PI/2;
}
function altitude(x,d){
  const edge=smooth(24,128,abs(x));
  return .52*sin(d*.073+x*.054)+.29*sin(x*.13-d*.117)+.17*cos(.28*x+.12*d)+edge*(8+9*sin(d*.054+x*.091)+4*cos(d*.094-x*.073));
}
function desert(){
  const g=grid(104,254,(u,v)=>{
    const x=(u-.5)*410,d=v*1100-122;
    return [x,altitude(x,d),-d];
  });
  const waves=grainMap(21),floorTex=paint(1024,1024,(c,w,h)=>{
    for(let i=0;i<4;i++)c.drawImage(sandFoto.image,i%2*w/2,floor(i/2)*h/2,w/2,h/2);
    c.globalCompositeOperation='soft-light';c.drawImage(waves.image,0,0,w,h);
  });
  floorTex.repeat.set(28,66);
  const m=mat(new T.Color(2.1,1.25,.72),{map:floorTex,bumpMap:floorTex,bumpScale:.093,roughness:.86});
  const tunnelCenter=new T.Vector3(),sink={value:0};
  m.onBeforeCompile=shader=>{
    shader.uniforms.lead={value:tunnelCenter};shader.uniforms.sink=sink;
    shader.vertexShader='uniform vec3 lead;uniform float sink;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      vec3 transformed=position;
      float trench=smoothstep(-18.,13.,position.z-lead.z);
      float bank=1.-smoothstep(5.,15.,abs(position.x-lead.x));
      transformed.y-=bank*(sink*16.+trench*3.2);
    `);
  };
  sand={tunnelCenter,sink};terrain=mesh(scene,g,m,0,0,0,false);
  const cave=grid(22,38,(u,v)=>{
    const a=u*TAU,k=9.72+.29*sin(7*a+v*47)+.25*sin(11*a-v*21);
    return [k*sin(a),k*cos(a),68*v-39];
  });
  const tunnelMap=worn.clone();tunnelMap.repeat.set(3,3);
  const um=mat(0x81545b,{map:tunnelMap,bumpMap:tunnelMap,bumpScale:.18,side:T.DoubleSide,transparent:true});
  underworld=mesh(scene,cave,um,0,0,0,false);
  lantern=new T.PointLight(0xff8a30,0,31,1.3);scene.add(lantern);
  cliff.repeat.set(3,3);
  const mineral=mat(new T.Color(1.9,2.1,2.1),{vertexColors:true,map:cliff,roughness:.88,bumpMap:cliff,bumpScale:2});
  for(let j=0;j<4;j++)instances(scene,sandstone(4+j*9,11,14),mineral,45,(o,i)=>{
    const x=r(48,176)*(i%2?1:-1),d=r(-45,914);
    o.position.set(x,altitude(x,d)-4,-d);o.rotation.y=r(-3,3);
    o.scale.set(r(7,22),r(19,88),r(9,24));
  },false);
  for(const [z,c,low] of gates){
    const arch=group(scene,c,0,-z);
    for(const s of [-1,1]){
      const pillar=mesh(arch,sandstone(z+2*s,16,24),mineral,s*22,-4,0);
      pillar.scale.set(12.1,r(37,54),14);pillar.rotation.z=s*.077;
      const small=mesh(arch,sandstone(z+3*s,13,16),mineral,s*36,-4,1);
      small.scale.set(14,32,14);
      if(!low){
        const edge=mesh(arch,sandstone(z+s*7),mineral,s*12,18,0);
        edge.scale.set(7.5,11,7);edge.rotation.z=s*.45;
      }
    }
    const lintel=mesh(arch,sandstone(z,17,33),mineral,-25,low?3.5:24,0);
    lintel.scale.set(low?10.2:7.8,53,9);lintel.rotation.z=-PI/2;
    if(low){
      const basin=mesh(arch,sandstone(z+12),mineral,0,-5,0);
      basin.scale.set(32,13.2,9);
    }
    guides.push({arch,z});
  }
  const peak=grid(69,45,(u,v)=>{
    const x=(u-.5)*506,dist=(.5-v)*228;
    const h=max(0,142-.77*hypot(x,dist*1.7)+sin(x*.15+dist*.11)*6+cos(u*53)*12+r(-6,6));
    return [x,h-5,dist,new T.Color(h>119?0xffefbf:h>74?0xda8468:0xbf5f45).multiplyScalar(r(.73,1.14))];
  },false,true);
  mesh(scene,peak,mineral,0,0,-935,false);
  for(let j=0;j<2;j++)instances(scene,new T.DodecahedronGeometry(1,0),mat(j?0xa64e32:0xf19c55),1350,(o,i)=>{
    const d=r(0,821),x=r(8,76)*(i%2?1:-1),a=r(.12,1.34);
    o.position.set(x,altitude(x,d)-.12,-d);
    o.rotation.set(r(-.4,.4),r(-3,3),r(-.2,.2));o.scale.set(a,a*.61,a*.93);
  },false);
  for(let j=0;j<11;j++){
    const puff=clouds(scene,r(-284,271),r(86,117),-235-j*81,r(171,307),r(28,77),j*111,'#b76166','#f8af7d');
    puff.material.opacity=.23;airDust.push(puff);
  }
}

function setup(){
  stats(['time','Bis zur Nacht'],['left','Zum Berg']);
  light=world({top:'#513776',horizon:'#ffbb8b',light:'#ffd0a1',ambient:'#b0bdff',ground:'#ae7261',sun:[-46,23,-81],
    power:3.96,hemi:1.61,reflect:.38,fog:'#ff9464',density:.0062,exposure:1.08,shadow:73,map:1536,far:1320,glow:1.18});
  worm();desert();
  star=glow(scene,0xffcb78,72,72,-52,18,-96,.84);
  gateFog=motes(scene,140,0xffb05a,12,{opacity:.43});
}
function trail(t,init=false){
  const first=rings[0];
  const bob=sin(d*.22)*.39+.125*sin(d*.69);
  first.position.set(x,1.27+altitude(x,d)+bob-13*dive+1.68*breach,-d);
  first.rotation.set(lean,-yaw,.12*yaw);
  for(let i=1;i<rings.length;i++){
    const ring=rings[i],ahead=rings[i-1];
    if(init)ring.position.set(x,first.position.y,first.position.z+2.49*i);
    const dir=vec().subVectors(ring.position,ahead.position).normalize();
    const length=2.49+sin(i*.46-d*.21)*.094;
    ring.position.copy(ahead.position).addScaledVector(dir,length);
    ring.quaternion.setFromUnitVectors(vec(0,0,1),dir);
    ring.rotateZ(.047*sin(d*.21-i*.26)+.23*yaw);
    ring.scale.setScalar(1-.51*smooth(22,33,i));
  }
}
function reset(){
  d=x=yaw=v=dive=under=breach=loose=lastArch=lean=0;
  grip=false;blocked=false;failed='';clock=duration;thump=4;cool=0;speed=17.2;
  trail(0,true);
}
function fail(reason){
  if(failed)return;failed=reason;loose=.001;impact(.64,.08);sound(126,19,1.06,.64,'sine');sound(871,74,.86,.55);
}
function tick(dt,t){
  if(failed){
    loose+=dt;
    if(loose>.92)finish(false,failed,'Noch '+Math.ceil(length-d)+' Meter zum Berg.',failed==='Halt verloren'?'Halte dich vom Abtauchen bis über den Scheitel des Sprungs fest.':'An einer Felswand frühzeitig unter den Sand tauchen.');
    return;
  }
  clock-=dt;
  const {x:turn,y}=axes();grip=held('Space','ShiftLeft','ShiftRight');
  const want=y<-.36;
  if(!want)blocked=false;
  const before=dive;
  if(want&&!blocked){
    dive=min(1,dive+dt*1.35);under+=dt;
    if(under>3.64)blocked=true;
  }else{dive=max(0,dive-dt*1.54);under=0}
  if(before===0&&dive>0){sound(653,108,.8,.88);impact(.26)}
  if(dive>.47&&before<=.47)cool=.45;
  if(before>=.34&&dive<.34&&cool>0){
    breach=1;impact(.54);sound(2560,150,.67,.87);sound(74,21,.85,.67,'sine');cool=0;
  }
  breach=max(0,breach-dt*1.68);
  if((dive>.47||breach>.52)&&!grip){fail('Halt verloren');return}
  v=damp(v,turn*10.8,2.44,dt);
  yaw=damp(yaw,v*.041,2.91,dt);
  lean=damp(lean,(before-dive)*14+breach*.21,4.7,dt);
  speed=damp(speed,17.2+dive*12,2.88,dt);
  x=clamp(x+v*dt,-28,28);d+=speed*dt;
  trail(t);
  const a=gates[lastArch];
  if(a){
    const [z,c,low]=a;
    if(abs(d-z)<6&&dive<.72&&(low||abs(x-c)>9.7))fail(low?'Felsriegel':'Tor verfehlt');
    else if(d>z+6)lastArch++;
  }
  if(d>=109&&d<=130&&abs(x-3)<9&&dive<.1)moment('koloss',.04);
  if(clock<=0)fail('Nachtfall');
  if(!failed&&d>=length)finish(true,'Am Berg','Der Sand hinter euch stürzt ein. Der Gipfel ist erreicht.','Vorsprung vor der Nacht   ·   '+clock.toFixed(1).replace('.',',')+' Sekunden');
  if((thump-=dt*speed)<0){
    thump=8+2*sin(t*.4);
    impact(.085);sound(65,23,.64,.34,'sine');sound(530,115,.32,.16);
  }
  ambience(764-dive*562,.68,29+speed*.61+sin(t*4.1)*1.45,.077);
}

function ride(t){
  avatar.root.position.set(0,1.9*sin(loose*3)*min(1,loose*6),-loose*3.1);
  avatar.root.rotation.z=loose*.64;
  cape.visible=loose<.05;
  const k=grip?.33:.03,bend=.32+k;
  avatar.pose(vec(sin(t*3)*.035,.856-k+.048*sin(t*5),.03),bend,-yaw*.48,0,s=>[
    vec(.28*s,.44-k*.39,.22),vec(.331*s,.082,.08*s),vec(.31*s,1.09-k,.28),grip?vec(.5*s,.725,.48):vec(.69*s,.94+sin(t*3+s)*.12,.25)
  ],.3*yaw);
  const p=cape.geometry.attributes.position;
  for(let j=0;j<=22;j++)for(let i=0;i<7;i++){
    const u=i/6-.5,a=j/22;
    p.setXYZ(j*7+i,(.21*sin(t*6-a*7)+.29)*a+u*(.37-.13*a)+yaw*a*2,1.35-k-.118*a+.14*a*sin(a*8-t*8+i*.23),-.12-a*(3.25+u*.36));
  }
  p.needsUpdate=true;cape.geometry.computeVertexNormals();
  let px=(d-104)*1.85;
  const front=px;
  for(let i=0;i<giant.length;i++){
    const ring=giant[i],a=px*.042;
    const py=18.4-.017*(px+3)**2;
    const bend=vec(1,-.034*(px+3),.764*cos(a)).normalize();
    ring.position.set(px,py,-197+18.2*sin(a));
    ring.quaternion.setFromUnitVectors(vec(0,1,0),bend);
    ring.rotateY(.11*i+sin(t*3+i*.3)*.07);
    ring.scale.setScalar(2.78+.18*sin(t*4-i*.64));ring.visible=d<177&&d>55&&py>-15;
    px-=6.4*bend.x;
  }
  spray.obj.visible=d>75&&d<169;
  spray.update((p,i)=>{
    const a=6*i,f=wrap(t*.9+seed[a],1),side=i%2&&front>22?1:-1;
    p.setXYZ(i,side*33+(seed[a+1]-.5)*27,f*(1-f)*42*seed[a+4]+seed[a+5]*4,-194+side*17+(seed[a+2]-.5)*23);
  });
}
function plumes(t){
  grit.update((p,i)=>{
    const a=6*i,f=wrap(seed[a]+t*(.82+seed[a+1]),1);
    const s=i%2?1:-1,ring=rings[floor(10*seed[a+2])],pos=ring.position;
    const k=1+breach*1.73;
    const y=3.38+seed[a+3]*.27-f*f*4.8;
    const slide=sqrt(max(0,14.2-y*y));
    p.setXYZ(i,pos.x+s*(slide+seed[a+4]*f*1.4*k),pos.y+y,pos.z+seed[a+5]*2.1+f*2.7);
  });
  dust.update((p,i)=>{
    const a=6*i,f=wrap(seed[a]+t*(.61+seed[a+1]*.33),1);
    const s=i%2?1:-1,base=rings[1+floor(8*seed[a+3])].position;
    p.setXYZ(i,base.x+s*(3.28+seed[a+2]*7*f),base.y+seed[a+4]*3.29*sin(f*PI)*(1+breach)-.4,base.z+f*11);
  });
  const nearest=gates.find(([z])=>abs(z-d)<46);
  flakes.obj.visible=!!nearest;
  if(nearest)flakes.update((p,i)=>{
    const j=i*6;
    const age=wrap(t*.39+seed[j+5],1);
    p.setXYZ(i,nearest[1]+(seed[j]-.5)*26+age*4,24-age*age*27,-nearest[0]+(seed[j+1]-.5)*12);
  });
  const a=smooth(87,117,d);
  gateFog.obj.visible=d<144;
  gateFog.update((p,i)=>{
    const j=i*6;
    p.setXYZ(i,(i%2?1:-1)*(seed[j]*21+18*a),seed[j+1]*13+sin(t+seed[j+2]*19)*3,-110-24*seed[j+3]);
  });
}
function draw(dt,t){
  ride(t);plumes(t);
  const s=rings[3].position;
  const hole=smooth(.07,.82,dive);
  sand.sink.value=hole;sand.tunnelCenter.copy(s);
  underworld.visible=hole>.02;underworld.material.opacity=hole;
  underworld.position.set(s.x,s.y+3,s.z);
  for(const entry of guides)entry.arch.visible=hole<.63||abs(entry.z-d)>29;
  lantern.position.copy(s).add(vec(0,6,2));lantern.intensity=hole*68;
  underworld.material.map.offset.y=wrap(d/22,1);
  for(const cloud of airDust)cloud.visible=(-cloud.position.z-d)>155;
  light.follow(x,0,-d);
  const evening=smooth(.17,1,1-clock/duration);
  light.sunlight.intensity=3.5-evening*2.15;
  light.air.intensity=1.85-evening*.64;
  scene.fog.color.set(0xffb178).lerp(new T.Color(0x666195),evening);
  scene.backgroundIntensity=1.1-.72*evening;
  star.position.z=-d-96;star.position.y=23-evening*30;star.material.opacity=(1-evening)*.49;
  const obs=state.phase==='intro'&&camera.aspect>1;
  const at=vec(s.x+(obs?7:1.62)-yaw*4,s.y+8.41+sin(d*.214)*.086+loose*3,s.z+(obs?14:10)+max(0,1-camera.aspect)*4);
  const aim=vec(x+(obs?-9:0)+yaw*7,s.y+3.89,-d-12);
  view(at,aim,60+(speed-17.2)*.57,dt,7.8,-yaw*.083);
  setText('#time',max(0,clock).toFixed(1).replace('.',',')+' s');setText('#left',max(0,Math.ceil(length-d))+' m');
  const next=gates[lastArch];
  if(failed)guide(failed,null,true);
  else if(breach>.52||dive>0&&!under)guide('Auftauchen · Weiter halten',0,true);
  else if(dive>0){
    const left=max(0,3.64-under).toFixed(1).replace('.',',');
    guide(grip?'Halten · Noch '+left+' s':'Jetzt festhalten!',null,!grip||under>3);
  }else if(next&&next[0]-d<104){
    const gap=next[0]-d,dist=max(0,Math.ceil(gap))+' m',offset=next[1]-x;
    if(next[2]){
      const now=gap<speed*1.08+6;
      guide(now?'Tauchen + halten':'Felsriegel · '+dist,PI,now);
    }else guide('Tor · '+dist,abs(offset)<6?0:Math.sign(offset)*1.24,abs(offset)>9.7&&gap<40);
  }else guide(grip?'Fest im Sattel':'');
}
import {race} from './rennen.js';
const duo=race({
  rule:'Wer den Berg mit dem meisten Tageslicht erreicht, gewinnt. Sonst zählt der weitere Weg.',
  read:()=>[floor(d),d,x,rings[0].position.y,yaw,lean,max(0,clock)],rank:(v,won)=>won?1000+v[6]:v[0],
  show:v=>v[0]+' m · '+v[6].toFixed(1)+' s',size:6.48,range:105,
  source(){
    const body=new T.Group();
    for(let i=0;i<11;i++){
      const seg=rings[i].clone(true);seg.position.set(0,0,(i-3)*2.49);
      seg.rotation.set(0,0,0);body.add(seg);
    }
    return body;
  },
  locate(o,[m,at,cx,cy,angle,tilt]){
    o.position.set(cx,cy,7.47-at);o.rotation.set(tilt,-angle,angle*.12);return hypot(at-d,cx-x);
  }
});
run({duo,id:'sandkoloss',title:'Sand\nkoloss',over:'Das letzte Licht   /   770 m',start:'Aufsteigen',
 text:'Reite vor Einbruch der Nacht zum Berg. Folge den Toren und tauch unter den Felsriegeln hindurch.',
 aside:'Beim Abtauchen und Auftauchen festhalten. Unter Sand seid ihr schneller.',
 controls:[['← →','Lenken'],['↓ halten','Tauchen'],['Leertaste halten','Bis zum Auftauchen festhalten'],['Maus ziehen','Halten und steuern, unten tauchen']],
 phone:'Links lenken. „Halten“ drücken, dann „Tauchen“. Erst nach dem Auftauchen loslassen.',
 actions:[['Space','Halten','␣'],['ArrowDown','Tauchen','↓']],mouseAxis:true,mouseKey:'Space',loss:'Die Wüste holt euch ein',setup,reset,tick,draw});
