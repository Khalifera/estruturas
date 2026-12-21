// Laboratório Livre — Motor Numérico MEF 1D (Método da Rigidez Direta)
function solveLinearSys(A,b){
const n=b.length;
const M=A.map((row,i)=>[...row,b[i]]);
let maxDiag=0;for(let i=0;i<n;i++)maxDiag=Math.max(maxDiag,Math.abs(M[i][i]));
if(maxDiag<1e-12)return null;
for(let col=0;col<n;col++){
let piv=col;
for(let r=col+1;r<n;r++)if(Math.abs(M[r][col])>Math.abs(M[piv][col]))piv=r;
if(Math.abs(M[piv][col])<maxDiag*1e-10)return null;
if(piv!==col){const tmp=M[col];M[col]=M[piv];M[piv]=tmp;}
const div=M[col][col];
for(let c=col;c<=n;c++)M[col][c]/=div;
for(let r=0;r<n;r++){
if(r===col)continue;
const f=M[r][col];
if(Math.abs(f)<1e-15)continue;
for(let c=col;c<=n;c++)M[r][c]-=f*M[col][c];
}
}
return M.map(row=>row[n]);
}
function solveLabDSM(){
const L=LAB.L,EI=LAB.EI;
const rawX=new Set([0,L]);
LAB.supports.forEach(s=>rawX.add(+s.x.toFixed(5)));
LAB.columns.forEach(c=>rawX.add(+c.x.toFixed(5)));
LAB.hinges.forEach(h=>{if(h.x>1e-4&&h.x<L-1e-4)rawX.add(+h.x.toFixed(5));});
LAB.forces.forEach(f=>rawX.add(+f.x.toFixed(5)));
LAB.moments.forEach(m=>rawX.add(+m.x.toFixed(5)));
LAB.dists.forEach(d=>{rawX.add(+d.x1.toFixed(5));rawX.add(+d.x2.toFixed(5));});
const baseNodes=[...rawX].filter(x=>x>=0&&x<=L+1e-6).sort((a,b)=>a-b);
const nodes=[baseNodes[0]];
const maxH=Math.max(0.25,L/24);
for(let i=0;i<baseNodes.length-1;i++){
const a=baseNodes[i],b=baseNodes[i+1],h=b-a;
if(h<1e-5)continue;
const sub=Math.max(1,Math.ceil(h/maxH));
for(let k=1;k<=sub;k++)nodes.push(+(a+(k/sub)*h).toFixed(5));
}
const n=nodes.length;
const findNode=x=>{let bi=0,bd=1e9;for(let i=0;i<n;i++){const d=Math.abs(nodes[i]-x);if(d<bd){bd=d;bi=i;}}return bi;};
const hingeNodes=new Set();
LAB.hinges.forEach(hg=>{
if(hg.x>1e-4&&hg.x<L-1e-4){
const idx=findNode(hg.x);
if(idx>0&&idx<n-1)hingeNodes.add(idx);
}
});
const vDof=[],thLDof=[],thRDof=[];
let curDof=0;
for(let i=0;i<n;i++){
vDof.push(curDof++);
if(hingeNodes.has(i)){
thLDof.push(curDof++);
thRDof.push(curDof++);
}else{
thLDof.push(curDof);
thRDof.push(curDof);
curDof++;
}
}
const uHDof=curDof++;
const ndof=curDof;
const K=Array.from({length:ndof},()=>new Array(ndof).fill(0));
const F=new Array(ndof).fill(0);
for(let i=0;i<n-1;i++){
const xa=nodes[i],xb=nodes[i+1],h=xb-xa;if(h<1e-6)continue;
const xm=0.5*(xa+xb),c=EI/(h*h*h);
const ke=[[12*c,6*h*c,-12*c,6*h*c],[6*h*c,4*h*h*c,-6*h*c,2*h*h*c],[-12*c,-6*h*c,12*c,-6*h*c],[6*h*c,2*h*h*c,-6*h*c,4*h*h*c]];
const df=[vDof[i],thRDof[i],vDof[i+1],thLDof[i+1]];
for(let r=0;r<4;r++)for(let col=0;col<4;col++)K[df[r]][df[col]]+=ke[r][col];
let qa=0,qb=0;
LAB.dists.forEach(d=>{
if(d.x2-d.x1>1e-5&&xm>=d.x1-1e-6&&xm<=d.x2+1e-6){
qa+=d.q1+(d.q2-d.q1)*(xa-d.x1)/(d.x2-d.x1);
qb+=d.q1+(d.q2-d.q1)*(xb-d.x1)/(d.x2-d.x1);
}
});
if(Math.abs(qa)>1e-9||Math.abs(qb)>1e-9){
const dq=qb-qa;
const fe=[-(qa*h/2+3*dq*h/20),-(qa*h*h/12+dq*h*h/30),-(qa*h/2+7*dq*h/20),+(qa*h*h/12+dq*h*h/20)];
for(let r=0;r<4;r++)F[df[r]]+=fe[r];
}
}
LAB.forces.forEach(f=>{const idx=findNode(f.x);F[vDof[idx]]-=f.P;});
LAB.moments.forEach(m=>{const idx=findNode(m.x);F[thRDof[idx]]-=m.M;});
const fixed=new Set(),supNodes=new Map(),springK=new Map(),colNodes=new Map();
let hasBeamHLock=false,hasColH=false;
LAB.supports.forEach(s=>{
const idx=findNode(s.x);
if(!supNodes.has(idx))supNodes.set(idx,[]);
supNodes.get(idx).push(s);
if(s.type==='mola'){
const kv=Math.max(1e-3,Number(s.k)||5000);
K[vDof[idx]][vDof[idx]]+=kv;
springK.set(idx,(springK.get(idx)||0)+kv);
}else{
fixed.add(vDof[idx]);
if(s.type==='pino'||s.type==='engaste')hasBeamHLock=true;
if(s.type==='engaste'){fixed.add(thLDof[idx]);fixed.add(thRDof[idx]);}
}
});
LAB.columns.forEach(col=>{
const idx=findNode(col.x);
if(!colNodes.has(idx))colNodes.set(idx,[]);
colNodes.get(idx).push(col);
fixed.add(vDof[idx]);
const h=Math.max(0.5,Number(col.h)||3),EIp=Math.max(100,Number(col.EIp)||30000);
const Hf=Number(col.H)||0,wl=Number(col.w)||0;
F[uHDof]+=Hf;
const thD=thRDof[idx];
if(col.type==='eng'){
hasColH=true;
const kHH=12*EIp/(h*h*h),kHt=6*EIp/(h*h),ktt=4*EIp/h;
K[uHDof][uHDof]+=kHH;K[uHDof][thD]+=kHt;K[thD][uHDof]+=kHt;K[thD][thD]+=ktt;
if(Math.abs(wl)>1e-9){F[uHDof]+=wl*h/2;F[thD]+=wl*h*h/12;}
}else if(col.type==='pino'){
hasColH=true;
const kHH=3*EIp/(h*h*h),kHt=3*EIp/(h*h),ktt=3*EIp/h;
K[uHDof][uHDof]+=kHH;K[uHDof][thD]+=kHt;K[thD][uHDof]+=kHt;K[thD][thD]+=ktt;
if(Math.abs(wl)>1e-9){F[uHDof]+=5*wl*h/8;F[thD]+=wl*h*h/8;}
}else{
if(Math.abs(wl)>1e-9){F[uHDof]+=wl*h/2;}
}
});
const hasHorizLoad=LAB.columns.some(c=>Math.abs(Number(c.H)||0)>1e-6||Math.abs(Number(c.w)||0)>1e-6);
if(!hasBeamHLock&&!hasColH&&hasHorizLoad)return{ok:false,nodes,reason:'horiz'};
if(hasBeamHLock||!hasColH)fixed.add(uHDof);
const free=[];for(let i=0;i<ndof;i++)if(!fixed.has(i))free.push(i);
const u=new Array(ndof).fill(0);
if(free.length){
const Kf=free.map(r=>free.map(c=>K[r][c]));
const Ff=free.map(r=>F[r]);
const uf=solveLinearSys(Kf,Ff);
if(!uf)return{ok:false,nodes};
free.forEach((dof,i)=>u[dof]=uf[i]);
}
const R=new Array(ndof).fill(0);
for(let r=0;r<ndof;r++){let s=0;for(let c=0;c<ndof;c++)s+=K[r][c]*u[c];R[r]=s-F[r];}
const reacs=[];
const allVNodes=new Set([...supNodes.keys(),...colNodes.keys()]);
allVNodes.forEach(idx=>{
const x=nodes[idx],sList=supNodes.get(idx)||[],cList=colNodes.get(idx)||[];
const isFixedV=fixed.has(vDof[idx]),kSum=springK.get(idx)||0;
const Ry=isFixedV?R[vDof[idx]]:(-kSum*u[vDof[idx]]);
const hasEng=sList.some(s=>s.type==='engaste');
const isSpringOnly=!isFixedV&&kSum>0&&cList.length===0;
const isColOnly=sList.length===0&&cList.length>0;
const Rm=hasEng?(R[thLDof[idx]]+(thRDof[idx]!==thLDof[idx]?R[thRDof[idx]]:0)):0;
reacs.push({x,idx,Ry,Rm,hasEng,isSpringOnly,isColOnly,kSum,uMm:-u[vDof[idx]]*1000,types:[...sList.map(s=>s.type),...cList.map(c=>'pilar('+c.type+')')]});
});
reacs.sort((a,b)=>a.x-b.x);
const colRes=LAB.columns.map(col=>{
const idx=findNode(col.x),h=Math.max(0.5,Number(col.h)||3),EIp=Math.max(100,Number(col.EIp)||30000);
const wl=Number(col.w)||0,uH=u[uHDof],th=u[thRDof[idx]],Ry=R[vDof[idx]];
let Fh=0,Mtop=0,Mbase=0;
if(col.type==='eng'){
Fh=(12*EIp/(h*h*h))*uH+(6*EIp/(h*h))*th-wl*h/2;
Mtop=(6*EIp/(h*h))*uH+(4*EIp/h)*th-wl*h*h/12;
Mbase=(6*EIp/(h*h))*uH+(2*EIp/h)*th+wl*h*h/12;
}else if(col.type==='pino'){
Fh=(3*EIp/(h*h*h))*uH+(3*EIp/(h*h))*th-5*wl*h/8;
Mtop=(3*EIp/(h*h))*uH+(3*EIp/h)*th-wl*h*h/8;
Mbase=0;
}else{
Fh=-wl*h/2;Mtop=0;Mbase=0;
}
const FhBase=-(Fh+wl*h);
return{id:col.id,x:col.x,h,type:col.type,H:Number(col.H)||0,w:wl,N:-Ry,Ry,Fh,FhBase,Mtop,Mbase,uHMm:uH*1000};
});
return{ok:true,nodes,u,R,reacs,colRes,baseNodes,vDof,thLDof,thRDof,hingeNodes,uHMm:u[uHDof]*1000};
}
