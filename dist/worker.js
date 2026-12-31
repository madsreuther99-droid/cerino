var A1=Object.defineProperty;var l=(r,e)=>A1(r,"name",{value:e,configurable:!0});var I=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(a){throw t=[a],a}};var nh=(r,e)=>{for(var t in e)A1(r,t,{get:e[t],enumerable:!0})};var $1,Pe,Ut=I(()=>{$1=!!(typeof process<"u"&&process.version),Pe={value:{followSymlinks:!0,ScreenRecorder:class{static{l(this,"ScreenRecorder")}constructor(){throw new Error("ScreenRecorder is not available in this environment")}},readFile:l((()=>{throw new Error("readFile is not available in this environment")}),"readFile"),writeFile:l(()=>{throw new Error("writeFile is not available in this environment")},"writeFile"),openFileForWriting:l(()=>{throw new Error("openFileForWriting is not available in this environment")},"openFileForWriting"),createWriteStream:l(()=>{throw new Error("createWriteStream is not available in this environment")},"createWriteStream"),mkdir:l(()=>{throw new Error("mkdir is not available in this environment")},"mkdir")}}});var B,aa,oe=I(()=>{Ut();B={cdpSend:"puppeteer:protocol:SEND \u25BA",cdpReceive:"puppeteer:protocol:RECV \u25C0",bidiSend:"puppeteer:webDriverBiDi:SEND \u25BA",bidiReceive:"puppeteer:webDriverBiDi:RECV \u25C0",error:"puppeteer:error",ffmpeg:"puppeteer:ffmpeg"},aa=l(r=>{if($1){let i=Pe.value.debuglog?.(r);return!i||!i.enabled?void 0:(...n)=>{i(...n)}}let e=globalThis.__PUPPETEER_DEBUG;if(!(!e||!(e==="*"||(e.endsWith("*")?r.startsWith(e.slice(0,-1)):r===e))))return(...i)=>{console.log(`${r}:`,...i)}},"debug")});function Vt(r,e){if(typeof e!="function"&&e!==null)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");Fo(r,e);function t(){this.constructor=r}l(t,"__"),r.prototype=e===null?Object.create(e):(t.prototype=e.prototype,new t)}function Ch(r,e,t,a){function i(n){return n instanceof t?n:new t(function(o){o(n)})}return l(i,"adopt"),new(t||(t=Promise))(function(n,o){function s(d){try{h(a.next(d))}catch(p){o(p)}}l(s,"fulfilled");function c(d){try{h(a.throw(d))}catch(p){o(p)}}l(c,"rejected");function h(d){d.done?n(d.value):i(d.value).then(s,c)}l(h,"step"),h((a=a.apply(r,[])).next())})}function al(r,e){var t={label:0,sent:l(function(){if(n[0]&1)throw n[1];return n[1]},"sent"),trys:[],ops:[]},a,i,n,o=Object.create((typeof Iterator=="function"?Iterator:Object).prototype);return o.next=s(0),o.throw=s(1),o.return=s(2),typeof Symbol=="function"&&(o[Symbol.iterator]=function(){return this}),o;function s(h){return function(d){return c([h,d])}}function c(h){if(a)throw new TypeError("Generator is already executing.");for(;o&&(o=0,h[0]&&(t=0)),t;)try{if(a=1,i&&(n=h[0]&2?i.return:h[0]?i.throw||((n=i.return)&&n.call(i),0):i.next)&&!(n=n.call(i,h[1])).done)return n;switch(i=0,n&&(h=[h[0]&2,n.value]),h[0]){case 0:case 1:n=h;break;case 4:return t.label++,{value:h[1],done:!1};case 5:t.label++,i=h[1],h=[0];continue;case 7:h=t.ops.pop(),t.trys.pop();continue;default:if(n=t.trys,!(n=n.length>0&&n[n.length-1])&&(h[0]===6||h[0]===2)){t=0;continue}if(h[0]===3&&(!n||h[1]>n[0]&&h[1]<n[3])){t.label=h[1];break}if(h[0]===6&&t.label<n[1]){t.label=n[1],n=h;break}if(n&&t.label<n[2]){t.label=n[2],t.ops.push(h);break}n[2]&&t.ops.pop(),t.trys.pop();continue}h=e.call(r,t)}catch(d){h=[6,d],i=0}finally{a=n=0}if(h[0]&5)throw h[1];return{value:h[0]?h[1]:void 0,done:!0}}}function Ya(r){var e=typeof Symbol=="function"&&Symbol.iterator,t=e&&r[e],a=0;if(t)return t.call(r);if(r&&typeof r.length=="number")return{next:l(function(){return r&&a>=r.length&&(r=void 0),{value:r&&r[a++],done:!r}},"next")};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function Ea(r,e){var t=typeof Symbol=="function"&&r[Symbol.iterator];if(!t)return r;var a=t.call(r),i,n=[],o;try{for(;(e===void 0||e-- >0)&&!(i=a.next()).done;)n.push(i.value)}catch(s){o={error:s}}finally{try{i&&!i.done&&(t=a.return)&&t.call(a)}finally{if(o)throw o.error}}return n}function Xa(r,e,t){if(arguments.length===2)for(var a=0,i=e.length,n;a<i;a++)(n||!(a in e))&&(n||(n=Array.prototype.slice.call(e,0,a)),n[a]=e[a]);return r.concat(n||Array.prototype.slice.call(e))}function Ja(r){return this instanceof Ja?(this.v=r,this):new Ja(r)}function Ph(r,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var a=t.apply(r,e||[]),i,n=[];return i=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",o),i[Symbol.asyncIterator]=function(){return this},i;function o(u){return function(m){return Promise.resolve(m).then(u,p)}}function s(u,m){a[u]&&(i[u]=function(g){return new Promise(function(w,b){n.push([u,g,w,b])>1||c(u,g)})},m&&(i[u]=m(i[u])))}function c(u,m){try{h(a[u](m))}catch(g){f(n[0][3],g)}}function h(u){u.value instanceof Ja?Promise.resolve(u.value.v).then(d,p):f(n[0][2],u)}function d(u){c("next",u)}function p(u){c("throw",u)}function f(u,m){u(m),n.shift(),n.length&&c(n[0][0],n[0][1])}}function Mh(r){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var e=r[Symbol.asyncIterator],t;return e?e.call(r):(r=typeof Ya=="function"?Ya(r):r[Symbol.iterator](),t={},a("next"),a("throw"),a("return"),t[Symbol.asyncIterator]=function(){return this},t);function a(n){t[n]=r[n]&&function(o){return new Promise(function(s,c){o=r[n](o),i(s,c,o.done,o.value)})}}function i(n,o,s,c){Promise.resolve(c).then(function(h){n({value:h,done:s})},o)}}function we(r){return typeof r=="function"}function Ho(r){var e=l(function(a){Error.call(a),a.stack=new Error().stack},"_super"),t=r(e);return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}function hn(r,e){if(r){var t=r.indexOf(e);0<=t&&r.splice(t,1)}}function il(r){return r instanceof bi||r&&"closed"in r&&we(r.remove)&&we(r.add)&&we(r.unsubscribe)}function J1(r){we(r)?r():r.unsubscribe()}function nl(r){Th.setTimeout(function(){throw r})}function Ta(){}function un(r){r()}function cn(r){nl(r)}function xh(r){throw r}function zt(r){return r}function ol(){for(var r=[],e=0;e<arguments.length;e++)r[e]=arguments[e];return sl(r)}function sl(r){return r.length===0?zt:r.length===1?r[0]:l(function(t){return r.reduce(function(a,i){return i(a)},t)},"piped")}function Y1(r){var e;return(e=r??Eh.Promise)!==null&&e!==void 0?e:Promise}function _h(r){return r&&we(r.next)&&we(r.error)&&we(r.complete)}function zh(r){return r&&r instanceof Go||_h(r)&&il(r)}function Bh(r){return we(r?.lift)}function Ye(r){return function(e){if(Bh(e))return e.lift(function(t){try{return r(t,this)}catch(a){this.error(a)}});throw new TypeError("Unable to lift unknown Observable type")}}function Ve(r,e,t,a,i){return new Ih(r,e,t,a,i)}function Fh(r){return r&&we(r.schedule)}function ul(r){return r[r.length-1]}function fn(r){return Fh(ul(r))?r.pop():void 0}function Hh(r,e){return typeof ul(r)=="number"?r.pop():e}function hl(r){return we(r?.then)}function dl(r){return we(r[Wo])}function pl(r){return Symbol.asyncIterator&&we(r?.[Symbol.asyncIterator])}function fl(r){return new TypeError("You provided "+(r!==null&&typeof r=="object"?"an invalid object":"'"+r+"'")+" where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")}function Gh(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}function gl(r){return we(r?.[ml])}function wl(r){return Ph(this,arguments,l(function(){var t,a,i,n;return al(this,function(o){switch(o.label){case 0:t=r.getReader(),o.label=1;case 1:o.trys.push([1,,9,10]),o.label=2;case 2:return[4,Ja(t.read())];case 3:return a=o.sent(),i=a.value,n=a.done,n?[4,Ja(void 0)]:[3,5];case 4:return[2,o.sent()];case 5:return[4,Ja(i)];case 6:return[4,o.sent()];case 7:return o.sent(),[3,2];case 8:return[3,10];case 9:return t.releaseLock(),[7];case 10:return[2]}})},"readableStreamLikeToAsyncGenerator_1"))}function yl(r){return we(r?.getReader)}function lt(r){if(r instanceof Ge)return r;if(r!=null){if(dl(r))return Wh(r);if(Vo(r))return Uh(r);if(hl(r))return Vh(r);if(pl(r))return bl(r);if(gl(r))return qh(r);if(yl(r))return $h(r)}throw fl(r)}function Wh(r){return new Ge(function(e){var t=r[Wo]();if(we(t.subscribe))return t.subscribe(e);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function Uh(r){return new Ge(function(e){for(var t=0;t<r.length&&!e.closed;t++)e.next(r[t]);e.complete()})}function Vh(r){return new Ge(function(e){r.then(function(t){e.closed||(e.next(t),e.complete())},function(t){return e.error(t)}).then(null,nl)})}function qh(r){return new Ge(function(e){var t,a;try{for(var i=Ya(r),n=i.next();!n.done;n=i.next()){var o=n.value;if(e.next(o),e.closed)return}}catch(s){t={error:s}}finally{try{n&&!n.done&&(a=i.return)&&a.call(i)}finally{if(t)throw t.error}}e.complete()})}function bl(r){return new Ge(function(e){Jh(r,e).catch(function(t){return e.error(t)})})}function $h(r){return bl(wl(r))}function Jh(r,e){var t,a,i,n;return Ch(this,void 0,void 0,function(){var o,s;return al(this,function(c){switch(c.label){case 0:c.trys.push([0,5,6,11]),t=Mh(r),c.label=1;case 1:return[4,t.next()];case 2:if(a=c.sent(),!!a.done)return[3,4];if(o=a.value,e.next(o),e.closed)return[2];c.label=3;case 3:return[3,1];case 4:return[3,11];case 5:return s=c.sent(),i={error:s},[3,11];case 6:return c.trys.push([6,,9,10]),a&&!a.done&&(n=t.return)?[4,n.call(t)]:[3,8];case 7:c.sent(),c.label=8;case 8:return[3,10];case 9:if(i)throw i.error;return[7];case 10:return[7];case 11:return e.complete(),[2]}})})}function Ma(r,e,t,a,i){a===void 0&&(a=0),i===void 0&&(i=!1);var n=e.schedule(function(){t(),i?r.add(this.schedule(null,a)):this.unsubscribe()},a);if(r.add(n),!i)return n}function kl(r,e){return e===void 0&&(e=0),Ye(function(t,a){t.subscribe(Ve(a,function(i){return Ma(a,r,function(){return a.next(i)},e)},function(){return Ma(a,r,function(){return a.complete()},e)},function(i){return Ma(a,r,function(){return a.error(i)},e)}))})}function Sl(r,e){return e===void 0&&(e=0),Ye(function(t,a){a.add(r.schedule(function(){return t.subscribe(a)},e))})}function Yh(r,e){return lt(r).pipe(Sl(e),kl(e))}function Xh(r,e){return lt(r).pipe(Sl(e),kl(e))}function Zh(r,e){return new Ge(function(t){var a=0;return e.schedule(function(){a===r.length?t.complete():(t.next(r[a++]),t.closed||this.schedule())})})}function Qh(r,e){return new Ge(function(t){var a;return Ma(t,e,function(){a=r[ml](),Ma(t,e,function(){var i,n,o;try{i=a.next(),n=i.value,o=i.done}catch(s){t.error(s);return}o?t.complete():t.next(n)},0,!0)}),function(){return we(a?.return)&&a.return()}})}function vl(r,e){if(!r)throw new Error("Iterable cannot be null");return new Ge(function(t){Ma(t,e,function(){var a=r[Symbol.asyncIterator]();Ma(t,e,function(){a.next().then(function(i){i.done?t.complete():t.next(i.value)})},0,!0)})})}function ed(r,e){return vl(wl(r),e)}function td(r,e){if(r!=null){if(dl(r))return Yh(r,e);if(Vo(r))return Zh(r,e);if(hl(r))return Xh(r,e);if(pl(r))return vl(r,e);if(gl(r))return Qh(r,e);if(yl(r))return ed(r,e)}throw fl(r)}function ne(r,e){return e?td(r,e):lt(r)}function Za(){for(var r=[],e=0;e<arguments.length;e++)r[e]=arguments[e];var t=fn(r);return ne(r,t)}function Be(r,e){return new Promise(function(t,a){var i=new dn({next:l(function(n){t(n),i.unsubscribe()},"next"),error:a,complete:l(function(){a(new qo)},"complete")});r.subscribe(i)})}function ad(r){return r instanceof Date&&!isNaN(r)}function Re(r,e){return Ye(function(t,a){var i=0;t.subscribe(Ve(a,function(n){a.next(r.call(e,n,i++))}))})}function id(r,e){return rd(e)?r.apply(void 0,Xa([],Ea(e))):r(e)}function nd(r){return Re(function(e){return id(r,e)})}function od(r,e,t,a,i,n,o,s){var c=[],h=0,d=0,p=!1,f=l(function(){p&&!c.length&&!h&&e.complete()},"checkComplete"),u=l(function(g){return h<a?m(g):c.push(g)},"outerNext"),m=l(function(g){h++;var w=!1;lt(t(g,d++)).subscribe(Ve(e,function(b){e.next(b)},function(){w=!0},void 0,function(){if(w)try{h--;for(var b=l(function(){var y=c.shift();o||m(y)},"_loop_1");c.length&&h<a;)b();f()}catch(y){e.error(y)}}))},"doInnerSub");return r.subscribe(Ve(e,u,function(){p=!0,f()})),function(){}}function We(r,e,t){return t===void 0&&(t=1/0),we(e)?We(function(a,i){return Re(function(n,o){return e(a,n,i,o)})(lt(r(a,i)))},t):(typeof e=="number"&&(t=e),Ye(function(a,i){return od(a,i,r,t)}))}function Cl(r){return r===void 0&&(r=1/0),We(zt,r)}function sd(){return Cl(1)}function el(){for(var r=[],e=0;e<arguments.length;e++)r[e]=arguments[e];return sd()(ne(r,fn(r)))}function $t(r){return new Ge(function(e){lt(r()).subscribe(e)})}function pn(r,e,t,a){if(we(t)&&(a=t,t=void 0),a)return pn(r,e,t).pipe(nd(a));var i=Ea(pd(r)?cd.map(function(s){return function(c){return r[s](e,c,t)}}):hd(r)?ld.map(tl(r,e)):dd(r)?ud.map(tl(r,e)):[],2),n=i[0],o=i[1];if(!n&&Vo(r))return We(function(s){return pn(s,e,t)})(lt(r));if(!n)throw new TypeError("Invalid event target");return new Ge(function(s){var c=l(function(){for(var h=[],d=0;d<arguments.length;d++)h[d]=arguments[d];return s.next(1<h.length?h:h[0])},"handler");return n(c),function(){return o(c)}})}function tl(r,e){return function(t){return function(a){return r[t](e,a)}}}function hd(r){return we(r.addListener)&&we(r.removeListener)}function dd(r){return we(r.on)&&we(r.off)}function pd(r){return we(r.addEventListener)&&we(r.removeEventListener)}function ki(r,e,t){return r===void 0&&(r=0),t===void 0&&(t=Nh),new Ge(function(a){var i=ad(r)?+r-t.now():r;i<0&&(i=0);var n=0;return t.schedule(function(){a.closed||(a.next(n++),a.complete())},i)})}function Bt(){for(var r=[],e=0;e<arguments.length;e++)r[e]=arguments[e];var t=fn(r),a=Hh(r,1/0),i=r;return i.length?i.length===1?lt(i[0]):Cl(a)(ne(i,t)):qt}function md(r){return r.length===1&&fd(r[0])?r[0]:r}function Jt(r,e){return Ye(function(t,a){var i=0;t.subscribe(Ve(a,function(n){return r.call(e,n,i++)&&a.next(n)}))})}function Pl(){for(var r=[],e=0;e<arguments.length;e++)r[e]=arguments[e];return r=md(r),r.length===1?lt(r[0]):new Ge(Ml(r))}function Ml(r){return function(e){for(var t=[],a=l(function(n){t.push(lt(r[n]).subscribe(Ve(e,function(o){if(t){for(var s=0;s<t.length;s++)s!==n&&t[s].unsubscribe();t=null}e.next(o)})))},"_loop_1"),i=0;t&&!e.closed&&i<r.length;i++)a(i)}}function Qa(r){return Ye(function(e,t){var a=null,i=!1,n;a=e.subscribe(Ve(t,void 0,void 0,function(o){n=lt(r(o,Qa(r)(e))),a?(a.unsubscribe(),a=null,n.subscribe(t)):i=!0})),i&&(a.unsubscribe(),a=null,n.subscribe(t))})}function Jo(r){return Ye(function(e,t){var a=!1;e.subscribe(Ve(t,function(i){a=!0,t.next(i)},function(){a||t.next(r),t.complete()}))})}function gd(r){return r<=0?function(){return qt}:Ye(function(e,t){var a=0;e.subscribe(Ve(t,function(i){++a<=r&&(t.next(i),r<=a&&t.complete())}))})}function Si(){return Ye(function(r,e){r.subscribe(Ve(e,Ta))})}function El(r,e){return e===void 0&&(e=zt),r=r??wd,Ye(function(t,a){var i,n=!0;t.subscribe(Ve(a,function(o){var s=e(o);(n||!r(i,s))&&(n=!1,i=s,a.next(o))}))})}function wd(r,e){return r===e}function vi(r){return r===void 0&&(r=yd),Ye(function(e,t){var a=!1;e.subscribe(Ve(t,function(i){a=!0,t.next(i)},function(){return a?t.complete():t.error(r())}))})}function yd(){return new qo}function er(r,e){var t=arguments.length>=2;return function(a){return a.pipe(r?Jt(function(i,n){return r(i,n,a)}):zt,gd(1),t?Jo(e):vi(function(){return new qo}))}}function qe(){for(var r=[],e=0;e<arguments.length;e++)r[e]=arguments[e];return r.length?Ye(function(t,a){Ml(Xa([t],Ea(r)))(a)}):zt}function Ci(r){r===void 0&&(r=1/0);var e;r&&typeof r=="object"?e=r:e={count:r};var t=e.count,a=t===void 0?1/0:t,i=e.delay,n=e.resetOnSuccess,o=n===void 0?!1:n;return a<=0?zt:Ye(function(s,c){var h=0,d,p=l(function(){var f=!1;d=s.subscribe(Ve(c,function(u){o&&(h=0),c.next(u)},void 0,function(u){if(h++<a){var m=l(function(){d?(d.unsubscribe(),d=null,p()):f=!0},"resub_1");if(i!=null){var g=typeof i=="number"?ki(i):lt(i(u,h)),w=Ve(c,function(){w.unsubscribe(),m()},function(){c.complete()});g.subscribe(w)}else m()}else c.error(u)})),f&&(d.unsubscribe(),d=null,p())},"subscribeForRetry");p()})}function Tl(){for(var r=[],e=0;e<arguments.length;e++)r[e]=arguments[e];var t=fn(r);return Ye(function(a,i){(t?el(r,a,t):el(r,a)).subscribe(i)})}function Al(r,e){return Ye(function(t,a){var i=null,n=0,o=!1,s=l(function(){return o&&!i&&a.complete()},"checkComplete");t.subscribe(Ve(a,function(c){i?.unsubscribe();var h=0,d=n++;lt(r(c,d)).subscribe(i=Ve(a,function(p){return a.next(e?e(c,p,d,h++):p)},function(){i=null,s()}))},function(){o=!0,s()}))})}function xl(r){return Ye(function(e,t){lt(r).subscribe(Ve(t,function(){return t.complete()},Ta)),!t.closed&&e.subscribe(t)})}function Pi(r,e,t){var a=we(r)||e||t?{next:r,error:e,complete:t}:r;return a?Ye(function(i,n){var o;(o=a.subscribe)===null||o===void 0||o.call(a);var s=!0;i.subscribe(Ve(n,function(c){var h;(h=a.next)===null||h===void 0||h.call(a,c),n.next(c)},function(){var c;s=!1,(c=a.complete)===null||c===void 0||c.call(a),n.complete()},function(c){var h;s=!1,(h=a.error)===null||h===void 0||h.call(a,c),n.error(c)},function(){var c,h;s&&((c=a.unsubscribe)===null||c===void 0||c.call(a)),(h=a.finalize)===null||h===void 0||h.call(a)}))}):zt}var Fo,No,bi,rl,Eh,Th,Go,Ah,dn,Lh,Wo,Ge,Ih,jh,ll,X1,Uo,cl,Dh,Z1,Rh,Q1,Kh,Oh,Nh,qt,Vo,ml,qo,rd,ld,cd,ud,$o,fd,It=I(()=>{Fo=l(function(r,e){return Fo=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,a){t.__proto__=a}||function(t,a){for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])},Fo(r,e)},"extendStatics");l(Vt,"__extends");l(Ch,"__awaiter");l(al,"__generator");l(Ya,"__values");l(Ea,"__read");l(Xa,"__spreadArray");l(Ja,"__await");l(Ph,"__asyncGenerator");l(Mh,"__asyncValues");l(we,"isFunction");l(Ho,"createErrorClass");No=Ho(function(r){return l(function(t){r(this),this.message=t?t.length+` errors occurred during unsubscription:
`+t.map(function(a,i){return i+1+") "+a.toString()}).join(`
  `):"",this.name="UnsubscriptionError",this.errors=t},"UnsubscriptionErrorImpl")});l(hn,"arrRemove");bi=(function(){function r(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}return l(r,"Subscription2"),r.prototype.unsubscribe=function(){var e,t,a,i,n;if(!this.closed){this.closed=!0;var o=this._parentage;if(o)if(this._parentage=null,Array.isArray(o))try{for(var s=Ya(o),c=s.next();!c.done;c=s.next()){var h=c.value;h.remove(this)}}catch(g){e={error:g}}finally{try{c&&!c.done&&(t=s.return)&&t.call(s)}finally{if(e)throw e.error}}else o.remove(this);var d=this.initialTeardown;if(we(d))try{d()}catch(g){n=g instanceof No?g.errors:[g]}var p=this._finalizers;if(p){this._finalizers=null;try{for(var f=Ya(p),u=f.next();!u.done;u=f.next()){var m=u.value;try{J1(m)}catch(g){n=n??[],g instanceof No?n=Xa(Xa([],Ea(n)),Ea(g.errors)):n.push(g)}}}catch(g){a={error:g}}finally{try{u&&!u.done&&(i=f.return)&&i.call(f)}finally{if(a)throw a.error}}}if(n)throw new No(n)}},r.prototype.add=function(e){var t;if(e&&e!==this)if(this.closed)J1(e);else{if(e instanceof r){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}},r.prototype._hasParent=function(e){var t=this._parentage;return t===e||Array.isArray(t)&&t.includes(e)},r.prototype._addParent=function(e){var t=this._parentage;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e},r.prototype._removeParent=function(e){var t=this._parentage;t===e?this._parentage=null:Array.isArray(t)&&hn(t,e)},r.prototype.remove=function(e){var t=this._finalizers;t&&hn(t,e),e instanceof r&&e._removeParent(this)},r.EMPTY=(function(){var e=new r;return e.closed=!0,e})(),r})(),rl=bi.EMPTY;l(il,"isSubscription");l(J1,"execFinalizer");Eh={Promise:void 0},Th={setTimeout:l(function(r,e){for(var t=[],a=2;a<arguments.length;a++)t[a-2]=arguments[a];return setTimeout.apply(void 0,Xa([r,e],Ea(t)))},"setTimeout"),clearTimeout:l(function(r){return clearTimeout(r)},"clearTimeout"),delegate:void 0};l(nl,"reportUnhandledError");l(Ta,"noop");l(un,"errorContext");Go=(function(r){Vt(e,r);function e(t){var a=r.call(this)||this;return a.isStopped=!1,t?(a.destination=t,il(t)&&t.add(a)):a.destination=Lh,a}return l(e,"Subscriber2"),e.create=function(t,a,i){return new dn(t,a,i)},e.prototype.next=function(t){this.isStopped||this._next(t)},e.prototype.error=function(t){this.isStopped||(this.isStopped=!0,this._error(t))},e.prototype.complete=function(){this.isStopped||(this.isStopped=!0,this._complete())},e.prototype.unsubscribe=function(){this.closed||(this.isStopped=!0,r.prototype.unsubscribe.call(this),this.destination=null)},e.prototype._next=function(t){this.destination.next(t)},e.prototype._error=function(t){try{this.destination.error(t)}finally{this.unsubscribe()}},e.prototype._complete=function(){try{this.destination.complete()}finally{this.unsubscribe()}},e})(bi),Ah=(function(){function r(e){this.partialObserver=e}return l(r,"ConsumerObserver2"),r.prototype.next=function(e){var t=this.partialObserver;if(t.next)try{t.next(e)}catch(a){cn(a)}},r.prototype.error=function(e){var t=this.partialObserver;if(t.error)try{t.error(e)}catch(a){cn(a)}else cn(e)},r.prototype.complete=function(){var e=this.partialObserver;if(e.complete)try{e.complete()}catch(t){cn(t)}},r})(),dn=(function(r){Vt(e,r);function e(t,a,i){var n=r.call(this)||this,o;return we(t)||!t?o={next:t??void 0,error:a??void 0,complete:i??void 0}:o=t,n.destination=new Ah(o),n}return l(e,"SafeSubscriber2"),e})(Go);l(cn,"handleUnhandledError");l(xh,"defaultErrorHandler");Lh={closed:!0,next:Ta,error:xh,complete:Ta},Wo=(function(){return typeof Symbol=="function"&&Symbol.observable||"@@observable"})();l(zt,"identity");l(ol,"pipe");l(sl,"pipeFromArray");Ge=(function(){function r(e){e&&(this._subscribe=e)}return l(r,"Observable2"),r.prototype.lift=function(e){var t=new r;return t.source=this,t.operator=e,t},r.prototype.subscribe=function(e,t,a){var i=this,n=zh(e)?e:new dn(e,t,a);return un(function(){var o=i,s=o.operator,c=o.source;n.add(s?s.call(n,c):c?i._subscribe(n):i._trySubscribe(n))}),n},r.prototype._trySubscribe=function(e){try{return this._subscribe(e)}catch(t){e.error(t)}},r.prototype.forEach=function(e,t){var a=this;return t=Y1(t),new t(function(i,n){var o=new dn({next:l(function(s){try{e(s)}catch(c){n(c),o.unsubscribe()}},"next"),error:n,complete:i});a.subscribe(o)})},r.prototype._subscribe=function(e){var t;return(t=this.source)===null||t===void 0?void 0:t.subscribe(e)},r.prototype[Wo]=function(){return this},r.prototype.pipe=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return sl(e)(this)},r.prototype.toPromise=function(e){var t=this;return e=Y1(e),new e(function(a,i){var n;t.subscribe(function(o){return n=o},function(o){return i(o)},function(){return a(n)})})},r.create=function(e){return new r(e)},r})();l(Y1,"getPromiseCtor");l(_h,"isObserver");l(zh,"isSubscriber");l(Bh,"hasLift");l(Ye,"operate");l(Ve,"createOperatorSubscriber");Ih=(function(r){Vt(e,r);function e(t,a,i,n,o,s){var c=r.call(this,t)||this;return c.onFinalize=o,c.shouldUnsubscribe=s,c._next=a?function(h){try{a(h)}catch(d){t.error(d)}}:r.prototype._next,c._error=n?function(h){try{n(h)}catch(d){t.error(d)}finally{this.unsubscribe()}}:r.prototype._error,c._complete=i?function(){try{i()}catch(h){t.error(h)}finally{this.unsubscribe()}}:r.prototype._complete,c}return l(e,"OperatorSubscriber2"),e.prototype.unsubscribe=function(){var t;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){var a=this.closed;r.prototype.unsubscribe.call(this),!a&&((t=this.onFinalize)===null||t===void 0||t.call(this))}},e})(Go),jh=Ho(function(r){return l(function(){r(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"},"ObjectUnsubscribedErrorImpl")}),ll=(function(r){Vt(e,r);function e(){var t=r.call(this)||this;return t.closed=!1,t.currentObservers=null,t.observers=[],t.isStopped=!1,t.hasError=!1,t.thrownError=null,t}return l(e,"Subject2"),e.prototype.lift=function(t){var a=new X1(this,this);return a.operator=t,a},e.prototype._throwIfClosed=function(){if(this.closed)throw new jh},e.prototype.next=function(t){var a=this;un(function(){var i,n;if(a._throwIfClosed(),!a.isStopped){a.currentObservers||(a.currentObservers=Array.from(a.observers));try{for(var o=Ya(a.currentObservers),s=o.next();!s.done;s=o.next()){var c=s.value;c.next(t)}}catch(h){i={error:h}}finally{try{s&&!s.done&&(n=o.return)&&n.call(o)}finally{if(i)throw i.error}}}})},e.prototype.error=function(t){var a=this;un(function(){if(a._throwIfClosed(),!a.isStopped){a.hasError=a.isStopped=!0,a.thrownError=t;for(var i=a.observers;i.length;)i.shift().error(t)}})},e.prototype.complete=function(){var t=this;un(function(){if(t._throwIfClosed(),!t.isStopped){t.isStopped=!0;for(var a=t.observers;a.length;)a.shift().complete()}})},e.prototype.unsubscribe=function(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null},Object.defineProperty(e.prototype,"observed",{get:l(function(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0},"get"),enumerable:!1,configurable:!0}),e.prototype._trySubscribe=function(t){return this._throwIfClosed(),r.prototype._trySubscribe.call(this,t)},e.prototype._subscribe=function(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)},e.prototype._innerSubscribe=function(t){var a=this,i=this,n=i.hasError,o=i.isStopped,s=i.observers;return n||o?rl:(this.currentObservers=null,s.push(t),new bi(function(){a.currentObservers=null,hn(s,t)}))},e.prototype._checkFinalizedStatuses=function(t){var a=this,i=a.hasError,n=a.thrownError,o=a.isStopped;i?t.error(n):o&&t.complete()},e.prototype.asObservable=function(){var t=new Ge;return t.source=this,t},e.create=function(t,a){return new X1(t,a)},e})(Ge),X1=(function(r){Vt(e,r);function e(t,a){var i=r.call(this)||this;return i.destination=t,i.source=a,i}return l(e,"AnonymousSubject2"),e.prototype.next=function(t){var a,i;(i=(a=this.destination)===null||a===void 0?void 0:a.next)===null||i===void 0||i.call(a,t)},e.prototype.error=function(t){var a,i;(i=(a=this.destination)===null||a===void 0?void 0:a.error)===null||i===void 0||i.call(a,t)},e.prototype.complete=function(){var t,a;(a=(t=this.destination)===null||t===void 0?void 0:t.complete)===null||a===void 0||a.call(t)},e.prototype._subscribe=function(t){var a,i;return(i=(a=this.source)===null||a===void 0?void 0:a.subscribe(t))!==null&&i!==void 0?i:rl},e})(ll),Uo={now:l(function(){return(Uo.delegate||Date).now()},"now"),delegate:void 0},cl=(function(r){Vt(e,r);function e(t,a,i){t===void 0&&(t=1/0),a===void 0&&(a=1/0),i===void 0&&(i=Uo);var n=r.call(this)||this;return n._bufferSize=t,n._windowTime=a,n._timestampProvider=i,n._buffer=[],n._infiniteTimeWindow=!0,n._infiniteTimeWindow=a===1/0,n._bufferSize=Math.max(1,t),n._windowTime=Math.max(1,a),n}return l(e,"ReplaySubject2"),e.prototype.next=function(t){var a=this,i=a.isStopped,n=a._buffer,o=a._infiniteTimeWindow,s=a._timestampProvider,c=a._windowTime;i||(n.push(t),!o&&n.push(s.now()+c)),this._trimBuffer(),r.prototype.next.call(this,t)},e.prototype._subscribe=function(t){this._throwIfClosed(),this._trimBuffer();for(var a=this._innerSubscribe(t),i=this,n=i._infiniteTimeWindow,o=i._buffer,s=o.slice(),c=0;c<s.length&&!t.closed;c+=n?1:2)t.next(s[c]);return this._checkFinalizedStatuses(t),a},e.prototype._trimBuffer=function(){var t=this,a=t._bufferSize,i=t._timestampProvider,n=t._buffer,o=t._infiniteTimeWindow,s=(o?1:2)*a;if(a<1/0&&s<n.length&&n.splice(0,n.length-s),!o){for(var c=i.now(),h=0,d=1;d<n.length&&n[d]<=c;d+=2)h=d;h&&n.splice(0,h+1)}},e})(ll),Dh=(function(r){Vt(e,r);function e(t,a){return r.call(this)||this}return l(e,"Action2"),e.prototype.schedule=function(t,a){return this},e})(bi),Z1={setInterval:l(function(r,e){for(var t=[],a=2;a<arguments.length;a++)t[a-2]=arguments[a];return setInterval.apply(void 0,Xa([r,e],Ea(t)))},"setInterval"),clearInterval:l(function(r){return clearInterval(r)},"clearInterval"),delegate:void 0},Rh=(function(r){Vt(e,r);function e(t,a){var i=r.call(this,t,a)||this;return i.scheduler=t,i.work=a,i.pending=!1,i}return l(e,"AsyncAction2"),e.prototype.schedule=function(t,a){var i;if(a===void 0&&(a=0),this.closed)return this;this.state=t;var n=this.id,o=this.scheduler;return n!=null&&(this.id=this.recycleAsyncId(o,n,a)),this.pending=!0,this.delay=a,this.id=(i=this.id)!==null&&i!==void 0?i:this.requestAsyncId(o,this.id,a),this},e.prototype.requestAsyncId=function(t,a,i){return i===void 0&&(i=0),Z1.setInterval(t.flush.bind(t,this),i)},e.prototype.recycleAsyncId=function(t,a,i){if(i===void 0&&(i=0),i!=null&&this.delay===i&&this.pending===!1)return a;a!=null&&Z1.clearInterval(a)},e.prototype.execute=function(t,a){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;var i=this._execute(t,a);if(i)return i;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))},e.prototype._execute=function(t,a){var i=!1,n;try{this.work(t)}catch(o){i=!0,n=o||new Error("Scheduled action threw falsy error")}if(i)return this.unsubscribe(),n},e.prototype.unsubscribe=function(){if(!this.closed){var t=this,a=t.id,i=t.scheduler,n=i.actions;this.work=this.state=this.scheduler=null,this.pending=!1,hn(n,this),a!=null&&(this.id=this.recycleAsyncId(i,a,null)),this.delay=null,r.prototype.unsubscribe.call(this)}},e})(Dh),Q1=(function(){function r(e,t){t===void 0&&(t=r.now),this.schedulerActionCtor=e,this.now=t}return l(r,"Scheduler2"),r.prototype.schedule=function(e,t,a){return t===void 0&&(t=0),new this.schedulerActionCtor(this,e).schedule(a,t)},r.now=Uo.now,r})(),Kh=(function(r){Vt(e,r);function e(t,a){a===void 0&&(a=Q1.now);var i=r.call(this,t,a)||this;return i.actions=[],i._active=!1,i}return l(e,"AsyncScheduler2"),e.prototype.flush=function(t){var a=this.actions;if(this._active){a.push(t);return}var i;this._active=!0;do if(i=t.execute(t.state,t.delay))break;while(t=a.shift());if(this._active=!1,i){for(;t=a.shift();)t.unsubscribe();throw i}},e})(Q1),Oh=new Kh(Rh),Nh=Oh,qt=new Ge(function(r){return r.complete()});l(Fh,"isScheduler");l(ul,"last");l(fn,"popScheduler");l(Hh,"popNumber");Vo=l((function(r){return r&&typeof r.length=="number"&&typeof r!="function"}),"isArrayLike");l(hl,"isPromise");l(dl,"isInteropObservable");l(pl,"isAsyncIterable");l(fl,"createInvalidObservableTypeError");l(Gh,"getSymbolIterator");ml=Gh();l(gl,"isIterable");l(wl,"readableStreamLikeToAsyncGenerator");l(yl,"isReadableStreamLike");l(lt,"innerFrom");l(Wh,"fromInteropObservable");l(Uh,"fromArrayLike");l(Vh,"fromPromise");l(qh,"fromIterable");l(bl,"fromAsyncIterable");l($h,"fromReadableStreamLike");l(Jh,"process");l(Ma,"executeSchedule");l(kl,"observeOn");l(Sl,"subscribeOn");l(Yh,"scheduleObservable");l(Xh,"schedulePromise");l(Zh,"scheduleArray");l(Qh,"scheduleIterable");l(vl,"scheduleAsyncIterable");l(ed,"scheduleReadableStreamLike");l(td,"scheduled");l(ne,"from");l(Za,"of");qo=Ho(function(r){return l(function(){r(this),this.name="EmptyError",this.message="no elements in sequence"},"EmptyErrorImpl")});l(Be,"firstValueFrom");l(ad,"isValidDate");l(Re,"map");rd=Array.isArray;l(id,"callOrApply");l(nd,"mapOneOrManyArgs");l(od,"mergeInternals");l(We,"mergeMap");l(Cl,"mergeAll");l(sd,"concatAll");l(el,"concat");l($t,"defer");ld=["addListener","removeListener"],cd=["addEventListener","removeEventListener"],ud=["on","off"];l(pn,"fromEvent");l(tl,"toCommonHandlerRegistry");l(hd,"isNodeStyleEventEmitter");l(dd,"isJQueryStyleEventEmitter");l(pd,"isEventTarget");l(ki,"timer");l(Bt,"merge");$o=new Ge(Ta),fd=Array.isArray;l(md,"argsOrArgArray");l(Jt,"filter");l(Pl,"race");l(Ml,"raceInit");l(Qa,"catchError");l(Jo,"defaultIfEmpty");l(gd,"take");l(Si,"ignoreElements");l(El,"distinctUntilChanged");l(wd,"defaultCompare");l(vi,"throwIfEmpty");l(yd,"defaultErrorFactory");l(er,"first");l(qe,"raceWith");l(Ci,"retry");l(Tl,"startWith");l(Al,"switchMap");l(xl,"takeUntil");l(Pi,"tap")});function Ll(r,e){return(e?/^[\x00-\xFF]*$/:/^[\x00-\x7F]*$/).test(r)}function es(r,e=!1){let t=[],a=0;for(;a<r.length;){let i=r[a],n=$(function(o){if(!e)throw new TypeError(o);t.push({type:"INVALID_CHAR",index:a,value:r[a++]})},"ErrorOrInvalid");if(i==="*"){t.push({type:"ASTERISK",index:a,value:r[a++]});continue}if(i==="+"||i==="?"){t.push({type:"OTHER_MODIFIER",index:a,value:r[a++]});continue}if(i==="\\"){t.push({type:"ESCAPED_CHAR",index:a++,value:r[a++]});continue}if(i==="{"){t.push({type:"OPEN",index:a,value:r[a++]});continue}if(i==="}"){t.push({type:"CLOSE",index:a,value:r[a++]});continue}if(i===":"){let o="",s=a+1;for(;s<r.length;){let c=r.substr(s,1);if(s===a+1&&kd.test(c)||s!==a+1&&Sd.test(c)){o+=r[s++];continue}break}if(!o){n(`Missing parameter name at ${a}`);continue}t.push({type:"NAME",index:a,value:o}),a=s;continue}if(i==="("){let o=1,s="",c=a+1,h=!1;if(r[c]==="?"){n(`Pattern cannot start with "?" at ${c}`);continue}for(;c<r.length;){if(!Ll(r[c],!1)){n(`Invalid character '${r[c]}' at ${c}.`),h=!0;break}if(r[c]==="\\"){s+=r[c++]+r[c++];continue}if(r[c]===")"){if(o--,o===0){c++;break}}else if(r[c]==="("&&(o++,r[c+1]!=="?")){n(`Capturing groups are not allowed at ${c}`),h=!0;break}s+=r[c++]}if(h)continue;if(o){n(`Unbalanced pattern at ${a}`);continue}if(!s){n(`Missing pattern at ${a}`);continue}t.push({type:"REGEX",index:a,value:s}),a=c;continue}t.push({type:"CHAR",index:a,value:r[a++]})}return t.push({type:"END",index:a,value:""}),t}function ts(r,e={}){let t=es(r);e.delimiter??="/#?",e.prefixes??="./";let a=`[^${pt(e.delimiter)}]+?`,i=[],n=0,o=0,s=new Set,c=$(y=>{if(o<t.length&&t[o].type===y)return t[o++].value},"tryConsume"),h=$(()=>c("OTHER_MODIFIER")??c("ASTERISK"),"tryConsumeModifier"),d=$(y=>{let P=c(y);if(P!==void 0)return P;let{type:E,index:x}=t[o];throw new TypeError(`Unexpected ${E} at ${x}, expected ${y}`)},"mustConsume"),p=$(()=>{let y="",P;for(;P=c("CHAR")??c("ESCAPED_CHAR");)y+=P;return y},"consumeText"),f=$(y=>y,"DefaultEncodePart"),u=e.encodePart||f,m="",g=$(y=>{m+=y},"appendToPendingFixedValue"),w=$(()=>{m.length&&(i.push(new rr(3,"","",u(m),"",3)),m="")},"maybeAddPartFromPendingFixedValue"),b=$((y,P,E,x,_)=>{let T=3;switch(_){case"?":T=1;break;case"*":T=0;break;case"+":T=2;break}if(!P&&!E&&T===3){g(y);return}if(w(),!P&&!E){if(!y)return;i.push(new rr(3,"","",u(y),"",T));return}let k;E?E==="*"?k=Xo:k=E:k=a;let C=2;k===a?(C=1,k=""):k===Xo&&(C=0,k="");let L;if(P?L=P:E&&(L=n++),s.has(L))throw new TypeError(`Duplicate name '${L}'.`);s.add(L),i.push(new rr(C,L,u(y),k,u(x),T))},"addPart");for(;o<t.length;){let y=c("CHAR"),P=c("NAME"),E=c("REGEX");if(!P&&!E&&(E=c("ASTERISK")),P||E){let _=y??"";e.prefixes.indexOf(_)===-1&&(g(_),_=""),w();let T=h();b(_,P,E,"",T);continue}let x=y??c("ESCAPED_CHAR");if(x){g(x);continue}if(c("OPEN")){let _=p(),T=c("NAME"),k=c("REGEX");!T&&!k&&(k=c("ASTERISK"));let C=p();d("CLOSE");let L=h();b(_,T,k,C,L);continue}w(),d("END")}return i}function pt(r){return r.replace(/([.+*?^${}()[\]|/\\])/g,"\\$1")}function Zo(r){return r&&r.ignoreCase?"ui":"u"}function _l(r,e,t){return as(ts(r,t),e,t)}function Aa(r){switch(r){case 0:return"*";case 1:return"?";case 2:return"+";case 3:return""}}function as(r,e,t={}){t.delimiter??="/#?",t.prefixes??="./",t.sensitive??=!1,t.strict??=!1,t.end??=!0,t.start??=!0,t.endsWith="";let a=t.start?"^":"";for(let s of r){if(s.type===3){s.modifier===3?a+=pt(s.value):a+=`(?:${pt(s.value)})${Aa(s.modifier)}`;continue}e&&e.push(s.name);let c=`[^${pt(t.delimiter)}]+?`,h=s.value;if(s.type===1?h=c:s.type===0&&(h=Xo),!s.prefix.length&&!s.suffix.length){s.modifier===3||s.modifier===1?a+=`(${h})${Aa(s.modifier)}`:a+=`((?:${h})${Aa(s.modifier)})`;continue}if(s.modifier===3||s.modifier===1){a+=`(?:${pt(s.prefix)}(${h})${pt(s.suffix)})`,a+=Aa(s.modifier);continue}a+=`(?:${pt(s.prefix)}`,a+=`((?:${h})(?:`,a+=pt(s.suffix),a+=pt(s.prefix),a+=`(?:${h}))*)${pt(s.suffix)})`,s.modifier===0&&(a+="?")}let i=`[${pt(t.endsWith)}]|$`,n=`[${pt(t.delimiter)}]`;if(t.end)return t.strict||(a+=`${n}?`),t.endsWith.length?a+=`(?=${i})`:a+="$",new RegExp(a,Zo(t));t.strict||(a+=`(?:${n}(?=${i}))?`);let o=!1;if(r.length){let s=r[r.length-1];s.type===3&&s.modifier===3&&(o=t.delimiter.indexOf(s)>-1)}return o||(a+=`(?=${n}|${i})`),new RegExp(a,Zo(t))}function zl(r,e){return r.length?r[0]==="/"?!0:!e||r.length<2?!1:(r[0]=="\\"||r[0]=="{")&&r[1]=="/":!1}function rs(r,e){return r.startsWith(e)?r.substring(e.length,r.length):r}function Bl(r,e){return r.endsWith(e)?r.substr(0,r.length-e.length):r}function is(r){return!r||r.length<2?!1:r[0]==="["||(r[0]==="\\"||r[0]==="{")&&r[1]==="["}function ns(r){if(!r)return!0;for(let e of Il)if(r.test(e))return!0;return!1}function jl(r,e){if(r=rs(r,"#"),e||r==="")return r;let t=new URL("https://example.com");return t.hash=r,t.hash?t.hash.substring(1,t.hash.length):""}function Dl(r,e){if(r=rs(r,"?"),e||r==="")return r;let t=new URL("https://example.com");return t.search=r,t.search?t.search.substring(1,t.search.length):""}function Rl(r,e){return e||r===""?r:is(r)?ls(r):ss(r)}function Kl(r,e){if(e||r==="")return r;let t=new URL("https://example.com");return t.password=r,t.password}function Ol(r,e){if(e||r==="")return r;let t=new URL("https://example.com");return t.username=r,t.username}function Nl(r,e,t){if(t||r==="")return r;if(e&&!Il.includes(e))return new URL(`${e}:${r}`).pathname;let a=r[0]=="/";return r=new URL(a?r:"/-"+r,"https://example.com").pathname,a||(r=r.substring(2,r.length)),r}function Fl(r,e,t){return os(e)===r&&(r=""),t||r===""?r:cs(r)}function Hl(r,e){return r=Bl(r,":"),e||r===""?r:mn(r)}function os(r){switch(r){case"ws":case"http":return"80";case"wws":case"https":return"443";case"ftp":return"21";default:return""}}function mn(r){if(r==="")return r;if(/^[-+.A-Za-z0-9]*$/.test(r))return r.toLowerCase();throw new TypeError(`Invalid protocol '${r}'.`)}function Gl(r){if(r==="")return r;let e=new URL("https://example.com");return e.username=r,e.username}function Wl(r){if(r==="")return r;let e=new URL("https://example.com");return e.password=r,e.password}function ss(r){if(r==="")return r;if(/[\t\n\r #%/:<>?@[\]^\\|]/g.test(r))throw new TypeError(`Invalid hostname '${r}'`);let e=new URL("https://example.com");return e.hostname=r,e.hostname}function ls(r){if(r==="")return r;if(/[^0-9a-fA-F[\]:]/g.test(r))throw new TypeError(`Invalid IPv6 hostname '${r}'`);return r.toLowerCase()}function cs(r){if(r===""||/^[0-9]*$/.test(r)&&parseInt(r)<=65535)return r;throw new TypeError(`Invalid port '${r}'.`)}function Ul(r){if(r==="")return r;let e=new URL("https://example.com");return e.pathname=r[0]!=="/"?"/-"+r:r,r[0]!=="/"?e.pathname.substring(2,e.pathname.length):e.pathname}function Vl(r){return r===""?r:new URL(`data:${r}`).pathname}function ql(r){if(r==="")return r;let e=new URL("https://example.com");return e.search=r,e.search.substring(1,e.search.length)}function $l(r){if(r==="")return r;let e=new URL("https://example.com");return e.hash=r,e.hash.substring(1,e.hash.length)}function Qo(r,e){if(typeof r!="string")throw new TypeError("parameter 1 is not of type 'string'.");let t=new URL(r,e);return{protocol:t.protocol.substring(0,t.protocol.length-1),username:t.username,password:t.password,hostname:t.hostname,port:t.port,pathname:t.pathname,search:t.search!==""?t.search.substring(1,t.search.length):void 0,hash:t.hash!==""?t.hash.substring(1,t.hash.length):void 0}}function jt(r,e){return e?ar(r):r}function tr(r,e,t){let a;if(typeof e.baseURL=="string")try{a=new URL(e.baseURL),e.protocol===void 0&&(r.protocol=jt(a.protocol.substring(0,a.protocol.length-1),t)),!t&&e.protocol===void 0&&e.hostname===void 0&&e.port===void 0&&e.username===void 0&&(r.username=jt(a.username,t)),!t&&e.protocol===void 0&&e.hostname===void 0&&e.port===void 0&&e.username===void 0&&e.password===void 0&&(r.password=jt(a.password,t)),e.protocol===void 0&&e.hostname===void 0&&(r.hostname=jt(a.hostname,t)),e.protocol===void 0&&e.hostname===void 0&&e.port===void 0&&(r.port=jt(a.port,t)),e.protocol===void 0&&e.hostname===void 0&&e.port===void 0&&e.pathname===void 0&&(r.pathname=jt(a.pathname,t)),e.protocol===void 0&&e.hostname===void 0&&e.port===void 0&&e.pathname===void 0&&e.search===void 0&&(r.search=jt(a.search.substring(1,a.search.length),t)),e.protocol===void 0&&e.hostname===void 0&&e.port===void 0&&e.pathname===void 0&&e.search===void 0&&e.hash===void 0&&(r.hash=jt(a.hash.substring(1,a.hash.length),t))}catch{throw new TypeError(`invalid baseURL '${e.baseURL}'.`)}if(typeof e.protocol=="string"&&(r.protocol=Hl(e.protocol,t)),typeof e.username=="string"&&(r.username=Ol(e.username,t)),typeof e.password=="string"&&(r.password=Kl(e.password,t)),typeof e.hostname=="string"&&(r.hostname=Rl(e.hostname,t)),typeof e.port=="string"&&(r.port=Fl(e.port,r.protocol,t)),typeof e.pathname=="string"){if(r.pathname=e.pathname,a&&!zl(r.pathname,t)){let i=a.pathname.lastIndexOf("/");i>=0&&(r.pathname=jt(a.pathname.substring(0,i+1),t)+r.pathname)}r.pathname=Nl(r.pathname,r.protocol,t)}return typeof e.search=="string"&&(r.search=Dl(e.search,t)),typeof e.hash=="string"&&(r.hash=jl(e.hash,t)),r}function ar(r){return r.replace(/([+*?:{}()\\])/g,"\\$1")}function Yl(r){return r.replace(/([.+*?^${}()[\]|/\\])/g,"\\$1")}function Xl(r,e){e.delimiter??="/#?",e.prefixes??="./",e.sensitive??=!1,e.strict??=!1,e.end??=!0,e.start??=!0,e.endsWith="";let t=".*",a=`[^${Yl(e.delimiter)}]+?`,i=/[$_\u200C\u200D\p{ID_Continue}]/u,n="";for(let o=0;o<r.length;++o){let s=r[o];if(s.type===3){if(s.modifier===3){n+=ar(s.value);continue}n+=`{${ar(s.value)}}${Aa(s.modifier)}`;continue}let c=s.hasCustomName(),h=!!s.suffix.length||!!s.prefix.length&&(s.prefix.length!==1||!e.prefixes.includes(s.prefix)),d=o>0?r[o-1]:null,p=o<r.length-1?r[o+1]:null;if(!h&&c&&s.type===1&&s.modifier===3&&p&&!p.prefix.length&&!p.suffix.length)if(p.type===3){let f=p.value.length>0?p.value[0]:"";h=i.test(f)}else h=!p.hasCustomName();if(!h&&!s.prefix.length&&d&&d.type===3){let f=d.value[d.value.length-1];h=e.prefixes.includes(f)}h&&(n+="{"),n+=ar(s.prefix),c&&(n+=`:${s.name}`),s.type===2?n+=`(${s.value})`:s.type===1?c||(n+=`(${a})`):s.type===0&&(!c&&(!d||d.type===3||d.modifier!==3||h||s.prefix!=="")?n+="*":n+=`(${t})`),s.type===1&&c&&s.suffix.length&&i.test(s.suffix[0])&&(n+="\\"),n+=ar(s.suffix),h&&(n+="}"),s.modifier!==3&&(n+=Aa(s.modifier))}return n}var bd,$,rr,kd,Sd,Xo,ia,vd,Cd,Il,Jl,Yo,ra,xa,gn=I(()=>{bd=Object.defineProperty,$=l((r,e)=>bd(r,"name",{value:e,configurable:!0}),"a"),rr=class{static{l(this,"P")}type=3;name="";prefix="";value="";suffix="";modifier=3;constructor(r,e,t,a,i,n){this.type=r,this.name=e,this.prefix=t,this.value=a,this.suffix=i,this.modifier=n}hasCustomName(){return this.name!==""&&typeof this.name!="number"}};$(rr,"Part");kd=/[$_\p{ID_Start}]/u,Sd=/[$_\u200C\u200D\p{ID_Continue}]/u,Xo=".*";l(Ll,"Oe");$(Ll,"isASCII");l(es,"D");$(es,"lexer");l(ts,"F");$(ts,"parse");l(pt,"x");$(pt,"escapeString");l(Zo,"B");$(Zo,"flags");l(_l,"q");$(_l,"stringToRegexp");l(Aa,"T");$(Aa,"modifierToString");l(as,"W");$(as,"partsToRegexp");ia={delimiter:"",prefixes:"",sensitive:!0,strict:!0},vd={delimiter:".",prefixes:"",sensitive:!0,strict:!0},Cd={delimiter:"/",prefixes:"/",sensitive:!0,strict:!0};l(zl,"ee");$(zl,"isAbsolutePathname");l(rs,"te");$(rs,"maybeStripPrefix");l(Bl,"ke");$(Bl,"maybeStripSuffix");l(is,"_");$(is,"treatAsIPv6Hostname");Il=["ftp","file","http","https","ws","wss"];l(ns,"U");$(ns,"isSpecialScheme");l(jl,"ne");$(jl,"canonicalizeHash");l(Dl,"se");$(Dl,"canonicalizeSearch");l(Rl,"ie");$(Rl,"canonicalizeHostname");l(Kl,"ae");$(Kl,"canonicalizePassword");l(Ol,"oe");$(Ol,"canonicalizeUsername");l(Nl,"ce");$(Nl,"canonicalizePathname");l(Fl,"le");$(Fl,"canonicalizePort");l(Hl,"fe");$(Hl,"canonicalizeProtocol");l(os,"z");$(os,"defaultPortForProtocol");l(mn,"w");$(mn,"protocolEncodeCallback");l(Gl,"he");$(Gl,"usernameEncodeCallback");l(Wl,"ue");$(Wl,"passwordEncodeCallback");l(ss,"j");$(ss,"hostnameEncodeCallback");l(ls,"K");$(ls,"ipv6HostnameEncodeCallback");l(cs,"G");$(cs,"portEncodeCallback");l(Ul,"de");$(Ul,"standardURLPathnameEncodeCallback");l(Vl,"pe");$(Vl,"pathURLPathnameEncodeCallback");l(ql,"ge");$(ql,"searchEncodeCallback");l($l,"me");$($l,"hashEncodeCallback");Jl=class{static{l(this,"C")}#e;#t=[];#a={};#r=0;#i=1;#s=0;#o=0;#c=0;#l=0;#u=!1;constructor(r){this.#e=r}get result(){return this.#a}parse(){for(this.#t=es(this.#e,!0);this.#r<this.#t.length;this.#r+=this.#i){if(this.#i=1,this.#t[this.#r].type==="END"){if(this.#o===0){this.#m(),this.#C()?this.#n(9,1):this.#v()?this.#n(8,1):this.#n(7,0);continue}else if(this.#o===2){this.#p(5);continue}this.#n(10,0);break}if(this.#c>0)if(this.#E())this.#c-=1;else continue;if(this.#x()){this.#c+=1;continue}switch(this.#o){case 0:this.#w()&&this.#p(1);break;case 1:if(this.#w()){this.#_();let r=7,e=1;this.#g()?(r=2,e=3):this.#u&&(r=2),this.#n(r,e)}break;case 2:this.#y()?this.#p(3):(this.#S()||this.#v()||this.#C())&&this.#p(5);break;case 3:this.#b()?this.#n(4,1):this.#y()&&this.#n(5,1);break;case 4:this.#y()&&this.#n(5,1);break;case 5:this.#T()?this.#l+=1:this.#L()&&(this.#l-=1),this.#P()&&!this.#l?this.#n(6,1):this.#S()?this.#n(7,0):this.#v()?this.#n(8,1):this.#C()&&this.#n(9,1);break;case 6:this.#S()?this.#n(7,0):this.#v()?this.#n(8,1):this.#C()&&this.#n(9,1);break;case 7:this.#v()?this.#n(8,1):this.#C()&&this.#n(9,1);break;case 8:this.#C()&&this.#n(9,1);break}}this.#a.hostname!==void 0&&this.#a.port===void 0&&(this.#a.port="")}#n(r,e){switch(this.#o){case 0:break;case 1:this.#a.protocol=this.#k();break;case 2:break;case 3:this.#a.username=this.#k();break;case 4:this.#a.password=this.#k();break;case 5:this.#a.hostname=this.#k();break;case 6:this.#a.port=this.#k();break;case 7:this.#a.pathname=this.#k();break;case 8:this.#a.search=this.#k();break;case 9:this.#a.hash=this.#k();break}this.#o!==0&&r!==10&&([1,2,3,4].includes(this.#o)&&[6,7,8,9].includes(r)&&(this.#a.hostname??=""),[1,2,3,4,5,6].includes(this.#o)&&[8,9].includes(r)&&(this.#a.pathname??=this.#u?"/":""),[1,2,3,4,5,6,7].includes(this.#o)&&r===9&&(this.#a.search??="")),this.#h(r,e)}#h(r,e){this.#o=r,this.#s=this.#r+e,this.#r+=e,this.#i=0}#m(){this.#r=this.#s,this.#i=0}#p(r){this.#m(),this.#o=r}#d(r){return r<0&&(r=this.#t.length-r),r<this.#t.length?this.#t[r]:this.#t[this.#t.length-1]}#f(r,e){let t=this.#d(r);return t.value===e&&(t.type==="CHAR"||t.type==="ESCAPED_CHAR"||t.type==="INVALID_CHAR")}#w(){return this.#f(this.#r,":")}#g(){return this.#f(this.#r+1,"/")&&this.#f(this.#r+2,"/")}#y(){return this.#f(this.#r,"@")}#b(){return this.#f(this.#r,":")}#P(){return this.#f(this.#r,":")}#S(){return this.#f(this.#r,"/")}#v(){if(this.#f(this.#r,"?"))return!0;if(this.#t[this.#r].value!=="?")return!1;let r=this.#d(this.#r-1);return r.type!=="NAME"&&r.type!=="REGEX"&&r.type!=="CLOSE"&&r.type!=="ASTERISK"}#C(){return this.#f(this.#r,"#")}#x(){return this.#t[this.#r].type=="OPEN"}#E(){return this.#t[this.#r].type=="CLOSE"}#T(){return this.#f(this.#r,"[")}#L(){return this.#f(this.#r,"]")}#k(){let r=this.#t[this.#r],e=this.#d(this.#s).index;return this.#e.substring(e,r.index)}#_(){let r={};Object.assign(r,ia),r.encodePart=mn;let e=_l(this.#k(),void 0,r);this.#u=ns(e)}};$(Jl,"Parser");Yo=["protocol","username","password","hostname","port","pathname","search","hash"],ra="*";l(Qo,"Se");$(Qo,"extractValues");l(jt,"R");$(jt,"processBaseURLString");l(tr,"L");$(tr,"applyInit");l(ar,"I");$(ar,"escapePatternString");l(Yl,"Te");$(Yl,"escapeRegexpString");l(Xl,"Ae");$(Xl,"partsToPattern");xa=class{static{l(this,"Y")}#e;#t={};#a={};#r={};#i={};#s=!1;constructor(r={},e,t){try{let a;if(typeof e=="string"?a=e:t=e,typeof r=="string"){let s=new Jl(r);if(s.parse(),r=s.result,a===void 0&&typeof r.protocol!="string")throw new TypeError("A base URL must be provided for a relative constructor string.");r.baseURL=a}else{if(!r||typeof r!="object")throw new TypeError("parameter 1 is not of type 'string' and cannot convert to dictionary.");if(a)throw new TypeError("parameter 1 is not of type 'string'.")}typeof t>"u"&&(t={ignoreCase:!1});let i={ignoreCase:t.ignoreCase===!0},n={pathname:ra,protocol:ra,username:ra,password:ra,hostname:ra,port:ra,search:ra,hash:ra};this.#e=tr(n,r,!0),os(this.#e.protocol)===this.#e.port&&(this.#e.port="");let o;for(o of Yo){if(!(o in this.#e))continue;let s={},c=this.#e[o];switch(this.#a[o]=[],o){case"protocol":Object.assign(s,ia),s.encodePart=mn;break;case"username":Object.assign(s,ia),s.encodePart=Gl;break;case"password":Object.assign(s,ia),s.encodePart=Wl;break;case"hostname":Object.assign(s,vd),is(c)?s.encodePart=ls:s.encodePart=ss;break;case"port":Object.assign(s,ia),s.encodePart=cs;break;case"pathname":ns(this.#t.protocol)?(Object.assign(s,Cd,i),s.encodePart=Ul):(Object.assign(s,ia,i),s.encodePart=Vl);break;case"search":Object.assign(s,ia,i),s.encodePart=ql;break;case"hash":Object.assign(s,ia,i),s.encodePart=$l;break}try{this.#i[o]=ts(c,s),this.#t[o]=as(this.#i[o],this.#a[o],s),this.#r[o]=Xl(this.#i[o],s),this.#s=this.#s||this.#i[o].some(h=>h.type===2)}catch{throw new TypeError(`invalid ${o} pattern '${this.#e[o]}'.`)}}}catch(a){throw new TypeError(`Failed to construct 'URLPattern': ${a.message}`)}}get[Symbol.toStringTag](){return"URLPattern"}test(r={},e){let t={pathname:"",protocol:"",username:"",password:"",hostname:"",port:"",search:"",hash:""};if(typeof r!="string"&&e)throw new TypeError("parameter 1 is not of type 'string'.");if(typeof r>"u")return!1;try{typeof r=="object"?t=tr(t,r,!1):t=tr(t,Qo(r,e),!1)}catch{return!1}let a;for(a of Yo)if(!this.#t[a].exec(t[a]))return!1;return!0}exec(r={},e){let t={pathname:"",protocol:"",username:"",password:"",hostname:"",port:"",search:"",hash:""};if(typeof r!="string"&&e)throw new TypeError("parameter 1 is not of type 'string'.");if(typeof r>"u")return;try{typeof r=="object"?t=tr(t,r,!1):t=tr(t,Qo(r,e),!1)}catch{return null}let a={};e?a.inputs=[r,e]:a.inputs=[r];let i;for(i of Yo){let n=this.#t[i].exec(t[i]);if(!n)return null;let o={};for(let[s,c]of this.#a[i].entries())if(typeof c=="string"||typeof c=="number"){let h=n[s+1];o[c]=h}a[i]={input:t[i]??"",groups:o}}return a}static compareComponent(r,e,t){let a=$((s,c)=>{for(let h of["type","modifier","prefix","value","suffix"]){if(s[h]<c[h])return-1;if(s[h]!==c[h])return 1}return 0},"comparePart"),i=new rr(3,"","","","",3),n=new rr(0,"","","","",3),o=$((s,c)=>{let h=0;for(;h<Math.min(s.length,c.length);++h){let d=a(s[h],c[h]);if(d)return d}return s.length===c.length?0:a(s[h]??i,c[h]??i)},"comparePartList");return!e.#r[r]&&!t.#r[r]?0:e.#r[r]&&!t.#r[r]?o(e.#i[r],[n]):!e.#r[r]&&t.#r[r]?o([n],t.#i[r]):o(e.#i[r],t.#i[r])}get protocol(){return this.#r.protocol}get username(){return this.#r.username}get password(){return this.#r.password}get hostname(){return this.#r.hostname}get port(){return this.#r.port}get pathname(){return this.#r.pathname}get search(){return this.#r.search}get hash(){return this.#r.hash}get hasRegExpGroups(){return this.#s}};$(xa,"URLPattern");globalThis.URLPattern||(globalThis.URLPattern=xa)});var R,Me=I(()=>{R=l((r,e)=>{if(!r)throw new Error(e)},"assert")});function ct(r,e=!1){return e?"fromBase64"in Uint8Array?Uint8Array.fromBase64(r):typeof Buffer=="function"?Buffer.from(r,"base64"):Uint8Array.from(atob(r),t=>t.codePointAt(0)):new TextEncoder().encode(r)}function Zl(r){return us(new TextEncoder().encode(r))}function us(r){let t=[];for(let i=0;i<r.length;i+=65534){let n=r.subarray(i,i+65534);t.push(String.fromCodePoint.apply(null,n))}let a=t.join("");return btoa(a)}function Mi(r){let e=0;for(let i of r)e+=i.length;let t=new Uint8Array(e),a=0;for(let i of r)t.set(i,a),a+=i.length;return t}var na=I(()=>{l(ct,"stringToTypedArray");l(Zl,"stringToBase64");l(us,"typedArrayToBase64");l(Mi,"mergeUint8Arrays")});var Ql,ec=I(()=>{Ql="26.1.0"});var oa,ft,Yt,mt,rt,Se,ir,Ie=I(()=>{oa=class extends Error{static{l(this,"PuppeteerError")}constructor(e,t){super(e,t),this.name=this.constructor.name}get[Symbol.toStringTag](){return this.constructor.name}},ft=class extends oa{static{l(this,"TimeoutError")}},Yt=class extends oa{static{l(this,"TouchError")}},mt=class extends oa{static{l(this,"ProtocolError")}#e;#t="";set code(e){this.#e=e}get code(){return this.#e}set originalMessage(e){this.#t=e}get originalMessage(){return this.#t}},rt=class extends oa{static{l(this,"UnsupportedOperation")}},Se=class extends mt{static{l(this,"TargetCloseError")}},ir=class extends mt{static{l(this,"ConnectionClosedError")}}});var nr,hs=I(()=>{nr={letter:{cm:{width:21.59,height:27.94},in:{width:8.5,height:11}},legal:{cm:{width:21.59,height:35.56},in:{width:8.5,height:14}},tabloid:{cm:{width:27.94,height:43.18},in:{width:11,height:17}},ledger:{cm:{width:43.18,height:27.94},in:{width:17,height:11}},a0:{cm:{width:84.1,height:118.9},in:{width:33.1102,height:46.811}},a1:{cm:{width:59.4,height:84.1},in:{width:23.3858,height:33.1102}},a2:{cm:{width:42,height:59.4},in:{width:16.5354,height:23.3858}},a3:{cm:{width:29.7,height:42},in:{width:11.6929,height:16.5354}},a4:{cm:{width:21,height:29.7},in:{width:8.2677,height:11.6929}},a5:{cm:{width:14.8,height:21},in:{width:5.8268,height:8.2677}},a6:{cm:{width:10.5,height:14.8},in:{width:4.1339,height:5.8268}}}});function sr(r,...e){if(ut(r))return R(e.length===0,"Cannot evaluate a string with arguments"),r;function t(i){return Object.is(i,void 0)?"undefined":Object.is(i,-0)?"-0":typeof i=="number"&&!Number.isFinite(i)?String(i):typeof i=="bigint"?`${i}n`:JSON.stringify(i)}l(t,"serializeArgument");let a=`(${r})(${e.map(t).join(",")})`;return globalThis.navigator?.userAgent==="Cloudflare-Workers"?`((__name => (${a}))(t => t))`:a}async function lr(r,e,t){let a=[],i=r.getReader();try{if(e&&globalThis.navigator?.userAgent==="Cloudflare-Workers"){for(;;){let{done:n,value:o}=await i.read();if(n)break;a.push(o)}await Pe.value.writeFile(e,Mi(a))}else if(e){let n=await Pe.value.openFileForWriting(e);try{for(;;){let{done:o,value:s}=await i.read();if(o)break;a.push(s),await n.writeFile(s)}}finally{await n.close()}}else for(;;){let{done:n,value:o}=await i.read();if(n)break;a.push(o)}}catch(n){throw await i.cancel().catch(()=>{}),n}try{let n=Mi(a);return n.length===0?null:n}catch(n){return t?.(B.error)?.(n),null}}async function cr(r,e){return new ReadableStream({async pull(t){let{data:a,base64Encoded:i,eof:n}=await r.send("IO.read",{handle:e});t.enqueue(ct(a,i??!1)),n&&(await r.send("IO.close",{handle:e}),t.close())},async cancel(){try{await r.send("IO.close",{handle:e})}catch{}}})}function kn(r){let e=null;return Pd.has(r)&&(e=r),R(e,`Unknown javascript dialog type: ${r}`),e}function $e(r,e){return r===0?$o:ki(r).pipe(Re(()=>{throw new ft(`Timed out after waiting ${r}ms`,{cause:e})}))}function Sn(r){return`//# sourceURL=${r}`}function Cn(r={},e="in"){let t={scale:1,displayHeaderFooter:!1,headerTemplate:"",footerTemplate:"",printBackground:!1,landscape:!1,pageRanges:"",preferCSSPageSize:!1,omitBackground:!1,outline:!1,tagged:!0,waitForFonts:!0},a=nr.letter[e].width,i=nr.letter[e].height;if(r.format){let s=nr[r.format.toLowerCase()]?.[e];R(s,"Unknown paper format: "+r.format),a=s.width,i=s.height}else a=or(r.width,e)??a,i=or(r.height,e)??i;let n={top:or(r.margin?.top,e)||0,left:or(r.margin?.left,e)||0,bottom:or(r.margin?.bottom,e)||0,right:or(r.margin?.right,e)||0},o={...t,...r,width:a,height:i,margin:n};return r.outline&&(o.tagged=!0),o}function or(r,e="in"){if(typeof r>"u")return;let t;if(ds(r))t=r;else if(ut(r)){let a=r,i=a.substring(a.length-2).toLowerCase(),n="";i in Ei?n=a.substring(0,a.length-2):(i="px",n=a);let o=Number(n);R(!isNaN(o),"Failed to parse parameter value: "+a),t=o*Ei[i]}else throw new Error("page.pdf() Cannot handle parameter type: "+typeof r);return t/Ei[e]}function Ee(r,e){return new Ge(t=>{let a=l(i=>{t.next(i)},"listener");return r.on(e,a),()=>{r.off(e,a)}})}function nt(r,e){return r?$t(()=>r.aborted?Za(void 0):pn(r,"abort")).pipe(Re(()=>{throw r.reason instanceof Error?(r.reason.cause=e,r.reason):new Error(r.reason,{cause:e})})):$o}function Dt(r){return We(e=>ne(Promise.resolve(r(e))).pipe(Jt(t=>t),Re(()=>e)))}function ur(r){if(r.blocklist?.length&&r.allowlist?.length)throw new Error("Cannot specify both blocklist and allowlist");if(r.protocol==="webDriverBiDi"&&(r.blocklist||r.allowlist))throw new Error("blocklist and allowlist are only supported with the CDP protocol");if(r.blocklist)for(let e of r.blocklist)new xa(e);if(r.allowlist)for(let e of r.allowlist)new xa(e)}var yn,wn,it,ve,bn,ut,ds,tc,ac,rc,Pd,Ti,Ai,vn,Ei,Le=I(()=>{It();gn();Ut();Me();na();ec();oe();Ie();hs();yn=Object.freeze({width:800,height:600}),wn=Symbol("Source URL for Puppeteer evaluation scripts"),it=class r{static{l(this,"PuppeteerURL")}static INTERNAL_URL="pptr:internal";static fromCallSite(e,t){let a=new r;return a.#e=e,a.#t=t.toString(),a}static parse=l(e=>{e=e.slice(5);let[t="",a=""]=e.split(";"),i=new r;return i.#e=t,i.#t=decodeURIComponent(a),i},"parse");static isPuppeteerURL=l(e=>e.startsWith("pptr:"),"isPuppeteerURL");#e;#t;get functionName(){return this.#e}get siteString(){return this.#t}toString(){return`pptr:${[this.#e,encodeURIComponent(this.#t)].join(";")}`}},ve=l((r,e)=>{if(Object.prototype.hasOwnProperty.call(e,wn))return e;let t=Error.prepareStackTrace;Error.prepareStackTrace=(i,n)=>n[2];let a=new Error().stack;return Error.prepareStackTrace=t,a?Object.assign(e,{[wn]:it.fromCallSite(r,a)}):e},"withSourcePuppeteerURLIfNone"),bn=l(r=>{if(Object.prototype.hasOwnProperty.call(r,wn))return r[wn]},"getSourcePuppeteerURLIfAvailable"),ut=l(r=>typeof r=="string"||r instanceof String,"isString"),ds=l(r=>typeof r=="number"||r instanceof Number,"isNumber"),tc=l(r=>typeof r!="object"||r===null?!1:r.constructor===Object||Object.getPrototypeOf(r)===null,"isPlainObject"),ac=l(r=>typeof r=="object"&&r?.constructor===RegExp,"isRegExp"),rc=l(r=>typeof r=="object"&&r?.constructor===Date,"isDate");l(sr,"evaluationString");l(lr,"getReadableAsTypedArray");l(cr,"getReadableFromProtocolStream");Pd=new Set(["alert","confirm","prompt","beforeunload"]);l(kn,"validateDialogType");l($e,"timeout");Ti="__puppeteer_utility_world__"+Ql,Ai=/^[\x20\t]*\/\/[@#] sourceURL=\s{0,10}(\S*?)\s{0,10}$/m;l(Sn,"getSourceUrlComment");vn=500;l(Cn,"parsePDFOptions");Ei={px:1,in:96,cm:96/2.54,mm:96/25.4,pt:96/72,pc:16};l(or,"convertPrintParameterToInches");l(Ee,"fromEmitterEvent");l(nt,"fromAbortSignal");l(Dt,"filterAsync");l(ur,"assertSupportedUrlRestrictions")});function Rt(){let r=0;return()=>(r===Number.MAX_SAFE_INTEGER&&(r=0),++r)}var hr=I(()=>{l(Rt,"createIncrementalIdGenerator")});function ic(r){return{all:r=r||new Map,on:l(function(e,t){var a=r.get(e);a?a.push(t):r.set(e,[t])},"on"),off:l(function(e,t){var a=r.get(e);a&&(t?a.splice(a.indexOf(t)>>>0,1):r.set(e,[]))},"off"),emit:l(function(e,t){var a=r.get(e);a&&a.slice().map(function(i){i(t)}),(a=r.get("*"))&&a.slice().map(function(i){i(e,t)})},"emit")}}var nc=I(()=>{l(ic,"mitt_default")});var J,le,xi,ue,Li,La,_i,oc,ye=I(()=>{Symbol.dispose??=Symbol("dispose");Symbol.asyncDispose??=Symbol("asyncDispose");J=Symbol.dispose,le=Symbol.asyncDispose,xi=class r{static{l(this,"DisposableStackPolyfill")}#e=!1;#t=[];get disposed(){return this.#e}dispose(){this[J]()}use(e){return e&&typeof e[J]=="function"&&this.#t.push(e),e}adopt(e,t){return this.#t.push({[J](){t(e)}}),e}defer(e){this.#t.push({[J](){e()}})}move(){if(this.#e)throw new ReferenceError("A disposed stack can not use anything new");let e=new r;return e.#t=this.#t,this.#t=[],this.#e=!0,e}[J](){if(this.#e)return;this.#e=!0;let e=[];for(let t of this.#t.reverse())try{t[J]()}catch(a){e.push(a)}if(e.length===1)throw e[0];if(e.length>1){let t=null;for(let a of e)t===null?t=a:t=new _i(a,t);throw t}}[Symbol.toStringTag]="DisposableStack"},ue=globalThis.DisposableStack??xi,Li=class r{static{l(this,"AsyncDisposableStackPolyfill")}#e=!1;#t=[];get disposed(){return this.#e}async disposeAsync(){await this[le]()}use(e){if(e){let t=e[le],a=e[J];typeof t=="function"?this.#t.push(e):typeof a=="function"&&this.#t.push({[le]:async()=>{e[J]()}})}return e}adopt(e,t){return this.#t.push({[le](){return t(e)}}),e}defer(e){this.#t.push({[le](){return e()}})}move(){if(this.#e)throw new ReferenceError("A disposed stack can not use anything new");let e=new r;return e.#t=this.#t,this.#t=[],this.#e=!0,e}async[le](){if(this.#e)return;this.#e=!0;let e=[];for(let t of this.#t.reverse())try{await t[le]()}catch(a){e.push(a)}if(e.length===1)throw e[0];if(e.length>1){let t=null;for(let a of e)t===null?t=a:t=new _i(a,t);throw t}}[Symbol.toStringTag]="AsyncDisposableStack"},La=globalThis.AsyncDisposableStack??Li,_i=class extends Error{static{l(this,"SuppressedErrorPolyfill")}#e;#t;constructor(e,t,a="An error was suppressed during disposal"){super(a),this.name="SuppressedError",this.#e=e,this.#t=t}get error(){return this.#e}get suppressed(){return this.#t}},oc=globalThis.SuppressedError??_i});var U,_e=I(()=>{nc();ye();oe();U=class{static{l(this,"EventEmitter")}#e;#t=new Map;#a=new WeakMap;#r;constructor(e=ic(new Map),t){this.#e=e,this.#r=t}on(e,t){let a=this.#t.get(e);return a===void 0?this.#t.set(e,[t]):a.push(t),this.#e.on(e,t),this}off(e,t){let a=this.#t.get(e)??[];if(t===void 0){for(let n of a)this.#e.off(e,n);return this.#t.delete(e),this}let i=a.length-1;for(;i>-1&&a[i]!==t&&this.#a.get(a[i])!==t;)i--;return i>-1&&this.#e.off(e,...a.splice(i,1)),this}emit(e,t){return this.#e.emit(e,t),this.listenerCount(e)>0}once(e,t){let a=l((...o)=>{t(...o),this.off(e,a)},"onceHandler"),i=this.#t.get(e)?.length??0;this.on(e,a);let n=this.#t.get(e);return n&&n.length===i+1&&this.#a.set(n[n.length-1],t),this}listenerCount(e){return this.#t.get(e)?.length||0}removeAllListeners(e){return e!==void 0?this.off(e):(this[J](),this)}[J](){this[le]().catch(e=>{this.#r?.(B.error)?.(e)})}async[le](){for(let[e,t]of this.#t)for(let a of t)this.#e.off(e,a);this.#t.clear()}}});var Y,Xe=I(()=>{Ie();Y=class r{static{l(this,"Deferred")}static create(e){return new r(e)}static async race(e){let t=new Set;try{let a=e.map(i=>i instanceof r?(i.#s&&t.add(i),i.valueOrThrow()):i);return await Promise.race(a)}finally{for(let a of t)a.reject(new Error("Timeout cleared"))}}#e=!1;#t=!1;#a;#r;#i=new Promise(e=>{this.#r=e});#s;#o;constructor(e){e&&e.timeout>0&&(this.#o=new ft(e.message),this.#s=setTimeout(()=>{this.reject(this.#o)},e.timeout))}#c(e){clearTimeout(this.#s),this.#a=e,this.#r()}resolve(e){this.#t||this.#e||(this.#e=!0,this.#c(e))}reject(e){this.#t||this.#e||(this.#t=!0,this.#c(e))}resolved(){return this.#e}finished(){return this.#e||this.#t}value(){return this.#a}#l;valueOrThrow(){return this.#l||(this.#l=(async()=>{if(await this.#i,this.#t)throw this.#a;return this.#a})()),this.#l}}});var ps,Kt,zi=I(()=>{Xe();ye();ps=class{static{l(this,"MutexGuard")}#e;#t;constructor(e,t){this.#e=e,this.#t=t}[J](){return this.#t?.(),this.#e.release()}},Kt=class r{static{l(this,"Mutex")}static Guard=ps;#e=!1;#t=[];async acquire(e){if(!this.#e)return this.#e=!0,new r.Guard(this,e);let t=Y.create();return this.#t.push(t.resolve.bind(t)),await t.valueOrThrow(),new r.Guard(this,e)}release(){let e=this.#t.shift();if(!e){this.#e=!1;return}e()}}});var Pn,dr,Mn=I(()=>{It();oe();Ie();_e();Le();ye();zi();Pn=new Map([["accelerometer","sensors"],["ambient-light-sensor","sensors"],["background-sync","backgroundSync"],["camera","videoCapture"],["clipboard-read","clipboardReadWrite"],["clipboard-sanitized-write","clipboardSanitizedWrite"],["clipboard-write","clipboardReadWrite"],["geolocation","geolocation"],["gyroscope","sensors"],["idle-detection","idleDetection"],["keyboard-lock","keyboardLock"],["magnetometer","sensors"],["microphone","audioCapture"],["midi","midi"],["notifications","notifications"],["payment-handler","paymentHandler"],["persistent-storage","durableStorage"],["pointer-lock","pointerLock"],["midi-sysex","midiSysex"]]),dr=class extends U{static{l(this,"Browser")}#e;#t=new Kt;#a=0;constructor(e){super(void 0,e),this.#e=e}_startScreenshot(){return this.#a++,this.#t.acquire(()=>{this.#a--})}_waitForScreenshotOperations(){if(this.#a!==0)return this.#t.acquire()}get logger(){return this.#e}restrictNetwork(e){throw new rt}visualizeInput(e){throw new rt}async waitForTarget(e,t={}){let{timeout:a=3e4,signal:i}=t;return await Be(Bt(Ee(this,"targetcreated"),Ee(this,"targetchanged"),ne(this.targets())).pipe(Dt(e),qe(nt(i),$e(a))))}async pages(e=!1){return(await Promise.all(this.browserContexts().map(a=>a.pages(e)))).reduce((a,i)=>a.concat(i),[])}async cookies(){return await this.defaultBrowserContext().cookies()}async setCookie(...e){return await this.defaultBrowserContext().setCookie(...e)}async deleteCookie(...e){return await this.defaultBrowserContext().deleteCookie(...e)}async deleteMatchingCookies(...e){return await this.defaultBrowserContext().deleteMatchingCookies(...e)}async setPermission(e,...t){return await this.defaultBrowserContext().setPermission(e,...t)}[J](){this[le]().catch(e=>{this.#e?.(B.error)?.(e)})}async[le](){this.process()?await this.close():await this.disconnect(),await super[le]()}sessionId(){throw new Error("Not implemented")}}});var ae,sa,Ze=I(()=>{_e();(function(r){r.Disconnected=Symbol("CDPSession.Disconnected"),r.Swapped=Symbol("CDPSession.Swapped"),r.Ready=Symbol("CDPSession.Ready"),r.SessionAttached="sessionattached",r.SessionDetached="sessiondetached"})(ae||(ae={}));sa=class extends U{static{l(this,"CDPSession")}constructor(){super()}parentSession(){}}});var pr,fs=I(()=>{It();oe();_e();Le();ye();pr=class extends U{static{l(this,"BrowserContext")}#e;constructor(e){super(void 0,e),this.#e=e}get logger(){return this.#e}startScreenshot(){return this.browser()._startScreenshot()}waitForScreenshotOperations(){return this.browser()._waitForScreenshotOperations()}async waitForTarget(e,t={}){let{timeout:a=3e4,signal:i}=t;return await Be(Bt(Ee(this,"targetcreated"),Ee(this,"targetchanged"),ne(this.targets())).pipe(Dt(e),qe(nt(i),$e(a))))}async deleteCookie(...e){return await this.setCookie(...e.map(t=>({...t,expires:1})))}async deleteMatchingCookies(...e){let a=(await this.cookies()).filter(i=>e.some(n=>{if(n.name===i.name){if(n.domain!==void 0&&n.domain!==i.domain||n.path!==void 0&&n.path!==i.path)return!1;if(n.partitionKey!==void 0){if(i.partitionKey===void 0)return!1;if(typeof i.partitionKey!="object")throw new Error("Unexpected string partition key");let o=typeof n.partitionKey=="string"?{sourceOrigin:n.partitionKey}:n.partitionKey;if(o.sourceOrigin!==i.partitionKey.sourceOrigin||o.hasCrossSiteAncestor!==void 0&&o.hasCrossSiteAncestor!==i.partitionKey.hasCrossSiteAncestor)return!1}if(n.url!==void 0){let o=new URL(n.url);if(o.hostname!==i.domain||o.pathname!==i.path)return!1}return!0}return!1}));await this.deleteCookie(...a)}get closed(){return!this.browser().browserContexts().includes(this)}get id(){}[J](){this[le]().catch(e=>{this.#e?.(B.error)?.(e)})}async[le](){await this.close(),await super[le]()}}});var xe,fr,_a=I(()=>{(function(r){r.PAGE="page",r.BACKGROUND_PAGE="background_page",r.SERVICE_WORKER="service_worker",r.SHARED_WORKER="shared_worker",r.BROWSER="browser",r.WEBVIEW="webview",r.OTHER="other",r.TAB="tab"})(xe||(xe={}));fr=class{static{l(this,"Target")}logger;constructor(e){this.logger=e}async worker(){return null}async page(){return null}subtype(){}isUnloaded(){return!1}parent(){}}});var Ot,Bi=I(()=>{Ot=class{static{l(this,"TimeoutSettings")}#e;#t;constructor(){this.#e=null,this.#t=null}setDefaultTimeout(e){this.#e=e}setDefaultNavigationTimeout(e){this.#t=e}navigationTimeout(){return this.#t!==null?this.#t:this.#e!==null?this.#e:3e4}timeout(){return this.#e!==null?this.#e:3e4}}});function Td(r){for(let e of r)if(!(e instanceof Mt))throw new Error("Unknown locator for race candidate");return r}var Md,Ed,la,Mt,ca,gr,wr,yr,Nt,Ii,mr,br=I(()=>{It();oe();_e();Le();Md=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},Ed=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a});(function(r){r.Action="action"})(la||(la={}));Mt=class extends U{static{l(this,"Locator")}#e;constructor(e){super(void 0,e),this.#e=e}get logger(){return this.#e}static race(e){return Ii.create(e)}visibility=null;_timeout=3e4;#t=!0;#a=!0;#r=!0;operators={conditions:l((e,t)=>We(a=>Bt(...e.map(i=>i(a,t))).pipe(Jo(a))),"conditions"),retryAndRaceWithSignalAndTimer:l((e,t)=>{let a=[];return e&&a.push(nt(e,t)),a.push($e(this._timeout,t)),ol(Ci({delay:mr}),qe(...a))},"retryAndRaceWithSignalAndTimer")};get timeout(){return this._timeout}setTimeout(e){let t=this._clone();return t._timeout=e,t}setVisibility(e){let t=this._clone();return t.visibility=e,t}setWaitForEnabled(e){let t=this._clone();return t.#a=e,t}setEnsureElementIsInTheViewport(e){let t=this._clone();return t.#t=e,t}setWaitForStableBoundingBox(e){let t=this._clone();return t.#r=e,t}copyOptions(e){return this._timeout=e._timeout,this.visibility=e.visibility,this.#a=e.#a,this.#t=e.#t,this.#r=e.#r,this}#i=l((e,t)=>this.#a?ne(e.frame.waitForFunction(a=>a instanceof HTMLElement?!["BUTTON","INPUT","SELECT","TEXTAREA","OPTION","OPTGROUP"].includes(a.nodeName)||!a.hasAttribute("disabled"):!0,{timeout:this._timeout,signal:t},e)).pipe(Si()):qt,"#waitForEnabledIfNeeded");#s=l(e=>this.#r?$t(()=>ne(e.evaluate(t=>new Promise(a=>{window.requestAnimationFrame(()=>{let i=t.getBoundingClientRect();window.requestAnimationFrame(()=>{let n=t.getBoundingClientRect();a([{x:i.x,y:i.y,width:i.width,height:i.height},{x:n.x,y:n.y,width:n.width,height:n.height}])})})})))).pipe(er(([t,a])=>t.x===a.x&&t.y===a.y&&t.width===a.width&&t.height===a.height),Ci({delay:mr}),Si()):qt,"#waitForStableBoundingBoxIfNeeded");#o=l(e=>this.#t?ne(e.isIntersectingViewport({threshold:0})).pipe(Jt(t=>!t),We(()=>ne(e.scrollIntoView())),We(()=>$t(()=>ne(e.isIntersectingViewport({threshold:0}))).pipe(er(zt),Ci({delay:mr}),Si()))):qt,"#ensureElementIsInTheViewportIfNeeded");#c(e){let t=e?.signal,a=new Error("Locator.click");return this._wait(e).pipe(this.operators.conditions([this.#o,this.#s,this.#i],t),Pi(()=>this.emit(la.Action,void 0)),We(i=>ne(i.click(e)).pipe(Qa(n=>{throw i.dispose().catch(o=>{this.#e?.(B.error)?.(o)}),n}))),this.operators.retryAndRaceWithSignalAndTimer(t,a))}#l(e,t){let a=t?.signal,i=t?.typingThreshold??100,n=new Error("Locator.fill");return this._wait(t).pipe(this.operators.conditions([this.#o,this.#s,this.#i],a),Pi(()=>this.emit(la.Action,void 0)),We(o=>ne(o.evaluate((s,c)=>{if(s instanceof HTMLSelectElement){if(!Array.from(s.options).some(h=>h.value===c))throw new Error(`Element has no option with the value "${c}".`);return"select"}if(s instanceof HTMLTextAreaElement){if(s.readOnly)throw new Error("Element is read-only.");return"typeable-input"}if(s instanceof HTMLInputElement){if(s.type==="checkbox"||s.type==="radio")return"checkable-input";if(s.readOnly&&["text","search","url","tel","email","password","number","date","month","week","time","datetime-local"].includes(s.type))throw new Error("Element is read-only.");if(s.type!=="file"&&String(c)!==""){let h=document.createElement("input");if(h.type=s.type,h.value=String(c),h.value==="")throw new Error(`Element did not accept the value "${c}".`)}switch(s.type){case"text":case"url":case"tel":case"search":case"password":case"number":case"email":return"typeable-input";default:return"other-input"}}switch(s.getAttribute("role")){case"checkbox":case"radio":case"switch":return"checkable-input"}return s.isContentEditable?"contenteditable":"unknown"},e)).pipe(We(s=>{let c=l(()=>ne(o.focus()).pipe(We(()=>ne(o.evaluate((d,p)=>{let f=d,u=String(p);(f.isContentEditable?f.innerText:f.value)!==u&&(f.isContentEditable?f.innerText=u:f.value=u,f.dispatchEvent(new Event("input",{bubbles:!0})),f.dispatchEvent(new Event("change",{bubbles:!0})))},e)))),"fillDirectly"),h=l(()=>ne(o.evaluate(d=>d.indeterminate||d.getAttribute("aria-checked")==="mixed"?"mixed":d.checked||d.getAttribute("aria-checked")==="true")).pipe(We(d=>d==="mixed"||d!==!!e?ne(o.click()):Za(void 0))),"toggleIfNeeded");switch(s){case"checkable-input":return h();case"select":return ne(o.select(e).then(Ta));case"contenteditable":case"typeable-input":return typeof e=="string"&&e.length<i?ne(o.evaluate((d,p)=>{let f=d,u=String(p),m=f.isContentEditable?f.innerText:d.value;return m===u?"":!u.startsWith(m)||!m?(f.isContentEditable?f.innerText="":d.value="",u):(f.isContentEditable?(f.innerText="",f.innerText=m):(d.value="",d.value=m),u.substring(m.length))},e)).pipe(We(d=>d?ne(o.type(d)):Za(void 0))):c();case"other-input":return c();case"unknown":throw new Error("Element cannot be filled out.")}})).pipe(Qa(s=>{throw o.dispose().catch(c=>{this.#e?.(B.error)?.(c)}),s}))),this.operators.retryAndRaceWithSignalAndTimer(a,n))}#u(e){let t=e?.signal,a=new Error("Locator.hover");return this._wait(e).pipe(this.operators.conditions([this.#o,this.#s],t),Pi(()=>this.emit(la.Action,void 0)),We(i=>ne(i.hover()).pipe(Qa(n=>{throw i.dispose().catch(o=>{this.#e?.(B.error)?.(o)}),n}))),this.operators.retryAndRaceWithSignalAndTimer(t,a))}#n(e){let t=e?.signal,a=new Error("Locator.scroll");return this._wait(e).pipe(this.operators.conditions([this.#o,this.#s],t),Pi(()=>this.emit(la.Action,void 0)),We(i=>ne(i.evaluate((n,o,s)=>{o!==void 0&&(n.scrollTop=o),s!==void 0&&(n.scrollLeft=s)},e?.scrollTop,e?.scrollLeft)).pipe(Qa(n=>{throw i.dispose().catch(o=>{this.#e?.(B.error)?.(o)}),n}))),this.operators.retryAndRaceWithSignalAndTimer(t,a))}clone(){return this._clone()}async waitHandle(e){let t=new Error("Locator.waitHandle");return await Be(this._wait(e).pipe(this.operators.retryAndRaceWithSignalAndTimer(e?.signal,t)))}async wait(e){let t={stack:[],error:void 0,hasError:!1};try{return await Md(t,await this.waitHandle(e),!1).jsonValue()}catch(a){t.error=a,t.hasError=!0}finally{Ed(t)}}map(e,...t){return new yr(this._clone(),a=>a.evaluateHandle(e,...t))}filter(e,...t){return new wr(this._clone(),async(a,i)=>(await a.frame.waitForFunction(e,{signal:i,timeout:this._timeout},a,...t),!0))}filterHandle(e){return new wr(this._clone(),e)}mapHandle(e){return new yr(this._clone(),e)}click(e){return Be(this.#c(e))}fill(e,t){return Be(this.#l(e,t))}hover(e){return Be(this.#u(e))}scroll(e){return Be(this.#n(e))}},ca=class r extends Mt{static{l(this,"FunctionLocator")}static create(e,t){return new r(e,t).setTimeout("getDefaultTimeout"in e?e.getDefaultTimeout():e.page().getDefaultTimeout())}#e;#t;constructor(e,t){super(e.logger),this.#e=e,this.#t=t}_clone(){return new r(this.#e,this.#t).copyOptions(this)}_wait(e){let t=e?.signal;return $t(()=>ne(this.#e.waitForFunction(this.#t,{timeout:this.timeout,signal:t}))).pipe(vi())}},gr=class extends Mt{static{l(this,"DelegatedLocator")}#e;constructor(e){super(e.logger),this.#e=e,this.copyOptions(this.#e)}get delegate(){return this.#e}setTimeout(e){let t=super.setTimeout(e);return t.#e=this.#e.setTimeout(e),t}setVisibility(e){let t=super.setVisibility(e);return t.#e=t.#e.setVisibility(e),t}setWaitForEnabled(e){let t=super.setWaitForEnabled(e);return t.#e=this.#e.setWaitForEnabled(e),t}setEnsureElementIsInTheViewport(e){let t=super.setEnsureElementIsInTheViewport(e);return t.#e=this.#e.setEnsureElementIsInTheViewport(e),t}setWaitForStableBoundingBox(e){let t=super.setWaitForStableBoundingBox(e);return t.#e=this.#e.setWaitForStableBoundingBox(e),t}},wr=class r extends gr{static{l(this,"FilteredLocator")}#e;constructor(e,t){super(e),this.#e=t}_clone(){return new r(this.delegate.clone(),this.#e).copyOptions(this)}_wait(e){return this.delegate._wait(e).pipe(We(t=>ne(Promise.resolve(this.#e(t,e?.signal))).pipe(Jt(a=>a),Re(()=>t))),vi())}},yr=class r extends gr{static{l(this,"MappedLocator")}#e;constructor(e,t){super(e),this.#e=t}_clone(){return new r(this.delegate.clone(),this.#e).copyOptions(this)}_wait(e){return this.delegate._wait(e).pipe(We(t=>ne(Promise.resolve(this.#e(t,e?.signal)))))}},Nt=class r extends Mt{static{l(this,"NodeLocator")}static create(e,t){return new r(e,t).setTimeout("getDefaultTimeout"in e?e.getDefaultTimeout():e.page().getDefaultTimeout())}static createFromHandle(e,t){return new r(e,t).setTimeout("getDefaultTimeout"in e?e.getDefaultTimeout():e.page().getDefaultTimeout())}#e;#t;constructor(e,t){super(e.logger),this.#e=e,this.#t=t}#a=l(e=>this.visibility?(()=>{switch(this.visibility){case"hidden":return $t(()=>ne(e.isHidden()));case"visible":return $t(()=>ne(e.isVisible()))}})().pipe(er(zt),Ci({delay:mr}),Si()):qt,"#waitForVisibilityIfNeeded");_clone(){return new r(this.#e,this.#t).copyOptions(this)}_wait(e){let t=e?.signal;return $t(()=>typeof this.#t=="string"?ne(this.#e.waitForSelector(this.#t,{visible:!1,timeout:this._timeout,signal:t})):Za(this.#t)).pipe(Jt(a=>a!==null),vi(),this.operators.conditions([this.#a],t))}};l(Td,"checkLocatorArray");Ii=class r extends Mt{static{l(this,"RaceLocator")}static create(e){let t=Td(e);return new r(t)}#e;constructor(e){super(e[0]?.logger??(()=>{})),this.#e=e}_clone(){return new r(this.#e.map(e=>e.clone())).copyOptions(this)}_wait(e){return Pl(...this.#e.map(t=>t._wait(e)))}},mr=100});function gs(r){r.optimizeForSpeed??=!1,r.type??="png",r.fromSurface??=!0,r.fullPage??=!1,r.omitBackground??=!1,r.encoding??="binary",r.captureBeyondViewport??=!0}function lc(r){return{...r,...r.width<0?{x:r.x+r.width,width:-r.width}:{x:r.x,width:r.width},...r.height<0?{y:r.y+r.height,height:-r.height}:{y:r.y,height:r.height}}}function cc(r){let e=Math.round(r.x),t=Math.round(r.y),a=Math.round(r.width+r.x-e),i=Math.round(r.height+r.y-t);return{...r,x:e,y:t,width:a,height:i}}var ms,sc,kr,En,Tn=I(()=>{It();oe();Ie();_e();Bi();Le();Ut();ye();na();br();ms=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},sc=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a});l(gs,"setDefaultScreenshotOptions");kr=class extends U{static{l(this,"Page")}_isDragging=!1;_timeoutSettings=new Ot;_tabId="";#e=new WeakMap;#t=new cl(1);logger;constructor(e){super(void 0,e),this.logger=e;let t=new Map,a=0;Bt(Ee(this,"request").pipe(Re(i=>(t.set(i.id,(t.get(i.id)??0)+1),++a))),Bt(Ee(this,"requestfailed"),Ee(this,"requestfinished"),Ee(this,"response").pipe(Re(i=>i.request()))).pipe(Jt(i=>t.has(i.id)),Re(i=>(a-=t.get(i.id)??0,t.delete(i.id),a)))).pipe(xl(Ee(this,"close")),Tl(0)).subscribe(this.#t)}on(e,t){if(e!=="request")return super.on(e,t);let a=this.#e.get(t);return a===void 0&&(a=l(i=>{i.enqueueInterceptAction(()=>t(i,void 0))},"wrapper"),this.#e.set(t,a)),super.on(e,a)}off(e,t){if(e==="request"&&t!==void 0){let a=t,i=this.#e.get(a);if(i!==void 0){let n=this.listenerCount(e);if(super.off(e,i),this.listenerCount(e)<n)return this;this.#e.delete(a)}}return super.off(e,t)}get accessibility(){return this.mainFrame().accessibility}locator(e){return typeof e=="string"?Nt.create(this,e):ca.create(this,e)}locatorRace(e){return Mt.race(e)}async $(e){return await this.mainFrame().$(e)}async $$(e,t){return await this.mainFrame().$$(e,t)}async evaluateHandle(e,...t){return e=ve(this.evaluateHandle.name,e),await this.mainFrame().evaluateHandle(e,...t)}async $eval(e,t,...a){return t=ve(this.$eval.name,t),await this.mainFrame().$eval(e,t,...a)}async $$eval(e,t,...a){return t=ve(this.$$eval.name,t),await this.mainFrame().$$eval(e,t,...a)}async addScriptTag(e){return await this.mainFrame().addScriptTag(e)}async addStyleTag(e){return await this.mainFrame().addStyleTag(e)}url(){return this.mainFrame().url()}async content(){return await this.mainFrame().content()}async setContent(e,t){await this.mainFrame().setContent(e,t)}async goto(e,t){return await this.mainFrame().goto(e,t)}async waitForNavigation(e={}){return await this.mainFrame().waitForNavigation(e)}waitForRequest(e,t={}){let{timeout:a=this._timeoutSettings.timeout(),signal:i}=t;if(typeof e=="string"){let o=e;e=l(s=>s.url()===o,"urlOrPredicate")}let n=Ee(this,"request").pipe(Dt(e),qe($e(a),nt(i),Ee(this,"close").pipe(Re(()=>{throw new Se("Page closed!")}))));return Be(n)}waitForResponse(e,t={}){let{timeout:a=this._timeoutSettings.timeout(),signal:i}=t;if(typeof e=="string"){let o=e;e=l(s=>s.url()===o,"urlOrPredicate")}let n=Ee(this,"response").pipe(Dt(e),qe($e(a),nt(i),Ee(this,"close").pipe(Re(()=>{throw new Se("Page closed!")}))));return Be(n)}waitForNetworkIdle(e={}){return Be(this.waitForNetworkIdle$(e))}waitForNetworkIdle$(e={}){let{timeout:t=this._timeoutSettings.timeout(),idleTime:a=vn,concurrency:i=0,signal:n}=e;return this.#t.pipe(Re(o=>o>i),El(),Al(o=>o?qt:ki(a)),Re(()=>{}),qe($e(t),nt(n),Ee(this,"close").pipe(Re(()=>{throw new Se("Page closed!")}))))}async waitForFrame(e,t={}){let{timeout:a=this.getDefaultTimeout(),signal:i}=t,n=ut(e)?o=>e===o.url():e;return await Be(Bt(Ee(this,"frameattached"),Ee(this,"framenavigated"),ne(this.frames())).pipe(Dt(n),er(),qe($e(a),nt(i),Ee(this,"close").pipe(Re(()=>{throw new Se("Page closed.")})))))}async emulate(e){await Promise.all([this.setUserAgent({userAgent:e.userAgent}),this.setViewport(e.viewport)])}async evaluate(e,...t){return e=ve(this.evaluate.name,e),await this.mainFrame().evaluate(e,...t)}async _maybeWriteTypedArrayToFile(e,t){e&&await Pe.value.writeFile(e,t)}async screencast(e={}){let t=Pe.value.ScreenRecorder,[a,i,n]=await this.#i(),o;if(e.crop){let{x:h,y:d,width:p,height:f}=cc(lc(e.crop));if(h<0||d<0)throw new Error("`crop.x` and `crop.y` must be greater than or equal to 0.");if(p<=0||f<=0)throw new Error("`crop.height` and `crop.width` must be greater than or equal to 0.");let u=a/n,m=i/n;if(h+p>u)throw new Error(`\`crop.width\` cannot be larger than the viewport width (${u}).`);if(d+f>m)throw new Error(`\`crop.height\` cannot be larger than the viewport height (${m}).`);o={x:h*n,y:d*n,width:p*n,height:f*n}}if(e.speed!==void 0&&e.speed<=0)throw new Error("`speed` must be greater than 0.");if(e.scale!==void 0&&e.scale<=0)throw new Error("`scale` must be greater than 0.");e.path&&Pe.value.path&&await Pe.value.mkdir(Pe.value.path.dirname(e.path),{recursive:e.overwrite??!0});let s=e.path?Pe.value.createWriteStream(e.path,{encoding:"binary",overwrite:e.overwrite}):void 0,c=new t(this,a,i,{...e,crop:o},this.logger);try{await this._startScreencast()}catch(h){throw c.stop(),h}return s&&c.pipe(s),c}async record(e={}){if(e.maxWidth!==void 0&&e.maxWidth<=0)throw new Error("`maxWidth` must be greater than 0.");if(e.maxHeight!==void 0&&e.maxHeight<=0)throw new Error("`maxHeight` must be greater than 0.");if(e.frameRate!==void 0&&e.frameRate<=0)throw new Error("`frameRate` must be greater than 0.");if(e.fps!==void 0&&e.fps<=0)throw new Error("`fps` must be greater than 0.");e.path&&Pe.value.path&&await Pe.value.mkdir(Pe.value.path.dirname(e.path),{recursive:e.overwrite??!0});let t=e.path?Pe.value.createWriteStream(e.path,{encoding:"binary",overwrite:e.overwrite}):void 0,a=this.createScreenRecording(e);try{await a._start()}catch(i){throw await a.stop().catch(()=>{}),i}return t&&a.pipe(t),a}#a=0;#r;async _startScreencast(){if(++this.#a,!this.#r){let e=this.mainFrame().client,t=new Promise(a=>e.once("Page.screencastFrame",()=>a()));this.#r=e.send("Page.startScreencast",{format:"png"}).then(()=>t)}await this.#r}async _stopScreencast(){--this.#a,this.#r&&(this.#r=void 0,this.#a===0&&await this.mainFrame().client.send("Page.stopScreencast"))}async#i(){let e={stack:[],error:void 0,hasError:!1};try{let t=this.viewport(),a=ms(e,new ue,!1);return t&&t.deviceScaleFactor!==0&&(await this.setViewport({...t,deviceScaleFactor:0}),a.defer(()=>{this.setViewport(t).catch(i=>{this.logger?.(B.error)?.(i)})})),await this.mainFrame().isolatedRealm().evaluate(()=>[Math.round(window.visualViewport.width*window.devicePixelRatio),Math.round(window.visualViewport.height*window.devicePixelRatio),window.devicePixelRatio])}catch(t){e.error=t,e.hasError=!0}finally{sc(e)}}async screenshot(e={}){let t={stack:[],error:void 0,hasError:!1};try{let a=ms(t,await this.browserContext().startScreenshot(),!1),i={...e,clip:e.clip?{...e.clip}:void 0};if(i.type===void 0&&i.path!==void 0){let c=i.path;switch(c.slice(c.lastIndexOf(".")+1).toLowerCase()){case"png":i.type="png";break;case"jpeg":case"jpg":i.type="jpeg";break;case"webp":i.type="webp";break}}if(i.quality!==void 0){if(i.quality<0||i.quality>100)throw new Error(`Expected 'quality' (${i.quality}) to be between 0 and 100, inclusive.`);if(i.type===void 0||!["jpeg","webp"].includes(i.type))throw new Error(`${i.type??"png"} screenshots do not support 'quality'.`)}if(i.clip){if(i.clip.width<=0)throw new Error("'width' in 'clip' must be positive.");if(i.clip.height<=0)throw new Error("'height' in 'clip' must be positive.")}gs(i);let n=ms(t,new La,!0);if(i.clip){if(i.fullPage)throw new Error("'clip' and 'fullPage' are mutually exclusive");i.clip=cc(lc(i.clip))}else if(i.fullPage){if(!i.captureBeyondViewport){let c=await this.mainFrame().isolatedRealm().evaluate(()=>{let d=document.documentElement;return{width:d.scrollWidth,height:d.scrollHeight}}),h=this.viewport();await this.setViewport({...h,...c}),n.defer(async()=>{await this.setViewport(h).catch(d=>{this.logger?.(B.error)?.(d)})})}}else i.captureBeyondViewport=!1;let o=await this._screenshot(i);if(i.encoding==="base64")return o;let s=ct(o,!0);return await this._maybeWriteTypedArrayToFile(i.path,s),s}catch(a){t.error=a,t.hasError=!0}finally{let a=sc(t);a&&await a}}async title(){return await this.mainFrame().title()}click(e,t){return this.mainFrame().click(e,t)}focus(e){return this.mainFrame().focus(e)}hover(e){return this.mainFrame().hover(e)}select(e,...t){return this.mainFrame().select(e,...t)}tap(e){return this.mainFrame().tap(e)}type(e,t,a){return this.mainFrame().type(e,t,a)}async waitForSelector(e,t={}){return await this.mainFrame().waitForSelector(e,t)}waitForFunction(e,t,...a){return this.mainFrame().waitForFunction(e,t,...a)}visualizeInput(e){throw new rt}[J](){this[le]().catch(e=>{this.logger?.(B.error)?.(e)})}async[le](){await this.close(),await super[le]()}},En=new Set(["Timestamp","Documents","Frames","JSEventListeners","Nodes","LayoutCount","RecalcStyleCount","LayoutDuration","RecalcStyleDuration","ScriptDuration","TaskDuration","JSHeapUsedSize","JSHeapTotalSize","DomContentLoaded","NavigationStart"]);l(lc,"normalizeRectangle");l(cc,"roundRectangle")});var Te,ua,Sr=I(()=>{Ie();_e();Bi();Le();(function(r){r.Console="console",r.Error="error",r.Exception="exception",r.Request="request",r.RequestServedFromCache="requestservedfromcache",r.Response="response",r.RequestFailed="requestfailed",r.RequestFinished="requestfinished"})(Te||(Te={}));ua=class extends U{static{l(this,"WebWorker")}timeoutSettings=new Ot;#e;constructor(e){super(),this.#e=e}url(){return this.#e}async evaluate(e,...t){return e=ve(this.evaluate.name,e),await this.mainRealm().evaluate(e,...t)}async evaluateHandle(e,...t){return e=ve(this.evaluateHandle.name,e),await this.mainRealm().evaluateHandle(e,...t)}waitForFunction(e,t={},...a){return this.mainRealm().waitForFunction(e,{polling:100,...t},...a)}async close(){throw new rt("WebWorker.close() is not supported")}}});var ha,An=I(()=>{ha=class{static{l(this,"ConsoleMessage")}#e;#t;#a;#r;#i;#s;#o;#c;constructor(e,t,a,i,n,o,s,c){this.#e=e,this.#t=t,this.#a=a,this.#r=i,this.#i=n,this.#s=o,this.#o=s,this.#c=c}worker(){return this.#c??null}page(){return this.#i?.page()??null}frame(){return this.#i??null}type(){return this.#e}text(){return this.#t}args(){return this.#a}location(){return this.#r[0]??(this.#i?{url:this.#i.url()}:{})}stackTrace(){return this.#r}_rawStackTrace(){return this.#s}_targetId(){return this.#o}}});var vr,ws=I(()=>{Me();vr=class{static{l(this,"FileChooser")}#e;#t;#a=!1;constructor(e,t){this.#e=e,this.#t=t}isMultiple(){return this.#t}async accept(e){R(!this.#a,"Cannot accept FileChooser which is already handled!"),this.#a=!0,await this.#e.uploadFile(...e)}async cancel(){R(!this.#a,"Cannot cancel FileChooser which is already handled!"),this.#a=!0,await this.#e.evaluate(e=>{e.dispatchEvent(new Event("cancel",{bubbles:!0}))})}}});var pe,Cr=I(()=>{(function(r){r.Request=Symbol("NetworkManager.Request"),r.RequestServedFromCache=Symbol("NetworkManager.RequestServedFromCache"),r.Response=Symbol("NetworkManager.Response"),r.RequestFailed=Symbol("NetworkManager.RequestFailed"),r.RequestFinished=Symbol("NetworkManager.RequestFinished")})(pe||(pe={}))});function ge(r){return typeof r=="object"&&r!==null&&"name"in r&&"message"in r}function uc(r){return ge(r)&&("errno"in r||"code"in r||"path"in r||"syscall"in r)}function ji(r,e,t){return r.message=e,r.originalMessage=t??r.originalMessage,r}function Pr(r){let e=r.error.message;return r.error&&typeof r.error=="object"&&"data"in r.error&&(e+=` ${r.error.data}`),e}var et=I(()=>{l(ge,"isErrorLike");l(uc,"isErrnoException");l(ji,"rewriteError");l(Pr,"createProtocolErrorMessage")});function hc(r,e){let t=!1;if(r.prototype[J]){let a=r.prototype[J];r.prototype[J]=function(){if(Di.has(this)){Di.delete(this);return}return a.call(this)},t=!0}if(r.prototype[le]){let a=r.prototype[le];r.prototype[le]=function(){if(Di.has(this)){Di.delete(this);return}return a.call(this)},t=!0}return t&&(r.prototype.move=function(){return Di.add(this),this}),r}function te(r=e=>`Attempted to use disposed ${e.constructor.name}.`){return(e,t)=>function(...a){if(this.disposed)throw new Error(r(this));return e.call(this,...a)}}function kt(r,e){let t=new WeakMap,a=-1;return function(...i){if(a===-1&&(a=i.length),a!==i.length)throw new Error("Memoized method was called with the wrong number of arguments");let n=!1,o=t;for(let s of i)o.has(s)||(n=!0,o.set(s,new WeakMap)),o=o.get(s);if(n)return r.call(this,...i)}}function dc(r=function(){return this}){return(e,t)=>{let a=new WeakMap;return async function(...i){let n={stack:[],error:void 0,hasError:!1};try{let o=r.call(this),s=a.get(o);s||(s=new Kt,a.set(o,s));let c=Ad(n,await s.acquire(),!0);return await e.call(this,...i)}catch(o){n.error=o,n.hasError=!0}finally{let o=xd(n);o&&await o}}}}var Ad,xd,Di,da=I(()=>{ye();zi();Ad=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},xd=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),Di=new WeakSet;l(hc,"moveable");l(te,"throwIfDisposed");l(kt,"invokeAtMostOnceForArguments");l(dc,"guarded")});var pc,ys,Ld,_d,Et,Mr=I(()=>{oe();Le();da();ye();pc=function(r,e,t){for(var a=arguments.length>2,i=0;i<e.length;i++)t=a?e[i].call(r,t):e[i].call(r);return a?t:void 0},ys=function(r,e,t,a,i,n){function o(b){if(b!==void 0&&typeof b!="function")throw new TypeError("Function expected");return b}l(o,"accept");for(var s=a.kind,c=s==="getter"?"get":s==="setter"?"set":"value",h=!e&&r?a.static?r:r.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,a.name):{}),p,f=!1,u=t.length-1;u>=0;u--){var m={};for(var g in a)m[g]=g==="access"?{}:a[g];for(var g in a.access)m.access[g]=a.access[g];m.addInitializer=function(b){if(f)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(b||null))};var w=(0,t[u])(s==="accessor"?{get:d.get,set:d.set}:d[c],m);if(s==="accessor"){if(w===void 0)continue;if(w===null||typeof w!="object")throw new TypeError("Object expected");(p=o(w.get))&&(d.get=p),(p=o(w.set))&&(d.set=p),(p=o(w.init))&&i.unshift(p)}else(p=o(w))&&(s==="field"?i.unshift(p):d[c]=p)}h&&Object.defineProperty(h,a.name,d),f=!0},Ld=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},_d=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),Et=(()=>{let r=[hc],e,t=[],a,i=[],n,o;return class{static{a=this}static{let s=typeof Symbol=="function"&&Symbol.metadata?Object.create(null):void 0;ys(this,null,n,{kind:"method",name:"getProperty",static:!1,private:!1,access:{has:l(c=>"getProperty"in c,"has"),get:l(c=>c.getProperty,"get")},metadata:s},null,i),ys(this,null,o,{kind:"method",name:"getProperties",static:!1,private:!1,access:{has:l(c=>"getProperties"in c,"has"),get:l(c=>c.getProperties,"get")},metadata:s},null,i),ys(null,e={value:a},r,{kind:"class",name:a.name,metadata:s},null,t),a=e.value,s&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:s}),pc(a,t)}#e=pc(this,i);constructor(s){this.#e=s}get logger(){return this.#e}async evaluate(s,...c){return s=ve(this.evaluate.name,s),await this.realm.evaluate(s,this,...c)}async evaluateHandle(s,...c){return s=ve(this.evaluateHandle.name,s),await this.realm.evaluateHandle(s,this,...c)}async getProperty(s){return await this.evaluateHandle((c,h)=>c[h],s)}async getProperties(){let s=await this.evaluate(d=>Object.keys(d??{})),c=new Map,h=await Promise.all(s.map(d=>this.getProperty(d)));for(let[d,p]of Object.entries(s)){let f={stack:[],error:void 0,hasError:!1};try{let u=Ld(f,h[d],!1);u&&c.set(p,u.move())}catch(u){f.error=u,f.hasError=!0}finally{_d(f)}}return c}[(n=[te()],o=[te()],J)](){this[le]().catch(s=>{this.#e?.(B.error)?.(s)})}[le](){return this.dispose()}},a})()});var Er,bs=I(()=>{Er=class{static{l(this,"RemoteException")}#e;#t;#a;#r;#i;#s;constructor(e){this.#e=e.text,this.#t=e.name,this.#a=e.stackTrace,this.#r=e.stackTrace[0]??e.location??{},this.#i=e.handle,this.#s=e.rawExceptionDetails}text(){return this.#e}name(){return this.#t}stackTrace(){return this.#a}location(){return this.#r}handle(){return this.#i}_rawExceptionDetails(){return this.#s}}});function xn(r,e,t,a,i){let n=[];for(let s of e)n.push(String(zd(s)));let o=[];if(r.stackTrace)for(let s of r.stackTrace.callFrames)o.push({url:s.url,lineNumber:s.lineNumber,columnNumber:s.columnNumber,scriptId:s.scriptId});return new ha(vs(r.type),n.join(" "),e,o,a,r.stackTrace,t,i)}function ks(r){let e,t;if(!r.exception)e="Error",t=r.text;else{if((r.exception.type!=="object"||r.exception.subtype!=="error")&&!r.exception.objectId)return Ft(r.exception);{let s=fc(r);e=s.name,t=s.message}}let a=t.split(`
`).length,i=new Error(t);i.name=e;let n=i.stack.split(`
`),o=n.splice(0,a);if(n.shift(),r.stackTrace&&n.length<Error.stackTraceLimit)for(let s of r.stackTrace.callFrames.reverse()){if(it.isPuppeteerURL(s.url)&&s.url!==it.INTERNAL_URL){let c=it.parse(s.url);n.unshift(`    at ${s.functionName||c.functionName} (${c.functionName} at ${c.siteString}, <anonymous>:${s.lineNumber}:${s.columnNumber})`)}else n.push(`    at ${s.functionName||"<anonymous>"} (${s.url}:${s.lineNumber}:${s.columnNumber})`);if(n.length>=Error.stackTraceLimit)break}return i.stack=[...o,...n].join(`
`),i}function Ln(r,e){let t,a,i=r.exception;if(!i)t=r.text,a="Error";else if(i.type==="object"&&i.subtype==="error"){t=(i.description??"").split(`
    at `)[0];let o=t.split(`
`)[0],s=o.indexOf(": ");a=s===-1?o:o.slice(0,s)}else i.objectId?(t=i.description??"",a=""):(t=i.description??String(Ft(i)),a="");let n=(r.stackTrace?.callFrames??[]).map(o=>({url:o.url,lineNumber:o.lineNumber,columnNumber:o.columnNumber,functionName:o.functionName}));return new Er({text:t,name:a,stackTrace:n,location:{url:r.url,lineNumber:r.lineNumber,columnNumber:r.columnNumber},handle:e,rawExceptionDetails:r})}function mc(r){let e,t;if(!r.exception)e="Error",t=r.text;else{if((r.exception.type!=="object"||r.exception.subtype!=="error")&&!r.exception.objectId)return Ft(r.exception);{let s=fc(r);e=s.name,t=s.message}}let a=new Error(t);a.name=e;let i=a.message.split(`
`).length,n=a.stack.split(`
`).splice(0,i),o=[];if(r.stackTrace){for(let s of r.stackTrace.callFrames)if(o.push(`    at ${s.functionName||"<anonymous>"} (${s.url}:${s.lineNumber+1}:${s.columnNumber+1})`),o.length>=Error.stackTraceLimit)break}return a.stack=[...n,...o].join(`
`),a}function zd(r){let e=r.remoteObject();return e.objectId?Bd(r):Ft(e)}function Bd(r){let e=r.remoteObject();R(e.objectId,"Cannot extract value when no objectId is given");let t=e.description??"";if(e.subtype==="error"&&t){let a=t.indexOf(`
`);return a===-1?t:t.slice(0,a)}return`[${e.subtype||e.type} ${e.className}]`}function Ft(r){if(R(!r.objectId,"Cannot extract value when objectId is given"),r.unserializableValue){if(r.type==="bigint")return BigInt(r.unserializableValue.replace("n",""));switch(r.unserializableValue){case"-0":return-0;case"NaN":return NaN;case"Infinity":return 1/0;case"-Infinity":return-1/0;default:throw new Error("Unsupported unserializable value: "+r.unserializableValue)}}return r.value}function Ss(r,e,t){globalThis[e]||Object.assign(globalThis,{[e](...a){let i=globalThis[t+e];i.args??=new Map,i.callbacks??=new Map;let n=(i.lastSeq??0)+1;return i.lastSeq=n,i.args.set(n,a),i(JSON.stringify({type:r,name:e,seq:n,args:a,isTrivial:!a.some(o=>o instanceof Node)})),new Promise((o,s)=>{i.callbacks.set(n,{resolve(c){i.args.delete(n),o(c)},reject(c){i.args.delete(n),s(c)}})})}})}function gc(r,e){return sr(Ss,r,e,Ht)}function vs(r){return r==="warning"?"warn":r}var fc,Ht,za=I(()=>{An();bs();Le();Me();l(xn,"createConsoleMessage");l(ks,"createEvaluationError");fc=l(r=>{let e="",t,a=r.exception?.description?.split(`
    at `)??[],i=Math.min(r.stackTrace?.callFrames.length??0,a.length-1);return a.splice(-i,i),r.exception?.className&&(e=r.exception.className),t=a.join(`
`),e&&t.startsWith(`${e}: `)&&(t=t.slice(e.length+2)),{message:t,name:e}},"getErrorDetails");l(Ln,"createRemoteException");l(mc,"createClientError");l(zd,"valueFromJSHandle");l(Bd,"valueFromRemoteObjectReference");l(Ft,"valueFromPrimitiveRemoteObject");l(Ss,"addPageBinding");Ht="puppeteer_";l(gc,"pageBindingInitString");l(vs,"convertConsoleMessageLevel")});var wc,yc,pa,Cs=I(()=>{Mr();oe();ye();et();za();wc=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},yc=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),pa=class{static{l(this,"Binding")}#e;#t;#a;#r;#i;#s;constructor(e,t,a,i,n={}){this.#e=e,this.#t=t,this.#a=a,this.#r=i,this.#i=n.ownsArguments??!1,this.#s=n.ownsResult??!1}get name(){return this.#e}get initSource(){return this.#a}async run(e,t,a,i){let n={stack:[],error:void 0,hasError:!1};try{let o=wc(n,new ue,!1),s=Ht+this.#e;try{if(!i){let h={stack:[],error:void 0,hasError:!1};try{let p=await wc(h,await e.evaluateHandle((f,u)=>globalThis[f].args.get(u),s,t),!1).getProperties();for(let[f,u]of p)f in a&&u.remoteObject().subtype==="node"&&(a[+f]=u,!this.#i)||o.use(u)}catch(d){h.error=d,h.hasError=!0}finally{yc(h)}}let c=await this.#t(...a);this.#s&&c instanceof Et&&o.use(c),await e.evaluate((h,d,p)=>{let f=globalThis[h].callbacks;f.get(d).resolve(p),f.delete(d)},s,t,c)}catch(c){ge(c)?await e.evaluate((h,d,p,f)=>{let u=new Error(p);u.stack=f;let m=globalThis[h].callbacks;m.get(d).reject(u),m.delete(d)},s,t,c.message,c.stack).catch(h=>{this.#r?.(B.error)?.(h)}):await e.evaluate((h,d,p)=>{let f=globalThis[h].callbacks;f.get(d).reject(p),f.delete(d)},s,t,c).catch(h=>{this.#r?.(B.error)?.(h)})}}catch(o){n.error=o,n.hasError=!0}finally{yc(n)}}}});var _n,bc=I(()=>{_n=class{static{l(this,"CdpBluetoothEmulation")}#e;constructor(e){this.#e=e}async emulateAdapter(e,t=!0){await this.#e.send("BluetoothEmulation.disable"),await this.#e.send("BluetoothEmulation.enable",{state:e,leSupported:t})}async disableEmulation(){await this.#e.send("BluetoothEmulation.disable")}async simulatePreconnectedPeripheral(e){await this.#e.send("BluetoothEmulation.simulatePreconnectedPeripheral",e)}}});var fa,Ri,zn=I(()=>{Xe();et();oe();Ie();fa=class{static{l(this,"CallbackRegistry")}#e=new Map;#t;#a;constructor(e,t){this.#t=e,this.#a=t}has(e){return this.#e.has(e)}create(e,t,a){let i=new Ri(this.#t(),e,t);this.#e.set(i.id,i);try{a(i.id)}catch(n){throw i.promise.catch(o=>{this.#a?.(B.error)?.(o)}).finally(()=>{this.#e.delete(i.id)}),i.reject(n),n}return i.promise.finally(()=>{this.#e.delete(i.id)})}reject(e,t,a){let i=this.#e.get(e);i&&this._reject(i,t,a)}rejectRaw(e,t){let a=this.#e.get(e);a&&a.reject(t)}_reject(e,t,a){let i,n;t instanceof mt?(i=t,i.cause=e.error,n=t.message):(i=e.error,n=t),e.reject(ji(i,`Protocol error (${e.label}): ${n}`,a))}resolve(e,t){let a=this.#e.get(e);a&&a.resolve(t)}clear(){for(let e of this.#e.values())this._reject(e,new Se("Target closed"));this.#e.clear()}getPendingProtocolErrors(){let e=[];for(let t of this.#e.values())e.push(new Error(`${t.label} timed out. Trace: ${t.error.stack}`));return e}},Ri=class{static{l(this,"Callback")}#e;#t=new mt;#a=Y.create();#r;#i;constructor(e,t,a){this.#e=e,this.#i=t,a&&(this.#r=setTimeout(()=>{this.#a.reject(ji(this.#t,`${t} timed out. Increase the 'protocolTimeout' setting in launch/connect calls for a higher timeout if needed.`))},a))}resolve(e){clearTimeout(this.#r),this.#a.resolve(e)}reject(e){clearTimeout(this.#r),this.#a.reject(e)}get id(){return this.#e}get promise(){return this.#a.valueOrThrow()}get error(){return this.#t}get label(){return this.#i}}});var ht,Bn=I(()=>{Ze();zn();Ie();Me();et();ht=class extends sa{static{l(this,"CdpCDPSession")}#e;#t;#a;#r;#i;#s;#o=!1;#c=!1;constructor(e,t,a,i,n,o){super(),this.#r=e,this.#t=t,this.#a=new fa(e._idGenerator,o),this.#e=a,this.#i=i,this.#o=n}setTarget(e){this.#s=e}target(){return R(this.#s,"Target must exist"),this.#s}connection(){return this.#r}get detached(){return this.#r._closed||this.#c}parentSession(){return this.#i?this.#r?.session(this.#i)??void 0:this}send(e,t,a){return this.detached?Promise.reject(new Se(`Protocol error (${e}): Session closed. Most likely the ${this.#t} has been closed.`)):this.#r._rawSend(this.#a,e,t,this.#e,a).catch(i=>{throw i instanceof Error&&i.message.includes("Session with given id not found")?(this.onClosed(),new Se(`Protocol error (${e}): Session with given id not found.`)):i})}onMessage(e){e.id?e.error?this.#o?this.#a.rejectRaw(e.id,e.error):this.#a.reject(e.id,Pr(e),e.error.message):this.#a.resolve(e.id,e.result):(R(!e.id),this.emit(e.method,e.params))}async detach(){if(this.detached)throw new Error(`Session already detached. Most likely the ${this.#t} has been closed.`);await this.#r.send("Target.detachFromTarget",{sessionId:this.#e}),this.#c=!0}onClosed(){this.#a.clear(),this.#c=!0,this.emit(ae.Disconnected,void 0)}id(){return this.#e}hasCallback(e){return this.#a.has(e)}getPendingProtocolErrors(){return this.#a.getPendingProtocolErrors()}}});function Tt(r){return r instanceof Se}var Tr,Ba=I(()=>{Ze();zn();oe();Ie();_e();et();hr();Bn();Tr=class extends U{static{l(this,"Connection")}#e;#t;#a;#r;#i=new Map;#s=!1;#o=new Map;#c=!1;#l;#u=!1;#n;#h;#m;#p;constructor(e,t,a=0,i=void 0,n=!1,o=Rt(),s){super(),this.#p=s,this.#u=n,this.#n=o,this.#l=new fa(o,s),this.#e=e,this.#h=s?.(B.cdpSend),this.#m=s?.(B.cdpReceive),this.#a=a,this.#r=i??18e4,this.#t=t,this.#t.onmessage=this.onMessage.bind(this),this.#t.onclose=this.#d.bind(this)}static fromSession(e){return e.connection()}get delay(){return this.#a}get timeout(){return this.#r}get rejectEmulateNetworkConditionsCalls(){return this.#c}set rejectEmulateNetworkConditionsCalls(e){this.#c=e}get _closed(){return this.#s}get _idGenerator(){return this.#n}get _sessions(){return this.#i}_session(e){return this.#i.get(e)||null}session(e){return this._session(e)}url(){return this.#e}send(e,t,a){return this._rawSend(this.#l,e,t,void 0,a)}_rawSend(e,t,a,i,n){return this.#s?Promise.reject(new ir("Connection closed.")):t==="Network.emulateNetworkConditions"&&this.rejectEmulateNetworkConditionsCalls?Promise.reject(new Error("Cannot reset network conditions: rule-based emulation is enabled.")):e.create(t,n?.timeout??this.#r,o=>{let s=JSON.stringify({method:t,params:a,id:o,sessionId:i});this.#h?.(s),this.#t.send(s)})}async closeBrowser(){await this.send("Browser.close")}async onMessage(e){this.#a&&await new Promise(a=>setTimeout(a,this.#a)),this.#m?.(e);let t=JSON.parse(e);if(t.method==="Target.attachedToTarget"){let a=t.params.sessionId,i=new ht(this,t.params.targetInfo.type,a,t.sessionId,this.#u,this.#p);this.#i.set(a,i),this.emit(ae.SessionAttached,i);let n=this.#i.get(t.sessionId);n&&n.emit(ae.SessionAttached,i)}else if(t.method==="Target.detachedFromTarget"){let a=this.#i.get(t.params.sessionId);if(a){a.onClosed(),this.#i.delete(t.params.sessionId),this.emit(ae.SessionDetached,a);let i=this.#i.get(t.sessionId);i&&i.emit(ae.SessionDetached,a)}}if(t.sessionId){let a=this.#i.get(t.sessionId);a&&a.onMessage(t)}else if(t.id){if(this.#l.has(t.id))t.error?this.#u?this.#l.rejectRaw(t.id,t.error):this.#l.reject(t.id,Pr(t),t.error.message):this.#l.resolve(t.id,t.result);else for(let a of this.#i.values())if(a.hasCallback(t.id)){a.onMessage(t);break}}else this.emit(t.method,t.params)}#d(){if(!this.#s){this.#s=!0,this.#t.onmessage=void 0,this.#t.onclose=void 0,this.#l.clear();for(let e of this.#i.values())e.onClosed();this.#i.clear(),this.emit(ae.Disconnected,void 0)}}dispose(){this.#d(),this.#t.close()}isAutoAttached(e){return!this.#o.has(e)}async _createSession(e,t=!0){let{targetId:a}=e;t||this.#o.set(a,(this.#o.get(a)??0)+1);let i;try{({sessionId:i}=await this.send("Target.attachToTarget",{targetId:a,flatten:!0}))}finally{if(!t){let o=(this.#o.get(a)??1)-1;o>0?this.#o.set(a,o):this.#o.delete(a)}}let n=this.#i.get(i);if(!n)throw new Error("CDPSession creation failed.");return n}async createSession(e){return await this._createSession(e,!1)}getPendingProtocolErrors(){let e=[];e.push(...this.#l.getPendingProtocolErrors());for(let t of this.#i.values())e.push(...t.getPendingProtocolErrors());return e}};l(Tt,"isTargetClosedError")});function kc(r){let e=[];for(let n of r)e.push({offset:n.startOffset,type:0,range:n}),e.push({offset:n.endOffset,type:1,range:n});e.sort((n,o)=>{if(n.offset!==o.offset)return n.offset-o.offset;if(n.type!==o.type)return o.type-n.type;let s=n.range.endOffset-n.range.startOffset,c=o.range.endOffset-o.range.startOffset;return n.type===0?c-s:s-c});let t=[],a=[],i=0;for(let n of e){if(t.length&&i<n.offset&&t[t.length-1]>0){let o=a[a.length-1];o&&o.end===i?o.end=n.offset:a.push({start:i,end:n.offset})}i=n.offset,n.type===0?t.push(n.range.count):t.pop()}return a.filter(n=>n.end-n.start>0)}var In,Ps,Ms,Sc=I(()=>{oe();_e();Le();Me();ye();In=class{static{l(this,"Coverage")}#e;#t;constructor(e){this.#e=new Ps(e),this.#t=new Ms(e)}updateClient(e){this.#e.updateClient(e),this.#t.updateClient(e)}async startJSCoverage(e={}){return await this.#e.start(e)}async stopJSCoverage(){return await this.#e.stop()}async startCSSCoverage(e={}){return await this.#t.start(e)}async stopCSSCoverage(){return await this.#t.stop()}},Ps=class{static{l(this,"JSCoverage")}#e;#t=!1;#a=new Map;#r=new Map;#i;#s=!1;#o=!1;#c=!1;#l;constructor(e,t){this.#l=t,this.#e=e}updateClient(e){this.#e=e}async start(e={}){R(!this.#t,"JSCoverage is already enabled");let{resetOnNavigation:t=!0,reportAnonymousScripts:a=!1,includeRawScriptCoverage:i=!1,useBlockCoverage:n=!0}=e;this.#s=t,this.#o=a,this.#c=i,this.#t=!0,this.#a.clear(),this.#r.clear(),this.#i=new ue;let o=this.#i.use(new U(this.#e));o.on("Debugger.scriptParsed",this.#n.bind(this)),o.on("Runtime.executionContextsCleared",this.#u.bind(this)),await Promise.all([this.#e.send("Profiler.enable"),this.#e.send("Profiler.startPreciseCoverage",{callCount:this.#c,detailed:n}),this.#e.send("Debugger.enable"),this.#e.send("Debugger.setSkipAllPauses",{skip:!0})])}#u(){this.#s&&(this.#a.clear(),this.#r.clear())}async#n(e){if(!it.isPuppeteerURL(e.url)&&!(!e.url&&!this.#o))try{let t=await this.#e.send("Debugger.getScriptSource",{scriptId:e.scriptId});this.#a.set(e.scriptId,e.url),this.#r.set(e.scriptId,t.scriptSource)}catch(t){this.#l?.(B.error)?.(t)}}async stop(){R(this.#t,"JSCoverage is not enabled"),this.#t=!1;let e=await Promise.all([this.#e.send("Profiler.takePreciseCoverage"),this.#e.send("Profiler.stopPreciseCoverage"),this.#e.send("Profiler.disable"),this.#e.send("Debugger.disable")]);this.#i?.dispose();let t=[],a=e[0];for(let i of a.result){let n=this.#a.get(i.scriptId);!n&&this.#o&&(n="debugger://VM"+i.scriptId);let o=this.#r.get(i.scriptId);if(o===void 0||n===void 0)continue;let s=[];for(let h of i.functions)s.push(...h.ranges);let c=kc(s);this.#c?t.push({url:n,ranges:c,text:o,rawScriptCoverage:i}):t.push({url:n,ranges:c,text:o})}return t}},Ms=class{static{l(this,"CSSCoverage")}#e;#t=!1;#a=new Map;#r=new Map;#i;#s=!1;#o;constructor(e,t){this.#o=t,this.#e=e}updateClient(e){this.#e=e}async start(e={}){R(!this.#t,"CSSCoverage is already enabled");let{resetOnNavigation:t=!0}=e;this.#s=t,this.#t=!0,this.#a.clear(),this.#r.clear(),this.#i=new ue;let a=this.#i.use(new U(this.#e));a.on("CSS.styleSheetAdded",this.#l.bind(this)),a.on("Runtime.executionContextsCleared",this.#c.bind(this)),await Promise.all([this.#e.send("DOM.enable"),this.#e.send("CSS.enable"),this.#e.send("CSS.startRuleUsageTracking")])}#c(){this.#s&&(this.#a.clear(),this.#r.clear())}async#l(e){let t=e.header;if(t.sourceURL)try{let a=await this.#e.send("CSS.getStyleSheetText",{styleSheetId:t.styleSheetId});this.#a.set(t.styleSheetId,t.sourceURL),this.#r.set(t.styleSheetId,a.text)}catch(a){this.#o?.(B.error)?.(a)}}async stop(){R(this.#t,"CSSCoverage is not enabled"),this.#t=!1;let e=await this.#e.send("CSS.stopRuleUsageTracking");await Promise.all([this.#e.send("CSS.disable"),this.#e.send("DOM.disable")]),this.#i?.dispose();let t=new Map;for(let i of e.ruleUsage){let n=t.get(i.styleSheetId);n||(n=[],t.set(i.styleSheetId,n)),n.push({startOffset:i.startOffset,endOffset:i.endOffset,count:i.used?1:0})}let a=[];for(let i of this.#a.keys()){let n=this.#a.get(i);R(typeof n<"u",`Stylesheet URL is undefined (styleSheetId=${i})`);let o=this.#r.get(i);R(typeof o<"u",`Stylesheet text is undefined (styleSheetId=${i})`);let s=kc(t.get(i)||[]);a.push({url:n,ranges:s,text:o})}return a}};l(kc,"convertToDisjointRanges")});var Ar,Es=I(()=>{Me();Ar=class{static{l(this,"Dialog")}#e;#t;#a;#r=!1;get handled(){return this.#r}set handled(e){this.#r=e}constructor(e,t,a=""){this.#e=e,this.#t=t,this.#a=a}type(){return this.#e}message(){return this.#t}defaultValue(){return this.#a}async accept(e){R(!this.handled,"Cannot accept dialog which is already handled!"),this.handled=!0,await this.handle({accept:!0,text:e})}async dismiss(){R(!this.handled,"Cannot dismiss dialog which is already handled!"),this.handled=!0,await this.handle({accept:!1})}}});var jn,vc=I(()=>{Es();jn=class extends Ar{static{l(this,"CdpDialog")}#e;constructor(e,t,a,i=""){super(t,a,i),this.#e=e,e.once("Page.javascriptDialogClosed",this.#t)}async handle(e){await this.#e.send("Page.handleJavaScriptDialog",{accept:e.accept,promptText:e.text}),this.#e.off("Page.javascriptDialogClosed",this.#t)}#t=l(()=>{this.handled=!0},"#onDialogClosed")}});var Id,At,xt,gt,Cc,Mc=I(()=>{Ze();oe();Me();da();et();Id=function(r,e,t){for(var a=arguments.length>2,i=0;i<e.length;i++)t=a?e[i].call(r,t):e[i].call(r);return a?t:void 0},At=function(r,e,t,a,i,n){function o(b){if(b!==void 0&&typeof b!="function")throw new TypeError("Function expected");return b}l(o,"accept");for(var s=a.kind,c=s==="getter"?"get":s==="setter"?"set":"value",h=!e&&r?a.static?r:r.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,a.name):{}),p,f=!1,u=t.length-1;u>=0;u--){var m={};for(var g in a)m[g]=g==="access"?{}:a[g];for(var g in a.access)m.access[g]=a.access[g];m.addInitializer=function(b){if(f)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(b||null))};var w=(0,t[u])(s==="accessor"?{get:d.get,set:d.set}:d[c],m);if(s==="accessor"){if(w===void 0)continue;if(w===null||typeof w!="object")throw new TypeError("Object expected");(p=o(w.get))&&(d.get=p),(p=o(w.set))&&(d.set=p),(p=o(w.init))&&i.unshift(p)}else(p=o(w))&&(s==="field"?i.unshift(p):d[c]=p)}h&&Object.defineProperty(h,a.name,d),f=!0},xt=function(r,e,t){return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(r,"name",{configurable:!0,value:t?"".concat(t," ",e):e})},gt=class{static{l(this,"EmulatedState")}#e;#t;#a;constructor(e,t,a){this.#e=e,this.#t=t,this.#a=a,this.#t.registerState(this)}async setState(e){this.#e=e,await this.sync()}get state(){return this.#e}async sync(){await Promise.all(this.#t.clients().map(e=>this.#a(e,this.#e)))}},Cc=(()=>{let r=[],e,t,a,i,n,o,s,c,h,d,p,f,u,m,g,w,b,y,P,E,x,_;return class Pc{static{l(this,"EmulationManager")}static{let k=typeof Symbol=="function"&&Symbol.metadata?Object.create(null):void 0;e=[kt],a=[kt],n=[kt],s=[kt],h=[kt],p=[kt],u=[kt],g=[kt],b=[kt],P=[kt],x=[kt],At(this,t={value:xt(async function(C,L){if(!L.viewport){await Promise.all([C.send("Emulation.clearDeviceMetricsOverride"),C.send("Emulation.setTouchEmulationEnabled",{enabled:!1})]).catch(D=>this.#w?.(B.error)?.(D));return}let{viewport:F}=L,re=F.isMobile||!1,de=F.width,X=F.height,Q=F.deviceScaleFactor??1,ze=F.isLandscape?{angle:90,type:"landscapePrimary"}:{angle:0,type:"portraitPrimary"},j=F.hasTouch||!1;await Promise.all([C.send("Emulation.setDeviceMetricsOverride",{mobile:re,width:de,height:X,deviceScaleFactor:Q,screenOrientation:ze}).catch(D=>{if(D.message.includes("Target does not support metrics override")){this.#w?.(B.error)?.(D);return}throw D}),C.send("Emulation.setTouchEmulationEnabled",{enabled:j})])},"#applyViewport")},e,{kind:"method",name:"#applyViewport",static:!1,private:!0,access:{has:l(C=>#g in C,"has"),get:l(C=>C.#g,"get")},metadata:k},null,r),At(this,i={value:xt(async function(C,L){L.active&&(L.overrides?await C.send("Emulation.setIdleOverride",{isUserActive:L.overrides.isUserActive,isScreenUnlocked:L.overrides.isScreenUnlocked}):await C.send("Emulation.clearIdleOverride"))},"#emulateIdleState")},a,{kind:"method",name:"#emulateIdleState",static:!1,private:!0,access:{has:l(C=>#y in C,"has"),get:l(C=>C.#y,"get")},metadata:k},null,r),At(this,o={value:xt(async function(C,L){if(L.active)try{await C.send("Emulation.setTimezoneOverride",{timezoneId:L.timezoneId||""})}catch(F){throw ge(F)&&F.message.includes("Invalid timezone")?new Error(`Invalid timezone ID: ${L.timezoneId}`):F}},"#emulateTimezone")},n,{kind:"method",name:"#emulateTimezone",static:!1,private:!0,access:{has:l(C=>#b in C,"has"),get:l(C=>C.#b,"get")},metadata:k},null,r),At(this,c={value:xt(async function(C,L){L.active&&await C.send("Emulation.setLocaleOverride",{locale:L.locale})},"#emulateLocale")},s,{kind:"method",name:"#emulateLocale",static:!1,private:!0,access:{has:l(C=>#P in C,"has"),get:l(C=>C.#P,"get")},metadata:k},null,r),At(this,d={value:xt(async function(C,L){L.active&&await C.send("Emulation.setEmulatedVisionDeficiency",{type:L.visionDeficiency||"none"})},"#emulateVisionDeficiency")},h,{kind:"method",name:"#emulateVisionDeficiency",static:!1,private:!0,access:{has:l(C=>#S in C,"has"),get:l(C=>C.#S,"get")},metadata:k},null,r),At(this,f={value:xt(async function(C,L){L.active&&await C.send("Emulation.setCPUThrottlingRate",{rate:L.factor??1})},"#emulateCpuThrottling")},p,{kind:"method",name:"#emulateCpuThrottling",static:!1,private:!0,access:{has:l(C=>#v in C,"has"),get:l(C=>C.#v,"get")},metadata:k},null,r),At(this,m={value:xt(async function(C,L){L.active&&await C.send("Emulation.setEmulatedMedia",{media:L.type||"",features:L.mediaFeatures})},"#emulateMedia")},u,{kind:"method",name:"#emulateMedia",static:!1,private:!0,access:{has:l(C=>#C in C,"has"),get:l(C=>C.#C,"get")},metadata:k},null,r),At(this,w={value:xt(async function(C,L){if(L.active){if(!L.geoLocation){await C.send("Emulation.clearGeolocationOverride");return}await C.send("Emulation.setGeolocationOverride",{longitude:L.geoLocation.longitude,latitude:L.geoLocation.latitude,accuracy:L.geoLocation.accuracy})}},"#setGeolocation")},g,{kind:"method",name:"#setGeolocation",static:!1,private:!0,access:{has:l(C=>#E in C,"has"),get:l(C=>C.#E,"get")},metadata:k},null,r),At(this,y={value:xt(async function(C,L){L.active&&await C.send("Emulation.setDefaultBackgroundColorOverride",{color:L.color})},"#setDefaultBackgroundColor")},b,{kind:"method",name:"#setDefaultBackgroundColor",static:!1,private:!0,access:{has:l(C=>#T in C,"has"),get:l(C=>C.#T,"get")},metadata:k},null,r),At(this,E={value:xt(async function(C,L){L.active&&await C.send("Emulation.setScriptExecutionDisabled",{value:!L.javaScriptEnabled})},"#setJavaScriptEnabled")},P,{kind:"method",name:"#setJavaScriptEnabled",static:!1,private:!0,access:{has:l(C=>#L in C,"has"),get:l(C=>C.#L,"get")},metadata:k},null,r),At(this,_={value:xt(async function(C,L){L.active&&await C.send("Emulation.setFocusEmulationEnabled",{enabled:L.enabled})},"#emulateFocus")},x,{kind:"method",name:"#emulateFocus",static:!1,private:!0,access:{has:l(C=>#k in C,"has"),get:l(C=>C.#k,"get")},metadata:k},null,r),k&&Object.defineProperty(this,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:k})}#e=Id(this,r);#t=!1;#a=!1;#r=[];#i=new gt({active:!1},this,this.#g);#s=new gt({active:!1},this,this.#y);#o=new gt({active:!1},this,this.#b);#c=new gt({active:!1},this,this.#P);#l=new gt({active:!1},this,this.#S);#u=new gt({active:!1},this,this.#v);#n=new gt({active:!1},this,this.#C);#h=new gt({active:!1},this,this.#E);#m=new gt({active:!1},this,this.#T);#p=new gt({javaScriptEnabled:!0,active:!1},this,this.#L);#d=new gt({enabled:!0,active:!1},this,this.#k);#f=new Set;#w;constructor(k,C){this.#w=C,this.#e=k}updateClient(k){this.#e=k,this.#f.delete(k)}registerState(k){this.#r.push(k)}clients(){return[this.#e,...Array.from(this.#f)]}async registerSpeculativeSession(k){this.#f.add(k),k.once(ae.Disconnected,()=>{this.#f.delete(k)}),Promise.all(this.#r.map(C=>C.sync().catch(L=>this.#w?.(B.error)?.(L))))}get javascriptEnabled(){return this.#p.state.javaScriptEnabled}async emulateViewport(k){let C=this.#i.state;if(!k&&!C.active)return!1;await this.#i.setState(k?{viewport:k,active:!0}:{active:!1});let L=k?.isMobile||!1,F=k?.hasTouch||!1,re=this.#t!==L||this.#a!==F;return this.#t=L,this.#a=F,re}get#g(){return t.value}async emulateIdleState(k){await this.#s.setState({active:!0,overrides:k})}get#y(){return i.value}get#b(){return o.value}async emulateTimezone(k){await this.#o.setState({timezoneId:k,active:!0})}get#P(){return c.value}async emulateLocale(k){await this.#c.setState({locale:k,active:!0})}get#S(){return d.value}async emulateVisionDeficiency(k){R(!k||new Set(["none","achromatopsia","blurredVision","deuteranopia","protanopia","reducedContrast","tritanopia"]).has(k),`Unsupported vision deficiency: ${k}`),await this.#l.setState({active:!0,visionDeficiency:k})}get#v(){return f.value}async emulateCPUThrottling(k){R(k===null||k>=1,"Throttling rate should be greater or equal to 1"),await this.#u.setState({active:!0,factor:k??void 0})}get#C(){return m.value}static#x=new Set(["prefers-color-scheme","prefers-reduced-motion","prefers-contrast","prefers-reduced-transparency","color-gamut","forced-colors"]);async emulateMediaFeatures(k){if(Array.isArray(k))for(let C of k){let L=C.name;R(Pc.#x.has(L),"Unsupported media feature: "+L)}await this.#n.setState({...this.#n.state,active:!0,mediaFeatures:k})}async emulateMediaType(k){R(k==="screen"||k==="print"||(k??void 0)===void 0,"Unsupported media type: "+k),await this.#n.setState({...this.#n.state,type:k,active:!0})}get#E(){return w.value}async setGeolocation(k){if(k===null){await this.#h.setState({active:!0});return}let{longitude:C,latitude:L,accuracy:F=0}=k;if(C<-180||C>180)throw new Error(`Invalid longitude "${C}": precondition -180 <= LONGITUDE <= 180 failed.`);if(L<-90||L>90)throw new Error(`Invalid latitude "${L}": precondition -90 <= LATITUDE <= 90 failed.`);if(F<0)throw new Error(`Invalid accuracy "${F}": precondition 0 <= ACCURACY failed.`);await this.#h.setState({active:!0,geoLocation:{longitude:C,latitude:L,accuracy:F}})}get#T(){return y.value}async resetDefaultBackgroundColor(){await this.#m.setState({active:!0,color:void 0})}async setTransparentBackgroundColor(){await this.#m.setState({active:!0,color:{r:0,g:0,b:0,a:0}})}get#L(){return E.value}async setJavaScriptEnabled(k){await this.#p.setState({active:!0,javaScriptEnabled:k})}get#k(){return _.value}async emulateFocus(k){await this.#d.setState({active:!0,enabled:k})}}})()});var wt,xr=I(()=>{wt=class{static{l(this,"AsyncIterableUtil")}static async*map(e,t){for await(let a of e)yield await t(a)}static async*flatMap(e,t){for await(let a of e)yield*t(a)}static async collect(e){let t=[];for await(let a of e)t.push(a);return t}static async first(e){for await(let t of e)return t}}});var Lr,Ts=I(()=>{Lr=Symbol("_isElementHandle")});function St(r){let e=r.toString(),t=e.match(/^(async )*function(\(|\s)/)||e.match(/^(async )*function\s*\*\s*/),a=e.startsWith("(")||e.match(/^async\s*\(/)||e.match(/^(async)*\s*(?:[$_\p{ID_Start}])(?:[$\u200C\u200D\p{ID_Continue}])*\s*=>/u);if(!t&&!a){let i="function ";e.startsWith("async ")&&(i=`async ${i}`,e=e.substring(6)),e=`${i}${e}`}return globalThis.navigator?.userAgent==="Cloudflare-Workers"?`((__name => (${e}))(t => t))`:e}var Ec,jd,Ia,Ki=I(()=>{Ec=new Map,jd=l(r=>{let e=Ec.get(r);return e||(e=new Function(`return ${r}`)(),Ec.set(r,e),e)},"createFunction");l(St,"stringifyFunction");Ia=l((r,e)=>{let t=St(r);for(let[a,i]of Object.entries(e))t=t.replace(new RegExp(`PLACEHOLDER\\(\\s*(?:'${a}'|"${a}")\\s*\\)`,"g"),`(${i})`);return jd(t)},"interpolateFunction")});async function*Rd(r,e){let t={stack:[],error:void 0,hasError:!1};try{let i=await Dn(t,await r.evaluateHandle(async(s,c)=>{let h=[];for(;h.length<c;){let d=await s.next();if(d.done)break;h.push(d.value)}return h},e),!1).getProperties(),n=i.values();return Dn(t,new ue,!1).defer(()=>{for(let s of n){let c={stack:[],error:void 0,hasError:!1};try{Dn(c,s,!1)[J]()}catch(h){c.error=h,c.hasError=!0}finally{As(c)}}}),yield*n,i.size===0}catch(a){t.error=a,t.hasError=!0}finally{As(t)}}async function*Kd(r){let e=Dd;for(;!(yield*Rd(r,e));)e<<=1}async function*_r(r){let e={stack:[],error:void 0,hasError:!1};try{let t=Dn(e,await r.evaluateHandle(a=>(async function*(){yield*a})()),!1);yield*Kd(t)}catch(t){e.error=t,e.hasError=!0}finally{As(e)}}var Dn,As,Dd,Rn=I(()=>{ye();Dn=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},As=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),Dd=20;l(Rd,"fastTransposeIteratorHandle");l(Kd,"transposeIteratorHandle");l(_r,"transposeIterableHandle")});var Qe,zr=I(()=>{Qe=class r{static{l(this,"LazyArg")}static create=l(e=>new r(e),"create");#e;constructor(e){this.#e=e}async get(e){return await this.#e(e)}}});var Kn,On,Je,Xt=I(()=>{Ts();et();Ki();Ie();Rn();zr();Kn=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},On=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),Je=class{static{l(this,"QueryHandler")}static querySelectorAll;static querySelector;static get _querySelector(){if(this.querySelector)return this.querySelector;if(!this.querySelectorAll)throw new Error("Cannot create default `querySelector`.");return this.querySelector=Ia(async(e,t,a)=>{let n=PLACEHOLDER("querySelectorAll")(e,t,a);for await(let o of n)return o;return null},{querySelectorAll:St(this.querySelectorAll)})}static get _querySelectorAll(){if(this.querySelectorAll)return this.querySelectorAll;if(!this.querySelector)throw new Error("Cannot create default `querySelectorAll`.");return this.querySelectorAll=Ia(async function*(e,t,a){let n=await PLACEHOLDER("querySelector")(e,t,a);n&&(yield n)},{querySelector:St(this.querySelector)})}static async*queryAll(e,t){let a={stack:[],error:void 0,hasError:!1};try{let i=Kn(a,await e.evaluateHandle(this._querySelectorAll,t,Qe.create(n=>n.puppeteerUtil)),!1);yield*_r(i)}catch(i){a.error=i,a.hasError=!0}finally{On(a)}}static async queryOne(e,t){let a={stack:[],error:void 0,hasError:!1};try{let i=Kn(a,await e.evaluateHandle(this._querySelector,t,Qe.create(n=>n.puppeteerUtil)),!1);return Lr in i?i.move():null}catch(i){a.error=i,a.hasError=!0}finally{On(a)}}static async waitFor(e,t,a){let i={stack:[],error:void 0,hasError:!1};try{let n,o=Kn(i,await(async()=>{if(!(Lr in e)){n=e;return}return n=e.frame,await n.isolatedRealm().adoptHandle(e)})(),!1),{visible:s=!1,hidden:c=!1,timeout:h,signal:d}=a,p=s||c?"raf":a.polling;try{let f={stack:[],error:void 0,hasError:!1};try{d?.throwIfAborted();let u=Kn(f,await n.isolatedRealm().waitForFunction(async(m,g,w,b,y)=>{let E=await m.createFunction(g)(b??document,w,m);return m.checkVisibility(E,y)},{polling:p,root:o,timeout:h,signal:d},Qe.create(m=>m.puppeteerUtil),St(this._querySelector),t,o,s?!0:c?!1:void 0),!1);if(d?.aborted)throw d.reason;return Lr in u?await n.mainRealm().transferHandle(u):null}catch(u){f.error=u,f.hasError=!0}finally{On(f)}}catch(f){if(d?.aborted&&Object.is(f,d.reason)||!ge(f))throw f;let u=new(f instanceof ft?ft:Error)(`Waiting for selector \`${t}\` failed`);throw u.cause=f,u}}catch(n){i.error=n,i.hasError=!0}finally{On(i)}}}});var Od,Nd,Fd,Zt,Nn=I(()=>{Me();xr();Xt();Od=l(r=>["name","role"].includes(r),"isKnownAttribute"),Nd=/\[\s*(?<attribute>\w+)\s*=\s*(?<quote>"|')(?<value>\\.|.*?(?=\k<quote>))\k<quote>\s*\]/g,Fd=l(r=>{if(r.length>1e4)throw new Error(`Selector ${r} is too long`);let e={},t=r.replace(Nd,(a,i,n,o)=>(R(Od(i),`Unknown aria attribute "${i}" in selector`),e[i]=o,""));return t&&!e.name&&(e.name=t),e},"parseARIASelector"),Zt=class extends Je{static{l(this,"ARIAQueryHandler")}static querySelector=l(async(e,t,{ariaQuerySelector:a})=>await a(e,t),"querySelector");static async*queryAll(e,t){let{name:a,role:i}=Fd(t);yield*e.queryAXTree(a,i)}static queryOne=l(async(e,t)=>await wt.first(this.queryAll(e,t))??null,"queryOne")}});var Oi,Tc=I(()=>{Xt();Oi=class extends Je{static{l(this,"CSSQueryHandler")}static querySelector=l((e,t,{cssQuerySelector:a})=>a(e,t),"querySelector");static querySelectorAll=l((e,t,{cssQuerySelectorAll:a})=>a(e,t),"querySelectorAll")}});var Ac,xc=I(()=>{Ac='"use strict";var g=Object.defineProperty;var X=Object.getOwnPropertyDescriptor;var Y=Object.getOwnPropertyNames;var G=Object.prototype.hasOwnProperty;var l=(t,e)=>{for(var r in e)g(t,r,{get:e[r],enumerable:!0})},J=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Y(e))!G.call(t,n)&&n!==r&&g(t,n,{get:()=>e[n],enumerable:!(o=X(e,n))||o.enumerable});return t};var z=t=>J(g({},"__esModule",{value:!0}),t);var Se={};l(Se,{default:()=>Te});module.exports=z(Se);var b=class extends Error{constructor(e,r){super(e,r),this.name=this.constructor.name}get[Symbol.toStringTag](){return this.constructor.name}},h=class extends b{};var c=class t{static create(e){return new t(e)}static async race(e){let r=new Set;try{let o=e.map(n=>n instanceof t?(n.#s&&r.add(n),n.valueOrThrow()):n);return await Promise.race(o)}finally{for(let o of r)o.reject(new Error("Timeout cleared"))}}#e=!1;#r=!1;#t;#o;#n=new Promise(e=>{this.#o=e});#s;#l;constructor(e){e&&e.timeout>0&&(this.#l=new h(e.message),this.#s=setTimeout(()=>{this.reject(this.#l)},e.timeout))}#a(e){clearTimeout(this.#s),this.#t=e,this.#o()}resolve(e){this.#r||this.#e||(this.#e=!0,this.#a(e))}reject(e){this.#r||this.#e||(this.#r=!0,this.#a(e))}resolved(){return this.#e}finished(){return this.#e||this.#r}value(){return this.#t}#i;valueOrThrow(){return this.#i||(this.#i=(async()=>{if(await this.#n,this.#r)throw this.#t;return this.#t})()),this.#i}};var W=new Map,F=t=>{let e=W.get(t);return e||(e=new Function(`return ${t}`)(),W.set(t,e),e)};var E={};l(E,{ariaQuerySelector:()=>K,ariaQuerySelectorAll:()=>x});var K=(t,e)=>globalThis.__ariaQuerySelector(t,e),x=async function*(t,e){yield*await globalThis.__ariaQuerySelectorAll(t,e)};var v={};l(v,{cssQuerySelector:()=>Z,cssQuerySelectorAll:()=>ee});var Z=(t,e)=>t.querySelector(e),ee=function(t,e){return t.querySelectorAll(e)};var P={};l(P,{CustomQuerySelectorRegistry:()=>p,customQuerySelectors:()=>A});var p=class{#e=new Map;register(e,r){if(!r.queryOne&&r.queryAll){let o=r.queryAll;r.queryOne=(n,i)=>{for(let s of o(n,i))return s;return null}}else if(r.queryOne&&!r.queryAll){let o=r.queryOne;r.queryAll=(n,i)=>{let s=o(n,i);return s?[s]:[]}}else if(!r.queryOne||!r.queryAll)throw new Error("At least one query method must be defined.");this.#e.set(e,{querySelector:r.queryOne,querySelectorAll:r.queryAll})}unregister(e){this.#e.delete(e)}get(e){return this.#e.get(e)}clear(){this.#e.clear()}},A=new p;var R={};l(R,{pierceQuerySelector:()=>te,pierceQuerySelectorAll:()=>re});var te=(t,e)=>{let r=null,o=n=>{let i=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT);do{let s=i.currentNode;s.shadowRoot&&o(s.shadowRoot),!(s instanceof ShadowRoot)&&s!==n&&!r&&s.matches(e)&&(r=s)}while(!r&&i.nextNode())};return t instanceof Document&&(t=t.documentElement),o(t),r},re=(t,e)=>{let r=[],o=n=>{let i=document.createTreeWalker(n,NodeFilter.SHOW_ELEMENT);do{let s=i.currentNode;s.shadowRoot&&o(s.shadowRoot),!(s instanceof ShadowRoot)&&s!==n&&s.matches(e)&&r.push(s)}while(i.nextNode())};return t instanceof Document&&(t=t.documentElement),o(t),r};var y=(t,e)=>{if(!t)throw new Error(e)};var oe={childList:!0,subtree:!0,attributes:!0};function ne(t){return t.nodeType===Node.ELEMENT_NODE||t.nodeType===Node.DOCUMENT_FRAGMENT_NODE}function se(t){return t.parentNode??t.host??null}function ie(t,e){let r=t,o;for(;o=se(r);){if(e.has(o))return!0;r=o}return!1}var w=class{#e;#r;#t;#o=new WeakSet;#n;#s=!1;constructor(e,r){this.#e=e,this.#r=r}async start(){if(this.#s)return;let e=this.#n=c.create(),r=await this.#e();if(!this.#s){if(r){e.resolve(r);return}this.#o=new WeakSet,this.#t=new MutationObserver(async o=>{this.#a(o);let n=await this.#e();n&&(e.resolve(n),await this.stop())}),this.#l(this.#r)}}#l(e){!this.#t||this.#o.has(e)||(this.#o.add(e),this.#t.observe(e,oe),this.#i(e))}#a(e){let r=new Set;for(let o of e)for(let n of o.addedNodes)ne(n)&&r.add(n);for(let o of r)ie(o,r)||this.#i(o)}#i(e){let r=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT);do{let{shadowRoot:o}=r.currentNode;o&&this.#l(o)}while(r.nextNode())}async stop(){this.#s=!0,this.#n&&(this.#n.finished()||this.#n.reject(new Error("Polling stopped")),this.#t&&(this.#t.disconnect(),this.#t=void 0))}result(){return y(this.#n,"Polling never started."),this.#n.valueOrThrow()}},N=class{#e;#r;#t=!1;constructor(e){this.#e=e}async start(){if(this.#t)return;let e=this.#r=c.create(),r=await this.#e();if(this.#t)return;if(r){e.resolve(r);return}let o=async()=>{if(e.finished())return;let n=await this.#e();if(!n){window.requestAnimationFrame(o);return}e.resolve(n),await this.stop()};window.requestAnimationFrame(o)}async stop(){this.#t=!0,this.#r&&(this.#r.finished()||this.#r.reject(new Error("Polling stopped")))}result(){return y(this.#r,"Polling never started."),this.#r.valueOrThrow()}},T=class{#e;#r;#t;#o;#n=!1;constructor(e,r){this.#e=e,this.#r=r}async start(){if(this.#n)return;let e=this.#o=c.create(),r=await this.#e();if(!this.#n){if(r){e.resolve(r);return}this.#t=setInterval(async()=>{let o=await this.#e();o&&(e.resolve(o),await this.stop())},this.#r)}}async stop(){this.#n=!0,this.#o&&(this.#o.finished()||this.#o.reject(new Error("Polling stopped")),this.#t&&(clearInterval(this.#t),this.#t=void 0))}result(){return y(this.#o,"Polling never started."),this.#o.valueOrThrow()}};var L={};l(L,{PCombinator:()=>V,pQuerySelector:()=>we,pQuerySelectorAll:()=>B});var a=class{static async*map(e,r){for await(let o of e)yield await r(o)}static async*flatMap(e,r){for await(let o of e)yield*r(o)}static async collect(e){let r=[];for await(let o of e)r.push(o);return r}static async first(e){for await(let r of e)return r}};var C={};l(C,{textQuerySelectorAll:()=>f});var le=new Set(["checkbox","image","radio"]),ae=t=>t instanceof HTMLSelectElement||t instanceof HTMLTextAreaElement||t instanceof HTMLInputElement&&!le.has(t.type),ce=new Set(["SCRIPT","STYLE"]),d=t=>!ce.has(t.nodeName)&&!document.head?.contains(t),O=new WeakMap,H=t=>{for(;t;)O.delete(t),t instanceof ShadowRoot?t=t.host:t=t.parentNode},j=new WeakSet,I,ue=()=>{let t=globalThis.MutationObserver;if(!t)throw new Error("MutationObserver is not available in this environment.");return I||(I=new t(e=>{for(let r of e)H(r.target)})),I},u=t=>{let e=O.get(t);if(e||(e={full:"",immediate:[]},!d(t)))return e;let r="";if(ae(t))e.full=t.value,e.immediate.push(t.value),t.addEventListener("input",o=>{H(o.target)},{once:!0,capture:!0});else{for(let o=t.firstChild;o;o=o.nextSibling){if(o.nodeType===Node.TEXT_NODE){e.full+=o.nodeValue??"",r+=o.nodeValue??"";continue}r&&e.immediate.push(r),r="",o.nodeType===Node.ELEMENT_NODE&&(e.full+=u(o).full)}r&&e.immediate.push(r),t instanceof Element&&t.shadowRoot&&(e.full+=u(t.shadowRoot).full),j.has(t)||(ue().observe(t,{childList:!0,characterData:!0,subtree:!0}),j.add(t))}return O.set(t,e),e};var f=function*(t,e){let r=!1;for(let o of t.childNodes)if(o instanceof Element&&d(o))for(let n of f(o,e))yield n,r=!0;if(t instanceof Element&&t.shadowRoot)for(let o of f(t.shadowRoot,e))yield o,r=!0;r||t instanceof Element&&d(t)&&u(t).full.includes(e)&&(yield t)};var k={};l(k,{checkVisibility:()=>fe,pierce:()=>S,pierceAll:()=>M});var de=["hidden","collapse"],fe=(t,e)=>{if(!t)return e===!1;if(e===void 0)return t;let r=t.nodeType===Node.TEXT_NODE?t.parentElement??t.parentNode?.host:t;if(!r)return e===!1;let o=window.getComputedStyle(r),n=o&&!de.includes(o.visibility)&&!me(r);return e===n?t:!1};function me(t){let e=t.getBoundingClientRect();return e.width===0||e.height===0}var he=t=>"shadowRoot"in t&&t.shadowRoot instanceof ShadowRoot;function*S(t){he(t)?yield t.shadowRoot:yield t}function*M(t){t=S(t).next().value,yield t;let e=[document.createTreeWalker(t,NodeFilter.SHOW_ELEMENT)];for(let r of e){let o;for(;o=r.nextNode();)o.shadowRoot&&(yield o.shadowRoot,e.push(document.createTreeWalker(o.shadowRoot,NodeFilter.SHOW_ELEMENT)))}}var _={};l(_,{xpathQuerySelectorAll:()=>D});var D=function*(t,e,r=-1){let n=(t.ownerDocument||document).evaluate(e,t,null,XPathResult.ORDERED_NODE_ITERATOR_TYPE),i=[],s;for(;(s=n.iterateNext())&&(i.push(s),!(r&&i.length===r)););for(let m=0;m<i.length;m++)s=i[m],yield s,i[m]=null};var pe=/[-\\w\\P{ASCII}*]/u,V=(r=>(r.Descendent=">>>",r.Child=">>>>",r))(V||{}),U=t=>"querySelectorAll"in t,q=class{#e;#r=[];#t=void 0;elements;constructor(e,r){this.elements=[e],this.#e=r,this.#o()}async run(){for(typeof this.#t=="string"&&this.#t.trimStart()===":scope"&&this.#o();this.#t!==void 0;this.#o()){let e=this.#t;typeof e=="string"?e[0]&&pe.test(e[0])?this.elements=a.flatMap(this.elements,async function*(r){U(r)&&(yield*r.querySelectorAll(e))}):this.elements=a.flatMap(this.elements,async function*(r){if(!r.parentElement){if(!U(r))return;yield*r.querySelectorAll(e);return}let o=0;for(let n of r.parentElement.children)if(++o,n===r)break;yield*r.parentElement.querySelectorAll(`:scope>:nth-child(${o})${e}`)}):this.elements=a.flatMap(this.elements,async function*(r){switch(e.name){case"text":yield*f(r,e.value);break;case"xpath":yield*D(r,e.value);break;case"aria":yield*x(r,e.value);break;default:let o=A.get(e.name);if(!o)throw new Error(`Unknown selector type: ${e.name}`);yield*o.querySelectorAll(r,e.value)}})}}#o(){if(this.#r.length!==0){this.#t=this.#r.shift();return}if(this.#e.length===0){this.#t=void 0;return}let e=this.#e.shift();switch(e){case">>>>":{this.elements=a.flatMap(this.elements,S),this.#o();break}case">>>":{this.elements=a.flatMap(this.elements,M),this.#o();break}default:this.#r=e,this.#o();break}}},Q=class{#e=new WeakMap;calculate(e,r=[]){if(e===null)return r;e instanceof ShadowRoot&&(e=e.host);let o=this.#e.get(e);if(o)return[...o,...r];let n=0;for(let s=e.previousSibling;s;s=s.previousSibling)++n;let i=this.calculate(e.parentNode,[n]);return this.#e.set(e,i),[...i,...r]}},$=(t,e)=>{if(t.length+e.length===0)return 0;let[r=-1,...o]=t,[n=-1,...i]=e;return r===n?$(o,i):r<n?-1:1},ye=async function*(t){let e=new Set;for await(let o of t)e.add(o);let r=new Q;yield*[...e.values()].map(o=>[o,r.calculate(o)]).sort(([,o],[,n])=>$(o,n)).map(([o])=>o)},B=function(t,e){let r=JSON.parse(e);if(r.some(o=>{let n=0;return o.some(i=>(typeof i=="string"?++n:n=0,n>1))}))throw new Error("Multiple deep combinators found in sequence.");return ye(a.flatMap(r,o=>{let n=new q(t,o);return n.run(),n.elements}))},we=async function(t,e){for await(let r of B(t,e))return r;return null};var Ne=Object.freeze({...E,...P,...R,...L,...C,...k,..._,...v,Deferred:c,createFunction:F,createTextContent:u,IntervalPoller:T,isSuitableNodeForTextMatching:d,MutationPoller:w,RAFPoller:N}),Te=Ne;\n'});var Ni,ma,Fn=I(()=>{xc();Ni=class{static{l(this,"ScriptInjector")}#e=!1;#t=new Set;append(e){this.#a(()=>{this.#t.add(e)})}pop(e){this.#a(()=>{this.#t.delete(e)})}inject(e,t=!1){(this.#e||t)&&e(this.#r()),this.#e=!1}#a(e){e(),this.#e=!0}#r(){return`(() => {
      const module = {};
      ${Ac}
      ${[...this.#t].map(e=>`(${e})(module.exports.default);`).join("")}
      return module.exports.default;
    })()`}},ma=new Ni});var Fi,ja,Hn=I(()=>{Me();Ki();Xt();Fn();Fi=class{static{l(this,"CustomQueryHandlerRegistry")}#e=new Map;get(e){let t=this.#e.get(e);return t?t[1]:void 0}register(e,t){R(!this.#e.has(e),`Cannot register over existing handler: ${e}`),R(/^[a-zA-Z]+$/.test(e),"Custom query handler names may only contain [a-zA-Z]"),R(t.queryAll||t.queryOne,"At least one query method must be implemented.");let a=class extends Je{static{l(this,"Handler")}static querySelectorAll=Ia((n,o,s)=>s.customQuerySelectors.get(PLACEHOLDER("name")).querySelectorAll(n,o),{name:JSON.stringify(e)});static querySelector=Ia((n,o,s)=>s.customQuerySelectors.get(PLACEHOLDER("name")).querySelector(n,o),{name:JSON.stringify(e)})},i=Ia(n=>{n.customQuerySelectors.register(PLACEHOLDER("name"),{queryAll:PLACEHOLDER("queryAll"),queryOne:PLACEHOLDER("queryOne")})},{name:JSON.stringify(e),queryAll:t.queryAll?St(t.queryAll):String(void 0),queryOne:t.queryOne?St(t.queryOne):String(void 0)}).toString();this.#e.set(e,[i,a]),ma.append(i)}unregister(e){let t=this.#e.get(e);if(!t)throw new Error(`Cannot unregister unknown handler: ${e}`);ma.pop(t[0]),this.#e.delete(e)}names(){return[...this.#e.keys()]}clear(){for(let[e]of this.#e.values())ma.pop(e);this.#e.clear()}},ja=new Fi});var Br,xs=I(()=>{Xt();Br=class extends Je{static{l(this,"PierceQueryHandler")}static querySelector=l((e,t,{pierceQuerySelector:a})=>a(e,t),"querySelector");static querySelectorAll=l((e,t,{pierceQuerySelectorAll:a})=>a(e,t),"querySelectorAll")}});var Ir,Ls=I(()=>{Xt();Ir=class extends Je{static{l(this,"PQueryHandler")}static querySelectorAll=l((e,t,{pQuerySelectorAll:a})=>a(e,t),"querySelectorAll");static querySelector=l((e,t,{pQuerySelector:a})=>a(e,t),"querySelector")}});function Wd(r,e){let t=0,a="";for(;e<r.length;e++){let i=r[e];switch(i){case"(":++t;break;case")":--t;break}if(a+=i,t===0)return a}return a}function Ud(r,e=Da){if(!r)return[];let t=[r];for(let[i,n]of Object.entries(e))for(let o=0;o<t.length;o++){let s=t[o];if(typeof s!="string")continue;n.lastIndex=0;let c=n.exec(s);if(!c)continue;let h=c.index-1,d=[],p=c[0],f=s.slice(0,h+1);f&&d.push(f),d.push({...c.groups,type:i,content:p});let u=s.slice(h+p.length+1);u&&d.push(u),t.splice(o,1,...d)}let a=0;for(let i of t)switch(typeof i){case"string":throw new Error(`Unexpected sequence ${i} found at index ${a}`);case"object":a+=i.content.length,i.pos=[a-i.content.length,a],Hd.has(i.type)&&(i.content=i.content.trim()||" ");break}return t}function Lc(r,e=Da){if(r=r.trim(),r==="")return[];let t=[];r=r.replace(qd,(n,o)=>(t.push({value:n,offset:o}),"\uE000".repeat(n.length))),r=r.replace(Vd,(n,o,s,c)=>(t.push({value:n,offset:c}),`${o}${"\uE001".repeat(s.length)}${o}`));{let n=0,o;for(;(o=r.indexOf("(",n))>-1;){let s=Wd(r,o);t.push({value:s,offset:o}),r=`${r.substring(0,o)}(${"\xB6".repeat(s.length-2)})${r.substring(o+s.length)}`,n=o+s.length}}let a=Ud(r,e),i=new Set;for(let n of t.reverse())for(let o of a){let{offset:s,value:c}=n;if(!(o.pos[0]<=s&&s+c.length<=o.pos[1]))continue;let{content:h}=o,d=s-o.pos[0];o.content=h.slice(0,d)+c+h.slice(d+c.length),o.content!==h&&i.add(o)}for(let n of i){let o=Gd(n.type);if(!o)throw new Error(`Unknown token type: ${n.type}`);o.lastIndex=0;let s=o.exec(n.content);if(!s)throw new Error(`Unable to parse content for ${n.type}: ${n.content}`);Object.assign(n,s.groups)}return a}function Lt(r){if(Array.isArray(r))return r.map(e=>e.content).join("");switch(r.type){case"list":return r.list.map(Lt).join(",");case"relative":return r.combinator+Lt(r.right);case"complex":return Lt(r.left)+r.combinator+Lt(r.right);case"compound":return r.list.map(Lt).join("");default:return r.content}}var Da,Hd,Gd,Vd,qd,_c=I(()=>{Da={attribute:/\[\s*(?:(?<namespace>\*|[-\w\P{ASCII}]*)\|)?(?<name>[-\w\P{ASCII}]+)\s*(?:(?<operator>\W?=)\s*(?<value>.+?)\s*(\s(?<caseSensitive>[iIsS]))?\s*)?\]/gu,id:/#(?<name>[-\w\P{ASCII}]+)/gu,class:/\.(?<name>[-\w\P{ASCII}]+)/gu,comma:/\s*,\s*/g,combinator:/\s*[\s>+~]\s*/g,"pseudo-element":/::(?<name>[-\w\P{ASCII}]+)(?:\((?<argument>¶*)\))?/gu,"pseudo-class":/:(?<name>[-\w\P{ASCII}]+)(?:\((?<argument>¶*)\))?/gu,universal:/(?:(?<namespace>\*|[-\w\P{ASCII}]*)\|)?\*/gu,type:/(?:(?<namespace>\*|[-\w\P{ASCII}]*)\|)?(?<name>[-\w\P{ASCII}]+)/gu},Hd=new Set(["combinator","comma"]),Gd=l(r=>{switch(r){case"pseudo-element":case"pseudo-class":return new RegExp(Da[r].source.replace("(?<argument>\xB6*)","(?<argument>.*)"),"gu");default:return Da[r]}},"getArgumentPatternByType");l(Wd,"gobbleParens");l(Ud,"tokenizeBy");Vd=/(['"])([^\\\n]*?)\1/g,qd=/\\./g;l(Lc,"tokenize");l(Lt,"stringify")});function Gn(r){let e=!0,t=!1,a=!1,i=Lc(r);if(i.length===0)return[[],e,a,!1];let n=[],o=[n],s=[o],c=[];for(let h of i){switch(h.type){case"combinator":switch(h.content){case">>>":e=!1,c.length&&(n.push(Lt(c)),c.splice(0)),n=[],o.push(">>>"),o.push(n);continue;case">>>>":e=!1,c.length&&(n.push(Lt(c)),c.splice(0)),n=[],o.push(">>>>"),o.push(n);continue}break;case"pseudo-element":if(!h.name.startsWith("-p-"))break;e=!1,c.length&&(n.push(Lt(c)),c.splice(0));let d=h.name.slice(3);d==="aria"&&(t=!0),n.push({name:d,value:Jd(h.argument??"")});continue;case"pseudo-class":a=!0;break;case"comma":c.length&&(n.push(Lt(c)),c.splice(0)),n=[],o=[n],s.push(o);continue}c.push(h)}return c.length&&n.push(Lt(c)),[s,e,a,t]}var $d,Jd,_s=I(()=>{_c();Da.nesting=/&/g;Da.combinator=/\s*(>>>>?|[\s>+~])\s*/g;$d=/\\[\s\S]/g,Jd=l(r=>r.length<=1?r:((r[0]==='"'||r[0]==="'")&&r.endsWith(r[0])&&(r=r.slice(1,-1)),r.replace($d,e=>e[1])),"unquote");l(Gn,"parsePSelectors")});var jr,zs=I(()=>{Xt();jr=class extends Je{static{l(this,"TextQueryHandler")}static querySelectorAll=l((e,t,{textQuerySelectorAll:a})=>a(e,t),"querySelectorAll")}});var Dr,Bs=I(()=>{Xt();Dr=class extends Je{static{l(this,"XPathQueryHandler")}static querySelectorAll=l((e,t,{xpathQuerySelectorAll:a})=>a(e,t),"querySelectorAll");static querySelector=l((e,t,{xpathQuerySelectorAll:a})=>{for(let i of a(e,t,1))return i;return null},"querySelector")}});function ga(r){for(let e of[ja.names().map(t=>[t,ja.get(t)]),Object.entries(Yd)])for(let[t,a]of e)for(let i of Xd){let n=`${t}${i}`;if(r.startsWith(n))return r=r.slice(n.length),{updatedSelector:r,polling:t==="aria"?"raf":"mutation",QueryHandler:a}}try{let[e,t,a,i]=Gn(r);return t?{updatedSelector:r,polling:a?"raf":"mutation",QueryHandler:Oi}:{updatedSelector:JSON.stringify(e),polling:i||a?"raf":"mutation",QueryHandler:Ir}}catch{return{updatedSelector:r,polling:"mutation",QueryHandler:Oi}}}var Yd,Xd,Wn=I(()=>{Nn();Tc();Hn();xs();Ls();_s();zs();Bs();Yd={aria:Zt,pierce:Br,xpath:Dr,text:jr},Xd=["=","/"];l(ga,"getQueryHandlerAndSelector")});var Zd,Ke,wa,ya,je,fe,Un,Rr=I(()=>{_e();Wn();Rn();Le();Ut();Me();da();br();Zd=function(r,e,t){for(var a=arguments.length>2,i=0;i<e.length;i++)t=a?e[i].call(r,t):e[i].call(r);return a?t:void 0},Ke=function(r,e,t,a,i,n){function o(b){if(b!==void 0&&typeof b!="function")throw new TypeError("Function expected");return b}l(o,"accept");for(var s=a.kind,c=s==="getter"?"get":s==="setter"?"set":"value",h=!e&&r?a.static?r:r.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,a.name):{}),p,f=!1,u=t.length-1;u>=0;u--){var m={};for(var g in a)m[g]=g==="access"?{}:a[g];for(var g in a.access)m.access[g]=a.access[g];m.addInitializer=function(b){if(f)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(b||null))};var w=(0,t[u])(s==="accessor"?{get:d.get,set:d.set}:d[c],m);if(s==="accessor"){if(w===void 0)continue;if(w===null||typeof w!="object")throw new TypeError("Object expected");(p=o(w.get))&&(d.get=p),(p=o(w.set))&&(d.set=p),(p=o(w.init))&&i.unshift(p)}else(p=o(w))&&(s==="field"?i.unshift(p):d[c]=p)}h&&Object.defineProperty(h,a.name,d),f=!0},wa=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},ya=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a});(function(r){r.FrameNavigated=Symbol("Frame.FrameNavigated"),r.FrameSwapped=Symbol("Frame.FrameSwapped"),r.LifecycleEvent=Symbol("Frame.LifecycleEvent"),r.FrameNavigatedWithinDocument=Symbol("Frame.FrameNavigatedWithinDocument"),r.FrameDetached=Symbol("Frame.FrameDetached"),r.FrameSwappedByActivation=Symbol("Frame.FrameSwappedByActivation")})(je||(je={}));fe=te(r=>`Attempted to use detached Frame '${r._id}'.`),Un=(()=>{let r=U,e=[],t,a,i,n,o,s,c,h,d,p,f,u,m,g,w,b,y,P,E,x;return class extends r{static{l(this,"Frame")}static{let T=typeof Symbol=="function"&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;t=[fe],a=[fe],i=[fe],n=[fe],o=[fe],s=[fe],c=[fe],h=[fe],d=[fe],p=[fe],f=[fe],u=[fe],m=[fe],g=[fe],w=[fe],b=[fe],y=[fe],P=[fe],E=[fe],x=[fe],Ke(this,null,t,{kind:"method",name:"frameElement",static:!1,private:!1,access:{has:l(k=>"frameElement"in k,"has"),get:l(k=>k.frameElement,"get")},metadata:T},null,e),Ke(this,null,a,{kind:"method",name:"evaluateHandle",static:!1,private:!1,access:{has:l(k=>"evaluateHandle"in k,"has"),get:l(k=>k.evaluateHandle,"get")},metadata:T},null,e),Ke(this,null,i,{kind:"method",name:"evaluate",static:!1,private:!1,access:{has:l(k=>"evaluate"in k,"has"),get:l(k=>k.evaluate,"get")},metadata:T},null,e),Ke(this,null,n,{kind:"method",name:"locator",static:!1,private:!1,access:{has:l(k=>"locator"in k,"has"),get:l(k=>k.locator,"get")},metadata:T},null,e),Ke(this,null,o,{kind:"method",name:"$",static:!1,private:!1,access:{has:l(k=>"$"in k,"has"),get:l(k=>k.$,"get")},metadata:T},null,e),Ke(this,null,s,{kind:"method",name:"$$",static:!1,private:!1,access:{has:l(k=>"$$"in k,"has"),get:l(k=>k.$$,"get")},metadata:T},null,e),Ke(this,null,c,{kind:"method",name:"$eval",static:!1,private:!1,access:{has:l(k=>"$eval"in k,"has"),get:l(k=>k.$eval,"get")},metadata:T},null,e),Ke(this,null,h,{kind:"method",name:"$$eval",static:!1,private:!1,access:{has:l(k=>"$$eval"in k,"has"),get:l(k=>k.$$eval,"get")},metadata:T},null,e),Ke(this,null,d,{kind:"method",name:"waitForSelector",static:!1,private:!1,access:{has:l(k=>"waitForSelector"in k,"has"),get:l(k=>k.waitForSelector,"get")},metadata:T},null,e),Ke(this,null,p,{kind:"method",name:"waitForFunction",static:!1,private:!1,access:{has:l(k=>"waitForFunction"in k,"has"),get:l(k=>k.waitForFunction,"get")},metadata:T},null,e),Ke(this,null,f,{kind:"method",name:"content",static:!1,private:!1,access:{has:l(k=>"content"in k,"has"),get:l(k=>k.content,"get")},metadata:T},null,e),Ke(this,null,u,{kind:"method",name:"addScriptTag",static:!1,private:!1,access:{has:l(k=>"addScriptTag"in k,"has"),get:l(k=>k.addScriptTag,"get")},metadata:T},null,e),Ke(this,null,m,{kind:"method",name:"addStyleTag",static:!1,private:!1,access:{has:l(k=>"addStyleTag"in k,"has"),get:l(k=>k.addStyleTag,"get")},metadata:T},null,e),Ke(this,null,g,{kind:"method",name:"click",static:!1,private:!1,access:{has:l(k=>"click"in k,"has"),get:l(k=>k.click,"get")},metadata:T},null,e),Ke(this,null,w,{kind:"method",name:"focus",static:!1,private:!1,access:{has:l(k=>"focus"in k,"has"),get:l(k=>k.focus,"get")},metadata:T},null,e),Ke(this,null,b,{kind:"method",name:"hover",static:!1,private:!1,access:{has:l(k=>"hover"in k,"has"),get:l(k=>k.hover,"get")},metadata:T},null,e),Ke(this,null,y,{kind:"method",name:"select",static:!1,private:!1,access:{has:l(k=>"select"in k,"has"),get:l(k=>k.select,"get")},metadata:T},null,e),Ke(this,null,P,{kind:"method",name:"tap",static:!1,private:!1,access:{has:l(k=>"tap"in k,"has"),get:l(k=>k.tap,"get")},metadata:T},null,e),Ke(this,null,E,{kind:"method",name:"type",static:!1,private:!1,access:{has:l(k=>"type"in k,"has"),get:l(k=>k.type,"get")},metadata:T},null,e),Ke(this,null,x,{kind:"method",name:"title",static:!1,private:!1,access:{has:l(k=>"title"in k,"has"),get:l(k=>k.title,"get")},metadata:T},null,e),T&&Object.defineProperty(this,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:T})}_id=Zd(this,e);_parentId;_name;_hasStartedLoading=!1;logger;constructor(T){super(void 0,T),this.logger=T}#e;#t(){return this.#e||(this.#e=this.mainRealm().evaluateHandle(()=>document)),this.#e}clearDocumentHandle(){this.#e=void 0}async frameElement(){let T={stack:[],error:void 0,hasError:!1};try{let k=this.parentFrame();if(!k)return null;let C=wa(T,await k.isolatedRealm().evaluateHandle(()=>document.querySelectorAll("iframe,frame")),!1);for await(let L of _r(C)){let F={stack:[],error:void 0,hasError:!1};try{let re=wa(F,L,!1);if((await re.contentFrame())?._id===this._id)return await k.mainRealm().adoptHandle(re)}catch(re){F.error=re,F.hasError=!0}finally{ya(F)}}return null}catch(k){T.error=k,T.hasError=!0}finally{ya(T)}}async evaluateHandle(T,...k){return T=ve(this.evaluateHandle.name,T),await this.mainRealm().evaluateHandle(T,...k)}async evaluate(T,...k){return T=ve(this.evaluate.name,T),await this.mainRealm().evaluate(T,...k)}locator(T){return typeof T=="string"?Nt.create(this,T):ca.create(this,T)}async $(T){return await(await this.#t()).$(T)}async $$(T,k){return await(await this.#t()).$$(T,k)}async $eval(T,k,...C){return k=ve(this.$eval.name,k),await(await this.#t()).$eval(T,k,...C)}async $$eval(T,k,...C){return k=ve(this.$$eval.name,k),await(await this.#t()).$$eval(T,k,...C)}async waitForSelector(T,k={}){let{updatedSelector:C,QueryHandler:L,polling:F}=ga(T);return await L.waitFor(this,C,{polling:F,...k})}async waitForFunction(T,k={},...C){return await this.mainRealm().waitForFunction(T,k,...C)}async content(){return await this.evaluate(()=>{let T="";for(let k of document.childNodes)k===document.documentElement?T+=document.documentElement.outerHTML:T+=new XMLSerializer().serializeToString(k);return T})}async setFrameContent(T){return await this.evaluate(k=>{document.open(),document.write(k),document.close()},T)}name(){return this._name||""}isDetached(){return this.detached}get disposed(){return this.detached}async addScriptTag(T){let{content:k="",type:C}=T,{path:L}=T;if(+!!T.url+ +!!L+ +!!k!=1)throw new Error("Exactly one of `url`, `path`, or `content` must be specified.");return L&&(k=await Pe.value.readFile(L,"utf8"),k+=`//# sourceURL=${L.replace(/\n/g,"")}`),C=C??"text/javascript",await this.mainRealm().transferHandle(await this.isolatedRealm().evaluateHandle(async({url:F,id:re,type:de,content:X})=>await new Promise((Q,ze)=>{let j=document.createElement("script");j.type=de,j.text=X,j.addEventListener("error",D=>{ze(new Error(D.message??"Could not load script"))},{once:!0}),re&&(j.id=re),F?(j.src=F,j.addEventListener("load",()=>{Q(j)},{once:!0}),document.head.appendChild(j)):(document.head.appendChild(j),Q(j))}),{...T,type:C,content:k}))}async addStyleTag(T){let{content:k=""}=T,{path:C}=T;if(+!!T.url+ +!!C+ +!!k!=1)throw new Error("Exactly one of `url`, `path`, or `content` must be specified.");return C&&(k=await Pe.value.readFile(C,"utf8"),k+="/*# sourceURL="+C.replace(/\n/g,"")+"*/",T={...T,content:k}),await this.mainRealm().transferHandle(await this.isolatedRealm().evaluateHandle(async({url:L,content:F})=>await new Promise((re,de)=>{let X;if(!L)X=document.createElement("style"),X.appendChild(document.createTextNode(F));else{let Q=document.createElement("link");Q.rel="stylesheet",Q.href=L,X=Q}return X.addEventListener("load",()=>{re(X)},{once:!0}),X.addEventListener("error",Q=>{de(new Error(Q.message??"Could not load style"))},{once:!0}),document.head.appendChild(X),X}),T))}async click(T,k={}){let C={stack:[],error:void 0,hasError:!1};try{let L=wa(C,await this.$(T),!1);R(L,`No element found for selector: ${T}`),await L.click(k),await L.dispose()}catch(L){C.error=L,C.hasError=!0}finally{ya(C)}}async focus(T){let k={stack:[],error:void 0,hasError:!1};try{let C=wa(k,await this.$(T),!1);R(C,`No element found for selector: ${T}`),await C.focus()}catch(C){k.error=C,k.hasError=!0}finally{ya(k)}}async hover(T){let k={stack:[],error:void 0,hasError:!1};try{let C=wa(k,await this.$(T),!1);R(C,`No element found for selector: ${T}`),await C.hover()}catch(C){k.error=C,k.hasError=!0}finally{ya(k)}}async select(T,...k){let C={stack:[],error:void 0,hasError:!1};try{let L=wa(C,await this.$(T),!1);return R(L,`No element found for selector: ${T}`),await L.select(...k)}catch(L){C.error=L,C.hasError=!0}finally{ya(C)}}async tap(T){let k={stack:[],error:void 0,hasError:!1};try{let C=wa(k,await this.$(T),!1);R(C,`No element found for selector: ${T}`),await C.tap()}catch(C){k.error=C,k.hasError=!0}finally{ya(k)}}async type(T,k,C){let L={stack:[],error:void 0,hasError:!1};try{let F=wa(L,await this.$(T),!1);R(F,`No element found for selector: ${T}`),await F.type(k,C)}catch(F){L.error=F,L.hasError=!0}finally{ya(L)}}async title(){return await this.isolatedRealm().evaluate(()=>document.title)}}})()});var zc,Bc,Vn,Is,Ic=I(()=>{oe();zc=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},Bc=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),Vn=class{static{l(this,"Accessibility")}#e;#t;#a;constructor(e,t="",a){this.#e=e,this.#t=t,this.#a=a}async snapshot(e={}){let{interestingOnly:t=!0,root:a=null,includeIframes:i=!1}=e,{nodes:n}=await this.#e.environment.client.send("Accessibility.getFullAXTree",{frameId:this.#t}),o;if(a){let{node:p}=await this.#e.environment.client.send("DOM.describeNode",{objectId:a.id});o=p.backendNodeId}let s=Is.createTree(this.#e,n),c=l(async p=>{let f=p.payload.role?.value;if(f==="Iframe"||f==="IframePresentational"){if(!p.payload.backendDOMNodeId)return;try{let u={stack:[],error:void 0,hasError:!1};try{let m=zc(u,await this.#e.adoptBackendNode(p.payload.backendDOMNodeId),!1);if(!m||!("contentFrame"in m))return;let g=await m.contentFrame();if(!g)return;let w=await g.accessibility.snapshot({interestingOnly:t,includeIframes:i});p.iframeSnapshot=w??void 0}catch(m){u.error=m,u.hasError=!0}finally{Bc(u)}}catch(u){this.#a?.(B.error)?.(u)}}await Promise.all(p.children.map(u=>c(u)))},"populateIframes"),h=s;if(!s||(o&&(h=s.find(p=>p.payload.backendDOMNodeId===o)),!h))return null;if(i&&await c(h),!t)return this.serializeTree(h)[0]??null;let d=new Set;return this.collectInterestingNodes(d,s,!1),this.serializeTree(h,d)[0]??null}serializeTree(e,t){let a=[];for(let n of e.children)a.push(...this.serializeTree(n,t));if(t&&!t.has(e))return a;let i=e.serialize();return a.length&&(i.children=a),e.iframeSnapshot&&(i.children||(i.children=[]),i.children.push(e.iframeSnapshot)),[i]}collectInterestingNodes(e,t,a){if((t.isInteresting(a)||t.iframeSnapshot)&&e.add(t),!t.isLeafNode()){a=a||t.isControl();for(let i of t.children)this.collectInterestingNodes(e,i,a)}}},Is=class r{static{l(this,"AXNode")}payload;children=[];iframeSnapshot;#e=!1;#t=!1;#a=!1;#r=!1;#i=!1;#s=!1;#o=!1;#c=!1;#l;#u;#n;#h;#m;#p;#d;#f;#w;constructor(e,t){this.payload=t,this.#u=this.payload.role?this.payload.role.value:"Unknown",this.#p=this.payload.ignored,this.#l=this.payload.name?this.payload.name.value:"",this.#n=this.payload.description?this.payload.description.value:void 0,this.#f=e,this.#w=e.environment._loaderId;for(let a of this.payload.properties||[])a.name==="editable"&&(this.#e=a.value.value==="richtext",this.#t=!0),a.name==="focusable"&&(this.#a=a.value.value),a.name==="hidden"&&(this.#r=a.value.value),a.name==="busy"&&(this.#i=a.value.value),a.name==="live"&&(this.#m=a.value.value),a.name==="modal"&&(this.#s=a.value.value),a.name==="roledescription"&&(this.#h=a.value.value),a.name==="errormessage"&&(this.#o=!0),a.name==="details"&&(this.#c=!0)}#g(){return this.#e?!1:this.#t?!0:this.#u==="textbox"||this.#u==="searchbox"}#y(){let e=this.#u;return e==="LineBreak"||e==="text"||e==="InlineTextBox"||e==="StaticText"}#b(){if(this.#d===void 0){this.#d=!1;for(let e of this.children)if(e.#a||e.#b()){this.#d=!0;break}}return this.#d}find(e){if(e(this))return this;for(let t of this.children){let a=t.find(e);if(a)return a}return null}isLeafNode(){if(!this.children.length||this.#g()||this.#y())return!0;switch(this.#u){case"doc-cover":case"graphics-symbol":case"img":case"image":case"Meter":case"scrollbar":case"slider":case"separator":case"progressbar":return!0}return this.#b()?!1:!!(this.#u==="heading"&&this.#l)}isControl(){switch(this.#u){case"button":case"checkbox":case"ColorWell":case"combobox":case"DisclosureTriangle":case"listbox":case"menu":case"menubar":case"menuitem":case"menuitemcheckbox":case"menuitemradio":case"radio":case"scrollbar":case"searchbox":case"slider":case"spinbutton":case"switch":case"tab":case"textbox":case"tree":case"treeitem":return!0;default:return!1}}isLandmark(){switch(this.#u){case"banner":case"complementary":case"contentinfo":case"form":case"main":case"navigation":case"region":case"search":return!0;default:return!1}}isInteresting(e){return this.#u==="Ignored"||this.#r||this.#p?!1:this.isLandmark()||this.#a||this.#e||this.#i||this.#m&&this.#m!=="off"||this.#s||this.#o||this.#c||this.#h||this.isControl()?!0:e?!1:this.isLeafNode()&&(!!this.#l||!!this.#n)}serialize(){let e=new Map;for(let f of this.payload.properties||[])e.set(f.name.toLowerCase(),f.value.value);this.payload.name&&e.set("name",this.payload.name.value),this.payload.value&&e.set("value",this.payload.value.value),this.payload.description&&e.set("description",this.payload.description.value);let t={role:this.#u,elementHandle:l(async()=>{let f={stack:[],error:void 0,hasError:!1};try{return!this.payload.backendDOMNodeId||this.#f.environment._loaderId!==this.#w?null:await zc(f,await this.#f.adoptBackendNode(this.payload.backendDOMNodeId),!1).evaluateHandle(m=>m.nodeType!==Node.TEXT_NODE?m:m.parentElement??m.parentNode?.host??null)}catch(u){f.error=u,f.hasError=!0}finally{Bc(f)}},"elementHandle"),backendNodeId:this.payload.backendDOMNodeId,loaderId:this.#w},a=["name","value","description","keyshortcuts","roledescription","valuetext","url"],i=l(f=>e.get(f),"getUserStringPropertyValue");for(let f of a)e.has(f)&&(t[f]=i(f));let n=["disabled","expanded","focused","modal","multiline","multiselectable","readonly","required","selected","busy","atomic"],o=l(f=>!!e.get(f),"getBooleanPropertyValue");for(let f of n)f==="focused"&&this.#u==="RootWebArea"||e.has(f)&&(t[f]=o(f));let s=["checked","pressed"];for(let f of s){if(!e.has(f))continue;let u=e.get(f);t[f]=u==="mixed"?"mixed":u==="true"}let c=["level","valuemax","valuemin"],h=l(f=>e.get(f),"getNumericalPropertyValue");for(let f of c)e.has(f)&&(t[f]=h(f));let d=["autocomplete","haspopup","invalid","orientation","live","relevant","errormessage","details"],p=l(f=>e.get(f),"getTokenPropertyValue");for(let f of d){let u=p(f);!u||u==="false"||(t[f]=p(f))}return t}static createTree(e,t){let a=new Map;for(let i of t)a.set(i.nodeId,new r(e,i));for(let i of a.values())for(let n of i.payload.childIds||[]){let o=a.get(n);o&&i.children.push(o)}return a.values().next().value??null}}});var Ae,Hi=I(()=>{(function(r){r.FrameAttached=Symbol("FrameManager.FrameAttached"),r.FrameNavigated=Symbol("FrameManager.FrameNavigated"),r.FrameDetached=Symbol("FrameManager.FrameDetached"),r.FrameSwapped=Symbol("FrameManager.FrameSwapped"),r.LifecycleEvent=Symbol("FrameManager.LifecycleEvent"),r.FrameNavigatedWithinDocument=Symbol("FrameManager.FrameNavigatedWithinDocument"),r.FrameNavigatedNewDocument=Symbol("FrameManager.FrameNavigatedNewDocument"),r.ConsoleApiCalled=Symbol("FrameManager.ConsoleApiCalled"),r.BindingCalled=Symbol("FrameManager.BindingCalled")})(Ae||(Ae={}))});var Kr,Or,js=I(()=>{Xe();et();Ki();Ie();zr();Kr=class{static{l(this,"WaitTask")}#e;#t;#a;#r;#i;#s;#o=new Error("Waiting failed");#c;#l=Y.create();#u;#n;#h=[];constructor(e,t,a,...i){if(this.#e=e,this.#t=t.polling,this.#a=t.root,this.#n=t.signal,this.#n?.addEventListener("abort",this.#m,{once:!0}),typeof a==="string"?this.#r=`() => {return (${a});}`:this.#r=St(a),this.#i=i,this.#n?.aborted){this.terminate(this.#n.reason);return}this.#e.taskManager.add(this),t.timeout&&(this.#c=new ft(`Waiting failed: ${t.timeout}ms exceeded`),this.#s=setTimeout(()=>{this.terminate(this.#c)},t.timeout)),this.rerun()}get result(){return this.#l.valueOrThrow()}async rerun(){for(let t of this.#h)t.abort();this.#h.length=0;let e=new AbortController;this.#h.push(e);try{switch(this.#t){case"raf":this.#u=await this.#e.evaluateHandle(({RAFPoller:a,createFunction:i},n,...o)=>{let s=i(n);return new a(()=>s(...o))},Qe.create(a=>a.puppeteerUtil),this.#r,...this.#i);break;case"mutation":this.#u=await this.#e.evaluateHandle(({MutationPoller:a,createFunction:i},n,o,...s)=>{let c=i(o);return new a(()=>c(...s),n||document)},Qe.create(a=>a.puppeteerUtil),this.#a,this.#r,...this.#i);break;default:this.#u=await this.#e.evaluateHandle(({IntervalPoller:a,createFunction:i},n,o,...s)=>{let c=i(o);return new a(()=>c(...s),n)},Qe.create(a=>a.puppeteerUtil),this.#t,this.#r,...this.#i);break}if(this.#l.finished()){await this.terminate();return}if(await this.#u.evaluate(a=>{a.start()}),this.#l.finished()){await this.terminate();return}let t=await this.#u.evaluateHandle(a=>a.result());this.#l.resolve(t),await this.terminate()}catch(t){if(e.signal.aborted)return;let a=this.getBadError(t);a&&(this.#o.cause=a,await this.terminate(this.#o))}}async terminate(e){if(this.#e.taskManager.delete(this),this.#n?.removeEventListener("abort",this.#m),clearTimeout(this.#s),e!==void 0&&!this.#l.finished()&&this.#l.reject(e),this.#u)try{await this.#u.evaluate(async t=>{await t.stop()}),this.#u&&(await this.#u.dispose(),this.#u=void 0)}catch{}}getBadError(e){return ge(e)?e.message.includes("Execution context is not available in detached frame")?new Error("Waiting failed: Frame detached"):e.message.includes("Execution context was destroyed")||e.message.includes("Cannot find context with specified id")||e.message.includes("DiscardedBrowsingContextError")?void 0:e:new Error("WaitTask failed with an error",{cause:e})}#m=l(()=>{this.terminate(this.#n?.reason)},"#onAbortSignal")},Or=class{static{l(this,"TaskManager")}#e=new Set;add(e){this.#e.add(e)}delete(e){this.#e.delete(e)}terminateAll(e){for(let t of this.#e)t.terminate(e);this.#e.clear()}async rerunAll(){await Promise.all([...this.#e].map(e=>e.rerun()))}}});var Nr,Ds=I(()=>{js();ye();Nr=class{static{l(this,"Realm")}timeoutSettings;taskManager=new Or;constructor(e){this.timeoutSettings=e}async waitForFunction(e,t={},...a){let{polling:i="raf",timeout:n=this.timeoutSettings.timeout(),root:o,signal:s}=t;if(typeof i=="number"&&i<0)throw new Error("Cannot poll with non-positive interval");return await new Kr(this,{polling:i,root:o,timeout:n,signal:s},e,...a).result}get disposed(){return this.#e}#e=!1;dispose(){this.#e=!0,this.taskManager.terminateAll(new Error("waitForFunction failed: frame got detached."))}[J](){this.dispose()}}});function se(r,e){return async function(...t){if(this.realm===this.frame.isolatedRealm())return await r.call(this,...t);let a;this.isolatedHandle?a=this.isolatedHandle:this.isolatedHandle=a=await this.frame.isolatedRealm().adoptHandle(this);let i=await r.call(a,...t);return i===a?this:i instanceof Et?await this.realm.transferHandle(i):(Array.isArray(i)&&await Promise.all(i.map(async(n,o,s)=>{n instanceof Et&&(s[o]=await this.realm.transferHandle(n))})),i instanceof Map&&await Promise.all([...i.entries()].map(async([n,o])=>{o instanceof Et&&i.set(n,await this.realm.transferHandle(o))})),i)}}function t3(r,e,t){r.width=Math.max(r.x>=0?Math.min(e-r.x,r.width):Math.min(e,r.width+r.x),0),r.height=Math.max(r.y>=0?Math.min(t-r.y,r.height):Math.min(t,r.height+r.y),0),r.x=Math.max(r.x,0),r.y=Math.max(r.y,0)}var Qd,he,Gi,Wi,e3,qn,$n=I(()=>{oe();Wn();zr();Le();Me();xr();da();Ts();Mr();br();Qd=function(r,e,t){for(var a=arguments.length>2,i=0;i<e.length;i++)t=a?e[i].call(r,t):e[i].call(r);return a?t:void 0},he=function(r,e,t,a,i,n){function o(b){if(b!==void 0&&typeof b!="function")throw new TypeError("Function expected");return b}l(o,"accept");for(var s=a.kind,c=s==="getter"?"get":s==="setter"?"set":"value",h=!e&&r?a.static?r:r.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,a.name):{}),p,f=!1,u=t.length-1;u>=0;u--){var m={};for(var g in a)m[g]=g==="access"?{}:a[g];for(var g in a.access)m.access[g]=a.access[g];m.addInitializer=function(b){if(f)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(b||null))};var w=(0,t[u])(s==="accessor"?{get:d.get,set:d.set}:d[c],m);if(s==="accessor"){if(w===void 0)continue;if(w===null||typeof w!="object")throw new TypeError("Object expected");(p=o(w.get))&&(d.get=p),(p=o(w.set))&&(d.set=p),(p=o(w.init))&&i.unshift(p)}else(p=o(w))&&(s==="field"?i.unshift(p):d[c]=p)}h&&Object.defineProperty(h,a.name,d),f=!0},Gi=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},Wi=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),e3=function(r,e,t){return typeof e=="symbol"&&(e=e.description?"[".concat(e.description,"]"):""),Object.defineProperty(r,"name",{configurable:!0,value:t?"".concat(t," ",e):e})};l(se,"bindIsolatedHandle");qn=(()=>{let r=Et,e=[],t,a,i,n,o,s,c,h,d,p,f,u,m,g,w,b,y,P,E,x,_,T,k,C,L,F,re,de,X,Q,ze,j,D;return class Rs extends r{static{l(this,"ElementHandle")}static{let A=typeof Symbol=="function"&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;t=[te(),se],a=[te(),se],i=[te(),se],n=[te(),se],o=[te()],s=[se],h=[te(),se],d=[te(),se],p=[te(),se],f=[te(),se],u=[te(),se],m=[te(),se],g=[te(),se],w=[te(),se],b=[te(),se],y=[te(),se],P=[te(),se],E=[te(),se],x=[te(),se],_=[te(),se],T=[te(),se],k=[te(),se],C=[te(),se],L=[te(),se],F=[te(),se],re=[te(),se],de=[te(),se],X=[te(),se],Q=[te(),se],ze=[te(),se],j=[te(),se],D=[te()],he(this,null,t,{kind:"method",name:"getProperty",static:!1,private:!1,access:{has:l(S=>"getProperty"in S,"has"),get:l(S=>S.getProperty,"get")},metadata:A},null,e),he(this,null,a,{kind:"method",name:"getProperties",static:!1,private:!1,access:{has:l(S=>"getProperties"in S,"has"),get:l(S=>S.getProperties,"get")},metadata:A},null,e),he(this,null,i,{kind:"method",name:"jsonValue",static:!1,private:!1,access:{has:l(S=>"jsonValue"in S,"has"),get:l(S=>S.jsonValue,"get")},metadata:A},null,e),he(this,null,n,{kind:"method",name:"$",static:!1,private:!1,access:{has:l(S=>"$"in S,"has"),get:l(S=>S.$,"get")},metadata:A},null,e),he(this,null,o,{kind:"method",name:"$$",static:!1,private:!1,access:{has:l(S=>"$$"in S,"has"),get:l(S=>S.$$,"get")},metadata:A},null,e),he(this,c={value:e3(async function(S){return await this.#t(S)},"#$$")},s,{kind:"method",name:"#$$",static:!1,private:!0,access:{has:l(S=>#e in S,"has"),get:l(S=>S.#e,"get")},metadata:A},null,e),he(this,null,h,{kind:"method",name:"waitForSelector",static:!1,private:!1,access:{has:l(S=>"waitForSelector"in S,"has"),get:l(S=>S.waitForSelector,"get")},metadata:A},null,e),he(this,null,d,{kind:"method",name:"isVisible",static:!1,private:!1,access:{has:l(S=>"isVisible"in S,"has"),get:l(S=>S.isVisible,"get")},metadata:A},null,e),he(this,null,p,{kind:"method",name:"isHidden",static:!1,private:!1,access:{has:l(S=>"isHidden"in S,"has"),get:l(S=>S.isHidden,"get")},metadata:A},null,e),he(this,null,f,{kind:"method",name:"toElement",static:!1,private:!1,access:{has:l(S=>"toElement"in S,"has"),get:l(S=>S.toElement,"get")},metadata:A},null,e),he(this,null,u,{kind:"method",name:"clickablePoint",static:!1,private:!1,access:{has:l(S=>"clickablePoint"in S,"has"),get:l(S=>S.clickablePoint,"get")},metadata:A},null,e),he(this,null,m,{kind:"method",name:"hover",static:!1,private:!1,access:{has:l(S=>"hover"in S,"has"),get:l(S=>S.hover,"get")},metadata:A},null,e),he(this,null,g,{kind:"method",name:"click",static:!1,private:!1,access:{has:l(S=>"click"in S,"has"),get:l(S=>S.click,"get")},metadata:A},null,e),he(this,null,w,{kind:"method",name:"drag",static:!1,private:!1,access:{has:l(S=>"drag"in S,"has"),get:l(S=>S.drag,"get")},metadata:A},null,e),he(this,null,b,{kind:"method",name:"dragEnter",static:!1,private:!1,access:{has:l(S=>"dragEnter"in S,"has"),get:l(S=>S.dragEnter,"get")},metadata:A},null,e),he(this,null,y,{kind:"method",name:"dragOver",static:!1,private:!1,access:{has:l(S=>"dragOver"in S,"has"),get:l(S=>S.dragOver,"get")},metadata:A},null,e),he(this,null,P,{kind:"method",name:"drop",static:!1,private:!1,access:{has:l(S=>"drop"in S,"has"),get:l(S=>S.drop,"get")},metadata:A},null,e),he(this,null,E,{kind:"method",name:"dragAndDrop",static:!1,private:!1,access:{has:l(S=>"dragAndDrop"in S,"has"),get:l(S=>S.dragAndDrop,"get")},metadata:A},null,e),he(this,null,x,{kind:"method",name:"select",static:!1,private:!1,access:{has:l(S=>"select"in S,"has"),get:l(S=>S.select,"get")},metadata:A},null,e),he(this,null,_,{kind:"method",name:"tap",static:!1,private:!1,access:{has:l(S=>"tap"in S,"has"),get:l(S=>S.tap,"get")},metadata:A},null,e),he(this,null,T,{kind:"method",name:"touchStart",static:!1,private:!1,access:{has:l(S=>"touchStart"in S,"has"),get:l(S=>S.touchStart,"get")},metadata:A},null,e),he(this,null,k,{kind:"method",name:"touchMove",static:!1,private:!1,access:{has:l(S=>"touchMove"in S,"has"),get:l(S=>S.touchMove,"get")},metadata:A},null,e),he(this,null,C,{kind:"method",name:"touchEnd",static:!1,private:!1,access:{has:l(S=>"touchEnd"in S,"has"),get:l(S=>S.touchEnd,"get")},metadata:A},null,e),he(this,null,L,{kind:"method",name:"focus",static:!1,private:!1,access:{has:l(S=>"focus"in S,"has"),get:l(S=>S.focus,"get")},metadata:A},null,e),he(this,null,F,{kind:"method",name:"type",static:!1,private:!1,access:{has:l(S=>"type"in S,"has"),get:l(S=>S.type,"get")},metadata:A},null,e),he(this,null,re,{kind:"method",name:"press",static:!1,private:!1,access:{has:l(S=>"press"in S,"has"),get:l(S=>S.press,"get")},metadata:A},null,e),he(this,null,de,{kind:"method",name:"boundingBox",static:!1,private:!1,access:{has:l(S=>"boundingBox"in S,"has"),get:l(S=>S.boundingBox,"get")},metadata:A},null,e),he(this,null,X,{kind:"method",name:"boxModel",static:!1,private:!1,access:{has:l(S=>"boxModel"in S,"has"),get:l(S=>S.boxModel,"get")},metadata:A},null,e),he(this,null,Q,{kind:"method",name:"screenshot",static:!1,private:!1,access:{has:l(S=>"screenshot"in S,"has"),get:l(S=>S.screenshot,"get")},metadata:A},null,e),he(this,null,ze,{kind:"method",name:"isIntersectingViewport",static:!1,private:!1,access:{has:l(S=>"isIntersectingViewport"in S,"has"),get:l(S=>S.isIntersectingViewport,"get")},metadata:A},null,e),he(this,null,j,{kind:"method",name:"scrollIntoView",static:!1,private:!1,access:{has:l(S=>"scrollIntoView"in S,"has"),get:l(S=>S.scrollIntoView,"get")},metadata:A},null,e),he(this,null,D,{kind:"method",name:"asLocator",static:!1,private:!1,access:{has:l(S=>"asLocator"in S,"has"),get:l(S=>S.asLocator,"get")},metadata:A},null,e),A&&Object.defineProperty(this,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:A})}isolatedHandle=Qd(this,e);handle;constructor(A,S){super(S),this.handle=A,this[Lr]=!0}get id(){return this.handle.id}get disposed(){return this.handle.disposed}async getProperty(A){return await this.handle.getProperty(A)}async getProperties(){return await this.handle.getProperties()}async evaluate(A,...S){return A=ve(this.evaluate.name,A),await this.handle.evaluate(A,...S)}async evaluateHandle(A,...S){return A=ve(this.evaluateHandle.name,A),await this.handle.evaluateHandle(A,...S)}async jsonValue(){return await this.handle.jsonValue()}toString(){return this.handle.toString()}remoteObject(){return this.handle.remoteObject()}async dispose(){await Promise.all([this.handle.dispose(),this.isolatedHandle?.dispose()])}asElement(){return this}async $(A){let{updatedSelector:S,QueryHandler:O}=ga(A);return await O.queryOne(this,S)}async $$(A,S){return S?.isolate===!1?await this.#t(A):await this.#e(A)}get#e(){return c.value}async#t(A){let{updatedSelector:S,QueryHandler:O}=ga(A);return await wt.collect(O.queryAll(this,S))}async $eval(A,S,...O){let N={stack:[],error:void 0,hasError:!1};try{S=ve(this.$eval.name,S);let G=Gi(N,await this.$(A),!1);if(!G)throw new Error(`Error: failed to find element matching selector "${A}"`);return await G.evaluate(S,...O)}catch(G){N.error=G,N.hasError=!0}finally{Wi(N)}}async $$eval(A,S,...O){let N={stack:[],error:void 0,hasError:!1};try{S=ve(this.$$eval.name,S);let G=await this.$$(A),H=Gi(N,await this.evaluateHandle((W,...Ce)=>Ce,...G),!1),[ee]=await Promise.all([H.evaluate(S,...O),...G.map(W=>W.dispose())]);return ee}catch(G){N.error=G,N.hasError=!0}finally{Wi(N)}}async waitForSelector(A,S={}){let{updatedSelector:O,QueryHandler:N,polling:G}=ga(A);return await N.waitFor(this,O,{polling:G,...S})}async#a(A){return await this.evaluate(async(S,O,N)=>!!O.checkVisibility(S,N),Qe.create(S=>S.puppeteerUtil),A)}async isVisible(){return await this.#a(!0)}async isHidden(){return await this.#a(!1)}async toElement(A){if(!await this.evaluate((O,N)=>O.nodeName===N.toUpperCase(),A))throw new Error(`Element is not a(n) \`${A}\` element`);return this}async clickablePoint(A){let{x:S,y:O}=await this.#r(A,!1);return{x:S,y:O}}async#r(A,S){let O=await this.#i(A,S);if(!O)throw new Error("Node is either not clickable or not an Element");let{coveredBy:N}=O;return A!==void 0?{x:O.x+A.x,y:O.y+A.y,coveredBy:N}:{x:O.x+O.width/2,y:O.y+O.height/2,coveredBy:N}}async hover(){await this.scrollIntoViewIfNeeded();let{x:A,y:S}=await this.clickablePoint();await this.frame.page().mouse.move(A,S)}async click(A={}){let S=A.checkCoverage!==!1;await this.scrollIntoViewIfNeeded();let{x:O,y:N,coveredBy:G}=await this.#r(A.offset,S);if(G&&(await this.evaluate(H=>{H.scrollIntoView({block:"center",inline:"center",behavior:"instant"})}),{x:O,y:N,coveredBy:G}=await this.#r(A.offset,S),G))throw new Error(`Node is covered by ${G} at the click point`);try{await this.frame.page().mouse.click(O,N,A)}finally{A.debugHighlight&&await this.frame.page().evaluate((H,ee)=>{let W=document.createElement("div");W.innerHTML=`<style>
        @scope {
          :scope {
              position: fixed;
              left: ${H}px;
              top: ${ee}px;
              width: 10px;
              height: 10px;
              border-radius: 50%;
              animation: colorChange 10s 1 normal;
              animation-fill-mode: forwards;
          }

          @keyframes colorChange {
              from {
                  background-color: red;
              }
              to {
                  background-color: #FADADD00;
              }
          }
        }
      </style>`,W.addEventListener("animationend",()=>{W.remove()},{once:!0}),document.body.append(W)},O,N)}}async drag(A){let S=this.frame.page();if(S.isDragInterceptionEnabled()){await this.scrollIntoViewIfNeeded();let N=await this.clickablePoint();return A instanceof Rs&&(A=await A.clickablePoint()),await S.mouse.drag(N,A)}let O=S._isDragging;try{await this.scrollIntoViewIfNeeded(),S._isDragging||(S._isDragging=!0,await this.hover(),await S.mouse.down(),O=!0),A instanceof Rs?await A.hover():await S.mouse.move(A.x,A.y)}catch(N){throw S._isDragging=!1,O&&await S.mouse.up().catch(G=>{this.logger(B.error)?.(G)}),N}}async dragEnter(A={items:[],dragOperationsMask:1}){let S=this.frame.page();await this.scrollIntoViewIfNeeded();let O=await this.clickablePoint();await S.mouse.dragEnter(O,A)}async dragOver(A={items:[],dragOperationsMask:1}){let S=this.frame.page();await this.scrollIntoViewIfNeeded();let O=await this.clickablePoint();await S.mouse.dragOver(O,A)}async drop(A={items:[],dragOperationsMask:1}){let S=this.frame.page();if("items"in A){await this.scrollIntoViewIfNeeded();let O=await this.clickablePoint();await S.mouse.drop(O,A)}else await A.drag(this),S._isDragging=!1,await S.mouse.up()}async dragAndDrop(A,S){let O=this.frame.page();R(O.isDragInterceptionEnabled(),"Drag Interception is not enabled!"),await this.scrollIntoViewIfNeeded();let N=await this.clickablePoint(),G=await A.clickablePoint();await O.mouse.dragAndDrop(N,G,S)}async select(...A){for(let S of A)R(ut(S),'Values must be strings. Found value "'+S+'" of type "'+typeof S+'"');return await this.evaluate((S,O)=>{let N=new Set(O);if(!(S instanceof HTMLSelectElement))throw new Error("Element is not a <select> element.");let G=new Set;if(S.multiple)for(let H of S.options)H.selected=N.has(H.value),H.selected&&G.add(H.value);else{for(let H of S.options)H.selected=!1;for(let H of S.options)if(N.has(H.value)){H.selected=!0,G.add(H.value);break}}return S.dispatchEvent(new Event("input",{bubbles:!0})),S.dispatchEvent(new Event("change",{bubbles:!0})),[...G.values()]},A)}async tap(){await this.scrollIntoViewIfNeeded();let{x:A,y:S}=await this.clickablePoint();await this.frame.page().touchscreen.tap(A,S)}async touchStart(){await this.scrollIntoViewIfNeeded();let{x:A,y:S}=await this.clickablePoint();return await this.frame.page().touchscreen.touchStart(A,S)}async touchMove(A){await this.scrollIntoViewIfNeeded();let{x:S,y:O}=await this.clickablePoint();if(A)return await A.move(S,O);await this.frame.page().touchscreen.touchMove(S,O)}async touchEnd(){await this.scrollIntoViewIfNeeded(),await this.frame.page().touchscreen.touchEnd()}async focus(){await this.evaluate(A=>{if(!(A instanceof HTMLElement))throw new Error("Cannot focus non-HTMLElement");return A.focus()})}async type(A,S){await this.focus(),await this.frame.page().keyboard.type(A,S)}async press(A,S){await this.focus(),await this.frame.page().keyboard.press(A,S)}async#i(A,S){let O=S&&!this.frame.parentFrame(),N=await this.evaluate((W,Ce,K)=>{if(!(W instanceof Element))return null;let q=W.getRootNode(),Z=document.documentElement.clientWidth,ie=document.documentElement.clientHeight,_t=l((me,bt)=>{let dt=bt;for(;dt;){if(dt===me)return!0;dt=dt instanceof ShadowRoot?dt.host:(dt instanceof Element?dt.assignedSlot:null)??dt.parentNode}if(me instanceof Element){for(let gi of me.querySelectorAll("slot"))if(gi.assignedNodes({flatten:!0}).includes(bt))return!0}return!1},"isFlatTreeAncestor"),ce=[];for(let me of W.getClientRects()){let bt=Math.max(me.x,0),dt=Math.max(me.y,0),gi=Math.max(Math.min(me.x+me.width,Z)-bt,0),Lo=Math.max(Math.min(me.y+me.height,ie)-dt,0),T1={x:bt,y:dt,width:gi,height:Lo,coveredBy:null};if(ce.push(T1),!K||gi<1||Lo<1)continue;let Gt=q instanceof Document||q instanceof ShadowRoot?q.elementFromPoint(Ce?bt+Ce.x:bt+gi/2,Ce?dt+Ce.y:dt+Lo/2):null;if(!Gt||_t(W,Gt)||_t(Gt,W)||W instanceof HTMLLabelElement&&W.control===Gt||W.closest("label")?.control===Gt||W instanceof HTMLElement&&"labels"in W&&W.labels instanceof NodeList&&[...W.labels].some(ih=>ih.contains(Gt)))continue;let rh=Gt.id?`#${Gt.id}`:"";T1.coveredBy=`<${Gt.localName}${rh}>`}return ce},A,O);if(!N?.length)return null;let G=this.frame,H;for(;H=G?.parentFrame();){let W={stack:[],error:void 0,hasError:!1};try{let Ce=Gi(W,await G.frameElement(),!1);if(!Ce)throw new Error("Unsupported frame type");let K=await Ce.evaluate(q=>{if(q.getClientRects().length===0)return null;let Z=q.getBoundingClientRect(),ie=window.getComputedStyle(q);return{left:Z.left+parseInt(ie.paddingLeft,10)+parseInt(ie.borderLeftWidth,10),top:Z.top+parseInt(ie.paddingTop,10)+parseInt(ie.borderTopWidth,10)}});if(!K)return null;for(let q of N)q.x+=K.left,q.y+=K.top;await Ce.#s(N),G=H}catch(Ce){W.error=Ce,W.hasError=!0}finally{Wi(W)}}let ee=N.find(W=>W.width>=1&&W.height>=1);return ee?{x:ee.x,y:ee.y,height:ee.height,width:ee.width,coveredBy:ee.coveredBy}:null}async#s(A){let{documentWidth:S,documentHeight:O}=await this.frame.isolatedRealm().evaluate(()=>({documentWidth:document.documentElement.clientWidth,documentHeight:document.documentElement.clientHeight}));for(let N of A)t3(N,S,O)}async boundingBox(){let A=await this.evaluate(O=>{if(!(O instanceof Element)||O.getClientRects().length===0)return null;let N=O.getBoundingClientRect();return{x:N.x,y:N.y,width:N.width,height:N.height}});if(!A)return null;let S=await this.#o();return S?{x:A.x+S.x,y:A.y+S.y,height:A.height,width:A.width}:null}async boxModel(){let A=await this.evaluate(O=>{if(!(O instanceof Element)||O.getClientRects().length===0)return null;let N=O.getBoundingClientRect(),G=window.getComputedStyle(O),H={padding:{left:parseInt(G.paddingLeft,10),top:parseInt(G.paddingTop,10),right:parseInt(G.paddingRight,10),bottom:parseInt(G.paddingBottom,10)},margin:{left:-parseInt(G.marginLeft,10),top:-parseInt(G.marginTop,10),right:-parseInt(G.marginRight,10),bottom:-parseInt(G.marginBottom,10)},border:{left:parseInt(G.borderLeft,10),top:parseInt(G.borderTop,10),right:parseInt(G.borderRight,10),bottom:parseInt(G.borderBottom,10)}},ee=[{x:N.left,y:N.top},{x:N.left+N.width,y:N.top},{x:N.left+N.width,y:N.top+N.height},{x:N.left,y:N.top+N.height}],W=q(ee,H.border),Ce=q(W,H.padding),K=q(ee,H.margin);return{content:Ce,padding:W,border:ee,margin:K,width:N.width,height:N.height};function q(Z,ie){return[{x:Z[0].x+ie.left,y:Z[0].y+ie.top},{x:Z[1].x-ie.right,y:Z[1].y+ie.top},{x:Z[2].x-ie.right,y:Z[2].y-ie.bottom},{x:Z[3].x+ie.left,y:Z[3].y-ie.bottom}]}});if(!A)return null;let S=await this.#o();if(!S)return null;for(let O of["content","padding","border","margin"])for(let N of A[O])N.x+=S.x,N.y+=S.y;return A}async#o(){let A={x:0,y:0},S=this.frame,O;for(;O=S?.parentFrame();){let N={stack:[],error:void 0,hasError:!1};try{let G=Gi(N,await S.frameElement(),!1);if(!G)throw new Error("Unsupported frame type");let H=await G.evaluate(ee=>{if(ee.getClientRects().length===0)return null;let W=ee.getBoundingClientRect(),Ce=window.getComputedStyle(ee);return{left:W.left+parseInt(Ce.paddingLeft,10)+parseInt(Ce.borderLeftWidth,10),top:W.top+parseInt(Ce.paddingTop,10)+parseInt(Ce.borderTopWidth,10)}});if(!H)return null;A.x+=H.left,A.y+=H.top,S=O}catch(G){N.error=G,N.hasError=!0}finally{Wi(N)}}return A}async screenshot(A={}){let{scrollIntoView:S=!0,clip:O}=A,N=this.frame.page();S&&await this.scrollIntoViewIfNeeded();let G=await this.#c(),[H,ee]=await this.evaluate(()=>{if(!window.visualViewport)throw new Error("window.visualViewport is not supported.");return[window.visualViewport.pageLeft,window.visualViewport.pageTop]});return G.x+=H,G.y+=ee,O&&(G.x+=O.x,G.y+=O.y,G.height=O.height,G.width=O.width),await N.screenshot({...A,clip:G})}async#c(){let A=await this.boundingBox();return R(A,"Node is either not visible or not an HTMLElement"),R(A.width!==0,"Node has 0 width."),R(A.height!==0,"Node has 0 height."),A}async assertConnectedElement(){let A=await this.evaluate(async S=>{if(!S.isConnected)return"Node is detached from document";if(S.nodeType!==Node.ELEMENT_NODE)return"Node is not of type HTMLElement"});if(A)throw new Error(A)}async scrollIntoViewIfNeeded(){await this.isIntersectingViewport({threshold:1})||await this.scrollIntoView()}async isIntersectingViewport(A={}){let S={stack:[],error:void 0,hasError:!1};try{await this.assertConnectedElement();let O=await this.#l();return await(Gi(S,O&&await O.#u(),!1)??this).evaluate(async(G,H)=>{let ee=await new Promise(W=>{let Ce=new IntersectionObserver(K=>{W(K[0].intersectionRatio),Ce.disconnect()});Ce.observe(G)});return H===1?ee===1:ee>H},A.threshold??0)}catch(O){S.error=O,S.hasError=!0}finally{Wi(S)}}async scrollIntoView(){await this.assertConnectedElement(),await this.evaluate(async A=>{A.scrollIntoView({block:"center",inline:"center",behavior:"instant"})})}asLocator(){return Nt.createFromHandle(this.frame,this)}async#l(){return await this.evaluate(A=>A instanceof SVGElement)?this:null}async#u(){return await this.evaluateHandle(A=>A instanceof SVGSVGElement?A:A.ownerSVGElement)}}})();l(t3,"intersectBoundingBox")});async function Ra(r,e,t){e.objectId&&await r.send("Runtime.releaseObject",{objectId:e.objectId}).catch(a=>{t?.(B.error)?.(a)})}var a3,r3,Fr,Hr=I(()=>{Mr();oe();da();za();a3=function(r,e,t){for(var a=arguments.length>2,i=0;i<e.length;i++)t=a?e[i].call(r,t):e[i].call(r);return a?t:void 0},r3=function(r,e,t,a,i,n){function o(b){if(b!==void 0&&typeof b!="function")throw new TypeError("Function expected");return b}l(o,"accept");for(var s=a.kind,c=s==="getter"?"get":s==="setter"?"set":"value",h=!e&&r?a.static?r:r.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,a.name):{}),p,f=!1,u=t.length-1;u>=0;u--){var m={};for(var g in a)m[g]=g==="access"?{}:a[g];for(var g in a.access)m.access[g]=a.access[g];m.addInitializer=function(b){if(f)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(b||null))};var w=(0,t[u])(s==="accessor"?{get:d.get,set:d.set}:d[c],m);if(s==="accessor"){if(w===void 0)continue;if(w===null||typeof w!="object")throw new TypeError("Object expected");(p=o(w.get))&&(d.get=p),(p=o(w.set))&&(d.set=p),(p=o(w.init))&&i.unshift(p)}else(p=o(w))&&(s==="field"?i.unshift(p):d[c]=p)}h&&Object.defineProperty(h,a.name,d),f=!0},Fr=(()=>{let r=Et,e=[],t;return class extends r{static{l(this,"CdpJSHandle")}static{let i=typeof Symbol=="function"&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;t=[te()],r3(this,null,t,{kind:"method",name:"getProperties",static:!1,private:!1,access:{has:l(n=>"getProperties"in n,"has"),get:l(n=>n.getProperties,"get")},metadata:i},null,e),i&&Object.defineProperty(this,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i})}#e=(a3(this,e),!1);#t;#a;#r;constructor(i,n,o){super(o),this.#a=i,this.#t=n,this.#r=o}get disposed(){return this.#e}get realm(){return this.#a}get client(){return this.realm.environment.client}async jsonValue(){if(!this.#t.objectId)return Ft(this.#t);let i=await this.evaluate(n=>n);if(i===void 0)throw new Error("Could not serialize referenced object");return i}asElement(){return null}async dispose(){this.#e||(this.#e=!0,await Ra(this.client,this.#t,this.#r))}toString(){return this.#t.objectId?"JSHandle@"+(this.#t.subtype||this.#t.type):"JSHandle:"+Ft(this.#t)}get id(){return this.#t.objectId}remoteObject(){return this.#t}async getProperties(){if(!this.#t.objectId)return await super.getProperties();let i=await this.client.send("Runtime.getProperties",{objectId:this.#t.objectId,ownProperties:!0}),n=new Map;for(let o of i.result)!o.enumerable||!o.value||n.set(o.name,this.#a.createCdpHandle(o.value));return n}}})();l(Ra,"releaseObject")});var i3,Jn,n3,Yn,Ks=I(()=>{$n();oe();Ut();Me();xr();da();Hr();i3=function(r,e,t){for(var a=arguments.length>2,i=0;i<e.length;i++)t=a?e[i].call(r,t):e[i].call(r);return a?t:void 0},Jn=function(r,e,t,a,i,n){function o(b){if(b!==void 0&&typeof b!="function")throw new TypeError("Function expected");return b}l(o,"accept");for(var s=a.kind,c=s==="getter"?"get":s==="setter"?"set":"value",h=!e&&r?a.static?r:r.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,a.name):{}),p,f=!1,u=t.length-1;u>=0;u--){var m={};for(var g in a)m[g]=g==="access"?{}:a[g];for(var g in a.access)m.access[g]=a.access[g];m.addInitializer=function(b){if(f)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(b||null))};var w=(0,t[u])(s==="accessor"?{get:d.get,set:d.set}:d[c],m);if(s==="accessor"){if(w===void 0)continue;if(w===null||typeof w!="object")throw new TypeError("Object expected");(p=o(w.get))&&(d.get=p),(p=o(w.set))&&(d.set=p),(p=o(w.init))&&i.unshift(p)}else(p=o(w))&&(s==="field"?i.unshift(p):d[c]=p)}h&&Object.defineProperty(h,a.name,d),f=!0},n3=new Set(["StaticText","InlineTextBox"]),Yn=(()=>{let r=qn,e=[],t,a,i,n;return class extends r{static{l(this,"CdpElementHandle")}static{let s=typeof Symbol=="function"&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;t=[te()],a=[te(),se],i=[te(),se],n=[te()],Jn(this,null,t,{kind:"method",name:"contentFrame",static:!1,private:!1,access:{has:l(c=>"contentFrame"in c,"has"),get:l(c=>c.contentFrame,"get")},metadata:s},null,e),Jn(this,null,a,{kind:"method",name:"scrollIntoView",static:!1,private:!1,access:{has:l(c=>"scrollIntoView"in c,"has"),get:l(c=>c.scrollIntoView,"get")},metadata:s},null,e),Jn(this,null,i,{kind:"method",name:"uploadFile",static:!1,private:!1,access:{has:l(c=>"uploadFile"in c,"has"),get:l(c=>c.uploadFile,"get")},metadata:s},null,e),Jn(this,null,n,{kind:"method",name:"autofill",static:!1,private:!1,access:{has:l(c=>"autofill"in c,"has"),get:l(c=>c.autofill,"get")},metadata:s},null,e),s&&Object.defineProperty(this,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:s})}#e=i3(this,e);#t;constructor(s,c,h){super(new Fr(s,c,h),h),this.#t=h}get realm(){return this.handle.realm}get client(){return this.handle.client}remoteObject(){return this.handle.remoteObject()}get#a(){return this.frame._frameManager}get frame(){return this.realm.environment}async contentFrame(){let s=await this.client.send("DOM.describeNode",{objectId:this.id});return typeof s.node.frameId!="string"?null:this.#a.frame(s.node.frameId)}async scrollIntoView(){await this.assertConnectedElement();try{await this.client.send("DOM.scrollIntoViewIfNeeded",{objectId:this.id})}catch(s){this.#t?.(B.error)?.(s),await super.scrollIntoView()}}async uploadFile(...s){let c=await this.evaluate(p=>p.multiple);R(s.length<=1||c,"Multiple file uploads only work with <input type=file multiple>");let h=Pe.value.path;if(h&&(s=s.map(p=>h.win32.isAbsolute(p)||h.posix.isAbsolute(p)?p:h.resolve(p))),s.length===0){await this.evaluate(p=>{p.files=new DataTransfer().files,p.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),p.dispatchEvent(new Event("change",{bubbles:!0}))});return}let{node:{backendNodeId:d}}=await this.client.send("DOM.describeNode",{objectId:this.id});await this.client.send("DOM.setFileInputFiles",{objectId:this.id,files:s,backendNodeId:d})}async autofill(s){let h=(await this.client.send("DOM.describeNode",{objectId:this.handle.id})).node.backendNodeId,d=this.frame._id;await this.client.send("Autofill.trigger",{fieldId:h,frameId:d,card:s.creditCard,address:s.address})}async*queryAXTree(s,c){let{nodes:h}=await this.client.send("Accessibility.queryAXTree",{objectId:this.id,accessibleName:s,role:c}),d=h.filter(p=>!(p.ignored||!p.role||n3.has(p.role.value)));return yield*wt.map(d,p=>this.realm.adoptBackendNode(p.backendDOMNodeId))}async backendNodeId(){if(this.#e)return this.#e;let{node:s}=await this.client.send("DOM.describeNode",{objectId:this.handle.id});return this.#e=s.backendNodeId,this.#e}}})()});var jc,Dc,Gr,Rc,Os=I(()=>{Ze();Nn();oe();_e();zr();Fn();Le();xr();ye();Ki();zi();Cs();Ks();Hr();za();jc=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},Dc=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),Gr=class r extends U{static{l(this,"ExecutionContext")}static#e;static getOrCreateAriaQuerySelectorBinding(e){return this.#e??=new pa("__ariaQuerySelector",Zt.queryOne,"",e,{ownsArguments:!0,ownsResult:!0})}static#t;static getOrCreateAriaQuerySelectorAllBinding(e){return this.#t??=new pa("__ariaQuerySelectorAll",(async(t,a)=>{let i={stack:[],error:void 0,hasError:!1};try{let n=jc(i,new ue,!1),o=await wt.collect(wt.map(Zt.queryAll(t,a),async s=>n.use(s)));return await t.realm.evaluateHandle((...s)=>s,...o)}catch(n){i.error=n,i.hasError=!0}finally{Dc(i)}}),"",e,{ownsArguments:!0,ownsResult:!0})}#a;#r;#i;#s;#o=new ue;#c;constructor(e,t,a,i){super(void 0,i),this.#a=e,this.#r=a,this.#c=i,this.#i=t.id,t.name&&(this.#s=t.name);let n=this.#o.use(new U(this.#a));n.on("Runtime.bindingCalled",this.#h.bind(this)),n.on("Runtime.executionContextDestroyed",async o=>{o.executionContextId===this.#i&&this[J]()}),n.on("Runtime.executionContextsCleared",async()=>{this[J]()}),n.on("Runtime.consoleAPICalled",this.#m.bind(this)),n.on(ae.Disconnected,()=>{this[J]()})}#l=new Map;#u=new Kt;async#n(e){let t={stack:[],error:void 0,hasError:!1};try{if(this.#l.has(e.name))return;let a=jc(t,await this.#u.acquire(),!1);try{await this.#a.send("Runtime.addBinding",this.#s?{name:Ht+e.name,executionContextName:this.#s}:{name:Ht+e.name,executionContextId:this.#i}),await this.evaluate(Ss,"internal",e.name,Ht),this.#l.set(e.name,e)}catch(i){if(i instanceof Error&&(i.message.includes("Execution context was destroyed")||i.message.includes("Cannot find context with specified id")))return;this.#c?.(B.error)?.(i)}}catch(a){t.error=a,t.hasError=!0}finally{Dc(t)}}async#h(e){if(e.executionContextId!==this.#i)return;let t;try{t=JSON.parse(e.payload)}catch{return}let{type:a,name:i,seq:n,args:o,isTrivial:s}=t;if(a!=="internal"){this.emit("bindingcalled",e);return}if(!this.#l.has(i)){this.emit("bindingcalled",e);return}try{await this.#l.get(i)?.run(this,n,o,s)}catch(c){this.#c?.(B.error)?.(c)}}get id(){return this.#i}#m(e){e.executionContextId===this.#i&&this.emit("consoleapicalled",e)}#p=!1;#d;get puppeteerUtil(){let e=Promise.resolve();return this.#p||(e=Promise.all([this.#f(r.getOrCreateAriaQuerySelectorBinding(this.#c)),this.#f(r.getOrCreateAriaQuerySelectorAllBinding(this.#c))]),this.#p=!0),ma.inject(t=>{this.#d&&this.#d.then(a=>{a.dispose()}),this.#d=e.then(()=>this.evaluateHandle(t))},!this.#d),this.#d}async#f(e){try{await this.#n(e)}catch(t){this.#c?.(B.error)?.(t)}}async evaluate(e,...t){return await this.#w(!0,e,...t)}async evaluateHandle(e,...t){return await this.#w(!1,e,...t)}async#w(e,t,...a){let i=Sn(bn(t)?.toString()??it.INTERNAL_URL);if(ut(t)){let f=this.#i,u=t,m=Ai.test(u)?u:`${u}
${i}
`,{exceptionDetails:g,result:w}=await this.#a.send("Runtime.evaluate",{expression:m,contextId:f,returnByValue:e,awaitPromise:!0,userGesture:!0}).catch(Rc);if(g)throw ks(g);return e?Ft(w):this.#r.createCdpHandle(w)}let n=St(t),o=Ai.test(n)?n:`${n}
${i}
`,s;try{s=this.#a.send("Runtime.callFunctionOn",{functionDeclaration:o,executionContextId:this.#i,arguments:a.some(f=>f instanceof Qe)?await Promise.all(a.map(f=>d(this,f))):a.map(f=>p(this,f)),returnByValue:e,awaitPromise:!0,userGesture:!0})}catch(f){throw f instanceof TypeError&&f.message.startsWith("Converting circular structure to JSON")&&(f.message+=" Recursive objects are not allowed."),f}let{exceptionDetails:c,result:h}=await s.catch(Rc);if(c)throw ks(c);if(e)return Ft(h);return this.#r.createCdpHandle(h);async function d(f,u){return u instanceof Qe&&(u=await u.get(f)),p(f,u)}function p(f,u){if(typeof u=="bigint")return{unserializableValue:`${u.toString()}n`};if(Object.is(u,-0))return{unserializableValue:"-0"};if(Object.is(u,1/0))return{unserializableValue:"Infinity"};if(Object.is(u,-1/0))return{unserializableValue:"-Infinity"};if(Object.is(u,NaN))return{unserializableValue:"NaN"};let m=u&&(u instanceof Fr||u instanceof Yn)?u:null;if(m){if(m.realm!==f.#r)throw new Error("JSHandles can be evaluated only in the context they were created!");if(m.disposed)throw new Error("JSHandle is disposed!");return m.remoteObject().unserializableValue?{unserializableValue:m.remoteObject().unserializableValue}:m.remoteObject().objectId?{objectId:m.remoteObject().objectId}:{value:m.remoteObject().value}}return{value:u}}}[J](){this.#o.dispose(),this.emit("disposed",void 0),super[J]()}},Rc=l(r=>{if(r.message.includes("Object reference chain is too long"))return{result:{type:"undefined"}};if(r.message.includes("Object couldn't be returned by value"))return{result:{type:"undefined"}};throw r.message.endsWith("Cannot find context with specified id")||r.message.endsWith("Inspected target navigated or closed")?new Error("Execution context was destroyed, most likely because of a navigation."):r},"rewriteError")});var tt,Qt,Wr=I(()=>{tt=Symbol("mainWorld"),Qt=Symbol("puppeteerWorld")});function Xn(r){if(r instanceof Headers){let e={};return r.forEach((t,a)=>{let i=e[a];i===void 0?e[a]=t:Array.isArray(i)?i.push(t):e[a]=[i,t]}),e}return r}function Ui(r){return Object.fromEntries(Object.entries(Xn(r)).map(([e,t])=>{let a=Array.isArray(t)?t.join(", "):t;if(/[\r\n]/.test(e)||/[\r\n]/.test(a))throw new Error(`Invalid header: CRLF characters are not allowed in header names or values (header: "${e}").`);return[e,a]}))}function Vi(r){let e=[];for(let t of Object.keys(r)){let a=r[t];if(a!==void 0)if(Array.isArray(a))for(let i of a)e.push({name:t,value:i+""});else e.push({name:t,value:a+""})}return e}function Ur(r,e){if(r.originalMessage.includes("Invalid header")||r.originalMessage.includes("Unsafe header")||r.originalMessage.includes('Expected "header"')||r.originalMessage.includes("invalid argument"))throw r;e?.(B.error)?.(r)}var Kc,Ka,Oe,Zn,o3,qi=I(()=>{oe();Le();Me();na();l(Xn,"normalizeHeadersInput");l(Ui,"headersInputToRecord");Kc=0,Ka=class{static{l(this,"HTTPRequest")}_interceptionId;_failureText=null;_response=null;_fromMemoryCache=!1;_redirectChain=[];interception={enabled:!1,handled:!1,handlers:[],resolutionState:{action:Oe.None},requestOverrides:{},response:null,abortReason:null,payloadPriorities:{}};constructor(){}continueRequestOverrides(){return this.interception.requestOverrides}responseForRequest(){return this.interception.response}abortErrorReason(){return this.interception.abortReason}interceptResolutionState(){return this.interception.enabled?this.interception.handled?{action:Oe.AlreadyHandled}:{...this.interception.resolutionState}:{action:Oe.Disabled}}isInterceptResolutionHandled(){return this.interception.handled}enqueueInterceptAction(e){this.interception.handlers.push(e)}async finalizeInterceptions(){await this.interception.handlers.reduce((t,a)=>t.then(a),Promise.resolve()),this.interception.handlers=[];let{action:e}=this.interceptResolutionState();switch(e){case"abort":return await this._abort(this.interception.abortReason);case"respond":if(this.interception.response===null)throw new Error("Response is missing for the interception");return await this._respond(this.interception.response);case"continue":return await this._continue(this.interception.requestOverrides)}}async asFetchRequest(){let e=this.method(),t=new Headers;for(let[i,n]of Object.entries(this.headers()))i.startsWith(":")||t.append(i,n);let a=null;return e!=="GET"&&e!=="HEAD"&&this.hasPostData()&&(a=await this.content()??null),new Request(this.url(),{method:e,headers:t,body:a})}verifyInterception(){R(this.interception.enabled,"Request Interception is not enabled!"),R(!this.interception.handled,"Request is already handled!")}claimInterceptionPayload(e,t){let a=this.interception.payloadPriorities[e];return a!==void 0&&t<a?!1:(this.interception.payloadPriorities[e]=t,!0)}async continue(e={},t){if(this.verifyInterception(),!this.canBeIntercepted())return;let{headers:a,...i}=e,n={...i,...a&&{headers:Ui(a)}};if(t===void 0)return await this._continue(n);if(this.claimInterceptionPayload("continue",t)&&(this.interception.requestOverrides=n),this.interception.resolutionState.priority===void 0||t>this.interception.resolutionState.priority){this.interception.resolutionState={action:Oe.Continue,priority:t};return}if(t===this.interception.resolutionState.priority){if(this.interception.resolutionState.action==="abort"||this.interception.resolutionState.action==="respond")return;this.interception.resolutionState.action=Oe.Continue}}async respond(e,t){if(this.verifyInterception(),!this.canBeIntercepted())return;let a={...e,headers:e.headers instanceof Headers?Xn(e.headers):e.headers};if(t===void 0)return await this._respond(a);if(this.claimInterceptionPayload("respond",t)&&(this.interception.response=a),this.interception.resolutionState.priority===void 0||t>this.interception.resolutionState.priority){this.interception.resolutionState={action:Oe.Respond,priority:t};return}if(t===this.interception.resolutionState.priority){if(this.interception.resolutionState.action==="abort")return;this.interception.resolutionState.action=Oe.Respond}}async abort(e="failed",t){if(this.verifyInterception(),!this.canBeIntercepted())return;let a=o3[e];if(R(a,"Unknown error code: "+e),t===void 0)return await this._abort(a);if(this.claimInterceptionPayload("abort",t)&&(this.interception.abortReason=a),this.interception.resolutionState.priority===void 0||t>=this.interception.resolutionState.priority){this.interception.resolutionState={action:Oe.Abort,priority:t};return}}static getResponse(e){let t=ut(e)?new TextEncoder().encode(e):e;return{contentLength:t.byteLength,base64:us(t)}}};(function(r){r.Abort="abort",r.Respond="respond",r.Continue="continue",r.Disabled="disabled",r.None="none",r.AlreadyHandled="already-handled"})(Oe||(Oe={}));l(Vi,"headersArray");Zn={100:"Continue",101:"Switching Protocols",102:"Processing",103:"Early Hints",200:"OK",201:"Created",202:"Accepted",203:"Non-Authoritative Information",204:"No Content",205:"Reset Content",206:"Partial Content",207:"Multi-Status",208:"Already Reported",226:"IM Used",300:"Multiple Choices",301:"Moved Permanently",302:"Found",303:"See Other",304:"Not Modified",305:"Use Proxy",306:"Switch Proxy",307:"Temporary Redirect",308:"Permanent Redirect",400:"Bad Request",401:"Unauthorized",402:"Payment Required",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",406:"Not Acceptable",407:"Proxy Authentication Required",408:"Request Timeout",409:"Conflict",410:"Gone",411:"Length Required",412:"Precondition Failed",413:"Payload Too Large",414:"URI Too Long",415:"Unsupported Media Type",416:"Range Not Satisfiable",417:"Expectation Failed",418:"I'm a teapot",421:"Misdirected Request",422:"Unprocessable Entity",423:"Locked",424:"Failed Dependency",425:"Too Early",426:"Upgrade Required",428:"Precondition Required",429:"Too Many Requests",431:"Request Header Fields Too Large",451:"Unavailable For Legal Reasons",500:"Internal Server Error",501:"Not Implemented",502:"Bad Gateway",503:"Service Unavailable",504:"Gateway Timeout",505:"HTTP Version Not Supported",506:"Variant Also Negotiates",507:"Insufficient Storage",508:"Loop Detected",510:"Not Extended",511:"Network Authentication Required"},o3={aborted:"Aborted",accessdenied:"AccessDenied",addressunreachable:"AddressUnreachable",blockedbyclient:"BlockedByClient",blockedbyresponse:"BlockedByResponse",connectionaborted:"ConnectionAborted",connectionclosed:"ConnectionClosed",connectionfailed:"ConnectionFailed",connectionrefused:"ConnectionRefused",connectionreset:"ConnectionReset",internetdisconnected:"InternetDisconnected",namenotresolved:"NameNotResolved",timedout:"TimedOut",failed:"Failed"};l(Ur,"handleError")});var Oa,Ns=I(()=>{qi();oe();na();Oa=class extends Ka{static{l(this,"CdpHTTPRequest")}id;#e;#t;#a;#r;#i;#s;#o=!1;#c;#l;#u=!1;#n={};#h;#m;#p;#d=null;#f;get client(){return this.#e}set client(e){this.#e=e}get _fetchClient(){return this.#t}set _fetchClient(e){this.#t=e}constructor(e,t,a,i,n,o,s,c,h=e){super(),this.#p=c,this.#e=e,this.#t=h,this.id=o.requestId,this.#a=o.requestId===o.loaderId&&o.type==="Document",this._interceptionId=i,this.#r=o.request.url+(o.request.urlFragment??""),this.#i=(o.type||"other").toLowerCase(),this.#s=o.request.method,o.request.postDataEntries&&o.request.postDataEntries.length>0?(this.#u=o.request.postDataEntries.every(d=>!!d.bytes),this.#l=Mi(o.request.postDataEntries.map(d=>d.bytes?ct(d.bytes,!0):null).filter(d=>d!==null)),this.#c=new TextDecoder().decode(this.#l)):this.#c=o.request.postData,this.#o=o.request.hasPostData??!1,this.#h=t,this.#f=a,this._redirectChain=s,this.#m=o.initiator,this.interception.enabled=n,this.updateHeaders(o.request.headers)}updateHeaders(e){for(let[t,a]of Object.entries(e))this.#n[t.toLowerCase()]=a}url(){return this.#r}resourceType(){return this.#i}method(){return this.#s}postData(){return this.#c}hasPostData(){return this.#o}async fetchPostData(){let e=await this.content();if(e!==void 0)return new TextDecoder().decode(e)}async content(){if(this._interceptionId!==void 0&&this.interception.enabled&&!this.isInterceptResolutionHandled()&&this.#u)return this.#l;try{let e=await this.#e.send("Network.getRequestPostData",{requestId:this.id});return ct(e.postData,e.base64Encoded)}catch(e){this.#p?.(B.error)?.(e);return}}headers(){return structuredClone(this.#n)}response(){return this._response}page(){return this.#h?.page()??null}worker(){return this.#f}frame(){return this.#h}isNavigationRequest(){return this.#a}initiator(){return this.#m}redirectChain(){return this._redirectChain.slice()}failure(){return this._failureText?{errorText:this._failureText}:null}canBeIntercepted(){return!this.url().startsWith("data:")&&!this._fromMemoryCache&&!!this._interceptionId}async _continue(e={}){let{url:t,method:a,postData:i,headers:n}=e;this.interception.handled=!0,this.#d={action:Oe.Continue,overrides:e};let o=i!==void 0?Zl(i):void 0;if(this._interceptionId===void 0)throw new Error("HTTPRequest is missing _interceptionId needed for Fetch.continueRequest");await this.#t.send("Fetch.continueRequest",{requestId:this._interceptionId,url:t,method:a,postData:o,headers:n?Vi(n):void 0}).catch(s=>(this.interception.handled=!1,Ur(s,this.#p)))}async _respond(e){this.interception.handled=!0,this.#d={action:Oe.Respond,response:e};let t;e.body&&(t=Ka.getResponse(e.body));let a={};if(e.headers)for(let[n,o]of Object.entries(e.headers))o!==void 0&&(a[n.toLowerCase()]=Array.isArray(o)?o.map(s=>String(s)):String(o));e.contentType&&(a["content-type"]=e.contentType),t?.contentLength&&!("content-length"in a)&&(a["content-length"]=String(t.contentLength));let i=e.status||200;if(this._interceptionId===void 0)throw new Error("HTTPRequest is missing _interceptionId needed for Fetch.fulfillRequest");await this.#t.send("Fetch.fulfillRequest",{requestId:this._interceptionId,responseCode:i,responsePhrase:Zn[i]??"Unknown",responseHeaders:Vi(a),body:t?.base64}).catch(n=>(this.interception.handled=!1,Ur(n,this.#p)))}async _abort(e){if(this.interception.handled=!0,this.#d={action:Oe.Abort,errorReason:e},this._interceptionId===void 0)throw new Error("HTTPRequest is missing _interceptionId needed for Fetch.failRequest");await this.#t.send("Fetch.failRequest",{requestId:this._interceptionId,errorReason:e||"Failed"}).catch(t=>Ur(t,this.#p))}get _continueOverrides(){return this.#d?.action===Oe.Continue?this.#d.overrides:{}}async _replayInterception(){switch(this.#d?.action){case Oe.Continue:return await this._continue(this.#d.overrides);case Oe.Respond:return await this._respond(this.#d.response);case Oe.Abort:return await this._abort(this.#d.errorReason)}}}});var Vr,Fs=I(()=>{Vr=class{static{l(this,"HTTPResponse")}constructor(){}ok(){let e=this.status();return e===0||e>=200&&e<=299}async buffer(){let e=await this.content();return Buffer.from(e)}async text(){let e=await this.content();return new TextDecoder("utf-8",{fatal:!0}).decode(e)}async json(){let e=await this.text();return JSON.parse(e)}async asFetchResponse(){let e=new Headers;for(let[n,o]of Object.entries(this.headers()))if(n==="set-cookie")for(let s of o.split(`
`)){let c=s.trim();c&&e.append(n,c)}else e.append(n,o);let t=this.status(),i=t===101||t===204||t===205||t===304?null:await this.content();return new Response(i,{status:t,statusText:this.statusText(),headers:e})}}});var qr,Hs=I(()=>{qr=class{static{l(this,"SecurityDetails")}#e;#t;#a;#r;#i;#s;constructor(e){this.#e=e.subjectName,this.#t=e.issuer,this.#a=e.validFrom,this.#r=e.validTo,this.#i=e.protocol,this.#s=e.sanList}issuer(){return this.#t}validFrom(){return this.#a}validTo(){return this.#r}protocol(){return this.#i}subjectName(){return this.#e}subjectAlternativeNames(){return this.#s}}});function Qn(r,e){return e.includes(`
`)?e.split(`
`).map(t=>t.trim()).filter(Boolean).join(r==="set-cookie"?`
 `:", "):e}var Gs=I(()=>{l(Qn,"normalizeHeaderValue")});async function Oc(r,e){let t,a=[],i=l(u=>{a?a.push(u):u()},"run"),n=l(u=>{if(u.requestId!==e||!u.data)return;let m=ct(u.data,!0);i(()=>{t.enqueue(m)})},"onDataReceived"),o=l(u=>{u.requestId===e&&(h(),i(()=>{t.close()}))},"onLoadingFinished"),s=l(u=>{u.requestId===e&&(h(),i(()=>{t.error(new Error(`Loading failed: ${u.errorText}`))}))},"onLoadingFailed"),c=l(()=>{h(),i(()=>{t.error(new Se("Session closed."))})},"onDisconnected"),h=l(()=>{r.off("Network.dataReceived",n),r.off("Network.loadingFinished",o),r.off("Network.loadingFailed",s),r.off(ae.Disconnected,c)},"cleanup"),d=new ReadableStream({start(u){t=u},cancel(){h()}});r.on("Network.dataReceived",n),r.on("Network.loadingFinished",o),r.on("Network.loadingFailed",s),r.on(ae.Disconnected,c);let p;try{({bufferedData:p}=await r.send("Network.streamResourceContent",{requestId:e}))}catch(u){throw h(),u}p&&t.enqueue(ct(p,!0));let f=a;a=null;for(let u of f)u();return d}var Nc=I(()=>{Ze();Ie();na();l(Oc,"createResponseBodyStream")});var $i,Fc=I(()=>{Fs();Ie();Hs();Xe();na();Gs();Nc();$i=class extends Vr{static{l(this,"CdpHTTPResponse")}#e;#t=null;#a=Y.create();#r;#i;#s;#o;#c;#l={};#u;#n;#h=0;constructor(e,t,a){super(),this.#e=e,this.#r={ip:t.remoteIPAddress,port:t.remotePort},this.#s=this.#m(a)||t.statusText,this.#o=!!t.fromDiskCache,this.#c=!!t.fromServiceWorker,this.#i=a?a.statusCode:t.status;let i=a?a.headers:t.headers;for(let[n,o]of Object.entries(i)){let s=n.toLowerCase();this.#l[s]=Qn(s,o)}this.#u=t.securityDetails?new qr(t.securityDetails):null,this.#n=t.timing||null,this._setEncodedDataLength(t.encodedDataLength)}#m(e){if(!e||!e.headersText)return;let t=e.headersText.split("\r",1)[0];if(!t||t.length>1e3)return;let a=t.match(/[^ ]* [^ ]* (.*)/);if(!a)return;let i=a[1];if(i)return i}_setEncodedDataLength(e){e>=0&&(this.#h=e)}_resolveBody(e){return e?this.#a.reject(e):this.#a.resolve()}remoteAddress(){return this.#r}url(){return this.#e.url()}status(){return this.#i}statusText(){return this.#s}headers(){return this.#l}securityDetails(){return this.#u}timing(){return this.#n}encodedDataLength(){return this.#h}content(){return this.#t||(this.#t=this.#a.valueOrThrow().then(async()=>{try{let e=await this.#e.client.send("Network.getResponseBody",{requestId:this.#e.id});return ct(e.body,e.base64Encoded)}catch(e){throw e instanceof mt&&e.originalMessage==="No resource with given identifier found"?new mt("Could not load response body for this request. This might happen if the request is a preflight request."):e}})),this.#t}async stream(){if(this.#a.finished())return await this.#p();try{return await Oc(this.#e.client,this.#e.id)}catch(e){if(e instanceof mt&&e.originalMessage.includes("already finished loading"))return await this.#p();throw e}}async#p(){let e=await this.content();return new ReadableStream({start(t){t.enqueue(e),t.close()}})}request(){return this.#e}fromCache(){return this.#o||this.#e._fromMemoryCache}fromServiceWorker(){return this.#c}frame(){return this.#e.frame()}}});var eo,Hc=I(()=>{Ze();Ns();eo=class{static{l(this,"NetworkEventManager")}#e=new Map;#t=new Map;#a=new Map;#r=new Map;#i=new Map;#s=new Map;#o=new Map;forget(e){this.#e.delete(e),this.#t.delete(e),this.#r.delete(e),this.#o.delete(e),this.#s.delete(e),this.#i.delete(e)}requestIdsForClient(e){let t=new Set;for(let[a,i]of this.#a)i.client===e&&t.add(a);for(let[a,i]of this.#e)i.client===e&&t.add(a);for(let[a,i]of this.#s)i.some(n=>n.client===e)&&t.add(a);return t}requestExtraInfo(e){return this.#r.has(e)||this.#r.set(e,[]),this.#r.get(e)}responseExtraInfo(e){return this.#i.has(e)||this.#i.set(e,[]),this.#i.get(e)}queuedRedirectInfo(e){return this.#s.has(e)||this.#s.set(e,[]),this.#s.get(e)}queueRedirectInfo(e,t){this.queuedRedirectInfo(e).push(t)}takeQueuedRedirectInfo(e){return this.queuedRedirectInfo(e).shift()}inFlightRequestsCount(){let e=0;for(let t of this.#a.values())t.response()||e++;return e}storeRequestWillBeSent(e,t,a){this.#e.set(e,{event:t,client:a})}getRequestWillBeSent(e){return this.#e.get(e)}forgetRequestWillBeSent(e){this.#e.delete(e)}getRequestPaused(e){return this.#t.get(e)}forgetRequestPaused(e){this.#t.delete(e)}storeRequestPaused(e,t,a){this.#t.set(e,{event:t,client:a})}getRequest(e){return this.#a.get(e)}storeRequest(e,t){this.#a.set(e,t)}forgetRequest(e){this.#a.delete(e)}storeLoadingFailedBeforeRequest(e,t,a){let i=this.#e.get(e);i&&(i.loadingFailed={event:t,client:a})}getQueuedEventGroup(e){return this.#o.get(e)}queueEventGroup(e,t){this.#o.set(e,t)}forgetQueuedEventGroup(e){this.#o.delete(e)}printState(){function e(t,a){return a instanceof Map?{dataType:"Map",value:Array.from(a.entries())}:a instanceof sa?a.id():a instanceof Oa?{dataType:"CdpHTTPRequest",value:`${a.id}: ${a.url()}`}:a}l(e,"replacer"),console.log("httpRequestsMap",JSON.stringify(this.#a,e,2)),console.log("requestWillBeSentMap",JSON.stringify(this.#e,e,2)),console.log("requestWillBeSentMap",JSON.stringify(this.#i,e,2)),console.log("requestWillBeSentMap",JSON.stringify(this.#t,e,2))}}});var $r,Ws=I(()=>{Ze();qi();oe();_e();Cr();Le();Me();ye();et();Ba();Ns();Fc();Hc();$r=class extends U{static{l(this,"NetworkManager")}#e;#t=new eo;#a;#r=null;#i=new Set;#s=!1;#o;#c;#l;#u;#n;#h;#m;#p=!1;#d=[["Fetch.requestPaused",this.#_],["Fetch.authRequired",this.#k],["Network.requestWillBeSent",this.#L],["Network.requestWillBeSentExtraInfo",this.#F],["Network.requestServedFromCache",this.#H],["Network.responseReceived",this.#O],["Network.loadingFinished",this.#U],["Network.loadingFailed",this.#V],["Network.responseReceivedExtraInfo",this.#W],[ae.Disconnected,this.#b]];#f=new Map;#w;#g;constructor(e,t=!0,a){super(void 0,a),this.#e=e,this.#w=t??!0,this.#g=a}#y(e){return ge(e)&&(Tt(e)||e.message.includes("Not supported")||e.message.includes("wasn't found"))}async addClient(e){if(!this.#w||this.#f.has(e))return;let t=new ue;this.#f.set(e,t);let a=t.use(new U(e));for(let[i,n]of this.#d)a.on(i,o=>n.bind(this)(e,o));try{await Promise.all([e.send("Network.enable"),this.#S(e),this.#C(e),this.#T(e),this.#E(e),this.#x(e)])}catch(i){if(this.#y(i))return;throw i}}async#b(e){if(this.#f.get(e)?.dispose(),this.#f.delete(e),!!this.#e.worker(e))for(let t of this.#t.requestIdsForClient(e))e.connection()?._closed?(this.#t.forgetRequest(t),this.#t.forget(t)):this.#P(t)}#P(e){let t=this.#t.getRequest(e);if(!t){this.#t.forget(e);return}t._failureText="net::ERR_ABORTED",this.#j(t,!0),this.emit(pe.RequestFailed,t)}async authenticate(e){this.#r=e;let t=this.#s||!!this.#r;t!==this.#o&&(this.#o=t,await this.#v(this.#E.bind(this)))}async setExtraHTTPHeaders(e){let t={};for(let[a,i]of Object.entries(Ui(e)))R(ut(i),`Expected value of header "${a}" to be String, but "${typeof i}" is found.`),t[a.toLowerCase()]=i;this.#a=t,await this.#v(this.#S.bind(this))}async#S(e){if(this.#a!==void 0)try{await e.send("Network.setExtraHTTPHeaders",{headers:this.#a})}catch(t){if(this.#y(t))return;throw t}}extraHTTPHeaders(){return Object.assign({},this.#a)}inFlightRequestsCount(){return this.#t.inFlightRequestsCount()}async setOfflineMode(e){this.#l||(this.#l={offline:!1,upload:-1,download:-1,latency:0}),this.#l.offline=e,await this.#v(this.#C.bind(this))}async emulateNetworkConditions(e){this.#l||(this.#l={offline:e?.offline??!1,upload:-1,download:-1,latency:0}),this.#l.upload=e?.upload??-1,this.#l.download=e?.download??-1,this.#l.latency=e?.latency??0,this.#l.offline=e?.offline??!1,await this.#v(this.#C.bind(this))}async#v(e){await Promise.all(Array.from(this.#f.keys()).map(t=>e(t)))}async#C(e){if(this.#l!==void 0){if(e.connection()?.rejectEmulateNetworkConditionsCalls)throw new Error("Cannot reset network conditions: rule-based emulation is enabled.");try{await e.send("Network.overrideNetworkState",{offline:this.#l.offline,latency:this.#l.latency,uploadThroughput:this.#l.upload,downloadThroughput:this.#l.download}),await e.send("Network.emulateNetworkConditionsByRule",{matchedNetworkConditions:[{urlPattern:"",offline:this.#l.offline,latency:this.#l.latency,downloadThroughput:this.#l.download,uploadThroughput:this.#l.upload}]})}catch(t){if(this.#y(t))return;throw t}}}async setUserAgent(e,t,a){this.#u=e,this.#n=t,this.#h=a,await this.#v(this.#x.bind(this))}async setAcceptLanguage(e){this.#m=e,await this.#v(this.#x.bind(this))}async#x(e){let t=this.#u===void 0&&this.#n===void 0&&this.#m===void 0&&this.#h===void 0;if(t&&!this.#p)return;let a=this.#u??await this.#e.browser().userAgent();if(a!==void 0)try{await e.send("Network.setUserAgentOverride",{userAgent:a,acceptLanguage:this.#m,userAgentMetadata:this.#n,platform:this.#h}),this.#p=!t}catch(i){if(this.#y(i))return;throw i}}async setCacheEnabled(e){this.#c=!e,await this.#v(this.#T.bind(this))}async setRequestInterception(e){this.#s=e;let t=this.#s||!!this.#r;t!==this.#o&&(this.#o=t,await this.#v(this.#E.bind(this)))}async#E(e){if(this.#o!==void 0){this.#c===void 0&&(this.#c=!1);try{this.#o?await Promise.all([this.#T(e),e.send("Fetch.enable",{handleAuthRequests:!0,patterns:[{urlPattern:"*"}]})]):await Promise.all([this.#T(e),e.send("Fetch.disable")])}catch(t){if(this.#y(t))return;throw t}}}async#T(e){if(this.#c!==void 0)try{await e.send("Network.setCacheDisabled",{cacheDisabled:this.#c})}catch(t){if(this.#y(t))return;throw t}}#L(e,t){if(this.#s&&!t.request.url.startsWith("data:")){let{requestId:a}=t,i=this.#t.getRequestWillBeSent(a);i&&t.redirectResponse&&this.#M(i.client,i.event,void 0),this.#t.storeRequestWillBeSent(a,t,e);let n=this.#t.getRequestPaused(a);if(n){let{event:o,client:s}=n;this.#I(t,o),this.#M(e,t,o.requestId,s),this.#t.forgetRequestPaused(a)}return}this.#M(e,t,void 0)}#k(e,t){let a="Default";this.#i.has(t.requestId)?a="CancelAuth":this.#r&&(a="ProvideCredentials",this.#i.add(t.requestId));let{username:i,password:n}=this.#r||{username:void 0,password:void 0};e.send("Fetch.continueWithAuth",{requestId:t.requestId,authChallengeResponse:{response:a,username:i,password:n}}).catch(o=>{this.#g?.(B.error)?.(o)})}#_(e,t){!this.#s&&this.#o&&e.send("Fetch.continueRequest",{requestId:t.requestId}).catch(c=>{this.#g?.(B.error)?.(c)});let{networkId:a,requestId:i}=t;if(!a){this.#B(e,t);return}let n=this.#t.getRequestWillBeSent(a);if(!n){let c=this.#t.getRequest(a);if(c&&this.#A(c,t)){this.#z(e,c,i);return}this.#t.storeRequestPaused(a,t,e);return}let{event:o,client:s}=n;if(o.request.url!==t.request.url||o.request.method!==t.request.method){this.#M(s,o,void 0),this.#t.storeRequestPaused(a,t,e);return}this.#I(o,t),this.#M(s,o,i,e)}#A(e,t){if(t.redirectedRequestId||e.response())return!1;let a=e._continueOverrides,i=t.request.url+(t.request.urlFragment??""),n=i===e.url()||i===a.url||t.request.url===a.url,o=t.request.method===e.method()||t.request.method===a.method;return n&&o}#z(e,t,a){t._interceptionId=a,t._fetchClient=e,this.#s&&t._replayInterception().catch(i=>{this.#g?.(B.error)?.(i)})}#I(e,t){e.request.headers={...e.request.headers,...t.request.headers}}#B(e,t){let a=t.frameId?this.#e.frame(t.frameId):null,i=this.#e.worker(e),n=new Oa(e,a,i,t.requestId,this.#s,t,[],this.#g);this.emit(pe.Request,n),n.finalizeInterceptions()}#M(e,t,a,i=e,n=!1){let o=this.#t.getRequestWillBeSent(t.requestId),s=o?.event===t?o.loadingFailed:void 0;o?.event===t&&this.#t.forgetRequestWillBeSent(t.requestId);let c=[];if(t.redirectResponse){let m=null;if(t.redirectHasExtraInfo&&(m=this.#t.responseExtraInfo(t.requestId).shift(),!m)){this.#t.queueRedirectInfo(t.requestId,{event:t,fetchRequestId:a,client:e,fetchClient:i});return}let g=this.#t.getRequest(t.requestId);if(g){this.#G(e,g,t.redirectResponse,m),c=g._redirectChain;let w=this.#t.requestExtraInfo(t.requestId).shift();w&&g.updateHeaders(w.headers)}}let h=t.frameId?this.#e.frame(t.frameId):null,d=this.#e.worker(e),p=new Oa(e,h,d,a,this.#s,t,c,this.#g,i),f=this.#t.requestExtraInfo(t.requestId).shift();f&&p.updateHeaders(f.headers),p._fromMemoryCache=n,this.#t.storeRequest(t.requestId,p),this.emit(pe.Request,p);let u=p.finalizeInterceptions();s&&u.finally(()=>{this.#D(s.client,s.event)})}#F(e,t){let a=this.#t.getRequest(t.requestId);a?a.updateHeaders(t.headers):this.#t.requestExtraInfo(t.requestId).push(t)}#H(e,t){let a=this.#t.getRequestWillBeSent(t.requestId),i=this.#t.getRequest(t.requestId);if(i&&(i._fromMemoryCache=!0),!i&&a&&(this.#M(e,a.event,void 0,e,!0),i=this.#t.getRequest(t.requestId)),!i){this.#g?.(B.error)?.(new Error(`Request ${t.requestId} was served from cache but we could not find the corresponding request object`));return}this.emit(pe.RequestServedFromCache,i)}#G(e,t,a,i){let n=new $i(t,a,i);t._response=n,t._redirectChain.push(t),n._resolveBody(new Error("Response body is unavailable for redirect responses")),this.#j(t,!1),this.emit(pe.Response,n),this.emit(pe.RequestFinished,t)}#K(e,t,a){let i=this.#t.getRequest(t.requestId);if(!i)return;this.#t.responseExtraInfo(t.requestId).length&&this.#g?.(B.error)?.(new Error("Unexpected extraInfo events for request "+t.requestId)),t.response.fromDiskCache&&(a=null);let o=new $i(i,t.response,a);i._response=o,this.emit(pe.Response,o)}#O(e,t){let a=this.#t.getRequest(t.requestId),i=null;if(a&&!a._fromMemoryCache&&t.hasExtraInfo&&(i=this.#t.responseExtraInfo(t.requestId).shift(),!i)){this.#t.queueEventGroup(t.requestId,{responseReceivedEvent:t});return}this.#K(e,t,i)}#W(e,t){let a=this.#t.takeQueuedRedirectInfo(t.requestId);if(a){this.#t.responseExtraInfo(t.requestId).push(t),this.#M(a.client,a.event,a.fetchRequestId,a.fetchClient);return}let i=this.#t.getQueuedEventGroup(t.requestId);if(i){this.#t.forgetQueuedEventGroup(t.requestId),this.#K(e,i.responseReceivedEvent,t),i.loadingFinishedEvent&&this.#N(e,i.loadingFinishedEvent),i.loadingFailedEvent&&this.#D(e,i.loadingFailedEvent);return}this.#t.responseExtraInfo(t.requestId).push(t)}#j(e,t){e.response()?._resolveBody();let a=e.id,i=e._interceptionId;this.#t.forgetRequest(a),i!==void 0&&this.#i.delete(i),t&&this.#t.forget(a)}#U(e,t){let a=this.#t.getQueuedEventGroup(t.requestId);a?a.loadingFinishedEvent=t:this.#N(e,t)}#N(e,t){let a=this.#t.getRequest(t.requestId);a&&(this.#R(e,a),a.response()?._setEncodedDataLength(t.encodedDataLength),this.#j(a,!0),this.emit(pe.RequestFinished,a))}#V(e,t){let a=this.#t.getQueuedEventGroup(t.requestId);a?a.loadingFailedEvent=t:this.#D(e,t)}#D(e,t){let a=this.#t.getRequest(t.requestId);if(!a){this.#s&&this.#t.storeLoadingFailedBeforeRequest(t.requestId,t,e);return}this.#R(e,a),a._failureText=t.errorText||t.blockedReason||null,this.#j(a,!0),this.emit(pe.RequestFailed,a)}#R(e,t){e!==t.client&&(t.client=e)}}});var s3,l3,ba,to=I(()=>{Ze();_a();Sr();oe();Ie();_e();Cr();Bi();Xe();Os();ao();Wr();Hr();Ws();za();s3=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},l3=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),ba=class extends ua{static{l(this,"CdpWebWorker")}#e;#t;#a;#r;#i;#s;#o;#c=new Y;get internalEmitter(){return this.#o}constructor(e,t,a,i,n,o=()=>!1){super(t.url()),this.#a=t._targetId,this.#t=e,this.#i=i,this.#s=o,this.#r=t,this.#e=new ea(this,new Ot,tt,i),this.#o=new U(void 0,i),this.#t.once("Runtime.executionContextCreated",async c=>{this.#e.setContext(new Gr(e,c.context,this.#e,i))}),this.#t.once("Inspector.workerScriptLoaded",()=>{this.#c.resolve()}),this.#e.emitter.on("consoleapicalled",async c=>{try{let h=c.args.map(u=>this.#e.createCdpHandle(u)),d=this.#o.listenerCount(Te.Console)===0,p=this.listenerCount(Te.Console)===0;if(d&&p){for(let u of h)u.dispose().catch(m=>this.#i?.(B.error)?.(m));return}let f=xn(c,h,this.#a,void 0,this);this.#o.emit(Te.Console,f),p||this.emit(Te.Console,f)}catch(h){this.#i?.(B.error)?.(h)}}),this.#t.on("Runtime.exceptionThrown",c=>{a(c),this.#h(c)}),this.#t.once(ae.Disconnected,()=>{this.#c.reject(new Se("Worker was closed before its script finished loading")),this.#e.dispose()});let s=n??this.#l(t,i);s.addClient(this.#t).catch(c=>this.#i?.(B.error)?.(c)),this.#n(s),this.#t.send("Runtime.enable").catch(c=>this.#i?.(B.error)?.(c))}#l(e,t){return new $r({frame:l(()=>null,"frame"),worker:l(a=>a===this.#t?this:null,"worker"),browser:l(()=>e.browser(),"browser")},e.browser().isNetworkEnabled(),t)}#u(e){return e.worker()===this}#n(e){let t=new U(e);t.on(pe.Request,a=>{this.#u(a)&&this.emit(Te.Request,a)}),t.on(pe.RequestServedFromCache,a=>{this.#u(a)&&this.emit(Te.RequestServedFromCache,a)}),t.on(pe.Response,a=>{this.#u(a.request())&&this.emit(Te.Response,a)}),t.on(pe.RequestFailed,a=>{this.#u(a)&&this.emit(Te.RequestFailed,a)}),t.on(pe.RequestFinished,a=>{this.#u(a)&&this.emit(Te.RequestFinished,a)}),this.#t.once(ae.Disconnected,()=>{t.removeAllListeners()})}#h(e){let t={stack:[],error:void 0,hasError:!1};try{let a=e.exceptionDetails;if(this.listenerCount(Te.Exception)===0&&!this.#s()){a.exception&&Ra(this.#t,a.exception,this.#i);return}let i=s3(t,a.exception?.objectId?this.#e.createCdpHandle(a.exception):void 0,!1),n=Ln(a,i);this.#o.emit(Te.Exception,n),this.emit(Te.Exception,n)}catch(a){t.error=a,t.hasError=!0}finally{l3(t)}}mainRealm(){return this.#e}get client(){return this.#t}async close(){switch(this.#r.type()){case xe.SERVICE_WORKER:case xe.SHARED_WORKER:await this.#r.close();break;default:await this.#e.evaluate(()=>{self.close()})}}async evaluate(e,...t){return await this.#c.valueOrThrow(),await super.evaluate(e,...t)}async evaluateHandle(e,...t){return await this.#c.valueOrThrow(),await super.evaluateHandle(e,...t)}}});var ea,ao=I(()=>{It();Ds();_e();Le();ye();Ks();Hr();to();ea=class extends Nr{static{l(this,"IsolatedWorld")}#e;#t=new U;#a;#r;#i;#s;constructor(e,t,a,i){super(t),this.#i=e,this.#a=a,this.#s=i}get environment(){return this.#i}get client(){return this.#i.client}get emitter(){return this.#t}setContext(e){this.#e?.[J](),e.once("disposed",this.#o.bind(this)),e.on("consoleapicalled",this.#c.bind(this)),e.on("bindingcalled",this.#l.bind(this)),this.#e=e,this.#t.emit("context",e),this.taskManager.rerunAll()}#o(){this.#e=void 0,"clearDocumentHandle"in this.#i&&this.#i.clearDocumentHandle()}#c(e){this.#t.emit("consoleapicalled",e)}#l(e){this.#t.emit("bindingcalled",e)}hasContext(){return!!this.#e}get context(){return this.#e}#u(){if(this.disposed)throw new Error(`Execution context is not available in detached frame or worker "${this.environment.url()}" (are you trying to evaluate?)`);return this.#e}async#n(){let e=new Error("Execution context was destroyed");return await Be(Ee(this.#t,"context").pipe(qe(Ee(this.#t,"disposed").pipe(Re(()=>{throw e})),$e(this.timeoutSettings.timeout()))))}async evaluateHandle(e,...t){e=ve(this.evaluateHandle.name,e);let a=this.#u();return a||(a=await this.#n()),await a.evaluateHandle(e,...t)}async evaluate(e,...t){e=ve(this.evaluate.name,e);let a=this.#u();return a||(a=await this.#n()),await a.evaluate(e,...t)}async adoptBackendNode(e){let t=this.#u();t||(t=await this.#n());let{object:a}=await this.client.send("DOM.resolveNode",{backendNodeId:e,executionContextId:t.id});return this.createCdpHandle(a)}async adoptHandle(e){if(e.realm===this)return await e.evaluateHandle(a=>a);let t=await this.client.send("DOM.describeNode",{objectId:e.id});return await this.adoptBackendNode(t.node.backendNodeId)}async transferHandle(e){if(e.realm===this||e.remoteObject().objectId===void 0)return e;let t=await this.client.send("DOM.describeNode",{objectId:e.remoteObject().objectId}),a=await this.adoptBackendNode(t.node.backendNodeId);return await e.dispose(),a}createCdpHandle(e){return e.subtype==="node"?new Yn(this,e,this.#s):new Fr(this,e,this.#s)}[J](){this.#e?.[J](),this.#t.emit("disposed",void 0),this.#t.removeAllListeners(),super[J]()}get origin(){return this.#r}set origin(e){this.#r=e}setWorldId(e){this.#a=e}extension(){if(this.#i instanceof ba)throw new Error("Unable to get extension from Realm");return typeof this.#a!="string"?null:this.#i._frameManager.page().browser()._extension(this.#a)??null}}});var c3,Jr,Gc=I(()=>{Rr();_e();Cr();Me();Xe();ye();Hi();c3=new Map([["load","load"],["domcontentloaded","DOMContentLoaded"],["networkidle0","networkIdle"],["networkidle2","networkAlmostIdle"]]),Jr=class{static{l(this,"LifecycleWatcher")}#e;#t;#a;#r=null;#i=new ue;#s;#o;#c=Y.create();#l=Y.create();#u=Y.create();#n=new Error("LifecycleWatcher terminated");#h;#m;#p;constructor(e,t,a,i,n){Array.isArray(a)?a=a.slice():typeof a=="string"&&(a=[a]),this.#s=t._loaderId,this.#e=a.map(d=>{let p=c3.get(d);return R(p,"Unknown value for options.waitUntil: "+d),p}),this.#t=t,this.#a=i,this.#i.use(new U(t._frameManager)).on(Ae.LifecycleEvent,this.#S.bind(this));let s=this.#i.use(new U(t));s.on(je.FrameNavigatedWithinDocument,this.#y.bind(this)),s.on(je.FrameNavigated,this.#b.bind(this)),s.on(je.FrameSwapped,this.#P.bind(this)),s.on(je.FrameSwappedByActivation,this.#P.bind(this)),s.on(je.FrameDetached,this.#g.bind(this)),this.#i.use(new U(t.page())).once("error",d=>{this.#o.resolve(d)});let h=this.#i.use(new U(e));if(h.on(pe.Request,this.#d.bind(this)),h.on(pe.Response,this.#w.bind(this)),h.on(pe.RequestFailed,this.#f.bind(this)),this.#o=Y.create({timeout:this.#a,message:`Navigation timeout of ${this.#a} ms exceeded`}),n){let d=l(()=>{n.reason instanceof Error&&(n.reason.cause=this.#n),this.#o.reject(n.reason)},"onAbort");n.aborted?d():(n.addEventListener("abort",d,{once:!0}),this.#i.defer(()=>{n.removeEventListener("abort",d)}))}this.#S()}#d(e){e.frame()!==this.#t||!e.isNavigationRequest()||(this.#r=e,this.#p?.resolve(),this.#p=Y.create(),e.response()!==null&&this.#p?.resolve())}#f(e){this.#r?.id===e.id&&this.#p?.resolve()}#w(e){this.#r?.id===e.request().id&&this.#p?.resolve()}#g(e){if(this.#t===e){this.#n.message="Navigating frame was detached",this.#o.resolve(this.#n);return}this.#S()}async navigationResponse(){return await this.#p?.valueOrThrow(),this.#r?this.#r.response():null}sameDocumentNavigationPromise(){return this.#c.valueOrThrow()}newDocumentNavigationPromise(){return this.#u.valueOrThrow()}lifecyclePromise(){return this.#l.valueOrThrow()}terminationPromise(){return this.#o.valueOrThrow()}#y(){this.#h=!0,this.#S()}#b(e){if(e==="BackForwardCacheRestore")return this.#P();this.#S()}#P(){this.#m=!0,this.#S()}#S(){if(!e(this.#t,this.#e))return;this.#l.resolve(),this.#h&&this.#c.resolve(void 0),(this.#m||this.#t._loaderId!==this.#s)&&this.#u.resolve(void 0);function e(t,a){for(let i of a)if(!t._lifecycleEvents.has(i))return!1;for(let i of t.childFrames())if(i._hasStartedLoading&&!e(i,a))return!1;return!0}l(e,"checkLifecycle")}dispose(){this.#i.dispose(),this.#n.cause=new Error("LifecycleWatcher disposed"),this.#o.resolve(this.#n)}}});function h3(r){return r.replaceAll(/-./g,e=>e[1].toUpperCase())}var u3,Na,Ji,Us=I(()=>{It();Rr();oe();Ie();Le();Xe();ye();et();Ic();Hi();ao();Wr();Gc();za();u3=function(r,e,t){for(var a=arguments.length>2,i=0;i<e.length;i++)t=a?e[i].call(r,t):e[i].call(r);return a?t:void 0},Na=function(r,e,t,a,i,n){function o(b){if(b!==void 0&&typeof b!="function")throw new TypeError("Function expected");return b}l(o,"accept");for(var s=a.kind,c=s==="getter"?"get":s==="setter"?"set":"value",h=!e&&r?a.static?r:r.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,a.name):{}),p,f=!1,u=t.length-1;u>=0;u--){var m={};for(var g in a)m[g]=g==="access"?{}:a[g];for(var g in a.access)m.access[g]=a.access[g];m.addInitializer=function(b){if(f)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(b||null))};var w=(0,t[u])(s==="accessor"?{get:d.get,set:d.set}:d[c],m);if(s==="accessor"){if(w===void 0)continue;if(w===null||typeof w!="object")throw new TypeError("Object expected");(p=o(w.get))&&(d.get=p),(p=o(w.set))&&(d.set=p),(p=o(w.init))&&i.unshift(p)}else(p=o(w))&&(s==="field"?i.unshift(p):d[c]=p)}h&&Object.defineProperty(h,a.name,d),f=!0},Ji=(()=>{let r=Un,e=[],t,a,i,n,o,s,c;return class extends r{static{l(this,"CdpFrame")}static{let d=typeof Symbol=="function"&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;Na(this,null,t,{kind:"method",name:"goto",static:!1,private:!1,access:{has:l(p=>"goto"in p,"has"),get:l(p=>p.goto,"get")},metadata:d},null,e),Na(this,null,a,{kind:"method",name:"waitForNavigation",static:!1,private:!1,access:{has:l(p=>"waitForNavigation"in p,"has"),get:l(p=>p.waitForNavigation,"get")},metadata:d},null,e),Na(this,null,i,{kind:"method",name:"setContent",static:!1,private:!1,access:{has:l(p=>"setContent"in p,"has"),get:l(p=>p.setContent,"get")},metadata:d},null,e),Na(this,null,n,{kind:"method",name:"addPreloadScript",static:!1,private:!1,access:{has:l(p=>"addPreloadScript"in p,"has"),get:l(p=>p.addPreloadScript,"get")},metadata:d},null,e),Na(this,null,o,{kind:"method",name:"addExposedFunctionBinding",static:!1,private:!1,access:{has:l(p=>"addExposedFunctionBinding"in p,"has"),get:l(p=>p.addExposedFunctionBinding,"get")},metadata:d},null,e),Na(this,null,s,{kind:"method",name:"removeExposedFunctionBinding",static:!1,private:!1,access:{has:l(p=>"removeExposedFunctionBinding"in p,"has"),get:l(p=>p.removeExposedFunctionBinding,"get")},metadata:d},null,e),Na(this,null,c,{kind:"method",name:"waitForDevicePrompt",static:!1,private:!1,access:{has:l(p=>"waitForDevicePrompt"in p,"has"),get:l(p=>p.waitForDevicePrompt,"get")},metadata:d},null,e),d&&Object.defineProperty(this,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:d})}#e=(u3(this,e),"");#t=!1;#a;_frameManager;_loaderId="";_lifecycleEvents=new Set;_id;_parentId;accessibility;worlds;extensionWorlds={};#r;constructor(d,p,f,u,m){super(m),this._frameManager=d,this.#e="",this._id=p,this._parentId=f,this.#t=!1,this.#a=u,this.#r=m,this._loaderId="",this.worlds={[tt]:new ea(this,this._frameManager.timeoutSettings,tt,m),[Qt]:new ea(this,this._frameManager.timeoutSettings,Qt,m)},this.accessibility=new Vn(this.worlds[tt],p,m),this.on(je.FrameSwappedByActivation,()=>{this._onLoadingStarted(),this._onLoadingStopped()}),this.registerWorldListeners(this.worlds[tt])}registerWorldListeners(d){d.emitter.on("consoleapicalled",p=>{this._frameManager.emit(Ae.ConsoleApiCalled,[d,p])}),d.emitter.on("bindingcalled",p=>{this._frameManager.emit(Ae.BindingCalled,[d,p])})}_client(){return this.#a}updateId(d){this._id=d}updateClient(d){this.#a=d}page(){return this._frameManager.page()}async goto(d,p={}){if(!this.page()._isUrlAllowed(d))throw new Error(`Navigation to ${d} is blocked by blocklist/allowlist rules`);let{referer:f=this._frameManager.networkManager.extraHTTPHeaders().referer,referrerPolicy:u=this._frameManager.networkManager.extraHTTPHeaders()["referer-policy"],waitUntil:m=["load"],timeout:g=this._frameManager.timeoutSettings.navigationTimeout(),signal:w}=p;w?.throwIfAborted();let b=!1,y=new Jr(this._frameManager.networkManager,this,m,g,w);try{let E=await Y.race([P(this.#a,d,f,u?h3(u):void 0,this._id),y.terminationPromise()]);if(E||(E=await Y.race([y.terminationPromise(),b?y.newDocumentNavigationPromise():y.sameDocumentNavigationPromise()])),E)throw E;let x=await Y.race([y.terminationPromise(),y.navigationResponse()]);if(x instanceof Error)throw x;return x??null}finally{y.dispose()}async function P(E,x,_,T,k){try{let C=await E.send("Page.navigate",{url:x,referrer:_,frameId:k,referrerPolicy:T});return b=!!C.loaderId,C.errorText==="net::ERR_HTTP_RESPONSE_CODE_FAILURE"?null:C.errorText?new Error(`${C.errorText} at ${x}`):null}catch(C){if(ge(C))return C;throw C}}l(P,"navigate")}async waitForNavigation(d={}){let{waitUntil:p=["load"],timeout:f=this._frameManager.timeoutSettings.navigationTimeout(),signal:u}=d,m=new Jr(this._frameManager.networkManager,this,p,f,u);try{let g=await Y.race([m.terminationPromise(),...d.ignoreSameDocumentNavigation?[]:[m.sameDocumentNavigationPromise()],m.newDocumentNavigationPromise()]);if(g)throw g;let w=await Y.race([m.terminationPromise(),m.navigationResponse()]);if(w instanceof Error)throw w;return w||null}finally{m.dispose()}}get client(){return this.#a}mainRealm(){return this.worlds[tt]}isolatedRealm(){return this.worlds[Qt]}async setContent(d,p={}){let{waitUntil:f=["load"],timeout:u=this._frameManager.timeoutSettings.navigationTimeout(),signal:m}=p;m?.throwIfAborted(),await Be(ne(this.setFrameContent(d)).pipe(qe(nt(m))));let g=new Jr(this._frameManager.networkManager,this,f,u,m);try{let w=await Y.race([g.terminationPromise(),g.lifecyclePromise()]);if(w)throw w}finally{g.dispose()}}async setFrameContent(d){await this.#a.send("Page.setDocumentContent",{frameId:this._id,html:d})}url(){return this.#e}parentFrame(){return this._frameManager._frameTree.parentFrame(this._id)||null}childFrames(){return this._frameManager._frameTree.childFrames(this._id)}#i(){return this._frameManager._deviceRequestPromptManager(this.#a)}async addPreloadScript(d){let p=this.parentFrame();if(p&&this.#a===p.client||d.getIdForFrame(this))return;let{identifier:f}=await this.#a.send("Page.addScriptToEvaluateOnNewDocument",{source:d.source});d.setIdForFrame(this,f)}async addExposedFunctionBinding(d){this!==this._frameManager.mainFrame()&&!this._hasStartedLoading||await Promise.all([this.#a.send("Runtime.addBinding",{name:Ht+d.name}),this.evaluate(d.initSource).catch(p=>{this.#r?.(B.error)?.(p)})])}async removeExposedFunctionBinding(d){this!==this._frameManager.mainFrame()&&!this._hasStartedLoading||await Promise.all([this.#a.send("Runtime.removeBinding",{name:Ht+d.name}),this.evaluate(p=>{globalThis[p]=void 0},d.name).catch(p=>{this.#r?.(B.error)?.(p)})])}async waitForDevicePrompt(d={}){return await this.#i().waitForDevicePrompt(d)}_navigated(d){this._name=d.name,this.#e=`${d.url}${d.urlFragment||""}`}_navigatedWithinDocument(d){this.#e=d}_onLifecycleEvent(d,p){p==="init"&&(this._loaderId=d,this._lifecycleEvents.clear()),this._lifecycleEvents.add(p)}_onLoadingStopped(){this._lifecycleEvents.add("DOMContentLoaded"),this._lifecycleEvents.add("load")}_onLoadingStarted(){this._hasStartedLoading=!0}get detached(){return this.#t}[(t=[fe],a=[fe],i=[fe],n=[fe],o=[fe],s=[fe],c=[fe],J)](){if(!this.#t){this.#t=!0,this.worlds[tt][J](),this.worlds[Qt][J]();for(let d of Object.values(this.extensionWorlds))d[J]();super[J]()}}exposeFunction(){throw new rt}async frameElement(){let d=this.parentFrame();if(!d)return null;let{backendNodeId:p}=await d.client.send("DOM.getFrameOwner",{frameId:this._id});return await d.mainRealm().adoptBackendNode(p)}extensionRealms(){return Object.values(this.extensionWorlds)}}})();l(h3,"referrerPolicyToProtocol")});var ro,Wc=I(()=>{ro=class{static{l(this,"CdpIssue")}#e;#t;constructor(e){this.#e=e.code,this.#t=e.details}get code(){return this.#e}get details(){return this.#t}}});var io,Uc=I(()=>{io=class{static{l(this,"CdpPreloadScript")}#e;#t;#a=new WeakMap;constructor(e,t,a){this.#e=t,this.#t=a,this.#a.set(e,t)}get id(){return this.#e}get source(){return this.#t}getIdForFrame(e){return this.#a.get(e)}setIdForFrame(e,t){this.#a.set(e,t)}}});var Yr,Vs=I(()=>{Yr=class{static{l(this,"DeviceRequestPrompt")}devices=[]}});var qs,no,Vc=I(()=>{Vs();_e();Me();Xe();ye();qs=class extends Yr{static{l(this,"CdpDeviceRequestPrompt")}#e;#t;#a;#r=!1;#i=new Set;#s=new ue;constructor(e,t,a){super(),this.#e=e,this.#t=t,this.#a=a.id,this.#s.use(new U(this.#e)).on("DeviceAccess.deviceRequestPrompted",this.#o.bind(this)),this.#o(a)}#o(e){if(e.id===this.#a)for(let t of e.devices){if(this.devices.some(i=>i.id===t.id))continue;let a={id:t.id,name:t.name};this.devices.push(a);for(let i of this.#i)i.filter(a)&&i.promise.resolve(a)}}async waitForDevice(e,t={}){t.signal?.throwIfAborted();for(let o of this.devices)if(e(o))return o;let{timeout:a=this.#t.timeout()}=t,i=Y.create({message:`Waiting for \`DeviceRequestPromptDevice\` failed: ${a}ms exceeded`,timeout:a});t.signal&&t.signal.addEventListener("abort",()=>{i.reject(t.signal?.reason)},{once:!0});let n={filter:e,promise:i};this.#i.add(n);try{return await i.valueOrThrow()}finally{this.#i.delete(n)}}async select(e){R(this.devices.includes(e),"Cannot select unknown device!"),R(!this.#r,"Cannot select DeviceRequestPrompt which is already handled!"),this.#s.dispose(),this.#r=!0,await this.#e.send("DeviceAccess.selectPrompt",{id:this.#a,deviceId:e.id})}async cancel(){R(!this.#r,"Cannot cancel DeviceRequestPrompt which is already handled!"),this.#s.dispose(),this.#r=!0,await this.#e.send("DeviceAccess.cancelPrompt",{id:this.#a})}},no=class{static{l(this,"CdpDeviceRequestPromptManager")}#e;#t;#a=new Set;constructor(e,t){this.#e=e,this.#t=t,this.#e.on("DeviceAccess.deviceRequestPrompted",a=>{this.#r(a)}),this.#e.on("Target.detachedFromTarget",()=>{this.#e=null})}async waitForDevicePrompt(e={}){R(this.#e!==null,"Cannot wait for device prompt through detached session!"),e.signal?.throwIfAborted();let t=this.#a.size===0,a;t&&(a=this.#e.send("DeviceAccess.enable"));let{timeout:i=this.#t.timeout()}=e,n=Y.create({message:`Waiting for \`DeviceRequestPrompt\` failed: ${i}ms exceeded`,timeout:i});e.signal&&e.signal.addEventListener("abort",()=>{n.reject(e.signal?.reason)},{once:!0}),this.#a.add(n);try{let[o]=await Promise.all([n.valueOrThrow(),a]);return o}finally{this.#a.delete(n)}}#r(e){if(!this.#a.size)return;R(this.#e!==null);let t=new qs(this.#e,this.#t,e);for(let a of this.#a)a.resolve(t);this.#a.clear()}}});var oo,qc=I(()=>{Xe();oo=class{static{l(this,"FrameTree")}#e=new Map;#t=new Map;#a=new Map;#r;#i=!1;#s=new Map;getMainFrame(){return this.#r}getById(e){return this.#e.get(e)}waitForFrame(e){let t=this.getById(e);if(t)return Promise.resolve(t);let a=Y.create();return(this.#s.get(e)||new Set).add(a),a.valueOrThrow()}frames(){return Array.from(this.#e.values())}addFrame(e){this.#e.set(e._id,e),e._parentId?(this.#t.set(e._id,e._parentId),this.#a.has(e._parentId)||this.#a.set(e._parentId,new Set),this.#a.get(e._parentId).add(e._id)):(!this.#r||this.#i)&&(this.#r=e,this.#i=!1),this.#s.get(e._id)?.forEach(t=>t.resolve(e))}removeFrame(e){this.#e.delete(e._id),this.#t.delete(e._id),e._parentId?this.#a.get(e._parentId)?.delete(e._id):this.#i=!0}childFrames(e){let t=this.#a.get(e);return t?Array.from(t).map(a=>this.getById(a)).filter(a=>a!==void 0):[]}parentFrame(e){let t=this.#t.get(e);return t?this.getById(t):void 0}}});var d3,p3,$c,so,Jc=I(()=>{Ze();Rr();oe();_e();Le();Me();Xe();ye();et();Wc();Uc();Ba();Vc();Os();Us();Hi();qc();ao();Wr();Ws();d3=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},p3=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),$c="chrome-extension://",so=class extends U{static{l(this,"FrameManager")}#e;#t;#a;#r=new Set;#i;#s=new Map;#o=new Set;#c;_frameTree=new oo;#l=new WeakMap;#u=new WeakMap;#n;#h;get timeoutSettings(){return this.#a}get networkManager(){return this.#t}get client(){return this.#i}constructor(e,t,a,i){super(void 0,i),this.#i=e,this.#e=t,this.#c={...t._inputVisualization()},this.#t=new $r(this,t.browser().isNetworkEnabled(),i),this.#a=a,this.#h=i,this.setupEventListeners(this.#i),e.once(ae.Disconnected,()=>{this.#m(e).catch(n=>{this.#h?.(B.error)?.(n)})})}async#m(e){let t={stack:[],error:void 0,hasError:!1};try{let a=this._frameTree.getMainFrame();if(!a||this.#i!==e)return;if(!this.#e.browser().connected||this.#e.isClosed()){this.#M(a);return}for(let c of a.childFrames())this.#M(c);let i=Y.create(),n=d3(t,new ue,!1),o=n.use(new U(a)),s=n.use(new U(this.#e));o.once(je.FrameSwappedByActivation,()=>{i.resolve()}),s.once("close",()=>{i.reject(new Error("Page closed"))});try{await i.valueOrThrow()}catch{this.#M(a)}}catch(a){t.error=a,t.hasError=!0}finally{p3(t)}}async swapFrameTree(e){this.#i=e;let t=this._frameTree.getMainFrame();t&&(this.#p(e).add(this.#i.target()._targetId),this._frameTree.removeFrame(t),t.updateId(this.#i.target()._targetId),this._frameTree.addFrame(t),t.updateClient(e)),this.setupEventListeners(e),e.once(ae.Disconnected,()=>{this.#m(e).catch(a=>{this.#h?.(B.error)?.(a)})}),await this.initialize(e,t),await this.#t.addClient(e),t&&t.emit(je.FrameSwappedByActivation,void 0)}async registerSpeculativeSession(e){await this.#t.addClient(e)}setupEventListeners(e){e.on("Page.frameAttached",async t=>{await this.#n?.valueOrThrow(),this.#E(e,t.frameId,t.parentFrameId)}),e.on("Page.frameNavigated",async t=>{this.#p(e).add(t.frame.id),await this.#n?.valueOrThrow(),this.#T(e,t.frame,t.type)}),e.on("Page.navigatedWithinDocument",async t=>{await this.#n?.valueOrThrow(),this.#k(e,t.frameId,t.url)}),e.on("Page.frameDetached",async t=>{await this.#n?.valueOrThrow(),this.#_(e,t.frameId,t.reason)}),e.on("Page.frameStartedLoading",async t=>{await this.#n?.valueOrThrow(),this.#S(e,t.frameId)}),e.on("Page.frameStoppedLoading",async t=>{await this.#n?.valueOrThrow(),this.#v(e,t.frameId)}),e.on("Runtime.executionContextCreated",async t=>{await this.#n?.valueOrThrow(),this.#B(t.context,e)}),e.on("Page.lifecycleEvent",async t=>{await this.#n?.valueOrThrow(),this.#P(e,t)}),e.on("Audits.issueAdded",t=>{this.#e.emit("issue",new ro(t.issue))})}#p(e){let t=this.#l.get(e);return t||(t=new Set,this.#l.set(e,t)),t}#d(e){return this.#i.target()._targetManager().getFrameTarget(e)?._session()}#f(e){let t=e;for(;t;){if(!t._parentId)return this.#i;let a=this.#d(t._id);if(a)return a;t=this.frame(t._parentId)}return e.client}#w(e,t){return this.#f(e)===t}#g(e,t){let a=this.frame(t);return!a||!this.#w(a,e)?null:a}#y(e){e.updateClient(this.#f(e));for(let t of e.childFrames())this.#d(t._id)||this.#y(t)}async initialize(e,t){try{this.#n?.resolve(),this.#n=Y.create(),await Promise.all([this.#t.addClient(e),e.send("Page.enable"),e.send("Page.getFrameTree").then(({frameTree:a})=>{this.#C(e,a),this.#n?.resolve()}),e.send("Page.setLifecycleEventsEnabled",{enabled:!0}),e.send("Runtime.enable").then(()=>this.#L(e,Ti)),...(t?Array.from(this.#s.values()):[]).map(a=>t?.addPreloadScript(a)),...(t?Array.from(this.#o.values()):[]).map(a=>t?.addExposedFunctionBinding(a)),this.#e.browser().isIssuesEnabled()&&e.send("Audits.enable"),this.#c.clicks&&e.send("Page.setInputVisualization",this.#c)])}catch(a){if(this.#n?.resolve(),ge(a)&&Tt(a))return;throw a}}page(){return this.#e}browser(){return this.#e.browser()}worker(e){return this.#e.worker(e)}mainFrame(){let e=this._frameTree.getMainFrame();return R(e,"Requesting main frame too early!"),e}frames(){return Array.from(this._frameTree.frames())}frame(e){return this._frameTree.getById(e)||null}async#b(e){await Promise.all(this.frames().map(async t=>{let a=t._client();try{await e(t)}catch(i){if(a===this.#i||!ge(i)||!Tt(i))throw i}}))}async setInputVisualization(e){this.#c={clicks:e?.clicks??!1};let t=new Set(this.frames().map(a=>a._client()));await Promise.all(Array.from(t).map(async a=>{try{await a.send("Page.setInputVisualization",this.#c)}catch(i){if(a===this.#i||!ge(i)||!Tt(i))throw i}}))}async addExposedFunctionBinding(e){this.#o.add(e),await this.#b(t=>t.addExposedFunctionBinding(e))}async removeExposedFunctionBinding(e){this.#o.delete(e),await this.#b(t=>t.removeExposedFunctionBinding(e))}async evaluateOnNewDocument(e){let{identifier:t}=await this.mainFrame()._client().send("Page.addScriptToEvaluateOnNewDocument",{source:e}),a=new io(this.mainFrame(),t,e);return this.#s.set(t,a),await this.#b(i=>i.addPreloadScript(a)),{identifier:t}}async removeScriptToEvaluateOnNewDocument(e){let t=this.#s.get(e);if(!t)throw new Error(`Script to evaluate on new document with id ${e} not found`);this.#s.delete(e),await Promise.all(this.frames().map(a=>{let i=t.getIdForFrame(a);if(i)return a._client().send("Page.removeScriptToEvaluateOnNewDocument",{identifier:i}).catch(n=>{this.#h?.(B.error)?.(n)})}))}onAttachedToTarget(e){if(e._getTargetInfo().type!=="iframe")return;let t=this.frame(e._getTargetInfo().targetId);t&&t.updateClient(e._session()),this.setupEventListeners(e._session()),this.initialize(e._session(),t).catch(a=>{this.#h?.(B.error)?.(a)})}onDetachedFromTarget(e){if(e._getTargetInfo().type!=="iframe")return;let t=this.frame(e._targetId);t&&this.#y(t)}_deviceRequestPromptManager(e){let t=this.#u.get(e);return t===void 0&&(t=new no(e,this.#a),this.#u.set(e,t)),t}#P(e,t){let a=this.#g(e,t.frameId);a&&(a._onLifecycleEvent(t.loaderId,t.name),this.emit(Ae.LifecycleEvent,a),a.emit(je.LifecycleEvent,void 0))}#S(e,t){let a=this.#g(e,t);a&&a._onLoadingStarted()}#v(e,t){let a=this.#g(e,t);a&&(a._onLoadingStopped(),this.emit(Ae.LifecycleEvent,a),a.emit(je.LifecycleEvent,void 0))}#C(e,t){let a=this.#x(e,t.frame.id,t.frame.parentId);a&&this.#E(e,t.frame.id,a);let i=this.#p(e);if(i.has(t.frame.id)?i.delete(t.frame.id):this.#T(e,t.frame,"Navigation"),!!t.childFrames)for(let n of t.childFrames)this.#C(e,n)}#x(e,t,a){let i=this.#i.target()._targetManager().getFrameTarget(t);return i?._session()===e?i._getTargetInfo().parentFrameId??a:a}#E(e,t,a){let i=this.frame(t);if(i)return;let n=this.frame(a),o=this.#d(t);o!==e&&n&&!this.#w(n,e)||(i=new Ji(this,t,a,o??e,this.#h),this._frameTree.addFrame(i),this.emit(Ae.FrameAttached,i))}async#T(e,t,a){let i=t.id,n=this._frameTree.getById(i),o=!t.parentId;if(!(n?!this.#w(n,e):o&&e!==this.#i)){if(n)for(let s of n.childFrames())this.#M(s);o&&(n?(this._frameTree.removeFrame(n),n._id=i):n=new Ji(this,i,void 0,this.#i,this.#h),this._frameTree.addFrame(n)),n=await this._frameTree.waitForFrame(i),this.#w(n,e)&&(n._navigated(t),this.emit(Ae.FrameNavigated,n),this.emit(Ae.FrameNavigatedNewDocument,n),n.emit(je.FrameNavigated,a))}}async#L(e,t){let a=`${e.id()}:${t}`;this.#r.has(a)||(await e.send("Page.addScriptToEvaluateOnNewDocument",{source:`//# sourceURL=${it.INTERNAL_URL}`,worldName:t}),await Promise.all(this.frames().filter(i=>i.client===e).map(i=>e.send("Page.createIsolatedWorld",{frameId:i._id,worldName:t,grantUniveralAccess:!0}).catch(n=>{this.#h?.(B.error)?.(n)}))),this.#r.add(a))}#k(e,t,a){let i=this.#g(e,t);i&&(i._navigatedWithinDocument(a),i.emit(je.FrameNavigatedWithinDocument,void 0),this.emit(Ae.FrameNavigated,i),this.emit(Ae.FrameNavigatedWithinDocument,i),i.emit(je.FrameNavigated,"Navigation"))}#_(e,t,a){let i=this.frame(t);if(!i)return;let n=i;for(;n&&!this.#w(n,e);)n=n.parentFrame();if(n)switch(a){case"remove":this.#M(i);break;case"swap":this.emit(Ae.FrameSwapped,i),i.emit(je.FrameSwapped,void 0);break}}#A(e){return e.startsWith($c)}#z(e){if(!e||!this.#A(e))return null;let t=e.substring($c.length),a=t.indexOf("/");return a===-1?t:t.substring(0,a)}#I(e){this.#e.browser()._prefetchExtension(e)}#B(e,t){let a=e.auxData,i=e.origin,n=a&&a.frameId,o=typeof n=="string"?this.frame(n):void 0,s;if(o){if(o.client!==t||!this.#w(o,t))return;if(e.auxData&&e.auxData.isDefault)s=o.worlds[tt];else if(e.name===Ti)s=o.worlds[Qt];else if(this.#A(i)){let h=this.#z(i);if(!h){this.#h?.(B.error)?.("Error while parsing extension id");return}o.extensionWorlds[h]?s=o.extensionWorlds[h]:(s=new ea(o,this.timeoutSettings,h,this.#h),o.extensionWorlds[h]=s,o.registerWorldListeners(s),s.origin=i,s.setWorldId(h),this.#I(h))}}if(!s)return;let c=new Gr(o?.client||this.#i,e,s,this.#h);s.setContext(c)}#M(e){for(let t of e.childFrames())this.#M(t);this._frameTree.removeFrame(e),this.emit(Ae.FrameDetached,e),e.emit(je.FrameDetached,e),e[J]()}}});var Xr,Ne,Zr,Qr,$s=I(()=>{Ie();hr();Xr=class{static{l(this,"Keyboard")}constructor(){}},Ne=Object.freeze({Left:"left",Right:"right",Middle:"middle",Back:"back",Forward:"forward"}),Zr=class{static{l(this,"Mouse")}constructor(){}},Qr=class{static{l(this,"Touchscreen")}idGenerator=Rt();touches=[];constructor(){}removeHandle(e){let t=this.touches.indexOf(e);t!==-1&&this.touches.splice(t,1)}async tap(e,t){await(await this.touchStart(e,t)).end()}async touchMove(e,t){let a=this.touches[0];if(!a)throw new Yt("Must start a new Touch first");return await a.move(e,t)}async touchEnd(){let e=this.touches.shift();if(!e)throw new Yt("Must start a new Touch first");await e.end()}}});var ei,Js=I(()=>{ei=class{static{l(this,"MouseStateTracker")}#e={position:{x:0,y:0},buttons:0};get#t(){return Object.assign({...this.#e},...this.#a)}get position(){return this.#t.position}get buttons(){return this.#t.buttons}#a=[];#r(){let e={};this.#a.push(e);let t=l(()=>{this.#a.splice(this.#a.indexOf(e),1)},"popTransaction");return{update:l(a=>{Object.assign(e,a)},"update"),commit:l(()=>{this.#e={...this.#e,...e},t()},"commit"),rollback:t}}async withTransaction(e){let{update:t,commit:a,rollback:i}=this.#r();try{await e(t),a()}catch(n){throw i(),n}}}});var Yi,Ys=I(()=>{Yi={0:{keyCode:48,key:"0",code:"Digit0"},1:{keyCode:49,key:"1",code:"Digit1"},2:{keyCode:50,key:"2",code:"Digit2"},3:{keyCode:51,key:"3",code:"Digit3"},4:{keyCode:52,key:"4",code:"Digit4"},5:{keyCode:53,key:"5",code:"Digit5"},6:{keyCode:54,key:"6",code:"Digit6"},7:{keyCode:55,key:"7",code:"Digit7"},8:{keyCode:56,key:"8",code:"Digit8"},9:{keyCode:57,key:"9",code:"Digit9"},Power:{key:"Power",code:"Power"},Eject:{key:"Eject",code:"Eject"},Abort:{keyCode:3,code:"Abort",key:"Cancel"},Help:{keyCode:6,code:"Help",key:"Help"},Backspace:{keyCode:8,code:"Backspace",key:"Backspace"},Tab:{keyCode:9,code:"Tab",key:"Tab"},Numpad5:{keyCode:12,shiftKeyCode:101,key:"Clear",code:"Numpad5",shiftKey:"5",location:3},NumpadEnter:{keyCode:13,code:"NumpadEnter",key:"Enter",text:"\r",location:3},Enter:{keyCode:13,code:"Enter",key:"Enter",text:"\r"},"\r":{keyCode:13,code:"Enter",key:"Enter",text:"\r"},"\n":{keyCode:13,code:"Enter",key:"Enter",text:"\r"},ShiftLeft:{keyCode:16,code:"ShiftLeft",key:"Shift",location:1},ShiftRight:{keyCode:16,code:"ShiftRight",key:"Shift",location:2},ControlLeft:{keyCode:17,code:"ControlLeft",key:"Control",location:1},ControlRight:{keyCode:17,code:"ControlRight",key:"Control",location:2},AltLeft:{keyCode:18,code:"AltLeft",key:"Alt",location:1},AltRight:{keyCode:18,code:"AltRight",key:"Alt",location:2},Pause:{keyCode:19,code:"Pause",key:"Pause"},CapsLock:{keyCode:20,code:"CapsLock",key:"CapsLock"},Escape:{keyCode:27,code:"Escape",key:"Escape"},Convert:{keyCode:28,code:"Convert",key:"Convert"},NonConvert:{keyCode:29,code:"NonConvert",key:"NonConvert"},Space:{keyCode:32,code:"Space",key:" "},Numpad9:{keyCode:33,shiftKeyCode:105,key:"PageUp",code:"Numpad9",shiftKey:"9",location:3},PageUp:{keyCode:33,code:"PageUp",key:"PageUp"},Numpad3:{keyCode:34,shiftKeyCode:99,key:"PageDown",code:"Numpad3",shiftKey:"3",location:3},PageDown:{keyCode:34,code:"PageDown",key:"PageDown"},End:{keyCode:35,code:"End",key:"End"},Numpad1:{keyCode:35,shiftKeyCode:97,key:"End",code:"Numpad1",shiftKey:"1",location:3},Home:{keyCode:36,code:"Home",key:"Home"},Numpad7:{keyCode:36,shiftKeyCode:103,key:"Home",code:"Numpad7",shiftKey:"7",location:3},ArrowLeft:{keyCode:37,code:"ArrowLeft",key:"ArrowLeft"},Numpad4:{keyCode:37,shiftKeyCode:100,key:"ArrowLeft",code:"Numpad4",shiftKey:"4",location:3},Numpad8:{keyCode:38,shiftKeyCode:104,key:"ArrowUp",code:"Numpad8",shiftKey:"8",location:3},ArrowUp:{keyCode:38,code:"ArrowUp",key:"ArrowUp"},ArrowRight:{keyCode:39,code:"ArrowRight",key:"ArrowRight"},Numpad6:{keyCode:39,shiftKeyCode:102,key:"ArrowRight",code:"Numpad6",shiftKey:"6",location:3},Numpad2:{keyCode:40,shiftKeyCode:98,key:"ArrowDown",code:"Numpad2",shiftKey:"2",location:3},ArrowDown:{keyCode:40,code:"ArrowDown",key:"ArrowDown"},Select:{keyCode:41,code:"Select",key:"Select"},Open:{keyCode:43,code:"Open",key:"Execute"},PrintScreen:{keyCode:44,code:"PrintScreen",key:"PrintScreen"},Insert:{keyCode:45,code:"Insert",key:"Insert"},Numpad0:{keyCode:45,shiftKeyCode:96,key:"Insert",code:"Numpad0",shiftKey:"0",location:3},Delete:{keyCode:46,code:"Delete",key:"Delete"},NumpadDecimal:{keyCode:46,shiftKeyCode:110,code:"NumpadDecimal",key:"\0",shiftKey:".",location:3},Digit0:{keyCode:48,code:"Digit0",shiftKey:")",key:"0"},Digit1:{keyCode:49,code:"Digit1",shiftKey:"!",key:"1"},Digit2:{keyCode:50,code:"Digit2",shiftKey:"@",key:"2"},Digit3:{keyCode:51,code:"Digit3",shiftKey:"#",key:"3"},Digit4:{keyCode:52,code:"Digit4",shiftKey:"$",key:"4"},Digit5:{keyCode:53,code:"Digit5",shiftKey:"%",key:"5"},Digit6:{keyCode:54,code:"Digit6",shiftKey:"^",key:"6"},Digit7:{keyCode:55,code:"Digit7",shiftKey:"&",key:"7"},Digit8:{keyCode:56,code:"Digit8",shiftKey:"*",key:"8"},Digit9:{keyCode:57,code:"Digit9",shiftKey:"(",key:"9"},KeyA:{keyCode:65,code:"KeyA",shiftKey:"A",key:"a"},KeyB:{keyCode:66,code:"KeyB",shiftKey:"B",key:"b"},KeyC:{keyCode:67,code:"KeyC",shiftKey:"C",key:"c"},KeyD:{keyCode:68,code:"KeyD",shiftKey:"D",key:"d"},KeyE:{keyCode:69,code:"KeyE",shiftKey:"E",key:"e"},KeyF:{keyCode:70,code:"KeyF",shiftKey:"F",key:"f"},KeyG:{keyCode:71,code:"KeyG",shiftKey:"G",key:"g"},KeyH:{keyCode:72,code:"KeyH",shiftKey:"H",key:"h"},KeyI:{keyCode:73,code:"KeyI",shiftKey:"I",key:"i"},KeyJ:{keyCode:74,code:"KeyJ",shiftKey:"J",key:"j"},KeyK:{keyCode:75,code:"KeyK",shiftKey:"K",key:"k"},KeyL:{keyCode:76,code:"KeyL",shiftKey:"L",key:"l"},KeyM:{keyCode:77,code:"KeyM",shiftKey:"M",key:"m"},KeyN:{keyCode:78,code:"KeyN",shiftKey:"N",key:"n"},KeyO:{keyCode:79,code:"KeyO",shiftKey:"O",key:"o"},KeyP:{keyCode:80,code:"KeyP",shiftKey:"P",key:"p"},KeyQ:{keyCode:81,code:"KeyQ",shiftKey:"Q",key:"q"},KeyR:{keyCode:82,code:"KeyR",shiftKey:"R",key:"r"},KeyS:{keyCode:83,code:"KeyS",shiftKey:"S",key:"s"},KeyT:{keyCode:84,code:"KeyT",shiftKey:"T",key:"t"},KeyU:{keyCode:85,code:"KeyU",shiftKey:"U",key:"u"},KeyV:{keyCode:86,code:"KeyV",shiftKey:"V",key:"v"},KeyW:{keyCode:87,code:"KeyW",shiftKey:"W",key:"w"},KeyX:{keyCode:88,code:"KeyX",shiftKey:"X",key:"x"},KeyY:{keyCode:89,code:"KeyY",shiftKey:"Y",key:"y"},KeyZ:{keyCode:90,code:"KeyZ",shiftKey:"Z",key:"z"},MetaLeft:{keyCode:91,code:"MetaLeft",key:"Meta",location:1},MetaRight:{keyCode:92,code:"MetaRight",key:"Meta",location:2},ContextMenu:{keyCode:93,code:"ContextMenu",key:"ContextMenu"},NumpadMultiply:{keyCode:106,code:"NumpadMultiply",key:"*",location:3},NumpadAdd:{keyCode:107,code:"NumpadAdd",key:"+",location:3},NumpadSubtract:{keyCode:109,code:"NumpadSubtract",key:"-",location:3},NumpadDivide:{keyCode:111,code:"NumpadDivide",key:"/",location:3},F1:{keyCode:112,code:"F1",key:"F1"},F2:{keyCode:113,code:"F2",key:"F2"},F3:{keyCode:114,code:"F3",key:"F3"},F4:{keyCode:115,code:"F4",key:"F4"},F5:{keyCode:116,code:"F5",key:"F5"},F6:{keyCode:117,code:"F6",key:"F6"},F7:{keyCode:118,code:"F7",key:"F7"},F8:{keyCode:119,code:"F8",key:"F8"},F9:{keyCode:120,code:"F9",key:"F9"},F10:{keyCode:121,code:"F10",key:"F10"},F11:{keyCode:122,code:"F11",key:"F11"},F12:{keyCode:123,code:"F12",key:"F12"},F13:{keyCode:124,code:"F13",key:"F13"},F14:{keyCode:125,code:"F14",key:"F14"},F15:{keyCode:126,code:"F15",key:"F15"},F16:{keyCode:127,code:"F16",key:"F16"},F17:{keyCode:128,code:"F17",key:"F17"},F18:{keyCode:129,code:"F18",key:"F18"},F19:{keyCode:130,code:"F19",key:"F19"},F20:{keyCode:131,code:"F20",key:"F20"},F21:{keyCode:132,code:"F21",key:"F21"},F22:{keyCode:133,code:"F22",key:"F22"},F23:{keyCode:134,code:"F23",key:"F23"},F24:{keyCode:135,code:"F24",key:"F24"},NumLock:{keyCode:144,code:"NumLock",key:"NumLock"},ScrollLock:{keyCode:145,code:"ScrollLock",key:"ScrollLock"},AudioVolumeMute:{keyCode:173,code:"AudioVolumeMute",key:"AudioVolumeMute"},AudioVolumeDown:{keyCode:174,code:"AudioVolumeDown",key:"AudioVolumeDown"},AudioVolumeUp:{keyCode:175,code:"AudioVolumeUp",key:"AudioVolumeUp"},MediaTrackNext:{keyCode:176,code:"MediaTrackNext",key:"MediaTrackNext"},MediaTrackPrevious:{keyCode:177,code:"MediaTrackPrevious",key:"MediaTrackPrevious"},MediaStop:{keyCode:178,code:"MediaStop",key:"MediaStop"},MediaPlayPause:{keyCode:179,code:"MediaPlayPause",key:"MediaPlayPause"},Semicolon:{keyCode:186,code:"Semicolon",shiftKey:":",key:";"},Equal:{keyCode:187,code:"Equal",shiftKey:"+",key:"="},NumpadEqual:{keyCode:187,code:"NumpadEqual",key:"=",location:3},Comma:{keyCode:188,code:"Comma",shiftKey:"<",key:","},Minus:{keyCode:189,code:"Minus",shiftKey:"_",key:"-"},Period:{keyCode:190,code:"Period",shiftKey:">",key:"."},Slash:{keyCode:191,code:"Slash",shiftKey:"?",key:"/"},Backquote:{keyCode:192,code:"Backquote",shiftKey:"~",key:"`"},BracketLeft:{keyCode:219,code:"BracketLeft",shiftKey:"{",key:"["},Backslash:{keyCode:220,code:"Backslash",shiftKey:"|",key:"\\"},BracketRight:{keyCode:221,code:"BracketRight",shiftKey:"}",key:"]"},Quote:{keyCode:222,code:"Quote",shiftKey:'"',key:"'"},AltGraph:{keyCode:225,code:"AltGraph",key:"AltGraph"},Props:{keyCode:247,code:"Props",key:"CrSel"},Cancel:{keyCode:3,key:"Cancel",code:"Abort"},Clear:{keyCode:12,key:"Clear",code:"Numpad5",location:3},Shift:{keyCode:16,key:"Shift",code:"ShiftLeft",location:1},Control:{keyCode:17,key:"Control",code:"ControlLeft",location:1},Alt:{keyCode:18,key:"Alt",code:"AltLeft",location:1},Accept:{keyCode:30,key:"Accept"},ModeChange:{keyCode:31,key:"ModeChange"}," ":{keyCode:32,key:" ",code:"Space"},Print:{keyCode:42,key:"Print"},Execute:{keyCode:43,key:"Execute",code:"Open"},"\0":{keyCode:46,key:"\0",code:"NumpadDecimal",location:3},a:{keyCode:65,key:"a",code:"KeyA"},b:{keyCode:66,key:"b",code:"KeyB"},c:{keyCode:67,key:"c",code:"KeyC"},d:{keyCode:68,key:"d",code:"KeyD"},e:{keyCode:69,key:"e",code:"KeyE"},f:{keyCode:70,key:"f",code:"KeyF"},g:{keyCode:71,key:"g",code:"KeyG"},h:{keyCode:72,key:"h",code:"KeyH"},i:{keyCode:73,key:"i",code:"KeyI"},j:{keyCode:74,key:"j",code:"KeyJ"},k:{keyCode:75,key:"k",code:"KeyK"},l:{keyCode:76,key:"l",code:"KeyL"},m:{keyCode:77,key:"m",code:"KeyM"},n:{keyCode:78,key:"n",code:"KeyN"},o:{keyCode:79,key:"o",code:"KeyO"},p:{keyCode:80,key:"p",code:"KeyP"},q:{keyCode:81,key:"q",code:"KeyQ"},r:{keyCode:82,key:"r",code:"KeyR"},s:{keyCode:83,key:"s",code:"KeyS"},t:{keyCode:84,key:"t",code:"KeyT"},u:{keyCode:85,key:"u",code:"KeyU"},v:{keyCode:86,key:"v",code:"KeyV"},w:{keyCode:87,key:"w",code:"KeyW"},x:{keyCode:88,key:"x",code:"KeyX"},y:{keyCode:89,key:"y",code:"KeyY"},z:{keyCode:90,key:"z",code:"KeyZ"},Meta:{keyCode:91,key:"Meta",code:"MetaLeft",location:1},"*":{keyCode:106,key:"*",code:"NumpadMultiply",location:3},"+":{keyCode:107,key:"+",code:"NumpadAdd",location:3},"-":{keyCode:109,key:"-",code:"NumpadSubtract",location:3},"/":{keyCode:111,key:"/",code:"NumpadDivide",location:3},";":{keyCode:186,key:";",code:"Semicolon"},"=":{keyCode:187,key:"=",code:"Equal"},",":{keyCode:188,key:",",code:"Comma"},".":{keyCode:190,key:".",code:"Period"},"`":{keyCode:192,key:"`",code:"Backquote"},"[":{keyCode:219,key:"[",code:"BracketLeft"},"\\":{keyCode:220,key:"\\",code:"Backslash"},"]":{keyCode:221,key:"]",code:"BracketRight"},"'":{keyCode:222,key:"'",code:"Quote"},Attn:{keyCode:246,key:"Attn"},CrSel:{keyCode:247,key:"CrSel",code:"Props"},ExSel:{keyCode:248,key:"ExSel"},EraseEof:{keyCode:249,key:"EraseEof"},Play:{keyCode:250,key:"Play"},ZoomOut:{keyCode:251,key:"ZoomOut"},")":{keyCode:48,key:")",code:"Digit0"},"!":{keyCode:49,key:"!",code:"Digit1"},"@":{keyCode:50,key:"@",code:"Digit2"},"#":{keyCode:51,key:"#",code:"Digit3"},$:{keyCode:52,key:"$",code:"Digit4"},"%":{keyCode:53,key:"%",code:"Digit5"},"^":{keyCode:54,key:"^",code:"Digit6"},"&":{keyCode:55,key:"&",code:"Digit7"},"(":{keyCode:57,key:"(",code:"Digit9"},A:{keyCode:65,key:"A",code:"KeyA"},B:{keyCode:66,key:"B",code:"KeyB"},C:{keyCode:67,key:"C",code:"KeyC"},D:{keyCode:68,key:"D",code:"KeyD"},E:{keyCode:69,key:"E",code:"KeyE"},F:{keyCode:70,key:"F",code:"KeyF"},G:{keyCode:71,key:"G",code:"KeyG"},H:{keyCode:72,key:"H",code:"KeyH"},I:{keyCode:73,key:"I",code:"KeyI"},J:{keyCode:74,key:"J",code:"KeyJ"},K:{keyCode:75,key:"K",code:"KeyK"},L:{keyCode:76,key:"L",code:"KeyL"},M:{keyCode:77,key:"M",code:"KeyM"},N:{keyCode:78,key:"N",code:"KeyN"},O:{keyCode:79,key:"O",code:"KeyO"},P:{keyCode:80,key:"P",code:"KeyP"},Q:{keyCode:81,key:"Q",code:"KeyQ"},R:{keyCode:82,key:"R",code:"KeyR"},S:{keyCode:83,key:"S",code:"KeyS"},T:{keyCode:84,key:"T",code:"KeyT"},U:{keyCode:85,key:"U",code:"KeyU"},V:{keyCode:86,key:"V",code:"KeyV"},W:{keyCode:87,key:"W",code:"KeyW"},X:{keyCode:88,key:"X",code:"KeyX"},Y:{keyCode:89,key:"Y",code:"KeyY"},Z:{keyCode:90,key:"Z",code:"KeyZ"},":":{keyCode:186,key:":",code:"Semicolon"},"<":{keyCode:188,key:"<",code:"Comma"},_:{keyCode:189,key:"_",code:"Minus"},">":{keyCode:190,key:">",code:"Period"},"?":{keyCode:191,key:"?",code:"Slash"},"~":{keyCode:192,key:"~",code:"Backquote"},"{":{keyCode:219,key:"{",code:"BracketLeft"},"|":{keyCode:220,key:"|",code:"Backslash"},"}":{keyCode:221,key:"}",code:"BracketRight"},'"':{keyCode:222,key:'"',code:"Quote"},SoftLeft:{key:"SoftLeft",code:"SoftLeft",location:4},SoftRight:{key:"SoftRight",code:"SoftRight",location:4},Camera:{keyCode:44,key:"Camera",code:"Camera",location:4},Call:{key:"Call",code:"Call",location:4},EndCall:{keyCode:95,key:"EndCall",code:"EndCall",location:4},VolumeDown:{keyCode:182,key:"VolumeDown",code:"VolumeDown",location:4},VolumeUp:{keyCode:183,key:"VolumeUp",code:"VolumeUp",location:4}}});var lo,Yc,f3,co,Xs,uo,Xc=I(()=>{$s();Ie();Js();Ys();Me();lo=class extends Xr{static{l(this,"CdpKeyboard")}#e;#t=new Set;_modifiers=0;constructor(e){super(),this.#e=e}updateClient(e){this.#e=e}async down(e,t={text:void 0,commands:[]}){let a=this.#r(e),i=this.#t.has(a.code);this.#t.add(a.code),this._modifiers|=this.#a(a.key);let n=t.text===void 0?a.text:t.text;await this.#e.send("Input.dispatchKeyEvent",{type:n?"keyDown":"rawKeyDown",modifiers:this._modifiers,windowsVirtualKeyCode:a.keyCode,code:a.code,key:a.key,text:n,unmodifiedText:n,autoRepeat:i,location:a.location,isKeypad:a.location===3,commands:t.commands})}#a(e){return e==="Alt"?1:e==="Control"?2:e==="Meta"?4:e==="Shift"?8:0}#r(e){let t=this._modifiers&8,a={key:"",keyCode:0,code:"",text:"",location:0},i=Yi[e];return R(i,`Unknown key: "${e}"`),i.key&&(a.key=i.key),t&&i.shiftKey?a.key=i.shiftKey:t&&a.key.length===1&&(a.key=a.key.toUpperCase()),i.keyCode&&(a.keyCode=i.keyCode),t&&i.shiftKeyCode&&(a.keyCode=i.shiftKeyCode),i.code&&(a.code=i.code),i.location&&(a.location=i.location),a.key.length===1&&(a.text=a.key),i.text&&(a.text=i.text),t&&i.shiftText&&(a.text=i.shiftText),this._modifiers&-9&&(a.text=""),a}async up(e){let t=this.#r(e);this._modifiers&=~this.#a(t.key),this.#t.delete(t.code),await this.#e.send("Input.dispatchKeyEvent",{type:"keyUp",modifiers:this._modifiers,key:t.key,windowsVirtualKeyCode:t.keyCode,code:t.code,location:t.location,isKeypad:t.location===3})}async sendCharacter(e){await this.#e.send("Input.insertText",{text:e})}charIsKey(e){return!!Yi[e]}async type(e,t={}){let a=t.delay||void 0;for(let i of e)this.charIsKey(i)?await this.press(i,{delay:a}):(a&&await new Promise(n=>setTimeout(n,a)),await this.sendCharacter(i))}async press(e,t={}){let{delay:a=null}=t;await this.down(e,t),a&&await new Promise(i=>setTimeout(i,t.delay)),await this.up(e)}},Yc=l(r=>{switch(r){case Ne.Left:return 1;case Ne.Right:return 2;case Ne.Middle:return 4;case Ne.Back:return 8;case Ne.Forward:return 16}},"getFlag"),f3=l(r=>r&1?Ne.Left:r&2?Ne.Right:r&4?Ne.Middle:r&8?Ne.Back:r&16?Ne.Forward:"none","getButtonFromPressedButtons"),co=class extends Zr{static{l(this,"CdpMouse")}#e;#t;constructor(e,t){super(),this.#e=e,this.#t=t}updateClient(e){this.#e=e}#a=new ei;async reset(){let e=[];for(let[t,a]of[[1,Ne.Left],[4,Ne.Middle],[2,Ne.Right],[16,Ne.Forward],[8,Ne.Back]])this.#a.buttons&t&&e.push(this.up({button:a}));(this.#a.position.x!==0||this.#a.position.y!==0)&&e.push(this.move(0,0)),await Promise.all(e)}async move(e,t,a={}){let{steps:i=1}=a,n=this.#a.position,o={x:e,y:t};for(let s=1;s<=i;s++)await this.#a.withTransaction(c=>{c({position:{x:n.x+(o.x-n.x)*(s/i),y:n.y+(o.y-n.y)*(s/i)}});let{buttons:h,position:d}=this.#a;return this.#e.send("Input.dispatchMouseEvent",{type:"mouseMoved",modifiers:this.#t._modifiers,buttons:h,button:f3(h),...d})})}async down(e={}){let{button:t=Ne.Left,clickCount:a=1}=e,i=Yc(t);if(!i)throw new Error(`Unsupported mouse button: ${t}`);if(this.#a.buttons&i)throw new Error(`'${t}' is already pressed.`);await this.#a.withTransaction(n=>{n({buttons:this.#a.buttons|i});let{buttons:o,position:s}=this.#a;return this.#e.send("Input.dispatchMouseEvent",{type:"mousePressed",modifiers:this.#t._modifiers,clickCount:a,buttons:o,button:t,...s})})}async up(e={}){let{button:t=Ne.Left,clickCount:a=1}=e,i=Yc(t);if(!i)throw new Error(`Unsupported mouse button: ${t}`);if(!(this.#a.buttons&i))throw new Error(`'${t}' is not pressed.`);await this.#a.withTransaction(n=>{n({buttons:this.#a.buttons&~i});let{buttons:o,position:s}=this.#a;return this.#e.send("Input.dispatchMouseEvent",{type:"mouseReleased",modifiers:this.#t._modifiers,clickCount:a,buttons:o,button:t,...s})})}async click(e,t,a={}){let{delay:i,count:n=1}=a;if(n<1)throw new Error("Click must occur a positive number of times.");let o=[this.move(e,t)];for(let s=1;s<n;++s)o.push(this.down({...a,clickCount:s}),this.up({...a,clickCount:s}));o.push(this.down({...a,clickCount:n})),typeof i=="number"&&(await Promise.all(o),o.length=0,await new Promise(s=>{setTimeout(s,i)})),o.push(this.up({...a,clickCount:n})),await Promise.all(o)}async wheel(e={}){let{deltaX:t=0,deltaY:a=0}=e,{position:i,buttons:n}=this.#a;await this.#e.send("Input.dispatchMouseEvent",{type:"mouseWheel",pointerType:"mouse",modifiers:this.#t._modifiers,deltaY:a,deltaX:t,buttons:n,...i})}async drag(e,t){let a=new Promise(i=>{this.#e.once("Input.dragIntercepted",n=>i(n.data))});return await this.move(e.x,e.y),await this.down(),await this.move(t.x,t.y),await a}async dragEnter(e,t){await this.#e.send("Input.dispatchDragEvent",{type:"dragEnter",x:e.x,y:e.y,modifiers:this.#t._modifiers,data:t})}async dragOver(e,t){await this.#e.send("Input.dispatchDragEvent",{type:"dragOver",x:e.x,y:e.y,modifiers:this.#t._modifiers,data:t})}async drop(e,t){await this.#e.send("Input.dispatchDragEvent",{type:"drop",x:e.x,y:e.y,modifiers:this.#t._modifiers,data:t})}async dragAndDrop(e,t,a={}){let{delay:i=null}=a,n=await this.drag(e,t);await this.dragEnter(t,n),await this.dragOver(t,n),i&&await new Promise(o=>setTimeout(o,i)),await this.drop(t,n),await this.up()}},Xs=class{static{l(this,"CdpTouchHandle")}#e=!1;#t;#a;#r;#i;constructor(e,t,a,i){this.#r=e,this.#t=t,this.#i=a,this.#a=i}updateClient(e){this.#r=e}async start(){if(this.#e)throw new Yt("Touch has already started");await this.#r.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[this.#a],modifiers:this.#i._modifiers}),this.#e=!0}move(e,t){return this.#a.x=Math.round(e),this.#a.y=Math.round(t),this.#r.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[this.#a],modifiers:this.#i._modifiers})}async end(){await this.#r.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[this.#a],modifiers:this.#i._modifiers}),this.#t.removeHandle(this)}},uo=class extends Qr{static{l(this,"CdpTouchscreen")}#e;#t;constructor(e,t){super(),this.#e=e,this.#t=t}updateClient(e){this.#e=e,this.touches.forEach(t=>{t.updateClient(e)})}async touchStart(e,t){let a=this.idGenerator(),i={x:Math.round(e),y:Math.round(t),radiusX:.5,radiusY:.5,force:.5,id:a},n=new Xs(this.#e,this,this.#t,i);return await n.start(),this.touches.push(n),n}}});var ti,Zs=I(()=>{ye();ti=class extends ReadableStream{static{l(this,"ScreenRecording")}page;options;logger;controller;destinations=new Set;stopped=!1;constructor(e,t={},a){let i;super({start(n){i=n}}),this.controller=i,this.page=e,this.options=t,this.logger=a}pipe(e){if("getWriter"in e&&typeof e.getWriter=="function")return this.pipeTo(e);let t=e;return this.destinations.add(t),t.once?.("unpipe",()=>{this.destinations.delete(t)}),t.once?.("error",()=>{this.destinations.delete(t)}),t.once?.("close",()=>{this.destinations.delete(t)}),t.once?.("finish",()=>{this.destinations.delete(t)}),t}async closeDestinations(){try{this.controller.close()}catch{}for(let t of this.destinations)t.end();let e=Array.from(this.destinations).map(t=>new Promise(a=>{t.writableFinished||t.closed||t.destroyed?a(void 0):(t.once?.("finish",a),t.once?.("close",a),t.once?.("error",a))}));await Promise.all(e)}async[le](){await this.stop()}}});var m3,g3,Zc,Qc=I(()=>{Ze();Zs();oe();da();na();m3=function(r,e,t){for(var a=arguments.length>2,i=0;i<e.length;i++)t=a?e[i].call(r,t):e[i].call(r);return a?t:void 0},g3=function(r,e,t,a,i,n){function o(b){if(b!==void 0&&typeof b!="function")throw new TypeError("Function expected");return b}l(o,"accept");for(var s=a.kind,c=s==="getter"?"get":s==="setter"?"set":"value",h=!e&&r?a.static?r:r.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,a.name):{}),p,f=!1,u=t.length-1;u>=0;u--){var m={};for(var g in a)m[g]=g==="access"?{}:a[g];for(var g in a.access)m.access[g]=a.access[g];m.addInitializer=function(b){if(f)throw new TypeError("Cannot add initializers after decoration has completed");n.push(o(b||null))};var w=(0,t[u])(s==="accessor"?{get:d.get,set:d.set}:d[c],m);if(s==="accessor"){if(w===void 0)continue;if(w===null||typeof w!="object")throw new TypeError("Object expected");(p=o(w.get))&&(d.get=p),(p=o(w.set))&&(d.set=p),(p=o(w.init))&&i.unshift(p)}else(p=o(w))&&(s==="field"?i.unshift(p):d[c]=p)}h&&Object.defineProperty(h,a.name,d),f=!0},Zc=(()=>{let r=ti,e=[],t;return class extends r{static{l(this,"CdpScreenRecording")}static{let i=typeof Symbol=="function"&&Symbol.metadata?Object.create(r[Symbol.metadata]??null):void 0;t=[dc()],g3(this,null,t,{kind:"method",name:"stop",static:!1,private:!1,access:{has:l(n=>"stop"in n,"has"),get:l(n=>n.stop,"get")},metadata:i},null,e),i&&Object.defineProperty(this,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i})}#e=m3(this,e);constructor(i,n={},o){super(i,n,o);let{client:s}=this.page.mainFrame();s?.once?.(ae.Disconnected,()=>{this.stop().catch(c=>{this.logger(B.error)?.(c)})})}async _start(){let{client:i}=this.page.mainFrame(),n=this.options.frameRate??this.options.fps,o=await i.send("Page.startScreenRecording",{audio:this.options.audio,maxWidth:this.options.maxWidth,maxHeight:this.options.maxHeight,frameRate:n,...this.options.browserWindow?{captureArea:"browserWindow"}:{}});this.#e=o.stream}async stop(){if(!this.stopped){this.stopped=!0;try{if(!this.#e)return;let{client:i}=this.page.mainFrame();await i.send("Page.stopScreenRecording").catch(o=>{this.logger(B.error)?.(o)});let n=!1;for(;!n;){let{data:o,base64Encoded:s,eof:c}=await i.send("IO.read",{handle:this.#e});if(n=c,o){let h=ct(o,s??!1);this.controller.enqueue(h);for(let d of this.destinations)d.write(h)}}await i.send("IO.close",{handle:this.#e}).catch(o=>{this.logger(B.error)?.(o)})}finally{await this.closeDestinations()}}}}})()});var w3,y3,ho,eu=I(()=>{Ze();Ie();_e();Le();Me();Xe();ye();et();w3=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},y3=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),ho=class{static{l(this,"Tracing")}#e;#t=!1;#a;#r;constructor(e,t){this.#e=e,this.#r=t}updateClient(e){this.#e=e}async start(e={}){R(!this.#t,"Cannot start recording trace while already recording trace.");let t=["-*","devtools.timeline","v8.execute","disabled-by-default-devtools.timeline","disabled-by-default-devtools.timeline.frame","toplevel","blink.console","blink.user_timing","latencyInfo","disabled-by-default-devtools.timeline.stack","disabled-by-default-v8.cpu_profiler"],{path:a,screenshots:i=!1,categories:n=t,bufferSize:o}=e,s=i?[...n,"disabled-by-default-devtools.screenshot"]:n,c=s.filter(d=>d.startsWith("-")).map(d=>d.slice(1)),h=s.filter(d=>!d.startsWith("-"));this.#a=a,this.#t=!0;try{await this.#e.send("Tracing.start",{transferMode:"ReturnAsStream",traceConfig:{excludedCategories:c,includedCategories:h,traceBufferSizeInKb:o}})}catch(d){throw this.#t=!1,this.#a=void 0,d}}async stop(){let e={stack:[],error:void 0,hasError:!1};try{let t=Y.create(),a=this.#e,n=w3(e,new ue,!1).use(new U(a));n.once("Tracing.tracingComplete",async o=>{try{R(o.stream,'Missing "stream"');let s=await cr(a,o.stream),c=await lr(s,this.#a,this.#r);t.resolve(c??void 0)}catch(s){ge(s)?t.reject(s):t.reject(new Error(`Unknown error: ${s}`))}}),n.once(ae.Disconnected,()=>{t.reject(new Se("Tracing failed: Target closed."))});try{await a.send("Tracing.end")}finally{this.#t=!1}return await t.valueOrThrow()}catch(t){e.error=t,e.hasError=!0}finally{y3(e)}}}});var Qs,e1,po,tu=I(()=>{oe();_e();ye();Wr();Qs=class extends U{static{l(this,"WebMCPTool")}#e;#t;#a;name;description;inputSchema;outputSchema;annotations;frame;location;rawStackTrace;constructor(e,t,a){super(),this.#e=e,this.name=t.name,this.description=t.description,this.inputSchema=t.inputSchema,this.outputSchema=t.outputSchema,this.annotations=t.annotations,this.frame=a,this.#t=t.backendNodeId,t.stackTrace?.callFrames.length&&(this.location={url:t.stackTrace.callFrames[0].url,lineNumber:t.stackTrace.callFrames[0].lineNumber,columnNumber:t.stackTrace.callFrames[0].columnNumber}),this.rawStackTrace=t.stackTrace}get formElement(){return(async()=>{if(this.#a&&!this.#a.disposed)return this.#a;if(this.#t)return this.#a=await this.frame.worlds[tt].adoptBackendNode(this.#t),this.#a})()}async execute(e={},t={}){let{invocationId:a}=await this.#e.invokeTool(this,e);return await new Promise(i=>{let n=l(()=>{this.#e.cancelInvocation(a)},"onAbort"),o=l(s=>{s.id===a&&(t.signal?.removeEventListener("abort",n),this.#e.off("toolresponded",o),i(s))},"handler");this.#e.on("toolresponded",o),t.signal?.aborted?n():t.signal?.addEventListener("abort",n,{once:!0})})}},e1=class{static{l(this,"WebMCPToolCall")}id;tool;input;#e;constructor(e,t,a,i){this.id=e,this.tool=t,this.#e=i;try{this.input=JSON.parse(a)}catch(n){this.input={},this.#e?.(B.error)?.(n)}}},po=class extends U{static{l(this,"WebMCP")}#e;#t;#a=new Map;#r=new Map;#i;#s=new ue;#o=l(e=>{let t=[];for(let a of e.tools){let i=this.#t.frame(a.frameId);if(!i)continue;let n=this.#a.get(a.frameId)??new Map;this.#a.has(a.frameId)||(this.#a.set(a.frameId,n),this.#h(i));let o=new Qs(this,a,i);n.set(a.name,o),t.push(o)}this.emit("toolsadded",{tools:t})},"#onToolsAdded");#c=l(e=>{let t=[];e.tools.forEach(a=>{let i=this.#a.get(a.frameId)?.get(a.name);i&&t.push(i),this.#a.get(a.frameId)?.delete(a.name)}),this.emit("toolsremoved",{tools:t})},"#onToolsRemoved");#l=l(e=>{if(e.toolName===void 0)return;let t=this.#a.get(e.frameId)?.get(e.toolName);if(!t)return;let a=new e1(e.invocationId,t,e.input,this.#i);this.#r.set(a.id,a),t.emit("toolinvoked",a),this.emit("toolinvoked",a)},"#onToolInvoked");#u=l(e=>{let t=this.#r.get(e.invocationId);t&&this.#r.delete(e.invocationId);let a={id:e.invocationId,call:t,status:e.status,output:e.output,errorText:e.errorText,exception:e.exception};this.emit("toolresponded",a)},"#onToolResponded");#n=l(e=>{this.#r.clear();let t=this.#a.get(e._id);if(!t)return;let a=Array.from(t.values());this.#a.delete(e._id),a.length&&this.emit("toolsremoved",{tools:a})},"#onContextDisposed");#h(e){e.mainRealm().context?.once("disposed",()=>{this.#n(e)})}constructor(e,t,a){super(void 0,a),this.#e=e,this.#t=t,this.#i=a,this.#m()}async initialize(){return await this.#e.send("WebMCP.enable").catch(e=>{this.#i?.(B.error)?.(e)})}async invokeTool(e,t){return await this.#e.send("WebMCP.invokeTool",{frameId:e.frame._id,toolName:e.name,input:t})}async cancelInvocation(e){return await this.#e.send("WebMCP.cancelInvocation",{invocationId:e}).catch(t=>{this.#i?.(B.error)?.(t)})}tools(){return Array.from(this.#a.values()).flatMap(e=>Array.from(e.values()))}#m(){let e=this.#s.use(new U(this.#e));e.on("WebMCP.toolsAdded",this.#o),e.on("WebMCP.toolsRemoved",this.#c),e.on("WebMCP.toolInvoked",this.#l),e.on("WebMCP.toolResponded",this.#u)}updateClient(e){this.#s.dispose(),this.#s=new ue,this.#e=e,this.#m()}}});function t1(r){switch(r){case"Strict":case"Lax":case"None":return r;default:return}}function b3(r,e){let t=Math.max(r.x,e.x),a=Math.max(r.y,e.y);return{x:t,y:a,width:Math.max(Math.min(r.x+r.width,e.x+e.width)-t,0),height:Math.max(Math.min(r.y+r.height,e.y+e.height)-a,0)}}function fo(r){if(r!==void 0)return typeof r=="string"?{topLevelSite:r,hasCrossSiteAncestor:!1}:{topLevelSite:r.sourceOrigin,hasCrossSiteAncestor:r.hasCrossSiteAncestor??!1}}var ai,ri,Xi,a1=I(()=>{It();Ze();Tn();Sr();An();oe();Ie();_e();ws();Cr();Le();Ut();Me();Xe();ye();et();Cs();bc();Bn();Ba();Sc();vc();Mc();Us();Jc();Hi();Xc();Wr();Hr();Qc();eu();za();tu();to();ai=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},ri=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a});l(t1,"convertSameSiteFromPuppeteerToCdp");Xi=class r extends kr{static{l(this,"CdpPage")}static async _create(e,t,a,i){let n=new r(e,t,i);if(await n.#I(),a)try{await n.setViewport(a)}catch(o){if(ge(o)&&Tt(o))n.logger?.(B.error)?.(o);else throw n.#o._removeTabPage(n),o}return n}#e=!1;#t;#a;#r;#i;#s;#o;#c;#l;#u;#n;#h;#m;#p;#d=new Map;#f=new Map;#w;#g;#y=new Map;#b=new Set;#P=Y.create();#S=!1;#v=!1;constructor(e,t,a){super(a),this.#r=e,this.#s=e.parentSession(),R(this.#s,"Tab target session is not defined."),this.#o=this.#s.target(),R(this.#o,"Tab target is not defined."),this._tabId=this.#o._getTargetInfo().targetId,this.#o._addTabPage(this),this.#i=t,this.#t=t._targetManager(),this.#c=new lo(e),this.#l=new co(e,this.#c),this.#u=new uo(e,this.#c),this.#n=new so(e,this,this._timeoutSettings,a),this.#h=new Cc(e,this.logger),this.#m=new ho(e,this.logger),this.#p=new po(e,this.#n,a),this.#w=new In(e),this.#g=null,this.#a=new _n(this.#r.connection());let i=new U(this.#n);i.on(Ae.FrameAttached,o=>{this.emit("frameattached",o)}),i.on(Ae.FrameDetached,o=>{this.emit("framedetached",o)}),i.on(Ae.FrameNavigated,o=>{this.emit("framenavigated",o)}),i.on(Ae.FrameNavigatedWithinDocument,o=>{this.emit("framenavigatedsamedocument",o)}),i.on(Ae.FrameNavigatedNewDocument,o=>{this.emit("framenavigatednewdocument",o)}),i.on(Ae.ConsoleApiCalled,([o,s])=>{this.#V(o,s)}),i.on(Ae.BindingCalled,([o,s])=>{this.#$(o,s)});let n=new U(this.#n.networkManager);n.on(pe.Request,o=>{this.emit("request",o),this.browserContext().emit("request",o),this.browser().emit("request",o)}),n.on(pe.RequestServedFromCache,o=>{this.emit("requestservedfromcache",o),this.browserContext().emit("requestservedfromcache",o),this.browser().emit("requestservedfromcache",o)}),n.on(pe.Response,o=>{this.emit("response",o),this.browserContext().emit("response",o),this.browser().emit("response",o)}),n.on(pe.RequestFailed,o=>{this.emit("requestfailed",o),this.browserContext().emit("requestfailed",o),this.browser().emit("requestfailed",o)}),n.on(pe.RequestFinished,o=>{this.emit("requestfinished",o),this.browserContext().emit("requestfinished",o),this.browser().emit("requestfinished",o)}),this.#s.on(ae.Swapped,this.#L.bind(this)),this.#s.on(ae.Ready,this.#k.bind(this)),this.#t.on("targetGone",this.#A),this.#t.on("targetChanged",this.#E),this.#o._isClosedDeferred.valueOrThrow().then(()=>{this.#C()}).catch(o=>{this.logger?.(B.error)?.(o)}),this.#_(),this.#T(),this.#x()}#C(){this.#e||(this.#t.off("targetGone",this.#A),this.#t.off("targetChanged",this.#E),this.#o._removeTabPage(this),this.#e=!0,this.emit("close",void 0))}#x(){this.#o.isUnloaded()&&!this.#o._childTargets().has(this.#i)&&this.#C()}#E=l(({target:e})=>{e===this.#o&&this.#x()},"#onTargetChanged");#T(){let e=[];for(let a of this.#t.getChildTargets(this.#i))e.push(a);let t=0;for(;t<e.length;){let a=e[t];t++;let i=a._session();i&&this.#z(i);for(let n of this.#t.getChildTargets(a))e.push(n)}}async#L(e){R(e instanceof ht,"CDPSession is not instance of CdpCDPSession"),this.#r=e,this.#i=e.target(),R(this.#i,"Missing target on swap"),this.#c.updateClient(e),this.#l.updateClient(e),this.#u.updateClient(e),this.#h.updateClient(e),this.#m.updateClient(e),this.#p.updateClient(e),this.#w.updateClient(e),await this.#n.swapFrameTree(e),this.#_()}async#k(e){R(e instanceof ht),e.target()._subtype()==="prerender"&&(this.#n.registerSpeculativeSession(e).catch(t=>{this.logger?.(B.error)?.(t)}),this.#h.registerSpeculativeSession(e).catch(t=>{this.logger?.(B.error)?.(t)}))}#_(){let e=new U(this.#r);e.on(ae.Ready,this.#z),e.on(ae.Disconnected,()=>{this.#P.reject(new Se("Target closed"))}),e.on("Page.domContentEventFired",()=>{this.emit("domcontentloaded",void 0)}),e.on("Page.loadEventFired",()=>{this.emit("load",void 0)}),e.on("Page.javascriptDialogOpening",this.#J.bind(this)),e.on("Runtime.exceptionThrown",this.#W.bind(this)),e.on("Inspector.targetCrashed",this.#F.bind(this)),e.on("Performance.metrics",this.#G.bind(this)),e.on("Log.entryAdded",this.#H.bind(this)),e.on("Page.fileChooserOpened",this.#B.bind(this))}#A=l(e=>{if(this.#n.onDetachedFromTarget(e),e===this.#i){this.#x();return}let t=e._session()?.id(),a=this.#y.get(t);a&&(this.#y.delete(t),this.emit("workerdestroyed",a))},"#onDetachedFromTarget");#z=l(e=>{R(e instanceof ht);let t=e.target();if(this.#n.onAttachedToTarget(t),t._getTargetInfo().type==="worker"){let a=new ba(e,t,this.#O.bind(this),this.logger,this.#n.networkManager,()=>this.listenerCount("exception")>0);this.#y.set(e.id(),a),a.internalEmitter.on(Te.Console,i=>{let n=this.listenerCount("console")===0,o=a.listenerCount(Te.Console)===0;if(n&&o&&!this.#D()){for(let s of i.args())s.dispose().catch(c=>{this.logger?.(B.error)?.(c)});return}this.#R(i)}),a.internalEmitter.on(Te.Exception,i=>{this.emit("exception",i)}),this.emit("workercreated",a)}e.on(ae.Ready,this.#z)},"#onAttachedToTarget");async#I(){try{await Promise.all([this.#n.initialize(this.#r),this.#r.send("Performance.enable"),this.#r.send("Log.enable"),this.#p.initialize()])}catch(e){if(ge(e)&&Tt(e))this.logger?.(B.error)?.(e);else throw this.#o._removeTabPage(this),e}}async resize(e){let t=await this.windowId();await this.#r.send("Browser.setContentsSize",{windowId:Number(t),width:e.contentWidth,height:e.contentHeight})}async windowId(){let{windowId:e}=await this.#r.send("Browser.getWindowForTarget");return e.toString()}async tabInfo(){let{targetInfo:e}=await this.#s.send("Target.getTargetInfo"),t=e.embedderData;if(typeof t?.tabStripIndex!="number")return null;let a={index:t.tabStripIndex,active:t.tabActive??!1,pinned:t.tabPinned??!1};return t.tabGroupId&&(a.groupId=t.tabGroupId),a}async#B(e){let t={stack:[],error:void 0,hasError:!1};try{if(!this.#b.size||!e.backendNodeId)return;let a=this.#n.frame(e.frameId);R(a,"This should never happen.");let i=ai(t,await a.worlds[tt].adoptBackendNode(e.backendNodeId),!1),n=new vr(i.move(),e.mode!=="selectSingle");for(let o of this.#b)o.resolve(n);this.#b.clear()}catch(a){t.error=a,t.hasError=!0}finally{ri(t)}}_client(){return this.#r}_isUrlAllowed(e){return this.#t.isUrlAllowed(e)}_inputVisualization(){return this.browser()._inputVisualization()}async visualizeInput(e){await this.#n.setInputVisualization(e)}isServiceWorkerBypassed(){return this.#S}isDragInterceptionEnabled(){return this.#v}isJavaScriptEnabled(){return this.#h.javascriptEnabled}async openDevTools(){let e=this.target()._targetId,t=this.browser(),a=await t._hasDevToolsTarget(this.target()._targetId);return a?await t._getDevToolsTargetPage(a):await t._createDevToolsPage(e)}async hasDevTools(){return!!await this.browser()._hasDevToolsTarget(this.target()._targetId)}async waitForFileChooser(e={}){e.signal?.throwIfAborted();let t=this.#b.size===0,{timeout:a=this._timeoutSettings.timeout()}=e,i=Y.create({message:`Waiting for \`FileChooser\` failed: ${a}ms exceeded`,timeout:a});e.signal&&e.signal.addEventListener("abort",()=>{i.reject(e.signal?.reason)},{once:!0}),this.#b.add(i);let n;t&&(n=this.#r.send("Page.setInterceptFileChooserDialog",{enabled:!0}));try{let[o]=await Promise.all([i.valueOrThrow(),n]);return o}catch(o){throw this.#b.delete(i),o}finally{this.#b.size===0&&await this.#M()}}async#M(){try{await this.#r.send("Page.setInterceptFileChooserDialog",{enabled:!1})}catch(e){this.logger?.(B.error)?.(e)}}async setGeolocation(e){return await this.#h.setGeolocation(e)}target(){return this.#i}browser(){return this.#i.browser()}browserContext(){return this.#i.browserContext()}#F(){this.emit("error",new Error("Page crashed!"))}#H(e){let{level:t,text:a,args:i,source:n,url:o,lineNumber:s,stackTrace:c}=e.entry;i&&i.map(h=>{Ra(this.#r,h,this.logger)}),n!=="worker"&&this.#R(new ha(vs(t),a,[],[{url:o,lineNumber:s}],void 0,c,this.#i._targetId,void 0))}mainFrame(){return this.#n.mainFrame()}get keyboard(){return this.#c}get touchscreen(){return this.#u}get coverage(){return this.#w}get tracing(){return this.#m}get webmcp(){return this.#p}frames(){return this.#n.frames()}workers(){return Array.from(this.#y.values())}worker(e){return this.#y.get(e.id())??null}async setRequestInterception(e){return await this.#n.networkManager.setRequestInterception(e)}async setBypassServiceWorker(e){return this.#S=e,await this.#r.send("Network.setBypassServiceWorker",{bypass:e})}async setDragInterception(e){return this.#v=e,await this.#r.send("Input.setInterceptDrags",{enabled:e})}async setOfflineMode(e){return await this.#n.networkManager.setOfflineMode(e)}async emulateNetworkConditions(e){return await this.#n.networkManager.emulateNetworkConditions(e)}async emulateFocusedPage(e){return await this.#h.emulateFocus(e)}setDefaultNavigationTimeout(e){this._timeoutSettings.setDefaultNavigationTimeout(e)}setDefaultTimeout(e){this._timeoutSettings.setDefaultTimeout(e)}getDefaultTimeout(){return this._timeoutSettings.timeout()}getDefaultNavigationTimeout(){return this._timeoutSettings.navigationTimeout()}async queryObjects(e){R(!e.disposed,"Prototype JSHandle is disposed!"),R(e.id,"Prototype JSHandle must not be referencing primitive value");let t=await this.mainFrame().client.send("Runtime.queryObjects",{prototypeObjectId:e.id});return this.mainFrame().mainRealm().createCdpHandle(t.objects)}async cookies(...e){let t=(await this.#r.send("Network.getCookies",{urls:e.length?e:[this.url()]})).cookies,a=["sourcePort"],i=l(n=>{for(let o of a)delete n[o];return n},"filterUnsupportedAttributes");return t.map(i).map(n=>({...n,partitionKey:n.partitionKey?n.partitionKey.topLevelSite:void 0}))}async deleteCookie(...e){let t=this.url();for(let a of e){let i={...a,partitionKey:fo(a.partitionKey)};!a.url&&t.startsWith("http")&&(i.url=t);let n=[];if(i.url&&!i.partitionKey){let{cookies:o}=await this.#r.send("Network.getCookies",{urls:[i.url]});for(let s of o)s.name===i.name&&s.partitionKey&&!n.some(c=>c.topLevelSite===s.partitionKey.topLevelSite&&c.hasCrossSiteAncestor===s.partitionKey.hasCrossSiteAncestor)&&n.push(s.partitionKey)}await this.#r.send("Network.deleteCookies",i);for(let o of n)await this.#r.send("Network.deleteCookies",{...i,partitionKey:o})}}async setCookie(...e){let t=this.url(),a=t.startsWith("http"),i=e.map(n=>{let o=Object.assign({},n);return!o.url&&a&&(o.url=t),R(o.url!=="about:blank",`Blank page can not have cookie "${o.name}"`),R(!String.prototype.startsWith.call(o.url||"","data:"),`Data URL page can not have cookie "${o.name}"`),o});await this.deleteCookie(...i),i.length&&await this.#r.send("Network.setCookies",{cookies:i.map(n=>({...n,partitionKey:fo(n.partitionKey),sameSite:t1(n.sameSite)}))})}async exposeFunction(e,t){if(this.#d.has(e))throw new Error(`Failed to add page binding with name ${e}: window['${e}'] already exists!`);let a=gc("exposedFun",e),i;typeof t==="function"?i=new pa(e,t,a,this.logger):i=new pa(e,t.default,a,this.logger),this.#d.set(e,i);let[{identifier:n}]=await Promise.all([this.#n.evaluateOnNewDocument(a),this.#n.addExposedFunctionBinding(i)]);this.#f.set(e,n)}async removeExposedFunction(e){let t=this.#f.get(e);if(!t)throw new Error(`Function with name "${e}" does not exist`);let a=this.#d.get(e);this.#f.delete(e),this.#d.delete(e),await Promise.all([this.#n.removeScriptToEvaluateOnNewDocument(t),this.#n.removeExposedFunctionBinding(a)])}async authenticate(e){return await this.#n.networkManager.authenticate(e)}async setExtraHTTPHeaders(e){return await this.#n.networkManager.setExtraHTTPHeaders(e)}async setUserAgent(e,t){if(typeof e=="string")return await this.#n.networkManager.setUserAgent(e,t);{let a=e.userAgent??await this.browser().userAgent();return await this.#n.networkManager.setUserAgent(a,e.userAgentMetadata,e.platform)}}async metrics(){let e=await this.#r.send("Performance.getMetrics");return this.#K(e.metrics)}async captureHeapSnapshot(e){let t=Pe.value.createWriteStream(e.path),a=Y.create();t.on("error",n=>{a.reject(n)}),t.on("finish",()=>{a.resolve()});let i=this.#r;try{let n={stack:[],error:void 0,hasError:!1};try{await i.send("HeapProfiler.enable"),await i.send("HeapProfiler.collectGarbage"),ai(n,new U(i),!1).on("HeapProfiler.addHeapSnapshotChunk",s=>{t.write(s.chunk)});try{await i.send("HeapProfiler.takeHeapSnapshot",{reportProgress:!1})}finally{await i.send("HeapProfiler.disable")}}catch(o){n.error=o,n.hasError=!0}finally{ri(n)}}finally{t.end()}await a.valueOrThrow()}#G(e){this.emit("metrics",{title:e.title,metrics:this.#K(e.metrics)})}#K(e){let t={};for(let a of e||[])En.has(a.name)&&(t[a.name]=a.value);return t}#O(e){this.emit("pageerror",mc(e.exceptionDetails))}#W(e){this.#O(e),this.#j(e)}#j(e){let t={stack:[],error:void 0,hasError:!1};try{let a=e.exceptionDetails;if(this.listenerCount("exception")===0){a.exception&&Ra(this.#r,a.exception,this.logger);return}let i=ai(t,this.#U(a),!1);this.emit("exception",Ln(a,i))}catch(a){t.error=a,t.hasError=!0}finally{ri(t)}}#U(e){let t=e.exception;if(!t?.objectId)return;let a=this.#N(e.executionContextId);if(a)return a.createCdpHandle(t);Ra(this.#r,t,this.logger)}#N(e){if(e!==void 0){for(let t of this.#n.frames())if(t.client===this.#r){for(let a of[t.worlds[tt],t.worlds[Qt]])if(a.context?.id===e)return a}}}#V(e,t,a){a||(a=t.args.map(c=>e.createCdpHandle(c)));let i=this.listenerCount("console")>0,n=e.environment instanceof ua&&e.environment.listenerCount(Te.Console)>0;if(!i&&!this.#D()){if(!n)for(let c of a)c.dispose().catch(h=>{this.logger?.(B.error)?.(h)});return}let o;e.environment.client instanceof ht&&(o=e.environment.client.target()._targetId);let s;e.environment instanceof Ji&&(s=e.environment),this.#R(xn(t,a,o,s))}#D(){return this.browserContext().listenerCount("console")>0||this.browser().listenerCount("console")>0}#R(e){this.emit("console",e),this.browserContext().emit("console",e),this.browser().emit("console",e)}async#$(e,t){let a;try{a=JSON.parse(t.payload)}catch{return}let{type:i,name:n,seq:o,args:s,isTrivial:c}=a;if(i!=="exposedFun")return;let h=e.context;if(!h)return;await this.#d.get(n)?.run(h,o,s,c)}#J(e){let t=kn(e.type),a=new jn(this.#r,t,e.message,e.defaultPrompt);this.emit("dialog",a)}async reload(e){e?.signal?.throwIfAborted();let[t]=await Promise.all([this.waitForNavigation({...e,ignoreSameDocumentNavigation:!0}),this.#r.send("Page.reload",{ignoreCache:e?.ignoreCache??!1})]);return t}async createCDPSession(){return await this.target().createCDPSession()}async goBack(e={}){return await this.#q(-1,e)}async goForward(e={}){return await this.#q(1,e)}async#q(e,t){t.signal?.throwIfAborted();let a=await this.#r.send("Page.getNavigationHistory"),i=a.entries[a.currentIndex+e];if(!i)throw new Error("History entry to navigate to not found.");return(await Promise.all([this.waitForNavigation(t),this.#r.send("Page.navigateToHistoryEntry",{entryId:i.id})]))[0]}async bringToFront(){await this.#r.send("Page.bringToFront")}async setJavaScriptEnabled(e){return await this.#h.setJavaScriptEnabled(e)}async setBypassCSP(e){await this.#r.send("Page.setBypassCSP",{enabled:e})}async triggerExtensionAction(e){return await e.triggerAction(this)}async emulateMediaType(e){return await this.#h.emulateMediaType(e)}async emulateCPUThrottling(e){return await this.#h.emulateCPUThrottling(e)}async emulateMediaFeatures(e){return await this.#h.emulateMediaFeatures(e)}async emulateTimezone(e){return await this.#h.emulateTimezone(e)}async emulateLocale(e){await this.#h.emulateLocale(e),await this.#n.networkManager.setAcceptLanguage(e)}async emulateIdleState(e){return await this.#h.emulateIdleState(e)}async emulateVisionDeficiency(e){return await this.#h.emulateVisionDeficiency(e)}async setViewport(e){e=e?{...e}:null;let t=await this.#h.emulateViewport(e);this.#g=e,t&&await this.reload()}viewport(){return this.#g?{...this.#g}:null}async evaluateOnNewDocument(e,...t){let a=sr(e,...t);return await this.#n.evaluateOnNewDocument(a)}async removeScriptToEvaluateOnNewDocument(e){return await this.#n.removeScriptToEvaluateOnNewDocument(e)}async setCacheEnabled(e=!0){await this.#n.networkManager.setCacheEnabled(e)}async _screenshot(e){let t={stack:[],error:void 0,hasError:!1};try{let{fromSurface:a,omitBackground:i,optimizeForSpeed:n,quality:o,clip:s,type:c,captureBeyondViewport:h}=e,d=ai(t,new La,!0);i&&(c==="png"||c==="webp")&&(await this.#h.setTransparentBackgroundColor(),d.defer(async()=>{await this.#h.resetDefaultBackgroundColor().catch(u=>{this.logger?.(B.error)?.(u)})}));let p=s;if(p&&!h){let u=await this.mainFrame().isolatedRealm().evaluate(()=>{let{height:m,pageLeft:g,pageTop:w,width:b}=window.visualViewport;return{x:g,y:w,height:m,width:b}});p=b3(p,u)}let{data:f}=await this.#r.send("Page.captureScreenshot",{format:c,optimizeForSpeed:n,fromSurface:a,...o!==void 0?{quality:Math.round(o)}:{},...p?{clip:{...p,scale:p.scale??1}}:{},captureBeyondViewport:h});return f}catch(a){t.error=a,t.hasError=!0}finally{let a=ri(t);a&&await a}}async createPDFStream(e={}){let t={stack:[],error:void 0,hasError:!1};try{let{timeout:a=this._timeoutSettings.timeout()}=e,{landscape:i,displayHeaderFooter:n,headerTemplate:o,footerTemplate:s,printBackground:c,scale:h,width:d,height:p,margin:f,pageRanges:u,preferCSSPageSize:m,omitBackground:g,tagged:w,outline:b,waitForFonts:y}=Cn(e),P=ai(t,new La,!0);g&&(await this.#h.setTransparentBackgroundColor(),P.defer(async()=>{await this.#h.resetDefaultBackgroundColor().catch(_=>{this.logger?.(B.error)?.(_)})})),y&&await Be(ne(this.mainFrame().isolatedRealm().evaluate(()=>document.fonts.ready)).pipe(qe($e(a))));let E=this.#r.send("Page.printToPDF",{transferMode:"ReturnAsStream",landscape:i,displayHeaderFooter:n,headerTemplate:o,footerTemplate:s,printBackground:c,scale:h,paperWidth:d,paperHeight:p,marginTop:f.top,marginBottom:f.bottom,marginLeft:f.left,marginRight:f.right,pageRanges:u,preferCSSPageSize:m,generateTaggedPDF:w,generateDocumentOutline:b}),x=await Be(ne(E).pipe(qe($e(a))));return R(x.stream,"`stream` is missing from `Page.printToPDF"),await cr(this.#r,x.stream)}catch(a){t.error=a,t.hasError=!0}finally{let a=ri(t);a&&await a}}async pdf(e={}){let{path:t=void 0}=e,a=await this.createPDFStream(e),i=await lr(a,t,this.logger);return R(i,"Could not create typed array"),i}async close(e={runBeforeUnload:void 0}){let t={stack:[],error:void 0,hasError:!1};try{let a=ai(t,await this.browserContext().waitForScreenshotOperations(),!1),i=this.#r.connection();R(i,"Connection closed. Most likely the page has been closed."),!!e.runBeforeUnload?await this.#r.send("Page.close"):(await i.send("Target.closeTarget",{targetId:this.#i._targetId}),await this.#o._isClosedDeferred.valueOrThrow())}catch(a){t.error=a,t.hasError=!0}finally{ri(t)}}isClosed(){return this.#e}get mouse(){return this.#l}async waitForDevicePrompt(e={}){return await this.mainFrame().waitForDevicePrompt(e)}get bluetooth(){return this.#a}extensionRealms(){return this.mainFrame().extensionRealms()}createScreenRecording(e){return new Zc(this,e,this.logger)}};l(b3,"getIntersectionRect");l(fo,"convertCookiesPartitionKeyFromPuppeteerToCdp")});var k3,S3,ii,au=I(()=>{Mn();fs();_a();Me();a1();k3=function(r,e,t){if(e!=null){if(typeof e!="object"&&typeof e!="function")throw new TypeError("Object expected.");var a,i;if(t){if(!Symbol.asyncDispose)throw new TypeError("Symbol.asyncDispose is not defined.");a=e[Symbol.asyncDispose]}if(a===void 0){if(!Symbol.dispose)throw new TypeError("Symbol.dispose is not defined.");a=e[Symbol.dispose],t&&(i=a)}if(typeof a!="function")throw new TypeError("Object not disposable.");i&&(a=l(function(){try{i.call(this)}catch(n){return Promise.reject(n)}},"dispose")),r.stack.push({value:e,dispose:a,async:t})}else t&&r.stack.push({async:!0});return e},S3=(function(r){return function(e){function t(o){e.error=e.hasError?new r(o,e.error,"An error was suppressed during disposal."):o,e.hasError=!0}l(t,"fail");var a,i=0;function n(){for(;a=e.stack.pop();)try{if(!a.async&&i===1)return i=0,e.stack.push(a),Promise.resolve().then(n);if(a.dispose){var o=a.dispose.call(a.value);if(a.async)return i|=2,Promise.resolve(o).then(n,function(s){return t(s),n()})}else i|=1}catch(s){t(s)}if(i===1)return e.hasError?Promise.reject(e.error):Promise.resolve();if(e.hasError)throw e.error}return l(n,"next"),n()}})(typeof SuppressedError=="function"?SuppressedError:function(r,e,t){var a=new Error(t);return a.name="SuppressedError",a.error=r,a.suppressed=e,a}),ii=class extends pr{static{l(this,"CdpBrowserContext")}#e;#t;#a;constructor(e,t,a=void 0,i){super(i),this.#e=e,this.#t=t,this.#a=a}get id(){return this.#a}targets(){return this.#t.targets().filter(e=>e.browserContext()===this)}async pages(e=!1){return(await Promise.all(this.targets().filter(a=>{if(a.parent()?.type()===xe.TAB)return!1;let i=a.type()===xe.TAB?a._primaryChildTarget():a;return i?i.type()==="page"||(i.type()==="other"||e)&&this.#t._getIsPageTargetCallback()?.(i):!1}).map(a=>a.page()))).filter(a=>!!a)}async overridePermissions(e,t){let a=t.map(i=>{let n=Pn.get(i);if(!n)throw new Error("Unknown permission: "+i);return n});await this.#e.send("Browser.grantPermissions",{origin:e,browserContextId:this.#a||void 0,permissions:a})}async setPermission(e,...t){await Promise.all(t.map(async a=>{let i={name:a.permission.name,userVisibleOnly:a.permission.userVisibleOnly,sysex:a.permission.sysex,allowWithoutSanitization:a.permission.allowWithoutSanitization,panTiltZoom:a.permission.panTiltZoom};await this.#e.send("Browser.setPermission",{origin:e==="*"?void 0:e,browserContextId:this.#a||void 0,permission:i,setting:a.state})}))}async clearPermissionOverrides(){await this.#e.send("Browser.resetPermissions",{browserContextId:this.#a||void 0})}async newPage(e){let t={stack:[],error:void 0,hasError:!1};try{let a=k3(t,await this.waitForScreenshotOperations(),!1);return await this.#t._createPageInContext(this.#a,e)}catch(a){t.error=a,t.hasError=!0}finally{S3(t)}}browser(){return this.#t}async close(){R(this.#a,"Default BrowserContext cannot be closed!"),await this.#t._disposeContext(this.#a)}async cookies(){let{cookies:e}=await this.#e.send("Storage.getCookies",{browserContextId:this.#a});return e.map(t=>({...t,partitionKey:t.partitionKey?{sourceOrigin:t.partitionKey.topLevelSite,hasCrossSiteAncestor:t.partitionKey.hasCrossSiteAncestor}:void 0}))}async setCookie(...e){return await this.#e.send("Storage.setCookies",{browserContextId:this.#a,cookies:e.map(t=>({...t,partitionKey:fo(t.partitionKey),sameSite:t1(t.sameSite)}))})}async setDownloadBehavior(e){await this.#e.send("Browser.setDownloadBehavior",{behavior:e.policy,downloadPath:e.downloadPath,browserContextId:this.#a})}}});var ni,r1=I(()=>{ni=class{static{l(this,"Extension")}#e;#t;#a;#r;#i;constructor(e,t,a,i,n){if(!e)throw new Error("Extension ID is required");this.#e=e,this.#t=t,this.#a=a,this.#r=i,this.#i=n}get enabled(){return this.#i}get path(){return this.#r}get version(){return this.#t}get name(){return this.#a}get id(){return this.#e}}});var mo,ru=I(()=>{It();oe();ye();gn();Ut();Ze();$n();r1();Rr();qi();Mr();Tn();et();_a();Sr();br();Ba();mo=class extends ni{static{l(this,"CdpExtension")}#e;#t;constructor(e,t,a,i,n,o,s){super(e,t,a,i,n),this.#e=o,this.#t=s}async workers(){let t=this.#e.targets().filter(i=>{let n=i.url();return i.type()==="service_worker"&&n.startsWith("chrome-extension://"+this.id)});return(await Promise.all(t.map(async i=>{try{return await i.worker()}catch(n){if(this.#a(n))return this.#t?.(B.error)?.(n),null;throw n}}))).filter(i=>i!==null)}async pages(){let t=this.#e.targets().filter(i=>{let n=i.url();return(i.type()==="page"||i.type()==="background_page")&&!i.subtype()&&n.startsWith("chrome-extension://"+this.id)});return(await Promise.all(t.map(async i=>{try{return await i.asPage()}catch(n){if(this.#a(n))return this.#t?.(B.error)?.(n),null;throw n}}))).filter(i=>i!==null)}async triggerAction(e){await this.#e._connection.send("Extensions.triggerAction",{id:this.id,targetId:e._tabId})}#a(e){return ge(e)&&(Tt(e)||e.message.includes("No target with given id found"))}}});var ot,Zi,Qi,go,wo,yo,i1=I(()=>{_a();Sr();oe();Ie();Xe();a1();to();(function(r){r.SUCCESS="success",r.ABORTED="aborted"})(ot||(ot={}));Zi=class extends fr{static{l(this,"CdpTarget")}#e;#t;#a;#r;#i;#s;#o;#c=new Set;#l;#u=new Set;_initializedDeferred=Y.create();_isClosedDeferred=Y.create();_targetId;_asPagePromise;pagePromise;constructor(e,t,a,i,n,o,s){super(o),this.#t=t,this.#r=i,this.#a=e,this.#e=a,this._targetId=e.targetId,this.#i=n,this.#s=o,this.#o=s,this.#t&&this.#t.setTarget(this)}async page(){return this.type()===xe.TAB?await this._primaryChildTarget()?.page()??null:null}async asPage(){if(this.type()===xe.TAB){let e=this._primaryChildTarget();if(!e)throw new Error("The tab target has no page.");return await e.asPage()}if(this._subtype()==="prerender")throw new Error("Cannot create a page for a prerender target.");if(this._adoptExistingPage(),this.pagePromise){let e=await this.pagePromise;if(e)return e}if(!this._asPagePromise){let e=this._session();this._asPagePromise=(e?Promise.resolve(e):this._sessionFactory()(!1)).then(t=>Xi._create(t,this,null,this.#s))}return await this._asPagePromise??null}_subtype(){return this.#a.subtype}subtype(){return this.#a.subtype}isUnloaded(){return this.type()===xe.TAB&&this._subtype()==="unloaded"}parent(){return this.#o}_session(){return this.#t}_setSession(e){this.#t=e,this.#t.setTarget(this)}_addChildTarget(e){e.#o??=this,this.#c.add(e)}_removeChildTarget(e){this.#c.delete(e)}_addTabPage(e){this.#u.add(e)}_removeTabPage(e){this.#u.delete(e)}_primaryChildTarget(){for(let e of this.#c)if(!e._subtype())return e}_adoptExistingPage(){if(!(this.pagePromise||!this.#o)){for(let e of this.#o.#u)if(!e.isClosed()&&e.target()===this){this.pagePromise=Promise.resolve(e);return}}}_childTargets(){return this.#c}_sessionFactory(){if(!this.#i)throw new Error("sessionFactory is not initialized");return this.#i}createCDPSession(){if(!this.#i)throw new Error("sessionFactory is not initialized");return this.#i(!1).then(e=>(e.setTarget(this),e))}url(){return this.#a.url}type(){switch(this.#a.type){case"page":return xe.PAGE;case"background_page":return xe.BACKGROUND_PAGE;case"service_worker":return xe.SERVICE_WORKER;case"shared_worker":return xe.SHARED_WORKER;case"browser":return xe.BROWSER;case"webview":return xe.WEBVIEW;case"tab":return xe.TAB;default:return xe.OTHER}}_targetManager(){if(!this.#r)throw new Error("targetManager is not initialized");return this.#r}_getTargetInfo(){return this.#a}browser(){if(!this.#e)throw new Error("browserContext is not initialized");return this.#e.browser()}browserContext(){if(!this.#e)throw new Error("browserContext is not initialized");return this.#e}opener(){let{openerId:e}=this.#a;if(e)return this.browser().targets().find(t=>t._targetId===e)}async close(){if(this.#a.type==="iframe")throw new Error("The target of a frame does not support closing");this._isClosedDeferred.resolved()||(this.#l??=this.#n().finally(()=>{this.#l=void 0}),await this.#l)}async#n(){if(await this.browser()._closeTarget(this._targetId),this.#a.type==="service_worker"){let e=await this._attachedSessions();await Promise.all(e.map(t=>this.#h(t)))}await this._isClosedDeferred.valueOrThrow()}async#h(e){if(e.detached)return;let t=e.parentSession();try{await(t===e?e.connection():t)?.send("Target.detachFromTarget",{sessionId:e.id()})}catch(a){if(!e.detached)throw a}}async _attachedSessions(){return this._targetManager().getAttachedSessions(this._targetId)}_isClosing(){return this.#l!==void 0}_targetInfoChanged(e){this.#a=e,this._checkIfInitialized()}_initialize(){this._initializedDeferred.resolve(ot.SUCCESS)}_checkIfInitialized(){this._initializedDeferred.resolved()||this._initializedDeferred.resolve(ot.SUCCESS)}},Qi=class r extends Zi{static{l(this,"PageTarget")}#e;constructor(e,t,a,i,n,o,s,c){super(e,t,a,i,n,s,c),this.#e=o??void 0}_initialize(){this._initializedDeferred.valueOrThrow().then(async e=>{if(e===ot.ABORTED)return;let t=this.opener();if(!(t instanceof r))return;if(t._adoptExistingPage(),!t||!t.pagePromise||this.type()!=="page")return!0;let a=await t.pagePromise;if(!a.listenerCount("popup"))return!0;let i=await this.page();return i&&a.emit("popup",i),!0}).catch(e=>{this.logger?.(B.error)?.(e)}),this._checkIfInitialized()}async page(){if(this._subtype()==="prerender")return null;if(this._adoptExistingPage(),!this.pagePromise){let e=this._session();this.pagePromise=(e?Promise.resolve(e):this._sessionFactory()(!1)).then(t=>Xi._create(t,this,this.#e??null,this.logger))}return await this.pagePromise??null}_checkIfInitialized(){this._initializedDeferred.resolved()||this._getTargetInfo().url!==""&&this._initializedDeferred.resolve(ot.SUCCESS)}},go=class extends Qi{static{l(this,"DevToolsTarget")}},wo=class extends Zi{static{l(this,"WorkerTarget")}#e;async worker(){if(!this.#e){if(this._isClosing())throw new Se("Target closed");let e=this._session();this.#e=(e?Promise.resolve(e):this._sessionFactory()(!1)).then(t=>{let a=new ba(t,this,()=>{},this.logger);return this.#t(a),a})}return await this.#e}async _attachedSessions(){let e=new Set(await super._attachedSessions()),t=await this.#e?.catch(()=>{});return t&&e.add(t.client),[...e]}#t(e){e.internalEmitter.on(Te.Console,t=>{let a=this.browserContext(),i=this.browser();if(!(e.listenerCount(Te.Console)>0||a.listenerCount("console")>0||i.listenerCount("console")>0)){for(let o of t.args())o.dispose().catch(s=>{this.logger?.(B.error)?.(s)});return}a.emit("console",t),i.emit("console",t)})}},yo=class extends Zi{static{l(this,"OtherTarget")}}});function v3(r,e){return r.type()===xe.PAGE&&!!r._subtype()&&!e.subtype}var bo,iu=I(()=>{gn();Ze();_a();oe();_e();Le();Me();Xe();ye();Bn();i1();l(v3,"isPageTargetBecomingPrimary");bo=class extends U{static{l(this,"TargetManager")}#e;#t=new Map;#a=new Map;#r=new Map;#i=new Set;#s;#o;#c=new ue;#l=new WeakMap;#u=Y.create();#n=!0;#h=[{}];#m=new Set;#p=!1;#d=[];#f=[];#w=new Map;#g;constructor(e,t,a,i=!0,n,o,s){if(super(void 0,s),n?.length&&o?.length)throw new Error("Cannot specify both blockList and allowList");this.#e=e,this.#s=a,this.#o=t,this.#n=i,this.#g=s,this.#d=this.#B(n),this.#f=this.#B(o);let c=this.#c.use(new U(this.#e));c.on("Target.targetCreated",this.#C),c.on("Target.targetDestroyed",this.#x),c.on("Target.targetInfoChanged",this.#E),c.on(ae.SessionDetached,this.#v),this.#y(this.#e)}async initialize(){await this.#e.send("Target.setDiscoverTargets",{discover:!0,filter:this.#h}),await this.#e.send("Target.setAutoAttach",{waitForDebuggerOnStart:!0,flatten:!0,autoAttach:!0,filter:[{type:"page",exclude:!0},...this.#h]}),this.#p=!0,this.#k(),await this.#u.valueOrThrow()}addToIgnoreTarget(e){this.#i.add(e)}getChildTargets(e){return e._childTargets()}dispose(){this.#c.dispose(),this.#b(this.#e)}getAvailableTargets(){return this.#a}getAttachedSessions(e){let t=[];for(let[a,i]of this.#r){let n=this.#e._session(a);i._targetId===e&&n&&t.push(n)}return t}getFrameTarget(e){let t=this.#a.get(e);if(!(!t||t._getTargetInfo().type!=="iframe"||!t._session()))return t}getDiscoveredTargetInfos(){return this.#t}#y(e){R(!this.#l.has(e));let t=new ue,a=t.use(new U(e));a.on("Target.attachedToTarget",i=>{this.#T(e,i)}),a.on("Target.detachedFromTarget",i=>this.#_(e,i)),this.#l.set(e,t)}#b(e){let t=this.#l.get(e);t&&(t.dispose(),this.#l.delete(e))}#P=l(async(e,t)=>{await e.send("Runtime.runIfWaitingForDebugger").catch(a=>{this.#g?.(B.error)?.(a)}),await t.send("Target.detachFromTarget",{sessionId:e.id()}).catch(a=>{this.#g?.(B.error)?.(a)})},"#silentDetach");#S=l(e=>e instanceof ht?e.target():null,"#getParentTarget");#v=l(e=>{this.#b(e),this.#w.delete(e)},"#onSessionDetached");#C=l(async e=>{if(this.#t.set(e.targetInfo.targetId,e.targetInfo),this.emit("targetDiscovered",e.targetInfo),e.targetInfo.type==="browser"&&e.targetInfo.attached){if(this.#a.has(e.targetInfo.targetId))return;let t=this.#o(e.targetInfo,void 0);t._initialize(),this.#a.set(e.targetInfo.targetId,t)}},"#onTargetCreated");#x=l(e=>{let t=this.#t.get(e.targetId);if(this.#t.delete(e.targetId),this.#k(e.targetId),t?.type==="service_worker"){let a=this.#a.get(e.targetId);a&&(this.emit("targetGone",a),this.#a.delete(e.targetId))}},"#onTargetDestroyed");#E=l(e=>{if(this.#t.set(e.targetInfo.targetId,e.targetInfo),this.#i.has(e.targetInfo.targetId)||!e.targetInfo.attached)return;let t=this.#a.get(e.targetInfo.targetId);if(!t)return;let a=t.url(),i=t._subtype(),n=t._initializedDeferred.value()===ot.SUCCESS;if(v3(t,e.targetInfo)){let o=t._session();R(o,"Target that is being activated is missing a CDPSession."),o.parentSession()?.emit(ae.Swapped,o)}t._targetInfoChanged(e.targetInfo),n&&(a!==t.url()||i!==t._subtype())&&this.emit("targetChanged",{target:t,wasInitialized:n,previousURL:a})},"#onTargetInfoChanged");#T=l(async(e,t)=>{let a=t.targetInfo,i=this.#e._session(t.sessionId);if(!i)throw new Error(`Session ${t.sessionId} was not created.`);if(!this.#e.isAutoAttached(a.targetId)){this.#w.set(i,a),await this.#M(i,a);return}if(!this.#p&&!this.isUrlAllowed(a.url)){await this.#P(i,e);return}if(a.type==="service_worker"){if(this.#A()){this.#w.set(i,a);let h=this.#M(i,a);if(await i.send("Runtime.runIfWaitingForDebugger").catch(d=>{this.#g?.(B.error)?.(d)}),await h,!this.isUrlAllowed(a.url)&&!this.#a.has(a.targetId)||this.#i.has(a.targetId)||!this.#t.has(a.targetId))return;this.#L(a,i,e);return}if(await this.#P(i,e),this.#a.has(a.targetId)||this.#i.has(a.targetId)||!this.#t.has(a.targetId))return;let c=this.#o(a);c._initialize(),this.#a.set(a.targetId,c),this.emit("targetAvailable",c);return}let n=this.#a.get(a.targetId),o=n!==void 0;n||(n=this.#o(a,i,e instanceof ht?e:void 0));let s=this.#S(e);if(this.#s&&!this.#s(n)){this.#i.add(a.targetId),s?.type()==="tab"&&this.#k(s._targetId),await this.#P(i,e);return}this.#n&&t.targetInfo.type==="tab"&&!this.#p&&this.#m.add(t.targetInfo.targetId),this.#y(i),o?(i.setTarget(n),this.#r.set(i.id(),n)):(n._initialize(),this.#a.set(a.targetId,n),this.#r.set(i.id(),n)),s?._addChildTarget(n),e.emit(ae.Ready,i),o||this.emit("targetAvailable",n),s?.type()==="tab"&&this.#k(s._targetId),this.#w.set(i,a),await Promise.all([i.send("Target.setAutoAttach",{waitForDebuggerOnStart:!0,flatten:!0,autoAttach:!0,filter:this.#h}).finally(()=>{a.type==="tab"&&this.#k(a.targetId)}),this.#M(i,a),i.send("Runtime.runIfWaitingForDebugger")]).catch(c=>{this.#g?.(B.error)?.(c)})},"#onAttachedToTarget");#L(e,t,a){let i=this.#a.get(e.targetId),n=i!==void 0;i||(i=this.#o(e,t,a instanceof ht?a:void 0)),this.#y(t),n?i._setSession(t):(i._initialize(),this.#a.set(e.targetId,i)),this.#r.set(t.id(),i),this.#S(a)?._addChildTarget(i),n||this.emit("targetAvailable",i)}#k(e){e!==void 0&&this.#m.delete(e),this.#p&&this.#m.size===0&&this.#u.resolve()}#_=l((e,t)=>{let a=this.#r.get(t.sessionId);this.#r.delete(t.sessionId),a&&(e instanceof ht&&e.target()._removeChildTarget(a),this.#a.get(a._targetId)===a&&(this.#a.delete(a._targetId),this.emit("targetGone",a)))},"#onDetachedFromTarget");#A(){return this.#d.length>0||this.#f.length>0}isUrlAllowed=l(e=>{if(!this.#A()||!e||e==="about:blank")return!0;for(let t of this.#d)if(t.pattern.test(e))return!1;if(this.#f.length>0){for(let t of this.#f)if(t.pattern.test(e))return!0;return!1}return!0},"isUrlAllowed");async setNetworkConditions(e){let t=e?.blocklist??[],a=e?.allowlist??[];ur({blocklist:e?.blocklist,allowlist:e?.allowlist});let i=this.#A(),n=this.#B(t),o=this.#B(a);this.#d=n,this.#f=o;let s=this.#A();s&&!i&&await this.#I(),(s||i)&&await this.#z(i&&!s)}async#z(e){let t=[];for(let[a,i]of this.#w){if(a.detached){this.#w.delete(a);continue}t.push(this.#M(a,i,e).catch(n=>{this.#g?.(B.error)?.(n)}))}await Promise.all(t)}async#I(){let e=new Set;for(let[a,i]of this.#w)a.detached||e.add(i.targetId);let t=[];for(let a of this.#t.values())a.type!=="service_worker"||e.has(a.targetId)||this.#i.has(a.targetId)||t.push(this.#e._createSession(a,!0).catch(i=>{this.#g?.(B.error)?.(i)}));await Promise.all(t)}#B(e){let t=[];for(let a of e??[])t.push({pattern:new xa(a),rule:a});return t}#M=l((e,t,a)=>{if(!this.#A()&&!a)return Promise.resolve();let i=[];for(let c of this.#d)i.push({urlPattern:c.rule,offline:!0,latency:0,downloadThroughput:-1,uploadThroughput:-1});if(this.#f.length>0){for(let c of this.#f)i.push({urlPattern:c.rule,offline:!1,latency:0,downloadThroughput:-1,uploadThroughput:-1});i.push({urlPattern:"",offline:!0,latency:0,downloadThroughput:-1,uploadThroughput:-1})}let n=t.type==="worker"||t.type==="service_worker"||t.type==="shared_worker",o=[];n&&o.push(e.send("Network.enable"));let s;return this.#d.length===0&&this.#f.length===0?s=!1:this.#d.length>0&&(s=!0),o.push(e.send("Network.emulateNetworkConditionsByRule",{offline:s,matchedNetworkConditions:i})),Promise.all(o).catch(c=>{this.#g?.(B.error)?.(c)})},"#maybeSetupNetworkConditions")}});function nu(r){return r.startsWith("devtools://devtools/bundled/devtools_app.html")}var oi,n1=I(()=>{Mn();Ze();oe();_e();Xe();ye();au();ru();i1();iu();l(nu,"isDevToolsPageTarget");oi=class r extends dr{static{l(this,"CdpBrowser")}protocol="cdp";static async _create(e,t,a,i=void 0,n=void 0,o=void 0,s=void 0,c=void 0,h=void 0,d=!0,p=!0,f=!0,u=!1,m=void 0,g=void 0,w,b){let y=new r(e,t,i,o,s,c,h,d,p,f,u,m,g,w,b);return a&&await e.send("Security.setIgnoreCertificateErrors",{ignore:!0}),await y._attach(n),y}#e;#t;#a;#r;#i;#s;#o;#c=new Map;#l=!0;#u=!0;#n;#h=!1;#m=new Map;#p=0;#d;#f=new Set;#w;#g=!1;#y={clicks:!1};#b=new ue;#P;constructor(e,t,a=void 0,i=void 0,n=void 0,o=void 0,s=void 0,c=!0,h=!0,d=!0,p=!1,f=void 0,u=void 0,m,g){super(m),this.#l=h,this.#u=d,this.#e=a,this.#t=i,this.#a=e,this.#r=n||(()=>{}),this.#i=o||(()=>!0),this.#h=p,this.#v(s),this.#g=!!(f&&f.length>0||u&&u.length>0),e.rejectEmulateNetworkConditionsCalls=this.#g,this.#n=new bo(e,this.#C,this.#i,c,f,u,m),this.#o=new ii(this.#a,this,void 0,m);for(let w of t)this.#c.set(w,new ii(this.#a,this,w,m));this.#P=g||"unknown"}#S=l(()=>{this.emit("disconnected",void 0)},"#emitDisconnected");async _attach(e){this.#b.use(new U(this.#a)).on(ae.Disconnected,this.#S),e&&await this.#o.setDownloadBehavior(e);let a=this.#b.use(new U(this.#n));a.on("targetAvailable",this.#x),a.on("targetGone",this.#E),a.on("targetChanged",this.#T),a.on("targetDiscovered",this.#L),await this.#n.initialize()}_detach(){this.#b.dispose()}process(){return this.#t??null}_targetManager(){return this.#n}async restrictNetwork(e){await this.#n.setNetworkConditions(e),this.#g=!!(e?.blocklist&&e.blocklist.length>0||e?.allowlist&&e.allowlist.length>0),this.#a.rejectEmulateNetworkConditionsCalls=this.#g}async visualizeInput(e){this.#y={clicks:e?.clicks??!1};let t=await this.pages();await Promise.all(t.map(a=>a.visualizeInput(e)))}_inputVisualization(){return this.#y}#v(e){this.#s=e||(t=>t.type()==="page"||t.type()==="background_page"||t.type()==="webview"||this.#h&&t.type()==="other"&&nu(t.url()))}_getIsPageTargetCallback(){return this.#s}async createBrowserContext(e={}){let{proxyServer:t,proxyBypassList:a,downloadBehavior:i}=e,{browserContextId:n}=await this.#a.send("Target.createBrowserContext",{proxyServer:t,proxyBypassList:a&&a.join(",")}),o=new ii(this.#a,this,n,this.logger);return i&&await o.setDownloadBehavior(i),this.#c.set(n,o),o}browserContexts(){return[this.#o,...Array.from(this.#c.values())]}defaultBrowserContext(){return this.#o}async _disposeContext(e){e&&(await this.#a.send("Target.disposeBrowserContext",{browserContextId:e}),this.#c.delete(e))}async _closeTarget(e){let{success:t}=await this.#a.send("Target.closeTarget",{targetId:e});if(t===!1)throw new Error("The target does not support closing")}#C=l((e,t,a)=>{let{browserContextId:i}=e,n=i&&this.#c.has(i)?this.#c.get(i):this.#o;if(!n)throw new Error("Missing browser context");let o=l(h=>this.#a._createSession(e,h),"createSession"),s=a?.target(),c=new yo(e,t,n,this.#n,o,this.logger,s);return e.type==="tab"?c:e.url&&nu(e.url)?new go(e,t,n,this.#n,o,this.#e??null,this.logger,s):this.#s(c)?new Qi(e,t,n,this.#n,o,this.#e??null,this.logger,s):e.type==="service_worker"||e.type==="shared_worker"?new wo(e,t,n,this.#n,o,this.logger,s):c},"#createTarget");#x=l(async e=>{await e._initializedDeferred.valueOrThrow()===ot.SUCCESS&&(this.emit("targetcreated",e),e.browserContext().emit("targetcreated",e))},"#onAttachedToTarget");#E=l(async e=>{e._initializedDeferred.resolve(ot.ABORTED),e._isClosedDeferred.resolve(),await e._initializedDeferred.valueOrThrow()===ot.SUCCESS&&(this.emit("targetdestroyed",e),e.browserContext().emit("targetdestroyed",e))},"#onDetachedFromTarget");#T=l(({target:e})=>{this.emit("targetchanged",e),e.browserContext().emit("targetchanged",e)},"#onTargetChanged");#L=l(e=>{this.emit("targetdiscovered",e)},"#onTargetDiscovered");wsEndpoint(){return this.#a.url()}async newPage(e){return await this.#o.newPage(e)}async _createPageInContext(e,t){let a=this.targets().filter(h=>h.browserContext().id===e).length>0,i=t?.type==="window"?t.windowBounds:void 0,{targetId:n}=await this.#a.send("Target.createTarget",{url:"about:blank",browserContextId:e||void 0,left:i?.left,top:i?.top,width:i?.width,height:i?.height,windowState:i?.windowState,newWindow:a&&t?.type==="window"?!0:void 0,background:t?.background}),o=await this.waitForTarget(h=>h._targetId===n);if(!o)throw new Error(`Missing target for page (id = ${n})`);if(!(await o._initializedDeferred.valueOrThrow()===ot.SUCCESS))throw new Error(`Failed to create target for page (id = ${n})`);let c=await o.page();if(!c)throw new Error(`Failed to create a page for context (id = ${e})`);return c}async _createDevToolsPage(e){let t=await this.#a.send("Target.openDevTools",{targetId:e});return await this._getDevToolsTargetPage(t.targetId)}async _getDevToolsTargetPage(e){let t=await this.waitForTarget(n=>n._targetId===e);if(!t)throw new Error(`Missing target for DevTools page (id = ${e})`);if(!(await t._initializedDeferred.valueOrThrow()===ot.SUCCESS))throw new Error(`Failed to create target for DevTools page (id = ${e})`);let i=await t.page();if(!i)throw new Error(`Failed to create a DevTools Page for target (id = ${e})`);return i}async _hasDevToolsTarget(e){return(await this.#a.send("Target.getDevToolsTarget",{targetId:e})).targetId}async installExtension(e,t){let a=new Set(this._targetManager().getDiscoveredTargetInfos().keys()),{id:i}=await this.#a.send("Extensions.loadUnpacked",{path:e,enableInIncognito:t?.enabledInIncognito??!1});this.#p++,this.#m.delete(i),await this.#k(i,a);let n=(await this.#A()).get(i);if(!n)throw new Error(`Extension ${i} not found after installation`);return n}async uninstallExtension(e){let t=typeof e=="string"?e:e.id;await this.#a.send("Extensions.uninstall",{id:t}),this.#p++,this.#m.delete(t),this.#f.delete(t),await this.#k(t)}_extension(e){return this.#m.get(e)}_prefetchExtension(e){this.#m.has(e)||this.#f.has(e)||(this.#f.add(e),this.#A().catch(t=>{this.logger?.(B.error)?.(t)}))}async#k(e,t){let a=[];for(let[i,n]of this._targetManager().getDiscoveredTargetInfos().entries())(!t||t.has(i))&&n.url.includes(e)&&n.type==="service_worker"&&(this._targetManager().addToIgnoreTarget(i),a.push(new Promise(o=>setTimeout(()=>{this.#a.emit("Target.targetDestroyed",{targetId:i}),o(null)},0))));await Promise.all(a)}async installPWA(e){if(this.#g)throw new Error("PWA APIs are not supported when network restrictions are configured.");return await this.#a.send("PWA.install",{manifestId:e.manifestId,installUrlOrBundleUrl:e.installUrlOrBundleUrl}),e.displayMode&&await this.#a.send("PWA.changeAppUserSettings",{manifestId:e.manifestId,displayMode:e.displayMode}),e.manifestId}async uninstallPWA(e){if(this.#g)throw new Error("PWA APIs are not supported when network restrictions are configured.");await this.#a.send("PWA.uninstall",{manifestId:e.manifestId})}async launchPWA(e){if(this.#g)throw new Error("PWA APIs are not supported when network restrictions are configured.");let{targetId:t}=await this.#a.send("PWA.launch",{manifestId:e.manifestId,url:e.url}),i=await(await this.waitForTarget(n=>{let o=this.#n.getAvailableTargets().get(t);if(o?.type()!=="tab")return!1;for(let s of o._childTargets())if(s===n)return!0;return!1},{timeout:e.timeout})).page();if(!i)throw new Error(`Failed to create a page for the launched PWA (manifestId = ${e.manifestId})`);return i}async getPWAState(e){if(this.#g)throw new Error("PWA APIs are not supported when network restrictions are configured.");let{badgeCount:t,fileHandlers:a}=await this.#a.send("PWA.getOsAppState",{manifestId:e.manifestId});return{badgeCount:t,fileHandlers:a}}async screens(){let{screenInfos:e}=await this.#a.send("Emulation.getScreenInfos");return e}async addScreen(e){let{screenInfo:t}=await this.#a.send("Emulation.addScreen",e);return t}async removeScreen(e){return await this.#a.send("Emulation.removeScreen",{screenId:e})}async getWindowBounds(e){let{bounds:t}=await this.#a.send("Browser.getWindowBounds",{windowId:Number(e)});return t}async setWindowBounds(e,t){await this.#a.send("Browser.setWindowBounds",{windowId:Number(e),bounds:t})}targets(){return Array.from(this.#n.getAvailableTargets().values()).filter(e=>e._initializedDeferred.value()===ot.SUCCESS)}target(){let e=this.targets().find(t=>t.type()==="browser");if(!e)throw new Error("Browser target is not found");return e}async version(){return(await this.#_()).product}async userAgent(){return(await this.#_()).userAgent}async close(){try{await this.#r.call(null)}catch(e){this.logger?.(B.error)?.(e)}finally{await this.disconnect()}}disconnect(){return this.#n.dispose(),this.#a.dispose(),this._detach(),Promise.resolve()}get _connection(){return this.#a}get connected(){return!this.#a._closed}async#_(){if(!this.#w){this.#w=Y.create();try{this.#w.resolve(await this.#a.send("Browser.getVersion"))}catch(e){this.#w.reject(e)}}return await this.#w.valueOrThrow()}get debugInfo(){return{pendingProtocolErrors:this.#a.getPendingProtocolErrors()}}isNetworkEnabled(){return this.#l}async extensions(){return new Map(await this.#A())}#A(){let e=this.#d;if(e&&e.generation===this.#p)return e.promise;let t=this.#p,a=this.#z(t).finally(()=>{this.#d?.promise===a&&(this.#d=void 0)});return this.#d={generation:t,promise:a},a}async#z(e){let t=await this.#a.send("Extensions.getExtensions");if(e!==this.#p)return await this.#A();let a=new Map;for(let i of t.extensions)if(this.#m.has(i.id))a.set(i.id,this.#m.get(i.id));else{let n=new mo(i.id,i.version,i.name,i.path,i.enabled,this,this.logger);a.set(i.id,n)}return this.#m=a,this.#m}isIssuesEnabled(){return this.#u}sessionId(){return this.#P}}});async function ou(r,e,t,a){let{acceptInsecureCerts:i=!1,networkEnabled:n=!0,issuesEnabled:o=!0,defaultViewport:s=yn,downloadBehavior:c,targetFilter:h,_isPageTarget:d,slowMo:p=0,protocolTimeout:f,handleDevToolsAsPage:u,idGenerator:m=Rt(),blocklist:g,allowlist:w}=t,b=t.logger??a,y=new Tr(e,r,p,f,!1,m,b),{browserContextIds:P}=await y.send("Target.getBrowserContexts");return await oi._create(y,P,i,s,c,void 0,()=>y.send("Browser.close").catch(x=>{b?.(B.error)?.(x)}),h,d,void 0,n,o,u,g,w,b)}var su=I(()=>{oe();Le();hr();n1();Ba();l(ou,"_connectToCdpBrowser")});var Fa,o1=I(()=>{oe();Fa=class r{static{l(this,"BrowserWebSocketTransport")}static create(e,t,a,i){return new Promise((n,o)=>{let s=new WebSocket(e);s.addEventListener("open",()=>n(new r(s,a))),s.addEventListener("error",o)})}#e;#t;onmessage;onclose;constructor(e,t){this.#e=e,this.#t=t,this.#e.addEventListener("message",a=>{this.onmessage&&this.onmessage.call(null,a.data)}),this.#e.addEventListener("close",()=>{this.onclose&&this.onclose.call(null)}),this.#e.addEventListener("error",a=>{this.#t?.(B.error)?.(a)})}send(e){this.#e.send(e)}close(){this.#e.close()}}});async function lu(r){if(ur(r),r.protocol==="webDriverBiDi"&&r.targetFilter)throw new rt("targetFilter is not supported with the WebDriver BiDi protocol");let{connectionTransport:e,endpointUrl:t}=await C3(r);return await ou(e,t,r,r.logger)}async function C3(r){let{browserWSEndpoint:e,browserURL:t,transport:a}=r,i=r.wsOptions?.headers??r.headers??{},n=r.wsOptions??{};if(R(+!!e+ +!!t+ +!!a==1,"Exactly one of browserWSEndpoint, browserURL or transport must be passed to puppeteer.connect"),a)return{connectionTransport:a,endpointUrl:""};if(e)return{connectionTransport:await Fa.create(e,i,r.logger,n),endpointUrl:e};if(t){let o=await P3(t,i);return{connectionTransport:await Fa.create(o,i,r.logger,n),endpointUrl:o}}throw new Error("Invalid connection options")}async function P3(r,e){let t=M3(r);try{let a=await globalThis.fetch(t,{method:"GET",headers:e});if(!a.ok)throw new Error(`HTTP ${a.statusText}`);return(await a.json()).webSocketDebuggerUrl}catch(a){throw ge(a)&&(a.message=`Failed to fetch browser webSocket URL from ${t}: `+a.message),a}}function M3(r){let e=new URL(r);return e.pathname=e.pathname.replace(/\/?$/,"")+"/json/version",e.hash="",e.toString()}var cu=I(()=>{su();Me();et();o1();Ie();Le();l(lu,"_connectToBrowser");l(C3,"getConnectionTransport");l(P3,"getWSEndpoint");l(M3,"getWSEndpointURL")});var si,s1=I(()=>{cu();Hn();oe();si=class{static{l(this,"Puppeteer")}static customQueryHandlers=ja;static registerCustomQueryHandler(e,t){return this.customQueryHandlers.register(e,t)}static unregisterCustomQueryHandler(e){return this.customQueryHandlers.unregister(e)}static customQueryHandlerNames(){return this.customQueryHandlers.names()}static clearCustomQueryHandlers(){return this.customQueryHandlers.clear()}_isPuppeteerCore;_changedBrowsers=!1;constructor(e){this._isPuppeteerCore=e.isPuppeteerCore,this.connect=this.connect.bind(this)}connect(e){let t={logger:aa,...e};return lu(t)}}});async function uu(r,e){let{acceptInsecureCerts:t=!1,networkEnabled:a=!0,issuesEnabled:i=!0,defaultViewport:n=E3,downloadBehavior:o,targetFilter:s,_isPageTarget:c,slowMo:h=0,protocolTimeout:d,handleDevToolsAsPage:p,idGenerator:f=Rt(),blocklist:u,allowlist:m,logger:g=aa,sessionId:w="unknown"}=e,b=new Tr("",r,h,d,!1,f,g),{browserContextIds:y}=await b.send("Target.getBrowserContexts");return await oi._create(b,y,t,n,o,void 0,()=>b.send("Browser.close").catch(E=>{g?.(B.error)?.(E)}),s,c,void 0,a,i,p,u,m,g,w)}function du(r){let e=new TextEncoder().encode(JSON.stringify(r)),t="";for(let a of e)t+=String.fromCharCode(a);return btoa(t).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function ko(r){if(!/^[\w-]+$/.test(r??""))throw new Error(`Invalid session ID: ${r}`)}var E3,hu,l1=I(()=>{n1();Ba();oe();hr();E3=Object.freeze({width:800,height:600});l(uu,"connectToCDPBrowser");hu="cf-brapi-guardrails";l(du,"encodeGuardrailsHeader");l(ko,"assertValidSessionId")});var pu,fu=I(()=>{pu="3.0.0"});var mu,So,gu=I(()=>{oe();fu();l1();mu="https://fake.host",So=class r{static{l(this,"WorkersWebSocketTransport")}ws;onmessage;onclose;sessionId;static async create(e,t,a={}){let{browser:i,guardrails:n}=a;i||ko(t);let o=i?`${mu}/v1/devtools/browser?browser=${i}`:`${mu}/v1/devtools/browser/${t}`,s=await e.fetch(o,{headers:{Upgrade:"websocket","cf-brapi-client":`@cloudflare/puppeteer@${pu}`,...n?{[hu]:du(n)}:{}}});if(!s.webSocket)throw new Error(`Unable to connect to browser: code: ${s.status}: message: ${await s.text()}`);return s.webSocket.accept(),new r(s.webSocket,t)}constructor(e,t){this.ws=e,this.sessionId=t,this.ws.addEventListener("message",async a=>{this.onmessage?.(a.data)}),this.ws.addEventListener("close",()=>{this.onclose?.()}),this.ws.addEventListener("error",a=>{let i=a.message||"Unknown error";aa(B.error)?.(`WebSocket error: SessionID: ${t} - ${i}`)})}send(e){this.ws.send(e)}close(){this.ws.close()}toString(){return this.sessionId??"unknown"}}});function c1(r){if(r?.browser!=="kitesurf")return;let e=[];if(r.lab&&e.push("lab"),r.outboundByHost&&e.push("outboundByHost"),e.length)throw new Error(`Options not supported with browser="kitesurf": ${e.join(", ")}`)}function u1(r){return r.webSocket}function h1(r){let{keep_alive:e,browser:t,...a}=r??{};return{...a,...e===void 0?{}:{keepAlive:e}}}var vo,wu,Co,en,yu=I(()=>{s1();l1();gu();vo="https://fake.host",wu=new WeakSet,Co=new WeakSet;l(c1,"validateKitesurfOptions");en=class extends si{static{l(this,"PuppeteerWorkers")}constructor(){super({isPuppeteerCore:!1}),this.acquire=this.acquire.bind(this),this.connect=this.connect.bind(this),this.launch=this.launch.bind(this),this.sessions=this.sessions.bind(this),this.history=this.history.bind(this),this.limits=this.limits.bind(this)}async launch(e,t){c1(t);let a=t?.lab||t?.outboundByHost;if(t?.outboundByHost&&(t.browser||typeof e.launch!="function"))throw new Error("outboundByHost requires a Browser Run RPC binding");if(a&&!t?.browser&&typeof e.launch=="function"){let n=await e.launch(h1(t)),o=u1(n);return Co.add(o),await this.connect(o,n.sessionId)}if(t?.browser)return await this.connect(e,void 0,t);let i=await this.acquire(e,t);return await this.connect(e,i.sessionId)}async sessions(e){let t=await e.fetch(`${vo}/v1/sessions`),a=t.status,i=await t.text();if(a!==200)throw new Error(`Unable to fetch new sessions: code: ${a}: message: ${i}`);return JSON.parse(i).sessions}async history(e){let t=await e.fetch(`${vo}/v1/history`),a=t.status,i=await t.text();if(a!==200)throw new Error(`Unable to fetch account history: code: ${a}: message: ${i}`);return JSON.parse(i).history}async limits(e){let t=await e.fetch(`${vo}/v1/limits`),a=t.status,i=await t.text();if(a!==200)throw new Error(`Unable to fetch account limits: code: ${a}: message: ${i}`);return JSON.parse(i)}async connect(e,t,a){if(c1(a),a?.outboundByHost){let o=e;if(t||a.browser||typeof o.launch!="function")throw new Error("outboundByHost must be passed to launch() or acquire() on a Browser Run RPC binding");let s=await o.launch(h1(a)),c=u1(s);return Co.add(c),await this.connect(c,s.sessionId)}let i=t?void 0:a?.browser,n=e;if(!t&&!i&&n.protocol==="webDriverBiDi")throw new Error("Cloudflare Browser Run supports the CDP protocol only");t&&ko(t);try{if(!t&&!i)return await super.connect(n);let o=e;if(t&&wu.has(o)&&!Co.has(o)){let c=await o.connectSession(t);o=u1(c),Co.add(o)}let s=await So.create(o,t,{browser:i,guardrails:a?.guardrails});return await uu(s,{sessionId:t})}catch(o){throw i?new Error(`Unable to connect to ${i} session: ${o}`):new Error(`Unable to connect to existing session ${t} (it may still be in use or not ready yet) - retry or launch a new browser: ${o}`)}}async acquire(e,t){c1(t);let a=typeof e.acquire=="function"&&typeof e.connectSession=="function";if(t?.outboundByHost&&(t.browser||!a))throw new Error("outboundByHost requires a Browser Run RPC binding");if((t?.lab||t?.outboundByHost)&&a){let p=await e.acquire(h1(t));return wu.add(e),p}let n=new URLSearchParams;t?.keep_alive&&n.set("keep_alive",`${t.keep_alive}`),t?.location&&n.set("location",t.location),t?.recording&&n.set("recording",t.recording.toString()),t?.lab&&n.set("lab",t.lab.toString());let o=`${vo}/v1/devtools/browser?${n.toString()}`,s=await e.fetch(o,{method:"POST",...t?.guardrails?{headers:{"content-type":"application/json"},body:JSON.stringify({guardrails:t.guardrails})}:{}}),c=s.status,h=await s.text();if(c!==200)throw new Error(`Unable to create new browser: code: ${c}: message: ${h}`);return JSON.parse(h)}};l(u1,"connectionEndpointOf");l(h1,"toBrowserRunOptions")});var T3,bu,ku,Su=I(()=>{T3=[{name:"Blackberry PlayBook",userAgent:"Mozilla/5.0 (PlayBook; U; RIM Tablet OS 2.1.0; en-US) AppleWebKit/536.2+ (KHTML like Gecko) Version/7.2.1.0 Safari/536.2+",viewport:{width:600,height:1024,deviceScaleFactor:1,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Blackberry PlayBook landscape",userAgent:"Mozilla/5.0 (PlayBook; U; RIM Tablet OS 2.1.0; en-US) AppleWebKit/536.2+ (KHTML like Gecko) Version/7.2.1.0 Safari/536.2+",viewport:{width:1024,height:600,deviceScaleFactor:1,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"BlackBerry Z30",userAgent:"Mozilla/5.0 (BB10; Touch) AppleWebKit/537.10+ (KHTML, like Gecko) Version/10.0.9.2372 Mobile Safari/537.10+",viewport:{width:360,height:640,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"BlackBerry Z30 landscape",userAgent:"Mozilla/5.0 (BB10; Touch) AppleWebKit/537.10+ (KHTML, like Gecko) Version/10.0.9.2372 Mobile Safari/537.10+",viewport:{width:640,height:360,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Galaxy Note 3",userAgent:"Mozilla/5.0 (Linux; U; Android 4.3; en-us; SM-N900T Build/JSS15J) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30",viewport:{width:360,height:640,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Galaxy Note 3 landscape",userAgent:"Mozilla/5.0 (Linux; U; Android 4.3; en-us; SM-N900T Build/JSS15J) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30",viewport:{width:640,height:360,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Galaxy Note II",userAgent:"Mozilla/5.0 (Linux; U; Android 4.1; en-us; GT-N7100 Build/JRO03C) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30",viewport:{width:360,height:640,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Galaxy Note II landscape",userAgent:"Mozilla/5.0 (Linux; U; Android 4.1; en-us; GT-N7100 Build/JRO03C) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30",viewport:{width:640,height:360,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Galaxy S III",userAgent:"Mozilla/5.0 (Linux; U; Android 4.0; en-us; GT-I9300 Build/IMM76D) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30",viewport:{width:360,height:640,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Galaxy S III landscape",userAgent:"Mozilla/5.0 (Linux; U; Android 4.0; en-us; GT-I9300 Build/IMM76D) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30",viewport:{width:640,height:360,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Galaxy S5",userAgent:"Mozilla/5.0 (Linux; Android 5.0; SM-G900P Build/LRX21T) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:360,height:640,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Galaxy S5 landscape",userAgent:"Mozilla/5.0 (Linux; Android 5.0; SM-G900P Build/LRX21T) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:640,height:360,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Galaxy S8",userAgent:"Mozilla/5.0 (Linux; Android 7.0; SM-G950U Build/NRD90M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/62.0.3202.84 Mobile Safari/537.36",viewport:{width:360,height:740,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Galaxy S8 landscape",userAgent:"Mozilla/5.0 (Linux; Android 7.0; SM-G950U Build/NRD90M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/62.0.3202.84 Mobile Safari/537.36",viewport:{width:740,height:360,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Galaxy S9+",userAgent:"Mozilla/5.0 (Linux; Android 8.0.0; SM-G965U Build/R16NW) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/63.0.3239.111 Mobile Safari/537.36",viewport:{width:320,height:658,deviceScaleFactor:4.5,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Galaxy S9+ landscape",userAgent:"Mozilla/5.0 (Linux; Android 8.0.0; SM-G965U Build/R16NW) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/63.0.3239.111 Mobile Safari/537.36",viewport:{width:658,height:320,deviceScaleFactor:4.5,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Galaxy Tab S4",userAgent:"Mozilla/5.0 (Linux; Android 8.1.0; SM-T837A) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.80 Safari/537.36",viewport:{width:712,height:1138,deviceScaleFactor:2.25,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Galaxy Tab S4 landscape",userAgent:"Mozilla/5.0 (Linux; Android 8.1.0; SM-T837A) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/70.0.3538.80 Safari/537.36",viewport:{width:1138,height:712,deviceScaleFactor:2.25,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPad",userAgent:"Mozilla/5.0 (iPad; CPU OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1",viewport:{width:768,height:1024,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPad landscape",userAgent:"Mozilla/5.0 (iPad; CPU OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1",viewport:{width:1024,height:768,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPad (gen 6)",userAgent:"Mozilla/5.0 (iPad; CPU OS 12_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:768,height:1024,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPad (gen 6) landscape",userAgent:"Mozilla/5.0 (iPad; CPU OS 12_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:1024,height:768,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPad (gen 7)",userAgent:"Mozilla/5.0 (iPad; CPU OS 12_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:810,height:1080,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPad (gen 7) landscape",userAgent:"Mozilla/5.0 (iPad; CPU OS 12_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:1080,height:810,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPad Mini",userAgent:"Mozilla/5.0 (iPad; CPU OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1",viewport:{width:768,height:1024,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPad Mini landscape",userAgent:"Mozilla/5.0 (iPad; CPU OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1",viewport:{width:1024,height:768,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPad Pro",userAgent:"Mozilla/5.0 (iPad; CPU OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1",viewport:{width:1024,height:1366,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPad Pro landscape",userAgent:"Mozilla/5.0 (iPad; CPU OS 11_0 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) Version/11.0 Mobile/15A5341f Safari/604.1",viewport:{width:1366,height:1024,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPad Pro 11",userAgent:"Mozilla/5.0 (iPad; CPU OS 12_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:834,height:1194,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPad Pro 11 landscape",userAgent:"Mozilla/5.0 (iPad; CPU OS 12_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:1194,height:834,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 4",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 7_1_2 like Mac OS X) AppleWebKit/537.51.2 (KHTML, like Gecko) Version/7.0 Mobile/11D257 Safari/9537.53",viewport:{width:320,height:480,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 4 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 7_1_2 like Mac OS X) AppleWebKit/537.51.2 (KHTML, like Gecko) Version/7.0 Mobile/11D257 Safari/9537.53",viewport:{width:480,height:320,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 5",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 10_3_1 like Mac OS X) AppleWebKit/603.1.30 (KHTML, like Gecko) Version/10.0 Mobile/14E304 Safari/602.1",viewport:{width:320,height:568,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 5 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 10_3_1 like Mac OS X) AppleWebKit/603.1.30 (KHTML, like Gecko) Version/10.0 Mobile/14E304 Safari/602.1",viewport:{width:568,height:320,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 6",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:375,height:667,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 6 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:667,height:375,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 6 Plus",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:414,height:736,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 6 Plus landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:736,height:414,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 7",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:375,height:667,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 7 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:667,height:375,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 7 Plus",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:414,height:736,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 7 Plus landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:736,height:414,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 8",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:375,height:667,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 8 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:667,height:375,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 8 Plus",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:414,height:736,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 8 Plus landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:736,height:414,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone SE",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 10_3_1 like Mac OS X) AppleWebKit/603.1.30 (KHTML, like Gecko) Version/10.0 Mobile/14E304 Safari/602.1",viewport:{width:320,height:568,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone SE landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 10_3_1 like Mac OS X) AppleWebKit/603.1.30 (KHTML, like Gecko) Version/10.0 Mobile/14E304 Safari/602.1",viewport:{width:568,height:320,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone SE (3rd gen)",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/603.1.30 (KHTML, like Gecko) Version/26.5 Mobile/19E241 Safari/602.1",viewport:{width:375,height:667,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone SE (3rd gen) landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/603.1.30 (KHTML, like Gecko) Version/26.5 Mobile/19E241 Safari/602.1",viewport:{width:667,height:375,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone X",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:375,height:812,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone X landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 11_0 like Mac OS X) AppleWebKit/604.1.38 (KHTML, like Gecko) Version/11.0 Mobile/15A372 Safari/604.1",viewport:{width:812,height:375,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone XR",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 12_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.0 Mobile/15E148 Safari/604.1",viewport:{width:414,height:896,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone XR landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 12_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/12.0 Mobile/15E148 Safari/604.1",viewport:{width:896,height:414,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 11",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 13_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1 Mobile/15E148 Safari/604.1",viewport:{width:414,height:828,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 11 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 13_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1 Mobile/15E148 Safari/604.1",viewport:{width:828,height:414,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 11 Pro",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 13_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1 Mobile/15E148 Safari/604.1",viewport:{width:375,height:812,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 11 Pro landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 13_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1 Mobile/15E148 Safari/604.1",viewport:{width:812,height:375,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 11 Pro Max",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 13_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1 Mobile/15E148 Safari/604.1",viewport:{width:414,height:896,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 11 Pro Max landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 13_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1 Mobile/15E148 Safari/604.1",viewport:{width:896,height:414,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 12",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:390,height:844,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 12 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:844,height:390,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 12 Pro",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:390,height:844,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 12 Pro landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:844,height:390,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 12 Pro Max",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:428,height:926,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 12 Pro Max landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:926,height:428,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 12 Mini",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:375,height:812,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 12 Mini landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 14_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:812,height:375,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 13",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:390,height:844,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 13 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:844,height:390,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 13 Pro",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:390,height:844,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 13 Pro landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:844,height:390,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 13 Pro Max",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:428,height:926,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 13 Pro Max landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:926,height:428,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 13 Mini",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:375,height:812,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 13 Mini landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.4 Mobile/15E148 Safari/604.1",viewport:{width:812,height:375,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 14",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",viewport:{width:390,height:663,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 14 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",viewport:{width:750,height:340,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 14 Plus",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",viewport:{width:428,height:745,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 14 Plus landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",viewport:{width:832,height:378,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 14 Pro",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",viewport:{width:393,height:659,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 14 Pro landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",viewport:{width:734,height:343,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 14 Pro Max",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",viewport:{width:430,height:739,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 14 Pro Max landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",viewport:{width:814,height:380,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 15",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",viewport:{width:393,height:659,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 15 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",viewport:{width:734,height:343,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 15 Plus",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",viewport:{width:430,height:739,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 15 Plus landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",viewport:{width:814,height:380,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 15 Pro",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",viewport:{width:393,height:659,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 15 Pro landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",viewport:{width:734,height:343,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 15 Pro Max",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",viewport:{width:430,height:739,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 15 Pro Max landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",viewport:{width:814,height:380,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 16",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:393,height:659,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 16 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:734,height:343,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 16 Plus",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:430,height:739,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 16 Plus landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:814,height:380,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 16 Pro",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:402,height:681,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 16 Pro landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:756,height:352,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 16 Pro Max",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:440,height:763,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 16 Pro Max landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:838,height:390,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 16e",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:390,height:651,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 16e landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:726,height:340,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 17",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:402,height:681,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 17 landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:756,height:352,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone Air",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:420,height:719,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone Air landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:794,height:370,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 17 Pro",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:402,height:681,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 17 Pro landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:756,height:352,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 17 Pro Max",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:440,height:763,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 17 Pro Max landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:838,height:390,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"iPhone 17e",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:390,height:651,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"iPhone 17e landscape",userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.5 Mobile/15E148 Safari/604.1",viewport:{width:726,height:340,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"JioPhone 2",userAgent:"Mozilla/5.0 (Mobile; LYF/F300B/LYF-F300B-001-01-15-130718-i;Android; rv:48.0) Gecko/48.0 Firefox/48.0 KAIOS/2.5",viewport:{width:240,height:320,deviceScaleFactor:1,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"JioPhone 2 landscape",userAgent:"Mozilla/5.0 (Mobile; LYF/F300B/LYF-F300B-001-01-15-130718-i;Android; rv:48.0) Gecko/48.0 Firefox/48.0 KAIOS/2.5",viewport:{width:320,height:240,deviceScaleFactor:1,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Kindle Fire HDX",userAgent:"Mozilla/5.0 (Linux; U; en-us; KFAPWI Build/JDQ39) AppleWebKit/535.19 (KHTML, like Gecko) Silk/3.13 Safari/535.19 Silk-Accelerated=true",viewport:{width:800,height:1280,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Kindle Fire HDX landscape",userAgent:"Mozilla/5.0 (Linux; U; en-us; KFAPWI Build/JDQ39) AppleWebKit/535.19 (KHTML, like Gecko) Silk/3.13 Safari/535.19 Silk-Accelerated=true",viewport:{width:1280,height:800,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"LG Optimus L70",userAgent:"Mozilla/5.0 (Linux; U; Android 4.4.2; en-us; LGMS323 Build/KOT49I.MS32310c) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:384,height:640,deviceScaleFactor:1.25,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"LG Optimus L70 landscape",userAgent:"Mozilla/5.0 (Linux; U; Android 4.4.2; en-us; LGMS323 Build/KOT49I.MS32310c) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:640,height:384,deviceScaleFactor:1.25,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Microsoft Lumia 550",userAgent:"Mozilla/5.0 (Windows Phone 10.0; Android 4.2.1; Microsoft; Lumia 550) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2486.0 Mobile Safari/537.36 Edge/14.14263",viewport:{width:640,height:360,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Microsoft Lumia 950",userAgent:"Mozilla/5.0 (Windows Phone 10.0; Android 4.2.1; Microsoft; Lumia 950) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2486.0 Mobile Safari/537.36 Edge/14.14263",viewport:{width:360,height:640,deviceScaleFactor:4,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Microsoft Lumia 950 landscape",userAgent:"Mozilla/5.0 (Windows Phone 10.0; Android 4.2.1; Microsoft; Lumia 950) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2486.0 Mobile Safari/537.36 Edge/14.14263",viewport:{width:640,height:360,deviceScaleFactor:4,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nexus 10",userAgent:"Mozilla/5.0 (Linux; Android 6.0.1; Nexus 10 Build/MOB31T) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Safari/537.36",viewport:{width:800,height:1280,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nexus 10 landscape",userAgent:"Mozilla/5.0 (Linux; Android 6.0.1; Nexus 10 Build/MOB31T) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Safari/537.36",viewport:{width:1280,height:800,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nexus 4",userAgent:"Mozilla/5.0 (Linux; Android 4.4.2; Nexus 4 Build/KOT49H) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:384,height:640,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nexus 4 landscape",userAgent:"Mozilla/5.0 (Linux; Android 4.4.2; Nexus 4 Build/KOT49H) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:640,height:384,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nexus 5",userAgent:"Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:360,height:640,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nexus 5 landscape",userAgent:"Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:640,height:360,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nexus 5X",userAgent:"Mozilla/5.0 (Linux; Android 8.0.0; Nexus 5X Build/OPR4.170623.006) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:412,height:732,deviceScaleFactor:2.625,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nexus 5X landscape",userAgent:"Mozilla/5.0 (Linux; Android 8.0.0; Nexus 5X Build/OPR4.170623.006) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:732,height:412,deviceScaleFactor:2.625,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nexus 6",userAgent:"Mozilla/5.0 (Linux; Android 7.1.1; Nexus 6 Build/N6F26U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:412,height:732,deviceScaleFactor:3.5,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nexus 6 landscape",userAgent:"Mozilla/5.0 (Linux; Android 7.1.1; Nexus 6 Build/N6F26U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:732,height:412,deviceScaleFactor:3.5,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nexus 6P",userAgent:"Mozilla/5.0 (Linux; Android 8.0.0; Nexus 6P Build/OPP3.170518.006) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:412,height:732,deviceScaleFactor:3.5,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nexus 6P landscape",userAgent:"Mozilla/5.0 (Linux; Android 8.0.0; Nexus 6P Build/OPP3.170518.006) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:732,height:412,deviceScaleFactor:3.5,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nexus 7",userAgent:"Mozilla/5.0 (Linux; Android 6.0.1; Nexus 7 Build/MOB30X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Safari/537.36",viewport:{width:600,height:960,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nexus 7 landscape",userAgent:"Mozilla/5.0 (Linux; Android 6.0.1; Nexus 7 Build/MOB30X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Safari/537.36",viewport:{width:960,height:600,deviceScaleFactor:2,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nokia Lumia 520",userAgent:"Mozilla/5.0 (compatible; MSIE 10.0; Windows Phone 8.0; Trident/6.0; IEMobile/10.0; ARM; Touch; NOKIA; Lumia 520)",viewport:{width:320,height:533,deviceScaleFactor:1.5,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nokia Lumia 520 landscape",userAgent:"Mozilla/5.0 (compatible; MSIE 10.0; Windows Phone 8.0; Trident/6.0; IEMobile/10.0; ARM; Touch; NOKIA; Lumia 520)",viewport:{width:533,height:320,deviceScaleFactor:1.5,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Nokia N9",userAgent:"Mozilla/5.0 (MeeGo; NokiaN9) AppleWebKit/534.13 (KHTML, like Gecko) NokiaBrowser/8.5.0 Mobile Safari/534.13",viewport:{width:480,height:854,deviceScaleFactor:1,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Nokia N9 landscape",userAgent:"Mozilla/5.0 (MeeGo; NokiaN9) AppleWebKit/534.13 (KHTML, like Gecko) NokiaBrowser/8.5.0 Mobile Safari/534.13",viewport:{width:854,height:480,deviceScaleFactor:1,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Pixel 2",userAgent:"Mozilla/5.0 (Linux; Android 8.0; Pixel 2 Build/OPD3.170816.012) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:411,height:731,deviceScaleFactor:2.625,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Pixel 2 landscape",userAgent:"Mozilla/5.0 (Linux; Android 8.0; Pixel 2 Build/OPD3.170816.012) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:731,height:411,deviceScaleFactor:2.625,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Pixel 2 XL",userAgent:"Mozilla/5.0 (Linux; Android 8.0.0; Pixel 2 XL Build/OPD1.170816.004) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:411,height:823,deviceScaleFactor:3.5,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Pixel 2 XL landscape",userAgent:"Mozilla/5.0 (Linux; Android 8.0.0; Pixel 2 XL Build/OPD1.170816.004) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/75.0.3765.0 Mobile Safari/537.36",viewport:{width:823,height:411,deviceScaleFactor:3.5,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Pixel 3",userAgent:"Mozilla/5.0 (Linux; Android 9; Pixel 3 Build/PQ1A.181105.017.A1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/66.0.3359.158 Mobile Safari/537.36",viewport:{width:393,height:786,deviceScaleFactor:2.75,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Pixel 3 landscape",userAgent:"Mozilla/5.0 (Linux; Android 9; Pixel 3 Build/PQ1A.181105.017.A1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/66.0.3359.158 Mobile Safari/537.36",viewport:{width:786,height:393,deviceScaleFactor:2.75,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Pixel 4",userAgent:"Mozilla/5.0 (Linux; Android 10; Pixel 4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/81.0.4044.138 Mobile Safari/537.36",viewport:{width:353,height:745,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Pixel 4 landscape",userAgent:"Mozilla/5.0 (Linux; Android 10; Pixel 4) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/81.0.4044.138 Mobile Safari/537.36",viewport:{width:745,height:353,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Pixel 4a (5G)",userAgent:"Mozilla/5.0 (Linux; Android 11; Pixel 4a (5G)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4812.0 Mobile Safari/537.36",viewport:{width:353,height:745,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Pixel 4a (5G) landscape",userAgent:"Mozilla/5.0 (Linux; Android 11; Pixel 4a (5G)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4812.0 Mobile Safari/537.36",viewport:{width:745,height:353,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Pixel 5",userAgent:"Mozilla/5.0 (Linux; Android 11; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4812.0 Mobile Safari/537.36",viewport:{width:393,height:851,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Pixel 5 landscape",userAgent:"Mozilla/5.0 (Linux; Android 11; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4812.0 Mobile Safari/537.36",viewport:{width:851,height:393,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}},{name:"Moto G4",userAgent:"Mozilla/5.0 (Linux; Android 7.0; Moto G (4)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4812.0 Mobile Safari/537.36",viewport:{width:360,height:640,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!1}},{name:"Moto G4 landscape",userAgent:"Mozilla/5.0 (Linux; Android 7.0; Moto G (4)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4812.0 Mobile Safari/537.36",viewport:{width:640,height:360,deviceScaleFactor:3,isMobile:!0,hasTouch:!0,isLandscape:!0}}],bu={};for(let r of T3)bu[r.name]=r;ku=Object.freeze(bu)});var Po,vu=I(()=>{Po=class{static{l(this,"TaskQueue")}#e;constructor(){this.#e=Promise.resolve()}postTask(e){let t=this.#e.then(e);return this.#e=t.then(()=>{},()=>{}),t}}});var Cu,Pu=I(()=>{Cu=Object.freeze({chrome:"159.0.8154.59","chrome-headless-shell":"159.0.8154.59",firefox:"stable_162.0"})});var li={};nh(li,{ARIAQueryHandler:()=>Zt,AsyncDisposableStack:()=>La,AsyncDisposableStackPolyfill:()=>Li,AsyncIterableUtil:()=>wt,Browser:()=>dr,BrowserContext:()=>pr,BrowserWebSocketTransport:()=>Fa,CDPSession:()=>sa,CDPSessionEvent:()=>ae,Callback:()=>Ri,CallbackRegistry:()=>fa,ConnectionClosedError:()=>ir,ConsoleMessage:()=>ha,CustomQueryHandlerRegistry:()=>Fi,DEBUG_PREFIXES:()=>B,DEFAULT_INTERCEPT_RESOLUTION_PRIORITY:()=>Kc,DEFAULT_VIEWPORT:()=>yn,Deferred:()=>Y,DelegatedLocator:()=>gr,DeviceRequestPrompt:()=>Yr,Dialog:()=>Ar,DisposableStack:()=>ue,DisposableStackPolyfill:()=>xi,ElementHandle:()=>qn,EventEmitter:()=>U,Extension:()=>ni,FileChooser:()=>vr,FilteredLocator:()=>wr,Frame:()=>Un,FrameEvent:()=>je,FunctionLocator:()=>ca,HTTPRequest:()=>Ka,HTTPResponse:()=>Vr,InterceptResolutionAction:()=>Oe,JSHandle:()=>Et,Keyboard:()=>Xr,KnownDevices:()=>ku,LazyArg:()=>Qe,Locator:()=>Mt,LocatorEvent:()=>la,MappedLocator:()=>yr,Mouse:()=>Zr,MouseButton:()=>Ne,MouseStateTracker:()=>ei,Mutex:()=>Kt,NETWORK_IDLE_TIME:()=>vn,NetworkManagerEvent:()=>pe,NodeLocator:()=>Nt,PQueryHandler:()=>Ir,PUPPETEER_REVISIONS:()=>Cu,Page:()=>kr,PierceQueryHandler:()=>Br,ProtocolError:()=>mt,Puppeteer:()=>si,PuppeteerError:()=>oa,PuppeteerURL:()=>it,PuppeteerWorkers:()=>en,QueryHandler:()=>Je,RETRY_DELAY:()=>mr,RaceLocator:()=>Ii,Realm:()=>Nr,RemoteException:()=>Er,SOURCE_URL_REGEX:()=>Ai,STATUS_TEXTS:()=>Zn,ScreenRecording:()=>ti,ScriptInjector:()=>Ni,SecurityDetails:()=>qr,SuppressedError:()=>oc,Target:()=>fr,TargetCloseError:()=>Se,TargetType:()=>xe,TaskManager:()=>Or,TaskQueue:()=>Po,TextQueryHandler:()=>jr,TimeoutError:()=>ft,TimeoutSettings:()=>Ot,TouchError:()=>Yt,Touchscreen:()=>Qr,UTILITY_WORLD_NAME:()=>Ti,UnsupportedOperation:()=>rt,WEB_PERMISSION_TO_PROTOCOL_PERMISSION:()=>Pn,WaitTask:()=>Kr,WebWorker:()=>ua,WebWorkerEvent:()=>Te,XPathQueryHandler:()=>Dr,_keyDefinitions:()=>Yi,acquire:()=>I3,assert:()=>R,assertSupportedUrlRestrictions:()=>ur,asyncDisposeSymbol:()=>le,bindIsolatedHandle:()=>se,connect:()=>x3,createIncrementalIdGenerator:()=>Rt,createProtocolErrorMessage:()=>Pr,customQueryHandlers:()=>ja,debug:()=>aa,default:()=>Ha,disposeSymbol:()=>J,evaluationString:()=>sr,filterAsync:()=>Dt,fromAbortSignal:()=>nt,fromEmitterEvent:()=>Ee,getQueryHandlerAndSelector:()=>ga,getReadableAsTypedArray:()=>lr,getReadableFromProtocolStream:()=>cr,getSourcePuppeteerURLIfAvailable:()=>bn,getSourceUrlComment:()=>Sn,handleError:()=>Ur,headersArray:()=>Vi,headersInputToRecord:()=>Ui,history:()=>L3,isDate:()=>rc,isErrnoException:()=>uc,isErrorLike:()=>ge,isNumber:()=>ds,isPlainObject:()=>tc,isRegExp:()=>ac,isString:()=>ut,launch:()=>_3,limits:()=>z3,normalizeHeaderValue:()=>Qn,normalizeHeadersInput:()=>Xn,paperFormats:()=>nr,parsePDFOptions:()=>Cn,parsePSelectors:()=>Gn,rewriteError:()=>ji,scriptInjector:()=>ma,sessions:()=>B3,setDefaultScreenshotOptions:()=>gs,supportedMetrics:()=>En,throwIfDetached:()=>fe,timeout:()=>$e,transposeIterableHandle:()=>_r,unitToPixels:()=>Ei,validateDialogType:()=>kn,withSourcePuppeteerURLIfNone:()=>ve});import tn from"node:fs";import A3 from"node:path";var Ha,x3,L3,_3,z3,B3,I3,ci=I(()=>{yu();Ut();Mn();fs();Ze();Vs();Es();$n();r1();Rr();qi();Fs();$s();Mr();Tn();Ds();Zs();_a();Sr();br();o1();zn();Nn();An();Hn();oe();Su();Ie();_e();ws();Wn();Rn();zr();Js();Cr();hs();xs();Ls();_s();s1();Xt();bs();Fn();Hs();vu();zs();Bi();Ys();Le();js();Bs();Pu();Me();Xe();zi();et();xr();ye();Gs();hr();Object.assign(Pe.value,{path:A3,readFile:l((r,e)=>tn.promises.readFile(r,e?{encoding:e}:void 0),"readFile"),writeFile:l(async(r,e)=>{await tn.promises.writeFile(r,e)},"writeFile"),openFileForWriting:l(r=>tn.promises.open(r,"w+"),"openFileForWriting"),createWriteStream:l((r,e)=>tn.createWriteStream(r,{encoding:e?.encoding,flags:e?.overwrite===!1?"wx":"w"}),"createWriteStream"),mkdir:l(async(r,e)=>{await tn.promises.mkdir(r,e)},"mkdir")});Ha=new en,x3=Ha.connect,L3=Ha.history,_3=Ha.launch,z3=Ha.limits,B3=Ha.sessions,I3=Ha.acquire});var Io=l(r=>r.replace(/&nbsp;|&#160;/g," ").replace(/&amp;/g,"&").replace(/&(rsquo|lsquo|#8217|#8216|#0?39|apos);/g,"\u2019").replace(/&(quot|ldquo|rdquo|#8220|#8221|laquo|raquo);/g,'"').replace(/&euro;/g,"\u20AC").replace(/&pound;/g,"\xA3").replace(/&(ndash|mdash|#8211|#8212);/g,"-").replace(/&#(\d+);/g,(e,t)=>{try{return String.fromCodePoint(+t)}catch{return" "}}).replace(/&([aeiouncy])(acute|grave|circ|uml|tilde|cedil|ring|slash);/gi,(e,t,a)=>(t+{acute:"\u0301",grave:"\u0300",circ:"\u0302",uml:"\u0308",tilde:"\u0303",cedil:"\u0327",ring:"\u030A",slash:""}[a.toLowerCase()]).normalize("NFC")),"un"),_1=l(r=>Io(r.replace(/<(script|style|noscript|svg|template|head)\b[\s\S]*?<\/\1>/gi," ").replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr|\/section|\/article|\/span|\/td)\b[^>]*>/gi,`
`).replace(/<[^>]+>/g," ")).replace(/[ \t\r\f\v]+/g," ").replace(/ ?\n[\n ]*/g,`
`).trim(),"textOf"),jo=[[/\b(menus?|carte|karte|speisekarte|carta|men[uú]|ment?|food|eat|mad|mat|cuisine|cucina|comida|platos)\b/i,3],[/\b(team|chefs?|about|(our|the) story|story|people|family|founders?|who we are|om ?os|om oss|om|holdet|historien?|equipe|équipe|equipo|equip|equipa|nosotros|nosaltres|quienes|quiénes|sobre|chi siamo|storia|famiglia|persone|lo chef|ueber uns|über|geschichte|qui sommes|kitchen|kjøkken|køkken|kök|restaurant|maison|histoire|historia|història)\b/i,2],[/\b(press|presse|prensa|stampa|reviews?|awards?|news)\b/i,1],[/\b(private|events?|group|selskab|privat|terrace|terrasse|terraza)\b/i,1]],z1=l((r,e)=>{let t=new Map,a=new URL(e).hostname.replace(/^www\./,"");for(let n of r.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]{0,200}?)<\/a>/gi)){let o;try{o=new URL(n[1].replace(/&amp;/g,"&"),e)}catch{continue}if(o.protocol!=="https:"||o.hostname.replace(/^www\./,"")!==a||/\.(pdf|jpe?g|png|webp|zip|ics)$/i.test(o.pathname)||/cart|shop|privacy|cookie|terms|login|wp-|gift|job|career/i.test(o.pathname))continue;let s=decodeURI(o.pathname).replace(/[-_/]+/g," ")+" "+n[2].replace(/<[^>]+>/g," "),c=0,h=-1;if(jo.forEach(([d,p],f)=>{d.test(s)&&p>c&&(c=p,h=f)}),c&&o.pathname.length>1){let d=o.origin+o.pathname,p=t.get(d);(!p||p.s<c)&&t.set(d,{u:d,s:c,g:h})}}let i=[];for(let n of[0,1,2,3])i.push(...[...t.values()].filter(o=>o.g===n).sort((o,s)=>o.u.length-s.u.length).slice(0,n===1?3:n<1?2:1));return i.sort((n,o)=>o.s-n.s).slice(0,6).map(n=>n.u)},"linksOf"),x1={mo:"mon",tu:"tue",we:"wed",th:"thu",fr:"fri",sa:"sat",su:"sun"},L1=l(r=>{let e=String(r||"").match(/^T?(\d{1,2}):(\d\d)/);return e&&+e[1]<25?String(+e[1]%24).padStart(2,"0")+":"+e[2]:""},"clk"),B1=l(r=>{let e={},t=[];for(let a of r.matchAll(/<script[^>]+ld\+json[^>]*>([\s\S]*?)<\/script>/gi))try{let i=l(n=>{Array.isArray(n)?n.forEach(i):n&&typeof n=="object"&&(t.push(n),n["@graph"]&&i(n["@graph"]))},"w");i(JSON.parse(a[1].trim()))}catch{}for(let a of t){if(!/restaurant|bar|cafe|foodestablishment|localbusiness|bakery|winery|brewery/i.test([a["@type"]].flat().join()))continue;let i=[a.servesCuisine].flat().filter(o=>typeof o=="string").flatMap(o=>o.split(",")).map(o=>o.trim()).filter(o=>o&&o.length<30);i.length&&(e.cuisine??=Io(i.slice(0,2).join(", "))),typeof a.priceRange=="string"&&a.priceRange.length<24&&/\d|[$€£]{1,4}/.test(a.priceRange)&&(e.price??=Io(a.priceRange)),typeof a.telephone=="string"&&(e.phone??=a.telephone.slice(0,24));let n=[a.openingHoursSpecification].flat().filter(o=>o&&o.dayOfWeek&&o.opens);if(n.length&&!e.hours){let o=Object.fromEntries(Object.values(x1).map(s=>[s,[]]));for(let s of n){let c=L1(s.opens),h=L1(s.closes);if(!(!c||!h))for(let d of[s.dayOfWeek].flat()){let p=x1[String(d?.["@id"]||d).replace(/^.*\//,"").slice(0,2).toLowerCase()];p&&c!==h&&o[p].push([c,h])}}Object.values(o).some(s=>s.length)&&(e.hours=o)}}return e},"plain"),oh=/\b(head chef|executive chef|opened (in|by)|since (19|20)\d\d|established|famil(y|ia|le|j)|brothers|sisters|born in|trained|propri[ée]taire|propietari|titolare|ejer|ägare|eier|inhaber|chef[- ]?(patron|owner|proprietor|de cuisine)|chefs?|køkkenchef|kjøkkensjef|kökschef|kökschefen|sjefen|kok(ken)?|cocinero|jefe de cocina|cuisinier|küchenchef|sommelier|restaurant manager|owner|founder|founded|fondat|grundlag)\b|michelin|guardian|times|eater|infatuation|time out|monde|figaro|fooding|berlingske|politiken|repsol|bib gourmand|\bstars?\b|terrace|terrasse|terraza|terrazza|outdoor|uteserver|udeserver|al fresco|private (dining|room|hire)|privatis|chambre s|selskabs|reservado|£ ?\d|€ ?\d|\d ?€|\bkr\.? ?\d|\d+ ?(kr|dkk|sek|nok|chf)\b/i,I1=l(r=>{let e=new Set,t=5200,a=[];for(let{u:i,t:n}of r){let o=n.split(`
`).map(f=>f.trim()).filter(f=>f.length>2&&f.length<500),s=new Set,c=jo[0][0].test(decodeURI(new URL(i).pathname).replace(/[-_/]+/g," ")),h=!c&&jo[1][0].test(decodeURI(new URL(i).pathname).replace(/[-_/]+/g," ")),d=0;if(o.forEach((f,u)=>{if(h&&f.length>60&&d<16&&(s.add(u),d++),oh.test(f))for(let m=u-1;m<=u+1;m++)o[m]&&s.add(m);c&&f.length>8&&d<45&&(s.add(u),d++)}),!a.length)for(let f=0;f<10;f++)o[f]?.length>40&&s.add(f);let p="";for(let f of[...s].sort((u,m)=>u-m)){let u=o[f].slice(0,260);e.has(u)||p.length>2e3||(e.add(u),p+=u+`
`)}if(p=p.slice(0,t),p.length>60&&(a.push(`PAGE ${a.length+1} ${i}
${p}`),t-=p.length),t<200)break}return a.join(`
`)},"gist"),j1=`You read lines from a restaurant's own website and return facts as ONE JSON object, every sentence and job title in English, nothing else. Use only what the lines say. Leave out what is not there. Names of dishes, people and papers must be copied exactly as written.
{"cuisine":"two or three words in English","price":"what a meal costs a person, like \u20AC30 to 50, only if prices are shown","chef":{"name":"","role":"Head chef","page":1},"team":[{"name":"","role":"","page":1}],"chefbio":"who the head chef is: background, training, how they cook, in English, your own words, under 45 words","before":[{"place":"where the head chef worked before","page":1}],"owners":[{"name":"","role":"Owner","page":1}],"story":"who opened the place, when and why, in English, your own words, under 50 words","opened":"year","dishes":[{"name":"","why":"plain English translation, under 10 words, left out when unsure"}],"terrace":true,"private":"private room or hire, in English, under 14 words","press":[{"outlet":"Michelin Guide","say":"what they said, in your own words in English, under 18 words","score":"","page":1}]}
chef is only the person who runs the kitchen today, never a founder from the past. Such a person belongs under owners with the role Founder. owners are only people the lines call owner or founder of this very place, never wine makers, suppliers or guests. At most 5 dishes, prefer the signature ones, no drinks, no set menus, no packages. At most 6 people, only those presented as staff. press is only guides, papers, awards and critics, never guests.`,Va=l((r,e)=>{let a=l(i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(),"n")(String(e||""));return a.length>2&&r.includes(a)},"has"),_o=l(r=>r.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," "),"norm"),at=l((r,e)=>String(r??"").replace(/\s+/g," ").trim().slice(0,e),"cut"),zo=l(r=>{let e=at(r,60);return e===e.toUpperCase()?e.toLowerCase().replace(/(^|[\s'’-])\p{L}/gu,t=>t.toUpperCase()):e},"tidy"),Bo=l(r=>/^[\p{Lu}][\p{L}’'.-]+( [\p{L}’'.-]+){1,3}$/u.test(at(r,60)),"person"),D1=l((r,e,t)=>{let a=_o(t),i=l(y=>e[(+y||1)-1]?.u||e[0].u,"src"),n={};if(!r||typeof r!="object")return n;let o=l(y=>Array.isArray(y)?y:[],"L");typeof r.cuisine=="string"&&r.cuisine.length<40&&!/not |unknown|none|n\/a|unspecified/i.test(r.cuisine)&&(n.cuisine=at(r.cuisine,40)),typeof r.price=="string"&&/\d/.test(r.price)&&(r.price.match(/\d+/g)||[]).every(y=>t.includes(y))&&(n.price=at(r.price,24)),r.chef&&Bo(r.chef.name)&&Va(a,r.chef.name)&&(n.chef={name:zo(r.chef.name),role:at(r.chef.role||"Head chef",40),src:i(r.chef.page)});let s=l((y,P)=>typeof y=="string"&&y.length>40&&!/your own words|under \d+ words|in english|not (mentioned|specified|stated|provided)|no information/i.test(y)&&(y.match(/\d{2,}/g)||[]).every(E=>t.includes(E))?at(y,P):"","say"),c=n.chef&&s(r.chefbio,340),h=s(r.story,380);c&&(n.chef.bio=c),h&&(n.story=h),/^(1[6-9]|20)\d\d$/.test(String(r.opened))&&t.includes(String(r.opened))&&(n.opened=String(r.opened));let d=l((y,P)=>{let E=_o(y).trim();for(let x=a.indexOf(E);x>=0;x=a.indexOf(E,x+1)){let _=a.slice(Math.max(0,x-170),x+E.length+170).match(P);if(_)return _[0]}return""},"by"),p=/found|grundl|gr[uu]nd|stift|fond(at|e|o)|start(ed|et)|open(ed|ing)|abnede|created|childhood/,f=/own|partner|propriet|titolare|\bejer|agare|\beier|inhaber|patron|due[nñ]|famil|brothers|couple|restaurateur/,u=o(r.owners).filter(y=>Bo(y?.name)&&Va(a,y.name)&&(d(y.name,p)||d(y.name,f))).slice(0,4).map(y=>({name:zo(y.name),role:!y.role||/or founder|^owner$/i.test(y.role)?d(y.name,f)||!d(y.name,p)?"Owner":"Founder":at(y.role,40),src:i(y.page)}));u.length&&(n.owners=u),n.o2=2;let m=o(r.team).filter(y=>Bo(y?.name)&&Va(a,y.name)&&y.name!==n.chef?.name).slice(0,6).map(y=>({name:zo(y.name),role:at(y.role,40),src:i(y.page)}));m.length&&(n.team=m);let g=n.chef?o(r.before).filter(y=>Va(a,y?.place)).slice(0,6).map(y=>({place:at(y.place,60),src:i(y.page)})):[];g.length&&(n.before=g);let w=o(r.dishes).filter(y=>Va(a,y?.name)&&y.name.length<80&&!/\bmenu\b|package|group dining|buffet|gift|voucher/i.test(y.name)).slice(0,5).map(y=>({name:at(y.name,70),why:(P=>P.length&&P.filter(E=>a.includes(E)).length>=P.length*.6)(_o(y.why||"").split(" ").filter(P=>P.length>3))?at(y.why,90):""}));w.length&&(n.dishes=w),r.terrace===!0&&/terra|outdoor|al fresco|patio|garden|udeserv|uteserv|have\b|jard/i.test(t)&&(n.terrace=!0),typeof r.private=="string"&&r.private.length>4&&/privat|group|event|selskab|chambre|reservado|hire/i.test(t)&&(n.priv=at(r.private,110));let b=o(r.press).filter(y=>Va(a,y?.outlet)&&y.say).slice(0,5).map(y=>({outlet:at(y.outlet,50),say:at(y.say,160),score:y.score&&t.includes(String(y.score))?at(y.score,24):"",src:i(y.page)}));return b.length&&(n.press=b),n},"check");var sh=40075016686e-3,va=Math.PI/180,sn=l((r,e,t=14)=>{let a=2**t,i=Math.sin(r*va);return[(e+180)/360*a,(.5-Math.log((1+i)/(1-i))/(4*Math.PI))*a]},"tileAt"),K1=l(r=>{let e=new Uint8Array(r),t=new DataView(e.buffer,e.byteOffset,e.byteLength),a=new TextDecoder,i=0,n=l(()=>{let c=0,h=1,d;do d=e[i++],c+=(d&127)*h,h*=128;while(d>127);return c},"vi"),o=l(c=>{if(c===0)n();else if(c===1)i+=8;else if(c===2){let h=n();i+=h}else i+=4},"skip"),s=[];for(;i<e.length;){let c=n();if(c>>3!==3){o(c&7);continue}let h=n()+i,d=i,p="";for(;i<h;){let b=n();if(b>>3===1){let y=n();p=a.decode(e.subarray(i,i+y));break}o(b&7)}if(p!=="building"){i=h;continue}i=d;let f=[],u=[],m=[],g=4096;for(;i<h;){let b=n(),y=b>>3;if(y===2){let P=n();f.push([i,i+P]),i+=P}else if(y===3){let P=n();u.push(a.decode(e.subarray(i,i+P))),i+=P}else if(y===4){let P=n()+i,E=null;for(;i<P;){let x=n(),_=x>>3;if(_===2)E=t.getFloat32(i,!0),i+=4;else if(_===3)E=t.getFloat64(i,!0),i+=8;else if(_===4||_===5)E=n();else if(_===6){let T=n();E=T%2?-(T+1)/2:T/2}else o(x&7)}m.push(E)}else y===5?g=n():o(b&7)}let w=u.indexOf("render_height");for(let[b,y]of f){i=b;let P=8,E=null;for(;i<y;){let C=n(),L=C>>3;if(L===2){let F=n()+i;for(;i<F;){let re=n(),de=n();re===w&&m[de]>0&&(P=m[de])}}else if(L===4){let F=n();E=[i,i+F],i+=F}else o(C&7)}if(!E)continue;i=E[0];let x=0,_=0,T=null,k=l(()=>{let C=n();return C%2?-(C+1)/2:C/2},"zz");for(;i<E[1];){let C=n(),L=C&7,F=C>>3;if(L===7){T=null;continue}for(;F--;)x+=k(),_+=k(),L===1?s.push({h:P,r:T=[[x/g,_/g]]}):T?.push([x/g,_/g])}}i=h}return s},"houses"),R1=l((r,e,t)=>{let a=!1;for(let i=0,n=r.length-1;i<r.length;n=i++)r[i][1]>t!=r[n][1]>t&&e<(r[n][0]-r[i][0])*(t-r[i][1])/(r[n][1]-r[i][1])+r[i][0]&&(a=!a);return a},"inside"),lh=l(r=>{let e=r.filter(s=>{let c=1e9;for(let h of s.r)c=Math.min(c,Math.abs(h[0])+Math.abs(h[1]));return c<340||R1(s.r,0,0)}),t=l((s,c)=>!e.some(h=>R1(h.r,s,c)),"out"),a=[];for(let s=0;s<24;s++){let c=s*15*va,h=Math.sin(c),d=Math.cos(c);for(let p=0;p<=45;p+=1.5)if(t(h*p,d*p)){a.push([p,h*(p+3),d*(p+3)]);break}}let i=a.sort((s,c)=>s[0]-c[0]).filter(s=>t(s[1],s[2])).slice(0,3);if(!i.length)return null;let n=i.map(([,s,c])=>{let h=new Float64Array(72);for(let d of e)for(let p=0;p<d.r.length;p++){let f=d.r[p],u=d.r[(p+1)%d.r.length],m=f[0]-s,g=f[1]-c,w=u[0]-f[0],b=u[1]-f[1],y=Math.atan2(m,g)/va,P=(Math.atan2(m+w,g+b)/va-y+540)%360-180;P<0&&(y+=P,P=-P);for(let E=Math.ceil(y/5);E<=(y+P)/5;E++){let x=E*5*va,_=Math.sin(x),T=Math.cos(x),k=_*b-T*w;if(Math.abs(k)<1e-9)continue;let C=(m*b-g*w)/k;if(C>.3){let L=Math.atan((d.h-1.2)/C)/va,F=(E%72+72)%72;L>h[F]&&(h[F]=L)}}}return h}),o="";for(let s=0;s<72;s++){let c=n.map(h=>h[s]).sort((h,d)=>h-d)[n.length>>1];o+=String.fromCharCode(48+Math.max(0,Math.min(45,Math.round(c/2))))}return o},"horizon"),O1=l((r,e,t)=>{let[a,i]=sn(e,t),n=sh*Math.cos(e*va)/2**14,o=[];for(let[s,c,h]of r)for(let d of h){let p=d.r[0],f=(s+p[0]-a)*n,u=(i-c-p[1])*n;Math.abs(f)>420||Math.abs(u)>420||o.push({h:d.h,r:d.r.map(m=>[(s+m[0]-a)*n,(i-c-m[1])*n])})}return lh(o)},"around");import{DurableObject as Sa}from"cloudflare:workers";var N1=`Umm Al Quwain City|ae|25.56|55.56|63
Ras Al Khaimah City|ae|25.79|55.94|352
Zayed City|ae|23.65|53.71|63
Khawr Fakk\u0101n|ae|25.33|56.34|41
Dubai|ae|25.08|55.31|2957
Sharjah|ae|25.34|55.41|1324
Al Fujairah City|ae|25.12|56.34|87
Al Ain City|ae|24.19|55.76|55
Ajman City|ae|25.40|55.48|490
Abu Dhabi|ae|24.45|54.40|603
Khalifah A City|ae|24.43|54.60|85
Bani Yas City|ae|24.31|54.63|80
Musaffah|ae|24.36|54.48|243
Al Shamkhah City|ae|24.39|54.71|62
Reef Al Fujairah City|ae|25.14|56.25|82
Zaranj|af|30.96|61.86|50
Taloqan|af|36.74|69.53|64
Shibirgh\u0101n|af|36.67|65.75|56
Sar-e Pul|af|36.22|65.93|52
A\u012Bbak|af|36.26|68.02|48
Pul-e Khumr\u012B|af|35.94|68.72|56
Paghm\u0101n|af|34.59|68.95|49
Maymana|af|35.92|64.78|76
Maz\u0101r-e Shar\u012Bf|af|36.71|67.11|303
Lashkar G\u0101h|af|31.59|64.37|44
Kunduz|af|36.73|68.86|162
Kh\u014Dst|af|33.34|69.92|96
Khulm|af|36.70|67.70|65
Khanabad|af|36.68|69.12|72
Kandah\u0101r|af|31.61|65.71|391
Kabul|af|34.53|69.17|3044
Jal\u0101l\u0101b\u0101d|af|34.43|70.45|200
Her\u0101t|af|34.35|62.20|273
Ghazni|af|33.55|68.42|141
Gereshk|af|31.82|64.57|44
Gardez|af|33.60|69.23|104
Fayzabad|af|37.12|70.58|44
Farah|af|32.37|62.12|44
Charikar|af|35.01|69.17|54
B\u0101my\u0101n|af|34.82|67.83|62
Balkh|af|36.76|66.90|115
Baghl\u0101n|af|36.13|68.71|108
Asad\u0101b\u0101d|af|34.87|71.15|48
B\u0101z\u0101rak|af|35.31|69.52|65
Pogradec|al|40.90|20.65|62
Kor\xE7\xEB|al|40.62|20.78|58
Elbasan|al|41.11|20.08|101
Vlor\xEB|al|40.47|19.48|90
Tirana|al|41.33|19.82|375
Shkod\xEBr|al|42.07|19.51|88
Patos|al|40.68|19.62|60
Lushnj\xEB|al|40.94|19.70|41
Fier|al|40.72|19.56|56
Durr\xEBs|al|41.32|19.45|122
Berat|al|40.71|19.95|47
Yerevan|am|40.18|44.51|1093
Vagharshapat|am|40.17|44.29|47
Vanadzor|am|40.80|44.49|101
Hrazdan|am|40.50|44.77|41
Gyumri|am|40.79|43.85|148
Saurimo|ao|-9.66|20.39|40
U\xEDge|ao|-7.61|15.06|60
Soio|ao|-6.13|12.37|67
N\u2019dalatando|ao|-9.30|14.91|383
Malanje|ao|-9.54|16.34|87
Luanda|ao|-8.84|13.23|2776
Cabinda|ao|-5.55|12.20|66
Namibe|ao|-15.20|12.15|80
Lubango|ao|-14.92|13.49|103
Lobito|ao|-12.36|13.54|208
Cuito|ao|-12.38|16.93|114
Huambo|ao|-12.78|15.74|226
Benguela|ao|-12.58|13.41|151
Z\xE1rate|ar|-34.10|-59.03|89
Villa de Mayo|ar|-34.51|-58.68|43
Tortuguitas|ar|-34.48|-58.75|41
Tandil|ar|-37.32|-59.13|104
San Pedro|ar|-33.68|-59.67|47
San Lorenzo|ar|-28.13|-58.77|48
San Isidro|ar|-34.47|-58.53|45
Resistencia|ar|-27.46|-58.98|387
Reconquista|ar|-29.15|-59.65|90
Quilmes|ar|-34.73|-58.26|230
Puerto Eldorado|ar|-26.41|-54.69|54
Posadas|ar|-27.37|-55.90|324
Pilar|ar|-34.46|-58.91|227
Paso de los Libres|ar|-29.71|-57.09|44
Ober\xE1|ar|-27.49|-55.12|57
Necochea|ar|-38.55|-58.74|80
Mor\xF3n|ar|-34.65|-58.62|320
Merlo|ar|-34.67|-58.73|244
Mercedes|ar|-34.65|-59.43|53
Mar del Plata|ar|-38.00|-57.56|554
Luj\xE1n|ar|-34.57|-59.10|82
Los Polvorines|ar|-34.50|-58.71|53
La Plata|ar|-34.92|-57.95|694
Hurlingham|ar|-34.59|-58.63|60
Gualeguaych\xFA|ar|-33.01|-58.52|79
Goya|ar|-29.14|-59.26|70
General Pacheco|ar|-34.45|-58.64|43
Formosa|ar|-26.18|-58.17|221
Don Torcuato|ar|-34.49|-58.63|65
Corrientes|ar|-27.47|-58.83|339
Concordia|ar|-31.39|-58.02|145
Concepci\xF3n del Uruguay|ar|-32.48|-58.23|68
Campana|ar|-34.16|-58.96|82
Buenos Aires|ar|-34.61|-58.38|13076
Berazategui|ar|-34.77|-58.21|167
Barranqueras|ar|-27.48|-58.94|51
Azul|ar|-36.78|-59.86|54
Yerba Buena|ar|-26.82|-65.32|51
Villa Mar\xEDa|ar|-32.41|-63.24|92
Villa Constituci\xF3n|ar|-33.23|-60.33|44
Villa Carlos Paz|ar|-31.42|-64.50|69
Villa \xC1ngela|ar|-27.57|-60.72|44
Viedma|ar|-40.81|-63.00|49
Venado Tuerto|ar|-33.75|-61.97|72
Ushuaia|ar|-54.81|-68.32|58
Tres Arroyos|ar|-38.37|-60.28|47
Trelew|ar|-43.25|-65.31|93
Tartagal|ar|-22.52|-63.80|61
Taf\xED Viejo|ar|-26.73|-65.26|48
Santo Tom\xE9|ar|-31.66|-60.77|59
Santiago del Estero|ar|-27.80|-64.26|355
Santa Rosa|ar|-36.62|-64.28|111
Santa Luc\xEDa|ar|-31.54|-68.50|44
Santa Fe|ar|-31.65|-60.71|490
San Salvador de Jujuy|ar|-24.19|-65.30|306
San Ram\xF3n de la Nueva Or\xE1n|ar|-23.14|-64.32|74
San Rafael|ar|-34.62|-68.33|109
San Pedro de Jujuy|ar|-24.23|-64.87|58
San Nicol\xE1s de los Arroyos|ar|-33.33|-60.21|128
San Miguel de Tucum\xE1n|ar|-26.82|-65.22|781
San Mart\xEDn|ar|-33.08|-68.47|83
San Luis|ar|-33.30|-66.34|184
San Juan|ar|-31.54|-68.54|447
San Francisco|ar|-31.43|-62.08|59
San Fernando del Valle de Catamarca|ar|-28.47|-65.79|189
Salta|ar|-24.79|-65.41|513
Rosario|ar|-32.95|-60.64|1174
R\xEDo Tercero|ar|-32.17|-64.11|53
R\xEDo Grande|ar|-53.79|-67.71|53
R\xEDo Gallegos|ar|-51.62|-69.22|86
R\xEDo Cuarto|ar|-33.13|-64.35|154
Rafaela|ar|-31.25|-61.49|89
Punta Alta|ar|-38.88|-62.07|57
Puerto Madryn|ar|-42.77|-65.04|65
Presidencia Roque S\xE1enz Pe\xF1a|ar|-26.79|-60.44|82
Pocito|ar|-31.68|-68.58|41
Pergamino|ar|-33.89|-60.57|88
Paran\xE1|ar|-31.73|-60.53|262
Palpal\xE1|ar|-24.26|-65.21|48
Olavarr\xEDa|ar|-36.89|-60.32|86
Neuqu\xE9n|ar|-38.95|-68.06|242
Mendoza|ar|-32.89|-68.83|877
Lincoln|ar|-34.87|-61.53|42
Libertador General San Mart\xEDn|ar|-23.81|-64.79|49
La Rioja|ar|-29.41|-66.85|163
Jun\xEDn|ar|-34.58|-60.94|85
Gobernador G\xE1lvez|ar|-33.03|-60.64|75
General Roca|ar|-39.03|-67.58|73
General Pico|ar|-35.66|-63.76|57
Cutral-C\xF3|ar|-38.93|-69.23|47
C\xF3rdoba|ar|-31.41|-64.18|1428
Comodoro Rivadavia|ar|-45.86|-67.50|141
Cipolletti|ar|-38.93|-67.99|75
Chivilcoy|ar|-34.90|-60.02|55
Chimbas|ar|-31.48|-68.53|74
Chilecito|ar|-29.16|-67.50|42
Bah\xEDa Blanca|ar|-38.72|-62.27|277
Alta Gracia|ar|-31.65|-64.43|40
Villa Mercedes|ar|-33.68|-65.46|97
San Miguel|ar|-34.54|-58.71|158
San Carlos de Bariloche|ar|-41.15|-71.31|95
Jos\xE9 C. Paz|ar|-34.52|-58.77|230
Wiener Neustadt|at|47.80|16.23|45
Vienna|at|48.21|16.37|1691
Villach|at|46.61|13.86|59
Salzburg|at|47.80|13.04|153
Linz|at|48.31|14.29|205
Klagenfurt am W\xF6rthersee|at|46.62|14.31|91
Innsbruck|at|47.26|11.39|132
Graz|at|47.07|15.45|222
Dornbirn|at|47.41|9.74|49
Rockingham|au|-32.28|115.73|108
Perth|au|-31.95|115.86|1897
Mandurah|au|-32.53|115.72|83
Darwin|au|-12.46|130.84|129
Bunbury|au|-33.33|115.64|68
Adelaide|au|-34.93|138.60|1225
Townsville|au|-19.27|146.81|196
Toowoomba|au|-27.56|151.95|131
Tamworth|au|-31.09|150.93|48
Sydney|au|-33.87|151.21|4627
Rockhampton|au|-23.38|150.51|62
Port Macquarie|au|-31.43|152.91|46
Newcastle|au|-32.93|151.78|308
Melbourne|au|-37.81|144.96|4246
Maitland|au|-32.73|151.56|67
Mackay|au|-21.15|149.17|74
Launceston|au|-41.44|147.13|106
Hobart|au|-42.88|147.33|217
Gold Coast|au|-28.00|153.43|591
Geelong|au|-38.15|144.36|226
Wollongong|au|-34.42|150.89|292
Canberra|au|-35.28|149.13|368
Cairns|au|-16.92|145.77|153
Bundaberg|au|-24.87|152.35|71
Brisbane|au|-27.47|153.03|2190
Bendigo|au|-36.76|144.28|101
Ballarat|au|-37.57|143.85|98
Hervey Bay|au|-25.29|152.77|52
Logan City|au|-27.64|153.11|283
Adelaide Hills|au|-34.91|138.71|60
Xankandi|az|39.82|46.75|53
Saatl\u0131|az|39.93|48.37|87
Nakhchivan|az|39.21|45.41|65
Lankaran|az|38.75|48.85|240
\u015Eirvan|az|39.94|48.93|70
Yevlakh|az|40.62|47.15|127
Sumqay\u0131t|az|40.59|49.67|265
Qara\xE7uxur|az|40.40|49.97|73
Sheki|az|41.19|47.17|63
Mingelchaur|az|40.76|47.06|95
Ma\u015Fta\u011Fa|az|40.53|50.01|40
Ganja|az|40.68|46.36|313
Bilajari|az|40.44|49.81|42
Baku|az|40.38|49.89|1117
Bak\u0131xanov|az|40.42|49.97|67
Zenica|ba|44.20|17.90|164
Tuzla|ba|44.54|18.67|142
Sarajevo|ba|43.85|18.36|697
Mostar|ba|43.34|17.81|105
Bugojno|ba|44.06|17.45|41
Biha\u0107|ba|44.82|15.87|76
Banja Luka|ba|44.78|17.19|221
Bridgetown|bb|13.11|-59.62|99
Th\u0101kurgaon|bd|26.03|88.47|71
Tekn\u0101f|bd|20.86|92.30|41
Tungi|bd|23.89|90.40|338
Sylhet|bd|24.90|91.87|237
Doh\u0101r|bd|23.59|90.14|46
Jam\u0101lpur|bd|24.92|89.95|168
Shibganj|bd|25.00|89.32|379
S\u0101tkhira|bd|22.71|89.07|129
Sirajganj|bd|24.46|89.71|127
Netrakona|bd|24.88|90.73|79
Narsingdi|bd|23.92|90.72|281
Sandw\u012Bp|bd|22.51|91.45|52
Sh\u0101hz\u0101dpur|bd|24.18|89.60|102
R\u0101mganj|bd|23.10|90.85|55
R\u0101jsh\u0101hi|bd|24.37|88.60|700
Pirojpur|bd|22.58|89.98|54
Panchagarh|bd|26.33|88.56|49
Patiya|bd|22.30|91.98|51
Parbatipur|bd|25.66|88.93|48
N\u0101r\u0101yanganj|bd|23.61|90.50|224
N\u0101garpur|bd|24.06|89.88|238
Nageswari|bd|25.97|89.69|49
Mymensingh|bd|24.76|90.41|225
Mirz\u0101pur|bd|24.10|90.10|41
Maulavi B\u0101z\u0101r|bd|24.49|91.77|57
Lalmonirhat|bd|25.92|89.45|65
L\u0101ksh\u0101m|bd|23.24|91.12|82
Comilla|bd|23.46|91.19|389
Rangpur|bd|25.75|89.25|343
Kushtia|bd|23.90|89.12|136
K\u0101l\u012Bganj|bd|23.41|89.14|46
Jhingerg\u0101cha|bd|23.11|89.09|42
Joypur H\u0101t|bd|25.10|89.03|73
Ishurdi|bd|24.13|89.07|82
Habiganj|bd|24.38|91.41|89
Gaurnadi|bd|22.97|90.22|41
Feni|bd|23.01|91.40|84
R\u0101ipur|bd|23.04|90.77|65
Dhaka|bd|23.71|90.41|10357
Chilm\u0101ri|bd|25.56|89.67|50
L\u0101lmohan|bd|22.34|90.74|42
Khagrachhari|bd|23.11|91.97|50
Bh\u0101tp\u0101ra Abhaynagar|bd|23.01|89.44|43
Bhairab B\u0101z\u0101r|bd|24.05|90.98|105
K\u0101lia|bd|23.04|89.63|40
Bagerhat|bd|22.66|89.79|266
Narail|bd|23.16|89.50|55
Tungip\u0101ra|bd|22.90|89.90|62
Son\u0101rgaon|bd|23.65|90.62|130
Sarish\u0101b\u0101ri|bd|24.75|89.83|81
Sakhipur|bd|24.32|90.17|41
P\u0101lang|bd|23.22|90.35|68
P\u0101r Naogaon|bd|24.80|88.95|192
Lakshm\u012Bpur|bd|22.94|90.83|62
H\u0101j\u012Bganj|bd|23.25|90.86|44
Far\u012Bdpur|bd|23.61|89.84|112
Din\u0101jpur|bd|25.63|88.64|206
Uttar Char Fasson|bd|22.23|90.71|48
Chittagong|bd|22.34|91.83|3920
Burh\u0101nuddin|bd|22.50|90.72|46
S\u0101tkania|bd|22.08|92.05|52
Cox\u2019s B\u0101z\u0101r|bd|21.44|92.01|254
Khulna|bd|22.81|89.56|1342
Bhola|bd|22.69|90.64|99
Baris\u0101l|bd|22.70|90.37|202
Jessore|bd|23.17|89.21|244
P\u0101bna|bd|24.01|89.24|187
T\u0101ng\u0101il|bd|24.25|89.92|180
Bogra|bd|24.85|89.37|210
Naw\u0101bganj|bd|24.59|88.27|142
M\u0101d\u0101r\u012Bpur|bd|23.17|90.21|85
Sherpur|bd|25.02|90.02|107
Kishorganj|bd|24.44|90.78|91
Bibir Hat|bd|22.68|91.79|89
Saidpur|bd|25.78|88.89|199
Puthia|bd|24.37|88.83|159
Natore|bd|24.41|88.99|369
Azimpur|bd|23.73|90.39|97
Paltan|bd|23.74|90.41|184
Verviers|be|50.59|5.86|53
Tournai|be|50.61|3.39|68
Sint-Niklaas|be|51.17|4.14|69
Seraing|be|50.58|5.50|61
Roeselare|be|50.95|3.12|56
Ostend|be|51.22|2.93|69
Namur|be|50.47|4.87|106
Mouscron|be|50.74|3.21|52
Mons|be|50.45|3.95|91
Mechelen|be|51.03|4.48|78
Li\xE8ge|be|50.63|5.57|183
Leuven|be|50.88|4.70|93
La Louvi\xE8re|be|50.49|4.19|77
Kortrijk|be|50.83|3.26|74
Hasselt|be|50.93|5.34|69
Gent|be|51.05|3.72|231
Genk|be|50.97|5.50|64
Deurne|be|51.22|4.47|79
Dendermonde|be|51.03|4.10|43
Charleroi|be|50.41|4.44|200
Brussels|be|50.85|4.35|1019
Brugge|be|51.21|3.22|117
Beveren|be|51.21|4.26|45
Beringen|be|51.05|5.23|41
Antwerpen|be|51.22|4.40|460
Aalst|be|50.94|4.04|78
Ouahigouya|bf|13.58|-2.42|61
Ouagadougou|bf|12.37|-1.53|1087
Koudougou|bf|12.25|-2.36|87
D\xE9dougou|bf|12.46|-3.46|45
Bobo-Dioulasso|bf|11.18|-4.30|360
Banfora|bf|10.63|-4.77|60
Yambol|bg|42.48|26.50|80
Vratsa|bg|43.21|23.56|65
Vidin|bg|43.99|22.88|54
Veliko T\u016Drnovo|bg|43.08|25.63|66
Varna|bg|43.22|27.92|313
Dobrich|bg|43.57|27.83|95
Stara Zagora|bg|42.43|25.64|143
Sofia|bg|42.70|23.32|1153
Sliven|bg|42.69|26.33|96
Shumen|bg|43.27|26.92|87
Ruse|bg|43.85|25.95|156
Plovdiv|bg|42.15|24.75|340
Pleven|bg|43.42|24.62|119
Pernik|bg|42.60|23.03|82
Pazardzhik|bg|42.20|24.33|76
Montana|bg|43.41|23.23|47
Lovech|bg|43.13|24.72|42
Kyustendil|bg|42.28|22.69|48
Kardzhali|bg|41.65|25.37|51
Haskovo|bg|41.93|25.56|80
Kazanlak|bg|42.62|25.40|55
Gabrovo|bg|42.87|25.33|66
Dimitrovgrad|bg|42.05|25.60|43
Burgas|bg|42.51|27.47|196
Blagoevgrad|bg|42.02|23.10|71
Asenovgrad|bg|42.02|24.87|52
Mad\u012Bnat \u1E28amad|bh|26.12|50.51|53
D\u0101r Kulayb|bh|26.07|50.50|65
Al Muharraq|bh|26.26|50.61|97
Manama|bh|26.23|50.59|147
Ar Rif\u0101\u2018|bh|26.13|50.55|80
Bujumbura|bi|-3.38|29.36|332
Gitega|bi|-3.43|29.92|41
Muyinga|bi|-2.85|30.34|71
Sav\xE9|bj|8.03|2.49|76
Porto-Novo|bj|6.50|2.60|234
Parakou|bj|9.34|2.63|164
Ouidah|bj|6.36|2.09|84
Nikki|bj|9.94|3.21|54
Natitingou|bj|10.30|1.38|81
Lokossa|bj|6.64|1.72|87
Kandi|bj|11.13|2.94|110
Dogbo|bj|6.80|1.78|41
Djougou|bj|9.71|1.67|237
Cotonou|bj|6.37|2.42|780
Bohicon|bj|7.18|2.07|125
Abomey-Calavi|bj|6.45|2.36|386
Abomey|bj|7.18|1.99|82
Bandar Seri Begawan|bn|4.89|114.94|64
Yacuiba|bo|-22.02|-63.68|83
Trinidad|bo|-14.83|-64.90|84
Tiquipaya|bo|-17.34|-66.22|54
Tarija|bo|-21.54|-64.73|159
Sucre|bo|-19.03|-65.26|225
Santa Cruz de la Sierra|bo|-17.79|-63.18|1364
Sacaba|bo|-17.40|-66.04|108
Riberalta|bo|-11.01|-66.06|74
Quillacollo|bo|-17.39|-66.28|87
Potos\xED|bo|-19.58|-65.75|141
Oruro|bo|-17.98|-67.15|209
Montero|bo|-17.34|-63.25|89
La Paz|bo|-16.50|-68.15|813
Cochabamba|bo|-17.39|-66.16|900
Vit\xF3ria de Santo Ant\xE3o|br|-8.12|-35.29|107
Uni\xE3o dos Palmares|br|-9.16|-36.03|41
Tucuru\xED|br|-3.77|-49.68|76
Timon|br|-5.09|-42.84|124
Timba\xFAba|br|-7.51|-35.32|45
Tiangu\xE1|br|-3.73|-40.99|46
Teresina|br|-5.09|-42.80|745
Sousa|br|-6.76|-38.23|48
Sobral|br|-3.69|-40.35|158
Sirinha\xE9m|br|-8.59|-35.12|41
Serra Talhada|br|-7.99|-38.30|51
S\xE3o Miguel dos Campos|br|-9.78|-36.09|41
S\xE3o Lu\xEDs|br|-2.53|-44.30|917
S\xE3o Louren\xE7o da Mata|br|-8.00|-35.02|88
Santa Rita|br|-7.11|-34.98|120
Santar\xE9m|br|-2.44|-54.71|189
Santa In\xEAs|br|-3.67|-45.38|67
Santa Cruz do Capibaribe|br|-7.96|-36.20|76
Salin\xF3polis|br|-0.61|-47.36|41
Salgueiro|br|-8.07|-39.12|42
Rio Largo|br|-9.48|-35.85|63
Recife|br|-8.05|-34.88|1478
Quixad\xE1|br|-4.97|-39.02|49
Santana|br|-0.06|-51.18|84
Piripiri|br|-4.27|-41.78|45
Picos|br|-7.08|-41.47|57
Petrolina|br|-9.40|-40.50|195
Pesqueira|br|-8.36|-36.70|42
Paulo Afonso|br|-9.41|-38.21|85
Paulista|br|-7.94|-34.87|290
Patos|br|-7.02|-37.28|93
Parnamirim|br|-5.92|-35.26|150
Parna\xEDba|br|-2.90|-41.78|138
Parintins|br|-2.63|-56.74|64
Paragominas|br|-2.97|-47.48|70
Palmares|br|-8.68|-35.59|42
Pacatuba|br|-3.98|-38.62|55
Pacajus|br|-4.17|-38.46|42
Olinda|br|-8.01|-34.86|367
Natal|br|-5.79|-35.21|763
Moreno|br|-8.12|-35.09|45
Mossor\xF3|br|-5.19|-37.34|202
Marechal Deodoro|br|-9.71|-35.90|51
Maracana\xFA|br|-3.88|-38.63|194
Marab\xE1|br|-5.38|-49.13|146
Macei\xF3|br|-9.67|-35.74|955
Macap\xE1|br|0.04|-51.07|339
Maca\xEDba|br|-5.86|-35.35|40
Limoeiro|br|-7.87|-35.45|42
Juazeiro do Norte|br|-7.21|-39.32|225
Jo\xE3o Pessoa|br|-7.12|-34.86|651
Jaboat\xE3o|br|-8.18|-35.00|703
Itacoatiara|br|-3.14|-58.44|65
Itapipoca|br|-3.49|-39.58|56
Itaituba|br|-4.28|-55.98|65
Ipojuca|br|-8.40|-35.06|53
Imperatriz|br|-5.53|-47.49|218
Iguatu|br|-6.36|-39.30|70
Igarassu|br|-7.83|-34.91|86
Horizonte|br|-4.10|-38.48|51
Guarabira|br|-6.85|-35.49|44
Gravat\xE1|br|-8.20|-35.56|61
Goiana|br|-7.56|-35.00|44
Garanhuns|br|-8.88|-36.50|110
Fortaleza|br|-3.72|-38.54|2400
Floriano|br|-6.77|-43.02|49
Escada|br|-8.36|-35.22|48
Crato|br|-7.23|-39.41|89
Crate\xFAs|br|-5.18|-40.68|53
Cod\xF3|br|-4.46|-43.89|83
Chapadinha|br|-3.74|-43.36|41
Caxias|br|-4.86|-43.36|148
Caucaia|br|-3.74|-38.65|275
Castanhal|br|-1.29|-47.93|137
Cascavel|br|-4.13|-38.24|52
Caruaru|br|-8.28|-35.98|235
Carpina|br|-7.85|-35.25|71
Capanema|br|-1.20|-47.18|48
Canind\xE9|br|-4.36|-39.31|43
Campina Grande|br|-7.23|-35.88|349
Camocim|br|-2.90|-40.84|44
Camet\xE1|br|-2.24|-49.50|45
Cajazeiras|br|-6.89|-38.56|44
Caic\xF3|br|-6.46|-37.10|55
Cabo|br|-8.28|-35.03|143
Cabedelo|br|-6.98|-34.83|55
Breves|br|-1.68|-50.48|46
Bragan\xE7a|br|-1.05|-46.77|57
Bezerros|br|-8.23|-35.80|51
Benevides|br|-1.36|-48.24|50
Belo Jardim|br|-8.34|-36.42|50
Bel\xE9m|br|-1.46|-48.50|1408
Bayeux|br|-7.13|-34.93|91
Barra do Corda|br|-5.51|-45.24|87
Balsas|br|-7.53|-46.04|68
Bacabal|br|-4.29|-44.79|72
Arcoverde|br|-8.42|-37.05|57
Arapiraca|br|-9.75|-36.66|167
Aragua\xEDna|br|-7.19|-48.21|105
Aracati|br|-4.56|-37.77|44
Aquiraz|br|-3.90|-38.39|65
Ananindeua|br|-1.37|-48.37|434
Altamira|br|-3.20|-52.21|71
Abreu e Lima|br|-7.91|-34.90|82
Abaetetuba|br|-1.72|-48.88|78
Votuporanga|br|-20.42|-49.97|70
Votorantim|br|-23.55|-47.44|99
Volta Redonda|br|-22.52|-44.10|250
Vit\xF3ria da Conquista|br|-14.87|-40.84|253
Vit\xF3ria|br|-20.32|-40.34|313
Vinhedo|br|-23.03|-46.98|56
Vila Velha|br|-20.33|-40.29|395
Videira|br|-27.01|-51.15|42
Vi\xE7osa|br|-20.75|-42.88|69
Viana|br|-20.39|-40.50|55
Viam\xE3o|br|-30.08|-51.02|285
Vespasiano|br|-19.69|-43.92|95
Ven\xE2ncio Aires|br|-29.61|-52.19|41
V\xE1rzea Paulista|br|-23.21|-46.83|111
V\xE1rzea Grande|br|-15.65|-56.13|250
Varginha|br|-21.55|-45.43|117
Valinhos|br|-22.97|-47.00|89
Valen\xE7a|br|-22.25|-43.70|61
Valen\xE7a|br|-13.37|-39.07|63
Vacaria|br|-28.51|-50.93|57
Uruguaiana|br|-29.75|-57.09|123
Uni\xE3o da Vit\xF3ria|br|-26.23|-51.09|49
Una\xED|br|-16.36|-46.91|60
Umuarama|br|-23.77|-53.33|107
Uberl\xE2ndia|br|-18.92|-48.28|564
Uberaba|br|-19.75|-47.93|261
Ubatuba|br|-23.43|-45.07|79
Ub\xE1|br|-21.12|-42.94|98
Tup\xE3|br|-21.93|-50.51|62
Tubar\xE3o|br|-28.47|-49.01|67
Trindade|br|-16.65|-49.49|98
Tr\xEAs Rios|br|-22.12|-43.21|72
Tr\xEAs Pontas|br|-21.37|-45.51|44
Tr\xEAs Lagoas|br|-20.79|-51.70|79
Tr\xEAs Cora\xE7\xF5es|br|-21.70|-45.25|63
Toledo|br|-24.71|-53.74|119
Tim\xF3teo|br|-19.58|-42.65|92
Teres\xF3polis|br|-22.42|-42.98|124
Te\xF3filo Otoni|br|-17.86|-41.51|101
Tel\xEAmaco Borba|br|-24.32|-50.62|59
Taubat\xE9|br|-23.03|-45.56|252
Tatu\xED|br|-23.36|-47.86|94
Taquaritinga|br|-21.41|-48.50|50
Taquara|br|-29.65|-50.78|48
Tabo\xE3o da Serra|br|-23.63|-46.79|215
Suzano|br|-23.54|-46.31|283
Sumar\xE9|br|-22.82|-47.27|228
Sorocaba|br|-23.50|-47.46|559
Sete Lagoas|br|-19.47|-44.25|201
Sert\xE3ozinho|br|-21.14|-47.99|99
Serrinha|br|-11.66|-39.01|49
Serra|br|-20.13|-40.31|394
Serop\xE9dica|br|-22.74|-43.71|55
Senhor do Bonfim|br|-10.46|-40.19|48
Senador Canedo|br|-16.71|-49.09|62
Sarandi|br|-23.44|-51.87|85
Saquarema|br|-22.92|-42.51|62
Sapucaia|br|-29.83|-51.15|131
Sapiranga|br|-29.64|-51.01|76
S\xE3o Vicente|br|-23.96|-46.39|324
S\xE3o Sebasti\xE3o do Para\xEDso|br|-20.92|-46.99|69
S\xE3o Sebasti\xE3o|br|-23.76|-45.41|76
S\xE3o Roque|br|-23.53|-47.14|51
S\xE3o Pedro da Aldeia|br|-22.84|-42.10|55
S\xE3o Paulo|br|-23.55|-46.64|10021
S\xE3o Mateus|br|-18.72|-39.86|77
S\xE3o Louren\xE7o|br|-22.12|-45.05|41
S\xE3o Leopoldo|br|-29.76|-51.15|209
S\xE3o Jos\xE9 dos Pinhais|br|-25.53|-49.21|124
S\xE3o Jos\xE9 dos Campos|br|-23.18|-45.89|614
S\xE3o Jos\xE9 do Rio Preto|br|-20.82|-49.38|375
S\xE3o Jos\xE9 do Rio Pardo|br|-21.60|-46.89|47
S\xE3o Jos\xE9|br|-28.21|-49.16|200
S\xE3o Joaquim da Barra|br|-20.58|-47.85|43
S\xE3o Jo\xE3o de Meriti|br|-22.80|-43.37|455
S\xE3o Jo\xE3o del Rei|br|-21.14|-44.26|79
S\xE3o Jo\xE3o da Boa Vista|br|-21.97|-46.80|77
S\xE3o Gabriel|br|-30.34|-54.32|55
S\xE3o Crist\xF3v\xE3o|br|-11.01|-37.21|72
S\xE3o Carlos|br|-22.02|-47.89|205
S\xE3o Caetano do Sul|br|-23.62|-46.55|136
S\xE3o Borja|br|-28.66|-56.00|60
S\xE3o Bernardo do Campo|br|-23.69|-46.56|743
S\xE3o Bento do Sul|br|-26.25|-49.38|78
Santos Dumont|br|-21.46|-43.55|42
Santos|br|-23.96|-46.33|411
Santo Ant\xF4nio de Jesus|br|-12.97|-39.26|74
Santo \xC2ngelo|br|-28.30|-54.26|65
Santo Andr\xE9|br|-23.66|-46.54|662
Santo Amaro|br|-12.55|-38.71|47
Santiago|br|-29.19|-54.87|47
Santa Rosa|br|-27.87|-54.48|59
Santana do Livramento|br|-30.89|-55.53|90
Santana de Parna\xEDba|br|-23.44|-46.92|99
Santa Maria|br|-29.68|-53.81|249
Santa Luzia|br|-19.77|-43.85|244
Santa Cruz do Sul|br|-29.72|-52.43|106
Santa B\xE1rbara d'Oeste|br|-22.75|-47.41|188
Salvador|br|-12.97|-38.51|2712
Salto|br|-23.20|-47.29|98
Rondon\xF3polis|br|-16.47|-54.64|153
Rol\xE2ndia|br|-23.31|-51.37|51
Rio Verde|br|-17.80|-50.93|230
Rio Negrinho|br|-26.25|-49.52|42
Rio Grande|br|-32.03|-52.10|188
Rio do Sul|br|-27.21|-49.64|52
Rio de Janeiro|br|-22.91|-43.18|6024
Rio das Ostras|br|-22.53|-41.95|100
Rio Claro|br|-22.41|-47.56|180
Ribeir\xE3o Preto|br|-21.18|-47.81|620
Ribeir\xE3o Pires|br|-23.71|-46.41|112
Ribeir\xE3o das Neves|br|-19.77|-44.09|407
Resende|br|-22.47|-44.45|112
Registro|br|-24.49|-47.84|46
Queimados|br|-22.72|-43.56|136
Presidente Prudente|br|-22.13|-51.39|210
Praia Grande|br|-24.01|-46.40|250
Pouso Alegre|br|-22.23|-45.94|115
Porto Seguro|br|-16.45|-39.06|123
Porto Ferreira|br|-21.85|-47.48|49
Porto Feliz|br|-23.21|-47.52|41
Porto Alegre|br|-30.03|-51.23|1373
Ponte Nova|br|-20.42|-42.91|48
Ponta Por\xE3|br|-22.54|-55.73|56
Ponta Grossa|br|-25.09|-50.16|292
Po\xE7os de Caldas|br|-21.79|-46.56|147
Po\xE1|br|-23.53|-46.34|107
Planaltina|br|-15.45|-47.61|89
Piraquara|br|-25.44|-49.07|41
Pirapora|br|-17.34|-44.94|52
Pirassununga|br|-22.00|-47.43|60
Piracicaba|br|-22.73|-47.65|342
Pindamonhangaba|br|-22.92|-45.46|132
Petr\xF3polis|br|-22.50|-43.18|273
Peru\xEDbe|br|-24.32|-47.00|63
Penedo|br|-10.29|-36.59|42
Pen\xE1polis|br|-21.42|-50.08|54
Pelotas|br|-31.77|-52.34|321
Pedro Leopoldo|br|-19.62|-44.04|49
Paul\xEDnia|br|-22.76|-47.15|66
Patroc\xEDnio|br|-18.94|-46.99|72
Patos de Minas|br|-18.58|-46.52|126
Pato Branco|br|-26.23|-52.67|66
Passos|br|-20.72|-46.61|99
Passo Fundo|br|-28.26|-52.41|180
Parob\xE9|br|-29.63|-50.83|49
Paranava\xED|br|-23.07|-52.47|73
Paranagu\xE1|br|-25.52|-48.53|141
Par\xE1 de Minas|br|-19.86|-44.61|76
Paracatu|br|-17.22|-46.87|71
Palho\xE7a|br|-27.65|-48.67|122
Ouro Preto|br|-20.39|-43.51|64
Ourinhos|br|-22.98|-49.87|98
Osasco|br|-23.53|-46.79|678
Orl\xE2ndia|br|-20.72|-47.89|45
Ol\xEDmpia|br|-20.74|-48.91|45
Novo Hamburgo|br|-29.68|-51.13|254
Nova Odessa|br|-22.78|-47.30|49
Nova Lima|br|-19.99|-43.85|88
Nova Igua\xE7u|br|-22.76|-43.45|1002
Nova Friburgo|br|-22.28|-42.53|153
Nossa Senhora do Socorro|br|-10.86|-37.13|164
Niter\xF3i|br|-22.88|-43.10|456
Nil\xF3polis|br|-22.81|-43.41|147
Navegantes|br|-26.90|-48.65|48
Muria\xE9|br|-21.13|-42.37|91
Montes Claros|br|-16.73|-43.86|332
Montenegro|br|-29.69|-51.46|54
Monte Mor|br|-22.95|-47.32|40
Monte Carmelo|br|-18.72|-47.50|44
Monte Alto|br|-21.26|-48.50|42
Mongagu\xE1|br|-24.09|-46.62|46
Mogi Mirim|br|-22.43|-46.96|78
Mogi Gua\xE7u|br|-22.37|-46.95|129
Mogi das Cruzes|br|-23.52|-46.19|326
Mococa|br|-21.47|-47.00|60
Mau\xE1|br|-23.67|-46.46|386
Mat\xE3o|br|-21.60|-48.37|72
Maring\xE1|br|-23.43|-51.94|312
Mar\xEDlia|br|-22.21|-49.95|212
Maric\xE1|br|-22.92|-42.82|80
Mariana|br|-20.38|-43.42|45
Marechal C\xE2ndido Rondon|br|-24.56|-54.06|43
Manhua\xE7u|br|-20.26|-42.03|55
Mairipor\xE3|br|-23.32|-46.59|54
Mairinque|br|-23.55|-47.18|44
Mafra|br|-26.11|-49.81|40
Maca\xE9|br|-22.38|-41.78|143
Luzi\xE2nia|br|-16.25|-47.95|144
Lorena|br|-22.73|-45.12|77
Londrina|br|-23.31|-51.16|472
Lins|br|-21.68|-49.74|69
Linhares|br|-19.39|-40.07|105
Limeira|br|-22.56|-47.40|290
Leopoldina|br|-21.53|-42.64|47
Len\xE7\xF3is Paulista|br|-22.60|-48.80|57
Leme|br|-22.19|-47.39|81
Lavras|br|-21.25|-45.00|81
Lages|br|-27.82|-50.33|165
Lajeado|br|-29.47|-51.96|65
Lagoa da Prata|br|-20.02|-45.54|43
Lagarto|br|-10.92|-37.65|45
Jundia\xED|br|-23.19|-46.88|322
Juiz de Fora|br|-21.76|-43.35|470
Joinville|br|-26.30|-48.85|461
Jo\xE3o Monlevade|br|-19.81|-43.17|73
Jequi\xE9|br|-13.86|-40.09|127
Ja\xFA|br|-22.30|-48.56|119
Jata\xED|br|-17.88|-51.72|77
Jaragu\xE1 do Sul|br|-26.49|-49.07|130
Japeri|br|-22.64|-43.65|95
Jandira|br|-23.53|-46.90|114
Jana\xFAba|br|-15.80|-43.31|57
Jales|br|-20.27|-50.55|44
Jaguaquara|br|-13.53|-39.97|41
Jacobina|br|-11.18|-40.51|48
Jacare\xED|br|-23.31|-45.97|213
Jaboticabal|br|-21.25|-48.32|69
Itumbiara|br|-18.42|-49.22|80
Ituiutaba|br|-18.97|-49.46|85
Itu|br|-23.26|-47.30|138
Ita\xFAna|br|-20.08|-44.58|77
Itatiba|br|-23.01|-46.84|68
Itarar\xE9|br|-24.11|-49.33|45
Itaquaquecetuba|br|-23.49|-46.35|337
Itapira|br|-22.44|-46.82|62
Itapevi|br|-23.55|-46.93|202
Itapeva|br|-23.98|-48.88|63
Itapetininga|br|-23.59|-48.05|126
Itapetinga|br|-15.25|-40.25|60
Itaperuna|br|-21.20|-41.89|84
Itapecerica da Serra|br|-23.72|-46.85|152
Itanha\xE9m|br|-24.18|-46.79|90
Itamaraju|br|-17.04|-39.53|48
Itajub\xE1|br|-22.43|-45.45|82
Itaja\xED|br|-26.91|-48.66|156
Itagua\xED|br|-22.85|-43.78|101
Itabuna|br|-14.79|-39.28|206
Itabora\xED|br|-22.74|-42.86|182
Itabira|br|-19.62|-43.23|99
Itaberaba|br|-12.53|-40.31|47
Itabaiana|br|-10.69|-37.43|64
Irec\xEA|br|-11.30|-41.86|64
Irati|br|-25.47|-50.65|46
Ipatinga|br|-19.47|-42.54|229
Inhumas|br|-16.36|-49.50|44
Indaiatuba|br|-23.09|-47.21|180
Indaial|br|-26.90|-49.23|44
Imbituba|br|-28.24|-48.67|43
Ilh\xE9us|br|-14.79|-39.04|155
Iju\xED|br|-28.39|-53.91|71
I\xE7ara|br|-28.71|-49.30|51
Ibitinga|br|-21.76|-48.83|49
Ibirit\xE9|br|-20.02|-44.06|141
Ibipor\xE3|br|-23.27|-51.05|45
Hortol\xE2ndia|br|-22.86|-47.22|204
Gurupi|br|-11.73|-49.07|65
Guaxup\xE9|br|-21.31|-46.71|48
Guarulhos|br|-23.46|-46.53|1170
Guaruj\xE1|br|-23.99|-46.26|310
Guaratinguet\xE1|br|-22.82|-45.19|106
Guarapuava|br|-25.39|-51.47|151
Guarapari|br|-20.67|-40.50|101
Guanambi|br|-14.22|-42.78|59
Gravata\xED|br|-29.94|-50.99|239
Governador Valadares|br|-18.85|-41.95|251
Goi\xE2nia|br|-16.68|-49.25|1171
Goian\xE9sia|br|-15.32|-49.12|48
Gar\xE7a|br|-22.21|-49.66|41
Frutal|br|-20.02|-48.94|41
Franco da Rocha|br|-23.32|-46.73|109
Francisco Morato|br|-23.28|-46.75|172
Francisco Beltr\xE3o|br|-26.08|-53.05|58
Franca|br|-20.54|-47.40|305
Foz do Igua\xE7u|br|-25.55|-54.59|294
Formosa|br|-15.54|-47.33|81
Formiga|br|-20.46|-45.43|56
Florian\xF3polis|br|-27.60|-48.55|413
Ferraz de Vasconcelos|br|-23.54|-46.37|168
Fernand\xF3polis|br|-20.28|-50.25|62
Feira de Santana|br|-12.27|-38.97|482
Farroupilha|br|-29.23|-51.35|58
Eun\xE1polis|br|-16.38|-39.58|114
Esteio|br|-29.86|-51.18|85
Est\xE2ncia Velha|br|-29.65|-51.17|40
Est\xE2ncia|br|-11.27|-37.44|56
Esmeraldas|br|-19.76|-44.31|103
Erechim|br|-27.63|-52.28|96
Embu Gua\xE7u|br|-23.83|-46.81|76
Embu|br|-23.65|-46.85|222
Duque de Caxias|br|-22.79|-43.31|818
Dourados|br|-22.22|-54.81|162
Divin\xF3polis|br|-20.14|-44.89|194
Diadema|br|-23.69|-46.62|391
Curvelo|br|-18.76|-44.43|64
Curitiba|br|-25.43|-49.27|1718
Cuiab\xE1|br|-15.60|-56.10|522
Cubat\xE3o|br|-23.89|-46.43|118
Cruzeiro|br|-22.57|-44.97|72
Cruz das Almas|br|-12.67|-39.10|48
Cruz Alta|br|-28.64|-53.61|65
Crici\xFAma|br|-28.68|-49.37|162
Cotia|br|-23.60|-46.92|175
Cosm\xF3polis|br|-22.65|-47.20|48
Corumb\xE1|br|-19.01|-57.65|97
Coronel Fabriciano|br|-19.52|-42.63|101
Corn\xE9lio Proc\xF3pio|br|-23.18|-50.65|48
Contagem|br|-19.93|-44.05|627
Conselheiro Lafaiete|br|-20.66|-43.79|112
Congonhas|br|-20.51|-43.86|49
Conc\xF3rdia|br|-27.23|-52.03|55
Colombo|br|-25.29|-49.22|217
Colatina|br|-19.54|-40.63|101
Cianorte|br|-23.66|-52.60|56
Chapec\xF3|br|-27.10|-52.62|160
Caxias do Sul|br|-29.17|-51.18|381
Catanduva|br|-21.14|-48.97|110
Catal\xE3o|br|-18.17|-47.95|64
Cataguases|br|-21.39|-42.70|63
Castro|br|-24.79|-50.01|42
Cascavel|br|-24.96|-53.46|257
Carazinho|br|-28.28|-52.79|59
Caratinga|br|-19.79|-42.14|60
Carapicu\xEDba|br|-23.52|-46.84|361
Caraguatatuba|br|-23.62|-45.41|91
Canoas|br|-29.92|-51.18|328
Campos do Jord\xE3o|br|-22.74|-45.59|53
Campos dos Goytacazes|br|-21.75|-41.33|387
Campo Mour\xE3o|br|-24.04|-52.38|75
Campo Largo|br|-25.46|-49.53|95
Campo Grande|br|-20.44|-54.65|729
Campo Belo|br|-20.90|-45.28|47
Campinas|br|-22.91|-47.06|1032
Camb\xE9|br|-23.28|-51.28|91
Camaqu\xE3|br|-30.85|-51.81|53
Cama\xE7ari|br|-12.70|-38.32|189
Caldas Novas|br|-17.74|-48.63|64
Cajamar|br|-23.36|-46.88|57
Caieiras|br|-23.36|-46.74|87
Cachoeiro de Itapemirim|br|-20.85|-41.11|187
Cachoeirinha|br|-29.95|-51.09|121
Cachoeiras de Macacu|br|-22.46|-42.65|46
Cachoeira do Sul|br|-30.04|-52.89|75
Ca\xE7apava|br|-23.10|-45.71|72
Ca\xE7ador|br|-26.78|-51.02|64
Cabo Frio|br|-22.89|-42.03|108
Brusque|br|-27.10|-48.91|88
Brumado|br|-14.20|-41.67|42
Bras\xEDlia|br|-15.78|-47.93|2208
Bragan\xE7a Paulista|br|-22.95|-46.54|125
Botucatu|br|-22.89|-48.45|114
Bom Jesus da Lapa|br|-13.26|-43.42|41
Bom Despacho|br|-19.74|-45.25|40
Boituva|br|-23.28|-47.67|49
Blumenau|br|-26.92|-49.07|294
Birigui|br|-21.29|-50.34|102
Bigua\xE7u|br|-27.49|-48.66|52
Betim|br|-19.97|-44.20|384
Bento Gon\xE7alves|br|-29.17|-51.52|91
Belo Horizonte|br|-19.92|-43.94|2373
Belford Roxo|br|-22.76|-43.40|466
Bebedouro|br|-20.95|-48.48|72
Bauru|br|-22.31|-49.06|335
Batatais|br|-20.89|-47.59|52
Barueri|br|-23.51|-46.88|252
Barretos|br|-20.56|-48.57|101
Barreiras|br|-12.15|-44.99|158
Barra Mansa|br|-22.54|-44.17|164
Barra do Pira\xED|br|-22.47|-43.83|88
Barra do Gar\xE7as|br|-15.89|-52.26|52
Barbacena|br|-21.23|-43.77|122
Balne\xE1rio Cambori\xFA|br|-26.99|-48.63|49
Bag\xE9|br|-31.33|-54.11|99
Avar\xE9|br|-23.10|-48.93|81
Atibaia|br|-23.12|-46.55|111
Assis|br|-22.66|-50.41|102
Aruj\xE1|br|-23.40|-46.32|72
Artur Nogueira|br|-22.57|-47.17|40
Arax\xE1|br|-19.59|-46.94|83
Arauc\xE1ria|br|-25.59|-49.41|111
Araruama|br|-22.87|-42.34|110
Araras|br|-22.36|-47.38|107
Araraquara|br|-21.79|-48.18|168
Ararangu\xE1|br|-28.94|-49.50|43
Arapongas|br|-23.42|-51.42|98
Araguari|br|-18.65|-48.19|97
Aracruz|br|-19.82|-40.27|58
Ara\xE7atuba|br|-21.21|-50.43|170
Aracaju|br|-10.91|-37.07|490
Apucarana|br|-23.55|-51.46|107
Angra dos Reis|br|-23.01|-44.32|154
Andradina|br|-20.90|-51.38|52
An\xE1polis|br|-16.33|-48.95|320
Amparo|br|-22.70|-46.76|41
Americana|br|-22.74|-47.33|196
Almirante Tamandar\xE9|br|-25.32|-49.31|89
Alfenas|br|-21.43|-45.95|71
Alegrete|br|-29.78|-55.79|87
Alagoinhas|br|-12.14|-38.42|123
Gua\xEDba|br|-30.11|-51.33|101
Palmas|br|-10.17|-48.33|196
Tef\xE9|br|-3.37|-64.72|45
Rio Branco|br|-9.97|-67.81|258
Porto Velho|br|-8.76|-63.90|306
Manaus|br|-3.10|-60.02|1598
Manacapuru|br|-3.30|-60.62|52
Cruzeiro do Sul|br|-7.63|-72.68|80
Coari|br|-4.08|-63.14|50
Boa Vista|br|2.82|-60.67|235
Ariquemes|br|-9.91|-63.04|58
Vilhena|br|-12.74|-60.15|63
Ji Paran\xE1|br|-10.89|-61.95|108
Cacoal|br|-11.44|-61.45|56
Aparecida de Goi\xE2nia|br|-16.82|-49.24|511
Jaboat\xE3o dos Guararapes|br|-8.11|-35.01|630
Lauro de Freitas|br|-12.89|-38.33|141
Parauapebas|br|-6.07|-49.90|196
Pinhais|br|-25.44|-49.19|117
Reden\xE7\xE3o|br|-8.03|-50.03|82
Sim\xF5es Filho|br|-12.78|-38.40|117
Sinop|br|-11.86|-55.50|116
Xinguara|br|-7.10|-49.94|44
Planaltina|br|-15.62|-47.65|189
Nassau|bs|25.06|-77.34|228
Lucaya|bs|26.53|-78.67|47
Thimphu|bt|27.47|89.64|99
Serowe|bw|-22.39|26.71|47
Selebi-Phikwe|bw|-21.98|27.84|54
Molepolole|bw|-24.41|25.50|63
Mogoditshane|bw|-24.63|25.87|43
Maun|bw|-19.98|23.42|50
Mahalapye|bw|-23.10|26.81|44
Kanye|bw|-24.97|25.33|45
Gaborone|bw|-24.65|25.91|208
Francistown|bw|-21.17|27.51|90
Horad Zhodzina|by|54.10|28.33|61
Zhlobin|by|52.89|30.02|73
Vitebsk|by|55.19|30.20|343
Volkovysk|by|53.16|24.45|47
Svyetlahorsk|by|52.63|29.74|71
Slutsk|by|53.03|27.56|62
Slonim|by|53.09|25.32|51
Salihorsk|by|52.79|27.54|102
Rechytsa|by|52.36|30.39|65
Polatsk|by|55.49|28.79|82
Pinsk|by|52.12|26.10|131
Orsha|by|54.51|30.42|125
Navapolatsk|by|55.53|28.60|101
Minsk|by|53.90|27.57|1742
Mazyr|by|52.05|29.25|112
Maladzyechna|by|54.32|26.85|101
Mahilyow|by|53.92|30.34|369
Lida|by|53.88|25.30|98
Kobryn|by|52.21|24.36|51
Hrodna|by|53.69|23.83|317
Homyel'|by|52.43|30.98|481
Brest|by|52.10|23.69|301
Barysaw|by|54.23|28.50|144
Baranovichi|by|53.13|26.01|169
Babruysk|by|53.14|29.22|221
Belize City|bz|17.50|-88.20|61
Abbotsford|ca|49.06|-122.25|152
Ajax|ca|43.85|-79.03|90
Aurora|ca|44.00|-79.47|55
Barrie|ca|44.40|-79.67|182
Belleville|ca|44.17|-77.38|49
Blainville|ca|45.67|-73.88|46
Brampton|ca|43.68|-79.77|434
Brantford|ca|43.13|-80.27|88
Brossard|ca|45.45|-73.47|70
Burlington|ca|43.39|-79.84|164
Burnaby|ca|49.27|-122.95|203
Calgary|ca|51.05|-114.09|1020
Cambridge|ca|43.36|-80.31|120
Charlottetown|ca|46.23|-63.13|42
Ch\xE2teauguay|ca|45.38|-73.75|43
Chatham|ca|42.41|-82.18|44
Chilliwack|ca|49.17|-121.95|77
Coquitlam|ca|49.28|-122.78|140
Cornwall|ca|45.02|-74.73|49
Dartmouth|ca|44.67|-63.58|101
Delta|ca|49.14|-122.91|102
Dollard-Des Ormeaux|ca|45.49|-73.82|49
Drummondville|ca|45.88|-72.48|59
Edmonton|ca|53.55|-113.47|712
Etobicoke|ca|43.65|-79.57|348
Fort McMurray|ca|56.73|-111.38|76
Fredericton|ca|45.95|-66.67|52
Gatineau|ca|45.48|-75.70|242
Granby|ca|45.40|-72.73|54
Grande Prairie|ca|55.17|-118.80|41
Greater Sudbury|ca|46.49|-80.99|158
Guelph|ca|43.55|-80.26|116
Hamilton|ca|43.25|-79.85|520
Kamloops|ca|50.67|-120.32|69
Kanata|ca|45.30|-75.92|90
Kelowna|ca|49.88|-119.49|125
Kingston|ca|44.23|-76.48|114
Kitchener|ca|43.43|-80.51|234
Laval|ca|45.57|-73.69|377
Lethbridge|ca|49.70|-112.82|71
London|ca|42.98|-81.23|347
Longueuil|ca|45.53|-73.52|229
Maple Ridge|ca|49.22|-122.60|70
Markham|ca|43.87|-79.27|262
Medicine Hat|ca|50.04|-110.68|63
Milton|ca|43.52|-79.88|102
Mississauga|ca|43.58|-79.66|669
Moncton|ca|46.09|-64.80|109
Montr\xE9al|ca|45.51|-73.59|1600
Nanaimo|ca|49.17|-123.94|85
Nepean|ca|45.34|-75.72|180
Newmarket|ca|44.05|-79.47|74
New Westminster|ca|49.21|-122.91|59
Niagara Falls|ca|43.10|-79.07|82
Norfolk County|ca|42.83|-80.38|61
North Bay|ca|46.32|-79.47|50
North Vancouver|ca|49.32|-123.07|48
North York|ca|43.77|-79.42|636
Oakville|ca|43.45|-79.68|166
Oshawa|ca|43.90|-78.85|309
Ottawa|ca|45.41|-75.70|812
Peterborough|ca|44.30|-78.32|76
Pickering|ca|43.90|-79.13|88
Port Coquitlam|ca|49.27|-122.77|58
Prince George|ca|53.92|-122.75|66
Quinte West|ca|44.18|-77.57|43
Red Deer|ca|52.27|-113.80|74
Regina|ca|50.45|-104.62|176
Repentigny|ca|45.74|-73.45|76
Richmond|ca|49.17|-123.14|182
Richmond Hill|ca|43.87|-79.44|186
Saguenay|ca|48.42|-71.07|144
Saint-Eustache|ca|45.56|-73.91|42
Saint-Hyacinthe|ca|45.63|-72.96|50
Saint-Jean-sur-Richelieu|ca|45.31|-73.26|72
Saint-J\xE9r\xF4me|ca|45.78|-74.00|55
Saint John|ca|45.27|-66.06|88
Sarnia|ca|42.98|-82.40|72
Saskatoon|ca|52.13|-106.67|199
Sault Ste. Marie|ca|46.52|-84.33|66
Sherbrooke|ca|45.40|-71.90|129
Sherwood Park|ca|53.52|-113.32|55
Sorel-Tracy|ca|46.04|-73.11|42
St. Albert|ca|53.63|-113.64|58
St. Catharines|ca|43.17|-79.24|132
Surrey|ca|49.11|-122.83|395
Terrebonne|ca|45.70|-73.65|95
Thunder Bay|ca|48.38|-89.25|99
Timmins|ca|48.47|-81.33|43
Toronto|ca|43.70|-79.42|2600
Trois-Rivi\xE8res|ca|46.35|-72.55|120
Vancouver|ca|49.25|-123.12|600
Vaughan|ca|43.84|-79.50|239
Vernon|ca|50.27|-119.27|47
Vernon|ca|50.03|-126.36|48
Victoria|ca|48.44|-123.35|290
Waterloo|ca|43.47|-80.52|97
Welland|ca|42.98|-79.25|50
West End|ca|49.28|-123.13|45
White Rock|ca|49.02|-122.80|66
Windsor|ca|42.30|-83.02|278
Winnipeg|ca|49.88|-97.15|632
Woodstock|ca|43.13|-80.75|40
Halifax|ca|44.65|-63.57|359
St. John's|ca|47.56|-52.71|99
Qu\xE9bec|ca|46.81|-71.21|529
L\xE9vis|ca|46.80|-71.18|126
Rimouski|ca|48.45|-68.52|42
Sydney|ca|46.14|-60.18|106
Scarborough|ca|43.77|-79.26|600
Ladner|ca|49.09|-123.08|200
East York|ca|43.69|-79.33|115
West Vancouver|ca|49.37|-123.17|43
Willowdale|ca|43.77|-79.40|79
Uvira|cd|-3.40|29.14|170
Tshikapa|cd|-6.42|20.80|267
Mwene-Ditu|cd|-7.01|23.45|189
Mweka|cd|-4.85|21.56|51
Mbuji-Mayi|cd|-6.14|23.59|875
Lusambo|cd|-4.98|23.44|41
Lubao|cd|-5.39|25.75|43
Lodja|cd|-3.52|23.60|68
Lisala|cd|2.15|21.52|70
Kisangani|cd|0.52|25.19|539
Kindu|cd|-2.94|25.92|136
Kasongo|cd|-4.43|26.67|55
Kananga|cd|-5.90|22.42|464
Kamina|cd|-8.74|25.00|74
Kalemie|cd|-5.95|29.19|147
Kabinda|cd|-6.14|24.48|59
Isiro|cd|2.77|27.62|127
Ilebo|cd|-4.33|20.59|107
Goma|cd|-1.67|29.23|144
Gbadolite|cd|4.28|21.00|50
Gandajika|cd|-6.75|23.95|154
Butembo|cd|0.14|29.29|155
Buta|cd|2.79|24.73|50
Bunia|cd|1.56|30.25|97
Bumba|cd|2.19|22.47|96
Bukavu|cd|-2.49|28.84|225
Beni|cd|0.49|29.47|232
Basoko|cd|1.24|23.62|44
Lubumbashi|cd|-11.66|27.48|1374
Likasi|cd|-10.98|26.74|422
Kolwezi|cd|-10.71|25.47|418
Kipushi|cd|-11.76|27.25|62
Nioki|cd|-2.72|17.69|41
Moanda|cd|-5.93|12.37|50
Mbanza-Ngungu|cd|-5.26|14.86|86
Mbandaka|cd|0.05|18.26|184
Matadi|cd|-5.84|13.46|180
Kinshasa|cd|-4.33|15.31|7786
Kikwit|cd|-5.04|18.82|187
Inongo|cd|-1.93|18.29|40
Gemena|cd|3.26|19.77|118
Bulungu|cd|-4.54|18.60|48
Boma|cd|-5.85|13.05|163
Bandundu|cd|-3.32|17.38|118
Masina|cd|-4.38|15.39|485
Mba\xEFki|cf|3.87|17.99|67
Kaga Bandoro|cf|6.99|19.19|57
Bozoum|cf|6.32|16.38|40
Bimbo|cf|4.26|18.42|130
Berb\xE9rati|cf|4.26|15.79|62
Bangui|cf|4.36|18.55|542
Pointe-Noire|cg|-4.78|11.86|659
Dolisie|cg|-4.20|12.67|104
Kayes|cg|-4.20|13.29|59
Brazzaville|cg|-4.27|15.28|1285
Z\xFCrich|ch|47.37|8.55|342
Winterthur|ch|47.51|8.72|92
Thun|ch|46.75|7.62|42
Sankt Gallen|ch|47.42|9.37|71
Luzern|ch|47.05|8.31|57
Lugano|ch|46.01|8.96|63
Lausanne|ch|46.52|6.63|117
Gen\xE8ve|ch|46.20|6.15|184
Biel/Bienne|ch|47.14|7.25|49
Bern|ch|46.95|7.45|122
Basel|ch|47.56|7.57|164
Yamoussoukro|ci|6.82|-5.28|195
Sinfra|ci|6.62|-5.91|60
San-P\xE9dro|ci|4.75|-6.64|197
Oum\xE9|ci|6.38|-5.42|52
Odienn\xE9|ci|9.51|-7.56|50
Man|ci|7.41|-7.55|139
Korhogo|ci|9.46|-5.63|167
Katiola|ci|8.14|-5.10|60
Issia|ci|6.49|-6.59|50
Grand-Bassam|ci|5.21|-3.74|74
Gagnoa|ci|6.13|-5.95|123
Ferkess\xE9dougou|ci|9.59|-5.19|62
Duekou\xE9|ci|6.74|-7.35|47
Divo|ci|5.84|-5.36|128
Dimbokro|ci|6.65|-4.71|67
Daoukro|ci|7.06|-3.96|40
Danan\xE9|ci|7.26|-8.15|54
Daloa|ci|6.88|-6.45|216
Dabou|ci|5.33|-4.38|70
Bouak\xE9|ci|7.69|-5.03|567
Bouafl\xE9|ci|6.99|-5.74|61
Bondoukou|ci|8.04|-2.80|58
Bingerville|ci|5.36|-3.89|51
Anyama|ci|5.49|-4.05|101
Agnibil\xE9krou|ci|7.13|-3.20|43
Agboville|ci|5.93|-4.21|82
Adzop\xE9|ci|6.11|-3.86|62
Abobo|ci|5.42|-4.02|900
Abidjan|ci|5.35|-4.00|3677
Abengourou|ci|6.73|-3.50|104
S\xE9gu\xE9la|ci|7.96|-6.67|51
Vi\xF1a del Mar|cl|-33.02|-71.55|295
Villa Alemana|cl|-33.04|-71.37|97
Valpara\xEDso|cl|-33.04|-71.63|282
Vallenar|cl|-28.58|-70.76|45
Valdivia|cl|-39.81|-73.25|133
Tom\xE9|cl|-36.62|-72.96|47
Temuco|cl|-38.74|-72.60|238
Talcahuano|cl|-36.72|-73.12|253
Talca|cl|-35.43|-71.66|197
Talagante|cl|-33.66|-70.93|52
Santiago|cl|-33.46|-70.65|4837
San Felipe|cl|-32.75|-70.73|59
San Bernardo|cl|-33.59|-70.70|250
San Antonio|cl|-33.59|-71.61|86
Rancagua|cl|-34.17|-70.74|213
Quilpu\xE9|cl|-33.05|-71.44|130
Quillota|cl|-32.88|-71.25|68
Punta Arenas|cl|-53.15|-70.91|117
Puerto Montt|cl|-41.47|-72.94|160
Puente Alto|cl|-33.61|-70.58|510
Penco|cl|-36.74|-73.00|46
Pe\xF1aflor|cl|-33.61|-70.88|65
Ovalle|cl|-30.60|-71.20|77
Osorno|cl|-40.57|-73.13|136
Melipilla|cl|-33.69|-71.22|63
Lota|cl|-37.09|-73.16|50
Los \xC1ngeles|cl|-37.47|-72.35|125
Los Andes|cl|-32.83|-70.60|57
Linares|cl|-35.85|-71.59|70
La Serena|cl|-29.90|-71.25|155
Iquique|cl|-20.21|-70.15|227
Hacienda La Calera|cl|-32.78|-71.22|49
Curic\xF3|cl|-34.98|-71.24|102
Coronel|cl|-37.03|-73.14|93
Coquimbo|cl|-29.95|-71.34|161
Copiap\xF3|cl|-27.37|-70.33|129
Concepci\xF3n|cl|-36.83|-73.05|215
Coyhaique|cl|-45.58|-72.07|46
Chill\xE1n|cl|-36.61|-72.10|150
Chiguayante|cl|-36.93|-73.03|83
Calama|cl|-22.46|-68.92|143
Buin|cl|-33.73|-70.74|55
Arica|cl|-18.47|-70.30|186
Antofagasta|cl|-23.65|-70.40|310
Angol|cl|-37.80|-72.72|45
La Pintana|cl|-33.58|-70.63|201
Lo Prado|cl|-33.44|-70.73|104
Yaound\xE9|cm|3.87|11.52|1299
Yagoua|cm|10.34|15.23|80
Wum|cm|6.38|10.07|69
Tiko|cm|4.08|9.36|56
Sangm\xE9lima|cm|2.93|11.98|54
Nkoteng|cm|4.52|12.03|50
Nkongsamba|cm|4.95|9.94|117
Ngaound\xE9r\xE9|cm|7.33|13.58|231
Mutengene|cm|4.09|9.31|47
Mora|cm|11.05|14.14|55
Mokolo|cm|10.74|13.80|275
Me\xEFganga|cm|6.52|14.30|80
Mbouda|cm|5.63|10.25|111
Mbanga|cm|4.50|9.57|43
Mbalmayo|cm|3.52|11.50|80
Maroua|cm|10.59|14.32|320
Loum|cm|4.72|9.74|177
Limbe|cm|4.02|9.21|72
Kumbo|cm|6.20|10.67|54
Kumba|cm|4.64|9.45|144
Kribi|cm|2.94|9.91|55
Kouss\xE9ri|cm|12.08|15.03|436
Guider|cm|9.93|13.95|85
Garoua Boula\xEF|cm|5.88|14.55|47
Garoua|cm|9.30|13.40|437
Fundong|cm|6.25|10.27|44
Foumbot|cm|5.51|10.63|84
Foumban|cm|5.73|10.90|93
Fontem|cm|5.47|9.88|43
Ed\xE9a|cm|3.80|10.13|203
\xC9bolowa|cm|2.90|11.15|88
Dschang|cm|5.44|10.05|96
Douala|cm|4.05|9.70|1338
Buea|cm|4.15|9.24|47
Bertoua|cm|4.58|13.68|218
Batouri|cm|4.43|14.37|44
Banyo|cm|6.75|11.82|41
Bangangt\xE9|cm|5.14|10.53|65
Bamenda|cm|5.96|10.15|394
Bali|cm|5.89|10.01|73
Bafoussam|cm|5.48|10.42|291
Bafia|cm|4.75|11.23|69
Bafang|cm|5.16|10.18|81
Rikaze|cn|29.25|88.88|80
Jiuquan|cn|39.74|98.52|73
Shache|cn|38.42|77.24|83
Qamdo|cn|31.13|97.18|86
Lhasa|cn|29.65|91.10|119
Laojunmiao|cn|39.83|97.73|85
Kashgar|cn|39.47|75.99|275
Jiayuguan|cn|39.81|98.29|122
Hotan|cn|37.11|79.94|114
D\xEAq\xEAn|cn|29.96|90.72|62
Xinyuan|cn|43.43|83.25|300
\xDCr\xFCmqi|cn|43.80|87.60|3029
Turpan|cn|42.95|89.18|255
Shihezi|cn|44.30|86.04|573
Qapqal|cn|43.80|81.09|160
Kuqa|cn|41.72|82.93|68
Korla|cn|41.76|86.15|179
Karamay|cn|45.58|84.89|260
Hami|cn|42.83|93.51|137
Changji|cn|44.01|87.30|199
Baijiantan|cn|45.69|85.14|94
Aral|cn|40.54|81.27|260
Altay|cn|47.85|88.13|139
Aksu|cn|41.18|80.28|340
Zunyi|cn|27.69|106.91|466
Zoucheng|cn|35.40|116.97|191
Yanjiang|cn|30.12|104.65|87
Zigong|cn|29.34|104.78|690
Zhuzhou|cn|27.83|113.15|709
Zhumadian|cn|32.98|114.03|720
Zhujiajiao|cn|31.11|121.06|60
Shangqiu|cn|34.45|115.65|181
Zhuji|cn|29.72|120.24|111
Mizhou|cn|35.99|119.40|110
Zhuanghe|cn|39.70|122.99|80
Zhoukou|cn|33.63|114.63|377
Zhoucun|cn|36.82|117.82|122
Yuxi|cn|24.36|102.54|104
Zhongxing|cn|33.70|118.68|57
Zhongshu|cn|24.52|103.77|92
Zhicheng|cn|31.01|119.91|64
Zhicheng|cn|30.30|111.50|159
Zhenzhou|cn|32.28|119.17|176
Zhenjiang|cn|32.21|119.46|633
Zhaobaoshan|cn|29.97|121.69|62
Zhengzhou|cn|34.76|113.65|4254
Xinghua|cn|32.94|119.83|106
Zhaotong|cn|27.32|103.72|109
Zhaoqing|cn|23.05|112.46|362
Zhaogezhuang|cn|39.77|118.41|87
Zhaoyuan|cn|37.36|120.41|120
Zhanjiang|cn|21.28|110.34|638
Zhangzhou|cn|24.51|117.66|590
Zhangye|cn|38.93|100.45|100
Zibo|cn|36.79|118.06|3129
Anyang|cn|36.10|114.38|781
Zaozhuang|cn|34.86|117.55|184
Zaoyang|cn|32.13|112.75|185
Yuyao|cn|30.05|121.15|114
Yingchuan|cn|34.16|113.46|88
Yuxia|cn|34.06|108.63|60
Kunshan|cn|31.38|120.95|1600
Yunyang|cn|33.45|112.71|74
Yunmeng Chengguanzhen|cn|31.06|113.77|64
Jinghong|cn|21.99|100.73|62
Pizhou|cn|34.31|117.95|83
Yunfu|cn|22.93|112.04|2613
Yuncheng|cn|35.02|110.99|202
Yulinshi|cn|38.29|109.74|91
Yulin|cn|22.63|110.15|148
Wulingyuan|cn|29.35|110.54|53
Yudong|cn|29.39|106.52|81
Yuci|cn|37.68|112.73|236
Yucheng|cn|34.93|116.47|62
Yuanping|cn|38.72|112.76|83
Qianjiang|cn|30.42|112.89|179
Heyuan|cn|23.73|114.68|94
Yongfeng|cn|27.45|112.17|71
Yongchuan|cn|29.35|105.89|94
Yishui|cn|35.78|118.63|94
Zhongxiang|cn|31.17|112.58|109
Yingshang Chengguanzhen|cn|32.63|116.27|62
Chengzhong|cn|30.94|113.55|266
Yinchuan|cn|38.47|106.27|475
Yima|cn|34.74|111.88|83
Yigou|cn|35.81|114.32|59
Qingzhou|cn|36.70|118.48|117
Yichun|cn|27.83|114.40|152
Yicheng|cn|31.70|112.26|61
Yicheng|cn|31.36|119.82|96
Yichang|cn|30.71|111.28|477
Yibin|cn|28.76|104.64|242
Yatou|cn|37.16|122.44|92
Yashan|cn|22.20|109.94|57
Yanzhou|cn|35.55|116.83|77
Yantai|cn|37.48|121.44|719
Yanliang|cn|34.66|109.23|61
Yangzhou|cn|32.40|119.44|540
Yangshuo|cn|24.78|110.49|300
Zhangjiagang|cn|31.86|120.54|66
Yangquan|cn|37.86|113.56|413
Yangliuqing|cn|39.14|117.00|76
Yanggu|cn|36.11|115.78|75
Yangcun|cn|39.36|117.06|64
Yancheng|cn|33.36|120.16|628
Tongshan|cn|34.18|117.16|1199
Xucheng|cn|20.33|110.17|83
Shangrao|cn|28.45|117.94|319
Xunchang|cn|28.45|104.71|65
Xuchang|cn|34.03|113.86|1266
Xuanzhou|cn|30.95|118.76|128
Xixiang|cn|35.16|112.86|61
Xiuying|cn|20.00|110.29|290
Xiulin|cn|29.72|112.40|122
Xiongzhou|cn|25.12|114.30|79
Guixi|cn|28.29|117.21|74
Xinzhou|cn|38.41|112.73|154
Xinzhou|cn|30.87|114.80|79
Xinzhi|cn|36.50|111.70|72
Xinyu|cn|27.80|114.93|97
Hancheng|cn|32.52|112.35|62
Xinyang|cn|32.12|114.07|1591
Xinxiang|cn|35.19|113.80|744
Xintai|cn|35.90|117.75|222
Xinshi|cn|31.05|113.14|98
Xinpu|cn|34.60|119.16|392
Xinji|cn|37.90|115.20|146
Xining|cn|36.63|101.76|768
Shangmei|cn|27.74|111.30|75
Xingtai|cn|37.06|114.49|612
Ankang|cn|32.68|109.02|133
Xindian|cn|36.80|118.29|83
Xindi|cn|29.82|113.47|176
Feicheng|cn|36.25|116.77|78
Sanshui|cn|23.15|112.89|154
Ximeicun|cn|24.99|118.39|94
Wacheng|cn|33.78|114.52|67
Xihe|cn|31.69|113.47|90
Xichang|cn|27.90|102.26|127
Xiazhuang|cn|34.92|118.64|63
Xiazhen|cn|34.80|117.11|126
Haining|cn|30.54|120.69|70
Zijinglu|cn|34.76|112.97|56
Xiaoweizhai|cn|26.19|107.51|59
Xiaoshan|cn|30.17|120.26|95
Xiaolingwei|cn|32.03|118.85|66
Xiaogan|cn|30.93|113.92|160
Xianyang|cn|34.34|108.70|1034
Xiantao|cn|30.37|113.44|239
Xianshuigu|cn|38.98|117.38|74
Xiann\xFC|cn|32.43|119.56|84
Xianning|cn|29.84|114.32|179
Xianju|cn|28.85|120.73|62
Zhuhai|cn|22.28|113.57|501
Wenxing|cn|28.68|112.88|57
Xiangxiang|cn|27.73|112.53|88
Xiangtan|cn|27.85|112.90|674
Xiangyang|cn|32.04|112.14|463
Xiangcheng Chengguanzhen|cn|33.85|113.48|66
Xi\u2019an|cn|34.26|108.93|6501
Xiamen|cn|24.48|118.08|3531
Wuzhou|cn|23.48|111.32|266
Wuzhen|cn|30.75|120.49|60
Wuyang|cn|31.99|116.25|79
Wuxue|cn|29.85|115.55|221
Wuxi|cn|31.57|120.29|3544
Dongyang|cn|29.27|120.23|130
Changde|cn|29.03|111.70|518
Wuhu|cn|31.34|118.37|508
Wuhan|cn|30.58|114.27|9785
Wuhai|cn|39.68|106.82|218
Wuda|cn|39.50|106.71|130
Wucheng|cn|29.60|118.17|60
Wenzhou|cn|28.00|120.67|866
Wenshang|cn|35.73|116.50|59
Wenling|cn|28.38|121.38|67
Tianfu|cn|37.26|122.05|115
Wenchang|cn|19.62|110.75|115
Weinan|cn|34.50|109.51|172
Weihai|cn|37.51|122.11|153
Weifang|cn|36.71|119.10|395
Wanxian|cn|30.82|108.37|189
Wanning|cn|18.80|110.38|65
Yinzhu|cn|35.88|119.98|76
Wafangdian|cn|39.62|122.01|251
Huangshan|cn|29.71|118.31|77
Loushanguan|cn|28.14|106.82|80
Tongzhou|cn|39.90|116.66|163
Fuding|cn|27.33|120.21|63
Tongren|cn|27.72|109.19|91
Wusong|cn|30.95|117.78|313
Tongchuan|cn|31.09|105.09|58
Tianshui|cn|34.58|105.74|3500
Tianpeng|cn|30.99|103.94|61
Tianjin|cn|39.14|117.18|11090
Chengtangcun|cn|35.08|117.19|105
Taozhuang|cn|34.85|117.33|60
Tantou|cn|26.03|119.60|69
Tangzhai|cn|34.43|116.59|68
Tangshan|cn|39.63|118.18|3372
Tangping|cn|22.03|111.94|82
Tangjiazhuang|cn|39.74|118.45|79
Binhe|cn|32.69|112.83|69
Tanggu|cn|39.02|117.65|535
Taizhou|cn|32.49|119.91|612
Taiyuan|cn|37.87|112.56|3427
Taixing|cn|32.17|120.01|80
Taishan|cn|22.25|112.78|145
Tai\u2019an|cn|36.19|117.12|5499
Suzhou|cn|33.64|116.98|205
Suozhen|cn|36.95|118.10|59
Suizhou|cn|31.71|113.36|324
Suixi|cn|33.89|116.77|74
Suicheng|cn|33.90|117.93|61
Suining|cn|30.51|105.57|125
Songjiang|cn|31.04|121.21|130
Sishui|cn|35.65|117.28|90
Laixi|cn|36.86|120.53|76
Shouguang|cn|36.88|118.74|79
Shizuishan|cn|39.23|106.77|137
Shizilu|cn|35.17|118.83|87
Shiyan|cn|32.65|110.78|3460
Shiwan|cn|23.00|113.08|82
Shitanjing|cn|39.23|106.34|79
Shiqiao|cn|22.95|113.36|135
Shiqi|cn|22.52|113.39|342
Shima|cn|24.45|117.81|68
Shilong|cn|23.11|113.85|110
Tongchuanshi|cn|35.07|109.08|224
Shijiazhuang|cn|38.04|114.48|2835
Shenzhen|cn|22.55|114.07|10358
Yanta|cn|36.24|115.67|79
Shenjiamen|cn|29.96|122.30|95
Shashi|cn|30.31|112.24|499
Shaping|cn|22.77|112.96|108
Shaoxing|cn|30.00|120.58|421
Shaowu|cn|27.34|117.48|113
Shaoguan|cn|24.80|113.58|629
Shancheng|cn|34.80|116.08|74
Shanwei|cn|22.78|115.35|166
Shantou|cn|23.37|116.71|5329
Shanting|cn|35.08|117.46|81
Shanghai|cn|31.22|121.46|22315
Shahecheng|cn|36.94|114.51|125
Sanya|cn|18.24|109.50|145
Sanming|cn|26.25|117.62|209
Runing|cn|33.00|114.35|60
Fuqing|cn|25.73|119.37|67
Jieyang|cn|23.54|116.37|1002
Rizhao|cn|35.43|119.46|246
Renqiu|cn|38.70|116.09|99
Quzhou|cn|28.96|118.87|82
Qujing|cn|25.48|103.78|146
Qufu|cn|35.60|116.99|85
Quanzhou|cn|24.91|118.59|184
Wuxi|cn|26.58|111.86|66
Zhuangyuan|cn|37.31|120.83|79
Qiongshan|cn|20.01|110.35|88
Qionghu|cn|28.84|112.37|66
Qinzhou|cn|21.97|108.63|101
Qinnan|cn|33.25|119.91|56
Qinhuangdao|cn|39.93|119.59|760
Jinjiang|cn|24.82|118.57|90
Qingshuping|cn|27.38|112.02|62
Qingquan|cn|30.45|115.26|76
Huai'an|cn|33.59|119.02|555
Qingdao|cn|36.06|120.38|3719
Qingyuan|cn|23.70|113.03|151
Hongqiao|cn|26.77|112.11|58
Puyang Chengguanzhen|cn|35.71|115.01|666
Puyang|cn|29.46|119.89|3590
Putian|cn|25.44|119.01|377
Puqi|cn|29.72|113.88|133
Pumiao|cn|22.76|108.48|62
Pulandian|cn|39.40|121.97|104
Poyang|cn|28.99|116.67|71
Pingyin|cn|36.28|116.45|62
Pingyi|cn|35.50|117.63|78
Gutao|cn|37.20|112.18|42
Pingxiang|cn|27.62|113.85|372
Pingshan|cn|22.99|114.71|114
Pingnan|cn|23.54|110.39|62
Pingliang|cn|35.54|106.69|108
Pingdu|cn|36.78|119.95|91
Pingdingshan|cn|33.74|113.30|890
Pengcheng|cn|36.43|114.17|68
Dadukou|cn|26.55|101.71|462
Ningyang|cn|35.76|116.79|83
Yutan|cn|28.26|112.56|55
Ninghai|cn|37.38|121.61|57
Ninghai|cn|29.29|121.42|68
Ningbo|cn|29.88|121.55|3492
Neijiang|cn|29.58|105.06|547
Nanzhou|cn|29.36|112.40|54
Nanzhang Chengguanzhen|cn|31.78|111.83|84
Nanyang|cn|32.99|112.53|252
Nantong|cn|32.03|120.87|666
Pucheng|cn|27.92|118.53|60
Nanping|cn|26.64|118.17|172
Nanning|cn|22.82|108.32|804
Nanma|cn|36.18|118.15|74
Nanlong|cn|31.35|106.06|63
Nanjing|cn|32.06|118.78|7165
Nangong|cn|37.36|115.37|82
Nanfeng|cn|23.73|111.80|86
Nandu|cn|22.85|110.82|62
Nanding|cn|36.75|118.06|85
Nanchong|cn|30.80|106.08|7150
Nanchang|cn|28.68|115.85|2358
Miyang|cn|24.40|103.44|72
Mingshui|cn|36.72|117.50|115
Mingguang|cn|32.78|117.96|68
Minggang|cn|32.46|114.05|68
Mianyang|cn|31.47|104.68|264
Mentougou|cn|39.94|116.09|198
Mengyin|cn|35.71|117.93|66
Mengcheng Chengguanzhen|cn|33.27|116.57|70
Meizhou|cn|24.29|116.12|144
Wuchuan|cn|21.46|110.77|104
Majie|cn|25.03|102.64|132
Zhijiang|cn|30.42|111.75|60
Macheng|cn|31.18|115.02|126
Maba|cn|24.68|113.60|114
L\xFCshun|cn|38.80|121.27|82
Luqiao|cn|28.58|121.37|428
Luoyang|cn|34.68|112.45|1391
Luoyang|cn|24.96|118.68|66
Luoyang|cn|23.16|114.27|123
Luorong|cn|24.41|109.61|68
Luohe|cn|33.56|114.04|417
Luocheng|cn|29.38|104.03|74
Lucheng|cn|31.23|117.28|89
Kangding|cn|30.00|101.96|100
Lubu|cn|23.17|112.28|96
Luancheng|cn|37.88|114.65|597
Loudi|cn|27.73|111.99|151
Longquan|cn|24.67|102.16|92
Longgang|cn|37.65|120.33|60
Licheng|cn|31.43|119.48|72
Guankou|cn|28.16|113.63|1380
Puning|cn|23.31|116.17|118
Lishui|cn|28.46|119.91|99
Lintong|cn|34.38|109.21|76
Linyi|cn|35.06|118.34|271
Linxia Chengguanzhen|cn|35.60|103.21|202
Linxi|cn|39.71|118.45|100
Linshui|cn|36.42|114.20|110
Linqu|cn|36.52|118.54|77
Linqiong|cn|30.42|103.46|56
Qingnian|cn|36.84|115.71|110
Linping|cn|30.42|120.30|78
Linhai|cn|28.86|121.14|153
Lingcheng|cn|22.71|110.35|55
Lincheng|cn|19.91|109.69|65
Linfen|cn|36.09|111.52|233
Xishan|cn|27.67|113.50|98
Lichuan|cn|30.30|108.85|73
Licheng|cn|23.30|113.82|173
Liaocheng|cn|36.46|115.98|227
Lianzhou|cn|24.78|112.37|93
Lianzhou|cn|21.67|109.20|71
Lianran|cn|24.92|102.48|107
Wuwei|cn|37.93|102.63|493
Liangxiang|cn|39.74|116.13|77
Lianjiang|cn|21.65|110.28|100
Leshan|cn|29.56|103.76|154
Lengshuitan|cn|26.41|111.60|89
Lengshuijiang|cn|27.69|111.43|115
Leiyang|cn|26.40|112.86|129
Lecheng|cn|25.13|113.35|124
Laohekou|cn|32.39|111.67|253
Lanzhou|cn|36.06|103.84|2628
Lanxi|cn|29.22|119.47|74
Lianyuan|cn|27.69|111.66|67
Langfang|cn|39.51|116.69|720
Laizhou|cn|37.18|119.94|188
Laiyang|cn|36.98|120.71|170
Laiwu|cn|36.19|117.66|124
Laibin|cn|23.70|109.27|60
Kunyang|cn|27.67|120.57|65
Kunming|cn|25.04|102.72|3855
Kaiyuan|cn|23.70|103.30|198
Kaihua|cn|23.37|104.28|64
Kaifeng|cn|34.80|114.31|900
Juye|cn|35.39|116.09|58
Juegang|cn|32.32|121.19|73
Jiujiang|cn|29.70|116.00|259
Jishui|cn|33.73|115.40|78
Qianzhou|cn|28.32|109.73|102
Jinzhou|cn|39.10|121.72|215
Jinxiang|cn|27.43|120.61|84
Jinshi|cn|29.60|111.87|83
Jinsha|cn|32.09|121.07|96
Jinjiang|cn|19.73|110.01|69
Jinji|cn|23.23|110.83|57
Jining|cn|35.41|116.58|450
Jinhua|cn|29.11|119.64|142
Jingzhou|cn|30.35|112.19|178
Tianchang|cn|38.00|114.02|61
Jingmen|cn|31.03|112.20|168
Jingling|cn|30.65|113.10|225
Jingdezhen|cn|29.29|117.21|311
Jinchang|cn|38.50|102.19|144
Jincheng|cn|35.50|112.83|333
Jinan|cn|36.67|117.00|4336
Jimo|cn|36.39|120.46|71
Jijiang|cn|29.29|106.25|61
Jiexiu|cn|37.02|111.91|77
Jieshou|cn|33.26|115.36|142
Jieshi|cn|22.81|115.83|137
Jiehu|cn|35.54|118.45|69
Jiazi|cn|22.88|116.07|130
Jiaxing|cn|30.75|120.75|466
Jiaozuo|cn|35.24|113.23|518
Jiaozhou|cn|36.28|120.00|165
Ningde|cn|26.66|119.52|65
Jian\u2019ou|cn|27.04|118.32|59
Jiangyan|cn|32.51|120.14|70
Jianguang|cn|28.19|115.78|61
Jiangmen|cn|22.58|113.08|532
Jiangkou|cn|25.49|119.20|60
Yangjiang|cn|21.86|111.96|400
Ji\u2019an|cn|27.12|114.98|245
Guangyuan|cn|32.44|105.82|213
Qionghai|cn|19.24|110.46|480
Huzhou|cn|30.87|120.09|158
Hutang|cn|31.53|119.49|56
Huoqiu Chengguanzhen|cn|32.35|116.29|62
Humen|cn|22.82|113.67|192
Huizhou|cn|23.11|114.42|289
Huilong|cn|31.81|121.66|75
Huicheng|cn|23.04|116.29|126
Xinhui|cn|22.46|113.05|195
Huazhou|cn|21.63|110.58|92
Huayin|cn|34.57|110.07|242
Huangzhou|cn|30.45|114.80|123
Huangyan|cn|28.65|121.27|150
Huangshi|cn|30.25|115.05|688
Dasha|cn|23.11|113.44|116
Huangpi|cn|30.88|114.38|58
Huangmei|cn|30.19|116.02|78
Huanggang|cn|23.68|117.00|226
Daxing|cn|39.74|116.33|105
Dingcheng|cn|32.13|115.04|73
Huaiyuan Chengguanzhen|cn|32.96|117.17|66
Huainan|cn|32.63|117.00|1028
Huaicheng|cn|23.92|112.18|89
Huaihua|cn|27.56|110.00|127
Huaidian|cn|33.43|115.03|90
Huaibei|cn|33.97|116.79|903
Hongjiang|cn|27.11|110.00|59
Heze|cn|35.24|115.47|255
Hechuan|cn|29.99|106.26|98
Yiyang|cn|28.59|112.33|203
Hepo|cn|23.43|115.83|131
Hengyang|cn|26.89|112.62|760
Hengshui|cn|37.73|115.70|456
Hefei|cn|31.86|117.28|3310
Hede|cn|33.77|120.26|89
Hecun|cn|36.53|114.11|83
Hebi|cn|35.90|114.19|245
Hanzhong|cn|33.08|107.02|146
Fu\u2019an|cn|27.06|119.65|71
Hanting|cn|36.77|119.21|91
Hangzhou|cn|30.29|120.16|6242
Hangu|cn|39.25|117.79|208
Handan|cn|36.60|114.47|1358
Hanchuan|cn|30.65|113.77|88
Hancheng|cn|35.46|110.43|58
Haizhou|cn|34.58|119.13|59
Haimen|cn|23.19|116.61|125
Haikou|cn|24.78|102.58|113
Haikou|cn|20.05|110.34|616
Guye|cn|39.73|118.44|41
Guozhen|cn|34.37|107.36|85
Guli|cn|28.88|120.03|536
Guiyang|cn|26.58|106.72|1172
Guiren|cn|33.67|118.19|57
Guiping|cn|23.39|110.07|71
Guilin|cn|25.28|110.29|649
Guigang|cn|23.10|109.61|76
Gucheng Chengguanzhen|cn|32.27|111.63|74
Guangzhou|cn|23.12|113.25|11071
Guangshui|cn|31.62|114.00|155
Gejiu|cn|23.36|103.15|136
Gaozhou|cn|21.94|110.85|166
Gaoyou|cn|32.79|119.44|91
Gaoping|cn|30.78|106.10|204
Gaomi|cn|36.38|119.75|151
Gaogou|cn|34.02|119.19|56
Gantang|cn|27.44|111.97|90
Fuzhou|cn|26.06|119.31|1180
Fuyang|cn|32.90|115.82|170
Fuyang|cn|30.05|119.95|70
Qingyang|cn|37.50|121.26|66
Fuling|cn|29.71|107.40|167
Foshan|cn|23.03|113.13|3600
Fenyi|cn|27.81|114.67|58
Fengxian|cn|34.70|116.59|57
Fengrun|cn|39.83|118.12|65
Fengkou|cn|30.08|113.33|67
Feicheng|cn|35.26|117.97|81
Fangshan|cn|39.69|116.00|97
Ezhou|cn|30.40|114.83|194
Enshi|cn|30.30|109.48|95
Encheng|cn|22.19|112.30|111
Duyun|cn|26.27|107.52|91
Duobao|cn|30.67|112.69|90
Ducheng|cn|23.24|111.53|96
Xinyi|cn|22.37|110.95|98
Shengli|cn|37.46|118.49|306
Dongtai|cn|32.85|120.31|111
Dongsheng|cn|39.82|109.98|100
Dongkan|cn|34.00|119.83|73
Donghai|cn|22.95|115.64|189
Dongguan|cn|23.02|113.75|8000
Dongdu|cn|35.85|117.70|73
Dongcun|cn|36.78|121.16|92
Dingzhou|cn|38.51|115.00|153
Dingtao|cn|35.07|115.57|58
Dezhou|cn|37.45|116.31|380
Deyang|cn|31.13|104.38|152
Deqing|cn|30.54|119.96|88
Dengzhou|cn|37.81|120.76|85
Huazhou|cn|32.68|112.08|59
Songyang|cn|34.46|113.03|62
Dazhong|cn|33.20|120.46|84
Zhangjiajie|cn|29.13|110.48|86
Daye|cn|30.08|114.95|62
Lijiang|cn|26.87|100.22|1138
Dazhou|cn|31.22|107.50|131
Dawukou|cn|39.04|106.40|132
Datong|cn|32.62|117.06|61
Fenghua|cn|29.66|121.41|77
Daokou|cn|35.56|114.51|57
Danshui|cn|22.80|114.47|127
Danjiangkou|cn|32.54|111.51|92
Gushu|cn|31.56|118.48|60
Xincheng|cn|33.63|115.18|65
Daliang|cn|22.84|113.25|210
Dalian|cn|38.91|121.60|4088
Dali|cn|25.58|100.21|134
Chuzhou|cn|32.32|118.30|281
Yangchun|cn|22.17|111.78|154
Yiwu|cn|29.32|120.08|90
Chongqing|cn|29.56|106.55|7458
Chonglong|cn|29.78|104.85|58
Chizhou|cn|30.66|117.48|148
Chenzhou|cn|25.80|113.03|179
Chengyang|cn|35.58|118.83|67
Jiangyin|cn|31.91|120.26|108
Chengdu|cn|30.67|104.07|7416
Chenghua|cn|23.46|116.77|152
Chaozhou|cn|23.65|116.62|425
Chaohu|cn|31.60|117.87|138
Changzhou|cn|31.77|119.95|949
Changzhi|cn|35.21|111.74|700
Changsha|cn|28.20|112.97|3094
Changqing|cn|36.56|116.73|83
Changli|cn|39.70|119.15|64
Changleng|cn|28.70|115.82|56
Caohe|cn|30.23|115.43|67
Weining|cn|26.85|104.23|57
Cangzhou|cn|38.32|116.87|528
Caidian|cn|30.58|114.03|72
Buhe|cn|30.29|112.23|106
Bozhou|cn|33.88|115.77|174
Botou|cn|38.07|116.57|63
Boshan|cn|36.48|117.83|154
Baise City|cn|23.90|106.61|91
Binzhou|cn|37.37|118.02|116
Bijie|cn|27.30|105.29|78
Bianzhuang|cn|34.85|118.04|65
Bengbu|cn|32.94|117.36|577
Beijing|cn|39.91|116.40|11717
Beihai|cn|21.48|109.10|290
Beidao|cn|34.57|105.89|75
Beidaihehaibin|cn|39.82|119.52|66
Beibei|cn|29.83|106.44|112
Baoying|cn|33.23|119.31|80
Langzhong|cn|31.55|105.99|61
Baoding|cn|38.85|115.49|996
Baiyin|cn|36.55|104.17|189
Baihe|cn|22.13|107.23|64
Shangyu|cn|30.02|120.87|770
Babu|cn|24.42|111.52|66
Anxiang|cn|29.40|112.15|58
Anshun|cn|26.25|105.93|352
Anqiu|cn|36.43|119.19|106
Anqing|cn|30.51|117.05|359
Mabai|cn|23.01|104.45|64
Anlu|cn|31.26|113.68|71
Anjiang|cn|27.32|110.10|55
Anbu|cn|23.45|116.68|163
Jiangyou|cn|31.77|104.72|127
Suzhou|cn|31.30|120.60|5346
Zhoushan|cn|29.99|122.20|84
Mudu|cn|31.26|120.52|62
Songling|cn|31.19|120.72|78
Zhongshan|cn|21.32|110.57|3121
Dadonghai|cn|18.22|109.51|2000
Lianghu|cn|29.99|120.90|155
Zhoucheng|cn|35.91|116.31|72
Dalianwan|cn|39.03|121.69|56
Yueyang|cn|29.37|113.09|1200
Santangpu|cn|27.41|111.99|58
Zhenlai|cn|45.85|123.30|68
Zhengjiatun|cn|43.51|123.51|94
Zhaozhou|cn|45.68|125.32|62
Zhaoyuan|cn|45.50|125.13|59
Zhaodong|cn|46.07|125.98|154
Zhangjiakou|cn|40.81|114.88|693
Zhalantun|cn|48.01|122.74|132
Yushu|cn|44.80|126.53|125
Youhao|cn|47.85|128.84|78
Yingkou|cn|40.66|122.23|591
Yilan|cn|46.32|129.55|71
Yichun|cn|47.72|128.88|156
Yebaishou|cn|41.40|119.64|66
Yantongshan|cn|43.29|126.01|58
Yanji|cn|42.91|129.51|327
Yakeshi|cn|49.28|120.73|116
Zhangjiakou Shi Xuanhua Qu|cn|40.61|115.04|373
Xiuyan|cn|40.29|123.27|72
Xinqing|cn|48.29|129.52|55
Xinmin|cn|41.99|122.83|74
Xinglongshan|cn|43.96|125.47|58
Xingcheng|cn|40.62|120.72|99
Xilin Hot|cn|43.97|116.03|121
Xifeng|cn|42.74|124.72|61
Xiaoshi|cn|41.30|124.12|69
Wuchang|cn|44.91|127.15|95
Wangqing|cn|43.32|129.76|89
Hepingjie|cn|42.06|126.92|65
Wangkui|cn|46.83|126.48|70
Ulanhot|cn|46.08|122.08|166
Tumen|cn|42.97|129.84|79
Tongliao|cn|43.61|122.27|261
Tonghua|cn|41.72|125.93|510
Tieling|cn|42.29|123.84|334
Tieli|cn|46.98|128.04|110
Guangming|cn|45.33|122.78|113
Tailai|cn|46.39|123.41|67
Taikang|cn|46.86|124.44|55
Tahe|cn|52.33|124.73|61
Sujiatun|cn|41.66|123.34|148
Suileng|cn|47.25|127.10|57
Suihua|cn|46.64|127.00|252
Songjianghe|cn|42.19|127.48|68
Siping|cn|43.16|124.38|556
Shunyi|cn|40.12|116.65|118
Shulan|cn|44.42|126.95|77
Shuangyashan|cn|46.64|131.15|600
Shuangyang|cn|43.52|125.67|62
Shuangcheng|cn|45.35|126.28|131
Shiguai|cn|40.71|110.29|70
Shenyang|cn|41.79|123.43|6256
Shanhecun|cn|45.71|128.58|58
Shanhaiguan|cn|40.00|119.75|140
Shangzhi|cn|45.21|127.97|82
Sanchazi|cn|42.08|126.60|67
Salaqi|cn|40.54|110.51|65
Taihecun|cn|45.76|130.85|345
Qiqihar|cn|47.34|123.96|882
Qinggang|cn|46.68|126.11|64
Songyuan|cn|45.13|124.83|114
Pingzhuang|cn|42.04|119.29|67
Panshi|cn|42.94|126.06|80
Panshan|cn|41.19|122.05|625
Nianzishan|cn|47.52|122.88|62
Nenjiang|cn|49.17|125.22|87
Nehe|cn|48.48|124.83|108
Nantai|cn|40.92|122.80|56
Nanpiao|cn|41.10|120.75|157
Lianhe|cn|47.13|129.27|121
Mujiayingzi|cn|42.12|118.78|61
Mudanjiang|cn|44.58|129.60|666
Mishan|cn|45.55|131.88|87
Mingyue|cn|43.11|128.92|59
Mingshui|cn|47.18|125.90|59
Meihekou|cn|42.53|125.68|99
Manzhouli|cn|49.60|117.43|55
Longjing|cn|42.77|129.42|117
Longjiang|cn|47.33|123.18|106
Longfeng|cn|46.53|125.10|152
Liuhe|cn|42.24|125.72|67
Lishu|cn|43.30|124.33|62
Linkou|cn|45.29|130.26|78
Linjiang|cn|41.81|126.91|69
Lingyuan|cn|41.24|119.40|91
Lingdong|cn|46.57|131.15|84
Liaozhong|cn|41.51|122.72|55
Liaoyuan|cn|42.90|125.14|465
Liaoyang|cn|41.27|123.17|688
Lanxi|cn|46.26|126.28|73
Langxiang|cn|46.95|128.87|57
Langtoucun|cn|40.04|124.34|59
Kuandian|cn|40.73|124.78|71
Kaiyuan|cn|42.53|124.04|112
Kaitong|cn|44.81|123.08|63
Jixi|cn|45.30|130.96|404
Jiutai|cn|44.15|125.83|175
Jiupu|cn|41.07|122.95|124
Jishu|cn|44.32|126.80|104
Jinzhou|cn|41.11|121.14|604
Lianshan|cn|40.76|120.85|313
Jining|cn|41.03|113.11|259
Jilin|cn|43.85|126.56|1882
Jidong|cn|45.22|131.08|59
Minzhu|cn|43.72|127.33|123
Jiamusi|cn|46.80|130.32|550
Jalai Nur|cn|49.45|117.70|108
Jiagedaqi|cn|50.42|124.12|136
Hushitai|cn|41.94|123.50|62
Hunchun|cn|42.87|130.36|77
Hulan Ergi|cn|47.20|123.63|265
Hulan|cn|45.98|126.60|109
Huinan|cn|42.62|126.26|66
Huanren|cn|41.26|125.37|66
Huangnihe|cn|43.56|128.02|55
Huanan|cn|46.22|130.53|66
Huadian|cn|42.96|126.75|139
Honggang|cn|46.40|124.88|148
Hohhot|cn|40.81|111.65|774
Fendou|cn|45.21|130.90|165
Helong|cn|42.54|129.00|86
Heishan|cn|41.69|122.11|69
Heihe|cn|50.24|127.49|109
Hegang|cn|47.35|130.30|743
Harbin|cn|45.75|126.65|5879
Hailun|cn|47.46|126.95|110
Hailin|cn|44.57|129.39|86
Hailar|cn|49.20|119.70|211
Haicheng|cn|40.85|122.75|192
Gongzhuling|cn|43.50|124.82|141
Gongchangling|cn|41.12|123.45|71
Genhe|cn|50.78|121.52|74
Gannan|cn|47.91|123.50|59
Fuyu|cn|47.80|124.46|75
Fuyu|cn|45.18|124.82|139
Fuxin|cn|42.02|121.66|689
Fushun|cn|41.89|123.94|1401
Fuli|cn|46.72|131.14|59
Fujin|cn|47.26|132.03|89
Beichengqu|cn|40.44|113.15|72
Fengxiang|cn|47.58|130.82|42
Fengcheng|cn|40.45|124.07|121
Erdaojiang|cn|41.78|126.03|61
Dunhua|cn|43.37|128.24|149
Dongning|cn|44.06|131.12|61
Dongling|cn|41.81|123.58|171
Dongfeng|cn|42.64|125.51|68
Dongxing|cn|45.36|130.79|110
Dehui|cn|44.53|125.70|109
Datong|cn|40.09|113.29|1053
Dashitou|cn|43.31|128.51|66
Dashiqiao|cn|40.64|122.50|80
Daqing|cn|46.58|125.00|203
Dandong|cn|40.13|124.39|632
Linghai|cn|41.17|121.37|56
Dalai|cn|45.50|124.30|93
Chifeng|cn|42.27|118.96|347
Chengzihe|cn|45.33|131.07|98
Chengde|cn|40.95|117.96|449
Chaoyang|cn|42.66|126.03|75
Chaoyang|cn|41.57|120.46|410
Changtu|cn|42.78|124.10|71
Changping|cn|40.22|116.23|93
Changling|cn|44.27|124.00|56
Changchun|cn|43.88|125.32|4193
Chaihe|cn|44.76|129.68|68
Boli|cn|45.75|130.57|95
Binzhou|cn|45.75|127.48|62
Benxi|cn|41.29|123.77|988
Beipiao|cn|41.79|120.78|155
Bei\u2019an|cn|48.27|126.60|436
Bayan|cn|46.08|127.40|55
Baotou|cn|40.58|110.02|1302
Baoshan|cn|46.56|131.42|124
Baoqing|cn|46.33|132.21|63
Bamiantong|cn|44.92|130.52|66
Baishishan|cn|43.58|127.57|57
Baiquan|cn|47.61|126.08|70
Baicheng|cn|45.61|122.82|317
Baishan|cn|41.94|126.42|184
Anshan|cn|41.12|122.99|1199
Anda|cn|46.40|125.31|181
Oroqen Zizhiqi|cn|50.57|123.72|62
Acheng|cn|45.55|126.98|145
Songling|cn|40.29|118.27|52
Shilin|cn|24.82|103.33|55
Changshu City|cn|31.65|120.74|1048
Shixing|cn|24.95|114.07|73
Fenghuang|cn|27.94|109.60|370
Zhu Cheng City|cn|36.00|119.40|1000
Shangri-La|cn|27.83|99.71|130
Ordos|cn|39.61|109.78|1941
Wenshan City|cn|23.36|104.25|450
Liupanshui|cn|26.59|104.83|252
Jianshui|cn|24.28|101.22|490
Huocheng|cn|44.05|80.87|360
Bayan Nur|cn|40.74|107.39|1760
Zipaquir\xE1|co|5.02|-74.00|91
Yumbo|co|3.58|-76.49|71
Yopal|co|5.34|-72.40|61
Villavicencio|co|4.14|-73.63|322
Villa del Rosario|co|7.83|-72.47|65
Valledupar|co|10.46|-73.25|308
Turbo|co|8.09|-76.73|51
Turbaco|co|10.33|-75.41|56
Tunja|co|5.54|-73.37|117
Tumaco|co|1.79|-78.79|87
Tulu\xE1|co|4.08|-76.20|166
Soledad|co|10.92|-74.76|343
Sogamoso|co|5.71|-72.93|127
Soacha|co|4.58|-74.22|314
Sincelejo|co|9.30|-75.40|261
Sevilla|co|4.26|-75.93|42
Santa Rosa de Cabal|co|4.87|-75.62|58
Santander de Quilichao|co|3.01|-76.48|41
Santa Marta|co|11.24|-74.20|432
San Andr\xE9s|co|12.58|-81.71|58
Sahag\xFAn|co|8.95|-75.44|59
Sabanalarga|co|10.63|-74.92|69
Rionegro|co|6.16|-75.37|62
Riohacha|co|11.54|-72.91|92
Quibd\xF3|co|5.69|-76.66|75
Puerto Tejada|co|3.23|-76.42|54
Pradera|co|3.42|-76.24|45
Popay\xE1n|co|2.44|-76.61|259
Pitalito|co|1.85|-76.05|54
Piedecuesta|co|6.99|-73.05|86
Pereira|co|4.81|-75.70|440
Pasto|co|1.21|-77.28|382
Pamplona|co|7.38|-72.65|54
Palmira|co|3.54|-76.30|248
Oca\xF1a|co|8.24|-73.36|84
Neiva|co|2.93|-75.28|353
Monter\xEDa|co|8.75|-75.88|272
Montel\xEDbano|co|7.98|-75.42|85
Medell\xEDn|co|6.25|-75.56|2000
Manizales|co|5.07|-75.52|358
Malambo|co|10.86|-74.77|102
Maicao|co|11.38|-72.24|130
Magangu\xE9|co|9.24|-74.75|100
Madrid|co|4.73|-74.26|50
Los Patios|co|7.84|-72.50|59
Lorica|co|9.24|-75.81|41
La Estrella|co|6.16|-75.64|49
La Dorada|co|5.45|-74.66|82
Jamund\xED|co|3.26|-76.53|45
Itag\xFC\xED|co|6.18|-75.60|282
Ipiales|co|0.83|-77.64|78
Ibagu\xE9|co|4.44|-75.23|422
Gir\xF3n|co|7.07|-73.17|108
Girardot City|co|4.30|-74.81|130
Fusagasug\xE1|co|4.34|-74.36|89
Funza|co|4.72|-74.21|54
Fundaci\xF3n|co|10.52|-74.19|59
Floridablanca|co|7.06|-73.09|252
Florida|co|3.32|-76.23|47
Florencia|co|1.61|-75.61|130
Facatativ\xE1|co|4.81|-74.35|95
Espinal|co|4.15|-74.88|56
Envigado|co|6.18|-75.59|163
El Carmen de Bol\xEDvar|co|9.72|-75.12|48
El Banco|co|9.00|-73.98|55
El Bagre|co|7.60|-74.81|41
Duitama|co|5.82|-73.03|92
Dosquebradas|co|4.84|-75.67|180
C\xFAcuta|co|7.89|-72.51|721
Copacabana|co|6.35|-75.51|49
Ci\xE9naga|co|11.01|-74.25|88
Chiquinquir\xE1|co|5.62|-73.82|45
Chinchin\xE1|co|4.98|-75.60|69
Chigorod\xF3|co|7.67|-76.68|48
Ch\xEDa|co|4.86|-74.06|65
Ceret\xE9|co|8.88|-75.79|56
Caucasia|co|7.99|-75.19|58
Cartago|co|4.75|-75.91|135
Cartagena|co|10.40|-75.51|952
Cali|co|3.44|-76.52|2393
Caldas|co|6.09|-75.64|66
Calarc\xE1|co|4.53|-75.64|62
Guadalajara de Buga|co|3.90|-76.30|118
Buenaventura|co|3.88|-77.03|240
Bucaramanga|co|7.13|-73.12|572
Bogot\xE1|co|4.61|-74.08|7674
Bello|co|6.34|-75.56|393
Barranquilla|co|10.97|-74.78|1380
Barrancabermeja|co|7.07|-73.85|191
Baranoa|co|10.79|-74.92|44
Armenia|co|4.53|-75.68|315
Arjona|co|10.25|-75.34|50
Arauca|co|7.08|-70.76|69
Apartad\xF3|co|7.88|-76.63|86
Aguachica|co|8.31|-73.62|73
Acac\xEDas|co|3.99|-73.76|41
Agust\xEDn Codazzi|co|10.04|-73.24|51
Plato|co|9.79|-74.78|49
Piendamo|co|2.64|-76.53|44
San Jos\xE9|cr|9.93|-84.08|335
San Francisco|cr|9.99|-84.13|56
Lim\xF3n|cr|9.99|-83.04|63
Liberia|cr|10.64|-85.44|45
Alajuela|cr|10.02|-84.21|47
Yaguajay|cu|22.33|-79.24|42
San Germ\xE1n|cu|20.60|-76.13|44
Trinidad|cu|21.80|-79.98|60
Santo Domingo|cu|22.59|-80.24|45
Santiago de Cuba|cu|20.02|-75.83|556
Santa Clara|cu|22.41|-79.96|251
San Miguel del Padr\xF3n|cu|23.10|-82.33|159
San Luis|cu|20.19|-75.85|67
San Jos\xE9 de las Lajas|cu|22.96|-82.15|55
Sancti Sp\xEDritus|cu|21.93|-79.44|127
San Cristobal|cu|22.72|-83.06|60
San Antonio de los Ba\xF1os|cu|22.89|-82.50|43
Sagua la Grande|cu|22.81|-80.08|62
Regla|cu|23.13|-82.33|44
Ranchuelo|cu|22.37|-80.15|44
Puerto Padre|cu|21.20|-76.60|77
Placetas|cu|22.31|-79.65|55
Pinar del R\xEDo|cu|22.42|-83.70|187
Palma Soriano|cu|20.21|-75.99|103
Nuevitas|cu|21.55|-77.27|54
Mor\xF3n|cu|22.11|-78.63|66
Moa|cu|20.66|-74.95|93
Matanzas|cu|23.04|-81.58|147
Manzanillo|cu|20.34|-77.12|128
Manicaragua|cu|22.15|-79.98|42
Las Tunas|cu|20.96|-76.95|204
Havana|cu|23.13|-82.38|2164
Jovellanos|cu|22.80|-81.19|47
Jobabo|cu|20.91|-77.28|49
Jiguan\xED|cu|20.37|-76.43|41
Jes\xFAs Men\xE9ndez|cu|21.16|-76.48|51
Jag\xFCey Grande|cu|22.53|-81.13|54
Holgu\xEDn|cu|20.89|-76.26|319
G\xFCira de Melena|cu|22.80|-82.51|70
G\xFCines|cu|22.84|-82.03|69
Guant\xE1namo|cu|20.14|-75.21|273
Guanabacoa|cu|23.13|-82.30|113
Florida|cu|21.53|-78.23|63
Corralillo|cu|22.98|-80.59|52
Contramaestre|cu|20.30|-76.25|70
Consolaci\xF3n del Sur|cu|22.50|-83.51|70
Col\xF3n|cu|22.72|-80.90|64
Cifuentes|cu|22.65|-80.05|40
Cienfuegos|cu|22.15|-80.45|187
Ciego de \xC1vila|cu|21.84|-78.76|142
Cerro|cu|23.11|-82.39|132
C\xE1rdenas|cu|23.04|-81.21|99
Camag\xFCey|cu|21.38|-77.92|348
Cacocum|cu|20.74|-76.33|43
Cabaigu\xE1n|cu|22.08|-79.50|45
Bayamo|cu|20.37|-76.64|193
Bauta|cu|22.98|-82.55|46
Bartolom\xE9 Mas\xF3|cu|20.17|-76.94|53
Baracoa|cu|20.35|-74.50|48
Banes|cu|20.96|-75.72|53
Artemisa|cu|22.82|-82.76|68
Arroyo Naranjo|cu|23.04|-82.38|210
Amancio|cu|20.82|-77.58|42
Praia|cv|14.93|-23.51|113
Mindelo|cv|16.89|-24.98|71
Willemstad|cw|12.11|-68.93|125
Str\xF3volos|cy|35.15|33.33|68
Nicosia|cy|35.18|33.36|200
Limassol|cy|34.68|33.04|154
Larnaca|cy|34.92|33.62|72
Famagusta|cy|35.12|33.94|43
Zl\xEDn|cz|49.23|17.67|79
\xDAst\xED nad Labem|cz|50.66|14.03|94
Teplice|cz|50.64|13.82|51
Prost\u011Bjov|cz|49.47|17.11|47
P\u0159erov|cz|49.46|17.45|47
Prague|cz|50.09|14.42|1166
Pilsen|cz|49.75|13.38|164
Pardubice|cz|50.04|15.78|89
Ostrava|cz|49.83|18.28|313
Opava|cz|49.94|17.90|60
Olomouc|cz|49.60|17.25|101
Most|cz|50.50|13.64|68
Mlad\xE1 Boleslav|cz|50.41|14.90|44
Liberec|cz|50.77|15.06|98
Kladno|cz|50.15|14.10|70
Karvin\xE1|cz|49.85|18.54|64
Karlovy Vary|cz|50.23|12.87|52
Jihlava|cz|49.40|15.59|50
Jablonec nad Nisou|cz|50.72|15.17|45
Hradec Kr\xE1lov\xE9|cz|50.21|15.83|95
Hav\xED\u0159ov|cz|49.78|18.44|83
Fr\xFDdek-M\xEDstek|cz|49.68|18.35|59
D\u011B\u010D\xEDn|cz|50.78|14.21|52
Chomutov|cz|50.46|13.42|50
\u010Cesk\xE9 Bud\u011Bjovice|cz|48.97|14.47|96
Brno|cz|49.20|16.61|370
Zwickau|de|50.73|12.49|99
W\xFCrzburg|de|49.79|9.95|134
Wuppertal|de|51.26|7.15|361
Wunstorf|de|52.42|9.44|42
Worms|de|49.63|8.36|81
Wolfsburg|de|52.42|10.78|123
Wolfenb\xFCttel|de|52.16|10.54|55
Witten|de|51.44|7.35|101
Wismar|de|53.89|11.45|45
Willich|de|51.26|6.55|52
Wilhelmshaven|de|53.53|8.11|84
Wiesbaden|de|50.08|8.25|272
Wetzlar|de|50.56|8.50|53
Wesel|de|51.67|6.62|62
Weinheim|de|49.55|8.67|43
Weimar|de|50.98|11.33|65
Weiden|de|49.68|12.16|43
Waiblingen|de|48.83|9.32|53
V\xF6lklingen|de|49.25|6.86|41
Villingen-Schwenningen|de|48.06|8.49|82
Viersen|de|51.25|6.39|76
Velbert|de|51.34|7.04|88
Unna|de|51.54|7.69|67
Ulm|de|48.40|9.99|120
T\xFCbingen|de|48.52|9.05|83
Troisdorf|de|50.81|7.15|75
Trier|de|49.76|6.64|100
Suhl|de|50.61|10.69|44
Stuttgart|de|48.78|9.18|590
Straubing|de|48.88|12.57|45
Stralsund|de|54.31|13.08|59
Stolberg|de|50.77|6.23|59
Stade|de|53.59|9.48|46
Speyer|de|49.32|8.43|50
Solingen|de|51.17|7.08|164
Soest|de|51.58|8.11|48
Singen|de|47.76|8.84|46
Sindelfingen|de|48.70|9.02|61
Siegen|de|50.87|8.02|107
Seevetal|de|53.40|9.97|41
Schwerte|de|51.44|7.57|50
Schwerin|de|53.63|11.41|97
Schweinfurt|de|50.05|10.22|54
Schw\xE4bisch Gm\xFCnd|de|48.80|9.80|61
Sankt Augustin|de|50.78|7.20|56
Salzgitter|de|52.16|10.42|101
Saarbr\xFCcken|de|49.23|7.01|181
R\xFCsselsheim|de|49.99|8.42|60
Rottenburg|de|48.48|8.94|43
Rostock|de|54.09|12.14|198
Rosenheim|de|47.86|12.12|60
Rheine|de|52.29|7.44|76
Rheda-Wiedenbr\xFCck|de|51.85|8.30|46
Reutlingen|de|48.49|9.20|113
Remscheid|de|51.18|7.19|117
Regensburg|de|49.02|12.10|129
Recklinghausen|de|51.61|7.20|122
Ravensburg|de|47.78|9.61|49
Ratingen|de|51.30|6.85|92
Rastatt|de|48.86|8.21|48
Pulheim|de|51.00|6.81|54
Potsdam|de|52.40|13.07|145
Plauen|de|50.50|12.14|66
Pirna|de|50.96|13.94|40
Pirmasens|de|49.20|7.61|44
Pinneberg|de|53.67|9.79|41
Pforzheim|de|48.88|8.70|119
Peine|de|52.32|10.24|50
Passau|de|48.57|13.43|51
Paderborn|de|51.72|8.75|142
Osnabr\xFCck|de|52.27|8.05|166
Oranienburg|de|52.76|13.24|41
Oldenburg|de|53.14|8.21|159
Offenburg|de|48.47|7.94|59
Offenbach|de|50.10|8.77|119
Oberursel|de|50.21|8.58|42
Oberhausen|de|51.48|6.86|219
N\xFCrtingen|de|48.63|9.34|40
N\xFCrnberg|de|49.45|11.08|499
Nordhorn|de|52.43|7.07|53
Nordhausen|de|51.50|10.80|44
Norderstedt|de|53.69|9.98|71
Neuwied|de|50.43|7.47|67
Neu-Ulm|de|48.39|10.01|51
Neustadt|de|49.35|8.14|54
Neustadt am R\xFCbenberge|de|52.50|9.46|46
Neuss|de|51.20|6.69|152
Neunkirchen|de|49.34|7.18|50
Neum\xFCnster|de|54.07|9.98|78
Neubr\xFCck|de|51.13|6.64|51
Neubrandenburg|de|53.56|13.28|68
Nettetal|de|51.32|6.28|42
M\xFCnster|de|51.96|7.63|270
Munich|de|48.14|11.58|1260
M\xFClheim|de|51.43|6.88|171
Monheim am Rhein|de|51.09|6.89|43
M\xF6nchengladbach|de|51.19|6.44|262
Moers|de|51.45|6.63|108
Minden|de|52.29|8.91|83
Menden|de|51.44|7.78|58
Memmingen|de|47.98|10.19|41
Melle|de|52.20|8.34|47
Meerbusch|de|51.25|6.69|55
Marl|de|51.66|7.09|91
Marburg an der Lahn|de|50.81|8.77|79
Mannheim|de|49.49|8.47|308
Mainz|de|49.98|8.28|185
Magdeburg|de|52.13|11.63|230
L\xFCnen|de|51.62|7.53|91
L\xFCneburg|de|53.25|10.41|71
Ludwigshafen am Rhein|de|49.48|8.45|163
Ludwigsburg|de|48.90|9.19|88
L\xFCdenscheid|de|51.22|7.63|79
L\xFCbeck|de|53.87|10.69|212
L\xF6rrach|de|47.61|7.66|47
Lippstadt|de|51.67|8.34|67
Lingen|de|52.52|7.32|51
Leverkusen|de|51.03|6.98|163
Leonberg|de|48.80|9.02|46
Lemgo|de|52.03|8.90|42
Leipzig|de|51.34|12.37|505
Lehrte|de|52.37|9.98|44
Langenhagen|de|52.45|9.74|50
Langenfeld|de|51.11|6.95|59
Landshut|de|48.53|12.16|60
Landau in der Pfalz|de|49.20|8.12|42
Lahr|de|48.34|7.87|44
Laatzen|de|52.32|9.80|40
Krefeld|de|51.34|6.55|238
Konstanz|de|47.66|9.18|81
K\xF6nigswinter|de|50.68|7.19|41
K\xF6ln|de|50.93|6.95|963
Koblenz|de|50.35|7.58|107
Kleve|de|51.79|6.14|49
Kirchheim unter Teck|de|48.65|9.45|40
Kiel|de|54.32|10.13|233
Kerpen|de|50.87|6.70|64
Kempten (Allg\xE4u)|de|47.73|10.31|61
Kaufbeuren|de|47.88|10.62|43
Kassel|de|51.32|9.50|195
Karlsruhe|de|49.01|8.40|284
Kamen|de|51.59|7.66|46
Kaiserslautern|de|49.44|7.77|99
Kaarst|de|51.23|6.62|42
Jena|de|50.93|11.59|105
Iserlohn|de|51.38|7.70|98
Ingolstadt|de|48.77|11.42|121
Ibbenb\xFCren|de|52.28|7.71|51
H\xFCrth|de|50.87|6.87|55
Hoyerswerda|de|51.44|14.24|44
Homburg|de|49.33|7.34|45
Hof|de|50.31|11.91|49
Hildesheim|de|52.15|9.95|103
Hilden|de|51.17|6.93|57
Herzogenrath|de|50.87|6.09|47
Herten|de|51.60|7.14|65
Herne|de|51.54|7.23|172
Herford|de|52.11|8.67|65
Hennef|de|50.78|7.28|45
Heinsberg|de|51.06|6.10|42
Heilbronn|de|49.14|9.22|121
Heidenheim an der Brenz|de|48.68|10.15|50
Heidelberg|de|49.41|8.69|143
Hattingen|de|51.40|7.19|57
Hannover|de|52.37|9.73|515
Hanau am Main|de|50.13|8.91|89
Hamm|de|51.68|7.82|185
Hameln|de|52.10|9.36|59
Hamburg|de|53.55|9.99|1739
Halle (Saale)|de|51.48|11.98|234
Hagen|de|51.36|7.47|199
G\xFCtersloh|de|51.91|8.38|96
Gummersbach|de|51.03|7.56|53
Gronau|de|52.21|7.02|46
Grevenbroich|de|51.09|6.58|65
Greifswald|de|54.09|13.39|53
G\xF6ttingen|de|51.53|9.93|122
Gotha|de|50.95|10.70|47
Goslar|de|51.90|10.43|44
G\xF6rlitz|de|51.16|14.99|58
G\xF6ppingen|de|48.70|9.65|58
Gladbeck|de|51.57|6.99|77
Gifhorn|de|52.48|10.55|43
Gie\xDFen|de|50.59|8.68|74
Gera|de|50.88|12.08|105
Gelsenkirchen|de|51.51|7.10|270
Garbsen|de|52.41|9.59|63
F\xFCrth|de|49.48|10.99|112
Fulda|de|50.55|9.68|64
Friedrichshafen|de|47.66|9.48|58
Freising|de|48.40|11.75|43
Freiburg|de|48.00|7.85|216
Freiberg|de|50.91|13.34|44
Frechen|de|50.91|6.81|49
Frankfurt am Main|de|50.12|8.68|650
Frankfurt (Oder)|de|52.35|14.55|52
Frankenthal|de|49.53|8.35|47
Flensburg|de|54.78|9.44|86
Fellbach|de|48.81|9.28|44
Euskirchen|de|50.66|6.79|55
Esslingen|de|48.74|9.30|92
Essen|de|51.46|7.01|593
Eschweiler|de|50.82|6.27|56
Erlangen|de|49.59|11.01|103
Erkrath|de|51.22|6.91|48
Erkelenz|de|51.08|6.32|45
Erfurt|de|50.98|11.03|203
Erftstadt|de|50.81|6.79|51
Emden|de|53.37|7.21|52
Elmshorn|de|53.75|9.65|49
Eisenach|de|50.98|10.32|44
Eberswalde|de|52.83|13.82|42
D\xFCsseldorf|de|51.22|6.78|573
D\xFCren|de|50.80|6.49|93
D\xFClmen|de|51.83|7.28|47
Duisburg|de|51.43|6.77|504
Dresden|de|51.05|13.74|487
Dreieich|de|50.02|8.70|40
Dortmund|de|51.51|7.47|588
Dorsten|de|51.66|6.97|80
Dormagen|de|51.10|6.83|64
Dinslaken|de|51.56|6.74|71
Detmold|de|51.94|8.87|74
Dessau|de|51.84|12.25|77
Delmenhorst|de|53.05|8.63|76
Darmstadt|de|49.87|8.65|140
Cuxhaven|de|53.87|8.70|53
Cottbus|de|51.76|14.33|85
Coburg|de|50.26|10.96|42
Chemnitz|de|50.84|12.93|247
Celle|de|52.62|10.08|71
Castrop-Rauxel|de|51.56|7.31|78
B\xFCnde|de|52.20|8.59|45
Br\xFChl|de|50.83|6.90|44
Bruchsal|de|49.12|8.60|43
Bremerhaven|de|53.54|8.59|117
Bremen|de|53.08|8.81|547
Braunschweig|de|52.27|10.53|245
Brandenburg an der Havel|de|52.42|12.55|60
Bottrop|de|51.52|6.93|120
Bornheim|de|50.76|6.99|49
Borken|de|51.84|6.86|41
Bonn|de|50.73|7.10|313
Bochum|de|51.48|7.22|386
Bocholt|de|51.84|6.62|74
B\xF6blingen|de|48.68|9.01|46
Bietigheim-Bissingen|de|48.94|9.12|42
Bielefeld|de|52.03|8.53|332
Berlin|de|52.52|13.41|3426
Bergkamen|de|51.62|7.64|52
Bergisch Gladbach|de|50.99|7.13|106
Bergheim|de|50.96|6.64|64
Bayreuth|de|49.95|11.58|75
Bautzen|de|51.18|14.43|42
Bamberg|de|49.90|10.90|70
Bad Salzuflen|de|52.09|8.74|55
Bad Oeynhausen|de|52.21|8.80|50
Bad Kreuznach|de|49.84|7.87|43
Bad Homburg vor der H\xF6he|de|50.23|8.62|52
Baden-Baden|de|48.76|8.24|54
Aurich|de|53.47|7.48|40
Augsburg|de|48.37|10.90|259
Aschaffenburg|de|49.98|9.15|69
Arnsberg|de|51.38|8.08|77
Amberg|de|49.44|11.86|45
Alsdorf|de|50.88|6.16|46
Albstadt|de|48.22|9.03|47
Ahlen|de|51.76|7.89|55
Aalen|de|48.84|10.09|67
Aachen|de|50.78|6.08|265
Filderstadt|de|48.66|9.22|44
Rodgau|de|50.03|8.89|43
Halle Neustadt|de|51.48|11.92|45
Djibouti|dj|11.59|43.15|624
'Ali Sabieh|dj|11.16|42.71|55
Vejle|dk|55.71|9.54|51
Silkeborg|dk|56.17|9.55|42
Roskilde|dk|55.64|12.08|44
Randers|dk|56.46|10.04|56
Odense|dk|55.40|10.39|146
N\xE6stved|dk|55.23|11.76|41
Copenhagen|dk|55.68|12.57|1154
Kolding|dk|55.49|9.47|55
Hvidovre|dk|55.66|12.47|49
Horsens|dk|55.86|9.85|59
Herning|dk|56.14|8.98|45
Greve|dk|55.58|12.30|48
Frederiksberg|dk|55.68|12.53|95
Esbjerg|dk|55.47|8.45|72
Charlottenlund|dk|55.75|12.57|40
Ballerup|dk|55.73|12.36|40
\xC5rhus|dk|56.16|10.21|238
Aalborg|dk|57.05|9.92|122
Villa Altagracia|do|18.67|-70.17|40
Santo Domingo|do|18.47|-69.89|2202
Santiago de los Caballeros|do|19.45|-70.70|1200
Santa Cruz de Barahona|do|18.21|-71.10|77
San Pedro de Macor\xEDs|do|18.45|-69.31|218
San Juan de la Maguana|do|18.81|-71.23|73
San Francisco de Macor\xEDs|do|19.30|-70.25|125
Puerto Plata|do|19.79|-70.69|146
Salvale\xF3n de Hig\xFCey|do|18.62|-68.71|124
Salcedo|do|19.38|-70.42|45
Punta Cana|do|18.58|-68.40|100
Moca|do|19.39|-70.53|62
Mao|do|19.55|-71.08|48
La Romana|do|18.43|-68.97|208
Esperanza|do|19.58|-70.98|42
Cotu\xED|do|19.05|-70.15|42
Concepci\xF3n de La Vega|do|19.22|-70.53|102
Bonao|do|18.94|-70.41|73
Boca Chica|do|18.45|-69.60|46
San Crist\xF3bal|do|18.42|-70.10|154
Ban\xED|do|18.28|-70.33|67
Bajos de Haina|do|18.42|-70.03|67
Azua|do|18.45|-70.73|59
Santo Domingo Oeste|do|18.50|-70.00|701
Santo Domingo Este|do|18.49|-69.86|700
Boumerdas|dz|36.77|3.48|786
Touggourt|dz|33.11|6.06|49
Tolga|dz|34.72|5.38|68
Tlemcen|dz|34.88|-1.31|132
Tizi Ouzou|dz|36.71|4.05|144
Tissemsilt|dz|35.61|1.81|61
Tindouf|dz|27.67|-8.15|46
Timizart|dz|36.80|4.27|41
Timimoun|dz|29.26|0.23|49
Tiaret|dz|35.37|1.32|179
Telerghma|dz|36.12|6.35|52
T\xE9bessa|dz|35.40|8.12|634
Tebesbest|dz|33.12|6.08|41
Tazoult-Lambese|dz|35.48|6.26|42
Tamanrasset|dz|22.79|5.52|73
Sour el Ghozlane|dz|36.15|3.69|50
Souma|dz|36.52|2.91|41
Souk Ahras|dz|36.29|7.95|157
Sougueur|dz|35.19|1.50|69
Skikda|dz|36.88|6.91|163
Sig|dz|35.53|-0.19|59
Sidi Moussa|dz|36.61|3.09|58
Sidi Khaled|dz|34.39|4.99|64
Sidi Bel Abb\xE8s|dz|35.19|-0.63|192
Sidi A\xEFssa|dz|35.89|3.77|70
S\xE9tif|dz|36.19|5.41|288
Sedrata|dz|36.13|7.53|53
Sebdou|dz|34.64|-1.33|41
Sa\xEFda|dz|34.83|0.15|127
Rouissat|dz|31.92|5.35|81
Rouached|dz|36.46|6.04|40
Remchi|dz|35.06|-1.43|51
Relizane|dz|35.74|0.56|130
Reguiba|dz|33.56|6.70|62
Regha\xEFa|dz|36.74|3.34|55
R\xE2s el Oued|dz|35.94|5.03|57
Oum el Bouaghi|dz|35.88|7.11|101
Oued Rhiou|dz|35.96|0.92|60
Oued Fodda|dz|36.19|1.53|45
Ouargla|dz|31.95|5.33|129
Oran|dz|35.70|-0.64|646
M\u2019Sila|dz|35.71|4.54|100
Mostaganem|dz|35.93|0.09|130
Mila|dz|36.45|6.26|69
Metlili Chaamba|dz|32.27|3.63|50
Messaad|dz|34.15|3.50|99
Merouana|dz|35.63|5.91|48
Meftah|dz|36.62|3.22|60
M\xE9d\xE9a|dz|36.26|2.75|148
Mascara|dz|35.40|0.14|150
Manso\xFBra|dz|34.86|-1.34|52
Larba\xE2|dz|36.56|3.15|69
Lakhdaria|dz|36.56|3.59|57
Laghouat|dz|33.80|2.87|114
Ksar el Boukhari|dz|35.89|2.75|77
Ksar Chellala|dz|35.21|2.32|58
Khenchela|dz|35.44|7.14|117
Khemis Miliana|dz|36.26|2.22|76
Khemis el Khechna|dz|36.65|3.33|50
Karkira|dz|36.93|6.59|47
Jijel|dz|36.82|5.76|148
I-n-Salah|dz|27.19|2.46|49
Hennaya|dz|34.95|-1.37|42
H\xE9liopolis|dz|36.50|7.44|40
Hassi Messaoud|dz|31.68|6.07|53
Hamma Bouziane|dz|36.41|6.60|63
Guelma|dz|36.46|7.43|124
Gharda\xEFa|dz|32.49|3.67|93
Frenda|dz|35.07|1.05|63
Es Senia|dz|35.65|-0.62|68
El Oued|dz|33.36|6.86|135
El Khroub|dz|36.26|6.69|84
El Hadjar|dz|36.80|7.74|47
El Eulma|dz|36.15|5.69|128
El Bayadh|dz|33.68|1.02|65
El Attaf|dz|36.22|1.67|44
Chlef|dz|36.17|1.33|179
El Affroun|dz|36.47|2.63|43
El Achir|dz|36.06|4.63|158
Ech Chettia|dz|36.20|1.26|168
Drean|dz|36.68|7.75|55
Draa el Mizan|dz|36.54|3.83|41
Djelfa|dz|34.67|3.26|154
Djamaa|dz|33.53|5.99|53
Dar Chioukh|dz|34.90|3.49|54
Constantine|dz|36.37|6.61|450
Cheria|dz|35.27|7.75|72
Chelghoum el A\xEFd|dz|36.16|6.17|72
Bou\xEFra|dz|36.37|3.90|53
Bougara|dz|36.54|3.08|63
Boufarik|dz|36.57|2.91|60
Boudouaou|dz|36.73|3.41|45
Bo\xFB Arfa|dz|36.46|2.81|44
Bordj el Kiffan|dz|36.75|3.19|123
Bordj Bou Arreridj|dz|36.07|4.76|168
Boghni|dz|36.54|3.95|55
Blida|dz|36.47|2.83|182
Biskra|dz|34.85|5.73|308
Birkhadem|dz|36.71|3.05|72
Birine|dz|35.63|3.23|51
Bir el Djir|dz|35.72|-0.55|68
Bir el Ater|dz|34.74|8.06|69
Besbes|dz|36.70|7.85|66
Berrouaghia|dz|36.14|2.91|81
Berriane|dz|32.83|3.77|45
Beni Saf|dz|35.30|-1.38|46
Beni Mered|dz|36.52|2.86|93
Beja\xEFa|dz|36.76|5.08|164
B\xE9char|dz|31.62|-2.22|143
Batna|dz|35.56|6.17|281
Barika|dz|35.39|5.37|99
Baraki|dz|36.67|3.10|105
Bab Ezzouar|dz|36.73|3.18|276
Azzaba|dz|36.74|7.11|75
Azazga|dz|36.74|4.37|41
Annaba|dz|36.90|7.77|207
Algiers|dz|36.73|3.09|1978
Akbou|dz|36.46|4.53|67
A\xEFn Touta|dz|35.38|5.90|72
A\xEFn Temouchent|dz|35.30|-1.14|57
A\xEFn Sefra|dz|32.75|-0.58|63
A\xEFn Oussera|dz|35.45|2.91|119
A\xEFn Fakroun|dz|35.97|6.87|68
\u2019A\xEFn el Turk|dz|35.74|-0.77|45
\u2018A\xEFn el Hadjel|dz|35.67|3.88|43
A\xEFn Defla|dz|36.26|1.97|52
A\xEFn Be\xEFda|dz|35.80|7.39|106
Aflou|dz|34.11|2.10|85
Adrar|dz|27.87|-0.29|44
Ventanas|ec|-1.44|-79.46|47
Velasco Ibarra|ec|-1.04|-79.64|49
Tulc\xE1n|ec|0.81|-77.72|86
Santo Domingo de los Colorados|ec|-0.25|-79.18|200
Santa Rosa|ec|-3.45|-79.96|42
Santa Elena|ec|-2.23|-80.86|42
Salinas|ec|-2.21|-80.95|44
Rosa Zarate|ec|0.33|-79.47|42
Riobamba|ec|-1.67|-78.65|124
Quito|ec|-0.23|-78.52|1400
Quevedo|ec|-1.03|-79.46|119
Puerto Francisco de Orellana|ec|-0.47|-76.99|48
Portoviejo|ec|-1.05|-80.45|170
Pasaje|ec|-3.33|-79.81|45
Milagro|ec|-2.13|-79.59|134
Manta|ec|-0.96|-80.71|183
Machala|ec|-3.26|-79.96|198
Loja|ec|-3.99|-79.20|118
Latacunga|ec|-0.94|-78.62|52
La Libertad|ec|-2.23|-80.91|76
Ibarra|ec|0.35|-78.12|133
Guayaquil|ec|-2.20|-79.89|1952
Esmeraldas|ec|0.96|-79.65|165
Eloy Alfaro|ec|-2.18|-79.86|168
Cuenca|ec|-2.90|-79.00|277
Chone|ec|-0.70|-80.09|45
Balzar|ec|-1.37|-79.90|40
Babahoyo|ec|-1.80|-79.53|76
Ambato|ec|-1.25|-78.62|154
Tutamandahostel|ec|-0.20|-78.50|140
Tartu|ee|58.38|26.73|101
Tallinn|ee|59.44|24.75|394
P\xE4rnu|ee|58.39|24.50|44
Narva|ee|59.38|28.19|67
Kohtla-J\xE4rve|ee|59.40|27.27|46
Zefta|eg|30.71|31.24|93
Toukh|eg|30.35|31.20|68
Tanda|eg|30.79|31.00|405
\u0162\u0101miyah|eg|29.48|30.96|47
\u0162alkh\u0101|eg|31.05|31.38|158
Tal\u0101|eg|30.68|30.94|51
\u0162ah\u0163\u0101|eg|26.77|31.50|91
Sohag|eg|26.56|31.69|209
S\u012Bd\u012B S\u0101lim|eg|31.27|30.79|48
Shirb\u012Bn|eg|31.20|31.52|55
Shib\u012Bn al Qan\u0101\u1E6Dir|eg|30.31|31.32|57
Shib\u012Bn al Kawm|eg|30.55|31.01|186
Samann\u016Bd|eg|30.96|31.24|55
Sam\u0101l\u016B\u0163|eg|28.31|30.71|90
Rosetta|eg|31.40|30.42|64
Quwaysin\u0101|eg|30.56|31.16|43
Kousa|eg|25.92|32.76|60
Qin\u0101|eg|26.16|32.73|235
Qaly\u016Bb|eg|30.18|31.21|100
Naja' \u1E24amm\u0101d\u012B|eg|26.05|32.24|41
Minyat an Na\u015Fr|eg|31.13|31.64|57
Mun\u016Bf|eg|30.47|30.93|84
Ma\u0163\u0101y|eg|28.42|30.78|45
Masht\u016Bl as S\u016Bq|eg|30.36|31.38|46
Mersa Matruh|eg|31.35|27.24|62
Manfal\u016B\u0163|eg|27.31|30.97|79
Mallaw\u012B|eg|27.73|30.84|143
Mad\u012Bnat Sittah Ukt\u016Bbar|eg|29.82|31.05|42
Kawm Umb\u016B|eg|24.48|32.95|60
Kafr az Zayy\u0101t|eg|30.82|30.82|74
Kafr ash Shaykh|eg|31.11|30.94|144
Kafr ad Daww\u0101r|eg|31.13|30.13|267
Juhaynah|eg|26.67|31.50|48
Jirj\u0101|eg|26.34|31.89|128
I\u0163s\u0101|eg|29.24|30.79|45
Isn\u0101|eg|25.29|32.55|69
Idk\u016B|eg|31.31|30.30|211
Idf\u016B|eg|24.98|32.88|133
Ibshaw\u0101y|eg|29.36|30.68|51
\u1E28alw\u0101n|eg|29.84|31.30|230
Hihy\u0101|eg|30.67|31.59|43
\u1E28awsh \u2018\u012As\xE1|eg|30.91|30.29|85
Fuwwah|eg|31.20|30.55|63
Farsh\u016B\u0163|eg|26.05|32.16|54
F\u0101rask\u016Br|eg|31.33|31.72|58
F\u0101q\u016Bs|eg|30.73|31.80|63
Damietta|eg|31.42|31.81|77
Diyarb Najm|eg|30.75|31.44|52
Dis\u016Bq|eg|31.13|30.65|102
Dishn\u0101|eg|26.12|32.48|54
Dikirnis|eg|31.09|31.59|138
Dayr\u016B\u0163|eg|27.56|30.81|68
Dayr Maw\u0101s|eg|27.64|30.85|41
Damanh\u016Br|eg|31.03|30.47|228
B\u016Bsh|eg|29.15|31.13|87
Port Said|eg|31.27|32.30|538
Bilq\u0101s|eg|31.21|31.36|104
Bilbays|eg|30.42|31.56|129
Basy\u016Bn|eg|30.94|30.81|56
Ban\u012B Suwayf|eg|29.07|31.10|190
Ban\u012B Maz\u0101r|eg|28.50|30.80|58
Banh\u0101|eg|30.46|31.18|167
Zagazig|eg|30.59|31.50|285
Aws\u012Bm|eg|30.12|31.14|64
At Tall al Kab\u012Br|eg|30.54|31.79|52
Asy\u016B\u0163|eg|27.18|31.18|421
Aswan|eg|24.09|32.90|241
Suez|eg|29.97|32.53|488
Ash Shuhad\u0101\u2019|eg|30.60|30.90|48
Ashm\u016Bn|eg|30.30|30.98|83
Luxor|eg|25.70|32.64|422
Al Q\u016B\u015F\u012Byah|eg|27.44|30.82|68
Al Qurayn|eg|30.62|31.74|62
Al Qan\u0101y\u0101t|eg|30.62|31.46|43
Al Qan\u0101\u0163ir al Khayr\u012Byah|eg|30.19|31.14|56
Cairo|eg|30.06|31.25|7735
Al Miny\u0101|eg|28.09|30.76|227
Al Ma\u0163ar\u012Byah|eg|31.18|32.03|99
Al Manzalah|eg|31.16|31.94|67
Al Man\u015F\u016Brah|eg|31.04|31.38|420
Al Mansh\u0101h|eg|26.48|31.80|61
Al Ma\u1E29allah al Kubr\xE1|eg|30.97|31.17|431
Al Kh\u0101rijah|eg|25.45|30.55|68
Al Kh\u0101nkah|eg|30.21|31.37|62
Giza|eg|30.01|31.21|2443
Al Jamm\u0101l\u012Byah|eg|31.18|31.86|68
Ismailia|eg|30.60|32.27|285
Alexandria|eg|31.20|29.92|3812
Al \u1E28aw\u0101mid\u012Byah|eg|29.90|31.25|107
Al \u1E28\u0101m\u016Bl|eg|31.31|31.15|46
Hurghada|eg|27.26|33.81|96
Al Fayy\u016Bm|eg|29.31|30.84|306
Al Fashn|eg|28.82|30.90|64
Al Balyan\u0101|eg|26.24|32.00|49
Al Bad\u0101r\u012B|eg|26.99|31.42|44
Arish|eg|31.13|33.80|129
Akhm\u012Bm|eg|26.56|31.75|99
Ad Dilinj\u0101t|eg|30.83|30.54|40
Ab\u016B T\u012Bj|eg|27.05|31.32|71
Ab\u016B Qurq\u0101\u015F|eg|27.93|30.84|61
Ab\u016B Kab\u012Br|eg|30.73|31.67|101
Ab\u016B al Ma\u0163\u0101m\u012Br|eg|30.91|30.17|41
Abn\u016Bb|eg|27.27|31.15|69
Az Zarq\u0101|eg|31.21|31.64|40
Ain Sukhna|eg|29.60|32.32|46
New Cairo|eg|30.03|31.47|200
Laayoune|eh|27.14|-13.19|196
Dakhla|eh|23.68|-15.96|75
Keren|er|15.78|38.45|75
Asmara|er|15.34|38.93|564
Vila-real|es|39.94|-0.10|51
V\xE9lez-M\xE1laga|es|36.78|-4.10|74
Valencia|es|39.47|-0.38|814
Utrera|es|37.19|-5.78|51
Torrevieja|es|37.98|-0.68|102
Torrent|es|39.44|-0.47|79
Torremolinos|es|36.62|-4.50|65
Toledo|es|39.86|-4.02|82
Telde|es|27.99|-15.42|100
Talavera de la Reina|es|39.96|-4.83|89
Sevilla|es|37.38|-5.97|703
San Vicent del Raspeig|es|38.40|-0.53|53
Santa Luc\xEDa|es|27.91|-15.54|64
Santa Cruz de Tenerife|es|28.47|-16.25|222
Sanl\xFAcar de Barrameda|es|36.78|-6.35|66
San Fernando|es|36.48|-6.20|96
La Laguna|es|28.49|-16.32|151
San Bartolom\xE9 de Tirajana|es|27.92|-15.57|52
Sagunto|es|39.68|-0.27|66
Roquetas de Mar|es|36.76|-2.61|83
Puerto Real|es|36.53|-6.19|40
Puertollano|es|38.69|-4.11|52
Paterna|es|39.50|-0.44|64
Palma|es|39.57|2.65|401
Orihuela|es|38.08|-0.94|86
Murcia|es|37.99|-1.13|437
Motril|es|36.75|-3.52|60
Molina de Segura|es|38.05|-1.21|64
Mislata|es|39.48|-0.42|44
Mijas|es|36.60|-4.64|74
M\xE9rida|es|38.92|-6.34|56
Melilla|es|35.29|-2.94|73
Marbella|es|36.52|-4.89|135
Manacor|es|39.57|3.21|41
M\xE1laga|es|36.72|-4.42|568
Mairena del Aljarafe|es|37.34|-6.06|41
Lucena|es|37.41|-4.49|42
Lorca|es|37.67|-1.70|92
Linares|es|38.10|-3.64|61
Las Palmas de Gran Canaria|es|28.10|-15.41|382
La Orotava|es|28.39|-16.52|41
La L\xEDnea de la Concepci\xF3n|es|36.17|-5.35|65
Jerez de la Frontera|es|36.69|-6.14|208
Ja\xE9n|es|37.77|-3.79|117
Ibiza|es|38.91|1.43|49
Huelva|es|37.27|-6.94|149
Granada|es|37.19|-3.61|234
Gandia|es|38.97|-0.18|80
Fuengirola|es|36.54|-4.62|71
Estepona|es|36.43|-5.15|66
El Puerto de Santa Mar\xEDa|es|36.59|-6.23|88
El Ejido|es|36.78|-2.81|84
Elda|es|38.48|-0.79|55
Elche|es|38.26|-0.70|230
\xC9cija|es|37.54|-5.08|40
Dos Hermanas|es|37.28|-5.92|123
Denia|es|38.84|0.11|44
C\xF3rdoba|es|37.89|-4.77|328
Ciudad Real|es|38.99|-3.93|74
Chiclana de la Frontera|es|36.42|-6.14|77
Castell\xF3 de la Plana|es|39.99|-0.05|180
Cartagena|es|37.61|-0.99|212
Campi\xF1a|es|38.22|-2.98|68
Calvi\xE0|es|39.57|2.51|52
Cadiz|es|36.53|-6.29|127
C\xE1ceres|es|39.48|-6.37|93
Benidorm|es|38.54|-0.13|71
Benalm\xE1dena|es|36.60|-4.57|59
Badajoz|es|38.88|-6.97|148
Arrecife|es|28.96|-13.55|59
Arona|es|28.10|-16.68|79
Antequera|es|37.02|-4.56|45
Almer\xEDa|es|36.84|-2.46|189
Alicante|es|38.35|-0.48|335
Algeciras|es|36.13|-5.45|116
Alcoy|es|38.71|-0.47|62
Alzira|es|39.15|-0.43|45
Alcantarilla|es|37.97|-1.22|41
Alcal\xE1 de Guadaira|es|37.34|-5.84|70
Albacete|es|38.99|-1.86|170
Adeje|es|28.12|-16.73|43
Grao de Murviedro|es|39.64|-0.24|62
Zaragoza|es|41.66|-0.88|674
Zamora|es|41.51|-5.74|66
Gasteiz / Vitoria|es|42.85|-2.67|236
Vilanova i la Geltr\xFA|es|41.22|1.73|66
Viladecans|es|41.31|2.01|63
Vigo|es|42.23|-8.72|297
Valladolid|es|41.66|-4.72|318
Valdemoro|es|40.19|-3.68|63
Rivas-Vaciamadrid|es|40.33|-3.51|68
Torrelavega|es|43.35|-4.05|55
Torrej\xF3n de Ardoz|es|40.46|-3.47|118
Terrassa|es|41.57|2.02|211
Tarragona|es|41.12|1.25|140
Segovia|es|40.95|-4.12|57
Cerdanyola del Vall\xE8s|es|41.49|2.14|59
Barakaldo|es|43.30|-2.99|98
Santurtzi|es|43.33|-3.03|47
Santiago de Compostela|es|42.88|-8.55|95
Santander|es|43.46|-3.80|183
Santa Coloma de Gramenet|es|41.45|2.21|120
San Sebasti\xE1n de los Reyes|es|40.56|-3.63|76
Donostia / San Sebasti\xE1n|es|43.31|-1.97|185
San Fernando de Henares|es|40.42|-3.53|41
Sant Feliu de Llobregat|es|41.38|2.05|43
Sant Cugat del Vall\xE8s|es|41.47|2.09|79
Sant Boi de Llobregat|es|41.34|2.04|82
Sama|es|43.30|-5.68|46
Salamanca|es|40.97|-5.66|156
Sabadell|es|41.54|2.11|206
Rub\xED|es|41.49|2.03|73
Reus|es|41.16|1.11|107
Pozuelo de Alarc\xF3n|es|40.43|-3.81|82
Portugalete|es|43.32|-3.02|48
Pontevedra|es|42.43|-8.64|82
Ponferrada|es|42.55|-6.60|69
Plasencia|es|40.03|-6.09|41
Pinto|es|40.24|-3.70|44
Parla|es|40.24|-3.77|116
Pamplona|es|42.82|-1.64|198
Palencia|es|42.01|-4.52|83
Oviedo|es|43.36|-5.84|224
Ourense|es|42.34|-7.86|108
M\xF3stoles|es|40.32|-3.86|206
Mollet del Vall\xE8s|es|41.54|2.21|52
Mieres|es|43.25|-5.77|44
Matar\xF3|es|41.54|2.44|122
Manresa|es|41.73|1.82|77
Majadahonda|es|40.47|-3.87|68
Madrid|es|40.42|-3.70|3256
Lugo|es|43.01|-7.56|97
Logro\xF1o|es|42.47|-2.45|152
Lleida|es|41.62|0.62|136
Le\xF3n|es|42.60|-5.57|134
Legan\xE9s|es|40.33|-3.76|186
Las Rozas de Madrid|es|40.49|-3.87|86
A Coru\xF1a|es|43.37|-8.40|246
Irun|es|43.34|-1.79|61
Huesca|es|42.14|-0.41|52
L'Hospitalet de Llobregat|es|41.36|2.10|257
Getxo|es|43.36|-3.01|81
Guadalajara|es|40.63|-3.16|83
Granollers|es|41.61|2.29|61
Gij\xF3n|es|43.54|-5.66|278
Getafe|es|40.31|-3.73|167
Girona|es|41.98|2.82|96
Gav\xE0|es|41.31|2.00|46
Fuenlabrada|es|40.28|-3.79|198
Figueres|es|42.27|2.96|43
Esplugues de Llobregat|es|41.38|2.09|47
El Prat de Llobregat|es|41.33|2.09|63
Ferrol|es|43.48|-8.23|74
Cuenca|es|40.07|-2.13|56
Coslada|es|40.42|-3.56|90
Cornell\xE0 de Llobregat|es|41.35|2.08|87
Colmenar Viejo|es|40.66|-3.77|44
Collado-Villalba|es|40.64|-4.00|55
Ciudad Lineal|es|40.45|-3.65|228
Chamart\xEDn|es|40.46|-3.68|140
Castelldefels|es|41.28|1.97|62
Burgos|es|42.34|-3.70|179
Boadilla del Monte|es|40.41|-3.88|43
Blanes|es|41.67|2.79|40
Bilbao|es|43.26|-2.93|355
Barcelona|es|41.39|2.16|1622
Badalona|es|41.45|2.25|220
Avil\xE9s|es|43.55|-5.92|84
\xC1vila|es|40.66|-4.70|57
Arganda|es|40.30|-3.44|51
Aranjuez|es|40.03|-3.60|54
Alcorc\xF3n|es|40.35|-3.82|168
Alcobendas|es|40.55|-3.64|108
Alcal\xE1 de Henares|es|40.48|-3.36|205
Ceuta|es|35.89|-5.32|79
Santutxu|es|43.25|-2.92|60
Basauri|es|43.24|-2.89|43
Llefi\xE0|es|41.44|2.22|44
Tres Cantos|es|40.60|-3.71|42
Ziway|et|7.93|38.72|49
Shashemen\u0113|et|7.20|38.60|86
Nazr\u0113t|et|8.55|39.27|214
Mek'ele|et|13.50|39.48|216
Kombolcha|et|11.08|39.74|94
Jimma|et|7.67|36.83|128
Jijiga|et|9.35|42.80|57
Inda Silas\u0113|et|14.10|38.28|50
Hosa\u2019ina|et|7.55|37.85|76
Harar|et|9.31|42.12|90
H\u0101gere Hiywet|et|8.98|37.85|44
Gondar|et|12.60|37.47|154
Gamb\u0113la|et|8.25|34.58|42
Dire Dawa|et|9.59|41.87|252
D\u012Bla|et|6.42|38.32|47
Des\u0113|et|11.13|39.63|136
Bishoftu|et|8.75|38.98|104
Debre Mark\u2019os|et|10.35|37.73|60
Debre Birhan|et|9.68|39.53|58
Bahir Dar|et|11.59|37.39|169
Hawassa|et|7.06|38.48|133
Arba Minch|et|6.03|37.55|70
Axum|et|14.12|38.72|41
Addis Ababa|et|9.02|38.75|2758
\u0100d\u012Bgrat|et|14.28|39.46|65
Sodo|et|6.86|37.76|86
Vantaa|fi|60.29|25.04|190
Vaasa|fi|63.10|21.62|57
Turku|fi|60.45|22.27|176
Tampere|fi|61.50|23.79|203
Pori|fi|61.48|21.78|77
Oulu|fi|65.01|25.47|129
Mikkeli|fi|61.69|27.27|47
Lappeenranta|fi|61.06|28.19|59
Lahti|fi|60.98|25.66|99
Kuopio|fi|62.89|27.68|89
Kotka|fi|60.47|26.95|55
Jyv\xE4skyl\xE4|fi|62.24|25.72|85
Joensuu|fi|62.60|29.76|53
Hyvinge|fi|60.63|24.87|44
Helsinki|fi|60.17|24.94|558
H\xE4meenlinna|fi|61.00|24.46|47
Espoo|fi|60.21|24.65|257
Porvoo|fi|60.39|25.67|47
Suva|fj|-18.14|178.44|77
Nadi|fj|-17.80|177.42|42
Lautoka|fj|-17.62|177.45|53
Wattrelos|fr|50.70|3.22|43
Vitry-sur-Seine|fr|48.79|2.40|81
Vincennes|fr|48.85|2.44|46
Villeurbanne|fr|45.77|4.88|131
Villejuif|fr|48.79|2.36|48
Versailles|fr|48.80|2.13|85
V\xE9nissieux|fr|45.70|4.89|58
Vannes|fr|47.66|-2.76|54
Valenciennes|fr|50.36|3.53|45
Valence|fr|44.93|4.91|64
Troyes|fr|48.30|4.09|61
Tours|fr|47.39|0.70|142
Tourcoing|fr|50.72|3.16|92
Toulouse|fr|43.60|1.44|433
Toulon|fr|43.12|5.93|169
Thionville|fr|49.36|6.16|44
Tarbes|fr|43.23|0.08|52
Talence|fr|44.81|-0.59|43
Suresnes|fr|48.87|2.23|45
Strasbourg|fr|48.58|7.75|275
Sevran|fr|48.94|2.53|47
S\xE8te|fr|43.40|3.69|41
Sartrouville|fr|48.95|2.19|54
Sarcelles|fr|49.00|2.38|58
Salon-de-Provence|fr|43.64|5.09|41
Saint-Quentin|fr|49.85|3.29|55
Saint-Priest|fr|45.70|4.94|42
Saint-Nazaire|fr|47.28|-2.21|67
Saint-Maur-des-Foss\xE9s|fr|48.79|2.49|75
Saint-Malo|fr|48.65|-2.01|51
Saint-Herblain|fr|47.22|-1.65|47
Saint-Germain-en-Laye|fr|48.90|2.09|41
Saint-\xC9tienne|fr|45.43|4.39|176
Saint-Denis|fr|48.94|2.35|96
Saint-Brieuc|fr|48.52|-2.77|53
Rueil-Malmaison|fr|48.88|2.19|77
Rouen|fr|49.44|1.10|113
Roubaix|fr|50.69|3.17|96
Rosny-sous-Bois|fr|48.87|2.50|42
Rennes|fr|48.11|-1.67|209
Reims|fr|49.27|4.03|197
Quimper|fr|48.00|-4.10|64
Puteaux|fr|48.88|2.24|41
Poitiers|fr|46.58|0.34|86
Pessac|fr|44.81|-0.63|58
Perpignan|fr|42.70|2.90|111
Pau|fr|43.31|-0.36|83
Paris|fr|48.85|2.35|2139
Pantin|fr|48.89|2.41|53
Orl\xE9ans|fr|47.90|1.90|124
Noisy-le-Grand|fr|48.85|2.56|62
Niort|fr|46.32|-0.46|55
N\xEEmes|fr|43.83|4.36|148
Nice|fr|43.70|7.27|339
Nevers|fr|46.99|3.16|44
Neuilly-sur-Seine|fr|48.88|2.27|61
Narbonne|fr|43.18|3.00|51
Nantes|fr|47.22|-1.55|277
Nanterre|fr|48.89|2.21|87
Nancy|fr|48.68|6.18|105
Mulhouse|fr|47.75|7.33|111
Montreuil|fr|48.86|2.44|91
Montpellier|fr|43.61|3.88|248
Montlu\xE7on|fr|46.34|2.60|45
Montauban|fr|44.02|1.36|52
Meudon|fr|48.81|2.23|45
Metz|fr|49.12|6.17|124
M\xE9rignac|fr|44.84|-0.65|70
Meaux|fr|48.96|2.88|54
Martigues|fr|43.41|5.06|46
Marseille|fr|43.30|5.38|795
Mantes-la-Jolie|fr|48.99|1.72|44
Maisons-Alfort|fr|48.81|2.44|54
Lyon|fr|45.75|4.85|472
Lorient|fr|47.75|-3.37|58
Limoges|fr|45.83|1.25|141
Lille|fr|50.63|3.06|228
Levallois-Perret|fr|48.89|2.29|62
Le Mans|fr|48.00|0.20|145
Le Havre|fr|49.49|0.11|186
Le Cannet|fr|43.58|7.02|43
Le Blanc-Mesnil|fr|48.94|2.46|48
Laval|fr|48.07|-0.76|50
La Seyne-sur-Mer|fr|43.10|5.88|62
La Roche-sur-Yon|fr|46.67|-1.43|59
La Rochelle|fr|46.16|-1.15|77
Ivry-sur-Seine|fr|48.82|2.38|58
Istres|fr|43.51|4.99|44
Issy-les-Moulineaux|fr|48.82|2.28|61
Hy\xE8res|fr|43.12|6.13|50
Grenoble|fr|45.18|5.71|159
Grasse|fr|43.66|6.93|48
Gennevilliers|fr|48.93|2.30|42
Gap|fr|44.56|6.08|43
Fr\xE9jus|fr|43.43|6.74|53
Fontenay-sous-Bois|fr|48.85|2.48|52
\xC9vry|fr|48.63|2.44|52
\xC9vreux|fr|49.02|1.15|58
\xC9pinay-sur-Seine|fr|48.95|2.32|46
Dunkerque|fr|51.03|2.38|71
Drancy|fr|48.93|2.45|62
Douai|fr|50.37|3.08|47
Dijon|fr|47.32|5.02|150
Cr\xE9teil|fr|48.79|2.47|85
Courbevoie|fr|48.90|2.26|85
Corbeil-Essonnes|fr|48.61|2.49|41
Compi\xE8gne|fr|49.42|2.83|44
Colombes|fr|48.92|2.25|82
Colmar|fr|48.08|7.36|65
Clichy|fr|48.90|2.31|57
Clermont-Ferrand|fr|45.78|3.09|139
Clamart|fr|48.80|2.27|51
Cholet|fr|47.06|-0.88|53
Chelles|fr|48.88|2.59|47
Ch\xE2teauroux|fr|46.81|1.69|53
Chartres|fr|48.45|1.49|44
Charleville-M\xE9zi\xE8res|fr|49.77|4.72|52
Champigny-sur-Marne|fr|48.82|2.49|77
Chamb\xE9ry|fr|45.57|5.92|62
Chalon-sur-Sa\xF4ne|fr|46.78|4.85|47
Ch\xE2lons-en-Champagne|fr|48.95|4.37|51
Cergy|fr|49.04|2.08|58
Castres|fr|43.61|2.24|47
Carcassonne|fr|43.21|2.35|50
Cannes|fr|43.55|7.01|70
Caluire-et-Cuire|fr|45.79|4.85|43
Calais|fr|50.95|1.86|74
Cagnes-sur-Mer|fr|43.66|7.15|47
Caen|fr|49.19|-0.36|111
Brive-la-Gaillarde|fr|45.16|1.53|53
Brest|fr|48.39|-4.49|145
Bourges|fr|47.08|2.40|68
Bourg-en-Bresse|fr|46.21|5.23|45
Boulogne-sur-Mer|fr|50.73|1.61|47
Boulogne-Billancourt|fr|48.84|2.24|109
Bordeaux|fr|44.84|-0.58|232
Bondy|fr|48.90|2.49|48
Bobigny|fr|48.91|2.45|45
Blois|fr|47.59|1.33|54
B\xE9ziers|fr|43.34|3.21|74
Besan\xE7on|fr|47.25|6.02|128
Belfort|fr|47.64|6.85|55
Beauvais|fr|49.43|2.08|53
Bayonne|fr|43.49|-1.47|44
Bastia|fr|42.70|9.45|41
Avignon|fr|43.95|4.81|90
Auxerre|fr|47.80|3.57|42
Aulnay-sous-Bois|fr|48.94|2.49|81
Aubervilliers|fr|48.92|2.38|71
Aubagne|fr|43.29|5.57|45
Asni\xE8res-sur-Seine|fr|48.92|2.28|87
Arras|fr|50.29|2.78|47
Arles|fr|43.68|4.63|53
Argenteuil|fr|48.95|2.25|101
Antony|fr|48.75|2.30|60
Antibes|fr|43.59|7.11|76
Annecy|fr|45.91|6.13|49
Angoul\xEAme|fr|45.65|0.15|49
Anglet|fr|43.49|-1.52|41
Angers|fr|47.47|-0.55|168
Amiens|fr|49.90|2.30|143
Al\xE8s|fr|44.12|4.08|42
Albi|fr|43.93|2.15|52
Ajaccio|fr|41.92|8.74|54
Aix-en-Provence|fr|43.53|5.45|147
Villeneuve-d'Ascq|fr|50.62|3.17|62
Marseille 01|fr|43.30|5.38|41
Marseille 03|fr|43.30|5.38|45
Marseille 04|fr|43.30|5.40|47
Marseille 05|fr|43.30|5.40|45
Marseille 06|fr|43.29|5.38|43
Marseille 08|fr|43.27|5.38|79
Marseille 10|fr|43.28|5.42|51
Marseille 09|fr|43.25|5.41|77
Marseille 11|fr|43.29|5.44|57
Marseille 12|fr|43.30|5.44|59
Marseille 13|fr|43.32|5.41|89
Marseille 14|fr|43.34|5.38|62
Marseille 15|fr|43.37|5.35|78
Saint-Quentin-en-Yvelines|fr|48.77|2.02|147
Cergy-Pontoise|fr|49.04|2.08|183
Port-Gentil|ga|-0.72|8.78|109
Libreville|ga|0.39|9.45|578
Franceville|ga|-1.63|13.58|43
York|gb|53.96|-1.08|154
Yeovil|gb|50.94|-2.63|46
Wrexham|gb|53.05|-2.99|66
Worthing|gb|50.82|-0.38|99
Worksop|gb|53.30|-1.12|43
Worcester|gb|52.19|-2.22|102
Wolverhampton|gb|52.59|-2.12|253
Wokingham|gb|51.41|-0.84|41
Woking|gb|51.32|-0.56|104
Winchester|gb|51.07|-1.32|46
Wigan|gb|53.54|-2.64|175
Widnes|gb|53.36|-2.73|61
Weymouth|gb|50.61|-2.46|58
Weston-super-Mare|gb|51.35|-2.98|83
City of Westminster|gb|51.50|-0.14|248
West Bromwich|gb|52.52|-1.99|136
West Bridgford|gb|52.93|-1.13|48
Wembley|gb|51.55|-0.30|90
Welwyn Garden City|gb|51.80|-0.21|60
Wellingborough|gb|52.30|-0.69|51
Welling|gb|51.46|0.11|43
Watford|gb|51.66|-0.40|126
Waterlooville|gb|50.88|-1.03|64
Washington|gb|54.90|-1.52|54
Warrington|gb|53.39|-2.58|165
Walsall|gb|52.59|-1.98|172
Wallsend|gb|54.99|-1.53|43
Wallasey|gb|53.42|-3.06|59
Wakefield|gb|53.68|-1.50|79
Urmston|gb|53.45|-2.35|41
Trowbridge|gb|51.32|-2.21|41
Torquay|gb|50.46|-3.53|65
Tipton|gb|52.53|-2.07|47
Taunton|gb|51.01|-3.10|65
Tamworth|gb|52.63|-1.70|82
Swindon|gb|51.56|-1.78|186
Swansea|gb|51.62|-3.94|300
Swadlincote|gb|52.77|-1.56|41
Sutton in Ashfield|gb|53.13|-1.26|44
Sutton Coldfield|gb|52.57|-1.82|107
Sutton|gb|51.35|-0.20|188
Sunderland|gb|54.90|-1.38|335
Stroud|gb|51.75|-2.20|60
Stretford|gb|53.45|-2.32|42
Stourbridge|gb|52.46|-2.14|56
Stoke-on-Trent|gb|53.00|-2.19|373
Stockton-on-Tees|gb|54.57|-1.32|80
Stockport|gb|53.41|-2.16|139
Stevenage|gb|51.90|-0.20|90
Staines|gb|51.43|-0.51|51
Stafford|gb|52.81|-2.12|69
South Shields|gb|55.00|-1.43|84
Southport|gb|53.65|-3.01|92
Southend-on-Sea|gb|51.54|0.71|295
South Benfleet|gb|51.55|0.56|49
Southampton|gb|50.90|-1.40|246
Southall|gb|51.51|-0.37|70
Solihull|gb|52.41|-1.78|96
Slough|gb|51.51|-0.60|164
Sittingbourne|gb|51.34|0.73|49
Shrewsbury|gb|52.71|-2.75|72
Sheffield|gb|53.38|-1.47|685
Scunthorpe|gb|53.58|-0.65|80
Scarborough|gb|54.28|-0.40|62
Salisbury|gb|51.07|-1.80|45
Salford|gb|53.49|-2.29|73
Sale|gb|53.43|-2.32|56
Saint Peters|gb|51.37|1.42|125
St Helens|gb|53.45|-2.73|103
St Albans|gb|51.75|-0.33|85
Runcorn|gb|53.34|-2.73|63
Rugby|gb|52.37|-1.26|73
Royal Tunbridge Wells|gb|51.13|0.26|69
Rotherham|gb|53.43|-1.36|118
Romford|gb|51.58|0.19|95
Rochdale|gb|53.62|-2.16|98
Rhondda|gb|51.66|-3.45|59
Reigate|gb|51.24|-0.21|52
Redruth|gb|50.23|-5.22|43
Redhill|gb|51.24|-0.17|52
Redditch|gb|52.31|-1.95|84
Reading|gb|51.46|-0.97|318
Purley|gb|51.34|-0.11|72
Preston|gb|53.76|-2.70|313
Prescot|gb|53.43|-2.80|41
Portsmouth|gb|50.80|-1.09|194
Poole|gb|50.71|-1.98|150
Pontefract|gb|53.69|-1.31|45
Plymouth|gb|50.37|-4.14|260
Peterborough|gb|52.57|-0.25|163
Perth|gb|56.40|-3.43|47
Paisley|gb|55.83|-4.43|76
Paignton|gb|50.44|-3.57|50
Oxford|gb|51.75|-1.26|171
Oldham|gb|53.54|-2.12|105
Nuneaton|gb|52.52|-1.47|93
Nottingham|gb|52.95|-1.15|730
Norwich|gb|52.63|1.30|213
Northwich|gb|53.26|-2.52|47
Northampton|gb|52.25|-0.88|216
Newtownabbey|gb|54.66|-5.91|64
Newport|gb|51.59|-3.00|307
Newcastle upon Tyne|gb|54.97|-1.61|192
Newcastle under Lyme|gb|53.00|-2.23|76
Newburn|gb|54.99|-1.74|41
Newark on Trent|gb|53.07|-0.82|43
Neath|gb|51.66|-3.80|46
Morley|gb|53.74|-1.60|57
Morecambe|gb|54.07|-2.86|52
Morden|gb|51.40|-0.20|48
Mitcham|gb|51.40|-0.17|48
Milton Keynes|gb|52.04|-0.76|230
Middleton|gb|53.55|-2.20|46
Middlesbrough|gb|54.58|-1.23|143
Merthyr Tydfil|gb|51.75|-3.38|44
Margate|gb|51.38|1.39|60
Mansfield|gb|53.13|-1.20|172
Manchester|gb|53.48|-2.24|396
Maidstone|gb|51.27|0.52|108
Maidenhead|gb|51.52|-0.72|65
Macclesfield|gb|53.26|-2.13|64
Luton|gb|51.88|-0.42|258
Lowestoft|gb|52.48|1.75|71
Loughborough|gb|52.77|-1.20|60
Long Eaton|gb|52.90|-1.27|48
Derry|gb|55.00|-7.31|84
London|gb|51.51|-0.13|7557
Llanelli|gb|51.68|-4.16|50
Livingston|gb|55.90|-3.52|57
Liverpool|gb|53.41|-2.98|864
Littlehampton|gb|50.81|-0.54|59
Lisburn|gb|54.52|-6.04|78
Lincoln|gb|53.23|-0.54|115
Leigh|gb|53.50|-2.52|44
Leicester|gb|52.64|-1.13|509
Leeds|gb|53.80|-1.55|455
Leatherhead|gb|51.30|-0.33|44
Royal Leamington Spa|gb|52.29|-1.52|95
Lancaster|gb|54.05|-2.80|47
Kirkcaldy|gb|56.12|-3.16|49
Kirkby|gb|53.48|-2.89|43
Kingswood|gb|51.45|-2.51|65
Kingston upon Hull|gb|53.74|-0.34|314
King's Lynn|gb|52.75|0.40|46
Kilmarnock|gb|55.61|-4.50|46
Kidderminster|gb|52.39|-2.25|57
Kettering|gb|52.40|-0.73|64
Keighley|gb|53.87|-1.91|50
Islington|gb|51.54|-0.10|319
Ipswich|gb|52.06|1.16|179
Inverness|gb|57.48|-4.22|47
Huyton|gb|53.41|-2.84|55
Huddersfield|gb|53.65|-1.78|149
Hove|gb|50.83|-0.17|75
Hounslow|gb|51.47|-0.36|66
Horsham|gb|51.06|-0.33|51
Hinckley|gb|52.54|-1.38|45
High Wycombe|gb|51.63|-0.75|133
Hereford|gb|52.06|-2.71|60
Hemel Hempstead|gb|51.75|-0.45|86
Hayes|gb|51.52|-0.42|50
Havant|gb|50.86|-0.99|46
Hatfield|gb|51.76|-0.22|42
Hastings|gb|50.86|0.57|133
Hartlepool|gb|54.69|-1.21|89
Harrogate|gb|53.99|-1.54|89
Harlow|gb|51.78|0.11|94
Hamilton|gb|55.77|-4.03|53
Halifax|gb|53.72|-1.85|83
Halesowen|gb|52.45|-2.05|55
Guildford|gb|51.24|-0.57|72
Grimsby|gb|53.57|-0.08|134
Greenock|gb|55.95|-4.76|44
Great Yarmouth|gb|52.61|1.73|63
Great Sankey|gb|53.39|-2.64|44
Grays|gb|51.48|0.33|90
Gravesend|gb|51.44|0.37|54
Grantham|gb|52.91|-0.64|44
Gosport|gb|50.80|-1.13|71
Gloucester|gb|51.87|-2.24|150
Glasgow|gb|55.87|-4.26|592
Gillingham|gb|51.39|0.55|101
Gateshead|gb|54.96|-1.60|78
Fylde|gb|53.83|-2.92|77
Folkestone|gb|51.08|1.17|66
Farnborough|gb|51.29|-0.76|60
Fareham|gb|50.85|-1.18|57
Exeter|gb|50.72|-3.53|118
Esher|gb|51.37|-0.37|52
Enfield Town|gb|51.65|-0.08|104
Ellesmere Port|gb|53.28|-2.90|68
Edinburgh|gb|55.95|-3.20|465
Eastleigh|gb|50.97|-1.35|54
East Kilbride|gb|55.76|-4.18|75
Eastbourne|gb|50.77|0.28|118
Durham|gb|54.78|-1.58|48
Dunstable|gb|51.89|-0.52|52
Dunfermline|gb|56.07|-3.46|50
Dundee|gb|56.47|-2.97|148
Dudley|gb|52.50|-2.08|199
Dover|gb|51.13|1.31|42
Doncaster|gb|53.52|-1.13|158
Dewsbury|gb|53.69|-1.63|57
Derby|gb|52.92|-1.48|270
Dartford|gb|51.45|0.21|57
Darlington|gb|54.52|-1.55|92
Dagenham|gb|51.55|0.17|108
Cwmbran|gb|51.65|-3.02|48
Cumbernauld|gb|55.95|-3.99|52
Croydon|gb|51.38|-0.10|173
Crewe|gb|53.10|-2.44|76
Crawley|gb|51.11|-0.18|181
Coventry|gb|52.41|-1.51|359
Corby|gb|52.50|-0.69|57
Colchester|gb|51.89|0.90|122
Coity|gb|51.52|-3.56|41
Coatbridge|gb|55.86|-4.02|44
Clacton-on-Sea|gb|51.79|1.16|51
Christchurch|gb|50.74|-1.78|42
Chesterfield|gb|53.25|-1.42|113
Chester|gb|53.19|-2.89|91
Cheshunt|gb|51.70|-0.03|57
Cheltenham|gb|51.90|-2.08|116
Chelmsford|gb|51.74|0.47|112
Chatham|gb|51.38|0.53|76
Castlereagh|gb|54.57|-5.88|57
Castleford|gb|53.73|-1.36|61
Carshalton|gb|51.37|-0.17|46
Carlisle|gb|54.90|-2.94|78
Cardiff|gb|51.48|-3.18|447
Canterbury|gb|51.28|1.08|55
Cannock|gb|52.69|-2.03|86
Cambridge|gb|52.20|0.12|158
Bury St Edmunds|gb|52.25|0.71|43
Bury|gb|53.60|-2.30|61
Burton upon Trent|gb|52.81|-1.64|122
Burnley|gb|53.80|-2.23|149
Buckley|gb|53.17|-3.08|64
Bromsgrove|gb|52.34|-2.06|49
Bristol|gb|51.46|-2.60|617
Brighton|gb|50.83|-0.14|139
Bridgwater|gb|51.13|-3.00|41
Bridgend|gb|51.51|-3.58|58
Brentwood|gb|51.62|0.31|53
Braintree|gb|51.88|0.55|53
Bradford|gb|53.79|-1.75|299
Bracknell|gb|51.41|-0.75|76
Bournemouth|gb|50.72|-1.88|164
Boston|gb|52.98|-0.03|41
Bootle|gb|53.47|-3.02|58
Bolton|gb|53.58|-2.43|141
Bognor Regis|gb|50.78|-0.68|64
Bloxwich|gb|52.62|-2.00|40
Bletchley|gb|51.99|-0.73|50
Blackpool|gb|53.82|-3.05|239
Blackburn|gb|53.75|-2.48|147
Birmingham|gb|52.48|-1.90|984
Birkenhead|gb|53.39|-3.01|325
Bexley|gb|51.44|0.15|228
Bexhill-on-Sea|gb|50.85|0.47|40
Belfast|gb|54.60|-5.93|275
Bedford|gb|52.13|-0.47|107
Beckenham|gb|51.41|-0.03|82
Batley|gb|53.70|-1.63|51
Bath|gb|51.38|-2.36|95
Basingstoke|gb|51.26|-1.09|108
Basildon|gb|51.57|0.46|145
Barry|gb|51.40|-3.28|55
Barrow in Furness|gb|54.11|-3.23|46
Barnsley|gb|53.55|-1.48|71
Barking|gb|51.53|0.08|61
Banstead|gb|51.32|-0.21|46
Bangor|gb|54.65|-5.67|60
Banbury|gb|52.06|-1.34|49
Ayr|gb|55.46|-4.63|47
Aylesbury|gb|51.82|-0.81|75
Ashton-under-Lyne|gb|53.49|-2.10|44
Ashford|gb|51.15|0.87|63
Andover|gb|51.21|-1.49|42
Altrincham|gb|53.39|-2.35|42
Aldershot|gb|51.25|-0.76|61
Acton|gb|51.51|-0.28|54
Aberdeen|gb|57.14|-2.10|197
Crosby|gb|53.48|-3.03|52
Tonypandy|gb|51.62|-3.46|63
Telford|gb|52.68|-2.45|148
Craigavon|gb|54.45|-6.39|59
South Croydon|gb|51.36|-0.09|55
Lytham St Annes|gb|53.74|-3.00|41
Letchworth Garden City|gb|51.98|-0.23|44
Rossendale|gb|53.68|-2.28|67
High Peak|gb|53.37|-1.85|93
Archway|gb|51.57|-0.13|216
Zugdidi|ge|42.51|41.87|73
Tbilisi|ge|41.69|44.83|1049
Sokhumi|ge|43.01|40.99|82
Rustavi|ge|41.56|44.98|50
P\u2019ot\u2019i|ge|42.14|41.67|47
Kutaisi|ge|42.27|42.69|178
Gori|ge|41.98|44.12|47
Batumi|ge|41.64|41.63|122
Cayenne|gf|4.93|-52.33|62
Yendi|gh|9.44|-0.01|43
Winneba|gh|5.35|-0.62|44
Wa|gh|10.06|-2.50|78
Tema|gh|5.67|-0.02|156
Techiman|gh|7.59|-1.94|70
Tamale|gh|9.40|-0.84|361
Takoradi|gh|4.90|-1.76|233
Tafo|gh|6.73|-1.61|50
Swedru|gh|5.54|-0.70|50
Sunyani|gh|7.34|-2.33|70
Suhum|gh|6.04|-0.45|49
Sekondi-Takoradi|gh|4.93|-1.76|139
Kasoa|gh|5.53|-0.42|44
Akim Oda|gh|5.93|-0.99|61
Obuase|gh|6.20|-1.67|138
Nsawam|gh|5.81|-0.35|45
Mampong|gh|7.06|-1.40|42
Medina Estates|gh|5.67|-0.16|101
Kumasi|gh|6.69|-1.62|1469
Konongo|gh|6.62|-1.22|41
Koforidua|gh|6.09|-0.26|96
Kintampo|gh|8.06|-1.73|47
Japekrom|gh|7.58|-2.79|96
Hohoe|gh|7.15|0.47|56
Ho|gh|6.60|0.47|70
Gbawe|gh|5.58|-0.31|45
Ejura|gh|7.39|-1.36|71
Dome|gh|5.65|-0.24|47
Cape Coast|gh|5.11|-1.25|143
Bolgatanga|gh|10.79|-0.85|54
Berekum|gh|7.45|-2.58|62
Bawku|gh|11.06|-0.24|57
Aflao|gh|6.12|1.19|67
Atsiaman|gh|5.70|-0.33|203
Accra|gh|5.56|-0.20|1963
Serekunda|gm|13.44|-16.68|340
Brikama|gm|13.27|-16.65|78
Bakau|gm|13.48|-16.68|43
Siguiri|gn|11.42|-9.17|44
Nz\xE9r\xE9kor\xE9|gn|7.76|-8.82|133
Mamou|gn|10.38|-12.09|42
Macenta|gn|8.54|-9.47|43
Lab\xE9|gn|11.32|-12.28|59
Kissidougou|gn|9.18|-10.10|47
Kindia|gn|10.06|-12.87|117
Kankan|gn|10.39|-9.31|114
Gueckedou|gn|8.57|-10.13|79
Fria|gn|10.37|-13.58|44
Coyah|gn|9.71|-13.38|77
Conakry|gn|9.54|-13.68|1767
Camayenne|gn|9.54|-13.69|1871
Les Abymes|gp|16.27|-61.51|63
Malabo|gq|3.76|8.78|156
Bata|gq|1.86|9.77|173
Volos|gr|39.36|22.94|86
V\xFDronas|gr|37.96|23.75|61
Tr\xEDkala|gr|39.55|21.77|62
Piraeus|gr|37.94|23.65|164
Petro\xFApolis|gr|38.04|23.68|59
Perist\xE9ri|gr|38.02|23.69|140
P\xE1tra|gr|38.24|21.73|168
Palai\xF3 F\xE1liro|gr|37.93|23.70|64
N\xEDkaia|gr|37.97|23.65|89
N\xE9a Sm\xFDrni|gr|37.95|23.71|73
\xCDlion|gr|38.03|23.70|85
N\xE9a Ion\xEDa|gr|38.04|23.76|67
L\xE1risa|gr|39.64|22.42|145
Lam\xEDa|gr|38.90|22.43|52
Kifisi\xE1|gr|38.07|23.81|47
Chani\xE1|gr|35.51|24.03|54
Chalk\xEDda|gr|38.46|23.60|59
Khal\xE1ndrion|gr|38.02|23.80|74
Cha\xEFd\xE1ri|gr|38.01|23.67|46
Kerats\xEDni|gr|37.96|23.62|77
Kallith\xE9a|gr|37.95|23.70|101
Kalamata|gr|37.04|22.11|54
\xC1limos|gr|37.91|23.72|42
Ir\xE1kleio|gr|38.05|23.77|50
Ir\xE1kleion|gr|35.33|25.14|137
Io\xE1nnina|gr|39.66|20.85|66
Glyf\xE1da|gr|37.86|23.76|87
Gal\xE1tsi|gr|38.02|23.75|59
Agios Dimitrios|gr|37.93|23.73|71
Ag\xEDa Paraskev\xED|gr|38.02|23.83|60
Athens|gr|37.98|23.73|664
Maro\xFAsi|gr|38.05|23.80|72
Acharn\xE9s|gr|38.08|23.73|99
Aig\xE1leo|gr|37.98|23.68|70
Agr\xEDnio|gr|38.62|21.41|47
R\xF3dos|gr|36.44|28.22|56
X\xE1nthi|gr|41.13|24.89|48
V\xE9roia|gr|40.52|22.20|44
Thessalon\xEDki|gr|40.64|22.93|354
Syki\xE9s|gr|40.65|22.95|45
S\xE9rres|gr|41.08|23.55|58
Komotin\xED|gr|41.12|25.41|46
Kav\xE1la|gr|40.94|24.41|54
Kater\xEDni|gr|40.27|22.51|53
Kalamari\xE1|gr|40.58|22.95|92
Dr\xE1ma|gr|41.15|24.15|45
Alexandroupoli|gr|40.85|25.88|53
Ilio\xFApoli|gr|37.93|23.77|78
Korydall\xF3s|gr|37.98|23.65|63
Zogr\xE1fos|gr|37.98|23.77|71
Villa Nueva|gt|14.53|-90.59|407
Villa Canales|gt|14.48|-90.53|122
Totonicap\xE1n|gt|14.91|-91.36|70
Solol\xE1|gt|14.77|-91.18|45
Santa Luc\xEDa Cotzumalguapa|gt|14.34|-91.02|62
Santa Catarina Pinula|gt|14.57|-90.50|68
San Pedro Sacatep\xE9quez|gt|14.97|-91.76|40
San Pedro Ayampuc|gt|14.78|-90.45|47
San Juan Sacatep\xE9quez|gt|14.72|-90.64|137
San Jos\xE9 Pinula|gt|14.55|-90.41|47
San Francisco El Alto|gt|14.94|-91.44|54
Salam\xE1|gt|15.10|-90.32|40
Quetzaltenango|gt|14.83|-91.52|132
Puerto Barrios|gt|15.73|-88.59|57
Petapa|gt|14.50|-90.56|141
Mixco|gt|14.63|-90.61|473
Mazatenango|gt|14.53|-91.50|44
Jalapa|gt|14.63|-89.99|46
Huehuetenango|gt|15.32|-91.47|79
Escuintla|gt|14.30|-90.79|103
Cob\xE1n|gt|15.47|-90.37|53
Coatepeque|gt|14.70|-91.86|46
Guatemala City|gt|14.64|-90.51|995
Chiquimula|gt|14.80|-89.55|42
Chinautla|gt|14.70|-90.50|97
Chimaltenango|gt|14.66|-90.82|82
Chichicastenango|gt|14.94|-91.11|80
Amatitl\xE1n|gt|14.48|-90.63|72
Dededo Village|gu|13.52|144.84|45
Bissau|gw|11.86|-15.60|388
Linden|gy|6.01|-58.31|45
Georgetown|gy|6.80|-58.16|235
Tsuen Wan|hk|22.37|114.11|289
Yuen Long Kau Hui|hk|22.45|114.03|142
Kowloon|hk|22.32|114.18|2020
Hong Kong|hk|22.28|114.17|7013
Tung Chung|hk|22.29|113.94|45
Puerto Cortez|hn|15.83|-87.93|48
Tegucigalpa|hn|14.08|-87.21|851
Siguatepeque|hn|14.60|-87.83|43
San Pedro Sula|hn|15.50|-88.03|489
La Lima|hn|15.43|-87.92|46
La Ceiba|hn|15.76|-86.78|130
El Progreso|hn|15.40|-87.80|101
Danl\xED|hn|14.03|-86.58|45
Comayagua|hn|14.45|-87.64|59
Ciudad Choluteca|hn|13.30|-87.19|76
Choloma|hn|15.61|-87.95|139
Zagreb|hr|45.81|15.98|699
Zadar|hr|44.12|15.23|71
Vara\u017Edin|hr|46.30|16.34|42
Split|hr|43.51|16.44|176
Slavonski Brod|hr|45.16|18.02|61
Sesvete|hr|45.83|16.12|52
Rijeka|hr|45.33|14.44|141
Pula|hr|44.87|13.85|59
Osijek|hr|45.55|18.69|88
Stenjevec|hr|45.81|15.88|41
Karlovac|hr|45.49|15.55|47
Verrettes|ht|19.05|-72.47|49
Thomazeau|ht|18.65|-72.09|52
Saint-Marc|ht|19.11|-72.69|66
Port-de-Paix|ht|19.94|-72.83|250
Port-au-Prince|ht|18.54|-72.34|1235
Tigwav|ht|18.43|-72.87|118
P\xE9tionville|ht|18.51|-72.29|283
Mirago\xE2ne|ht|18.45|-73.09|89
L\xE9og\xE2ne|ht|18.51|-72.63|134
Kenscoff|ht|18.45|-72.28|42
J\xE9r\xE9mie|ht|18.65|-74.12|98
Jacmel|ht|18.23|-72.54|138
Grangwav|ht|18.43|-72.77|49
Gona\xEFves|ht|19.45|-72.69|85
Delmas 73|ht|18.54|-72.30|383
Croix-des-Bouquets|ht|18.58|-72.23|229
Les Cayes|ht|18.19|-73.75|126
Okap|ht|19.76|-72.20|135
Szolnok|hu|47.18|20.20|75
Szeged|hu|46.25|20.15|165
Ny\xEDregyh\xE1za|hu|47.96|21.72|116
Miskolc|hu|48.10|20.78|173
H\xF3dmez\u0151v\xE1s\xE1rhely|hu|46.42|20.33|47
Eger|hu|47.90|20.37|57
Debrecen|hu|47.53|21.62|204
B\xE9k\xE9scsaba|hu|46.68|21.10|65
Zalaegerszeg|hu|46.84|16.84|62
Veszpr\xE9m|hu|47.09|17.91|62
Tatab\xE1nya|hu|47.58|18.39|71
Szombathely|hu|47.23|16.62|80
Sz\xE9kesfeh\xE9rv\xE1r|hu|47.19|18.41|102
Sopron|hu|47.69|16.59|57
P\xE9cs|hu|46.07|18.23|157
Par\xE1dsasv\xE1r|hu|47.91|19.98|76
Nagykanizsa|hu|46.45|16.99|51
Kecskem\xE9t|hu|46.91|19.69|110
Kaposv\xE1r|hu|46.37|17.80|68
Gy\u0151r|hu|47.68|17.64|128
\xC9rd|hu|47.39|18.91|62
Duna\xFAjv\xE1ros|hu|46.96|18.94|50
Budapest|hu|47.50|19.04|1741
Tebingtinggi|id|3.33|99.16|118
Tanjungbalai|id|2.97|99.80|143
Sunggal|id|3.58|98.62|158
Singkil|id|2.29|97.79|47
Sibolga|id|1.74|98.78|80
Reuleuet|id|5.22|96.28|40
Rantauprapat|id|2.10|99.83|103
Percut|id|3.63|98.86|311
Perbaungan|id|3.57|98.96|157
Pematangsiantar|id|2.96|99.07|210
Padangsidempuan|id|1.38|99.27|101
Medan|id|3.58|98.67|1751
Lhokseumawe|id|5.18|97.15|89
Langsa|id|4.47|97.97|54
Labuhan Deli|id|3.73|98.67|50
Kisaran|id|2.98|99.62|130
Kabanjahe|id|3.10|98.49|57
Binjai|id|3.60|98.49|229
Berastagi|id|3.19|98.51|45
Belawan|id|3.78|98.68|103
Banda Aceh|id|5.54|95.33|251
Yogyakarta|id|-7.80|110.36|637
Wonosobo|id|-7.36|109.90|93
Weru|id|-6.71|108.50|139
Weleri|id|-6.97|110.07|58
Wedi|id|-7.74|110.58|55
Watampone|id|-4.54|120.33|82
Waingapu|id|-9.66|120.26|49
Ungaran|id|-7.14|110.41|128
Makassar|id|-5.15|119.43|1322
Tulungagung|id|-8.07|111.90|65
Tulangan Utara|id|-7.47|112.65|64
Tuban|id|-6.90|112.06|76
Ternate|id|0.79|127.38|102
Terbanggi Besar|id|-4.88|105.22|53
Tegal|id|-6.87|109.14|237
Tasikmalaya|id|-7.33|108.22|271
Tarub|id|-6.93|109.17|76
Tarakan|id|3.31|117.59|97
Tanjung Pinang|id|0.92|104.46|192
Tanjung Pandan|id|-2.73|107.63|62
Bandar Lampung|id|-5.43|105.26|800
Tanjungagung|id|-3.94|103.80|53
Tangerang|id|-6.18|106.63|1372
Surakarta|id|-7.56|110.83|555
Surabaya|id|-7.25|112.75|2375
Sungai Raya|id|0.70|108.90|48
Sungai Penuh|id|-2.06|101.39|96
Sungailiat|id|-1.85|106.12|75
Sumenep|id|-7.02|113.87|85
Sumedang|id|-6.86|107.92|200
Sumber|id|-6.76|108.48|93
Sumbawa Besar|id|-8.49|117.42|53
Sokaraja|id|-7.46|109.29|66
Sukabumi|id|-6.92|106.93|276
Sragen|id|-7.43|111.02|72
Sorong|id|-0.88|131.26|126
Soreang|id|-7.03|107.52|151
Solok|id|-0.80|100.66|48
Sleman|id|-7.72|110.36|56
Slawi|id|-6.98|109.14|61
Situbondo|id|-7.71|114.01|600
Sinjai|id|-5.12|120.25|41
Singosari|id|-7.89|112.67|58
Singkawang|id|0.91|108.98|102
Sengkang|id|-4.13|120.03|60
Singaraja|id|-8.11|115.09|134
Singaparna|id|-7.35|108.11|49
Sidoarjo|id|-7.45|112.72|139
Sewon|id|-7.88|110.36|74
Serpong|id|-6.32|106.66|80
Serang|id|-6.12|106.15|165
Sepatan|id|-6.12|106.58|118
Semarang|id|-6.99|110.42|1288
Sawangan|id|-6.40|106.77|114
Sampit|id|-2.53|112.95|66
Sampang|id|-7.19|113.24|53
Samarinda|id|-0.49|117.15|355
Salatiga|id|-7.33|110.49|173
Rengasdengklok|id|-6.16|107.30|201
Rembangan|id|-6.70|111.34|44
Rantepao|id|-2.97|119.90|40
Rangkasbitung|id|-6.36|106.25|127
Purwokerto|id|-7.42|109.23|217
Purwodadi|id|-7.09|110.92|150
Purwakarta|id|-6.56|107.44|216
Purbalingga|id|-7.39|109.36|57
Probolinggo|id|-7.75|113.22|182
Candi Prambanan|id|-7.75|110.49|45
Poso|id|-1.40|120.75|47
Pontianak|id|-0.03|109.33|455
Ponorogo|id|-7.87|111.46|79
Polewali|id|-3.43|119.34|58
Plumbon|id|-6.71|108.47|167
Prabumulih|id|-3.43|104.23|103
Pemalang|id|-6.89|109.38|184
Pelabuhanratu|id|-6.99|106.55|43
Pekanbaru|id|0.52|101.44|704
Pekalongan|id|-6.89|109.68|258
Pecangaan|id|-6.70|110.71|61
Payakumbuh|id|-0.22|100.63|122
Pati|id|-6.76|111.04|123
Pasuruan|id|-7.65|112.91|159
Paseh|id|-7.10|107.76|126
Pasarkemis|id|-6.17|106.53|154
Parung|id|-6.42|106.73|194
Pariaman|id|-0.62|100.12|92
Parepare|id|-4.01|119.63|140
Pare|id|-7.77|112.20|57
Panji|id|-7.73|114.10|43
Pangkalpinang|id|-2.13|106.11|126
Pandeglang|id|-6.31|106.11|92
Pandak|id|-7.91|110.29|56
Pamulang|id|-6.34|106.74|175
Pameungpeuk|id|-7.02|107.60|48
Pamekasan|id|-7.16|113.47|92
Pamanukan|id|-6.28|107.81|114
Palu|id|-0.91|119.87|282
Palopo|id|-2.99|120.20|129
Palimanan|id|-6.71|108.42|93
Palembang|id|-2.92|104.75|1442
Palangkaraya|id|-2.21|113.92|148
Pagar Alam|id|-4.03|103.25|70
Padang|id|-0.95|100.35|840
Nganjuk|id|-7.61|111.90|69
Nabire|id|-3.36|135.50|44
Muntilan|id|-7.58|110.29|45
Muncar|id|-8.43|114.33|65
Mojokerto|id|-7.47|112.43|113
Metro|id|-5.11|105.31|150
Mertoyudan|id|-7.52|110.23|70
Melati|id|-7.73|110.37|67
Maumere|id|-8.62|122.21|48
Mataram|id|-8.58|116.12|319
Martapura|id|-3.41|114.86|131
Margahayukencana|id|-6.97|107.57|83
Manokwari|id|-0.86|134.06|53
Mendaha|id|-1.02|103.59|56
Manado|id|1.48|124.85|452
Malang|id|-7.98|112.63|747
Majalengka|id|-6.84|108.23|88
Magelang|id|-7.47|110.22|111
Madiun|id|-7.63|111.52|186
Luwuk|id|-0.95|122.79|48
Lumajang|id|-8.13|113.22|124
Lubuklinggau|id|-3.29|102.86|148
Loa Janan|id|-0.58|117.10|213
Lembang|id|-6.81|107.62|183
Lawang|id|-7.84|112.69|159
Lamongan|id|-7.12|112.42|59
Lahat|id|-3.79|103.54|66
Labuan Bajo|id|-8.50|119.89|189
Kuningan|id|-6.98|108.48|72
Kudus|id|-6.80|110.84|92
Kresek|id|-6.13|106.38|110
Kotabumi|id|-4.83|104.88|42
Klaten|id|-7.71|110.61|127
Klangenan|id|-6.71|108.44|88
Kijang|id|0.90|104.63|41
Ketanggungan|id|-6.94|108.89|44
Kertosono|id|-7.58|112.10|61
Kepanjen|id|-8.13|112.57|52
Kendari|id|-3.98|122.52|195
Kencong|id|-8.28|113.37|43
Kedungwuni|id|-6.97|109.65|117
Kedungwaru|id|-8.07|111.92|80
Kediri|id|-7.82|112.02|235
Kebomas|id|-7.17|112.63|76
Kawalu|id|-7.38|108.21|51
Katabu|id|-4.93|122.52|43
Karangsembung|id|-6.85|108.64|76
Karanganom|id|-7.65|110.63|51
Juwana|id|-6.71|111.15|40
Jombang|id|-7.55|112.23|126
Jember|id|-8.17|113.70|299
Jatiwangi|id|-6.73|108.26|58
Jatiroto|id|-7.88|111.12|50
Jatibarang|id|-6.47|108.32|73
Jambi City|id|-1.60|103.62|420
Jakarta|id|-6.21|106.85|8540
Indramayu|id|-6.33|108.32|123
Grogol|id|-7.60|110.82|101
Gresik|id|-7.15|112.66|74
Gorontalo|id|0.54|123.06|144
Godean|id|-7.77|110.29|63
Genteng|id|-8.37|114.15|80
Gedangan|id|-7.39|112.73|79
Gebog|id|-6.74|110.84|44
Gampengrejo|id|-7.77|112.02|49
Galesong|id|-5.32|119.37|83
Ende|id|-8.84|121.66|77
Dumai|id|1.67|101.44|144
Dukuhturi|id|-6.90|109.08|98
Dompu|id|-8.54|118.46|49
Diwek|id|-7.58|112.23|42
Depok|id|-7.76|110.43|105
Depok|id|-6.40|106.82|1198
Denpasar|id|-8.65|115.22|835
Curup|id|-3.47|102.52|46
Curug|id|-6.27|106.56|191
Comal|id|-6.91|109.53|51
Citeureup|id|-6.49|106.88|110
Cirebon|id|-6.71|108.56|254
Ciputat|id|-6.24|106.70|208
Cimahi|id|-6.87|107.54|494
Cileunyi|id|-6.94|107.75|111
Cileungsir|id|-6.39|106.96|202
Cikarang|id|-6.26|107.15|106
Cikampek|id|-6.42|107.46|146
Cicurug|id|-6.78|106.78|89
Cibinong|id|-6.48|106.85|189
Ciamis|id|-7.33|108.35|124
Cepu|id|-7.15|111.59|55
Caringin|id|-6.71|106.82|92
Ciampea|id|-6.55|106.70|207
Bukittinggi|id|-0.31|100.37|99
Buduran|id|-7.43|112.72|48
Boyolali|id|-7.53|110.60|60
Bontang|id|0.13|117.49|102
Bondowoso|id|-7.91|113.82|70
Bojonegoro|id|-7.15|111.88|87
Bogor|id|-6.59|106.79|800
Blora|id|-6.97|111.42|52
Blitar|id|-8.10|112.17|132
Bima|id|-8.46|118.73|67
Besuki|id|-7.73|113.70|55
Bengkulu|id|-3.80|102.27|310
Bekasi|id|-6.23|106.99|1520
Baturaja|id|-4.13|104.17|135
Baturaden|id|-7.30|109.22|42
Batu|id|-7.87|112.53|76
Batang|id|-6.48|110.71|116
Barabai|id|-2.58|115.38|60
Banyuwangi|id|-8.23|114.36|108
Banyumas|id|-7.51|109.29|48
Bantul|id|-7.89|110.33|59
Banjarmasin|id|-3.32|114.59|573
Banjaran|id|-7.05|107.59|165
Banjar|id|-8.19|114.97|89
Bangkalan|id|-7.05|112.74|62
Bangil|id|-7.60|112.82|120
Bandung|id|-6.92|107.61|1700
Bambanglipuro|id|-7.95|110.28|45
Balung|id|-7.73|113.92|48
Balikpapan|id|-1.27|116.83|434
Balaipungut|id|1.06|101.29|56
Baki|id|-7.61|110.78|59
Baekrajan|id|-6.77|110.85|58
Astanajapura|id|-6.80|108.63|148
Arjawinangun|id|-6.65|108.41|106
Amuntai|id|-2.42|115.25|56
Ambon|id|-3.70|128.18|356
Ambarawa|id|-7.26|110.40|84
Amahai|id|-3.34|128.92|48
Adiwerna|id|-6.94|109.13|134
Padalarang|id|-6.84|107.47|125
Ciranjang-hilir|id|-6.82|107.26|78
Cikupa|id|-6.24|106.51|174
Teluknaga|id|-6.10|106.64|128
Gamping Lor|id|-7.80|110.33|66
Kasihan|id|-7.83|110.33|86
Kartasura|id|-7.55|110.74|89
Gatak|id|-7.59|110.70|49
Kupang|id|-10.17|123.61|282
Jayapura|id|-2.53|140.72|135
Abepura|id|-2.60|140.63|62
Batam|id|1.15|104.02|1164
City of Balikpapan|id|-1.24|116.89|700
Pekan Bahapal|id|3.11|99.17|40
South Tangerang|id|-6.29|106.72|1304
Waterford|ie|52.26|-7.11|48
Tallaght|ie|53.29|-6.37|64
Luimneach|ie|52.66|-8.62|90
Gaillimh|ie|53.27|-9.05|71
Dublin|ie|53.33|-6.25|1024
Cork|ie|51.90|-8.47|190
Jerusalem|il|31.77|35.22|801
Modi\u2018in Makkabbim Re\u2018ut|il|31.89|35.02|89
Umm el Fa\u1E25m|il|32.52|35.15|41
Tel Aviv|il|32.08|34.78|433
Rishon Le\u1E94iyyon|il|31.97|34.79|220
Re\u1E96ovot|il|31.89|34.81|133
Ramla|il|31.93|34.87|64
Ramat Gan|il|32.08|34.81|128
Ra'anana|il|32.18|34.87|80
Kiryat Gat|il|31.61|34.76|47
Qiryat Ata|il|32.81|35.11|49
Peta\u1E96 Tiqwa|il|32.09|34.89|200
Netanya|il|32.33|34.86|172
Nof HaGalil|il|32.71|35.32|41
Nazareth|il|32.70|35.30|65
Nahariyya|il|33.01|35.10|51
Lod|il|31.95|34.89|67
Kfar Saba|il|32.17|34.91|81
Karmi\u2019el|il|32.92|35.31|44
H\u0331olon|il|32.01|34.78|166
Hod HaSharon|il|32.16|34.89|43
Herzliya|il|32.17|34.83|84
Haifa|il|32.82|34.99|267
Hadera|il|32.44|34.90|76
Givatayim|il|32.07|34.81|48
Eilat|il|29.56|34.95|46
Bet Shemesh|il|31.73|34.99|67
Bnei Brak|il|32.08|34.83|154
Beersheba|il|31.25|34.79|187
Bat Yam|il|32.02|34.75|129
Ashkelon|il|31.67|34.57|106
Ashdod|il|31.79|34.65|225
Acre|il|32.93|35.08|46
Afula|il|32.61|35.29|45
Modiin Ilit|il|31.93|35.04|64
Zahir\u0101b\u0101d|in|17.68|77.61|47
Yeola|in|20.04|74.49|47
Yellandu|in|17.59|80.32|44
Yelahanka|in|13.10|77.60|116
Yavatm\u0101l|in|20.39|78.13|128
Yamun\u0101nagar|in|30.13|77.28|209
Y\u0101dg\u012Br|in|16.77|77.14|65
Wokha|in|26.10|94.26|54
W\u0101sh\u012Bm|in|20.11|77.13|69
Warud|in|21.47|78.27|48
Warora|in|20.23|79.00|42
Wardha|in|20.74|78.60|114
Warangal|in|18.00|79.58|558
Wanparti|in|16.37|78.07|55
W\u0101nk\u0101ner|in|22.61|70.94|48
Wani|in|20.06|78.95|57
Vrind\u0101van|in|27.58|77.70|60
Vriddh\u0101chalam|in|11.52|79.32|61
Vizianagaram|in|18.12|83.41|179
Vite|in|17.27|74.54|46
Visnagar|in|23.70|72.55|69
Visakhapatnam|in|17.68|83.20|1063
Virudunagar|in|9.59|77.96|73
Vir\u0101r|in|19.46|72.81|150
Vinukonda|in|16.05|79.74|61
Villupuram|in|11.94|79.49|97
Vik\u0101r\u0101b\u0101d|in|17.34|77.90|43
Vijayawada|in|16.51|80.65|875
Vidisha|in|23.53|77.81|140
Ver\u0101val|in|20.91|70.37|163
Vellore|in|12.92|79.13|177
Vejalpur|in|22.69|73.56|122
Vasco da Gama|in|15.40|73.82|100
Varkala|in|8.73|76.72|43
Varangaon|in|21.02|75.91|44
Varanasi|in|25.32|83.01|1164
Vaniyambadi|in|12.68|78.62|90
Vals\u0101d|in|20.61|72.93|73
Valparai|in|10.33|76.95|90
Vaij\u0101pur|in|19.93|74.73|40
Vadodara|in|22.30|73.21|1409
Upleta|in|21.74|70.28|56
Uppal Kalan|in|17.41|78.56|118
Unn\u0101o|in|26.55|80.49|162
Unjha|in|23.80|72.39|55
Una|in|20.82|71.04|57
Umred|in|20.85|79.32|52
Ullal|in|12.81|74.86|59
Ulhasnagar|in|19.22|73.15|517
Ujjain|in|23.18|75.78|457
Ujh\u0101ni|in|28.00|79.01|56
Udumalaippettai|in|10.59|77.25|59
Udupi|in|13.33|74.75|165
Udhampur|in|32.92|75.14|80
Udg\u012Br|in|18.39|77.12|101
Udaipur|in|24.59|73.71|423
Ooty|in|11.41|76.70|98
Tura|in|25.51|90.20|64
Tuni|in|17.36|82.55|53
T\u016Bndla|in|27.21|78.24|51
Tumsar|in|21.38|79.73|43
Tumk\u016Br|in|13.34|77.10|307
Thiruvananthapuram|in|8.49|76.95|784
Thrissur|in|10.52|76.22|325
Tonk|in|26.17|75.79|151
Toh\u0101na|in|29.71|75.90|60
Tit\u0101garh|in|22.74|88.37|128
Tiruvottiy\u016Br|in|13.16|80.30|248
Tiruvann\u0101malai|in|12.23|79.07|138
Tiruvallur|in|13.14|79.91|48
Tiruvalla|in|9.38|76.57|57
Tiruttangal|in|9.48|77.83|54
Tirur|in|10.91|75.92|55
Tiruppur|in|11.12|77.35|398
Tirupparangunram|in|9.88|78.07|43
Tirupati|in|13.64|79.42|251
Tirunelveli|in|8.73|77.68|1436
Tiruchengode|in|11.38|77.89|87
Tiruchirappalli|in|10.82|78.70|775
Tipt\u016Br|in|13.26|76.48|61
Tinsukia|in|27.49|95.36|89
Tindivanam|in|12.23|79.66|70
Tilhar|in|27.96|79.74|57
T\u012Bkamgarh|in|24.74|78.83|75
Thoub\u0101l|in|24.64|94.00|44
Thiruvarur|in|10.77|79.64|59
Tanjore|in|10.79|79.14|220
Th\u0101nesar|in|29.97|76.83|138
Th\u0101ne|in|19.20|72.96|1262
Th\u0101n|in|22.57|71.20|43
Tezpur|in|26.63|92.80|59
Thenkasi|in|8.96|77.32|65
Tellicherry|in|11.75|75.49|97
Teghra|in|25.49|85.94|46
Tarn T\u0101ran|in|31.45|74.93|59
Tanuku|in|16.75|81.68|68
T\u0101nd\u016Br|in|17.25|77.58|63
T\u0101nda|in|28.98|78.94|45
T\u0101nd\u0101|in|26.55|82.66|88
Taml\u016Bk|in|22.30|87.93|49
Tambaram|in|12.92|80.13|175
Talipparamba|in|12.04|75.36|70
Talegaon D\u0101bh\u0101de|in|18.74|73.68|48
T\u0101ki|in|22.59|88.93|40
T\u0101dpatri|in|14.91|78.01|93
T\u0101depalleg\u016Bdem|in|16.81|81.53|108
Suri\u0101pet|in|17.14|79.62|112
Surendranagar|in|22.73|71.65|180
S\u016Bratgarh|in|29.32|73.90|63
S\u016Brat|in|21.20|72.83|2895
Supaul|in|26.12|86.60|60
Sundargarh|in|22.12|84.03|42
Sun\u0101m|in|30.13|75.80|54
Sult\u0101npur|in|26.26|82.07|110
S\u016Bj\u0101ngarh|in|27.70|74.47|184
Srivilliputhur|in|9.51|77.63|74
Srinagar|in|34.09|74.81|976
Srikakulam|in|18.30|83.90|118
Sri D\u016Bngargarh|in|28.10|74.01|48
Sopur|in|34.29|74.47|63
Son\u012Bpat|in|28.99|77.02|251
Solan|in|30.91|77.11|40
Sojat|in|25.92|73.67|43
Siw\u0101n|in|26.22|84.36|119
Sivakasi|in|9.45|77.80|74
Sivaganga|in|9.85|78.48|43
Siuri|in|23.91|87.53|65
S\u012Bt\u0101pur|in|27.56|80.68|164
S\u012Bt\u0101marhi|in|26.59|85.49|57
Siruguppa|in|15.63|76.89|48
Sirsilla|in|18.39|78.81|71
Sirsi|in|14.62|74.84|62
Sirsa|in|29.53|75.03|182
Sironj|in|24.10|77.69|45
Sirhind|in|30.64|76.38|61
S\u012Bra|in|13.74|76.90|58
Sindhn\u016Br|in|15.77|76.76|69
Shimla|in|31.10|77.17|174
Sillod|in|20.30|75.65|51
Silchar|in|24.83|92.80|152
S\u012Bkar|in|27.61|75.14|200
Sikandra Rao|in|27.69|78.38|42
Sikandar\u0101b\u0101d|in|28.45|77.70|73
Sihor\u0101|in|23.49|80.10|41
Sihor|in|21.71|71.96|53
Sidlaghatta|in|13.39|77.86|49
Sidhi|in|24.40|81.88|54
Siddipet|in|18.10|78.85|65
Siddhapur|in|23.92|72.37|54
Sibs\u0101gar|in|26.98|94.64|62
Shyamnagar|in|22.83|88.37|442
Shuj\u0101lpur|in|23.41|76.71|47
Shr\u012Br\u0101mpur|in|22.75|88.34|226
Shor\u0101pur|in|16.52|76.76|50
Sh\u014Dran\u016Br|in|10.76|76.27|43
Sol\u0101pur|in|17.67|75.91|997
Shivpuri|in|25.42|77.66|164
Shirpur|in|21.35|74.88|70
Shimoga|in|13.93|75.57|320
Shillong|in|25.57|91.88|133
Siliguri|in|26.71|88.43|516
Shikoh\u0101b\u0101d|in|27.11|78.59|100
Shertallai|in|9.69|76.34|45
Sherkot|in|29.33|78.57|57
Sheopur|in|25.66|76.70|62
Shegaon|in|20.79|76.70|56
Sh\u0101ntipur|in|23.25|88.43|150
Sh\u0101mli|in|29.45|77.31|98
Sh\u0101j\u0101pur|in|23.43|76.28|53
Sheikhpura|in|25.14|85.84|47
Sh\u0101hj\u0101npur|in|27.88|79.91|320
Shahdol|in|23.29|81.36|89
Sh\u0101h\u0101da|in|21.55|74.47|58
Sh\u0101h\u0101b\u0101d|in|27.64|79.94|74
Sh\u0101h\u0101b\u0101d|in|17.13|76.94|53
Seoni|in|22.09|79.55|101
Seoh\u0101ra|in|29.21|78.59|47
Sendhwa|in|21.69|75.10|55
Sehore|in|23.20|77.08|99
Secunderabad|in|17.50|78.54|204
Saw\u0101i M\u0101dhopur|in|26.02|76.34|109
Saundatti|in|15.77|75.12|40
Sattenapalle|in|16.39|80.15|54
Satna|in|24.58|80.83|258
Satara|in|17.69|73.99|113
Sardhana|in|29.15|77.61|50
Sard\u0101rshahr|in|28.44|74.49|87
Sangr\u016Br|in|30.25|75.84|89
S\u0101ngli|in|16.85|74.56|601
Sang\u0101reddi|in|17.62|78.09|59
Sangamner|in|19.57|74.21|67
Sand\u012Bla|in|27.07|80.51|53
Sambhal|in|28.58|78.57|196
Sambalpur|in|21.47|83.98|163
Sam\u0101stipur|in|25.86|85.78|58
S\u0101malkot|in|17.06|82.18|55
S\u0101l\u016Br|in|18.52|83.21|50
Salem|in|11.65|78.16|778
Saint Thomas Mount|in|13.00|80.20|43
Sainthia|in|23.95|87.68|43
Selu|in|19.46|76.44|43
S\u0101hibganj|in|25.24|87.63|96
Sahasw\u0101n|in|28.07|78.75|61
Saharsa|in|25.87|86.60|146
Sah\u0101ranpur|in|29.97|77.55|485
Saugor|in|23.84|78.74|247
S\u0101gar|in|14.16|75.03|53
Ropar|in|30.97|76.53|52
Roorkee|in|29.87|77.89|104
Rohtak|in|28.89|76.59|317
Roha|in|18.44|73.12|90
Robertsonpet|in|12.96|78.28|135
Rishra|in|22.72|88.35|117
Rish\u012Bkesh|in|30.11|78.29|66
Rew\u0101ri|in|28.20|76.62|112
Rewa|in|24.53|81.29|208
Repalle|in|16.02|80.83|43
Renuk\u016Bt|in|24.22|83.04|62
R\u0101yadrug|in|14.70|76.85|60
R\u0101yachoti|in|14.06|78.75|81
Raxaul|in|26.98|84.85|48
Raurkela|in|22.22|84.86|536
Ratnagiri|in|16.99|73.31|76
Ratl\u0101m|in|23.33|75.04|237
R\u0101th|in|25.59|79.57|62
Ratangarh|in|28.08|74.62|67
Rasipuram|in|11.46|78.19|49
R\u0101n\u012Bganj|in|23.62|87.13|131
R\u0101n\u012Bbennur|in|14.62|75.63|99
Ranchi|in|23.34|85.31|846
R\u0101n\u0101gh\u0101t|in|23.18|88.57|71
Rampur Hat|in|24.18|87.78|53
R\u0101mpura|in|30.26|75.24|46
R\u0101mpur|in|28.81|79.03|296
R\u0101mnagar|in|29.39|79.13|51
R\u0101mnagar|in|27.16|84.32|43
R\u0101mnagar|in|25.27|83.03|44
R\u0101mgundam|in|18.80|79.45|452
R\u0101mgarh|in|23.63|85.52|84
Ramanathapuram|in|9.37|78.83|65
Closepet|in|12.72|77.28|94
R\u0101machandrapuram|in|16.84|82.03|43
R\u0101jsamand|in|25.07|73.88|63
R\u0101jpura|in|30.48|76.59|87
R\u0101j-N\u0101ndgaon|in|21.10|81.03|151
R\u0101jkot|in|22.29|70.79|1177
R\u0101jgarh|in|28.64|75.39|50
Rajapalaiyam|in|9.45|77.55|124
R\u0101jahmundry|in|17.01|81.78|305
Raisen|in|23.33|77.78|41
Raipur|in|21.23|81.63|680
Raigarh|in|21.90|83.40|121
R\u0101iganj|in|25.61|88.12|170
R\u0101ich\u016Br|in|16.21|77.36|226
R\u0101ghogarh|in|24.44|77.20|64
Raebareli|in|26.23|81.23|186
Rabkavi|in|16.48|75.11|74
Kollam|in|8.88|76.58|394
Putt\u016Br|in|12.76|75.20|53
Pusad|in|19.91|77.58|72
Puruliya|in|23.33|86.36|123
Purnia|in|25.78|87.47|198
Puri|in|19.80|85.82|171
Pungan\u016Bru|in|13.37|78.57|49
Pune|in|18.52|73.86|2936
Pun\u0101sa|in|22.24|76.39|350
Punal\u016Br|in|9.02|76.92|47
Puliyangudi|in|9.17|77.40|62
Pudukkottai|in|10.38|78.82|112
Proddat\u016Br|in|14.75|78.55|178
Port Blair|in|11.67|92.75|112
Porbandar|in|21.64|69.61|139
Poonamalle|in|13.05|80.11|49
Ponn\u016Bru|in|16.07|80.55|57
Ponn\u0101ni|in|10.77|75.93|106
Puducherry|in|11.93|79.83|227
Pollachi|in|10.66|77.01|88
Polavaram|in|17.25|81.64|44
Pithor\u0101garh|in|29.58|80.21|48
Pith\u0101puram|in|17.12|82.25|53
Pimpri|in|18.62|73.81|1285
Pilkhua|in|28.71|77.66|74
P\u012Blibh\u012Bt|in|28.63|79.80|131
Phaltan|in|17.99|74.43|53
Phalodi|in|27.13|72.37|47
Phagw\u0101ra|in|31.22|75.77|100
Petl\u0101d|in|22.48|72.80|52
Periyakulam|in|10.12|77.54|40
Peran\u0101mpattu|in|12.93|78.72|43
Pedd\u0101puram|in|17.08|82.14|46
Payyann\u016Br|in|12.09|75.20|70
Pattukkottai|in|10.42|79.32|68
Patna|in|25.59|85.14|1600
Pati\u0101la|in|30.34|76.39|329
P\u0101thardih|in|23.67|86.43|45
Path\u0101nkot|in|32.27|75.65|174
Patancheru|in|17.53|78.26|47
P\u0101tan|in|23.85|72.13|118
P\u0101rvatipuram|in|18.78|83.43|52
Parli Vaijn\u0101th|in|18.85|76.53|95
Parl\u0101kimidi|in|18.78|84.09|45
Parbhani|in|19.27|76.77|290
Paramagudi|in|9.55|78.59|86
Par\u0101d\u012Bp Garh|in|20.32|86.61|86
Panvel|in|18.99|73.11|128
Panruti|in|11.78|79.55|57
Panna|in|24.72|80.19|47
P\u0101n\u012Bpat|in|29.39|76.97|293
P\u0101nih\u0101ti|in|22.69|88.37|379
P\u0101ndhurn\u0101|in|21.60|78.53|44
Pandharpur|in|17.68|75.33|96
Panaji|in|15.50|73.83|66
Palwal|in|28.14|77.33|122
P\u0101loncha|in|17.60|80.71|75
Palani|in|10.45|77.52|66
Palmaner|in|13.20|78.75|42
Pall\u0101varam|in|12.97|80.15|157
P\u0101lit\u0101na|in|21.53|71.82|56
P\u0101li|in|25.77|73.32|210
P\u0101lgh\u0101t|in|10.77|76.65|133
P\u0101lghar|in|19.70|72.77|72
Pal\u0101sa|in|18.77|84.41|66
P\u0101lanpur|in|24.17|72.44|123
P\u0101lakollu|in|16.52|81.73|57
Pakur|in|24.64|87.84|46
Padrauna|in|26.90|83.98|47
P\u0101chora|in|20.67|75.35|47
Ottapp\u0101lam|in|10.77|76.38|51
Osmanabad|in|18.18|76.04|86
Orai|in|25.99|79.45|158
Ongole|in|15.50|80.04|173
Ozar|in|20.09|73.93|45
Obra|in|24.42|82.99|56
N\u016Bzv\u012Bd|in|16.79|80.85|53
Nowrangapur|in|19.23|82.55|1221
North Lakhimpur|in|27.24|94.10|60
Nokha|in|27.56|73.47|56
Nohar|in|29.18|74.77|46
Niz\u0101m\u0101b\u0101d|in|18.67|78.10|305
Nirmal|in|19.10|78.34|81
Nip\u0101ni|in|16.40|74.38|60
N\u012Bmb\u0101hera|in|24.62|74.68|58
Nihtaur|in|29.32|78.39|48
Nidadavole|in|16.91|81.67|44
Neyy\u0101ttinkara|in|8.40|77.09|88
New Delhi|in|28.64|77.22|318
Nellore|in|14.45|79.99|404
Nellikkuppam|in|11.78|79.67|44
Nedumang\u0101d|in|8.60|77.00|58
N\u0101yudupet|in|13.91|79.89|46
Nawalgarh|in|27.85|75.27|58
Naw\u0101da|in|24.89|85.54|97
Naw\u0101bganj|in|26.93|81.20|79
Navs\u0101ri|in|20.94|72.92|171
Navadw\u012Bp|in|23.41|88.37|111
Naugachhia|in|25.39|87.10|41
Nas\u012Br\u0101b\u0101d|in|26.30|74.73|52
Nashik|in|20.00|73.79|1289
Narw\u0101na|in|29.60|76.12|56
Narsimhapur|in|22.95|79.18|48
N\u0101rnaul|in|28.04|76.11|66
Narela|in|28.85|77.09|800
Narasaraopet|in|16.23|80.05|97
Narasapur|in|16.43|81.70|59
N\u0101np\u0101ra|in|27.86|81.50|46
Nanjang\u016Bd|in|12.12|76.68|50
N\u0101ngloi J\u0101t|in|28.68|77.07|194
Nangal|in|31.39|76.38|48
Nandy\u0101l|in|15.48|78.48|165
Nandurbar|in|21.37|74.24|101
Nandikotk\u016Br|in|15.86|78.27|45
Nanded|in|19.16|77.31|551
N\u0101makkal|in|11.22|78.17|56
Nalgonda|in|17.05|79.27|122
Naksalb\u0101ri|in|26.68|88.22|57
Naj\u012Bb\u0101b\u0101d|in|29.61|78.34|84
Najafgarh|in|28.61|76.98|1365
Naini T\u0101l|in|29.40|79.45|42
Naih\u0101ti|in|22.89|88.42|253
Nagpur|in|21.15|79.08|2228
Nag\u012Bna|in|29.44|78.44|77
N\u0101gercoil|in|8.18|77.43|214
Nagda|in|23.46|75.42|104
N\u0101gaur|in|27.20|73.73|97
Negapatam|in|10.76|79.84|94
Nadi\u0101d|in|22.69|72.86|202
N\u0101bha|in|30.38|76.15|65
Mysore|in|12.30|76.64|868
Muzaffarpur|in|26.12|85.39|333
Muzaffarnagar|in|29.47|77.70|350
Murw\u0101ra|in|23.84|80.39|196
Murtaj\u0101pur|in|20.73|77.37|40
Mur\u0101dnagar|in|28.78|77.50|89
Munnar|in|10.09|77.06|68
Monghyr|in|25.37|86.47|203
Mulb\u0101gal|in|13.16|78.39|47
Muktsar|in|30.47|74.52|90
Mughal Sar\u0101i|in|25.28|83.12|98
Mudhol|in|16.33|75.28|47
Mub\u0101rakpur|in|26.09|83.29|53
Moth\u012Bh\u0101ri|in|26.65|84.92|112
Morena|in|26.50|78.00|152
Morbi|in|22.82|70.84|118
Mor\u0101r|in|26.23|78.22|44
Mor\u0101d\u0101b\u0101d|in|28.84|78.78|721
Mokameh|in|25.40|85.92|55
Moga|in|30.81|75.17|131
Mod\u0101sa|in|23.46|73.30|59
Mirz\u0101pur|in|25.14|82.57|220
Miri\u0101lg\u016Bda|in|16.87|79.56|101
Mettur|in|11.79|77.80|57
Mettupalayam|in|11.30|76.93|67
Merta|in|26.65|74.03|44
Mem\u0101ri|in|23.18|88.10|44
Mehekar|in|20.15|76.57|41
Meerut|in|28.98|77.71|1223
Medin\u012Bpur|in|22.42|87.32|153
Medak|in|18.05|78.26|44
Mayiladuthurai|in|11.10|79.66|87
Maw\u0101na|in|29.10|77.92|77
Mau|in|25.94|83.56|246
Mattanur|in|11.93|75.57|46
Mathura|in|27.50|77.67|331
Masaurhi Buzurg|in|25.35|85.03|53
Mormugao|in|15.39|73.81|102
M\u0101rk\u0101pur|in|15.74|79.27|64
M\u0101puca|in|15.59|73.81|40
M\u0101nvi|in|15.99|77.05|42
M\u0101nsa|in|29.99|75.40|80
Mannargudi|in|10.67|79.45|63
Mann\u0101rakk\u0101t|in|10.99|76.46|51
Manm\u0101d|in|20.25|74.44|77
M\u0101jalgaon|in|19.16|76.21|48
Manjeri|in|11.12|76.12|89
M\u0101ngrol|in|21.12|70.11|59
Manglaur|in|29.79|77.88|46
Mangalore|in|12.92|74.86|417
Mangalagiri|in|16.43|80.57|59
Mandya|in|12.52|76.90|135
M\u0101ndvi|in|22.83|69.35|48
Mandsaur|in|24.07|75.07|125
Mandl\u0101|in|22.60|80.37|45
Mandapeta|in|16.86|81.93|49
Mancher\u0101l|in|18.87|79.43|78
Malk\u0101pur|in|20.89|76.20|65
M\u0101ler Kotla|in|30.53|75.88|114
M\u0101legaon|in|20.55|74.53|435
Malaut|in|30.21|74.48|77
Malappuram|in|11.04|76.08|62
Makr\u0101na|in|27.04|74.72|94
Mainpuri|in|27.23|79.03|95
Mahob\u0101|in|25.29|79.88|89
Mahmud\u0101b\u0101d|in|27.29|81.12|46
Mahb\u016Bbnagar|in|16.74|77.99|136
Mah\u0101samund|in|21.11|82.09|50
Madurai|in|9.92|78.12|910
Chennai|in|13.09|80.28|4328
Madhyamgram|in|22.69|88.45|161
Madhupur|in|24.27|86.64|51
Madhubani|in|26.35|86.07|72
Madhipura|in|25.92|86.79|51
Madgaon|in|15.28|73.96|87
Madanapalle|in|13.55|78.50|109
Machil\u012Bpatnam|in|16.19|81.14|193
M\u0101cherla|in|16.48|79.44|51
Lunglei|in|22.89|92.74|53
Ludhi\u0101na|in|30.91|75.85|1545
Lucknow|in|26.84|80.92|2472
Luckeesarai|in|25.18|86.09|90
Loni|in|28.75|77.29|165
Lonavla|in|18.75|73.41|59
Loh\u0101rdag\u0101|in|23.43|84.68|53
Limbdi|in|22.57|71.81|42
Latur|in|18.40|76.57|349
Lalitpur|in|24.69|78.42|126
Lakh\u012Bmpur|in|27.95|80.78|140
L\u0101harpur|in|27.71|80.90|56
L\u0101dn\u016Bn|in|27.65|74.40|60
Lachhmangarh S\u012Bkar|in|27.82|75.03|48
Kurnool|in|15.83|78.04|460
Kunnamkulam|in|10.65|76.07|64
Kundla|in|21.34|71.31|77
Kumbakonam|in|10.96|79.39|139
Kulti|in|23.73|86.84|305
K\u016Bkatpalli|in|17.48|78.41|342
Kuch\u0101man|in|27.15|74.86|57
Krishnanagar|in|23.41|88.49|146
Krishnagiri|in|12.52|78.21|66
Kozhikode|in|11.25|75.78|440
Kovv\u016Br|in|17.02|81.73|40
Kovilpatti|in|9.17|77.87|90
Kottayam|in|9.59|76.52|59
Kottag\u016Bdem|in|17.55|80.62|79
Kotputli|in|27.70|76.20|44
Kota|in|25.18|75.84|763
Kosi|in|27.79|77.44|52
Korba|in|22.35|82.70|419
Koratla|in|18.82|78.71|60
Kor\u0101put|in|18.81|82.71|41
Koppal|in|15.35|76.15|61
Kopargaon|in|19.88|74.48|65
Konnagar|in|22.71|88.34|76
Konch|in|25.99|79.15|53
Kolleg\u0101l|in|12.15|77.11|56
Kolh\u0101pur|in|16.70|74.23|516
Kol\u0101r|in|13.14|78.13|126
Kohima|in|25.67|94.11|92
Kod\u0101r|in|17.00|79.97|59
Koch Bih\u0101r|in|26.33|89.45|79
Kizhake Ch\u0101lakudi|in|10.30|76.34|49
Kishangarh|in|26.59|74.85|132
Kishanganj|in|26.10|87.96|95
K\u012Bratpur|in|29.51|78.21|60
Khurja|in|28.25|77.86|106
Khurda|in|20.18|85.62|43
Khopoli|in|18.79|73.35|64
Khekra|in|28.87|77.28|42
Khatauli|in|29.28|77.73|65
Khargone|in|21.82|75.61|95
Khardah|in|22.72|88.38|128
Kharar|in|30.75|76.65|46
Kharagpur|in|22.34|87.33|220
Khanna|in|30.71|76.22|117
Khandwa|in|21.82|76.35|183
Khammam|in|17.25|80.14|171
Kh\u0101mgaon|in|20.71|76.57|95
Khambh\u0101t|in|22.32|72.62|81
Khal\u012Bl\u0101b\u0101d|in|26.77|83.07|45
Khair\u0101b\u0101d|in|27.53|80.75|42
Khagaul|in|25.58|85.05|52
Khagaria|in|25.50|86.47|50
Khadki|in|18.56|73.85|76
Keshod|in|21.30|70.25|69
Kendr\u0101parha|in|20.50|86.42|44
K\u0101yankulam|in|9.18|76.50|64
K\u0101vali|in|14.92|79.99|83
K\u0101tr\u0101s|in|23.80|86.30|57
K\u0101toya|in|23.65|88.13|78
K\u0101tol|in|21.27|78.59|42
Katihar|in|25.54|87.57|193
Kathua|in|32.37|75.53|49
Kashipur|in|29.21|78.96|103
K\u0101sganj|in|27.81|78.65|99
K\u0101saragod|in|12.50|74.99|53
Karwar|in|14.81|74.13|64
Karur|in|10.96|78.08|77
K\u0101rsiy\u0101ng|in|26.88|88.28|46
Karn\u0101l|in|29.69|76.98|225
Kar\u012Bmnagar|in|18.44|79.13|229
Kar\u012Bmganj|in|24.87|92.36|55
Karauli|in|26.50|77.03|74
K\u0101ranja|in|20.48|77.49|65
K\u0101raikkudi|in|10.07|78.77|92
K\u0101raik\u0101l|in|10.92|79.83|80
Kar\u0101d|in|17.29|74.18|56
Kap\u016Brthala|in|31.38|75.38|93
Kapadvanj|in|23.02|73.07|45
Kanpur|in|26.47|80.35|2823
Kannauj|in|27.06|79.92|77
K\u0101nnang\u0101d|in|12.31|75.11|68
Kannad|in|20.26|75.14|42
Kanduk\u016Br|in|15.22|79.90|54
K\u0101ndi|in|23.96|88.04|55
K\u0101ndhla|in|29.32|77.27|43
Kanchipuram|in|12.84|79.70|155
K\u0101nk\u0101nhalli|in|12.55|77.42|51
K\u0101mthi|in|21.22|79.20|86
Cumbum|in|9.74|77.28|61
K\u0101m\u0101rh\u0101ti|in|22.67|88.37|333
K\u0101m\u0101reddi|in|18.32|78.34|71
Kalyani|in|22.98|88.48|93
Kaly\u0101n|in|19.24|73.14|1262
K\u0101lpi|in|26.12|79.73|44
K\u0101lna|in|23.22|88.36|54
Kallakkurichchi|in|11.74|78.96|40
K\u0101liy\u0101ganj|in|25.63|88.33|52
K\u0101limpong|in|27.07|88.48|43
K\u0101kin\u0101da|in|16.96|82.24|293
Kaithal|in|29.80|76.40|141
Kair\u0101na|in|29.40|77.21|80
Kadiri|in|14.11|78.16|81
Kadi|in|23.30|72.33|58
Kadayanallur|in|9.07|77.34|78
K\u0101nchr\u0101p\u0101ra|in|22.96|88.43|137
J\u016Bn\u0101gadh|in|21.52|70.46|184
Jumri Tilaiy\u0101|in|24.43|85.53|76
Jalandhar|in|31.33|75.58|785
Jorh\u0101t|in|26.76|94.20|69
Jal\u0101rpet|in|12.57|78.57|41
Jodhpur|in|26.27|73.01|921
Jodhpur|in|21.90|70.03|47
Jint\u016Br|in|19.61|76.69|42
J\u012Bnd|in|29.32|76.32|161
Jhunjhun\u016Bn|in|28.13|75.40|113
Jharsuguda|in|21.86|84.01|79
Jharia|in|23.74|86.41|87
Jh\u0101rgr\u0101m|in|22.45|86.99|58
Jh\u0101nsi|in|25.46|78.58|413
Jh\u0101l\u0101w\u0101r|in|24.60|76.16|52
Jhajjar|in|28.61|76.66|44
Jetpur|in|21.75|70.62|118
Jeypore|in|18.86|82.57|81
Jaunpur|in|25.75|82.69|170
Jatani|in|20.16|85.71|56
Jaspur|in|29.28|78.83|43
Jasdan|in|22.04|71.21|44
Jaor\u0101|in|23.64|75.13|67
Jangipur|in|24.47|88.08|83
Jangaon|in|17.73|79.15|48
J\u0101muria|in|23.70|87.08|160
Jam\u016B\u012B|in|24.93|86.23|78
Jamshedpur|in|22.80|86.19|616
Jamnagar|in|22.47|70.07|492
Jammu|in|32.74|74.87|466
Jammalamadugu|in|14.85|78.38|44
Jamkhandi|in|16.50|75.29|62
Jambusar|in|22.05|72.80|42
Jam\u0101lpur|in|25.31|86.49|101
Jalp\u0101iguri|in|26.52|88.73|108
Jalor|in|25.35|72.62|50
J\u0101lna|in|19.84|75.89|262
Jalgaon|in|21.00|75.57|429
J\u0101laun|in|26.15|79.34|55
J\u0101jpur|in|20.85|86.34|42
Jaisingpur|in|16.78|74.55|47
Jaisalmer|in|26.92|70.90|68
Jaipur|in|26.92|75.79|2712
Jah\u0101ng\u012Br\u0101b\u0101d|in|28.41|78.11|57
Jah\u0101n\u0101b\u0101d|in|25.21|84.99|96
Jagti\u0101l|in|18.79|78.92|99
Jagraon|in|30.79|75.47|65
Jaggayyapeta|in|16.89|80.10|41
Jagdalpur|in|19.08|82.02|76
Jag\u0101dhri|in|30.17|77.30|101
Jabalpur|in|23.17|79.95|1030
It\u0101rsi|in|22.61|77.76|101
It\u0101nagar|in|27.09|93.61|45
Isl\u0101mpur|in|26.27|88.19|56
Ingr\u0101j B\u0101z\u0101r|in|25.00|88.15|170
Indore|in|22.72|75.83|1837
Imphal|in|24.81|93.94|224
Ilkal|in|15.96|76.11|57
Idappadi|in|11.59|77.84|52
Ichalkaranji|in|16.69|74.46|274
Hyderabad|in|17.38|78.46|3598
Huns\u016Br|in|12.30|76.29|48
Hugli|in|22.91|88.40|177
Hubli|in|15.35|75.13|840
Hos\u016Br|in|12.74|77.83|104
Hospet|in|15.27|76.39|198
Hoskote|in|13.07|77.80|41
Hoshi\u0101rpur|in|31.54|75.91|158
Hoshang\u0101b\u0101d|in|22.75|77.73|109
Homn\u0101b\u0101d|in|17.77|77.13|41
Hodal|in|27.89|77.37|44
Hisar|in|29.15|75.72|296
Hiriy\u016Br|in|13.94|76.62|54
Hingoli|in|19.71|77.14|76
Hingangh\u0101t|in|20.55|78.84|98
Hindupur|in|13.83|77.49|133
Hindaun|in|26.73|77.04|96
Himatnagar|in|23.60|72.97|61
Hilsa|in|25.32|85.28|41
Haz\u0101rib\u0101gh|in|23.99|85.36|140
H\u0101veri|in|14.79|75.40|60
H\u0101thras|in|27.60|78.05|127
Hassan|in|13.01|76.10|129
H\u0101sim\u0101ra|in|26.75|89.35|40
Hasanpur|in|28.72|78.28|57
Harpanahalli|in|14.79|75.99|45
Harihar|in|14.51|75.81|78
Haridwar|in|29.95|78.16|186
Hardo\u012B|in|27.39|80.13|123
Harda Kh\u0101s|in|22.34|77.10|67
H\u0101pur|in|28.73|77.78|243
H\u0101ora|in|22.58|88.32|1028
Hanum\u0101ngarh|in|29.58|74.33|156
H\u0101nsi|in|29.10|75.96|82
H\u0101lol|in|22.50|73.47|46
H\u0101l\u012Bsahar|in|22.93|88.42|128
Haldwani|in|29.22|79.53|139
H\u0101j\u012Bpur|in|25.69|85.21|134
H\u0101bra|in|22.84|88.66|139
Gwalior|in|26.23|78.17|882
Gursah\u0101iganj|in|27.12|79.73|40
Gurgaon|in|28.46|77.03|197
Guntur|in|16.30|80.46|531
Guntakal Junction|in|15.17|77.36|121
Guna|in|24.65|77.31|154
Guml\u0101|in|23.04|84.54|45
Gumia|in|23.80|85.83|47
Gulbarga|in|17.34|76.84|484
Gul\u0101othi|in|28.59|77.79|47
G\u016Bd\u016Br|in|14.15|79.85|75
Gudiyatham|in|12.95|78.87|94
Gudiv\u0101da|in|16.44|81.00|116
Gudalur|in|9.68|77.25|47
Goyerk\u0101ta|in|26.70|89.03|66
Gos\u0101ba|in|22.17|88.80|223
Gorakhpur|in|29.45|75.67|1325
Gorakhpur|in|26.77|83.37|674
Gobichettipalayam|in|11.45|77.44|58
Gop\u0101lganj|in|26.47|84.44|64
Gondi\u0101|in|21.46|80.19|125
Gondal|in|21.96|70.80|102
Gond\u0101 City|in|27.13|81.95|134
Gola Gokarann\u0101th|in|28.08|80.47|59
Gokak|in|16.17|74.82|73
Goh\u0101na|in|29.14|76.70|56
Gohadi|in|26.43|78.44|52
Godhra|in|22.78|73.61|132
Godda|in|24.83|87.21|44
Gob\u0101rd\u0101nga|in|22.88|88.75|44
Go\u0101lp\u0101ra|in|26.18|90.63|51
G\u012Br\u012Bd\u012Bh|in|24.19|86.31|60
Ghaz\u012Bpur|in|25.58|83.59|103
Gh\u0101zi\u0101b\u0101d|in|28.67|77.44|1199
Gh\u0101ts\u012Bla|in|22.59|86.48|40
Gh\u0101tampur|in|26.15|80.17|40
Gh\u0101t\u0101l|in|22.66|87.73|55
Gaya|in|24.80|85.00|424
Guwahati|in|26.18|91.75|899
Garhwa|in|24.16|83.81|41
Gangoh|in|29.78|77.26|60
Gang\u0101wati|in|15.43|76.53|106
Gang\u0101r\u0101mpur|in|25.40|88.53|65
Gang\u0101pur|in|26.47|76.72|120
Gang\u0101nagar|in|29.92|73.87|232
Gang\u0101kher|in|18.97|76.75|46
Gandhinagar|in|23.22|72.68|196
G\u0101ndh\u012Bdh\u0101m|in|23.08|70.13|166
Gajraula|in|28.85|78.24|50
Gadw\u0101l|in|16.24|77.80|56
G\u0101darw\u0101ra|in|22.92|78.78|41
Gadag|in|15.43|75.63|163
Forbesganj|in|26.30|87.27|45
Ferozepore|in|30.93|74.61|102
F\u012Broz\u0101b\u0101d|in|27.15|78.40|306
F\u0101zilka|in|30.40|74.03|71
Fatwa|in|25.51|85.31|42
Fatehpur|in|27.99|74.96|83
Fatehpur|in|25.93|80.81|166
Fateh\u0101b\u0101d|in|29.52|75.46|66
Farrukh\u0101b\u0101d|in|27.39|79.58|241
Far\u012Bdpur|in|28.21|79.54|72
Far\u012Bdkot|in|30.67|74.76|77
Faridabad|in|28.41|77.31|1220
Fyz\u0101b\u0101d|in|26.78|82.15|153
Et\u0101wah|in|26.78|79.02|257
Erode|in|11.34|77.73|147
Emmigan\u016Br|in|15.77|77.48|81
Ellore|in|16.71|81.10|183
Durgapur|in|23.52|87.31|519
Durg|in|21.19|81.28|255
D\u016Bngarpur|in|23.84|73.71|45
Ganj Dundw\u0101ra|in|27.73|78.94|46
Dumraon|in|25.55|84.15|51
Dumka|in|24.27|87.25|48
Dam Dam|in|22.63|88.42|123
Dondaicha|in|21.32|74.57|46
Dombivli|in|19.22|73.08|1193
Dod Ball\u0101pur|in|13.29|77.54|79
D\u012Bsa|in|24.26|72.18|92
Diphu|in|25.84|93.43|57
D\u012Bnh\u0101ta|in|26.14|89.46|42
Dindigul|in|10.37|77.98|201
Dim\u0101pur|in|25.91|93.72|136
Digras|in|20.10|77.72|42
D\u012Bgl\u016Br|in|18.55|77.58|53
D\u012Bg|in|27.47|77.33|43
D\u012Bdw\u0101na|in|27.40|74.58|50
Dibrugarh|in|27.48|94.91|122
Diamond Harbour|in|22.19|88.18|40
Dh\u016Bri|in|30.37|75.87|54
Dhupg\u0101ri|in|26.59|89.01|41
Dhuli\u0101n|in|24.68|87.95|77
Dh\u016Blia|in|20.90|74.78|367
Dhuburi|in|26.02|89.99|63
Dhr\u0101ngadhra|in|22.99|71.47|76
Dhor\u0101ji|in|21.73|70.45|81
Dholka|in|22.73|72.44|55
Dhenk\u0101n\u0101l|in|20.66|85.60|62
Dhaulpur|in|26.69|77.88|102
Dharmavaram|in|14.41|77.72|114
Dharmapuri|in|12.13|78.16|66
Dharapuram|in|10.74|77.53|72
Dh\u0101r|in|22.59|75.30|82
Dhanb\u0101d|in|23.80|86.44|220
Dhamtari|in|20.71|81.55|87
Dh\u0101mpur|in|29.31|78.51|50
Dewas|in|22.97|76.06|261
Devakottai|in|9.95|78.82|42
Deoria|in|26.50|83.78|130
Deol\u0101li|in|19.94|73.83|53
Deoband|in|29.70|77.68|88
Delhi|in|28.65|77.23|10928
Dehri|in|24.90|84.18|130
Dehra D\u016Bn|in|30.32|78.03|522
Davangere|in|14.47|75.93|435
Dausa|in|26.89|76.34|73
Daund|in|18.47|74.58|45
Daudnagar|in|25.03|84.40|41
Datia|in|25.67|78.46|91
D\u0101rjiling|in|27.03|88.27|124
Darbhanga|in|26.15|85.90|287
Dandeli|in|15.27|74.62|52
Dinapore|in|25.64|85.05|153
Damoh|in|23.83|79.44|119
Daltonganj|in|24.04|84.07|78
Dohad|in|22.83|74.26|84
Daheg\u0101m|in|23.17|72.82|41
D\u0101h\u0101nu|in|19.97|72.71|49
D\u0101dri|in|28.55|77.55|71
Dabw\u0101li|in|29.95|74.74|62
Dabra|in|25.89|78.33|61
Dabhoi|in|22.18|73.43|56
Cuttack|in|20.46|85.88|580
Cuddapah|in|14.48|78.82|127
Cuddalore|in|11.76|79.77|159
Coimbatore|in|11.01|76.97|960
Cochin|in|9.94|76.26|605
Ch\u016Bru|in|28.30|74.97|104
Chur\u0101ch\u0101ndpur|in|24.33|93.67|48
Chopda|in|21.25|75.30|66
Chittaurgarh|in|24.89|74.62|107
Chittaranjan|in|23.86|86.90|45
Chitradurga|in|14.22|76.40|139
Chidawa|in|28.24|75.64|41
Ch\u012Br\u0101la|in|15.82|80.35|87
Chipl\u016Bn|in|17.53|73.51|51
Chint\u0101mani|in|13.40|78.05|72
Chilakal\u016Brupet|in|16.09|80.17|94
Chikmagal\u016Br|in|13.32|75.77|121
Chikhli|in|20.35|76.26|53
Chik Ball\u0101pur|in|13.44|77.73|58
Chidambaram|in|11.40|79.69|59
Chhindw\u0101ra|in|22.06|78.94|135
Chhibr\u0101mau|in|27.15|79.50|57
Chhatarpur|in|24.92|79.59|112
Ch\u0101pra|in|25.78|84.75|202
Chingleput|in|12.69|79.98|66
Chatr\u0101|in|24.21|84.87|47
Ch\u0101s|in|23.64|86.17|112
Charkhi D\u0101dri|in|28.59|76.27|51
Channapatna|in|12.65|77.21|67
Changan\u0101cheri|in|9.44|76.54|51
Ch\u0101nda|in|19.95|79.30|328
Ch\u0101ndpur|in|29.13|78.27|74
Chandigarh|in|30.74|76.79|961
Chanduasi|in|28.45|78.78|113
Chandannagar|in|22.86|88.37|181
Chamrajnagar|in|11.92|76.94|68
Ch\u0101mpa|in|22.04|82.64|41
Challakere|in|14.32|76.65|54
Ch\u0101lisgaon|in|20.46|75.02|96
Chakradharpur|in|22.68|85.63|41
Ch\u0101\u012Bb\u0101sa|in|22.55|85.80|66
Canning|in|22.31|88.66|42
Kannur|in|11.87|75.36|63
Kolkata|in|22.56|88.36|4631
Buxar|in|25.58|83.98|96
Burla|in|21.51|83.87|41
Burh\u0101npur|in|21.31|76.23|203
B\u016Bndi|in|25.44|75.64|99
Buld\u0101na|in|20.53|76.18|67
Bulandshahr|in|28.40|77.86|199
Budaun|in|28.04|79.13|162
Br\u0101jar\u0101jnagar|in|21.82|83.92|79
Brahmapur|in|19.31|84.79|325
Bot\u0101d|in|22.17|71.67|117
Borsad|in|22.41|72.90|60
Borivli|in|19.23|72.86|610
Bongaigaon|in|26.48|90.56|65
Mumbai|in|19.07|72.88|12692
Bolpur|in|23.66|87.70|71
Bok\u0101ro|in|23.79|85.96|419
Bodin\u0101yakkan\u016Br|in|10.01|77.35|76
Bodhan|in|18.66|77.89|74
Bobbili|in|18.57|83.36|53
Bisw\u0101n|in|27.50|81.00|53
Bishnupur|in|23.07|87.32|64
B\u012Bsalpur|in|28.29|79.80|68
Et\u0101wa|in|24.18|78.20|55
Bilimora|in|20.77|72.96|511
Bil\u0101spur|in|22.08|82.16|283
Bil\u0101ra|in|26.18|73.71|42
Bikramganj|in|25.21|84.26|43
B\u012Bkaner|in|28.02|73.31|576
Bijnor|in|29.37|78.14|85
Bijapur|in|16.82|75.72|271
Bih\u0101r Shar\u012Bf|in|25.20|85.52|244
B\u012Bdar|in|17.91|77.52|204
Biaora|in|23.92|76.91|42
Bhus\u0101val|in|21.04|75.79|183
Bhuj|in|23.25|69.67|133
Bhubaneshwar|in|20.27|85.83|762
Bhopal|in|23.25|77.40|1600
Bhong\u012Br|in|17.52|78.89|50
Bhiw\u0101ni|in|28.79|76.14|191
Bhiwandi|in|19.30|73.06|707
Bh\u012Bnm\u0101l|in|25.00|72.27|43
Bhind|in|26.57|78.79|174
Bh\u012Bmunipatnam|in|17.89|83.45|45
Bh\u012Bmavaram|in|16.54|81.52|143
Bh\u012Blw\u0101ra|in|25.35|74.64|326
Bhilai|in|21.21|81.43|625
Bhayandar|in|19.30|72.85|520
Bhaw\u0101nipatna|in|19.91|83.17|64
Bhavnagar|in|21.76|72.15|555
Bh\u0101tp\u0101ra|in|22.87|88.40|483
Bathinda|in|30.21|74.94|243
Bh\u0101t\u0101p\u0101ra|in|21.73|81.95|52
Bhar\u016Bch|in|21.69|72.98|154
Bharthana|in|26.75|79.22|41
Bharatpur|in|27.22|77.49|229
Bhand\u0101ra|in|21.17|79.65|90
Bhaisa|in|19.11|77.96|46
Bh\u0101galpur|in|25.24|86.97|362
Bhadreswar|in|22.82|88.34|122
Bhadr\u0101vati|in|13.85|75.71|164
Bhadrakh|in|21.05|86.52|99
Bhadr\u0101chalam|in|17.67|80.89|46
Bhadohi|in|25.40|82.57|79
Bhabhua|in|25.04|83.61|49
Beypore|in|11.17|75.81|71
Bet\u016Bl|in|21.90|77.90|92
Bettiah|in|26.80|84.50|127
Bellary|in|15.14|76.92|337
Belgaum|in|15.85|74.50|429
Bela|in|25.92|82.00|74
Begusarai|in|25.42|86.13|103
Be\u0101war|in|26.10|74.32|131
Bat\u0101la|in|31.81|75.20|145
Bast\u012B|in|26.79|82.72|115
B\u0101soda|in|23.85|77.94|69
Basmat|in|19.33|77.16|64
Basavakaly\u0101n|in|17.87|76.95|66
Barw\u0101ni|in|22.03|74.90|47
B\u0101runi|in|25.48|85.97|85
B\u0101ruipur|in|22.35|88.44|48
B\u0101rsi|in|18.23|75.69|111
Barpeta|in|26.32|91.01|49
Barn\u0101la|in|30.37|75.55|105
B\u0101rmer|in|25.75|71.39|89
B\u0101ri|in|26.65|77.62|56
Barhiya|in|25.29|86.02|43
B\u0101rh|in|25.48|85.71|50
Bargarh|in|21.33|83.62|69
Bareilly|in|28.37|79.43|745
B\u0101rdoli|in|21.12|73.11|58
Barddham\u0101n|in|23.26|87.86|302
Bar Bigha|in|25.22|85.73|42
Baraut|in|29.10|77.26|94
B\u0101r\u0101sat|in|22.72|88.48|298
B\u0101r\u0101sat|in|22.23|88.45|238
B\u0101r\u0101n|in|25.10|76.52|87
B\u0101ram\u016Bla|in|34.21|74.34|77
B\u0101r\u0101mati|in|18.15|74.58|54
B\u0101r\u0101kpur|in|22.77|88.36|148
B\u0101patla|in|15.90|80.47|70
B\u0101nsw\u0101ra|in|23.54|74.44|94
B\u0101nsb\u0101ria|in|22.95|88.40|108
B\u0101nkura|in|23.23|87.07|134
Bangarapet|in|12.99|78.18|43
Bangaon|in|25.87|86.51|60
Bangaon|in|23.05|88.83|112
Bengaluru|in|12.97|77.59|5104
B\u0101nda|in|25.48|80.33|152
B\u0101lurgh\u0101t|in|25.22|88.78|141
Balr\u0101mpur|in|27.43|82.19|77
B\u0101lotra|in|25.83|72.24|68
B\u0101li|in|22.65|88.34|297
Balasore|in|21.49|86.93|114
B\u0101l\u0101pur|in|20.67|76.77|42
Bal\u0101ng\u012Br|in|20.70|83.49|91
B\u0101l\u0101gh\u0101t|in|21.82|80.19|80
Baj Baj|in|22.48|88.18|76
Bail-Hongal|in|15.81|74.86|47
Baidyab\u0101ti|in|22.78|88.33|116
Bahraigh|in|27.57|81.59|182
Baheri|in|28.77|79.50|64
Baharampur|in|24.10|88.25|181
Bah\u0101durgarh|in|28.69|76.94|154
B\u0101ghpat|in|28.94|77.22|42
Bagalkot|in|16.19|75.70|97
Bagaha|in|27.10|84.09|104
Bagaha|in|24.53|85.06|91
Bad\u016Bria|in|22.74|88.79|50
Badlapur|in|19.16|73.27|105
Badagara|in|11.60|75.58|76
Bada Barab\u012Bl|in|22.11|85.39|57
Azamgarh|in|26.07|83.18|117
Ajodhya|in|26.80|82.20|53
\u0100vadi|in|13.11|80.11|250
Aurang\u0101b\u0101d|in|24.75|84.37|96
Aurangabad|in|19.88|75.34|1016
Auraiya|in|26.47|79.51|71
Attur|in|11.59|78.60|59
Attili|in|16.70|81.60|68
Atraul\u012B|in|28.03|78.29|48
Athni|in|16.73|75.06|42
Atarra|in|25.29|80.57|46
Ashta|in|23.02|76.72|45
Ashoknagar|in|24.58|77.73|65
\u0100sansol|in|23.68|86.98|504
\u0100rvi|in|21.00|78.23|42
Aruppukkottai|in|9.51|78.10|85
Arsikere|in|13.31|76.26|44
Arcot|in|12.91|79.32|52
Ar\u0101ria|in|26.15|87.51|67
Arni|in|12.67|79.29|63
Ar\u0101mb\u0101gh|in|22.88|87.78|61
Arakkonam|in|13.08|79.67|79
Arrah|in|25.56|84.66|224
Aonla|in|28.27|79.17|50
Ankleshwar|in|21.63|72.99|75
Anj\u0101r|in|23.11|70.03|67
Anjangaon|in|21.17|77.31|55
Angul|in|20.84|85.10|44
Anantnag|in|33.73|75.15|80
Anantapur|in|14.68|77.61|240
Anand|in|22.55|72.96|138
Anak\u0101palle|in|17.69|83.00|84
Amroha|in|28.90|78.47|176
Amritsar|in|31.62|74.88|1092
Amreli|in|21.60|71.21|100
Amr\u0101vati|in|20.93|77.75|604
Ambur|in|12.79|78.72|110
Ambik\u0101pur|in|23.12|83.20|73
Ambatt\u016Br|in|13.10|80.16|341
Amb\u0101la|in|30.36|76.80|147
Amb\u0101jog\u0101i|in|18.73|76.39|74
Amb\u0101h|in|26.70|78.23|41
Amarn\u0101th|in|19.20|73.17|218
Amalner|in|21.04|75.06|97
Amal\u0101puram|in|16.58|82.01|53
Alwar|in|27.56|76.63|283
Alappuzha|in|9.49|76.33|177
Allah\u0101b\u0101d|in|25.44|81.84|1073
Al\u012Bpur Du\u0101r|in|26.48|89.52|65
Al\u012Bgarh|in|27.88|78.07|753
Akot|in|21.10|77.06|87
Akola|in|20.71|77.00|429
Akiv\u012Bdu|in|16.58|81.38|40
Ajmer|in|26.45|74.64|518
Aizawl|in|23.73|92.72|265
Ahmadpur|in|18.71|76.94|40
Ahmadnagar|in|19.09|74.74|367
Ahmedabad|in|23.03|72.59|3720
Agra|in|27.18|78.02|1430
Agartala|in|23.84|91.28|203
\u0100doni|in|15.63|77.27|164
\u0100dil\u0101b\u0101d|in|19.67|78.54|119
Achalpur|in|21.26|77.51|111
\u0100bu Road|in|24.48|72.78|50
Abohar|in|30.14|74.20|131
Contai|in|21.78|87.75|89
Haldia|in|22.06|88.11|171
Bankra|in|22.60|88.28|56
Nangi|in|22.51|88.22|441
Pujali|in|22.47|88.15|45
Soy\u012Bbug|in|34.08|74.71|104
Panchkula|in|30.69|76.85|200
Greater Noida|in|28.50|77.54|294
Mohali|in|30.68|76.72|123
Pithampur|in|22.60|75.70|68
Barbil|in|22.10|85.38|53
Airoli|in|19.15|73.00|100
Kotkapura|in|30.58|74.83|81
Vapi|in|20.37|72.90|71
Noida|in|28.58|77.33|294
Singrauli|in|24.20|82.68|186
Jaigaon|in|26.85|89.38|159
Bellampalli|in|19.06|79.49|67
Gaddi Annaram|in|17.37|78.52|54
Kanuru|in|16.29|81.25|44
Lal Bahadur Nagar|in|17.35|78.56|262
Malkajgiri|in|17.45|78.53|150
Mandamarri|in|18.97|79.47|66
Chinnachowk|in|14.48|78.84|64
Kyathampalle|in|19.67|78.53|42
Gajuwaka|in|17.70|83.22|259
Ponnur|in|16.07|80.55|57
Quthbullapur|in|17.50|78.46|226
Palwancha|in|17.58|80.68|69
Sathupalli|in|17.25|80.87|40
Serilingampalle|in|17.49|78.30|151
Ashoknagar Kalyangarh|in|22.86|88.64|111
Ramagundam|in|18.75|79.47|235
Thoothukudi|in|8.77|78.13|411
Gadag-Betageri|in|15.42|75.62|173
Kultali|in|21.90|88.40|188
Deoli|in|28.50|77.23|120
Cherthala|in|9.68|76.34|46
Savarkundla|in|21.34|71.30|74
Zaxo|iq|37.15|42.69|95
Umm Qa\u015Fr|iq|30.04|47.92|108
Tozkhurmato|iq|34.89|44.63|60
Tikr\u012Bt|iq|34.62|43.68|42
S\u012Bnah|iq|36.81|43.04|129
S\u0101marr\u0101\u2019|iq|34.20|43.89|159
Al-Hamdaniya|iq|36.27|43.38|50
Koysinceq|iq|36.08|44.63|45
Kirkuk|iq|35.47|44.39|601
Karbala|iq|32.62|44.02|434
Erbil|iq|36.18|44.01|933
\u1E28alabjah|iq|35.18|45.99|57
Soran|iq|36.65|44.54|125
Dihok|iq|36.87|42.99|284
Jamjam\u0101l|iq|35.53|44.83|76
Baqubah|iq|33.75|44.61|153
Balad|iq|34.01|44.15|42
Baghdad|iq|33.34|44.40|7216
Az Zubayr|iq|30.39|47.70|123
A\u015F \u015Euwayrah|iq|32.93|44.78|42
As Sulaym\u0101n\u012Byah|iq|35.56|45.43|723
As Samawah|iq|31.33|45.29|153
Ash Sha\u0163rah|iq|31.41|46.17|83
Ash Sh\u0101m\u012Byah|iq|31.96|44.60|58
Ar Rumaythah|iq|31.53|45.20|47
Ramadi|iq|33.42|43.31|275
Nasiriyah|iq|31.06|46.26|400
Najaf|iq|32.03|44.35|483
Al Musayyib|iq|32.78|44.29|43
Al Miqd\u0101d\u012Byah|iq|33.98|44.94|51
Mosul|iq|36.34|43.12|1740
Al K\u016Bt|iq|32.51|45.82|315
Kufa|iq|32.05|44.44|110
Kh\u0101li\u015F|iq|33.81|44.53|70
Al Hind\u012Byah|iq|32.55|44.23|57
Al \u1E28illah|iq|32.46|44.42|290
Al \u1E28ayy|iq|32.17|46.04|78
Al F\u0101w|iq|29.97|48.47|105
Al Fall\u016Bjah|iq|33.35|43.79|190
Basrah|iq|30.51|47.78|2600
Al \u2018Az\u012Bz\u012Byah|iq|32.91|45.06|45
Al \u2018Am\u0101rah|iq|31.84|47.14|323
Ad D\u012Bw\u0101n\u012Byah|iq|31.99|44.93|319
Ab\u016B Ghurayb|iq|33.31|44.18|900
Alvand|ir|36.19|50.06|90
\u0100z\u0101dshahr|ir|34.79|48.57|514
Kahr\u012Bz|ir|34.38|47.06|767
N\u016Br\u0101b\u0101d|ir|34.07|47.97|74
\u012Astg\u0101h-e R\u0101h \u0100han-e Garms\u0101r|ir|35.23|52.31|49
Qarchak|ir|35.43|51.58|252
Shahre Jadide Andisheh|ir|35.68|51.02|80
Khorramdarreh|ir|36.21|49.20|51
Yasuj|ir|30.67|51.59|97
\u0100z\u0101dshahr|ir|37.09|55.17|48
Zarand|ir|30.81|56.56|59
Zanj\u0101n|ir|36.68|48.50|357
Yazd|ir|31.90|54.37|478
Var\u0101m\u012Bn|ir|35.32|51.65|180
Torbat-e \u1E28eydar\u012Byeh|ir|35.27|59.22|126
Tehran|ir|35.69|51.42|7153
Hashtpar|ir|37.80|48.91|45
T\u0101kest\u0101n|ir|36.07|49.70|71
Tak\u0101b|ir|36.40|47.11|52
Tabriz|ir|38.08|46.29|1425
Tabas|ir|33.60|56.92|50
Sonqor|ir|34.78|47.60|43
Sirjan|ir|29.45|55.68|208
Sh\u016Bshtar|ir|32.05|48.85|78
Sh\u016Bsh|ir|32.19|48.24|52
Sh\u012Brv\u0101n|ir|37.40|57.93|83
Shiraz|ir|29.61|52.53|1250
Shahr-e Kord|ir|32.33|50.86|129
Shahr-e B\u0101bak|ir|30.12|55.12|52
Semnan|ir|35.58|53.39|125
S\u0101veh|ir|35.02|50.36|176
Sari|ir|36.56|53.06|255
Saqqez|ir|36.25|46.27|151
Sanandaj|ir|35.31|47.00|349
Salm\u0101s|ir|38.20|44.77|82
Sh\u0101h\u012Bn Dezh|ir|36.68|46.57|41
Sabzevar|ir|36.21|57.68|226
R\u016Bdsar|ir|37.14|50.29|48
Rob\u0101\u0163 Kar\u012Bm|ir|35.48|51.08|63
R\u0101var|ir|31.27|56.81|40
Rasht|ir|37.28|49.59|595
Rafsanj\u0101n|ir|30.41|55.99|148
Q\u016Bch\u0101n|ir|37.11|58.51|112
Qorveh|ir|35.17|47.81|88
Qom|ir|34.64|50.88|900
Qazvin|ir|36.27|50.00|334
Q\u0101\u2019en|ir|33.73|59.18|40
Sarpol-e Z\u0304ah\u0101b|ir|34.46|45.86|52
P\u012Bshv\u0101|ir|35.31|51.73|54
Piranshahr|ir|36.70|45.14|62
P\u0101rs\u0101b\u0101d|ir|39.65|47.92|102
Oshnav\u012Byeh|ir|37.04|45.10|51
Or\u016Bm\u012Byeh|ir|37.55|45.08|577
Om\u012Bd\u012Byeh|ir|30.76|49.70|47
N\u016Br\u0101b\u0101d|ir|30.11|51.52|64
Nowshahr|ir|36.65|51.50|40
Neysh\u0101b\u016Br|ir|36.21|58.80|221
Neyr\u012Bz|ir|29.20|54.33|46
Nek\u0101|ir|36.65|53.30|49
Naz\u0327ar\u0101b\u0101d|ir|35.95|50.61|213
Naqadeh|ir|36.96|45.39|74
Nah\u0101vand|ir|34.19|48.37|76
M\u012Bn\u0101b|ir|27.13|57.09|71
M\u012B\u0101ndo\u0101b|ir|36.97|46.11|133
Meybod|ir|32.25|54.02|52
Masjed Soleym\u0101n|ir|31.94|49.30|112
Mashhad|ir|36.32|59.57|2307
Marvdasht|ir|29.87|52.80|149
Mar\u012Bv\u0101n|ir|35.52|46.18|92
Marand|ir|38.43|45.77|124
Mal\u0101yer|ir|34.30|48.82|177
Mal\u0101rd|ir|35.67|50.98|57
Mah\u0101b\u0101d|ir|36.76|45.72|162
Langar\u016Bd|ir|37.20|50.15|68
K\u016Bhdasht|ir|33.53|47.61|100
Khowy|ir|38.55|44.95|175
Khorramshahr|ir|30.44|48.18|331
Khorramabad|ir|33.49|48.36|330
Khomeyn|ir|33.64|50.08|77
Khalkh\u0101l|ir|37.62|48.53|51
Kermanshah|ir|34.31|47.06|621
Kerman|ir|30.28|57.08|578
K\u0101zer\u016Bn|ir|29.62|51.65|95
K\u0101shmar|ir|35.24|58.47|96
Karaj|ir|35.83|50.99|1448
Kang\u0101var|ir|34.50|47.97|53
K\u0101my\u0101r\u0101n|ir|34.80|46.94|62
\u012Al\u0101m|ir|33.64|46.42|141
Hars\u012Bn|ir|34.27|47.59|58
Hamad\u0101n|ir|34.80|48.51|528
Gorg\u0101n|ir|36.84|54.44|245
Gonbad-e K\u0101v\u016Bs|ir|37.25|55.17|131
Gon\u0101b\u0101d|ir|34.35|58.68|43
Golp\u0101yeg\u0101n|ir|33.45|50.29|45
Bandar-e Gen\u0101veh|ir|29.58|50.52|53
F\u012Br\u016Bz\u0101b\u0101d|ir|28.84|52.57|67
Fas\u0101|ir|28.94|53.65|98
Esfar\u0101yen|ir|37.08|57.51|60
Shahrud|ir|36.42|54.98|132
Dogonbadan|ir|30.36|50.80|95
Dehlor\u0101n|ir|32.69|47.27|46
Dehdasht|ir|30.79|50.56|70
S\u016Bsangerd|ir|31.56|48.19|41
D\u0101r\u0101b|ir|28.75|54.54|63
D\u0101mgh\u0101n|ir|36.17|54.34|68
Chen\u0101r\u0101n|ir|36.65|59.12|47
Ch\u0101l\u016Bs|ir|36.66|51.42|70
Bushehr|ir|28.97|50.84|165
B\u016Bk\u0101n|ir|36.52|46.21|213
Bor\u016Bjerd|ir|33.90|48.75|252
Bor\u016Bjen|ir|31.97|51.29|53
Bor\u0101zj\u0101n|ir|29.27|51.22|86
Bojn\u016Brd|ir|37.47|57.33|192
B\u012Brjand|ir|32.87|59.22|197
B\u012Bj\u0101r|ir|35.87|47.61|54
Bon\u0101b|ir|37.34|46.06|80
Behshahr|ir|36.69|53.55|94
Behbah\u0101n|ir|30.60|50.24|79
B\u0101neh|ir|36.00|45.89|105
Bandar-e Anzal\u012B|ir|37.47|49.46|111
Bandar Abbas|ir|27.19|56.28|352
Bam|ir|29.11|58.36|99
B\u0101bolsar|ir|36.70|52.65|48
B\u0101bol|ir|36.55|52.68|203
Azn\u0101|ir|33.61|48.93|47
\u0100st\u0101neh-ye Ashraf\u012Byeh|ir|37.26|49.94|43
Asad\u0101b\u0101d|ir|34.78|48.12|60
Ardak\u0101n|ir|32.31|54.02|59
Ardab\u012Bl|ir|38.25|48.29|411
Ar\u0101k|ir|34.09|49.70|504
\u0100mol|ir|36.47|52.35|199
Alvand|ir|36.32|49.17|75
Shahr\u012B\u0101r|ir|35.66|51.06|59
Al\u012Bg\u016Bdarz|ir|33.40|49.69|91
Akbar\u0101b\u0101d|ir|29.25|52.78|98
Ahvaz|ir|31.32|48.68|841
Ahar|ir|38.48|47.07|94
\u0100byek|ir|36.07|50.55|55
Abhar|ir|36.15|49.22|70
\u0100b\u0101deh|ir|31.16|52.65|57
Abadan|ir|30.34|48.30|370
Rehn\u0101n|ir|32.68|51.60|49
Najaf\u0101b\u0101d|ir|32.63|51.37|223
Khomeyn\u012B Shahr|ir|32.69|51.54|277
Fal\u0101varj\u0101n|ir|32.56|51.51|50
Isfahan|ir|32.65|51.67|1547
Z\u0101bol|ir|31.03|61.49|122
Zahedan|ir|29.50|60.86|552
Torbat-e J\u0101m|ir|35.24|60.62|59
Sarakhs|ir|36.54|61.16|46
Kh\u0101sh|ir|28.22|61.22|70
Iranshahr|ir|27.20|60.68|131
Chabahar|ir|25.29|60.64|47
Pasragad Branch|ir|34.78|48.47|788
Reykjav\xEDk|is|64.14|-21.90|119
Vittoria|it|36.95|14.53|51
Trapani|it|38.02|12.54|59
Siracusa|it|37.08|15.29|97
Reggio Calabria|it|38.11|15.66|169
Ragusa|it|36.93|14.72|61
Quartu Sant'Elena|it|39.23|9.25|67
Patern\xF2|it|37.57|14.90|46
Palermo|it|38.13|13.34|648
Modica|it|36.86|14.76|41
Misterbianco|it|37.52|15.01|46
Messina|it|38.19|15.55|220
Mazara del Vallo|it|37.66|12.59|46
Marsala|it|37.80|12.44|78
Gela|it|37.07|14.24|74
Crotone|it|39.08|17.13|49
Cosenza|it|39.30|16.25|64
Catanzaro|it|38.88|16.60|79
Catania|it|37.49|15.07|291
Caltanissetta|it|37.49|14.06|57
Cagliari|it|39.23|9.12|149
Bagheria|it|38.08|13.51|53
Alcamo|it|37.98|12.96|44
Acireale|it|37.61|15.17|49
Viterbo|it|42.42|12.11|47
Vigevano|it|45.31|8.85|58
Vicenza|it|45.55|11.55|107
Viareggio|it|43.87|10.25|49
Verona|it|45.43|10.98|219
Vercelli|it|45.32|8.42|46
Venice|it|45.44|12.33|51
Velletri|it|41.69|12.78|48
Varese|it|45.82|8.83|77
Udine|it|46.07|13.24|98
Trieste|it|45.65|13.78|187
Treviso|it|45.67|12.24|78
Trento|it|46.07|11.12|80
Trani|it|41.28|16.41|54
Torre del Greco|it|40.79|14.37|86
Torre Annunziata|it|40.75|14.45|44
Turin|it|45.07|7.69|870
Terni|it|42.56|12.64|97
Taranto|it|40.46|17.25|181
Soccavo|it|40.85|14.19|45
Siena|it|43.32|11.33|43
Settimo Torinese|it|45.14|7.77|44
Sesto San Giovanni|it|45.53|9.23|77
Sesto Fiorentino|it|43.83|11.20|46
Seregno|it|45.65|9.21|43
Secondigliano|it|40.90|14.27|43
Scandicci|it|43.75|11.19|45
Scafati|it|40.76|14.54|49
Savona|it|44.31|8.48|58
Sassari|it|40.73|8.56|92
San Severo|it|41.69|15.38|55
San Remo|it|43.82|7.78|47
San Giorgio a Cremano|it|40.83|14.34|45
San Benedetto del Tronto|it|42.96|13.88|46
Salerno|it|40.68|14.79|126
Rome|it|41.89|12.51|2319
Rivoli|it|45.07|7.51|46
Rimini|it|44.06|12.57|119
Rho|it|45.53|9.04|47
Reggio nell'Emilia|it|44.70|10.63|133
Ravenna|it|44.41|12.20|81
Prato|it|43.88|11.10|182
Pozzuoli|it|40.84|14.10|46
Potenza|it|40.64|15.81|56
Civitanova Marche|it|43.30|13.72|41
Portici|it|40.82|14.34|56
Pordenone|it|45.96|12.66|50
Ponticelli|it|40.85|14.33|52
Pistoia|it|43.93|10.92|74
Pisa|it|43.71|10.40|77
Pianura|it|40.86|14.17|58
Piacenza|it|45.05|9.69|93
Pescara|it|42.46|14.20|117
Pesaro|it|43.91|12.92|77
Perugia|it|43.11|12.39|120
Pavia|it|45.19|9.16|66
Parma|it|44.80|10.33|146
Padova|it|45.41|11.89|204
Paderno Dugnano|it|45.57|9.16|46
Olbia|it|40.92|9.50|43
Novara|it|45.45|8.62|93
Nocera Inferiore|it|40.75|14.65|45
Nichelino|it|45.00|7.65|48
Nettuno|it|41.46|12.66|45
Naples|it|40.85|14.27|959
Monza|it|45.58|9.27|120
Montesilvano Marina|it|42.51|14.15|46
Moncalieri|it|45.00|7.68|49
Molfetta|it|41.20|16.60|60
Modena|it|44.65|10.93|159
Milan|it|45.46|9.19|1237
Mestre|it|45.49|12.25|148
Matera|it|40.67|16.60|55
Massa|it|44.04|10.14|65
Marcianise|it|41.03|14.30|40
Marano di Napoli|it|40.90|14.19|50
Manfredonia|it|41.63|15.92|53
Lucca|it|43.84|10.50|82
Lodi|it|45.31|9.50|41
Livorno|it|43.54|10.33|154
Lido di Ostia|it|41.73|12.28|79
Legnano|it|45.60|8.92|58
Lecco|it|45.86|9.40|47
Lecce|it|40.35|18.17|81
Latina|it|41.47|12.90|76
La Spezia|it|44.10|9.82|88
Imola|it|44.36|11.71|53
Grosseto|it|42.76|11.11|61
Gravina in Puglia|it|40.82|16.42|42
Giugliano in Campania|it|40.93|14.20|80
Genoa|it|44.40|8.94|580
Gallarate|it|45.66|8.79|50
Fuorigrotta|it|40.83|14.20|72
Frosinone|it|41.64|13.34|45
Forl\xEC|it|44.22|12.04|94
Foligno|it|42.95|12.70|48
Foggia|it|41.46|15.55|137
Florence|it|43.78|11.25|349
Ferrara|it|44.84|11.62|93
Faenza|it|44.29|11.88|42
Ercolano|it|40.81|14.35|54
Desio|it|45.62|9.20|40
Cuneo|it|44.39|7.55|46
Cremona|it|45.13|10.02|60
Corato|it|41.15|16.41|47
Como|it|45.81|9.08|82
Cologno Monzese|it|45.53|9.28|46
Collegno|it|45.08|7.57|47
Civitavecchia|it|42.09|11.80|48
Cinisello Balsamo|it|45.56|9.21|71
Chioggia|it|45.22|12.28|42
Chieti|it|42.35|14.16|44
Cesena|it|44.14|12.24|79
Cerignola|it|41.27|15.90|54
Cava D\xE8 Tirreni|it|40.70|14.71|48
Castellammare di Stabia|it|40.70|14.49|66
Casoria|it|40.91|14.29|58
Caserta|it|41.07|14.33|73
Cascina|it|43.68|10.55|41
Casalnuovo di Napoli|it|40.91|14.34|46
Carrara|it|44.08|10.10|59
Carpi Centro|it|44.78|10.88|53
Capannori|it|43.84|10.57|41
Busto Arsizio|it|45.61|8.85|80
Brindisi|it|40.63|17.94|79
Brescia|it|45.54|10.21|185
Bolzano|it|46.49|11.34|99
Bologna|it|44.49|11.34|366
Bitonto|it|41.11|16.69|52
Bisceglie|it|41.24|16.50|54
Biella|it|45.56|8.06|43
Bergamo|it|45.70|9.67|114
Benevento|it|41.13|14.78|49
Battipaglia|it|40.61|14.98|47
Barletta|it|41.31|16.28|93
Bari|it|41.12|16.87|277
Aversa|it|40.97|14.21|53
Avellino|it|40.91|14.79|48
Asti|it|44.90|8.21|61
Ascoli Piceno|it|42.85|13.57|42
Arezzo|it|43.46|11.88|76
Aprilia|it|41.59|12.65|41
Anzio|it|41.45|12.62|45
Andria|it|41.23|16.30|98
Ancona|it|43.59|13.50|90
Altamura|it|40.83|16.55|68
Alessandria|it|44.91|8.61|64
Afragola|it|40.92|14.31|63
Acilia-Castel Fusano-Ostia Antica|it|41.76|12.33|129
Acerra|it|40.94|14.37|54
Guidonia Montecelio|it|41.99|12.72|68
Lamezia Terme|it|38.96|16.31|71
Spanish Town|jm|17.99|-76.96|145
Portmore|jm|17.95|-76.88|103
Montego Bay|jm|18.47|-77.92|83
May Pen|jm|17.96|-77.25|45
Mandeville|jm|18.04|-77.51|47
Kingston|jm|18.00|-76.79|938
W\u0101d\u012B as S\u012Br|jo|31.95|35.82|181
Sa\u1E29\u0101b|jo|31.87|36.00|40
M\u0101dab\u0101|jo|31.72|35.79|82
Ma'an|jo|30.20|35.73|50
Irbid|jo|32.56|35.85|307
Zarqa|jo|32.07|36.09|793
As Sal\u0163|jo|32.04|35.73|80
Ar Ramth\u0101|jo|32.56|36.01|75
Amman|jo|31.96|35.95|1276
Mafraq|jo|32.34|36.21|57
Al Jubayhah|jo|32.01|35.90|47
Aqaba|jo|29.53|35.01|95
\u2018Ajl\u016Bn|jo|32.33|35.75|126
Russeifa|jo|32.02|36.05|268
Rukban|jo|33.31|38.70|85
Atsugi|jp|35.44|139.37|229
Akashi|jp|34.66|135.01|297
Zushi|jp|35.29|139.58|60
Zama|jp|35.49|139.39|135
Yukuhashi|jp|33.73|130.98|71
Y\u016Bki|jp|36.30|139.88|52
Yoshikawa|jp|35.89|139.84|61
Yono|jp|35.88|139.63|1078
Yonago|jp|35.43|133.33|141
Yokosuka|jp|35.28|139.67|429
Yokohama|jp|35.43|139.65|3574
Yokkaichi|jp|34.97|136.62|296
Youkaichi|jp|35.12|136.20|45
Yawata|jp|34.87|135.70|72
Honmachi|jp|32.50|130.60|104
Yashio|jp|35.82|139.84|81
Yao|jp|34.62|135.60|273
Yanagawa|jp|33.17|130.40|40
Yamaguchi|jp|34.18|131.47|146
Yaizu|jp|34.87|138.32|121
Utsunomiya|jp|36.57|139.88|450
Urayasu|jp|35.67|139.89|144
Uozu|jp|36.80|137.40|46
Uji|jp|34.89|135.80|193
Ueno-ebisumachi|jp|34.76|136.13|62
Ueda|jp|36.40|138.28|127
Ube|jp|33.94|131.25|174
Tsuyama|jp|35.05|134.00|90
Tsushima|jp|35.17|136.72|68
Tsurusaki|jp|33.25|131.69|77
Tsuruoka|jp|38.72|139.82|100
Tsuruga|jp|35.65|136.06|68
Tsubame|jp|37.66|138.93|44
Tsu|jp|34.73|136.52|163
Toyota|jp|35.08|137.15|362
Toyooka|jp|35.54|134.82|47
Toyonaka|jp|34.78|135.47|384
Toyokawa|jp|34.82|137.40|121
Toyohashi|jp|34.77|137.38|378
Toyama|jp|36.70|137.22|326
Tottori|jp|35.50|134.23|154
Tosu|jp|33.37|130.52|64
Tondabayashich\u014D|jp|34.50|135.60|133
Tomioka|jp|36.25|138.90|49
Tomigusuku|jp|26.19|127.68|56
Tokyo|jp|35.69|139.69|8337
Tokuyama|jp|34.05|131.82|101
Tokushima|jp|34.07|134.57|267
Tokorozawa|jp|35.80|139.47|339
Tokoname|jp|34.88|136.85|50
Toki|jp|35.35|137.18|61
T\u014Dkamachi|jp|37.13|138.77|41
Tochigi|jp|36.38|139.73|82
Tenri|jp|34.58|135.83|71
Tatsunoch\u014D-tominaga|jp|34.86|134.55|40
Tateyama|jp|34.98|139.87|50
Tatebayashi|jp|36.25|139.53|81
Nishi-Tokyo-shi|jp|35.73|139.54|195
Tanabe|jp|34.82|135.77|66
Tanabe|jp|33.73|135.37|70
Tamano|jp|34.52|133.95|68
Tamana|jp|32.95|130.57|46
Tamamura|jp|36.30|139.12|43
Taketoyo|jp|34.85|136.92|42
Takefu|jp|35.90|136.17|76
Takayama|jp|36.13|137.25|67
Takatsuki|jp|34.85|135.62|354
Takasaki|jp|36.33|139.02|241
Takarazuka|jp|34.80|135.36|220
Takaoka|jp|36.75|137.02|170
Takamatsu|jp|34.33|134.05|334
Takaishi|jp|34.52|135.43|61
Takahama|jp|34.92|136.98|41
Tajimi|jp|35.32|137.13|108
Tagawa|jp|33.63|130.80|52
Suzuka|jp|34.88|136.58|191
Suzaka|jp|36.65|138.32|54
Suwa|jp|36.04|138.11|55
Suita|jp|34.76|135.52|352
Sugito|jp|36.03|139.73|50
S\u014Dka|jp|35.84|139.80|231
S\u014Dja|jp|34.68|133.75|57
Shizuoka|jp|34.98|138.38|702
Shirone|jp|37.76|139.02|41
Shiraoka|jp|36.02|139.66|51
Shiojiri|jp|36.10|137.97|67
Shimonoseki|jp|33.95|130.95|246
Shimodate|jp|36.30|139.98|64
Minato|jp|34.22|135.15|375
Shimada|jp|34.82|138.18|76
Shiki|jp|35.83|139.58|65
Shibukawa|jp|36.48|139.00|48
Shibata|jp|37.95|139.33|81
Seto|jp|35.23|137.10|134
Satsumasendai|jp|31.82|130.30|73
Satte|jp|36.07|139.73|55
Sasebo|jp|33.17|129.73|237
Sasayama|jp|35.07|135.22|47
Sano|jp|36.32|139.58|83
Sanj\u014D|jp|37.62|138.95|83
Sandach\u014D|jp|34.88|135.23|133
Sakurai|jp|34.50|135.85|63
Saku|jp|36.22|138.48|69
Sakata|jp|38.92|139.85|100
Sakaidech\u014D|jp|34.32|133.84|57
Sakai|jp|34.58|135.47|782
Sakado|jp|35.96|139.39|97
Saiki|jp|32.95|131.90|49
Saga|jp|33.23|130.30|165
Sabae|jp|35.95|136.18|66
Ry\u016B\u014D|jp|35.65|138.50|43
Oyama|jp|36.30|139.80|160
\u014Ctsu|jp|35.00|135.87|298
\u014Cta|jp|36.30|139.37|152
Osaka|jp|34.69|135.50|2592
Onomichi|jp|34.42|133.20|91
Onoda|jp|34.00|131.18|44
Ono|jp|34.85|134.93|50
\u014Cmuta|jp|33.03|130.45|132
\u014Cmura|jp|32.92|129.95|90
\u014Cme|jp|35.78|139.24|149
Okegawa|jp|36.00|139.56|75
Okazaki|jp|34.95|137.17|352
Okayama|jp|34.65|133.93|640
Okaya|jp|36.06|138.05|54
Ojiya|jp|37.30|138.80|41
\u014Cita|jp|33.23|131.60|449
\u014Ci|jp|35.85|139.52|51
\u014Cgaki|jp|35.35|136.62|151
Odawara|jp|35.26|139.16|203
\u014Cbu|jp|35.02|136.95|78
Obita|jp|32.82|129.88|45
Numazu|jp|35.10|138.87|204
Numata|jp|36.63|139.05|46
Nonoichi|jp|36.53|136.62|48
N\u014Dgata|jp|33.74|130.72|57
Noda|jp|35.95|139.87|121
Nobeoka|jp|32.58|131.67|122
Nishio|jp|34.87|137.05|103
Nishinomiya-hama|jp|34.72|135.33|469
Niitsu-honch\u014D|jp|37.80|139.12|66
Niihama|jp|33.96|133.31|123
Niigata|jp|37.89|139.01|505
Nichinan|jp|31.60|131.37|44
Naze|jp|28.37|129.48|41
Narutoch\u014D-mitsuishi|jp|34.20|134.61|64
Nara-shi|jp|34.69|135.80|367
Nanao|jp|37.05|136.97|45
Nakatsugawa|jp|35.48|137.50|55
Nakatsu|jp|33.60|131.19|67
Nakano|jp|36.75|138.37|43
Nakama|jp|33.82|130.71|47
Naha|jp|26.22|127.68|301
Nagoya|jp|35.18|136.91|2191
Nago|jp|26.62|127.99|60
Nagasaki|jp|32.75|129.88|410
Nagareyama|jp|35.86|139.90|156
Nagaoka|jp|37.45|138.85|195
Nagano|jp|36.65|138.18|360
Nagahama|jp|35.38|136.27|62
Nabari|jp|34.62|136.08|88
Musashino|jp|35.71|139.56|137
Muk\u014D|jp|34.97|135.70|53
Moriyama|jp|35.07|135.98|69
Moriguchi|jp|34.73|135.57|148
Mizunami|jp|35.37|137.25|43
Miyazaki|jp|31.92|131.42|311
Miyakonoj\u014D|jp|31.73|131.07|131
Mitsuke|jp|37.53|138.93|43
Mitsukaid\u014D|jp|36.02|139.98|41
Mishima|jp|35.12|138.92|113
Mino|jp|34.83|135.47|129
Minamirinkan|jp|35.50|139.44|224
Miki|jp|34.80|134.98|75
Mihara|jp|34.40|133.08|80
Matsut\u014D|jp|36.52|136.57|68
Matsumoto|jp|36.23|137.97|211
Matsue|jp|35.48|133.05|157
Matsudo|jp|35.78|139.90|470
Matsubara|jp|34.57|135.55|131
Masuda|jp|34.67|131.85|49
Marugame|jp|34.28|133.78|82
Maizuru|jp|35.45|135.33|92
Maebashi|jp|36.40|139.08|283
Maebaru-ch\u016B\u014D|jp|33.56|130.20|70
Machida|jp|35.54|139.45|400
Kyoto|jp|35.02|135.75|1460
Kusatsu|jp|35.02|135.97|128
Kurume|jp|33.32|130.52|238
Kure|jp|34.23|132.57|197
Kurayoshi|jp|35.43|133.82|48
Kurashiki|jp|34.58|133.77|438
Kumamoto|jp|32.81|130.69|680
Kumagaya|jp|36.13|139.39|156
Kukich\u016B\u014D|jp|36.07|139.67|73
Kudamatsu|jp|34.00|131.87|53
Koshigaya|jp|35.89|139.79|317
K\u014Dnosu|jp|36.07|139.52|88
K\u014Dnan|jp|35.33|136.87|100
Komoro|jp|36.32|138.43|46
Komono|jp|35.00|136.52|41
Komatsushimach\u014D|jp|34.00|134.58|43
Komatsu|jp|36.40|136.45|109
Komaki|jp|35.28|136.92|151
Kokubunji|jp|35.70|139.48|119
Kokubu-matsuki|jp|31.73|130.77|58
Koga|jp|36.18|139.72|58
Koga|jp|33.73|130.47|60
K\u014Dfu|jp|35.67|138.57|190
Kochi|jp|33.55|133.53|336
Kobe|jp|34.69|135.18|1528
Kitakyushu|jp|33.85|130.85|998
Kishiwada|jp|34.47|135.37|206
Kisarazu|jp|35.38|139.93|123
Kiry\u016B|jp|36.40|139.33|110
Kazo|jp|36.12|139.60|71
Kawasaki|jp|35.52|139.72|1307
Kawanishi|jp|34.82|135.42|161
Kawaguchi|jp|35.81|139.71|469
Kawagoe|jp|35.91|139.49|338
Kasukabe|jp|35.98|139.75|207
Kasugai|jp|35.25|136.97|299
Kashiwazaki|jp|37.37|138.55|86
Kashiwa|jp|35.86|139.98|340
Kashihara-shi|jp|34.51|135.79|125
Kashihara|jp|34.58|135.62|79
Kasaoka|jp|34.51|133.50|58
Kariya|jp|34.98|136.98|139
Karatsu|jp|33.44|129.97|78
Kanuma|jp|36.55|139.73|95
Kanoya|jp|31.38|130.85|82
Kan\u2019onjich\u014D|jp|34.13|133.65|44
Kannabech\u014D-yahiro|jp|34.56|133.42|41
Kanazawa|jp|36.60|136.62|459
Kameoka|jp|35.00|135.58|97
Kamakura|jp|35.31|139.55|166
Kakogawach\u014D-honmachi|jp|34.77|134.83|272
Kakegawa|jp|34.77|138.02|84
Kakamigahara|jp|35.42|136.87|132
Kashima-shi|jp|35.97|140.64|66
Kaizuka|jp|34.45|135.35|93
Kainan|jp|34.15|135.21|43
Kagoshima|jp|31.57|130.55|555
Kadoma|jp|34.74|135.57|132
Izumo|jp|35.37|132.77|89
Izumisano|jp|34.42|135.32|101
Izumi\u014Dtsu|jp|34.50|135.40|81
Izumi|jp|34.48|135.43|189
Iwatsuki|jp|35.96|139.70|109
Iwata|jp|34.70|137.85|89
Iwakura|jp|35.28|136.87|48
Iwakuni|jp|34.16|132.22|104
Iwai|jp|36.05|139.90|42
Iwade|jp|34.25|135.32|56
Itoman|jp|26.13|127.67|57
It\u014D|jp|34.97|139.08|72
Itami|jp|34.78|135.40|194
Ishigaki|jp|24.34|124.16|45
Isesaki|jp|36.32|139.20|131
Isehara|jp|35.40|139.31|103
Ise|jp|34.48|136.70|97
Isahaya|jp|32.84|130.04|97
Inuyama|jp|35.38|136.94|74
Inazawa|jp|35.25|136.78|102
Ina|jp|35.83|137.95|62
Imarich\u014D-k\u014D|jp|33.27|129.88|58
Imaichi|jp|36.72|139.68|64
Ikoma|jp|34.68|135.70|118
Ikeda|jp|34.82|135.43|99
Iizuka|jp|33.64|130.69|78
Iida|jp|35.52|137.82|107
Ichinomiya|jp|35.30|136.80|280
Ibaraki|jp|34.82|135.57|274
Honj\u014D|jp|36.24|139.19|62
Hondomachi-hondo|jp|32.46|130.17|41
H\u014Dfu|jp|34.05|131.57|117
Hita|jp|33.32|130.94|61
Hisai-motomachi|jp|34.67|136.47|42
Hiroshima|jp|34.40|132.45|1144
Hiratsuka|jp|35.33|139.34|259
Hirakata|jp|34.81|135.65|406
Hino|jp|35.67|139.40|172
Himimachi|jp|36.86|136.99|55
Himeji|jp|34.82|134.70|481
Hikone|jp|35.25|136.25|111
Hekinan|jp|34.88|136.98|69
Hatsukaichi|jp|34.35|132.33|77
Hatogaya-honch\u014D|jp|35.83|139.74|53
Hashimoto|jp|34.32|135.62|57
Hany\u016B|jp|36.17|139.53|59
Hann\u014D|jp|35.85|139.32|86
Handa|jp|34.88|136.93|116
Hamamatsu|jp|34.70|137.73|605
Hamakita|jp|34.80|137.78|87
Hamada|jp|34.88|132.08|46
Hagi|jp|34.40|131.42|44
Hadano|jp|35.37|139.22|174
Hachi\u014Dji|jp|35.66|139.32|579
\u014Cmihachiman|jp|35.13|136.10|69
Gy\u014Dda|jp|36.14|139.46|86
Gushikawa|jp|26.36|127.87|65
Gotenba|jp|35.32|138.94|84
Ginowan|jp|26.26|127.76|92
Gifu-shi|jp|35.42|136.76|398
Gamag\u014Dri|jp|34.83|137.23|81
Futtsu|jp|35.31|139.82|52
Fukuyama|jp|34.48|133.37|383
Fukuroi|jp|34.75|137.92|63
Fukuoka|jp|33.60|130.42|1392
Nishifukuma|jp|33.77|130.47|43
Fukui-shi|jp|36.06|136.22|249
Fukuchiyama|jp|35.30|135.12|69
Fujisawa|jp|35.35|139.48|395
Fujioka|jp|36.25|139.07|63
Fujinomiya|jp|35.22|138.62|122
Fujieda|jp|34.87|138.27|133
Fuji|jp|35.17|138.68|240
Fuch\u016Bch\u014D|jp|34.57|133.24|51
Dait\u014Dch\u014D|jp|34.71|135.62|130
Ch\u014Dfu|jp|35.66|139.55|213
Chiry\u016B|jp|35.00|137.03|67
Chino|jp|35.99|138.15|57
Chikushino-shi|jp|33.50|130.52|100
Chigasaki|jp|35.34|139.40|232
Chichibu|jp|35.99|139.08|59
Beppu|jp|33.28|131.50|125
Atami|jp|35.09|139.05|41
Ashiya|jp|34.73|135.30|89
Ashikaga|jp|36.33|139.45|160
Annaka|jp|36.33|138.90|48
Anj\u014D|jp|34.96|137.08|178
Anan|jp|33.92|134.65|55
Amagi|jp|33.42|130.65|42
Amagasaki|jp|34.72|135.42|442
Kariya|jp|34.75|134.39|52
Ageoshimo|jp|35.97|139.61|219
Okinawa|jp|26.34|127.80|125
Hikari|jp|33.95|131.95|46
Hasuda|jp|35.97|139.65|65
Kamifukuoka|jp|35.87|139.51|52
Sayama|jp|35.85|139.41|161
Fussa|jp|35.74|139.32|62
Asaka|jp|35.80|139.60|128
Wako|jp|35.79|139.62|77
Shimotoda|jp|35.81|139.69|119
Kimitsu|jp|35.35|139.87|92
Miura|jp|35.14|139.62|51
Wakayama|jp|34.23|135.17|351
Uwajima|jp|33.22|132.56|59
Saij\u014D|jp|33.92|133.18|59
Matsuyama|jp|33.84|132.77|443
Yotsukaid\u014D|jp|35.65|140.17|87
Yonezawa|jp|37.91|140.12|94
Yamagata|jp|38.23|140.37|255
Yachimata|jp|35.65|140.32|83
Ushiku|jp|35.97|140.13|80
Tsukuba|jp|36.20|140.10|176
Toride|jp|35.90|140.08|81
Tomiya|jp|38.39|140.89|43
T\u014Dgane|jp|35.55|140.37|66
Tend\u014D|jp|38.35|140.37|65
Sukagawa|jp|37.28|140.38|69
Shiroi|jp|35.80|140.07|55
Shiogama|jp|38.32|141.03|60
Shinj\u014D|jp|38.76|140.30|41
Sendai|jp|38.27|140.87|1063
Sawara|jp|35.88|140.50|47
Sakura|jp|35.72|140.23|183
Sagae|jp|38.37|140.27|44
Ry\u016Bgasaki|jp|35.90|140.18|86
\u014Ctawara|jp|36.87|140.03|59
\u014Cami|jp|35.52|140.32|53
Narita|jp|35.78|140.32|101
Naka|jp|36.05|140.17|47
Moriya|jp|35.93|140.00|57
Morioka|jp|39.70|141.15|295
Mooka|jp|36.43|140.02|66
Mobara|jp|35.43|140.30|97
Mizusawa|jp|39.13|141.13|61
Miyako|jp|39.65|141.94|52
Mito|jp|36.35|140.45|247
Kuroiso|jp|36.97|140.05|61
K\u014Driyama|jp|37.40|140.38|341
Kitakami|jp|39.28|141.12|94
Kitaibaraki|jp|36.79|140.75|51
Katsuta|jp|36.38|140.53|156
Katori-shi|jp|35.90|140.50|83
Kamaishi|jp|39.28|141.87|43
Iwanuma|jp|38.10|140.86|42
Iwaki|jp|37.05|140.88|357
Ishioka|jp|36.18|140.27|52
Ishinomaki|jp|38.42|141.30|117
Ichinoseki|jp|38.92|141.13|63
Ichihara|jp|35.52|140.08|284
Hitachi|jp|36.60|140.65|186
Higashine|jp|38.44|140.40|46
Hanamaki|jp|39.38|141.12|73
Furukawa|jp|38.57|140.96|76
Fukushima|jp|37.75|140.47|294
Chiba|jp|35.60|140.12|920
Asahi|jp|35.72|140.65|42
Ami|jp|36.03|140.20|48
Akita|jp|39.72|140.12|320
Abiko|jp|35.87|140.02|132
Wakkanai|jp|45.41|141.67|42
Tomakomai|jp|42.64|141.60|175
Mutsu|jp|41.29|141.22|49
Takikawa|jp|43.55|141.91|45
Sapporo|jp|43.07|141.35|1883
Otofuke|jp|42.99|143.20|41
Otaru|jp|43.19|141.00|144
\u014Cdate|jp|40.27|140.56|65
Obihiro|jp|42.92|143.20|174
Noshiro|jp|40.21|140.03|51
Muroran|jp|42.32|140.99|96
Misawa|jp|40.69|141.39|43
Kushiro|jp|42.98|144.37|184
Kitami|jp|43.80|143.89|113
Iwamizawa|jp|43.20|141.76|85
Ishikari|jp|43.24|141.35|57
Kitahiroshima|jp|42.98|141.57|62
Hirosaki|jp|40.59|140.47|175
Hakodate|jp|41.78|140.74|276
Hachinohe|jp|40.50|141.50|239
Ebetsu|jp|43.11|141.55|134
Chitose|jp|42.82|141.65|93
Asahikawa|jp|43.77|142.36|357
Aomori|jp|40.82|140.73|298
Abashiri|jp|44.02|144.27|42
Goshogawara|jp|40.80|140.44|49
Nanto-shi|jp|36.57|136.91|55
Neyagawa|jp|34.77|135.63|239
Hitachi-Naka|jp|36.40|140.53|157
Inashiki|jp|35.96|140.32|47
Kurobe-shi|jp|36.90|137.45|43
\u014Cnoj\u014D|jp|33.54|130.48|95
Minokamo|jp|35.48|137.02|52
Guj\u014D|jp|35.74|136.96|47
J\u014Detsu|jp|37.15|138.24|204
Saitama|jp|35.91|139.66|1193
Higashimurayama|jp|35.75|139.47|151
Arashiyama|jp|35.01|135.68|50
Dazaifu|jp|33.51|130.52|71
Kamigy\u014D-ku|jp|35.03|135.76|83
Fujiyoshida|jp|35.44|138.80|49
Kuwana|jp|35.05|136.67|140
Hokuto|jp|35.83|138.40|45
Wajir|ke|1.75|40.06|46
Voi|ke|-3.40|38.56|45
Thika|ke|-1.03|37.07|200
Nyeri|ke|-0.42|36.95|51
Nakuru|ke|-0.31|36.07|260
Nairobi|ke|-1.28|36.82|2751
Mumias|ke|0.33|34.49|45
Mombasa|ke|-4.05|39.66|800
Meru|ke|0.05|37.66|47
Malindi|ke|-3.22|40.12|118
Lugulu|ke|0.39|34.30|41
Kitale|ke|1.02|35.01|75
Kisumu|ke|-0.10|34.76|216
Kilifi|ke|-3.63|39.85|46
Kapenguria|ke|1.24|35.11|56
Kakamega|ke|0.28|34.75|63
Iten|ke|0.67|35.51|42
Homa Bay|ke|-0.53|34.46|40
Garissa|ke|-0.45|39.65|68
Eldoret|ke|0.52|35.27|218
Busia|ke|0.46|34.11|52
Bungoma|ke|0.56|34.56|56
Ol Kalou|ke|-0.27|36.38|48
Balykchy|kg|42.46|76.19|40
Tokmok|kg|42.84|75.30|63
Uzgen|kg|40.77|73.30|40
Osh|kg|40.53|72.80|200
Naryn|kg|41.43|75.99|52
Karakol|kg|42.49|78.39|70
Kara-Balta|kg|42.81|73.85|63
Jalal-Abad|kg|40.93|73.00|76
Bishkek|kg|42.87|74.59|900
Phnom Penh|kh|11.56|104.92|1574
Ta Khmau|kh|11.48|104.95|52
Takeo|kh|10.99|104.78|844
Siem Reap|kh|13.36|103.86|139
Pursat|kh|12.54|103.92|52
Phum\u012D V\xE9al Sr\xEA|kh|10.98|104.78|44
Paoy Paet|kh|13.66|102.56|79
Sihanoukville|kh|10.61|103.53|157
Kampong Chhnang|kh|12.25|104.67|75
Kampong Cham|kh|11.99|105.46|62
Battambang|kh|13.10|103.20|150
Tarawa|ki|1.33|172.98|40
Moroni|km|-11.70|43.26|43
W\u014Fnsan|kp|39.15|127.44|329
Sunch\u2019\u014Fn|kp|39.43|125.93|437
Songnim|kp|38.75|125.64|152
Sariw\u014Fn|kp|38.51|125.76|310
Pyongyang|kp|39.03|125.75|3222
P\u2019y\u014Fngs\u014Fng|kp|39.25|125.87|100
Ongjin|kp|37.93|125.36|64
Namp\u2019o|kp|38.74|125.41|455
Kaes\u014Fng|kp|37.97|126.55|338
H\u016Dngnam|kp|39.83|127.62|346
Hamh\u016Dng|kp|39.92|127.54|559
Haeju|kp|38.04|125.71|222
Chaery\u014Fng-\u016Dp|kp|38.40|125.62|53
Anju|kp|39.62|125.66|50
Yuktae-dong|kp|40.02|128.16|76
\u016Ciju|kp|40.20|124.53|50
Sin\u016Diju|kp|40.10|124.40|288
Rajin|kp|42.26|130.28|66
Manp\u2019o|kp|41.15|126.29|117
Kilju|kp|40.96|129.33|64
Kanggye|kp|40.97|126.59|210
Hyesan-dong|kp|41.40|128.19|98
Hyesan|kp|41.40|128.18|193
Hongw\u014Fn|kp|40.03|127.96|71
Hoery\u014Fng|kp|42.44|129.75|44
Chongjin|kp|41.80|129.78|327
Yeonil|kr|36.00|129.35|41
Eisen|kr|36.82|128.63|85
Eisen|kr|35.97|128.93|56
Yangsan|kr|35.34|129.03|72
Yangp'y\u014Fng|kr|37.49|127.49|83
Yangju|kr|37.83|127.06|180
W\u014Fnju|kr|37.35|127.95|243
Wanju|kr|35.85|127.15|84
Ulsan|kr|35.54|129.32|963
Uijeongbu-si|kr|37.74|127.05|479
Daejeon|kr|36.35|127.38|1475
Daegu|kr|35.87|128.59|2567
Boryeong|kr|36.35|126.60|62
T\u2019aebaek|kr|37.18|128.99|49
Suwon|kr|37.29|127.01|1243
Suncheon|kr|34.95|127.49|231
Seoul|kr|37.57|126.98|10349
Seosan|kr|36.78|126.45|74
Sokcho|kr|38.21|128.59|89
Sangju|kr|36.42|128.16|56
Santyoku|kr|37.44|129.17|42
Busan|kr|35.10|129.03|3679
Bucheon-si|kr|37.50|126.78|851
Pohang|kr|36.03|129.36|500
Osan|kr|37.15|127.07|159
Asan|kr|36.78|127.00|98
Okcheon|kr|36.30|127.57|57
Kosong|kr|38.38|128.47|62
Nonsan|kr|36.20|127.08|44
Nangen|kr|35.41|127.39|58
Naju|kr|35.03|126.72|42
Munsan|kr|37.86|126.78|43
Mungyeong|kr|36.59|128.20|82
Muan|kr|34.99|126.48|76
Mokpo|kr|34.81|126.39|268
Miryang|kr|35.49|128.75|53
Masan|kr|35.13|126.83|434
Gyeongsan-si|kr|35.82|128.74|130
Gyeongju|kr|35.84|129.21|155
Kwangyang|kr|34.98|127.59|89
Gwangju|kr|37.41|127.26|82
Gwangju|kr|35.15|126.92|1417
Guri-si|kr|37.60|127.14|195
Gunsan|kr|35.98|126.71|243
Gumi|kr|36.11|128.34|291
Goyang-si|kr|37.66|126.83|1073
Gongju|kr|36.46|127.12|72
Kyosai|kr|34.85|128.59|72
Koesan|kr|36.81|127.79|44
Koch'ang|kr|35.43|126.70|73
Kimje|kr|35.80|126.89|45
Kimhae|kr|35.23|128.88|356
Gimcheon|kr|36.12|128.12|150
Gijang|kr|35.24|129.21|43
Gapyeong|kr|37.83|127.51|55
Gangneung|kr|37.75|128.87|181
Iksan|kr|35.94|126.95|284
Incheon|kr|37.46|126.71|2628
Icheon-si|kr|37.28|127.44|196
Hwasun|kr|35.06|126.99|60
Hwaseong-si|kr|37.21|126.82|476
Hongseong|kr|36.60|126.67|89
Hongch\u2019\u014Fn|kr|37.69|127.89|75
Hayang|kr|35.91|128.82|40
Chuncheon|kr|37.87|127.73|210
Jeonju|kr|35.82|127.15|711
Cheongju-si|kr|36.64|127.49|635
Cheonan|kr|36.81|127.15|365
Chinju|kr|35.19|128.08|307
Chinch'\u014Fn|kr|36.86|127.44|61
Jeju City|kr|33.51|126.52|408
Changwon|kr|35.23|128.68|550
Anyang-si|kr|37.39|126.93|634
Anseong|kr|37.01|127.27|69
Ansan-si|kr|37.32|126.82|651
Andong|kr|36.57|128.72|129
Sinhyeon|kr|34.88|128.63|83
Yeosu|kr|34.76|127.66|296
Tonghae|kr|37.54|129.11|101
Pubal|kr|37.29|127.51|63
Seongnam-si|kr|37.44|127.14|1032
Hanam|kr|37.54|127.21|135
Hwado|kr|37.65|127.31|106
Namyangju|kr|37.64|127.21|91
Ungsang|kr|35.41|129.17|83
Wabu|kr|37.59|127.22|97
Naes\u014F|kr|35.25|128.52|81
Hwaw\u014Fn|kr|35.80|128.50|65
Kwangmy\u014Fng|kr|37.48|126.87|358
Sinan|kr|34.83|126.11|53
Seogwipo|kr|33.25|126.56|156
Changnyeong|kr|35.54|128.50|75
Sejong|kr|36.59|127.29|230
Jeongeup|kr|35.60|126.92|140
Yeongam|kr|34.80|126.70|55
\u1E28awall\u012B|kw|29.33|48.03|164
Ar Riqqah|kw|29.15|48.09|52
Kuwait City|kw|29.37|47.98|60
Al Fa\u1E29\u0101\u1E29\u012Bl|kw|29.08|48.13|68
Al Farw\u0101n\u012Byah|kw|29.28|47.96|87
Al A\u1E29mad\u012B|kw|29.08|48.08|637
\u015Eab\u0101\u1E29 as S\u0101lim|kw|29.26|48.06|139
Zhanaozen|kz|43.34|52.86|104
Oral|kz|51.23|51.37|200
Qulsary|kz|46.95|54.02|51
Karagandy|kz|49.80|73.10|452
Atyrau|kz|47.12|51.88|180
Aktobe|kz|50.28|57.21|262
Aktau|kz|43.65|51.17|147
Zyryanovsk|kz|49.73|84.27|45
Zhezqazghan|kz|47.78|67.77|104
Dzhetygara|kz|52.19|61.20|43
Taraz|kz|42.90|71.37|358
Turkestan|kz|43.30|68.25|97
Temirtau|kz|50.05|72.96|171
Talghar|kz|43.30|77.24|42
Taldykorgan|kz|45.02|78.37|117
Shymkent|kz|42.30|69.60|414
Shchuchinsk|kz|52.94|70.19|47
Shakhtinsk|kz|49.71|72.59|42
Semey|kz|50.43|80.27|293
Sarkand|kz|45.41|79.92|77
Soran|kz|49.79|72.84|43
Rudnyy|kz|52.97|63.12|124
Kyzylorda|kz|44.85|65.51|300
Kostanay|kz|53.21|63.62|210
Kapshagay|kz|43.87|77.06|42
Petropavl|kz|54.87|69.15|201
Pavlodar|kz|52.28|76.97|329
Ust-Kamenogorsk|kz|49.97|82.61|319
Lisakovsk|kz|52.55|62.50|40
Baikonur|kz|45.62|63.32|70
Ridder|kz|50.34|83.51|53
Kokshetau|kz|53.28|69.40|124
Kentau|kz|43.52|68.50|57
Aksu|kz|52.04|76.93|45
Ekibastuz|kz|51.72|75.32|121
Balqash|kz|46.85|75.00|81
Arkalyk|kz|50.25|66.92|42
Nur-Sultan|kz|51.18|71.45|346
Almaty|kz|43.26|76.93|2001
Stepnogorsk|kz|52.35|71.88|47
Vientiane|la|17.97|102.60|197
Savannakhet|la|16.57|104.76|67
Pakse|la|15.12|105.80|88
Thakh\xE8k|la|17.41|104.83|85
Luang Prabang|la|19.89|102.14|47
Zahl\xE9|lb|33.85|35.90|78
Tripoli|lb|34.43|35.84|229
Tyre|lb|33.27|35.19|135
Sidon|lb|33.56|35.37|164
Jounieh|lb|33.98|35.62|96
Habbo\xFBch|lb|33.41|35.48|98
Beirut|lb|33.89|35.50|1916
Nabat\xEEy\xE9 et Tahta|lb|33.38|35.48|120
Ghazieh|lb|33.52|35.37|50
Welisara|lk|7.03|79.90|41
Vavuniya|lk|8.75|80.50|60
Valvedditturai|lk|9.82|80.17|78
Trincomalee|lk|8.58|81.23|108
Ratnapura|lk|6.69|80.40|48
Puttalam|lk|8.04|79.83|46
Point Pedro|lk|9.82|80.23|90
Pita Kotte|lk|6.89|79.90|118
Negombo|lk|7.21|79.84|137
Dehiwala-Mount Lavinia|lk|6.84|79.87|220
Moratuwa|lk|6.77|79.88|185
Matara|lk|5.95|80.54|76
Maharagama|lk|6.85|79.93|67
Sri Jayewardenepura Kotte|lk|6.88|79.91|116
Kotikawatta|lk|6.93|79.91|65
Kolonnawa|lk|6.93|79.88|58
Katunayaka|lk|7.17|79.89|85
Kandy|lk|7.29|80.63|112
Kalmunai|lk|7.41|81.83|100
Jaffna|lk|9.67|80.01|169
Hendala|lk|6.99|79.88|57
Galle|lk|6.05|80.21|93
Devinuwara|lk|5.93|80.59|45
Dambulla|lk|7.86|80.65|67
Colombo|lk|6.94|79.85|648
Batticaloa|lk|7.71|81.69|87
Battaramulla South|lk|6.90|79.92|76
Badulla|lk|6.98|81.06|48
Anuradhapura|lk|8.31|80.41|61
Monrovia|lr|6.30|-10.80|940
Gbarnga|lr|7.00|-9.47|46
Maseru|ls|-29.32|27.48|118
Mafeteng|ls|-29.82|27.24|57
Leribe|ls|-28.87|28.05|48
Vilnius|lt|54.69|25.28|542
\u0160iauliai|lt|55.93|23.32|131
Panev\u0117\u017Eys|lt|55.73|24.35|117
Mazeikiai|lt|56.32|22.33|41
Marijampol\u0117|lt|54.56|23.35|48
Klaip\u0117da|lt|55.71|21.14|192
Kaunas|lt|54.90|23.91|375
Alytus|lt|54.40|24.04|71
Luxembourg|lu|49.61|6.13|77
Ventspils|lv|57.39|21.56|43
Riga|lv|56.95|24.11|743
Liep\u0101ja|lv|56.50|21.01|85
J\u016Brmala|lv|56.97|23.77|54
Jelgava|lv|56.65|23.71|62
Daugavpils|lv|55.88|26.53|112
Tobruk|ly|32.09|23.95|121
Darnah|ly|32.77|22.64|79
Benghazi|ly|32.11|20.07|651
At T\u0101j|ly|24.20|23.29|46
Al Marj|ly|32.49|20.83|85
Al Bay\u1E11\u0101\u2019|ly|32.76|21.76|75
Ajdabiya|ly|30.76|20.23|134
Zuw\u0101rah|ly|32.93|12.08|45
Zliten|ly|32.47|14.57|110
Yafran|ly|32.06|12.53|68
Tarhuna|ly|32.44|13.63|211
Tripoli|ly|32.89|13.19|1151
Tagiura|ly|32.88|13.35|100
Sirte|ly|31.21|16.59|128
\u015Eabr\u0101tah|ly|32.79|12.49|102
Sabh\u0101|ly|27.04|14.43|130
Murzuq|ly|25.92|13.92|44
Mi\u015Fr\u0101tah|ly|32.38|15.09|386
Zawiya|ly|32.75|12.73|186
Gharyan|ly|32.17|13.02|85
Bani Walid|ly|31.75|13.98|46
Az Z\u0101w\u012Byah|ly|32.76|12.73|200
Ubari|ly|26.59|12.78|43
Al Ajaylat|ly|32.76|12.38|131
Al Khums|ly|32.65|14.26|202
Al Jad\u012Bd|ly|27.05|14.40|126
Smara|ma|26.74|-11.67|42
Youssoufia|ma|32.25|-8.53|65
Tiznit|ma|29.70|-9.73|55
Tirhanim\xEEne|ma|35.24|-3.95|56
Tiflet|ma|33.89|-6.31|70
T\xE9touan|ma|35.58|-5.37|326
Temara|ma|33.93|-6.91|314
Taza|ma|34.21|-4.01|142
Taroudant|ma|30.47|-8.88|71
Taourirt|ma|34.41|-2.90|83
Tan-Tan|ma|28.44|-11.10|62
Tangier|ma|35.77|-5.80|688
Souq Larb\u2019a al Gharb|ma|34.69|-6.00|44
Sidi Slimane|ma|34.26|-5.93|79
Sidi Qacem|ma|34.22|-5.71|75
Sidi Bennour|ma|32.65|-8.43|40
Settat|ma|33.00|-7.62|119
Sefrou|ma|33.83|-4.83|65
Sale|ma|34.05|-6.80|903
Safi|ma|32.30|-9.24|288
Rabat|ma|34.01|-6.83|1656
Oulad Te\xEFma|ma|30.39|-9.21|67
Oujda-Angad|ma|34.68|-1.91|405
Oued Zem|ma|32.86|-6.57|85
Ouezzane|ma|34.80|-5.58|59
Ouarzazat|ma|30.92|-6.89|57
Nador|ma|35.17|-2.93|129
Mohammedia|ma|33.69|-7.38|188
Midelt|ma|32.69|-4.75|45
Mekn\xE8s|ma|33.89|-5.55|546
Marrakesh|ma|31.63|-8.00|839
Larache|ma|35.19|-6.16|109
Ksar El Kebir|ma|35.00|-5.90|109
Khouribga|ma|32.88|-6.91|168
Khenifra|ma|32.93|-5.66|74
Kenitra|ma|34.26|-6.58|367
Kasba Tadla|ma|32.60|-6.27|41
Jerada|ma|34.31|-2.16|44
Ifrane|ma|33.53|-5.11|74
Guercif|ma|34.23|-3.35|58
Guelmim|ma|28.99|-10.06|98
Fnidek|ma|35.85|-5.36|54
Al Fqih Ben \xC7alah|ma|32.50|-6.69|84
F\xE8s|ma|34.03|-5.00|965
Essaouira|ma|31.51|-9.77|71
El Jadid|ma|33.26|-8.51|148
Imzouren|ma|35.15|-3.85|40
Casablanca|ma|33.59|-7.61|3145
Berkane|ma|34.92|-2.32|81
Beni Mellal|ma|32.34|-6.35|166
Berrechid|ma|33.27|-7.59|94
Azrou|ma|33.43|-5.22|48
Khemisset|ma|33.82|-6.07|107
Al Hoce\xEFma|ma|35.25|-3.94|396
Agadir|ma|30.42|-9.60|698
Skhirate|ma|33.85|-7.03|45
Errachidia|ma|31.93|-4.43|92
Sal\xE9 Al Jadida|ma|34.00|-6.74|200
Tiraspol|md|46.84|29.63|157
R\xEEbni\u0163a|md|47.77|29.01|55
Chisinau|md|47.01|28.86|636
Bender|md|46.83|29.48|110
B\u0103l\u0163i|md|47.76|27.93|125
Podgorica|me|42.44|19.26|136
Nik\u0161i\u0107|me|42.77|18.94|58
Toamasina|mg|-18.15|49.40|206
Toliara|mg|-23.35|43.67|115
T\xF4lanaro|mg|-25.03|46.98|45
Soavinandriana|mg|-19.17|46.73|40
Mananara|mg|-16.17|49.77|41
Mahajanga|mg|-15.72|46.32|155
Fianarantsoa|mg|-21.45|47.09|167
Antsiranana|mg|-12.32|49.29|83
Antsirabe|mg|-19.87|47.03|186
Antanifotsy|mg|-19.65|47.32|71
Antananarivo|mg|-18.91|47.54|1391
Amparafaravola|mg|-17.59|48.22|52
Ambovombe|mg|-25.18|46.09|67
Ambilobe|mg|-13.20|49.05|56
Ambatondrazaka|mg|-17.83|48.42|43
Veles|mk|41.72|21.78|58
Tetovo|mk|42.01|20.97|73
Strumica|mk|41.44|22.64|46
Shtip|mk|41.75|22.20|48
Skopje|mk|42.00|21.43|475
Prilep|mk|41.35|21.56|74
Ohrid|mk|41.12|20.80|55
Kumanovo|mk|42.13|21.71|76
Gostivar|mk|41.80|20.91|51
Bitola|mk|41.03|21.33|87
\u010Cair|mk|42.02|21.44|65
Kisela Voda|mk|41.95|21.50|58
Centar \u017Dupa|mk|41.48|20.56|45
Sikasso|ml|11.32|-5.67|145
S\xE9gou|ml|13.43|-6.22|93
Mopti|ml|14.48|-4.18|108
Markala|ml|13.70|-6.07|54
Koutiala|ml|12.39|-5.46|99
Kolokani|ml|13.57|-8.03|49
Kayes|ml|14.45|-11.44|78
Kati|ml|12.74|-8.07|43
Gao|ml|16.27|-0.04|87
Bamako|ml|12.65|-8.00|1297
Yenangyaung|mm|20.47|94.87|111
Nyaungdon|mm|17.04|95.64|40
Yamethin|mm|20.43|96.14|60
Wakema|mm|16.60|95.18|43
Twante|mm|16.71|95.93|47
Taungoo|mm|18.94|96.43|107
Thongwa|mm|16.76|96.52|52
Thayetmyo|mm|19.32|95.18|98
Thaton|mm|16.92|97.37|124
Tharyarwady|mm|17.65|95.79|54
Dawei|mm|14.08|98.19|137
Taunggyi|mm|20.79|97.04|160
Taungdwingyi|mm|20.01|95.55|70
Tachilek|mm|20.45|99.88|52
Syriam|mm|16.77|96.25|69
Sittwe|mm|20.15|92.90|178
Shwebo|mm|22.57|95.70|89
Sagaing|mm|21.88|95.98|79
Yangon|mm|16.81|96.16|4478
Pyu|mm|18.48|96.44|40
Pyinmana|mm|19.74|96.21|97
Pyay|mm|18.82|95.22|135
Pyapon|mm|16.29|95.68|66
Bago|mm|17.34|96.48|244
Pakokku|mm|21.33|95.08|127
Hpa-An|mm|16.89|97.63|50
Nyaunglebin|mm|17.95|96.72|90
Myitkyina|mm|25.38|97.40|91
Myingyan|mm|21.46|95.39|142
Myawadi|mm|16.69|98.51|45
Myanaung|mm|18.29|95.32|42
Mudon|mm|16.26|97.72|89
Mawlamyine|mm|16.49|97.63|439
Monywa|mm|22.11|95.14|182
Mogok|mm|22.92|96.51|91
Minbu|mm|20.18|94.88|57
Myeik|mm|12.44|98.60|173
Meiktila|mm|20.88|95.86|177
Pyin Oo Lwin|mm|22.04|96.46|117
Mawlaik|mm|23.64|94.40|45
Maubin|mm|16.73|95.65|52
Martaban|mm|16.53|97.62|49
Mandalay|mm|21.97|96.08|1208
Magway|mm|20.15|94.93|97
Lashio|mm|22.94|97.75|131
Kyaukse|mm|21.61|96.14|50
Kyaikto|mm|17.31|97.01|49
Kyaiklat|mm|16.45|95.72|52
Kyaikkami|mm|16.08|97.56|48
Kayan|mm|16.91|96.56|40
Kawthoung|mm|9.98|98.55|58
Kanbe|mm|16.71|96.00|58
Hinthada|mm|17.65|95.46|135
Chauk|mm|20.90|94.82|91
Bogale|mm|16.29|95.40|69
Bhamo|mm|24.25|97.23|48
Pathein|mm|16.78|94.73|237
Myaydo|mm|19.37|95.22|58
Nay Pyi Taw|mm|19.75|96.13|925
Kyain Seikgyi Township|mm|15.82|98.25|246
Ulan Bator|mn|47.91|106.88|845
Erdenet|mn|49.03|104.08|80
Darhan|mn|49.49|105.92|74
Macau|mo|22.20|113.55|520
Saipan|mp|15.21|145.75|48
Fort-de-France|mq|14.60|-61.07|90
Rosso|mr|16.51|-15.81|49
Nouakchott|mr|18.09|-15.98|661
Nouadhibou|mr|20.94|-17.04|72
N\xE9ma|mr|16.62|-7.26|60
Kiffa|mr|16.62|-11.40|40
Ka\xE9di|mr|16.15|-13.50|55
Vacoas|mu|-20.30|57.48|110
Quatre Bornes|mu|-20.26|57.48|81
Port Louis|mu|-20.16|57.50|155
Curepipe|mu|-20.32|57.53|84
Beau Bassin-Rose Hill|mu|-20.23|57.47|111
Male|mv|4.18|73.51|104
Zomba|mw|-15.39|35.32|81
Mzuzu|mw|-11.47|34.02|175
Mangochi|mw|-14.48|35.26|40
Lilongwe|mw|-13.97|33.79|647
Kasungu|mw|-13.03|33.48|43
Blantyre|mw|-15.78|35.01|585
Ciudad Valles|mx|22.00|-99.01|125
Zumpango|mx|19.80|-99.10|51
Yautepec|mx|18.88|-99.07|43
Xochimilco|mx|19.25|-99.10|408
Xico|mx|19.27|-98.95|356
Villahermosa|mx|17.99|-92.93|354
Gustavo Adolfo Madero|mx|19.49|-99.11|1186
Veracruz|mx|19.18|-96.14|428
Valle Hermoso|mx|25.67|-97.81|49
Valladolid|mx|20.69|-88.20|49
Tuxtla|mx|16.76|-93.11|537
T\xFAxpam de Rodr\xEDguez Cano|mx|20.96|-97.41|85
Tultepec|mx|19.68|-99.13|65
Tulancingo|mx|20.08|-98.36|102
Toluca|mx|19.29|-99.65|489
San Bernardino Tlaxcalancingo|mx|19.03|-98.28|55
Tlapa de Comonfort|mx|17.55|-98.58|47
Tlalpan|mx|19.30|-99.16|575
Tlalnepantla|mx|19.54|-99.20|653
Tl\xE1huac|mx|19.29|-99.01|305
Tizim\xEDn|mx|21.14|-88.15|47
Tizayuca|mx|19.84|-98.98|43
Teziutlan|mx|19.82|-97.36|59
Texcoco de Mora|mx|19.51|-98.88|105
Cuautitl\xE1n Izcalli|mx|19.64|-99.22|485
Teoloyucan|mx|19.74|-99.18|51
Temixco|mx|18.85|-99.23|98
Tehuac\xE1n|mx|18.46|-97.40|249
Taxco de Alarc\xF3n|mx|18.55|-99.61|52
Tapachula|mx|14.90|-92.26|203
Tampico|mx|22.29|-97.88|309
Santo Domingo Tehuantepec|mx|16.32|-95.24|42
Santa Mar\xEDa Chimalhuac\xE1n|mx|19.42|-98.95|612
Santa Cruz Xoxocotl\xE1n|mx|17.03|-96.74|67
Santa Ana Chiautempan|mx|19.31|-98.19|48
San Pablo de las Salinas|mx|19.67|-99.09|156
Zinacantepec|mx|19.28|-99.73|54
San Mateo Atenco|mx|19.27|-99.53|68
San Martin Texmelucan de Labastida|mx|19.28|-98.44|76
San Juan del R\xEDo|mx|20.39|-100.00|139
Tuxtepec|mx|18.09|-96.13|102
San Crist\xF3bal de las Casas|mx|16.73|-92.64|158
San Andr\xE9s Tuxtla|mx|18.45|-95.21|62
Salina Cruz|mx|16.18|-95.19|77
Rioverde|mx|21.93|-99.99|53
Ciudad R\xEDo Bravo|mx|25.99|-98.09|96
R\xEDo Blanco|mx|18.83|-97.16|41
Reynosa|mx|26.08|-98.29|589
Puebla|mx|19.04|-98.20|1434
Poza Rica de Hidalgo|mx|20.53|-97.46|185
Playa del Carmen|mx|20.63|-87.08|150
Papantla de Olarte|mx|20.45|-97.32|54
P\xE1nuco|mx|22.05|-98.18|41
Palenque|mx|17.51|-91.98|43
Pachuca de Soto|mx|20.12|-98.73|257
Orizaba|mx|18.85|-97.10|121
Ocosingo|mx|16.91|-92.09|42
Oaxaca|mx|17.07|-96.72|255
Nuevo Laredo|mx|27.48|-99.52|374
Nicol\xE1s Romero|mx|19.64|-99.31|282
Naucalpan de Ju\xE1rez|mx|19.48|-99.24|792
Mazatlan|mx|25.19|-99.83|45
Miramar|mx|22.36|-97.90|119
Minatitl\xE1n|mx|18.00|-94.56|112
M\xE9rida|mx|20.98|-89.62|778
Heroica Matamoros|mx|25.88|-97.50|450
Mart\xEDnez de la Torre|mx|20.07|-97.06|60
Magdalena Contreras|mx|19.33|-99.21|238
Los Reyes Acaquilpan|mx|19.36|-98.98|85
Linares|mx|24.86|-99.57|63
Las Choapas|mx|17.91|-94.10|43
Kanas\xEDn|mx|20.93|-89.56|77
Juchit\xE1n de Zaragoza|mx|16.44|-95.02|75
Jiutepec|mx|18.88|-99.18|162
Xalapa de Enr\xEDquez|mx|19.53|-96.92|425
Iz\xFAcar de Matamoros|mx|18.60|-98.46|43
Ixtapaluca|mx|19.32|-98.88|322
Iztapalapa|mx|19.36|-99.06|1816
Iztacalco|mx|19.40|-99.10|384
Iguala de la Independencia|mx|18.35|-99.54|118
Huejutla de Reyes|mx|21.14|-98.42|40
Huauchinango|mx|20.17|-98.05|56
Ciudad de Huajuapan de Le\xF3n|mx|17.81|-97.78|53
Emiliano Zapata|mx|18.84|-99.18|49
Ciudad Mante|mx|22.74|-98.97|85
Ecatepec de Morelos|mx|19.60|-99.06|1655
Cuernavaca|mx|18.93|-99.23|339
Cuautla|mx|18.81|-98.94|154
Cuautitl\xE1n|mx|19.67|-99.18|108
Delegaci\xF3n Cuajimalpa de Morelos|mx|19.37|-99.29|160
Cozumel|mx|20.50|-86.94|77
Coyoac\xE1n|mx|19.35|-99.16|620
C\xF3rdoba|mx|18.88|-96.93|141
Comit\xE1n|mx|16.25|-92.14|98
Comalcalco|mx|18.26|-93.22|41
Coatzacoalcos|mx|18.15|-94.44|236
Coatepec|mx|19.45|-96.96|54
Coacalco|mx|19.63|-99.11|278
Ciudad Victoria|mx|23.74|-99.15|305
Ciudad Nezahualcoyotl|mx|19.40|-99.01|1105
Ciudad Madero|mx|22.27|-97.84|197
Mexico City|mx|19.43|-99.13|12294
Ciudad del Carmen|mx|18.65|-91.83|169
Cintalapa de Figueroa|mx|16.68|-93.72|42
Cholula|mx|19.06|-98.30|88
Chilpancingo|mx|17.55|-99.51|187
Chicoloapan|mx|19.42|-98.90|173
Chiapa de Corzo|mx|16.71|-93.01|45
Chetumal|mx|18.51|-88.30|151
Chalco|mx|19.26|-98.90|169
C\xE1rdenas|mx|18.00|-93.38|92
Canc\xFAn|mx|21.17|-86.85|628
Campeche|mx|19.84|-90.53|220
Cadereyta Jim\xE9nez|mx|25.59|-100.00|68
Cadereyta|mx|25.58|-99.98|68
Azcapotzalco|mx|19.49|-99.19|415
Atlixco|mx|18.91|-98.44|87
Ciudad L\xF3pez Mateos|mx|19.56|-99.26|489
Apizaco|mx|19.41|-98.14|50
Amozoc de Mota|mx|19.05|-98.05|77
Altamira|mx|22.39|-97.94|60
Acayucan|mx|17.95|-94.91|51
Acapulco de Ju\xE1rez|mx|16.85|-99.91|673
Tierra Blanca|mx|18.45|-96.36|48
Huamantla|mx|19.31|-97.93|52
Tlaxcala|mx|19.32|-98.20|85
Villa Vicente Guerrero|mx|19.12|-98.17|60
Tepexpan|mx|19.61|-98.94|103
Benito Juarez|mx|19.40|-99.16|355
Miguel Hidalgo|mx|19.43|-99.20|373
Cuauht\xE9moc|mx|19.45|-99.15|532
Huixquilucan|mx|19.36|-99.35|125
Santiago Teyahualco|mx|19.66|-99.12|54
Ojo de Agua|mx|19.68|-99.01|242
Buenavista|mx|19.61|-99.17|206
Ixtapa-Zihuatanejo|mx|17.64|-101.55|67
Zapopan|mx|20.72|-103.38|1142
Zamora|mx|19.99|-102.28|142
Zacatecas|mx|22.77|-102.58|129
Zacap\xFA|mx|19.81|-101.79|50
Frontera|mx|26.93|-101.45|69
El Pueblito|mx|20.54|-100.44|71
Garc\xEDa|mx|25.81|-100.60|94
Ciudad de Villa de \xC1lvarez|mx|19.27|-103.74|118
Valle de Santiago|mx|20.39|-101.19|68
Uruapan|mx|19.41|-102.06|264
Uriangato|mx|20.14|-101.18|51
Torre\xF3n|mx|25.54|-103.42|609
Tonal\xE1|mx|20.62|-103.23|409
Tlaquepaque|mx|20.64|-103.29|576
Tijuana|mx|32.50|-117.00|1301
Tesist\xE1n|mx|20.80|-103.47|62
Tepic|mx|21.51|-104.90|333
Tepatitl\xE1n de Morelos|mx|20.82|-102.76|92
Tecom\xE1n|mx|18.92|-103.88|86
Tecate|mx|32.57|-116.63|65
Soledad de Graciano S\xE1nchez|mx|22.19|-100.94|255
Silao|mx|20.94|-101.43|74
Santa Catarina|mx|25.67|-100.46|268
San Pedro|mx|25.76|-102.98|49
San Pedro|mx|25.43|-103.22|41
San Nicol\xE1s de los Garza|mx|25.74|-100.30|443
San Miguel de Allende|mx|20.92|-100.74|70
San Luis R\xEDo Colorado|mx|32.46|-114.77|158
San Luis Potos\xED|mx|22.15|-100.98|723
San Luis de la Paz|mx|21.30|-100.52|50
Cabo San Lucas|mx|22.89|-109.91|68
San Juan de los Lagos|mx|21.25|-102.33|49
San Jos\xE9 del Cabo|mx|23.06|-109.70|70
San Francisco del Rinc\xF3n|mx|21.02|-101.86|71
Saltillo|mx|25.42|-101.01|710
Salamanca|mx|20.57|-101.19|160
Sahuayo de Morelos|mx|20.06|-102.72|64
Sabinas|mx|27.86|-101.12|55
Rosarito|mx|32.36|-117.05|65
Ramos Arizpe|mx|25.54|-100.95|67
Santiago de Quer\xE9taro|mx|20.59|-100.39|626
Pur\xEDsima de Bustos|mx|21.03|-101.88|44
Puerto Vallarta|mx|20.62|-105.23|203
Puerto Pe\xF1asco|mx|31.32|-113.54|57
Piedras Negras|mx|28.70|-100.52|150
P\xE9njamo|mx|20.43|-101.72|40
P\xE1tzcuaro|mx|19.52|-101.61|55
Ocotl\xE1n|mx|20.36|-102.77|84
Nuevo Casas Grandes|mx|30.42|-107.91|56
Navojoa|mx|27.07|-109.44|114
Morole\xF3n|mx|20.13|-101.19|43
Morelia|mx|19.70|-101.18|598
Monterrey|mx|25.68|-100.32|1136
Monclova|mx|26.91|-101.42|215
Mexicali|mx|32.63|-115.45|690
Mazatl\xE1n|mx|23.23|-106.41|382
Matehuala|mx|23.65|-100.64|77
Matamoros|mx|25.53|-103.23|52
Manzanillo|mx|19.12|-104.34|130
Los Mochis|mx|25.79|-109.00|257
Le\xF3n de los Aldama|mx|21.13|-101.67|1239
La Piedad|mx|20.34|-102.03|83
La Paz|mx|24.14|-110.30|215
Lagos de Moreno|mx|21.36|-101.94|98
Juventino Rosas|mx|20.64|-100.99|42
Ciudad Benito Ju\xE1rez|mx|25.65|-100.10|152
Jes\xFAs Mar\xEDa|mx|21.96|-102.34|43
Jerez de Garc\xEDa Salinas|mx|22.65|-102.99|43
Jacona de Plancarte|mx|19.95|-102.31|57
Irapuato|mx|20.68|-101.36|381
Parral|mx|26.93|-105.67|105
Her\xF3ica Zit\xE1cuaro|mx|19.44|-100.36|84
Nogales|mx|31.31|-110.94|213
Heroica Caborca|mx|30.72|-112.16|60
Hermosillo|mx|29.10|-110.98|715
Heroica Guaymas|mx|27.92|-110.90|113
Guasave|mx|25.57|-108.47|71
Guanajuato|mx|21.02|-101.26|72
Guam\xFAchil|mx|25.46|-108.08|64
Guadalupe|mx|25.68|-100.26|674
Guadalupe|mx|22.75|-102.52|125
Guadalajara|mx|20.67|-103.39|1495
G\xF3mez Palacio|mx|25.57|-103.50|257
Ciudad General Escobedo|mx|25.80|-100.32|352
San Pedro Garza Garc\xEDa|mx|25.66|-100.41|123
Fresnillo|mx|23.18|-102.87|121
Ensenada|mx|31.87|-116.60|280
Empalme|mx|27.96|-110.81|43
Victoria de Durango|mx|24.02|-104.66|519
Culiac\xE1n|mx|24.79|-107.39|676
Cuauht\xE9moc|mx|28.41|-106.86|114
Cortazar|mx|20.48|-100.96|62
Colima|mx|19.25|-103.73|137
Ciudad Obreg\xF3n|mx|27.49|-109.94|299
Ciudad Lerdo|mx|25.54|-103.52|80
Ju\xE1rez|mx|31.72|-106.46|1321
Ciudad Hidalgo|mx|19.69|-100.55|61
Ciudad Guzm\xE1n|mx|19.70|-103.46|98
Ciudad Delicias|mx|28.19|-105.47|118
Ciudad Constituci\xF3n|mx|25.03|-111.66|41
Camargo|mx|27.68|-105.17|40
Ciudad Acu\xF1a|mx|29.32|-100.95|134
Chihuahua|mx|28.64|-106.09|809
Celaya|mx|20.52|-100.82|340
Autl\xE1n de Navarro|mx|19.77|-104.37|45
Arandas|mx|20.71|-102.35|52
Ciudad Apodaca|mx|25.78|-100.19|467
Apatzing\xE1n|mx|19.09|-102.36|99
Aguascalientes|mx|21.88|-102.28|722
Agua Prieta|mx|31.33|-109.55|77
Ac\xE1mbaro|mx|20.03|-100.72|58
Dolores Hidalgo Cuna de la Independencia Nacional|mx|21.16|-100.93|59
Ciudad L\xE1zaro C\xE1rdenas|mx|17.97|-102.22|79
San Pedro Garza Garcia|mx|25.66|-100.40|122
Hacienda Santa Fe|mx|20.52|-103.38|87
Fuentes del Valle|mx|19.63|-99.14|74
San Salvador Tizatlalli|mx|19.26|-99.59|61
Jardines de la Silla (Jardines)|mx|25.63|-100.19|54
San Buenaventura|mx|19.30|-98.86|45
Colonia del Sol|mx|22.91|-109.93|48
Raub|my|3.79|101.86|40
Batu Pahat|my|1.85|102.93|156
Pontian Kechil|my|1.49|103.39|51
Kampung Pasir Gudang Baru|my|1.47|103.88|146
Kota Tinggi|my|1.74|103.90|53
Taman Senai|my|1.60|103.64|73
Kulai|my|1.66|103.60|64
Johor Bahru|my|1.47|103.76|802
Kluang|my|2.03|103.32|170
Segamat|my|2.51|102.82|70
Muar|my|2.04|102.57|128
Kuala Selangor|my|3.35|101.25|56
Shah Alam|my|3.09|101.53|482
Klang|my|3.04|101.44|880
Cukai|my|4.25|103.42|82
Kota Kinabalu|my|5.97|116.07|457
Donggongon|my|5.91|116.10|72
Putatan|my|5.93|116.06|78
Semporna|my|4.48|118.61|63
Labuan|my|5.28|115.25|74
Lahad Datu|my|5.02|118.33|106
Sandakan|my|5.84|118.12|392
Keningau|my|5.34|116.16|78
Tawau|my|4.24|117.89|306
Kulim|my|5.36|100.56|171
Bedong|my|5.73|100.51|48
Simpang Empat|my|4.95|100.63|58
Taiping|my|4.85|100.73|218
Ipoh|my|4.58|101.08|673
Kuala Terengganu|my|5.33|103.14|285
Malacca|my|2.20|102.24|181
Banting|my|2.81|101.50|48
Semenyih|my|2.95|101.84|92
Seremban|my|2.73|101.94|373
Port Dickson|my|2.54|101.81|89
Sepang|my|2.69|101.75|212
Mentekab|my|3.49|102.35|42
Temerluh|my|3.45|102.42|60
Butterworth|my|5.40|100.36|108
Perai|my|5.38|100.38|65
Bukit Mertajam|my|5.36|100.47|212
Nibong Tebal|my|5.17|100.48|40
Tasek Glugor|my|5.48|100.50|136
George Town|my|5.41|100.34|300
Rawang|my|3.32|101.58|120
Petaling Jaya|my|3.11|101.61|521
Kuala Lumpur|my|3.14|101.69|1454
Ampang|my|3.15|101.77|126
Kuantan|my|3.81|103.33|366
Batu Gajah|my|4.47|101.04|46
Mukah|my|2.89|112.09|50
Teluk Intan|my|4.02|101.02|63
Sungai Petani|my|5.65|100.49|229
Kuching|my|1.55|110.33|570
Sibu|my|2.30|111.82|198
Kangar|my|6.44|100.20|64
Jitra|my|6.27|100.42|63
Alor Setar|my|6.12|100.36|217
Kota Bharu|my|6.12|102.24|1460
Bintulu|my|3.17|113.03|152
Marudi|my|4.18|114.32|90
Miri|my|4.40|113.99|228
Ulu Tiram|my|1.60|103.82|75
Kampung Sungai Ara|my|5.33|100.27|141
Kampong Dungun|my|3.22|101.32|59
Kampung Bukit Baharu|my|2.22|102.29|56
Kampung Baru Subang|my|3.15|101.53|834
Kampong Baharu Balakong|my|3.03|101.75|69
Bentong Town|my|3.52|101.91|49
Putrajaya|my|2.94|101.69|50
Bandar Labuan|my|5.29|115.27|55
Putra Heights|my|2.99|101.57|60
Xai-Xai|mz|-25.05|33.64|127
Dondo|mz|-19.61|34.74|79
Tete|mz|-16.16|33.59|129
Ressano Garcia|mz|-25.44|32.00|110
Quelimane|mz|-17.88|36.89|189
Pemba|mz|-12.97|40.52|109
Nampula|mz|-15.12|39.27|389
Nacala|mz|-14.56|40.69|225
Montepuez|mz|-13.13|39.00|72
Ilha de Mo\xE7ambique|mz|-15.03|40.74|54
Maxixe|mz|-23.86|35.35|120
Matola|mz|-25.96|32.46|675
Maputo|mz|-25.97|32.58|1192
Mandimba|mz|-14.35|35.65|119
Lichinga|mz|-13.31|35.24|110
Inhambane|mz|-23.86|35.38|74
Cuamba|mz|-14.80|36.54|73
Chokw\xE9|mz|-24.53|32.98|64
Chimoio|mz|-19.12|33.48|257
Chibuto|mz|-24.69|33.53|59
Beira|mz|-19.84|34.84|531
Ant\xF3nio Enes|mz|-16.23|39.91|75
Windhoek|na|-22.56|17.08|268
Rundu|na|-17.93|19.77|58
Walvis Bay|na|-22.96|14.51|52
Noum\xE9a|nc|-22.27|166.45|93
Birni N Konni|ne|13.80|5.25|48
Zinder|ne|13.81|8.99|191
Tahoua|ne|14.89|5.27|80
Niamey|ne|13.51|2.11|774
Maradi|ne|13.50|7.10|163
Dosso|ne|13.05|3.19|50
Alaghsas|ne|17.02|8.02|89
Agadez|ne|16.97|7.99|124
Zaria|ng|11.11|7.72|975
Yola|ng|9.21|12.48|96
Wukari|ng|7.87|9.78|93
Warri|ng|5.52|5.75|536
Uyo|ng|5.05|7.93|437
Uromi|ng|6.70|6.33|109
Umuahia|ng|5.52|7.49|265
Ughelli|ng|5.49|6.00|80
Ugep|ng|5.81|8.08|200
Uga|ng|5.94|7.08|64
Suleja|ng|9.18|7.18|162
Sokoto|ng|13.06|5.24|564
Saki|ng|8.67|3.39|179
Shagamu|ng|6.85|3.65|215
Sapele|ng|5.89|5.68|162
Potiskum|ng|11.71|11.08|86
Port Harcourt|ng|4.78|7.01|1149
Pindiga|ng|9.98|10.95|106
Ozubulu|ng|5.96|6.85|74
Oyo|ng|7.85|3.93|736
Oyan|ng|8.05|4.77|74
Owo|ng|7.20|5.59|277
Owerri|ng|5.48|7.03|215
Osogbo|ng|7.77|4.56|157
Orita Eruwa|ng|7.55|3.43|71
Onitsha|ng|6.15|6.79|561
Ondo|ng|7.09|4.84|257
Olupona|ng|7.60|4.18|95
Okrika|ng|4.74|7.08|133
Okigwe|ng|5.83|7.35|115
Okene|ng|7.55|6.24|479
Oke Mesi|ng|7.82|4.92|80
Ohafia-Ifigh|ng|5.61|7.81|73
Ogaminana|ng|7.59|6.22|84
Offa|ng|8.15|4.72|114
Ode|ng|7.79|5.71|75
Obonoma|ng|4.71|6.79|69
Numan|ng|9.46|12.03|78
Nsukka|ng|6.86|7.40|111
Nnewi|ng|6.02|6.92|194
Nkwerre|ng|5.76|7.10|63
Nkpor|ng|6.15|6.83|104
Nguru|ng|12.88|10.46|111
Mubi|ng|10.27|13.27|226
Modakeke|ng|7.38|4.26|120
Minna|ng|9.62|6.55|292
Malumfashi|ng|11.79|7.62|71
Makurdi|ng|7.73|8.52|293
Maiduguri|ng|11.85|13.16|1112
Lokoja|ng|7.80|6.74|61
Lere|ng|10.39|8.57|93
Lekki|ng|6.41|4.09|401
Lalupon|ng|7.47|4.07|81
Lagos|ng|6.45|3.39|9000
Lafiagi|ng|8.85|5.42|103
Lafia|ng|8.49|8.52|127
Kuje|ng|8.88|7.23|97
Kontagora|ng|10.40|5.47|99
Kisi|ng|9.08|3.85|156
Keffi|ng|8.85|7.87|86
Kaura Namoda|ng|12.59|6.59|70
Katsina|ng|12.99|7.60|432
Kano|ng|12.00|8.52|3626
Kagoro|ng|9.61|8.39|77
Kafanchan|ng|9.58|8.29|80
Kaduna|ng|10.53|7.44|1582
Kabba|ng|7.83|6.08|50
Jos|ng|9.93|8.89|817
Jimeta|ng|9.28|12.46|248
Jega|ng|12.22|4.38|73
Jalingo|ng|8.89|11.36|118
Iwo|ng|7.64|4.18|250
Isieke|ng|6.38|8.04|90
Ise-Ekiti|ng|7.46|5.42|190
Ipoti|ng|7.87|5.08|82
Inisa|ng|7.85|4.33|164
Ilorin|ng|8.50|4.54|814
Ilobu|ng|7.84|4.49|118
Ilesa|ng|7.63|4.74|278
Ilaro|ng|6.89|3.01|47
Ila Orangun|ng|8.02|4.90|179
Ikot Ekpene|ng|5.18|7.71|255
Ikom|ng|5.97|8.71|79
Ikirun|ng|7.91|4.67|134
Ikire|ng|7.37|4.19|222
Ikere-Ekiti|ng|7.50|5.23|103
Ikeja|ng|6.60|3.34|313
Ijero-Ekiti|ng|7.82|5.07|168
Ijebu-Ode|ng|6.82|3.92|209
Ijebu-Jesa|ng|7.68|4.82|52
Ijebu-Igbo|ng|6.97|4.00|109
Ihiala|ng|5.85|6.86|83
Igede-Ekiti|ng|7.67|5.13|87
Igbo-Ukwu|ng|6.02|7.02|75
Igbo-Ora|ng|7.43|3.29|93
Igboho|ng|8.84|3.76|137
Igbara-Odo|ng|7.50|5.06|74
Ifo|ng|6.81|3.20|88
Idanre|ng|7.11|5.12|86
Idah|ng|7.11|6.74|69
Ibadan|ng|7.38|3.91|3565
Hadejia|ng|12.45|10.04|111
Gusau|ng|12.17|6.66|227
Gumel|ng|12.63|9.39|43
Gombe|ng|10.29|11.17|250
Geidam|ng|12.89|11.93|41
Gbongan|ng|7.48|4.35|139
Gashua|ng|12.87|11.04|126
Gamboru|ng|12.37|14.21|85
Funtua|ng|11.52|7.31|137
Fiditi|ng|7.71|3.92|71
Ezza-Ohu|ng|6.44|8.08|67
Esuk Oron|ng|4.80|8.25|112
Epe|ng|6.58|3.98|85
Enugu-Ukwu|ng|6.17|7.01|69
Enugu|ng|6.44|7.50|689
Emure-Ekiti|ng|7.44|5.46|91
Ekpoma|ng|6.74|6.14|60
Ejigbo|ng|7.90|4.31|138
Eha Amufu|ng|6.66|7.76|71
Efon-Alaaye|ng|7.66|4.92|279
Effium|ng|6.63|8.06|87
Ebute Ikorodu|ng|6.60|3.49|536
Daura|ng|11.55|11.41|78
Damaturu|ng|11.75|11.96|46
Calabar|ng|4.96|8.33|462
Buguma|ng|4.74|6.86|135
Biu|ng|10.61|12.19|95
Birnin Kebbi|ng|12.45|4.20|108
Bida|ng|9.08|6.01|172
Benin City|ng|6.34|5.63|1125
Bende|ng|5.56|7.63|80
Bauchi|ng|10.31|9.84|316
Bama|ng|11.52|13.69|118
Azare|ng|11.67|10.19|106
Awka|ng|6.21|7.07|168
Auchi|ng|7.07|6.26|63
Atani|ng|6.01|6.75|230
Asaba|ng|6.20|6.73|73
Argungu|ng|12.74|4.53|46
Aramoko-Ekiti|ng|7.70|5.04|74
Apomu|ng|7.35|4.18|72
Amaigbo|ng|5.79|7.84|127
Akure|ng|7.25|5.19|421
Aku|ng|6.71|7.32|74
Agulu|ng|6.10|7.06|79
Agbor|ng|6.25|6.19|68
Afikpo|ng|5.89|7.94|72
Ado-Ekiti|ng|7.62|5.22|424
Abuja|ng|9.06|7.50|590
Abeokuta|ng|7.16|3.35|593
Abakaliki|ng|6.32|8.11|134
Aba|ng|5.11|7.37|898
Chakwama|ng|11.56|9.66|200
Tipitapa|ni|12.20|-86.10|50
Nueva Guinea|ni|11.69|-84.46|53
Matagalpa|ni|12.93|-85.92|109
Masaya|ni|11.97|-86.09|130
Managua|ni|12.13|-86.25|973
Le\xF3n|ni|12.44|-86.88|145
Juigalpa|ni|12.11|-85.36|50
Jinotega|ni|13.09|-86.00|55
Granada|ni|11.93|-85.96|89
Estel\xED|ni|13.09|-86.35|96
El Viejo|ni|12.66|-87.17|54
Chinandega|ni|12.63|-87.13|126
Bluefields|ni|12.01|-83.76|44
Ciudad Sandino|ni|12.16|-86.34|50
Zwolle|nl|52.51|6.09|112
Zwijndrecht|nl|51.82|4.63|46
Zoetermeer|nl|52.06|4.49|116
Zeist|nl|52.09|5.23|61
Zaanstad|nl|52.45|4.81|140
Zaandam|nl|52.44|4.83|72
Woerden|nl|52.09|4.88|48
Weert|nl|51.25|5.71|49
Waalwijk|nl|51.68|5.07|46
Vlissingen|nl|51.44|3.57|45
Vlaardingen|nl|51.91|4.34|74
Venlo|nl|51.37|6.17|92
Velsen-Zuid|nl|52.46|4.65|68
Veenendaal|nl|52.03|5.56|61
Utrecht|nl|52.09|5.12|291
Tilburg|nl|51.56|5.09|200
Tiel|nl|51.89|5.43|41
Spijkenisse|nl|51.84|4.33|75
Soest|nl|52.17|5.29|45
Sittard|nl|51.00|5.87|48
's-Hertogenbosch|nl|51.70|5.30|135
The Hague|nl|52.08|4.30|474
Schiedam|nl|51.92|4.39|75
Rotterdam|nl|51.92|4.48|598
Roosendaal|nl|51.53|4.47|78
Roermond|nl|51.19|5.99|45
Rijswijk|nl|52.04|4.33|47
Ridderkerk|nl|51.87|4.60|45
Purmerend|nl|52.51|4.96|77
Oss|nl|51.77|5.52|76
Oosterhout|nl|51.65|4.86|53
Nijmegen|nl|51.84|5.85|159
Nieuwegein|nl|52.03|5.08|61
Middelburg|nl|51.50|3.61|46
Medemblik|nl|52.77|5.11|42
Maastricht|nl|50.85|5.69|122
Lelystad|nl|52.51|5.47|71
Leiden|nl|52.16|4.49|120
Leeuwarden|nl|53.20|5.81|91
Kerkrade|nl|50.87|6.06|50
Kampen|nl|52.55|5.91|49
Huizen|nl|52.30|5.24|45
Hoorn|nl|52.64|5.06|69
Hoofddorp|nl|52.30|4.69|133
Hilversum|nl|52.22|5.18|84
Hengelo|nl|52.27|6.79|81
Helmond|nl|51.48|5.66|75
Heerlen|nl|50.88|5.98|93
Heerhugowaard|nl|52.67|4.85|48
Heerenveen|nl|52.96|5.92|43
Harderwijk|nl|52.34|5.62|41
Hardenberg|nl|52.58|6.62|58
Haarlem|nl|52.38|4.64|148
Groningen|nl|53.22|6.57|181
Gouda|nl|52.02|4.71|72
Enschede|nl|52.22|6.90|154
Emmen|nl|52.78|6.91|57
Emmeloord|nl|52.71|5.75|46
Eindhoven|nl|51.44|5.48|210
Ede|nl|52.03|5.66|68
Drachten|nl|53.11|6.10|45
Dordrecht|nl|51.81|4.67|119
Doetinchem|nl|51.97|6.29|50
Deventer|nl|52.26|6.16|97
Den Helder|nl|52.96|4.76|60
Delft|nl|52.01|4.36|95
Capelle aan den IJssel|nl|51.93|4.58|65
Breda|nl|51.59|4.78|168
Bergen op Zoom|nl|51.49|4.29|66
Assen|nl|53.00|6.56|62
Arnhem|nl|51.98|5.91|142
Apeldoorn|nl|52.21|5.97|137
Amsterdam|nl|52.37|4.89|742
Amstelveen|nl|52.30|4.86|80
Amersfoort|nl|52.16|5.39|140
Alphen aan den Rijn|nl|52.13|4.66|70
Almere Stad|nl|52.37|5.21|176
Almelo|nl|52.36|6.66|73
Alkmaar|nl|52.63|4.75|95
Trondheim|no|63.43|10.40|147
Troms\xF8|no|69.65|18.96|52
Stavanger|no|58.97|5.73|122
Skien|no|59.21|9.61|51
Sarpsborg|no|59.28|11.11|52
Sandnes|no|58.85|5.74|63
Sandefjord|no|59.13|10.22|43
Oslo|no|59.91|10.75|580
Kristiansand|no|58.15|8.00|64
Haugesund|no|59.41|5.27|40
Fredrikstad|no|59.22|10.93|73
Drammen|no|59.74|10.20|91
Bergen|no|60.39|5.32|214
Asker|no|59.83|10.44|61
\xC5lesund|no|62.47|6.15|44
\u1E6Cik\u0101pur|np|28.53|81.12|45
Pokhara|np|28.27|83.97|200
P\u0101tan|np|27.68|85.31|183
Mahendranagar|np|28.96|80.18|88
Kirtipur|np|27.68|85.28|45
Kathmandu|np|27.70|85.32|1442
Janakpur|np|26.73|85.93|94
Titahari|np|26.66|87.27|48
Hetauda|np|27.43|85.03|85
Gulariy\u0101|np|28.21|81.35|53
Dhar\u0101n|np|26.81|87.28|109
Dhanga\u1E0Dhi\u0307\u0304|np|28.70|80.59|92
Butw\u0101l|np|27.70|83.45|92
Birga\xF1j|np|27.02|84.88|133
Biratnagar|np|26.46|87.27|182
Bharatpur|np|27.68|84.44|107
Siddharthanagar|np|27.50|83.45|63
Nepalgunj|np|28.05|81.62|64
Panauti|np|27.58|85.52|47
Inaruwa|np|26.61|87.15|70
Triyuga|np|26.79|86.70|71
Madhyapur Thimi|np|27.68|85.39|83
Wellington|nz|-41.29|174.78|382
Wanganui|nz|-39.93|175.05|40
Porirua|nz|-41.13|174.85|51
Palmerston North|nz|-40.36|175.61|76
New Plymouth|nz|-39.07|174.08|49
Nelson|nz|-41.27|173.28|59
Napier|nz|-39.49|176.91|57
Manukau City|nz|-36.99|174.88|362
Mangere|nz|-36.97|174.80|55
Lower Hutt|nz|-41.22|174.92|101
Invercargill|nz|-46.40|168.35|47
Hastings|nz|-39.64|176.85|62
Hamilton|nz|-37.78|175.28|153
Dunedin|nz|-45.87|170.50|114
Christchurch|nz|-43.53|172.63|364
Auckland|nz|-36.85|174.76|418
Tauranga|nz|-37.69|176.17|110
Whangarei|nz|-35.73|174.32|51
Rotorua|nz|-38.14|176.25|66
Sur|om|22.57|59.53|71
Sohar|om|24.35|56.71|108
Suf\u0101lat Sam\u0101\u2019il|om|23.32|58.02|48
Shin\u0101\u015F|om|24.74|56.47|48
\u015Eal\u0101lah|om|17.02|54.09|163
\u015Ea\u1E29am|om|24.17|56.89|89
Nizw\xE1|om|22.93|57.53|72
Muscat|om|23.58|58.41|797
\u2018Ibr\u012B|om|23.23|56.52|102
Bawshar|om|23.58|58.40|159
Bahl\u0101\u2019|om|22.98|57.30|54
As Suwayq|om|23.85|57.44|107
Seeb|om|23.67|58.19|238
Rustaq|om|23.39|57.42|79
Al Kh\u0101b\u016Brah|om|23.97|57.09|50
Al Buraym\u012B|om|24.25|55.79|74
Tocumen|pa|9.09|-79.38|51
Santiago de Veraguas|pa|8.10|-80.98|45
San Miguelito|pa|9.05|-79.47|322
Pedregal|pa|9.07|-79.43|52
Panam\xE1|pa|8.99|-79.52|408
La Chorrera|pa|8.88|-79.78|61
Juan D\xEDaz|pa|9.05|-79.45|101
David|pa|8.43|-82.43|82
Col\xF3n|pa|9.35|-79.90|77
Arraij\xE1n|pa|8.95|-79.66|77
Yurimaguas|pe|-5.90|-76.12|42
Tumbes|pe|-3.57|-80.45|109
Trujillo|pe|-8.12|-79.03|747
Tingo Mar\xEDa|pe|-9.30|-76.00|53
Talara|pe|-4.58|-81.27|99
Sullana|pe|-4.90|-80.69|161
Pucallpa|pe|-8.38|-74.55|311
Piura|pe|-5.19|-80.63|325
Picsi|pe|-6.72|-79.77|44
Paita|pe|-5.09|-81.11|56
Moyobamba|pe|-6.03|-76.97|44
Lambayeque|pe|-6.70|-79.91|44
Ja\xE9n|pe|-5.71|-78.81|52
Iquitos|pe|-3.75|-73.25|438
Huaraz|pe|-9.53|-77.53|87
Hu\xE1nuco|pe|-9.93|-76.24|148
Chulucanas|pe|-5.09|-80.16|69
Chimbote|pe|-9.09|-78.58|317
Chiclayo|pe|-6.77|-79.84|577
Chep\xE9n|pe|-7.22|-79.42|42
Catacaos|pe|-5.27|-80.68|57
Cajamarca|pe|-7.16|-78.50|135
Tarma|pe|-11.42|-75.69|51
Tacna|pe|-18.01|-70.25|280
San Isidro|pe|-12.12|-77.05|68
Puno|pe|-15.84|-70.02|117
Pisco|pe|-13.71|-76.21|62
Moquegua|pe|-17.20|-70.94|55
Lima|pe|-12.04|-77.03|7737
Juliaca|pe|-15.50|-70.13|246
Ilo|pe|-17.63|-71.34|53
Ica|pe|-14.07|-75.73|247
Huaral|pe|-11.49|-77.21|62
Huancayo|pe|-12.07|-75.20|377
Huancavelica|pe|-12.78|-74.97|42
Huacho|pe|-11.11|-77.61|55
Cusco|pe|-13.52|-71.97|312
Chosica|pe|-11.94|-76.71|89
Chincha Alta|pe|-13.41|-76.13|153
Cerro de Pasco|pe|-10.67|-76.26|79
Callao|pe|-12.06|-77.12|813
Barranca|pe|-10.75|-77.77|46
Ayacucho|pe|-13.16|-74.22|140
Arequipa|pe|-16.40|-71.53|841
Abancay|pe|-13.63|-72.88|55
Port Moresby|pg|-9.48|147.15|284
Lae|pg|-6.72|147.00|76
Arawa|pg|-6.23|155.57|40
Zamboanga|ph|6.91|122.07|458
Vigan|ph|17.57|120.39|49
Victorias|ph|10.90|123.07|87
NIA Valencia|ph|7.91|125.09|84
Urdaneta|ph|15.98|120.57|101
Ualog|ph|10.57|123.39|61
Tuguegarao|ph|17.62|121.72|115
Toledo|ph|10.38|123.64|157
Tinongan|ph|10.21|123.04|62
Taytay|ph|14.56|121.13|231
Tarlac City|ph|15.48|120.60|184
Tanza|ph|14.68|120.94|106
Tanay|ph|14.50|121.28|60
Tanauan|ph|14.09|121.15|68
Talisay|ph|10.74|122.97|65
Talisay|ph|10.24|123.85|133
Talavera|ph|15.59|120.92|65
Magugpo Poblacion|ph|7.45|125.80|233
Taguig|ph|14.52|121.08|644
Tagbilaran City|ph|9.66|123.85|86
Tagaytay|ph|14.10|120.93|71
Tacurong|ph|6.69|124.68|55
Tacloban|ph|11.24|125.00|242
Tabaco|ph|13.36|123.73|58
Surigao|ph|9.79|125.50|88
Subic|ph|14.88|120.23|68
Sorsogon|ph|12.97|123.99|83
Solana|ph|17.65|121.69|71
Silang|ph|14.22|120.97|119
Sariaya|ph|13.96|121.53|45
Santo Tomas|ph|14.11|121.14|57
Santol|ph|15.16|120.57|299
Santiago|ph|16.69|121.55|108
Santa Rosa|ph|14.31|121.11|217
Santa Cruz|ph|14.28|121.42|108
Santa Ana|ph|15.10|120.77|47
San Pedro|ph|14.36|121.05|270
San Pablo|ph|14.07|121.33|208
San Miguel|ph|15.14|120.98|66
San Mateo|ph|14.70|121.12|134
San Juan|ph|14.60|121.03|121
San Jose del Monte|ph|14.81|121.05|358
San Jose|ph|12.35|121.07|119
San Ildefonso|ph|15.08|120.94|66
San Fernando|ph|16.62|120.32|83
San Fernando|ph|15.03|120.68|251
Samal|ph|7.07|125.71|44
Sagay|ph|10.94|123.42|72
Roxas City|ph|11.59|122.75|103
Recodo|ph|6.95|121.96|43
Quezon City|ph|14.65|121.05|2762
Pulong Santa Cruz|ph|14.27|121.08|102
Pulilan|ph|14.90|120.85|77
Puerto Princesa|ph|9.74|118.74|223
Polomolok|ph|6.22|125.06|64
Polangui|ph|13.29|123.49|77
Plaridel|ph|14.89|120.86|71
Pinamalayan|ph|13.05|121.46|44
Patuto|ph|14.12|120.97|53
Passi|ph|11.11|122.64|43
Pasay|ph|14.54|121.00|417
Parang|ph|7.37|124.27|45
Paombong|ph|14.83|120.79|41
Paniqui|ph|15.67|120.58|48
Panalanoy|ph|11.25|125.01|189
Panabo|ph|7.31|125.68|85
Pagbilao|ph|13.97|121.70|41
Pagadian|ph|7.83|123.44|187
Ozamiz City|ph|8.15|123.84|93
Ormoc|ph|11.01|124.61|191
Orion|ph|14.62|120.58|47
Orani|ph|14.80|120.54|45
Olongapo|ph|14.83|120.28|221
Obando|ph|14.71|120.94|60
Norzagaray|ph|14.91|121.05|80
Navotas|ph|14.67|120.95|249
Nasugbu|ph|14.07|120.63|63
Naic|ph|14.32|120.77|55
Naga|ph|13.62|123.18|175
Muricay|ph|7.83|123.48|132
Morong|ph|14.52|121.24|50
Rodriguez|ph|14.76|121.20|134
Monkayo|ph|7.82|126.05|51
Minglanilla|ph|10.24|123.80|62
Meycauayan|ph|14.74|120.96|185
Mexico|ph|15.06|120.72|44
Mati|ph|6.96|126.22|106
Masbate|ph|12.37|123.62|47
Masantol|ph|14.90|120.71|41
Mariveles|ph|14.43|120.49|85
Marilao|ph|14.76|120.95|83
Mariano|ph|8.83|125.12|71
Marawi City|ph|8.00|124.28|144
Mantampay|ph|8.17|124.22|265
Mansilingan|ph|10.63|122.98|454
Manila|ph|14.60|120.98|1600
Mangaldan|ph|16.07|120.40|89
Mandaue City|ph|10.32|123.92|331
Mandaluyong City|ph|14.58|121.04|306
Manaoag|ph|16.04|120.49|59
Mamatid|ph|14.23|121.16|40
Malu\xF1gun|ph|6.28|125.28|52
Malolos|ph|14.84|120.81|199
Malita|ph|6.42|125.61|41
Malaybalay|ph|8.16|125.13|62
Makati City|ph|14.55|121.03|510
Magalang|ph|15.22|120.66|69
Mabalacat City|ph|15.22|120.57|188
Lucena|ph|13.93|121.62|229
Lubao|ph|14.94|120.60|56
Los Ba\xF1os|ph|14.17|121.24|96
Lipa City|ph|13.94|121.16|212
Lingayen|ph|16.02|120.23|57
Limay|ph|14.56|120.60|53
Liloan|ph|10.40|124.00|49
Libon|ph|13.30|123.44|69
Libertad|ph|8.94|125.50|250
Legaspi|ph|13.14|123.74|179
La Trinidad|ph|16.45|120.59|41
Las Pi\xF1as|ph|14.45|120.98|590
Lapu-Lapu City|ph|10.31|123.95|350
Laoag|ph|18.20|120.60|102
La Carlota|ph|10.42|122.92|41
Koronadal|ph|6.50|124.85|126
Kidapawan|ph|7.01|125.09|80
Kawit|ph|14.44|120.90|73
Kalibo (poblacion)|ph|11.71|122.36|57
Kabankalan|ph|9.98|122.81|136
Jolo|ph|6.05|121.00|101
City of Isabela|ph|6.70|121.97|67
Iriga City|ph|13.43|123.41|95
Indang|ph|14.20|120.88|41
Imus|ph|14.43|120.94|216
Iloilo|ph|10.70|122.56|388
Iligan City|ph|8.25|124.40|312
Iligan|ph|8.23|124.24|343
Ilagan|ph|17.15|121.89|72
Hagonoy|ph|14.83|120.73|124
Guyong|ph|14.84|120.98|155
Guiguinto|ph|14.83|120.88|77
Gerona|ph|15.61|120.60|41
General Trias|ph|14.39|120.88|96
General Santos|ph|6.11|125.17|680
Gapan|ph|15.31|120.95|79
Dumaguete|ph|9.31|123.30|114
Dipolog|ph|8.57|123.33|94
Dinalupihan|ph|14.88|120.45|67
Digos|ph|6.75|125.36|116
Davao|ph|7.07|125.61|1213
Dasmari\xF1as|ph|14.33|120.94|442
Dapitan|ph|8.66|123.42|51
Danao|ph|10.52|124.03|70
Dagupan|ph|16.04|120.33|171
Daet|ph|14.11|122.96|78
Cotabato|ph|7.22|124.25|179
Consolacion|ph|10.38|123.96|49
Concepcion|ph|15.33|120.66|64
Compostela|ph|7.67|126.09|43
Cebu City|ph|10.32|123.89|799
Cavite City|ph|14.48|120.90|116
Catbalogan|ph|11.78|124.89|68
Catarman|ph|12.50|124.64|47
Carmona|ph|14.31|121.06|56
Carcar|ph|10.11|123.64|41
Capas|ph|15.33|120.59|72
Canlaon|ph|10.39|123.22|45
Candelaria|ph|13.93|121.42|61
Candaba|ph|15.10|120.83|47
Calumpit|ph|14.92|120.77|92
Caloocan City|ph|14.65|120.97|1500
Calbayog City|ph|12.07|124.60|68
Calapan|ph|13.41|121.18|66
Calamba|ph|14.21|121.17|317
Cainta|ph|14.58|121.12|283
Cagayan de Oro|ph|8.48|124.65|445
Cadiz|ph|10.95|123.29|129
Cabuyao|ph|14.27|121.13|309
Cabiao|ph|15.25|120.85|50
Cabanatuan City|ph|15.49|120.97|220
Butuan|ph|8.95|125.54|310
Bustos|ph|14.96|120.92|42
Bulaon|ph|15.08|120.66|132
Bulacan|ph|14.79|120.88|71
Bugo|ph|8.51|124.76|46
Budta|ph|7.20|124.44|1274
Bocaue|ph|14.80|120.93|99
Bislig|ph|8.22|126.32|68
Binonga|ph|10.77|122.98|84
Binmaley|ph|16.03|120.27|44
Binangonan|ph|14.46|121.19|219
Bi\xF1an|ph|14.34|121.08|300
Bayugan|ph|8.76|125.77|41
Bayombong|ph|16.48|121.15|48
Batangas|ph|13.76|121.06|237
Batac City|ph|18.06|120.56|54
Ba\xF1ga|ph|6.42|124.78|59
Baliuag|ph|14.95|120.90|136
Balayan|ph|13.94|120.73|50
Balanga|ph|14.68|120.54|73
Balagtas|ph|14.82|120.87|60
Bais|ph|9.59|123.12|66
Baguio|ph|16.42|120.59|273
Bago City|ph|10.53|122.83|150
Bacoor|ph|14.46|120.94|357
Bacolod City|ph|10.67|122.95|455
Arayat|ph|15.15|120.77|88
Apalit|ph|14.95|120.77|77
Antipolo|ph|14.63|121.12|550
Angono|ph|14.53|121.15|87
Angeles City|ph|15.15|120.58|299
Angat|ph|14.93|121.03|41
Alabel|ph|6.10|125.29|43
Bagong Pagasa|ph|14.66|121.03|46
Malingao|ph|7.16|124.47|1122
Pasig City|ph|14.59|121.06|617
Rawala Kot|pk|33.86|73.76|50
Khairpur Mir\u2019s|pk|27.53|68.76|125
Zhob|pk|31.34|69.45|51
Wazirabad|pk|32.44|74.12|102
Vihari|pk|30.04|72.36|113
Usta Muhammad|pk|28.18|68.04|44
Umarkot|pk|25.36|69.74|42
Turbat|pk|26.00|63.05|76
Tordher|pk|33.99|72.29|150
Toba Tek Singh|pk|30.97|72.48|69
Thatta|pk|24.75|67.92|44
Taunsa|pk|30.70|70.65|45
Tando Muhammad Khan|pk|25.12|68.54|73
Tando Allahyar|pk|25.46|68.72|127
Tando Adam|pk|25.77|68.66|126
Talagang|pk|32.93|72.42|45
Swabi|pk|34.12|72.47|97
Sukkur|pk|27.70|68.86|418
Sibi|pk|29.54|67.88|64
Sialkot|pk|32.49|74.53|477
Shujaabad|pk|29.88|71.29|66
Shorkot|pk|31.91|70.88|67
Shikarpur|pk|27.96|68.64|157
Shekhupura|pk|31.71|73.99|361
Shakargarh|pk|32.26|75.16|64
Shahkot|pk|31.57|73.49|200
Shahdadpur|pk|25.93|68.62|67
Shahdad Kot|pk|27.85|67.91|75
Shabqadar|pk|34.22|71.55|67
Sehwan|pk|26.42|67.86|41
Sargodha|pk|32.09|72.67|543
Sarai Alamgir|pk|32.90|73.76|44
Sangla Hill|pk|31.72|73.38|57
Sanghar|pk|26.05|68.95|62
Sambrial|pk|32.48|74.35|63
Sahiwal|pk|30.67|73.10|236
Saddiqabad|pk|28.31|70.13|190
Rohri|pk|27.69|68.90|51
Rawalpindi|pk|33.60|73.05|1743
Ratodero|pk|27.80|68.29|48
Rajanpur|pk|29.10|70.33|51
Rahim Yar Khan|pk|28.42|70.30|789
Chenab Nagar|pk|31.76|72.91|70
Quetta|pk|30.18|67.00|734
Kambar|pk|27.59|68.00|77
Peshawar|pk|34.01|71.58|1219
Pattoki|pk|31.02|73.85|70
Pasrur|pk|32.26|74.66|53
Pano Aqil|pk|27.86|69.11|73
Pakpattan|pk|30.34|73.39|127
Okara|pk|30.81|73.45|224
New Mirpur|pk|33.15|73.75|124
Nawabshah|pk|26.24|68.40|230
Naushahra Virkan|pk|31.96|73.97|41
Narowal|pk|32.10|74.87|68
Nankana Sahib|pk|31.45|73.71|56
Muzaffargarh|pk|30.07|71.19|165
Muzaffar\u0101b\u0101d|pk|34.37|73.47|725
Mustaf\u0101b\u0101d|pk|30.89|73.50|46
Muridke|pk|31.80|74.26|164
Multan|pk|30.20|71.48|1437
Moro|pk|26.66|68.00|77
Mirpur Mathelo|pk|28.02|69.55|49
Mirpur Khas|pk|25.53|69.01|216
Mingora|pk|34.78|72.36|280
Mianwali|pk|32.58|71.53|90
Mian Channun|pk|30.44|72.36|76
Matli|pk|25.04|68.66|50
Mardan|pk|34.20|72.05|300
Mansehra|pk|34.33|73.20|66
Mandi Bahauddin|pk|32.59|73.49|130
Mailsi|pk|29.80|72.17|65
Lodhran|pk|29.53|71.63|97
Layyah|pk|30.96|70.94|79
Larkana|pk|27.56|68.21|364
Lala Musa|pk|32.70|73.96|65
Lahore|pk|31.56|74.35|6311
Kotri|pk|25.37|68.31|73
Kot Radha Kishan|pk|31.17|74.10|46
Kotli|pk|33.52|73.90|640
Kot Addu|pk|30.47|70.97|104
Kohat|pk|33.58|71.45|151
Khuzdar|pk|27.81|66.61|141
Khush\u0101b|pk|32.30|72.35|103
Kharian|pk|32.82|73.89|81
Khanpur|pk|28.65|70.66|142
Khairpur|pk|28.06|69.70|40
Kasur|pk|31.12|74.45|291
Karachi|pk|24.86|67.01|11624
Kandhkot|pk|28.25|69.18|88
Kamra|pk|33.75|73.51|44
Kamoke|pk|31.98|74.22|200
Kamalia|pk|30.73|72.65|112
Kahror Pakka|pk|29.62|71.91|70
Kahna Nau|pk|31.37|74.37|46
Kabirwala|pk|30.40|71.86|61
Jhelum|pk|32.93|73.73|145
Jhang Sadr|pk|31.27|72.32|341
Jauharabad|pk|32.29|72.28|47
Jatoi Shimali|pk|29.52|70.84|47
Jaranwala|pk|31.33|73.42|120
Jampur|pk|29.64|70.60|64
Jalalpur Jattan|pk|32.64|74.21|94
Jacobabad|pk|28.28|68.44|171
Islamabad|pk|33.72|73.04|602
Hyderabad|pk|25.39|68.37|1386
Hujra Shah Muqim|pk|30.74|73.82|62
Havelian|pk|34.05|73.16|40
Haveli Lakha|pk|30.45|73.69|65
Hasilpur|pk|29.69|72.55|88
Chak Thirty-one -Eleven Left|pk|30.42|72.70|46
Harunabad|pk|29.61|73.14|72
Haripur|pk|34.00|72.93|57
Hala|pk|25.81|68.42|48
Hafizabad|pk|32.07|73.69|154
Hadali|pk|32.64|74.57|50
Gwadar|pk|25.12|62.33|52
Gujrat|pk|32.57|74.08|302
Gujranwala|pk|32.16|74.19|1384
Gujar Khan|pk|33.25|73.30|69
Gojra|pk|31.15|72.68|140
Ghotki|pk|28.00|69.32|64
Fort Abbas|pk|29.19|72.86|41
Faisalabad|pk|31.42|73.09|2507
Dullewala|pk|31.83|71.44|49
Dipalpur|pk|30.67|73.65|75
Dera Ismail Khan|pk|31.83|70.90|102
Dera Ghazi Khan|pk|30.05|70.64|236
Dadu|pk|26.73|67.78|140
Chunian|pk|30.97|73.98|57
Chuchar-kana Mandi|pk|31.75|73.80|69
Chishtian|pk|29.80|72.86|122
Chiniot|pk|31.72|72.98|202
Chichawatni|pk|30.53|72.69|83
Charsadda|pk|34.15|71.74|95
Chaman|pk|30.92|66.45|89
Chakwal|pk|32.93|72.85|101
B\u016Brew\u0101la|pk|30.17|72.65|184
Bhimbar|pk|32.97|74.08|343
Bhalwal|pk|32.27|72.90|75
Bhakkar|pk|31.63|71.06|82
Mianke Mor|pk|31.20|73.95|87
Bat Khela|pk|34.62|71.97|46
Battagram|pk|34.68|73.02|700
Basirpur|pk|30.58|73.84|42
Bannu|pk|32.99|70.60|49
Bahawalpur|pk|29.40|71.68|553
Bahawalnagar|pk|30.00|73.25|127
Badin|pk|24.66|68.84|74
Attock City|pk|33.77|72.36|85
Arifwala|pk|30.29|73.07|87
Ahmadpur East|pk|29.14|71.26|117
Abbottabad|pk|34.15|73.21|120
Bahawalnagar|pk|30.55|73.39|127
Nowshera Cantonment|pk|34.00|72.00|97
\u017Byrard\xF3w|pl|52.05|20.45|41
\u017Boliborz|pl|52.27|20.99|51
Zamo\u015B\u0107|pl|50.72|23.25|66
Wola|pl|52.24|20.99|144
Wawer|pl|52.20|21.18|63
Warsaw|pl|52.23|21.01|1702
Ursus|pl|52.20|20.88|47
Tomasz\xF3w Mazowiecki|pl|51.53|20.01|67
Tarn\xF3w|pl|50.01|20.99|118
Tarnobrzeg|pl|50.57|21.68|50
Targ\xF3wek|pl|52.29|21.05|124
\u015Awidnik|pl|51.22|22.70|40
Suwa\u0142ki|pl|54.11|22.93|69
Starachowice|pl|51.04|21.07|54
Stalowa Wola|pl|50.58|22.05|66
\u015Ar\xF3dmie\u015Bcie|pl|52.23|21.02|134
Skierniewice|pl|51.95|20.16|49
Skar\u017Cysko-Kamienna|pl|51.11|20.87|49
Siedlce|pl|52.17|22.29|77
Rzesz\xF3w|pl|50.04|22.00|158
Radom|pl|51.40|21.15|227
Pu\u0142awy|pl|51.42|21.97|50
Przemy\u015Bl|pl|49.78|22.77|67
Pruszk\xF3w|pl|52.17|20.81|55
Otwock|pl|52.11|21.26|43
Ostrowiec \u015Awi\u0119tokrzyski|pl|50.93|21.39|74
Ostro\u0142\u0119ka|pl|53.09|21.58|54
Olsztyn|pl|53.78|20.49|172
Ochota|pl|52.22|20.99|93
Nowy S\u0105cz|pl|49.62|20.70|84
Mokot\xF3w|pl|52.19|21.03|213
Mielec|pl|50.29|21.42|61
Lublin|pl|51.25|22.57|360
\u0141om\u017Ca|pl|53.18|22.06|64
Legionowo|pl|52.40|20.93|51
Krosno|pl|49.69|21.77|48
Kielce|pl|50.87|20.63|209
Jaros\u0142aw|pl|50.02|22.68|40
E\u0142k|pl|53.83|22.36|56
D\u0119bica|pl|50.05|21.41|47
Ciechan\xF3w|pl|52.88|20.62|46
Che\u0142m|pl|51.14|23.47|68
Bielany|pl|52.29|20.94|135
Bia\u0142ystok|pl|53.13|23.16|292
Bia\u0142o\u0142eka|pl|52.32|20.97|89
Bia\u0142a Podlaska|pl|52.03|23.12|58
Bemowo|pl|52.25|20.91|102
\u017Bory|pl|50.05|18.70|63
Zielona G\xF3ra|pl|51.94|15.51|118
Zgierz|pl|51.86|19.41|58
Zdu\u0144ska Wola|pl|51.60|18.94|45
Zawiercie|pl|50.49|19.42|53
Zabrze|pl|50.32|18.79|192
Wroc\u0142aw|pl|51.10|17.03|635
Wodzis\u0142aw \u015Al\u0105ski|pl|50.00|18.47|50
W\u0142oc\u0142awek|pl|52.65|19.07|120
Wejherowo|pl|54.61|18.24|47
Wa\u0142brzych|pl|50.77|16.28|127
Tychy|pl|50.14|18.97|130
Toru\u0144|pl|53.01|18.60|209
Tczew|pl|54.09|18.78|60
Tarnowskie G\xF3ry|pl|50.45|18.86|61
Szczecin|pl|53.43|14.55|408
\u015Awinouj\u015Bcie|pl|53.91|14.25|41
\u015Awi\u0119toch\u0142owice|pl|50.30|18.92|56
\u015Awidnica|pl|50.84|16.49|60
Starogard Gda\u0144ski|pl|53.96|18.53|48
Stargard|pl|53.34|15.05|71
Sosnowiec|pl|50.29|19.10|227
Sopot|pl|54.44|18.56|40
S\u0142upsk|pl|54.46|17.03|99
Sieradz|pl|51.60|18.73|44
Siemianowice \u015Al\u0105skie|pl|50.33|19.03|73
Rybnik|pl|50.10|18.54|143
Rumia|pl|54.57|18.39|45
Ruda \u015Al\u0105ska|pl|50.26|18.86|146
Radomsko|pl|51.07|19.44|49
Racib\xF3rz|pl|50.09|18.22|58
Pozna\u0144|pl|52.41|16.93|570
P\u0142ock|pl|52.55|19.71|127
Piotrk\xF3w Trybunalski|pl|51.41|19.70|80
Pi\u0142a|pl|53.15|16.74|76
Piekary \u015Al\u0105skie|pl|50.38|18.93|60
Pabianice|pl|51.66|19.35|71
O\u015Bwi\u0119cim|pl|50.03|19.21|41
Ostr\xF3w Wielkopolski|pl|51.66|17.81|73
Opole|pl|50.67|17.93|128
Nysa|pl|50.47|17.33|47
Nowa S\xF3l|pl|51.80|15.72|40
Mys\u0142owice|pl|50.21|19.17|75
Lubin|pl|51.40|16.20|78
\u0141\xF3d\u017A|pl|51.77|19.47|769
Leszno|pl|51.84|16.57|64
Legnica|pl|51.21|16.16|106
Kutno|pl|52.23|19.36|48
Krak\xF3w|pl|50.06|19.94|755
Koszalin|pl|54.19|16.17|107
Konin|pl|52.22|18.25|81
Ko\u0142obrzeg|pl|54.18|15.58|44
K\u0119dzierzyn-Ko\u017Ale|pl|50.35|18.23|66
Katowice|pl|50.26|19.03|317
Kalisz|pl|51.76|18.09|109
Jelenia G\xF3ra|pl|50.90|15.73|87
Jaworzno|pl|50.21|19.27|97
Jastrz\u0119bie Zdr\xF3j|pl|49.96|18.57|96
Inowroc\u0142aw|pl|52.80|18.26|78
Grudzi\u0105dz|pl|53.48|18.75|99
Gorz\xF3w Wielkopolski|pl|52.74|15.23|124
Gniezno|pl|52.53|17.58|70
G\u0142og\xF3w|pl|51.66|16.08|69
Gliwice|pl|50.30|18.68|199
Gdynia|pl|54.52|18.53|254
Gda\u0144sk|pl|54.35|18.65|462
Fordon|pl|53.15|18.17|70
Elbl\u0105g|pl|54.15|19.41|128
D\u0105browa G\xF3rnicza|pl|50.33|19.20|131
Cz\u0119stochowa|pl|50.80|19.12|248
Chorz\xF3w|pl|50.31|18.97|113
Bytom|pl|50.35|18.93|189
Bydgoszcz|pl|53.12|18.01|366
Boles\u0142awiec|pl|51.26|15.57|41
Bielsko-Biala|pl|49.82|19.05|177
Be\u0142chat\xF3w|pl|51.37|19.36|63
B\u0119dzin|pl|50.33|19.13|58
Ursyn\xF3w|pl|52.15|21.05|148
Praga P\xF3\u0142noc|pl|52.25|21.03|93
Praga Po\u0142udnie|pl|52.24|21.09|188
Arecibo|pr|18.47|-66.72|49
Bayam\xF3n|pr|18.40|-66.16|203
Caguas|pr|18.23|-66.05|87
Carolina|pr|18.38|-65.96|170
Guaynabo|pr|18.36|-66.11|81
Mayag\xFCez|pr|18.20|-67.14|79
Ponce|pr|18.01|-66.62|153
San Juan|pr|18.47|-66.11|418
Trujillo Alto|pr|18.35|-66.01|54
Rafa\u1E29|ps|31.30|34.24|126
Kh\u0101n Y\u016Bnis|ps|31.34|34.31|173
Jab\u0101ly\u0101|ps|31.53|34.48|169
Gaza|ps|31.50|34.47|410
Dayr al Bala\u1E29|ps|31.42|34.35|60
Bayt L\u0101hy\u0101|ps|31.55|34.50|57
Yuta|ps|31.45|35.09|41
\u0162\u016Blkarm|ps|32.31|35.03|44
Qalq\u012Blyah|ps|32.19|34.97|43
Nablus|ps|32.22|35.25|130
Hebron|ps|31.53|35.09|160
Sesimbra|pt|38.44|-9.10|41
Set\xFAbal|pt|38.52|-8.89|117
S\xE3o Domingos de Rana|pt|38.70|-9.34|47
Rio de Mouro|pt|38.77|-9.33|55
Queluz|pt|38.76|-9.25|103
Odivelas|pt|38.79|-9.18|55
Monsanto|pt|39.46|-8.71|50
Loures|pt|38.83|-9.17|66
Lisbon|pt|38.72|-9.13|518
Leiria|pt|39.74|-8.81|45
Funchal|pt|32.67|-16.93|101
Faro|pt|37.02|-7.93|41
\xC9vora|pt|38.57|-7.90|56
Corroios|pt|38.64|-9.15|53
Cac\xE9m|pt|38.77|-9.30|94
Barreiro|pt|38.66|-9.07|51
Amora|pt|38.63|-9.12|53
Amadora|pt|38.75|-9.23|179
Algueir\xE3o|pt|38.80|-9.34|66
Vila Nova de Gaia|pt|41.12|-8.61|71
Rio Tinto|pt|41.18|-8.56|50
Porto|pt|41.15|-8.61|250
Ponte de Lima|pt|41.77|-8.58|45
Guimar\xE3es|pt|41.44|-8.30|41
Figueira da Foz|pt|40.15|-8.86|47
Felgueiras|pt|41.37|-8.19|58
Coimbra|pt|40.21|-8.42|107
Braga|pt|41.55|-8.42|121
Aveiro|pt|40.64|-8.65|54
Villarrica|py|-25.75|-56.44|41
Villa Hayes|py|-25.09|-57.52|57
Villa Elisa|py|-25.37|-57.59|64
San Lorenzo|py|-25.34|-57.51|228
San Antonio|py|-25.42|-57.55|56
Presidente Franco|py|-25.56|-54.61|54
Pedro Juan Caballero|py|-22.55|-55.73|75
Nemby|py|-25.39|-57.54|95
Limpio|py|-25.17|-57.49|96
Lambar\xE9|py|-25.35|-57.61|126
Itaugu\xE1|py|-25.39|-57.35|65
Fernando de la Mora|py|-25.34|-57.52|120
Encarnaci\xF3n|py|-27.33|-55.87|75
Coronel Oviedo|py|-25.44|-56.44|51
Concepci\xF3n|py|-23.40|-57.43|48
Mariano Roque Alonso|py|-25.21|-57.53|72
Ciudad del Este|py|-25.51|-54.61|321
Capiat\xE1|py|-25.36|-57.45|199
Caaguaz\xFA|py|-25.47|-56.02|55
Asunci\xF3n|py|-25.29|-57.65|1482
Ar Rayy\u0101n|qa|25.29|51.42|272
Doha|qa|25.29|51.53|345
Saint-Pierre|re|-21.34|55.48|77
Saint-Paul|re|-21.01|55.27|99
Saint-Louis|re|-21.29|55.41|48
Saint-Denis|re|-20.88|55.45|137
Saint-Andr\xE9|re|-20.96|55.65|49
Le Tampon|re|-21.28|55.52|70
Le Port|re|-20.94|55.29|41
Zal\u0103u|ro|47.20|23.05|63
Vaslui|ro|46.63|27.73|69
Turda|ro|46.57|23.78|55
Tulcea|ro|45.18|28.81|92
T\xE2rgu-Mure\u015F|ro|46.54|24.56|147
T\xE2rgu Jiu|ro|45.05|23.28|97
T\xE2rgovi\u015Fte|ro|44.93|25.46|88
Timi\u015Foara|ro|45.75|21.23|315
Tecuci|ro|45.85|27.43|41
Suceava|ro|47.63|26.25|106
Slatina|ro|44.43|24.37|79
Sighetu Marma\u0163iei|ro|47.93|23.89|41
Sibiu|ro|45.80|24.15|152
Sf\xE2ntu Gheorghe|ro|45.87|25.78|61
Satu Mare|ro|47.80|22.86|112
Roman|ro|46.92|26.93|68
R\xE2mnicu V\xE2lcea|ro|45.10|24.37|108
Re\u015Fi\u0163a|ro|45.30|21.89|81
Ploie\u015Fti|ro|44.95|26.02|229
Pite\u015Fti|ro|44.85|24.87|168
Piatra Neam\u0163|ro|46.92|26.33|103
Petro\u015Fani|ro|45.42|23.37|44
Oradea|ro|47.05|21.92|207
Miercurea-Ciuc|ro|46.35|25.80|41
Media\u015F|ro|46.17|24.35|53
Medgidia|ro|44.25|28.28|43
Lugoj|ro|45.69|21.90|43
Ia\u015Fi|ro|47.17|27.60|318
Hunedoara|ro|45.75|22.90|69
Giurgiu|ro|43.89|25.96|69
Gala\u0163i|ro|45.44|28.05|294
Foc\u0219ani|ro|45.70|27.18|77
Drobeta-Turnu Severin|ro|44.63|22.65|102
Deva|ro|45.88|22.90|68
Craiova|ro|44.32|23.80|304
Constan\u0163a|ro|44.18|28.63|303
Cluj-Napoca|ro|46.77|23.60|317
C\xE2mpina|ro|45.13|25.73|42
Buz\u0103u|ro|45.15|26.83|131
Bucharest|ro|44.43|26.11|1877
Bra\u015Fov|ro|45.65|25.61|276
Br\u0103ila|ro|45.27|27.97|214
Boto\u015Fani|ro|47.75|26.67|115
Bistri\u0163a|ro|47.13|24.50|81
B\xE2rlad|ro|46.23|27.67|68
Baia Mare|ro|47.66|23.57|137
Bac\u0103u|ro|46.57|26.91|171
Arad|ro|46.18|21.32|169
Alexandria|ro|43.98|25.33|49
Alba Iulia|ro|46.07|23.58|66
Pa\u015Fcani|ro|47.25|26.72|45
Slobozia|ro|44.56|27.36|53
Zrenjanin|rs|45.38|20.38|80
Zemun|rs|44.85|20.40|156
Zaje\u010Dar|rs|43.90|22.26|50
Vranje|rs|42.55|21.90|56
Trstenik|rs|43.62|21.00|49
Smederevo|rs|44.66|20.93|62
Po\u017Earevac|rs|44.62|21.19|42
Pirot|rs|43.15|22.59|41
Pan\u010Devo|rs|44.87|20.64|77
Novi Pazar|rs|43.14|20.51|86
Ni\u0161|rs|43.32|21.90|250
Leskovac|rs|43.00|21.95|95
Kru\u0161evac|rs|43.58|21.33|75
Kraljevo|rs|43.73|20.69|83
Kragujevac|rs|44.02|20.92|147
Kikinda|rs|45.83|20.47|42
\u010Ca\u010Dak|rs|43.89|20.35|117
Belgrade|rs|44.80|20.47|1274
Valjevo|rs|44.28|19.90|61
U\u017Eice|rs|43.86|19.85|64
Subotica|rs|46.10|19.67|100
Sombor|rs|45.77|19.11|48
\u0160abac|rs|44.75|19.69|55
Novi Sad|rs|45.25|19.84|215
Zlatoust|ru|55.17|59.65|191
Zhukovskiy|ru|55.60|38.12|97
Zhigulevsk|ru|53.40|49.50|57
Zheleznogorsk|ru|52.33|35.37|98
Zheleznodorozhnyy|ru|55.74|38.02|142
Zelenokumsk|ru|44.41|43.88|41
Zelenograd|ru|55.98|37.18|216
Zelenodolsk|ru|55.84|48.52|100
Zavolzh\u2019ye|ru|56.64|43.39|43
Zarechnyy|ru|53.20|45.19|64
Zainsk|ru|55.32|52.07|42
Yoshkar-Ola|ru|56.64|47.89|279
Yeysk|ru|46.71|38.27|88
Yessentuki|ru|44.04|42.86|81
Yelets|ru|52.62|38.50|116
Yelabuga|ru|55.76|52.06|73
Yegor\u2019yevsk|ru|55.38|39.03|85
Yefremov|ru|53.15|38.10|45
Yartsevo|ru|55.07|32.70|53
Yaroslavl|ru|57.63|39.87|607
Yagry|ru|64.59|39.81|40
Vyshniy Voloch\xEBk|ru|57.59|34.56|54
Vyksa|ru|55.32|42.17|62
Vyborg|ru|60.71|28.75|79
Vyaz\u2019ma|ru|55.21|34.30|56
Vsevolozhsk|ru|60.02|30.67|48
Votkinsk|ru|57.05|53.99|99
Voskresensk|ru|55.32|38.65|77
Voronezh|ru|51.67|39.18|849
Volzhskiy|ru|48.79|44.78|323
Volzhsk|ru|55.87|48.36|58
Vol\u2019sk|ru|52.05|47.38|71
Vologda|ru|59.22|39.88|315
Volkhov|ru|59.93|32.34|46
Volgograd|ru|48.72|44.50|1011
Volgodonsk|ru|47.51|42.15|168
Vladimir|ru|56.14|40.40|310
Vladikavkaz|ru|43.04|44.67|317
Vidnoye|ru|55.55|37.71|52
Velikiye Luki|ru|56.34|30.55|103
Uzlovaya|ru|53.98|38.17|58
Ust\u2019-Labinsk|ru|45.21|39.69|44
Uryupinsk|ru|50.80|42.01|42
Urus-Martan|ru|43.13|45.54|41
Ulyanovsk|ru|54.33|48.39|641
Ukhta|ru|63.57|53.68|102
Ufa|ru|54.74|55.97|1033
Tver|ru|56.86|35.90|400
Tuymazy|ru|54.61|53.71|69
Tutayev|ru|57.89|39.54|44
Tula|ru|54.20|37.62|469
Tuapse|ru|44.11|39.08|64
Tosno|ru|59.54|30.88|40
Torzhok|ru|57.04|34.96|49
Tol\u2019yatti|ru|53.53|49.35|703
Timash\xEBvsk|ru|45.62|38.95|54
Tikhvin|ru|59.65|33.53|62
Tikhoretsk|ru|45.85|40.13|64
Tambov|ru|52.73|41.44|291
Taganrog|ru|47.24|38.90|279
Syzran\u2019|ru|53.16|48.47|189
Syktyvkar|ru|61.66|50.81|230
Stupino|ru|54.90|38.07|61
Sterlitamak|ru|53.62|55.95|267
Stavropol\u2019|ru|45.04|41.97|363
Staryy Oskol|ru|51.30|37.84|227
Sovetsk|ru|55.08|21.88|43
Sosnovyy Bor|ru|59.90|29.09|69
Solnechnogorsk|ru|56.18|36.98|59
Solikamsk|ru|59.63|56.77|101
Sokol|ru|59.46|40.12|42
Sochi|ru|43.60|39.73|328
Smolensk|ru|54.78|32.04|321
Slavyansk-na-Kubani|ru|45.26|38.13|65
Sibay|ru|52.72|58.67|62
Shuya|ru|56.85|41.39|61
Mikhaylovsk|ru|45.13|42.03|59
Shebekino|ru|50.41|36.91|45
Shchelkovo|ru|55.92|37.97|113
Shch\xEBkino|ru|54.01|37.52|61
Shakhty|ru|47.71|40.21|221
Severomorsk|ru|69.07|33.42|54
Severodvinsk|ru|64.56|39.83|194
Sertolovo|ru|60.14|30.20|44
Serpukhov|ru|54.92|37.41|128
Sergiyev Posad|ru|56.30|38.13|109
Satka|ru|55.04|59.04|49
Sarov|ru|54.94|43.32|88
Saratov|ru|51.54|46.01|864
Sarapul|ru|56.48|53.80|99
Saransk|ru|54.18|45.17|303
Saint Petersburg|ru|59.94|30.31|5028
Samara|ru|53.20|50.15|1135
Sal\u2019sk|ru|46.47|41.54|61
Salavat|ru|53.38|55.91|160
Safonovo|ru|55.11|33.23|46
Rzhev|ru|56.26|34.33|62
Rybinsk|ru|58.04|38.84|217
Ryazan\u2019|ru|54.63|39.69|520
Ruzayevka|ru|54.06|44.95|49
Rtishchevo|ru|52.26|43.79|44
Rostov-na-Donu|ru|47.23|39.72|1074
Rossosh\u2019|ru|51.12|38.51|64
Rossosh\u2019|ru|50.20|39.57|62
Roslavl\u2019|ru|53.95|32.86|57
Revda|ru|56.80|59.93|62
Reutov|ru|55.76|37.86|78
Rasskazovo|ru|52.66|41.88|46
Ramenskoye|ru|55.57|38.23|96
Pyatigorsk|ru|44.05|43.06|143
Pushkino|ru|56.02|37.87|103
Pushkin|ru|59.71|30.40|93
Pugachev|ru|52.01|48.80|41
Pskov|ru|57.81|28.35|202
Prokhladnyy|ru|43.76|44.03|61
Podolsk|ru|55.42|37.55|179
Petrozavodsk|ru|61.78|34.35|265
Petrodvorets|ru|59.90|29.80|62
Peterhof|ru|59.88|29.90|73
Pervoural\u2019sk|ru|56.91|59.94|134
Perm|ru|58.01|56.25|982
Pereslavl\u2019-Zalesskiy|ru|56.74|38.86|40
Novo-Peredelkino|ru|55.65|37.34|116
Penza|ru|53.20|45.00|513
Pechora|ru|65.15|57.22|46
Pavlovskiy Posad|ru|55.78|38.65|60
Otradnyy|ru|53.38|51.35|50
Orsk|ru|51.20|58.57|247
Orenburg|ru|51.77|55.10|550
Or\xEBl|ru|52.97|36.08|324
Orekhovo-Zuyevo|ru|55.81|38.96|120
Sunzha|ru|43.32|45.05|72
Oktyabr\u2019skiy|ru|54.48|53.47|108
Odintsovo|ru|55.68|37.28|137
Obninsk|ru|55.10|36.61|107
Novozybkov|ru|52.54|31.93|43
Novotroitsk|ru|51.20|58.33|106
Novoshakhtinsk|ru|47.76|39.93|99
Novorossiysk|ru|44.72|37.77|242
Novomoskovsk|ru|54.01|38.28|131
Novokuybyshevsk|ru|53.10|49.95|112
Novodvinsk|ru|64.42|40.81|43
Novocherkassk|ru|47.42|40.09|167
Novocheboksarsk|ru|56.11|47.48|128
Velikiy Novgorod|ru|58.52|31.27|215
Noginsk|ru|55.87|38.44|116
Nizhny Tagil|ru|57.92|59.97|381
Nizhniy Novgorod|ru|56.33|44.00|1284
Nizhnekamsk|ru|55.64|51.82|234
Nevinnomyssk|ru|44.63|41.94|134
Neftekamsk|ru|56.09|54.27|127
Nazran\u2019|ru|43.23|44.77|164
Naro-Fominsk|ru|55.39|36.73|73
Nal\u2019chik|ru|43.50|43.62|273
Naberezhnyye Chelny|ru|55.73|52.41|510
Mytishchi|ru|55.91|37.73|161
Murom|ru|55.58|42.04|127
Murmansk|ru|68.98|33.09|319
Mtsensk|ru|53.28|36.57|48
Mozhga|ru|56.44|52.23|47
Mozdok|ru|43.74|44.65|41
Moscow|ru|55.75|37.62|10381
Morshansk|ru|53.44|41.81|43
Monchegorsk|ru|67.94|32.87|50
Mineralnye Vody|ru|44.21|43.14|76
Mikhaylovka|ru|50.06|43.24|59
Michurinsk|ru|52.90|40.49|93
Meleuz|ru|52.96|55.93|65
Maykop|ru|44.61|40.11|144
Malgobek|ru|43.51|44.59|43
Makhachkala|ru|42.98|47.50|498
Magnitogorsk|ru|53.42|59.05|413
Lyudinovo|ru|53.87|34.45|41
Lyubertsy|ru|55.68|37.89|155
Lytkarino|ru|55.58|37.91|51
Lys\u2019va|ru|58.11|57.81|69
Luga|ru|58.74|29.85|40
Lomonosov|ru|59.91|29.77|43
Lobnya|ru|56.01|37.48|62
Livny|ru|52.43|37.61|53
Liski|ru|50.98|39.52|56
Lipetsk|ru|52.60|39.57|516
Leninogorsk|ru|54.60|52.46|66
Labinsk|ru|44.63|40.74|62
Kuznetsk|ru|53.12|46.60|90
Kursk|ru|51.74|36.19|409
Kurganinsk|ru|44.88|40.60|48
Kurchatov|ru|51.66|35.65|47
Kungur|ru|57.44|56.96|66
Kumertau|ru|52.77|55.78|65
Kstovo|ru|56.15|44.20|67
Krymsk|ru|44.93|37.99|58
Kropotkin|ru|45.44|40.58|80
Kronstadt|ru|60.00|29.77|43
Krasnyy Sulin|ru|47.89|40.07|44
Krasnoufimsk|ru|56.61|57.77|43
Krasnokamsk|ru|58.08|55.76|53
Krasnogorsk|ru|55.82|37.33|93
Krasnodar|ru|45.04|38.98|650
Kovrov|ru|56.36|41.32|154
Kotlas|ru|61.26|46.65|59
Kostroma|ru|57.77|40.93|278
Koryazhma|ru|61.31|47.17|43
Korenovsk|ru|45.47|39.45|42
Konakovo|ru|56.70|36.77|42
Kolpino|ru|59.75|30.59|139
Kolomna|ru|55.08|38.78|148
Kol\u2019chugino|ru|56.30|39.38|46
Klintsy|ru|52.76|32.24|66
Klin|ru|56.33|36.73|81
Klimovsk|ru|55.36|37.53|55
Kizlyar|ru|43.85|46.71|51
Kislovodsk|ru|43.91|42.72|133
Kirovo-Chepetsk|ru|58.55|50.04|90
Kirov|ru|58.60|49.66|457
Kirishi|ru|59.45|32.02|56
Kingisepp|ru|59.37|28.61|51
Kineshma|ru|57.44|42.13|93
Kimry|ru|56.87|37.35|52
Khimki|ru|55.90|37.43|240
Khasavyurt|ru|43.25|46.59|127
Kazan|ru|55.79|49.12|1105
Kaspiysk|ru|42.88|47.64|82
Kashira|ru|54.84|38.17|40
Kanevskaya|ru|46.08|38.96|45
Kanash|ru|55.51|47.49|50
Kamyshin|ru|50.10|45.42|129
Kamensk-Shakhtinskiy|ru|48.32|40.26|76
Kaluga|ru|54.53|36.28|339
Korolev|ru|55.91|37.83|140
Kaliningrad|ru|54.71|20.51|435
Kachkanar|ru|58.70|59.48|44
Izhevsk|ru|56.85|53.20|631
Izberbash|ru|42.57|47.86|42
Ivanteyevka|ru|55.97|37.92|51
Ivanovo|ru|57.00|40.97|421
Ishimbay|ru|53.45|56.04|70
Gus\u2019-Khrustal\u2019nyy|ru|55.61|40.65|63
Gukovo|ru|48.06|39.94|66
Gubkin|ru|51.28|37.55|87
Gryazi|ru|52.50|39.94|47
Groznyy|ru|43.31|45.69|226
Glazov|ru|58.14|52.66|101
Georgiyevsk|ru|44.15|43.47|73
Gelendzhik|ru|44.56|38.08|51
Gay|ru|51.47|58.46|42
Gatchina|ru|59.58|30.13|90
Fryazino|ru|55.96|38.05|52
Fryazevo|ru|55.73|38.46|53
Frolovo|ru|49.77|43.66|41
Ezhva|ru|61.81|50.73|56
Engel\u2019s|ru|51.48|46.11|196
Elista|ru|46.31|44.26|107
Elektrostal\u2019|ru|55.79|38.45|144
Dzerzhinskiy|ru|55.63|37.86|41
Dzerzhinsk|ru|56.24|43.46|233
Dubna|ru|56.73|37.17|61
Donetsk|ru|48.34|39.96|51
Domodedovo|ru|55.44|37.75|54
Dolgoprudnyy|ru|55.95|37.50|68
Dmitrov|ru|56.34|37.52|62
Dimitrovgrad|ru|54.21|49.62|132
Derbent|ru|42.07|48.29|106
Chusovoy|ru|58.30|57.81|50
Chistopol\u2019|ru|55.36|50.64|62
Chernyakhovsk|ru|54.63|21.82|45
Cherkessk|ru|44.22|42.06|116
Cherepovets|ru|59.13|37.90|316
Cher\xEBmushki|ru|55.66|37.56|107
Chekhov|ru|55.15|37.48|76
Cheboksary|ru|56.13|47.25|447
Chaykovskiy|ru|56.77|54.11|87
Chapayevsk|ru|52.98|49.71|70
Buzuluk|ru|52.78|52.26|88
Buynaksk|ru|42.82|47.12|63
Buguruslan|ru|53.66|52.44|54
Bugul\u2019ma|ru|54.54|52.80|92
Bud\xEBnnovsk|ru|44.78|44.17|68
Bryansk|ru|53.25|34.37|427
Borovichi|ru|58.39|33.92|57
Borisoglebsk|ru|51.37|42.08|69
Bor|ru|56.36|44.07|61
Birsk|ru|55.42|55.54|41
Berezniki|ru|59.41|56.82|168
Beloretsk|ru|53.96|58.40|70
Belorechensk|ru|44.77|39.88|55
Belgorod|ru|50.61|36.58|345
Belebey|ru|54.12|54.12|63
Belaya Kalitva|ru|48.19|40.77|48
Bataysk|ru|47.14|39.75|110
Balashov|ru|51.55|43.17|98
Balashikha|ru|55.81|37.96|150
Balakovo|ru|52.03|47.80|200
Novaya Balakhna|ru|56.49|43.60|63
Azov|ru|47.11|39.42|82
Astrakhan|ru|46.35|48.04|503
Arzamas|ru|55.39|43.84|109
Armavir|ru|44.99|41.12|200
Arkhangel\u2019sk|ru|64.54|40.54|356
Apsheronsk|ru|44.46|39.73|40
Apatity|ru|67.56|33.40|61
Anapa|ru|44.89|37.32|54
Al\u2019met\u2019yevsk|ru|54.90|52.32|140
Aleksin|ru|54.51|37.07|67
Aleksandrov|ru|56.40|38.71|64
Alatyr\u2019|ru|54.84|46.58|42
Akhtubinsk|ru|48.28|46.17|45
Adler|ru|43.43|39.92|70
Pavlovo|ru|55.97|43.09|63
Zarechnyy|ru|53.13|46.58|62
Usinsk|ru|65.99|57.53|44
Staryy Malgobek|ru|43.54|44.60|46
Zarinsk|ru|53.71|84.95|52
Yekaterinburg|ru|56.85|60.61|1350
Vorkuta|ru|67.50|64.05|80
Verkhnyaya Salda|ru|58.05|60.56|49
Verkhnyaya Pyshma|ru|56.97|60.58|59
Zelenogorsk|ru|56.11|94.60|71
Tyumen|ru|57.15|65.53|519
Troitsk|ru|54.10|61.58|82
Tomsk|ru|56.50|84.97|486
Tobol\u2019sk|ru|58.20|68.25|114
Talnakh|ru|69.49|88.40|59
Surgut|ru|61.25|73.42|300
Strezhevoy|ru|60.73|77.59|45
Sharypovo|ru|55.54|89.20|43
Shadrinsk|ru|56.09|63.63|79
Serov|ru|59.60|60.58|98
Sayanogorsk|ru|53.09|91.40|50
Rubtsovsk|ru|51.51|81.21|161
Prokop\u2019yevsk|ru|53.91|86.72|219
Polevskoy|ru|56.44|60.19|66
Osinniki|ru|53.62|87.36|49
Omsk|ru|54.99|73.37|1129
Nyagan|ru|62.14|65.39|52
Noyabrsk|ru|63.19|75.44|110
Novyy Urengoy|ru|66.08|76.63|94
Novosibirsk|ru|55.04|82.93|1419
Novokuznetsk|ru|53.76|87.11|540
Novoaltaysk|ru|53.39|83.94|61
Norilsk|ru|69.35|88.20|141
Nizhnevartovsk|ru|60.93|76.55|245
Nefteyugansk|ru|61.10|72.60|113
Nazarovo|ru|56.01|90.40|55
Nadym|ru|65.53|72.52|46
Myski|ru|53.71|87.80|44
Minusinsk|ru|53.71|91.69|73
Miass|ru|55.05|60.11|168
Mezhdurechensk|ru|53.69|88.06|101
Megion|ru|61.03|76.11|49
Mariinsk|ru|56.21|87.75|43
Lesosibirsk|ru|58.24|92.48|66
Leninsk-Kuznetsky|ru|54.66|86.17|109
Kyzyl|ru|51.71|94.45|108
Kyshtym|ru|55.71|60.55|42
Kuybyshev|ru|55.45|78.32|48
Kurgan|ru|55.45|65.33|343
Krasnoyarsk|ru|56.02|92.87|927
Krasnotur\u2019insk|ru|59.77|60.21|63
Korkino|ru|54.89|61.40|40
Kopeysk|ru|55.12|61.63|71
Kisel\xEBvsk|ru|53.99|86.66|104
Khanty-Mansiysk|ru|61.00|69.00|68
Kemerovo|ru|55.33|86.08|477
Kansk|ru|56.20|95.72|102
Kamensk-Ural\u2019skiy|ru|56.42|61.93|183
Kamen\u2019-na-Obi|ru|53.79|81.34|45
Iskitim|ru|54.64|83.30|62
Ishim|ru|56.11|69.49|68
Irbit|ru|57.67|63.07|42
Gorno-Altaysk|ru|51.96|85.92|55
Chernogorsk|ru|53.82|91.28|72
Chelyabinsk|ru|55.15|61.43|1063
Chebarkul\u2019|ru|54.97|60.36|47
Biysk|ru|52.54|85.21|215
Beryozovsky|ru|56.91|60.80|47
Ber\xEBzovskiy|ru|55.60|86.20|55
Berdsk|ru|54.76|83.10|90
Belovo|ru|54.42|86.30|76
Barnaul|ru|53.36|83.76|600
Asbest|ru|57.01|61.46|75
Anzhero-Sudzhensk|ru|56.08|86.03|83
Alapayevsk|ru|57.85|61.70|44
Achinsk|ru|56.27|90.50|118
Abakan|ru|53.72|91.43|167
Snezhinsk|ru|56.09|60.73|50
Ozersk|ru|55.76|60.70|81
Zheleznogorsk|ru|56.25|93.53|94
Novoural\u2019sk|ru|57.24|60.08|94
Seversk|ru|56.60|84.89|110
Raduzhny|ru|62.10|77.47|48
Yakutsk|ru|62.03|129.73|236
Vladivostok|ru|43.11|131.87|587
Ust\u2019-Kut|ru|56.79|105.77|48
Ust\u2019-Ilimsk|ru|58.00|102.66|100
Ussuriysk|ru|43.80|131.95|157
Usol\u2019ye-Sibirskoye|ru|52.75|103.65|86
Ulan-Ude|ru|51.83|107.61|360
Tulun|ru|54.56|100.58|51
Svobodnyy|ru|51.38|128.14|61
Spassk-Dal\u2019niy|ru|44.60|132.83|45
Shelekhov|ru|52.21|104.09|47
Partizansk|ru|43.12|133.12|42
Neryungri|ru|56.67|124.64|66
Nakhodka|ru|42.81|132.87|147
Mirny|ru|62.54|113.96|40
Lesozavodsk|ru|45.48|133.43|42
Krasnokamensk|ru|50.10|118.04|54
Komsomolsk-on-Amur|ru|50.55|137.01|276
Khabarovsk|ru|48.48|135.08|579
Irkutsk|ru|52.30|104.30|587
Chita|ru|52.03|113.50|309
Cheremkhovo|ru|53.16|103.07|57
Blagoveshchensk|ru|50.28|127.54|221
Birobidzhan|ru|48.79|132.92|76
Belogorsk|ru|50.92|128.48|68
Art\xEBm|ru|43.36|132.19|102
Arsen\u2019yev|ru|44.15|133.28|59
Angarsk|ru|52.54|103.89|243
Amursk|ru|50.24|136.88|47
Bratsk|ru|56.13|101.61|257
Sayansk|ru|54.11|102.16|44
Yuzhno-Sakhalinsk|ru|46.95|142.74|176
Yelizovo|ru|53.19|158.38|41
Petropavlovsk-Kamchatsky|ru|53.04|158.65|187
Magadan|ru|59.56|150.80|95
Kogalym|ru|62.27|74.48|58
Pyt-Yakh|ru|60.75|72.86|42
Langepas|ru|61.25|75.21|40
Lesnoy|ru|57.62|63.08|55
Vostochnoe Degunino|ru|55.88|37.56|95
Dzerzhinsky|ru|55.63|37.86|47
Rwamagana|rw|-1.95|30.43|47
Musanze|rw|-1.50|29.63|87
Kigali|rw|-1.95|30.06|745
Kibuye|rw|-2.06|29.35|48
Kibungo|rw|-2.16|30.54|46
Gitarama|rw|-2.07|29.76|88
Cyangugu|rw|-2.48|28.91|64
Gisenyi|rw|-1.70|29.26|84
Byumba|rw|-1.58|30.07|71
Butare|rw|-2.60|29.74|90
Yanbu|sa|24.09|38.06|200
Turaif|sa|31.67|38.66|41
T\u0101r\u016Bt|sa|26.57|50.04|85
Tabuk|sa|28.40|36.57|455
\u0162ubarjal|sa|30.50|38.22|40
Sul\u0163\u0101nah|sa|24.49|39.59|947
Sayh\u0101t|sa|26.48|50.05|67
Sakakah|sa|29.97|40.21|128
\u015Eafw\xE1|sa|26.65|49.96|46
\u015Eaby\u0101|sa|17.15|42.63|54
Ra\u1E29\u012Bmah|sa|26.71|50.06|41
R\u0101bigh|sa|22.80|39.03|42
Qal\u2018at B\u012Bshah|sa|20.00|42.61|82
Najr\u0101n|sa|17.49|44.13|259
Mecca|sa|21.43|39.83|1324
Khamis Mushait|sa|18.30|42.73|388
Jizan|sa|16.89|42.55|105
Jeddah|sa|21.49|39.19|2867
Ha'il|sa|27.52|41.69|267
Hafar Al-Batin|sa|28.43|45.97|272
Buraydah|sa|26.33|43.97|391
Az Zulf\u012B|sa|26.30|44.82|53
Dhahran|sa|26.29|50.11|100
Ta\u2019if|sa|21.27|40.42|531
Riyadh|sa|24.69|46.72|4206
Ar Rass|sa|25.87|43.50|82
Arar|sa|30.98|41.04|149
Qurayyat|sa|31.33|37.34|103
Al Qa\u0163\u012Bf|sa|26.57|50.01|98
Al Mubarraz|sa|25.41|49.59|291
Al Mithnab|sa|25.86|44.22|61
Medina|sa|24.47|39.61|1300
Khobar|sa|26.28|50.21|166
Al Kharj|sa|24.16|47.33|425
Al Khafj\u012B|sa|28.44|48.49|55
Al Jubayl|sa|27.02|49.62|237
Al Huf\u016Bf|sa|25.36|49.59|293
Al Bahah|sa|20.01|41.47|88
Afif|sa|23.91|42.92|46
Ad Daw\u0101dim\u012B|sa|24.51|44.39|54
Dammam|sa|26.43|50.10|769
Ab\u016B \u2018Ar\u012Bsh|sa|16.97|42.83|49
Abha|sa|18.22|42.51|211
Ash Shaf\u0101|sa|21.07|40.32|72
Honiara|sb|-9.43|159.95|56
Wad Medani|sd|14.40|33.52|333
Umm Ruwaba|sd|12.91|31.22|56
Omdurman|sd|15.64|32.48|1200
Singa|sd|13.15|33.93|250
Shendi|sd|16.69|33.43|54
Sinnar|sd|13.57|33.57|130
Rabak|sd|13.18|32.74|135
Nyala|sd|12.05|24.88|566
Kosti|sd|13.16|32.66|345
Kassala|sd|15.45|36.40|401
Kadugli|sd|11.01|29.72|88
Port Sudan|sd|19.62|37.22|490
Atbara|sd|17.70|33.99|108
An Nuh\u016Bd|sd|12.70|28.43|108
El Obeid|sd|13.18|30.22|393
Al Qadarif|sd|14.03|35.38|364
Al Man\u0101qil|sd|14.25|32.99|128
Khartoum|sd|15.55|32.53|1975
Geneina|sd|13.45|22.45|163
El Fasher|sd|13.63|25.35|253
Ad Douiem|sd|14.00|32.31|87
El Daein|sd|11.46|26.13|265
Ed Damer|sd|17.60|33.97|104
Ad-Damazin|sd|11.79|34.36|186
Gereida|sd|11.28|25.14|120
Ume\xE5|se|63.83|20.26|83
Lule\xE5|se|65.58|22.15|44
V\xE4xj\xF6|se|56.88|14.81|65
V\xE4ster\xE5s|se|59.62|16.55|118
Uppsala|se|59.86|17.64|149
Tumba|se|59.20|17.83|41
Trollh\xE4ttan|se|58.28|12.29|49
T\xE4by|se|59.44|18.07|58
Sundsvall|se|62.39|17.31|58
Stockholm|se|59.33|18.07|1515
Solna|se|59.36|18.00|67
Sollentuna|se|59.43|17.95|140
S\xF6dert\xE4lje|se|59.20|17.63|71
\xD6stersund|se|63.18|14.64|50
\xD6rebro|se|59.27|15.21|116
Norrk\xF6ping|se|58.59|16.18|94
M\xF6lndal|se|57.66|12.01|59
Malm\xF6|se|55.61|13.00|302
Lund|se|55.71|13.19|87
Link\xF6ping|se|58.41|15.62|107
Liding\xF6|se|59.37|18.13|42
Karlstad|se|59.38|13.50|61
J\xF6nk\xF6ping|se|57.78|14.16|94
Huddinge|se|59.24|17.98|90
Helsingborg|se|56.05|12.69|104
Haninge|se|59.17|18.14|75
Halmstad|se|56.67|12.86|66
G\xF6teborg|se|57.71|11.97|573
G\xE4vle|se|60.67|17.14|75
Eskilstuna|se|59.37|16.51|67
Borl\xE4nge|se|60.49|15.44|42
Bor\xE5s|se|57.72|12.94|72
Singapore|sg|1.29|103.85|3548
Woodlands|sg|1.44|103.79|253
Maribor|si|46.55|15.65|95
Ljubljana|si|46.05|14.51|272
Pre\u0161ov|sk|49.00|21.23|95
Poprad|sk|49.06|20.30|57
Michalovce|sk|48.75|21.92|40
Ko\u0161ice|sk|48.71|21.26|237
Zvolen|sk|48.57|19.15|45
\u017Dilina|sk|49.22|18.74|86
Trnava|sk|48.38|17.59|70
Tren\u010D\xEDn|sk|48.89|18.04|58
Prievidza|sk|48.77|18.63|53
Pova\u017Esk\xE1 Bystrica|sk|49.12|18.42|44
Nov\xE9 Z\xE1mky|sk|47.99|18.16|42
Nitra|sk|48.31|18.08|86
Martin|sk|49.07|18.92|55
Bratislava|sk|48.15|17.11|424
Bansk\xE1 Bystrica|sk|48.74|19.15|82
Makeni|sl|8.89|-12.04|88
Koidu|sl|8.64|-10.97|88
Kenema|sl|7.88|-11.19|143
Freetown|sl|8.49|-13.24|803
Bo|sl|7.96|-11.74|174
Ziguinchor|sn|12.57|-16.27|160
Touba|sn|14.85|-15.88|529
Ti\xE9bo|sn|14.63|-16.23|100
Thi\xE8s Nones|sn|14.78|-16.97|252
Thi\xE8s|sn|14.79|-16.93|320
Tambacounda|sn|13.77|-13.67|79
Saint-Louis|sn|16.02|-16.49|176
Richard-Toll|sn|16.46|-15.70|45
Pikine|sn|14.76|-17.39|874
Mbak\xE9|sn|14.79|-15.91|74
Louga|sn|15.62|-16.22|67
Kolda|sn|12.89|-14.94|59
Kaolack|sn|14.15|-16.07|172
Dakar|sn|14.69|-17.44|2476
Qoryooley|so|1.79|44.53|52
Mogadishu|so|2.04|45.34|2587
Marka|so|1.72|44.77|230
Kismayo|so|-0.36|42.55|235
Jilib|so|0.49|42.79|44
Jawhar|so|2.78|45.50|47
Jamaame|so|0.07|42.74|185
Hargeysa|so|9.56|44.06|478
Garoowe|so|8.40|48.48|57
Gaalkacyo|so|6.77|47.43|61
Burao|so|9.52|45.53|99
Bosaso|so|11.28|49.18|74
Berbera|so|10.44|45.01|242
Beledweyne|so|4.74|45.20|55
Baidoa|so|3.11|43.65|130
Baardheere|so|2.34|42.28|42
Afgooye|so|2.14|45.12|65
Laascaanood|so|8.48|47.36|60
Paramaribo|sr|5.87|-55.17|224
Yei|ss|4.09|30.68|40
Yambio|ss|4.57|28.39|40
Winejok|ss|9.01|27.57|300
Wau|ss|7.70|27.99|127
Malakal|ss|9.53|31.66|161
Juba|ss|4.85|31.58|450
Pajok|ss|3.87|32.48|49
S\xE3o Tom\xE9|st|0.34|6.73|53
Usulut\xE1n|sv|13.35|-88.45|52
Soyapango|sv|13.71|-89.14|330
Sonsonate|sv|13.72|-89.72|59
San Vicente|sv|13.63|-88.80|42
Santa Ana|sv|13.99|-89.56|177
San Salvador|sv|13.69|-89.19|526
San Miguel|sv|13.48|-88.18|162
San Marcos|sv|13.66|-89.18|55
Santa Tecla|sv|13.68|-89.28|125
Mejicanos|sv|13.72|-89.19|160
Delgado|sv|13.72|-89.17|72
Cuscatancingo|sv|13.73|-89.18|44
Cojutepeque|sv|13.72|-88.93|48
Apopa|sv|13.81|-89.18|112
Yabr\u016Bd|sy|33.97|36.66|41
Tartouss|sy|34.89|35.89|89
Tadmur|sy|34.56|38.28|51
As Salam\u012Byah|sy|35.01|37.05|95
Manbij|sy|36.53|37.95|99
Kh\u0101n Shaykh\u016Bn|sy|35.44|36.65|49
Kafranbel|sy|35.61|36.56|46
Jablah|sy|35.36|35.93|66
\u2018Irb\u012Bn|sy|33.54|36.37|42
Idlib|sy|35.93|36.63|129
Homs|sy|34.73|36.72|775
\u1E28am\u0101h|sy|35.13|36.76|461
Aleppo|sy|36.20|37.16|1602
Douma|sy|33.57|36.40|112
Damascus|sy|33.51|36.29|1569
Deir ez-Zor|sy|35.34|40.14|243
D\u0101rayy\u0101|sy|33.46|36.23|72
Dar\u2018\u0101|sy|32.62|36.10|98
I\u2018z\u0101z|sy|36.59|37.05|66
\u2018Ayn al \u2018Arab|sy|36.89|38.35|50
At Tall|sy|33.61|36.31|56
Ath Thawrah|sy|35.84|38.55|88
As-Suwayda|sy|32.71|36.57|59
As Saf\u012Brah|sy|36.08|37.37|64
Ar Rastan|sy|34.93|36.73|53
Ar Raqqah|sy|35.95|39.01|178
An Nabk|sy|34.02|36.73|49
Al Qu\u015Fayr|sy|34.51|36.58|41
Al May\u0101d\u012Bn|sy|35.02|40.45|55
Latakia|sy|35.53|35.79|340
Al \u1E28asakah|sy|36.50|40.75|82
Al B\u0101b|sy|36.37|37.52|131
\u2018Afr\u012Bn|sy|36.51|36.87|49
\u0100lb\u016B Kam\u0101l|sy|34.45|40.92|58
Mbabane|sz|-26.32|31.13|76
Manzini|sz|-26.50|31.38|111
Ab\xE9ch\xE9|td|13.83|20.83|74
Sarh|td|9.14|18.39|103
N'Djamena|td|12.11|15.04|721
Moundou|td|8.57|16.08|135
Kelo|td|9.31|15.81|43
Ts\xE9vi\xE9|tg|6.43|1.21|56
Sokod\xE9|tg|8.98|1.13|118
Lom\xE9|tg|6.13|1.22|750
Kpalim\xE9|tg|6.90|0.63|75
Kara|tg|9.55|1.19|104
Bassar|tg|9.25|0.78|62
Atakpam\xE9|tg|7.53|1.13|81
An\xE9ho|tg|6.23|1.59|48
Ban Talat Yai|th|7.88|98.40|52
Phetchaburi|th|13.11|99.94|47
Trang|th|7.56|99.61|67
Tha Maka|th|13.90|99.77|53
Surat Thani|th|9.14|99.33|127
Ratchaburi|th|13.54|99.82|92
Pran Buri|th|12.38|99.90|47
Phuket|th|7.89|98.40|89
Nakhon Si Thammarat|th|8.43|99.97|121
Mae Sot|th|16.72|98.57|45
Lamphun|th|18.58|99.01|43
Lampang|th|18.29|99.49|156
Kanchanaburi|th|14.00|99.55|64
Kamphaeng Phet|th|16.48|99.52|59
Hua Hin|th|12.57|99.96|50
Chumphon|th|10.50|99.18|56
Chiang Rai|th|19.91|99.83|79
Chiang Mai|th|18.79|98.98|201
Cha-am|th|12.80|99.97|49
Ko Samui|th|9.54|99.94|50
Ban Pong|th|13.82|99.88|58
Ban Na|th|17.02|99.73|40
Ban Mai|th|7.20|100.55|87
Yala|th|6.54|101.28|94
Warin Chamrap|th|15.19|104.86|43
Uttaradit|th|17.63|100.09|58
Udon Thani|th|17.42|102.79|247
Ubon Ratchathani|th|15.24|104.85|123
Tha Yang|th|12.96|99.91|43
Surin|th|14.88|103.49|47
Suphan Buri|th|14.47|100.12|53
Su-ngai Kolok|th|6.03|101.97|43
Songkhla|th|7.20|100.60|84
Si Sa Ket|th|15.11|104.33|45
Si Racha|th|13.17|100.93|179
Sattahip|th|12.67|100.90|65
Saraburi|th|14.53|100.92|68
Samut Sakhon|th|13.55|100.27|63
Samut Prakan|th|13.60|100.60|389
Sakon Nakhon|th|17.16|104.15|76
Sadao|th|6.64|100.42|46
Rayong|th|12.68|101.26|107
Phra Pradaeng|th|13.66|100.53|171
Phra Phutthabat|th|14.73|100.80|57
Phra Nakhon Si Ayutthaya|th|14.35|100.58|82
Phitsanulok|th|16.82|100.26|103
Phetchabun|th|16.42|101.16|51
Phatthalung|th|7.62|100.08|44
Pattani|th|6.87|101.25|44
Pak Kret|th|13.91|100.50|183
Pak Chong|th|14.71|101.42|49
Mueang Nonthaburi|th|13.86|100.51|292
Nong Khai|th|17.88|102.74|64
Nong Khae|th|14.34|100.87|41
Narathiwat|th|6.43|101.82|48
Nakhon Sawan|th|15.70|100.14|92
Nakhon Ratchasima|th|14.97|102.10|209
Nakhon Pathom|th|13.82|100.04|118
Mukdahan|th|16.55|104.72|40
Maha Sarakham|th|16.18|103.30|52
Lop Buri|th|14.80|100.65|58
Bangkok|th|13.75|100.50|5104
Krathum Baen|th|13.65|100.26|73
Klaeng|th|12.78|101.65|56
Khon Kaen|th|16.45|102.83|148
Khlong Luang|th|14.06|100.65|119
Kalasin|th|16.43|103.51|55
Hat Yai|th|7.01|100.48|192
Chum Phae|th|16.54|102.10|46
Chon Buri|th|13.36|100.98|219
Chanthaburi|th|12.61|102.10|100
Chaiyaphum|th|15.81|102.03|58
Chachoengsao|th|13.69|101.07|50
Pattaya|th|12.93|100.88|97
Ban Phaeo|th|13.59|100.11|42
Ban Lam Luk Ka|th|13.98|100.78|61
Bang Kruai|th|13.80|100.47|78
Bang Bua Thong|th|13.92|100.42|42
Istaravshan|tj|39.91|69.00|53
Q\u016Drghonteppa|tj|37.83|68.78|65
Vahdat|tj|38.56|69.01|46
K\u016Dlob|tj|37.91|69.78|79
Dushanbe|tj|38.54|68.78|679
Khujand|tj|40.28|69.62|145
Konibodom|tj|40.29|70.43|50
Dili|tl|-8.56|125.57|150
Balkanabat|tm|39.51|54.37|88
Ashgabat|tm|37.95|58.38|728
T\xFCrkmenba\u015Fy|tm|40.02|52.96|68
Da\u015Foguz|tm|41.84|59.97|167
Tejen|tm|37.38|60.51|67
Mary|tm|37.59|61.83|115
T\xFCrkmenabat|tm|39.07|63.58|235
Bayramaly|tm|37.62|62.17|76
Oued Lill|tn|36.83|10.04|47
Tunis|tn|36.82|10.17|693
Tataouine|tn|32.93|10.45|63
Sousse|tn|35.83|10.64|164
Sidi Bouzid|tn|35.04|9.48|42
Skanes|tn|35.78|10.80|64
Sfax|tn|34.74|10.76|277
Rad\xE8s|tn|36.77|10.27|44
K\xE9libia|tn|36.85|11.09|43
Gafsa|tn|34.42|8.78|81
Gab\xE8s|tn|33.88|10.10|110
Nabeul|tn|36.46|10.74|56
Msaken|tn|35.73|10.58|65
Menzel Bourguiba|tn|37.15|9.79|46
Medenine|tn|33.35|10.51|62
Jendouba|tn|36.50|8.78|51
Zarzis|tn|33.50|11.11|79
Houmt El Souk|tn|33.88|10.86|63
Hammam-Lif|tn|36.73|10.34|48
La Goulette|tn|36.82|10.31|80
Ben Arous|tn|36.75|10.22|75
Bizerte|tn|37.27|9.87|115
B\xE9ja|tn|36.73|9.18|57
Ariana|tn|36.86|10.19|98
Kairouan|tn|35.68|10.10|120
Kasserine|tn|35.17|8.84|82
Monastir|tn|35.78|10.83|72
La Mohammedia|tn|36.67|10.16|67
Metlaoui|tn|34.32|8.40|42
Al Mars\xE1|tn|36.88|10.32|66
Mahdia|tn|35.50|11.06|46
El Kef|tn|36.17|8.70|48
Hammamet|tn|36.40|10.62|54
El Hamma|tn|33.89|9.80|62
Douane|tn|36.45|10.76|60
Y\xFCksekova|tr|37.57|44.29|72
Yozgat|tr|39.82|34.80|88
Viran\u015Fehir|tr|37.22|39.76|154
Van|tr|38.49|43.38|372
U\u015Fak|tr|38.67|29.41|153
Urla|tr|38.32|26.76|45
\u015Eanl\u0131urfa|tr|37.17|38.79|450
Turgutlu|tr|38.50|27.70|103
Torbal\u0131|tr|38.15|27.36|50
Tire|tr|38.09|27.74|47
Tav\u015Fanl\u0131|tr|39.54|29.50|52
Tatvan|tr|38.49|42.28|73
Tarsus|tr|36.92|34.89|256
Suru\xE7|tr|36.98|38.43|47
Sorgun|tr|39.81|35.19|63
Soma|tr|39.19|27.61|66
S\xF6ke|tr|37.75|27.41|68
Siverek|tr|37.76|39.32|175
Sivas|tr|39.75|37.02|264
\u015E\u0131rnak|tr|37.51|42.45|53
Silvan|tr|38.14|41.01|66
Silopi|tr|37.24|42.46|75
Silifke|tr|36.38|33.93|75
Siirt|tr|37.93|41.94|114
Seydi\u015Fehir|tr|37.42|31.85|51
\u015Eerefliko\xE7hisar|tr|38.94|33.54|44
Sand\u0131kl\u0131|tr|38.46|30.27|43
Salihli|tr|38.48|28.15|89
Reyhanl\u0131|tr|36.27|36.57|57
Polatl\u0131|tr|39.58|32.14|93
Patnos|tr|39.22|42.86|87
Osmaniye|tr|37.07|36.25|203
\xD6demi\u015F|tr|38.23|27.97|67
Nusaybin|tr|37.07|41.21|89
Nizip|tr|37.01|37.79|82
Ni\u011Fde|tr|37.97|34.68|91
Nev\u015Fehir|tr|38.63|34.71|76
Nazilli|tr|37.92|28.32|119
Mut|tr|36.64|33.44|49
Mu\u015F|tr|38.73|41.48|83
Mu\u011Fla|tr|37.22|28.37|48
Milas|tr|37.32|27.78|43
Midyat|tr|37.42|41.34|76
Mersin|tr|36.81|34.64|538
Menemen|tr|38.61|27.07|53
Mardin|tr|37.31|40.74|71
Manisa|tr|38.61|27.43|244
Manavgat|tr|36.79|31.44|99
Malatya|tr|38.35|38.32|442
K\xFCtahya|tr|39.42|29.98|185
Ku\u015Fadas\u0131|tr|37.86|27.26|63
Kulu|tr|39.10|33.08|47
Kozan|tr|37.46|35.82|88
Konya|tr|37.87|32.48|876
K\u0131z\u0131ltepe|tr|37.19|40.58|150
K\u0131r\u015Fehir|tr|39.15|34.16|94
K\u0131r\u0131kkale|tr|39.85|33.51|211
K\u0131r\u0131khan|tr|36.50|36.36|61
Kilis|tr|36.72|37.12|82
Keskin|tr|39.67|33.61|50
Kayseri|tr|38.73|35.49|593
Karap\u0131nar|tr|37.72|33.55|50
Karaman|tr|37.18|33.22|120
A\u011Fr\u0131|tr|39.72|43.05|92
K\xE2hta|tr|37.79|38.62|73
Kahramanmara\u015F|tr|37.58|36.93|376
Kadirli|tr|37.37|36.10|70
\u0130zmir|tr|38.41|27.14|2501
Isparta|tr|37.76|30.55|172
\u0130skenderun|tr|36.59|36.17|160
I\u011Fd\u0131r|tr|39.92|44.05|76
Gaziantep|tr|37.06|37.38|1066
Fethiye|tr|36.64|29.13|60
Eski\u015Fehir|tr|39.78|30.52|515
Erzurum|tr|39.91|41.28|421
Erzincan|tr|39.74|39.49|114
Ergani|tr|38.27|39.75|53
Ere\u011Fli|tr|37.51|34.05|92
Erdemli|tr|36.60|34.31|47
Erci\u015F|tr|39.03|43.36|92
Elbistan|tr|38.21|37.20|80
Elaz\u0131\u011F|tr|38.67|39.22|298
Edremit|tr|39.60|27.02|41
D\xF6rtyol|tr|36.84|36.23|57
Do\u011Fubayaz\u0131t|tr|39.55|44.08|70
Diyarbak\u0131r|tr|37.91|40.22|645
Denizli|tr|37.77|29.09|313
\xC7umra|tr|37.57|32.77|46
Hakk\xE2ri|tr|37.57|43.74|78
Cizre|tr|37.33|42.18|81
Ceyhan|tr|37.02|35.82|96
Burdur|tr|37.72|30.29|66
Boz\xFCy\xFCk|tr|39.91|30.04|55
Bolvadin|tr|38.71|31.05|56
Bitlis|tr|38.40|42.11|46
Bismil|tr|37.85|40.66|74
Birecik|tr|37.03|37.98|44
Bing\xF6l|tr|38.88|40.49|81
Bey\u015Fehir|tr|37.68|31.72|44
Besni|tr|37.69|37.86|42
Bergama|tr|39.12|27.18|57
Belek|tr|36.86|31.06|73
Batman|tr|37.89|41.13|382
Bal\u0131kesir|tr|39.65|27.89|238
Ayval\u0131k|tr|39.32|26.69|70
Ayd\u0131n|tr|37.85|27.84|163
Antalya|tr|36.91|30.70|758
Antakya|tr|36.21|36.16|210
Ankara|tr|39.92|32.85|3517
Anamur|tr|36.08|32.84|57
Alia\u011Fa|tr|38.80|26.97|45
Ala\u015Fehir|tr|38.35|28.52|48
Alanya|tr|36.54|32.00|113
Ak\u015Fehir|tr|38.36|31.42|64
Aksaray|tr|38.37|34.03|152
Akhisar|tr|38.92|27.84|85
Ahlat|tr|38.75|42.48|65
Afyonkarahisar|tr|38.76|30.54|146
Ad\u0131yaman|tr|37.76|38.28|224
Adilcevaz|tr|38.80|42.73|53
Adana|tr|36.99|35.33|1249
Zonguldak|tr|41.45|31.79|100
Zile|tr|40.30|35.89|56
Zeytinburnu|tr|40.99|28.90|289
K\xF6rfez|tr|40.77|29.78|91
Yalova|tr|40.66|29.28|71
\xDCsk\xFCdar|tr|41.02|29.01|583
\xDCnye|tr|41.13|37.28|78
Umraniye|tr|41.02|29.12|573
Turhal|tr|40.39|36.08|111
Trabzon|tr|41.01|39.73|244
Tokat|tr|40.31|36.55|130
Tekirda\u011F|tr|40.98|27.51|122
Suluova|tr|40.83|35.65|48
\u015Ei\u015Fli|tr|41.06|28.99|315
Silivri|tr|41.07|28.25|53
\u015Eebin Karahisar|tr|40.29|38.42|47
Samsun|tr|41.28|36.34|394
Rize|tr|41.02|40.52|93
Orhangazi|tr|40.49|29.31|52
Ordu|tr|40.98|37.89|117
Niksar|tr|40.59|36.95|50
Mustafakemalpa\u015Fa|tr|40.04|28.41|101
Merzifon|tr|40.87|35.46|51
Maltepe|tr|40.94|29.16|427
L\xFCleburgaz|tr|41.40|27.36|91
K\u0131rklareli|tr|41.74|27.23|58
Ke\u015Fan|tr|40.86|26.63|45
Kavakl\u0131|tr|41.09|28.33|51
Kastamonu|tr|41.38|33.78|70
Kars|tr|40.60|43.09|77
Karacabey|tr|40.21|28.36|44
Karab\xFCk|tr|41.20|32.63|97
\u0130zmit|tr|40.76|29.93|197
Istanbul|tr|41.01|28.95|14804
\u0130negol|tr|40.08|29.51|134
G\xF6nen|tr|40.10|27.65|41
G\xF6lc\xFCk|tr|40.70|29.87|56
Giresun|tr|40.92|38.39|99
Gemlik|tr|40.43|29.16|71
Gebze|tr|40.80|29.43|281
Fatsa|tr|41.03|37.50|82
Esenyurt|tr|41.03|28.68|211
Esenler|tr|41.04|28.88|520
Ere\u011Fli|tr|41.28|31.42|89
Erbaa|tr|40.67|36.57|52
Edirne|tr|41.68|26.56|126
D\xFCzce|tr|40.84|31.16|58
Derince|tr|40.76|29.81|125
\xC7ubuk|tr|40.24|33.03|63
\xC7orum|tr|40.55|34.95|183
\xC7orlu|tr|41.16|27.80|203
\xC7erkezk\xF6y|tr|41.29|28.00|84
\xC7ar\u015Famba|tr|41.20|36.72|50
Khanjarah|tr|40.60|33.62|71
\xC7anakkale|tr|40.16|26.41|88
Bursa|tr|40.20|29.06|1413
Bulancak|tr|40.94|38.23|44
Bolu|tr|40.74|31.61|97
Bilecik|tr|40.14|29.98|40
Band\u0131rma|tr|40.35|27.98|108
Ba\u011Fc\u0131lar|tr|41.04|28.86|724
Bafra|tr|41.57|35.91|93
Arnavutk\xF6y|tr|41.18|28.74|198
Arde\u015Fen|tr|41.19|40.99|68
Amasya|tr|40.65|35.83|83
Ak\xE7aabat|tr|41.02|39.57|45
Adapazar\u0131|tr|40.78|30.40|287
Ata\u015Fehir|tr|40.98|29.12|362
Ba\u015Fak\u015Fehir|tr|41.09|28.80|194
Beylikd\xFCz\xFC|tr|40.98|28.64|122
B\xFCy\xFCk\xE7ekmece|tr|41.02|28.59|163
\xC7ankaya|tr|39.92|32.86|792
Bah\xE7elievler|tr|41.00|28.86|577
Sultangazi|tr|41.11|28.87|437
Sultanbeyli|tr|40.96|29.27|287
Sancaktepe|tr|41.00|29.23|241
Karaba\u011Flar|tr|38.37|27.14|458
Muratpa\u015Fa|tr|36.89|30.76|450
Merkezefendi|tr|37.81|29.04|280
San Fernando|tt|10.28|-61.47|55
Port of Spain|tt|10.67|-61.52|49
Mon Repos|tt|10.28|-61.45|56
Chaguanas|tt|10.52|-61.42|67
Douliu|tw|23.71|120.54|105
Yuanlin|tw|23.96|120.58|125
Donggang|tw|22.47|120.45|48
Taipei|tw|25.05|121.53|7872
Tainan|tw|22.99|120.21|771
Taichung|tw|24.15|120.68|1041
Daxi|tw|24.88|121.29|85
Banqiao|tw|25.01|121.47|543
Puli|tw|23.97|120.97|86
Nantou|tw|23.92|120.66|106
Magong|tw|23.57|119.59|56
Kaohsiung|tw|22.62|120.31|1520
Yilan|tw|24.76|121.75|94
Hualien City|tw|23.98|121.60|350
Hsinchu|tw|24.80|120.97|404
Keelung|tw|25.13|121.74|398
Taoyuan City|tw|24.99|121.30|402
Taitung City|tw|22.76|121.14|110
Zanzibar|tz|-6.16|39.20|404
Vwawa|tz|-9.11|32.93|40
Uyovu|tz|-3.28|31.53|61
Ushirombo|tz|-3.49|31.96|95
Tanga|tz|-5.07|39.10|225
Tabora|tz|-5.02|32.83|145
Sumbawanga|tz|-7.97|31.62|89
Singida|tz|-4.82|34.74|62
Shinyanga|tz|-3.66|33.42|107
Njombe|tz|-9.35|34.77|47
Mwanza|tz|-2.52|32.90|437
Musoma|tz|-1.50|33.80|121
Mpanda|tz|-6.34|31.07|73
Moshi|tz|-3.35|37.33|157
Morogoro|tz|-6.82|37.66|251
Mbeya|tz|-8.90|33.45|292
Makumbako|tz|-8.85|34.83|53
Kilosa|tz|-6.83|36.98|92
Kigoma|tz|-4.88|29.63|164
Katumba|tz|-9.23|33.62|109
Katoro|tz|-3.02|31.90|50
Iringa|tz|-7.77|35.70|112
Ifakara|tz|-8.13|36.68|50
Geita|tz|-2.87|32.23|40
Dodoma|tz|-6.17|35.74|181
Dar es Salaam|tz|-6.82|39.27|2699
Buseresere|tz|-3.02|31.87|53
Bunda|tz|-2.05|33.87|51
Bukoba|tz|-1.33|31.81|71
Bagamoyo|tz|-6.44|38.90|82
Arusha|tz|-3.37|36.68|341
Songea|tz|-10.68|35.65|126
Mtwara|tz|-10.27|40.18|97
Lindi|tz|-10.00|39.72|42
Merelani|tz|-3.56|36.98|50
Druzhkivka|ua|48.63|37.55|62
Zhytomyr|ua|50.26|28.68|282
Zhovti Vody|ua|48.34|33.50|52
Zaporizhia|ua|47.82|35.19|796
Yevpatoriya|ua|45.20|33.37|106
Yenakiyeve|ua|48.23|38.21|104
Yalta|ua|44.50|34.17|77
Voznesensk|ua|47.56|31.33|42
Vinnytsia|ua|49.23|28.48|352
Uzhgorod|ua|48.62|22.30|118
Uman|ua|48.75|30.22|88
Chystyakove|ua|48.04|38.60|68
Ternopil|ua|49.55|25.59|236
Syevyerodonets\u2019k|ua|48.95|38.49|130
Svitlovods\u2019k|ua|49.05|33.24|48
Sverdlovs\u2019k|ua|48.09|39.65|68
Sumy|ua|50.92|34.80|294
Stryi|ua|49.26|23.86|61
Kadiyivka|ua|48.57|38.64|84
Snizhne|ua|48.03|38.77|56
Smila|ua|49.22|31.89|68
Sloviansk|ua|48.87|37.62|125
Simferopol|ua|44.96|34.11|336
Shostka|ua|51.86|33.47|85
Shepetivka|ua|50.19|27.06|46
Shakhtars\u2019k|ua|48.06|38.44|72
Sevastopol|ua|44.61|33.52|416
Rubizhne|ua|49.01|38.38|63
Roven\u2019ky|ua|48.08|39.38|54
Romny|ua|50.75|33.47|49
Rivne|ua|50.62|26.23|255
Pryluky|ua|50.59|32.39|63
Poltava|ua|49.59|34.54|318
Pervomays\u2019k|ua|48.63|38.55|41
Pervomays\u2019k|ua|48.04|30.85|71
Pavlohrad|ua|48.53|35.87|116
Oleksandriya|ua|48.67|33.12|103
Odessa|ua|46.48|30.73|1002
Novovolyns\u2019k|ua|50.73|24.16|58
Novomoskovs\u2019k|ua|48.64|35.25|73
Novohrad-Volynskyi|ua|50.59|27.62|56
Nova Kakhovka|ua|46.75|33.35|51
Nizhyn|ua|51.05|31.89|75
Nikopol|ua|47.57|34.40|131
Mykolayiv|ua|46.97|32.00|511
Mukacheve|ua|48.44|22.72|82
Myrhorod|ua|49.97|33.61|41
Melitopol|ua|46.85|35.37|158
Mariupol|ua|47.10|37.54|482
Marhanets\u2019|ua|47.64|34.63|50
Makiyivka|ua|48.05|37.93|377
Lviv|ua|49.84|24.02|718
Lutsk|ua|50.76|25.34|214
Luhansk|ua|48.57|39.32|452
Lubny|ua|50.02|33.00|53
Lozova|ua|48.89|36.32|62
Lysychans\u2019k|ua|48.90|38.44|112
Kyiv|ua|50.45|30.52|2798
Kryvyi Rih|ua|47.91|33.38|652
Kremenchuk|ua|49.07|33.42|227
Krasnyy Luch|ua|48.14|38.94|90
Sorokyne|ua|48.29|39.74|49
Pokrovsk|ua|48.28|37.18|68
Kramators\u2019k|ua|48.72|37.56|174
Kovel|ua|51.22|24.71|66
Podilsk|ua|47.75|29.53|41
Korosten\u2019|ua|50.96|28.64|65
Kostyantynivka|ua|48.53|37.71|91
Konotop|ua|51.24|33.20|92
Kolomyia|ua|48.53|25.04|62
Kirovs\u2019k|ua|48.64|38.64|40
Kropyvnytskyi|ua|48.51|32.26|249
Khmelnytskyi|ua|49.42|27.00|398
Kherson|ua|46.66|32.62|320
Khartsyz\u2019k|ua|48.04|38.15|64
Kharkiv|ua|49.98|36.25|1431
Kerch|ua|45.36|36.48|149
Kamianets-Podilskyi|ua|48.68|26.59|100
Kalush|ua|49.01|24.37|68
Izyum|ua|49.21|37.25|54
Izmail|ua|45.35|28.84|72
Ivano-Frankivsk|ua|48.92|24.71|204
Irpin|ua|50.52|30.25|41
Chornomors\u2019k|ua|46.30|30.65|54
Horlivka|ua|48.34|38.05|279
Feodosiya|ua|45.03|35.38|69
Fastiv|ua|50.08|29.92|51
Energodar|ua|47.50|34.66|56
Dzhankoy|ua|45.71|34.39|42
Toretsk|ua|48.40|37.85|42
Drohobych|ua|49.35|23.51|79
Donetsk|ua|48.02|37.80|1025
Dnipro|ua|48.46|35.04|1033
Kamianske|ua|48.51|34.60|249
Myrnohrad|ua|48.31|37.26|50
Chervonohrad|ua|50.39|24.24|83
Chernivtsi|ua|48.29|25.94|236
Chernihiv|ua|51.51|31.28|308
Cherkasy|ua|49.43|32.06|298
Bucha|ua|50.54|30.21|42
Bryanka|ua|48.51|38.67|52
Brovary|ua|50.52|30.81|89
Boryspil\u2019|ua|50.35|30.96|55
Bilhorod-Dnistrovskyi|ua|46.19|30.35|50
Bila Tserkva|ua|49.81|30.11|199
Berdychiv|ua|49.90|28.60|86
Berdyansk|ua|46.77|36.80|118
Bakhmut|ua|48.59|38.00|81
Antratsyt|ua|48.12|39.09|62
Alchevs\u2019k|ua|48.47|38.82|116
Okhtyrka|ua|50.31|34.90|50
Horishni Plavni|ua|49.01|33.64|52
Varash|ua|51.35|25.85|42
Tororo|ug|0.69|34.18|40
Soroti|ug|1.71|33.61|56
Njeru|ug|0.44|33.18|62
Mukono|ug|0.35|32.76|67
Mityana|ug|0.42|32.02|41
Mbarara|ug|-0.60|30.65|98
Mbale|ug|1.08|34.18|76
Masaka|ug|-0.33|31.73|65
Lira|ug|2.25|32.90|119
Kitgum|ug|3.28|32.89|57
Kasese|ug|0.18|30.08|67
Kampala|ug|0.32|32.58|1353
Kabale|ug|-1.25|29.99|44
Jinja|ug|0.44|33.20|93
Iganga|ug|0.61|33.47|45
Gulu|ug|2.77|32.30|147
Fort Portal|ug|0.66|30.27|43
Entebbe|ug|0.06|32.48|63
Bwizibwera|ug|-0.59|30.63|79
Busia|ug|0.47|34.09|43
Arua|ug|3.02|30.91|56
Birmingham|us|33.52|-86.80|212
Decatur|us|34.61|-86.98|55
Dothan|us|31.22|-85.39|69
Florence|us|34.80|-87.68|40
Hoover|us|33.41|-86.81|85
Huntsville|us|34.73|-86.59|191
Madison|us|34.70|-86.75|47
Mobile|us|30.69|-88.04|194
Montgomery|us|32.37|-86.30|201
Tuscaloosa|us|33.21|-87.57|98
Bentonville|us|36.37|-94.21|44
Conway|us|35.09|-92.44|65
Fayetteville|us|36.06|-94.16|83
Fort Smith|us|35.39|-94.40|88
Jonesboro|us|35.84|-90.70|74
Little Rock|us|34.75|-92.29|198
North Little Rock|us|34.77|-92.27|67
Pine Bluff|us|34.23|-92.00|45
Rogers|us|36.33|-94.12|63
Springdale|us|36.19|-94.13|78
Washington, D.C.|us|38.90|-77.04|602
Wilmington|us|39.75|-75.55|72
Allapattah|us|25.81|-80.22|54
Altamonte Springs|us|28.66|-81.37|43
Apopka|us|28.68|-81.51|48
Boca Raton|us|26.36|-80.08|93
Bonita Springs|us|26.34|-81.78|52
Boynton Beach|us|26.53|-80.07|74
Bradenton|us|27.50|-82.57|54
Brandon|us|27.94|-82.29|103
Cape Coral|us|26.56|-81.95|175
Carol City|us|25.94|-80.25|63
Carrollwood Village|us|28.07|-82.52|41
Clearwater|us|27.97|-82.80|113
Coconut Creek|us|26.25|-80.18|59
Coral Gables|us|25.72|-80.27|51
Coral Springs|us|26.27|-80.27|129
Country Club|us|25.95|-80.32|47
Davie|us|26.06|-80.23|101
Daytona Beach|us|29.21|-81.02|65
Deerfield Beach|us|26.32|-80.10|80
Delray Beach|us|26.46|-80.07|66
Deltona|us|28.90|-81.26|88
Doral|us|25.82|-80.36|56
East Pensacola Heights|us|30.43|-87.18|54
Flagami|us|25.76|-80.32|51
Fort Lauderdale|us|26.12|-80.14|179
Fort Myers|us|26.62|-81.84|74
Fort Pierce|us|27.45|-80.33|44
Fountainebleau|us|25.77|-80.35|60
Gainesville|us|29.65|-82.32|130
Hialeah|us|25.86|-80.28|237
Hollywood|us|26.01|-80.15|150
Homestead|us|25.47|-80.48|66
Jacksonville|us|30.33|-81.66|868
Jupiter|us|26.93|-80.09|63
Kendale Lakes|us|25.71|-80.41|56
Kendall|us|25.68|-80.32|75
Kissimmee|us|28.30|-81.42|69
Lakeland|us|28.04|-81.95|104
Largo|us|27.91|-82.79|81
Lauderhill|us|26.14|-80.21|72
Lehigh Acres|us|26.63|-81.62|87
Margate|us|26.24|-80.21|57
Melbourne|us|28.08|-80.61|80
Miami|us|25.77|-80.19|441
Miami Beach|us|25.79|-80.13|92
Miami Gardens|us|25.94|-80.25|113
Miramar|us|25.99|-80.23|137
North Lauderdale|us|26.22|-80.23|44
North Miami|us|25.89|-80.19|62
North Miami Beach|us|25.93|-80.16|44
North Port|us|27.04|-82.24|62
Oakland Park|us|26.17|-80.13|44
Ocala|us|29.19|-82.14|58
Ocoee|us|28.57|-81.54|44
Orlando|us|28.54|-81.38|271
Ormond Beach|us|29.29|-81.06|41
Palm Bay|us|28.03|-80.59|108
Palm Beach Gardens|us|26.82|-80.14|53
Palm Coast|us|29.58|-81.21|83
Palm Harbor|us|28.08|-82.76|57
Pembroke Pines|us|26.00|-80.22|167
Pensacola|us|30.42|-87.22|53
Pine Hills|us|28.56|-81.45|60
Pinellas Park|us|27.84|-82.70|52
Plantation|us|26.13|-80.23|93
Poinciana|us|28.14|-81.46|53
Pompano Beach|us|26.24|-80.12|108
Port Charlotte|us|26.98|-82.09|54
Port Orange|us|29.14|-81.00|60
Port Saint Lucie|us|27.29|-80.35|165
Riverview|us|27.87|-82.33|71
St. Petersburg|us|27.77|-82.68|257
Sanford|us|28.80|-81.27|58
Sarasota|us|27.34|-82.53|55
Spring Hill|us|28.48|-82.53|99
Sunrise|us|26.13|-80.11|84
Tallahassee|us|30.44|-84.28|190
Tamarac|us|26.21|-80.25|65
Tamiami|us|25.76|-80.40|55
Tampa|us|27.95|-82.46|369
The Hammocks|us|25.67|-80.44|51
The Villages|us|28.93|-81.96|51
Titusville|us|28.61|-80.81|45
Town 'n' Country|us|28.01|-82.58|78
Wellington|us|26.66|-80.24|63
Wesley Chapel|us|28.24|-82.33|44
West Palm Beach|us|26.72|-80.05|107
Weston|us|26.10|-80.40|70
Winter Garden|us|28.57|-81.59|40
Albany|us|31.58|-84.16|75
Alpharetta|us|34.08|-84.29|64
Athens|us|33.96|-83.38|117
Atlanta|us|33.75|-84.39|464
Augusta|us|33.47|-81.97|43
Brookhaven|us|33.86|-84.34|52
Columbus|us|32.46|-84.99|201
Dunwoody|us|33.95|-84.33|49
Macon|us|32.84|-83.63|91
Marietta|us|33.95|-84.55|59
North Atlanta|us|33.87|-84.34|40
Peachtree Corners|us|33.97|-84.22|41
Roswell|us|34.02|-84.36|95
Sandy Springs|us|33.92|-84.38|105
Savannah|us|32.08|-81.10|146
Smyrna|us|33.88|-84.51|56
Valdosta|us|30.83|-83.28|56
Warner Robins|us|32.62|-83.63|73
Belleville|us|38.52|-89.98|42
Decatur|us|39.84|-88.95|73
Quincy|us|39.94|-91.41|41
Springfield|us|39.80|-89.64|117
Bloomington|us|39.17|-86.53|84
Carmel|us|39.98|-86.12|89
Columbus|us|39.20|-85.92|47
Evansville|us|37.97|-87.56|120
Fishers|us|39.96|-86.01|77
Greenwood|us|39.61|-86.11|56
Indianapolis|us|39.77|-86.16|830
Jeffersonville|us|38.28|-85.74|47
Lawrence|us|39.84|-86.03|48
Terre Haute|us|39.47|-87.41|61
Hutchinson|us|38.06|-97.93|42
Kansas City|us|39.11|-94.63|151
Lawrence|us|38.97|-95.24|94
Lenexa|us|38.95|-94.73|52
Manhattan|us|39.18|-96.57|56
Olathe|us|38.88|-94.82|134
Overland Park|us|38.98|-94.67|187
Salina|us|38.84|-97.61|48
Shawnee|us|39.04|-94.72|65
Topeka|us|39.05|-95.68|127
Wichita|us|37.69|-97.34|390
Bowling Green|us|36.99|-86.44|64
Covington|us|39.08|-84.51|41
Ironville|us|38.46|-82.69|289
Lexington|us|37.99|-84.48|225
Lexington-Fayette|us|38.05|-84.46|314
Louisville|us|38.25|-85.76|244
Meads|us|38.41|-82.71|289
Owensboro|us|37.77|-87.11|59
Alexandria|us|31.31|-92.45|48
Baton Rouge|us|30.44|-91.19|229
Bossier City|us|32.52|-93.73|68
Kenner|us|29.99|-90.24|67
Lafayette|us|30.22|-92.02|128
Lake Charles|us|30.21|-93.20|76
Metairie|us|29.98|-90.15|138
Metairie Terrace|us|29.98|-90.16|142
Monroe|us|32.51|-92.12|50
New Orleans|us|29.95|-90.08|390
Shreveport|us|32.53|-93.75|197
Aspen Hill|us|39.08|-77.07|49
Baltimore|us|39.29|-76.61|622
Bethesda|us|38.98|-77.10|61
Bowie|us|38.94|-76.73|58
Catonsville|us|39.27|-76.73|42
Columbia|us|39.24|-76.84|100
Dundalk|us|39.25|-76.52|64
Ellicott City|us|39.27|-76.80|66
Frederick|us|39.41|-77.41|69
Gaithersburg|us|39.14|-77.20|67
Germantown|us|39.17|-77.27|86
Glen Burnie|us|39.16|-76.62|68
Hagerstown|us|39.64|-77.72|40
North Bethesda|us|39.04|-77.12|44
Potomac|us|39.02|-77.21|45
Rockville|us|39.08|-77.15|67
Severn|us|39.14|-76.70|44
Silver Spring|us|38.99|-77.03|71
Towson|us|39.40|-76.60|55
Waldorf|us|38.62|-76.94|68
Wheaton|us|39.04|-77.06|48
Blue Springs|us|39.02|-94.28|54
Chesterfield|us|38.66|-90.58|48
Columbia|us|38.95|-92.33|119
East Independence|us|39.10|-94.36|111
Florissant|us|38.79|-90.32|52
Independence|us|39.09|-94.42|117
Jefferson City|us|38.58|-92.17|43
Joplin|us|37.08|-94.51|52
Kansas City|us|39.10|-94.58|475
Lee's Summit|us|38.91|-94.38|95
O'Fallon|us|38.81|-90.70|85
Saint Charles|us|38.78|-90.48|66
Saint Joseph|us|39.77|-94.85|77
St. Louis|us|38.63|-90.20|316
Saint Peters|us|38.80|-90.63|53
Springfield|us|37.22|-93.30|167
Biloxi|us|30.40|-88.89|46
Gulfport|us|30.37|-89.09|72
Hattiesburg|us|31.33|-89.29|47
Jackson|us|32.30|-90.18|171
Southaven|us|34.99|-90.01|53
West Gulfport|us|30.40|-89.09|71
Apex|us|35.73|-78.85|46
Asheville|us|35.60|-82.55|89
Burlington|us|36.10|-79.44|52
Cary|us|35.79|-78.78|160
Chapel Hill|us|35.91|-79.06|60
Charlotte|us|35.23|-80.84|827
Concord|us|35.41|-80.58|88
Durham|us|35.99|-78.90|258
Fayetteville|us|35.05|-78.88|202
Gastonia|us|35.26|-81.19|75
Greensboro|us|36.07|-79.79|285
Greenville|us|35.61|-77.37|91
Hickory|us|35.73|-81.34|40
High Point|us|35.96|-80.01|110
Huntersville|us|35.41|-80.84|53
Jacksonville|us|34.75|-77.43|67
Kannapolis|us|35.49|-80.62|46
Raleigh|us|35.77|-78.64|451
Rocky Mount|us|35.94|-77.79|56
Wilmington|us|34.23|-77.94|116
Wilson|us|35.72|-77.92|50
Winston-Salem|us|36.10|-80.24|241
Camden|us|39.93|-75.12|76
Cherry Hill|us|39.93|-75.03|70
Jackson|us|39.78|-74.86|55
Mount Laurel|us|39.93|-74.89|42
Sicklerville|us|39.72|-74.97|43
South Vineland|us|39.45|-75.03|58
Toms River|us|39.95|-74.20|89
Vineland|us|39.49|-75.03|61
Beavercreek|us|39.71|-84.06|46
Cincinnati|us|39.13|-84.51|297
Columbus|us|39.96|-83.00|850
Dayton|us|39.76|-84.19|141
Fairfield|us|39.35|-84.56|43
Hamilton|us|39.40|-84.56|62
Kettering|us|39.69|-84.17|56
Middletown|us|39.52|-84.40|49
Springfield|us|39.92|-83.81|60
Broken Arrow|us|36.05|-95.79|107
Edmond|us|35.65|-97.48|90
Enid|us|36.40|-97.88|52
Lawton|us|34.61|-98.39|97
Midwest City|us|35.45|-97.40|57
Moore|us|35.34|-97.49|60
Norman|us|35.22|-97.44|120
Oklahoma City|us|35.47|-97.52|631
Stillwater|us|36.12|-97.06|49
Tulsa|us|36.15|-95.99|404
Philadelphia|us|39.95|-75.16|1567
York|us|39.96|-76.73|44
Charleston|us|32.78|-79.93|133
Columbia|us|34.00|-81.03|134
Goose Creek|us|32.98|-80.03|41
Greenville|us|34.85|-82.39|65
Hilton Head Island|us|32.19|-80.74|41
Mount Pleasant|us|32.79|-79.86|81
North Charleston|us|32.85|-79.97|108
Rock Hill|us|34.92|-81.03|72
Summerville|us|33.02|-80.18|49
Sumter|us|33.92|-80.34|41
Bartlett|us|35.20|-89.87|59
Brentwood|us|36.03|-86.78|42
Chattanooga|us|35.05|-85.31|177
Clarksville|us|36.53|-87.36|149
Cleveland|us|35.16|-84.88|44
Collierville|us|35.04|-89.66|49
East Chattanooga|us|35.07|-85.25|154
Franklin|us|35.93|-86.87|73
Hendersonville|us|36.30|-86.62|56
Jackson|us|35.61|-88.81|67
Johnson City|us|36.31|-82.35|66
Kingsport|us|36.55|-82.56|53
Knoxville|us|35.96|-83.92|185
Memphis|us|35.15|-90.05|656
Murfreesboro|us|35.85|-86.39|126
Nashville|us|36.17|-86.78|531
Smyrna|us|35.98|-86.52|47
Abilene|us|32.45|-99.73|122
Alief|us|29.71|-95.60|99
Allen|us|33.10|-96.67|98
Arlington|us|32.74|-97.11|388
Atascocita|us|30.00|-95.18|66
Austin|us|30.27|-97.74|932
Baytown|us|29.74|-94.98|76
Beaumont|us|30.09|-94.10|118
Bedford|us|32.84|-97.14|49
Brownsville|us|25.90|-97.50|184
Bryan|us|30.67|-96.37|82
Burleson|us|32.54|-97.32|44
Carrollton|us|32.95|-96.89|133
Cedar Hill|us|32.59|-96.96|49
Cedar Park|us|30.51|-97.82|66
College Station|us|30.63|-96.33|108
Conroe|us|30.31|-95.46|69
Coppell|us|32.95|-97.02|41
Corpus Christi|us|27.80|-97.40|324
Cypress|us|29.97|-95.70|46
Dallas|us|32.78|-96.81|1300
DeSoto|us|32.59|-96.86|52
Denton|us|33.21|-97.13|131
Edinburg|us|26.30|-98.16|84
Euless|us|32.84|-97.08|54
Flower Mound|us|33.01|-97.10|71
Fort Worth|us|32.73|-97.32|833
Frisco|us|33.15|-96.82|154
Galveston|us|29.30|-94.80|50
Garland|us|32.91|-96.64|237
Georgetown|us|30.63|-97.68|64
Grand Prairie|us|32.75|-97.00|188
Grapevine|us|32.93|-97.08|51
Haltom City|us|32.80|-97.27|44
Harlingen|us|26.19|-97.70|66
Houston|us|29.76|-95.36|2296
Huntsville|us|30.72|-95.55|41
Irving|us|32.81|-96.95|237
Keller|us|32.93|-97.25|46
Killeen|us|31.12|-97.73|141
Laredo|us|27.51|-99.51|255
League City|us|29.51|-95.09|98
Lewisville|us|33.05|-96.99|104
Longview|us|32.50|-94.74|82
Mansfield|us|32.56|-97.14|64
McAllen|us|26.20|-98.23|140
McKinney|us|33.20|-96.62|163
Mesquite|us|32.77|-96.60|145
Mission|us|26.22|-98.33|83
Missouri City|us|29.62|-95.54|74
New Braunfels|us|29.70|-98.12|71
North Richland Hills|us|32.83|-97.23|69
Pasadena|us|29.69|-95.21|154
Pearland|us|29.56|-95.29|109
Pflugerville|us|30.44|-97.62|57
Pharr|us|26.19|-98.18|77
Plano|us|33.02|-96.70|284
Port Arthur|us|29.89|-93.94|55
Richardson|us|32.95|-96.73|111
Rockwall|us|32.93|-96.46|43
Round Rock|us|30.51|-97.68|116
Rowlett|us|32.90|-96.56|60
San Antonio|us|29.42|-98.49|1470
San Marcos|us|29.88|-97.94|61
Sherman|us|33.64|-96.61|41
Spring|us|30.08|-95.42|54
Sugar Land|us|29.62|-95.63|88
Temple|us|31.10|-97.34|72
Texas City|us|29.38|-94.90|48
The Colony|us|33.09|-96.89|42
The Woodlands|us|30.16|-95.49|94
Tyler|us|32.35|-95.30|104
Victoria|us|28.81|-97.00|68
Waco|us|31.55|-97.15|132
Wichita Falls|us|33.91|-98.49|105
Wylie|us|33.02|-96.54|47
Alexandria|us|38.80|-77.05|154
Annandale|us|38.83|-77.20|41
Arlington|us|38.88|-77.10|208
Ashburn|us|39.04|-77.49|44
Blacksburg|us|37.23|-80.41|44
Burke|us|38.79|-77.27|41
Centreville|us|38.84|-77.43|71
Charlottesville|us|38.03|-78.48|47
Chesapeake|us|36.82|-76.27|235
Dale City|us|38.64|-77.31|66
Danville|us|36.59|-79.40|42
East Hampton|us|37.04|-76.33|148
Hampton|us|37.03|-76.35|136
Harrisonburg|us|38.45|-78.87|53
Lake Ridge|us|38.69|-77.30|41
Leesburg|us|39.12|-77.56|51
Lynchburg|us|37.41|-79.14|80
Manassas|us|38.75|-77.48|42
McLean|us|38.93|-77.18|48
Newport News|us|37.08|-76.47|182
Norfolk|us|36.85|-76.29|246
Portsmouth|us|36.84|-76.30|96
Portsmouth Heights|us|36.82|-76.37|99
Reston|us|38.97|-77.34|58
Richmond|us|37.55|-77.46|220
Roanoke|us|37.27|-79.94|100
South Suffolk|us|36.72|-76.59|81
Suffolk|us|36.73|-76.58|88
Tuckahoe|us|37.59|-77.56|45
Virginia Beach|us|36.85|-75.98|453
West Lynchburg|us|37.40|-79.18|66
Charleston|us|38.35|-81.63|50
Huntington|us|38.42|-82.45|49
Auburn|us|32.61|-85.48|62
Revere|us|42.41|-71.01|53
Danbury|us|41.39|-73.45|85
Cleveland Heights|us|41.52|-81.56|45
East Hartford|us|41.78|-72.61|51
East Norwalk|us|41.11|-73.40|85
Enfield|us|41.98|-72.59|45
Fairfield|us|41.14|-73.26|59
Hamden|us|41.40|-72.90|60
Hartford|us|41.76|-72.69|124
Meriden|us|41.54|-72.81|60
Middletown|us|41.56|-72.65|47
Milford|us|41.22|-73.06|53
New Britain|us|41.66|-72.78|73
New Haven|us|41.31|-72.93|130
North Stamford|us|41.14|-73.54|121
Norwalk|us|41.12|-73.41|88
Shelton|us|41.32|-73.09|41
Stamford|us|41.05|-73.54|129
Stratford|us|41.18|-73.13|51
Waterbury|us|41.56|-73.05|109
West Hartford|us|41.76|-72.74|63
West Haven|us|41.27|-72.95|55
Ames|us|42.03|-93.62|65
Ankeny|us|41.73|-93.61|57
Cedar Falls|us|42.53|-92.45|41
Cedar Rapids|us|42.01|-91.64|130
Council Bluffs|us|41.26|-95.86|63
Davenport|us|41.52|-90.58|103
Des Moines|us|41.60|-93.61|210
Dubuque|us|42.50|-90.66|59
Iowa City|us|41.66|-91.53|74
Sioux City|us|42.50|-96.40|83
Urbandale|us|41.63|-93.71|44
Waterloo|us|42.49|-92.34|68
West Des Moines|us|41.58|-93.71|64
Arlington Heights|us|42.09|-87.98|76
Aurora|us|41.76|-88.32|201
Bartlett|us|42.00|-88.19|42
Berwyn|us|41.85|-87.79|56
Bloomington|us|40.48|-88.99|78
Bolingbrook|us|41.70|-88.07|74
Buffalo Grove|us|42.15|-87.96|41
Carol Stream|us|41.91|-88.13|40
Champaign|us|40.12|-88.24|86
Chicago|us|41.85|-87.65|2721
Cicero|us|41.85|-87.75|84
Crystal Lake|us|42.24|-88.32|40
DeKalb|us|41.93|-88.75|43
Des Plaines|us|42.03|-87.88|59
Downers Grove|us|41.81|-88.01|50
Elgin|us|42.04|-88.28|112
Elmhurst|us|41.90|-87.94|46
Evanston|us|42.04|-87.69|76
Glenview|us|42.07|-87.79|47
Hoffman Estates|us|42.04|-88.08|52
Joliet|us|41.53|-88.08|148
Lombard|us|41.88|-88.01|44
Moline|us|41.51|-90.52|43
Mount Prospect|us|42.07|-87.94|55
Naperville|us|41.79|-88.15|147
Normal|us|40.51|-88.99|54
North Peoria|us|40.72|-89.58|113
Oak Lawn|us|41.71|-87.76|57
Oak Park|us|41.89|-87.78|52
Orland Park|us|41.63|-87.85|59
Palatine|us|42.11|-88.03|69
Peoria|us|40.69|-89.59|115
Plainfield|us|41.63|-88.20|43
Rockford|us|42.27|-89.09|148
Schaumburg|us|42.03|-88.08|75
Skokie|us|42.03|-87.73|65
Streamwood|us|42.03|-88.18|41
Tinley Park|us|41.57|-87.78|57
Urbana|us|40.11|-88.21|42
Waukegan|us|42.36|-87.84|88
Wheaton|us|41.87|-88.11|54
Anderson|us|40.11|-85.68|55
Elkhart|us|41.68|-85.98|52
Fort Wayne|us|41.13|-85.13|260
Gary|us|41.59|-87.35|77
Hammond|us|41.58|-87.50|78
Kokomo|us|40.49|-86.13|58
Lafayette|us|40.42|-86.88|71
Mishawaka|us|41.66|-86.16|48
Muncie|us|40.19|-85.39|70
Noblesville|us|40.05|-86.01|59
South Bend|us|41.68|-86.25|102
West Lafayette|us|40.43|-86.91|46
Arlington|us|42.42|-71.16|43
Attleboro|us|41.94|-71.29|44
Barnstable|us|41.70|-70.30|48
Beverly|us|42.56|-70.88|41
Beverly Cove|us|42.55|-70.85|40
Boston|us|42.36|-71.06|667
Brockton|us|42.08|-71.02|95
Brookline|us|42.33|-71.12|59
Cambridge|us|42.38|-71.11|110
Chicopee|us|42.15|-72.61|57
Everett|us|42.41|-71.05|46
Fall River|us|41.70|-71.16|89
Fitchburg|us|42.58|-71.80|41
Framingham|us|42.28|-71.42|68
Framingham Center|us|42.30|-71.44|65
Haverhill|us|42.78|-71.08|63
Holyoke|us|42.20|-72.62|41
Lawrence|us|42.71|-71.16|80
Leominster|us|42.53|-71.76|42
Lowell|us|42.63|-71.32|111
Lynn|us|42.47|-70.95|92
Malden|us|42.43|-71.07|61
Medford|us|42.42|-71.11|57
Methuen|us|42.73|-71.19|47
New Bedford|us|41.64|-70.93|95
Newton|us|42.34|-71.21|89
North Chicopee|us|42.18|-72.60|55
Peabody|us|42.53|-70.93|53
Pittsfield|us|42.45|-73.25|43
Quincy|us|42.25|-71.00|94
Salem|us|42.52|-70.90|43
Somerville|us|42.39|-71.10|80
South Peabody|us|42.51|-70.95|50
Springfield|us|42.10|-72.59|154
Taunton|us|41.90|-71.09|57
Waltham|us|42.38|-71.24|63
Westfield|us|42.13|-72.75|42
Weymouth|us|42.22|-70.94|54
Worcester|us|42.26|-71.80|185
Portland|us|43.66|-70.26|67
Ann Arbor|us|42.28|-83.74|117
Battle Creek|us|42.32|-85.18|52
Canton|us|42.31|-83.48|87
Clinton Township|us|42.59|-82.92|100
Dearborn|us|42.32|-83.18|95
Dearborn Heights|us|42.34|-83.27|56
Detroit|us|42.33|-83.05|677
East Lansing|us|42.74|-84.48|48
Farmington Hills|us|42.49|-83.38|81
Flint|us|43.01|-83.69|98
Grand Rapids|us|42.96|-85.67|195
Kalamazoo|us|42.29|-85.59|76
Kentwood|us|42.87|-85.64|51
Lansing|us|42.73|-84.56|115
Livonia|us|42.37|-83.35|95
Midland|us|43.62|-84.25|42
Novi|us|42.48|-83.48|59
Pontiac|us|42.64|-83.29|60
Portage|us|42.20|-85.58|48
Redford|us|42.38|-83.30|50
Rochester Hills|us|42.66|-83.15|73
Roseville|us|42.50|-82.94|48
Royal Oak|us|42.49|-83.14|59
Saginaw|us|43.42|-83.95|49
Shelby|us|42.67|-83.03|74
Southfield|us|42.47|-83.22|73
Saint Clair Shores|us|42.50|-82.89|60
Sterling Heights|us|42.58|-83.03|132
Taylor|us|42.24|-83.27|62
Troy|us|42.61|-83.15|83
Warren|us|42.49|-83.01|134
Waterford|us|42.69|-83.41|76
Westland|us|42.32|-83.40|82
Wyoming|us|42.91|-85.71|75
Apple Valley|us|44.73|-93.22|51
Blaine|us|45.16|-93.23|62
Bloomington|us|44.84|-93.30|86
Brooklyn Park|us|45.09|-93.36|79
Burnsville|us|44.77|-93.28|61
Coon Rapids|us|45.12|-93.29|62
Duluth|us|46.78|-92.11|86
Eagan|us|44.80|-93.17|66
Eden Prairie|us|44.85|-93.47|63
Edina|us|44.89|-93.35|50
Lakeville|us|44.65|-93.24|61
Mankato|us|44.16|-94.01|41
Maple Grove|us|45.07|-93.46|68
Maplewood|us|44.95|-93.00|41
Minneapolis|us|44.98|-93.26|411
Minnetonka|us|44.91|-93.50|52
Minnetonka Mills|us|44.94|-93.44|50
Moorhead|us|46.87|-96.77|42
Plymouth|us|45.01|-93.46|76
Rochester|us|44.02|-92.47|112
Saint Cloud|us|45.56|-94.16|66
Saint Louis Park|us|44.95|-93.35|45
Saint Paul|us|44.94|-93.09|285
West Coon Rapids|us|45.16|-93.35|63
Woodbury|us|44.92|-92.96|68
Fargo|us|46.88|-96.79|119
Grand Forks|us|47.93|-97.03|57
Bellevue|us|41.14|-95.89|56
Grand Island|us|40.93|-98.34|51
Lincoln|us|40.80|-96.67|277
Omaha|us|41.26|-95.94|444
Concord|us|43.21|-71.54|43
East Concord|us|43.24|-71.54|43
Manchester|us|43.00|-71.45|110
Nashua|us|42.77|-71.47|88
Bayonne|us|40.67|-74.11|66
Bloomfield|us|40.81|-74.19|49
Clifton|us|40.86|-74.16|86
East Brunswick|us|40.43|-74.42|48
East Orange|us|40.77|-74.20|65
Edison|us|40.52|-74.41|103
Elizabeth|us|40.66|-74.21|129
Hackensack|us|40.89|-74.04|45
Hoboken|us|40.74|-74.03|54
Irvington|us|40.73|-74.23|61
Jersey City|us|40.73|-74.08|264
Kearny|us|40.77|-74.15|42
Lakewood|us|40.10|-74.22|54
Linden|us|40.62|-74.24|42
Marlboro|us|40.32|-74.25|40
New Brunswick|us|40.49|-74.45|57
Newark|us|40.74|-74.17|282
North Bergen|us|40.80|-74.01|63
Parsippany|us|40.86|-74.43|51
Passaic|us|40.86|-74.13|71
Paterson|us|40.92|-74.17|148
Perth Amboy|us|40.51|-74.27|53
Piscataway|us|40.50|-74.40|56
Plainfield|us|40.63|-74.41|51
Sayreville|us|40.46|-74.36|45
Sayreville Junction|us|40.47|-74.33|43
Teaneck|us|40.90|-74.02|40
Trenton|us|40.22|-74.74|84
Union|us|40.70|-74.26|57
Union City|us|40.78|-74.02|69
Wayne|us|40.93|-74.28|58
West New York|us|40.79|-74.01|53
West Orange|us|40.80|-74.24|48
Albany|us|42.65|-73.76|98
Amherst|us|42.98|-78.80|122
Astoria|us|40.77|-73.93|150
Bayside|us|40.77|-73.78|66
Bensonhurst|us|40.60|-73.99|60
Binghamton|us|42.10|-75.92|46
Borough Park|us|40.63|-74.00|149
Brentwood|us|40.78|-73.25|61
The Bronx|us|40.85|-73.87|1385
Brooklyn|us|40.65|-73.95|2301
Brownsville|us|40.66|-73.92|74
Buffalo|us|42.89|-78.88|258
Bushwick|us|40.69|-73.92|113
Canarsie|us|40.64|-73.90|87
Cheektowaga|us|42.90|-78.75|75
Coney Island|us|40.58|-73.99|60
Corona|us|40.75|-73.86|110
Cypress Hills|us|40.68|-73.89|55
East Flatbush|us|40.65|-73.93|178
Elmhurst|us|40.74|-73.88|113
Flatbush|us|40.65|-73.96|93
Flatlands|us|40.62|-73.93|64
Fordham|us|40.86|-73.90|95
Forest Hills|us|40.72|-73.85|68
Freeport|us|40.66|-73.58|43
Gravesend|us|40.60|-73.97|112
Greenburgh|us|41.03|-73.84|87
Hempstead|us|40.71|-73.62|56
Hicksville|us|40.77|-73.53|42
Irondequoit|us|43.21|-77.58|52
Jackson Heights|us|40.76|-73.89|67
Jamaica|us|40.69|-73.81|217
Kings Bridge|us|40.88|-73.91|75
Levittown|us|40.73|-73.51|52
Manhattan|us|40.78|-73.97|1488
Maspeth|us|40.72|-73.91|48
Morris Heights|us|40.85|-73.92|41
Mott Haven|us|40.81|-73.92|51
Mount Vernon|us|40.91|-73.84|69
New Rochelle|us|40.91|-73.78|80
New York|us|40.71|-74.01|8175
Niagara Falls|us|43.09|-79.06|49
Ozone Park|us|40.68|-73.84|54
Parkchester|us|40.84|-73.86|66
Queens Village|us|40.73|-73.74|52
Queens|us|40.68|-73.84|2273
Rego Park|us|40.73|-73.85|44
Richmond Hill|us|40.70|-73.83|99
Rochester|us|43.15|-77.62|210
Schenectady|us|42.81|-73.94|65
Sheepshead Bay|us|40.59|-73.94|123
Staten Island|us|40.56|-74.14|469
Sunnyside|us|40.74|-73.94|50
Syracuse|us|43.05|-76.15|144
Troy|us|42.73|-73.69|50
Utica|us|43.10|-75.23|61
Wakefield|us|40.90|-73.85|52
Washington Heights|us|40.85|-73.94|153
West Albany|us|42.68|-73.78|94
West Babylon|us|40.72|-73.35|43
West Seneca|us|42.85|-78.80|45
White Plains|us|41.03|-73.76|58
Woodside|us|40.75|-73.91|42
Yonkers|us|40.93|-73.90|201
Akron|us|41.08|-81.52|198
Canton|us|40.80|-81.38|72
Cleveland|us|41.50|-81.70|388
Cuyahoga Falls|us|41.13|-81.48|49
Dublin|us|40.10|-83.11|45
Elyria|us|41.37|-82.11|54
Euclid|us|41.59|-81.53|48
Findlay|us|41.04|-83.65|41
Lakewood|us|41.48|-81.80|51
Lorain|us|41.45|-82.18|64
Mansfield|us|40.76|-82.52|47
Mentor|us|41.67|-81.34|47
Newark|us|40.06|-82.40|48
Parma|us|41.40|-81.72|80
Strongsville|us|41.31|-81.84|45
Toledo|us|41.66|-83.56|280
Warren|us|41.24|-80.82|40
Youngstown|us|41.10|-80.65|65
Allentown|us|40.61|-75.49|120
Altoona|us|40.52|-78.39|45
Bethlehem|us|40.63|-75.37|75
Erie|us|42.13|-80.09|99
Harrisburg|us|40.27|-76.88|49
Lancaster|us|40.04|-76.31|59
Levittown|us|40.16|-74.83|53
Pittsburgh|us|40.44|-80.00|304
Reading|us|40.34|-75.93|88
Scranton|us|41.41|-75.66|77
State College|us|40.79|-77.86|42
Wilkes-Barre|us|41.25|-75.88|41
Cranston|us|41.78|-71.44|81
East Providence|us|41.81|-71.37|47
Pawtucket|us|41.88|-71.38|72
Providence|us|41.82|-71.41|179
Warwick|us|41.70|-71.42|82
Woonsocket|us|42.00|-71.51|41
Sioux Falls|us|43.55|-96.70|172
Burlington|us|44.48|-73.21|42
Appleton|us|44.26|-88.42|74
Eau Claire|us|44.81|-91.50|68
Fond du Lac|us|43.77|-88.44|43
Green Bay|us|44.52|-88.02|105
Janesville|us|42.68|-89.02|64
Kenosha|us|42.58|-87.82|100
La Crosse|us|43.80|-91.24|52
Madison|us|43.07|-89.40|249
Milwaukee|us|43.04|-87.91|600
North La Crosse|us|43.85|-91.25|50
Oshkosh|us|44.02|-88.54|67
Racine|us|42.73|-87.78|78
Sheboygan|us|43.75|-87.71|49
Waukesha|us|43.01|-88.23|72
Wauwatosa|us|43.05|-88.01|48
West Allis|us|43.02|-88.01|61
Bridgeport|us|41.18|-73.19|148
Bristol|us|41.67|-72.95|60
Buckeye|us|33.37|-112.58|51
Casa Grande|us|32.88|-111.76|51
Casas Adobes|us|32.32|-111.00|67
Catalina Foothills|us|32.30|-110.92|51
Chandler|us|33.31|-111.84|261
Deer Valley|us|33.68|-112.13|166
Flagstaff|us|35.20|-111.65|70
Gilbert|us|33.35|-111.79|248
Glendale|us|33.54|-112.19|240
Goodyear|us|33.44|-112.36|79
Lake Havasu City|us|34.48|-114.32|54
Marana|us|32.44|-111.23|41
Maricopa|us|33.06|-112.05|49
Maryvale|us|33.50|-112.18|208
Mesa|us|33.42|-111.82|472
Oro Valley|us|32.39|-110.97|44
Peoria|us|33.58|-112.24|171
Phoenix|us|33.45|-112.07|1563
Prescott|us|34.54|-112.47|42
Prescott Valley|us|34.61|-112.32|42
Scottsdale|us|33.51|-111.90|237
Sierra Vista|us|31.55|-110.30|43
Surprise|us|33.63|-112.33|128
Tempe|us|33.41|-111.91|176
Tempe Junction|us|33.41|-111.94|158
Tucson|us|32.22|-110.93|532
Yuma|us|32.73|-114.62|94
Alameda|us|37.77|-122.26|79
Alhambra|us|34.10|-118.13|86
Aliso Viejo|us|33.57|-117.73|50
Altadena|us|34.19|-118.13|43
Anaheim|us|33.84|-117.91|351
Antelope|us|38.71|-121.33|46
Antioch|us|38.00|-121.81|111
Apple Valley|us|34.50|-117.19|72
Arcadia|us|34.14|-118.04|58
Azusa|us|34.13|-117.91|50
Bakersfield|us|35.37|-119.02|374
Baldwin Park|us|34.09|-117.96|77
Beaumont|us|33.93|-116.98|44
Bell Gardens|us|33.97|-118.15|43
Bellflower|us|33.88|-118.12|78
Berkeley|us|37.87|-122.27|121
Brea|us|33.92|-117.90|42
Brentwood|us|37.93|-121.70|59
Buena Park|us|33.87|-118.00|83
Burbank|us|34.18|-118.31|105
Calexico|us|32.68|-115.50|40
Camarillo|us|34.22|-119.04|68
Campbell|us|37.29|-121.95|41
Carlsbad|us|33.16|-117.35|113
Carmichael|us|38.62|-121.33|62
Carson|us|33.83|-118.28|93
Castro Valley|us|37.69|-122.09|61
Cathedral City|us|33.78|-116.47|54
Ceres|us|37.59|-120.96|48
Cerritos|us|33.86|-118.06|50
Chico|us|39.73|-121.84|90
Chino|us|34.01|-117.69|86
Chino Hills|us|33.99|-117.76|78
Chula Vista|us|32.64|-117.08|266
Citrus Heights|us|38.71|-121.28|87
Clovis|us|36.83|-119.70|104
Coachella|us|33.68|-116.17|45
Colton|us|34.07|-117.31|55
Compton|us|33.90|-118.22|98
Concord|us|37.98|-122.03|129
Corona|us|33.88|-117.57|164
Costa Mesa|us|33.64|-117.92|113
Covina|us|34.09|-117.89|49
Cupertino|us|37.32|-122.03|61
Cypress|us|33.82|-118.04|49
Daly City|us|37.71|-122.46|107
Danville|us|37.82|-122.00|44
Davis|us|38.54|-121.74|68
Delano|us|35.77|-119.25|53
Diamond Bar|us|34.03|-117.81|57
Downey|us|33.94|-118.13|114
Dublin|us|37.70|-121.94|58
East Los Angeles|us|34.02|-118.17|126
El Cajon|us|32.79|-116.96|104
El Centro|us|32.79|-115.56|44
El Dorado Hills|us|38.69|-121.08|42
El Monte|us|34.07|-118.03|117
Elk Grove|us|38.41|-121.37|167
Encinitas|us|33.04|-117.29|63
Escondido|us|33.12|-117.09|151
Fairfield|us|38.25|-122.04|113
Florin|us|38.50|-121.41|48
Folsom|us|38.68|-121.18|76
Fontana|us|34.09|-117.44|207
Fountain Valley|us|33.71|-117.95|57
Fremont|us|37.55|-121.99|232
Fresno|us|36.75|-119.77|520
Fullerton|us|33.87|-117.93|141
Garden Grove|us|33.77|-117.94|175
Gardena|us|33.89|-118.31|60
Gilroy|us|37.01|-121.57|53
Glendale|us|34.14|-118.26|201
Glendora|us|34.14|-117.87|52
Hacienda Heights|us|33.99|-117.97|54
Hanford|us|36.33|-119.65|56
Hawthorne|us|33.92|-118.35|88
Hayward|us|37.67|-122.08|158
Hemet|us|33.75|-116.97|84
Hesperia|us|34.43|-117.30|93
Highland|us|34.13|-117.21|55
Huntington Beach|us|33.66|-118.00|202
Huntington Park|us|33.98|-118.23|59
Indio|us|33.72|-116.22|88
Inglewood|us|33.96|-118.35|112
Irvine|us|33.67|-117.82|257
La Habra|us|33.93|-117.95|62
La Mesa|us|32.77|-117.02|60
La Mirada|us|33.92|-118.01|50
La Puente|us|34.02|-117.95|41
La Quinta|us|33.66|-116.31|40
Laguna Niguel|us|33.52|-117.71|66
Lake Elsinore|us|33.67|-117.33|62
Lake Forest|us|33.65|-117.69|82
Lakewood|us|33.85|-118.13|82
Lancaster|us|34.70|-118.14|161
Lincoln|us|38.89|-121.29|46
Livermore|us|37.68|-121.77|88
Lodi|us|38.13|-121.27|65
Lompoc|us|34.64|-120.46|44
Long Beach|us|33.77|-118.19|474
Los Angeles|us|34.05|-118.24|3972
Lynwood|us|33.93|-118.21|72
Madera|us|36.96|-120.06|64
Manteca|us|37.80|-121.22|75
Menifee|us|33.73|-117.15|87
Merced|us|37.30|-120.48|82
Milpitas|us|37.43|-121.91|78
Mission Viejo|us|33.60|-117.67|97
Modesto|us|37.64|-121.00|211
Montebello|us|34.01|-118.11|64
Monterey Park|us|34.06|-118.12|61
Moreno Valley|us|33.94|-117.23|204
Morgan Hill|us|37.13|-121.65|43
Mountain View|us|37.39|-122.08|80
Murrieta|us|33.55|-117.21|110
Napa|us|38.30|-122.29|80
National City|us|32.68|-117.10|61
Newport Beach|us|33.62|-117.93|87
North Highlands|us|38.69|-121.37|43
Norwalk|us|33.90|-118.08|107
Novato|us|38.11|-122.57|56
Oakland|us|37.80|-122.27|419
Oceanside|us|33.20|-117.38|176
Ontario|us|34.06|-117.65|171
Orange|us|33.79|-117.85|141
Oxnard|us|34.20|-119.18|207
Palm Desert|us|33.72|-116.38|52
Palm Springs|us|33.83|-116.55|47
Palmdale|us|34.58|-118.12|158
Palo Alto|us|37.44|-122.14|67
Paramount|us|33.89|-118.16|55
Pasadena|us|34.15|-118.14|142
Perris|us|33.78|-117.23|75
Petaluma|us|38.23|-122.64|60
Pico Rivera|us|33.98|-118.10|64
Pittsburg|us|38.03|-121.88|69
Placentia|us|33.87|-117.87|52
Pleasanton|us|37.66|-121.87|80
Pomona|us|34.06|-117.75|153
Porterville|us|36.07|-119.02|56
Poway|us|32.96|-117.04|50
Rancho Cordova|us|38.59|-121.30|71
Rancho Cucamonga|us|34.11|-117.59|175
Rancho Palos Verdes|us|33.74|-118.39|43
Rancho Santa Margarita|us|33.64|-117.60|49
Redlands|us|34.06|-117.18|71
Redondo Beach|us|33.85|-118.39|68
Redwood City|us|37.49|-122.24|85
Rialto|us|34.11|-117.37|103
Richmond|us|37.94|-122.35|110
Riverside|us|33.95|-117.40|322
Rocklin|us|38.79|-121.24|61
Rohnert Park|us|38.34|-122.70|42
Rosemead|us|34.08|-118.07|55
Roseville|us|38.75|-121.29|130
Rowland Heights|us|33.98|-117.91|49
Sacramento|us|38.58|-121.49|491
Salinas|us|36.68|-121.66|157
San Bernardino|us|34.11|-117.29|216
San Bruno|us|37.63|-122.41|43
San Clemente|us|33.43|-117.61|66
San Diego|us|32.72|-117.16|1395
San Francisco|us|37.77|-122.42|865
San Gabriel|us|34.10|-118.11|40
San Jacinto|us|33.78|-116.96|47
San Jose|us|37.34|-121.89|1027
San Leandro|us|37.72|-122.16|91
San Luis Obispo|us|35.28|-120.66|47
San Marcos|us|33.14|-117.17|93
San Mateo|us|37.56|-122.33|104
San Rafael|us|37.97|-122.53|59
San Ramon|us|37.78|-121.98|76
Santa Ana|us|33.75|-117.87|335
Santa Barbara|us|34.42|-119.70|92
Santa Clara|us|37.35|-121.96|126
Santa Clarita|us|34.39|-118.54|182
Santa Cruz|us|36.97|-122.03|64
Santa Maria|us|34.95|-120.44|105
Santa Monica|us|34.02|-118.49|93
Santa Rosa|us|38.44|-122.71|175
Santee|us|32.84|-116.97|58
Simi Valley|us|34.27|-118.78|127
South Gate|us|33.95|-118.21|96
South San Francisco|us|37.65|-122.41|67
South Whittier|us|33.95|-118.04|57
Stockton|us|37.96|-121.29|306
Sunnyvale|us|37.37|-122.04|152
Temecula|us|33.49|-117.15|112
Thousand Oaks|us|34.17|-118.84|129
Torrance|us|33.84|-118.34|148
Tracy|us|37.74|-121.43|87
Tulare|us|36.21|-119.35|62
Turlock|us|37.49|-120.85|72
Tustin|us|33.75|-117.83|81
Union City|us|37.60|-122.02|74
Upland|us|34.10|-117.65|76
Vacaville|us|38.36|-121.99|97
Valencia|us|34.44|-118.61|148
Vallejo|us|38.10|-122.26|121
Ventura|us|34.28|-119.29|97
Victorville|us|34.54|-117.29|122
Visalia|us|36.33|-119.29|130
Vista|us|33.20|-117.24|101
Walnut Creek|us|37.91|-122.06|69
Watsonville|us|36.91|-121.76|54
West Covina|us|34.07|-117.94|108
West Sacramento|us|38.58|-121.53|53
Westminster|us|33.76|-118.01|92
Whittier|us|33.98|-118.03|87
Woodland|us|38.68|-121.77|59
Yorba Linda|us|33.89|-117.81|68
Yuba City|us|39.14|-121.62|67
Yucaipa|us|34.03|-117.04|53
Arvada|us|39.80|-105.09|115
Aurora|us|39.73|-104.83|359
Broomfield|us|39.92|-105.09|65
Castle Rock|us|39.37|-104.86|56
Centennial|us|39.58|-104.88|110
Colorado Springs|us|38.83|-104.82|457
Commerce City|us|39.81|-104.93|54
Denver|us|39.74|-104.98|683
Grand Junction|us|39.06|-108.55|60
Highlands Ranch|us|39.55|-104.97|97
Lakewood|us|39.70|-105.08|153
Littleton|us|39.61|-105.02|46
Parker|us|39.52|-104.76|50
Pueblo|us|38.25|-104.61|109
Thornton|us|39.87|-104.97|133
Westminster|us|39.84|-105.04|113
Albuquerque|us|35.08|-106.65|559
Farmington|us|36.73|-108.22|43
Las Cruces|us|32.31|-106.78|102
Rio Rancho|us|35.23|-106.66|88
Roswell|us|33.39|-104.52|49
Santa Fe|us|35.69|-105.94|84
South Valley|us|35.01|-106.68|41
Carson City|us|39.16|-119.77|55
Enterprise|us|36.03|-115.24|108
Henderson|us|36.04|-114.98|286
Las Vegas|us|36.17|-115.14|624
North Las Vegas|us|36.20|-115.12|235
Paradise|us|36.10|-115.15|223
Reno|us|39.53|-119.81|241
Sparks|us|39.53|-119.75|96
Spring Valley|us|36.11|-115.25|178
Sunrise Manor|us|36.21|-115.07|189
Amarillo|us|35.22|-101.83|199
El Paso|us|31.76|-106.49|681
Lubbock|us|33.58|-101.86|249
Midland|us|32.00|-102.08|133
Odessa|us|31.85|-102.37|119
San Angelo|us|31.46|-100.44|100
Saint George|us|37.10|-113.58|73
Alhambra|us|33.50|-112.13|128
Avondale|us|33.44|-112.35|81
Ahwatukee Foothills|us|33.34|-111.98|83
Redding|us|40.59|-122.39|92
Boulder|us|40.01|-105.27|107
Fort Collins|us|40.59|-105.08|161
Greeley|us|40.42|-104.71|101
Longmont|us|40.17|-105.10|92
Loveland|us|40.40|-105.07|75
Boise|us|43.61|-116.20|146
Caldwell|us|43.66|-116.69|52
Coeur d'Alene|us|47.68|-116.78|49
Idaho Falls|us|43.47|-112.03|59
Meridian|us|43.61|-116.39|91
Nampa|us|43.54|-116.56|90
Pocatello|us|42.87|-112.45|54
Twin Falls|us|42.56|-114.46|47
Billings|us|45.78|-108.50|110
Bozeman|us|45.68|-111.04|43
Great Falls|us|47.50|-111.30|60
Missoula|us|46.87|-113.99|71
Bismarck|us|46.81|-100.78|71
Minot|us|48.23|-101.30|49
Albany|us|44.64|-123.11|52
Aloha|us|45.49|-122.87|49
Beaverton|us|45.49|-122.80|97
Bend|us|44.06|-121.32|87
Corvallis|us|44.56|-123.26|56
Eugene|us|44.05|-123.09|163
Gresham|us|45.50|-122.43|111
Hillsboro|us|45.52|-122.99|102
Medford|us|42.33|-122.88|80
Portland|us|45.52|-122.68|632
Salem|us|44.94|-123.04|165
Springfield|us|44.05|-123.02|61
Tigard|us|45.43|-122.77|51
Rapid City|us|44.08|-103.23|74
Bountiful|us|40.89|-111.88|44
Draper|us|40.52|-111.86|47
Layton|us|41.06|-111.97|74
Lehi|us|40.39|-111.85|58
Logan|us|41.74|-111.83|50
Millcreek|us|40.69|-111.88|62
Murray|us|40.67|-111.89|49
Ogden|us|41.22|-111.97|85
Orem|us|40.30|-111.69|94
Provo|us|40.23|-111.66|115
Riverton|us|40.52|-111.94|42
Salt Lake City|us|40.76|-111.89|193
Sandy|us|40.59|-111.88|87
South Jordan|us|40.56|-111.93|67
Taylorsville|us|40.67|-111.94|61
West Jordan|us|40.61|-111.94|112
West Valley City|us|40.69|-112.00|136
Auburn|us|47.31|-122.23|77
Bellevue|us|47.61|-122.20|140
Bellingham|us|48.76|-122.49|85
Bothell|us|47.76|-122.21|43
Burien|us|47.47|-122.35|50
Edmonds|us|47.81|-122.38|41
Everett|us|47.98|-122.20|108
Federal Way|us|47.32|-122.31|95
Kennewick|us|46.21|-119.14|79
Kent|us|47.38|-122.23|127
Kirkland|us|47.68|-122.21|87
Lacey|us|47.03|-122.82|46
Lakewood|us|47.17|-122.52|60
Marysville|us|48.05|-122.18|67
Olympia|us|47.04|-122.90|50
Pasco|us|46.24|-119.10|69
Redmond|us|47.67|-122.12|61
Renton|us|47.48|-122.22|100
Richland|us|46.29|-119.28|54
Sammamish|us|47.64|-122.08|52
Seattle|us|47.61|-122.33|684
Shoreline|us|47.76|-122.34|55
South Hill|us|47.14|-122.27|52
Spokane|us|47.66|-117.43|213
Spokane Valley|us|47.67|-117.24|95
Tacoma|us|47.25|-122.44|208
Vancouver|us|45.64|-122.66|173
Yakima|us|46.60|-120.51|94
Casper|us|42.87|-106.31|60
Cheyenne|us|41.14|-104.82|63
Pearl City|us|21.40|-157.98|48
Hilo|us|19.73|-155.09|43
Honolulu|us|21.31|-157.86|372
Anchorage|us|61.22|-149.90|299
Johns Creek|us|34.03|-84.20|83
Cutler Bay|us|25.58|-80.34|45
East Harlem|us|40.79|-73.94|116
Alafaya|us|28.56|-81.21|78
Briarwood|us|40.71|-73.82|54
City of Milford (balance)|us|41.22|-73.06|51
City of Sammamish|us|47.60|-122.04|46
Bel Air South|us|39.51|-76.32|48
West Bloomfield Township|us|42.57|-83.38|65
University|us|28.07|-82.44|41
Arden-Arcade|us|38.60|-121.38|92
Florence-Graham|us|33.97|-118.24|63
San Tan Valley|us|33.19|-111.53|81
East Honolulu|us|21.29|-157.72|50
Enchanted Hills|us|35.34|-106.59|88
Eastvale|us|33.96|-117.56|59
Bridgewater|us|40.60|-74.65|44
Stonecrest|us|33.71|-84.13|50
Tacuaremb\xF3|uy|-31.72|-55.98|52
Salto|uy|-31.38|-57.97|100
Rivera|uy|-30.91|-55.55|65
Paysand\xFA|uy|-32.32|-58.08|73
Montevideo|uy|-34.90|-56.19|1271
Mercedes|uy|-33.25|-58.03|42
Melo|uy|-32.37|-54.17|51
Maldonado|uy|-34.90|-54.95|55
Las Piedras|uy|-34.73|-56.22|70
Artigas|uy|-30.40|-56.47|42
Nukus|uz|42.45|59.61|230
Xo\u2018jayli Shahri|uz|42.41|59.45|50
Oltinko\u2018l|uz|43.07|58.90|59
Urgut Shahri|uz|39.42|67.26|47
Tirmiz|uz|37.22|67.28|140
Shahrisabz|uz|39.06|66.83|57
Samarkand|uz|39.65|66.96|319
Qarshi|uz|38.86|65.79|223
Kitob|uz|39.12|66.89|42
Kattaqo\u2019rg\u2019on Shahri|uz|39.91|66.27|59
Koson|uz|39.04|65.58|60
Kogon Shahri|uz|39.73|64.55|63
Denov|uz|38.27|67.90|69
Bukhara|uz|39.77|64.43|248
Yangiy\u016Dl|uz|41.11|69.05|60
Urganch|uz|41.55|60.63|150
Tashkent|uz|41.26|69.22|1978
Qo\u2018qon|uz|40.53|70.94|187
Olmaliq|uz|40.84|69.60|121
Novyy Turtkul\u2019|uz|41.55|61.02|49
Navoiy|uz|40.08|65.38|130
Namangan|uz|41.00|71.67|432
Marg\u2018ilon|uz|40.47|71.72|133
Asaka|uz|40.64|72.24|57
Khiwa|uz|41.38|60.36|56
Kosonsoy|uz|41.25|71.55|44
Jizzax|uz|40.12|67.83|153
Guliston|uz|40.49|68.78|53
G\u2019ijduvon Shahri|uz|40.10|64.68|41
Fergana|uz|40.38|71.78|164
Chust|uz|41.00|71.24|65
Chirchiq|uz|41.47|69.58|168
Chortoq|uz|41.07|71.82|50
Beruniy|uz|41.69|60.75|51
Bekobod|uz|40.22|69.27|86
Angren|uz|41.02|70.14|127
Andijon|uz|40.78|72.34|318
Anaco|ve|9.43|-64.46|118
Alto Barinas|ve|8.59|-70.23|284
Zaraza|ve|9.35|-65.32|41
Yaritagua|ve|10.08|-69.12|90
Villa de Cura|ve|10.04|-67.49|77
Valle de La Pascua|ve|9.22|-66.01|89
Valera|ve|9.32|-70.60|94
Valencia|ve|10.16|-68.01|1385
Upata|ve|8.02|-62.41|54
Turmero|ve|10.23|-67.47|345
Tucupita|ve|9.06|-62.05|52
Tinaquillo|ve|9.92|-68.30|82
Santa Teresa del Tuy|ve|10.23|-66.66|279
San Mateo|ve|10.21|-67.42|50
San Juan de los Morros|ve|9.91|-67.35|88
San Jos\xE9 de Guanipa|ve|8.89|-64.17|62
San Joaqu\xEDn|ve|10.26|-67.79|42
San Felipe|ve|10.34|-68.74|77
San Crist\xF3bal|ve|7.77|-72.22|247
San Carlos del Zulia|ve|9.00|-71.93|57
San Carlos|ve|9.66|-68.58|77
San Antonio de Los Altos|ve|10.39|-66.95|64
Rubio|ve|7.70|-72.36|52
La Villa del Rosario|ve|10.33|-72.31|65
Qu\xEDbor|ve|9.93|-69.62|42
Punto Fijo|ve|11.69|-70.20|132
Punta Card\xF3n|ve|11.66|-70.22|59
Puerto La Cruz|ve|10.21|-64.63|370
Puerto Cabello|ve|10.47|-68.01|174
Puerto Ayacucho|ve|5.66|-67.58|53
Porlamar|ve|10.96|-63.87|87
Petare|ve|10.48|-66.81|365
Palo Negro|ve|10.17|-67.54|129
Ocumare del Tuy|ve|10.12|-66.78|166
Mucumpiz|ve|8.42|-71.13|215
Mor\xF3n|ve|10.49|-68.20|44
M\xE9rida|ve|8.59|-71.16|300
Mariara|ve|10.30|-67.72|105
Maracay|ve|10.24|-67.59|1754
Maracaibo|ve|10.67|-71.61|2225
Maiquet\xEDa|ve|10.59|-66.96|53
Machiques|ve|10.06|-72.55|63
Los Teques|ve|10.34|-67.04|141
Los Dos Caminos|ve|10.49|-66.83|58
La Victoria|ve|10.23|-67.33|87
Lagunillas|ve|10.13|-71.26|44
G\xFCiria|ve|10.58|-62.30|40
G\xFCig\xFCe|ve|10.08|-67.78|72
Guatire|ve|10.47|-66.54|192
Guarenas|ve|10.47|-66.62|182
Guanare|ve|9.04|-69.74|112
Guacara|ve|10.23|-67.88|152
El Vig\xEDa|ve|8.61|-71.66|59
El Tocuyo|ve|9.79|-69.79|53
El Tigre|ve|8.89|-64.25|151
El Lim\xF3n|ve|10.31|-67.63|148
El Hatillo|ve|10.42|-66.83|58
Ejido|ve|8.55|-71.24|107
Cuman\xE1|ve|10.45|-64.18|258
C\xFAa|ve|10.16|-66.88|183
Coro|ve|11.40|-69.67|195
Ciudad Guayana|ve|8.35|-62.64|747
Ciudad Bol\xEDvar|ve|8.13|-63.54|338
Chivacoa|ve|10.16|-68.89|46
Charallave|ve|10.24|-66.86|129
Chacao|ve|10.50|-66.85|65
Caucag\xFCito|ve|10.49|-66.74|53
Catia La Mar|ve|10.61|-67.03|107
Car\xFApano|ve|10.67|-63.25|112
Carrizal|ve|10.35|-66.99|41
Carora|ve|10.17|-70.08|94
Caracas|ve|10.49|-66.88|3000
Calabozo|ve|8.92|-67.43|117
Cagua|ve|10.19|-67.46|119
Cabimas|ve|10.40|-71.45|201
Baruta|ve|10.43|-66.88|244
Barquisimeto|ve|10.06|-69.36|809
Barinas|ve|8.62|-70.21|353
Barcelona|ve|10.14|-64.69|425
Araure|ve|9.58|-69.24|73
Altagracia de Orituco|ve|9.86|-66.38|40
Acarigua|ve|9.55|-69.20|144
Matur\xEDn|ve|9.75|-63.18|411
Caucaguita|ve|10.36|-66.80|59
San Fernando de Apure|ve|7.89|-67.47|79
Saint Croix|vi|17.73|-64.75|51
Y\xEAn Vinh|vn|18.67|105.67|107
Y\xEAn B\xE1i|vn|21.72|104.91|97
V\u0169ng T\xE0u|vn|10.35|107.08|210
V\u0129nh Long|vn|10.25|105.97|103
Vinh|vn|18.67|105.69|164
Vi\u1EC7t Tr\xEC|vn|21.32|105.40|93
Th\xE0nh Ph\u1ED1 U\xF4ng B\xED|vn|21.03|106.77|64
Tuy H\xF2a|vn|13.10|109.32|70
Tr\xE0 Vinh|vn|9.95|106.34|57
Th\u1EE7 D\u1EA7u M\u1ED9t|vn|10.98|106.65|91
Ho Chi Minh City|vn|10.82|106.63|3467
Thanh H\xF3a|vn|19.80|105.77|112
Th\xE1i Nguy\xEAn|vn|21.59|105.85|134
Th\xE1i B\xECnh|vn|20.45|106.34|53
T\xE2n An|vn|10.54|106.41|65
Tam K\u1EF3|vn|15.57|108.47|59
S\u01A1n T\xE2y|vn|21.14|105.51|41
S\xF4ng C\u1EA7u|vn|13.46|109.22|94
S\xF3c Tr\u0103ng|vn|9.60|105.97|114
Sa Dec|vn|10.29|105.76|204
R\u1EA1ch Gi\xE1|vn|10.01|105.08|228
Qui Nhon|vn|13.78|109.22|210
Pleiku|vn|13.98|108.00|114
Ph\xFA Kh\u01B0\u01A1ng|vn|11.28|106.13|48
Phan Thi\u1EBFt|vn|10.93|108.10|161
Phan Rang-Th\xE1p Ch\xE0m|vn|11.56|108.99|92
Nha Trang|vn|12.25|109.19|283
Nam \u0110\u1ECBnh|vn|20.43|106.18|193
M\u1EF9 Tho|vn|10.36|106.36|122
M\xF3ng C\xE1i|vn|21.52|107.97|73
Long Xuy\xEAn|vn|10.39|105.44|158
L\u1EA1ng S\u01A1n|vn|21.85|106.76|56
La Gi|vn|10.66|107.77|161
Kon Tum|vn|14.35|108.01|47
H\u01B0ng Y\xEAn|vn|20.65|106.05|40
Hu\u1EBF|vn|16.46|107.60|287
H\u1EA1 Long|vn|20.95|107.07|148
H\xF2a B\xECnh|vn|20.82|105.34|105
H\xE0 Ti\xEAn|vn|10.38|104.49|40
Hanoi|vn|21.02|105.84|1431
Haiphong|vn|20.86|106.68|603
H\u1EA3i D\u01B0\u01A1ng|vn|20.94|106.33|58
H\xE0 \u0110\xF4ng|vn|20.97|105.78|51
\u0110\u01B0c Tr\u1ECDng|vn|11.74|108.37|161
Dien Bien Phu|vn|21.39|103.02|40
Da Nang|vn|16.07|108.22|752
\xD0\xE0 L\u1EA1t|vn|11.95|108.44|197
C\u1EE7 Chi|vn|10.97|106.49|75
Cho Dok|vn|10.70|105.12|70
Cao L\xE3nh|vn|10.46|105.63|64
Cao B\u1EB1ng|vn|22.67|106.26|41
C\u1EA7n Th\u01A1|vn|10.04|105.79|260
C\u1EA7n Gi\u1EDD|vn|10.41|106.95|55
C\u1EA7n Giu\u1ED9c|vn|10.61|106.67|152
Cam Ranh|vn|11.92|109.16|147
C\u1EA9m Ph\u1EA3 Mines|vn|21.02|107.30|135
C\xE0 Mau|vn|9.18|105.15|112
Bu\xF4n Ma Thu\u1ED9t|vn|12.67|108.04|147
B\u1EC9m S\u01A1n|vn|20.08|105.86|54
Bi\xEAn H\xF2a|vn|10.94|106.82|407
B\u1EBFn Tre|vn|10.24|106.38|59
B\u1EA3o L\u1ED9c|vn|11.55|107.81|152
B\u1EAFc Ninh|vn|21.19|106.08|44
B\u1EA1c Li\xEAu|vn|9.29|105.73|108
B\u1EAFc Giang|vn|21.27|106.19|54
Cung Ki\u1EC7m|vn|21.19|106.16|80
Apia|ws|-13.83|-171.77|40
Vitina|xk|42.32|21.36|47
Ferizaj|xk|42.37|21.16|60
Suva Reka|xk|42.36|20.82|72
Prizren|xk|42.21|20.74|171
Pristina|xk|42.67|21.17|550
Pe\u0107|xk|42.66|20.29|49
Mitrovic\xEB|xk|42.88|20.87|107
Istok|xk|42.78|20.49|40
Gjilan|xk|42.46|21.47|52
Glogovac|xk|42.63|20.89|59
De\xE7an|xk|42.54|20.29|51
Gjakov\xEB|xk|42.38|20.43|94
Zab\u012Bd|ye|14.20|43.32|53
Ta\u2018izz|ye|13.58|44.02|615
Sayy\u0101n|ye|15.17|44.32|69
Sanaa|ye|15.35|44.21|1937
Sa'dah|ye|16.94|43.76|52
Ibb|ye|13.97|44.18|235
\u1E28ajjah|ye|15.69|43.61|44
Dham\u0101r|ye|14.54|44.41|160
B\u0101jil|ye|15.06|43.29|48
\u2018Amr\u0101n|ye|15.66|43.94|91
Mukalla|ye|14.54|49.12|258
Al \u1E28udaydah|ye|14.80|42.95|618
Aden|ye|12.78|45.04|551
Mamoudzou|yt|-12.78|45.23|55
Roodepoort|za|-26.16|27.87|225
Wolmaransstad|za|-27.20|25.98|49
Witbank|za|-25.87|29.23|262
Westonaria|za|-26.32|27.65|157
Wesselsbron|za|-27.85|26.37|43
Welkom|za|-27.98|26.74|432
Warmbaths|za|-24.88|28.28|90
Vryheid|za|-27.77|30.79|150
Vryburg|za|-26.96|24.73|50
Volksrust|za|-27.37|29.88|43
Virginia|za|-28.10|26.87|123
Viljoenskroon|za|-27.21|26.95|55
Vereeniging|za|-26.67|27.93|475
Vanderbijlpark|za|-26.71|27.84|247
Upington|za|-28.45|21.26|71
Mthatha|za|-31.59|28.78|79
Uitenhage|za|-33.76|25.40|229
Thohoyandou|za|-22.95|30.48|44
Tembisa|za|-26.00|28.23|512
Stilfontein|za|-26.84|26.77|93
KwaDukuza|za|-29.33|31.29|60
Standerton|za|-26.93|29.24|74
Soweto|za|-26.27|27.86|1695
Schweizer-Reneke|za|-27.19|25.33|70
Sasolburg|za|-26.81|27.82|77
Rustenburg|za|-25.67|27.24|124
Richards Bay|za|-28.78|32.04|253
Randfontein|za|-26.18|27.70|134
Randburg|za|-26.09|28.00|337
Queenstown|za|-31.90|26.88|105
Pretoria|za|-25.74|28.19|1619
Mokopane|za|-24.19|29.01|101
Potchefstroom|za|-26.72|27.10|124
Port Shepstone|za|-30.74|30.45|53
Port Elizabeth|za|-33.96|25.61|968
Piet Retief|za|-27.01|30.81|84
Polokwane|za|-23.90|29.47|124
Pietermaritzburg|za|-29.62|30.39|751
Phuthaditjhaba|za|-28.52|28.82|84
Phalaborwa|za|-23.94|31.14|109
Parys|za|-26.90|27.46|71
Oudtshoorn|za|-33.60|22.20|62
Orkney|za|-26.98|26.67|146
Nigel|za|-26.43|28.48|141
Newcastle|za|-27.76|29.93|405
Nelspruit|za|-25.47|30.97|110
Mpumalanga|za|-29.81|30.64|140
Mossel Bay|za|-34.18|22.15|59
Mondlo|za|-27.98|30.72|45
Middelburg|za|-25.78|29.46|155
Mabopane|za|-25.50|28.10|97
Louis Trichardt|za|-23.04|29.90|87
Lichtenburg|za|-26.15|26.16|66
Kutloanong|za|-27.83|26.75|95
Krugersdorp|za|-26.09|27.78|379
Kroonstad|za|-27.65|27.23|104
Knysna|za|-34.04|23.05|69
Klerksdorp|za|-26.85|26.67|179
Kimberley|za|-28.73|24.76|142
Johannesburg|za|-26.20|28.04|2026
Heilbron|za|-27.28|27.97|55
Heidelberg|za|-26.50|28.36|64
Grahamstown|za|-33.30|26.53|92
Graaff-Reinet|za|-32.25|24.53|63
Ga-Rankuwa|za|-25.62|27.99|69
Fort Beaufort|za|-32.77|26.63|58
Fochville|za|-26.49|27.49|62
eSikhaleni|za|-28.87|31.90|49
Ermelo|za|-26.53|29.98|41
eMbalenhle|za|-26.53|29.07|142
Edenvale|za|-26.14|28.15|49
East London|za|-33.02|27.91|479
Durban|za|-29.86|31.03|3120
Dundee|za|-28.17|30.23|84
Delmas|za|-26.15|28.68|92
Carletonville|za|-26.36|27.40|182
Brits|za|-25.63|27.78|122
Brakpan|za|-26.24|28.37|306
Botshabelo|za|-29.27|26.73|310
Bothaville|za|-27.39|26.62|72
Boksburg|za|-26.21|28.26|445
Bloemfontein|za|-29.12|26.21|463
Bhisho|za|-32.85|27.44|137
Bethlehem|za|-28.23|28.31|84
Bethal|za|-26.46|29.47|102
Benoni|za|-26.19|28.32|605
Beaufort West|za|-32.36|22.58|45
Barberton|za|-25.79|31.05|68
Balfour|za|-26.66|28.59|46
Aliwal North|za|-30.69|26.71|44
Alberton|za|-26.27|28.12|122
Midrand|za|-25.99|28.13|173
Centurion|za|-25.86|28.19|233
Worcester|za|-33.65|19.45|128
Wellington|za|-33.64|19.01|56
Stellenbosch|za|-33.93|18.87|94
Saldanha|za|-33.01|17.94|68
Paarl|za|-33.73|18.98|190
Kraaifontein|za|-33.85|18.72|58
Ceres|za|-33.37|19.31|42
Cape Town|za|-33.93|18.42|3433
Atlantis|za|-33.57|18.48|60
Ndola|zm|-12.96|28.64|395
Mufulira|zm|-12.55|28.24|121
Mongu|zm|-15.25|23.13|53
Mazabuka|zm|-15.86|27.75|64
Mansa|zm|-11.20|28.89|42
Lusaka|zm|-15.41|28.29|1267
Luanshya|zm|-13.14|28.42|113
Livingstone|zm|-17.84|25.85|109
Kitwe|zm|-12.80|28.21|401
Kasama|zm|-10.21|31.18|91
Kansanshi|zm|-12.10|26.43|41
Kalulushi|zm|-12.84|28.09|67
Kafue|zm|-15.77|28.18|48
Kabwe|zm|-14.45|28.45|189
Choma|zm|-16.81|26.99|47
Chipata|zm|-13.63|32.65|86
Chingola|zm|-12.53|27.88|149
Chililabombwe|zm|-12.36|27.82|57
Norton|zw|-17.88|30.70|52
Mutare|zw|-18.97|32.67|184
Masvingo|zw|-20.06|30.83|76
Marondera|zw|-18.19|31.55|57
Kwekwe|zw|-18.93|29.81|99
Kadoma|zw|-18.33|29.92|79
Harare|zw|-17.83|31.05|1543
Gweru|zw|-19.45|29.82|146
Chinhoyi|zw|-17.37|30.20|62
Chegutu|zw|-18.13|30.14|47
Bulawayo|zw|-20.15|28.58|699
Chitungwiza|zw|-18.01|31.08|340`;{let r="In the UK for example The Guardian, The Times, The Standard, Time Out and Topjaw. In Denmark S\xF8ren Frank in Berlingske, Politiken, Jyllands-Posten, local papers and To Sultne Piger. The Jungle List for Copenhagen. In France Le Monde, Le Figaro and Le Fooding. In the US The New York Times, Eater and The Infatuation. Elsewhere the leading national and local papers.",e="Reply with JSON only.";globalThis.PROMPTS={critics:l(t=>`Search the web for what critics have said about the restaurant or bar "${t.name}"${t.address||t.city?", "+(t.address||t.city):""}. Look for national papers, local papers, guides, YouTubers, influencers and well known people who have publicly reviewed or recommended it. ${r} Also search in the local language. Use only what a source shows. Never guess a score. If you find nothing, return an empty list. ${e} {"c":[{"who":"name of the critic or creator, or null","outlet":"paper, guide or channel","kind":"paper, local, guide, creator or celebrity","score":"exactly as given, e.g. 5 of 6 stars, or null","good":true if clearly positive, false if clearly negative, null if mixed,"say":"the verdict in your own words, at most 22 words, in English","date":"YYYY or YYYY-MM or null","src":"https link to the review or video"}]} At most 8.`,"critics"),team:l(t=>`Search the web for who runs the kitchen and the room at "${t.name}"${t.address||t.city?", "+(t.address||t.city):""}. Use the restaurant's own site, guides and press. Only name people that the restaurant itself or the press publicly presents in that job. Nothing about their private life, and no names taken from guest reviews or private profiles. Never guess, use null. ${e} {"chef":{"name":str,"role":"e.g. Head chef","since":"YYYY or null","src":"https link"},"cv":[{"place":str,"city":str,"role":str,"years":"e.g. 2015 to 2019, or null","src":"https link"}],"team":[{"name":str,"role":"e.g. Sommelier, Restaurant manager, Pastry chef, Owner","src":"https link"}]} cv is where the head chef worked before, newest first, at most 8. team at most 10.`,"team"),look:l(t=>`Search the web for the restaurant or bar "${t.name}"${t.address||t.city?", "+(t.address||t.city):""}. Use only facts found in sources. Never guess, use null when something is missing. If the name is ambiguous without a city, set found to false. Reply with JSON only:
{"found":bool,"address":str,"city":str,"lat":num,"lon":num,"tz":"IANA time zone","cuisine":"short, in English","price":str,"phone":str,"booking":"https link to the venue\u2019s own booking page","platform":"fx DinnerBooking, TheFork, OpenTable","hours":{"mon":[["17:00","23:00"]],"tue":[],"wed":[],"thu":[],"fri":[],"sat":[],"sun":[]},"outdoor":bool,"outdoorNote":"short, in English, about outdoor seating","face":"compass bearing in degrees the terrace faces, only if a source says so","privateRoom":{"has":"yes, no or unknown","why":"seats and terms, short, in English","src":"https link"},"dishes":[{"name":str,"why":"under 12 words in your own words on why the dish is popular"}],"sources":["https links"]}
At most 5 dishes, the ones guests and critics mention most.`,"look")}}var Pa=/(^|\.)(formitable|thefork|lafourchette|eltenedor|opentable|covermanager|easytable|easytablebooking|dinnerbooking|superbexperience|dinesuperb|resy|exploretock|elyrasystems|facebook|instagram|tripadvisor|google|whatsapp|wa)\.[a-z.]{2,8}$/i,Do=/(^|\.)(easytable|easytablebooking|dinnerbooking|superbexperience|dinesuperb)\.[a-z.]{2,8}$/i,Ro=/verify (that )?you are (a )?human|are you a robot|i'?m not a robot|checking your browser|unusual traffic|access denied|attention required|just a moment|enable javascript and cookies|complete the security check/i,wi=/\b(confirm|complete|submit|finish|pay|payment|checkout|log ?in|sign ?(in|up)|create account|bekr[æa]ft|gennemf[øo]r|betal|bekräfta|slutför|bekreft|fullf[øo]r|confirmer|valider|payer|conferma|paga|confirmar|pagar|bestätigen|absenden|bezahlen|vahvista|maksa)\b/i,ch=/^\W*(je )?(r[ée]serve[rz]?|r[ée]servations?|booke?|booking|bestil|boka|bestill|prenota|reserva|reservar|reservieren|tisch reservieren|varaa)( (en ligne|online|now|ici|here|une table|a table|your table|votre table|ma table|bord|et bord|un tavolo|mesa|una mesa|pöytä))*\W*$/i,uh=/^(reject( all)?|decline( all)?|refuse( all)?|only necessary|necessary only|continue without.*|afvis( alle)?|kun nødvendige|avvisa( alla)?|endast nödvändiga|avslå( alle)?|kun nødvendige|tout refuser|refuser( tout)?|rifiuta( tutt[oi])?|rechazar( todo| todas)?|rebutjar.*|alle ablehnen|ablehnen|nur notwendige|hylkää( kaikki)?)$/i,qa=l(r=>{let e=l(c=>(c.innerText||c.value||c.getAttribute("aria-label")||c.title||c.placeholder||"").replace(/\s+/g," ").trim(),"T"),t=l(c=>{let h=c.getBoundingClientRect(),d=getComputedStyle(c);return h.width>3&&h.height>3&&d.visibility!=="hidden"&&d.display!=="none"&&+d.opacity>.05},"seen"),a=l(c=>{let h=getComputedStyle(c);return h.cursor==="not-allowed"||h.pointerEvents==="none"||+h.opacity<.5||/line-through/.test(h.textDecorationLine||"")},"dim"),i=[],n=0,o="a[href],button,select,input,textarea,[role=button],[role=option],[role=gridcell],[role=tab],[role=radio],[role=combobox],[onclick],[ng-click],[data-date],[data-time],td,li";for(let c of document.querySelectorAll(o)){if(n>=140||!t(c)||n>70&&/^\s*\d{1,2}\s*$/.test(c.textContent))continue;let h=c.tagName.toLowerCase();if(/^(td|li)$/.test(h)&&!(c.onclick||c.hasAttribute("ng-click")||c.dataset.date||c.dataset.time||getComputedStyle(c).cursor==="pointer")||h!=="select"&&h!=="input"&&c.querySelector("a[href],button,[role=button],select,input"))continue;let d=e(c).slice(0,60),p=h==="input"?c.type||"text":h;if(p==="hidden"||!d&&!/select|input|date|number|text/.test(p))continue;let f=r+"_"+n++;c.setAttribute("data-cz",f),i.push({id:f,k:h==="input"?"input "+p:h==="select"?"select":"",t:d,off:!!(c.disabled||a(c)||c.getAttribute("aria-disabled")==="true"||/\b(disabled|unavailable|not-available|is-disabled|sold-?out|fully-?booked)\b/i.test(c.className?.baseVal??c.className??"")),on:!!(c.getAttribute("aria-selected")==="true"||c.getAttribute("aria-pressed")==="true"||c.checked||/\b(selected|active|is-selected)\b/i.test(c.className?.baseVal??c.className??"")),...c.dataset.date?{d:c.dataset.date.slice(0,20)}:{},...h==="select"?{o:[...c.options].slice(0,40).map(u=>u.text.trim().slice(0,24)),v:c.selectedOptions[0]?.text.trim().slice(0,24)}:{},...c.name||c.id?{n:(c.name||c.id).slice(0,24)}:{}})}let s=0;for(let c of document.querySelectorAll("button,a,li,td,div,span,label,p,option")){if(s>=90)break;if(c.children.length>3||(c.getAttribute("data-cz")||"").startsWith(r+"_"))continue;let h=e(c);if(h.length>13||!/^\D{0,3}([01]?\d|2[0-3])[:.][0-5]\d(\s*(am|pm|h|uhr))?\D{0,4}$/i.test(h)||!t(c)||c.parentElement?.closest('[data-cz^="'+r+'_t"]'))continue;let d=!1;for(let f=c,u=0;f&&u<3;f=f.parentElement,u++)(f.disabled||a(f)||/\b(disabled|unavailable|inactive|sold-?out|fully-?booked)\b/i.test(f.className?.baseVal??f.className??""))&&(d=!0);let p=r+"_t"+s++;c.setAttribute("data-cz",p),i.push({id:p,k:"",t:h,off:d,on:!1})}for(let c of document.querySelectorAll("div,span,article,label,p,h2,h3,h4")){if(n>=140)break;if(n>70&&/^\s*\d{1,2}\s*$/.test(c.textContent)||c.hasAttribute("data-cz")&&c.getAttribute("data-cz").startsWith(r+"_")||!t(c)||getComputedStyle(c).cursor!=="pointer"||getComputedStyle(c.parentElement||c).cursor==="pointer"||c.closest("a,button")||c.querySelector("a[href],button,select,input"))continue;let h=e(c).slice(0,80);if(!h)continue;let d=r+"_"+n++;c.setAttribute("data-cz",d),i.push({id:d,k:"",t:h,off:a(c)||/\b(disabled|unavailable|inactive)\b/i.test(String(c.className)),on:/\b(selected|active)\b/i.test(String(c.className))})}return{t:(document.body?.innerText||"").replace(/[ \t]+/g," ").replace(/\n\s*\n+/g,`
`).slice(0,2600),out:i,box:!!document.querySelector('iframe[src*="challenges.cloudflare"],iframe[src*="hcaptcha.com/captcha"],iframe[src*="recaptcha/api2/bframe"]')?.getBoundingClientRect().height}},"SCAN"),Wt=l(([r,e,t])=>{let a=document.querySelector('[data-cz="'+r+'"]');if(!a)return!1;if(a.scrollIntoView({block:"center"}),a.closest("a")?.removeAttribute("target"),e==="select"){let i=String(t).toLowerCase().trim(),n=[...a.options],o=n.find(s=>s.text.trim().toLowerCase()===i||s.value.toLowerCase()===i)||n.find(s=>new RegExp("(^|\\D)"+i.replace(/\D/g,"")+"(\\D|$)").test(s.text)&&/\d/.test(i));return o?(a.value=o.value,a.dispatchEvent(new Event("input",{bubbles:!0})),a.dispatchEvent(new Event("change",{bubbles:!0})),!0):!1}if(e==="type"){let i=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set;return a.focus(),i?i.call(a,t):a.value=t,a.dispatchEvent(new Event("input",{bubbles:!0})),a.dispatchEvent(new Event("change",{bubbles:!0})),a.blur(),!0}for(let i of["pointerdown","mousedown","pointerup","mouseup"])a.dispatchEvent(new(i.startsWith("p")?PointerEvent:MouseEvent)(i,{bubbles:!0,cancelable:!0,view:window}));return a.click(),!0},"DO"),De=l((r,e,...t)=>{try{return Promise.resolve(r.evaluate(e,...t))}catch(a){return Promise.reject(a)}},"ev"),F1=["en","da","sv","nb","fr","es","it","de","nl","pt","fi","ca"],hh=l(r=>{let e=r.toLowerCase(),t=new Set;for(let a of F1)for(let i=0;i<12;i++)new RegExp("(^|[^\\p{L}])"+new Date(Date.UTC(2027,i,9)).toLocaleDateString(a,{month:"long",timeZone:"UTC"}).toLowerCase()+"([^\\p{L}]|$)","u").test(e)&&t.add(i);return t},"monthsIn"),dh=(()=>{let r={};for(let e of F1)for(let t=0;t<12;t++)r[new Date(Date.UTC(2027,t,9)).toLocaleDateString(e,{month:"long",timeZone:"UTC"}).toLowerCase()]=t;return r})(),ph=l(([r,e,t,a])=>{let i=l(c=>{let h=c.getBoundingClientRect();return h.width>3&&h.height>3},"seen"),n=[],o=null,s=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let c;c=s.nextNode();){let h=c.nodeValue.trim().toLowerCase(),d=c.parentElement;if(!h||h.length>30||!d||/^(script|style|option)$/i.test(d.tagName)||!i(d))continue;let p=h.match(/\p{L}+/gu)||[],f=p.find(u=>u in r);if(f!==void 0&&p.length<4&&!/\d:\d/.test(h)&&!/^\d{1,2}\D/.test(h)){let u=h.match(/20\d\d/);o={m:r[f],y:u?+u[0]:null,c:[]},n.push(o);continue}o&&/^0?\d{1,2}$/.test(h)&&+h>0&&+h<32&&o.c.push([+h,d])}for(let c of n){if(c.m!==t||c.y&&c.y!==e||c.c.length<26)continue;let h=c.c.findIndex(p=>p[0]===1);if(h<0)continue;let d=h;for(;d<c.c.length&&c.c[d][0]===d-h+1;){if(c.c[d][0]===a){let p=c.c[d][1];for(let u=p,m=0;u&&m<4;u=u.parentElement,m++)if(u.disabled||u.getAttribute("aria-disabled")==="true"||/\b(disabled|unavailable|inactive|sold-?out|fully-?booked)\b/i.test(u.className?.baseVal??u.className??""))return"off";let f=p.closest("button,a,td,li,[role=button],[role=gridcell]");f&&f.textContent.trim().length<6&&(p=f),p.scrollIntoView({block:"center"});for(let u of["pointerdown","mousedown","pointerup","mouseup"])p.dispatchEvent(new(u.startsWith("p")?PointerEvent:MouseEvent)(u,{bubbles:!0,cancelable:!0,view:window}));return p.click(),"ok"}d++}}return""},"PICK"),H1=l(r=>new RegExp("(^|\\D)"+r+"\\s*(guests?|people|persons?|pers\\b|personer|personnes|personas|persone|personen|pessoas|g\xE6ster|g\xE4ster|gjester|couverts|coperti|henkil\xF6|comensals|pax|p\\b)","i"),"PAXW"),Ca=l(r=>{try{return new URL(r).hostname}catch{return""}},"host"),st=l(r=>new Promise(e=>setTimeout(e,r)),"wait"),Pt=l(r=>{let e=String(r).match(/\b([01]?\d|2[0-3])[:.h]([0-5]\d)\s*(am|pm)?/i)||String(r).match(/\b(1[0-2]|[1-9])()\s*(am|pm)\b/i);if(!e)return"";let t=+e[1];return/pm/i.test(e[3]||"")&&t<12&&(t+=12),/am/i.test(e[3]||"")&&t===12&&(t=0),String(t).padStart(2,"0")+":"+(e[2]||"00")},"clock"),Ko=`You operate a restaurant booking page to find out which times are free. You never book.
ID is the code at the start of a line under THINGS YOU CAN USE, copied exactly. Answer with ONE JSON object and nothing else:
{"do":"click","id":"ID"} press something: a "book a table" button, the number of guests, the month arrow, the day, "search" or "next"
{"do":"select","id":"ID","value":"2"} choose in a dropdown (select)
{"do":"type","id":"ID","value":"2027-01-08"} only for date fields or number of guests
{"do":"done","date":"the date as the page writes it","times":["18:30","19:00"]} when the page shows the free times for the right date and guests
{"do":"done","date":"the date as the page writes it","times":[]} when the page says that day is full or closed
{"do":"stop"} only when there is no way to book a table online on this page
If you must first choose a room, a menu or an experience, take the ordinary one, like dinner a la carte in the evening or lunch in the daytime. Rules: first make sure guests and date are right, then read the times. Do not press a time. Things marked OFF cannot be chosen. If the right day is OFF, the day is full: answer done with no times. Never press confirm, pay or log in. Do not repeat a step that changed nothing.`,fh=[["book a table","r\xE9server une table|r\xE9servation de table|find et bord|bestil bord|book et bord|boka bord|bestill bord|reservar (una )?mesa|reserva (tu|una) mesa|prenota (un )?tavolo|tisch reservieren|tafel reserveren|varaa p\xF6yt\xE4|reservar taula|r\xE9server|je r\xE9serve|r\xE9servations?|reservar|reservas?|reserva|prenota(re|zioni|zione)?|reservieren|reservierung(en)?|reserveren|bestil|bordbestilling|bordsbokning|bordbestilling|boka|varaa"],["number of guests","nombre de (personnes|convives|couverts)|antal (personer|g\xE6ster|g\xE4ster)|n\xFAmero de (personas|comensales)|numero di persone|anzahl (der )?personen|aantal personen"],["guests","personnes?|convives?|couverts?|personer|g\xE6ster|g\xE4ster|gjester|personas?|comensales|persone|coperti|personen|g\xE4ste|pessoas"],["choose a date","choisi(r|ssez) (une|la|votre) date|v\xE6lg (en )?dato|v\xE4lj datum|velg dato|elige (la|una) fecha|selecciona (la|una) fecha|scegli (la|una) data|datum w\xE4hlen"],["date","dato|datum|fecha|data"],["time","heure|horaire|tidspunkt|klokkesl\xE6t|hora|orario|uhrzeit"],["see free times","voir les (disponibilit\xE9s|cr\xE9neaux)|disponibilit\xE9s|se (ledige )?tider|ver disponibilidad|disponibilidad|verf\xFCgbarkeit|disponibilit\xE0"],["next","suivant|continuer|n\xE6ste|forts\xE6t|videre|n\xE4sta|forts\xE4tt|neste|siguiente|continuar|avanti|continua|weiter|volgende|seuraava"],["search","rechercher|s\xF8g|s\xF6k|s\xF8k|buscar|cerca|suchen"],["dinner","d\xEEner|diner|soir(\xE9e)?|middag|aften|kv\xE4ll|kveld|cena|noche|sera|abendessen|abend"],["lunch","d\xE9jeuner|midi|frokost|almuerzo|comida|pranzo|mittagessen|mittag"],["full","complet|fuldt (optaget|booket)|optaget|udsolgt|fullbokat|fullbooket|completo|al completo|ausgebucht|t\xE4ynn\xE4"],["closed","ferm\xE9e?|lukket|st\xE4ngt|stengt|cerrado|chiuso|geschlossen|gesloten|suljettu"],["menu","carte|spisekort|menukort|meny|carta|speisekarte|la carte|nos menus"],["gift card","bons? cadeaux?|carte cadeau|gavekort|presentkort|tarjeta regalo|buono regalo|gutscheine?"],["contact","nous contacter|kontakt|contacto|contatti"],["about us","\xE0 propos|notre histoire|om os|om oss|nuestra historia|sobre nosotros|chi siamo|\xFCber uns"],["jobs","recrutement|nous rejoindre|karriere|trabaja con nosotros|lavora con noi|stellenangebote"],["private events","privatisation|privatiser|groupes|selskaber|eventos|eventi|veranstaltungen"],["take away","\xE0 emporter|click ?& ?collect|para llevar|da asporto|zum mitnehmen"],["press","presse|prensa|stampa"]].map(([r,e])=>[r,new RegExp("(?<![\\p{L}])("+e+")(?![\\p{L}])","giu")]),yi=l(r=>{let e=[],t=String(r);for(let[a,i]of fh)t=t.replace(i,()=>""+(e.push(a)-1)+"");return t.replace(/\u0001(\d+)\u0002/g,(a,i)=>e[i])},"inEng"),ln=/^\W*(in )?(en|eng|en-?gb|en-?us|english|engelsk|engelska|inglés|inglese|anglais|englisch)( version)?\W*$/i,mh=/^\W*(sprog|language|languages|språk|sprache|idioma|langue|lingua|taal|da|dk|dan|dansk|sv|swe|svenska|norsk|español|français|italiano|deutsch)(\s*\/\s*language)?\W*$/i,gh=/^\W*(next|continue|search|find( a)? tables?|find (et )?bord|hitta (ett )?bord|check availability|see (times|availability)|næste|fortsæt|videre|søg|find bord|se (ledige )?tider|nästa|sök|neste|søk|suivant|continuer|rechercher|voir les disponibilités|siguiente|continuar|buscar|ver disponibilidad|avanti|continua|cerca|weiter|suchen|verfügbarkeit prüfen|volgende|zoeken|seuraava)\b/i,wh=/(select|choose|pick|vælg|välj|velg|choisir|choisissez|selecciona|elige|scegli|seleziona|wählen|kies)( \w+)? (date|day|dato|dag|datum|jour|fecha|día|data|giorno|tag)|^\W*(date|dato|datum|fecha|data|calendar|kalender|calendrier)\W*$/i,yh=/\b(dinner|middag|aften|à la carte|a la carte|dîner|diner|cena|abendessen|kväll|kveld|evening)\b/i,bh=/\b(lunch|frokost|déjeuner|dejeuner|almuerzo|comida|pranzo|mittag)\b/i,kh=l((r,e,t,a,i)=>{let n=l((u,m)=>!u.off&&!wi.test(u.t)&&!i.has("p"+(m||"")+u.t+u.n),"S"),o=l((u,m,g)=>(i.set("p"+(g||"")+u.t+u.n,1),JSON.stringify(m)),"use"),s=String(e),c=r.find(u=>u.k==="select"&&n(u,"s")&&u.o?.length>1&&u.o.filter(m=>/^\D{0,3}\d{1,2}(\D|$)/.test(m)&&!/[:.]\d\d/.test(m)).length>=Math.min(4,u.o.length-1)&&+(u.v?.match(/\d+/)||[])[0]!==e&&!/month|year|måned|date|dag/i.test(u.n||""));if(c)return o(c,{do:"select",id:c.id,value:s},"s");let h=new Set(r.filter(u=>!u.k&&/^\d{1,2}$/.test(u.t)).map(u=>+u.t)),d=r.find(u=>!u.k&&!u.on&&n(u)&&u.t.length<18&&H1(e).test(u.t))||(!a&&h.has(1)&&h.has(4)&&!h.has(27)?r.find(u=>!u.k&&!u.on&&n(u)&&u.t===s):null);if(d)return o(d,{do:"click",id:d.id});if(!a){let u=r.find(m=>(!m.k||m.k.startsWith("input"))&&n(m)&&m.t.length<40&&wh.test(m.t));if(u)return o(u,{do:"click",id:u.id})}let p=r.find(u=>!u.k&&n(u)&&u.t.length<60&&(+t.slice(0,2)>=16?yh:bh).test(u.t));if(p)return o(p,{do:"click",id:p.id});let f=r.find(u=>(!u.k||u.k==="input submit")&&n(u,a?"d":"")&&u.t.length<26&&gh.test(u.t)&&!/billede|image|photo|slide|bild/i.test(u.t));return f?o(f,{do:"click",id:f.id},a?"d":""):""},"step1"),$a=l(async({page:r,ask:e,url:t,date:a,time:i,pax:n,ms:o=38e3,log:s=l(()=>{},"log"),path:c=[],name:h="",pick:d,guest:p=!1})=>{let f=[],u=l(Q=>String(Q||"").replace(new RegExp("(^|\\D)"+n+"(?!\\d)","g"),"$1#").trim().slice(0,80),"say"),m=c.slice(),g=Date.now()+o,w=new Date(a+"T12:00:00Z"),b=w.getUTCDate(),y=w.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}),P=[],E=l(Q=>Pa.test(Q)&&!(p&&Do.test(Q)),"nogo");if(E(Ca(t)))return{k:"no"};await r.setExtraHTTPHeaders?.({"accept-language":"en-GB,en;q=0.9"})?.catch?.(()=>{});let x=new URL(t),_=new URL(t),T=new URL(t);_.hostname=x.hostname.startsWith("www.")?x.hostname.slice(4):"www."+x.hostname,T.protocol="http:";let k;for(let Q of[x,_,T])try{k=await r.goto(Q.href,{waitUntil:"domcontentloaded",timeout:14e3});break}catch(ze){if(/timeout/i.test(ze.message))break;if(Q===T||!/ERR_(NAME|CERT|CONNECTION_REFUSED|SSL)/.test(ze.message))throw ze}if(k&&[401,403,429].includes(k.status()))return{k:"no"};for(let Q=0;Q<9;Q++){await st(Q?700:1200);let ze=0;for(let D of r.frames().slice(0,8))ze+=await De(D,()=>[...document.querySelectorAll("button,select,input,[role=button],[role=gridcell],[data-date]")].filter(V=>V.getBoundingClientRect().height>3).length).catch(()=>0);let j=await De(r,()=>/^\s*(loading|laster|indlæser|cargando|chargement|caricamento|laddar)\b/im.test(document.body?.innerText?.slice(-400)||"")).catch(()=>!1);if(ze>3&&!j)break}let C=0,L=!1,F="",re=0,de=!1,X=new Map;for(let Q=0;Q<12&&Date.now()<g;Q++){let ze=r.frames().slice(0,8),j=[];for(let K=0;K<ze.length;K++){let q=Ca(ze[K].url());if(q&&E(q)&&!/google|facebook|instagram/i.test(q)){if(K?await De(ze[K],()=>innerHeight>150&&innerWidth>200).catch(()=>!1):!0)return{k:"no"};continue}let Z=await De(ze[K],qa,K).catch(()=>null);Z&&j.push([ze[K],Z])}if(!j.length)return{k:"none"};let D=j.map(K=>K[1].t).join(`
---
`).slice(0,2600);if(j.some(K=>K[1].box)||Ro.test(D.slice(0,900)))return{k:"no"};let V=j.flatMap(([K,q])=>q.out.map(Z=>({...Z,f:K}))),A=l(K=>V.find(q=>q.id===String(K)),"byId"),S=Q<3&&V.find(K=>uh.test(K.t));if(S){await De(S.f,Wt,[S.id,"click"]).catch(()=>{}),await st(500),Q--,P.push("closed the cookie box")>3&&Q++;continue}if(C<2&&Q<5){let K=C?{}:await De(r,()=>({l:document.documentElement.lang||"",at:location.href,a:document.querySelector("link[rel~=alternate][hreflang^=en],a[hreflang^=en]")?.href||""})).catch(()=>({}));if(/^en/i.test(K.l||""))C=9;else{let q=l(async me=>{Q--,await me,await st(1600)},"go");if(K.a&&Ca(K.a)===Ca(K.at)&&K.a.split("#")[0]!==K.at.split("#")[0]){C=1.5;let me=K.at;P.push("opened the English page"),await q(r.goto(K.a,{waitUntil:"domcontentloaded",timeout:14e3}).then(bt=>bt&&bt.status()>=400?r.goto(me,{waitUntil:"domcontentloaded",timeout:14e3}):0).catch(()=>{}));continue}let ie=V.find(me=>!me.off&&me.k===""&&ln.test(me.t)),_t=V.find(me=>me.k==="select"&&me.o?.some(bt=>ln.test(bt))&&!ln.test(me.v||""));if(ie?.on)C=9;else if(ie||_t){C=9,P.push("chose English"),await q(De((ie||_t).f,Wt,ie?[ie.id,"click"]:[_t.id,"select",_t.o.find(me=>ln.test(me))]).catch(()=>{}));continue}let ce=C?null:V.find(me=>!me.off&&me.k===""&&mh.test(me.t));if(ce){C=1,await q(De(ce.f,Wt,[ce.id,"click"]).catch(()=>{}));continue}C=9}}if(/(vælg|choose|select|välj|velg|choisi\w*|elige|scegli|wählen)( sie| a| your| un| une| en| din| ett)? (restaurant|venue|location|ristorante|restaurante)/i.test(D)){let K=l(ie=>String(ie).toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g,""),"f"),q=K(h.replace(/^restaurant /i,"")),Z=q.length>2&&V.find(ie=>!ie.off&&K(ie.t.replace(/^restaurant /i,""))===q);if(!Z||X.has("here"))return{k:"late",why:"one page for many restaurants"};X.set("here",1),await De(Z.f,Wt,[Z.id,"click"]).catch(()=>{}),P.push("chose "+h),await st(1500);continue}let O=V.filter(K=>!wi.test(K.t)&&!(X.get(K.t+K.n)>1)).slice(0,110).map(K=>`${K.id} ${K.k?"["+K.k+"] ":""}${K.t||K.n||""}${K.d?" {"+K.d+"}":""}${K.o?" options: "+K.o.join(" | ")+" chosen: "+K.v:""}${K.on?" CHOSEN":""}${K.off?" OFF":""}`).join(`
`);if(de){let K=[...new Set(V.filter(q=>!q.off&&q.t.length<14&&Pt(q.t)).map(q=>Pt(q.t)))].sort();if(K.length&&(H1(n).test(D)||V.some(q=>q.v&&+(q.v.match(/\d+/)||[])[0]===n)))return s(Q,"read "+K.length+" times"),{k:"ok",times:K,way:f}}else{let K="";for(let[q]of j)if(K=await De(q,ph,[dh,w.getUTCFullYear(),w.getUTCMonth(),b]).catch(()=>""),K)break;if(K==="off")return s(Q,"the day cannot be chosen"),{k:"ok",times:[],way:f};if(K){de=!0,s(Q,"day "+a),P.push("chose the day "+a),await st(1500);continue}}let N=O+D,G=N===F;F=N;let H,ee="";if(m.length){let[K,...q]=m,Z=V.find(ie=>!ie.off&&!wi.test(ie.t)&&u(ie.t||ie.n)===K.t&&(K.do!=="select"||ie.k==="select"));Z?(ee=JSON.stringify({do:K.do,id:Z.id,value:K.v===void 0?void 0:K.v.replace("#",n)}),m=q):m=[]}if(!ee&&Q<2&&!L&&!V.some(K=>Pt(K.t)&&K.t.length<9)){let K=V.find(q=>!q.off&&q.k===""&&ch.test(q.t));K&&(L=!0,ee=JSON.stringify({do:"click",id:K.id}))}if(ee||(ee=kh(V,n,i,de,X)),!ee&&d&&!G){let K={},q=[];for(let Z of V)q.length<24&&!Z.off&&!Z.on&&Z.k===""&&Z.t.length>1&&!wi.test(Z.t)&&!Pt(Z.t)&&!(X.get(Z.t+Z.n)>0)&&!q.some(ie=>ie.t===Z.t)&&(K["b"+q.length]=yi(Z.t),q.push(Z));if(q.length>1){K.none="None of these leads to the free times";let Z=await d(`Wanted: ${n} guests on ${y}, around ${i}
Done so far: ${P.slice(-4).join("; ")||"nothing"}
The page says:
${yi(D.slice(0,1600))}`,K).catch(()=>null),ie=Z?.p>.6&&q[+String(Z.c).slice(1)];ie&&(ee=JSON.stringify({do:"click",id:ie.id}))}}if(!ee)try{ee=await e([{role:"system",content:Ko},{role:"user",content:`Wanted: ${n} guests on ${y} (${a}), around ${i}.
Done so far: ${P.join("; ")||"nothing"}${G?". The last step changed nothing, try something else.":""}

PAGE TEXT
${D}

THINGS YOU CAN USE
${O}
`}])}catch(K){return{k:"late",why:"model "+String(K.message).slice(0,160)}}try{H=JSON.parse(String(ee).replace(/<think>[\s\S]*?<\/think>/g,"").match(/\{[\s\S]*?\}/)[0])}catch{H={do:"none"},s(Q,"raw "+String(ee).slice(0,140)),P.push("the answer was not valid JSON")}if(s(Q,JSON.stringify(H)+" "+(A(H.id)?.t||"").slice(0,40)),H.do==="stop"){if(re++<2&&Q<4){s(Q,V.length+" things, "+D.slice(0,90).replace(/\s+/g," ")),P.push("waited for the page to finish loading"),await st(2200);continue}return{k:"none"}}if(H.do==="done"){let K=String(H.date||""),Z=new RegExp("(^|\\D)0?"+b+"(\\D|$)").test(K)&&(D.includes(K)||V.some(ce=>(ce.on||ce.v)&&new RegExp("(^|\\D)0?"+b+"(\\D|$)").test(ce.t+" "+(ce.v||"")+" "+(ce.d||""))))||V.some(ce=>ce.k.startsWith("input")&&ce.t.includes(a))||de,ie=new Set(V.filter(ce=>!ce.off).flatMap(ce=>[ce.t,...ce.o||[]]).map(Pt).filter(Boolean)),_t=[...new Set((H.times||[]).map(Pt).filter(ce=>ie.has(ce)))].sort();if(_t.length&&Z)return{k:"ok",times:_t,way:f};if(!(H.times||[]).length&&(Z||V.some(ce=>ce.off&&(ce.d?.startsWith(a)||ce.t===String(b)))))return{k:"ok",times:[],way:f};s(Q,"not proven: day "+Z+", times "+V.filter(ce=>Pt(ce.t)).slice(0,5).map(ce=>ce.id+" "+ce.t.slice(0,24)+(ce.off?" off":"")).join(" | ")+" text "+(D.match(/.{0,30}\b19[:.]00.{0,30}/s)||[""])[0].replace(/\s+/g," ")),P.push("said done, but the date or the times were not on the page");continue}let W=A(H.id);if(W&&(H.do==="select"&&W.k!=="select"||H.do==="type"&&!W.k.startsWith("input"))&&(H.do="click",delete H.value),!W){P.push("used the id "+H.id+", which is not on the page"),V.length||await st(1500);continue}if(wi.test(W.t))return{k:"none"};if(H.do==="type"&&(!/date|number|text|tel/.test(W.k)||/mail|name|phone|tel|comment|message/i.test((W.n||"")+W.t)||!/^[\d\s./-]{1,12}$/.test(String(H.value||"")))){P.push("may not write there");continue}if(H.do==="click"&&W.k===""&&Pt(W.t)&&W.t.length<9){P.push("a time was visible, times must be read and not pressed");continue}if(H.do==="click"&&/^0?\d{1,2}$/.test(W.t.trim())){let K=hh(D);de=+W.t===b&&K.has(w.getUTCMonth())&&K.size===1}G&&X.set(W.t+W.n,9),X.set(W.t+W.n,(X.get(W.t+W.n)||0)+(/next|>|›|→|\+|\b(neste|næste|nästa|suivant|siguiente|avanti)\b/i.test(W.t)?.3:1));let Ce=await De(W.f,Wt,[W.id,H.do,H.value??""]).catch(()=>!0);Ce&&f.push({do:H.do,t:u(W.t||W.n),...H.value===void 0?{}:{v:u(H.value)}}),P.push(`${H.do} "${W.t||W.n||""}"${H.value?" = "+H.value:""}${Ce?"":" failed"}`),await st(1300)}return{k:"late",why:(Date.now()<g?"steps ":"time ")+P.slice(-2).join("; ").slice(0,100)}},"look");var Oo=/^\W*(next|continue|proceed|næste|fortsæt|videre|nästa|fortsätt|neste|fortsett|suivant|continuer|siguiente|continuar|avanti|continua|prosegui|weiter|volgende|verder|seguinte|seuraava|jatka)\b/i,G1=/^\W*(confirm|complete|book|reserve|request|submit|send|finish|bekr[æa]ft|gennemfør|bestil|boka|bekräfta|slutför|bekreft|fullfør|confirmer|valider|réserver|je réserve|confirmar|reservar|conferma|prenota|bestätigen|reservieren|jetzt|verbindlich|absenden|bevestig|reserveer|vahvista|varaa)/i,W1=/\b(pay|payment|checkout|betal|betaling|payer|paiement|pagar|pago|paga|pagamento|bezahlen|zahlung|maksa)\b/i,U1=/(booking|reservation|table)( is| has been|'s)? (now )?(confirmed|booked|received|complete)|(confirmed|thank you for) (your |the )?(booking|reservation)|we look forward to|see you (soon|on)|(din |dit )?(reservation|bord|booking)( er)?( nu)? (bekræftet|modtaget|booket)|tak for din (reservation|booking|bestilling)|vi glæder os|(bokning|bord)(en)?( är)? (bekräftad|bokat)|tack för din|(reservasjon|bestilling)(en)?( er)? (bekreftet|mottatt)|réservation (est |a été |a bien été )?(confirmée|enregistrée|validée|prise en compte)|merci (pour|de) votre réservation|reserva (ha sido |está )?confirmada|gracias por (tu|su) reserva|prenotazione (è )?(stata )?confermata|grazie per (la tua|aver)|reservierung (ist |wurde )?(bestätigt|eingegangen)|vielen dank für ihre reservierung/i,Sh=l(([r,e])=>{let t=l(p=>{let f=p.getBoundingClientRect(),u=getComputedStyle(p);return f.width>3&&f.height>3&&u.visibility!=="hidden"&&u.display!=="none"},"seen"),a=l(p=>(p.labels&&[...p.labels].map(f=>f.innerText).join(" ")||p.getAttribute("aria-label")||document.getElementById(p.getAttribute("aria-labelledby")||"")?.innerText||p.placeholder||p.closest("label")?.innerText||"").replace(/\s+/g," ").trim().slice(0,160),"lab"),i=l(p=>{let f=[p.autocomplete,p.type,p.name,p.id,p.placeholder,a(p)].join(" ").toLowerCase();return/cc-|card.?num|cvc|cvv|iban|expir/.test(f)?"card":p.type==="password"?"login":p.type==="email"||/e-?mail|courriel|correo/.test(f)?"email":p.type==="tel"||/phone|mobil|telefon|teléfono|téléphone|telefoon|cellulare|puhelin/.test(f)?"phone":/first.?name|given|fornavn|förnamn|prénom|prenom|vorname|voornaam|etunimi|nombre(?!.*apell)/.test(f)||/\bnome\b/.test(f)&&!/cognome/.test(f)?"first":/last.?name|family|surname|efternavn|etternavn|efternamn|nom de famille|apellido|cognome|nachname|achternaam|sukunimi|sobrenome/.test(f)||/\bnom\b/.test(f)?"last":/\bname\b|full.?name|navn|namn|naam|nimi|nombre/.test(f)?"name":/comment|message|note|request|kommentar|besked|remarque|observa|wunsch|allerg/.test(f)?"note":""},"kind"),n=l((p,f)=>{let u=p.tagName==="TEXTAREA"?HTMLTextAreaElement:HTMLInputElement,m=Object.getOwnPropertyDescriptor(u.prototype,"value").set;p.focus(),m.call(p,f);for(let g of["input","change"])p.dispatchEvent(new Event(g,{bubbles:!0}));p.blur()},"put"),o=[...document.querySelectorAll("input,textarea")].filter(p=>!/^(hidden|submit|button|checkbox|radio|search|date|time|number|range|file|image)$/.test(p.type)&&!p.disabled&&!p.readOnly&&t(p)),s=[],c=[],h=!!document.querySelector('iframe[src*="js.stripe.com/v3/elements"],iframe[src*="adyen"],iframe[name*="card" i],iframe[title*="card" i]')&&[...document.querySelectorAll('iframe[src*="stripe"],iframe[src*="adyen"],iframe[name*="card" i],iframe[title*="card" i]')].some(t),d=!1;for(let p of o){let f=i(p),u={email:r.email,phone:r.phone,first:r.first,last:r.last,name:r.first+" "+r.last,note:r.note}[f];f==="card"?h=!0:f==="login"?d=!0:u!==void 0&&(u||f==="note")?(s.push(f),e&&u&&p.value!==u&&n(p,u)):(p.required||p.getAttribute("aria-required")==="true"||/\*/.test(a(p)))&&!p.value&&c.push(a(p).slice(0,60)||p.name||"a box")}for(let p of document.querySelectorAll("select"))t(p)&&p.required&&!p.value&&c.push(a(p).slice(0,60)||p.name||"a choice");for(let p of document.querySelectorAll("input[type=checkbox]")){let f=a(p).toLowerCase(),u=/newsletter|nyhedsbrev|nyhetsbrev|marketing|offers|tilbud|promo|news\b|offres|actualit|ofertas|novedades|offerte|angebote/.test(f),m=p.required||p.getAttribute("aria-required")==="true";if(u&&!m){e&&p.checked&&t(p)&&p.click();continue}if(u&&m){c.push("news by mail");continue}e&&!p.checked&&(m||/terms|conditions|privacy|policy|betingelser|vilkår|villkor|handelsbet|confidentialit|términos|condiciones|privacidad|termini|condizioni|datenschutz|agb|voorwaarden|ehdot/.test(f))&&p.click()}return{got:s,miss:c,card:h,login:d,pw:r.pw}},"FORM"),vh=l(r=>{let e="cancel|annul|afbest|avbok|avbest|disd|storn|anul",t="(hours?|hrs?|h|timers?|timmar|timer|heures?|horas?|ore|stunden|uur|days?|dage|dagar|dager|jours?|d\xEDas?|giorni|tage|dagen)",a=String(r).replace(/\s+/g," ").match(new RegExp("(?:"+e+")[^.!?]{0,110}?\\b(\\d{1,3}) ?"+t+"\\b","i"))||String(r).replace(/\s+/g," ").match(new RegExp("\\b(\\d{1,3}) ?"+t+"\\b[^.!?]{0,70}?(?:"+e+")","i"));if(!a)return 0;let i=+a[1]*(/^(d[aií]|jour|giorn|tag)/i.test(a[2])?24:1);return i>0&&i<=336?i:0},"freeUntil"),V1=l((r,e,t)=>De(r,Sh,[e,t]).catch(()=>null),"has"),q1=l(async({page:r,ask:e,o:t,dry:a,reach:i,sent:n,log:o=l(()=>{},"log"),ms:s=52e3})=>{let c=Date.now()+s,h=+t.date.slice(8),d={note:"",...t.who};if(Pa.test(Ca(t.url)))return{k:"no"};let p=l(async()=>{for(let y of r.frames().slice(0,8)){let P=Ca(y.url());if(P&&Pa.test(P)&&y===r.mainFrame())return!0;let E=await De(y,qa,9).catch(()=>null);if(E&&(E.box||Ro.test(E.t.slice(0,900))))return!0}return!1},"wall"),f=i?await i():await $a({page:r,ask:e,url:t.url,date:t.date,time:t.time,pax:t.pax,ms:3e4,log:o});if(f.k!=="ok")return{k:f.k==="no"?"no":"link",why:f.why||f.k};if(!f.times.includes(t.time))return{k:"gone",times:f.times};let u=!1;for(let[y,P]of r.frames().slice(0,8).entries()){let E=await De(P,qa,y).catch(()=>null),x=E?.out.find(_=>!_.off&&_.t.length<14&&Pt(_.t)===t.time);if(x){u=await De(P,Wt,[x.id,"click"]).catch(()=>!0);break}}if(!u)return{k:"link",why:"time"};o("pressed "+t.time),await st(1800);let m=0,g=!1,w="",b=0;for(;Date.now()<c;){if(await p())return{k:g?"unsure":"no"};let y=r.frames().slice(0,8),P=[];for(let[k,C]of y.entries()){let L=await De(C,qa,k).catch(()=>null);L&&P.push([C,L,await V1(C,d,!1)])}let E=P.map(k=>k[1].t).join(`
`);if(m||=vh(E),g&&U1.test(E)&&!P.some(k=>k[2]?.got.includes("email")))return{k:"booked",said:(E.split(`
`).find(C=>U1.test(C))||"").trim().slice(0,160),dl:m};if(P.some(k=>k[2]?.card))return{k:g?"unsure":"card"};if(P.some(k=>k[2]?.login&&!k[2].got.includes("first")&&!k[2].got.includes("name")))return{k:g?"unsure":"login"};let x=E.slice(0,1800);if(b=x===w?b+1:0,w=x,g){if(await st(1200),b>7)break;continue}let _=P.find(k=>k[2]?.got.some(C=>C==="email"||C==="phone"));if(_){let[k,C,L]=_;if(o("boxes "+L.got.join(", ")+(L.miss.length?" missing "+L.miss.join(", "):"")),!new RegExp("(^|\\D)0?"+h+"(\\D|$)").test(E)||!E.match(/\d{1,2}[:.h]\d\d(\s*[ap]m)?/gi)?.some(X=>Pt(X)===t.time))return{k:"link",why:"the page did not repeat the day and time"};if(L.miss.length)return{k:"ask",miss:L.miss.slice(0,4)};if(a)return{k:"dry",got:L.got,but:C.out.filter(X=>G1.test(X.t)||Oo.test(X.t)).map(X=>X.t).slice(0,5)};await V1(k,d,!0),await st(700);let F=await De(k,qa,y.indexOf(k)),re=F.out.filter(X=>!X.off&&!X.k&&X.t.length<50&&!W1.test(X.t)),de=re.filter(X=>G1.test(X.t)).pop()||re.find(X=>Oo.test(X.t));if(!de)return{k:"link",why:"no button"};if(o("send "+de.t),await n?.()===!1)return{k:"unsure"};g=!0,await De(k,Wt,[de.id,"click"]).catch(()=>{}),await st(2500);continue}if(b>2)return{k:"link",why:"stuck"};let T;for(let[k,C]of P){let L=C.out.find(F=>!F.off&&!F.k&&Oo.test(F.t)&&!W1.test(F.t));if(L){T=[k,L];break}}T&&(o("next "+T[1].t),await De(T[0],Wt,[T[1].id,"click"]).catch(()=>{})),await st(1500)}return{k:g?"unsure":"link",why:"time",dl:m}},"book");var v=l((r,e=200)=>Response.json(r,{status:e,headers:{"cache-control":"no-store"}}),"J"),M=l((r,e)=>String(r??"").slice(0,e),"cut"),yt=/^\d{4}-\d\d-\d\d$/,vt=/^\d\d:\d\d$/,S1=l(async(r,e)=>{if(!r.SERPAPI_KEY)throw new Error("The table service is not set up yet");if(r.SERP_MINE&&!await z(r,"owner").serpLeft())throw new Error("This month's table lookups are used up");let t=await fetch((r.SERP_BASE||"https://serpapi.com")+"/search.json?"+new URLSearchParams({...e,api_key:r.SERPAPI_KEY})),a=await t.json().catch(()=>({}));if(!t.ok)throw new Error(M(a.error||"The table service answered "+t.status,200));return a},"serp"),j3=l(r=>{if(Array.isArray(r)&&(r=Object.assign({},...r)),!r||typeof r!="object")return null;let e={},t=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"],a=!1,i=l((n,o)=>{let s=n.trim().match(/^(\d{1,2})(?::(\d\d))?\s*([AP]M)?$/i);if(!s)return null;let c=+s[1],h=(s[3]||o||"").toUpperCase();return h&&(c=c%12+(h==="PM"?12:0)),c>24?null:String(c%24).padStart(2,"0")+":"+(s[2]||"00")},"one");for(let n of t){let o=r[n];if(typeof o!="string")continue;a=!0;let s=o.replace(/[\u202f\u2009\u00a0]/g," ");e[n.slice(0,3)]=/24 hours/i.test(s)?[["00:00","00:00"]]:/closed/i.test(s)?[]:s.split(",").map(c=>{let[h,d]=c.split(/[–—-]|\bto\b/),p=(d||"").match(/[AP]M/i)?.[0];return h&&d?[i(h,p),i(d)]:[null]}).filter(c=>c[0]&&c[1])}return a?e:null},"hours"),D3=l(async(r,e)=>{let t=await S1(r,{engine:"google_maps",type:"search",hl:"en",q:e}),a=t.place_results||t.local_results?.[0];if(!a)return null;let i=(a.serpapi_google_maps_table_reservation_link||"").match(/reservation_token=([^&]+)/)?.[1];return{name:a.title,address:a.address,dataId:a.data_id,token:i?decodeURIComponent(i):null,lat:a.gps_coordinates?.latitude,lon:a.gps_coordinates?.longitude,hours:j3(a.operating_hours||a.hours),price:typeof a.price=="string"?a.price:null,type:Array.isArray(a.type)?a.type[0]:a.type||null,website:a.website||null,phone:a.phone||null}},"find"),He=l(r=>+r.slice(0,2)*60+ +r.slice(3,5),"mm"),Mo=l(async(r,e)=>{let t=await fetch(r.BOOK_BASE?r.BOOK_BASE+"/"+new URL(e).hostname+new URL(e).pathname+new URL(e).search:e,{headers:{accept:"application/json","user-agent":"Cerino (+https://github.com/madsreuther99-droid/cerino)"},signal:AbortSignal.timeout(9e3)});if(!t.ok)throw new Error("The booking system answered "+t.status);return t.json()},"getJ"),To={sevenrooms:l(async(r,e,t)=>{let[a,i,n]=t.date.split("-"),o=await Mo(r,"https://www.sevenrooms.com/api-yoa/availability/widget/range?"+new URLSearchParams({venue:e,time_slot:t.time,party_size:t.pax,halo_size_interval:16,start_date:`${i}-${n}-${a}`,num_days:1,channel:"SEVENROOMS_WIDGET"}));if(!o.data?.availability)throw new Error("No answer");return(o.data.availability[t.date]||[]).filter(s=>!s.is_closed).flatMap(s=>s.times||[]).filter(s=>s.type==="book").map(s=>s.time_iso.slice(11,16))},"sevenrooms"),zenchef:l(async(r,e,t)=>{let a=await Mo(r,"https://bookings-middleware.zenchef.com/getAvailabilities?"+new URLSearchParams({restaurantId:e,date_begin:t.date,date_end:t.date}));if(!Array.isArray(a))throw new Error("No answer");let i=new Date(Date.now()+36e5).toISOString().slice(0,19).replace("T"," ");return a.filter(n=>n.date===t.date).flatMap(n=>n.shifts||[]).filter(n=>!n.closed&&!n.marked_as_full).flatMap(n=>n.shift_slots||[]).filter(n=>!n.closed&&!n.marked_as_full&&n.possible_guests?.includes(t.pax)&&!(n.bookable_to<i)).map(n=>n.name)},"zenchef"),resdiary:l(async(r,e,t)=>{let a=await Mo(r,"https://booking.resdiary.com/api/Restaurant/"+encodeURIComponent(e)+"/AvailabilitySearch?"+new URLSearchParams({date:t.date,covers:t.pax,channelCode:"ONLINE",areaId:0,availabilityType:"Reservation"}));if(!Array.isArray(a.TimeSlots))throw new Error("No answer");return a.TimeSlots.filter(i=>String(i.TimeSlot).startsWith(t.date)&&(i.HasStandardAvailability||i.AvailablePromotions?.length)).map(i=>i.TimeSlot.slice(11,16))},"resdiary"),tablecheck:l(async(r,e,t)=>{let a=await Mo(r,"https://www.tablecheck.com/en/shops/"+encodeURIComponent(e)+"/available/timetable?"+new URLSearchParams({"reservation[start_date]":t.date,"reservation[num_people_adult]":t.pax})),i=a.data?.slots?.[t.date];if(!i)throw new Error("No answer");return Object.values(i).filter(n=>n.available===!0).map(n=>String(Math.floor(n.seconds/3600)).padStart(2,"0")+":"+String(Math.floor(n.seconds%3600/60)).padStart(2,"0"))},"tablecheck")},w1=["sevenrooms","resdiary","tablecheck"],Ua=l((r,e)=>r.p==="sevenrooms"?`https://www.sevenrooms.com/reservations/${r.id}?`+new URLSearchParams({date:e.date,party_size:e.pax,start_time:e.time}):r.p==="zenchef"?"https://bookings.zenchef.com/results?"+new URLSearchParams({rid:r.id,pax:e.pax,day:e.date}):r.p==="tablecheck"?`https://www.tablecheck.com/en/${r.id}/reserve/message`:/^https:/.test(r.u||r.id||"")?r.u||r.id:r.p&&e.web2||"","bookUrl"),v1=l(async(r,e)=>{let t=/^https:\/\//.test(e.web||"")?M(e.web,600):"";if(!t)return{p:"",k:"nosite"};let a=M1(await z(r,"book|"+t).book(t),e.name||"",(e.city||"")+" "+(e.ar||""));if(!To[a.p])return{p:a.p||"",k:a.k||"",web:t,u:a.k==="unread"?t:Ua(a,{...e,web2:t})};let i;try{i=await z(r,"free|"+a.p+"|"+a.id).evening(a.p,a.id,e.date,+e.pax,He(e.time)<930?"12:30":"19:00")}catch(o){return{p:a.p,web:t,u:Ua(a,e),err:M(o.message,80)}}let n=[...new Set(i)].filter(o=>/^\d\d:\d\d$/.test(o)&&Math.abs(He(o)-He(e.time))<=120).sort();return{p:a.p,web:t,slots:n.map(o=>({time:o,link:Ua(a,{...e,time:o})}))}},"siteFree"),d1=l(async(r,e)=>{let t=await v1(r,e).catch(c=>({p:"",err:M(c.message,80)}));if(t?.slots||e.own||!r.SERPAPI_KEY)return{place:null,slots:t?.slots||null,p:t?.p||"",...t?.err?{err:t.err}:{},...t?.u?{u:t.u}:{},...t?.k?{k:t.k}:{},...t?.web&&!e.web?{web:t.web}:{}};let a=null,i=e.token;if(i||(a=await D3(r,e.q),i=a?.token),!i)return{place:a,slots:null};let n=await S1(r,{engine:"google_maps_table_reservation",...e.share?{}:{no_cache:"true"},reservation_token:i,party_size:e.pax,date:e.date,time:e.time}),o=(n.reservation_options||[]).flatMap(c=>c.time_slots||[]).filter(c=>c.available).map(c=>({time:c.time_iso8601.slice(11,16),link:c.booking_options?.find(h=>h.link)?.link||null})),s=[...new Set((n.booking_providers||[]).map(c=>M(c.source,40)))];return{place:a,token:i,by:s,slots:[...new Map(o.map(c=>[c.time,c])).values()].sort((c,h)=>c.time.localeCompare(h.time))}},"slots"),Ue=l((...r)=>r.map(e=>String(e||"").toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu," ").trim()).join("|"),"key"),ui,C1=l((r,e)=>{if(!ui){ui=new Map;for(let i of N1.split(`
`)){let[n,o,s,c,h]=i.split("|"),d=Math.floor(s)+"_"+Math.floor(c);ui.get(d)?.push([n,o,+s,+c,+h])||ui.set(d,[[n,o,+s,+c,+h]])}}let t=null,a=0;for(let i=-1;i<2;i++)for(let n=-1;n<2;n++)for(let o of ui.get(Math.floor(r)+i+"_"+(Math.floor(e)+n))||[]){let s=Math.hypot((o[2]-r)*111,(o[3]-e)*111*Math.cos(r*Math.PI/180)),c=o[4]/(s+2)**2;s<45&&c>a&&(a=c,t=o)}return t&&[t[0],t[1]]},"town"),R3=l((r,e)=>{C1(0,0);let t="",a=0;for(let i=-1;i<2;i++)for(let n=-1;n<2;n++)for(let o of ui.get(Math.floor(r)+i+"_"+(Math.floor(e)+n))||[]){let s=Math.hypot((o[2]-r)*111,(o[3]-e)*111*Math.cos(r*Math.PI/180)),c=o[4]/(s+6)**1.5;s<40&&c>a&&(a=c,t=o[0])}return t},"area"),Wu=l(async r=>{let[e,t]=String(r).trim().toLowerCase().split("@");return/^(gmail|googlemail)\.com$/.test(t)&&(e=e.replace(/\./g,"").replace(/\+.*$/,""),t="gmail.com"),[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("cerino-mail|"+e+"@"+t)))].slice(0,20).map(a=>a.toString(16).padStart(2,"0")).join("")},"mailKey"),z=l((r,e)=>r.PLACE.get(r.PLACE.idFromName(e)),"at1"),Mu=l(r=>ke(r).replace(/\s*[|/(–•].*$/,"").replace(/&/g," and ").replace(/\b(the|restaurant|restaurante|ristorante|resto)\b/g," ").replace(/[^\p{L}\p{N}]+/gu,"")||ke(r).replace(/[^\p{L}\p{N}]+/gu,""),"nk"),K3=l((r,e)=>r===e?1:r.length>3&&e.length>3&&Math.min(r.length,e.length)/Math.max(r.length,e.length)>.35&&(r.startsWith(e)||e.startsWith(r)||r.length>7&&e.includes(r)||e.length>7&&r.includes(e))?.8:0,"same"),ta=null,O3="308014b323da2f3b88b30409f0e3d92f1e33cdd15e87d493eb95263889fa0426",Uu={critics:30,team:14,look:14},Eu=0,p1="",N3=l(async()=>{if(!p1||Date.now()-Eu>36e5){let r=await fetch("https://tiles.openfreemap.org/planet",{signal:AbortSignal.timeout(8e3)}).then(e=>e.json());if(!/^https:\/\/tiles\.openfreemap\.org\//.test(r.tiles?.[0]||""))throw Error("No tiles");p1=r.tiles[0],Eu=Date.now()}return p1},"tilesUrl"),Ao=class extends Sa{static{l(this,"Place")}constructor(e,t){super(e,t),this.fly=new Map}once(e,t){return this.fly.has(e)||this.fly.set(e,t().finally(()=>this.fly.delete(e))),this.fly.get(e)}async kept(e,t,a){let i=await this.ctx.storage.get(e);return i&&Date.now()<i.end?i.v:this.once(e,async()=>{let n=await a(),o=typeof t=="function"?t(n):t;return await this.ctx.storage.put(e,{v:n,end:Date.now()+o}),n})}async skyline(e,t,a){let[i,n]=e.split("/").map(Number),o=l(d=>"hz:"+d[0].toFixed(4)+","+d[1].toFixed(4),"key"),s=await Promise.all(t.map(d=>this.ctx.storage.get(o(d))));if(s.every(d=>d!==void 0))return s;let c=new Set([i+"/"+n]);t.forEach((d,p)=>{if(s[p]!==void 0)return;let[f,u]=sn(d[0],d[1]),m=f-i,g=u-n,w=m<.15?-1:m>.85?1:0,b=g<.15?-1:g>.85?1:0;w&&c.add(i+w+"/"+n),b&&c.add(i+"/"+(n+b)),w&&b&&c.add(i+w+"/"+(n+b))});let h=await Promise.all([...c].map(async d=>{let[p,f]=d.split("/").map(Number),u=await fetch(a.replace("{z}",14).replace("{x}",p).replace("{y}",f),{signal:AbortSignal.timeout(9e3)});if(!u.ok&&u.status!==404)throw Error("Tile "+u.status);return[p,f,u.ok?K1(await u.arrayBuffer()):[]]}));for(let d=0;d<t.length;d++)s[d]===void 0&&(s[d]=O1(h,t[d][0],t[d][1])||"",await this.ctx.storage.put(o(t[d]),s[d]));return s}async know(e,t){return this.kept("k:"+e,a=>(Object.values(a).some(i=>Array.isArray(i)?i.length:i)?Uu[e]:2)*864e5,async()=>{let a=[{role:"user",content:globalThis.PROMPTS[e](t)}];for(let i=0;i<4;i++){let n=await E1(this.env,{messages:a,tools:[{type:"web_search_20250305",name:"web_search",max_uses:8}]}),o=await n.json();if(!n.ok)throw new Error(M(o.error?.message||"The agent did not answer",200));if(o.stop_reason==="pause_turn"){a=[...a,{role:"assistant",content:o.content}];continue}let s=o.content.filter(d=>d.type==="text").map(d=>d.text).join(""),c=s.lastIndexOf("```json"),h=c>=0?s.slice(c+7):s;return JSON.parse(h.slice(h.indexOf("{"),h.lastIndexOf("}")+1))}throw new Error("The agent took too long. Try again.")})}async book(e,t){let a=await this.ctx.storage.get("book9");if(!a){let n=await this.ctx.storage.get("book8")||await this.ctx.storage.get("book7");["zenchef","sevenrooms","resdiary","thefork","easytable","dinnerbooking","superb","covermanager","opentable","resy"].includes(n?.v?.p)&&(a=n)}let i=l(()=>this.once("book9",async()=>{let n=Date.now(),o=await c2(this.env,e).catch(s=>({p:"",k:"unread",why:M(s.message,60)}));return z(this.env,"meter").tick("sites",Math.round((Date.now()-n)/1e3)).catch(()=>{}),await this.ctx.storage.put("book9",{v:o,end:Date.now()+(o.p?40:o.k==="none"?20:5)*864e5}),o}),"run");return a?(Date.now()>a.end&&this.ctx.waitUntil(i()),a.v):t?i():(this.ctx.waitUntil(i()),{p:"",k:"soon"})}async agent(e,t){return await this.ctx.storage.getAlarm()||await this.ctx.storage.setAlarm(Date.now()+36e5),this.kept(`a:q ${t.date} ${t.pax} ${He(t.time)<930?1:2}`,a=>a.k==="ok"?18e5:a.k==="none"||a.k==="no"?36e5:1e3,async()=>{let a=await this.ctx.storage.get("way")||[],i=await z(this.env,"helpdesk").errand({url:e,...t,path:a}).catch(()=>null);if(i)return i.way?.length&&await this.ctx.storage.put("way",i.way),i;if(!this.env.BROWSER||!this.env.AI)return{k:"off"};let n=z(this.env,"agent|"+new Date().toISOString().slice(0,10));if(!await n.seconds(45,560))return{k:"busy"};let o=Date.now(),s,c,h=[],d=await this.ctx.storage.get("way")||[];try{let{default:f}=await Promise.resolve().then(()=>(ci(),li));for(let m=0;!s;m++)try{s=await f.launch(this.env.BROWSER)}catch(g){if(m>2||!/rate limit/i.test(g.message))throw g;await new Promise(w=>setTimeout(w,8e3))}let u=await s.newPage();await u.setViewport({width:900,height:1100}),c=await $a({page:u,url:e,...t,path:d,pick:l((m,g)=>nn(this.env,"press",m,g),"pick"),log:l((m,g)=>h.push(g.slice(0,160)),"log"),ask:l(async m=>on(this.env,m),"ask")})}catch(f){c={k:/429|limit/i.test(f.message)?"busy":"late",why:M(f.message,120)}}finally{await s?.close().catch(()=>{})}c.way?.length&&await this.ctx.storage.put("way",c.way);let p=Math.ceil((Date.now()-o)/1e3);return await n.seconds(p-45,1e9),{...c,s:p,steps:h}})}async known(e){let t=await this.ctx.storage.get(`a:q ${e.date} ${e.pax} ${He(e.time)<930?1:2}`),a=await this.ctx.storage.get("nobook");return{v:t&&Date.now()<t.end&&t.v.k!=="busy"&&t.v.k!=="off"?t.v:a>Date.now()?{k:"none"}:null,way:await this.ctx.storage.get("way")||[]}}async fill(e){let t=await this.ctx.storage.get("gf");return e===void 0?t?{...t,l:void 0,B:void 0,of:t.l.length}:null:t&&!t.done&&Date.now()-t.at<36e5?{...t,l:void 0,of:t.l.length}:(await this.ctx.storage.put("gf",{l:e.l,at:Date.now(),n:0,got:0,done:0}),await this.ctx.storage.setAlarm(Date.now()+20),{of:e.l.length,n:0})}async fillGo(e){if(e.done)return;let t=(await z(this.env,"owner").aiGet()).APIFY_KEY||this.env.APIFY_KEY,a="https://api.apify.com/v2/",i=l(async(n,o)=>{await this.ctx.storage.put("gf",n),o&&await this.ctx.storage.setAlarm(Date.now()+o)},"save");if(!t)return i({...e,done:Date.now(),err:"no key"});try{if(!e.run){let h=[],d=e.n;for(;d<e.l.length&&h.length<100;d++){let u=e.l[d];await z(this.env,"gtok|"+Ue(u.name+" "+u.city)).gtok()||h.push(u.name+" "+u.city)}if(!h.length)return i({...e,n:d,done:Date.now()});let p=await fetch(a+"acts/compass~crawler-google-places/runs?token="+t,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({searchStringsArray:h,maxCrawledPlacesPerSearch:1,language:"en",skipClosedPlaces:!1})}),f=await p.json().catch(()=>({}));return!p.ok||!f.data?.id?i({...e,done:Date.now(),err:M(f.error?.message||"Apify answered "+p.status,160)}):i({...e,n:d,B:h,run:f.data.id,ds:f.data.defaultDatasetId,tries:0},3e4)}let n=(await(await fetch(a+"actor-runs/"+e.run+"?token="+t)).json()).data?.status;if(n==="READY"||n==="RUNNING")return(e.tries||0)>60?i({...e,done:Date.now(),err:"run took too long"}):i({...e,tries:(e.tries||0)+1},3e4);if(n!=="SUCCEEDED")return i({...e,done:Date.now(),err:"run "+n});let o=await(await fetch(a+"datasets/"+e.ds+"/items?clean=1&fields=searchString,reserveTableUrl&token="+t)).json(),s=new Map((Array.isArray(o)?o:[]).map(h=>[h.searchString,h.reserveTableUrl||""])),c=e.got;for(let h of e.B){let d=(s.get(h)||"").match(/\/maps\/reserve\/v\/dine\/c\/([\w-]+)/)?.[1];d&&c++,await z(this.env,"gtok|"+Ue(h)).gtok(d||"-")}return i({...e,got:c,run:"",B:void 0,ds:""},500)}catch(n){return(e.fail||0)>4?i({...e,done:Date.now(),err:M(n.message,160)}):i({...e,fail:(e.fail||0)+1},2e4)}}async askU(e){return xo(this.env,e)}async think(e){return on(this.env,e)}async turn(e){let t=this.bq||0;if(t>=14)throw new Error("queue full");this.bq=t+1;try{for(;(this.br||0)>=3;)await new Promise(a=>setTimeout(a,250));this.br=(this.br||0)+1;try{return await on(this.env,e)}finally{this.br--}}finally{this.bq--}}async gl(e,t){let a=await this.gtok();if(a==="-")return{skip:1};let i=(await this.ctx.storage.get("gs")||[]).filter(h=>h.end>Date.now()),n=i.find(h=>h.d===e.date&&h.p===e.pax&&Math.abs(He(h.t)-He(e.time))<=45);if(n&&n.by)return{slots:n.s,free:1,by:n.by};let o=await d1({...this.env,SERPAPI_KEY:t,SERP_MINE:"1"},{...e,share:1,token:a||""});a||await this.gtok(o.token||"-");let s=o.slots?o.slots.map(h=>({time:h.time,link:h.link})):null,c=s?.map(h=>(h.link||"").match(/zenchef\.com\/[^\s]*?[?&](?:rid|restaurantId)=(\d+)/i)?.[1]).find(Boolean);return c&&await this.ctx.storage.put("dir",c),s&&await this.ctx.storage.put("gs",[...i,{by:o.by||[],d:e.date,p:e.pax,t:e.time,s,end:Date.now()+36e5}].slice(-12)),{slots:s,by:o.by||[]}}async dir(){return await this.ctx.storage.get("dir")||""}async learn(e,t){t.k==="none"&&await this.ctx.storage.put("nobook",Date.now()+7*864e5),t.way?.length&&await this.ctx.storage.put("way",t.way),["ok","no","none"].includes(t.k)&&(await this.ctx.storage.put(`a:q ${e.date} ${e.pax} ${He(e.time)<930?1:2}`,{v:t,end:Date.now()+(t.k==="ok"?18e5:36e5)}),await this.ctx.storage.getAlarm()||await this.ctx.storage.setAlarm(Date.now()+36e5))}async round(e){let t=await this.ctx.storage.get("rj");return e===void 0||t&&!t.done&&Date.now()-t.at<9e5?t?{...t,l:void 0,topic:void 0,of:t.l.length,r:this.rr||await this.ctx.storage.get("rr")||{}}:null:(this.rr={},await this.ctx.storage.put({rj:{...e,at:Date.now(),done:0},rr:{}}),await this.ctx.storage.setAlarm(Date.now()+20),{of:e.l.length,at:Date.now(),done:0,r:{}})}async tellMe(e){await this.ctx.storage.put("tt",e)}async ticket(e){if(e){await this.ctx.storage.put("tk",{...e,end:Date.now()+12e4}),await this.ctx.storage.setAlarm(Date.now()+3e5);return}let t=await this.ctx.storage.get("tk");return await this.ctx.storage.delete("tk"),t&&t.end>Date.now()?t:null}async slowSet(e){let t={...e,at:Date.now(),r:{},done:0};return await this.ctx.storage.put("sj",t),await this.ctx.storage.setAlarm(Date.now()+1728e5),this.slowGet()}async slowGet(){let e=await this.ctx.storage.get("sj"),t=await this.ctx.storage.get("seen")||0;if(!e)return{seen:t};let a=!e.done&&e.l.find(i=>i.tk&&!e.r[i.id]);return{...e,l:void 0,topic:void 0,tt:void 0,told:!!e.topic,of:e.l.length,now:a?.id||"",seen:t}}async slowTell(e){let t=await this.ctx.storage.get("sj");t&&await this.ctx.storage.put("sj",{...t,topic:e})}async slowStop(){let e=await this.ctx.storage.get("sj");e&&!e.done&&await this.ctx.storage.put("sj",{...e,done:Date.now(),off:1})}async slowTake(){let e=Date.now(),t=await this.ctx.storage.get("seen")||0;e-t>5e4&&await this.ctx.storage.put("seen",e);let a=await this.ctx.storage.get("sj");if(!a||a.done)return null;let i={date:a.date,time:a.time,pax:a.pax};for(let n=0;n<25;n++){let o=a.l.find(s=>!a.r[s.id]&&!(e-(s.tk||0)<24e4));if(!o)break;if((o.n=(o.n||0)+1)>2){a.r[o.id]={k:"late",gu:o.gu||""};continue}if(!o.gu&&!o.u){let s=await z(this.env,"gtok|"+Ue(o.name+" "+o.city)).gtok().catch(()=>"");s&&s!=="-"?o.gu="https://www.google.com/maps/reserve/v/dine/c/"+s:o.u=await xo(this.env,{...o,...i},0,1).catch(()=>"")}if(!o.gu&&(!o.u||o.u==="!")){a.r[o.id]={k:"none"};continue}return o.tk=e,a.human=0,await this.ctx.storage.put("sj",a),{id:o.id,at:a.at,...i,...o.gu?{g:o.gu.split("/").pop()}:{u:o.u,name:o.name,path:(await z(this.env,"look|"+o.u).known(i)).way}}}return await this.ctx.storage.put("sj",a),await this.slowEnd(a),null}async slowPut(e){let t=await this.ctx.storage.get("sj");if(!(!t||t.done||t.at!==+e.at)){if(e.human){t.human||(t.human=Date.now(),t.topic&&await di(this.env,t.topic,{title:"Google asks if you are there",body:"Tap its box in Chrome on your computer and Cerino goes on",url:"/"}).catch(()=>{}));let a=t.l.find(i=>i.id===e.id);return a&&(a.tk=Date.now(),a.n=1),this.ctx.storage.put("sj",t)}if(e.stop)for(let a of t.l)a.gu&&!t.r[a.id]&&(t.r[a.id]={k:"late",gu:a.gu});else{let a=t.l.find(s=>s.id===e.id),i=e.v||{};if(!a)return;let n=["ok","no","none","late"].includes(i.k)?i.k:"late",o=n==="ok"?[...new Set((Array.isArray(i.times)?i.times:[]).filter(s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(s)))].sort().slice(0,90):null;t.r[a.id]={k:n,...o?{t:o,u:a.gu?String(i.u||"").startsWith("https://www.google.com/maps/reserve/dine?c="+a.gu.split("/").pop()+"&")?M(i.u,300):a.gu:a.u}:{},...a.gu&&!o?{gu:a.gu}:{}}}return t.human=0,await this.ctx.storage.put("sj",t),this.slowEnd(t)}}async slowEnd(e){if(e.done||e.l.some(a=>!e.r[a.id])||(e.done=Date.now(),await this.ctx.storage.put("sj",e),!e.topic))return;let t=e.l.filter(a=>e.r[a.id].t?.some(i=>Math.abs(He(i)-He(e.time))<=120));await di(this.env,e.topic,{title:t.length?`${t.length} more free ${t.length===1?"table":"tables"} in ${e.city}`:`${e.city} is checked`,body:t.length?t.slice(0,3).map(a=>a.name).join(", ")+(t.length>3?` and ${t.length-3} more`:""):"The last places were full that evening",url:"/"}).catch(()=>{})}async roundGo(e){if(e.done||e.tries>14)return this.ctx.storage.deleteAll();await z(this.env,"windows").hold(15e4).catch(()=>{}),await this.ctx.storage.put("rj",{...e,tries:(e.tries||0)+1});let t=this.rr=await this.ctx.storage.get("rr")||{},a=e.l.filter(j=>!t[j.id]),i={date:e.date,time:e.time,pax:e.pax},n=await z(this.env,"helpdesk").helpers().catch(()=>0),o=z(this.env,"agent|"+new Date().toISOString().slice(0,10)),s=Date.now(),c=n?"":this.env.BROWSERLESS_KEY||(await pi(this.env)).BROWSERLESS_KEY||"",h=e.via||{cf:0,bl:0};e.phase==="g"&&(a.length=0);let d,p=0,f=!1,u=0,m=!1,g=0,w=!1,b=!1,y=0,P=[],E=l(async()=>{for(let j=0;j<400&&!m;j++){let D=P.find(V=>V.b&&V.n<8&&Date.now()-V.at<38e3);if(!D&&P.length<2&&Date.now()>y){D={n:0,at:Date.now(),b:null},P.push(D);try{let{default:V}=await Promise.resolve().then(()=>(ci(),li));D.b=await V.connect({browserWSEndpoint:"wss://production-sfo.browserless.io?token="+c}),D.at=Date.now(),h.ses=(h.ses||0)+1}catch(V){P.splice(P.indexOf(D),1),h.err=M(String(V.message||V).replace(c,""),140),h.fail=(h.fail||0)+1,(!h.ws||h.fail%4===0)&&(h.ws=await F3(c)),(/^40[123]|quota|units|upgrade your plan/i.test(h.ws)||h.fail>9)&&(m=!0),D=null,y=Date.now()+5e3}}if(D?.b)return D.n++,D;await new Promise(V=>setTimeout(V,300))}return null},"blGet"),x=l(async j=>{j.n--,j.n<=0&&Date.now()-j.at>=38e3&&(P.splice(P.indexOf(j),1),await j.b.close().catch(()=>{}))},"blPut"),_=l(async()=>{if(n)return!0;let j=(Date.now()-s)/1e3+40;for(;p<j;){if(!await o.seconds(30,560))return!1;p+=30}return!0},"room"),T=l(async(j,D)=>{t[j]=D,Date.now()-u>2500&&(u=Date.now(),await this.ctx.storage.put("rr",t))},"keep"),k=new Set,C="",L=0,F=!1,re=l(async j=>{if(!C||F||(h.g||0)>=L||j.g)return null;j.g=1,h.g=(h.g||0)+1;try{let D=await z(this.env,"gtok|"+Ue(j.name+" "+j.city)).gl({q:j.name+" "+j.city,date:j.d||e.date,time:j.t||e.time,pax:e.pax,name:j.name,city:j.city,web:""},C);(D.skip||D.free)&&h.g--,D.free&&(h.gfree=(h.gfree||0)+1);for(let V of D.by||[])h.by||={},h.by[V]=(h.by[V]||0)+1;if(D.slots)return h.gok=(h.gok||0)+1,{k:"ok",sure:1,times:D.slots.map(V=>V.time),u:D.slots[0]?.link||j.web}}catch(D){h.gerr=M(D.message,100),/used up|not set up|Invalid API|run out|401|429/i.test(h.gerr)&&(F=!0)}return null},"goog");if(!e.nog)try{C=this.env.SERPAPI_KEY||(await z(this.env,"owner").ownKeys().catch(()=>({}))).s||"",C&&(h.left=await z(this.env,"owner").serpSync(C).catch(()=>null)),L=C?await z(this.env,"owner").serpCap()>300?250:60:0}catch{}try{if(a.length&&!n&&this.env.BROWSER&&this.env.AI)if(!await _())f=!0,h.cfout=1;else try{let{default:j}=await Promise.resolve().then(()=>(ci(),li));for(let D=0;!d;D++)try{d=await j.launch(this.env.BROWSER)}catch(V){if(D>(c?0:3))throw V;await new Promise(A=>setTimeout(A,9e3))}}catch(j){if(h.cferr=M(j.message,120),!c)throw j}await Promise.all(Array.from({length:n?Math.min(12,n*4):c?20:6},async()=>{for(let j;g<70&&(j=a.shift());){g++;let D={k:"busy"},V="",A=j.d?{...i,date:j.d,time:j.t}:i;try{if(V=j.web?await z(this.env,"ask|"+Ue(j.web)).askU({...j,...A}):"",V==="!"&&e.chk){let S=await v1(this.env,{...j,...A}).catch(()=>null);D=S?.slots?{k:"ok",sure:1,times:S.slots.map(O=>O.time),u:S.slots[0]?.link||j.web}:{k:"late"}}else if(V==="!")D={k:"skip"};else if(V){let S=z(this.env,"look|"+V),O=await S.known(A);if(!O.v&&!Ga(V)&&!k.has(j.id)){k.add(j.id);let N=await re(j);if(N){await T(j.id,{k:"ok",t:N.times,u:N.u||j.web});continue}g--,a.push(j);continue}if(O.v)D=O.v;else if(n)D=await S.agent(V,A);else if(b&&!Ga(V)&&!O.way?.length)D={k:"late",why:"ai spent"};else{let N=!1;if(d&&!f)if(!await _())f=!0;else{N=!0,h.cf++;let G=await d.newPage();try{await G.setViewport({width:900,height:1100}),D=Ga(V)?w?{k:"no"}:await f1(G,V,A):await $a({page:G,url:V,...A,path:O.way,name:j.name,pick:l((H,ee)=>nn(this.env,"press",H,ee),"pick"),ms:3e4,ask:l(H=>z(this.env,"brain").turn(H),"ask")}),D.stop&&(w=!0),Ga(V)&&(h.zc=(h.zc||0)+1,D.k==="ok"&&(h.zcok=(h.zcok||0)+1)),D.why&&/neuron|quota|4006/i.test(D.why)&&(f=!0,D={k:"busy"},N=!1)}finally{await G.close().catch(()=>{})}N&&await S.learn(A,D)}if(!N&&c&&!m){let G=await E();if(G){let H;try{H=await G.b.newPage(),await Promise.all([H.setViewport({width:900,height:1100}),H3(H)]),D=Ga(V)?w?{k:"no"}:await f1(H,V,A):await $a({page:H,url:V,...A,path:O.way,name:j.name,pick:l((ee,W)=>nn(this.env,"press",ee,W),"pick"),ms:25e3,ask:l(ee=>z(this.env,"brain").turn(ee),"ask")}),D.stop&&(w=!0,h.zcno=D.why),Ga(V)&&(h.zc=(h.zc||0)+1,D.k==="ok"?(h.zcok=(h.zcok||0)+1,D.by&&(h.zcdom=(h.zcdom||0)+1,D.dbg&&(h.zcdbg||"").length<900&&(h.zcdbg=(h.zcdbg||"")+" ## "+D.dbg)),D.times.length&&(h.zcfree=(h.zcfree||0)+1)):D.why&&(h.zcwhy=M(D.why,500))),h.bl++,await S.learn(A,D)}catch(ee){h.err=M(String(ee.message||ee).replace(c,""),140),D=/net::ERR_(NAME|CERT|CONNECTION|SSL|ADDRESS)/.test(h.err)?{k:"none",dead:1,why:"page "+h.err}:{k:"late",why:"page "+h.err}}finally{await H?.close().catch(()=>{}),await x(G)}}}/neuron|4006|quota/i.test(D.why||"")&&(b=!0)}D.k==="ok"&&!D.sure&&!D.times.some(N=>He(N)<930==He(A.time)<930)&&(D={k:"late",why:"unsure "+D.times.length})}else{D={k:"no"};let S=await re(j);S&&(D=S)}}catch(S){D={k:"late",why:"own "+M(S.message,80)}}if(D.k==="late"&&!b&&/queue full/.test(D.why||"")&&(j.q=(j.q||0)+1)<5){g--,a.push(j),await new Promise(S=>setTimeout(S,3500));continue}await T(j.id,{k:D.k,...D.k==="ok"?{t:D.times,u:D.u||V}:{...D.dead?{dead:1}:{},w:M(D.why||"",120),h:V&&V!=="!"?M(new URL(V).hostname,60):""}})}}))}catch(j){console.log("round",j.message)}finally{for(let j of P)await j.b?.close().catch(()=>{});await d?.close().catch(()=>{}),p&&await o.seconds(Math.ceil((Date.now()-s)/1e3)-p,1e9).catch(()=>{})}if(e.phase!=="g"&&a.length&&g>=70&&(e.tries||0)<12){await this.ctx.storage.put({rr:t,rj:{...e,tries:(e.tries||0)+1,via:h,secs:(e.secs||0)+Math.round((Date.now()-s)/1e3)}}),await this.ctx.storage.setAlarm(Date.now()+50);return}if(e.phase!=="g"){await this.ctx.storage.put({rr:t,rj:{...e,phase:"g",via:h,secs:(e.secs||0)+Math.round((Date.now()-s)/1e3)}}),await this.ctx.storage.setAlarm(Date.now()+50);return}let de=e.l.filter(j=>!t[j.id]||["late","busy","no"].includes(t[j.id].k)&&t[j.id].h||t[j.id].dead||t[j.id].k==="busy").sort((j,D)=>(D.fav||0)-(j.fav||0));await Promise.all(Array.from({length:10},async()=>{for(let j;!F&&(j=de.shift());){let D=await re(j);D&&(t[j.id]={k:"ok",t:D.times,u:D.u})}}));for(let j of e.l)t[j.id]||={k:"busy"};await Promise.all(e.l.filter(j=>!["ok","skip"].includes(t[j.id].k)).map(async j=>{let D=await z(this.env,"gtok|"+Ue(j.name+" "+j.city)).gtok().catch(()=>"");D&&D!=="-"&&(t[j.id].gu="https://www.google.com/maps/reserve/v/dine/c/"+D)}));let X=e.l.filter(j=>t[j.id].t?.some(D=>Math.abs(He(D)-He(e.time))<=120)),Q=new Date(e.date+"T12:00:00Z").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"})+" at "+e.time;await this.ctx.storage.put({rr:t,rj:{...e,done:Date.now(),secs:(e.secs||0)+Math.round((Date.now()-s)/1e3),via:h}}),await this.ctx.storage.setAlarm(Date.now()+72e5);let ze=e.topic||await this.ctx.storage.get("tt");await this.ctx.storage.delete("tt"),ze&&await di(this.env,ze,{title:`${e.city}, ${Q}`,body:X.length?`Free tables at ${X.slice(0,3).map(j=>j.name).join(", ")}${X.length>3?` and ${X.length-3} more`:""}`:"None of your places has a free table then",url:"/"}).catch(()=>{})}async fetch(){let e=new WebSocketPair;return this.ctx.acceptWebSocket(e[1]),this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping","pong")),new Response(null,{status:101,webSocket:e[0]})}async errand(e){let t=this.ctx.getWebSockets();if(!t.length)return null;this.open??=new Map,this.turn=(this.turn||0)+1;let a=t[this.turn%t.length],i=crypto.randomUUID();return new Promise(n=>{let o=setTimeout(()=>{this.open.delete(i),n(null)},55e3);this.open.set(i,s=>{clearTimeout(o),this.open.delete(i),n(s)});try{a.send(JSON.stringify({id:i,...e}))}catch{clearTimeout(o),this.open.delete(i),n(null)}})}webSocketMessage(e,t){try{let{id:a,v:i}=JSON.parse(t),n=["ok","no","none","late"].includes(i?.k)?i.k:null,o=this.open?.get(a);o&&o(n?{k:n,helper:1,...n==="ok"?{times:(Array.isArray(i.times)?i.times:[]).filter(s=>/^\d\d:\d\d$/.test(s)).slice(0,90)}:{},...Array.isArray(i.way)?{way:i.way.slice(0,9)}:{}}:null)}catch{}}webSocketClose(e){try{e.close()}catch{}}async helpers(){return this.ctx.getWebSockets().length}async aiSet(e,t,a){if(await this.ctx.storage.get("own")!==e)return!1;let i=await this.ctx.storage.get("ai")||{};return a?i[t]=a:delete i[t],await this.ctx.storage.put("ai",i),!0}async gtok(e){if(e===void 0){let t=await this.ctx.storage.get("gt");return t&&Date.now()<t.end?t.v:""}await this.ctx.storage.put("gt",{v:e,end:Date.now()+(e==="-"?30:180)*864e5})}async aiGet(){return await this.ctx.storage.get("ai")||{}}async isOwn(e){return await this.ctx.storage.get("own")===e}async helpKey(e){if(await this.ctx.storage.get("own")!==e)return null;let t=await this.ctx.storage.get("hkey");return t||(t=[...crypto.getRandomValues(new Uint8Array(24))].map(a=>a.toString(16).padStart(2,"0")).join(""),await this.ctx.storage.put("hkey",t)),t}async helpOk(e){let t=await this.ctx.storage.get("hkey");return!!t&&t===e}async seconds(e,t){let a=await this.ctx.storage.get("sec")||0;return a+e>t?!1:(await this.ctx.storage.put("sec",Math.max(0,a+e)),!0)}async evening(e,t,a,i,n){return await this.ctx.storage.getAlarm()||await this.ctx.storage.setAlarm(Date.now()+36e5),this.kept(`a:${a} ${i} ${n}`,Date.parse(a)-Date.now()>1728e5?9e5:15e4,()=>To[e](this.env,t,{date:a,pax:i,time:n}))}async square(e,t){let a=this.sq;if(!a){let n=await this.ctx.storage.get("sqn");if(n&&Date.now()<n.end){a="";for(let o=0;o<n.n;o++)a+=await this.ctx.storage.get("sq"+o)}else{let o=await fetch((this.env.DIR_BASE||"https://raw.githubusercontent.com/madsreuther99-droid/cerino/places/")+e+".gz",{signal:AbortSignal.timeout(15e3)});if(!o.ok&&o.status!==404)throw new Error("The directory answered "+o.status);a=o.ok?await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).text():"";let s=Math.ceil(a.length/4e5);for(let c=0;c<s;c++)await this.ctx.storage.put("sq"+c,a.slice(c*4e5,(c+1)*4e5));await this.ctx.storage.put("sqn",{n:s,end:Date.now()+40*864e5})}this.sq=a}let i=this.sqw||=a.split(`
`).map(n=>{let o=n.indexOf("	"),s=n.indexOf("	",o+1),c=n.indexOf("	",s+1);return[n,+n.slice(o+1,s),+n.slice(s+1,c)]});if(!this.ix){this.ix=new Map;for(let n of i){let o=n[3]=Mu(n[0].slice(0,n[0].indexOf("	")));this.ix.get(o)?.push(n)||this.ix.set(o,[n])}}return t.map(([n,o,s,c])=>{let h=Mu(n);if(h.length<2)return null;let d=c?12:.6,p=Math.cos(o*Math.PI/180),f=l(w=>Math.hypot((w[1]-o)*111,(w[2]-s)*111*p),"dist"),m=(this.ix.get(h)||[]).map(w=>[w,f(w)]).filter(w=>w[1]<=d).sort((w,b)=>w[1]-b[1])[0]?.[0][0]||null;if(!m&&h.length>3){let w=[];for(let y of i)Math.abs(y[1]-o)*111<=d&&(c?h.length>4&&y[3].length>4&&(y[3].startsWith(h)||h.startsWith(y[3]))&&Math.min(h.length,y[3].length)/Math.max(h.length,y[3].length)>.4:K3(h,y[3]))&&f(y)<=(c?10:.3)&&w.push(y);let b=new Set(w.map(y=>y[3]));w.length&&(!c||b.size===1&&w.length<3)&&(m=w.sort((y,P)=>f(y)-f(P))[0][0])}if(!m)return null;let g=m.split("	");return{lat:+g[1],lon:+g[2],w:g[3]?"https://"+g[3]:"",t:g[4],a:g[5],k:g[6]}})}async note(e){if(!e)return(await this.ctx.storage.get("seen")||[]).filter(a=>Date.now()-a.at<18e5);let t=(await this.note()).filter(a=>a.n!==e.n||a.d!==e.d||a.p!==e.p);await this.ctx.storage.put("seen",[...t,e].slice(-300))}async saw(e){await this.ctx.storage.put("t:"+e.date+" "+e.pax,{ok:e.ok,time:e.time,at:Date.now()})}async slots(e){e.own||await this.ctx.storage.setAlarm(Date.now()+9e5);let t=await this.ctx.storage.get("t:"+e.date+" "+e.pax),a=await this.look(e);return!a.slots&&t&&Date.now()-t.at<18e5&&Math.abs(He(t.time)-He(e.time))<=90?{...a,seen:t}:a}async look(e){return e.own?d1(this.env,e):this.kept(`s:${e.date} ${e.time} ${e.pax}`,18e4,()=>d1(this.env,e))}async shelve(e){let t=await this.rawShelf();if(t&&t.l.length>9){let n=new Set(e.l.map(o=>o.name));if(t.l.filter(o=>n.has(o.name)).length<t.l.length*.5)return!1}for(let n of e.l)if(n.lat!=null){let o=C1(n.lat,n.lon);o&&(n.city||=o[0],n.cc=o[1])}let a=JSON.stringify({...e,at:Date.now()}),i=Math.ceil(a.length/4e5);for(let n=0;n<i;n++)await this.ctx.storage.put("q"+n,a.slice(n*4e5,(n+1)*4e5));return await this.ctx.storage.put("qn",i),await this.ctx.storage.getAlarm()||await this.ctx.storage.setAlarm(Date.now()+500),!0}async has(){return!!await this.ctx.storage.get("qn")}async rawShelf(){let e=await this.ctx.storage.get("qn");if(!e)return null;let t="";for(let a=0;a<e;a++)t+=await this.ctx.storage.get("q"+a);return JSON.parse(t)}async shelf(){let e=await this.rawShelf();if(!e)return null;let t=await this.ctx.storage.get("pics")||{};for(let a of e.l){let i=t[a.cid||a.name];i?.s&&(a.web||=i.s),i?.u&&(a.pic={url:i.u,s:i.p,by:i.b,at:i.a})}return e}async paint(){if(await this.tired())return;let e=await this.rawShelf(),t=await this.ctx.storage.get("pics")||{},a=e.l.filter(n=>{let o=t[n.cid||n.name];return n.city&&(!o||!o.u&&n.web&&!o.w)}),i=a.slice(0,24);i.length&&(await this.ctx.storage.setAlarm(Date.now()+3e4),await Promise.all(i.map(async n=>{let o={w:n.web?1:0};try{let s=await k1({...this.env,GOOGLE_PLACES_KEY:""},{n:1,site:n.web||"",name:n.name,city:n.city,cc:n.cc||""}),c=s.l[0];o={...o,...s.site?{s:s.site}:{},...c?{u:c.url,p:c.s,b:c.by,a:c.at}:{}}}catch{}t[n.cid||n.name]=o})),await this.ctx.storage.put("pics",t),a.length>i.length?await this.ctx.storage.setAlarm(Date.now()+50):await this.ctx.storage.deleteAlarm())}async saveMe(e,t){let a=await this.ctx.storage.get("mat")||0;if(a>t)return 0;let i=Math.max(Date.now(),a+1);await this.ctx.storage.put("mat",i);let n=await this.ctx.storage.get("mn")||0,o=Math.ceil(e.length/4e5);for(let s=0;s<o;s++)await this.ctx.storage.put("m"+s,e.slice(s*4e5,(s+1)*4e5));await this.ctx.storage.put("mn",o);for(let s=o;s<n;s++)await this.ctx.storage.delete("m"+s);return i}async loadMe(){let e=await this.ctx.storage.get("mn");if(!e)return null;let t="";for(let a=0;a<e;a++)t+=await this.ctx.storage.get("m"+a);return{t,at:await this.ctx.storage.get("mat")||1}}async gift(e){let t=(await this.ctx.storage.get("gifts")||[]).filter(a=>a.id!==e.id);t.length>=60&&t.shift(),await this.ctx.storage.put("gifts",[...t,e])}async gifts(){return await this.ctx.storage.get("gifts")||[]}async job(e){if(e===void 0){let t=await this.ctx.storage.get("job");return t&&Date.now()-t.last<33e5?t:null}e?await this.ctx.storage.put("job",e):await this.ctx.storage.delete("job")}async ownKey(){return await this.ctx.storage.get("gkey")||""}async ownKeys(){return{g:await this.ctx.storage.get("gkey")||"",s:await this.ctx.storage.get("skey")||""}}async serpUsed(){return await this.ctx.storage.get("serp"+new Date().toISOString().slice(0,7))||0}async serpCap(){return+(await this.ctx.storage.get("ai")||{}).SERP_CAP||await this.ctx.storage.get("acap")||240}async serpSync(e){let t=await fetch((this.env.SERP_BASE||"https://serpapi.com")+"/account.json?api_key="+e).then(i=>i.ok?i.json():null).catch(()=>null);if(!t||!(t.total_searches_left>=0))return null;let a=t.this_month_usage||0;return await this.ctx.storage.put({["serp"+new Date().toISOString().slice(0,7)]:a,acap:a+t.total_searches_left}),t.total_searches_left}async serpLeft(){let e="serp"+new Date().toISOString().slice(0,7),t=await this.ctx.storage.get(e)||0;return t>=await this.serpCap()?!1:(await this.ctx.storage.put(e,t+1),!0)}async setKey(e,t,a="gkey"){let i=await this.ctx.storage.get("own");return i&&i!==e?!1:(await this.ctx.storage.put({own:e,[a]:t}),!0)}async dropMe(){await this.ctx.storage.deleteAll()}async packed(e){return e&&await this.ctx.storage.put("lp",e),await this.ctx.storage.get("lp")||0}async spend(e){let t=await this.ctx.storage.get("n")||0;return t>=e?!1:(await this.ctx.storage.put("n",t+1),!0)}async cover(e,t){let a=await this.ctx.storage.get("cov");return a?.b&&a.by!==t||a?.off?!1:(await this.ctx.storage.put("cov",{b:e,by:t,rep:[]}),!0)}async gallery(e,t){if(t){let i=(await this.ctx.storage.get("gal1"))?.v||[],n=[...i,...t.filter(o=>!i.some(s=>s.url===o.url))].slice(0,30);return await this.ctx.storage.put("gal1",{v:n,end:Date.now()+40*864e5}),n}let a=await this.kept("gal1",i=>(i.length?40:6)*864e5,()=>q3(this.env,e));return a.length<5&&z(this.env,"galq").galAdd(e).catch(()=>{}),a}async galAdd(e){await this.ctx.storage.get("gd:"+e)||(await this.ctx.storage.put("gq:"+e,1),await this.ctx.storage.put("gon",1),await this.ctx.storage.getAlarm()||await this.ctx.storage.setAlarm(Date.now()+8e3))}async galState(){let e=this.env.BROWSERLESS_KEY||(await pi(this.env)).BROWSERLESS_KEY;return{p:await fetch("https://production-sfo.browserless.io/pressure?token="+e,{signal:AbortSignal.timeout(8e3)}).then(async a=>a.status+" "+M((await a.text()).replace(e,""),400)).catch(a=>"no "+M(a.message.replace(e,""),80)),wait:(await this.ctx.storage.list({prefix:"gq:"})).size,done:[...(await this.ctx.storage.list({prefix:"gd:"})).values()].reduce((a,i)=>(a[i>0?"some":"none"]++,a.pics+=Math.max(0,i),a),{some:0,none:0,pics:0}),err:await this.ctx.storage.get("gerr")||""}}async whois(e){let t=await this.kept("who6",a=>(a.v?.o2?90:/neuron|quota|4006|429|json|timeout/i.test(a.why||"")?.02:10)*864e5,async()=>{let a=await Tu(this.env,e);return{v:a.v,why:a.why}});return{v:t.v,...t.why?{why:M(t.why,160)}:{}}}async tick(e,t){let a="mt:"+new Date().toISOString().slice(0,10),i=this.mt?.k===a?this.mt.o:await this.ctx.storage.get(a)||{};i[e]=(i[e]||0)+t,i.sum=(i.sum||0)+t,this.mt={k:a,o:i},await this.ctx.storage.put(a,i)}async ticks(){return Object.fromEntries(await this.ctx.storage.list({prefix:"mt:"}))}async tired(){let e=(await z(this.env,"meter").ticks().catch(()=>({})))[new Date().toISOString().slice(0,10)];return this.env.PAID||!(e?.sum>45e3)?!1:(await this.ctx.storage.setAlarm(new Date(new Date().setUTCHours(24,20,0,0)).getTime()),!0)}async hold(e){let t=await this.ctx.storage.get("hold")||0;return e&&await this.ctx.storage.put("hold",Math.max(t,Date.now()+e)),t}async galGo(){if(await this.tired())return;let e=await z(this.env,"windows").hold();if(e>Date.now()){await this.ctx.storage.setAlarm(e+5e3);return}let t=[...(await this.ctx.storage.list({prefix:"gq:",limit:10})).keys()].map(s=>s.slice(3));if(!t.length){await this.ctx.storage.delete("gon");return}let a="gn:"+new Date().toISOString().slice(0,10),i=await this.ctx.storage.get(a)||0,n=this.env.BROWSERLESS_KEY||(await pi(this.env)).BROWSERLESS_KEY;if(!n||i>=30){await this.ctx.storage.setAlarm(new Date(new Date().setUTCHours(24,6,0,0)).getTime());return}await this.ctx.storage.put(a,i+1),await this.ctx.storage.setAlarm(Date.now()+75e3);let o;try{let{default:s}=await Promise.resolve().then(()=>(ci(),li));o=await s.connect({browserWSEndpoint:"wss://production-sfo.browserless.io?token="+n}),await Promise.all([1,2,3,4,5].map(async()=>{for(let c;c=t.shift();){let h=-1,d=await o.newPage();try{await d.setViewport({width:1e3,height:1400});let p=await d.goto(c,{waitUntil:"domcontentloaded",timeout:12e3}).catch(f=>{if(!/timeout/i.test(f.message))throw f;return null});if(!p||![401,403,429,451].includes(p.status())){let f=await d.evaluate(async()=>{for(let w=0;w<7;w++)scrollBy(0,1100),await new Promise(b=>setTimeout(b,450));let u=new Set,m=[],g=l((w,b,y)=>{try{w=new URL(w,location.href).href}catch{return}!/^https:/.test(w)||w.length>700||u.has(w)||/logo|icon|sprite|avatar|\.svg|pixel|badge|flag/i.test(w)||b<480||y<300||b/y>2.8||(u.add(w),m.push(w))},"put");for(let w of document.images)g(w.currentSrc||w.src,w.naturalWidth,w.naturalHeight);for(let w of document.querySelectorAll("div,section,a,figure,span,li")){let b=getComputedStyle(w).backgroundImage.match(/url\("?([^")]+)/);if(b){let y=w.getBoundingClientRect();g(b[1],y.width*1.6,y.height*1.6)}}return m.slice(0,30)});h=f.length,f.length&&await z(this.env,"gal|"+c).gallery(c,f.map(u=>({url:u,at:c})))}}catch(p){await this.ctx.storage.put("gerr",M(p.message.replace(n,""),120))}finally{await d.close().catch(()=>{})}await this.ctx.storage.put("gd:"+c,h),await this.ctx.storage.delete("gq:"+c)}}))}catch(s){await this.ctx.storage.put("gerr",M(String(s.message||s).replace(n,""),120))}finally{await o?.close().catch(()=>{})}await this.ctx.storage.setAlarm(Date.now()+3e3)}async face(e,t,a){return this.kept("face1",i=>(i?30:10)*864e5,()=>$3(this.env,e,t,a))}async hasCover(){return!!(await this.ctx.storage.get("cov"))?.b}async getCover(){return(await this.ctx.storage.get("cov"))?.b||null}async report(e){let t=await this.ctx.storage.get("cov");!t?.b||t.rep.includes(e)||(t.rep.push(e),await this.ctx.storage.put("cov",t.rep.length>2?{off:1}:t))}async link(e,t){let a=await this.ctx.storage.get("og");return a?.v?.url&&Date.now()<a.end?a.v:this.kept("og8",i=>(i?30:3)*864e5,()=>Z3(this.env,e,t))}async pick(e){let t=await this.ctx.storage.get("og8");if(t?.v&&!e){let n=(t.no||0)+1;return this.ctx.storage.put("og8",n>1?{v:null,end:Date.now()+30*864e5}:{...t,no:n})}if(!t?.v||![t.v.url,...t.v.alt||[]].includes(e))return;let{alt:a,...i}=t.v;await this.ctx.storage.put("og8",{v:{...i,url:e},end:Date.now()+40*864e5})}async guess(e,t,a){return this.kept("gs",i=>(i?60:14)*864e5,()=>Q3(this.env,e,t,a))}async line(e){let t={},a=Date.now();for(let s=0;s<e.length;s+=100){let c=await this.ctx.storage.get(e.slice(s,s+100).map(h=>"f:"+h));for(let[h,d]of c)t[h.slice(2)]=d}let i={},n=0;for(let s of e){let c=t[s];(c===void 0||c.t<a-(c.v?60:12)*864e5)&&(i["w:"+s]=1,n++)}let o=Object.keys(i);for(let s=0;s<o.length;s+=100)await this.ctx.storage.put(Object.fromEntries(o.slice(s,s+100).map(c=>[c,1])));return n&&await this.ctx.storage.put("feed",1),n&&!await this.ctx.storage.getAlarm()&&await this.ctx.storage.setAlarm(Date.now()+1e3),{f:Object.fromEntries(Object.entries(t).filter(([,s])=>s.v).map(([s,c])=>[s,{...c.v,...c.b?{b:1}:{}}])),wait:n}}async feed(){if(await this.tired())return;let e="n:"+new Date().toISOString().slice(0,10),t=await this.ctx.storage.get(e)||0,a=[...(await this.ctx.storage.list({prefix:"w:",limit:5})).keys()].map(n=>n.slice(2));if(!a.length){await this.ctx.storage.delete("feed");return}if(t>3e3){await this.ctx.storage.setAlarm(new Date(new Date().setUTCHours(24,4,0,0)).getTime());return}await this.ctx.storage.setAlarm(Date.now()+9e4),await Promise.all(a.map(async n=>{let{v:o,why:s,used:c}=await Tu(this.env,n);if(t+=c,/neuron|quota|4006|limit/i.test(s)){t=9999;return}await this.ctx.storage.put("f:"+n,{v:o,t:Date.now(),...s?{why:s}:{}}),await this.ctx.storage.delete("w:"+n)})),await this.ctx.storage.put(e,t),await this.ctx.storage.setAlarm(Date.now()+1500)}async shift(e){let t=Date.now(),a=await this.ctx.storage.list({prefix:"f:"}),i=[],n=0;for(let[s,c]of a){if(c.b||c.no||(n++,t-(c.l||0)<9e5))continue;let h=c.v||{};i.push([(h.dishes?2:0)+(h.chef?1:0)+(c.why?.5:0),s,c])}i.sort((s,c)=>s[0]-c[0]);let o=[];for(let[,s,c]of i.slice(0,e)){if(await this.ctx.storage.put(s,{...c,l:t}),c.why==="no page"){let h=await fetch(s.slice(2),{headers:{accept:"text/html","user-agent":"Cerino (link preview; +https://github.com/madsreuther99-droid/cerino)"},signal:AbortSignal.timeout(6e3)}).then(d=>d.status,()=>0);if([401,403,429,451].includes(h)){await this.ctx.storage.put(s,{...c,no:1});continue}}o.push(s.slice(2))}return{l:o,left:n}}async shiftIn(e,t,a){let i="f:"+e,n=await this.ctx.storage.get(i);if(!n)return;let o={...t||{}},s=n.v||{};for(let p in s)s[p]!=null&&!(p==="dishes"&&(o.dishes?.length||0)>s.dishes.length)&&(o[p]=s[p]);let{l:c,why:h,...d}=n;await this.ctx.storage.put(i,{...d,v:Object.keys(o).length?o:null,t:Date.now(),b:1,...a?{no:1}:{}})}async chefs(e){let t=await this.ctx.storage.list({prefix:"f:"}),a=[];for(let[i,n]of t)for(let o of[n.v?.chef,...n.v?.team||[]])o?.src&&o.name&&a.push({web:i.slice(2),src:o.src,name:o.name});return a.slice(e*40-40,e*40)}async feedState(){let e="n:"+new Date().toISOString().slice(0,10),t=await this.ctx.storage.list({prefix:"f:"}),a=[...t.values()],i={};for(let o of a)o.why&&(i[o.why]=(i[o.why]||0)+1);let n=l(o=>a.filter(s=>s.v?.[o]).length,"c");return{wait:(await this.ctx.storage.list({prefix:"w:"})).size,done:a.length,neurons:await this.ctx.storage.get(e)||0,byBrowser:a.filter(o=>o.b).length,refused:a.filter(o=>o.no).length,chef:n("chef"),dishes:n("dishes"),price:n("price"),press:n("press"),terrace:n("terrace"),priv:n("priv"),hours:n("hours"),why:i}}async bk(e){let t=this.ctx.storage,a=await t.get("bj");return e?a||(await t.put({bj:{k:"run",at:Date.now()},bo:e}),await t.setAlarm(Date.now()+20),{k:"run"}):a?.k==="run"&&Date.now()-a.at>15e4?{...a,k:a.sent?"unsure":"link"}:a||null}async bkGo(){let e=this.ctx.storage,t=await e.get("bo"),a=await e.get("bj")||{};if(!t){if(Date.now()-a.at>35e5)return e.deleteAll();await e.setAlarm(Date.now()+36e5);return}await e.delete("bo"),await z(this.env,"windows").hold(9e4).catch(()=>{}),await e.setAlarm(Date.now()+36e5);let i,n,o=[],s=t.url;try{if(Pa.test(new URL(s).hostname))n={k:"no"};else{let{default:c}=await Promise.resolve().then(()=>(ci(),li)),h=this.env.BROWSERLESS_KEY||(await pi(this.env)).BROWSERLESS_KEY;i=h?await c.connect({browserWSEndpoint:"wss://production-sfo.browserless.io?token="+h}):await c.launch(this.env.BROWSER);let d=await i.newPage();await d.setViewport({width:900,height:1200}),n=await q1({page:d,o:t,dry:t.dry,ask:l(p=>z(this.env,"brain").turn(p),"ask"),log:l(p=>o.push(String(p).slice(0,120)),"log"),sent:l(async()=>(await e.put("bj",{...a,sent:1}),!0),"sent"),...Ga(s)?{reach:l(async()=>{let p=await f1(d,s,t);return p.k==="ok"&&p.by!=="dom"&&await Vu(d,t,()=>!1),p},"reach")}:{}})}}catch(c){n={k:(await e.get("bj"))?.sent?"unsure":"link",why:M(String(c.message||c).replace(/token=[^&\s]+/g,""),120)}}finally{await i?.close().catch(()=>{})}await e.put("bj",{at:a.at,...n,u:s,...t.dry?{logs:o}:{}})}async rem(e){let t=this.ctx.storage;await t.put("rem",e),e.l.length?await t.setAlarm(e.l[0].at):await t.deleteAll()}async remGo(e){let t=Date.now()+5e3,a=e.l.filter(n=>n.at<=t),i=e.l.filter(n=>n.at>t);i.length?(await this.ctx.storage.put("rem",{...e,l:i}),await this.ctx.storage.setAlarm(i[0].at)):await this.ctx.storage.deleteAll();for(let n of a)n.at>t-36e5&&await di(this.env,e.topic,{title:n.title,body:n.body,url:n.url}).catch(()=>{})}async alarm(){let e=await this.ctx.storage.get("rem");if(e)return this.remGo(e);if(await this.ctx.storage.get("bj"))return this.bkGo();if(await this.ctx.storage.get("gon"))return this.galGo();let t=await this.ctx.storage.get("gf");if(t)return this.fillGo(t);if(await this.ctx.storage.get("sj"))return this.ctx.storage.delete("sj");let i=await this.ctx.storage.get("rj");if(i)return this.roundGo(i);if(await this.ctx.storage.get("feed"))return this.feed();if(await this.ctx.storage.get("qn"))return this.paint();let n=new Map([...await this.ctx.storage.list({prefix:"s:"}),...await this.ctx.storage.list({prefix:"a:"})]),o=[...n].filter(([,s])=>s.end<Date.now()).map(([s])=>s);for(let s=0;s<o.length;s+=100)await this.ctx.storage.delete(o.slice(s,s+100));o.length<n.size&&await this.ctx.storage.setAlarm(Date.now()+9e5)}},Vu=l(async(r,e,t)=>{let a=l(i=>r.evaluate((n,o)=>{let s=/^(\d{1,2})[:.h](\d{2})\s*([ap])?\.?m?\.?$/i,c=[...document.querySelectorAll("button")],h=c.filter(f=>f.children.length>1&&!f.disabled&&!f.closest("[role=grid]")&&!s.test(f.textContent.trim())).pop();if(!h)return null;if(n)return h.click(),0;let d=document.querySelector("[role=gridcell][aria-selected=true],[role=gridcell][selected]");if(!d||+d.textContent.trim()!==o)return null;let p=c.filter(f=>!f.disabled&&f.getAttribute("aria-disabled")!=="true").map(f=>s.exec(f.textContent.trim())).filter(Boolean).map(f=>String(f[3]?+f[1]%12+(/p/i.test(f[3])?12:0):+f[1]).padStart(2,"0")+":"+f[2]);return{t:p,dbg:p.length?"":c.slice(0,14).map(f=>(f.disabled?"!":"")+f.children.length+f.textContent.trim().slice(0,12)).join("|")}},i,+e.date.slice(8)),"f");try{for(let n=0;n<40&&await a(1)===null;n++){if(t())return null;await new Promise(o=>setTimeout(o,200))}let i=null;for(let n=0;n<18;n++){if(await new Promise(o=>setTimeout(o,250)),t())return null;if(i=await a(0),i?.t.length)return i}return i}catch{return null}},"zcDom"),f1=l(async(r,e,t)=>{let a=null,i=0,n="",o=null,s=[],c=l(async d=>{try{if(/getAvailabilit/.test(d.url())&&(s.push(d.url().replace(/^https?:\/\/[^/]+/,"").slice(0,90)+" "+d.status()),/getAvailabilities(\?|$)/.test(d.url())&&(i=d.status(),d.ok()))){let p=await d.json();Array.isArray(p)&&p.some(f=>f.date===t.date&&(f.shifts||[]).some(u=>Array.isArray(u.shift_slots)))?a=p:n=JSON.stringify(p).slice(0,300)}}catch{}},"on");r.on("response",c);try{await r.goto(e,{waitUntil:"domcontentloaded",timeout:14e3}),!a&&i<400&&(o=await Vu(r,t,()=>a))}finally{r.off("response",c)}if([401,403,429].includes(i))return{k:"no",why:"zenchef "+i,stop:1};if(!a&&o)return{k:"ok",sure:1,by:"dom",dbg:o.dbg,times:[...new Set(o.t)].sort()};if(!a)return{k:"late",why:"zc "+s.slice(0,4).join(" | ")+" "+n};let h=new Date(Date.now()+36e5).toISOString().slice(0,19).replace("T"," ");return{k:"ok",sure:1,times:[...new Set(a.filter(d=>d.date===t.date).flatMap(d=>d.shifts||[]).filter(d=>!d.closed&&!d.marked_as_full).flatMap(d=>d.shift_slots||[]).filter(d=>!d.closed&&!d.marked_as_full&&d.possible_guests?.includes(t.pax)&&!(d.bookable_to<h)).map(d=>d.name))].sort()}},"zcRead"),Tu=l(async(r,e)=>{let t=0,a=null,i="";try{let n=await Ct(r,e,9e3);if(n){let o=String(n.u),s=(await Promise.all(z1(n.t,o).map(p=>Ct(r,p,8e3).catch(()=>null)))).filter(Boolean),c=[n,...s].map(p=>({u:String(p.u),t:_1(p.t)})),h=I1(c),d=Object.assign({},...[n,...s].reverse().map(p=>B1(p.t)));if(h.length>200){let p={max:1800},f=await on(r,[{role:"system",content:j1},{role:"user",content:h}],p);t+=p.n||25;let u=null;try{u=JSON.parse(String(f).replace(/<think>[\s\S]*?<\/think>/g,"").match(/\{[\s\S]*\}/)[0])}catch{i="json"}Object.assign(d,{...D1(u,c.filter(m=>h.includes(" "+m.u+`
`)),c.map(m=>m.t).join(`
`)),...d})}Object.keys(d).length&&(a={...d,u:o})}else i="no page"}catch(n){i=M(n.message,90)}return{v:a,why:i,used:t}},"readFacts"),F3=l(async r=>{try{let e=await fetch("https://production-sfo.browserless.io/?token="+r,{headers:{upgrade:"websocket"},signal:AbortSignal.timeout(6e3)});return e.webSocket?(e.webSocket.accept(),e.webSocket.close(),"open"):M(e.status+" "+(await e.text()).replaceAll(r,""),200)}catch(e){return M("x "+String(e.message).replaceAll(r,""),90)}},"blWhy"),H3=l(async r=>{try{let e=await r.createCDPSession();await e.send("Network.enable"),await e.send("Network.setBlockedURLs",{urls:["*.png*","*.jpg*","*.jpeg*","*.webp*","*.avif*","*.gif*","*.mp4*","*.webm*","*.woff*","*.ttf*","*google-analytics*","*googletagmanager*","*facebook.net*","*hotjar*","*doubleclick*"]})}catch{}},"light"),Ga=l(r=>/^https:\/\/bookings\.zenchef\.com\//.test(r),"isZc"),xo=l(async(r,e,t,a)=>{let i=e.name&&await z(r,"gtok|"+Ue(e.name+" "+e.city)).dir().catch(()=>"");if(i)return Ua({p:"zenchef",id:i},e);let n=M1(await z(r,"book|"+e.web).book(e.web,1),M(e.name,120),M(e.city,80)+" "+M(e.ar,60)),o=(n.k==="none"?"":Ua(n,{web2:e.web,date:e.date,time:e.time,pax:e.pax})||e.web).replace(/(&quot;|%22|").*$/,"");if(!t&&w1.includes(n.p)&&n.id)return"!";if(!o||!/^https:/.test(o)||Pa.test(new URL(o).hostname)&&!(a&&Do.test(new URL(o).hostname)))return"";if(n.k==="unread"){let s=await fetch(e.web,{headers:{accept:"text/html","user-agent":"Cerino (link preview; +https://github.com/madsreuther99-droid/cerino)"},signal:AbortSignal.timeout(6e3)}).then(c=>c.status,()=>0);if([401,403,429,451].includes(s))return""}return o},"askUrl"),fi=l(r=>btoa(String.fromCharCode(...new Uint8Array(r))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,""),"b64"),G3=/^https:\/\/(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([\w-]+\.)*push\.apple\.com|([\w-]+\.)*notify\.windows\.com)\//,Au=class extends Sa{static{l(this,"Inbox")}async on(e){await this.ctx.storage.put("e",e)}async send(e){let t=await this.ctx.storage.get("l")||[];t.push(e),await this.ctx.storage.put("l",t.slice(-10));let a=await this.ctx.storage.get("e");if(!a)return!1;let{jwk:i,pub:n}=await this.env.DIRECTORY.get(this.env.DIRECTORY.idFromName("top")).keys(),o=l(p=>fi(new TextEncoder().encode(JSON.stringify(p))),"j"),s=o({typ:"JWT",alg:"ES256"})+"."+o({aud:new URL(a).origin,exp:Math.floor(Date.now()/1e3)+43200,sub:"https://github.com"}),c=await crypto.subtle.importKey("jwk",i,{name:"ECDSA",namedCurve:"P-256"},!1,["sign"]),h=fi(await crypto.subtle.sign({name:"ECDSA",hash:"SHA-256"},c,new TextEncoder().encode(s))),d=await fetch(a,{method:"POST",headers:{ttl:"86400",urgency:"high",authorization:`vapid t=${s}.${h}, k=${n}`}});return(d.status===404||d.status===410)&&await this.ctx.storage.delete("e"),d.ok}async take(){let e=await this.ctx.storage.get("l")||[];return await this.ctx.storage.delete("l"),e}},di=l((r,e,t)=>r.INBOX.get(r.INBOX.idFromName(e)).send(t),"tell"),xu=l(r=>+r.slice(0,2)*60+ +r.slice(3),"min"),Lu=class extends Sa{static{l(this,"Plan")}async make(e){await this.ctx.storage.put("p",e),await this.ctx.storage.setAlarm(Date.now()+60*864e5)}async read(){let e=await this.ctx.storage.get("p");if(!e)return null;let t=await this.ctx.storage.list({prefix:"v:"});return{...e,votes:[...t.values()]}}async vote(e,t,a){let i=await this.ctx.storage.get("p");if(!i)return null;let n=await this.ctx.storage.list({prefix:"v:"}),o="v:"+e;return!n.has(o)&&n.size>=40?null:(await this.ctx.storage.put(o,{name:t,yes:a.filter(s=>s<i.places.length)}),this.read())}async alarm(){await this.ctx.storage.deleteAll()}},_u=class extends Sa{static{l(this,"Watch")}async start(e){return await this.ctx.storage.put("o",e),this.alarm()}async stop(){await this.ctx.storage.deleteAlarm(),await this.ctx.storage.deleteAll()}async alarm(){let e=await this.ctx.storage.get("o");if(!e)return"stop";if(Date.now()>e.until)return await this.ctx.storage.deleteAll(),"over";try{let t=await z(this.env,Ue(e.q)).slots(e);t.token&&(e.token=t.token);let a=(t.slots||[]).find(i=>Math.abs(xu(i.time)-xu(e.time))<=60);if(a)return await di(this.env,e.topic,{title:"Free table",body:`${e.name} has a table for ${e.pax} at ${a.time}`,url:a.link||"/"}),await this.ctx.storage.deleteAll(),"fundet"}catch(t){console.log("watch",t.message)}return e.n=(e.n||0)+1,await this.ctx.storage.put("o",e),await this.ctx.storage.setAlarm(Date.now()+30*6e4),"venter"}},W3="https://www.googleapis.com/auth/dataportability.saved.collections",zu="https://dataportability.googleapis.com/v1/",ka=864e5,Fe=l(r=>(r.headers.get("cookie")||"").match(/(?:^|; )gi=([\w-]{36})/)?.[1],"sidOf"),be=l((r,e)=>r.IMPORT.get(r.IMPORT.idFromName(e)),"acc");for(let r of["known","slots","spend","roundGo","galGo","feed","paint","look","agent","gallery","gl","whois","fillGo","bkGo","askU","evening","link","guess","face","know","turn","skyline"]){let e=Ao.prototype[r];e&&(Ao.prototype[r]=async function(...t){let a=Date.now();try{return await e.apply(this,t)}finally{let i=Math.round((Date.now()-a)/1e3);i>0&&this.ctx.waitUntil(z(this.env,"meter").tick(r,i).catch(()=>{}))}})}var Bu=class extends Sa{static{l(this,"Import")}async put(e){await this.ctx.storage.put("o",{...await this.read(),...e}),await this.ctx.storage.setAlarm(Date.now()+400*ka)}async read(){return this.ctx.storage.get("o")}async touch(){if(!(await this.read())?.who)return!1;let t=await this.ctx.storage.getAlarm();return(!t||t<Date.now()+398*ka)&&await this.ctx.storage.setAlarm(Date.now()+400*ka),!0}async drop(){await this.ctx.storage.deleteAlarm(),await this.ctx.storage.deleteAll()}async pack(e,t){let a=Math.ceil(e.length/4e5);for(let i=0;i<a;i++)await this.ctx.storage.put("p"+i,e.slice(i*4e5,(i+1)*4e5));await this.ctx.storage.put("m",{n:a,sid:t,until:Date.now()+36e5}),await this.ctx.storage.setAlarm(Date.now()+36e5)}async unpack(){let e=await this.ctx.storage.get("m");if(!e||Date.now()>e.until)return null;let t="";for(let a=0;a<e.n;a++)t+=await this.ctx.storage.get("p"+a);return await this.drop(),{t,sid:e.sid}}async alarm(){await this.ctx.storage.deleteAll()}},U3=l(async(r,e,t,a)=>{if(!e.GOOGLE_CLIENT_ID)return v({error:"Google login is not set up on this server yet"},503);let i=!e.GOOGLE_CLIENT_SECRET,n=t.origin+"/api/google/callback",o=Fe(r),s=e.GOOGLE_BASE,c=l((g,w)=>new Response(null,{status:302,headers:{location:g,...w!==void 0?{"set-cookie":`gi=${w}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=${w?400*86400:0}${t.protocol==="https:"?"; Secure":""}`}:{}}}),"go"),h=l(g=>fetch((s||"https://oauth2.googleapis.com")+"/token",{method:"POST",body:new URLSearchParams({client_id:e.GOOGLE_CLIENT_ID,client_secret:e.GOOGLE_CLIENT_SECRET,...g})}).then(w=>w.json()),"token"),d=l(async g=>(await fetch((s?s+"/v1/":zu)+"portabilityArchive:initiate",{method:"POST",headers:{authorization:"Bearer "+g,"content-type":"application/json"},body:JSON.stringify({resources:["saved.collections"]})})).json(),"pack"),p=(r.headers.get("cookie")||"").match(/(?:^|; )ga=([\w-]{43})/)?.[1],f=t.searchParams.get("to");if(a==="google/app"){let g=/^google[a-z-]{0,12}$/.test(f||"")?f:"google-nej";if(!p)return c("/#"+g);let w=g==="google-nej"||!o?"":crypto.randomUUID();return w&&await z(e,"ticket|"+w).ticket({sid:o,h:p}),new Response(null,{status:302,headers:{location:`cerino://in?to=${g}&c=${w}`,"set-cookie":"ga=; Path=/api; Max-Age=0"}})}if(a==="google/redeem"){let g=t.searchParams.get("c")||"",w=t.searchParams.get("v")||"";if(r.headers.get("x-cerino-app")!=="1"||!/^[\w-]{36}$/.test(g)||!/^[\w-]{43,90}$/.test(w))return c("/#google-nej");let b=await z(e,"ticket|"+g).ticket(),y=fi(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(w)));return b&&b.h===y?c("/#"+(/^google[a-z-]{0,12}$/.test(f||"")?f:"google-in"),b.sid):c("/#google-nej")}if(a==="google/start"&&/^[\w-]{43}$/.test(t.searchParams.get("app")||"")){let g=t.searchParams.get("app"),w=new URL(t);return w.searchParams.delete("app"),new Response(null,{status:302,headers:{location:w.pathname+w.search,"set-cookie":`ga=${g}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=900${t.protocol==="https:"?"; Secure":""}`}})}if(a==="google/start"){let g=i&&o&&t.searchParams.has("quiet"),w=i&&o&&t.searchParams.has("places"),b=g||w?o:crypto.randomUUID();return i&&o&&!g&&!w&&await be(e,o).touch().catch(()=>!1)?c(p?"/api/google/app?to=google-in":"/#google-in",o):c(i&&!g&&!w?"https://accounts.google.com/o/oauth2/v2/auth?"+new URLSearchParams({client_id:e.GOOGLE_CLIENT_ID,redirect_uri:n,scope:"openid email",state:b+".w",response_type:"token"}):"https://accounts.google.com/o/oauth2/v2/auth?"+new URLSearchParams({client_id:e.GOOGLE_CLIENT_ID,redirect_uri:n,scope:W3,state:b+(g?".q":""),...i?{response_type:"token",...g?{prompt:"none"}:{}}:{response_type:"code",access_type:"offline",prompt:"consent"}}),b)}if(a==="google/callback"&&i)return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Cerino</title><script>
const h = new URLSearchParams(location.hash.slice(1)), s = h.get('state') || '', q = s.endsWith('.q'), w = s.endsWith('.w'), no = q ? '/api/google/app?to=google-later' : '/api/google/app?to=google-nej';
history.replaceState(null, '', location.pathname);
if (!h.get('access_token')) location.replace(no); else if (w) fetch('/api/google/who', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: h.get('access_token'), state: s }) }).then(r => location.replace(r.ok ? '/api/google/app?to=google-in' : no), () => location.replace(no)); else fetch('/api/google/token', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: h.get('access_token'), state: s }) }).then(r => location.replace(r.ok ? (q ? '/api/google/app?to=google-quiet' : '/api/google/app?to=google') : r.status === 429 && !q ? '/api/google/app?to=google-day' : no), () => location.replace(no));
<\/script>`,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","referrer-policy":"no-referrer"}});if(a==="google/who"&&i&&r.method==="POST"){let g=await r.json();if(!o||g.state!==o+".w"||!/^[\w.~+/=-]{20,3000}$/.test(g.token||""))return v({error:"Continue with Google again"},401);let w=await(await fetch((s||"https://oauth2.googleapis.com")+"/tokeninfo?access_token="+encodeURIComponent(g.token))).json().catch(()=>({}));if(w.aud!==e.GOOGLE_CLIENT_ID)return v({error:"Continue with Google again"},401);let b=w.sub;if(b||(b=(await(await fetch(s?s+"/userinfo":"https://openidconnect.googleapis.com/v1/userinfo",{headers:{authorization:"Bearer "+g.token}})).json().catch(()=>({}))).sub),!/^\w{3,60}$/.test(b||""))return v({error:"Continue with Google again"},401);let y=fi(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("cerino|"+b))).replace(/\W/g,"").slice(0,40),P=await z(e,"me|"+y).job(),E=w.email&&String(w.email_verified)==="true"?await Wu(w.email):"";return await be(e,o).put({who:y,...E?{mh:E}:{},...P||{}}),v({ok:1})}if(a==="google/token"&&i&&r.method==="POST"){let g=await r.json();if(!o||M(g.state,60).replace(/\.q$/,"")!==o||!/^[\w.~+/=-]{20,3000}$/.test(g.token||""))return v({error:"Continue with Google again"},401);let w=await d(g.token);if(!w.archiveJobId)return console.log("google",w.error?.status,w.error?.message),v({error:"Google did not start the export"},w.error?.code===429||/EXHAUSTED|ALREADY|PRECONDITION/.test(w.error?.status||"")?429:502);let b=(await be(e,o).read())?.who;b&&await z(e,"me|"+b).packed(Date.now());let y={token:g.token,refresh:null,timed:w.accessType==="ACCESS_TYPE_TIME_BASED",job:w.archiveJobId,last:Date.now()};return await be(e,o).put(y),b&&await z(e,"me|"+b).job(y),v({ok:1})}if(a==="google/callback"){if(!o||t.searchParams.get("state")!==o||!t.searchParams.get("code"))return c("/#google-nej","");let g=await h({code:t.searchParams.get("code"),redirect_uri:n,grant_type:"authorization_code"});if(!g.access_token)return c("/#google-nej","");let w=await d(g.access_token);return w.archiveJobId?(await be(e,o).put({token:g.access_token,refresh:w.accessType==="ACCESS_TYPE_TIME_BASED"&&g.refresh_token||null,job:w.archiveJobId,last:Date.now()}),c("/#google")):(console.log("google",w.error?.message),c("/#google-nej",""))}let u=o&&be(e,o),m=u&&await u.read();if(!m)return v({error:"Continue with Google again"},401);if(a==="google/out"&&r.method==="POST")return await fetch((s||"https://oauth2.googleapis.com")+"/revoke",{method:"POST",body:new URLSearchParams({token:m.refresh||m.token})}).catch(()=>{}),m.who&&t.searchParams.has("all")&&await z(e,"me|"+m.who).dropMe(),await u.drop(),new Response(null,{status:204,headers:{"set-cookie":"gi=; Path=/api; Max-Age=0"}});if(a==="google/again"&&r.method==="POST"){if(m.job)return v({state:"waiting"});if(m.who&&i)return v({state:Date.now()-await z(e,"me|"+m.who).packed()<ka?"fresh":"login"});if(!m.refresh&&!m.timed)return v({state:"once"});if(Date.now()-m.last<ka)return v({state:"fresh"});if(!m.refresh)return v({state:"login"});let g=await h({refresh_token:m.refresh,grant_type:"refresh_token"});if(!g.access_token)return await u.put({refresh:null}),v({state:"once"});let w=await d(g.access_token);return await u.put({last:Date.now(),...w.archiveJobId?{token:g.access_token,job:w.archiveJobId}:{}}),v({state:w.archiveJobId?"waiting":"fresh"})}if(a==="google/status"){if(!m.job)return v({state:"idle"});let g=await(await fetch(`${s?s+"/v1/":zu}archiveJobs/${encodeURIComponent(m.job)}/portabilityArchiveState`,{headers:{authorization:"Bearer "+m.token}})).json();if(g.state==="IN_PROGRESS")return v({state:"waiting"});if(g.state!=="COMPLETE"||!g.urls?.length)return await u.put({job:null}),v({error:"Google could not pack your places. Try again."},502);let w=await fetch(g.urls[0]);if(!w.ok)return v({error:"The file from Google could not be fetched"},502);let b=await w.arrayBuffer();return await u.put({job:null,token:m.timed?m.token:null}),m.who&&await z(e,"me|"+m.who).job(null),!m.refresh&&!m.timed&&await fetch((s||"https://oauth2.googleapis.com")+"/revoke",{method:"POST",body:new URLSearchParams({token:m.token})}).catch(()=>{}),new Response(b,{headers:{"content-type":"application/zip","cache-control":"no-store"}})}return v({error:"Not found"},404)},"google"),Eo=l((r,e,t,a)=>fetch((r.PLACES_BASE||"https://places.googleapis.com")+"/v1/"+e,{method:a?"POST":"GET",headers:{"x-goog-api-key":r.GOOGLE_PLACES_KEY,...t?{"x-goog-fieldmask":t}:{},...a?{"content-type":"application/json"}:{}},body:a&&JSON.stringify(a)}).then(async i=>i.ok?i.json():Promise.reject(new Error("Google photos answered "+i.status))),"gp"),ke=l(r=>String(r||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/ø/g,"o").replace(/æ/g,"ae").replace(/ß/g,"ss"),"flat"),an=null,V3=l(async(r,e)=>{try{let[t,a,i]=(e.headers.get("authorization")||"").replace(/^Bearer /,"").split("."),n=l(d=>Uint8Array.from(atob(d.replace(/-/g,"+").replace(/_/g,"/")),p=>p.charCodeAt(0)),"b"),o=JSON.parse(new TextDecoder().decode(n(t))),s=JSON.parse(new TextDecoder().decode(n(a)));if(o.alg!=="RS256"||s.iss!=="https://token.actions.githubusercontent.com"||s.aud!=="cerino"||s.repository!==(r.REPO||"madsreuther99-droid/cerino")||s.ref!=="refs/heads/main"||!["schedule","workflow_dispatch","push"].includes(s.event_name)||!(s.exp*1e3>Date.now()))return!1;(!an||Date.now()-an.t>36e5||!an.k.some(d=>d.kid===o.kid))&&(an={t:Date.now(),k:(await(await fetch(r.OIDC_JWKS||"https://token.actions.githubusercontent.com/.well-known/jwks")).json()).keys});let c=an.k.find(d=>d.kid===o.kid);if(!c)return!1;let h=await crypto.subtle.importKey("jwk",{kty:"RSA",n:c.n,e:c.e,alg:"RS256",ext:!0},{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},!1,["verify"]);return await crypto.subtle.verify("RSASSA-PKCS1-v1_5",h,n(i),new TextEncoder().encode(t+"."+a))}catch{return!1}},"fromRepo"),Ct=l(async(r,e,t=6e3,a=7e5)=>{let i=new URL(e);if(i.protocol!=="https:"||!/\.[a-z]{2,}$/i.test(i.hostname)||/^(www\.)?(google|facebook|instagram|tripadvisor)\./.test(i.hostname))return null;let n=await fetch(r.SITE_BASE||i.href,{headers:{accept:"text/html","user-agent":"Cerino (link preview; +https://github.com/madsreuther99-droid/cerino)"},signal:AbortSignal.timeout(t)});return!n.ok||!/html/.test(n.headers.get("content-type")||"html")?null:{u:r.SITE_BASE?i:new URL(n.url||i.href),t:(await n.text()).slice(0,a)}},"page"),q3=l(async(r,e)=>{let t=await Ct(r,e,8e3,2e6).catch(()=>null);if(!t)return[];let a=new Map;for(let h of t.t.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]{0,200}?)<\/a>/gi))try{let d=new URL(h[1].replace(/&amp;/g,"&"),t.u.href);if(d.hash="",d.hostname.replace(/^www\./,"")!==t.u.hostname.replace(/^www\./,"")||d.href===t.u.href||/\.(pdf|jpe?g|png|webp|zip)$/i.test(d.pathname))continue;let p=ke(decodeURIComponent(d.pathname)+" "+h[2].replace(/<[^>]+>/g," ")),f=/galler|galeri|photo|foto|billed|bilder|images/.test(p)?3:/food|menu|carte|cuisine|mad\b|dish|kitchen|cocina|cucina|drinks|bar\b/.test(p)?2:/restaurant|about|om-os|maison|space|room|interior|event/.test(p)?1:0;f&&!/privacy|cookie|career|job|login|cart/.test(p)&&a.set(d.href,Math.max(f,a.get(d.href)||0))}catch{}let i=[t,...(await Promise.all([...a].sort((h,d)=>d[1]-h[1]).slice(0,5).map(([h])=>Ct(r,h,8e3,2e6).catch(()=>null)))).filter(Boolean)],n=new Map,o=l(h=>{try{return new URL(h).pathname.replace(/-\d{2,4}x\d{2,4}(?=\.\w+$)/,"").replace(/[-_](scaled|large|medium|small)(?=\.\w+$)/,"").toLowerCase()}catch{return h}},"stem");for(let h of i)for(let d of P1(h,40)){let p=o(d.url),f=n.get(p);d.s>-1&&(!f||d.s>f.s)&&n.set(p,{...d,at:h.u.href})}let s=[...n.values()].sort((h,d)=>d.s-h.s).slice(0,38);return(await Promise.all(s.map(async h=>await qu(h)?{url:h.url,at:h.at}:null))).filter(Boolean).slice(0,30)},"galOf"),$3=l(async(r,e,t,a)=>{let i=ke(a).split(/[^a-z]+/).filter(s=>s.length>1),n=i[i.length-1];if(i.length<2)return null;let o=l(s=>{try{return new URL(s).hostname.replace(/^www\./,"")}catch{return""}},"h");if(o(t)&&o(t)===o(e)){let s=await Ct(r,t,8e3,15e5).catch(()=>null);if(s){let c=l(p=>{try{let f=new URL(String(p).replace(/&amp;/g,"&"),s.u.href);return f.protocol==="http:"&&(f.protocol="https:"),f.protocol==="https:"&&f.href.length<700&&!/logo|icon|sprite|\.svg/i.test(f.pathname)?f.href:""}catch{return""}},"abs"),h=l(p=>{let f=ke(p).replace(/[^a-z]+/g," ");return i.every(u=>(" "+f+" ").includes(" "+u+" "))},"hit"),d=l(p=>{let f=l(w=>p.match(new RegExp("\\s"+w+`=["']([^"']+)`,"i"))?.[1],"g"),u=f("data-srcset")||f("srcset"),g=u&&u.split(/,\s+/).map(w=>w.trim().split(/\s+/)).filter(w=>parseInt(w[1])<=1200).sort((w,b)=>parseInt(b[1])-parseInt(w[1]))[0]?.[0]||f("data-src")||f("src");return g&&!/^data:/.test(g)?c(g):""},"pic");for(let p of s.t.matchAll(/<img\b[^>]{8,3000}>/gi)){let f=["alt","title","aria-label"].map(g=>p[0].match(new RegExp("\\s"+g+`=["']([^"']+)`,"i"))?.[1]||"").join(" "),u=d(p[0]),m="";try{m=decodeURIComponent(new URL(u).pathname.split("/").pop()).replace(/[-_+]/g," ")}catch{}if(u&&(h(f)||h(m)))return{url:u,at:t,by:o(t)}}for(let p of s.t.matchAll(/<figure\b[\s\S]{20,4000}?<\/figure>/gi)){let f=(p[0].match(/<figcaption[\s\S]*?<\/figcaption>/i)?.[0]||"").replace(/<[^>]+>/g," "),u=p[0].match(/<img\b[^>]{8,3000}>/i)?.[0];if(u&&h(f)){let m=d(u);if(m)return{url:m,at:t,by:o(t)}}}}}for(let s of["en","fr","da"]){let c=await fetch(`https://${s}.wikipedia.org/api/rest_v1/page/summary/`+encodeURIComponent(a.trim().replace(/ /g,"_")),{headers:{"user-agent":"Cerino (https://github.com/madsreuther99-droid/cerino)"},signal:AbortSignal.timeout(5e3)}).then(h=>h.ok?h.json():null).catch(()=>null);if(c?.type==="standard"&&c.thumbnail?.source&&ke(c.title).includes(n)&&/\b(chef|cook|restaurateur|cuisinier|cuisiniere|kok|patissier)\b/.test(ke((c.description||"")+" "+(c.extract||"").slice(0,240))))return{url:c.thumbnail.source,at:c.content_urls?.mobile?.page||c.content_urls?.desktop?.page,by:"Wikipedia"}}return null},"faceOf"),J3=/logo|favicon|icon|sprite|badge|award|placeholder|avatar|flag|payment|\.svg|\.gif|pixel|captcha|loader|qr-?code|gift|voucher|gavekort|map[-_.]/i,Y3=/food|dish|plate|menu|cuisine|kitchen|chef|cook|dining|interior|restaurant|table|bar\b|cocktail|wine|dessert|pasta|pizza|meat|fish|oyster|steak|burger|sushi|taco|bread|coffee|terrace|mad\b|ret(ter)?\b|plato|comida|sala|cocina|plat|cuisine|salle|piatt|sala|gericht/i,P1=l(({u:r,t:e},t=12)=>{let a=[],i=l((c,h,d)=>{try{let p=new URL(String(c).trim().replace(/&amp;/g,"&").replace(/&quot;/g,"").replace(/\\\//g,"/"),r.href);if(p.protocol==="http:"&&(p.protocol="https:"),p.hostname==="static.wixstatic.com"){let u=p.pathname.match(/^\/media\/[^/]+/);u&&(p.pathname=u[0]),p.search=""}let f=decodeURIComponent(p.pathname)+" "+(d||"");if(p.protocol!=="https:"||p.href.length>700||J3.test(f)||a.some(u=>u.url===p.href))return;a.push({url:p.href,s:h+(Y3.test(f)?2:0)+(/team|staff|portrait|press|event|people|job|banner|header-bg|pattern|texture|background/i.test(f)?-1.5:0)})}catch{}},"add");for(let c of e.matchAll(/<meta[^>]+(?:property|name)=["'](?:og:image(?::secure_url)?|twitter:image)["'][^>]*>/gi))i(c[0].match(/content=["']([^"']+)/i)?.[1],2);let n=e.match(/"image"\s*:\s*(?:\[\s*)?(?:\{[^}]{0,200}"url"\s*:\s*)?"((?:https:)?[^"]{8,500})"/);n&&i(n[1],1.5);let o=l(c=>{let h=c.split(/,\s+/).map(d=>d.trim().split(/\s+/)).filter(d=>/^\d+w$/.test(d[1]||""));return h.length?(h.filter(d=>parseInt(d[1])<=1500).sort((d,p)=>parseInt(p[1])-parseInt(d[1]))[0]||h[0])[0]:c.trim().split(/\s/)[0]},"big"),s=0;for(let c of e.matchAll(/<(?:img|source)\b[^>]{8,3000}>/gi)){if(++s>40)break;let h=l(p=>c[0].match(new RegExp("\\s"+p+`=["']([^"']+)`,"i"))?.[1],"g"),d=h("data-srcset")||h("srcset")||h("data-src")||h("src");d&&!/^data:/.test(d)&&!(+h("width")&&+h("width")<300)&&i(o(d),s<6?1:.5,h("alt"))}s=0;for(let c of e.matchAll(/url\((?:&quot;|["'])?([^)"']{6,400}?\.(?:jpe?g|webp|avif)[^)"']*)/gi)){if(++s>10)break;i(c[1],.8)}s=0;for(let c of e.replace(/\\u002F/gi,"/").replace(/\\\//g,"/").replace(/&quot;/g,'"').matchAll(/["'(]((?:https?:)?\/\/[^"'()\s<>\\]{8,400}?\.(?:jpe?g|webp|avif)(?:[/?][^"'()\s<>\\]{0,240})?)/gi)){if(++s>160)break;/-\d{2,3}x\d{2,3}\.\w+$/.test(c[1])||i(c[1],.4)}s=0;for(let c of e.replace(/\\u002F/gi,"/").replace(/\\\//g,"/").matchAll(/https:\/\/(?:cdn\.sanity\.io\/images|images\.ctfassets\.net|images\.prismic\.io|res\.cloudinary\.com|framerusercontent\.com\/images|www\.datocms-assets\.com|images\.unsplash\.com|static\.wixstatic\.com\/media|images\.squarespace-cdn\.com\/content|cdn\.prod\.website-files\.com|images\.getbento\.com|lh3\.googleusercontent\.com)\/[^"'()\s<>\\]{8,300}/gi)){if(++s>40)break;/unsplash/.test(c[0])||i(c[0],.4)}return a.sort((c,h)=>h.s-c.s).slice(0,t)},"cands"),Iu=l(r=>{let e=new DataView(r.buffer,r.byteOffset,r.byteLength),t=r.length;if(t<32)return null;if(e.getUint16(0)===65496){for(let a=2;a+9<t;){if(r[a]!==255){a++;continue}let i=r[a+1];if(i>=192&&i<=207&&i!==196&&i!==200&&i!==204)return[e.getUint16(a+7),e.getUint16(a+5),.035];if(i===255){a++;continue}a+=2+e.getUint16(a+2)}return null}if(e.getUint32(0)===2303741511)return[e.getUint32(16),e.getUint32(20),.5];if(e.getUint32(0)===1380533830&&e.getUint32(8)===1464156752){let a=String.fromCharCode(...r.slice(12,16));if(a==="VP8X")return[1+(r[24]|r[25]<<8|r[26]<<16),1+(r[27]|r[28]<<8|r[29]<<16),.018];if(a==="VP8 ")return[e.getUint16(26,!0)&16383,e.getUint16(28,!0)&16383,.018];let i=e.getUint32(21,!0);return[(i&16383)+1,(i>>14&16383)+1,.018]}for(let a=4;a+16<Math.min(t,2e3);a++)if(e.getUint32(a)===1769173093)return[e.getUint32(a+8),e.getUint32(a+12),.01];return null},"sizeOf"),qu=l(async r=>{try{let e=await fetch(r.url,{headers:{range:"bytes=0-262143",accept:"image/webp,image/*"},signal:AbortSignal.timeout(5e3)});if(!e.ok)return null;let t=+(e.headers.get("content-range")||"").split("/")[1]||(e.status===200?+e.headers.get("content-length"):0)||0,a=e.body.getReader(),i=[],n=0;for(;n<262144;){let{done:u,value:m}=await a.read();if(u)break;if(i.push(m),n+=m.length,n>=32768&&n<262144){let g=new Uint8Array(n),w=0;for(let y of i)g.set(y,w),w+=y.length;let b=null;try{b=Iu(g)}catch{}if(b)break}}a.cancel().catch(()=>{});let o=new Uint8Array(n),s=0;for(let u of i)o.set(u,s),s+=u.length;let c=Iu(o);if(!c)return null;let[h,d,p]=c,f=h/d;return h<400||d<260?null:{...r,s:+(r.s+Math.min(2.5,h/600)+(f>.6&&f<2?1:f>2.6?-3:0)+(t&&t/(h*d)<p?-5:1)).toFixed(1)}}catch{return null}},"look"),ju=l((r,e)=>P1(e),"picIn"),Du=/galer|galler|foto|photo|image|menu|carta|food|mad\b|spise|cuisine|cocina|cucina|kitchen|about|nosotros|chi-siamo|om-os|restaurant|ristorante|local|space|\/(en|es|fr|it|da|home|inicio)\/?$/i,$u=l(async(r,e)=>{let t=ju(r,e);if(t.filter(p=>p.s>=1).length>2||r.SITE_BASE)return t.length?t:null;let a=new Map,i=l((p,f)=>{try{let u=new URL(String(p).replace(/&amp;/g,"&"),e.u.href);if(u.hash="",u.protocol==="http:"&&(u.protocol="https:"),mi(u.hostname)!==mi(e.u.hostname)||u.href===e.u.href||/\.(pdf|jpe?g|png|zip|css|js|svg|ico)$/i.test(u.pathname))return;a.set(u.href,Math.max(f,a.get(u.href)||0))}catch{}},"put"),n=e.t.match(/<meta[^>]+http-equiv=["']?refresh[^>]+url=([^"'>\s]+)/i);n&&i(n[1],5);for(let p of e.t.matchAll(/location(?:\.href)?\s*(?:=|\.(?:replace|assign)\()\s*["'`]([^"'`$]{1,200})["'`]/g))i(p[1],4);for(let p of e.t.matchAll(/<link[^>]+hreflang=[^>]*>/gi))i(p[0].match(/href=["']([^"']+)/i)?.[1]||"#",3);let o=0;for(let p of e.t.matchAll(/<a\b[^>]*?href=["']([^"'#]+)["'][^>]*>([^<]{0,60})/gi)){if(++o>150)break;let f=p[1]+" "+p[2];(Du.test(p[1])||Du.test(p[2]))&&i(p[1],/galer|galler|foto|photo/i.test(f)?3.5:2)}let s=[...a].sort((p,f)=>f[1]-p[1]).slice(0,4).map(p=>p[0]),c=await Promise.all(s.map(async p=>{try{let f=await Ct(r,p,5e3);return f&&ju(r,f)}catch{return null}})),h=new Set,d=[...t,...c.filter(Boolean).flat()].sort((p,f)=>f.s-p.s).filter(p=>!h.has(p.url)&&h.add(p.url));return d.length?d.slice(0,10):null},"picSite"),Ju=l((r,e)=>({url:e[0].url,s:4,...e.length>1?{alt:e.slice(1,9).map(t=>t.url)}:{},by:r.u.hostname.replace(/^www\./,""),at:r.u.origin}),"cred"),X3=/casino|slot gacor|togel|judi|sbobet|betting|poker online|porn|viagra|domain (is )?for sale|buy this domain|parked/i,mi=l(r=>r.replace(/^www\./,"").split(".").slice(-3).join("."),"host2"),Yu=l((r,e,t)=>!X3.test((r.t.match(/<title[^>]*>[^<]*/i)||[""])[0]+r.t.slice(0,3e3))&&(mi(r.u.hostname)===mi(new URL(e).hostname)||ke(r.t).replace(/[^a-z0-9]/g,"").includes(ke(t).replace(/\b(the|restaurant|ristorante|trattoria|bar|cafe)\b/g,"").replace(/[^a-z0-9]/g,"")||"?")),"own"),Z3=l(async(r,e,t)=>{try{let a=await Ct(r,e,7e3,3e6).catch(()=>null);!a&&new URL(e).pathname.length>1&&(a=await Ct(r,new URL(e).origin+"/",7e3,3e6)),a&&!r.SITE_BASE&&!Yu(a,e,t||"")&&(a=null);let i=a&&await $u(r,a);return i?Ju(a,i):null}catch{return null}},"ogOf"),Xu=[["rome","roma"],["lisbon","lisboa"],["milan","milano"],["florence","firenze"],["venice","venezia"],["naples","napoli"],["turin","torino"],["copenhagen","kobenhavn","kbenhavn"],["munich","munchen"],["vienna","wien"],["seville","sevilla"],["cologne","koln"],["brussels","bruxelles","brussel"],["antwerp","antwerpen"],["geneva","geneve"],["prague","praha"],["gothenburg","goteborg"],["palma","palmademallorca","mallorca"]],Q3=l(async(r,e,t,a)=>{t=String(t||"").split(/\s*[/,(]/)[0].replace(/^(greater|city of|comune di|municipality of)\s+/i,"").replace(/\s+(kommune|municipality)$/i,"");let i=ke(e).replace(/\s*[|/(–•].*$/,"").replace(/&/g," and ").replace(/['’`.]/g,"").split(/[^a-z0-9]+/).filter(Boolean);if(!i.length||!t||i.join("").length<3)return null;let n=i.join(""),o=i.join("-"),s=ke(t).replace(/[^a-z]/g,""),c={gb:["co.uk","com"],us:["com"],dk:["dk","com"],es:["com","es","cat"],fr:["fr","com"],it:["it","com"],de:["de","com"],se:["se","com"],no:["no","com"],pt:["pt","com"],nl:["nl","com"]}[a]||["com",.../^[a-z]{2}$/.test(a)?[a]:[]],h=[...new Set([...c.map(u=>n+"."+u),...c.map(u=>"restaurant"+n+"."+u),...o!==n?c.map(u=>o+"."+u):[],n+s+".com",n+"restaurant.com",n+"bar.com",...c.slice(0,1).map(u=>"www."+n+"."+u)])].slice(0,12),d=await Promise.all(h.map(u=>Ct(r,"https://"+u+"/",5e3).catch(()=>null))),p=d.find(u=>{if(!u)return!1;let m=ke(u.t),g=ke((u.t.match(/<title[^>]*>([^<]*)/i)||[])[1]+" "+((u.t.match(/og:(?:title|site_name)["'][^>]*content=["']([^"']+)/i)||[])[1]||"")).replace(/[^a-z0-9]/g,""),w=m.replace(/[^a-z]/g,"");return g.includes(n)&&(Xu.find(b=>b.includes(s))||[s]).some(b=>w.includes(b))&&/menu|restaur|reserv|book|bar|caf|food|wine|vin|carta|spise|kitchen|cocina|cuisine/.test(m)&&!/domain (is )?for sale|buy this domain/.test(m)});if(!p)return null;let f=await $u(r,p);return{site:p.u.origin,...f?Ju(p,f):{}}},"siteOf"),e2=[["sevenrooms",/sevenrooms\.com\/(?:[a-z]{2}\/)?(?:reservations|explore|landing)\/([\w-]+)/i],["sevenrooms",/venueId["']?\s*[:=]\s*["']([\w-]+)["'][\s\S]{0,400}sevenrooms|sevenrooms[\s\S]{0,900}?venueId["']?\s*[:=]\s*["']([\w-]+)["']/i],["zenchef",/zenchef\.com\/[^"'\s<>]*?[?&;]rid=(\d+)/i],["zenchef",/data-restaurant=["'](\d{5,7})["']/i],["formitable",/formitable\.com\/[^"'\s<>]*?\/([0-9a-f]{8})\b/i],["formitable",/data-restaurant=["']([0-9a-f]{8})["']/i],["dinnerbooking",/dinnerbooking\.com\/[^"'\s<>]*?\/(\d{2,6})\b/i],["easytable",/(?:easytable\.com|easytablebooking\.com)\/[^"'\s<>]*?[?&;]id=(\w+)/i],["superb",/(https?:\/\/[^"'\s<>]*superb(?:experience|\.community)[^"'\s<>]*)/i],["covermanager",/covermanager\.com\/(?:reserve|reservation)\/module_restaurant\/([\w-]+)/i],["resdiary",/resdiary\.com\/(?:widget|restaurant|w)\/(?:Standard\/)?([\w-]+)/i],["tock",/exploretock\.com\/([\w-]+)/i],["resy",/resy\.com\/cities\/([\w-]+\/(?:venues\/)?[\w-]+)/i],...[["bokabord",`(?:app|beta)\\.(?:waiteraid\\.com|bokabord\\.se)\\/(?:reservation|booking-widget)\\/?\\?[^"'\\s<>]*?hash=[0-9a-f]{20,}`],["elyra","widget\\.elyrasystems\\.com\\/(?!assets|embed)[\\w-]+"],["gastroplanner","booking\\.gastroplanner\\.no\\/[\\w-]+"],["myrestoo",`[\\w-]+\\.myrestoo\\.net[^"'\\s<>]*`],["plateform",`[\\w-]+\\.plateform\\.app[^"'\\s<>]*`],["tebi","live\\.tebi\\.co\\/ecom\\/reservations\\/\\w+"],["dish","reservation\\.dish\\.co\\/widget\\/[\\w-]+"],["tableonline","tableonline\\.fi\\/instabook\\/bookings\\/\\w+"],["quire","book\\.quireserve\\.com\\/book\\/restaurant\\/\\d+"],["ihost",`i-host\\.gr\\/reservations\\/new\\?[^"'\\s<>]*restaurant=\\d+`],["bistrochat","book\\.bistrochat\\.com\\/[\\w-]+"],["aleno",`mytools\\.aleno\\.me\\/reservations\\/[^"'\\s<>]+`],["gastronaut","reservation\\.gastronaut\\.ai\\/[\\w-]+"]].map(([r,e])=>[r,new RegExp("(https?:\\/\\/(?:[\\w-]+\\.)*"+e+")","i")]),["opentable",/opentable\.[a-z.]+\/(?:r\/|restref\/client\/?\?[^"']*?rid=|widget\/reservation\/[^"']*?rid=)([\w-]+)/i],["thefork",/(?:thefork|lafourchette|eltenedor)\.[a-z.]+\/([^"'\s<>]+)/i],["tablein",/tablein\.com\/([^"'\s<>]+)/i],["quandoo",/quandoo\.[a-z.]+\/([^"'\s<>]+)/i],["guestplan",/guestplan\.com\/([^"'\s<>]*)/i],["guestonline",/guestonline\.[a-z]+\/([^"'\s<>]+)/i],["designmynight",/designmynight\.com\/([^"'\s<>]+)/i],["tablecheck",/tablecheck\.com\/(?:[a-z]{2}\/)?(?:shops\/)?([\w-]{3,})/i],["bookatable",/bookatable\.[a-z.]+\/([^"'\s<>]+)/i],["resos",/resos\.com\/([^"'\s<>]+)/i],["octotable",/octotable\.com\/([^"'\s<>]+)/i],["overfull",/overfull\.[a-z]+\/([^"'\s<>]+)/i],["tableo",/tableo\.com\/([^"'\s<>]+)/i],["mozrest",/mozrest\.com\/([^"'\s<>]+)/i],["tablepath",/tablepath\.com\/([^"'\s<>]+)/i],["collins",/collinsbookings\.com\/([^"'\s<>]+)/i]],t2=/reserv|r[ée]serv|prenot|book|boka|bokning|bestil|bestel|varaa|buch(en|ung)|bord\b|table|mesa|taula|tisch/i,a2=/book (a |your |now|online)|\breservations?\b|\breserve\b|r[ée]server|prenota|reservar|reservas?\b|bestil bord|bestill bord|boka bord|bordsbokning|bordbooking|reservieren|reservierung|varaa p/i,m1=["@cf/google/gemma-4-26b-a4b-it","@cf/zai-org/glm-4.7-flash","@cf/openai/gpt-oss-20b"],Ru=0,y1=[["CEREBRAS_KEY","https://api.cerebras.ai/v1/chat/completions","gpt-oss-120b"],["GROQ_KEY","https://api.groq.com/openai/v1/chat/completions","openai/gpt-oss-120b"]],hi={},Wa=null,Ku=0,pi=l(async r=>((!Wa||Date.now()-Ku>6e4)&&(Wa=await z(r,"owner").aiGet().catch(()=>({})),Ku=Date.now()),Wa),"aiKeys"),Zu=l(async(r,e,t,a,i=400)=>{let n=await fetch(r,{method:"POST",headers:{authorization:"Bearer "+e,"content-type":"application/json"},body:JSON.stringify({model:t,messages:a,max_tokens:i,temperature:0,.../gpt-oss/.test(t)?{reasoning_effort:"low"}:{}}),signal:AbortSignal.timeout(25e3)});return n.ok?{t:(await n.json()).choices?.[0]?.message?.content}:{s:n.status,w:+n.headers.get("retry-after")||0}},"freeTry"),r2={GROQ_KEY:["openai/gpt-oss-120b","openai/gpt-oss-20b","qwen/qwen3.8-27b"]},i2=l(async(r,e,t,a)=>{for(let i=0;i<4;i++){let n=1/0;for(let[s,c,h]of y1){let d=e[s]||r[s];if(!d)continue;let p=[...new Set([e[s.replace("KEY","MODEL")]||r[s+":m"]||h,...r2[s]||[]])];for(let f of p){let u=s+f;if(hi[u]>Date.now()){n=Math.min(n,hi[u]);continue}try{let m=await Zu(c,d,f,t,a);if(m.t)return m.t;eh=f.split("/").pop()+" "+m.s+" "+m.w,hi[u]=Date.now()+(m.s===429?Math.min(6e5,(m.w||20)*1e3+300):m.s?6e5:5e3)}catch{hi[u]=Date.now()+3e4}n=Math.min(n,hi[u])}}let o=n-Date.now();if(!(o<15e3))return"";await new Promise(s=>setTimeout(s,Math.max(200,o)+Math.random()*900))}return""},"freeAsk"),n2=/\b(bord(et)?|mesas?|tavol[oi]|tisch|taula|tables?|pöytä|bestil\w*|book\w*|boka|reserv\w*|réserv\w*|prenot\w*|varaa\w*)\b/i,rn=0,b1={google:["This is a restaurant booking page. What does it say about free tables on the chosen day? Words for closed: lukket, st\xE4ngt, ferm\xE9, cerrado, chiuso, geschlossen. Words for full: optaget, fuldt, fullt, complet, completo, ausgebucht.",{free:"It lists times that can be booked",full:"It says there are no tables, or the restaurant is closed or full that day",person:"It asks the visitor to prove they are human or shows unusual traffic",other:"It is still loading, shows an error, or says something else"}],press:"A guest wants to see the free table times for the wanted day and number of guests. Which button brings them closer to that? The page can be in any language. Words for table: bord, mesa, tavolo, Tisch, taula. Words for booking: bestil, book, boka, reserver, reservar, prenota, reservieren. A button about finding or booking a table is right. Menus, gift cards, contact and news are wrong. Never choose something that confirms, pays or logs in."},nn=l(async(r,e,t,a)=>{let i=r.JEFF_KEY||(await pi(r)).JEFF_KEY;if(!i||rn>Date.now())return null;let[n,o]=e==="google"?b1.google:[b1.press,Object.fromEntries(Object.entries(a).map(([s,c])=>[s,s==="none"?"Not one button is about tables, booking, dates or guests":`The button "${c}"${n2.test(c)?", which is about booking a table":""}`]))];try{let s=await Qu(r,i,t,n,o);if(!s.ok)return rn=Date.now()+([401,402,403].includes(s.status)?36e5:[429,529].includes(s.status)?5e3:6e4),null;let c=(await s.json()).answers?.q;return c&&Object.hasOwn(o,c.choice)?{c:c.choice,p:+(c.probabilities?.[c.choice]??c.confidence)||0}:null}catch{return rn=Date.now()+1e4,null}},"jeff"),Qu=l((r,e,t,a,i)=>fetch((r.JEFF_BASE||"https://api.jeffhub.ai")+"/v1/systemone",{method:"POST",headers:{authorization:"Bearer "+e,"content-type":"application/json"},body:JSON.stringify({model:"jeff",state:t,questions:{q:{type:"choice",instructions:a,criteria:i}}}),signal:AbortSignal.timeout(6e3)}),"jeffTry"),o2=l(r=>M(r,3e3).replace(/\S+@\S+/g,""),"noMail"),eh="",on=l(async(r,e,t={})=>{let a=await i2(await pi(r),r,e,t.max);if(a)return t.n=0,a;let i=r.OPEN_MODEL?[r.OPEN_MODEL,...m1]:m1,n;for(let o=Ru;o<i.length;o++)try{let s=await r.AI.run(i[o],{messages:e,max_tokens:t.max||900,temperature:0,chat_template_kwargs:{enable_thinking:!1}}),c=s.response??s.choices?.[0]?.message?.content;Ru=o;let[h,d]=[[9091,27273],[5500,36400],[18182,27273]][m1.indexOf(i[o])]||[2e4,6e4];return t.n=s.usage?(s.usage.prompt_tokens*h+s.usage.completion_tokens*d)/1e6:25,typeof c=="object"&&c?JSON.stringify(c):c||JSON.stringify(s).slice(0,300)}catch(s){if(n=s,!/5028|5007|deprecat|no such model|not found/i.test(s.message))throw new Error(eh+" / "+s.message)}throw n},"openAsk"),g1=l(r=>{let e=r.replace(/\\\//g,"/").replace(/&(quot|#0?34);/g,'"').replace(/&(amp|#0?38);/g,"&").replace(/%2F/gi,"/");for(let[a,i]of e2){let n=e.match(i);if(n){let o=n.index,s=e.lastIndexOf("http",o+8),c=s>=0&&o-s<200?e.slice(s).match(/^https?:\/\/[^"'\s<>\\)]+/)?.[0]:"";return{p:a,id:M(n[1]||n[2],300),u:/\.(js|css|png|svg)(\?|$)/.test(c||"")||!(c||"").includes(n[0].slice(0,12))?"":M(c.replace(/^http:/,"https:"),500)}}}let t=/sevenrooms\.com/i.test(e)&&e.match(/(?:venue_?id|venue|data-venue(?:-id)?)["']?\s*[:=]\s*["']([a-z][\w-]{2,60})["']/i)?.[1];return t?{p:"sevenrooms",id:t,u:""}:null},"bookIn"),s2=l((r,e)=>{let t=r.replace(/\\\//g,"/").replace(/%2F/gi,"/"),a=new Set;for(let i of e==="sevenrooms"?t.matchAll(/sevenrooms\.com\/(?:[a-z]{2}\/)?(?:reservations|explore|landing)\/([\w-]+)/gi):t.matchAll(/zenchef\.com\/[^"'\s<>]*?[?&;]rid=(\d+)/gi))a.add(i[1].toLowerCase());return[...a].slice(0,60)},"idsIn"),l2=/(london|paris|madrid|berlin|hamburg|munich|munchen|milano?|roma|barcelona|lille|marseille|bordeaux|monaco|dubai|ibiza|newyork|nyc|miami|vegas|copenhagen|lyon|brussels|amsterdam|stockholm|oslo|lisbo[an]|singapore|hongkong|tokyo|riyadh|doha|edinburgh|manchester|birmingham|bristol|bath|dublin|mallorca|marbella)/,M1=l((r,e,t)=>{if(r.self||r.p!=="sevenrooms"&&r.p!=="zenchef")return r;let a=r.ids?.length?r.ids:[String(r.id).toLowerCase()],i=l(p=>ke(p).replace(/[^a-z0-9]/g,""),"z"),n=i(e),o=i(ke(e).replace(/\b(the|restaurant|ristorante|trattoria|bar|cafe|bistro)\b/g,"")),s=i(t),c=a.filter(p=>{let f=p.replace(/[^a-z0-9]/g,"");return o.length>2&&f.includes(o)||f.length>3&&n.includes(f)}),h=l(p=>{let f=p.replace(/[^a-z0-9]/g,"").replace(o.length>2?o:`
`,"").match(l2)?.[0];return!f||!s||s.includes(f)||Xu.some(u=>u.some(m=>f.startsWith(m))&&u.some(m=>s.includes(m)))},"at");if(a.length<2)return h(a[0])?r:{p:"own",id:""};let d=c.length===1?c[0]:c.find(p=>[n,o,n+s,o+s].includes(p.replace(/[^a-z0-9]/g,"")));return d&&h(d)?{...r,id:d,u:""}:{p:"own",id:""}},"mine"),Ou=/blog|news|event|gift|career|privacy|terms|legal|policy|voucher|shop\b|collections/i,c2=l(async(r,e)=>{let t=g1(e);if(t)return{...t,u:t.u||e,...To[t.p]?{ids:[String(t.id)],self:1}:{}};let a=await Ct(r,e,7e3,3e6);if(!a)return{p:"",k:"unread"};let i=l((f,u)=>f&&To[f.p]?{...f,ids:s2(u,f.p)}:f,"all"),n=i(g1(a.t),a.t);if(n)return n;let o=new Set,s=new Set,c=new Set;for(let f of a.t.matchAll(/<a\b[^>]*?href=["']([^"'#]+)["'][^>]*>([\s\S]{0,120}?)<\/a>/gi))if(t2.test(f[1]+" "+f[2].replace(/<[^>]*>/g,"")))try{let u=new URL(f[1].replace(/&amp;/g,"&"),a.u.href);if(!/^https?:$/.test(u.protocol))continue;mi(u.hostname)===mi(a.u.hostname)?o.add(u.href.replace(/^http:/,"https:")):s.add(u.href)}catch{}for(let f of[...o].filter(u=>u!==a.u.href).slice(0,4)){let u=await Ct(r,f,5e3,3e6).catch(()=>null);if(u&&c.add(f),n=u&&i(g1(u.t),u.t),n)return n}let h=[...s].find(f=>/^https?:\/\/[^/]+\.[a-z]{2,}(\/|$)/i.test(f)&&!Ou.test(f)&&!/facebook|instagram|google|tripadvisor|booking\.com|linktr\.ee|book-?of-?ra|casino/.test(f));if(h)return{p:"other",id:M(h,300)};let d=[...c].find(f=>f!==a.u.href&&!Ou.test(f)&&/reserv|r%C3%A9serv|prenot|book(?!s|let)|boka|bestil|varaa|buch|bord|table/i.test(new URL(f).pathname));if(d)return{p:"own",id:M(d,300)};let p=a.t.replace(/<style[\s\S]*?<\/style>/gi,"");return a2.test(p)?{p:"own",id:a.u.href}:{p:"",k:(a.t.match(/<a\b/gi)||[]).length<4?"unread":"none"}},"bookOf"),th=l((r,e)=>"cover|"+ke(r).replace(/[^a-z0-9]+/g," ").trim()+"|"+ke(e).replace(/[^a-z0-9]+/g," ").trim(),"coverKey"),k1=l(async(r,e)=>{let t=Math.min(5,Math.max(1,+e.n||1)),a=[],i=/^[\w-]{10,300}$/.test(e.pid||"")?e.pid:null;if(!e.g&&/^https:\/\//.test(e.site||"")){let o=await z(r,"site7|"+M(e.site,600)).link(M(e.site,600),M(e.name||e.q,120));o&&a.push(o)}let n;if(!e.g&&!e.site&&e.name&&e.city){let o=await z(r,"guess2|"+ke(e.name)+"|"+ke(e.city)).guess(M(e.name,120),M(e.city,80),M(e.cc,2));o&&(n=o.site,o.url&&a.push({url:o.url,s:o.s,by:o.by,at:o.at,...o.alt?{alt:o.alt}:{}}))}if(a.length<t&&r.GOOGLE_PLACES_KEY&&e.q)try{let o=+e.lat,s=+e.lon;i||(i=(await Eo(r,"places:searchText","places.id",{textQuery:M(e.q,200),pageSize:1,...e.lat&&Number.isFinite(o)&&Number.isFinite(s)?{locationBias:{circle:{center:{latitude:o,longitude:s},radius:300}}}:{}})).places?.[0]?.id||null);let c=i?(await Eo(r,"places/"+i,"id,photos")).photos||[]:[];for(let h of c.slice(0,Math.min(+r.PHOTO_EACH||1,t-a.length))){if(!await z(r,"gphotos|"+new Date(Date.now()-288e5).toISOString().slice(0,7)).spend(+r.PHOTO_CAP||950))break;let d=await Eo(r,h.name+"/media?maxWidthPx=640&skipHttpRedirect=true"),p=h.authorAttributions?.[0];/^https:/.test(d.photoUri||"")&&a.push({url:d.photoUri,g:1,by:M(p?.displayName,60),at:/^(https:)?\/\//.test(p?.uri||"")?p.uri.replace(/^\/\//,"https://"):""})}}catch(o){console.log("photo",o.message)}if(!a.length&&e.name&&e.o){let o=th(e.name,e.city);await z(r,o).hasCover()&&a.push({url:e.o+"/api/cover?k="+encodeURIComponent(o.slice(6)),s:3,by:"Guest photo",at:""})}return{pid:i,l:a,...n?{site:n}:{}}},"imgs"),ah=l(r=>{try{return String(r||"").split(":").map(e=>BigInt.asUintN(64,BigInt(e))).join(":")}catch{return""}},"cidN"),u2=l(async(r,e)=>{let t=r.LIST_BASE||"https://www.google.com",a=l(f=>decodeURIComponent(f).match(/(?:!2s|placelists\/list\/)(?:l_)?([\w-]{20,60})/)?.[1],"idIn"),i=/^[\w-]{20,60}$/.test(e.id||"")?e.id:null,n=e.url||"";i||(i=a(n));for(let f=0;!i&&f<5;f++){let u;try{u=new URL(n)}catch{break}if(u.protocol!=="https:"||!/^(maps\.app\.goo\.gl|goo\.gl|(www\.|maps\.|consent\.)?google\.[a-z.]{2,6})$/.test(u.hostname))break;let m=await fetch(r.LIST_BASE?r.LIST_BASE+u.pathname:u,{redirect:"manual"}),g=m.headers.get("location");if(!g)break;n=new URL(g,u).href,i=a(n)}if(!i)throw new Error("That is not a link to a shared Google Maps list");let o="",s=l(async f=>{let u=await fetch(`${t}/maps/preview/entitylist/getlist?authuser=0&hl=en&gl=dk&pb=!1m4!1s${i}!2e1!3m1!1e1!2e2!3e2!4i${f}!16b1`,{headers:{"user-agent":"Mozilla/5.0 (compatible; Cerino/1.0; +https://github.com/madsreuther99-droid/cerino)",accept:"*/*","accept-language":"en"}}),m=await u.text();if(u.ok)try{return JSON.parse(m.replace(/^\)\]\}'/,""))[0]}catch{}return o=`${u.status} ${new URL(u.url||t).hostname} ${(u.headers.get("content-type")||"").split(";")[0]} ${(m.match(/<title>([^<]{0,60})/i)||[])[1]||m.length}`,null},"read"),c=await s(500);if(!Array.isArray(c))throw Object.assign(new Error("Google turned the server away ("+o.slice(0,3)+"). Get the list as a file instead."),{list:i});let h=Number.isFinite(c[12])?c[12]:(c[8]||[]).length,d=c[8]||[];for(let f=0;f<4&&d.length<h;f++){let u=await s(Math.min(12e3,h+1));Array.isArray(u?.[8])&&u[8].length>d.length?d=u[8]:await new Promise(m=>setTimeout(m,400*(f+1)))}let p=l((f,u)=>Number.isFinite(f)&&Math.abs(f)<=u?f:null,"N");return{id:i,title:M(c[4]||"Google Maps list",80),total:h,l:d.map(f=>{let u=f?.[1]||[],m=typeof u[4]=="string"?M(u[4],200):"";return{name:M(f?.[2],120),address:m,city:h2(m),lat:p(u[5]?.[2],90),lon:p(u[5]?.[3],180),cid:Array.isArray(u[6])?ah(u[6].join(":")):"",...typeof f?.[3]=="string"&&f[3]?{note:M(f[3],300)}:{}}}).filter(f=>f.name)}},"listOf"),h2=l(r=>{let e=r.split(",").map(a=>a.trim()).filter(Boolean);if(e.length<2)return"";let t=e.length-1;for(/\d/.test(e[t])||t--;t>=0;t--){let a=e[t].replace(/\b[A-Z]{1,2}\d[\dA-Z]?\s*\d[A-Z]{2}\b/,"").replace(/\b[A-Z]{2}\b(?=\s*\d)/,"").replace(/[\d-]{3,}/g,"").replace(/\s[ØVNSK]{1,2}$/,"").replace(/\s+/g," ").trim();if(a.length>2&&!/^\d/.test(a))return M(a,60)}return M(e.at(-1),60)},"cityOf"),E1=l((r,e)=>fetch((r.AI_BASE||"https://api.anthropic.com")+"/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":r.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01"},body:JSON.stringify({model:r.AI_MODEL||"claude-haiku-5-5",max_tokens:8e3,...e})}),"ask"),Nu=class extends Sa{static{l(this,"Chef")}async start(e,t){return await this.ctx.storage.put("f:"+t,1),await this.ctx.storage.get("o")||(await this.ctx.storage.put("o",e),await this.ctx.storage.setAlarm(Date.now()+(+this.env.CHEF_FAST||7*ka))),"watching"}async stop(e){return await this.ctx.storage.delete("f:"+e),(await this.ctx.storage.list({prefix:"f:",limit:1})).size||(await this.ctx.storage.deleteAlarm(),await this.ctx.storage.deleteAll()),"off"}async round(e){let t=[...(await this.ctx.storage.list({prefix:"f:",limit:41,...e.after?{startAfter:e.after}:{}})).keys()],a=t.slice(0,40);await Promise.all(a.map(i=>di(this.env,i.slice(2),e.msg).catch(()=>{}))),t.length>40?e.after=a.at(-1):(delete e.msg,delete e.after),await this.ctx.storage.put("o",e),await this.ctx.storage.setAlarm(Date.now()+(e.msg?500:7*ka))}async alarm(){let e=await this.ctx.storage.get("o");if(e){if(e.msg)return this.round(e);this.env.CHEF_FAST&&(e.fast=(e.fast||0)+1);try{let i=((await(await E1(this.env,{max_tokens:2e3,tools:[{type:"web_search_20250305",name:"web_search",max_uses:4}],messages:[{role:"user",content:`Search the web. Where does the chef ${e.name} work now?${e.place?` Last known at ${e.place}${e.city?", "+e.city:""}.`:""} Only answer with a source from the press, a guide or the restaurant itself. Never guess. Reply with JSON only: {"found":bool,"place":str,"city":str,"left":true only if a source says they left the last known place,"src":"https link"}`}]})).json()).content||[]).filter(c=>c.type==="text").map(c=>c.text).join(""),n=JSON.parse(i.slice(i.indexOf("{"),i.lastIndexOf("}")+1)),o=M(n.place,80),s=l(c=>(c||"").toLowerCase(),"l");n.found&&o&&/^https:\/\//.test(n.src||"")&&(!(!e.place||s(e.place).includes(s(o))||s(o).includes(s(e.place)))&&n.left?(e.msg={title:`${e.name} has moved`,body:`From ${e.place} to ${o}${n.city?" in "+M(n.city,40):""}`,url:n.src},e.place=o,e.city=M(n.city,40)):e.place||(e.place=o,e.city=M(n.city,40)))}catch(t){console.log("chef",t.message)}if(e.msg)return this.round(e);await this.ctx.storage.put("o",e),e.fast>=1||await this.ctx.storage.setAlarm(Date.now()+7*ka)}}},d2=l(async r=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(r)))].map(e=>e.toString(16).padStart(2,"0")).join("").slice(0,32),"sha"),Fu=class extends Sa{static{l(this,"Profile")}async count(){return await this.ctx.storage.get("n")||0}async read(){let e=await this.ctx.storage.get("p");return e?{...e,followers:await this.count()}:null}async own(e){if(!e||e.length<32)return!1;let t=await this.ctx.storage.get("s");return t?t===e:(await this.ctx.storage.put("s",e),!0)}async write(e,t){if(!await this.own(e))return null;let a=await this.ctx.storage.get("p");return a?.ok&&a.name===t.name&&a.role===t.role&&a.work===t.work&&(t.ok=1),await this.ctx.storage.put("p",t),this.read()}async verify(){let e=await this.ctx.storage.get("p");return e?(await this.ctx.storage.put("p",{...e,ok:1}),this.read()):null}async wipe(e){return await this.own(e)?(await this.ctx.storage.delete("p"),!0):!1}async follow(e,t){if(!await this.ctx.storage.get("p"))return null;let a=await this.ctx.storage.get("f:"+e);return await this.ctx.storage.put("f:"+e,t),a||await this.ctx.storage.put("n",await this.count()+1),this.read()}async unfollow(e){return await this.ctx.storage.delete("f:"+e)&&await this.ctx.storage.put("n",Math.max(0,await this.count()-1)),this.read()}async followers(e){if(!await this.own(e))return null;let t=[...(await this.ctx.storage.list({prefix:"f:",limit:500})).values()];return{n:await this.count(),l:t.sort((a,i)=>i.at-a.at).slice(0,100)}}},Hu=class extends Sa{static{l(this,"Directory")}constructor(e,t){super(e,t),e.storage.sql.exec("CREATE TABLE IF NOT EXISTS t(code TEXT PRIMARY KEY, n INTEGER, j TEXT); CREATE TABLE IF NOT EXISTS b(code TEXT PRIMARY KEY)")}set(e,t){let a=this.ctx.storage.sql;if(!t?.pub||!t.places.length&&!t.role||a.exec("SELECT 1 FROM b WHERE code=?",e).toArray().length){a.exec("DELETE FROM t WHERE code=?",e);return}let i={};for(let o of t.places)o.city&&(i[o.city]=(i[o.city]||0)+1);let n={code:e,name:t.name,role:t.role||"",work:t.work||"",ok:t.ok||0,count:t.places.length,cities:Object.keys(i).sort((o,s)=>i[s]-i[o]).slice(0,6),show:t.places.slice(0,3).map(o=>({name:o.name,city:o.city,cuisine:o.cuisine}))};a.exec("INSERT OR REPLACE INTO t VALUES(?,?,?)",e,t.followers||0,JSON.stringify(n))}async keys(){let e=await this.ctx.storage.get("vapid");if(!e){let t=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},!0,["sign","verify"]);e={pub:fi(await crypto.subtle.exportKey("raw",t.publicKey)),jwk:await crypto.subtle.exportKey("jwk",t.privateKey)},await this.ctx.storage.put("vapid",e)}return e}top(){return this.ctx.storage.sql.exec("SELECT n,j FROM t ORDER BY n DESC LIMIT 100").toArray().map(e=>({...JSON.parse(e.j),followers:e.n}))}block(e){this.ctx.storage.sql.exec("INSERT OR IGNORE INTO b VALUES(?)",e),this.ctx.storage.sql.exec("DELETE FROM t WHERE code=?",e)}},p2=["Chef","Sommelier","Waiter","Bartender","Restaurant manager","Restaurant owner","Critic","Creator"],Gu=l(r=>({name:M(r.name,90),city:M(r.city,80),address:M(r.address,160),cuisine:M(r.cuisine,40),tz:M(r.tz,40),url:M(r.url,600),phone:M(r.phone,40),booking:M(r.booking,600),lat:Number.isFinite(r.lat)?r.lat:null,lon:Number.isFinite(r.lon)?r.lon:null,face:Number.isFinite(r.face)?r.face:null,flo:Number.isFinite(r.flo)?r.flo:4,wid:Number.isFinite(r.wid)?r.wid:18,outdoor:!!r.outdoor}),"place"),Iy={async fetch(r,e,t){let a=new URL(r.url),i=Object.fromEntries(a.searchParams),n=a.pathname.replace("/api/","");if(a.pathname.startsWith("/api/")&&!(e.GOOGLE_PLACES_KEY&&e.SERPAPI_KEY)&&((!ta||Date.now()-ta.at>6e4)&&(ta={at:Date.now(),k:await z(e,"owner").ownKeys().catch(()=>({}))}),ta.k.g&&!e.GOOGLE_PLACES_KEY&&(e={...e,GOOGLE_PLACES_KEY:ta.k.g}),ta.k.s&&!e.SERPAPI_KEY&&(e={...e,SERPAPI_KEY:ta.k.s,SERP_MINE:"1"})),!a.pathname.startsWith("/api/")){if(e.ASSETS)return e.ASSETS.fetch(r);let o=await fetch((e.SITE||"https://madsreuther99-droid.github.io/cerino")+a.pathname,{method:r.method==="HEAD"?"HEAD":"GET",cf:{cacheTtl:60}}),s=new Headers(o.headers);return s.delete("set-cookie"),a.pathname==="/sw.js"&&s.set("cache-control","no-cache"),new Response(o.body,{status:o.status,headers:s})}if(+r.headers.get("content-length")>(n==="move"||n==="shelf"||n==="me"?6e6:9e5))return v({error:"Too large"},413);try{if(n.startsWith("google/"))return await U3(r,e,a,n);let o=e.DIRECTORY.get(e.DIRECTORY.idFromName("top")),s=l(u=>e.PROFILE.get(e.PROFILE.idFromName(u)),"prof");if(r.method!=="GET"&&e.LIMIT&&!e.CHEF_FAST&&!(await e.LIMIT.limit({key:r.headers.get("cf-connecting-ip")||"x"})).success)return v({error:"Too many tries. Wait a minute."},429);if(n==="top")return v({l:await o.top()});if(n==="list"&&i.n&&/^[\w-]{20,60}$/.test(i.id||""))return v({n:(await z(e,"shelf|"+i.id).rawShelf())?.l.length||0});if(n==="list"){if(e.LIMIT&&!(await e.LIMIT.limit({key:"l"+(r.headers.get("cf-connecting-ip")||"x")})).success)return v({error:"Too many tries. Wait a minute."},429);try{let u=await u2(e,i);return t.waitUntil(z(e,"shelf|"+u.id).shelve(u).catch(()=>{})),v(u)}catch(u){let m=u.list||(/^[\w-]{20,60}$/.test(i.id||"")?i.id:""),g=m&&await z(e,"shelf|"+m).shelf();if(g)return v({...g,kept:g.at});throw u}}if(n==="shelf"&&r.method==="POST"){let u=await r.json();if(!/^[\w-]{20,60}$/.test(u.id||"")||!Array.isArray(u.l)||!u.l.length||u.l.length>12e3)return v({error:"Invalid"},400);let m=l((w,b)=>Number.isFinite(w)&&Math.abs(w)<=b?w:null,"N");return await z(e,"shelf|"+u.id).shelve({id:u.id,title:M(u.title,80)||"Google Maps list",total:u.l.length,l:u.l.map(w=>({name:M(w?.name,120),address:M(w?.address,200),city:M(w?.city,60),lat:m(w?.lat,90),lon:m(w?.lon,180),cid:/^[\d:-]{3,60}$/.test(w?.cid||"")?ah(w.cid):"",...w?.ap===1||w?.ap===2?{ap:w.ap}:{},.../^https:\/\/[^\s"<>]{4,300}$/.test(w?.web||"")?{web:w.web}:{}})).filter(w=>w.name)})?v({ok:1}):v({error:"That is not the same list"},409)}if(n==="cover"&&r.method==="GET"){let u=await z(e,"cover|"+M(i.k,250)).getCover();return u?new Response(u,{headers:{"content-type":"image/jpeg","cache-control":"public, max-age=86400","x-content-type-options":"nosniff","content-security-policy":"default-src 'none'"}}):new Response(null,{status:404})}if(n==="cover"&&r.method==="POST"){let u=M(i.name,120),m=M(i.city,80),g=r.headers.get("x-secret")||"";if(!u.trim()||!m.trim()||!/^[\w-]{16,60}$/.test(g))return v({error:"Invalid"},400);let w=new Uint8Array(await r.arrayBuffer());if(w.length<2e3||w.length>12e4||w[0]!==255||w[1]!==216)return v({error:"That is not a small JPEG"},400);let b=th(u,m);return await z(e,b).cover(w,g)?v({url:a.origin+"/api/cover?k="+encodeURIComponent(b.slice(6))}):v({error:"This place already has a shared cover"},409)}if(n==="cover/report"&&r.method==="POST"){let u=fi(await crypto.subtle.digest("SHA-256",new TextEncoder().encode("r"+(r.headers.get("cf-connecting-ip")||"x")))).slice(0,16);return await z(e,"cover|"+M(i.k,250)).report(u),v({ok:1})}if(n==="shift"){if(!await V3(e,r))return v({error:"Only this project itself"},401);let u=z(e,"filler");if(r.method==="GET")return v(await u.shift(Math.min(6,+i.n||3)));let m=await r.json(),g=JSON.stringify(m.v||null);return typeof m.web!="string"||m.web.length>400||g.length>9e3?v({error:"Invalid"},400):(await u.shiftIn(m.web,m.v&&typeof m.v=="object"&&!Array.isArray(m.v)?m.v:null,!!m.no),v({ok:1}))}if(n==="facts"){let u=z(e,"filler");if(r.method==="GET")return v(i.faces?await(async()=>{let w=await u.chefs(+i.faces||0),b={of:w.length,own:0,wiki:0};return await Promise.all(w.map(async y=>{let P=await z(e,"face|"+y.src+"|"+Ue(y.name)).face(y.web,y.src,y.name).catch(()=>null);P&&b[P.by==="Wikipedia"?"wiki":"own"]++})),b})():i.web?await u.line([M(i.web,300)]).catch(w=>({error:String(w?.stack||w).slice(0,500)})):await u.feedState());let m=Fe(r);if(!m||!(await be(e,m).read())?.who)return v({error:"Continue with Google"},401);let g=await r.json();return!Array.isArray(g.l)||g.l.length>400||!e.AI?v({error:"Invalid"},400):v(await u.line([...new Set(g.l.filter(w=>typeof w=="string"&&w.length<400&&/^https:\/\/[^/]+\.[a-z]{2,}(\/|$)/i.test(w)))]))}if(n==="meter")return v(await z(e,"meter").ticks());if(n==="people"){let u=M(i.web||"",600);return/^https:\/\/[^/]+\.[a-z]{2,}(\/|$)/i.test(u)?e.LIMIT&&!(await e.LIMIT.limit({key:"pe"+(r.headers.get("cf-connecting-ip")||"x")})).success?v({error:"Too many tries. Wait a minute."},429):v(await z(e,"who|"+u).whois(u).catch(m=>({v:null,why:M(m.message,160)}))):v({error:"Invalid"},400)}if(n==="sun"){let u=r.method==="POST"?await r.json():{l:[[+i.lat,+i.lon]]};if(!Array.isArray(u.l)||u.l.length>40)return v({error:"Invalid"},400);let m=new Map,g=u.l.map(()=>null);u.l.forEach((b,y)=>{if(!(Math.abs(b?.[0])<=84)||!(Math.abs(b?.[1])<=180))return;let P=sn(b[0],b[1]).map(Math.floor).join("/");m.get(P)?.push(y)||m.set(P,[y])});let w=await N3();return await Promise.all([...m].slice(0,12).map(async([b,y])=>{let P=await z(e,"sun|"+b).skyline(b,y.map(E=>[u.l[E][0],u.l[E][1]]),w).catch(()=>null);y.forEach((E,x)=>{g[E]=P?.[x]??null})})),g.every(b=>b===null)&&g.length?v({error:"Busy"},503):v({l:g})}if(n==="where"&&r.method==="POST"){let u=await r.json();return!Array.isArray(u.l)||u.l.length>6e3?v({error:"Invalid"},400):v({l:u.l.map(m=>Number.isFinite(m?.[0])&&Number.isFinite(m?.[1])?[...C1(m[0],m[1])||["",""],R3(m[0],m[1])]:null)})}if(n==="imgs"&&r.method==="POST"){let u=await r.json();return!Array.isArray(u.l)||u.l.length>20?v({error:"Invalid"},400):v({l:await Promise.all(u.l.map(async m=>{try{let g=await k1({...e,GOOGLE_PLACES_KEY:""},{n:1,o:a.origin,site:M(m?.site,600),name:M(m?.name,120),city:M(m?.city,80),cc:M(m?.cc,2)});return{...g.l[0]||{},...g.site?{site:g.site}:{}}}catch{return null}}))})}if(n==="pics"&&i.state)return v(await z(e,"galq").galState());if(n==="pics"){let u=l(y=>typeof y=="string"&&y.length<600&&/^https:\/\/[^/]+\.[a-z]{2,}(\/|$)/i.test(y),"ok");if(r.method==="GET")return u(i.web)?v({l:await z(e,"gal|"+i.web).gallery(i.web).catch(()=>[])}):v({error:"Invalid"},400);let m=Fe(r);if(!m||!(await be(e,m).read())?.who)return v({error:"Continue with Google"},401);let g=await r.json(),w=(Array.isArray(g.l)?g.l:[]).filter(u).slice(0,12),b=await Promise.all(w.map(y=>z(e,"gal|"+y).gallery(y).then(P=>P.length,()=>-1)));return v({n:b})}if(n==="face"){let u=M(i.n||"",60),m=M(i.web||"",600),g=M(i.src||"",600);return!u||!/^https:\/\//.test(g)?v({error:"Invalid"},400):v({f:await z(e,"face|"+g+"|"+Ue(u)).face(m,g,u).catch(()=>null)})}if(n==="img")return v(await k1(e,{...i,o:a.origin}));let c=n.match(/^profile\/(\w{16,32})(\/follow|\/followers)?$/);if(c){let u=s(c[1]),m=r.headers.get("x-secret")||"",g=l(()=>v({error:"Only the owner can change this profile"},403),"no");if(c[2]==="/followers"){let b=await u.followers(m);return b?v(b):g()}if(c[2]==="/follow"){let b=await r.json();if(!/^\w{16,32}$/.test(b.code)||b.code===c[1])return v({error:"Invalid"},400);if(!await s(b.code).own(m))return g();let y=await d2(b.code),P=r.method==="DELETE"?await u.unfollow(y):await u.follow(y,{name:M(b.name,40),code:b.reveal?b.code:null,at:Date.now()});return!P&&r.method!=="DELETE"?v({error:"This list is not shared right now"},404):(P&&await o.set(c[1],P),v({followers:P?.followers||0}))}if(r.method==="DELETE")return await u.wipe(m)?(await o.set(c[1],null),v({ok:1})):g();if(r.method==="PUT"){let b=await r.text();if(b.length>4e5)return v({error:"The list is too large"},413);let y=JSON.parse(b);if(!Array.isArray(y.places))return g();let P=await u.write(m,{name:M(y.name,40),pub:!!y.pub&&!!M(y.name,40).trim(),role:p2.includes(y.role)?y.role:"",work:M(y.work,80),cv:(Array.isArray(y.cv)?y.cv:[]).slice(0,12).map(E=>M(E,100)),places:y.places.slice(0,800).map(E=>({...Gu(E),saved:Number.isFinite(E.saved)?E.saved:null}))});return P?(await o.set(c[1],P),v({ok:1,followers:P.followers})):g()}let w=await u.read();return w?v(w):v({error:"This list is not shared right now"},404)}let h=n.match(/^plan\/([\w-]{12,24})(\/vote)?$/);if(h){let u=e.PLAN.get(e.PLAN.idFromName(h[1])),m;if(h[2]&&r.method==="POST"){let g=await r.json();if(!M(g.name,40).trim()||!/^[\w-]{16,40}$/.test(g.voter)||!Array.isArray(g.yes))return v({error:"Add your name"},400);m=await u.vote(g.voter,M(g.name,40).trim(),[...new Set(g.yes)].filter(Number.isInteger).filter(w=>w>=0&&w<3))}else m=await u.read();return m?v(m):v({error:"This invitation no longer exists"},404)}let d=!!e.OWNER_KEY&&e.OWNER_KEY!=="choose-a-long-code"&&r.headers.get("x-key")===e.OWNER_KEY,p=n.match(/^top\/(\w{16,32})$/);if(p&&!d)return v({error:"Not allowed"},403);if(p&&r.method==="PUT"){let u=await s(p[1]).verify();return u?(await o.set(p[1],u),v({ok:1})):v({error:"Not found"},404)}if(p&&r.method==="DELETE")return await o.block(p[1]),v({ok:1});if(n==="setup"&&r.method==="POST"){if(e.LIMIT&&!(await e.LIMIT.limit({key:"setup"+(r.headers.get("cf-connecting-ip")||"x")})).success)return v({error:"Too many tries. Wait a minute."},429);let u=await r.json(),m=Fe(r),g=m&&(await be(e,m).read())?.who;if(!g)return v({error:"Log in with Google first. This page comes back by itself."},401);let w=[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(u.code||""))))].map(y=>y.toString(16).padStart(2,"0")).join(""),b=String(u.key||"").trim();if(w!==(e.SETUP_HASH||O3))return v({error:"This link does not work."},403);if(/^[0-9a-f]{64}$/i.test(b))return(await fetch((e.SERP_BASE||"https://serpapi.com")+"/account.json?"+new URLSearchParams({api_key:b}),{signal:AbortSignal.timeout(9e3)}).catch(()=>null))?.ok?await z(e,"owner").setKey(g,b,"skey")?(ta=null,v({ok:1,s:1})):v({error:"Only the owner can change this."},403):v({error:"SerpApi does not accept the key."},400);if(!/^AIza[\w-]{30,45}$/.test(b))return v({error:"That does not look like a key from Google or SerpApi."},400);try{await Eo({...e,GOOGLE_PLACES_KEY:b},"places:searchText","places.id",{textQuery:"Restaurant Copenhagen",pageSize:1})}catch(y){return v({error:"Google does not accept the key yet. "+y.message+"."},400)}return await z(e,"owner").setKey(g,b)?(ta=null,v({ok:1})):v({error:"Only the owner can change this."},403)}if(n==="caps"){let u=0,m=Fe(r),g=!!m&&await be(e,m).touch().catch(b=>(u=/exceeded allowed|free tier/i.test(b.message)?1:0)>0),w=v({me:g,...u?{full:u}:{},look:!!(e.BROWSER&&e.AI),tables:!0,gtables:!!e.SERPAPI_KEY,agent:!!e.ANTHROPIC_API_KEY,lite:!!e.AI,google:!!e.GOOGLE_CLIENT_ID,photos:!!e.GOOGLE_PLACES_KEY});return g&&!u&&w.headers.append("set-cookie",`gi=${m}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=${400*86400}${a.protocol==="https:"?"; Secure":""}`),w}if(n==="me"){let u=Fe(r),m=u&&(await be(e,u).read())?.who;if(!m)return v({error:"Continue with Google"},401);let g=z(e,"me|"+m);if(r.method==="GET"){let P=await g.loadMe();return a.searchParams.has("n")?v({n:P?JSON.parse(P.t).l.length:0}):P?new Response(P.t,{headers:{"content-type":"application/json","cache-control":"no-store","x-at":String(P.at)}}):v({l:[]})}let w=await r.text();if(w.length>6e6)return v({error:"Too large"},413);let b=JSON.parse(w);if(!Array.isArray(b.l)||b.l.length>12e3)return v({error:"Invalid"},400);let y=await g.saveMe(w,+b.at||0);return y?v({at:y}):v({error:"Another device was first"},409)}if(n==="books"){let u=Fe(r),m=u&&(await be(e,u).read())?.who,g=m&&await z(e,"me|"+m).loadMe();if(!g)return v({error:"Continue with Google"},401);let w=JSON.parse(g.t).l,b=w.filter(P=>/^https:/.test(P.web||P.booking||"")),y=+i.n||0;return v({all:w.length,web:b.length,l:await Promise.all(b.slice(y,y+40).map(async P=>{let E=await z(e,"book|"+M(P.booking||P.web,600)).book(M(P.booking||P.web,600));return[P.name,P.city,E.p||"-",M(E.id||E.why,120)].join(" | ")}))})}if(n==="free"){let u=Fe(r),m=u&&(await be(e,u).read())?.who,g=m&&await z(e,"me|"+m).loadMe();if(!g)return v({error:"Continue with Google"},401);if(!yt.test(i.date)||!vt.test(i.time))return v({error:"Invalid"},400);let w=ke(i.where||""),b=+i.n||0,y=JSON.parse(g.t).l.filter(_=>!w||[_.ar,_.city,_.cc].some(T=>ke(T||"")===w)),P=Date.now();if(i.systems){let _=y.filter(C=>C.web||C.booking),T={},k={};return await Promise.all(_.slice(b,b+450).map(async C=>{let L=M(C.web||C.booking,600),F=await z(e,"book|"+L).book(L).catch(()=>({k:"fail"})),re=F.p||F.k||"?";T[re]=(T[re]||0)+1,i.systems===re&&(k[re]||=[]).push(C.name+" | "+L+" | "+M(F.id||F.u||F.why,120))})),v({of:_.length,n:T,l:(k[i.systems]||[]).slice(0,120)})}let E=await Promise.all(y.slice(b,b+40).map(async _=>{let T=await z(e,Ue(M(_.name,120)+" "+M(_.city,80))).slots({own:1,name:M(_.name,120),city:M(_.city,80),ar:M(_.ar,60),cc:M(_.cc,2),web:M(_.web||_.booking,600),date:i.date,time:i.time,pax:Math.min(20,Math.max(1,+i.pax||2))}).catch(()=>({}));return[_.name,T.slots?T.slots.length?"free "+T.slots.map(k=>k.time).join(" "):"full":T.u?"check "+T.u:(T.k||"unknown")+(i.why?" "+[_.lat,_.lon,_.ap,_.dr,_.lid?"shared":""].join(" "):"")]})),x=i.why?JSON.parse(g.t).img||{}:0;return i.nopic?v(y.filter(_=>!x[_.id]?.u&&_.web).slice(b,b+60).map(_=>_.name+" | "+_.web)):v({places:y.length,...x?{pictures:y.filter(_=>x[_.id]?.u).length,websites:y.filter(_=>_.web).length,waiting:y.filter(_=>!x[_.id]?.u&&_.web&&!x[_.id]?.w).length}:{},ms:Date.now()-P,l:E.map(_=>_.join(" | "))})}if(n==="gift"){let u=Fe(r),m=u&&await be(e,u).read();if(!m?.who)return v({error:"Continue with Google first"},401);if(r.method==="GET")return v({mail:!!m.mh,l:m.mh?await z(e,"mail|"+m.mh).gifts():[]});if(e.LIMIT&&!(await e.LIMIT.limit({key:"g"+m.who})).success)return v({error:"Too many tries. Wait a minute."},429);let g=await r.json();return/^[^\s@]{1,64}@[^\s@]+\.[a-z]{2,}$/i.test(g.to||"")?!/^[\w-]{20,60}$/.test(g.id||"")||!await z(e,"shelf|"+g.id).has()?v({error:"Pick the list again"},400):(await z(e,"mail|"+await Wu(g.to)).gift({id:g.id,title:M(g.title,80),by:M(g.by,40),at:Date.now()}),v({ok:1})):v({error:"That does not look like a Google address"},400)}if(n==="move"&&r.method==="POST"){let u=await r.text();if(u.length>6e6)return v({error:"The collection is too big to move"},413);let m=JSON.parse(u);if(!Array.isArray(m.l)||!m.l.length)return v({error:"There is nothing to move"},400);let g=crypto.randomUUID();return await be(e,"move-"+g).pack(u,Fe(r)||""),v({code:g})}if(n.startsWith("move/")&&r.method==="POST"){let u=n.slice(5);if(!/^[\w-]{36}$/.test(u))return v({error:"Not found"},404);let m=await be(e,"move-"+u).unpack();return m?new Response(m.t,{headers:{"content-type":"application/json","cache-control":"no-store",...m.sid?{"set-cookie":`gi=${m.sid}; Path=/api; HttpOnly; SameSite=Lax; Max-Age=${400*86400}${a.protocol==="https:"?"; Secure":""}`}:{}}}):v({error:"This link has been used or is too old"},404)}if(n==="inbox")return/^[\w-]{12,60}$/.test(i.t||"")?v({l:await e.INBOX.get(e.INBOX.idFromName(i.t)).take()}):v({error:"Invalid"},400);if(n==="push"&&r.method==="GET")return v({key:(await o.keys()).pub});if(n==="slots"){let u=Math.min(20,Math.max(1,+i.pax||2));return!yt.test(i.date)||!vt.test(i.time)?v({error:"Invalid time"},400):M(i.q,200).trim()?v(await z(e,Ue(i.q)).slots({q:M(i.q,200),token:"",date:i.date,time:i.time,pax:u,web:M(i.web,600),name:M(i.name,120),city:M(i.city,80),cc:M(i.cc,2)})):v({error:"Invalid"},400)}if(n==="saw"&&r.method==="POST"){let u=await r.json();return e.LIMIT&&!(await e.LIMIT.limit({key:"s"+(r.headers.get("cf-connecting-ip")||"x")})).success?v({error:"Too many tries. Wait a minute."},429):!u.name||!yt.test(u.date)||!vt.test(u.time)?v({error:"Invalid"},400):(await z(e,Ue(M(u.name,120)+" "+M(u.city,80))).saw({ok:!!u.ok,date:u.date,time:u.time,pax:Math.min(20,Math.max(1,+u.pax||2))}),await z(e,"seenlog").note({n:Ue(M(u.name,120),M(u.city,80)),ok:!!u.ok,d:u.date,h:u.time,p:Math.min(20,Math.max(1,+u.pax||2)),at:Date.now()}),v({ok:1}))}if(n==="gfill"){let u=Fe(r),m=u&&(await be(e,u).read())?.who;if(!m||!await z(e,"owner").isOwn(m))return v({error:"Only the owner"},401);let g=z(e,"gfill");if(!i.go)return v(await g.fill()||{});let w=await z(e,"me|"+m).loadMe(),b=ke(i.go),y=(w?JSON.parse(w.t).l:[]).filter(P=>(b==="all"||[P.ar,P.city,P.cc].some(E=>ke(E||"")===b))&&P.name&&(P.web||P.booking)).map(P=>({name:M(P.name,120),city:M(P.city||"",80)}));return v(await g.fill({l:y}))}if(n==="aikey"){let u=Fe(r),m=u&&(await be(e,u).read())?.who,g=z(e,"owner");if(!m||!await g.isOwn(m))return v({error:"Only the owner of this Cerino can do this. Continue with Google first."},401);let w=l(async()=>{let x=await g.aiGet();return Object.fromEntries([...y1.map(_=>_[0]),"BROWSERLESS_KEY","APIFY_KEY","JEFF_KEY"].map(_=>[_,!!(e[_]||x[_])]))},"have");if(i.jeff){rn=0;let x=l((k,...C)=>["press",`Wanted: 2 guests on Friday 29 January 2027, around 19:00
Done so far: nothing
The page says:
`+yi(k),{...Object.fromEntries(C.map((L,F)=>["b"+F,yi(L)])),none:""}],"W"),_=[["free","google",`LAMAR
Party 2
Date Fri, Jan 29
Time 7:00 PM
8:30 PM
9:00 PM
Booking times are provided in partnership with easyTable`],["full","google",`LAMAR
Party 2
Date Sun, Jan 10
Time 7:00 PM
There are no tables available from 5:00 PM to 9:00 PM.`],["person","google","Our systems have detected unusual traffic from your computer network. Please show you are not a robot"],["b2",...x("Velkommen","Menukort","Gavekort","Find et bord","Kontakt")],["b1",...x("Bienvenue au bistrot","La carte","R\xE9server une table","Bons cadeaux","Nous contacter")],["b3",...x("Ouvert du mardi au samedi","\xC0 propos","Privatisation","Presse","Je r\xE9serve")],["b0",...x("Une table pour deux","Voir les disponibilit\xE9s","Notre histoire","Recrutement")],["b2",...x("Bienvenidos","Carta","Nuestra historia","Reservar mesa","Prensa")],["b1",...x("Benvenuti","Chi siamo","Prenota un tavolo","Contatti")],["none",...x("Notre histoire","La carte","Bons cadeaux","Presse","Recrutement")]],T=[];for(let[k,C,L,F]of _){let re=Date.now(),de=await nn(e,C,L,F);T.push([k,de?.c||"",de?Math.round(de.p*100):0,Date.now()-re].join(" "))}return v(T)}if(r.method==="GET")return v({...await w(),tried:(await g.aiGet()).JEFF_TRY||"",cap:await g.serpCap(),used:await g.serpUsed()});let b=await r.json();if(b.k==="SERP_CAP"){let x=Math.round(+b.v);return x>=0&&x<=5e6?(await g.aiSet(m,"SERP_CAP",x?String(x):""),v({...await w(),cap:await g.serpCap(),used:await g.serpUsed()})):v({error:"Write a number of lookups a month."},400)}if(b.k==="APIFY_KEY"){let x=M(String(b.v||"").trim(),300);if(x){let _=await fetch("https://api.apify.com/v2/users/me?token="+encodeURIComponent(x)).then(T=>T.status,()=>0);if(_!==200)return v({error:_===401?"That token was not accepted. Copy it again.":"The token could not be tried just now ("+_+")."},400)}return await g.aiSet(m,b.k,x),Wa=null,v(await w())}if(b.k==="JEFF_KEY"){let x=M(String(b.v||"").trim(),400);if(x){let _=await Qu(e,x,"There are no tables available from 5 PM to 9 PM.",...b1.google).then(T=>T.status,()=>0);if(await g.aiSet(m,"JEFF_TRY",_+" "+new Date().toISOString().slice(0,16)),_!==200)return v({error:_===401||_===403?"That key was not accepted. Copy it again.":_===402?"Jeff says the plan is not active yet.":"The key could not be tried just now ("+_+")."},400)}return await g.aiSet(m,b.k,x),Wa=null,rn=0,v(await w())}if(b.k==="BROWSERLESS_KEY"){let x=M(String(b.v||"").trim(),300);return x&&!/^[\w-]{16,}$/.test(x)?v({error:"That does not look like a Browserless token. Copy it again."},400):(await g.aiSet(m,b.k,x),Wa=null,v(await w()))}let y=y1.find(x=>x[0]===b.k);if(!y)return v({error:"Invalid"},400);let P=M(String(b.v||"").trim(),300),E="";if(P){let x=await fetch(y[1].replace("chat/completions","models"),{headers:{authorization:"Bearer "+P},signal:AbortSignal.timeout(9e3)}).then(T=>T.ok?T.json():null).then(T=>(T?.data||[]).map(k=>k.id)).catch(()=>[]);E=[/gpt-oss-120/,/qwen/,/llama.*70/,/gpt-oss/,/./].map(T=>x.find(k=>T.test(k)&&!/whisper|guard|embed|tts/i.test(k))).find(Boolean)||y[2];let _=await Zu(y[1],P,E,[{role:"user",content:"Answer with the one word ok"}]).catch(()=>({s:0}));if(_.s!==void 0)return v({error:_.s===401||_.s===403?"That key was not accepted. Copy it again.":"The key could not be tried just now ("+_.s+"). Try again in a minute."},400)}return await g.aiSet(m,y[0],P),await g.aiSet(m,y[0]+":m",P?E:""),Wa=null,delete hi[y[0]],v(await w())}if(n==="helper"){let u=(r.headers.get("sec-websocket-protocol")||"").replace(/^key\./,"");if(r.headers.get("upgrade")==="websocket")return await z(e,"owner").helpOk(u)?(async()=>{let b=await z(e,"helpdesk").fetch(r);return new Response(null,{status:101,webSocket:b.webSocket,headers:{"sec-websocket-protocol":"key."+u}})})():v({error:"Wrong key"},401);let m=Fe(r),g=m&&(await be(e,m).read())?.who,w=g&&await z(e,"owner").helpKey(g);return w?v({key:w,online:await z(e,"helpdesk").helpers()}):v({error:"Only the owner can see this."},403)}if(n==="look"){let u=Fe(r),m=u&&(await be(e,u).read())?.who;if(!m)return v({error:"Continue with Google"},401);let g=r.method==="POST"?await r.json():i,w=/^https:\/\//.test(g.web||"")?M(g.web,600):"";if(!w||!yt.test(g.date)||!vt.test(g.time))return v({error:"Invalid"},400);let b=await xo(e,{...g,web:w});if(!b||b==="!")return v({k:"no"});if(!await z(e,"agentme|"+m+new Date().toISOString().slice(0,10)).spend(await z(e,"helpdesk").helpers()?400:25))return v({k:"busy"});let y=await z(e,"look|"+b).agent(b,{date:g.date,time:g.time,pax:Math.min(20,Math.max(1,+g.pax||2))}),{way:P,...E}=y;return v({...E,u:b})}if(n==="slow"){let u=Fe(r),m=u&&(await be(e,u).read())?.who;if(!m)return v({error:"Continue with Google"},401);let g=z(e,"slow|"+m);if(r.method==="GET"){if(i.next){let b=await g.slowTake();return v(b||{wait:1})}return i.tell?(/^bord-[\w-]{36}$/.test(i.tell)&&await g.slowTell(i.tell),v({ok:1})):i.stop?(await g.slowStop(),v({ok:1})):v(await g.slowGet())}let w=await r.json();if(w.jeff){if(!await z(e,"slowjeff|"+m+new Date().toISOString().slice(0,10)).spend(3e3))return v({});let b={};for(let[y,P]of Object.entries(w.jeff.o||{}).slice(0,25))/^\w{1,12}$/.test(y)&&(b[y]=M(P,90));return w.jeff.k!=="google"&&Object.keys(b).length<2?v({}):v(await nn(e,w.jeff.k==="google"?"google":"press",o2(w.jeff.s),b)||{})}return Array.isArray(w.ask)?await z(e,"slowask|"+m+new Date().toISOString().slice(0,10)).spend(300)?v({t:await z(e,"brain").turn([{role:"system",content:Ko},{role:"user",content:M(w.ask.at(-1)?.content,14e3)}])}):v({error:"Enough for today"},429):w.at?(await g.slowPut(w),v({ok:1})):!yt.test(w.date)||!vt.test(w.time)||!Array.isArray(w.l)||!w.l.length||w.l.length>400?v({error:"Invalid"},400):v(await g.slowSet({city:M(w.city,80),where:M(w.where,80),date:w.date,time:w.time,pax:Math.min(20,Math.max(1,+w.pax||2)),topic:/^bord-[\w-]{36}$/.test(w.topic||"")?w.topic:"",l:w.l.map(b=>({id:M(b.id,80),name:M(b.name,120),city:M(b.city,80),ar:M(b.ar,80),web:/^https:\/\//.test(b.web||"")?M(b.web,600):"",gu:/^https:\/\/www\.google\.com\/maps\/reserve\/v\/dine\/c\/[\w-]+$/.test(b.gu||"")?b.gu:""}))}))}if(n==="round"){let u=Fe(r),m=u&&(await be(e,u).read())?.who;if(!m)return v({error:"Continue with Google"},401);let g=z(e,"round|"+m);if(r.method==="GET"&&!i.go){let y=await g.round()||{};if(i.tell)return/^bord-[\w-]{36}$/.test(i.tell)&&await g.tellMe(i.tell),v({ok:1});if(i.towns){let x=await z(e,"me|"+m).loadMe(),_={};for(let T of x?JSON.parse(x.t).l:[])/^https:/.test(T.web||T.booking||"")&&(_[T.ar||T.city]=(_[T.ar||T.city]||0)+1);return v(Object.entries(_).sort((T,k)=>k[1]-T[1]).slice(0,14))}if(!i.sum)return v(y);let P={},E=0;for(let x of Object.values(y.r||{}))P[x.k]=(P[x.k]||0)+1,x.t?.some(_=>Math.abs(He(_)-He(y.time))<=120)&&E++;return v({city:y.city,goo:Object.values(y.r||{}).filter(x=>x.k!=="ok"&&x.gu).length,of:y.of,done:y.done,secs:y.secs,phase:y.phase,via:y.via,n:P,free:E,serp:await z(e,"owner").serpUsed(),...i.why?{via:void 0,hosts:Object.values(y.r||{}).filter(x=>x.k==="ok").reduce((x,_)=>{let T="";try{T=new URL(_.u).hostname}catch{}return x[T]=(x[T]||0)+1,x},{}),late:Object.values(y.r||{}).filter(x=>x.k===i.why).map(x=>(x.h||"")+" "+(x.w||""))}:{}})}let w=r.method==="GET"?await(async()=>{let y=await z(e,"me|"+m).loadMe(),P=ke(i.go);return{city:i.go,date:i.date,time:i.time,pax:i.pax,nog:i.nog?1:0,chk:1,l:(y?JSON.parse(y.t).l:[]).filter(E=>[E.ar,E.city,E.cc].some(x=>ke(x||"")===P)&&/^https:/.test(E.web||E.booking||"")).slice(0,400).map(E=>({id:E.id,name:E.name,city:E.city||"",ar:E.ar||"",web:E.web||E.booking,fav:E.fav?1:0}))}})():await r.json();if(!yt.test(w.date)||!vt.test(w.time)||!Array.isArray(w.l)||!w.l.length||w.l.length>400)return v({error:"Invalid"},400);if(!await z(e,"roundme|"+m+new Date().toISOString().slice(0,10)).spend(await z(e,"helpdesk").helpers()||await z(e,"owner").isOwn(m)?200:6))return v({error:"The agents have done six rounds for you today. They are back tomorrow."},429);let b=w.l.filter(y=>/^https:\/\//.test(y?.web||"")&&y.id).map(y=>({id:M(y.id,60),name:M(y.name,120),city:M(y.city,80),ar:M(y.ar,60),web:M(y.web,600),...y.fav?{fav:1}:{}}));return v(await g.round({l:b,city:M(w.city,60)||"Your places",date:w.date,time:w.time,pax:Math.min(20,Math.max(1,+w.pax||2)),...w.nog?{nog:1}:{},...w.chk?{chk:1}:{},topic:/^bord-[\w-]{36}$/.test(w.topic||"")?w.topic:""}))}if(n==="quick"){let u=Fe(r),m=u&&(await be(e,u).read())?.who;if(!m)return v({error:"Continue with Google to check tables"},401);let g=r.method==="GET"&&await z(e,"owner").isOwn(m);if(r.method==="GET"&&!g)return v({error:"Invalid"},400);let w=g?{date:i.date,time:i.time,pax:i.pax,l:JSON.parse((await z(e,"me|"+m).loadMe())?.t||'{"l":[]}').l.filter(E=>ke(E.ar||E.city||"")===ke(i.town||"")&&/^https:/.test(E.web||E.booking||"")).slice(0,320).map(E=>({id:E.id,name:E.name,city:E.city||"",ar:E.ar||"",web:E.web||E.booking}))}:await r.json();if(!yt.test(w.date)||!vt.test(w.time)||!Array.isArray(w.l)||w.l.length>(g?320:40))return v({error:"Invalid"},400);if(e.LIMIT&&!(await e.LIMIT.limit({key:"q"+m})).success)return v({error:"Too many tries. Wait a minute."},429);let b={date:w.date,time:w.time,pax:Math.min(20,Math.max(1,+w.pax||2))},y={},P=Date.now();if(await Promise.all(w.l.map(async E=>{if(!/^https:\/\//.test(E?.web||"")||!E.id)return;let x={name:M(E.name,120),city:M(E.city,80),ar:M(E.ar,60),web:M(E.web,600)},_=M(E.id,60),T=z(e,"gtok|"+Ue(x.name+" "+x.city)).gtok().catch(()=>""),k=l(async()=>{let L=await z(e,"ask|"+Ue(x.web)).askU({...x,...b});if(L==="!"){let re=await v1(e,{...x,...b});return re?.slots?{k:"ok",t:re.slots.map(de=>de.time),u:re.slots[0]?.link||x.web}:{k:"more"}}if(!L){let re=await z(e,"book|"+x.web).book(x.web).catch(()=>({}));return{k:"no",by:M(re.p||"",20)}}let F=await z(e,"look|"+L).known(b);return F.v?.k==="ok"?{k:"ok",t:F.v.times,u:L}:F.v?{k:F.v.k}:{k:"more"}},"run"),C=await Promise.race([k().catch(()=>({k:"more"})),new Promise(L=>setTimeout(()=>L({k:"more"}),4500))]);if(C.k!=="ok"){let L=await T;L&&L!=="-"&&(C.gu="https://www.google.com/maps/reserve/v/dine/c/"+L)}y[_]=C})),g){let E={};for(let x of Object.values(y)){let _=x.k+(x.by?" "+x.by:"");E[_]=(E[_]||0)+1}return v({town:i.town,of:w.l.length,ms:Date.now()-P,n:E,free:Object.values(y).filter(x=>x.t?.some(_=>Math.abs(He(_)-He(b.time))<=120)).length,google:Object.values(y).filter(x=>x.gu).length})}return v({ms:Date.now()-P,date:b.date,time:b.time,pax:b.pax,r:y})}if(n==="seen")return v({l:await z(e,"seenlog").note()});if(n==="check"){let u=Fe(r),m=u&&(await be(e,u).read())?.who;if(!m)return v({error:"Continue with Google to check tables"},401);if(r.method==="GET"){if(!/^[a-z0-9]{6,20}$/.test(i.c||""))return v({error:"Invalid"},400);let y=await z(e,"check|"+m+"|"+i.c).round()||{};return v({done:y.done,r:y.r||{},...i.via?{via:y.via,secs:y.secs}:{}})}let g=i.one&&await z(e,"owner").isOwn(m)?0:await r.json(),w=(g.l||[]).filter(y=>y?.id&&y.name&&yt.test(y.d)&&vt.test(y.t)).slice(0,12).map(y=>({id:M(y.id,60),name:M(y.name,120),city:M(y.city,80),ar:M(y.ar,60),web:/^https:\/\//.test(y.web||"")?M(y.web,600):"",d:y.d,t:y.t}));if(!w.length)return v({error:"Invalid"},400);if(!await z(e,"checkme|"+m+new Date().toISOString().slice(0,10)).spend(await z(e,"owner").isOwn(m)?1e3:40))return v({error:"You have checked forty times today. Try again tomorrow."},429);let b=Date.now().toString(36)+Math.random().toString(36).slice(2,6);return await z(e,"check|"+m+"|"+b).round({l:w,chk:1,city:"Your places",date:w[0].d,time:w[0].t,pax:Math.min(20,Math.max(1,+g.pax||2)),topic:""}),v({c:b})}if(n==="remind"&&r.method==="POST"){let u=await r.json();return!/^[\w-]{12,60}$/.test(u.topic||"")||!Array.isArray(u.l)||u.l.length>90?v({error:"Invalid"},400):(await z(e,"rem|"+u.topic).rem({topic:u.topic,l:u.l.filter(m=>Number.isFinite(m?.at)&&m.at>Date.now()).map(m=>({at:m.at,title:M(m.title,90),body:M(m.body,240),url:"/#bookings"})).sort((m,g)=>m.at-g.at)}),v({ok:1}))}if(n==="reserve"){let u=Fe(r),m=u&&(await be(e,u).read())?.who;if(!m)return v({error:"Continue with Google first"},401);if(r.method==="GET"){if(!/^[a-z0-9]{8,24}$/.test(i.c||""))return v({error:"Invalid"},400);let x=await z(e,"bk|"+m+"|"+i.c).bk();return v(x?{k:x.k,said:x.said,dl:x.dl,miss:x.miss,u:x.u,times:x.times,...x.logs?{logs:x.logs,got:x.got,but:x.but,why:x.why}:{}}:{k:"link"})}let g=await r.json(),w=await z(e,"owner").isOwn(m),b=g.who||{},y=w&&g.dry?1:0;if(!/^[a-z0-9]{8,24}$/.test(g.c||"")||!yt.test(g.date)||!vt.test(g.time)||!/^https:\/\//.test(g.web||"")||!g.name)return v({error:"Invalid"},400);let P={first:M(b.first,40).trim(),last:M(b.last,40).trim(),email:M(b.email,90).trim(),phone:M(b.phone,24).replace(/[^+\d ]/g,"").trim(),note:M(b.note,200).trim()};if(!P.first||!P.last||!/^\S+@\S+\.\w{2,}$/.test(P.email)||!/^\+\d[\d ]{6,}$/.test(P.phone))return v({error:"Write your full name, your email and your phone number with the country code, like +45."},400);if(!await z(e,"bkme|"+m+new Date().toISOString().slice(0,10)).spend(y?1e3:8))return v({error:"Eight bookings a day is the most."},429);let E=await xo(e,{web:M(g.web,600),name:M(g.name,120),city:M(g.city,80),ar:M(g.ar,60),date:g.date,time:g.time,pax:Math.min(20,Math.max(1,+g.pax||2))},1);return v(E?await z(e,"bk|"+m+"|"+g.c).bk({url:E,date:g.date,time:g.time,pax:Math.min(20,Math.max(1,+g.pax||2)),who:P,dry:y}):{k:"no",u:M(g.web,600)})}if(n==="sys"&&r.method==="POST"){let u=await r.json();return!Array.isArray(u.l)||u.l.length>40?v({error:"Invalid"},400):v({l:await Promise.all(u.l.map(async m=>{let g=/^https:\/\//.test(m?.web||"")?M(m.web,600):"";if(!g)return{k:"nosite"};try{let w=M1(await z(e,"book|"+g).book(g),M(m.name,120),M(m.city,80)+" "+M(m.ar,60));return w1.includes(w.p)&&w.id?{p:w.p,i:w.id,u:w.p==="sevenrooms"?"":Ua(w,{web2:g})}:{p:w.p||"",k:w.k||"",u:w.k==="soon"?"":w.p==="zenchef"?"https://bookings.zenchef.com/results?rid="+w.id:w.k==="unread"?g:Ua(w,{web2:g})}}catch{return{k:"soon"}}}))})}if(n==="evening"&&r.method==="POST"){let u=await r.json(),m=Math.min(20,Math.max(1,+u.pax||2));if(!Array.isArray(u.l)||u.l.length>40)return v({error:"Invalid"},400);let{readable:g,writable:w}=new TransformStream,b=w.getWriter(),y=new TextEncoder,P=l(E=>b.write(y.encode(JSON.stringify(E)+`
`)).catch(()=>{}),"out");return t.waitUntil(Promise.all(u.l.map(async(E,x)=>{let _=null;try{/^[\w-]{1,80}$/.test(E?.[0]||"")&&yt.test(E[1])&&/^(12:30|19:00)$/.test(E[2])&&w1.includes(E[3]||"sevenrooms")&&(_=[...new Set(await z(e,"free|"+(E[3]||"sevenrooms")+"|"+E[0]).evening(E[3]||"sevenrooms",E[0],E[1],m,E[2]))].filter(T=>/^\d\d:\d\d$/.test(T)).sort())}catch{}await P([x,_])})).finally(()=>b.close().catch(()=>{}))),new Response(g,{headers:{"content-type":"application/x-ndjson","cache-control":"no-store","content-encoding":"identity"}})}if(n==="dir"&&r.method==="GET"){let u=Date.now(),m=+i.lat,g=+i.lon,w=Math.floor(m*4)+"/"+Math.floor(g*4);if(!i.name||!(Math.abs(m)<=90)||!(Math.abs(g)<=180))return v({error:"Invalid"},400);let b=await z(e,"square|"+w).square(w,[[M(i.name,120),m,g,1]]).catch(y=>M(String(y),200));return v({l:b,square:w,ms:Date.now()-u})}if(n==="dir"&&r.method==="POST"){let u=await r.json();if(!Array.isArray(u.l)||u.l.length>400)return v({error:"Invalid"},400);let m=new Map,g=u.l.map(()=>null);u.l.forEach((b,y)=>{if(!Array.isArray(b)||!(Math.abs(b[1])<=90)||!(Math.abs(b[2])<=180))return;let P=Math.floor(b[1]*4)+"/"+Math.floor(b[2]*4);m.get(P)?.push(y)||m.set(P,[y])}),await Promise.all([...m].slice(0,45).map(async([b,y])=>{let P=await z(e,"square|"+b).square(b,y.map(E=>[M(u.l[E][0],120),+u.l[E][1],+u.l[E][2],u.l[E][3]?1:0])).catch(()=>0);y.forEach((E,x)=>{g[E]=P?P[x]||null:0})}));let w=new Map;return u.l.forEach((b,y)=>{if(g[y]!==null||!Array.isArray(b))return;let P=b[3]?.11:.006,E=P/Math.max(.2,Math.cos(b[1]*Math.PI/180)),x=Math.floor(b[1]*4)+"/"+Math.floor(b[2]*4);for(let _ of new Set([[P,0],[-P,0],[0,E],[0,-E],[P,E],[-P,-E],[P,-E],[-P,E]].map(([T,k])=>Math.floor((b[1]+T)*4)+"/"+Math.floor((b[2]+k)*4))))_!==x&&(w.get(_)?.push(y)||w.set(_,[y]))}),await Promise.all([...w].sort((b,y)=>y[1].length-b[1].length).slice(0,Math.max(0,46-Math.min(45,m.size))).map(async([b,y])=>{let P=await z(e,"square|"+b).square(b,y.map(E=>[M(u.l[E][0],120),+u.l[E][1],+u.l[E][2],u.l[E][3]?1:0])).catch(()=>[]);y.forEach((E,x)=>{g[E]||=P[x]||null})})),v({l:g})}if(n==="pick"&&r.method==="POST"){let u=await r.json();return!Array.isArray(u.l)||u.l.length>40?v({error:"Invalid"},400):(await Promise.all(u.l.filter(m=>/^https:\/\//.test(m?.[0]||"")&&(!m[1]||/^https:\/\//.test(m[1]))).map(m=>z(e,"site7|"+M(m[0],600)).pick(M(m[1],700)).catch(()=>0))),v({ok:1}))}if(n==="pic"){if(e.LIMIT&&!(await e.LIMIT.limit({key:"p"+(r.headers.get("cf-connecting-ip")||"x")})).success)return v({error:"Too many tries. Wait a minute."},429);let u=(i.site||"").split(",").filter(m=>/^[a-z0-9.-]+\.[a-z]{2,}(\/[\w/.-]*)?$/i.test(m)).slice(0,6);return v(await Promise.all(u.map(async m=>{let g="";try{let w=await fetch("https://"+m,{headers:{accept:"text/html","user-agent":"Cerino (link preview; +https://github.com/madsreuther99-droid/cerino)"},signal:AbortSignal.timeout(7e3)});g=w.status+" "+(w.headers.get("content-type")||"");let b=await w.text(),y={u:new URL(w.url),t:b.slice(0,3e6)},P=P1(y),E=await Promise.all(P.slice(0,7).map(qu));return m+" | "+g+" | "+b.length+" tegn | own "+Yu(y,"https://"+m,"")+" | "+P.length+" | "+P.slice(0,4).map((x,_)=>x.url.slice(-60)+"="+(E[_]?.s??"-")).join(" ; ")}catch(w){return m+" | "+g+" "+M(String(w),120)}})))}if(n==="book"){if(e.LIMIT&&!(await e.LIMIT.limit({key:"b"+(r.headers.get("cf-connecting-ip")||"x")})).success)return v({error:"Too many tries. Wait a minute."},429);let u=(i.site||"").split(",").filter(m=>/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(m)).slice(0,12);return v(await Promise.all(u.map(async m=>{let g="https://"+m+"/",w=await z(e,"book|"+g).book(g,1).catch(()=>({})),b=i.hosts?await Ct(e,g,7e3,3e6).catch(()=>null):0;return[m,w.p,w.k||"",w.u||w.id||"",(w.ids||[]).join(" ")||w.why||"",...b?[b.t.length+" "+[...new Set([...b.t.matchAll(/(?:src|href|data-[\w-]+)=["'](?:https?:)?\/\/([\w.-]+)/gi)].map(y=>y[1]))].filter(y=>!/google|gstatic|facebook|instagram|wp\.|jquery|jsdelivr|typekit|schema|w3\.org/.test(y)).slice(0,25).join(" ")]:[]].join(" | ")})))}if(n==="warm"&&r.method==="POST"){let u=await r.json();return!Array.isArray(u.l)||u.l.length>30?v({error:"Invalid"},400):(await Promise.all(u.l.filter(m=>/^https:\/\//.test(m||"")).map(m=>z(e,"book|"+M(m,600)).book(M(m,600)).catch(()=>0))),v({ok:1}))}if(n==="tables"&&r.method==="POST"){let u=await r.json(),m=Math.min(20,Math.max(1,+u.pax||2));return!Array.isArray(u.l)||u.l.length>30?v({error:"Invalid"},400):v({l:await Promise.all(u.l.map(async g=>{if(!g?.name||!yt.test(g.date)||!vt.test(g.time))return null;try{let w=await z(e,Ue(M(g.name,120)+" "+M(g.city,80))).slots({own:1,name:M(g.name,120),city:M(g.city,80),ar:M(g.ar,60),cc:M(g.cc,2),web:M(g.web,600),date:g.date,time:g.time,pax:m});return{s:w.slots,p:w.p,...w.seen?{seen:w.seen}:{},...w.u?{u:w.u}:{},...w.k?{k:w.k}:{},...w.web?{web:w.web}:{}}}catch{return null}}))})}if(n==="photos"){if(e.SERP_MINE)return v({photos:[]});let u=await S1(e,{engine:"google_maps_photos",category_id:"CgIYIA",data_id:i.dataId||""});return v({photos:(u.photos||[]).slice(0,10).map(m=>m.image||m.thumbnail)})}if(r.method!=="POST")return v({error:"Not found"},404);let f=await r.json();if(n==="push")return!/^[\w-]{12,60}$/.test(f.topic||"")||!(G3.test(f.endpoint||"")||e.PUSH_BASE&&f.endpoint.startsWith(e.PUSH_BASE))?v({error:"Invalid"},400):(await e.INBOX.get(e.INBOX.idFromName(f.topic)).on(f.endpoint),v({ok:1}));if(n==="know"){if(!e.ANTHROPIC_API_KEY)return v({error:"The agent is not set up yet"},503);if(!Uu[f.kind]||!M(f.name,120).trim())return v({error:"Invalid"},400);let u={name:M(f.name,120),city:M(f.city,60),address:M(f.address,160)};return v({j:await z(e,Ue(u.name,u.address||u.city)).know(f.kind,u)})}if(n==="plan"){if(!yt.test(f.date)||!vt.test(f.time)||!Array.isArray(f.places)||!f.places.length)return v({error:"Invalid invitation"},400);let u=crypto.randomUUID().replace(/-/g,"").slice(0,16);return await e.PLAN.get(e.PLAN.idFromName(u)).make({from:M(f.from,40),date:f.date,time:f.time,pax:Math.min(20,+f.pax||2),places:f.places.slice(0,3).map(Gu)}),v({id:u})}if(n==="watch"){if(!yt.test(f.date)||!vt.test(f.time)||!/^[\w-]{12,60}$/.test(f.topic))return v({error:"Invalid lookout"},400);let u=await e.WATCH.get(e.WATCH.idFromName([f.topic,f.q,f.date,f.time,f.pax].join("|"))).start({name:M(f.name,90),q:M(f.q,200),token:f.token||null,date:f.date,time:f.time,pax:Math.min(20,+f.pax||2),topic:f.topic,until:Number.isFinite(f.at)?f.at:Date.parse(f.date+"T"+f.time+":00Z")});return v({state:u})}if(n==="chef"){if(!M(f.name,80).trim()||!/^[\w-]{12,60}$/.test(f.topic))return v({error:"Invalid lookout"},400);let u=e.CHEF.get(e.CHEF.idFromName(Ue(f.name)));return v({state:f.off?await u.stop(f.topic):await u.start({name:M(f.name,80),place:M(f.place,80),city:M(f.city,40)},f.topic)})}if(n==="ai"){let u=Fe(r);if(!d&&!(u&&await be(e,u).read()))return v({error:"Continue with Google first"},401);if(!e.ANTHROPIC_API_KEY){let w=(Array.isArray(f.messages)?f.messages:[]).filter(y=>typeof y?.content=="string").slice(-6).map(y=>({role:y.role==="assistant"?"assistant":"user",content:M(y.content,14e3)}));if(!w.length||f.web||!e.AI)return v({error:"The agent is not set up yet"},503);let b=(await be(e,u).read())?.who;return await z(e,"aime|"+b+new Date().toISOString().slice(0,10)).spend(30)?v({content:[{type:"text",text:String(await on(e,w,{max:2200}))}],stop:"end_turn"}):v({error:"The agent has answered thirty times today. It is back tomorrow."},429)}let m=await E1(e,{messages:f.messages,...f.web?{tools:[{type:"web_search_20250305",name:"web_search",max_uses:8}]}:f.tools?{tools:f.tools}:{}}),g=await m.json();return m.ok?v({content:g.content,stop:g.stop_reason}):v({error:M(g.error?.message,200)},502)}return v({error:"Not found"},404)}catch(o){return v({error:M(o.message,200),...o.list?{list:o.list}:{}},502)}}};export{Nu as Chef,Hu as Directory,Bu as Import,Au as Inbox,Ao as Place,Lu as Plan,Fu as Profile,_u as Watch,Iy as default};
/*! Bundled license information:

@cloudflare/puppeteer/lib/puppeteer-core/environment.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/Debug.js:
@cloudflare/puppeteer/lib/puppeteer-core/util/assert.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/PDFOptions.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/ConsoleMessage.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/FileChooser.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/AriaQueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/SecurityDetails.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/BrowserConnector.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/TaskQueue.js:
@cloudflare/puppeteer/lib/puppeteer-core/revisions.js:
  (**
   * @license
   * Copyright 2020 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)

@cloudflare/puppeteer/lib/puppeteer-core/util/encoding.js:
@cloudflare/puppeteer/lib/puppeteer-core/util/incremental-id-generator.js:
@cloudflare/puppeteer/lib/puppeteer-core/util/Deferred.js:
@cloudflare/puppeteer/lib/puppeteer-core/util/Mutex.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/ScriptInjector.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/CdpPreloadScript.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/BrowserContext.js:
  (**
   * @license
   * Copyright 2024 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)

@cloudflare/puppeteer/lib/puppeteer-core/util/version.js:
@cloudflare/puppeteer/lib/puppeteer-core/util/httpUtils.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/DeviceRequestPrompt.js:
@cloudflare/puppeteer/lib/puppeteer-cloudflare/cloudflare/utils.js:
@cloudflare/puppeteer/lib/puppeteer-cloudflare/cloudflare/WorkersWebSocketTransport.js:
@cloudflare/puppeteer/lib/puppeteer-cloudflare/cloudflare/PuppeteerWorkers.js:
@cloudflare/puppeteer/lib/index.js:
  (**
   * @license
   * Copyright 2025 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)

@cloudflare/puppeteer/lib/puppeteer-core/common/Errors.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/WebWorker.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Accessibility.js:
  (**
   * @license
   * Copyright 2018 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)

@cloudflare/puppeteer/lib/puppeteer-core/common/util.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/BrowserContext.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/Page.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/utils.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/CdpSession.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Connection.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Coverage.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/Dialog.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Dialog.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/ExecutionContext.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/NetworkManager.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Frame.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/FrameManager.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/Input.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/USKeyboardLayout.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Input.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Page.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Browser.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/Puppeteer.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/Device.js:
  (**
   * @license
   * Copyright 2017 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)

@cloudflare/puppeteer/lib/puppeteer-core/util/disposable.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/Target.js:
@cloudflare/puppeteer/lib/puppeteer-core/util/decorators.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/JSHandle.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/CallbackRegistry.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/ElementHandleSymbol.js:
@cloudflare/puppeteer/lib/puppeteer-core/util/Function.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/HandleIterator.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/QueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/CSSQueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/CustomQueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/PierceQueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/PQueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/PSelectorParser.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/TextQueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/XPathQueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/GetQueryHandler.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/Frame.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/FrameManagerEvents.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/Realm.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/ElementHandle.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/HTTPResponse.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/BrowserConnector.js:
  (**
   * @license
   * Copyright 2023 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)

@cloudflare/puppeteer/lib/puppeteer-core/common/EventEmitter.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/NetworkManagerEvents.js:
@cloudflare/puppeteer/lib/puppeteer-core/util/ErrorLike.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/LazyArg.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/WaitTask.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/IsolatedWorlds.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/NetworkEventManager.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/DeviceRequestPrompt.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/FrameTree.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/TargetManager.js:
  (**
   * @license
   * Copyright 2022 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)

@cloudflare/puppeteer/lib/puppeteer-core/common/TimeoutSettings.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/JSHandle.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/ElementHandle.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/IsolatedWorld.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/LifecycleWatcher.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/Target.js:
  (**
   * @license
   * Copyright 2019 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)

@cloudflare/puppeteer/lib/puppeteer-core/common/RemoteException.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/CdpIssue.js:
@cloudflare/puppeteer/lib/puppeteer-core/common/MouseStateTracker.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/ScreenRecording.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/ScreenRecording.js:
@cloudflare/puppeteer/lib/puppeteer-core/cdp/WebMCP.js:
@cloudflare/puppeteer/lib/puppeteer-core/api/Extension.js:
  (**
   * @license
   * Copyright 2026 Google Inc.
   * SPDX-License-Identifier: Apache-2.0
   *)
*/
//# sourceMappingURL=worker.js.map
