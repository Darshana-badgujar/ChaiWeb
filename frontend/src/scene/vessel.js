import * as THREE from 'three';
import { MENU, RECIPE } from '../data/menu';

export function tint(n){return{'Rose chai':0xd9928a,'Chocolate chai':0x6f4126,'Paan chai':0x9ab06a}[n]||(RECIPE[n].includes('d')?0xc08250:RECIPE[n].includes('h')?0xb8a23c:0x8a3d12)}
// har category ka apna bartan
export function vessel(T,name){
  const cat=Object.keys(MENU).find(c=>name in MENU[c]),g=new T.Group();
  const mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.35,side:T.DoubleSide},o));
  const add=(geo,m,x=0,y=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,0);g.add(o);return o};
  const clear=cat==='Herbal'||cat==='Thandi';
  const[b,t]={'Kulhad chai':[.6,1],'Desi classic':[.6,1.05],'Herbal':[.68,.8],'Flavoured':[.45,1.15],'Thandi':[.6,.85]}[cat];
  const colour={'Chocolate chai':0x5a3019,'Rose chai':0xc2456b,'Paan chai':0x24704a,'Butterscotch chai':0xd08a1e}[name];
  const body=cat==='Kulhad chai'?mat(0xa4502c,{roughness:.95}):clear?mat(0xcfefff,{transparent:true,opacity:.25,roughness:.05,depthWrite:false}):mat(colour||0xf4efe4);
  const top=cat==='Thandi'?.85:.45;
  const pts=[[0,-1.4],[b+.08,-1.4],[(b+t)/2+(cat==='Flavoured'?.3:.12),-.5],[t+.1,top],[t,top],[b,-1.25],[0,-1.25]].map(a=>new T.Vector2(a[0],a[1]));
  add(new T.LatheGeometry(pts,64),body);
  const rim=add(new T.TorusGeometry(t+.05,.035,8,64),mat(cat==='Flavoured'?0xd9a441:clear?0xe8f8ff:cat==='Desi classic'?0x1f5fa8:0x6e2f18),0,top);rim.rotation.x=Math.PI/2;
  if(cat==='Desi classic'||cat==='Flavoured'){add(new T.TorusGeometry(.4,.08,10,32),body,t+.22,-.3);add(new T.CylinderGeometry(1.5,1.15,.1,48),body,0,-1.47)}
  if(cat==='Thandi'){add(new T.CylinderGeometry(.05,.05,2.8,10),mat(0xd63b3b),.25,.15).rotation.z=-.22}
  const wet=mat(0x8a4b1c,{roughness:.25});
  const face=add(new T.CircleGeometry(1,48),wet);face.rotation.x=-Math.PI/2;
  const fill=clear?add(new T.CylinderGeometry(1,b/t,1,48,1,true),wet):null;
  const ice=cat==='Thandi'?[0,1,2].map(i=>add(new T.BoxGeometry(.3,.3,.3),mat(0xe8fbff,{transparent:true,opacity:.6}),Math.cos(i*2.1)*.35)):[];
  return{g,fill:(y,c)=>{const f=(y+1.25)/1.7,rad=b+(t-b)*f;wet.color.copy(c);face.position.y=y;face.scale.setScalar(rad*.98);
    if(fill){fill.scale.set(rad*.97,y+1.25,rad*.97);fill.position.y=(y-1.25)/2}
    ice.forEach((o,i)=>{o.position.y=y+.06;o.position.z=Math.sin(i*2.1)*.35;o.rotation.set(i,i*2,0)})}};
}
