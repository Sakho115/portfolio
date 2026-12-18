import{j as a,c as R,S as kt,P as Fe,M as Ut,a as Qt,o as Zt}from"./index-fMlhvnyD.js";import{a as m,s as ze,h as jt,A as Nt,t as Jt,S as ea}from"./lucide-3mGMSRRn.js";import{a as pe,b as ta,c as aa}from"./storyContent-CNLQpE7a.js";import{i as sa,r as Ye,f as ge,a as St,p as na,b as je,c as At,e as ra,t as et,g as ke,h as ia,j as Re,k as Et,l as tt,M as Ae,n as oa,o as Me,q as fe,s as Le,u as la,v as me,D as ca,w as da,x as oe,y as pa,W as ha,z as ua,B as ma,C as fa,E as Tt,F as Ct,G as Mt,H as Rt,I as xa,J as De,K as ga,N as ba,O as va,P as ya,Q as wa,R as ka,S as ja,T as Na,U as Sa,V as Aa,X as Ea,Y as Ta,Z as Ca,L as Ma,d as Ra,m as b,A as Pt}from"./react-DUY_UVlJ.js";import{E as Pa}from"./EditorialSection-1WxoF0L_.js";import"./vendor-B3vSinCt.js";const Da=(t,e,s)=>{const n=e-t;return((s-t)%n+n)%n+t};function Dt(t,e){return sa(t)?t[Da(0,t.length,e)]:t}class Oa{constructor(e){this.stop=()=>{for(const s of this.animations)s.stop()},this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){const s=this.animations.map(n=>n.attachTimeline(e));return()=>{s.forEach((n,r)=>{n&&n(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){for(const s of this.animations)s.time=e}get speed(){return this.getAll("speed")}set speed(e){for(const s of this.animations)s.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return at(this.animations,"duration")}get iterationDuration(){return at(this.animations,"iterationDuration")}play(){for(const e of this.animations)e.play()}pause(){for(const e of this.animations)e.pause()}cancel(){for(const e of this.animations)e.cancel()}complete(){for(const e of this.animations)e.complete()}}function at(t,e){let s=0;for(let n=0;n<t.length;n++){const r=t[n][e];r!==null&&r>s&&(s=r)}return s}class st extends Oa{then(e,s){return this.finished.finally(e).then(()=>{})}}const qe=[];function Ia(t){Ot(t),qe.unshift(t)}function Ot(t){Ye(qe,t)}function Ba(t){return qe.find(e=>e.test(t))}function It(t,e,s={},n){const r=[],{velocity:i,path:o}=s,l=s.reduceMotion??n?.shouldReduceMotion;o?.animateValues&&n&&(e={...e},o.animateValues(t,e,s,0,r));for(const d in e){if(d==="transition"||d==="transitionEnd")continue;const p=e[d];if(p===void 0)continue;const h=t(d),u=h.get();if(u!==void 0&&!h.isAnimating()&&!Array.isArray(p)&&p===u&&!i){ge.update(()=>h.set(p));continue}h.run(St(d,h,p,l&&na.has(d)?{type:!1}:s,n)),h.animation&&r.push(h.animation)}const{transitionEnd:c}=e;if(c){const d=()=>ge.update(()=>{for(const p in c)t(p).set(c[p])});r.length?Promise.all(r).then(d):d()}return r}function Bt(t,e,s,n,r){let i,o=!1;const l=It(c=>{let d=i?.[c]??t.get(e,c);if(!d){let p;if(!r){const h=s[c];p=za(h)??t.read(e,c,h)}d=je(p,{owner:r}),o?t(e,{[c]:d}):(i||(i={}))[c]=d}return d},s,n,r);return o=!0,i&&t(e,i),l}function za(t){const e=Array.isArray(t)?t[0]:void 0;return e===null?void 0:e}function He(t){return At(t)&&"ownerSVGElement"in t}class La{constructor(e=ge.render){this.step=e,this.values=new Map,this.pending=[],this.numPending=0,this.flush=()=>{const{pending:s,numPending:n}=this;this.numPending=0;for(let r=0;r<n;r++)s[r]()}}set(e,s,n,r){if(this.values.get(e)?.onRemove(),r)for(const c of this.values.values())c.value===r&&(n=c.render);const i=()=>n&&this.schedule(n);s.get()!==void 0&&i();const o=s.on("change",i),l=()=>{o(),n&&!r&&this.cancel(n),this.values.get(e)?.onRemove===l&&this.values.delete(e)};return this.values.set(e,{value:s,render:r?void 0:n,onRemove:l}),l}get(e){return this.values.get(e)?.value}release(){const e=new Map;return this.values.forEach((s,n)=>{e.set(n,s.value),s.onRemove()}),this.transformKeys=this.transformValues=void 0,e}schedule(e){const{pending:s,numPending:n}=this;for(let r=0;r<n;r++)if(s[r]===e)return;n||this.step(this.flush),s[this.numPending++]=e}cancel(e){const{pending:s}=this;for(let n=0;n<this.numPending;n++)if(s[n]===e){s[n]=s[--this.numPending];return}}}function $e(t,{step:e,...s}={}){const n=new WeakMap;return Object.assign((i,o)=>{const l=n.get(i)??new La(e);n.set(i,l);const c=[];for(const d in o){const p=o[d],h=t(i,l,d,p);c.push(h)}return()=>{for(const d of c)d()}},s,{get:(i,o)=>n.get(i)?.get(o),flush:i=>n.get(i)?.flush(),state:i=>n.get(i)})}function Va(t){let e="";const{transformKeys:s=[],transformValues:n={}}=t;for(let i=0;i<s.length;i++){const o=s[i],l=n[o].getCurrent();l!==void 0&&(ra(o,l)||(e+=(e&&" ")+et(o,l)))}const r=t.get("pathRotation")?.get();return r&&(e+=(e&&" ")+et("rotate",r)),e||"none"}const zt=new Set(["originX","originY","originZ"]),Oe=(t,e)=>Me(t.get(e)?.get(),fe[e]),We=(t,e,s,n)=>{let r,i;if(ke.has(s)){if(s!=="pathRotation"){const o=e.transformKeys??(e.transformKeys=[]);(e.transformValues??(e.transformValues={}))[s]=n,o.includes(s)||(o.push(s),o.sort((l,c)=>tt.indexOf(l)-tt.indexOf(c)))}e.get("transform")||(!Et(t)&&!e.get("transformBox")&&We(t,e,"transformBox",new Ae("fill-box")),e.set("transform",new Ae("none"),()=>{oa.get(t)?.check(),t.style.transform=Va(e)})),i=e.get("transform")}else zt.has(s)?(e.get("transformOrigin")||e.set("transformOrigin",new Ae(""),()=>{const o=Oe(e,"originX")??"50%",l=Oe(e,"originY")??"50%",c=Oe(e,"originZ")??0;t.style.transformOrigin=`${o} ${l} ${c}`}),i=e.get("transformOrigin")):Re(s)?r=()=>{t.style.setProperty(s,n.getCurrent())}:r=()=>{t.style[s]=Me(n.getCurrent(),fe[s])};return e.set(s,n,r,i)},Fa=t=>Et(t)||He(t),Lt=(t,e)=>{if(ke.has(e))return ia(t,e);const s=getComputedStyle(t),n=Re(e)?s.getPropertyValue(e):s[e];return typeof n=="string"&&n.trim()||0},Ya=$e(We,{test:Fa,read:Lt});function qa(t,e){if(!(e in t))return!1;const s=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t),e)||Object.getOwnPropertyDescriptor(t,e);return s&&typeof s.set=="function"}const nt=(t,e,s,n,r=s)=>{const i=qa(t,r);!i&&(r.startsWith("data")||r.startsWith("aria"))&&(r=Le(r));const o=fe[s]||fe[r],l=i?()=>{t[r]=Me(n.get(),fe[s])}:()=>{const c=Me(n.get(),o);c==null?t.removeAttribute(r):t.setAttribute(r,String(c))};return e.set(s,n,l)};function Ha(t,e,s,n){return ge.render(()=>t.setAttribute("pathLength","1")),s==="pathOffset"?e.set(s,n,()=>{const r=n.get();t.setAttribute("stroke-dashoffset",`${-r}`)}):(e.get("stroke-dasharray")||e.set("stroke-dasharray",new Ae("1 1"),()=>{const r=e.get("pathLength")?.get()??1,i=e.get("pathSpacing")?.get();t.setAttribute("stroke-dasharray",`${r} ${i??1-Number(r)}`)}),e.set(s,n,void 0,e.get("stroke-dasharray")))}const $a=(t,e,s,n)=>s.startsWith("path")&&!ke.has(s)?Ha(t,e,s,n):s.startsWith("attr")?nt(t,e,s,n,Vt(s)):s==="d"?e.set(s,n,()=>{const i=n.get()?.replace(/path\(|["')]/g,"");i===void 0?t.removeAttribute(s):t.setAttribute(s,i)}):(ke.has(s)||zt.has(s)||Re(s)||s in t.style?We:nt)(t,e,s,n),Wa=(t,e)=>ke.has(e)?fe[e]?.default||0:Re(e)||la.includes(e)?Lt(t,e)||t.getAttribute(Le(e))||0:(e=Vt(e),t.getAttribute(Le(e))??t.getAttribute(e)??void 0),Xa=$e($a,{test:He,read:Wa});function Vt(t){return t.replace(/^attr([A-Z])/,(e,s)=>s.toLowerCase())}const Ka={},_a=t=>He(t)?Xa:Ya;class Ga{constructor(e,s){this.effect=e,this.current=s,this.KeyframeResolver=ca}getValue(e){return this.effect.get(this.current,e)}readValue(e,s){return this.effect.read(this.current,e,s)}render(){this.effect.flush(this.current)}measureViewportBox(){return da(this.current)}getProps(){return Ka}}function Ua(t,e,s,n){if(me.current?.track(t),n)return It(i=>n.getValue(i,null),e,s,n);const r=_a(t);return Bt(r,t,e,s,new Ga(r,t))}const Qa=$e((t,e,s,n)=>e.set(s,n,()=>{t[s]=n.get()}),{test:t=>At(t),read:(t,e)=>{const s=t[e];return typeof s=="string"||typeof s=="number"?s:void 0}});function Ft(t,e,s){const n=oe(t)?t:je(t);return n.run(St("",n,e,s)),n.animation}const Ne=t=>typeof t=="number"?t:parseFloat(t);function Za(...t){const e=!Array.isArray(t[0]),s=e?0:-1,n=t[0+s],r=t[1+s],i=t[2+s],o=t[3+s],l=pa(r,i,o);return e?l(n):l}const we=new Set,rt=({timestamp:t})=>{we.forEach(e=>e.tick(t))};class Ja extends ha{constructor(e){super(),this.state="idle",this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=e,this.factory=e.type,this.generator=this.factory(e);const{driver:s}=e;s&&(this.driver=s(n=>this.tick(n))),this.startTime=this.now(),this.state="running",this.driver?this.driver.start():(we.size||ge.update(rt,!0),we.add(this))}setTarget(e,s){this.nextTarget=e,this.nextVelocity=s,this.hasNextTarget=!0}retarget(e,s){const{options:n,generator:r}=this;n.keyframes=e,n.velocity=s,this.startTime=this.now(),this.currentTime=0,r.retarget?r.retarget(e,s):this.generator=this.factory(n)}tick(e){const{options:s,hasNextTarget:n}=this,{delay:r=0,onUpdate:i,onPlay:o}=s;this.started||(this.startTime=ua(this.startTime,e));const l=Math.round(e-this.startTime)-r,c=this.currentTime=Math.max(0,l),d=this.generator.next(c),p=l<0?s.keyframes[0]:d.value;if(n){this.hasNextTarget=!1;const{keyframes:h}=s;h[0]=p,h[1]=this.nextTarget,this.retarget(h,this.nextVelocity??this.getGeneratorVelocity())}(n||!this.started)&&(this.started=!0,o?.()),this.state==="running"&&(i?.(p),d.done&&l>=0&&!n&&!this.hasNextTarget&&this.state==="running"&&(this.notifyFinished(),this.teardown(),this.state="finished",s.onComplete?.()))}getGeneratorVelocity(){return ma(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():fa.now()}teardown(){this.state="idle",this.driver?this.driver.stop():(we.delete(this),we.size||Tt(rt))}}function es(t,e,s){const n=t.get();let r=null,i;const o=typeof n=="string"?n.replace(/[\d.-]/g,""):void 0,l=p=>i(o?p+o:p),c=()=>t.events.animationStart?.notify(),d=()=>{r&&(r.stop(),r=null),t.animation=void 0};if(t.attach((p,h)=>{i=h;const u=Ne(p);if(r?.state==="running"){r.setTarget(u,s.velocity);return}const f=Ne(t.get()),g=r?r.getGeneratorVelocity():t.getVelocity();if(d(),f===u)return;const x={keyframes:[f,u],velocity:g,restDelta:.001,restSpeed:.01,...s,onUpdate:l},w=r=new Ja({...x,onPlay:c});t.animation=w,w.then(()=>{r===w&&(r=null,t.animation=void 0,t.events.animationComplete?.notify())})},d),oe(e)){let p=s.skipInitialAnimation===!0;const h=x=>{p?(p=!1,t.jump(it(x,o),!1)):t.set(it(x,o))},u=e.on("change",h),f=e.get();Ne(f)-Ne(t.get())&&h(f);const g=t.on("destroy",u);return()=>{u(),g(),d()}}return d}function it(t,e){return e?t+e:t}function ts(t,e,s){return es(t,e,{...s,type:Ct})}function F(t){const e=Mt(()=>je(t)),{isStatic:s}=m.useContext(Rt);if(s){const[,n]=m.useState(t);m.useEffect(()=>e.on("change",n),[])}return e}function Xe(t,e){const s=F(e()),n=()=>s.set(e());return n(),xa(()=>{const r=()=>ge.preRender(n,!1,!0),i=t.map(o=>o.on("change",r));return n(),()=>{i.forEach(o=>o()),Tt(n)}}),s}function Ee(t,...e){const s=t.length;function n(){let r="";for(let i=0;i<s;i++){r+=t[i];const o=e[i];o&&(r+=oe(o)?o.get():o)}return r}return Xe(e.filter(oe),n)}function Yt(t){De.current=[],t();const e=Xe(De.current,t);return De.current=void 0,e}function as(t,e,s){const{isStatic:n}=m.useContext(Rt),r=()=>oe(t)?t.get():t;if(n)return Yt(r);const i=F(r());return m.useInsertionEffect(()=>s(i,t,e),[i,JSON.stringify(e)]),i}function Z(t,e={}){return as(t,e,ts)}function W(t,e,s,n){if(typeof t=="function")return Yt(t);const i=typeof e=="function"?e:Za(e,s,n),o=Array.isArray(t)?ot(t,i):ot([t],([c])=>i(c)),l=Array.isArray(t)?void 0:t.accelerate;return l&&!l.isTransformed&&typeof e!="function"&&Array.isArray(s)&&n?.clamp!==!1&&(o.accelerate={...l,times:[0,...e,1],keyframes:[s[0],...s,s[s.length-1]],isTransformed:!0}),o}function ot(t,e){const s=Mt(()=>[]);return Xe(t,()=>{s.length=0;const n=t.length;for(let r=0;r<n;r++)s[r]=t[r].get();return e(s)})}function ss(){!ga.current&&ba();const[t]=m.useState(va.current);return t}function Ke(t){return typeof t=="object"&&!Array.isArray(t)}function qt(t,e,s,n){return t==null?[]:typeof t=="string"&&Ke(e)?ya(t,s,n):t instanceof NodeList?Array.from(t):Array.isArray(t)?t.filter(r=>r!=null):[t]}function ns(t,e,s){return t*(e+1)+s*e}function Ht(t,e){if(e.has(t))return e.get(t);const[,s,n]=t.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(s)?Math.max(0,e.get(s)+parseFloat(n)):void 0}function rs(t,e,s,n){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,t+parseFloat(e)):e==="<"?s:e.startsWith("<")?Math.max(0,s+parseFloat(e.slice(1))):Ht(e,n)??t}function is(t,e,s){for(let n=0;n<t.length;n++){const r=t[n];r.at>e&&r.at<s&&(Ye(t,r),n--)}}function os(t,e,s,n,r,i){is(t,r,i);for(let o=0;o<e.length;o++)t.push({value:e[o],at:wa(r,i,n[o]),easing:Dt(s,o)})}function ls(t,e,s=0){const n=e+1+e*s;for(let r=0;r<t.length;r++)t[r]=t[r]/n}function cs(t,e){return t.at===e.at?t.value===null?1:e.value===null?-1:0:t.at-e.at}const ds="easeInOut",ps=20;function hs(t,{defaultTransition:e={},...s}={},n,r,i){const o=e.duration||.3,l=new Map,c=new Map,d={},p=new Map;let h=0,u=0,f=0;const g=(k,j)=>{let E=j;const C=A=>typeof A=="number"?j+A:rs(u,A,h,p);for(let A=0;A<k.length;A++){const N=k[A];if(typeof N=="string"){p.set(N,u);continue}else if(!Array.isArray(N)){const B=N.at===void 0?u:C(N.at);"sequence"in N?(h=u=B,u=g(N.sequence,B),h=B,E=Math.max(E,u)):p.set(N.name,B);continue}let[D,O,z={}]=N;z.at!==void 0&&(u=C(z.at));let S=0;const I=(B,X,q,U=0,ee=0)=>{const T=us(B),{delay:K=0,times:y=ka(T),type:ne=e.type||"keyframes",repeat:_,repeatType:Q,repeatDelay:re=0,...ie}=X;let{ease:L=e.ease||"easeOut",duration:V}=X;q.mixer||(q.mixer=X.mixer);const v=typeof K=="function"?K(U,ee):K,M=T.length,le=Aa(ne)?ne:r?.[ne||"keyframes"];if(M<=2&&le){let H=100;if(M===2&&xs(T)){const ve=T[1]-T[0];H=Math.abs(ve)}const $={...e,...ie};V!==void 0&&($.duration=Ea(V));const de=ja($,H,le);L=de.ease,V=de.duration}V??(V=o);const ce=u+v;y.length===1&&y[0]===0&&(y[1]=1);const P=y.length-T.length;if(P>0&&Na(y,P),T.length===1&&T.unshift(null),_&&_<ps){const H=V>0?re/V:0;V=ns(V,_,re);const $=[...T],de=[...y];L=Array.isArray(L)?[...L]:[L];const ve=[...L],_e=Q==="reverse"||Q==="mirror";let Ge=$,Ue=ve;_e&&(Ge=[...$].reverse(),Q==="reverse"&&(Ue=[...ve].reverse().map(ae=>typeof ae=="function"?Sa(ae):ae)));for(let ae=0;ae<_;ae++){const Qe=_e&&ae%2===0,Ze=Qe?Ge:$,Gt=Qe?Ue:ve,Je=(ae+1)*(1+H);H>0&&(T.push(T[T.length-1]),y.push(Je),L.push("linear")),T.push(...Ze);for(let ye=0;ye<Ze.length;ye++)y.push(de[ye]+Je),L.push(ye===0?"linear":Dt(Gt,ye-1))}ls(y,_,H)}const te=ce+V;os(q,T,L,y,ce,te),S=Math.max(v+V,S),f=Math.max(te,f)};if(oe(D)){const B=lt(D,c);I(O,z,ct("default",B))}else{const B=qt(D,O,n,d),X=B.length;for(let q=0;q<X;q++){O=O,z=z;const U=B[q],ee=lt(U,c);for(const T in O)I(O[T],ms(z,T),ct(T,ee),q,X)}}h=u,u+=S,E=Math.max(E,u)}return E};g(t,0),i&&(i.duration=f,i.labels=p);const{type:x,...w}=e;return c.forEach((k,j)=>{for(const E in k){const C=k[E];C.sort(cs);const A=[],N=[],D=[];for(let z=0;z<C.length;z++){const{at:S,value:I,easing:B}=C[z];A.push(I),N.push(Ta(0,f,S)),D.push(B||"easeOut")}N[0]!==0&&(N.unshift(0),A.unshift(A[0]),D.unshift(ds)),N[N.length-1]!==1&&(N.push(1),A.push(null)),l.has(j)||l.set(j,{keyframes:{},transition:{}});const O=l.get(j);O.keyframes[E]=A,O.transition[E]={...w,duration:f,ease:D,times:N,mixer:C.mixer||e.mixer,...s}}}),l}function lt(t,e){return!e.has(t)&&e.set(t,{}),e.get(t)}function ct(t,e){return e[t]||(e[t]=[]),e[t]}function us(t){return Array.isArray(t)?t:[t]}function ms(t,e){return t&&t[e]?{...t,...t[e]}:{...t}}const fs=t=>typeof t=="number",xs=t=>t.every(fs);function gs(t,e){return oe(t)||typeof t=="number"||typeof t=="string"&&!Ke(e)}function $t(t,e,s,n){const r=[];if(gs(t,e))r.push(Ft(t,Ke(e)&&e.default||e,s&&(s.default||s)));else{if(t==null)return r;const i=qt(t,e,n),o=i.length;for(let l=0;l<o;l++){const c=i[l],d={...s};"delay"in d&&typeof d.delay=="function"&&(d.delay=d.delay(l,o)),c instanceof Element?r.push(...Ua(c,e,d,Ca.get(c))):r.push(...Bt(Ba(c)??Qa,c,e,d))}}return r}function bs(t,e,s,n){const r=[],i=t.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){const d=c[0],p=je(0);return p.on("change",d),c.length===1?[p,[0,1]]:c.length===2?[p,[0,1],c[1]]:[p,c[1],c[2]]}return c}),o=hs(i,e,s,{spring:Ct},n),l=e?.reduceMotion??e?.defaultTransition?.reduceMotion;return o.forEach(({keyframes:c,transition:d},p)=>{r.push(...$t(p,c,{...d,reduceMotion:l}))}),r}let dt=0;function he({repeat:t=0,repeatDelay:e=0,repeatType:s="loop",delay:n=0},r,i,o){const l=r+e,c=o===void 0;if(c){const d=Math.max(0,i-n);o=l&&d>0?Math.min(t,Math.ceil(d/l-1e-9)-1):0,i=Math.min(d-o*l,r)}return s!=="loop"&&o%2&&(i=r-i),[o,c?i:n+o*l+i]}function vs(t,e){const s=[...t],n=typeof s[0]=="function"?Math.max(1,s.length-1):2;return s[n]={...s[n],at:e},s}const pt=(t,e)=>e===void 0?t:{name:t,at:e};function ht(t){t.pause(),t.time=0,t.stop()}class xe{constructor(e=[],s={},n){this.options=s,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=me.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},this.isPaused=s.autoplay===!1,this.newFinished(),e.forEach(r=>this.add(r)),n?(this.isDirty=!1,this.isWrapped=!0,this.group=new st(n),this.watch()):(this.invalidate(),this.flush())}add(e,s){return e instanceof xe&&e.adopt(this),this.push({item:e,at:s})}call(e,s){return this.push({item:e,at:s,marker:{name:"_m"+dt++,time:0,callback:e}})}addPause(e,s){return this.push({item:s||{},at:e,marker:{name:"_m"+dt++,time:0,callback:s,pause:!0}})}move(e,s){return this.entries.forEach(n=>{n.item===e&&(n.at=s)}),this.invalidate()}remove(e){return e instanceof xe&&(e.parent=void 0),this.entries=this.entries.filter(s=>s.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){const s=this.resolve(e),n=this.iterationDuration,r=this.time,[i]=he(this.options,n,r),o=he(this.options,n,s,i)[1],l=Math.abs(this.speed);return this.speed=o<r?-l:l,this.stopAt=s,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,s){return this.finished.then(e,s)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(ht(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){const e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;const s=this.group;let n=0;s&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),s.cancel()):(n=s.animations.length?s.time:0,ht(s)),this.isRebuilding=!1);const{defaultTransition:r,onComplete:i,onUpdate:o,onRepeat:l,onReverseComplete:c,autoplay:d,scope:p,...h}=this.options,u={};p?.reduceMotion!==void 0&&(u.reduceMotion=p.reduceMotion),p?.skipAnimations!==void 0&&(u.skipAnimations=p.skipAnimations),Object.assign(u,h);const f=new Map,g={},x=me.current;me.current=this.motionScope;let w;try{w=bs(this.toSequence(f),{defaultTransition:r,...u},p,g)}finally{me.current=x}const k=g.labels;let j=u.duration??g.duration;const E=g.duration?j/g.duration:1;if(k.forEach((S,I)=>k.set(I,S*E)),this.markers=[],f.forEach((S,I)=>{S.time=k.get(I),k.delete(I),j=Math.max(j,S.time),this.markers.push(S)}),this.markers.sort((S,I)=>S.time-I.time),this.labels=k,this.totalDuration=j,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||l){const S=this.clock=je(0);S.on("change",I=>S===this.clock&&this.onClock(I)),w.unshift(this.clockAnimation=Ft(S,[0,j],{...u,duration:j,ease:"linear"}))}const C=this.group=new st(w),{delay:A=0,repeat:N=0,repeatDelay:D=0}=this.options,[O,z]=he(this.options,e,n);n>A&&(n=he(this.options,j,Math.min(z,j),O)[1]),this.isDone&&n<A+(N+1)*(j+D)-D&&this.newFinished(),this.scrollTimeline?this.detachScroll=C.attachTimeline(this.scrollTimeline):(C.speed=this.playbackSpeed,this.isPaused&&C.pause(),n&&(C.time=n)),this.repeatIndex=this.currentRepeat(),this.prevTime=n||-1,this.watch()}toSequence(e){return this.entries.map(({item:s,at:n,marker:r})=>r?(e.set(r.name,r),pt(r.name,n)):s instanceof xe?{sequence:s.toSequence(e),at:n}:typeof s=="string"?pt(s,n):n===void 0?s:Array.isArray(s)?vs(s,n):{...s,at:n})}resolve(e){return this.flush(),typeof e=="number"?e:Ht(e,this.labels)??this.time}currentRepeat(){return he(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let s=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;const{onUpdate:n,onRepeat:r,repeatType:i="loop"}=this.options;n?.(e);const o=this.currentRepeat(),l=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){const c=this.speed>0==(i==="loop"||!(this.repeatIndex%2)),d=c?this.totalDuration:0;if(this.cross(s,d))return;this.repeatIndex+=l,r?.(),s=i==="loop"?c?-1:1/0:d}this.cross(s,e)}cross(e,s){if(e===s)return;const n=s>e,r=o=>n?o>e&&o<=s:o<e&&o>=s,i=n?this.markers:[...this.markers].reverse();for(const o of i)if(r(o.time)&&(o.callback?.(n?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=he(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){const e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;const{onComplete:s,onReverseComplete:n}=this.options,r=this.speed<0&&n||s,i=this.resolveFinished;r?.(),i()})}newFinished(){this.isDone=!1,this.finished=new Promise(n=>{this.resolveFinished=n});const{scope:e}=this.options,s=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{s?.(),e&&Ye(e.animations,this)})}}function ys(t){return Array.isArray(t)&&t.some(e=>Array.isArray(e)||e?.sequence)}function ws(t={}){const{scope:e,reduceMotion:s,skipAnimations:n}=t;function r(i,o,l){const c=me.current?.transition,d={};s!==void 0&&(d.reduceMotion=s),n!==void 0&&(d.skipAnimations=n);let p;if(ys(i)){const h={...d,...o,scope:e};c&&(h.defaultTransition={...c,...h.defaultTransition}),h.reduceMotion=o?.reduceMotion??h.defaultTransition?.reduceMotion??s,p=new xe(i,h)}else{const{onComplete:h,...u}=l||{},f={...d,...c,...u},{onUpdate:g}=u,x=typeof i=="number"||typeof i=="string"&&(typeof o=="string"||Array.isArray(o))?[g||(()=>{}),Array.isArray(o)?o:[i,o],{...f,onUpdate:void 0}]:[i,o,f];p=new xe([x],{...d,onComplete:h,scope:e},$t(i,o,f,e))}return p}return r}const Ve=Object.assign(ws(),{addEffect:Ia,removeEffect:Ot}),Pe=(...t)=>t.filter(Boolean).join(" "),J=[.16,1,.3,1],ue={delays:{nav:0,first:.1,last:.25,portrait:.4,book:.6,pad:.7,intro:.8,socials:1.15},letterStagger:.055,depth:{portrait:14,first:6,last:9},letter:{perCharacter:.075,pauseAfterPunctuation:.36,beforeSeal:1.4,press:.8,sealHold:4.8},bookTilt:14,bookOpen:34,bookCycle:3.6,spotlight:{radius:145,readyAfter:2.1},cursor:{dot:10,ring:44,disc:72,readLabel:"Open"}},ks={drawAt:.08,drawDuration:.65,floodAt:.58,floodDuration:.55,openAt:1.15,openDuration:.8,fontTimeout:1},Te={finePointer:"(hover: hover) and (pointer: fine)",composition:"(min-width: 1024px) and (min-aspect-ratio: 5/4)",reducedMotion:"(prefers-reduced-motion: reduce)"},js={eyebrow:"",greeting:"",stamp:"",postmark:"",seal:"",sealing:"",messages:[],counter:""},Wt=m.createContext(null),G=()=>{const t=m.useContext(Wt);if(!t)throw new Error("StoryHero parts must render inside <StoryHero>");return t},se=()=>{const{REDUCED:t}=G(),e=ss();return t??e},Xt=m.createContext(!0),be=()=>m.useContext(Xt),Kt=m.createContext(!0),_t=()=>m.useContext(Kt),Ce=t=>{const e=m.useCallback(s=>{const n=window.matchMedia(t);return n.addEventListener("change",s),()=>n.removeEventListener("change",s)},[t]);return m.useSyncExternalStore(e,()=>window.matchMedia(t).matches,()=>!1)},Y=(t,e,s=1)=>t?{duration:0}:{delay:e,duration:s,ease:J},Ns=t=>a.jsxs("svg",{width:"0",height:"0","aria-hidden":!0,focusable:"false",className:"absolute",...t,children:[a.jsxs("filter",{id:"ea-ink-duotone",colorInterpolationFilters:"sRGB",children:[a.jsx("feColorMatrix",{type:"matrix",values:"0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"}),a.jsxs("feComponentTransfer",{children:[a.jsx("feFuncR",{type:"table",tableValues:"0.095 0.28 0.659 0.976"}),a.jsx("feFuncG",{type:"table",tableValues:"0.078 0.21 0.157 0.957"}),a.jsx("feFuncB",{type:"table",tableValues:"0.075 0.19 0.169 0.914"})]})]}),a.jsxs("filter",{id:"ea-ink-outline",children:[a.jsx("feMorphology",{in:"SourceAlpha",operator:"erode",radius:"2",result:"inside"}),a.jsx("feComposite",{in:"SourceGraphic",in2:"inside",operator:"out"})]})]}),Ss=t=>{const e=Array.from({length:20},(s,n)=>({x:20+n%5*15,y:84+Math.floor(n/5)*11,marked:n===12}));return a.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...t,children:[a.jsx("rect",{width:"100",height:"139",fill:"#EFE4D2"}),e.map(s=>a.jsx("circle",{cx:s.x,cy:s.y,r:s.marked?5:3.4,fill:s.marked?"#7A1E20":"#CBB39B"},`${s.x}-${s.y}`))]})},As=t=>a.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...t,children:[a.jsx("rect",{width:"100",height:"139",fill:"#181213"}),a.jsx("circle",{cx:"70",cy:"86",r:"30",fill:"#7A1E20",fillOpacity:"0.28"}),a.jsx("circle",{cx:"70",cy:"86",r:"14",fill:"#A8282B",fillOpacity:"0.45"}),a.jsx("rect",{x:"12",y:"112",width:"56",height:"10",rx:"1.5",fill:"#2B1113"}),a.jsx("rect",{x:"18",y:"102",width:"46",height:"10",rx:"1.5",fill:"#4A1217"}),a.jsx("rect",{x:"14",y:"92",width:"40",height:"10",rx:"1.5",fill:"#C9B6A4",fillOpacity:"0.35"}),a.jsx("rect",{x:"0",y:"122",width:"100",height:"17",fill:"#0E0A0B"})]}),Es=t=>a.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...t,children:[a.jsx("rect",{width:"100",height:"139",fill:"#2B1113"}),a.jsx("circle",{cx:"84",cy:"30",r:"7",fill:"#F9F4E9",fillOpacity:"0.85"}),a.jsx("path",{d:"M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18",fill:"none",stroke:"#A8282B",strokeWidth:"8",strokeLinecap:"round"}),a.jsxs("g",{fill:"#E8DBC7",children:[a.jsx("circle",{cx:"79",cy:"128",r:"1.6"}),a.jsx("circle",{cx:"65",cy:"116",r:"1.6"}),a.jsx("circle",{cx:"73",cy:"100",r:"1.6"}),a.jsx("circle",{cx:"60",cy:"88",r:"1.6"}),a.jsx("circle",{cx:"42",cy:"82",r:"1.6"})]})]}),Ts=t=>a.jsxs("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...t,children:[a.jsx("rect",{width:"100",height:"139",fill:"#EDE0CC"}),a.jsx("circle",{cx:"50",cy:"96",r:"38",fill:"#F6EDE0"}),a.jsx("path",{d:"M20 96a30 30 0 0 1 60 0Z",fill:"#7A1E20",fillOpacity:"0.82"}),a.jsx("rect",{y:"96",width:"100",height:"43",fill:"#DECBB1"}),a.jsx("rect",{x:"14",y:"104",width:"72",height:"2.4",rx:"1.2",fill:"#B5987C"}),a.jsx("rect",{x:"24",y:"112",width:"52",height:"2.4",rx:"1.2",fill:"#B5987C"}),a.jsx("rect",{x:"34",y:"120",width:"32",height:"2.4",rx:"1.2",fill:"#B5987C"})]}),Cs=({label:t,icon:e="right",href:s,disabled:n=!1,onClick:r,className:i})=>{const o=e==="left"?jt:e==="up-right"?ze:Nt,l=Pe("ea-cta",e==="up-right"&&"ea-cta-diagonal",e==="left"&&"ea-cta-back",i),c=a.jsxs(a.Fragment,{children:[e==="left"&&a.jsxs("span",{"aria-hidden":!0,className:"ea-cta-mark",children:[a.jsx(o,{className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),a.jsx(o,{className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]}),a.jsx("span",{className:"ea-cta-label",children:t}),e!=="left"&&a.jsxs("span",{"aria-hidden":!0,className:"ea-cta-mark",children:[a.jsx(o,{className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),a.jsx(o,{className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})]});return s?a.jsx("a",{href:s,className:l,children:c}):a.jsx("button",{type:"button",className:l,disabled:n,onClick:r,children:c})},Ms=(t,e)=>{const s=document.createElement("canvas").getContext("2d");if(!s)return[];const n=getComputedStyle(t),r=n.textTransform==="uppercase"?e.toUpperCase():e;s.font=`${n.fontWeight} 100px ${n.fontFamily}`;const i=o=>s.measureText(o).width;return[...r].map((o,l)=>{const c=r[l+1];return c?(i(o+c)-i(o)-i(c))/100:0})},ut=({text:t,delay:e,from:s,reverse:n=!1})=>{const{MOTION:r}=G(),[i,o]=m.useState([]),l=m.useRef(null),c=se(),d=be(),p=[...t],h=s==="below"?"105%":"-105%";return m.useEffect(()=>{let u=!0;return document.fonts.ready.then(()=>{u&&l.current&&o(Ms(l.current,t))}),()=>{u=!1}},[t]),a.jsx("span",{ref:l,"aria-hidden":!0,className:"inline-block whitespace-nowrap",children:p.map((u,f)=>{const g=n?p.length-1-f:f;return a.jsx("span",{className:"ea-letter-mask inline-block",style:i[f]?{marginRight:`${i[f]}em`}:void 0,children:a.jsx(b.span,{className:"inline-block",initial:{transform:`translateY(${h})`},animate:d?{transform:"translateY(0%)"}:void 0,transition:Y(c,e+g*r.letterStagger,1.05),children:u})},`${u}-${f}`)})})},mt={stiffness:420,damping:34,mass:.5},Rs=t=>t instanceof Element?t.closest(".ea-book-frame")?"read":t.closest("a, button")?"link":"dot":"dot",Ps=()=>{const[t,e]=m.useState("dot"),s=m.useRef(null),n=m.useRef("dot"),r=F(-100),i=F(-100),o=F(0),l=Z(r,mt),c=Z(i,mt),{MOTION:d}=G(),{dot:p,ring:h,disc:u,readLabel:f}=d.cursor;return m.useEffect(()=>{const g=s.current?.parentElement;if(!g)return;const x=k=>{if(k.pointerType!=="mouse"&&k.pointerType!=="pen")return;const j=g.getBoundingClientRect(),E=Rs(k.target);r.set(k.clientX-j.left),i.set(k.clientY-j.top),o.set(1),E!==n.current&&(n.current=E,e(E))},w=()=>o.set(0);return g.addEventListener("pointermove",x,{passive:!0}),g.addEventListener("pointerleave",w),()=>{g.removeEventListener("pointermove",x),g.removeEventListener("pointerleave",w)}},[r,i,o]),a.jsxs("div",{ref:s,"aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-[60] overflow-hidden",children:[a.jsxs(b.div,{className:"absolute top-0 left-0",style:{x:l,y:c,opacity:o},children:[a.jsx(b.div,{className:"border-ea-accent absolute rounded-full border-[1.5px]",style:{width:h,height:h,left:-h/2,top:-h/2},initial:{transform:"scale(0.2)",opacity:0},animate:t==="link"?{transform:"scale(1)",opacity:1}:{transform:"scale(0.2)",opacity:0},transition:{duration:.35,ease:J}}),a.jsx(b.div,{className:"bg-ea-accent text-ea-page absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase",style:{width:u,height:u,left:-u/2,top:-u/2},initial:{transform:"scale(0)",opacity:0},animate:t==="read"?{transform:"scale(1)",opacity:1}:{transform:"scale(0)",opacity:0},transition:{duration:.4,ease:J},children:f})]}),a.jsx(b.div,{className:"absolute top-0 left-0",style:{x:r,y:i,opacity:o},children:a.jsx(b.div,{className:"bg-ea-accent ring-ea-page absolute rounded-full ring-2",style:{width:p,height:p,left:-p/2,top:-p/2},animate:{transform:t==="dot"?"scale(1)":t==="link"?"scale(0.5)":"scale(0)"},transition:{duration:.3,ease:J}})})]})},ft=[.76,0,.24,1],Ie={fromRadius:70,toRadius:760},Ds=({onOpen:t})=>{const{INTRO:e,NAME:s,SPLASH:n}=G(),[r,i]=m.useState(!1),[o,l]=m.useState(!1),c=m.useRef(!1),d=m.useId(),p=F(0),h=W(p,x=>x-1),u=Ee`radial-gradient(circle ${p}px at 50% 50%, transparent ${h}px, #000 ${p}px)`,f=m.useId(),g=m.useCallback(()=>{if(c.current)return;c.current=!0,t();const x=Math.hypot(window.innerWidth,window.innerHeight)/2+24;Ve(p,x,{duration:n.openDuration,ease:ft}).then(()=>l(!0))},[p,t,n.openDuration]);return m.useEffect(()=>{let x=!0;const w=new Promise(k=>window.setTimeout(k,n.fontTimeout*1e3));return Promise.race([document.fonts.ready,w]).then(()=>{x&&i(!0)}),()=>{x=!1}},[n.fontTimeout]),m.useEffect(()=>{if(!r)return;const x=window.setTimeout(g,n.openAt*1e3);return()=>window.clearTimeout(x)},[r,g,n.openAt]),m.useEffect(()=>{if(o)return;const x=document.documentElement,w=x.style.overflow;return x.style.overflow="hidden",window.addEventListener("keydown",g),()=>{x.style.overflow=w,window.removeEventListener("keydown",g)}},[o,g]),o?null:a.jsxs(b.div,{"aria-hidden":!0,className:"ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-[100dvh] w-full flex-col",style:{maskImage:u,WebkitMaskImage:u},onPointerDown:g,children:[a.jsx("div",{className:"ea-wrap flex h-19 shrink-0 items-center pt-5",children:a.jsx(b.p,{className:"text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase",initial:{opacity:0},animate:r?{opacity:1}:void 0,transition:{delay:.15,duration:.7},children:e.roles.map((x,w)=>a.jsxs(m.Fragment,{children:[w>0&&a.jsx("span",{className:"text-ea-accent",children:"/"}),a.jsx("span",{children:x})]},x))})}),a.jsx("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center",children:a.jsxs("svg",{viewBox:"0 23 1000 414",className:"ea-splash-name font-ea-display font-black",children:[a.jsxs("defs",{children:[a.jsx("clipPath",{id:f,children:a.jsx(b.rect,{x:0,y:0,width:1e3,height:440,style:{originX:0},initial:{scaleX:0},animate:r?{scaleX:1}:void 0,transition:{delay:n.drawAt,duration:n.drawDuration,ease:J}})}),a.jsx("clipPath",{id:d,children:a.jsx(b.circle,{cx:0,cy:230,r:Ie.fromRadius,initial:{x:-260,scale:1},animate:r?{x:500,scale:Ie.toRadius/Ie.fromRadius}:void 0,transition:{delay:n.floodAt,duration:n.floodDuration,ease:ft}})})]}),a.jsxs("g",{clipPath:`url(#${f})`,filter:"url(#ea-ink-outline)",textAnchor:"middle",children:[a.jsx("text",{x:500,y:248,fontSize:268,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:s.first.toUpperCase()}),a.jsx("text",{x:500,y:412,fontSize:146,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:s.last.toUpperCase()})]}),a.jsxs("g",{clipPath:`url(#${d})`,textAnchor:"middle",children:[a.jsx("text",{x:500,y:248,fontSize:268,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:s.first.toUpperCase()}),a.jsx("text",{x:500,y:412,fontSize:146,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:s.last.toUpperCase()})]})]})})]})},Os=()=>{const{ON_BACK:t,BACK_LABEL:e,MOTION:s,NAV_STATUS:n}=G(),r=se(),i=be();return a.jsx("header",{className:"ea-wrap relative z-30",children:a.jsxs("div",{className:"ea-back-bar flex items-center justify-between gap-4 py-4 sm:py-5",children:[a.jsx(b.div,{initial:{opacity:0,transform:"translateY(8px)"},animate:i?{opacity:1,transform:"translateY(0px)"}:void 0,transition:Y(r,s.delays.nav,.8),children:a.jsx(Cs,{label:e,icon:"left",onClick:t})}),a.jsxs(b.p,{className:"ea-nav-status-inline",initial:{opacity:0},animate:i?{opacity:1}:void 0,transition:Y(r,s.delays.nav+.35,.8),children:[a.jsx("span",{"aria-hidden":!0,className:"ea-nav-status-dot"}),a.jsx("span",{children:n.label}),a.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:"·"}),a.jsx("span",{className:"text-ea-ink",children:n.detail})]})]})})},Se={hidden:{opacity:0,transform:"translateY(0.45em)",clipPath:"inset(0% 0% 100% 0%)"},shown:{opacity:1,transform:"translateY(0em)",clipPath:"inset(-20% -5% -35% -5%)"}},Is=()=>{const{INTRO:t,MOTION:e}=G(),s=se(),n=be(),r=e.delays.intro;return a.jsxs("div",{className:"ea-intro",children:[a.jsx(b.p,{className:"ea-intro-roles text-ea-ink font-medium uppercase",initial:Se.hidden,animate:n?Se.shown:void 0,transition:Y(s,r,.9),children:t.roles.map((i,o)=>a.jsxs(m.Fragment,{children:[o>0&&a.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:"/"}),a.jsx("span",{children:i})]},i))}),a.jsx("p",{className:"ea-intro-headline text-ea-ink font-medium",children:t.headline.map((i,o)=>a.jsx(b.span,{className:"block",initial:Se.hidden,animate:n?Se.shown:void 0,transition:Y(s,r+.1+o*.09,1),children:i},i))}),a.jsx(b.hr,{className:"ea-intro-rule bg-ea-accent origin-left border-0",initial:{transform:"scaleX(0)"},animate:n?{transform:"scaleX(1)"}:void 0,transition:Y(s,r+.45,.9)}),a.jsx(b.p,{className:"ea-intro-description text-ea-muted font-light",initial:{opacity:0,transform:"translateY(10px)"},animate:n?{opacity:1,transform:"translateY(0px)"}:void 0,transition:Y(s,r+.55,.9),children:t.description})]})},Bs=()=>{const{MOTION:t,SOCIAL_LINKS:e}=G(),s=se(),n=be(),r=i=>Y(s,t.delays.socials+i*.07,.8);return a.jsx("ul",{"aria-label":"Chronicle links",className:"ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]",children:e.map((i,o)=>{const l=i.href.startsWith("#");return a.jsxs(m.Fragment,{children:[o>0&&a.jsx(b.li,{"aria-hidden":!0,className:"text-ea-accent",initial:{opacity:0},animate:n?{opacity:1}:void 0,transition:r(o*2-1),children:"/"}),a.jsx(b.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:n?{opacity:1,transform:"translateY(0px)"}:void 0,transition:r(o*2),children:a.jsx("a",{href:i.href,target:l?void 0:"_blank",rel:l?void 0:"noreferrer",className:"ea-link inline-flex min-h-10 items-center",children:i.label})})]},i.label)})})},xt=()=>{const t=new Date;return t.setDate(t.getDate()+1),t.toLocaleDateString("en-US",{month:"short",day:"numeric"})},gt=t=>String(t).padStart(2,"0"),zs=({date:t})=>{const{LETTER:e}=G(),s=se(),n=(r,i)=>s?{duration:0}:{delay:r,duration:i,ease:J};return a.jsxs("span",{"aria-hidden":!0,className:"ea-envelope",children:[a.jsx(b.span,{className:"ea-envelope-letter",initial:{transform:"translateY(-78%)"},animate:{transform:"translateY(6%)"},transition:n(.2,1.05)}),a.jsx("span",{className:"ea-envelope-side ea-envelope-left"}),a.jsx("span",{className:"ea-envelope-side ea-envelope-right"}),a.jsx("span",{className:"ea-envelope-bottom"}),a.jsx(b.span,{className:"ea-envelope-flap",initial:{transform:"rotateX(180deg)",opacity:0},animate:{transform:"rotateX(0deg)",opacity:1},transition:n(1.2,.95),children:a.jsx("span",{className:"ea-envelope-flap-shape"})}),a.jsx(b.span,{className:"ea-wax-seal font-ea-display",initial:{transform:"scale(2.2)",opacity:0},animate:{transform:"scale(1)",opacity:1},transition:n(2.25,.55),children:e.seal}),a.jsxs(b.span,{className:"ea-postmark",initial:{transform:"scale(1.7) rotate(-34deg)",opacity:0},animate:{transform:"scale(1) rotate(-12deg)",opacity:1},transition:n(2.75,.55),children:[a.jsx("span",{children:e.postmark}),a.jsx("span",{className:"ea-postmark-date",children:t})]})]})},Ls=()=>{const{LETTER:t,MOTION:e}=G(),[s,n]=m.useState(0),[r,i]=m.useState(0),[o,l]=m.useState("typing"),c=m.useRef({step:"",ms:0}),d=se(),p=be(),h=_t(),u=e.letter,f=t.messages[s],g=d?f:f.slice(0,r),x=g.length===f.length,w=d?{duration:0}:{duration:.75,ease:J};return m.useEffect(()=>{if(!p||d||!h)return;let k,j;if(o==="typing"&&r<f.length){const D=f[r-1]??"";k=u.perCharacter+(/[,.]/.test(D)?u.pauseAfterPunctuation:0),j=()=>i(O=>O+1)}else o==="typing"?(k=u.beforeSeal,j=()=>l("pressing")):o==="pressing"?(k=u.press,j=()=>l("sealing")):(k=u.sealHold,j=()=>{n(D=>(D+1)%t.messages.length),i(0),l("typing")});const E=`${s}:${o}:${r}`,C=c.current.step===E?c.current.ms:0,A=performance.now()-C,N=window.setTimeout(j,Math.max(0,k*1e3-C));return()=>{c.current={step:E,ms:performance.now()-A},window.clearTimeout(N)}},[p,d,h,s,o,r,f,u,t.messages.length]),a.jsxs(b.section,{"aria-label":t.eyebrow,className:"ea-pad",initial:{clipPath:"inset(0% 0% 0% 100%)"},animate:p?{clipPath:"inset(-10% -10% 0% -10%)"}:void 0,transition:Y(d,e.delays.pad,1.15),children:[a.jsx("p",{className:"sr-only",children:`${t.greeting} ${t.messages[0]}`}),a.jsx("div",{"aria-hidden":!0,className:"ea-pad-inner",children:a.jsx(Pt,{mode:"wait",initial:!1,children:o!=="sealing"?a.jsxs(b.div,{className:"ea-letter-sheet",initial:{opacity:0,transform:"translateY(28px) rotate(-1.4deg)"},animate:{opacity:1,transform:"translateY(0px) rotate(-1.4deg)"},exit:{opacity:0,transform:"translateY(40px) scale(0.94) rotate(-1.4deg)"},transition:w,children:[a.jsx("p",{className:"ea-letter-eyebrow",children:t.eyebrow}),a.jsx("span",{className:Pe("ea-letter-stamp",x&&"is-ready",o==="pressing"&&"is-pressed"),children:t.stamp}),a.jsx("p",{className:"ea-letter-greeting",children:t.greeting}),a.jsxs("p",{className:"ea-letter-field ea-letter-read",children:[g,o==="typing"&&!d&&a.jsx("span",{className:"ea-letter-caret"})]}),a.jsxs("p",{className:"ea-letter-meta",children:[t.counter," ",gt(s+1)," / ",gt(t.messages.length)]})]},`sheet-${s}`):a.jsxs(b.div,{className:"ea-letter-envelope-view",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,x:"70%",rotate:8},transition:d?{duration:0}:{duration:.9,ease:[.6,0,.35,1]},children:[a.jsxs("p",{className:"ea-letter-eyebrow",children:[t.sealing," · ",xt()]}),a.jsx(zs,{date:xt()})]},`envelope-${s}`)})})]})},Vs={sunrise:Ts,lamp:As,path:Es,days:Ss},Be={stiffness:160,damping:20,mass:.7},Fs={stiffness:90,damping:17,mass:.9},bt={rotateY:-24,rotateX:6},Ys=()=>{const{BOOK_CARD:t,BOOKS:e,MOTION:s,NAME:n,ON_JUMP_CHAPTER:r}=G(),[i,o]=m.useState(0),[l,c]=m.useState(!1),[d,p]=m.useState(!1),[h,u]=m.useState(!1),f=m.useRef(null),g=m.useRef(null),x=se(),w=be(),k=_t(),j=Ce(Te.finePointer),E=F(0),C=F(0),A=F(0),N=F(0),D=Z(E,Be),O=Z(C,Be),z=Z(A,Be),S=Z(N,Fs),I=W([D,S],([v,M])=>(bt.rotateY+v*s.bookTilt)*(1-M)+v*3*M),B=W([O,S],([v,M])=>(bt.rotateX-v*s.bookTilt*.5)*(1-M)-v*2*M),X=W(S,v=>`${v*50}%`),q=W(S,v=>1+v*.2),U=W(S,v=>1+v*1.1),ee=W([z,S],([v,M])=>-Math.max(v*s.bookOpen,M*178)),T=j&&!x,{delays:K}=s,y=e[i],ne=Vs[y.art],_={rotateY:I,rotateX:B,x:X,scale:q,"--ea-cover":y.colors.cover,"--ea-cover-type":y.colors.type,"--ea-spine":y.colors.spine},Q=()=>{c(!1),N.set(0)};m.useEffect(()=>{if(!l)return;const v=M=>{M.key==="Escape"&&Q()};return window.addEventListener("keydown",v),()=>window.removeEventListener("keydown",v)}),m.useEffect(()=>()=>{f.current&&window.clearTimeout(f.current)},[]);const re=()=>{if(A.set(0),!l){c(!0),x&&S.jump(1),N.set(1);return}Q(),x&&S.jump(0),f.current=window.setTimeout(()=>{p(!0),o(v=>(v+1)%e.length)},x?0:650)};m.useEffect(()=>{if(!w||h||l||x||!k)return;const v=g.current?.index===i?g.current.ms:0,M=performance.now()-v,le=window.setTimeout(()=>{p(!0),o(ce=>(ce+1)%e.length)},Math.max(0,s.bookCycle*1e3-v));return()=>{g.current={index:i,ms:performance.now()-M},window.clearTimeout(le)}},[w,h,l,x,k,i,e.length,s.bookCycle]),m.useEffect(()=>{g.current=null},[h,l]);const ie=()=>{u(!0),T&&!l&&A.set(1)},L=v=>{if(!T)return;const M=v.currentTarget.getBoundingClientRect();E.set((v.clientX-M.left)/M.width*2-1),C.set((v.clientY-M.top)/M.height*2-1)},V=()=>{u(!1),E.set(0),C.set(0),A.set(0)};return a.jsxs("figure",{className:"ea-book",children:[a.jsx(b.button,{type:"button","aria-expanded":l,"aria-label":`${l?t.close:t.open} ${y.title}`,className:"ea-book-frame block w-full overflow-hidden",initial:{clipPath:"inset(0% 0% 100% 0%)"},animate:w?{clipPath:"inset(0% 0% 0% 0%)"}:void 0,transition:Y(x,K.book,1.05),onPointerEnter:ie,onPointerMove:L,onPointerLeave:V,onClick:re,children:a.jsxs("span",{"aria-hidden":!0,className:"ea-book-stage",children:[a.jsx(b.span,{className:"ea-book-shadow",style:{scaleX:U}}),a.jsx(Pt,{initial:!1,children:a.jsx(b.span,{className:"ea-book-slot",initial:{transform:"translateX(100%)"},animate:{transform:"translateX(0%)"},exit:{transform:"translateX(-100%)"},transition:x?{duration:0}:{duration:.9,ease:[.65,0,.35,1]},children:a.jsxs(b.span,{className:"ea-book-3d",style:_,initial:d?!1:{y:"18%",opacity:0},animate:w?{y:"0%",opacity:1}:void 0,transition:Y(x,K.book+.35,1.1),children:[a.jsx("span",{className:"ea-book-back"}),a.jsx("span",{className:"ea-book-edge"}),a.jsx("span",{className:"ea-book-spine",children:a.jsx("span",{children:y.title})}),a.jsxs("span",{className:"ea-book-page",children:[a.jsx("span",{className:"ea-book-page-text",children:y.text}),a.jsx("span",{className:"ea-book-folio",children:t.folio})]}),a.jsx("span",{className:"ea-book-hinge",children:a.jsxs(b.span,{className:"ea-book-cover",style:{rotateY:ee},children:[a.jsxs("span",{className:"ea-book-cover-front",children:[a.jsx(ne,{className:"ea-book-art"}),a.jsx("span",{className:"ea-book-title font-ea-display",children:y.coverLines.map(v=>a.jsx("span",{className:"block",children:v},v))}),a.jsx("span",{className:"ea-book-byline",children:a.jsx("span",{children:`${n.first} R.`})})]}),a.jsxs("span",{className:"ea-book-cover-inside",children:[a.jsx("span",{className:"ea-book-page-chapter",children:y.chapter}),a.jsx("span",{className:"ea-book-inside-title font-ea-display",children:y.chapterTitle})]})]})})]})},i)})]})}),a.jsx("p",{className:"sr-only","aria-live":"polite",children:l?`${y.title}. ${y.chapter}: ${y.chapterTitle}. ${y.text}`:""}),a.jsxs("figcaption",{className:"ea-book-caption flex items-center gap-3",children:[a.jsx(b.span,{className:"ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap",initial:{opacity:0,transform:"translateX(-12px)"},animate:w?{opacity:1,transform:"translateX(0px)"}:void 0,transition:Y(x,K.book+.45,.8),children:a.jsx(b.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:y.label},i)}),a.jsx(b.span,{className:"ea-book-topics text-ea-muted text-[13px] whitespace-nowrap",initial:{opacity:0},animate:w?{opacity:1}:void 0,transition:Y(x,K.book+.6,.8),children:a.jsx(b.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:y.topics.map((v,M)=>a.jsxs(m.Fragment,{children:[M>0&&a.jsx("span",{"aria-hidden":!0,className:"text-ea-accent",children:" / "}),v]},v))},i)}),a.jsx(b.a,{href:y.targetId?`#${y.targetId}`:t.href,onClick:v=>{y.targetId&&r&&(v.preventDefault(),r(y.targetId))},"aria-label":`Jump to ${y.title}`,className:"ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2",initial:{transform:"scale(0) rotate(-90deg)"},animate:w?{transform:"scale(1) rotate(0deg)"}:void 0,transition:Y(x,K.book+.7,.7),children:a.jsxs("span",{className:"ea-cta-mark ea-cta-diagonal",children:[a.jsx(ze,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),a.jsx(ze,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})})]})]})},vt={stiffness:50,damping:18,mass:.9},yt={stiffness:380,damping:36,mass:.6},qs=()=>{const{BOOKS:t,IMAGES:e,LETTER:s,MOTION:n,NAME:r,REDUCED:i}=G(),[o,l]=m.useState(!1),[c,d]=m.useState(!1),[p,h]=m.useState(!0),u=m.useRef(null),f=m.useRef(null),g=m.useRef(!1),x=se(),w=Ce(Te.finePointer),k=Ce(Te.composition),j=Ce(Te.reducedMotion),E=i??j,C=F(0),A=F(0),N=Z(C,vt),D=Z(A,vt),O=W(N,P=>P*-n.depth.first),z=W(D,P=>P*-n.depth.first*.4),S=W(N,P=>P*-n.depth.last),I=W(D,P=>P*-n.depth.last*.3),B=W(N,P=>P*n.depth.portrait),X=F(0),q=F(0),U=F(0),ee=Z(X,yt),T=Z(q,yt),K=Ee`${ee}px`,y=Ee`${T}px`,ne=Ee`${U}px`,{delays:_,spotlight:Q}=n,re=w&&!x,ie=re&&k&&c,L=o||E,V=w&&!E,v={"--ea-spot-x":K,"--ea-spot-y":y,"--ea-spot-r":ne};m.useEffect(()=>{if(!L)return;const P=window.setTimeout(()=>d(!0),Q.readyAfter*1e3);return()=>window.clearTimeout(P)},[L,Q.readyAfter]),m.useEffect(()=>{const P=u.current;if(!P)return;let te=!0;const H=()=>h(te&&!document.hidden),$=new IntersectionObserver(([de])=>{te=de.isIntersecting,H()});return $.observe(P),document.addEventListener("visibilitychange",H),()=>{$.disconnect(),document.removeEventListener("visibilitychange",H)}},[]);const M=m.useCallback(()=>l(!0),[]),le=P=>{if(!re||(C.set(P.clientX/window.innerWidth*2-1),A.set(P.clientY/window.innerHeight*2-1),!ie||!f.current))return;const te=f.current.getBoundingClientRect(),H=P.clientX-te.left,$=P.clientY-te.top;g.current||(g.current=!0,U.get()<1&&(ee.jump(H),T.jump($)),Ve(U,Q.radius,{duration:.6,ease:J})),X.set(H),q.set($)},ce=()=>{C.set(0),A.set(0),g.current=!1,Ve(U,0,{duration:.45,ease:J})};return a.jsxs("section",{ref:u,id:"top","aria-label":`${r.first} ${r.last}`,className:Pe("ea-hero bg-ea-page text-ea-ink font-ea-sans relative",V&&"ea-has-cursor"),onPointerMove:le,onPointerLeave:ce,children:[a.jsx(Ns,{}),V&&a.jsx(Ps,{}),!E&&a.jsx(Ds,{onOpen:M}),a.jsxs(Xt.Provider,{value:L,children:[a.jsx(Os,{}),a.jsx("div",{className:"ea-wrap ea-stage",children:a.jsxs(b.div,{ref:f,className:"ea-canvas",style:v,children:[a.jsxs("div",{className:"ea-figure",children:[a.jsx("div",{className:"ea-layer ea-layer-name ea-layer-base",children:a.jsxs("h1",{className:"ea-name font-ea-display font-black uppercase",children:[a.jsx("span",{className:"sr-only",children:`${r.first} ${r.last}`}),a.jsx(b.span,{className:"ea-name-first text-ea-accent",style:{x:O,y:z},children:a.jsx(ut,{text:r.first,delay:_.first,from:"below"})}),a.jsx(b.span,{className:"ea-name-last text-ea-ink",style:{x:S,y:I},children:a.jsx(ut,{text:r.last,delay:_.last,from:"above",reverse:!0})})]})}),ie&&a.jsx("div",{"aria-hidden":!0,className:"ea-layer ea-layer-name ea-layer-ink",children:a.jsxs("div",{className:"ea-name font-ea-display font-black uppercase",children:[a.jsx(b.span,{className:"ea-name-first ea-ink-first",style:{x:O,y:z},children:r.first}),a.jsx(b.span,{className:"ea-name-last ea-ink-last",style:{x:S,y:I},children:r.last})]})}),a.jsx("div",{className:"ea-layer ea-layer-portrait ea-layer-base",children:e.portrait&&a.jsx(b.img,{src:e.portrait.src,alt:e.portrait.alt,width:e.portrait.width,height:e.portrait.height,fetchPriority:"high",decoding:"async",className:"ea-portrait origin-bottom",style:{x:B},initial:{clipPath:"inset(100% 0% 0% 0%)",scale:1.06},animate:L?{clipPath:"inset(0% 0% 0% 0%)",scale:1}:void 0,transition:Y(x,_.portrait,1.3)})}),ie&&e.portrait&&a.jsx("div",{"aria-hidden":!0,className:"ea-layer ea-layer-portrait ea-layer-ink",children:a.jsx(b.img,{src:e.portrait.src,alt:"",width:e.portrait.width,height:e.portrait.height,decoding:"async",className:"ea-portrait ea-ink-portrait",style:{x:B}})})]}),a.jsx(Is,{}),a.jsxs(Kt.Provider,{value:p,children:[s.messages.length>0&&a.jsx(Ls,{}),t.length>0&&a.jsx(Ys,{})]}),a.jsx(Bs,{})]})})]})]})},Hs={width:"100%"},$s=`
[data-slot='elias'],
.ea-hero {
  --color-ea-page: #F9F4E9;
  --color-ea-accent: #7A1E20;
  --color-ea-ink: #1A1A1A;
  --color-ea-muted: #8B6B57;
  --color-ea-paper: #E8DBC7;

  --font-ea-display: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-sans: 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-ea-mono: 'IBM Plex Mono', ui-monospace, 'Courier New', monospace;
}

.bg-ea-page { background-color: var(--color-ea-page); }
.bg-ea-ink { background-color: var(--color-ea-ink); }
.bg-ea-accent { background-color: var(--color-ea-accent); }
.text-ea-page { color: var(--color-ea-page); }
.text-ea-page\\/70 { color: color-mix(in oklab, var(--color-ea-page) 70%, transparent); }
.text-ea-ink { color: var(--color-ea-ink); }
.text-ea-accent { color: var(--color-ea-accent); }
.text-ea-muted { color: var(--color-ea-muted); }
.border-ea-accent { border-color: var(--color-ea-accent); }
.ring-ea-page { --tw-ring-color: var(--color-ea-page); }
.font-ea-display { font-family: var(--font-ea-display); }
.font-ea-sans { font-family: var(--font-ea-sans); }
.font-ea-mono { font-family: var(--font-ea-mono); }

.ea-hero {
  --ea-gutter: 16px;
  --ea-nav-h: 76px;
  --ea-w: min(100cqw - 2 * var(--ea-gutter), 1440px);
  container-type: inline-size;
  min-height: 100svh;
  overflow: clip;
}

@media (min-width: 640px) {
  .ea-hero {
    --ea-gutter: 24px;
  }
}

@media (min-width: 1024px) {
  .ea-hero {
    --ea-gutter: 40px;
  }
}

.ea-wrap {
  width: var(--ea-w);
  margin-inline: auto;
}

.ea-nav-status-inline {
  display: none;
}

@media (min-width: 640px) {
  .ea-nav-status-inline {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--color-ea-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .ea-nav-status-dot {
    position: relative;
    width: 7px;
    height: 7px;
    margin-right: 2px;
    border-radius: 50%;
    background: var(--color-ea-accent);
  }

  .ea-nav-status-dot::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--color-ea-accent);
    animation: ea-breathe 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
  }
}

.ea-cta {
  --ea-cta-mark: 34px;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 44px;
  padding-inline: 20px 5px;
  overflow: hidden;
  border: 1px solid rgb(26 26 26 / 0.36);
  border-radius: 999px;
  color: var(--color-ea-ink);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  white-space: nowrap;
  background: transparent;
  transition:
    color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-back {
  padding-inline: 5px 20px;
}

.ea-cta::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 50%;
  right: calc(5px + var(--ea-cta-mark) / 2);
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  margin: calc(var(--ea-cta-mark) / -2) calc(var(--ea-cta-mark) / -2) 0 0;
  border-radius: 50%;
  background: var(--color-ea-ink);
  transform: scale(0);
  transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-back::before {
  right: auto;
  left: calc(5px + var(--ea-cta-mark) / 2);
  margin: calc(var(--ea-cta-mark) / -2) 0 0 calc(var(--ea-cta-mark) / -2);
}

.ea-cta-mark {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  overflow: hidden;
  border-radius: 50%;
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow {
  position: absolute;
  width: 44%;
  height: 44%;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow-in {
  transform: translateX(-160%);
}

.ea-cta-back .ea-cta-arrow-in {
  transform: translateX(160%);
}

.ea-cta-diagonal .ea-cta-arrow-in {
  transform: translate(-160%, 160%);
}

.ea-cta:disabled {
  opacity: 0.4;
}

@media (hover: hover) {
  .ea-cta:not(:disabled):hover {
    border-color: var(--color-ea-ink);
    color: var(--color-ea-page);
  }

  .ea-cta:not(:disabled):hover::before {
    transform: scale(14);
  }

  .ea-cta:not(:disabled):hover .ea-cta-mark {
    transform: scale(1.06);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-out {
    transform: translateX(160%);
  }

  .ea-cta-back:not(:disabled):hover .ea-cta-arrow-out {
    transform: translateX(-160%);
  }

  .ea-cta-diagonal:not(:disabled):hover .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

.ea-cta:focus-visible {
  border-color: var(--color-ea-ink);
  color: var(--color-ea-page);
  outline: 2px solid var(--color-ea-accent);
  outline-offset: 3px;
}

.ea-cta:focus-visible::before {
  transform: scale(14);
}

.ea-stage {
  padding-block: 12px 44px;
}

.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'figure'
    'intro'
    'pad'
    'book'
    'socials';
  row-gap: 36px;
}

.ea-figure {
  grid-area: figure;
  position: relative;
  container-type: inline-size;
}

.ea-layer {
  display: contents;
}

.ea-ink-first,
.ea-ink-last {
  color: var(--color-ea-accent);
  filter: url(#ea-ink-outline);
}

.ea-ink-last {
  color: var(--color-ea-ink);
}

.ea-ink-portrait {
  filter: url(#ea-ink-duotone);
}

.ea-name {
  position: relative;
  display: flex;
  flex-direction: column;
  line-height: 0.82;
}

.ea-name-first,
.ea-name-last {
  letter-spacing: 0.02em;
}

.ea-name {
  --ea-mask-top: 0.015em;
  --ea-mask-bottom: 0.015em;
}

.ea-letter-mask {
  clip-path: inset(var(--ea-mask-top) -0.25em var(--ea-mask-bottom) -0.25em);
}

.ea-name-first {
  font-size: 25.5cqw;
  margin-left: -0.039em;
}

.ea-name-last {
  align-self: flex-end;
  font-size: 16.4cqw;
  margin-right: -0.04em;
}

.ea-figure::after {
  content: '';
  display: block;
  width: 64cqw;
  height: 60cqw;
  margin: 3cqw 0 0 auto;
  border-radius: 10px 10px 0 0;
  background: var(--color-ea-paper);
}

.ea-portrait {
  position: absolute;
  z-index: 1;
  top: 9cqw;
  left: -3cqw;
  height: calc(100% - 9cqw);
  width: auto;
  max-width: none;
}

.ea-intro {
  grid-area: intro;
}

.ea-intro-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75em;
  font-size: 11px;
  letter-spacing: 0.2em;
  margin-bottom: 14px;
}

.ea-intro-headline {
  font-size: 24px;
  line-height: 1.14;
  letter-spacing: -0.01em;
  margin-bottom: 22px;
}

.ea-intro-rule {
  width: 52px;
  height: 2px;
  margin-bottom: 22px;
}

.ea-intro-description {
  max-width: 280px;
  font-size: 15px;
  line-height: 1.55;
}

.ea-book {
  grid-area: book;
}

.ea-book-frame {
  position: relative;
  aspect-ratio: 324 / 207;
  border-radius: 10px;
  background: var(--color-ea-paper);
  container-type: size;
}

.ea-book-caption {
  margin-top: 12px;
}

.ea-socials {
  grid-area: socials;
}

@media (min-width: 640px) {
  .ea-canvas {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'figure figure'
      'intro book'
      'pad pad'
      'socials socials';
    column-gap: 32px;
  }

  .ea-figure::after {
    height: 48cqw;
  }
}

.ea-pad {
  grid-area: pad;
  position: relative;
}

.ea-pad-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 360px;
}

.ea-letter-sheet,
.ea-letter-envelope-view {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.ea-letter-sheet {
  padding: 24px 22px 18px;
  border-radius: 4px;
  background: #FBF7EE;
  border: 1px solid rgba(212, 183, 159, 0.55);
  box-shadow: 0 18px 40px -18px rgb(26 26 26 / 0.35);
}

.ea-letter-eyebrow {
  padding-right: 64px;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.ea-letter-stamp {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 78px;
  height: 78px;
  padding: 0 0 0 0.16em;
  border: 2px solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 9.5px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transform: rotate(12deg);
  transition:
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s,
    color 0.3s,
    opacity 0.4s;
  opacity: 0.38;
}

.ea-letter-stamp.is-ready {
  opacity: 1;
}

.ea-letter-stamp.is-pressed {
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transform: rotate(0deg) scale(0.86);
}

.ea-letter-greeting {
  display: block;
  margin-top: 20px;
  color: var(--color-ea-ink);
  font-family: var(--font-ea-mono);
  font-size: 16px;
}

.ea-letter-field {
  flex: 1;
  width: 100%;
  min-height: 84px;
  margin-top: 6px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ea-ink);
  caret-color: var(--color-ea-accent);
  font-family: var(--font-ea-mono);
  font-size: 15.5px;
  line-height: 1.65;
  resize: none;
  outline: none;
}

.ea-letter-read {
  white-space: pre-wrap;
}

.ea-letter-caret {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  margin-left: 2px;
  background: var(--color-ea-accent);
  vertical-align: -0.2em;
  animation: ea-caret 1s steps(2, jump-none) infinite;
}

@keyframes ea-caret {
  50% { opacity: 0; }
}

.ea-letter-meta {
  margin-top: auto;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ea-letter-envelope-view {
  align-items: center;
  justify-content: center;
  gap: 18px;
  text-align: center;
}

.ea-letter-envelope-view .ea-letter-eyebrow {
  padding-right: 0;
}

.ea-envelope {
  position: relative;
  display: block;
  width: min(100%, 320px);
  aspect-ratio: 1.62;
  border-radius: 6px;
  background: #e6dccb;
  box-shadow:
    0 22px 40px -22px rgb(26 26 26 / 0.48),
    0 2px 6px -2px rgb(26 26 26 / 0.16);
  container-type: inline-size;
  perspective: 900px;
}

.ea-envelope > span {
  position: absolute;
}

.ea-envelope-letter {
  inset: 6% 7% auto;
  height: 86%;
  border-radius: 3px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(26 26 26 / 0.2) 9cqw 9.6cqw) 12% 22% / 62% 40% no-repeat,
    #fbf7ee;
  box-shadow: 0 2px 6px rgb(26 26 26 / 0.14);
}

.ea-envelope-side {
  inset: 0;
  border-radius: 6px;
  background: #ece3d4;
}

.ea-envelope-left { clip-path: polygon(0 0, 52% 56%, 0 100%); }
.ea-envelope-right { clip-path: polygon(100% 0, 48% 56%, 100% 100%); }
.ea-envelope-bottom {
  inset: 0;
  border-radius: 6px;
  background: #f4eee4;
  clip-path: polygon(0 100%, 50% 47%, 100% 100%);
}

.ea-envelope-flap {
  inset: 0 0 auto;
  height: 60%;
  filter: drop-shadow(0 3px 3px rgb(26 26 26 / 0.18));
  transform-origin: top center;
}

.ea-envelope-flap-shape {
  position: absolute;
  inset: 0;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(to bottom, #ddd0bb, #e3d7c4);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

.ea-wax-seal {
  top: 60%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 17cqw;
  aspect-ratio: 1;
  margin: -8.5cqw 0 0 -8.5cqw;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #A8282B, var(--color-ea-accent) 55%, #4A1217);
  box-shadow:
    0 3px 6px rgb(26 26 26 / 0.34),
    inset 0 0 0 0.9cqw rgb(255 255 255 / 0.16);
  color: rgb(249 244 233 / 0.92);
  font-size: 6.4cqw;
  font-weight: 900;
  line-height: 1;
}

.ea-postmark {
  right: 7%;
  bottom: 9%;
  display: grid;
  place-items: center;
  align-content: center;
  width: 23cqw;
  aspect-ratio: 1;
  border: 0.5cqw solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 2.5cqw;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.88;
}

.ea-postmark::before {
  content: '';
  position: absolute;
  inset: 7%;
  border: 0.25cqw solid currentColor;
  border-radius: 50%;
}

.ea-postmark::after {
  content: '';
  position: absolute;
  top: 30%;
  right: 100%;
  width: 26cqw;
  height: 40%;
  background: repeating-linear-gradient(to bottom, currentColor 0 0.4cqw, transparent 0.4cqw 2.2cqw);
  opacity: 0.7;
}

.ea-postmark-date {
  font-family: var(--font-ea-mono);
  font-weight: 400;
  letter-spacing: 0.04em;
}

@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .ea-hero {
    display: grid;
    grid-template-rows: auto 1fr;
  }

  .ea-stage {
    position: relative;
    min-height: calc(var(--ea-w) * 621 / 1600 + 40px);
    padding: 0;
  }

  .ea-canvas {
    --ea-u: max(min(100cqw / 1280, (100cqh - 40px) / 621), 100cqw / 1600);
    --ea-slack: max(0px, 100cqh - 685 * var(--ea-u));
    --ea-head: calc(55 * var(--ea-u));
    --ea-portrait-max: max(738 * var(--ea-u), 640px);
    --ea-portrait-left: max(100cqw - 1070 * var(--ea-u), 221px);
    --ea-top: max(10 * var(--ea-u) + var(--ea-slack) * 0.15, 100cqh - var(--ea-portrait-max) - var(--ea-head));
    --ea-portrait-h: min(100cqh - var(--ea-top) - var(--ea-head), var(--ea-portrait-max));
    --ea-last-top: calc(var(--ea-top) + 242 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 392 * var(--ea-u));
    position: absolute;
    inset: 0;
    display: block;
    container-type: size;
  }

  .ea-figure { display: contents; }

  .ea-layer {
    position: absolute;
    inset: 0;
    display: block;
    pointer-events: none;
  }

  .ea-layer-name { z-index: 0; }
  .ea-layer-portrait { z-index: 2; }

  .ea-layer-base {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      transparent calc(var(--ea-spot-r, 0px) - 1px),
      #000 calc(var(--ea-spot-r, 0px) + 1px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-layer-ink {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      #000 calc(var(--ea-spot-r, 0px) + 1px),
      transparent calc(var(--ea-spot-r, 0px) + 2px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-name {
    --ea-mask-top: 0.115em;
    --ea-mask-bottom: 0.115em;
    position: static;
    display: block;
    line-height: 1;
  }

  .ea-name-first,
  .ea-name-last {
    position: absolute;
    white-space: nowrap;
  }

  .ea-name-first {
    top: calc(var(--ea-top) - 0.136em);
    left: -0.039em;
    margin: 0;
    font-size: calc(286 * var(--ea-u));
  }

  .ea-name-last {
    top: calc(var(--ea-last-top) - 0.136em);
    right: -0.04em;
    margin: 0;
    font-size: calc(172 * var(--ea-u));
  }

  .ea-figure::after { display: none; }

  .ea-pad {
    position: absolute;
    z-index: 1;
    top: calc(var(--ea-last-base) + 16 * var(--ea-u));
    left: calc(620 * var(--ea-u));
    width: calc(100% - 620 * var(--ea-u));
    height: calc(100% - var(--ea-last-base) - 16 * var(--ea-u));
  }

  .ea-pad-inner {
    min-height: 0;
    padding: calc(14 * var(--ea-u)) calc(18 * var(--ea-u)) 0
      max(
        110 * var(--ea-u),
        var(--ea-portrait-left) + var(--ea-portrait-h) * 682 / 1024 - 620 * var(--ea-u) + 14px + 24 * var(--ea-u)
      );
  }

  .ea-letter-sheet {
    padding: calc(22 * var(--ea-u)) calc(26 * var(--ea-u)) calc(18 * var(--ea-u));
    border-radius: 4px 4px 0 0;
  }

  .ea-letter-eyebrow,
  .ea-letter-meta {
    font-size: max(10px, 11 * var(--ea-u));
  }

  .ea-letter-stamp {
    top: calc(16 * var(--ea-u));
    right: calc(18 * var(--ea-u));
    width: max(64px, 78 * var(--ea-u));
    height: max(64px, 78 * var(--ea-u));
    font-size: max(8.5px, 9.5 * var(--ea-u));
  }

  .ea-letter-greeting {
    margin-top: calc(20 * var(--ea-u));
    font-size: max(14px, 16.5 * var(--ea-u));
  }

  .ea-letter-field {
    min-height: 0;
    font-size: max(13.5px, 16.5 * var(--ea-u));
  }

  .ea-envelope {
    width: min(100%, 330 * var(--ea-u));
  }

  .ea-portrait {
    z-index: 2;
    top: calc(100% - var(--ea-portrait-h));
    left: var(--ea-portrait-left);
    height: var(--ea-portrait-h);
  }

  .ea-intro {
    position: absolute;
    z-index: 3;
    top: calc(var(--ea-last-top) + 44 * var(--ea-u));
    left: 0;
    width: calc(255 * var(--ea-u));
  }

  .ea-intro-roles {
    gap: 0.4em 0.55em;
    font-size: max(10px, 11 * var(--ea-u));
    letter-spacing: 0.15em;
    margin-bottom: calc(18 * var(--ea-u));
  }

  .ea-intro-headline {
    font-size: max(19px, 25 * var(--ea-u));
    line-height: 1.12;
    margin-bottom: calc(24 * var(--ea-u));
  }

  .ea-intro-rule {
    width: calc(52 * var(--ea-u));
    margin-bottom: calc(24 * var(--ea-u));
  }

  .ea-intro-description {
    max-width: calc(245 * var(--ea-u));
    font-size: max(14px, 15 * var(--ea-u));
    line-height: 1.58;
    text-wrap: pretty;
  }

  .ea-book {
    position: absolute;
    z-index: 1;
    top: var(--ea-top);
    right: 0;
    width: calc(344 * var(--ea-u));
  }

  .ea-book-frame {
    border-radius: calc(12 * var(--ea-u));
    height: calc(200 * var(--ea-u));
    aspect-ratio: auto;
  }

  .ea-book-caption {
    gap: calc(10 * var(--ea-u));
    margin-top: calc(8 * var(--ea-u));
  }

  .ea-book-label { font-size: max(12px, 14 * var(--ea-u)); }
  .ea-book-topics { font-size: max(11px, 12.5 * var(--ea-u)); }

  .ea-socials {
    position: absolute;
    z-index: 3;
    font-size: max(13px, 13 * var(--ea-u));
    top: max(var(--ea-last-top) + 44 * var(--ea-u) + max(305 * var(--ea-u), 280px), 100% - 78 * var(--ea-u) - 40px);
    left: 0;
  }
}

.ea-link { position: relative; }

.ea-book-arrow .ea-cta-mark {
  --ea-cta-mark: clamp(22px, 28 * var(--ea-u, 1px), 28px);
}

@media (hover: hover) {
  .ea-link::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    bottom: calc(50% - 0.95em);
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ea-link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

.ea-splash-name {
  width: min(88vw, 130svh);
  max-height: 70%;
  height: auto;
  overflow: visible;
}

@media (prefers-reduced-motion: reduce) {
  .ea-splash { display: none; }
}

.ea-has-cursor,
.ea-has-cursor * {
  cursor: none;
}

.ea-book-slot {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

.ea-book-stage {
  position: absolute;
  inset: 0;
  text-align: left;
  display: grid;
  place-items: center;
  perspective: 900px;
}

.ea-book-shadow {
  position: absolute;
  bottom: 9cqh;
  width: 46cqh;
  height: 7cqh;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(26 26 26 / 0.34), transparent);
  filter: blur(4px);
}

.ea-book-3d {
  --ea-book-depth: 9cqh;
  position: relative;
  display: block;
  height: 74cqh;
  aspect-ratio: 0.72;
  transform-style: preserve-3d;
}

.ea-book-3d > span { position: absolute; }

.ea-book-back {
  display: block;
  inset: 0;
  border-radius: 2px 5px 5px 2px;
  background: color-mix(in srgb, var(--ea-cover, #1A1A1A) 78%, black);
  transform: translateZ(calc(var(--ea-book-depth) / -2));
}

.ea-book-edge {
  display: block;
  top: 2%;
  right: 0;
  width: var(--ea-book-depth);
  height: 96%;
  background: repeating-linear-gradient(to right, #f3eee6 0 1.5px, #ddd5c8 1.5px 2.5px);
  transform: translateX(50%) rotateY(90deg);
}

.ea-book-spine {
  top: 0;
  left: 0;
  width: var(--ea-book-depth);
  height: 100%;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--ea-spine, var(--color-ea-accent));
  transform: translateX(-50%) rotateY(-90deg);
}

.ea-book-spine > span {
  color: var(--ea-cover-type, var(--color-ea-ink));
  font-size: 3.2cqh;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(90deg);
}

.ea-book-page {
  inset: 2% 3% 2% 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 10% 0 14%;
  background: linear-gradient(to right, rgb(26 26 26 / 0.12), transparent 14%), #fbf7ee;
  transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px));
}

.ea-book-page-chapter {
  color: var(--color-ea-accent);
  font-size: 3cqh;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ea-book-page-text {
  color: #2a2522;
  font-size: 3.7cqh;
  line-height: 1.5;
}

.ea-book-folio {
  position: absolute;
  bottom: 6%;
  left: 0;
  right: 0;
  color: var(--color-ea-muted);
  font-size: 3cqh;
  text-align: center;
}

.ea-book-hinge {
  inset: 0;
  transform: translateZ(calc(var(--ea-book-depth) / 2));
  transform-style: preserve-3d;
}

.ea-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
}

.ea-book-cover-front,
.ea-book-cover-inside {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
}

.ea-book-cover-front {
  justify-content: space-between;
  padding: 11% 10% 9%;
  border-radius: 2px 5px 5px 2px;
  overflow: hidden;
  background: var(--ea-cover, var(--color-ea-ink));
  color: var(--ea-cover-type, var(--color-ea-page));
  box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.25);
}

.ea-book-cover-inside {
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 12%;
  border-radius: 5px 2px 2px 5px;
  background: linear-gradient(to left, rgb(26 26 26 / 0.12), transparent 14%), #fbf7ee;
  transform: rotateY(180deg);
}

.ea-book-inside-title {
  color: var(--color-ea-ink);
  font-size: 7.4cqh;
  font-weight: 900;
  line-height: 0.96;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-title {
  font-size: 9cqh;
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-byline {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  font-size: 2.8cqh;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.ea-book-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.ea-book-title,
.ea-book-byline {
  position: relative;
}

@keyframes ea-breathe {
  0% { opacity: 0.55; transform: scale(1); }
  70%, 100% { opacity: 0; transform: scale(3); }
}

@media (prefers-reduced-motion: reduce) {
  .ea-nav-status-dot::after,
  .ea-letter-caret {
    animation: none;
  }
}
`,Ws=({onBack:t,backLabel:e="Back to Human World",onJumpToChapter:s,navStatus:n={label:"Chronicle",detail:"The Boy Who Built A Second World"},name:r={first:"Ashok",last:"Sakho115"},intro:i={roles:["Builder","Creator","Author"],headline:["The Boy Who Built","A Second World"],description:"An unfinished chronicle of curiosity, ambition, and becoming. A story by Ashok R."},portrait:o,books:l=[],bookCard:c={href:"#chapter-01",open:"Open",close:"Close and advance to next chapter",folio:"1"},letter:d,socialLinks:p=[],motion:h,splash:u,reducedMotion:f,className:g})=>{const x={ON_BACK:t,BACK_LABEL:e,ON_JUMP_CHAPTER:s,NAV_STATUS:n,NAME:r,INTRO:i,IMAGES:{portrait:o},BOOKS:l,BOOK_CARD:c,LETTER:d??js,SOCIAL_LINKS:p,MOTION:{...ue,...h,delays:{...ue.delays,...h?.delays},depth:{...ue.depth,...h?.depth},letter:{...ue.letter,...h?.letter},spotlight:{...ue.spotlight,...h?.spotlight},cursor:{...ue.cursor,...h?.cursor}},SPLASH:{...ks,...u},REDUCED:f};return a.jsx(Wt.Provider,{value:x,children:a.jsxs(Ma,{features:Ra,children:[a.jsx("style",{children:$s}),a.jsx("div",{"data-slot":"elias",className:Pe("bg-ea-page",g),style:Hs,children:a.jsx(qs,{})})]})})},Xs=({isDarkTone:t=!1,activeRoman:e="I"})=>{const[s,n]=m.useState(0),[r,i]=m.useState(!1);m.useEffect(()=>{let l=0;const c=()=>{l=0;const p=document.documentElement,h=Math.max(1,p.scrollHeight-window.innerHeight),u=Math.min(1,Math.max(0,window.scrollY/h));n(u),i(window.scrollY>window.innerHeight*.75)},d=()=>{l||(l=requestAnimationFrame(c))};return c(),window.addEventListener("scroll",d,{passive:!0}),window.addEventListener("resize",d,{passive:!0}),()=>{l&&cancelAnimationFrame(l),window.removeEventListener("scroll",d),window.removeEventListener("resize",d)}},[]);const o=()=>{window.scrollTo({top:0,behavior:"smooth"})};return a.jsxs(a.Fragment,{children:[a.jsx("div",{"aria-hidden":"true",className:"pointer-events-none fixed top-0 left-0 right-0 z-40 h-[2.5px] bg-transparent",children:a.jsx("div",{className:"h-full origin-left bg-gradient-to-r from-[#7A1E20] via-[#A8282B] to-[#C9B6A4] transition-transform duration-150 ease-out",style:{transform:`scaleX(${s})`}})}),r&&a.jsxs("div",{className:"fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2",children:[a.jsxs("span",{"aria-hidden":"true",className:R("hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-[10px] font-mono uppercase tracking-[0.18em] backdrop-blur-sm transition-colors duration-500",t?"border-skeleton-blood bg-[#110C0D]/85 text-skeleton-bone/85":"border-human-sand bg-human-bone-white/90 text-human-taupe"),children:[a.jsxs("span",{children:["Ch. ",e]}),a.jsx("span",{className:"opacity-40",children:"·"}),a.jsxs("span",{children:[Math.round(s*100),"%"]})]}),a.jsx("button",{type:"button",onClick:o,"aria-label":"Back to top of story",className:R("inline-flex items-center justify-center w-10 h-10 rounded-full border shadow-md backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",t?"border-brand-crimson/70 bg-[#140D0E]/90 text-skeleton-ash hover:bg-brand-crimson hover:text-white":"border-human-sand bg-human-bone-white/95 text-human-ink hover:border-brand-crimson hover:text-brand-crimson"),children:a.jsx(Jt,{size:15})})]})]})},Ks=({chapters:t,activeChapterId:e,isDarkTone:s,onSelectChapter:n,onBackToHumanWorld:r})=>a.jsx(a.Fragment,{children:a.jsx("nav",{"aria-label":"Chronicle chapters",className:R("sticky top-0 z-30 border-y backdrop-blur-md transition-colors duration-500",s?"border-skeleton-blood/80 bg-[#0F0B0C]/92 text-skeleton-ash":"border-human-sand/70 bg-human-bone-white/92 text-human-ink"),children:a.jsxs("div",{className:"max-w-7xl mx-auto px-3 sm:px-6 h-12 flex items-center gap-3",children:[a.jsxs("button",{type:"button",onClick:r,"aria-label":"Return to Human World",className:R("shrink-0 inline-flex items-center gap-1.5 pr-3 border-r text-[10px] font-mono uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson rounded-sm py-1",s?"border-skeleton-blood text-skeleton-bone hover:text-white":"border-human-sand text-human-taupe hover:text-brand-crimson"),children:[a.jsx(jt,{size:12}),a.jsx("span",{className:"hidden sm:inline",children:"Human World"}),a.jsx("span",{className:"sm:hidden",children:"Back"})]}),a.jsx("div",{className:"flex-1 flex items-center gap-1.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",children:t.map(i=>{const o=i.id===e;return a.jsxs("button",{type:"button",onClick:()=>n(i.id),"aria-current":o?"location":void 0,className:R("shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",o?"bg-brand-crimson text-white":s?"text-skeleton-bone/70 hover:text-white hover:bg-skeleton-night":"text-human-taupe hover:text-human-ink hover:bg-human-parchment/70"),children:[a.jsx("span",{className:"opacity-80",children:i.roman}),a.jsxs("span",{className:"hidden md:inline",children:["· ",i.shortLabel]})]},i.id)})})]})})}),wt=({text:t,annotation:e,oversized:s=!1,tone:n="human"})=>{const r=n!=="human";return a.jsxs("blockquote",{className:R("relative my-10 sm:my-12 pl-5 sm:pl-8 border-l-2",r?"border-brand-crimson-bright":"border-brand-crimson",s&&"py-6 sm:py-8"),children:[a.jsxs("p",{className:R("font-editorial italic leading-[1.22]",s?"text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold":"text-2xl sm:text-3xl font-medium",r?"text-skeleton-ash":"text-human-ink"),children:["“",t,"”"]}),e&&a.jsx("footer",{className:R("mt-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]",r?"text-brand-crimson-bright":"text-human-taupe"),children:e})]})},_s=({src:t,alt:e,caption:s,catalogCode:n,aspect:r="wide",tone:i="human"})=>{const o=i!=="human";return a.jsxs("figure",{className:"my-8 sm:my-10 space-y-2.5",children:[a.jsxs("div",{className:R("relative overflow-hidden border",o?"border-skeleton-blood bg-[#110B0C] shadow-skeleton-card":"border-human-sand/85 bg-human-parchment/45 shadow-human-card"),children:[a.jsx("img",{src:t,alt:e,loading:"lazy",className:R("w-full object-cover",r==="portrait"?"aspect-[4/5] object-top":r==="square"?"aspect-square":"aspect-[16/10]")}),a.jsx("span",{"aria-hidden":"true",className:R("pointer-events-none absolute top-3 left-3 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em]",o?"bg-black/75 border border-skeleton-blood text-skeleton-bone/85":"bg-human-bone-white/90 border border-human-sand text-human-taupe"),children:n})]}),a.jsx("figcaption",{className:R("font-editorial italic text-sm sm:text-base pl-3 border-l",o?"border-brand-crimson-bright/65 text-skeleton-bone/75":"border-brand-crimson/45 text-human-taupe"),children:s})]})},Gs=({milestone:t,tone:e="human"})=>{const s=e!=="human";return a.jsxs("aside",{"aria-label":`Timeline note: ${t.era}`,className:R("my-8 border-y py-4 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",s?"border-skeleton-blood/80 bg-[#140D0E]/55":"border-human-sand/75 bg-human-parchment/30"),children:[a.jsxs("div",{className:"space-y-1 shrink-0",children:[a.jsx("span",{className:R("block font-mono text-[9.5px] uppercase tracking-[0.22em]",s?"text-brand-crimson-bright":"text-brand-crimson"),children:t.era}),a.jsx("p",{className:R("font-editorial text-lg font-semibold",s?"text-skeleton-ash":"text-human-ink"),children:t.label})]}),a.jsx("p",{className:R("font-ui text-xs sm:text-sm max-w-md leading-relaxed",s?"text-skeleton-bone/75":"text-human-taupe"),children:t.detail})]})},Us=["Hazel","Elliana","Shharanya","Raspberry","Roman","Hades","Sai","Kalos","Kiwi"],Qs=({chapter:t})=>{const e=t.tone!=="human";switch(t.visualKind){case"discord-archive":return a.jsxs("div",{className:"my-8 border-y border-human-sand/80 py-6 space-y-4",children:[a.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.2em]",children:[a.jsx("span",{className:"text-brand-crimson",children:"Archive Log · Discord Community"}),a.jsx("span",{className:"text-human-taupe",children:"~12,000 Members · Automation Origin"})]}),a.jsxs("div",{className:"flex flex-wrap gap-2.5 pt-1",children:[Us.map(s=>a.jsx("span",{className:"px-3 py-1 border border-human-sand/85 bg-human-bone-white font-editorial italic text-base text-human-ink",children:s},s)),a.jsx("span",{className:"px-3 py-1 font-editorial italic text-base text-human-taupe",children:"& so many others…"})]})]});case"tutorial-terminal":return a.jsxs("div",{className:"my-8 border-l-2 border-brand-crimson bg-[#F3E9D8]/75 p-5 sm:p-6 font-mono text-xs text-human-ink space-y-2",children:[a.jsxs("div",{className:"flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-human-taupe border-b border-human-sand/70 pb-2",children:[a.jsx("span",{children:"Notebook · Sakho Assistant (First Attempt)"}),a.jsx("span",{children:"Paused Tutorials → Screenshots"})]}),a.jsxs("p",{className:"text-[11px] sm:text-xs text-human-ink/85 leading-relaxed pt-1",children:["> watch tutorial frame by frame",a.jsx("br",{}),"> pause · transcribe · test command · debug error",a.jsx("br",{}),a.jsx("span",{className:"text-brand-crimson",children:"# 2020 Boards (Highest Mark in School) → Biology & Mathematics"})]})]});case"mobile-sparrow":return a.jsxs("div",{className:"my-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center border-y border-human-sand/80 py-6",children:[a.jsx("div",{className:"sm:col-span-5 flex justify-center",children:a.jsxs("div",{className:"w-44 aspect-[9/16] rounded-[1.5rem] border-2 border-human-ink/80 bg-[#171412] text-human-bone-white p-4 flex flex-col justify-between shadow-human-card",children:[a.jsxs("div",{className:"flex items-center justify-between text-[8px] font-mono tracking-widest text-human-sand/75",children:[a.jsx("span",{children:"DATA: ~700 MB/DAY"}),a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-brand-crimson-bright"})]}),a.jsxs("div",{className:"space-y-2 text-center my-auto",children:[a.jsx("p",{className:"font-logo text-2xl tracking-wide text-human-bone-white",children:"SPARROW"}),a.jsx("p",{className:"font-mono text-[8.5px] uppercase tracking-[0.18em] text-brand-crimson-bright",children:"Mobile-Built Concept"}),a.jsx("div",{className:"h-px w-10 mx-auto bg-human-sand/40"}),a.jsx("p",{className:"font-mono text-[8px] text-human-sand/80 leading-relaxed",children:"Built & deployed solely on a phone screen"})]}),a.jsx("p",{className:"text-center font-mono text-[8px] uppercase tracking-[0.2em] text-human-taupe",children:"~48 Hours"})]})}),a.jsxs("div",{className:"sm:col-span-7 space-y-2",children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson",children:"Artifact · First Deployment"}),a.jsxs("p",{className:"font-editorial text-3xl sm:text-4xl font-semibold text-human-ink leading-tight",children:["One Phone.",a.jsx("br",{}),"700 MB Daily Data.",a.jsx("br",{}),"Project Sparrow."]}),a.jsx("p",{className:"font-ui text-xs sm:text-sm text-human-taupe leading-relaxed pt-1",children:"No desktop workstation, no studio hardware — just the bird symbolism borrowed from the early internet era and published live."})]})]});case"college-archive":return a.jsxs("div",{className:"my-8 border-y border-human-sand/80 py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start",children:[a.jsxs("div",{className:"md:col-span-6 space-y-2.5",children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson",children:"PACET Mentors & Gratitude"}),a.jsxs("ul",{className:"space-y-1.5 font-editorial text-lg text-human-ink",children:[a.jsxs("li",{children:[a.jsx("strong",{className:"font-semibold",children:"Yamini Priya Ma'am"})," — first coding teacher in Year I"]}),a.jsxs("li",{children:[a.jsx("strong",{className:"font-semibold",children:"Jenani (Senior)"})," — Python & hackathon encouragement"]}),a.jsxs("li",{children:[a.jsx("strong",{className:"font-semibold",children:"Malathi Ma'am & HOD Yuvaraj Sir"})," — early trust & support"]})]})]}),a.jsxs("div",{className:"md:col-span-6 md:border-l border-human-sand/70 md:pl-6 space-y-2",children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.22em] text-human-taupe",children:"Year I AI Assistant · Experimental Study"}),a.jsx("p",{className:"font-logo text-4xl sm:text-5xl text-brand-crimson leading-none",children:"~82%"}),a.jsx("p",{className:"font-ui text-xs text-human-taupe leading-relaxed",children:"Observed on an online evaluation scale used internally during experiments to test bottom-up conversational personalisation (not an independent clinical benchmark)."})]})]});case"hackathon-clock":return a.jsxs("div",{className:"my-8 relative overflow-hidden border-y border-human-sand/80 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[a.jsxs("div",{children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.24em] text-brand-crimson",children:"Reset Interlude · Second Round"}),a.jsx("p",{className:"font-editorial text-2xl sm:text-3xl font-semibold text-human-ink mt-1",children:"Decentralised Social Platform Sprint"})]}),a.jsx("span",{"aria-hidden":"true",className:"font-logo text-6xl sm:text-7xl leading-none text-brand-crimson/80 select-none",children:"24H"})]});case"luvion-monograph":return a.jsxs("div",{className:"my-8 border border-human-sand/90 bg-human-bone-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6",children:[a.jsxs("div",{className:"space-y-2 max-w-lg",children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.24em] text-brand-crimson",children:"Founded Year II · Collaborative Collective"}),a.jsx("h4",{className:"font-logo text-4xl sm:text-5xl tracking-wide text-human-ink",children:"LUVION"}),a.jsx("p",{className:"font-editorial italic text-lg text-human-taupe leading-relaxed",children:"A shared space created for people who carry the instinct to experiment, learn together, and ship tangible software."})]}),a.jsxs("div",{className:"shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-human-taupe border-l border-brand-crimson/45 pl-4 space-y-1",children:[a.jsx("span",{className:"block text-brand-crimson",children:"Identity"}),a.jsx("span",{className:"block",children:"People > Titles"}),a.jsx("span",{className:"block",children:"Real Projects"})]})]});case"hyderabad-dispatch":return a.jsxs("div",{className:"my-8 border-y border-human-sand/85 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",children:[a.jsxs("div",{className:"space-y-1.5",children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson",children:"03:00 AM Dispatch · Google's Agentathon"}),a.jsx("p",{className:"font-editorial text-2xl sm:text-3xl font-semibold text-human-ink",children:"PACET → Hyderabad"}),a.jsx("p",{className:"font-ui text-xs text-human-taupe",children:"Included participation in an event associated with a Guinness World Record."})]}),a.jsx("span",{className:"font-mono text-2xl sm:text-3xl tracking-widest text-brand-crimson/85 shrink-0",children:"03:00"})]});case"sakho-emergence":return a.jsxs("div",{className:"my-8 border-y border-brand-crimson/45 py-6 flex flex-col sm:flex-row items-center gap-6",children:[a.jsx("img",{src:Fe.artwork.botanicalRoses.src,alt:"Crimson rose and thorn visual emblem",loading:"lazy",className:"w-24 h-24 object-contain shrink-0 opacity-90"}),a.jsxs("div",{className:"space-y-1.5 text-center sm:text-left",children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson-bright",children:"Visual Form · Evolution"}),a.jsx("p",{className:"font-editorial italic text-xl sm:text-2xl text-skeleton-ash",children:"“Ashok → SAKHO115 → Skeleton Sakho.”"}),a.jsx("p",{className:"font-ui text-xs text-skeleton-bone/75",children:"Roses, blood, bone-white, and obsidian — giving an ambitious mindset a lasting visual architecture."})]})]});case"duality-split":return a.jsxs("div",{className:"my-10 grid grid-cols-1 md:grid-cols-2 border border-skeleton-blood/85 overflow-hidden",children:[a.jsxs("div",{className:"bg-human-bone-white text-human-ink p-6 sm:p-8 space-y-3 border-b md:border-b-0 md:border-r border-human-sand",children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.24em] text-brand-crimson",children:"Side I · Peaceful Life"}),a.jsx("h4",{className:"font-logo text-4xl",children:"ASHOK"}),a.jsx("p",{className:"font-editorial text-base sm:text-lg text-human-ink/85 leading-relaxed",children:"Studies, family, ordinary mornings, gratitude to parents, my sister, and especially my mother."}),a.jsx("span",{className:"block font-signature text-2xl text-brand-crimson pt-1",children:"Ashok can live."})]}),a.jsxs("div",{className:"bg-[#120B0C] text-skeleton-ash p-6 sm:p-8 space-y-3",children:[a.jsx("p",{className:"font-mono text-[10px] uppercase tracking-[0.24em] text-brand-crimson-bright",children:"Side II · Creative Architecture"}),a.jsx("h4",{className:"font-logo text-4xl text-white",children:"SAKHO115"}),a.jsx("p",{className:"font-editorial text-base sm:text-lg text-skeleton-bone/85 leading-relaxed",children:"Builds, experiments, takes risks, and refuses to leave curious dreams sitting untouched in notebooks."}),a.jsx("span",{className:"block font-signature text-2xl text-brand-crimson-bright pt-1",children:"Sakho can build."})]})]});default:return null}},Zs=({chapter:t})=>{const e=t.tone==="dusk",s=t.tone==="obsidian",n=e||s;return a.jsx(Pa,{id:t.id,ariaLabel:`Chapter ${t.roman}: ${t.title}`,className:R("py-20 sm:py-28 border-t transition-colors duration-700",s?"border-skeleton-blood/70 bg-[#0B090A] text-skeleton-ash":e?"border-brand-crimson/40 bg-gradient-to-b from-[#E8DBC7]/55 via-[#241516] to-[#110C0D] text-skeleton-ash":"border-human-sand/60 bg-transparent text-human-ink"),children:a.jsx("div",{className:"max-w-5xl mx-auto px-4 sm:px-8",children:a.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start",children:[a.jsxs("div",{className:"lg:col-span-4 lg:sticky lg:top-20 space-y-3",children:[a.jsx("span",{"aria-hidden":"true",className:R("sakho-chapter-numeral block text-7xl sm:text-8xl leading-none select-none",n?"text-brand-crimson/70":"text-human-sand/85"),children:t.roman}),a.jsxs("p",{className:R("font-mono text-[10px] tracking-[0.22em] uppercase",n?"text-brand-crimson-bright":"text-brand-crimson"),children:["Chapter ",t.roman," · ",t.numberLabel]}),a.jsx(kt,{as:"h2",mode:"words",className:R("font-editorial text-3xl sm:text-4xl font-semibold leading-[1.08]",n?"text-white":"text-human-ink"),children:t.title}),a.jsx("p",{className:R("font-mono text-[10px] tracking-[0.18em] uppercase pt-1 border-t",n?"border-skeleton-blood/70 text-skeleton-bone/65":"border-human-sand/75 text-human-taupe"),children:t.eraTag})]}),a.jsxs("div",{className:"lg:col-span-8 space-y-5",children:[a.jsx("p",{className:R("font-editorial text-xl sm:text-2xl leading-[1.68] font-medium",n?"text-skeleton-ash":"text-human-ink"),children:t.visualKind==="opening-margin"?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"float-left font-logo text-6xl leading-[0.78] pr-3 pt-1 text-brand-crimson",children:t.lead.charAt(0)}),t.lead.slice(1)]}):t.lead}),t.visualKind==="reality-oversize"&&t.pullQuote&&a.jsx(wt,{text:t.pullQuote.text,annotation:t.pullQuote.annotation,oversized:!0,tone:t.tone}),a.jsx("div",{className:"space-y-4",children:t.paragraphs.map((r,i)=>a.jsx("p",{className:R("font-editorial text-[1.14rem] sm:text-[1.22rem] leading-[1.82]",n?"text-skeleton-bone/90":"text-human-ink/88",(r==="Discord."||r==="SAKHO115."||r==="Skeleton Sakho."||r==="And he's still building.")&&(n?"text-2xl sm:text-3xl font-semibold text-white pt-1":"text-2xl sm:text-3xl font-semibold text-brand-crimson pt-1")),children:r},i))}),a.jsx(Qs,{chapter:t}),t.visualKind!=="reality-oversize"&&t.pullQuote&&a.jsx(wt,{text:t.pullQuote.text,annotation:t.pullQuote.annotation,tone:t.tone}),t.image&&a.jsx(_s,{src:t.image.src,alt:t.image.alt,caption:t.image.caption,catalogCode:t.image.catalogCode,aspect:t.image.aspect,tone:t.tone}),t.timelineNote&&a.jsx(Gs,{milestone:t.timelineNote,tone:t.tone})]})]})})})},Js=({onReturnHuman:t,onEnterSkeleton:e})=>a.jsxs("section",{id:"story-epilogue","aria-label":"Chronicle Epilogue — Emergence of Skeleton Sakho",className:"relative min-h-[100dvh] w-full bg-[#090708] text-skeleton-ash border-t border-skeleton-blood/80 py-20 sm:py-28 flex items-center overflow-hidden",children:[a.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 z-0",style:{background:"radial-gradient(circle at 68% 36%, rgba(122, 30, 32, 0.34) 0%, rgba(26, 15, 15, 0.85) 48%, #070607 100%)"}}),a.jsxs("div",{className:"relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center",children:[a.jsx("div",{className:"lg:col-span-5 flex justify-center",children:a.jsxs("figure",{className:"relative w-full max-w-[360px] sm:max-w-[410px]",children:[a.jsx("svg",{viewBox:"0 0 360 480","aria-hidden":"true",className:"pointer-events-none absolute inset-0 w-full h-full opacity-45",fill:"none",children:a.jsx("path",{d:"M42 465 V180 C42 74 126 24 180 18 C234 24 318 74 318 180 V465",stroke:"#7A1E20",strokeWidth:"1.2",strokeDasharray:"4 5"})}),a.jsx("div",{className:"relative z-10 aspect-[2/3] flex items-end justify-center pt-6",children:a.jsx("img",{src:Fe.artwork.sk002SkeletonHero.src,alt:"Skeleton Sakho — Hooded Figure with Thorny Vines, Crimson Roses, and Restrained Blue Flame",loading:"lazy",width:682,height:1024,className:"h-full w-auto object-contain object-bottom drop-shadow-[0_22px_50px_rgba(0,0,0,0.92)]"})}),a.jsxs("figcaption",{className:"mt-3 pt-2 border-t border-skeleton-blood/75 flex items-center justify-between text-[9.5px] font-mono uppercase tracking-[0.2em] text-skeleton-bone/70",children:[a.jsx("span",{children:"Ref // SK-002 · Tomb Guardian"}),a.jsxs("span",{className:"inline-flex items-center gap-1.5 text-brand-blue-flame",children:[a.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-brand-blue-flame shadow-[0_0_8px_rgba(56,189,248,0.85)]"}),a.jsx("span",{children:"Awakened"})]})]})]})}),a.jsxs("div",{className:"lg:col-span-7 space-y-6 text-center lg:text-left",children:[a.jsx("p",{className:"font-mono text-[10px] tracking-[0.28em] uppercase text-brand-crimson-bright",children:"End of Part One · Chronicler's Oath"}),a.jsxs("div",{className:"space-y-1",children:[a.jsxs("h2",{className:"font-logo text-[4.5rem] sm:text-[6rem] lg:text-[7rem] leading-[0.86] tracking-[-0.02em] text-skeleton-ash origin-center lg:origin-left scale-x-[0.92]",children:["SAKHO",a.jsx("span",{className:"text-brand-crimson-bright",children:"115"})]}),a.jsx("p",{className:"font-ui text-xs sm:text-sm tracking-[0.34em] uppercase text-brand-crimson-bright",children:"SKELETON, BLOOD & ROSES"})]}),a.jsx(kt,{as:"blockquote",mode:"words",className:"font-editorial italic text-2xl sm:text-3xl lg:text-[2.35rem] leading-[1.3] text-white max-w-xl mx-auto lg:mx-0",children:"“Protecting Ashok's peaceful life, while never allowing his dreams to gather dust.”"}),a.jsx("p",{className:"font-signature text-3xl text-brand-crimson-bright pt-1",children:"— SAKHO115"}),a.jsxs("div",{className:"pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4",children:[a.jsx(Ut,{children:a.jsxs("button",{type:"button",onClick:e,"data-cursor":"ENTER",className:"sakho-gothic-cta group inline-flex items-center gap-3 px-7 py-3.5 rounded-xl font-ui text-xs tracking-[0.22em] uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",children:[a.jsx("span",{children:"Enter Skeleton World"}),a.jsx(Nt,{size:15,className:"transition-transform duration-300 group-hover:translate-x-1.5"})]})}),a.jsxs("button",{type:"button",onClick:t,"data-cursor":"SWITCH",className:"inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-skeleton-blood bg-black/55 font-ui text-xs tracking-[0.2em] uppercase text-skeleton-bone hover:border-human-sand hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",children:[a.jsx(ea,{size:14,className:"text-human-sand"}),a.jsx("span",{children:"Return to Human World"})]})]})]})]})]}),on=({onBackToHumanWorld:t,onEnterSkeletonWorld:e})=>{const{prefersReducedMotion:s}=Qt(),{scrollToElement:n}=Zt(!1),[r,i]=m.useState(pe[0].id);m.useEffect(()=>{if(!("IntersectionObserver"in window))return;const d=new IntersectionObserver(p=>{const h=p.filter(u=>u.isIntersecting).sort((u,f)=>f.intersectionRatio-u.intersectionRatio);h[0]?.target?.id&&i(h[0].target.id)},{rootMargin:"-20% 0px -55% 0px",threshold:[.05,.25]});return pe.forEach(({id:p})=>{const h=document.getElementById(p);h&&d.observe(h)}),()=>d.disconnect()},[]);const o=pe.find(d=>d.id===r)??pe[0],l=o.tone!=="human",c=d=>{i(d),n(d)};return a.jsxs("article",{className:"relative min-h-[100dvh] bg-human-bone-white text-human-ink selection:bg-brand-crimson/20 selection:text-brand-crimson",children:[a.jsx(Ws,{onBack:t,backLabel:"Back to Human World",onJumpToChapter:c,navStatus:{label:"Chronicle",detail:"The Boy Who Built A Second World"},name:{first:"Ashok",last:"Sakho115"},intro:{roles:["Builder","Creator","Author"],headline:["The Boy Who Built","A Second World"],description:"An unfinished chronicle of curiosity, ambition, and becoming. A story by Ashok R."},portrait:{src:Fe.artwork.hs002HumanHero.src,alt:"Ashok (Human Sakho) — Portrait Cutout",width:682,height:1024},books:aa,bookCard:{href:"#chapter-01",open:"Open folio excerpt",close:"Close and view next folio",folio:"115"},letter:ta,socialLinks:[{label:"Read Chapters",href:"#chapter-01"},{label:"GitHub",href:"https://github.com/Sakho115"}],reducedMotion:s}),a.jsx(Xs,{isDarkTone:l,activeRoman:o.roman}),a.jsx(Ks,{chapters:pe,activeChapterId:r,isDarkTone:l,onSelectChapter:c,onBackToHumanWorld:t}),a.jsx("main",{id:"story-chapters","aria-label":"Biography Chapters I through XII",children:pe.map(d=>a.jsx(Zs,{chapter:d},d.id))}),a.jsx(Js,{onReturnHuman:t,onEnterSkeleton:e})]})};export{on as StoryPage,on as default};
