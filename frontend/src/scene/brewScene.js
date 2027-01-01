import * as THREE from 'three';
import { ING, RECIPE } from '../data/menu';
import { vessel, tint } from './vessel';

export function brew(el,name,say,pace){
  const keys=RECIPE[name];
  const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement);
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,50);
  scene.add(new T.HemisphereLight(0xffe4c0,0x1a0a05,.7));const l=new T.DirectionalLight(0xffd9a0,1.1);l.position.set(3,5,4);scene.add(l);
  const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.6,side:T.DoubleSide});
  const ves=vessel(T,name);scene.add(ves.g);
  const geo={ball:()=>new T.IcosahedronGeometry(.11,1),pod:()=>new T.SphereGeometry(.09,12,8).scale(1,1.7,1),stick:()=>new T.CylinderGeometry(.04,.04,.6,8),cone:()=>new T.ConeGeometry(.06,.25,8),cube:()=>new T.BoxGeometry(.15,.15,.15),leaf:()=>new T.SphereGeometry(.12,10,8).scale(1,.18,.55),thread:()=>new T.CylinderGeometry(.012,.012,.35,5),slice:()=>new T.CylinderGeometry(.18,.18,.04,20),milk:()=>new T.CylinderGeometry(.08,.12,2.6,16)};
  const parts=keys.split('').map(k=>{const[name,col,shape]=ING[k],g=geo[shape](),m=mat(col);return{name,shape,items:Array.from({length:shape==='milk'?1:16},()=>{const o=new T.Mesh(g,m);o.visible=false;scene.add(o);return o})}});
  const size=()=>{const W=el.clientWidth,H=el.clientHeight;r.setSize(W,H);cam.aspect=W/H;const f=Math.max(1,.8/cam.aspect);cam.position.set(0,2.6*f,7*f);cam.lookAt(0,.3,0);cam.updateProjectionMatrix()};
  addEventListener('resize',size);size();
  const start=performance.now(),end=new T.Color(tint(name)),water=new T.Color(0x9fc4cf),mix=new T.Color();
  let last='';
  r.setAnimationLoop(now=>{
    const t=Math.max(0,(now-start)/1000),step=pace||1.3,all=step*parts.length,y=-1.1+Math.min(1,t/all)*1.35;
    parts.forEach((q,n)=>{const f=(t-n*step)/step;q.items.forEach((o,i)=>{
      if(q.shape==='milk'){o.visible=f>0&&f<1;o.position.y=y+1.3;return}
      const d=Math.max(0,Math.min(1,f*1.3-i*.018)),a=i*2.4,rad=(.15+(i%5)*.11)*(1-d*.4);
      o.visible=f>0&&(d<1||i<5);
      o.position.set(Math.cos(a)*rad,d<1?2.6-(2.6-y)*d*d:y+.03+Math.sin(t*2+i)*.02,Math.sin(a)*rad);
      o.rotation.set(i+d*5,i*2,i*3+d*4)})});
    ves.fill(y,mix.copy(water).lerp(end,Math.min(1,t/all)));
    const cur=t<all?parts[Math.floor(t/step)].name:'Aapki chai taiyaar hai';
    if(cur!==last)say(last=cur);
    scene.rotation.y=Math.sin(t*.5)*.35;r.render(scene,cam);
  });
  return()=>{r.setAnimationLoop(null);removeEventListener('resize',size);r.dispose();r.forceContextLoss();el.textContent=''};
}
