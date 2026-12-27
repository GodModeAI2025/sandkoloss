// Macht aus CC0-Vorlagen von Poly Haven die kleinen Bilder in src/bilder. Aufruf: node werkzeug/bilder.cjs <Ordner mit den Vorlagen>
const REZEPT=[ // Ziel, Vorlage (https://polyhaven.com/a/<Name>), Breite, Höhe, Güte, Helligkeit
  ['sand','gravelly_sand_diff.jpg',1024,1024,.74],
  ['fels','cliff_side_diff.jpg',1024,1024,.78,'brightness(1.9) saturate(.75)']
];
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),esbuild=require('esbuild'),{chromium}=require('playwright');
const quelle=path.resolve(process.argv[2]||'.'),ziel=path.join(__dirname,'../src/bilder');
const seite=`import * as T from 'three';import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
const klein=(bild,w,h,q,filter='none')=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.filter=filter;x.drawImage(bild,0,0,w,h);return c.toDataURL('image/webp',q)};
window.foto=async(n,w,h,q,filter)=>klein(await createImageBitmap(await(await fetch('/'+n)).blob()),w,h,q,filter);
// Erstes Modell der Datei von vorn, freigestellt, ohne Perspektive
window.modell=async(n,w,h,q)=>{
  const o=(await new GLTFLoader().loadAsync('/'+n+'/'+n+'.gltf')).scene.children[0],s=new T.Scene;o.position.set(0,0,0);s.add(o);s.updateMatrixWorld(true);
  o.traverse(m=>{if(!m.isMesh)return;m.castShadow=m.receiveShadow=true;const M=m.material;if(M.transparent||M.alphaTest){M.transparent=false;M.depthWrite=true;M.alphaTest=.4}M.side=T.DoubleSide;M.metalness=0;M.roughness=1});
  const b=new T.Box3().setFromObject(o),c=b.getCenter(new T.Vector3),t=b.getSize(new T.Vector3),R=Math.max(t.x,t.y,t.z);
  const l=new T.DirectionalLight(0xffffff,1.6);l.position.set(c.x-t.y*.5,c.y+t.y*1.6,c.z+t.y);l.target.position.copy(c);l.castShadow=true;Object.assign(l.shadow.camera,{left:-R,right:R,top:R,bottom:-R,near:.01,far:R*6});l.shadow.mapSize.set(4096,4096);l.shadow.bias=-.0005;
  s.add(l,l.target,new T.HemisphereLight(0xffffff,0x8a9080,3));
  const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(w*2,h*2);r.setClearColor(0,0);r.shadowMap.enabled=true;
  const cam=new T.OrthographicCamera(-t.x/2,t.x/2,t.y/2,-t.y/2,.001,R*6);cam.position.set(c.x,c.y,c.z+R*2);r.render(s,cam);return klein(r.domElement,w,h,q)};window.fertig=1`;
(async()=>{
  fs.mkdirSync(ziel,{recursive:true});
  const js=esbuild.buildSync({stdin:{contents:seite,resolveDir:path.join(__dirname,'..')},bundle:true,format:'esm',write:false}).outputFiles[0].text;
  const srv=http.createServer((q,a)=>{
    if(q.url==='/')return a.setHeader('Content-Type','text/html'),a.end('<script type=module src=/s.js></script>');
    if(q.url==='/s.js')return a.setHeader('Content-Type','text/javascript'),a.end(js);
    const f=path.join(quelle,decodeURIComponent(q.url));
    if(!f.startsWith(quelle+path.sep)||!fs.existsSync(f)){a.statusCode=404;return a.end()}
    fs.createReadStream(f).pipe(a);
  });
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));
  const b=await chromium.launch({channel:'chrome'}),p=await b.newPage();p.on('pageerror',e=>console.error(e.message));
  await p.goto('http://127.0.0.1:'+srv.address().port+'/');await p.waitForFunction('window.fertig');
  for(const [name,vorlage,...maße] of REZEPT){
    const d=Buffer.from((await p.evaluate(([f,a])=>window[f](...a),[vorlage.endsWith('.jpg')?'foto':'modell',[vorlage,...maße]])).split(',')[1],'base64');
    fs.writeFileSync(path.join(ziel,name+'.webp'),d);console.log(name,Math.round(d.length/1024)+' KB');
  }
  await b.close();srv.close();
})().catch(e=>{console.error(e);process.exit(1)});
