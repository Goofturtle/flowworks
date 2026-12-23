var ut,k,n1,Ke,a1,jt,O1,dt={},o1=[],N1=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;function He(e,t){for(var r in t)e[r]=t[r];return e}function s1(e){var t=e.parentNode;t&&t.removeChild(e)}function fe(e,t,r){var n,i,a,f={};for(a in t)a=="key"?n=t[a]:a=="ref"?i=t[a]:f[a]=t[a];if(arguments.length>2&&(f.children=arguments.length>3?ut.call(arguments,2):r),typeof e=="function"&&e.defaultProps!=null)for(a in e.defaultProps)f[a]===void 0&&(f[a]=e.defaultProps[a]);return lt(e,f,n,i,null)}function lt(e,t,r,n,i){var a={type:e,props:t,key:r,ref:n,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:i??++n1};return k.vnode!=null&&k.vnode(a),a}function vt(e){return e.children}function ct(e,t){this.props=e,this.context=t}function Re(e,t){if(t==null)return e.__?Re(e.__,e.__.__k.indexOf(e)+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Re(e):null}function i1(e){var t,r;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null){e.__e=e.__c.base=r.__e;break}return i1(e)}}function zt(e){(!e.__d&&(e.__d=!0)&&Ke.push(e)&&!pt.__r++||jt!==k.debounceRendering)&&((jt=k.debounceRendering)||a1)(pt)}function pt(){for(var e;pt.__r=Ke.length;)e=Ke.sort(function(t,r){return t.__v.__b-r.__v.__b}),Ke=[],e.some(function(t){var r,n,i,a,f,p;t.__d&&(f=(a=(r=t).__v).__e,(p=r.__P)&&(n=[],(i=He({},a)).__v=a.__v+1,Qt(p,a,i,r.__n,p.ownerSVGElement!==void 0,a.__h!=null?[f]:null,n,f??Re(a),a.__h),d1(n,a),a.__e!=f&&i1(a)))})}function l1(e,t,r,n,i,a,f,p,h,v){var s,m,l,d,u,_,b,x=n&&n.__k||o1,V=x.length;for(r.__k=[],s=0;s<t.length;s++)if((d=r.__k[s]=(d=t[s])==null||typeof d=="boolean"?null:typeof d=="string"||typeof d=="number"||typeof d=="bigint"?lt(null,d,null,null,d):Array.isArray(d)?lt(vt,{children:d},null,null,null):d.__b>0?lt(d.type,d.props,d.key,null,d.__v):d)!=null){if(d.__=r,d.__b=r.__b+1,(l=x[s])===null||l&&d.key==l.key&&d.type===l.type)x[s]=void 0;else for(m=0;m<V;m++){if((l=x[m])&&d.key==l.key&&d.type===l.type){x[m]=void 0;break}l=null}Qt(e,d,l=l||dt,i,a,f,p,h,v),u=d.__e,(m=d.ref)&&l.ref!=m&&(b||(b=[]),l.ref&&b.push(l.ref,null,d),b.push(m,d.__c||u,d)),u!=null?(_==null&&(_=u),typeof d.type=="function"&&d.__k!=null&&d.__k===l.__k?d.__d=h=c1(d,h,e):h=f1(e,d,l,x,u,h),v||r.type!=="option"?typeof r.type=="function"&&(r.__d=h):e.value=""):h&&l.__e==h&&h.parentNode!=e&&(h=Re(l))}for(r.__e=_,s=V;s--;)x[s]!=null&&(typeof r.type=="function"&&x[s].__e!=null&&x[s].__e==r.__d&&(r.__d=Re(n,s+1)),h1(x[s],x[s]));if(b)for(s=0;s<b.length;s++)p1(b[s],b[++s],b[++s])}function c1(e,t,r){var n,i;for(n=0;n<e.__k.length;n++)(i=e.__k[n])&&(i.__=e,t=typeof i.type=="function"?c1(i,t,r):f1(r,i,i,e.__k,i.__e,t));return t}function f1(e,t,r,n,i,a){var f,p,h;if(t.__d!==void 0)f=t.__d,t.__d=void 0;else if(r==null||i!=a||i.parentNode==null)e:if(a==null||a.parentNode!==e)e.appendChild(i),f=null;else{for(p=a,h=0;(p=p.nextSibling)&&h<n.length;h+=2)if(p==i)break e;e.insertBefore(i,a),f=a}return f!==void 0?f:i.nextSibling}function Ut(e,t,r){t[0]==="-"?e.setProperty(t,r):e[t]=r==null?"":typeof r!="number"||N1.test(t)?r:r+"px"}function it(e,t,r,n,i){var a;e:if(t==="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)r&&t in r||Ut(e.style,t,"");if(r)for(t in r)n&&r[t]===n[t]||Ut(e.style,t,r[t])}else if(t[0]==="o"&&t[1]==="n")a=t!==(t=t.replace(/Capture$/,"")),t=t.toLowerCase()in e?t.toLowerCase().slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=r,r?n||e.addEventListener(t,a?Ot:Yt,a):e.removeEventListener(t,a?Ot:Yt,a);else if(t!=="dangerouslySetInnerHTML"){if(i)t=t.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(t!=="href"&&t!=="list"&&t!=="form"&&t!=="tabIndex"&&t!=="download"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r!=null&&(r!==!1||t[0]==="a"&&t[1]==="r")?e.setAttribute(t,r):e.removeAttribute(t))}}function Yt(e){this.l[e.type+!1](k.event?k.event(e):e)}function Ot(e){this.l[e.type+!0](k.event?k.event(e):e)}function Qt(e,t,r,n,i,a,f,p,h){var v,s,m,l,d,u,_,b,x,V,Q,w=t.type;if(t.constructor!==void 0)return null;r.__h!=null&&(h=r.__h,p=t.__e=r.__e,t.__h=null,a=[p]),(v=k.__b)&&v(t);try{e:if(typeof w=="function"){if(b=t.props,x=(v=w.contextType)&&n[v.__c],V=v?x?x.props.value:v.__:n,r.__c?_=(s=t.__c=r.__c).__=s.__E:("prototype"in w&&w.prototype.render?t.__c=s=new w(b,V):(t.__c=s=new ct(b,V),s.constructor=w,s.render=X1),x&&x.sub(s),s.props=b,s.state||(s.state={}),s.context=V,s.__n=n,m=s.__d=!0,s.__h=[]),s.__s==null&&(s.__s=s.state),w.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=He({},s.__s)),He(s.__s,w.getDerivedStateFromProps(b,s.__s))),l=s.props,d=s.state,m)w.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(w.getDerivedStateFromProps==null&&b!==l&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(b,V),!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(b,s.__s,V)===!1||t.__v===r.__v){s.props=b,s.state=s.__s,t.__v!==r.__v&&(s.__d=!1),s.__v=t,t.__e=r.__e,t.__k=r.__k,t.__k.forEach(function(R){R&&(R.__=t)}),s.__h.length&&f.push(s);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(b,s.__s,V),s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(l,d,u)})}s.context=V,s.props=b,s.state=s.__s,(v=k.__r)&&v(t),s.__d=!1,s.__v=t,s.__P=e,v=s.render(s.props,s.state,s.context),s.state=s.__s,s.getChildContext!=null&&(n=He(He({},n),s.getChildContext())),m||s.getSnapshotBeforeUpdate==null||(u=s.getSnapshotBeforeUpdate(l,d)),Q=v!=null&&v.type===vt&&v.key==null?v.props.children:v,l1(e,Array.isArray(Q)?Q:[Q],t,r,n,i,a,f,p,h),s.base=t.__e,t.__h=null,s.__h.length&&f.push(s),_&&(s.__E=s.__=null),s.__e=!1}else a==null&&t.__v===r.__v?(t.__k=r.__k,t.__e=r.__e):t.__e=G1(r.__e,t,r,n,i,a,f,h);(v=k.diffed)&&v(t)}catch(R){t.__v=null,(h||a!=null)&&(t.__e=p,t.__h=!!h,a[a.indexOf(p)]=null),k.__e(R,t,r)}}function d1(e,t){k.__c&&k.__c(t,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(n){n.call(r)})}catch(n){k.__e(n,r.__v)}})}function G1(e,t,r,n,i,a,f,p){var h,v,s,m=r.props,l=t.props,d=t.type,u=0;if(d==="svg"&&(i=!0),a!=null){for(;u<a.length;u++)if((h=a[u])&&(h===e||(d?h.localName==d:h.nodeType==3))){e=h,a[u]=null;break}}if(e==null){if(d===null)return document.createTextNode(l);e=i?document.createElementNS("http://www.w3.org/2000/svg",d):document.createElement(d,l.is&&l),a=null,p=!1}if(d===null)m===l||p&&e.data===l||(e.data=l);else{if(a=a&&ut.call(e.childNodes),v=(m=r.props||dt).dangerouslySetInnerHTML,s=l.dangerouslySetInnerHTML,!p){if(a!=null)for(m={},u=0;u<e.attributes.length;u++)m[e.attributes[u].name]=e.attributes[u].value;(s||v)&&(s&&(v&&s.__html==v.__html||s.__html===e.innerHTML)||(e.innerHTML=s&&s.__html||""))}if((function(_,b,x,V,Q){var w;for(w in x)w==="children"||w==="key"||w in b||it(_,w,null,x[w],V);for(w in b)Q&&typeof b[w]!="function"||w==="children"||w==="key"||w==="value"||w==="checked"||x[w]===b[w]||it(_,w,b[w],x[w],V)})(e,l,m,i,p),s)t.__k=[];else if(u=t.props.children,l1(e,Array.isArray(u)?u:[u],t,r,n,i&&d!=="foreignObject",a,f,a?a[0]:r.__k&&Re(r,0),p),a!=null)for(u=a.length;u--;)a[u]!=null&&s1(a[u]);p||("value"in l&&(u=l.value)!==void 0&&(u!==e.value||d==="progress"&&!u)&&it(e,"value",u,m.value,!1),"checked"in l&&(u=l.checked)!==void 0&&u!==e.checked&&it(e,"checked",u,m.checked,!1))}return e}function p1(e,t,r){try{typeof e=="function"?e(t):e.current=t}catch(n){k.__e(n,r)}}function h1(e,t,r){var n,i;if(k.unmount&&k.unmount(e),(n=e.ref)&&(n.current&&n.current!==e.__e||p1(n,null,t)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){k.__e(a,t)}n.base=n.__P=null}if(n=e.__k)for(i=0;i<n.length;i++)n[i]&&h1(n[i],t,typeof e.type!="function");r||e.__e==null||s1(e.__e),e.__e=e.__d=void 0}function X1(e,t,r){return this.constructor(e,r)}function u1(e,t,r){var n,i,a;k.__&&k.__(e,t),i=(n=typeof r=="function")?null:r&&r.__k||t.__k,a=[],Qt(t,e=(!n&&r||t).__k=fe(vt,null,[e]),i||dt,dt,t.ownerSVGElement!==void 0,!n&&r?[r]:i?null:t.firstChild?ut.call(t.childNodes):null,a,!n&&r?r:i?i.__e:t.firstChild,n),d1(a,e)}ut=o1.slice,k={__e:function(e,t){for(var r,n,i;t=t.__;)if((r=t.__c)&&!r.__)try{if((n=r.constructor)&&n.getDerivedStateFromError!=null&&(r.setState(n.getDerivedStateFromError(e)),i=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e),i=r.__d),i)return r.__E=r}catch(a){e=a}throw e}},n1=0,ct.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=He({},this.state),typeof e=="function"&&(e=e(He({},r),this.props)),e&&He(r,e),e!=null&&this.__v&&(t&&this.__h.push(t),zt(this))},ct.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),zt(this))},ct.prototype.render=vt,Ke=[],a1=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,pt.__r=0,O1=0;var Je,ae,Nt,ht=0,Lt=[],Gt=k.__b,Xt=k.__r,Kt=k.diffed,Jt=k.__c,e1=k.unmount;function mt(e,t){k.__h&&k.__h(ae,e,ht||t),ht=0;var r=ae.__H||(ae.__H={__:[],__h:[]});return e>=r.__.length&&r.__.push({}),r.__[e]}function O(e){return ht=1,K1(v1,e)}function K1(e,t,r){var n=mt(Je++,2);return n.t=e,n.__c||(n.__=[r?r(t):v1(void 0,t),function(i){var a=n.t(n.__[0],i);n.__[0]!==a&&(n.__=[a,n.__[1]],n.__c.setState({}))}],n.__c=ae),n.__}function Be(e,t){var r=mt(Je++,3);!k.__s&&Ht(r.__H,t)&&(r.__=e,r.__H=t,ae.__H.__h.push(r))}function Ie(e,t){var r=mt(Je++,4);!k.__s&&Ht(r.__H,t)&&(r.__=e,r.__H=t,ae.__h.push(r))}function ge(e){return ht=5,et(function(){return{current:e}},[])}function et(e,t){var r=mt(Je++,7);return Ht(r.__H,t)&&(r.__=e(),r.__H=t,r.__h=e),r.__}function J1(){Lt.forEach(function(e){if(e.__P)try{e.__H.__h.forEach(ft),e.__H.__h.forEach(xt),e.__H.__h=[]}catch(t){e.__H.__h=[],k.__e(t,e.__v)}}),Lt=[]}k.__b=function(e){ae=null,Gt&&Gt(e)},k.__r=function(e){Xt&&Xt(e),Je=0;var t=(ae=e.__c).__H;t&&(t.__h.forEach(ft),t.__h.forEach(xt),t.__h=[])},k.diffed=function(e){Kt&&Kt(e);var t=e.__c;t&&t.__H&&t.__H.__h.length&&(Lt.push(t)!==1&&Nt===k.requestAnimationFrame||((Nt=k.requestAnimationFrame)||function(r){var n,i=function(){clearTimeout(a),t1&&cancelAnimationFrame(n),setTimeout(r)},a=setTimeout(i,100);t1&&(n=requestAnimationFrame(i))})(J1)),ae=void 0},k.__c=function(e,t){t.some(function(r){try{r.__h.forEach(ft),r.__h=r.__h.filter(function(n){return!n.__||xt(n)})}catch(n){t.some(function(i){i.__h&&(i.__h=[])}),t=[],k.__e(n,r.__v)}}),Jt&&Jt(e,t)},k.unmount=function(e){e1&&e1(e);var t=e.__c;if(t&&t.__H)try{t.__H.__.forEach(ft)}catch(r){k.__e(r,t.__v)}};var t1=typeof requestAnimationFrame=="function";function ft(e){var t=ae;typeof e.__c=="function"&&e.__c(),ae=t}function xt(e){var t=ae;e.__c=e.__(),ae=t}function Ht(e,t){return!e||e.length!==t.length||t.some(function(r,n){return r!==e[n]})}function v1(e,t){return typeof t=="function"?t(e):t}var m1=function(e,t,r,n){var i;t[0]=0;for(var a=1;a<t.length;a++){var f=t[a++],p=t[a]?(t[0]|=f?1:2,r[t[a++]]):t[++a];f===3?n[0]=p:f===4?n[1]=Object.assign(n[1]||{},p):f===5?(n[1]=n[1]||{})[t[++a]]=p:f===6?n[1][t[++a]]+=p+"":f?(i=e.apply(p,m1(e,p,r,["",null])),n.push(i),p[0]?t[0]|=2:(t[a-2]=0,t[a]=i)):n.push(p)}return n},r1=new Map,g=function(e){var t=r1.get(this);return t||(t=new Map,r1.set(this,t)),(t=m1(this,t.get(e)||(t.set(e,t=(function(r){for(var n,i,a=1,f="",p="",h=[0],v=function(l){a===1&&(l||(f=f.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?h.push(0,l,f):a===3&&(l||f)?(h.push(3,l,f),a=2):a===2&&f==="..."&&l?h.push(4,l,0):a===2&&f&&!l?h.push(5,0,!0,f):a>=5&&((f||!l&&a===5)&&(h.push(a,0,f,i),a=6),l&&(h.push(a,l,0,i),a=6)),f=""},s=0;s<r.length;s++){s&&(a===1&&v(),v(s));for(var m=0;m<r[s].length;m++)n=r[s][m],a===1?n==="<"?(v(),h=[h],a=3):f+=n:a===4?f==="--"&&n===">"?(a=1,f=""):f=n+f[0]:p?n===p?p="":f+=n:n==='"'||n==="'"?p=n:n===">"?(v(),a=1):a&&(n==="="?(a=5,i=f,f=""):n==="/"&&(a<5||r[s][m+1]===">")?(v(),a===3&&(h=h[0]),a=h,(h=h[0]).push(2,0,a),a=0):n===" "||n==="	"||n===`
`||n==="\r"?(v(),a=2):f+=n),a===3&&f==="!--"&&(a=4,h=h[0])}return v(),h})(e)),t),arguments,[])).length>1?t:t[0]}.bind(fe);var er=e=>e.split("-").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(""),g1=new Set;function $1({name:e,size:t=16,stroke:r=1.75,class:n,style:i,...a}){let f=window.lucide&&window.lucide.icons,p=f&&f[er(e||"")];return p?(p[0]==="svg"&&(p=p[2]),fe("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":r,"stroke-linecap":"round","stroke-linejoin":"round",class:n,style:i,"aria-hidden":"true",...a},p.map(([h,v],s)=>fe(h,{key:s,...v})))):(g1.has(e)||(g1.add(e),console.warn("[icon] missing: "+e)),fe("span",{class:"icon-missing","data-icon-missing":e,style:`font-size:${t}px`}))}function gt({size:e=16,spin:t,class:r,style:n}){return fe("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"currentColor",class:r,"aria-hidden":"true",style:(t?"animation:spin 2.4s linear infinite;":"")+(n||"")},fe("path",{d:"M10.5 3.5c.55 4.3 2.7 6.45 7 7-4.3.55-6.45 2.7-7 7-.55-4.3-2.7-6.45-7-7 4.3-.55 6.45-2.7 7-7Z"}),fe("path",{d:"M18.5 14.5c.25 1.9 1.1 2.75 3 3-1.9.25-2.75 1.1-3 3-.25-1.9-1.1-2.75-3-3 1.9-.25 2.75-1.1 3-3Z",opacity:.7}))}function Ct({size:e=22}){return fe("svg",{width:e,height:e,viewBox:"0 0 24 24","aria-hidden":"true"},fe("rect",{width:24,height:24,rx:7,fill:"var(--accent)"}),fe("path",{d:"M8 6.5h8.5v2.6h-5.7v2.5h4.9v2.6h-4.9v3.3H8z",fill:"var(--accent-ink)"}))}var $="#fffefa",q="#20365b",Zt="#8772ed",w1="#ffb428",Vt="#ffda58",N="#ff7e36",oe="#2174df",At="#14ad89",tr="#4c54bd",L=(e,t,r=6,n)=>g`<path d=${e} stroke=${t} stroke-width=${r} fill="none" stroke-linecap="round" stroke-linejoin="round" class=${n}/>`,o=(e,t,r,n,i,a=n/2)=>g`<rect x=${e} y=${t} width=${r} height=${n} rx=${a} fill=${i}/>`,y=(e,t,r,n)=>g`<circle cx=${e} cy=${t} r=${r} fill=${n}/>`,de=(e,t,r,n)=>g`<path fill=${n} transform=${`translate(${e} ${t}) scale(${r/12})`} d="M-1 -10Q0 -13 1 -10Q2 -3 10 -1Q13 0 10 1Q2 3 1 10Q0 13 -1 10Q-2 3 -10 1Q-13 0 -10 -1Q-2 -3 -1 -10"/>`,$t=(e,t,r,n=$)=>g`<path transform=${`translate(${e} ${t}) scale(${r})`} fill=${n} d="M0 17Q0 10 11 10Q20 -7 35 4Q42 2 47 10Q59 10 59 17Q59 20 54 20H5Q0 20 0 17"/>`;var rr=e=>g`<g transform=${`translate(${e} 91)`}>
  <path d="M-12 37L-4 5Q0 -2 4 5L12 37" fill="#fb6931"/>
  <path d="M-6 13H6L8 22H-8" fill=${$}/>
  ${o(-16,34,32,7,"#ee5434")}
</g>`;function nr(){let e=t=>g`<g>
    ${y(t,112,19,q)}${y(t,112,10,"#98b8d8")}${y(t,112,5,$)}
    <g class="hub">${L("M"+(t-5)+" 112l5 -5","#e1f4ff",3)}</g></g>`;return g`<g>
    ${y(247,66,36,"#ffcf50")}
    <g class="skim">${$t(38,32,.94)}${$t(253,41,.76)}</g>
    <path d="M-190 85Q-50 137 6 98Q34 70 107 85Q150 103 217 96Q284 64 392 82L560 128V260H-190Z" fill="#99d7fa"/>
    ${o(-190,125,750,155,"#76c4f3",0)}
    ${o(58,126,250,9,"#4da5e7")}
    <g class="van">
      ${o(85,91,163,27,q,8)}
      <path d="M174 58H198Q208 58 215 66L237 90H244Q253 90 253 101V105Q253 112 246 112H175Z" fill=${oe}/>
      <path d="M194 70Q194 67 197 67H202Q207 67 211 72L226 89H198Q194 89 194 85" fill="#164e90"/>
      <path d="M200 67L218 89H226L210 70Q207 67 203 67Z" fill="#5fa9ea"/>
      ${o(194,94,12,4,"#164e90")}${o(243,94,10,7,Vt,2)}
      ${o(80,43,104,68,$,10)}${o(80,84,104,27,"#d9f1ff",7)}
      ${o(80,78,104,18,$,0)}${o(80,92,104,9,oe,0)}
      ${o(72,104,22,9,oe,4)}${o(238,105,20,8,"#1751a4",4)}
      ${o(172,50,6,35,"#dceefa")}
      ${o(109,42,37,5,"#b7dcf8")}
      ${o(184,52,16,7,N,3)}
      <path d="M117 57Q117 54 120 54H145Q148 54 148 57V59Q148 62 145 62H126V66H139Q142 66 142 69V71Q142 74 139 74H126V80Q126 83 123 83H120Q117 83 117 80Z" fill=${oe}/>
      ${e(112)}${e(219)}
    </g>
    ${rr(282)}
  </g>`}function ar(){return g`<g transform="translate(10 1) scale(.94)">
    ${o(86,129,191,9,"#c3abe9")}
    <g transform="rotate(-7 170 85)">
      ${o(102,35,151,95,"#b194d9",10)}
      ${o(96,30,151,95,"#8a66ce",10)}
      ${o(102,36,139,83,$,6)}
      ${o(117,49,63,10,"#9a7cd6")}${o(117,70,84,6,"#d2c5f4")}${o(117,81,64,6,"#d2c5f4")}
      ${L("M119 105q16 -18 14 -7t11 1q6 -2 3 4t17 -1",Zt,4)}
    </g>
    <g class="seal">
      <path d="M198 92L186 132Q185 138 191 136L205 130L214 140Q218 144 220 138L229 100" fill="#8e45d1"/>
      <path d="M220 100L239 136Q242 141 245 136L251 124L265 126Q271 127 268 120L244 85" fill="#a951e3"/>
      ${y(224,82,35,"#f78f26")}${y(224,78,35,w1)}${y(224,78,28,"#ffe36c")}${y(224,78,23,w1)}
      ${L("M211 78l9 9 17 -19",$,7)}
      ${L("M202 65Q206 57 214 55","#fff5b6",5)}
    </g>
    <g class="glints">${de(264,43,12,$)}${de(282,69,7,$)}${de(76,62,8,"#b99be7")}</g>
  </g>`}function or(){let e=(t,r)=>g`<g>${o(t,r,69,12,"#f79825",5)}${o(t,r,69,7,Vt,4)}${o(t+11,r,11,6,"#fff593")}</g>`;return g`<g>
    ${o(72,128,218,10,"#8cdac4")}
    ${o(94,57,124,74,"#0c8b7c",16)}
    ${o(94,48,124,64,At,15)}
    ${o(106,62,100,10,"#126967")}
    <g class="slip">
      <path fill=${$} d="M115 67V30Q115 24 121 24H191Q197 24 197 30V67Z"/>
      ${o(127,35,28,6,"#51c6ac")}${o(127,47,55,5,"#a2e6d3")}${o(127,57,41,5,"#a2e6d3")}
    </g>
    ${o(110,84,16,10,"#9ff6db")}${o(132,84,16,10,"#9ff6db")}${o(154,84,16,10,"#9ff6db")}
    ${y(197,89,6,"#abf35c")}
    ${e(163,122)}${e(169,110)}${e(163,98)}
    <g class="cash">
      ${y(242,96,37,"#f78623")}${y(246,92,37,"#ffb221")}${y(246,92,31,"#ffe774")}${y(246,92,24,"#ffa722")}
      ${L("M254 81Q249 77 242 80C232 86 242 90 248 92C260 97 250 110 237 102M246 75V108","#fff9bc",5)}
      ${L("M221 79Q225 70 232 68","#fff9bc",5)}
    </g>
    <g class="glints">${de(248,34,12,"#fffefa")}${de(274,46,7,$)}</g>
  </g>`}function sr(){return g`<g>
    ${y(218,65,39,"#ffbd46")}
    <g class="skim">${$t(45,50,.78)}${$t(238,48,.81)}</g>
    <path d="M-190 115L-10 98Q41 68 110 89Q189 110 235 91T370 96L550 109V260H-190Z" fill="#ffd289"/>
    ${o(-190,128,750,155,"#ffbd74",0)}${o(74,127,209,9,"#ff9b58")}
    <g transform="rotate(-6 149 91)">
      ${o(94,48,112,80,"#e77b49",12)}${o(94,44,112,79,$,12)}
      ${o(94,41,112,27,"#ff634b",10)}${o(94,55,112,13,"#ff634b",0)}
      ${[117,153,184].map(e=>o(e,33,9,23,q))}
      ${[0,1,2].map(e=>[0,1,2,3].map(t=>o(109+t*21,77+e*14,14,9,t===1&&e===1?N:"#ffccaa",4)))}
    </g>
    <g class="mug">
      ${L("M244 92H257C279 92 275 119 249 117","#cc492a",10)}
      <path fill="#f45b3d" d="M187 88Q187 83 192 83H250Q255 83 255 88V101Q255 131 229 131H212Q187 131 187 101Z"/>
      ${o(188,83,66,10,"#ff8060")}${o(196,83,50,6,"#7b3430")}
      ${L("M198 99Q198 112 205 115","#ff9c77",6)}
    </g>
    <g class="steam">${L("M213 70c10 -13 -8 -13 2 -25",$,6)}${L("M228 68c8 -9 -6 -10 0 -18",$,5)}</g>
  </g>`}function ir(){return g`<g>
    ${o(74,130,208,8,"#9fcbe1")}
    <path fill="#46c79a" d="M79 61Q79 54 87 52L151 35V118L88 135Q79 137 79 130Z"/>
    <path fill="#21aa94" d="M151 35L216 54V136L151 118Z"/>
    <path fill="#61d4a2" d="M216 54L271 39Q281 36 281 46V109Q281 117 274 119L216 136Z"/>
    <path d="M79 111L111 79L151 87V100L113 92L79 127Z M98 49L125 125L136 122L110 46Z" fill="#c8f8ce"/>
    <path d="M151 87L216 79V92L151 100Z M185 45L169 123L181 126L196 48Z" fill="#8ce4bd"/>
    <path d="M216 79L281 97V110L216 92Z M228 133L252 44L264 41L242 129Z" fill="#d4ffce"/>
    ${L("M109 100C149 57 171 128 205 104Q215 97 219 85",q,5,"trail")}
    ${y(109,100,11,$)}${y(109,100,6,oe)}
    <g class="pin">
      <path d="M186 55A34 34 0 1 1 254 55Q254 76 224 100Q220 103 216 100Q186 76 186 55" fill="#f84f49"/>
      ${y(220,55,16,$)}${L("M197 48Q200 39 208 36","#ff9581",6)}
    </g>
  </g>`}function lr(){return g`<g transform="translate(5 1) scale(.96)">
    ${o(80,128,191,10,"#bbb7eb")}
    <g transform="rotate(-7 156 86)">
      ${o(104,28,124,102,tr,13)}${o(112,35,108,87,$,7)}
      ${o(142,23,48,19,Zt,6)}${o(154,19,24,9,Zt)}
      ${[0,1,2].map(e=>g`<g>${o(126,53+e*22,15,15,e===2?"#d8d6f7":At,5)}${o(151,56+e*22,e===1?53:39,8,"#cac5f5")}</g>`)}
      ${L("M130 60l3 3 6 -7",$,3)}${L("M130 82l3 3 6 -7",$,3)}
      ${L("M128 104l5 5 10 -13",At,4,"tick")}
    </g>
    <g class="pen">
      <g transform="translate(252 35) rotate(40)">
        ${o(-14,-8,28,97,N,6)}
        ${o(-14,-8,18,97,Vt,6)}
        ${o(-14,-12,28,27,"#fb6688",8)}
        ${o(-14,7,28,13,"#8489c6",3)}
        ${o(-14,7,17,13,"#c4c9ec",3)}
        <path fill="#ffc697" d="M-14 86H14L3 109Q0 115 -3 109Z"/>
        <path fill=${q} d="M-6 102H6L3 110Q0 114 -3 110Z"/>
        ${o(-8,26,5,43,"#fff39c")}
      </g>
    </g>
    <g class="glints">${de(88,64,9,$)}${de(261,99,12,$)}</g>
  </g>`}var Pe={fleet:["#c9eeff",nr],people:["#e6d9ff",ar],ap:["#c4f3e5",or],reporting:["#ffe7b9",sr],drivers:["#c9ebfa",ir],tasks:["#e1dfff",lr]};var Ze="#4c54bd",wt="#8772ed",Me="#14ad89",We="#0c8178",G="#ff604d",se="#ffb428",pe="#ffda58",St="#ccbef6",Ce="#b9e1ff",rt="#98ead6",tt="#ffcab0",j=(e,t)=>g`<path fill=${e} d=${t}/>`,S=(e,...t)=>g`<g transform=${e}>${t}</g>`,P=(e,...t)=>g`<g class=${"print-"+e}>${t}</g>`,K=(e,t)=>Array.from({length:e},(r,n)=>t(n)),W=(e,t,r=10)=>P("spark",de(e,t,r,$),de(e+18,t+13,r*.52,$)),z=(e=80,t=200)=>o(e,130,t,9,"var(--ground)"),De=(e,t,r=$,n=1)=>S(`translate(${e} ${t}) scale(${n})`,L("M-10 0l7 7 14 -15",r,6)),M1=(e,t,r,n,i)=>S(`translate(${e} ${t})`,o(-21,-23,42,46,r,8),y(0,-6,10,n),j(i,"M-16 21Q-15 8 0 8T16 21Z")),qt=(e,t,r=1)=>S(`translate(${e} ${t}) scale(${r})`,y(-3,4,29,"#ed8633"),y(0,0,29,se),y(0,0,24,"#ffea82"),y(0,0,19,se),L("M6 -8C-6 -14 -13 -3 0 0C13 3 6 14 -6 8M0 -13V13",$,4),L("M-20 -10Q-16 -17 -11 -20","#fffbcc",4)),je=(e,t,r,n,i,a=15)=>K(n,f=>o(e,t+f*a,r*(f===n-1?.62:1),7,i));function cr(){return[z(84,200),S("rotate(9 201 90)",o(130,44,121,82,"#bb81d9",12),o(130,39,121,82,"#fcafdc",12),y(223,64,12,$),o(168,85,66,7,"#bf70ac")),P("lift",S("rotate(-7 163 88)",o(94,48,138,83,"#694bb5",13),o(94,42,138,83,wt,13),o(100,48,126,71,$,8),M1(132,83,"#e9dbff","#a978e1","#7150bd"),o(163,68,52,9,wt),je(163,86,48,2,St,13),o(149,51,28,6,"#6242ab"),o(154,18,18,36,"#4f49b5",6),o(149,28,28,18,"#b7aaf8",6),o(155,32,16,6,$))),P("stamp",y(239,110,23,We),y(239,107,23,Me),De(239,108)),W(263,46)]}function fr(){return[z(),S("rotate(7 161 74)",o(100,33,109,91,"#ed9d44",11),o(100,28,109,92,$,11),o(110,41,28,8,N),K(3,e=>o(110+e*18,88-11*e,12,18+e*11,[se,N,G][e],4))),P("rock",S("rotate(-6 211 77)",o(160,29,96,111,q,14),o(160,22,96,111,"#375a88",14),o(170,33,76,27,"#b0f0df",7),L("M195 48h7m7 0h7m7 0h12",We,5),K(9,e=>o(171+e%3*19,68+Math.floor(e/3)*19,14,14,$,4)),o(228,68,17,14,N,4),o(228,87,17,33,pe,5),L("M233 75h7m-3 -3v6M233 100h7m-7 6h7",q,2.5))),P("coin",qt(139,111,.88)),W(83,62,8)]}function dr(){return[z(78,202),S("rotate(-6 163 83)",o(96,36,131,92,"#349e8e",12),o(96,29,131,92,$,12),o(108,41,42,9,rt),K(4,e=>o(111+e*21,91-e*7,14,16+e*7,"#b6f1de",4)),P("grow",L("M111 81L133 66L151 73L193 47M175 47H193V65",Me,7))),K(3,e=>S(`translate(${182+e%2*5} ${122-e*11})`,o(0,0,60,13,N,5),o(0,0,60,8,pe),o(10,0,9,7,"#fff3a0"))),P("coin",qt(237,92,1.24)),W(252,38,11)]}function pr(){return[z(76,211),S("rotate(10 213 84)",o(168,28,82,95,"#e79866",9),o(168,22,82,96,$,9),o(192,34,32,8,G),je(181,50,56,3,tt,14)),P("rock",S("rotate(-9 164 88)",o(91,52,145,81,"#343d95",13),o(91,46,145,81,Ze,13),j("#646cf2","M158 46H221Q236 46 236 60V110Q236 127 220 127H197Z"),o(105,61,28,21,pe,6),L("M105 71H111M126 71H133",se,4),K(3,e=>o(106+e*24,101,17,6,"#c9d6ff")),y(199,106,11,G),y(213,106,11,pe))),P("coin",qt(245,112,.82)),W(80,33,9)]}function hr(){return[z(80,198),j("#b23661","M98 70L156 27Q164 21 173 27L233 70Z"),o(96,67,139,68,"#d14e72",12),P("lift",S("rotate(-6 166 70)",o(116,32,101,80,$,9),o(130,45,39,8,"#ec6894"),je(130,61,72,2,"#f6c2d2",13))),j("#ff799c","M96 69L166 103L235 69V120Q235 131 223 131H108Q96 131 96 120Z"),j("#ed5684","M100 128L156 93Q165 87 175 93L231 128Q228 131 221 131H108Z"),y(165,103,15,se),De(165,103,$,.67),P("write",k1(264,38,.91)),W(89,45)]}var k1=(e,t,r)=>S(`translate(${e} ${t}) rotate(26) scale(${r})`,o(-13,-12,26,90,q,8),o(-13,-12,15,86,Ze,7),o(-14,6,28,8,se,2),o(-14,69,28,8,se,3),o(3,4,5,30,pe),j(pe,"M-8 77L-13 90L-1 111Q0 113 2 110L13 90L8 77Z"),L("M0 91V107",N,3),y(0,90,4,N));function ur(){return[z(70,223),S("rotate(-6 159 88)",L("M137 63V42Q137 34 146 34H177Q185 34 185 43V63","#ba4845",11),o(87,59,148,76,"#c93b42",15),o(87,50,148,76,G,15),o(87,50,148,27,"#ff8d74",13),o(99,68,12,13,pe,4),o(208,68,12,13,pe,4),o(144,66,16,46,$,4),o(129,81,46,16,$,4)),P("sway",L("M232 31L228 46Q223 73 245 76T275 55L279 43",q,7),L("M244 76C233 148 188 132 198 99",q,8),y(234,31,7,oe),y(278,42,7,oe),y(199,94,19,q),y(199,94,14,Ce),y(199,94,9,$)),W(98,37,9)]}function vr(){return[z(),S("rotate(-8 147 78)",o(99,35,116,92,"#d07a48",12),o(99,29,116,92,$,12),o(99,29,116,26,G,10),o(99,46,116,10,G,0),K(3,e=>o(115+e*35,20,8,18,q)),K(9,e=>o(112+e%3*23,65+Math.floor(e/3)*17,15,11,e===4?G:tt,4))),y(228,93,48,N),y(228,88,48,se),y(228,88,39,$),K(4,e=>S("rotate("+e*90+" 228 88)",o(226,54,4,7,"#d9aa5c"))),S("translate(228 88)",P("hand",L("M0 0V-23",q,6)),L("M0 0L19 9",q,6),y(0,0,6,G)),W(264,29,9)]}function mr(){return[z(73,218),S("rotate(9 217 82)",o(142,29,125,85,"#e89547",12),o(142,24,125,84,pe,12),o(181,38,72,10,$)),P("lift",S("rotate(-6 154 92)",o(89,52,146,83,"#087577",13),o(89,46,146,83,Me,13),M1(124,87,"#c3fff0","#30b999","#178577"),o(155,65,59,10,$),je(155,85,52,2,rt))),P("talk",o(200,62,76,48,Ze,16),j(Ze,"M215 104L210 122Q210 126 214 124L236 108Z"),K(3,e=>y(222+e*16,86,5,$))),W(89,33)]}function gr(){return[z(68,224),o(155,105,53,28,"#4f78b1",4),o(141,125,81,9,q),o(89,29,182,91,q,13),o(97,37,166,73,$,7),o(105,45,44,57,"#d5edff",4),o(111,51,26,7,"#6ebbf3"),o(111,65,32,5,"#9acbf3"),o(111,76,22,5,"#9acbf3"),K(9,e=>P("meter",o(159+e*11,75-[10,18,28,15,23,12,17,26,13][e],7,2*[10,18,28,15,23,12,17,26,13][e],e===4?"#4391ee":"#6ec2f9"))),P("record",y(247,111,29,"#e44945"),y(247,107,29,G),y(247,107,17,$),y(247,107,11,G)),W(274,30)]}function $r(){return[z(),S("rotate(-8 154 76)",o(94,38,131,92,"#254295",11),o(94,31,131,92,oe,11),o(108,44,29,8,Ce),L("M112 94V76L142 56L172 76V104H112ZM142 104V84H154V104",$,5),o(182,56,25,7,Ce),o(182,70,16,7,Ce)),P("swing",S("translate(239 50) rotate(36)",o(-11,-8,22,110,N,8),o(-11,-8,13,110,pe,7),o(-14,54,28,54,q,8),o(-14,54,15,54,"#375c95",7),K(3,e=>o(-8,65+12*e,16,4,"#5485cc")),j(q,"M-56 7Q-47 -22 -17 -22H18V11H-13V-3Q-32 -11 -56 7Z"),o(-24,-22,43,34,"#5883c0",7),o(22,-23,18,36,q,5),o(12,-14,17,19,q,3),o(-18,-16,27,6,Ce))),W(274,105,9)]}function wr(){let e=(t,r,n,i,a)=>S(`translate(${t} ${r})`,o(-29,-23,58,57,i,14),o(-29,-28,58,57,n,14),a);return[z(79,210),L("M132 85H172V51Q172 45 180 45H222M172 85V114Q172 119 180 119H222","#a799e7",9),e(113,85,wt,Ze,j($,"M-4 -15Q-9 -17 -9 -11V12Q-9 17 -4 15L15 3Q19 0 15 -3Z")),P("lift",e(235,47,Me,We,De(0,1,$,1.18))),e(235,116,se,N,o(-15,-4,30,8,$)),P("cursor",j(q,"M132 109Q132 104 138 106L169 117Q175 119 169 122L157 126L164 136Q166 139 163 141L158 145Q155 147 153 143L146 132L140 143Q137 147 136 141Z")),W(78,34)]}function _r(){let e=t=>S(t?"translate(360 0) scale(-1 1)":"",j("#279985","M180 63Q146 39 92 50Q82 51 82 60V124Q82 134 94 131Q139 119 180 140Z"),j("#91e0c9","M180 58Q150 36 93 49L91 121Q144 111 180 133Z"),j($,"M180 51Q146 27 104 37Q99 38 99 44V110Q99 116 106 114Q142 107 180 127Z"),j("#e8f5ec","M180 51Q168 43 158 41L165 120L180 127Z"),L("M114 56Q135 53 150 61",Me,8),L("M114 73Q134 70 151 77M114 87Q130 84 146 90",rt,6));return[z(71,218),e(!1),e(!0),P("lift",j(G,"M211 36Q222 32 236 34V80Q236 84 232 81L223 74L215 83Q211 86 211 82Z")),W(85,31,9)]}function yr(){return[z(),S("rotate(-6 169 80)",o(105,37,129,96,"#cb72a4",11),o(99,31,130,96,$,11),o(113,46,66,10,"#e478a5"),je(113,65,92,2,"#efb5d0"),L("M115 105Q138 79 129 98T142 101T152 103T169 100",Ze,4)),P("write",k1(256,37,1)),W(86,35,9)]}function br(){return[z(78,207),o(87,36,186,99,We,12),o(87,29,186,99,Me,12),K(3,e=>S(`translate(${96+e*57} 43)`,o(0,0,37,6,rt),o(0,14,50,34,$,6),o(7,23,29,6,[G,oe,se][e]),o(7,35,20,5,"#d9e2f1"),e!==1?o(0,55,50,21,"#a8f6db",5):null)),P("stamp",S("rotate(-9 180 114)",o(146,89,68,51,N,9),o(146,83,68,51,pe,9),De(181,109,q,1.2)))]}function Mr(){return[z(87,192),S("rotate(-6 173 84)",o(112,28,124,113,G,14),o(110,30,120,104,$,10),o(110,22,119,107,"#ff9370",12),o(120,22,10,107,G,4),K(4,e=>o(100,37+22*e,21,8,q)),o(143,45,68,34,$,7),o(154,55,46,6,tt),o(154,66,31,5,tt)),P("write",S("translate(254 38) rotate(22)",o(-9,0,18,86,N,3),o(-9,0,11,86,pe,3),o(-9,-11,18,18,G,6),o(-9,4,18,10,q,2),j(tt,"M-9 85H9L0 106Z"),j(q,"M-4 97H4L0 106Z"))),W(92,30,8)]}function _1(e=!1){return[z(),S("rotate(-8 157 78)",o(105,31,108,103,"#5c9aeb",12),o(105,24,108,103,$,12),o(120,39,49,10,oe),je(120,60,75,4,Ce)),P("search",L("M230 102L261 132",q,19),L("M239 110L261 132",oe,19),y(207,77,44,q),y(207,77,36,"#9be0ff"),y(211,80,29,"#c9eeff"),L("M182 71Q185 57 198 54",$,6),e?De(208,79,Me,1.28):y(207,77,8,$)),W(252,32,11)]}function y1(e,t,r){return[j(t,"M-47 -5Q-47 -30 -21 -30H21Q47 -30 47 -5V4Q47 29 21 29H-5L-30 42Q-35 44 -34 39L-31 28Q-47 25 -47 4Z"),o(-47,-36,94,58,e,22),r]}function Et(e="group"){let t=e==="agent",r=e==="dm";return[S("translate(150 76) rotate(-9)",...y1($,"#a0c4f4",[o(-31,-18,53,8,t?St:Ce),o(-31,-3,39,7,t?St:Ce)])),P("talk",S("translate(209 95) rotate(6)",...y1(t?wt:r?Me:oe,t?Ze:r?We:"#154ca4",t?[de(-3,-6,21,$),de(15,-16,8,$)]:K(3,n=>y(-18+18*n,-6,6,$))))),W(239,33),W(86,61,7)]}function kr(){return[z(98,168),y(180,88,54,We),y(180,82,54,Me),De(180,82,$,2.35),W(237,40,12),W(90,71,11),L("M103 32L114 46",se,8),L("M243 101L259 96",G,7)]}var Lr={sky:["#c9eeff","#22394d","#8cd1f3","#162a42"],iris:["#e1dfff","#30304c","#b3b1e8","#211e37"],orchid:["#e6d9ff","#37304c","#c3abe9","#241f38"],honey:["#ffe7b9","#49332d","#ffc476","#362324"],mint:["#c4f3e5","#193e38","#8cdac4","#0f2b29"],coral:["#ffdbd5","#492c2f","#ffb4a3","#341f24"],rose:["#ffe0ee","#452b40","#f5b7d4","#2d1b30"],lake:["#c9ebfa","#213848","#9fcbe1","#142a37"]},b1={monitor:["coral",()=>[z(),o(102,31,153,103,q,18),o(111,39,135,80,Ze,11),L("M124 84H147L161 55L180 104L199 72L209 84H233",rt,6),y(222,123,4,se),y(241,108,29,N),y(241,104,25,se),L("M227 112V97L241 109L254 97V112",$,5),W(95,51),W(257,31)]],fleet:["sky",Pe.fleet[1]],people:["orchid",cr],ap:["mint",Pe.ap[1]],reporting:["iris",Pe.tasks[1]],timecard:["honey",vr],hr:["rose",hr],injury:["coral",ur],accounting:["honey",fr],ar:["mint",dr],expenses:["iris",pr],capture:["sky",gr],crm:["lake",mr],builds:["honey",$r],studio:["orchid",wr],tasks:["mint",br],notes:["honey",Mr],wiki:["mint",_r],pen:["rose",yr],check:["sky",()=>_1(!0)],search:["sky",_1],done:["mint",kr],drivers:["lake",Pe.drivers[1]],calendar:["honey",Pe.reporting[1]],badge:["orchid",Pe.people[1]],agent:["iris",()=>Et("agent")],messages:["sky",Et],direct:["mint",()=>Et("dm")]},L1={truck:"fleet",hardhat:"people",clipboard:"reporting",clock:"timecard",calculator:"accounting",coins:"ar",receipt:"ap",card:"expenses",kit:"injury",funnel:"crm",hammer:"builds",wand:"studio",star:"agent",bubble:"messages",note:"notes",book:"wiki",tree:"fleet",pole:"fleet"};function x1(e){return b1[L1[e]||e]||b1.wiki}function xr(e){let[t,r,n,i]=Lr[x1(e)[0]];return`--sheet-day:${t};--sheet-night:${r};--floor-day:${n};--floor-night:${i}`}var Qr={fleet:"52 -39 250 250",people:"75 -16 208 208",ap:"61 -32 236 236",reporting:"69 -27 225 225",done:"76 -18 208 208",drivers:"67 -28 220 220"};function _t({object:e,compact:t=!1,cell:r,cls:n=""}){let i=L1[e]||e,a=x1(i)[1],f=r?r*17:void 0;return g`<svg class=${(t?"art-sprite":"fw-plate")+" print-"+i+" "+n}
    viewBox=${t?Qr[i]||"61 -33 238 238":"40 0 280 172"}
    width=${f} height=${f} preserveAspectRatio="xMidYMid meet"
    aria-hidden="true" focusable="false" style=${xr(i)}>
    <g class="plate-subject">${a()}</g>
  </svg>`}var nt=(e,t)=>Array.from({length:e},(r,n)=>t(n)).join(""),ze=(e,t,r)=>`<g transform="translate(${e} ${t}) scale(${r})">
<path fill="#fff" d="M1 48Q3 39 23 39Q28 25 49 28C53-5 109-12 121 23Q149 16 159 37Q191 34 199 48Z"/>
<path fill="#fff" d="M-32 48Q-28 43 -3 45L30 48ZM160 48Q231 40 242 48Z"/></g>`;function Pt(e,t,r){return`<g transform="translate(${e} ${t}) scale(${r})">
 <path fill="#3150a4" d="M35 24Q54-9 68 0L58 6 60 8 42 28 12 34 24 22Z"/>
 <path fill="#5b9ef9" d="M38 25Q45 19 49 16C53 10 63 10 67 17L67 24Q50 43 28 32L10 34 0 29 21 29Z"/>
 <path fill="#f9fcff" d="M62 19Q68 19 67 24Q55 40 30 33Q46 31 53 26Z"/>
 <g class="wing"><path fill="#5583f2" d="M48 24C31 22 25 0 3 4L9 10 4 11Q15 26 34 29L43 28Z"/><path fill="#2551b2" d="M6 10Q26 14 37 25Q18 25 6 10Z"/></g>
 <circle cx="62.5" cy="17" r="1.7" fill="#152a6b"/><path d="M67 17L76 20 66 22Z" fill="#ff9644"/></g>`}var Hr=`<svg viewBox="0 0 510 490" aria-hidden="true">
 <g fill="none" stroke="#284e8e" stroke-width="2.6" stroke-linecap="round">
 <path d="M39 411L258 40 478 392M254 99L152 392M74 344L43 408M404 350L469 393"/>
 <path stroke-width="7" d="M258 15V404M257 347L51 358"/></g>
 <g class="pennant"><path fill="#fb4d42" d="M255 11C208 34 189 9 141 37C181 35 210 65 255 42Z"/>
 <path fill="#d8354f" d="M202 45Q221 48 234 26L238 47Z"/></g>
 <path fill="#fa4e38" d="M245 64Q137 183 43 347L245 336Z"/>
 <path fill="#ff713e" d="M245 64Q137 183 43 347Q127 226 245 336Z"/>
 <path fill="#fffafa" d="M160 168Q142 193 129 212L245 213V167Z"/>
 <path fill="#ffc74d" d="M268 57C357 125 431 223 456 340L268 332Z"/>
 <path fill="#ff9f23" d="M268 57Q375 223 456 340Q393 320 268 332Z"/>
 <path fill="#ffdb57" d="M268 57Q300 236 268 332Q392 269 456 340C417 245 347 132 268 57Z"/>
 <path d="M271 64Q367 196 382 303Q336 297 268 332Q297 219 271 64Z" fill="#ffe574"/>
 <path d="M276 126Q330 231 326 306" fill="none" stroke="#fff4ad" stroke-width="2" opacity=".7"/>
 <path fill="#fff" d="M180 248h37v11h-25v10h21v11h-21v15h-12z"/>
 <path d="M245 336Q144 318 43 347L245 336" fill="#dc3839"/>
 <path d="M241 91L241 319" stroke="#fff" stroke-opacity=".68" stroke-width="2"/>
 <path d="M133 389L161 354H293L333 386Z" fill="#fff"/>
 <path d="M182 361H214V378H171ZM220 361H251V378H220ZM265 361H290L308 377H265Z" fill="#2a4e90"/>
 <path d="M279 362L287 377H296L285 362M182 362L194 378H202L190 362" fill="#7abdec"/>
 <path d="M143 352H300" stroke="#153671" stroke-width="6" stroke-linecap="round"/>
 <path d="M32 398V375H156M387 384V362H459V375M423 362V381M65 375V396M107 375V390" fill="none" stroke="#225686" stroke-width="3"/>
 <path d="M10 390Q260 391 483 369L472 395L16 416Z" fill="#f9feff"/>
 <path d="M12 402Q318 403 481 381C461 418 425 453 381 465L65 464Q23 444 12 402Z" fill="#1a59c7"/>
 <path d="M42 447Q302 452 445 426Q422 453 382 465H66Z" fill="#123075"/>
 <path fill="#3589fc" d="M13 402Q256 404 481 381L441 396Q168 412 16 411Z"/>
 <path d="M344 413L431 404 397 416 347 419Z" fill="#d8eeff"/>
 <g fill="#102e67" stroke="#a2dcff" stroke-width="4">${[88,132,176].map(e=>`<circle cx="${e}" cy="426" r="9"/>`).join("")}</g>
 <path fill="#f8fdff" d="M212 388V409Q212 421 225 421H237Q250 421 250 409V387Z"/>
 <path stroke="#fff" stroke-width="4" d="M232 380L232 401" />
 <circle cx="297" cy="398" r="17" fill="#214582" stroke="#fff" stroke-width="8"/>
 <circle cx="297" cy="398" r="17" fill="none" stroke="#ff6b31" stroke-dasharray="12 14.7" stroke-width="9"/>
 <path fill="#fff" d="M494 416Q481 435 459 440L461 429Q448 450 432 450L433 442Q405 460 367 466H440Q472 459 485 447L466 448Z"/>
 <circle cx="489" cy="440" r="4" fill="#fff"/><circle cx="465" cy="424" r="3" fill="#fff"/>
 </svg>`,Cr=`<svg viewBox="0 0 860 470">
 <path d="M0 470Q97 449 152 420T255 397Q307 400 342 382Q427 338 471 358Q514 330 556 337Q606 307 622 314Q662 304 735 268T860 236V470Z" fill="var(--far)"/>
 <path d="M260 469Q380 452 490 401Q526 384 609 378Q681 352 758 320L860 302V470Z" fill="var(--hill)"/>
 <path d="M379 470L565 426Q652 414 728 369T860 359V470Z" fill="var(--near)"/>
 <g fill="var(--pine)">${nt(32,e=>{let t=e*8.8+587,r=422-e*1.95-16*Math.cos(e*.29),n=19+e*23%57;return`<path d="M${t} ${r-n}l${n/5} ${n}h-${n*.4}Z"/>`})}</g>
 <path fill="var(--pine)" d="M433 469L618 417 709 405 780 363 860 349V470Z"/>
 <path d="M558 467L654 449 678 429 701 440 760 423 805 437 860 420V470Z" fill="var(--rock)"/>
 </svg>`,Zr=`<svg viewBox="0 0 750 340">
<path d="M0 13Q74 15 167 109T327 205Q360 202 388 218Q444 224 470 255L643 310L750 329H0Z" fill="var(--far)"/>
<path d="M0 70Q114 85 198 189T372 275L611 328H0Z" fill="var(--hill)"/>
<path d="M0 145Q177 192 219 236L324 279H375L412 307L514 327H0Z" fill="var(--near)"/>
<g fill="var(--pine)">${nt(26,e=>{let t=9+e*9,r=170+e*3.4+13*Math.sin(e*.5),n=34+e*61%90;return`<path d="M${t} ${r-n}l${n/7} ${n*.62}h-4l7 ${n*.38}h-${n*.38}Z"/>`})}</g>
<path fill="var(--pine)" d="M0 137L73 176 137 200 224 241 219 275 375 290 405 328H0Z"/>
<g transform="translate(292 130)">
 <path fill="#f6faff" d="M-16 10H16L26 147H-28Z"/>
 <path fill="#fe573c" d="M-22 75L-19 42H18L21 75ZM-24 107H23L26 142H-27Z"/>
 <path fill="#3945a6" opacity=".22" d="M-18 11H-6L-10 145H-28Z"/>
 <path fill="#19366f" d="M-22 7H22V15H-22ZM-16-25H16V7H-16Z"/>
 <path fill="#ffdd5b" d="M-12-18H12V1H-12Z"/><path stroke="#192a69" stroke-width="3" d="M-6-20V5M6-20V5M0-25V-49"/>
 <path fill="#fe553e" d="M-23-22L0-41L23-22Z"/>
 <path fill="#254478" d="M-4 18H4V33H-4ZM-4 82H4V97H-4ZM-7 122H7V145H-7Z"/>
 <path d="M-27 5V-4H27V5" fill="none" stroke="#1e4383" stroke-width="2"/>
 </g>
<path fill="var(--rock)" d="M0 214L114 263L191 238L231 272L318 266L350 285H379L387 302L460 325L493 339H0Z"/>
<path fill="var(--facet)" d="M190 238L231 272L318 266L286 281L192 290ZM351 288L379 285L387 302L460 325L361 309ZM0 211L120 262L32 239Z"/>
</svg>`,Ar=`<svg viewBox="0 0 1600 220" preserveAspectRatio="none">
 <path fill="var(--wave)" d="M0 48Q270 7 618 64T1275 57T1600 32V220H0Z"/>
 <path fill="var(--surf)" d="M0 117C450 63 705 241 1210 122Q1430 68 1600 112V220H0Z"/>
 <path fill="var(--deep)" d="M0 128Q492 201 785 188T1310 149T1600 191V220H0Z"/>
 <path fill="#fff" opacity=".52" d="${nt(91,e=>{let t=e*247.6%1600,r=4+e*e*21%184,n=11+e*73%94;return"M"+Math.round(t)+" "+r+"q"+(n*.34).toFixed(1)+" -3 "+n+" 0l-"+(n*.7).toFixed(1)+" "+(2+r*.009).toFixed(1)+"Z"})}"/>
</svg>`,Vr=`<svg viewBox="0 0 400 200">${Pt(20,66,.92)}${Pt(145,96,1.18)}${Pt(273,29,.66)}</svg>`;function Q1(){return`<div class="disc"></div>
 <div class="skyline"><svg preserveAspectRatio="xMidYMax slice" viewBox="0 0 1600 620">
  <g class="clouds" opacity=".88">${ze(734,230,.8)}${ze(1163,137,.62)}${ze(1395,281,1.72)}${ze(322,538,1.3)}${ze(59,507,1.5)}${ze(702,448,1.31)}</g>
  <g fill="var(--mist)">${nt(46,e=>{let t=e*17+315,r=23+e*103%63;return`<path d="M${t} 620v-${r}h8v-4h10v${r+4}Z"/>`})}
  <path d="M683 620V531L701 518V620ZM738 620L753 460L771 620ZM655 620V522Q665 473 675 522V620Z"/></g>
 </svg></div>
 <div class="seabirds">${Vr}</div>
 <div class="channel">${Ar}</div>
 <div class="island">${Cr}</div>
 <div class="cape">${Zr}</div>
 <div class="crossing">
   <svg viewBox="0 0 610 130" class="wake">
    <path d="M12 19Q144 19 235 10L188 1Q368 15 592 1L476 20L488 24L295 28L401 34L207 30L251 24L37 28L87 21Z" fill="white"/>
    <path d="M162 28L497 25L444 36L521 39L304 47L412 56L204 54L247 49L104 44L225 36Z" fill="#1f4597" opacity=".53"/>
    <path d="M281 58H433L376 69L420 76H223L355 68Z M303 84L398 87L313 92Z" fill="#fff" opacity=".68"/>
   </svg>
   <div class="ship">${Hr}</div>
 </div>
 <svg class="glints" viewBox="0 0 1200 160" preserveAspectRatio="none">
 ${nt(12,e=>`<path transform="translate(${(e*337+96)%1200} ${(e*191+13)%153}) scale(${e%3*.29+.45})" fill="#fff" d="M0-13Q1-1 10 0Q1 1 0 13Q-1 1-10 0Q-1-1 0-13Z"/>`)}
 </svg>`}var bt=(e,t)=>Array.from({length:e},(r,n)=>t(n)).join(""),H1=`<g fill="currentColor">${bt(12,e=>{let t=e%3*29+e%5*4;return`<path transform="translate(${e*18+e%2*29} ${t}) scale(${.4+e%4*.11})" d="M0 0C-12-14-30-10-39-1l-12-6 4 8-5 9 13-7Q-20 15 0 0Z"/>`})}</g>`,yt=(e,t,r,n=1)=>`<g transform="translate(${e} ${t}) scale(${n*r} ${r})">
 <path d="M0 0C-49-88 43-186 3-277" stroke="currentColor" stroke-width="5" fill="none"/>
 ${bt(9,i=>`<path transform="translate(${9*Math.sin((i-4)*.53)} ${-i*30-20}) scale(${(i%2?1:-1)*(1.18-.05*i)} ${1.22-i*.075})" d="M0 0C-31-37 43-57 31-104Q78-42 9-13Z" fill="currentColor"/>`)}
 </g>`,C1=`<g>
 <path fill="#142b64" d="M0 0V438H410C337 390 328 332 235 314L199 245 133 224 118 145 49 110Z"/>
 <path fill="#20487e" d="M0 0L63 95 86 118 120 132 141 206 230 249 242 312 209 274 167 271 93 220 106 165 22 144Z"/>
 ${[20,89,160,251,298].map((e,t)=>`<g color="${t%2?"#14628a":"#17497c"}">${yt(e,410,[1.4,1,.89,.6,.41][t],t%2?-1:1)}</g>`).join("")}
 <path fill="#0a2052" d="M0 152L91 228 113 307 179 329 200 362 288 365 349 425H0Z"/>
 <g color="#0b255a">${yt(25,411,1.15)}${yt(109,411,.58)}${yt(185,436,.51,-1)}</g>
 <path d="M-10 350L50 346 119 384 287 390 382 428H0Z" fill="#081e4e"/>
 </g>`,Z1=`<div class="shafts"><i></i><i></i><i></i><i></i><i></i></div>
 <svg class="marine" width="100%" height="100%" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  ${bt(145,e=>`<circle cx="${e*195.6%1620}" cy="${(e*91.3+Math.sin(e*2)*100)%1100}" r="${e%5*.43+.6}" fill="white" opacity=".${e%3+1}"/>`)}
  ${bt(20,e=>`<g transform="translate(${e*301.52%1660} ${e*107%852})" fill="none" stroke="#b3f6ff"><circle r="${e%7+2}" stroke-opacity=".28"/><path stroke-opacity=".6" stroke-linecap="round" d="M-${e%7+1} 0q0-2 1-3"/></g>`)}
 </svg>
 <svg class="fish" color="#89e8ff" width="260" viewBox="0 0 300 140"><g transform="translate(39 22)">${H1}</g></svg>
 <svg class="fish second" color="#90e4ff" width="225" viewBox="0 0 300 140"><g transform="translate(261 45) scale(-1 1)">${H1}</g></svg>
 <svg class="reef" viewBox="0 0 420 420" width="420">${C1}</svg>
 <svg class="reef east" viewBox="0 0 420 420" width="420">${C1}</svg>`;var ie=e=>Math.max(0,Math.min(1,e));function M(e,t,r){let n=ie((r-e)/(t-e));return n*n*(3-2*n)}var I=e=>Math.round(e*100)/100,at=(e,t)=>Array.from({length:e},(r,n)=>t(n)).join("");function Er(e,t,r,n){let i=window.devicePixelRatio||1,a=Math.ceil(t*1.47*i),f=Math.ceil(r*i*1.1);if(e.width===a&&e.height===f)return;e.width=a,e.height=f;let p=e.getContext("2d",{willReadFrequently:!0});p.setTransform(a/2352,0,0,f/280,376*a/2352,60*f/280);let[h,v,s]=n?["#fff2be","#ffbf9a","#ad7899"]:["#c9fcff","#6ae4fb","#328bc8"],m=(_,b,x,V,Q)=>{let w=p.createLinearGradient(_,b,x,V);for(let[R,te]of Q)w.addColorStop(R,te);return w},l=(_,b=!1)=>{for(let x=0;x<=1176;x++){let V=-376+2*(b?1176-x:x);p.lineTo(V,_(V))}},{sin:d}=Math,u=_=>16*d(.006*_+.6)+8*d(.013*_-.3)+3.2*d(.024*_)+1.1*d(.043*_);p.fillStyle=m(0,-30,0,184,[[0,h],[.17,v],[.31,s],[.47,s+"45"],[1,s+"00"]]),p.beginPath(),l(u),p.lineTo(1976,204),p.lineTo(-376,204),p.fill(),p.beginPath(),l(u),p.fillStyle=v+"8c",l(_=>u(_)+8+7*(1+d(.016*_+1.2)),!0),p.fill(),p.strokeStyle=m(-376,0,1976,0,[[0,"#ffffff40"],[.26,"white"],[.55,h+"8f"],[.82,"white"],[1,"#ffffff57"]]),p.lineWidth=4,p.beginPath(),l(u),p.stroke()}function Sr(e){if(!e)return'<div class="swell swell-0"><canvas></canvas><canvas></canvas></div>';let t=Math.sin,r=(a,f=!1)=>Array.from({length:295},(p,h)=>{let v=-376+8*(f?294-h:h);return v+" "+I(a(v))}).join("L"),n=a=>11*t(a*.007+.7)+7*t(.012*a),i=["",`<path fill="var(--light)" opacity=".35" d="M${r(a=>n(a)+5)}L${r(a=>n(a)+16+11*t(a*.018),!0)}Z"/>`,`<path fill="var(--light)" opacity=".91" d="${at(54,a=>{let f=a*131.78%2352-376,p=36+a*31.1%93+n(f)*.6,h=7+a*89%103;return"M"+I(f)+" "+I(p)+"q"+I(h*.51)+" "+I(3*t(a))+" "+h+" -2l-"+I(h*.56)+" "+(a%3+2)+"Z"})}"/>`];return`<div class="swell swell-${e}"><svg viewBox="-376 -60 2352 280" preserveAspectRatio="none">${i[e]}</svg></div>`}var qr=`<div class="water-edge">${[0,1,2].map(Sr).join("")}</div>`,Pr=`<div class="air-beads">
 ${at(35,e=>{let t=e*73.53,r=e*47.56%100;return`<i style="left:${I(t%100)}%;top:${I(r)}%;width:${5+e*13%18}px;animation-delay:-${I(e*.9)}s;animation-duration:${5+e%6}s"></i>`})}
 </div>`,A1=`<svg viewBox="0 0 480 312" fill="currentColor">
 <path class="fin-far" d="M253 151C194 110 198 45 46 3Q123 68 140 148Q177 197 254 180Z"/>
 <path d="M326 135Q355 120 366 119Q362 132 336 142Q343 168 376 169Q347 177 320 172C252 214 212 204 143 175C90 153 58 159 1 177Q57 147 133 155C204 169 245 123 286 126Z"/>
 <path class="fin-near" d="M322 169C289 213 293 268 132 310Q202 262 150 178L170 159 264 153Z"/>
 <path d="M328 164Q293 159 248 173Q305 157 321 156Z" fill="#95fafa" opacity=".22"/>
 </svg>`,Tr=`<div class="shallows"><svg viewBox="0 0 1440 840" preserveAspectRatio="xMidYMin slice">
 <g fill="#fff8cb">${at(13,e=>{let t=e*127-72;return`<path d="M${570+(t-570)*.33} 0L${t} 750l${18+e*97%194} 0L${580+(t-560)*.36} 0Z" opacity="${.045+e%3*.025}"/>`})}</g>
 <g class="flecks">${at(56,e=>{let t=20+e*131.8%1410,r=e*71%204,n=21+e*173.4%184;return`<path opacity="${.2+(.6-.56*r/204)*(1-Math.abs(t-665)/800)}" fill="${e%4?"#ffe1c2":"#fff8cb"}" d="M${I(t)} ${r}q${I(.39*n)} ${e%2?18:-11} ${I(n)} ${e%3*7-6}l-${I(n*.34)} 6 -${I(n*.22)} -1Z"/>`})}</g>
 </svg></div>
 <svg class="shoal-home" viewBox="0 0 410 168" fill="#111e4b">
 ${at(19,e=>{let t=e*83.31%390,r=15+e*37.1%85+Math.abs(190-t)*.21;return`<g transform="translate(${t} ${r}) scale(${.55+e%4*.18}) rotate(-6)"><path d="M0 0C-18-14-32-8-44-1l-13-9 3 10-3 9 13-7Q-22 16 0 0Z"/></g>`})}
 </svg>`,V1=`<div class="tide-window"><div class="column"><div class="noon"></div><div class="indigo"></div><div class="gloaming"></div>
 <div class="sunpath"></div><div class="sunpath dusk-light"></div>${Z1}${Tr}
 <div class="rays">${A1}${A1}</div>
 ${Pr}</div></div>${qr}`,T=(e,t,r="")=>"translate3d("+I(e)+"px,"+I(t)+"px,0)"+r,Ae=e=>" scale("+e.toFixed(5)+")",Te=e=>" rotate("+I(e)+"deg)";function Fr(e){let t=typeof ScrollTimeline=="function"&&CSS.supports("animation-timeline: scroll()"),r=t?new ScrollTimeline({source:document.scrollingElement,axis:"block"}):document.timeline,n=[];return{native:t,put:(a,f)=>{let p=new KeyframeEffect(a,f,{duration:t?"auto":e,fill:"both"}),h=new Animation(p,r);t?h.play():(h.pause(),h.currentTime=scrollY),n.push(h)},seek(a){if(!t)for(let f of n)f.currentTime=a},clear(){for(let a of n)a.cancel()}}}function Rr(e,t,r,n,i,a){let f=l=>e.querySelector(l),p=[{offset:0,x:0,entry:0}];function h(l,d,u){let _=ie(l/i);_>p[p.length-1].offset&&p.push({offset:_,x:d,entry:u})}for(let l=0;l<=32;l++)h(t-n+n*l/32,0,M(0,.97,l/32));for(let l=1;l<=128;l++)h(t+r*l/128,l/128,1);h(i,1,1);let v=(l,d)=>{let u=null,_=null,b=[];for(let{x,entry:V,offset:Q}of p){let w=d(x,V),R=(w.opacity??"")+"|"+(w.transform||"");R===u&&u===_&&b.pop(),b.push({offset:Q,...w}),u=_,_=R}a(typeof l=="string"?f(l):l,b)},s=(l,d,u)=>({transform:T(0,l,Ae(d)),opacity:u}),m=l=>1-M(.017,.058,Math.min(Math.abs(l-.202),Math.abs(l-.72)));v(".prompt",(l,d)=>s((1-d)*105,1-M(.12,.195,l)*.48,(1-M(.137,.185,l))*M(.17,.6,d))),v(".lookup",l=>s((1-M(.211,.28,l))*14,.73+.27*M(.211,.28,l)-.32*M(.63,.713,l),M(.221,.282,l)*(1-M(.65,.7,l)))),v(".response",l=>s(0,.6+.4*M(.724,.816,l),M(.74,.795,l))),v(".composer",l=>({transform:T(0,-20*M(.09,.29,l),Ae(1-.07*M(.09,.29,l)))})),v(".ask-wing",(l,d)=>({transform:Te((1-d)*32+19*M(.09,.29,l))})),v(".ask-leaf",(l,d)=>({transform:Te((1-d)*62+25*M(.09,.29,l))})),v(".story-nav",(l,d)=>({opacity:ie((d-.45)*2)})),v(".exchange",l=>({opacity:m(l)})),v(".exchange span",l=>({transform:Ae(.36+.64*m(l))+Te((m(l)-1)*50)})),e.querySelectorAll(".exchange i").forEach((l,d)=>v(l,u=>({transform:Ae(.2+m(u)*[1.65,1.22,.79][d])}))),e.querySelectorAll(".inspect").forEach((l,d)=>{v(l,u=>{let _=M(.209+d*.023,.33+d*.023,u),b=M(.61,.84,u),x=1-_+b,V=(d-1)*(1-_-b*.37)*112;return{transform:"translate3d("+I(V)+"%,"+I((1-_)*75+b*36)+"px,0)"+Te((d-1)*(4+15*x))+Ae(1-.23*x),opacity:_}}),v(l.querySelector(".check-status"),u=>{let _=M(.31+d*.081,.404+d*.081,u);return{opacity:_,transform:Ae(_)}})}),e.querySelectorAll(".brief-item").forEach((l,d)=>v(l,u=>{let _=M(.72+d*.027,.802+d*.03,u);return{transform:T(0,24*(1-_)),opacity:_}}))}function E1(e){let t=E=>e.querySelector(E),r=t(".panorama"),n=t(".sundown"),i=t(".hero"),a=t(".story"),f=t(".closing"),p=t(".ocean"),h=t(".tide-window"),v=t(".column"),s=t(".water-edge"),m=document.querySelector("header"),l=t(".motion"),d=t(".lead"),u=t(".dive-link"),_=matchMedia("(prefers-reduced-motion:reduce)"),b=t(".starfield"),x=t(".twilight"),V=t(".last-word"),Q=V.querySelector(".pill"),w=V.querySelector("p"),R,te,ve=0,$e=0,Ue="",Ve="";function Ee(){$e=0;let E=p.offsetWidth,H=p.offsetHeight,_e=i.offsetHeight,B=a.offsetTop,me=a.offsetHeight,J=f.offsetTop,re=f.offsetHeight,ne=document.documentElement.scrollHeight-innerHeight,ue=[E,H,_e,B,me,J,re,ne,_.matches].join("/");if(!E||!H||ne<=0||ue===Ue)return;if(Ue=ue,R?.clear(),Ve="",_.matches){R=null,te={first:B},he();return}let C=Fr(ne),D=Math.min(1.6,Math.max(.53,E/1350),H/580),U=B-Math.min(H,_e),ee=J-.56*H,le=J+re-1.02*H,F=280*D;s.style.height=I(F)+"px",s.querySelectorAll("canvas").forEach((c,X)=>Er(c,E,F,X===1));function ce(c){let X=ie((c-U)/(B-U)),Y=M(.036,.995,X),Le=ie((c-ee)/(le-ee)),xe=M(0,1,Le),ye=1-Y+xe,be=H*(-.37+1.45*ye),st=ie((c+H-B)/(H+me)),kt=ie((1-(J-c)/H)/1.5),Qe=ie((c-B)/(J-B)),It=M(.43,.995,Qe),Wt=M(.06,.65,st)*(1-M(.68,.99,Qe)),F1=M(.19,.61,kt),R1=(1-Wt)*(1-It),B1=M(.16,.91,st)*(1-M(.44,.93,Qe)),I1=M(.23,.58,Qe)*(1-M(.56,.98,Qe)),W1=.75*Y+st*.44+Qe*.5-kt*.43-xe*.97,D1=M(.12,.84,Qe),j1=Math.max(0,c+H-J-re),Dt=M(0,.66,X),z1=Math.min(.22*H*Dt,Math.max(0,H-be-38*D))+Math.min(U,c),U1=Math.max(0,Math.min((1-xe)*.41*H,H-be-38*D)),Y1=Math.max(0,be+30*D);return{dive:X,into:Y,out:xe,cross:ye,line:be,level:st,home:kt,deep:Qe,evening:It,dark:Wt,warm:F1,lit:R1,floor:B1,shelf:I1,travel:W1,pass:D1,dock:j1,push:Dt,lift:z1,sunsetLift:U1,band:Y1}}te={sample:ce,first:B,last:J,h:H,rimScale:D};let Oe=new Set([0,ne]),qe=(c,X,Y)=>{for(let Le=0;Le<=Y;Le++)Oe.add(Math.max(0,Math.min(ne,c+(X-c)*Le/Y)))};qe(U,B,52),qe(B,J,78),qe(ee,le,52),qe(J+re-H,ne,2);let Ne=Array.from(Oe).sort((c,X)=>c-X).map(c=>({...ce(c),offset:c/ne,y:c}));function Z(c,X){let Y=[],Le;for(let xe of Ne){let ye=X(xe),be=(ye.transform||ye.translate||"")+" "+(ye.opacity??"");be===Le&&Y.length>1&&Y[Y.length-2].signature===be&&Y.pop(),Y.push({offset:xe.offset,signature:be,...ye}),Le=be}Y.length>1&&C.put(typeof c=="string"?t(c):c,Y.map(({signature:xe,...ye})=>ye))}Z(r,c=>({transform:T(0,-c.lift,Ae(1+c.push*.26))})),Z(u,c=>({opacity:1-M(0,.16,c.dive)})),Z(r.querySelector(".seabirds"),c=>({translate:I(E*.065*c.push)+"px "+I(-H*.067*c.push)+"px"})),Z(l,c=>({opacity:1-M(.07,.26,c.dive)})),Z(d,c=>({opacity:1-M(.06,.59,M(0,B,c.y)),transform:T(0,-60*M(0,B,c.y))})),Z(h,c=>({transform:T(0,c.band)})),Z(v,c=>({transform:T(0,-c.band)})),Z(s,c=>({transform:T(0,c.line-60*D),opacity:ie((c.line+208*D)/(142*D))}));for(let[c,X]of[...s.children].entries())Z(X,Y=>({transform:T(E*(Y.into+Y.out-1)*[.082,-.09,.064][c],0)}));Z(".noon",c=>({opacity:c.lit})),Z(".indigo",c=>({opacity:M(.26,.68,c.deep)})),Z(".gloaming",c=>({opacity:c.evening})),Z(".sunpath",c=>({opacity:.83*(1-M(.32,.99,c.dive)),transform:T(.03*E,Math.max(-.05*H,c.line))})),Z(".dusk-light",c=>({opacity:ie(.88*c.out+c.warm*.37),transform:T(-.17*E,Math.max(-.05*H,c.line))})),Z(".shafts",c=>({opacity:Math.min(1,.22+(c.lit+c.warm)*.63+c.home*.2),transform:T(0,H*(.65*c.cross-.21*ie(c.dark+.34*c.evening)+.18*c.home))})),Z(".marine",c=>({transform:T(0,H*(.65-c.travel*.7))})),Z(".air-beads",c=>({transform:T(0,H*(.98-1.18*c.travel)),opacity:Math.min(.88,.26+c.cross*1.6+c.home*.27)})),Z(".fish",c=>({transform:T(E*(-.16+.27*c.into+.64*c.level+.58*c.deep-.2*c.out),H*(.94-.58*c.into-.51*c.level+.12*Math.sin(6*c.deep)),Te(-11))})),Z(".fish.second",c=>({transform:T(E*(.92-.15*c.into-.89*c.level-.42*c.deep+.18*c.out),H*(1.25-.7*c.into+.26*c.level-.54*c.deep),Te(7))})),Z(".rays",c=>({opacity:.45*(1-M(.77,.89,c.pass)),transform:T(E*(-.54+1.69*Math.min(.89,c.pass)),H*(.78-.62*c.pass-.08*Math.sin(c.pass*Math.PI)),Te(-19+17*c.pass))})),Z(".reef",c=>({transform:T(-.05*E,H*(.32-.34*c.floor+.18*c.shelf+.44*c.cross))})),Z(".reef.east",c=>({transform:T(.04*E,H*(.38-.37*c.floor+.08*c.shelf+.46*c.cross)," scaleX(-1)")})),Z(".shallows",c=>({opacity:c.warm*(1-M(.32,.76,c.out)),transform:T(0,H*(-.26+.37*c.warm+.36*c.out))})),Z(".shoal-home",c=>({opacity:.54*M(.01,.42,c.home)*(1-M(.54,1,c.out)),transform:T(E*(1.01-1.1*c.home-.34*c.out),H*(.78-.84*c.home+.62*c.out)," scaleX(-1) rotate(-13deg)")})),Z(n,c=>({opacity:M(B+me*.56,B+me*.82,c.y),transform:T(0,-c.dock,H<=570?" scaleY("+(1-c.dock/H).toFixed(5)+")":"")})),Z(b,c=>({transform:T(0,H*.12*(1-c.out))})),Z(x,c=>({transform:T(0,-c.sunsetLift,Ae(1+(1-c.out)*.32))})),Z(x.querySelector(".crossing"),c=>({transform:T((c.out-1)*E*.29,0)})),Z(V,c=>({opacity:ie((c.out-.46)*4.8),transform:T(0,(1-c.out)*28)}));for(let c of[Q,w])Z(c,X=>({opacity:ie((X.out-.55)*6)}));let Ge=a.firstElementChild,Xe=me-Ge.offsetHeight;Xe>1&&Rr(Ge,B,Xe,Ge.offsetHeight,ne,C.put),R=C,he()}function he(){if(ve=0,!te)return;let E=Math.max(0,window.scrollY);if(!R){m.classList.toggle("water",te.first-E<65),u.style.visibility=l.style.visibility=V.style.visibility="",s.style.display="none",n.classList.remove("arriving");return}R.native||R.seek(E);let{sample:H,last:_e,h:B,rimScale:me}=te,{dive:J,line:re,out:ne}=H(E),ue=_e-E<1.55*B,C=re<B+39*me,D=ue||re<92,U=ne>.46,ee=J<.26,le=J<.16,F=[ue,C,D,U,ee,le].join();Ve!==F&&(Ve=F,m.classList.toggle("water",D),u.style.visibility=le?"":"hidden",l.style.visibility=ee?"":"hidden",n.classList.toggle("arriving",ue),V.style.visibility=U?"visible":"hidden",s.style.display="",s.classList.toggle("nightfall",ue),p.classList.toggle("submerged",C))}let we=()=>{$e||($e=requestAnimationFrame(Ee))},Ye=()=>{ve||(ve=requestAnimationFrame(he))},ke=new ResizeObserver(we);for(let E of[e,i,p,f,a,document.querySelector("footer")])ke.observe(E);window.addEventListener("scroll",Ye,{passive:!0}),window.addEventListener("resize",we),_.addEventListener("change",we),Ee();let Se=Br(e);return()=>{Se(),ke.disconnect(),R?.clear(),cancelAnimationFrame($e),cancelAnimationFrame(ve),window.removeEventListener("scroll",Ye),window.removeEventListener("resize",we),_.removeEventListener("change",we)}}function Br(e){let t=document.documentElement;if(scrollY||document.hidden||location.hash&&location.hash!=="#top"||matchMedia("(prefers-reduced-motion:reduce)").matches)return()=>{};let r=Array.from(e.querySelectorAll(".story,.flow,.library,.faq,.last-word")),n=r.map(f=>f.getBoundingClientRect().top);r.forEach((f,p)=>f.style.setProperty("--lift-in",-n[p]+"px"));let i=0;function a(){if(cancelAnimationFrame(i),window.removeEventListener("scroll",a),!!t.classList.contains("stage")){t.classList.remove("stage");for(let f of r)f.style.removeProperty("--lift-in")}}return window.addEventListener("scroll",a,{passive:!0}),t.classList.add("stage"),i=requestAnimationFrame(()=>{i=requestAnimationFrame(a)}),a}window.lucide={icons:{PanelsTopLeft:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M9 21V9"}]],Sparkles:[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]],LayoutGrid:[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]],Workflow:[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2"}]],CirclePlay:[["circle",{cx:"12",cy:"12",r:"10"}],["polygon",{points:"10 8 16 12 10 16 10 8"}]],Truck:[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"}],["path",{d:"M15 18H9"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"}],["circle",{cx:"17",cy:"18",r:"2"}],["circle",{cx:"7",cy:"18",r:"2"}]],Users:[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:"9",cy:"7",r:"4"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]],ClipboardList:[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]],Clock:[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16 14"}]],Calculator:[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18"}],["path",{d:"M16 10h.01"}],["path",{d:"M12 10h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M8 18h.01"}]],Receipt:[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"}],["path",{d:"M12 17.5v-11"}]],ArrowUpRight:[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]],ChevronDown:[["path",{d:"m6 9 6 6 6-6"}]],X:[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Menu:[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]],ArrowDown:[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]],ArrowRight:[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]],Play:[["polygon",{points:"6 3 20 12 6 21 6 3"}]],Pause:[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]],Database:[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5"}],["path",{d:"M3 12A9 3 0 0 0 21 12"}]],ArrowUp:[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]],Check:[["path",{d:"M20 6 9 17l-5-5"}]],ChevronRight:[["path",{d:"m9 18 6-6-6-6"}]],RotateCcw:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]],Bell:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]],ArrowLeft:[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]],Plus:[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]}};var P1=Q1(),A=(e,t=17)=>g`<${$1} name=${e} size=${t}/>`,T1=()=>g`<a class="wordmark" href="#top" aria-label="FlowWorks home"><${Ct} size=${32}/>FlowWorks</a>`,Mt=(e,t,r="ink",n="arrow-up-right")=>g`<a class=${"pill "+r} href=${t}>${e}${A(n,18)}</a>`,Ir=[["Fleet","truck","w/fleet/overview"],["People","users","w/people/people"],["Reporting","clipboard-list","w/reporting/mine"],["Timecards","clock","w/timecard/scan"],["Accounting","calculator","w/accounting/attention"],["Payable","receipt","w/ap/overview"]];function Wr({tour:e}){let[t,r]=O(""),[n,i]=O(!1),a=ge();Be(()=>{function v(u){u.key==="Escape"&&(t&&a.current.querySelector("[aria-expanded=true]")?.focus(),r(""))}let s=u=>{(!u.composedPath().includes(a.current)||u.type==="click"&&u.target.closest("a"))&&r("")},m=()=>i(window.scrollY>24),l=matchMedia("(max-width:850px)"),d=()=>r("");return document.addEventListener("click",s),document.addEventListener("focusin",s),document.addEventListener("keydown",v),window.addEventListener("scroll",m,{passive:!0}),l.addEventListener("change",d),m(),()=>{document.removeEventListener("click",s),document.removeEventListener("focusin",s),document.removeEventListener("keydown",v),window.removeEventListener("scroll",m),l.removeEventListener("change",d)}},[t]);let f=g`<div class="fly-links">
    <a href="#product">${A("panels-top-left")} Report to invoice</a>
    <a href="#agent">${A("sparkles")} AI agent demo</a>
    <a href="#workflows">${A("layout-grid")} All workflows</a>
    <a href="#/workflows/automations">${A("workflow")} Automations</a>
    <button onClick=${()=>{r(""),e()}}>${A("circle-play")} Product tour</button>
  </div>`,p=g`<div class="fly-links flows">
    ${Ir.map(([v,s,m])=>g`<a href=${"#/"+m}>${A(s)}${v}</a>`)}
    <a class="all" href="#/workflows">All workflows ${A("arrow-up-right",15)}</a>
  </div>`,h=(v,s)=>g`<div class="nav-pop"><button aria-expanded=${t===v} onClick=${()=>r(t===v?"":v)}>${v}${A("chevron-down",14)}</button>
    ${t===v&&g`<div class="popup">${s}</div>`}</div>`;return g`<header ref=${a} class=${n?"on":t?"expanded":""}><nav aria-label="Main navigation">
 ${T1()}<div class="navlinks">${h("Product",f)}${h("Workflows",p)}<a href="#agent">AI Agent</a><a href="#faq">FAQ</a></div>
 <div class="access">${Mt("Open workspace","#/home")}<button class="mobile" aria-label=${t?"Close menu":"Open menu"} aria-expanded=${!!t} onClick=${()=>r(t?"":"Mobile")}>${A(t?"x":"menu",22)}</button></div>
 ${t==="Mobile"&&g`<div class="mobile-panel">${f}${p}<a href="#faq">Frequently asked questions ${A("arrow-down")}</a></div>`}
 </nav></header>`}function Dr({tour:e,paused:t,pause:r}){let n=ge();Be(()=>{let a=n.current,f=new IntersectionObserver(([p])=>a.classList.toggle("still",!p.isIntersecting));return f.observe(a),()=>f.disconnect()},[]);let i=et(()=>g`<div class="panorama port" aria-hidden="true" dangerouslySetInnerHTML=${{__html:P1}}/>`,[]);return g`<section id="top" class="hero" ref=${n}>${i}
 <div class="lead">
   <h1><span>One home for</span> <em>your operations.</em></h1>
   <p>Ask FlowWorks which trucks need service, whose certifications expire next, or which bills are due.</p>
   <div class="actions">${Mt("Explore demo","#/home","primary","arrow-right")}<button class="pill glass" onClick=${e}>${A("play",15)}Watch tour</button></div>
 </div>
 <a class="dive-link" href="#agent">${A("arrow-down",17)} Meet your agent</a>
 <button class="motion" aria-label=${t?"Play animations":"Pause animations"} title=${t?"Play animations":"Pause animations"} onClick=${r}>${A(t?"play":"pause",16)}</button>
 </section>`}var jr=()=>g`<svg class="ask-fold" viewBox="0 0 54 48" aria-hidden="true">
      <defs>
        <linearGradient id="ask-paper" x1="0" x2=".9" y1="0" y2="1"><stop stop-color="#b6f1ff"/><stop offset=".55" stop-color="#689eff"/><stop offset="1" stop-color="#5840dd"/></linearGradient>
        <linearGradient id="ask-edge" x1=".15" x2=".86" y1="1" y2="0"><stop stop-color="#4e43dc"/><stop offset="1" stop-color="#a38aff"/></linearGradient>
      </defs>
      <g class="ask-leaf">
        <path fill="url(#ask-edge)" d="M5 39L9 8Q9 5 12 7L34 18L14 40Z"/>
        <path fill="#3a32ad" d="M5 39L23 13L34 18L14 40Z"/>
      </g>
      <g class="ask-wing">
        <path fill="url(#ask-paper)" d="M5 39L33 3Q35 1 36 4L43 24L18 39Z"/>
        <path fill="#4042c5" d="M5 39L40 15L43 24L18 39Z"/>
      </g>
      <path fill="url(#ask-paper)" d="M5 39L50 17Q53 16 52 19L42 40Q41 42 38 42H10Q7 42 5 39Z"/>
      <path fill="#d3f4ff" d="M5 39L50 17L10 39Z"/>
    </svg>`,S1=[{label:"Morning brief",question:"What needs my attention today?",verb:"Checking three departments",title:"Your morning brief",summary:"90 items need review. Start with expired records and overdue bills.",rows:[["fleet","Fleet","181 vehicles","68 issues","17 registrations have expired. 12 vehicles are overdue for service.","w/fleet/vehicles?view=attention"],["people","People","192 employees","11 renewals","3 certifications have expired. Another 8 expire within 180 days.","w/people/people"],["ap","Payable","Vendor bills","11 overdue","The overdue balance is $19,977.31. Review the oldest bills first.","w/ap/bills?view=overdue"]]},{label:"Fleet",question:"Where should I start with the fleet?",verb:"Reading the fleet records",title:"Fleet priorities",summary:"Check registrations before dispatch, then send the service list to the shop.",rows:[["reporting","Registration","Expiry dates","17 expired","The oldest registration is 106 days overdue. Review the affected units.","w/fleet/vehicles?view=attention"],["fleet","Service","Shop records","12 overdue","The longest wait is 24 days. Check which trucks are available for service.","w/fleet/shop"],["drivers","Tracking","Last check-in","41 offline","41 vehicles have stopped reporting. Check each last known location on the map.","w/fleet/map"]]},{label:"Finance",question:"What payments are outstanding?",verb:"Reconciling payments",title:"Payment summary",summary:"11 bills are overdue. No customer invoices are past due.",rows:[["ap","Payable","Vendor balances","$19,977.31","11 bills need attention. Open Payable to check the vendors and due dates.","w/ap/bills?view=overdue"],["ar","Receivable","Open invoices","$52,021.28","Customers owe $52,021.28. All outstanding amounts are still within terms.","w/ar/invoices"],["accounting","Expenses","Review queue","66 to review","These expenses need a separate review before you close the books.","w/expenses/needs"]]}],ot=(e,t=0,r=1)=>Math.max(t,Math.min(r,e)),Fe=(e,t,r)=>{let n=ot((e-t)/(r-t));return n*n*(3-2*n)},Rt=e=>Math.round(e*1e4)/1e4,Tt=[.049,.584,.93];function zr({request:e,reduced:t}){let r=ge(),n=ge(),[i,a]=O(0),[f,p]=O(0),[h,v]=O(!1),[s,m]=O(-1),l=S1[f],[d,u]=O(""),[_,b]=O(!1);function x(Q){if(Q.preventDefault(),!d.trim()){r.current.focus({preventScroll:!0}),t?n.current.seek(1):n.current.run(!0);return}try{sessionStorage.setItem("fw:landing:"+location.pathname,d.trim()),location.hash="/agent/new"}catch{b(!0)}}Ie(()=>{let Q=r.current,w=Q.firstElementChild,R=document.querySelector(".hero"),te=w.querySelector(".spoken"),ve=w.querySelector(".story-meter i"),$e=Array.from(w.querySelectorAll(".scene")),Ue=Array.from(w.querySelectorAll(".signal")),Ve=-1,Ee=0,he=0,we=0,Ye=0,ke,Se,E=()=>{cancelAnimationFrame(he),he=0,v(!1)};function H(C,D=1){t&&(D=1,C=Tt[Ye]);let U=C<.203?0:C<.718?1:2;we=C,U!==Ve&&(Ve=U,a(U),$e.forEach((F,ce)=>{F.inert=ce!==U,F.setAttribute("aria-hidden",String(ce!==U))})),ve.style.transform="scaleX("+C+")";let ee=Math.ceil(l.question.length*Fe(D+C*2,.45,1)),le=l.question.slice(0,ee);if(te.textContent!==le&&(te.textContent=le),t)for(let F=0;F<3;F++)$e[F].style.opacity=F===U?"1":"0";for(let F=0;F<3;F++){let ce=1-Fe(C,.31+F*.081,.404+F*.081);Ue[F].style.strokeDashoffset!==String(ce)&&(Ue[F].style.strokeDashoffset=ce)}}let _e=()=>{Ee=0;let C=Q.getBoundingClientRect(),D=w.offsetHeight;Se=Math.max(1,Q.offsetHeight-D),ke=C.top+scrollY,!(C.top>innerHeight+1||C.bottom<0)&&H(ot(-C.top/Se),Fe(C.top/D,1,.03))},B=()=>{Ee||(Ee=requestAnimationFrame(_e))};function me(C){if(E(),Ye=C,_e(),t){H(Tt[C]),Q.scrollIntoView({block:"start",behavior:"instant"});return}window.scrollTo({top:ke+Se*Tt[C],behavior:"smooth"})}function J(C=!1){if(he&&!C){E();return}E(),_e();let U=C||we>.9?0:we;if(t){me(C?0:(Ve+1)%3);return}let ee=scrollY,le=ke+Se*U,F=Math.abs(ee-le)>5?ee<ke*.56?1780:Math.min(930,450+Math.abs(ee-le)*.27):0,ce,Oe=qe=>{ce||(ce=qe);let Ne=qe-ce,Z;if(Ne<F)Z=ee+(le-ee)*Fe(Ne,0,F);else{let Ge=Math.max(0,Ne-F),Xe=U+Ge/16200;if(Z=ke+Se*Math.min(.965,Xe),Xe>=.965){E();return}}window.scrollTo({top:Z,behavior:"instant"}),he=requestAnimationFrame(Oe)};v(!0),he=requestAnimationFrame(Oe)}let re=C=>{he&&((C?.type==="touchstart"||C?.type==="pointerdown")&&C.target.closest?.(".play-story")||E())},ne=C=>{["ArrowUp","ArrowDown","PageDown","PageUp","Home","End","Escape"," "].includes(C.key)&&re()};n.current={seek:me,run:J,stop:E};let ue=new ResizeObserver(B);ue.observe(Q),ue.observe(R),window.addEventListener("scroll",B,{passive:!0});for(let C of["wheel","touchstart","pointerdown"])window.addEventListener(C,re,{passive:!0});return window.addEventListener("keydown",ne),document.addEventListener("visibilitychange",re),_e(),()=>{cancelAnimationFrame(Ee),cancelAnimationFrame(he),ue.disconnect(),window.removeEventListener("scroll",B),window.removeEventListener("keydown",ne),document.removeEventListener("visibilitychange",re);for(let C of["wheel","touchstart","pointerdown"])window.removeEventListener(C,re)}},[f,t]),Be(()=>{e&&(m(-1),u(""),r.current.focus({preventScroll:!0}),n.current.run(!0))},[e]);let V=h?"Pause tour":i===2?"Replay tour":"Play tour";return g`<section class="story" id="agent" aria-label="FlowWorks Agent tour" ref=${r} tabIndex="-1">
   <div class="story-stick" data-scene=${i}>
    <div class="story-inner">
     <div class="exchange" aria-hidden="true"><i></i><i></i><i></i><span><${gt} size=${64}/></span></div>
     <div class="scene prompt">
       <div class="paper-fold"><${jr}/></div>
       <h2>Ask <em>FlowWorks</em></h2>
       <p>Choose a question or write your own.</p>
       <form class="composer" onSubmit=${x}>
        <label class="phrase">
          <textarea aria-label="Ask your own question" value=${d} maxLength="350" rows="2" onInput=${Q=>{b(!1),u(Q.target.value)}} onKeyDown=${Q=>{Q.key==="Enter"&&!Q.shiftKey&&!Q.isComposing&&x(Q)}}></textarea>
          <span class="example-phrase" hidden=${!!d}><span class="spoken"></span><i></i></span>
        </label>
        <div class="compose-bar">
          <span>${A("database",15)} ${_?"Storage unavailable. Open the agent to type.":d.trim()?"Continue as a draft in Agent":"Sample workspace"}</span>
          <button type="submit" aria-label=${d.trim()?"Continue in Agent":"Run sample question"}>${A("arrow-up",24)}</button>
        </div>
       </form>
       <div class="topics">${S1.map((Q,w)=>g`<button aria-pressed=${f===w} onClick=${()=>{n.current.stop(),m(-1),b(!1),u(""),p(w)}}>${Q.label}</button>`)}</div>
       ${!t&&g`<button class="scroll-down" onClick=${()=>n.current.seek(1)}>Scroll to follow the answer ${A("arrow-down",16)}</button>`}
     </div>
     <div class="scene lookup">
       <p class="prompt-echo">${l.question}</p>
       <h2>${l.verb}</h2>
       <div class="connections">
         <svg class="lines" viewBox="0 0 960 148" preserveAspectRatio="none" aria-hidden="true">
           ${[164,480,796].map(Q=>{let w="M480 39C480 112 "+Q+" 50 "+Q+" 147";return g`<path d=${w}/><path class="signal" pathLength="1" d=${w}/>`})}
         </svg>
         <span class="link-mark"><${gt} size=${42}/></span>
       </div>
       <div class="checks">${l.rows.map(([Q,w,R,te],ve)=>g`<button type="button" class="inspect" aria-label=${"Show findings for "+w} onClick=${()=>{m(ve),n.current.seek(2)}}>
         <${_t} object=${Q}/><div><strong>${w}</strong><small>${R}</small></div>
         <span class="check-status">${A("check",18)}</span>
       </button>`)}</div>
       <button class="next-answer" onClick=${()=>{m(-1),n.current.seek(2)}}>See the answer ${A("arrow-down",16)}</button>
     </div>
     <div class="scene response">
       <div class="brief">
        <div class="brief-brand"><${gt} size=${24}/>FlowWorks Agent<span>Sample answer</span></div>
        <h2>${l.title}</h2><p>${l.summary}</p>
        <div class="brief-rows">${l.rows.map(([Q,w,,R,te,ve],$e)=>g`<a class="brief-item" data-focus=${s===$e} href=${"#/"+ve}>
         <${_t} object=${Q}/><div><b>${w}</b><small>${te}</small></div>
         <strong>${R}</strong>${A("chevron-right",17)}
        </a>`)}</div>
        <div class="brief-actions"><button onClick=${()=>n.current.seek(0)}>${A("rotate-ccw",15)} Ask another</button>${Mt("Open agent","#/agent","primary")}</div>
       </div>
     </div>
     <div class="story-nav">
       ${!t&&g`<button class="play-story" aria-label=${V} title=${V} onClick=${()=>h?n.current.stop():n.current.run(i===2)}>${A(h?"pause":i===2?"rotate-ccw":"play",15)}</button>`}
       <div class="story-steps">
        ${["Ask","Check records","Answer"].map((Q,w)=>g`<button aria-pressed=${i===w} onClick=${()=>n.current.seek(w)}>${Q}</button>`)}
        <div class="story-meter"><i/></div>
       </div>
     </div>
    </div>
   </div>
 </section>`}function Bt(e,t){Ie(()=>{let r=e.current,n=matchMedia("(prefers-reduced-motion:reduce)"),i=0,a=0,f=null;function p(s){i=0;let m=r.getBoundingClientRect(),l=n.matches?1:ot((innerHeight-m.top)/(innerHeight+m.height)),d=l-f;!n.matches&&f!==null&&s&&Math.abs(d)>6e-4&&Math.abs(d)<.42?(f+=d*(1-Math.exp(-ot(s-a,4,50)/59)),h()):f=l,a=s||0,t(r,f,m,n.matches)}let h=()=>{i||(i=requestAnimationFrame(p))},v=new IntersectionObserver(([s])=>{s.isIntersecting?window.addEventListener("scroll",h,{passive:!0}):window.removeEventListener("scroll",h),h()});return v.observe(r),window.addEventListener("resize",h),n.addEventListener("change",h),p(),()=>{cancelAnimationFrame(i),v.disconnect(),window.removeEventListener("scroll",h),window.removeEventListener("resize",h),n.removeEventListener("change",h)}},[])}function q1({after:e}){return g`<svg class=${e?"cable second-wire":"cable"} preserveAspectRatio="none" viewBox="0 0 212 92" aria-hidden="true">
  <path d="M4 46C61-55 140 146 208 46" fill="none" stroke="#c7d3eb" stroke-width="3"/>
  <path pathLength="1" class="thread" d="M4 46C61-55 140 146 208 46" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
  ${[4,208].map(t=>g`<circle cx=${t} cy="46" r="7" fill="#fff" stroke="currentColor" stroke-width="4"/>`)}
 </svg>`}function Ur(){let[e,t]=O(!0),r=ge();return Bt(r,(n,i)=>{innerWidth>700&&(i*=1.83);for(let[a,f,p]of[["report",.01,.23],["wire",.16,.31],["stamp",.24,.37],["wire2",.31,.46],["output",.36,.51]])n.style.setProperty("--"+a,Rt(Fe(i,f,p)))}),g`<section class="flow" id="product">
   <div class="section route-intro">
    <h2>From field report <em>to invoice.</em></h2>
    <p>Viktor filed his end-of-day report. Change the approval status to see where it goes next.</p>
    <div class="switch" data-other=${!e}>
      <button aria-pressed=${e} onClick=${()=>t(!0)}>${A("check",16)}Approved</button>
      <button aria-pressed=${!e} onClick=${()=>t(!1)}>${A("clock",16)}Pending</button>
    </div>
   </div>
   <div class="chain" ref=${r} data-approved=${String(e)}>
    <a class="sheet input-paper" href="#/w/reporting/mine">
      <i class="clip"/>
      <div class="report-heading">${A("clipboard-list",21)} Field report</div>
      <b>Sonoma</b>
      <span>Line clearance</span>
      <div class="report-line">Hours worked <strong>8</strong></div>
      <svg viewBox="0 0 135 45" class="signature" aria-label="Signed by Viktor Jansen">
       <path pathLength="1" d="M6 15Q16-15 12 28C17 60 42-20 26 12S23 25 29 24Q34 42 39 19L34 30Q45 15 44 25T55 20L54 28Q61 13 60 24T80 18Q96-7 83 32C73 61 58 26 101 20L95 31 106 21Q102 32 110 25T117 24Q122 27 127 22" fill="none" stroke="#435fc9" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
      <small>Viktor Jansen</small>
    </a>
    <${q1}/>
    <div class="decision">
       <div class="stamp" key=${String(e)}>
         <svg viewBox="0 0 150 150" aria-hidden="true">
           <circle cx="75" cy="75" r="67" stroke="currentColor" fill="none" stroke-width="7" stroke-dasharray="3 4"/>
           <circle cx="75" cy="75" r="61" fill="none" stroke="currentColor" stroke-width="2"/>
           <path d="M30 58a48 48 0 0 1 90 0M31 94a48 48 0 0 0 88 0" fill="none" stroke="currentColor" stroke-width="2"/>
           <path d="M66 42l7 7 13-14" fill="none" stroke="currentColor" stroke-width="4"/>
           <path d="M59 111h32M70 118h10" stroke="currentColor" stroke-width="3"/>
         </svg>
         <b>${e?"Approved":"Pending"}</b>
       </div>
    </div>
    <${q1} after/>
    <div class="outcome" aria-live="polite">
     ${e?g`<a class="sheet receipt" href="#/w/ar/invoices">
       <div class="receipt-head"><${Ct} size=${24}/> Invoice <span>Draft</span></div>
       <small>INV-0284</small>
       <strong>$1,160.00</strong>
       <div class="receipt-item">Line clearance <b>8 hrs</b></div>
       <div class="receipt-item">Hourly rate <b>$145</b></div>
       <div class="code"/>
     </a>`:g`<a class="notification" href="#/messages">
       <div class="flap"></div><div class="message"><div>${A("bell",17)} Approval request</div><strong>Viktor Jansen</strong>Sonoma · 8 hours</div>
       <div class="envelope"></div>
     </a>`}
    </div>
   </div>
   <div class="path-result"><p aria-live="polite">${e?"Eight approved hours at $145 per hour become a draft invoice.":"The invoice waits while Viktor gets a request to review the hours."}</p>
    <a href="#/workflows/automations" class="txt-link">Try Automations ${A("arrow-up-right",18)}</a>
   </div>
 </section>`}var Ft=[["fleet","Fleet","Track vehicles, maintenance, and registration dates.","w/fleet/overview"],["people","People","Keep crew details and certifications up to date.","w/people/people"],["reporting","Reporting","Collect reports and review work from the field.","w/reporting/mine"],["timecard","Timecards","Check scanned timecards before payroll.","w/timecard/scan"],["accounting","Accounting","Compare project costs, hours, and revenue.","w/accounting/attention"],["ar","Receivable","Create invoices and follow customer payments.","w/ar/invoices"],["ap","Payable","Follow bills from the due date to payment.","w/ap/overview"],["expenses","Expenses","Match receipts to card transactions.","w/expenses/my"],["hr","HR drafting","Review employee documents before issuing them.","w/hr"],["injury","Injury reports","Keep track of each incident and its follow-up.","w/injury/cases"],["crm","Sales","Track conversations, opportunities, and next steps.","w/crm"],["capture","Capture","Record the steps behind a job.","w/capture"],["builds","Builds","Follow the progress of requested changes.","w/builds"],["monitor","Monero monitor","Set reminders for gaps in reported shares.","w/monitor"],["studio","Workflow Studio","Design a workflow around your own records.","w/studio"]];function Yr(){let[e,t]=O(0),r=ge(),n=ge(),i=Ft.length;Bt(r,(m,l)=>{m.style.setProperty("--fan",Rt(Fe(l,0,.421)))});let a=Ft[(e+i)%i],f=m=>t(l=>(l+m+i)%i),p=m=>{m.button===0&&(n.current=[m.clientX,m.clientY])},h=m=>{if(!n.current)return;let l=m.clientX-n.current[0],d=m.clientY-n.current[1];Math.abs(l)>9&&Math.abs(l)>Math.abs(d)&&(m.currentTarget.setPointerCapture(m.pointerId),r.current.style.setProperty("--drag",ot(l,-210,210)+"px"),r.current.classList.add("dragging"))},v=m=>{let l=n.current;if(!l)return;let d=m.clientX-l[0],u=r.current.classList.contains("dragging");n.current=null,r.current.style.setProperty("--drag","0px"),r.current.classList.remove("dragging"),u&&m.type==="pointerup"&&Math.abs(d)>32&&f(d<0?1:-1)};return g`<section class="library" id="workflows" aria-label="Explore workflows" onKeyDown=${m=>{["ArrowRight","ArrowLeft"].includes(m.key)&&(m.preventDefault(),f(m.key==="ArrowRight"?1:-1))}}>
  <h2>Explore <em>${i} workflows.</em></h2>
  <div class="fan" ref=${r} onPointerDown=${p} onPointerMove=${h} onPointerUp=${v} onPointerCancel=${v}>
   ${Ft.map(([m,l],d)=>{let u=(d-e+i+i/2)%i-i/2,_=Math.abs(u);return g`<button key=${m} class="print" style=${"--i:"+u+";--abs:"+_+";z-index:"+(9-_)+";"} aria-label=${l} aria-pressed=${!u} aria-hidden=${_>3} tabIndex=${u?-1:0} data-away=${_>3} onClick=${()=>{u?f(u):location.hash="/"+a[3]}}>
       <${_t} object=${m}/>
    </button>`})}
  </div>
  <div class="switcher">
   <button aria-label="Previous workflow" onClick=${()=>f(-1)}>${A("arrow-left",23)}</button>
   <div class="current" aria-live="polite" key=${e}>
    <a href=${"#/"+a[3]}>${a[1]}${A("arrow-up-right",20)}</a>
    <p>${a[2]}</p>
   </div>
   <button aria-label="Next workflow" onClick=${()=>f(1)}>${A("arrow-right",23)}</button>
  </div>
  <a class="txt-link" href="#/workflows">Browse all workflows ${A("arrow-up-right",18)}</a>
 </section>`}var Or=[["Who is FlowWorks for?",g`<p>FlowWorks helps field and office teams work together. A crew lead can file a report, a fleet manager can track service dates, and an accountant can review the hours behind an invoice.</p>`],["Can I change what my team sees?",g`<p>Yes. In the <a href="#/home">demo workspace</a>, select Customize Home to rearrange widgets, choose a layout for your role, or save your own.</p>`],["What can I try in the demo?",g`<p>Create tasks, explore a fleet, or ask the agent about sample records. The preview uses local examples and saves changes in this browser. It does not contact a live AI service, send messages, or issue payments.</p>`],["How do I connect two workflows?",g`<p>In the <a href="#/workflows/automations">node editor</a>, drag between two sockets or tap each in turn. Play an example to trace a field report through approval and invoicing. These connections are visual previews and do not run automations.</p>`]];function Nr(){let[e,t]=O(-1),r=ge();return Bt(r,(n,i)=>n.style.setProperty("--lift",Rt(Fe(i,.04,.29)))),g`<section id="faq" ref=${r} class="section faq">
  <h2>Common <em>questions.</em></h2>
  <div>${Or.map(([n,i],a)=>g`<div class="question" style=${"--rank:"+a}>
   <button aria-expanded=${e===a} aria-controls=${"answer-"+a} onClick=${()=>t(a===e?-1:a)}>${n}${A("plus",21)}</button>
   <div id=${"answer-"+a} class="expander" inert=${e!==a?"":null} aria-hidden=${e!==a}><div>${i}</div></div>
  </div>`)}</div>
 </section>`}function Gr(){let e=et(()=>g`<div class="twilight port" aria-hidden="true" dangerouslySetInnerHTML=${{__html:P1}}/>`,[]);return g`<section class="closing"><div class="sundown" aria-hidden="true">
    <div class="starfield" aria-hidden="true">${Array.from({length:79},(t,r)=>g`<i style=${"left:"+r*67.345%100+"%;top:"+r*27.435%68+"%;opacity:"+(r%6+2)/9}></i>`)}</div>
    ${e}</div>
    <div class="last-word"><h2>Your workspace <em>is ready.</em></h2>
    ${Mt("Open FlowWorks","#/home","glass","arrow-right")}<p>Try it with sample records. No sign-up needed.</p></div>
 </section>`}function Xr(){let e=ge(),[t,r]=O(()=>!!(scrollY||location.hash&&location.hash!=="#top"||matchMedia("(prefers-reduced-motion:reduce)").matches));Ie(()=>{if(t)return;let d;function u(){r(!0)}let _=requestAnimationFrame(()=>{d=setTimeout(u,0)});return window.addEventListener("scroll",u,{once:!0,passive:!0}),()=>{clearTimeout(d),cancelAnimationFrame(_),window.removeEventListener("scroll",u)}},[t]);let n=et(()=>g`<div class="ocean" aria-hidden="true" dangerouslySetInnerHTML=${{__html:V1}}/>`,[]);Ie(()=>{if(t)return E1(e.current)},[t]);let[i,a]=O(matchMedia("(prefers-reduced-motion:reduce)").matches),[f,p]=O(matchMedia("(max-height:590px)").matches);Be(()=>{let d=matchMedia("(max-height:590px)"),u=()=>p(d.matches);return d.addEventListener("change",u),()=>d.removeEventListener("change",u)},[]);let[h,v]=O(i),[s,m]=O(0);Be(()=>{let d=matchMedia("(prefers-reduced-motion:reduce)"),u=_=>{a(_.matches),v(_.matches)};return d.addEventListener("change",u),["#workflows","#faq","#product","#agent"].includes(location.hash)&&document.querySelector(location.hash)?.scrollIntoView({behavior:"instant"}),()=>{d.removeEventListener("change",u)}},[]);let l=()=>{r(!0),m(d=>d+1)};return Ie(()=>{document.documentElement.classList.toggle("pause-art",h)},[h]),g`<a href="#agent" class="skip">Skip to agent tour</a><${Wr} tour=${l}/>
 <main ref=${e} class=${t?"":"starting"}>
 <${Dr} tour=${l} paused=${h} pause=${()=>v(!h)}/>
 ${t&&g`<div class="tour-scenes">${n}<${zr} request=${s} reduced=${i||f}/>
 <${Ur}/><${Yr}/><${Nr}/>
 <${Gr}/></div>`}
 </main>
 <footer><div class="section">${T1()}<div class="foot-links"><a href="#product">Product</a><a href="#agent">AI Agent</a><a href="#workflows">Workflows</a><a href="#faq">FAQ</a></div>
 <a href="#top" class="back">Back to top ${A("arrow-up",15)}</a></div></footer>`}document.querySelector(".boot")?.remove();u1(g`<${Xr}/>`,document.querySelector("#app"));window.__fwReady=!0;
