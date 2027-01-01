import * as THREE from 'three';
import { clamp, ease } from '../utils';

export function tapari(el,bubble){
  const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;el.appendChild(r.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,60),V=(x,y,z)=>new T.Vector3(x,y,z);
  scene.add(new T.HemisphereLight(0xffe4c0,0x1a0a05,.65));const sun=new T.DirectionalLight(0xffd9a0,1);sun.position.set(3,6,5);sun.castShadow=true;scene.add(sun);
  const bulb=new T.PointLight(0xffb050,1.2,8);bulb.position.set(-1,3.3,.8);scene.add(bulb);
  const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.75});
  const add=(geo,c,x,y,z,to=scene)=>{const o=new T.Mesh(geo,mat(c));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;to.add(o);return o};
  const box=(w,ht,d)=>new T.BoxGeometry(w,ht,d),cyl=(a,b,ht)=>new T.CylinderGeometry(a,b,ht,20),ball=s=>new T.SphereGeometry(s,20,16);
  // dukaan
  add(box(12,.1,8),0x3b2418,0,-.05,0);add(box(3,1.1,.8),0x6e3b1c,-1.4,.55,.2);add(box(3.2,.1,.95),0xa4682f,-1.4,1.14,.2);
  [-2.9,.15].forEach(x=>add(cyl(.06,.06,3.5),0x2b1a10,x,1.75,-.7));
  for(let i=0;i<9;i++)add(box(.4,.08,1.5),i%2?0xf3e6cf:0xb3322a,-2.9+i*.38,3.55,-.3).rotation.x=.22;
  const cv=document.createElement('canvas');cv.width=512;cv.height=96;const c=cv.getContext('2d');c.fillStyle='#2a1308';c.fillRect(0,0,512,96);c.fillStyle='#f0bd55';c.font='bold 52px serif';c.textAlign='center';c.fillText('Chai Tapari BZ',256,66);
  const sign=new T.Mesh(new T.PlaneGeometry(2.6,.5),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}));sign.position.set(-1.4,3,-.65);scene.add(sign);
  add(ball(.3),0xc9a24a,-2.3,1.45,.15);add(cyl(.03,.06,.45),0xc9a24a,-1.98,1.55,.15).rotation.z=-1;add(new T.TorusGeometry(.2,.03,8,24,Math.PI),0x2b1a10,-2.3,1.68,.15);
  for(let i=0;i<4;i++)add(cyl(.11,.08,.2),0xa4502c,-1.7+i*.27,1.29,.4);
  const limb=(c,w)=>add(cyl(w,w,1),c,0,0,0),set=(m,a,b)=>{const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);m.scale.y=d.length();m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())};
  const person=(x,z,shirt,ry)=>{
    [-.18,.18].forEach(k=>add(cyl(.13,.11,1),0x2d2d3a,x+k,.5,z));add(cyl(.34,.28,1.1),shirt,x,1.52,z);
    const head=new T.Group();head.position.set(x,2.42,z);head.rotation.order='YXZ';head.rotation.y=ry;scene.add(head);
    add(ball(.3),0xc68a62,0,0,0,head);add(new T.SphereGeometry(.315,20,12,0,6.29,0,1.15),0x17100c,0,.02,-.02,head);
    [-.1,.1].forEach(k=>add(ball(.032),0x111111,k,.03,.28,head));add(box(.14,.03,.03),0x7a2f25,0,-.13,.27,head);
    return head};
  const seller=person(-1,-.5,0xe8d9bd,.7),guest=person(1.15,.5,0x2f5f8a,-1.15);
  add(box(.24,.06,.05),0x17100c,0,-.08,.29,seller);
  const arms=[[0xe8d9bd,V(-.72,1.95,-.4)],[0x2f5f8a,V(.92,1.95,.5)]].map(([col,s])=>({s,m:limb(col,.09),hand:add(ball(.1),0xc68a62,0,0,0)}));
  limb(0xe8d9bd,.09);set(scene.children[scene.children.length-1],V(-1.3,1.95,-.5),V(-1.55,1.25,0));set(limb(0x2f5f8a,.09),V(1.4,1.95,.5),V(1.5,1.15,.6));
  const cup=add(cyl(.15,.1,.28),0xa4502c,0,0,0),steam=[0,1,2,3,4].map(()=>{const s=add(ball(.05),0xffffff,0,0,0);s.castShadow=false;s.material.transparent=true;s.material.depthWrite=false;return s});
  const path=(t,k)=>{let i=0;while(i<k.length-2&&t>k[i+1][0])i++;const f=ease(clamp((t-k[i][0])/(k[i+1][0]-k[i][0])));return V(...k[i][1]).lerp(V(...k[i+1][1]),f)};
  const A=[-.55,1.4,0],G=[.1,1.7,.15],R=[.8,1.2,.75],B=[.28,1.7,.2],H=[.5,1.75,.55],M=[.76,2.27,.62];
  const size=()=>{const W=el.clientWidth,ht=el.clientHeight;r.setSize(W,ht);cam.aspect=W/ht;const f=Math.max(1,1.15/cam.aspect);cam.position.set(0,2.5,7.6*f);cam.lookAt(-.4,1.75,0);cam.updateProjectionMatrix()};
  addEventListener('resize',size);size();
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loop=ms=>{
    const t=still?6:(ms/1000)%10;
    const give=path(t,[[0,A],[1,A],[2.4,G],[3.2,G],[4.4,A],[10,A]]),take=path(t,[[0,R],[1.8,R],[3,B],[4,H],[4.6,H],[5.4,M],[6.6,M],[7.6,H],[9,H],[10,R]]);
    [give,take].forEach((p,i)=>{set(arms[i].m,arms[i].s,p);arms[i].hand.position.copy(p)});
    cup.position.copy(t<3?give:take).y+=.16;cup.visible=t<9.5;
    const sip=ease(clamp((t-5.2)/.5))*(1-ease(clamp((t-6.6)/.5)));cup.rotation.z=-.5*sip;guest.rotation.x=-.28*sip+(t>7.4&&t<9?Math.sin(t*9)*.06:0);
    steam.forEach((s,i)=>{const k=(ms/1400+i/5)%1;s.position.set(cup.position.x+Math.sin(k*6+i)*.07,cup.position.y+.18+k*.6,cup.position.z);s.scale.setScalar(.5+k);s.material.opacity=cup.visible?.3*(1-k):0});
    const line=t<3?'Lijiye garam chai!':t>5.3&&t<6.8?'Sip...':t>7.2&&t<9.4?'Wah! Kya chai hai':'';
    bubble.textContent=line;bubble.style.opacity=line?1:0;bubble.style.left=t<3?'36%':'62%';
    r.render(scene,cam)};
  const seen=new IntersectionObserver(e=>r.setAnimationLoop(e[0].isIntersecting?loop:null));seen.observe(el);
  return()=>{seen.disconnect();r.setAnimationLoop(null);removeEventListener('resize',size);r.dispose()};
}
