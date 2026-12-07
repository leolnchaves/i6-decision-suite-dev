import{c as e,d as t,f as n,i as r,n as i,p as a,r as o,t as s,u as c}from"./policy-content-C2NxHBnC.js";function l(e){e.statusCode=e.statusCode||e.code||307;let t=new Headers(e.headers);e.href&&t.get(`Location`)===null&&t.set(`Location`,e.href);let n=new Response(null,{status:e.statusCode,headers:t});if(n.options=e,e.throw)throw n;return n}function u(e){return e instanceof Response&&!!e.options}function d(e){if(typeof e==`object`&&e&&e.isSerializedRedirect)return l(e)}function f(e){return e[e.length-1]}function p(e,t){return typeof e==`function`?e(t):e}var m=Object.prototype.hasOwnProperty;function h(e){for(let t in e)if(m.call(e,t))return!0;return!1}var g=()=>Object.create(null),_=(e,t)=>v(e,t,!0);function v(e,t,n,r=0){if(e===t)return e;if(r++>500)return t;let i=Array.isArray(e)&&Array.isArray(t);if(!i&&!(y(e)&&y(t)))return t;let a=Object.keys(e),o=a.length,s=Object.keys(t),c=s.length;if(i?o!==e.length||c!==t.length||o&&f(a)!==`${o-1}`||c&&f(s)!==`${c-1}`:o!==Object.getOwnPropertyNames(e).length||c!==Object.getOwnPropertyNames(t).length||Object.getOwnPropertySymbols(t).length)return t;let l=0,u,d,p;if(i){for(;l<c&&(p=l,d=e[p],u=t[p],u=d===u?d:typeof d==`object`?v(d,u,n,r):u,u===d);l++);if(l===c&&o===c)return e}else{let i=o===c,f=!0;for(;l<c;l++){p=s[l],d=e[p];let o=t[p];u=d===o?d:typeof d==`object`?v(d,o,n,r):o,i&&=u===d&&(a[l]===p||m.call(e,p)),f&&=Object.is(u,o),a[l]=u}if(i)return Object.getOwnPropertySymbols(e).length?t:e;if(f)return t}let h=i?s.fill(0):n?g():{};for(let o=0;o<c;o++)p=i?o:s[o],i?(d=e[p],o>l&&(u=t[p],u=d===u?d:typeof d==`object`?v(d,u,n,r):u),h[p]=o<l?d:u):h[p]=a[o];return h}function y(e){return!e||typeof e!=`object`?!1:(Object.getPrototypeOf(e)?.constructor??Object)===Object}function b(e,t,n,r){if(e===t)return!0;if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=t[i];if(a!==o&&!b(a,o,n,r))return!1}return!0}if(y(e)&&y(t)){if(n){for(let i in t)if((r||t[i]!==void 0)&&!b(e[i],t[i],n,r))return!1;return!0}let i=0;if(r)i=Object.keys(e).length;else for(let t in e)e[t]!==void 0&&i++;for(let a in t)if((r||t[a]!==void 0)&&(i--===0||!b(e[a],t[a],n,r)))return!1;return i===0}return!1}function ee(e){return typeof e?.message==`string`?e.message.startsWith(`Failed to fetch dynamically imported module`)||e.message.startsWith(`error loading dynamically imported module`)||e.message.startsWith(`Importing a module script failed`):!1}var te=/[\x00-\x1f\x7f"<>`{}]/g;function ne(e){return e.replace(te,e=>`%`+e.charCodeAt(0).toString(16).toUpperCase().padStart(2,`0`))}function x(e){let t;try{t=decodeURI(e)}catch{t=e.replaceAll(/%[0-9A-F]{2}/gi,e=>{try{return decodeURI(e)}catch{return e}})}return ne(t)}var S=[`http:`,`https:`,`mailto:`,`tel:`];function re(e){if(e[0]!==`/`&&e.includes(`:`))return/^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(e)?.[1]?.replace(/[\t\n\r]/g,``).toLowerCase()}var ie=/^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;function C(e,t){if(!e)return!1;if(ie.test(e))return!0;let n=re(e);return n?!t.has(n):!1}var w={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},ae=/[&><\u2028\u2029]/g;function oe(e){return e.replace(ae,e=>w[e])}function T(e){if(!e)return e;let t=e;if(/[%\\\x00-\x1f\x7f]/.test(e)){let n=/%25|%5C/gi,r=0,i;for(t=``;(i=n.exec(e))!==null;)t+=x(e.slice(r,i.index))+i[0],r=n.lastIndex;t+=x(r?e.slice(r):e)}return t}function E(e){return/[\s\u0080-\uFFFF]/.test(e)?e.replace(/\s|[^\u0000-\u007F]/gu,encodeURIComponent):e}function se(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function D(e){return e.replace(/\/{2,}/g,`/`)}function O(e){return e===`/`?e:e.replace(/^\/+/,``)}function k(e){let t=e.length;return t>1&&e[t-1]===`/`?e.replace(/\/+$/,``):e}function ce(e){return k(O(e))}function A(e,t){return e?.endsWith(`/`)&&e!==`/`&&e!==`${t}/`?e.slice(0,-1):e}function j(e,t,n=`never`,r){if(t.includes(`//`)&&(t=D(t)),t.startsWith(`/`))return t.length===1||n===`preserve`?t:n===`always`?t.endsWith(`/`)?t:`${t}/`:t.endsWith(`/`)?t.slice(0,-1):t;let i=t===`.`,a;if(r){a=i?e:e+`\0`+t;let n=r.get(a);if(n)return n}let o;if(i)o=e.split(`/`);else{for(e.includes(`//`)&&(e=D(e)),o=e.split(`/`);o.length>1&&f(o)===``;)o.pop();let n=t.split(`/`);for(let e=0,t=n.length;e<t;e++){let r=n[e];r===``?e?e===t-1&&o.push(r):o=[r]:r===`..`?o.length>1?o.pop():o=[``]:r===`.`||o.push(r)}}o.length>1&&(f(o)===``?n===`never`&&o.pop():n===`always`&&o.push(``));let s=o.join(`/`),c=(i?D(s):s)||`/`;return a&&r&&r.set(a,c),c}function M(e){let t=new Map(e.map(e=>[encodeURIComponent(e),e])),n=new RegExp([...t.keys()].join(`|`).replace(/[.*()]/g,`\\$&`),`g`);return e=>e.replace(n,e=>t.get(e)??e)}function N(e){return e==null||e===``}function le(e,t,n){if(typeof t!=`string`)return``+(t??void 0);let r=e===`_splat`;if(r&&(!t||/^[a-zA-Z0-9\-._~!/]*$/.test(t)))return t;let i=encodeURIComponent(t);return r&&(i=i.replaceAll(`%2F`,`/`)),n?n(i):i}function ue(e,t,n,r,i){let a=e.endsWith(`/`)?`/`:``,o=``;for(let e of t){if(typeof e==`string`){o+=e;continue}let[t,s,c,l]=e,u=t===2,d=u&&l!==void 0?l+a:l,f=n[s];if(t!==3||f!=null){if(i&&(i[s]=f,u&&(i[`*`]=f)),u&&N(f)){if(c===`/`&&!d)continue;f=``}o+=c+le(s,f,r)+(d||``)}}return o+a||`/`}function P(){throw Error(`Invariant failed`)}var de=`__root__`,fe=`Error preloading route! ☝️`,pe=class{get to(){return this._to}get id(){return this._id}get path(){return this._path}get fullPath(){return this._fullPath}constructor(e){if(this.init=e=>{this.originalIndex=e,this._branch=void 0;let t=this.options,n=!t?.path&&!t?.id;this.parentRoute=this.options.getParentRoute?.(),n?this._path=de:this.parentRoute||P();let r=n?de:t?.path;r&&r!==`/`&&(r=O(r));let i=t?.id||r,a=n?de:D((this.parentRoute.id===`__root__`?``:this.parentRoute.id)+`/`+(i??``));r===`__root__`&&(r=`/`);let o=a===`__root__`?`/`:r===void 0?this.parentRoute.fullPath:D(this.parentRoute.fullPath+`/`+r);this._path=r,this._id=a,this._fullPath=o,this._to=k(o)},this.addChildren=e=>this._addFileChildren(e),this._addFileChildren=e=>(Array.isArray(e)&&(this.children=e),typeof e==`object`&&e&&(this.children=Object.values(e)),this),this._addFileTypes=()=>this,this.updateLoader=e=>(Object.assign(this.options,e),this),this.update=e=>(Object.assign(this.options,e),this),this.lazy=e=>(this.lazyFn=e,this),this.redirect=e=>l({from:this.fullPath,...e}),this.options=e||{},this.isRoot=!e?.getParentRoute,e?.id&&e?.path)throw Error(`Route cannot have both an 'id' and a 'path' option.`)}},me=class extends pe{constructor(e){super(e)}},F=a(t(),1),he=F.use,ge=F.useLayoutEffect,I=c(),_e=()=>!0,ve=()=>!1;function ye({children:e,fallback:t=null}){return(0,I.jsx)(F.Fragment,{children:be()?e:t})}function be(e=!0){return F.useSyncExternalStore(xe,_e,e?ve:_e)}function xe(){return()=>{}}var Se=F.createContext(null);function Ce(e){return F.useContext(Se)}var we=F.createContext(void 0),Te=F.createContext(void 0),Ee=n((e=>{var n=t();function r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var i=typeof Object.is==`function`?Object.is:r,a=n.useState,o=n.useEffect,s=n.useLayoutEffect,c=n.useDebugValue;function l(e,t){var n=t(),r=a({inst:{value:n,getSnapshot:t}}),i=r[0].inst,l=r[1];return s(function(){i.value=n,i.getSnapshot=t,u(i)&&l({inst:i})},[e,n,t]),o(function(){return u(i)&&l({inst:i}),e(function(){u(i)&&l({inst:i})})},[e]),c(n),n}function u(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!i(e,n)}catch{return!0}}function d(e,t){return t()}var f=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?d:l;e.useSyncExternalStore=n.useSyncExternalStore===void 0?f:n.useSyncExternalStore})),De=n(((e,t)=>{t.exports=Ee()})),Oe=n((e=>{var n=t(),r=De();function i(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var a=typeof Object.is==`function`?Object.is:i,o=r.useSyncExternalStore,s=n.useRef,c=n.useEffect,l=n.useMemo,u=n.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,r,i){var d=s(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=l(function(){function e(e){if(!o){if(o=!0,s=e,e=r(e),i!==void 0&&f.hasValue){var t=f.value;if(i(t,e))return c=t}return c=e}if(t=c,a(s,e))return t;var n=r(e);return i!==void 0&&i(t,n)?(s=e,t):(s=e,c=n)}var o=!1,s,c,l=n===void 0?null:n;return[function(){return e(t())},l===null?void 0:function(){return e(l())}]},[t,n,r,i]);var p=o(e,d[0],d[1]);return c(function(){f.hasValue=!0,f.value=p},[p]),u(p),p}})),ke=n(((e,t)=>{t.exports=Oe()}))();function Ae(e,t){return e===t}function je(e,t=e=>e,n){let r=n?.compare??Ae,i=(0,F.useCallback)(t=>{let{unsubscribe:n}=e.subscribe(t);return n},[e]),a=(0,F.useCallback)(()=>e.get(),[e]);return(0,ke.useSyncExternalStoreWithSelector)(i,a,a,t,r)}var Me={};function Ne(e,t){let n=F.useRef();return r=>{let i=e?.select?e.select(r):r;return e?.structuralSharing??t.options.defaultStructuralSharing?n.current=v(n.current,i):i}}function Pe(e){let t=Ce(),n=F.useContext(e.from?Te:we),r=e.from??n,i=t.stores.getMatchStore(r),a=Ne(e,t),o=je(i,e=>e?a(e):Me);if(o!==Me)return o;(e.shouldThrow??!0)&&P()}function Fe(e){return Pe({from:e.from,strict:e.strict,structuralSharing:e.structuralSharing,select:t=>e.select?e.select(t.loaderData):t.loaderData})}function Ie(e){let{select:t,...n}=e;return Pe({...n,select:e=>t?t(e.loaderDeps):e.loaderDeps})}function Le(e){return Pe({from:e.from,shouldThrow:e.shouldThrow,structuralSharing:e.structuralSharing,strict:e.strict,select:t=>{let n=e.strict===!1?t.params:t._strictParams;return e.select?e.select(n):n}})}function Re(e){return Pe({from:e.from,strict:e.strict,shouldThrow:e.shouldThrow,structuralSharing:e.structuralSharing,select:t=>e.select?e.select(t.search):t.search})}function ze(e){let t=Ce();return F.useCallback(n=>t.navigate({...n,from:n.from??e?.from}),[e?.from,t])}function Be(e){return Pe({...e,select:t=>e.select?e.select(t.context):t.context})}function Ve(...e){let t=F.useRef(e),n=t.current;return e.forEach((e,t)=>{b(n[t],e,!1,!0)||(n[t]=e)}),t.current}function He(e,t){e.preloadRoute(t).catch(e=>{console.warn(e),console.warn(fe)})}var Ue={compare:(e,t)=>e[0]===t[0]&&e[1]===t[1]};function We(e,t){let n=typeof e==`string`&&re(e);if(n)return t.has(n)?e:null}function Ge(e,t,n,r,i){let a=A(e.pathname,r),o=A(t.pathname,r);return(n?.exact?a!==o:!(a.startsWith(o)&&(a.length===o.length||a[o.length]===`/`)))||(n?.includeSearch??!0)&&!b(e.search,t.search,!n?.exact,n?.explicitUndefined)?!1:!n?.includeHash||i&&e.hash===t.hash}function Ke(e,t,n){let r=Ce(),i=F.useRef(null),a=F.useCallback(e=>{if(i.current=e,typeof t==`function`)return t(e);t&&(t.current=e)},[t]),{activeOptions:o,to:s,preload:c,preloadDelay:l,hashScrollIntoView:u,replace:d,startTransition:f,resetScroll:p,viewTransition:m,ignoreBlocker:h,disabled:g,target:_,onClick:v,onBlur:y,onFocus:b,onMouseEnter:ee,onMouseLeave:te,onTouchStart:ne}=e,x=be(!!o?.includeHash),[S,ie,C]=Ve(e.search,e.params,o),[w,ae]=F.useMemo(()=>[e,{...e}],[r,e.from,e._fromLocation,e.hash,e.to,S,ie,e.state,e.mask,e.unsafeRelative]),oe=F.useMemo(()=>{let e=We(s,r.protocolAllowlist);if(e!==void 0){let t=[e??void 0];return()=>t}let t,n;return e=>{w._fromLocation||(ae._fromLocation=e);let i=r.buildLocation(ae),a=tt(i,r,g);return(!t||t[0]!==a)&&(t=[a,!(g||a&&!re(a))&&void 0],n=[a,!0]),t[1]!==void 0&&Ge(e,i,C,r.basepath,x)?n:t}},[C,g,x,w,ae,r,s]),[T,E]=je(r.stores.location,oe,Ue),se=E===void 0&&T,D=g||T===void 0,O=F.useRef(!1),k=e.reloadDocument||se||D?!1:c??r.options.defaultPreload,ce=l??r.options.defaultPreloadDelay??0,A=F.useCallback(e=>{let t=e?.isIntersecting;if(!(t??k===`intent`)){t===!1&&$e(i);return}if(!ce){He(r,w);return}Qe.has(i)||Qe.set(i,setTimeout(()=>{Qe.delete(i),He(r,w)},ce))},[r,w,i,k,ce]);F.useEffect(()=>{if(!k)return;k===`render`&&!O.current&&(O.current=!0,He(r,w));let e=!0,t;return k===`viewport`&&i.current&&typeof IntersectionObserver==`function`&&(t=new IntersectionObserver(t=>{e&&A(t.pop())},{rootMargin:`100px`}),t.observe(i.current)),()=>{e=!1,t?.disconnect(),$e(i)}},[r,w,k,A,i]);let j=Xe(e,n);if(j.ref=t?a:i,se)return j.href=se,j;let M=e=>{let t=_??e.currentTarget.getAttribute(`target`);!D&&!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&(!t||t===`_self`)&&e.button===0&&(e.preventDefault(),r.navigate({...w,replace:d,resetScroll:p,hashScrollIntoView:u,startTransition:f,viewTransition:m,ignoreBlocker:h}))},N=()=>{k===`intent`&&He(r,w)},le=()=>{k===`intent`&&$e(i)};return j.onClick=et(v,M),j.onBlur=et(y,le),j.onFocus=et(b,A),j.onMouseEnter=et(ee,A),j.onMouseLeave=et(te,le),j.onTouchStart=et(ne,N),Ze(j,e,E,T,D,n)}var qe={},Je={className:`active`},Ye=new Set([`to`,`params`,`search`,`hash`,`state`,`mask`,`from`,`unsafeRelative`,`_fromLocation`,`reloadDocument`,`preload`,`preloadDelay`,`preloadIntentProximity`,`hashScrollIntoView`,`replace`,`startTransition`,`resetScroll`,`viewTransition`,`ignoreBlocker`,`activeProps`,`inactiveProps`,`activeOptions`,`_asChild`]);function Xe(e,t){let n={};for(let r in e)Ye.has(r)||r===`type`&&t!==void 0||r===`disabled`&&t===`a`||(n[r]=e[r]);return n}function Ze(e,t,n,r,i,a){let{activeProps:o,inactiveProps:s,className:c,style:l,target:u}=t,d=p(n?o:s,{})??(n?Je:qe);Object.assign(e,d),e.href=r,a!==`a`&&(e.disabled=i),e.target=u;let f=d.style;(l||f)&&(e.style=l&&f?{...l,...f}:l||f);let m=d.className;return(c||m)&&(e.className=c?m?`${c} ${m}`:c:m),i&&(e.role=`link`,e[`aria-disabled`]=!0),n&&(e[`data-status`]=`active`,e[`aria-current`]=`page`),e}var Qe=new WeakMap,$e=e=>{clearTimeout(Qe.get(e)),Qe.delete(e)},et=(e,t)=>e?n=>n.defaultPrevented||(e(n),n.defaultPrevented||t(n)):t;function tt(e,t,n){if(n)return;let r=e.maskedLocation??e,i=r.external?r.publicHref:t.history.createHref(r.publicHref)||`/`;if(!((r.external||i!==r.publicHref)&&C(i,t.protocolAllowlist)))return i}var L=F.memo(F.forwardRef((e,t)=>{let n=e._asChild||`a`,r=Ke(e,t,n),i=typeof e.children==`function`?e.children({isActive:r[`data-status`]===`active`}):e.children;return F.createElement(n,r,i)}),nt);function nt(e,t){let n=0;for(let r in t)if(n++,e[r]!==t[r]&&(!Ye.has(r)||!b(e[r],t[r],!1,!0)))return!1;for(let t in e)n--;return n===0}var rt=class extends pe{constructor(e){super(e),this.useMatch=e=>Pe({...e,from:this.id}),this.useRouteContext=e=>Be({...e,from:this.id}),this.useSearch=e=>Re({...e,from:this.id}),this.useParams=e=>Le({...e,from:this.id}),this.useLoaderDeps=e=>Ie({...e,from:this.id}),this.useLoaderData=e=>Fe({...e,from:this.id}),this.useNavigate=()=>ze({from:this.fullPath}),this.Link=F.forwardRef((e,t)=>(0,I.jsx)(L,{ref:t,from:this.fullPath,...e}))}};function it(e){return new rt(e)}var at=class extends me{constructor(e){super(e),this.useMatch=e=>Pe({...e,from:this.id}),this.useRouteContext=e=>Be({...e,from:this.id}),this.useSearch=e=>Re({...e,from:this.id}),this.useParams=e=>Le({...e,from:this.id}),this.useLoaderDeps=e=>Ie({...e,from:this.id}),this.useLoaderData=e=>Fe({...e,from:this.id}),this.useNavigate=()=>ze({from:this.fullPath}),this.Link=F.forwardRef((e,t)=>(0,I.jsx)(L,{ref:t,from:this.fullPath,...e}))}};function ot(e){return new at(e)}function st(e){return e=>{let t=it(e);return t.isRoot=!1,t}}function ct(e,t){let n,r,i,a=()=>(n||=(i=void 0,e().then(e=>{n=void 0,o.preload=void 0,r=e[t??`default`]}).catch(e=>{n=void 0,i=e})),n),o=function(e){if(i){if(ee(i)&&typeof sessionStorage<`u`){let e=`tanstack_router_reload:${i.message}`;if(!sessionStorage.getItem(e))throw sessionStorage.setItem(e,`1`),window.location.reload(),new Promise(()=>{})}throw i}if(!r)if(he)he(a());else throw a();return F.createElement(r,e)};return o.preload=a,o}function lt(e){let t=Ce({warn:e?.router===void 0}),n=e?.router||t;return je(n.stores.__store,Ne(e,n))}var ut=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),dt=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),ft=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),pt=e=>{let t=ft(e);return t.charAt(0).toUpperCase()+t.slice(1)},mt={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},ht=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},gt=(0,F.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,F.createElement)(`svg`,{ref:c,...mt,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:ut(`lucide`,i),...!a&&!ht(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,F.createElement)(e,t)),...Array.isArray(a)?a:[a]])),R=(e,t)=>{let n=(0,F.forwardRef)(({className:n,...r},i)=>(0,F.createElement)(gt,{ref:i,iconNode:t,className:ut(`lucide-${dt(pt(e))}`,`lucide-${e}`,n),...r}));return n.displayName=pt(e),n},_t=R(`arrow-up-right`,[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]),vt=R(`chevron-down`,[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]),yt=R(`instagram`,[[`rect`,{width:`20`,height:`20`,x:`2`,y:`2`,rx:`5`,ry:`5`,key:`2e1cvw`}],[`path`,{d:`M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`,key:`9exkf1`}],[`line`,{x1:`17.5`,x2:`17.51`,y1:`6.5`,y2:`6.5`,key:`r4j83e`}]]),bt=R(`linkedin`,[[`path`,{d:`M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z`,key:`c2jq9f`}],[`rect`,{width:`4`,height:`12`,x:`2`,y:`9`,key:`mk3on5`}],[`circle`,{cx:`4`,cy:`4`,r:`2`,key:`bt5ra8`}]]),xt=R(`loader-circle`,[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]]),St=R(`menu`,[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]),Ct=R(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),wt=R(`youtube`,[[`path`,{d:`M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17`,key:`1q2vi4`}],[`path`,{d:`m10 15 5-3-5-3z`,key:`1jp15x`}]]),Tt=`---
id: "b8bcb502-de7f-44da-80b6-8728925b8ea2"
title: "Right price on the spreadsheet, wrong margin in the result: the new challenge of pricing in e-commerce"
slug: "ai-pricing-ecommerce-margem-giro-conversao"
language: "en"
type: "i6 Blog"
date: "2026-07-16"
updated_at: "2026-11-24"
excerpt: "Understand how AI Pricing helps e-commerces transform pricing into a dynamic decision, connecting margin, turnover, conversion, inventory, and governance."
cover_image: "/insights-assets/6e041d198a90ae07.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Marketing Manager, infinity6"
writer_image_key: "/insights-assets/79fb8e201bda4d2a.webp"
share_image: "/insights-assets/share-07fb51a1a38142b3.jpg"
meta_title: "AI Pricing no E-commerce: Como Corrigir Margens e Vendas"
meta_description: "Descubra como o AI Pricing transforma a precificação do seu e-commerce em uma estratégia dinâmica que conecta margem, conversão, estoque e governança."
direct_answer: "O AI Pricing utiliza inteligência artificial para analisar a elasticidade de demanda, estoque e comportamento do consumidor em tempo real. Isso permite que e-commerces ajustem preços de forma precisa por produto e canal, otimizando margens, aumentando conversões e acelerando o giro de estoque."
keywords: ["ai pricing", "precificação", "e-commerce", "inteligência artificial", "margem de lucro", "elasticidade", "gestão de estoque"]
theme: "preco-elasticidade"
theme_label: "Price & Elasticity"
read_time: 2
featured: false
gated: false
is_default: false
cta_form: false
format: html
---
<p>Imagine two sneakers from the same collection. One sells well at full price. The other accumulates boxes in inventory as the season comes to an end. A 10% discount across the entire line might even increase sales. But how much of that growth came from pairs that would have sold at the original price anyway?</p>
<h2>How pricing is defined today</h2>
<p>In many e-commerce operations, the team reviews the price list periodically. They consult sales history, check the minimum margin, and compare competitor prices.</p>
<p>Between one review and the next, however, a campaign can double visits to a product, a competitor can end a promotion, and demand can shift. The category average masks these differences just when the team needs to decide where to take action.</p>
<h2>What changes with AI Pricing</h2>
<blockquote>
<p>AI Pricing uses artificial intelligence to estimate how the demand for each product tends to respond to a price change.</p>
</blockquote>
<p>Before approving a promotion, the team can ask a more precise question, such as: <strong>How many more pairs do we need to sell for this discount to compensate for the margin we are giving up on each sale?</strong></p>
<p>For the sneaker that is already selling well, the recommendation might be to maintain the price. For the model with high stock, it might be to anticipate a smaller reduction while there is still demand.</p>
<h2>Three ways to apply AI Pricing in e-commerce</h2>
<p>infinity6's proprietary AI crosses inventory, demand, and price sensitivity to recommend adjustments by product and channel, within the e-commerce business rules. The solution guides three decisions that are part of the pricing routine.</p>
<ul>
<li><strong>Price-to-Margin:</strong> Where is there room to improve the margin? It identifies products whose demand is not very sensitive to price variations. This way, the team can reduce an unnecessary discount or evaluate a price increase considering the expected effect on sales.</li>
<li><strong>Price-to-Conversion:</strong> When can an incentive decide the purchase? It considers purchase intent and price sensitivity to recommend in which situations a discount can increase the chance of conversion and what incentive makes sense to offer. infinity6.ai</li>
<li><strong>Price-to-Turnover:</strong> When to lower the price to accelerate turnover? It crosses available stock with predicted demand and the remaining time of the collection to guide the timing and magnitude of the reduction. Acting earlier can free up capital and avoid a more aggressive liquidation at the end of the season.</li>
</ul>
<h2>Is your e-commerce ready to use AI Pricing?</h2>
<p>Start with a question: <strong>when a product's price changed, can your team recover the previous price, the available stock, and how many units were sold before and after the adjustment?</strong> If this data can be gathered by product and channel, and the team knows the minimum margin of each item, your company already has a good base for a first test.</p>
<p>Choose a category and define what needs to improve: preserve margin, convert more visits into purchases, or accelerate turnover. With this priority clear, it is easier to evaluate whether the price recommendation brought the expected result.</p>
<p><strong>Talk to infinity6 to identify where to start in your catalog.</strong></p>
`,Et=`---
id: "5a988bc6-b57c-4fa1-9cee-33366a198d82"
title: "Precio correcto en la hoja de cálculo, margen erróneo en el resultado: el nuevo desafío del pricing en el e-commerce"
slug: "ai-pricing-ecommerce-margem-giro-conversao"
language: "es"
type: "i6 Blog"
date: "2026-07-16"
updated_at: "2026-11-24"
excerpt: "Entienda cómo AI Pricing ayuda a los e-commerces a transformar el precio en una decisión dinámica, conectando margen, rotación, conversión, inventario y gobernanza."
cover_image: "/insights-assets/5c60ef09d258531d.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Marketing Manager, infinity6"
writer_image_key: "/insights-assets/79fb8e201bda4d2a.webp"
share_image: "/insights-assets/share-57427fdf81583705.jpg"
meta_title: "AI Pricing no E-commerce: Como Corrigir Margens e Vendas"
meta_description: "Descubra como o AI Pricing transforma a precificação do seu e-commerce em uma estratégia dinâmica que conecta margem, conversão, estoque e governança."
direct_answer: "O AI Pricing utiliza inteligência artificial para analisar a elasticidade de demanda, estoque e comportamento do consumidor em tempo real. Isso permite que e-commerces ajustem preços de forma precisa por produto e canal, otimizando margens, aumentando conversões e acelerando o giro de estoque."
keywords: ["ai pricing", "precificação", "e-commerce", "inteligência artificial", "margem de lucro", "elasticidade", "gestão de estoque"]
theme: "preco-elasticidade"
theme_label: "Price & Elasticity"
read_time: 2
featured: false
gated: false
is_default: false
cta_form: false
format: html
---
<p>Imagina dos pares de zapatillas de la misma colección. Uno se vende bien a precio completo. El otro acumula cajas en el almacén mientras la temporada llega a su fin. Un descuento del 10% en toda la línea puede incluso aumentar las ventas. Pero, ¿cuánto de ese crecimiento provino de pares que ya se habrían vendido al precio original?</p>
<h2>Cómo se define el precio hoy</h2>
<p>En muchos e-commerce, el equipo revisa la tabla periódicamente. Consulta el historial de ventas, verifica el margen mínimo y compara los precios de la competencia.</p>
<p>Entre una revisión y otra, sin embargo, una campaña puede duplicar las visitas a un producto, un competidor puede terminar una promoción y la demanda puede cambiar. El promedio de la categoría esconde estas diferencias justamente cuando el equipo necesita decidir dónde actuar.</p>
<h2>Qué cambia con AI Pricing</h2>
<blockquote>
<p>AI Pricing utiliza inteligencia artificial para estimar cómo tiende a responder la demanda de cada producto ante un cambio de precio.</p>
</blockquote>
<p>Antes de aprobar una promoción, el equipo puede hacer una pregunta más precisa, como por ejemplo: <strong>¿Cuántos pares más necesitamos vender para que este descuento compense el margen al que renunciamos en cada venta?</strong></p>
<p>Para la zapatilla que ya tiene buena salida, la recomendación puede ser mantener el precio. Para el modelo con stock alto, puede ser anticipar una reducción menor mientras todavía hay demanda.</p>
<h2>Tres formas de aplicar AI Pricing en el e-commerce</h2>
<p>La IA propietaria de infinity6 cruza el stock, la demanda y la sensibilidad al precio para recomendar ajustes por producto y canal, dentro de las reglas comerciales del e-commerce. La solución orienta tres decisiones que forman parte de la rutina de quien fija los precios.</p>
<ul>
<li><strong>Price-to-Margin:</strong> ¿Dónde hay espacio para mejorar el margen? Identifica productos cuya demanda es poco sensible a las variaciones de precio. Así, el equipo puede reducir un descuento innecesario o evaluar un reajuste considerando el efecto esperado sobre las ventas.</li>
<li><strong>Price-to-Conversion:</strong> ¿Cuándo un incentivo puede decidir la compra? Considera la intención de compra y la sensibilidad al precio para recomendar en qué situaciones un descuento puede aumentar la probabilidad de conversión y qué incentivo tiene sentido ofrecer. infinity6.ai</li>
<li><strong>Price-to-Turnover:</strong> ¿Cuándo bajar el precio para acelerar la rotación? Cruza el stock disponible con la demanda prevista y el tiempo restante de la colección para orientar el momento y la magnitud de la reducción. Actuar antes puede liberar capital y evitar una liquidación más agresiva al final de la temporada.</li>
</ul>
<h2>¿Tu e-commerce está listo para usar AI Pricing?</h2>
<p>Comienza con una pregunta: <strong>cuando el precio de un producto cambió, ¿tu equipo puede recuperar el precio anterior, el stock disponible y cuántas unidades vendió antes y después del ajuste?</strong> Si estos datos pueden reunirse por producto y canal, y el equipo conoce el margen mínimo de cada artículo, tu empresa ya tiene una buena base para una primera prueba.</p>
<p>Elige una categoría y define qué necesita mejorar: preservar el margen, convertir más visitas en compras o acelerar la rotación. Con esa prioridad clara, es más fácil evaluar si la recomendación de precio trajo el resultado esperado.</p>
<p><strong>Habla con infinity6 para identificar por dónde empezar en tu catálogo.</strong></p>
`,Dt=`---
id: "9b2bd3a9-6259-4c57-bb0e-37aafb0ef0df"
title: "Preço certo na planilha, margem errada no resultado: o novo desafio do pricing no e-commerce"
slug: "ai-pricing-ecommerce-margem-giro-conversao"
language: "pt"
type: "i6 Blog"
date: "2026-07-16"
updated_at: "2026-11-24"
excerpt: "Entenda como AI Pricing ajuda e-commerces a transformar preço em uma decisão dinâmica, conectando margem, giro, conversão, estoque e governança."
cover_image: "/insights-assets/ab2a19327211f2ea.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Gerente de Marketing Sr., infinity6"
writer_image_key: "/insights-assets/79fb8e201bda4d2a.webp"
share_image: "/insights-assets/share-e67f07c7b6348a57.jpg"
meta_title: "AI Pricing no E-commerce: Como Corrigir Margens e Vendas"
meta_description: "Descubra como o AI Pricing transforma a precificação do seu e-commerce em uma estratégia dinâmica que conecta margem, conversão, estoque e governança."
direct_answer: "O AI Pricing utiliza inteligência artificial para analisar a elasticidade de demanda, estoque e comportamento do consumidor em tempo real. Isso permite que e-commerces ajustem preços de forma precisa por produto e canal, otimizando margens, aumentando conversões e acelerando o giro de estoque."
keywords: ["ai pricing", "precificação", "e-commerce", "inteligência artificial", "margem de lucro", "elasticidade", "gestão de estoque"]
theme: "preco-elasticidade"
theme_label: "Preço e elasticidade"
read_time: 2
featured: false
gated: false
is_default: false
cta_form: false
format: html
---
<p>Imagine dois tênis da mesma coleção. Um vende bem a preço cheio. O outro acumula caixas no estoque enquanto a estação chega ao fim. Um desconto de 10% em toda a linha pode até aumentar as vendas. Mas quanto desse crescimento veio de pares que já sairiam pelo preço original?</p>
<h2>Como o preço é definido hoje</h2>
<p>Em muitos e-commerces, a equipe revisa a tabela periodicamente. Consulta o histórico de vendas, verifica a margem mínima e compara os preços da concorrência. </p>
<p>Entre uma revisão e outra, porém, uma campanha pode dobrar as visitas a um produto, um concorrente pode encerrar uma promoção e a procura pode mudar. A média da categoria esconde essas diferenças justamente quando a equipe precisa decidir onde agir.</p>
<h2>O que muda com AI Pricing</h2>
<blockquote>
<p>AI Pricing usa inteligência artificial para estimar como a demanda de cada produto tende a responder a uma mudança de preço.</p>
</blockquote>
<p>Antes de aprovar uma promoção, a equipe pode fazer uma pergunta mais precisa, como por exemplo: <strong>Quantos pares a mais precisamos vender para que esse desconto compense a margem que abrimos mão em cada venda?</strong></p>
<p>Para o tênis que já tem boa saída, a recomendação pode ser manter o preço. Para o modelo com estoque alto, pode ser antecipar uma redução menor enquanto ainda há procura.</p>
<h2>Três formas de aplicar AI Pricing no e-commerce</h2>
<p>A IA proprietária da infinity6 cruza estoque, demanda e sensibilidade a preço para recomendar ajustes por produto e canal, dentro das regras comerciais do e-commerce. A solução orienta três decisões que fazem parte da rotina de quem precifica.</p>
<ul>
<li><strong>Price-to-Margin:</strong> Onde há espaço para melhorar a margem? Identifica produtos cuja demanda é pouco sensível a variações de preço. Assim, a equipe pode reduzir um desconto desnecessário ou avaliar um reajuste considerando o efeito esperado sobre as vendas.</li>
<li><strong>Price-to-Conversion:</strong> Quando um incentivo pode decidir a compra? Considera a intenção de compra e a sensibilidade ao preço para recomendar em quais situações um desconto pode aumentar a chance de conversão e qual incentivo faz sentido oferecer. infinity6.ai</li>
<li><strong>Price-to-Turnover:</strong> Quando baixar o preço para acelerar o giro? Cruza o estoque disponível com a demanda prevista e o tempo restante da coleção para orientar o momento e o tamanho da redução. Agir mais cedo pode liberar capital e evitar uma liquidação mais agressiva no fim da temporada.</li>
</ul>
<h2>Seu e-commerce está pronto para usar AI Pricing?</h2>
<p>Comece com uma pergunta: <strong>quando o preço de um produto mudou, sua equipe consegue recuperar o preço anterior, o estoque disponível e quantas unidades vendeu antes e depois do ajuste?</strong> Se esses dados podem ser reunidos por produto e canal, e a equipe conhece a margem mínima de cada item, sua empresa já tem uma boa base para um primeiro teste.</p>
<p>Escolha uma categoria e defina o que precisa melhorar: preservar margem, converter mais visitas em compras ou acelerar o giro. Com essa prioridade clara, fica mais fácil avaliar se a recomendação de preço trouxe o resultado esperado.</p>
<p><strong>Converse com a infinity6 para identificar por onde começar no seu catálogo.</strong></p>
`,Ot=`---
id: "696b5c51-4586-42be-b5fe-175b63b5d6a4"
title: "Your anonymous visitor has already said what they want. Your storefront hasn't heard it yet."
slug: "blog-seu-visitante-anonimo-disse-o-que-quer"
language: "en"
type: "i6 Blog"
date: "2026-11-17"
updated_at: "2026-11-24"
cover_image: "/insights-assets/8a79ad2b63bbfb18.jpg"
writer_name: "Leonardo Chaves"
writer_role: "CEO and Founder, infinity6"
writer_image_key: "/insights-assets/36872e68bd1b85de.webp"
cta_form_title: "Teste o i6 Decision Suite Relevance grátis por 30 dias"
cta_form_subtitle: "Meça, contra um grupo de controle, quanto da sua próxima sessão vira pedido"
cta_form_text: "Meça, contra um grupo de controle, quanto da sua próxima sessão vira pedido"
related_product: "relevance"
share_image: "/insights-assets/share-ba71d5048670e552.jpg"
meta_title: "Como converter visitantes anônimos no seu e-commerce"
meta_description: "Descubra como converter visitantes anônimos em compradores reais através da personalização de vitrines baseada na intenção de navegação em tempo real."
direct_answer: "Para converter visitantes anônimos, é preciso ler a intenção de compra através dos sinais da sessão atual em vez de depender de logins. O uso de IA para ajustar vitrines em tempo real permite oferecer a experiência certa para cada usuário, aumentando a conversão sem depender de novos investimentos em mídia."
theme: "recomendacao"
theme_label: "Recommendation"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p><strong>In summary</strong></p>
<ul>
<li>Most e-commerce traffic is unidentified and receives the same storefront as everyone else.</li>
<li>Buying more media or issuing coupons increases waste: the problem lies in not reading the intent that the session already shows.</li>
<li>Deciding what to show based on session signals, and measuring against a control group, converts the traffic you have already paid for.</li>
</ul>
<h2>The storefront is the same for those who are browsing and those ready to buy</h2>
<p>In Brazilian e-commerce, 98 out of every 100 visits end without an order: the average conversion rate is 1.65%, compared to the global average of 2.9% (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm, via E-Commerce Brasil</a>). When this number drops, the usual reaction is to buy more media or release a coupon.</p>
<p>The problem is rarely a lack of people. It is that the store shows the same storefront to those who are browsing, those who are comparing prices, and those who have already decided. The visitor signals their intent with every click, and the store does not listen.</p>
<h2>Where it happens: in the anonymous session, which is the majority of traffic</h2>
<p>Retailers know, on average, only 15% to 27% of those who visit the store (<a href="https://links.infinity6.ai/functions/v1/r/b3c01177-7280-4062-92d0-a2353ce0c16c" target="_blank" rel="noopener noreferrer">Bluecore, 2024</a>). The rest browse without logging in, and much of the personalization only begins afterward.</p>
<p>In Brazil, 63% of sessions come from mobile, which converts at 1.2% compared to 2.8% on desktop (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm</a>). It is the shortest, most anonymous session, with less screen space to get the storefront wrong.</p>
<p>The pain falls on those responsible for the site's revenue: e-commerce, CRM, and performance teams, who pay for the traffic and see the funnel leak.</p>
<h2>Impact: you pay more and more for the same visitor</h2>
<ul>
<li><strong>More expensive acquisition.</strong> The cost of acquisition has risen by up to 60% in five years, and the average loss per new customer went from US$ 9 to US$ 29 (<a href="https://links.infinity6.ai/functions/v1/r/bbf6fef9-395a-4ebf-8ead-3924808317f5" target="_blank" rel="noopener noreferrer">SimplicityDX, 2022</a>). Every visit that leaves without buying is media thrown away.</li>
<li><strong>Cart that doesn't close.</strong> In Brazil, 82% of carts are abandoned, compared to about 70% worldwide (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm</a>; <a href="https://links.infinity6.ai/functions/v1/r/3ec0bc20-34d4-4fa7-9e5b-f82e19dc1545" target="_blank" rel="noopener noreferrer">Baymard</a>).</li>
<li><strong>Frustrated customer.</strong> 71% of consumers expect personalized interactions and 76% get frustrated when they don't receive them (<a href="https://links.infinity6.ai/functions/v1/r/d95768a7-c1ad-41a6-a946-96b699d1ecf8" target="_blank" rel="noopener noreferrer">McKinsey</a>).</li>
</ul>
<h2>Why the usual answers don't solve it</h2>
<ul>
<li><strong>More media</strong> brings more people to the same storefront. If the store doesn't convert those who arrive, new traffic only increases waste.</li>
<li><strong>Coupon for every abandoned cart</strong> treats every abandonment as price-sensitive. However, 42% of buyers who abandon their carts were just browsing (Baymard). For them, a discount doesn't solve it. For those who would have bought anyway, it only eats into margins.</li>
<li><strong>Segmentation by profile</strong> assumes that similar people want the same thing, at the same time. And it depends on login, which the majority do not do.</li>
<li><strong>Behavioral reporting</strong> explains yesterday's session. Today's is already over.</li>
</ul>
<h2>The right decision: read the intent in the session and act on it</h2>
<p>An anonymous session is not an absence of data. Search, category visited, products compared, origin, and return to the site already say what the person is trying to solve. The right decision uses these signals to choose, at each interaction, what to show, in what order, and with what argument. And it measures the result against a group that does not receive the decision.</p>
<p>How the i6 Decision Suite Relevance applies it: <strong>i6 Decision Suite</strong> <a href="https://links.infinity6.ai/functions/v1/r/a2ddfc11-bf95-492c-a610-e6d7c2f63f74" target="_blank" rel="noopener noreferrer"><strong>Relevance</strong></a> works as a layer over the site, the app, and the tools the store already uses, without changing the platform:</p>
<ul>
<li><strong>What comes in:</strong> the catalog, validated field by field before becoming a recommendation, and navigation events. It does not require history.</li>
<li><strong>What comes out:</strong> the decision for each storefront, delivered via API in milliseconds, even for those who have never logged in.</li>
<li><strong>How it learns:</strong> the model is proprietary, pre-trained with billions of signals, and calibrated to the store's catalog. Each result is fed back into it.</li>
<li><strong>How it is measured:</strong> revenue, orders, and ticket influenced, catalog coverage, and funnel, always compared to the control group.</li>
</ul>
<h2>The cost of waiting</h2>
<p>With the same traffic of 1 million sessions per month, taking the conversion from 1.65% to 1.82% (+0.17 p.p.) yields R$ 495,000 more per month, a gain that would require 100,000 extra sessions bought in media. And this is a conservative goal: in <strong>i6 Decision Suite Relevance</strong> storefronts, the conversion gain measured against the control group is usually well above that.</p>
<figure class="article-figure"><img src="/insights-assets/8e46714e629083d5.png" alt="Sell more with Relevance" title="Opportunity for gain using i6 Decision Suite Relevance storefronts" loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>Opportunity for gain using i6 Decision Suite Relevance storefronts</span></figcaption></figure>
<p><strong>Test i6 Decision Suite Relevance for free for 30 days</strong> and measure, against a control group, how much of your next session becomes an order.</p>
<p>Start here or schedule a demo.</p>
`,kt=`---
id: "fc2d66ed-79f9-4970-81ad-68fe21fd503a"
title: "Su visitante anónimo ya dijo lo que quiere. Su escaparate todavía no lo ha escuchado."
slug: "blog-seu-visitante-anonimo-disse-o-que-quer"
language: "es"
type: "i6 Blog"
date: "2026-11-17"
updated_at: "2026-11-24"
cover_image: "/insights-assets/807945eb329b2d16.jpg"
writer_name: "Leonardo Chaves"
writer_role: "CEO y Founder, infinity6"
writer_image_key: "/insights-assets/36872e68bd1b85de.webp"
cta_form_title: "Teste o i6 Decision Suite Relevance grátis por 30 dias"
cta_form_subtitle: "Meça, contra um grupo de controle, quanto da sua próxima sessão vira pedido"
cta_form_text: "Meça, contra um grupo de controle, quanto da sua próxima sessão vira pedido"
related_product: "relevance"
share_image: "/insights-assets/share-cd1288e9423caa43.jpg"
meta_title: "Como converter visitantes anônimos no seu e-commerce"
meta_description: "Descubra como converter visitantes anônimos em compradores reais através da personalização de vitrines baseada na intenção de navegação em tempo real."
direct_answer: "Para converter visitantes anônimos, é preciso ler a intenção de compra através dos sinais da sessão atual em vez de depender de logins. O uso de IA para ajustar vitrines em tempo real permite oferecer a experiência certa para cada usuário, aumentando a conversão sem depender de novos investimentos em mídia."
theme: "recomendacao"
theme_label: "Recommendation"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p><strong>En resumen</strong></p>
<ul>
<li>La mayor parte del tráfico de un e-commerce no se identifica y recibe el mismo escaparate que todo el mundo.</li>
<li>Comprar más medios o liberar cupones amplía el desperdicio: el problema está en no leer la intención que la sesión ya muestra.</li>
<li>Decidir qué mostrar a partir de las señales de la sesión, y medirlo frente a un grupo de control, convierte el tráfico que ya pagaste.</li>
</ul>
<h2>El escaparate es el mismo para quien investiga y para quien está listo para comprar</h2>
<p>En el e-commerce brasileño, 98 de cada 100 visitas terminan sin pedido: la conversión media es del 1,65%, frente al 2,9% de la media global (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm, vía E-Commerce Brasil</a>). Cuando este número cae, la reacción suele ser comprar más medios o liberar un cupón.</p>
<p>El problema rara vez es la falta de gente. Es que la tienda muestra el mismo escaparate a quien está investigando, a quien compara precios y a quien ya decidió. El visitante señala la intención en cada clic, y la tienda no escucha.</p>
<h2>Dónde sucede: en la sesión anónima, que es la mayor parte del tráfico</h2>
<p>Los minoristas conocen, en promedio, solo del 15% al 27% de quienes visitan la tienda (<a href="https://links.infinity6.ai/functions/v1/r/b3c01177-7280-4062-92d0-a2353ce0c16c" target="_blank" rel="noopener noreferrer">Bluecore, 2024</a>). El resto navega sin iniciar sesión, y buena parte de la personalización solo comienza después de hacerlo.</p>
<p>En Brasil, el 63% de las sesiones provienen del celular, que convierte un 1,2% frente al 2,8% en escritorio (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm</a>). Es la sesión más corta, más anónima y con menos espacio en la pantalla para equivocarse con el escaparate.</p>
<p>El dolor recae en quien responde por los ingresos del sitio: e-commerce, CRM y rendimiento, que pagan por el tráfico y ven cómo el embudo se filtra.</p>
<h2>Impacto: pagas cada vez más por el mismo visitante</h2>
<ul>
<li><strong>Adquisición más cara.</strong> El costo de adquisición subió hasta un 60% en cinco años, y la pérdida media por nuevo cliente pasó de 9 USD a 29 USD (<a href="https://links.infinity6.ai/functions/v1/r/bbf6fef9-395a-4ebf-8ead-3924808317f5" target="_blank" rel="noopener noreferrer">SimplicityDX, 2022</a>). Cada visita que sale sin comprar es dinero en medios tirado a la basura.</li>
<li><strong>Carrito que no cierra.</strong> En Brasil, el 82% de los carritos son abandonados, frente a cerca del 70% en el mundo (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm</a>; <a href="https://links.infinity6.ai/functions/v1/r/3ec0bc20-34d4-4fa7-9e5b-f82e19dc1545" target="_blank" rel="noopener noreferrer">Baymard</a>).</li>
<li><strong>Cliente frustrado.</strong> El 71% de los consumidores espera interacciones personalizadas y el 76% se frustra cuando no las recibe (<a href="https://links.infinity6.ai/functions/v1/r/d95768a7-c1ad-41a6-a946-96b699d1ecf8" target="_blank" rel="noopener noreferrer">McKinsey</a>).</li>
</ul>
<h2>Por qué las respuestas de siempre no resuelven</h2>
<ul>
<li><strong>Más medios</strong> atraen a más gente al mismo escaparate. Si la tienda no convierte a quien ya llega, el nuevo tráfico solo aumenta el desperdicio.</li>
<li><strong>Cupón para todo carrito abandonado</strong> trata todo abandono como sensible al precio. Pero el 42% de los compradores que abandonan el carrito solo estaban investigando (Baymard). Para ellos, el descuento no resuelve. Para quien compraría de todos modos, solo reduce el margen.</li>
<li><strong>Segmentación por perfil</strong> supone que personas parecidas quieren lo mismo, en el mismo momento. Y depende del inicio de sesión, que la mayoría no hace.</li>
<li><strong>Informe de comportamiento</strong> explica la sesión de ayer. La de hoy ya terminó.</li>
</ul>
<h2>La decisión correcta: leer la intención en la sesión y actuar sobre ella</h2>
<p>La sesión anónima no es ausencia de datos. La búsqueda, la categoría visitada, los productos comparados, el origen y el retorno al sitio ya dicen lo que la persona está intentando resolver. La decisión correcta utiliza estas señales para elegir, en cada interacción, qué mostrar, en qué orden y con qué argumento. Y mide el resultado frente a un grupo que no recibe la decisión.</p>
<p>Cómo aplica el i6 Decision Suite Relevance. <strong>i6 Decision Suite</strong> <a href="https://links.infinity6.ai/functions/v1/r/a2ddfc11-bf95-492c-a610-e6d7c2f63f74" target="_blank" rel="noopener noreferrer"><strong>Relevance</strong></a> funciona como una capa sobre el sitio, la app y las herramientas que la tienda ya utiliza, sin cambiar de plataforma:</p>
<ul>
<li><strong>Lo que entra:</strong> el catálogo, validado campo a campo antes de convertirse en recomendación, y los eventos de navegación. No requiere historial.</li>
<li><strong>Lo que sale:</strong> la decisión de cada escaparate, entregada por API en milisegundos, incluso para quien nunca inició sesión.</li>
<li><strong>Cómo aprende:</strong> el modelo es propietario, preentrenado con miles de millones de señales y calibrado para el catálogo de la tienda. Cada resultado regresa a él.</li>
<li><strong>Cómo se mide:</strong> ingresos, pedidos y ticket promedio influenciados, cobertura del catálogo y embudo, siempre comparados con el grupo de control.</li>
</ul>
<h2>El costo de esperar</h2>
<p>Con el mismo tráfico de 1 millón de sesiones al mes, llevar la conversión del 1,65% al 1,82% (+0,17 p.p.) genera 495 mil BRL más al mes, una ganancia que exigiría 100 mil sesiones extras compradas en medios. Y es una meta conservadora: en los escaparates de <strong>i6 Decision Suite Relevance</strong>, la ganancia de conversión medida frente al grupo de control suele estar muy por encima de eso.</p>
<figure class="article-figure"><img src="/insights-assets/1746c2f0af051aab.png" alt="Vende más con Relevance" title="Oportunidad de ganancia usando los escaparates de i6 Decision Suite Relevance" loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>Oportunidad de ganancia usando los escaparates de i6 Decision Suite Relevance</span></figcaption></figure>
<p><strong>Prueba i6 Decision Suite Relevance gratis por 30 días</strong> y mide, frente a un grupo de control, cuánta de tu próxima sesión se convierte en pedido.</p>
<p>Empieza aquí o programa una demo.</p>
`,At=`---
id: "dfddb02e-b437-47aa-bd02-e9a2a68d0140"
title: "Seu visitante anônimo já disse o que quer. Sua vitrine ainda não ouviu."
slug: "blog-seu-visitante-anonimo-disse-o-que-quer"
language: "pt"
type: "i6 Blog"
date: "2026-11-17"
updated_at: "2026-11-24"
cover_image: "/insights-assets/d4effb8371423247.jpg"
writer_name: "Leonardo Chaves"
writer_role: "CEO e Fundador, infinity6"
writer_image_key: "/insights-assets/36872e68bd1b85de.webp"
cta_form_title: "Teste o i6 Decision Suite Relevance grátis por 30 dias"
cta_form_subtitle: "Meça, contra um grupo de controle, quanto da sua próxima sessão vira pedido"
cta_form_text: "Meça, contra um grupo de controle, quanto da sua próxima sessão vira pedido"
related_product: "relevance"
share_image: "/insights-assets/share-202e5f537d57286d.jpg"
meta_title: "Como converter visitantes anônimos no seu e-commerce"
meta_description: "Descubra como converter visitantes anônimos em compradores reais através da personalização de vitrines baseada na intenção de navegação em tempo real."
direct_answer: "Para converter visitantes anônimos, é preciso ler a intenção de compra através dos sinais da sessão atual em vez de depender de logins. O uso de IA para ajustar vitrines em tempo real permite oferecer a experiência certa para cada usuário, aumentando a conversão sem depender de novos investimentos em mídia."
theme: "recomendacao"
theme_label: "Recomendação"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p><strong>Em resumo</strong></p>
<ul>
<li>A maior parte do tráfego de um e-commerce não se identifica, e recebe a mesma vitrine que todo mundo.</li>
<li>Comprar mais mídia ou liberar cupom amplia o desperdício: o problema está em não ler a intenção que a sessão já mostra.</li>
<li>Decidir o que mostrar a partir dos sinais da sessão, e medir contra um grupo de controle, converte o tráfego que você já pagou.</li>
</ul>
<h2>A vitrine é a mesma para quem pesquisa e para quem está pronto para comprar</h2>
<p>No e-commerce brasileiro, 98 de cada 100 visitas terminam sem pedido: a conversão média é de 1,65%, contra 2,9% da média global (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm, via E-Commerce Brasil</a>). Quando esse número cai, a reação costuma ser comprar mais mídia ou liberar um cupom.</p>
<p>O problema raramente é falta de gente. É que a loja mostra a mesma vitrine para quem está pesquisando, para quem compara preço e para quem já decidiu. O visitante sinaliza a intenção a cada clique, e a loja não ouve.</p>
<h2>Onde acontece: na sessão anônima, que é a maior parte do tráfego</h2>
<p>Os varejistas conhecem, em média, só 15% a 27% de quem visita a loja (<a href="https://links.infinity6.ai/functions/v1/r/b3c01177-7280-4062-92d0-a2353ce0c16c" target="_blank" rel="noopener noreferrer">Bluecore, 2024</a>). O resto navega sem login, e boa parte da personalização só começa depois dele.</p>
<p>No Brasil, 63% das sessões vêm do celular, que converte 1,2% contra 2,8% no desktop (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm</a>). É a sessão mais curta, mais anônima e com menos espaço na tela para errar a vitrine.</p>
<p>A dor fica com quem responde pela receita do site: e-commerce, CRM e performance, que pagam pelo tráfego e veem o funil vazar.</p>
<h2>Impacto: você paga cada vez mais pelo mesmo visitante</h2>
<ul>
<li><strong>Aquisição mais cara.</strong> O custo de aquisição subiu até 60% em cinco anos, e o prejuízo médio por novo cliente foi de US$ 9 para US$ 29 (<a href="https://links.infinity6.ai/functions/v1/r/bbf6fef9-395a-4ebf-8ead-3924808317f5" target="_blank" rel="noopener noreferrer">SimplicityDX, 2022</a>). Cada visita que sai sem comprar é mídia jogada fora.</li>
<li>**Carrinho que não fecha. **No Brasil, 82% dos carrinhos são abandonados, contra cerca de 70% no mundo (<a href="https://links.infinity6.ai/functions/v1/r/ccf7a8e5-c1dc-4821-b3dd-e4a081c8ea82" target="_blank" rel="noopener noreferrer">Neotrust/ABComm</a>; <a href="https://links.infinity6.ai/functions/v1/r/3ec0bc20-34d4-4fa7-9e5b-f82e19dc1545" target="_blank" rel="noopener noreferrer">Baymard</a>).</li>
<li><strong>Cliente frustrado</strong>. 71% dos consumidores esperam interações personalizadas e 76% se frustram quando não recebem (<a href="https://links.infinity6.ai/functions/v1/r/d95768a7-c1ad-41a6-a946-96b699d1ecf8" target="_blank" rel="noopener noreferrer">McKinsey</a>).</li>
</ul>
<h2>Por que as respostas de sempre não resolvem</h2>
<ul>
<li><strong>Mais mídia</strong> traz mais gente para a mesma vitrine. Se a loja não converte quem já chega, o tráfego novo só aumenta o desperdício.</li>
<li><strong>Cupom para todo carrinho abandonado</strong> trata todo abandono como sensível a preço. Só que 42% dos compradores que abandonam o carrinho estavam apenas pesquisando (Baymard). Para eles, o desconto não resolve. Para quem compraria de qualquer jeito, só tira margem.</li>
<li><strong>Segmentação por perfil</strong> supõe que pessoas parecidas querem a mesma coisa, no mesmo momento. E depende de login, que a maioria não faz.</li>
<li><strong>Relatório de comportamento</strong> explica a sessão de ontem. A de hoje já acabou.</li>
</ul>
<h2>A decisão certa: ler a intenção na sessão e agir nela</h2>
<p>A sessão anônima não é ausência de dados. Busca, categoria visitada, produtos comparados, origem e retorno ao site já dizem o que a pessoa está tentando resolver. A decisão certa usa esses sinais para escolher, a cada interação, o que mostrar, em que ordem e com qual argumento. E mede o resultado contra um grupo que não recebe a decisão.</p>
<p>Como o i6 Decision Suite Relevance aplica. <strong>i6 Decision Suite</strong> <a href="https://links.infinity6.ai/functions/v1/r/a2ddfc11-bf95-492c-a610-e6d7c2f63f74" target="_blank" rel="noopener noreferrer"><strong>Relevance</strong></a> funciona como uma camada sobre o site, o app e as ferramentas que a loja já usa, sem trocar plataforma:</p>
<ul>
<li><strong>O que entra:</strong> o catálogo, validado campo a campo antes de virar recomendação, e os eventos de navegação. Não exige histórico.</li>
<li>**O que sai: **a decisão de cada vitrine, entregue por API em milissegundos, inclusive para quem nunca fez login.</li>
<li><strong>Como aprende:</strong> o modelo é proprietário, pré-treinado com bilhões de sinais e calibrado para o catálogo da loja. Cada resultado volta para ele.</li>
<li><strong>Como se mede:</strong> receita, pedidos e ticket influenciados, cobertura do catálogo e funil, sempre comparados ao grupo de controle.</li>
</ul>
<h2>O custo de esperar</h2>
<p>Com o mesmo tráfego de 1 milhão de sessões por mês, levar a conversão de 1,65% para 1,82% (+0,17 p.p.) rende R$ 495 mil a mais por mês, um ganho que exigiria 100 mil sessões extras compradas em mídia. E é uma meta conservadora: nas vitrines do <strong>i6 Decision Suite Relevance</strong>, o ganho de conversão medido contra o grupo de controle costuma ficar bem acima disso.</p>
<figure class="article-figure"><img src="/insights-assets/9e5e0bf69468cad0.png" alt="Venda mais com Relevance" title="Oportunidade de ganho usando as vitrines do i6 Decision Suite Relevance" loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>Oportunidade de ganho usando as vitrines do i6 Decision Suite Relevance</span></figcaption></figure>
<p><strong>Teste o i6 Decision Suite Relevance grátis por 30 dias</strong> e meça, contra um grupo de controle, quanto da sua próxima sessão vira pedido. </p>
<p>Comece aqui ou agende uma demo.</p>
`,jt=`---
id: "9bab8b95-8201-4f16-9f77-265282340287"
title: "How to avoid stockouts and overstocking in retail with predictive AI"
slug: "como-evitar-ruptura-e-excesso-de-estoque-no-varejo-com-ia"
language: "en"
type: "i6 Blog"
date: "2026-11-24"
updated_at: "2026-11-24"
excerpt: "When a product is out of stock in one store and overstocked in another, the same chain loses sales and margin. Demand forecasting by store and channel helps decide how much to buy, where to distribute, and when to replenish."
cover_image: "/insights-assets/01259a76e89a326c.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Marketing Manager, infinity6"
writer_image_key: "/insights-assets/aa387f9516e7ce7c.webp"
cta_form_title: "Pronto para aplicar isso na realidade da sua empresa?"
cta_form_subtitle: "É só preencher o formulário abaixo."
cta_form_text: "É só preencher o formulário abaixo."
related_product: "assortment"
share_image: "/insights-assets/share-6963dc9e2e384290.jpg"
meta_title: "Como evitar ruptura e excesso de estoque no varejo com IA"
meta_description: "Aprenda a usar a IA preditiva para evitar rupturas e excessos de estoque no varejo. Otimize sua reposição com previsão precisa por loja e canal de vendas."
direct_answer: "A IA preditiva evita desequilíbrios de estoque ao projetar a demanda específica por produto, loja e canal. Isso permite antecipar pedidos, realizar remanejamentos estratégicos entre unidades e ajustar o mix de compras, garantindo que o produto certo esteja disponível no momento de venda."
theme: "sortimento-mix"
theme_label: "Assortment & Mix"
read_time: 3
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p>A campaign brings a customer to the store. They look for the advertised product, discover it’s sold out, and buy from a competitor. For the retailer, this lost sale doesn't always show up in the report. What the system records is that the item sold zero that day. At another location, the same product might end up on clearance.</p>
<blockquote>
<p>A good part of the discussion about artificial intelligence in retail focuses on attracting and serving customers. <strong>But there is a financial opportunity in ensuring they find what they came to buy.</strong></p>
</blockquote>
<p>In a survey of 373 industry professionals, marketing and content appeared in 57% of responses regarding AI applications. Inventory management and replenishment appeared in 19%, and demand forecasting in only 17%. The data is from Zucchetti Brasil and Central do Varejo, in a survey released by <a href="https://www.cartacapital.com.br/do-micro-ao-macro/varejo-ia-estoque-logistica/" target="_blank" rel="noopener noreferrer">CartaCapital</a>.</p>
<h2>Why is a product out of stock in one store and in surplus in another?</h2>
<p>The chain's average hides local differences. Two stores might start the week with the same balance, but a regional campaign, a change in season, or a spike in e-commerce sales can accelerate the turnover in only one of them. If replenishment follows historical averages, the store with higher demand receives less than it needs. The other continues to receive a product that is already slow-moving.</p>
<p>There is also an important detail: <strong>sales history only records the demand that the company was able to meet.</strong> If an item was unavailable during part of a campaign, using only the sales from that period to plan the next purchase may repeat the shortage. Therefore, it is worth analyzing sales and availability together before concluding that demand has fallen.</p>
<h2>How does demand forecasting change replenishment decisions?</h2>
<p>Predictive AI estimates how much each product tends to sell per store, channel, and period. By combining this forecast with available inventory and lead time, the team can answer an operational question: <strong>will the product run out before the next order arrives?</strong></p>
<p>Imagine a store with 40 units of an item and a forecast demand of ten per day. The inventory covers four days. If the next delivery arrives in seven, there are three days of sales at risk. With this alert, the team can evaluate whether it is worth anticipating the order or transferring units from a store with lower demand. Freight costs, product margins, and the forecast demand at the source store help decide if the reallocation is worth it.</p>
<figure class="article-figure"><img src="/insights-assets/71bd9bc2bd68984e.png" alt="Understand how inventory management works" title="With 40 units in stock and a forecast demand of ten per day, the store could be without the product for three days until the next delivery. Anticipating replenishment or transferring units from another store can prevent lost sales." loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>With 40 units in stock and a forecast demand of ten per day, the store could be without the product for three days until the next delivery. Anticipating replenishment or transferring units from another store can prevent lost sales.</span></figcaption></figure>
<p>This same analysis also guides when to postpone a purchase. If available inventory already covers demand until the end of the season, reducing the next order frees up capital and reduces the need for discounts to clear surplus.</p>
<h2>How does infinity6 connect demand, inventory, and decision-making?</h2>
<p>In the infinity6 demand and replenishment solution, <strong>i6 Previsio</strong> projects demand by product, store, and channel. <strong>i6 RecSys</strong> uses the sales potential of each location to recommend the mix and distribution of inventory. Meanwhile, <strong>i6 Signal</strong> brings these recommendations to the team that needs to decide what to order, how much, where to, and when.</p>
<h2>Where does your company still decide too late?</h2>
<p>Start with the last stockout of a high-turnover product. When did the data already indicate that it would run out? At that moment, was there still time to replenish, redistribute, or adjust the purchase? This distance between the first signal and the last opportunity to act shows where to test predictive AI.</p>
<p>To measure the result, track days without product and the capital invested in inventory. The gain appears when more customers find what they are looking for and the company needs less stagnant merchandise to serve them.</p>
<p><strong>Discover infinity6's product mix and assortment solutions and start selling more today.</strong></p>
`,Mt=`---
id: "0756992e-54e1-4a31-b69e-73b9eda3ac50"
title: "Cómo evitar la rotura y el exceso de stock en el comercio minorista con IA predictiva"
slug: "como-evitar-ruptura-e-excesso-de-estoque-no-varejo-com-ia"
language: "es"
type: "i6 Blog"
date: "2026-11-24"
updated_at: "2026-11-24"
excerpt: "Cuando un producto falta en una tienda y sobra en otra, la misma cadena pierde ventas y margen. La previsión de demanda por tienda y canal ayuda a decidir cuánto comprar, dónde distribuir y cuándo reponer."
cover_image: "/insights-assets/8f988525126cfb01.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Marketing Manager, infinity6"
writer_image_key: "/insights-assets/aa387f9516e7ce7c.webp"
cta_form_title: "Pronto para aplicar isso na realidade da sua empresa?"
cta_form_subtitle: "É só preencher o formulário abaixo."
cta_form_text: "É só preencher o formulário abaixo."
related_product: "assortment"
share_image: "/insights-assets/share-294e42557f84bc81.jpg"
meta_title: "Como evitar ruptura e excesso de estoque no varejo com IA"
meta_description: "Aprenda a usar a IA preditiva para evitar rupturas e excessos de estoque no varejo. Otimize sua reposição com previsão precisa por loja e canal de vendas."
direct_answer: "A IA preditiva evita desequilíbrios de estoque ao projetar a demanda específica por produto, loja e canal. Isso permite antecipar pedidos, realizar remanejamentos estratégicos entre unidades e ajustar o mix de compras, garantindo que o produto certo esteja disponível no momento de venda."
theme: "sortimento-mix"
theme_label: "Assortment & Mix"
read_time: 3
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p>Una campaña lleva al cliente a la tienda. Él busca el producto anunciado, descubre que se agotó y lo compra en la competencia. Para el minorista, esta venta perdida no siempre aparece en el informe. Lo que el sistema registra es que, ese día, el artículo vendió cero. En otra unidad, el mismo producto puede terminar en liquidación.</p>
<blockquote>
<p>Buena parte de la discusión sobre inteligencia artificial en el comercio minorista se concentra en atraer y atender a los clientes. <strong>Pero existe una oportunidad financiera en garantizar que ellos encuentren lo que vinieron a comprar.</strong></p>
</blockquote>
<p>En una encuesta realizada a 373 profesionales del sector, el marketing y el contenido aparecieron en el 57% de las respuestas sobre aplicaciones de IA. La gestión de inventario y el abastecimiento aparecieron en el 19%, y la previsión de demanda, en solo el 17%. Los datos son de Zucchetti Brasil y de Central do Varejo, en un levantamiento publicado por <a href="https://www.cartacapital.com.br/do-micro-ao-macro/varejo-ia-estoque-logistica/" target="_blank" rel="noopener noreferrer">CartaCapital</a>.</p>
<h2>¿Por qué falta un producto en una tienda y sobra en otra?</h2>
<p>El promedio de la cadena esconde diferencias locales. Dos tiendas pueden empezar la semana con el mismo saldo, pero una campaña regional, un cambio de estación o un alza en las ventas por el comercio electrónico puede acelerar la salida en solo una de ellas. Si la reposición sigue el promedio histórico, la tienda con mayor demanda recibe menos de lo que necesita. La otra continúa recibiendo un producto que ya tiene una rotación lenta.</p>
<p>Existe además un detalle importante: <strong>el histórico de ventas registra solo la demanda que la empresa logró atender.</strong> Si un artículo estuvo indisponible durante parte de la campaña, usar solo las ventas de aquel período para planificar la próxima compra puede repetir la falta. Por eso, vale la pena analizar las ventas y la disponibilidad juntas antes de concluir que la demanda cayó.</p>
<h2>¿Cómo la previsión de demanda cambia la decisión de abastecimiento?</h2>
<p>La IA predictiva estima cuánto tiende a vender cada producto por tienda, canal y período. Al combinar esta previsión con el inventario disponible y el plazo de reposición, el equipo logra responder a una pregunta operativa: <strong>¿se va a agotar el producto antes de que llegue el próximo pedido?</strong></p>
<p>Imagine una tienda con 40 unidades de un artículo y una demanda prevista de diez por día. El inventario cubre cuatro días. Si la próxima entrega llega en siete, hay tres días de ventas en riesgo. Con esta alerta, el equipo puede evaluar si vale la pena anticipar el pedido o transferir unidades de una tienda con menor demanda. El costo del flete, el margen del producto y la demanda prevista en la tienda de origen ayudan a decidir si el reajuste compensa.</p>
<figure class="article-figure"><img src="/insights-assets/536b8f631ff6c8b6.png" alt="Entienda cómo funciona la gestión de inventario" title="Con 40 unidades en inventario y una demanda prevista de diez por día, la tienda puede quedarse tres días sin el producto hasta la próxima entrega. Anticipar la reposición o transferir unidades de otra tienda puede evitar la pérdida de ventas." loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>Con 40 unidades en inventario y una demanda prevista de diez por día, la tienda puede quedarse tres días sin el producto hasta la próxima entrega. Anticipar la reposición o transferir unidades de otra tienda puede evitar la pérdida de ventas.</span></figcaption></figure>
<p>Este mismo análisis también orienta cuándo posponer una compra. Si el inventario disponible ya cubre la demanda hasta el fin de la estación, reducir el próximo pedido libera capital y disminuye la necesidad de descuentos para liquidar el excedente.</p>
<h2>¿Cómo infinity6 conecta demanda, inventario y decisión?</h2>
<p>En la solución de demanda y abastecimiento de infinity6, <strong>i6 Previsio</strong> proyecta la demanda por producto, tienda y canal. <strong>i6 RecSys</strong> utiliza el potencial de venta de cada local para recomendar la mezcla y la distribución del inventario. Por su parte, <strong>i6 Signal</strong> lleva estas recomendaciones al equipo que necesita decidir qué pedir, cuánto, a dónde y cuándo.</p>
<h2>¿Dónde su empresa todavía decide demasiado tarde?</h2>
<p>Comience por la última ruptura de un producto de alta rotación. ¿Cuándo indicaban los datos que se agotaría? En ese momento, ¿todavía había tiempo de reponer, redistribuir o ajustar la compra? Esa distancia entre la primera señal y la última oportunidad de actuar muestra dónde probar la IA predictiva.</p>
<p>Para medir el resultado, haga seguimiento de los días sin producto y del capital invertido en inventario. La ganancia aparece cuando más clientes encuentran lo que buscan y la empresa necesita menos mercancía parada para atenderlos.</p>
<p><strong>Conozca las soluciones de mezcla y surtido de productos de infinity6 y comience a vender más hoy mismo.</strong></p>
`,Nt=`---
id: "bd4ca36f-8282-4f55-b92e-7837e4f6c840"
title: "Como evitar ruptura e excesso de estoque no varejo com IA preditiva"
slug: "como-evitar-ruptura-e-excesso-de-estoque-no-varejo-com-ia"
language: "pt"
type: "i6 Blog"
date: "2026-11-24"
updated_at: "2026-11-24"
excerpt: "Quando um produto falta em uma loja e sobra em outra, a mesma rede perde vendas e margem. A previsão de demanda por loja e canal ajuda a decidir quanto comprar, onde distribuir e quando repor."
cover_image: "/insights-assets/5e24d6b3f36aea21.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Gerente de Marketing Sr., infinity6"
writer_image_key: "/insights-assets/aa387f9516e7ce7c.webp"
cta_form_title: "Pronto para aplicar isso na realidade da sua empresa?"
cta_form_subtitle: "É só preencher o formulário abaixo."
cta_form_text: "É só preencher o formulário abaixo."
related_product: "assortment"
share_image: "/insights-assets/share-2796a5e4654c6db4.jpg"
meta_title: "Como evitar ruptura e excesso de estoque no varejo com IA"
meta_description: "Aprenda a usar a IA preditiva para evitar rupturas e excessos de estoque no varejo. Otimize sua reposição com previsão precisa por loja e canal de vendas."
direct_answer: "A IA preditiva evita desequilíbrios de estoque ao projetar a demanda específica por produto, loja e canal. Isso permite antecipar pedidos, realizar remanejamentos estratégicos entre unidades e ajustar o mix de compras, garantindo que o produto certo esteja disponível no momento de venda."
theme: "sortimento-mix"
theme_label: "Sortimento e mix"
read_time: 3
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p>Uma campanha traz o cliente até a loja. Ele procura o produto anunciado, descobre que acabou e compra de um concorrente. Para o varejista, essa venda perdida nem sempre aparece no relatório. O que o sistema registra é que, naquele dia, o item vendeu zero. Em outra unidade, o mesmo produto pode acabar em liquidação.</p>
<blockquote>
<p>Boa parte da discussão sobre inteligência artificial no varejo se concentra em atrair e atender clientes. <strong>Mas há uma oportunidade financeira em garantir que eles encontrem o que vieram comprar.</strong> </p>
</blockquote>
<p>Em uma pesquisa com 373 profissionais do setor, marketing e conteúdo apareceram em 57% das respostas sobre aplicações de IA. Gestão de estoque e abastecimento apareceram em 19%, e previsão de demanda, em apenas 17%. Os dados são da Zucchetti Brasil e da Central do Varejo, em levantamento divulgado pela <a href="https://www.cartacapital.com.br/do-micro-ao-macro/varejo-ia-estoque-logistica/" target="_blank" rel="noopener noreferrer">CartaCapital</a>.</p>
<h2>Por que um produto falta em uma loja e sobra em outra?</h2>
<p>A média da rede esconde diferenças locais. Duas lojas podem começar a semana com o mesmo saldo, mas uma campanha regional, uma mudança de estação ou uma alta nas vendas pelo e-commerce pode acelerar a saída em apenas uma delas. Se a reposição segue a média histórica, a loja com maior procura recebe menos do que precisa. A outra continua recebendo um produto que já gira devagar.</p>
<p>Há ainda um detalhe importante: <strong>o histórico de vendas registra apenas a demanda que a empresa conseguiu atender.</strong> Se um item ficou indisponível durante parte da campanha, usar só as vendas daquele período para planejar a próxima compra pode repetir a falta. Por isso, vale analisar vendas e disponibilidade juntas antes de concluir que a procura caiu.</p>
<h2>Como a previsão de demanda muda a decisão de abastecimento?</h2>
<p>A IA preditiva estima quanto cada produto tende a vender por loja, canal e período. Ao combinar essa previsão com o estoque disponível e o prazo de reposição, a equipe consegue responder a uma pergunta operacional: <strong>o produto vai acabar antes que o próximo pedido chegue?</strong></p>
<p>Imagine uma loja com 40 unidades de um item e demanda prevista de dez por dia. O estoque cobre quatro dias. Se a próxima entrega chega em sete, há três dias de vendas em risco. Com esse alerta, a equipe pode avaliar se vale antecipar o pedido ou transferir unidades de uma loja com menor procura. O custo do frete, a margem do produto e a demanda prevista na loja de origem ajudam a decidir se o remanejamento compensa.</p>
<figure class="article-figure"><img src="/insights-assets/819e831f26e4d63d.png" alt="Entenda com funciona o gerenciamento de estoque" title="Com 40 unidades em estoque e demanda prevista de dez por dia, a loja pode ficar três dias sem o produto até a próxima entrega. Antecipar a reposição ou transferir unidades de outra loja pode evitar a perda de vendas." loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>Com 40 unidades em estoque e demanda prevista de dez por dia, a loja pode ficar três dias sem o produto até a próxima entrega. Antecipar a reposição ou transferir unidades de outra loja pode evitar a perda de vendas.</span></figcaption></figure>
<p>Essa mesma análise também orienta quando adiar uma compra. Se o estoque disponível já cobre a demanda até o fim da estação, reduzir o próximo pedido libera capital e diminui a necessidade de descontos para liquidar a sobra.</p>
<h2>Como a infinity6 conecta demanda, estoque e decisão?</h2>
<p>Na solução de demanda e abastecimento da infinity6, o <strong>i6 Previsio</strong> projeta a demanda por produto, loja e canal. O <strong>i6 RecSys</strong> usa o potencial de venda de cada local para recomendar o mix e a distribuição do estoque. Já o <strong>i6 Signal</strong> leva essas recomendações à equipe que precisa decidir o que pedir, quanto, para onde e quando. </p>
<h2>Onde sua empresa ainda decide tarde demais?</h2>
<p>Comece pela última ruptura de um produto de alto giro. Quando os dados já indicavam que ele acabaria? Naquele momento, ainda dava tempo de repor, redistribuir ou ajustar a compra? Essa distância entre o primeiro sinal e a última oportunidade de agir mostra onde testar a IA preditiva. </p>
<p>Para medir o resultado, acompanhe os dias sem produto e o capital investido em estoque. O ganho aparece quando mais clientes encontram o que procuram e a empresa precisa de menos mercadoria parada para atendê-los.</p>
<p><strong>Conheça as soluções de mix e sortimento de produtos da infinity6 e comece a vender mais ainda hoje.</strong></p>
`,Pt=`---
id: "c09643cc-4027-4380-a217-6582fa84b864"
title: "Receita incremental de 40% com curadoria preditiva no varejo fashion"
slug: "curadoria-moda-receita-incremental-ia"
language: "pt"
type: "i6 Success Story"
date: "2026-06-12"
updated_at: "2026-11-24"
segment: "Varejo"
client: "A mais tradicional marca de moda da América Latina"
share_image: "/insights-assets/share-eb09f3698f0c52c0.jpg"
meta_title: "Receita de 40% com curadoria preditiva no varejo fashion"
meta_description: "Descubra como a curadoria preditiva com IA aumentou a receita em 40% no varejo fashion, escalando recomendações personalizadas mesmo sem login do usuário."
case_structure: "{\\"product\\":\\"relevance\\",\\"summary\\":\\"Os especialistas montavam os looks à mão. Com mais de 11 mil SKUs no catálogo, era difícil escalar a personalização das combinações, sobretudo para quem navegava sem login.\\",\\"metrics\\":[{\\"value\\":\\"40%\\",\\"label\\":\\"da receita incremental veio dos modelos de IA\\",\\"comparison\\":\\"em vendas frente à curadoria manual de looks (resultado alcançado com apenas 5% do tráfego)\\",\\"short_label\\":\\"+2,6%\\"}],\\"decision_question\\":\\"Quais peças recomendar juntas para vender mais, mesmo quando o visitante navega sem login?\\",\\"scale\\":[\\"por visitante\\",\\"por look\\",\\"em tempo real\\"],\\"before\\":\\"Os especialistas montavam os looks à mão. Com mais de 11 mil SKUs no catálogo, era difícil personalizar as combinações, sobretudo para quem navegava sem login.\\",\\"deliverables\\":[\\"visitor-recs\\",\\"bundles\\",\\"attributed-revenue\\"],\\"data_inputs\\":[\\"Interações durante a visita\\",\\"Padrões de combinação entre peças\\",\\"Giro e margem por produto\\",\\"Base fundacional pré-treinada dos modelos\\"],\\"used_by\\":\\"Visitantes com ou sem login\\",\\"channel\\":\\"Nas recomendações de looks do e-commerce\\",\\"cycle\\":\\"Desde o primeiro clique, em tempo real\\",\\"before_after\\":{\\"before\\":[\\"Cada look dependia de uma combinação feita à mão.\\",\\"Era difícil personalizar a experiência de quem navegava sem login.\\",\\"A curadoria manual pouco considerava a margem dos produtos.\\"],\\"after\\":[\\"A IA aprende como as peças combinam e sugere looks em escala.\\",\\"Os cliques da própria visita orientam a escolha das peças.\\",\\"Giro e margem ajudam a definir quais peças ganham destaque em cada look.\\"]}}"
sort_order: 2
client_anon: true
show_home: false
format: html
---

`,Ft=`---
id: "cfade6eb-9f47-4307-9112-f8e1742bbfe8"
title: "Generic efficiency is no longer enough to generate real results."
slug: "efficiency-applied-anticipate-demand-infinity6"
language: "en"
type: "i6 on Media"
date: "2025-05-27"
updated_at: "2026-12-06"
excerpt: "EMS's partnership with Infinity6 scalates applied AI that connects the entire product journey and anticipates demand with high precision."
cover_image: "/insights-assets/9f1f932733afa3a3.png"
external_url: "https://mercadoeconsumo.com.br/27/06/2025/tecnologia/nova-era-da-ia-eficiencia-generica-ja-nao-basta-para-gerar-resultado-real-nos-negocios/"
share_image: "/insights-assets/share-bb20ff1c50391d8f.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,It=`---
id: "73e4ce1d-71d6-464c-806c-ff10f9aa8c78"
title: "La eficiencia genérica ya no basta para generar resultados reales"
slug: "eficiencia-ia-aplicada-antecipar-demanda"
language: "es"
type: "i6 on Media"
date: "2025-05-27"
updated_at: "2026-12-06"
excerpt: "La asociación de EMS con Infinity6 amplía la aplicación de IA, conectando toda la jornada del producto y anticipando la demanda con alta precisión."
cover_image: "/insights-assets/d5c960d99daf4971.png"
external_url: "https://mercadoeconsumo.com.br/27/06/2025/tecnologia/nova-era-da-ia-eficiencia-generica-ja-nao-basta-para-gerar-resultado-real-nos-negocios/"
share_image: "/insights-assets/share-28020337aa580b83.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Lt=`---
id: "19029a9f-4976-4076-88f3-cac529a99907"
title: "Eficiência genérica já não basta para gerar resultado real"
slug: "eficiencia-ia-aplicada-antecipar-demanda"
language: "pt"
type: "i6 on Media"
date: "2025-05-27"
updated_at: "2026-12-06"
excerpt: "A parceria da EMS com a Infinity6 amplia a aplicação de IA, conectando toda a jornada do produto e antecipando a demanda com alta precisão."
cover_image: "/insights-assets/72ec5be32b0c7292.png"
external_url: "https://mercadoeconsumo.com.br/27/06/2025/tecnologia/nova-era-da-ia-eficiencia-generica-ja-nao-basta-para-gerar-resultado-real-nos-negocios/"
share_image: "/insights-assets/share-724fae3760b3f31c.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Rt=`---
id: "a20cd933-93a6-4019-a4a4-3fb1e723fa20"
title: "Predictive AI for e-commerce: 5 mistakes that cost sales"
slug: "ia-preditiva-para-ecommerce-5-erros"
language: "en"
type: "i6 Blog"
date: "2026-10-01"
updated_at: "2026-11-24"
excerpt: "Discover the 5 mistakes that are causing your e-commerce to lose sales and how predictive AI interprets purchase intent, personalizes the journey, and protects margins."
cover_image: "/insights-assets/4fc9e500ebd1a11e.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Marketing Manager Sr., infinity6"
writer_image_key: "/insights-assets/e6af045109747f27.webp"
cta_form_title: "Pronto para transformar seus dados em resultados?"
cta_form_subtitle: "Entre em contato com o nosso time e descubra qual é a melhor solução para o seu negócio"
cta_form_text: "Entre em contato com o nosso time e descubra qual é a melhor solução para o seu negócio"
related_product: "relevance"
asset_url: "e4c770de-31b9-43a4-8dd3-0591b770ed02/1791219050795__decision_01.da-intencao-a-decisao.pdf"
share_image: "/insights-assets/share-5e0f97878201a226.jpg"
meta_title: "IA preditiva para e-commerce: 5 erros que custam vendas"
meta_description: "Entenda como a IA preditiva para e-commerce usa sinais de intenção para personalizar ofertas, aumentar a conversão e reduzir descontos desnecessários."
direct_answer: "Como a IA preditiva pode aumentar a conversão no e-commerce? A IA preditiva analisa sinais de navegação, busca, comparação de produtos e carrinho para estimar a intenção de compra e orientar a próxima ação. No e-commerce, isso ajuda a personalizar recomendações, ofertas e mensagens durante a jornada."
keywords: ["IA preditiva para e-commerce", "conversão no e-commerce", "personalização no e-commerce", "intenção de compra", "predição de comportamento", "recomendação de produtos", "propensão de compra", "próxima melhor ação"]
theme: "recomendacao"
theme_label: "Recommendation"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p>The store receives visits, campaigns bring in people, and products spark interest. Even so, a good portion of these opportunities ends without a purchase.</p>
<p>The reaction is usually to buy more media, redo the campaign, or release a coupon. But it is worth investigating what happens between the visitor's arrival and the decision to buy.</p>
<p>It is in this interval that <strong>predictive AI for e-commerce</strong> can help. By analyzing navigation and interaction signals, it estimates purchase intent and guides recommendations, offers, and messages during the journey.</p>
<p><strong>These are five mistakes that change your e-commerce's performance and conversion.</strong></p>
<h2>1. Buying more traffic without understanding why visits don't convert</h2>
<p>When sales are below expectations, increasing traffic seems like the fastest path. The problem is that more visitors can also mean more wasted opportunities.</p>
<p>Think of two people looking at the same product: one is exploring the category for the first time; the other has already compared options and returned to decide. <strong>Showing the same experience to both ignores an important difference.</strong></p>
<blockquote>
<p>Before increasing investment, it is worth asking: what does the store do with the intent it already receives?</p>
</blockquote>
<p>Predictive behavioral analysis helps guide the next action according to the context of the visit. This gives the team more resources to work on converting the traffic they have already acquired.</p>
<h2>2. Waiting for login to make the experience relevant</h2>
<p>The visitor has not yet identified themselves. But they searched a category, compared three products, and returned to the same page.</p>
<p>Waiting for registration to use these signals means delaying an opportunity for personalization.</p>
<p><strong>Session behavior can help estimate interests and intent, even without a history associated with an account. This allows you to guide recommendations while the person is exploring the store.</strong></p>
<p>The point deserves attention because the customer may need a relevant experience to decide to continue — including <strong>before logging in.</strong></p>
<h2>3. Confusing segmentation with personalization</h2>
<p>Two people can belong to the same segment and need completely different stimuli to buy.</p>
<p>One is looking for a more economical option. The other wants to understand if it is worth paying more for a certain feature. A campaign that is the same for both might leave both without the answer they are looking for.</p>
<blockquote>
<p>Segmentation helps organize audiences. Personalization requires also considering what each person is doing at that moment.</p>
</blockquote>
<p>The opportunity lies in adapting the recommendation, offer, or argument as new signals appear. Good personalization needs to accompany the journey because the visitor's interest also changes.</p>
<h2>4. Using discount as the answer for any hesitation</h2>
<p>An abandoned cart does not, by itself, explain the reason for the withdrawal. The customer might be comparing products, evaluating shipping, or looking for information they didn't find.</p>
<p><em>Sending a coupon automatically solves only one of these possible barriers: price.</em></p>
<figure class="article-figure"><img src="/insights-assets/0e04a8c35ee17e98.jpg" alt="Discount coupon" title="A discount alone doesn't generate sales, but it can help lose margin" loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>A discount alone doesn't generate sales, but it can help lose margin</span></figcaption></figure>
<p>And there is another risk: giving a discount to someone who would have bought at the original price anyway. In this case, the sale happens, but part of the margin is given away unnecessarily.</p>
<p>Predictive analysis can help guide when to offer an incentive and when to prioritize a recommendation or a value argument.</p>
<blockquote>
<p>The result needs to be evaluated by the additional revenue and margin that the action generates, beyond the quantity of orders.</p>
</blockquote>
<h2>5. Understanding intent after the customer has already left</h2>
<p>The report shows that the visitor searched, compared, and abandoned. <strong>The analysis is correct, but the opportunity to influence that journey may have passed.</strong></p>
<p>This is the limit of using data only to explain what happened.</p>
<p><strong>When signals are interpreted during the interaction, the company can adjust the recommendation, present relevant information, or change the offer while a decision is still pending.</strong></p>
<p>For this, intelligence needs to reach activation channels and be understandable to those who operate the strategy. A prediction without action remains just a prediction.</p>
<p>The time between perceiving a signal and responding to it is also part of the conversion.</p>
<h2>How much of the next sale is already happening during navigation?</h2>
<p>Seeking more visitors remains part of growth. But there is an opportunity within the sessions the store already receives: recognizing interests, doubts, and intentions before the person leaves.</p>
<p>Predictive AI can help turn these signals into decisions. Its impact should be verified with tests and metrics for conversion, incremental revenue, and margin.</p>
<p><strong>On the next visit to your store, will the experience follow what the customer demonstrates or repeat what was programmed for everyone?</strong></p>
`,zt=`---
id: "a7949185-372e-4bb3-a28d-f97538e84e2c"
title: "IA predictiva para e-commerce: 5 errores que cuestan ventas"
slug: "ia-preditiva-para-ecommerce-5-erros"
language: "es"
type: "i6 Blog"
date: "2026-10-01"
updated_at: "2026-11-24"
excerpt: "Descubra cuáles son los 5 errores que hacen que su e-commerce pierda ventas y cómo la IA predictiva interpreta la intención de compra, personaliza el recorrido y protege el margen."
cover_image: "/insights-assets/dc6d96f3db9b59e9.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Marketing Manager, infinity6"
writer_image_key: "/insights-assets/e6af045109747f27.webp"
cta_form_title: "Pronto para transformar seus dados em resultados?"
cta_form_subtitle: "Entre em contato com o nosso time e descubra qual é a melhor solução para o seu negócio"
cta_form_text: "Entre em contato com o nosso time e descubra qual é a melhor solução para o seu negócio"
related_product: "relevance"
asset_url: "e4c770de-31b9-43a4-8dd3-0591b770ed02/1791219050795__decision_01.da-intencao-a-decisao.pdf"
share_image: "/insights-assets/share-d23a26aaa6921712.jpg"
meta_title: "IA preditiva para e-commerce: 5 erros que custam vendas"
meta_description: "Entenda como a IA preditiva para e-commerce usa sinais de intenção para personalizar ofertas, aumentar a conversão e reduzir descontos desnecessários."
direct_answer: "Como a IA preditiva pode aumentar a conversão no e-commerce? A IA preditiva analisa sinais de navegação, busca, comparação de produtos e carrinho para estimar a intenção de compra e orientar a próxima ação. No e-commerce, isso ajuda a personalizar recomendações, ofertas e mensagens durante a jornada."
keywords: ["IA preditiva para e-commerce", "conversão no e-commerce", "personalização no e-commerce", "intenção de compra", "predição de comportamento", "recomendação de produtos", "propensão de compra", "próxima melhor ação"]
theme: "recomendacao"
theme_label: "Recommendation"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p>La tienda recibe visitas, las campañas atraen gente y los productos despiertan interés. Aun así, buena parte de esas oportunidades termina sin una compra.</p>
<p>La reacción suele ser comprar más medios, rehacer la campaña o liberar un cupón. Pero vale la pena investigar qué sucede entre la llegada del visitante y la decisión de compra.</p>
<p>Es en ese intervalo donde la <strong>IA predictiva para e-commerce</strong> puede ayudar. Al analizar señales de navegación e interacción, estima la intención de compra y orienta recomendaciones, ofertas y mensajes durante el trayecto.</p>
<p><strong>Estos son cinco errores que cambian el rendimiento y la conversión de tu e-commerce.</strong></p>
<h2>1. Comprar más tráfico sin entender por qué las visitas no convierten</h2>
<p>Cuando las ventas quedan por debajo de lo esperado, aumentar el tráfico parece el camino más rápido. El problema es que más visitantes también pueden significar más oportunidades desperdiciadas.</p>
<p>Piensa en dos personas mirando el mismo producto: una está explorando la categoría por primera vez; la otra ya comparó opciones y volvió para decidir. <strong>Mostrar la misma experiencia para ambas ignora una diferencia importante.</strong></p>
<blockquote>
<p>Antes de ampliar la inversión, vale la pena preguntar: ¿qué hace la tienda con la intención que ya recibe?</p>
</blockquote>
<p>La lectura predictiva del comportamiento ayuda a orientar la siguiente acción conforme al contexto de la visita. Esto da al equipo más recursos para trabajar la conversión del tráfico que ya conquistó.</p>
<h2>2. Esperar el inicio de sesión para hacer que la experiencia sea relevante</h2>
<p>El visitante aún no se ha identificado. Pero buscó una categoría, comparó tres productos y volvió a la misma página.</p>
<p>Esperar por el registro para usar esas señales significa postergar una oportunidad de personalización.</p>
<p><strong>El comportamiento de la sesión puede ayudar a estimar intereses e intención, incluso sin un historial asociado a una cuenta. Esto permite orientar recomendaciones mientras la persona explora la tienda.</strong></p>
<p>El punto merece atención porque el cliente puede necesitar una experiencia relevante para decidir continuar — incluso <strong>antes de iniciar sesión.</strong></p>
<h2>3. Confundir segmentación con personalización</h2>
<p>Dos personas pueden pertenecer al mismo segmento y necesitar estímulos completamente diferentes para comprar.</p>
<p>Una busca una opción más económica. La otra quiere entender si vale la pena pagar más por determinada característica. Una campaña igual para ambas puede dejar a las dos sin la respuesta que buscan.</p>
<blockquote>
<p>Segmentar ayuda a organizar públicos. Personalizar exige considerar también lo que cada persona está haciendo en ese momento.</p>
</blockquote>
<p>La oportunidad está en adaptar la recomendación, la oferta o el argumento conforme aparecen nuevas señales. Una buena personalización necesita acompañar el trayecto, porque el interés del visitante también cambia.</p>
<h2>4. Usar descuento como respuesta para cualquier duda</h2>
<p>Un carrito abandonado no explica, por sí solo, el motivo de la desistencia. El cliente puede estar comparando productos, evaluando el envío o buscando una información que no encontró.</p>
<p><em>Enviar un cupón automáticamente resuelve solo una de esas posibles barreras: el precio.</em></p>
<figure class="article-figure"><img src="/insights-assets/01dee1337d26d0f2.jpg" alt="Cupón de descuento" title="El descuento solo no genera ventas, pero puede ayudar a perder margen" loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>El descuento solo no genera ventas, pero puede ayudar a perder margen</span></figcaption></figure>
<p>Y existe otro riesgo: conceder descuento a alguien que ya compraría por el valor original. En ese caso, la venta ocurre, pero parte del margen se entrega sin necesidad.</p>
<p>El análisis predictivo puede ayudar a orientar cuándo ofrecer un incentivo y cuándo priorizar una recomendación o un argumento de valor.</p>
<blockquote>
<p>El resultado debe ser evaluado por los ingresos y por el margen adicionales que la acción genera, además de la cantidad de pedidos.</p>
</blockquote>
<h2>5. Entender la intención después de que el cliente ya salió</h2>
<p>El informe muestra que el visitante buscó, comparó y abandonó. <strong>El análisis es correcto, pero la oportunidad de influenciar ese trayecto puede haber pasado.</strong></p>
<p>Ese es el límite de usar datos solo para explicar lo que sucedió.</p>
<p><strong>Cuando las señales son interpretadas durante la interacción, la empresa puede ajustar la recomendación, presentar una información relevante o cambiar la oferta mientras todavía existe una decisión abierta.</strong></p>
<p>Para esto, la inteligencia necesita llegar a los canales de activación y ser comprensible para quien opera la estrategia. Una previsión sin acción sigue siendo solo una previsión.</p>
<p>El tiempo entre percibir una señal y responder a ella también es parte de la conversión.</p>
<h2>¿Cuánta de la próxima venta ya está ocurriendo en la navegación?</h2>
<p>Buscar más visitantes sigue siendo parte del crecimiento. Pero existe una oportunidad dentro de las sesiones que la tienda ya recibe: reconocer intereses, dudas e intenciones antes de que la persona se vaya.</p>
<p>La IA predictiva puede ayudar a transformar esas señales en decisiones. Su impacto debe verificarse con pruebas y métricas de conversión, ingresos incrementales y margen.</p>
<p><strong>En la próxima visita a tu tienda, ¿la experiencia acompañará lo que el cliente demuestra o repetirá lo que estaba programado para todos?</strong></p>
`,Bt=`---
id: "e4c770de-31b9-43a4-8dd3-0591b770ed02"
title: "IA preditiva para e-commerce: 5 erros que custam vendas"
slug: "ia-preditiva-para-ecommerce-5-erros"
language: "pt"
type: "i6 Blog"
date: "2026-10-01"
updated_at: "2026-11-17"
excerpt: "Descubra quais são os 5 erros que fazem o seu e-commerce perder vendas e como a IA preditiva interpreta a intenção de compra, personaliza a jornada e protege a margem."
cover_image: "/insights-assets/043a608590fad53b.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Gerente de Marketing Sr., infinity6"
writer_image_key: "/insights-assets/e6af045109747f27.webp"
cta_form_title: "Pronto para transformar seus dados em resultados?"
cta_form_subtitle: "Entre em contato com o nosso time e descubra qual é a melhor solução para o seu negócio"
cta_form_text: "Entre em contato com o nosso time e descubra qual é a melhor solução para o seu negócio"
related_product: "relevance"
asset_url: "e4c770de-31b9-43a4-8dd3-0591b770ed02/1791219050795__decision_01.da-intencao-a-decisao.pdf"
share_image: "/insights-assets/share-9ceed2d893e8de0e.jpg"
meta_title: "IA preditiva para e-commerce: 5 erros que custam vendas"
meta_description: "Entenda como a IA preditiva para e-commerce usa sinais de intenção para personalizar ofertas, aumentar a conversão e reduzir descontos desnecessários."
direct_answer: "Como a IA preditiva pode aumentar a conversão no e-commerce? A IA preditiva analisa sinais de navegação, busca, comparação de produtos e carrinho para estimar a intenção de compra e orientar a próxima ação. No e-commerce, isso ajuda a personalizar recomendações, ofertas e mensagens durante a jornada."
keywords: ["IA preditiva para e-commerce", "conversão no e-commerce", "personalização no e-commerce", "intenção de compra", "predição de comportamento", "recomendação de produtos", "propensão de compra", "próxima melhor ação"]
theme: "recomendacao"
theme_label: "Recomendação"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p>A loja recebe visitas, as campanhas trazem gente e os produtos despertam interesse. Mesmo assim, boa parte dessas oportunidades termina sem compra.</p>
<p>A reação costuma ser comprar mais mídia, refazer a campanha ou liberar um cupom. Mas vale investigar o que acontece entre a chegada do visitante e a decisão de comprar.</p>
<p>É nesse intervalo que a <strong>IA preditiva para e-commerce</strong> pode ajudar. Ao analisar sinais de navegação e interação, ela estima a intenção de compra e orienta recomendações, ofertas e mensagens durante a jornada.</p>
<p><strong>Estas são cinco erros que mudam a performance e conversão do seu e-commerce.</strong></p>
<h2>1. Comprar mais tráfego sem entender por que as visitas não convertem</h2>
<p>Quando as vendas ficam abaixo do esperado, aumentar o tráfego parece o caminho mais rápido. O problema é que mais visitantes também podem significar mais oportunidades desperdiçadas.</p>
<p>Pense em duas pessoas olhando o mesmo produto: uma está explorando a categoria pela primeira vez; a outra já comparou opções e voltou para decidir. <strong>Mostrar a mesma experiência para ambas ignora uma diferença importante.</strong></p>
<blockquote>
<p>Antes de ampliar o investimento, vale perguntar: o que a loja faz com a intenção que já recebe?</p>
</blockquote>
<p>A leitura preditiva do comportamento ajuda a orientar a próxima ação conforme o contexto da visita. Isso dá ao time mais recursos para trabalhar a conversão do tráfego que já conquistou.</p>
<h2>2. Esperar o login para tornar a experiência relevante</h2>
<p>O visitante ainda não se identificou. Mas pesquisou uma categoria, comparou três produtos e voltou à mesma página.</p>
<p>Esperar pelo cadastro para usar esses sinais significa adiar uma oportunidade de personalização.</p>
<p><strong>O comportamento da sessão pode ajudar a estimar interesses e intenção, mesmo sem um histórico associado a uma conta. Isso permite orientar recomendações enquanto a pessoa explora a loja.</strong></p>
<p>O ponto merece atenção porque o cliente pode precisar de uma experiência relevante para decidir continuar — inclusive <strong>antes de fazer login.</strong></p>
<h2>3. Confundir segmentação com personalização</h2>
<p>Duas pessoas podem pertencer ao mesmo segmento e precisar de estímulos completamente diferentes para comprar.</p>
<p>Uma procura uma opção mais econômica. A outra quer entender se vale pagar mais por determinada característica. Uma campanha igual para as duas pode deixar ambas sem a resposta que procuram.</p>
<blockquote>
<p>Segmentar ajuda a organizar públicos. Personalizar exige considerar também o que cada pessoa está fazendo naquele momento.</p>
</blockquote>
<p>A oportunidade está em adaptar a recomendação, a oferta ou o argumento conforme novos sinais aparecem.  Uma boa personalização precisa acompanhar a jornada, porque o interesse do visitante também muda.</p>
<h2>4. Usar desconto como resposta para qualquer hesitação</h2>
<p>Um carrinho abandonado não explica, sozinho, o motivo da desistência. O cliente pode estar comparando produtos, avaliando o frete ou buscando uma informação que não encontrou.</p>
<p><em>Enviar um cupom automaticamente resolve apenas uma dessas possíveis barreiras: o preço.</em></p>
<figure class="article-figure"><img src="/insights-assets/cf4518650ad643c0.jpg" alt="Cupom de desconto" title="Desconto sozinho não gera vendas, mas pode ajudar a perder margem" loading="lazy"><figcaption class="article-figure-caption"><span class="article-figure-label">FIG. 01</span><span>Desconto sozinho não gera vendas, mas pode ajudar a perder margem</span></figcaption></figure>
<p>E existe outro risco: conceder desconto a alguém que já compraria pelo valor original. Nesse caso, a venda acontece, mas parte da margem é entregue sem necessidade.</p>
<p>A análise preditiva pode ajudar a orientar quando oferecer um incentivo e quando priorizar uma recomendação ou um argumento de valor.</p>
<blockquote>
<p>O resultado precisa ser avaliado pela receita e pela margem adicionais que a ação gera, além da quantidade de pedidos.</p>
</blockquote>
<h2>5. Entender a intenção depois que o cliente já saiu</h2>
<p>O relatório mostra que o visitante pesquisou, comparou e abandonou. <strong>A análise está correta, mas a oportunidade de influenciar aquela jornada pode ter passado.</strong></p>
<p>Esse é o limite de usar dados apenas para explicar o que aconteceu.</p>
<p><strong>Quando os sinais são interpretados durante a interação, a empresa pode ajustar a recomendação, apresentar uma informação relevante ou mudar a oferta enquanto ainda existe uma decisão em aberto.</strong></p>
<p>Para isso, a inteligência precisa chegar aos canais de ativação e ser compreensível para quem opera a estratégia. Uma previsão sem ação continua sendo apenas uma previsão.</p>
<p>O tempo entre perceber um sinal e responder a ele também faz parte da conversão.</p>
<h2>Quanto da próxima venda já está acontecendo na navegação?</h2>
<p>Buscar mais visitantes continua fazendo parte do crescimento. Mas existe uma oportunidade dentro das sessões que a loja já recebe: reconhecer interesses, dúvidas e intenções antes que a pessoa vá embora.</p>
<p>A IA preditiva pode ajudar a transformar esses sinais em decisões. Seu impacto deve ser verificado com testes e métricas de conversão, receita incremental e margem.</p>
<p><strong>Na próxima visita à sua loja, a experiência vai acompanhar o que o cliente demonstra ou repetir o que estava programado para todos?</strong></p>
`,Vt=`---
id: "7c635175-f18c-449f-9620-be373f284243"
title: "A EMS encontrou o pedido ideal para cada um de seus 95 mil PDVs"
slug: "marketplace-farmacia-mix-sortimento-ia"
language: "pt"
type: "i6 Success Story"
date: "2026-06-12"
updated_at: "2026-11-24"
logo: "/insights-assets/case-logo-983ebb053ef741cf.png"
segment: "Saúde"
client: "EMS Farma"
share_image: "/insights-assets/share-102deabe64de2107.jpg"
meta_title: "EMS: Otimizando Pedidos em 95 Mil Pontos de Venda com IA"
meta_description: "Descubra como a EMS utilizou inteligência artificial para otimizar recomendações de produtos e maximizar as vendas em mais de 95 mil pontos de venda."
case_structure: "{\\"product\\":\\"assortment\\",\\"secondary_products\\":[\\"forecasting\\"],\\"summary\\":\\"A EMS transformou seu marketplace de um canal reativo a pedidos em uma camada de decisão antecipada para orientar cada interação comercial.\\",\\"metrics\\":[{\\"value\\":\\"+36%\\",\\"label\\":\\"de conversão de novos SKUs (positivação)\\",\\"comparison\\":\\"de ticket médio por PDV\\",\\"short_label\\":\\"+23%\\"}],\\"decision_question\\":\\"Quais produtos recomendar a cada farmácia para cobrir lacunas no mix, positivar produtos e atender à demanda que vira venda perdida?\\",\\"scale\\":[\\"por farmácia\\",\\"por produto\\",\\"no momento da compra\\"],\\"before\\":\\"O marketplace recebia os pedidos, mas tinha pouca visibilidade sobre quais outros produtos tinham potencial de venda em cada farmácia.\\",\\"deliverables\\":[\\"smart-order\\",\\"new-items\\",\\"orders-breakdown\\"],\\"data_inputs\\":[\\"Histórico de pedidos\\",\\"Estoque\\",\\"Comportamento de compra\\",\\"Pesquisas de mercado\\",\\"Dados de distribuição\\"],\\"used_by\\":\\"Compradores das farmácias\\",\\"channel\\":\\"No marketplace B2B\\",\\"cycle\\":\\"Na montagem do próximo pedido\\",\\"before_after\\":{\\"before\\":[\\"O marketplace esperava o pedido chegar.\\",\\"Era difícil saber quais novos itens oferecer a cada farmácia.\\",\\"Havia pouca visibilidade sobre quais produtos vender juntos.\\"],\\"after\\":[\\"A farmácia recebe sugestões enquanto monta o pedido.\\",\\"Cada farmácia vê produtos selecionados para o seu perfil de compra.\\",\\"O modelo indica combinações com potencial de aumentar o giro e a margem.\\"]}}"
sort_order: 1
client_anon: false
show_home: true
format: html
---

`,Ht=`---
id: "11f16d0e-9e5d-437c-8213-ad3dd0068d87"
title: "infinity6 is mentioned on \\"Fato Relevante\\", a CNN program"
slug: "media-cnn-infinity6"
language: "en"
type: "i6 on Media"
date: "2026-05-11"
updated_at: "2026-11-17"
excerpt: "infinity6 was mentioned on Fato Relevante, a CNN Brasil program in partnership with NeoFeed, as one of the few Brazilian companies building applied, proprietary AI focused on real business outcomes."
cover_image: "/insights-assets/007d1108b19fc3ca.png"
external_url: "https://www.youtube.com/watch?v=eEaJ_TZIOKU"
share_image: "/insights-assets/share-933c978bc4565d5d.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Ut=`---
id: "9d15b913-c1c1-46b5-b08c-a714305dc4fe"
title: "infinity6 es citada en el Hecho Relevante, segmento de CNN Brasil"
slug: "media-cnn-infinity6"
language: "es"
type: "i6 on Media"
date: "2026-06-01"
updated_at: "2026-11-17"
excerpt: "A infinity6 foi citada no Fato Relevante, quadro da CNN Brasil em parceria com a NeoFeed, como uma das poucas empresas brasileiras desenvolvendo IA aplicada, proprietária e orientada a resultados reais de negócio."
cover_image: "/insights-assets/7a79896e59737ef4.png"
external_url: "https://www.youtube.com/watch?v=eEaJ_TZIOKU"
share_image: "/insights-assets/share-ccf49d88d0909340.jpg"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Wt=`---
id: "ba512e18-ec1a-4537-b190-df1e17c3939a"
title: "infinity6 é citada no Fato Relevante, quadro da CNN Brasil"
slug: "media-cnn-infinity6"
language: "pt"
type: "i6 on Media"
date: "2026-06-01"
updated_at: "2026-09-30"
excerpt: "A infinity6 foi citada no Fato Relevante, quadro da CNN Brasil em parceria com a NeoFeed, como uma das poucas empresas brasileiras desenvolvendo IA aplicada, proprietária e orientada a resultados reais de negócio."
cover_image: "/insights-assets/e189239e0dfd2eb2.png"
external_url: "https://www.youtube.com/watch?v=eEaJ_TZIOKU"
share_image: "/insights-assets/share-7c31560b61e271f6.jpg"
read_time: 4
featured: true
gated: false
is_default: true
cta_form: false
format: html
---

`,Gt=`---
id: "9cc5b0db-67f4-4b75-b682-7a654fc56f91"
title: "infinity6 is among the startups in Brazil with AI at the center"
slug: "media-mapa-ia-brasil-2026"
language: "en"
type: "i6 on Media"
date: "2026-10-16"
updated_at: "2026-11-17"
excerpt: "infinity6 is one of the startups founded by Brazilians that places artificial intelligence at the center of the product. Mapa IA Brasil is an open map created to give visibility to those building AI in the country and to bring founders, investors, and companies closer together. Those founded from 2022 onwards with AI at the center of the product from the beginning carry the ✦ AI-native seal."
cover_image: "/insights-assets/92f0f4bea87c2943.png"
external_url: "https://links.infinity6.ai/functions/v1/r/6d825fa6-ab23-49dc-99d7-c337a907449d"
share_image: "/insights-assets/share-a477d0baf7f5d8d8.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Kt=`---
id: "c2b4ab96-762b-4245-b2ad-e5657e47164b"
title: "infinity6 se encuentra entre las startups en Brasil con la IA en el centro"
slug: "media-mapa-ia-brasil-2026"
language: "es"
type: "i6 on Media"
date: "2026-10-16"
updated_at: "2026-11-17"
excerpt: "infinity6 es una de las startups fundadas por brasileños que coloca a la inteligencia artificial en el centro del producto. Mapa IA Brasil es un mapa abierto creado para dar visibilidad a quienes desarrollan IA en el país y para acercar a fundadores, inversores y empresas. Aquellas fundadas a partir de 2022 con la IA en el centro del producto desde el inicio llevan el sello ✦ AI-native."
cover_image: "/insights-assets/e1a90e939999cfce.png"
external_url: "https://links.infinity6.ai/functions/v1/r/6d825fa6-ab23-49dc-99d7-c337a907449d"
share_image: "/insights-assets/share-5c22b024141ae476.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,qt=`---
id: "1e2495b2-56c1-4257-86ca-59197b6295fc"
title: "infinity6 está entre as startups do Brasil com IA no centro"
slug: "media-mapa-ia-brasil-2026"
language: "pt"
type: "i6 on Media"
date: "2026-10-16"
updated_at: "2026-11-17"
excerpt: "infinity6 é uma das Startups fundadas por brasileiros que colocam a inteligência artificial no centro do produto. O Mapa IA Brasil é um mapa aberto para dar visibilidade a quem está construindo IA no país e aproximar founders, investidores e empresas. As fundadas a partir de 2022 com IA no centro do produto desde o início levam o selo ✦ AI‑native."
cover_image: "/insights-assets/facb2ed7c7662488.png"
external_url: "https://links.infinity6.ai/functions/v1/r/6d825fa6-ab23-49dc-99d7-c337a907449d"
share_image: "/insights-assets/share-e680db29c5adef1c.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Jt=`---
id: "bd93c4fb-dfee-4553-b722-0342e128f97a"
title: "Everton Gago, co-founder of infinity6, is interviewed by NeoFeed on Brazil’s AI race"
slug: "media-neofeed-everton-gago-brazilian-ai"
language: "en"
type: "i6 on Media"
date: "2026-04-30"
updated_at: "2026-11-17"
excerpt: "In a feature on Brazil’s artificial intelligence race, NeoFeed interviewed Everton Gago, co-founder of infinity6, about proprietary models trained with customer data, specialized AI and real-world applications in recommendation, forecasting and pricing."
cover_image: "/insights-assets/efb8db6673656a54.png"
external_url: "https://neofeed.com.br/startups/brasil-tem-50-chatgpts-com-sotaque-brasileiro-eles-vao-sobreviver-a-corrida-da-ia/"
share_image: "/insights-assets/share-2f7729a526aedde0.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Yt=`---
id: "cedce9ae-68ac-402a-a0d1-98db1f0133c0"
title: "Everton Gago, cofundador de infinity6, es entrevistado por NeoFeed sobre la carrera de la IA brasileña"
slug: "media-neofeed-everton-gago-ia-brasileira"
language: "es"
type: "i6 on Media"
date: "2026-04-30"
updated_at: "2026-11-17"
excerpt: "En un reportaje sobre la carrera de la inteligencia artificial en Brasil, NeoFeed entrevistó a Everton Gago, cofundador de infinity6, para hablar sobre modelos propietarios entrenados con datos de los clientes, IA especializada y aplicaciones reales en recomendación, predicción y fijación de precios."
cover_image: "/insights-assets/c79ee61705189f5c.png"
external_url: "https://neofeed.com.br/startups/brasil-tem-50-chatgpts-com-sotaque-brasileiro-eles-vao-sobreviver-a-corrida-da-ia/"
share_image: "/insights-assets/share-78e5e0587743642e.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Xt=`---
id: "18926924-06d0-4a4e-bdab-2ad5b6c232a9"
title: "Everton Gago, cofundador da infinity6, é entrevistado pelo NeoFeed sobre a corrida da IA brasileira"
slug: "media-neofeed-everton-gago-ia-brasileira"
language: "pt"
type: "i6 on Media"
date: "2026-04-30"
updated_at: "2026-11-17"
excerpt: "Em reportagem sobre a corrida da inteligência artificial no Brasil, o NeoFeed entrevistou Everton Gago, cofundador da infinity6, para falar sobre modelos proprietários treinados com dados dos clientes, IA especializada e aplicações reais em recomendação, previsão e precificação."
cover_image: "/insights-assets/059185f15c4b4614.png"
external_url: "https://neofeed.com.br/startups/brasil-tem-50-chatgpts-com-sotaque-brasileiro-eles-vao-sobreviver-a-corrida-da-ia/"
share_image: "/insights-assets/share-021ad4070cfe50aa.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Zt=`---
id: "ed0df561-e16b-49e8-8176-e59fbc54e0de"
title: "Leo Chaves on Performa Q. Pod. at CBN Campinas"
slug: "media-performaqpod-cbn-campinas"
language: "en"
type: "i6 on Media"
date: "2026-10-03"
updated_at: "2026-11-17"
excerpt: "Leo Chaves, CEO and founder of infinity6, was invited to the Performa Q. Pod. on CBN Campinas for a conversation about predictive artificial intelligence, decision anticipation, data, consumer behavior, pricing, and competitive advantage."
cover_image: "/insights-assets/72638a4e5cfa0b73.png"
external_url: "https://links.infinity6.ai/functions/v1/r/e460f456-fc95-4a2c-9467-eb30bd2aeda8"
share_image: "/insights-assets/share-1171772e2cdea038.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,Qt=`---
id: "4fc897d7-74c4-4c66-a3d4-8fb22939bae0"
title: "Leo Chaves en el Performa Q. Pod. en CBN Campinas"
slug: "media-performaqpod-cbn-campinas"
language: "es"
type: "i6 on Media"
date: "2026-10-03"
updated_at: "2026-11-17"
excerpt: "Leo Chaves, CEO y fundador de infinity6, fue invitado al Performa Q. Pod. en CBN Campinas para una conversación sobre inteligencia artificial predictiva, anticipación de decisiones, datos, comportamiento del consumidor, fijación de precios y ventaja competitiva."
cover_image: "/insights-assets/e9c8b219d59c6bc5.png"
external_url: "https://links.infinity6.ai/functions/v1/r/e460f456-fc95-4a2c-9467-eb30bd2aeda8"
share_image: "/insights-assets/share-c03367614c74ede7.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,$t=`---
id: "c4dbe4e2-c40d-4a21-a0f4-cb3fdb74953f"
title: "Leo Chaves no Performa Q. Pod. na CBN Campinas"
slug: "media-performaqpod-cbn-campinas"
language: "pt"
type: "i6 on Media"
date: "2026-10-03"
updated_at: "2026-11-17"
excerpt: "Leo Chaves, CEO e fundador da infinity6, foi convidado para o Performa Q. Pod. na CBN Campinas para uma conversa sobre inteligência artificial preditiva, antecipação de decisões, dados, comportamento do consumidor, precificação e vantagem competitiva."
cover_image: "/insights-assets/c5626d60d14708c7.png"
external_url: "https://links.infinity6.ai/functions/v1/r/e460f456-fc95-4a2c-9467-eb30bd2aeda8"
share_image: "/insights-assets/share-cc3190a0e8976884.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,en=`---
id: "d90e8565-6cac-4e26-9a6e-56913e38d042"
title: "infinity6 es uno de los ponentes invitados en la 2ª edición del Meetup Agibank"
slug: "meetup-agibank-dados-infinity6"
language: "es"
type: "i6 on Media"
date: "2026-02-26"
updated_at: "2026-11-17"
excerpt: "La 2ª edición del Meetup Agibank promovió un encuentro relevante sobre datos, inteligencia artificial y sistemas escalables, reuniendo a profesionales para el intercambio de experiencias, networking y discusión técnica aplicada."
cover_image: "/insights-assets/fa6019bd64b6aeb5.png"
external_url: "https://www.linkedin.com/feed/update/urn:li:activity:7433179113617559553/"
share_image: "/insights-assets/share-7cadd3fd8b310ba2.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,tn=`---
id: "f16b555d-6e0f-4e67-bb62-a044782deac9"
title: "infinity6 é um dos palestrantes convidados na 2ª edição do Meetup Agibank"
slug: "meetup-agibank-dados-infinity6"
language: "pt"
type: "i6 on Media"
date: "2026-02-26"
updated_at: "2026-11-17"
excerpt: "A 2ª edição do Meetup Agibank promoveu um encontro relevante sobre dados, inteligência artificial e sistemas escaláveis, reunindo profissionais para troca de experiências, networking e discussão técnica aplicada."
cover_image: "/insights-assets/19ac3958bbffefdc.png"
external_url: "https://www.linkedin.com/feed/update/urn:li:activity:7433179113617559553/"
share_image: "/insights-assets/share-c4d6bae1cdb549dd.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,nn=`---
id: "89611b45-9de4-4e96-af52-838954ab48d6"
title: "infinity6 is one of the guest speakers at the 2nd edition of the Agibank Meetup."
slug: "meetup-agibank-data-infinity6"
language: "en"
type: "i6 on Media"
date: "2026-02-26"
updated_at: "2026-11-17"
excerpt: "The 2nd edition of the Agibank Meetup promoted a relevant meeting about data, artificial intelligence, and scalable systems, bringing together professionals for the exchange of experiences, networking, and applied technical discussion."
cover_image: "/insights-assets/f6b27617f6d137d4.png"
external_url: "https://www.linkedin.com/feed/update/urn:li:activity:7433179113617559553/"
share_image: "/insights-assets/share-85bc27bf6ba31e31.jpg"
featured: false
gated: false
is_default: false
cta_form: false
format: html
---

`,rn=`---
id: "0a2ff15c-511b-4ac4-88ed-a59f3edc19f5"
title: "Intent signals: turning behavior into conversion"
slug: "sinais-de-intencao-ia-preditiva"
language: "en"
type: "i6 Blog"
date: "2026-08-28"
updated_at: "2026-11-24"
excerpt: "Your client may not say they intend to buy. But they are already leaving clues."
cover_image: "/insights-assets/e998680d34dde990.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Marketing Manager, infinity6"
writer_image_key: "/insights-assets/94b71f9ef7dbad20.webp"
cta_form_title: "Fale com a infinity6 e realize um backtest gratuito"
cta_form_subtitle: "Descubra onde sua empresa está perdendo dinheiro."
cta_form_text: "Descubra onde sua empresa está perdendo dinheiro."
related_product: "relevance"
share_image: "/insights-assets/share-d1a485e0234a9076.jpg"
meta_title: "Sinais de intenção: transformando comportamento em conversão"
meta_description: "Aprenda a identificar sinais de intenção para antecipar o comportamento do consumidor e aumentar suas taxas de conversão com IA preditiva."
direct_answer: "Sinais de intenção são comportamentos e contextos que revelam a probabilidade de um cliente realizar uma compra ou contratar um serviço. Eles permitem que empresas ajam de forma preditiva, oferecendo a abordagem correta no momento ideal para converter oportunidades antes que desapareçam."
keywords: ["propensao de compra", "inteligencia artificial", "comportamento do consumidor", "predicao de vendas", "jornada do cliente", "marketing preditivo", "taxa de conversao"]
theme: "propensao-conversao"
theme_label: "Conversion Propensity"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p>A specific search. Returning to the same page. Comparing products. Checking price or availability. Separately, each behavior says little. Together and in the right context, they reveal an undeclared intention — and an opportunity that can disappear quickly.</p>
<blockquote>
<p><strong>Intent signals</strong> are behaviors and contexts that indicate the probability of a customer buying, subscribing, or responding to an offer. For technology companies, financial institutions, and consumer goods industries, the challenge is to interpret them while there is still time to influence the decision.</p>
</blockquote>
<h2>The consumer no longer follows a predictable funnel</h2>
<p>Discovery, comparison, and decision-making can now happen in the same environment. According to Google, Search and YouTube are present in 84% of journeys where Brazilians discovered a new brand, product, or retailer. In AI Mode, queries are, on average, three times longer, which suggests that people bring more context to their research. <a href="https://business.google.com/br/think/consumer-insights/empowered-customer-report/" target="_blank" rel="noopener noreferrer">Source: Google</a></p>
<p>Purchase intent changes throughout the journey. Two people may click on the same product: one needs installment plans, while the other is ready to buy at the advertised price.</p>
<p>Propensity models can identify these signals with aggregated data and behavioral variables, using only what is necessary for a defined purpose. In regulated sectors, it is also important to explain what led to each recommendation.</p>
<h2>The isolated signal is not enough. Combination is what generates intelligence</h2>
<p>The most valuable signals combine:</p>
<ol>
<li><strong>Recent behavior</strong>: searches, comparisons, abandonments, and returns.</li>
<li><strong>Context</strong>: channel, category, occasion, price, inventory, and timing.</li>
<li><strong>Actionability</strong>: financial condition, credit, availability, and necessary incentive.</li>
</ol>
<p>According to <a href="https://www.meioemensagem.com.br/marketing/black-friday-81-dos-brasileiros-querem-incentivos-nas-compras" target="_blank" rel="noopener noreferrer">Meio &amp; Mensagem</a>, for Black Friday 2026, 48% of consumers who intended to buy already had a set list and 44% had started researching prices. At the same time, 51% had their income committed.</p>
<p>The intention existed, but the conversion still depended on the right condition.</p>
<p>On Father’s Day, <a href="https://www.serasaexperian.com.br/sala-de-imprensa/servicos-de-marketing/consumidor-mais-propenso-a-comprar-no-dia-dos-pais-e-3-vezes-mais-sensivel-a-descontos-que-a-media-dos-brasileiros-revela-serasa-experian/" target="_blank" rel="noopener noreferrer">Serasa Experian</a> identified 11.7 million Brazilians with a higher propensity to buy. Of these, 57.8% were discount hunters — three times the average — even though 26.9% had an income above R$ 8,000.</p>
<p>Income and intent, alone, do not reveal which offer will be most efficient.</p>
<h2>What intent signals change in each market</h2>
<p>In <strong>technology</strong>, recurring use, price checking, and integrations or a drop in engagement can indicate a propensity for upgrades, cross-selling, or churn.</p>
<p>In the <strong>financial market</strong>, simulations, transactions, affinities, and responses to campaigns help identify who might take out credit, insurance, investments, or other products — and which argument to use.</p>
<p>In <strong>consumer goods</strong>, searches, sell-out, recurrence, price, availability, and seasonality anticipate purchases and shifts in demand by SKU, region, or POS (point of sale). The signal guides marketing, assortment, supply, and pricing.</p>
<p>In all these sectors, the gain lies in transforming signals into decisions: <strong>who to activate, when, with which offer, channel, and incentive</strong>.</p>
<h2>How infinity6 transforms signals into predictive decisions</h2>
<p>infinity6 connects navigation, search, purchase, cart, channel, product, price, inventory, context, and history to identify undeclared intentions and recommend the next best action.</p>
<ul>
<li>The <strong>i6 RecSys</strong> calculates propensity, affinity, abandonment risk, and cross-sell or up-sell opportunities — including for anonymous traffic.</li>
<li>The <strong>i6 ElasticPrice</strong> distinguishes those who need an incentive from those who would buy at full price, calibrating discounts, bundles, or value arguments based on elasticity and margin.</li>
<li>The <strong>i6 Previsio</strong> connects behavior to future demand to guide inventory, product mix, and supply.</li>
<li>The <strong>i6 Signal</strong> brings explainable recommendations to CRM, e-commerce, apps, WhatsApp, media, POS, or sales teams.</li>
</ul>
<p>In projects already carried out, this approach generated:</p>
<ul>
<li>12 times more conversion in campaigns;</li>
<li>57% reduction in messaging costs;</li>
<li>40% incremental revenue with predictive curation in fashion retail;</li>
<li>23% increase in average ticket per POS.</li>
</ul>
<p><a href="https://infinity6.ai/pt/solutions#territory-growth" target="_blank" rel="noopener noreferrer">Get to know infinity6's Growth &amp; Consumer Intelligence solution</a>.</p>
<p><strong>Are you ready to transform intent signals into revenue, margin, and commercial efficiency?</strong></p>
`,an=`---
id: "2266afa2-6b2e-44ac-935e-287ebdef035b"
title: "Señales de intención: transformando el comportamiento en conversión"
slug: "sinais-de-intencao-ia-preditiva"
language: "es"
type: "i6 Blog"
date: "2026-08-28"
updated_at: "2026-11-24"
excerpt: "Es posible que su cliente no diga que pretende comprar. Pero ya está dejando pistas."
cover_image: "/insights-assets/e885effccc81300a.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Marketing Manager, infinity6"
writer_image_key: "/insights-assets/94b71f9ef7dbad20.webp"
cta_form_title: "Fale com a infinity6 e realize um backtest gratuito"
cta_form_subtitle: "Descubra onde sua empresa está perdendo dinheiro."
cta_form_text: "Descubra onde sua empresa está perdendo dinheiro."
related_product: "relevance"
share_image: "/insights-assets/share-3bab9887167e0ff7.jpg"
meta_title: "Sinais de intenção: transformando comportamento em conversão"
meta_description: "Aprenda a identificar sinais de intenção para antecipar o comportamento do consumidor e aumentar suas taxas de conversão com IA preditiva."
direct_answer: "Sinais de intenção são comportamentos e contextos que revelam a probabilidade de um cliente realizar uma compra ou contratar um serviço. Eles permitem que empresas ajam de forma preditiva, oferecendo a abordagem correta no momento ideal para converter oportunidades antes que desapareçam."
keywords: ["propensao de compra", "inteligencia artificial", "comportamento do consumidor", "predicao de vendas", "jornada do cliente", "marketing preditivo", "taxa de conversao"]
theme: "propensao-conversao"
theme_label: "Conversion Propensity"
read_time: 4
featured: false
gated: false
is_default: false
cta_form: true
format: html
---
<p>Una búsqueda específica. El retorno a la misma página. La comparación entre productos. La consulta sobre el precio o la disponibilidad. Por separado, cada comportamiento dice poco. En conjunto y en el contexto adecuado, revelan una intención aún no declarada —y una oportunidad que puede desaparecer rápidamente.</p>
<blockquote>
<p>Las <strong>señales de intención</strong> son comportamientos y contextos que indican la probabilidad de que un cliente compre, contrate o responda a una oferta. Para las empresas de tecnología, instituciones financieras e industrias de bienes de consumo, el desafío es interpretarlas mientras aún hay tiempo para influir en la decisión.</p>
</blockquote>
<h2>El consumidor ya no sigue un embudo predecible</h2>
<p>El descubrimiento, la comparación y la decisión ya pueden suceder en el mismo entorno. Según Google, la Búsqueda y YouTube están presentes en el 84% de los viajes en los que los brasileños descubrieron una nueva marca, producto o minorista. En el Modo IA, las consultas son, en promedio, tres veces más largas, lo que sugiere que las personas aportan más contexto a la búsqueda. <a href="https://business.google.com/br/think/consumer-insights/empowered-customer-report/" target="_blank" rel="noopener noreferrer">Fuente: Google</a></p>
<p>La intención de compra cambia a lo largo del viaje. Dos personas pueden hacer clic en el mismo producto: una necesita financiamiento a plazos, mientras que la otra ya está lista para comprar al precio anunciado.</p>
<p>Los modelos de propensión pueden identificar estas señales con datos agregados y variables conductuales, usando solo lo necesario para una finalidad definida. En sectores regulados, también es importante explicar qué llevó a cada recomendación.</p>
<h2>La señal aislada no basta. La combinación es lo que genera inteligencia</h2>
<p>Las señales más valiosas combinan:</p>
<ol>
<li><strong>Comportamiento reciente</strong>: búsquedas, comparaciones, abandonos y retornos.</li>
<li><strong>Contexto</strong>: canal, categoría, ocasión, precio, inventario y momento.</li>
<li><strong>Capacidad de acción</strong>: condición financiera, crédito, disponibilidad e incentivo necesario.</li>
</ol>
<p>De acuerdo con <a href="https://www.meioemensagem.com.br/marketing/black-friday-81-dos-brasileiros-querem-incentivos-nas-compras" target="_blank" rel="noopener noreferrer">Meio &amp; Mensagem</a>, para el Black Friday de 2026, el 48% de los consumidores que pretendían comprar ya tenían una lista definida y el 44% había comenzado a investigar precios. Al mismo tiempo, el 51% tenía sus ingresos comprometidos.</p>
<p>La intención existía, pero la conversión aún dependía de la condición correcta.</p>
<p>En el Día del Padre, <a href="https://www.serasaexperian.com.br/sala-de-imprensa/servicos-de-marketing/consumidor-mais-propenso-a-comprar-no-dia-dos-pais-e-3-vezes-mais-sensivel-a-descontos-que-a-media-dos-brasileiros-revela-serasa-experian/" target="_blank" rel="noopener noreferrer">Serasa Experian</a> identificó a 11,7 millones de brasileños con mayor propensión de compra. De ellos, el 57,8% eran cazadores de ofertas —tres veces el promedio—, aunque el 26,9% tuviera ingresos superiores a los 8 mil reales.</p>
<p>Los ingresos y la intención, por sí solos, no revelan qué oferta será más eficiente.</p>
<h2>Lo que las señales de intención cambian en cada mercado</h2>
<p>En <strong>tecnología</strong>, el uso recurrente, la consulta de precios e integraciones, o una caída en el compromiso pueden indicar propensión a una mejora (upgrade), venta cruzada (cross-sell) o deserción (churn).</p>
<p>En el <strong>mercado financiero</strong>, las simulaciones, movimientos, afinidades y respuestas a campañas ayudan a identificar quién puede contratar crédito, seguros, inversiones u otro producto —y qué argumento utilizar.</p>
<p>En <strong>bienes de consumo</strong>, las búsquedas, el sell-out, la recurrencia, el precio, la disponibilidad y la estacionalidad anticipan compras y cambios en la demanda por SKU, región o punto de venta (PDV). La señal orienta el marketing, el surtido, el abastecimiento y la fijación de precios (pricing).</p>
<p>En todos estos sectores, la ganancia está en transformar señales en decisiones: <strong>a quién activar, cuándo, con qué oferta, canal e incentivo</strong>.</p>
<h2>Cómo infinity6 transforma señales en decisiones predictivas</h2>
<p>infinity6 conecta la navegación, búsqueda, compra, carrito, canal, producto, precio, inventario, contexto e historial para identificar intenciones no declaradas y recomendar la siguiente mejor acción.</p>
<ul>
<li>El <strong>i6 RecSys</strong> calcula la propensión, afinidad, riesgo de abandono y oportunidades de cross-sell o up-sell —incluso para tráfico anónimo.</li>
<li>El <strong>i6 ElasticPrice</strong> distingue a quien necesita un incentivo de quien compraría a precio completo, calibrando el descuento, paquete o argumento de valor basado en la elasticidad y el margen.</li>
<li>El <strong>i6 Previsio</strong> conecta el comportamiento con la demanda futura para orientar el inventario, el mix y el abastecimiento.</li>
<li>El <strong>i6 Signal</strong> lleva recomendaciones explicables al CRM, e-commerce, aplicación, WhatsApp, medios, punto de venta o equipo comercial.</li>
</ul>
<p>En proyectos ya realizados, este enfoque generó:</p>
<ul>
<li>12 veces más conversión en campañas;</li>
<li>reducción del 57% en los costos de mensajería;</li>
<li>ingresos incrementales del 40% con curaduría predictiva en el sector minorista de moda;</li>
<li>aumento del 23% en el ticket promedio por punto de venta.</li>
</ul>
<p><a href="https://infinity6.ai/pt/solutions#territory-growth" target="_blank" rel="noopener noreferrer">Conozca la solución de Crecimiento e Inteligencia del Consumidor de infinity6</a>.</p>
<p><strong>¿Está listo para transformar señales de intención en ingresos, margen y eficiencia comercial?</strong></p>
`,on=`---
id: "d6b57dca-ef57-43aa-8a34-fd17693da292"
title: "Sinais de intenção: transformando comportamento em conversão"
slug: "sinais-de-intencao-ia-preditiva"
language: "pt"
type: "i6 Blog"
date: "2026-08-28"
updated_at: "2026-11-24"
excerpt: "Seu cliente pode não dizer que pretende comprar. Mas ele já está deixando pistas."
cover_image: "/insights-assets/e645720df9be61eb.jpg"
writer_name: "Bruna Paris Mainente"
writer_role: "Gerente de Marketing Sr., infinity6"
writer_image_key: "/insights-assets/94b71f9ef7dbad20.webp"
cta_form_title: "Fale com a infinity6 e realize um backtest gratuito"
cta_form_subtitle: "Descubra onde sua empresa está perdendo dinheiro."
cta_form_text: "Descubra onde sua empresa está perdendo dinheiro."
related_product: "relevance"
share_image: "/insights-assets/share-bf14c39893bd2d7e.jpg"
meta_title: "Sinais de intenção: transformando comportamento em conversão"
meta_description: "Aprenda a identificar sinais de intenção para antecipar o comportamento do consumidor e aumentar suas taxas de conversão com IA preditiva."
direct_answer: "Sinais de intenção são comportamentos e contextos que revelam a probabilidade de um cliente realizar uma compra ou contratar um serviço. Eles permitem que empresas ajam de forma preditiva, oferecendo a abordagem correta no momento ideal para converter oportunidades antes que desapareçam."
keywords: ["propensao de compra", "inteligencia artificial", "comportamento do consumidor", "predicao de vendas", "jornada do cliente", "marketing preditivo", "taxa de conversao"]
theme: "propensao-conversao"
theme_label: "Propensão de conversão"
read_time: 4
featured: false
gated: false
is_default: true
cta_form: true
format: html
---
<p>Uma busca específica. O retorno à mesma página. A comparação entre produtos. A consulta ao preço ou à disponibilidade. Separadamente, cada comportamento diz pouco. Em conjunto e no contexto certo, revelam uma intenção ainda não declarada — e uma oportunidade que pode desaparecer rapidamente.</p>
<blockquote>
<p><strong>Sinais de intenção</strong> são comportamentos e contextos que indicam a probabilidade de um cliente comprar, contratar ou responder a uma oferta. Para empresas de tecnologia, instituições financeiras e indústrias de bens de consumo, o desafio é interpretá-los enquanto ainda existe tempo para influenciar a decisão.</p>
</blockquote>
<h2>O consumidor não segue mais um funil previsível</h2>
<p>Descoberta, comparação e decisão já podem acontecer no mesmo ambiente. Segundo o Google, a Busca e o YouTube estão presentes em 84% das jornadas em que brasileiros descobriram uma nova marca, produto ou varejista. No Modo IA, as consultas são, em média, três vezes mais longas, o que sugere que as pessoas trazem mais contexto para a pesquisa. <a href="https://business.google.com/br/think/consumer-insights/empowered-customer-report/" target="_blank" rel="noopener noreferrer">Fonte: Google</a></p>
<p>A intenção de compra muda ao longo da jornada. Duas pessoas podem clicar no mesmo produto: uma precisa de parcelamento, enquanto a outra já está pronta para comprar pelo preço anunciado.</p>
<p>Modelos de propensão podem identificar esses sinais com dados agregados e variáveis comportamentais, usando apenas o necessário para uma finalidade definida. Em setores regulados, também é importante explicar o que levou a cada recomendação.</p>
<h2>O sinal isolado não basta. A combinação é o que gera inteligência</h2>
<p>Os sinais mais valiosos combinam:</p>
<ol>
<li><strong>Comportamento recente</strong>: buscas, comparações, abandonos e retornos.</li>
<li><strong>Contexto</strong>: canal, categoria, ocasião, preço, estoque e momento.</li>
<li><strong>Capacidade de ação</strong>: condição financeira, crédito, disponibilidade e incentivo necessário.</li>
</ol>
<p>De acordo com o <a href="https://www.meioemensagem.com.br/marketing/black-friday-81-dos-brasileiros-querem-incentivos-nas-compras" target="_blank" rel="noopener noreferrer">Meio &amp; Mensagem</a>, para a Black Friday de 2026, 48% dos consumidores que pretendiam comprar já tinham uma lista definida e 44% haviam começado a pesquisar preços. Ao mesmo tempo, 51% estavam com a renda comprometida.</p>
<p>A intenção existia, mas a conversão ainda dependia da condição certa. </p>
<p>No Dia dos Pais, a <a href="https://www.serasaexperian.com.br/sala-de-imprensa/servicos-de-marketing/consumidor-mais-propenso-a-comprar-no-dia-dos-pais-e-3-vezes-mais-sensivel-a-descontos-que-a-media-dos-brasileiros-revela-serasa-experian/" target="_blank" rel="noopener noreferrer">Serasa Experian</a> identificou 11,7 milhões de brasileiros com maior propensão de compra. Desses, 57,8% eram caçadores de descontos — três vezes a média —, embora 26,9% tivessem renda acima de R$ 8 mil.</p>
<p>Renda e intenção, sozinhas, não revelam qual oferta será mais eficiente.</p>
<h2>O que os sinais de intenção mudam em cada mercado</h2>
<p>Em <strong>tecnologia</strong>, uso recorrente, consulta a preços e integrações ou queda de engajamento podem indicar propensão de upgrade, cross-sell ou churn.</p>
<p>No <strong>mercado financeiro</strong>, simulações, movimentações, afinidades e respostas a campanhas ajudam a identificar quem pode contratar crédito, seguro, investimento ou outro produto — e qual argumento usar.</p>
<p>Em <strong>bens de consumo</strong>, buscas, sell-out, recorrência, preço, disponibilidade e sazonalidade antecipam compras e mudanças de demanda por SKU, região ou PDV. O sinal orienta marketing, sortimento, abastecimento e pricing.</p>
<p>Em todos esses setores, o ganho está em transformar sinais em decisão: <strong>quem ativar, quando, com qual oferta, canal e incentivo</strong>.</p>
<h2>Como a infinity6 transforma sinais em decisões preditivas</h2>
<p>A infinity6 conecta navegação, busca, compra, carrinho, canal, produto, preço, estoque, contexto e histórico para identificar intenções não declaradas e recomendar a próxima melhor ação.</p>
<ul>
<li>O <strong>i6 RecSys</strong> calcula propensão, afinidade, risco de abandono e oportunidades de cross-sell ou up-sell — inclusive para tráfego anônimo.</li>
<li>O <strong>i6 ElasticPrice</strong> distingue quem precisa de incentivo de quem compraria a preço cheio, calibrando desconto, bundle ou argumento de valor com base em elasticidade e margem.</li>
<li>O <strong>i6 Previsio</strong> conecta comportamento à demanda futura para orientar estoque, mix e abastecimento. </li>
<li>O <strong>i6 Signal</strong> leva recomendações explicáveis ao CRM, e-commerce, app, WhatsApp, mídia, PDV ou time comercial.</li>
</ul>
<p>Em projetos já realizados, essa abordagem gerou:</p>
<ul>
<li>12 vezes mais conversão em campanhas;</li>
<li>redução de 57% nos custos de mensageria;</li>
<li>receita incremental de 40% com curadoria preditiva no varejo fashion;</li>
<li>aumento de 23% no ticket médio por PDV.</li>
</ul>
<p><a href="https://infinity6.ai/pt/solutions#territory-growth" target="_blank" rel="noopener noreferrer">Conheça a solução de Crescimento &amp; Inteligência de Consumidor da infinity6</a>.</p>
<p><strong>Você está pronto para transformar sinais de intenção em receita, margem e eficiência comercial?</strong></p>
`,sn={url:`/media/assets-v1/357f3b8a-a6cd-4189-b5f6-8a1f406ca158/blog-cover-assortment.jpg`},cn={url:`/media/assets-v1/f5c29ec1-8900-47ef-b84b-6069192808fa/blog-cover-forecast.jpg`},ln={url:`/media/assets-v1/7865821b-6f11-4cef-a86e-b47d40b13dd2/blog-cover-pricing.jpg`},un={url:`/media/assets-v1/cb4825bc-633a-4b91-9870-f52c6fb38a60/blog-cover-recommendation.jpg`},dn={url:`/media/assets-v1/b204822e-9584-42f5-87f6-3d8e53135c9c/media-logo-cadencia.png`},fn={url:`/media/assets-v1/2e1be98c-f99d-422b-b93f-51dc8d2a723b/media-logo-canal-vitrine.png`},pn={url:`/media/assets-v1/23cc01c2-ade4-4564-96ae-ac09e80e2fce/media-logo-mercado-vivo.png`},mn={url:`/media/assets-v1/6bbf6a40-956f-4e47-aaa6-b79edd2d276d/media-logo-pauta-varejo.png`},hn={url:`/media/assets-v1/dd9996e7-3b8a-47f9-ad28-5a0c63ad1ef4/media-logo-rede-giro.png`},gn=[`i6 Article`,`i6 Blog`,`i6 on Media`,`i6 eBook`,`i6 Social`],_n=[`i6 Article`,`i6 Blog`],vn=[`i6 on Media`,`i6 Social`],yn={"blog-cover-forecast":cn.url,"blog-cover-assortment":sn.url,"blog-cover-pricing":ln.url,"blog-cover-recommendation":un.url,"media-logo-mercado-vivo":pn.url,"media-logo-pauta-varejo":mn.url,"media-logo-cadencia":dn.url,"media-logo-rede-giro":hn.url,"media-logo-canal-vitrine":fn.url};function bn(e){if(e)return/^https?:\/\//.test(e)||e.startsWith(`/`)?e:yn[e]}function xn(e){return e.startsWith(`en`)?`en`:e.startsWith(`es`)?`es`:`pt`}var Sn=[`pt`,`en`,`es`];function Cn(e){return typeof e==`string`&&Sn.includes(e)}function wn(e){return e===`en`?`en-US`:e===`es`?`es-ES`:`pt-BR`}function Tn(e){let t=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e.trim());if(!t)return{data:{},body:e};let[,n,r=``]=t,i={};for(let e of(n??``).split(/\r?\n/)){let t=e.trim();if(!t||t.startsWith(`#`))continue;let n=t.indexOf(`:`);if(n===-1)continue;let r=t.slice(0,n).trim(),a=t.slice(n+1).trim();r&&(i[r]=En(a))}return{data:i,body:r}}function En(e){if(e===``||e===`null`||e===`~`)return null;if(e===`true`)return!0;if(e===`false`)return!1;if(e.startsWith(`[`)&&e.endsWith(`]`))return e.slice(1,-1).split(`,`).map(e=>Dn(e.trim())).filter(e=>e.length>0);let t=Dn(e);return t===e?/^-?\d+(\.\d+)?$/.test(e)?Number(e):e:t}function Dn(e){if(e.length>=2&&e.startsWith(`"`)&&e.endsWith(`"`))try{return JSON.parse(e)}catch{return e.slice(1,-1)}return e.length>=2&&e.startsWith(`'`)&&e.endsWith(`'`)?e.slice(1,-1):e}function On(e){if(!e)return;let t=e.replace(/`{1,3}[^`]*`{1,3}/g,` `).replace(/!\[[^\]]*\]\([^)]*\)/g,` `).replace(/\[([^\]]*)\]\([^)]*\)/g,`$1`).replace(/^#{1,6}\s+/gm,``).replace(/[*_~>]/g,``).replace(/\s+/g,` `).trim();return t.length>0?t:void 0}var kn=Object.assign({"/src/content/insights/ai-pricing-ecommerce-margem-giro-conversao.en.md":Tt,"/src/content/insights/ai-pricing-ecommerce-margem-giro-conversao.es.md":Et,"/src/content/insights/ai-pricing-ecommerce-margem-giro-conversao.pt.md":Dt,"/src/content/insights/blog-seu-visitante-anonimo-disse-o-que-quer.en.md":Ot,"/src/content/insights/blog-seu-visitante-anonimo-disse-o-que-quer.es.md":kt,"/src/content/insights/blog-seu-visitante-anonimo-disse-o-que-quer.pt.md":At,"/src/content/insights/como-evitar-ruptura-e-excesso-de-estoque-no-varejo-com-ia.en.md":jt,"/src/content/insights/como-evitar-ruptura-e-excesso-de-estoque-no-varejo-com-ia.es.md":Mt,"/src/content/insights/como-evitar-ruptura-e-excesso-de-estoque-no-varejo-com-ia.pt.md":Nt,"/src/content/insights/curadoria-moda-receita-incremental-ia.pt.md":Pt,"/src/content/insights/efficiency-applied-anticipate-demand-infinity6.en.md":Ft,"/src/content/insights/eficiencia-ia-aplicada-antecipar-demanda.es.md":It,"/src/content/insights/eficiencia-ia-aplicada-antecipar-demanda.pt.md":Lt,"/src/content/insights/ia-preditiva-para-ecommerce-5-erros.en.md":Rt,"/src/content/insights/ia-preditiva-para-ecommerce-5-erros.es.md":zt,"/src/content/insights/ia-preditiva-para-ecommerce-5-erros.pt.md":Bt,"/src/content/insights/marketplace-farmacia-mix-sortimento-ia.pt.md":Vt,"/src/content/insights/media-cnn-infinity6.en.md":Ht,"/src/content/insights/media-cnn-infinity6.es.md":Ut,"/src/content/insights/media-cnn-infinity6.pt.md":Wt,"/src/content/insights/media-mapa-ia-brasil-2026.en.md":Gt,"/src/content/insights/media-mapa-ia-brasil-2026.es.md":Kt,"/src/content/insights/media-mapa-ia-brasil-2026.pt.md":qt,"/src/content/insights/media-neofeed-everton-gago-brazilian-ai.en.md":Jt,"/src/content/insights/media-neofeed-everton-gago-ia-brasileira.es.md":Yt,"/src/content/insights/media-neofeed-everton-gago-ia-brasileira.pt.md":Xt,"/src/content/insights/media-performaqpod-cbn-campinas.en.md":Zt,"/src/content/insights/media-performaqpod-cbn-campinas.es.md":Qt,"/src/content/insights/media-performaqpod-cbn-campinas.pt.md":$t,"/src/content/insights/meetup-agibank-dados-infinity6.es.md":en,"/src/content/insights/meetup-agibank-dados-infinity6.pt.md":tn,"/src/content/insights/meetup-agibank-data-infinity6.en.md":nn,"/src/content/insights/sinais-de-intencao-ia-preditiva.en.md":rn,"/src/content/insights/sinais-de-intencao-ia-preditiva.es.md":an,"/src/content/insights/sinais-de-intencao-ia-preditiva.pt.md":on});function An(e){return typeof e==`string`&&gn.includes(e)}function jn(e){return(e.split(`/`).pop()??``).replace(/\.md$/,``).replace(/[.-](pt|en|es)$/,``)}function z(e,t){return t?{[e]:t}:{}}function B(e,t){let n=e[t];return typeof n==`string`&&n.length>0?n:void 0}function Mn(e,t){if(!(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e)||Number.isNaN(Date.parse(e))))return e>=t?e:void 0}function Nn(e,t){let{data:n,body:r}=Tn(t),i=B(n,`title`),a=B(n,`language`),o=a===`en`||a===`pt`||a===`es`?a:null,s=B(n,`date`),c=n.type,l=An(c)?c:null;if(!i||!o||!s||!l)return null;let u=n.tags,d=Array.isArray(u)?u:[],f=On(B(n,`excerpt`)),p=B(n,`cover_image`),m=n.read_time,h=B(n,`theme`),g=B(n,`theme_label`),_=B(n,`external_url`),v=B(n,`format`)===`html`?`html`:`markdown`;return{...z(`id`,B(n,`id`)),slug:B(n,`slug`)??jn(e),title:i,language:o,type:l,date:s,...z(`updatedAt`,Mn(B(n,`updated_at`),s)),...f?{excerpt:f}:{},...p?{coverImage:p}:{},...z(`shareImage`,B(n,`share_image`)),...typeof m==`number`?{readTime:m}:{},isDefault:n.is_default===!0,featured:n.featured===!0,gated:n.gated===!0,...h?{theme:h}:{},...g?{themeLabel:g}:{},tags:d,..._?{externalUrl:_}:{},format:v,body:r.trim(),...z(`writerName`,B(n,`writer_name`)),...z(`writerRole`,B(n,`writer_role`)),...z(`writerImage`,B(n,`writer_image_key`)),ctaForm:n.cta_form===!0,...z(`ctaFormTitle`,B(n,`cta_form_title`)),...z(`ctaFormSubtitle`,B(n,`cta_form_subtitle`)),...z(`ctaFormText`,B(n,`cta_form_text`)),...z(`relatedProduct`,B(n,`related_product`)),...z(`assetUrl`,B(n,`asset_url`)),...z(`metaTitle`,B(n,`meta_title`)),...z(`metaDescription`,B(n,`meta_description`)),...z(`directAnswer`,B(n,`direct_answer`)),keywords:Array.isArray(n.keywords)?n.keywords:[]}}var Pn=Object.entries(kn).map(([e,t])=>Nn(e,t)).filter(e=>e!==null).sort((e,t)=>e.date<t.date?1:e.date>t.date?-1:0);function Fn(e,t){return Pn.filter(n=>t.includes(n.type)&&n.language===e)}function In(e,t,n=gn){return Pn.find(r=>r.slug===t&&n.includes(r.type)&&r.language===e)}function Ln(e){return e.find(e=>e.isDefault)??e[0]}function Rn(e){return e.themeLabel??e.theme}function zn(t){let n=t.split(`/`).filter(Boolean)[0];return Cn(n)?wn(n):e}function Bn(e){return e.startsWith(`en`)?`en`:e.startsWith(`es`)?`es`:`pt`}function Vn(e,t){let n=e.split(`/`).filter(Boolean),r=n.length>0&&Cn(n[0])?n.slice(1).join(`/`):n.join(`/`);return`/${t}${r?`/${r}`:``}`}function Hn(e){let t=e.search(/[?#]/),n=t===-1?e:e.slice(0,t),r=t===-1?``:e.slice(t);return`${n.endsWith(`/`)?n:`${n}/`}${r}`}function Un(e,t){return e===`pt`&&t===``?`/`:Hn(`/${e}${t}`)}function Wn(e,t){return[...[`pt`,`en`,`es`].map(n=>({rel:`alternate`,hrefLang:n,href:`${e}${Un(n,t)}`})),{rel:`alternate`,hrefLang:`x-default`,href:`${e}${Un(`pt`,t)}`}]}var Gn=[`assortment`,`forecasting`,`pricing`,`relevance`,`targeting`],Kn=[`assortment`,`forecasting`,`pricing`,`relevance`,`targeting`],qn=new Set(Gn);function Jn(e){return qn.has(e)}function Yn(e){return e===`production`?`production`:`test`}var Xn=Yn({BASE_URL:`/`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,TSS_DEV_SERVER:`false`,TSS_DEV_SSR_STYLES_BASEPATH:`/`,TSS_DEV_SSR_STYLES_ENABLED:`true`,TSS_DISABLE_CSRF_MIDDLEWARE_WARNING:`false`,TSS_INLINE_CSS_ENABLED:`false`,TSS_ROUTER_BASEPATH:``,TSS_SERVER_FN_BASE:`/_serverFn/`,VITE_APP_ORIGIN:`https://app.infinity6.ai`,VITE_I6_ENV:`test`,VITE_PUBLISH_TARGET:`pages`}.VITE_I6_ENV),Zn={test:`https://decsuite.sandbox.rs.infinity6.ai`,production:`https://decsuite.app.rs.infinity6.ai`}[Xn],Qn={test:`https://dev.app.infinity6.ai/#home`,production:`https://app.infinity6.ai/#home`};function $n(e=Xn){return`${Qn[e]}?origem=checkout`}var er=`campaign_state`,tr=`i6ds_campaign_state`,nr={test:`CAESAXMaAXMilwFnSgX21qEGM3PdMlLd9b-HwTuALPte-Lz4ArlkLvVgQDColc1mz59VvNvYXKnfoGkwX7OzN5zb8oSrdNs124bLpD0CRA7tI0bukbmPvycJyS6He_JF6fv3Ykpnz8TVzoSeTJVkgnyGXRhyk9u-rofIZJJEtK8jiiJ9der0tILro8uu6l0SkivaDV9R1hW_MMdLj8OBe1e1`,production:``},rr=/^[A-Za-z0-9+/_-]+={0,2}$/;function ir(e){return typeof e==`string`&&e.length>0&&e.length<=2048&&rr.test(e)&&!/\s/.test(e)}function ar(e){if(typeof window>`u`)return;let t=new URLSearchParams(e).get(`campaign_state`)?.replace(/ /g,`+`)??null;if(ir(t))try{window.sessionStorage.setItem(tr,t)}catch{}}function or(e){let t=e.startsWith(`?`)?e.slice(1):e;if(!t)return null;let n=t.split(`&`),r=n.filter(e=>{let t=e.split(`=`,1)[0]??``;try{return decodeURIComponent(t.replace(/\+/g,` `))!==er}catch{return!0}});if(r.length===n.length)return null;let i=r.filter(e=>e!==``).join(`&`);return i?`?${i}`:``}function sr(){if(typeof window>`u`)return;let{pathname:e,search:t,hash:n}=window.location;ar(t);let r=or(t);if(r!==null)try{window.history.replaceState(window.history.state,``,`${e}${r}${n}`)}catch{}}function cr(e=Xn){let t=nr[e];return ir(t)?t:null}function lr(e=Xn){if(typeof window>`u`)return cr(e);try{let t=window.sessionStorage.getItem(tr);return ir(t)?t:cr(e)}catch{return cr(e)}}var ur=[`chatgpt`,`claude`,`perplexity`,`gemini`,`copilot`,`grok`,`deepseek`,`meta_ai`,`none`],dr=e=>typeof e==`string`&&ur.includes(e),fr=[[`chatgpt`,[`chatgpt.com`,`chat.openai.com`]],[`claude`,[`claude.ai`]],[`perplexity`,[`perplexity.ai`]],[`gemini`,[`gemini.google.com`,`bard.google.com`]],[`copilot`,[`copilot.microsoft.com`,`edgeservices.bing.com`]],[`grok`,[`grok.com`]],[`deepseek`,[`chat.deepseek.com`]],[`meta_ai`,[`meta.ai`]]],pr=/^\/(chat|copilot)(\/|$)/i,mr=/^[a-z0-9.-]+$/,hr=(e,t)=>e===t||e.endsWith(`.${t}`);function gr(e){for(let[t,n]of fr)if(n.some(t=>hr(e,t)))return t;return`none`}function _r(e){let t;try{t=new URL(e??``)}catch{return`none`}if(t.protocol!==`https:`&&t.protocol!==`http:`)return`none`;let n=t.hostname.toLowerCase(),r=gr(n);return r===`none`?hr(n,`bing.com`)&&pr.test(t.pathname)?`copilot`:`none`:r}function vr(e){let t=(e??``).trim().toLowerCase();return!t||t===`none`?`none`:ur.includes(t)?t:mr.test(t)?gr(t):`none`}function yr(e,t){try{let n=new URL(e);return n.protocol!==`https:`&&n.protocol!==`http:`||n.hostname.toLowerCase()===t.toLowerCase()?``:n.origin}catch{return``}}var V={aid:`i6ds_aid`,firstTouch:`i6ds_first_touch`,lastTouch:`i6ds_last_touch`,pages:`i6ds_pages`,session:`i6ds_session`},br=20,xr=18e5,Sr=200,Cr=[`utm_source`,`utm_medium`,`utm_campaign`,`utm_term`,`utm_content`],H=()=>typeof window<`u`&&typeof sessionStorage<`u`;function wr(){try{if(typeof crypto<`u`&&`randomUUID`in crypto)return crypto.randomUUID()}catch{}let e=new Uint8Array(16);if(typeof crypto<`u`&&typeof crypto.getRandomValues==`function`)crypto.getRandomValues(e);else for(let t=0;t<e.length;t+=1)e[t]=Math.floor(Math.random()*256);e[6]=e[6]&15|64,e[8]=e[8]&63|128;let t=Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}function U(e){if(!H())return null;try{let t=sessionStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}}function Tr(e,t){if(H())try{sessionStorage.setItem(e,JSON.stringify(t))}catch{}}function Er(e){let t=new URLSearchParams(e),n={};for(let e of Cr){let r=t.get(e);r&&(n[e]=r.slice(0,Sr))}return n}function Dr(){if(!H())return``;let e=``;try{e=sessionStorage.getItem(V.aid)??``,e||(e=wr(),sessionStorage.setItem(V.aid,e))}catch{}return e}function Or(){if(!H())return null;let e=Date.now(),t=U(V.session);return!t||e-t.last_activity>xr?t={id:wr(),started_at:e,last_activity:e}:t.last_activity=e,Tr(V.session,t),t}function kr(){if(!H())return;sr(),Dr(),Or();let e=Er(window.location.search),t=typeof document>`u`?``:document.referrer||``,n=yr(t,window.location.hostname),r=_r(t),i=new Date().toISOString(),a=Object.keys(e).length>0,o=U(V.firstTouch);if(o)a&&!o.utm_source&&Tr(V.firstTouch,{...o,...e});else{let t={...e,...n?{referrer:n.slice(0,Sr)}:{},...r===`none`?{}:{referrer_ai:r},landing_page:Mr(`${window.location.pathname}${window.location.search}`),ts:i};Tr(V.firstTouch,t)}if(a){let t={...e,...n?{referrer:n.slice(0,Sr)}:{},ts:i};Tr(V.lastTouch,t)}}var Ar=[`session_id`,er];function jr(e){let t=String(e),n=t.indexOf(`?`);if(n===-1)return t;let r=t.slice(n+1).split(`&`).filter(e=>{if(e===``)return!1;let t=e.split(`=`,1)[0]??``,n=t;try{n=decodeURIComponent(t.replace(/\+/g,` `))}catch{return!0}return!Ar.includes(n)});return r.length?`${t.slice(0,n)}?${r.join(`&`)}`:t.slice(0,n)}function Mr(e){return jr(e).slice(0,Sr)}function Nr(e){if(!H())return;Dr(),Or();let t=U(V.pages)??[];t.push({path:jr(String(e)).slice(0,Sr),ts:new Date().toISOString()}),t.length>br&&t.splice(0,t.length-br),Tr(V.pages,t)}var Pr=/^\/(?:pt|en|es)\/(?:i6-blog|i6-midia)\/([^/?]+)/;function Fr(e){return Pr.exec(e)?.[1]??``}function Ir(e){if(e===null||e<0)return``;let t=Math.round(e/1e3);return`${Math.floor(t/60)}m${t%60}s`}function Lr(){if(!H())return{};let e=U(V.firstTouch)??{},t=U(V.lastTouch)??{},n=U(V.pages)??[],r=U(V.session),i=``;for(let e=n.length-1;e>=0;--e){let t=Fr(n[e].path);if(t){i=t.slice(0,Sr);break}}return{anonymous_id:Dr(),session_id:r?.id??``,slug:i,first_touch_source:e.utm_source??``,first_touch_medium:e.utm_medium??``,first_touch_campaign:e.utm_campaign??``,first_touch_referrer:yr(e.referrer??``,window.location.hostname),first_touch_landing_page:e.landing_page??``,last_touch_source:t.utm_source??``,last_touch_medium:t.utm_medium??``,last_touch_campaign:t.utm_campaign??``,pages_viewed_count:String(n.length),journey:n.slice(-10).map(e=>e.path).join(` > `),session_duration:Ir(r?Date.now()-r.started_at:null)}}function Rr(){if(!H())return``;try{return sessionStorage.getItem(V.aid)??``}catch{return``}}function zr(){return{first:U(V.firstTouch),last:U(V.lastTouch)}}function Br(e){return Er(e)}var Vr=`https://www.googletagmanager.com/gtag/js`,Hr=/^G-[A-Z0-9]{6,12}$/,Ur=null,Wr=!1,Gr=`none`,Kr=()=>typeof window>`u`?``:window.location.hostname;function qr(e,t){if(t.toLowerCase()!==`decision.infinity6.ai`)return null;let n=e.querySelector(`meta[name="i6-ga4-id"]`)?.getAttribute(`content`)??``;return Hr.test(n)?n:null}function Jr(...e){(window.dataLayer??=[]).push(arguments)}function Yr(e,t){window[`ga-disable-${e}`]=t}function Xr(){if(typeof window>`u`||typeof document>`u`)return;let e=Ur??qr(document,Kr());if(!e)return;if(sr(),Yr(e,!1),Ur){Jr(`consent`,`update`,{analytics_storage:`granted`}),Wr=!0;return}Jr(`consent`,`default`,{ad_storage:`denied`,ad_user_data:`denied`,ad_personalization:`denied`,analytics_storage:`denied`,functionality_storage:`denied`,personalization_storage:`denied`,security_storage:`denied`}),Jr(`consent`,`update`,{analytics_storage:`granted`});let t=ni({first:zr().first,documentReferrer:document.referrer,location:window.location});Gr=t.trafficAiSource,Jr(`js`,new Date),Gr!==`none`&&Jr(`set`,`user_properties`,{traffic_ai_source:Gr}),Jr(`config`,e,{cookie_domain:`auto`,allow_google_signals:!1,allow_ad_personalization_signals:!1,traffic_ai_source:Gr,...t.overrides});let n=document.createElement(`script`);n.async=!0,n.src=`${Vr}?id=${encodeURIComponent(e)}`,document.head.appendChild(n),Ur=e,Wr=!0}function Zr(){Wr=!1,!(!Ur||typeof window>`u`)&&(Jr(`consent`,`update`,{analytics_storage:`denied`}),Yr(Ur,!0))}var Qr=new Set([`utm_source`,`utm_medium`,`utm_campaign`,`utm_term`,`utm_content`,`produto`,`tipo`,`motivo`,`plan`]),$r=100;function ei(e){let t=new URLSearchParams;for(let[n,r]of new URLSearchParams(e.search))Qr.has(n)&&t.append(n,r.slice(0,$r));let n=t.toString();return`${e.origin}${e.pathname}${n?`?${n}`:``}`}var ti=[[`utm_source`,`campaign_source`],[`utm_medium`,`campaign_medium`],[`utm_campaign`,`campaign_name`],[`utm_term`,`campaign_term`],[`utm_content`,`campaign_content`]];function ni(e){let{first:t,location:n}=e,r=t?t.referrer??``:e.documentReferrer,i=t?t.utm_source:Br(n.search).utm_source,a=t&&dr(t.referrer_ai)?t.referrer_ai:_r(r),o=a===`none`?vr(i):a,s=!!t?.landing_page&&t.landing_page!==Mr(`${n.pathname}${n.search}`),c={};if(c.page_referrer=yr(r,n.hostname)||yr(e.documentReferrer,n.hostname),!t||!s)return{trafficAiSource:o,overrides:c};for(let[e,n]of ti){let r=t[e];r&&(c[n]=r.slice(0,$r))}return{trafficAiSource:o,overrides:c}}function ri(e,t){!Wr||!Ur||typeof window>`u`||Jr(`event`,e,{...t,traffic_ai_source:Gr,page_location:ei(window.location)})}var ii=Kn,ai=(e,t)=>typeof t==`string`&&e.includes(t),oi=[`demo`,`contato`,`produto`,`precos`,`suporte`,`chat`,`blog`],si=[`pt`,`en`,`es`];function ci(e){return typeof e==`string`&&ii.includes(e)}function li(e){if(!ai(oi,e.leadType)||!ai(si,e.language))return;let t=e.productInterest;(ci(t)||t===`suite`||t===`nenhum`)&&ri(`generate_lead`,{lead_type:e.leadType,product_interest:t,language:e.language})}var ui=[`starter`,`growth`,`scale`];function di(e){!ai(ui,e.planId)||!ci(e.product)||ri(`begin_checkout`,{plan_id:e.planId,product:e.product})}var fi=[`start_now`,`book_demo`,`talk_to_team`,`see_plans`,`free_trial`,`explore_products`,`contact`],pi=[`header`,`header_mobile`,`home_hero`,`home_products`,`home_plans`,`product_hero`,`product_cta`,`success_stories`,`pricing_table`,`plan_calculator`,`checkout`,`footer`];function mi(e){!ai(fi,e.name)||!ai(pi,e.location)||(ci(e.product)||e.product===`suite`)&&ri(`cta_click`,{cta_name:e.name,cta_location:e.location,product_context:e.product})}function hi(e){!ai([`home_product`,`mega_menu`],e.contentType)||!ci(e.itemId)||ri(`select_content`,{content_type:e.contentType,item_id:e.itemId})}var gi=[`chatgpt`,`gemini`,`perplexity`,`claude`,`none`];function _i(e){!ai([`copy_prompt`,`open_provider`],e.action)||!ai(gi,e.provider)||ri(`ai_prompt_interaction`,{action:e.action,provider:e.provider})}var vi=/^\/(?:pt|en|es)\/(i6-blog|i6-midia)\/([a-z0-9][a-z0-9-]{0,119})\/?$/;function yi(e){let t=``;try{t=new URL(e).pathname}catch{return null}let n=vi.exec(t);return n?{contentType:n[1]===`i6-blog`?`blog`:`midia`,articleSlug:n[2]}:null}function bi(e){let t=yi(e);t&&ri(`share_content`,{content_type:t.contentType,article_slug:t.articleSlug})}var xi=[{labelKey:`nav.products`,target:{kind:`products-menu`}},{labelKey:`nav.intelligence`,target:{kind:`intelligence-menu`}},{labelKey:`nav.cases`,target:{kind:`route`,to:`/$lang/success-stories`}},{labelKey:`nav.pricing`,target:{kind:`route`,to:`/$lang/pricing`}}],Si=/^\/\$lang\/products\/([a-z]+)$/;function Ci(e){if(e.kind!==`route`)return`suite`;let t=Si.exec(e.to)?.[1];if(ci(t))return t;if(ci(e.hash))return e.hash;let n=e.search?.produto;return ci(n)?n:`suite`}function wi(){return lt({select:e=>Bn(zn(e.location.pathname))})}function W({target:e,className:t,children:n,onClick:r,cta:i}){let a=wi(),o=i?t=>{mi({...i,product:Ci(e)}),r?.(t)}:r;return e.kind===`anchor`?(0,I.jsx)(`a`,{href:e.href,className:t,onClick:o,children:n}):e.kind===`route`?(0,I.jsx)(L,{to:e.to,params:{lang:a},...e.hash===void 0?{}:{hash:e.hash},...e.search===void 0?{}:{search:e.search},className:t,onClick:o,children:n}):(0,I.jsx)(`span`,{className:t,"aria-disabled":`true`,children:n})}function Ti(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`)if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=Ti(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n);return r}function Ei(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=Ti(e))&&(r&&(r+=` `),r+=t);return r}var Di=(e,t)=>{let n=Array(e.length+t.length);for(let t=0;t<e.length;t++)n[t]=e[t];for(let r=0;r<t.length;r++)n[e.length+r]=t[r];return n},Oi=(e,t)=>({classGroupId:e,validator:t}),ki=(e=new Map,t=null,n)=>({nextPart:e,validators:t,classGroupId:n}),Ai=`-`,ji=[],Mi=`arbitrary..`,Ni=e=>{let t=Ii(e),{conflictingClassGroups:n,conflictingClassGroupModifiers:r}=e;return{getClassGroupId:e=>{if(e.startsWith(`[`)&&e.endsWith(`]`))return Fi(e);let n=e.split(Ai);return Pi(n,+(n[0]===``&&n.length>1),t)},getConflictingClassGroupIds:(e,t)=>{if(t){let t=r[e],i=n[e];return t?i?Di(i,t):t:i||ji}return n[e]||ji}}},Pi=(e,t,n)=>{if(e.length-t===0)return n.classGroupId;let r=e[t],i=n.nextPart.get(r);if(i){let n=Pi(e,t+1,i);if(n)return n}let a=n.validators;if(a===null)return;let o=t===0?e.join(Ai):e.slice(t).join(Ai),s=a.length;for(let e=0;e<s;e++){let t=a[e];if(t.validator(o))return t.classGroupId}},Fi=e=>e.slice(1,-1).indexOf(`:`)===-1?void 0:(()=>{let t=e.slice(1,-1),n=t.indexOf(`:`),r=t.slice(0,n);return r?Mi+r:void 0})(),Ii=e=>{let{theme:t,classGroups:n}=e;return Li(n,t)},Li=(e,t)=>{let n=ki();for(let r in e){let i=e[r];Ri(i,n,r,t)}return n},Ri=(e,t,n,r)=>{let i=e.length;for(let a=0;a<i;a++){let i=e[a];zi(i,t,n,r)}},zi=(e,t,n,r)=>{if(typeof e==`string`){Bi(e,t,n);return}if(typeof e==`function`){Vi(e,t,n,r);return}Hi(e,t,n,r)},Bi=(e,t,n)=>{let r=e===``?t:Ui(t,e);r.classGroupId=n},Vi=(e,t,n,r)=>{if(Wi(e)){Ri(e(r),t,n,r);return}t.validators===null&&(t.validators=[]),t.validators.push(Oi(n,e))},Hi=(e,t,n,r)=>{let i=Object.entries(e),a=i.length;for(let e=0;e<a;e++){let[a,o]=i[e];Ri(o,Ui(t,a),n,r)}},Ui=(e,t)=>{let n=e,r=t.split(Ai),i=r.length;for(let e=0;e<i;e++){let t=r[e],i=n.nextPart.get(t);i||(i=ki(),n.nextPart.set(t,i)),n=i}return n},Wi=e=>`isThemeGetter`in e&&e.isThemeGetter===!0,Gi=e=>{if(e<1)return{get:()=>void 0,set:()=>{}};let t=0,n=Object.create(null),r=Object.create(null),i=(i,a)=>{n[i]=a,t++,t>e&&(t=0,r=n,n=Object.create(null))};return{get(e){let t=n[e];if(t!==void 0)return t;if((t=r[e])!==void 0)return i(e,t),t},set(e,t){e in n?n[e]=t:i(e,t)}}},Ki=`!`,qi=`:`,Ji=[],Yi=(e,t,n,r,i)=>({modifiers:e,hasImportantModifier:t,baseClassName:n,maybePostfixModifierPosition:r,isExternal:i}),Xi=e=>{let{prefix:t,experimentalParseClassName:n}=e,r=e=>{let t=[],n=0,r=0,i=0,a,o=e.length;for(let s=0;s<o;s++){let o=e[s];if(n===0&&r===0){if(o===qi){t.push(e.slice(i,s)),i=s+1;continue}if(o===`/`){a=s;continue}}o===`[`?n++:o===`]`?n--:o===`(`?r++:o===`)`&&r--}let s=t.length===0?e:e.slice(i),c=s,l=!1;s.endsWith(Ki)?(c=s.slice(0,-1),l=!0):s.startsWith(Ki)&&(c=s.slice(1),l=!0);let u=a&&a>i?a-i:void 0;return Yi(t,l,c,u)};if(t){let e=t+qi,n=r;r=t=>t.startsWith(e)?n(t.slice(e.length)):Yi(Ji,!1,t,void 0,!0)}if(n){let e=r;r=t=>n({className:t,parseClassName:e})}return r},Zi=e=>{let t=new Map;return e.orderSensitiveModifiers.forEach((e,n)=>{t.set(e,1e6+n)}),e=>{let n=[],r=[];for(let i=0;i<e.length;i++){let a=e[i],o=a[0]===`[`,s=t.has(a);o||s?(r.length>0&&(r.sort(),n.push(...r),r=[]),n.push(a)):r.push(a)}return r.length>0&&(r.sort(),n.push(...r)),n}},Qi=e=>({cache:Gi(e.cacheSize),parseClassName:Xi(e),sortModifiers:Zi(e),postfixLookupClassGroupIds:$i(e),...Ni(e)}),$i=e=>{let t=Object.create(null),n=e.postfixLookupClassGroups;if(n)for(let e=0;e<n.length;e++)t[n[e]]=!0;return t},ea=/\s+/,ta=(e,t)=>{let{parseClassName:n,getClassGroupId:r,getConflictingClassGroupIds:i,sortModifiers:a,postfixLookupClassGroupIds:o}=t,s=[],c=e.trim().split(ea),l=``;for(let e=c.length-1;e>=0;--e){let t=c[e],{isExternal:u,modifiers:d,hasImportantModifier:f,baseClassName:p,maybePostfixModifierPosition:m}=n(t);if(u){l=t+(l.length>0?` `+l:l);continue}let h=!!m,g;if(h){g=r(p.substring(0,m));let e=g&&o[g]?r(p):void 0;e&&e!==g&&(g=e,h=!1)}else g=r(p);if(!g){if(!h){l=t+(l.length>0?` `+l:l);continue}if(g=r(p),!g){l=t+(l.length>0?` `+l:l);continue}h=!1}let _=d.length===0?``:d.length===1?d[0]:a(d).join(`:`),v=f?_+Ki:_,y=v+g;if(s.indexOf(y)>-1)continue;s.push(y);let b=i(g,h);for(let e=0;e<b.length;++e){let t=b[e];s.push(v+t)}l=t+(l.length>0?` `+l:l)}return l},na=(...e)=>{let t=0,n,r,i=``;for(;t<e.length;)(n=e[t++])&&(r=ra(n))&&(i&&(i+=` `),i+=r);return i},ra=e=>{if(typeof e==`string`)return e;let t,n=``;for(let r=0;r<e.length;r++)e[r]&&(t=ra(e[r]))&&(n&&(n+=` `),n+=t);return n},ia=(e,...t)=>{let n,r,i,a,o=o=>(n=Qi(t.reduce((e,t)=>t(e),e())),r=n.cache.get,i=n.cache.set,a=s,s(o)),s=e=>{let t=r(e);if(t)return t;let a=ta(e,n);return i(e,a),a};return a=o,(...e)=>a(na(...e))},aa=[],G=e=>{let t=t=>t[e]||aa;return t.isThemeGetter=!0,t},oa=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,sa=/^\((?:(\w[\w-]*):)?(.+)\)$/i,ca=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,la=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,ua=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,da=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,fa=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,pa=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,ma=e=>ca.test(e),K=e=>!!e&&!Number.isNaN(Number(e)),q=e=>!!e&&Number.isInteger(Number(e)),ha=e=>e.endsWith(`%`)&&K(e.slice(0,-1)),J=e=>la.test(e),ga=()=>!0,_a=e=>ua.test(e)&&!da.test(e),va=()=>!1,ya=e=>fa.test(e),ba=e=>pa.test(e),xa=e=>!Y(e)&&!X(e),Sa=e=>e.startsWith(`@container`)&&(e[10]===`/`&&e[11]!==void 0||e[11]===`s`&&e[16]!==void 0&&e.startsWith(`-size/`,10)||e[11]===`n`&&e[18]!==void 0&&e.startsWith(`-normal/`,10)),Ca=e=>Ra(e,Ha,va),Y=e=>oa.test(e),wa=e=>Ra(e,Ua,_a),Ta=e=>Ra(e,Wa,K),Ea=e=>Ra(e,Ka,ga),Da=e=>Ra(e,Ga,va),Oa=e=>Ra(e,Ba,va),ka=e=>Ra(e,Va,ba),Aa=e=>Ra(e,qa,ya),X=e=>sa.test(e),ja=e=>za(e,Ua),Ma=e=>za(e,Ga),Na=e=>za(e,Ba),Pa=e=>za(e,Ha),Fa=e=>za(e,Va),Ia=e=>za(e,qa,!0),La=e=>za(e,Ka,!0),Ra=(e,t,n)=>{let r=oa.exec(e);return r?r[1]?t(r[1]):n(r[2]):!1},za=(e,t,n=!1)=>{let r=sa.exec(e);return r?r[1]?t(r[1]):n:!1},Ba=e=>e===`position`||e===`percentage`,Va=e=>e===`image`||e===`url`,Ha=e=>e===`length`||e===`size`||e===`bg-size`,Ua=e=>e===`length`,Wa=e=>e===`number`,Ga=e=>e===`family-name`,Ka=e=>e===`number`||e===`weight`,qa=e=>e===`shadow`,Ja=ia(()=>{let e=G(`color`),t=G(`font`),n=G(`text`),r=G(`font-weight`),i=G(`tracking`),a=G(`leading`),o=G(`breakpoint`),s=G(`container`),c=G(`spacing`),l=G(`radius`),u=G(`shadow`),d=G(`inset-shadow`),f=G(`text-shadow`),p=G(`drop-shadow`),m=G(`blur`),h=G(`perspective`),g=G(`aspect`),_=G(`ease`),v=G(`animate`),y=()=>[`auto`,`avoid`,`all`,`avoid-page`,`page`,`left`,`right`,`column`],b=()=>[`center`,`top`,`bottom`,`left`,`right`,`top-left`,`left-top`,`top-right`,`right-top`,`bottom-right`,`right-bottom`,`bottom-left`,`left-bottom`],ee=()=>[...b(),X,Y],te=()=>[`auto`,`hidden`,`clip`,`visible`,`scroll`],ne=()=>[`auto`,`contain`,`none`],x=()=>[X,Y,c],S=()=>[ma,`full`,`auto`,...x()],re=()=>[q,`none`,`subgrid`,X,Y],ie=()=>[`auto`,{span:[`full`,q,X,Y]},q,X,Y],C=()=>[q,`auto`,X,Y],w=()=>[`auto`,`min`,`max`,`fr`,X,Y],ae=()=>[`start`,`end`,`center`,`between`,`around`,`evenly`,`stretch`,`baseline`,`center-safe`,`end-safe`],oe=()=>[`start`,`end`,`center`,`stretch`,`center-safe`,`end-safe`],T=()=>[`auto`,...x()],E=()=>[ma,`auto`,`full`,`dvw`,`dvh`,`lvw`,`lvh`,`svw`,`svh`,`min`,`max`,`fit`,...x()],se=()=>[ma,`screen`,`full`,`dvw`,`lvw`,`svw`,`min`,`max`,`fit`,...x()],D=()=>[ma,`screen`,`full`,`lh`,`dvh`,`lvh`,`svh`,`min`,`max`,`fit`,...x()],O=()=>[e,X,Y],k=()=>[...b(),Na,Oa,{position:[X,Y]}],ce=()=>[`no-repeat`,{repeat:[``,`x`,`y`,`space`,`round`]}],A=()=>[`auto`,`cover`,`contain`,Pa,Ca,{size:[X,Y]}],j=()=>[ha,ja,wa],M=()=>[``,`none`,`full`,l,X,Y],N=()=>[``,K,ja,wa],le=()=>[`solid`,`dashed`,`dotted`,`double`],ue=()=>[`normal`,`multiply`,`screen`,`overlay`,`darken`,`lighten`,`color-dodge`,`color-burn`,`hard-light`,`soft-light`,`difference`,`exclusion`,`hue`,`saturation`,`color`,`luminosity`],P=()=>[K,ha,Na,Oa],de=()=>[``,`none`,m,X,Y],fe=()=>[`none`,K,X,Y],pe=()=>[`none`,K,X,Y],me=()=>[K,X,Y],F=()=>[ma,`full`,...x()];return{cacheSize:500,theme:{animate:[`spin`,`ping`,`pulse`,`bounce`],aspect:[`video`],blur:[J],breakpoint:[J],color:[ga],container:[J],"drop-shadow":[J],ease:[`in`,`out`,`in-out`],font:[xa],"font-weight":[`thin`,`extralight`,`light`,`normal`,`medium`,`semibold`,`bold`,`extrabold`,`black`],"inset-shadow":[J],leading:[`none`,`tight`,`snug`,`normal`,`relaxed`,`loose`],perspective:[`dramatic`,`near`,`normal`,`midrange`,`distant`,`none`],radius:[J],shadow:[J],spacing:[`px`,K],text:[J],"text-shadow":[J],tracking:[`tighter`,`tight`,`normal`,`wide`,`wider`,`widest`]},classGroups:{aspect:[{aspect:[`auto`,`square`,ma,Y,X,g]}],container:[`container`],"container-type":[{"@container":[``,`normal`,`size`,X,Y]}],"container-named":[Sa],columns:[{columns:[K,Y,X,s]}],"break-after":[{"break-after":y()}],"break-before":[{"break-before":y()}],"break-inside":[{"break-inside":[`auto`,`avoid`,`avoid-page`,`avoid-column`]}],"box-decoration":[{"box-decoration":[`slice`,`clone`]}],box:[{box:[`border`,`content`]}],display:[`block`,`inline-block`,`inline`,`flex`,`inline-flex`,`table`,`inline-table`,`table-caption`,`table-cell`,`table-column`,`table-column-group`,`table-footer-group`,`table-header-group`,`table-row-group`,`table-row`,`flow-root`,`grid`,`inline-grid`,`contents`,`list-item`,`hidden`],sr:[`sr-only`,`not-sr-only`],float:[{float:[`right`,`left`,`none`,`start`,`end`]}],clear:[{clear:[`left`,`right`,`both`,`none`,`start`,`end`]}],isolation:[`isolate`,`isolation-auto`],"object-fit":[{object:[`contain`,`cover`,`fill`,`none`,`scale-down`]}],"object-position":[{object:ee()}],overflow:[{overflow:te()}],"overflow-x":[{"overflow-x":te()}],"overflow-y":[{"overflow-y":te()}],overscroll:[{overscroll:ne()}],"overscroll-x":[{"overscroll-x":ne()}],"overscroll-y":[{"overscroll-y":ne()}],position:[`static`,`fixed`,`absolute`,`relative`,`sticky`],inset:[{inset:S()}],"inset-x":[{"inset-x":S()}],"inset-y":[{"inset-y":S()}],start:[{"inset-s":S(),start:S()}],end:[{"inset-e":S(),end:S()}],"inset-bs":[{"inset-bs":S()}],"inset-be":[{"inset-be":S()}],top:[{top:S()}],right:[{right:S()}],bottom:[{bottom:S()}],left:[{left:S()}],visibility:[`visible`,`invisible`,`collapse`],z:[{z:[q,`auto`,X,Y]}],basis:[{basis:[ma,`full`,`auto`,s,...x()]}],"flex-direction":[{flex:[`row`,`row-reverse`,`col`,`col-reverse`]}],"flex-wrap":[{flex:[`nowrap`,`wrap`,`wrap-reverse`]}],flex:[{flex:[K,ma,`auto`,`initial`,`none`,Y]}],grow:[{grow:[``,K,X,Y]}],shrink:[{shrink:[``,K,X,Y]}],order:[{order:[q,`first`,`last`,`none`,X,Y]}],"grid-cols":[{"grid-cols":re()}],"col-start-end":[{col:ie()}],"col-start":[{"col-start":C()}],"col-end":[{"col-end":C()}],"grid-rows":[{"grid-rows":re()}],"row-start-end":[{row:ie()}],"row-start":[{"row-start":C()}],"row-end":[{"row-end":C()}],"grid-flow":[{"grid-flow":[`row`,`col`,`dense`,`row-dense`,`col-dense`]}],"auto-cols":[{"auto-cols":w()}],"auto-rows":[{"auto-rows":w()}],gap:[{gap:x()}],"gap-x":[{"gap-x":x()}],"gap-y":[{"gap-y":x()}],"justify-content":[{justify:[...ae(),`normal`]}],"justify-items":[{"justify-items":[...oe(),`normal`]}],"justify-self":[{"justify-self":[`auto`,...oe()]}],"align-content":[{content:[`normal`,...ae()]}],"align-items":[{items:[...oe(),{baseline:[``,`last`]}]}],"align-self":[{self:[`auto`,...oe(),{baseline:[``,`last`]}]}],"place-content":[{"place-content":ae()}],"place-items":[{"place-items":[...oe(),`baseline`]}],"place-self":[{"place-self":[`auto`,...oe()]}],p:[{p:x()}],px:[{px:x()}],py:[{py:x()}],ps:[{ps:x()}],pe:[{pe:x()}],pbs:[{pbs:x()}],pbe:[{pbe:x()}],pt:[{pt:x()}],pr:[{pr:x()}],pb:[{pb:x()}],pl:[{pl:x()}],m:[{m:T()}],mx:[{mx:T()}],my:[{my:T()}],ms:[{ms:T()}],me:[{me:T()}],mbs:[{mbs:T()}],mbe:[{mbe:T()}],mt:[{mt:T()}],mr:[{mr:T()}],mb:[{mb:T()}],ml:[{ml:T()}],"space-x":[{"space-x":x()}],"space-x-reverse":[`space-x-reverse`],"space-y":[{"space-y":x()}],"space-y-reverse":[`space-y-reverse`],size:[{size:E()}],"inline-size":[{inline:[`auto`,...se()]}],"min-inline-size":[{"min-inline":[`auto`,...se()]}],"max-inline-size":[{"max-inline":[`none`,...se()]}],"block-size":[{block:[`auto`,...D()]}],"min-block-size":[{"min-block":[`auto`,...D()]}],"max-block-size":[{"max-block":[`none`,...D()]}],w:[{w:[s,`screen`,...E()]}],"min-w":[{"min-w":[s,`screen`,`none`,...E()]}],"max-w":[{"max-w":[s,`screen`,`none`,`prose`,{screen:[o]},...E()]}],h:[{h:[`screen`,`lh`,...E()]}],"min-h":[{"min-h":[`screen`,`lh`,`none`,...E()]}],"max-h":[{"max-h":[`screen`,`lh`,...E()]}],"font-size":[{text:[`base`,n,ja,wa]}],"font-smoothing":[`antialiased`,`subpixel-antialiased`],"font-style":[`italic`,`not-italic`],"font-weight":[{font:[r,La,Ea]}],"font-stretch":[{"font-stretch":[`ultra-condensed`,`extra-condensed`,`condensed`,`semi-condensed`,`normal`,`semi-expanded`,`expanded`,`extra-expanded`,`ultra-expanded`,ha,Y]}],"font-family":[{font:[Ma,Da,t]}],"font-features":[{"font-features":[Y]}],"fvn-normal":[`normal-nums`],"fvn-ordinal":[`ordinal`],"fvn-slashed-zero":[`slashed-zero`],"fvn-figure":[`lining-nums`,`oldstyle-nums`],"fvn-spacing":[`proportional-nums`,`tabular-nums`],"fvn-fraction":[`diagonal-fractions`,`stacked-fractions`],tracking:[{tracking:[i,X,Y]}],"line-clamp":[{"line-clamp":[K,`none`,X,Ta]}],leading:[{leading:[a,...x()]}],"list-image":[{"list-image":[`none`,X,Y]}],"list-style-position":[{list:[`inside`,`outside`]}],"list-style-type":[{list:[`disc`,`decimal`,`none`,X,Y]}],"text-alignment":[{text:[`left`,`center`,`right`,`justify`,`start`,`end`]}],"placeholder-color":[{placeholder:O()}],"text-color":[{text:O()}],"text-decoration":[`underline`,`overline`,`line-through`,`no-underline`],"text-decoration-style":[{decoration:[...le(),`wavy`]}],"text-decoration-thickness":[{decoration:[K,`from-font`,`auto`,X,wa]}],"text-decoration-color":[{decoration:O()}],"underline-offset":[{"underline-offset":[K,`auto`,X,Y]}],"text-transform":[`uppercase`,`lowercase`,`capitalize`,`normal-case`],"text-overflow":[`truncate`,`text-ellipsis`,`text-clip`],"text-wrap":[{text:[`wrap`,`nowrap`,`balance`,`pretty`]}],indent:[{indent:x()}],"tab-size":[{tab:[q,X,Y]}],"vertical-align":[{align:[`baseline`,`top`,`middle`,`bottom`,`text-top`,`text-bottom`,`sub`,`super`,X,Y]}],whitespace:[{whitespace:[`normal`,`nowrap`,`pre`,`pre-line`,`pre-wrap`,`break-spaces`]}],break:[{break:[`normal`,`words`,`all`,`keep`]}],wrap:[{wrap:[`break-word`,`anywhere`,`normal`]}],hyphens:[{hyphens:[`none`,`manual`,`auto`]}],content:[{content:[`none`,X,Y]}],"bg-attachment":[{bg:[`fixed`,`local`,`scroll`]}],"bg-clip":[{"bg-clip":[`border`,`padding`,`content`,`text`]}],"bg-origin":[{"bg-origin":[`border`,`padding`,`content`]}],"bg-position":[{bg:k()}],"bg-repeat":[{bg:ce()}],"bg-size":[{bg:A()}],"bg-image":[{bg:[`none`,{linear:[{to:[`t`,`tr`,`r`,`br`,`b`,`bl`,`l`,`tl`]},q,X,Y],radial:[``,X,Y],conic:[q,X,Y]},Fa,ka]}],"bg-color":[{bg:O()}],"gradient-from-pos":[{from:j()}],"gradient-via-pos":[{via:j()}],"gradient-to-pos":[{to:j()}],"gradient-from":[{from:O()}],"gradient-via":[{via:O()}],"gradient-to":[{to:O()}],rounded:[{rounded:M()}],"rounded-s":[{"rounded-s":M()}],"rounded-e":[{"rounded-e":M()}],"rounded-t":[{"rounded-t":M()}],"rounded-r":[{"rounded-r":M()}],"rounded-b":[{"rounded-b":M()}],"rounded-l":[{"rounded-l":M()}],"rounded-ss":[{"rounded-ss":M()}],"rounded-se":[{"rounded-se":M()}],"rounded-ee":[{"rounded-ee":M()}],"rounded-es":[{"rounded-es":M()}],"rounded-tl":[{"rounded-tl":M()}],"rounded-tr":[{"rounded-tr":M()}],"rounded-br":[{"rounded-br":M()}],"rounded-bl":[{"rounded-bl":M()}],"border-w":[{border:N()}],"border-w-x":[{"border-x":N()}],"border-w-y":[{"border-y":N()}],"border-w-s":[{"border-s":N()}],"border-w-e":[{"border-e":N()}],"border-w-bs":[{"border-bs":N()}],"border-w-be":[{"border-be":N()}],"border-w-t":[{"border-t":N()}],"border-w-r":[{"border-r":N()}],"border-w-b":[{"border-b":N()}],"border-w-l":[{"border-l":N()}],"divide-x":[{"divide-x":N()}],"divide-x-reverse":[`divide-x-reverse`],"divide-y":[{"divide-y":N()}],"divide-y-reverse":[`divide-y-reverse`],"border-style":[{border:[...le(),`hidden`,`none`]}],"divide-style":[{divide:[...le(),`hidden`,`none`]}],"border-color":[{border:O()}],"border-color-x":[{"border-x":O()}],"border-color-y":[{"border-y":O()}],"border-color-s":[{"border-s":O()}],"border-color-e":[{"border-e":O()}],"border-color-bs":[{"border-bs":O()}],"border-color-be":[{"border-be":O()}],"border-color-t":[{"border-t":O()}],"border-color-r":[{"border-r":O()}],"border-color-b":[{"border-b":O()}],"border-color-l":[{"border-l":O()}],"divide-color":[{divide:O()}],"outline-style":[{outline:[...le(),`none`,`hidden`]}],"outline-offset":[{"outline-offset":[K,X,Y]}],"outline-w":[{outline:[``,K,ja,wa]}],"outline-color":[{outline:O()}],shadow:[{shadow:[``,`none`,u,Ia,Aa]}],"shadow-color":[{shadow:O()}],"inset-shadow":[{"inset-shadow":[`none`,d,Ia,Aa]}],"inset-shadow-color":[{"inset-shadow":O()}],"ring-w":[{ring:N()}],"ring-w-inset":[`ring-inset`],"ring-color":[{ring:O()}],"ring-offset-w":[{"ring-offset":[K,wa]}],"ring-offset-color":[{"ring-offset":O()}],"inset-ring-w":[{"inset-ring":N()}],"inset-ring-color":[{"inset-ring":O()}],"text-shadow":[{"text-shadow":[`none`,f,Ia,Aa]}],"text-shadow-color":[{"text-shadow":O()}],opacity:[{opacity:[K,X,Y]}],"mix-blend":[{"mix-blend":[...ue(),`plus-darker`,`plus-lighter`]}],"bg-blend":[{"bg-blend":ue()}],"mask-clip":[{"mask-clip":[`border`,`padding`,`content`,`fill`,`stroke`,`view`]},`mask-no-clip`],"mask-composite":[{mask:[`add`,`subtract`,`intersect`,`exclude`]}],"mask-image-linear-pos":[{"mask-linear":[K]}],"mask-image-linear-from-pos":[{"mask-linear-from":P()}],"mask-image-linear-to-pos":[{"mask-linear-to":P()}],"mask-image-linear-from-color":[{"mask-linear-from":O()}],"mask-image-linear-to-color":[{"mask-linear-to":O()}],"mask-image-t-from-pos":[{"mask-t-from":P()}],"mask-image-t-to-pos":[{"mask-t-to":P()}],"mask-image-t-from-color":[{"mask-t-from":O()}],"mask-image-t-to-color":[{"mask-t-to":O()}],"mask-image-r-from-pos":[{"mask-r-from":P()}],"mask-image-r-to-pos":[{"mask-r-to":P()}],"mask-image-r-from-color":[{"mask-r-from":O()}],"mask-image-r-to-color":[{"mask-r-to":O()}],"mask-image-b-from-pos":[{"mask-b-from":P()}],"mask-image-b-to-pos":[{"mask-b-to":P()}],"mask-image-b-from-color":[{"mask-b-from":O()}],"mask-image-b-to-color":[{"mask-b-to":O()}],"mask-image-l-from-pos":[{"mask-l-from":P()}],"mask-image-l-to-pos":[{"mask-l-to":P()}],"mask-image-l-from-color":[{"mask-l-from":O()}],"mask-image-l-to-color":[{"mask-l-to":O()}],"mask-image-x-from-pos":[{"mask-x-from":P()}],"mask-image-x-to-pos":[{"mask-x-to":P()}],"mask-image-x-from-color":[{"mask-x-from":O()}],"mask-image-x-to-color":[{"mask-x-to":O()}],"mask-image-y-from-pos":[{"mask-y-from":P()}],"mask-image-y-to-pos":[{"mask-y-to":P()}],"mask-image-y-from-color":[{"mask-y-from":O()}],"mask-image-y-to-color":[{"mask-y-to":O()}],"mask-image-radial":[{"mask-radial":[X,Y]}],"mask-image-radial-from-pos":[{"mask-radial-from":P()}],"mask-image-radial-to-pos":[{"mask-radial-to":P()}],"mask-image-radial-from-color":[{"mask-radial-from":O()}],"mask-image-radial-to-color":[{"mask-radial-to":O()}],"mask-image-radial-shape":[{"mask-radial":[`circle`,`ellipse`]}],"mask-image-radial-size":[{"mask-radial":[{closest:[`side`,`corner`],farthest:[`side`,`corner`]}]}],"mask-image-radial-pos":[{"mask-radial-at":b()}],"mask-image-conic-pos":[{"mask-conic":[K]}],"mask-image-conic-from-pos":[{"mask-conic-from":P()}],"mask-image-conic-to-pos":[{"mask-conic-to":P()}],"mask-image-conic-from-color":[{"mask-conic-from":O()}],"mask-image-conic-to-color":[{"mask-conic-to":O()}],"mask-mode":[{mask:[`alpha`,`luminance`,`match`]}],"mask-origin":[{"mask-origin":[`border`,`padding`,`content`,`fill`,`stroke`,`view`]}],"mask-position":[{mask:k()}],"mask-repeat":[{mask:ce()}],"mask-size":[{mask:A()}],"mask-type":[{"mask-type":[`alpha`,`luminance`]}],"mask-image":[{mask:[`none`,X,Y]}],filter:[{filter:[``,`none`,X,Y]}],blur:[{blur:de()}],brightness:[{brightness:[K,X,Y]}],contrast:[{contrast:[K,X,Y]}],"drop-shadow":[{"drop-shadow":[``,`none`,p,Ia,Aa]}],"drop-shadow-color":[{"drop-shadow":O()}],grayscale:[{grayscale:[``,K,X,Y]}],"hue-rotate":[{"hue-rotate":[K,X,Y]}],invert:[{invert:[``,K,X,Y]}],saturate:[{saturate:[K,X,Y]}],sepia:[{sepia:[``,K,X,Y]}],"backdrop-filter":[{"backdrop-filter":[``,`none`,X,Y]}],"backdrop-blur":[{"backdrop-blur":de()}],"backdrop-brightness":[{"backdrop-brightness":[K,X,Y]}],"backdrop-contrast":[{"backdrop-contrast":[K,X,Y]}],"backdrop-grayscale":[{"backdrop-grayscale":[``,K,X,Y]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[K,X,Y]}],"backdrop-invert":[{"backdrop-invert":[``,K,X,Y]}],"backdrop-opacity":[{"backdrop-opacity":[K,X,Y]}],"backdrop-saturate":[{"backdrop-saturate":[K,X,Y]}],"backdrop-sepia":[{"backdrop-sepia":[``,K,X,Y]}],"border-collapse":[{border:[`collapse`,`separate`]}],"border-spacing":[{"border-spacing":x()}],"border-spacing-x":[{"border-spacing-x":x()}],"border-spacing-y":[{"border-spacing-y":x()}],"table-layout":[{table:[`auto`,`fixed`]}],caption:[{caption:[`top`,`bottom`]}],transition:[{transition:[``,`all`,`colors`,`opacity`,`shadow`,`transform`,`none`,X,Y]}],"transition-behavior":[{transition:[`normal`,`discrete`]}],duration:[{duration:[K,`initial`,X,Y]}],ease:[{ease:[`linear`,`initial`,_,X,Y]}],delay:[{delay:[K,X,Y]}],animate:[{animate:[`none`,v,X,Y]}],backface:[{backface:[`hidden`,`visible`]}],perspective:[{perspective:[h,X,Y]}],"perspective-origin":[{"perspective-origin":ee()}],rotate:[{rotate:fe()}],"rotate-x":[{"rotate-x":fe()}],"rotate-y":[{"rotate-y":fe()}],"rotate-z":[{"rotate-z":fe()}],scale:[{scale:pe()}],"scale-x":[{"scale-x":pe()}],"scale-y":[{"scale-y":pe()}],"scale-z":[{"scale-z":pe()}],"scale-3d":[`scale-3d`],skew:[{skew:me()}],"skew-x":[{"skew-x":me()}],"skew-y":[{"skew-y":me()}],transform:[{transform:[X,Y,``,`none`,`gpu`,`cpu`]}],"transform-origin":[{origin:ee()}],"transform-style":[{transform:[`3d`,`flat`]}],translate:[{translate:F()}],"translate-x":[{"translate-x":F()}],"translate-y":[{"translate-y":F()}],"translate-z":[{"translate-z":F()}],"translate-none":[`translate-none`],zoom:[{zoom:[q,X,Y]}],accent:[{accent:O()}],appearance:[{appearance:[`none`,`auto`]}],"caret-color":[{caret:O()}],"color-scheme":[{scheme:[`normal`,`dark`,`light`,`light-dark`,`only-dark`,`only-light`]}],cursor:[{cursor:[`auto`,`default`,`pointer`,`wait`,`text`,`move`,`help`,`not-allowed`,`none`,`context-menu`,`progress`,`cell`,`crosshair`,`vertical-text`,`alias`,`copy`,`no-drop`,`grab`,`grabbing`,`all-scroll`,`col-resize`,`row-resize`,`n-resize`,`e-resize`,`s-resize`,`w-resize`,`ne-resize`,`nw-resize`,`se-resize`,`sw-resize`,`ew-resize`,`ns-resize`,`nesw-resize`,`nwse-resize`,`zoom-in`,`zoom-out`,X,Y]}],"field-sizing":[{"field-sizing":[`fixed`,`content`]}],"pointer-events":[{"pointer-events":[`auto`,`none`]}],resize:[{resize:[`none`,``,`y`,`x`]}],"scroll-behavior":[{scroll:[`auto`,`smooth`]}],"scrollbar-thumb-color":[{"scrollbar-thumb":O()}],"scrollbar-track-color":[{"scrollbar-track":O()}],"scrollbar-gutter":[{"scrollbar-gutter":[`auto`,`stable`,`both`]}],"scrollbar-w":[{scrollbar:[`auto`,`thin`,`none`]}],"scroll-m":[{"scroll-m":x()}],"scroll-mx":[{"scroll-mx":x()}],"scroll-my":[{"scroll-my":x()}],"scroll-ms":[{"scroll-ms":x()}],"scroll-me":[{"scroll-me":x()}],"scroll-mbs":[{"scroll-mbs":x()}],"scroll-mbe":[{"scroll-mbe":x()}],"scroll-mt":[{"scroll-mt":x()}],"scroll-mr":[{"scroll-mr":x()}],"scroll-mb":[{"scroll-mb":x()}],"scroll-ml":[{"scroll-ml":x()}],"scroll-p":[{"scroll-p":x()}],"scroll-px":[{"scroll-px":x()}],"scroll-py":[{"scroll-py":x()}],"scroll-ps":[{"scroll-ps":x()}],"scroll-pe":[{"scroll-pe":x()}],"scroll-pbs":[{"scroll-pbs":x()}],"scroll-pbe":[{"scroll-pbe":x()}],"scroll-pt":[{"scroll-pt":x()}],"scroll-pr":[{"scroll-pr":x()}],"scroll-pb":[{"scroll-pb":x()}],"scroll-pl":[{"scroll-pl":x()}],"snap-align":[{snap:[`start`,`end`,`center`,`align-none`]}],"snap-stop":[{snap:[`normal`,`always`]}],"snap-type":[{snap:[`none`,`x`,`y`,`both`]}],"snap-strictness":[{snap:[`mandatory`,`proximity`]}],touch:[{touch:[`auto`,`none`,`manipulation`]}],"touch-x":[{"touch-pan":[`x`,`left`,`right`]}],"touch-y":[{"touch-pan":[`y`,`up`,`down`]}],"touch-pz":[`touch-pinch-zoom`],select:[{select:[`none`,`text`,`all`,`auto`]}],"will-change":[{"will-change":[`auto`,`scroll`,`contents`,`transform`,X,Y]}],fill:[{fill:[`none`,...O()]}],"stroke-w":[{stroke:[K,ja,wa,Ta]}],stroke:[{stroke:[`none`,...O()]}],"forced-color-adjust":[{"forced-color-adjust":[`auto`,`none`]}]},conflictingClassGroups:{"container-named":[`container-type`],overflow:[`overflow-x`,`overflow-y`],overscroll:[`overscroll-x`,`overscroll-y`],inset:[`inset-x`,`inset-y`,`inset-bs`,`inset-be`,`start`,`end`,`top`,`right`,`bottom`,`left`],"inset-x":[`right`,`left`],"inset-y":[`top`,`bottom`],flex:[`basis`,`grow`,`shrink`],gap:[`gap-x`,`gap-y`],p:[`px`,`py`,`ps`,`pe`,`pbs`,`pbe`,`pt`,`pr`,`pb`,`pl`],px:[`pr`,`pl`],py:[`pt`,`pb`],m:[`mx`,`my`,`ms`,`me`,`mbs`,`mbe`,`mt`,`mr`,`mb`,`ml`],mx:[`mr`,`ml`],my:[`mt`,`mb`],size:[`w`,`h`],"font-size":[`leading`],"fvn-normal":[`fvn-ordinal`,`fvn-slashed-zero`,`fvn-figure`,`fvn-spacing`,`fvn-fraction`],"fvn-ordinal":[`fvn-normal`],"fvn-slashed-zero":[`fvn-normal`],"fvn-figure":[`fvn-normal`],"fvn-spacing":[`fvn-normal`],"fvn-fraction":[`fvn-normal`],"line-clamp":[`display`,`overflow`],rounded:[`rounded-s`,`rounded-e`,`rounded-t`,`rounded-r`,`rounded-b`,`rounded-l`,`rounded-ss`,`rounded-se`,`rounded-ee`,`rounded-es`,`rounded-tl`,`rounded-tr`,`rounded-br`,`rounded-bl`],"rounded-s":[`rounded-ss`,`rounded-es`],"rounded-e":[`rounded-se`,`rounded-ee`],"rounded-t":[`rounded-tl`,`rounded-tr`],"rounded-r":[`rounded-tr`,`rounded-br`],"rounded-b":[`rounded-br`,`rounded-bl`],"rounded-l":[`rounded-tl`,`rounded-bl`],"border-spacing":[`border-spacing-x`,`border-spacing-y`],"border-w":[`border-w-x`,`border-w-y`,`border-w-s`,`border-w-e`,`border-w-bs`,`border-w-be`,`border-w-t`,`border-w-r`,`border-w-b`,`border-w-l`],"border-w-x":[`border-w-r`,`border-w-l`],"border-w-y":[`border-w-t`,`border-w-b`],"border-color":[`border-color-x`,`border-color-y`,`border-color-s`,`border-color-e`,`border-color-bs`,`border-color-be`,`border-color-t`,`border-color-r`,`border-color-b`,`border-color-l`],"border-color-x":[`border-color-r`,`border-color-l`],"border-color-y":[`border-color-t`,`border-color-b`],translate:[`translate-x`,`translate-y`,`translate-none`],"translate-none":[`translate`,`translate-x`,`translate-y`,`translate-z`],"scroll-m":[`scroll-mx`,`scroll-my`,`scroll-ms`,`scroll-me`,`scroll-mbs`,`scroll-mbe`,`scroll-mt`,`scroll-mr`,`scroll-mb`,`scroll-ml`],"scroll-mx":[`scroll-mr`,`scroll-ml`],"scroll-my":[`scroll-mt`,`scroll-mb`],"scroll-p":[`scroll-px`,`scroll-py`,`scroll-ps`,`scroll-pe`,`scroll-pbs`,`scroll-pbe`,`scroll-pt`,`scroll-pr`,`scroll-pb`,`scroll-pl`],"scroll-px":[`scroll-pr`,`scroll-pl`],"scroll-py":[`scroll-pt`,`scroll-pb`],touch:[`touch-x`,`touch-y`,`touch-pz`],"touch-x":[`touch`],"touch-y":[`touch`],"touch-pz":[`touch`]},conflictingClassGroupModifiers:{"font-size":[`leading`]},postfixLookupClassGroups:[`container-type`],orderSensitiveModifiers:[`*`,`**`,`after`,`backdrop`,`before`,`details-content`,`file`,`first-letter`,`first-line`,`marker`,`placeholder`,`selection`]}});function Z(...e){return Ja(Ei(e))}var Ya=Object.defineProperty,Xa=(e,t)=>Ya(e,`name`,{value:t,configurable:!0});function Za(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}Xa(Za,`setRef`);function Qa(...e){return t=>{let n=!1,r=e.map(e=>{let r=Za(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():Za(e[t],null)}}}}Xa(Qa,`composeRefs`);function $a(...e){return F.useCallback(Qa(...e),e)}Xa($a,`useComposedRefs`);var eo=Object.defineProperty,Q=(e,t)=>eo(e,`name`,{value:t,configurable:!0});function to(e){let t=F.forwardRef((t,n)=>{let{children:r,...i}=t,a=null,o=!1,s=[];uo(r)&&typeof ho==`function`&&(r=ho(r._payload)),F.Children.forEach(r,e=>{if(co(e)){o=!0;let t=e,n=`child`in t.props?t.props.child:t.props.children;uo(n)&&typeof ho==`function`&&(n=ho(n._payload)),a=ao(t,n),s.push(a?.props?.children)}else s.push(e)}),a?a=F.cloneElement(a,void 0,s):!o&&F.Children.count(r)===1&&F.isValidElement(r)&&(a=r);let c=a?so(a):void 0,l=$a(n,c);if(!a){if(r||r===0)throw Error(o?mo(e):po(e));return r}let u=oo(i,a.props??{});return a.type!==F.Fragment&&(u.ref=n?l:c),F.cloneElement(a,u)});return t.displayName=`${e}.Slot`,t}Q(to,`createSlot`);var no=to(`Slot`),ro=Symbol.for(`radix.slottable`);function io(e){let t=Q(e=>`child`in e?e.children(e.child):e.children,`Slottable`);return t.displayName=`${e}.Slottable`,t.__radixId=ro,t}Q(io,`createSlottable`);var ao=Q((e,t)=>{if(`child`in e.props){let t=e.props.child;return F.isValidElement(t)?F.cloneElement(t,void 0,e.props.children(t.props.children)):null}return F.isValidElement(t)?t:null},`getSlottableElementFromSlottable`);function oo(e,t){let n={...t};for(let r in t){let i=e[r],a=t[r];/^on[A-Z]/.test(r)?i&&a?n[r]=(...e)=>{let t=a(...e);return i(...e),t}:i&&(n[r]=i):r===`style`?n[r]={...i,...a}:r===`className`&&(n[r]=[i,a].filter(Boolean).join(` `))}return{...e,...n}}Q(oo,`mergeProps`);function so(e){let t=Object.getOwnPropertyDescriptor(e.props,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}Q(so,`getElementRef`);function co(e){return F.isValidElement(e)&&typeof e.type==`function`&&`__radixId`in e.type&&e.type.__radixId===ro}Q(co,`isSlottable`);var lo=Symbol.for(`react.lazy`);function uo(e){return typeof e==`object`&&!!e&&`$$typeof`in e&&e.$$typeof===lo&&`_payload`in e&&fo(e._payload)}Q(uo,`isLazyComponent`);function fo(e){return typeof e==`object`&&!!e&&`then`in e}Q(fo,`isPromiseLike`);var po=Q(e=>`${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,`createSlotError`),mo=Q(e=>`${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,`createSlottableError`),ho=F.use,go=e=>typeof e==`boolean`?`${e}`:e===0?`0`:e,_o=Ei,vo=(e,t)=>n=>{if(t?.variants==null)return _o(e,n?.class,n?.className);let{variants:r,defaultVariants:i}=t,a=Object.keys(r).map(e=>{let t=n?.[e],a=i?.[e];if(t===null)return null;let o=go(t)||go(a);return r[e][o]}),o=n&&Object.entries(n).reduce((e,t)=>{let[n,r]=t;return r===void 0||(e[n]=r),e},{});return _o(e,a,t?.compoundVariants?.reduce((e,t)=>{let{class:n,className:r,...a}=t;return Object.entries(a).every(e=>{let[t,n]=e;return Array.isArray(n)?n.includes({...i,...o}[t]):{...i,...o}[t]===n})?[...e,n,r]:e},[]),n?.class,n?.className)},yo=vo(`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-normal tracking-tightish cursor-pointer transition-all duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`,{variants:{variant:{default:`bg-primary text-primary-foreground shadow-ds-sm hover:bg-primary/90 hover:shadow-ds-md`,destructive:`bg-destructive text-destructive-foreground shadow-ds-sm hover:bg-destructive/90 hover:shadow-ds-md`,success:`bg-success text-success-foreground shadow-ds-sm hover:bg-success/90 hover:shadow-ds-md`,outline:`border border-border/60 bg-background shadow-ds-sm hover:bg-muted/60 hover:shadow-ds-md`,secondary:`bg-secondary/70 text-secondary-foreground hover:bg-secondary hover:shadow-ds-sm`,ghost:`hover:bg-muted/60 hover:text-accent-foreground`,link:`text-primary underline-offset-4 hover:underline active:scale-100`},size:{sm:`h-9 rounded-full px-3.5 text-xs sm:h-8`,default:`h-10 px-4.5 py-2 sm:h-9`,lg:`h-11 rounded-full px-7 sm:h-10 sm:px-8`,icon:`h-10 w-10 rounded-full sm:h-9 sm:w-9`,"icon-touch":`size-11 rounded-full`},fullWidth:{true:`w-full`,false:``}},defaultVariants:{variant:`default`,size:`default`,fullWidth:!1}}),$=F.forwardRef(({className:e,variant:t,size:n,fullWidth:r,asChild:i=!1,loading:a=!1,disabled:o,children:s,...c},l)=>i?(0,I.jsx)(no,{className:Z(yo({variant:t,size:n,fullWidth:r,className:e})),ref:l,"aria-busy":a||void 0,"aria-disabled":o||a||void 0,...c,children:s}):(0,I.jsxs)(`button`,{className:Z(yo({variant:t,size:n,fullWidth:r,className:e})),ref:l,disabled:o||a,"aria-busy":a||void 0,...c,children:[a?(0,I.jsx)(xt,{className:`animate-spin`,"aria-hidden":`true`}):null,s]}));$.displayName=`Button`;var bo={essential:!0,analytics:!1,marketing:!1,preferences:!1},xo={essential:!0,analytics:!0,marketing:!0,preferences:!0},So=`i6ds_cookie_consent`,Co=`2.0`,wo=31536e6,To={status:`unknown`,consent:bo,bannerOpen:!1,preferencesOpen:!1},Eo=To,Do=new Set;function Oo(e){Eo=e;for(let e of Do)e()}function ko(e){return Do.add(e),()=>Do.delete(e)}function Ao(){return Eo}function jo(){return To}function Mo(e){if(!e||typeof e!=`object`)return!1;let t=e;return t.essential===!0&&typeof t.analytics==`boolean`&&typeof t.marketing==`boolean`&&typeof t.preferences==`boolean`}function No(){if(typeof window>`u`||typeof localStorage>`u`)return null;try{let e=localStorage.getItem(So);if(!e)return null;let t=JSON.parse(e),n=typeof t.savedAt==`number`&&t.savedAt<=Date.now()&&Date.now()-t.savedAt<=wo;return t.version!==Co||!n||!Mo(t.consent)?(localStorage.removeItem(So),null):t.consent}catch{return null}}function Po(e){if(!(typeof window>`u`||typeof localStorage>`u`))try{let t={version:Co,savedAt:Date.now(),consent:e};localStorage.setItem(So,JSON.stringify(t))}catch{}}function Fo(){if(typeof window>`u`||Eo.status===`resolved`)return;let e=No();Oo({status:`resolved`,consent:e??bo,bannerOpen:e===null,preferencesOpen:!1})}function Io(e){Po(e),Oo({status:`resolved`,consent:e,bannerOpen:!1,preferencesOpen:!1})}function Lo(){Io(xo)}function Ro(){Io(bo)}function zo(e){Io({...e,essential:!0})}function Bo(){Oo({status:`resolved`,consent:Eo.status===`resolved`?Eo.consent:No()??bo,bannerOpen:!0,preferencesOpen:!0})}function Vo(e){Oo({...Eo,preferencesOpen:e})}function Ho(){if(typeof window<`u`&&typeof localStorage<`u`)try{localStorage.removeItem(So)}catch{}Oo({status:`resolved`,consent:bo,bannerOpen:!0,preferencesOpen:!1})}function Uo(){let e=(0,F.useSyncExternalStore)(ko,Ao,jo);return(0,F.useEffect)(()=>Fo(),[]),{...e,acceptAll:Lo,acceptEssential:Ro,updateConsent:zo,openPreferences:Bo,setPreferencesOpen:Vo,resetConsent:Ho}}var Wo={privacy:`privacy`,ethics:`ethics`,cookies:`cookies.policy`,contract:`checkout.contract`},Go=(0,F.createContext)(null);function Ko(){let e=(0,F.useContext)(Go);if(!e)throw Error(`usePolicyDrawer must be used within PolicyDrawerProvider`);return e}function qo(){return(0,F.useContext)(Go)}function Jo({kind:e,closePolicy:t}){let{t:n}=r(),{openPreferences:a}=Uo(),c=(0,F.useRef)(null),l=Wo[e];return(0,F.useEffect)(()=>{let e=c.current;if(e)return e.showModal(),()=>{e.open&&e.close()}},[]),(0,I.jsx)(`dialog`,{ref:c,"aria-labelledby":`policy-drawer-title`,onCancel:e=>{e.preventDefault(),t()},className:`fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[92%] max-w-xl overflow-hidden border-l border-border/60 bg-background p-0 text-foreground shadow-ds-lg backdrop:bg-foreground/35 sm:w-[min(40rem,80%)]`,children:(0,I.jsxs)(`div`,{className:`flex h-full flex-col`,children:[(0,I.jsxs)(`header`,{className:`flex shrink-0 items-center justify-between gap-4 border-b border-border/60 bg-background/95 p-5 backdrop-blur-sm sm:p-6`,children:[(0,I.jsx)(`h2`,{id:`policy-drawer-title`,className:`font-display text-xl font-semibold`,children:n(`${l}.title`)}),(0,I.jsx)($,{type:`button`,size:`icon`,variant:`ghost`,"aria-label":n(`${l}.close`),onClick:t,children:(0,I.jsx)(Ct,{"aria-hidden":`true`})})]}),(0,I.jsx)(`div`,{className:`flex-1 overflow-y-auto p-5 sm:p-8`,children:e===`contract`?(0,I.jsx)(`p`,{className:`text-sm leading-relaxed text-muted-foreground`,children:n(`checkout.contract.soon`)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`p`,{className:`mb-8 text-sm leading-relaxed text-muted-foreground`,children:n(`${l}.subtitle`)}),e===`privacy`?(0,I.jsx)(o,{}):e===`cookies`?(0,I.jsx)(s,{}):(0,I.jsx)(i,{}),e===`cookies`?(0,I.jsx)($,{type:`button`,className:`mt-8 rounded-full`,onClick:()=>{t(),a()},children:n(`cookies.footerLink`)}):null]})}),e===`contract`?null:(0,I.jsx)(`footer`,{className:`shrink-0 border-t border-border/60 bg-muted/30 p-4 text-center`,children:(0,I.jsx)(`p`,{className:`text-2xs uppercase text-muted-foreground`,children:n(e===`cookies`?`privacy.lastUpdated`:`${l}.lastUpdated`)})})]})})}function Yo({children:e}){let[t,n]=(0,F.useState)(null),r=(0,F.useCallback)(e=>n(e),[]),i=(0,F.useCallback)(()=>n(null),[]),a=(0,F.useMemo)(()=>({openPolicy:r,closePolicy:i}),[r,i]);return(0,I.jsxs)(Go.Provider,{value:a,children:[e,t?(0,I.jsx)(Jo,{kind:t,closePolicy:i}):null]})}var Xo=`modulepreload`,Zo=function(e){return`/`+e},Qo={},$o=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Zo(t,n),t=s(t),t in Qo)return;Qo[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Xo,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},es={home:{top:`top`,socialProof:`clientes`,products:`produtos`,why:`por-que-infinity6`,howItWorks:`plataforma`,outcomes:`resultados`,enterprise:`enterprise`,plans:`planos`},relevance:{top:`top`,model:`modelo`,ingestion:`ingestao`,api:`integracao`,measure:`medicao`,insights:`insights`,learning:`aprendizado`,cta:`relevance-cta`},assortment:{top:`top`,order:`pedido-inteligente`,newItems:`itens-novos`,target:`meta-no-pedido`,levels:`seus-niveis`,results:`resultado-medido`,cycle:`dados-e-ciclo`,cta:`assortment-cta`},forecasting:{top:`top`,monthly:`quanto-vender`,market:`mercado`,levels:`do-total-ao-sku`,confidence:`onde-revisar`,explain:`por-que-esta-previsao`,target:`meta-alcancavel`,accuracy:`acuracia`,cta:`forecasting-cta`},pricing:{top:`top`,margin:`price-to-margin`,turnover:`price-to-turnover`,conversion:`price-to-conversion`,tenders:`licitacoes`,factors:`fatores-do-preco`,rules:`dados-e-regras`,cta:`pricing-cta`},targeting:{top:`top`,audiences:`publicos`,channel:`canal-e-momento`,reach:`alcance`,behavior:`comportamento`,result:`resultado`,data:`dados-e-conexoes`,cta:`targeting-cta`}},ts={url:`/media/assets-v1/2155c8df-68c8-466a-9de1-135c21f61443/footer-infinity6-symbol.png`},ns={url:`/media/assets-v1/f4f29a40-6f3a-479d-a0ad-01ce044ab8ba/footer-infinity6-symbol-light.png`},rs={url:`/media/assets-v1/2987e06e-6281-4ae5-99c0-b3146259c3e6/footer-ecosystem-decision-suite.png`},is={url:`/media/assets-v1/4c41aad2-5c7e-432b-a452-89395b2531e2/footer-ecosystem-decision-suite-light.png`},as={url:`/media/assets-v1/f8fd88e0-3001-4fa8-9b5d-c45ae670a4ec/footer-ecosystem-i6creators.png`},os={url:`/media/assets-v1/19b6a1cd-6824-4f07-a7eb-20bbcd99b09d/footer-ecosystem-i6creators-light.png`},ss={url:`/media/assets-v1/61a4a1fd-b9b3-4d25-a99f-e09986b74a5c/footer-ecosystem-i6creation-stack.png`},cs={url:`/media/assets-v1/ad0ab876-ae04-4bea-a8a1-98a497915014/footer-ecosystem-i6creation-stack-light.png`},ls=`https://infinity6.ai`,us=new Set([`home`,`i6creation-stack`]);function ds(e,t=`home`){let n=e===`es`&&!us.has(t)?`en`:e;return t===`home`?`${ls}/${n}/`:`${ls}/${n}/${t}`}var fs=`https://stack.infinity6.ai`;function ps(e){return e===`pt`?`${fs}/`:`${fs}/${e}/`}var ms=`decida@infinity6.ai`;function hs(e){return[{titleKey:`footer.column.quickLinks`,links:[{labelKey:`footer.link.howItWorks`,target:{kind:`route`,to:`/$lang`,hash:es.home.howItWorks}},{labelKey:`footer.link.enterprise`,target:{kind:`route`,to:`/$lang`,hash:es.home.enterprise}},{labelKey:`footer.link.pricing`,target:{kind:`route`,to:`/$lang/pricing`}},{labelKey:`footer.link.cases`,target:{kind:`route`,to:`/$lang/success-stories`}},{labelKey:`blog.nav.blog`,target:{kind:`route`,to:`/$lang/i6-blog`}},{labelKey:`blog.nav.media`,target:{kind:`route`,to:`/$lang/i6-midia`}}]},{titleKey:`footer.column.products`,links:[{labelKey:`footer.link.assortment`,target:{kind:`route`,to:`/$lang/products/assortment`}},{labelKey:`footer.link.forecasting`,target:{kind:`route`,to:`/$lang/products/forecasting`}},{labelKey:`footer.link.productPricing`,target:{kind:`route`,to:`/$lang/products/pricing`}},{labelKey:`footer.link.discovery`,target:{kind:`route`,to:`/$lang/products/relevance`}},{labelKey:`footer.link.targeting`,target:{kind:`route`,to:`/$lang/products/targeting`}}]},{titleKey:`footer.column.contact`,links:[{labelKey:`footer.link.contactUs`,target:{kind:`route`,to:`/$lang/demo`,search:{tipo:`contato`}}},{labelKey:`footer.link.demo`,target:{kind:`route`,to:`/$lang/demo`}},{labelKey:`footer.link.platformAccess`,target:{kind:`anchor`,href:e}},{label:ms,target:{kind:`anchor`,href:`mailto:${ms}`}}]}]}function gs(e){return[{id:`decision`,brand:`i6 Decision Suite`,labelKey:`footer.ecosystem.decide`},{id:`creators`,brand:`i6Creators`,labelKey:`footer.ecosystem.connect`,href:ds(e,`i6creators`)},{id:`creationStack`,brand:`i6Creation Stack`,labelKey:`footer.ecosystem.build`,href:ds(e,`i6creation-stack`)}]}var _s=[{id:`linkedin`,label:`LinkedIn`,href:`https://www.linkedin.com/company/infinity6`},{id:`youtube`,label:`YouTube`,href:`https://www.youtube.com/@infinity6ai`},{id:`instagram`,label:`Instagram`},{id:`tiktok`,label:`TikTok`}];function vs(e){return e.kind===`route`?e.to===`/$lang/pricing`?{cta:{name:`see_plans`,location:`footer`}}:e.to===`/$lang/demo`?e.search?.tipo===`contato`?{cta:{name:`contact`,location:`footer`}}:{cta:{name:`book_demo`,location:`footer`}}:{}:{}}var ys={decision:{light:rs.url,dark:is.url},creators:{light:as.url,dark:os.url},creationStack:{light:ss.url,dark:cs.url}};function bs({size:e=16}){return(0,I.jsx)(`svg`,{viewBox:`0 0 24 24`,width:e,height:e,fill:`currentColor`,"aria-hidden":`true`,children:(0,I.jsx)(`path`,{d:`M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z`})})}var xs={linkedin:(0,I.jsx)(bt,{size:16,"aria-hidden":`true`}),youtube:(0,I.jsx)(wt,{size:16,"aria-hidden":`true`}),instagram:(0,I.jsx)(yt,{size:16,"aria-hidden":`true`}),tiktok:(0,I.jsx)(bs,{size:16})};function Ss({light:e,dark:t,alt:n,className:r}){return(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`img`,{src:e,alt:n,className:Z(r,`dark:hidden`),loading:`lazy`,draggable:!1}),(0,I.jsx)(`img`,{src:t,alt:n,className:Z(r,`hidden dark:block`),loading:`lazy`,draggable:!1})]})}function Cs({label:e}){return(0,I.jsxs)(`div`,{className:`relative mb-6 border-t border-border pt-4`,children:[(0,I.jsx)(`span`,{"aria-hidden":`true`,className:`absolute -top-px left-0 h-0.5 w-6 bg-product-accent`}),(0,I.jsx)(`h3`,{className:`font-sans text-sm font-semibold tracking-[-0.011em] text-muted-foreground`,children:e})]})}var ws=`text-sm text-foreground/75 transition-colors hover:text-product-accent`,Ts=`grid h-[34px] w-[34px] place-items-center border border-border text-foreground/65 transition-colors hover:border-product-accent hover:text-product-accent`,Es=`text-[12.5px] font-medium tracking-[-0.005em] text-foreground/60 transition-colors hover:text-product-accent`;function Ds({signInHref:e,legal:t,className:n}){let{t:i,locale:a}=r(),{openPreferences:o}=Uo(),{openPolicy:s}=Ko(),c=hs(e),l=gs(Bn(a)),u=t??i(`footer.legal`,{year:String(new Date().getFullYear())}),d=i(`footer.column.social`);return(0,I.jsx)(`footer`,{className:Z(`border-t border-border bg-secondary/30 font-sans`,n),children:(0,I.jsxs)(`div`,{className:`mx-auto w-full max-w-[80rem] px-6 pb-8 pt-[22px] sm:px-8`,children:[(0,I.jsxs)(`div`,{className:`flex flex-col items-start gap-4 pb-[14px] md:flex-row md:items-center md:justify-between md:gap-4 md:pb-[18px]`,children:[(0,I.jsxs)(`div`,{className:`flex flex-col items-start gap-1.5`,children:[(0,I.jsx)(Ss,{light:ts.url,dark:ns.url,alt:`infinity6`,className:`h-[26px] w-auto shrink-0 md:h-7`}),(0,I.jsxs)(`p`,{className:`font-display text-[15px] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground`,children:[(0,I.jsx)(`span`,{className:`text-product-accent`,children:i(`footer.slogan.lead`)}),` `,i(`footer.slogan.rest`)]})]}),(0,I.jsxs)(`nav`,{"aria-label":i(`footer.ecosystem.title`),className:`flex w-full flex-wrap items-center gap-3.5 md:w-auto md:flex-nowrap md:gap-[22px]`,children:[(0,I.jsx)(`span`,{className:`w-full border-l-2 border-product-accent pl-2.5 font-display text-[13px] font-semibold leading-[1.15] tracking-[-0.015em] text-foreground md:w-auto md:border-l-0 md:border-r-2 md:py-2 md:pl-0 md:pr-[22px]`,children:i(`footer.ecosystem.title`)}),(0,I.jsx)(`div`,{className:`grid w-full grid-cols-3 gap-2.5 md:flex md:w-auto md:gap-[30px]`,children:l.map(e=>(0,I.jsxs)(`div`,{className:`flex flex-col items-start gap-1.5`,children:[(0,I.jsx)(Ss,{light:ys[e.id].light,dark:ys[e.id].dark,alt:e.brand,className:`h-3 w-auto md:h-4 xl:h-[17px]`}),e.href?(0,I.jsxs)(`a`,{href:e.href,target:`_blank`,rel:`noopener noreferrer`,className:`group inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[-0.005em] text-muted-foreground transition-colors duration-[250ms] ease-out hover:text-product-accent md:text-[11.5px]`,children:[(0,I.jsx)(`span`,{"aria-hidden":`true`,className:`h-[5px] w-[5px] rounded-full bg-product-accent transition-transform duration-[250ms] ease-out group-hover:scale-[1.3]`}),i(e.labelKey),(0,I.jsxs)(`span`,{className:`sr-only`,children:[` `,e.brand,`, `,i(`footer.ecosystem.newTab`)]}),(0,I.jsx)(_t,{size:12,"aria-hidden":`true`})]}):(0,I.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[-0.005em] text-muted-foreground md:text-[11.5px]`,children:[(0,I.jsx)(`span`,{"aria-hidden":`true`,className:`h-[5px] w-[5px] rounded-full bg-product-accent`}),i(e.labelKey)]})]},e.id))})]})]}),(0,I.jsxs)(`div`,{className:`grid grid-cols-2 gap-x-5 gap-y-10 pb-10 pt-[18px] md:grid-cols-4 md:gap-x-9 md:pb-9`,children:[c.map(e=>(0,I.jsxs)(`nav`,{"aria-label":i(e.titleKey),className:`min-w-0`,children:[(0,I.jsx)(Cs,{label:i(e.titleKey)}),(0,I.jsx)(`ul`,{className:`flex flex-col gap-4`,children:e.links.map(e=>{let t=e.label??i(e.labelKey??``);return(0,I.jsx)(`li`,{children:(0,I.jsx)(W,{target:e.target,...vs(e.target),className:ws,children:t})},e.labelKey??e.label)})})]},e.titleKey)),(0,I.jsxs)(`div`,{className:`col-span-2 md:col-span-1`,children:[(0,I.jsx)(Cs,{label:d}),(0,I.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:_s.map(e=>e.href?(0,I.jsx)(`a`,{href:e.href,target:`_blank`,rel:`noopener noreferrer`,"aria-label":e.label,className:Ts,children:xs[e.id]},e.id):(0,I.jsx)(`span`,{className:Ts,"aria-hidden":`true`,children:xs[e.id]},e.id))})]})]}),(0,I.jsxs)(`div`,{className:`flex flex-col-reverse gap-5 border-t border-border pt-7 md:flex-row md:items-center md:justify-between`,children:[(0,I.jsx)(`p`,{className:`text-xs text-foreground/60`,children:u}),(0,I.jsxs)(`div`,{className:`flex flex-wrap gap-x-6 gap-y-3`,children:[(0,I.jsx)(`button`,{type:`button`,"data-policy":`privacy`,onClick:()=>s(`privacy`),className:Es,children:i(`footer.privacy`)}),(0,I.jsx)(`button`,{type:`button`,"data-policy":`ethics`,onClick:()=>s(`ethics`),className:Es,children:i(`footer.ethics`)}),(0,I.jsx)(`button`,{type:`button`,"data-app-only":``,onClick:o,className:Es,children:i(`cookies.footerLink`)})]})]})]})})}var Os={wordmark:{url:`/media/assets-v1/7f92259e-9269-4f64-8902-8fd45649e444/i6-decision-suite-logo-v7.png`}.url,suite:{url:`/media/assets-v1/37ad194f-2c02-4fdd-bf2e-be240a9959c0/i6-decision-suite-logo-v8.png`}.url},ks={wordmark:{md:`h-7 sm:h-8`,lg:`h-[3.04rem] sm:h-[3.312rem] xl:h-[3.6rem]`},suite:{md:`h-[1.725rem] sm:h-[2.0125rem]`,lg:`h-[2.35rem] sm:h-[2.558rem] xl:h-[2.766rem]`}};function As({alt:e,size:t=`md`,variant:n=`wordmark`,className:r}){return(0,I.jsx)(`img`,{src:Os[n],alt:e,className:Z(`w-auto flex-shrink-0 select-none`,ks[n][t],r),draggable:!1})}var js=[{code:`pt`,label:`Português`},{code:`en`,label:`English`},{code:`es`,label:`Español`}];function Ms({variant:e=`inline`,className:t}){let n=lt({select:e=>e.location.pathname}),r=Bn(zn(n)),i=ze();function a(e){e!==r&&i({to:Vn(n,e)})}let o=e===`pills`;return(0,I.jsxs)(`div`,{className:Z(`items-center`,o?`flex`:`gap-2.5`,t),children:[o?null:(0,I.jsx)(`span`,{"aria-hidden":!0,className:`block h-7 w-px bg-border`}),(0,I.jsx)(`div`,{role:`group`,"aria-label":`Idioma / Language`,className:Z(`flex items-center`,o?`gap-2`:`gap-1`),children:js.map(({code:e,label:t})=>{let n=e===r;return(0,I.jsx)(`button`,{type:`button`,lang:e,"aria-label":t,"aria-pressed":n,onClick:()=>a(e),className:Z(`text-xs uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`,o?Z(`rounded-full border px-4 py-1.5 font-semibold`,n?`border-primary bg-primary text-primary-foreground`:`border-border text-foreground/60 hover:text-foreground`):Z(`rounded-full px-1.5 py-1`,n?`font-bold text-primary`:`font-semibold text-foreground/45 hover:text-foreground`)),children:e},e)})})]})}var Ns={url:`/media/assets-v1/935e0b1e-3608-468e-aff8-15cf4e427082/infinity6-horizontal-transparent.png`};function Ps({className:e,variant:t=`pill`}){let{t:n,locale:i}=r(),a=ds(Bn(i));return t===`under-logo`?(0,I.jsxs)(`a`,{href:a,target:`_blank`,rel:`noopener noreferrer`,className:Z(`inline-flex items-center gap-1 rounded-full text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground/60 transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`,e),children:[(0,I.jsx)(`span`,{children:n(`nav.poweredBy`)}),(0,I.jsx)(`img`,{src:Ns.url,alt:`infinity6`,className:`h-2.5 w-auto max-w-[3.6rem] object-contain opacity-70`,draggable:!1})]}):(0,I.jsxs)(`a`,{href:a,target:`_blank`,rel:`noopener noreferrer`,className:Z(`inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-3 py-1.5 backdrop-blur-sm transition-all hover:border-border hover:shadow-ds-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`,e),children:[(0,I.jsx)(`span`,{className:`text-[11px] font-medium uppercase tracking-wide text-muted-foreground`,children:n(`nav.poweredBy`)}),(0,I.jsx)(`img`,{src:Ns.url,alt:`infinity6`,className:`h-[0.85rem] w-auto max-w-[5.1rem] object-contain`,draggable:!1})]})}function Fs(){let{t:e,locale:t}=r();return{lang:Bn(t),entries:[{key:`blog`,to:`/$lang/i6-blog`,label:e(`blog.nav.blog`),tagline:e(`blog.nav.blogTagline`)},{key:`media`,to:`/$lang/i6-midia`,label:e(`blog.nav.media`),tagline:e(`blog.nav.mediaTagline`)}]}}function Is({label:e}){let[t,n]=F.useState(!1),{lang:r,entries:i}=Fs(),a=F.useRef(null),o=()=>{a.current&&clearTimeout(a.current),a.current=null};return F.useEffect(()=>o,[]),(0,I.jsxs)(`div`,{className:`relative`,onMouseEnter:()=>{o(),n(!0)},onMouseLeave:()=>{o(),a.current=setTimeout(()=>n(!1),120)},onFocus:()=>n(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||n(!1)},children:[(0,I.jsxs)(`button`,{type:`button`,"aria-expanded":t,"data-static-href":`/${r}/i6-blog/`,onClick:()=>n(e=>!e),className:`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm text-muted-foreground transition-colors duration-200 hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`,children:[e,(0,I.jsx)(vt,{"aria-hidden":!0,className:Z(`size-3.5 transition-transform duration-200`,t&&`rotate-180`)})]}),t?(0,I.jsx)(`div`,{className:`absolute left-0 top-full z-50 pt-2`,children:(0,I.jsx)(`ul`,{className:`w-80 rounded-2xl border border-border/60 bg-popover p-2 shadow-ds-lg`,children:i.map(e=>(0,I.jsx)(`li`,{children:(0,I.jsxs)(L,{to:e.to,params:{lang:r},onClick:()=>n(!1),className:`block rounded-xl px-3 py-3 transition-colors hover:bg-muted/60`,children:[(0,I.jsx)(`span`,{className:`block text-sm font-medium text-foreground`,children:e.label}),(0,I.jsx)(`span`,{className:`mt-1 block text-xs leading-relaxed text-muted-foreground`,children:e.tagline})]})},e.key))})}):null]})}function Ls({onNavigate:e}){let{lang:t,entries:n}=Fs();return(0,I.jsx)(`ul`,{className:`flex flex-col gap-1 pl-3`,children:n.map(n=>(0,I.jsx)(`li`,{children:(0,I.jsx)(L,{to:n.to,params:{lang:t},onClick:e,className:`flex h-11 items-center rounded-xl px-3 text-sm text-foreground transition-colors hover:bg-muted/60`,children:n.label})},n.key))})}var Rs=[{id:`assortment`,labelKey:`products.assortment`,taglineKey:`products.assortment.tagline`,imageUrl:{url:`/media/assets-v1/6fc68dd2-3d55-4670-af43-f6a9f3b8d5ad/mega-menu-assortment-1x.webp`}.url,imageUrl2x:{url:`/media/assets-v1/0c271cca-ac5d-4d90-888b-0217992a245e/mega-menu-assortment-2x.webp`}.url,href:`/$lang/products/assortment`},{id:`forecasting`,labelKey:`products.forecasting`,taglineKey:`products.forecasting.tagline`,imageUrl:{url:`/media/assets-v1/ac5dd156-1788-41d0-8449-8e00ca4076a1/mega-menu-forecasting-1x.webp`}.url,imageUrl2x:{url:`/media/assets-v1/2414b104-142b-4a14-b593-2f9b8b4fec7f/mega-menu-forecasting-2x.webp`}.url,href:`/$lang/products/forecasting`},{id:`pricing`,labelKey:`products.pricing`,taglineKey:`products.pricing.tagline`,imageUrl:{url:`/media/assets-v1/f4f17a06-c1d2-4196-a197-8397cb9351ae/mega-menu-pricing-1x.webp`}.url,imageUrl2x:{url:`/media/assets-v1/1e176a62-c972-4297-9665-8fe4098286c7/mega-menu-pricing-2x.webp`}.url,href:`/$lang/products/pricing`},{id:`relevance`,labelKey:`products.relevance.name`,taglineKey:`products.relevance.tagline`,imageUrl:{url:`/media/assets-v1/b1079620-651a-4ec1-ac37-51e9347f683c/mega-menu-relevance-1x.webp`}.url,imageUrl2x:{url:`/media/assets-v1/9ada659b-dda8-4304-b173-0ab15fe4245a/mega-menu-relevance-2x.webp`}.url,href:`/$lang/products/relevance`},{id:`targeting`,labelKey:`products.targeting`,taglineKey:`products.targeting.tagline`,imageUrl:{url:`/media/assets-v1/27d0405d-f2f7-46e4-b18b-e345d2afd21a/mega-menu-targeting-1x.webp`}.url,imageUrl2x:{url:`/media/assets-v1/ce4ec1b5-abf5-4143-8a0a-cbd058d1c3cc/mega-menu-targeting-2x.webp`}.url,href:`/$lang/products/targeting`}],zs=Rs.filter(e=>Jn(e.id)),Bs=428.7,Vs=131.9,Hs=zs.length===Rs.length,Us=120,Ws=160;function Gs(){return lt({select:e=>Bn(zn(e.location.pathname))})}function Ks({label:e,className:t}){let{t:n}=r(),i=Gs(),[a,o]=F.useState(!1),[s,c]=F.useState(0),l=F.useRef(null),u=F.useRef(null),d=F.useRef(void 0),f=F.useRef(void 0),p=F.useRef(null),m=F.useRef(null),[h,g]=F.useState(0);F.useEffect(()=>()=>{clearTimeout(d.current),clearTimeout(f.current)},[]),F.useLayoutEffect(()=>{if(Hs||!a)return;function e(){let e=p.current,t=m.current,n=u.current;if(!e||!t||!n)return;let r=e.getBoundingClientRect(),i=n.getBoundingClientRect(),a=window.getComputedStyle(e),o=parseFloat(a.paddingLeft)||0,s=parseFloat(a.paddingRight)||0,c=r.width-o-s,l=t.offsetWidth,d=i.left+i.width/2-(r.left+o)-l/2,f=Math.max(0,c-l);g(Math.min(Math.max(d,0),f))}return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[a]);function _(){clearTimeout(d.current),clearTimeout(f.current),o(!0)}function v(){clearTimeout(f.current),clearTimeout(d.current),d.current=setTimeout(()=>o(!0),Us)}function y(){clearTimeout(d.current),clearTimeout(f.current),f.current=setTimeout(()=>{o(!1),c(0)},Ws)}function b(e){e.key===`Escape`&&a&&(e.preventDefault(),clearTimeout(d.current),clearTimeout(f.current),o(!1),c(0),u.current?.focus()),(e.key===`ArrowDown`||e.key===`Enter`)&&!a&&(e.preventDefault(),_())}return(0,I.jsxs)(`div`,{ref:l,className:Z(`contents`,t),onMouseEnter:v,onMouseLeave:y,onFocus:_,onBlur:e=>{l.current?.contains(e.relatedTarget)||y()},onKeyDown:b,children:[(0,I.jsxs)(`button`,{ref:u,type:`button`,"aria-expanded":a,"aria-haspopup":`true`,"data-static-href":`/${i}/#${es.home.products}`,className:Z(`inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-sm transition-colors duration-200`,`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`,a?`bg-muted/60 text-foreground`:`text-muted-foreground hover:bg-muted/60 hover:text-foreground`),children:[e,(0,I.jsx)(vt,{"aria-hidden":!0,className:Z(`size-3.5 transition-transform duration-200`,a&&`rotate-180`)})]}),a?(0,I.jsx)(`div`,{ref:p,className:`absolute inset-x-0 top-full z-50 px-5 pt-2 sm:px-8`,children:(0,I.jsx)(`div`,{ref:m,role:`menu`,"aria-label":e,"data-products-mega-menu-panel":!0,style:Hs?void 0:{marginLeft:h},className:Z(`flex min-h-80 w-fit gap-2 rounded-2xl border border-border/60 bg-background p-3 shadow-ds-lg animate-in fade-in-0 slide-in-from-top-1 duration-200 motion-reduce:animate-none`,Hs?`mx-auto max-w-[72rem]`:`max-w-[min(72rem,calc(100vw-2.5rem))]`),children:zs.map((e,t)=>(0,I.jsx)(Js,{entry:e,index:t,expanded:t===s,onHover:()=>c(t),label:n(e.labelKey),tagline:n(e.taglineKey),unavailableLabel:n(`products.megamenu.comingSoon`)},e.labelKey))})}):null]})}function qs(e){e&&hi({contentType:`mega_menu`,itemId:Ci({kind:`route`,to:e})})}function Js({entry:e,index:t,expanded:n,onHover:r,label:i,tagline:a,unavailableLabel:o}){let s=Gs(),c=String(t+1).padStart(2,`0`),l=(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`div`,{"aria-hidden":!n,className:Z(`flex h-full flex-col transition-opacity duration-300 motion-reduce:transition-none`,n?`opacity-100 delay-100`:`pointer-events-none absolute inset-0 opacity-0`),children:[(0,I.jsx)(`div`,{className:`relative h-32 shrink-0 overflow-hidden rounded-xl bg-muted`,children:(0,I.jsx)(`img`,{src:e.imageUrl,srcSet:`${e.imageUrl} 1x, ${e.imageUrl2x} 2x`,alt:``,"data-mega-menu-image":e.labelKey,className:`h-full w-full object-cover`})}),(0,I.jsx)(`p`,{className:`mt-3 text-sm font-semibold tracking-tightish text-foreground`,children:i}),(0,I.jsx)(`p`,{"data-mega-menu-tagline":!0,className:`mt-1 text-xs leading-relaxed text-muted-foreground`,children:a})]}),(0,I.jsxs)(`div`,{"aria-hidden":n,className:Z(`flex h-full flex-col justify-between transition-opacity duration-200 motion-reduce:transition-none`,n?`pointer-events-none absolute inset-0 opacity-0`:`opacity-100`),children:[(0,I.jsx)(`span`,{className:`text-xs font-medium tabular-nums text-muted-foreground`,children:c}),(0,I.jsx)(`span`,{className:`text-sm font-medium leading-snug tracking-tightish text-foreground`,children:i})]})]}),u=Z(`relative h-80 min-w-0 shrink overflow-hidden rounded-2xl border p-4 text-left`,`transition-[width,background-color,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none`,n?`border-border/60 bg-card shadow-ds-sm`:`border-border/60 bg-card/60`,e.href?`hover:border-border/60`:`cursor-default`),d={width:n?Bs:Vs};return(0,I.jsx)(`div`,{onMouseEnter:r,className:`contents`,children:e.href?(0,I.jsx)(L,{to:e.href,params:{lang:s},role:`menuitem`,onFocus:r,onClick:()=>qs(e.href),className:Z(u,`block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`),"data-mega-menu-item":c,"data-product-key":e.labelKey,"data-expanded":n?`true`:`false`,style:d,children:l}):(0,I.jsx)(`span`,{role:`menuitem`,"aria-disabled":`true`,title:o,className:Z(u,`block opacity-60`,!n&&`hover:bg-card`),"data-mega-menu-item":c,"data-product-key":e.labelKey,"data-expanded":n?`true`:`false`,style:d,children:l})})}function Ys({onNavigate:e}){let{t}=r(),n=Gs();return(0,I.jsx)(`ul`,{className:`flex flex-col gap-1 pl-3`,children:zs.map(r=>{let i=t(r.labelKey);return r.href?(0,I.jsx)(`li`,{children:(0,I.jsx)(L,{to:r.href,params:{lang:n},onClick:()=>{qs(r.href),e?.()},className:`flex h-11 items-center rounded-xl px-3 text-sm text-foreground transition-colors hover:bg-muted/60`,children:i})},r.labelKey):(0,I.jsx)(`li`,{children:(0,I.jsxs)(`span`,{"aria-disabled":`true`,className:`flex h-11 cursor-default items-center justify-between rounded-xl px-3 text-sm text-muted-foreground`,children:[i,(0,I.jsx)(`span`,{className:`text-xs`,children:t(`products.megamenu.comingSoon`)})]})},r.labelKey)})})}function Xs({navItems:e,signInHref:t,signInLabel:n,className:i}){let[a,o]=F.useState(!1),{t:s}=r(),c=n??s(`nav.signIn`);return(0,I.jsxs)(`header`,{className:Z(`sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-md`,i),children:[(0,I.jsxs)(`div`,{className:`mx-auto flex h-18 w-full max-w-[80rem] items-center gap-6 px-5 sm:px-8`,children:[(0,I.jsxs)(`div`,{className:`flex shrink-0 flex-col items-end`,children:[(0,I.jsxs)(W,{target:{kind:`route`,to:`/$lang`},className:`flex shrink-0 items-center rounded-full`,children:[(0,I.jsx)(`span`,{className:`sr-only`,children:s(`nav.home`)}),(0,I.jsx)(As,{alt:``,variant:`suite`,size:`lg`})]}),(0,I.jsx)(Ps,{variant:`under-logo`,className:`-mt-px -translate-x-[9.5px] xl:-translate-x-[10.5px]`})]}),(0,I.jsx)(`nav`,{"aria-label":s(`nav.main`),className:`hidden min-w-0 flex-1 lg:block`,children:(0,I.jsx)(`ul`,{className:`flex items-center gap-1`,children:e.map(e=>(0,I.jsx)(`li`,{children:e.target.kind===`products-menu`?(0,I.jsx)(Ks,{label:s(e.labelKey)}):e.target.kind===`intelligence-menu`?(0,I.jsx)(Is,{label:s(e.labelKey)}):e.target.kind===`static`?(0,I.jsx)(`span`,{"aria-disabled":`true`,className:`inline-flex h-9 cursor-default items-center rounded-full px-3.5 text-sm text-muted-foreground`,children:s(e.labelKey)}):(0,I.jsx)(W,{target:e.target,className:`inline-flex h-9 items-center rounded-full px-3.5 text-sm text-muted-foreground transition-colors duration-200 hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`,children:s(e.labelKey)})},e.labelKey))})}),(0,I.jsxs)(`div`,{className:`ml-auto flex shrink-0 items-center gap-2`,children:[(0,I.jsx)($,{asChild:!0,size:`sm`,className:`hidden sm:inline-flex`,children:(0,I.jsx)(W,{target:{kind:`route`,to:`/$lang/pricing`},cta:{name:`start_now`,location:`header`},children:s(`nav.startNow`)})}),(0,I.jsx)($,{asChild:!0,variant:`outline`,size:`sm`,className:`hidden sm:inline-flex`,children:(0,I.jsx)(W,{target:{kind:`route`,to:`/$lang/demo`},cta:{name:`book_demo`,location:`header`},children:s(`nav.demo`)})}),(0,I.jsx)($,{asChild:!0,variant:`outline`,size:`sm`,className:`hidden sm:inline-flex`,children:(0,I.jsx)(`a`,{href:t,children:c})}),(0,I.jsx)(Ms,{className:`ml-1.5 hidden sm:flex`}),(0,I.jsx)($,{variant:`ghost`,size:`icon`,className:`lg:hidden`,"aria-label":s(a?`nav.closeMenu`:`nav.openMenu`),"aria-expanded":a,"aria-controls":`public-mobile-nav`,"data-app-only":``,onClick:()=>o(e=>!e),children:a?(0,I.jsx)(Ct,{"aria-hidden":!0}):(0,I.jsx)(St,{"aria-hidden":!0})})]})]}),a?(0,I.jsx)(`nav`,{id:`public-mobile-nav`,"aria-label":s(`nav.mainMobile`),className:`border-t border-border/60 bg-background lg:hidden`,children:(0,I.jsxs)(`ul`,{className:`mx-auto flex w-full max-w-[80rem] flex-col gap-1 px-5 py-4 sm:px-8`,children:[e.map(e=>(0,I.jsx)(`li`,{children:e.target.kind===`products-menu`?(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`p`,{className:`flex h-11 items-center px-3 text-sm font-medium text-foreground`,children:s(e.labelKey)}),(0,I.jsx)(Ys,{onNavigate:()=>o(!1)})]}):e.target.kind===`intelligence-menu`?(0,I.jsxs)(`div`,{children:[(0,I.jsx)(`p`,{className:`flex h-11 items-center px-3 text-sm font-medium text-foreground`,children:s(e.labelKey)}),(0,I.jsx)(Ls,{onNavigate:()=>o(!1)})]}):e.target.kind===`static`?(0,I.jsx)(`span`,{"aria-disabled":`true`,className:`flex h-11 cursor-default items-center rounded-xl px-3 text-sm text-muted-foreground`,children:s(e.labelKey)}):(0,I.jsx)(W,{target:e.target,onClick:()=>o(!1),className:`flex h-11 items-center rounded-xl px-3 text-sm text-foreground transition-colors hover:bg-muted/60`,children:s(e.labelKey)})},e.labelKey)),(0,I.jsx)(`li`,{className:`pt-2 sm:hidden`,children:(0,I.jsx)($,{asChild:!0,fullWidth:!0,children:(0,I.jsx)(W,{target:{kind:`route`,to:`/$lang/pricing`},cta:{name:`start_now`,location:`header_mobile`},onClick:()=>o(!1),children:s(`nav.startNow`)})})}),(0,I.jsx)(`li`,{className:`pt-2 sm:hidden`,children:(0,I.jsx)($,{asChild:!0,variant:`outline`,fullWidth:!0,children:(0,I.jsx)(W,{target:{kind:`route`,to:`/$lang/demo`},cta:{name:`book_demo`,location:`header_mobile`},onClick:()=>o(!1),children:s(`nav.demo`)})})}),(0,I.jsx)(`li`,{className:`pt-2 sm:hidden`,children:(0,I.jsx)($,{asChild:!0,variant:`outline`,fullWidth:!0,children:(0,I.jsx)(`a`,{href:t,children:c})})}),(0,I.jsx)(`li`,{className:`pt-2 sm:hidden`,children:(0,I.jsx)(Ms,{variant:`pills`,className:`mt-2`})})]})}):null]})}export{wn as $,je as $t,bi as A,v as An,Pt as At,$n as B,Ct as Bt,Zr as C,re as Cn,Vt as Ct,mi as D,f as Dn,Lt as Dt,di as E,C as En,Rt as Et,Nr as F,kt as Ft,Un as G,R as Gt,Gn as H,bt as Ht,Br as I,Ot as It,_n as J,st as Jt,zn as K,lt as Kt,lr as L,Dt as Lt,kr as M,d as Mn,Mt,Rr as N,l as Nn,jt as Nt,li as O,_ as On,It as Ot,zr as P,At as Pt,Cn as Q,Re as Qt,Zn as R,Et as Rt,wi as S,p as Sn,Ht as St,_i as T,m as Tn,zt as Tt,Jn as U,vt as Ut,Kn as V,xt as Vt,Wn as W,_t as Wt,In as X,L as Xt,vn as Y,ot as Yt,Fn as Z,ze as Zt,to as _,g as _n,qt as _t,ds as a,he as an,on as at,xi as b,E as bn,Wt as bt,es as c,P as cn,nn as ct,qo as d,ue as dn,$t as dt,we as en,Tn as et,Ko as f,j as fn,Qt as ft,vo as g,se as gn,Jt as gt,$ as h,S as hn,Yt as ht,ps as i,be as in,xn as it,Lr as j,u as jn,Nt as jt,hi as k,ie as kn,Ft as kt,$o as l,D as ln,tn as lt,Uo as m,k as mn,Xt as mt,Ns as n,Se as nn,bn as nt,ns as o,ge as on,an as ot,Ao as p,ce as pn,Zt as pt,Bn as q,ct as qt,Ds as r,ye as rn,Rn as rt,ts as s,de as sn,rn as st,Xs as t,Ce as tn,Ln as tt,Yo as u,M as un,en as ut,$a as v,T as vn,Kt as vt,Xr as w,h as wn,Bt as wt,W as x,oe as xn,Ut as xt,Z as y,b as yn,Gt as yt,Xn as z,Tt as zt};