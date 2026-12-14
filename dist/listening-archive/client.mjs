var Z0=Object.create;var gu=Object.defineProperty;var V0=Object.getOwnPropertyDescriptor;var J0=Object.getOwnPropertyNames;var $0=Object.getPrototypeOf,F0=Object.prototype.hasOwnProperty;var Ve=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var W0=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of J0(e))!F0.call(t,l)&&l!==a&&gu(t,l,{get:()=>e[l],enumerable:!(n=V0(e,l))||n.enumerable});return t};var nt=(t,e,a)=>(a=t!=null?Z0($0(t)):{},W0(e||!t||!t.__esModule?gu(a,"default",{value:t,enumerable:!0}):a,t));var Mu=Ve(yt=>{"use strict";function Ar(t,e){var a=t.length;t.push(e);t:for(;0<a;){var n=a-1>>>1,l=t[n];if(0<Ri(l,e))t[n]=e,t[a]=l,a=n;else break t}}function Je(t){return t.length===0?null:t[0]}function Bi(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;t:for(var n=0,l=t.length,i=l>>>1;n<i;){var o=2*(n+1)-1,r=t[o],s=o+1,c=t[s];if(0>Ri(r,a))s<l&&0>Ri(c,r)?(t[n]=c,t[s]=a,n=s):(t[n]=r,t[o]=a,n=o);else if(s<l&&0>Ri(c,a))t[n]=c,t[s]=a,n=s;else break t}}return e}function Ri(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}yt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(hu=performance,yt.unstable_now=function(){return hu.now()}):(Tr=Date,vu=Tr.now(),yt.unstable_now=function(){return Tr.now()-vu});var hu,Tr,vu,na=[],Ma=[],I0=1,Ce=null,te=3,Nr=!1,zl=!1,Ml=!1,Dr=!1,yu=typeof setTimeout=="function"?setTimeout:null,wu=typeof clearTimeout=="function"?clearTimeout:null,bu=typeof setImmediate<"u"?setImmediate:null;function Hi(t){for(var e=Je(Ma);e!==null;){if(e.callback===null)Bi(Ma);else if(e.startTime<=t)Bi(Ma),e.sortIndex=e.expirationTime,Ar(na,e);else break;e=Je(Ma)}}function Or(t){if(Ml=!1,Hi(t),!zl)if(Je(na)!==null)zl=!0,En||(En=!0,Tn());else{var e=Je(Ma);e!==null&&_r(Or,e.startTime-t)}}var En=!1,Tl=-1,Su=5,ku=-1;function zu(){return Dr?!0:!(yt.unstable_now()-ku<Su)}function Er(){if(Dr=!1,En){var t=yt.unstable_now();ku=t;var e=!0;try{t:{zl=!1,Ml&&(Ml=!1,wu(Tl),Tl=-1),Nr=!0;var a=te;try{e:{for(Hi(t),Ce=Je(na);Ce!==null&&!(Ce.expirationTime>t&&zu());){var n=Ce.callback;if(typeof n=="function"){Ce.callback=null,te=Ce.priorityLevel;var l=n(Ce.expirationTime<=t);if(t=yt.unstable_now(),typeof l=="function"){Ce.callback=l,Hi(t),e=!0;break e}Ce===Je(na)&&Bi(na),Hi(t)}else Bi(na);Ce=Je(na)}if(Ce!==null)e=!0;else{var i=Je(Ma);i!==null&&_r(Or,i.startTime-t),e=!1}}break t}finally{Ce=null,te=a,Nr=!1}e=void 0}}finally{e?Tn():En=!1}}}var Tn;typeof bu=="function"?Tn=function(){bu(Er)}:typeof MessageChannel<"u"?(Cr=new MessageChannel,xu=Cr.port2,Cr.port1.onmessage=Er,Tn=function(){xu.postMessage(null)}):Tn=function(){yu(Er,0)};var Cr,xu;function _r(t,e){Tl=yu(function(){t(yt.unstable_now())},e)}yt.unstable_IdlePriority=5;yt.unstable_ImmediatePriority=1;yt.unstable_LowPriority=4;yt.unstable_NormalPriority=3;yt.unstable_Profiling=null;yt.unstable_UserBlockingPriority=2;yt.unstable_cancelCallback=function(t){t.callback=null};yt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Su=0<t?Math.floor(1e3/t):5};yt.unstable_getCurrentPriorityLevel=function(){return te};yt.unstable_next=function(t){switch(te){case 1:case 2:case 3:var e=3;break;default:e=te}var a=te;te=e;try{return t()}finally{te=a}};yt.unstable_requestPaint=function(){Dr=!0};yt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=te;te=t;try{return e()}finally{te=a}};yt.unstable_scheduleCallback=function(t,e,a){var n=yt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=a+l,t={id:I0++,callback:e,priorityLevel:t,startTime:a,expirationTime:l,sortIndex:-1},a>n?(t.sortIndex=a,Ar(Ma,t),Je(na)===null&&t===Je(Ma)&&(Ml?(wu(Tl),Tl=-1):Ml=!0,_r(Or,a-n))):(t.sortIndex=l,Ar(na,t),zl||Nr||(zl=!0,En||(En=!0,Tn()))),t};yt.unstable_shouldYield=zu;yt.unstable_wrapCallback=function(t){var e=te;return function(){var a=te;te=e;try{return t.apply(this,arguments)}finally{te=a}}}});var Eu=Ve((h2,Tu)=>{"use strict";Tu.exports=Mu()});var qu=Ve(G=>{"use strict";var Br=Symbol.for("react.transitional.element"),P0=Symbol.for("react.portal"),tg=Symbol.for("react.fragment"),eg=Symbol.for("react.strict_mode"),ag=Symbol.for("react.profiler"),ng=Symbol.for("react.consumer"),lg=Symbol.for("react.context"),ig=Symbol.for("react.forward_ref"),og=Symbol.for("react.suspense"),rg=Symbol.for("react.memo"),Ou=Symbol.for("react.lazy"),sg=Symbol.for("react.activity"),Cu=Symbol.iterator;function cg(t){return t===null||typeof t!="object"?null:(t=Cu&&t[Cu]||t["@@iterator"],typeof t=="function"?t:null)}var _u={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ru=Object.assign,Hu={};function An(t,e,a){this.props=t,this.context=e,this.refs=Hu,this.updater=a||_u}An.prototype.isReactComponent={};An.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};An.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Bu(){}Bu.prototype=An.prototype;function Ur(t,e,a){this.props=t,this.context=e,this.refs=Hu,this.updater=a||_u}var qr=Ur.prototype=new Bu;qr.constructor=Ur;Ru(qr,An.prototype);qr.isPureReactComponent=!0;var Au=Array.isArray;function Hr(){}var mt={H:null,A:null,T:null,S:null},Uu=Object.prototype.hasOwnProperty;function Lr(t,e,a){var n=a.ref;return{$$typeof:Br,type:t,key:e,ref:n!==void 0?n:null,props:a}}function ug(t,e){return Lr(t.type,e,t.props)}function Yr(t){return typeof t=="object"&&t!==null&&t.$$typeof===Br}function pg(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Nu=/\/+/g;function Rr(t,e){return typeof t=="object"&&t!==null&&t.key!=null?pg(""+t.key):e.toString(36)}function dg(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Hr,Hr):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Cn(t,e,a,n,l){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Br:case P0:o=!0;break;case Ou:return o=t._init,Cn(o(t._payload),e,a,n,l)}}if(o)return l=l(t),o=n===""?"."+Rr(t,0):n,Au(l)?(a="",o!=null&&(a=o.replace(Nu,"$&/")+"/"),Cn(l,e,a,"",function(c){return c})):l!=null&&(Yr(l)&&(l=ug(l,a+(l.key==null||t&&t.key===l.key?"":(""+l.key).replace(Nu,"$&/")+"/")+o)),e.push(l)),1;o=0;var r=n===""?".":n+":";if(Au(t))for(var s=0;s<t.length;s++)n=t[s],i=r+Rr(n,s),o+=Cn(n,e,a,i,l);else if(s=cg(t),typeof s=="function")for(t=s.call(t),s=0;!(n=t.next()).done;)n=n.value,i=r+Rr(n,s++),o+=Cn(n,e,a,i,l);else if(i==="object"){if(typeof t.then=="function")return Cn(dg(t),e,a,n,l);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return o}function Ui(t,e,a){if(t==null)return t;var n=[],l=0;return Cn(t,n,"","",function(i){return e.call(a,i,l++)}),n}function fg(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Du=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},mg={map:Ui,forEach:function(t,e,a){Ui(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Ui(t,function(){e++}),e},toArray:function(t){return Ui(t,function(e){return e})||[]},only:function(t){if(!Yr(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};G.Activity=sg;G.Children=mg;G.Component=An;G.Fragment=tg;G.Profiler=ag;G.PureComponent=Ur;G.StrictMode=eg;G.Suspense=og;G.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=mt;G.__COMPILER_RUNTIME={__proto__:null,c:function(t){return mt.H.useMemoCache(t)}};G.cache=function(t){return function(){return t.apply(null,arguments)}};G.cacheSignal=function(){return null};G.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=Ru({},t.props),l=t.key;if(e!=null)for(i in e.key!==void 0&&(l=""+e.key),e)!Uu.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(n[i]=e[i]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var o=Array(i),r=0;r<i;r++)o[r]=arguments[r+2];n.children=o}return Lr(t.type,l,n)};G.createContext=function(t){return t={$$typeof:lg,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:ng,_context:t},t};G.createElement=function(t,e,a){var n,l={},i=null;if(e!=null)for(n in e.key!==void 0&&(i=""+e.key),e)Uu.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(l[n]=e[n]);var o=arguments.length-2;if(o===1)l.children=a;else if(1<o){for(var r=Array(o),s=0;s<o;s++)r[s]=arguments[s+2];l.children=r}if(t&&t.defaultProps)for(n in o=t.defaultProps,o)l[n]===void 0&&(l[n]=o[n]);return Lr(t,i,l)};G.createRef=function(){return{current:null}};G.forwardRef=function(t){return{$$typeof:ig,render:t}};G.isValidElement=Yr;G.lazy=function(t){return{$$typeof:Ou,_payload:{_status:-1,_result:t},_init:fg}};G.memo=function(t,e){return{$$typeof:rg,type:t,compare:e===void 0?null:e}};G.startTransition=function(t){var e=mt.T,a={};mt.T=a;try{var n=t(),l=mt.S;l!==null&&l(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Hr,Du)}catch(i){Du(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),mt.T=e}};G.unstable_useCacheRefresh=function(){return mt.H.useCacheRefresh()};G.use=function(t){return mt.H.use(t)};G.useActionState=function(t,e,a){return mt.H.useActionState(t,e,a)};G.useCallback=function(t,e){return mt.H.useCallback(t,e)};G.useContext=function(t){return mt.H.useContext(t)};G.useDebugValue=function(){};G.useDeferredValue=function(t,e){return mt.H.useDeferredValue(t,e)};G.useEffect=function(t,e){return mt.H.useEffect(t,e)};G.useEffectEvent=function(t){return mt.H.useEffectEvent(t)};G.useId=function(){return mt.H.useId()};G.useImperativeHandle=function(t,e,a){return mt.H.useImperativeHandle(t,e,a)};G.useInsertionEffect=function(t,e){return mt.H.useInsertionEffect(t,e)};G.useLayoutEffect=function(t,e){return mt.H.useLayoutEffect(t,e)};G.useMemo=function(t,e){return mt.H.useMemo(t,e)};G.useOptimistic=function(t,e){return mt.H.useOptimistic(t,e)};G.useReducer=function(t,e,a){return mt.H.useReducer(t,e,a)};G.useRef=function(t){return mt.H.useRef(t)};G.useState=function(t){return mt.H.useState(t)};G.useSyncExternalStore=function(t,e,a){return mt.H.useSyncExternalStore(t,e,a)};G.useTransition=function(){return mt.H.useTransition()};G.version="19.2.0"});var Ae=Ve((b2,Lu)=>{"use strict";Lu.exports=qu()});var ju=Ve(ae=>{"use strict";var gg=Ae();function Yu(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ta(){}var ee={d:{f:Ta,r:function(){throw Error(Yu(522))},D:Ta,C:Ta,L:Ta,m:Ta,X:Ta,S:Ta,M:Ta},p:0,findDOMNode:null},hg=Symbol.for("react.portal");function vg(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:hg,key:n==null?null:""+n,children:t,containerInfo:e,implementation:a}}var El=gg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function qi(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ee;ae.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Yu(299));return vg(t,e,null,a)};ae.flushSync=function(t){var e=El.T,a=ee.p;try{if(El.T=null,ee.p=2,t)return t()}finally{El.T=e,ee.p=a,ee.d.f()}};ae.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,ee.d.C(t,e))};ae.prefetchDNS=function(t){typeof t=="string"&&ee.d.D(t)};ae.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=qi(a,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?ee.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:l,fetchPriority:i}):a==="script"&&ee.d.X(t,{crossOrigin:n,integrity:l,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};ae.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=qi(e.as,e.crossOrigin);ee.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&ee.d.M(t)};ae.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=qi(a,e.crossOrigin);ee.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};ae.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=qi(e.as,e.crossOrigin);ee.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else ee.d.m(t)};ae.requestFormReset=function(t){ee.d.r(t)};ae.unstable_batchedUpdates=function(t,e){return t(e)};ae.useFormState=function(t,e,a){return El.H.useFormState(t,e,a)};ae.useFormStatus=function(){return El.H.useHostTransitionStatus()};ae.version="19.2.0"});var Qu=Ve((y2,Gu)=>{"use strict";function Xu(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xu)}catch(t){console.error(t)}}Xu(),Gu.exports=ju()});var n0=Ve(ur=>{"use strict";var jt=Eu(),hd=Ae(),bg=Qu();function M(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function vd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function fi(t){var e=t,a=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;while(t)}return e.tag===3?a:null}function bd(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function xd(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Ku(t){if(fi(t)!==t)throw Error(M(188))}function xg(t){var e=t.alternate;if(!e){if(e=fi(t),e===null)throw Error(M(188));return e!==t?null:t}for(var a=t,n=e;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return Ku(l),t;if(i===n)return Ku(l),e;i=i.sibling}throw Error(M(188))}if(a.return!==n.return)a=l,n=i;else{for(var o=!1,r=l.child;r;){if(r===a){o=!0,a=l,n=i;break}if(r===n){o=!0,n=l,a=i;break}r=r.sibling}if(!o){for(r=i.child;r;){if(r===a){o=!0,a=i,n=l;break}if(r===n){o=!0,n=i,a=l;break}r=r.sibling}if(!o)throw Error(M(189))}}if(a.alternate!==n)throw Error(M(190))}if(a.tag!==3)throw Error(M(188));return a.stateNode.current===a?t:e}function yd(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=yd(t),e!==null)return e;t=t.sibling}return null}var vt=Object.assign,yg=Symbol.for("react.element"),Li=Symbol.for("react.transitional.element"),Hl=Symbol.for("react.portal"),Hn=Symbol.for("react.fragment"),wd=Symbol.for("react.strict_mode"),ys=Symbol.for("react.profiler"),Sd=Symbol.for("react.consumer"),pa=Symbol.for("react.context"),gc=Symbol.for("react.forward_ref"),ws=Symbol.for("react.suspense"),Ss=Symbol.for("react.suspense_list"),hc=Symbol.for("react.memo"),Ea=Symbol.for("react.lazy");Symbol.for("react.scope");var ks=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var wg=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var Zu=Symbol.iterator;function Cl(t){return t===null||typeof t!="object"?null:(t=Zu&&t[Zu]||t["@@iterator"],typeof t=="function"?t:null)}var Sg=Symbol.for("react.client.reference");function zs(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Sg?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Hn:return"Fragment";case ys:return"Profiler";case wd:return"StrictMode";case ws:return"Suspense";case Ss:return"SuspenseList";case ks:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case Hl:return"Portal";case pa:return t.displayName||"Context";case Sd:return(t._context.displayName||"Context")+".Consumer";case gc:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case hc:return e=t.displayName||null,e!==null?e:zs(t.type)||"Memo";case Ea:e=t._payload,t=t._init;try{return zs(t(e))}catch{}}return null}var Bl=Array.isArray,j=hd.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,at=bg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,sn={pending:!1,data:null,method:null,action:null},Ms=[],Bn=-1;function Pe(t){return{current:t}}function Zt(t){0>Bn||(t.current=Ms[Bn],Ms[Bn]=null,Bn--)}function ft(t,e){Bn++,Ms[Bn]=t.current,t.current=e}var Ie=Pe(null),Pl=Pe(null),qa=Pe(null),xo=Pe(null);function yo(t,e){switch(ft(qa,e),ft(Pl,t),ft(Ie,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Pp(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Pp(e),t=Gm(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Zt(Ie),ft(Ie,t)}function tl(){Zt(Ie),Zt(Pl),Zt(qa)}function Ts(t){t.memoizedState!==null&&ft(xo,t);var e=Ie.current,a=Gm(e,t.type);e!==a&&(ft(Pl,t),ft(Ie,a))}function wo(t){Pl.current===t&&(Zt(Ie),Zt(Pl)),xo.current===t&&(Zt(xo),ui._currentValue=sn)}var jr,Vu;function nn(t){if(jr===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);jr=e&&e[1]||"",Vu=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jr+t+Vu}var Xr=!1;function Gr(t,e){if(!t||Xr)return"";Xr=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(v){var d=v}Reflect.construct(t,[],h)}else{try{h.call()}catch(v){d=v}t.call(h.prototype)}}else{try{throw Error()}catch(v){d=v}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(v){if(v&&d&&typeof v.stack=="string")return[v.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),o=i[0],r=i[1];if(o&&r){var s=o.split(`
`),c=r.split(`
`);for(l=n=0;n<s.length&&!s[n].includes("DetermineComponentFrameRoot");)n++;for(;l<c.length&&!c[l].includes("DetermineComponentFrameRoot");)l++;if(n===s.length||l===c.length)for(n=s.length-1,l=c.length-1;1<=n&&0<=l&&s[n]!==c[l];)l--;for(;1<=n&&0<=l;n--,l--)if(s[n]!==c[l]){if(n!==1||l!==1)do if(n--,l--,0>l||s[n]!==c[l]){var m=`
`+s[n].replace(" at new "," at ");return t.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",t.displayName)),m}while(1<=n&&0<=l);break}}}finally{Xr=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?nn(a):""}function kg(t,e){switch(t.tag){case 26:case 27:case 5:return nn(t.type);case 16:return nn("Lazy");case 13:return t.child!==e&&e!==null?nn("Suspense Fallback"):nn("Suspense");case 19:return nn("SuspenseList");case 0:case 15:return Gr(t.type,!1);case 11:return Gr(t.type.render,!1);case 1:return Gr(t.type,!0);case 31:return nn("Activity");default:return""}}function Ju(t){try{var e="",a=null;do e+=kg(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Es=Object.prototype.hasOwnProperty,vc=jt.unstable_scheduleCallback,Qr=jt.unstable_cancelCallback,zg=jt.unstable_shouldYield,Mg=jt.unstable_requestPaint,be=jt.unstable_now,Tg=jt.unstable_getCurrentPriorityLevel,kd=jt.unstable_ImmediatePriority,zd=jt.unstable_UserBlockingPriority,So=jt.unstable_NormalPriority,Eg=jt.unstable_LowPriority,Md=jt.unstable_IdlePriority,Cg=jt.log,Ag=jt.unstable_setDisableYieldValue,mi=null,xe=null;function _a(t){if(typeof Cg=="function"&&Ag(t),xe&&typeof xe.setStrictMode=="function")try{xe.setStrictMode(mi,t)}catch{}}var ye=Math.clz32?Math.clz32:Og,Ng=Math.log,Dg=Math.LN2;function Og(t){return t>>>=0,t===0?32:31-(Ng(t)/Dg|0)|0}var Yi=256,ji=262144,Xi=4194304;function ln(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Jo(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var l=0,i=t.suspendedLanes,o=t.pingedLanes;t=t.warmLanes;var r=n&134217727;return r!==0?(n=r&~i,n!==0?l=ln(n):(o&=r,o!==0?l=ln(o):a||(a=r&~t,a!==0&&(l=ln(a))))):(r=n&~i,r!==0?l=ln(r):o!==0?l=ln(o):a||(a=n&~t,a!==0&&(l=ln(a)))),l===0?0:e!==0&&e!==l&&(e&i)===0&&(i=l&-l,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:l}function gi(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function _g(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Td(){var t=Xi;return Xi<<=1,(Xi&62914560)===0&&(Xi=4194304),t}function Kr(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function hi(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Rg(t,e,a,n,l,i){var o=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var r=t.entanglements,s=t.expirationTimes,c=t.hiddenUpdates;for(a=o&~a;0<a;){var m=31-ye(a),h=1<<m;r[m]=0,s[m]=-1;var d=c[m];if(d!==null)for(c[m]=null,m=0;m<d.length;m++){var v=d[m];v!==null&&(v.lane&=-536870913)}a&=~h}n!==0&&Ed(t,n,0),i!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=i&~(o&~e))}function Ed(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-ye(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function Cd(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-ye(a),l=1<<n;l&e|t[n]&e&&(t[n]|=e),a&=~l}}function Ad(t,e){var a=e&-e;return a=(a&42)!==0?1:bc(a),(a&(t.suspendedLanes|e))!==0?0:a}function bc(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function xc(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Nd(){var t=at.p;return t!==0?t:(t=window.event,t===void 0?32:t0(t.type))}function $u(t,e){var a=at.p;try{return at.p=t,e()}finally{at.p=a}}var Wa=Math.random().toString(36).slice(2),$t="__reactFiber$"+Wa,ce="__reactProps$"+Wa,pl="__reactContainer$"+Wa,Cs="__reactEvents$"+Wa,Hg="__reactListeners$"+Wa,Bg="__reactHandles$"+Wa,Fu="__reactResources$"+Wa,vi="__reactMarker$"+Wa;function yc(t){delete t[$t],delete t[ce],delete t[Cs],delete t[Hg],delete t[Bg]}function Un(t){var e=t[$t];if(e)return e;for(var a=t.parentNode;a;){if(e=a[pl]||a[$t]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=ld(t);t!==null;){if(a=t[$t])return a;t=ld(t)}return e}t=a,a=t.parentNode}return null}function dl(t){if(t=t[$t]||t[pl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Ul(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(M(33))}function Vn(t){var e=t[Fu];return e||(e=t[Fu]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Kt(t){t[vi]=!0}var Dd=new Set,Od={};function bn(t,e){el(t,e),el(t+"Capture",e)}function el(t,e){for(Od[t]=e,t=0;t<e.length;t++)Dd.add(e[t])}var Ug=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Wu={},Iu={};function qg(t){return Es.call(Iu,t)?!0:Es.call(Wu,t)?!1:Ug.test(t)?Iu[t]=!0:(Wu[t]=!0,!1)}function no(t,e,a){if(qg(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+a)}}function Gi(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+a)}}function la(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,""+n)}}function De(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function _d(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Lg(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(o){a=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function As(t){if(!t._valueTracker){var e=_d(t)?"checked":"value";t._valueTracker=Lg(t,e,""+t[e])}}function Rd(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=_d(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}function ko(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Yg=/[\n"\\]/g;function Re(t){return t.replace(Yg,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ns(t,e,a,n,l,i,o,r){t.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.type=o:t.removeAttribute("type"),e!=null?o==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+De(e)):t.value!==""+De(e)&&(t.value=""+De(e)):o!=="submit"&&o!=="reset"||t.removeAttribute("value"),e!=null?Ds(t,o,De(e)):a!=null?Ds(t,o,De(a)):n!=null&&t.removeAttribute("value"),l==null&&i!=null&&(t.defaultChecked=!!i),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.name=""+De(r):t.removeAttribute("name")}function Hd(t,e,a,n,l,i,o,r){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){As(t);return}a=a!=null?""+De(a):"",e=e!=null?""+De(e):a,r||e===t.value||(t.value=e),t.defaultValue=e}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=r?t.checked:!!n,t.defaultChecked=!!n,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(t.name=o),As(t)}function Ds(t,e,a){e==="number"&&ko(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Jn(t,e,a,n){if(t=t.options,e){e={};for(var l=0;l<a.length;l++)e["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=e.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&n&&(t[a].defaultSelected=!0)}else{for(a=""+De(a),e=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,n&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Bd(t,e,a){if(e!=null&&(e=""+De(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+De(a):""}function Ud(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(M(92));if(Bl(n)){if(1<n.length)throw Error(M(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=De(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),As(t)}function al(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var jg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pu(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||jg.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function qd(t,e,a){if(e!=null&&typeof e!="object")throw Error(M(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="");for(var l in e)n=e[l],e.hasOwnProperty(l)&&a[l]!==n&&Pu(t,l,n)}else for(var i in e)e.hasOwnProperty(i)&&Pu(t,i,e[i])}function wc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Gg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lo(t){return Gg.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function da(){}var Os=null;function Sc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var qn=null,$n=null;function tp(t){var e=dl(t);if(e&&(t=e.stateNode)){var a=t[ce]||null;t:switch(t=e.stateNode,e.type){case"input":if(Ns(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Re(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var l=n[ce]||null;if(!l)throw Error(M(90));Ns(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&Rd(n)}break t;case"textarea":Bd(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&Jn(t,!!a.multiple,e,!1)}}}var Zr=!1;function Ld(t,e,a){if(Zr)return t(e,a);Zr=!0;try{var n=t(e);return n}finally{if(Zr=!1,(qn!==null||$n!==null)&&(or(),qn&&(e=qn,t=$n,$n=qn=null,tp(e),t)))for(e=0;e<t.length;e++)tp(t[e])}}function ti(t,e){var a=t.stateNode;if(a===null)return null;var n=a[ce]||null;if(n===null)return null;a=n[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(M(231,e,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_s=!1;if(va)try{Nn={},Object.defineProperty(Nn,"passive",{get:function(){_s=!0}}),window.addEventListener("test",Nn,Nn),window.removeEventListener("test",Nn,Nn)}catch{_s=!1}var Nn,Ra=null,kc=null,io=null;function Yd(){if(io)return io;var t,e=kc,a=e.length,n,l="value"in Ra?Ra.value:Ra.textContent,i=l.length;for(t=0;t<a&&e[t]===l[t];t++);var o=a-t;for(n=1;n<=o&&e[a-n]===l[i-n];n++);return io=l.slice(t,1<n?1-n:void 0)}function oo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Qi(){return!0}function ep(){return!1}function ue(t){function e(a,n,l,i,o){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var r in t)t.hasOwnProperty(r)&&(a=t[r],this[r]=a?a(i):i[r]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Qi:ep,this.isPropagationStopped=ep,this}return vt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Qi)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Qi)},persist:function(){},isPersistent:Qi}),e}var xn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$o=ue(xn),bi=vt({},xn,{view:0,detail:0}),Qg=ue(bi),Vr,Jr,Al,Fo=vt({},bi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Al&&(Al&&t.type==="mousemove"?(Vr=t.screenX-Al.screenX,Jr=t.screenY-Al.screenY):Jr=Vr=0,Al=t),Vr)},movementY:function(t){return"movementY"in t?t.movementY:Jr}}),ap=ue(Fo),Kg=vt({},Fo,{dataTransfer:0}),Zg=ue(Kg),Vg=vt({},bi,{relatedTarget:0}),$r=ue(Vg),Jg=vt({},xn,{animationName:0,elapsedTime:0,pseudoElement:0}),$g=ue(Jg),Fg=vt({},xn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Wg=ue(Fg),Ig=vt({},xn,{data:0}),np=ue(Ig),Pg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},th={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},eh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ah(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=eh[t])?!!e[t]:!1}function zc(){return ah}var nh=vt({},bi,{key:function(t){if(t.key){var e=Pg[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=oo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?th[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zc,charCode:function(t){return t.type==="keypress"?oo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?oo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),lh=ue(nh),ih=vt({},Fo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lp=ue(ih),oh=vt({},bi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zc}),rh=ue(oh),sh=vt({},xn,{propertyName:0,elapsedTime:0,pseudoElement:0}),ch=ue(sh),uh=vt({},Fo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ph=ue(uh),dh=vt({},xn,{newState:0,oldState:0}),fh=ue(dh),mh=[9,13,27,32],Mc=va&&"CompositionEvent"in window,Yl=null;va&&"documentMode"in document&&(Yl=document.documentMode);var gh=va&&"TextEvent"in window&&!Yl,jd=va&&(!Mc||Yl&&8<Yl&&11>=Yl),ip=" ",op=!1;function Xd(t,e){switch(t){case"keyup":return mh.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gd(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ln=!1;function hh(t,e){switch(t){case"compositionend":return Gd(e);case"keypress":return e.which!==32?null:(op=!0,ip);case"textInput":return t=e.data,t===ip&&op?null:t;default:return null}}function vh(t,e){if(Ln)return t==="compositionend"||!Mc&&Xd(t,e)?(t=Yd(),io=kc=Ra=null,Ln=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return jd&&e.locale!=="ko"?null:e.data;default:return null}}var bh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!bh[t.type]:e==="textarea"}function Qd(t,e,a,n){qn?$n?$n.push(n):$n=[n]:qn=n,e=jo(e,"onChange"),0<e.length&&(a=new $o("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var jl=null,ei=null;function xh(t){Ym(t,0)}function Wo(t){var e=Ul(t);if(Rd(e))return t}function sp(t,e){if(t==="change")return e}var Kd=!1;va&&(va?(Zi="oninput"in document,Zi||(Fr=document.createElement("div"),Fr.setAttribute("oninput","return;"),Zi=typeof Fr.oninput=="function"),Ki=Zi):Ki=!1,Kd=Ki&&(!document.documentMode||9<document.documentMode));var Ki,Zi,Fr;function cp(){jl&&(jl.detachEvent("onpropertychange",Zd),ei=jl=null)}function Zd(t){if(t.propertyName==="value"&&Wo(ei)){var e=[];Qd(e,ei,t,Sc(t)),Ld(xh,e)}}function yh(t,e,a){t==="focusin"?(cp(),jl=e,ei=a,jl.attachEvent("onpropertychange",Zd)):t==="focusout"&&cp()}function wh(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wo(ei)}function Sh(t,e){if(t==="click")return Wo(e)}function kh(t,e){if(t==="input"||t==="change")return Wo(e)}function zh(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Se=typeof Object.is=="function"?Object.is:zh;function ai(t,e){if(Se(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!Es.call(e,l)||!Se(t[l],e[l]))return!1}return!0}function up(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pp(t,e){var a=up(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=up(a)}}function Vd(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Vd(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Jd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=ko(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=ko(t.document)}return e}function Tc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Mh=va&&"documentMode"in document&&11>=document.documentMode,Yn=null,Rs=null,Xl=null,Hs=!1;function dp(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Hs||Yn==null||Yn!==ko(n)||(n=Yn,"selectionStart"in n&&Tc(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Xl&&ai(Xl,n)||(Xl=n,n=jo(Rs,"onSelect"),0<n.length&&(e=new $o("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Yn)))}function an(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var jn={animationend:an("Animation","AnimationEnd"),animationiteration:an("Animation","AnimationIteration"),animationstart:an("Animation","AnimationStart"),transitionrun:an("Transition","TransitionRun"),transitionstart:an("Transition","TransitionStart"),transitioncancel:an("Transition","TransitionCancel"),transitionend:an("Transition","TransitionEnd")},Wr={},$d={};va&&($d=document.createElement("div").style,"AnimationEvent"in window||(delete jn.animationend.animation,delete jn.animationiteration.animation,delete jn.animationstart.animation),"TransitionEvent"in window||delete jn.transitionend.transition);function yn(t){if(Wr[t])return Wr[t];if(!jn[t])return t;var e=jn[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in $d)return Wr[t]=e[a];return t}var Fd=yn("animationend"),Wd=yn("animationiteration"),Id=yn("animationstart"),Th=yn("transitionrun"),Eh=yn("transitionstart"),Ch=yn("transitioncancel"),Pd=yn("transitionend"),tf=new Map,Bs="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bs.push("scrollEnd");function Ge(t,e){tf.set(t,e),bn(e,[t])}var zo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ne=[],Xn=0,Ec=0;function Io(){for(var t=Xn,e=Ec=Xn=0;e<t;){var a=Ne[e];Ne[e++]=null;var n=Ne[e];Ne[e++]=null;var l=Ne[e];Ne[e++]=null;var i=Ne[e];if(Ne[e++]=null,n!==null&&l!==null){var o=n.pending;o===null?l.next=l:(l.next=o.next,o.next=l),n.pending=l}i!==0&&ef(a,l,i)}}function Po(t,e,a,n){Ne[Xn++]=t,Ne[Xn++]=e,Ne[Xn++]=a,Ne[Xn++]=n,Ec|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function Cc(t,e,a,n){return Po(t,e,a,n),Mo(t)}function wn(t,e){return Po(t,null,null,e),Mo(t)}function ef(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=t.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(l=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,l&&e!==null&&(l=31-ye(a),t=i.hiddenUpdates,n=t[l],n===null?t[l]=[e]:n.push(e),e.lane=a|536870912),i):null}function Mo(t){if(50<Wl)throw Wl=0,nc=null,Error(M(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Gn={};function Ah(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function he(t,e,a,n){return new Ah(t,e,a,n)}function Ac(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,e){var a=t.alternate;return a===null?(a=he(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function af(t,e){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function ro(t,e,a,n,l,i){var o=0;if(n=t,typeof t=="function")Ac(t)&&(o=1);else if(typeof t=="string")o=Ov(t,a,Ie.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case ks:return t=he(31,a,e,l),t.elementType=ks,t.lanes=i,t;case Hn:return cn(a.children,l,i,e);case wd:o=8,l|=24;break;case ys:return t=he(12,a,e,l|2),t.elementType=ys,t.lanes=i,t;case ws:return t=he(13,a,e,l),t.elementType=ws,t.lanes=i,t;case Ss:return t=he(19,a,e,l),t.elementType=Ss,t.lanes=i,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case pa:o=10;break t;case Sd:o=9;break t;case gc:o=11;break t;case hc:o=14;break t;case Ea:o=16,n=null;break t}o=29,a=Error(M(130,t===null?"null":typeof t,"")),n=null}return e=he(o,a,e,l),e.elementType=t,e.type=n,e.lanes=i,e}function cn(t,e,a,n){return t=he(7,t,n,e),t.lanes=a,t}function Ir(t,e,a){return t=he(6,t,null,e),t.lanes=a,t}function nf(t){var e=he(18,null,null,0);return e.stateNode=t,e}function Pr(t,e,a){return e=he(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var fp=new WeakMap;function He(t,e){if(typeof t=="object"&&t!==null){var a=fp.get(t);return a!==void 0?a:(e={value:t,source:e,stack:Ju(e)},fp.set(t,e),e)}return{value:t,source:e,stack:Ju(e)}}var Qn=[],Kn=0,To=null,ni=0,Oe=[],_e=0,Va=null,$e=1,Fe="";function ca(t,e){Qn[Kn++]=ni,Qn[Kn++]=To,To=t,ni=e}function lf(t,e,a){Oe[_e++]=$e,Oe[_e++]=Fe,Oe[_e++]=Va,Va=t;var n=$e;t=Fe;var l=32-ye(n)-1;n&=~(1<<l),a+=1;var i=32-ye(e)+l;if(30<i){var o=l-l%5;i=(n&(1<<o)-1).toString(32),n>>=o,l-=o,$e=1<<32-ye(e)+l|a<<l|n,Fe=i+t}else $e=1<<i|a<<l|n,Fe=t}function Nc(t){t.return!==null&&(ca(t,1),lf(t,1,0))}function Dc(t){for(;t===To;)To=Qn[--Kn],Qn[Kn]=null,ni=Qn[--Kn],Qn[Kn]=null;for(;t===Va;)Va=Oe[--_e],Oe[_e]=null,Fe=Oe[--_e],Oe[_e]=null,$e=Oe[--_e],Oe[_e]=null}function of(t,e){Oe[_e++]=$e,Oe[_e++]=Fe,Oe[_e++]=Va,$e=e.id,Fe=e.overflow,Va=t}var Ft=null,ht=null,P=!1,La=null,Be=!1,Us=Error(M(519));function Ja(t){var e=Error(M(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw li(He(e,t)),Us}function mp(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[$t]=t,e[ce]=n,a){case"dialog":J("cancel",e),J("close",e);break;case"iframe":case"object":case"embed":J("load",e);break;case"video":case"audio":for(a=0;a<si.length;a++)J(si[a],e);break;case"source":J("error",e);break;case"img":case"image":case"link":J("error",e),J("load",e);break;case"details":J("toggle",e);break;case"input":J("invalid",e),Hd(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":J("invalid",e);break;case"textarea":J("invalid",e),Ud(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||Xm(e.textContent,a)?(n.popover!=null&&(J("beforetoggle",e),J("toggle",e)),n.onScroll!=null&&J("scroll",e),n.onScrollEnd!=null&&J("scrollend",e),n.onClick!=null&&(e.onclick=da),e=!0):e=!1,e||Ja(t,!0)}function gp(t){for(Ft=t.return;Ft;)switch(Ft.tag){case 5:case 31:case 13:Be=!1;return;case 27:case 3:Be=!0;return;default:Ft=Ft.return}}function Dn(t){if(t!==Ft)return!1;if(!P)return gp(t),P=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||sc(t.type,t.memoizedProps)),a=!a),a&&ht&&Ja(t),gp(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(M(317));ht=nd(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(M(317));ht=nd(t)}else e===27?(e=ht,Ia(t.type)?(t=dc,dc=null,ht=t):ht=e):ht=Ft?qe(t.stateNode.nextSibling):null;return!0}function fn(){ht=Ft=null,P=!1}function ts(){var t=La;return t!==null&&(re===null?re=t:re.push.apply(re,t),La=null),t}function li(t){La===null?La=[t]:La.push(t)}var qs=Pe(null),Sn=null,fa=null;function Aa(t,e,a){ft(qs,e._currentValue),e._currentValue=a}function ga(t){t._currentValue=qs.current,Zt(qs)}function Ls(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Ys(t,e,a,n){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){var o=l.child;i=i.firstContext;t:for(;i!==null;){var r=i;i=l;for(var s=0;s<e.length;s++)if(r.context===e[s]){i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),Ls(i.return,a,t),n||(o=null);break t}i=r.next}}else if(l.tag===18){if(o=l.return,o===null)throw Error(M(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),Ls(o,a,t),o=null}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}}function fl(t,e,a,n){t=null;for(var l=e,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var o=l.alternate;if(o===null)throw Error(M(387));if(o=o.memoizedProps,o!==null){var r=l.type;Se(l.pendingProps.value,o.value)||(t!==null?t.push(r):t=[r])}}else if(l===xo.current){if(o=l.alternate,o===null)throw Error(M(387));o.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(ui):t=[ui])}l=l.return}t!==null&&Ys(e,t,a,n),e.flags|=262144}function Eo(t){for(t=t.firstContext;t!==null;){if(!Se(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function mn(t){Sn=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Wt(t){return rf(Sn,t)}function Vi(t,e){return Sn===null&&mn(t),rf(t,e)}function rf(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(M(308));fa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else fa=fa.next=e;return a}var Nh=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},Dh=jt.unstable_scheduleCallback,Oh=jt.unstable_NormalPriority,Ut={$$typeof:pa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Oc(){return{controller:new Nh,data:new Map,refCount:0}}function xi(t){t.refCount--,t.refCount===0&&Dh(Oh,function(){t.controller.abort()})}var Gl=null,js=0,nl=0,Fn=null;function _h(t,e){if(Gl===null){var a=Gl=[];js=0,nl=nu(),Fn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return js++,e.then(hp,hp),e}function hp(){if(--js===0&&Gl!==null){Fn!==null&&(Fn.status="fulfilled");var t=Gl;Gl=null,nl=0,Fn=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Rh(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var l=0;l<a.length;l++)(0,a[l])(e)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var vp=j.S;j.S=function(t,e){wm=be(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&_h(t,e),vp!==null&&vp(t,e)};var un=Pe(null);function _c(){var t=un.current;return t!==null?t:pt.pooledCache}function so(t,e){e===null?ft(un,un.current):ft(un,e.pool)}function sf(){var t=_c();return t===null?null:{parent:Ut._currentValue,pool:t}}var ml=Error(M(460)),Rc=Error(M(474)),tr=Error(M(542)),Co={then:function(){}};function bp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function cf(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(da,da),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,yp(t),t;default:if(typeof e.status=="string")e.then(da,da);else{if(t=pt,t!==null&&100<t.shellSuspendCounter)throw Error(M(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=n}},function(n){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,yp(t),t}throw pn=e,ml}}function on(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(pn=a,ml):a}}var pn=null;function xp(){if(pn===null)throw Error(M(459));var t=pn;return pn=null,t}function yp(t){if(t===ml||t===tr)throw Error(M(483))}var Wn=null,ii=0;function Ji(t){var e=ii;return ii+=1,Wn===null&&(Wn=[]),cf(Wn,t,e)}function Nl(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function $i(t,e){throw e.$$typeof===yg?Error(M(525)):(t=Object.prototype.toString.call(e),Error(M(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function uf(t){function e(u,p){if(t){var f=u.deletions;f===null?(u.deletions=[p],u.flags|=16):f.push(p)}}function a(u,p){if(!t)return null;for(;p!==null;)e(u,p),p=p.sibling;return null}function n(u){for(var p=new Map;u!==null;)u.key!==null?p.set(u.key,u):p.set(u.index,u),u=u.sibling;return p}function l(u,p){return u=ma(u,p),u.index=0,u.sibling=null,u}function i(u,p,f){return u.index=f,t?(f=u.alternate,f!==null?(f=f.index,f<p?(u.flags|=67108866,p):f):(u.flags|=67108866,p)):(u.flags|=1048576,p)}function o(u){return t&&u.alternate===null&&(u.flags|=67108866),u}function r(u,p,f,g){return p===null||p.tag!==6?(p=Ir(f,u.mode,g),p.return=u,p):(p=l(p,f),p.return=u,p)}function s(u,p,f,g){var b=f.type;return b===Hn?m(u,p,f.props.children,g,f.key):p!==null&&(p.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Ea&&on(b)===p.type)?(p=l(p,f.props),Nl(p,f),p.return=u,p):(p=ro(f.type,f.key,f.props,null,u.mode,g),Nl(p,f),p.return=u,p)}function c(u,p,f,g){return p===null||p.tag!==4||p.stateNode.containerInfo!==f.containerInfo||p.stateNode.implementation!==f.implementation?(p=Pr(f,u.mode,g),p.return=u,p):(p=l(p,f.children||[]),p.return=u,p)}function m(u,p,f,g,b){return p===null||p.tag!==7?(p=cn(f,u.mode,g,b),p.return=u,p):(p=l(p,f),p.return=u,p)}function h(u,p,f){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=Ir(""+p,u.mode,f),p.return=u,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Li:return f=ro(p.type,p.key,p.props,null,u.mode,f),Nl(f,p),f.return=u,f;case Hl:return p=Pr(p,u.mode,f),p.return=u,p;case Ea:return p=on(p),h(u,p,f)}if(Bl(p)||Cl(p))return p=cn(p,u.mode,f,null),p.return=u,p;if(typeof p.then=="function")return h(u,Ji(p),f);if(p.$$typeof===pa)return h(u,Vi(u,p),f);$i(u,p)}return null}function d(u,p,f,g){var b=p!==null?p.key:null;if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return b!==null?null:r(u,p,""+f,g);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Li:return f.key===b?s(u,p,f,g):null;case Hl:return f.key===b?c(u,p,f,g):null;case Ea:return f=on(f),d(u,p,f,g)}if(Bl(f)||Cl(f))return b!==null?null:m(u,p,f,g,null);if(typeof f.then=="function")return d(u,p,Ji(f),g);if(f.$$typeof===pa)return d(u,p,Vi(u,f),g);$i(u,f)}return null}function v(u,p,f,g,b){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return u=u.get(f)||null,r(p,u,""+g,b);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Li:return u=u.get(g.key===null?f:g.key)||null,s(p,u,g,b);case Hl:return u=u.get(g.key===null?f:g.key)||null,c(p,u,g,b);case Ea:return g=on(g),v(u,p,f,g,b)}if(Bl(g)||Cl(g))return u=u.get(f)||null,m(p,u,g,b,null);if(typeof g.then=="function")return v(u,p,f,Ji(g),b);if(g.$$typeof===pa)return v(u,p,f,Vi(p,g),b);$i(p,g)}return null}function w(u,p,f,g){for(var b=null,T=null,E=p,O=p=0,R=null;E!==null&&O<f.length;O++){E.index>O?(R=E,E=null):R=E.sibling;var q=d(u,E,f[O],g);if(q===null){E===null&&(E=R);break}t&&E&&q.alternate===null&&e(u,E),p=i(q,p,O),T===null?b=q:T.sibling=q,T=q,E=R}if(O===f.length)return a(u,E),P&&ca(u,O),b;if(E===null){for(;O<f.length;O++)E=h(u,f[O],g),E!==null&&(p=i(E,p,O),T===null?b=E:T.sibling=E,T=E);return P&&ca(u,O),b}for(E=n(E);O<f.length;O++)R=v(E,u,O,f[O],g),R!==null&&(t&&R.alternate!==null&&E.delete(R.key===null?O:R.key),p=i(R,p,O),T===null?b=R:T.sibling=R,T=R);return t&&E.forEach(function(Q){return e(u,Q)}),P&&ca(u,O),b}function A(u,p,f,g){if(f==null)throw Error(M(151));for(var b=null,T=null,E=p,O=p=0,R=null,q=f.next();E!==null&&!q.done;O++,q=f.next()){E.index>O?(R=E,E=null):R=E.sibling;var Q=d(u,E,q.value,g);if(Q===null){E===null&&(E=R);break}t&&E&&Q.alternate===null&&e(u,E),p=i(Q,p,O),T===null?b=Q:T.sibling=Q,T=Q,E=R}if(q.done)return a(u,E),P&&ca(u,O),b;if(E===null){for(;!q.done;O++,q=f.next())q=h(u,q.value,g),q!==null&&(p=i(q,p,O),T===null?b=q:T.sibling=q,T=q);return P&&ca(u,O),b}for(E=n(E);!q.done;O++,q=f.next())q=v(E,u,O,q.value,g),q!==null&&(t&&q.alternate!==null&&E.delete(q.key===null?O:q.key),p=i(q,p,O),T===null?b=q:T.sibling=q,T=q);return t&&E.forEach(function(D){return e(u,D)}),P&&ca(u,O),b}function S(u,p,f,g){if(typeof f=="object"&&f!==null&&f.type===Hn&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case Li:t:{for(var b=f.key;p!==null;){if(p.key===b){if(b=f.type,b===Hn){if(p.tag===7){a(u,p.sibling),g=l(p,f.props.children),g.return=u,u=g;break t}}else if(p.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===Ea&&on(b)===p.type){a(u,p.sibling),g=l(p,f.props),Nl(g,f),g.return=u,u=g;break t}a(u,p);break}else e(u,p);p=p.sibling}f.type===Hn?(g=cn(f.props.children,u.mode,g,f.key),g.return=u,u=g):(g=ro(f.type,f.key,f.props,null,u.mode,g),Nl(g,f),g.return=u,u=g)}return o(u);case Hl:t:{for(b=f.key;p!==null;){if(p.key===b)if(p.tag===4&&p.stateNode.containerInfo===f.containerInfo&&p.stateNode.implementation===f.implementation){a(u,p.sibling),g=l(p,f.children||[]),g.return=u,u=g;break t}else{a(u,p);break}else e(u,p);p=p.sibling}g=Pr(f,u.mode,g),g.return=u,u=g}return o(u);case Ea:return f=on(f),S(u,p,f,g)}if(Bl(f))return w(u,p,f,g);if(Cl(f)){if(b=Cl(f),typeof b!="function")throw Error(M(150));return f=b.call(f),A(u,p,f,g)}if(typeof f.then=="function")return S(u,p,Ji(f),g);if(f.$$typeof===pa)return S(u,p,Vi(u,f),g);$i(u,f)}return typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint"?(f=""+f,p!==null&&p.tag===6?(a(u,p.sibling),g=l(p,f),g.return=u,u=g):(a(u,p),g=Ir(f,u.mode,g),g.return=u,u=g),o(u)):a(u,p)}return function(u,p,f,g){try{ii=0;var b=S(u,p,f,g);return Wn=null,b}catch(E){if(E===ml||E===tr)throw E;var T=he(29,E,null,u.mode);return T.lanes=g,T.return=u,T}finally{}}}var gn=uf(!0),pf=uf(!1),Ca=!1;function Hc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xs(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ya(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ja(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(et&2)!==0){var l=n.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),n.pending=e,e=Mo(t),ef(t,null,a),e}return Po(t,n,e,a),Mo(t)}function Ql(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,Cd(t,a)}}function es(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var o={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=o:i=i.next=o,a=a.next}while(a!==null);i===null?l=i=e:i=i.next=e}else l=i=e;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Gs=!1;function Kl(){if(Gs){var t=Fn;if(t!==null)throw t}}function Zl(t,e,a,n){Gs=!1;var l=t.updateQueue;Ca=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,r=l.shared.pending;if(r!==null){l.shared.pending=null;var s=r,c=s.next;s.next=null,o===null?i=c:o.next=c,o=s;var m=t.alternate;m!==null&&(m=m.updateQueue,r=m.lastBaseUpdate,r!==o&&(r===null?m.firstBaseUpdate=c:r.next=c,m.lastBaseUpdate=s))}if(i!==null){var h=l.baseState;o=0,m=c=s=null,r=i;do{var d=r.lane&-536870913,v=d!==r.lane;if(v?(W&d)===d:(n&d)===d){d!==0&&d===nl&&(Gs=!0),m!==null&&(m=m.next={lane:0,tag:r.tag,payload:r.payload,callback:null,next:null});t:{var w=t,A=r;d=e;var S=a;switch(A.tag){case 1:if(w=A.payload,typeof w=="function"){h=w.call(S,h,d);break t}h=w;break t;case 3:w.flags=w.flags&-65537|128;case 0:if(w=A.payload,d=typeof w=="function"?w.call(S,h,d):w,d==null)break t;h=vt({},h,d);break t;case 2:Ca=!0}}d=r.callback,d!==null&&(t.flags|=64,v&&(t.flags|=8192),v=l.callbacks,v===null?l.callbacks=[d]:v.push(d))}else v={lane:d,tag:r.tag,payload:r.payload,callback:r.callback,next:null},m===null?(c=m=v,s=h):m=m.next=v,o|=d;if(r=r.next,r===null){if(r=l.shared.pending,r===null)break;v=r,r=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);m===null&&(s=h),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=m,i===null&&(l.shared.lanes=0),Fa|=o,t.lanes=o,t.memoizedState=h}}function df(t,e){if(typeof t!="function")throw Error(M(191,t));t.call(e)}function ff(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)df(a[t],e)}var ll=Pe(null),Ao=Pe(0);function wp(t,e){t=wa,ft(Ao,t),ft(ll,e),wa=t|e.baseLanes}function Qs(){ft(Ao,wa),ft(ll,ll.current)}function Bc(){wa=Ao.current,Zt(ll),Zt(Ao)}var ke=Pe(null),Ue=null;function Na(t){var e=t.alternate;ft(Nt,Nt.current&1),ft(ke,t),Ue===null&&(e===null||ll.current!==null||e.memoizedState!==null)&&(Ue=t)}function Ks(t){ft(Nt,Nt.current),ft(ke,t),Ue===null&&(Ue=t)}function mf(t){t.tag===22?(ft(Nt,Nt.current),ft(ke,t),Ue===null&&(Ue=t)):Da(t)}function Da(){ft(Nt,Nt.current),ft(ke,ke.current)}function ge(t){Zt(ke),Ue===t&&(Ue=null),Zt(Nt)}var Nt=Pe(0);function No(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||uc(a)||pc(a)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ba=0,K=null,ct=null,Ht=null,Do=!1,In=!1,hn=!1,Oo=0,oi=0,Pn=null,Hh=0;function Ct(){throw Error(M(321))}function Uc(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Se(t[a],e[a]))return!1;return!0}function qc(t,e,a,n,l,i){return ba=i,K=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,j.H=t===null||t.memoizedState===null?Kf:$c,hn=!1,i=a(n,l),hn=!1,In&&(i=hf(e,a,n,l)),gf(t),i}function gf(t){j.H=ri;var e=ct!==null&&ct.next!==null;if(ba=0,Ht=ct=K=null,Do=!1,oi=0,Pn=null,e)throw Error(M(300));t===null||qt||(t=t.dependencies,t!==null&&Eo(t)&&(qt=!0))}function hf(t,e,a,n){K=t;var l=0;do{if(In&&(Pn=null),oi=0,In=!1,25<=l)throw Error(M(301));if(l+=1,Ht=ct=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}j.H=Zf,i=e(a,n)}while(In);return i}function Bh(){var t=j.H,e=t.useState()[0];return e=typeof e.then=="function"?yi(e):e,t=t.useState()[0],(ct!==null?ct.memoizedState:null)!==t&&(K.flags|=1024),e}function Lc(){var t=Oo!==0;return Oo=0,t}function Yc(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function jc(t){if(Do){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Do=!1}ba=0,Ht=ct=K=null,In=!1,oi=Oo=0,Pn=null}function ne(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ht===null?K.memoizedState=Ht=t:Ht=Ht.next=t,Ht}function Dt(){if(ct===null){var t=K.alternate;t=t!==null?t.memoizedState:null}else t=ct.next;var e=Ht===null?K.memoizedState:Ht.next;if(e!==null)Ht=e,ct=t;else{if(t===null)throw K.alternate===null?Error(M(467)):Error(M(310));ct=t,t={memoizedState:ct.memoizedState,baseState:ct.baseState,baseQueue:ct.baseQueue,queue:ct.queue,next:null},Ht===null?K.memoizedState=Ht=t:Ht=Ht.next=t}return Ht}function er(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function yi(t){var e=oi;return oi+=1,Pn===null&&(Pn=[]),t=cf(Pn,t,e),e=K,(Ht===null?e.memoizedState:Ht.next)===null&&(e=e.alternate,j.H=e===null||e.memoizedState===null?Kf:$c),t}function ar(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return yi(t);if(t.$$typeof===pa)return Wt(t)}throw Error(M(438,String(t)))}function Xc(t){var e=null,a=K.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=K.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=er(),K.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=wg;return e.index++,a}function xa(t,e){return typeof e=="function"?e(t):e}function co(t){var e=Dt();return Gc(e,ct,t)}function Gc(t,e,a){var n=t.queue;if(n===null)throw Error(M(311));n.lastRenderedReducer=a;var l=t.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}e.baseQueue=l=i,n.pending=null}if(i=t.baseState,l===null)t.memoizedState=i;else{e=l.next;var r=o=null,s=null,c=e,m=!1;do{var h=c.lane&-536870913;if(h!==c.lane?(W&h)===h:(ba&h)===h){var d=c.revertLane;if(d===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),h===nl&&(m=!0);else if((ba&d)===d){c=c.next,d===nl&&(m=!0);continue}else h={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(r=s=h,o=i):s=s.next=h,K.lanes|=d,Fa|=d;h=c.action,hn&&a(i,h),i=c.hasEagerState?c.eagerState:a(i,h)}else d={lane:h,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(r=s=d,o=i):s=s.next=d,K.lanes|=h,Fa|=h;c=c.next}while(c!==null&&c!==e);if(s===null?o=i:s.next=r,!Se(i,t.memoizedState)&&(qt=!0,m&&(a=Fn,a!==null)))throw a;t.memoizedState=i,t.baseState=o,t.baseQueue=s,n.lastRenderedState=i}return l===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function as(t){var e=Dt(),a=e.queue;if(a===null)throw Error(M(311));a.lastRenderedReducer=t;var n=a.dispatch,l=a.pending,i=e.memoizedState;if(l!==null){a.pending=null;var o=l=l.next;do i=t(i,o.action),o=o.next;while(o!==l);Se(i,e.memoizedState)||(qt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,n]}function vf(t,e,a){var n=K,l=Dt(),i=P;if(i){if(a===void 0)throw Error(M(407));a=a()}else a=e();var o=!Se((ct||l).memoizedState,a);if(o&&(l.memoizedState=a,qt=!0),l=l.queue,Qc(yf.bind(null,n,l,t),[t]),l.getSnapshot!==e||o||Ht!==null&&Ht.memoizedState.tag&1){if(n.flags|=2048,il(9,{destroy:void 0},xf.bind(null,n,l,a,e),null),pt===null)throw Error(M(349));i||(ba&127)!==0||bf(n,e,a)}return a}function bf(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=K.updateQueue,e===null?(e=er(),K.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function xf(t,e,a,n){e.value=a,e.getSnapshot=n,wf(e)&&Sf(t)}function yf(t,e,a){return a(function(){wf(e)&&Sf(t)})}function wf(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Se(t,a)}catch{return!0}}function Sf(t){var e=wn(t,2);e!==null&&se(e,t,2)}function Zs(t){var e=ne();if(typeof t=="function"){var a=t;if(t=a(),hn){_a(!0);try{a()}finally{_a(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:t},e}function kf(t,e,a,n){return t.baseState=a,Gc(t,ct,typeof n=="function"?n:xa)}function Uh(t,e,a,n,l){if(lr(t))throw Error(M(485));if(t=e.action,t!==null){var i={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};j.T!==null?a(!0):i.isTransition=!1,n(i),a=e.pending,a===null?(i.next=e.pending=i,zf(e,i)):(i.next=a.next,e.pending=a.next=i)}}function zf(t,e){var a=e.action,n=e.payload,l=t.state;if(e.isTransition){var i=j.T,o={};j.T=o;try{var r=a(l,n),s=j.S;s!==null&&s(o,r),Sp(t,e,r)}catch(c){Vs(t,e,c)}finally{i!==null&&o.types!==null&&(i.types=o.types),j.T=i}}else try{i=a(l,n),Sp(t,e,i)}catch(c){Vs(t,e,c)}}function Sp(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){kp(t,e,n)},function(n){return Vs(t,e,n)}):kp(t,e,a)}function kp(t,e,a){e.status="fulfilled",e.value=a,Mf(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,zf(t,a)))}function Vs(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,Mf(e),e=e.next;while(e!==n)}t.action=null}function Mf(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Tf(t,e){return e}function zp(t,e){if(P){var a=pt.formState;if(a!==null){t:{var n=K;if(P){if(ht){e:{for(var l=ht,i=Be;l.nodeType!==8;){if(!i){l=null;break e}if(l=qe(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){ht=qe(l.nextSibling),n=l.data==="F!";break t}}Ja(n)}n=!1}n&&(e=a[0])}}return a=ne(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Tf,lastRenderedState:e},a.queue=n,a=Xf.bind(null,K,n),n.dispatch=a,n=Zs(!1),i=Jc.bind(null,K,!1,n.queue),n=ne(),l={state:e,dispatch:null,action:t,pending:null},n.queue=l,a=Uh.bind(null,K,l,i,a),l.dispatch=a,n.memoizedState=t,[e,a,!1]}function Mp(t){var e=Dt();return Ef(e,ct,t)}function Ef(t,e,a){if(e=Gc(t,e,Tf)[0],t=co(xa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=yi(e)}catch(o){throw o===ml?tr:o}else n=e;e=Dt();var l=e.queue,i=l.dispatch;return a!==e.memoizedState&&(K.flags|=2048,il(9,{destroy:void 0},qh.bind(null,l,a),null)),[n,i,t]}function qh(t,e){t.action=e}function Tp(t){var e=Dt(),a=ct;if(a!==null)return Ef(e,a,t);Dt(),e=e.memoizedState,a=Dt();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function il(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=K.updateQueue,e===null&&(e=er(),K.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function Cf(){return Dt().memoizedState}function uo(t,e,a,n){var l=ne();K.flags|=t,l.memoizedState=il(1|e,{destroy:void 0},a,n===void 0?null:n)}function nr(t,e,a,n){var l=Dt();n=n===void 0?null:n;var i=l.memoizedState.inst;ct!==null&&n!==null&&Uc(n,ct.memoizedState.deps)?l.memoizedState=il(e,i,a,n):(K.flags|=t,l.memoizedState=il(1|e,i,a,n))}function Ep(t,e){uo(8390656,8,t,e)}function Qc(t,e){nr(2048,8,t,e)}function Lh(t){K.flags|=4;var e=K.updateQueue;if(e===null)e=er(),K.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function Af(t){var e=Dt().memoizedState;return Lh({ref:e,nextImpl:t}),function(){if((et&2)!==0)throw Error(M(440));return e.impl.apply(void 0,arguments)}}function Nf(t,e){return nr(4,2,t,e)}function Df(t,e){return nr(4,4,t,e)}function Of(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function _f(t,e,a){a=a!=null?a.concat([t]):null,nr(4,4,Of.bind(null,e,t),a)}function Kc(){}function Rf(t,e){var a=Dt();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Uc(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function Hf(t,e){var a=Dt();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Uc(e,n[1]))return n[0];if(n=t(),hn){_a(!0);try{t()}finally{_a(!1)}}return a.memoizedState=[n,e],n}function Zc(t,e,a){return a===void 0||(ba&1073741824)!==0&&(W&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=km(),K.lanes|=t,Fa|=t,a)}function Bf(t,e,a,n){return Se(a,e)?a:ll.current!==null?(t=Zc(t,a,n),Se(t,e)||(qt=!0),t):(ba&42)===0||(ba&1073741824)!==0&&(W&261930)===0?(qt=!0,t.memoizedState=a):(t=km(),K.lanes|=t,Fa|=t,e)}function Uf(t,e,a,n,l){var i=at.p;at.p=i!==0&&8>i?i:8;var o=j.T,r={};j.T=r,Jc(t,!1,e,a);try{var s=l(),c=j.S;if(c!==null&&c(r,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var m=Rh(s,n);Vl(t,e,m,we(t))}else Vl(t,e,n,we(t))}catch(h){Vl(t,e,{then:function(){},status:"rejected",reason:h},we())}finally{at.p=i,o!==null&&r.types!==null&&(o.types=r.types),j.T=o}}function Yh(){}function Js(t,e,a,n){if(t.tag!==5)throw Error(M(476));var l=qf(t).queue;Uf(t,l,e,sn,a===null?Yh:function(){return Lf(t),a(n)})}function qf(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:sn,baseState:sn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:sn},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Lf(t){var e=qf(t);e.next===null&&(e=t.alternate.memoizedState),Vl(t,e.next.queue,{},we())}function Vc(){return Wt(ui)}function Yf(){return Dt().memoizedState}function jf(){return Dt().memoizedState}function jh(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=we();t=Ya(a);var n=ja(e,t,a);n!==null&&(se(n,e,a),Ql(n,e,a)),e={cache:Oc()},t.payload=e;return}e=e.return}}function Xh(t,e,a){var n=we();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},lr(t)?Gf(e,a):(a=Cc(t,e,a,n),a!==null&&(se(a,t,n),Qf(a,e,n)))}function Xf(t,e,a){var n=we();Vl(t,e,a,n)}function Vl(t,e,a,n){var l={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(lr(t))Gf(e,l);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,r=i(o,a);if(l.hasEagerState=!0,l.eagerState=r,Se(r,o))return Po(t,e,l,0),pt===null&&Io(),!1}catch{}finally{}if(a=Cc(t,e,l,n),a!==null)return se(a,t,n),Qf(a,e,n),!0}return!1}function Jc(t,e,a,n){if(n={lane:2,revertLane:nu(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lr(t)){if(e)throw Error(M(479))}else e=Cc(t,a,n,2),e!==null&&se(e,t,2)}function lr(t){var e=t.alternate;return t===K||e!==null&&e===K}function Gf(t,e){In=Do=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function Qf(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,Cd(t,a)}}var ri={readContext:Wt,use:ar,useCallback:Ct,useContext:Ct,useEffect:Ct,useImperativeHandle:Ct,useLayoutEffect:Ct,useInsertionEffect:Ct,useMemo:Ct,useReducer:Ct,useRef:Ct,useState:Ct,useDebugValue:Ct,useDeferredValue:Ct,useTransition:Ct,useSyncExternalStore:Ct,useId:Ct,useHostTransitionStatus:Ct,useFormState:Ct,useActionState:Ct,useOptimistic:Ct,useMemoCache:Ct,useCacheRefresh:Ct};ri.useEffectEvent=Ct;var Kf={readContext:Wt,use:ar,useCallback:function(t,e){return ne().memoizedState=[t,e===void 0?null:e],t},useContext:Wt,useEffect:Ep,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,uo(4194308,4,Of.bind(null,e,t),a)},useLayoutEffect:function(t,e){return uo(4194308,4,t,e)},useInsertionEffect:function(t,e){uo(4,2,t,e)},useMemo:function(t,e){var a=ne();e=e===void 0?null:e;var n=t();if(hn){_a(!0);try{t()}finally{_a(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=ne();if(a!==void 0){var l=a(e);if(hn){_a(!0);try{a(e)}finally{_a(!1)}}}else l=e;return n.memoizedState=n.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},n.queue=t,t=t.dispatch=Xh.bind(null,K,t),[n.memoizedState,t]},useRef:function(t){var e=ne();return t={current:t},e.memoizedState=t},useState:function(t){t=Zs(t);var e=t.queue,a=Xf.bind(null,K,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Kc,useDeferredValue:function(t,e){var a=ne();return Zc(a,t,e)},useTransition:function(){var t=Zs(!1);return t=Uf.bind(null,K,t.queue,!0,!1),ne().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=K,l=ne();if(P){if(a===void 0)throw Error(M(407));a=a()}else{if(a=e(),pt===null)throw Error(M(349));(W&127)!==0||bf(n,e,a)}l.memoizedState=a;var i={value:a,getSnapshot:e};return l.queue=i,Ep(yf.bind(null,n,i,t),[t]),n.flags|=2048,il(9,{destroy:void 0},xf.bind(null,n,i,a,e),null),a},useId:function(){var t=ne(),e=pt.identifierPrefix;if(P){var a=Fe,n=$e;a=(n&~(1<<32-ye(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Oo++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=Hh++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Vc,useFormState:zp,useActionState:zp,useOptimistic:function(t){var e=ne();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Jc.bind(null,K,!0,a),a.dispatch=e,[t,e]},useMemoCache:Xc,useCacheRefresh:function(){return ne().memoizedState=jh.bind(null,K)},useEffectEvent:function(t){var e=ne(),a={impl:t};return e.memoizedState=a,function(){if((et&2)!==0)throw Error(M(440));return a.impl.apply(void 0,arguments)}}},$c={readContext:Wt,use:ar,useCallback:Rf,useContext:Wt,useEffect:Qc,useImperativeHandle:_f,useInsertionEffect:Nf,useLayoutEffect:Df,useMemo:Hf,useReducer:co,useRef:Cf,useState:function(){return co(xa)},useDebugValue:Kc,useDeferredValue:function(t,e){var a=Dt();return Bf(a,ct.memoizedState,t,e)},useTransition:function(){var t=co(xa)[0],e=Dt().memoizedState;return[typeof t=="boolean"?t:yi(t),e]},useSyncExternalStore:vf,useId:Yf,useHostTransitionStatus:Vc,useFormState:Mp,useActionState:Mp,useOptimistic:function(t,e){var a=Dt();return kf(a,ct,t,e)},useMemoCache:Xc,useCacheRefresh:jf};$c.useEffectEvent=Af;var Zf={readContext:Wt,use:ar,useCallback:Rf,useContext:Wt,useEffect:Qc,useImperativeHandle:_f,useInsertionEffect:Nf,useLayoutEffect:Df,useMemo:Hf,useReducer:as,useRef:Cf,useState:function(){return as(xa)},useDebugValue:Kc,useDeferredValue:function(t,e){var a=Dt();return ct===null?Zc(a,t,e):Bf(a,ct.memoizedState,t,e)},useTransition:function(){var t=as(xa)[0],e=Dt().memoizedState;return[typeof t=="boolean"?t:yi(t),e]},useSyncExternalStore:vf,useId:Yf,useHostTransitionStatus:Vc,useFormState:Tp,useActionState:Tp,useOptimistic:function(t,e){var a=Dt();return ct!==null?kf(a,ct,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Xc,useCacheRefresh:jf};Zf.useEffectEvent=Af;function ns(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:vt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var $s={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=we(),l=Ya(n);l.payload=e,a!=null&&(l.callback=a),e=ja(t,l,n),e!==null&&(se(e,t,n),Ql(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=we(),l=Ya(n);l.tag=1,l.payload=e,a!=null&&(l.callback=a),e=ja(t,l,n),e!==null&&(se(e,t,n),Ql(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=we(),n=Ya(a);n.tag=2,e!=null&&(n.callback=e),e=ja(t,n,a),e!==null&&(se(e,t,a),Ql(e,t,a))}};function Cp(t,e,a,n,l,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,i,o):e.prototype&&e.prototype.isPureReactComponent?!ai(a,n)||!ai(l,i):!0}function Ap(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&$s.enqueueReplaceState(e,e.state,null)}function vn(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=vt({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Vf(t){zo(t)}function Jf(t){console.error(t)}function $f(t){zo(t)}function _o(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function Np(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Fs(t,e,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){_o(t,e)},a}function Ff(t){return t=Ya(t),t.tag=3,t}function Wf(t,e,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var i=n.value;t.payload=function(){return l(i)},t.callback=function(){Np(e,a,n)}}var o=a.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){Np(e,a,n),typeof l!="function"&&(Xa===null?Xa=new Set([this]):Xa.add(this));var r=n.stack;this.componentDidCatch(n.value,{componentStack:r!==null?r:""})})}function Gh(t,e,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&fl(e,a,l,!0),a=ke.current,a!==null){switch(a.tag){case 31:case 13:return Ue===null?qo():a.alternate===null&&At===0&&(At=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===Co?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),ms(t,n,l)),!1;case 22:return a.flags|=65536,n===Co?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),ms(t,n,l)),!1}throw Error(M(435,a.tag))}return ms(t,n,l),qo(),!1}if(P)return e=ke.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,n!==Us&&(t=Error(M(422),{cause:n}),li(He(t,a)))):(n!==Us&&(e=Error(M(423),{cause:n}),li(He(e,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,n=He(n,a),l=Fs(t.stateNode,n,l),es(t,l),At!==4&&(At=2)),!1;var i=Error(M(520),{cause:n});if(i=He(i,a),Fl===null?Fl=[i]:Fl.push(i),At!==4&&(At=2),e===null)return!0;n=He(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Fs(a.stateNode,n,t),es(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Xa===null||!Xa.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Ff(l),Wf(l,t,a,n),es(a,l),!1}a=a.return}while(a!==null);return!1}var Fc=Error(M(461)),qt=!1;function Jt(t,e,a,n){e.child=t===null?pf(e,null,a,n):gn(e,t.child,a,n)}function Dp(t,e,a,n,l){a=a.render;var i=e.ref;if("ref"in n){var o={};for(var r in n)r!=="ref"&&(o[r]=n[r])}else o=n;return mn(e),n=qc(t,e,a,o,i,l),r=Lc(),t!==null&&!qt?(Yc(t,e,l),ya(t,e,l)):(P&&r&&Nc(e),e.flags|=1,Jt(t,e,n,l),e.child)}function Op(t,e,a,n,l){if(t===null){var i=a.type;return typeof i=="function"&&!Ac(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,If(t,e,i,n,l)):(t=ro(a.type,null,n,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!Wc(t,l)){var o=i.memoizedProps;if(a=a.compare,a=a!==null?a:ai,a(o,n)&&t.ref===e.ref)return ya(t,e,l)}return e.flags|=1,t=ma(i,n),t.ref=e.ref,t.return=e,e.child=t}function If(t,e,a,n,l){if(t!==null){var i=t.memoizedProps;if(ai(i,n)&&t.ref===e.ref)if(qt=!1,e.pendingProps=n=i,Wc(t,l))(t.flags&131072)!==0&&(qt=!0);else return e.lanes=t.lanes,ya(t,e,l)}return Ws(t,e,a,n,l)}function Pf(t,e,a,n){var l=n.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,t!==null){for(n=e.child=t.child,l=0;n!==null;)l=l|n.lanes|n.childLanes,n=n.sibling;n=l&~i}else n=0,e.child=null;return _p(t,e,i,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&so(e,i!==null?i.cachePool:null),i!==null?wp(e,i):Qs(),mf(e);else return n=e.lanes=536870912,_p(t,e,i!==null?i.baseLanes|a:a,a,n)}else i!==null?(so(e,i.cachePool),wp(e,i),Da(e),e.memoizedState=null):(t!==null&&so(e,null),Qs(),Da(e));return Jt(t,e,l,a),e.child}function ql(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function _p(t,e,a,n,l){var i=_c();return i=i===null?null:{parent:Ut._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&so(e,null),Qs(),mf(e),t!==null&&fl(t,e,n,!0),e.childLanes=l,null}function po(t,e){return e=Ro({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Rp(t,e,a){return gn(e,t.child,null,a),t=po(e,e.pendingProps),t.flags|=2,ge(e),e.memoizedState=null,t}function Qh(t,e,a){var n=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(P){if(n.mode==="hidden")return t=po(e,n),e.lanes=536870912,ql(null,t);if(Ks(e),(t=ht)?(t=Km(t,Be),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Va!==null?{id:$e,overflow:Fe}:null,retryLane:536870912,hydrationErrors:null},a=nf(t),a.return=e,e.child=a,Ft=e,ht=null)):t=null,t===null)throw Ja(e);return e.lanes=536870912,null}return po(e,n)}var i=t.memoizedState;if(i!==null){var o=i.dehydrated;if(Ks(e),l)if(e.flags&256)e.flags&=-257,e=Rp(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(M(558));else if(qt||fl(t,e,a,!1),l=(a&t.childLanes)!==0,qt||l){if(n=pt,n!==null&&(o=Ad(n,a),o!==0&&o!==i.retryLane))throw i.retryLane=o,wn(t,o),se(n,t,o),Fc;qo(),e=Rp(t,e,a)}else t=i.treeContext,ht=qe(o.nextSibling),Ft=e,P=!0,La=null,Be=!1,t!==null&&of(e,t),e=po(e,n),e.flags|=4096;return e}return t=ma(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function fo(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(M(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Ws(t,e,a,n,l){return mn(e),a=qc(t,e,a,n,void 0,l),n=Lc(),t!==null&&!qt?(Yc(t,e,l),ya(t,e,l)):(P&&n&&Nc(e),e.flags|=1,Jt(t,e,a,l),e.child)}function Hp(t,e,a,n,l,i){return mn(e),e.updateQueue=null,a=hf(e,n,a,l),gf(t),n=Lc(),t!==null&&!qt?(Yc(t,e,i),ya(t,e,i)):(P&&n&&Nc(e),e.flags|=1,Jt(t,e,a,i),e.child)}function Bp(t,e,a,n,l){if(mn(e),e.stateNode===null){var i=Gn,o=a.contextType;typeof o=="object"&&o!==null&&(i=Wt(o)),i=new a(n,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=$s,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=n,i.state=e.memoizedState,i.refs={},Hc(e),o=a.contextType,i.context=typeof o=="object"&&o!==null?Wt(o):Gn,i.state=e.memoizedState,o=a.getDerivedStateFromProps,typeof o=="function"&&(ns(e,a,o,n),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&$s.enqueueReplaceState(i,i.state,null),Zl(e,n,i,l),Kl(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){i=e.stateNode;var r=e.memoizedProps,s=vn(a,r);i.props=s;var c=i.context,m=a.contextType;o=Gn,typeof m=="object"&&m!==null&&(o=Wt(m));var h=a.getDerivedStateFromProps;m=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function",r=e.pendingProps!==r,m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(r||c!==o)&&Ap(e,i,n,o),Ca=!1;var d=e.memoizedState;i.state=d,Zl(e,n,i,l),Kl(),c=e.memoizedState,r||d!==c||Ca?(typeof h=="function"&&(ns(e,a,h,n),c=e.memoizedState),(s=Ca||Cp(e,a,s,n,d,c,o))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=c),i.props=n,i.state=c,i.context=o,n=s):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{i=e.stateNode,Xs(t,e),o=e.memoizedProps,m=vn(a,o),i.props=m,h=e.pendingProps,d=i.context,c=a.contextType,s=Gn,typeof c=="object"&&c!==null&&(s=Wt(c)),r=a.getDerivedStateFromProps,(c=typeof r=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==h||d!==s)&&Ap(e,i,n,s),Ca=!1,d=e.memoizedState,i.state=d,Zl(e,n,i,l),Kl();var v=e.memoizedState;o!==h||d!==v||Ca||t!==null&&t.dependencies!==null&&Eo(t.dependencies)?(typeof r=="function"&&(ns(e,a,r,n),v=e.memoizedState),(m=Ca||Cp(e,a,m,n,d,v,s)||t!==null&&t.dependencies!==null&&Eo(t.dependencies))?(c||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,v,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,v,s)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=v),i.props=n,i.state=v,i.context=s,n=m):(typeof i.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return i=n,fo(t,e),n=(e.flags&128)!==0,i||n?(i=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&n?(e.child=gn(e,t.child,null,l),e.child=gn(e,null,a,l)):Jt(t,e,a,l),e.memoizedState=i.state,t=e.child):t=ya(t,e,l),t}function Up(t,e,a,n){return fn(),e.flags|=256,Jt(t,e,a,n),e.child}var ls={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function is(t){return{baseLanes:t,cachePool:sf()}}function os(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=ve),t}function tm(t,e,a){var n=e.pendingProps,l=!1,i=(e.flags&128)!==0,o;if((o=i)||(o=t!==null&&t.memoizedState===null?!1:(Nt.current&2)!==0),o&&(l=!0,e.flags&=-129),o=(e.flags&32)!==0,e.flags&=-33,t===null){if(P){if(l?Na(e):Da(e),(t=ht)?(t=Km(t,Be),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Va!==null?{id:$e,overflow:Fe}:null,retryLane:536870912,hydrationErrors:null},a=nf(t),a.return=e,e.child=a,Ft=e,ht=null)):t=null,t===null)throw Ja(e);return pc(t)?e.lanes=32:e.lanes=536870912,null}var r=n.children;return n=n.fallback,l?(Da(e),l=e.mode,r=Ro({mode:"hidden",children:r},l),n=cn(n,l,a,null),r.return=e,n.return=e,r.sibling=n,e.child=r,n=e.child,n.memoizedState=is(a),n.childLanes=os(t,o,a),e.memoizedState=ls,ql(null,n)):(Na(e),Is(e,r))}var s=t.memoizedState;if(s!==null&&(r=s.dehydrated,r!==null)){if(i)e.flags&256?(Na(e),e.flags&=-257,e=rs(t,e,a)):e.memoizedState!==null?(Da(e),e.child=t.child,e.flags|=128,e=null):(Da(e),r=n.fallback,l=e.mode,n=Ro({mode:"visible",children:n.children},l),r=cn(r,l,a,null),r.flags|=2,n.return=e,r.return=e,n.sibling=r,e.child=n,gn(e,t.child,null,a),n=e.child,n.memoizedState=is(a),n.childLanes=os(t,o,a),e.memoizedState=ls,e=ql(null,n));else if(Na(e),pc(r)){if(o=r.nextSibling&&r.nextSibling.dataset,o)var c=o.dgst;o=c,n=Error(M(419)),n.stack="",n.digest=o,li({value:n,source:null,stack:null}),e=rs(t,e,a)}else if(qt||fl(t,e,a,!1),o=(a&t.childLanes)!==0,qt||o){if(o=pt,o!==null&&(n=Ad(o,a),n!==0&&n!==s.retryLane))throw s.retryLane=n,wn(t,n),se(o,t,n),Fc;uc(r)||qo(),e=rs(t,e,a)}else uc(r)?(e.flags|=192,e.child=t.child,e=null):(t=s.treeContext,ht=qe(r.nextSibling),Ft=e,P=!0,La=null,Be=!1,t!==null&&of(e,t),e=Is(e,n.children),e.flags|=4096);return e}return l?(Da(e),r=n.fallback,l=e.mode,s=t.child,c=s.sibling,n=ma(s,{mode:"hidden",children:n.children}),n.subtreeFlags=s.subtreeFlags&65011712,c!==null?r=ma(c,r):(r=cn(r,l,a,null),r.flags|=2),r.return=e,n.return=e,n.sibling=r,e.child=n,ql(null,n),n=e.child,r=t.child.memoizedState,r===null?r=is(a):(l=r.cachePool,l!==null?(s=Ut._currentValue,l=l.parent!==s?{parent:s,pool:s}:l):l=sf(),r={baseLanes:r.baseLanes|a,cachePool:l}),n.memoizedState=r,n.childLanes=os(t,o,a),e.memoizedState=ls,ql(t.child,n)):(Na(e),a=t.child,t=a.sibling,a=ma(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(o=e.deletions,o===null?(e.deletions=[t],e.flags|=16):o.push(t)),e.child=a,e.memoizedState=null,a)}function Is(t,e){return e=Ro({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Ro(t,e){return t=he(22,t,null,e),t.lanes=0,t}function rs(t,e,a){return gn(e,t.child,null,a),t=Is(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function qp(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),Ls(t.return,e,a)}function ss(t,e,a,n,l,i){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l,treeForkCount:i}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=n,o.tail=a,o.tailMode=l,o.treeForkCount=i)}function em(t,e,a){var n=e.pendingProps,l=n.revealOrder,i=n.tail;n=n.children;var o=Nt.current,r=(o&2)!==0;if(r?(o=o&1|2,e.flags|=128):o&=1,ft(Nt,o),Jt(t,e,n,a),n=P?ni:0,!r&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qp(t,a,e);else if(t.tag===19)qp(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"forwards":for(a=e.child,l=null;a!==null;)t=a.alternate,t!==null&&No(t)===null&&(l=a),a=a.sibling;a=l,a===null?(l=e.child,e.child=null):(l=a.sibling,a.sibling=null),ss(e,!1,l,a,i,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&No(t)===null){e.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}ss(e,!0,a,null,i,n);break;case"together":ss(e,!1,null,null,void 0,n);break;default:e.memoizedState=null}return e.child}function ya(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Fa|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(fl(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(M(153));if(e.child!==null){for(t=e.child,a=ma(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=ma(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Wc(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Eo(t)))}function Kh(t,e,a){switch(e.tag){case 3:yo(e,e.stateNode.containerInfo),Aa(e,Ut,t.memoizedState.cache),fn();break;case 27:case 5:Ts(e);break;case 4:yo(e,e.stateNode.containerInfo);break;case 10:Aa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Ks(e),null;break;case 13:var n=e.memoizedState;if(n!==null)return n.dehydrated!==null?(Na(e),e.flags|=128,null):(a&e.child.childLanes)!==0?tm(t,e,a):(Na(e),t=ya(t,e,a),t!==null?t.sibling:null);Na(e);break;case 19:var l=(t.flags&128)!==0;if(n=(a&e.childLanes)!==0,n||(fl(t,e,a,!1),n=(a&e.childLanes)!==0),l){if(n)return em(t,e,a);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ft(Nt,Nt.current),n)break;return null;case 22:return e.lanes=0,Pf(t,e,a,e.pendingProps);case 24:Aa(e,Ut,t.memoizedState.cache)}return ya(t,e,a)}function am(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)qt=!0;else{if(!Wc(t,a)&&(e.flags&128)===0)return qt=!1,Kh(t,e,a);qt=(t.flags&131072)!==0}else qt=!1,P&&(e.flags&1048576)!==0&&lf(e,ni,e.index);switch(e.lanes=0,e.tag){case 16:t:{var n=e.pendingProps;if(t=on(e.elementType),e.type=t,typeof t=="function")Ac(t)?(n=vn(t,n),e.tag=1,e=Bp(null,e,t,n,a)):(e.tag=0,e=Ws(null,e,t,n,a));else{if(t!=null){var l=t.$$typeof;if(l===gc){e.tag=11,e=Dp(null,e,t,n,a);break t}else if(l===hc){e.tag=14,e=Op(null,e,t,n,a);break t}}throw e=zs(t)||t,Error(M(306,e,""))}}return e;case 0:return Ws(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,l=vn(n,e.pendingProps),Bp(t,e,n,l,a);case 3:t:{if(yo(e,e.stateNode.containerInfo),t===null)throw Error(M(387));n=e.pendingProps;var i=e.memoizedState;l=i.element,Xs(t,e),Zl(e,n,null,a);var o=e.memoizedState;if(n=o.cache,Aa(e,Ut,n),n!==i.cache&&Ys(e,[Ut],a,!0),Kl(),n=o.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:o.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Up(t,e,n,a);break t}else if(n!==l){l=He(Error(M(424)),e),li(l),e=Up(t,e,n,a);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(ht=qe(t.firstChild),Ft=e,P=!0,La=null,Be=!0,a=pf(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(fn(),n===l){e=ya(t,e,a);break t}Jt(t,e,n,a)}e=e.child}return e;case 26:return fo(t,e),t===null?(a=od(e.type,null,e.pendingProps,null))?e.memoizedState=a:P||(a=e.type,t=e.pendingProps,n=Xo(qa.current).createElement(a),n[$t]=e,n[ce]=t,It(n,a,t),Kt(n),e.stateNode=n):e.memoizedState=od(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Ts(e),t===null&&P&&(n=e.stateNode=Zm(e.type,e.pendingProps,qa.current),Ft=e,Be=!0,l=ht,Ia(e.type)?(dc=l,ht=qe(n.firstChild)):ht=l),Jt(t,e,e.pendingProps.children,a),fo(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&P&&((l=n=ht)&&(n=xv(n,e.type,e.pendingProps,Be),n!==null?(e.stateNode=n,Ft=e,ht=qe(n.firstChild),Be=!1,l=!0):l=!1),l||Ja(e)),Ts(e),l=e.type,i=e.pendingProps,o=t!==null?t.memoizedProps:null,n=i.children,sc(l,i)?n=null:o!==null&&sc(l,o)&&(e.flags|=32),e.memoizedState!==null&&(l=qc(t,e,Bh,null,null,a),ui._currentValue=l),fo(t,e),Jt(t,e,n,a),e.child;case 6:return t===null&&P&&((t=a=ht)&&(a=yv(a,e.pendingProps,Be),a!==null?(e.stateNode=a,Ft=e,ht=null,t=!0):t=!1),t||Ja(e)),null;case 13:return tm(t,e,a);case 4:return yo(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=gn(e,null,n,a):Jt(t,e,n,a),e.child;case 11:return Dp(t,e,e.type,e.pendingProps,a);case 7:return Jt(t,e,e.pendingProps,a),e.child;case 8:return Jt(t,e,e.pendingProps.children,a),e.child;case 12:return Jt(t,e,e.pendingProps.children,a),e.child;case 10:return n=e.pendingProps,Aa(e,e.type,n.value),Jt(t,e,n.children,a),e.child;case 9:return l=e.type._context,n=e.pendingProps.children,mn(e),l=Wt(l),n=n(l),e.flags|=1,Jt(t,e,n,a),e.child;case 14:return Op(t,e,e.type,e.pendingProps,a);case 15:return If(t,e,e.type,e.pendingProps,a);case 19:return em(t,e,a);case 31:return Qh(t,e,a);case 22:return Pf(t,e,a,e.pendingProps);case 24:return mn(e),n=Wt(Ut),t===null?(l=_c(),l===null&&(l=pt,i=Oc(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),e.memoizedState={parent:n,cache:l},Hc(e),Aa(e,Ut,l)):((t.lanes&a)!==0&&(Xs(t,e),Zl(e,null,null,a),Kl()),l=t.memoizedState,i=e.memoizedState,l.parent!==n?(l={parent:n,cache:n},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Aa(e,Ut,n)):(n=i.cache,Aa(e,Ut,n),n!==l.cache&&Ys(e,[Ut],a,!0))),Jt(t,e,e.pendingProps.children,a),e.child;case 29:throw e.pendingProps}throw Error(M(156,e.tag))}function ia(t){t.flags|=4}function cs(t,e,a,n,l){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Tm())t.flags|=8192;else throw pn=Co,Rc}else t.flags&=-16777217}function Lp(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!$m(e))if(Tm())t.flags|=8192;else throw pn=Co,Rc}function Fi(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Td():536870912,t.lanes|=e,ol|=e)}function Dl(t,e){if(!P)switch(t.tailMode){case"hidden":e=t.tail;for(var a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null}}function gt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function Zh(t,e,a){var n=e.pendingProps;switch(Dc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gt(e),null;case 1:return gt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ga(Ut),tl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Dn(e)?ia(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ts())),gt(e),null;case 26:var l=e.type,i=e.memoizedState;return t===null?(ia(e),i!==null?(gt(e),Lp(e,i)):(gt(e),cs(e,l,null,n,a))):i?i!==t.memoizedState?(ia(e),gt(e),Lp(e,i)):(gt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&ia(e),gt(e),cs(e,l,t,n,a)),null;case 27:if(wo(e),a=qa.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ia(e);else{if(!n){if(e.stateNode===null)throw Error(M(166));return gt(e),null}t=Ie.current,Dn(e)?mp(e,t):(t=Zm(l,n,a),e.stateNode=t,ia(e))}return gt(e),null;case 5:if(wo(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ia(e);else{if(!n){if(e.stateNode===null)throw Error(M(166));return gt(e),null}if(i=Ie.current,Dn(e))mp(e,i);else{var o=Xo(qa.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof n.is=="string"?o.createElement("select",{is:n.is}):o.createElement("select"),n.multiple?i.multiple=!0:n.size&&(i.size=n.size);break;default:i=typeof n.is=="string"?o.createElement(l,{is:n.is}):o.createElement(l)}}i[$t]=e,i[ce]=n;t:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break t;for(;o.sibling===null;){if(o.return===null||o.return===e)break t;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=i;t:switch(It(i,l,n),l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break t;case"img":n=!0;break t;default:n=!1}n&&ia(e)}}return gt(e),cs(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&ia(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(M(166));if(t=qa.current,Dn(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,l=Ft,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}t[$t]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Xm(t.nodeValue,a)),t||Ja(e,!0)}else t=Xo(t).createTextNode(n),t[$t]=e,e.stateNode=t}return gt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Dn(e),a!==null){if(t===null){if(!n)throw Error(M(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(M(557));t[$t]=e}else fn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;gt(e),t=!1}else a=ts(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(ge(e),e):(ge(e),null);if((e.flags&128)!==0)throw Error(M(558))}return gt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Dn(e),n!==null&&n.dehydrated!==null){if(t===null){if(!l)throw Error(M(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(M(317));l[$t]=e}else fn(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;gt(e),l=!1}else l=ts(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(ge(e),e):(ge(e),null)}return ge(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool),i=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Fi(e,e.updateQueue),gt(e),null);case 4:return tl(),t===null&&lu(e.stateNode.containerInfo),gt(e),null;case 10:return ga(e.type),gt(e),null;case 19:if(Zt(Nt),n=e.memoizedState,n===null)return gt(e),null;if(l=(e.flags&128)!==0,i=n.rendering,i===null)if(l)Dl(n,!1);else{if(At!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=No(t),i!==null){for(e.flags|=128,Dl(n,!1),t=i.updateQueue,e.updateQueue=t,Fi(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)af(a,t),a=a.sibling;return ft(Nt,Nt.current&1|2),P&&ca(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&be()>Bo&&(e.flags|=128,l=!0,Dl(n,!1),e.lanes=4194304)}else{if(!l)if(t=No(i),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,Fi(e,t),Dl(n,!0),n.tail===null&&n.tailMode==="hidden"&&!i.alternate&&!P)return gt(e),null}else 2*be()-n.renderingStartTime>Bo&&a!==536870912&&(e.flags|=128,l=!0,Dl(n,!1),e.lanes=4194304);n.isBackwards?(i.sibling=e.child,e.child=i):(t=n.last,t!==null?t.sibling=i:e.child=i,n.last=i)}return n.tail!==null?(t=n.tail,n.rendering=t,n.tail=t.sibling,n.renderingStartTime=be(),t.sibling=null,a=Nt.current,ft(Nt,l?a&1|2:a&1),P&&ca(e,n.treeForkCount),t):(gt(e),null);case 22:case 23:return ge(e),Bc(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(gt(e),e.subtreeFlags&6&&(e.flags|=8192)):gt(e),a=e.updateQueue,a!==null&&Fi(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&Zt(un),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ga(Ut),gt(e),null;case 25:return null;case 30:return null}throw Error(M(156,e.tag))}function Vh(t,e){switch(Dc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ga(Ut),tl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return wo(e),null;case 31:if(e.memoizedState!==null){if(ge(e),e.alternate===null)throw Error(M(340));fn()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ge(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(M(340));fn()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Zt(Nt),null;case 4:return tl(),null;case 10:return ga(e.type),null;case 22:case 23:return ge(e),Bc(),t!==null&&Zt(un),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ga(Ut),null;case 25:return null;default:return null}}function nm(t,e){switch(Dc(e),e.tag){case 3:ga(Ut),tl();break;case 26:case 27:case 5:wo(e);break;case 4:tl();break;case 31:e.memoizedState!==null&&ge(e);break;case 13:ge(e);break;case 19:Zt(Nt);break;case 10:ga(e.type);break;case 22:case 23:ge(e),Bc(),t!==null&&Zt(un);break;case 24:ga(Ut)}}function wi(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&t)===t){n=void 0;var i=a.create,o=a.inst;n=i(),o.destroy=n}a=a.next}while(a!==l)}}catch(r){it(e,e.return,r)}}function $a(t,e,a){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&t)===t){var o=n.inst,r=o.destroy;if(r!==void 0){o.destroy=void 0,l=e;var s=a,c=r;try{c()}catch(m){it(l,s,m)}}}n=n.next}while(n!==i)}}catch(m){it(e,e.return,m)}}function lm(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{ff(e,a)}catch(n){it(t,t.return,n)}}}function im(t,e,a){a.props=vn(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){it(t,e,n)}}function Jl(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(l){it(t,e,l)}}function We(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){it(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){it(t,e,l)}else a.current=null}function om(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break t;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){it(t,t.return,l)}}function us(t,e,a){try{var n=t.stateNode;fv(n,t.type,a,e),n[ce]=e}catch(l){it(t,t.return,l)}}function rm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ia(t.type)||t.tag===4}function ps(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||rm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ia(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ps(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=da));else if(n!==4&&(n===27&&Ia(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Ps(t,e,a),t=t.sibling;t!==null;)Ps(t,e,a),t=t.sibling}function Ho(t,e,a){var n=t.tag;if(n===5||n===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);else if(n!==4&&(n===27&&Ia(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Ho(t,e,a),t=t.sibling;t!==null;)Ho(t,e,a),t=t.sibling}function sm(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);It(e,n,a),e[$t]=t,e[ce]=a}catch(i){it(t,t.return,i)}}var ua=!1,Bt=!1,ds=!1,Yp=typeof WeakSet=="function"?WeakSet:Set,Qt=null;function Jh(t,e){if(t=t.containerInfo,oc=Zo,t=Jd(t),Tc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var l=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break t}var o=0,r=-1,s=-1,c=0,m=0,h=t,d=null;e:for(;;){for(var v;h!==a||l!==0&&h.nodeType!==3||(r=o+l),h!==i||n!==0&&h.nodeType!==3||(s=o+n),h.nodeType===3&&(o+=h.nodeValue.length),(v=h.firstChild)!==null;)d=h,h=v;for(;;){if(h===t)break e;if(d===a&&++c===l&&(r=o),d===i&&++m===n&&(s=o),(v=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=v}a=r===-1||s===-1?null:{start:r,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(rc={focusedElem:t,selectionRange:a},Zo=!1,Qt=e;Qt!==null;)if(e=Qt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Qt=t;else for(;Qt!==null;){switch(e=Qt,i=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)l=t[a],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,a=e,l=i.memoizedProps,i=i.memoizedState,n=a.stateNode;try{var w=vn(a.type,l);t=n.getSnapshotBeforeUpdate(w,i),n.__reactInternalSnapshotBeforeUpdate=t}catch(A){it(a,a.return,A)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)cc(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":cc(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(M(163))}if(t=e.sibling,t!==null){t.return=e.return,Qt=t;break}Qt=e.return}}function cm(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ra(t,a),n&4&&wi(5,a);break;case 1:if(ra(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(o){it(a,a.return,o)}else{var l=vn(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(o){it(a,a.return,o)}}n&64&&lm(a),n&512&&Jl(a,a.return);break;case 3:if(ra(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{ff(t,e)}catch(o){it(a,a.return,o)}}break;case 27:e===null&&n&4&&sm(a);case 26:case 5:ra(t,a),e===null&&n&4&&om(a),n&512&&Jl(a,a.return);break;case 12:ra(t,a);break;case 31:ra(t,a),n&4&&dm(t,a);break;case 13:ra(t,a),n&4&&fm(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=nv.bind(null,a),wv(t,a))));break;case 22:if(n=a.memoizedState!==null||ua,!n){e=e!==null&&e.memoizedState!==null||Bt,l=ua;var i=Bt;ua=n,(Bt=e)&&!i?sa(t,a,(a.subtreeFlags&8772)!==0):ra(t,a),ua=l,Bt=i}break;case 30:break;default:ra(t,a)}}function um(t){var e=t.alternate;e!==null&&(t.alternate=null,um(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&yc(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var wt=null,oe=!1;function oa(t,e,a){for(a=a.child;a!==null;)pm(t,e,a),a=a.sibling}function pm(t,e,a){if(xe&&typeof xe.onCommitFiberUnmount=="function")try{xe.onCommitFiberUnmount(mi,a)}catch{}switch(a.tag){case 26:Bt||We(a,e),oa(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Bt||We(a,e);var n=wt,l=oe;Ia(a.type)&&(wt=a.stateNode,oe=!1),oa(t,e,a),Il(a.stateNode),wt=n,oe=l;break;case 5:Bt||We(a,e);case 6:if(n=wt,l=oe,wt=null,oa(t,e,a),wt=n,oe=l,wt!==null)if(oe)try{(wt.nodeType===9?wt.body:wt.nodeName==="HTML"?wt.ownerDocument.body:wt).removeChild(a.stateNode)}catch(i){it(a,e,i)}else try{wt.removeChild(a.stateNode)}catch(i){it(a,e,i)}break;case 18:wt!==null&&(oe?(t=wt,ed(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),ul(t)):ed(wt,a.stateNode));break;case 4:n=wt,l=oe,wt=a.stateNode.containerInfo,oe=!0,oa(t,e,a),wt=n,oe=l;break;case 0:case 11:case 14:case 15:$a(2,a,e),Bt||$a(4,a,e),oa(t,e,a);break;case 1:Bt||(We(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&im(a,e,n)),oa(t,e,a);break;case 21:oa(t,e,a);break;case 22:Bt=(n=Bt)||a.memoizedState!==null,oa(t,e,a),Bt=n;break;default:oa(t,e,a)}}function dm(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ul(t)}catch(a){it(e,e.return,a)}}}function fm(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ul(t)}catch(a){it(e,e.return,a)}}function $h(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Yp),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Yp),e;default:throw Error(M(435,t.tag))}}function Wi(t,e){var a=$h(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var l=lv.bind(null,t,n);n.then(l,l)}})}function le(t,e){var a=e.deletions;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n],i=t,o=e,r=o;t:for(;r!==null;){switch(r.tag){case 27:if(Ia(r.type)){wt=r.stateNode,oe=!1;break t}break;case 5:wt=r.stateNode,oe=!1;break t;case 3:case 4:wt=r.stateNode.containerInfo,oe=!0;break t}r=r.return}if(wt===null)throw Error(M(160));pm(i,o,l),wt=null,oe=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)mm(e,t),e=e.sibling}var Xe=null;function mm(t,e){var a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:le(e,t),ie(t),n&4&&($a(3,t,t.return),wi(3,t),$a(5,t,t.return));break;case 1:le(e,t),ie(t),n&512&&(Bt||a===null||We(a,a.return)),n&64&&ua&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var l=Xe;if(le(e,t),ie(t),n&512&&(Bt||a===null||We(a,a.return)),n&4){var i=a!==null?a.memoizedState:null;if(n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null){t:{n=t.type,a=t.memoizedProps,l=l.ownerDocument||l;e:switch(n){case"title":i=l.getElementsByTagName("title")[0],(!i||i[vi]||i[$t]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(n),l.head.insertBefore(i,l.querySelector("head > title"))),It(i,n,a),i[$t]=t,Kt(i),n=i;break t;case"link":var o=sd("link","href",l).get(n+(a.href||""));if(o){for(var r=0;r<o.length;r++)if(i=o[r],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){o.splice(r,1);break e}}i=l.createElement(n),It(i,n,a),l.head.appendChild(i);break;case"meta":if(o=sd("meta","content",l).get(n+(a.content||""))){for(r=0;r<o.length;r++)if(i=o[r],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){o.splice(r,1);break e}}i=l.createElement(n),It(i,n,a),l.head.appendChild(i);break;default:throw Error(M(468,n))}i[$t]=t,Kt(i),n=i}t.stateNode=n}else cd(l,t.type,t.stateNode);else t.stateNode=rd(l,n,t.memoizedProps);else i!==n?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,n===null?cd(l,t.type,t.stateNode):rd(l,n,t.memoizedProps)):n===null&&t.stateNode!==null&&us(t,t.memoizedProps,a.memoizedProps)}break;case 27:le(e,t),ie(t),n&512&&(Bt||a===null||We(a,a.return)),a!==null&&n&4&&us(t,t.memoizedProps,a.memoizedProps);break;case 5:if(le(e,t),ie(t),n&512&&(Bt||a===null||We(a,a.return)),t.flags&32){l=t.stateNode;try{al(l,"")}catch(w){it(t,t.return,w)}}n&4&&t.stateNode!=null&&(l=t.memoizedProps,us(t,l,a!==null?a.memoizedProps:l)),n&1024&&(ds=!0);break;case 6:if(le(e,t),ie(t),n&4){if(t.stateNode===null)throw Error(M(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n}catch(w){it(t,t.return,w)}}break;case 3:if(ho=null,l=Xe,Xe=Go(e.containerInfo),le(e,t),Xe=l,ie(t),n&4&&a!==null&&a.memoizedState.isDehydrated)try{ul(e.containerInfo)}catch(w){it(t,t.return,w)}ds&&(ds=!1,gm(t));break;case 4:n=Xe,Xe=Go(t.stateNode.containerInfo),le(e,t),ie(t),Xe=n;break;case 12:le(e,t),ie(t);break;case 31:le(e,t),ie(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Wi(t,n)));break;case 13:le(e,t),ie(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ir=be()),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Wi(t,n)));break;case 22:l=t.memoizedState!==null;var s=a!==null&&a.memoizedState!==null,c=ua,m=Bt;if(ua=c||l,Bt=m||s,le(e,t),Bt=m,ua=c,ie(t),n&8192)t:for(e=t.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(a===null||s||ua||Bt||rn(t)),a=null,e=t;;){if(e.tag===5||e.tag===26){if(a===null){s=a=e;try{if(i=s.stateNode,l)o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{r=s.stateNode;var h=s.memoizedProps.style,d=h!=null&&h.hasOwnProperty("display")?h.display:null;r.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(w){it(s,s.return,w)}}}else if(e.tag===6){if(a===null){s=e;try{s.stateNode.nodeValue=l?"":s.memoizedProps}catch(w){it(s,s.return,w)}}}else if(e.tag===18){if(a===null){s=e;try{var v=s.stateNode;l?ad(v,!0):ad(s.stateNode,!1)}catch(w){it(s,s.return,w)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;a===e&&(a=null),e=e.return}a===e&&(a=null),e.sibling.return=e.return,e=e.sibling}n&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Wi(t,a))));break;case 19:le(e,t),ie(t),n&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Wi(t,n)));break;case 30:break;case 21:break;default:le(e,t),ie(t)}}function ie(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(rm(n)){a=n;break}n=n.return}if(a==null)throw Error(M(160));switch(a.tag){case 27:var l=a.stateNode,i=ps(t);Ho(t,i,l);break;case 5:var o=a.stateNode;a.flags&32&&(al(o,""),a.flags&=-33);var r=ps(t);Ho(t,r,o);break;case 3:case 4:var s=a.stateNode.containerInfo,c=ps(t);Ps(t,c,s);break;default:throw Error(M(161))}}catch(m){it(t,t.return,m)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function gm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;gm(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function ra(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)cm(t,e.alternate,e),e=e.sibling}function rn(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:$a(4,e,e.return),rn(e);break;case 1:We(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&im(e,e.return,a),rn(e);break;case 27:Il(e.stateNode);case 26:case 5:We(e,e.return),rn(e);break;case 22:e.memoizedState===null&&rn(e);break;case 30:rn(e);break;default:rn(e)}t=t.sibling}}function sa(t,e,a){for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var n=e.alternate,l=t,i=e,o=i.flags;switch(i.tag){case 0:case 11:case 15:sa(l,i,a),wi(4,i);break;case 1:if(sa(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(c){it(n,n.return,c)}if(n=i,l=n.updateQueue,l!==null){var r=n.stateNode;try{var s=l.shared.hiddenCallbacks;if(s!==null)for(l.shared.hiddenCallbacks=null,l=0;l<s.length;l++)df(s[l],r)}catch(c){it(n,n.return,c)}}a&&o&64&&lm(i),Jl(i,i.return);break;case 27:sm(i);case 26:case 5:sa(l,i,a),a&&n===null&&o&4&&om(i),Jl(i,i.return);break;case 12:sa(l,i,a);break;case 31:sa(l,i,a),a&&o&4&&dm(l,i);break;case 13:sa(l,i,a),a&&o&4&&fm(l,i);break;case 22:i.memoizedState===null&&sa(l,i,a),Jl(i,i.return);break;case 30:break;default:sa(l,i,a)}e=e.sibling}}function Ic(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&xi(a))}function Pc(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&xi(t))}function je(t,e,a,n){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)hm(t,e,a,n),e=e.sibling}function hm(t,e,a,n){var l=e.flags;switch(e.tag){case 0:case 11:case 15:je(t,e,a,n),l&2048&&wi(9,e);break;case 1:je(t,e,a,n);break;case 3:je(t,e,a,n),l&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&xi(t)));break;case 12:if(l&2048){je(t,e,a,n),t=e.stateNode;try{var i=e.memoizedProps,o=i.id,r=i.onPostCommit;typeof r=="function"&&r(o,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(s){it(e,e.return,s)}}else je(t,e,a,n);break;case 31:je(t,e,a,n);break;case 13:je(t,e,a,n);break;case 23:break;case 22:i=e.stateNode,o=e.alternate,e.memoizedState!==null?i._visibility&2?je(t,e,a,n):$l(t,e):i._visibility&2?je(t,e,a,n):(i._visibility|=2,_n(t,e,a,n,(e.subtreeFlags&10256)!==0||!1)),l&2048&&Ic(o,e);break;case 24:je(t,e,a,n),l&2048&&Pc(e.alternate,e);break;default:je(t,e,a,n)}}function _n(t,e,a,n,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,o=e,r=a,s=n,c=o.flags;switch(o.tag){case 0:case 11:case 15:_n(i,o,r,s,l),wi(8,o);break;case 23:break;case 22:var m=o.stateNode;o.memoizedState!==null?m._visibility&2?_n(i,o,r,s,l):$l(i,o):(m._visibility|=2,_n(i,o,r,s,l)),l&&c&2048&&Ic(o.alternate,o);break;case 24:_n(i,o,r,s,l),l&&c&2048&&Pc(o.alternate,o);break;default:_n(i,o,r,s,l)}e=e.sibling}}function $l(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,l=n.flags;switch(n.tag){case 22:$l(a,n),l&2048&&Ic(n.alternate,n);break;case 24:$l(a,n),l&2048&&Pc(n.alternate,n);break;default:$l(a,n)}e=e.sibling}}var Ll=8192;function On(t,e,a){if(t.subtreeFlags&Ll)for(t=t.child;t!==null;)vm(t,e,a),t=t.sibling}function vm(t,e,a){switch(t.tag){case 26:On(t,e,a),t.flags&Ll&&t.memoizedState!==null&&_v(a,Xe,t.memoizedState,t.memoizedProps);break;case 5:On(t,e,a);break;case 3:case 4:var n=Xe;Xe=Go(t.stateNode.containerInfo),On(t,e,a),Xe=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Ll,Ll=16777216,On(t,e,a),Ll=n):On(t,e,a));break;default:On(t,e,a)}}function bm(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Ol(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Qt=n,ym(n,t)}bm(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)xm(t),t=t.sibling}function xm(t){switch(t.tag){case 0:case 11:case 15:Ol(t),t.flags&2048&&$a(9,t,t.return);break;case 3:Ol(t);break;case 12:Ol(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,mo(t)):Ol(t);break;default:Ol(t)}}function mo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Qt=n,ym(n,t)}bm(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:$a(8,e,e.return),mo(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,mo(e));break;default:mo(e)}t=t.sibling}}function ym(t,e){for(;Qt!==null;){var a=Qt;switch(a.tag){case 0:case 11:case 15:$a(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:xi(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Qt=n;else t:for(a=t;Qt!==null;){n=Qt;var l=n.sibling,i=n.return;if(um(n),n===a){Qt=null;break t}if(l!==null){l.return=i,Qt=l;break t}Qt=i}}}var Fh={getCacheForType:function(t){var e=Wt(Ut),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Wt(Ut).controller.signal}},Wh=typeof WeakMap=="function"?WeakMap:Map,et=0,pt=null,$=null,W=0,lt=0,me=null,Ha=!1,gl=!1,tu=!1,wa=0,At=0,Fa=0,dn=0,eu=0,ve=0,ol=0,Fl=null,re=null,tc=!1,ir=0,wm=0,Bo=1/0,Uo=null,Xa=null,Yt=0,Ga=null,rl=null,ha=0,ec=0,ac=null,Sm=null,Wl=0,nc=null;function we(){return(et&2)!==0&&W!==0?W&-W:j.T!==null?nu():Nd()}function km(){if(ve===0)if((W&536870912)===0||P){var t=ji;ji<<=1,(ji&3932160)===0&&(ji=262144),ve=t}else ve=536870912;return t=ke.current,t!==null&&(t.flags|=32),ve}function se(t,e,a){(t===pt&&(lt===2||lt===9)||t.cancelPendingCommit!==null)&&(sl(t,0),Ba(t,W,ve,!1)),hi(t,a),((et&2)===0||t!==pt)&&(t===pt&&((et&2)===0&&(dn|=a),At===4&&Ba(t,W,ve,!1)),ta(t))}function zm(t,e,a){if((et&6)!==0)throw Error(M(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||gi(t,e),l=n?tv(t,e):fs(t,e,!0),i=n;do{if(l===0){gl&&!n&&Ba(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!Ih(a)){l=fs(t,e,!1),i=!1;continue}if(l===2){if(i=e,t.errorRecoveryDisabledLanes&i)var o=0;else o=t.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){e=o;t:{var r=t;l=Fl;var s=r.current.memoizedState.isDehydrated;if(s&&(sl(r,o).flags|=256),o=fs(r,o,!1),o!==2){if(tu&&!s){r.errorRecoveryDisabledLanes|=i,dn|=i,l=4;break t}i=re,re=l,i!==null&&(re===null?re=i:re.push.apply(re,i))}l=o}if(i=!1,l!==2)continue}}if(l===1){sl(t,0),Ba(t,e,0,!0);break}t:{switch(n=t,i=l,i){case 0:case 1:throw Error(M(345));case 4:if((e&4194048)!==e)break;case 6:Ba(n,e,ve,!Ha);break t;case 2:re=null;break;case 3:case 5:break;default:throw Error(M(329))}if((e&62914560)===e&&(l=ir+300-be(),10<l)){if(Ba(n,e,ve,!Ha),Jo(n,0,!0)!==0)break t;ha=e,n.timeoutHandle=Qm(jp.bind(null,n,a,re,Uo,tc,e,ve,dn,ol,Ha,i,"Throttled",-0,0),l);break t}jp(n,a,re,Uo,tc,e,ve,dn,ol,Ha,i,null,-0,0)}}break}while(!0);ta(t)}function jp(t,e,a,n,l,i,o,r,s,c,m,h,d,v){if(t.timeoutHandle=-1,h=e.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:da},vm(e,i,h);var w=(i&62914560)===i?ir-be():(i&4194048)===i?wm-be():0;if(w=Rv(h,w),w!==null){ha=i,t.cancelPendingCommit=w(Gp.bind(null,t,e,i,a,n,l,o,r,s,m,h,null,d,v)),Ba(t,i,o,!c);return}}Gp(t,e,i,a,n,l,o,r,s)}function Ih(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!Se(i(),l))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ba(t,e,a,n){e&=~eu,e&=~dn,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var l=e;0<l;){var i=31-ye(l),o=1<<i;n[i]=-1,l&=~o}a!==0&&Ed(t,a,e)}function or(){return(et&6)===0?(Si(0,!1),!1):!0}function au(){if($!==null){if(lt===0)var t=$.return;else t=$,fa=Sn=null,jc(t),Wn=null,ii=0,t=$;for(;t!==null;)nm(t.alternate,t),t=t.return;$=null}}function sl(t,e){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,hv(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ha=0,au(),pt=t,$=a=ma(t.current,null),W=e,lt=0,me=null,Ha=!1,gl=gi(t,e),tu=!1,ol=ve=eu=dn=Fa=At=0,re=Fl=null,tc=!1,(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var l=31-ye(n),i=1<<l;e|=t[l],n&=~i}return wa=e,Io(),a}function Mm(t,e){K=null,j.H=ri,e===ml||e===tr?(e=xp(),lt=3):e===Rc?(e=xp(),lt=4):lt=e===Fc?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,me=e,$===null&&(At=1,_o(t,He(e,t.current)))}function Tm(){var t=ke.current;return t===null?!0:(W&4194048)===W?Ue===null:(W&62914560)===W||(W&536870912)!==0?t===Ue:!1}function Em(){var t=j.H;return j.H=ri,t===null?ri:t}function Cm(){var t=j.A;return j.A=Fh,t}function qo(){At=4,Ha||(W&4194048)!==W&&ke.current!==null||(gl=!0),(Fa&134217727)===0&&(dn&134217727)===0||pt===null||Ba(pt,W,ve,!1)}function fs(t,e,a){var n=et;et|=2;var l=Em(),i=Cm();(pt!==t||W!==e)&&(Uo=null,sl(t,e)),e=!1;var o=At;t:do try{if(lt!==0&&$!==null){var r=$,s=me;switch(lt){case 8:au(),o=6;break t;case 3:case 2:case 9:case 6:ke.current===null&&(e=!0);var c=lt;if(lt=0,me=null,Zn(t,r,s,c),a&&gl){o=0;break t}break;default:c=lt,lt=0,me=null,Zn(t,r,s,c)}}Ph(),o=At;break}catch(m){Mm(t,m)}while(!0);return e&&t.shellSuspendCounter++,fa=Sn=null,et=n,j.H=l,j.A=i,$===null&&(pt=null,W=0,Io()),o}function Ph(){for(;$!==null;)Am($)}function tv(t,e){var a=et;et|=2;var n=Em(),l=Cm();pt!==t||W!==e?(Uo=null,Bo=be()+500,sl(t,e)):gl=gi(t,e);t:do try{if(lt!==0&&$!==null){e=$;var i=me;e:switch(lt){case 1:lt=0,me=null,Zn(t,e,i,1);break;case 2:case 9:if(bp(i)){lt=0,me=null,Xp(e);break}e=function(){lt!==2&&lt!==9||pt!==t||(lt=7),ta(t)},i.then(e,e);break t;case 3:lt=7;break t;case 4:lt=5;break t;case 7:bp(i)?(lt=0,me=null,Xp(e)):(lt=0,me=null,Zn(t,e,i,7));break;case 5:var o=null;switch($.tag){case 26:o=$.memoizedState;case 5:case 27:var r=$;if(o?$m(o):r.stateNode.complete){lt=0,me=null;var s=r.sibling;if(s!==null)$=s;else{var c=r.return;c!==null?($=c,rr(c)):$=null}break e}}lt=0,me=null,Zn(t,e,i,5);break;case 6:lt=0,me=null,Zn(t,e,i,6);break;case 8:au(),At=6;break t;default:throw Error(M(462))}}ev();break}catch(m){Mm(t,m)}while(!0);return fa=Sn=null,j.H=n,j.A=l,et=a,$!==null?0:(pt=null,W=0,Io(),At)}function ev(){for(;$!==null&&!zg();)Am($)}function Am(t){var e=am(t.alternate,t,wa);t.memoizedProps=t.pendingProps,e===null?rr(t):$=e}function Xp(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Hp(a,e,e.pendingProps,e.type,void 0,W);break;case 11:e=Hp(a,e,e.pendingProps,e.type.render,e.ref,W);break;case 5:jc(e);default:nm(a,e),e=$=af(e,wa),e=am(a,e,wa)}t.memoizedProps=t.pendingProps,e===null?rr(t):$=e}function Zn(t,e,a,n){fa=Sn=null,jc(e),Wn=null,ii=0;var l=e.return;try{if(Gh(t,l,e,a,W)){At=1,_o(t,He(a,t.current)),$=null;return}}catch(i){if(l!==null)throw $=l,i;At=1,_o(t,He(a,t.current)),$=null;return}e.flags&32768?(P||n===1?t=!0:gl||(W&536870912)!==0?t=!1:(Ha=t=!0,(n===2||n===9||n===3||n===6)&&(n=ke.current,n!==null&&n.tag===13&&(n.flags|=16384))),Nm(e,t)):rr(e)}function rr(t){var e=t;do{if((e.flags&32768)!==0){Nm(e,Ha);return}t=e.return;var a=Zh(e.alternate,e,wa);if(a!==null){$=a;return}if(e=e.sibling,e!==null){$=e;return}$=e=t}while(e!==null);At===0&&(At=5)}function Nm(t,e){do{var a=Vh(t.alternate,t);if(a!==null){a.flags&=32767,$=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){$=t;return}$=t=a}while(t!==null);At=6,$=null}function Gp(t,e,a,n,l,i,o,r,s){t.cancelPendingCommit=null;do sr();while(Yt!==0);if((et&6)!==0)throw Error(M(327));if(e!==null){if(e===t.current)throw Error(M(177));if(i=e.lanes|e.childLanes,i|=Ec,Rg(t,a,i,o,r,s),t===pt&&($=pt=null,W=0),rl=e,Ga=t,ha=a,ec=i,ac=l,Sm=n,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,iv(So,function(){return Hm(),null})):(t.callbackNode=null,t.callbackPriority=0),n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=j.T,j.T=null,l=at.p,at.p=2,o=et,et|=4;try{Jh(t,e,a)}finally{et=o,at.p=l,j.T=n}}Yt=1,Dm(),Om(),_m()}}function Dm(){if(Yt===1){Yt=0;var t=Ga,e=rl,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=j.T,j.T=null;var n=at.p;at.p=2;var l=et;et|=4;try{mm(e,t);var i=rc,o=Jd(t.containerInfo),r=i.focusedElem,s=i.selectionRange;if(o!==r&&r&&r.ownerDocument&&Vd(r.ownerDocument.documentElement,r)){if(s!==null&&Tc(r)){var c=s.start,m=s.end;if(m===void 0&&(m=c),"selectionStart"in r)r.selectionStart=c,r.selectionEnd=Math.min(m,r.value.length);else{var h=r.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var v=d.getSelection(),w=r.textContent.length,A=Math.min(s.start,w),S=s.end===void 0?A:Math.min(s.end,w);!v.extend&&A>S&&(o=S,S=A,A=o);var u=pp(r,A),p=pp(r,S);if(u&&p&&(v.rangeCount!==1||v.anchorNode!==u.node||v.anchorOffset!==u.offset||v.focusNode!==p.node||v.focusOffset!==p.offset)){var f=h.createRange();f.setStart(u.node,u.offset),v.removeAllRanges(),A>S?(v.addRange(f),v.extend(p.node,p.offset)):(f.setEnd(p.node,p.offset),v.addRange(f))}}}}for(h=[],v=r;v=v.parentNode;)v.nodeType===1&&h.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<h.length;r++){var g=h[r];g.element.scrollLeft=g.left,g.element.scrollTop=g.top}}Zo=!!oc,rc=oc=null}finally{et=l,at.p=n,j.T=a}}t.current=e,Yt=2}}function Om(){if(Yt===2){Yt=0;var t=Ga,e=rl,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=j.T,j.T=null;var n=at.p;at.p=2;var l=et;et|=4;try{cm(t,e.alternate,e)}finally{et=l,at.p=n,j.T=a}}Yt=3}}function _m(){if(Yt===4||Yt===3){Yt=0,Mg();var t=Ga,e=rl,a=ha,n=Sm;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Yt=5:(Yt=0,rl=Ga=null,Rm(t,t.pendingLanes));var l=t.pendingLanes;if(l===0&&(Xa=null),xc(a),e=e.stateNode,xe&&typeof xe.onCommitFiberRoot=="function")try{xe.onCommitFiberRoot(mi,e,void 0,(e.current.flags&128)===128)}catch{}if(n!==null){e=j.T,l=at.p,at.p=2,j.T=null;try{for(var i=t.onRecoverableError,o=0;o<n.length;o++){var r=n[o];i(r.value,{componentStack:r.stack})}}finally{j.T=e,at.p=l}}(ha&3)!==0&&sr(),ta(t),l=t.pendingLanes,(a&261930)!==0&&(l&42)!==0?t===nc?Wl++:(Wl=0,nc=t):Wl=0,Si(0,!1)}}function Rm(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,xi(e)))}function sr(){return Dm(),Om(),_m(),Hm()}function Hm(){if(Yt!==5)return!1;var t=Ga,e=ec;ec=0;var a=xc(ha),n=j.T,l=at.p;try{at.p=32>a?32:a,j.T=null,a=ac,ac=null;var i=Ga,o=ha;if(Yt=0,rl=Ga=null,ha=0,(et&6)!==0)throw Error(M(331));var r=et;if(et|=4,xm(i.current),hm(i,i.current,o,a),et=r,Si(0,!1),xe&&typeof xe.onPostCommitFiberRoot=="function")try{xe.onPostCommitFiberRoot(mi,i)}catch{}return!0}finally{at.p=l,j.T=n,Rm(t,e)}}function Qp(t,e,a){e=He(a,e),e=Fs(t.stateNode,e,2),t=ja(t,e,2),t!==null&&(hi(t,2),ta(t))}function it(t,e,a){if(t.tag===3)Qp(t,t,a);else for(;e!==null;){if(e.tag===3){Qp(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Xa===null||!Xa.has(n))){t=He(a,t),a=Ff(2),n=ja(e,a,2),n!==null&&(Wf(a,n,e,t),hi(n,2),ta(n));break}}e=e.return}}function ms(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new Wh;var l=new Set;n.set(e,l)}else l=n.get(e),l===void 0&&(l=new Set,n.set(e,l));l.has(a)||(tu=!0,l.add(a),t=av.bind(null,t,e,a),e.then(t,t))}function av(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,pt===t&&(W&a)===a&&(At===4||At===3&&(W&62914560)===W&&300>be()-ir?(et&2)===0&&sl(t,0):eu|=a,ol===W&&(ol=0)),ta(t)}function Bm(t,e){e===0&&(e=Td()),t=wn(t,e),t!==null&&(hi(t,e),ta(t))}function nv(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),Bm(t,a)}function lv(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(M(314))}n!==null&&n.delete(e),Bm(t,a)}function iv(t,e){return vc(t,e)}var Lo=null,Rn=null,lc=!1,Yo=!1,gs=!1,Ua=0;function ta(t){t!==Rn&&t.next===null&&(Rn===null?Lo=Rn=t:Rn=Rn.next=t),Yo=!0,lc||(lc=!0,rv())}function Si(t,e){if(!gs&&Yo){gs=!0;do for(var a=!1,n=Lo;n!==null;){if(!e)if(t!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var o=n.suspendedLanes,r=n.pingedLanes;i=(1<<31-ye(42|t)+1)-1,i&=l&~(o&~r),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Kp(n,i))}else i=W,i=Jo(n,n===pt?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||gi(n,i)||(a=!0,Kp(n,i));n=n.next}while(a);gs=!1}}function ov(){Um()}function Um(){Yo=lc=!1;var t=0;Ua!==0&&gv()&&(t=Ua);for(var e=be(),a=null,n=Lo;n!==null;){var l=n.next,i=qm(n,e);i===0?(n.next=null,a===null?Lo=l:a.next=l,l===null&&(Rn=a)):(a=n,(t!==0||(i&3)!==0)&&(Yo=!0)),n=l}Yt!==0&&Yt!==5||Si(t,!1),Ua!==0&&(Ua=0)}function qm(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,l=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var o=31-ye(i),r=1<<o,s=l[o];s===-1?((r&a)===0||(r&n)!==0)&&(l[o]=_g(r,e)):s<=e&&(t.expiredLanes|=r),i&=~r}if(e=pt,a=W,a=Jo(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(lt===2||lt===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&Qr(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||gi(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&Qr(n),xc(a)){case 2:case 8:a=zd;break;case 32:a=So;break;case 268435456:a=Md;break;default:a=So}return n=Lm.bind(null,t),a=vc(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&Qr(n),t.callbackPriority=2,t.callbackNode=null,2}function Lm(t,e){if(Yt!==0&&Yt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(sr()&&t.callbackNode!==a)return null;var n=W;return n=Jo(t,t===pt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(zm(t,n,e),qm(t,be()),t.callbackNode!=null&&t.callbackNode===a?Lm.bind(null,t):null)}function Kp(t,e){if(sr())return null;zm(t,e,!0)}function rv(){vv(function(){(et&6)!==0?vc(kd,ov):Um()})}function nu(){if(Ua===0){var t=nl;t===0&&(t=Yi,Yi<<=1,(Yi&261888)===0&&(Yi=256)),Ua=t}return Ua}function Zp(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:lo(""+t)}function Vp(t,e){var a=e.ownerDocument.createElement("input");return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t}function sv(t,e,a,n,l){if(e==="submit"&&a&&a.stateNode===l){var i=Zp((l[ce]||null).action),o=n.submitter;o&&(e=(e=o[ce]||null)?Zp(e.formAction):o.getAttribute("formAction"),e!==null&&(i=e,o=null));var r=new $o("action","action",null,n,l);t.push({event:r,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Ua!==0){var s=o?Vp(l,o):new FormData(l);Js(a,{pending:!0,data:s,method:l.method,action:i},null,s)}}else typeof i=="function"&&(r.preventDefault(),s=o?Vp(l,o):new FormData(l),Js(a,{pending:!0,data:s,method:l.method,action:i},i,s))},currentTarget:l}]})}}for(Ii=0;Ii<Bs.length;Ii++)Pi=Bs[Ii],Jp=Pi.toLowerCase(),$p=Pi[0].toUpperCase()+Pi.slice(1),Ge(Jp,"on"+$p);var Pi,Jp,$p,Ii;Ge(Fd,"onAnimationEnd");Ge(Wd,"onAnimationIteration");Ge(Id,"onAnimationStart");Ge("dblclick","onDoubleClick");Ge("focusin","onFocus");Ge("focusout","onBlur");Ge(Th,"onTransitionRun");Ge(Eh,"onTransitionStart");Ge(Ch,"onTransitionCancel");Ge(Pd,"onTransitionEnd");el("onMouseEnter",["mouseout","mouseover"]);el("onMouseLeave",["mouseout","mouseover"]);el("onPointerEnter",["pointerout","pointerover"]);el("onPointerLeave",["pointerout","pointerover"]);bn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bn("onBeforeInput",["compositionend","keypress","textInput","paste"]);bn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var si="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(si));function Ym(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],l=n.event;n=n.listeners;t:{var i=void 0;if(e)for(var o=n.length-1;0<=o;o--){var r=n[o],s=r.instance,c=r.currentTarget;if(r=r.listener,s!==i&&l.isPropagationStopped())break t;i=r,l.currentTarget=c;try{i(l)}catch(m){zo(m)}l.currentTarget=null,i=s}else for(o=0;o<n.length;o++){if(r=n[o],s=r.instance,c=r.currentTarget,r=r.listener,s!==i&&l.isPropagationStopped())break t;i=r,l.currentTarget=c;try{i(l)}catch(m){zo(m)}l.currentTarget=null,i=s}}}}function J(t,e){var a=e[Cs];a===void 0&&(a=e[Cs]=new Set);var n=t+"__bubble";a.has(n)||(jm(e,t,2,!1),a.add(n))}function hs(t,e,a){var n=0;e&&(n|=4),jm(a,t,n,e)}var to="_reactListening"+Math.random().toString(36).slice(2);function lu(t){if(!t[to]){t[to]=!0,Dd.forEach(function(a){a!=="selectionchange"&&(cv.has(a)||hs(a,!1,t),hs(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[to]||(e[to]=!0,hs("selectionchange",!1,e))}}function jm(t,e,a,n){switch(t0(e)){case 2:var l=Uv;break;case 8:l=qv;break;default:l=su}a=l.bind(null,e,a,t),l=void 0,!_s||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),n?l!==void 0?t.addEventListener(e,a,{capture:!0,passive:l}):t.addEventListener(e,a,!0):l!==void 0?t.addEventListener(e,a,{passive:l}):t.addEventListener(e,a,!1)}function vs(t,e,a,n,l){var i=n;if((e&1)===0&&(e&2)===0&&n!==null)t:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var r=n.stateNode.containerInfo;if(r===l)break;if(o===4)for(o=n.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===l)return;o=o.return}for(;r!==null;){if(o=Un(r),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){n=i=o;continue t}r=r.parentNode}}n=n.return}Ld(function(){var c=i,m=Sc(a),h=[];t:{var d=tf.get(t);if(d!==void 0){var v=$o,w=t;switch(t){case"keypress":if(oo(a)===0)break t;case"keydown":case"keyup":v=lh;break;case"focusin":w="focus",v=$r;break;case"focusout":w="blur",v=$r;break;case"beforeblur":case"afterblur":v=$r;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=ap;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=Zg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=rh;break;case Fd:case Wd:case Id:v=$g;break;case Pd:v=ch;break;case"scroll":case"scrollend":v=Qg;break;case"wheel":v=ph;break;case"copy":case"cut":case"paste":v=Wg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=lp;break;case"toggle":case"beforetoggle":v=fh}var A=(e&4)!==0,S=!A&&(t==="scroll"||t==="scrollend"),u=A?d!==null?d+"Capture":null:d;A=[];for(var p=c,f;p!==null;){var g=p;if(f=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||f===null||u===null||(g=ti(p,u),g!=null&&A.push(ci(p,g,f))),S)break;p=p.return}0<A.length&&(d=new v(d,w,null,a,m),h.push({event:d,listeners:A}))}}if((e&7)===0){t:{if(d=t==="mouseover"||t==="pointerover",v=t==="mouseout"||t==="pointerout",d&&a!==Os&&(w=a.relatedTarget||a.fromElement)&&(Un(w)||w[pl]))break t;if((v||d)&&(d=m.window===m?m:(d=m.ownerDocument)?d.defaultView||d.parentWindow:window,v?(w=a.relatedTarget||a.toElement,v=c,w=w?Un(w):null,w!==null&&(S=fi(w),A=w.tag,w!==S||A!==5&&A!==27&&A!==6)&&(w=null)):(v=null,w=c),v!==w)){if(A=ap,g="onMouseLeave",u="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(A=lp,g="onPointerLeave",u="onPointerEnter",p="pointer"),S=v==null?d:Ul(v),f=w==null?d:Ul(w),d=new A(g,p+"leave",v,a,m),d.target=S,d.relatedTarget=f,g=null,Un(m)===c&&(A=new A(u,p+"enter",w,a,m),A.target=f,A.relatedTarget=S,g=A),S=g,v&&w)e:{for(A=uv,u=v,p=w,f=0,g=u;g;g=A(g))f++;g=0;for(var b=p;b;b=A(b))g++;for(;0<f-g;)u=A(u),f--;for(;0<g-f;)p=A(p),g--;for(;f--;){if(u===p||p!==null&&u===p.alternate){A=u;break e}u=A(u),p=A(p)}A=null}else A=null;v!==null&&Fp(h,d,v,A,!1),w!==null&&S!==null&&Fp(h,S,w,A,!0)}}t:{if(d=c?Ul(c):window,v=d.nodeName&&d.nodeName.toLowerCase(),v==="select"||v==="input"&&d.type==="file")var T=sp;else if(rp(d))if(Kd)T=kh;else{T=wh;var E=yh}else v=d.nodeName,!v||v.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?c&&wc(c.elementType)&&(T=sp):T=Sh;if(T&&(T=T(t,c))){Qd(h,T,a,m);break t}E&&E(t,d,c),t==="focusout"&&c&&d.type==="number"&&c.memoizedProps.value!=null&&Ds(d,"number",d.value)}switch(E=c?Ul(c):window,t){case"focusin":(rp(E)||E.contentEditable==="true")&&(Yn=E,Rs=c,Xl=null);break;case"focusout":Xl=Rs=Yn=null;break;case"mousedown":Hs=!0;break;case"contextmenu":case"mouseup":case"dragend":Hs=!1,dp(h,a,m);break;case"selectionchange":if(Mh)break;case"keydown":case"keyup":dp(h,a,m)}var O;if(Mc)t:{switch(t){case"compositionstart":var R="onCompositionStart";break t;case"compositionend":R="onCompositionEnd";break t;case"compositionupdate":R="onCompositionUpdate";break t}R=void 0}else Ln?Xd(t,a)&&(R="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(R="onCompositionStart");R&&(jd&&a.locale!=="ko"&&(Ln||R!=="onCompositionStart"?R==="onCompositionEnd"&&Ln&&(O=Yd()):(Ra=m,kc="value"in Ra?Ra.value:Ra.textContent,Ln=!0)),E=jo(c,R),0<E.length&&(R=new np(R,t,null,a,m),h.push({event:R,listeners:E}),O?R.data=O:(O=Gd(a),O!==null&&(R.data=O)))),(O=gh?hh(t,a):vh(t,a))&&(R=jo(c,"onBeforeInput"),0<R.length&&(E=new np("onBeforeInput","beforeinput",null,a,m),h.push({event:E,listeners:R}),E.data=O)),sv(h,t,c,a,m)}Ym(h,e)})}function ci(t,e,a){return{instance:t,listener:e,currentTarget:a}}function jo(t,e){for(var a=e+"Capture",n=[];t!==null;){var l=t,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=ti(t,a),l!=null&&n.unshift(ci(t,l,i)),l=ti(t,e),l!=null&&n.push(ci(t,l,i))),t.tag===3)return n;t=t.return}return[]}function uv(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Fp(t,e,a,n,l){for(var i=e._reactName,o=[];a!==null&&a!==n;){var r=a,s=r.alternate,c=r.stateNode;if(r=r.tag,s!==null&&s===n)break;r!==5&&r!==26&&r!==27||c===null||(s=c,l?(c=ti(a,i),c!=null&&o.unshift(ci(a,c,s))):l||(c=ti(a,i),c!=null&&o.push(ci(a,c,s)))),a=a.return}o.length!==0&&t.push({event:e,listeners:o})}var pv=/\r\n?/g,dv=/\u0000|\uFFFD/g;function Wp(t){return(typeof t=="string"?t:""+t).replace(pv,`
`).replace(dv,"")}function Xm(t,e){return e=Wp(e),Wp(t)===e}function st(t,e,a,n,l,i){switch(a){case"children":typeof n=="string"?e==="body"||e==="textarea"&&n===""||al(t,n):(typeof n=="number"||typeof n=="bigint")&&e!=="body"&&al(t,""+n);break;case"className":Gi(t,"class",n);break;case"tabIndex":Gi(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Gi(t,a,n);break;case"style":qd(t,n,i);break;case"data":if(e!=="object"){Gi(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=lo(""+n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&st(t,e,"name",l.name,l,null),st(t,e,"formEncType",l.formEncType,l,null),st(t,e,"formMethod",l.formMethod,l,null),st(t,e,"formTarget",l.formTarget,l,null)):(st(t,e,"encType",l.encType,l,null),st(t,e,"method",l.method,l,null),st(t,e,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=lo(""+n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=da);break;case"onScroll":n!=null&&J("scroll",t);break;case"onScrollEnd":n!=null&&J("scrollend",t);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(M(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(M(60));t.innerHTML=a}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=lo(""+n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""+n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":J("beforetoggle",t),J("toggle",t),no(t,"popover",n);break;case"xlinkActuate":la(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":la(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":la(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":la(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":la(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":la(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":la(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":la(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":la(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":no(t,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Xg.get(a)||a,no(t,a,n))}}function ic(t,e,a,n,l,i){switch(a){case"style":qd(t,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(M(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(M(60));t.innerHTML=a}}break;case"children":typeof n=="string"?al(t,n):(typeof n=="number"||typeof n=="bigint")&&al(t,""+n);break;case"onScroll":n!=null&&J("scroll",t);break;case"onScrollEnd":n!=null&&J("scrollend",t);break;case"onClick":n!=null&&(t.onclick=da);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Od.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),e=a.slice(2,l?a.length-7:void 0),i=t[ce]||null,i=i!=null?i[a]:null,typeof i=="function"&&t.removeEventListener(e,i,l),typeof n=="function")){typeof i!="function"&&i!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,n,l);break t}a in t?t[a]=n:n===!0?t.setAttribute(a,""):no(t,a,n)}}}function It(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":J("error",t),J("load",t);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var o=a[i];if(o!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(M(137,e));default:st(t,e,i,o,a,null)}}l&&st(t,e,"srcSet",a.srcSet,a,null),n&&st(t,e,"src",a.src,a,null);return;case"input":J("invalid",t);var r=i=o=l=null,s=null,c=null;for(n in a)if(a.hasOwnProperty(n)){var m=a[n];if(m!=null)switch(n){case"name":l=m;break;case"type":o=m;break;case"checked":s=m;break;case"defaultChecked":c=m;break;case"value":i=m;break;case"defaultValue":r=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(M(137,e));break;default:st(t,e,n,m,a,null)}}Hd(t,i,r,s,c,o,l,!1);return;case"select":J("invalid",t),n=o=i=null;for(l in a)if(a.hasOwnProperty(l)&&(r=a[l],r!=null))switch(l){case"value":i=r;break;case"defaultValue":o=r;break;case"multiple":n=r;default:st(t,e,l,r,a,null)}e=i,a=o,t.multiple=!!n,e!=null?Jn(t,!!n,e,!1):a!=null&&Jn(t,!!n,a,!0);return;case"textarea":J("invalid",t),i=l=n=null;for(o in a)if(a.hasOwnProperty(o)&&(r=a[o],r!=null))switch(o){case"value":n=r;break;case"defaultValue":l=r;break;case"children":i=r;break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(M(91));break;default:st(t,e,o,r,a,null)}Ud(t,n,l,i);return;case"option":for(s in a)if(a.hasOwnProperty(s)&&(n=a[s],n!=null))switch(s){case"selected":t.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:st(t,e,s,n,a,null)}return;case"dialog":J("beforetoggle",t),J("toggle",t),J("cancel",t),J("close",t);break;case"iframe":case"object":J("load",t);break;case"video":case"audio":for(n=0;n<si.length;n++)J(si[n],t);break;case"image":J("error",t),J("load",t);break;case"details":J("toggle",t);break;case"embed":case"source":case"link":J("error",t),J("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in a)if(a.hasOwnProperty(c)&&(n=a[c],n!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(M(137,e));default:st(t,e,c,n,a,null)}return;default:if(wc(e)){for(m in a)a.hasOwnProperty(m)&&(n=a[m],n!==void 0&&ic(t,e,m,n,a,void 0));return}}for(r in a)a.hasOwnProperty(r)&&(n=a[r],n!=null&&st(t,e,r,n,a,null))}function fv(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,o=null,r=null,s=null,c=null,m=null;for(v in a){var h=a[v];if(a.hasOwnProperty(v)&&h!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":s=h;default:n.hasOwnProperty(v)||st(t,e,v,null,n,h)}}for(var d in n){var v=n[d];if(h=a[d],n.hasOwnProperty(d)&&(v!=null||h!=null))switch(d){case"type":i=v;break;case"name":l=v;break;case"checked":c=v;break;case"defaultChecked":m=v;break;case"value":o=v;break;case"defaultValue":r=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(M(137,e));break;default:v!==h&&st(t,e,d,v,n,h)}}Ns(t,o,r,s,c,m,i,l);return;case"select":v=o=r=d=null;for(i in a)if(s=a[i],a.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":v=s;default:n.hasOwnProperty(i)||st(t,e,i,null,n,s)}for(l in n)if(i=n[l],s=a[l],n.hasOwnProperty(l)&&(i!=null||s!=null))switch(l){case"value":d=i;break;case"defaultValue":r=i;break;case"multiple":o=i;default:i!==s&&st(t,e,l,i,n,s)}e=r,a=o,n=v,d!=null?Jn(t,!!a,d,!1):!!n!=!!a&&(e!=null?Jn(t,!!a,e,!0):Jn(t,!!a,a?[]:"",!1));return;case"textarea":v=d=null;for(r in a)if(l=a[r],a.hasOwnProperty(r)&&l!=null&&!n.hasOwnProperty(r))switch(r){case"value":break;case"children":break;default:st(t,e,r,null,n,l)}for(o in n)if(l=n[o],i=a[o],n.hasOwnProperty(o)&&(l!=null||i!=null))switch(o){case"value":d=l;break;case"defaultValue":v=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(M(91));break;default:l!==i&&st(t,e,o,l,n,i)}Bd(t,d,v);return;case"option":for(var w in a)if(d=a[w],a.hasOwnProperty(w)&&d!=null&&!n.hasOwnProperty(w))switch(w){case"selected":t.selected=!1;break;default:st(t,e,w,null,n,d)}for(s in n)if(d=n[s],v=a[s],n.hasOwnProperty(s)&&d!==v&&(d!=null||v!=null))switch(s){case"selected":t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:st(t,e,s,d,n,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var A in a)d=a[A],a.hasOwnProperty(A)&&d!=null&&!n.hasOwnProperty(A)&&st(t,e,A,null,n,d);for(c in n)if(d=n[c],v=a[c],n.hasOwnProperty(c)&&d!==v&&(d!=null||v!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(M(137,e));break;default:st(t,e,c,d,n,v)}return;default:if(wc(e)){for(var S in a)d=a[S],a.hasOwnProperty(S)&&d!==void 0&&!n.hasOwnProperty(S)&&ic(t,e,S,void 0,n,d);for(m in n)d=n[m],v=a[m],!n.hasOwnProperty(m)||d===v||d===void 0&&v===void 0||ic(t,e,m,d,n,v);return}}for(var u in a)d=a[u],a.hasOwnProperty(u)&&d!=null&&!n.hasOwnProperty(u)&&st(t,e,u,null,n,d);for(h in n)d=n[h],v=a[h],!n.hasOwnProperty(h)||d===v||d==null&&v==null||st(t,e,h,d,n,v)}function Ip(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mv(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var l=a[n],i=l.transferSize,o=l.initiatorType,r=l.duration;if(i&&r&&Ip(o)){for(o=0,r=l.responseEnd,n+=1;n<a.length;n++){var s=a[n],c=s.startTime;if(c>r)break;var m=s.transferSize,h=s.initiatorType;m&&Ip(h)&&(s=s.responseEnd,o+=m*(s<r?1:(r-c)/(s-c)))}if(--n,e+=8*(i+o)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var oc=null,rc=null;function Xo(t){return t.nodeType===9?t:t.ownerDocument}function Pp(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Gm(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function sc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bs=null;function gv(){var t=window.event;return t&&t.type==="popstate"?t===bs?!1:(bs=t,!0):(bs=null,!1)}var Qm=typeof setTimeout=="function"?setTimeout:void 0,hv=typeof clearTimeout=="function"?clearTimeout:void 0,td=typeof Promise=="function"?Promise:void 0,vv=typeof queueMicrotask=="function"?queueMicrotask:typeof td<"u"?function(t){return td.resolve(null).then(t).catch(bv)}:Qm;function bv(t){setTimeout(function(){throw t})}function Ia(t){return t==="head"}function ed(t,e){var a=e,n=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(l),ul(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Il(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Il(a);for(var i=a.firstChild;i;){var o=i.nextSibling,r=i.nodeName;i[vi]||r==="SCRIPT"||r==="STYLE"||r==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=o}}else a==="body"&&Il(t.ownerDocument.body);a=l}while(a);ul(e)}function ad(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function cc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":cc(a),yc(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function xv(t,e,a,n){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[vi])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=qe(t.nextSibling),t===null)break}return null}function yv(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=qe(t.nextSibling),t===null))return null;return t}function Km(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=qe(t.nextSibling),t===null))return null;return t}function uc(t){return t.data==="$?"||t.data==="$~"}function pc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function wv(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function qe(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var dc=null;function nd(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return qe(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function ld(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function Zm(t,e,a){switch(e=Xo(a),t){case"html":if(t=e.documentElement,!t)throw Error(M(452));return t;case"head":if(t=e.head,!t)throw Error(M(453));return t;case"body":if(t=e.body,!t)throw Error(M(454));return t;default:throw Error(M(451))}}function Il(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);yc(t)}var Le=new Map,id=new Set;function Go(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Sa=at.d;at.d={f:Sv,r:kv,D:zv,C:Mv,L:Tv,m:Ev,X:Av,S:Cv,M:Nv};function Sv(){var t=Sa.f(),e=or();return t||e}function kv(t){var e=dl(t);e!==null&&e.tag===5&&e.type==="form"?Lf(e):Sa.r(t)}var hl=typeof document>"u"?null:document;function Vm(t,e,a){var n=hl;if(n&&typeof e=="string"&&e){var l=Re(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),id.has(l)||(id.add(l),t={rel:t,crossOrigin:a,href:e},n.querySelector(l)===null&&(e=n.createElement("link"),It(e,"link",t),Kt(e),n.head.appendChild(e)))}}function zv(t){Sa.D(t),Vm("dns-prefetch",t,null)}function Mv(t,e){Sa.C(t,e),Vm("preconnect",t,e)}function Tv(t,e,a){Sa.L(t,e,a);var n=hl;if(n&&t&&e){var l='link[rel="preload"][as="'+Re(e)+'"]';e==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Re(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Re(a.imageSizes)+'"]')):l+='[href="'+Re(t)+'"]';var i=l;switch(e){case"style":i=cl(t);break;case"script":i=vl(t)}Le.has(i)||(t=vt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Le.set(i,t),n.querySelector(l)!==null||e==="style"&&n.querySelector(ki(i))||e==="script"&&n.querySelector(zi(i))||(e=n.createElement("link"),It(e,"link",t),Kt(e),n.head.appendChild(e)))}}function Ev(t,e){Sa.m(t,e);var a=hl;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Re(n)+'"][href="'+Re(t)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=vl(t)}if(!Le.has(i)&&(t=vt({rel:"modulepreload",href:t},e),Le.set(i,t),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(zi(i)))return}n=a.createElement("link"),It(n,"link",t),Kt(n),a.head.appendChild(n)}}}function Cv(t,e,a){Sa.S(t,e,a);var n=hl;if(n&&t){var l=Vn(n).hoistableStyles,i=cl(t);e=e||"default";var o=l.get(i);if(!o){var r={loading:0,preload:null};if(o=n.querySelector(ki(i)))r.loading=5;else{t=vt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Le.get(i))&&iu(t,a);var s=o=n.createElement("link");Kt(s),It(s,"link",t),s._p=new Promise(function(c,m){s.onload=c,s.onerror=m}),s.addEventListener("load",function(){r.loading|=1}),s.addEventListener("error",function(){r.loading|=2}),r.loading|=4,go(o,e,n)}o={type:"stylesheet",instance:o,count:1,state:r},l.set(i,o)}}}function Av(t,e){Sa.X(t,e);var a=hl;if(a&&t){var n=Vn(a).hoistableScripts,l=vl(t),i=n.get(l);i||(i=a.querySelector(zi(l)),i||(t=vt({src:t,async:!0},e),(e=Le.get(l))&&ou(t,e),i=a.createElement("script"),Kt(i),It(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function Nv(t,e){Sa.M(t,e);var a=hl;if(a&&t){var n=Vn(a).hoistableScripts,l=vl(t),i=n.get(l);i||(i=a.querySelector(zi(l)),i||(t=vt({src:t,async:!0,type:"module"},e),(e=Le.get(l))&&ou(t,e),i=a.createElement("script"),Kt(i),It(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function od(t,e,a,n){var l=(l=qa.current)?Go(l):null;if(!l)throw Error(M(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=cl(a.href),a=Vn(l).hoistableStyles,n=a.get(e),n||(n={type:"style",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=cl(a.href);var i=Vn(l).hoistableStyles,o=i.get(t);if(o||(l=l.ownerDocument||l,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,o),(i=l.querySelector(ki(t)))&&!i._p&&(o.instance=i,o.state.loading=5),Le.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Le.set(t,a),i||Dv(l,t,a,o.state))),e&&n===null)throw Error(M(528,""));return o}if(e&&n!==null)throw Error(M(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=vl(a),a=Vn(l).hoistableScripts,n=a.get(e),n||(n={type:"script",instance:null,count:0,state:null},a.set(e,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(M(444,t))}}function cl(t){return'href="'+Re(t)+'"'}function ki(t){return'link[rel="stylesheet"]['+t+"]"}function Jm(t){return vt({},t,{"data-precedence":t.precedence,precedence:null})}function Dv(t,e,a,n){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?n.loading=1:(e=t.createElement("link"),n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2}),It(e,"link",a),Kt(e),t.head.appendChild(e))}function vl(t){return'[src="'+Re(t)+'"]'}function zi(t){return"script[async]"+t}function rd(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Re(a.href)+'"]');if(n)return e.instance=n,Kt(n),n;var l=vt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),Kt(n),It(n,"style",l),go(n,a.precedence,t),e.instance=n;case"stylesheet":l=cl(a.href);var i=t.querySelector(ki(l));if(i)return e.state.loading|=4,e.instance=i,Kt(i),i;n=Jm(a),(l=Le.get(l))&&iu(n,l),i=(t.ownerDocument||t).createElement("link"),Kt(i);var o=i;return o._p=new Promise(function(r,s){o.onload=r,o.onerror=s}),It(i,"link",n),e.state.loading|=4,go(i,a.precedence,t),e.instance=i;case"script":return i=vl(a.src),(l=t.querySelector(zi(i)))?(e.instance=l,Kt(l),l):(n=a,(l=Le.get(i))&&(n=vt({},a),ou(n,l)),t=t.ownerDocument||t,l=t.createElement("script"),Kt(l),It(l,"link",n),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(M(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,go(n,a.precedence,t));return e.instance}function go(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,o=0;o<n.length;o++){var r=n[o];if(r.dataset.precedence===e)i=r;else if(i!==l)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function iu(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function ou(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ho=null;function sd(t,e,a){if(ho===null){var n=new Map,l=ho=new Map;l.set(a,n)}else l=ho,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var i=a[l];if(!(i[vi]||i[$t]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(e)||"";o=t+o;var r=n.get(o);r?r.push(i):n.set(o,[i])}}return n}function cd(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function Ov(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function $m(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function _v(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=cl(n.href),i=e.querySelector(ki(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Qo.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,Kt(i);return}i=e.ownerDocument||e,n=Jm(n),(l=Le.get(l))&&iu(n,l),i=i.createElement("link"),Kt(i);var o=i;o._p=new Promise(function(r,s){o.onload=r,o.onerror=s}),It(i,"link",n),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Qo.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var xs=0;function Rv(t,e){return t.stylesheets&&t.count===0&&vo(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&vo(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&xs===0&&(xs=62500*mv());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&vo(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>xs?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(l)}}:null}function Qo(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)vo(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Ko=null;function vo(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ko=new Map,e.forEach(Hv,t),Ko=null,Qo.call(t))}function Hv(t,e){if(!(e.state.loading&4)){var a=Ko.get(t);if(a)var n=a.get(null);else{a=new Map,Ko.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var o=l[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(a.set(o.dataset.precedence,o),n=o)}n&&a.set(null,n)}l=e.instance,o=l.getAttribute("data-precedence"),i=a.get(o)||n,i===n&&a.set(null,l),a.set(o,l),this.count++,n=Qo.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var ui={$$typeof:pa,Provider:null,Consumer:null,_currentValue:sn,_currentValue2:sn,_threadCount:0};function Bv(t,e,a,n,l,i,o,r,s){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Kr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Kr(0),this.hiddenUpdates=Kr(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Fm(t,e,a,n,l,i,o,r,s,c,m,h){return t=new Bv(t,e,a,o,s,c,m,h,r),e=1,i===!0&&(e|=24),i=he(3,null,null,e),t.current=i,i.stateNode=t,e=Oc(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:e},Hc(i),t}function Wm(t){return t?(t=Gn,t):Gn}function Im(t,e,a,n,l,i){l=Wm(l),n.context===null?n.context=l:n.pendingContext=l,n=Ya(e),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=ja(t,n,e),a!==null&&(se(a,t,e),Ql(a,t,e))}function ud(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function ru(t,e){ud(t,e),(t=t.alternate)&&ud(t,e)}function Pm(t){if(t.tag===13||t.tag===31){var e=wn(t,67108864);e!==null&&se(e,t,67108864),ru(t,67108864)}}function pd(t){if(t.tag===13||t.tag===31){var e=we();e=bc(e);var a=wn(t,e);a!==null&&se(a,t,e),ru(t,e)}}var Zo=!0;function Uv(t,e,a,n){var l=j.T;j.T=null;var i=at.p;try{at.p=2,su(t,e,a,n)}finally{at.p=i,j.T=l}}function qv(t,e,a,n){var l=j.T;j.T=null;var i=at.p;try{at.p=8,su(t,e,a,n)}finally{at.p=i,j.T=l}}function su(t,e,a,n){if(Zo){var l=fc(n);if(l===null)vs(t,e,n,Vo,a),dd(t,n);else if(Yv(l,t,e,a,n))n.stopPropagation();else if(dd(t,n),e&4&&-1<Lv.indexOf(t)){for(;l!==null;){var i=dl(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=ln(i.pendingLanes);if(o!==0){var r=i;for(r.pendingLanes|=2,r.entangledLanes|=2;o;){var s=1<<31-ye(o);r.entanglements[1]|=s,o&=~s}ta(i),(et&6)===0&&(Bo=be()+500,Si(0,!1))}}break;case 31:case 13:r=wn(i,2),r!==null&&se(r,i,2),or(),ru(i,2)}if(i=fc(n),i===null&&vs(t,e,n,Vo,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else vs(t,e,n,null,a)}}function fc(t){return t=Sc(t),cu(t)}var Vo=null;function cu(t){if(Vo=null,t=Un(t),t!==null){var e=fi(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=bd(e),t!==null)return t;t=null}else if(a===31){if(t=xd(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Vo=t,null}function t0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Tg()){case kd:return 2;case zd:return 8;case So:case Eg:return 32;case Md:return 268435456;default:return 32}default:return 32}}var mc=!1,Qa=null,Ka=null,Za=null,pi=new Map,di=new Map,Oa=[],Lv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function dd(t,e){switch(t){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":Za=null;break;case"pointerover":case"pointerout":pi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":di.delete(e.pointerId)}}function _l(t,e,a,n,l,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},e!==null&&(e=dl(e),e!==null&&Pm(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function Yv(t,e,a,n,l){switch(e){case"focusin":return Qa=_l(Qa,t,e,a,n,l),!0;case"dragenter":return Ka=_l(Ka,t,e,a,n,l),!0;case"mouseover":return Za=_l(Za,t,e,a,n,l),!0;case"pointerover":var i=l.pointerId;return pi.set(i,_l(pi.get(i)||null,t,e,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,di.set(i,_l(di.get(i)||null,t,e,a,n,l)),!0}return!1}function e0(t){var e=Un(t.target);if(e!==null){var a=fi(e);if(a!==null){if(e=a.tag,e===13){if(e=bd(a),e!==null){t.blockedOn=e,$u(t.priority,function(){pd(a)});return}}else if(e===31){if(e=xd(a),e!==null){t.blockedOn=e,$u(t.priority,function(){pd(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function bo(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=fc(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Os=n,a.target.dispatchEvent(n),Os=null}else return e=dl(a),e!==null&&Pm(e),t.blockedOn=a,!1;e.shift()}return!0}function fd(t,e,a){bo(t)&&a.delete(e)}function jv(){mc=!1,Qa!==null&&bo(Qa)&&(Qa=null),Ka!==null&&bo(Ka)&&(Ka=null),Za!==null&&bo(Za)&&(Za=null),pi.forEach(fd),di.forEach(fd)}function eo(t,e){t.blockedOn===e&&(t.blockedOn=null,mc||(mc=!0,jt.unstable_scheduleCallback(jt.unstable_NormalPriority,jv)))}var ao=null;function md(t){ao!==t&&(ao=t,jt.unstable_scheduleCallback(jt.unstable_NormalPriority,function(){ao===t&&(ao=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],l=t[e+2];if(typeof n!="function"){if(cu(n||a)===null)continue;break}var i=dl(a);i!==null&&(t.splice(e,3),e-=3,Js(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function ul(t){function e(s){return eo(s,t)}Qa!==null&&eo(Qa,t),Ka!==null&&eo(Ka,t),Za!==null&&eo(Za,t),pi.forEach(e),di.forEach(e);for(var a=0;a<Oa.length;a++){var n=Oa[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Oa.length&&(a=Oa[0],a.blockedOn===null);)e0(a),a.blockedOn===null&&Oa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],o=l[ce]||null;if(typeof i=="function")o||md(a);else if(o){var r=null;if(i&&i.hasAttribute("formAction")){if(l=i,o=i[ce]||null)r=o.formAction;else if(cu(l)!==null)continue}else r=o.action;typeof r=="function"?a[n+1]=r:(a.splice(n,3),n-=3),md(a)}}}function a0(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return l=o})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function uu(t){this._internalRoot=t}cr.prototype.render=uu.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(M(409));var a=e.current,n=we();Im(a,n,t,e,null,null)};cr.prototype.unmount=uu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Im(t.current,2,null,t,null,null),or(),e[pl]=null}};function cr(t){this._internalRoot=t}cr.prototype.unstable_scheduleHydration=function(t){if(t){var e=Nd();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Oa.length&&e!==0&&e<Oa[a].priority;a++);Oa.splice(a,0,t),a===0&&e0(t)}};var gd=hd.version;if(gd!=="19.2.0")throw Error(M(527,gd,"19.2.0"));at.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(M(188)):(t=Object.keys(t).join(","),Error(M(268,t)));return t=xg(e),t=t!==null?yd(t):null,t=t===null?null:t.stateNode,t};var Xv={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:j,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Rl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Rl.isDisabled&&Rl.supportsFiber))try{mi=Rl.inject(Xv),xe=Rl}catch{}var Rl;ur.createRoot=function(t,e){if(!vd(t))throw Error(M(299));var a=!1,n="",l=Vf,i=Jf,o=$f;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(o=e.onRecoverableError)),e=Fm(t,1,!1,null,null,a,n,null,l,i,o,a0),t[pl]=e.current,lu(t),new uu(e)};ur.hydrateRoot=function(t,e,a){if(!vd(t))throw Error(M(299));var n=!1,l="",i=Vf,o=Jf,r=$f,s=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(r=a.onRecoverableError),a.formState!==void 0&&(s=a.formState)),e=Fm(t,1,!0,e,a??null,n,l,s,i,o,r,a0),e.context=Wm(null),a=e.current,n=we(),n=bc(n),l=Ya(n),l.callback=null,ja(a,l,n),a=n,e.current.lanes=a,hi(e,a),ta(e),t[pl]=e.current,lu(t),new cr(e)};ur.version="19.2.0"});var o0=Ve((S2,i0)=>{"use strict";function l0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l0)}catch(t){console.error(t)}}l0(),i0.exports=n0()});var u0=Ve(fr=>{"use strict";var Qv=Symbol.for("react.transitional.element"),Kv=Symbol.for("react.fragment");function c0(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var l in e)l!=="key"&&(a[l]=e[l])}else a=e;return e=a.ref,{$$typeof:Qv,type:t,key:n,ref:e!==void 0?e:null,props:a}}fr.Fragment=Kv;fr.jsx=c0;fr.jsxs=c0});var Ot=Ve((C2,p0)=>{"use strict";p0.exports=u0()});var Q0=nt(o0(),1);var ka=t=>t.normalize("NFC").trim().replace(/\s+/g," ").toLowerCase(),Gv=t=>[...new Map(t.artist.split(" / ").map(e=>e.trim()).filter(Boolean).map(e=>[ka(e),e])).values()],ze=t=>JSON.stringify([ka(t.title),Gv(t).map(ka).sort()]);function ea(t,e){let a=new Date(e);a.setHours(0,0,0,0),t==="week"&&a.setDate(a.getDate()-(a.getDay()+6)%7),t==="month"&&a.setDate(1),t==="year"&&a.setMonth(0,1);let n=new Date(a);return t==="day"&&n.setDate(n.getDate()+1),t==="week"&&n.setDate(n.getDate()+7),t==="month"&&n.setMonth(n.getMonth()+1),t==="year"&&n.setFullYear(n.getFullYear()+1),{period:t,start:+a,end:+n}}function pr(t,e){let a=new Date(t.start);return t.period==="day"&&a.setDate(a.getDate()+e),t.period==="week"&&a.setDate(a.getDate()+7*e),t.period==="month"&&a.setMonth(a.getMonth()+e),t.period==="year"&&a.setFullYear(a.getFullYear()+e),ea(t.period,+a)}function r0(t,e,a){let n=[];for(let l=t;l<e;){let i=new Date(l);i.setMinutes(0,0,0),i.setHours(i.getHours()+1);let o=Math.min(e,Math.max(l+1,+i));n.push({start:l,end:o,seconds:a*(o-l)/(e-t),offset:new Date(l).getTimezoneOffset()}),l=o}return n}var dr=class{constructor(e,a=globalThis.crypto.randomUUID()){this.emit=e;this.prefix=a}active=null;anchor=null;counter=0;publish(e){this.active&&(this.active.closed=e,this.active.revision++,this.emit(structuredClone(this.active)))}close(){this.publish(!0),this.active=null,this.anchor=null}open(e,a){this.active={id:`${this.prefix}-${++this.counter}`,revision:0,song:{...e.song},duration:Math.max(0,e.duration||0),startedAt:a,endedAt:a,segments:[],closed:!1}}sample(e,a,n,l=!1){if(!e.song||e.song.source===null||e.state==="stopped"){this.close();return}this.active&&ze(this.active.song)!==ze(e.song)&&this.close(),this.active&&(this.active.song.id!==e.song.id||this.active.song.source!==e.song.source||this.active.song.album!==e.song.album)&&this.close();let i=this.anchor;this.active&&i&&e.position<=2&&i.position>5&&e.position<i.position-4&&this.close(),this.active||this.open(e,a);let o=this.anchor;if(e.duration>0&&Number.isFinite(e.duration)&&(this.active.duration=e.duration),o&&!l&&o.state==="playing"){let r=(n-o.mono)/1e3,s=(a-o.at)/1e3,c=e.position-o.position;if(r>0&&r<=4&&Math.abs(s-r)<.8&&c>0&&c<=r*1.35+.25){let m=Math.min(c,r);for(let h of r0(o.at,a,m)){let d=this.active.segments.at(-1);d&&Math.abs(d.end-h.start)<5&&d.offset===h.offset&&Math.floor((d.start-d.offset*6e4)/36e5)===Math.floor((h.start-h.offset*6e4)/36e5)?(d.end=h.end,d.seconds+=h.seconds):this.active.segments.push(h)}}}this.active.endedAt=a,this.anchor={at:a,mono:n,position:e.position,state:e.state}}checkpoint(){this.publish(!1)}dispose(){this.close()}};var s0=nt(Ae(),1),pu=new Map;function pe(t,e){let[a,n]=(0,s0.useState)(()=>pu.has(t)?pu.get(t):typeof e=="function"?e():e);return[a,l=>n(i=>{let o=typeof l=="function"?l(i):l;return pu.set(t,o),o})]}var en=nt(Ae(),1);var de=nt(Ae(),1),Ye=nt(Ot(),1),du=(0,de.createContext)(null);function d0({service:t,children:e}){let[a,n]=(0,de.useState)({}),[l,i]=(0,de.useState)([]),[o,r]=(0,de.useState)(0);(0,de.useEffect)(()=>{if(!l.length)return;let c=!0;return t.artworks(l).then(m=>{c&&n(h=>({...h,...m}))}).catch(()=>{}),()=>{c=!1}},[t,l.join(`
`),o]);let s=c=>i(m=>{let h=[...new Set([...m,...c])].slice(-400);return m.join(`
`)===h.join(`
`)?m:h});return(0,Ye.jsxs)(du.Provider,{value:{images:a,service:t,load:s,version:o,reload:()=>r(c=>c+1)},children:[e,(0,Ye.jsx)("span",{hidden:!0,"data-art-reload":o})]})}function mr(t){let e=(0,de.useContext)(du);return(0,de.useEffect)(()=>{e?.load(t)},[t.join(`
`)]),e?.images||{}}function kn({art:t,className:e=""}){if(!t)return null;if(t.crop){let a=t.crop;return(0,Ye.jsx)("span",{className:`art-crop ${e}`,"aria-hidden":"true",children:(0,Ye.jsx)("span",{className:"art-crop-area",style:{"--crop-ratio":a.w/a.h},children:(0,Ye.jsx)("img",{src:t.url,alt:"",loading:"lazy",draggable:"false",style:{width:`${a.imageW/a.w*100}%`,height:`${a.imageH/a.h*100}%`,left:`${-a.x/a.w*100}%`,top:`${-a.y/a.h*100}%`}})})})}return(0,Ye.jsx)("img",{className:`art-image ${e}`,src:t.url,alt:"",loading:"lazy",draggable:"false"})}function f0({songKey:t,onSaved:e}){let a=(0,de.useContext)(du),[n,l]=(0,de.useState)(!1),[i,o]=(0,de.useState)("");return(0,Ye.jsxs)("div",{className:"art-picker",children:[(0,Ye.jsxs)("label",{children:[n?"\u6B63\u5728\u4FDD\u5B58\u5C01\u9762\u2026":"\u8865\u5145 / \u66F4\u6362\u672C\u5730\u5C01\u9762",(0,Ye.jsx)("input",{type:"file",accept:"image/*",disabled:n,onChange:async r=>{let s=r.target.files?.[0];if(!(!s||!a)){l(!0),o("");try{if(s.size>15*1024*1024)throw new Error("\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC715 MiB");let c=await createImageBitmap(s),m=document.createElement("canvas"),h=Math.min(1,640/Math.max(c.width,c.height));m.width=Math.max(1,Math.round(c.width*h)),m.height=Math.max(1,Math.round(c.height*h)),m.getContext("2d").drawImage(c,0,0,m.width,m.height),c.close(),await a.service.saveArtwork(t,m.toDataURL("image/webp",.86)),a.reload(),e()}catch(c){o(String(c))}finally{l(!1)}}}})]}),i&&(0,Ye.jsx)("span",{role:"status",children:i})]})}var Lt=nt(Ae(),1);var Me=nt(Ae(),1),N=nt(Ot(),1),St=t=>t>=3600?`${Math.floor(t/3600)}\u5C0F\u65F6${Math.floor(t%3600/60)}\u5206`:t>=60?`${Math.floor(t/60)}\u5206${Math.floor(t%60)}\u79D2`:`${Math.floor(t)}\u79D2`,m0=t=>t>=3600?`${+(t/3600).toFixed(1)}h`:`${Math.round(t/60)}m`;function gr(t,e){if(t<=0||e<=0)return 0;let a=t/e;return a<.22?1:a<.48?2:a<.76?3:4}function Pa(t,e){let a=new Date(t.start);return e==="day"?`${String(a.getHours()).padStart(2,"0")}:00\u2014${String((a.getHours()+1)%24).padStart(2,"0")}:00`:e==="week"?`\u5468${"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u65E5"[(a.getDay()+6)%7]} ${String(a.getHours()).padStart(2,"0")}:00`:`${a.getMonth()+1}\u6708${a.getDate()}\u65E5 \u5468${"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u65E5"[(a.getDay()+6)%7]}`}function g0({result:t,range:e,low:a,onSelect:n}){let l=(0,Me.useRef)(null),[i,o]=(0,Me.useState)(-1);(0,Me.useEffect)(()=>{let s=l.current;if(!s)return;let c=s.getContext("2d");if(!c)return;let m=0,h=!document.hidden,d=!0,v=0,w=0,A=(f=0)=>{let g=s.getBoundingClientRect(),b=g.width,T=g.height,E=Math.min(devicePixelRatio||1,a?1:2);if(b<=0||T<=0)return;(s.width!==Math.round(b*E)||s.height!==Math.round(T*E))&&(s.width=Math.round(b*E),s.height=Math.round(T*E)),c.setTransform(E,0,0,E,0,0),c.clearRect(0,0,b,T);let O=getComputedStyle(s),R=O.getPropertyValue("--poster-dot-4").trim()||O.getPropertyValue("--accent").trim()||"#b5a0e7",q=Math.max(1,...t.buckets.map(D=>D.seconds)),Q=t.buckets;v=a?0:f*12e-5;for(let D=0;D<(a?9:20);D++){let L=D/(a?9:20),B=T*.52,I=T*.34;c.beginPath();for(let V=0;V<=b;V+=3){let Xt=Math.min(Q.length-1,Math.floor(V/b*Q.length)),kt=Q[Xt],Et=V/b*Q.length%1,zt=V/b*Q.length-.5,xt=Math.max(0,Math.floor(zt)),Pt=Math.min(Q.length-1,xt+1),_=Math.max(0,zt-xt),U=Math.sqrt(((Q[xt]?.seconds||0)*(1-_)+(Q[Pt]?.seconds||0)*_)/q),Mt=!Q[Xt-1]?.seconds&&Et<.2?Math.sin(Et/.2*Math.PI/2):!Q[Xt+1]?.seconds&&Et>.8?Math.sin((1-Et)/.2*Math.PI/2):1,X=Math.sin(V*.012+v+L*3)*6+Math.cos(V*.022-v*1.5)*3,ut=B+(L-.5)*I*2*U*Mt+X*U;kt?.seconds?c.lineTo(V,ut):c.moveTo(V,ut)}c.strokeStyle=R,c.globalAlpha=.16+.58*Math.sin(L*Math.PI),c.lineWidth=D%4===0?2:.85,!a&&D%5===0?(c.shadowColor=R,c.shadowBlur=10):c.shadowBlur=0,c.stroke()}c.shadowBlur=0,c.globalAlpha=1,!a&&h&&d&&(m=requestAnimationFrame(D=>{D-w>25?(w=D,A(D)):m=requestAnimationFrame(A)}))},S=new ResizeObserver(()=>{cancelAnimationFrame(m),A()});S.observe(s);let u=new IntersectionObserver(([f])=>{d=f.isIntersecting,cancelAnimationFrame(m),h&&d&&A()});u.observe(s);let p=()=>{h=!document.hidden,cancelAnimationFrame(m),h&&d&&A()};return document.addEventListener("visibilitychange",p),A(),()=>{cancelAnimationFrame(m),S.disconnect(),u.disconnect(),document.removeEventListener("visibilitychange",p)}},[t,a]);let r=i>=0?t.buckets[i]:null;return(0,N.jsxs)("div",{className:"river-chart",children:[(0,N.jsxs)("div",{className:"heat-readout",children:[(0,N.jsx)("strong",{children:r?`${r.label} \xB7 ${St(r.seconds)}`:e.period==="day"?"\u6309\u5C0F\u65F6\u58F0\u6CB3\u6C47\u6D41":e.period==="year"?"\u6309\u6708\u58F0\u6CB3\u6C47\u6D41":"\u6309\u65E5\u58F0\u6CB3\u6C47\u6D41"}),(0,N.jsx)("span",{children:r?"\u70B9\u51FB\u56DE\u770B \u2197":"\u79FB\u5165\u67E5\u770B\u65F6\u957F"})]}),(0,N.jsxs)("div",{className:"river-stage",children:[(0,N.jsx)("canvas",{ref:l,"aria-hidden":"true"}),(0,N.jsx)("div",{className:"river-hit-grid",style:{gridTemplateColumns:`repeat(${t.buckets.length},1fr)`},onMouseLeave:()=>o(-1),children:t.buckets.map((s,c)=>(0,N.jsx)("button",{type:"button",className:i===c?"hovered":"",onMouseEnter:()=>o(c),onFocus:()=>o(c),onBlur:()=>o(-1),onClick:()=>n(s),"aria-label":`${s.label}\uFF0C${St(s.seconds)}\uFF0C\u67E5\u770B\u8BB0\u5F55`,children:(0,N.jsx)("span",{className:"river-time",children:t.buckets.length<=12||c%Math.ceil(t.buckets.length/6)===0?s.label:""})},s.key))})]})]})}function h0({result:t,onSelect:e}){let[a,n]=(0,Me.useState)(-1),l=t.buckets,i=Math.max(60,...l.map(d=>d.seconds)),o=520,r=220,s=(d,v)=>[38+v*(o-52)/Math.max(1,l.length-1),r-28-d.seconds/i*(r-46)],c=l.map(s),m=c.map(([d,v],w)=>`${w?"L":"M"}${d},${v}`).join(" "),h=a>=0?l[a]:null;return(0,N.jsxs)("div",{className:"line-chart",onMouseLeave:()=>n(-1),children:[(0,N.jsxs)("div",{className:"heat-readout",children:[(0,N.jsx)("strong",{children:h?`${h.label} \xB7 ${St(h.seconds)}`:"\u542C\u6B4C\u65F6\u957F\u6298\u7EBF\u8D8B\u52BF"}),(0,N.jsx)("span",{children:h?"\u70B9\u51FB\u56DE\u770B \u2197":`\u5CF0\u503C ${m0(i)}`})]}),(0,N.jsxs)("svg",{viewBox:`0 0 ${o} ${r}`,role:"img","aria-label":"\u542C\u6B4C\u65F6\u957F\u6298\u7EBF\u56FE\uFF0C\u6570\u636E\u70B9\u53EF\u901A\u8FC7\u4E0B\u65B9\u6309\u94AE\u67E5\u770B",children:[(0,N.jsx)("defs",{children:(0,N.jsxs)("linearGradient",{id:"archive-fill",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,N.jsx)("stop",{offset:"0%",stopColor:"var(--poster-dot-4, var(--accent))",stopOpacity:".38"}),(0,N.jsx)("stop",{offset:"100%",stopColor:"var(--poster-dot-4, var(--accent))",stopOpacity:"0"})]})}),[0,.5,1].map(d=>(0,N.jsxs)("g",{children:[(0,N.jsx)("line",{x1:"38",x2:o-10,y1:r-28-d*(r-46),y2:r-28-d*(r-46),stroke:"currentColor",opacity:".12"}),(0,N.jsx)("text",{x:"0",y:r-24-d*(r-46),fill:"currentColor",opacity:".55",fontSize:"10",children:m0(i*d)})]},d)),(0,N.jsx)("path",{className:"line-area",d:`${m} L${c.at(-1)?.[0]??38},${r-28} L38,${r-28}Z`,fill:"url(#archive-fill)"}),(0,N.jsx)("path",{className:"line-stroke",d:m,fill:"none",stroke:"var(--poster-dot-4, var(--accent))",strokeWidth:"2.3",strokeLinejoin:"round"}),c.map(([d,v],w)=>(0,N.jsxs)("g",{children:[(0,N.jsx)("circle",{cx:d,cy:v,r:a===w?4.5:2.2,fill:"var(--poster-dot-4, var(--accent))"}),(0,N.jsx)("rect",{x:d-10,y:"6",width:"20",height:r-30,fill:"transparent",style:{cursor:"pointer"},onMouseEnter:()=>n(w),onClick:()=>e(l[w])}),(l.length<=12||w%Math.ceil(l.length/6)===0)&&(0,N.jsx)("text",{x:d,y:r-8,textAnchor:"middle",fill:"currentColor",fontSize:"10",opacity:".55",children:l[w].label})]},w))]}),(0,N.jsx)("div",{className:"sr-only",children:l.map(d=>(0,N.jsxs)("button",{onClick:()=>e(d),children:[d.label,"\uFF0C",St(d.seconds)]},d.key))})]})}function Zv(t){let e=[],a=[];for(let l of t)new Date(l.start).getMonth()<6?e.push(l):a.push(l);let n=(l,i,o)=>{let r=o.length?(new Date(o[0].start).getDay()+6)%7:0,s=Math.max(1,Math.ceil((o.length+r)/7)),c=[],m=-1;return o.forEach((h,d)=>{let v=new Date(h.start).getMonth();v!==m&&(m=v,c.push({col:Math.floor((d+r)/7),label:`${v+1}\u6708`}))}),{id:l,label:i,offset:r,buckets:o,cols:s,months:c}};return[n("h1","\u4E0A\u534A\u5E74 \xB7 1\u20146\u6708",e),n("h2","\u4E0B\u534A\u5E74 \xB7 7\u201412\u6708",a)]}function v0({result:t,range:e,onSelect:a}){let n=t.heat,[l,i]=(0,Me.useState)(null),{max:o,peak:r,activeDays:s}=(0,Me.useMemo)(()=>{let f=0,g=null,b=0;for(let T of n)T.seconds>0&&b++,T.seconds>f&&(f=T.seconds,g=T);return{max:Math.max(1,f),peak:g,activeDays:b}},[n]),c=e.period==="year",m=e.period==="week",h=e.period==="month",d=e.period==="day",v=h?(new Date(e.start).getDay()+6)%7:0,w=(0,Me.useMemo)(()=>c?Zv(n):[],[c,n]),A=Date.now(),S=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u65E5"],u=l?`${Pa(l,e.period)} \xB7 ${l.seconds>0?St(l.seconds):"\u6682\u65E0\u8BB0\u5F55"}${l.plays>0?` \xB7 ${l.plays}\u6B21`:""}`:r&&r.seconds>0?`\u5CF0\u503C ${Pa(r,e.period)} \xB7 ${St(r.seconds)}`:c?`${new Date(e.start).getFullYear()} \u5168\u5E74\u70B9\u9635`:m?"\u672C\u5468 7\xD724 \u8282\u5F8B\u70B9\u9635":h?"\u672C\u6708\u6BCF\u65E5\u542C\u6B4C\u70B9\u9635":"\u4ECA\u65E5 24 \u5C0F\u65F6\u58F0\u6CE2\u70B9\u9635",p=l?"\u70B9\u51FB\u56DE\u770B \u2197":s>0?`${s} ${d||m?"\u6D3B\u8DC3\u65F6\u6BB5":"\u5929\u6709\u97F3\u4E50"}`:"\u7B49\u5F85\u58F0\u97F3\u843D\u4E0B";return(0,N.jsxs)("div",{className:`heat-chart dot-matrix ${c?"annual":m?"weekly":e.period}`,onMouseLeave:()=>i(null),children:[(0,N.jsxs)("div",{className:"heat-readout",children:[(0,N.jsx)("strong",{children:u}),(0,N.jsx)("span",{children:p})]}),c?(0,N.jsx)("div",{className:"annual-halves",children:w.map(f=>(0,N.jsxs)("div",{className:"annual-half",children:[(0,N.jsx)("div",{className:"annual-half-months",style:{gridTemplateColumns:`repeat(${f.cols}, minmax(0, 1fr))`},"aria-hidden":"true",children:f.months.map(g=>(0,N.jsx)("span",{style:{gridColumnStart:g.col+1},children:g.label},g.label))}),(0,N.jsxs)("div",{className:"heat-cells annual-half-grid",style:{gridTemplateRows:"repeat(7, 1fr)",gridTemplateColumns:`repeat(${f.cols}, minmax(0, 1fr))`,gridAutoFlow:"column"},children:[Array.from({length:f.offset},(g,b)=>(0,N.jsx)("span",{className:"heat-pad"},`pad${b}`)),f.buckets.map(g=>{let b=gr(g.seconds,o),T=A>=g.start&&A<g.end;return(0,N.jsx)("button",{type:"button",className:`heat-cell is-dot ${T?"is-now":""}`,"data-level":b,style:{"--strength":g.seconds>0?.18+.82*(g.seconds/o):0},onMouseEnter:()=>i(g),onFocus:()=>i(g),title:`${Pa(g,"year")} \xB7 ${St(g.seconds)}`,"aria-label":`${Pa(g,"year")}\uFF0C${St(g.seconds)}\uFF0C\u67E5\u770B\u8BB0\u5F55`,onClick:()=>a(g)},g.key)})]})]},f.id))}):m?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)("div",{className:"heat-week-axis","aria-hidden":"true",children:[(0,N.jsx)("span",{}),(0,N.jsx)("span",{children:"00"}),(0,N.jsx)("span",{children:"06"}),(0,N.jsx)("span",{children:"12"}),(0,N.jsx)("span",{children:"18"}),(0,N.jsx)("span",{children:"23"})]}),(0,N.jsx)("div",{className:"heat-weekly-matrix",children:S.map((f,g)=>(0,N.jsxs)("div",{className:"heat-week-row",children:[(0,N.jsx)("span",{className:"heat-week-label",children:f}),(0,N.jsx)("div",{className:"heat-week-hours",children:n.slice(g*24,g*24+24).map(b=>{let T=gr(b.seconds,o);return(0,N.jsx)("button",{type:"button",className:"heat-cell is-dot","data-level":T,style:{"--strength":b.seconds>0?.18+.82*(b.seconds/o):0},onMouseEnter:()=>i(b),onFocus:()=>i(b),title:`${Pa(b,"week")} \xB7 ${St(b.seconds)}`,"aria-label":`${Pa(b,"week")}\uFF0C${St(b.seconds)}\uFF0C\u67E5\u770B\u8BB0\u5F55`,onClick:()=>a(b)},b.key)})})]},f))})]}):(0,N.jsxs)(N.Fragment,{children:[h&&(0,N.jsx)("div",{className:"heat-weekdays","aria-hidden":"true",children:S.map(f=>(0,N.jsx)("span",{children:f},f))}),(0,N.jsxs)("div",{className:"heat-cells",style:h?{gridTemplateColumns:"repeat(7, 1fr)"}:{gridTemplateColumns:"repeat(6, 1fr)"},children:[Array.from({length:v},(f,g)=>(0,N.jsx)("span",{className:"heat-pad"},`pad${g}`)),n.map(f=>{let g=gr(f.seconds,o),b=A>=f.start&&A<f.end;return(0,N.jsx)("button",{type:"button",className:`heat-cell ${h?"is-day-dot":"is-hour-dot"} ${b?"is-now":""}`,"data-level":g,style:{"--strength":f.seconds>0?.18+.82*(f.seconds/o):0},onMouseEnter:()=>i(f),onFocus:()=>i(f),title:`${Pa(f,e.period)} \xB7 ${St(f.seconds)}`,"aria-label":`${Pa(f,e.period)}\uFF0C${St(f.seconds)}\uFF0C\u67E5\u770B\u8BB0\u5F55`,onClick:()=>a(f),children:(0,N.jsx)("span",{children:h?String(new Date(f.start).getDate()).padStart(2,"0"):`${String(new Date(f.start).getHours()).padStart(2,"0")}`})},f.key)})]})]}),(0,N.jsxs)("div",{className:"heat-footer",children:[(0,N.jsx)("span",{children:c?`${new Date(e.start).getFullYear()} \u5168\u5E74 365 \u65E5\u4E00\u89C8 \xB7 \u70B9\u9009\u4EFB\u610F\u70B9\u56DE\u770B`:m?"\u5468\u4E00\u81F3\u5468\u65E5 \xB7 00\u201423 \u65F6":h?"\u70B9\u9009\u4EFB\u610F\u65E5\u671F\u56DE\u770B\u8F68\u8FF9":"24 \u5C0F\u65F6\u5206\u5E03 \xB7 \u70B9\u51FB\u56DE\u770B"}),(0,N.jsxs)("span",{className:"heat-legend",children:["\u9759 ",(0,N.jsx)("i",{"data-level":"0"}),(0,N.jsx)("i",{"data-level":"1"}),(0,N.jsx)("i",{"data-level":"2"}),(0,N.jsx)("i",{"data-level":"3"}),(0,N.jsx)("i",{"data-level":"4"})," \u6D53"]})]})]})}function hr({values:t,onSelect:e}){let a=Math.max(1,...t),n=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u65E5"],[l,i]=(0,Me.useState)(null),o=(0,Me.useMemo)(()=>{let r={day:0,hour:0,seconds:0};return t.forEach((s,c)=>{s>r.seconds&&(r={day:Math.floor(c/24),hour:c%24,seconds:s})}),r},[t]);return(0,N.jsxs)("div",{className:"habits dot-matrix",onMouseLeave:()=>i(null),children:[(0,N.jsxs)("div",{className:"heat-readout",children:[(0,N.jsx)("strong",{children:l?`\u5468${n[l.day]} ${String(l.hour).padStart(2,"0")}:00 \xB7 ${l.seconds>0?St(l.seconds):"\u6682\u65E0\u8BB0\u5F55"}`:o.seconds>0?`\u6700\u5E38\u54CD\u8D77\uFF1A\u5468${n[o.day]} ${String(o.hour).padStart(2,"0")}:00 \xB7 ${St(o.seconds)}`:"7\xD724 \u6536\u542C\u8282\u5F8B\u70B9\u9635"}),(0,N.jsx)("span",{children:l?"\u70B9\u51FB\u7B5B\u9009 \u2197":"\u5468\u4E00\u81F3\u5468\u65E5"})]}),(0,N.jsxs)("div",{className:"habit-axis",children:[(0,N.jsx)("span",{}),Array.from({length:8},(r,s)=>(0,N.jsxs)("span",{children:[s*3,"h"]},s))]}),n.map((r,s)=>(0,N.jsxs)("div",{className:"habit-row",children:[(0,N.jsx)("span",{children:r}),Array.from({length:24},(c,m)=>{let h=t[s*24+m],d=gr(h,a);return(0,N.jsx)("button",{type:"button",className:"is-dot","data-level":d,style:{"--strength":h>0?.18+.82*(h/a):0},onMouseEnter:()=>i({day:s,hour:m,seconds:h}),onFocus:()=>i({day:s,hour:m,seconds:h}),title:`\u5468${r} ${m}\u65F6 \xB7 ${St(h)}`,"aria-label":`\u5468${r} ${m}\u65F6\uFF0C${St(h)}\uFF0C\u67E5\u770B\u8BB0\u5F55`,onClick:()=>e(s,m)},m)})]},r)),(0,N.jsxs)("div",{className:"heat-footer",children:[(0,N.jsx)("span",{children:"\u661F\u671F \xD7 \u5C0F\u65F6\u6536\u542C\u4E60\u60EF\u6C47\u603B"}),(0,N.jsxs)("span",{className:"heat-legend",children:["\u9759 ",(0,N.jsx)("i",{"data-level":"0"}),(0,N.jsx)("i",{"data-level":"1"}),(0,N.jsx)("i",{"data-level":"2"}),(0,N.jsx)("i",{"data-level":"3"}),(0,N.jsx)("i",{"data-level":"4"})," \u6D53"]})]})]})}var F=nt(Ot(),1);function b0({row:t,index:e,onClick:a,onEnqueue:n,onPlay:l,onInspect:i,expanded:o=!1,kind:r="songs"}){let s=mr(t.songKeys.slice(0,4)),c=t.songKeys.map(h=>s[h]).filter(Boolean),m=String(e+1).padStart(2,"0");return(0,F.jsxs)("article",{"data-row-key":t.key,className:`cover-window cover-window-${e} ${c.length?"with-art":"missing-art"} ${o?"is-expanded":""}`,"aria-label":`\u7B2C${e+1}\u540D ${t.name}`,children:[(0,F.jsxs)("button",{type:"button",className:"window-primary",onClick:a,"aria-label":`${t.name} ${t.plays}\u6B21 ${St(t.seconds)}\uFF0C${o?"\u6536\u8D77\u805A\u7126":"\u805A\u7126\u67E5\u770B"}`,children:[(0,F.jsx)("span",{className:`window-art ${r!=="songs"&&c.length>1?"collage":""}`,children:c.length?(r!=="songs"?c.slice(0,4):c.slice(0,1)).map((h,d)=>(0,F.jsx)(kn,{art:h},d)):(0,F.jsxs)("span",{className:"no-cover",children:[(0,F.jsx)("b",{children:t.name.slice(0,1)}),(0,F.jsx)("small",{children:"\u6682\u65E0\u5C01\u9762"})]})}),(0,F.jsx)("span",{className:"window-tint","aria-hidden":"true"}),(0,F.jsx)("span",{className:"window-shade","aria-hidden":"true"}),(0,F.jsx)("span",{className:"window-rank",children:o?`${m} \xB7 ${t.plays}\u6B21\u64AD\u653E`:m}),(0,F.jsxs)("span",{className:"window-copy",children:[(0,F.jsx)("strong",{children:t.name}),(0,F.jsx)("span",{children:t.subtitle||`${t.songKeys.length}\u9996\u6B4C\u66F2`}),(0,F.jsxs)("span",{className:"window-facts",children:[(0,F.jsxs)("b",{children:[t.plays,"\u6B21"]}),(0,F.jsx)("i",{}),(0,F.jsx)("b",{children:St(t.seconds)}),o&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("i",{}),(0,F.jsxs)("span",{children:["\u672C\u671F ",Math.round(t.share*100),"%"]})]})]})]})]}),(0,F.jsxs)("span",{className:"window-actions",children:[l&&(0,F.jsxs)("button",{type:"button",className:"is-primary-action",onClick:l,"aria-label":`\u7ACB\u5373\u64AD\u653E ${t.name}`,title:"\u7ACB\u5373\u64AD\u653E",children:[(0,F.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,F.jsx)("path",{d:"M4 2.5 13 8l-9 5.5Z",fill:"currentColor"})}),(0,F.jsx)("span",{children:"\u64AD\u653E"})]}),n&&(0,F.jsxs)("button",{type:"button",onClick:n,"aria-label":`\u52A0\u5165\u961F\u5217 ${t.name}`,title:"\u52A0\u5165\u961F\u5217",children:[(0,F.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,F.jsx)("path",{d:"M8 2.5v11M2.5 8h11",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round"})}),(0,F.jsx)("span",{children:"\u961F\u5217"})]}),(0,F.jsxs)("button",{type:"button",onClick:i||a,"aria-label":`\u67E5\u770B\u8F68\u8FF9 ${t.name}`,title:"\u56DE\u770B\u8F68\u8FF9",children:[(0,F.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,F.jsx)("path",{d:"M4.5 11.5 11.5 4.5M6 4.5h5.5V10",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,F.jsx)("span",{children:"\u8F68\u8FF9"})]})]})]})}var Te=nt(Ae(),1),Qe=nt(Ot(),1);function vr({label:t,value:e,options:a,onChange:n}){let l=(0,Te.useId)(),i=(0,Te.useRef)(null),o=(0,Te.useRef)(null),[r,s]=(0,Te.useState)(!1),[c,m]=(0,Te.useState)(0),[h,d]=(0,Te.useState)(!1),v=Math.max(0,a.findIndex(S=>S.value===e)),w=()=>s(!1),A=S=>{n(a[S].value),w(),o.current?.focus()};return(0,Te.useLayoutEffect)(()=>{if(!r)return;let S=()=>{let u=o.current?.getBoundingClientRect();u&&d(u.bottom+a.length*35+12>innerHeight&&u.top>a.length*35+12)};return S(),window.addEventListener("resize",S),()=>window.removeEventListener("resize",S)},[r,a.length]),(0,Te.useEffect)(()=>{if(!r)return;let S=i.current?.getRootNode(),u=p=>{i.current&&!p.composedPath().includes(i.current)&&w()};return S?.addEventListener("pointerdown",u),()=>S?.removeEventListener("pointerdown",u)},[r]),(0,Qe.jsxs)("div",{ref:i,className:"archive-select","data-open":r||void 0,"data-side":h?"top":"bottom",onBlur:S=>{S.currentTarget.contains(S.relatedTarget)||w()},children:[(0,Qe.jsxs)("button",{ref:o,type:"button",role:"combobox","aria-label":t,"aria-expanded":r,"aria-haspopup":"listbox","aria-controls":r?l:void 0,"aria-activedescendant":r?`${l}-${c}`:void 0,onClick:()=>{m(v),s(S=>!S)},onKeyDown:S=>{if(S.key==="Escape"&&r){S.preventDefault(),S.stopPropagation(),w();return}if(S.key==="Tab"){w();return}if(["ArrowDown","ArrowUp","Home","End"].includes(S.key)){S.preventDefault(),s(!0),m(u=>S.key==="Home"?0:S.key==="End"?a.length-1:r?(u+(S.key==="ArrowDown"?1:-1)+a.length)%a.length:v);return}(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),r?A(c):(m(v),s(!0)))},children:[(0,Qe.jsx)("span",{children:a[v].label}),(0,Qe.jsx)("svg",{viewBox:"0 0 16 16",width:"13",height:"13","aria-hidden":"true",children:(0,Qe.jsx)("path",{d:"m4 6 4 4 4-4",fill:"none",stroke:"currentColor",strokeWidth:"1.4"})})]}),r&&(0,Qe.jsx)("div",{id:l,className:"archive-select-menu",role:"listbox","aria-label":t,children:a.map((S,u)=>(0,Qe.jsxs)("div",{id:`${l}-${u}`,role:"option","aria-selected":e===S.value,"data-active":c===u||void 0,onPointerDown:p=>p.preventDefault(),onPointerMove:()=>m(u),onClick:()=>A(u),children:[(0,Qe.jsx)("span",{children:S.label}),(0,Qe.jsx)("span",{"aria-hidden":"true",children:e===S.value?"\u2713":""})]},S.value))})]})}var tt=nt(Ae(),1);var x0=`/* Tilted vertical dense bento wall + embedded vertical info seam (Folia Bravais visual language) */

.archive-canvas {
  position: relative;
  height: 100%;
  min-height: 0;
  overflow: clip;
  touch-action: none;
  cursor: grab;
  isolation: isolate;
  outline: none;
  background:
    radial-gradient(circle at 14% 12%, color-mix(in srgb, var(--accent) 16%, transparent), transparent 32%),
    radial-gradient(circle at 86% 84%, color-mix(in srgb, var(--muted) 18%, transparent), transparent 34%),
    var(--bg);
}

.archive-canvas:active { cursor: grabbing; }

.canvas-tilt-plane {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.canvas-world {
  position: absolute;
  inset: 0;
  transform-origin: 0 0;
}

/* Subtle architectural edge vignette & film grain */
.canvas-vignette {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  background: radial-gradient(ellipse at center, rgb(0 0 0 / 0%) 72%, rgb(0 0 0 / 48%) 100%);
}
.daylight .canvas-vignette {
  background: radial-gradient(ellipse at center, rgb(0 0 0 / 0%) 76%, rgb(0 0 0 / 13%) 100%);
}

.canvas-grain {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  opacity: 0.09;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
  mix-blend-mode: soft-light;
}
.daylight .canvas-grain { opacity: 0.05; }
.canvas-reduced .canvas-grain { display: none; }

/* ---------- Bento Cover Tiles ---------- */

.canvas-cell {
  position: absolute;
  transition: left 0.65s var(--reflow-curve), top 0.65s var(--reflow-curve), width 0.65s var(--reflow-curve), height 0.65s var(--reflow-curve);
  contain: layout style;
}

.canvas-cell.is-empty-frame {
  pointer-events: none;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 7%, transparent);
  background: color-mix(in srgb, var(--ink) 1.5%, transparent);
}

.canvas-cell:hover { z-index: 4 !important; }
.canvas-cell.is-focused { z-index: 20 !important; }

.canvas-cell > .cover-window {
  position: absolute !important;
  inset: 0 !important;
  width: 100%;
  height: 100%;
  margin: 0;
  border: 0 !important;
  border-radius: 0;
  background: color-mix(in srgb, var(--bg) 88%, var(--ink));
  box-shadow: 0 0 0 1px transparent, 0 0 0 3px transparent, 0 12px 32px transparent;
  transition: transform 280ms ease-out, box-shadow 360ms ease, filter 320ms ease;
  transform-origin: 50% 50%;
  overflow: hidden;
}

.canvas-cell:hover > .cover-window {
  transform: scale(var(--tile-pop-x, 1.03), var(--tile-pop-y, 1.03));
  filter: saturate(1.07) brightness(1.05);
  box-shadow: 0 14px 36px rgb(0 0 0 / 42%);
}

.canvas-cell.is-focused > .cover-window {
  transform: none !important;
  filter: none !important;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / 64%),
    0 0 0 3px var(--ink),
    0 0 0 4px rgb(0 0 0 / 34%),
    0 34px 90px rgb(0 0 0 / 68%);
}

.daylight .canvas-cell.is-focused > .cover-window {
  box-shadow:
    0 0 0 1px rgb(255 255 255 / 78%),
    0 0 0 3px var(--ink),
    0 0 0 4px rgb(255 255 255 / 45%),
    0 32px 84px rgb(0 0 0 / 26%);
}

.canvas-cell .window-primary {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  text-align: left;
  isolation: isolate;
  overflow: hidden;
}

.canvas-cell .window-art {
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.canvas-cell:hover .window-art {
  transform: scale(1.035);
}
.canvas-cell.is-focused .window-art {
  transform: scale(1.02);
}

/* Subtle editorial tint over idle tiles that clears immediately on hover/focus */
.canvas-cell .window-tint {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--bg) 78%, var(--accent)),
    color-mix(in srgb, var(--bg) 84%, var(--muted))
  );
  opacity: 0.24;
  transition: opacity 240ms ease;
}
.daylight .canvas-cell .window-tint { opacity: 0.14; }
.canvas-cell:hover .window-tint,
.canvas-cell.is-focused .window-tint { opacity: 0; }

/* Clean rank number badge (no backdrop blur per card for GPU smoothness) */
.canvas-cell .window-rank {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 7px;
  border: 0 !important;
  border-radius: 0;
  background: rgb(0 0 0 / 58%);
  backdrop-filter: none !important;
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.1em;
}
.daylight .canvas-cell .window-rank {
  background: rgb(255 255 255 / 78%);
  color: var(--ink);
}
.canvas-cell[data-rank="1"] .window-rank {
  color: var(--accent);
  background: rgb(0 0 0 / 76%);
}
.daylight .canvas-cell[data-rank="1"] .window-rank {
  background: rgb(255 255 255 / 92%);
}

/* Crisp Bravais poster scrim & typography */
.canvas-cell .window-shade {
  background: linear-gradient(180deg, rgb(0 0 0 / 4%) 32%, rgb(0 0 0 / 26%) 58%, rgb(0 0 0 / 88%) 100%) !important;
}
.daylight .canvas-cell .window-shade {
  background: linear-gradient(180deg, rgb(255 255 255 / 2%) 34%, rgb(255 255 255 / 28%) 58%, rgb(255 255 255 / 92%) 100%) !important;
}
.canvas-cell.is-focused .window-shade {
  background:
    linear-gradient(0deg, rgb(0 0 0 / 88%) 0%, rgb(0 0 0 / 62%) 22%, rgb(0 0 0 / 18%) 48%, rgb(0 0 0 / 0%) 68%),
    linear-gradient(90deg, rgb(0 0 0 / 45%), rgb(0 0 0 / 8%) 60%) !important;
}
.daylight .canvas-cell.is-focused .window-shade {
  background:
    linear-gradient(0deg, rgb(255 255 255 / 94%) 0%, rgb(255 255 255 / 72%) 24%, rgb(255 255 255 / 18%) 52%, rgb(255 255 255 / 0%) 72%) !important;
}

.canvas-cell .window-inner-border { display: none; }

.canvas-cell .window-copy {
  left: 14px;
  right: 14px;
  bottom: 14px;
  gap: 3px;
}

.canvas-cell .window-copy > strong {
  font-size: 18px;
  line-height: 1.08;
  font-weight: 800;
  letter-spacing: -0.04em;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

.canvas-cell.is-hero .window-copy {
  left: 20px;
  right: 20px;
  bottom: 18px;
}
.canvas-cell.is-hero .window-copy > strong {
  font-size: clamp(24px, 2.2vw, 34px);
}

.canvas-cell.is-compact .window-rank {
  top: 8px;
  left: 8px;
  padding: 3px 6px;
  font-size: 9px;
}
.canvas-cell.is-compact .window-copy {
  left: 10px;
  right: 10px;
  bottom: 10px;
  gap: 2px;
}
.canvas-cell.is-compact .window-copy > strong {
  font-size: 14px;
  line-height: 1.12;
  -webkit-line-clamp: 2;
}
.canvas-cell.is-compact .window-copy > span:not(.window-facts) {
  font-size: 10px;
}
.canvas-cell.is-compact .window-facts {
  font-size: 9px;
}

.canvas-cell .window-copy > span:not(.window-facts) {
  font-size: 11px;
  opacity: 0.78;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.canvas-cell .window-facts {
  font-size: 10px;
  opacity: 0.66;
  gap: 6px;
}
.canvas-cell .window-facts em { display: none; }

/* Hide noisy per-tile corner buttons at rest; reveal borderless Bravais chrome actions ONLY when focused */
.canvas-cell .window-actions {
  display: none;
}

.canvas-cell.is-focused .window-copy {
  left: 24px;
  right: 24px;
  bottom: 78px;
  gap: 5px;
}
.canvas-cell.is-focused .window-copy > strong {
  font-size: clamp(24px, 3vw, 40px);
  line-height: 1.02;
  -webkit-line-clamp: 3;
}
.canvas-cell.is-focused .window-copy > span:not(.window-facts) {
  font-size: 13px;
  opacity: 0.88;
}
.canvas-cell.is-focused .window-facts {
  font-size: 11px;
  opacity: 0.82;
  margin-top: 2px;
}

.canvas-cell.is-focused .window-actions {
  display: flex;
  position: absolute;
  top: auto !important;
  right: auto !important;
  left: 22px;
  bottom: 20px;
  gap: 8px;
  z-index: 6;
  animation: bravais-focus-actions-in 240ms cubic-bezier(0.42, 0, 0.58, 1) 90ms backwards;
}

.canvas-cell.is-focused .window-actions button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 38px;
  min-width: 38px;
  padding: 0 13px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  backdrop-filter: none;
  color: var(--cover-ink);
  font-size: 12px;
  font-weight: 700;
  opacity: 0.88;
  transition: background 160ms ease, border-color 160ms ease, opacity 160ms ease;
}
.canvas-cell.is-focused .window-actions button.is-primary-action {
  opacity: 1;
  background: color-mix(in srgb, currentColor 16%, transparent);
}
.canvas-cell.is-focused .window-actions button:hover {
  opacity: 1;
  background: color-mix(in srgb, currentColor 22%, transparent);
  border-color: color-mix(in srgb, currentColor 32%, transparent);
  color: var(--cover-ink);
}

@keyframes bravais-focus-actions-in {
  from { opacity: 0; transform: translateY(10px); }
}

/* ---------- Embedded Vertical Tilted Info Seam ---------- */

.canvas-seam {
  position: absolute;
  top: -42vh;
  bottom: -42vh;
  left: 0;
  z-index: 8;
  cursor: default;
  pointer-events: auto;
  color: var(--ink);
  /* Match upper halftone paper and lower deep charcoal block seamlessly into the -4deg tilt bleed */
  background-color: var(--poster-block, #24262e);
  background-image:
    radial-gradient(color-mix(in srgb, var(--poster-ink, #17171c) 16%, transparent) 1px, transparent 1.35px),
    linear-gradient(180deg, var(--poster-paper, #ebe6dc) 0 49%, transparent 49% 100%);
  background-size: 9px 9px, 100% 100%;
  box-shadow: 0 28px 76px rgb(0 0 0 / 54%);
  transition: width 320ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 180ms ease;
  overflow: hidden;
  user-select: none;
}

.canvas-seam.is-spine {
  background: color-mix(in srgb, var(--bg) 90%, var(--ink) 5%);
}

.daylight .canvas-seam {
  box-shadow: 0 24px 64px rgb(42 35 27 / 20%);
}

.ribbon-closed .canvas-seam {
  opacity: 0;
  pointer-events: none;
}

.canvas-seam-inner {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(42vh + var(--seam-tilt-inset, 0px));
  bottom: calc(42vh + var(--seam-tilt-inset, 0px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

@media (max-height: 780px) {
  .canvas-seam-inner {
    top: calc(42vh + var(--seam-tilt-inset, 0px));
    bottom: calc(42vh + var(--seam-tilt-inset, 0px));
  }
}

/* Collapsed Vertical Spine (\u4E66\u810A) */
.canvas-seam.is-spine .canvas-seam-inner {
  overflow: hidden;
}

.seam-spine-trigger {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 20px 6px;
  color: var(--ink);
  transition: background 180ms ease;
}
.seam-spine-trigger:hover {
  background: color-mix(in srgb, var(--ink) 7%, transparent);
}
.seam-spine-arrow {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: color-mix(in srgb, var(--ink) 9%, transparent);
  font-size: 16px;
  line-height: 1;
}
.seam-spine-title {
  writing-mode: vertical-rl;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.18em;
}
.seam-spine-sub {
  writing-mode: vertical-rl;
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 0.1em;
}

/* Off-screen horizontal return tab */
.edge-return-tab {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 12;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 10px;
  background: color-mix(in srgb, var(--bg) 88%, var(--ink) 5%);
  color: var(--ink);
  box-shadow: 0 14px 40px rgb(0 0 0 / 45%);
  transition: background 160ms ease, transform 180ms ease;
}
.edge-return-tab.is-left { left: 0; border-radius: 0 12px 12px 0; }
.edge-return-tab.is-right { right: 0; border-radius: 12px 0 0 12px; }
.edge-return-tab b {
  writing-mode: vertical-rl;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
}
.edge-return-tab:hover {
  background: color-mix(in srgb, var(--bg) 80%, var(--accent) 16%);
}

/* Narrow-viewport upright layout (<780px) */
.canvas-seam.is-narrow-sheet {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 10;
  background: color-mix(in srgb, var(--bg) 92%, transparent);
  backdrop-filter: blur(18px);
}
.canvas-seam.is-narrow-sheet .canvas-seam-inner {
  top: 10px;
  bottom: 76px;
}
.canvas-seam.is-narrow-sheet.is-sheet-collapsed {
  bottom: auto;
  height: auto;
  background: transparent;
  backdrop-filter: none;
  box-shadow: none;
  padding: 12px;
}
.narrow-expand-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--bg) 90%, var(--ink) 6%);
  box-shadow: 0 10px 28px rgb(0 0 0 / 42%);
  font-size: 12px;
  font-weight: 700;
}
.narrow-expand-pill small {
  color: var(--muted);
  font-weight: 500;
}

.canvas-toast {
  bottom: auto !important;
  top: 18px !important;
  z-index: 25 !important;
}

.archive-root:has(> .archive-canvas) { overflow: hidden; }
.archive-root > .archive-canvas { height: 100%; }

/* Low-motion / reduced-motion: disable heavy springs & blur */
.canvas-reduced .canvas-cell {
  transition-duration: 0.16s;
  transition-timing-function: ease-out;
}
.canvas-reduced .canvas-cell:hover > .cover-window {
  transform: none;
}
.canvas-reduced .canvas-cell.is-focused .window-actions {
  animation: none !important;
}
.canvas-reduced .canvas-seam {
  transition: opacity 0.16s ease;
}
`;var Jv=[[{x:0,y:0,cols:3,rows:2},{x:3,y:0,cols:6,rows:4},{x:9,y:0,cols:3,rows:2},{x:0,y:2,cols:3,rows:2},{x:9,y:2,cols:3,rows:4},{x:0,y:4,cols:4,rows:4},{x:4,y:4,cols:2,rows:2},{x:6,y:4,cols:3,rows:2},{x:4,y:6,cols:2,rows:2},{x:6,y:6,cols:2,rows:2},{x:8,y:6,cols:2,rows:2},{x:10,y:6,cols:2,rows:2}],[{x:0,y:0,cols:2,rows:3},{x:2,y:0,cols:2,rows:3},{x:4,y:0,cols:2,rows:3},{x:6,y:0,cols:6,rows:4},{x:0,y:3,cols:6,rows:2},{x:6,y:4,cols:2,rows:4},{x:8,y:4,cols:2,rows:4},{x:10,y:4,cols:2,rows:2},{x:0,y:5,cols:2,rows:3},{x:2,y:5,cols:2,rows:3},{x:4,y:5,cols:2,rows:3},{x:10,y:6,cols:2,rows:2}],[{x:0,y:0,cols:6,rows:4},{x:6,y:0,cols:6,rows:3},{x:6,y:3,cols:4,rows:3},{x:10,y:3,cols:2,rows:2},{x:0,y:4,cols:4,rows:2},{x:4,y:4,cols:2,rows:2},{x:10,y:5,cols:2,rows:3},{x:0,y:6,cols:2,rows:2},{x:2,y:6,cols:2,rows:2},{x:4,y:6,cols:2,rows:2},{x:6,y:6,cols:2,rows:2},{x:8,y:6,cols:2,rows:2}],[{x:0,y:0,cols:2,rows:2},{x:2,y:0,cols:2,rows:2},{x:4,y:0,cols:4,rows:3},{x:8,y:0,cols:2,rows:4},{x:10,y:0,cols:2,rows:4},{x:0,y:2,cols:2,rows:3},{x:2,y:2,cols:2,rows:2},{x:4,y:3,cols:4,rows:3},{x:2,y:4,cols:2,rows:2},{x:8,y:4,cols:4,rows:4},{x:0,y:5,cols:2,rows:3},{x:2,y:6,cols:6,rows:2}]],$v=[[[[0,0,6,6],[8,0,2,2],[10,0,2,2],[6,0,2,2],[8,2,4,2],[0,6,4,2],[6,2,2,2],[6,4,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,4,2,4]],[[0,0,3,2],[3,0,6,6],[9,0,3,2],[0,2,3,2],[9,2,3,2],[0,6,4,2],[0,4,3,2],[9,4,3,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[6,0,6,6],[0,2,2,2],[4,0,2,2],[0,4,4,4],[4,4,2,2],[2,2,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],[[6,0,2,2],[8,0,2,2],[10,0,2,2],[0,0,6,6],[8,2,4,2],[0,6,4,2],[6,2,2,2],[6,4,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,4,2,4]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[0,2,2,2],[6,0,6,6],[0,4,4,4],[4,4,2,2],[2,2,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],[[0,0,2,2],[6,0,2,2],[10,0,2,2],[2,0,2,2],[9,2,3,4],[0,2,6,6],[4,0,2,2],[6,2,3,4],[8,0,2,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],[[0,0,2,2],[8,0,2,2],[10,0,2,2],[0,2,2,2],[10,2,2,4],[0,4,2,4],[2,0,6,6],[8,2,2,4],[2,6,4,2],[6,6,2,2],[8,6,2,2],[10,6,2,2]],[[0,0,2,2],[4,0,2,2],[9,0,3,2],[0,2,4,2],[10,2,2,4],[0,4,2,4],[2,0,2,2],[4,2,6,6],[2,6,2,2],[2,4,2,2],[6,0,3,2],[10,6,2,2]],[[0,0,2,2],[4,0,2,2],[9,0,3,2],[0,2,2,2],[10,2,2,4],[0,4,2,4],[2,0,2,2],[6,0,3,2],[2,2,6,6],[8,2,2,4],[8,6,2,2],[10,6,2,2]],[[0,0,2,2],[6,0,3,2],[9,0,3,2],[0,2,2,2],[10,2,2,4],[0,4,2,4],[4,0,2,2],[8,2,2,4],[2,0,2,2],[2,2,6,6],[8,6,2,2],[10,6,2,2]],[[0,0,2,2],[4,0,2,2],[9,0,3,2],[0,2,4,2],[10,2,2,4],[0,4,2,4],[2,0,2,2],[6,0,3,2],[2,6,2,2],[2,4,2,2],[4,2,6,6],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[0,2,2,2],[10,6,2,2],[0,4,4,4],[4,4,2,2],[2,2,4,2],[4,6,2,2],[6,6,2,2],[8,6,2,2],[6,0,6,6]]],[[[0,0,6,6],[6,0,2,2],[8,0,2,2],[8,2,4,2],[6,2,2,2],[6,4,2,4],[8,4,2,4],[10,0,2,2],[0,6,2,2],[2,6,2,2],[4,6,2,2],[10,4,2,4]],[[0,0,3,2],[3,0,6,6],[0,2,3,2],[9,0,3,4],[0,4,3,2],[6,6,2,2],[8,6,2,2],[9,4,3,2],[0,6,2,2],[2,6,2,2],[4,6,2,2],[10,6,2,2]],[[0,0,3,2],[0,2,3,2],[3,0,6,6],[9,0,3,4],[0,4,3,2],[6,6,2,2],[8,6,2,2],[9,4,3,2],[0,6,2,2],[2,6,2,2],[4,6,2,2],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[6,0,6,6],[0,2,2,2],[4,2,2,6],[6,6,2,2],[8,6,2,2],[0,4,2,4],[2,5,2,3],[2,2,2,3],[10,6,2,2]],[[0,0,2,2],[0,2,2,2],[8,0,2,2],[10,0,2,2],[2,0,6,6],[6,6,2,2],[8,2,2,6],[10,2,2,4],[0,4,2,4],[2,6,2,2],[4,6,2,2],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,2],[0,2,4,3],[4,2,6,6],[10,2,2,2],[10,4,2,2],[0,5,2,3],[2,5,2,3],[6,0,2,2],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,2],[0,2,4,2],[6,0,2,2],[4,2,6,6],[10,2,2,4],[0,4,2,4],[2,6,2,2],[2,4,2,2],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[2,2,4,2],[0,2,2,2],[6,6,2,2],[8,6,2,2],[6,0,6,6],[0,4,2,4],[2,4,2,4],[4,4,2,4],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,4],[0,2,2,2],[6,0,2,2],[8,4,2,4],[10,4,2,2],[2,2,6,6],[0,6,2,2],[0,4,2,2],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,4],[0,2,2,3],[8,4,2,2],[8,6,2,2],[10,4,2,2],[0,5,2,3],[2,2,6,6],[6,0,2,2],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,4,4],[0,2,2,2],[6,0,2,2],[8,4,2,4],[10,4,2,2],[0,6,2,2],[0,4,2,2],[2,2,6,6],[10,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,2,2],[0,2,4,3],[4,2,2,3],[6,0,2,2],[10,0,2,2],[0,5,2,3],[2,5,2,3],[4,5,2,3],[6,2,6,6]]],[[[0,0,6,6],[8,0,2,2],[8,2,4,3],[10,0,2,2],[6,0,2,2],[6,2,2,2],[10,5,2,3],[0,6,2,2],[2,6,2,2],[4,6,2,2],[6,4,2,4],[8,5,2,3]],[[0,0,3,2],[3,0,6,6],[9,0,3,3],[9,3,3,3],[0,4,3,2],[0,2,3,2],[10,6,2,2],[0,6,2,2],[2,6,2,2],[4,6,2,2],[6,6,2,2],[8,6,2,2]],[[2,0,2,2],[10,0,2,2],[4,0,6,6],[10,2,2,3],[0,2,2,3],[0,0,2,2],[10,5,2,3],[0,5,2,3],[2,2,2,6],[4,6,2,2],[6,6,2,2],[8,6,2,2]],[[2,0,2,2],[4,0,2,2],[2,2,4,2],[6,0,6,6],[0,0,2,2],[4,4,2,2],[10,6,2,2],[0,2,2,2],[0,4,4,4],[4,6,2,2],[6,6,2,2],[8,6,2,2]],[[6,0,2,2],[8,0,2,2],[8,2,2,3],[10,0,2,2],[0,0,6,6],[6,2,2,2],[10,2,2,6],[0,6,2,2],[2,6,2,2],[4,6,2,2],[6,4,2,4],[8,5,2,3]],[[0,0,2,2],[8,0,2,2],[8,2,4,3],[10,0,2,2],[0,2,2,2],[2,0,6,6],[10,5,2,3],[0,4,2,4],[2,6,2,2],[4,6,2,2],[6,6,2,2],[8,5,2,3]],[[2,0,2,2],[4,0,2,2],[2,2,4,2],[10,6,2,2],[0,0,2,2],[4,4,2,2],[6,0,6,6],[0,2,2,2],[0,4,4,4],[4,6,2,2],[6,6,2,2],[8,6,2,2]],[[6,0,2,2],[8,0,2,2],[8,2,2,3],[10,0,2,2],[0,6,2,2],[6,2,2,2],[10,2,2,6],[0,0,6,6],[2,6,2,2],[4,6,2,2],[6,4,2,4],[8,5,2,3]],[[2,0,2,2],[8,0,4,3],[8,3,2,3],[10,3,2,2],[0,2,2,4],[4,0,2,2],[10,5,2,3],[0,6,2,2],[2,2,6,6],[0,0,2,2],[6,0,2,2],[8,6,2,2]],[[2,0,2,2],[8,0,4,3],[8,3,2,3],[10,3,2,2],[0,0,2,2],[4,0,2,2],[10,5,2,3],[0,6,2,2],[0,2,2,4],[2,2,6,6],[6,0,2,2],[8,6,2,2]],[[2,0,2,2],[8,0,4,2],[6,0,2,2],[10,2,2,2],[0,2,4,4],[4,0,2,2],[10,6,2,2],[0,6,2,2],[2,6,2,2],[0,0,2,2],[4,2,6,6],[10,4,2,2]],[[2,0,2,2],[6,0,4,2],[10,0,2,3],[10,3,2,2],[0,4,4,2],[0,0,2,2],[10,5,2,3],[0,6,2,2],[2,6,2,2],[0,2,4,2],[4,0,2,2],[4,2,6,6]]],[[[2,0,6,6],[0,0,2,2],[8,2,4,2],[8,0,2,2],[10,0,2,2],[0,2,2,2],[0,4,2,2],[6,6,2,2],[2,6,2,2],[8,4,4,4],[0,6,2,2],[4,6,2,2]],[[0,0,2,2],[2,0,6,6],[8,2,4,2],[8,0,2,2],[10,0,2,2],[0,2,2,2],[0,4,2,2],[6,6,2,2],[2,6,2,2],[8,4,4,4],[0,6,2,2],[4,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,6,6],[10,0,2,2],[10,2,2,2],[0,2,2,3],[2,2,2,2],[8,6,2,2],[2,4,2,2],[10,4,2,4],[0,5,2,3],[2,6,6,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[6,0,6,6],[10,6,2,2],[0,2,2,2],[2,2,2,2],[4,2,2,4],[2,4,2,2],[8,6,2,2],[0,4,2,4],[2,6,6,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[4,2,2,2],[6,0,6,6],[0,2,2,2],[2,2,2,2],[4,4,2,2],[2,4,2,2],[8,6,4,2],[0,4,2,4],[2,6,6,2]],[[0,0,2,2],[0,2,2,2],[8,2,4,2],[8,0,2,2],[10,0,2,2],[2,0,6,6],[0,4,2,2],[6,6,2,2],[2,6,2,2],[8,4,4,4],[0,6,2,2],[4,6,2,2]],[[0,0,2,2],[0,2,2,2],[8,2,4,2],[8,0,2,2],[10,0,2,2],[0,4,2,2],[2,0,6,6],[6,6,2,2],[2,6,2,2],[8,4,4,4],[0,6,2,2],[4,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[6,0,4,2],[10,0,2,2],[0,2,2,3],[2,2,2,2],[4,2,6,6],[2,4,2,2],[10,2,2,6],[0,5,2,3],[2,6,2,2]],[[0,0,2,2],[2,0,2,2],[6,0,2,2],[8,0,2,4],[10,0,2,4],[0,2,2,3],[4,0,2,2],[8,4,2,2],[2,2,6,6],[10,4,2,4],[0,5,2,3],[8,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[6,0,2,2],[8,0,4,2],[0,2,2,3],[2,2,2,2],[4,2,2,4],[2,4,2,2],[6,2,6,6],[0,5,2,3],[2,6,4,2]],[[0,0,2,2],[2,0,2,2],[6,0,2,2],[8,0,2,4],[10,0,2,4],[0,2,2,3],[4,0,2,2],[8,4,2,2],[0,5,2,3],[10,4,2,4],[2,2,6,6],[8,6,2,2]],[[0,0,2,2],[2,0,2,2],[4,0,2,2],[8,0,2,2],[10,0,2,4],[0,2,2,3],[2,2,2,2],[6,0,2,2],[2,4,2,4],[10,4,2,4],[0,5,2,3],[4,2,6,6]]]],br=t=>t.map(e=>({...e,x:12-e.x-e.cols})),xr=t=>t.map(e=>({...e,y:8-e.y-e.rows})),Fv=([t,e,a,n])=>({x:t,y:e,cols:a,rows:n}),y0=Jv.flatMap(t=>[t.map(e=>({...e})),br(t),xr(t),br(xr(t))]),Wv=$v.flatMap(t=>{let e=t.map(a=>a.map(Fv));return[e,e.map(br),e.map(xr),e.map(a=>br(xr(a)))]}),bl=(t,e)=>(t%e+e)%e;function w0(t,e){if(t===0&&e===0)return 8;let a=Math.imul(t,73856093)^Math.imul(e,19349663)^Math.imul(t+e,83492791);return bl(a,y0.length)}function S0(t,e){return y0[w0(t,e)]}function k0(t,e,a){let n=w0(t,e),l=bl(a,12);return Wv[n][l]}function z0(t){let{side:e,blockCol:a,blockRow:n,slotIndex:l,cellSize:i,gap:o,seamHalfGap:r,expandedSlotIndex:s=null}=t,c=i+o,m=12*c,h=8*c,d=e==="left"?-r:r,v=a*m+d,w=n*h,S=(s!=null&&s>=0&&s<12?k0(a,n,s):S0(a,n))[bl(l,12)];return{x:v+S.x*c+o/2,y:w+S.y*c+o/2,width:S.cols*c-o,height:S.rows*c-o,cols:S.cols,rows:S.rows}}function Iv(t){let e=Math.max(1,Math.ceil(Math.max(1,t)/12)),a=e<=1?1:Math.max(1,Math.round(Math.sqrt(2.1*e*8/12))),n=Math.ceil(e/a);return{blocksPerRow:a,blockRows:n,cellSlots:a*n*12}}function M0(t){let{count:e,cellSize:a,gap:n,seamHalfGap:l,bounds:i,expanded:o=null,maxTiles:r=260}=t,s=a+n,c=12*s,m=8*s,h=Iv(e),d=[],v=Math.floor(i.top/m)-1,w=Math.ceil(i.bottom/m)+1,A=Math.floor((i.left+l)/c)-1,S=Math.min(-1,Math.ceil((i.right+l)/c)),u=Math.max(0,Math.floor((i.left-l)/c)),p=Math.ceil((i.right-l)/c)+1,f=(g,b,T)=>{let E=T==="left"?-l:l,O=g*c+E,R=b*m,q=bl(g,h.blocksPerRow),D=(bl(b,h.blockRows)*h.blocksPerRow+q)*12,L=e>0&&o!=null&&o.side===T&&o.blockCol===g&&o.blockRow===b,B=L?k0(g,b,o.slotIndex):S0(g,b);for(let I=0;I<B.length;I++){let V=B[I],Xt=O+V.x*s+n/2,kt=R+V.y*s+n/2,Et=V.cols*s-n,zt=V.rows*s-n;if(!L&&(Xt+Et<i.left||Xt>i.right||kt+zt<i.top||kt>i.bottom))continue;let xt=e>0?bl(D+I,e):-1;if(d.push({key:`${T}:${g}:${b}:${I}`,index:xt,side:T,blockCol:g,blockRow:b,slotIndex:I,x:Xt,y:kt,width:Et,height:zt,cols:V.cols,rows:V.rows}),d.length>=r)return!0}return!1};for(let g=v;g<=w;g++){for(let b=u;b<=p;b++)if(f(b,g,"right"))return d;for(let b=S;b>=A;b--)if(f(b,g,"left"))return d}return d}var bt=nt(Ot(),1),Pv=-4,xl=8,T0=24,t2=24,e2=96;function yr(t,e,a,n,l){if(Math.abs(l)<.001)return{x:t,y:e};let i=l*Math.PI/180,o=Math.cos(i),r=Math.sin(i),s=t-a,c=e-n;return{x:a+s*o-c*r,y:n+s*r+c*o}}var wr=Array.from({length:61},(t,e)=>{let a=e/60*.8,n=Math.sqrt(11);return e===60?1:1-Math.exp(-17*a)*(Math.cos(n*a)+17/n*Math.sin(n*a))}),a2=`linear(${wr.map(t=>t.toFixed(5)).join(",")})`,Sr=(0,tt.forwardRef)(function({count:e,identity:a,reduced:n=!1,label:l,seamTitle:i="\u542C\u6B4C\u6863\u6848",seamSubtitle:o="",collapsed:r=!1,onCollapsedChange:s,children:c,render:m},h){let d=(0,tt.useRef)(null),v=(0,tt.useRef)(null),w=(0,tt.useRef)(null),A=(0,tt.useRef)(null),S=(0,tt.useRef)({x:0,y:0}),u=(0,tt.useRef)({x:0,y:0}),p=(0,tt.useRef)(0),f=(0,tt.useRef)(!1),[g,b]=(0,tt.useState)({width:1280,height:800}),[T,E]=(0,tt.useState)({x:0,y:0}),[O,R]=(0,tt.useState)(!1),[q,Q]=(0,tt.useState)(null),[D,L]=(0,tt.useState)(null),B=g.width<780,I=n||B?0:Pv,V=I*Math.PI/180,Xt=(0,tt.useMemo)(()=>{let k=g.width<640?54:g.width<1100?64:g.width<1480?74:g.width<1760?80:86,H=Math.floor((g.height-150)/6)-xl;return Math.max(52,Math.min(k,H))},[g.width,g.height]),kt=(0,tt.useMemo)(()=>B?r?0:g.width:r?56:Math.min(540,Math.max(416,Math.round(g.width*.372))),[B,r,g.width]),Et=(0,tt.useMemo)(()=>{if(B)return g.width/2;if(r)return 118;let k=Math.max(96,Math.min(188,Math.round(g.width*.115)));return Math.min(g.width*.44,k+kt/2)},[B,r,g.width,kt]),zt=B?0:kt/2+xl,xt=(0,tt.useMemo)(()=>B?0:Math.round(g.height*.055),[B,g.height]),Pt=Math.round(Et+kt/2),_=Math.round(g.height/2),U=(k,H)=>{if(V===0)return{dx:k,dy:H};let Z=Math.cos(V),ot=Math.sin(V);return{dx:k*Z+H*ot,dy:-k*ot+H*Z}},Mt=k=>{if(B){L(null);return}let H=Et+k.x,Z=H<-kt*.42?"left":H>g.width+kt*.42?"right":null;L(ot=>ot===Z?ot:Z)},X=k=>{S.current=k;let H=Math.round(Et+k.x),Z=Math.round(xt+k.y);v.current&&(v.current.style.transform=`translate3d(${H}px,${Z}px,0)`),w.current&&!B&&(w.current.style.transform=`translate3d(${H-kt/2}px,0,0)`),Mt(k),(Math.abs(k.x-u.current.x)>Xt*.7||Math.abs(k.y-u.current.y)>Xt*.7)&&(u.current={...k},E({...k}))},ut=()=>cancelAnimationFrame(p.current),dt=k=>{if(ut(),n){X(k),u.current={...k},E({...k});return}let H={...S.current},Z=performance.now(),ot=Rt=>{let Vt=Math.min(1,(Rt-Z)/560),aa=Vt*60,C=Math.min(59,Math.floor(aa)),Y=wr[C]+(wr[C+1]-wr[C])*(aa-C);X({x:H.x+(k.x-H.x)*Y,y:H.y+(k.y-H.y)*Y}),Vt<1?p.current=requestAnimationFrame(ot):(u.current={...k},E({...k}))};p.current=requestAnimationFrame(ot)},Gt=()=>{Q(null),dt({x:0,y:0})};(0,tt.useImperativeHandle)(h,()=>({async collapse(){Q(null),R(!0),await new Promise(k=>setTimeout(k,n?160:360))},restore(){R(!1),Gt()},resetCamera:Gt}),[n]),(0,tt.useLayoutEffect)(()=>{if(!d.current)return;let k=()=>{if(!d.current)return;let Z=d.current.clientWidth||1280,ot=d.current.clientHeight||800;b(Rt=>Rt.width===Z&&Rt.height===ot?Rt:{width:Z,height:ot})};k();let H=new ResizeObserver(k);return H.observe(d.current),()=>H.disconnect()},[]),(0,tt.useLayoutEffect)(()=>{X(S.current)},[Et,xt,kt,B]),(0,tt.useEffect)(()=>{Q(null),R(!1),ut();let k={x:0,y:0};u.current=k,X(k),E(k)},[a]),(0,tt.useEffect)(()=>()=>ut(),[]),(0,tt.useEffect)(()=>{if(!q)return;let k=H=>{H.key!=="Escape"||H.target?.closest("input,select,textarea,.sheet-backdrop")||(H.preventDefault(),Q(null))};return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[q]),(0,tt.useEffect)(()=>{let k=d.current;if(!k)return;let H=Z=>{if(Z.target.closest(".canvas-seam,.sheet-backdrop"))return;Z.preventDefault(),Q(null),ut();let ot=Z.deltaMode===1?18:1,Rt=(Z.shiftKey&&!Z.deltaX?Z.deltaY:Z.deltaX)*ot,Vt=(Z.shiftKey&&!Z.deltaX?0:Z.deltaY)*ot;X({x:S.current.x-Rt,y:S.current.y-Vt})};return k.addEventListener("wheel",H,{passive:!1}),()=>k.removeEventListener("wheel",H)},[Et,xt,kt,B,Xt]);let fe=Math.max(360,g.height*.22),Mn=Math.max(360,g.width*.2),Ei=(0,tt.useMemo)(()=>M0({count:e,cellSize:Xt,gap:xl,seamHalfGap:zt,expanded:q,bounds:{left:-Et-T.x-fe,right:g.width-Et-T.x+fe,top:-xt-T.y-Mn,bottom:g.height-xt-T.y+Mn}}),[e,Xt,zt,q,Et,xt,T.x,T.y,g.width,g.height,fe,Mn]),Ci=k=>{if(k.index<0)return;if(q?.key===k.key){Q(null);return}let H={key:k.key,side:k.side,blockCol:k.blockCol,blockRow:k.blockRow,slotIndex:k.slotIndex};Q(H);let Z=z0({side:k.side,blockCol:k.blockCol,blockRow:k.blockRow,slotIndex:k.slotIndex,cellSize:Xt,gap:xl,seamHalfGap:zt,expandedSlotIndex:k.slotIndex}),ot=Et+S.current.x+Z.x,Rt=xt+S.current.y+Z.y,Vt=ot+Z.width,aa=Rt+Z.height,C=[yr(ot,Rt,Pt,_,I),yr(Vt,Rt,Pt,_,I),yr(ot,aa,Pt,_,I),yr(Vt,aa,Pt,_,I)],Y=Math.min(...C.map(Ze=>Ze.x)),rt=Math.max(...C.map(Ze=>Ze.x)),Ai=Math.min(...C.map(Ze=>Ze.y)),Ni=Math.max(...C.map(Ze=>Ze.y)),Di=T0,Oi=g.width-T0,wl=t2,_i=Math.max(wl+160,g.height-e2),Sl=0;rt-Y>Oi-Di?Sl=(Di+Oi)/2-(Y+rt)/2:Y<Di?Sl=Di-Y:rt>Oi&&(Sl=Oi-rt);let kl=0;if(Ni-Ai>_i-wl?kl=(wl+_i)/2-(Ai+Ni)/2:Ai<wl?kl=wl-Ai:Ni>_i&&(kl=_i-Ni),Math.abs(Sl)>.5||Math.abs(kl)>.5){let Ze=U(Sl,kl);dt({x:S.current.x+Ze.dx,y:S.current.y+Ze.dy})}},za=(0,tt.useRef)(null),Mr=V===0?0:Math.ceil(kt/2*Math.abs(Math.tan(V)));return(0,bt.jsxs)("div",{ref:d,className:`archive-canvas ${n?"canvas-reduced":""} ${O?"ribbon-closed":""} ${B?"is-narrow":""} ${r?"is-collapsed":""}`,"aria-label":l,tabIndex:0,"data-testid":"rank-canvas",style:{"--reflow-curve":a2,"--seam-tilt-inset":`${Mr}px`,"--seam-width":`${kt}px`},onPointerDown:k=>{k.button!==0||k.target.closest(".canvas-seam,.window-actions,.bravais-focus-actions,input,select,.edge-return-tab")||(ut(),f.current=!1,za.current={id:k.pointerId,x:k.clientX,y:k.clientY,camera:{...S.current},lastX:k.clientX,lastY:k.clientY,time:performance.now(),vx:0,vy:0})},onPointerMove:k=>{let H=za.current;if(!H||H.id!==k.pointerId||!f.current&&Math.hypot(k.clientX-H.x,k.clientY-H.y)<7)return;f.current||(f.current=!0,Q(null),k.currentTarget.setPointerCapture(k.pointerId));let Z=performance.now(),ot=Math.max(1,Z-H.time),Rt=U(k.clientX-H.lastX,k.clientY-H.lastY);H.vx=Rt.dx/ot,H.vy=Rt.dy/ot,H.lastX=k.clientX,H.lastY=k.clientY,H.time=Z;let Vt=U(k.clientX-H.x,k.clientY-H.y);X({x:H.camera.x+Vt.dx,y:H.camera.y+Vt.dy})},onPointerUp:()=>{let k=za.current;if(za.current=null,!k||!f.current||n||performance.now()-k.time>85)return;let H=Math.max(-3.6,Math.min(3.6,k.vx)),Z=Math.max(-3.6,Math.min(3.6,k.vy)),ot={...S.current},Rt=performance.now(),Vt=aa=>{let C=aa-Rt,Y=280*(1-Math.exp(-C/280));X({x:ot.x+H*Y*.28,y:ot.y+Z*Y*.28}),C<1100&&(p.current=requestAnimationFrame(Vt))};p.current=requestAnimationFrame(Vt)},onPointerCancel:()=>{za.current=null,f.current=!1},onClickCapture:k=>{f.current&&k.detail!==0&&(k.preventDefault(),k.stopPropagation(),f.current=!1)},onKeyDown:k=>{if(k.target.closest("input,select,.canvas-seam"))return;if(k.key==="Home"){k.preventDefault(),R(!1),Gt();return}if(k.key==="Escape"){Q(null);return}let H={ArrowLeft:[160,0],ArrowRight:[-160,0],ArrowUp:[0,160],ArrowDown:[0,-160]}[k.key];H&&(k.preventDefault(),dt({x:S.current.x+H[0],y:S.current.y+H[1]}))},children:[(0,bt.jsx)("style",{children:x0}),(0,bt.jsxs)("div",{ref:A,className:`canvas-tilt-plane ${I!==0?"is-tilted":""}`,style:I!==0?{transformOrigin:`${Pt}px ${_}px`,transform:`rotate(${I}deg)`}:void 0,children:[(0,bt.jsx)("div",{ref:v,className:"canvas-world","data-camera-x":T.x,"data-camera-y":T.y,children:Ei.map(k=>{if(k.index<0)return(0,bt.jsx)("div",{className:"canvas-cell is-empty-frame","aria-hidden":"true",style:{left:k.x,top:k.y,width:k.width,height:k.height}},k.key);let H=q?.key===k.key,Z=!H&&k.cols<=2&&k.rows<=2,ot=((k.width+xl*1.4)/Math.max(1,k.width)).toFixed(4),Rt=((k.height+xl*1.4)/Math.max(1,k.height)).toFixed(4);return(0,bt.jsx)("div",{className:`canvas-cell ${H?"is-focused":""} ${!H&&k.cols>=4&&k.rows>=4?"is-hero":""} ${k.rows>k.cols?"is-tall":""} ${Z?"is-compact":""}`,style:{left:k.x,top:k.y,width:k.width,height:k.height,zIndex:H?20:1,"--tile-pop-x":ot,"--tile-pop-y":Rt},"data-rank":k.index+1,children:m(k.index,H,()=>Ci(k),k)},k.key)})}),!B&&(0,bt.jsx)("aside",{ref:w,className:`canvas-seam ${r?"is-spine":"is-full"}`,style:{width:kt},"aria-label":i,inert:O?!0:void 0,children:(0,bt.jsx)("div",{className:"canvas-seam-inner",children:r?(0,bt.jsxs)("button",{type:"button",className:"seam-spine-trigger",onClick:()=>s?.(!1),"aria-label":"\u5C55\u5F00\u542C\u6B4C\u6863\u6848\u9762\u677F",title:"\u5C55\u5F00\u542C\u6B4C\u6863\u6848\u9762\u677F",children:[(0,bt.jsx)("span",{className:"seam-spine-arrow","aria-hidden":"true",children:"\u203A"}),(0,bt.jsx)("span",{className:"seam-spine-title",children:i}),o&&(0,bt.jsx)("span",{className:"seam-spine-sub",children:o})]}):c})})]}),B&&(0,bt.jsx)("aside",{className:`canvas-seam is-narrow-sheet ${r?"is-sheet-collapsed":""}`,"aria-label":i,children:r?(0,bt.jsxs)("button",{type:"button",className:"narrow-expand-pill",onClick:()=>s?.(!1),children:[(0,bt.jsx)("span",{children:i}),o&&(0,bt.jsx)("small",{children:o}),(0,bt.jsx)("span",{"aria-hidden":"true",children:"\u5C55\u5F00 \u25BE"})]}):(0,bt.jsx)("div",{className:"canvas-seam-inner",children:c})}),!B&&D&&(0,bt.jsxs)("button",{type:"button",className:`edge-return-tab is-${D}`,onClick:Gt,"aria-label":"\u56DE\u5230\u542C\u6B4C\u6863\u6848\u4FE1\u606F\u680F",children:[(0,bt.jsx)("span",{children:D==="left"?"\u2039":"\u203A"}),(0,bt.jsx)("b",{children:i})]}),(0,bt.jsx)("div",{className:"canvas-vignette","aria-hidden":"true"}),(0,bt.jsx)("div",{className:"canvas-grain","aria-hidden":"true"})]})});var _t=nt(Ae(),1);var z=nt(Ot(),1);function tn({name:t,size:e=20}){let a={wave:(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M2 12h3l2-7 4 14 3-14 3 7h5"})}),arrow:(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"m9 5 7 7-7 7"})}),back:(0,z.jsx)("path",{d:"m15 5-7 7 7 7"}),close:(0,z.jsx)("path",{d:"m6 6 12 12M6 18 18 6"}),export:(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M12 16V3m-4 4 4-4 4 4M4 15v5h16v-5"})}),settings:(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"m12 3 2 3 4 .5.5 4 2.5 2-2.5 2-.5 4-4 .5-2 3-2-3-4-.5-.5-4L2 12.5l2.5-2 .5-4L9 6Z"}),(0,z.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),leaf:(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M20 4C8 2 2 7 5 15c6 8 16 0 15-11ZM4 20 16 8"})}),chart:(0,z.jsx)(z.Fragment,{children:(0,z.jsx)("path",{d:"M4 3v17h17M7 14l4-5 4 3 5-7"})}),grid:(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),(0,z.jsx)("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),(0,z.jsx)("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}),(0,z.jsx)("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"})]}),clock:(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,z.jsx)("path",{d:"M12 7v5l3 2"})]}),music:(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("path",{d:"M9 18V5l12-2v13M9 8l12-2"}),(0,z.jsx)("ellipse",{cx:"6",cy:"18",rx:"3",ry:"2"}),(0,z.jsx)("ellipse",{cx:"18",cy:"16",rx:"3",ry:"2"})]}),search:(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("circle",{cx:"10",cy:"10",r:"6"}),(0,z.jsx)("path",{d:"m15 15 6 6"})]}),check:(0,z.jsx)("path",{d:"m5 12 4 4L20 5"})};return(0,z.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a[t]||a.music})}function n2({name:t,small:e=!1}){let a=0;for(let n of t)a=a*31+n.charCodeAt(0)>>>0;return(0,z.jsxs)("span",{className:`disc ${e?"small":""}`,style:{"--disc-angle":`${a%360}deg`},"aria-hidden":"true",children:[(0,z.jsx)("i",{}),(0,z.jsx)("b",{children:t.slice(0,1)})]})}function yl({title:t,onClose:e,onBack:a,children:n,className:l=""}){let i=(0,_t.useRef)(null),o=(0,_t.useRef)(null),[r,s]=(0,_t.useState)(!1),c=()=>s(!0);return(0,_t.useEffect)(()=>{let m=i.current?.getRootNode();o.current=m?.activeElement||document.activeElement,i.current?.querySelector("button")?.focus();let h=d=>{if(d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),c()),d.key==="Tab"){let v=[...i.current?.querySelectorAll('button:not(:disabled), input:not([hidden]), select, [tabindex="0"]')||[]].filter(A=>A.offsetParent!==null),w=m.activeElement;d.shiftKey&&w===v[0]?(d.preventDefault(),v.at(-1)?.focus()):!d.shiftKey&&w===v.at(-1)&&(d.preventDefault(),v[0]?.focus())}};return m.addEventListener("keydown",h),()=>{m.removeEventListener("keydown",h),o.current?.focus?.()}},[]),(0,_t.useEffect)(()=>{if(!r)return;let m=setTimeout(e,matchMedia("(prefers-reduced-motion: reduce)").matches?0:180);return()=>clearTimeout(m)},[r,e]),(0,z.jsx)("div",{className:`sheet-backdrop ${r?"closing":""}`,onMouseDown:m=>{m.target===m.currentTarget&&c()},children:(0,z.jsxs)("section",{ref:i,className:`detail-sheet ${l}`,role:"dialog","aria-modal":"true","aria-label":t,children:[(0,z.jsxs)("header",{className:"sheet-header",children:[(0,z.jsxs)("span",{children:["\u542C\u6B4C\u6863\u6848 / ",t]}),a&&(0,z.jsx)("button",{className:"detail-back",onClick:a,children:"\u2039 \u8FD4\u56DE\u4E0A\u4E00\u5C42"}),(0,z.jsx)("button",{className:"icon-button","aria-label":"\u5173\u95ED\u8BE6\u60C5",onClick:c,children:(0,z.jsx)(tn,{name:"close"})})]}),(0,z.jsx)("div",{className:"sheet-body",children:n})]})})}function E0({detail:t,service:e,onClose:a,onBack:n,onSong:l}){let[i,o]=(0,_t.useState)([]),[r,s]=(0,_t.useState)(0),[c,m]=(0,_t.useState)(""),[h,d]=(0,_t.useState)(!0),[v,w]=(0,_t.useState)(0),[A,S]=(0,_t.useState)(null),[u,p]=(0,_t.useState)([]),[f,g]=(0,_t.useState)(""),[b,T]=(0,_t.useState)(null),E=mr([...t.kind==="song"&&t.key?[t.key]:[],...u.slice(0,12).map(D=>D.key)]),O=E[t.kind==="song"?t.key:u[0]?.key],R={...t.kind==="song"?{songKey:t.key}:t.kind==="artist"?{artistKey:t.key}:t.kind==="album"?{albumKey:t.key}:t.query.filter||{},...b||{}},q=t.kind==="song"&&!f?{start:0,end:Date.now()+1e3,period:"year",filter:R}:f?{...ea("day",+new Date(f+"T12:00:00")),filter:R}:{...t.query,filter:R};(0,_t.useEffect)(()=>{let D=!0;return d(!0),m(""),e.records({...q,offset:v,limit:30}).then(L=>{D&&(o(L.items),s(L.total))}).catch(L=>{D&&m(String(L.message||L))}).finally(()=>{D&&d(!1)}),()=>{D=!1}},[e,JSON.stringify(q.filter),q.start,f,v]),(0,_t.useEffect)(()=>{let D=!0;return t.kind==="song"?e.trajectory(t.key,"month").then(L=>{D&&S(L)}).catch(L=>{D&&m(String(L.message||L))}):t.kind!=="records"&&e.query({...t.query,filter:R}).then(L=>{D&&p(L.songs)}).catch(L=>{D&&m(String(L.message||L))}),()=>{D=!1}},[t,e]);let Q=Math.max(5,...A?.ranks.map(D=>D.rank||0)||[]);return(0,z.jsxs)(yl,{title:t.title,onClose:a,onBack:n,children:[(0,z.jsxs)("div",{className:`detail-cover-pane ${O?"with-art":""}`,children:[(0,z.jsx)(kn,{art:O}),(0,z.jsx)("span",{}),(0,z.jsx)("div",{className:"detail-title",children:(0,z.jsxs)("div",{children:[(0,z.jsx)("p",{className:"eyebrow",children:t.kind==="song"?"\u6CBF\u65F6\u95F4\uFF0C\u91CD\u65B0\u9047\u89C1\u8FD9\u9996\u6B4C":t.kind==="records"?"\u56DE\u770B\u8FD9\u4E00\u6BB5\u542C\u6B4C\u7ECF\u5386":"\u8FD9\u4E9B\u6B4C\u66F2\uFF0C\u7EC4\u6210\u4E86\u8FD9\u4EFD\u504F\u7231"}),(0,z.jsx)("h2",{children:t.title})]})})]}),t.kind==="song"&&(0,z.jsx)(f0,{songKey:t.key,onSaved:()=>{}}),b&&(0,z.jsxs)("button",{className:"habit-filter-pill",onClick:()=>{T(null),w(0)},children:["\u5468","\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u65E5"[b.weekday]," ",b.hour,"\u65F6 \xB7 \u6E05\u9664\u7B5B\u9009 \xD7"]}),A&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)("div",{className:"trajectory-summary",children:[(0,z.jsxs)("div",{children:[(0,z.jsx)("strong",{children:A.summary.plays}),(0,z.jsx)("span",{children:"\u6B21\u6709\u6548\u64AD\u653E"})]}),(0,z.jsxs)("div",{children:[(0,z.jsx)("strong",{children:St(A.summary.seconds)}),(0,z.jsx)("span",{children:"\u7D2F\u8BA1\u966A\u4F34"})]})]}),(0,z.jsxs)("p",{className:"first-listen",children:["\u9996\u6B21\u88AB\u8BB0\u5F55 ",(0,z.jsx)("strong",{children:A.first?new Date(A.first).toLocaleDateString("zh-CN"):"\u5C1A\u65E0\u8BB0\u5F55"})]}),(0,z.jsxs)("div",{className:"rank-trajectory",children:[(0,z.jsx)("h3",{children:"\u6BCF\u4E2A\u6708\uFF0C\u504F\u7231\u7684\u4F4D\u7F6E"}),(0,z.jsx)("div",{children:A.ranks.map((D,L)=>(0,z.jsxs)("span",{title:`${D.label} \xB7 ${D.rank?"\u7B2C"+D.rank+"\u540D":"\u672A\u4E0A\u699C"}`,children:[(0,z.jsx)("i",{style:{height:D.rank?`${Math.max(12,100-(D.rank-1)/Q*85)}%`:"3%"}}),(0,z.jsx)("b",{children:D.rank||"\u2014"}),(0,z.jsx)("small",{children:D.label})]},L))})]}),(0,z.jsx)("h3",{children:"\u8FD9\u9996\u6B4C\u5E38\u5728\u4F55\u65F6\u54CD\u8D77"}),(0,z.jsx)(hr,{values:A.habits,onSelect:(D,L)=>{T({weekday:D,hour:L}),g(""),w(0)}})]}),!!u.length&&(0,z.jsxs)("div",{className:"contributions",children:[(0,z.jsx)("h3",{children:"\u6B4C\u66F2\u8D21\u732E"}),u.slice(0,12).map(D=>(0,z.jsxs)("button",{className:"favorite",onClick:()=>l(D),children:[(0,z.jsxs)("span",{className:"mini-cover",children:[(0,z.jsx)(kn,{art:E[D.key]}),!E[D.key]&&(0,z.jsx)(n2,{name:D.name,small:!0})]}),(0,z.jsxs)("span",{className:"song-name",children:[(0,z.jsx)("strong",{children:D.name}),(0,z.jsx)("small",{children:D.subtitle})]}),(0,z.jsxs)("span",{children:[D.plays,"\u6B21"]})]},D.key))]}),(0,z.jsxs)("div",{className:"records-heading",children:[(0,z.jsxs)("h3",{children:["\u542C\u6B4C\u8F68\u8FF9 ",(0,z.jsxs)("span",{children:[r,"\u6BB5"]})]}),t.kind==="song"&&(0,z.jsxs)("label",{children:["\u7B5B\u9009\u65E5\u671F",(0,z.jsx)("input",{type:"date","aria-label":"\u7B5B\u9009\u8F68\u8FF9\u65E5\u671F",value:f,onChange:D=>{g(D.target.value),w(0)}})]}),f&&(0,z.jsx)("button",{className:"text-button",onClick:()=>{g(""),w(0)},children:"\u5168\u90E8\u65E5\u671F"})]}),c&&(0,z.jsx)("p",{className:"detail-error",role:"status",children:c}),h?(0,z.jsx)("p",{className:"muted",children:"\u6B63\u5728\u6CBF\u65F6\u95F4\u5BFB\u627E\u2026"}):(0,z.jsxs)("div",{className:"record-timeline",children:[i.map((D,L)=>{let B=new Date(D.startedAt),I=L>0&&new Date(i[L-1].startedAt).toDateString()===B.toDateString();return(0,z.jsxs)(_t.default.Fragment,{children:[!I&&(0,z.jsx)("h4",{children:B.toLocaleDateString("zh-CN",{year:"numeric",month:"long",day:"numeric",weekday:"short"})}),(0,z.jsxs)("div",{className:"record",children:[(0,z.jsx)("time",{children:B.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"})}),(0,z.jsx)("i",{}),(0,z.jsxs)("div",{children:[(0,z.jsx)("strong",{children:D.song.title}),(0,z.jsxs)("p",{children:[D.song.artist," ",(0,z.jsxs)("span",{children:["\xB7 ",D.song.album||"\u672A\u77E5\u4E13\u8F91"]})]}),(0,z.jsxs)("small",{children:[D.song.source||"\u672A\u77E5\u6765\u6E90"," \xB7 ",D.completed?"\u8FD1\u4F3C\u5B8C\u64AD":D.counted?"\u6709\u6548\u64AD\u653E":"\u77ED\u6682\u505C\u7559",D.closed?"":" \xB7 \u8BB0\u5F55\u4E2D"]})]}),(0,z.jsx)("span",{children:St(D.seconds)})]})]},D.id)}),!i.length&&(0,z.jsx)("p",{className:"empty-list",children:"\u8FD9\u4E2A\u8303\u56F4\u6CA1\u6709\u8BB0\u5F55\uFF0C\u6362\u4E2A\u65E5\u671F\u518D\u770B\u770B\u3002"})]}),r>30&&(0,z.jsxs)("div",{className:"pagination",children:[(0,z.jsx)("button",{disabled:!v,onClick:()=>w(D=>Math.max(0,D-30)),children:"\u66F4\u65B0\u7684\u8BB0\u5F55"}),(0,z.jsxs)("span",{children:[v+1,"\u2014",Math.min(v+30,r)," / ",r]}),(0,z.jsx)("button",{disabled:v+30>=r,onClick:()=>w(D=>D+30),children:"\u66F4\u65E9\u7684\u8BB0\u5F55"})]})]})}var x=nt(Ot(),1),l2=[["day","\u65E5"],["week","\u5468"],["month","\u6708"],["year","\u5E74"]],i2=[["heat","\u70B9\u9635"],["habits","\u65F6\u6BB5"],["river","\u58F0\u6CB3"],["line","\u6298\u7EBF"]];function Mi(t){let e=new Date(t.start);return t.period==="year"?`${e.getFullYear()}\u5E74`:t.period==="month"?`${e.getFullYear()}\u5E74${e.getMonth()+1}\u6708`:t.period==="week"?`${e.toLocaleDateString("zh-CN",{month:"numeric",day:"numeric"})}\u2014${new Date(t.end-1).toLocaleDateString("zh-CN",{month:"numeric",day:"numeric"})}`:e.toLocaleDateString("zh-CN",{month:"long",day:"numeric"})}function o2(t){let e=new Date(t.start);return t.period==="year"?String(e.getFullYear()).slice(-2):t.period==="month"?String(e.getMonth()+1).padStart(2,"0"):t.period==="week"?"W"+String(Math.ceil(e.getDate()/7)):String(e.getDate()).padStart(2,"0")}function r2(t){let e=Math.max(0,Math.floor(t));return e>=3600?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("span",{className:"poster-num-main",children:Math.floor(e/3600)}),(0,x.jsx)("small",{children:"\u5C0F\u65F6"}),(0,x.jsx)("span",{className:"poster-num-sub",children:String(Math.floor(e%3600/60)).padStart(2,"0")}),(0,x.jsx)("small",{children:"\u5206"})]}):e>=60?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("span",{className:"poster-num-main",children:Math.floor(e/60)}),(0,x.jsx)("small",{children:"\u5206"}),(0,x.jsx)("span",{className:"poster-num-sub",children:String(e%60).padStart(2,"0")}),(0,x.jsx)("small",{children:"\u79D2"})]}):(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("span",{className:"poster-num-main",children:e}),(0,x.jsx)("small",{children:"\u79D2"})]})}function C0({service:t,theme:e,preview:a=!1,sourceControl:n,onBack:l}){let[i,o]=pe("local.range",()=>ea("year",Date.now())),[r,s]=pe("local.viz","heat"),[c,m]=pe("local.kind","songs"),[h,d]=pe("local.sort","plays"),[v,w]=pe("local.search",""),[A,S]=pe("local.seam.collapsed",!1),[u,p]=(0,Lt.useState)(null),[f,g]=(0,Lt.useState)(!0),[b,T]=(0,Lt.useState)(""),[E,O]=(0,Lt.useState)(0),[R,q]=(0,Lt.useState)(!1),[Q,D]=(0,Lt.useState)(!1),[L,B]=(0,Lt.useState)(null),[I,V]=(0,Lt.useState)([]),[Xt,kt]=(0,Lt.useState)(!1),[Et,zt]=(0,Lt.useState)(""),[xt,Pt]=(0,Lt.useState)(!1),[_,U]=(0,Lt.useState)(null),Mt=(0,Lt.useRef)(null),X=(0,Lt.useRef)(null),ut=(0,Lt.useRef)("");(0,Lt.useEffect)(()=>{let C=!0;g(!0);let Y=`${i.start}-${i.period}`;return ut.current!==Y&&p(null),ut.current=Y,T(""),t.query(i).then(rt=>{C&&p(rt)}).catch(rt=>{C&&T(String(rt))}).finally(()=>{C&&g(!1)}),()=>{C=!1}},[t,i.start,i.period,E]),(0,Lt.useEffect)(()=>{t.settings().then(rt=>q(rt.lowPerformance)).catch(rt=>zt(String(rt)));let C=matchMedia("(prefers-reduced-motion:reduce)"),Y=()=>D(C.matches);return Y(),C.addEventListener("change",Y),()=>C.removeEventListener("change",Y)},[t]);let dt=C=>o(C),Gt=[...u?.[c]||[]].sort((C,Y)=>h==="plays"?Y.plays-C.plays||Y.seconds-C.seconds:Y.seconds-C.seconds||Y.plays-C.plays).filter(C=>!v||ka(C.name+" "+C.subtitle).includes(ka(v))),fe=u?.summary,Mn=Date.now(),Ei=Mn>=i.start&&Mn<i.end,Ci=u?.firstRecorded!=null&&u.firstRecorded<i.start,za=u?u.heat.filter(C=>C.seconds>0).length:0,Mr=C=>{V([]),B({kind:c==="songs"?"song":c==="artists"?"artist":"album",key:C.key,title:C.name,query:i})},k=C=>{V([]),B({kind:"records",title:`${new Date(C.start).toLocaleDateString("zh-CN")} \xB7 ${C.label}`,query:{...i,start:C.start,end:C.end}})},H=async(C,Y)=>{if(C.length){Pt(!0);try{let rt=await t.play(C,Y);zt(`${rt.preview?"\u793A\u4F8B\u6A21\u5F0F \xB7 ":""}${rt.added?`${Y==="play"?"\u5DF2\u5F00\u59CB\u64AD\u653E / \u6392\u961F":"\u5DF2\u52A0\u5165\u961F\u5217"} ${rt.added} \u9996`:""}${rt.missing?`${rt.added?"\uFF1B":""}${rt.missing} \u9996\u5F53\u524D\u4F1A\u8BDD\u65E0\u6CD5\u89E3\u6790\u3002\u5148\u5728 Folia \u4E2D\u64AD\u653E\u5BF9\u5E94\u6B4C\u66F2\uFF0C\u6216\u628A\u5176\u6B4C\u5355\u52A0\u5165\u961F\u5217\u3002`:""}${rt.preview?"\uFF0C\u4E0D\u4F1A\u63A7\u5236\u771F\u5B9E Folia\u3002":""}`)}catch(rt){zt(`\u64AD\u653E\u672A\u5B8C\u6210\uFF1A${String(rt)}`)}finally{Pt(!1)}}},Z=async C=>{if(!C||xt)return;let Y=[...new Set(Gt.flatMap(rt=>rt.songKeys))];await H([C,...Y.filter(rt=>rt!==C)],"play")},ot=async()=>{Pt(!0);try{let C=await t.exportBackup();zt(`\u5DF2\u5BFC\u51FA${C.records}\u6761\u8BB0\u5F55\uFF1A${C.path}`)}catch(C){zt(String(C))}finally{Pt(!1)}},Rt=async()=>{if(_){Pt(!0);try{let C=await t.importBackup(_);zt(`\u5DF2\u8865\u5145${C.added}\u6761\u8BB0\u5F55\uFF0C\u5171${C.total}\u6761\uFF1B\u91CD\u590D\u8BB0\u5F55\u5DF2\u8DF3\u8FC7\u3002`),O(Y=>Y+1),U(null)}catch(C){zt(`\u5BFC\u5165\u5931\u8D25\uFF1A${String(C)}`)}finally{Pt(!1)}}},Vt=R||Q||e.animationIntensity==="none",aa={"--bg":e.backgroundColor,"--ink":e.primaryColor,"--muted":e.secondaryColor,"--accent":e.accentColor,"--folium-accent":e.accentColor,"--folium-font":e.fontStack||e.fontFamily||"'Segoe UI','Microsoft YaHei',sans-serif"};return(0,x.jsxs)("div",{className:`archive-root dense-mode ${e.isDaylight?"daylight":"night"} ${Vt?"low-motion":""}`,style:aa,"data-testid":"archive",children:[(0,x.jsx)(Sr,{ref:Mt,count:Gt.length,identity:`${i.start}-${i.period}-${c}-${v}-${h}`,reduced:Vt,label:"Folia \u542C\u6B4C\u6863\u6848\u503E\u659C\u5BC6\u94FA\u5C01\u9762\u5899",seamTitle:"\u542C\u6B4C\u6863\u6848",seamSubtitle:Mi(i),collapsed:A,onCollapsedChange:S,render:(C,Y,rt)=>(0,x.jsx)(b0,{row:Gt[C],index:C,kind:c,onClick:rt,onInspect:()=>Mr(Gt[C]),expanded:Y,onEnqueue:()=>void H(Gt[C].songKeys,"queue"),onPlay:()=>void Z(Gt[C].songKeys[0])}),children:(0,x.jsxs)("section",{className:"archive-poster","aria-label":"\u542C\u6B4C\u6863\u6848\u6D77\u62A5\u4E0E\u70B9\u9635\u70ED\u529B\u56FE",children:[(0,x.jsxs)("div",{className:"poster-ground","aria-hidden":"true",children:[(0,x.jsx)("div",{className:"poster-paper"}),(0,x.jsx)("div",{className:"poster-hatch"}),(0,x.jsx)("div",{className:"poster-dots"}),(0,x.jsx)("div",{className:"poster-ghost",children:o2(i)})]}),(0,x.jsxs)("div",{className:"poster-ui",children:[(0,x.jsxs)("div",{className:"poster-upper",children:[(0,x.jsxs)("header",{className:"poster-topbar",children:[(0,x.jsxs)("div",{className:"poster-top-left",children:[l&&(0,x.jsx)("button",{type:"button",className:"poster-back-btn",onClick:l,"aria-label":"\u8FD4\u56DE Folia \u4E66\u5E93",title:"\u8FD4\u56DE\u4E66\u5E93",children:(0,x.jsx)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,x.jsx)("path",{d:"m15 18-6-6 6-6"})})}),n||(0,x.jsxs)("span",{className:"ribbon-brand",children:[(0,x.jsx)(tn,{name:"wave",size:16}),"\u542C\u6B4C\u6863\u6848"]})]}),(0,x.jsxs)("div",{className:"poster-top-right",children:[(0,x.jsx)("div",{className:"poster-period-tabs",role:"group","aria-label":"\u7EDF\u8BA1\u5468\u671F",children:l2.map(([C,Y])=>(0,x.jsx)("button",{type:"button",className:i.period===C?"active":"","aria-pressed":i.period===C,onClick:()=>dt(ea(C,Date.now())),children:Y},C))}),(0,x.jsxs)("div",{className:"seam-topbar-actions",children:[(0,x.jsx)("button",{type:"button",className:"seam-icon-btn",disabled:f,onClick:()=>O(C=>C+1),"aria-label":"\u5237\u65B0\u7EDF\u8BA1",title:"\u5237\u65B0\u7EDF\u8BA1",children:(0,x.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,x.jsx)("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),(0,x.jsx)("path",{d:"M21 3v6h-6"})]})}),(0,x.jsx)("button",{type:"button",className:"seam-icon-btn","aria-label":"\u8BBE\u7F6E\u4E0E\u5907\u4EFD",title:"\u8BBE\u7F6E\u4E0E\u5907\u4EFD",onClick:()=>kt(!0),children:(0,x.jsx)(tn,{name:"settings",size:14})}),(0,x.jsx)("button",{type:"button",className:"seam-icon-btn","aria-label":"\u6536\u8D77\u4FE1\u606F\u680F",title:"\u6536\u8D77\u4E3A\u4E66\u810A",onClick:()=>S(!0),children:(0,x.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,x.jsx)("path",{d:"m15 18-6-6 6-6"})})})]})]})]}),(0,x.jsxs)("div",{className:"poster-matrix-stage","data-testid":`view-${r}`,children:[(0,x.jsxs)("span",{className:"poster-corners","aria-hidden":"true",children:[(0,x.jsx)("i",{className:"is-tl"}),(0,x.jsx)("i",{className:"is-tr"}),(0,x.jsx)("i",{className:"is-bl"}),(0,x.jsx)("i",{className:"is-br"})]}),(0,x.jsxs)("span",{className:"poster-scrap","aria-hidden":"true",children:[Mi(i)," \xB7 ",za>0?`${za} \u6D3B\u8DC3`:"\u672C\u673A\u6863\u6848"]}),(0,x.jsxs)("div",{className:"poster-matrix-plate",children:[(0,x.jsx)("span",{className:"poster-tape","aria-hidden":"true"}),(0,x.jsxs)("div",{className:"poster-matrix-head",children:[(0,x.jsx)("div",{className:"poster-viz-tabs",role:"tablist","aria-label":"\u53EF\u89C6\u5316\u89C6\u56FE",children:i2.map(([C,Y])=>(0,x.jsx)("button",{type:"button",role:"tab",className:r===C?"active":"","aria-selected":r===C,onClick:()=>s(C),children:Y},C))}),(0,x.jsx)("span",{className:"poster-matrix-tag",children:f?"SYNC\u2026":i.period==="year"?"365\xB7DOT":i.period==="month"?"CAL\xB7DOT":i.period==="week"?"7\xD724":"24H"})]}),b&&(0,x.jsxs)("p",{className:"ribbon-error",role:"alert",children:[b," ",(0,x.jsx)("button",{type:"button",onClick:()=>O(C=>C+1),children:"\u91CD\u8BD5"})]}),u&&!b&&(0,x.jsx)("div",{className:"poster-matrix-body",children:r==="heat"?(0,x.jsx)(v0,{result:u,range:i,onSelect:k}):r==="habits"?(0,x.jsx)(hr,{values:u.habits,onSelect:(C,Y)=>{V([]),B({kind:"records",title:`\u5468${"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u65E5"[C]} ${Y}\u65F6`,query:{...i,filter:{weekday:C,hour:Y}}})}}):r==="river"?(0,x.jsx)(g0,{result:u,range:i,low:Vt,onSelect:k}):(0,x.jsx)(h0,{result:u,onSelect:k})},`${i.start}-${i.period}-${r}`)]})]})]}),(0,x.jsxs)("div",{className:"poster-lower",children:[(0,x.jsxs)("div",{className:"poster-kicker-row",children:[(0,x.jsxs)("div",{className:"poster-kicker",children:[(0,x.jsx)("button",{type:"button","aria-label":"\u4E0A\u4E00\u5468\u671F",onClick:()=>dt(pr(i,-1)),children:"\u2039"}),(0,x.jsxs)("label",{children:[Mi(i),(0,x.jsx)("input",{type:"date","aria-label":"\u9009\u62E9\u7EDF\u8BA1\u65E5\u671F",value:new Date(i.start-new Date(i.start).getTimezoneOffset()*6e4).toISOString().slice(0,10),onChange:C=>{C.target.value&&dt(ea(i.period,+new Date(C.target.value+"T12:00:00")))}})]}),(0,x.jsx)("button",{type:"button","aria-label":"\u4E0B\u4E00\u5468\u671F",onClick:()=>dt(pr(i,1)),children:"\u203A"})]}),!Ei&&(0,x.jsx)("button",{type:"button",className:"poster-now-chip",onClick:()=>dt(ea(i.period,Date.now())),children:"\u56DE\u5230\u672C\u671F"}),(0,x.jsx)("span",{className:"poster-mode-badge",children:a?"SAMPLE":"LOCAL"})]}),(0,x.jsxs)("div",{className:"poster-title-block",children:[(0,x.jsx)("h1",{className:"poster-hero-title",children:r2(fe?.seconds||0)}),(0,x.jsx)("div",{className:"poster-underline","aria-hidden":"true"})]}),(0,x.jsxs)("div",{className:"poster-facts",children:[(0,x.jsxs)("div",{className:"poster-facts-row",children:[(0,x.jsxs)("span",{children:[(0,x.jsx)("strong",{children:fe?.plays||0})," \u6B21\u64AD\u653E"]}),(0,x.jsxs)("span",{children:[(0,x.jsx)("strong",{children:fe?.songs||0})," \u9996\u66F2\u76EE"]}),(0,x.jsxs)("span",{children:[(0,x.jsx)("strong",{children:fe?.artists||0})," \u4F4D\u6B4C\u624B"]})]}),(0,x.jsxs)("div",{className:"poster-facts-row",children:[(0,x.jsxs)("span",{children:[(0,x.jsx)("strong",{children:fe?.albums||0})," \u5F20\u4E13\u8F91"]}),(0,x.jsxs)("span",{title:"\u672C\u671F\u9996\u6B21\u88AB\u6A21\u7EC4\u8BB0\u5F55\u7684\u6B4C\u66F2\u5360\u6BD4",children:["\u65B0\u9047\u89C1 ",(0,x.jsxs)("strong",{children:[Math.round((fe?.newShare||0)*100),"%"]})]}),(0,x.jsxs)("span",{title:"\u6700\u5E38\u542C\u6B4C\u66F2\u5360\u672C\u671F\u542C\u6B4C\u65F6\u957F\u7684\u6BD4\u4F8B",children:["\u5934\u90E8 ",(0,x.jsxs)("strong",{children:[Math.round((fe?.topShare||0)*100),"%"]})]})]})]}),!f&&!b&&!Gt.length&&(0,x.jsx)("div",{className:"seam-empty-callout",children:v?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("p",{children:["\u672A\u627E\u5230\u300C",v,"\u300D"]}),(0,x.jsx)("div",{className:"seam-empty-actions",children:(0,x.jsx)("button",{type:"button",onClick:()=>w(""),children:"\u6E05\u9664\u7B5B\u9009"})})]}):Ei?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("p",{children:[(0,x.jsxs)("strong",{children:[Mi(i),"\u6682\u65E0\u65B0\u8BB0\u5F55\u3002"]}),Ci&&u?.firstRecorded?`\u672C\u673A\u5386\u53F2\u5B8C\u597D\uFF08\u59CB\u4E8E ${new Date(u.firstRecorded).toLocaleDateString("zh-CN")}\uFF09\u3002`:"\u64AD\u653E\u97F3\u4E50\u540E\u81EA\u52A8\u5F00\u59CB\u8BB0\u5F55\u3002"]}),Ci&&(0,x.jsxs)("div",{className:"seam-empty-actions",children:[(0,x.jsx)("button",{type:"button",onClick:()=>dt(pr(i,-1)),children:"\u67E5\u770B\u4E0A\u4E00\u5468\u671F"}),i.period!=="year"&&(0,x.jsx)("button",{type:"button",onClick:()=>dt(ea("year",Date.now())),children:"\u67E5\u770B\u5168\u5E74"})]})]}):(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("p",{children:[Mi(i),"\u6682\u65E0\u8BB0\u5F55\u3002"]}),(0,x.jsx)("div",{className:"seam-empty-actions",children:(0,x.jsx)("button",{type:"button",onClick:()=>dt(ea(i.period,Date.now())),children:"\u56DE\u5230\u672C\u671F"})})]})}),(0,x.jsxs)("div",{className:"poster-bottom-controls",children:[(0,x.jsxs)("div",{className:"seam-wall-row",children:[(0,x.jsx)("div",{className:"ribbon-entities",role:"group","aria-label":"\u5C01\u9762\u5899\u7EF4\u5EA6",children:[["songs","\u6B4C\u66F2"],["artists","\u6B4C\u624B"],["albums","\u4E13\u8F91"]].map(([C,Y])=>(0,x.jsx)("button",{type:"button",className:c===C?"active":"",onClick:()=>m(C),children:Y},C))}),(0,x.jsx)(vr,{label:"\u6392\u884C\u699C\u6392\u5E8F",value:h,onChange:d,options:[{value:"plays",label:"\u6309\u64AD\u653E\u6B21\u6570"},{value:"seconds",label:"\u6309\u542C\u6B4C\u65F6\u957F"}]})]}),(0,x.jsxs)("label",{className:"seam-search",children:[(0,x.jsx)(tn,{name:"search",size:12}),(0,x.jsx)("input",{value:v,"aria-label":"\u641C\u7D22\u6392\u884C",placeholder:`\u8FC7\u6EE4\u5C01\u9762\u5899\uFF08${Gt.length} \u9879\uFF09`,onChange:C=>w(C.target.value)}),v&&(0,x.jsx)("button",{type:"button",className:"seam-search-clear","aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>w(""),children:"\xD7"})]}),(0,x.jsxs)("div",{className:"seam-play-row",lang:"zh-CN",children:[(0,x.jsxs)("button",{type:"button",className:"seam-btn-primary",disabled:xt||!Gt.length,onClick:()=>void Z(Gt[0]?.songKeys[0]),"aria-label":"\u64AD\u653E\u5F53\u524D\u699C\u5355",children:[(0,x.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,x.jsx)("path",{d:"M4 2.5 13 8l-9 5.5Z",fill:"currentColor"})}),(0,x.jsx)("span",{children:"\u64AD\u653E\u5168\u90E8"})]}),(0,x.jsxs)("button",{type:"button",className:"seam-btn-secondary",disabled:xt||!u?.songs.length,onClick:()=>void H(u.songs.slice(0,20).map(C=>C.key),"queue"),"aria-label":"\u70ED\u95E8\u52A0\u5165\u961F\u5217",children:[(0,x.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,x.jsx)("path",{d:"M8 2.5v11M2.5 8h11",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round"})}),(0,x.jsx)("span",{children:"\u52A0\u5165\u961F\u5217"})]})]}),(0,x.jsxs)("footer",{className:"seam-foot",children:[(0,x.jsx)("span",{children:u?.firstRecorded?`\u59CB\u4E8E ${new Date(u.firstRecorded).toLocaleDateString("zh-CN")}`:"\u4ECE\u542F\u7528\u4E4B\u65E5\u5F00\u59CB\u79EF\u7D2F"}),(0,x.jsx)("span",{children:"\u70B9\u51FB\u70B9\u9635\u56DE\u770B \xB7 \u62D6\u52A8\u63A2\u7D22\u5168\u5899"})]})]})]})]})]})}),L&&(0,x.jsx)(E0,{detail:L,service:t,onClose:()=>{B(null),V([])},onBack:I.length?()=>{B(I.at(-1)),V(C=>C.slice(0,-1))}:void 0,onSong:C=>{V(Y=>[...Y,L]),B({kind:"song",key:C.key,title:C.name,query:i})}},`${L.kind}-${L.key||L.title}`),Xt&&(0,x.jsxs)(yl,{title:"\u8BBE\u7F6E\u4E0E\u5907\u4EFD",onClose:()=>{kt(!1),U(null)},className:"settings-sheet",children:[(0,x.jsxs)("label",{className:"setting-row",children:[(0,x.jsxs)("span",{children:[(0,x.jsx)("strong",{children:"\u4F4E\u6027\u80FD\u6A21\u5F0F"}),(0,x.jsx)("small",{children:"\u5173\u95ED\u5C01\u9762\u5899\u503E\u659C\u3001\u6301\u7EED\u6D41\u52A8\u4E0E\u590D\u6742\u8FC7\u6E21\uFF0C\u4FDD\u7559\u5B8C\u6574\u70B9\u9635\u70ED\u529B\u56FE\u6570\u636E\u4E0E\u4EA4\u4E92\u3002"})]}),(0,x.jsx)("input",{type:"checkbox",checked:R,onChange:async C=>{try{let Y=await t.settings({lowPerformance:C.target.checked});q(Y.lowPerformance)}catch(Y){zt(String(Y))}}})]}),Q&&(0,x.jsx)("p",{className:"muted",children:"\u5F53\u524D\u9075\u5FAA\u7CFB\u7EDF\u51CF\u5C11\u52A8\u6001\u8BBE\u7F6E\u3002"}),(0,x.jsxs)("div",{className:"settings-group",children:[(0,x.jsx)("h3",{children:"\u5907\u4EFD\u4E0E\u8FC1\u79FB"}),(0,x.jsx)("p",{children:"\u539F\u59CB\u8BB0\u5F55\u4EC5\u4FDD\u5B58\u5728\u672C\u673A\u3002\u5BFC\u5165\u53EA\u8865\u5145\u65B0\u8BB0\u5F55\uFF0C\u4E0D\u8986\u76D6\u5DF2\u6709\u8BB0\u5F55\u3002"}),(0,x.jsxs)("div",{className:"button-row",children:[(0,x.jsx)("button",{type:"button",onClick:ot,disabled:xt,children:"\u5BFC\u51FA\u5907\u4EFD"}),(0,x.jsx)("button",{type:"button",onClick:()=>X.current?.click(),disabled:xt,children:"\u5BFC\u5165\u5907\u4EFD"}),(0,x.jsx)("input",{ref:X,type:"file",accept:".json",hidden:!0,onChange:async C=>{let Y=C.target.files?.[0];if(Y){if(Y.size>50*1024*1024){zt("\u5907\u4EFD\u4E0D\u80FD\u8D85\u8FC750 MiB");return}U(await Y.text()),C.target.value=""}}})]}),_&&(0,x.jsxs)("div",{className:"import-confirm",children:[(0,x.jsx)("p",{children:"\u786E\u8BA4\u5408\u5E76\u6240\u9009\u5907\u4EFD\uFF1F\u91CD\u590D\u8BB0\u5F55\u4F1A\u8DF3\u8FC7\u3002"}),(0,x.jsx)("button",{type:"button",onClick:Rt,disabled:xt,children:"\u786E\u8BA4\u5408\u5E76"}),(0,x.jsx)("button",{type:"button",onClick:()=>U(null),children:"\u53D6\u6D88"})]})]}),(0,x.jsxs)("div",{className:"settings-group",children:[(0,x.jsx)("h3",{children:"\u7EDF\u8BA1\u3001\u5C01\u9762\u4E0E\u64AD\u653E"}),(0,x.jsx)("p",{children:"\u5B9E\u9645\u542C\u6EE130\u79D2\u6216\u6B4C\u66F2\u4E00\u534A\u65F6\u957F\u4E2D\u7684\u8F83\u5C0F\u503C\u8BA1\u4E00\u6B21\uFF1B\u8FBE\u523090%\u6309\u6574\u9996\u8BA1\u65F6\u3002\u62D6\u52A8\u4E0D\u8D21\u732E\u65F6\u957F\uFF0C\u9759\u97F3\u64AD\u653E\u4ECD\u8BB0\u5F55\u3002"}),(0,x.jsx)("p",{children:"\u5C01\u9762\u5728\u64AD\u653E\u9875\u53EF\u8BFB\u53D6\u65F6\u81EA\u52A8\u7F13\u5B58\u5728\u672C\u673A\uFF0C\u4E5F\u53EF\u5728\u5355\u66F2\u8F68\u8FF9\u4E2D\u8865\u5145\u3002\u7A97\u683C\u64AD\u653E\u4F7F\u7528\u672C\u6B21 Folia \u4F1A\u8BDD\u4E2D\u53EF\u89E3\u6790\u7684\u6B4C\u66F2\uFF1B\u5386\u53F2\u8BB0\u5F55\u4E0D\u4F1A\u4FDD\u5B58\u4E34\u65F6\u64AD\u653E\u53E5\u67C4\u3002"})]})]}),Et&&(0,x.jsxs)("div",{className:"toast canvas-toast",role:"status",children:[(0,x.jsx)("span",{children:Et}),(0,x.jsx)("button",{type:"button","aria-label":"\u5173\u95ED\u63D0\u793A",onClick:()=>zt(""),children:"\xD7"})]})]})}var Ee=nt(Ae(),1);function fu(t,e){if(e==="songs")return t.map(n=>({key:n.id,name:n.name,subtitle:n.artists,plays:n.plays,songs:[n]}));let a=new Map;for(let n of t){let l=e==="artists"?n.artistItems?.length?n.artistItems:n.artists.split(" / ").filter(Boolean).map(i=>({id:i,name:i})):[{id:n.albumId||`${n.album}|${n.artists}`,name:n.album||"\u672A\u77E5\u4E13\u8F91"}];for(let i of new Map(l.map(o=>[o.id,o])).values()){let o=`${e}:${i.id}`,r=a.get(o);r||(r={key:o,name:i.name,subtitle:"",plays:0,songs:[]},a.set(o,r)),r.plays+=n.plays,r.songs.push(n)}}return[...a.values()].sort((n,l)=>l.plays-n.plays).map(n=>({...n,subtitle:`${n.songs.length} \u9996\u699C\u5185\u6B4C\u66F2 \xB7 \u6C47\u603B\u8D21\u732E`}))}function A0(t,e){if(e?.type!==void 0&&e.type!==t)throw new Error("\u5E73\u53F0\u62A5\u544A\u5468\u671F\u4E0E\u8BF7\u6C42\u4E0D\u4E00\u81F4\uFF0C\u4FDD\u7559\u4E0A\u6B21\u7ED3\u679C");if(!e||typeof e!="object"||Array.isArray(e))return;if(t==="total")return typeof e.totalDuration=="number"&&Number.isFinite(e.totalDuration)&&e.totalDuration>=0?{path:"data.totalDuration",unit:"seconds"}:void 0;let a=e.listenTimeDistributionBlock;if(!(!a||typeof a!="object"||Array.isArray(a))){if(a.blockType!==void 0&&(typeof a.blockType!="string"||!a.blockType.startsWith("LISTEN_TIME_DISTRIBUTION")))throw new Error("\u5E73\u53F0\u65F6\u957F\u62A5\u544A\u7ED3\u6784\u53D8\u5316\uFF0C\u4FDD\u7559\u4E0A\u6B21\u7ED3\u679C");if(typeof a.playDuration=="number"&&Number.isFinite(a.playDuration)&&a.playDuration>=0)return{path:"data.listenTimeDistributionBlock.playDuration",unit:"minutes"}}}function N0(t,e){let a=t==="total"?"data.totalDuration":"data.listenTimeDistributionBlock.playDuration",n=e.filter(i=>Number.isFinite(i.value)&&i.value>=0),l=n.filter(i=>i.path===a);return l.length?l:n.filter(i=>/^data\.(?:duration|listenTime|listenDuration|durationSeconds|durationMinutes|durationMilliseconds|exampleSeconds)$/.test(i.path))}function D0(t,e){return e?{path:e,unit:t?.path===e?t.unit:null}:void 0}var y=nt(Ot(),1),Ti={total:"\u7D2F\u8BA1\u6536\u542C",week:"\u672C\u5468\u6536\u542C",month:"\u672C\u6708\u6536\u542C"};function O0({service:t,theme:e,sourceControl:a,preview:n,low:l,onBack:i}){let[o,r]=(0,Ee.useState)(null),[s,c]=pe("cloud.scope","week"),[m,h]=pe("cloud.search",""),[d,v]=pe("cloud.kind","songs"),[w,A]=pe("cloud.seam.collapsed",!1),[S,u]=(0,Ee.useState)(!1),[p,f]=(0,Ee.useState)(null),[g,b]=(0,Ee.useState)(!1),[T,E]=(0,Ee.useState)(""),[O,R]=(0,Ee.useState)(null),q=(0,Ee.useRef)(null),Q=l||e.animationIntensity==="none"||typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,D=(0,Ee.useRef)(!0),L=(0,Ee.useRef)(0);(0,Ee.useEffect)(()=>{D.current=!0;let _,U=X=>{D.current&&(_!==X.config.accountKey&&R(null),_=X.config.accountKey,r(X),f(X.config))},Mt=t.subscribe?.(U);return t.state().then(U).catch(X=>{D.current&&E(X instanceof Error?X.message:"\u64CD\u4F5C\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5")}),()=>{D.current=!1,L.current++,Mt?.()}},[t]);let B=async _=>{let U=++L.current;b(!0),E("");try{let Mt=await _();D.current&&U===L.current&&(r(Mt),f(Mt.config))}catch(Mt){if(D.current&&U===L.current){E(Mt instanceof Error?Mt.message:"\u64CD\u4F5C\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5");try{let X=await t.state();D.current&&U===L.current&&(r(X),f(X.config))}catch{}}}finally{D.current&&U===L.current&&b(!1)}},I=o?.ranks[s],V=fu(I?.songs||[],d).filter(_=>`${_.name} ${_.subtitle}`.toLocaleLowerCase().includes(m.toLocaleLowerCase())),Xt=I?.songs.reduce((_,U)=>_+U.plays,0)||0,kt=Math.max(1,...["total","week","month"].map(_=>o?.reports[_]?.seconds||0)),Et={"--bg":e.backgroundColor,"--ink":e.primaryColor,"--muted":e.secondaryColor,"--accent":e.accentColor,"--folium-accent":e.accentColor,"--folium-font":e.fontStack||e.fontFamily||"'Segoe UI','Microsoft YaHei',sans-serif"},zt=()=>{f(o?.config||null),u(!0)},xt=async _=>{if(!g){b(!0),E("");try{if(!t.play)throw new Error("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u64AD\u653E");let U=await t.play((I?.songs||[]).filter(Mt=>V.some(X=>X.songs.some(ut=>ut.id===Mt.id))),_);D.current&&E(`${U.preview?"\u793A\u4F8B\u6A21\u5F0F \xB7 ":""}\u5DF2\u64AD\u653E\u5E76\u6392\u961F ${U.added} \u9996${U.missing?`\uFF0C${U.missing} \u9996\u4E0D\u5728\u5F53\u524D\u4F1A\u8BDD\u4E2D\uFF0C\u672A\u52A0\u5165`:""}\uFF1B\u539F\u961F\u5217\u4FDD\u7559`)}catch(U){D.current&&E(U instanceof Error?U.message:"\u64CD\u4F5C\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5")}finally{D.current&&b(!1)}}},Pt=_=>{R(null),xt(_)};return(0,y.jsxs)("div",{className:`archive-root dense-mode cloud-mode ${e.isDaylight?"daylight":"night"} ${Q?"low-motion":""}`,style:Et,children:[(0,y.jsx)(Sr,{reduced:Q,ref:q,count:V.length,identity:`${s}-${d}-${m}`,label:"\u7F51\u6613\u4E91\u542C\u6B4C\u6863\u6848\u503E\u659C\u5BC6\u94FA\u5C01\u9762\u5899",seamTitle:"\u7F51\u6613\u4E91\u6863\u6848",seamSubtitle:s==="week"?"\u6700\u8FD1\u4E00\u5468":"\u6240\u6709\u65F6\u95F4",collapsed:w,onCollapsedChange:A,render:(_,U,Mt)=>{let X=V[_],ut=X.songs[0],dt=d==="songs",Gt=String(_+1).padStart(2,"0");return(0,y.jsxs)("article",{className:`cover-window cover-window-${_} ${ut.cover?"with-art":"missing-art"} ${U?"is-expanded":""}`,children:[(0,y.jsxs)("button",{type:"button",className:"window-primary","aria-label":`${U?"\u6536\u8D77\u805A\u7126":"\u805A\u7126"} ${X.name}`,onClick:Mt,children:[(0,y.jsx)("span",{className:"window-art",children:n&&ut.previewArt?(0,y.jsx)(kn,{art:ut.previewArt}):ut.cover?(0,y.jsx)("img",{className:"art-image",src:ut.cover,alt:"",loading:"lazy",draggable:!1,onError:fe=>{fe.currentTarget.style.display="none"}}):(0,y.jsxs)("span",{className:"no-cover",children:[(0,y.jsx)("b",{children:X.name.slice(0,1)}),(0,y.jsx)("small",{children:"\u6682\u65E0\u5C01\u9762"})]})}),(0,y.jsx)("span",{className:"window-tint","aria-hidden":"true"}),(0,y.jsx)("span",{className:"window-shade","aria-hidden":"true"}),(0,y.jsx)("span",{className:"window-rank",children:U?`${Gt} \xB7 ${X.plays}\u6B21\u64AD\u653E`:Gt}),(0,y.jsxs)("span",{className:"window-copy",children:[(0,y.jsx)("strong",{children:X.name}),(0,y.jsx)("span",{children:X.subtitle}),(0,y.jsxs)("span",{className:"window-facts",children:[(0,y.jsxs)("b",{children:[X.plays,"\u6B21"]}),(0,y.jsx)("i",{}),(0,y.jsx)("span",{children:dt?ut.album||"\u7F51\u6613\u4E91\u97F3\u4E50":`${X.songs.length}\u9996\u5165\u699C`})]})]})]}),(0,y.jsxs)("span",{className:"window-actions",children:[(0,y.jsxs)("button",{type:"button",className:"is-primary-action","aria-label":`\u64AD\u653E\u699C\u5355\uFF0C\u4ECE ${X.name} \u5F00\u59CB`,onClick:()=>void xt(ut.id),children:[(0,y.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,y.jsx)("path",{d:"M4 2.5 13 8l-9 5.5Z",fill:"currentColor"})}),(0,y.jsx)("span",{children:"\u64AD\u653E"})]}),(0,y.jsxs)("button",{type:"button",onClick:()=>R(X),title:"\u67E5\u770B\u8BE6\u60C5","aria-label":`\u67E5\u770B ${X.name}`,children:[(0,y.jsx)("svg",{width:"13",height:"13",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,y.jsx)("path",{d:"M4.5 11.5 11.5 4.5M6 4.5h5.5V10",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,y.jsx)("span",{children:"\u8D21\u732E"})]})]})]},X.key)},children:(0,y.jsxs)("section",{className:"archive-poster","aria-label":"\u7F51\u6613\u4E91\u542C\u6B4C\u6863\u6848\u6D77\u62A5",children:[(0,y.jsxs)("div",{className:"poster-ground","aria-hidden":"true",children:[(0,y.jsx)("div",{className:"poster-paper"}),(0,y.jsx)("div",{className:"poster-hatch"}),(0,y.jsx)("div",{className:"poster-dots"}),(0,y.jsx)("div",{className:"poster-ghost",children:s==="week"?"7D":"\u221E"})]}),(0,y.jsxs)("div",{className:"poster-ui",children:[(0,y.jsxs)("div",{className:"poster-upper",children:[(0,y.jsxs)("header",{className:"poster-topbar",children:[(0,y.jsxs)("div",{className:"poster-top-left",children:[i&&(0,y.jsx)("button",{type:"button",className:"poster-back-btn",onClick:i,"aria-label":"\u8FD4\u56DE Folia \u4E66\u5E93",title:"\u8FD4\u56DE\u4E66\u5E93",children:(0,y.jsx)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,y.jsx)("path",{d:"m15 18-6-6 6-6"})})}),a]}),(0,y.jsxs)("div",{className:"poster-top-right",children:[(0,y.jsx)("div",{className:"poster-period-tabs",role:"group","aria-label":"\u699C\u5355\u8303\u56F4",children:[["week","\u672C\u5468"],["all","\u603B\u699C"]].map(([_,U])=>(0,y.jsx)("button",{type:"button",className:s===_?"active":"","aria-pressed":s===_,onClick:()=>c(_),children:U},_))}),(0,y.jsxs)("div",{className:"seam-topbar-actions",children:[(0,y.jsx)("button",{type:"button",className:"seam-icon-btn",disabled:g,onClick:()=>void B(()=>t.connect()),"aria-label":"\u5237\u65B0 Folia \u767B\u5F55\u72B6\u6001",title:"\u5237\u65B0\u767B\u5F55\u72B6\u6001",children:(0,y.jsxs)("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,y.jsx)("path",{d:"M21 12a9 9 0 1 1-2.64-6.36"}),(0,y.jsx)("path",{d:"M21 3v6h-6"})]})}),(0,y.jsx)("button",{type:"button",className:"seam-icon-btn","aria-label":"\u7F51\u6613\u4E91\u8FDE\u63A5\u8BBE\u7F6E",title:"\u8FDE\u63A5\u4E0E\u5B57\u6BB5\u8BBE\u7F6E",onClick:zt,children:(0,y.jsx)(tn,{name:"settings",size:14})}),(0,y.jsx)("button",{type:"button",className:"seam-icon-btn","aria-label":"\u6536\u8D77\u4FE1\u606F\u680F",title:"\u6536\u8D77\u4E3A\u4E66\u810A",onClick:()=>A(!0),children:(0,y.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,y.jsx)("path",{d:"m15 18-6-6 6-6"})})})]})]})]}),(0,y.jsxs)("div",{className:"poster-matrix-stage",children:[(0,y.jsxs)("span",{className:"poster-corners","aria-hidden":"true",children:[(0,y.jsx)("i",{className:"is-tl"}),(0,y.jsx)("i",{className:"is-tr"}),(0,y.jsx)("i",{className:"is-bl"}),(0,y.jsx)("i",{className:"is-br"})]}),(0,y.jsxs)("span",{className:"poster-scrap","aria-hidden":"true",children:["\u7F51\u6613\u4E91 \xB7 ",n?"\u793A\u4F8B\u5FEB\u7167":o?.nickname||"\u5F85\u8FDE\u63A5"]}),(0,y.jsxs)("div",{className:"poster-matrix-plate",children:[(0,y.jsx)("span",{className:"poster-tape","aria-hidden":"true"}),(0,y.jsxs)("div",{className:"poster-matrix-head",children:[(0,y.jsx)("span",{className:"poster-plate-title",children:"\u4E91\u7AEF\u65F6\u957F\u62A5\u544A"}),(0,y.jsx)("button",{type:"button",className:"poster-plate-action",disabled:g||!o,onClick:()=>void B(()=>t.reports()),children:g?"\u540C\u6B65\u4E2D\u2026":"\u540C\u6B65\u62A5\u544A \u21BB"})]}),(0,y.jsx)("div",{className:"cloud-report-list",children:["total","week","month"].map(_=>{let U=o?.reports[_],Mt=U?.seconds?Math.max(8,Math.round(Math.log1p(U.seconds)/Math.log1p(kt)*100)):0;return(0,y.jsxs)("div",{className:"cloud-report-item",children:[(0,y.jsxs)("div",{className:"cloud-report-top",children:[(0,y.jsxs)("div",{children:[(0,y.jsx)("p",{children:Ti[_]}),(0,y.jsx)("span",{children:U?.periodStart&&U?.periodEnd?`${new Date(U.periodStart).toLocaleDateString("zh-CN")}\u2014${new Date(U.periodEnd).toLocaleDateString("zh-CN")}`:U?.seconds!=null?`\u540C\u6B65\u4E8E ${new Date(U.syncedAt).toLocaleDateString("zh-CN")}`:U?.fields.length?"\u9700\u6838\u5BF9\u65F6\u957F\u5B57\u6BB5":"\u7B49\u5F85\u5E73\u53F0\u62A5\u544A"})]}),(0,y.jsxs)("div",{className:"cloud-report-val",children:[(0,y.jsx)("strong",{children:U?.seconds!=null?St(U.seconds):U?.fields.length?"\u5F85\u786E\u8BA4":"\u2014"}),!!U?.fields.length&&(0,y.jsx)("button",{type:"button",onClick:zt,children:"\u6838\u5BF9\u5B57\u6BB5"})]})]}),(0,y.jsx)("div",{className:"cloud-dot-meter","aria-hidden":"true",children:Array.from({length:18},(X,ut)=>(0,y.jsx)("i",{className:Mt>ut/18*100?"is-lit":""},ut))}),U?.error&&(0,y.jsx)("p",{className:"cloud-report-error",children:U.error})]},_)})})]})]})]}),(0,y.jsxs)("div",{className:"poster-lower",children:[(0,y.jsxs)("div",{className:"poster-kicker-row",children:[(0,y.jsx)("div",{className:"poster-kicker is-static",children:(0,y.jsx)("span",{children:s==="week"?"\u6700\u8FD1\u4E00\u5468 \xB7 \u7F51\u6613\u4E91":"\u6240\u6709\u65F6\u95F4 \xB7 \u7F51\u6613\u4E91"})}),(0,y.jsx)("span",{className:"poster-mode-badge",children:n?"SAMPLE":o?.nickname||"CLOUD"})]}),(0,y.jsxs)("div",{className:"poster-title-block",children:[(0,y.jsxs)("h1",{className:"poster-hero-title",children:[(0,y.jsx)("span",{className:"poster-num-main",children:I?Xt:"\u2014"}),(0,y.jsx)("small",{children:"\u699C\u5185\u64AD\u653E"})]}),(0,y.jsx)("div",{className:"poster-underline","aria-hidden":"true"})]}),(0,y.jsxs)("div",{className:"poster-facts",children:[(0,y.jsxs)("div",{className:"poster-facts-row",children:[(0,y.jsxs)("span",{children:[(0,y.jsx)("strong",{children:I?.songs.length??"\u2014"})," \u9996\u5165\u699C"]}),(0,y.jsxs)("span",{children:[(0,y.jsx)("strong",{children:I?fu(I.songs,"artists").length:"\u2014"})," \u4F4D\u6B4C\u624B"]})]}),(0,y.jsxs)("div",{className:"poster-facts-row",children:[(0,y.jsx)("span",{children:o?.loggedIn?"\u5DF2\u9A8C\u8BC1\u767B\u5F55":"\u5F85\u540C\u6B65\u9A8C\u8BC1"}),I&&(0,y.jsxs)("span",{children:["\u66F4\u65B0 ",new Date(I.syncedAt).toLocaleDateString("zh-CN")]})]})]}),T&&(0,y.jsx)("p",{className:"ribbon-error",role:"status",children:T}),g&&t.cancel&&(0,y.jsx)("button",{type:"button",className:"cloud-cancel",onClick:()=>t.cancel?.(),children:"\u53D6\u6D88\u540C\u6B65"}),!V.length&&(0,y.jsx)("div",{className:"seam-empty-callout",children:(0,y.jsxs)("p",{children:[(0,y.jsx)("strong",{children:m?`\u672A\u627E\u5230\u300C${m}\u300D`:I?"\u5F53\u524D\u699C\u5355\u6682\u65E0\u6B4C\u66F2":"\u5C1A\u672A\u540C\u6B65\u7F51\u6613\u4E91\u699C\u5355"}),m?" \u8BD5\u8BD5\u66F4\u6362\u5173\u952E\u8BCD\u3002":I?" \u5E73\u53F0\u8FD4\u56DE\u7A7A\u699C\uFF0C\u4E0D\u4EE3\u8868\u4ECE\u672A\u542C\u6B4C\u3002":" \u5728 Folia \u767B\u5F55\u7F51\u6613\u4E91\u540E\u70B9\u51FB\u4E0B\u65B9\u540C\u6B65\u3002"]})}),(0,y.jsxs)("div",{className:"poster-bottom-controls",children:[(0,y.jsxs)("div",{className:"seam-wall-row",children:[(0,y.jsx)("div",{className:"ribbon-entities",role:"group","aria-label":"\u4E91\u7AEF\u5C01\u9762\u5899\u7EF4\u5EA6",children:[["songs","\u6B4C\u66F2"],["artists","\u6B4C\u624B"],["albums","\u4E13\u8F91"]].map(([_,U])=>(0,y.jsx)("button",{type:"button",className:d===_?"active":"",onClick:()=>v(_),children:U},_))}),(0,y.jsx)("span",{className:"cloud-sync-label",children:I?`${V.length} \u9879`:"\u672A\u540C\u6B65"})]}),(0,y.jsxs)("label",{className:"seam-search",children:[(0,y.jsx)(tn,{name:"search",size:12}),(0,y.jsx)("input",{"aria-label":"\u641C\u7D22\u7F51\u6613\u4E91\u6392\u884C",placeholder:`\u8FC7\u6EE4\u4E91\u7AEF\u5C01\u9762\u5899\uFF08${V.length} \u9879\uFF09`,value:m,onChange:_=>h(_.target.value)}),m&&(0,y.jsx)("button",{type:"button",className:"seam-search-clear","aria-label":"\u6E05\u9664\u641C\u7D22",onClick:()=>h(""),children:"\xD7"})]}),(0,y.jsxs)("div",{className:"seam-play-row",lang:"zh-CN",children:[(0,y.jsx)("button",{type:"button",className:"seam-btn-primary",disabled:g||!o,onClick:()=>void B(()=>t.sync(s)),children:(0,y.jsx)("span",{children:g?"\u540C\u6B65\u4E2D\u2026":"\u540C\u6B65\u5F53\u524D\u699C\u5355"})}),(0,y.jsx)("button",{type:"button",className:"seam-btn-secondary",disabled:g||!V.length,onClick:()=>void xt(V[0].songs[0].id),children:(0,y.jsx)("span",{children:"\u64AD\u653E\u699C\u9996"})})]}),(0,y.jsxs)("footer",{className:"seam-foot",children:[(0,y.jsx)("span",{children:"\u7ECF Folia \u5B98\u65B9\u53D7\u63A7\u63A5\u53E3\u8BFB\u53D6"}),(0,y.jsx)("span",{children:"\u4E0E\u672C\u673A\u6863\u6848\u9694\u79BB\u4FDD\u5B58"})]})]})]})]})]})}),O&&(0,y.jsxs)(yl,{title:O.name+" \xB7 \u699C\u5185\u6B4C\u66F2\u8D21\u732E",onClose:()=>R(null),children:[(0,y.jsx)("p",{className:"cloud-intro",children:"\u4EC5\u6C47\u603B\u672C\u6B21\u53D6\u5F97\u7684\u7F51\u6613\u4E91\u699C\u5355\u6B4C\u66F2\uFF1B\u5408\u5531\u5206\u522B\u5F52\u5C5E\u5404\u4F4D\u6B4C\u624B\u3002"}),(0,y.jsx)("div",{className:"cloud-contributions",children:O.songs.map(_=>(0,y.jsxs)("button",{type:"button",onClick:()=>Pt(_.id),children:[(0,y.jsxs)("span",{children:[_.name,(0,y.jsx)("small",{children:_.artists})]}),(0,y.jsxs)("strong",{children:[_.plays," \u6B21 \u2197"]})]},_.id))})]}),S&&(0,y.jsxs)(yl,{title:"\u7F51\u6613\u4E91\u8FDE\u63A5\u4E0E\u62A5\u544A",className:"settings-sheet cloud-settings",onClose:()=>u(!1),children:[(0,y.jsxs)("div",{className:"cloud-intro",children:[(0,y.jsx)("h3",{children:"\u6CBF\u7528 Folia \u7684\u7F51\u6613\u4E91\u767B\u5F55"}),(0,y.jsx)("p",{children:"\u5148\u5728 Folia \u9996\u9875\u767B\u5F55\u7F51\u6613\u4E91\uFF0C\u518D\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u786E\u8BA4\u8D26\u53F7\u3002\u65E0\u9700\u989D\u5916\u670D\u52A1\u6216\u518D\u6B21\u626B\u7801\u3002\u8FD9\u91CC\u53EA\u8BFB\u53D6\u5F53\u524D\u4F1A\u8BDD\uFF0C\u4E0D\u66F4\u6539 Folia \u7684\u767B\u5F55\u72B6\u6001\u3002"}),(0,y.jsxs)("p",{children:["\u5F53\u524D\u8D26\u53F7\uFF1A",o?.nickname||"\u5C1A\u672A\u786E\u8BA4"]}),(0,y.jsx)("button",{type:"button",disabled:g,onClick:()=>void B(()=>t.connect()),children:g?"\u8BFB\u53D6\u4E2D\u2026":"\u5237\u65B0 Folia \u767B\u5F55\u72B6\u6001"})]}),T&&(0,y.jsx)("p",{role:"alert",className:"ribbon-error",children:T}),(0,y.jsxs)("details",{className:"cloud-help",children:[(0,y.jsx)("summary",{children:"\u8FDE\u63A5\u65B9\u5F0F\u4E0E\u517C\u5BB9\u6027"}),(0,y.jsx)("p",{children:"\u901A\u8FC7\u5B98\u65B9\u8D26\u53F7\u63A5\u53E3\u548C\u5B9E\u9A8C\u6027\u5E73\u53F0\u8BFB\u53D6\u63A5\u53E3\u63A5\u5165\uFF0C\u4EC5\u7533\u8BF7\u7F51\u6613\u4E91\u8BFB\u53D6\u6743\u9650\u3002\u51ED\u636E\u7531\u5BBF\u4E3B\u7BA1\u7406\uFF1B\u6A21\u7EC4\u4E0D\u63A5\u89E6 Cookie\u3001Token \u6216\u672C\u673A\u7AEF\u53E3\u3002\u672C\u7248\u652F\u6301 Folium 2\uFF08Folia >=0.8.0\uFF09\u53CA Folium 1.7+\u3002\u8BF7\u6C42\u652F\u6301\u8D85\u65F6\u548C\u53D6\u6D88\uFF1B\u6362\u53F7\u4F1A\u6E05\u9664\u65E7\u8D26\u53F7\u4E91\u7AEF\u5FEB\u7167\u3002\u5B9E\u9A8C\u63A5\u53E3\u8FD4\u56DE\u7ED3\u6784\u53EF\u80FD\u968F Folia \u66F4\u65B0\u53D8\u5316\u3002"})]}),t.clear&&(0,y.jsxs)("div",{className:"cloud-help",children:[(0,y.jsx)("button",{type:"button",disabled:g,onClick:()=>void B(()=>t.clear()),children:"\u6E05\u9664\u7F51\u6613\u4E91\u5FEB\u7167\uFF08\u4E0D\u5F71\u54CD\u672C\u673A\u6863\u6848\uFF09"}),(0,y.jsx)("p",{children:"\u4EC5\u6E05\u9664\u6A21\u7EC4\u4FDD\u5B58\u7684\u4E91\u7AEF\u699C\u5355\u3001\u62A5\u544A\u548C\u5355\u4F4D\u6620\u5C04\uFF0C\u4E0D\u4F1A\u9000\u51FA Folia \u7684\u7F51\u6613\u4E91\u767B\u5F55\u3002"})]}),p&&["total","week","month"].some(_=>o?.reports[_]?.fields.length)&&(0,y.jsxs)("details",{className:"cloud-help",open:!0,children:[(0,y.jsx)("summary",{children:"\u65F6\u957F\u62A5\u544A\u5B57\u6BB5\u4E0E\u5355\u4F4D"}),(0,y.jsx)("p",{children:"\u5DF2\u6838\u5BF9\u7684\u4E3B\u65F6\u957F\u5B57\u6BB5\u9ED8\u8BA4\u91C7\u7528\u7D2F\u8BA1\u201C\u79D2\u201D\u3001\u5468\uFF0F\u6708\u201C\u5206\u949F\u201D\u3002\u624B\u52A8\u8BBE\u7F6E\u4F18\u5148\uFF1B\u5207\u6362\u5B57\u6BB5\u9700\u91CD\u65B0\u9009\u62E9\u5355\u4F4D\u3002\u65F6\u95F4\u6233\u3001\u5929\u6570\u3001\u6B21\u6570\u548C\u7761\u7720\u5206\u9879\u4E0D\u4EE3\u66FF\u603B\u65F6\u957F\uFF0C\u672A\u77E5\u5B57\u6BB5\u4E0D\u731C\u5355\u4F4D\u3002"}),["total","week","month"].map(_=>{let U=o?.reports[_];if(!U?.fields.length)return null;let Mt=N0(_,U.fields),X=p.mappings[_];if(!Mt.length)return(0,y.jsxs)("div",{className:"cloud-mapping",children:[(0,y.jsx)("strong",{children:Ti[_]}),(0,y.jsx)("p",{children:"\u5E73\u53F0\u672A\u8FD4\u56DE\u53EF\u8BC6\u522B\u7684\u542C\u6B4C\u65F6\u957F\u5B57\u6BB5\uFF1B\u4FDD\u6301\u672A\u77E5\uFF0C\u4E0D\u7528\u65F6\u95F4\u6233\u3001\u5929\u6570\u6216\u6B21\u6570\u4EE3\u66FF\u3002"})]},_);let ut=Mt.some(dt=>dt.path===X?.path)?X.path:"";return(0,y.jsxs)("div",{className:"cloud-mapping",children:[(0,y.jsx)("strong",{children:Ti[_]}),(0,y.jsxs)("label",{children:["\u65F6\u957F\u5B57\u6BB5",(0,y.jsxs)("select",{"aria-label":Ti[_]+"\u5B57\u6BB5",value:ut,onChange:dt=>f({...p,mappings:{...p.mappings,[_]:D0(X,dt.target.value)}}),children:[(0,y.jsx)("option",{value:"",children:"\u672A\u9009\u62E9"}),Mt.map(dt=>(0,y.jsxs)("option",{value:dt.path,children:[dt.path," = ",dt.value]},dt.path))]})]}),(0,y.jsxs)("label",{children:["\u5355\u4F4D",(0,y.jsxs)("select",{"aria-label":Ti[_]+"\u5355\u4F4D",disabled:!ut,value:X?.unit||"",onChange:dt=>{X&&f({...p,mappings:{...p.mappings,[_]:{...X,unit:dt.target.value?dt.target.value:null}}})},children:[(0,y.jsx)("option",{value:"",children:"\u8BF7\u9009\u62E9\u5355\u4F4D"}),(0,y.jsx)("option",{value:"seconds",children:"\u79D2"}),(0,y.jsx)("option",{value:"minutes",children:"\u5206\u949F"}),(0,y.jsx)("option",{value:"milliseconds",children:"\u6BEB\u79D2"})]})]})]},_)}),(0,y.jsx)("div",{className:"cloud-mapping-actions",children:(0,y.jsx)("button",{type:"button",className:"primary-button",disabled:g||["total","week","month"].some(_=>!!p.mappings[_]&&!p.mappings[_]?.unit),onClick:()=>void B(()=>t.configure(p)),children:"\u4FDD\u5B58\u786E\u8BA4\u7684\u5B57\u6BB5\u4E0E\u5355\u4F4D"})})]})]})]})}var _0=`.source-switch {
  flex-shrink: 0;
  position: relative;
  z-index: 20;
}
.source-switch .archive-select {
  min-width: 106px;
}
.source-switch .archive-select > button {
  border: 0;
  background: transparent;
  font-size: 12.5px;
  font-weight: 800;
  letter-spacing: -0.01em;
  padding: 4px 6px;
  gap: 5px;
}
.source-switch .archive-select-menu {
  left: 0;
  right: auto;
  min-width: 148px;
  transform-origin: top left;
}
.source-switch .archive-select[data-side=top] .archive-select-menu {
  transform-origin: bottom left;
}

.archive-source-root,
.archive-source-root > [data-source] {
  height: 100%;
  min-height: 0;
}
.archive-source-root > [hidden] { display: none; }

/* NetEase Tempera Poster Plate */
.poster-plate-title {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: var(--poster-plate-ink);
}

.archive-root .poster-matrix-plate .poster-plate-action {
  font-size: 10px;
  font-weight: 700;
  color: var(--poster-dot-3);
  padding: 2px 6px;
  border-radius: 3px;
}
.archive-root .poster-matrix-plate .poster-plate-action:hover:not(:disabled) {
  background: rgb(240 236 228 / 10%);
}

.cloud-report-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.cloud-report-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgb(240 236 228 / 10%);
}
.cloud-report-item:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.cloud-report-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.cloud-report-item p {
  font-size: 11px;
  font-weight: 700;
  color: var(--poster-plate-ink);
}

.cloud-report-item span {
  display: block;
  font-size: 9px;
  color: var(--poster-plate-muted);
  margin-top: 1px;
}

.cloud-report-val {
  text-align: right;
  flex-shrink: 0;
}

.cloud-report-val strong {
  display: block;
  font-size: 14px;
  font-weight: 850;
  font-variant-numeric: tabular-nums;
  color: var(--poster-plate-ink);
}

.archive-root .poster-matrix-plate .cloud-report-val button {
  margin-top: 1px;
  font-size: 9px;
  color: var(--poster-dot-3);
  text-decoration: underline;
}

/* Tactile dot-matrix intensity meter for NetEase reports */
.cloud-dot-meter {
  display: grid;
  grid-template-columns: repeat(18, 1fr);
  gap: 3px;
}
.cloud-dot-meter i {
  display: block;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--poster-dot-0);
}
.cloud-dot-meter i.is-lit {
  background: var(--poster-dot-3);
}
.cloud-dot-meter i.is-lit:nth-last-child(-n+4) {
  background: var(--poster-dot-4);
}

.cloud-report-error {
  font-size: 9.5px;
  line-height: 1.45;
  color: var(--poster-plate-muted);
}

.cloud-sync-label {
  font-size: 10px;
  color: var(--poster-on-block-soft);
  font-variant-numeric: tabular-nums;
}

.archive-root .cloud-cancel {
  align-self: flex-start;
  font-size: 10.5px;
  font-weight: 700;
  color: var(--poster-ink);
  padding: 3px 8px;
  border-radius: 2px;
  background: var(--poster-accent);
}

/* Cloud Modals */
.cloud-intro,
.cloud-help p {
  font-size: 12px;
  line-height: 1.85;
  color: var(--muted);
}
.cloud-intro h3 { color: var(--ink); margin-bottom: 10px; }
.cloud-intro p { margin-bottom: 10px; }
.cloud-help {
  border-top: 1px solid var(--line);
  padding: 16px 0;
  margin-top: 18px;
}
.cloud-help summary { font-size: 12px; cursor: pointer; font-weight: 600; }
.cloud-help p { margin-top: 10px; }
.cloud-mapping {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 18px 0;
  font-size: 12px;
}
.cloud-mapping label {
  display: flex;
  align-items: center;
  gap: 14px;
}
.cloud-mapping select {
  min-width: 0;
  max-width: 100%;
  width: 100%;
  padding: 8px;
  border-radius: 4px;
  background: var(--bg);
  color: var(--ink);
  border: 1px solid var(--line);
}
.cloud-mapping-actions {
  display: flex;
  justify-content: flex-end;
  padding: 12px 0 16px;
}
.cloud-mapping-actions > button {
  min-height: 36px;
  padding: 8px 14px;
  border-radius: 4px;
}

.cloud-contributions {
  display: flex;
  flex-direction: column;
  margin-top: 16px;
}
.cloud-contributions > button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 4px;
  border-bottom: 1px solid var(--line);
  gap: 16px;
  text-align: left;
  font-size: 13px;
}
.cloud-contributions > button:hover {
  background: var(--surface);
}
.cloud-contributions small {
  display: block;
  font-size: 11px;
  color: var(--muted);
  margin-top: 4px;
}
.cloud-contributions strong {
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
}
`;var Ke=nt(Ot(),1);function R0(t){let[e,a]=pe("app.source","folia"),[n,l]=(0,en.useState)(!1);(0,en.useEffect)(()=>{let s=!0;return t.service.settings().then(c=>{s&&l(c.lowPerformance)}).catch(()=>{}),()=>{s=!1}},[e,t.service]);let i=(0,en.useRef)(null),o=(0,en.useRef)(!0);(0,en.useEffect)(()=>{if(o.current){o.current=!1;return}i.current?.querySelector("[data-source]:not([hidden]) .source-switch button")?.focus()},[e]);let r=(0,Ke.jsx)("div",{className:"source-switch",children:(0,Ke.jsx)(vr,{label:"\u5207\u6362\u542C\u6B4C\u6863\u6848\u6765\u6E90",value:e,onChange:a,options:[{value:"folia",label:"Folia \u6863\u6848"},{value:"netease",label:"\u7F51\u6613\u4E91\u6863\u6848"}]})});return(0,Ke.jsxs)("div",{ref:i,className:"archive-source-root",children:[(0,Ke.jsx)("style",{children:_0}),(0,Ke.jsx)("div",{"data-source":"folia",hidden:e!=="folia",children:(0,Ke.jsx)(d0,{service:t.service,children:(0,Ke.jsx)(C0,{...t,sourceControl:r})})}),(0,Ke.jsx)("div",{"data-source":"netease",hidden:e!=="netease",children:(0,Ke.jsx)(O0,{low:n,service:t.cloud,theme:t.theme,sourceControl:r,preview:t.preview,onBack:t.onBack})})]})}var H0=`*{box-sizing:border-box}button,input,select{font:inherit}button{cursor:pointer}button:disabled{cursor:default;opacity:.4}button,input,select{color:inherit}button{background:transparent;border:0}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:4px}h1,h2,h3,h4,p{margin:0}svg{flex-shrink:0}.archive-mount{height:100%;min-height:0}.archive-root{--bg:#15171e;--ink:#eeeaf7;--muted:#9e9baa;--accent:#b8a4e7;--line:color-mix(in srgb,var(--ink) 11%,transparent);--surface:color-mix(in srgb,var(--ink) 4%,var(--bg));position:relative;height:100%;min-height:0;color:var(--ink);background:var(--bg);font:14px/1.55 var(--folium-font,'Segoe UI','Microsoft YaHei',sans-serif);text-align:left;isolation:isolate}.archive-root button{color:inherit}.archive-layout{height:100%;overflow-y:auto;overflow-x:hidden;scrollbar-width:thin;scrollbar-color:var(--line) transparent}.archive-header,main,.main-tabs{max-width:1440px;margin:0 auto;padding-left:clamp(24px,5vw,76px);padding-right:clamp(24px,5vw,76px)}.archive-header{display:flex;align-items:center;justify-content:space-between;padding-top:32px;padding-bottom:26px;gap:20px}.brand{display:flex;align-items:center;gap:15px}.brand-mark{width:44px;height:44px;border-radius:15px;display:grid;place-items:center;color:var(--accent);border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);background:color-mix(in srgb,var(--accent) 7%,transparent)}h1{font-size:20px;font-weight:600;letter-spacing:.06em}.brand p{font-size:11px;color:var(--muted);margin-top:3px;letter-spacing:.08em}.header-actions{display:flex;align-items:center;gap:18px}.local-badge{display:flex;align-items:center;gap:7px;font-size:11px;color:var(--muted)}.local-badge i{width:5px;height:5px;background:var(--accent);border-radius:50%;box-shadow:0 0 10px color-mix(in srgb,var(--accent) 35%,transparent)}.icon-button{width:34px;height:34px;border-radius:50%;display:inline-grid;place-items:center;flex-shrink:0;transition:background .2s}.icon-button:hover{background:var(--line)}.main-tabs{display:flex;align-items:center;gap:28px;border-bottom:1px solid var(--line)}.main-tabs>button{display:flex;gap:8px;align-items:center;color:var(--muted);padding:14px 2px 17px;position:relative;font-size:13px}.main-tabs>button.active{color:var(--ink)}.main-tabs>button.active:after{content:'';position:absolute;height:2px;bottom:-1px;left:0;right:0;background:var(--accent)}.tab-note{margin-left:auto;font-size:10px;color:var(--muted);letter-spacing:.04em}.period-toolbar{display:flex;align-items:center;gap:20px;margin-top:25px}.period-switch,.view-switch{display:inline-flex;gap:3px;padding:4px;border:1px solid var(--line);border-radius:30px;background:var(--surface)}.period-switch button{padding:5px 16px;font-size:12px;border-radius:20px;color:var(--muted);transition:background .25s,color .25s}.period-switch button.active{background:var(--ink);color:var(--bg)}.date-nav{display:flex;align-items:center;gap:3px}.date-label{position:relative;display:inline-flex;align-items:center;font-size:12px;padding:4px;cursor:pointer;min-width:120px;justify-content:center;font-variant-numeric:tabular-nums}.date-label input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}.date-label input::-webkit-calendar-picker-indicator{position:absolute;inset:0;width:100%;height:100%;cursor:pointer}.text-button{font-size:11px;color:var(--muted)!important;padding:6px 8px;border-radius:6px}.text-button:hover{color:var(--ink)!important;background:var(--surface)}.date-nav .text-button{margin-left:8px}.refresh{margin-left:auto}.time-hero{display:flex;align-items:center;justify-content:space-between;gap:30px;padding-top:42px;padding-bottom:35px}.eyebrow{font-size:12px;color:var(--muted);letter-spacing:.05em;margin-bottom:6px}.time-value{display:flex;gap:12px;align-items:baseline;font-variant-numeric:tabular-nums;font-feature-settings:'tnum';line-height:1.2}.time-value strong{font-size:clamp(54px,5.5vw,80px);font-weight:300;letter-spacing:-.05em}.time-value>span{font-size:12px;color:var(--muted);margin-right:9px}.hero-footnote{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:11px;margin-top:13px}.hero-footnote i{height:3px;width:3px;border-radius:50%;background:var(--muted)}.hero-aside{display:flex;align-items:center;gap:25px;padding-right:20px}.hero-aside>div{display:flex;flex-direction:column;gap:3px}.hero-aside strong{font-size:36px;font-weight:300;line-height:1.2;color:var(--accent)}.hero-aside>div>span{font-size:10px;color:var(--muted)}.orbital-disc{width:92px;height:92px;border-radius:50%;position:relative;display:block;border:1px solid color-mix(in srgb,var(--accent) 24%,transparent);background:repeating-radial-gradient(circle,transparent 0 7px,color-mix(in srgb,var(--accent) 9%,transparent) 8px 8.5px,transparent 9px 12px)}.orbital-disc:after{content:'';position:absolute;inset:22px;border:1px solid color-mix(in srgb,var(--accent) 38%,transparent);border-radius:50%}.orbital-disc i{position:absolute;width:8px;height:8px;left:23px;top:6px;background:var(--accent);border-radius:50%;box-shadow:0 0 18px color-mix(in srgb,var(--accent) 70%,transparent)}.orbital-disc b{position:absolute;inset:39px;background:var(--accent);border-radius:50%;opacity:.5}.visual-section{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:24px 0 13px}.section-heading{display:flex;align-items:center;justify-content:space-between;gap:16px}.section-heading h2{font-size:15px;font-weight:500;letter-spacing:.02em}.section-heading>div>span{color:var(--muted);font-size:10px;display:block;margin-top:4px}.view-switch{border:none;background:transparent;gap:4px}.view-switch button{display:flex;align-items:center;gap:6px;color:var(--muted);padding:7px 12px;font-size:11px;border-radius:20px;white-space:nowrap}.view-switch button.active{background:color-mix(in srgb,var(--accent) 12%,transparent);color:var(--accent)}.chart-stage{position:relative;min-height:290px;animation:archive-enter .4s both}.river-chart{height:300px;position:relative}.chart-caption{display:flex;justify-content:space-between;color:var(--muted);font-size:10px;padding-top:16px;letter-spacing:.05em}.river-chart canvas{width:100%;height:240px;display:block}.river-hit-grid{position:absolute;inset:45px 0 0;display:grid}.river-hit-grid button{position:relative;min-width:0;border-radius:0;border-left:1px solid transparent}.river-hit-grid button:hover,.river-hit-grid button.hovered{border-left-color:var(--line);background:linear-gradient(transparent,color-mix(in srgb,var(--accent) 6%,transparent))}.river-time{position:absolute;bottom:5px;left:0;font-size:10px;color:var(--muted);white-space:nowrap}.chart-tip{position:absolute;right:12px;top:35px;background:color-mix(in srgb,var(--bg) 90%,var(--accent));border:1px solid var(--line);border-radius:13px;padding:10px 14px;display:flex;align-items:center;gap:14px;font-size:11px;box-shadow:0 10px 30px #0001;pointer-events:none}.chart-tip strong{font-weight:500}.chart-tip span,.chart-tip button{font-size:10px;color:var(--muted)}.chart-tip button{pointer-events:auto}.lower-grid{display:grid;grid-template-columns:1.15fr 1fr;gap:55px;padding:27px 0}.lower-grid .section-heading{margin-bottom:24px}.habit-panel>.section-heading>svg{color:var(--muted)}.habits{min-width:0;margin-top:20px}.habit-axis{display:grid;grid-template-columns:20px repeat(8,1fr);font-size:9px;color:var(--muted);margin-bottom:9px}.habit-row{display:grid;grid-template-columns:20px repeat(24,minmax(0,1fr));gap:3px;margin-bottom:3px;align-items:center}.habit-row>span{font-size:9px;color:var(--muted)}.habit-row button{height:15px;padding:0;border-radius:3px;background:color-mix(in srgb,var(--accent) calc(var(--strength)*100%),var(--surface));transition:transform .2s,filter .2s}.habit-row button:hover{transform:scale(1.2);filter:brightness(1.25);outline:1px solid var(--accent)}.favorite{display:flex;align-items:center;gap:11px;width:100%;padding:11px 0;text-align:left;border-bottom:1px solid color-mix(in srgb,var(--ink) 5%,transparent);transition:background .2s,transform .2s;border-radius:5px}.favorite:hover{background:var(--surface);transform:translateX(3px)}.favorite-index{font-size:10px;color:var(--muted);width:18px}.favorite>span:last-child{font-size:10px;color:var(--muted);white-space:nowrap;margin-left:auto}.song-name{display:flex;flex-direction:column;min-width:0;text-align:left;gap:3px}.song-name strong{font-weight:500;font-size:12px;overflow-wrap:anywhere}.song-name small{color:var(--muted);font-size:10px;overflow-wrap:anywhere}.disc{--disc-angle:30deg;display:inline-grid;place-items:center;width:45px;height:45px;flex-shrink:0;border-radius:50%;position:relative;overflow:hidden;background:conic-gradient(from var(--disc-angle),color-mix(in srgb,var(--accent) 4%,var(--bg)),color-mix(in srgb,var(--accent) 32%,var(--bg)),color-mix(in srgb,var(--accent) 8%,var(--bg)),color-mix(in srgb,var(--accent) 42%,var(--bg)),color-mix(in srgb,var(--accent) 4%,var(--bg)));border:1px solid color-mix(in srgb,var(--accent) 22%,transparent)}.disc i{position:absolute;inset:6px;border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);border-radius:50%}.disc b{font-size:10px;font-weight:400;color:var(--accent);border:1px solid color-mix(in srgb,var(--accent) 20%,transparent);width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--bg)}.disc.small{width:34px;height:34px}.disc.small b{width:17px;height:17px;font-size:8px}.line-chart{padding-top:18px;position:relative;min-height:280px}.line-chart svg{display:block;width:100%;height:auto;max-height:285px}.line-stroke{stroke-dasharray:1800;stroke-dashoffset:0;animation:line-draw .8s ease-out}.line-area{animation:archive-enter .6s}.heat-chart{padding-top:0;padding-bottom:10px}.heat-scroll{overflow-x:auto;margin-top:25px;padding:4px}.heat-cells{display:grid;gap:5px;min-width:0}.heat-cell{aspect-ratio:1;min-height:13px;padding:0;background:color-mix(in srgb,var(--accent) calc(var(--strength)*100%),var(--surface));border-radius:4px;font-size:10px;color:var(--ink);transition:transform .18s,filter .18s}.heat-cell:hover{transform:scale(1.12);outline:1px solid var(--accent);filter:brightness(1.2)}.annual .heat-cells{min-width:650px;gap:4px;min-height:139px}.annual .heat-cell{border-radius:3px;min-height:12px}.month .heat-cells{max-width:660px;margin:0 auto;gap:8px}.month .heat-cell{aspect-ratio:auto;height:38px}.weekly .heat-cell{aspect-ratio:auto;height:20px;min-width:10px}.day .heat-cell{aspect-ratio:1.3}.heat-footer{display:flex;justify-content:space-between;gap:12px;font-size:9px;color:var(--muted);margin-top:15px}.heat-footer>span:last-child{display:flex;align-items:center;gap:4px}.heat-footer i{width:10px;height:10px;background:color-mix(in srgb,var(--accent) 20%,var(--surface));border-radius:2px}.heat-footer i:nth-of-type(2){background:color-mix(in srgb,var(--accent) 45%,var(--surface))}.heat-footer i:nth-of-type(3){background:color-mix(in srgb,var(--accent) 70%,var(--surface))}.heat-footer i:nth-of-type(4){background:var(--accent)}.empty-chart{position:absolute;inset:40px 0 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:color-mix(in srgb,var(--bg) 88%,transparent);pointer-events:none}.empty-chart>svg{color:var(--accent);margin-bottom:15px}.empty-chart h3{font-size:15px;font-weight:400}.empty-chart p{color:var(--muted);font-size:11px;margin-top:8px;text-align:center;max-width:260px}.empty-small{font-size:11px;padding:30px 0}.archive-footer{border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0 26px;font-size:10px;color:var(--muted)}.archive-footer>span:first-child{display:flex;align-items:center;gap:6px}.rank-section{border-top:1px solid var(--line);padding-top:22px;padding-bottom:25px}.entity-switch{display:flex;gap:18px}.entity-switch button{font-size:14px;color:var(--muted);padding:4px 0}.entity-switch button.active{color:var(--accent)}.rank-filters{display:flex;gap:14px;align-items:center}.search{display:flex;align-items:center;border-bottom:1px solid var(--line);padding:5px;gap:7px;color:var(--muted)}.search input{border:0;background:transparent;font-size:11px;width:150px;outline:none;color:var(--ink)}select{background:var(--bg);border:1px solid var(--line);padding:7px 10px;border-radius:8px;font-size:11px}.richness{display:grid;grid-template-columns:repeat(5,1fr);margin:25px 0 30px;background:var(--surface);padding:19px 23px;border-radius:15px;gap:20px}.richness>div{display:flex;flex-direction:column;gap:2px}.richness strong{font-weight:400;font-size:25px;font-variant-numeric:tabular-nums}.richness strong small{font-size:12px}.richness>div>span{font-size:10px;color:var(--muted)}.rank-head,.rank-row{display:grid;grid-template-columns:34px minmax(160px,1fr) 95px 130px 110px;align-items:center;gap:15px}.rank-head{color:var(--muted);font-size:10px;padding:0 15px 12px}.rank-row{width:100%;padding:15px;text-align:left;border-bottom:1px solid var(--line);border-radius:12px;transition:background .2s,transform .25s;animation:archive-enter .3s both}.rank-row:hover{background:var(--surface);transform:translateX(3px)}.rank-row.first{background:linear-gradient(100deg,color-mix(in srgb,var(--accent) 10%,transparent),transparent);border-bottom-color:transparent}.rank-number{font-size:17px;color:var(--muted);font-weight:300}.first .rank-number{color:var(--accent)}.rank-identity{display:flex;align-items:center;gap:15px;min-width:0}.numeric{font-size:15px;font-variant-numeric:tabular-nums}.numeric small{font-size:9px;margin-left:4px;color:var(--muted)}.duration-cell{font-size:11px;color:var(--muted)}.share{font-size:10px;position:relative;height:23px;display:flex;align-items:center;justify-content:flex-end;padding-right:6px}.share>i{position:absolute;left:0;top:0;bottom:0;background:color-mix(in srgb,var(--accent) 15%,transparent);border-radius:4px;transition:width .5s}.share>span{z-index:1;color:var(--muted)}.stat-note{font-size:10px;color:var(--muted);margin-top:20px}.pagination{display:flex;align-items:center;justify-content:center;gap:20px;padding:20px 0;font-size:11px}.pagination button,.button-row>button,.import-confirm>button{border:1px solid var(--line);border-radius:9px;padding:8px 12px;font-size:11px}.empty-list{text-align:center;color:var(--muted);padding:35px 0;font-size:12px}.error-state{padding:70px 0;color:var(--muted)}.error-state strong{color:var(--ink)}.error-state p{padding:15px 0}.muted{color:var(--muted)}.sheet-backdrop{position:absolute;inset:0;z-index:10;background:#0005;display:flex;justify-content:flex-end;animation:backdrop-in .25s}.detail-sheet{width:min(660px,94%);height:100%;background:var(--bg);border-left:1px solid var(--line);box-shadow:-20px 0 70px #0003;display:flex;flex-direction:column;animation:sheet-in .38s cubic-bezier(.2,.8,.2,1)}.sheet-backdrop.closing{animation:backdrop-out .18s both}.closing .detail-sheet{animation:sheet-out .18s both}.sheet-header{display:flex;align-items:center;justify-content:space-between;padding:19px 28px;border-bottom:1px solid var(--line);font-size:10px;color:var(--muted);gap:15px}.sheet-header>span{overflow-wrap:anywhere}.sheet-body{padding:32px;overflow:auto;scrollbar-width:thin}.detail-title{display:flex;gap:20px;align-items:center;margin-bottom:27px}.detail-title>.disc{width:70px;height:70px}.detail-title h2{font-size:26px;font-weight:400;overflow-wrap:anywhere}.detail-title .eyebrow{font-size:10px}.trajectory-summary{display:grid;grid-template-columns:1fr 1.4fr;gap:30px;padding:20px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.trajectory-summary>div{display:flex;flex-direction:column;gap:6px}.trajectory-summary strong{font-size:27px;font-weight:300}.trajectory-summary span{font-size:10px;color:var(--muted)}.first-listen{font-size:10px;color:var(--muted);margin-top:15px}.first-listen strong{color:var(--ink);font-weight:400;margin-left:10px}.sheet-body h3{font-size:13px;font-weight:500;margin-top:30px}.rank-trajectory>div{display:flex;align-items:flex-end;gap:5px;height:120px;padding:30px 0 25px}.rank-trajectory>div>span{height:100%;flex:1;display:flex;align-items:center;justify-content:flex-end;flex-direction:column;position:relative;min-width:0}.rank-trajectory i{width:min(16px,60%);min-height:2px;background:linear-gradient(var(--accent),color-mix(in srgb,var(--accent) 30%,transparent));border-radius:3px}.rank-trajectory b{position:absolute;bottom:calc(100% + 3px);font-size:8px;color:var(--muted);font-weight:400}.rank-trajectory small{position:absolute;top:calc(100% + 6px);font-size:8px;color:var(--muted);white-space:nowrap}.rank-trajectory>div>span:nth-child(even) small{visibility:hidden}.records-heading{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:25px}.records-heading h3{margin:0}.records-heading h3 span{font-size:10px;color:var(--muted);margin-left:8px}.records-heading label{display:flex;align-items:center;gap:6px;font-size:10px;color:var(--muted)}input[type=date]{color-scheme:dark;font-size:11px;background:var(--surface);border:1px solid var(--line);padding:5px;border-radius:6px;color:var(--ink)}.daylight input[type=date]{color-scheme:light}.record-timeline h4{font-size:11px;font-weight:400;color:var(--muted);padding:22px 0 14px}.record{display:flex;align-items:flex-start;gap:12px;padding:0 0 22px;position:relative}.record time{font-size:10px;color:var(--muted);width:35px;flex-shrink:0;padding-top:2px}.record>i{width:5px;height:5px;border-radius:50%;background:var(--accent);margin-top:7px;flex-shrink:0}.record:after{content:'';position:absolute;left:49px;top:17px;bottom:1px;width:1px;background:var(--line)}.record>div{flex:1;min-width:0}.record strong{font-size:12px;font-weight:400;overflow-wrap:anywhere}.record p{font-size:10px;color:var(--muted);margin:3px 0;overflow-wrap:anywhere}.record small{font-size:9px;color:var(--muted)}.record>span{font-size:10px;white-space:nowrap;color:var(--muted);margin-top:3px}.detail-error{font-size:11px;color:var(--accent);padding:15px 0}.settings-sheet{max-width:510px}.settings-sheet .sheet-body>p{font-size:12px}.setting-row{display:flex;align-items:center;justify-content:space-between;padding:25px 0;border-bottom:1px solid var(--line);gap:20px}.setting-row span{display:flex;flex-direction:column;gap:6px}.setting-row strong{font-size:13px;font-weight:500}.setting-row small{font-size:10px;color:var(--muted)}input[type=checkbox]{accent-color:var(--accent);width:30px;height:18px}.settings-group{padding-bottom:20px}.settings-group p{font-size:11px;color:var(--muted);margin:14px 0;line-height:1.8}.button-row{display:flex;gap:10px;align-items:center}.primary-button{display:inline-flex;align-items:center;gap:6px;background:var(--accent)!important;color:var(--bg)!important}.import-confirm{padding:12px;border:1px solid var(--line);border-radius:10px;margin-top:20px}.import-confirm button{margin:0 5px 4px 0}.toast{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);z-index:20;background:var(--ink);color:var(--bg);max-width:min(90%,700px);padding:13px 16px;border-radius:13px;box-shadow:0 12px 40px #0003;display:flex;gap:15px;align-items:center;font-size:12px;overflow-wrap:anywhere}.toast button{color:var(--bg)}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.sr-only:focus-within{position:static;width:auto;height:auto;clip:auto;margin:0;display:flex;flex-wrap:wrap;gap:8px;padding:10px}.sr-only button{font-size:10px;padding:4px}.low-motion *{animation:none!important;transition-duration:.08s!important}.low-motion .sheet-backdrop.closing{opacity:0}.low-motion .closing .detail-sheet{transform:translateX(10px)}
@keyframes archive-enter{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}@keyframes line-draw{from{stroke-dashoffset:1800}to{stroke-dashoffset:0}}@keyframes sheet-in{from{transform:translateX(35px);opacity:.3}to{transform:none;opacity:1}}@keyframes sheet-out{to{transform:translateX(25px);opacity:0}}@keyframes backdrop-in{from{background:transparent}to{background:#0005}}@keyframes backdrop-out{to{background:transparent}}
@media(min-width:1500px){.river-chart{height:340px}.river-chart canvas{height:280px}.chart-stage{min-height:330px}}
@media(max-width:900px){.archive-header,main,.main-tabs{padding-left:28px;padding-right:28px}.hero-aside{padding-right:0;gap:15px}.lower-grid{gap:30px}.rank-head,.rank-row{grid-template-columns:25px minmax(130px,1fr) 70px 100px 75px;gap:10px}.richness{gap:12px;padding:15px}.richness strong{font-size:22px}.date-nav .text-button{display:none}.orbital-disc{width:74px;height:74px}.orbital-disc b{inset:31px}.hero-aside>div>span{max-width:90px}.view-switch button{padding:6px 10px}}
@media(max-width:650px){.archive-header,main,.main-tabs{padding-left:20px;padding-right:20px}.archive-header{padding-top:24px;padding-bottom:18px}.brand p{font-size:10px}.local-badge{max-width:110px;line-height:1.4}.header-actions{gap:6px}.main-tabs{gap:24px}.tab-note{display:none}.period-toolbar{flex-wrap:wrap;gap:12px;margin-top:18px}.period-switch button{padding:5px 14px}.date-nav{margin-left:auto}.date-label{min-width:98px;font-size:11px}.date-nav .icon-button{width:26px}.refresh{margin-left:auto;font-size:10px}.time-hero{padding-top:25px;padding-bottom:27px;gap:15px}.time-value{gap:7px}.time-value strong{font-size:54px}.time-value>span{margin-right:4px;font-size:11px}.hero-aside{gap:0}.orbital-disc{display:none}.hero-aside strong{font-size:29px}.hero-aside>div>span{max-width:80px;font-size:9px}.eyebrow{font-size:11px}.hero-footnote{font-size:10px}.visual-section{padding-top:20px}.visual-section>.section-heading{align-items:flex-start;gap:18px;flex-wrap:wrap}.visual-section>.section-heading>div:first-child{flex:1;min-width:150px}.view-switch{margin-left:auto;padding:0}.view-switch button{padding:7px 9px;font-size:10px}.view-switch svg{display:none}.chart-stage{min-height:255px}.river-chart{height:260px}.river-chart canvas{height:210px}.river-time{font-size:8px}.chart-caption{font-size:9px}.chart-tip{right:0;top:42px;gap:8px;font-size:10px;padding:8px 10px}.lower-grid{grid-template-columns:1fr;gap:26px;padding-top:24px}.favorites-panel{border-top:1px solid var(--line);padding-top:24px}.lower-grid .section-heading{margin-bottom:15px}.habit-row button{height:17px}.habit-row{gap:3px}.line-chart{min-height:240px;display:flex;align-items:center}.line-chart svg{min-width:0}.month .heat-cell{height:30px}.day .heat-cells{grid-template-columns:repeat(6,1fr)!important}.weekly .heat-cells{min-width:470px}.annual .heat-cells{min-width:690px}.heat-footer{font-size:8px}.rank-controls{flex-wrap:wrap}.rank-filters{width:100%;justify-content:space-between;margin-top:5px}.richness{grid-template-columns:repeat(3,1fr);row-gap:17px}.richness>div:nth-child(n+4){grid-column:span 1}.richness>div:last-child{grid-column:span 2}.rank-head,.rank-row{grid-template-columns:22px minmax(100px,1fr) 45px 70px;gap:8px;padding-left:3px;padding-right:3px}.rank-head>span:last-child,.rank-row>.share{display:none}.rank-identity{gap:9px}.rank-identity .disc{width:32px;height:32px}.rank-identity .disc b{width:16px;height:16px;font-size:8px}.rank-number{font-size:13px}.numeric{font-size:13px}.duration-cell{font-size:9px}.song-name strong{font-size:11px}.song-name small{font-size:9px}.archive-footer{font-size:9px;align-items:flex-start}.archive-footer>span:last-child{max-width:145px;text-align:right}.detail-sheet{width:96%}.sheet-body{padding:25px 20px}.sheet-header{padding:15px 20px}.detail-title h2{font-size:22px}.detail-title>.disc{width:55px;height:55px}.trajectory-summary strong{font-size:23px}.records-heading{flex-wrap:wrap}.record{gap:9px}.record:after{left:46px}.record p span{display:none}.record>span{font-size:9px}.record time{font-size:9px}.sheet-body .habit-row{gap:2px}.sheet-body .habit-row button{height:13px}.record-timeline h4{font-size:10px}.toast{font-size:11px;bottom:14px}}
@media(prefers-reduced-motion:reduce){.archive-root *{animation:none!important;transition-duration:.01s!important}}

.archive-source-root{height:100%;min-height:0}
`;var B0=`/* Folia's cover windows organize the page; acrylic separates the data from the image plane. */
.archive-root{--glass:color-mix(in srgb,var(--bg) 72%,transparent);--glass-strong:color-mix(in srgb,var(--bg) 86%,transparent);--glass-line:color-mix(in srgb,var(--ink) 18%,transparent);--pane-shadow:0 16px 50px #0003;background:var(--bg);font-size:14px}
.cover-wall{position:absolute;inset:0;z-index:-1;overflow:hidden;background:var(--bg);pointer-events:none}.cover-wall>div{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:230px;gap:5px;position:absolute;inset:-70px -40px;transform:scale(1.04);opacity:.8}.wall-pane{position:relative;overflow:hidden;border:1px solid #fff3;background:var(--surface)}.wall-pane:nth-child(3n){grid-row:span 2}.wall-pane:nth-child(5n){grid-column:span 2}.cover-wall>i{position:absolute;inset:0;background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 42%,transparent),color-mix(in srgb,var(--bg) 65%,transparent) 50%,color-mix(in srgb,var(--bg) 90%,transparent));backdrop-filter:blur(5px) saturate(.7)}
.art-image,.art-crop{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;overflow:hidden}.art-crop>img{position:absolute;max-width:none;object-fit:fill;pointer-events:none}.archive-layout{position:relative;background:transparent;padding:20px 24px 0}.archive-header,.main-tabs,main{max-width:1420px;padding-left:28px;padding-right:28px}.archive-header{background:var(--glass);backdrop-filter:blur(26px) saturate(1.25);border:1px solid var(--glass-line);border-bottom:0;padding-top:18px;padding-bottom:17px;border-radius:15px 15px 0 0;box-shadow:0 -8px 30px #0001}.brand-mark{border-radius:10px;background:color-mix(in srgb,var(--ink) 8%,transparent);color:var(--ink);border-color:var(--glass-line);width:38px;height:38px}.brand h1{font-size:20px;letter-spacing:0;font-weight:750}.brand p{letter-spacing:0;font-size:11px;opacity:.8}.main-tabs{background:var(--glass);backdrop-filter:blur(26px) saturate(1.25);border:1px solid var(--glass-line);border-top:0;border-radius:0 0 15px 15px;gap:30px;box-shadow:var(--pane-shadow)}.main-tabs>button{font-weight:600;font-size:13px;padding:12px 1px 14px}.tab-note{font-size:10px;color:var(--ink);opacity:.6}.local-badge{color:var(--ink);opacity:.7}.local-badge i{background:var(--ink);box-shadow:none}main{padding-left:0;padding-right:0}.period-toolbar{margin:18px 0;gap:14px;flex-wrap:wrap;border:1px solid var(--glass-line);border-radius:99px;background:var(--glass);backdrop-filter:blur(24px) saturate(1.15);padding:7px 12px;box-shadow:0 8px 25px #0002}.period-switch{background:transparent;border:0;padding:0}.period-switch button{font-weight:600;padding:5px 17px}.date-label{font-size:12px}.time-hero{position:relative;isolation:isolate;overflow:hidden;min-height:250px;margin-bottom:18px;padding:34px 40px;border:1px solid var(--glass-line);border-radius:12px;background:var(--glass-strong);backdrop-filter:blur(20px);box-shadow:var(--pane-shadow)}.time-hero:after{content:'';position:absolute;inset:6px;border:1px solid color-mix(in srgb,var(--ink) 13%,transparent);border-radius:7px;pointer-events:none;z-index:3}.hero-artwork{position:absolute;inset:0;z-index:-1;overflow:hidden}.hero-artwork>.art-image,.hero-artwork>.art-crop{width:62%;left:auto;right:0;transition:transform 1s}.hero-artwork>i{position:absolute;inset:0;background:linear-gradient(90deg,var(--bg) 0%,color-mix(in srgb,var(--bg) 92%,transparent) 25%,color-mix(in srgb,var(--bg) 40%,transparent) 65%,#0004 100%)}.hero-artwork>div{position:absolute;right:35px;bottom:30px;display:flex;flex-direction:column;gap:3px;text-align:right;max-width:40%;color:#fff;text-shadow:0 2px 18px #000}.hero-artwork small{font-size:10px;letter-spacing:.05em;opacity:.75}.hero-artwork strong{font-size:20px;font-weight:800;line-height:1.3;overflow-wrap:anywhere}.hero-artwork>div>span{font-size:10px;opacity:.8}.hero-number{z-index:1;max-width:60%}.time-value strong{font-size:clamp(60px,6vw,88px);font-weight:600;letter-spacing:-.07em;line-height:1.1}.time-value>span{font-size:12px}.eyebrow{font-size:12px;letter-spacing:.025em}.hero-footnote{font-size:11px;color:var(--ink);opacity:.65;margin-top:20px}.hero-aside{position:absolute;right:35px;top:27px;z-index:1;background:#16121866;border:1px solid #fff2;backdrop-filter:blur(15px);padding:9px 13px;border-radius:6px;color:#fff}.hero-aside>div{flex-direction:row;align-items:center;gap:8px}.hero-aside strong{font-size:24px;font-weight:650;color:#fff}.hero-aside>div>span{font-size:9px;max-width:88px;color:#fff;opacity:.8}.visual-section{border:1px solid var(--glass-line);border-radius:12px;background:var(--glass);backdrop-filter:blur(24px) saturate(1.2);padding:24px 28px 12px;box-shadow:var(--pane-shadow)}.section-heading h2{font-size:16px;font-weight:700}.section-heading>div>span{font-size:11px;color:var(--ink);opacity:.6}.view-switch{padding:3px;border:1px solid var(--glass-line);background:color-mix(in srgb,var(--bg) 35%,transparent)}.view-switch button{font-size:11px}.view-switch button.active{background:color-mix(in srgb,var(--ink) 14%,transparent);color:var(--ink)}.chart-caption{color:var(--ink);opacity:.5}.river-chart{height:275px}.river-chart canvas{height:220px}.chart-stage{min-height:270px}.chart-tip{background:var(--glass-strong);backdrop-filter:blur(22px);border-color:var(--glass-line);border-radius:7px}.lower-grid{grid-template-columns:1.1fr 1fr;gap:18px;padding-top:18px}.habit-panel,.favorites-panel{background:var(--glass);backdrop-filter:blur(24px) saturate(1.2);border:1px solid var(--glass-line);border-radius:12px;padding:23px 25px;box-shadow:var(--pane-shadow)}.lower-grid .section-heading{margin-bottom:14px}.habit-row button{background:color-mix(in srgb,var(--accent) calc(var(--strength)*100%),color-mix(in srgb,var(--ink) 8%,transparent));border-radius:2px;height:14px}.habit-row{gap:3px}.favorite{border-radius:5px;gap:10px;padding:10px 0}.favorite-index{width:15px;font-size:11px;font-weight:650;color:var(--ink);opacity:.5}.mini-cover{position:relative;display:inline-block;width:44px;height:44px;flex-shrink:0;border:1px solid var(--glass-line);overflow:hidden;border-radius:3px;background:var(--surface)}.mini-cover .disc{width:42px;height:42px}.song-name strong{font-size:12px;font-weight:700}.song-name small{font-size:10px;color:var(--ink);opacity:.6}.favorite>span:last-child{color:var(--ink);opacity:.65}.archive-footer{border-color:var(--glass-line);font-size:10px;color:var(--ink);opacity:.65;background:var(--glass);backdrop-filter:blur(14px);padding:14px 22px;margin-bottom:20px;border-radius:9px;border:1px solid var(--glass-line)}
.rank-section{border:0;background:transparent;padding:0 0 20px}.rank-controls{background:var(--glass);backdrop-filter:blur(22px);border:1px solid var(--glass-line);border-radius:11px;padding:17px 22px}.entity-switch{gap:22px}.entity-switch button{font-weight:750;font-size:15px}.entity-switch button.active{color:var(--ink);text-shadow:0 0 20px var(--accent)}.rank-filters .search{background:color-mix(in srgb,var(--bg) 25%,transparent);border:1px solid var(--glass-line);border-radius:7px;padding:6px 10px}.rank-filters select{background:color-mix(in srgb,var(--bg) 65%,transparent);border-color:var(--glass-line);border-radius:7px}.richness{margin:12px 0 16px;background:var(--glass);backdrop-filter:blur(20px);border:1px solid var(--glass-line);border-radius:10px;padding:15px 24px}.richness strong{font-size:25px;font-weight:600}.richness>div>span{font-size:10px;color:var(--ink);opacity:.6}.rank-window-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:220px;gap:7px;align-items:stretch}.cover-window{position:relative;isolation:isolate;display:block;min-width:0;overflow:hidden;border-radius:3px;border:1px solid #ffffff45;background:var(--glass);text-align:left;color:#fff;box-shadow:0 5px 20px #0003;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .3s}.cover-window-0{grid-column:span 2;grid-row:span 2}.cover-window-1{grid-column:span 2}.cover-window-6,.cover-window-11{grid-column:span 2}.window-art{position:absolute;inset:0;z-index:-2;overflow:hidden;background:linear-gradient(145deg,color-mix(in srgb,var(--accent) 22%,var(--bg)),var(--bg));transition:transform .65s cubic-bezier(.2,.8,.2,1)}.window-art>img,.window-art>.art-crop{position:absolute;inset:0}.window-art.collage{display:grid;grid-template-columns:1fr 1fr}.window-art.collage>img,.window-art.collage>.art-crop{position:relative;min-width:0;min-height:0;aspect-ratio:1}.window-shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,#0001 25%,#15101944 47%,#100b15e8 100%)}.window-rank{position:absolute;left:12px;top:12px;display:flex;align-items:center;gap:6px;padding:4px 8px;background:#17111e77;backdrop-filter:blur(14px);border:1px solid #fff2;font-size:10px;font-weight:650;letter-spacing:.02em;border-radius:2px;color:#fff}.window-rank>i{width:3px;height:3px;border-radius:50%;background:#fff7}.window-copy{position:absolute;bottom:17px;left:18px;right:18px;display:flex;flex-direction:column;gap:4px;text-shadow:0 2px 15px #0006}.window-copy>strong{font-size:20px;font-weight:800;line-height:1.25;letter-spacing:-.035em;overflow-wrap:anywhere}.window-copy>span:not(.window-facts){font-size:10px;opacity:.75;overflow-wrap:anywhere}.window-facts{display:flex;align-items:center;gap:6px;font-size:9px;opacity:.65;flex-wrap:wrap}.window-facts b{font-weight:450}.window-facts i{height:2px;width:2px;border-radius:50%;background:#fff}.window-facts em{font-style:normal;margin-left:auto;opacity:0;transform:translateY(4px);transition:opacity .3s,transform .3s}.window-inner-border{position:absolute;inset:5px;border:1px solid #fff2;pointer-events:none}.cover-window:hover{border-color:#ffffffa8;transform:translateY(-3px);box-shadow:0 15px 40px #0005;z-index:2}.cover-window:hover .window-art{transform:scale(1.045)}.cover-window:hover .window-facts em,.cover-window:focus-visible .window-facts em{opacity:1;transform:none}.cover-window-0 .window-copy{bottom:28px;left:27px;right:27px}.cover-window-0 .window-copy>strong{font-size:clamp(26px,2.6vw,39px)}.cover-window-0 .window-copy>span:not(.window-facts){font-size:12px}.cover-window-0 .window-facts{font-size:10px;margin-top:8px}.cover-window-0 .window-rank{left:17px;top:17px;background:color-mix(in srgb,var(--accent) 45%,#18121baa)}.stat-note{color:var(--ink);opacity:.65;background:var(--glass);padding:9px 13px;border-radius:7px;margin-top:10px;font-size:10px;backdrop-filter:blur(15px)}.no-cover{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;opacity:.65}.no-cover i{position:absolute;width:50%;aspect-ratio:1;border:1px solid #fff2;border-radius:50%;background:repeating-radial-gradient(circle,transparent 0 12px,#fff1 13px,transparent 14px 20px)}.no-cover b{font-size:32px;font-weight:300}.no-cover small{font-size:9px}.missing-art .window-copy{background:linear-gradient(transparent,#17111c99);margin:-18px;padding:18px}.sheet-backdrop{background:#08040f66;backdrop-filter:blur(12px) saturate(.8)}.detail-sheet{background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(36px) saturate(1.2);border-left:1px solid var(--glass-line);box-shadow:-25px 0 70px #0006}.sheet-header{background:var(--glass);border-color:var(--glass-line)}.sheet-body{padding-top:20px}.detail-cover-pane{position:relative;isolation:isolate;height:245px;border:1px solid var(--glass-line);border-radius:4px;overflow:hidden;background:var(--surface);margin-bottom:15px}.detail-cover-pane>.art-image,.detail-cover-pane>.art-crop{z-index:-2}.detail-cover-pane>span{position:absolute;inset:0;background:linear-gradient(transparent 20%,#1510193b 40%,#100b15dd);z-index:-1}.detail-cover-pane .detail-title{position:absolute;bottom:22px;left:23px;right:23px;margin:0;color:#fff}.detail-cover-pane .detail-title h2{font-weight:800;font-size:30px;line-height:1.25}.detail-cover-pane .eyebrow{color:#fffc;font-size:10px;margin-bottom:7px}.detail-cover-pane:after{content:'';position:absolute;inset:5px;border:1px solid #fff3;pointer-events:none}.trajectory-summary{border:1px solid var(--glass-line);background:color-mix(in srgb,var(--ink) 4%,transparent);border-radius:10px;padding:18px;margin-top:18px}.trajectory-summary strong{font-weight:550;font-size:27px}.sheet-body .habits{padding:14px 9px;background:color-mix(in srgb,var(--ink) 4%,transparent);border:1px solid var(--glass-line);border-radius:9px}.record-timeline{margin-top:15px;padding:0 14px;border:1px solid var(--line);background:color-mix(in srgb,var(--bg) 30%,transparent);border-radius:10px}.art-picker{display:flex;align-items:center;justify-content:flex-end;font-size:10px;color:var(--muted)}.art-picker label{position:relative;cursor:pointer;padding:5px 9px;border:1px solid var(--glass-line);border-radius:6px;overflow:hidden}.art-picker input{position:absolute;inset:0;opacity:0;width:100%;cursor:pointer}.habit-filter-pill{font-size:10px;padding:6px 10px;background:var(--surface);border:1px solid var(--glass-line);border-radius:20px;margin-top:15px}.daylight .cover-wall>i{background:linear-gradient(180deg,#f3eef055,color-mix(in srgb,var(--bg) 65%,transparent) 50%,var(--bg));backdrop-filter:blur(7px) saturate(.8)}.daylight .time-hero .hero-number{color:#fff}.daylight .time-hero .hero-number .eyebrow,.daylight .time-hero .hero-number .hero-footnote,.daylight .time-value>span{color:#fffc}.daylight .hero-artwork>i{background:linear-gradient(90deg,#1d1426f5 0%,#271a2cde 28%,#24152555 65%,#0004)}.daylight .hero-artwork strong,.daylight .cover-window{color:#fff}.low-motion .archive-header,.low-motion .main-tabs,.low-motion .period-toolbar,.low-motion .visual-section,.low-motion .habit-panel,.low-motion .favorites-panel,.low-motion .rank-controls,.low-motion .richness,.low-motion .detail-sheet,.low-motion .sheet-header{backdrop-filter:none;background:color-mix(in srgb,var(--bg) 96%,transparent)}.low-motion .cover-wall>i{backdrop-filter:none}.low-motion .cover-wall>div{opacity:.25}.low-motion .hero-artwork>div,.low-motion .cover-window{transition:none}.low-motion .sheet-backdrop{backdrop-filter:none}.low-motion .cover-window:hover{transform:none}
@media(min-width:1600px){.rank-window-grid{grid-auto-rows:255px}.cover-wall>div{grid-auto-rows:280px}.time-hero{min-height:280px}}
@media(max-width:1000px){.archive-layout{padding:16px 16px 0}.archive-header,.main-tabs{padding-left:22px;padding-right:22px}.rank-window-grid{grid-auto-rows:195px;grid-template-columns:repeat(3,minmax(0,1fr))}.cover-window-0{grid-column:span 2;grid-row:span 2}.cover-window-1{grid-column:span 1}.cover-window-6,.cover-window-11{grid-column:span 1}.window-copy{bottom:15px;left:15px;right:15px}.window-copy>strong{font-size:18px}.cover-window-0 .window-copy>strong{font-size:28px}.time-hero{padding:30px;min-height:235px}.hero-artwork>div{right:28px;bottom:25px}.hero-artwork strong{font-size:18px}.hero-aside{right:25px;top:25px}.lower-grid{gap:14px}.habit-panel,.favorites-panel{padding:20px}.visual-section{padding:22px 24px 10px}.cover-wall>div{grid-template-columns:repeat(3,1fr)}}
@media(max-width:650px){.archive-layout{padding:10px 10px 0}.archive-header,.main-tabs{padding-left:17px;padding-right:17px}.archive-header{padding-top:15px;padding-bottom:12px}.brand{gap:10px}.brand h1{font-size:19px}.brand p{font-size:10px}.brand-mark{width:34px;height:34px;border-radius:8px}.local-badge{font-size:9px;max-width:85px}.main-tabs{gap:25px;border-radius:0 0 11px 11px}.main-tabs>button{font-size:12px;padding:10px 0 12px}.period-toolbar{gap:3px;padding:6px;margin:12px 0;border-radius:12px;justify-content:space-between}.period-switch button{padding:5px 12px}.date-nav{gap:0}.date-label{min-width:95px;font-size:10px}.refresh{display:none}.time-hero{min-height:245px;padding:25px 20px;align-items:flex-start;border-radius:8px;margin-bottom:12px}.hero-number{max-width:85%}.time-value strong{font-size:56px;font-weight:600}.time-value>span{font-size:10px}.eyebrow{font-size:10px}.hero-footnote{font-size:10px;gap:7px;margin-top:16px}.hero-aside{top:18px;right:17px;padding:5px 8px}.hero-aside strong{font-size:16px}.hero-aside>div>span{font-size:8px;max-width:45px}.hero-aside>div{gap:5px}.hero-artwork>.art-image,.hero-artwork>.art-crop{width:100%}.hero-artwork>i{background:linear-gradient(90deg,color-mix(in srgb,var(--bg) 85%,transparent),color-mix(in srgb,var(--bg) 35%,transparent)),linear-gradient(0deg,#0007,transparent)}.hero-artwork>div{right:18px;bottom:18px;max-width:80%;text-align:right}.hero-artwork strong{font-size:17px}.hero-artwork>div>span{font-size:9px}.hero-artwork small{font-size:8px}.visual-section{padding:18px 15px 8px;border-radius:8px}.section-heading h2{font-size:15px}.section-heading>div>span{font-size:10px}.visual-section>.section-heading>div:first-child{min-width:120px}.view-switch{border:1px solid var(--glass-line);padding:2px;gap:0}.view-switch button{padding:6px 8px;font-size:10px}.chart-stage{min-height:235px}.river-chart{height:235px}.river-chart canvas{height:185px}.chart-caption{font-size:8px}.lower-grid{grid-template-columns:1fr;gap:12px;padding-top:12px}.habit-panel,.favorites-panel{padding:20px 18px;border-radius:8px}.favorite{padding:9px 0}.mini-cover{width:42px;height:42px}.song-name strong{font-size:12px}.song-name small{font-size:10px}.archive-footer{font-size:9px;border-radius:7px;padding:12px 15px;opacity:.8}.rank-controls{padding:14px 16px;border-radius:8px;gap:14px}.rank-filters{margin-top:0}.rank-filters .search{padding:5px 8px;max-width:58%}.rank-filters select{max-width:40%;font-size:10px;padding:6px}.entity-switch button{font-size:14px}.richness{padding:14px 17px;border-radius:8px;margin:10px 0;gap:15px}.richness strong{font-size:23px}.richness>div>span{font-size:9px}.rank-window-grid{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:190px;gap:5px}.cover-window-0{grid-column:span 2;grid-row:span 1}.cover-window-1{grid-column:span 1}.cover-window-6,.cover-window-11{grid-column:span 2}.window-rank{font-size:8px;left:9px;top:9px;padding:3px 6px}.window-copy{left:12px;right:12px;bottom:13px}.window-copy>strong{font-size:17px}.window-copy>span:not(.window-facts){font-size:9px}.window-facts{font-size:8px;gap:5px}.window-facts em{display:none}.cover-window-0 .window-copy{left:18px;right:18px;bottom:18px}.cover-window-0 .window-copy>strong{font-size:24px}.cover-window-0 .window-copy>span:not(.window-facts){font-size:10px}.cover-window-0 .window-facts{font-size:9px;margin-top:4px}.cover-window-0 .window-rank{left:12px;top:12px}.cover-wall>div{grid-template-columns:repeat(2,1fr);grid-auto-rows:240px}.detail-cover-pane{height:220px}.detail-cover-pane .detail-title{left:18px;bottom:18px}.detail-cover-pane .detail-title h2{font-size:25px}.sheet-body{padding:20px 15px}.trajectory-summary{gap:15px;padding:15px}.trajectory-summary strong{font-size:23px}.stat-note{font-size:9px;padding:8px 11px}.detail-sheet{width:97%}}
.art-crop{container-type:size}.art-crop-area{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100cqw,calc(100cqh * var(--crop-ratio)));height:max(100cqh,calc(100cqw / var(--crop-ratio)))}.art-crop-area>img{position:absolute;max-width:none;object-fit:fill}.time-hero.rank-hero{display:none}
.archive-root{--glass:color-mix(in srgb,var(--bg) 58%,transparent)}.cover-wall>div{opacity:.95}.cover-wall>i{background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 18%,transparent),color-mix(in srgb,var(--bg) 40%,transparent) 50%,color-mix(in srgb,var(--bg) 78%,transparent));backdrop-filter:blur(4px) saturate(.8)}.hero-artwork>.art-image,.hero-artwork>.art-crop{width:100%}.low-motion .cover-wall>i{backdrop-filter:none}
`;var U0=`/* Folia Tempera-inspired Editorial Dot-Matrix Archive Poster & Seam Styling */

.dense-mode {
  /* Calm, refined print palette derived harmoniously from the active Folia host theme */
  --poster-paper: color-mix(in srgb, #ece7de 92%, var(--accent) 8%);
  --poster-ink: #17171c;
  --poster-ink-soft: color-mix(in srgb, var(--poster-ink) 58%, transparent);
  --poster-block: color-mix(in srgb, #25262d 86%, var(--bg) 14%);
  --poster-block-deep: color-mix(in srgb, var(--poster-block) 82%, #0e0e12);
  --poster-on-block: #f2ede3;
  --poster-on-block-soft: rgb(242 237 227 / 66%);
  --poster-title: color-mix(in srgb, #f5eedf 88%, var(--accent) 12%);
  --poster-extrude-1: color-mix(in srgb, var(--poster-block) 58%, var(--poster-title));
  --poster-extrude-2: color-mix(in srgb, var(--poster-block) 82%, #0b0b0f);
  --poster-accent: color-mix(in srgb, var(--accent) 88%, #f5eedf);

  /* Tactile dark precision dot-matrix plate mounted on warm archival paper */
  --poster-plate-bg: color-mix(in srgb, #181920 88%, var(--bg) 12%);
  --poster-plate-ink: #f0ece4;
  --poster-plate-muted: rgb(240 236 228 / 56%);
  --poster-dot-0: rgb(240 236 228 / 11%);
  --poster-dot-1: color-mix(in srgb, var(--accent) 34%, #262734);
  --poster-dot-2: color-mix(in srgb, var(--accent) 58%, #262734);
  --poster-dot-3: color-mix(in srgb, var(--accent) 84%, #f4efe6);
  --poster-dot-4: color-mix(in srgb, var(--accent) 62%, #fff8eb);

  --glass: color-mix(in srgb, var(--bg) 88%, var(--ink) 4%);
  --glass-line: color-mix(in srgb, var(--ink) 16%, transparent);
  --seam-card: rgb(242 237 227 / 7%);
  --seam-card-border: rgb(242 237 227 / 15%);
  --split-l: 56%;
  --split-r: 59%;
  background: var(--bg);
}

.dense-mode.daylight {
  --poster-paper: color-mix(in srgb, #f3efe7 94%, var(--accent) 6%);
  --poster-ink: #1b1920;
  --poster-block: color-mix(in srgb, #2e2c38 84%, var(--accent) 16%);
  --poster-title: #f6f0e4;
  --poster-accent: color-mix(in srgb, var(--accent) 78%, #ffffff);
  --poster-plate-bg: color-mix(in srgb, #1d1c26 88%, var(--accent) 12%);
}

/* ---------- Poster Root & Two-Tone Diagonal Ground ---------- */

.archive-poster {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  isolation: isolate;
  overflow: hidden;
  background: var(--poster-block);
  color: var(--poster-on-block);
}

.poster-ground {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

/* Upper warm halftone dot-matrix paper aligned pixel-exact with .poster-hatch */
.poster-paper {
  position: absolute;
  inset: 0;
  background-color: var(--poster-paper);
  background-image: radial-gradient(color-mix(in srgb, var(--poster-ink) 16%, transparent) 1px, transparent 1.35px);
  background-size: 9px 9px;
  clip-path: polygon(
    0 0,
    100% 0,
    100% var(--split-r),
    0 var(--split-l)
  );
}

/* Crisp Folia signature diagonal hatch stripe along the paper-to-block slash */
.poster-hatch {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    -58deg,
    color-mix(in srgb, var(--poster-ink) 56%, transparent) 0 1.8px,
    transparent 1.8px 8px
  );
  clip-path: polygon(
    0 var(--split-l),
    100% var(--split-r),
    100% calc(var(--split-r) + 20px),
    0 calc(var(--split-l) + 20px)
  );
}

/* Subtle halftone dot cloud fading softly in the lower deep charcoal block */
.poster-dots {
  position: absolute;
  right: -10%;
  bottom: 12%;
  width: 68%;
  height: 30%;
  background-image: radial-gradient(rgb(242 237 227 / 15%) 1.3px, transparent 1.7px);
  background-size: 10px 10px;
  mask-image: radial-gradient(closest-side, #000 32%, transparent);
  -webkit-mask-image: radial-gradient(closest-side, #000 32%, transparent);
}

/* Quiet giant outlined watermark glyph behind the lower block */
.poster-ghost {
  position: absolute;
  right: -0.06em;
  bottom: 42px;
  font-size: 210px;
  font-weight: 900;
  line-height: 0.85;
  letter-spacing: -0.06em;
  color: transparent;
  -webkit-text-stroke: 1.5px rgb(242 237 227 / 11%);
  white-space: nowrap;
  user-select: none;
}

/* ---------- Poster Foreground UI ---------- */

.poster-ui {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: rgb(242 237 227 / 22%) transparent;
}

/* ---------- Upper Paper Zone ---------- */

.poster-upper {
  flex: 0 0 calc(var(--split-l) + 1.5%);
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 13px 16px 10px;
  color: var(--poster-ink);
}

.poster-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 30px;
}

.poster-top-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

/* Native Folia Bravais circular embedded back button */
.archive-root .poster-upper .poster-back-btn {
  width: 28px;
  height: 28px;
  flex: none;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: color-mix(in srgb, var(--poster-ink) 10%, transparent);
  color: var(--poster-ink);
  transition: background 140ms ease, transform 120ms ease;
}
.archive-root .poster-upper .poster-back-btn:hover {
  background: color-mix(in srgb, var(--poster-ink) 18%, transparent);
}
.archive-root .poster-upper .poster-back-btn:active {
  transform: scale(0.94);
}

/* Scope dark print ink cleanly inside upper paper */
.archive-root .poster-upper button {
  color: var(--poster-ink);
}

.poster-upper .source-switch .archive-select > button {
  color: var(--poster-ink);
  font-size: 12px;
  font-weight: 800;
  padding: 3px 6px;
  border-radius: 4px;
}
.poster-upper .source-switch .archive-select > button:hover,
.poster-upper .source-switch .archive-select[data-open] > button {
  background: color-mix(in srgb, var(--poster-ink) 9%, transparent);
}
.poster-upper .source-switch .archive-select-menu {
  background: var(--poster-paper);
  border: 1px solid color-mix(in srgb, var(--poster-ink) 24%, transparent);
  box-shadow: 5px 5px 0 color-mix(in srgb, var(--poster-ink) 85%, transparent);
  border-radius: 3px;
}
.poster-upper .source-switch .archive-select-menu > [role=option] {
  color: var(--poster-ink-soft);
  border-radius: 2px;
}
.poster-upper .source-switch .archive-select-menu > [aria-selected=true],
.poster-upper .source-switch .archive-select-menu > [data-active] {
  color: var(--poster-ink);
  background: color-mix(in srgb, var(--poster-ink) 9%, transparent);
}

.poster-top-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* Crisp print-ruled period selector on upper paper */
.poster-period-tabs {
  display: inline-flex;
  border: 1px solid color-mix(in srgb, var(--poster-ink) 28%, transparent);
  border-radius: 3px;
  overflow: hidden;
  background: color-mix(in srgb, var(--poster-paper) 75%, transparent);
}

.archive-root .poster-period-tabs button {
  font-size: 10px;
  font-weight: 750;
  padding: 3px 7px;
  color: var(--poster-ink-soft);
  transition: background 140ms ease, color 140ms ease;
}
.archive-root .poster-period-tabs button:hover {
  color: var(--poster-ink);
  background: color-mix(in srgb, var(--poster-ink) 8%, transparent);
}
.archive-root .poster-period-tabs button.active {
  background: var(--poster-ink);
  color: var(--poster-paper);
}

.seam-topbar-actions {
  display: flex;
  align-items: center;
  gap: 2px;
}

.archive-root .poster-upper .seam-icon-btn {
  width: 26px;
  height: 26px;
  border-radius: 4px;
  display: grid;
  place-items: center;
  color: var(--poster-ink-soft);
  transition: background 140ms ease, color 140ms ease;
}
.archive-root .poster-upper .seam-icon-btn:hover:not(:disabled) {
  color: var(--poster-ink);
  background: color-mix(in srgb, var(--poster-ink) 10%, transparent);
}

/* ---------- CENTERPIECE STAGE: Mounted Dot-Matrix Plate ---------- */

.poster-matrix-stage {
  position: relative;
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 22px 10px 6px;
  min-height: 0;
}

/* Tempera viewfinder corner marks */
.poster-corners i {
  position: absolute;
  width: 11px;
  height: 11px;
  border: solid color-mix(in srgb, var(--poster-ink) 44%, transparent);
  border-width: 0;
  pointer-events: none;
}
.poster-corners .is-tl { left: 0; top: 6px; border-top-width: 1.5px; border-left-width: 1.5px; }
.poster-corners .is-tr { right: 14px; top: 6px; border-top-width: 1.5px; border-right-width: 1.5px; }
.poster-corners .is-bl { left: 0; bottom: 3px; border-bottom-width: 1.5px; border-left-width: 1.5px; }
.poster-corners .is-br { right: 14px; bottom: 3px; border-bottom-width: 1.5px; border-right-width: 1.5px; }

/* Vertical-rl archival margin text (inspired by Folia Album Poster scrap) */
.poster-scrap {
  position: absolute;
  top: 16px;
  right: -2px;
  max-height: 84%;
  overflow: hidden;
  writing-mode: vertical-rl;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.24em;
  color: color-mix(in srgb, var(--poster-ink) 64%, transparent);
  pointer-events: none;
  user-select: none;
}

/* The Hero Mounted Dot-Matrix Plate \u2014 tactile print card with hard offset shadow & archival tape */
.poster-matrix-plate {
  position: relative;
  width: 100%;
  padding: 15px 16px 13px;
  background: var(--poster-plate-bg);
  color: var(--poster-plate-ink);
  border: 1.5px solid var(--poster-ink);
  box-shadow: 8px 8px 0 var(--poster-ink);
  transform: rotate(-1.1deg);
  transition: transform 240ms ease, box-shadow 240ms ease;
}

.poster-matrix-plate:hover {
  transform: rotate(-0.35deg) translateY(-1px);
  box-shadow: 9px 10px 0 var(--poster-ink);
}

.low-motion .poster-matrix-plate,
.low-motion .poster-matrix-plate:hover {
  transform: none;
  box-shadow: 5px 5px 0 var(--poster-ink);
}

/* Subtle translucent archival masking tape pinning the top of the dot-matrix plate */
.poster-tape {
  position: absolute;
  top: -10px;
  left: 44%;
  width: 82px;
  height: 19px;
  background: rgb(216 211 198 / 74%);
  box-shadow: 0 1px 2px rgb(0 0 0 / 18%);
  transform: translateX(-50%) rotate(2.4deg);
  pointer-events: none;
}

.poster-matrix-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 9px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgb(240 236 228 / 11%);
}

.poster-viz-tabs {
  display: inline-flex;
  gap: 4px;
}

.archive-root .poster-matrix-plate .poster-viz-tabs button {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 3px;
  color: var(--poster-plate-muted);
  transition: background 140ms ease, color 140ms ease;
}
.archive-root .poster-matrix-plate .poster-viz-tabs button:hover {
  color: var(--poster-plate-ink);
  background: rgb(240 236 228 / 8%);
}
.archive-root .poster-matrix-plate .poster-viz-tabs button.active {
  background: var(--poster-dot-3);
  color: var(--poster-plate-bg);
}

.poster-matrix-tag {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  color: var(--poster-plate-muted);
  font-variant-numeric: tabular-nums;
}

.poster-matrix-body {
  animation: archive-enter 200ms ease-out both;
}

/* ---------- Dot-Matrix Heatmap Visual Language ---------- */

.poster-matrix-plate .heat-readout {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 11px;
}
.poster-matrix-plate .heat-readout strong {
  color: var(--poster-plate-ink);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.poster-matrix-plate .heat-readout span {
  color: var(--poster-plate-muted);
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 10px;
}

/* Annual 2-Half Stacked 365-Day Dot-Matrix Tapestry (ZERO horizontal scroll!) */
.annual-halves {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.annual-half {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.annual-half-months {
  display: grid;
  gap: 3px;
  font-size: 9.5px;
  font-weight: 700;
  color: var(--poster-plate-muted);
  letter-spacing: 0.02em;
}
.annual-half-months span {
  white-space: nowrap;
  overflow: visible;
}

.annual-half-grid {
  display: grid;
  gap: 3px;
}

/* Override legacy style.css annual min-width/min-height so 365-day tapestry fits crisp inside the mounted plate */
.poster-matrix-plate .annual .heat-cells {
  min-width: 0 !important;
  min-height: 0 !important;
  width: 100%;
  gap: 3px;
}
.poster-matrix-plate .annual .heat-cell {
  min-height: 0 !important;
  min-width: 0 !important;
  border-radius: 50%;
}
.poster-matrix-plate .heat-cell {
  min-height: 0;
}

/* Circular tactile LED/risograph dots for annual, weekly, and habits matrices */
.archive-root .poster-matrix-plate .heat-cell,
.archive-root .poster-matrix-plate .habit-row button {
  padding: 0;
  border: 0;
  background: var(--poster-dot-0);
  color: var(--poster-plate-muted);
  display: grid;
  place-items: center;
  transition: transform 140ms ease, filter 140ms ease, box-shadow 140ms ease;
}

.archive-root .poster-matrix-plate .heat-cell.is-dot,
.archive-root .poster-matrix-plate .habit-row button.is-dot {
  aspect-ratio: 1;
  width: 100%;
  height: auto;
  min-height: 0;
  border-radius: 50%;
}

.archive-root .poster-matrix-plate .heat-cell.is-day-dot {
  height: 32px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.archive-root .poster-matrix-plate .heat-cell.is-hour-dot {
  height: 30px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.archive-root .poster-matrix-plate .heat-cell[data-level="1"],
.archive-root .poster-matrix-plate .habit-row button[data-level="1"],
.poster-matrix-plate .heat-legend i[data-level="1"] {
  background: var(--poster-dot-1);
  color: var(--poster-plate-ink);
}
.archive-root .poster-matrix-plate .heat-cell[data-level="2"],
.archive-root .poster-matrix-plate .habit-row button[data-level="2"],
.poster-matrix-plate .heat-legend i[data-level="2"] {
  background: var(--poster-dot-2);
  color: var(--poster-plate-ink);
}
.archive-root .poster-matrix-plate .heat-cell[data-level="3"],
.archive-root .poster-matrix-plate .habit-row button[data-level="3"],
.poster-matrix-plate .heat-legend i[data-level="3"] {
  background: var(--poster-dot-3);
  color: var(--poster-plate-bg);
}
.archive-root .poster-matrix-plate .heat-cell[data-level="4"],
.archive-root .poster-matrix-plate .habit-row button[data-level="4"],
.poster-matrix-plate .heat-legend i[data-level="4"] {
  background: var(--poster-dot-4);
  color: var(--poster-plate-bg);
  box-shadow: 0 0 8px color-mix(in srgb, var(--poster-dot-4) 55%, transparent);
}
.poster-matrix-plate .heat-legend i[data-level="0"] {
  background: var(--poster-dot-0);
}

.archive-root .poster-matrix-plate .heat-cell.is-now {
  box-shadow: 0 0 0 1.5px var(--poster-plate-ink);
}

.archive-root .poster-matrix-plate .heat-cell:hover,
.archive-root .poster-matrix-plate .heat-cell:focus-visible,
.archive-root .poster-matrix-plate .habit-row button:hover {
  transform: scale(1.28);
  z-index: 3;
  filter: brightness(1.16);
  outline: 1.5px solid var(--poster-plate-ink);
  outline-offset: 0;
}

.poster-matrix-plate .heat-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 5px;
  margin-bottom: 5px;
  text-align: center;
  font-size: 9px;
  font-weight: 700;
  color: var(--poster-plate-muted);
}

.poster-matrix-plate .month .heat-cells,
.poster-matrix-plate .day .heat-cells {
  display: grid;
  gap: 5px;
  max-width: none;
}

.poster-matrix-plate .heat-week-axis {
  display: grid;
  grid-template-columns: 15px repeat(5, 1fr);
  font-size: 8.5px;
  color: var(--poster-plate-muted);
  margin-bottom: 4px;
  font-variant-numeric: tabular-nums;
}
.poster-matrix-plate .heat-week-axis span:last-child { text-align: right; }

.poster-matrix-plate .heat-weekly-matrix {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.poster-matrix-plate .heat-week-row {
  display: grid;
  grid-template-columns: 15px 1fr;
  align-items: center;
  gap: 4px;
}
.poster-matrix-plate .heat-week-label {
  font-size: 9px;
  color: var(--poster-plate-muted);
}
.poster-matrix-plate .heat-week-hours {
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  gap: 2.5px;
}

.poster-matrix-plate .habits { margin-top: 0; }
.poster-matrix-plate .habit-axis {
  grid-template-columns: 15px repeat(8, 1fr);
  margin-bottom: 5px;
  font-size: 8.5px;
  color: var(--poster-plate-muted);
}
.poster-matrix-plate .habit-row {
  grid-template-columns: 15px repeat(24, minmax(0, 1fr));
  gap: 2.5px;
  margin-bottom: 4px;
}
.poster-matrix-plate .habit-row > span {
  font-size: 9px;
  color: var(--poster-plate-muted);
}

.poster-matrix-plate .heat-footer {
  margin-top: 9px;
  padding-top: 7px;
  border-top: 1px solid rgb(240 236 228 / 9%);
  font-size: 9px;
  color: var(--poster-plate-muted);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.heat-legend {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}
.heat-legend i {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

/* Compact River & Line charts inside dark precision plate */
.poster-matrix-plate .river-chart { height: auto; }
.river-stage {
  position: relative;
  height: 178px;
  border-radius: 4px;
  overflow: hidden;
  background: rgb(0 0 0 / 24%);
}
.poster-matrix-plate .river-chart canvas { width: 100%; height: 100%; }
.poster-matrix-plate .river-hit-grid { inset: 0; }
.poster-matrix-plate .river-time { bottom: 4px; left: 3px; font-size: 9px; color: var(--poster-plate-muted); }
.poster-matrix-plate .line-chart { padding-top: 0; min-height: 0; color: var(--poster-plate-ink); }
.poster-matrix-plate .line-chart svg { height: 178px; width: 100%; }

/* ---------- Lower Deep Color Block (Tempera Editorial Print) ---------- */

.poster-lower {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 22px 72px; /* bottom safe area above Folia floating mini-player */
  color: var(--poster-on-block);
}

/* Rotated ink kicker tag straddling the diagonal cut (inspired by LINNE's \u4E13\u8F91\xB72022) */
.poster-kicker-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: -10px;
  margin-bottom: 4px;
  position: relative;
  z-index: 3;
}

.poster-kicker {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  background: color-mix(in srgb, var(--poster-ink) 99%, transparent);
  color: var(--poster-paper);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  transform: rotate(-1.6deg);
  box-shadow: 2px 2px 0 rgb(0 0 0 / 28%);
}
.poster-kicker.is-static {
  padding: 4px 10px;
}
.archive-root .poster-kicker button {
  color: var(--poster-paper);
  opacity: 0.72;
  font-size: 14px;
  line-height: 1;
  padding: 0 3px;
}
.archive-root .poster-kicker button:hover { opacity: 1; }
.poster-kicker label {
  position: relative;
  cursor: pointer;
  padding: 0 3px;
  font-variant-numeric: tabular-nums;
}
.poster-kicker input {
  position: absolute;
  inset: 0;
  opacity: 0;
  width: 100%;
  cursor: pointer;
}
.poster-kicker input::-webkit-calendar-picker-indicator {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.archive-root .poster-now-chip {
  font-size: 10px;
  font-weight: 750;
  padding: 3px 8px;
  border-radius: 2px;
  background: var(--poster-accent);
  color: var(--poster-ink);
}

.poster-mode-badge {
  margin-left: auto;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.16em;
  color: var(--poster-on-block-soft);
  opacity: 0.72;
}

/* Sculptural extruded display hero duration + tilted accent underline */
.poster-title-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.poster-hero-title {
  margin: 0;
  font-size: clamp(38px, 3.2vw, 50px);
  font-weight: 900;
  line-height: 0.96;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  color: var(--poster-title);
  text-shadow:
    0.03em 0.03em 0 var(--poster-extrude-1),
    0.06em 0.06em 0 var(--poster-extrude-2);
}

.poster-hero-title > small {
  font-size: 13px;
  font-weight: 700;
  color: var(--poster-on-block-soft);
  text-shadow: none;
  margin: 0 8px 0 3px;
  letter-spacing: 0.02em;
}

.poster-underline {
  width: 44%;
  height: 5px;
  background: var(--poster-accent);
  transform: rotate(-0.9deg);
}

/* Clean mid-dot editorial fact rows (replaces heavy 6-box SaaS grid) */
.poster-facts {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--poster-on-block-soft);
  font-variant-numeric: tabular-nums;
}

.poster-facts-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 2px 10px;
}

.poster-facts strong {
  color: var(--poster-on-block);
  font-weight: 800;
}

.poster-facts > span + span::before,
.poster-facts-row > span + span::before {
  content: '\xB7';
  margin-right: 10px;
  opacity: 0.45;
}

/* Empty State Callout (Issue #1 fix) */
.seam-empty-callout {
  padding: 9px 11px;
  border-radius: 3px;
  background: rgb(242 237 227 / 8%);
  border-left: 3px solid var(--poster-accent);
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.seam-empty-callout p {
  font-size: 11px;
  line-height: 1.5;
  color: var(--poster-on-block-soft);
}
.seam-empty-callout strong {
  color: var(--poster-on-block);
  font-weight: 750;
}
.seam-empty-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.archive-root .seam-empty-actions button {
  font-size: 10.5px;
  font-weight: 750;
  padding: 4px 9px;
  border-radius: 2px;
  background: var(--poster-paper);
  color: var(--poster-ink);
  box-shadow: 2px 2px 0 var(--poster-ink);
}
.archive-root .seam-empty-actions button:hover {
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 var(--poster-ink);
}

/* Bottom Wall Controls & Tactile Print Buttons */
.poster-bottom-controls {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid rgb(242 237 227 / 13%);
}

.seam-wall-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ribbon-entities {
  display: inline-flex;
  gap: 4px;
}
.archive-root .poster-lower .ribbon-entities button {
  font-size: 11px;
  font-weight: 650;
  padding: 3px 8px;
  border-radius: 3px;
  color: var(--poster-on-block-soft);
  transition: background 140ms ease, color 140ms ease;
}
.archive-root .poster-lower .ribbon-entities button:hover {
  color: var(--poster-on-block);
  background: rgb(242 237 227 / 8%);
}
.archive-root .poster-lower .ribbon-entities button.active {
  color: var(--poster-ink);
  background: var(--poster-paper);
  font-weight: 800;
}

.poster-lower .archive-select > button {
  height: 26px;
  border-radius: 3px;
  border: 1px solid rgb(242 237 227 / 22%);
  background: rgb(242 237 227 / 6%);
  color: var(--poster-on-block);
  font-size: 10.5px;
}
.poster-lower .archive-select-menu {
  background: var(--poster-plate-bg);
  border: 1px solid rgb(242 237 227 / 22%);
  border-radius: 3px;
  color: var(--poster-on-block);
}
.poster-lower .archive-select-menu > [role=option] {
  color: var(--poster-on-block-soft);
}
.poster-lower .archive-select-menu > [aria-selected=true],
.poster-lower .archive-select-menu > [data-active] {
  color: var(--poster-on-block);
  background: rgb(242 237 227 / 10%);
}

.seam-search {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 6px 10px;
  border-radius: 3px;
  background: rgb(0 0 0 / 20%);
  border: 1px solid rgb(242 237 227 / 16%);
  color: var(--poster-on-block-soft);
  transition: border-color 140ms ease, background 140ms ease;
}
.seam-search:focus-within {
  border-color: var(--poster-accent);
  background: rgb(0 0 0 / 32%);
  color: var(--poster-on-block);
}
.seam-search input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  outline: none;
  font-size: 11px;
  color: var(--poster-on-block);
}
.seam-search input::placeholder {
  color: var(--poster-on-block-soft);
  opacity: 0.72;
}
.archive-root .seam-search-clear {
  width: 18px;
  height: 18px;
  border-radius: 2px;
  display: grid;
  place-items: center;
  font-size: 13px;
  color: var(--poster-on-block-soft);
}

/* Tactile Folia Album Poster Print Buttons (crisp paper fill + hard ink offset shadow) */
.seam-play-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;
}

.archive-root .seam-btn-primary,
.archive-root .seam-btn-secondary {
  height: 35px;
  padding: 0 12px;
  border-radius: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.02em;
  transition: transform 120ms ease, box-shadow 120ms ease, background 140ms ease;
}

.archive-root .seam-btn-primary {
  background: var(--poster-paper);
  color: var(--poster-ink);
  border: 1px solid var(--poster-ink);
  box-shadow: 3px 3px 0 var(--poster-ink);
}
.archive-root .seam-btn-primary:hover:not(:disabled) {
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 var(--poster-ink);
}

.archive-root .seam-btn-secondary {
  background: rgb(242 237 227 / 10%);
  color: var(--poster-on-block);
  border: 1px solid rgb(242 237 227 / 32%);
  box-shadow: 3px 3px 0 rgb(0 0 0 / 45%);
}
.archive-root .seam-btn-secondary:hover:not(:disabled) {
  background: rgb(242 237 227 / 18%);
  transform: translate(-1px, -1px);
  box-shadow: 4px 4px 0 rgb(0 0 0 / 50%);
}

.seam-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 9px;
  color: var(--poster-on-block-soft);
  opacity: 0.68;
  padding-top: 2px;
}

.ribbon-error {
  font-size: 11px;
  padding: 7px 10px;
  border-radius: 3px;
  background: color-mix(in srgb, var(--poster-accent) 18%, transparent);
  color: var(--poster-on-block);
}
.ribbon-error button {
  margin-left: 8px;
  text-decoration: underline;
}

/* Detail & Settings Sheet polish */
.dense-mode .detail-sheet {
  border-radius: 0;
  border-left: 1px solid var(--glass-line);
}
.dense-mode .detail-cover-pane {
  margin-bottom: 12px;
  height: 240px;
  border-radius: 4px;
}
.dense-mode .sheet-body { padding: 22px; }
.dense-mode .sheet-header {
  padding: 14px 22px;
  font-size: 11px;
  min-height: 48px;
}
.dense-mode .sheet-header > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.sheet-header .detail-back {
  margin-left: auto;
  margin-right: 10px;
  font-size: 11px;
  border: 1px solid var(--glass-line);
  border-radius: 4px;
  padding: 4px 10px;
  white-space: nowrap;
}
.dense-mode .detail-title h2 {
  font-size: 28px;
  letter-spacing: -0.04em;
  font-weight: 800;
}
.dense-mode .settings-sheet h3 { margin-top: 22px; }

.dense-mode.low-motion .heat-cell:hover,
.dense-mode.low-motion .seam-btn-primary:hover,
.dense-mode.low-motion .seam-btn-secondary:hover { transform: none; }
.dense-mode.low-motion .archive-select-menu { backdrop-filter: none; }

/* Laptop 720p height polish so all controls + enlarged dot-matrix sit cleanly above Folia player bar */
@media (max-height: 780px) {
  .dense-mode { --split-l: 55%; --split-r: 58%; }
  .poster-upper { min-height: 0; padding: 10px 15px 6px; }
  .poster-matrix-stage { padding: 8px 19px 6px 5px; }
  .poster-matrix-plate { padding: 9px 12px 8px; box-shadow: 6px 6px 0 var(--poster-ink); }
  .poster-tape { width: 64px; height: 15px; top: -8px; }
  .poster-matrix-head { margin-bottom: 5px; padding-bottom: 5px; }
  .poster-matrix-plate .heat-readout { margin-bottom: 4px; font-size: 10px; }
  .annual-halves { gap: 5px; }
  .poster-matrix-plate .annual .heat-cells { gap: 2.5px; }
  .archive-root .poster-matrix-plate .heat-cell.is-day-dot,
  .archive-root .poster-matrix-plate .heat-cell.is-hour-dot { height: 24px; font-size: 10px; }
  .river-stage,
  .poster-matrix-plate .line-chart svg { height: 146px; }
  .poster-matrix-plate .heat-footer { margin-top: 5px; padding-top: 4px; }
  .poster-lower { padding: 15px 18px 36px; gap: 6px; }
  .poster-kicker-row { margin-top: -10px; margin-bottom: 2px; }
  .poster-hero-title { font-size: 34px; }
  .poster-underline { height: 4px; }
  .poster-facts { font-size: 11px; line-height: 1.4; gap: 2px; }
  .poster-bottom-controls { gap: 5px; padding-top: 6px; }
  .seam-search { padding: 4px 8px; }
  .archive-root .seam-btn-primary,
  .archive-root .seam-btn-secondary { height: 31px; font-size: 11px; }
  .poster-ghost { font-size: 155px; bottom: 26px; }
}

@media (max-width: 780px) {
  .poster-upper { min-height: 300px; }
  .poster-matrix-plate { transform: none; }
}
`;var q0=`.archive-root { color-scheme: dark; }
.archive-root.daylight { color-scheme: light; }

/* Cover artwork stays faithful; overlays and typography adapt cleanly to light/dark host themes. */
.archive-root {
  --cover-ink: #f7f4ee;
  --cover-shade: linear-gradient(180deg, rgb(0 0 0 / 5%) 32%, rgb(0 0 0 / 26%) 58%, rgb(0 0 0 / 88%) 100%);
  --cover-glass: rgb(16 14 20 / 68%);
  --cover-line: rgb(255 255 255 / 24%);
  --cover-text-shadow: 0 2px 14px rgb(0 0 0 / 48%);
}

.archive-root.daylight {
  --cover-ink: var(--ink);
  --cover-shade: linear-gradient(180deg, transparent 26%, color-mix(in srgb, var(--bg) 16%, transparent) 46%, color-mix(in srgb, var(--bg) 82%, transparent) 72%, color-mix(in srgb, var(--bg) 96%, transparent) 100%);
  --cover-glass: color-mix(in srgb, var(--bg) 86%, transparent);
  --cover-line: color-mix(in srgb, var(--ink) 22%, transparent);
  --cover-text-shadow: 0 1px 8px color-mix(in srgb, var(--bg) 68%, transparent);
}

.archive-root .cover-window { color: var(--cover-ink); }
.archive-root .window-primary { color: var(--cover-ink); }
.archive-root .window-shade,
.archive-root .detail-cover-pane > span { background: var(--cover-shade); }
.archive-root .window-copy { color: var(--cover-ink); text-shadow: var(--cover-text-shadow); }
.archive-root .missing-art .window-copy { background: none; }
.archive-root .window-facts i { background: currentColor; }
.archive-root .detail-cover-pane .detail-title { color: var(--cover-ink); text-shadow: var(--cover-text-shadow); }
.archive-root .detail-cover-pane .eyebrow { color: inherit; opacity: 0.8; }

.no-cover {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: linear-gradient(145deg, color-mix(in srgb, var(--accent) 16%, var(--bg)), color-mix(in srgb, var(--ink) 6%, var(--bg)));
  opacity: 0.9;
}
.no-cover b {
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -0.04em;
  opacity: 0.28;
}
.no-cover small {
  font-size: 10px;
  color: var(--muted);
  opacity: 0.7;
}

/* Custom dropdown styled to match Folia Bravais subtle chrome */
.archive-select {
  position: relative;
  flex: none;
  min-width: 96px;
  color: var(--ink);
  font-size: 11px;
  z-index: 15;
}

.archive-select > button {
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 4px 9px;
  border-radius: 8px;
  border: 1px solid var(--seam-card-border, var(--line));
  background: var(--seam-card, transparent);
  text-align: left;
  white-space: nowrap;
  font-weight: 600;
  transition: background 150ms ease, border-color 150ms ease;
}

.archive-select > button:hover,
.archive-select[data-open] > button {
  background: color-mix(in srgb, var(--ink) 10%, transparent);
  border-color: color-mix(in srgb, var(--ink) 28%, transparent);
}

.archive-select > button:focus-visible {
  outline: 1.5px solid var(--accent);
  outline-offset: 2px;
}

.archive-select > button svg {
  transition: transform 180ms ease;
  opacity: 0.65;
}
.archive-select[data-open] > button svg { transform: rotate(180deg); }

.archive-select-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 5px);
  min-width: 138px;
  padding: 4px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--bg) 94%, var(--ink) 4%);
  border: 1px solid color-mix(in srgb, var(--ink) 18%, transparent);
  backdrop-filter: blur(20px);
  box-shadow: 0 14px 36px rgb(0 0 0 / 42%);
  animation: archive-menu-enter 140ms ease-out both;
  transform-origin: top right;
  z-index: 30;
}

.archive-select[data-side=top] .archive-select-menu {
  top: auto;
  bottom: calc(100% + 5px);
  transform-origin: bottom right;
}

.archive-select-menu > [role=option] {
  min-height: 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 5px 9px;
  border-radius: 7px;
  cursor: pointer;
  color: var(--muted);
  font-size: 11px;
  font-weight: 500;
}

.archive-select-menu > [aria-selected=true] {
  color: var(--ink);
  font-weight: 650;
}

.archive-select-menu > [data-active] {
  color: var(--ink);
  background: color-mix(in srgb, var(--ink) 10%, transparent);
}

.archive-select-menu > [role=option] > span:last-child {
  color: var(--accent);
  font-size: 12px;
  min-width: 12px;
}

.ribbon-date label:focus-within,
.art-picker label:focus-within {
  outline: 1.5px solid var(--accent);
  outline-offset: 2px;
}

.setting-row input[type=checkbox] {
  accent-color: var(--accent);
  cursor: pointer;
}
.settings-sheet input[type=file] {
  accent-color: var(--accent);
}

@keyframes archive-menu-enter {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
  to { opacity: 1; transform: none; }
}
`;async function L0(t,e,a){let n=[...new Set(e)],l=new Map,i=()=>{l.clear();let r=1;for(let s=0;s<r;s+=500){let c=t.getQueue({offset:s,limit:500});r=c.length,c.items.forEach(({song:m},h)=>{let d=ze(m);l.has(d)||l.set(d,s+h)})}};i();let o=0;for(let r of n){let s=t.getState().song;if(!s||ze(s)!==r||!s.ref){let m=()=>{let h=l.get(r);return h===void 0?null:t.getQueue({offset:h,limit:1}).items[0]?.song||null};s=m(),(!s||ze(s)!==r||!s.ref)&&(i(),s=m())}if(!s||ze(s)!==r||!s.ref)continue;(a==="play"&&o===0?await t.playSong(s):t.enqueue(s))&&o++}return{added:o,missing:n.length-o}}function kr(t){return t?t.major>1||t.major===1&&t.minor>=7:!1}var Y0=t=>({play:(e,a)=>L0(t.playback,e,a),artworks:e=>t.rpc.call("archive.artworks",e),saveArtwork:(e,a)=>t.rpc.call("archive.artwork.save",e,a),query:e=>t.rpc.call("archive.query",e),records:e=>t.rpc.call("archive.records",e),trajectory:(e,a)=>t.rpc.call("archive.trajectory",e,a),settings:e=>t.rpc.call("archive.settings",e),exportBackup:()=>t.rpc.call("archive.export"),importBackup:e=>t.rpc.call("archive.import",e)});function j0(t,e,a){let n=!1,l="",i=new Set,o=()=>{let r=t(),{song:s,contextSong:c,url:m}=r;return!s||!c||!m||ze(s)!==ze(c)||ka(s.album||"")!==ka(c.album||"")?null:{key:ze(s),url:m,identity:JSON.stringify([ze(s),s.source,s.id,s.album,m])}};return{async capture(){let r="";try{let s=o();if(n||!s||s.identity===l||i.has(s.identity))return!1;r=s.identity,i.add(r);let c=await e(s.url);return n||o()?.identity!==r?!1:(await a(s.key,c),l=r,!0)}catch{return!1}finally{r&&i.delete(r)}},dispose(){n=!0}}}var Tt=class extends Error{},mu=()=>new Tt("Folia \u767B\u5F55\u5DF2\u66F4\u6539\uFF0C\u65E7\u8BF7\u6C42\u5DF2\u53D6\u6D88\uFF0C\u8BF7\u91CD\u65B0\u540C\u6B65"),zr=()=>({config:{endpoint:"Folium platform.raw",accountKey:"",mappings:{}},loggedIn:!1,nickname:"",ranks:{},reports:{}}),zn={"not-signed-in":"\u8BF7\u5148\u5728 Folia \u9996\u9875\u767B\u5F55\u7F51\u6613\u4E91","session-expired":"\u7F51\u6613\u4E91\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u5728 Folia \u9996\u9875\u91CD\u65B0\u767B\u5F55",unsupported:"\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u7F51\u6613\u4E91\u8BFB\u53D6\u63A5\u53E3\uFF1B\u65E7\u7A33\u5B9A\u7248\u8BF7\u7EE7\u7EED\u4F7F\u7528\u542C\u6B4C\u6863\u6848 v1.2.4","endpoint-denied":"\u5BBF\u4E3B\u672A\u5F00\u653E\u6B64\u8BFB\u53D6\u63A5\u53E3\uFF0C\u8BF7\u68C0\u67E5 Folia \u7248\u672C","vip-required":"\u7F51\u6613\u4E91\u8981\u6C42\u4F1A\u5458\u624D\u80FD\u8BFB\u53D6\u6B64\u62A5\u544A","rate-limited":"\u7F51\u6613\u4E91\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",network:"\u65E0\u6CD5\u8FDE\u63A5\u7F51\u6613\u4E91\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5","account-changed":"Folia \u767B\u5F55\u5DF2\u66F4\u6539\uFF0C\u65E7\u8BF7\u6C42\u5DF2\u4E22\u5F03\uFF0C\u8BF7\u91CD\u65B0\u540C\u6B65",aborted:"\u8BF7\u6C42\u5DF2\u53D6\u6D88"};function X0(t,e={}){let a=!1,n=0,l,i=null,o=Promise.resolve(),r=new Set,s=b=>{if(!a)for(let T of r)T(b);return b},c=b=>{let T=o.then(b);return o=T.catch(()=>{}),T},m=()=>kr(t.host?.folium)&&typeof t.account?.getState=="function",h=()=>{try{return m()?t.account.getState("netease"):null}catch{return null}},d=b=>b?.status==="signed-in"&&typeof b.accountKey=="string"&&b.accountKey.length>0&&b.accountKey.length<=256?b.accountKey:null,v=()=>{let b=h(),T=d(b);return l!==void 0&&T!==l&&(n++,i&&(i.reason="account",i.controller.abort()),s(zr()),c(()=>t.rpc.call("netease.invalidate")).catch(()=>{})),l=T,b},w=b=>{if(v(),a||b.reason==="dispose")throw new Tt("\u6A21\u7EC4\u5DF2\u505C\u7528");if(b.generation!==n||b.reason==="account"||l!==b.accountKey)throw mu();if(b.controller.signal.aborted)throw new Tt("\u5DF2\u53D6\u6D88\u540C\u6B65\uFF0C\u4FDD\u7559\u5DF2\u4FDD\u5B58\u7684\u6570\u636E")};l=d(h());let A=m()?t.events.on("account.changed",b=>{b?.providerId==="netease"&&v()}):()=>{},S=async(b,T,...E)=>{let O=await c(async()=>(w(b),t.rpc.call(T,...E)));return w(b),s(O)},u=async()=>{if(a)throw new Tt("\u6A21\u7EC4\u5DF2\u505C\u7528");return v(),c(async()=>{let b=d(v()),T=await t.rpc.call("netease.state");return!b||T.config.accountKey!==b?(await t.rpc.call("netease.invalidate"),zr()):d(v())!==b?(await t.rpc.call("netease.invalidate"),zr()):T})},p=async b=>{if(a)throw new Tt("\u6A21\u7EC4\u5DF2\u505C\u7528");if(i)throw new Tt("\u6B63\u5728\u540C\u6B65\uFF0C\u8BF7\u7A0D\u5019\u6216\u5148\u53D6\u6D88");let T=v(),E=d(T);if(!m())throw new Tt("\u7F51\u6613\u4E91\u6863\u6848\u9700\u8981 Folium 1.7 \u6216 Folium 2\uFF08Folia >=0.8.0\uFF09\uFF1B\u65E7\u7A33\u5B9A\u7248\u8BF7\u7EE7\u7EED\u4F7F\u7528\u542C\u6B4C\u6863\u6848 v1.2.4");if(!E)throw new Tt(T?.status==="unknown"?"\u5BBF\u4E3B\u5C1A\u672A\u786E\u8BA4\u7F51\u6613\u4E91\u767B\u5F55\u72B6\u6001\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5":zn["not-signed-in"]);let O={accountKey:E,generation:n,controller:new AbortController};i=O;try{return await o,w(O),await b(O)}finally{i===O&&(i=null)}},f=async b=>(w(b),S(b,"netease.account",{accountKey:b.accountKey,nickname:h()?.user?.nickname||"\u7F51\u6613\u4E91\u7528\u6237"})),g=async(b,T,E={})=>{w(b);let O=t.experimental?.["platform.raw"];try{if(typeof O?.request!="function"||typeof O.describe!="function"||!O.describe("netease").supported)throw new Tt(zn.unsupported)}catch{throw new Tt(zn.unsupported)}let R=new AbortController,q,Q=()=>{},D=new Promise((L,B)=>{Q=()=>{R.abort(),B(new Tt("\u5DF2\u53D6\u6D88\u540C\u6B65\uFF0C\u4FDD\u7559\u5DF2\u4FDD\u5B58\u7684\u6570\u636E"))},b.controller.signal.addEventListener("abort",Q,{once:!0}),q=setTimeout(()=>{R.abort(),B(new Tt("\u7F51\u6613\u4E91\u8BF7\u6C42\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"))},e.timeoutMs??2e4)});try{let L=await Promise.race([D,O.request("netease",T,E,{signal:R.signal})]);if(w(b),L.accountKey!==b.accountKey)throw mu();let B=L.body;if(!B||typeof B!="object"||Array.isArray(B))throw new Tt("\u7F51\u6613\u4E91\u54CD\u5E94\u683C\u5F0F\u53D8\u5316\uFF0C\u4FDD\u7559\u4E0A\u6B21\u7ED3\u679C");if(new TextEncoder().encode(JSON.stringify(B)).byteLength>4*1024*1024)throw new Tt("\u7F51\u6613\u4E91\u54CD\u5E94\u8FC7\u5927\uFF0C\u5DF2\u505C\u6B62\u5904\u7406");if(B.code!==200)throw new Tt(B.code===429?zn["rate-limited"]:B.code===301||B.code===401?zn["session-expired"]:B.code===403?zn["vip-required"]:"\u7F51\u6613\u4E91\u672A\u63D0\u4F9B\u6B64\u6570\u636E\uFF0C\u4FDD\u7559\u4E0A\u6B21\u7ED3\u679C");return B}catch(L){if(w(b),L instanceof Tt)throw L;let B=L?.code;throw new Tt(typeof B=="string"?B.startsWith("permission-denied:")?"\u8BF7\u5728\u6A21\u7EC4\u9762\u677F\u6388\u6743\u7F51\u6613\u4E91\u53EA\u8BFB\u6743\u9650":zn[B]||"\u7F51\u6613\u4E91\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5BBF\u4E3B\u517C\u5BB9\u6027":"\u7F51\u6613\u4E91\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u5BBF\u4E3B\u517C\u5BB9\u6027")}finally{clearTimeout(q),b.controller.signal.removeEventListener("abort",Q)}};return{state:u,subscribe:b=>(r.add(b),()=>{r.delete(b)}),configure:b=>p(async T=>{if(b.accountKey!==T.accountKey)throw mu();return await f(T),S(T,"netease.configure",b)}),connect:()=>p(f),sync:b=>p(async T=>{if(!["week","all"].includes(b))throw new Tt("\u699C\u5355\u8303\u56F4\u65E0\u6548");await f(T);let E=await g(T,"user_record",{type:b==="week"?1:0});return S(T,"netease.rank",T.accountKey,b,{code:E.code,[b==="week"?"weekData":"allData"]:E[b==="week"?"weekData":"allData"]})}),reports:()=>p(async b=>{let T=await f(b);for(let E of["total","week","month"]){let O;try{if(O=await g(b,E==="total"?"listen_data_total":"listen_data_realtime_report",E==="total"?{}:{type:E}),!O.data)throw new Tt("\u5E73\u53F0\u62A5\u544A\u7ED3\u6784\u53D8\u5316\uFF0C\u4FDD\u7559\u4E0A\u6B21\u7ED3\u679C");A0(E,O.data)}catch(R){w(b),T=await S(b,"netease.report",b.accountKey,E,null,R instanceof Tt?R.message:"\u5E73\u53F0\u62A5\u544A\u7ED3\u6784\u53D8\u5316\uFF0C\u4FDD\u7559\u4E0A\u6B21\u7ED3\u679C");continue}T=await S(b,"netease.report",b.accountKey,E,{code:O.code,data:O.data})}return T}),cancel(){i&&(i.reason="cancel",i.controller.abort())},clear:async()=>{if(a)throw new Tt("\u6A21\u7EC4\u5DF2\u505C\u7528");return n++,i&&(i.reason="cancel",i.controller.abort()),s(zr()),c(async()=>s(await t.rpc.call("netease.invalidate")))},dispose(){a=!0,A(),i&&(i.reason="dispose",i.controller.abort()),r.clear()}}}async function G0(t,e,a){if(t.getQueue({offset:0,limit:1}).kind==="stage")throw new Error("\u8BF7\u5148\u9000\u51FA\u5916\u90E8 Stage \u64AD\u653E\uFF0C\u518D\u64AD\u653E\u7F51\u6613\u4E91\u699C\u5355");if(!e.some(r=>r.id===a))throw new Error("\u6240\u9009\u6B4C\u66F2\u4E0D\u5728\u5F53\u524D\u699C\u5355\u4E2D");let n=[a,...new Set(e.map(r=>r.id).filter(r=>r!==a))],l=r=>{let s=h=>h?.source==="netease"&&h.id===r&&!!h.ref,c=t.getState().song;if(s(c))return c;let m=1;for(let h=0;h<m;h+=500){let d=t.getQueue({offset:h,limit:500});m=d.length;let v=d.items.findIndex(w=>s(w.song));if(v>=0){let w=t.getQueue({offset:h+v,limit:1}).items[0]?.song;return s(w)?w:null}}return null},i=l(a);if(!i)throw new Error("\u6240\u9009\u7F51\u6613\u4E91\u6B4C\u66F2\u4E0D\u5728\u5F53\u524D Folia \u4F1A\u8BDD\u4E2D\uFF1B\u8BF7\u5148\u5728 Folia \u6253\u5F00\u5176\u6B4C\u5355\u6216\u64AD\u653E\u8BE5\u6B4C\u66F2\uFF0C\u518D\u91CD\u8BD5\u3002\u539F\u961F\u5217\u672A\u66F4\u6539");if(!await t.playSong(i))throw new Error("Folia \u672A\u63A5\u53D7\u6240\u9009\u6B4C\u66F2\u7684\u64AD\u653E\u8BF7\u6C42\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6B4C\u5355");let o=1;for(let r of n.slice(1)){let s=l(r);s&&t.enqueue(s)&&o++}return{added:o,missing:n.length-o}}var K0=nt(Ot(),1);function f2(t){if(t.env.context!=="main")return;if(!kr(t.host?.folium))throw new Error("\u6B64\u7248\u672C\u542C\u6B4C\u6863\u6848\u9700\u8981 Folium 1.7 / Folium 2\uFF08Folia >=0.8.0\uFF09\uFF1B\u65E7\u7A33\u5B9A\u7248\u8BF7\u4F7F\u7528 v1.2.4 \u6216 v1.3.3\u3002");let e=Y0(t),a=new Map,n=X0(t),l={...n,play:(S,u)=>G0(t.playback,S,u)},i=!1,o=!1,r=!1;async function s(){if(!i){i=!0;try{for(let[S,u]of a)await t.rpc.call("archive.record",u),a.get(S)?.revision===u.revision&&a.delete(S);o=!1}catch(S){o||(t.log.error("\u542C\u6B4C\u6863\u6848\u4FDD\u5B58\u5931\u8D25\uFF0C\u5C06\u81EA\u52A8\u91CD\u8BD5\u3002",String(S)),t.ui.toast("\u542C\u6B4C\u6863\u6848\u6682\u672A\u4FDD\u5B58\uFF0C\u6B63\u5728\u7B49\u5F85\u91CD\u8BD5",{type:"error"})),o=!0}finally{i=!1}}}let c=new dr(S=>{a.set(S.id,S),S.closed&&s()}),m=(S=!1)=>{if(!r)try{let u=t.playback.getState(),p=t.playback.getQueue({limit:1});c.sample(p.kind==="stage"?{...u,song:null}:u,Date.now(),performance.now(),S)}catch{}},h=[t.every(1e3,()=>m()),t.every(5e3,()=>{c.checkpoint(),s()}),t.events.on("playback.songChanged",()=>m()),t.events.on("playback.stateChanged",()=>{m(),c.checkpoint(),s()}),t.events.on("playback.seeked",()=>m(!0)),t.events.on("playback.failed",()=>{c.dispose(),s()})],d=null,v=t.registries.homeTabs.register({id:"archive",label:{"zh-CN":"\u542C\u6B4C\u6863\u6848",en:"Listening archive"},mount(S,u){let p=document.createElement("style");p.textContent=H0+B0+U0+q0;let f=document.createElement("div");f.className="archive-mount",S.append(p,f);let g=(0,Q0.createRoot)(f);d=g;let b=t.ui.back?()=>{t.ui.back?.()}:void 0,T=()=>{let O=u.getTheme();g.render((0,K0.jsx)(R0,{service:e,cloud:l,theme:{...O,fontStack:t.theme?.resolveFontStack?.(O)},onBack:b}))};T();let E=u.onChange(T);return()=>{E(),g.unmount(),d=null,p.remove(),f.remove()}}}),w=t.registries.commands.register({id:"open",label:{"zh-CN":"\u6253\u5F00\u542C\u6B4C\u6863\u6848",en:"Open listening archive"},run:()=>t.ui.openHomeTab("archive")});m();let A=t.registries.stageLayers.register({id:"cover-archive",slot:"app.overlay",mount(S,u){let p=j0(()=>({song:t.playback.getState().song,contextSong:u.song,url:u.getCoverUrl()}),async g=>{let b=new Image;b.crossOrigin="anonymous",b.src=g,await b.decode();let T=document.createElement("canvas"),E=Math.min(1,640/Math.max(b.naturalWidth,b.naturalHeight));return T.width=Math.max(1,Math.round(b.naturalWidth*E)),T.height=Math.max(1,Math.round(b.naturalHeight*E)),T.getContext("2d").drawImage(b,0,0,T.width,T.height),T.toDataURL("image/webp",.86)},e.saveArtwork);p.capture();let f=u.onChange(()=>void p.capture());return()=>{p.dispose(),f()}}});return()=>{n.dispose(),m(),r=!0,c.dispose(),s(),h.forEach(S=>S()),v.unregister(),w.unregister(),A.unregister()}}export{f2 as default};
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
