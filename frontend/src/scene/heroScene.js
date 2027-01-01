import * as THREE from 'three';
import { clamp, ease } from '../utils';

export function startScene(el){
  const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true});
  r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,100);
  scene.add(new T.HemisphereLight(0xffe4c0,0x1a0a05,.55));
  const light=(c,i,x,y,z)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l);return l};
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  const key=light(0xffd9a0,1,3,5,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=5;key.shadow.bias=-.001;light(0xff7a3c,.9,-5,2,-3);
  const mat=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.75},o));
  const world=new T.Group();scene.add(world);

  // kulhad
  const pts=[[0,-1.6],[.62,-1.6],[.72,-1.45],[.9,-.6],[1.08,.3],[1.17,.45],[1.08,.5],[.98,.35],[.82,-.55],[.62,-1.42],[0,-1.42]].map(p=>new T.Vector2(p[0],p[1]));
  const cup=new T.Mesh(new T.LatheGeometry(pts,72),mat(0xa4502c,{side:T.DoubleSide,roughness:.95}));world.add(cup);
  [-1.15,-.2].forEach((y,i)=>{const ring=new T.Mesh(new T.TorusGeometry(i?.93:.77,.018,8,72),mat(0x6e2f18));ring.rotation.x=Math.PI/2;ring.position.y=y;world.add(ring)});
  const liquid=new T.Mesh(new T.CircleGeometry(1,64),mat(0x8a4b1c,{roughness:.25}));liquid.rotation.x=-Math.PI/2;world.add(liquid);

  // ingredients: name, colour, geometry, scale, count, x, y, start, end
  const defs=[
    ['Adrak',0xcfa468,new T.IcosahedronGeometry(.17,1),[1.5,.8,1],6,-1.35,1.5,.14,.34],
    ['Elaichi',0x8fa84e,new T.SphereGeometry(.11,14,10),[1,1.7,1],10,1.35,1.75,.24,.44],
    ['Dalchini',0x8b4a22,new T.CylinderGeometry(.06,.06,.65,10),[1,1,1],6,-1.25,2.55,.34,.52],
    ['Laung',0x5a2a18,new T.ConeGeometry(.07,.26,8),[1,1,1],12,1.25,2.75,.40,.58],
    ['Kali mirch',0x2b211c,new T.IcosahedronGeometry(.07,0),[1,1,1],18,-.3,3.15,.46,.62],
    ['Chai patti',0x3a2210,new T.TetrahedronGeometry(.07),[1.6,.5,1],60,.15,2.15,.52,.70]
  ];
  const rnd=(i,k)=>{const s=Math.sin(i*91.7+k*47.3)*43758.5;return s-Math.floor(s)};
  const groups=defs.map((d,g)=>{
    const m=mat(d[1]);
    const items=Array.from({length:d[4]},(_,i)=>{const o=new T.Mesh(d[2],m);o.scale.set(...d[3]);world.add(o);return o});
    const tag=document.createElement('div');tag.className='tag';tag.textContent=d[0];el.appendChild(tag);
    return{d,items,tag,g};
  });
  const milk=new T.Mesh(new T.CylinderGeometry(.09,.13,1,20),mat(0xfff3dc,{roughness:.3}));world.add(milk);
  // doodh ki thaili
  const bag=new T.BoxGeometry(.9,1.2,.3,12,16,2),bp=bag.attributes.position;
  for(let i=0;i<bp.count;i++){const e=Math.pow(bp.getY(i)/.6,4);bp.setZ(i,bp.getZ(i)*(1-e*.92))}
  bag.computeVertexNormals();
  const pouch=new T.Group();pouch.add(new T.Mesh(bag,mat(0xf4f1ea,{roughness:.35,metalness:.1})));
  const cv=document.createElement('canvas');cv.width=256;cv.height=192;const c=cv.getContext('2d');
  c.fillStyle='#1557a8';c.fillRect(0,0,256,192);c.fillStyle='#fff';c.textAlign='center';c.font='bold 72px sans-serif';c.fillText('दूध',128,100);c.font='26px sans-serif';c.fillText('Full cream',128,150);
  const label=new T.Mesh(new T.PlaneGeometry(.78,.58),new T.MeshStandardMaterial({map:new T.CanvasTexture(cv),roughness:.4}));label.position.z=.158;pouch.add(label);scene.add(pouch);
  // soft bhaap
  const pc=document.createElement('canvas');pc.width=pc.height=128;const px=pc.getContext('2d'),gr=px.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');px.fillStyle=gr;px.fillRect(0,0,128,128);
  const puff=new T.CanvasTexture(pc);
  const steam=Array.from({length:40},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:puff,color:0xfff0dd,transparent:true,opacity:0,depthWrite:false}));world.add(s);return s});
  // mitti ka texture
  const nc=document.createElement('canvas');nc.width=nc.height=256;const nx=nc.getContext('2d');nx.fillStyle='#808080';nx.fillRect(0,0,256,256);
  for(let i=0;i<5000;i++){const g=Math.random()*255|0;nx.fillStyle=`rgba(${g},${g},${g},.5)`;const s=1+Math.random()*3;nx.fillRect(Math.random()*256,Math.random()*256,s,s)}
  const grain=new T.CanvasTexture(nc);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(4,2);cup.material.bumpMap=grain;cup.material.bumpScale=.03;
  // splash aur lehrein
  const wet=mat(0xe8c39a,{roughness:.2});
  const drops=Array.from({length:50},()=>{const d=new T.Mesh(new T.SphereGeometry(.028,8,6),wet);world.add(d);return d});
  const waves=[0,1,2].map(()=>{const w=new T.Mesh(new T.TorusGeometry(1,.008,6,64),new T.MeshBasicMaterial({color:0xffe2bd,transparent:true,depthWrite:false}));w.rotation.x=Math.PI/2;world.add(w);return w});
  // shadows
  scene.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)o.castShadow=true});
  const table=new T.Mesh(new T.PlaneGeometry(14,14),new T.ShadowMaterial({opacity:.55}));table.rotation.x=-Math.PI/2;table.position.y=-1.61;table.receiveShadow=true;scene.add(table);

  let W,H,far=1,p=0;
  const dust=new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:450},()=>new T.Vector3((Math.random()-.5)*11,Math.random()*7-2,(Math.random()-.5)*8))),new T.PointsMaterial({color:0xffc36b,size:.035,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));scene.add(dust);
  [[1.7,.16],[2.5,.08],[3.5,.04]].forEach(([s,o])=>{const g=new T.Mesh(new T.CircleGeometry(s,64),new T.MeshBasicMaterial({color:0xff9a3c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));g.rotation.x=-Math.PI/2;g.position.y=-1.62;scene.add(g)});
  const rim=new T.PointLight(0xffa040,1.4,14);scene.add(rim);
  // camera shots: angle, height, distance, look-at height
  const shots=[[0,2.1,9.4,.7],[-.55,1.5,7.6,.3],[.5,3,8,.4],[-.3,3.6,8,.3],[.35,1.6,8,.6],[0,1.7,6.4,.35]];
  const size=()=>{W=el.clientWidth;H=el.clientHeight;r.setSize(W,H);cam.aspect=W/H;far=Math.max(1,.95/cam.aspect);cam.updateProjectionMatrix()};
  addEventListener('resize',size);size();
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const v=new T.Vector3(),water=new T.Color(0x8a4b1c),chai=new T.Color(0xc08250);

  r.setAnimationLoop(ms=>{
    const t=still?0:ms/1000;
    const max=document.querySelector('main').offsetHeight-innerHeight;
    p+=(clamp(max>0?scrollY/max:0)-p)*.05;
    const q=clamp(p)*(shots.length-1),n0=Math.min(shots.length-2,Math.floor(q)),m=ease(q-n0);
    const[ang,ht,dist,ly]=shots[n0].map((k,j)=>k+(shots[n0+1][j]-k)*m);
    cam.position.set(Math.sin(ang)*dist*far,ht*far,Math.cos(ang)*dist*far);cam.lookAt(0,ly,0);cam.updateMatrixWorld();
    rim.position.set(Math.sin(t*.5)*3.5,1.5,Math.cos(t*.5)*3.5);
    dust.rotation.y=t*.03;dust.position.y=Math.sin(t*.2)*.2;
    groups.forEach(({d,items,tag,g})=>{
      const[, , , ,n,x,y,a,b]=d;
      items.forEach((o,i)=>{
        const f=ease(clamp((p-a-(i/n)*.05)/(b-a-.05)));
        const sx=x+(rnd(i,g)-.5)*.75,sy=y+(rnd(i,g+9)-.5)*.35+Math.sin(t+i)*.04,sz=(rnd(i,g+5)-.5)*.7;
        const ex=(rnd(i,g+2)-.5)*.9,ez=(rnd(i,g+3)-.5)*.9;
        o.position.set(sx+(ex-sx)*f,sy+(-1.25-sy)*f*f+Math.sin(f*Math.PI)*.5,sz+(ez-sz)*f);
        o.rotation.set(rnd(i,3)*6+f*5+t*.2,rnd(i,4)*6,rnd(i,5)*6+f*3);
        o.visible=f<.99;
      });
      v.set(x,y+.35,0);world.localToWorld(v);v.project(cam);
      tag.style.transform=`translate(${(v.x+1)*W/2}px,${(1-v.y)*H/2}px) translate(-50%,-100%)`;
      tag.style.opacity=p<a+.04?1:0;
    });
    const pour=clamp((p-.68)/.18);
    const y=-1.38+ease(clamp((p-.2)/.64))*1.65;
    liquid.position.y=y;liquid.scale.setScalar(.6+(y+1.42)/1.77*.38);
    liquid.material.color.copy(water).lerp(chai,pour);
    milk.visible=pour>0&&pour<1;
    milk.scale.set(1,1.7-y,1);milk.position.y=(1.7+y)/2;
    const k=ease(clamp((p-.58)/.1)),out=ease(clamp((p-.86)/.06));
    pouch.visible=p>.58&&out<1;pouch.rotation.z=-2*k;pouch.position.set(-.36,2.36+(1-k)*1.8+out*2.5,0);
    const hot=clamp((p-.84)/.1);
    steam.forEach((s,i)=>{const k=(t*.22+i/40)%1;s.position.set(Math.sin(k*7+i)*.28*(1+k),y+.15+k*2.4,Math.cos(i)*.3);s.scale.setScalar(.3+k*1.1);s.material.opacity=hot*.16*Math.sin(k*Math.PI)});
    world.rotation.y=Math.sin(t*.25)*.18+Math.sin(p*Math.PI*2)*.25;
    const splashing=!still&&p>.18&&p<.86;
    drops.forEach((d,i)=>{const k=(t*1.3+rnd(i,11))%1,an=rnd(i,12)*6.28,rad=.08+k*(.2+rnd(i,13)*.3);d.visible=splashing;d.position.set(Math.cos(an)*rad,y+Math.sin(k*Math.PI)*(.15+rnd(i,14)*.4),Math.sin(an)*rad);d.scale.setScalar(1-k*.6)});
    waves.forEach((w,i)=>{const k=(t*.8+i/3)%1;w.visible=splashing;w.position.y=y+.012;w.scale.setScalar(.05+k*.55);w.material.opacity=.5*(1-k)});
    r.render(scene,cam);
  });
  return()=>{r.setAnimationLoop(null);removeEventListener('resize',size)};
}
