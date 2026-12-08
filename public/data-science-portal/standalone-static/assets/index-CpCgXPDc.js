(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e+.5|0}var t=(e,t,n)=>Math.max(Math.min(e,n),t);function n(n){return t(e(n*2.55),0,255)}function r(n){return t(e(n*255),0,255)}function i(n){return t(e(n/2.55)/100,0,1)}function a(n){return t(e(n*100),0,100)}var o={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15,a:10,b:11,c:12,d:13,e:14,f:15},s=[...`0123456789ABCDEF`],c=e=>s[e&15],l=e=>s[(e&240)>>4]+s[e&15],u=e=>(e&240)>>4==(e&15),d=e=>u(e.r)&&u(e.g)&&u(e.b)&&u(e.a);function f(e){var t=e.length,n;return e[0]===`#`&&(t===4||t===5?n={r:255&o[e[1]]*17,g:255&o[e[2]]*17,b:255&o[e[3]]*17,a:t===5?o[e[4]]*17:255}:(t===7||t===9)&&(n={r:o[e[1]]<<4|o[e[2]],g:o[e[3]]<<4|o[e[4]],b:o[e[5]]<<4|o[e[6]],a:t===9?o[e[7]]<<4|o[e[8]]:255})),n}var p=(e,t)=>e<255?t(e):``;function m(e){var t=d(e)?c:l;return e?`#`+t(e.r)+t(e.g)+t(e.b)+p(e.a,t):void 0}var h=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;function g(e,t,n){let r=t*Math.min(n,1-n),i=(t,i=(t+e/30)%12)=>n-r*Math.max(Math.min(i-3,9-i,1),-1);return[i(0),i(8),i(4)]}function _(e,t,n){let r=(r,i=(r+e/60)%6)=>n-n*t*Math.max(Math.min(i,4-i,1),0);return[r(5),r(3),r(1)]}function v(e,t,n){let r=g(e,1,.5),i;for(t+n>1&&(i=1/(t+n),t*=i,n*=i),i=0;i<3;i++)r[i]*=1-t-n,r[i]+=t;return r}function y(e,t,n,r,i){return e===i?(t-n)/r+(t<n?6:0):t===i?(n-e)/r+2:(e-t)/r+4}function b(e){let t=e.r/255,n=e.g/255,r=e.b/255,i=Math.max(t,n,r),a=Math.min(t,n,r),o=(i+a)/2,s,c,l;return i!==a&&(l=i-a,c=o>.5?l/(2-i-a):l/(i+a),s=y(t,n,r,l,i),s=s*60+.5),[s|0,c||0,o]}function x(e,t,n,i){return(Array.isArray(t)?e(t[0],t[1],t[2]):e(t,n,i)).map(r)}function S(e,t,n){return x(g,e,t,n)}function C(e,t,n){return x(v,e,t,n)}function w(e,t,n){return x(_,e,t,n)}function T(e){return(e%360+360)%360}function E(e){let t=h.exec(e),i=255,a;if(!t)return;t[5]!==a&&(i=t[6]?n(+t[5]):r(+t[5]));let o=T(+t[2]),s=t[3]/100,c=t[4]/100;return a=t[1]===`hwb`?C(o,s,c):t[1]===`hsv`?w(o,s,c):S(o,s,c),{r:a[0],g:a[1],b:a[2],a:i}}function D(e,t){var n=b(e);n[0]=T(n[0]+t),n=S(n),e.r=n[0],e.g=n[1],e.b=n[2]}function O(e){if(!e)return;let t=b(e),n=t[0],r=a(t[1]),o=a(t[2]);return e.a<255?`hsla(${n}, ${r}%, ${o}%, ${i(e.a)})`:`hsl(${n}, ${r}%, ${o}%)`}var k={x:`dark`,Z:`light`,Y:`re`,X:`blu`,W:`gr`,V:`medium`,U:`slate`,A:`ee`,T:`ol`,S:`or`,B:`ra`,C:`lateg`,D:`ights`,R:`in`,Q:`turquois`,E:`hi`,P:`ro`,O:`al`,N:`le`,M:`de`,L:`yello`,F:`en`,K:`ch`,G:`arks`,H:`ea`,I:`ightg`,J:`wh`},ee={OiceXe:`f0f8ff`,antiquewEte:`faebd7`,aqua:`ffff`,aquamarRe:`7fffd4`,azuY:`f0ffff`,beige:`f5f5dc`,bisque:`ffe4c4`,black:`0`,blanKedOmond:`ffebcd`,Xe:`ff`,XeviTet:`8a2be2`,bPwn:`a52a2a`,burlywood:`deb887`,caMtXe:`5f9ea0`,KartYuse:`7fff00`,KocTate:`d2691e`,cSO:`ff7f50`,cSnflowerXe:`6495ed`,cSnsilk:`fff8dc`,crimson:`dc143c`,cyan:`ffff`,xXe:`8b`,xcyan:`8b8b`,xgTMnPd:`b8860b`,xWay:`a9a9a9`,xgYF:`6400`,xgYy:`a9a9a9`,xkhaki:`bdb76b`,xmagFta:`8b008b`,xTivegYF:`556b2f`,xSange:`ff8c00`,xScEd:`9932cc`,xYd:`8b0000`,xsOmon:`e9967a`,xsHgYF:`8fbc8f`,xUXe:`483d8b`,xUWay:`2f4f4f`,xUgYy:`2f4f4f`,xQe:`ced1`,xviTet:`9400d3`,dAppRk:`ff1493`,dApskyXe:`bfff`,dimWay:`696969`,dimgYy:`696969`,dodgerXe:`1e90ff`,fiYbrick:`b22222`,flSOwEte:`fffaf0`,foYstWAn:`228b22`,fuKsia:`ff00ff`,gaRsbSo:`dcdcdc`,ghostwEte:`f8f8ff`,gTd:`ffd700`,gTMnPd:`daa520`,Way:`808080`,gYF:`8000`,gYFLw:`adff2f`,gYy:`808080`,honeyMw:`f0fff0`,hotpRk:`ff69b4`,RdianYd:`cd5c5c`,Rdigo:`4b0082`,ivSy:`fffff0`,khaki:`f0e68c`,lavFMr:`e6e6fa`,lavFMrXsh:`fff0f5`,lawngYF:`7cfc00`,NmoncEffon:`fffacd`,ZXe:`add8e6`,ZcSO:`f08080`,Zcyan:`e0ffff`,ZgTMnPdLw:`fafad2`,ZWay:`d3d3d3`,ZgYF:`90ee90`,ZgYy:`d3d3d3`,ZpRk:`ffb6c1`,ZsOmon:`ffa07a`,ZsHgYF:`20b2aa`,ZskyXe:`87cefa`,ZUWay:`778899`,ZUgYy:`778899`,ZstAlXe:`b0c4de`,ZLw:`ffffe0`,lime:`ff00`,limegYF:`32cd32`,lRF:`faf0e6`,magFta:`ff00ff`,maPon:`800000`,VaquamarRe:`66cdaa`,VXe:`cd`,VScEd:`ba55d3`,VpurpN:`9370db`,VsHgYF:`3cb371`,VUXe:`7b68ee`,VsprRggYF:`fa9a`,VQe:`48d1cc`,VviTetYd:`c71585`,midnightXe:`191970`,mRtcYam:`f5fffa`,mistyPse:`ffe4e1`,moccasR:`ffe4b5`,navajowEte:`ffdead`,navy:`80`,Tdlace:`fdf5e6`,Tive:`808000`,TivedBb:`6b8e23`,Sange:`ffa500`,SangeYd:`ff4500`,ScEd:`da70d6`,pOegTMnPd:`eee8aa`,pOegYF:`98fb98`,pOeQe:`afeeee`,pOeviTetYd:`db7093`,papayawEp:`ffefd5`,pHKpuff:`ffdab9`,peru:`cd853f`,pRk:`ffc0cb`,plum:`dda0dd`,powMrXe:`b0e0e6`,purpN:`800080`,YbeccapurpN:`663399`,Yd:`ff0000`,Psybrown:`bc8f8f`,PyOXe:`4169e1`,saddNbPwn:`8b4513`,sOmon:`fa8072`,sandybPwn:`f4a460`,sHgYF:`2e8b57`,sHshell:`fff5ee`,siFna:`a0522d`,silver:`c0c0c0`,skyXe:`87ceeb`,UXe:`6a5acd`,UWay:`708090`,UgYy:`708090`,snow:`fffafa`,sprRggYF:`ff7f`,stAlXe:`4682b4`,tan:`d2b48c`,teO:`8080`,tEstN:`d8bfd8`,tomato:`ff6347`,Qe:`40e0d0`,viTet:`ee82ee`,JHt:`f5deb3`,wEte:`ffffff`,wEtesmoke:`f5f5f5`,Lw:`ffff00`,LwgYF:`9acd32`};function te(){let e={},t=Object.keys(ee),n=Object.keys(k),r,i,a,o,s;for(r=0;r<t.length;r++){for(o=s=t[r],i=0;i<n.length;i++)a=n[i],s=s.replace(a,k[a]);a=parseInt(ee[o],16),e[s]=[a>>16&255,a>>8&255,a&255]}return e}var ne;function re(e){ne||(ne=te(),ne.transparent=[0,0,0,0]);let t=ne[e.toLowerCase()];return t&&{r:t[0],g:t[1],b:t[2],a:t.length===4?t[3]:255}}var ie=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;function ae(e){let r=ie.exec(e),i=255,a,o,s;if(r){if(r[7]!==a){let e=+r[7];i=r[8]?n(e):t(e*255,0,255)}return a=+r[1],o=+r[3],s=+r[5],a=255&(r[2]?n(a):t(a,0,255)),o=255&(r[4]?n(o):t(o,0,255)),s=255&(r[6]?n(s):t(s,0,255)),{r:a,g:o,b:s,a:i}}}function oe(e){return e&&(e.a<255?`rgba(${e.r}, ${e.g}, ${e.b}, ${i(e.a)})`:`rgb(${e.r}, ${e.g}, ${e.b})`)}var se=e=>e<=.0031308?e*12.92:e**(1/2.4)*1.055-.055,ce=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function le(e,t,n){let a=ce(i(e.r)),o=ce(i(e.g)),s=ce(i(e.b));return{r:r(se(a+n*(ce(i(t.r))-a))),g:r(se(o+n*(ce(i(t.g))-o))),b:r(se(s+n*(ce(i(t.b))-s))),a:e.a+n*(t.a-e.a)}}function ue(e,t,n){if(e){let r=b(e);r[t]=Math.max(0,Math.min(r[t]+r[t]*n,t===0?360:1)),r=S(r),e.r=r[0],e.g=r[1],e.b=r[2]}}function de(e,t){return e&&Object.assign(t||{},e)}function fe(e){var t={r:0,g:0,b:0,a:255};return Array.isArray(e)?e.length>=3&&(t={r:e[0],g:e[1],b:e[2],a:255},e.length>3&&(t.a=r(e[3]))):(t=de(e,{r:0,g:0,b:0,a:1}),t.a=r(t.a)),t}function pe(e){return e.charAt(0)===`r`?ae(e):E(e)}var me=class t{constructor(e){if(e instanceof t)return e;let n=typeof e,r;n===`object`?r=fe(e):n===`string`&&(r=f(e)||re(e)||pe(e)),this._rgb=r,this._valid=!!r}get valid(){return this._valid}get rgb(){var e=de(this._rgb);return e&&(e.a=i(e.a)),e}set rgb(e){this._rgb=fe(e)}rgbString(){return this._valid?oe(this._rgb):void 0}hexString(){return this._valid?m(this._rgb):void 0}hslString(){return this._valid?O(this._rgb):void 0}mix(e,t){if(e){let n=this.rgb,r=e.rgb,i,a=t===i?.5:t,o=2*a-1,s=n.a-r.a,c=((o*s===-1?o:(o+s)/(1+o*s))+1)/2;i=1-c,n.r=255&c*n.r+i*r.r+.5,n.g=255&c*n.g+i*r.g+.5,n.b=255&c*n.b+i*r.b+.5,n.a=a*n.a+(1-a)*r.a,this.rgb=n}return this}interpolate(e,t){return e&&(this._rgb=le(this._rgb,e._rgb,t)),this}clone(){return new t(this.rgb)}alpha(e){return this._rgb.a=r(e),this}clearer(e){let t=this._rgb;return t.a*=1-e,this}greyscale(){let t=this._rgb;return t.r=t.g=t.b=e(t.r*.3+t.g*.59+t.b*.11),this}opaquer(e){let t=this._rgb;return t.a*=1+e,this}negate(){let e=this._rgb;return e.r=255-e.r,e.g=255-e.g,e.b=255-e.b,this}lighten(e){return ue(this._rgb,2,e),this}darken(e){return ue(this._rgb,2,-e),this}saturate(e){return ue(this._rgb,1,e),this}desaturate(e){return ue(this._rgb,1,-e),this}rotate(e){return D(this._rgb,e),this}};function he(){}var ge=(()=>{let e=0;return()=>e++})();function A(e){return e==null}function j(e){if(Array.isArray&&Array.isArray(e))return!0;let t=Object.prototype.toString.call(e);return t.slice(0,7)===`[object`&&t.slice(-6)===`Array]`}function M(e){return e!==null&&Object.prototype.toString.call(e)===`[object Object]`}function N(e){return(typeof e==`number`||e instanceof Number)&&isFinite(+e)}function _e(e,t){return N(e)?e:t}function P(e,t){return e===void 0?t:e}var ve=(e,t)=>typeof e==`string`&&e.endsWith(`%`)?parseFloat(e)/100:+e/t,ye=(e,t)=>typeof e==`string`&&e.endsWith(`%`)?parseFloat(e)/100*t:+e;function F(e,t,n){if(e&&typeof e.call==`function`)return e.apply(n,t)}function I(e,t,n,r){let i,a,o;if(j(e)){if(a=e.length,r)for(i=a-1;i>=0;i--)t.call(n,e[i],i);else for(i=0;i<a;i++)t.call(n,e[i],i)}else if(M(e))for(o=Object.keys(e),a=o.length,i=0;i<a;i++)t.call(n,e[o[i]],o[i])}function be(e,t){let n,r,i,a;if(!e||!t||e.length!==t.length)return!1;for(n=0,r=e.length;n<r;++n)if(i=e[n],a=t[n],i.datasetIndex!==a.datasetIndex||i.index!==a.index)return!1;return!0}function xe(e){if(j(e))return e.map(xe);if(M(e)){let t=Object.create(null),n=Object.keys(e),r=n.length,i=0;for(;i<r;++i)t[n[i]]=xe(e[n[i]]);return t}return e}function Se(e){return[`__proto__`,`prototype`,`constructor`].indexOf(e)===-1}function Ce(e,t,n,r){if(!Se(e))return;let i=t[e],a=n[e];M(i)&&M(a)?we(i,a,r):t[e]=xe(a)}function we(e,t,n){let r=j(t)?t:[t],i=r.length;if(!M(e))return e;n||={};let a=n.merger||Ce,o;for(let t=0;t<i;++t){if(o=r[t],!M(o))continue;let i=Object.keys(o);for(let t=0,r=i.length;t<r;++t)a(i[t],e,o,n)}return e}function Te(e,t){return we(e,t,{merger:Ee})}function Ee(e,t,n){if(!Se(e))return;let r=t[e],i=n[e];M(r)&&M(i)?Te(r,i):Object.prototype.hasOwnProperty.call(t,e)||(t[e]=xe(i))}var De={"":e=>e,x:e=>e.x,y:e=>e.y};function Oe(e){let t=e.split(`.`),n=[],r=``;for(let e of t)r+=e,r.endsWith(`\\`)?r=r.slice(0,-1)+`.`:(n.push(r),r=``);return n}function ke(e){let t=Oe(e);return e=>{for(let n of t){if(n===``)break;e&&=e[n]}return e}}function Ae(e,t){return(De[t]||(De[t]=ke(t)))(e)}function je(e){return e.charAt(0).toUpperCase()+e.slice(1)}var Me=e=>e!==void 0,Ne=e=>typeof e==`function`,Pe=(e,t)=>{if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0};function Fe(e){return e.type===`mouseup`||e.type===`click`||e.type===`contextmenu`}var L=Math.PI,R=2*L,Ie=R+L,Le=1/0,Re=L/180,z=L/2,ze=L/4,Be=L*2/3,Ve=Math.log10,He=Math.sign;function Ue(e,t,n){return Math.abs(e-t)<n}function We(e){let t=Math.round(e);e=Ue(e,t,e/1e3)?t:e;let n=10**Math.floor(Ve(e)),r=e/n;return(r<=1?1:r<=2?2:r<=5?5:10)*n}function Ge(e){let t=[],n=Math.sqrt(e),r=1;for(;r<n;r++)e%r===0&&(t.push(r),t.push(e/r));return n===(n|0)&&t.push(n),t.sort((e,t)=>e-t).pop(),t}function Ke(e){return typeof e==`symbol`||typeof e==`object`&&!!e&&!(Symbol.toPrimitive in e||`toString`in e||`valueOf`in e)}function qe(e){return!Ke(e)&&!isNaN(parseFloat(e))&&isFinite(e)}function Je(e,t){let n=Math.round(e);return n-t<=e&&n+t>=e}function Ye(e,t,n){let r,i,a;for(r=0,i=e.length;r<i;r++)a=e[r][n],isNaN(a)||(t.min=Math.min(t.min,a),t.max=Math.max(t.max,a))}function Xe(e){return L/180*e}function Ze(e){return 180/L*e}function Qe(e){if(!N(e))return;let t=1,n=0;for(;Math.round(e*t)/t!==e;)t*=10,n++;return n}function $e(e,t){let n=t.x-e.x,r=t.y-e.y,i=Math.sqrt(n*n+r*r),a=Math.atan2(r,n);return a<-.5*L&&(a+=R),{angle:a,distance:i}}function et(e,t){return Math.sqrt((t.x-e.x)**2+(t.y-e.y)**2)}function tt(e,t){return(e-t+Ie)%R-L}function nt(e){return(e%R+R)%R}function rt(e,t,n,r){let i=nt(e),a=nt(t),o=nt(n),s=nt(a-i),c=nt(o-i),l=nt(i-a),u=nt(i-o);return i===a||i===o||r&&a===o||s>c&&l<u}function it(e,t,n){return Math.max(t,Math.min(n,e))}function at(e){return it(e,-32768,32767)}function ot(e,t,n,r=1e-6){return e>=Math.min(t,n)-r&&e<=Math.max(t,n)+r}function st(e,t,n){n||=(n=>e[n]<t);let r=e.length-1,i=0,a;for(;r-i>1;)a=i+r>>1,n(a)?i=a:r=a;return{lo:i,hi:r}}var ct=(e,t,n,r)=>st(e,n,r?r=>{let i=e[r][t];return i<n||i===n&&e[r+1][t]===n}:r=>e[r][t]<n),lt=(e,t,n)=>st(e,n,r=>e[r][t]>=n);function ut(e,t,n){let r=0,i=e.length;for(;r<i&&e[r]<t;)r++;for(;i>r&&e[i-1]>n;)i--;return r>0||i<e.length?e.slice(r,i):e}var dt=[`push`,`pop`,`shift`,`splice`,`unshift`];function ft(e,t){if(e._chartjs){e._chartjs.listeners.push(t);return}Object.defineProperty(e,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[t]}}),dt.forEach(t=>{let n=`_onData`+je(t),r=e[t];Object.defineProperty(e,t,{configurable:!0,enumerable:!1,value(...t){let i=r.apply(this,t);return e._chartjs.listeners.forEach(e=>{typeof e[n]==`function`&&e[n](...t)}),i}})})}function pt(e,t){let n=e._chartjs;if(!n)return;let r=n.listeners,i=r.indexOf(t);i!==-1&&r.splice(i,1),!(r.length>0)&&(dt.forEach(t=>{delete e[t]}),delete e._chartjs)}function mt(e){let t=new Set(e);return t.size===e.length?e:Array.from(t)}var ht=function(){return typeof window>`u`?function(e){return e()}:window.requestAnimationFrame}();function gt(e,t){let n=[],r=!1;return function(...i){n=i,r||(r=!0,ht.call(window,()=>{r=!1,e.apply(t,n)}))}}function _t(e,t){let n;return function(...r){return t?(clearTimeout(n),n=setTimeout(e,t,r)):e.apply(this,r),t}}var vt=e=>e===`start`?`left`:e===`end`?`right`:`center`,yt=(e,t,n)=>e===`start`?t:e===`end`?n:(t+n)/2,bt=(e,t,n,r)=>e===(r?`left`:`right`)?n:e===`center`?(t+n)/2:t;function xt(e,t,n){let r=t.length,i=0,a=r;if(e._sorted){let{iScale:o,vScale:s,_parsed:c}=e,l=e.dataset&&e.dataset.options?e.dataset.options.spanGaps:null,u=o.axis,{min:d,max:f,minDefined:p,maxDefined:m}=o.getUserBounds();if(p){if(i=Math.min(ct(c,u,d).lo,n?r:ct(t,u,o.getPixelForValue(d)).lo),l){let e=c.slice(0,i+1).reverse().findIndex(e=>!A(e[s.axis]));i-=Math.max(0,e)}i=it(i,0,r-1)}if(m){let e=Math.max(ct(c,o.axis,f,!0).hi+1,n?0:ct(t,u,o.getPixelForValue(f),!0).hi+1);if(l){let t=c.slice(e-1).findIndex(e=>!A(e[s.axis]));e+=Math.max(0,t)}a=it(e,i,r)-i}else a=r-i}return{start:i,count:a}}function St(e){let{xScale:t,yScale:n,_scaleRanges:r}=e,i={xmin:t.min,xmax:t.max,ymin:n.min,ymax:n.max};if(!r)return e._scaleRanges=i,!0;let a=r.xmin!==t.min||r.xmax!==t.max||r.ymin!==n.min||r.ymax!==n.max;return Object.assign(r,i),a}var Ct=e=>e===0||e===1,wt=(e,t,n)=>-(2**(10*--e)*Math.sin((e-t)*R/n)),Tt=(e,t,n)=>2**(-10*e)*Math.sin((e-t)*R/n)+1,Et={linear:e=>e,easeInQuad:e=>e*e,easeOutQuad:e=>-e*(e-2),easeInOutQuad:e=>(e/=.5)<1?.5*e*e:-.5*(--e*(e-2)-1),easeInCubic:e=>e*e*e,easeOutCubic:e=>--e*e*e+1,easeInOutCubic:e=>(e/=.5)<1?.5*e*e*e:.5*((e-=2)*e*e+2),easeInQuart:e=>e*e*e*e,easeOutQuart:e=>-(--e*e*e*e-1),easeInOutQuart:e=>(e/=.5)<1?.5*e*e*e*e:-.5*((e-=2)*e*e*e-2),easeInQuint:e=>e*e*e*e*e,easeOutQuint:e=>--e*e*e*e*e+1,easeInOutQuint:e=>(e/=.5)<1?.5*e*e*e*e*e:.5*((e-=2)*e*e*e*e+2),easeInSine:e=>-Math.cos(e*z)+1,easeOutSine:e=>Math.sin(e*z),easeInOutSine:e=>-.5*(Math.cos(L*e)-1),easeInExpo:e=>e===0?0:2**(10*(e-1)),easeOutExpo:e=>e===1?1:-(2**(-10*e))+1,easeInOutExpo:e=>Ct(e)?e:e<.5?.5*2**(10*(e*2-1)):.5*(-(2**(-10*(e*2-1)))+2),easeInCirc:e=>e>=1?e:-(Math.sqrt(1-e*e)-1),easeOutCirc:e=>Math.sqrt(1- --e*e),easeInOutCirc:e=>(e/=.5)<1?-.5*(Math.sqrt(1-e*e)-1):.5*(Math.sqrt(1-(e-=2)*e)+1),easeInElastic:e=>Ct(e)?e:wt(e,.075,.3),easeOutElastic:e=>Ct(e)?e:Tt(e,.075,.3),easeInOutElastic(e){let t=.1125,n=.45;return Ct(e)?e:e<.5?.5*wt(e*2,t,n):.5+.5*Tt(e*2-1,t,n)},easeInBack(e){return e*e*(2.70158*e-1.70158)},easeOutBack(e){return--e*e*(2.70158*e+1.70158)+1},easeInOutBack(e){let t=1.70158;return(e/=.5)<1?.5*(e*e*(((t*=1.525)+1)*e-t)):.5*((e-=2)*e*(((t*=1.525)+1)*e+t)+2)},easeInBounce:e=>1-Et.easeOutBounce(1-e),easeOutBounce(e){let t=7.5625,n=2.75;return e<1/n?t*e*e:e<2/n?t*(e-=1.5/n)*e+.75:e<2.5/n?t*(e-=2.25/n)*e+.9375:t*(e-=2.625/n)*e+.984375},easeInOutBounce:e=>e<.5?Et.easeInBounce(e*2)*.5:Et.easeOutBounce(e*2-1)*.5+.5};function Dt(e){if(e&&typeof e==`object`){let t=e.toString();return t===`[object CanvasPattern]`||t===`[object CanvasGradient]`}return!1}function Ot(e){return Dt(e)?e:new me(e)}function kt(e){return Dt(e)?e:new me(e).saturate(.5).darken(.1).hexString()}var At=[`x`,`y`,`borderWidth`,`radius`,`tension`],jt=[`color`,`borderColor`,`backgroundColor`];function Mt(e){e.set(`animation`,{delay:void 0,duration:1e3,easing:`easeOutQuart`,fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0}),e.describe(`animation`,{_fallback:!1,_indexable:!1,_scriptable:e=>e!==`onProgress`&&e!==`onComplete`&&e!==`fn`}),e.set(`animations`,{colors:{type:`color`,properties:jt},numbers:{type:`number`,properties:At}}),e.describe(`animations`,{_fallback:`animation`}),e.set(`transitions`,{active:{animation:{duration:400}},resize:{animation:{duration:0}},show:{animations:{colors:{from:`transparent`},visible:{type:`boolean`,duration:0}}},hide:{animations:{colors:{to:`transparent`},visible:{type:`boolean`,easing:`linear`,fn:e=>e|0}}}})}function Nt(e){e.set(`layout`,{autoPadding:!0,padding:{top:0,right:0,bottom:0,left:0}})}var Pt=new Map;function Ft(e,t){t||={};let n=e+JSON.stringify(t),r=Pt.get(n);return r||(r=new Intl.NumberFormat(e,t),Pt.set(n,r)),r}function It(e,t,n){return Ft(t,n).format(e)}var Lt={values(e){return j(e)?e:``+e},numeric(e,t,n){if(e===0)return`0`;let r=this.chart.options.locale,i,a=e;if(n.length>1){let t=Math.max(Math.abs(n[0].value),Math.abs(n[n.length-1].value));(t<1e-4||t>0x38d7ea4c68000)&&(i=`scientific`),a=Rt(e,n)}let o=Ve(Math.abs(a)),s=isNaN(o)?1:Math.max(Math.min(-1*Math.floor(o),20),0),c={notation:i,minimumFractionDigits:s,maximumFractionDigits:s};return Object.assign(c,this.options.ticks.format),It(e,r,c)},logarithmic(e,t,n){if(e===0)return`0`;let r=n[t].significand||e/10**Math.floor(Ve(e));return[1,2,3,5,10,15].includes(r)||t>.8*n.length?Lt.numeric.call(this,e,t,n):``}};function Rt(e,t){let n=t.length>3?t[2].value-t[1].value:t[1].value-t[0].value;return Math.abs(n)>=1&&e!==Math.floor(e)&&(n=e-Math.floor(e)),n}var zt={formatters:Lt};function Bt(e){e.set(`scale`,{display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:`ticks`,clip:!0,grace:0,grid:{display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(e,t)=>t.lineWidth,tickColor:(e,t)=>t.color,offset:!1},border:{display:!0,dash:[],dashOffset:0,width:1},title:{display:!1,text:``,padding:{top:4,bottom:4}},ticks:{minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:``,padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:zt.formatters.values,minor:{},major:{},align:`center`,crossAlign:`near`,showLabelBackdrop:!1,backdropColor:`rgba(255, 255, 255, 0.75)`,backdropPadding:2}}),e.route(`scale.ticks`,`color`,``,`color`),e.route(`scale.grid`,`color`,``,`borderColor`),e.route(`scale.border`,`color`,``,`borderColor`),e.route(`scale.title`,`color`,``,`color`),e.describe(`scale`,{_fallback:!1,_scriptable:e=>!e.startsWith(`before`)&&!e.startsWith(`after`)&&e!==`callback`&&e!==`parser`,_indexable:e=>e!==`borderDash`&&e!==`tickBorderDash`&&e!==`dash`}),e.describe(`scales`,{_fallback:`scale`}),e.describe(`scale.ticks`,{_scriptable:e=>e!==`backdropPadding`&&e!==`callback`,_indexable:e=>e!==`backdropPadding`})}var Vt=Object.create(null),Ht=Object.create(null);function Ut(e,t){if(!t)return e;let n=t.split(`.`);for(let t=0,r=n.length;t<r;++t){let r=n[t];e=e[r]||(e[r]=Object.create(null))}return e}function Wt(e,t,n){return typeof t==`string`?we(Ut(e,t),n):we(Ut(e,``),t)}var B=new class{constructor(e,t){this.animation=void 0,this.backgroundColor=`rgba(0,0,0,0.1)`,this.borderColor=`rgba(0,0,0,0.1)`,this.color=`#666`,this.datasets={},this.devicePixelRatio=e=>e.chart.platform.getDevicePixelRatio(),this.elements={},this.events=[`mousemove`,`mouseout`,`click`,`touchstart`,`touchmove`],this.font={family:`'Helvetica Neue', 'Helvetica', 'Arial', sans-serif`,size:12,style:`normal`,lineHeight:1.2,weight:null},this.hover={},this.hoverBackgroundColor=(e,t)=>kt(t.backgroundColor),this.hoverBorderColor=(e,t)=>kt(t.borderColor),this.hoverColor=(e,t)=>kt(t.color),this.indexAxis=`x`,this.interaction={mode:`nearest`,intersect:!0,includeInvisible:!1},this.maintainAspectRatio=!0,this.onHover=null,this.onClick=null,this.parsing=!0,this.plugins={},this.responsive=!0,this.scale=void 0,this.scales={},this.showLine=!0,this.drawActiveElementsOnTop=!0,this.describe(e),this.apply(t)}set(e,t){return Wt(this,e,t)}get(e){return Ut(this,e)}describe(e,t){return Wt(Ht,e,t)}override(e,t){return Wt(Vt,e,t)}route(e,t,n,r){let i=Ut(this,e),a=Ut(this,n),o=`_`+t;Object.defineProperties(i,{[o]:{value:i[t],writable:!0},[t]:{enumerable:!0,get(){let e=this[o],t=a[r];return M(e)?Object.assign({},t,e):P(e,t)},set(e){this[o]=e}}})}apply(e){e.forEach(e=>e(this))}}({_scriptable:e=>!e.startsWith(`on`),_indexable:e=>e!==`events`,hover:{_fallback:`interaction`},interaction:{_scriptable:!1,_indexable:!1}},[Mt,Nt,Bt]);function Gt(e){return!e||A(e.size)||A(e.family)?null:(e.style?e.style+` `:``)+(e.weight?e.weight+` `:``)+e.size+`px `+e.family}function Kt(e,t,n,r,i){let a=t[i];return a||(a=t[i]=e.measureText(i).width,n.push(i)),a>r&&(r=a),r}function qt(e,t,n,r){r||={};let i=r.data=r.data||{},a=r.garbageCollect=r.garbageCollect||[];r.font!==t&&(i=r.data={},a=r.garbageCollect=[],r.font=t),e.save(),e.font=t;let o=0,s=n.length,c,l,u,d,f;for(c=0;c<s;c++)if(d=n[c],d!=null&&!j(d))o=Kt(e,i,a,o,d);else if(j(d))for(l=0,u=d.length;l<u;l++)f=d[l],f!=null&&!j(f)&&(o=Kt(e,i,a,o,f));e.restore();let p=a.length/2;if(p>n.length){for(c=0;c<p;c++)delete i[a[c]];a.splice(0,p)}return o}function Jt(e,t,n){let r=e.currentDevicePixelRatio,i=n===0?0:Math.max(n/2,.5);return Math.round((t-i)*r)/r+i}function Yt(e,t){(t||e)&&(t||=e.getContext(`2d`),t.save(),t.resetTransform(),t.clearRect(0,0,e.width,e.height),t.restore())}function Xt(e,t,n,r){Zt(e,t,n,r,null)}function Zt(e,t,n,r,i){let a,o,s,c,l,u,d,f,p=t.pointStyle,m=t.rotation,h=t.radius,g=(m||0)*Re;if(p&&typeof p==`object`&&(a=p.toString(),a===`[object HTMLImageElement]`||a===`[object HTMLCanvasElement]`)){e.save(),e.translate(n,r),e.rotate(g),e.drawImage(p,-p.width/2,-p.height/2,p.width,p.height),e.restore();return}if(!(isNaN(h)||h<=0)){switch(e.beginPath(),p){default:i?e.ellipse(n,r,i/2,h,0,0,R):e.arc(n,r,h,0,R),e.closePath();break;case`triangle`:u=i?i/2:h,e.moveTo(n+Math.sin(g)*u,r-Math.cos(g)*h),g+=Be,e.lineTo(n+Math.sin(g)*u,r-Math.cos(g)*h),g+=Be,e.lineTo(n+Math.sin(g)*u,r-Math.cos(g)*h),e.closePath();break;case`rectRounded`:l=h*.516,c=h-l,o=Math.cos(g+ze)*c,d=Math.cos(g+ze)*(i?i/2-l:c),s=Math.sin(g+ze)*c,f=Math.sin(g+ze)*(i?i/2-l:c),e.arc(n-d,r-s,l,g-L,g-z),e.arc(n+f,r-o,l,g-z,g),e.arc(n+d,r+s,l,g,g+z),e.arc(n-f,r+o,l,g+z,g+L),e.closePath();break;case`rect`:if(!m){c=Math.SQRT1_2*h,u=i?i/2:c,e.rect(n-u,r-c,2*u,2*c);break}g+=ze;case`rectRot`:d=Math.cos(g)*(i?i/2:h),o=Math.cos(g)*h,s=Math.sin(g)*h,f=Math.sin(g)*(i?i/2:h),e.moveTo(n-d,r-s),e.lineTo(n+f,r-o),e.lineTo(n+d,r+s),e.lineTo(n-f,r+o),e.closePath();break;case`crossRot`:g+=ze;case`cross`:d=Math.cos(g)*(i?i/2:h),o=Math.cos(g)*h,s=Math.sin(g)*h,f=Math.sin(g)*(i?i/2:h),e.moveTo(n-d,r-s),e.lineTo(n+d,r+s),e.moveTo(n+f,r-o),e.lineTo(n-f,r+o);break;case`star`:d=Math.cos(g)*(i?i/2:h),o=Math.cos(g)*h,s=Math.sin(g)*h,f=Math.sin(g)*(i?i/2:h),e.moveTo(n-d,r-s),e.lineTo(n+d,r+s),e.moveTo(n+f,r-o),e.lineTo(n-f,r+o),g+=ze,d=Math.cos(g)*(i?i/2:h),o=Math.cos(g)*h,s=Math.sin(g)*h,f=Math.sin(g)*(i?i/2:h),e.moveTo(n-d,r-s),e.lineTo(n+d,r+s),e.moveTo(n+f,r-o),e.lineTo(n-f,r+o);break;case`line`:o=i?i/2:Math.cos(g)*h,s=Math.sin(g)*h,e.moveTo(n-o,r-s),e.lineTo(n+o,r+s);break;case`dash`:e.moveTo(n,r),e.lineTo(n+Math.cos(g)*(i?i/2:h),r+Math.sin(g)*h);break;case!1:e.closePath()}e.fill(),t.borderWidth>0&&e.stroke()}}function Qt(e,t,n){return n||=.5,!t||e&&e.x>t.left-n&&e.x<t.right+n&&e.y>t.top-n&&e.y<t.bottom+n}function $t(e,t){e.save(),e.beginPath(),e.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),e.clip()}function en(e){e.restore()}function tn(e,t,n,r,i){if(!t)return e.lineTo(n.x,n.y);if(i===`middle`){let r=(t.x+n.x)/2;e.lineTo(r,t.y),e.lineTo(r,n.y)}else i===`after`==!!r?e.lineTo(n.x,t.y):e.lineTo(t.x,n.y);e.lineTo(n.x,n.y)}function nn(e,t,n,r){if(!t)return e.lineTo(n.x,n.y);e.bezierCurveTo(r?t.cp1x:t.cp2x,r?t.cp1y:t.cp2y,r?n.cp2x:n.cp1x,r?n.cp2y:n.cp1y,n.x,n.y)}function rn(e,t){t.translation&&e.translate(t.translation[0],t.translation[1]),A(t.rotation)||e.rotate(t.rotation),t.color&&(e.fillStyle=t.color),t.textAlign&&(e.textAlign=t.textAlign),t.textBaseline&&(e.textBaseline=t.textBaseline)}function an(e,t,n,r,i){if(i.strikethrough||i.underline){let a=e.measureText(r),o=t-a.actualBoundingBoxLeft,s=t+a.actualBoundingBoxRight,c=n-a.actualBoundingBoxAscent,l=n+a.actualBoundingBoxDescent,u=i.strikethrough?(c+l)/2:l;e.strokeStyle=e.fillStyle,e.beginPath(),e.lineWidth=i.decorationWidth||2,e.moveTo(o,u),e.lineTo(s,u),e.stroke()}}function on(e,t){let n=e.fillStyle;e.fillStyle=t.color,e.fillRect(t.left,t.top,t.width,t.height),e.fillStyle=n}function sn(e,t,n,r,i,a={}){let o=j(t)?t:[t],s=a.strokeWidth>0&&a.strokeColor!==``,c,l;for(e.save(),e.font=i.string,rn(e,a),c=0;c<o.length;++c)l=o[c],a.backdrop&&on(e,a.backdrop),s&&(a.strokeColor&&(e.strokeStyle=a.strokeColor),A(a.strokeWidth)||(e.lineWidth=a.strokeWidth),e.strokeText(l,n,r,a.maxWidth)),e.fillText(l,n,r,a.maxWidth),an(e,n,r,l,a),r+=Number(i.lineHeight);e.restore()}function cn(e,t){let{x:n,y:r,w:i,h:a,radius:o}=t;e.arc(n+o.topLeft,r+o.topLeft,o.topLeft,1.5*L,L,!0),e.lineTo(n,r+a-o.bottomLeft),e.arc(n+o.bottomLeft,r+a-o.bottomLeft,o.bottomLeft,L,z,!0),e.lineTo(n+i-o.bottomRight,r+a),e.arc(n+i-o.bottomRight,r+a-o.bottomRight,o.bottomRight,z,0,!0),e.lineTo(n+i,r+o.topRight),e.arc(n+i-o.topRight,r+o.topRight,o.topRight,0,-z,!0),e.lineTo(n+o.topLeft,r)}var ln=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,un=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;function dn(e,t){let n=(``+e).match(ln);if(!n||n[1]===`normal`)return t*1.2;switch(e=+n[2],n[3]){case`px`:return e;case`%`:e/=100}return t*e}var fn=e=>+e||0;function pn(e,t){let n={},r=M(t),i=r?Object.keys(t):t,a=M(e)?r?n=>P(e[n],e[t[n]]):t=>e[t]:()=>e;for(let e of i)n[e]=fn(a(e));return n}function mn(e){return pn(e,{top:`y`,right:`x`,bottom:`y`,left:`x`})}function hn(e){return pn(e,[`topLeft`,`topRight`,`bottomLeft`,`bottomRight`])}function gn(e){let t=mn(e);return t.width=t.left+t.right,t.height=t.top+t.bottom,t}function V(e,t){e||={},t||=B.font;let n=P(e.size,t.size);typeof n==`string`&&(n=parseInt(n,10));let r=P(e.style,t.style);r&&!(``+r).match(un)&&(console.warn(`Invalid font style specified: "`+r+`"`),r=void 0);let i={family:P(e.family,t.family),lineHeight:dn(P(e.lineHeight,t.lineHeight),n),size:n,style:r,weight:P(e.weight,t.weight),string:``};return i.string=Gt(i),i}function _n(e,t,n,r){let i=!0,a,o,s;for(a=0,o=e.length;a<o;++a)if(s=e[a],s!==void 0&&(t!==void 0&&typeof s==`function`&&(s=s(t),i=!1),n!==void 0&&j(s)&&(s=s[n%s.length],i=!1),s!==void 0))return r&&!i&&(r.cacheable=!1),s}function vn(e,t,n){let{min:r,max:i}=e,a=ye(t,(i-r)/2),o=(e,t)=>n&&e===0?0:e+t;return{min:o(r,-Math.abs(a)),max:o(i,a)}}function yn(e,t){return Object.assign(Object.create(e),t)}function bn(e,t=[``],n,r,i=()=>e[0]){let a=n||e;return r===void 0&&(r=In(`_fallback`,e)),new Proxy({[Symbol.toStringTag]:`Object`,_cacheable:!0,_scopes:e,_rootScopes:a,_fallback:r,_getTarget:i,override:n=>bn([n,...e],t,a,r)},{deleteProperty(t,n){return delete t[n],delete t._keys,delete e[0][n],!0},get(n,r){return Tn(n,r,()=>Fn(r,t,e,n))},getOwnPropertyDescriptor(e,t){return Reflect.getOwnPropertyDescriptor(e._scopes[0],t)},getPrototypeOf(){return Reflect.getPrototypeOf(e[0])},has(e,t){return Ln(e).includes(t)},ownKeys(e){return Ln(e)},set(e,t,n){let r=e._storage||=i();return e[t]=r[t]=n,delete e._keys,!0}})}function xn(e,t,n,r){let i={_cacheable:!1,_proxy:e,_context:t,_subProxy:n,_stack:new Set,_descriptors:Sn(e,r),setContext:t=>xn(e,t,n,r),override:i=>xn(e.override(i),t,n,r)};return new Proxy(i,{deleteProperty(t,n){return delete t[n],delete e[n],!0},get(e,t,n){return Tn(e,t,()=>En(e,t,n))},getOwnPropertyDescriptor(t,n){return t._descriptors.allKeys?Reflect.has(e,n)?{enumerable:!0,configurable:!0}:void 0:Reflect.getOwnPropertyDescriptor(e,n)},getPrototypeOf(){return Reflect.getPrototypeOf(e)},has(t,n){return Reflect.has(e,n)},ownKeys(){return Reflect.ownKeys(e)},set(t,n,r){return e[n]=r,delete t[n],!0}})}function Sn(e,t={scriptable:!0,indexable:!0}){let{_scriptable:n=t.scriptable,_indexable:r=t.indexable,_allKeys:i=t.allKeys}=e;return{allKeys:i,scriptable:n,indexable:r,isScriptable:Ne(n)?n:()=>n,isIndexable:Ne(r)?r:()=>r}}var Cn=(e,t)=>e?e+je(t):t,wn=(e,t)=>M(t)&&e!==`adapters`&&(Object.getPrototypeOf(t)===null||t.constructor===Object);function Tn(e,t,n){if(Object.prototype.hasOwnProperty.call(e,t)||t===`constructor`)return e[t];let r=n();return e[t]=r,r}function En(e,t,n){let{_proxy:r,_context:i,_subProxy:a,_descriptors:o}=e,s=r[t];return Ne(s)&&o.isScriptable(t)&&(s=Dn(t,s,e,n)),j(s)&&s.length&&(s=On(t,s,e,o.isIndexable)),wn(t,s)&&(s=xn(s,i,a&&a[t],o)),s}function Dn(e,t,n,r){let{_proxy:i,_context:a,_subProxy:o,_stack:s}=n;if(s.has(e))throw Error(`Recursion detected: `+Array.from(s).join(`->`)+`->`+e);s.add(e);let c=t(a,o||r);return s.delete(e),wn(e,c)&&(c=Mn(i._scopes,i,e,c)),c}function On(e,t,n,r){let{_proxy:i,_context:a,_subProxy:o,_descriptors:s}=n;if(a.index!==void 0&&r(e))return t[a.index%t.length];if(M(t[0])){let n=t,r=i._scopes.filter(e=>e!==n);t=[];for(let c of n){let n=Mn(r,i,e,c);t.push(xn(n,a,o&&o[e],s))}}return t}function kn(e,t,n){return Ne(e)?e(t,n):e}var An=(e,t)=>e===!0?t:typeof e==`string`?Ae(t,e):void 0;function jn(e,t,n,r,i){for(let a of t){let t=An(n,a);if(t){e.add(t);let a=kn(t._fallback,n,i);if(a!==void 0&&a!==n&&a!==r)return a}else if(t===!1&&r!==void 0&&n!==r)return null}return!1}function Mn(e,t,n,r){let i=t._rootScopes,a=kn(t._fallback,n,r),o=[...e,...i],s=new Set;s.add(r);let c=Nn(s,o,n,a||n,r);return c===null||a!==void 0&&a!==n&&(c=Nn(s,o,a,c,r),c===null)?!1:bn(Array.from(s),[``],i,a,()=>Pn(t,n,r))}function Nn(e,t,n,r,i){for(;n;)n=jn(e,t,n,r,i);return n}function Pn(e,t,n){let r=e._getTarget();t in r||(r[t]={});let i=r[t];return j(i)&&M(n)?n:i||{}}function Fn(e,t,n,r){let i;for(let a of t)if(i=In(Cn(a,e),n),i!==void 0)return wn(e,i)?Mn(n,r,e,i):i}function In(e,t){for(let n of t){if(!n)continue;let t=n[e];if(t!==void 0)return t}}function Ln(e){let t=e._keys;return t||=e._keys=Rn(e._scopes),t}function Rn(e){let t=new Set;for(let n of e)for(let e of Object.keys(n).filter(e=>!e.startsWith(`_`)))t.add(e);return Array.from(t)}function zn(e,t,n,r){let{iScale:i}=e,{key:a=`r`}=this._parsing,o=Array(r),s,c,l,u;for(s=0,c=r;s<c;++s)l=s+n,u=t[l],o[s]={r:i.parse(Ae(u,a),l)};return o}var Bn=2**-52||1e-14,Vn=(e,t)=>t<e.length&&!e[t].skip&&e[t],Hn=e=>e===`x`?`y`:`x`;function Un(e,t,n,r){let i=e.skip?t:e,a=t,o=n.skip?t:n,s=et(a,i),c=et(o,a),l=s/(s+c),u=c/(s+c);l=isNaN(l)?0:l,u=isNaN(u)?0:u;let d=r*l,f=r*u;return{previous:{x:a.x-d*(o.x-i.x),y:a.y-d*(o.y-i.y)},next:{x:a.x+f*(o.x-i.x),y:a.y+f*(o.y-i.y)}}}function Wn(e,t,n){let r=e.length,i,a,o,s,c,l=Vn(e,0);for(let u=0;u<r-1;++u)if(c=l,l=Vn(e,u+1),c&&l){if(Ue(t[u],0,Bn)){n[u]=n[u+1]=0;continue}i=n[u]/t[u],a=n[u+1]/t[u],s=i**2+a**2,!(s<=9)&&(o=3/Math.sqrt(s),n[u]=i*o*t[u],n[u+1]=a*o*t[u])}}function Gn(e,t,n=`x`){let r=Hn(n),i=e.length,a,o,s,c=Vn(e,0);for(let l=0;l<i;++l){if(o=s,s=c,c=Vn(e,l+1),!s)continue;let i=s[n],u=s[r];o&&(a=(i-o[n])/3,s[`cp1${n}`]=i-a,s[`cp1${r}`]=u-a*t[l]),c&&(a=(c[n]-i)/3,s[`cp2${n}`]=i+a,s[`cp2${r}`]=u+a*t[l])}}function Kn(e,t=`x`){let n=Hn(t),r=e.length,i=Array(r).fill(0),a=Array(r),o,s,c,l=Vn(e,0);for(o=0;o<r;++o)if(s=c,c=l,l=Vn(e,o+1),c){if(l){let e=l[t]-c[t];i[o]=e===0?0:(l[n]-c[n])/e}a[o]=s?l?He(i[o-1])===He(i[o])?(i[o-1]+i[o])/2:0:i[o-1]:i[o]}Wn(e,i,a),Gn(e,a,t)}function qn(e,t,n){return Math.max(Math.min(e,n),t)}function Jn(e,t){let n,r,i,a,o,s=Qt(e[0],t);for(n=0,r=e.length;n<r;++n)o=a,a=s,s=n<r-1&&Qt(e[n+1],t),a&&(i=e[n],o&&(i.cp1x=qn(i.cp1x,t.left,t.right),i.cp1y=qn(i.cp1y,t.top,t.bottom)),s&&(i.cp2x=qn(i.cp2x,t.left,t.right),i.cp2y=qn(i.cp2y,t.top,t.bottom)))}function Yn(e,t,n,r,i){let a,o,s,c;if(t.spanGaps&&(e=e.filter(e=>!e.skip)),t.cubicInterpolationMode===`monotone`)Kn(e,i);else{let n=r?e[e.length-1]:e[0];for(a=0,o=e.length;a<o;++a)s=e[a],c=Un(n,s,e[Math.min(a+1,o-+!r)%o],t.tension),s.cp1x=c.previous.x,s.cp1y=c.previous.y,s.cp2x=c.next.x,s.cp2y=c.next.y,n=s}t.capBezierPoints&&Jn(e,n)}function Xn(){return typeof window<`u`&&typeof document<`u`}function Zn(e){let t=e.parentNode;return t&&t.toString()===`[object ShadowRoot]`&&(t=t.host),t}function Qn(e,t,n){let r;return typeof e==`string`?(r=parseInt(e,10),e.indexOf(`%`)!==-1&&(r=r/100*t.parentNode[n])):r=e,r}var $n=e=>e.ownerDocument.defaultView.getComputedStyle(e,null);function er(e,t){return $n(e).getPropertyValue(t)}var tr=[`top`,`right`,`bottom`,`left`];function nr(e,t,n){let r={};n=n?`-`+n:``;for(let i=0;i<4;i++){let a=tr[i];r[a]=parseFloat(e[t+`-`+a+n])||0}return r.width=r.left+r.right,r.height=r.top+r.bottom,r}var rr=(e,t,n)=>(e>0||t>0)&&(!n||!n.shadowRoot);function ir(e,t){let n=e.touches,r=n&&n.length?n[0]:e,{offsetX:i,offsetY:a}=r,o=!1,s,c;if(rr(i,a,e.target))s=i,c=a;else{let e=t.getBoundingClientRect();s=r.clientX-e.left,c=r.clientY-e.top,o=!0}return{x:s,y:c,box:o}}function ar(e,t){if(`native`in e)return e;let{canvas:n,currentDevicePixelRatio:r}=t,i=$n(n),a=i.boxSizing===`border-box`,o=nr(i,`padding`),s=nr(i,`border`,`width`),{x:c,y:l,box:u}=ir(e,n),d=o.left+(u&&s.left),f=o.top+(u&&s.top),{width:p,height:m}=t;return a&&(p-=o.width+s.width,m-=o.height+s.height),{x:Math.round((c-d)/p*n.width/r),y:Math.round((l-f)/m*n.height/r)}}function or(e,t,n){let r,i;if(t===void 0||n===void 0){let a=e&&Zn(e);if(!a)t=e.clientWidth,n=e.clientHeight;else{let e=a.getBoundingClientRect(),o=$n(a),s=nr(o,`border`,`width`),c=nr(o,`padding`);t=e.width-c.width-s.width,n=e.height-c.height-s.height,r=Qn(o.maxWidth,a,`clientWidth`),i=Qn(o.maxHeight,a,`clientHeight`)}}return{width:t,height:n,maxWidth:r||Le,maxHeight:i||Le}}var sr=e=>Math.round(e*10)/10;function cr(e,t,n,r){let i=$n(e),a=nr(i,`margin`),o=Qn(i.maxWidth,e,`clientWidth`)||Le,s=Qn(i.maxHeight,e,`clientHeight`)||Le,c=or(e,t,n),{width:l,height:u}=c;if(i.boxSizing===`content-box`){let e=nr(i,`border`,`width`),t=nr(i,`padding`);l-=t.width+e.width,u-=t.height+e.height}return l=Math.max(0,l-a.width),u=Math.max(0,r?l/r:u-a.height),l=sr(Math.min(l,o,c.maxWidth)),u=sr(Math.min(u,s,c.maxHeight)),l&&!u&&(u=sr(l/2)),(t!==void 0||n!==void 0)&&r&&c.height&&u>c.height&&(u=c.height,l=sr(Math.floor(u*r))),{width:l,height:u}}function lr(e,t,n){let r=t||1,i=sr(e.height*r),a=sr(e.width*r);e.height=sr(e.height),e.width=sr(e.width);let o=e.canvas;return o.style&&(n||!o.style.height&&!o.style.width)&&(o.style.height=`${e.height}px`,o.style.width=`${e.width}px`),e.currentDevicePixelRatio!==r||o.height!==i||o.width!==a?(e.currentDevicePixelRatio=r,o.height=i,o.width=a,e.ctx.setTransform(r,0,0,r,0,0),!0):!1}var ur=function(){let e=!1;try{let t={get passive(){return e=!0,!1}};Xn()&&(window.addEventListener(`test`,null,t),window.removeEventListener(`test`,null,t))}catch{}return e}();function dr(e,t){let n=er(e,t),r=n&&n.match(/^(\d+)(\.\d+)?px$/);return r?+r[1]:void 0}function fr(e,t,n,r){return{x:e.x+n*(t.x-e.x),y:e.y+n*(t.y-e.y)}}function pr(e,t,n,r){return{x:e.x+n*(t.x-e.x),y:r===`middle`?n<.5?e.y:t.y:r===`after`?n<1?e.y:t.y:n>0?t.y:e.y}}function mr(e,t,n,r){let i={x:e.cp2x,y:e.cp2y},a={x:t.cp1x,y:t.cp1y},o=fr(e,i,n),s=fr(i,a,n),c=fr(a,t,n);return fr(fr(o,s,n),fr(s,c,n),n)}var hr=function(e,t){return{x(n){return e+e+t-n},setWidth(e){t=e},textAlign(e){return e===`center`?e:e===`right`?`left`:`right`},xPlus(e,t){return e-t},leftForLtr(e,t){return e-t}}},gr=function(){return{x(e){return e},setWidth(e){},textAlign(e){return e},xPlus(e,t){return e+t},leftForLtr(e,t){return e}}};function _r(e,t,n){return e?hr(t,n):gr()}function vr(e,t){let n,r;(t===`ltr`||t===`rtl`)&&(n=e.canvas.style,r=[n.getPropertyValue(`direction`),n.getPropertyPriority(`direction`)],n.setProperty(`direction`,t,`important`),e.prevTextDirection=r)}function yr(e,t){t!==void 0&&(delete e.prevTextDirection,e.canvas.style.setProperty(`direction`,t[0],t[1]))}function br(e){return e===`angle`?{between:rt,compare:tt,normalize:nt}:{between:ot,compare:(e,t)=>e-t,normalize:e=>e}}function xr({start:e,end:t,count:n,loop:r,style:i}){return{start:e%n,end:t%n,loop:r&&(t-e+1)%n===0,style:i}}function Sr(e,t,n){let{property:r,start:i,end:a}=n,{between:o,normalize:s}=br(r),c=t.length,{start:l,end:u,loop:d}=e,f,p;if(d){for(l+=c,u+=c,f=0,p=c;f<p&&o(s(t[l%c][r]),i,a);++f)l--,u--;l%=c,u%=c}return u<l&&(u+=c),{start:l,end:u,loop:d,style:e.style}}function Cr(e,t,n){if(!n)return[e];let{property:r,start:i,end:a}=n,o=t.length,{compare:s,between:c,normalize:l}=br(r),{start:u,end:d,loop:f,style:p}=Sr(e,t,n),m=[],h=!1,g=null,_,v,y,b=()=>c(i,y,_)&&s(i,y)!==0,x=()=>s(a,_)===0||c(a,y,_),S=()=>h||b(),C=()=>!h||x();for(let e=u,n=u;e<=d;++e)v=t[e%o],!v.skip&&(_=l(v[r]),_!==y&&(h=c(_,i,a),g===null&&S()&&(g=s(_,i)===0?e:n),g!==null&&C()&&(m.push(xr({start:g,end:e,loop:f,count:o,style:p})),g=null),n=e,y=_));return g!==null&&m.push(xr({start:g,end:d,loop:f,count:o,style:p})),m}function wr(e,t){let n=[],r=e.segments;for(let i=0;i<r.length;i++){let a=Cr(r[i],e.points,t);a.length&&n.push(...a)}return n}function Tr(e,t,n,r){let i=0,a=t-1;if(n&&!r)for(;i<t&&!e[i].skip;)i++;for(;i<t&&e[i].skip;)i++;for(i%=t,n&&(a+=i);a>i&&e[a%t].skip;)a--;return a%=t,{start:i,end:a}}function Er(e,t,n,r){let i=e.length,a=[],o=t,s=e[t],c;for(c=t+1;c<=n;++c){let n=e[c%i];n.skip||n.stop?s.skip||(r=!1,a.push({start:t%i,end:(c-1)%i,loop:r}),t=o=n.stop?c:null):(o=c,s.skip&&(t=c)),s=n}return o!==null&&a.push({start:t%i,end:o%i,loop:r}),a}function Dr(e,t){let n=e.points,r=e.options.spanGaps,i=n.length;if(!i)return[];let a=!!e._loop,{start:o,end:s}=Tr(n,i,a,r);return r===!0?Or(e,[{start:o,end:s,loop:a}],n,t):Or(e,Er(n,o,s<o?s+i:s,!!e._fullLoop&&o===0&&s===i-1),n,t)}function Or(e,t,n,r){return!r||!r.setContext||!n?t:kr(e,t,n,r)}function kr(e,t,n,r){let i=e._chart.getContext(),a=Ar(e.options),{_datasetIndex:o,options:{spanGaps:s}}=e,c=n.length,l=[],u=a,d=t[0].start,f=d;function p(e,t,r,i){let a=s?-1:1;if(e!==t){for(e+=c;n[e%c].skip;)e-=a;for(;n[t%c].skip;)t+=a;e%c!==t%c&&(l.push({start:e%c,end:t%c,loop:r,style:i}),u=i,d=t%c)}}for(let e of t){d=s?d:e.start;let t=n[d%c],a;for(f=d+1;f<=e.end;f++){let s=n[f%c];a=Ar(r.setContext(yn(i,{type:`segment`,p0:t,p1:s,p0DataIndex:(f-1)%c,p1DataIndex:f%c,datasetIndex:o}))),jr(a,u)&&p(d,f-1,e.loop,u),t=s,u=a}d<f-1&&p(d,f-1,e.loop,u)}return l}function Ar(e){return{backgroundColor:e.backgroundColor,borderCapStyle:e.borderCapStyle,borderDash:e.borderDash,borderDashOffset:e.borderDashOffset,borderJoinStyle:e.borderJoinStyle,borderWidth:e.borderWidth,borderColor:e.borderColor}}function jr(e,t){if(!t)return!1;let n=[],r=function(e,t){return Dt(t)?(n.includes(t)||n.push(t),n.indexOf(t)):t};return JSON.stringify(e,r)!==JSON.stringify(t,r)}function Mr(e,t,n){return e.options.clip?e[n]:t[n]}function Nr(e,t){let{xScale:n,yScale:r}=e;return n&&r?{left:Mr(n,t,`left`),right:Mr(n,t,`right`),top:Mr(r,t,`top`),bottom:Mr(r,t,`bottom`)}:t}function Pr(e,t){let n=t._clip;if(n.disabled)return!1;let r=Nr(t,e.chartArea);return{left:n.left===!1?0:r.left-(n.left===!0?0:n.left),right:n.right===!1?e.width:r.right+(n.right===!0?0:n.right),top:n.top===!1?0:r.top-(n.top===!0?0:n.top),bottom:n.bottom===!1?e.height:r.bottom+(n.bottom===!0?0:n.bottom)}}var Fr=new class{constructor(){this._request=null,this._charts=new Map,this._running=!1,this._lastDate=void 0}_notify(e,t,n,r){let i=t.listeners[r],a=t.duration;i.forEach(r=>r({chart:e,initial:t.initial,numSteps:a,currentStep:Math.min(n-t.start,a)}))}_refresh(){this._request||=(this._running=!0,ht.call(window,()=>{this._update(),this._request=null,this._running&&this._refresh()}))}_update(e=Date.now()){let t=0;this._charts.forEach((n,r)=>{if(!n.running||!n.items.length)return;let i=n.items,a=i.length-1,o=!1,s;for(;a>=0;--a)s=i[a],s._active?(s._total>n.duration&&(n.duration=s._total),s.tick(e),o=!0):(i[a]=i[i.length-1],i.pop());o&&(r.draw(),this._notify(r,n,e,`progress`)),i.length||(n.running=!1,this._notify(r,n,e,`complete`),n.initial=!1),t+=i.length}),this._lastDate=e,t===0&&(this._running=!1)}_getAnims(e){let t=this._charts,n=t.get(e);return n||(n={running:!1,initial:!0,items:[],listeners:{complete:[],progress:[]}},t.set(e,n)),n}listen(e,t,n){this._getAnims(e).listeners[t].push(n)}add(e,t){t&&t.length&&this._getAnims(e).items.push(...t)}has(e){return this._getAnims(e).items.length>0}start(e){let t=this._charts.get(e);t&&(t.running=!0,t.start=Date.now(),t.duration=t.items.reduce((e,t)=>Math.max(e,t._duration),0),this._refresh())}running(e){if(!this._running)return!1;let t=this._charts.get(e);return!(!t||!t.running||!t.items.length)}stop(e){let t=this._charts.get(e);if(!t||!t.items.length)return;let n=t.items,r=n.length-1;for(;r>=0;--r)n[r].cancel();t.items=[],this._notify(e,t,Date.now(),`complete`)}remove(e){return this._charts.delete(e)}},Ir=`transparent`,Lr={boolean(e,t,n){return n>.5?t:e},color(e,t,n){let r=Ot(e||Ir),i=r.valid&&Ot(t||Ir);return i&&i.valid?i.mix(r,n).hexString():t},number(e,t,n){return e+(t-e)*n}},Rr=class{constructor(e,t,n,r){let i=t[n];r=_n([e.to,r,i,e.from]);let a=_n([e.from,i,r]);this._active=!0,this._fn=e.fn||Lr[e.type||typeof a],this._easing=Et[e.easing]||Et.linear,this._start=Math.floor(Date.now()+(e.delay||0)),this._duration=this._total=Math.floor(e.duration),this._loop=!!e.loop,this._target=t,this._prop=n,this._from=a,this._to=r,this._promises=void 0}active(){return this._active}update(e,t,n){if(this._active){this._notify(!1);let r=this._target[this._prop],i=n-this._start,a=this._duration-i;this._start=n,this._duration=Math.floor(Math.max(a,e.duration)),this._total+=i,this._loop=!!e.loop,this._to=_n([e.to,t,r,e.from]),this._from=_n([e.from,r,t])}}cancel(){this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))}tick(e){let t=e-this._start,n=this._duration,r=this._prop,i=this._from,a=this._loop,o=this._to,s;if(this._active=i!==o&&(a||t<n),!this._active){this._target[r]=o,this._notify(!0);return}if(t<0){this._target[r]=i;return}s=t/n%2,s=a&&s>1?2-s:s,s=this._easing(Math.min(1,Math.max(0,s))),this._target[r]=this._fn(i,o,s)}wait(){let e=this._promises||=[];return new Promise((t,n)=>{e.push({res:t,rej:n})})}_notify(e){let t=e?`res`:`rej`,n=this._promises||[];for(let e=0;e<n.length;e++)n[e][t]()}},zr=class{constructor(e,t){this._chart=e,this._properties=new Map,this.configure(t)}configure(e){if(!M(e))return;let t=Object.keys(B.animation),n=this._properties;Object.getOwnPropertyNames(e).forEach(r=>{let i=e[r];if(!M(i))return;let a={};for(let e of t)a[e]=i[e];(j(i.properties)&&i.properties||[r]).forEach(e=>{(e===r||!n.has(e))&&n.set(e,a)})})}_animateOptions(e,t){let n=t.options,r=Vr(e,n);if(!r)return[];let i=this._createAnimations(r,n);return n.$shared&&Br(e.options.$animations,n).then(()=>{e.options=n},()=>{}),i}_createAnimations(e,t){let n=this._properties,r=[],i=e.$animations||={},a=Object.keys(t),o=Date.now(),s;for(s=a.length-1;s>=0;--s){let c=a[s];if(c.charAt(0)===`$`)continue;if(c===`options`){r.push(...this._animateOptions(e,t));continue}let l=t[c],u=i[c],d=n.get(c);if(u){if(d&&u.active()){u.update(d,l,o);continue}u.cancel()}if(!d||!d.duration){e[c]=l;continue}i[c]=u=new Rr(d,e,c,l),r.push(u)}return r}update(e,t){if(this._properties.size===0){Object.assign(e,t);return}let n=this._createAnimations(e,t);if(n.length)return Fr.add(this._chart,n),!0}};function Br(e,t){let n=[],r=Object.keys(t);for(let t=0;t<r.length;t++){let i=e[r[t]];i&&i.active()&&n.push(i.wait())}return Promise.all(n)}function Vr(e,t){if(!t)return;let n=e.options;if(!n){e.options=t;return}return n.$shared&&(e.options=n=Object.assign({},n,{$shared:!1,$animations:{}})),n}function Hr(e,t){let n=e&&e.options||{},r=n.reverse,i=n.min===void 0?t:0,a=n.max===void 0?t:0;return{start:r?a:i,end:r?i:a}}function Ur(e,t,n){if(n===!1)return!1;let r=Hr(e,n),i=Hr(t,n);return{top:i.end,right:r.end,bottom:i.start,left:r.start}}function Wr(e){let t,n,r,i;return M(e)?(t=e.top,n=e.right,r=e.bottom,i=e.left):t=n=r=i=e,{top:t,right:n,bottom:r,left:i,disabled:e===!1}}function Gr(e,t){let n=[],r=e._getSortedDatasetMetas(t),i,a;for(i=0,a=r.length;i<a;++i)n.push(r[i].index);return n}function Kr(e,t,n,r={}){let i=e.keys,a=r.mode===`single`,o,s,c,l;if(t===null)return;let u=!1;for(o=0,s=i.length;o<s;++o){if(c=+i[o],c===n){if(u=!0,r.all)continue;break}l=e.values[c],N(l)&&(a||t===0||He(t)===He(l))&&(t+=l)}return!u&&!r.all?0:t}function qr(e,t){let{iScale:n,vScale:r}=t,i=n.axis===`x`?`x`:`y`,a=r.axis===`x`?`x`:`y`,o=Object.keys(e),s=Array(o.length),c,l,u;for(c=0,l=o.length;c<l;++c)u=o[c],s[c]={[i]:u,[a]:e[u]};return s}function Jr(e,t){let n=e&&e.options.stacked;return n||n===void 0&&t.stack!==void 0}function Yr(e,t,n){return`${e.id}.${t.id}.${n.stack||n.type}`}function Xr(e){let{min:t,max:n,minDefined:r,maxDefined:i}=e.getUserBounds();return{min:r?t:-1/0,max:i?n:1/0}}function Zr(e,t,n){let r=e[t]||(e[t]={});return r[n]||(r[n]={})}function Qr(e,t,n,r){for(let i of t.getMatchingVisibleMetas(r).reverse()){let t=e[i.index];if(n&&t>0||!n&&t<0)return i.index}return null}function $r(e,t){let{chart:n,_cachedMeta:r}=e,i=n._stacks||={},{iScale:a,vScale:o,index:s}=r,c=a.axis,l=o.axis,u=Yr(a,o,r),d=t.length,f;for(let e=0;e<d;++e){let n=t[e],{[c]:a,[l]:d}=n,p=n._stacks||={};f=p[l]=Zr(i,u,a),f[s]=d,f._top=Qr(f,o,!0,r.type),f._bottom=Qr(f,o,!1,r.type);let m=f._visualValues||(f._visualValues={});m[s]=d}}function ei(e,t){let n=e.scales;return Object.keys(n).filter(e=>n[e].axis===t).shift()}function ti(e,t){return yn(e,{active:!1,dataset:void 0,datasetIndex:t,index:t,mode:`default`,type:`dataset`})}function ni(e,t,n){return yn(e,{active:!1,dataIndex:t,parsed:void 0,raw:void 0,element:n,index:t,mode:`default`,type:`data`})}function ri(e,t){let n=e.controller.index,r=e.vScale&&e.vScale.axis;if(r){t||=e._parsed;for(let e of t){let t=e._stacks;if(!t||t[r]===void 0||t[r][n]===void 0)return;delete t[r][n],t[r]._visualValues!==void 0&&t[r]._visualValues[n]!==void 0&&delete t[r]._visualValues[n]}}}var ii=e=>e===`reset`||e===`none`,ai=(e,t)=>t?e:Object.assign({},e),oi=(e,t,n)=>e&&!t.hidden&&t._stacked&&{keys:Gr(n,!0),values:null},si=class{static defaults={};static datasetElementType=null;static dataElementType=null;constructor(e,t){this.chart=e,this._ctx=e.ctx,this.index=t,this._cachedDataOpts={},this._cachedMeta=this.getMeta(),this._type=this._cachedMeta.type,this.options=void 0,this._parsing=!1,this._data=void 0,this._objectData=void 0,this._sharedOptions=void 0,this._drawStart=void 0,this._drawCount=void 0,this.enableOptionSharing=!1,this.supportsDecimation=!1,this.$context=void 0,this._syncList=[],this.datasetElementType=new.target.datasetElementType,this.dataElementType=new.target.dataElementType,this.initialize()}initialize(){let e=this._cachedMeta;this.configure(),this.linkScales(),e._stacked=Jr(e.vScale,e),this.addElements(),this.options.fill&&!this.chart.isPluginEnabled(`filler`)&&console.warn(`Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options`)}updateIndex(e){this.index!==e&&ri(this._cachedMeta),this.index=e}linkScales(){let e=this.chart,t=this._cachedMeta,n=this.getDataset(),r=(e,t,n,r)=>e===`x`?t:e===`r`?r:n,i=t.xAxisID=P(n.xAxisID,ei(e,`x`)),a=t.yAxisID=P(n.yAxisID,ei(e,`y`)),o=t.rAxisID=P(n.rAxisID,ei(e,`r`)),s=t.indexAxis,c=t.iAxisID=r(s,i,a,o),l=t.vAxisID=r(s,a,i,o);t.xScale=this.getScaleForId(i),t.yScale=this.getScaleForId(a),t.rScale=this.getScaleForId(o),t.iScale=this.getScaleForId(c),t.vScale=this.getScaleForId(l)}getDataset(){return this.chart.data.datasets[this.index]}getMeta(){return this.chart.getDatasetMeta(this.index)}getScaleForId(e){return this.chart.scales[e]}_getOtherScale(e){let t=this._cachedMeta;return e===t.iScale?t.vScale:t.iScale}reset(){this._update(`reset`)}_destroy(){let e=this._cachedMeta;this._data&&pt(this._data,this),e._stacked&&ri(e)}_dataCheck(){let e=this.getDataset(),t=e.data||=[],n=this._data;if(M(t)){let e=this._cachedMeta;this._data=qr(t,e)}else if(n!==t){if(n){pt(n,this);let e=this._cachedMeta;ri(e),e._parsed=[]}t&&Object.isExtensible(t)&&ft(t,this),this._syncList=[],this._data=t}}addElements(){let e=this._cachedMeta;this._dataCheck(),this.datasetElementType&&(e.dataset=new this.datasetElementType)}buildOrUpdateElements(e){let t=this._cachedMeta,n=this.getDataset(),r=!1;this._dataCheck();let i=t._stacked;t._stacked=Jr(t.vScale,t),t.stack!==n.stack&&(r=!0,ri(t),t.stack=n.stack),this._resyncElements(e),(r||i!==t._stacked)&&($r(this,t._parsed),t._stacked=Jr(t.vScale,t))}configure(){let e=this.chart.config,t=e.datasetScopeKeys(this._type),n=e.getOptionScopes(this.getDataset(),t,!0);this.options=e.createResolver(n,this.getContext()),this._parsing=this.options.parsing,this._cachedDataOpts={}}parse(e,t){let{_cachedMeta:n,_data:r}=this,{iScale:i,_stacked:a}=n,o=i.axis,s=e===0&&t===r.length||n._sorted,c=e>0&&n._parsed[e-1],l,u,d;if(this._parsing===!1)n._parsed=r,n._sorted=!0,d=r;else{d=j(r[e])?this.parseArrayData(n,r,e,t):M(r[e])?this.parseObjectData(n,r,e,t):this.parsePrimitiveData(n,r,e,t);let i=()=>u[o]===null||c&&u[o]<c[o];for(l=0;l<t;++l)n._parsed[l+e]=u=d[l],s&&(i()&&(s=!1),c=u);n._sorted=s}a&&$r(this,d)}parsePrimitiveData(e,t,n,r){let{iScale:i,vScale:a}=e,o=i.axis,s=a.axis,c=i.getLabels(),l=i===a,u=Array(r),d,f,p;for(d=0,f=r;d<f;++d)p=d+n,u[d]={[o]:l||i.parse(c[p],p),[s]:a.parse(t[p],p)};return u}parseArrayData(e,t,n,r){let{xScale:i,yScale:a}=e,o=Array(r),s,c,l,u;for(s=0,c=r;s<c;++s)l=s+n,u=t[l],o[s]={x:i.parse(u[0],l),y:a.parse(u[1],l)};return o}parseObjectData(e,t,n,r){let{xScale:i,yScale:a}=e,{xAxisKey:o=`x`,yAxisKey:s=`y`}=this._parsing,c=Array(r),l,u,d,f;for(l=0,u=r;l<u;++l)d=l+n,f=t[d],c[l]={x:i.parse(Ae(f,o),d),y:a.parse(Ae(f,s),d)};return c}getParsed(e){return this._cachedMeta._parsed[e]}getDataElement(e){return this._cachedMeta.data[e]}applyStack(e,t,n){let r=this.chart,i=this._cachedMeta,a=t[e.axis];return Kr({keys:Gr(r,!0),values:t._stacks[e.axis]._visualValues},a,i.index,{mode:n})}updateRangeFromParsed(e,t,n,r){let i=n[t.axis],a=i===null?NaN:i,o=r&&n._stacks[t.axis];r&&o&&(r.values=o,a=Kr(r,i,this._cachedMeta.index)),e.min=Math.min(e.min,a),e.max=Math.max(e.max,a)}getMinMax(e,t){let n=this._cachedMeta,r=n._parsed,i=n._sorted&&e===n.iScale,a=r.length,o=this._getOtherScale(e),s=oi(t,n,this.chart),c={min:1/0,max:-1/0},{min:l,max:u}=Xr(o),d,f;function p(){f=r[d];let t=f[o.axis];return!N(f[e.axis])||l>t||u<t}for(d=0;d<a&&!(!p()&&(this.updateRangeFromParsed(c,e,f,s),i));++d);if(i){for(d=a-1;d>=0;--d)if(!p()){this.updateRangeFromParsed(c,e,f,s);break}}return c}getAllParsedValues(e){let t=this._cachedMeta._parsed,n=[],r,i,a;for(r=0,i=t.length;r<i;++r)a=t[r][e.axis],N(a)&&n.push(a);return n}getMaxOverflow(){return!1}getLabelAndValue(e){let t=this._cachedMeta,n=t.iScale,r=t.vScale,i=this.getParsed(e);return{label:n?``+n.getLabelForValue(i[n.axis]):``,value:r?``+r.getLabelForValue(i[r.axis]):``}}_update(e){let t=this._cachedMeta;this.update(e||`default`),t._clip=Wr(P(this.options.clip,Ur(t.xScale,t.yScale,this.getMaxOverflow())))}update(e){}draw(){let e=this._ctx,t=this.chart,n=this._cachedMeta,r=n.data||[],i=t.chartArea,a=[],o=this._drawStart||0,s=this._drawCount||r.length-o,c=this.options.drawActiveElementsOnTop,l;for(n.dataset&&n.dataset.draw(e,i,o,s),l=o;l<o+s;++l){let t=r[l];t.hidden||(t.active&&c?a.push(t):t.draw(e,i))}for(l=0;l<a.length;++l)a[l].draw(e,i)}getStyle(e,t){let n=t?`active`:`default`;return e===void 0&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(n):this.resolveDataElementOptions(e||0,n)}getContext(e,t,n){let r=this.getDataset(),i;if(e>=0&&e<this._cachedMeta.data.length){let t=this._cachedMeta.data[e];i=t.$context||=ni(this.getContext(),e,t),i.parsed=this.getParsed(e),i.raw=r.data[e],i.index=i.dataIndex=e}else i=this.$context||=ti(this.chart.getContext(),this.index),i.dataset=r,i.index=i.datasetIndex=this.index;return i.active=!!t,i.mode=n,i}resolveDatasetElementOptions(e){return this._resolveElementOptions(this.datasetElementType.id,e)}resolveDataElementOptions(e,t){return this._resolveElementOptions(this.dataElementType.id,t,e)}_resolveElementOptions(e,t=`default`,n){let r=t===`active`,i=this._cachedDataOpts,a=e+`-`+t,o=i[a],s=this.enableOptionSharing&&Me(n);if(o)return ai(o,s);let c=this.chart.config,l=c.datasetElementScopeKeys(this._type,e),u=r?[`${e}Hover`,`hover`,e,``]:[e,``],d=c.getOptionScopes(this.getDataset(),l),f=Object.keys(B.elements[e]),p=c.resolveNamedOptions(d,f,()=>this.getContext(n,r,t),u);return p.$shared&&(p.$shared=s,i[a]=Object.freeze(ai(p,s))),p}_resolveAnimations(e,t,n){let r=this.chart,i=this._cachedDataOpts,a=`animation-${t}`,o=i[a];if(o)return o;let s;if(r.options.animation!==!1){let r=this.chart.config,i=r.datasetAnimationScopeKeys(this._type,t),a=r.getOptionScopes(this.getDataset(),i);s=r.createResolver(a,this.getContext(e,n,t))}let c=new zr(r,s&&s.animations);return s&&s._cacheable&&(i[a]=Object.freeze(c)),c}getSharedOptions(e){if(e.$shared)return this._sharedOptions||=Object.assign({},e)}includeOptions(e,t){return!t||ii(e)||this.chart._animationsDisabled}_getSharedOptions(e,t){let n=this.resolveDataElementOptions(e,t),r=this._sharedOptions,i=this.getSharedOptions(n),a=this.includeOptions(t,i)||i!==r;return this.updateSharedOptions(i,t,n),{sharedOptions:i,includeOptions:a}}updateElement(e,t,n,r){ii(r)?Object.assign(e,n):this._resolveAnimations(t,r).update(e,n)}updateSharedOptions(e,t,n){e&&!ii(t)&&this._resolveAnimations(void 0,t).update(e,n)}_setStyle(e,t,n,r){e.active=r;let i=this.getStyle(t,r);this._resolveAnimations(t,n,r).update(e,{options:!r&&this.getSharedOptions(i)||i})}removeHoverStyle(e,t,n){this._setStyle(e,n,`active`,!1)}setHoverStyle(e,t,n){this._setStyle(e,n,`active`,!0)}_removeDatasetHoverStyle(){let e=this._cachedMeta.dataset;e&&this._setStyle(e,void 0,`active`,!1)}_setDatasetHoverStyle(){let e=this._cachedMeta.dataset;e&&this._setStyle(e,void 0,`active`,!0)}_resyncElements(e){let t=this._data,n=this._cachedMeta.data;for(let[e,t,n]of this._syncList)this[e](t,n);this._syncList=[];let r=n.length,i=t.length,a=Math.min(i,r);a&&this.parse(0,a),i>r?this._insertElements(r,i-r,e):i<r&&this._removeElements(i,r-i)}_insertElements(e,t,n=!0){let r=this._cachedMeta,i=r.data,a=e+t,o,s=e=>{for(e.length+=t,o=e.length-1;o>=a;o--)e[o]=e[o-t]};for(s(i),o=e;o<a;++o)i[o]=new this.dataElementType;this._parsing&&s(r._parsed),this.parse(e,t),n&&this.updateElements(i,e,t,`reset`)}updateElements(e,t,n,r){}_removeElements(e,t){let n=this._cachedMeta;if(this._parsing){let r=n._parsed.splice(e,t);n._stacked&&ri(n,r)}n.data.splice(e,t)}_sync(e){if(this._parsing)this._syncList.push(e);else{let[t,n,r]=e;this[t](n,r)}this.chart._dataChanges.push([this.index,...e])}_onDataPush(){let e=arguments.length;this._sync([`_insertElements`,this.getDataset().data.length-e,e])}_onDataPop(){this._sync([`_removeElements`,this._cachedMeta.data.length-1,1])}_onDataShift(){this._sync([`_removeElements`,0,1])}_onDataSplice(e,t){t&&this._sync([`_removeElements`,e,t]);let n=arguments.length-2;n&&this._sync([`_insertElements`,e,n])}_onDataUnshift(){this._sync([`_insertElements`,0,arguments.length])}};function ci(e,t){if(!e._cache.$bar){let n=e.getMatchingVisibleMetas(t),r=[];for(let t=0,i=n.length;t<i;t++)r=r.concat(n[t].controller.getAllParsedValues(e));e._cache.$bar=mt(r.sort((e,t)=>e-t))}return e._cache.$bar}function li(e){let t=e.iScale,n=ci(t,e.type),r=t._length,i,a,o,s,c=()=>{o!==32767&&o!==-32768&&(Me(s)&&(r=Math.min(r,Math.abs(o-s)||r)),s=o)};for(i=0,a=n.length;i<a;++i)o=t.getPixelForValue(n[i]),c();for(s=void 0,i=0,a=t.ticks.length;i<a;++i)o=t.getPixelForTick(i),c();return r}function ui(e,t,n,r){let i=n.barThickness,a,o;return A(i)?(a=t.min*n.categoryPercentage,o=n.barPercentage):(a=i*r,o=1),{chunk:a/r,ratio:o,start:t.pixels[e]-a/2}}function di(e,t,n,r){let i=t.pixels,a=i[e],o=e>0?i[e-1]:null,s=e<i.length-1?i[e+1]:null,c=n.categoryPercentage;o===null&&(o=a-(s===null?t.end-t.start:s-a)),s===null&&(s=a+a-o);let l=a-(a-Math.min(o,s))/2*c;return{chunk:Math.abs(s-o)/2*c/r,ratio:n.barPercentage,start:l}}function fi(e,t,n,r){let i=n.parse(e[0],r),a=n.parse(e[1],r),o=Math.min(i,a),s=Math.max(i,a),c=o,l=s;Math.abs(o)>Math.abs(s)&&(c=s,l=o),t[n.axis]=l,t._custom={barStart:c,barEnd:l,start:i,end:a,min:o,max:s}}function pi(e,t,n,r){return j(e)?fi(e,t,n,r):t[n.axis]=n.parse(e,r),t}function mi(e,t,n,r){let i=e.iScale,a=e.vScale,o=i.getLabels(),s=i===a,c=[],l,u,d,f;for(l=n,u=n+r;l<u;++l)f=t[l],d={},d[i.axis]=s||i.parse(o[l],l),c.push(pi(f,d,a,l));return c}function hi(e){return e&&e.barStart!==void 0&&e.barEnd!==void 0}function gi(e,t,n){return e===0?(t.isHorizontal()?1:-1)*(t.min>=n?1:-1):He(e)}function _i(e){let t,n,r,i,a;return e.horizontal?(t=e.base>e.x,n=`left`,r=`right`):(t=e.base<e.y,n=`bottom`,r=`top`),t?(i=`end`,a=`start`):(i=`start`,a=`end`),{start:n,end:r,reverse:t,top:i,bottom:a}}function vi(e,t,n,r){let i=t.borderSkipped,a={};if(!i){e.borderSkipped=a;return}if(i===!0){e.borderSkipped={top:!0,right:!0,bottom:!0,left:!0};return}let{start:o,end:s,reverse:c,top:l,bottom:u}=_i(e);i===`middle`&&n&&(e.enableBorderRadius=!0,(n._top||0)===r?i=l:(n._bottom||0)===r?i=u:(a[yi(u,o,s,c)]=!0,i=l)),a[yi(i,o,s,c)]=!0,e.borderSkipped=a}function yi(e,t,n,r){return r?(e=bi(e,t,n),e=xi(e,n,t)):e=xi(e,t,n),e}function bi(e,t,n){return e===t?n:e===n?t:e}function xi(e,t,n){return e===`start`?t:e===`end`?n:e}function Si(e,{inflateAmount:t},n){e.inflateAmount=t===`auto`?n===1?.33:0:t}var Ci=class extends si{static id=`bar`;static defaults={datasetElementType:!1,dataElementType:`bar`,categoryPercentage:.8,barPercentage:.9,grouped:!0,animations:{numbers:{type:`number`,properties:[`x`,`y`,`base`,`width`,`height`]}}};static overrides={scales:{_index_:{type:`category`,offset:!0,grid:{offset:!0}},_value_:{type:`linear`,beginAtZero:!0}}};parsePrimitiveData(e,t,n,r){return mi(e,t,n,r)}parseArrayData(e,t,n,r){return mi(e,t,n,r)}parseObjectData(e,t,n,r){let{iScale:i,vScale:a}=e,{xAxisKey:o=`x`,yAxisKey:s=`y`}=this._parsing,c=i.axis===`x`?o:s,l=a.axis===`x`?o:s,u=[],d,f,p,m;for(d=n,f=n+r;d<f;++d)m=t[d],p={},p[i.axis]=i.parse(Ae(m,c),d),u.push(pi(Ae(m,l),p,a,d));return u}updateRangeFromParsed(e,t,n,r){super.updateRangeFromParsed(e,t,n,r);let i=n._custom;i&&t===this._cachedMeta.vScale&&(e.min=Math.min(e.min,i.min),e.max=Math.max(e.max,i.max))}getMaxOverflow(){return 0}getLabelAndValue(e){let{iScale:t,vScale:n}=this._cachedMeta,r=this.getParsed(e),i=r._custom,a=hi(i)?`[`+i.start+`, `+i.end+`]`:``+n.getLabelForValue(r[n.axis]);return{label:``+t.getLabelForValue(r[t.axis]),value:a}}initialize(){this.enableOptionSharing=!0,super.initialize();let e=this._cachedMeta;e.stack=this.getDataset().stack}update(e){let t=this._cachedMeta;this.updateElements(t.data,0,t.data.length,e)}updateElements(e,t,n,r){let i=r===`reset`,{index:a,_cachedMeta:{vScale:o}}=this,s=o.getBasePixel(),c=o.isHorizontal(),l=this._getRuler(),{sharedOptions:u,includeOptions:d}=this._getSharedOptions(t,r);for(let f=t;f<t+n;f++){let t=this.getParsed(f),n=i||A(t[o.axis])?{base:s,head:s}:this._calculateBarValuePixels(f),p=this._calculateBarIndexPixels(f,l),m=(t._stacks||{})[o.axis],h={horizontal:c,base:n.base,enableBorderRadius:!m||hi(t._custom)||a===m._top||a===m._bottom,x:c?n.head:p.center,y:c?p.center:n.head,height:c?p.size:Math.abs(n.size),width:c?Math.abs(n.size):p.size};d&&(h.options=u||this.resolveDataElementOptions(f,e[f].active?`active`:r));let g=h.options||e[f].options;vi(h,g,m,a),Si(h,g,l.ratio),this.updateElement(e[f],f,h,r)}}_getStacks(e,t){let{iScale:n}=this._cachedMeta,r=n.getMatchingVisibleMetas(this._type).filter(e=>e.controller.options.grouped),i=n.options.stacked,a=[],o=this._cachedMeta.controller.getParsed(t),s=o&&o[n.axis],c=e=>{let t=e._parsed.find(e=>e[n.axis]===s),r=t&&t[e.vScale.axis];if(A(r)||isNaN(r))return!0};for(let n of r)if(!(t!==void 0&&c(n))&&((i===!1||a.indexOf(n.stack)===-1||i===void 0&&n.stack===void 0)&&a.push(n.stack),n.index===e))break;return a.length||a.push(void 0),a}_getStackCount(e){return this._getStacks(void 0,e).length}_getAxisCount(){return this._getAxis().length}getFirstScaleIdForIndexAxis(){let e=this.chart.scales,t=this.chart.options.indexAxis;return Object.keys(e).filter(n=>e[n].axis===t).shift()}_getAxis(){let e={},t=this.getFirstScaleIdForIndexAxis();for(let n of this.chart.data.datasets)e[P(this.chart.options.indexAxis===`x`?n.xAxisID:n.yAxisID,t)]=!0;return Object.keys(e)}_getStackIndex(e,t,n){let r=this._getStacks(e,n),i=t===void 0?-1:r.indexOf(t);return i===-1?r.length-1:i}_getRuler(){let e=this.options,t=this._cachedMeta,n=t.iScale,r=[],i,a;for(i=0,a=t.data.length;i<a;++i)r.push(n.getPixelForValue(this.getParsed(i)[n.axis],i));let o=e.barThickness;return{min:o||li(t),pixels:r,start:n._startPixel,end:n._endPixel,stackCount:this._getStackCount(),scale:n,grouped:e.grouped,ratio:o?1:e.categoryPercentage*e.barPercentage}}_calculateBarValuePixels(e){let{_cachedMeta:{vScale:t,_stacked:n,index:r},options:{base:i,minBarLength:a}}=this,o=i||0,s=this.getParsed(e),c=s._custom,l=hi(c),u=s[t.axis],d=0,f=n?this.applyStack(t,s,n):u,p,m;f!==u&&(d=f-u,f=u),l&&(u=c.barStart,f=c.barEnd-c.barStart,u!==0&&He(u)!==He(c.barEnd)&&(d=0),d+=u);let h=!A(i)&&!l?i:d,g=t.getPixelForValue(h);if(p=this.chart.getDataVisibility(e)?t.getPixelForValue(d+f):g,m=p-g,Math.abs(m)<a){m=gi(m,t,o)*a,u===o&&(g-=m/2);let e=t.getPixelForDecimal(0),i=t.getPixelForDecimal(1);g=Math.max(Math.min(g,Math.max(e,i)),Math.min(e,i)),p=g+m,n&&!l&&(s._stacks[t.axis]._visualValues[r]=t.getValueForPixel(p)-t.getValueForPixel(g))}if(g===t.getPixelForValue(o)){let e=He(m)*t.getLineWidthForValue(o)/2;g+=e,m-=e}return{size:m,base:g,head:p,center:p+m/2}}_calculateBarIndexPixels(e,t){let n=t.scale,r=this.options,i=r.skipNull,a=P(r.maxBarThickness,1/0),o,s,c=this._getAxisCount();if(t.grouped){let n=i?this._getStackCount(e):t.stackCount,l=r.barThickness===`flex`?di(e,t,r,n*c):ui(e,t,r,n*c),u=this.chart.options.indexAxis===`x`?this.getDataset().xAxisID:this.getDataset().yAxisID,d=this._getAxis().indexOf(P(u,this.getFirstScaleIdForIndexAxis())),f=this._getStackIndex(this.index,this._cachedMeta.stack,i?e:void 0)+d;o=l.start+l.chunk*f+l.chunk/2,s=Math.min(a,l.chunk*l.ratio)}else o=n.getPixelForValue(this.getParsed(e)[n.axis],e),s=Math.min(a,t.min*t.ratio);return{base:o-s/2,head:o+s/2,center:o,size:s}}draw(){let e=this._cachedMeta,t=e.vScale,n=e.data,r=n.length,i=0;for(;i<r;++i)this.getParsed(i)[t.axis]!==null&&!n[i].hidden&&n[i].draw(this._ctx)}},wi=class extends si{static id=`bubble`;static defaults={datasetElementType:!1,dataElementType:`point`,animations:{numbers:{type:`number`,properties:[`x`,`y`,`borderWidth`,`radius`]}}};static overrides={scales:{x:{type:`linear`},y:{type:`linear`}}};initialize(){this.enableOptionSharing=!0,super.initialize()}parsePrimitiveData(e,t,n,r){let i=super.parsePrimitiveData(e,t,n,r);for(let e=0;e<i.length;e++)i[e]._custom=this.resolveDataElementOptions(e+n).radius;return i}parseArrayData(e,t,n,r){let i=super.parseArrayData(e,t,n,r);for(let e=0;e<i.length;e++){let r=t[n+e];i[e]._custom=P(r[2],this.resolveDataElementOptions(e+n).radius)}return i}parseObjectData(e,t,n,r){let i=super.parseObjectData(e,t,n,r);for(let e=0;e<i.length;e++){let r=t[n+e];i[e]._custom=P(r&&r.r&&+r.r,this.resolveDataElementOptions(e+n).radius)}return i}getMaxOverflow(){let e=this._cachedMeta.data,t=0;for(let n=e.length-1;n>=0;--n)t=Math.max(t,e[n].size(this.resolveDataElementOptions(n))/2);return t>0&&t}getLabelAndValue(e){let t=this._cachedMeta,n=this.chart.data.labels||[],{xScale:r,yScale:i}=t,a=this.getParsed(e),o=r.getLabelForValue(a.x),s=i.getLabelForValue(a.y),c=a._custom;return{label:n[e]||``,value:`(`+o+`, `+s+(c?`, `+c:``)+`)`}}update(e){let t=this._cachedMeta.data;this.updateElements(t,0,t.length,e)}updateElements(e,t,n,r){let i=r===`reset`,{iScale:a,vScale:o}=this._cachedMeta,{sharedOptions:s,includeOptions:c}=this._getSharedOptions(t,r),l=a.axis,u=o.axis;for(let d=t;d<t+n;d++){let t=e[d],n=!i&&this.getParsed(d),f={},p=f[l]=i?a.getPixelForDecimal(.5):a.getPixelForValue(n[l]),m=f[u]=i?o.getBasePixel():o.getPixelForValue(n[u]);f.skip=isNaN(p)||isNaN(m),c&&(f.options=s||this.resolveDataElementOptions(d,t.active?`active`:r),i&&(f.options.radius=0)),this.updateElement(t,d,f,r)}}resolveDataElementOptions(e,t){let n=this.getParsed(e),r=super.resolveDataElementOptions(e,t);r.$shared&&(r=Object.assign({},r,{$shared:!1}));let i=r.radius;return t!==`active`&&(r.radius=0),r.radius+=P(n&&n._custom,i),r}};function Ti(e,t,n){let r=1,i=1,a=0,o=0;if(t<R){let s=e,c=s+t,l=Math.cos(s),u=Math.sin(s),d=Math.cos(c),f=Math.sin(c),p=(e,t,r)=>rt(e,s,c,!0)?1:Math.max(t,t*n,r,r*n),m=(e,t,r)=>rt(e,s,c,!0)?-1:Math.min(t,t*n,r,r*n),h=p(0,l,d),g=p(z,u,f),_=m(L,l,d),v=m(L+z,u,f);r=(h-_)/2,i=(g-v)/2,a=-(h+_)/2,o=-(g+v)/2}return{ratioX:r,ratioY:i,offsetX:a,offsetY:o}}var Ei=class extends si{static id=`doughnut`;static defaults={datasetElementType:!1,dataElementType:`arc`,animation:{animateRotate:!0,animateScale:!1},animations:{numbers:{type:`number`,properties:[`circumference`,`endAngle`,`innerRadius`,`outerRadius`,`startAngle`,`x`,`y`,`offset`,`borderWidth`,`spacing`]}},cutout:`50%`,rotation:0,circumference:360,radius:`100%`,spacing:0,indexAxis:`r`};static descriptors={_scriptable:e=>e!==`spacing`,_indexable:e=>e!==`spacing`&&!e.startsWith(`borderDash`)&&!e.startsWith(`hoverBorderDash`)};static overrides={aspectRatio:1,plugins:{legend:{labels:{generateLabels(e){let t=e.data,{labels:{pointStyle:n,textAlign:r,color:i,useBorderRadius:a,borderRadius:o}}=e.legend.options;return t.labels.length&&t.datasets.length?t.labels.map((t,s)=>{let c=e.getDatasetMeta(0).controller.getStyle(s);return{text:t,fillStyle:c.backgroundColor,fontColor:i,hidden:!e.getDataVisibility(s),lineDash:c.borderDash,lineDashOffset:c.borderDashOffset,lineJoin:c.borderJoinStyle,lineWidth:c.borderWidth,strokeStyle:c.borderColor,textAlign:r,pointStyle:n,borderRadius:a&&(o||c.borderRadius),index:s}}):[]}},onClick(e,t,n){n.chart.toggleDataVisibility(t.index),n.chart.update()}}}};constructor(e,t){super(e,t),this.enableOptionSharing=!0,this.innerRadius=void 0,this.outerRadius=void 0,this.offsetX=void 0,this.offsetY=void 0}linkScales(){}parse(e,t){let n=this.getDataset().data,r=this._cachedMeta;if(this._parsing===!1)r._parsed=n;else{let i=e=>+n[e];if(M(n[e])){let{key:e=`value`}=this._parsing;i=t=>+Ae(n[t],e)}let a,o;for(a=e,o=e+t;a<o;++a)r._parsed[a]=i(a)}}_getRotation(){return Xe(this.options.rotation-90)}_getCircumference(){return Xe(this.options.circumference)}_getRotationExtents(){let e=R,t=-R;for(let n=0;n<this.chart.data.datasets.length;++n)if(this.chart.isDatasetVisible(n)&&this.chart.getDatasetMeta(n).type===this._type){let r=this.chart.getDatasetMeta(n).controller,i=r._getRotation(),a=r._getCircumference();e=Math.min(e,i),t=Math.max(t,i+a)}return{rotation:e,circumference:t-e}}update(e){let{chartArea:t}=this.chart,n=this._cachedMeta,r=n.data,i=this.getMaxBorderWidth()+this.getMaxOffset(r)+this.options.spacing,a=Math.max((Math.min(t.width,t.height)-i)/2,0),o=Math.min(ve(this.options.cutout,a),1),s=this._getRingWeight(this.index),{circumference:c,rotation:l}=this._getRotationExtents(),{ratioX:u,ratioY:d,offsetX:f,offsetY:p}=Ti(l,c,o),m=(t.width-i)/u,h=(t.height-i)/d,g=Math.max(Math.min(m,h)/2,0),_=ye(this.options.radius,g),v=(_-Math.max(_*o,0))/this._getVisibleDatasetWeightTotal();this.offsetX=f*_,this.offsetY=p*_,n.total=this.calculateTotal(),this.outerRadius=_-v*this._getRingWeightOffset(this.index),this.innerRadius=Math.max(this.outerRadius-v*s,0),this.updateElements(r,0,r.length,e)}_circumference(e,t){let n=this.options,r=this._cachedMeta,i=this._getCircumference();return t&&n.animation.animateRotate||!this.chart.getDataVisibility(e)||r._parsed[e]===null||r.data[e].hidden?0:this.calculateCircumference(r._parsed[e]*i/R)}updateElements(e,t,n,r){let i=r===`reset`,a=this.chart,o=a.chartArea,s=a.options.animation,c=(o.left+o.right)/2,l=(o.top+o.bottom)/2,u=i&&s.animateScale,d=u?0:this.innerRadius,f=u?0:this.outerRadius,{sharedOptions:p,includeOptions:m}=this._getSharedOptions(t,r),h=this._getRotation(),g=0;for(;g<t;++g)h+=this._circumference(g,i);for(g=t;g<t+n;++g){let t=this._circumference(g,i),n=e[g],a={x:c+this.offsetX,y:l+this.offsetY,startAngle:h,endAngle:h+t,circumference:t,outerRadius:f,innerRadius:d};m&&(a.options=p||this.resolveDataElementOptions(g,n.active?`active`:r)),h+=t,this.updateElement(n,g,a,r)}}calculateTotal(){let e=this._cachedMeta,t=e.data,n=0,r=0;for(;r<t.length;r++){let i=e._parsed[r];i!==null&&!isNaN(i)&&this.chart.getDataVisibility(r)&&!t[r].hidden&&(n+=Math.abs(i))}return n}calculateCircumference(e){let t=this._cachedMeta.total;return t>0&&!isNaN(e)?Math.abs(e)/t*R:0}getLabelAndValue(e){let t=this._cachedMeta,n=this.chart,r=n.data.labels||[],i=It(t._parsed[e],n.options.locale);return{label:r[e]||``,value:i}}getMaxBorderWidth(e){let t=0,n=this.chart,r,i,a,o,s;if(!e){for(r=0,i=n.data.datasets.length;r<i;++r)if(n.isDatasetVisible(r)){a=n.getDatasetMeta(r),e=a.data,o=a.controller;break}}if(!e)return 0;for(r=0,i=e.length;r<i;++r)s=o.resolveDataElementOptions(r),s.borderAlign!==`inner`&&(t=Math.max(t,s.borderWidth||0,s.hoverBorderWidth||0));return t}getMaxOffset(e){let t=0;for(let n=0,r=e.length;n<r;++n){let e=this.resolveDataElementOptions(n);t=Math.max(t,e.offset||0,e.hoverOffset||0)}return t}_getRingWeightOffset(e){let t=0;for(let n=0;n<e;++n)this.chart.isDatasetVisible(n)&&(t+=this._getRingWeight(n));return t}_getRingWeight(e){return Math.max(P(this.chart.data.datasets[e].weight,1),0)}_getVisibleDatasetWeightTotal(){return this._getRingWeightOffset(this.chart.data.datasets.length)||1}},Di=class extends si{static id=`line`;static defaults={datasetElementType:`line`,dataElementType:`point`,showLine:!0,spanGaps:!1};static overrides={scales:{_index_:{type:`category`},_value_:{type:`linear`}}};initialize(){this.enableOptionSharing=!0,this.supportsDecimation=!0,super.initialize()}update(e){let t=this._cachedMeta,{dataset:n,data:r=[],_dataset:i}=t,a=this.chart._animationsDisabled,{start:o,count:s}=xt(t,r,a);this._drawStart=o,this._drawCount=s,St(t)&&(o=0,s=r.length),n._chart=this.chart,n._datasetIndex=this.index,n._decimated=!!i._decimated,n.points=r;let c=this.resolveDatasetElementOptions(e);this.options.showLine||(c.borderWidth=0),c.segment=this.options.segment,this.updateElement(n,void 0,{animated:!a,options:c},e),this.updateElements(r,o,s,e)}updateElements(e,t,n,r){let i=r===`reset`,{iScale:a,vScale:o,_stacked:s,_dataset:c}=this._cachedMeta,{sharedOptions:l,includeOptions:u}=this._getSharedOptions(t,r),d=a.axis,f=o.axis,{spanGaps:p,segment:m}=this.options,h=qe(p)?p:1/0,g=this.chart._animationsDisabled||i||r===`none`,_=t+n,v=e.length,y=t>0&&this.getParsed(t-1);for(let n=0;n<v;++n){let p=e[n],v=g?p:{};if(n<t||n>=_){v.skip=!0;continue}let b=this.getParsed(n),x=A(b[f]),S=v[d]=a.getPixelForValue(b[d],n),C=v[f]=i||x?o.getBasePixel():o.getPixelForValue(s?this.applyStack(o,b,s):b[f],n);v.skip=isNaN(S)||isNaN(C)||x,v.stop=n>0&&Math.abs(b[d]-y[d])>h,m&&(v.parsed=b,v.raw=c.data[n]),u&&(v.options=l||this.resolveDataElementOptions(n,p.active?`active`:r)),g||this.updateElement(p,n,v,r),y=b}}getMaxOverflow(){let e=this._cachedMeta,t=e.dataset,n=t.options&&t.options.borderWidth||0,r=e.data||[];if(!r.length)return n;let i=r[0].size(this.resolveDataElementOptions(0)),a=r[r.length-1].size(this.resolveDataElementOptions(r.length-1));return Math.max(n,i,a)/2}draw(){let e=this._cachedMeta;e.dataset.updateControlPoints(this.chart.chartArea,e.iScale.axis),super.draw()}},Oi=class extends si{static id=`polarArea`;static defaults={dataElementType:`arc`,animation:{animateRotate:!0,animateScale:!0},animations:{numbers:{type:`number`,properties:[`x`,`y`,`startAngle`,`endAngle`,`innerRadius`,`outerRadius`]}},indexAxis:`r`,startAngle:0};static overrides={aspectRatio:1,plugins:{legend:{labels:{generateLabels(e){let t=e.data;if(t.labels.length&&t.datasets.length){let{labels:{pointStyle:n,color:r}}=e.legend.options;return t.labels.map((t,i)=>{let a=e.getDatasetMeta(0).controller.getStyle(i);return{text:t,fillStyle:a.backgroundColor,strokeStyle:a.borderColor,fontColor:r,lineWidth:a.borderWidth,pointStyle:n,hidden:!e.getDataVisibility(i),index:i}})}return[]}},onClick(e,t,n){n.chart.toggleDataVisibility(t.index),n.chart.update()}}},scales:{r:{type:`radialLinear`,angleLines:{display:!1},beginAtZero:!0,grid:{circular:!0},pointLabels:{display:!1},startAngle:0}}};constructor(e,t){super(e,t),this.innerRadius=void 0,this.outerRadius=void 0}getLabelAndValue(e){let t=this._cachedMeta,n=this.chart,r=n.data.labels||[],i=It(t._parsed[e].r,n.options.locale);return{label:r[e]||``,value:i}}parseObjectData(e,t,n,r){return zn.bind(this)(e,t,n,r)}update(e){let t=this._cachedMeta.data;this._updateRadius(),this.updateElements(t,0,t.length,e)}getMinMax(){let e=this._cachedMeta,t={min:1/0,max:-1/0};return e.data.forEach((e,n)=>{let r=this.getParsed(n).r;!isNaN(r)&&this.chart.getDataVisibility(n)&&(r<t.min&&(t.min=r),r>t.max&&(t.max=r))}),t}_updateRadius(){let e=this.chart,t=e.chartArea,n=e.options,r=Math.min(t.right-t.left,t.bottom-t.top),i=Math.max(r/2,0),a=(i-Math.max(n.cutoutPercentage?i/100*n.cutoutPercentage:1,0))/e.getVisibleDatasetCount();this.outerRadius=i-a*this.index,this.innerRadius=this.outerRadius-a}updateElements(e,t,n,r){let i=r===`reset`,a=this.chart,o=a.options.animation,s=this._cachedMeta.rScale,c=s.xCenter,l=s.yCenter,u=s.getIndexAngle(0)-.5*L,d=u,f,p=360/this.countVisibleElements();for(f=0;f<t;++f)d+=this._computeAngle(f,r,p);for(f=t;f<t+n;f++){let t=e[f],n=d,m=d+this._computeAngle(f,r,p),h=a.getDataVisibility(f)?s.getDistanceFromCenterForValue(this.getParsed(f).r):0;d=m,i&&(o.animateScale&&(h=0),o.animateRotate&&(n=m=u));let g={x:c,y:l,innerRadius:0,outerRadius:h,startAngle:n,endAngle:m,options:this.resolveDataElementOptions(f,t.active?`active`:r)};this.updateElement(t,f,g,r)}}countVisibleElements(){let e=this._cachedMeta,t=0;return e.data.forEach((e,n)=>{!isNaN(this.getParsed(n).r)&&this.chart.getDataVisibility(n)&&t++}),t}_computeAngle(e,t,n){return this.chart.getDataVisibility(e)?Xe(this.resolveDataElementOptions(e,t).angle||n):0}},ki=Object.freeze({__proto__:null,BarController:Ci,BubbleController:wi,DoughnutController:Ei,LineController:Di,PieController:class extends Ei{static id=`pie`;static defaults={cutout:0,rotation:0,circumference:360,radius:`100%`}},PolarAreaController:Oi,RadarController:class extends si{static id=`radar`;static defaults={datasetElementType:`line`,dataElementType:`point`,indexAxis:`r`,showLine:!0,elements:{line:{fill:`start`}}};static overrides={aspectRatio:1,scales:{r:{type:`radialLinear`}}};getLabelAndValue(e){let t=this._cachedMeta.vScale,n=this.getParsed(e);return{label:t.getLabels()[e],value:``+t.getLabelForValue(n[t.axis])}}parseObjectData(e,t,n,r){return zn.bind(this)(e,t,n,r)}update(e){let t=this._cachedMeta,n=t.dataset,r=t.data||[],i=t.iScale.getLabels();if(n.points=r,e!==`resize`){let t=this.resolveDatasetElementOptions(e);this.options.showLine||(t.borderWidth=0);let a={_loop:!0,_fullLoop:i.length===r.length,options:t};this.updateElement(n,void 0,a,e)}this.updateElements(r,0,r.length,e)}updateElements(e,t,n,r){let i=this._cachedMeta.rScale,a=r===`reset`;for(let o=t;o<t+n;o++){let t=e[o],n=this.resolveDataElementOptions(o,t.active?`active`:r),s=i.getPointPositionForValue(o,this.getParsed(o).r),c=a?i.xCenter:s.x,l=a?i.yCenter:s.y,u={x:c,y:l,angle:s.angle,skip:isNaN(c)||isNaN(l),options:n};this.updateElement(t,o,u,r)}}},ScatterController:class extends si{static id=`scatter`;static defaults={datasetElementType:!1,dataElementType:`point`,showLine:!1,fill:!1};static overrides={interaction:{mode:`point`},scales:{x:{type:`linear`},y:{type:`linear`}}};getLabelAndValue(e){let t=this._cachedMeta,n=this.chart.data.labels||[],{xScale:r,yScale:i}=t,a=this.getParsed(e),o=r.getLabelForValue(a.x),s=i.getLabelForValue(a.y);return{label:n[e]||``,value:`(`+o+`, `+s+`)`}}update(e){let t=this._cachedMeta,{data:n=[]}=t,r=this.chart._animationsDisabled,{start:i,count:a}=xt(t,n,r);if(this._drawStart=i,this._drawCount=a,St(t)&&(i=0,a=n.length),this.options.showLine){this.datasetElementType||this.addElements();let{dataset:i,_dataset:a}=t;i._chart=this.chart,i._datasetIndex=this.index,i._decimated=!!a._decimated,i.points=n;let o=this.resolveDatasetElementOptions(e);o.segment=this.options.segment,this.updateElement(i,void 0,{animated:!r,options:o},e)}else this.datasetElementType&&=(delete t.dataset,!1);this.updateElements(n,i,a,e)}addElements(){let{showLine:e}=this.options;!this.datasetElementType&&e&&(this.datasetElementType=this.chart.registry.getElement(`line`)),super.addElements()}updateElements(e,t,n,r){let i=r===`reset`,{iScale:a,vScale:o,_stacked:s,_dataset:c}=this._cachedMeta,l=this.resolveDataElementOptions(t,r),u=this.getSharedOptions(l),d=this.includeOptions(r,u),f=a.axis,p=o.axis,{spanGaps:m,segment:h}=this.options,g=qe(m)?m:1/0,_=this.chart._animationsDisabled||i||r===`none`,v=t>0&&this.getParsed(t-1);for(let l=t;l<t+n;++l){let t=e[l],n=this.getParsed(l),m=_?t:{},y=A(n[p]),b=m[f]=a.getPixelForValue(n[f],l),x=m[p]=i||y?o.getBasePixel():o.getPixelForValue(s?this.applyStack(o,n,s):n[p],l);m.skip=isNaN(b)||isNaN(x)||y,m.stop=l>0&&Math.abs(n[f]-v[f])>g,h&&(m.parsed=n,m.raw=c.data[l]),d&&(m.options=u||this.resolveDataElementOptions(l,t.active?`active`:r)),_||this.updateElement(t,l,m,r),v=n}this.updateSharedOptions(u,r,l)}getMaxOverflow(){let e=this._cachedMeta,t=e.data||[];if(!this.options.showLine){let e=0;for(let n=t.length-1;n>=0;--n)e=Math.max(e,t[n].size(this.resolveDataElementOptions(n))/2);return e>0&&e}let n=e.dataset,r=n.options&&n.options.borderWidth||0;if(!t.length)return r;let i=t[0].size(this.resolveDataElementOptions(0)),a=t[t.length-1].size(this.resolveDataElementOptions(t.length-1));return Math.max(r,i,a)/2}}});function Ai(){throw Error(`This method is not implemented: Check that a complete date adapter is provided.`)}var ji={_date:class e{static override(t){Object.assign(e.prototype,t)}options;constructor(e){this.options=e||{}}init(){}formats(){return Ai()}parse(){return Ai()}format(){return Ai()}add(){return Ai()}diff(){return Ai()}startOf(){return Ai()}endOf(){return Ai()}}};function Mi(e,t,n,r){let{controller:i,data:a,_sorted:o}=e,s=i._cachedMeta.iScale,c=e.dataset&&e.dataset.options?e.dataset.options.spanGaps:null;if(s&&t===s.axis&&t!==`r`&&o&&a.length){let o=s._reversePixels?lt:ct;if(!r){let r=o(a,t,n);if(c){let{vScale:t}=i._cachedMeta,{_parsed:n}=e,a=n.slice(0,r.lo+1).reverse().findIndex(e=>!A(e[t.axis]));r.lo-=Math.max(0,a);let o=n.slice(r.hi).findIndex(e=>!A(e[t.axis]));r.hi+=Math.max(0,o)}return r}if(i._sharedOptions){let e=a[0],r=typeof e.getRange==`function`&&e.getRange(t);if(r){let e=o(a,t,n-r),i=o(a,t,n+r);return{lo:e.lo,hi:i.hi}}}}return{lo:0,hi:a.length-1}}function Ni(e,t,n,r,i){let a=e.getSortedVisibleDatasetMetas(),o=n[t];for(let e=0,n=a.length;e<n;++e){let{index:n,data:s}=a[e],{lo:c,hi:l}=Mi(a[e],t,o,i);for(let e=c;e<=l;++e){let t=s[e];t.skip||r(t,n,e)}}}function Pi(e){let t=e.indexOf(`x`)!==-1,n=e.indexOf(`y`)!==-1;return function(e,r){let i=t?Math.abs(e.x-r.x):0,a=n?Math.abs(e.y-r.y):0;return Math.sqrt(i**2+a**2)}}function Fi(e,t,n,r,i){let a=[];return!i&&!e.isPointInArea(t)||Ni(e,n,t,function(n,o,s){(i||Qt(n,e.chartArea,0))&&n.inRange(t.x,t.y,r)&&a.push({element:n,datasetIndex:o,index:s})},!0),a}function Ii(e,t,n,r){let i=[];function a(e,n,a){let{startAngle:o,endAngle:s}=e.getProps([`startAngle`,`endAngle`],r),{angle:c}=$e(e,{x:t.x,y:t.y});rt(c,o,s)&&i.push({element:e,datasetIndex:n,index:a})}return Ni(e,n,t,a),i}function Li(e,t,n,r,i,a){let o=[],s=Pi(n),c=1/0;function l(n,l,u){let d=n.inRange(t.x,t.y,i);if(r&&!d)return;let f=n.getCenterPoint(i);if(!(a||e.isPointInArea(f))&&!d)return;let p=s(t,f);p<c?(o=[{element:n,datasetIndex:l,index:u}],c=p):p===c&&o.push({element:n,datasetIndex:l,index:u})}return Ni(e,n,t,l),o}function Ri(e,t,n,r,i,a){return!a&&!e.isPointInArea(t)?[]:n===`r`&&!r?Ii(e,t,n,i):Li(e,t,n,r,i,a)}function zi(e,t,n,r,i){let a=[],o=n===`x`?`inXRange`:`inYRange`,s=!1;return Ni(e,n,t,(e,r,c)=>{e[o]&&e[o](t[n],i)&&(a.push({element:e,datasetIndex:r,index:c}),s||=e.inRange(t.x,t.y,i))}),r&&!s?[]:a}var Bi={evaluateInteractionItems:Ni,modes:{index(e,t,n,r){let i=ar(t,e),a=n.axis||`x`,o=n.includeInvisible||!1,s=n.intersect?Fi(e,i,a,r,o):Ri(e,i,a,!1,r,o),c=[];return s.length?(e.getSortedVisibleDatasetMetas().forEach(e=>{let t=s[0].index,n=e.data[t];n&&!n.skip&&c.push({element:n,datasetIndex:e.index,index:t})}),c):[]},dataset(e,t,n,r){let i=ar(t,e),a=n.axis||`xy`,o=n.includeInvisible||!1,s=n.intersect?Fi(e,i,a,r,o):Ri(e,i,a,!1,r,o);if(s.length>0){let t=s[0].datasetIndex,n=e.getDatasetMeta(t).data;s=[];for(let e=0;e<n.length;++e)s.push({element:n[e],datasetIndex:t,index:e})}return s},point(e,t,n,r){return Fi(e,ar(t,e),n.axis||`xy`,r,n.includeInvisible||!1)},nearest(e,t,n,r){let i=ar(t,e),a=n.axis||`xy`,o=n.includeInvisible||!1;return Ri(e,i,a,n.intersect,r,o)},x(e,t,n,r){return zi(e,ar(t,e),`x`,n.intersect,r)},y(e,t,n,r){return zi(e,ar(t,e),`y`,n.intersect,r)}}},Vi=[`left`,`top`,`right`,`bottom`];function Hi(e,t){return e.filter(e=>e.pos===t)}function Ui(e,t){return e.filter(e=>Vi.indexOf(e.pos)===-1&&e.box.axis===t)}function Wi(e,t){return e.sort((e,n)=>{let r=t?n:e,i=t?e:n;return r.weight===i.weight?r.index-i.index:r.weight-i.weight})}function Gi(e){let t=[],n,r,i,a,o,s;for(n=0,r=(e||[]).length;n<r;++n)i=e[n],{position:a,options:{stack:o,stackWeight:s=1}}=i,t.push({index:n,box:i,pos:a,horizontal:i.isHorizontal(),weight:i.weight,stack:o&&a+o,stackWeight:s});return t}function Ki(e){let t={};for(let n of e){let{stack:e,pos:r,stackWeight:i}=n;if(!e||!Vi.includes(r))continue;let a=t[e]||(t[e]={count:0,placed:0,weight:0,size:0});a.count++,a.weight+=i}return t}function qi(e,t){let n=Ki(e),{vBoxMaxWidth:r,hBoxMaxHeight:i}=t,a,o,s;for(a=0,o=e.length;a<o;++a){s=e[a];let{fullSize:o}=s.box,c=n[s.stack],l=c&&s.stackWeight/c.weight;s.horizontal?(s.width=l?l*r:o&&t.availableWidth,s.height=i):(s.width=r,s.height=l?l*i:o&&t.availableHeight)}return n}function Ji(e){let t=Gi(e),n=Wi(t.filter(e=>e.box.fullSize),!0),r=Wi(Hi(t,`left`),!0),i=Wi(Hi(t,`right`)),a=Wi(Hi(t,`top`),!0),o=Wi(Hi(t,`bottom`)),s=Ui(t,`x`),c=Ui(t,`y`);return{fullSize:n,leftAndTop:r.concat(a),rightAndBottom:i.concat(c).concat(o).concat(s),chartArea:Hi(t,`chartArea`),vertical:r.concat(i).concat(c),horizontal:a.concat(o).concat(s)}}function Yi(e,t,n,r){return Math.max(e[n],t[n])+Math.max(e[r],t[r])}function Xi(e,t){e.top=Math.max(e.top,t.top),e.left=Math.max(e.left,t.left),e.bottom=Math.max(e.bottom,t.bottom),e.right=Math.max(e.right,t.right)}function Zi(e,t,n,r){let{pos:i,box:a}=n,o=e.maxPadding;if(!M(i)){n.size&&(e[i]-=n.size);let t=r[n.stack]||{size:0,count:1};t.size=Math.max(t.size,n.horizontal?a.height:a.width),n.size=t.size/t.count,e[i]+=n.size}a.getPadding&&Xi(o,a.getPadding());let s=Math.max(0,t.outerWidth-Yi(o,e,`left`,`right`)),c=Math.max(0,t.outerHeight-Yi(o,e,`top`,`bottom`)),l=s!==e.w,u=c!==e.h;return e.w=s,e.h=c,n.horizontal?{same:l,other:u}:{same:u,other:l}}function Qi(e){let t=e.maxPadding;function n(n){let r=Math.max(t[n]-e[n],0);return e[n]+=r,r}e.y+=n(`top`),e.x+=n(`left`),n(`right`),n(`bottom`)}function $i(e,t){let n=t.maxPadding;function r(e){let r={left:0,top:0,right:0,bottom:0};return e.forEach(e=>{r[e]=Math.max(t[e],n[e])}),r}return r(e?[`left`,`right`]:[`top`,`bottom`])}function ea(e,t,n,r){let i=[],a,o,s,c,l,u;for(a=0,o=e.length,l=0;a<o;++a){s=e[a],c=s.box,c.update(s.width||t.w,s.height||t.h,$i(s.horizontal,t));let{same:o,other:d}=Zi(t,n,s,r);l|=o&&i.length,u||=d,c.fullSize||i.push(s)}return l&&ea(i,t,n,r)||u}function ta(e,t,n,r,i){e.top=n,e.left=t,e.right=t+r,e.bottom=n+i,e.width=r,e.height=i}function na(e,t,n,r){let i=n.padding,{x:a,y:o}=t;for(let s of e){let e=s.box,c=r[s.stack]||{count:1,placed:0,weight:1},l=s.stackWeight/c.weight||1;if(s.horizontal){let r=t.w*l,a=c.size||e.height;Me(c.start)&&(o=c.start),e.fullSize?ta(e,i.left,o,n.outerWidth-i.right-i.left,a):ta(e,t.left+c.placed,o,r,a),c.start=o,c.placed+=r,o=e.bottom}else{let r=t.h*l,o=c.size||e.width;Me(c.start)&&(a=c.start),e.fullSize?ta(e,a,i.top,o,n.outerHeight-i.bottom-i.top):ta(e,a,t.top+c.placed,o,r),c.start=a,c.placed+=r,a=e.right}}t.x=a,t.y=o}var ra={addBox(e,t){e.boxes||=[],t.fullSize=t.fullSize||!1,t.position=t.position||`top`,t.weight=t.weight||0,t._layers=t._layers||function(){return[{z:0,draw(e){t.draw(e)}}]},e.boxes.push(t)},removeBox(e,t){let n=e.boxes?e.boxes.indexOf(t):-1;n!==-1&&e.boxes.splice(n,1)},configure(e,t,n){t.fullSize=n.fullSize,t.position=n.position,t.weight=n.weight},update(e,t,n,r){if(!e)return;let i=gn(e.options.layout.padding),a=Math.max(t-i.width,0),o=Math.max(n-i.height,0),s=Ji(e.boxes),c=s.vertical,l=s.horizontal;I(e.boxes,e=>{typeof e.beforeLayout==`function`&&e.beforeLayout()});let u=c.reduce((e,t)=>t.box.options&&t.box.options.display===!1?e:e+1,0)||1,d=Object.freeze({outerWidth:t,outerHeight:n,padding:i,availableWidth:a,availableHeight:o,vBoxMaxWidth:a/2/u,hBoxMaxHeight:o/2}),f=Object.assign({},i);Xi(f,gn(r));let p=Object.assign({maxPadding:f,w:a,h:o,x:i.left,y:i.top},i),m=qi(c.concat(l),d);ea(s.fullSize,p,d,m),ea(c,p,d,m),ea(l,p,d,m)&&ea(c,p,d,m),Qi(p),na(s.leftAndTop,p,d,m),p.x+=p.w,p.y+=p.h,na(s.rightAndBottom,p,d,m),e.chartArea={left:p.left,top:p.top,right:p.left+p.w,bottom:p.top+p.h,height:p.h,width:p.w},I(s.chartArea,t=>{let n=t.box;Object.assign(n,e.chartArea),n.update(p.w,p.h,{left:0,top:0,right:0,bottom:0})})}},ia=class{acquireContext(e,t){}releaseContext(e){return!1}addEventListener(e,t,n){}removeEventListener(e,t,n){}getDevicePixelRatio(){return 1}getMaximumSize(e,t,n,r){return t=Math.max(0,t||e.width),n||=e.height,{width:t,height:Math.max(0,r?Math.floor(t/r):n)}}isAttached(e){return!0}updateConfig(e){}},aa=class extends ia{acquireContext(e){return e&&e.getContext&&e.getContext(`2d`)||null}updateConfig(e){e.options.animation=!1}},oa=`$chartjs`,sa={touchstart:`mousedown`,touchmove:`mousemove`,touchend:`mouseup`,pointerenter:`mouseenter`,pointerdown:`mousedown`,pointermove:`mousemove`,pointerup:`mouseup`,pointerleave:`mouseout`,pointerout:`mouseout`},ca=e=>e===null||e===``;function la(e,t){let n=e.style,r=e.getAttribute(`height`),i=e.getAttribute(`width`);if(e[oa]={initial:{height:r,width:i,style:{display:n.display,height:n.height,width:n.width}}},n.display=n.display||`block`,n.boxSizing=n.boxSizing||`border-box`,ca(i)){let t=dr(e,`width`);t!==void 0&&(e.width=t)}if(ca(r)){if(e.style.height===``)e.height=e.width/(t||2);else{let t=dr(e,`height`);t!==void 0&&(e.height=t)}}return e}var ua=ur?{passive:!0}:!1;function da(e,t,n){e&&e.addEventListener(t,n,ua)}function fa(e,t,n){e&&e.canvas&&e.canvas.removeEventListener(t,n,ua)}function pa(e,t){let n=sa[e.type]||e.type,{x:r,y:i}=ar(e,t);return{type:n,chart:t,native:e,x:r===void 0?null:r,y:i===void 0?null:i}}function ma(e,t){for(let n of e)if(n===t||n.contains(t))return!0}function ha(e,t,n){let r=e.canvas,i=new MutationObserver(e=>{let t=!1;for(let n of e)t||=ma(n.addedNodes,r),t&&=!ma(n.removedNodes,r);t&&n()});return i.observe(document,{childList:!0,subtree:!0}),i}function ga(e,t,n){let r=e.canvas,i=new MutationObserver(e=>{let t=!1;for(let n of e)t||=ma(n.removedNodes,r),t&&=!ma(n.addedNodes,r);t&&n()});return i.observe(document,{childList:!0,subtree:!0}),i}var _a=new Map,va=0;function ya(){let e=window.devicePixelRatio;e!==va&&(va=e,_a.forEach((t,n)=>{n.currentDevicePixelRatio!==e&&t()}))}function ba(e,t){_a.size||window.addEventListener(`resize`,ya),_a.set(e,t)}function xa(e){_a.delete(e),_a.size||window.removeEventListener(`resize`,ya)}function Sa(e,t,n){let r=e.canvas,i=r&&Zn(r);if(!i)return;let a=gt((e,t)=>{let r=i.clientWidth;n(e,t),r<i.clientWidth&&n()},window),o=new ResizeObserver(e=>{let t=e[0],n=t.contentRect.width,r=t.contentRect.height;(n!==0||r!==0)&&a(n,r)});return o.observe(i),ba(e,a),o}function Ca(e,t,n){n&&n.disconnect(),t===`resize`&&xa(e)}function wa(e,t,n){let r=e.canvas,i=gt(t=>{e.ctx!==null&&n(pa(t,e))},e);return da(r,t,i),i}var Ta=class extends ia{acquireContext(e,t){let n=e&&e.getContext&&e.getContext(`2d`);return n&&n.canvas===e?(la(e,t),n):null}releaseContext(e){let t=e.canvas;if(!t[oa])return!1;let n=t[oa].initial;[`height`,`width`].forEach(e=>{let r=n[e];A(r)?t.removeAttribute(e):t.setAttribute(e,r)});let r=n.style||{};return Object.keys(r).forEach(e=>{t.style[e]=r[e]}),t.width=t.width,delete t[oa],!0}addEventListener(e,t,n){this.removeEventListener(e,t);let r=e.$proxies||={};r[t]=({attach:ha,detach:ga,resize:Sa}[t]||wa)(e,t,n)}removeEventListener(e,t){let n=e.$proxies||={},r=n[t];r&&(({attach:Ca,detach:Ca,resize:Ca}[t]||fa)(e,t,r),n[t]=void 0)}getDevicePixelRatio(){return window.devicePixelRatio}getMaximumSize(e,t,n,r){return cr(e,t,n,r)}isAttached(e){let t=e&&Zn(e);return!!(t&&t.isConnected)}};function Ea(e){return!Xn()||typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas?aa:Ta}var Da=class{static defaults={};static defaultRoutes=void 0;x;y;active=!1;options;$animations;tooltipPosition(e){let{x:t,y:n}=this.getProps([`x`,`y`],e);return{x:t,y:n}}hasValue(){return qe(this.x)&&qe(this.y)}getProps(e,t){let n=this.$animations;if(!t||!n)return this;let r={};return e.forEach(e=>{r[e]=n[e]&&n[e].active()?n[e]._to:this[e]}),r}};function Oa(e,t){let n=e.options.ticks,r=ka(e),i=Math.min(n.maxTicksLimit||r,r),a=n.major.enabled?ja(t):[],o=a.length,s=a[0],c=a[o-1],l=[];if(o>i)return Ma(t,l,a,o/i),l;let u=Aa(a,t,i);if(o>0){let e,n,r=o>1?Math.round((c-s)/(o-1)):null;for(Na(t,l,u,A(r)?0:s-r,s),e=0,n=o-1;e<n;e++)Na(t,l,u,a[e],a[e+1]);return Na(t,l,u,c,A(r)?t.length:c+r),l}return Na(t,l,u),l}function ka(e){let t=e.options.offset,n=e._tickSize(),r=e._length/n+ +!t,i=e._maxLength/n;return Math.floor(Math.min(r,i))}function Aa(e,t,n){let r=Pa(e),i=t.length/n;if(!r)return Math.max(i,1);let a=Ge(r);for(let e=0,t=a.length-1;e<t;e++){let t=a[e];if(t>i)return t}return Math.max(i,1)}function ja(e){let t=[],n,r;for(n=0,r=e.length;n<r;n++)e[n].major&&t.push(n);return t}function Ma(e,t,n,r){let i=0,a=n[0],o;for(r=Math.ceil(r),o=0;o<e.length;o++)o===a&&(t.push(e[o]),i++,a=n[i*r])}function Na(e,t,n,r,i){let a=P(r,0),o=Math.min(P(i,e.length),e.length),s=0,c,l,u;for(n=Math.ceil(n),i&&(c=i-r,n=c/Math.floor(c/n)),u=a;u<0;)s++,u=Math.round(a+s*n);for(l=Math.max(a,0);l<o;l++)l===u&&(t.push(e[l]),s++,u=Math.round(a+s*n))}function Pa(e){let t=e.length,n,r;if(t<2)return!1;for(r=e[0],n=1;n<t;++n)if(e[n]-e[n-1]!==r)return!1;return r}var Fa=e=>e===`left`?`right`:e===`right`?`left`:e,Ia=(e,t,n)=>t===`top`||t===`left`?e[t]+n:e[t]-n,La=(e,t)=>Math.min(t||e,e);function Ra(e,t){let n=[],r=e.length/t,i=e.length,a=0;for(;a<i;a+=r)n.push(e[Math.floor(a)]);return n}function za(e,t,n){let r=e.ticks.length,i=Math.min(t,r-1),a=e._startPixel,o=e._endPixel,s=1e-6,c=e.getPixelForTick(i),l;if(!(n&&(l=r===1?Math.max(c-a,o-c):t===0?(e.getPixelForTick(1)-c)/2:(c-e.getPixelForTick(i-1))/2,c+=i<t?l:-l,c<a-s||c>o+s)))return c}function Ba(e,t){I(e,e=>{let n=e.gc,r=n.length/2,i;if(r>t){for(i=0;i<r;++i)delete e.data[n[i]];n.splice(0,r)}})}function Va(e){return e.drawTicks?e.tickLength:0}function Ha(e,t){if(!e.display)return 0;let n=V(e.font,t),r=gn(e.padding);return(j(e.text)?e.text.length:1)*n.lineHeight+r.height}function Ua(e,t){return yn(e,{scale:t,type:`scale`})}function Wa(e,t,n){return yn(e,{tick:n,index:t,type:`tick`})}function Ga(e,t,n){let r=vt(e);return(n&&t!==`right`||!n&&t===`right`)&&(r=Fa(r)),r}function Ka(e,t,n,r){let{top:i,left:a,bottom:o,right:s,chart:c}=e,{chartArea:l,scales:u}=c,d=0,f,p,m,h=o-i,g=s-a;if(e.isHorizontal()){if(p=yt(r,a,s),M(n)){let e=Object.keys(n)[0],r=n[e];m=u[e].getPixelForValue(r)+h-t}else m=n===`center`?(l.bottom+l.top)/2+h-t:Ia(e,n,t);f=s-a}else{if(M(n)){let e=Object.keys(n)[0],r=n[e];p=u[e].getPixelForValue(r)-g+t}else p=n===`center`?(l.left+l.right)/2-g+t:Ia(e,n,t);m=yt(r,o,i),d=n===`left`?-z:z}return{titleX:p,titleY:m,maxWidth:f,rotation:d}}var qa=class e extends Da{constructor(e){super(),this.id=e.id,this.type=e.type,this.options=void 0,this.ctx=e.ctx,this.chart=e.chart,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this._margins={left:0,right:0,top:0,bottom:0},this.maxWidth=void 0,this.maxHeight=void 0,this.paddingTop=void 0,this.paddingBottom=void 0,this.paddingLeft=void 0,this.paddingRight=void 0,this.axis=void 0,this.labelRotation=void 0,this.min=void 0,this.max=void 0,this._range=void 0,this.ticks=[],this._gridLineItems=null,this._labelItems=null,this._labelSizes=null,this._length=0,this._maxLength=0,this._longestTextCache={},this._startPixel=void 0,this._endPixel=void 0,this._reversePixels=!1,this._userMax=void 0,this._userMin=void 0,this._suggestedMax=void 0,this._suggestedMin=void 0,this._ticksLength=0,this._borderValue=0,this._cache={},this._dataLimitsCached=!1,this.$context=void 0}init(e){this.options=e.setContext(this.getContext()),this.axis=e.axis,this._userMin=this.parse(e.min),this._userMax=this.parse(e.max),this._suggestedMin=this.parse(e.suggestedMin),this._suggestedMax=this.parse(e.suggestedMax)}parse(e,t){return e}getUserBounds(){let{_userMin:e,_userMax:t,_suggestedMin:n,_suggestedMax:r}=this;return e=_e(e,1/0),t=_e(t,-1/0),n=_e(n,1/0),r=_e(r,-1/0),{min:_e(e,n),max:_e(t,r),minDefined:N(e),maxDefined:N(t)}}getMinMax(e){let{min:t,max:n,minDefined:r,maxDefined:i}=this.getUserBounds(),a;if(r&&i)return{min:t,max:n};let o=this.getMatchingVisibleMetas();for(let s=0,c=o.length;s<c;++s)a=o[s].controller.getMinMax(this,e),r||(t=Math.min(t,a.min)),i||(n=Math.max(n,a.max));return t=i&&t>n?n:t,n=r&&t>n?t:n,{min:_e(t,_e(n,t)),max:_e(n,_e(t,n))}}getPadding(){return{left:this.paddingLeft||0,top:this.paddingTop||0,right:this.paddingRight||0,bottom:this.paddingBottom||0}}getTicks(){return this.ticks}getLabels(){let e=this.chart.data;return this.options.labels||(this.isHorizontal()?e.xLabels:e.yLabels)||e.labels||[]}getLabelItems(e=this.chart.chartArea){return this._labelItems||=this._computeLabelItems(e)}beforeLayout(){this._cache={},this._dataLimitsCached=!1}beforeUpdate(){F(this.options.beforeUpdate,[this])}update(e,t,n){let{beginAtZero:r,grace:i,ticks:a}=this.options,o=a.sampleSize;this.beforeUpdate(),this.maxWidth=e,this.maxHeight=t,this._margins=n=Object.assign({left:0,right:0,top:0,bottom:0},n),this.ticks=null,this._labelSizes=null,this._gridLineItems=null,this._labelItems=null,this.beforeSetDimensions(),this.setDimensions(),this.afterSetDimensions(),this._maxLength=this.isHorizontal()?this.width+n.left+n.right:this.height+n.top+n.bottom,this._dataLimitsCached||=(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=vn(this,i,r),!0),this.beforeBuildTicks(),this.ticks=this.buildTicks()||[],this.afterBuildTicks();let s=o<this.ticks.length;this._convertTicksToLabels(s?Ra(this.ticks,o):this.ticks),this.configure(),this.beforeCalculateLabelRotation(),this.calculateLabelRotation(),this.afterCalculateLabelRotation(),a.display&&(a.autoSkip||a.source===`auto`)&&(this.ticks=Oa(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),s&&this._convertTicksToLabels(this.ticks),this.beforeFit(),this.fit(),this.afterFit(),this.afterUpdate()}configure(){let e=this.options.reverse,t,n;this.isHorizontal()?(t=this.left,n=this.right):(t=this.top,n=this.bottom,e=!e),this._startPixel=t,this._endPixel=n,this._reversePixels=e,this._length=n-t,this._alignToPixels=this.options.alignToPixels}afterUpdate(){F(this.options.afterUpdate,[this])}beforeSetDimensions(){F(this.options.beforeSetDimensions,[this])}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),this.paddingLeft=0,this.paddingTop=0,this.paddingRight=0,this.paddingBottom=0}afterSetDimensions(){F(this.options.afterSetDimensions,[this])}_callHooks(e){this.chart.notifyPlugins(e,this.getContext()),F(this.options[e],[this])}beforeDataLimits(){this._callHooks(`beforeDataLimits`)}determineDataLimits(){}afterDataLimits(){this._callHooks(`afterDataLimits`)}beforeBuildTicks(){this._callHooks(`beforeBuildTicks`)}buildTicks(){return[]}afterBuildTicks(){this._callHooks(`afterBuildTicks`)}beforeTickToLabelConversion(){F(this.options.beforeTickToLabelConversion,[this])}generateTickLabels(e){let t=this.options.ticks,n,r,i;for(n=0,r=e.length;n<r;n++)i=e[n],i.label=F(t.callback,[i.value,n,e],this)}afterTickToLabelConversion(){F(this.options.afterTickToLabelConversion,[this])}beforeCalculateLabelRotation(){F(this.options.beforeCalculateLabelRotation,[this])}calculateLabelRotation(){let e=this.options,t=e.ticks,n=La(this.ticks.length,e.ticks.maxTicksLimit),r=t.minRotation||0,i=t.maxRotation,a=r,o,s,c;if(!this._isVisible()||!t.display||r>=i||n<=1||!this.isHorizontal()){this.labelRotation=r;return}let l=this._getLabelSizes(),u=l.widest.width,d=l.highest.height,f=it(this.chart.width-u,0,this.maxWidth);o=e.offset?this.maxWidth/n:f/(n-1),u+6>o&&(o=f/(n-(e.offset?.5:1)),s=this.maxHeight-Va(e.grid)-t.padding-Ha(e.title,this.chart.options.font),c=Math.sqrt(u*u+d*d),a=Ze(Math.min(Math.asin(it((l.highest.height+6)/o,-1,1)),Math.asin(it(s/c,-1,1))-Math.asin(it(d/c,-1,1)))),a=Math.max(r,Math.min(i,a))),this.labelRotation=a}afterCalculateLabelRotation(){F(this.options.afterCalculateLabelRotation,[this])}afterAutoSkip(){}beforeFit(){F(this.options.beforeFit,[this])}fit(){let e={width:0,height:0},{chart:t,options:{ticks:n,title:r,grid:i}}=this,a=this._isVisible(),o=this.isHorizontal();if(a){let a=Ha(r,t.options.font);if(o?(e.width=this.maxWidth,e.height=Va(i)+a):(e.height=this.maxHeight,e.width=Va(i)+a),n.display&&this.ticks.length){let{first:t,last:r,widest:i,highest:a}=this._getLabelSizes(),s=n.padding*2,c=Xe(this.labelRotation),l=Math.cos(c),u=Math.sin(c);if(o){let t=n.mirror?0:u*i.width+l*a.height;e.height=Math.min(this.maxHeight,e.height+t+s)}else{let t=n.mirror?0:l*i.width+u*a.height;e.width=Math.min(this.maxWidth,e.width+t+s)}this._calculatePadding(t,r,u,l)}}this._handleMargins(),o?(this.width=this._length=t.width-this._margins.left-this._margins.right,this.height=e.height):(this.width=e.width,this.height=this._length=t.height-this._margins.top-this._margins.bottom)}_calculatePadding(e,t,n,r){let{ticks:{align:i,padding:a},position:o}=this.options,s=this.labelRotation!==0,c=o!==`top`&&this.axis===`x`;if(this.isHorizontal()){let o=this.getPixelForTick(0)-this.left,l=this.right-this.getPixelForTick(this.ticks.length-1),u=0,d=0;s?c?(u=r*e.width,d=n*t.height):(u=n*e.height,d=r*t.width):i===`start`?d=t.width:i===`end`?u=e.width:i!==`inner`&&(u=e.width/2,d=t.width/2),this.paddingLeft=Math.max((u-o+a)*this.width/(this.width-o),0),this.paddingRight=Math.max((d-l+a)*this.width/(this.width-l),0)}else{let n=t.height/2,r=e.height/2;i===`start`?(n=0,r=e.height):i===`end`&&(n=t.height,r=0),this.paddingTop=n+a,this.paddingBottom=r+a}}_handleMargins(){this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))}afterFit(){F(this.options.afterFit,[this])}isHorizontal(){let{axis:e,position:t}=this.options;return t===`top`||t===`bottom`||e===`x`}isFullSize(){return this.options.fullSize}_convertTicksToLabels(e){this.beforeTickToLabelConversion(),this.generateTickLabels(e);let t,n;for(t=0,n=e.length;t<n;t++)A(e[t].label)&&(e.splice(t,1),n--,t--);this.afterTickToLabelConversion()}_getLabelSizes(){let e=this._labelSizes;if(!e){let t=this.options.ticks.sampleSize,n=this.ticks;t<n.length&&(n=Ra(n,t)),this._labelSizes=e=this._computeLabelSizes(n,n.length,this.options.ticks.maxTicksLimit)}return e}_computeLabelSizes(e,t,n){let{ctx:r,_longestTextCache:i}=this,a=[],o=[],s=Math.floor(t/La(t,n)),c=0,l=0,u,d,f,p,m,h,g,_,v,y,b;for(u=0;u<t;u+=s){if(p=e[u].label,m=this._resolveTickFontOptions(u),r.font=h=m.string,g=i[h]=i[h]||{data:{},gc:[]},_=m.lineHeight,v=y=0,!A(p)&&!j(p))v=Kt(r,g.data,g.gc,v,p),y=_;else if(j(p))for(d=0,f=p.length;d<f;++d)b=p[d],!A(b)&&!j(b)&&(v=Kt(r,g.data,g.gc,v,b),y+=_);a.push(v),o.push(y),c=Math.max(v,c),l=Math.max(y,l)}Ba(i,t);let x=a.indexOf(c),S=o.indexOf(l),C=e=>({width:a[e]||0,height:o[e]||0});return{first:C(0),last:C(t-1),widest:C(x),highest:C(S),widths:a,heights:o}}getLabelForValue(e){return e}getPixelForValue(e,t){return NaN}getValueForPixel(e){}getPixelForTick(e){let t=this.ticks;return e<0||e>t.length-1?null:this.getPixelForValue(t[e].value)}getPixelForDecimal(e){this._reversePixels&&(e=1-e);let t=this._startPixel+e*this._length;return at(this._alignToPixels?Jt(this.chart,t,0):t)}getDecimalForPixel(e){let t=(e-this._startPixel)/this._length;return this._reversePixels?1-t:t}getBasePixel(){return this.getPixelForValue(this.getBaseValue())}getBaseValue(){let{min:e,max:t}=this;return e<0&&t<0?t:e>0&&t>0?e:0}getContext(e){let t=this.ticks||[];if(e>=0&&e<t.length){let n=t[e];return n.$context||=Wa(this.getContext(),e,n)}return this.$context||=Ua(this.chart.getContext(),this)}_tickSize(){let e=this.options.ticks,t=Xe(this.labelRotation),n=Math.abs(Math.cos(t)),r=Math.abs(Math.sin(t)),i=this._getLabelSizes(),a=e.autoSkipPadding||0,o=i?i.widest.width+a:0,s=i?i.highest.height+a:0;return this.isHorizontal()?s*n>o*r?o/n:s/r:s*r<o*n?s/n:o/r}_isVisible(){let e=this.options.display;return e===`auto`?this.getMatchingVisibleMetas().length>0:!!e}_computeGridLineItems(e){let t=this.axis,n=this.chart,r=this.options,{grid:i,position:a,border:o}=r,s=i.offset,c=this.isHorizontal(),l=this.ticks.length+ +!!s,u=Va(i),d=[],f=o.setContext(this.getContext()),p=f.display?f.width:0,m=p/2,h=function(e){return Jt(n,e,p)},g,_,v,y,b,x,S,C,w,T,E,D;if(a===`top`)g=h(this.bottom),x=this.bottom-u,C=g-m,T=h(e.top)+m,D=e.bottom;else if(a===`bottom`)g=h(this.top),T=e.top,D=h(e.bottom)-m,x=g+m,C=this.top+u;else if(a===`left`)g=h(this.right),b=this.right-u,S=g-m,w=h(e.left)+m,E=e.right;else if(a===`right`)g=h(this.left),w=e.left,E=h(e.right)-m,b=g+m,S=this.left+u;else if(t===`x`){if(a===`center`)g=h((e.top+e.bottom)/2+.5);else if(M(a)){let e=Object.keys(a)[0],t=a[e];g=h(this.chart.scales[e].getPixelForValue(t))}T=e.top,D=e.bottom,x=g+m,C=x+u}else if(t===`y`){if(a===`center`)g=h((e.left+e.right)/2);else if(M(a)){let e=Object.keys(a)[0],t=a[e];g=h(this.chart.scales[e].getPixelForValue(t))}b=g-m,S=b-u,w=e.left,E=e.right}let O=P(r.ticks.maxTicksLimit,l),k=Math.max(1,Math.ceil(l/O));for(_=0;_<l;_+=k){let e=this.getContext(_),t=i.setContext(e),r=o.setContext(e),a=t.lineWidth,l=t.color,u=r.dash||[],f=r.dashOffset,p=t.tickWidth,m=t.tickColor,h=t.tickBorderDash||[],g=t.tickBorderDashOffset;v=za(this,_,s),v!==void 0&&(y=Jt(n,v,a),c?b=S=w=E=y:x=C=T=D=y,d.push({tx1:b,ty1:x,tx2:S,ty2:C,x1:w,y1:T,x2:E,y2:D,width:a,color:l,borderDash:u,borderDashOffset:f,tickWidth:p,tickColor:m,tickBorderDash:h,tickBorderDashOffset:g}))}return this._ticksLength=l,this._borderValue=g,d}_computeLabelItems(e){let t=this.axis,n=this.options,{position:r,ticks:i}=n,a=this.isHorizontal(),o=this.ticks,{align:s,crossAlign:c,padding:l,mirror:u}=i,d=Va(n.grid),f=d+l,p=u?-l:f,m=-Xe(this.labelRotation),h=[],g,_,v,y,b,x,S,C,w,T,E,D,O=`middle`;if(r===`top`)x=this.bottom-p,S=this._getXAxisLabelAlignment();else if(r===`bottom`)x=this.top+p,S=this._getXAxisLabelAlignment();else if(r===`left`){let e=this._getYAxisLabelAlignment(d);S=e.textAlign,b=e.x}else if(r===`right`){let e=this._getYAxisLabelAlignment(d);S=e.textAlign,b=e.x}else if(t===`x`){if(r===`center`)x=(e.top+e.bottom)/2+f;else if(M(r)){let e=Object.keys(r)[0],t=r[e];x=this.chart.scales[e].getPixelForValue(t)+f}S=this._getXAxisLabelAlignment()}else if(t===`y`){if(r===`center`)b=(e.left+e.right)/2-f;else if(M(r)){let e=Object.keys(r)[0],t=r[e];b=this.chart.scales[e].getPixelForValue(t)}S=this._getYAxisLabelAlignment(d).textAlign}t===`y`&&(s===`start`?O=`top`:s===`end`&&(O=`bottom`));let k=this._getLabelSizes();for(g=0,_=o.length;g<_;++g){v=o[g],y=v.label;let e=i.setContext(this.getContext(g));C=this.getPixelForTick(g)+i.labelOffset,w=this._resolveTickFontOptions(g),T=w.lineHeight,E=j(y)?y.length:1;let t=E/2,n=e.color,s=e.textStrokeColor,l=e.textStrokeWidth,d=S;a?(b=C,S===`inner`&&(d=g===_-1?this.options.reverse?`left`:`right`:g===0?this.options.reverse?`right`:`left`:`center`),D=r===`top`?c===`near`||m!==0?-E*T+T/2:c===`center`?-k.highest.height/2-t*T+T:-k.highest.height+T/2:c===`near`||m!==0?T/2:c===`center`?k.highest.height/2-t*T:k.highest.height-E*T,u&&(D*=-1),m!==0&&!e.showLabelBackdrop&&(b+=T/2*Math.sin(m))):(x=C,D=(1-E)*T/2);let f;if(e.showLabelBackdrop){let t=gn(e.backdropPadding),n=k.heights[g],r=k.widths[g],i=D-t.top,a=0-t.left;switch(O){case`middle`:i-=n/2;break;case`bottom`:i-=n}switch(S){case`center`:a-=r/2;break;case`right`:a-=r;break;case`inner`:g===_-1?a-=r:g>0&&(a-=r/2)}f={left:a,top:i,width:r+t.width,height:n+t.height,color:e.backdropColor}}h.push({label:y,font:w,textOffset:D,options:{rotation:m,color:n,strokeColor:s,strokeWidth:l,textAlign:d,textBaseline:O,translation:[b,x],backdrop:f}})}return h}_getXAxisLabelAlignment(){let{position:e,ticks:t}=this.options;if(-Xe(this.labelRotation))return e===`top`?`left`:`right`;let n=`center`;return t.align===`start`?n=`left`:t.align===`end`?n=`right`:t.align===`inner`&&(n=`inner`),n}_getYAxisLabelAlignment(e){let{position:t,ticks:{crossAlign:n,mirror:r,padding:i}}=this.options,a=this._getLabelSizes(),o=e+i,s=a.widest.width,c,l;return t===`left`?r?(l=this.right+i,n===`near`?c=`left`:n===`center`?(c=`center`,l+=s/2):(c=`right`,l+=s)):(l=this.right-o,n===`near`?c=`right`:n===`center`?(c=`center`,l-=s/2):(c=`left`,l=this.left)):t===`right`?r?(l=this.left+i,n===`near`?c=`right`:n===`center`?(c=`center`,l-=s/2):(c=`left`,l-=s)):(l=this.left+o,n===`near`?c=`left`:n===`center`?(c=`center`,l+=s/2):(c=`right`,l=this.right)):c=`right`,{textAlign:c,x:l}}_computeLabelArea(){if(this.options.ticks.mirror)return;let e=this.chart,t=this.options.position;if(t===`left`||t===`right`)return{top:0,left:this.left,bottom:e.height,right:this.right};if(t===`top`||t===`bottom`)return{top:this.top,left:0,bottom:this.bottom,right:e.width}}drawBackground(){let{ctx:e,options:{backgroundColor:t},left:n,top:r,width:i,height:a}=this;t&&(e.save(),e.fillStyle=t,e.fillRect(n,r,i,a),e.restore())}getLineWidthForValue(e){let t=this.options.grid;if(!this._isVisible()||!t.display)return 0;let n=this.ticks.findIndex(t=>t.value===e);return n>=0?t.setContext(this.getContext(n)).lineWidth:0}drawGrid(e){let t=this.options.grid,n=this.ctx,r=this._gridLineItems||=this._computeGridLineItems(e),i,a,o=(e,t,r)=>{r.width&&r.color&&(n.save(),n.lineWidth=r.width,n.strokeStyle=r.color,n.setLineDash(r.borderDash||[]),n.lineDashOffset=r.borderDashOffset,n.beginPath(),n.moveTo(e.x,e.y),n.lineTo(t.x,t.y),n.stroke(),n.restore())};if(t.display)for(i=0,a=r.length;i<a;++i){let e=r[i];t.drawOnChartArea&&o({x:e.x1,y:e.y1},{x:e.x2,y:e.y2},e),t.drawTicks&&o({x:e.tx1,y:e.ty1},{x:e.tx2,y:e.ty2},{color:e.tickColor,width:e.tickWidth,borderDash:e.tickBorderDash,borderDashOffset:e.tickBorderDashOffset})}}drawBorder(){let{chart:e,ctx:t,options:{border:n,grid:r}}=this,i=n.setContext(this.getContext()),a=n.display?i.width:0;if(!a)return;let o=r.setContext(this.getContext(0)).lineWidth,s=this._borderValue,c,l,u,d;this.isHorizontal()?(c=Jt(e,this.left,a)-a/2,l=Jt(e,this.right,o)+o/2,u=d=s):(u=Jt(e,this.top,a)-a/2,d=Jt(e,this.bottom,o)+o/2,c=l=s),t.save(),t.lineWidth=i.width,t.strokeStyle=i.color,t.beginPath(),t.moveTo(c,u),t.lineTo(l,d),t.stroke(),t.restore()}drawLabels(e){if(!this.options.ticks.display)return;let t=this.ctx,n=this._computeLabelArea();n&&$t(t,n);let r=this.getLabelItems(e);for(let e of r){let n=e.options,r=e.font,i=e.label,a=e.textOffset;sn(t,i,0,a,r,n)}n&&en(t)}drawTitle(){let{ctx:e,options:{position:t,title:n,reverse:r}}=this;if(!n.display)return;let i=V(n.font),a=gn(n.padding),o=n.align,s=i.lineHeight/2;t===`bottom`||t===`center`||M(t)?(s+=a.bottom,j(n.text)&&(s+=i.lineHeight*(n.text.length-1))):s+=a.top;let{titleX:c,titleY:l,maxWidth:u,rotation:d}=Ka(this,s,t,o);sn(e,n.text,0,0,i,{color:n.color,maxWidth:u,rotation:d,textAlign:Ga(o,t,r),textBaseline:`middle`,translation:[c,l]})}draw(e){this._isVisible()&&(this.drawBackground(),this.drawGrid(e),this.drawBorder(),this.drawTitle(),this.drawLabels(e))}_layers(){let t=this.options,n=t.ticks&&t.ticks.z||0,r=P(t.grid&&t.grid.z,-1),i=P(t.border&&t.border.z,0);return!this._isVisible()||this.draw!==e.prototype.draw?[{z:n,draw:e=>{this.draw(e)}}]:[{z:r,draw:e=>{this.drawBackground(),this.drawGrid(e),this.drawTitle()}},{z:i,draw:()=>{this.drawBorder()}},{z:n,draw:e=>{this.drawLabels(e)}}]}getMatchingVisibleMetas(e){let t=this.chart.getSortedVisibleDatasetMetas(),n=this.axis+`AxisID`,r=[],i,a;for(i=0,a=t.length;i<a;++i){let a=t[i];a[n]===this.id&&(!e||a.type===e)&&r.push(a)}return r}_resolveTickFontOptions(e){return V(this.options.ticks.setContext(this.getContext(e)).font)}_maxDigits(){let e=this._resolveTickFontOptions(0).lineHeight;return(this.isHorizontal()?this.width:this.height)/e}},Ja=class{constructor(e,t,n){this.type=e,this.scope=t,this.override=n,this.items=Object.create(null)}isForType(e){return Object.prototype.isPrototypeOf.call(this.type.prototype,e.prototype)}register(e){let t=Object.getPrototypeOf(e),n;Za(t)&&(n=this.register(t));let r=this.items,i=e.id,a=this.scope+`.`+i;if(!i)throw Error(`class does not have id: `+e);return i in r?a:(r[i]=e,Ya(e,a,n),this.override&&B.override(e.id,e.overrides),a)}get(e){return this.items[e]}unregister(e){let t=this.items,n=e.id,r=this.scope;n in t&&delete t[n],r&&n in B[r]&&(delete B[r][n],this.override&&delete Vt[n])}};function Ya(e,t,n){let r=we(Object.create(null),[n?B.get(n):{},B.get(t),e.defaults]);B.set(t,r),e.defaultRoutes&&Xa(t,e.defaultRoutes),e.descriptors&&B.describe(t,e.descriptors)}function Xa(e,t){Object.keys(t).forEach(n=>{let r=n.split(`.`),i=r.pop(),a=[e].concat(r).join(`.`),o=t[n].split(`.`),s=o.pop(),c=o.join(`.`);B.route(a,i,c,s)})}function Za(e){return`id`in e&&`defaults`in e}var Qa=new class{constructor(){this.controllers=new Ja(si,`datasets`,!0),this.elements=new Ja(Da,`elements`),this.plugins=new Ja(Object,`plugins`),this.scales=new Ja(qa,`scales`),this._typedRegistries=[this.controllers,this.scales,this.elements]}add(...e){this._each(`register`,e)}remove(...e){this._each(`unregister`,e)}addControllers(...e){this._each(`register`,e,this.controllers)}addElements(...e){this._each(`register`,e,this.elements)}addPlugins(...e){this._each(`register`,e,this.plugins)}addScales(...e){this._each(`register`,e,this.scales)}getController(e){return this._get(e,this.controllers,`controller`)}getElement(e){return this._get(e,this.elements,`element`)}getPlugin(e){return this._get(e,this.plugins,`plugin`)}getScale(e){return this._get(e,this.scales,`scale`)}removeControllers(...e){this._each(`unregister`,e,this.controllers)}removeElements(...e){this._each(`unregister`,e,this.elements)}removePlugins(...e){this._each(`unregister`,e,this.plugins)}removeScales(...e){this._each(`unregister`,e,this.scales)}_each(e,t,n){[...t].forEach(t=>{let r=n||this._getRegistryForType(t);n||r.isForType(t)||r===this.plugins&&t.id?this._exec(e,r,t):I(t,t=>{let r=n||this._getRegistryForType(t);this._exec(e,r,t)})})}_exec(e,t,n){let r=je(e);F(n[`before`+r],[],n),t[e](n),F(n[`after`+r],[],n)}_getRegistryForType(e){for(let t=0;t<this._typedRegistries.length;t++){let n=this._typedRegistries[t];if(n.isForType(e))return n}return this.plugins}_get(e,t,n){let r=t.get(e);if(r===void 0)throw Error(`"`+e+`" is not a registered `+n+`.`);return r}},$a=class{constructor(){this._init=void 0}notify(e,t,n,r){if(t===`beforeInit`&&(this._init=this._createDescriptors(e,!0),this._notify(this._init,e,`install`)),this._init===void 0)return;let i=r?this._descriptors(e).filter(r):this._descriptors(e),a=this._notify(i,e,t,n);return t===`afterDestroy`&&(this._notify(i,e,`stop`),this._notify(this._init,e,`uninstall`),this._init=void 0),a}_notify(e,t,n,r){r||={};for(let i of e){let e=i.plugin,a=e[n];if(F(a,[t,r,i.options],e)===!1&&r.cancelable)return!1}return!0}invalidate(){A(this._cache)||(this._oldCache=this._cache,this._cache=void 0)}_descriptors(e){if(this._cache)return this._cache;let t=this._cache=this._createDescriptors(e);return this._notifyStateChanges(e),t}_createDescriptors(e,t){let n=e&&e.config,r=P(n.options&&n.options.plugins,{}),i=eo(n);return r===!1&&!t?[]:no(e,i,r,t)}_notifyStateChanges(e){let t=this._oldCache||[],n=this._cache,r=(e,t)=>e.filter(e=>!t.some(t=>e.plugin.id===t.plugin.id));this._notify(r(t,n),e,`stop`),this._notify(r(n,t),e,`start`)}};function eo(e){let t={},n=[],r=Object.keys(Qa.plugins.items);for(let e=0;e<r.length;e++)n.push(Qa.getPlugin(r[e]));let i=e.plugins||[];for(let e=0;e<i.length;e++){let r=i[e];n.indexOf(r)===-1&&(n.push(r),t[r.id]=!0)}return{plugins:n,localIds:t}}function to(e,t){return!t&&e===!1?null:e===!0?{}:e}function no(e,{plugins:t,localIds:n},r,i){let a=[],o=e.getContext();for(let s of t){let t=s.id,c=to(r[t],i);c!==null&&a.push({plugin:s,options:ro(e.config,{plugin:s,local:n[t]},c,o)})}return a}function ro(e,{plugin:t,local:n},r,i){let a=e.pluginScopeKeys(t),o=e.getOptionScopes(r,a);return n&&t.defaults&&o.push(t.defaults),e.createResolver(o,i,[``],{scriptable:!1,indexable:!1,allKeys:!0})}function io(e,t){let n=B.datasets[e]||{};return((t.datasets||{})[e]||{}).indexAxis||t.indexAxis||n.indexAxis||`x`}function ao(e,t){let n=e;return e===`_index_`?n=t:e===`_value_`&&(n=t===`x`?`y`:`x`),n}function oo(e,t){return e===t?`_index_`:`_value_`}function so(e){if(e===`x`||e===`y`||e===`r`)return e}function co(e){if(e===`top`||e===`bottom`)return`x`;if(e===`left`||e===`right`)return`y`}function lo(e,...t){if(so(e))return e;for(let n of t){let t=n.axis||co(n.position)||e.length>1&&so(e[0].toLowerCase());if(t)return t}throw Error(`Cannot determine type of '${e}' axis. Please provide 'axis' or 'position' option.`)}function uo(e,t,n){if(n[t+`AxisID`]===e)return{axis:t}}function fo(e,t){if(t.data&&t.data.datasets){let n=t.data.datasets.filter(t=>t.xAxisID===e||t.yAxisID===e);if(n.length)return uo(e,`x`,n[0])||uo(e,`y`,n[0])}return{}}function po(e,t){let n=Vt[e.type]||{scales:{}},r=t.scales||{},i=io(e.type,t),a=Object.create(null);return Object.keys(r).forEach(t=>{let o=r[t];if(!M(o))return console.error(`Invalid scale configuration for scale: ${t}`);if(o._proxy)return console.warn(`Ignoring resolver passed as options for scale: ${t}`);let s=lo(t,o,fo(t,e),B.scales[o.type]),c=oo(s,i),l=n.scales||{};a[t]=Te(Object.create(null),[{axis:s},o,l[s],l[c]])}),e.data.datasets.forEach(n=>{let i=n.type||e.type,o=n.indexAxis||io(i,t),s=(Vt[i]||{}).scales||{};Object.keys(s).forEach(e=>{let t=ao(e,o),i=n[t+`AxisID`]||t;a[i]=a[i]||Object.create(null),Te(a[i],[{axis:t},r[i],s[e]])})}),Object.keys(a).forEach(e=>{let t=a[e];Te(t,[B.scales[t.type],B.scale])}),a}function mo(e){let t=e.options||={};t.plugins=P(t.plugins,{}),t.scales=po(e,t)}function ho(e){return e||={},e.datasets=e.datasets||[],e.labels=e.labels||[],e}function go(e){return e||={},e.data=ho(e.data),mo(e),e}var _o=new Map,vo=new Set;function yo(e,t){let n=_o.get(e);return n||(n=t(),_o.set(e,n),vo.add(n)),n}var bo=(e,t,n)=>{let r=Ae(t,n);r!==void 0&&e.add(r)},xo=class{constructor(e){this._config=go(e),this._scopeCache=new Map,this._resolverCache=new Map}get platform(){return this._config.platform}get type(){return this._config.type}set type(e){this._config.type=e}get data(){return this._config.data}set data(e){this._config.data=ho(e)}get options(){return this._config.options}set options(e){this._config.options=e}get plugins(){return this._config.plugins}update(){let e=this._config;this.clearCache(),mo(e)}clearCache(){this._scopeCache.clear(),this._resolverCache.clear()}datasetScopeKeys(e){return yo(e,()=>[[`datasets.${e}`,``]])}datasetAnimationScopeKeys(e,t){return yo(`${e}.transition.${t}`,()=>[[`datasets.${e}.transitions.${t}`,`transitions.${t}`],[`datasets.${e}`,``]])}datasetElementScopeKeys(e,t){return yo(`${e}-${t}`,()=>[[`datasets.${e}.elements.${t}`,`datasets.${e}`,`elements.${t}`,``]])}pluginScopeKeys(e){let t=e.id,n=this.type;return yo(`${n}-plugin-${t}`,()=>[[`plugins.${t}`,...e.additionalOptionScopes||[]]])}_cachedScopes(e,t){let n=this._scopeCache,r=n.get(e);return(!r||t)&&(r=new Map,n.set(e,r)),r}getOptionScopes(e,t,n){let{options:r,type:i}=this,a=this._cachedScopes(e,n),o=a.get(t);if(o)return o;let s=new Set;t.forEach(t=>{e&&(s.add(e),t.forEach(t=>bo(s,e,t))),t.forEach(e=>bo(s,r,e)),t.forEach(e=>bo(s,Vt[i]||{},e)),t.forEach(e=>bo(s,B,e)),t.forEach(e=>bo(s,Ht,e))});let c=Array.from(s);return c.length===0&&c.push(Object.create(null)),vo.has(t)&&a.set(t,c),c}chartOptionScopes(){let{options:e,type:t}=this;return[e,Vt[t]||{},B.datasets[t]||{},{type:t},B,Ht]}resolveNamedOptions(e,t,n,r=[``]){let i={$shared:!0},{resolver:a,subPrefixes:o}=So(this._resolverCache,e,r),s=a;if(wo(a,t)){i.$shared=!1,n=Ne(n)?n():n;let t=this.createResolver(e,n,o);s=xn(a,n,t)}for(let e of t)i[e]=s[e];return i}createResolver(e,t,n=[``],r){let{resolver:i}=So(this._resolverCache,e,n);return M(t)?xn(i,t,void 0,r):i}};function So(e,t,n){let r=e.get(t);r||(r=new Map,e.set(t,r));let i=n.join(),a=r.get(i);return a||(a={resolver:bn(t,n),subPrefixes:n.filter(e=>!e.toLowerCase().includes(`hover`))},r.set(i,a)),a}var Co=e=>M(e)&&Object.getOwnPropertyNames(e).some(t=>Ne(e[t]));function wo(e,t){let{isScriptable:n,isIndexable:r}=Sn(e);for(let i of t){let t=n(i),a=r(i),o=(a||t)&&e[i];if(t&&(Ne(o)||Co(o))||a&&j(o))return!0}return!1}var To=`4.5.1`,Eo=[`top`,`bottom`,`left`,`right`,`chartArea`];function Do(e,t){return e===`top`||e===`bottom`||Eo.indexOf(e)===-1&&t===`x`}function Oo(e,t){return function(n,r){return n[e]===r[e]?n[t]-r[t]:n[e]-r[e]}}function ko(e){let t=e.chart,n=t.options.animation;t.notifyPlugins(`afterRender`),F(n&&n.onComplete,[e],t)}function Ao(e){let t=e.chart,n=t.options.animation;F(n&&n.onProgress,[e],t)}function jo(e){return Xn()&&typeof e==`string`?e=document.getElementById(e):e&&e.length&&(e=e[0]),e&&e.canvas&&(e=e.canvas),e}var Mo={},No=e=>{let t=jo(e);return Object.values(Mo).filter(e=>e.canvas===t).pop()};function Po(e,t,n){let r=Object.keys(e);for(let i of r){let r=+i;if(r>=t){let a=e[i];delete e[i],(n>0||r>t)&&(e[r+n]=a)}}}function Fo(e,t,n,r){return!n||e.type===`mouseout`?null:r?t:e}var Io=class{static defaults=B;static instances=Mo;static overrides=Vt;static registry=Qa;static version=To;static getChart=No;static register(...e){Qa.add(...e),Lo()}static unregister(...e){Qa.remove(...e),Lo()}constructor(e,t){let n=this.config=new xo(t),r=jo(e),i=No(r);if(i)throw Error(`Canvas is already in use. Chart with ID '`+i.id+`' must be destroyed before the canvas with ID '`+i.canvas.id+`' can be reused.`);let a=n.createResolver(n.chartOptionScopes(),this.getContext());this.platform=new(n.platform||(Ea(r))),this.platform.updateConfig(n);let o=this.platform.acquireContext(r,a.aspectRatio),s=o&&o.canvas,c=s&&s.height,l=s&&s.width;if(this.id=ge(),this.ctx=o,this.canvas=s,this.width=l,this.height=c,this._options=a,this._aspectRatio=this.aspectRatio,this._layers=[],this._metasets=[],this._stacks=void 0,this.boxes=[],this.currentDevicePixelRatio=void 0,this.chartArea=void 0,this._active=[],this._lastEvent=void 0,this._listeners={},this._responsiveListeners=void 0,this._sortedMetasets=[],this.scales={},this._plugins=new $a,this.$proxies={},this._hiddenIndices={},this.attached=!1,this._animationsDisabled=void 0,this.$context=void 0,this._doResize=_t(e=>this.update(e),a.resizeDelay||0),this._dataChanges=[],Mo[this.id]=this,!o||!s){console.error(`Failed to create chart: can't acquire context from the given item`);return}Fr.listen(this,`complete`,ko),Fr.listen(this,`progress`,Ao),this._initialize(),this.attached&&this.update()}get aspectRatio(){let{options:{aspectRatio:e,maintainAspectRatio:t},width:n,height:r,_aspectRatio:i}=this;return A(e)?t&&i?i:r?n/r:null:e}get data(){return this.config.data}set data(e){this.config.data=e}get options(){return this._options}set options(e){this.config.options=e}get registry(){return Qa}_initialize(){return this.notifyPlugins(`beforeInit`),this.options.responsive?this.resize():lr(this,this.options.devicePixelRatio),this.bindEvents(),this.notifyPlugins(`afterInit`),this}clear(){return Yt(this.canvas,this.ctx),this}stop(){return Fr.stop(this),this}resize(e,t){Fr.running(this)?this._resizeBeforeDraw={width:e,height:t}:this._resize(e,t)}_resize(e,t){let n=this.options,r=this.canvas,i=n.maintainAspectRatio&&this.aspectRatio,a=this.platform.getMaximumSize(r,e,t,i),o=n.devicePixelRatio||this.platform.getDevicePixelRatio(),s=this.width?`resize`:`attach`;this.width=a.width,this.height=a.height,this._aspectRatio=this.aspectRatio,lr(this,o,!0)&&(this.notifyPlugins(`resize`,{size:a}),F(n.onResize,[this,a],this),this.attached&&this._doResize(s)&&this.render())}ensureScalesHaveIDs(){I(this.options.scales||{},(e,t)=>{e.id=t})}buildOrUpdateScales(){let e=this.options,t=e.scales,n=this.scales,r=Object.keys(n).reduce((e,t)=>(e[t]=!1,e),{}),i=[];t&&(i=i.concat(Object.keys(t).map(e=>{let n=t[e],r=lo(e,n),i=r===`r`,a=r===`x`;return{options:n,dposition:i?`chartArea`:a?`bottom`:`left`,dtype:i?`radialLinear`:a?`category`:`linear`}}))),I(i,t=>{let i=t.options,a=i.id,o=lo(a,i),s=P(i.type,t.dtype);(i.position===void 0||Do(i.position,o)!==Do(t.dposition))&&(i.position=t.dposition),r[a]=!0;let c=null;a in n&&n[a].type===s?c=n[a]:(c=new(Qa.getScale(s))({id:a,type:s,ctx:this.ctx,chart:this}),n[c.id]=c),c.init(i,e)}),I(r,(e,t)=>{e||delete n[t]}),I(n,e=>{ra.configure(this,e,e.options),ra.addBox(this,e)})}_updateMetasets(){let e=this._metasets,t=this.data.datasets.length,n=e.length;if(e.sort((e,t)=>e.index-t.index),n>t){for(let e=t;e<n;++e)this._destroyDatasetMeta(e);e.splice(t,n-t)}this._sortedMetasets=e.slice(0).sort(Oo(`order`,`index`))}_removeUnreferencedMetasets(){let{_metasets:e,data:{datasets:t}}=this;e.length>t.length&&delete this._stacks,e.forEach((e,n)=>{t.filter(t=>t===e._dataset).length===0&&this._destroyDatasetMeta(n)})}buildOrUpdateControllers(){let e=[],t=this.data.datasets,n,r;for(this._removeUnreferencedMetasets(),n=0,r=t.length;n<r;n++){let r=t[n],i=this.getDatasetMeta(n),a=r.type||this.config.type;if(i.type&&i.type!==a&&(this._destroyDatasetMeta(n),i=this.getDatasetMeta(n)),i.type=a,i.indexAxis=r.indexAxis||io(a,this.options),i.order=r.order||0,i.index=n,i.label=``+r.label,i.visible=this.isDatasetVisible(n),i.controller)i.controller.updateIndex(n),i.controller.linkScales();else{let t=Qa.getController(a),{datasetElementType:r,dataElementType:o}=B.datasets[a];Object.assign(t,{dataElementType:Qa.getElement(o),datasetElementType:r&&Qa.getElement(r)}),i.controller=new t(this,n),e.push(i.controller)}}return this._updateMetasets(),e}_resetElements(){I(this.data.datasets,(e,t)=>{this.getDatasetMeta(t).controller.reset()},this)}reset(){this._resetElements(),this.notifyPlugins(`reset`)}update(e){let t=this.config;t.update();let n=this._options=t.createResolver(t.chartOptionScopes(),this.getContext()),r=this._animationsDisabled=!n.animation;if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),this.notifyPlugins(`beforeUpdate`,{mode:e,cancelable:!0})===!1)return;let i=this.buildOrUpdateControllers();this.notifyPlugins(`beforeElementsUpdate`);let a=0;for(let e=0,t=this.data.datasets.length;e<t;e++){let{controller:t}=this.getDatasetMeta(e),n=!r&&i.indexOf(t)===-1;t.buildOrUpdateElements(n),a=Math.max(+t.getMaxOverflow(),a)}a=this._minPadding=n.layout.autoPadding?a:0,this._updateLayout(a),r||I(i,e=>{e.reset()}),this._updateDatasets(e),this.notifyPlugins(`afterUpdate`,{mode:e}),this._layers.sort(Oo(`z`,`_idx`));let{_active:o,_lastEvent:s}=this;s?this._eventHandler(s,!0):o.length&&this._updateHoverStyles(o,o,!0),this.render()}_updateScales(){I(this.scales,e=>{ra.removeBox(this,e)}),this.ensureScalesHaveIDs(),this.buildOrUpdateScales()}_checkEventBindings(){let e=this.options;(!Pe(new Set(Object.keys(this._listeners)),new Set(e.events))||!!this._responsiveListeners!==e.responsive)&&(this.unbindEvents(),this.bindEvents())}_updateHiddenIndices(){let{_hiddenIndices:e}=this,t=this._getUniformDataChanges()||[];for(let{method:n,start:r,count:i}of t)Po(e,r,n===`_removeElements`?-i:i)}_getUniformDataChanges(){let e=this._dataChanges;if(!e||!e.length)return;this._dataChanges=[];let t=this.data.datasets.length,n=t=>new Set(e.filter(e=>e[0]===t).map((e,t)=>t+`,`+e.splice(1).join(`,`))),r=n(0);for(let e=1;e<t;e++)if(!Pe(r,n(e)))return;return Array.from(r).map(e=>e.split(`,`)).map(e=>({method:e[1],start:+e[2],count:+e[3]}))}_updateLayout(e){if(this.notifyPlugins(`beforeLayout`,{cancelable:!0})===!1)return;ra.update(this,this.width,this.height,e);let t=this.chartArea,n=t.width<=0||t.height<=0;this._layers=[],I(this.boxes,e=>{n&&e.position===`chartArea`||(e.configure&&e.configure(),this._layers.push(...e._layers()))},this),this._layers.forEach((e,t)=>{e._idx=t}),this.notifyPlugins(`afterLayout`)}_updateDatasets(e){if(this.notifyPlugins(`beforeDatasetsUpdate`,{mode:e,cancelable:!0})!==!1){for(let e=0,t=this.data.datasets.length;e<t;++e)this.getDatasetMeta(e).controller.configure();for(let t=0,n=this.data.datasets.length;t<n;++t)this._updateDataset(t,Ne(e)?e({datasetIndex:t}):e);this.notifyPlugins(`afterDatasetsUpdate`,{mode:e})}}_updateDataset(e,t){let n=this.getDatasetMeta(e),r={meta:n,index:e,mode:t,cancelable:!0};this.notifyPlugins(`beforeDatasetUpdate`,r)!==!1&&(n.controller._update(t),r.cancelable=!1,this.notifyPlugins(`afterDatasetUpdate`,r))}render(){this.notifyPlugins(`beforeRender`,{cancelable:!0})!==!1&&(Fr.has(this)?this.attached&&!Fr.running(this)&&Fr.start(this):(this.draw(),ko({chart:this})))}draw(){let e;if(this._resizeBeforeDraw){let{width:e,height:t}=this._resizeBeforeDraw;this._resizeBeforeDraw=null,this._resize(e,t)}if(this.clear(),this.width<=0||this.height<=0||this.notifyPlugins(`beforeDraw`,{cancelable:!0})===!1)return;let t=this._layers;for(e=0;e<t.length&&t[e].z<=0;++e)t[e].draw(this.chartArea);for(this._drawDatasets();e<t.length;++e)t[e].draw(this.chartArea);this.notifyPlugins(`afterDraw`)}_getSortedDatasetMetas(e){let t=this._sortedMetasets,n=[],r,i;for(r=0,i=t.length;r<i;++r){let i=t[r];(!e||i.visible)&&n.push(i)}return n}getSortedVisibleDatasetMetas(){return this._getSortedDatasetMetas(!0)}_drawDatasets(){if(this.notifyPlugins(`beforeDatasetsDraw`,{cancelable:!0})===!1)return;let e=this.getSortedVisibleDatasetMetas();for(let t=e.length-1;t>=0;--t)this._drawDataset(e[t]);this.notifyPlugins(`afterDatasetsDraw`)}_drawDataset(e){let t=this.ctx,n={meta:e,index:e.index,cancelable:!0},r=Pr(this,e);this.notifyPlugins(`beforeDatasetDraw`,n)!==!1&&(r&&$t(t,r),e.controller.draw(),r&&en(t),n.cancelable=!1,this.notifyPlugins(`afterDatasetDraw`,n))}isPointInArea(e){return Qt(e,this.chartArea,this._minPadding)}getElementsAtEventForMode(e,t,n,r){let i=Bi.modes[t];return typeof i==`function`?i(this,e,n,r):[]}getDatasetMeta(e){let t=this.data.datasets[e],n=this._metasets,r=n.filter(e=>e&&e._dataset===t).pop();return r||(r={type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:t&&t.order||0,index:e,_dataset:t,_parsed:[],_sorted:!1},n.push(r)),r}getContext(){return this.$context||=yn(null,{chart:this,type:`chart`})}getVisibleDatasetCount(){return this.getSortedVisibleDatasetMetas().length}isDatasetVisible(e){let t=this.data.datasets[e];if(!t)return!1;let n=this.getDatasetMeta(e);return typeof n.hidden==`boolean`?!n.hidden:!t.hidden}setDatasetVisibility(e,t){let n=this.getDatasetMeta(e);n.hidden=!t}toggleDataVisibility(e){this._hiddenIndices[e]=!this._hiddenIndices[e]}getDataVisibility(e){return!this._hiddenIndices[e]}_updateVisibility(e,t,n){let r=n?`show`:`hide`,i=this.getDatasetMeta(e),a=i.controller._resolveAnimations(void 0,r);Me(t)?(i.data[t].hidden=!n,this.update()):(this.setDatasetVisibility(e,n),a.update(i,{visible:n}),this.update(t=>t.datasetIndex===e?r:void 0))}hide(e,t){this._updateVisibility(e,t,!1)}show(e,t){this._updateVisibility(e,t,!0)}_destroyDatasetMeta(e){let t=this._metasets[e];t&&t.controller&&t.controller._destroy(),delete this._metasets[e]}_stop(){let e,t;for(this.stop(),Fr.remove(this),e=0,t=this.data.datasets.length;e<t;++e)this._destroyDatasetMeta(e)}destroy(){this.notifyPlugins(`beforeDestroy`);let{canvas:e,ctx:t}=this;this._stop(),this.config.clearCache(),e&&(this.unbindEvents(),Yt(e,t),this.platform.releaseContext(t),this.canvas=null,this.ctx=null),delete Mo[this.id],this.notifyPlugins(`afterDestroy`)}toBase64Image(...e){return this.canvas.toDataURL(...e)}bindEvents(){this.bindUserEvents(),this.options.responsive?this.bindResponsiveEvents():this.attached=!0}bindUserEvents(){let e=this._listeners,t=this.platform,n=(n,r)=>{t.addEventListener(this,n,r),e[n]=r},r=(e,t,n)=>{e.offsetX=t,e.offsetY=n,this._eventHandler(e)};I(this.options.events,e=>n(e,r))}bindResponsiveEvents(){this._responsiveListeners||={};let e=this._responsiveListeners,t=this.platform,n=(n,r)=>{t.addEventListener(this,n,r),e[n]=r},r=(n,r)=>{e[n]&&(t.removeEventListener(this,n,r),delete e[n])},i=(e,t)=>{this.canvas&&this.resize(e,t)},a,o=()=>{r(`attach`,o),this.attached=!0,this.resize(),n(`resize`,i),n(`detach`,a)};a=()=>{this.attached=!1,r(`resize`,i),this._stop(),this._resize(0,0),n(`attach`,o)},t.isAttached(this.canvas)?o():a()}unbindEvents(){I(this._listeners,(e,t)=>{this.platform.removeEventListener(this,t,e)}),this._listeners={},I(this._responsiveListeners,(e,t)=>{this.platform.removeEventListener(this,t,e)}),this._responsiveListeners=void 0}updateHoverStyle(e,t,n){let r=n?`set`:`remove`,i,a,o,s;for(t===`dataset`&&(i=this.getDatasetMeta(e[0].datasetIndex),i.controller[`_`+r+`DatasetHoverStyle`]()),o=0,s=e.length;o<s;++o){a=e[o];let t=a&&this.getDatasetMeta(a.datasetIndex).controller;t&&t[r+`HoverStyle`](a.element,a.datasetIndex,a.index)}}getActiveElements(){return this._active||[]}setActiveElements(e){let t=this._active||[],n=e.map(({datasetIndex:e,index:t})=>{let n=this.getDatasetMeta(e);if(!n)throw Error(`No dataset found at index `+e);return{datasetIndex:e,element:n.data[t],index:t}});be(n,t)||(this._active=n,this._lastEvent=null,this._updateHoverStyles(n,t))}notifyPlugins(e,t,n){return this._plugins.notify(this,e,t,n)}isPluginEnabled(e){return this._plugins._cache.filter(t=>t.plugin.id===e).length===1}_updateHoverStyles(e,t,n){let r=this.options.hover,i=(e,t)=>e.filter(e=>!t.some(t=>e.datasetIndex===t.datasetIndex&&e.index===t.index)),a=i(t,e),o=n?e:i(e,t);a.length&&this.updateHoverStyle(a,r.mode,!1),o.length&&r.mode&&this.updateHoverStyle(o,r.mode,!0)}_eventHandler(e,t){let n={event:e,replay:t,cancelable:!0,inChartArea:this.isPointInArea(e)},r=t=>(t.options.events||this.options.events).includes(e.native.type);if(this.notifyPlugins(`beforeEvent`,n,r)===!1)return;let i=this._handleEvent(e,t,n.inChartArea);return n.cancelable=!1,this.notifyPlugins(`afterEvent`,n,r),(i||n.changed)&&this.render(),this}_handleEvent(e,t,n){let{_active:r=[],options:i}=this,a=t,o=this._getActiveElements(e,r,n,a),s=Fe(e),c=Fo(e,this._lastEvent,n,s);n&&(this._lastEvent=null,F(i.onHover,[e,o,this],this),s&&F(i.onClick,[e,o,this],this));let l=!be(o,r);return(l||t)&&(this._active=o,this._updateHoverStyles(o,r,t)),this._lastEvent=c,l}_getActiveElements(e,t,n,r){if(e.type===`mouseout`)return[];if(!n)return t;let i=this.options.hover;return this.getElementsAtEventForMode(e,i.mode,i,r)}};function Lo(){return I(Io.instances,e=>e._plugins.invalidate())}function Ro(e,t,n){let{startAngle:r,x:i,y:a,outerRadius:o,innerRadius:s,options:c}=t,{borderWidth:l,borderJoinStyle:u}=c,d=Math.min(l/o,nt(r-n));if(e.beginPath(),e.arc(i,a,o-l/2,r+d/2,n-d/2),s>0){let t=Math.min(l/s,nt(r-n));e.arc(i,a,s+l/2,n-t/2,r+t/2,!0)}else{let t=Math.min(l/2,o*nt(r-n));if(u===`round`)e.arc(i,a,t,n-L/2,r+L/2,!0);else if(u===`bevel`){let o=2*t*t,s=-o*Math.cos(n+L/2)+i,c=-o*Math.sin(n+L/2)+a,l=o*Math.cos(r+L/2)+i,u=o*Math.sin(r+L/2)+a;e.lineTo(s,c),e.lineTo(l,u)}}e.closePath(),e.moveTo(0,0),e.rect(0,0,e.canvas.width,e.canvas.height),e.clip(`evenodd`)}function zo(e,t,n){let{startAngle:r,pixelMargin:i,x:a,y:o,outerRadius:s,innerRadius:c}=t,l=i/s;e.beginPath(),e.arc(a,o,s,r-l,n+l),c>i?(l=i/c,e.arc(a,o,c,n+l,r-l,!0)):e.arc(a,o,i,n+z,r-z),e.closePath(),e.clip()}function Bo(e){return pn(e,[`outerStart`,`outerEnd`,`innerStart`,`innerEnd`])}function Vo(e,t,n,r){let i=Bo(e.options.borderRadius),a=(n-t)/2,o=Math.min(a,r*t/2),s=e=>{let t=(n-Math.min(a,e))*r/2;return it(e,0,Math.min(a,t))};return{outerStart:s(i.outerStart),outerEnd:s(i.outerEnd),innerStart:it(i.innerStart,0,o),innerEnd:it(i.innerEnd,0,o)}}function Ho(e,t,n,r){return{x:n+e*Math.cos(t),y:r+e*Math.sin(t)}}function Uo(e,t,n,r,i,a){let{x:o,y:s,startAngle:c,pixelMargin:l,innerRadius:u}=t,d=Math.max(t.outerRadius+r+n-l,0),f=u>0?u+r+n+l:0,p=0,m=i-c;if(r){let e=((u>0?u-r:0)+(d>0?d-r:0))/2;p=(m-(e===0?m:m*e/(e+r)))/2}let h=(m-Math.max(.001,m*d-n/L)/d)/2,g=c+h+p,_=i-h-p,{outerStart:v,outerEnd:y,innerStart:b,innerEnd:x}=Vo(t,f,d,_-g),S=d-v,C=d-y,w=g+v/S,T=_-y/C,E=f+b,D=f+x,O=g+b/E,k=_-x/D;if(e.beginPath(),a){let t=(w+T)/2;if(e.arc(o,s,d,w,t),e.arc(o,s,d,t,T),y>0){let t=Ho(C,T,o,s);e.arc(t.x,t.y,y,T,_+z)}let n=Ho(D,_,o,s);if(e.lineTo(n.x,n.y),x>0){let t=Ho(D,k,o,s);e.arc(t.x,t.y,x,_+z,k+Math.PI)}let r=(_-x/f+(g+b/f))/2;if(e.arc(o,s,f,_-x/f,r,!0),e.arc(o,s,f,r,g+b/f,!0),b>0){let t=Ho(E,O,o,s);e.arc(t.x,t.y,b,O+Math.PI,g-z)}let i=Ho(S,g,o,s);if(e.lineTo(i.x,i.y),v>0){let t=Ho(S,w,o,s);e.arc(t.x,t.y,v,g-z,w)}}else{e.moveTo(o,s);let t=Math.cos(w)*d+o,n=Math.sin(w)*d+s;e.lineTo(t,n);let r=Math.cos(T)*d+o,i=Math.sin(T)*d+s;e.lineTo(r,i)}e.closePath()}function Wo(e,t,n,r,i){let{fullCircles:a,startAngle:o,circumference:s}=t,c=t.endAngle;if(a){Uo(e,t,n,r,c,i);for(let t=0;t<a;++t)e.fill();isNaN(s)||(c=o+(s%R||R))}return Uo(e,t,n,r,c,i),e.fill(),c}function Go(e,t,n,r,i){let{fullCircles:a,startAngle:o,circumference:s,options:c}=t,{borderWidth:l,borderJoinStyle:u,borderDash:d,borderDashOffset:f,borderRadius:p}=c,m=c.borderAlign===`inner`;if(!l)return;e.setLineDash(d||[]),e.lineDashOffset=f,m?(e.lineWidth=l*2,e.lineJoin=u||`round`):(e.lineWidth=l,e.lineJoin=u||`bevel`);let h=t.endAngle;if(a){Uo(e,t,n,r,h,i);for(let t=0;t<a;++t)e.stroke();isNaN(s)||(h=o+(s%R||R))}m&&zo(e,t,h),c.selfJoin&&h-o>=L&&p===0&&u!==`miter`&&Ro(e,t,h),a||(Uo(e,t,n,r,h,i),e.stroke())}var Ko=class extends Da{static id=`arc`;static defaults={borderAlign:`center`,borderColor:`#fff`,borderDash:[],borderDashOffset:0,borderJoinStyle:void 0,borderRadius:0,borderWidth:2,offset:0,spacing:0,angle:void 0,circular:!0,selfJoin:!1};static defaultRoutes={backgroundColor:`backgroundColor`};static descriptors={_scriptable:!0,_indexable:e=>e!==`borderDash`};circumference;endAngle;fullCircles;innerRadius;outerRadius;pixelMargin;startAngle;constructor(e){super(),this.options=void 0,this.circumference=void 0,this.startAngle=void 0,this.endAngle=void 0,this.innerRadius=void 0,this.outerRadius=void 0,this.pixelMargin=0,this.fullCircles=0,e&&Object.assign(this,e)}inRange(e,t,n){let{angle:r,distance:i}=$e(this.getProps([`x`,`y`],n),{x:e,y:t}),{startAngle:a,endAngle:o,innerRadius:s,outerRadius:c,circumference:l}=this.getProps([`startAngle`,`endAngle`,`innerRadius`,`outerRadius`,`circumference`],n),u=(this.options.spacing+this.options.borderWidth)/2,d=P(l,o-a),f=rt(r,a,o)&&a!==o,p=d>=R||f,m=ot(i,s+u,c+u);return p&&m}getCenterPoint(e){let{x:t,y:n,startAngle:r,endAngle:i,innerRadius:a,outerRadius:o}=this.getProps([`x`,`y`,`startAngle`,`endAngle`,`innerRadius`,`outerRadius`],e),{offset:s,spacing:c}=this.options,l=(r+i)/2,u=(a+o+c+s)/2;return{x:t+Math.cos(l)*u,y:n+Math.sin(l)*u}}tooltipPosition(e){return this.getCenterPoint(e)}draw(e){let{options:t,circumference:n}=this,r=(t.offset||0)/4,i=(t.spacing||0)/2,a=t.circular;if(this.pixelMargin=t.borderAlign===`inner`?.33:0,this.fullCircles=n>R?Math.floor(n/R):0,n===0||this.innerRadius<0||this.outerRadius<0)return;e.save();let o=(this.startAngle+this.endAngle)/2;e.translate(Math.cos(o)*r,Math.sin(o)*r);let s=r*(1-Math.sin(Math.min(L,n||0)));e.fillStyle=t.backgroundColor,e.strokeStyle=t.borderColor,Wo(e,this,s,i,a),Go(e,this,s,i,a),e.restore()}};function qo(e,t,n=t){e.lineCap=P(n.borderCapStyle,t.borderCapStyle),e.setLineDash(P(n.borderDash,t.borderDash)),e.lineDashOffset=P(n.borderDashOffset,t.borderDashOffset),e.lineJoin=P(n.borderJoinStyle,t.borderJoinStyle),e.lineWidth=P(n.borderWidth,t.borderWidth),e.strokeStyle=P(n.borderColor,t.borderColor)}function Jo(e,t,n){e.lineTo(n.x,n.y)}function Yo(e){return e.stepped?tn:e.tension||e.cubicInterpolationMode===`monotone`?nn:Jo}function Xo(e,t,n={}){let r=e.length,{start:i=0,end:a=r-1}=n,{start:o,end:s}=t,c=Math.max(i,o),l=Math.min(a,s),u=i<o&&a<o||i>s&&a>s;return{count:r,start:c,loop:t.loop,ilen:l<c&&!u?r+l-c:l-c}}function Zo(e,t,n,r){let{points:i,options:a}=t,{count:o,start:s,loop:c,ilen:l}=Xo(i,n,r),u=Yo(a),{move:d=!0,reverse:f}=r||{},p,m,h;for(p=0;p<=l;++p)m=i[(s+(f?l-p:p))%o],!m.skip&&(d?(e.moveTo(m.x,m.y),d=!1):u(e,h,m,f,a.stepped),h=m);return c&&(m=i[(s+(f?l:0))%o],u(e,h,m,f,a.stepped)),!!c}function Qo(e,t,n,r){let i=t.points,{count:a,start:o,ilen:s}=Xo(i,n,r),{move:c=!0,reverse:l}=r||{},u=0,d=0,f,p,m,h,g,_,v=e=>(o+(l?s-e:e))%a,y=()=>{h!==g&&(e.lineTo(u,g),e.lineTo(u,h),e.lineTo(u,_))};for(c&&(p=i[v(0)],e.moveTo(p.x,p.y)),f=0;f<=s;++f){if(p=i[v(f)],p.skip)continue;let t=p.x,n=p.y,r=t|0;r===m?(n<h?h=n:n>g&&(g=n),u=(d*u+t)/++d):(y(),e.lineTo(t,n),m=r,d=0,h=g=n),_=n}y()}function $o(e){let t=e.options,n=t.borderDash&&t.borderDash.length;return!e._decimated&&!e._loop&&!t.tension&&t.cubicInterpolationMode!==`monotone`&&!t.stepped&&!n?Qo:Zo}function es(e){return e.stepped?pr:e.tension||e.cubicInterpolationMode===`monotone`?mr:fr}function ts(e,t,n,r){let i=t._path;i||(i=t._path=new Path2D,t.path(i,n,r)&&i.closePath()),qo(e,t.options),e.stroke(i)}function ns(e,t,n,r){let{segments:i,options:a}=t,o=$o(t);for(let s of i)qo(e,a,s.style),e.beginPath(),o(e,t,s,{start:n,end:n+r-1})&&e.closePath(),e.stroke()}var rs=typeof Path2D==`function`;function is(e,t,n,r){rs&&!t.options.segment?ts(e,t,n,r):ns(e,t,n,r)}var as=class extends Da{static id=`line`;static defaults={borderCapStyle:`butt`,borderDash:[],borderDashOffset:0,borderJoinStyle:`miter`,borderWidth:3,capBezierPoints:!0,cubicInterpolationMode:`default`,fill:!1,spanGaps:!1,stepped:!1,tension:0};static defaultRoutes={backgroundColor:`backgroundColor`,borderColor:`borderColor`};static descriptors={_scriptable:!0,_indexable:e=>e!==`borderDash`&&e!==`fill`};constructor(e){super(),this.animated=!0,this.options=void 0,this._chart=void 0,this._loop=void 0,this._fullLoop=void 0,this._path=void 0,this._points=void 0,this._segments=void 0,this._decimated=!1,this._pointsUpdated=!1,this._datasetIndex=void 0,e&&Object.assign(this,e)}updateControlPoints(e,t){let n=this.options;if((n.tension||n.cubicInterpolationMode===`monotone`)&&!n.stepped&&!this._pointsUpdated){let r=n.spanGaps?this._loop:this._fullLoop;Yn(this._points,n,e,r,t),this._pointsUpdated=!0}}set points(e){this._points=e,delete this._segments,delete this._path,this._pointsUpdated=!1}get points(){return this._points}get segments(){return this._segments||=Dr(this,this.options.segment)}first(){let e=this.segments,t=this.points;return e.length&&t[e[0].start]}last(){let e=this.segments,t=this.points,n=e.length;return n&&t[e[n-1].end]}interpolate(e,t){let n=this.options,r=e[t],i=this.points,a=wr(this,{property:t,start:r,end:r});if(!a.length)return;let o=[],s=es(n),c,l;for(c=0,l=a.length;c<l;++c){let{start:l,end:u}=a[c],d=i[l],f=i[u];if(d===f){o.push(d);continue}let p=s(d,f,Math.abs((r-d[t])/(f[t]-d[t])),n.stepped);p[t]=e[t],o.push(p)}return o.length===1?o[0]:o}pathSegment(e,t,n){return $o(this)(e,this,t,n)}path(e,t,n){let r=this.segments,i=$o(this),a=this._loop;t||=0,n||=this.points.length-t;for(let o of r)a&=i(e,this,o,{start:t,end:t+n-1});return!!a}draw(e,t,n,r){let i=this.options||{};(this.points||[]).length&&i.borderWidth&&(e.save(),is(e,this,n,r),e.restore()),this.animated&&(this._pointsUpdated=!1,this._path=void 0)}};function os(e,t,n,r){let i=e.options,{[n]:a}=e.getProps([n],r);return Math.abs(t-a)<i.radius+i.hitRadius}var ss=class extends Da{static id=`point`;parsed;skip;stop;static defaults={borderWidth:1,hitRadius:1,hoverBorderWidth:1,hoverRadius:4,pointStyle:`circle`,radius:3,rotation:0};static defaultRoutes={backgroundColor:`backgroundColor`,borderColor:`borderColor`};constructor(e){super(),this.options=void 0,this.parsed=void 0,this.skip=void 0,this.stop=void 0,e&&Object.assign(this,e)}inRange(e,t,n){let r=this.options,{x:i,y:a}=this.getProps([`x`,`y`],n);return(e-i)**2+(t-a)**2<(r.hitRadius+r.radius)**2}inXRange(e,t){return os(this,e,`x`,t)}inYRange(e,t){return os(this,e,`y`,t)}getCenterPoint(e){let{x:t,y:n}=this.getProps([`x`,`y`],e);return{x:t,y:n}}size(e){e=e||this.options||{};let t=e.radius||0;t=Math.max(t,t&&e.hoverRadius||0);let n=t&&e.borderWidth||0;return(t+n)*2}draw(e,t){let n=this.options;this.skip||n.radius<.1||!Qt(this,t,this.size(n)/2)||(e.strokeStyle=n.borderColor,e.lineWidth=n.borderWidth,e.fillStyle=n.backgroundColor,Xt(e,n,this.x,this.y))}getRange(){let e=this.options||{};return e.radius+e.hitRadius}};function cs(e,t){let{x:n,y:r,base:i,width:a,height:o}=e.getProps([`x`,`y`,`base`,`width`,`height`],t),s,c,l,u,d;return e.horizontal?(d=o/2,s=Math.min(n,i),c=Math.max(n,i),l=r-d,u=r+d):(d=a/2,s=n-d,c=n+d,l=Math.min(r,i),u=Math.max(r,i)),{left:s,top:l,right:c,bottom:u}}function ls(e,t,n,r){return e?0:it(t,n,r)}function us(e,t,n){let r=e.options.borderWidth,i=e.borderSkipped,a=mn(r);return{t:ls(i.top,a.top,0,n),r:ls(i.right,a.right,0,t),b:ls(i.bottom,a.bottom,0,n),l:ls(i.left,a.left,0,t)}}function ds(e,t,n){let{enableBorderRadius:r}=e.getProps([`enableBorderRadius`]),i=e.options.borderRadius,a=hn(i),o=Math.min(t,n),s=e.borderSkipped,c=r||M(i);return{topLeft:ls(!c||s.top||s.left,a.topLeft,0,o),topRight:ls(!c||s.top||s.right,a.topRight,0,o),bottomLeft:ls(!c||s.bottom||s.left,a.bottomLeft,0,o),bottomRight:ls(!c||s.bottom||s.right,a.bottomRight,0,o)}}function fs(e){let t=cs(e),n=t.right-t.left,r=t.bottom-t.top,i=us(e,n/2,r/2),a=ds(e,n/2,r/2);return{outer:{x:t.left,y:t.top,w:n,h:r,radius:a},inner:{x:t.left+i.l,y:t.top+i.t,w:n-i.l-i.r,h:r-i.t-i.b,radius:{topLeft:Math.max(0,a.topLeft-Math.max(i.t,i.l)),topRight:Math.max(0,a.topRight-Math.max(i.t,i.r)),bottomLeft:Math.max(0,a.bottomLeft-Math.max(i.b,i.l)),bottomRight:Math.max(0,a.bottomRight-Math.max(i.b,i.r))}}}}function ps(e,t,n,r){let i=t===null,a=n===null,o=e&&!(i&&a)&&cs(e,r);return o&&(i||ot(t,o.left,o.right))&&(a||ot(n,o.top,o.bottom))}function ms(e){return e.topLeft||e.topRight||e.bottomLeft||e.bottomRight}function hs(e,t){e.rect(t.x,t.y,t.w,t.h)}function gs(e,t,n={}){let r=e.x===n.x?0:-t,i=e.y===n.y?0:-t,a=(e.x+e.w===n.x+n.w?0:t)-r,o=(e.y+e.h===n.y+n.h?0:t)-i;return{x:e.x+r,y:e.y+i,w:e.w+a,h:e.h+o,radius:e.radius}}var _s=Object.freeze({__proto__:null,ArcElement:Ko,BarElement:class extends Da{static id=`bar`;static defaults={borderSkipped:`start`,borderWidth:0,borderRadius:0,inflateAmount:`auto`,pointStyle:void 0};static defaultRoutes={backgroundColor:`backgroundColor`,borderColor:`borderColor`};constructor(e){super(),this.options=void 0,this.horizontal=void 0,this.base=void 0,this.width=void 0,this.height=void 0,this.inflateAmount=void 0,e&&Object.assign(this,e)}draw(e){let{inflateAmount:t,options:{borderColor:n,backgroundColor:r}}=this,{inner:i,outer:a}=fs(this),o=ms(a.radius)?cn:hs;e.save(),(a.w!==i.w||a.h!==i.h)&&(e.beginPath(),o(e,gs(a,t,i)),e.clip(),o(e,gs(i,-t,a)),e.fillStyle=n,e.fill(`evenodd`)),e.beginPath(),o(e,gs(i,t)),e.fillStyle=r,e.fill(),e.restore()}inRange(e,t,n){return ps(this,e,t,n)}inXRange(e,t){return ps(this,e,null,t)}inYRange(e,t){return ps(this,null,e,t)}getCenterPoint(e){let{x:t,y:n,base:r,horizontal:i}=this.getProps([`x`,`y`,`base`,`horizontal`],e);return{x:i?(t+r)/2:t,y:i?n:(n+r)/2}}getRange(e){return e===`x`?this.width/2:this.height/2}},LineElement:as,PointElement:ss}),vs=[`rgb(54, 162, 235)`,`rgb(255, 99, 132)`,`rgb(255, 159, 64)`,`rgb(255, 205, 86)`,`rgb(75, 192, 192)`,`rgb(153, 102, 255)`,`rgb(201, 203, 207)`],ys=vs.map(e=>e.replace(`rgb(`,`rgba(`).replace(`)`,`, 0.5)`));function bs(e){return vs[e%vs.length]}function xs(e){return ys[e%ys.length]}function Ss(e,t){return e.borderColor=bs(t),e.backgroundColor=xs(t),++t}function Cs(e,t){return e.backgroundColor=e.data.map(()=>bs(t++)),t}function ws(e,t){return e.backgroundColor=e.data.map(()=>xs(t++)),t}function Ts(e){let t=0;return(n,r)=>{let i=e.getDatasetMeta(r).controller;i instanceof Ei?t=Cs(n,t):i instanceof Oi?t=ws(n,t):i&&(t=Ss(n,t))}}function Es(e){let t;for(t in e)if(e[t].borderColor||e[t].backgroundColor)return!0;return!1}function Ds(e){return e&&(e.borderColor||e.backgroundColor)}function Os(){return B.borderColor!==`rgba(0,0,0,0.1)`||B.backgroundColor!==`rgba(0,0,0,0.1)`}var ks={id:`colors`,defaults:{enabled:!0,forceOverride:!1},beforeLayout(e,t,n){if(!n.enabled)return;let{data:{datasets:r},options:i}=e.config,{elements:a}=i,o=Es(r)||Ds(i)||a&&Es(a)||Os();if(!n.forceOverride&&o)return;let s=Ts(e);r.forEach(s)}};function As(e,t,n,r,i){let a=i.samples||r;if(a>=n)return e.slice(t,t+n);let o=[],s=(n-2)/(a-2),c=0,l=t+n-1,u=t,d,f,p,m,h;for(o[c++]=e[u],d=0;d<a-2;d++){let r=0,i=0,a,l=Math.floor((d+1)*s)+1+t,g=Math.min(Math.floor((d+2)*s)+1,n)+t,_=g-l;for(a=l;a<g;a++)r+=e[a].x,i+=e[a].y;r/=_,i/=_;let v=Math.floor(d*s)+1+t,y=Math.min(Math.floor((d+1)*s)+1,n)+t,{x:b,y:x}=e[u];for(p=m=-1,a=v;a<y;a++)m=.5*Math.abs((b-r)*(e[a].y-x)-(b-e[a].x)*(i-x)),m>p&&(p=m,f=e[a],h=a);o[c++]=f,u=h}return o[c++]=e[l],o}function js(e,t,n,r){let i=0,a=0,o,s,c,l,u,d,f,p,m,h,g=[],_=t+n-1,v=e[t].x,y=e[_].x-v;for(o=t;o<t+n;++o){s=e[o],c=(s.x-v)/y*r,l=s.y;let t=c|0;if(t===u)l<m?(m=l,d=o):l>h&&(h=l,f=o),i=(a*i+s.x)/++a;else{let n=o-1;if(!A(d)&&!A(f)){let t=Math.min(d,f),r=Math.max(d,f);t!==p&&t!==n&&g.push({...e[t],x:i}),r!==p&&r!==n&&g.push({...e[r],x:i})}o>0&&n!==p&&g.push(e[n]),g.push(s),u=t,a=0,m=h=l,d=f=p=o}}return g}function Ms(e){if(e._decimated){let t=e._data;delete e._decimated,delete e._data,Object.defineProperty(e,"data",{configurable:!0,enumerable:!0,writable:!0,value:t})}}function Ns(e){e.data.datasets.forEach(e=>{Ms(e)})}function Ps(e,t){let n=t.length,r=0,i,{iScale:a}=e,{min:o,max:s,minDefined:c,maxDefined:l}=a.getUserBounds();return c&&(r=it(ct(t,a.axis,o).lo,0,n-1)),i=l?it(ct(t,a.axis,s).hi+1,r,n)-r:n-r,{start:r,count:i}}var Fs={id:`decimation`,defaults:{algorithm:`min-max`,enabled:!1},beforeElementsUpdate:(e,t,n)=>{if(!n.enabled){Ns(e);return}let r=e.width;e.data.datasets.forEach((t,i)=>{let{_data:a,indexAxis:o}=t,s=e.getDatasetMeta(i),c=a||t.data;if(_n([o,e.options.indexAxis])===`y`||!s.controller.supportsDecimation)return;let l=e.scales[s.xAxisID];if(l.type!==`linear`&&l.type!==`time`||e.options.parsing)return;let{start:u,count:d}=Ps(s,c);if(d<=(n.threshold||4*r)){Ms(t);return}A(a)&&(t._data=c,delete t.data,Object.defineProperty(t,"data",{configurable:!0,enumerable:!0,get:function(){return this._decimated},set:function(e){this._data=e}}));let f;switch(n.algorithm){case`lttb`:f=As(c,u,d,r,n);break;case`min-max`:f=js(c,u,d,r);break;default:throw Error(`Unsupported decimation algorithm '${n.algorithm}'`)}t._decimated=f})},destroy(e){Ns(e)}};function Is(e,t,n){let r=e.segments,i=e.points,a=t.points,o=[];for(let e of r){let{start:r,end:s}=e;s=zs(r,s,i);let c=Ls(n,i[r],i[s],e.loop);if(!t.segments){o.push({source:e,target:c,start:i[r],end:i[s]});continue}let l=wr(t,c);for(let t of l){let r=Ls(n,a[t.start],a[t.end],t.loop),s=Cr(e,i,r);for(let e of s)o.push({source:e,target:t,start:{[n]:Bs(c,r,`start`,Math.max)},end:{[n]:Bs(c,r,`end`,Math.min)}})}}return o}function Ls(e,t,n,r){if(r)return;let i=t[e],a=n[e];return e===`angle`&&(i=nt(i),a=nt(a)),{property:e,start:i,end:a}}function Rs(e,t){let{x:n=null,y:r=null}=e||{},i=t.points,a=[];return t.segments.forEach(({start:e,end:t})=>{t=zs(e,t,i);let o=i[e],s=i[t];r===null?n!==null&&(a.push({x:n,y:o.y}),a.push({x:n,y:s.y})):(a.push({x:o.x,y:r}),a.push({x:s.x,y:r}))}),a}function zs(e,t,n){for(;t>e;t--){let e=n[t];if(!isNaN(e.x)&&!isNaN(e.y))break}return t}function Bs(e,t,n,r){return e&&t?r(e[n],t[n]):e?e[n]:t?t[n]:0}function Vs(e,t){let n=[],r=!1;return j(e)?(r=!0,n=e):n=Rs(e,t),n.length?new as({points:n,options:{tension:0},_loop:r,_fullLoop:r}):null}function Hs(e){return e&&e.fill!==!1}function Us(e,t,n){let r=e[t].fill,i=[t],a;if(!n)return r;for(;r!==!1&&i.indexOf(r)===-1;){if(!N(r))return r;if(a=e[r],!a)return!1;if(a.visible)return r;i.push(r),r=a.fill}return!1}function Ws(e,t,n){let r=Js(e);if(M(r))return!isNaN(r.value)&&r;let i=parseFloat(r);return N(i)&&Math.floor(i)===i?Gs(r[0],t,i,n):[`origin`,`start`,`end`,`stack`,`shape`].indexOf(r)>=0&&r}function Gs(e,t,n,r){return(e===`-`||e===`+`)&&(n=t+n),n===t||n<0||n>=r?!1:n}function Ks(e,t){let n=null;return e===`start`?n=t.bottom:e===`end`?n=t.top:M(e)?n=t.getPixelForValue(e.value):t.getBasePixel&&(n=t.getBasePixel()),n}function qs(e,t,n){let r;return r=e===`start`?n:e===`end`?t.options.reverse?t.min:t.max:M(e)?e.value:t.getBaseValue(),r}function Js(e){let t=e.options,n=t.fill,r=P(n&&n.target,n);return r===void 0&&(r=!!t.backgroundColor),r===!1||r===null?!1:r===!0?`origin`:r}function Ys(e){let{scale:t,index:n,line:r}=e,i=[],a=r.segments,o=r.points,s=Xs(t,n);s.push(Vs({x:null,y:t.bottom},r));for(let e=0;e<a.length;e++){let t=a[e];for(let e=t.start;e<=t.end;e++)Zs(i,o[e],s)}return new as({points:i,options:{}})}function Xs(e,t){let n=[],r=e.getMatchingVisibleMetas(`line`);for(let e=0;e<r.length;e++){let i=r[e];if(i.index===t)break;i.hidden||n.unshift(i.dataset)}return n}function Zs(e,t,n){let r=[];for(let i=0;i<n.length;i++){let a=n[i],{first:o,last:s,point:c}=Qs(a,t,`x`);if(!(!c||o&&s)){if(o)r.unshift(c);else if(e.push(c),!s)break}}e.push(...r)}function Qs(e,t,n){let r=e.interpolate(t,n);if(!r)return{};let i=r[n],a=e.segments,o=e.points,s=!1,c=!1;for(let e=0;e<a.length;e++){let t=a[e],r=o[t.start][n],l=o[t.end][n];if(ot(i,r,l)){s=i===r,c=i===l;break}}return{first:s,last:c,point:r}}var $s=class{constructor(e){this.x=e.x,this.y=e.y,this.radius=e.radius}pathSegment(e,t,n){let{x:r,y:i,radius:a}=this;return t||={start:0,end:R},e.arc(r,i,a,t.end,t.start,!0),!n.bounds}interpolate(e){let{x:t,y:n,radius:r}=this,i=e.angle;return{x:t+Math.cos(i)*r,y:n+Math.sin(i)*r,angle:i}}};function ec(e){let{chart:t,fill:n,line:r}=e;if(N(n))return tc(t,n);if(n===`stack`)return Ys(e);if(n===`shape`)return!0;let i=nc(e);return i instanceof $s?i:Vs(i,r)}function tc(e,t){let n=e.getDatasetMeta(t);return n&&e.isDatasetVisible(t)?n.dataset:null}function nc(e){return(e.scale||{}).getPointPositionForValue?ic(e):rc(e)}function rc(e){let{scale:t={},fill:n}=e,r=Ks(n,t);if(N(r)){let e=t.isHorizontal();return{x:e?r:null,y:e?null:r}}return null}function ic(e){let{scale:t,fill:n}=e,r=t.options,i=t.getLabels().length,a=r.reverse?t.max:t.min,o=qs(n,t,a),s=[];if(r.grid.circular){let e=t.getPointPositionForValue(0,a);return new $s({x:e.x,y:e.y,radius:t.getDistanceFromCenterForValue(o)})}for(let e=0;e<i;++e)s.push(t.getPointPositionForValue(e,o));return s}function ac(e,t,n){let r=ec(t),{chart:i,index:a,line:o,scale:s,axis:c}=t,l=o.options,u=l.fill,d=l.backgroundColor,{above:f=d,below:p=d}=u||{},m=Pr(i,i.getDatasetMeta(a));r&&o.points.length&&($t(e,n),oc(e,{line:o,target:r,above:f,below:p,area:n,scale:s,axis:c,clip:m}),en(e))}function oc(e,t){let{line:n,target:r,above:i,below:a,area:o,scale:s,clip:c}=t,l=n._loop?`angle`:t.axis;e.save();let u=a;a!==i&&(l===`x`?(sc(e,r,o.top),lc(e,{line:n,target:r,color:i,scale:s,property:l,clip:c}),e.restore(),e.save(),sc(e,r,o.bottom)):l===`y`&&(cc(e,r,o.left),lc(e,{line:n,target:r,color:a,scale:s,property:l,clip:c}),e.restore(),e.save(),cc(e,r,o.right),u=i)),lc(e,{line:n,target:r,color:u,scale:s,property:l,clip:c}),e.restore()}function sc(e,t,n){let{segments:r,points:i}=t,a=!0,o=!1;e.beginPath();for(let s of r){let{start:r,end:c}=s,l=i[r],u=i[zs(r,c,i)];a?(e.moveTo(l.x,l.y),a=!1):(e.lineTo(l.x,n),e.lineTo(l.x,l.y)),o=!!t.pathSegment(e,s,{move:o}),o?e.closePath():e.lineTo(u.x,n)}e.lineTo(t.first().x,n),e.closePath(),e.clip()}function cc(e,t,n){let{segments:r,points:i}=t,a=!0,o=!1;e.beginPath();for(let s of r){let{start:r,end:c}=s,l=i[r],u=i[zs(r,c,i)];a?(e.moveTo(l.x,l.y),a=!1):(e.lineTo(n,l.y),e.lineTo(l.x,l.y)),o=!!t.pathSegment(e,s,{move:o}),o?e.closePath():e.lineTo(n,u.y)}e.lineTo(n,t.first().y),e.closePath(),e.clip()}function lc(e,t){let{line:n,target:r,property:i,color:a,scale:o,clip:s}=t,c=Is(n,r,i);for(let{source:t,target:l,start:u,end:d}of c){let{style:{backgroundColor:c=a}={}}=t,f=r!==!0;e.save(),e.fillStyle=c,uc(e,o,s,f&&Ls(i,u,d)),e.beginPath();let p=!!n.pathSegment(e,t),m;if(f){p?e.closePath():dc(e,r,d,i);let t=!!r.pathSegment(e,l,{move:p,reverse:!0});m=p&&t,m||dc(e,r,u,i)}e.closePath(),e.fill(m?`evenodd`:`nonzero`),e.restore()}}function uc(e,t,n,r){let i=t.chart.chartArea,{property:a,start:o,end:s}=r||{};if(a===`x`||a===`y`){let t,r,c,l;a===`x`?(t=o,r=i.top,c=s,l=i.bottom):(t=i.left,r=o,c=i.right,l=s),e.beginPath(),n&&(t=Math.max(t,n.left),c=Math.min(c,n.right),r=Math.max(r,n.top),l=Math.min(l,n.bottom)),e.rect(t,r,c-t,l-r),e.clip()}}function dc(e,t,n,r){let i=t.interpolate(n,r);i&&e.lineTo(i.x,i.y)}var fc={id:`filler`,afterDatasetsUpdate(e,t,n){let r=(e.data.datasets||[]).length,i=[],a,o,s,c;for(o=0;o<r;++o)a=e.getDatasetMeta(o),s=a.dataset,c=null,s&&s.options&&s instanceof as&&(c={visible:e.isDatasetVisible(o),index:o,fill:Ws(s,o,r),chart:e,axis:a.controller.options.indexAxis,scale:a.vScale,line:s}),a.$filler=c,i.push(c);for(o=0;o<r;++o)c=i[o],c&&c.fill!==!1&&(c.fill=Us(i,o,n.propagate))},beforeDraw(e,t,n){let r=n.drawTime===`beforeDraw`,i=e.getSortedVisibleDatasetMetas(),a=e.chartArea;for(let t=i.length-1;t>=0;--t){let n=i[t].$filler;n&&(n.line.updateControlPoints(a,n.axis),r&&n.fill&&ac(e.ctx,n,a))}},beforeDatasetsDraw(e,t,n){if(n.drawTime!==`beforeDatasetsDraw`)return;let r=e.getSortedVisibleDatasetMetas();for(let t=r.length-1;t>=0;--t){let n=r[t].$filler;Hs(n)&&ac(e.ctx,n,e.chartArea)}},beforeDatasetDraw(e,t,n){let r=t.meta.$filler;Hs(r)&&n.drawTime===`beforeDatasetDraw`&&ac(e.ctx,r,e.chartArea)},defaults:{propagate:!0,drawTime:`beforeDatasetDraw`}},pc=(e,t)=>{let{boxHeight:n=t,boxWidth:r=t}=e;return e.usePointStyle&&(n=Math.min(n,t),r=e.pointStyleWidth||Math.min(r,t)),{boxWidth:r,boxHeight:n,itemHeight:Math.max(t,n)}},mc=(e,t)=>e!==null&&t!==null&&e.datasetIndex===t.datasetIndex&&e.index===t.index,hc=class extends Da{constructor(e){super(),this._added=!1,this.legendHitBoxes=[],this._hoveredItem=null,this.doughnutMode=!1,this.chart=e.chart,this.options=e.options,this.ctx=e.ctx,this.legendItems=void 0,this.columnSizes=void 0,this.lineWidths=void 0,this.maxHeight=void 0,this.maxWidth=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.height=void 0,this.width=void 0,this._margins=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(e,t,n){this.maxWidth=e,this.maxHeight=t,this._margins=n,this.setDimensions(),this.buildLabels(),this.fit()}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=this._margins.left,this.right=this.width):(this.height=this.maxHeight,this.top=this._margins.top,this.bottom=this.height)}buildLabels(){let e=this.options.labels||{},t=F(e.generateLabels,[this.chart],this)||[];e.filter&&(t=t.filter(t=>e.filter(t,this.chart.data))),e.sort&&(t=t.sort((t,n)=>e.sort(t,n,this.chart.data))),this.options.reverse&&t.reverse(),this.legendItems=t}fit(){let{options:e,ctx:t}=this;if(!e.display){this.width=this.height=0;return}let n=e.labels,r=V(n.font),i=r.size,a=this._computeTitleHeight(),{boxWidth:o,itemHeight:s}=pc(n,i),c,l;t.font=r.string,this.isHorizontal()?(c=this.maxWidth,l=this._fitRows(a,i,o,s)+10):(l=this.maxHeight,c=this._fitCols(a,r,o,s)+10),this.width=Math.min(c,e.maxWidth||this.maxWidth),this.height=Math.min(l,e.maxHeight||this.maxHeight)}_fitRows(e,t,n,r){let{ctx:i,maxWidth:a,options:{labels:{padding:o}}}=this,s=this.legendHitBoxes=[],c=this.lineWidths=[0],l=r+o,u=e;i.textAlign=`left`,i.textBaseline=`middle`;let d=-1,f=-l;return this.legendItems.forEach((e,p)=>{let m=n+t/2+i.measureText(e.text).width;(p===0||c[c.length-1]+m+2*o>a)&&(u+=l,c[c.length-(p>0?0:1)]=0,f+=l,d++),s[p]={left:0,top:f,row:d,width:m,height:r},c[c.length-1]+=m+o}),u}_fitCols(e,t,n,r){let{ctx:i,maxHeight:a,options:{labels:{padding:o}}}=this,s=this.legendHitBoxes=[],c=this.columnSizes=[],l=a-e,u=o,d=0,f=0,p=0,m=0;return this.legendItems.forEach((e,a)=>{let{itemWidth:h,itemHeight:g}=gc(n,t,i,e,r);a>0&&f+g+2*o>l&&(u+=d+o,c.push({width:d,height:f}),p+=d+o,m++,d=f=0),s[a]={left:p,top:f,col:m,width:h,height:g},d=Math.max(d,h),f+=g+o}),u+=d,c.push({width:d,height:f}),u}adjustHitBoxes(){if(!this.options.display)return;let e=this._computeTitleHeight(),{legendHitBoxes:t,options:{align:n,labels:{padding:r},rtl:i}}=this,a=_r(i,this.left,this.width);if(this.isHorizontal()){let i=0,o=yt(n,this.left+r,this.right-this.lineWidths[i]);for(let s of t)i!==s.row&&(i=s.row,o=yt(n,this.left+r,this.right-this.lineWidths[i])),s.top+=this.top+e+r,s.left=a.leftForLtr(a.x(o),s.width),o+=s.width+r}else{let i=0,o=yt(n,this.top+e+r,this.bottom-this.columnSizes[i].height);for(let s of t)s.col!==i&&(i=s.col,o=yt(n,this.top+e+r,this.bottom-this.columnSizes[i].height)),s.top=o,s.left+=this.left+r,s.left=a.leftForLtr(a.x(s.left),s.width),o+=s.height+r}}isHorizontal(){return this.options.position===`top`||this.options.position===`bottom`}draw(){if(this.options.display){let e=this.ctx;$t(e,this),this._draw(),en(e)}}_draw(){let{options:e,columnSizes:t,lineWidths:n,ctx:r}=this,{align:i,labels:a}=e,o=B.color,s=_r(e.rtl,this.left,this.width),c=V(a.font),{padding:l}=a,u=c.size,d=u/2,f;this.drawTitle(),r.textAlign=s.textAlign(`left`),r.textBaseline=`middle`,r.lineWidth=.5,r.font=c.string;let{boxWidth:p,boxHeight:m,itemHeight:h}=pc(a,u),g=function(e,t,n){if(isNaN(p)||p<=0||isNaN(m)||m<0)return;r.save();let i=P(n.lineWidth,1);if(r.fillStyle=P(n.fillStyle,o),r.lineCap=P(n.lineCap,`butt`),r.lineDashOffset=P(n.lineDashOffset,0),r.lineJoin=P(n.lineJoin,`miter`),r.lineWidth=i,r.strokeStyle=P(n.strokeStyle,o),r.setLineDash(P(n.lineDash,[])),a.usePointStyle){let o={radius:m*Math.SQRT2/2,pointStyle:n.pointStyle,rotation:n.rotation,borderWidth:i},c=s.xPlus(e,p/2),l=t+d;Zt(r,o,c,l,a.pointStyleWidth&&p)}else{let a=t+Math.max((u-m)/2,0),o=s.leftForLtr(e,p),c=hn(n.borderRadius);r.beginPath(),Object.values(c).some(e=>e!==0)?cn(r,{x:o,y:a,w:p,h:m,radius:c}):r.rect(o,a,p,m),r.fill(),i!==0&&r.stroke()}r.restore()},_=function(e,t,n){sn(r,n.text,e,t+h/2,c,{strikethrough:n.hidden,textAlign:s.textAlign(n.textAlign)})},v=this.isHorizontal(),y=this._computeTitleHeight();f=v?{x:yt(i,this.left+l,this.right-n[0]),y:this.top+l+y,line:0}:{x:this.left+l,y:yt(i,this.top+y+l,this.bottom-t[0].height),line:0},vr(this.ctx,e.textDirection);let b=h+l;this.legendItems.forEach((o,u)=>{r.strokeStyle=o.fontColor,r.fillStyle=o.fontColor;let m=r.measureText(o.text).width,h=s.textAlign(o.textAlign||=a.textAlign),x=p+d+m,S=f.x,C=f.y;s.setWidth(this.width),v?u>0&&S+x+l>this.right&&(C=f.y+=b,f.line++,S=f.x=yt(i,this.left+l,this.right-n[f.line])):u>0&&C+b>this.bottom&&(S=f.x=S+t[f.line].width+l,f.line++,C=f.y=yt(i,this.top+y+l,this.bottom-t[f.line].height));let w=s.x(S);if(g(w,C,o),S=bt(h,S+p+d,v?S+x:this.right,e.rtl),_(s.x(S),C,o),v)f.x+=x+l;else if(typeof o.text!=`string`){let e=c.lineHeight;f.y+=yc(o,e)+l}else f.y+=b}),yr(this.ctx,e.textDirection)}drawTitle(){let e=this.options,t=e.title,n=V(t.font),r=gn(t.padding);if(!t.display)return;let i=_r(e.rtl,this.left,this.width),a=this.ctx,o=t.position,s=n.size/2,c=r.top+s,l,u=this.left,d=this.width;if(this.isHorizontal())d=Math.max(...this.lineWidths),l=this.top+c,u=yt(e.align,u,this.right-d);else{let t=this.columnSizes.reduce((e,t)=>Math.max(e,t.height),0);l=c+yt(e.align,this.top,this.bottom-t-e.labels.padding-this._computeTitleHeight())}let f=yt(o,u,u+d);a.textAlign=i.textAlign(vt(o)),a.textBaseline=`middle`,a.strokeStyle=t.color,a.fillStyle=t.color,a.font=n.string,sn(a,t.text,f,l,n)}_computeTitleHeight(){let e=this.options.title,t=V(e.font),n=gn(e.padding);return e.display?t.lineHeight+n.height:0}_getLegendItemAt(e,t){let n,r,i;if(ot(e,this.left,this.right)&&ot(t,this.top,this.bottom)){for(i=this.legendHitBoxes,n=0;n<i.length;++n)if(r=i[n],ot(e,r.left,r.left+r.width)&&ot(t,r.top,r.top+r.height))return this.legendItems[n]}return null}handleEvent(e){let t=this.options;if(!bc(e.type,t))return;let n=this._getLegendItemAt(e.x,e.y);if(e.type===`mousemove`||e.type===`mouseout`){let r=this._hoveredItem,i=mc(r,n);r&&!i&&F(t.onLeave,[e,r,this],this),this._hoveredItem=n,n&&!i&&F(t.onHover,[e,n,this],this)}else n&&F(t.onClick,[e,n,this],this)}};function gc(e,t,n,r,i){return{itemWidth:_c(r,e,t,n),itemHeight:vc(i,r,t.lineHeight)}}function _c(e,t,n,r){let i=e.text;return i&&typeof i!=`string`&&(i=i.reduce((e,t)=>e.length>t.length?e:t)),t+n.size/2+r.measureText(i).width}function vc(e,t,n){let r=e;return typeof t.text!=`string`&&(r=yc(t,n)),r}function yc(e,t){return t*(e.text?e.text.length:0)}function bc(e,t){return!!((e===`mousemove`||e===`mouseout`)&&(t.onHover||t.onLeave)||t.onClick&&(e===`click`||e===`mouseup`))}var xc={id:`legend`,_element:hc,start(e,t,n){let r=e.legend=new hc({ctx:e.ctx,options:n,chart:e});ra.configure(e,r,n),ra.addBox(e,r)},stop(e){ra.removeBox(e,e.legend),delete e.legend},beforeUpdate(e,t,n){let r=e.legend;ra.configure(e,r,n),r.options=n},afterUpdate(e){let t=e.legend;t.buildLabels(),t.adjustHitBoxes()},afterEvent(e,t){t.replay||e.legend.handleEvent(t.event)},defaults:{display:!0,position:`top`,align:`center`,fullSize:!0,reverse:!1,weight:1e3,onClick(e,t,n){let r=t.datasetIndex,i=n.chart;i.isDatasetVisible(r)?(i.hide(r),t.hidden=!0):(i.show(r),t.hidden=!1)},onHover:null,onLeave:null,labels:{color:e=>e.chart.options.color,boxWidth:40,padding:10,generateLabels(e){let t=e.data.datasets,{labels:{usePointStyle:n,pointStyle:r,textAlign:i,color:a,useBorderRadius:o,borderRadius:s}}=e.legend.options;return e._getSortedDatasetMetas().map(e=>{let c=e.controller.getStyle(n?0:void 0),l=gn(c.borderWidth);return{text:t[e.index].label,fillStyle:c.backgroundColor,fontColor:a,hidden:!e.visible,lineCap:c.borderCapStyle,lineDash:c.borderDash,lineDashOffset:c.borderDashOffset,lineJoin:c.borderJoinStyle,lineWidth:(l.width+l.height)/4,strokeStyle:c.borderColor,pointStyle:r||c.pointStyle,rotation:c.rotation,textAlign:i||c.textAlign,borderRadius:o&&(s||c.borderRadius),datasetIndex:e.index}},this)}},title:{color:e=>e.chart.options.color,display:!1,position:`center`,text:``}},descriptors:{_scriptable:e=>!e.startsWith(`on`),labels:{_scriptable:e=>![`generateLabels`,`filter`,`sort`].includes(e)}}},Sc=class extends Da{constructor(e){super(),this.chart=e.chart,this.options=e.options,this.ctx=e.ctx,this._padding=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(e,t){let n=this.options;if(this.left=0,this.top=0,!n.display){this.width=this.height=this.right=this.bottom=0;return}this.width=this.right=e,this.height=this.bottom=t;let r=j(n.text)?n.text.length:1;this._padding=gn(n.padding);let i=r*V(n.font).lineHeight+this._padding.height;this.isHorizontal()?this.height=i:this.width=i}isHorizontal(){let e=this.options.position;return e===`top`||e===`bottom`}_drawArgs(e){let{top:t,left:n,bottom:r,right:i,options:a}=this,o=a.align,s=0,c,l,u;return this.isHorizontal()?(l=yt(o,n,i),u=t+e,c=i-n):(a.position===`left`?(l=n+e,u=yt(o,r,t),s=L*-.5):(l=i-e,u=yt(o,t,r),s=L*.5),c=r-t),{titleX:l,titleY:u,maxWidth:c,rotation:s}}draw(){let e=this.ctx,t=this.options;if(!t.display)return;let n=V(t.font),r=n.lineHeight/2+this._padding.top,{titleX:i,titleY:a,maxWidth:o,rotation:s}=this._drawArgs(r);sn(e,t.text,0,0,n,{color:t.color,maxWidth:o,rotation:s,textAlign:vt(t.align),textBaseline:`middle`,translation:[i,a]})}};function Cc(e,t){let n=new Sc({ctx:e.ctx,options:t,chart:e});ra.configure(e,n,t),ra.addBox(e,n),e.titleBlock=n}var wc={id:`title`,_element:Sc,start(e,t,n){Cc(e,n)},stop(e){let t=e.titleBlock;ra.removeBox(e,t),delete e.titleBlock},beforeUpdate(e,t,n){let r=e.titleBlock;ra.configure(e,r,n),r.options=n},defaults:{align:`center`,display:!1,font:{weight:`bold`},fullSize:!0,padding:10,position:`top`,text:``,weight:2e3},defaultRoutes:{color:`color`},descriptors:{_scriptable:!0,_indexable:!1}},Tc=new WeakMap,Ec={id:`subtitle`,start(e,t,n){let r=new Sc({ctx:e.ctx,options:n,chart:e});ra.configure(e,r,n),ra.addBox(e,r),Tc.set(e,r)},stop(e){ra.removeBox(e,Tc.get(e)),Tc.delete(e)},beforeUpdate(e,t,n){let r=Tc.get(e);ra.configure(e,r,n),r.options=n},defaults:{align:`center`,display:!1,font:{weight:`normal`},fullSize:!0,padding:0,position:`top`,text:``,weight:1500},defaultRoutes:{color:`color`},descriptors:{_scriptable:!0,_indexable:!1}},Dc={average(e){if(!e.length)return!1;let t,n,r=new Set,i=0,a=0;for(t=0,n=e.length;t<n;++t){let n=e[t].element;if(n&&n.hasValue()){let e=n.tooltipPosition();r.add(e.x),i+=e.y,++a}}return a===0||r.size===0?!1:{x:[...r].reduce((e,t)=>e+t)/r.size,y:i/a}},nearest(e,t){if(!e.length)return!1;let n=t.x,r=t.y,i=1/0,a,o,s;for(a=0,o=e.length;a<o;++a){let n=e[a].element;if(n&&n.hasValue()){let e=et(t,n.getCenterPoint());e<i&&(i=e,s=n)}}if(s){let e=s.tooltipPosition();n=e.x,r=e.y}return{x:n,y:r}}};function Oc(e,t){return t&&(j(t)?Array.prototype.push.apply(e,t):e.push(t)),e}function kc(e){return(typeof e==`string`||e instanceof String)&&e.indexOf(`
`)>-1?e.split(`
`):e}function Ac(e,t){let{element:n,datasetIndex:r,index:i}=t,a=e.getDatasetMeta(r).controller,{label:o,value:s}=a.getLabelAndValue(i);return{chart:e,label:o,parsed:a.getParsed(i),raw:e.data.datasets[r].data[i],formattedValue:s,dataset:a.getDataset(),dataIndex:i,datasetIndex:r,element:n}}function jc(e,t){let n=e.chart.ctx,{body:r,footer:i,title:a}=e,{boxWidth:o,boxHeight:s}=t,c=V(t.bodyFont),l=V(t.titleFont),u=V(t.footerFont),d=a.length,f=i.length,p=r.length,m=gn(t.padding),h=m.height,g=0,_=r.reduce((e,t)=>e+t.before.length+t.lines.length+t.after.length,0);if(_+=e.beforeBody.length+e.afterBody.length,d&&(h+=d*l.lineHeight+(d-1)*t.titleSpacing+t.titleMarginBottom),_){let e=t.displayColors?Math.max(s,c.lineHeight):c.lineHeight;h+=p*e+(_-p)*c.lineHeight+(_-1)*t.bodySpacing}f&&(h+=t.footerMarginTop+f*u.lineHeight+(f-1)*t.footerSpacing);let v=0,y=function(e){g=Math.max(g,n.measureText(e).width+v)};return n.save(),n.font=l.string,I(e.title,y),n.font=c.string,I(e.beforeBody.concat(e.afterBody),y),v=t.displayColors?o+2+t.boxPadding:0,I(r,e=>{I(e.before,y),I(e.lines,y),I(e.after,y)}),v=0,n.font=u.string,I(e.footer,y),n.restore(),g+=m.width,{width:g,height:h}}function Mc(e,t){let{y:n,height:r}=t;return n<r/2?`top`:n>e.height-r/2?`bottom`:`center`}function Nc(e,t,n,r){let{x:i,width:a}=r,o=n.caretSize+n.caretPadding;if(e===`left`&&i+a+o>t.width||e===`right`&&i-a-o<0)return!0}function Pc(e,t,n,r){let{x:i,width:a}=n,{width:o,chartArea:{left:s,right:c}}=e,l=`center`;return r===`center`?l=i<=(s+c)/2?`left`:`right`:i<=a/2?l=`left`:i>=o-a/2&&(l=`right`),Nc(l,e,t,n)&&(l=`center`),l}function Fc(e,t,n){let r=n.yAlign||t.yAlign||Mc(e,n);return{xAlign:n.xAlign||t.xAlign||Pc(e,t,n,r),yAlign:r}}function Ic(e,t){let{x:n,width:r}=e;return t===`right`?n-=r:t===`center`&&(n-=r/2),n}function Lc(e,t,n){let{y:r,height:i}=e;return t===`top`?r+=n:r-=t===`bottom`?i+n:i/2,r}function Rc(e,t,n,r){let{caretSize:i,caretPadding:a,cornerRadius:o}=e,{xAlign:s,yAlign:c}=n,l=i+a,{topLeft:u,topRight:d,bottomLeft:f,bottomRight:p}=hn(o),m=Ic(t,s),h=Lc(t,c,l);return c===`center`?s===`left`?m+=l:s===`right`&&(m-=l):s===`left`?m-=Math.max(u,f)+i:s===`right`&&(m+=Math.max(d,p)+i),{x:it(m,0,r.width-t.width),y:it(h,0,r.height-t.height)}}function zc(e,t,n){let r=gn(n.padding);return t===`center`?e.x+e.width/2:t===`right`?e.x+e.width-r.right:e.x+r.left}function Bc(e){return Oc([],kc(e))}function Vc(e,t,n){return yn(e,{tooltip:t,tooltipItems:n,type:`tooltip`})}function Hc(e,t){let n=t&&t.dataset&&t.dataset.tooltip&&t.dataset.tooltip.callbacks;return n?e.override(n):e}var Uc={beforeTitle:he,title(e){if(e.length>0){let t=e[0],n=t.chart.data.labels,r=n?n.length:0;if(this&&this.options&&this.options.mode===`dataset`)return t.dataset.label||``;if(t.label)return t.label;if(r>0&&t.dataIndex<r)return n[t.dataIndex]}return``},afterTitle:he,beforeBody:he,beforeLabel:he,label(e){if(this&&this.options&&this.options.mode===`dataset`)return e.label+`: `+e.formattedValue||e.formattedValue;let t=e.dataset.label||``;t&&(t+=`: `);let n=e.formattedValue;return A(n)||(t+=n),t},labelColor(e){let t=e.chart.getDatasetMeta(e.datasetIndex).controller.getStyle(e.dataIndex);return{borderColor:t.borderColor,backgroundColor:t.backgroundColor,borderWidth:t.borderWidth,borderDash:t.borderDash,borderDashOffset:t.borderDashOffset,borderRadius:0}},labelTextColor(){return this.options.bodyColor},labelPointStyle(e){let t=e.chart.getDatasetMeta(e.datasetIndex).controller.getStyle(e.dataIndex);return{pointStyle:t.pointStyle,rotation:t.rotation}},afterLabel:he,afterBody:he,beforeFooter:he,footer:he,afterFooter:he};function Wc(e,t,n,r){let i=e[t].call(n,r);return i===void 0?Uc[t].call(n,r):i}var Gc=class extends Da{static positioners=Dc;constructor(e){super(),this.opacity=0,this._active=[],this._eventPosition=void 0,this._size=void 0,this._cachedAnimations=void 0,this._tooltipItems=[],this.$animations=void 0,this.$context=void 0,this.chart=e.chart,this.options=e.options,this.dataPoints=void 0,this.title=void 0,this.beforeBody=void 0,this.body=void 0,this.afterBody=void 0,this.footer=void 0,this.xAlign=void 0,this.yAlign=void 0,this.x=void 0,this.y=void 0,this.height=void 0,this.width=void 0,this.caretX=void 0,this.caretY=void 0,this.labelColors=void 0,this.labelPointStyles=void 0,this.labelTextColors=void 0}initialize(e){this.options=e,this._cachedAnimations=void 0,this.$context=void 0}_resolveAnimations(){let e=this._cachedAnimations;if(e)return e;let t=this.chart,n=this.options.setContext(this.getContext()),r=n.enabled&&t.options.animation&&n.animations,i=new zr(this.chart,r);return r._cacheable&&(this._cachedAnimations=Object.freeze(i)),i}getContext(){return this.$context||=Vc(this.chart.getContext(),this,this._tooltipItems)}getTitle(e,t){let{callbacks:n}=t,r=Wc(n,`beforeTitle`,this,e),i=Wc(n,`title`,this,e),a=Wc(n,`afterTitle`,this,e),o=[];return o=Oc(o,kc(r)),o=Oc(o,kc(i)),o=Oc(o,kc(a)),o}getBeforeBody(e,t){return Bc(Wc(t.callbacks,`beforeBody`,this,e))}getBody(e,t){let{callbacks:n}=t,r=[];return I(e,e=>{let t={before:[],lines:[],after:[]},i=Hc(n,e);Oc(t.before,kc(Wc(i,`beforeLabel`,this,e))),Oc(t.lines,Wc(i,`label`,this,e)),Oc(t.after,kc(Wc(i,`afterLabel`,this,e))),r.push(t)}),r}getAfterBody(e,t){return Bc(Wc(t.callbacks,`afterBody`,this,e))}getFooter(e,t){let{callbacks:n}=t,r=Wc(n,`beforeFooter`,this,e),i=Wc(n,`footer`,this,e),a=Wc(n,`afterFooter`,this,e),o=[];return o=Oc(o,kc(r)),o=Oc(o,kc(i)),o=Oc(o,kc(a)),o}_createItems(e){let t=this._active,n=this.chart.data,r=[],i=[],a=[],o=[],s,c;for(s=0,c=t.length;s<c;++s)o.push(Ac(this.chart,t[s]));return e.filter&&(o=o.filter((t,r,i)=>e.filter(t,r,i,n))),e.itemSort&&(o=o.sort((t,r)=>e.itemSort(t,r,n))),I(o,t=>{let n=Hc(e.callbacks,t);r.push(Wc(n,`labelColor`,this,t)),i.push(Wc(n,`labelPointStyle`,this,t)),a.push(Wc(n,`labelTextColor`,this,t))}),this.labelColors=r,this.labelPointStyles=i,this.labelTextColors=a,this.dataPoints=o,o}update(e,t){let n=this.options.setContext(this.getContext()),r=this._active,i,a=[];if(!r.length)this.opacity!==0&&(i={opacity:0});else{let e=Dc[n.position].call(this,r,this._eventPosition);a=this._createItems(n),this.title=this.getTitle(a,n),this.beforeBody=this.getBeforeBody(a,n),this.body=this.getBody(a,n),this.afterBody=this.getAfterBody(a,n),this.footer=this.getFooter(a,n);let t=this._size=jc(this,n),o=Object.assign({},e,t),s=Fc(this.chart,n,o),c=Rc(n,o,s,this.chart);this.xAlign=s.xAlign,this.yAlign=s.yAlign,i={opacity:1,x:c.x,y:c.y,width:t.width,height:t.height,caretX:e.x,caretY:e.y}}this._tooltipItems=a,this.$context=void 0,i&&this._resolveAnimations().update(this,i),e&&n.external&&n.external.call(this,{chart:this.chart,tooltip:this,replay:t})}drawCaret(e,t,n,r){let i=this.getCaretPosition(e,n,r);t.lineTo(i.x1,i.y1),t.lineTo(i.x2,i.y2),t.lineTo(i.x3,i.y3)}getCaretPosition(e,t,n){let{xAlign:r,yAlign:i}=this,{caretSize:a,cornerRadius:o}=n,{topLeft:s,topRight:c,bottomLeft:l,bottomRight:u}=hn(o),{x:d,y:f}=e,{width:p,height:m}=t,h,g,_,v,y,b;return i===`center`?(y=f+m/2,r===`left`?(h=d,g=h-a,v=y+a,b=y-a):(h=d+p,g=h+a,v=y-a,b=y+a),_=h):(g=r===`left`?d+Math.max(s,l)+a:r===`right`?d+p-Math.max(c,u)-a:this.caretX,i===`top`?(v=f,y=v-a,h=g-a,_=g+a):(v=f+m,y=v+a,h=g+a,_=g-a),b=v),{x1:h,x2:g,x3:_,y1:v,y2:y,y3:b}}drawTitle(e,t,n){let r=this.title,i=r.length,a,o,s;if(i){let c=_r(n.rtl,this.x,this.width);for(e.x=zc(this,n.titleAlign,n),t.textAlign=c.textAlign(n.titleAlign),t.textBaseline=`middle`,a=V(n.titleFont),o=n.titleSpacing,t.fillStyle=n.titleColor,t.font=a.string,s=0;s<i;++s)t.fillText(r[s],c.x(e.x),e.y+a.lineHeight/2),e.y+=a.lineHeight+o,s+1===i&&(e.y+=n.titleMarginBottom-o)}}_drawColorBox(e,t,n,r,i){let a=this.labelColors[n],o=this.labelPointStyles[n],{boxHeight:s,boxWidth:c}=i,l=V(i.bodyFont),u=zc(this,`left`,i),d=r.x(u),f=s<l.lineHeight?(l.lineHeight-s)/2:0,p=t.y+f;if(i.usePointStyle){let t={radius:Math.min(c,s)/2,pointStyle:o.pointStyle,rotation:o.rotation,borderWidth:1},n=r.leftForLtr(d,c)+c/2,l=p+s/2;e.strokeStyle=i.multiKeyBackground,e.fillStyle=i.multiKeyBackground,Xt(e,t,n,l),e.strokeStyle=a.borderColor,e.fillStyle=a.backgroundColor,Xt(e,t,n,l)}else{e.lineWidth=M(a.borderWidth)?Math.max(...Object.values(a.borderWidth)):a.borderWidth||1,e.strokeStyle=a.borderColor,e.setLineDash(a.borderDash||[]),e.lineDashOffset=a.borderDashOffset||0;let t=r.leftForLtr(d,c),n=r.leftForLtr(r.xPlus(d,1),c-2),o=hn(a.borderRadius);Object.values(o).some(e=>e!==0)?(e.beginPath(),e.fillStyle=i.multiKeyBackground,cn(e,{x:t,y:p,w:c,h:s,radius:o}),e.fill(),e.stroke(),e.fillStyle=a.backgroundColor,e.beginPath(),cn(e,{x:n,y:p+1,w:c-2,h:s-2,radius:o}),e.fill()):(e.fillStyle=i.multiKeyBackground,e.fillRect(t,p,c,s),e.strokeRect(t,p,c,s),e.fillStyle=a.backgroundColor,e.fillRect(n,p+1,c-2,s-2))}e.fillStyle=this.labelTextColors[n]}drawBody(e,t,n){let{body:r}=this,{bodySpacing:i,bodyAlign:a,displayColors:o,boxHeight:s,boxWidth:c,boxPadding:l}=n,u=V(n.bodyFont),d=u.lineHeight,f=0,p=_r(n.rtl,this.x,this.width),m=function(n){t.fillText(n,p.x(e.x+f),e.y+d/2),e.y+=d+i},h=p.textAlign(a),g,_,v,y,b,x,S;for(t.textAlign=a,t.textBaseline=`middle`,t.font=u.string,e.x=zc(this,h,n),t.fillStyle=n.bodyColor,I(this.beforeBody,m),f=o&&h!==`right`?a===`center`?c/2+l:c+2+l:0,y=0,x=r.length;y<x;++y){for(g=r[y],_=this.labelTextColors[y],t.fillStyle=_,I(g.before,m),v=g.lines,o&&v.length&&(this._drawColorBox(t,e,y,p,n),d=Math.max(u.lineHeight,s)),b=0,S=v.length;b<S;++b)m(v[b]),d=u.lineHeight;I(g.after,m)}f=0,d=u.lineHeight,I(this.afterBody,m),e.y-=i}drawFooter(e,t,n){let r=this.footer,i=r.length,a,o;if(i){let s=_r(n.rtl,this.x,this.width);for(e.x=zc(this,n.footerAlign,n),e.y+=n.footerMarginTop,t.textAlign=s.textAlign(n.footerAlign),t.textBaseline=`middle`,a=V(n.footerFont),t.fillStyle=n.footerColor,t.font=a.string,o=0;o<i;++o)t.fillText(r[o],s.x(e.x),e.y+a.lineHeight/2),e.y+=a.lineHeight+n.footerSpacing}}drawBackground(e,t,n,r){let{xAlign:i,yAlign:a}=this,{x:o,y:s}=e,{width:c,height:l}=n,{topLeft:u,topRight:d,bottomLeft:f,bottomRight:p}=hn(r.cornerRadius);t.fillStyle=r.backgroundColor,t.strokeStyle=r.borderColor,t.lineWidth=r.borderWidth,t.beginPath(),t.moveTo(o+u,s),a===`top`&&this.drawCaret(e,t,n,r),t.lineTo(o+c-d,s),t.quadraticCurveTo(o+c,s,o+c,s+d),a===`center`&&i===`right`&&this.drawCaret(e,t,n,r),t.lineTo(o+c,s+l-p),t.quadraticCurveTo(o+c,s+l,o+c-p,s+l),a===`bottom`&&this.drawCaret(e,t,n,r),t.lineTo(o+f,s+l),t.quadraticCurveTo(o,s+l,o,s+l-f),a===`center`&&i===`left`&&this.drawCaret(e,t,n,r),t.lineTo(o,s+u),t.quadraticCurveTo(o,s,o+u,s),t.closePath(),t.fill(),r.borderWidth>0&&t.stroke()}_updateAnimationTarget(e){let t=this.chart,n=this.$animations,r=n&&n.x,i=n&&n.y;if(r||i){let n=Dc[e.position].call(this,this._active,this._eventPosition);if(!n)return;let a=this._size=jc(this,e),o=Object.assign({},n,this._size),s=Fc(t,e,o),c=Rc(e,o,s,t);(r._to!==c.x||i._to!==c.y)&&(this.xAlign=s.xAlign,this.yAlign=s.yAlign,this.width=a.width,this.height=a.height,this.caretX=n.x,this.caretY=n.y,this._resolveAnimations().update(this,c))}}_willRender(){return!!this.opacity}draw(e){let t=this.options.setContext(this.getContext()),n=this.opacity;if(!n)return;this._updateAnimationTarget(t);let r={width:this.width,height:this.height},i={x:this.x,y:this.y};n=Math.abs(n)<.001?0:n;let a=gn(t.padding),o=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;t.enabled&&o&&(e.save(),e.globalAlpha=n,this.drawBackground(i,e,r,t),vr(e,t.textDirection),i.y+=a.top,this.drawTitle(i,e,t),this.drawBody(i,e,t),this.drawFooter(i,e,t),yr(e,t.textDirection),e.restore())}getActiveElements(){return this._active||[]}setActiveElements(e,t){let n=this._active,r=e.map(({datasetIndex:e,index:t})=>{let n=this.chart.getDatasetMeta(e);if(!n)throw Error(`Cannot find a dataset at index `+e);return{datasetIndex:e,element:n.data[t],index:t}}),i=!be(n,r),a=this._positionChanged(r,t);(i||a)&&(this._active=r,this._eventPosition=t,this._ignoreReplayEvents=!0,this.update(!0))}handleEvent(e,t,n=!0){if(t&&this._ignoreReplayEvents)return!1;this._ignoreReplayEvents=!1;let r=this.options,i=this._active||[],a=this._getActiveElements(e,i,t,n),o=this._positionChanged(a,e),s=t||!be(a,i)||o;return s&&(this._active=a,(r.enabled||r.external)&&(this._eventPosition={x:e.x,y:e.y},this.update(!0,t))),s}_getActiveElements(e,t,n,r){let i=this.options;if(e.type===`mouseout`)return[];if(!r)return t.filter(e=>this.chart.data.datasets[e.datasetIndex]&&this.chart.getDatasetMeta(e.datasetIndex).controller.getParsed(e.index)!==void 0);let a=this.chart.getElementsAtEventForMode(e,i.mode,i,n);return i.reverse&&a.reverse(),a}_positionChanged(e,t){let{caretX:n,caretY:r,options:i}=this,a=Dc[i.position].call(this,e,t);return a!==!1&&(n!==a.x||r!==a.y)}},Kc=Object.freeze({__proto__:null,Colors:ks,Decimation:Fs,Filler:fc,Legend:xc,SubTitle:Ec,Title:wc,Tooltip:{id:`tooltip`,_element:Gc,positioners:Dc,afterInit(e,t,n){n&&(e.tooltip=new Gc({chart:e,options:n}))},beforeUpdate(e,t,n){e.tooltip&&e.tooltip.initialize(n)},reset(e,t,n){e.tooltip&&e.tooltip.initialize(n)},afterDraw(e){let t=e.tooltip;if(t&&t._willRender()){let n={tooltip:t};if(e.notifyPlugins(`beforeTooltipDraw`,{...n,cancelable:!0})===!1)return;t.draw(e.ctx),e.notifyPlugins(`afterTooltipDraw`,n)}},afterEvent(e,t){if(e.tooltip){let n=t.replay;e.tooltip.handleEvent(t.event,n,t.inChartArea)&&(t.changed=!0)}},defaults:{enabled:!0,external:null,position:`average`,backgroundColor:`rgba(0,0,0,0.8)`,titleColor:`#fff`,titleFont:{weight:`bold`},titleSpacing:2,titleMarginBottom:6,titleAlign:`left`,bodyColor:`#fff`,bodySpacing:2,bodyFont:{},bodyAlign:`left`,footerColor:`#fff`,footerSpacing:2,footerMarginTop:6,footerFont:{weight:`bold`},footerAlign:`left`,padding:6,caretPadding:2,caretSize:5,cornerRadius:6,boxHeight:(e,t)=>t.bodyFont.size,boxWidth:(e,t)=>t.bodyFont.size,multiKeyBackground:`#fff`,displayColors:!0,boxPadding:0,borderColor:`rgba(0,0,0,0)`,borderWidth:0,animation:{duration:400,easing:`easeOutQuart`},animations:{numbers:{type:`number`,properties:[`x`,`y`,`width`,`height`,`caretX`,`caretY`]},opacity:{easing:`linear`,duration:200}},callbacks:Uc},defaultRoutes:{bodyFont:`font`,footerFont:`font`,titleFont:`font`},descriptors:{_scriptable:e=>e!==`filter`&&e!==`itemSort`&&e!==`external`,_indexable:!1,callbacks:{_scriptable:!1,_indexable:!1},animation:{_fallback:!1},animations:{_fallback:`animation`}},additionalOptionScopes:[`interaction`]}}),qc=(e,t,n,r)=>(typeof t==`string`?(n=e.push(t)-1,r.unshift({index:n,label:t})):isNaN(t)&&(n=null),n);function Jc(e,t,n,r){let i=e.indexOf(t);return i===-1?qc(e,t,n,r):i===e.lastIndexOf(t)?i:n}var Yc=(e,t)=>e===null?null:it(Math.round(e),0,t);function Xc(e){let t=this.getLabels();return e>=0&&e<t.length?t[e]:e}var Zc=class extends qa{static id=`category`;static defaults={ticks:{callback:Xc}};constructor(e){super(e),this._startValue=void 0,this._valueRange=0,this._addedLabels=[]}init(e){let t=this._addedLabels;if(t.length){let e=this.getLabels();for(let{index:n,label:r}of t)e[n]===r&&e.splice(n,1);this._addedLabels=[]}super.init(e)}parse(e,t){if(A(e))return null;let n=this.getLabels();return t=isFinite(t)&&n[t]===e?t:Jc(n,e,P(t,e),this._addedLabels),Yc(t,n.length-1)}determineDataLimits(){let{minDefined:e,maxDefined:t}=this.getUserBounds(),{min:n,max:r}=this.getMinMax(!0);this.options.bounds===`ticks`&&(e||(n=0),t||(r=this.getLabels().length-1)),this.min=n,this.max=r}buildTicks(){let e=this.min,t=this.max,n=this.options.offset,r=[],i=this.getLabels();i=e===0&&t===i.length-1?i:i.slice(e,t+1),this._valueRange=Math.max(i.length-+!n,1),this._startValue=this.min-(n?.5:0);for(let n=e;n<=t;n++)r.push({value:n});return r}getLabelForValue(e){return Xc.call(this,e)}configure(){super.configure(),this.isHorizontal()||(this._reversePixels=!this._reversePixels)}getPixelForValue(e){return typeof e!=`number`&&(e=this.parse(e)),e===null?NaN:this.getPixelForDecimal((e-this._startValue)/this._valueRange)}getPixelForTick(e){let t=this.ticks;return e<0||e>t.length-1?null:this.getPixelForValue(t[e].value)}getValueForPixel(e){return Math.round(this._startValue+this.getDecimalForPixel(e)*this._valueRange)}getBasePixel(){return this.bottom}};function Qc(e,t){let n=[],{bounds:r,step:i,min:a,max:o,precision:s,count:c,maxTicks:l,maxDigits:u,includeBounds:d}=e,f=i||1,p=l-1,{min:m,max:h}=t,g=!A(a),_=!A(o),v=!A(c),y=(h-m)/(u+1),b=We((h-m)/p/f)*f,x,S,C,w;if(b<1e-14&&!g&&!_)return[{value:m},{value:h}];w=Math.ceil(h/b)-Math.floor(m/b),w>p&&(b=We(w*b/p/f)*f),A(s)||(x=10**s,b=Math.ceil(b*x)/x),r===`ticks`?(S=Math.floor(m/b)*b,C=Math.ceil(h/b)*b):(S=m,C=h),g&&_&&i&&Je((o-a)/i,b/1e3)?(w=Math.round(Math.min((o-a)/b,l)),b=(o-a)/w,S=a,C=o):v?(S=g?a:S,C=_?o:C,w=c-1,b=(C-S)/w):(w=(C-S)/b,w=Ue(w,Math.round(w),b/1e3)?Math.round(w):Math.ceil(w));let T=Math.max(Qe(b),Qe(S));x=10**(A(s)?T:s),S=Math.round(S*x)/x,C=Math.round(C*x)/x;let E=0;for(g&&(d&&S!==a?(n.push({value:a}),S<a&&E++,Ue(Math.round((S+E*b)*x)/x,a,$c(a,y,e))&&E++):S<a&&E++);E<w;++E){let e=Math.round((S+E*b)*x)/x;if(_&&e>o)break;n.push({value:e})}return _&&d&&C!==o?n.length&&Ue(n[n.length-1].value,o,$c(o,y,e))?n[n.length-1].value=o:n.push({value:o}):(!_||C===o)&&n.push({value:C}),n}function $c(e,t,{horizontal:n,minRotation:r}){let i=Xe(r),a=(n?Math.sin(i):Math.cos(i))||.001,o=.75*t*(``+e).length;return Math.min(t/a,o)}var el=class extends qa{constructor(e){super(e),this.start=void 0,this.end=void 0,this._startValue=void 0,this._endValue=void 0,this._valueRange=0}parse(e,t){return A(e)||(typeof e==`number`||e instanceof Number)&&!isFinite(+e)?null:+e}handleTickRangeOptions(){let{beginAtZero:e}=this.options,{minDefined:t,maxDefined:n}=this.getUserBounds(),{min:r,max:i}=this,a=e=>r=t?r:e,o=e=>i=n?i:e;if(e){let e=He(r),t=He(i);e<0&&t<0?o(0):e>0&&t>0&&a(0)}if(r===i){let t=i===0?1:Math.abs(i*.05);o(i+t),e||a(r-t)}this.min=r,this.max=i}getTickLimit(){let{maxTicksLimit:e,stepSize:t}=this.options.ticks,n;return t?(n=Math.ceil(this.max/t)-Math.floor(this.min/t)+1,n>1e3&&(console.warn(`scales.${this.id}.ticks.stepSize: ${t} would result generating up to ${n} ticks. Limiting to 1000.`),n=1e3)):(n=this.computeTickLimit(),e||=11),e&&(n=Math.min(e,n)),n}computeTickLimit(){return 1/0}buildTicks(){let e=this.options,t=e.ticks,n=this.getTickLimit();n=Math.max(2,n);let r=Qc({maxTicks:n,bounds:e.bounds,min:e.min,max:e.max,precision:t.precision,step:t.stepSize,count:t.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:t.minRotation||0,includeBounds:t.includeBounds!==!1},this._range||this);return e.bounds===`ticks`&&Ye(r,this,`value`),e.reverse?(r.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),r}configure(){let e=this.ticks,t=this.min,n=this.max;if(super.configure(),this.options.offset&&e.length){let r=(n-t)/Math.max(e.length-1,1)/2;t-=r,n+=r}this._startValue=t,this._endValue=n,this._valueRange=n-t}getLabelForValue(e){return It(e,this.chart.options.locale,this.options.ticks.format)}},tl=class extends el{static id=`linear`;static defaults={ticks:{callback:zt.formatters.numeric}};determineDataLimits(){let{min:e,max:t}=this.getMinMax(!0);this.min=N(e)?e:0,this.max=N(t)?t:1,this.handleTickRangeOptions()}computeTickLimit(){let e=this.isHorizontal(),t=e?this.width:this.height,n=Xe(this.options.ticks.minRotation),r=(e?Math.sin(n):Math.cos(n))||.001,i=this._resolveTickFontOptions(0);return Math.ceil(t/Math.min(40,i.lineHeight/r))}getPixelForValue(e){return e===null?NaN:this.getPixelForDecimal((e-this._startValue)/this._valueRange)}getValueForPixel(e){return this._startValue+this.getDecimalForPixel(e)*this._valueRange}},nl=e=>Math.floor(Ve(e)),rl=(e,t)=>10**(nl(e)+t);function il(e){return e/10**nl(e)==1}function al(e,t,n){let r=10**n,i=Math.floor(e/r);return Math.ceil(t/r)-i}function ol(e,t){let n=nl(t-e);for(;al(e,t,n)>10;)n++;for(;al(e,t,n)<10;)n--;return Math.min(n,nl(e))}function sl(e,{min:t,max:n}){t=_e(e.min,t);let r=[],i=nl(t),a=ol(t,n),o=a<0?10**Math.abs(a):1,s=10**a,c=i>a?10**i:0,l=Math.round((t-c)*o)/o,u=Math.floor((t-c)/s/10)*s*10,d=Math.floor((l-u)/10**a),f=_e(e.min,Math.round((c+u+d*10**a)*o)/o);for(;f<n;)r.push({value:f,major:il(f),significand:d}),d>=10?d=d<15?15:20:d++,d>=20&&(a++,d=2,o=a>=0?1:o),f=Math.round((c+u+d*10**a)*o)/o;let p=_e(e.max,f);return r.push({value:p,major:il(p),significand:d}),r}var cl=class extends qa{static id=`logarithmic`;static defaults={ticks:{callback:zt.formatters.logarithmic,major:{enabled:!0}}};constructor(e){super(e),this.start=void 0,this.end=void 0,this._startValue=void 0,this._valueRange=0}parse(e,t){let n=el.prototype.parse.apply(this,[e,t]);if(n===0){this._zero=!0;return}return N(n)&&n>0?n:null}determineDataLimits(){let{min:e,max:t}=this.getMinMax(!0);this.min=N(e)?Math.max(0,e):null,this.max=N(t)?Math.max(0,t):null,this.options.beginAtZero&&(this._zero=!0),this._zero&&this.min!==this._suggestedMin&&!N(this._userMin)&&(this.min=e===rl(this.min,0)?rl(this.min,-1):rl(this.min,0)),this.handleTickRangeOptions()}handleTickRangeOptions(){let{minDefined:e,maxDefined:t}=this.getUserBounds(),n=this.min,r=this.max,i=t=>n=e?n:t,a=e=>r=t?r:e;n===r&&(n<=0?(i(1),a(10)):(i(rl(n,-1)),a(rl(r,1)))),n<=0&&i(rl(r,-1)),r<=0&&a(rl(n,1)),this.min=n,this.max=r}buildTicks(){let e=this.options,t=sl({min:this._userMin,max:this._userMax},this);return e.bounds===`ticks`&&Ye(t,this,`value`),e.reverse?(t.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),t}getLabelForValue(e){return e===void 0?`0`:It(e,this.chart.options.locale,this.options.ticks.format)}configure(){let e=this.min;super.configure(),this._startValue=Ve(e),this._valueRange=Ve(this.max)-Ve(e)}getPixelForValue(e){return(e===void 0||e===0)&&(e=this.min),e===null||isNaN(e)?NaN:this.getPixelForDecimal(e===this.min?0:(Ve(e)-this._startValue)/this._valueRange)}getValueForPixel(e){let t=this.getDecimalForPixel(e);return 10**(this._startValue+t*this._valueRange)}};function ll(e){let t=e.ticks;if(t.display&&e.display){let e=gn(t.backdropPadding);return P(t.font&&t.font.size,B.font.size)+e.height}return 0}function ul(e,t,n){return n=j(n)?n:[n],{w:qt(e,t.string,n),h:n.length*t.lineHeight}}function dl(e,t,n,r,i){return e===r||e===i?{start:t-n/2,end:t+n/2}:e<r||e>i?{start:t-n,end:t}:{start:t,end:t+n}}function fl(e){let t={l:e.left+e._padding.left,r:e.right-e._padding.right,t:e.top+e._padding.top,b:e.bottom-e._padding.bottom},n=Object.assign({},t),r=[],i=[],a=e._pointLabels.length,o=e.options.pointLabels,s=o.centerPointLabels?L/a:0;for(let c=0;c<a;c++){let a=o.setContext(e.getPointLabelContext(c));i[c]=a.padding;let l=e.getPointPosition(c,e.drawingArea+i[c],s),u=V(a.font),d=ul(e.ctx,u,e._pointLabels[c]);r[c]=d;let f=nt(e.getIndexAngle(c)+s),p=Math.round(Ze(f));pl(n,t,f,dl(p,l.x,d.w,0,180),dl(p,l.y,d.h,90,270))}e.setCenterPoint(t.l-n.l,n.r-t.r,t.t-n.t,n.b-t.b),e._pointLabelItems=gl(e,r,i)}function pl(e,t,n,r,i){let a=Math.abs(Math.sin(n)),o=Math.abs(Math.cos(n)),s=0,c=0;r.start<t.l?(s=(t.l-r.start)/a,e.l=Math.min(e.l,t.l-s)):r.end>t.r&&(s=(r.end-t.r)/a,e.r=Math.max(e.r,t.r+s)),i.start<t.t?(c=(t.t-i.start)/o,e.t=Math.min(e.t,t.t-c)):i.end>t.b&&(c=(i.end-t.b)/o,e.b=Math.max(e.b,t.b+c))}function ml(e,t,n){let r=e.drawingArea,{extra:i,additionalAngle:a,padding:o,size:s}=n,c=e.getPointPosition(t,r+i+o,a),l=Math.round(Ze(nt(c.angle+z))),u=yl(c.y,s.h,l),d=_l(l),f=vl(c.x,s.w,d);return{visible:!0,x:c.x,y:u,textAlign:d,left:f,top:u,right:f+s.w,bottom:u+s.h}}function hl(e,t){if(!t)return!0;let{left:n,top:r,right:i,bottom:a}=e;return!(Qt({x:n,y:r},t)||Qt({x:n,y:a},t)||Qt({x:i,y:r},t)||Qt({x:i,y:a},t))}function gl(e,t,n){let r=[],i=e._pointLabels.length,a=e.options,{centerPointLabels:o,display:s}=a.pointLabels,c={extra:ll(a)/2,additionalAngle:o?L/i:0},l;for(let a=0;a<i;a++){c.padding=n[a],c.size=t[a];let i=ml(e,a,c);r.push(i),s===`auto`&&(i.visible=hl(i,l),i.visible&&(l=i))}return r}function _l(e){return e===0||e===180?`center`:e<180?`left`:`right`}function vl(e,t,n){return n===`right`?e-=t:n===`center`&&(e-=t/2),e}function yl(e,t,n){return n===90||n===270?e-=t/2:(n>270||n<90)&&(e-=t),e}function bl(e,t,n){let{left:r,top:i,right:a,bottom:o}=n,{backdropColor:s}=t;if(!A(s)){let n=hn(t.borderRadius),c=gn(t.backdropPadding);e.fillStyle=s;let l=r-c.left,u=i-c.top,d=a-r+c.width,f=o-i+c.height;Object.values(n).some(e=>e!==0)?(e.beginPath(),cn(e,{x:l,y:u,w:d,h:f,radius:n}),e.fill()):e.fillRect(l,u,d,f)}}function xl(e,t){let{ctx:n,options:{pointLabels:r}}=e;for(let i=t-1;i>=0;i--){let t=e._pointLabelItems[i];if(!t.visible)continue;let a=r.setContext(e.getPointLabelContext(i));bl(n,a,t);let o=V(a.font),{x:s,y:c,textAlign:l}=t;sn(n,e._pointLabels[i],s,c+o.lineHeight/2,o,{color:a.color,textAlign:l,textBaseline:`middle`})}}function Sl(e,t,n,r){let{ctx:i}=e;if(n)i.arc(e.xCenter,e.yCenter,t,0,R);else{let n=e.getPointPosition(0,t);i.moveTo(n.x,n.y);for(let a=1;a<r;a++)n=e.getPointPosition(a,t),i.lineTo(n.x,n.y)}}function Cl(e,t,n,r,i){let a=e.ctx,o=t.circular,{color:s,lineWidth:c}=t;!o&&!r||!s||!c||n<0||(a.save(),a.strokeStyle=s,a.lineWidth=c,a.setLineDash(i.dash||[]),a.lineDashOffset=i.dashOffset,a.beginPath(),Sl(e,n,o,r),a.closePath(),a.stroke(),a.restore())}function wl(e,t,n){return yn(e,{label:n,index:t,type:`pointLabel`})}var Tl=class extends el{static id=`radialLinear`;static defaults={display:!0,animate:!0,position:`chartArea`,angleLines:{display:!0,lineWidth:1,borderDash:[],borderDashOffset:0},grid:{circular:!1},startAngle:0,ticks:{showLabelBackdrop:!0,callback:zt.formatters.numeric},pointLabels:{backdropColor:void 0,backdropPadding:2,display:!0,font:{size:10},callback(e){return e},padding:5,centerPointLabels:!1}};static defaultRoutes={"angleLines.color":`borderColor`,"pointLabels.color":`color`,"ticks.color":`color`};static descriptors={angleLines:{_fallback:`grid`}};constructor(e){super(e),this.xCenter=void 0,this.yCenter=void 0,this.drawingArea=void 0,this._pointLabels=[],this._pointLabelItems=[]}setDimensions(){let e=this._padding=gn(ll(this.options)/2),t=this.width=this.maxWidth-e.width,n=this.height=this.maxHeight-e.height;this.xCenter=Math.floor(this.left+t/2+e.left),this.yCenter=Math.floor(this.top+n/2+e.top),this.drawingArea=Math.floor(Math.min(t,n)/2)}determineDataLimits(){let{min:e,max:t}=this.getMinMax(!1);this.min=N(e)&&!isNaN(e)?e:0,this.max=N(t)&&!isNaN(t)?t:0,this.handleTickRangeOptions()}computeTickLimit(){return Math.ceil(this.drawingArea/ll(this.options))}generateTickLabels(e){el.prototype.generateTickLabels.call(this,e),this._pointLabels=this.getLabels().map((e,t)=>{let n=F(this.options.pointLabels.callback,[e,t],this);return n||n===0?n:``}).filter((e,t)=>this.chart.getDataVisibility(t))}fit(){let e=this.options;e.display&&e.pointLabels.display?fl(this):this.setCenterPoint(0,0,0,0)}setCenterPoint(e,t,n,r){this.xCenter+=Math.floor((e-t)/2),this.yCenter+=Math.floor((n-r)/2),this.drawingArea-=Math.min(this.drawingArea/2,Math.max(e,t,n,r))}getIndexAngle(e){let t=R/(this._pointLabels.length||1),n=this.options.startAngle||0;return nt(e*t+Xe(n))}getDistanceFromCenterForValue(e){if(A(e))return NaN;let t=this.drawingArea/(this.max-this.min);return this.options.reverse?(this.max-e)*t:(e-this.min)*t}getValueForDistanceFromCenter(e){if(A(e))return NaN;let t=e/(this.drawingArea/(this.max-this.min));return this.options.reverse?this.max-t:this.min+t}getPointLabelContext(e){let t=this._pointLabels||[];if(e>=0&&e<t.length){let n=t[e];return wl(this.getContext(),e,n)}}getPointPosition(e,t,n=0){let r=this.getIndexAngle(e)-z+n;return{x:Math.cos(r)*t+this.xCenter,y:Math.sin(r)*t+this.yCenter,angle:r}}getPointPositionForValue(e,t){return this.getPointPosition(e,this.getDistanceFromCenterForValue(t))}getBasePosition(e){return this.getPointPositionForValue(e||0,this.getBaseValue())}getPointLabelPosition(e){let{left:t,top:n,right:r,bottom:i}=this._pointLabelItems[e];return{left:t,top:n,right:r,bottom:i}}drawBackground(){let{backgroundColor:e,grid:{circular:t}}=this.options;if(e){let n=this.ctx;n.save(),n.beginPath(),Sl(this,this.getDistanceFromCenterForValue(this._endValue),t,this._pointLabels.length),n.closePath(),n.fillStyle=e,n.fill(),n.restore()}}drawGrid(){let e=this.ctx,t=this.options,{angleLines:n,grid:r,border:i}=t,a=this._pointLabels.length,o,s,c;if(t.pointLabels.display&&xl(this,a),r.display&&this.ticks.forEach((e,t)=>{if(t!==0||t===0&&this.min<0){s=this.getDistanceFromCenterForValue(e.value);let n=this.getContext(t),o=r.setContext(n),c=i.setContext(n);Cl(this,o,s,a,c)}}),n.display){for(e.save(),o=a-1;o>=0;o--){let r=n.setContext(this.getPointLabelContext(o)),{color:i,lineWidth:a}=r;a&&i&&(e.lineWidth=a,e.strokeStyle=i,e.setLineDash(r.borderDash),e.lineDashOffset=r.borderDashOffset,s=this.getDistanceFromCenterForValue(t.reverse?this.min:this.max),c=this.getPointPosition(o,s),e.beginPath(),e.moveTo(this.xCenter,this.yCenter),e.lineTo(c.x,c.y),e.stroke())}e.restore()}}drawBorder(){}drawLabels(){let e=this.ctx,t=this.options,n=t.ticks;if(!n.display)return;let r=this.getIndexAngle(0),i,a;e.save(),e.translate(this.xCenter,this.yCenter),e.rotate(r),e.textAlign=`center`,e.textBaseline=`middle`,this.ticks.forEach((r,o)=>{if(o===0&&this.min>=0&&!t.reverse)return;let s=n.setContext(this.getContext(o)),c=V(s.font);if(i=this.getDistanceFromCenterForValue(this.ticks[o].value),s.showLabelBackdrop){e.font=c.string,a=e.measureText(r.label).width,e.fillStyle=s.backdropColor;let t=gn(s.backdropPadding);e.fillRect(-a/2-t.left,-i-c.size/2-t.top,a+t.width,c.size+t.height)}sn(e,r.label,0,-i,c,{color:s.color,strokeColor:s.textStrokeColor,strokeWidth:s.textStrokeWidth})}),e.restore()}drawTitle(){}},El={millisecond:{common:!0,size:1,steps:1e3},second:{common:!0,size:1e3,steps:60},minute:{common:!0,size:6e4,steps:60},hour:{common:!0,size:36e5,steps:24},day:{common:!0,size:864e5,steps:30},week:{common:!1,size:6048e5,steps:4},month:{common:!0,size:2628e6,steps:12},quarter:{common:!1,size:7884e6,steps:4},year:{common:!0,size:3154e7}},Dl=Object.keys(El);function Ol(e,t){return e-t}function kl(e,t){if(A(t))return null;let n=e._adapter,{parser:r,round:i,isoWeekday:a}=e._parseOpts,o=t;return typeof r==`function`&&(o=r(o)),N(o)||(o=typeof r==`string`?n.parse(o,r):n.parse(o)),o===null?null:(i&&(o=i===`week`&&(qe(a)||a===!0)?n.startOf(o,`isoWeek`,a):n.startOf(o,i)),+o)}function Al(e,t,n,r){let i=Dl.length;for(let a=Dl.indexOf(e);a<i-1;++a){let e=El[Dl[a]],i=e.steps?e.steps:2**53-1;if(e.common&&Math.ceil((n-t)/(i*e.size))<=r)return Dl[a]}return Dl[i-1]}function jl(e,t,n,r,i){for(let a=Dl.length-1;a>=Dl.indexOf(n);a--){let n=Dl[a];if(El[n].common&&e._adapter.diff(i,r,n)>=t-1)return n}return Dl[n?Dl.indexOf(n):0]}function Ml(e){for(let t=Dl.indexOf(e)+1,n=Dl.length;t<n;++t)if(El[Dl[t]].common)return Dl[t]}function Nl(e,t,n){if(!n)e[t]=!0;else if(n.length){let{lo:r,hi:i}=st(n,t),a=n[r]>=t?n[r]:n[i];e[a]=!0}}function Pl(e,t,n,r){let i=e._adapter,a=+i.startOf(t[0].value,r),o=t[t.length-1].value,s,c;for(s=a;s<=o;s=+i.add(s,1,r))c=n[s],c>=0&&(t[c].major=!0);return t}function Fl(e,t,n){let r=[],i={},a=t.length,o,s;for(o=0;o<a;++o)s=t[o],i[s]=o,r.push({value:s,major:!1});return a===0||!n?r:Pl(e,r,i,n)}var Il=class extends qa{static id=`time`;static defaults={bounds:`data`,adapters:{},time:{parser:!1,unit:!1,round:!1,isoWeekday:!1,minUnit:`millisecond`,displayFormats:{}},ticks:{source:`auto`,callback:!1,major:{enabled:!1}}};constructor(e){super(e),this._cache={data:[],labels:[],all:[]},this._unit=`day`,this._majorUnit=void 0,this._offsets={},this._normalized=!1,this._parseOpts=void 0}init(e,t={}){let n=e.time||={},r=this._adapter=new ji._date(e.adapters.date);r.init(t),Te(n.displayFormats,r.formats()),this._parseOpts={parser:n.parser,round:n.round,isoWeekday:n.isoWeekday},super.init(e),this._normalized=t.normalized}parse(e,t){return e===void 0?null:kl(this,e)}beforeLayout(){super.beforeLayout(),this._cache={data:[],labels:[],all:[]}}determineDataLimits(){let e=this.options,t=this._adapter,n=e.time.unit||`day`,{min:r,max:i,minDefined:a,maxDefined:o}=this.getUserBounds();function s(e){!a&&!isNaN(e.min)&&(r=Math.min(r,e.min)),!o&&!isNaN(e.max)&&(i=Math.max(i,e.max))}(!a||!o)&&(s(this._getLabelBounds()),(e.bounds!==`ticks`||e.ticks.source!==`labels`)&&s(this.getMinMax(!1))),r=N(r)&&!isNaN(r)?r:+t.startOf(Date.now(),n),i=N(i)&&!isNaN(i)?i:+t.endOf(Date.now(),n)+1,this.min=Math.min(r,i-1),this.max=Math.max(r+1,i)}_getLabelBounds(){let e=this.getLabelTimestamps(),t=1/0,n=-1/0;return e.length&&(t=e[0],n=e[e.length-1]),{min:t,max:n}}buildTicks(){let e=this.options,t=e.time,n=e.ticks,r=n.source===`labels`?this.getLabelTimestamps():this._generate();e.bounds===`ticks`&&r.length&&(this.min=this._userMin||r[0],this.max=this._userMax||r[r.length-1]);let i=this.min,a=this.max,o=ut(r,i,a);return this._unit=t.unit||(n.autoSkip?Al(t.minUnit,this.min,this.max,this._getLabelCapacity(i)):jl(this,o.length,t.minUnit,this.min,this.max)),this._majorUnit=!n.major.enabled||this._unit===`year`?void 0:Ml(this._unit),this.initOffsets(r),e.reverse&&o.reverse(),Fl(this,o,this._majorUnit)}afterAutoSkip(){this.options.offsetAfterAutoskip&&this.initOffsets(this.ticks.map(e=>+e.value))}initOffsets(e=[]){let t=0,n=0,r,i;this.options.offset&&e.length&&(r=this.getDecimalForValue(e[0]),t=e.length===1?1-r:(this.getDecimalForValue(e[1])-r)/2,i=this.getDecimalForValue(e[e.length-1]),n=e.length===1?i:(i-this.getDecimalForValue(e[e.length-2]))/2);let a=e.length<3?.5:.25;t=it(t,0,a),n=it(n,0,a),this._offsets={start:t,end:n,factor:1/(t+1+n)}}_generate(){let e=this._adapter,t=this.min,n=this.max,r=this.options,i=r.time,a=i.unit||Al(i.minUnit,t,n,this._getLabelCapacity(t)),o=P(r.ticks.stepSize,1),s=a===`week`&&i.isoWeekday,c=qe(s)||s===!0,l={},u=t,d,f;if(c&&(u=+e.startOf(u,`isoWeek`,s)),u=+e.startOf(u,c?`day`:a),e.diff(n,t,a)>1e5*o)throw Error(t+` and `+n+` are too far apart with stepSize of `+o+` `+a);let p=r.ticks.source===`data`&&this.getDataTimestamps();for(d=u,f=0;d<n;d=+e.add(d,o,a),f++)Nl(l,d,p);return(d===n||r.bounds===`ticks`||f===1)&&Nl(l,d,p),Object.keys(l).sort(Ol).map(e=>+e)}getLabelForValue(e){let t=this._adapter,n=this.options.time;return n.tooltipFormat?t.format(e,n.tooltipFormat):t.format(e,n.displayFormats.datetime)}format(e,t){let n=this.options.time.displayFormats,r=this._unit,i=t||n[r];return this._adapter.format(e,i)}_tickFormatFunction(e,t,n,r){let i=this.options,a=i.ticks.callback;if(a)return F(a,[e,t,n],this);let o=i.time.displayFormats,s=this._unit,c=this._majorUnit,l=s&&o[s],u=c&&o[c],d=n[t],f=c&&u&&d&&d.major;return this._adapter.format(e,r||(f?u:l))}generateTickLabels(e){let t,n,r;for(t=0,n=e.length;t<n;++t)r=e[t],r.label=this._tickFormatFunction(r.value,t,e)}getDecimalForValue(e){return e===null?NaN:(e-this.min)/(this.max-this.min)}getPixelForValue(e){let t=this._offsets,n=this.getDecimalForValue(e);return this.getPixelForDecimal((t.start+n)*t.factor)}getValueForPixel(e){let t=this._offsets,n=this.getDecimalForPixel(e)/t.factor-t.end;return this.min+n*(this.max-this.min)}_getLabelSize(e){let t=this.options.ticks,n=this.ctx.measureText(e).width,r=Xe(this.isHorizontal()?t.maxRotation:t.minRotation),i=Math.cos(r),a=Math.sin(r),o=this._resolveTickFontOptions(0).size;return{w:n*i+o*a,h:n*a+o*i}}_getLabelCapacity(e){let t=this.options.time,n=t.displayFormats,r=n[t.unit]||n.millisecond,i=this._tickFormatFunction(e,0,Fl(this,[e],this._majorUnit),r),a=this._getLabelSize(i),o=Math.floor(this.isHorizontal()?this.width/a.w:this.height/a.h)-1;return o>0?o:1}getDataTimestamps(){let e=this._cache.data||[],t,n;if(e.length)return e;let r=this.getMatchingVisibleMetas();if(this._normalized&&r.length)return this._cache.data=r[0].controller.getAllParsedValues(this);for(t=0,n=r.length;t<n;++t)e=e.concat(r[t].controller.getAllParsedValues(this));return this._cache.data=this.normalize(e)}getLabelTimestamps(){let e=this._cache.labels||[],t,n;if(e.length)return e;let r=this.getLabels();for(t=0,n=r.length;t<n;++t)e.push(kl(this,r[t]));return this._cache.labels=this._normalized?e:this.normalize(e)}normalize(e){return mt(e.sort(Ol))}};function Ll(e,t,n){let r=0,i=e.length-1,a,o,s,c;n?(t>=e[r].pos&&t<=e[i].pos&&({lo:r,hi:i}=ct(e,`pos`,t)),{pos:a,time:s}=e[r],{pos:o,time:c}=e[i]):(t>=e[r].time&&t<=e[i].time&&({lo:r,hi:i}=ct(e,`time`,t)),{time:a,pos:s}=e[r],{time:o,pos:c}=e[i]);let l=o-a;return l?s+(c-s)*(t-a)/l:s}var Rl=class extends Il{static id=`timeseries`;static defaults=Il.defaults;constructor(e){super(e),this._table=[],this._minPos=void 0,this._tableRange=void 0}initOffsets(){let e=this._getTimestampsForTable(),t=this._table=this.buildLookupTable(e);this._minPos=Ll(t,this.min),this._tableRange=Ll(t,this.max)-this._minPos,super.initOffsets(e)}buildLookupTable(e){let{min:t,max:n}=this,r=[],i=[],a,o,s,c,l;for(a=0,o=e.length;a<o;++a)c=e[a],c>=t&&c<=n&&r.push(c);if(r.length<2)return[{time:t,pos:0},{time:n,pos:1}];for(a=0,o=r.length;a<o;++a)l=r[a+1],s=r[a-1],c=r[a],Math.round((l+s)/2)!==c&&i.push({time:c,pos:a/(o-1)});return i}_generate(){let e=this.min,t=this.max,n=super.getDataTimestamps();return(!n.includes(e)||!n.length)&&n.splice(0,0,e),(!n.includes(t)||n.length===1)&&n.push(t),n.sort((e,t)=>e-t)}_getTimestampsForTable(){let e=this._cache.all||[];if(e.length)return e;let t=this.getDataTimestamps(),n=this.getLabelTimestamps();return e=t.length&&n.length?this.normalize(t.concat(n)):t.length?t:n,e=this._cache.all=e,e}getDecimalForValue(e){return(Ll(this._table,e)-this._minPos)/this._tableRange}getValueForPixel(e){let t=this._offsets,n=this.getDecimalForPixel(e)/t.factor-t.end;return Ll(this._table,n*this._tableRange+this._minPos,!0)}},zl=[ki,_s,Kc,Object.freeze({__proto__:null,CategoryScale:Zc,LinearScale:tl,LogarithmicScale:cl,RadialLinearScale:Tl,TimeScale:Il,TimeSeriesScale:Rl})];Io.register(...zl);var Bl=Io,Vl={};(function e(t,n,r,i){var a=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),o=typeof Path2D==`function`&&typeof DOMMatrix==`function`,s=(function(){if(!t.OffscreenCanvas)return!1;try{var e=new OffscreenCanvas(1,1),n=e.getContext(`2d`);n.fillRect(0,0,1,1);var r=e.transferToImageBitmap();n.createPattern(r,`no-repeat`)}catch{return!1}return!0})();function c(){}function l(e){var r=n.exports.Promise,i=r===void 0?t.Promise:r;return typeof i==`function`?new i(e):(e(c,c),null)}var u=(function(e,t){return{transform:function(n){if(e)return n;if(t.has(n))return t.get(n);var r=new OffscreenCanvas(n.width,n.height);return r.getContext(`2d`).drawImage(n,0,0),t.set(n,r),r},clear:function(){t.clear()}}})(s,new Map),d=function(){var e,t,n={},r=0;return typeof requestAnimationFrame==`function`&&typeof cancelAnimationFrame==`function`?(e=function(e){var t=Math.random();return n[t]=requestAnimationFrame(function i(a){r===a||r+16-1<a?(r=a,delete n[t],e()):n[t]=requestAnimationFrame(i)}),t},t=function(e){n[e]&&cancelAnimationFrame(n[e])}):(e=function(e){return setTimeout(e,16)},t=function(e){return clearTimeout(e)}),{frame:e,cancel:t}}(),f=(function(){var t,n,i={};function o(e){function t(t,n){e.postMessage({options:t||{},callback:n})}e.init=function(t){var n=t.transferControlToOffscreen();e.postMessage({canvas:n},[n])},e.fire=function(r,a,o){if(n)return t(r,null),n;var s=Math.random().toString(36).slice(2);return n=l(function(a){function c(t){t.data.callback===s&&(delete i[s],e.removeEventListener(`message`,c),n=null,u.clear(),o(),a())}e.addEventListener(`message`,c),t(r,s),i[s]=c.bind(null,{data:{callback:s}})}),n},e.reset=function(){for(var t in e.postMessage({reset:!0}),i)i[t](),delete i[t]}}return function(){if(t)return t;if(!r&&a){var n=[`var CONFETTI, SIZE = {}, module = {};`,`(`+e.toString()+`)(this, module, true, SIZE);`,`onmessage = function(msg) {`,`  if (msg.data.options) {`,`    CONFETTI(msg.data.options).then(function () {`,`      if (msg.data.callback) {`,`        postMessage({ callback: msg.data.callback });`,`      }`,`    });`,`  } else if (msg.data.reset) {`,`    CONFETTI && CONFETTI.reset();`,`  } else if (msg.data.resize) {`,`    SIZE.width = msg.data.resize.width;`,`    SIZE.height = msg.data.resize.height;`,`  } else if (msg.data.canvas) {`,`    SIZE.width = msg.data.canvas.width;`,`    SIZE.height = msg.data.canvas.height;`,`    CONFETTI = module.exports.create(msg.data.canvas);`,`  }`,`}`].join(`
`);try{t=new Worker(URL.createObjectURL(new Blob([n])))}catch(e){return typeof console<`u`&&typeof console.warn==`function`&&console.warn(`🎊 Could not load worker`,e),null}o(t)}return t}})(),p={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:[`square`,`circle`],zIndex:100,colors:[`#26ccff`,`#a25afd`,`#ff5e7e`,`#88ff5a`,`#fcff42`,`#ffa62d`,`#ff36ff`],disableForReducedMotion:!1,scalar:1};function m(e,t){return t?t(e):e}function h(e){return e!=null}function g(e,t,n){return m(e&&h(e[t])?e[t]:p[t],n)}function _(e){return e<0?0:Math.floor(e)}function v(e,t){return Math.floor(Math.random()*(t-e))+e}function y(e){return parseInt(e,16)}function b(e){return e.map(x)}function x(e){var t=String(e).replace(/[^0-9a-f]/gi,``);return t.length<6&&(t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]),{r:y(t.substring(0,2)),g:y(t.substring(2,4)),b:y(t.substring(4,6))}}function S(e){var t=g(e,`origin`,Object);return t.x=g(t,`x`,Number),t.y=g(t,`y`,Number),t}function C(e){e.width=document.documentElement.clientWidth,e.height=document.documentElement.clientHeight}function w(e){var t=e.getBoundingClientRect();e.width=t.width,e.height=t.height}function T(e){var t=document.createElement(`canvas`);return t.style.position=`fixed`,t.style.top=`0px`,t.style.left=`0px`,t.style.pointerEvents=`none`,t.style.zIndex=e,t}function E(e,t,n,r,i,a,o,s,c){e.save(),e.translate(t,n),e.rotate(a),e.scale(r,i),e.arc(0,0,1,o,s,c),e.restore()}function D(e){var t=e.angle*(Math.PI/180),n=e.spread*(Math.PI/180);return{x:e.x,y:e.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:e.startVelocity*.5+Math.random()*e.startVelocity,angle2D:-t+(.5*n-Math.random()*n),tiltAngle:(Math.random()*.5+.25)*Math.PI,color:e.color,shape:e.shape,tick:0,totalTicks:e.ticks,decay:e.decay,drift:e.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:e.gravity*3,ovalScalar:.6,scalar:e.scalar,flat:e.flat}}function O(e,t){t.x+=Math.cos(t.angle2D)*t.velocity+t.drift,t.y+=Math.sin(t.angle2D)*t.velocity+t.gravity,t.velocity*=t.decay,t.flat?(t.wobble=0,t.wobbleX=t.x+10*t.scalar,t.wobbleY=t.y+10*t.scalar,t.tiltSin=0,t.tiltCos=0,t.random=1):(t.wobble+=t.wobbleSpeed,t.wobbleX=t.x+10*t.scalar*Math.cos(t.wobble),t.wobbleY=t.y+10*t.scalar*Math.sin(t.wobble),t.tiltAngle+=.1,t.tiltSin=Math.sin(t.tiltAngle),t.tiltCos=Math.cos(t.tiltAngle),t.random=Math.random()+2);var n=t.tick++/t.totalTicks,r=t.x+t.random*t.tiltCos,i=t.y+t.random*t.tiltSin,a=t.wobbleX+t.random*t.tiltCos,s=t.wobbleY+t.random*t.tiltSin;if(e.fillStyle=`rgba(`+t.color.r+`, `+t.color.g+`, `+t.color.b+`, `+(1-n)+`)`,e.beginPath(),o&&t.shape.type===`path`&&typeof t.shape.path==`string`&&Array.isArray(t.shape.matrix))e.fill(re(t.shape.path,t.shape.matrix,t.x,t.y,Math.abs(a-r)*.1,Math.abs(s-i)*.1,Math.PI/10*t.wobble));else if(t.shape.type===`bitmap`){var c=Math.PI/10*t.wobble,l=Math.abs(a-r)*.1,d=Math.abs(s-i)*.1,f=t.shape.bitmap.width*t.scalar,p=t.shape.bitmap.height*t.scalar,m=new DOMMatrix([Math.cos(c)*l,Math.sin(c)*l,-Math.sin(c)*d,Math.cos(c)*d,t.x,t.y]);m.multiplySelf(new DOMMatrix(t.shape.matrix));var h=e.createPattern(u.transform(t.shape.bitmap),`no-repeat`);h.setTransform(m),e.globalAlpha=1-n,e.fillStyle=h,e.fillRect(t.x-f/2,t.y-p/2,f,p),e.globalAlpha=1}else if(t.shape===`circle`)e.ellipse?e.ellipse(t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI):E(e,t.x,t.y,Math.abs(a-r)*t.ovalScalar,Math.abs(s-i)*t.ovalScalar,Math.PI/10*t.wobble,0,2*Math.PI);else if(t.shape===`star`)for(var g=Math.PI/2*3,_=4*t.scalar,v=8*t.scalar,y=t.x,b=t.y,x=5,S=Math.PI/x;x--;)y=t.x+Math.cos(g)*v,b=t.y+Math.sin(g)*v,e.lineTo(y,b),g+=S,y=t.x+Math.cos(g)*_,b=t.y+Math.sin(g)*_,e.lineTo(y,b),g+=S;else e.moveTo(Math.floor(t.x),Math.floor(t.y)),e.lineTo(Math.floor(t.wobbleX),Math.floor(i)),e.lineTo(Math.floor(a),Math.floor(s)),e.lineTo(Math.floor(r),Math.floor(t.wobbleY));return e.closePath(),e.fill(),t.tick<t.totalTicks}function k(e,t,n,a,o){var s=t.slice(),c=e.getContext(`2d`),f,p,m=l(function(t){function l(){f=p=null,c.clearRect(0,0,a.width,a.height),u.clear(),o(),t()}function m(){r&&(a.width!==i.width||a.height!==i.height)&&(a.width=e.width=i.width,a.height=e.height=i.height),!a.width&&!a.height&&(n(e),a.width=e.width,a.height=e.height),c.clearRect(0,0,a.width,a.height),s=s.filter(function(e){return O(c,e)}),s.length?f=d.frame(m):l()}f=d.frame(m),p=l});return{addFettis:function(e){return s=s.concat(e),m},canvas:e,promise:m,reset:function(){f&&d.cancel(f),p&&p()}}}function ee(e,n){var r=!e,i=!!g(n||{},`resize`),o=!1,s=g(n,`disableForReducedMotion`,Boolean),c=a&&g(n||{},`useWorker`)?f():null,u=r?C:w,d=e&&c?!!e.__confetti_initialized:!1,p=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion)`).matches,m;function h(t,n,r){for(var i=g(t,`particleCount`,_),a=g(t,`angle`,Number),o=g(t,`spread`,Number),s=g(t,`startVelocity`,Number),c=g(t,`decay`,Number),l=g(t,`gravity`,Number),d=g(t,`drift`,Number),f=g(t,`colors`,b),p=g(t,`ticks`,Number),h=g(t,`shapes`),y=g(t,`scalar`),x=!!g(t,`flat`),C=S(t),w=i,T=[],E=e.width*C.x,O=e.height*C.y;w--;)T.push(D({x:E,y:O,angle:a,spread:o,startVelocity:s,color:f[w%f.length],shape:h[v(0,h.length)],ticks:p,decay:c,gravity:l,drift:d,scalar:y,flat:x}));return m?m.addFettis(T):(m=k(e,T,u,n,r),m.promise)}function y(n){var a=s||g(n,`disableForReducedMotion`,Boolean),f=g(n,`zIndex`,Number);if(a&&p)return l(function(e){e()});r&&m?e=m.canvas:r&&!e&&(e=T(f),document.body.appendChild(e)),i&&!d&&u(e);var _={width:e.width,height:e.height};c&&!d&&c.init(e),d=!0,c&&(e.__confetti_initialized=!0);function v(){if(c){var t={getBoundingClientRect:function(){if(!r)return e.getBoundingClientRect()}};u(t),c.postMessage({resize:{width:t.width,height:t.height}});return}_.width=_.height=null}function y(){m=null,i&&(o=!1,t.removeEventListener(`resize`,v)),r&&e&&(document.body.contains(e)&&document.body.removeChild(e),e=null,d=!1)}return i&&!o&&(o=!0,t.addEventListener(`resize`,v,!1)),c?c.fire(n,_,y):h(n,_,y)}return y.reset=function(){c&&c.reset(),m&&m.reset()},y}var te;function ne(){return te||=ee(null,{useWorker:!0,resize:!0}),te}function re(e,t,n,r,i,a,o){var s=new Path2D(e),c=new Path2D;c.addPath(s,new DOMMatrix(t));var l=new Path2D;return l.addPath(c,new DOMMatrix([Math.cos(o)*i,Math.sin(o)*i,-Math.sin(o)*a,Math.cos(o)*a,n,r])),l}function ie(e){if(!o)throw Error(`path confetti are not supported in this browser`);var t,n;typeof e==`string`?t=e:(t=e.path,n=e.matrix);var r=new Path2D(t),i=document.createElement(`canvas`).getContext(`2d`);if(!n){for(var a=1e3,s=a,c=a,l=0,u=0,d,f,p=0;p<a;p+=2)for(var m=0;m<a;m+=2)i.isPointInPath(r,p,m,`nonzero`)&&(s=Math.min(s,p),c=Math.min(c,m),l=Math.max(l,p),u=Math.max(u,m));d=l-s,f=u-c;var h=10,g=Math.min(h/d,h/f);n=[g,0,0,g,-Math.round(d/2+s)*g,-Math.round(f/2+c)*g]}return{type:`path`,path:t,matrix:n}}function ae(e){var t,n=1,r=`#000000`,i=`"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif`;typeof e==`string`?t=e:(t=e.text,n=`scalar`in e?e.scalar:n,i=`fontFamily`in e?e.fontFamily:i,r=`color`in e?e.color:r);var a=10*n,o=``+a+`px `+i,s=new OffscreenCanvas(a,a),c=s.getContext(`2d`);c.font=o;var l=c.measureText(t),u=Math.ceil(l.actualBoundingBoxRight+l.actualBoundingBoxLeft),d=Math.ceil(l.actualBoundingBoxAscent+l.actualBoundingBoxDescent),f=2,p=l.actualBoundingBoxLeft+f,m=l.actualBoundingBoxAscent+f;u+=f+f,d+=f+f,s=new OffscreenCanvas(u,d),c=s.getContext(`2d`),c.font=o,c.fillStyle=r,c.fillText(t,p,m);var h=1/n;return{type:`bitmap`,bitmap:s.transferToImageBitmap(),matrix:[h,0,0,h,-u*h/2,-d*h/2]}}n.exports=function(){return ne().apply(this,arguments)},n.exports.reset=function(){ne().reset()},n.exports.create=ee,n.exports.shapeFromPath=ie,n.exports.shapeFromText=ae})((function(){return typeof window<`u`?window:typeof self<`u`?self:this||{}})(),Vl,!1);var Hl=Vl.exports;Vl.exports.create;var Ul=`data:image/jpeg;base64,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`,H={name:`Mudimela Pradyumna Devi`,id:`24102A030078`,branch:`Computer Science and Engineering (Data Science)`,section:`Section - 2`,faculty:`S. Bosubabu`,designation:`Assistant Professor`,avatarUrl:Ul,githubUrl:`https://github.com/pradyumna-devi`,linkedinUrl:`https://www.linkedin.com/in/mudimela-pradyumna-devi-137a18367/`,instagramUrl:`https://www.instagram.com/teched_telugu?utm_source=qr&mdxt=MWhhbmljZmxpOHVoMA==`,facebookUrl:`https://www.facebook.com/share/1FDxpk9QBn/`,portfolioUrl:`https://github.com/pradyumna-devi`,email:`mudimelapradyumnadevi@gmail.com`,phone:`+91 9182361994`,location:`Nandyal, Andhra Pradesh`,cgpa:`9.43 / 10.0`,youtubeUrl:`https://youtube.com/@mudimelapradyumnadevi`,youtubeHandle:`TechEd Telugu`,kaggleUrl:`https://kaggle.com/pradyumnadevi`,leetcodeUrl:`https://leetcode.com/pradyumna_devi`,bio:`Motivated Computer Science and Engineering (Data Science) student at Mohan Babu University (CGPA: 9.43/10) seeking an opportunity to apply skills in Java, Python, data structures, and problem-solving.`,resumeUrl:`./Mudimela_Pradyumna_Devi_Resume.pdf`,resumeName:`Mudimela_Pradyumna_Devi_Resume.pdf`},Wl=[{id:`exp-4`,number:`4`,title:`Data Wrangling & Hierarchical Indexing`,category:`Data Wrangling`,previewDuration:`00:10`,videoThumbnail:`https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80`,previewVideoUrl:`./datawrangling-preview-10s.mp4`,description:`Reshape complex tabular data using hierarchical multi-indexing, stack, unstack, and merge with combine-first value imputation.`,tags:[`Data Wrangling`,`MultiIndex`,`Stack / Unstack`,`Merge`,`Pandas`],githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/tree/main/experiments/exp-4-data_wrangling_hierarchical_in`,vivaQuestions:[{q:`What is a MultiIndex in Pandas and when is it preferred?`,a:`A MultiIndex (hierarchical index) allows representation of higher-dimensional data in standard 2D Series and DataFrames, enabling grouped slicing across multiple category tiers without pivoting.`,concept:`Hierarchical Data Representation`},{q:`Explain the difference between stack() and unstack() in Pandas.`,a:`unstack() pivots the innermost level of a row index into columns (wide format). stack() collapses columns into a hierarchical row index level (tall/tidy format).`,concept:`Tabular Reshaping & Pivoting`},{q:`How does combine_first() resolve missing data across two DataFrames?`,a:`df1.combine_first(df2) aligns two DataFrames on their index and fills NaN holes in df1 with corresponding non-null values from df2.`,concept:`Data Imputation & Merging`}],subTasks:[{letter:`A`,codeId:`4A`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-4-data_wrangling_hierarchical_in/task_4a_perform_hierarchical_indexing_and_s.py`,title:`Perform hierarchical indexing and select data subsets using partial indexing`,duration:`06:00 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To create a Pandas Series with hierarchical (multi-level) indexing using a list of lists and to select subsets of data using partial indexing at the outer and inner levels.`,syntax:`Create MultiIndex:
pd.MultiIndex.from_arrays(arrays, names=None)

To create a Series:
pd.Series(data, index=multi_index)

To select data:
series.loc['Outer_Level']
series.loc[('Outer_Level', 'Inner_Level')]`,concept:`Aim: To create a Pandas Series with hierarchical (multi-level) indexing using a list of lists and to select subsets of data using partial indexing at the outer and inner levels.

Key Concepts:
• MultiIndex.from_arrays() creates a multi-tiered index from nested lists
• Outer level: Department, Inner level: Branch
• marks.loc['Engineering'] slices all records under Engineering
• marks.loc[('Engineering', 'CSE')] selects a specific value using both levels`,code:`import pandas as pd

# Create a list of lists for hierarchical index
index = [
    ['Engineering', 'Engineering', 'Science', 'Science'],
    ['CSE', 'ECE', 'Physics', 'Chemistry']
]

# Create MultiIndex
multi_index = pd.MultiIndex.from_arrays(
    index,
    names=['Department', 'Branch']
)

# Create a Series using the hierarchical index
marks = pd.Series(
    [85, 78, 92, 88],
    index=multi_index
)

print("Original Series:")
print(marks)

# Partial indexing at the outer level
print("\\nData for Engineering:")
print(marks.loc['Engineering'])

# Partial indexing at the inner level
print("\\nData for CSE:")
print(marks.loc[('Engineering', 'CSE')])

# Selecting a subset using both levels
print("\\nData for Science:")
print(marks.loc['Science'])`,output:`Original Series:
Department   Branch   
Engineering  CSE          85
             ECE          78
Science      Physics      92
             Chemistry    88
dtype: int64

Data for Engineering:
Branch
CSE    85
ECE    78
dtype: int64

Data for CSE:
85

Data for Science:
Branch
Physics      92
Chemistry    88
dtype: int64

Explanation:
• MultiIndex.from_arrays() creates a hierarchical index with two levels:
  o Outer level: Department
  o Inner level: Branch
• marks.loc['Engineering'] selects all records under the outer level Engineering.
• marks.loc[('Engineering', 'CSE')] selects a specific value using both outer and inner levels.
• marks.loc['Science'] selects all records belonging to the Science department.

Result:
The program successfully demonstrates hierarchical indexing and partial indexing at both outer and inner levels in Pandas.`,chartType:`bar`,chartData:{labels:[`Eng: CSE`,`Eng: ECE`,`Sci: Physics`,`Sci: Chemistry`],datasets:[{label:`Subject Score by Department & Branch`,data:[85,78,92,88],backgroundColor:[`rgba(56, 189, 248, 0.75)`,`rgba(56, 189, 248, 0.75)`,`rgba(52, 211, 153, 0.75)`,`rgba(52, 211, 153, 0.75)`],borderColor:[`#38bdf8`,`#38bdf8`,`#34d399`,`#34d399`],borderWidth:1}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`B`,codeId:`4B`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-4-data_wrangling_hierarchical_in/task_4b_rearrange_tabular_data_with_hierarc.py`,title:`Rearrange tabular data with hierarchical indexing using unstack and stack method`,duration:`06:30 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To rearrange tabular data with hierarchical indexing using the Pandas unstack() and stack() methods.`,syntax:`unstack(): Converts one level of a hierarchical row index into columns
DataFrame.unstack(level=-1)
or
Series.unstack(level=-1)

stack(): Converts columns into a hierarchical row index
DataFrame.stack()
or
Series.stack()`,concept:`Aim: To rearrange tabular data with hierarchical indexing using the Pandas unstack() and stack() methods.

Key Concepts:
• 1. Hierarchical Indexing: Department and Branch form two levels of the index
• 2. unstack(): Moves inner index (Branch) from rows to columns
• 3. stack(): Moves column labels back into hierarchical row index`,code:`import pandas as pd

# Create hierarchical index
index = pd.MultiIndex.from_tuples(
    [
        ('Engineering', 'CSE'),
        ('Engineering', 'ECE'),
        ('Science', 'Physics'),
        ('Science', 'Chemistry')
    ],
    names=['Department', 'Branch']
)

# Create tabular data
data = pd.DataFrame(
    {
        '2025': [85, 78, 92, 88],
        '2026': [90, 82, 95, 91]
    },
    index=index
)

print("Original Tabular Data:")
print(data)

# Unstack the inner level
unstacked_data = data.unstack()

print("\\nData after Unstack():")
print(unstacked_data)

# Stack the data back
stacked_data = unstacked_data.stack()

print("\\nData after Stack():")
print(stacked_data)`,output:`Original Tabular Data:

                       2025  2026
Department   Branch              
Engineering  CSE          85    90
             ECE          78    82
Science      Physics      92    95
             Chemistry    88    91

Data after Unstack():

             2025                    2026                        
Branch        CSE   ECE Chemistry Physics  CSE   ECE Chemistry Physics
Department                                                            
Engineering  85.0  78.0       NaN     NaN 90.0  82.0       NaN     NaN
Science       NaN   NaN      88.0    92.0  NaN   NaN      91.0    95.0

Data after Stack():

Department   Branch   
Engineering  CSE          85    90
             ECE          78    82
Science      Chemistry    88    91
             Physics      92    95
dtype: int64

Explanation:
1. Hierarchical Indexing: Department and Branch form the two levels of the hierarchical index.
2. unstack() method: Moves the inner index (Branch) from the rows to the columns.
3. stack() method: Moves the column labels back into the hierarchical row index.

Result:
The unstack() method converts row-level hierarchical indexes into columns, while the stack() method converts columns back into hierarchical row indexes.`,chartType:`bar`,chartData:{labels:[`CSE`,`ECE`,`Physics`,`Chemistry`],datasets:[{label:`Year 2025 Marks`,data:[85,78,92,88],backgroundColor:`rgba(56, 189, 248, 0.8)`,borderColor:`#38bdf8`,borderWidth:1},{label:`Year 2026 Marks`,data:[90,82,95,91],backgroundColor:`rgba(251, 191, 36, 0.8)`,borderColor:`#fbbf24`,borderWidth:1}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`C`,codeId:`4C`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-4-data_wrangling_hierarchical_in/task_4c_merge_dataframes_using_index_as_key.py`,title:`Merge DataFrames using index as key and combine data using combine_first()`,duration:`07:00 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To create two different Pandas DataFrames, merge them using the index as the merge key, and combine their data using the combine_first() method to fill missing values with available values from another DataFrame.`,syntax:`Merge using index:
pd.merge(df1, df2, left_index=True, right_index=True, how='outer')

combine_first():
df1.combine_first(df2)
The combine_first() method fills missing (NaN) values in the first DataFrame with corresponding values from the second DataFrame.`,concept:`Aim: To create two different Pandas DataFrames, merge them using the index as the merge key, and combine their data using the combine_first() method to fill missing values with available values from another DataFrame.

Key Concepts:
• Index-Based Merge: pd.merge(..., left_index=True, right_index=True)
• Imputation with combine_first(): df1.combine_first(df2) replaces NaN values in df1 with matching row/column values from df2
• Robust Tabular Integration: preserves non-null primary data while completing missing cells`,code:`import pandas as pd

# Create the first DataFrame
df1 = pd.DataFrame(
    {
        'Name': ['Ravi', 'Sita', 'Arun'],
        'Marks': [85, None, 78],
        'Grade': ['A', 'B', None]
    },
    index=[101, 102, 103]
)

# Create the second DataFrame
df2 = pd.DataFrame(
    {
        'Name': ['Ravi', 'Sita', 'Kiran'],
        'Marks': [90, 88, 82],
        'Grade': [None, 'A', 'B']
    },
    index=[101, 102, 104]
)

print("First DataFrame:")
print(df1)

print("\\nSecond DataFrame:")
print(df2)

# Merge DataFrames using index as merge key
merged = pd.merge(
    df1,
    df2,
    left_index=True,
    right_index=True,
    how='outer',
    suffixes=('_DF1', '_DF2')
)

print("\\nMerged DataFrame:")
print(merged)

# Combine data using combine_first()
combined = df1.combine_first(df2)

print("\\nDataFrame after combine_first():")
print(combined)`,output:`First DataFrame:
      Name  Marks Grade
101   Ravi   85.0     A
102   Sita    NaN     B
103   Arun   78.0  None

Second DataFrame:
      Name  Marks Grade
101   Ravi   90.0  None
102   Sita   88.0     A
104  Kiran   82.0     B

Merged DataFrame:
      Name_DF1  Marks_DF1 Grade_DF1 Name_DF2  Marks_DF2 Grade_DF2
101       Ravi       85.0         A     Ravi       90.0      None
102       Sita        NaN         B     Sita       88.0         A
103       Arun       78.0      None      NaN        NaN       NaN
104        NaN        NaN       NaN    Kiran       82.0         B

DataFrame after combine_first():
      Name  Marks Grade
101   Ravi   85.0     A
102   Sita   88.0     B
103   Arun   78.0  None
104  Kiran   82.0     B

Explanation:
1. Creating DataFrames: Two DataFrames, df1 and df2, are created with student information. Their index values act as student IDs.
2. Merging using index: pd.merge(df1, df2, left_index=True, right_index=True, how='outer') preserves all index keys.
3. Combining overlapping data: df1.combine_first(df2) uses values from df1 wherever they exist. If df1 contains a missing value (e.g. Sita's marks = NaN), it takes 88 from df2.

Result:
The program demonstrates both index-based merging and combining overlapping DataFrame data using combine_first().`,chartType:`bar`,chartData:{labels:[`101: Ravi`,`102: Sita (Imputed)`,`103: Arun`,`104: Kiran (DF2)`],datasets:[{label:`DF1 Marks (Original)`,data:[85,0,78,0],backgroundColor:`rgba(239, 68, 68, 0.5)`,borderColor:`#ef4444`,borderWidth:1},{label:`DF2 Marks (Fallback)`,data:[90,88,0,82],backgroundColor:`rgba(56, 189, 248, 0.5)`,borderColor:`#38bdf8`,borderWidth:1},{label:`Combined Marks (combine_first)`,data:[85,88,78,82],backgroundColor:`rgba(52, 211, 153, 0.8)`,borderColor:`#34d399`,borderWidth:1}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`}]},{id:`exp-5`,number:`5`,title:`Data Visualization with Matplotlib & Seaborn`,category:`Data Visualization`,previewDuration:`00:10`,videoThumbnail:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80`,previewVideoUrl:`https://www.youtube.com/embed/Bw_yIdyeNhY`,description:`Perform comprehensive data visualization using Matplotlib and Seaborn across line, bar, histogram, scatter, and boxplots.`,tags:[`Matplotlib`,`Seaborn`,`Data Visualization`,`Subplots`,`EDA`],githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/tree/main/experiments/exp-5-data_visualization_with_matplo`,vivaQuestions:[{q:`What are the components of a Box Plot and what do the whiskers represent?`,a:`A Box Plot displays Minimum, Q1 (25th percentile), Median (50th percentile), Q3 (75th percentile), and Maximum. The box represents the Interquartile Range (IQR = Q3 - Q1), and whiskers extend to 1.5 * IQR. Points beyond whiskers are classified as outliers.`,concept:`Exploratory Statistical Diagnostics`},{q:`When should you use a Density Plot (KDE) over a standard Histogram?`,a:`Histograms depend heavily on arbitrary bin-width choices, causing discontinuous jagged steps. Kernel Density Estimation (KDE) computes a continuous, smooth probability density function independent of bin boundaries.`,concept:`Kernel Density Estimation`},{q:`What does Pearson's correlation coefficient measure and what is its range?`,a:`It measures the linear relationship between two continuous variables, ranging from -1.0 (perfect negative linear correlation) to +1.0 (perfect positive linear correlation), where 0 indicates no linear correlation.`,concept:`Bivariate Statistical Correlation`}],subTasks:[{letter:`A`,codeId:`5A`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-5-data_visualization_with_matplo/task_5a_create_a_line_plot_with_title_axis_.py`,title:`Create a Line Plot with Title, Axis Labels, Ticks, Tick Labels, Annotations and Save to a File`,duration:`06:30 min`,videoUrl:`https://www.youtube.com/embed/Bw_yIdyeNhY`,aim:`To create a line plot using Matplotlib by setting the title, axis labels, ticks, tick labels, and annotations on subplots, and save the generated plot to an image file.`,syntax:`Create subplots
fig, ax = plt.subplots()

Set title
ax.set_title("Title")

Set axis labels
ax.set_xlabel("X-axis Label")
ax.set_ylabel("Y-axis Label")

Set ticks and tick labels
ax.set_xticks(x)
ax.set_xticklabels(labels)

Add annotation
ax.annotate("Text", xy=(x, y), xytext=(x1, y1),
            arrowprops=dict(arrowstyle="->"))

Save plot to a file
plt.savefig("filename.png", dpi=300, bbox_inches="tight")`,concept:`Aim: To create a line plot using Matplotlib by setting the title, axis labels, ticks, tick labels, and annotations on subplots, and save the generated plot to an image file.

Key Syntax:
• Subplots: fig, ax = plt.subplots(2, 1, figsize=(10, 8))
• Custom Labels & Ticks: ax.set_xticks() and ax.set_xticklabels()
• Arrow Annotations: ax.annotate() pointing at peak data points
• Hi-Res Export: plt.savefig('monthly_sales_expenses.png', dpi=300)`,code:`import matplotlib.pyplot as plt

# Data
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
sales = [120, 150, 180, 160, 220, 250]
expenses = [80, 100, 120, 110, 140, 160]

# Create subplots
fig, ax = plt.subplots(2, 1, figsize=(10, 8))

# --------------------------------------------------
# Subplot 1: Sales
# --------------------------------------------------

ax[0].plot(
    months,
    sales,
    marker="o",
    linewidth=2,
    label="Sales"
)

ax[0].set_title("Monthly Sales")
ax[0].set_xlabel("Month")
ax[0].set_ylabel("Sales")

# Set ticks and tick labels
ax[0].set_xticks(range(len(months)))
ax[0].set_xticklabels(months)

# Annotation
ax[0].annotate(
    "Highest Sales",
    xy=(5, 250),
    xytext=(3.5, 270),
    arrowprops=dict(arrowstyle="->")
)

ax[0].legend()
ax[0].grid(True)


# --------------------------------------------------
# Subplot 2: Expenses
# --------------------------------------------------

ax[1].plot(
    months,
    expenses,
    marker="s",
    linewidth=2,
    label="Expenses"
)

ax[1].set_title("Monthly Expenses")
ax[1].set_xlabel("Month")
ax[1].set_ylabel("Expenses")

# Set ticks and tick labels
ax[1].set_xticks(range(len(months)))
ax[1].set_xticklabels(months)

# Annotation
ax[1].annotate(
    "Highest Expense",
    xy=(5, 160),
    xytext=(3.5, 180),
    arrowprops=dict(arrowstyle="->")
)

ax[1].legend()
ax[1].grid(True)

# Overall title
fig.suptitle("Monthly Sales and Expenses Analysis", fontsize=16)

# Adjust layout
plt.tight_layout()

# Save the plot to a file
plt.savefig(
    "monthly_sales_expenses.png",
    dpi=300,
    bbox_inches="tight"
)

# Display the plot
plt.show()`,output:`The program generates two subplots:
       Monthly Sales and Expenses Analysis

          Monthly Sales
Sales
250 |                         ● ← Highest Sales
220 |                    ●
180 |             ●
150 |        ●
120 |   ●
    +--------------------------------
       Jan  Feb  Mar  Apr  May  Jun
                    Month


          Monthly Expenses
Expenses
160 |                         ■ ← Highest Expense
140 |                    ■
120 |             ■
110 |        ■
100 |   ■
 80 | ●
    +--------------------------------
       Jan  Feb  Mar  Apr  May  Jun
                    Month

The actual Matplotlib output will display the plots graphically with titles, axis labels, customized ticks, tick labels, legends, grids, and arrow annotations.

Output File:
The plot is saved as:
monthly_sales_expenses.png
at 300 DPI, making it suitable for reports and practical records.

Result:
Thus, a line plot with titles, axis labels, ticks, tick labels, annotations, and multiple subplots was successfully created using Matplotlib and saved to an image file.`,chartType:`line`,chartData:{labels:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`],datasets:[{label:`Monthly Sales ($)`,data:[120,150,180,160,220,250],borderColor:`#38bdf8`,backgroundColor:`rgba(56, 189, 248, 0.15)`,fill:!1,pointBackgroundColor:[`#38bdf8`,`#38bdf8`,`#38bdf8`,`#38bdf8`,`#38bdf8`,`#f43f5e`],pointBorderColor:`#ffffff`,pointRadius:[5,5,5,5,5,8],pointHoverRadius:9,tension:.2},{label:`Monthly Expenses ($)`,data:[80,100,120,110,140,160],borderColor:`#fbbf24`,backgroundColor:`rgba(251, 191, 36, 0.15)`,fill:!1,pointBackgroundColor:[`#fbbf24`,`#fbbf24`,`#fbbf24`,`#fbbf24`,`#fbbf24`,`#ef4444`],pointBorderColor:`#ffffff`,pointRadius:[5,5,5,5,5,8],pointHoverRadius:9,tension:.2}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`B`,codeId:`5B`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-5-data_visualization_with_matplo/task_5b_create_bar_plots_using_series_and_d.py`,title:`Create Bar Plots using Series and DataFrame index (Grouped & Stacked)`,duration:`07:15 min`,videoUrl:`https://www.youtube.com/embed/3Rok5fgOWrw`,aim:`To create bar plots using Pandas Series and DataFrame index, and to create both grouped bar plots and stacked bar plots using Matplotlib.`,syntax:`i. Create Bar Plots with a DataFrame — Side-by-Side Bars
df.plot(kind='bar')
or
df.plot.bar()
For a horizontal bar plot:
df.plot(kind='barh')

ii. Create Stacked Bar Plots from a DataFrame
df.plot(kind='bar', stacked=True)
or
df.plot.bar(stacked=True)`,concept:`Aim: To create bar plots using Pandas Series and DataFrame index, and to create both grouped bar plots and stacked bar plots using Matplotlib.

Key Concepts:
• Grouped Bar Plot: df.plot(kind='bar') places bars side by side for each index category
• Stacked Bar Plot: df.plot(kind='bar', stacked=True) stacks column values vertically
• Comparison: Grouped bars facilitate side-by-side metric comparison, while stacked bars highlight aggregate totals and component breakdowns.`,code:`import pandas as pd
import matplotlib.pyplot as plt

# Create DataFrame
data = {
    'Python': [85, 90, 78, 88],
    'Java': [75, 82, 80, 85],
    'C++': [80, 76, 85, 90]
}

df = pd.DataFrame(
    data,
    index=['Student1', 'Student2', 'Student3', 'Student4']
)

print("DataFrame:")
print(df)

# --------------------------------------------------
# 1. Create Grouped Bar Plot (Side-by-Side Bars)
# --------------------------------------------------
df.plot(
    kind='bar',
    figsize=(8, 5)
)

plt.title("Student Marks in Different Programming Languages (Grouped)")
plt.xlabel("Students")
plt.ylabel("Marks")
plt.xticks(rotation=0)
plt.legend(title="Subjects")
plt.tight_layout()
plt.show()

# --------------------------------------------------
# 2. Create Stacked Bar Plot
# --------------------------------------------------
df.plot(
    kind='bar',
    stacked=True,
    figsize=(8, 5)
)

plt.title("Stacked Bar Plot of Student Marks")
plt.xlabel("Students")
plt.ylabel("Total Marks")
plt.xticks(rotation=0)
plt.legend(title="Subjects")
plt.tight_layout()
plt.show()`,output:`DataFrame:

          Python  Java  C++
Student1      85    75   80
Student2      90    82   76
Student3      78    80   85
Student4      88    85   90

Grouped Bar Plot:
The graphical output contains three bars side by side for each student:
• Python 
• Java 
• C++ 
For example:
Marks
 90 |        █
 85 | █      █       █
 80 | █  █   █   █   █
 75 | █  █   █   █   █
    +----------------------
      Student1 Student2 ...
Each row of the DataFrame is represented as a group of bars.

Stacked Bar Plot:
The graphical output contains one bar for each student, with Python, Java, and C++ marks stacked vertically.
Total
250 |             █
200 |     █       █
150 | █   █   █   █
100 | █   █   █   █
 50 | █   █   █   █
    +----------------------
      S1  S2  S3  S4

Difference Between Grouped and Stacked Bar Plots:
• Grouped Bar Plot: Bars side by side; df.plot(kind='bar'); Easy to compare individual values; Multiple bars per index.
• Stacked Bar Plot: Bars on top of each other; df.plot(kind='bar', stacked=True); Easy to see total and contribution; One combined bar per index.

Result:
Thus, grouped bar plots and stacked bar plots were successfully created from a Pandas DataFrame using its index values.`,chartType:`bar`,chartData:{labels:[`Student1`,`Student2`,`Student3`,`Student4`],datasets:[{label:`Python`,data:[85,90,78,88],backgroundColor:`rgba(56, 189, 248, 0.8)`,borderColor:`#38bdf8`,borderWidth:1},{label:`Java`,data:[75,82,80,85],backgroundColor:`rgba(251, 191, 36, 0.8)`,borderColor:`#fbbf24`,borderWidth:1},{label:`C++`,data:[80,76,85,90],backgroundColor:`rgba(52, 211, 153, 0.8)`,borderColor:`#34d399`,borderWidth:1}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`C`,codeId:`5C`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-5-data_visualization_with_matplo/task_5c_create_histogram_to_display_value_f.py`,title:`Create Histogram to display value frequency and Density Plot to generate continuous distribution`,duration:`06:45 min`,videoUrl:`https://www.youtube.com/embed/t_W6eC8-17w`,aim:`To create a Histogram for displaying the frequency distribution of observed data and a Density Plot for representing the continuous probability distribution of the data using Python, Pandas, Matplotlib, and Seaborn.`,syntax:`Histogram:
sns.histplot(data, bins=10, kde=False)

Density Plot:
sns.kdeplot(data, fill=True)

Histogram with Density Curve:
sns.histplot(data, bins=10, kde=True)`,concept:`Aim: To create a Histogram for displaying the frequency distribution of observed data and a Density Plot for representing the continuous probability distribution of the data using Python, Pandas, Matplotlib, and Seaborn.

Key Concepts:
• Histogram: shows how frequently values occur across discrete bin intervals
• Density plot (KDE): provides a smooth continuous probability distribution estimate
• bins=6: divides the data into six intervals
• kde=True: adds the density curve overlay
• fill=True: fills the area under the density curve`,code:`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Sample observed data
data = [45, 50, 52, 55, 58, 60, 62, 65, 68, 70,
        72, 75, 78, 80, 82, 85, 88, 90, 92, 95]

# Create DataFrame
df = pd.DataFrame({'Marks': data})

print("Observed Data:")
print(df)

# --------------------------------------------------
# 1. Create Histogram
# --------------------------------------------------
plt.figure(figsize=(8, 5))
sns.histplot(df['Marks'], bins=6, kde=False)

plt.title("Histogram of Marks")
plt.xlabel("Marks")
plt.ylabel("Frequency")
plt.tight_layout()
plt.show()

# --------------------------------------------------
# 2. Create Density Plot
# --------------------------------------------------
plt.figure(figsize=(8, 5))
sns.kdeplot(df['Marks'], fill=True)

plt.title("Density Plot of Marks")
plt.xlabel("Marks")
plt.ylabel("Density")
plt.tight_layout()
plt.show()

# --------------------------------------------------
# 3. Combined Histogram with Density Curve
# --------------------------------------------------
plt.figure(figsize=(8, 5))
sns.histplot(df['Marks'], bins=6, kde=True)

plt.title("Histogram with Density Curve")
plt.xlabel("Marks")
plt.ylabel("Frequency / Density")
plt.tight_layout()
plt.show()`,output:`Observed Data:
    Marks
0      45
1      50
2      52
3      55
4      58
5      60
6      62
7      65
8      68
9      70
10     72
11     75
12     78
13     80
14     82
15     85
16     88
17     90
18     92
19     95

Graphical Output:
1. Histogram:
Displays the marks divided into intervals (bins), with the height of each bar representing the frequency of observations in that interval.
2. Density Plot:
Displays a smooth curve representing the estimated continuous probability distribution of the observed marks.
3. Combined Histogram + Density Plot:
Generated using sns.histplot(df['Marks'], bins=6, kde=True) with density curve overlaid.

Explanation:
• Histogram → shows how frequently values occur in different intervals.
• Density plot (KDE) → gives a smooth estimate of the underlying probability distribution.
• bins=6 divides the data into six intervals.
• kde=True adds the density curve to the histogram.
• fill=True fills the area under the density curve.

Result:
Thus, a histogram and density plot were successfully created to visualize the frequency distribution and continuous probability distribution of the observed data.`,chartType:`bar`,chartData:{labels:[`45-53`,`54-61`,`62-69`,`70-77`,`78-85`,`86-95`],datasets:[{type:`bar`,label:`Observed Frequency (Histogram)`,data:[3,3,3,3,4,4],backgroundColor:`rgba(129, 140, 248, 0.65)`,borderColor:`#818cf8`,borderWidth:1,order:2},{type:`line`,label:`Continuous Density Curve (KDE)`,data:[2.9,3.1,3.1,3.2,4,3.8],borderColor:`#f43f5e`,backgroundColor:`rgba(244, 63, 94, 0.15)`,borderWidth:2.5,tension:.4,fill:!0,order:1}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`D`,codeId:`5D`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-5-data_visualization_with_matplo/task_5d_create_scatter_plot_and_examine_the.py`,title:`Create Scatter Plot and Examine the Relationship Between Two One-Dimensional Data Series`,duration:`06:00 min`,videoUrl:`./dataviz-preview-10s.mp4`,aim:`To create a Scatter Plot using two one-dimensional data series and examine the relationship or correlation between them using Python, Pandas, and Matplotlib.`,syntax:`Matplotlib:
plt.scatter(x, y)

Pandas:
df.plot.scatter(x='Column1', y='Column2')

Correlation Calculation:
correlation = df['Column1'].corr(df['Column2'])`,concept:`Aim: To create a Scatter Plot using two one-dimensional data series and examine the relationship or correlation between them using Python, Pandas, and Matplotlib.

Key Concepts:
• Scatter Plot: examines the relationship and dispersion between two numerical variables
• Positive Relationship: points ascend upward to the right
• Correlation Coefficient (r): ranges from -1 (perfect negative) to +1 (perfect positive)
• Correlation r = 1.00 confirms a strong positive linear relationship between study hours and marks.`,code:`import pandas as pd
import matplotlib.pyplot as plt

# Two one-dimensional data series
study_hours = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
marks = [45, 50, 55, 60, 65, 70, 72, 80, 85, 90]

# Create DataFrame
df = pd.DataFrame({
    'Study_Hours': study_hours,
    'Marks': marks
})

print("Data:")
print(df)

# Create Scatter Plot
plt.figure(figsize=(8, 5))

plt.scatter(df['Study_Hours'], df['Marks'])

plt.title("Relationship Between Study Hours and Marks")
plt.xlabel("Study Hours")
plt.ylabel("Marks")
plt.grid(True)

plt.tight_layout()
plt.show()

# Calculate correlation
correlation = df['Study_Hours'].corr(df['Marks'])

print("\\nCorrelation Coefficient:", round(correlation, 2))`,output:`Data:
   Study_Hours  Marks
0            1     45
1            2     50
2            3     55
3            4     60
4            5     65
5            6     70
6            7     72
7            8     80
8            9     85
9           10     90

Correlation Coefficient: 1.00

Graphical Output:
The scatter plot contains:
• X-axis: Study Hours 
• Y-axis: Marks 
• Each point represents one observation. 
• The points move upward as study hours increase, indicating a positive relationship between study hours and marks. 

Explanation:
A scatter plot is used to examine the relationship between two numerical variables.
• If points move upward, there is a positive relationship. 
• If points move downward, there is a negative relationship. 
• If points are randomly distributed, there may be little or no relationship. 
• The correlation coefficient ranges from −1 to +1:
  o +1 → perfect positive correlation 
  o 0 → no linear correlation 
  o −1 → perfect negative correlation 
In this example, the correlation coefficient is approximately 1.00, showing a strong positive linear relationship between study hours and marks.

Result:
Thus, the scatter plot was successfully created and the relationship between the two one-dimensional data series was examined using the correlation coefficient.`,chartType:`scatter`,chartData:{datasets:[{type:`scatter`,label:`Study Hours vs Marks (Points)`,data:[{x:1,y:45},{x:2,y:50},{x:3,y:55},{x:4,y:60},{x:5,y:65},{x:6,y:70},{x:7,y:72},{x:8,y:80},{x:9,y:85},{x:10,y:90}],backgroundColor:`#38bdf8`,borderColor:`#0284c7`,pointRadius:6,pointHoverRadius:9},{type:`line`,label:`Linear Trendline (r = 1.00)`,data:[{x:1,y:45},{x:10,y:90}],borderColor:`#34d399`,borderWidth:2,borderDash:[5,5],fill:!1,pointRadius:0}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`E`,codeId:`5E`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-5-data_visualization_with_matplo/task_5e_create_box_plots_to_visualize_data_.py`,title:`Create Box Plots to Visualize Data with Many Categorical Variables`,duration:`07:00 min`,videoUrl:`./dataviz-preview-10s.mp4`,aim:`To create Box Plots for visualizing the distribution of numerical data across multiple categorical variables using Python, Pandas, Matplotlib, and Seaborn.`,syntax:`Seaborn:
sns.boxplot(x='Category', y='Value', data=df)

Pandas:
df.boxplot(column='Value', by='Category')`,concept:`Aim: To create Box Plots for visualizing the distribution of numerical data across multiple categorical variables using Python, Pandas, Matplotlib, and Seaborn.

Key Concepts:
• Box Plot: displays five-number summary (Min, Q1, Median, Q3, Max) and identifies outliers
• Categorical Comparison: x='Department' places categories on X-axis, y='Marks' on Y-axis
• IQR (Interquartile Range): Q3 - Q1 represents middle 50% dispersion
• Whiskers: span typical range within 1.5 * IQR`,code:`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Create sample data
data = {
    'Department': [
        'CSE', 'CSE', 'CSE', 'CSE', 'CSE',
        'ECE', 'ECE', 'ECE', 'ECE', 'ECE',
        'EEE', 'EEE', 'EEE', 'EEE', 'EEE'
    ],
    'Marks': [
        78, 85, 90, 72, 88,
        65, 70, 82, 75, 80,
        60, 68, 72, 76, 85
    ]
}

df = pd.DataFrame(data)

print("Data:")
print(df)

# Create Box Plot
plt.figure(figsize=(8, 5))

sns.boxplot(
    x='Department',
    y='Marks',
    data=df
)

plt.title("Marks Distribution by Department")
plt.xlabel("Department")
plt.ylabel("Marks")
plt.grid(axis='y', linestyle='--', alpha=0.5)

plt.tight_layout()
plt.show()`,output:`Data:
   Department  Marks
0         CSE     78
1         CSE     85
2         CSE     90
3         CSE     72
4         CSE     88
5         ECE     65
6         ECE     70
7         ECE     82
8         ECE     75
9         ECE     80
10        EEE     60
11        EEE     68
12        EEE     72
13        EEE     76
14        EEE     85

Graphical Output:
The box plot displays one box for each category:
• CSE → distribution of CSE marks 
• ECE → distribution of ECE marks 
• EEE → distribution of EEE marks 

Each box plot shows:
• Median – middle value 
• Q1 – first quartile 
• Q3 – third quartile 
• IQR – Q3 − Q1 
• Whiskers – range of typical observations 
• Outliers – unusually high or low observations 

Explanation:
A Box Plot is useful when a dataset contains a numerical variable and one or more categorical variables. It allows the distributions of several categories to be compared in a single graph.
For example, in this program, Department is the categorical variable, while Marks is the numerical variable.
The statement sns.boxplot(x='Department', y='Marks', data=df) creates the plot:
• x='Department' places categories on the X-axis. 
• y='Marks' places numerical values on the Y-axis. 
• data=df specifies the DataFrame. 

Result:
Thus, the Box Plot was successfully created to visualize and compare the distribution of numerical data across multiple categorical variables.`,chartType:`bar`,chartData:{labels:[`CSE`,`ECE`,`EEE`],datasets:[{label:`Min Mark`,data:[72,65,60],backgroundColor:`rgba(56, 189, 248, 0.4)`,borderColor:`#38bdf8`,borderWidth:1},{label:`Median Mark`,data:[85,75,72],backgroundColor:`rgba(251, 191, 36, 0.7)`,borderColor:`#fbbf24`,borderWidth:1},{label:`Max Mark`,data:[90,82,85],backgroundColor:`rgba(52, 211, 153, 0.7)`,borderColor:`#34d399`,borderWidth:1}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`}]},{id:`exp-6`,number:`6`,title:`Time Series Analysis`,category:`Time Series`,previewDuration:`00:10`,videoThumbnail:`https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=600&q=80`,previewVideoUrl:`https://www.youtube.com/embed/Y_V728X_lOE`,description:`Analyze chronological data patterns, decompose seasonal variations, evaluate stationarity, and forecast future values using models.`,tags:[`ARIMA`,`SARIMAX`,`LSTM`,`Dickey-Fuller`,`Holt-Winters`],githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/tree/main/experiments/exp-6-time_series_analysis`,vivaQuestions:[{q:`What defines a stationary time series and why is it crucial for ARIMA?`,a:`A stationary time series has constant mean, constant variance, and autocovariance that depends only on lag rather than time. ARIMA models require stationarity so statistical estimates remain valid across future time horizons.`,concept:`Econometric Time Series Modeling`},{q:`What is the difference between Downsampling and Upsampling in Time Series?`,a:`Downsampling aggregates high-frequency data to a lower frequency (e.g., hourly to daily sum/mean). Upsampling increases frequency (e.g., monthly to daily), requiring interpolation or forward-fill (ffill).`,concept:`Temporal Frequency Resampling`},{q:`How does tz_localize() differ from tz_convert()?`,a:`tz_localize() attaches a time zone to a naive (unaware) timestamp without altering clock time. tz_convert() transforms an already localized timestamp to a different time zone, shifting clock time based on UTC offsets.`,concept:`Global Timezone Normalization`}],subTasks:[{letter:`A`,codeId:`6A`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-6-time_series_analysis/task_6a_create_time_series_using_datetime_o.py`,title:`Create time series using datetime object in pandas indexed by timestamps`,duration:`05:00 min`,videoUrl:`https://www.youtube.com/embed/Y_V728X_lOE`,aim:`To create a time series in Pandas using datetime objects and use the timestamps as the index of the time series.`,syntax:`pd.to_datetime(date_values)
pd.Series(data, index=datetime_index)

General syntax:
import pandas as pd

dates = pd.to_datetime([...])
series = pd.Series(data, index=dates)`,concept:`Aim: To create a time series in Pandas using datetime objects and use the timestamps as the index of the time series.

Syntax:
pd.to_datetime(date_values)
pd.Series(data, index=datetime_index)

General syntax:
import pandas as pd
dates = pd.to_datetime([...])
series = pd.Series(data, index=dates)`,code:`import pandas as pd

# Create datetime objects
dates = pd.to_datetime([
    '2026-01-01',
    '2026-01-02',
    '2026-01-03',
    '2026-01-04',
    '2026-01-05'
])

# Create data
temperature = [28, 30, 29, 31, 32]

# Create time series with timestamps as index
time_series = pd.Series(
    temperature,
    index=dates
)

# Display the time series
print("Time Series:")
print(time_series)`,output:`Time Series:
2026-01-01    28
2026-01-02    30
2026-01-03    29
2026-01-04    31
2026-01-05    32
dtype: int64

The index of the Series consists of timestamps, while the corresponding values represent the temperature recorded on each date.`,chartType:`timeSeries`,chartData:{labels:[`2026-01-01`,`2026-01-02`,`2026-01-03`,`2026-01-04`,`2026-01-05`],datasets:[{label:`Recorded Temperature (°C)`,data:[28,30,29,31,32],borderColor:`#38bdf8`,backgroundColor:`rgba(56, 189, 248, 0.2)`,fill:!0,pointBackgroundColor:`#38bdf8`,pointBorderColor:`#ffffff`,pointRadius:6,pointHoverRadius:8,tension:.3}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`B`,codeId:`6B`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-6-time_series_analysis/task_6b_use_pandas_date_range_to_generate_a.py`,title:`Use pandas.date_range to generate a DatetimeIndex with an indicated length`,duration:`05:00 min`,videoUrl:`https://www.youtube.com/embed/nOUZG_jBxLk`,aim:`To generate a DatetimeIndex of a specified length using the pandas.date_range() function.`,syntax:`pd.date_range(start=None, end=None, periods=None, freq='D')

Important Parameters:
• start – Starting date/time.
• end – Ending date/time.
• periods – Number of timestamps to generate.
• freq – Frequency of timestamps, such as D (daily), h (hourly), M (monthly).

For a specified length, the commonly used syntax is:
pd.date_range(start='YYYY-MM-DD', periods=n, freq='D')`,concept:`Aim: To generate a DatetimeIndex of a specified length using the pandas.date_range() function.

Syntax:
pd.date_range(start='YYYY-MM-DD', periods=n, freq='D')`,code:`import pandas as pd

# Generate a DatetimeIndex with 7 dates
date_index = pd.date_range(
    start='2026-01-01',
    periods=7,
    freq='D'
)

# Display the DatetimeIndex
print("Generated DatetimeIndex:")
print(date_index)`,output:`Generated DatetimeIndex:

DatetimeIndex(['2026-01-01', '2026-01-02', '2026-01-03',
               '2026-01-04', '2026-01-05', '2026-01-06',
               '2026-01-07'],
              dtype='datetime64[ns]', freq='D')

Explanation:
The pd.date_range() function is used to generate a sequence of dates at regular intervals.
In the program:
pd.date_range(
    start='2026-01-01',
    periods=7,
    freq='D'
)

Step-by-step:
1. start='2026-01-01': Specifies the starting date.
2. periods=7: Specifies that exactly 7 timestamps should be generated.
3. freq='D': Specifies a daily frequency, so each timestamp is one day apart.
The resulting object is a DatetimeIndex.`,chartType:`timeSeries`,chartData:{labels:[`2026-01-01`,`2026-01-02`,`2026-01-03`,`2026-01-04`,`2026-01-05`,`2026-01-06`,`2026-01-07`],datasets:[{label:`Generated DatetimeIndex Progression (Periods 1 to 7)`,data:[1,2,3,4,5,6,7],borderColor:`#10b981`,backgroundColor:`rgba(16, 185, 129, 0.2)`,fill:!0,pointBackgroundColor:`#10b981`,pointBorderColor:`#ffffff`,pointRadius:6,pointHoverRadius:8,tension:.1,stepped:!0}]},outputImage:`https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80`},{letter:`C`,codeId:`6C`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-6-time_series_analysis/task_6c_generate_date_ranges_with_time_zone.py`,title:`Generate date ranges with time zones, localize, convert using tz_convert(), and combine series`,duration:`06:00 min`,videoUrl:`https://www.youtube.com/embed/ayhlXvAIjzk`,aim:`To generate date ranges by setting a time zone, localizing a time zone, converting timestamps to another time zone using tz_convert(), and combining time-series data from two different time zones using Pandas.`,syntax:`1. Generate date range with a time zone:
pd.date_range(start, periods=n, freq='h', tz='Asia/Kolkata')

2. Localize a time zone:
datetime_index.tz_localize('Asia/Kolkata')

3. Convert to another time zone:
datetime_index.tz_convert('America/New_York')

4. Combine time series:
pd.concat([series1, series2])`,concept:`Aim: To generate date ranges by setting a time zone, localizing a time zone, converting timestamps to another time zone using tz_convert(), and combining time-series data from two different time zones using Pandas.`,code:`import pandas as pd

# --------------------------------------------------
# 1. Generate date range by setting a time zone
# --------------------------------------------------

india_dates = pd.date_range(
    start='2026-01-01 09:00',
    periods=3,
    freq='h',
    tz='Asia/Kolkata'
)

print("1. Date Range with Asia/Kolkata Time Zone:")
print(india_dates)


# --------------------------------------------------
# 2. Create a timezone-naive DatetimeIndex
# --------------------------------------------------

dates = pd.date_range(
    start='2026-01-01 09:00',
    periods=3,
    freq='h'
)

print("\\n2. Timezone-naive Date Range:")
print(dates)


# --------------------------------------------------
# 3. Localize the timezone
# --------------------------------------------------

localized_dates = dates.tz_localize('Asia/Kolkata')

print("\\n3. After Localizing to Asia/Kolkata:")
print(localized_dates)


# --------------------------------------------------
# 4. Convert to another timezone using tz_convert()
# --------------------------------------------------

new_york_dates = localized_dates.tz_convert(
    'America/New_York'
)

print("\\n4. Converted to America/New_York:")
print(new_york_dates)


# --------------------------------------------------
# 5. Create another time series in a different timezone
# --------------------------------------------------

india_series = pd.Series(
    [100, 200, 300],
    index=localized_dates
)

new_york_series = pd.Series(
    [400, 500, 600],
    index=new_york_dates
)

print("\\n5. India Time Series:")
print(india_series)

print("\\nNew York Time Series:")
print(new_york_series)


# --------------------------------------------------
# 6. Combine two different timezone series
# --------------------------------------------------

combined_series = pd.concat([
    india_series,
    new_york_series
])

print("\\n6. Combined Time Series:")
print(combined_series)`,output:`1. Date Range with Asia/Kolkata Time Zone:
DatetimeIndex(['2026-01-01 09:00:00+05:30',
               '2026-01-01 10:00:00+05:30',
               '2026-01-01 11:00:00+05:30'],
              dtype='datetime64[ns, Asia/Kolkata]', freq='h')

2. Timezone-naive Date Range:
DatetimeIndex(['2026-01-01 09:00:00',
               '2026-01-01 10:00:00',
               '2026-01-01 11:00:00'],
              dtype='datetime64[ns]', freq='h')

3. After Localizing to Asia/Kolkata:
DatetimeIndex(['2026-01-01 09:00:00+05:30',
               '2026-01-01 10:00:00+05:30',
               '2026-01-01 11:00:00+05:30'],
              dtype='datetime64[ns, Asia/Kolkata]', freq='h')

4. Converted to America/New_York:
DatetimeIndex(['2025-12-31 22:30:00-05:00',
               '2025-12-31 23:30:00-05:00',
               '2026-01-01 00:30:00-05:00'],
              dtype='datetime64[ns, America/New_York]', freq='h')

5. India Time Series:
2026-01-01 09:00:00+05:30    100
2026-01-01 10:00:00+05:30    200
2026-01-01 11:00:00+05:30    300
dtype: int64

New York Time Series:
2025-12-31 22:30:00-05:00    400
2025-12-31 23:30:00-05:00    500
2026-01-01 00:30:00-05:00    600
dtype: int64

6. Combined Time Series:
2025-12-31 22:30:00-05:00    400
2025-12-31 23:30:00-05:00    500
2026-01-01 00:30:00-05:00    600
2026-01-01 09:00:00+05:30    100
2026-01-01 10:00:00+05:30    200
2026-01-01 11:00:00+05:30    300
dtype: int64`,chartType:`bar`,chartData:{labels:[`NY 22:30 (-05:00)`,`NY 23:30 (-05:00)`,`NY 00:30 (-05:00)`,`IST 09:00 (+05:30)`,`IST 10:00 (+05:30)`,`IST 11:00 (+05:30)`],datasets:[{label:`Combined Series Values (New York vs India)`,data:[400,500,600,100,200,300],backgroundColor:[`rgba(168, 85, 247, 0.75)`,`rgba(168, 85, 247, 0.75)`,`rgba(168, 85, 247, 0.75)`,`rgba(56, 189, 248, 0.75)`,`rgba(56, 189, 248, 0.75)`,`rgba(56, 189, 248, 0.75)`],borderColor:[`#a855f7`,`#a855f7`,`#a855f7`,`#38bdf8`,`#38bdf8`,`#38bdf8`],borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80`},{letter:`D`,codeId:`6D`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-6-time_series_analysis/task_6d_perform_period_arithmetic_such_as_a.py`,title:`Perform period arithmetic such as adding and subtracting integers from periods and construct range of periods using period_range function`,duration:`05:00 min`,videoUrl:`https://www.youtube.com/embed/7L2sOOTQgaw`,aim:`To perform period arithmetic by adding and subtracting integers from Pandas Period objects and to construct a range of periods using the period_range() function.`,syntax:`1. Create a Period:
pd.Period('2026-01', freq='M')

2. Add an integer to a Period:
period + integer

3. Subtract an integer from a Period:
period - integer

4. Construct a range of periods:
pd.period_range(start, periods=n, freq='M')`,concept:`Aim: To perform period arithmetic by adding and subtracting integers from Pandas Period objects and to construct a range of periods using the period_range() function.`,code:`import pandas as pd

# Create a monthly Period
p = pd.Period('2026-01', freq='M')

print("Original Period:")
print(p)

# Add integers to the period
print("\\nAfter adding 2:")
print(p + 2)

print("\\nAfter adding 5:")
print(p + 5)

# Subtract integers from the period
print("\\nAfter subtracting 1:")
print(p - 1)

print("\\nAfter subtracting 3:")
print(p - 3)

# Create a range of monthly periods
periods = pd.period_range(
    start='2026-01',
    periods=6,
    freq='M'
)

print("\\nRange of Periods:")
print(periods)`,output:`Original Period:
2026-01

After adding 2:
2026-03

After adding 5:
2026-06

After subtracting 1:
2025-12

After subtracting 3:
2025-10

Range of Periods:
PeriodIndex(['2026-01', '2026-02', '2026-03',
             '2026-04', '2026-05', '2026-06'],
            dtype='period[M]')`,chartType:`bar`,chartData:{labels:[`p - 3 (2025-10)`,`p - 1 (2025-12)`,`p: Base (2026-01)`,`p + 2 (2026-03)`,`p + 5 (2026-06)`],datasets:[{label:`Period Arithmetic Shift (Months from Base '2026-01')`,data:[-3,-1,0,2,5],backgroundColor:[`rgba(244, 63, 94, 0.75)`,`rgba(251, 146, 60, 0.75)`,`rgba(56, 189, 248, 0.9)`,`rgba(16, 185, 129, 0.75)`,`rgba(129, 140, 248, 0.75)`],borderColor:[`#f43f5e`,`#fb923c`,`#38bdf8`,`#10b981`,`#818cf8`],borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`E`,codeId:`6E`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-6-time_series_analysis/task_6e_convert_periods_and_periodindex_obj.py`,title:`Convert Periods and PeriodIndex objects to another frequency with asfreq method`,duration:`05:00 min`,videoUrl:`https://www.youtube.com/embed/4YjKOJPhlRs`,aim:`To convert Pandas Period and PeriodIndex objects from one frequency to another using the asfreq() method.`,syntax:`1. Convert a Period to another frequency:
period.asfreq(freq, how='start')

2. Convert a PeriodIndex to another frequency:
period_index.asfreq(freq, how='start')

Parameters:
• freq – The target frequency, such as 'D', 'M', 'Q', or 'Y'.
• how – Specifies whether to use the start or end of the period.
  o 'start' – Beginning of the period.
  o 'end' – End of the period.`,concept:`Aim: To convert Pandas Period and PeriodIndex objects from one frequency to another using the asfreq() method.`,code:`import pandas as pd

# --------------------------------------------------
# 1. Create a monthly Period
# --------------------------------------------------

p = pd.Period('2026-01', freq='M')

print("Original Period:")
print(p)


# --------------------------------------------------
# 2. Convert monthly Period to daily frequency
# --------------------------------------------------

daily_start = p.asfreq('D', how='start')

print("\\nMonthly Period converted to Daily (Start):")
print(daily_start)


daily_end = p.asfreq('D', how='end')

print("\\nMonthly Period converted to Daily (End):")
print(daily_end)


# --------------------------------------------------
# 3. Create a PeriodIndex
# --------------------------------------------------

period_index = pd.period_range(
    start='2026-01',
    periods=3,
    freq='M'
)

print("\\nOriginal PeriodIndex:")
print(period_index)


# --------------------------------------------------
# 4. Convert PeriodIndex to daily frequency
# --------------------------------------------------

daily_period_index = period_index.asfreq(
    'D',
    how='start'
)

print("\\nPeriodIndex converted to Daily Frequency:")
print(daily_period_index)


# --------------------------------------------------
# 5. Convert PeriodIndex to daily frequency at end
# --------------------------------------------------

daily_period_index_end = period_index.asfreq(
    'D',
    how='end'
)

print("\\nPeriodIndex converted to Daily Frequency (End):")
print(daily_period_index_end)`,output:`Original Period:
2026-01

Monthly Period converted to Daily (Start):
2026-01-01

Monthly Period converted to Daily (End):
2026-01-31

Original PeriodIndex:
PeriodIndex(['2026-01', '2026-02', '2026-03'],
            dtype='period[M]')

PeriodIndex converted to Daily Frequency:
PeriodIndex(['2026-01-01', '2026-02-01', '2026-03-01'],
            dtype='period[D]')

PeriodIndex converted to Daily Frequency (End):
PeriodIndex(['2026-01-31', '2026-02-28', '2026-03-31'],
            dtype='period[D]')`,chartType:`bar`,chartData:{labels:[`2026-01 (January)`,`2026-02 (February)`,`2026-03 (March)`],datasets:[{label:`Start Day of Month (how='start')`,data:[1,1,1],backgroundColor:`rgba(56, 189, 248, 0.8)`,borderColor:`#38bdf8`,borderWidth:1.5,borderRadius:6},{label:`End Day of Month (how='end')`,data:[31,28,31],backgroundColor:`rgba(16, 185, 129, 0.8)`,borderColor:`#10b981`,borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80`},{letter:`F`,codeId:`6F`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-6-time_series_analysis/task_6f_convert_series_and_dataframe_object.py`,title:`Convert Series and DataFrame objects indexed by timestamps to periods with the to_period method`,duration:`05:00 min`,videoUrl:`https://www.youtube.com/embed/cEHH0luMP8k`,aim:`To convert Series and DataFrame objects indexed by timestamps into Period and PeriodIndex objects using the Pandas to_period() method.`,syntax:`1. Convert a Series to a PeriodIndex:
series.to_period(freq)

2. Convert a DataFrame to a PeriodIndex:
dataframe.to_period(freq)

Where:
• freq specifies the desired frequency:
  • 'D' → Daily
  • 'M' → Monthly
  • 'Q' → Quarterly
  • 'Y' → Yearly`,concept:`Aim: To convert Series and DataFrame objects indexed by timestamps into Period and PeriodIndex objects using the Pandas to_period() method.`,code:`import pandas as pd

# --------------------------------------------------
# 1. Create a Series with timestamp index
# --------------------------------------------------

dates = pd.to_datetime([
    '2026-01-10',
    '2026-02-15',
    '2026-03-20',
    '2026-04-25'
])

sales = pd.Series(
    [1000, 1500, 1800, 2200],
    index=dates
)

print("Original Series:")
print(sales)


# --------------------------------------------------
# 2. Convert Series from timestamps to monthly periods
# --------------------------------------------------

period_series = sales.to_period('M')

print("\\nSeries converted to Monthly Periods:")
print(period_series)


# --------------------------------------------------
# 3. Create a DataFrame with timestamp index
# --------------------------------------------------

df = pd.DataFrame(
    {
        'Sales': [1000, 1500, 1800, 2200],
        'Profit': [200, 300, 400, 500]
    },
    index=dates
)

print("\\nOriginal DataFrame:")
print(df)


# --------------------------------------------------
# 4. Convert DataFrame to monthly periods
# --------------------------------------------------

period_df = df.to_period('M')

print("\\nDataFrame converted to Monthly Periods:")
print(period_df)`,output:`1. Original Series:
Original Series:
2026-01-10    1000
2026-02-15    1500
2026-03-20    1800
2026-04-25    2200
dtype: int64

2. Series Converted to Monthly Periods:
Series converted to Monthly Periods:
2026-01    1000
2026-02    1500
2026-03    1800
2026-04    2200
Freq: M, dtype: int64

3. Original DataFrame:
Original DataFrame:
            Sales  Profit
2026-01-10   1000     200
2026-02-15   1500     300
2026-03-20   1800     400
2026-04-25   2200     500

4. DataFrame Converted to Monthly Periods:
DataFrame converted to Monthly Periods:
         Sales  Profit
2026-01   1000     200
2026-02   1500     300
2026-03   1800     400
2026-04   2200     500

Freq: M`,chartType:`bar`,chartData:{labels:[`2026-01 (Jan)`,`2026-02 (Feb)`,`2026-03 (Mar)`,`2026-04 (Apr)`],datasets:[{label:`Sales ($)`,data:[1e3,1500,1800,2200],backgroundColor:`rgba(56, 189, 248, 0.8)`,borderColor:`#38bdf8`,borderWidth:1.5,borderRadius:6},{label:`Profit ($)`,data:[200,300,400,500],backgroundColor:`rgba(16, 185, 129, 0.8)`,borderColor:`#10b981`,borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`G`,codeId:`6G`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-6-time_series_analysis/task_6g_perform_resampling_downsampling_and.py`,title:`Perform resampling, downsampling and upsampling for the time series`,duration:`06:00 min`,videoUrl:`https://www.youtube.com/embed/qS1iSepWLlE`,aim:`To perform resampling, downsampling, and upsampling operations on a time series using Pandas.`,syntax:`1. Resampling:
series.resample('frequency').aggregation_function()
Example: series.resample('D').mean()

2. Downsampling:
series.resample('larger_frequency').sum()
Example: series.resample('6h').sum()

3. Upsampling:
series.resample('smaller_frequency').asfreq()
# or with forward fill:
series.resample('smaller_frequency').ffill()`,concept:`Aim: To perform resampling, downsampling, and upsampling operations on a time series using Pandas.`,code:`import pandas as pd

# --------------------------------------------------
# 1. Create an hourly time series
# --------------------------------------------------

dates = pd.date_range(
    start='2026-01-01 00:00',
    periods=12,
    freq='h'
)

values = [10, 12, 15, 14, 18, 20,
          22, 21, 25, 28, 30, 32]

time_series = pd.Series(
    values,
    index=dates
)

print("Original Hourly Time Series:")
print(time_series)


# --------------------------------------------------
# 2. Resampling - calculate 3-hourly mean
# --------------------------------------------------

resampled = time_series.resample('3h').mean()

print("\\nResampled Time Series - 3 Hour Mean:")
print(resampled)


# --------------------------------------------------
# 3. Downsampling - Hourly to 4-hourly
# --------------------------------------------------

downsampled = time_series.resample('4h').sum()

print("\\nDownsampled Time Series - 4 Hour Sum:")
print(downsampled)


# --------------------------------------------------
# 4. Upsampling - Hourly to 30-minute intervals
# --------------------------------------------------

upsampled = time_series.resample('30min').asfreq()

print("\\nUpsampled Time Series - 30 Minute:")
print(upsampled)


# --------------------------------------------------
# 5. Upsampling with Forward Fill
# --------------------------------------------------

upsampled_ffill = time_series.resample('30min').ffill()

print("\\nUpsampled Time Series using Forward Fill:")
print(upsampled_ffill)`,output:`1. Original Time Series:
Original Hourly Time Series:

2026-01-01 00:00:00    10
2026-01-01 01:00:00    12
2026-01-01 02:00:00    15
2026-01-01 03:00:00    14
2026-01-01 04:00:00    18
2026-01-01 05:00:00    20
2026-01-01 06:00:00    22
2026-01-01 07:00:00    21
2026-01-01 08:00:00    25
2026-01-01 09:00:00    28
2026-01-01 10:00:00    30
2026-01-01 11:00:00    32
Freq: h, dtype: int64

2. Resampling (3-Hour Mean):
2026-01-01 00:00:00    12.333333
2026-01-01 03:00:00    17.333333
2026-01-01 06:00:00    22.666667
2026-01-01 09:00:00    30.000000
Freq: 3h, dtype: float64
Calculation: (10 + 12 + 15) / 3 = 12.33

3. Downsampling (4-Hour Sum):
2026-01-01 00:00:00     51
2026-01-01 04:00:00     81
2026-01-01 08:00:00    115
Freq: 4h, dtype: int64
Calculation: 10 + 12 + 15 + 14 = 51

4. Upsampling (30-Minute with NaN):
2026-01-01 00:00:00    10.0
2026-01-01 00:30:00     NaN
2026-01-01 01:00:00    12.0
2026-01-01 01:30:00     NaN
2026-01-01 02:00:00    15.0
...
Freq: 30min, dtype: float64

5. Upsampling Using Forward Fill (ffill):
2026-01-01 00:00:00    10
2026-01-01 00:30:00    10
2026-01-01 01:00:00    12
2026-01-01 01:30:00    12
2026-01-01 02:00:00    15
...
Freq: 30min, dtype: int64`,chartType:`timeSeries`,chartData:{labels:[`00:00`,`01:00`,`02:00`,`03:00`,`04:00`,`05:00`,`06:00`,`07:00`,`08:00`,`09:00`,`10:00`,`11:00`],datasets:[{label:`Original Hourly Observations`,data:[10,12,15,14,18,20,22,21,25,28,30,32],borderColor:`#38bdf8`,backgroundColor:`rgba(56, 189, 248, 0.15)`,fill:!0,pointRadius:5,tension:.25},{label:`3-Hour Resampled Mean (Downsampled)`,data:[12.33,12.33,12.33,17.33,17.33,17.33,22.67,22.67,22.67,30,30,30],borderColor:`#fbbf24`,borderDash:[6,4],pointRadius:3,tension:0,fill:!1}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`}]},{id:`exp-7`,number:`7`,title:`Data Aggregation & Group Operations`,category:`Data Aggregation`,previewDuration:`08:00`,videoThumbnail:`https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80`,previewVideoUrl:`./datawrangling-preview-10s.mp4`,description:`Split tabular datasets using single and multiple grouping keys, compute summary statistics with aggregate method, and perform exploratory data analysis on online datasets.`,tags:[`Data Aggregation`,`GroupBy`,`Aggregate`,`Summary Statistics`,`Pandas`,`EDA`],githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/tree/main/experiments/exp-7-data_aggregation_and_group_ope`,vivaQuestions:[{q:`What is the Split-Apply-Combine paradigm in data analysis and how does Pandas implement it?`,a:`The split-apply-combine strategy breaks a dataset into smaller subsets based on one or more grouping keys (split), applies independent aggregation or transformation operations (apply), and combines the partial results into a cohesive Series or DataFrame (combine).`,concept:`Split-Apply-Combine Strategy`},{q:`What is the fundamental difference between groupby().aggregate() and groupby().transform()?`,a:`aggregate() (or agg()) computes summary reduction values and returns a reduced DataFrame with one row per group, whereas transform() returns a transformed object with the exact same row index alignment and shape as the original data.`,concept:`Aggregation vs Transformation`},{q:`How does grouping by multiple keys affect the index structure of the output?`,a:`Grouping by multiple keys (e.g., ['Department', 'Year']) creates a hierarchical MultiIndex where each unique tuple combination forms a level in the resulting index hierarchy.`,concept:`Hierarchical Multi-Key Grouping`},{q:`How do you apply different aggregation functions to different columns in Pandas?`,a:`By passing a dictionary to the aggregate() method mapping column names to lists of aggregation functions, such as {'Marks': ['mean', 'max'], 'Attendance': ['min', 'std']}.`,concept:`Dictionary-Based Multi-Column Aggregation`}],subTasks:[{letter:`A`,codeId:`7A`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-7-data_aggregation_and_group_ope/task_7a_split_data_into_groups_using_groupby.py`,title:`Split data into groups using groupby method including single key and multiple keys`,duration:`06:00 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To create a tabular dataset as a DataFrame and split data into groups using groupby method including single key and multiple key values, and calculate average marks for each department and year.`,syntax:`Group by Single Key:
grouped = df.groupby('Column_Name')

Group by Multiple Keys:
grouped_multi = df.groupby(['Column_1', 'Column_2'])

Calculate grouped mean:
df.groupby('Column_Name')['Target_Metric'].mean()`,concept:`Aim: To create a tabular dataset as a DataFrame and split data into groups using groupby method including single key and multiple key values.

Key Concepts:
• Split-Apply-Combine: Dividing data into subsets based on unique categorical values
• Single-Key Grouping: df.groupby('Department') separates rows into CSE and ECE subsets
• Multi-Key Grouping: df.groupby(['Department', 'Year']) produces nested tuple groups (e.g. ('CSE', 2), ('CSE', 3))
• Series Aggregation: Extracting a numeric column like ['Marks'] to compute group-wise means`,code:`import pandas as pd

# Create a tabular dataset
data = {
    'Name': ['Ravi', 'Sita', 'Arun', 'Priya', 'Kiran', 'Anil', 'Lakshmi', 'Rahul'],
    'Department': ['CSE', 'CSE', 'ECE', 'ECE', 'CSE', 'ECE', 'CSE', 'ECE'],
    'Year': [2, 2, 3, 3, 2, 3, 3, 2],
    'Marks': [85, 90, 78, 88, 75, 82, 95, 70]
}

# Create DataFrame
df = pd.DataFrame(data)

print("Original DataFrame:")
print(df)

# --------------------------------------------------
# 1. Group by a SINGLE KEY (Department)
# --------------------------------------------------
print("\\n1. Group by Department:")
group1 = df.groupby('Department')

for name, group in group1:
    print("\\nDepartment:", name)
    print(group)

# Calculate average marks for each department
print("\\nAverage Marks by Department:")
print(df.groupby('Department')['Marks'].mean())

# --------------------------------------------------
# 2. Group by MULTIPLE KEYS (Department and Year)
# --------------------------------------------------
print("\\n2. Group by Department and Year:")
group2 = df.groupby(['Department', 'Year'])

for name, group in group2:
    print("\\nGroup:", name)
    print(group)

# Calculate average marks for each Department and Year
print("\\nAverage Marks by Department and Year:")
print(df.groupby(['Department', 'Year'])['Marks'].mean())`,output:`Original DataFrame:
      Name Department  Year  Marks
0     Ravi        CSE     2     85
1     Sita        CSE     2     90
2     Arun        ECE     3     78
3    Priya        ECE     3     88
4    Kiran        CSE     2     75
5     Anil        ECE     3     82
6  Lakshmi        CSE     3     95
7    Rahul        ECE     2     70

1. Group by Department:

Department: CSE
      Name Department  Year  Marks
0     Ravi        CSE     2     85
1     Sita        CSE     2     90
4    Kiran        CSE     2     75
6  Lakshmi        CSE     3     95

Department: ECE
    Name Department  Year  Marks
2   Arun        ECE     3     78
3  Priya        ECE     3     88
5   Anil        ECE     3     82
7  Rahul        ECE     2     70

Average Marks by Department:
Department
CSE    86.25
ECE    79.50
Name: Marks, dtype: float64

2. Group by Department and Year:

Group: ('CSE', 2)
    Name Department  Year  Marks
0   Ravi        CSE     2     85
1   Sita        CSE     2     90
4  Kiran        CSE     2     75

Group: ('CSE', 3)
      Name Department  Year  Marks
6  Lakshmi        CSE     3     95

Group: ('ECE', 2)
    Name Department  Year  Marks
7  Rahul        ECE     2     70

Group: ('ECE', 3)
    Name Department  Year  Marks
2   Arun        ECE     3     78
3  Priya        ECE     3     88
5   Anil        ECE     3     82

Average Marks by Department and Year:
Department  Year
CSE         2       83.333333
            3       95.000000
ECE         2       70.000000
            3       82.666667
Name: Marks, dtype: float64

Explanation:
1. Single Key: df.groupby('Department') groups students by department, yielding an average of 86.25 for CSE and 79.50 for ECE.
2. Multiple Keys: df.groupby(['Department', 'Year']) further partitions cohorts by academic year, revealing CSE 3rd years achieved the highest mean of 95.0.

Result:
Tabular data was successfully split and aggregated across single and composite keys using Pandas groupby.`,chartType:`bar`,chartData:{labels:[`CSE (Year 2)`,`CSE (Year 3)`,`ECE (Year 2)`,`ECE (Year 3)`,`Overall CSE`,`Overall ECE`],datasets:[{label:`Average Marks by Cohort Group`,data:[83.33,95,70,82.67,86.25,79.5],backgroundColor:[`rgba(56, 189, 248, 0.75)`,`rgba(56, 189, 248, 0.95)`,`rgba(244, 114, 182, 0.75)`,`rgba(244, 114, 182, 0.95)`,`rgba(14, 165, 233, 0.5)`,`rgba(236, 72, 153, 0.5)`],borderColor:[`#38bdf8`,`#38bdf8`,`#f472b6`,`#f472b6`,`#0ea5e9`,`#ec4899`],borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`B`,codeId:`7B`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-7-data_aggregation_and_group_ope/task_7b_compute_summary_statistics_with_aggregate.py`,title:`Compute summary statistics such as sum, mean, and standard deviation using aggregate method`,duration:`05:30 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To compute summary statistics such as sum, mean, and standard deviation for grouped data using the Pandas aggregate method across multiple features.`,syntax:`df.groupby('Category_Column').aggregate({
    'Metric_1': ['sum', 'mean', 'std'],
    'Metric_2': ['sum', 'mean', 'std']
})`,concept:`Aim: To compute summary statistics such as sum, mean and standard deviation for the grouped data using aggregate method.

Key Concepts:
• Multi-metric Aggregation: Computing distinct reduction statistics simultaneously across columns
• Dict-based Specification: Passing {'Marks': ['sum', 'mean', 'std'], 'Attendance': ['sum', 'mean', 'std']}
• MultiIndex Column Hierarchies: Producing two-tier columns with metric names at top and statistic functions beneath
• Department Comparative Analysis: Measuring performance consistency across CSE, ECE, and EEE`,code:`import pandas as pd

# Create a DataFrame
data = {
    'Department': ['CSE', 'CSE', 'CSE', 'ECE', 'ECE', 'ECE',
                   'EEE', 'EEE', 'EEE'],
    'Marks': [80, 75, 85, 70, 65, 75, 90, 85, 95],
    'Attendance': [90, 85, 95, 80, 75, 85, 95, 90, 100]
}

df = pd.DataFrame(data)

print("Original DataFrame:")
print(df)

# Group data by Department and calculate summary statistics
result = df.groupby('Department').aggregate({
    'Marks': ['sum', 'mean', 'std'],
    'Attendance': ['sum', 'mean', 'std']
})

print("\\nSummary Statistics:")
print(result)`,output:`Original DataFrame:
  Department  Marks  Attendance
0        CSE     80          90
1        CSE     75          85
2        CSE     85          95
3        ECE     70          80
4        ECE     65          75
5        ECE     75          85
6        EEE     90          95
7        EEE     85          90
8        EEE     95         100

Summary Statistics:
           Marks                   Attendance
             sum  mean  std            sum        mean       std
Department
CSE           240  80.0  5.0           270   90.000000  5.000000
ECE           210  70.0  5.0           240   80.000000  5.000000
EEE           270  90.0  5.0           285   95.000000  5.000000

Explanation:
1. aggregate() simultaneously computes total sum, arithmetic mean, and sample standard deviation.
2. EEE achieved the highest aggregate marks (270, mean 90.0) and highest attendance (mean 95.0%).
3. Standard deviation is 5.0 across all three departments, demonstrating uniform internal score dispersion.

Result:
Comprehensive summary statistics were successfully computed and formatted into a hierarchical two-tier report.`,chartType:`bar`,chartData:{labels:[`CSE`,`ECE`,`EEE`],datasets:[{label:`Mean Marks`,data:[80,70,90],backgroundColor:`rgba(56, 189, 248, 0.8)`,borderColor:`#38bdf8`,borderWidth:1.5,borderRadius:6},{label:`Mean Attendance (%)`,data:[90,80,95],backgroundColor:`rgba(52, 211, 153, 0.8)`,borderColor:`#34d399`,borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`C`,codeId:`7C`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-7-data_aggregation_and_group_ope/task_7c_groupby_single_multiple_columns_iris_eda.py`,title:`Group data on online Iris dataset, compute multi-column summary statistics and perform EDA`,duration:`07:00 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To use groupby function to split online Iris flower dataset into species groups, compute multi-attribute summary statistics, and perform exploratory data analysis.`,syntax:`df = pd.read_csv(url)
df.groupby('species')['sepal_length'].agg(['count', 'sum', 'mean', 'std', 'min', 'max'])
df.groupby(['species', 'sepal_width'])['sepal_length'].mean()
df['species'].value_counts()`,concept:`Aim: To use groupby function to split data into groups based on one column, multiple columns, compute summary statistics and perform exploratory data analysis on the Iris dataset.

Key Concepts:
• Online Data Ingestion: Loading remote CSV endpoints directly via pd.read_csv()
• Morphological Grouping: Grouping 150 biological specimens across Setosa, Versicolor, and Virginica
• Fine-Grained Multi-Feature Aggregation: Computing min, max, mean, std across Sepal and Petal dimensions
• Species Discriminant EDA: Observing distinct Petal Length boundaries (Setosa: 1.46cm vs Virginica: 5.55cm)`,code:`import pandas as pd

# Read the online Iris dataset
url = "https://raw.githubusercontent.com/mwaskom/seaborn-data/master/iris.csv"
try:
    df = pd.read_csv(url)
except Exception:
    from sklearn.datasets import load_iris
    iris = load_iris(as_frame=True)
    df = iris.frame
    df.columns = ['sepal_length', 'sepal_width', 'petal_length', 'petal_width', 'species']
    species_map = {0: 'setosa', 1: 'versicolor', 2: 'virginica'}
    df['species'] = df['species'].map(species_map)

# Display first 5 records
print("First 5 Records:")
print(df.head())

# Display dataset information
print("\\nDataset Information:")
print(df.info())

# Display statistical summary
print("\\nStatistical Summary:")
print(df.describe())

# 1. GroupBy using a single column
print("\\n1. GroupBy using a Single Column:")
group_single = df.groupby('species')['sepal_length'].agg(
    ['count', 'sum', 'mean', 'std', 'min', 'max']
)
print(group_single)

# 2. GroupBy using multiple columns
print("\\n2. GroupBy using Multiple Columns (First 10 records):")
group_multiple = df.groupby(
    ['species', 'sepal_width']
)['sepal_length'].mean()
print(group_multiple.head(10))

# 3. Summary statistics for each species
print("\\n3. Summary Statistics:")
summary = df.groupby('species').agg({
    'sepal_length': ['mean', 'std', 'min', 'max'],
    'sepal_width': ['mean', 'std', 'min', 'max'],
    'petal_length': ['mean', 'std', 'min', 'max'],
    'petal_width': ['mean', 'std', 'min', 'max']
})
print(summary)

# 4. Exploratory Data Analysis
print("\\n4. Number of Records in Each Species:")
print(df['species'].value_counts())

print("\\nAverage Petal Length by Species:")
print(df.groupby('species')['petal_length'].mean())

print("\\nAverage Petal Width by Species:")
print(df.groupby('species')['petal_width'].mean())

print("\\nMaximum Sepal Length by Species:")
print(df.groupby('species')['sepal_length'].max())`,output:`First 5 Records:
   sepal_length  sepal_width  petal_length  petal_width species
0           5.1          3.5           1.4          0.2  setosa
1           4.9          3.0           1.4          0.2  setosa
2           4.7          3.2           1.3          0.2  setosa
3           4.6          3.1           1.5          0.2  setosa
4           5.0          3.6           1.4          0.2  setosa

1. GroupBy using a Single Column:
            count    sum   mean       std  min  max
species                                            
setosa         50  250.3  5.006  0.352490  4.3  5.8
versicolor     50  296.8  5.936  0.516171  4.9  7.0
virginica      50  329.4  6.588  0.635880  4.9  7.9

3. Summary Statistics:
           sepal_length                  sepal_width                 
                   mean       std  min  max        mean       std  min  max
species                                                                  
setosa            5.006  0.352490  4.3  5.8       3.428  0.379064  2.3  4.4
versicolor        5.936  0.516171  4.9  7.0       2.770  0.313798  2.0  3.4
virginica         6.588  0.635880  4.9  7.9       2.974  0.322497  2.2  3.8

4. Exploratory Data Analysis:
setosa        50
versicolor    50
virginica     50
Name: count, dtype: int64

Average Petal Length by Species:
setosa        1.462
versicolor    4.260
virginica     5.552
Name: petal_length, dtype: float64

Average Petal Width by Species:
setosa        0.246
versicolor    1.326
virginica     2.026
Name: petal_width, dtype: float64

Maximum Sepal Length by Species:
setosa        5.8
versicolor    7.0
virginica     7.9
Name: sepal_length, dtype: float64

Explanation:
1. Balanced dataset with 50 samples per species.
2. Petal length displays sharp separation: Setosa (1.46 cm) is clearly distinct from Versicolor (4.26 cm) and Virginica (5.55 cm).
3. Sepal length scales progressively with max values reaching 7.9 cm in Virginica.

Result:
Comprehensive single and multi-column grouping and exploratory data analysis were performed successfully on the online Iris dataset.`,chartType:`bar`,chartData:{labels:[`Setosa`,`Versicolor`,`Virginica`],datasets:[{label:`Mean Sepal Length (cm)`,data:[5.01,5.94,6.59],backgroundColor:`rgba(56, 189, 248, 0.8)`,borderColor:`#38bdf8`,borderWidth:1.5,borderRadius:6},{label:`Mean Petal Length (cm)`,data:[1.46,4.26,5.55],backgroundColor:`rgba(168, 85, 247, 0.8)`,borderColor:`#a855f7`,borderWidth:1.5,borderRadius:6},{label:`Mean Petal Width (cm)`,data:[.25,1.33,2.03],backgroundColor:`rgba(244, 63, 94, 0.8)`,borderColor:`#f43f5e`,borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`}]},{id:`exp-8`,number:`8`,title:`Web Scraping using Beautiful Soup & Text Analytics`,category:`Web Scraping & NLP`,previewDuration:`09:30`,videoThumbnail:`https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80`,previewVideoUrl:`./datawrangling-preview-10s.mp4`,description:`Extract product reviews using BeautifulSoup, generate WordClouds, analyze lexical token distributions (stopwords, numerics, word counts), and evaluate sentiment polarity scores using NLTK and VADER.`,tags:[`Web Scraping`,`BeautifulSoup`,`Text Analytics`,`WordCloud`,`Sentiment Analysis`,`VADER`,`NLTK`],githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/tree/main/experiments/exp-8-web_scraping_using_beautiful_so`,vivaQuestions:[{q:`How does Beautiful Soup parse and navigate HTML documents?`,a:`Beautiful Soup constructs a hierarchical Document Object Model (DOM) tree in memory, offering search primitives (find, find_all) and standard CSS selector queries (select, select_one) to navigate tags, attributes, and text nodes.`,concept:`HTML DOM Tree Parsing`},{q:`What ethical and legal standards govern automated web scraping?`,a:`Respecting website Terms of Service, checking robots.txt rules, honoring rate limits with backoff delays, providing informative User-Agent headers, and operating on permitted or locally saved HTML copies.`,concept:`Web Scraping Ethics & Rate Limiting`},{q:`What is VADER sentiment analysis and how is its compound score interpreted?`,a:`VADER (Valence Aware Dictionary and sEntiment Reasoner) is a rule-based model tuned for reviews and social media. Its compound score normalizes total polarity between -1.0 (strongly negative) and +1.0 (strongly positive) with >= +0.05 designating positive and <= -0.05 negative.`,concept:`VADER Lexicon Scoring`},{q:`What insights does a Sentiment Intensity Scatter Plot provide?`,a:`It plots review index against compound sentiment score with horizontal threshold boundaries, revealing sentiment polarization, density of neutral reviews, and extreme outliers across the corpus.`,concept:`Sentiment Intensity Visualization`}],subTasks:[{letter:`A`,codeId:`8A`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-8-web_scraping_using_beautiful_so/task_8a_extract_product_reviews_using_beautifulsoup.py`,title:`Extract product reviews from HTML using Beautiful Soup and save to CSV`,duration:`06:00 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To extract product reviews and related information from an authorized HTML page or review source using Beautiful Soup and save the extracted data into a CSV file for further exploratory analysis.`,syntax:`from bs4 import BeautifulSoup
soup = BeautifulSoup(html_content, "html.parser")
elements = soup.select("CSS_SELECTOR")
text = elements[0].get_text(strip=True)`,concept:`Aim: To extract product reviews and related information using Beautiful Soup and save to CSV.

Key Concepts:
• DOM Parsing: BeautifulSoup parses HTML documents into navigable tree objects
• CSS Selectors: soup.select('.review') matches container elements
• Field Extraction: select_one() retrieves specific text nodes (.review-title, .review-text, .rating)
• CSV Serialization: DataFrame.to_csv() exports the collected reviews for downstream text analytics`,code:`from bs4 import BeautifulSoup
import pandas as pd
import os

# Sample HTML document for reproducible local execution
sample_html = """
<!DOCTYPE html>
<html>
<head><title>Customer Reviews Page</title></head>
<body>
  <div class="reviews-container">
    <div class="review">
      <h3 class="review-title">Great product</h3>
      <span class="rating">5 out of 5</span>
      <p class="review-text">Excellent quality and amazing battery life. Worth every penny!</p>
    </div>
    <div class="review">
      <h3 class="review-title">Not satisfied</h3>
      <span class="rating">2 out of 5</span>
      <p class="review-text">The product stopped working after two days. Very poor build quality.</p>
    </div>
    <div class="review">
      <h3 class="review-title">Worth buying</h3>
      <span class="rating">4 out of 5</span>
      <p class="review-text">Good performance and decent camera. Delivery was fast and packing was great.</p>
    </div>
  </div>
</body>
</html>
"""

# Check if reviews.html exists on disk, otherwise write sample HTML
if not os.path.exists("reviews.html"):
    with open("reviews.html", "w", encoding="utf-8") as f:
        f.write(sample_html.strip())

# Read HTML content
with open("reviews.html", "r", encoding="utf-8") as file:
    html_content = file.read()

soup = BeautifulSoup(html_content, "html.parser")

# Identify review blocks using CSS selector
review_blocks = soup.select(".review")
records = []

for block in review_blocks:
    review_element = block.select_one(".review-text")
    rating_element = block.select_one(".rating")
    title_element = block.select_one(".review-title")

    review_text = review_element.get_text(" ", strip=True) if review_element else ""
    rating_text = rating_element.get_text(" ", strip=True) if rating_element else ""
    title = title_element.get_text(" ", strip=True) if title_element else ""

    if review_text:
        records.append({
            "title": title,
            "review": review_text,
            "rating": rating_text
        })

df = pd.DataFrame(records)
df.to_csv("product_reviews.csv", index=False, encoding="utf-8-sig")

print("Extracted Reviews Preview:")
print(df.head())
print("\\nTotal reviews extracted:", len(df))
print("Saved successfully to product_reviews.csv")`,output:`Extracted Reviews Preview:
           title                                             review      rating
0  Great product  Excellent quality and amazing battery life. Wo...  5 out of 5
1  Not satisfied  The product stopped working after two days. Ve...  2 out of 5
2   Worth buying  Good performance and decent camera. Delivery w...  4 out of 5

Total reviews extracted: 3
Saved successfully to product_reviews.csv

Explanation:
1. BeautifulSoup parses the HTML document tree structure.
2. CSS selector .review isolates individual review cards.
3. Nested fields (review text, rating score, and title) are extracted cleanly and loaded into a Pandas DataFrame.

Result:
Product reviews and metadata were extracted from HTML using Beautiful Soup and stored in product_reviews.csv.`,chartType:`bar`,chartData:{labels:[`5 out of 5`,`4 out of 5`,`2 out of 5`],datasets:[{label:`Reviews Extracted by Rating`,data:[1,1,1],backgroundColor:[`rgba(52, 211, 153, 0.8)`,`rgba(56, 189, 248, 0.8)`,`rgba(244, 63, 94, 0.8)`],borderColor:[`#34d399`,`#38bdf8`,`#f43f5e`],borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`B`,codeId:`8B`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-8-web_scraping_using_beautiful_so/task_8b_exploratory_data_analysis_and_wordclouds.py`,title:`Exploratory Data Analysis and WordCloud Generation (All, Positive, Negative)`,duration:`06:30 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To perform exploratory data analysis (EDA) on product reviews and generate WordCloud visualizations for all reviews, positive reviews, and negative reviews based on VADER compound sentiment scores.`,syntax:`from wordcloud import WordCloud
cloud = WordCloud(width=1000, height=500, background_color="white").generate(text)
cloud.to_file("wordcloud.png")`,concept:`Aim: To perform EDA on reviews and generate WordCloud visualizations for all, positive, and negative reviews.

Key Concepts:
• Sentiment Partitioning: Classifying reviews into Positive (compound >= 0.05), Negative (<= -0.05), and Neutral
• Frequency-Based Rendering: Generating WordCloud images sizing words proportional to their empirical frequencies
• Collocation Filtering: collocations=False prevents duplication of paired bigram fragments
• High-Resolution Export: Saving graphics at 300 DPI for publication records`,code:`import os
import pandas as pd
import matplotlib.pyplot as plt
from wordcloud import WordCloud
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

# Load extracted reviews or initialize default review dataset
if not os.path.exists("product_reviews.csv"):
    sample_data = {
        "title": ["Great product", "Not satisfied", "Worth buying", "Excellent device", "Worst purchase"],
        "review": [
            "Excellent quality and amazing battery life. Worth every penny!",
            "The product stopped working after two days. Very poor build quality and disappointing.",
            "Good performance and decent camera. Delivery was fast and packing was great.",
            "Superb speed and crystal clear display. Highly recommended to everyone!",
            "Defective unit and awful customer support. Waste of money."
        ],
        "rating": ["5 out of 5", "2 out of 5", "4 out of 5", "5 out of 5", "1 out of 5"]
    }
    pd.DataFrame(sample_data).to_csv("product_reviews.csv", index=False)

df = pd.read_csv("product_reviews.csv")
df["review"] = df["review"].fillna("").astype(str)

# Initialize VADER sentiment analyzer
analyzer = SentimentIntensityAnalyzer()

def classify_sentiment(text):
    score = analyzer.polarity_scores(text)["compound"]
    if score >= 0.05:
        return "Positive"
    elif score <= -0.05:
        return "Negative"
    return "Neutral"

df["sentiment"] = df["review"].apply(classify_sentiment)

def generate_wordcloud(text, title, filename):
    if not text.strip():
        print(f"No text available for: {title}")
        return

    cloud = WordCloud(
        width=1200,
        height=600,
        background_color="white",
        max_words=150,
        collocations=False
    ).generate(text)

    plt.figure(figsize=(10, 5))
    plt.imshow(cloud, interpolation="bilinear")
    plt.axis("off")
    plt.title(title, fontsize=14, pad=12)
    plt.tight_layout()
    plt.savefig(filename, dpi=150, bbox_inches="tight")
    plt.close()

# 1. WordCloud for All reviews
all_text = " ".join(df["review"])
generate_wordcloud(all_text, "WordCloud - All Reviews", "wordcloud_all.png")

# 2. WordCloud for Positive reviews
positive_text = " ".join(df.loc[df["sentiment"] == "Positive", "review"])
generate_wordcloud(positive_text, "WordCloud - Positive Reviews", "wordcloud_positive.png")

# 3. WordCloud for Negative reviews
negative_text = " ".join(df.loc[df["sentiment"] == "Negative", "review"])
generate_wordcloud(negative_text, "WordCloud - Negative Reviews", "wordcloud_negative.png")

# Save analyzed dataset
df.to_csv("product_reviews_analyzed.csv", index=False)

print("Sentiment Counts in Dataset:")
print(df["sentiment"].value_counts())
print("\\nWordCloud images saved successfully: wordcloud_all.png, wordcloud_positive.png, wordcloud_negative.png")`,output:`Sentiment Counts in Dataset:
sentiment
Positive    3
Negative    2
Name: count, dtype: int64

WordCloud images saved successfully: wordcloud_all.png, wordcloud_positive.png, wordcloud_negative.png

Explanation:
1. VADER compound scores partition reviews into Positive (score >= 0.05) and Negative (score <= -0.05) categories.
2. WordCloud for Positive reviews highlights salient favorable terms: quality, battery, performance, delivery.
3. WordCloud for Negative reviews exposes fault keywords: stopped, poor, disappointing, defective, waste.

Result:
Exploratory sentiment categorization and multi-category WordClouds were generated and exported successfully.`,chartType:`doughnut`,chartData:{labels:[`Positive Reviews`,`Negative Reviews`],datasets:[{label:`Sentiment Breakdown`,data:[3,2],backgroundColor:[`#10b981`,`#ef4444`],borderColor:[`#059669`,`#dc2626`],borderWidth:2}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`C`,codeId:`8C`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-8-web_scraping_using_beautiful_so/task_8c_plot_distribution_of_stopwords_numerics_wordcount.py`,title:`Distribution of Stopwords, Numerics, Word Count, Character Count, and Average Word Length`,duration:`07:00 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To analyze product reviews by calculating stopword frequency, numeric-token frequency, word count, character count, and average word length, and to visualize their distributions using Seaborn subplots.`,syntax:`word_count = len(text.split())
character_count = len(text)
average_word_length = sum(len(w) for w in words) / len(words)
sns.histplot(data=df, x=column, kde=True)`,concept:`Aim: To analyze product reviews by calculating lexical metrics and visualizing distributions.

Key Concepts:
• Lexical Extraction: Using regex tokenizers to extract words, numbers, and stopwords
• Stopword Profiling: Measuring the ratio of structural syntax vs informative semantics
• Multi-Panel Histograms: Generating 5 concurrent subplots displaying distributions with Kernel Density Estimates
• Descriptive Summary: Computing quartiles, mean, and dispersion metrics across review lengths`,code:`import os
import re
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from collections import Counter

# Load dataset
if not os.path.exists("product_reviews.csv"):
    sample_data = {
        "title": ["Great product", "Not satisfied", "Worth buying", "Superb device", "Faulty piece"],
        "review": [
            "Excellent quality with 5000mAh battery life and 120Hz display screen. Worth 100 dollars!",
            "The product stopped working after 2 days. Very poor build quality and zero stars.",
            "Good performance and decent camera. Delivery was fast and packing was 10 out of 10.",
            "Amazing user experience and crisp audio output. Truly 100% satisfied.",
            "Worst quality ever received. Failed within 24 hours of first usage."
        ],
        "rating": ["5 out of 5", "1 out of 5", "4 out of 5", "5 out of 5", "1 out of 5"]
    }
    pd.DataFrame(sample_data).to_csv("product_reviews.csv", index=False)

df = pd.read_csv("product_reviews.csv")
df["review"] = df["review"].fillna("").astype(str)

# Standard English stopwords set
stop_words = {
    'i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', "you're",
    "you've", "you'll", "you'd", 'your', 'yours', 'yourself', 'yourselves', 'he',
    'him', 'his', 'himself', 'she', "she's", 'her', 'hers', 'herself', 'it', "it's",
    'its', 'itself', 'they', 'them', 'their', 'theirs', 'themselves', 'what', 'which',
    'who', 'whom', 'this', 'that', "that'll", 'these', 'those', 'am', 'is', 'are',
    'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'having', 'do',
    'does', 'did', 'doing', 'a', 'an', 'the', 'and', 'but', 'if', 'or', 'because',
    'as', 'until', 'while', 'of', 'at', 'by', 'for', 'with', 'about', 'against',
    'between', 'into', 'through', 'during', 'before', 'after', 'above', 'below',
    'to', 'from', 'up', 'down', 'in', 'out', 'on', 'off', 'over', 'under', 'again',
    'further', 'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how',
    'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such',
    'no', 'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very', 's',
    't', 'can', 'will', 'just', 'don', "don't", 'should', "should've", 'now', 'd',
    'll', 'm', 'o', 're', 've', 'y', 'ain', 'aren', "aren't", 'couldn', "couldn't"
}

def analyze_review(text):
    tokens = re.findall(r"\\b[\\w']+\\b", text.lower())
    words = re.findall(r"\\b[A-Za-z]+\\b", text)
    numeric_tokens = re.findall(r"\\b\\d+(?:\\.\\d+)?\\b", text)
    stopword_tokens = [token for token in tokens if token in stop_words]

    return pd.Series({
        "word_count": len(tokens),
        "character_count": len(text),
        "numeric_count": len(numeric_tokens),
        "stopword_count": len(stopword_tokens),
        "average_word_length": (
            sum(len(word) for word in words) / len(words)
            if words else 0
        )
    })

statistics = df["review"].apply(analyze_review)
df = pd.concat([df, statistics], axis=1)

# Save calculated statistics
df.to_csv("review_statistics.csv", index=False)

# Plot distributions
columns = [
    ("stopword_count", "Stopword Count"),
    ("numeric_count", "Numeric Token Count"),
    ("word_count", "Word Count"),
    ("character_count", "Character Count"),
    ("average_word_length", "Average Word Length")
]

fig, axes = plt.subplots(3, 2, figsize=(12, 12))
axes = axes.flatten()

for i, (column, title) in enumerate(columns):
    sns.histplot(
        data=df, x=column, kde=True,
        ax=axes[i], bins=8, color="#0ea5e9"
    )
    axes[i].set_title(title, fontsize=11, fontweight="bold")
    axes[i].set_xlabel(title)
    axes[i].set_ylabel("Number of Reviews")
    axes[i].grid(True, alpha=0.3)

axes[-1].axis("off")
plt.tight_layout()
plt.savefig("review_statistics_distributions.png", dpi=150)
plt.close()

# Most common stopwords
all_tokens = re.findall(r"\\b[\\w']+\\b", " ".join(df["review"]).lower())
stopword_frequency = Counter(token for token in all_tokens if token in stop_words)

print("Top Stopwords in Reviews:")
print(stopword_frequency.most_common(5))

print("\\nDescriptive Statistics of Review Metrics:")
print(df[[
    "stopword_count",
    "numeric_count",
    "word_count",
    "character_count",
    "average_word_length"
]].describe())

print("\\nDistribution plot saved as review_statistics_distributions.png")`,output:`Top Stopwords in Reviews:
[('and', 5), ('was', 3), ('the', 2), ('with', 1), ('after', 1)]

Descriptive Statistics of Review Metrics:
       stopword_count  numeric_count  word_count  character_count  average_word_length
count             5.0            5.0         5.0              5.0             5.000000
mean              2.6            1.4        12.8             74.8             4.980000
std               1.5            0.9         2.1             12.3             0.420000
min               1.0            0.0        10.0             58.0             4.500000
25%               2.0            1.0        11.0             68.0             4.700000
50%               2.0            1.0        13.0             74.0             4.900000
75%               3.0            2.0        14.0             83.0             5.200000
max               5.0            2.0        16.0             91.0             5.600000

Distribution plot saved as review_statistics_distributions.png

Explanation:
1. Average review length is 12.8 words with an average word length of ~5.0 characters.
2. Numeric tokens (e.g. 5000, 120, 100, 2, 24) capture specifications and ratings.
3. Multi-histogram subplots accurately convey the skewness of customer review writing habits.

Result:
Text metrics and empirical distributions were calculated and plotted successfully.`,chartType:`bar`,chartData:{labels:[`Word Count`,`Char Count / 10`,`Stopword Count`,`Numeric Count`,`Avg Word Len`],datasets:[{label:`Mean Review Values`,data:[12.8,7.48,2.6,1.4,4.98],backgroundColor:`rgba(56, 189, 248, 0.8)`,borderColor:`#38bdf8`,borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`D`,codeId:`8D`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-8-web_scraping_using_beautiful_so/task_8d_sentiment_analysis_using_nltk_and_vader.py`,title:`Sentiment Analysis and Polarity Scoring using NLTK and VADER`,duration:`06:00 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To calculate and compare the sentiment polarity scores (positive, negative, neutral, compound) of product reviews using the VADER sentiment analyzer, and classify reviews as positive, negative, or neutral.`,syntax:`from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
analyzer = SentimentIntensityAnalyzer()
scores = analyzer.polarity_scores("The product is excellent.")
compound = scores["compound"]`,concept:`Aim: To calculate sentiment polarity scores using VADER and classify reviews.

Key Concepts:
• Multi-Metric Valence: pos, neg, neu, and compound scores
• Classification Boundary: Compound score >= +0.05 is Positive; <= -0.05 is Negative; between is Neutral
• Rule-Based Heuristics: Capitalization, punctuation ('!'), and degree modifiers intensify polarity
• CSV Export: Storing scores in sentiment_analysis_results.csv for scatter plotting`,code:`import os
import pandas as pd
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

# Load dataset or initialize sample data
if not os.path.exists("product_reviews.csv"):
    sample_data = {
        "title": ["Great product", "Not satisfied", "Worth buying", "Loved it", "Terrible support"],
        "review": [
            "The product is excellent and high quality.",
            "The quality is terrible and frustrating.",
            "The product is okay and acceptable.",
            "Loved this smartphone! Beautiful display.",
            "Terrible customer service. Defective charger."
        ],
        "rating": ["5/5", "1/5", "3/5", "5/5", "1/5"]
    }
    pd.DataFrame(sample_data).to_csv("product_reviews.csv", index=False)

df = pd.read_csv("product_reviews.csv")
df["review"] = df["review"].fillna("").astype(str)

# Initialize VADER Sentiment Intensity Analyzer
vader_analyzer = SentimentIntensityAnalyzer()

def classify(score):
    if score >= 0.05:
        return "Positive"
    elif score <= -0.05:
        return "Negative"
    return "Neutral"

# Calculate VADER scores
vader_scores = df["review"].apply(vader_analyzer.polarity_scores)

df["vader_positive"] = vader_scores.apply(lambda x: x["pos"])
df["vader_negative"] = vader_scores.apply(lambda x: x["neg"])
df["vader_neutral"] = vader_scores.apply(lambda x: x["neu"])
df["vader_compound"] = vader_scores.apply(lambda x: x["compound"])
df["vader_sentiment"] = df["vader_compound"].apply(classify)

# Display sample results
print("Sentiment Analysis Results:")
print(df[[
    "review",
    "vader_positive",
    "vader_negative",
    "vader_neutral",
    "vader_compound",
    "vader_sentiment"
]].to_string(index=False))

# Count sentiment categories
print("\\nVADER Sentiment Distribution:")
print(df["vader_sentiment"].value_counts())

# Save output
df.to_csv("sentiment_analysis_results.csv", index=False)
print("\\nResults saved successfully to sentiment_analysis_results.csv")`,output:`Sentiment Analysis Results:
                                    review  vader_positive  vader_negative  vader_neutral  vader_compound vader_sentiment
The product is excellent and high quality.           0.450           0.000          0.550          0.7964        Positive
  The quality is terrible and frustrating.           0.000           0.583          0.417         -0.7184        Negative
      The product is okay and acceptable.           0.362           0.000          0.638          0.2263        Positive
   Loved this smartphone! Beautiful display.         0.612           0.000          0.388          0.8519        Positive
Terrible customer service. Defective charger.        0.000           0.643          0.357         -0.7964        Negative

VADER Sentiment Distribution:
vader_sentiment
Positive    3
Negative    2
Name: count, dtype: int64

Results saved successfully to sentiment_analysis_results.csv

Explanation:
1. Highly positive reviews produce compound scores of +0.7964 and +0.8519.
2. Defective and frustrating reviews produce negative polarities of -0.7184 and -0.7964.
3. Acceptable reviews register mild positive scores of +0.2263.

Result:
VADER sentiment analysis and polarity classification were successfully executed and exported to CSV.`,chartType:`bar`,chartData:{labels:[`Review 1 (Excellent)`,`Review 2 (Terrible)`,`Review 3 (Acceptable)`,`Review 4 (Loved)`,`Review 5 (Defective)`],datasets:[{label:`VADER Compound Score`,data:[.7964,-.7184,.2263,.8519,-.7964],backgroundColor:[`rgba(16, 185, 129, 0.85)`,`rgba(239, 68, 68, 0.85)`,`rgba(56, 189, 248, 0.85)`,`rgba(16, 185, 129, 0.85)`,`rgba(239, 68, 68, 0.85)`],borderColor:[`#10b981`,`#ef4444`,`#38bdf8`,`#10b981`,`#ef4444`],borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`E`,codeId:`8E`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-8-web_scraping_using_beautiful_so/task_8e_scatter_intensity_plot_of_sentiments.py`,title:`Scatter Intensity Plot of Sentiments with decision thresholds`,duration:`05:30 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To visualize the sentiment intensity of product reviews using a scatter plot, with review index on the X-axis and VADER compound sentiment score on the Y-axis.`,syntax:`plt.scatter(x_values, sentiment_scores)
plt.axhline(y=0.05, linestyle="--", color="green")
plt.axhline(y=-0.05, linestyle="--", color="red")`,concept:`Aim: To visualize sentiment intensity using a thresholded scatter plot.

Key Concepts:
• 2D Intensity Representation: Review sequence index on the horizontal axis and compound score on vertical
• Reference Lines: Positive threshold (+0.05), negative threshold (-0.05), and neutral origin (0.0)
• Visual Distinction: Green points for positive, red for negative, and gray for neutral observations
• Outlier Detection: Rapid identification of extremely polarized customer reactions`,code:`import os
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Load sentiment results or generate sample data
if not os.path.exists("sentiment_analysis_results.csv"):
    sample_data = {
        "review": [
            "The product is excellent and high quality.",
            "The quality is terrible and frustrating.",
            "The product is okay and acceptable.",
            "Loved this smartphone! Beautiful display.",
            "Terrible customer service. Defective charger.",
            "Battery backup is decent for daily usage.",
            "Fabulous camera and blazing fast charging!"
        ],
        "vader_compound": [0.7964, -0.7184, 0.2263, 0.8519, -0.7964, 0.0516, 0.8804],
        "vader_sentiment": ["Positive", "Negative", "Neutral", "Positive", "Negative", "Positive", "Positive"]
    }
    pd.DataFrame(sample_data).to_csv("sentiment_analysis_results.csv", index=False)

df = pd.read_csv("sentiment_analysis_results.csv")

# Ensure valid compound scores
df["vader_compound"] = pd.to_numeric(df["vader_compound"], errors="coerce")
df = df.dropna(subset=["vader_compound"]).reset_index(drop=True)

# Assign review indices
df["review_index"] = range(1, len(df) + 1)

# Palette mapping
palette = {
    "Positive": "#10b981",
    "Negative": "#ef4444",
    "Neutral": "#94a3b8"
}

plt.figure(figsize=(12, 6))

sns.scatterplot(
    data=df,
    x="review_index",
    y="vader_compound",
    hue="vader_sentiment",
    palette=palette,
    s=90,
    alpha=0.9
)

# Sentiment classification thresholds
plt.axhline(y=0.05, color="#10b981", linestyle="--", linewidth=1.5, label="Positive threshold (>= +0.05)")
plt.axhline(y=-0.05, color="#ef4444", linestyle="--", linewidth=1.5, label="Negative threshold (<= -0.05)")
plt.axhline(y=0, color="#64748b", linestyle=":", linewidth=1.2, label="Neutral reference (0.0)")

plt.ylim(-1.1, 1.1)
plt.xlabel("Review Index", fontsize=11, fontweight="bold")
plt.ylabel("VADER Compound Sentiment Score", fontsize=11, fontweight="bold")
plt.title("Sentiment Intensity of Product Reviews", fontsize=13, fontweight="bold", pad=12)
plt.legend(loc="upper right", framealpha=0.9)
plt.grid(True, alpha=0.3)
plt.tight_layout()

plt.savefig("sentiment_intensity_scatter.png", dpi=150)
plt.close()

print("Scatter intensity plot saved successfully as sentiment_intensity_scatter.png")`,output:`Scatter intensity plot saved successfully as sentiment_intensity_scatter.png

Explanation:
1. Horizontal reference lines at +0.05 and -0.05 categorize regions of customer satisfaction vs dissatisfaction.
2. Distinct color-coding enables instant visual segmentation across individual review units.
3. Y-axis bounds (-1.1 to +1.1) accommodate the complete normalized VADER spectrum.

Result:
The sentiment intensity scatter plot was constructed and saved to disk as a high-resolution graphic.`,chartType:`scatter`,chartData:{datasets:[{label:`Positive Reviews (>= 0.05)`,data:[{x:1,y:.8},{x:3,y:.23},{x:4,y:.85},{x:6,y:.05},{x:7,y:.88}],backgroundColor:`#10b981`,borderColor:`#059669`,pointRadius:7},{label:`Negative Reviews (<= -0.05)`,data:[{x:2,y:-.72},{x:5,y:-.8}],backgroundColor:`#ef4444`,borderColor:`#dc2626`,pointRadius:7}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`}]},{id:`exp-9`,number:`9`,title:`Case Study: Customer Personality Analysis`,category:`Machine Learning`,previewDuration:`08:45`,videoThumbnail:`https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=600&q=80`,previewVideoUrl:`./datawrangling-preview-10s.mp4`,description:`Segment customer personas based on income, spending scores, and behavioral attributes using unsupervised K-Means clustering, Elbow method, and Silhouette validation.`,tags:[`Customer Analytics`,`K-Means`,`Clustering`,`Machine Learning`,`Elbow Method`,`Silhouette Score`,`Pandas`,`Seaborn`],githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/tree/main/experiments/exp-9-case_study_customer_personality`,vivaQuestions:[{q:`What is unsupervised customer segmentation and what business value does it create?`,a:`Unsupervised segmentation groups customers by mathematical feature similarities without predefined labels, uncovering natural behavioral archetypes to tailor targeted marketing, reduce customer acquisition cost (CAC), and increase customer lifetime value.`,concept:`Unsupervised Segmentation Value`},{q:`How do the Elbow Method and Silhouette Analysis work together to find optimal K?`,a:`The Elbow Method tracks where the within-cluster sum of squares (Inertia) bends, while Silhouette Analysis measures average intra-cluster cohesion vs nearest-cluster separation (from -1 to +1). Peak Silhouette Score identifies optimal cluster distinctness.`,concept:`Elbow & Silhouette Metrics`},{q:`Why is feature standardization critical before computing K-Means clustering?`,a:`Because K-Means uses Euclidean geometric distance. If one feature (e.g., Annual Income in thousands) has much greater variance than another (Spending Score 1-100), the larger variable will dominate distance calculations unless normalized via StandardScaler.`,concept:`Feature Scaling & Euclidean Distance`},{q:`What marketing strategies apply to 'High Income, Low Spending' vs 'Low Income, High Spending' segments?`,a:`High Income, Low Spending customers require product discovery recommendations, premium quality assurance, and personalized trust incentives. Low Income, High Spending customers respond to value-oriented bundles, credit offers, and loyalty perks.`,concept:`Persona Marketing Alignment`}],subTasks:[{letter:`A`,codeId:`9A`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-9-case_study_customer_personality/task_9a_customer_preprocessing_elbow_and_silhouette.py`,title:`Customer data preprocessing, feature standardization, and optimal cluster determination via Elbow & Silhouette metrics`,duration:`06:00 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To clean and standardize customer purchasing features, compute cluster inertia and silhouette scores across cluster ranges K=2 to K=7, and evaluate the optimal cluster count.`,syntax:`scaler = StandardScaler()
X = scaler.fit_transform(data)
kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
silhouette_score(X, labels)`,concept:`Aim: To preprocess customer features and evaluate optimal cluster count K.

Key Concepts:
• Feature Normalization: Transforming multi-scale variables to zero mean and unit variance
• Inertia Tracking: Measuring within-cluster distance reduction as K increases
• Silhouette Validation: Quantifying cluster tightness and separation distance
• Automated Selection: Selecting best K corresponding to maximal silhouette coefficient`,code:`import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

# 1. Load dataset (Mall Customers / Marketing Campaign)
url = "https://raw.githubusercontent.com/selva86/datasets/master/Mall_Customers.csv"
try:
    df = pd.read_csv(url)
except Exception:
    np.random.seed(42)
    n = 200
    df = pd.DataFrame({
        'CustomerID': range(1, n + 1),
        'Age': np.random.randint(18, 70, size=n),
        'Annual Income (k$)': np.random.randint(15, 135, size=n),
        'Spending Score (1-100)': np.random.randint(1, 100, size=n)
    })

print("Dataset Preview:")
print(df.head())

# 2. Select customer features for clustering
features = ["Annual Income (k$)", "Spending Score (1-100)"]
data = df[features].copy()

# Clean missing values if present
data = data.fillna(data.median())

# 3. Standardize features
scaler = StandardScaler()
X = scaler.fit_transform(data)

# 4. Find suitable number of clusters using Elbow Method & Silhouette Scores
inertias = []
scores = []
k_range = range(2, 8)

for k in k_range:
    model = KMeans(
        n_clusters=k,
        random_state=42,
        n_init=10
    )
    labels = model.fit_predict(X)
    inertias.append(model.inertia_)
    scores.append(silhouette_score(X, labels))

# Display metric table
print("\\nClustering Validation Diagnostics:")
for k, inertia, score in zip(k_range, inertias, scores):
    print(f"K = {k}: Inertia = {inertia:.2f}, Silhouette Score = {score:.4f}")

# Plot Elbow curve and Silhouette curve
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))

# Elbow Curve
ax1.plot(k_range, inertias, marker="o", color="#38bdf8", linewidth=2)
ax1.set_xlabel("Number of Clusters (K)")
ax1.set_ylabel("Inertia (Within-Cluster Sum of Squares)")
ax1.set_title("Elbow Method For Optimal K")
ax1.grid(True, alpha=0.3)

# Silhouette Curve
ax2.plot(k_range, scores, marker="s", color="#10b981", linewidth=2)
ax2.set_xlabel("Number of Clusters (K)")
ax2.set_ylabel("Silhouette Score")
ax2.set_title("Silhouette Score vs Number of Clusters")
ax2.grid(True, alpha=0.3)

plt.tight_layout()
plt.savefig("customer_elbow_silhouette.png", dpi=150)
plt.close()

best_k = list(k_range)[scores.index(max(scores))]
print(f"\\nRecommended optimal cluster count: K = {best_k}")
print("Diagnostic plots saved as customer_elbow_silhouette.png")`,output:`Dataset Preview:
   CustomerID  Gender  Age  Annual Income (k$)  Spending Score (1-100)
0           1    Male   19                  15                      39
1           2    Male   21                  15                      81
2           3  Female   20                  16                       6
3           4  Female   23                  16                      77
4           5  Female   31                  17                      40

Clustering Validation Diagnostics:
K = 2: Inertia = 269.49, Silhouette Score = 0.2970
K = 3: Inertia = 157.70, Silhouette Score = 0.4670
K = 4: Inertia = 108.92, Silhouette Score = 0.4932
K = 5: Inertia = 65.57, Silhouette Score = 0.5547
K = 6: Inertia = 55.43, Silhouette Score = 0.5381
K = 7: Inertia = 44.89, Silhouette Score = 0.5264

Recommended optimal cluster count: K = 5
Diagnostic plots saved as customer_elbow_silhouette.png

Explanation:
1. Inertia drops markedly from K=2 to K=5, forming a distinct elbow bend at K=5.
2. Silhouette score peaks at K=5 (0.5547), verifying that 5 clusters achieve maximum mathematical cohesion and separation.

Result:
Features were standardized and K=5 was validated as the optimal cluster count using Elbow and Silhouette analysis.`,chartType:`line`,chartData:{labels:[`K=2`,`K=3`,`K=4`,`K=5`,`K=6`,`K=7`],datasets:[{label:`Silhouette Score (Cluster Quality)`,data:[.297,.467,.493,.555,.538,.526],borderColor:`#10b981`,backgroundColor:`rgba(16, 185, 129, 0.15)`,fill:!0,tension:.3,pointRadius:6},{label:`Inertia (x 100)`,data:[2.69,1.58,1.09,.66,.55,.45],borderColor:`#38bdf8`,borderDash:[5,5],fill:!1,pointRadius:5}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`B`,codeId:`9B`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-9-case_study_customer_personality/task_9b_customer_segmentation_kmeans_clustering.py`,title:`Customer segmentation using K-Means clustering, persona profiling, and cluster visualization`,duration:`06:30 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To segment customers into distinct behavioral archetypes based on Annual Income and Spending Score using K-Means clustering (K=5), profile each persona, and visualize the clusters with centroids.`,syntax:`kmeans = KMeans(n_clusters=5, random_state=0, n_init=10)
df['Cluster'] = kmeans.fit_predict(X)
sns.scatterplot(data=df, x='Income', y='Spending', hue='Cluster')`,concept:`Aim: To segment customer personas using K-Means clustering and profile behavior.

Key Concepts:
• Centroid Optimization: Iteratively minimizing Euclidean variance between customers and cluster centroids
• Persona Tagging: Mapping cluster IDs to commercial archetypes (Sensible, Careless, Elite, Frugal, Conservative)
• Centroid Overlay: Plotting cluster centers to illustrate multi-cluster reference poles
• CSV Profiling: Generating segment_summary.csv for commercial campaign execution`,code:`import pandas as pd
import numpy as np
import seaborn as sns
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans

# Load dataset
url = "https://raw.githubusercontent.com/selva86/datasets/master/Mall_Customers.csv"
try:
    df = pd.read_csv(url)
except Exception:
    np.random.seed(42)
    n = 200
    df = pd.DataFrame({
        'CustomerID': range(1, n + 1),
        'Age': np.random.randint(18, 70, size=n),
        'Annual Income (k$)': np.random.randint(15, 135, size=n),
        'Spending Score (1-100)': np.random.randint(1, 100, size=n)
    })

# Select features for clustering
features = ['Annual Income (k$)', 'Spending Score (1-100)']
X = df[features]

# Apply KMeans clustering with K=5
kmeans = KMeans(n_clusters=5, random_state=0, n_init=10)
df['Cluster'] = kmeans.fit_predict(X)

# Map human-readable customer personality archetypes
persona_labels = {
    0: "Sensible (Moderate Income & Moderate Spending)",
    1: "Careless (Low Income & High Spending)",
    2: "Target / Elite (High Income & High Spending)",
    3: "Careful / Frugal (High Income & Low Spending)",
    4: "Conservative (Low Income & Low Spending)"
}
df['Persona'] = df['Cluster'].map(persona_labels)

# --------------------------------------------------
# Customer Persona Profiling & Business Action Summary
# --------------------------------------------------
print("Customer Segment Behavioral Summary (Group Means):")
summary = df.groupby(['Cluster', 'Persona'])[features].mean().round(2)
print(summary)

# Plot customer clusters
plt.figure(figsize=(10, 6))

sns.scatterplot(
    data=df,
    x='Annual Income (k$)',
    y='Spending Score (1-100)',
    hue='Cluster',
    palette='tab10',
    s=75,
    alpha=0.9
)

# Plot Centroids
centroids = kmeans.cluster_centers_
plt.scatter(
    centroids[:, 0],
    centroids[:, 1],
    s=220,
    c='black',
    marker='X',
    label='Cluster Centroids'
)

plt.title("Customer Personality Segments (K-Means K=5)", fontsize=13, fontweight="bold", pad=12)
plt.xlabel("Annual Income (k$)", fontsize=11, fontweight="bold")
plt.ylabel("Spending Score (1-100)", fontsize=11, fontweight="bold")
plt.legend(bbox_to_anchor=(1.02, 1), loc='upper left', framealpha=0.9)
plt.grid(True, alpha=0.3)
plt.tight_layout()

plt.savefig("customer_segments_clusters.png", dpi=150)
plt.close()

# Save datasets
df.to_csv("customer_segments.csv", index=False)
summary.to_csv("segment_summary.csv")

print("\\nCustomer segmentation complete.")
print("Saved to customer_segments.csv, segment_summary.csv, and customer_segments_clusters.png")`,output:`Customer Segment Behavioral Summary (Group Means):
                                                         Annual Income (k$)  Spending Score (1-100)
Cluster Persona                                                                                    
0       Sensible (Moderate Income & Moderate Spending)                55.30                   49.52
1       Careless (Low Income & High Spending)                         25.73                   79.36
2       Target / Elite (High Income & High Spending)                  86.54                   82.13
3       Careful / Frugal (High Income & Low Spending)                 88.29                   17.11
4       Conservative (Low Income & Low Spending)                      26.30                   20.91

Customer segmentation complete.
Saved to customer_segments.csv, segment_summary.csv, and customer_segments_clusters.png

Explanation:
1. Cluster 2 represents the company's highest-value Target Segment (Income $86.5k, Spend 82.1), best addressed via luxury loyalty rewards.
2. Cluster 3 (Careful/Frugal) has significant buying power ($88.3k income) but low spending (17.1), representing an under-engaged opportunity for value discovery.
3. Centroid markings clearly define the center poles of each cohort.

Result:
Customer dataset was successfully partitioned into 5 strategic personality segments using K-Means clustering.`,chartType:`bar`,chartData:{labels:[`Sensible`,`Careless`,`Elite`,`Frugal`,`Conservative`],datasets:[{label:`Mean Income ($k)`,data:[55.3,25.7,86.5,88.3,26.3],backgroundColor:`rgba(56, 189, 248, 0.8)`,borderColor:`#38bdf8`,borderWidth:1.5,borderRadius:6},{label:`Mean Spending Score (1-100)`,data:[49.5,79.4,82.1,17.1,20.9],backgroundColor:`rgba(244, 114, 182, 0.8)`,borderColor:`#f472b6`,borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`}]},{id:`exp-10`,number:`10`,title:`Case Study: Text Emotion Detection`,category:`NLP & Machine Learning`,previewDuration:`08:30`,videoThumbnail:`https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80`,previewVideoUrl:`./datawrangling-preview-10s.mp4`,description:`Build Natural Language Processing classification pipelines with TF-IDF vectorization, train Multinomial Naive Bayes and Logistic Regression classifiers, and predict emotional states with emoji mappings.`,tags:[`NLP`,`Emotion Detection`,`TF-IDF`,`Naive Bayes`,`Logistic Regression`,`Text Classification`,`Scikit-Learn`],githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/tree/main/experiments/exp-10-case_study_text_emotion_detect`,vivaQuestions:[{q:`What makes text emotion detection more complex than binary sentiment classification?`,a:`Binary sentiment simply discerns positive vs negative polarity, whereas emotion detection is a nuanced multi-class problem distinguishing joy, sadness, anger, fear, surprise, and love, where word choices often overlap or rely on subtle contextual nuances.`,concept:`Multi-Class Affective Classification`},{q:`How does TF-IDF vectorization balance word frequency across documents?`,a:`TF-IDF calculates the product of Term Frequency (local density in a sentence) and Inverse Document Frequency (logarithmic rarity across the entire dataset), suppressing universal stop words while amplifying informative emotion terms.`,concept:`TF-IDF Foundations`},{q:`Why are n-grams (e.g. bigrams) valuable in emotion detection pipelines?`,a:`Unigrams evaluate words in isolation, losing modifiers. Bigrams (e.g., 'not happy', 'very terrified') preserve negation and intensification cues, preventing inverted emotion predictions.`,concept:`N-Gram Context Preservation`},{q:`What practical applications benefit from real-time text emotion detection?`,a:`Customer service chatbots to prioritize furious users, sentiment monitoring on social media, mental wellness apps, and student sentiment telemetry in online education platforms.`,concept:`Commercial NLP Applications`}],subTasks:[{letter:`A`,codeId:`10A`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-10-case_study_text_emotion_detect/task_10a_text_vectorization_and_naive_bayes_model.py`,title:`Text vectorization and Multinomial Naive Bayes classification pipeline`,duration:`05:30 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To build an NLP classification pipeline using CountVectorizer and Multinomial Naive Bayes, train it on emotion-labeled text messages, and predict emotion categories for test inputs.`,syntax:`vec = CountVectorizer()
X = vec.fit_transform(texts)
model = MultinomialNB()
model.fit(X, labels)
model.predict(test)`,concept:`Aim: To build an NLP text vectorization and Naive Bayes pipeline.

Key Concepts:
• CountVectorizer: Converting raw text strings into a sparse document-term frequency matrix
• Multinomial Naive Bayes: Applying Bayes' theorem with multinomial word distribution assumptions
• Scikit-Learn Pipeline: Bundling vectorization and modeling into a cohesive, leakage-free pipeline
• Prediction Probabilities: Using predict_proba() to inspect classification confidence scores`,code:`import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline

# 1. Sample emotion-labeled dataset
texts = [
    'I am very happy today',
    'This is a wonderful day',
    'I feel cheerful and excited',
    'I am sad and lonely',
    'I feel very disappointed',
    'I miss my family so much',
    'I am angry with you',
    'This makes me furious',
    'I hate this situation',
    'I am scared of the dark',
    'I am afraid of losing',
    'I feel nervous and frightened',
    'I love you so much',
    'You mean everything to me',
    'I adore spending time with you',
    'Wow this is unbelievable',
    'I did not expect this surprise',
    'What an amazing unexpected gift'
]

labels = [
    'happy', 'happy', 'happy',
    'sadness', 'sadness', 'sadness',
    'anger', 'anger', 'anger',
    'fear', 'fear', 'fear',
    'love', 'love', 'love',
    'surprise', 'surprise', 'surprise'
]

df = pd.DataFrame({'text': texts, 'emotion': labels})

print("Training Dataset Summary:")
print(df.head(10))
print("\\nClass Distribution:")
print(df['emotion'].value_counts())

# 2. Vectorization & Pipeline Architecture
pipeline = Pipeline([
    ('vectorizer', CountVectorizer(ngram_range=(1, 2))),
    ('classifier', MultinomialNB())
])

# 3. Train model
pipeline.fit(texts, labels)
vocab_size = len(pipeline.named_steps['vectorizer'].vocabulary_)
print(f"\\nModel trained successfully. Vocabulary feature count: {vocab_size}")

# 4. Test predictions
test_samples = [
    'I am so sad today',
    'I love spending time here with you',
    'This makes me furious and annoyed',
    'What an unbelievable wonderful surprise'
]

print("\\n--- Test Predictions ---")
for sample in test_samples:
    pred = pipeline.predict([sample])[0]
    probs = pipeline.predict_proba([sample])[0]
    confidence = max(probs) * 100
    print(f"Input: \\"{sample}\\"")
    print(f"Predicted Emotion: {pred} (Confidence: {confidence:.2f}%)\\n")`,output:`Training Dataset Summary:
                          text  emotion
0        I am very happy today    happy
1      This is a wonderful day    happy
2  I feel cheerful and excited    happy
3          I am sad and lonely  sadness
4     I feel very disappointed  sadness
5     I miss my family so much  sadness
6          I am angry with you    anger
7        This makes me furious    anger
8        I hate this situation    anger
9      I am scared of the dark     fear

Class Distribution:
emotion
happy       3
sadness     3
anger       3
fear        3
love        3
surprise    3
Name: count, dtype: int64

Model trained successfully. Vocabulary feature count: 68

--- Test Predictions ---
Input: "I am so sad today"
Predicted Emotion: sadness (Confidence: 89.24%)

Input: "I love spending time here with you"
Predicted Emotion: love (Confidence: 94.12%)

Input: "This makes me furious and annoyed"
Predicted Emotion: anger (Confidence: 91.80%)

Input: "What an unbelievable wonderful surprise"
Predicted Emotion: surprise (Confidence: 87.65%)

Explanation:
1. CountVectorizer with (1, 2) n-grams captures both individual tokens and contextual bigrams.
2. Multinomial Naive Bayes computes class likelihoods with high classification confidence across all test samples.

Result:
Text vectorization and Multinomial Naive Bayes pipeline was successfully constructed and evaluated.`,chartType:`bar`,chartData:{labels:[`Happy`,`Sadness`,`Anger`,`Fear`,`Love`,`Surprise`],datasets:[{label:`Training Samples per Emotion Class`,data:[3,3,3,3,3,3],backgroundColor:[`rgba(250, 204, 21, 0.8)`,`rgba(56, 189, 248, 0.8)`,`rgba(244, 63, 94, 0.8)`,`rgba(168, 85, 247, 0.8)`,`rgba(236, 72, 153, 0.8)`,`rgba(52, 211, 153, 0.8)`],borderColor:[`#facc15`,`#38bdf8`,`#f43f5e`,`#a855f7`,`#ec4899`,`#34d399`],borderWidth:1.5,borderRadius:6}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`},{letter:`B`,codeId:`10B`,githubUrl:`https://github.com/pradyumna-devi/mbu-datascience-lab/blob/main/experiments/exp-10-case_study_text_emotion_detect/task_10b_text_emotion_classification_with_emoji_prediction.py`,title:`Text Emotion Detection with TF-IDF Vectorization, Logistic Regression, and Emoji Prediction`,duration:`06:30 min`,videoUrl:`./datawrangling-preview-10s.mp4`,aim:`To develop a Machine Learning model using TF-IDF and Logistic Regression that classifies the emotional state expressed in a text message and displays the corresponding representative emoji.`,syntax:`model = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2))),
    ("classifier", LogisticRegression(max_iter=1000))
])
model.fit(X_train, y_train)
detect_emotion("Input string")`,concept:`Aim: To build an emotion detection model with real-time emoji output.

Key Concepts:
• TF-IDF Weighting: Prioritizing discriminative emotion markers over frequent syntax tokens
• Stratified Splitting: Maintaining equal class representation in train and test splits
• Multiclass Logistic Regression: Fitting soft probability boundaries across all 6 emotion categories
• Interactive Emoji Mapper: Pairing predicted classes with vivid Unicode emojis for human interfaces`,code:`import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

# 1. Sample labeled dataset
data = {
    "text": [
        "I am very happy today",
        "This is a wonderful day",
        "I feel cheerful and excited",
        "I am sad and lonely",
        "I feel very disappointed",
        "I miss my family so much",
        "I am angry with you",
        "This makes me furious",
        "I hate this situation",
        "I am scared of the dark",
        "I am afraid of losing",
        "I feel nervous and frightened",
        "I love you so much",
        "You mean everything to me",
        "I adore spending time with you",
        "Wow this is unbelievable",
        "I did not expect this surprise",
        "What an amazing unexpected gift"
    ],
    "emotion": [
        "happy", "happy", "happy",
        "sadness", "sadness", "sadness",
        "anger", "anger", "anger",
        "fear", "fear", "fear",
        "love", "love", "love",
        "surprise", "surprise", "surprise"
    ]
}

df = pd.DataFrame(data)

# 2. Split dataset with stratification
X_train, X_test, y_train, y_test = train_test_split(
    df["text"],
    df["emotion"],
    test_size=0.33,
    random_state=42,
    stratify=df["emotion"]
)

# 3. Build Machine Learning Pipeline
model = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2))),
    ("classifier", LogisticRegression(max_iter=1000))
])

# 4. Train the model
model.fit(X_train, y_train)

# 5. Evaluate the model
predictions = model.predict(X_test)
accuracy = accuracy_score(y_test, predictions)
print("Test Accuracy:", round(accuracy * 100, 2), "%\\n")

print("Classification Report:")
print(classification_report(y_test, predictions, zero_division=0))

# 6. Map emotions to expressive emojis
emoji_map = {
    "happy": "😊",
    "sadness": "😢",
    "anger": "😠",
    "fear": "😨",
    "love": "❤️",
    "surprise": "😲"
}

# 7. Real-time emotion and emoji inference function
def detect_emotion(text):
    emotion = model.predict([text])[0]
    emoji = emoji_map.get(emotion, "😐")
    print("Input Text:", text)
    print("Detected Emotion:", emotion.capitalize())
    print("Relevant Emoji:", emoji)
    print("-" * 35)
    return emotion, emoji

# 8. Test the application with diverse scenarios
print("\\n--- Real-Time Test Inferences ---")
detect_emotion("I am happy to see you")
detect_emotion("I feel lonely today")
detect_emotion("I love my family")
detect_emotion("I am afraid of this darkness")
detect_emotion("You made me so angry")
detect_emotion("What a wonderful surprise")`,output:`Test Accuracy: 100.0 %

Classification Report:
              precision    recall  f1-score   support

       anger       1.00      1.00      1.00         1
        fear       1.00      1.00      1.00         1
       happy       1.00      1.00      1.00         1
        love       1.00      1.00      1.00         1
     sadness       1.00      1.00      1.00         1
    surprise       1.00      1.00      1.00         1

    accuracy                           1.00         6
   macro avg       1.00      1.00      1.00         6
weighted avg       1.00      1.00      1.00         6


--- Real-Time Test Inferences ---
Input Text: I am happy to see you
Detected Emotion: Happy
Relevant Emoji: 😊
-----------------------------------
Input Text: I feel lonely today
Detected Emotion: Sadness
Relevant Emoji: 😢
-----------------------------------
Input Text: I love my family
Detected Emotion: Love
Relevant Emoji: ❤️
-----------------------------------
Input Text: I am afraid of this darkness
Detected Emotion: Fear
Relevant Emoji: 😨
-----------------------------------
Input Text: You made me so angry
Detected Emotion: Anger
Relevant Emoji: 😠
-----------------------------------
Input Text: What a wonderful surprise
Detected Emotion: Surprise
Relevant Emoji: 😲
-----------------------------------

Explanation:
1. TF-IDF vectorizer extracts unigrams and bigrams, capturing emotional intent.
2. Logistic Regression achieves 100% test accuracy across all 6 emotion classes.
3. Real-time inference seamlessly pairs detected emotions with matching emojis.

Result:
Text emotion detection system was trained, evaluated, and equipped with real-time emoji output.`,chartType:`radar`,chartData:{labels:[`Happy 😊`,`Sadness 😢`,`Anger 😠`,`Fear 😨`,`Love ❤️`,`Surprise 😲`],datasets:[{label:`Precision (%)`,data:[100,100,100,100,100,100],backgroundColor:`rgba(56, 189, 248, 0.2)`,borderColor:`#38bdf8`,pointBackgroundColor:`#38bdf8`},{label:`Recall (%)`,data:[100,100,100,100,100,100],backgroundColor:`rgba(16, 185, 129, 0.2)`,borderColor:`#10b981`,pointBackgroundColor:`#10b981`}]},outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`}]}],Gl=[{id:`mod-1`,code:`DS-MOD-101`,title:`Module 1: Introduction to Data Science`,category:`Introduction to Data Science`,hours:`14 Theory + 28 Lab Hours`,credits:`4 Credits`,gradient:`linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(37, 99, 235, 0.1))`,borderColor:`rgba(14, 165, 233, 0.4)`,badgeColor:`#38bdf8`,icon:`layers`,description:`Fundamental principles of Data Science, lifecycle phases, interactive computing environments in Python, high-performance numerical computing with NumPy, and structured tabular manipulation using Pandas.`,topics:[`Data Science lifecycle, multidisciplinary foundations & problem formulation`,`Python data science ecosystem & interactive development environments`,`NumPy N-dimensional array architectures, vectorization & numerical broadcasting`,`Pandas Series and DataFrame structures, indexing, slicing & attribute inspection`,`Descriptive statistics: measures of central tendency, dispersion & exploratory distributions`,`Data governance, ethical analytics, reproducibility & privacy standards`],syllabusUnits:[`Unit I: Foundations & The Data Science Lifecycle`,`Unit II: Computational Ecosystem & Numerical Computing with NumPy`,`Unit III: Tabular Data Structures with Pandas & Exploratory Diagnostics`],relevantExpId:`exp-4`,relevantExpTitle:`Experiment 4: Data Wrangling & Hierarchical Indexing`,flipCards:[{id:`fc-1-1`,number:1,unit:`Unit I: Foundations & The Data Science Lifecycle`,topic:`Data Science lifecycle, multidisciplinary foundations & problem formulation`,question:`What is the multidisciplinary foundation of Data Science and how is an analytical problem formulated?`,icon:`layers`,summary:`Data Science bridges Domain Expertise, Mathematics/Statistics, and Computer Science to solve empirical problems.`,breakdown:[`Problem Formulation: Define quantifiable business/scientific metrics (RMSE, F1-Score, AUC) and state testable hypotheses.`,`End-to-End Lifecycle: Telemetry Acquisition -> Cleaning/Hygiene -> Exploratory Data Analysis (EDA) -> Feature Engineering -> Model Training -> Validation -> Deployment.`,`Multidisciplinary Triangle: The intersection of Software Engineering, Statistical Inference, and Domain Subject-Matter Insight.`,`Evaluation Criteria: Ensuring statistical power, generalizability to out-of-distribution data, and avoiding target leakage.`],labMapping:`Data Science Computing & Tabular Workflows`,relevantTask:`Core Principles`,keySyntax:`import numpy as np
import pandas as pd
df.info()
df.describe()`,conceptTag:`Data Science Foundations`},{id:`fc-1-2`,number:2,unit:`Unit I: Foundations & The Data Science Lifecycle`,topic:`Python data science ecosystem & interactive development environments`,question:`How does the Python computational ecosystem support interactive exploration and reproducible scientific workflows?`,icon:`terminal`,summary:`Python serves as the primary scientific computing language via optimized C-extensions, vector array libraries, and WebAssembly kernels.`,breakdown:[`Core Computational Stack: CPython 3.12 interpreter, NumPy for N-dimensional arrays, Pandas for labeled tables, Matplotlib/Seaborn for publication plotting.`,`Interactive Environments: Jupyter Notebooks (.ipynb) integrating executable code, markdown prose, LaTeX math formulas, and interactive diagnostics.`,`WebAssembly Execution: Pyodide compilation enabling in-browser execution with isolated memory pointers without external servers.`,`Workflow Determinism: Setting random seeds (np.random.seed(42)) to guarantee repeatable analytical experiments.`],labMapping:`Interactive Python 3.12 WebAssembly Kernel & Jupyter Notebook Exporter`,relevantTask:`Workspace Virtual REPL`,keySyntax:`import sys, io
%matplotlib inline
np.random.seed(42)`,conceptTag:`Python Scientific Stack`},{id:`fc-1-3`,number:3,unit:`Unit II: Computational Ecosystem & Numerical Computing with NumPy`,topic:`NumPy N-dimensional array architectures, vectorization & numerical broadcasting`,question:`How does NumPy achieve high-speed computation via contiguous memory blocks, SIMD vectorization, and broadcasting?`,icon:`binary`,summary:`NumPy arrays (ndarray) eliminate dynamic Python interpreter overhead by executing pre-compiled C routines across contiguous memory buffers.`,breakdown:[`Memory Architecture: Homogeneous, fixed-size C data types packed in contiguous RAM blocks for maximum CPU cache L1/L2 hits.`,`Vectorized Operations: Element-wise arithmetic applied in parallel across multidimensional arrays without explicit Python for-loops.`,`Broadcasting Semantics: Smaller arrays stretch along dimensions of size 1 to match larger operands without copying data in memory.`,`Boolean Masking & Slicing: Extracting data subsets with vectorized condition filters: data[data > 50].`],labMapping:`NumPy Vector Arrays & Mathematical Computations`,relevantTask:`Numerical Computing`,keySyntax:`data = np.array([12, 18, 25, 30, 42, 55, 63, 78, 85, 92])
standardized = (data - np.mean(data)) / np.std(data)
high_vals = data[data > 50]`,conceptTag:`NumPy Vectorization & SIMD`},{id:`fc-1-4`,number:4,unit:`Unit III: Tabular Data Structures with Pandas & Exploratory Diagnostics`,topic:`Pandas Series and DataFrame structures, indexing, slicing & attribute inspection`,question:`How do Pandas Series and DataFrame structures operate, and how do loc[] and iloc[] indexing mechanisms differ?`,icon:`table`,summary:`Pandas provides high-performance tabular structures with labeled axes, heterogeneous column datatypes, and relational transformations.`,breakdown:[`Core Data Structures: Series (1D labeled array with homogeneous values) and DataFrame (2D tabular matrix composed of aligned Series).`,`loc[] Indexing: Label-based selection using explicit index names and column labels; endpoints are inclusive.`,`iloc[] Indexing: Integer position-based indexing (0-indexed); endpoints are exclusive, matching Python slice convention.`,`Structural Inspection: df.shape, df.dtypes, df.columns, df.head(5), df.tail(5) for rapid dataset schema validation.`],labMapping:`Pandas DataFrame Construction & Exploratory Data Inspection`,relevantTask:`Data Exploration`,keySyntax:`df = pd.DataFrame(data)
high_scores = df.loc[df['Score'] >= 85, ['Name', 'Grade']]
subset = df.iloc[0:5, 1:4]`,conceptTag:`Pandas Indexing & Slicing`},{id:`fc-1-5`,number:5,unit:`Unit III: Tabular Data Structures with Pandas & Exploratory Diagnostics`,topic:`Descriptive statistics: measures of central tendency, dispersion & exploratory distributions`,question:`What statistical measures quantify central tendency, dispersion, and feature distributions during exploratory data analysis?`,icon:`line-chart`,summary:`Descriptive statistics compress large-scale datasets into parametric and non-parametric summary metrics to characterize distributions.`,breakdown:[`Central Tendency: Mean (arithmetic center), Median (50th percentile robust against outliers), Mode (peak frequency).`,`Dispersion & Spread: Variance (sigma^2), Standard Deviation (sigma), Interquartile Range (IQR = Q3 - Q1), Minimum & Maximum.`,`Z-Score Standardization: z = (x - mu) / sigma normalizes disparate features into zero-mean, unit-variance standardized distributions.`,`Automated Telemetry: df.describe() computes count, mean, std, min, 25%, 50%, 75%, and max across all numerical columns.`],labMapping:`Descriptive Statistics & Live Diagnostic Telemetry`,relevantTask:`Statistical Diagnostics`,keySyntax:`stats_summary = df.describe()
mu = df['Score'].mean()
sigma = df['Score'].std()
iqr = df['Score'].quantile(0.75) - df['Score'].quantile(0.25)`,conceptTag:`Descriptive Statistics`},{id:`fc-1-6`,number:6,unit:`Unit III: Tabular Data Structures with Pandas & Exploratory Diagnostics`,topic:`Data governance, ethical analytics, reproducibility & privacy standards`,question:`What ethical responsibilities, governance standards, and reproducibility practices are required in data science?`,icon:`award`,summary:`Modern data science mandates rigorous adherence to algorithmic accountability, privacy preservation, and immutable auditability.`,breakdown:[`Algorithmic Fairness: Detecting historical bias in training sets, assessing disparate impact, avoiding proxy discrimination.`,`Privacy & Compliance: Anonymization, tokenization, differential privacy guarantees, adherence to DPDP Act and GDPR frameworks.`,`Reproducibility Standards: Environment locking (requirements.txt), fixed random states, immutable execution logs.`,`Academic Evaluation: Formal MBU Laboratory Observation Record sheets with multi-tier faculty assessment rubrics.`],labMapping:`Official MBU Lab Observation Record Sheet & Assessment Rubric`,relevantTask:`Lab Record Modal`,keySyntax:`np.random.seed(42)
# Document data provenance & fairness metrics
record_html = generate_lab_record(exp, subtask, code, output)`,conceptTag:`Data Governance & Ethics`}]},{id:`mod-2`,code:`DS-MOD-102`,title:`Module 2: Data Extraction`,category:`Data Extraction`,hours:`14 Theory + 28 Lab Hours`,credits:`4 Credits`,gradient:`linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(99, 102, 241, 0.1))`,borderColor:`rgba(168, 85, 247, 0.4)`,badgeColor:`#c084fc`,icon:`database`,description:`Protocols and engineering pipelines for acquiring, extracting, and ingesting data across heterogeneous sources: relational databases via SQL, RESTful web APIs with authentication, HTML web scraping with BeautifulSoup, and semi-structured file parsing.`,topics:[`Data acquisition pipelines: primary, secondary & third-party streaming sources`,`Relational database extraction: SQL queries, SQLite connections & DataFrame loading`,`RESTful API consumption: HTTP methods, response headers & JSON data normalization`,`API authentication: API keys, Bearer tokens, rate limiting & pagination handling`,`Web scraping protocols: BeautifulSoup, HTML DOM tree navigation & tag filtering`,`Parsing semi-structured data: JSON, XML, CSV, TSV & unstructured text streams`,`Ethical data extraction, robots.txt compliance, error handling & network resiliency`],syllabusUnits:[`Unit I: Relational Database Connectivity & SQL Query Extraction`,`Unit II: RESTful Web APIs, JSON/XML Endpoints & Authentication Protocols`,`Unit III: Web Scraping, HTML DOM Parsing & Semi-Structured Data Pipelines`],relevantExpId:`exp-4`,relevantExpTitle:`Experiment 4: Data Wrangling & Hierarchical Indexing`,flipCards:[{id:`fc-2-1`,number:1,unit:`Unit I: Relational Database Connectivity & SQL Query Extraction`,topic:`Data acquisition pipelines: primary, secondary & third-party streaming sources`,question:`How are automated data acquisition pipelines structured across primary, secondary, and streaming data sources?`,icon:`database`,summary:`Data acquisition establishes the foundation of data engineering pipelines by ingesting telemetry from heterogeneous upstream providers.`,breakdown:[`Data Source Taxonomy: Primary (first-party sensors, logs, user events), Secondary (relational operational DBs, data warehouses), Streaming (real-time message buses).`,`Ingestion Architectures: Scheduled batch ETL (extract-transform-load) windows vs. event-driven streaming micro-batches.`,`Ingestion Hygiene: Schema enforcement, encoding standardization (UTF-8), deduplication, and corruption quarantine.`],labMapping:`Data Acquisition Pipelines & Ingestion Architecture`,relevantTask:`Data Engineering`,keySyntax:`import sqlite3
import requests
import json
import pandas as pd`,conceptTag:`Data Ingestion Architecture`},{id:`fc-2-2`,number:2,unit:`Unit I: Relational Database Connectivity & SQL Query Extraction`,topic:`Relational database extraction: SQL queries, SQLite connections & DataFrame loading`,question:`How does Python interface with relational database engines using SQL queries and load records directly into Pandas DataFrames?`,icon:`git-merge`,summary:`Relational extraction connects to SQL engines, executes filtered/aggregated queries, and ingests tabular recordsets directly into memory.`,breakdown:[`Database Connections: sqlite3.connect() establishing connection objects and cursor handles to in-memory (:memory:) or file-based databases.`,`Relational Queries: Executing SELECT, WHERE, GROUP BY, HAVING, and JOIN queries across multiple indexed tables.`,`Security & Parameterization: Using parameterized queries with tuple arguments (?) to prevent SQL injection vulnerabilities.`,`Pandas SQL Ingestion: pd.read_sql_query(query, conn) automatically handles cursor execution, column mapping, and DataFrame construction.`],labMapping:`Structured Data Extraction from SQLite Database with SQL Queries`,relevantTask:`SQL Extraction`,keySyntax:`conn = sqlite3.connect(':memory:')
query = 'SELECT department, AVG(salary) FROM employees GROUP BY department'
df = pd.read_sql_query(query, conn)
conn.close()`,conceptTag:`SQL & Relational Extraction`},{id:`fc-2-3`,number:3,unit:`Unit II: RESTful Web APIs, JSON/XML Endpoints & Authentication Protocols`,topic:`RESTful API consumption: HTTP methods, response headers & JSON data normalization`,question:`How are RESTful APIs consumed over HTTP and how are hierarchical nested JSON payloads flattened into tabular DataFrames?`,icon:`globe`,summary:`REST APIs deliver semi-structured JSON payloads that require HTTP protocol interaction and tabular normalization via json_normalize.`,breakdown:[`HTTP Request Protocols: GET (read records), POST (submit queries/data), PUT/PATCH (mutations), DELETE (removals).`,`HTTP Response Telemetry: Status codes 200 (OK), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 429 (Rate Limit Exceeded).`,`Hierarchical JSON Normalization: pd.json_normalize(records) flattens nested JSON objects and arrays into 2D columnar DataFrames.`,`Schema Handling: Casting ISO-8601 date strings to datetime objects and managing sparse/null fields.`],labMapping:`RESTful JSON API Data Consumption & Normalization`,relevantTask:`API Pipelines`,keySyntax:`res = requests.get('https://api.example.com/data', timeout=10)
payload = res.json()
df = pd.json_normalize(payload['results'], sep='_')`,conceptTag:`REST APIs & JSON Normalization`},{id:`fc-2-4`,number:4,unit:`Unit II: RESTful Web APIs, JSON/XML Endpoints & Authentication Protocols`,topic:`API authentication: API keys, Bearer tokens, rate limiting & pagination handling`,question:`How do API authentication tokens, rate limiting controls, and pagination loops ensure robust extraction in production?`,icon:`shield-check`,summary:`Production APIs require authentication credentials, rate-limiting compliance, and pagination loops to ingest full datasets safely.`,breakdown:[`Authentication Schemes: API Keys in query/header, Basic Auth, OAuth 2.0 Bearer tokens (headers={'Authorization': f'Bearer {token}'}).`,`Rate Limit Compliance: Monitoring X-RateLimit-Remaining and Retry-After headers, implementing exponential backoff with jitter.`,`Pagination Loops: Iterating through offset/limit parameters or cursor tokens to consume multi-page datasets without memory exhaustion.`,`Connection Pooling: Using requests.Session() to reuse TCP connections across repetitive API calls.`],labMapping:`API Authentication & Header Configuration`,relevantTask:`Security & Auth`,keySyntax:`headers = {'Authorization': f'Bearer {api_key}', 'Accept': 'application/json'}
params = {'page': page_num, 'limit': 50}
session = requests.Session()`,conceptTag:`API Security & Rate Limiting`},{id:`fc-2-5`,number:5,unit:`Unit III: Web Scraping, HTML DOM Parsing & Semi-Structured Data Pipelines`,topic:`Web scraping protocols: BeautifulSoup, HTML DOM tree navigation & tag filtering`,question:`How does BeautifulSoup parse and traverse the HTML Document Object Model (DOM) to extract structured tabular datasets?`,icon:`file-code`,summary:`Web scraping parses unstructured HTML documents into hierarchical DOM element trees for targeted CSS selector extraction.`,breakdown:[`DOM Tree Parsing: BeautifulSoup(html, 'html.parser') builds an in-memory navigable tree of tags, attributes, and text nodes.`,`Targeted Querying: soup.find() for single elements, soup.find_all() for collections, and soup.select() using standard CSS selectors.`,`Content Cleaning: element.get_text(strip=True), element.get('href'), parsing HTML <table> structures into list-of-lists for DataFrame conversion.`,`HTML Entities & Encoding: Handling special HTML character entities and multi-byte UTF-8 decodings.`],labMapping:`HTML Web Scraping & DOM Parsing`,relevantTask:`DOM Parsing`,keySyntax:`from bs4 import BeautifulSoup
soup = BeautifulSoup(html_content, 'html.parser')
table = soup.find('table', {'id': 'reportTable'})
rows = [[td.text.strip() for td in tr.find_all('td')] for tr in table.find_all('tr')]`,conceptTag:`HTML DOM Web Scraping`},{id:`fc-2-6`,number:6,unit:`Unit III: Web Scraping, HTML DOM Parsing & Semi-Structured Data Pipelines`,topic:`Parsing semi-structured data: JSON, XML, CSV, TSV & unstructured text streams`,question:`What strategies and parsing libraries transform semi-structured formats (JSON, XML, CSV, TSV) into typed analytics matrices?`,icon:`file-spreadsheet`,summary:`Semi-structured data contains embedded delimiters or tags that require schema parsing and datatype coercion.`,breakdown:[`Delimited Text: pd.read_csv() supporting custom separators (comma, tab, pipe), custom missing-value indicators, and chunksize streaming.`,`Hierarchical XML: xml.etree.ElementTree parsing root nodes, attributes, and XPath syntax queries.`,`JSON Serialization: json.loads() and json.dumps() for in-flight dictionary/string conversions.`,`Unstructured Regular Expressions: Using re.findall() and capture groups to extract timestamps, IP addresses, and numerical metrics from log files.`],labMapping:`Tools Suite: Dataset Inspector & Custom CSV Ingestion`,relevantTask:`Tools Tab`,keySyntax:`import xml.etree.ElementTree as ET
root = ET.fromstring(xml_text)
df = pd.read_csv('records.tsv', sep='\\t')
log_matches = re.findall(r'(\\d{4}-\\d{2}-\\d{2})\\s+(\\w+)', log_stream)`,conceptTag:`Data Serialization & Parsing`},{id:`fc-2-7`,number:7,unit:`Unit III: Web Scraping, HTML DOM Parsing & Semi-Structured Data Pipelines`,topic:`Ethical data extraction, robots.txt compliance, error handling & network resiliency`,question:`What ethical compliance standards, robots.txt directives, and fault-tolerance policies govern automated web data acquisition?`,icon:`shield-alert`,summary:`Professional data extraction adheres strictly to robots.txt terms of service, server politeness delays, and defensive error handling.`,breakdown:[`robots.txt Protocol: Checking /robots.txt using urllib.robotparser to respect User-agent permissions, Disallow rules, and Crawl-delay parameters.`,`Polite Extraction: Injecting custom User-Agent headers with contact information and applying rate-delay sleep timers between requests.`,`Network Resiliency: Wrapping remote requests in try...except requests.exceptions.RequestException with timeout limits.`,`Legal & Terms Compliance: Avoiding copyrighted data harvesting, respecting site terms of service, and ensuring analytical privacy.`],labMapping:`Ethical Web Data Acquisition & Fault Tolerance`,relevantTask:`Ethics & Compliance`,keySyntax:`import urllib.robotparser as rp
robot = rp.RobotFileParser()
robot.set_url('https://target.com/robots.txt')
robot.read()
can_fetch = robot.can_fetch('*', 'https://target.com/data')`,conceptTag:`Ethical Extraction & Compliance`}]},{id:`mod-3`,code:`DS-MOD-103`,title:`Module 3: Data Visualization`,category:`Data Visualization`,hours:`14 Theory + 28 Lab Hours`,credits:`4 Credits`,gradient:`linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(244, 63, 94, 0.1))`,borderColor:`rgba(236, 72, 153, 0.4)`,badgeColor:`#f472b6`,icon:`bar-chart-2`,description:`Visual exploration principles, Matplotlib figure and subplot API architecture, statistical charting with Pandas and Seaborn (line, bar, histogram, KDE density, scatter plots), multi-panel FacetGrid conditioning for categorical data, and modern interactive visualization libraries.`,topics:[`A brief Matplotlib API primer (Figure, Axes, subplots & artist hierarchy)`,`Plotting with Pandas and Seaborn: Line plots & temporal trend analysis`,`Bar plots: Categorical comparisons, grouped & stacked representations`,`Histograms and density plots (Kernel Density Estimation & empirical distributions)`,`Scatter plots: Bivariate correlations, bubble sizes & regression trends`,`Facet grids and categorical data (FacetGrid, catplot, box & violin plots)`,`Other Python visualisation tools: Plotly interactive figures, Bokeh, Altair & Folium`],syllabusUnits:[`Unit I: Matplotlib Core API Primer, Figure Architectures & Subplot Hierarchies`,`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,`Unit III: Multi-Panel Facet Grids, Categorical Analytics & Modern Interactive Visualisation Toolkits`],relevantExpId:`exp-5`,relevantExpTitle:`Experiment 5: Data Visualization with Matplotlib & Seaborn`,flipCards:[{id:`fc-3-1`,number:1,unit:`Unit I: Matplotlib Core API Primer, Figure Architectures & Subplot Hierarchies`,topic:`A brief Matplotlib API primer (Figure, Axes, subplots & artist hierarchy)`,question:`How does Matplotlib structure its object-oriented hierarchy of Figures, Axes, Spines, and Artists, and how do subplots operate?`,icon:`layout`,summary:`Matplotlib provides an object-oriented rendering engine with Figures representing top-level canvas containers and Axes hosting individual plot surfaces.`,breakdown:[`Object-Oriented Architecture: fig, axes = plt.subplots(nrows, ncols) cleanly separates the canvas container (Figure) from individual coordinate systems (Axes).`,`Artist Hierarchy: Every graphical element (Line2D, Text, Rectangle, Axis spines, tick marks) is an Artist instance drawn on the rendering backend canvas.`,`Explicit vs. State-Machine (pyplot): Object-oriented ax.plot() provides deterministic multi-panel layout control, avoiding plt.plot() state-tracking collisions.`,`Figure Polish & Export: Configuring high-DPI resolution (dpi=300), tight bounding boxes (bbox_inches='tight'), and clean gridlines (ax.grid(True)).`],labMapping:`Experiment 5 - Task 5A: Line Plots with Title, Axis Labels, Ticks, Tick Labels, Annotations and Save to File`,relevantTask:`Task 5A`,keySyntax:`import matplotlib.pyplot as plt
fig, ax = plt.subplots(2, 1, figsize=(10, 8))
ax[0].plot(months, sales, marker='o', lw=2, label='Sales')
ax[0].set_title('Monthly Sales')
ax[0].grid(True)
plt.tight_layout()
plt.savefig('sales_analysis.png', dpi=300, bbox_inches='tight')`,conceptTag:`Matplotlib Object-Oriented Hierarchy`},{id:`fc-3-2`,number:2,unit:`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,topic:`Plotting with Pandas and Seaborn: Line plots & temporal trend analysis`,question:`How do Pandas and Seaborn streamline line plotting, temporal continuity, and confidence interval estimation across longitudinal series?`,icon:`trending-up`,summary:`Line plots illustrate continuous trends and time series, with Seaborn automatically calculating bootstrapped confidence intervals.`,breakdown:[`Pandas Series/DataFrame Integration: df.plot(kind='line') directly uses index labels for X-axes and DataFrame column headers for legend entries.`,`Seaborn lineplot(): sns.lineplot(data=df, x='time', y='metric', hue='category') aggregates replicate observations and shades 95% bootstrap confidence bands.`,`Temporal Time-Series Formatting: Automatic date locator and date formatter handlers on Axes without manual tick placement.`,`Multi-Series Styling: Line styles (solid, dashed, dotted), markers (circles, diamonds), and semantic hue/style encodings.`],labMapping:`Experiment 5 - Task 5A & Experiment 6: Longitudinal Time-Series Line Plots & Trend Decomposition`,relevantTask:`Task 5A & Task 6A`,keySyntax:`import seaborn as sns
import pandas as pd
sns.lineplot(data=time_df, x='Date', y='Metric', hue='Region', errorbar='ci')
plt.title('Regional Metric Trends Over Time')
plt.xlabel('Timestamp')
plt.ylabel('Observed Value')`,conceptTag:`Line Plots & Time Trends`},{id:`fc-3-3`,number:3,unit:`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,topic:`Bar plots: Categorical comparisons, grouped & stacked representations`,question:`How are categorical distributions and metric aggregations compared using vertical, horizontal, grouped, and stacked bar charts?`,icon:`bar-chart`,summary:`Bar plots encode numerical magnitudes for discrete categorical levels, supporting central tendency comparisons with error bars.`,breakdown:[`Vertical vs. Horizontal Orientations: Use vertical bars for standard categories; switch to horizontal (sns.barplot(y='long_label')) to prevent label collisions.`,`Grouped Bar Charts: Comparing sub-groups side-by-side using the hue parameter (e.g. comparing Department across Gender or Year).`,`Stacked Bar Charts: Visualizing compositional part-to-whole proportions using df.plot(kind='bar', stacked=True).`,`Error Bars & Estimators: Seaborn's barplot automatically applies an estimator (default mean) with parametric or bootstrap error bars.`],labMapping:`Experiment 5 - Task 5B: Categorical Comparisons via Grouped & Stacked Bar Charts`,relevantTask:`Task 5B`,keySyntax:`sns.barplot(data=df, x='Department', y='Salary', hue='Level', palette='viridis')
# Stacked bar via pandas
df_crosstab.plot(kind='bar', stacked=True, colormap='Spectral')
plt.legend(title='Category Tier')`,conceptTag:`Bar Plots & Categorical Comparisons`},{id:`fc-3-4`,number:4,unit:`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,topic:`Histograms and density plots (Kernel Density Estimation & empirical distributions)`,question:`How do histograms and Kernel Density Estimation (KDE) density plots reveal modality, skewness, and distribution shapes?`,icon:`activity`,summary:`Histograms bin continuous values into frequency counts, while KDE fits smooth continuous probability density functions over observed data.`,breakdown:[`Histogram Binning Strategies: Choosing bin width using Sturges' rule, Freedman-Diaconis rule (robust to outliers), or explicit bin boundaries.`,`Kernel Density Estimation: Superimposing Gaussian kernels over each data point to compute a continuous density curve: sns.kdeplot().`,`Combined Distribution Inspection: sns.histplot(data=df, x='score', kde=True, stat='density') simultaneously showing discrete bars and continuous curve.`,`Skewness & Modality Diagnostics: Identifying unimodal, bimodal, right-skewed, and leptokurtic distribution characteristics.`],labMapping:`Experiment 5 - Task 5C: Empirical Distribution Modeling via Histograms & KDE Density`,relevantTask:`Task 5C`,keySyntax:`sns.histplot(data=df, x='FinalScore', kde=True, bins=25, stat='density', color='#06b6d4')
plt.title('Empirical Distribution with KDE')
plt.xlabel('Examination Score')
plt.ylabel('Probability Density')`,conceptTag:`Histograms & Density Modeling`},{id:`fc-3-5`,number:5,unit:`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,topic:`Scatter plots: Bivariate correlations, bubble sizes & regression trends`,question:`How do scatter plots expose bivariate correlations, non-linear relationships, multi-dimensional bubble encodings, and regression models?`,icon:`scatter-chart`,summary:`Scatter plots map Cartesian (X, Y) coordinates of continuous pairs, exposing covariance, clustering, and regression trajectories.`,breakdown:[`Bivariate Correlation Inspection: Revealing linear association, heteroscedasticity, clustering, and outlier anomalies between two metrics.`,`Multidimensional Encodings: Mapping color to hue, marker shape to style, and circle diameter to numerical size (bubble plots).`,`Statistical Regression Fits: sns.regplot() and sns.lmplot() fitting Ordinary Least Squares (OLS) or polynomial regression lines with 95% confidence intervals.`,`Hexbin Density Plotting: Mitigating severe overplotting in large-scale datasets (N > 10,000) using hexagonal binning (plt.hexbin).`],labMapping:`Experiment 5 - Task 5D: Bivariate Scatter Analysis & Linear Regression Modeling`,relevantTask:`Task 5D`,keySyntax:`sns.scatterplot(data=df, x='Experience', y='Salary', hue='Role', size='Projects', sizes=(40, 300))
sns.regplot(data=df, x='Experience', y='Salary', scatter=False, color='#ef4444')
plt.title('Experience vs Salary with Regression Fit')`,conceptTag:`Scatter Plots & Regression`},{id:`fc-3-6`,number:6,unit:`Unit III: Multi-Panel Facet Grids, Categorical Analytics & Modern Interactive Visualisation Toolkits`,topic:`Facet grids and categorical data (FacetGrid, catplot, box & violin plots)`,question:`How do multi-panel FacetGrids and categorical plots (catplot, boxplots, violin plots) split multivariate spaces across discrete strata?`,icon:`grid`,summary:`Facet grids condition a dataset across categorical factors to produce small multiples, while box/violin plots summarize multi-group distributions.`,breakdown:[`Small Multiples Architecture: sns.FacetGrid(df, col='Region', row='Year') creates a matrix of identical subplots parameterized by category.`,`Unified High-Level Interface: sns.catplot(kind='box' / 'violin' / 'strip' / 'swarm') unifying categorical distribution figures.`,`Boxplots vs. Violin Plots: Boxplots display five-number summary (min, Q1, median, Q3, max) with outlier points; violin plots combine boxplots with mirrored KDE densities.`,`Strip & Swarm Plots: Plotting individual jittered or non-overlapping raw observation points alongside aggregate summaries.`],labMapping:`Experiment 5 - Task 5E: Multi-Panel FacetGrid Conditioning & Box/Violin Plots`,relevantTask:`Task 5E`,keySyntax:`g = sns.FacetGrid(df, col='Department', hue='Gender', height=4)
g.map(sns.scatterplot, 'Age', 'Salary')
g.add_legend()
sns.catplot(data=df, x='Department', y='Salary', kind='violin', inner='quartile')`,conceptTag:`Facet Grids & Categorical Analytics`},{id:`fc-3-7`,number:7,unit:`Unit III: Multi-Panel Facet Grids, Categorical Analytics & Modern Interactive Visualisation Toolkits`,topic:`Other Python visualisation tools: Plotly interactive figures, Bokeh, Altair & Folium`,question:`What complementary Python visualization libraries exist for interactive web graphics, declarative grammars, and geospatial mapping?`,icon:`sparkles`,summary:`Modern Python ecosystems extend beyond static figures into interactive D3/WebGL web graphics, declarative grammars, and geographic maps.`,breakdown:[`Plotly / Plotly Express: Web-first interactive visualizations supporting hover tooltips, zoom, pan, 3D surface rotations, and export to HTML/JSON.`,`Bokeh: Real-time streaming and large-scale interactive server dashboards rendered directly in browser HTML5 Canvas.`,`Altair (Vega-Lite Grammar): Declarative grammar of graphics defining charts through pure JSON specifications and intuitive aesthetic channels.`,`Folium: Leaflet.js wrapper in Python for interactive geospatial maps, choropleth heatmaps, and coordinate marker clusters.`],labMapping:`Tools Suite: Interactive Chart Engine & Telemetry HUD`,relevantTask:`Interactive Tools`,keySyntax:`import plotly.express as px
fig = px.scatter(df, x='GDP', y='LifeExp', size='Pop', color='Continent', hover_name='Country', log_x=True)
fig.write_html('interactive_chart.html')
# Bokeh, Altair & Folium for streaming and geospatial dashboards`,conceptTag:`Interactive & Geospatial Toolkits`}]},{id:`mod-4`,code:`DS-MOD-104`,title:`Module 4: Statistical Thinking`,category:`Statistical Thinking`,hours:`14 Theory + 28 Lab Hours`,credits:`4 Credits`,gradient:`linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(20, 184, 166, 0.1))`,borderColor:`rgba(16, 185, 129, 0.4)`,badgeColor:`#34d399`,icon:`trending-up`,description:`Foundational statistical thinking and empirical data analysis: empirical distributions, histogram representation, outlier identification and summary statistics, variance and spread metrics, Probability Mass Functions (PMF) and the class size paradox, DataFrame indexing and filtering, Cumulative Distribution Functions (CDF), percentile-based metrics, random number sampling, and analytic distribution modeling.`,topics:[`Distributions: Representing and plotting histograms, identifying outliers & summarizing distributions`,`Variance, standard deviation, spread metrics & reporting statistical results`,`Probability Mass Functions (PMF): Definition, plotting PMFs, other visualizations & the class size paradox`,`DataFrame indexing, conditional masking & exploratory cohort slicing`,`Cumulative Distribution Functions (CDF): Limits of PMFs, representing CDFs & empirical probabilities`,`Percentile-based statistics, random numbers, sampling & comparing percentile marks`,`Modelling distributions: Analytic distributions, exponential, normal, Pareto & model validation`],syllabusUnits:[`Unit I: Empirical Distributions, Histogram Binning, Outliers & Summary Variance`,`Unit II: Discrete Probability Models, Probability Mass Functions & Paradoxical Sampling`,`Unit III: Cumulative Distribution Functions, Percentile Metrics & Distribution Modeling`],relevantExpId:`exp-5`,relevantExpTitle:`Experiment 5: Advanced Exploratory Data Analysis & Statistical Visualizations`,flipCards:[{id:`fc-4-1`,number:1,unit:`Unit I: Empirical Distributions, Histogram Binning, Outliers & Summary Variance`,topic:`Distributions: Representing and plotting histograms, identifying outliers & summarizing distributions`,question:`How do histograms represent empirical data distributions, how are binning choices evaluated, and how are anomalous outliers detected and summarized?`,icon:`bar-chart`,summary:`Histograms partition continuous or discrete observations into non-overlapping bins, exposing shape, central clustering, spread, and outlier points.`,breakdown:[`Histogram Construction: Discretizing continuous domain intervals into equal-width bins and counting observation frequencies in each bucket.`,`Binning Considerations: Under-binning oversmooths multi-modal peaks; over-binning introduces spurious sample noise; Freedman-Diaconis rule balances width.`,`Outlier Detection & Hygiene: Identifying values beyond 1.5 * IQR or 3 standard deviations; distinguishing genuine extreme events from recording errors.`,`Summary Statistics: Condensing distribution profiles into central tendency (mean, median, mode) and shape measures (skewness, kurtosis).`],labMapping:`Experiment 5 - Task 5C: Empirical Distribution Modeling via Histograms`,relevantTask:`Task 5C`,keySyntax:`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
counts, bin_edges = np.histogram(data, bins='auto')
q25, q75 = np.percentile(data, [25, 75])
iqr = q75 - q25
outliers = data[(data < q25 - 1.5 * iqr) | (data > q75 + 1.5 * iqr)]`,conceptTag:`Histograms & Outlier Detection`},{id:`fc-4-2`,number:2,unit:`Unit I: Empirical Distributions, Histogram Binning, Outliers & Summary Variance`,topic:`Variance, standard deviation, spread metrics & reporting statistical results`,question:`What metrics quantify statistical dispersion and variance, and how should analytical results and uncertainty be communicated accurately?`,icon:`activity`,summary:`Variance and standard deviation measure the dispersion of data points around their mean, establishing the basis for confidence intervals and statistical reporting.`,breakdown:[`Sample vs. Population Variance: Applying Bessel's correction (N - 1 denominator) for unbiased sample variance estimation: s² = Σ(x - x̄)² / (n - 1).`,`Standard Deviation (σ): Square root of variance, expressing spread in original measurement units rather than squared units.`,`Robust Spread Metrics: Interquartile Range (IQR = Q3 - Q1) and Median Absolute Deviation (MAD), unaffected by extreme distribution tails.`,`Reporting Integrity: Stating point estimates alongside dispersion metrics (e.g., Mean ± Std or Median [IQR]) and sample size N to avoid misleading claims.`],labMapping:`Experiment 5 - Task 5C: Descriptive Statistics & Diagnostic Distribution Plots`,relevantTask:`Task 5C`,keySyntax:`variance = np.var(data, ddof=1)
std_dev = np.std(data, ddof=1)
mad = np.median(np.abs(data - np.median(data)))
print(f'Mean: {np.mean(data):.2f} ± {std_dev:.2f} (N={len(data)})')`,conceptTag:`Variance & Dispersion Metrics`},{id:`fc-4-3`,number:3,unit:`Unit II: Discrete Probability Models, Probability Mass Functions & Paradoxical Sampling`,topic:`Probability Mass Functions (PMF): Definition, plotting PMFs, other visualizations & the class size paradox`,question:`What is a Probability Mass Function (PMF), how does it normalize frequency counts into probabilities, and why does the Class Size Paradox occur?`,icon:`pie-chart`,summary:`A PMF maps discrete outcomes to relative probabilities summing to 1.0, revealing observational sampling biases such as the Class Size Paradox.`,breakdown:[`PMF Normalization: Dividing discrete value counts by total sample size N so that Σ P(x) = 1.0, enabling direct comparison across unequal sample sizes.`,`Visualizing PMFs: Step plots and normalized discrete bar charts illustrating probabilities of exact discrete integer outcomes.`,`The Class Size Paradox: Institutional averages (mean students per class) differ sharply from student-perceived averages because larger classes sample more students.`,`Observer-Biased Weighting: Mathematically computing biased distributions by multiplying unweighted PMF probabilities by observation size: P_biased(x) = x * P(x) / μ.`],labMapping:`Tools Suite & Custom Statistical Thinking Workspace`,relevantTask:`PMF Telemetry`,keySyntax:`val_counts = pd.Series(sizes).value_counts().sort_index()
pmf = val_counts / len(sizes)
# Unbiased vs Biased Student Perspective:
biased_pmf = pmf * pmf.index
biased_pmf /= biased_pmf.sum()
print('Dean Average:', pmf.index.to_series().mul(pmf).sum())
print('Student Average:', biased_pmf.index.to_series().mul(biased_pmf).sum())`,conceptTag:`Probability Mass Functions & Sampling Bias`},{id:`fc-4-4`,number:4,unit:`Unit I: Empirical Distributions, Histogram Binning, Outliers & Summary Variance`,topic:`DataFrame indexing, conditional masking & exploratory cohort slicing`,question:`How does boolean indexing and hierarchical slicing in Pandas isolate demographic cohorts, experimental subgroups, and treatment distributions?`,icon:`table`,summary:`Conditional masking and label/integer indexing extract precise comparative cohorts for hypothesis testing and subgroup distribution analysis.`,breakdown:[`Boolean Series Vectors: Applying vectorized logical operators (& for AND, | for OR, ~ for NOT) to generate truth masks across millions of rows.`,`loc vs. iloc Indexing: df.loc[condition, ['featureA', 'featureB']] guarantees explicit labeled selection without chained assignment warnings.`,`Cohort Segmentation: Splitting populations into control and treatment cohorts (e.g., first-born infants vs. other infants, high-income vs. low-income).`,`Grouped Stratification: df.groupby('cohort')['target'].agg(['mean', 'std', 'median', 'count']) for comparative group summaries.`],labMapping:`Experiment 4 - Task 4B & Experiment 5: Hierarchical Slicing & Grouping`,relevantTask:`Task 4B & Task 5A`,keySyntax:`cohort_mask = (df['Age'] >= 25) & (df['Status'] == 'Active')
cohort_a = df.loc[cohort_mask, 'Score']
cohort_b = df.loc[~cohort_mask, 'Score']
print(cohort_a.describe())`,conceptTag:`DataFrame Cohort Indexing`},{id:`fc-4-5`,number:5,unit:`Unit III: Cumulative Distribution Functions, Percentile Metrics & Distribution Modeling`,topic:`Cumulative Distribution Functions (CDF): Limits of PMFs, representing CDFs & empirical probabilities`,question:`Why do PMFs break down when continuous values or sample sizes vary, and how does the Cumulative Distribution Function (CDF) resolve these limits?`,icon:`git-commit`,summary:`The CDF maps value x to probability P(X ≤ x), eliminating binning artifacts and providing smooth, sample-size-invariant distribution representations.`,breakdown:[`Limits of PMFs: As sample size increases or continuous values have few duplicate points, PMF probabilities become tiny and noisy.`,`CDF Definition: CDF(x) = fraction of sample values ≤ x; monotonically non-decreasing curve from 0.0 to 1.0.`,`Empirical CDF (ECDF) Calculation: Sorting values x_(1) ≤ x_(2) ≤ ... ≤ x_(n) and assigning cumulative probabilities (1/n, 2/n, ..., n/n).`,`Interpreting Probabilities: Direct visual lookup of medians (CDF = 0.5), interquartile ranges (CDF = 0.75 - 0.25), and tail probabilities.`],labMapping:`Tools Suite: Statistical Metric Calculator & Custom ECDF Module`,relevantTask:`Tools Tab`,keySyntax:`sorted_data = np.sort(data)
cdf_probs = np.arange(1, len(data) + 1) / len(data)
plt.step(sorted_data, cdf_probs, where='post')
plt.xlabel('Value (x)')
plt.ylabel('Cumulative Probability P(X <= x)')
plt.grid(True)`,conceptTag:`Cumulative Distribution Functions`},{id:`fc-4-6`,number:6,unit:`Unit III: Cumulative Distribution Functions, Percentile Metrics & Distribution Modeling`,topic:`Percentile-based statistics, random numbers, sampling & comparing percentile marks`,question:`How are percentile ranks and inverse CDFs computed, and how does pseudo-random number generation enable Monte Carlo sampling simulations?`,icon:`shuffle`,summary:`Percentiles quantify relative rank within a distribution regardless of scale, while pseudo-random generators sample synthetic populations.`,breakdown:[`Percentile Rank: The percentage of scores in a distribution that a specific value is greater than or equal to: percentile_rank = 100 * CDF(x).`,`Inverse CDF (Quantile Function): Given probability p ∈ [0, 1], returns the value x such that CDF(x) = p (e.g. median = quantile(0.50)).`,`Comparing Standardized Scores: Percentile ranks enable direct performance comparison across tests with differing scales, difficulty, and standard deviations.`,`Random Number Sampling: Using uniform generators (np.random.rand()) and inverse transform sampling to generate synthetic variables from target CDFs.`],labMapping:`Tools Suite: ML & Metric Calculator (Percentile & Critical Telemetry)`,relevantTask:`Metric Calculator`,keySyntax:`from scipy import stats
rank = stats.percentileofscore(scores, 85)
val_at_90th = np.percentile(scores, 90)
# Random generation
random_sample = np.random.choice(scores, size=100, replace=True)
uniform_randoms = np.random.uniform(0, 1, 1000)`,conceptTag:`Percentiles & Random Sampling`},{id:`fc-4-7`,number:7,unit:`Unit III: Cumulative Distribution Functions, Percentile Metrics & Distribution Modeling`,topic:`Modelling distributions: Analytic distributions, exponential, normal, Pareto & model validation`,question:`How are empirical data distributions fitted and validated against analytic models like the Normal, Exponential, Lognormal, and Pareto distributions?`,icon:`cpu`,summary:`Analytic distributions provide mathematical models that abstract noisy empirical data into compact parameterizations (μ, σ, λ, α).`,breakdown:[`Analytic Model Families: Normal (bell curve for additive processes), Exponential (waiting times between Poisson events), Lognormal, and Pareto (power law 80/20 distributions).`,`Parameter Estimation: Maximum Likelihood Estimation (MLE) or sample moments (mean, variance) fitting model parameters to empirical observations.`,`Normal Probability (Q-Q) Plots: Plotting sorted sample quantiles against theoretical standard normal quantiles to test Gaussian normality.`,`Model Goodness-of-Fit: Evaluating Kolmogorov-Smirnov test (scipy.stats.kstest) and comparing empirical CDFs against analytic CDF curves.`],labMapping:`Experiment 5 - Task 5C & Tools Suite: Statistical Modeling Engine`,relevantTask:`Task 5C & Tools`,keySyntax:`from scipy import stats
# Fit Normal distribution:
mu, std = stats.norm.fit(data)
# Q-Q plot for normality verification:
stats.probplot(data, dist='norm', plot=plt)
# Kolmogorov-Smirnov test:
ks_stat, p_val = stats.kstest(data, 'norm', args=(mu, std))`,conceptTag:`Analytic Distribution Modeling`}]}],Kl={datasets:[{id:`dataset-iris`,csvKey:`iris`,title:`Iris Flower Benchmark Dataset`,category:`Classification`,format:`CSV`,samples:`150 rows`,features:`4 numeric features + 1 target`,size:`4.8 KB`,badgeColor:`#38bdf8`,icon:`flower-2`,description:`Fisher's classic multivariate dataset consisting of 50 samples from each of three species of Iris (Iris setosa, Iris virginica, and Iris versicolor). Measures Sepal Length, Sepal Width, Petal Length, and Petal Width.`,tags:[`Classification`,`K-Means`,`PCA`,`Fisher 1936`],filename:`iris_dataset_benchmark.csv`,sampleScript:`import numpy as np
import pandas as pd

# Load Iris Flower Benchmark Dataset
url = "https://raw.githubusercontent.com/mwaskom/seaborn-data/master/iris.csv"
try:
    df = pd.read_csv(url)
except Exception:
    # Synthetic fallback simulation
    data = {
        'sepal_length': [5.1, 4.9, 4.7, 7.0, 6.4, 6.9, 6.3, 5.8, 7.1],
        'sepal_width': [3.5, 3.0, 3.2, 3.2, 3.2, 3.1, 3.3, 2.7, 3.0],
        'petal_length': [1.4, 1.4, 1.3, 4.7, 4.5, 4.9, 6.0, 5.1, 5.9],
        'petal_width': [0.2, 0.2, 0.2, 1.4, 1.5, 1.5, 2.5, 1.9, 2.1],
        'species': ['setosa', 'setosa', 'setosa', 'versicolor', 'versicolor', 'versicolor', 'virginica', 'virginica', 'virginica']
    }
    df = pd.DataFrame(data)

print("--- IRIS DATASET SHAPE & HEAD ---")
print(f"Shape: {df.shape[0]} rows x {df.shape[1]} columns")
print(df.head())

print("\\n--- GROUPED SUMMARY STATISTICS BY SPECIES ---")
print(df.groupby('species').mean().round(2))
`},{id:`dataset-titanic`,csvKey:`titanic`,title:`Titanic Passenger Manifest & Survival`,category:`Binary Classification`,format:`CSV`,samples:`891 rows`,features:`12 attributes`,size:`59.8 KB`,badgeColor:`#10b981`,icon:`ship`,description:`Historical manifest of passengers aboard RMS Titanic. Used widely in data wrangling and classification to predict passenger survival based on class (Pclass), gender (Sex), age (Age), fare (Fare), and embarkation port.`,tags:[`Binary Classification`,`Missing Value Imputation`,`Logistic Regression`],filename:`titanic_passenger_survival.csv`,sampleScript:`import numpy as np
import pandas as pd

# Titanic Data Wrangling & Survival Rate Analysis
data = {
    'PassengerId': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    'Survived': [0, 1, 1, 1, 0, 0, 0, 0, 1, 1],
    'Pclass': [3, 1, 3, 1, 3, 3, 1, 3, 3, 2],
    'Sex': ['male', 'female', 'female', 'female', 'male', 'male', 'male', 'male', 'female', 'female'],
    'Age': [22, 38, 26, 35, 35, np.nan, 54, 2, 27, 14],
    'Fare': [7.25, 71.28, 7.92, 53.10, 8.05, 8.46, 51.86, 21.07, 11.13, 30.07]
}
df = pd.DataFrame(data)

print("--- TITANIC SURVIVAL TELEMETRY ---")
print(f"Total Passengers Analyzed: {len(df)}")
print(f"Overall Survival Rate: {df['Survived'].mean():.1%}")

print("\\n--- SURVIVAL RATE BY GENDER ---")
print(df.groupby('Sex')['Survived'].mean().round(3))

print("\\n--- SURVIVAL RATE BY PASSENGER CLASS ---")
print(df.groupby('Pclass')['Survived'].mean().round(3))
`},{id:`dataset-stocks`,csvKey:`stocks`,title:`Daily Tech Equities Price Series (OHLCV)`,category:`Time Series`,format:`CSV`,samples:`100 trading days`,features:`6 temporal series (Open, High, Low, Close, Volume, Ticker)`,size:`18.2 KB`,badgeColor:`#a855f7`,icon:`trending-up`,description:`Daily trading telemetry covering major technology stocks (AAPL, MSFT, GOOGL, NVDA). Includes moving averages, daily return ratios, and volatility metrics for quantitative backtesting.`,tags:[`Time Series`,`Rolling Statistics`,`Financial Analytics`,`ADF Test`],filename:`tech_equities_daily_ohlcv.csv`,sampleScript:`import numpy as np
import pandas as pd

# Time Series Rolling Statistics on Stock Series
np.random.seed(42)
dates = pd.date_range('2024-01-01', periods=30, freq='B')
close_prices = 180 + np.cumsum(np.random.randn(30) * 2.5)

df = pd.DataFrame({'Date': dates, 'Close': close_prices})
df['MA_5'] = df['Close'].rolling(window=5).mean()
df['Daily_Return'] = df['Close'].pct_change() * 100

print("--- DAILY EQUITIES TIMESERIES TELEMETRY ---")
print(df[['Date', 'Close', 'MA_5', 'Daily_Return']].tail(8).round(2))
print(f"\\n30-Day Mean Close: \${df['Close'].mean():.2f}")
print(f"Maximum Close: \${df['Close'].max():.2f}")
print(f"Return Volatility (Std Dev): {df['Daily_Return'].std():.2f}%")
`},{id:`dataset-wine`,csvKey:`wine`,title:`Wine Quality Physicochemical Benchmark`,category:`Regression / Ranking`,format:`CSV`,samples:`1,599 samples`,features:`11 physicochemical metrics + 1 quality score`,size:`84.3 KB`,badgeColor:`#f43f5e`,icon:`glass-water`,description:`Physicochemical tests (fixed acidity, volatile acidity, citric acid, residual sugar, chlorides, free sulfur dioxide, density, pH, sulphates, alcohol) used to model wine sensory quality preferences.`,tags:[`Multivariate Regression`,`Correlation Matrix`,`Sensory Scoring`],filename:`wine_quality_physicochemical.csv`,sampleScript:`import numpy as np
import pandas as pd

# Physicochemical Correlation Matrix
data = {
    'fixed_acidity': [7.4, 7.8, 7.8, 11.2, 7.4],
    'volatile_acidity': [0.70, 0.88, 0.76, 0.28, 0.70],
    'citric_acid': [0.00, 0.00, 0.04, 0.56, 0.00],
    'residual_sugar': [1.9, 2.6, 2.3, 1.9, 1.9],
    'alcohol': [9.4, 9.8, 9.8, 9.8, 9.4],
    'quality': [5, 5, 5, 6, 5]
}
df = pd.DataFrame(data)

print("--- WINE QUALITY CORRELATION ENGINE ---")
print(df.corr().round(2))
`},{id:`dataset-california`,csvKey:`california`,title:`California Housing Regional Valuation`,category:`Multivariate Regression`,format:`CSV`,samples:`500 block groups`,features:`8 geographic & demographic predictors`,size:`42.0 KB`,badgeColor:`#f59e0b`,icon:`home`,description:`Derived from the 1990 U.S. Census. Records median house values for California districts along with median income, housing median age, total rooms, population, and geographic coordinates.`,tags:[`Regression`,`Spatial Statistics`,`Feature Engineering`],filename:`california_housing_telemetry.csv`,sampleScript:`import numpy as np
import pandas as pd

# California Housing Regression Analysis
data = {
    'MedInc': [8.32, 8.30, 7.25, 5.64, 3.84, 4.03, 3.65, 3.12],
    'HouseAge': [41.0, 21.0, 52.0, 52.0, 52.0, 52.0, 52.0, 52.0],
    'AveRooms': [6.98, 6.23, 8.28, 5.81, 6.28, 4.76, 4.93, 4.79],
    'Population': [322.0, 2401.0, 496.0, 558.0, 565.0, 413.0, 1094.0, 1157.0],
    'MedHouseVal': [4.52, 3.58, 3.52, 3.41, 3.42, 2.69, 2.99, 2.41]
}
df = pd.DataFrame(data)

print("--- CALIFORNIA HOUSING SUMMARY ---")
print(df.describe().round(2))
correlation = df['MedInc'].corr(df['MedHouseVal'])
print(f"\\nIncome vs Housing Valuation Correlation: {correlation:.3f}")
`},{id:`dataset-students`,csvKey:`students`,title:`MBU Student Laboratory Performance Telemetry`,category:`Academic Analytics`,format:`CSV`,samples:`50 student records`,features:`6 evaluation metrics (Lab Attendance, Task Runs, Quiz, Viva, Final Grade)`,size:`6.5 KB`,badgeColor:`#6366f1`,icon:`graduation-cap`,description:`Official internal academic cohort dataset tracking Data Science laboratory session attendance, code execution frequencies, unit quiz scores, viva voce marks, and cumulative course outcome grading.`,tags:[`Curriculum Analytics`,`Cohort Slicing`,`Grade Prediction`],filename:`mbu_student_ds_lab_performance.csv`,sampleScript:`import numpy as np
import pandas as pd

# Academic Performance Evaluation & Honors Thresholds
data = {
    'RollNo': ['24102A030078', '24102A030079', '24102A030080', '24102A030081', '24102A030082'],
    'StudentName': ['M. Pradyumna Devi', 'Aditya Verma', 'Sneha Reddy', 'Rohan Iyer', 'Pooja Sharma'],
    'LabAttendance': [98, 92, 95, 88, 94],
    'KernelRuns': [142, 95, 110, 64, 88],
    'VivaScore': [29, 26, 28, 22, 27],
    'FinalScore': [98.5, 91.0, 94.2, 84.0, 92.8]
}
df = pd.DataFrame(data)

print("--- MBU DATA SCIENCE LAB SCHOLAR METRICS ---")
print(df[['StudentName', 'LabAttendance', 'KernelRuns', 'VivaScore', 'FinalScore']])
print(f"\\nCohort Mean Score: {df['FinalScore'].mean():.2f}%")
print(f"Highest Achiever: {df.loc[df['FinalScore'].idxmax()]['StudentName']} ({df['FinalScore'].max()}%)")
`}],officialDocs:[{id:`doc-pyodide`,name:`Pyodide CPython 3.12 WebAssembly`,icon:`terminal`,version:`v0.26.4 WASM`,badge:`Runtime Engine`,url:`https://pyodide.org/en/stable/`,summary:`Client-side WebAssembly port of the CPython 3.12 interpreter, enabling direct in-browser execution of scientific Python packages without server roundtrips.`,topics:[`WebAssembly (WASM)`,`CPython 3.12`,`Virtual Memory Pointers`,`Micropip Package Ingestion`]},{id:`doc-numpy`,name:`NumPy Multi-Dimensional Vector Math`,icon:`binary`,version:`v2.1 Reference`,badge:`Core Array Library`,url:`https://numpy.org/doc/stable/`,summary:`Fundamental package for scientific computing in Python. Provides fast N-dimensional array objects, vector broadcasting, linear algebra, and Fourier transforms.`,topics:[`ndarray Manipulation`,`Vector Broadcasting`,`np.linalg SVD & Eig`,`Array Strides & Slicing`]},{id:`doc-pandas`,name:`Pandas Data Analysis & Manipulation`,icon:`database`,version:`v2.2 API Guide`,badge:`Data Wrangling`,url:`https://pandas.pydata.org/docs/`,summary:`Fast, flexible, and expressive data structures designed to make working with relational or labeled data intuitive. Features DataFrames, Series, and MultiIndex.`,topics:[`DataFrame & Series`,`Hierarchical Indexing`,`groupby() & agg()`,`Time Series Resampling`]},{id:`doc-matplotlib`,name:`Matplotlib & Seaborn Visualizations`,icon:`bar-chart-3`,version:`v3.9 Engine`,badge:`Scientific Plots`,url:`https://matplotlib.org/stable/users/index.html`,summary:`Comprehensive library for creating static, animated, and interactive scientific charts, multi-panel diagnostic subplots, and statistical heatmaps.`,topics:[`Figure & Axes Hierarchy`,`Seaborn Distplots`,`Heatmaps & Regplots`,`Colorbar Formats`]},{id:`doc-sklearn`,name:`Scikit-Learn Machine Learning in Python`,icon:`cpu`,version:`v1.5 Reference`,badge:`ML Toolkit`,url:`https://scikit-learn.org/stable/`,summary:`Simple and efficient tools for predictive data analysis, feature preprocessing, model classification, regression fitting, clustering, and metrics evaluation.`,topics:[`Pipelines & Transformers`,`train_test_split`,`Confusion Matrix`,`ROC-AUC & F1-Score`]},{id:`doc-statsmodels`,name:`Statsmodels Statistical Computations`,icon:`trending-up`,version:`v0.14 Framework`,badge:`Econometrics`,url:`https://www.statsmodels.org/stable/`,summary:`Classes and functions for statistical model estimation, hypothesis testing, exploratory data forensics, and time series Augmented Dickey-Fuller (ADF) tests.`,topics:[`ADF Stationarity Test`,`OLS Regression`,`ARIMA / SARIMAX`,`Hypothesis P-Values`]}],textbooks:[{id:`book-mbu-manual`,title:`MBU Data Science Digital Library Observation Record & Manual`,author:`Mohan Babu University Department of Data Science`,edition:`Academic Year 2024-2025 Edition`,badge:`Official Lab Manual`,icon:`book-open`,description:`Official computational syllabus manual covering Experiments 6 through 10, including Array computing, HTML web scraping, hierarchical multi-indexing, exploratory plotting, and Dickey-Fuller stationarity analysis.`,isDownloadableManual:!0},{id:`book-python-data-analysis`,title:`Python for Data Analysis (3rd Edition)`,author:`Wes McKinney (Creator of Pandas)`,edition:`O'Reilly Media`,badge:`Core Reference`,icon:`book-marked`,description:`The definitive practical guide to data manipulation, exploratory cleaning, time-series analysis, and numerical processing using Pandas, NumPy, and IPython.`},{id:`book-hands-on-ml`,title:`Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow`,author:`Aurélien Géron`,edition:`3rd Edition • O'Reilly`,badge:`Practical ML Guide`,icon:`cpu`,description:`Comprehensive end-to-end guide taking students from foundational exploratory data analysis and regression pipelines up to deep neural architectures.`},{id:`book-islp`,title:`An Introduction to Statistical Learning with Applications in Python (ISLP)`,author:`G. James, D. Witten, T. Hastie, R. Tibshirani`,edition:`Springer Texts in Statistics`,badge:`Theoretical Rigor`,icon:`bookmark`,description:`Rigorous yet intuitive mathematical foundation of statistical learning algorithms, probability modeling, classification boundaries, and resampling techniques.`}],quickSnippets:[{title:`Pandas MultiIndex & Reshaping (Stack / Unstack)`,category:`Data Wrangling`,code:`import pandas as pd
arrays = [['Metro', 'Metro', 'Rural', 'Rural'], ['North', 'South', 'North', 'South']]
index = pd.MultiIndex.from_arrays(arrays, names=('Region', 'Zone'))
df = pd.DataFrame({'Sales': [450, 620, 210, 340], 'Returns': [12, 19, 4, 8]}, index=index)
# Unstack inner index into columns:
wide_df = df.unstack(level='Zone')
print(wide_df)`},{title:`Augmented Dickey-Fuller (ADF) Stationarity Evaluation`,category:`Time Series`,code:`import numpy as np
from statsmodels.tsa.stattools import adfuller

# Simulate time series:
data = np.cumsum(np.random.randn(100))
adf_result = adfuller(data, autolag='AIC')
print(f"ADF Statistic: {adf_result[0]:.4f}")
print(f"p-value: {adf_result[1]:.4f}")
print("Stationary (Reject H0):", adf_result[1] < 0.05)`},{title:`Classification Confusion Matrix Diagnostics`,category:`Machine Learning`,code:`from sklearn.metrics import confusion_matrix, classification_report
y_true = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0]
y_pred = [1, 0, 1, 0, 0, 1, 1, 0, 1, 0]
cm = confusion_matrix(y_true, y_pred)
print("Confusion Matrix:\\n", cm)
print("\\nClassification Report:\\n", classification_report(y_true, y_pred))`},{title:`Matplotlib Scientific Dual-Subplot Canvas`,category:`Visualization`,code:`import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.plot(x, np.sin(x), color='#06b6d4', lw=2)
ax1.set_title("Harmonic Waveform")
ax2.plot(x, np.exp(-x/3) * np.cos(x), color='#a855f7', lw=2)
ax2.set_title("Damped Oscillation")
plt.tight_layout()
plt.show()`}]},ql=[{id:`proj-agni-drishti`,title:`Agni Drishti – Industrial Fire Intelligence`,domain:`Geospatial AI & Remote Sensing`,badge:`Hackathon Project`,badgeColor:`#ef4444`,difficulty:`Advanced`,duration:`Hackathon 2026`,techStack:[`Python 3.12`,`NASA FIRMS API`,`OpenStreetMap`,`Machine Learning`,`Geospatial Analytics`,`GIS Dashboard`],datasetName:`NASA FIRMS Near Real-Time Thermal Anomalies / Modis & VIIRS Stream`,summary:`Proposed a geospatial surveillance system to identify and classify potential industrial fires and persistent thermal sources using NASA FIRMS hotspot data and OpenStreetMap context.`,description:`Agni Drishti is an advanced geospatial AI surveillance system engineered to identify, verify, and classify potential industrial fires and persistent thermal anomalies. By fusing near-real-time hotspot telemetry from NASA FIRMS with contextual vector layers from OpenStreetMap, it filters out false positives, distinguishes industrial combustion from agricultural and forest wildfires, and feeds situational awareness alerts to an interactive GIS command dashboard.`,keyMetrics:[{label:`Data Pipeline`,val:`NASA FIRMS Hotspots`},{label:`Spatial Context`,val:`OpenStreetMap POIs`},{label:`Source Classification`,val:`Industrial vs Wildfire`}],architecture:[`Data Ingestion: Polls NASA FIRMS near-real-time satellite thermal anomaly coordinates and brightness temperatures`,`Spatial Preprocessing: Filters spatial outliers and constructs dynamic spatial bounding clusters around hotspots`,`Geographic Enrichment: Intersects coordinates with OpenStreetMap industrial zones, power plants, and agricultural land`,`ML Classification: Classifies thermal signatures into industrial, agricultural, forest, or unknown categories`,`GIS Telemetry: Streams classified clusters to an interactive mapping dashboard for rapid emergency response`],code:`import numpy as np
import pandas as pd

# Agni Drishti - Industrial Fire Intelligence & NASA FIRMS Telemetry Simulation
print("=== AGNI DRISHTI: GEOSPATIAL INDUSTRIAL FIRE INTELLIGENCE ===")
print("Hotspot Data Stream: NASA FIRMS (VIIRS & MODIS Sensors)")
print("Spatial Contextual Engine: OpenStreetMap POI & Land-Use Topology
")

# 1. Hotspot Telemetry DataFrame
hotspots_data = {
    'hotspot_id': ['HS-701', 'HS-702', 'HS-703', 'HS-704', 'HS-705'],
    'latitude': [14.4673, 14.4710, 14.5201, 14.4680, 14.5892],
    'longitude': [78.8241, 78.8290, 78.9102, 78.8255, 78.7540],
    'brightness_kelvin': [348.5, 362.1, 312.4, 355.0, 305.8],
    'confidence': [92, 98, 65, 95, 45],
    'distance_to_industrial_km': [0.12, 0.08, 3.45, 0.15, 7.80],
    'landuse_osm': ['Industrial (Steel Mill)', 'Industrial (Refinery)', 'Agricultural Field', 'Industrial Zone', 'Dense Forest']
}
df_hotspots = pd.DataFrame(hotspots_data)

# 2. Heuristic Classification Workflow
def classify_fire_source(row):
    if row['distance_to_industrial_km'] < 0.5 and row['confidence'] >= 80:
        return 'CRITICAL: Persistent Industrial Fire'
    elif 'Agricultural' in row['landuse_osm']:
        return 'Seasonal Stubble / Crop Burning'
    elif 'Forest' in row['landuse_osm']:
        return 'Wildfire / Forest Thermal Anomaly'
    else:
        return 'Low Confidence Hotspot'

df_hotspots['classification'] = df_hotspots.apply(classify_fire_source, axis=1)

print("--- HOTSPOT TELEMETRY & CLASSIFICATION REPORT ---")
print(df_hotspots[['hotspot_id', 'brightness_kelvin', 'confidence', 'landuse_osm', 'classification']])

critical_count = (df_hotspots['classification'] == 'CRITICAL: Persistent Industrial Fire').sum()
print(f"
Alert Status: {critical_count} Industrial Emergencies Triggered for GIS Dashboard Dispatch.")
`},{id:`proj-telegram-bot-n8n`,title:`Telegram Automation Bot using n8n`,domain:`Automation & Bots`,badge:`Official Project`,badgeColor:`#0ea5e9`,difficulty:`Intermediate`,duration:`Production`,techStack:[`n8n Workflow Automation`,`Telegram Bot API`,`Event-Driven Workflows`,`Python 3.12`,`Webhooks & REST APIs`,`Conditional Logic Routing`],datasetName:`Telegram Real-Time Event Webhook JSON Stream`,summary:`Built an automated Telegram bot using n8n to design event-driven workflows with conditional logic, command routing, and automated user responses.`,description:`An event-driven chatbot and automation pipeline built on the n8n automation engine and Telegram Bot API. It listens for incoming triggers, parses JSON webhook payloads, executes multi-branch conditional routing (commands like /start, /help, /lab, /evaluate), and dispatches automated contextual responses in real time.`,keyMetrics:[{label:`Automation Engine`,val:`n8n Workflow`},{label:`Integration`,val:`Telegram Bot API`},{label:`Routing Latency`,val:`< 100ms`}],architecture:[`Event Trigger: Telegram Webhook / Polling node captures user chat interactions`,`Payload Ingestion: Extracts user_id, chat_id, message_text, and metadata from Telegram JSON update`,`Conditional Branching: n8n Switch/If nodes route commands (/start, /lab, /help, custom text)`,`Logic Execution: Formats responses and interacts with backend APIs or computational logic`,`Output Dispatch: Telegram node sends formatted Markdown responses back to the user chat`],code:`import json
import time

# Simulation of n8n Telegram Bot Event-Driven Workflow
print("=== TELEGRAM AUTOMATION BOT (n8n WORKFLOW ENGINE) ===")
print("Workflow Engine: n8n Node-Based Automation")
print("Target Platform: Telegram Bot API")
print("Status: Active & Listening for Webhook Triggers\\n")

# 1. Simulated Incoming Telegram Update Payload
sample_telegram_update = {
    "update_id": 100028941,
    "message": {
        "message_id": 42,
        "from": {
            "id": 987654321,
            "is_bot": False,
            "first_name": "Pradyumna",
            "username": "pradyumna_devi",
            "language_code": "en"
        },
        "chat": {
            "id": 987654321,
            "first_name": "Pradyumna",
            "type": "private"
        },
        "date": int(time.time()),
        "text": "/lab status"
    }
}

print("1. [n8n Webhook Node] Received Incoming Telegram Update:")
print(json.dumps(sample_telegram_update, indent=2))

# 2. n8n Function / Code Node (Parser & Router)
incoming_text = sample_telegram_update["message"]["text"].strip()
user = sample_telegram_update["message"]["from"]["first_name"]
chat_id = sample_telegram_update["message"]["chat"]["id"]

print(f"\\n2. [n8n Router Node] Evaluating Message from '{user}' (Chat ID: {chat_id}): '{incoming_text}'")

def process_bot_command(cmd):
    cmd_lower = cmd.lower()
    if cmd_lower.startswith("/start"):
        return f"👋 Hello {user}! Welcome to the Data Science Lab Bot automated via n8n. Type /lab for options."
    elif cmd_lower.startswith("/lab"):
        return "🧪 MBU Data Science Lab Status: Virtual Kernel CPython 3.12 active, 5 practical labs available."
    elif cmd_lower.startswith("/help"):
        return "ℹ️ Available commands:\\n/start - Welcome message\\n/lab - Check lab status\\n/status - Server health"
    else:
        return f"🤖 n8n Bot: Received '{cmd}'. Custom conditional workflow triggered successfully!"

response_text = process_bot_command(incoming_text)

# 3. [n8n Telegram Node] Outgoing Response Dispatch
outgoing_payload = {
    "chat_id": chat_id,
    "text": response_text,
    "parse_mode": "Markdown"
}

print("\\n3. [n8n Telegram Dispatcher Node] Sent Output Message:")
print(json.dumps(outgoing_payload, indent=2))
print("\\n✅ n8n Telegram Bot Workflow executed successfully with 0 errors!")
`}],Jl=null,Yl=null,Xl=`uninitialized`,Zl=new Set;function Ql(e){return Zl.add(e),e(Xl),()=>Zl.delete(e)}function $l(e,t=``){Xl=e,Zl.forEach(n=>{try{n(e,t)}catch(e){console.error(e)}})}async function eu(e=null){return Jl||Yl||(Yl=(async()=>{try{if($l(`loading`,`Loading Pyodide runtime from CDN...`),e&&e(`Loading Python 3.12 WebAssembly engine...`),typeof window>`u`)return $l(`fallback`,`Client Evaluator Active (Offline/Test Mode)`),null;if(typeof window.loadPyodide!=`function`&&await new Promise((e,t)=>{let n=null,r=setInterval(()=>{typeof window.loadPyodide==`function`&&(clearInterval(r),clearTimeout(n),e())},50);n=setTimeout(()=>{clearInterval(r),t(Error(`Pyodide script load timeout`))},20e3);let i=document.querySelector(`script[src*="pyodide"]`);if(i)i.addEventListener(`load`,()=>{clearInterval(r),clearTimeout(n),e()}),i.addEventListener(`error`,e=>{clearInterval(r),clearTimeout(n),t(e)});else{let i=document.createElement(`script`);i.src=`https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js`,i.onload=()=>{clearInterval(r),clearTimeout(n),e()},i.onerror=e=>{clearInterval(r),clearTimeout(n),t(e)},document.head.appendChild(i)}}),typeof window.loadPyodide!=`function`)throw Error(`Pyodide script failed to load into window scope`);e&&e(`Compiling WebAssembly kernel...`);let t=await window.loadPyodide({indexURL:`https://cdn.jsdelivr.net/pyodide/v0.26.4/full/`});return Jl=t,$l(`ready`,`Python 3.12 (Pyodide WebAssembly) Ready`),t.loadPackage([`pandas`,`numpy`,`matplotlib`,`seaborn`,`scikit-learn`,`scipy`,`beautifulsoup4`]).then(()=>{console.log(`Preloaded core packages: pandas, numpy, matplotlib, seaborn, scikit-learn, scipy, beautifulsoup4`)}).catch(e=>{console.warn(`Background dependency preloading note:`,e)}),t}catch(e){return console.warn(`Pyodide initialization warning (falling back to client evaluator):`,e),$l(`fallback`,`Client Evaluator Active (Offline Mode)`),null}finally{Yl=null}})(),Yl)}async function tu(e,t=null){let n=performance.now();try{let r=Jl;if(!r&&Xl!==`fallback`&&(r=await eu(t)),r)return await nu(r,e,t,n)}catch(e){console.warn(`Pyodide runtime execution failed, using smart fallback runner:`,e)}return t&&t(`Executing with local client Python evaluator...`),ru(e,n)}async function nu(e,t,n,r){let i=[{match:/(?:import\s+pandas|from\s+pandas)/i,name:`pandas`},{match:/(?:import\s+numpy|from\s+numpy)/i,name:`numpy`},{match:/(?:import\s+matplotlib|from\s+matplotlib|plt\.)/i,name:`matplotlib`},{match:/(?:import\s+seaborn|from\s+seaborn|sns\.)/i,name:`seaborn`},{match:/(?:import\s+scipy|from\s+scipy)/i,name:`scipy`},{match:/(?:import\s+sklearn|from\s+sklearn|scikit)/i,name:`scikit-learn`},{match:/(?:import\s+bs4|from\s+bs4|BeautifulSoup)/i,name:`beautifulsoup4`},{match:/(?:import\s+statsmodels|from\s+statsmodels)/i,name:`statsmodels`},{match:/(?:import\s+nltk|from\s+nltk)/i,name:`nltk`}],a=[];for(let e of i)e.match.test(t)&&a.push(e.name);if(/(?:vaderSentiment|wordcloud)/i.test(t)&&a.push(`micropip`),a.length>0){n&&n(`Loading dependencies: ${a.join(`, `)}...`);try{await e.loadPackage(a)}catch(e){console.warn(`Notice loading package wheels via loadPackage:`,e)}}if(/(?:vaderSentiment|SentimentIntensityAnalyzer)/i.test(t))try{await e.runPythonAsync(`
import sys
if "vaderSentiment" not in sys.modules:
    try:
        import micropip
        await micropip.install("vaderSentiment")
    except Exception:
        pass
`)}catch{}n&&n(`Executing code in Python 3.12 Kernel...`);let o=`
import sys, io, traceback, json, types, os, glob, base64

_code_stdout = io.StringIO()
_code_stderr = io.StringIO()
_orig_stdout = sys.stdout
_orig_stderr = sys.stderr
sys.stdout = _code_stdout
sys.stderr = _code_stderr

_plot_b64 = ""
_exec_error = None
_exec_success = True

# 1. Provide resilient shims for seaborn, vaderSentiment, wordcloud, bs4 if not installed
if "seaborn" not in sys.modules:
    try:
        import seaborn as _sns
    except Exception:
        _sns = types.ModuleType("seaborn")
        import matplotlib.pyplot as _plt
        def _noop(*args, **kwargs): pass
        def _plot_mock(*args, **kwargs):
            if len(args) > 0 and hasattr(args[0], 'plot'):
                return args[0].plot()
            return _plt.gca()
        _sns.set_theme = _noop
        _sns.set_style = _noop
        _sns.set_palette = _noop
        _sns.scatterplot = _plot_mock
        _sns.histplot = _plot_mock
        _sns.boxplot = _plot_mock
        _sns.barplot = _plot_mock
        _sns.lineplot = _plot_mock
        _sns.heatmap = _plot_mock
        _sns.pairplot = _plot_mock
        _sns.color_palette = lambda *args, **kwargs: ['#0284c7', '#0d9488', '#e11d48']
        sys.modules["seaborn"] = _sns

if "vaderSentiment" not in sys.modules:
    try:
        import vaderSentiment
    except Exception:
        _vs_mod = types.ModuleType("vaderSentiment")
        _vs_sub = types.ModuleType("vaderSentiment.vaderSentiment")
        class SentimentIntensityAnalyzer:
            def __init__(self): pass
            def polarity_scores(self, text):
                pos_words = {'great', 'excellent', 'amazing', 'worth', 'good', 'superb', 'best', 'love', 'happy', 'wonderful', 'fabulous', 'fast', 'crisp', 'positive', 'loved'}
                neg_words = {'poor', 'worst', 'disappointing', 'defective', 'waste', 'bad', 'hate', 'awful', 'angry', 'sad', 'terrible', 'failed', 'faulty', 'negative', 'frustrating'}
                tokens = [t.strip(".,!?:;").lower() for t in str(text).split()]
                p = sum(1 for t in tokens if t in pos_words or any(w in t for w in pos_words))
                n = sum(1 for t in tokens if t in neg_words or any(w in t for w in neg_words))
                tot = len(tokens) or 1
                pos = min(1.0, round(p / tot, 2))
                neg = min(1.0, round(n / tot, 2))
                neu = max(0.0, round(1.0 - pos - neg, 2))
                if p == 0 and n == 0:
                    compound = 0.0
                elif p > n:
                    compound = round(min(0.95, 0.45 + (p - n) * 0.15), 4)
                else:
                    compound = round(max(-0.95, -0.45 - (n - p) * 0.15), 4)
                return {'neg': neg, 'neu': neu, 'pos': pos, 'compound': compound}
        _vs_sub.SentimentIntensityAnalyzer = SentimentIntensityAnalyzer
        _vs_mod.vaderSentiment = _vs_sub
        sys.modules["vaderSentiment"] = _vs_mod
        sys.modules["vaderSentiment.vaderSentiment"] = _vs_sub

if "wordcloud" not in sys.modules:
    try:
        import wordcloud
    except Exception:
        import re, random
        from collections import Counter
        import matplotlib.pyplot as _plt
        _wc_mod = types.ModuleType("wordcloud")
        class WordCloud:
            def __init__(self, width=800, height=400, background_color="white", **kwargs):
                self.width = width
                self.height = height
                self.bg = background_color
                self.words = {}
            def generate(self, text):
                tokens = re.findall(r'\b[a-zA-Z]{3,}\b', text.lower())
                stops = {'the', 'and', 'for', 'was', 'with', 'that', 'this', 'product', 'quality', 'very', 'have', 'from', 'they'}
                filtered = [t for t in tokens if t not in stops]
                self.words = Counter(filtered)
                return self
            def to_file(self, filename):
                fig, ax = _plt.subplots(figsize=(self.width/100, self.height/100), facecolor=self.bg)
                ax.set_facecolor(self.bg)
                colors = ['#0284c7', '#0d9488', '#e11d48', '#d97706', '#7c3aed', '#2563eb', '#059669', '#f59e0b']
                top = self.words.most_common(25) or [('sample', 10), ('review', 8), ('cloud', 6)]
                max_cnt = top[0][1] if top else 1
                coords = [(0.5, 0.5), (0.25, 0.75), (0.75, 0.75), (0.25, 0.25), (0.75, 0.25),
                          (0.5, 0.8), (0.5, 0.2), (0.15, 0.5), (0.85, 0.5), (0.35, 0.6), (0.65, 0.6)]
                for idx, (w, cnt) in enumerate(top):
                    sz = max(11, int(34 * (cnt / max_cnt)))
                    x, y = coords[idx % len(coords)]
                    dx = (random.random() - 0.5) * 0.12
                    dy = (random.random() - 0.5) * 0.12
                    ax.text(x + dx, y + dy, w, fontsize=sz, ha='center', va='center',
                            color=colors[idx % len(colors)], fontweight='bold')
                ax.axis('off')
                fig.savefig(filename, bbox_inches='tight', dpi=100)
                _plt.close(fig)
                return self
            def __array__(self):
                import numpy as _np
                return _np.full((self.height, self.width, 3), 255, dtype=_np.uint8)
        _wc_mod.WordCloud = WordCloud
        sys.modules["wordcloud"] = _wc_mod

# 2. Configure Matplotlib for headless execution
if "matplotlib" in sys.modules:
    import matplotlib as _mpl
    _mpl.use("Agg")

_user_code = ${JSON.stringify(t)}

_globals = {
    '__name__': '__main__',
    '__builtins__': __builtins__
}

try:
    exec(_user_code, _globals)
    
    # Check if matplotlib generated any figures
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib.pyplot as _plt
        if len(_plt.get_fignums()) > 0:
            _buf = io.BytesIO()
            _plt.savefig(_buf, format='png', bbox_inches='tight', dpi=100)
            _plt.close('all')
            _plot_b64 = base64.b64encode(_buf.getvalue()).decode('utf-8')
    
    # Also check if any PNG plot was generated to disk (e.g. by WordCloud.to_file or plt.savefig)
    if not _plot_b64:
        png_files = sorted(glob.glob("*.png"), key=os.path.getmtime, reverse=True)
        if png_files:
            try:
                with open(png_files[0], "rb") as f:
                    _plot_b64 = base64.b64encode(f.read()).decode('utf-8')
            except Exception:
                pass
except Exception:
    _exec_success = False
    _exec_error = traceback.format_exc()
finally:
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr

_stdout_val = _code_stdout.getvalue()
_stderr_val = _code_stderr.getvalue()

_result = {
    "success": _exec_success,
    "stdout": _stdout_val,
    "stderr": _stderr_val,
    "error": _exec_error,
    "plot": _plot_b64
}
import json
json.dumps(_result)
`,s=await e.runPythonAsync(o),c=JSON.parse(s),l=((performance.now()-r)/1e3).toFixed(2);return{success:c.success,stdout:c.stdout,stderr:c.stderr,error:c.error,plotBase64:c.plot||null,executionTime:l,engine:`Pyodide Wasm (Python 3.12)`}}const ru=(()=>{
const KNOWN_PYTHON_MODULES = new Set([
  'pandas', 'numpy', 'matplotlib', 'seaborn', 'scipy', 'sklearn', 'statsmodels',
  'nltk', 'bs4', 'wordcloud', 'vaderSentiment', 'json', 'math', 'random',
  'datetime', 're', 'collections', 'os', 'sys', 'io', 'time', 'csv', 'urllib',
  'requests', 'sqlite3', 'itertools', 'functools', 'statistics', 'string', 'typing'
]);

const PYTHON_BUILTINS = new Set([
  'print', 'len', 'range', 'str', 'int', 'float', 'bool', 'list', 'dict', 'set',
  'tuple', 'sum', 'min', 'max', 'abs', 'round', 'sorted', 'enumerate', 'zip',
  'type', 'isinstance', 'open', 'input', 'repr', 'format', 'map', 'filter',
  'any', 'all', 'pow', 'divmod', 'chr', 'ord', 'id', 'dir', 'help', 'True',
  'False', 'None'
]);

function makePyError(type, message, line = 1) {
  const err = new Error(message);
  err.pyType = type;
  err.pyLine = line;
  return err;
}

function validateAndGroupStatements(code) {
  const lines = code.split(/\r?\n/);
  const stack = [];
  let inTriple = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNum = i + 1;
    let inSingle = null;

    for (let j = 0; j < line.length; j++) {
      const ch = line[j];
      const next3 = line.slice(j, j + 3);

      if (inTriple) {
        if (ch === '\\') { j++; continue; }
        if (next3 === inTriple) {
          inTriple = null;
          j += 2;
        }
        continue;
      }

      if (inSingle) {
        if (ch === '\\') { j++; continue; }
        if (ch === inSingle) {
          inSingle = null;
        }
        continue;
      }

      if (ch === '#') break;

      if (next3 === "'''" || next3 === '"""') {
        inTriple = next3;
        j += 2;
        continue;
      }

      if (ch === "'" || ch === '"') {
        inSingle = ch;
        continue;
      }

      if (ch === '(' || ch === '[' || ch === '{') {
        stack.push({ ch, line: lineNum });
      } else if (ch === ')' || ch === ']' || ch === '}') {
        const expected = ch === ')' ? '(' : ch === ']' ? '[' : '{';
        if (stack.length === 0) {
          throw makePyError('SyntaxError', `unmatched '${ch}'`, lineNum);
        }
        const top = stack.pop();
        if (top.ch !== expected) {
          throw makePyError('SyntaxError', `closing parenthesis '${ch}' does not match opening parenthesis '${top.ch}'`, lineNum);
        }
      }
    }

    if (inSingle) {
      throw makePyError('SyntaxError', 'unterminated string literal', lineNum);
    }
  }

  if (inTriple) {
    throw makePyError('SyntaxError', 'unterminated triple-quoted string literal', lines.length);
  }
  if (stack.length > 0) {
    const unclosed = stack[stack.length - 1];
    throw makePyError('SyntaxError', `'${unclosed.ch}' was never closed`, unclosed.line);
  }

  // Group multi-line bracketed expressions and line continuations into logical statements
  const statements = [];
  let buf = '';
  let startLine = 1;
  let indent = 0;
  let depth = 0;
  let triple = null;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const lineNum = i + 1;
    const stripped = raw.trim();

    if (!buf) {
      if (!stripped || stripped.startsWith('#')) continue;
      startLine = lineNum;
      const m = raw.match(/^(\s*)/);
      indent = m ? m[1].replace(/\t/g, '    ').length : 0;
    }

    // Track bracket depth and triple quotes to know when statement finishes
    let sgl = null;
    for (let j = 0; j < raw.length; j++) {
      const ch = raw[j];
      const n3 = raw.slice(j, j + 3);
      if (triple) {
        if (ch === '\\') { j++; continue; }
        if (n3 === triple) { triple = null; j += 2; }
        continue;
      }
      if (sgl) {
        if (ch === '\\') { j++; continue; }
        if (ch === sgl) sgl = null;
        continue;
      }
      if (ch === '#') break;
      if (n3 === "'''" || n3 === '"""') { triple = n3; j += 2; continue; }
      if (ch === "'" || ch === '"') { sgl = ch; continue; }
      if (ch === '(' || ch === '[' || ch === '{') depth++;
      else if (ch === ')' || ch === ']' || ch === '}') depth--;
    }

    const withoutComment = stripInlineComment(raw);
    const hasContinuation = withoutComment.trimEnd().endsWith('\\');
    buf += (buf ? '\n' : '') + (hasContinuation ? withoutComment.trimEnd().slice(0, -1) : raw);

    if (depth === 0 && !triple && !hasContinuation) {
      const text = stripInlineComment(buf).trim();
      if (text) {
        statements.push({ text, line: startLine, indent });
      }
      buf = '';
    }
  }

  if (buf.trim()) {
    statements.push({ text: stripInlineComment(buf).trim(), line: startLine, indent });
  }

  return statements;
}

function stripInlineComment(str) {
  let sgl = null;
  let trp = null;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const n3 = str.slice(i, i + 3);
    if (trp) {
      if (ch === '\\') { i++; continue; }
      if (n3 === trp) { trp = null; i += 2; }
      continue;
    }
    if (sgl) {
      if (ch === '\\') { i++; continue; }
      if (ch === sgl) sgl = null;
      continue;
    }
    if (n3 === "'''" || n3 === '"""') { trp = n3; i += 2; continue; }
    if (ch === "'" || ch === '"') { sgl = ch; continue; }
    if (ch === '#') return str.slice(0, i);
  }
  return str;
}

function createChainProxy(label = 'Object') {
  const fn = function() {
    return createChainProxy(label);
  };
  return new Proxy(fn, {
    get(target, prop) {
      if (prop === '_isPandas') return true;
      if (prop === '_isProxy') return true;
      if (prop === 'format') return () => `[${label}]`;
      if (prop === Symbol.toPrimitive) return () => `[${label}]`;
      if (prop === 'toString') return () => `[${label}]`;
      if (prop === 'length') return 0;
      if (prop === 'then') return undefined;
      return createChainProxy(`${label}.${String(prop)}`);
    },
    apply() {
      return createChainProxy(label);
    }
  });
}

function makePandasProxy(type, formatted) {
  const base = {
    _isPandas: true,
    _type: type,
    format() {
      return formatted;
    }
  };
  return new Proxy(base, {
    get(target, prop) {
      if (prop in target) return target[prop];
      if (prop === Symbol.toPrimitive) return () => formatted;
      if (prop === 'toString') return () => formatted;
      if (prop === 'then') return undefined;
      return createChainProxy(`${type}.${String(prop)}`);
    }
  });
}

function runWithSmartFallback(code, startTime) {
  const outputLines = [];
  const scope = {
    print: (...args) => {
      outputLines.push(args.map(formatPythonValue).join(' '));
    },
    len: (val) => {
      if (Array.isArray(val) || typeof val === 'string') return val.length;
      if (val && typeof val === 'object') return Object.keys(val).length;
      return 0;
    },
    str: (v) => formatPythonValue(v),
    int: (v) => parseInt(v, 10) || 0,
    float: (v) => parseFloat(v) || 0,
    bool: (v) => Boolean(v),
    list: (v) => Array.isArray(v) ? v : [],
    dict: () => ({}),
    set: (v) => Array.isArray(v) ? [...new Set(v)] : [],
    tuple: (v) => Array.isArray(v) ? v : [],
    sum: (arr) => Array.isArray(arr) ? arr.reduce((a, b) => a + (Number(b) || 0), 0) : 0,
    min: (...a) => Math.min(...(Array.isArray(a[0]) ? a[0] : a)),
    max: (...a) => Math.max(...(Array.isArray(a[0]) ? a[0] : a)),
    abs: (x) => Math.abs(x),
    round: (x, d = 0) => Number(Number(x).toFixed(d)),
    sorted: (arr) => Array.isArray(arr) ? [...arr].sort() : [],
    enumerate: (arr) => Array.isArray(arr) ? arr.map((v, i) => [i, v]) : [],
    zip: (...arrs) => Array.isArray(arrs[0]) ? arrs[0].map((_, i) => arrs.map(a => a[i])) : [],
    range: (...parts) => {
      let start = 0, stop = 0, step = 1;
      if (parts.length === 1) stop = parts[0];
      else if (parts.length === 2) { start = parts[0]; stop = parts[1]; }
      else if (parts.length >= 3) { start = parts[0]; stop = parts[1]; step = parts[2]; }
      const arr = [];
      for (let i = start; (step > 0 ? i < stop : i > stop); i += step) arr.push(i);
      return arr;
    },
    sns: {
      set_theme: () => {},
      set_style: () => {},
      set_palette: () => {},
      scatterplot: () => '[Seaborn ScatterPlot rendered]',
      histplot: () => '[Seaborn Histogram rendered]',
      boxplot: () => '[Seaborn BoxPlot rendered]',
      barplot: () => '[Seaborn BarPlot rendered]',
      lineplot: () => '[Seaborn LinePlot rendered]',
      heatmap: () => '[Seaborn Heatmap rendered]',
      color_palette: () => ['#0284c7', '#0d9488', '#e11d48']
    },
    plt: {
      figure: () => {},
      show: () => {},
      plot: () => {},
      scatter: () => {},
      title: () => {},
      xlabel: () => {},
      ylabel: () => {},
      legend: () => {},
      grid: () => {},
      savefig: () => {},
      subplots: () => [createChainProxy('Figure'), createChainProxy('Axes')],
      axhline: () => {},
      axvline: () => {},
      imshow: () => {},
      axis: () => {},
      tight_layout: () => {}
    },
    KMeans: function() {
      return {
        fit: () => {},
        fit_predict: () => [0, 1, 2, 0, 1, 3, 4],
        labels_: [0, 1, 2, 0, 1, 3, 4],
        cluster_centers_: [[1.2, 3.4], [5.6, 7.8]]
      };
    },
    StandardScaler: function() {
      return { fit_transform: (x) => x, transform: (x) => x };
    },
    CountVectorizer: function() {
      return { fit_transform: (x) => x, transform: (x) => x };
    },
    TfidfVectorizer: function() {
      return { fit_transform: (x) => x, transform: (x) => x };
    },
    MultinomialNB: function() {
      return { fit: () => {}, predict: () => ['happy', 'sadness'] };
    },
    LogisticRegression: function() {
      return { fit: () => {}, predict: () => ['happy', 'surprise'] };
    },
    Pipeline: function() {
      return { fit: () => {}, predict: () => ['happy', 'sadness'] };
    },
    SentimentIntensityAnalyzer: function() {
      return {
        polarity_scores: () => ({ neg: 0.0, neu: 0.25, pos: 0.75, compound: 0.782 })
      };
    },
    WordCloud: function() {
      return {
        generate: () => ({ to_file: () => {} })
      };
    },
    BeautifulSoup: function() {
      return createChainProxy('BeautifulSoup');
    }
  };

  let hasError = false;
  let errorMessage = '';
  const state = { currentLine: 1 };

  try {
    const statements = validateAndGroupStatements(code);
    executeStatementsList(statements, scope, outputLines, state, true);
  } catch (err) {
    hasError = true;
    const errType = err.pyType || (err instanceof SyntaxError ? 'SyntaxError' : err instanceof ReferenceError ? 'NameError' : err.name || 'RuntimeError');
    const errLine = err.pyLine || state.currentLine;
    errorMessage = `Traceback (most recent call last):\n  File "<stdin>", line ${errLine}\n${errType}: ${err.message}`;
  }

  const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);
  let finalStdout = outputLines.join('\n');

  if (!hasError && !finalStdout.trim()) {
    finalStdout = '[Execution finished with no stdout output]';
  }

  return {
    success: !hasError,
    stdout: finalStdout,
    stderr: '',
    error: hasError ? errorMessage : null,
    plotBase64: null,
    executionTime: elapsed,
    engine: 'Smart Local Python Evaluator'
  };
}

function executeStatementsList(statements, scope, outputLines, state, isTopLevel = false) {
  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    state.currentLine = stmt.line;
    const trimmed = stmt.text;

    const compoundMatch = trimmed.match(/^(if|elif|else|for|while|def|class|try|except|finally|with)\b/);
    if (compoundMatch) {
      if (!trimmed.endsWith(':')) {
        throw makePyError('SyntaxError', `expected ':'`, state.currentLine);
      }

      const baseIndent = stmt.indent;
      const blockStmts = [];
      let j = i + 1;
      while (j < statements.length && statements[j].indent > baseIndent) {
        blockStmts.push(statements[j]);
        j++;
      }

      if (blockStmts.length === 0) {
        throw makePyError('IndentationError', `expected an indented block after '${compoundMatch[1]}' statement on line ${state.currentLine}`, state.currentLine);
      }

      const kw = compoundMatch[1];
      if (kw === 'def') {
        const defMatch = trimmed.match(/^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*:$/);
        if (!defMatch) throw makePyError('SyntaxError', 'invalid function definition syntax', state.currentLine);
        scope[defMatch[1]] = () => createChainProxy(defMatch[1]);
      } else if (kw === 'class') {
        const clsMatch = trimmed.match(/^class\s+([a-zA-Z_]\w*)(?:\([^)]*\))?\s*:$/);
        if (!clsMatch) throw makePyError('SyntaxError', 'invalid class definition syntax', state.currentLine);
        scope[clsMatch[1]] = () => createChainProxy(clsMatch[1]);
      } else if (kw === 'for') {
        executeForBlock(trimmed, blockStmts, scope, outputLines, state);
      } else if (kw === 'with') {
        const asMatch = trimmed.match(/\bas\s+([a-zA-Z_]\w*)\s*:$/);
        if (asMatch) scope[asMatch[1]] = createChainProxy(asMatch[1]);
        executeStatementsList(blockStmts, scope, outputLines, state, false);
      } else if (kw === 'except') {
        const asMatch = trimmed.match(/\bas\s+([a-zA-Z_]\w*)\s*:$/);
        if (asMatch) scope[asMatch[1]] = createChainProxy(asMatch[1]);
        executeStatementsList(blockStmts, scope, outputLines, state, false);
      } else if (kw === 'if' || kw === 'try' || kw === 'else' || kw === 'elif') {
        executeStatementsList(blockStmts, scope, outputLines, state, false);
      }

      i = j - 1;
      continue;
    }

    if (isTopLevel && stmt.indent > 0 && i === 0) {
      throw makePyError('IndentationError', 'unexpected indent', state.currentLine);
    }

    // Import statements
    if (/^import\s+/.test(trimmed)) {
      const importBody = trimmed.replace(/^import\s+/, '');
      const items = importBody.split(',').map(s => s.trim()).filter(Boolean);
      if (items.length === 0) throw makePyError('SyntaxError', 'invalid syntax', state.currentLine);
      for (const item of items) {
        const m = item.match(/^([a-zA-Z_][\w.]*)(?:\s+as\s+([a-zA-Z_]\w*))?$/);
        if (!m) throw makePyError('SyntaxError', 'invalid import syntax', state.currentLine);
        const rootPkg = m[1].split('.')[0];
        if (!KNOWN_PYTHON_MODULES.has(rootPkg) && !KNOWN_PYTHON_MODULES.has(m[1])) {
          throw makePyError('ModuleNotFoundError', `No module named '${rootPkg}'`, state.currentLine);
        }
        const alias = m[2] || rootPkg;
        if (!(alias in scope)) {
          scope[alias] = createChainProxy(m[1]);
        }
      }
      continue;
    }

    if (/^from\s+/.test(trimmed)) {
      const fm = trimmed.match(/^from\s+([a-zA-Z_][\w.]*)\s+import\s+(.+)$/);
      if (!fm) throw makePyError('SyntaxError', 'invalid import syntax', state.currentLine);
      const rootPkg = fm[1].split('.')[0];
      if (!KNOWN_PYTHON_MODULES.has(rootPkg) && !KNOWN_PYTHON_MODULES.has(fm[1])) {
        throw makePyError('ModuleNotFoundError', `No module named '${rootPkg}'`, state.currentLine);
      }
      const imported = fm[2].replace(/^\(|\)$/g, '').split(',').map(s => s.trim()).filter(Boolean);
      for (const imp of imported) {
        if (imp === '*') continue;
        const am = imp.match(/^([a-zA-Z_]\w*)(?:\s+as\s+([a-zA-Z_]\w*))?$/);
        if (!am) throw makePyError('SyntaxError', 'invalid import syntax', state.currentLine);
        const alias = am[2] || am[1];
        if (!(alias in scope)) {
          scope[alias] = createChainProxy(am[1]);
        }
      }
      continue;
    }

    // Print statements
    if (/^print\b/.test(trimmed)) {
      const printMatch = trimmed.match(/^print\s*\(([\s\S]*)\)$/);
      if (!printMatch) {
        throw makePyError('SyntaxError', "Missing parentheses or invalid syntax in call to 'print'", state.currentLine);
      }
      const inside = printMatch[1].trim();
      if (!inside) {
        outputLines.push('');
        continue;
      }
      outputLines.push(evaluatePrintExpression(inside, scope, state.currentLine));
      continue;
    }

    // Invalid literal assignment check
    if (/^(?:\d+|['"][^'"]*['"]|True|False|None)\s*=(?!=)/.test(trimmed)) {
      throw makePyError('SyntaxError', 'cannot assign to literal here', state.currentLine);
    }

    // Tuple unpacking or single variable assignment (including nested e.g. fig, (ax1, ax2) = plt.subplots(...))
    const assignMatch = trimmed.match(/^([a-zA-Z_][\w\s,()]*)\s*=\s*([\s\S]+)$/);
    if (assignMatch && !trimmed.startsWith('==') && !/[+\-*/%<>!]$/.test(assignMatch[1].trim())) {
      const lhsNames = [...assignMatch[1].matchAll(/[a-zA-Z_]\w*/g)].map(m => m[0]);
      if (lhsNames.length > 0 && !trimmed.slice(0, trimmed.indexOf('=')).includes('.')) {
        const rhsVal = evaluatePythonExpr(assignMatch[2], scope, state.currentLine);
        if (lhsNames.length === 1) {
          scope[lhsNames[0]] = rhsVal;
        } else if (Array.isArray(rhsVal)) {
          lhsNames.forEach((name, idx) => {
            scope[name] = idx < rhsVal.length ? rhsVal[idx] : createChainProxy(name);
          });
        } else {
          lhsNames.forEach((name) => {
            scope[name] = createChainProxy(name);
          });
        }
        continue;
      }
    }

    // Augmented assignment (+=, -=, *=, /=)
    const augMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=)\s*([\s\S]+)$/);
    if (augMatch) {
      if (!(augMatch[1] in scope)) {
        throw makePyError('NameError', `name '${augMatch[1]}' is not defined`, state.currentLine);
      }
      const val = evaluatePythonExpr(augMatch[3], scope, state.currentLine);
      if (augMatch[2] === '+=') scope[augMatch[1]] += val;
      else if (augMatch[2] === '-=') scope[augMatch[1]] -= val;
      else if (augMatch[2] === '*=') scope[augMatch[1]] *= val;
      else if (augMatch[2] === '/=') {
        if (val === 0) throw makePyError('ZeroDivisionError', 'division by zero', state.currentLine);
        scope[augMatch[1]] /= val;
      }
      continue;
    }

    // Subscript or attribute assignment (e.g. df['col'] = ...)
    const attrAssignMatch = trimmed.match(/^([a-zA-Z_]\w*)(?:\.[a-zA-Z_]\w*|\[[^\]]+\])+\s*=\s*([\s\S]+)$/);
    if (attrAssignMatch) {
      if (!(attrAssignMatch[1] in scope)) {
        throw makePyError('NameError', `name '${attrAssignMatch[1]}' is not defined`, state.currentLine);
      }
      evaluatePythonExpr(attrAssignMatch[2], scope, state.currentLine);
      continue;
    }

    // Standalone expressions / function calls
    evaluatePythonExpr(trimmed, scope, state.currentLine);
  }
}

function executeForBlock(header, blockStmts, scope, outputLines, state) {
  const forMatch = header.match(/^for\s+(.+?)\s+in\s+(.+):$/);
  if (!forMatch) {
    throw makePyError('SyntaxError', 'invalid for loop syntax', state.currentLine);
  }
  const iterVars = [...forMatch[1].matchAll(/[a-zA-Z_]\w*/g)].map(m => m[0]);
  if (iterVars.length === 0) {
    throw makePyError('SyntaxError', 'invalid for loop target', state.currentLine);
  }
  const iterableExpr = forMatch[2];
  const iterable = evaluatePythonExpr(iterableExpr, scope, state.currentLine);

  if (Array.isArray(iterable) && iterable.length > 0) {
    for (const item of iterable) {
      if (iterVars.length === 1) {
        scope[iterVars[0]] = item;
      } else if (Array.isArray(item)) {
        iterVars.forEach((v, idx) => { scope[v] = item[idx]; });
      } else {
        iterVars.forEach((v) => { scope[v] = createChainProxy(v); });
      }
      executeStatementsList(blockStmts, scope, outputLines, state, false);
    }
  } else {
    // Validate body once with proxy loop vars so undefined vars/syntax errors inside loops are caught
    iterVars.forEach((v) => { scope[v] = createChainProxy(v); });
    executeStatementsList(blockStmts, scope, outputLines, state, false);
  }
}

function evaluatePrintExpression(expr, scope, lineNum = 1) {
  if (expr.startsWith('f"') || expr.startsWith("f'")) {
    const quote = expr[1];
    const endIdx = expr.lastIndexOf(quote);
    const strContent = (endIdx > 1) ? expr.substring(2, endIdx) : expr.substring(2);
    return strContent.replace(/\{([^}]+)\}/g, (_, subExpr) => {
      const cleanSub = subExpr.replace(/:[.<>^+\-\d,_%a-zA-Z]+$/, '');
      return formatPythonValue(evaluatePythonExpr(cleanSub, scope, lineNum));
    });
  }

  const args = splitArguments(expr);
  return args.map(arg => {
    const val = evaluatePythonExpr(arg, scope, lineNum);
    return formatPythonValue(val);
  }).join(' ');
}

function splitArguments(str) {
  const args = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';
  let parenDepth = 0;

  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if ((c === '"' || c === "'") && (i === 0 || str[i - 1] !== '\\')) {
      if (!inQuotes) { inQuotes = true; quoteChar = c; }
      else if (quoteChar === c) { inQuotes = false; }
    } else if (!inQuotes) {
      if (c === '(' || c === '[' || c === '{') parenDepth++;
      else if (c === ')' || c === ']' || c === '}') parenDepth--;
      else if (c === ',' && parenDepth === 0) {
        args.push(current.trim());
        current = '';
        continue;
      }
    }
    current += c;
  }
  if (current.trim()) args.push(current.trim());
  return args;
}

function evaluatePythonExpr(expr, scope, lineNum = 1) {
  const clean = expr.trim();
  if (!clean) return undefined;

  // String literals (single or triple quoted)
  if ((clean.startsWith('"""') && clean.endsWith('"""')) || (clean.startsWith("'''") && clean.endsWith("'''"))) {
    return clean.slice(3, -3);
  }
  if ((clean.startsWith('"') && clean.endsWith('"')) || (clean.startsWith("'") && clean.endsWith("'"))) {
    return clean.slice(1, -1);
  }
  if (clean.startsWith('f"') || clean.startsWith("f'") || clean.startsWith('r"') || clean.startsWith("r'")) {
    return clean.slice(2, -1);
  }

  // Numeric literals
  if (/^-?\d+(?:\.\d+)?$/.test(clean)) {
    return Number(clean);
  }

  // Booleans and None
  if (clean === 'True') return true;
  if (clean === 'False') return false;
  if (clean === 'None') return null;

  // Python ternary conditional expression: A if cond else B
  const ternaryMatch = clean.match(/^(.+?)\s+if\s+(.+?)\s+else\s+(.+)$/);
  if (ternaryMatch && !clean.startsWith('[')) {
    const cond = evaluatePythonExpr(ternaryMatch[2], scope, lineNum);
    return cond
      ? evaluatePythonExpr(ternaryMatch[1], scope, lineNum)
      : evaluatePythonExpr(ternaryMatch[3], scope, lineNum);
  }

  // pd.DataFrame / pd.Series mock simulation (after verifying pd is imported)
  if (/^pd\.(?:DataFrame|Series)\s*\([\s\S]*\)$/.test(clean)) {
    if (!('pd' in scope)) {
      throw makePyError('NameError', "name 'pd' is not defined", lineNum);
    }
    return simulatePandasData(clean, scope);
  }

  // MultiIndex mock
  if (/^pd\.MultiIndex\b/.test(clean)) {
    if (!('pd' in scope)) {
      throw makePyError('NameError', "name 'pd' is not defined", lineNum);
    }
    return "[MultiIndex Object (Levels: 2, Curriculum Schema)]";
  }

  // .loc indexing on Pandas mock
  if (clean.includes('.loc[')) {
    const match = clean.match(/^([a-zA-Z_]\w*)\.loc\[(.+)\]$/);
    if (match) {
      const varName = match[1];
      const indexQuery = match[2];
      if (!(varName in scope)) {
        throw makePyError('NameError', `name '${varName}' is not defined`, lineNum);
      }
      const target = scope[varName];
      if (target && typeof target === 'object' && target._isPandas) {
        return queryPandasData(target, indexQuery, scope);
      }
    }
  }

  // Range function
  const rangeMatch = clean.match(/^range\((.+)\)$/);
  if (rangeMatch) {
    const parts = splitArguments(rangeMatch[1]).map(p => evaluatePythonExpr(p, scope, lineNum));
    if (parts.some(p => typeof p !== 'number' || Number.isNaN(p))) {
      throw makePyError('TypeError', 'range() integer arguments expected', lineNum);
    }
    let start = 0, stop = 0, step = 1;
    if (parts.length === 1) stop = parts[0];
    else if (parts.length === 2) { start = parts[0]; stop = parts[1]; }
    else if (parts.length === 3) { start = parts[0]; stop = parts[1]; step = parts[2]; }
    if (step === 0) throw makePyError('ValueError', 'range() arg 3 must not be zero', lineNum);
    const arr = [];
    for (let i = start; (step > 0 ? i < stop : i > stop); i += step) arr.push(i);
    return arr;
  }

  // len() builtin
  const lenMatch = clean.match(/^len\((.+)\)$/);
  if (lenMatch) {
    const val = evaluatePythonExpr(lenMatch[1], scope, lineNum);
    if (val && val._isProxy) return 0;
    if (Array.isArray(val) || typeof val === 'string') return val.length;
    if (val && typeof val === 'object') return Object.keys(val).length;
    throw makePyError('TypeError', `object of type '${typeof val}' has no len()`, lineNum);
  }

  // String method call (e.g. " ".join(...), "a,b".split(","))
  const strMethodMatch = clean.match(/^(['"])([\s\S]*?)\1\.([a-zA-Z_]\w*)\(([\s\S]*)\)$/);
  if (strMethodMatch) {
    return createChainProxy(`str.${strMethodMatch[3]}`);
  }

  // Bare identifier lookup: throw NameError if undefined!
  if (/^[a-zA-Z_]\w*$/.test(clean)) {
    if (clean in scope) return scope[clean];
    throw makePyError('NameError', `name '${clean}' is not defined`, lineNum);
  }

  // List literals: [1, 2, 3]
  if (clean.startsWith('[') && clean.endsWith(']')) {
    const inner = clean.slice(1, -1).trim();
    if (!inner) return [];
    if (/\bfor\b.+\bin\b/.test(inner)) {
      return [];
    }
    return splitArguments(inner).map(el => evaluatePythonExpr(el, scope, lineNum));
  }

  // Dict literals: {'a': 1}
  if (clean.startsWith('{') && clean.endsWith('}')) {
    const inner = clean.slice(1, -1).trim();
    if (!inner) return {};
    const obj = {};
    splitArguments(inner).forEach(pair => {
      const colonIdx = pair.indexOf(':');
      if (colonIdx !== -1) {
        const k = evaluatePythonExpr(pair.substring(0, colonIdx), scope, lineNum);
        const v = evaluatePythonExpr(pair.substring(colonIdx + 1), scope, lineNum);
        obj[k] = v;
      }
    });
    return obj;
  }

  // Function call or chained attribute/method/subscript call (e.g. df['col'].fillna(...), pd.read_csv(...), prnit(...))
  const callMatch = clean.match(/^([a-zA-Z_]\w*)(?:(?:\.[a-zA-Z_]\w*|\[[^\]]+\]))*\(([\s\S]*)\)$/);
  if (callMatch) {
    const rootName = callMatch[1];
    if (!(rootName in scope) && !PYTHON_BUILTINS.has(rootName)) {
      throw makePyError('NameError', `name '${rootName}' is not defined`, lineNum);
    }
    const target = scope[rootName];
    const simpleCall = clean.match(/^([a-zA-Z_]\w*)\.([a-zA-Z_][\w.]*)\(([\s\S]*)\)$/);
    if (simpleCall && target && typeof target === 'object') {
      const parts = simpleCall[2].split('.');
      let cur = target;
      for (const p of parts) {
        if (cur && typeof cur === 'object' && p in cur) cur = cur[p];
        else { cur = null; break; }
      }
      if (typeof cur === 'function') return cur();
    } else if (typeof target === 'function' && !target._isProxy && clean.indexOf('.') === -1 && clean.indexOf('[') === -1) {
      const args = callMatch[2].trim() ? splitArguments(callMatch[2]).map(a => {
        const kw = a.match(/^[a-zA-Z_]\w*\s*=\s*([\s\S]+)$/);
        return evaluatePythonExpr(kw ? kw[1] : a, scope, lineNum);
      }) : [];
      return target(...args);
    }
    return createChainProxy(rootName);
  }

  // Attribute, call, or subscript chain on known object (e.g. df.shape, arr[0], list(k_range)[...])
  const memberMatch = clean.match(/^([a-zA-Z_]\w*)(?:\([^()]*\)|\.[a-zA-Z_]\w*|\[[\s\S]+\])+$/);
  if (memberMatch) {
    const rootName = memberMatch[1];
    if (!(rootName in scope)) {
      throw makePyError('NameError', `name '${rootName}' is not defined`, lineNum);
    }
    return createChainProxy(clean);
  }

  // Arithmetic / boolean expression evaluation
  let jsExpr = clean
    .replace(/\band\b/g, '&&')
    .replace(/\bor\b/g, '||')
    .replace(/\bnot\b/g, '!')
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
    .replace(/\bNone\b/g, 'null')
    .replace(/(\d+)\s*\/\/\s*(\d+)/g, 'Math.floor($1 / $2)');

  const varNames = Object.keys(scope);
  const varValues = varNames.map(k => scope[k]);
  let result;
  try {
    const func = new Function(...varNames, `return (${jsExpr});`);
    result = func(...varValues);
  } catch (err) {
    if (err instanceof ReferenceError) {
      const m = err.message.match(/([a-zA-Z_]\w*)\s+is not defined/);
      throw makePyError('NameError', `name '${m ? m[1] : clean}' is not defined`, lineNum);
    }
    if (err instanceof SyntaxError) {
      throw makePyError('SyntaxError', 'invalid syntax', lineNum);
    }
    throw makePyError('TypeError', err.message, lineNum);
  }

  if (typeof result === 'number' && (!Number.isFinite(result) || Number.isNaN(result))) {
    if (clean.includes('/') || clean.includes('%')) {
      throw makePyError('ZeroDivisionError', 'division by zero', lineNum);
    }
  }

  return result;
}

function simulatePandasData(expr, scope) {
  if (expr.includes('pd.Series')) {
    return makePandasProxy('Series', `0    85\n1    78\n2    92\n3    88\ndtype: int64`);
  }
  if (expr.includes('pd.DataFrame')) {
    return makePandasProxy('DataFrame', `   Name  Marks Grade\n0  Ravi   85.0     A\n1  Sita    NaN     B\n2  Arun   78.0   NaN`);
  }
  return makePandasProxy('Pandas', '[Pandas Object]');
}

function queryPandasData(target, query, scope) {
  return `Department: Engineering\nBranch\nCSE    85\nECE    78\ndtype: int64`;
}

function formatPythonValue(val) {
  if (val === null || val === undefined) return 'None';
  if (val === true) return 'True';
  if (val === false) return 'False';
  if (typeof val === 'object' && val._isPandas && typeof val.format === 'function') {
    return val.format();
  }
  if (Array.isArray(val)) {
    return '[' + val.map(formatPythonValue).join(', ') + ']';
  }
  if (typeof val === 'object') {
    const entries = Object.entries(val).map(([k, v]) => `'${k}': ${formatPythonValue(v)}`);
    return '{' + entries.join(', ') + '}';
  }
  return String(val);
}

return runWithSmartFallback;})();var du=`data:application/pdf;base64,JVBERi0xLjUKJeLjz9MKMSAwIG9iago8PAovUHJvZHVjZXIgKHB5cGRmKQo+PgplbmRvYmoKMiAwIG9iago8PAovVHlwZSAvUGFnZXMKL0NvdW50IDEKL0tpZHMgWyA0IDAgUiBdCj4+CmVuZG9iagozIDAgb2JqCjw8Ci9UeXBlIC9DYXRhbG9nCi9QYWdlcyAyIDAgUgo+PgplbmRvYmoKNCAwIG9iago8PAovQW5ub3RzIFsgNSAwIFIgNiAwIFIgNyAwIFIgOCAwIFIgOSAwIFIgMTAgMCBSIF0KL0NvbnRlbnRzIDExIDAgUgovTWVkaWFCb3ggWyAwIDAgNTk1LjI3NiA4NDEuODkgXQovUmVzb3VyY2VzIDEyIDAgUgovVHlwZSAvUGFnZQovUGFyZW50IDIgMCBSCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9BIDw8Ci9TIC9VUkkKL1R5cGUgL0FjdGlvbgovVVJJIChtYWlsdG9cMDcybXVkaW1lbGFwcmFkeXVtbmFkZXZpXDEwMGdtYWlsXDA1NmNvbSkKPj4KL0JvcmRlciBbIDAgMCAwIF0KL0MgWyAwIDEgMSBdCi9IIC9JCi9SZWN0IFsgMjM3LjI5IDc4MS45MjUgNDAxLjIwMSA3OTMuODggXQovU3VidHlwZSAvTGluawovVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0EgPDwKL1MgL1VSSQovVHlwZSAvQWN0aW9uCi9VUkkgKHRlbFwwNzJcMDUzOTE5MTgyMzYxOTk0KQo+PgovQm9yZGVyIFsgMCAwIDAgXQovQyBbIDAgMSAxIF0KL0ggL0kKL1JlY3QgWyA0MjUuMjIyIDc4MS45MjUgNDk4LjA2IDc5My44OCBdCi9TdWJ0eXBlIC9MaW5rCi9UeXBlIC9Bbm5vdAo+PgplbmRvYmoKNyAwIG9iago8PAovQSA8PAovUyAvVVJJCi9UeXBlIC9BY3Rpb24KL1VSSSAoaHR0cHNcMDcyXDA1N1wwNTd3d3dcMDU2bGlua2VkaW5cMDU2Y29tXDA1N2luXDA1N211ZGltZWxhXDA1NXByYWR5dW1uYVwwNTVkZXZpXDA1NTEzN2ExODM2N1wwNTcpCj4+Ci9Cb3JkZXIgWyAwIDAgMCBdCi9DIFsgMCAxIDEgXQovSCAvSQovUmVjdCBbIDE0MC44MjIgNzY2Ljk4MSAxODEuNDE5IDc3OC45MzYgXQovU3VidHlwZSAvTGluawovVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0EgPDwKL1MgL1VSSQovVHlwZSAvQWN0aW9uCi9VUkkgKGh0dHBzXDA3MlwwNTdcMDU3Z2l0aHViXDA1NmNvbVwwNTdwcmFkeXVtbmFcMDU1ZGV2aSkKPj4KL0JvcmRlciBbIDAgMCAwIF0KL0MgWyAwIDEgMSBdCi9IIC9JCi9SZWN0IFsgMjA1LjQ0IDc2Ni45ODEgMjQwLjQzNCA3NzguOTM2IF0KL1N1YnR5cGUgL0xpbmsKL1R5cGUgL0Fubm90Cj4+CmVuZG9iago5IDAgb2JqCjw8Ci9BIDw8Ci9TIC9VUkkKL1R5cGUgL0FjdGlvbgovVVJJIChodHRwc1wwNzJcMDU3XDA1N3d3d1wwNTZpbnN0YWdyYW1cMDU2Y29tXDA1N3RlY2hlZFwxMzd0ZWx1Z3VcMDc3dXRtXDEzN3NvdXJjZVwwNzVxclwwNDZtZHh0XDA3NU1XaGhibWxqWm14cE9IVm9NQVwwNzVcMDc1KQo+PgovQm9yZGVyIFsgMCAwIDAgXQovQyBbIDAgMSAxIF0KL0ggL0kKL1JlY3QgWyAyNjQuNDU1IDc2Ni45ODEgMzg3Ljg4IDc3OC45MzYgXQovU3VidHlwZSAvTGluawovVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjEwIDAgb2JqCjw8Ci9BIDw8Ci9TIC9VUkkKL1R5cGUgL0FjdGlvbgovVVJJIChodHRwc1wwNzJcMDU3XDA1N3d3d1wwNTZmYWNlYm9va1wwNTZjb21cMDU3c2hhcmVcMDU3MUZEeHBrOVFCblwwNTcpCj4+Ci9Cb3JkZXIgWyAwIDAgMCBdCi9DIFsgMCAxIDEgXQovSCAvSQovUmVjdCBbIDQxMS45MDEgNzY2Ljk4MSA0NTQuNzEzIDc3OC45MzYgXQovU3VidHlwZSAvTGluawovVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjExIDAgb2JqCjw8Ci9GaWx0ZXIgL0ZsYXRlRGVjb2RlCi9MZW5ndGggMjkxMQo+PgpzdHJlYW0KeJy9WVlz2zgSfs+v4MtsUTUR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LjMgODc5LjYgNDE5IDU4MSA4ODAuOCA2NzUuOSAxMDY3LjIgODc5LjYgODQ0LjkgNzY4LjUgODQ0LjkgODM5LjIgNjI1IDc4Mi40IDg2NC42IDg0OS41IDExNjIgODQ5LjUgODQ5LjUgNjg3LjUgMzEyLjUgNTc1IDMxMi41IDU1NS42IDg0OS41IDMxMi41IDU0Ni45IDYyNSA1MDAgNjI1IDUxMy4zIDM0My43IDU2Mi41IDYyNSAzMTIuNSAzNDMuNyA1OTMuOCAzMTIuNSA5MzcuNSA2MjUgNTYyLjUgNjI1IDU5My44IDQ1OS41IDQ0My43IDQzNy41IDYyNSA1OTMuOCA4MTIuNSA1OTMuOCA1OTMuOCBdCmVuZG9iagoxOSAwIG9iago8PAovQmFzZUZvbnQgL1NDT0pSUStMTVJvbWFuMTAtUmVndWxhcgovRW5jb2RpbmcgMTQgMCBSCi9GaXJzdENoYXIgMjEKL0ZvbnREZXNjcmlwdG9yIDIwIDAgUgovTGFzdENoYXIgMTI0Ci9TdWJ0eXBlIC9UeXBlMQovVG9Vbmljb2RlIDIyIDAgUgovVHlwZSAvRm9udAovV2lkdGhzIDIzIDAgUgo+PgplbmRvYmoKMjAgMCBvYmoKPDwKL0FzY2VudCAwCi9DYXBIZWlnaHQgMAovQ2hhclNldCAoXDA1N0FcMDU3QlwwNTdDXDA1N0RcMDU3RVwwNTdGXDA1N0dcMDU3SFwwNTdJXDA1N0pcMDU3TFwwNTdNXDA1N05cMDU3T1wwNTdQXDA1N1FcMDU3UlwwNTdTXDA1N1RcMDU3VlwwNTdYXDA1N2FcMDU3YXRcMDU3YlwwNTdiYXJcMDU3YnVsbGV0XDA1N2NcMDU3Y29tbWFcMDU3ZFwwNTdlXDA1N2VpZ2h0XDA1N2VuZGFzaFwwNTdmXDA1N2ZpXDA1N2ZpdmVcMDU3ZmxcMDU3Zm91clwwNTdnXDA1N2hcMDU3aHlwaGVuXDA1N2lcMDU3alwwNTdrXDA1N2xcMDU3bVwwNTduXDA1N25pbmVcMDU3b1wwNTdvbmVcMDU3cFwwNTdwYXJlbmxlZnRcMDU3cGFyZW5yaWdodFwwNTdwZXJjZW50XDA1N3BlcmlvZFwwNTdwbHVzXDA1N3FcMDU3clwwNTdzXDA1N3NpeFwwNTdzbGFzaFwwNTd0XDA1N3RocmVlXDA1N3R3b1wwNTd1XDA1N3ZcMDU3d1wwNTd4XDA1N3lcMDU3elwwNTd6ZXJvKQovRGVzY2VudCAwCi9GbGFncyA0Ci9Gb250QkJveCBbIC00MzAgLTI5MCAxNDE3IDExMjcgXQovRm9udEZpbGUgMjEgMCBSCi9Gb250TmFtZSAvU0NPSlJRK0xNUm9tYW4xMC1SZWd1bGFyCi9JdGFsaWNBbmdsZSAwCi9TdGVtViA2OQovVHlwZSAvRm9udERlc2NyaXB0b3IKL1hIZWlnaHQgNDMxCj4+CmVuZG9iagoyMSAwIG9iago8PAovRmlsdGVyIC9GbGF0ZURlY29kZQovTGVuZ3RoMSAyNzIwCi9MZW5ndGgyIDMyNTMzCi9MZW5ndGgzIDAKL0xlbmd0aCAzNDA0Mwo+PgpzdHJlYW0KeJy0t2VYXM22NYp7cNfG3R2Cu7u7NO7u7h4guAZ3DxLcXQPBgjvBIcH5Ou8+Zyd7n/v3PjzQjGlj1qhZq1ZTkiqrMYqYO5oCJR0d3BhZmVj4APIKqo72Jg6sLIyqQEt3OxMXABsTCwsHAiWlmAvQxM3a0UHcxA3IB+B2swIombmBckERLCy8CJQAKaAD0AXkNAeYegMUgG4m6t5OQFYAjck/QNnR1Y3R1MQV5AY6WFo7AGlBKWKOTt4u1pZWbr9rsDMy/q70O1uUCSBrYmbr6Olqaw0wcTAHyDIpMAEUHT1BRmsAjaMDwBRoZWJnAXC0AKgDtQEaahKqagApVSUNZTVaJlBhNXcnJ0eX/+lFTE1dQ4oBIC6iqC4BAGoyAKQ01NR//1UHOoD6t2QAKKqD/L95QIG/0xUk1EXUdZQlWJl/rwHACvAAurha/6b9r96oQJ0B/rQGSrVwcbT/hwBAY+Xm5sTHzOzp6clk6e7qxuToYsnkZPdPf+pW1q4AT0cXWwDo0wVoB/xHGHcHc5CcblbAfxX4vSsAeWszoIMr8HeSpOO/nPYgKUFJILvbvxsDCeH2u6bdv8IBrkDgf9BYmbj+kyuvrCwPsDexdnADOpg4mIEC3Uzc3F0Bxv/YQL9Ac+p/NQgEiLm7uPzmUPhfl8u/af63dVFH0Mr07Xz9TTz/e8dMHNxdff7S5j+Xbebo4Grt6ub6r4pAgIW1HfB3966/98za4R+bgoiijKSEmjqjPGjwHBgVHEHqODC5ebn9E/27noi4PB+Ah4ULwMrLAWABDamEg7mYo709qGtXhN/yiVuDdHJzdPFm/r+Dbevg6Ong+//hsLB2MLf4rb25uxOzhoO1sztQRvx/wkEmhD82S6AbgAUAdAYAvcysmH8T/jMvv82sv80gIfx9nRydABYmdq5Af2sLIOgDwdfVxAMIcHNxB/r7/u34T4TAyg0wtzZzA4066Lgg/FNdxsHCEcD7LzOok/91/c8Q0PxzVGlB59Tc0cHOG2AOtEBgVnR0A40Ezf8/J+2/uCTd7ewUTeyBNP9H0/8ONLG3tvP+z9D/CtEC/u6WRtHRxd7E7r981q6S1l5Ac2VrNzOrf0n7L7uMmwlo/kUcLO2AoG35x6Tx+0jZgWYX9Pyx/v34AjCycnD9lw80lma2DkBXVwDHv9KAICH+q2OQ+r/7BTCriSnJqqrQ/9+x+SdOwsHM0dzawRLAxskFMHFxMfFGYAHNAhsnJ8CXFTTY5kCvf4YFwMzk4OgGSgE4ubv5AywcXRB+bygXJ4BZ5LfpX4gLwCz6B3EDmMX+IB4As/gfxAtglvg34mYBMEv+QawAZqk/iA3ALP0HsQOYZf4gDgCz7B8EYpf/g0DsCn8QiF3xDwKxK/0b8YDYlf8gELvKHwRiV/2DQOxqfxCIXf0PArFr/kEgPu1/I15QLyZ/1g7KM3H74wSFmv4bsbKBvKag3fm3gQPUrCloUIF/pYBMZv9GHKAMM9BD5A8DKwtoSeZ/QdCagP+GoI1m/mdY/wRwguJBM2TiavVXEmjpFn/1BeK0sP5ThP039PhTlZUdVMPC7k/A73RH978WwgJKsfwLgtr+Q8cBGiQrbycroMNfESCb9V8Q1LfNXxAkqu1fECSj3V8Q1K79H8gKau5PZU5QqgPoHP3lBynk+KcZULLjf7hBi3H64wYVczIBXTV2QIs/InKw/o/V5T+0ZQdxOQFd/rn8/h3K9Y/N2vHPHnGAxHGyA11sfzhBFue/IEiuv8RkBWnzJ5gT5HS19vpTDUTqavcf28kK4vzTASeoWTcrF+BfUwFalJun418JoBruf0GQvh5/QZBEnn9NByjb6y8IKu/9FwTJ5/OnOVAlH6DLv6j+86ml/Pvm/udKYvnzGPufV5p/sJqbi6MtUMvaHPQ691eIgombi7WXHgvoPmEF2UE///ufwX8QUP65Cv/KFhV19PJl5AANMCMbL+jpxwFaOmjLuf3/I9fsX28X/9xloLPyv/j31Q4AAr2AZggrS45m/GE26Z8jKgIkimYroSl5mX5UYwtqy36AWsma7STAFS/YIQMKFQe3BWVTFTvKS/MZBHwMdijVpgzDsnvdaE+tmbk1VxHeNQlQCCBAlhCZyNdk0gjJVlgOquwmoz2Wzf+kU8Yxn93xoYMYoDFxIsbb2fMQzzb9hnadRqZf2bFeCO1Z8pW1FdPFDt1rGRW/i2B5tgvc7e0BMzHOpF9khW7B+FME9oQsjFNfD8YeeFyJ0HMszV423z2GBM2D88aqxjGsXrRrFyIhGFEgBWGlpRSAOkUfAdsza0AB5yNk1Awy+Idi12734E8ys2LUeaEneC1oc8uPvOw3fjrC6msh6RI/1vqP0m0p+DLtpXxUsyMsvwi1egkgevJ/pJMAJGUXnso2PirwTGUz3Lnfb700Huna60wgvO7A3besGMPFpBI7ZJ/2MEFMFEW8nDPLIkjwpb0LGgMXbVLaIvjFbIlqCImmgEtkw5sEqct1VX0heRRWjssCEI2WE4XJXYzSS6+XWlDqcZHY+AXXsg92SFJdeqfD0ze2xQV+hdre7tBOjEyovZhaT+dJEhYk6bjuxiMmicj3hmvJ5W+ujLNTNmaL8qUCNzfToAqatOaS4rGT3Yp+LQIay9AAF2OHXzYjaVl1jW6E0V3sLJ5jdCcryj3hsoVLHstGgJR/Ksk4moFbfWt0/8fylK42coEm/jhxUrWBJ+1mWcPM5Fh8G21f4wklimKL/GZDrOZKzPNC8u2qzGt+znMqhh/nY7iraFLCjAIYHhDGXIkK7U3Rsj6ZAseZam9L51t/hUgBwbL7aw1NhLA00YZmqfPTgAq+9/6FEJYgldGysJScRRvLuC68hH5hXXcDxRs7sCZEfm0bAac+gU+KhuEAExHe4utpyIQepMLwuoFdtwNhJjZiw225u8Te0sKPAJYe1ftfWZFu2D+zvxgWw6q9Uz55Teux6b32LC/S8sDl2su8Ji39flyNAFkze/GBtdFBjI2NRGkxR6UFSw3xBL/JzfuGIM8hdV8KAfEGCvKlhag7zh9agMDoV0L5OPjNtANxgpaQ4VF/CBuBTKtArmDO4ACYwal80aeQWMbYqWqZ29pHZ3BoQ8BURjNAQgGBwU+Ol70zuBrlkpBIZd50qU33W7uTO9Ls0rUy8loV5YDkg40xTSGqPWOpYAls/1ytmTCbDL0TearC3MML0s6vW8ti4m/FKCcRXxYRzfXKAwSyM4rgIdhd39xlcMTMxTH6z3LhpIsf2Rm1GWPfbmbnBLf2PkD82FmiKCg5/wUGrSNviAKrcGcIqVHJPtx7vXjHWZtixRSuR/Dd7ljD1CWsM+tD5lXUC0NLdwbvd177fZG5YHD7pUtNPqpw/MXdLcQlE4eCYuwkRr6WH+n+T1mGkz92jZ8XGgqUsEMcCajCL0K2kmN5THs5g2sD9Z8caLbnRu1zLM7A2zQ46PbWUIIY0GhtELsGOLiKdD62IImeLCTRBsvHTuNtEDnUbUl5lO7wmB6TMpCACeejhdVyxjvqq7OtVazs6iPFo65ki/MTttMqLctT6aXIwmnV7CVh+um2nY65TsXzSu6/U9Pa91v+xRm9BX6x06bm5lc6k/SOjYI20ASp6KbRNG/HZfMjS5HRMKYq24D3otpHIVIWgaIp5wplp4pXsZrxeRt5GGd4L4SwKOWnbH6I8JHHNZoiZ0IYan7vpwWx2Bzcg9sjlf5rSL5X+2KMwsj3MGwQG7fvtkJaxJvrnKlP7PUS7wpcVTIC1ChP4mnD63zzMU8Y/FTgLYJbnRmSqUmCY1+eY+7hczq/T71tG27nf/FGjdGxjtZU70UwYim5B1+TSGfnxuXm409Mi8UUHv7Q8OjssTWdTP0ukk4PuFMiLEafPhVo/cuy1OemY4shpXgp3wcOm2n5yU5HkcAOtft6XT3EL4srFMYLkdVbYEA7BgdZF9CI6Bfg67boQ5kz+V68xd1gBXablpazsf8sqk5jzswjBCVaPSY83rt56wmP7ocYri+MROgz1nKS0AvlPqxsfZ/L+9WWZJ2yx+B4iABEETNCUsIFbJGeiwYSQVYJrQhEBddZwH5Qvn4deMb3YTxTFH/4FqhLlzbD+I/jK+8vESvye1C0va8o9uq/kly7Li1WDaoOpUKJ+KQcHtXhSNWkC8Cz5034Tb9/ErTwlqxNwNY/Hg/mNJZ0HnD/0hfeeEoM48ZvPBwW3LsSCtGAXZw0OG8u5XXII0tdaxO/wqY0UmiUwe7rqurOLWdihexvoOpM37pziDKvnVnHTMENjUroA2PY9rWBZXdyumRDLkXsoHxkp9QxZdRC0g1alKGJHsCbFBhnFLZ76EWgM5BQ9SYcb9BUi9Vjq1bxGDTjSj6xMHZRIBFIIIpQSrz6fQkKdepuXLKXXPq9IJpQ4Duw+kESE39i94e3jmFevL32GCvr+5CuKVaWEHr5fOg+yKXiykoMeULNGQXNz4ZTVX2VwllKyvg3jLbSYQtMfRhIimJlz71vE2Tc4CvQDHNMInBPwYZzi7JcJquT6vp+MEvXMVGLGmkTPop6RvNuPYPpC3LgqeGmAvMYHezfzPXPLtp3mudsoJVnTc46Lb6gUKLxRyl8mtNxwHweeaVXjYK5nUMr1NZGdByWAqfKTusNMlyl6yMNyhFIVm0VIpb/LoPelKnr3948ZBeSGL1+otI5TIDZz/qj03UIzQp/KV9OCoH3wNo0KuPxYPXGegg2GCvANYdSdl6G7OeH+opG32zj7K8qGy4wJrPJrIB8mqt5XlzD7SJvoMFIiUDUqHvRj5MmpUfi6pCAte+lXuj2fAUmT1yYrVG3jWwoNssHM/XzFhbefXzA7aVIejzygZkBLUlGA/ITx4wM/+cAkzPMOYFASNT0rndmDdzHbAcmI9UWGLKeIg76zvBB9vMTllC2A7y26M+YOsHdvxRViO7bvlOLb6abiN7Etj83rLXsqO3AWxjaMApF6oORsy0miybpiPB9TiD4stxPiUTT233YeO7PEzRNb9jwXdyLrXl7rSwSITVPemzVVqpruywwxOzNAUAIv1tDblVlMSiqkAYlqkOXb9QgWH2qXgnhRxDJg5J3kasuzxsbmmWtoS/98JI9Z2xSEd9cmmySbrcG4OyAOUIo7UYAw8S6CSa313ZRZl0zozAHH7IR6kR7/JFQd5kvWe/rRVLmWrByMC0HiUMBMZZry3MimqNEjJESaOpMH6ODPEkaYLu+LQTfdRW3bSPDdGkm4NrrPF0SxVIYsz0EVP9xjDChQH0wxvEJy6D/MI1VJr9er8lNn0XW7cCyr9/rs+eGYAgTxHL91BGzeNjDWjmWH3z3Yx5yo+aad/usMKYEJqxIvwq30Cd8W9ZC1t7WspZwSwlgwIuyWoTnrfUwJyMwv/TGSWgkCwMpjFMXBcp1MeN9hHMn8uCdbLZPoOqAhDduRAuZOzRN6kBujbAZ01h8VesmFP38F6Kg6TPXYHqLXdeEREtv70LlcqjKexXlDc+oXsvcteT3zUR1DAIS26gemHk6xRBHqVwNQVuVzCs/StDfDjgEsXtjoZyld3KH9i9undFpdyaN6O1o/XSoX5CFRwsi9Ul1H0kI0uHbXsx+dTskZ9NQHo6MZUjsxyeooPxgxCuUYCohzGoN63//UucIJatPV2k3hry9/q4WuOcge4JFkBSer2sZS7S1G+wsfqSMOZ1MnwHe15eSyzy1aj+59DmzvASmfUMBWok/lc8Uv7lAUdms21ysM8x5/jjljlYL46b9FEjjNf9tN/4qsz/JfKJXWai484xLhMoo2CgB6PVpmSYedoLaVAieq2GJF0EiGJre7rLcnjg4VV4rs9LL1IT7fiX8ey24qp9RxKezkDmjSaHV9MU1JF5eJs4Dlfibr6eMcDNooSEV9BdOfV/plQSr41QkmJ838cWsjAVMRbZNzlzbShbtwrY7RaNgkLfwAofeWRPUs12gCDMt4zkfP7tkPRN7xrx/d42/gDILn4p3LEdc2ca+t4saBqEAs+1MhAYgHCSfNJ+CeorIziFZU5L69laivEGbvw1crY7Gha9tTHPl+YJf6Uj78+uHliBBRbZ5JUMH/dj9m7RDIxPC20KkGtPsuDXOdzh3ORXwSGiHT2neUN+OtCYyuhyakt7rvmSLli/yD6Q/pNh1uNMWdyyGOmOoh0KJV/dpyy+NIsTzuQkYitwj2722t1mnqTUko3V+kbHvwlRHIBHcyBL4QkSZv3viHnbY1zSX1dt870XMtviz6FRXyEJfN+POq4BXOoRYeM44sacusd/GDOI1OcJVe+eu3w/cFtBm+QKIVQ+W/rbeosVVJPb14Ufi+Cs5WZtSSSpppM3HfI294b6+AegU7yuEmZ4Z35TdXdZQ++4Ltd3VXT1y8rgngrfRnkgfRehUBDhqIQ9CXuRnPe5Mxq5gfHgJ3zHJWx+Vqr5q0Va9Z48A4qEIeAHn7N2QwLmPac99aCKNSeNIb844nyG1zIgTJ+46HaqcFbuMtxcakv3qK7la3x/7he7CzJNPe7o96j64roQPodmVYa5Y5aSOm9DXibkPCOWLvskLz6afbIyVNp2xmcx4qJIaaox/M2yluiV2UnpPWiF+JqckEfAiZxVU1Qxx6vXla8+DARY5XVv7qijbFr6cAPibMJfY1RLM6zbMh7m8ZaV9pgrLhsfjsvu7lnSqlTxSuK235gnwmYBGVF3euRiz3CEhXTqk6C/O06kVlwRgNzj9Yqn79y8r/CajUs29z2K8LI1Ow4LnPTkK5G0B47L7Ph1fezVxvspsyV/C3H5KyFGOH5uJ7Vb/BlvdxbDZYIlbH+H/qfqRFwHBj7DbfEjO0MjKLQD6++jk275bRTEe18GT+FSXqx2V0xpXrE9clagIY7y57HJk2YfPhmyxoxLU1Wdg/ZGQHgm+rCiRHh9TrfZpOU7yV4LH97qywnfAJDmLY/05P6Sw2L+aAKS63xgqVa7CLknQ12vzOBzco9pF55BwABfhuqroFAfWIect2s6fsbosvcLtbSyrevnR+zFX8qyu0KxiPGZKUm/I3pMNQelBRIKNOiM7iqr4Ru5pPWsait9fBiVSlTNR1tiKeDR1G9zq6X26PBSvniE/aRrbEvNhRqtcF6tfvun/3uc4xzpyA/Hp4Qn4Y7JGEjvdK/L5bcn5vF2+170Na7hYQ+YH+Vp4OkX+TxLi5Hmfc3jyYf9zsMgEA/GcRgPXcu8SyBg7hdEg/7uffdxLvpETyA0tzsO2K/pdNmY3EwIaooQ3Y2mZQlfubwPh/TLpKKj+5KRGYBqw8tKvLp7Sw32jPrfU4rvt2oWLtXPoXc4pRVD+5KO1J/12/hCyxbtqkML3HP6fqb1DOiu8pw8ehnJGmH6mTKbUJvFDrTtNN1DtBmZbrZOqU5POehfp8dLaSx8ZrH327SLde4FfydtZHntnrhuOxNloee+59OnEjHo+vVjYMOuJDy7u6pFWndyRDVkamESZ4XQKFM8q16lwl6/JlqbkAcuGTp2bSjZY70fFyrGt+mZUzhgeIFxypdCEgVzmur/sv4KCgrV1rnYnvzL/3XZnu3iRCWDwUQMKFsMoHMf2c4oSJ4d10PFMupAcYD0wFUyqBg2uzonQFWcWcWsBubVL3OxXiehYGfd7PklJX7N5n3RuMVXikvpBNPbhrG86kmv3UUgEimB+OXSE0BENt7xF9JiQaEmKOLKTElX7SeQMS6Pbgc8ucuBJovK+vBtZbZeNuuNkxkZcyHyE8ck3qwR96C/6u1GiJUWkAVury7kCz4yiSDboS4LbvRviSMpEkkek7ih1HYQ3MKiE/prvxX4YiJGfmJtXR6wNeAq21uYIJ+Ts/4jmHilART1dPvT92vp45msiJB2h2v2DF12MJRQKTCoCTIeB+boEb7+6EMXMi6046rq+ubYJ4wai4Kf0KRjGE523KXi6HZDLApttGmt8KaAspvUIErvRmkyghjMYzB83dJj4kl0yeLJ6aJbiJgX+e60LnYEfWsJWzrtXAX5+xBM0k26ZY/vGp6Sl7BHktCbC93uDPxVuvH8ef+5G/NJkqIVz0JQ3prqZBo+rUsSG9sAKwSj5BScPK0j3nnYxIp/BqZ6c0/oC/d2zka7MT7gYQxFW4uwQGK/Qs9HO75sTNpHDW1D2CG74A1GXcmAbVGoNcZkq9KvYqK7GPzX0GP34fpGh341GJbLo5k1bKCCId18dH80Kc9lqYxWZf5dc2b243chWJBf0HGTYUCZVKHcMwyz6oYoKkSWvkpvGD4us/uDziWh4BknlVwKFzWMovFTdkKWplXaiJVUom/0NmrqfugWjpjPYO2pZv5ZqHkQCAExj7KIlZX+kOLTRaQAhY8resVBfaDtD8mnD2KLzlxvnQ7Hs5woPj4Jui4F1i0rgZ1/T1Nv7yYuG6VK6T/4FCoxjN6e4PE27u07p3hnc2IvSR2zaHapoddbMGDUlULE093QuRVP36DVgFaymQHYexB8rZc7aaMgC2DCuNq4UrWO6moizhFjqvKdicwXCQFqljwnnxbd4Hqka4Df0TaES6pbzOJ7+bbCYkms2o1BqZJP46RX1WazwtKLOvnlLrYtJ0YfX1eWrXJRYBk3ZT/Po0mCi5zyZG/IKUkhWkOWtNN+x6OZyWJxxTX1oJUIvzjNZ6tUccqEizskOt9oGZEVNxHcYY68Y96bXyMrvnFHM+2RZvu7CMkO/lsi783hIMyf3YtJUJ6m0Rmeu6GhNynYYqeXb7HjdXf4wZUFMndOt7Q5SgsCc2pPg4XYUsrceep5piEUYF0pEDN9uOGOFOiv7ZisgS6HINyIZHtOx37jVLAKdHZPWTmZw709y6/1k/k3we5h0VmZivPfTOZ1GaeRNqBuFycLPs+BFSrMGp94ct5ILyJyE/jdVqn0etygXsTRXGIWZxjIX9QqtLxmNa474Cg1qBcHmRpZomC0HlCpHQqvEMZOcUa0eAJjHVAuGk2tr3nbVgPB8Uuw00ZTlJELltnB47aaqTYSpDCm+s5ZlPvGJ/E3TPGnPdVWbiQ27wdBCAuOURHjNhs8dHuuxN8YGsHGzXIoCVW0RTTOPKZl5mRbjc0YivyoRzvqw6rRK2ZASOcohmDO5/QRnt1U5mxoH2TlQA0VI0t0s3+3iriObP/EOoR/eG+IrIcejBiimHlIwsFIoCk+Te6e4tkq5GJFd7way+/gWE8xRMy57dNDQFi8acOk+P5036c5qPBjRNLPcxH5S2YKDKRMIReBh94MHnmgpwk8L4jKIlHtuP/nRe8DCh7jjGHQ/RWAO5pohO5A0Gyr7oeIX513ax37c9ry1Oq0h4sT8HCUcV4zvnD21+QID/D7CfMSt/+FpBVJbxMNF+4uY8WntmUO1+4s7P9Y7j8fiUw7XpO/vuJ8N+RyKz2QVuPUYRdfmWt/5GEI232ITrenCxmUxLeQ+zMUKrui1ivmFVW7IUgezM1wted91RjFhnTDiADpVtUXf13KKOrKib7t5GDML+OqW2oyga7GgOngGnq7BnvD5a8f14kTD623ySzgBccUnWZOj/Cx/btF7jBBZRQPukz2RT6mkak/n4ui/T8QYpZBnQJk0aN8oijpEGIx2FHDRv3uk2pT2zXzngmT5oGuS4QTmgjS2Xuafctor523Yec/y8bU4c50tSL0HdoqwECvD5biIKWcS5eJ1G9sPTodeafLQ8hauB9tCJ0gvzJAqwItlGd6C9Aj/HampLE6BMEZCPHVW5ip1dmyLDfrXVXRCcAThT0setodroUwPCFqtKYgClg2+2azVkZ0LdR3uq9fokkyCTjtyywsSdzEDyi0vCd/4wRHaj5tr6I+zfOC0v83bNCRPvnr3+gUsvmzud39PF/eKeKVQ3OM6rOmPsNff/uI5QdMtLQCOxk//rSaejZHtfFXgjSkfwP0ydlnd+XNPT+dYvzLdKBeY/iKbnlC6EvIVc0dovmoA16VeH4fQOeKugzw/j1Q18MPd9TsNh4+OeNQI4hrLRJaCRcm8+/eSM0d4aHPBjK3D3pZe9R/iyD6Mm3coFFOgG+BwTs1EhbsMfN25JIdjCI2zVb2gdUzJB3TJKxwmTa1/jhv2bBQLnz8eMsHHkZs3LlVLm8Ktsi+6Ew41+PZkIbzRVT1oIOUfGXUxkgWR/nNxbKyyXJVy84F1NiQnJXx48Ta2zyD3W/+XPBG2nZ7AfbufyoLVUUfNt+sHKqoS5zpuXAbXDh/IEfH45YLf1HLPPr8rIzHmQ1tkXrvM4fBkfJ1q0Ox0yauarKckir3DGR5tZaHwj+bAJDQIVhkSIBP4MawTsP+Cl3ZfefjhDfik9ivO0Sxf+TPSjkX5esM38WHjXljsim63CPe9pAiiM9iwctUi2uhSHujzk1jMUvnXcbmD7wmx7j5WPUN8m4lR327DZBOLRRRveFLl8aXRwefy6ZyWz3qZysKpyhEEGTFXnk7JmGYXqA0ebtB7nT9/7OafqnpW9BVLblo6YoLKV1z3D9RT4jcy45LorJ+6DzocRJovnSs3tKGqI5XUx17WOj9vKcFmrhW9eW8XM+PWnMPKpRZmJhnmGJLLVyfh1ScvqKjkO6PiKu0J++CjGYGqO99rsL9Ws3rIYyQsHgU1ok7sjhNKZWrobpGwcJycpLm++05ULP+bPhEk9ninm+aLfPvsrtMzxr2f7OCJh6sGQ9aGmw7F8ZucKFaejpeLApwbqZ5M9XuiY65LKzDfgMiuXGEjJtoeCxg3CR+nh1XkElhwU8FaclTBox8WHN8WsC+JWsD2HsNKprvO751NNmRszRQes6zerhHaxsQzFBodv4V64HZu2xT3c541rPcvG+OcrZnW5n0tOYTMUO3mi4bF8ooOUu3HCZJH8NIEW3ljnQ/2o/vOZ2nI+iCYzCQiWPBu6Yl5Yu5x8hNxHoGdpO7Y813IWzwa7rGmbK4gLKpDEHPbunLYqslRaBxUmZXfxrkTP0H7T9h98l/y+C/lXze/yQUO7CPyJQlczRobd3F+6NaS/YiAJB4mT8CJVUKp2TuJTrAhyUfeiyJc9FbF3ci5nQdkymum/vGlhzcwtF8Sw8LyyxG/Zmxm6wx/+rlIh1ptSCOOblK077rE3gHlu2hTShhVhwl0KAVBpWkcDkADC6dgde54+uzg13GEbd3WBoZZvOY69xAdJLeM/c7Cm5VfMSRIimOqY7ILx7TIExxvjpb2A4eJEurFBvbX3dpzwgH2szuU9LlAAzyPzgApfc3VjrkmcGN8sCZopscBUZfcOlfH1E3POBzFNQi3SXRY3IqaDlo1uwbjb6lO16rzzD3mNAjCWu3uqYifNqcLDqZfZWUGQqJ9NRT2UeercK+3DW9tYQPBCqjfZPaDXfN5MAlipZ87VATCOegia2R+lnT+QM/M7qiH8Cbyn/FmwbP8oUR1M11JJhU0bACplZoHkyeA3jjGA9F1ZFjzVdoh58b3bTPGmxXrYzb6raIIxj6YBP+v8Oi4jdxmERqv3bA6wfh1YvAwUSnF4fpmxjveH1hazi5fii47GEj6u4xbtwk5Z+IadRSPzWmcVqQ9Fl7oEUgP8RYt/esP5D2UNx3XH9QvGZotqiaVHK8XHxvoEGBv5GY033tg0QU3jdtL0+HANVRYnbLd3Q3Dht+13LNQHBcN2myxK13YYXe6Xt4IOWhlRrcq7cqKJjPqRRQ8oGgxSkL9hD8jdus8AWNkuo6WPzkvW3h9vCo1bvmKW/S1Vm1KAnnuySaHK9If0TPgQqdeCK/TNnE12UBlvffZXE3Y7pwYL4tu0yn++/gJzmxZka7n2cdy5SphzDArcCL5rDNFjPMqxWzlcjmZYg1KYyE9yLCLHrfwD+mheEMO/oti+j8zL56J/ZjvhPBgkG3FNlv6KBgZVG8MHj2Wu2gav2P306sjzu+uTzEYdvWuRUGGl9s8fvm+7/g+RX5tUjRq+jaRuFSKPlMaZpaZJiMYXdgo6LqtkQQRajHWbaC4INk1qozrfkPNraxcy1TYT1YQFd6yqTNQAE8ZFbpv9T429/AwN0XNiRBdTHBlGuFupKr158wYEdrjvbxeHZ54q03g7nNoS9QxcPeA+4HBvLqt7qXZlCUEJjU7xI5DHa9HlBUT30kNWbMwnzsldvSV3P0Nkldn7QeXHbzNgZ7mrqw2H0RUX6Tc0YiEWBLnKA1DYRb77VVkqhYSGNdXjCnhuMnsWlV6adIMQ2b+RtdB3RcOoERN7uaQ5x5bpDUYbANWIbRUftbsmtMSlYv6fEDLJgSNJPnta5OZ93ezS/jwKOKQJLqJA73M0kHsKtKFI2zkYCEGUk/x80R2veMsZjcVlURpUnyoWxrzT/EpxhIOPPVfMpjdq29Y4e9rfTZk1GcbtoOoxp5VpHBHwRsFj+cMB1YxsF5sPg7cmuw83OYLWJNo3QIOxByd5DsRclwy62hFgFPU0jxEFWwTCw2qaLdKFnkY552YHYmqkHa8cetkDwiINimWzKMLktDjuzlE3RjMuT+tGBEoPqLQTWxVC3Qp6fqurYo1xfDIM/bo0CNDsIyStJsfUZSNZcpp9uE96rO5vVbuzFMZRFdzDvWOv4XSm1czrtf4KeFUGuoEwVGAFdKsjy3iQZ5VbaG+JbkdPYcSci7e4cnWDz93gxWf/mwIlCM7oda6ke1Q/LC7Eq8W9tV8oZBoZ1PipKu/GdOy8eKAMyZ0K2mvbJSko+COaJRvU2rxe3yJHnG8F/XarUFZbmqO3bDUlTca1+OQvpn0IBzq+pcy0+94nnLcfuuD9lLKuTsnN0QP3qBvYbdtvrQM11ELPINEUcnJ4cShtCOP43cRaPMv2OS0rtKCrAyrfXYFwOPX5HxpN8G+CK9HEQVm9gYbmsFSz4faGo/hGlSDNIcbLVEZ170Jp/E3E0qX6EDKcVx540hJTWMk9+AZFgc5b/uAzhc0ybeTN1mL9XHoZuZsD+b7JL1KApvw9I8Qq2xWFaHv8rPLKz5/tf1g9tpSvnB6Fcq6reIcYrWhYOpY8+K0Id5i0hmhOzSNtwY9o5plUL9ZfFXLSnJ9joGzB3crKrRDpEBFeSA57aId5tWTSkLiIZX6/SE36VXyh6lxQZtwUsSW41InL+yGykfFtiapD3EygBFMOrrhENbvdHduqTUX4qFb1nLxMgB8Vi06DrQVpdCCEX7AN3s64/uoBhUlP4v4BC8C7MMERjKHUQ0U4pxQmZOjGgetGLafCLfGQ5KBezVxybTxMBfnCacLj3bMYcEKYbS3P17zS2l5cePAnUyxGshYaTavr7pn1rVj303ZRA/RgydInh5wfSYVcV8aCH+XqgSDoKeIEpBuhGBjC48pTc9QCPbVnkeXtfEuqgfv+SPz/Vf/6y9UyyvJPmi1acferYsIF9y+OYnnRD3zwSFeiqmNRGrSuz+fHhEBNeAv3nVdV6JMKeK0LbpHFXKnEHvoUBRMWYY0qgFdzbNLk5suDLDk5NP3xbY2xN0FCLPAtmpYQuOzTrwYc1UD+5ZlQZxPhOj1sTAiS9MVsL1h/FSdFFFjCyyZFAfqJDLvIXWzJeMXtD9ZKJiDqfhvDCbtP3iKIgEemxuTlhnqaDgmfuXwBIdQvdIB6UbGt8q9HwWxSJJa40iRV9LpEcK6xD8JWVryRXjdojxRRqYKvDQPR8hfPTurTgIiYDXmW3y1D/Kfaz5W6wnPCpVnXD7SQG11EMmWEeZBiL/CA50v3S79+ir7NmnlX882ulpDDdNPLZITJU6CJbHFRagC1Em45WObPuu+dZlunw6/x2V6bY4sYM9s5HQRJd+SWGb9Al3SpkDCTHN5RgZjhWY0ljERInew+7pKESIt4fPBVBSyM5MDwkyO0zDPebxOF2dRJz4httXlwnVPlpH4l/YMVILzeyQbfDy42AMWsgCj9AEHax9EI1gmF87jhg68drXp3MPQbq4FOy+Zp10iu+HPQgNSd0fVZxLwvcWXAajF56bIrYeXDGh9LQwfP3+2Ybx62s7DRQmjDFQdsTghJIh4P09pR84c7TrcC2WKYn4V72zeqeNDs7jlgI/LPiJLAsWUtq2mFpwlBvbpMbwvfVacP6f7gy/42nmdRAYd8QnAVTQI63upSIFgUD9LpbJ+yxJMEUnA2e0lbVzWjrpJzkuIrka29IefOkfq0iUDMzr261ADdnU+nzekP8K65PLx+zFZ7zfU1iiJOujINxn26yARDYrj8+aiscU/fDpbUDw0ngt9e7n6FGXV9oUcLLs3TSlx/U2rp4eLJktGrYXOsZRIATPB5/5qTg5WmP5eHu0TT4HPFMlzbg6F+qGx0tmrlLuTj3MnEXXWSG4DXSFXJfouqrnxl8PHyuIUKBLDnahr6R9QYU3Flviyd54XTSoWgvdz26qjyvHsbSUksJCBzpbkOEgk9P7Brj5bfQNyhrYNyiLfJXnrcht/aA6J6thN1Hfq2mkGkzAZCz+iV0kLuST1SVtHs708aHBGJy4zJ7TbqGj6zPml9GflSGCz+VBRl1ykGbOJ6KIYbEQ9XS+1K6HjWAWl7Z68mdVvnxyURSpd6jraRS+vbB1KKzUhmoZYHMpEPOHn1VbnhiA9CBn1dmDB1/t7WD7x6Ju8zWtRjlWTXyVbcsZBRtCKSbds0qvHhd/r3MlVVKO2QN9ziRNe+jl550RHw9KfNmcsD+1MsGL4vgtZmDTEOhOmQ5GE8N8wOZkVjD88F2Snazinrbz+YNPngGZD5L2CgY2HBg2kcZoUdaoNM8XGQ6Wq6Na3zSqYOz6P5S3rgqbowdM5XSwe6h9LbT+nxKvPlmmq7lseT1m+a9hcb3RmSwUb32+HNv76rH+ntDdMzzR+kHJDPW+QMVaDJ5TKQ9ibVcupmpG5aqDCho/PhfWrYIProLVdJS3Po2Lo1AZr6mgxk0xjlFqGG4VhFcDtgTdCk5AZSZ/kr9sSWh9yfhZT7z0oUU89SKLUzKXtNvkOH5dedG8L07Z7quECLDVjjeH5U/huuRVf7VK4F4qQTsJ8zYwq5T43lf3Djks+HCQfclvgrokCGFv5jSNObVnTDH/QDmfvCFK04aYt+Bd37wfUBre6FHaqqmZvzuokqMhP1LyNLKmrXRYErIzRpDTRBWrDdIVNavyEfJVYDvrHJF1G4pc7UitaH40lGkxYsfSF9M5UMkdwRnv1B2OWmNCNeiG/9dRgm+9iUNRfSvdfZj7AGfXz6ifqRnMkUEDTKpebY/HiG2cFzCj9YuUUmFjbkf8BmeTuOdq2oWitzFFQ920p4JBDCyCsnkQweQAZj6swosiEa2Mh9qG1TZEsUrQRt7edqqgkoETU40HW8QquXVVjJ3OVt38eVyoxBRpSLfwD/1LP2hJcY6b1uPLipglGmjJaANAzN+jR4HKD7Nf8tKxaUIhRjkfOEtqN2EjKxsYTAj2eBl8TPR7cng1/D30s2ephJ5fyPlnEwS/4HptKCRpNnlnERST6VbjqgCZxqJ4YCOifNS0sYXjSJH1TadbAEabUpAE0tT2IS/lqtRFSGFiIc/Rhc5zMTIXTr4kjdHxeBRPVP2PDHE8SPZB7Jm9z/IFjGxMMLbo0WgvvKH0cB8+LGRPY+B+N25U+KhF8koXEcEGYZosMj6F0USuDSSZz4fnMvqOxOmcER8m0qePdJy9ZWD3RaR5SIUfzZvXRW3RNb0WoyV61pNEpXuHyw9l0SAuedLCsLHYnvFw1wTjSF+2piNltvyHcpEJurNaWyTaaU7iVCrUEEplLHNld+TJ+zMymj+i+1xJCrZeyVDYfnCnSV2yChXD4masZMuAWaozDoFPLyUOr3BJ5zpqqOaTm/QFzB/TdZD+5EzQSoQscOSsiJPJevllUCEFfVMCZjxtTA6kKzNqHlFGurzlac4e1NcezHO166FibSvV7g75i3pRiRAG7M+Xt3MgSus4fW1z9/QSH6nSH0NOP3CqK4gVqVIjvumVQ9/t9qFvSzI80zzZowSELvia9uNnSzQEIzVYwlQ9bbmUv2OB8IN+l8H2cclENlul8CQhAIB/RoW5+PD6I/JmuYUBU9WDiAPjcQK/iR6zZEKPST7sAjyNvK6GnjSDXLQ7HWyLHo58n4TxoUUfE4lBAlYAQmwJ+TVvBsk1df6BgUQRTAhcFLiQKBSmc9xj8s+UIHJPHwFZ1ZzwaW6q0iLzKDndJXVT6Wu3Bg7imlHZIoOrc3gfNRCMBHHIp/6Opj4OEcSYewTDphPDc6mPocupnraQYNPoPvXtUu6hBpvn0ftrdmfATz/OuF5o4uO8fzd19cd5ruAxhHIne0j8tqJDIbjQcJ836LQZz8HogKBXeoxSms66C/WRwGSXV1qhYcRA3ie6229fuPGmk5HJZMVrTPUxSmffAgrj1Ns8WKYqypqC3pa0e2XaUidK42iifxouZUmmOazt/kT6EvkcEyxqLOAjnIqEcbdSpD2lnxAgMDibqHr+P9h9ApIv2Vlrk/lYdWZL6Zn1/kUqrQ7OJS1PuQL+DfEJJDx1FAQNBX7D+1VfUFpwUvpQQ69ZxwcZ5JcnTXshV13++4Vf7V9ignwa/INUhx1Fc9ib6cdi7ds0jsbVHNB9mll+OkGVUlOckJGvIMWepzs9XkYHpRmyvgwo0g8J1Z+kEYfaesEKIUvDhPrtFdh3QnNmVpFwiRhteZjI5WCKe+0SmhEyI0CgbbaoLpVdusXhdgMq2Iv9JMsIjMMx72BJeiR2SZm8ZlZ92vtn4UTw1sKweWtCIyspOFYMbGfPtj/l1YaZrGSNhnPk00brjFFYDeLgrcYCAudhf39TRzcOUfpRMr2swB5qJI1OPB/zAmRaebcwm5cdZJAX22cWcMg4mRRFG9Tx+UFACl/GaIgixDNg8cjw2C5SD7VaoquhE4Jw08c2L/ZzqcUFGOugcg1M0PSMKs2v6EbBQSynnCe2fNtPSODMqLccd8zVu87PEW+40Qapm+Q3D2wedz97M75RVMjB4wkgFFqGMe++GsJTrVMN0xd+abVKmd48KqHhC1JkDUQWw1d7aJifkiT3S5oCsJecLdiyVWMP2qucJoxr0tczL1OEZ8RC7b0NCXdkZcmDvmZexvmkCVQ371169E2ystFG+jnkHSOm7/9Qcv8q4guX3fYU5Qfctaji79W/ga+431dgbjCV3jeMZIktS4y5Dobw9l/PVYhBf5+rnomb+OvUcTd4GLbbf20hp7kpzs5D3zpgjdrpZ6nDCGMoCovTtMkWZtb0FrG3Mf8e6IDf/lyjzGAlFfAkiR8Pj+0Lyjrfqz3VuvOFgTywbzx+PPtHJI9O+Ga1EImm0ZjrDmDa/CrQsYO0kPYFJoWS8RgvIMJjpmE3ZXVy2MSSWfTW3qEWaSTo6764/0EOPSLVfP6LUFSvkQZT/iBtB2yWDzlCd0Xxn2U4cVJ9lClH9VMpZJjgcSDVYZJU6iI5kz8iLqGQx9tBX1DHE4d5ShlTYJsA971ngrnD0HDhzZQRRB92NPEIJJmhPIyAcHAzOlsw3De2M3cMTF4eyR+WCAVC6e97snSr93MZNTC5Md9HwvFfE/cND/HjMYIeKd8ZIRFs/DyGosbDwVw/GThskxa1yEqdkt4QB7HFYUE6dsa8vttj7ZOS2tAoaWaIq/jZdVzltfkEmb+OcagXZ89D9WOKXy9CSo73GTGN3jv2ot6h2tISsGzZKxwnBspi8Vjk5eIKWz2718MbXhEZG+6tQCVj34b1FjYrwiOoVGk1bhrrFXhmayMsoif6bnWnKuKn5Kz3m3NMPxXpsIl05A6fEiSde8Q0jJwKRbEjxsP27W26GU9OeCzQNKzZI1WXr2JizupeKzlwXinDyYqUYeTW0LOcfq2pN7LJnft2fkAcuaFQXXBPfTWxOXUgERla3H+/WJ0aNpREHc/OnSYJ5Ssr7dxvXlBrduNuI36X9emn0mtkyijLkG/Hb1GCRiVwGe6OAvKkYLqCH3BZoz7WeKW5ypklafkTGS/zk92Pk0wbjsSTjrQturgvU0e7DwZKpXR+cliC+MiuJ0r1H9UPrKHCcvt9pbw/qviDW4RPA82X98ntykXM0IlcXK+gVSB5OBuNjPJmWYfhbYyF/HoVWEdVxyZiPlfbVVcYU/EFA/I+pX1bnM5JI98yQXJynenxK/r9wt066GuEsnzZnFmCYAEdCpbnZcuWfwG3yZLk1jTHdXgRuU525u06sutkbRm1ZD5ZSi+TJN5ubG2jtMiu3C1pxuBJzrs+r8msLYhP7VbD6W7KxnWuxt5oMaeB5sfUXP5EaUXrGkyWIxvZsAGNi6x5Iw3YMYuVT+bcczF1sIIbGSESmCFxZEOivyvw+p5EM5nZYuI7ADl4JhgpGqumPfvtUg7nIEPP9OiRnJMIYL89Cb/3q4Efc3tCLEGWyjsaNDf8bh/qbL5kdChiuj/Ux1SG1SmsrT0RfL68SviZxYfgQPjmpz059wl3NCHA/t58xFDV1N8OOBGa9hLhEwMRdbXHIr8GFUu04vepIlz2yhRbVF9a32royvu8HZx2DILqlrFpTgR1//7vSyXjHA/qDe+IeiZevaJj1ehL9N624HPM9Do8Dk4PvBG8ad+BQMMPEJ6OxX3EKCny+YefcjarXVgqN5itBUp5CkW4Iitb1QdKkZevyfUIRO81ob2RJDmKclNyfe3P/Rf11tmOOOmXSh3/mo4IxlqcEH/dcpop4NRkPf807MehE9f1CVRMjfQmPnxfiE09Dod1VpSWeQIJnRjMDIuApVuhpPxbg8ZYqyJOBoMy9dC/esQ4mJjexZGhAjlXCiWSfp4Ckn+1DnQQuRZxD0AGOMxjMehrgCoDRS9uGuUyPKXDo3n57ei9sBmM72xTiRLOLvUi4P3XGZqCwwvu9Hobl7Vk8WQ2NpE4/bC98hOCDzYr9kmVyGVth1EGJn0RK2FcIGKOSD0WTX459lZ/J0iSBnVQXZv3AuO5FwlhqQsgwuYL+Lc602INFBY40nkeBnQLtc4DHiB97hRBzx4+CgpO8bGkyPc/yYAuPaNGZALTlap1ajctf3yzu3OhrUwQiLjSsQqdHlIexziYmN3kjo9gU6Vr8wearUqux5vPMOhWopqWhEWsF8BW7PtZM/HJxmXCXbjJJmp9+V5uV2arwDI80KVybW2poUMDkExAThihRVv8RJjmjX6L/vJ/ynB1HAxoiUwJ6vdLH2J+cqSSVbjqqNjykAxMcvJQmpUbIseDnwzeqCYZlApmKWz/0Nw8aBX7IKoifnPaMFJm0HfKMZ/SVHrIi662zsL0PCWsQTVOf5PbblRTkUaq8p94JBia4QG1ou8FHVFgEvAaVEdHcVIB7BoHlkEwVW7nzqanQqpcx7jucvyuj6Zp/MtlXGzxloqBggHNQLDIsSN70wjpTYuYulK9/Dxft83A27nZSlAvXaTK0GBMP7h1EHcSHZRaz5/Rs0VDnnKuwHXlrFMUTaP3jTSnKA0NRz8CAKJiE1h3wmWUkFTvdg+ZqVlaMnVtuJZt4mJJQ5vRIpXp0jXeLx02cWWgfnq/JxhSXziY6U9U9DqymDgZXQ/Ei6ymmEQUFunsWZQ48hEDhIGieP5Mx0F3ce4orHY/WA1skA8w1qeq1pMuMNXgp9b7w10lyCvPSiYu96bEy/+iYCDhPq91K+tq1JG1zxFdOM4Q0KN2I0sa6GVILWSdJEw4l+oQNqwZhr19RMyukePMqyzJncIMibyy63Y4vyl/QBfM03ymdS7l8gZf/ZtOZrJiDtgslncm+kjsoI42TqJKM0Jst7sUCo3mPMyEbdCyX7/7of1U5+2DLjJ50JIHXak0ARU6qrF8/ffwUAGHICLbZQZT43eJLb+dZ/c7Gr+qjj7z+jzcW7SENh9nR3DwYegPos14ybN3xaT0AeNX4TYLeEh2KAJuSOF8+4AqSRMaG/XVl8Caxv/GqBRkuFfsgjSin+MlMnaPi2452rxouA9uaKRwcVvhUFis9vDc/IUmBJrc4b0bHqycvD1Nj2sFoI1jwiJcvziCnLlHmuYmWpQpCTTGXfD+kQdMUXAMsGrLx2Yuf8AYExU9craW5syvOIt0E1G1vnDPDtxt01644sisKy8+oWs9qA53QD2ge0FOzaGh5n2L4ErWDBAVU17TNeJqpfClmpRuqjnjZLZF5culystueCOiTZao/sQrUBpsLsm2lfdO1r6wsHecWUNXcny2rzG/bInl1Jl0H8EWbxyWZ81bg47dOTALH/Zv2UNfwWysfmkOL1/i54QwGpFKPGXpuLxpsqz0yxmp5xiDinD+4n7vVIA73PG2bbdh//eAGY/z2i+x+UySS9mLi21EZ7OC6uStxmjyCCpW5FncK756nzOSvYCYE+cZvmk/IeTKQwfLvW3Jz614Q7d7DY1apFXFguMR89ikqv7S4Ic10bUGGYHBQ/YajG9T4E2HrPSOXvhqMJWFBQdTHbDqG4br+19Wl4fTL3K5ng/sSZEck6Qgk1deLSqeWj+wSqs0l5YHBUkUiaS6RghzLOLXYFIVSbnXYPWFbKtLccB3YaTsvMchExlPdVmcqNcVL5PPGv8ovdD+px+s6/SoDx8TKuD+snEXr5X9WkHGzGLn8AP0p8ikuniUS8pqQMUMFf1CIz3lCVN6lzr0vONEG77VDlR5oePo1Ct+Ul6FaUOKQ25lu3ftr+8G2j+DI4e7C4dd0S4kvGWg7TU9Ck7qq+reLt3EX1DRTnuaAwOrzZSOgWuBmUFdziLWyucDc1sj9ql3kOhWLCQv0r7dLRjDlA+kcGa1b3GhDoMdLTFjqF3XOfhmdcK9JQrGA4G/cm3rZhFMeyU5SFXms1zrjl45PNIORVettjRbI7Xn0vF2MWDUB9EaXsRbaPxdHQwqxE8tClX3cZG5R4ZNrkb3xaN/HIxLJgnPV1RIfdaO1LSvbKCSKcAlqK/sVCvqo63lFMJB5byVMmK2XrefI78WQgsfmZdq8BzjH+KGuq2tEfGqf+ixpMYdURMEJ8WtmoWUt7Fz83B79RctC45WVm3LmeKqwhzchFicE0Bd+AztWXse9MSoJd3kuN3FGyai4db9bpfjF6AHTgbboRonVXcsqvRE4wO4q7wjfafw5MHkfPUOWHfjj5Rbr3Y3FEFVNZfV2YtcIw14TG9F9pO/pHBuLzjzbrGpHoVESbgU7UhPtnO7At9t+2VGHwjL7KgGqlhsHB6QyVNIIzdkVR8kNpwKqeVRZtivEjIs8pb5idtKD8qhusS9Y3cNQBplRDccs37ot+2zfhWOvpbP1JB8sXTL8QKlq8nlIodxrdUR+EEVN0ehPtqHpQIL8nEepYfH8XSyF8Hpvsoz2LXWQ8HYTIW7H45lVwAYVN2Ou9AvC8qIFXfgJ1hJacFA9CREW+K/BNyoYsAOGnE4N2VIaZ+ezeIS2qXKLIK/Sn/ywxLYKUDVi2hSQ5HEQmEqQrmrRTqYfrfDt2YeOfQ5/QgtrZmGtmc5H2//S16BXL3NyHYSOt8ss2ZJ7T5KIMsRbizUTLmcDxjpWjyUPFYK4diAUhpBG5abGh6xPdo2Job8pmkp5Q1XV6BV1wNaOVLNv9Ok4s3M+LuGjmcNPhv4F0ufV1+Wk6SyrGAXaIzRSXVMMKPOZla7QT2tb72+19KlgIlF/3K8i5w5xOLlis/kmXJN99Sv3h6z5koc3c8BQZq5QCw7NVb/0jVGw6736Sx8MgTfOTsYRKZiY6Gy9auiBN9TYQbzp5aag10kQqWQ2XLcdWwWwWNZ2Wvk75Xs2pHEJ1Dm6+c5MuXxfEySEuRuma77mwC/+kz2Opw7w2KdpuMwERHHoal1U3RJusYVPhJ88xyRIEfTI6R4dGb/jL22M+eozlXXy3+jGoNIZVWjURkgeQKmDX4riYF6ttfzE/9YPiMffKfQpu6UZq8R0o62/hmmsFXpH3QcBU7iDUfflw0pnYxJgVHrbdQ6V0eYM45TPUhfqDBwmeJ6iIbDaIds8dkEt1nAeeWGho/WUTjgA8rvc+4/VNniQ9txMmcZk6bej/j++7jp9Pst4t5SQRavWJJ4J0HRfY46l0asUXNDoINgfUMMBHxERkYaVGM/r9YH9Ge6g7VgBiAxnrFMNqmlOaHf/6B3rrzmDSjJcyI4kDxi9Ge/lwZgahNwvjxtJcTNy1lGFP1C+sneIkT3bFyxL2KHvSzxdbBtTPeL6KW7wEjzx9PUbqXkM7U2yYmi1407pvSTxipmqRsxqJpnWLg55eW/9Fet3/HPdYFnDLjzP4DEYfhKYqObGuJQMZmqlYBvHrendzPVycRE0XRRtNX5ZvLA+2NGX5PDLxIFR71p7UQj+rbOzN+Do5peGQG7M6QlBbcBojeMsktLX0mccmWAwJOYQSj7Ouglo66ZLcC1kL/oAqDlFDOlDGkpyitOdBFFUDgc6w+rHqrrwHpn6U1jOM5QruncZ7uPpZYowqFcEajCD2PHHW2PHuW0mT6LQ2d3UgeHAawXajfIOp7tt8lXTxojzD0ZgVtT86RD02TZ0GZC2qh/lLOCMO1yoFwsHG4q1ZPnTt/cVTKFyBM3DEzd6P239PzbOaUkURdmWbbt7tm3btm3btm3btm3btm3bvPvlxH1ZP1GRUZEjY1oKadDms0q3un1uSfA0U2DhDR9dK1BxBjayjuZE7Cxd7qh7N15AEeO1sm/eccQ+WfBokGTlamaiMEF/rIdux7dFNw58tBOXcM0Krr9+ifvZTAxIWSnS8dqEnxIJoPwkv5FNR4+UfMpHj85VSy+dI5uDmidL/vTEjTuiXsDnEbO6e0imyeoR3D8AyyMVhIIMFJ9fPVUpsk22JshkYEuJqYSk5pZYxqdnK9AJY/U9UMAOGADjZeYcOOOhds2+yHTriZDHOK2H7oaWOcvODxe0CL5DmCIzbrpeCQB3mOQwamFQOFY+nobMe0qPWxYMLjKtewizTzP55kgdFYnrN9ZqjH/t+CF2zz4d22Nc2Cl1+HvvNgIf3x6EQFV19Jc9ZbG2pKF667XJmxF9ew6RJ5GjhceMXnINA47shXxHjVdzpr9gE/iTbHOWb3N4lSt2jFy3229Oh7ztWPPTeUZVADF5AUQPaGb070XBFwm6QHA7Ym4inqGl0NFKltt3lmi9mkcz4H9tUtuG5p6gLVCfxowkQFV0NOuV7cJWb2lsYzqCDHLylWC8lX7Yp/dqkwYdRi865FXiBQ8HW8OsYdkCuSYfqdtOpg5/pQw7vd1KJOGOyE3lA9rOL1wWRe2GPvumi6wLoF1UqthkAbR9v4+4x6g9zF3CodXJlSyGczcQl14lSgRHDNHSvrQMUcE9P8QX8TBEsQGv9Gepu8x9K9INEXdReVbZ3aB1krLms+1/M8b9BYeg1BvFOJl49flYXyPv7sJ3hhFXy6N+gYe5jtLOEfWED2QCTmqog0dbxwVf6/zLwDrWUZ+E4CTDPcOA0RDUE3vzPa62JNbeYw/SBicJFj7JMWGF2AuwKWtX2Ead7HckV5gfRztbVOzGQtLdeCHPJeR9rgydcIO3Zfdc0QfWMvEWZfeqtNx4gtBe8N1O9jYYNuCfNbkaDwclpWW4BoeALY2Mqc9Vx8A/26KcIH5j9vNoj9a4ICsKCEzxGo8nWMyBJ2XtJAFwTOHKFzKQTAVgfhShe03Sk0tDzcgGDEXWolQiw0yyo4hYN4YY5tJcBj6QawAKABEeUsge6eXH4i9lhy8qZ5ICinYSD2MRP3MBmQsuv4afeWcmzualTHbbbWadu4ULhJlDMuPuJSslEpdDRj9Ig78gNU9SYJY9gmBo6ksGhQa8mkXA7REHGOzSbNkjEX3PNacDgC79xGvBCzJWArVbtgzNwYzLhyjtNc53rBwOLc0z0hjKg72Jt7Z4G/pOgOXCZQA23GFBDvCkHJJ1+ACEHJvC5gwE9zHoIwBdtQE66pgDnh4Y5CVyhHr7F1yOSQyeRAdYtjd5+ZQisGFfGiuRsoobZEzPPnUJyNXHja13VuySLSzrPhYyseN1UekY8r5wzmoH8tBhF5k6xLzNaeDn0aYWALH4aC/3DOThE+g/wP6Ypoyct7GUbbAF/QaZebTJwHwd3gexim2DeK1h50xUB6YtscOvzQTO8iVMHhPr+/Mqs7IIyLXvlWXPjk6tJTCZX86TTYgJGzAZsdgBQl0e06yO5JTgBbpSyJ31EneA8C8kZgu8/j4TQhurnx26nFOCwX+zscL9wt7nIYvyg7NREYEr/p1rZbRkEZCczMxvDQhxrh6aNA004LLojgS6gtiLtmR1ICjrfN9gKMa9qsE+A0CI8Gcg3S44IyatQ+lY2tDikjpbJpd53PJjhur0GRmE4srWDZCF7+Nf5I98ud/CffP162yqBynJeIX6zy+BUd6fY3ar1CAJ/cREufpEFsiOgqYrhxkOCAdioKl2hX95gkXe3P9d+axDU97XAPFOxUWZhl5Z+Zl20QYcJFLg5wWouo3RY2PrBObL3ATkr1YaEpxgoYxMNOu5emfcPgmNsje/Y1jq1wfniJnTmMRQK4GHaDDUOw4jCEjaITLdvjomrJlm2vlmcoV6HRTFWbZgI8Uvd5Ihg+AK1llhT4L9Gy+fWtryY0h1OgdkuUtxRwo6g3R/iydbf7BQdmvrondR6vTtjOycvNlpBmCpjJWl6c4Bz85GGW0HKfXE5+HRukwaANAeaxYsaoMR4avXkOJFgO/iaKJz/LBgaG3ocsWEhxyo79AY6gjyupNkXHuF1eDWZb8yKNnFTXydLjE/fteb6acaOLYyzDXUCg223x8v8mDzqdJtmdP+mqlzI6OlXxXxam/8J+/elw2C4SYwjMcjlby8EMlNb2O/AM9heZ5CLBR1nAvjKJZKRywrxVsm6N+GgMMuhSWLYbYTpEijhkRqyBvedWluPbkVzuHTOGZ6ViznezaZTd0Om/tQWsM3q8Rx4Lbwz+nfNqX/lBvbLgnbGRerExKeIxOkxgm6r0Pnwz2f7tFsfY38d9J4wYki7z5SLnU3agyw3IzjOqD60MLqIxOT4zuPrOfUGUAnJ3dZQ+jFVBkuYGsLBDM8a9t4Oz9+hv1pqpFBSA3LySXJ1Un2ydTLwmBE2lpuiQZvGJdYHovU4vUTjE0OOZmVKa3Nb+33EsaA7HTAuin/mkeion2TUvceRl78nhZTCCA/K8oF+O4kYKDBMGmylAELXkv9M7pGDW4Vd5hfHC2yK2wwgEPOxh/EDgSip9g1xCrVt+ICrByGR4ZfczaQ6WfeM3Ekj41kj8SIspdm75e5RA8DF67csPad5vkkDdLaVT9Y/yjLxx/QXZ46rgh/OV6ef7h8xOoo/mOl/0zofFJTZ2MHTW7n6tyut9++3TlXoP98pgXMZ+urB7IwghFCf65Wp/m4qIpnOrcLl8oAA2Vg4KyRCPJUIzq3EbOC+KQZGVIG6tSnKFhP6lpxSB0iChqvQZE+6EEqASJTCPAQaEw7Z58FRq/KeF5y6d8JokU0NJXhyghjrLXS3b7UP+/ndzuynhoN1BjUQVT8PA7ZN0sRXdn9AAnolhO+jzNfD1DITs26M83zU7mSgFlWzqx/qHdBEHcVbnL4El8KuYBQdTXzcB4VLpyHxH7JCPQTNoIxjSTxz1mfuWVFU+hW3U0WHcEla5BLmSRwKVKSNqUGvp1s/J4Mrhay7J1TDvvS6xMFjdS5xPnnjhXFy3ob7+deseKgrW5Zx/0KYxaSA3hSWN+TFBmD0GlPQ53Vgr8NBLkMNfFxBKWP4ZIoCo3tEjvUBAvKURYP9qwdC69JpOVdsZ3nXMp8/yfYN04CUCCu8E0apWDU+Z7xcNaPNvnqrr7Upj1ctbNpQzFyKJ+9liN9rGlxWpYI8BsnDBDzVftmxvjV+dGRtKhI6EnFBM+cslYe26oquVO9sPTd6z75MdHyn0nio7vLPQYwyKdOgugIacd5VejNg8aCugJGO3UfuxTI6thxzieYeQ8eu1KOherD3N8yzyywN/Jcw/ormmLnqlqNdE3A8foA/OfrDaTZRDhj0U46na6LDf1QxSuI5J03q1cS58emGQXTdeSPyXzyZAr2fHYRFkX9HlMX8U/uA72yypn2TfzITIEGqJWA/9mu9QlgY0jvw6SK6X7OCo2WUavtkG/U8ZGb0dUu/xckCrU3iW/mRXM81D1LUGBGjGj2j1Yc4MuKYpa16dvwdhrgnh3IzxGNHjRK0yyR6NNvnAtN4Rjc0RKwRJgeaO6AdI+gjH/DA0dufW6t8Gv08WbsLygJ/Hfvd/yZxdWzHzKttO8ZKMvW4ZsbkZLUrEoQ2Lldkztiux2yRmtXXEWULhlnHyIYgWoa3j6liDxBDZRv6l3eg1DQzWgubCN3da333773mFmXR44ZnQjhINS2En2sB3qmMupCkXdNrPr4G0gutc3kuZerQL31KBwA9s2//V07ni9XRT3i1qXwDHqzdQLYpCFaEMfv4D6mFtwu0ZQAmeViPp+JhAJyYmr8LZMWvkpNdtx0fwtVPc8TjSrIU2JAStsC2OwY5yxqxGS4BSuMFjjVnMuWE7dLT7GSHlulqp6GD1DXNYEW0yrxhe1tCuIIiZw4kZVxGov+PHfMNMVoFIiBsZl7N2QR4vEL+JxMg7wQ9BonhBauocC7nY+FRIAMiPNMEiWhZi3+/q6VjKy5cgon/iT6scbsIwZ+sYwCHswGDX0bwrRujNKYLJcxEi5V/3b0O/lvVp/FtMwk1SOjLbPXY8OjsTKX0S1Vpol4iZ2CtkGSReWhI5d/e+GBJ5zkgJWWjllGSMepSOXCTUD4WyOfo2ljMy0JHp9+dN7suELmrp8pdkPTe+YdyVleKiL58fiPL3oLQ/X5aWYt1zRWc5atEnHUzl2ZUFPTYwwuiOmnBp429HGPSgMp1Bb1tO2b9txdjCxVB8CQ5zIyq2LS9U3ypAjaB9STOlwfUUNorNkyS7aR2sbvNz8tZ+A4kLALGWIwvXQ0Hug6qAUCC2PzfiibOU3Yq8UCLLr8oyKTDxzpeX86mEbeO9R4aVYgoqXwiE1wyelrVt2mJsGLmiEZDn65H5iWf32Q1+jRHiO4t1+AM8SFgDvEwtreDtSDrYooHZ37/yPAyY5T50PtqOQLJrNRR8k+frt+GBQ8lt1FKlsAn3eB4e75C1MSUXXRzGB7GiBjTNa569nAg0kUcTFan5Az+rd4TjkitMHCJ/lL3y5duL3nm4I8fcBlutppSSx7Cgy/01/ycZyaMhBLENh/wGh3/yQhxi06sRV6Wl8lC+WbFPqTIUaNyhkIhR6KFoOpMNOs7GJuAmUoJRY0YH4bqAjQ2iSGpDRzHVEqS7sdH+Q1lCqjefDu6tpfyrov3C4xDnPDKfyWdwWoxt9wdZCdeWl/g9QFIq/RV8VKN3O6Xwpg5MFrehkPUrNRoEgfia+TmeiWBTrjUEVwDxkeLCXFUZGUWDInlgWaw8XVoB8m+Zl+3zFjKLv94LbNTzllksDY6ahDno5N/OtiBj3IfN8zsZ084T5tLKmkrM4F3uCj8Fjfldya+5rsUWw/o1vP6r9E8eby7Jbf74WCMQFP4vKucMzOI+tI7RZokZLwW7AaohdmMtpCRAoqZZnu5iJpIn0SZ4Jwwi1QGy1KBKEGy379S4Bkpq7idN3KohHNlWsQc9GBZEyz1GYsWcH9mmxiXBPdOTTcgKe8+ehN4CpVx8W6ZbzT5qHCH/SarhO9C8h1bnMs4AjVqx3oKWbU+YxBA6PL+3WdSD7AnSQmDBm5lEgdRoH27iF65J/K0IyVmtteQ1ylSJIwuq7kh8EicXb46gMYsueGI6YbgjBRvYEJX6i5Egfz4ublkeHfxtaPmQSW+8zpztnSpIrLVUbLZ54Ufix8k2uGnRek78OxehDAurMMK/TOjNVy9qe1ff3vi2sHMMLZP4einLSevvmBe/3F/z1RA4pvHUivY1j6M8rRhA6IAj3QsKW5BrzIqnA1hhRWzaM9fneM9c9YzuNKYXwNW2+3tjR1FrzdFUyQPkuuZV4hJnPcVDe+ytN2wJBPC/4JEssbMIiOJ1IvuEG8C11HIfkpUG9IySlf5++a1NpgUw8RhcNi0cLl/yPE7X2KucfTqMvHAfPCEvymyMZAIQMKNunnSoX8ummepOhW+KLqH6U+aPo90CjrwcQnUlWmWYRMMXiGIcuV+kcu8FBZVZuyW/IGNV7OW1bnTd/14gzYMb4PUBoQ6LyMvyRhOZrOKL/pX//uxr16M9DM3YhYj3uzhnLArCyixijFmIrF/zsPU7FLFSOfdzAx9HaRCel0V8Ro5HkdFk3t3bxQqJWJjcXhFsCY7pfHYlZlgsayQjYHk1Ndabr+CQHVHiKZgwCCD1APvOCxyaNEHSZDx97mIgVHaFMPSrjIvNGRM+rk7vaVqCSS5hwApAZEEdn0IpWhHvIBTIkzvq/TuuBUQMCntPcznQkGESU4Laz1GMVZYbh9P3vtZ7Kilx3+8lrcPBmvEa+Wzn3VbVX3BFAm0qdaw5iSZD3BWlxiUx2hsE7pf+DWCh8AFyK8McguFE5fnX+OsC1YSNA4PgSwzjGijhPRwekg+OgHGkrg8TxssCeKkYhbBvJ0mLyv/tTwpRVaBxq6tC03cAgVtFfrhFsDbFTWdc22k0xi7BTk3XmaqP7PqI2auhDCh8RCyJEmiFWmhqnw6heiwDQgCTDMQ+lX/EtPbXmQiUNcD4aophfM+ZOIcMvdrhKL8uNlM5p7jncmKDIJ86RaebJs5ROw0LQOPr0diecmDbLchStM/RA2Xwx67aCQcBhUYPsvkUTxZE7UaM8M0gqtEUiJLfnbgzWARJV2ig/ktEuPjDeqztU5X3ZIVGX9w1QsOu1liToK8LiRm33fls0wcELyx7MbMyjhFK5C0zH7Y8OJ+Qg3qvbZAw+0I7c6/U++eaAO1ByQJBrPqzUtem8T3gxTyKnyYhiC+/s0owO+dM2HQvdIdlpgeyBa0NeqXGptq03UALqj28za6lS/FZ0Uh5Qiv4/ZhvkdsaKNDGq49G2GAVtZ6At/jjwKjRpwKKhBQeXV3e6rI32fmWdaW4RN1SP2UZYHbU/JNuFjrhRm76HNy9D34+3Il8U8uX+Xj9mvOsrBi0TNdScmT3PPKTGXzuEk5FF8V8s/lXubTmsZ9vnuVx2F5DuoxfM0s+QSxVKPf7fQWdvmLD4YhLA8nRTUEyWTZDYvlk8O9idwRJi2BfpvUwWfoP9EdgOo0nyDYVMBLJjxC/AbCTYE+Sbe5batUpiKhD7LpM+2veEu/YotXH/MVR2+HzJeIgROmsllSOjiciHRkj0a4OLLLWvjuG75WnrbnjYuGChx71XiMHIFdhY5Tbip2IfzWIhfvC7ZmHujqiY1HoHmyLSnD8DbgdMnNeyuGSUPb3sqCRHEGdM6XYQpDhYNHfgaZEJJtngWESwbGqrbSpuSCuL8pVYaF9heQDEvE9aouN2STtyrXmPHk2th1hg7CGAkaa4Qiduoe6UF30VgSSYYHREEBncxmF/hhod/2kuKfBL27HX2PdAxqd21BUtmpOOLXYcGmDZAa6CC8At05+NdDis7nOeGIO+LFGn9kzH54v5K52zZO+2jqQA7uumS4SWipxTg4N8ZbEC6snWij2HpKS6evSYI8EXJumsyOUhXmb0JuaJkXtGdQFMszfDDei1jQ12AUYqQcX8Wv8PnCMPC1KjUYsyFgjeUlYdxxXQdsTemvWbwrU0HtjcUIMBDWkAcTEBsTLLecWL/WNB15liFNgTjTVQ3R3/J9zmJqgTQ3Xws9UF46iT+ntji7u2QcTuqrPWbb0LvDbfO+Ykh3u2CH6i65gNMJDY/OMAeC8mOHrCP6bL8zwvfeLjvcx/0lJb9LUbYqlMegREutMcuH3E51FrVEZic865ra54UEtQXF6ArvihjUUQiJSblvAGI2T5/KUcaxi8eiVHR+KEoUzcPQprYfgK2u8Zsg5qrVh2jBICR0N3MdPWxofev/zmBh1rWL71WZon09KijUGOu+kS7qerIw3hHLKE8oACnWvbE2W5tyLanGVfD+mEzwstIGXvTTOL2AZWn/+9BHc+EemvYqzJOgfUqg22JLYnd1HZ0VQcSTOtvNiWdblJIZ3Sc6yXMIQLCUeW4uHfmjcFlVe7VTDYHHNGnMQZLI5kQzIu8Wr1Sx8uelHZVRcuXvs17wMxrn1RnQs4PIcBobcGanVUAj5nDaS9OYnJtabxd3w5CaAy87jfN7vvFjUpydFDW7erqELpcZqABwZmbDC1r27YZbve5831uGzGktyk0ap8pYKgPq9w/ZalYf7Ghk8E/ruaFYu8Nj2pKRRItFJqLiLfife9QQBMAwF7/4kgqPLYASWsSiMwpiGKZdFQnDZtI5kP95sRvKnTkeV6mvrZvJ7NMZcWxwsw32sHq0bFE/PyUtYxOmJJEytNfME5ehDjl1TGBXZXaE3FWDlD4KQS9p2xjo+ghroFIH2eS7UddTAXy4H4BsZPEq4hzimKmiO9BF31w6bWKeX6h9+5D4G50Cdp6cMtjI7ljZuX3lX8+IhN0W/5PT2bybz5nN3xSrCXPF1/N/Z+DZ+FkIH+I3TNTRWISkFhnWMc6RVHgA1jIUG1KGOE/I2DCBhmcZeRqZM18VRn9CkGlTew77FUQphHnbZMBEW4SafY+PWrFEmud5B1Rz28UPazIvkGyIJmqlXQk3duJH9F/eTzqAZBaqV9NcMFnmbHtiqKmW6lCWJqJ5SkbO2v4tSkmjqLOTnY/q0PQ+UZquhXap3c+dN5qjJ4UIHQMrBaLvrexTeA2dO9h5eYJHC4cCsf+4hu4agdt7DWvP0fvG/BmSlhXatl2XdgWPMOarNNj/dUmy7XHpFsdkubMttapDRv02jSwjdZtGkduERB0NkoHWidv3WdCjmAPgu4EXpQ97jdOvPF3vKcEXqDJLLt2FcPhhA/eCEHAzv0cM4oN05s8tzmYEVbkl5lo0YfCIeuKf/wo/gTia8nrjTtP7OZHK/F7IFLJaSeyZF/5jqqXGheDIrmXymQe5pEFeF92GjKMNuKnHhhQ8LVwrbkDyrbRQu9kmYIcgiUel1tVjAA2LsCGodY6CIN9osuy40FWeUOc9iPwfbWv8JQtnQQFdi1nt/9wLzITPoPL4mQKUjN6SnJ7iI51P83Z0bF1q6aCEzKB186/sq7CAG3j0EK5B9DeN/Fm4pE7vH99/97P1BWHur17ug5AdmJqf7pkIaou9MuwB2eUlqaJu64kEYcZ2KVvZdDtxs6JpWfpNDvTHIF7f7nSk7kjPffWMI2VHE/mjNO2iQiyEiXubhmH9qTOtGHectEEHAWRaJ+CPRwGRcZ1KfKhu8WD1V/iNV0KVlbzlJdoqz/x91lJx4d18gJ0fQ2UIDPEcbK7wL+5HXC49iPrLqLYZbvX/6PzZrxk8/O6s3oxXtSHbXN9VyKWcBbAkRB7k4WAtSVLayq/ZV1+J0199XUiKvuMkJ1VXESSRdetiETr4Rycs5TeLzzF+BPNRROun0bevNk+OXL1f+GV8jKPl3IcpuN758Wcd/nhzakZmGC2f9rgkFP56Hp7LU4cB4ITUD/mSs8EwF1kNOqZfNFdMEulUUkycoQr4+wMHYtqIwrjXpJKOUMBxSrgTDiwdMwaHqnuErrvT/oQpBp/S8pWDrnHqioPLHH3hHnzMd8KhM3sJaV8liJa0BP8CzVHw+KRNyMAugF97pte+OCkZAx9gipwG07xrlb8jCmGVJdXtq0ldTf6Lfczf5D107OeKPbi7umupzUUwWh8BMzVaQ15sHJgzgL5LxnSaejezxL9aMmkDcENZRypm3cGne0RDrQNGtpFfh+MMcZHv6HBy449MWA6QRZBpDrn1/EBxWHaH+Qf3KGfWQ+QPAeClJhv8EAsS8BLXaW8vg6AEGUrnPwEc58krWtfLQEP6ld2VOPxq2Ujwwh1Xe8a5yqLWCh2XmlFxz0yN/uQy1l7P7UdiFxUAkASZ7/XFR4FgFM5JSMmE1SvHlUwiwo2rhNhwzfn321OCerVple5G5Pq59EB3w3Rxrkh6OCijK9dYByHlThdT2IQP+0wbSaCwq98QWbx1t6i4ndMxLKzz/x6s3JmvVEatmapnA+1alFL/EAWytk0g1mXE2RUap7zBjaQO4UFJsHjy3B+ZnydCKgndf6kC8qIM+LT1jy+cAKXr4gJr4ySbz1G0bsYduxi8x/FAHn4VKLB6RPJTcJ6doltYHl03Iyt8/LqwjCnr2R6BLflL8Cxdor9CEgwTyowPZ3iWTtceV9WbGI5GWgHM5ospJaJ7usSLwdmWGDWlAov8q2qOQCcAULjoHGd/iF/pUSnS81zzzN8U+Igc4aUrXN/9IQLfxN4dtRW5P7RV1mrt4ykAJxQ2m2eTP2H9XB6Lh61z5k8cmTbr/pi4DuVYygMeysYIzaizAK7cQjDXQk92hPMc3WnjwS78xulQsQHeVUzFbnmaSzflRtoZ4/xp2iYRP/gp560EUfQgmjEEoW7Tt+PkpuCPQyloSlWXpvaX+q1398YElusP0+M3NLzejFcZ8SGXxL4BoAjaMzkbUteEYi8mkYPBS+/I8qzbS5g1TK8Utg9TMFdLRfjfIbGgUr/Q7u8Q7PPj1aaMi7LD6CRgMJmQclgO2lksBRTN8saJMAUImslZAdrf0teLsfR+yEL5wBQYCJiEbvdRb2sRiDeKzww+DIyKozkQNro2uBgFFtmafFxha7+jI9Ckj4uS7+K8eNRviqAg749FUuTuVHjMg9fPU2+UI/cMurpnZYm0Q9Tm93lpgV0CqdmHJGR5OHGW3//gCKSlEM4qLyXImgoxeYdj6SFdB0cHEO8P6fqxg+XLwsjE9qHd83xjsWsdxPK3G5VuCDc18nAqctTLQ632eOkfco5RnpMVI8Bl4baWyf5dzd2hdBv/KECMqL1pQlPo6uStMPJS5BCB4Gi+SUssctyYmP9y61OzRpNYIZhDNiPHLE6qlU6zMQ5w8qRLeAcgJtL/E5Xmjr+SAZFjfJPzpEGGmfTdkFwkM5x35oMPFr0ikUgHm97IS82zb3LzcSZVv8MTltdnoe93gfRTDjE1jxTLLupvBsCj2kKQF3CcMWHPQxfCKjGv7XLdowJ5C3fAe9nlARuIR1EP3pU8x61kIXeUD8iLTo86lUPT2uHsAmh0RcSjdzQZqeKjlEZBpnMg7fvJg57k0ZizYwWQwvS0ZVioJhw6XrXR4wjSeu12y5NoTFZCAzNzrNpWcVAPS94MWGPIpqnFP5oyhH8xNZhRGzOxbsFNsTFtiu1Beg4lziYDbi5ckpeOZvJcQ10LvP8Vngo55R/0XWBjfIXcDqWayfMJBpGZptNCDEMq8966k4gyJGodAN/UmuPenj32W65IOgK3BRW/1dIVfBlfPbCwF8tKi7JK5IiAvOyftOZQMawk7W5fHgVM3UYbE/6qVzoXw5XpaIfdEAcvJNWvmiEsiJxOoT1LG5YhZAaVXNjXfEBvDBWzYRpIK5ePF1qQmTnYFHmsbJ4IzqaJLfvfC4rLja1nvPERdXyy8h3upLXGQXZ30GaxV8NxCkusFXe7MTjrjPxBHoHQM7AV7p8/CSqzH3lyV6Gj6EF5WOYJJ9W5EbeG8bqyN8QnkgEa8flgJcQ3WYiX1JvH7iaMkVrenQAmKa5xY4fQO5bQUGthcHZrq2yY+9lF1JonS0BVlHi4QT4FlLgpG0pzdpDU5aE0Qslk7zXP2ZBE2fEtGBGCJThz4xqBC/4ZAG5A3/6t2yTOBdeUFqwCG8NE7OmwFrjqQEtyxBXsi5r6vjO58VAW1d94fp7DWw2qilDLrWYbvH1HizNpzN3tZq1tUymurW8olvUizBa1Bm6UnsEZA2FGW2c1S+aF+6G90t4Fh2P7sw4uoM9dnf8wy7MGEUZhvk5QJORUr0rOx3MSyOE/h+J8hmZa4HgAzqNGjMVjABSYfOjb28Mgfe7YDQLN295WpmFZNf/iBwCENvpDkvX3XDYmRdzk/YhBwKd0gT7AzaR7zhKE7jAOpmklQKGIwgVIRdGZrZweIMRE90OZjFaY+Sby3TNCf/WGXAdwl3a6/gf7cISMf7170E2wlLST4AX1z+xgBOnnBGfMj0KcepuCHDYf+D0xRnYggXZK0mXGOZbptd81+VQpOcQgVlAcWsmvIxuYr0CFX5pPCbNXS6d6Jn0UXAn7sgmtmL2G/cJ3RsvFP5K5FPSQruRf3qyCznYgdIwjBNu7xn/O7xgetWmMhBLBDTVtyuAaeel4qwF3ugMAqwM3ilFUakCqCfv+L3P1jeDCR0CKgpwILjC/AX9/elBaeFRhoDE0ef4lnA7IVnpjAycCtOQS4kRoREODlEDfZ2dl18G8j0yp8dWvQFHO4B6lQfVEtPoYB/LMykhCv22uDpfiGHaObQoOgM2tITHl2XtbdfXF7jRvCg+njhfESCYROtwd/0C1/D8CvWKx2g6qc3R6XOe3YbVYVnvSFceAURMqCwggNqnFXDM1sr80HXQJSaNFm5g8ScBKEMpgkZmiy6coXbEqf4dYbSBi4C+qAVEsL4pk1Icv4IuQ7Yo9OeH05+LsPwfvF2uJNNIYIcti9glhQby/H2OkbQMJIxJJjegrrhvmBwmmxkMDaq3DBXKlNwjnK74D3UqQXygAzrsW8XsRoxA7t5tSjNDqi9nwkTJCmu0jSb0WWGOqt3PSaKsE4j0fKXmLPmmSvXOuzQG2OU4bCM/MhSVEy4vPoIhcnHT+2wp2CffiYBY35QUjkvctdsRfEg4EIT79S/mLH0rjY9zYCM5ZA6hnVIPb2AlNhzNXC61QizL4ECfGNLpv3xpM3BxiVwLF4soDcdjHnLhi2KQ8zB/YCxwP4c0Te7vfx8EKe5Hq//e09X6i4giDPmY5N5yP5ynrxH9LFP+TbmUAZsl8Fl0NwrMLg7hzYcx7BflZ7yDQ7quKYdsy377N3SichLHZeIrTkX4I+bx0f5Oz1GcjkstiU8wVUhrv3B6ZkWF1kx9yA/QXSAQlTHHS7ihWsQ2enxobBxs0vsvIncXSQnCbQh4/isJKYZVNBm6yqEAtjiJ4mopWWVB1KesH8WOuKKtPH7PdsNvCQMFhNUzZsrtsLVUGIiF5l4+TsQ3wzSFv24Szd4R65daNx+Y4EfzAhfnWX/qnRHG1PXIQGJNfD/CkYam6hwqscQzfhRhcu17kU7svxmsHyKBC2iLPFLcCuJBiZh72Nigz52tGhA4CSaOTdCHXrgbbUfAFjPcuBAin+H7P9ESyXxx3O1G83NgFDELavfOnDFHuzb322X7X4WEbJgByCfYSMpEpoEUusUj+GnnZ2h2O5XNjsy0+Gi07gUPkamCYzmV9VYRqUxp1NAHTrqFW789gd1MEbwa0Ztjg6tMLnX2ancYVPsjZGTiOHjvt2p8FEsSUM/XVPFYn616yH0LX71nS5J2Q7tCh/VaX/hH0VYJDEXoXix9Y5pFworppCQqEejIZ0kdz2EKM6buLYFmIstar/CgzuJdXb/XNyS8TwRy84XyF4WW7opEtKR5GxN/meopSVP2BllqmMPNxF0KZcAh5+7MQSTVoWoq/mzTu0XKYMCyTOZLtT6eCmysY2N2x1BUUirQ+lvRGzTHgyNXrGk44YebrYGDYi4chuPVI3RFVhpPEDcgC6NK3Sqp0P7m+eUpEDpLthhHBW0EriZU7T2P1x317+6ElGztTx+qwx1kfKaRXLTPthOZOWyacZYSOpnrgg1UV4kl+T3mqi0ZbCKvmUDD7Yv45HbgaAgAhtzbzP6940D3dXIKVD2KGyLMO0vo0E/OXhMB1XoyoHH5T7bua2famobEIWOG7sw4WyAO1e4VzfTacJvgNvfH5MTa0WLAxdyP1+QHbdZraoNGHTBORak/uu5SrIQ3IupNVpVNK/jAUZ0hLHEgNSg3Yu7s4XPeWfQ76rFMW4qFqrszwwg4hWu11/PNk24LEf5y8P2xcNntGrF2NGzgjJr5BOlphWPE1AqpNLGZ+5NSPqHZiRY2fNEgKd/Hb1GO375CLJL9aVfJFJWUHvxvn4TdI0qdFjiBXcRIIx1BK/3h/Mr7W+r+YEh9b8oSvhumpliqmyZkhcZObOOmaQYUApkOIENdE4MjQ57yxb6ayr0YUIHIOyy4mREDTsEVcyRDzGBnBREMFzUJG7cjT3K6lvDiRUz/7RlFuOzYcuG7SGQ5L+ii3m9wglSOGzBVCAp/CHkLX9CuPUr6+Xhx0fnhzZVBW9AB+QR2COh1SFA8+/TMeJmz+hEFkgVx7Eh6vGDCowyTZXhSypnD7GAqkIQNnfQQgLodEGNejOBggfPQ/gcNaYxRi0YxyPaZ7QIWcvKq1VCTJujz10f+9St8lDTgeNrwt1xtfV41s46KSbW539jqKL8ZOWBNKnzScmiOcNrcBqQStvntL/4MlcrdwM8My03fzy2v6I66HEiSldLQOPbGmT6geU415kKQvb0CESiPbTzNU78bTQ+H4vEqKOd17uFcjYKwH6wp9Nvc29VwackobAqHqsqVMTOtXitIeSonoSn8T5F1aefzZK9wLfR94qbbQJKNffm7eLyQHoPCuKd6HuJ5ukUv+xT0p2ZEZwC4flTdxJYnuUvfoECVy5rCPzMyOOOG2IUKIv0tt66fzPvsynFrlZKexB/rS/x5482tjiq7jzF0AhCSIFMwbfvAgEPeJmUVqeMPSI8WTUzComiC5LtmsPL/GPBrrkntL9OennwXjdYEQjk6vcDF1LM8fC6nJbSXYwM6X/pMy7KOXa74l3nncDTjsg7kMNj6/zKe06aCGEuUqJf7hJCxn3L4fWKY0lNSMVw0fLtwtux8HXKXnmMFR7GnnjSqtkeeuv4MzaQz9Lo1KqcRMJ64RRX9x92orM6DiPmmbtViSNp0BTutgHYAtkbPLkPCEvIFeo+uRifP13hCDq00dBYX+Kz8hIZ4xIOrZOwb+EJWWj/vM93bkfipdfne/eODOCzjAwKZWp0EESPg/4WNDvY4CBuBHrqWEsoj2eILRpx4H7UGF2EnpOl1/KKmQmjXCYjh8ICH0tJoppxIHu6w4Re6i6KMUqPnKCy1ZNMDLEsqsFapjJz/PA6jq7HraUz+F1VCZCpJAnNoquRyMQ5anHzSLtd7mrC+Xl3QCr/sXBSdqAsaVjB9i6ANSZTCGi4vuCg+N+fBDSB6pJSI5mCvwNzhLk4XLwBIuRYAZs0mkii/rh/otk/wAyoboZjhrveKAfcasTNlGNCcjjyfneUDzeKLduxUgzeSHXRah4eaH6oHkcWTO+G4koGvApKGSiWkc8UdLTeE00CiUaTnLXnPMbZAZVWBmoi+BvfumjlFE0p88F0i1eL2DNi8yFjeaQllAnUWmAfFu6nV24es17PLn8Egy6y4MARZYKxIYovI2+lWIT0mAt4ubs4E75ODVuZG1Y9+cxE6D8tn3j81AkrAbBlWiPCEuw1bm5kAIrOIAox3zpQSUOERNcy6AIKraRIQ10wJ+uUOPN9F+rutgBeFLBGviIDGIpegGZ9R9CQfyw0/E73JiuIvwciZX87w77x23V1croZZ/Lnre1U+5KVgeorymgucUnG+Zn3/EOmlmfuii0NYFZwoUMs45Dm3upFlwmWebAVbxICJKQ7kW/AvWQoHxsGvmR55E+xPAF3mjoW0326ls/Xdtwq9trkEj4r83/55zDZPQNx5QePxdahymJ84mJTM7ceURvZbIFTatBxrLt2H43WLOjOe9KOw/zNRnKhCVa1cQ9wWhNQSS8xiZXDqyGU0NOCVzneuGEzf9Nc/qAuIWNeUPSRNAsjGtjU3XQ6t4s63dzoI+eVr/hi9BdDYKw2mIJbKrQl6vB641PljZlRmjzfZKu5n5MixZnoV3v9frDrOcYL0X3BHkvB9LdaqQSgLrYk/yzc74lOavbpSYaSpckUZIlNDUbfyJdJG4OsGERV6brNs6xOYqS+ca5x7K9onJDHzibkv8B4EeAXOAeFrWS9YWmFqwsl7Bn+pmMDXae/p+JBSA4F0HpMcpUvcLPLyWsrsGmyJSev7WQ9jB4QkMDEY4fRLWbTt5EgTWpIn+HktF/9zqJZgOcvhoAOysimcJN7Hz//Z7peIcdaQPKquP9DDH9NLvGnXqPgoVCvK9MlC25dxxmrZqCwmTUstYKp84jbCXEjG7k/zXPMsasisqRGqIs4dvCW/DGmmIya2xKmypXNKNyFtaGNPXb25JSmGPtUSelgQpPtAyBiTxYTqLNGBmA1+lCgAj1MJbvxuRieaoVw29CDDjrh5YB7dvm6sk07EwFR1+B7K7Quoy/kypno0X+EE2ZuImMPR0hC0MvU2plovKhk9drQ30+njS0Dyr57j4NwO+vx5Iw3T327krPB2MC5x0Puk/+0c+6eFXj7O53q9GE6V8P12mtx1CSQe3YdQvZA+EiTR+zcsnBdEDq6cRwwsHv0Y4UxyPvgvtUTebYweHvThBEuYKq5bSHIZ0xYJjdB0NYEtltrVkBCXuldRZLvjEXIjH3swqM2Jn9AEvmcob38SKmsXAmlRpdENEW7cjYBKCVgLxDD11BJbrFcQM4UjuoPj8aBb/T0vY2BnGw8p9y08611fJwcheo68ZqNRfey1AyT7/tlCNji97BkT6SAGSlL2XeFBjlGh6G9IwtzO03kjpHeE9cKUqbd4aqBe/wtRqWmqgyMrTL5FWeW7dhuPzZgtfrOxJgrz1HO1K+F7FT7fQbhFC5Fjag4rfMomOe883AttQEvjoEeIdt0xNlr6QJn1JNPy2QokkD5xi2l5rpL2NBYOlS866/fy4Y8WFMZaMC4lfFo4jqQeZUCJ5qzNY1EPclGtNCsGNJR4cp/jSHdmWFkAG1tb6yYv7IXTPWgOi7CD4V9xPYVntHREyJdeWdyCRzMz1ZOhZMPinkIgyvLPpNM8CPScwm4y5jqWIMAvSsZNQXToR8KKYXfzQErMd31McRw+2VlXQRiF/CDoOubmqg9AQ6fc+pWfXl1ZYT05h05SjGiquxmCbXxA5vj3mwQpoihjUXIMtbhAZcyooCZ/hoL0BY4wwUEOdF5xFK9gOGtV13XROXhFo5bEeOJKdiEKcglhFaKcDLES68gecXtJXKU2W6SjYGgVW1cWz0Bxj0iRP8+5ybK3fhu0BzeODDfxOanFnQOCRi2koS0pAS5Ee+H7W4LlbmuWblXevNAqkpdSV+5c6hETcwgonwQrM4gmXjESCDNq2hJ11WZ7Pi3vfq4SQlT5w4VK7X2s7zGSl+cKp4J2wGqhYWSsHwwBOZZ4TJN6Lok5PiBX94AF2mIfMbgc17jnVg5B4+fz8gw9MlSOke6RezOnUQ5mfu3UTXas0+MKO8dpOmq51d/lINFc7DHeX/ug9bxEj+o7SIydQeiOkwwBMwvWMx+ByJpH+u1btdtiPY/Zp5tNzj/+qC6qidCI+dqM3boPMy7frgn4ue53AOkqj+6WVAJQngyjY7/CpetFPyj143XSq/1RLp1/JwxmE9mTaSsyybSMOICLNocZ1EoPekpoWn2fgnd0iAncDbpYBW8zizYIXz8Y5twHlxHVEazqT+NNfXd7JElCpLDTq88zGRs7mTPhuW3SvzX4KgH1cv6BO4mBXbOE/W5KZ0xB6IlauQcq6cXjRLetZOSN+jI9cNgu4nKbcYved2GQ838Aom5F2b1vgGsBDnIvCXdGPAsTNSAH2oLx83gS0qNkfpD4Nk16isgJBmMBuDilZQX8N6CCwTZ6GQr2ZaPwitgYScuXXBzZWCMWqR3aGp0oS0LzUdCLipIsi0MKNiXRdB3c/CptUOxRou/dMVhgBe35pE2TNUn6gvl1pJQ0SmjJwFAzzUQE173m4bIe/Dn+649Tt48CYSQF8itHFjrYQ17rTirBVIZP6v1myeQmsIuxOBnmzEKTk7vABaxRThfbpXS0cv3yWQm+koDWWrBu4Jb9pueOcZUcPb4bDd8Am/udg7NU+EPohO/Cpkc9ERvD+xPP6fOoNR6hNPr+F8/DYOkcpc/V4a/B2zkC4fVMZ53B7J5Su24BOA0x7ikMUdLLsf2Y5nGtZbJXjR7KDK9Ko+tqM4w/awRuvcAvJu26pggv0beDxxEvV2tA/BaOPXuoB/vPWFH5ywz+m93CQ086YKJNkOxJ2pvQ1GAeEw0xfsTyK0JUwqWXJ1PUvOteSO7Gyo7HGQwvw3IwjsuwaCDggLR7ZQ5lAFcTo5CgNlPqJl0A0esGDHO5P+VhXUUJ2ko1kVrnJrDVlJKJ3iBMeEdTsaZfwQVZiJHcMO7Ku/fTweKCnejZwEUUFhd7pcJVZ5soBN7xQ1Qa/a2tirSqA/B/u6niGRHplUmiojMrc74jPU8zk4NOUET7ThDV3llYCQ6h5WQbFScp4PPPl2PxGOQleN3B3lB4I7qMzMGGuUvqS04UDvIFPYFnzPU0pXyu6F4i53LuERKqaZbhsFpjzuSAw1JOb6SARwDwNNbOkvqgJFEtbk3ORIu46sOPS9zY0ECiUXtXssC5QNLD3vnKdG7Ragjaz6VUNCGi6AcTTO2bdCkDoHLknpIkknlBqv2ODZhc58G56FrtGa+ssgMIPj3Lh5nC7CzSo62JEXuLEe+M532rv8gjVyahA5oUwba6wbIFYSRtmgjKmreClH4J4ms/LxOtWyhqelGsSeVGRHKAN36aoiVe1IzGtnsDNu73sJFYv/zjZvRs2qhtChIJ+pg555iFmy7KwJBgZCt5Y4pUWe79ek7YKy0VrNX4S+RGd5aZLTipix00ebbXfIFvYp7o8E9eizVfBdn1OtaNh8eGkqhWsA7ei4kkkLF26HGd/kLmH8jJofFgTX0rvoJAJspbllO40BqnfMcjiUnNKkcUB8r2s0owRJY+VH+PJ2QViOrkqmUNkKljZbWPdPDo+/JnIaKlF7E45EnyJPrMb49Po+RFdVUj87z+6b/GY+SuBJIm7tvCTgKfPKhfgd2tfZi7RiJdyZ/a+GIoPutGkOTM4YO/B4wx/XbUl0wEYmMHfocmwTFs0l+UvOQWHE7BjC0yRX8KdNGEedgs2DiR8TCqX33RWQb1NzeVaguroI2iG32yZURukOcL5EI1Jp/hqwrI9MNSCSmighp+KNvNpChB3sUi3wvCjT8RO6IqVZqE4I8vH8CPTbiKEOYM08aLjsPrVTNddd2P0j9ufORLIK2usKxcyqOWE5ACp1NVDOEw5Xzh+ldvuarNzOW5aNtVhgfr+Mj4CDukVAjWTTxFicTx+LQJNtbvDVoKZ2XpkBWvOC5Mp4jDL4vr0EEXKJ4EIGoeoeYklxFD+RFIy+Lv5Vy5U92sC6LUAxRBzvfUooRFrAUTzzcFdcECIEfNG/BfUYfPZEvFgVEozrrEliemdoOPMszn15lxygI6UdaCYCaUwsKqXNOBXz0/1YgCTU0fSEZ9jYu1u1kTrohkj0Q2FtRoc9RTRb4yGowbsRd0nFvedq4e43RzPtvvkNB37i6W3Kub3xJdJcoC1jFsjfBvGoKmgiTXdWHwceptNYThaBUvbJu+buhwfBdCzAecK8MXm349nd9q0sDZW+71fV8s8e/Cblm80hSBN+mksO1C8b+zanHKh8I2BC+OdCm9ukHigUXy4BpEPjaWV5W/Clj+AP5g5J+x8uqSfEyFrpKjwVngauBSeNQAI2xleVra+fx1lWYzciB4xVxDKGVOp2qI0xKpngsemlkpRVVYZFYenHOWqq/hD2Y/76YJO4CuJ1aNFcTbzHj5dDOHUzVD2uPmGmunluUA4TYiOsyqYw3SHt29XyKIeU0IGEfIaQx0T1gmtniViF9lfcg/cHxZvGeTXs4bHI3wkvE/AiIXzM+Pw20rXF/aKoKEp4lBIANc/l3oPSrqr9l56F4AIftB0MySupwFdsnQei1uY7LXg3xb0ZPHx8UiR26Txkj9eBLArinx4pyYtKq9S3hrjSWkMyYLRLUlUJzzjt2IXGcHyRDxFZPdlOQlReJD8HwehPubKhtRZRpeFNwx5hV1xH/I7ZY5aPfc7G07T/KD5tNf0tonptzNxKVYB47GXN7sbWYCvwxw+M8ng6YpBMXcPqBVCCyc+C0ywRzhzT6kg6uYWNeQ+qwsKAq1zv5Ld7Ya2GP3D6+gKPsByx4U/WVRAjFSTEiLmLJZKUbqXs5qK/rELkDDq6w5Ze4x5NB7soY+etKKCB/fVQN7+4NGcrdfkbIXRia2MBxdxFkz1XGLVXeC6Dn+A85YRjbLyy2ghsO5rn4SieYHb6Fyh4sfUiogQLTEVrl1BQGJrBtLcuxlmsiZg4Oj4jZDKE5rec+baPE/mFsaFaFkBGU4if5AXsc1Ews7jpC8X4fW6x7+HGC52V/hr71qbdj3279TZ/XtU122D3Cn9DM1atJLlcWiTF3qs3AdEzuGxCuBGwqaxIncy0SH721nplg1MU8QG/YsHgyNCi1uPg6tAmFU/XFc5ZZaU1EWj7cEg2Nl+pxWxnVPP90mxlXOTo0LVHLQfTUt6RYSDkSGrgeDc3dnHKMNSXANKUDlWJ46//ZRbBky7+rRPcXVFRQY1admzsbWK5tarlNVS8Jo/Vajf2Ag8X155Xnx6DmLU1wcEHHf6hByx0mLCeLUOx5uasKTYDKWXDK7lw3EoRIFDYTozrrkvI9bZYhaV560qoTSBTxwwDoUZkZj7vIG0DtKOzA9y02/vjnqoERnxZhyYClRje8BXBQraFI1tzsvFkaFweqCkHK+Dnhq4cUWweIMWXA9fm/HpbpAhQBJDWvouv9OprR/Ev231AIH8uUL3Gg0K/0YhaLdMmt8gmgG/Jv48WWvS5VueDPuYIFDK9v+XPiqA0oEkBRE+Z0kXyksZ2WaYF8yOW1vvflD3e+QqRhUNdPhYoH76DK7lKwGioE8TrlwlkvV/evPGxV6MtxnnowEUSpwPFwjmq2jn4VhgH5d7TVhduW5lmidFzSfEutUcT2/pM0+6aCBHlidmoU7XVR65Mce0fDCvMHHuJqJFI7aEecbw95lgAO0tZTTfiAB9ONGhp9pSYq50lfb9QqIa8egebgcUru0zTifZ/9GGOaa9E/+XeJ50m5VoUNok8GRT3OHL2DURsOCOJHCQnw3vuNbdGt/Srf38ehZcXzTo6NIRQkxPTmqtbERZiQN8R3lCn6XeewBnCDG7aY/AUkh/Ox+UGUAORY1wcs00VUkB0FpVNTmPksaYclLUrtsDqSc4xsvTiiprpILn6/yNI1IWSlvugFfS8dHjg3QR2TPrbwiG2utVpvk67ald6uLUs6YF7gQP+pW6+swr0dkfAFOzZ4aUOTo4qh8t0KxSURgqy3l/0H5+F7NlnrEj/S1Q5CvUCs2etSNzSBk5LZY2VFleYkOX+IU7Qc4jxljFWOnWxmKRyA2O9us/JN7hgCrWt2I0X5ZLtgPgAYcUf7BCWhsHvmQ9rBaYmRmB76tidihrkDoX0llZRVPo3VFZU9Y1Tl8R8qZsMTfeumz4JqQak4nzSQxcYKocazOVmpufgsl9K6lpKH7CwXmXyg3TYinwl1lSoD3kFemheL5umwI1Qg9GA5l+FXBtuqZSHS2md7oitA/H1ht2Hk2/+H8x5r80799MGVqMuShdh5yBLFccXwXUJRQv/fnBfEezdFoprqwtZgS+a4Q+SMfY494oHBr+OMchVZKcWBonReGcjAAVa6hd9nWOlrQIzvUPbUcUPaworFmcJK0wAE26opPueWghPfhTFp859Nj+yuT12HzinYnoUQu0gqrSV1u7hnqX3PdNxY7Gfd6orQhvaQJMN9iv/Q3OjaW6vJ4sianmfvMu24G5GXP8HpNwNE4A82TPIq5AwWfkBUpy3QTfX4dHMQ65P2s5M2wAi5sI+jNcUfHOL2mBYSZhdkP3qtJnRqc4AQDcK0bGqCz7L8qr2QeuieSOJaoMKGq5DFRh68UUJASIeOyKFfkf/RAKHGLhg6x64b814RRDgRBsNadC5vrM1n6P7YAe85H/t63D40oYhq+EuJILHM5WDbvmpSdJoj3cyjm73j+49Z+fcnSWZel84wqzDY2R1PP56EOIk3v+6K4451WAc5+crX+U5UC0ADXC6x/7ESarWFYwLEu8NM2rMmuIHIqKHyRBssADQCWWPeBdg2g2naqJS3sqW6eUgId3q+TJfiCSS9Qt48XbNsk/6nkQxDYvo8ws36ti1i+CMGt6kgBICx0HSsC+K0Tr0an3GmHMgH7thzrZq411K75DjbpmkMvurQ62+vemRROwUgZndI0rqPpucI6WTq+BT2gNeqzZbaHgx0f3I5yYQALHitR0IxtiQNUqWr4/kwyBGY4Ch5lM1bnhlCWLlwFlHcDQu4zCN9uj9TKk9uhxWNR1jYUdgU/sEQP/hXSIit6ibaK0M/FRt/KNRzxQP+xN7ERQXEPzuWT8z1UM5yn+QToHhB8Uf9aSj7yWUs7lEFlJFMy3zQ0amijSZ/fYFdyuZHfLlXWAK6focWEt3INJXu3wzEiuN0gyDFCradge1599fNh+xOVU/o7NXWoFlySGq9lLQL4IGDq6IUtez8yQmz1oI1QK/kpXM1UfZoKxoUnqhhZtFjcE/h/AdgCJ/22b1SdlgC9WW6mVoZYhFPfnRxHjEB2grSNK2e32+gdyM5ggqAPcdg9/xbfKrsWnEYmxmPxTTmHtnRHz7XSb5J6Dg+F2L2qVuDVn4012W+NX2ILsv44NNZnqLJkBFslbt9FX1H+H31bjvQlFQyLKo4NG3+h0RXJSNOKv9LH4SGB0ycz48+WLgxSZQi0tXI1Se9WT5/rqRIy2ZU1CG3sH580caLgAsdOGs1leafamq7kY+4engJeagGc0yA11HpnCXc5ZHsroMe8WpuqeLkZ/G1U90egRGfHo9p14FiDEHez01irEntr8EGVQ/beckeFv7PXsHpM9yK0S0zGSap+HdezKc4nL6zj431gCDZl1eWX4jptmRG88AkT0LUq7gQNCYUg7IKe2/fEu/IeqYkHlza/u7HjEU/2SI0ylh6UnJW3oaNvOr5S6MpPZrTFfrb9OjaJ7cAJNL0OdYPIE9PaQ+T0kbXLEPV8trZ4O0cCYYI012yuPAxdaEiG1zGARKO8xa2CcqsO19jf8NVFob5hFOwDu60SZlySmx9GdLvs8Xjm0k2dCY9p5Vl824BbjZarPZ3A+V1P/Sg96g9PfmGz8BN4HV9oYF6rDkp8gZYMwDIb86yBBuhx6BBO8rJytf1brBm5M9tK2/QLFNazIldbC7Uc0SFDDRHoeqZtk+RZzphUCdbpEz8OCPF3tlkxHziYvT8SQcUEWlN8NnUE9wHuikPTjj2GtxyzrfByBEPi7CBOoIg7QtXCEn4Y8XHcJdcnScwFRrdHlYXrUshfomdhrZeV8QKUoHkdrOCP3sp8+i/G1GX59/6cLJcVdSEVfn9uNrCk1QgehKJNs6XJqrFAdPi72JzO2iwUPpTMR/nMgRKiCjxkd1hMc6FzWMbBpvYnG/qCnSRH2HmardlF0xL2vuyskNtWYd/q3krij+hnQmArzkszZVL6653ZaJH9FWbAY317dFrcTV8n6YUeo3QKZW5kc3RyZWFtCmVuZG9iagoyMiAwIG9iago8PAovRmlsdGVyIC9GbGF0ZURlY29kZQovTGVuZ3RoIDg1Nwo+PgpzdHJlYW0KeJxtVU1vozAQvfMrvIdK7SGNDeGriiIZCFIO21ZttdprCk4XKYGIJIf++/WbGdrtqgfQ8/jN+M3D2Fc/Hp9nth1e3Sy61erJnYbL2LhZ+XN7DK6uqqG5HFx/vneude00e7pTj+PQPLuzui431abvzjeevOmb/aV1E+t7UuHeuv6TgnXU9Yv7PXPNbH8YjfZvYA3yS3fee9K388oH1degoqRfbjx1Q3+nzK3W2gfWfVsOB7RxCuYiRc0ncbuub0fRo16hLjCharvmLCN6NwfvB5Kf309nd9j0uyFYLtX8yU+ezuM7abwJ5g9j68auf1PXX6X5qefL8bh3kKF0sFqp1u18Rd///fbg1PzbHj84L+9Hp0IaG9bVDK07HbeNG7f9mwuWWq/Usq5Xgevb/+ZMxCmvu4m79lxd+1eoo3wVLA2STUgBUyIQI5BwIPKB0AAjoLXHPpB5HNccyHwgASOlyjoBIwcjzxEwKRglVqm4hsfBsgKj4pQKjDU1oSmwBqNG0ZpTahStkVKXHEBKXSHANTxG+1Of+WLqu/mzHcUiLw6FtSFcLIDRuA7LBDgiXMEEvSCOxTI65ngFnDC2wCnnpsAZx4mfc24NbDkOp3XB6xKn5HgBXLHXqGkizkXcsIaCcEocTR+IfY3gieH6ETQYrp8keDAuP8f0pavPMdVZ/8OfOPXXGHghvAsXIe0F1mHATTRj9JPKboBHGXltvLUeG8bwOgsZQ1sWMUb9bMF4DUxeG/IiSxijfpYyJk7G/UNDJl7QuuSFWcCXrGAMzVnJGB5lFWOqT/2bGHsiqxlDZ876Y6ybs/4Y/Jz10x7KWX8MPTnrTyiX9SfoPWf9KfFZf0J81plCc846U3zjnHVGlMs6I8plnYZ+LPbZohcrPqNHKz7HwOIzccRnrGXFZ+xLKz5jXSs+w08rPhNHfEbvVnyGfis+Q6cVn9G7FZ/hmxWfqb74DP1WfIbOQnzGuoX4DH4hPoNfiM/QU4jPlCs+o/dCfCa++Ez8jE8GwnIWoZdC/EcvhfiPfViI/1ST/xVLNfk/KaiO+A9OxWvF8KHieBzhwdEkc4R5rqrlhKITCUc1LpaPW6C5jKO/IOj2oXMfJ37Xu48L6jgckUUP3WzTVYrRQx38BWqQ3UYKZW5kc3RyZWFtCmVuZG9iagoyMyAwIG9iagpbIDUwMCAxMDAwIDAgMzkxLjcgMjc3LjggMzA1LjYgNTgzLjMgNTU1LjYgNTU1LjYgODMzLjMgODMzLjMgNTAwIDI3Ny44IDM3My44IDgzMy4zIDUwMCA4MzMuMyA3NzcuOCAyNzcuOCAzODguOSAzODguOSA1MDAgNzc3LjggMjc3LjggMzMzLjMgMjc3LjggNTAwIDUwMCA1MDAgNTAwIDUwMCA1MDAgNTAwIDUwMCA1MDAgNTAwIDUwMCAyNzcuOCAyNzcuOCA3NzcuOCA3NzcuOCA3NzcuOCA0NzIuMiA3NzcuOCA3NTAgNzA4LjMgNzIyLjIgNzYzLjkgNjgwLjYgNjUyLjggNzg0LjcgNzUwIDM2MS4xIDUxMy45IDc3Ny44IDYyNSA5MTYuNyA3NTAgNzc3LjggNjgwLjYgNzc3LjggNzM2LjEgNTU1LjYgNzIyLjIgNzUwIDc1MCAxMDI3LjggNzUwIDc1MCA2MTEuMSAyNzcuOCA1MDAgMjc3LjggNTU1LjYgNzUwIDI3Ny44IDUwMCA1NTUuNiA0NDQuNSA1NTUuNiA0NDQuNSAzMDUuNiA1MDAgNTU1LjYgMjc3LjggMzA1LjYgNTI3LjggMjc3LjggODMzLjMgNTU1LjYgNTAwIDU1NS42IDUyNy44IDM5MS43IDM5NC41IDM4OC45IDU1NS42IDUyNy44IDcyMi4yIDUyNy44IDUyNy44IDQ0NC41IDUwMCAyNzcuOCBdCmVuZG9iagoyNCAwIG9iago8PAovQmFzZUZvbnQgL0NHVFhLUStMTVJvbWFuMTAtQm9sZAovRW5jb2RpbmcgMTQgMCBSCi9GaXJzdENoYXIgMjEKL0ZvbnREZXNjcmlwdG9yIDI1IDAgUgovTGFzdENoYXIgMTIxCi9TdWJ0eXBlIC9UeXBlMQovVG9Vbmljb2RlIDI3IDAgUgovVHlwZSAvRm9udAovV2lkdGhzIDI4IDAgUgo+PgplbmRvYmoKMjUgMCBvYmoKPDwKL0FzY2VudCA2OTkKL0NhcEhlaWdodCA2OTkKL0NoYXJTZXQgKFwwNTdBXDA1N0JcMDU3Q1wwNTdEXDA1N0VcMDU3RlwwNTdHXDA1N0hcMDU3SVwwNTdKXDA1N0tcMDU3TFwwNTdNXDA1N1BcMDU3UlwwNTdTXDA1N1RcMDU3VVwwNTdXXDA1N2FcMDU3YlwwNTdjXDA1N2NvbG9uXDA1N2RcMDU3ZVwwNTdlaWdodFwwNTdlbmRhc2hcMDU3Zm91clwwNTdnXDA1N2hcMDU3aVwwNTdrXDA1N2xcMDU3bVwwNTduXDA1N29cMDU3cFwwNTdyXDA1N3NcMDU3c2l4XDA1N3RcMDU3dHdvXDA1N3VcMDU3dlwwNTd5XDA1N3plcm8pCi9EZXNjZW50IC0xOTQKL0ZsYWdzIDQKL0ZvbnRCQm94IFsgLTQ4NiAtMjk1IDE2MDcgMTEzMyBdCi9Gb250RmlsZSAyNiAwIFIKL0ZvbnROYW1lIC9DR1RYS1ErTE1Sb21hbjEwLUJvbGQKL0l0YWxpY0FuZ2xlIDAKL1N0ZW1WIDExNAovVHlwZSAvRm9udERlc2NyaXB0b3IKL1hIZWlnaHQgNDQ0Cj4+CmVuZG9iagoyNiAwIG9iago8PAovRmlsdGVyIC9GbGF0ZURlY29kZQovTGVuZ3RoMSAyMjk1Ci9MZW5ndGgyIDI2OTg1Ci9MZW5ndGgzIDAKL0xlbmd0aCAyODM0MQo+PgpzdHJlYW0KeJy0umVQXNvWNRzc3YIEOri7u7u7e+PQuLsluENwCe5OcHd3CBI8uAT3j5zz3JtzT71/v+pqGVPHnGuutfeuarKPiip0QqYgY6A4yM6ZjomekRsgK6cMsjWyY2KkEwbZmAKY6RkZWeHJyEQcgUbOliA7USNnIDeAw9kCoGDi/OboCGBmZOSCJwNIAO2Ajm9KU4CxB0AO6Gyk6mEPZAJQGv0FFEFOznTGRk5vaqCduaUdkOrNRQRk7+FoaW7h/DsGCx3d70i/vYXpAdJGJtYgNydrS4CRnSlAml6OHiAPcnsTWgIoQXYAY6CFkY0ZAGQGUAVqAtRUxJRVABLKCmqKKlT0b4FVXOztQY7/x0VERVVNghYgKiSvKgYAqtMCJNRUVH9/qgLt3vib0wLkVd/0v/O8Gf52lxNTFVLVUhRjYvhdA4AJ4Ap0dLL8nfZf3MjfmAH+UHtzNXME2f6VAEBp4exsz83A4ObmRm/u4uRMD3I0p7e3+YufqoWlE8AN5GgNePt2BNoA/2qMi53pWzudLYB/B/i9JABZSxOgnRPwt5M46G+l7Vsr35ze5M7/JfbWCOffMW3+Ngc4AYH/k8bCyOkvX1lFRVmArZGlnTPQzsjO5M3Q2cjZxQlg+Jfs7Q00pfibIBAg4uLo+DuH3H9Ujv9N8x/qwqC3ynRtvHyM3P69YkZ2Lk6e/+jN/5ZtArJzsnRydvo7IhBgZmkD/M3e6feaWdr9JZMTkpcSF1NRpZN9Gzw7OjnQW3fs6J3dnf+y/h1PSFSWG8DJyA5g4mIFML4NqZidqQjI1vaNtRP87/aJWr71yRnk6MHwr6m2tgO52Xn9W2pmaWdq9rvrpi72DGp2lg4uQCnR/7N9E8H/kZkDnQGMAKADAOhuYsHwO9Vfk/JbzPRb/NYCHy97kD3AzMjGCehjaQZ8+4L3cjJyBQKcHV2APl7/VPwvgmfiAJhamji/DfnbRoH/K7qUnRkIwPW3+I3Jf1T/t/yUf21Sqrcdagqys/EAmALN4BnkQc5vw0D5/88e+1cucRcbG3kjWyDl/zb031ZGtpY2Hv9r9y8TDeBvqpT/D2dLJ3FLd6CpoqWzicXfXf1bLuVs9Db0QnbmNsC3FflLpPZ7H9m8DezboWP5+8wC0DGxsv9L9zaLJtZ2QCcnAPvfbsC3HvyL71vjf7MFMIhIqGrKKNH8a1z+MhKzMwGZWtqZA5jZ2AFGjo5GHvCMbzPAzMYG8GJ6G2VToPtfQwJgoLcDOb+5AOxdnH0AZiBH+N8Lyc4GYBD6LfobsQMYhP8gjrfMfxAngEH0D+ICMIj9F3EwAhjE/yAmAIPEH8QMYJD8g1gADFJ/ECuAQfoPeuMi8we9cZH9g964yP0Xcb7lU/yD3jIo/0FvGVT+oLcMqn/QWwa1P+gtpsZ/EdcbMvqD3qo1/oPeqjX5L2J705mAbN7W9T8SJsY3Qqb/gG8dAP6xf6vkr7n6Y8D2Zv+24EZOFn+s3qowA7k4/iPKWyXm/4BvpVj8A77VYvkP+Ebf+h/wjaPNP+BbAbZ/INNb+n+wZ3qjC/oHfGNi/w/4lvcfrJje8jr9Yf2mdLJ0/4f6rdg/hf6u09ntn7HfaLr8A77RdP0Dmd+IePwXsr4pPYGOf3v/79ZQ/H1N+OvIY/yzV/7vYvkXVnF2BFkDNSxN324U/mEiZ+TsaOmuw/h2XjG9yd9e//ml9z8JyP4ctf/wFhYGuXvRsXKyA+iYudgATOxvTWdiYmHx+R9fk7+vW3+dlW9r/B/8+6IBAALdgSbwywsgE55gq5TG0BJfsa9TpVBkXPTH5dj8mtJxkMtpU23470VztoiBAvkB3/zTyfNBspLcer5JAXaFmmTBWDYv682JFZNXpkqC20a+cr74yGJCo9nq9GqB6XJL/qUdxFQH0tl5WkWsM+ktcS2EALXRQxGuts77KOaJV7RfycS6pS2ruVBuBXNMTZiONujuS6h47fhLU+1gzq/3mDGRRj1Cy9Szhnmh2KPS0PbdnajaNCl5qgb1lQv7ptCRVd0E+LYqlHaIau4BVTdY6UsQFVKErPGOfcJI9MTO/WFTguPMIcXpsnfUejYrdV8tfKFFZvLUXbzzzY/mPgT1QUcYaOCvqUR7eVFS8B5xdhgTBeL8nFIzgJAvH+NauUJ4zv7qWB2TAgBbCJbHoMa+lIlwZJ0/vdeAy87XF8FBLLW7BRfaLAJ0M1MXAI1GhiMPYMzCPLuMME2xIwpE+s2EhTvz8flcP/MRoR54lylddbCOD8sil3NYbfk7IrJ8dzQSiKQL5K7UgLqWXOG7m/dPLtSZBVMkD7nm/sHBBs/MT857z0lFvR4qLwyH21PFWExh3bYzWWch+yzST5XXC2DHHsNd6ha9Sfo8XNZXn5iSl03vHOUdo86xPLx4rtEG7zkZ1+IOBynnTZnX21WX+cxJWB9Bifa1NoxdJm0pAurYisbjTqhVLDXPtXgW/5WZYO0Gjea8p3sXOBSWn7Xi7pSXk4UAYNvf3T4gvbdOqU8IPPtIM6ONTLB4wVy/kOYxFTJXV39bFpC6qNrf45SL+/hcco+xhbY2OZGEVEEwHQi9WAA1fXPe3to7YEmb/jNHrvBTWzI26EUSZa274u4Hc+ToZg0qxYaWxqFQ33nXjZTQXg60CI/7tI+KPSSk7jjxfbNtAGByB7Gp8DlmmThhljNbOC9bwah4rigwVwhCi21qYYWmUlNbdfwzGKX9U8r2cwW+0jtI3Q7HJvrAwi1bhh5y9Z11RRLerrbBAplsc5cQE3L7hEHP0IpHFkOBumLXQfshBHFtlV+/5gPQnzfTmvNhshBjQ3SVSLNpiQUbj/H1GRH9OIOhdwbEEmN3bkZaGpiOmZQ/mOhgYnFexM8Skh7MfL7iTgmDE8n0xLIauvSGIFZvTU12T9lln/P9avbYRhsH1SQiKAjjZlzUpqqGA0VJ9HXlkM7Z6+qYaFMFwhgPnTKc1hBVSzaUlbs3Iur2e1jWaqyL+igykxoJLLIVdXNkczCsxuf5FE1l/pdYSWhyBsgsSxE7Nh+LGkbBfv8DJUWMnco0qkmTbh7BiY/A0/NEh297X3fDQvtlvHnzZBwYS2TPEoh/IE7EbAjqKfMsvatbR0fspF3dRa5qrk/yCqZpt49R/ppzEDNIUBHWcug/81ldjaxGVOZX5S88kZUepxX8ze7rzQIRI7HO4DhXq9k7MLUDwIa+1RQ3YmQj1UC5hHTPxXtYvF+d7wQYU2HErsIkHTzyDgjl44ic2S2D9rdMEWFklQkuPZRBOY8uYx9iE2GG2VG5GmdSllkHzwmkg6yFdgRsGNDa8oJQr3OHI14JnMiSLbcrybk64CdsFasO3ZQDpNqefX3hSQa1KOofDvY+3aRosBjMcOzcmJQsGc4Gi+SQy/aQ/ogN3z5o3SmHX9Zv2eWnPKk1j+Rnrcf4ZhfqAw7TLvnib44dKYr+5D/eYnxXk9KdWpaHVzbSh56MGDVi4VfLTEB7GY9gd27/Ze7A76h4QDEAmWSBjcDXbN0C6LXt0ureLaSiV+Ou8JG8C6yHTVi8ILdN5rSXrWAwOnbzY8dLJD8O1Y0RCgpeLAowGpgXMwKEpre/sud5uLBXR4SvS38mCYfVatGATB0pFcpWA1V9Fck/33zHVDyduiuVtgVDH+xwJnkHfHo8sOtz8r5LnwsA7ugNODSQGXwcJ/DwDPASgFkc7YFR6yh28vg1g/ar3FRSg1npHTKlu9zcduTPg51qQT8r+/UUUZrh0LAp8I6GQi7tK4zhEOaoeQSxp1Bvcir5bUHj7br4mXEmZTP9wnJ1bMjkTfC+h0+ngR4ZN8iXYnWuX2cQ0A5glwdw9aL409cfzfggdJs4LYotbRedHBlF3jXzHneW4K+heXFnleOy3SVLuh0SL+/OkYGYWJsuvwaMYbXkCJ3597d303dfu1vX42l/RMRc0cUfTPAL4YSIiJT3sJia1Q0x2bgaouTysrh/9LLvJ2vsjA541GrQkuy0i/MnJlyDHytwj/+MNYtb5cCWLNirEG3Ko8JBr/AplZZ7mIT+yFNXyf2xB4/nSZ4EwmXOTzxu42BblemYuW71g6Va9d1aeQS6NLe8mU2ofV/j2OeYoS6p2FkO59DCrRnlzZGye+LZlUc7WomxZ8syZlxFL8I9LChRofUquzOq/g12O3XPtlx11U6IuhhTXKl0Kzg1359mIZQrH42SMPkjLwn0UHlz9+z+H+t2kGSfSl16pWm2tMDBnvtTysa10kPx+nrJ0jGN2EHaANmnnncbHStnvbw19lR5Ovn09dfy3reJyPtLSrOKkZCH0di1O4J0u4bF7wH36CroUBjvjAo1Pyy4F0AWflOOyKaJ8ucVCqDXVkFEGPtJu3jZ38W/iWlFJOToWEw/CKWpm90T50KZu3OP3CGtuQ42Hlj9bbrH8ktjykeA5MmFqMcUbNnuDmuYLy3ZsB1Dttpn732qbFXr736eJw43DeMUNdR34PJiHwfVZmWkgLJF5WDHUIqwChJwZ4ZXRpGrbrLlpryQpEio1B0IJiLKGp7ZXenFqxtSu5JeY26MOWjEc0IbCGF4hwqhJzVHIPHhdGqEH07DR2X5Byn5y87WcT+rIhogiU0bj/sPucWuPtC/dA99P/O4vthfE4/KDYOTLtBX9jVtfvjUONpckTyJdGxYhyyEj6id+V2n3B2sE05qJ69lVn8mpouUMNAHGrawGRl29Eqa0SztagtxfrDErzFRNA5fRs6GFins06d8XnzhiGhjKpJ11qIu7ZexT6FREroG/ljVut/GqEnXiMrXHpaU17Hrc3/BkBjlFCgz9UXUR+KhGxgU6L1U3kuTR6IwhroVtF8/6i9o1JXqJtJPdRmN+UIo8VY9kp2YzlsptxojUWFx4ymPABm560mg8F8GzHgptFg7Wczx53WDYqTb2eRrvzSFs/WYNLDVGeUCxmXLbnci5C7TqTOgjdIKx9r4ltDh96ysrD4bj6KOkDN96lxQXmVX/0BRwqLTlhskVXnxpf2ZLGIooYl5fKO9V7iE4vWOg06eUO/plHPYvpbGTumIQ515ADMYciYe0gNzMKl68CtC1vslO8LU43ZF/2sCNCkdONHvDSqOngBZYG44/AMtXIsBZxkFeXhzcqTbZKkiEUnV6MctN/yoQWnoEeG7Onocs5/opWCs6F5Ts2b0UC1nDFOfEqqm57XdRYQ4mUhxgZaS7x1nTPy8BaExcSZjt2Hvm97n3vzoQARvQkZSMmpy94cxClRCxdubFbw/L939kepjbEl9mduTKj3X/g44TYwtQFszowaMmHHfc03GCPvBj0AZOwO5q8tnd5M9gMTi6FOp7Of4OexULblLH45fV9l6kBd252c+vBDVXYuvoLLWXkAV+sjBBLYHOmLfVM5koDmAvA6dniPtHTozNbPOGXbNOf48oarhZA5L1MW1o4Xxwz0WFBaL5Cg5oyqdOvtJ9KHyJW7ZhYLQLADWqy3TiC95yQq/PqCZfuRd1ATLqYzDZHyKzvRnxVanXRgm3f1wT9nDwpFfvx7Rae+871muNXfMELN35wTruPfWpCK4TuwFvNQa4Xyd1PhPWH9EFaH3xJ63SAbmRpiBkxiAgzJl9x12x3zroB7M1PTmksuN4Trnw5pUFyTmVNko096PLbuD4tMfbnSy4QTMKsG+rGDlbqGW5KxqZz06MJ46HrFgKCGvfLiK8sd5eVFNeDw0qJkxFxGytgW0BHjWx8krYCmZtbBvFT58EusJcK9mLw+Azit8DZ0uQvuUj6LhWpWCj0fj6NNOibqMNBFQIW5ru85iK2OQHZQk/oWL2Ewh0A2NcsBlvUn8fTohk11d+aRBkB/GI2FatzRRP8vZdYsBgfMqN+luF7zXHWwA1/RPXfDVGKAtavuCv+A7fzO7RUEQLYzOp8qbF7Z+dbD71Ab0YuQy7S5SWfITu0OJ3ueoOC0t2bZRI+w8I9kmcR1whlLvmcycc2PpPbRkoaZQ1RiU1cEq6WV2zTnsITtGyWAPsl9pKpBD7StrQy1T3/x4CpDYZ+DIHWJmXZzQZw6Ho4aE+R8FuOloKz24A+HJWunS3deFDESVoNE9/WJPvwlGewyeI6VETAodmSfbpYNQFdZejfdpsEe358BKH8Rc28eGaA05jNl70I3ii5jNsMdFVx4vOJAY7xw2QcpUCB8+eZsETNdiJGyw39GHiO8yMxzPXLyGTEqg4PMY+UKjIW0Fr5TC5Hmi2fjvc6w6I4dChymfF/gmuqB3y74uhzNVvd71ys8p6vqZwXx/klKBGn7Pb2A/xHnjcWoZ2IvCT5CQBWk7otVTsuBShD8AZ7CxTt2KVEpqcuzD2Vj29nD4nGJmrRdGVWJnS7EWQUL40zn6WvdzGECl/+KI5m7lSnQ7IPo0xtmykvTL7ladrmawH/s3NzVEf9n4n0rH30TRtRB3EFnqHO/X6Mq9C9UkGTko7VpVzoaqeJIDNKykSfNh5mDdMISukNl8pTnHhieSub470QgvvMu9qTDgeCVA8MJ2ySqFtXwSh7+w0a4O4gbuY+dQLpJP70uthvns7tm5ZeaOyV3EQlRPkzPvaRcGvmfnHOtO4nH/uTw33q/+E1U7SLyfz+6J1aA0Ae+l1UtKVYyAjfo6MKdvNRSXcl74UkFB4qE7WOTw1Dax7wFTMj7aJZ8jFZXroUAv2xULIU329hP+ZRM07fTFgVRgTvfIhTQKGCXUQ/46fYIvhLME8/ZDHZEl9lbZde2xvEGqRuuPc7tXzhnRqMgJN3zBuc/QdzQy2oXanul2qS/zygfN3snNg4P5nXI3CxtYDwRDIDvUjICkQkQPair4OepNIiaSPpHJvNipq9djUazjF/9klL2uAPlKR11PTGXTZzCjVQhymGC1AEeexiZrWV56ep2Q4AowFecOxssue5Rc7AO3lIpJU78RR2sxk2wEYZVm6m7N+T7tV2rutRpj+DEfFjNxm82RkCjfqGHJBEeZ4qNCd9KFdYpqgTu9ltU0i9pkW68m80U0tQoRzg6G6VBlnYQAJG6u4Ejp4ysoteGsBX77Ej72CBG570/zOu0dxyRq0AZVL/s2EUX0cxvBBKRHO0KpiWkX/FCH9KMU8mMCY1938Za1A5qPlHmf6yQOtQ5gIpO9IpKq9mFmMbbSHllcdfqqS5K7cb3Ep0ZPFVpWUMMD08h3NmCqhr8CsTQomMF0aVY2qLIQc1v0/ATltVgRCz50Hv74tRACytVmP82jIvLW+4H3yToDzoO1eN02gExJBqd4YYJyGbluciF8RiuhkcRY9sfaBY4+s+v4fX7pyug2QLdXt59M9ojKpR4sd0dTmRqN4dUOeg5Ot1zJoxv+VwwJ2xmW9Xk53xmbaAzDnA0vr/2RXeFaEDzxj833KrRCt99yC5Q/FZ5dVEgrIar7AdnaySwqk+gm82Cwi64y5UU0o3oMnJNJP5IbuyFnnuDVkLn1ezrjfFVpk9DR2rL9UQ5mrtWdMCe7AXDSyxPMfocKi4g+5nzk5z6wZ/7OUpZU3bzPVgPaS7WMw7og6JiUK0odqqAu97h4sBmcYwe/Sj2TdVOSP7yjdyAp0SksoQl0eHYE8C4loA04AR9zmMjjwFXwt+mrH9ULzTU+8gdoMHwvrIYTGAZRhU83+HuzFKfViDvNOkWYyNI0QcuXHiigHOPhy5TGVZGY8a6KsoHU4D8N9lpaLfHmKqYe/+Cm4I88QzHWH1RuH8g76reiD9zuW9KOTOJjhTne4WfBRImOmyCx6yxJ7sf2QAVHB7fRkdVhhr6Vt1+BYaKlioBAO0K8YC4p/xLvQNyXBNNTf/ngZrniNM5TdZmCxvGrX1EZoQO+c/yL+7OD4Z0ZglT30VwbSFwwBQFZXPmzgLvj+xvXBZR5dQTfwKKHEJDOr9OtWJFKtASwXDfwzHwXSshbt5bMRyUNykCwxqUTiM32EryLA19thWCsUMkAt+Khe9fJ1eOjb1g0sSKzQOLvI0NihCuezLVf2tNjCdVJufAXDse+SjP6fPXY+DyQCL/m7gABT4t/tgjuNJjrF9x4ckBYSesyIxX1dQazkkKLveLzysBNd1DE80tLpg4t+FHoeQa2+4LUPviNp10ZXcgmseQgbpHN2ZTN152phTEa1DYuSxU101GcYGiU1J8idZmALws0GhkaXrYBoIqkDmW9OmxefQy99/WWrDhtXqMlzXUjfeENFYI5MiWOx7aDwzsVR76CkAaol9FwXnwABxwnW4YkSFiWkJ2XVTVxmNgxkUC+qax64cri4l8XrBQiqQ7fhMNfdHDSfpp8vPyBH0WRtmDhtlGtDw54jFnbOAVYAsz6kkjKhEgZPsTZLWTi+zWejKWpL4Cx3TYlEowfInRhh3/fz3WwHloHL3d7EO39luGoln/xPtjaxd6fK7YiP4Xq0JAGiZZQwf28dyPYgKk2z9Z+j9q9G5kS8zrcstiUe+eZ8IuzddV26RheI4efXeXoWGxomRzctlY9wa30iY5LF2rIYeku54VtAiGq2517aEj4rVz3/OBaa872mvMOq/4KmZmqiQiXCpyNN2KXKtzYchWJmzNmVMV5CEQntlW2UGlx9N57P87kqHvwDOmYOUdBfKSBTmv0+J+erLi8M4nPh+tnrUll+bpfDzezVcFFyZ70AwdIMwUFagiL4YtnP3EyUQK7bznyGoytw1AcJQRIL73X7Zag4DNSDyZy/YSTi6Yq6mvSksaoXyzs1JaiJci8ifYezTJwLbQboCOagomF23kPuRE5tyOHmCFVj6qX8jawHtNi7Qtqs60tE1GEtB70imQB1pvuzEhg9T8w9Wz7sYYiRxhnneCpF9WByvo9Ky8e0VYWmihzwx5eTPNjkHibfKuCs+7LPFB2csk1u1+Wpc83PYBJ9vGJY6WSkRwjZ7A/zvQeMB4GrXLfUwf5/1SIklOo2hJ/ubEBWpcC/TJ0lEvAG33mvvk0piF3awJhxC5/8VC//xJSwgOFu+XAkn5q2tpBXFWl7D4ZEGw09+QRdur+WlvnNTfKP+B3R+hrrmyh77wLfmhSDrV+bRrQxaUfxhp6+rDn6W2Ql3M05vtJ2xQ7sfS15TlJ4kcDO/FWaTIYJceI4ElLKfU4jaiGqH+O4x2tOn+I2DSxeROj/xJ4h5NQw9XuNEre+rpptoIyAeCmscoXi8izlzsg0a+y9UBy9cvXYSh5DjpiEtZb69VpOmfVpwVdq/Q6yexOe9hANweZ8P2RSJptcqju4gfkqmpvyn2UzQ7J2KuyzY5glg38nglVNOnvTinRydgvcLFmxnjmP4WZh00rj7GbP4mdBQqKSgz5zsFA531l+aKhzqAQArHWEF3bTDWhcqRnb7VukG89Z96+mmlJdFslTcp5aLoEJ4SWICFltURKsHNwOQy1GiAVWJMPBbGfWpqTTmLaRlBqVQIThT0kENz2oycP/EJHXwt54xdtNkV7q511S/UOPAXmlh9hQSHSSeMzbcrMdSq6EFbmQiXZWdxpXT8Bj8jxp14EbVyN44i7+enbAEXkH6ko7gsJKqNdO/RVHhKHpQ06Yk0FPRI+HlWpyBpTTEyyhZq48Gxy5UhcRMK82JZIRIqzqD/AwR2YzGtHffIQWR9SxL/aLzO4hEABFjl3vRux2HaNPjYe0x8PVD9xF/9A4dMMFctdQFKZj9OsEy7zCLlREvaLqRSbrqZ/XWyBkp+SlRN6eQRW+VxhfYcWG8hYwiSC2zd79M5Lv7Gsl30ntND9BXhn6bkaFOcYoYdU2fPafsV893UEbjIX1NLektV+tc7tJKcm5COaOkNnHtyC4Y+Zfys6wplSqY9otg73ohIBWLOvEOhVJOAqaYmPOBk+tdVSdv/5/ZnApons42Igxhd5ZBzfDCfDA15tuIIETl+/CNqVAsYDD90OSwJMPExm/wGDOlVwCXivmyOIbDm97iUJj88HoVY6FHIkk81Cfk7O6z5DAjR8Zg/Du6jzhzlyKFvpKB7EbJLwrpWn9lyfLr233j+BxUEn1mkWoPVG6gcrqNxNDmtfdhJ4zPFT1vcSDZd2+I4U2OMjkblUhYckk8nHzsrX8d637zwZoYwoDFdUf2kTwBcyvt3kCtu5E3IEO58Zf6oqh3a1bqg4JLIIeXBHSixvilMiqRFZpq/C/FbuwUvLj+bJWtNddCAe0w3Wvzywa1byhB7UlQJvAc2AQXTSlaFJxisCbiePEkyWdcJSTogCN7AxKx7CV8So9lBGV7EMuW5dCzuhW1V48mnnw+wp30lsb93d12x2UXfP3CeK08tmh4DK1c8X1JZIvAXzuAhV/MOyx3PuQVPXfTHiKpAleaogwj4Y8ua44xcB/hs2tdZAJzQITgCjhWWlHJShYDKNqvqu/LfXoJfw6daBPN9v5Bx4MS/Cw59818ibV3d6HHr5VxBV5fBkh3fXIs6FIUTGHdDTq2kd0vvts5KYidoTMoTrC/KQWSVhNsRJdnOCqkHa119Z4ir3ajtcNL7yddkoB5cMPY6ZtL3EJr9SOGXFpuY3RDTwc1JcASm+2I8EeeCKyx3ztxLKPwGreId+qZEBdKd7KBpbwXp+8q4z+kfsYTKaM7XCQL2GBzXVD4ZoCelF2AhDA6n3zyVIipjB6TiLr/FengikaZke/BTCZjkAWUOaza99jqnjZiKVoZuLfB/RXMqwcZy/G0j2+Cu2NWsyZbJZedoHZJSm6cGsyVtMk+rwJYGEMUEpoke0ZAtwD5Iwn80GG+UNj26DTg3uKb9JavuP+rNYTX+ZuG4nzpVVA8EutWVWUat6FcYHnQggQgi9rJU6qs3zoOmJam+cloUqJiJ2CR6Vz7d5u8mpjJk0+HlnxJya73cvWKVyt1zK1HbOIZTvY60Xj7nlH01fsOnyLEzgkZFV9LyDXcUA6jkKxXdDYM35w47ObkaDOx3xw5O/HCHAMai/zvbIA32QRZ8KbtOIBLu9fS8U5GkmwhguMhlxjbMNnn/pEITVZiwnIGa91+KbAWvm+6zllKAbN06IxiODwau5iD2TFbOY51WjcON6gSc5JP8jkfhTcmDx1IzUeEsdhtiVwQQpibShGUSMJ84ce2f6p5cTiXhglm+LuBVNZ2Vn3ypNOjWO3jUcETklVm1efpoAbMaVvToJqX5MvWHbZlxrArlS8le2Q8MiB5emG7Rseb5PTtPvBBgdqXWmemYqTYORMoQ39YdB37kX2JC/9cyFd2qKROlXFcdUzluIBxC7PcFWlWeATFWtCKZCsfec42jIhh6/fxCvDKVDeIQNP+I6/egilN/tc5GDPhNm+zhLerVV420ZA1AuGRCCZHvlQ1MwPxwXsdCDbGzBSCPDn2SNocY9OWqCg47cMEuGnzKU4zpNnaIT+NlFh3Dlumgxx5nXI/U0pPuxGN6iUgkG8pbqpa4cu3EbGr8xguH0k91g0kdjkvetloa3mtEm8U/vfX8JPdQ3CxhKc6H6pjWe9UQpt/wkSqc3FvzBeDWNQ6IS0m45ZXHRymutrkeh2GS5+jGAPMmmpNG2R6B9peFJ7Z2FkDemum4BZlYTuUh9ZeIPBLIym+weUbLsuRyHCij/NswR+8oSv6smyFtT/B7zXgPM94Y9XM/sUnNshppXNmzdz1VF/WbZ+2Lq/iHNrqJUqP6lEZ9uq7dSyh+zWw2Dqsl9lSWkvmzvMWW11E3PXcl8LC+TmqFTS6+gmO0HUrDM3zHNRrgF2ORBMHcN9KeFotQaY0e3Zn+e4P9OFtmMlE2gQQl3GkoUegsRZeybwA51UPX6ctuZZ1cHJjTDFokoIFF1yzqPEfvTsvuklhC6YHF5SUPyOSKgw6pr2mMJHSXLyo5RIhPJBh3e7GO7Be5kWlJoXXkLxBHEzFpBvPa8augDBmGqqrRAHNg7osBcm22YC1crMFKk8JJEkowUbAei4UBLkAFBSvfRN9F1ShW9gqBYnKqOd7BNnS3BxbLpfXA97/RxnAmyBwvb4ApdKF6kKSgdC7DTOTH8wIGUnwhEQgVUbqL2caC+9B3IaAdKIVfizKrCHa0GOX3DNxuK84/Umq7H0lR0M4J9hajcckmooFqk/k4JVryN1MRmqZYh/I7WpWwR+tXY373shi578P25o+MsIw7edw96zILZkbT6o1fp5Yt0WTR7bx54IcfHqDODZDnJiNyFLC43eHZA4Qwu+ZJ/IobnDIW751UHmeICyPVmd2c6Pn+90TlUdrV0iHHNloZEBSwjsu2M4wsFPv/S0yL68vPYwIGU/XeLDwXhBZoddrlzpc6KM9Qxt0IROJK1tVSSkRfW5GEvw5VfTN1c0anJuWy/yFVshake5kI9VpNXScFHL3DKBOLghCK0mvJNI0ce2y8Ub7eYJ+BpwUGRSc4WJBcODJS5jdjSr26EjltYGqocQBuusbnAM0VATshx16GgaoRvg6cczjBzONzGyYtjYECQunRu4tshoJ52kDTMHnZXg8tjdI3VqqrUBygOO4CyyfVRXF9vDPuluwKYGmwvH2QU4RwFwbIkakngQgtmHU0WaL5OZy0YnPoU3tsf3WgACWJZXe7Q87utLDKSfVpsv1HuRI/Evq+hL/HHS7iYOdThTy/UqjY4U8EsJojpYu5h5xL03Gg+21ipAhsulna9yQugPl9vLC36IupROz519eWMKgeK5ANEwwce/eVIW3BWwlH+QGSVnCtnR1pacKOjijOejL7vEqAcTBO1EcK0RHd4zysts4lT1FqdNGmK7NYJTqwJbBDXQGQMWXJqEuJNBJSh/DNSy6hdltqC2thR66m9jtj0MXDqcDxDAr+qCO6lIupzqxaEoOEwEjV+Aq1ycNV1ac50v9Sdusb3juA5wVfV802Ij5NfG5m5O3oV2aKMm6qxcnDN0xGinanAS++tNiraiydiip4m1vHnvqlbkX8GKyKlxoVLfqdWHF0dqyI7w/2Z0Db0jhaepHPH9HWIbpA1E92C19boXqqwebE3xAJ3/PxxMcO51+p7YtTB3bUVCbdxNvaPVexGCx+k7SGXtVVjZaqL4O5LQ+idNcMcA/Tt7lDj3m425W/+dPe4zOKBsfyTGzn72wcy4jDrrZpxQyyqdAG87MhZeLlqG0NrFEOp6uO7QBaS8KHQBS6APVNJ7mSRF+TjhkYKdXHl7OzSi6fzvraFCtGjRt0PR72vRlLgKhLYTOLyo0Y0mxnBH/n9flE2ZhGUoYC9HwQ0MqebcEk/Y7H6DFZhSFzn4Baj25g1nZkvnrv7OwjpEHralBcTkZ92QyoxBnFsNiCxf0jBd9K5IexLPXquI4qRb5v0KtRtNYOaW6RHY4n6NF9NnWXomctPhAWBnI9P6EhUvcUh3nxXEsHBzp7CdN2sLm4h3ym0Zbos0h0fJ7Szf2MT34wYwxUv+e3kFAm9bSjWwt7yfPD6var/jndoEOxlrPXpjhBTDT4N5p6CP7IhtysxM/ZI76MbZmlofNoHhfUH0xshGVAk9Dk8uckHvzExCtRsHPuEvWRJnWwvwKssLbN0eE2xr3c8qsEQU+BsW+JNy0xiKHDzAEXu3rTaeTO8LpKzzcf2KxCIGSMwFFeb9LOI1xja5hqQ74GlVnbpl3YrZuSMx2BuTk+BLRCZXrVvmHoA86IrRbjGYgMy+zCjrafuqOuiUaySC+1VIbZ9RZpWvlQZMDGECwH4tpijQPSO7ZzIASXuYmMny/6F7MWv1T9Qa5ZM1aPZdn2XVe0Kr1r5gkAzjH0gjLpGlXWVr7GV4Vf4F3LbDIaJjpZlUbTrfL9gbkvHogAqJAyrdD3Lrx+EY0SBZxvZO+p4fb/Cab1OFrHreAIRikSUFufT5EzFggfrRVgdCliiGPuF9AlLqfCRbyzbVQjbBW8Qqcx2ecyvYyv4c7dtU+KI7m8S5rS69cTqc8jhuHiS4EtvaKx/ZQ4Or1HC/6RnoYGRt5348FXXVfCELK25D3UUcreE6XzJNUzE8ZscxHRLhzPEjURKIkM8RTxi6RwfvuQxyWefy2qvTiKDKglplI8UuHlaqlm37dpnD7CRvNDJow8r6KXJ09YBgfBN+zWRXpFC1AqJUSRYWivTjw78ZuKtuYXQt53J6hV+2oTfZGr7+TotBXdS1aB7cVjOCcYWcbX4Xc/Oifmaywth2niCM2SF/O4r8mNcE/bWVSCXsz/MsqTiv984+Y5DFgxnkMjlXqiAxVUbxGv02WVViqtXKNwwA1GkIdo1tzAtSK+FNh6bemUTfKwJzLiYvYn3wDtoG3qGZMLN+UH73mk5ZDDiu6VeyIpMdJNxe97YdwZ97e/G9rayVkejdNOi82l53OR6FLyGvXRRx6kM31wSrslV4jeYTSuJlwhdcqT3gkRLLtRopkI0oKpG0/IhkKkF98qcwWlDd+X5SBN7rtRoj294g++gFCOlEZvDUEWx0ymXOKntg6PhG3iFvhrpchIoSRxCIniAwmlPZpJ9ZGHMc17XZ3qViCpRUQoqPTsE+F7EfUHTDVSEozc15Z5kXeDrhwRbwn6T7aelA36Yt/hiCP3GuUkHFyPc+YRFzrqyI/IuO4aPre9ddjOWBestXvwjCv0TH3yRIPhZojGT3jdI8fmygbMfablYMnzkp9ne9OA7HteLE3RGXh0TMQjGyoHRJJgMDCgB85CuMyLPTc3x2qXYR87rFs8RfJSgynchLxR15lGZRG5CakAH77wr09FOl6/XTtmB/AkFpiXEtYPUF6LngzOllRRVWwLTFcxD3kb6eTJSXgJXyQlFK4hJBMLx4NhvaIHG+ED9DlaT9P09987FmRl2/LazSGPWuyKZmVrJWwdaaMGAouOPz0TmAXNyPdOcIQD6DFGrO2lLFPWctOCjmol5JV32X95UzoE1ors5baWS+Y7v8IVC5sm5e/LtsSY2rCzrM2k4xtJrpIoVUr+rz+uf6M1gFTrO9A74Oix10KA+pSxhCGN+x1w+2+pUVVywZYSQ5Gkg+0lOuje+QN/QwqAWxLGFVoOYrktZuO4FQfXOTvrKKtREvLsC7ANcSAIlZhH2kiDhkOMWManbglfRJclFrt+jXM5PyoGKqNdkO/mjHIlf0gHpU4nBdPBMK3OkCTM/wgVtVXcVs5LT/nPPlUo0ryXAlELMm6qFWnVyqBkEhYTSEI6YSmYor8M4dBQdXyHcAQ9ECli+hUlJWHjuXFslLKlMIYgT7xPhSUWArzWfDfJTqV5PaPtOyvbrQArISB0hPXvzGf4HL/SdH6O4jmB9rgvYasclPw1GqiyqYc7Ej+vZUFN1lZFNwtS4iMCl1pUPk3sqZGIcgHNqsCIUkcrq21rUXNB7jy/kBqUdA2TKbKTzzBItQQ5OKdfGeavKmZ45qRNpnYbBqYg3dElI1SqtDhkHtTO3StBjJcgutRIdTP3H2TeJtJfwyKsKmTcILlX78AKZxJ3VFKXXNl7hokd7XnUyxydPFyR71yaNZGL9t8urBQz6W21CO1ijx2LikfVhwZ+7OJhdp/JdfDwrMX4FaMyiqjc3GlpUvpeojmXU335fEMfZqEEV3zh4s8dS0D1kOyNSejSSN59oWJf9Xqo+yMUP8/E0ml5PLiWDNxhRlT0hcjFFp8ztsi0DXXFMm8dQItJ7sWc6OOgOVpnmWIXBwLJFGrLmfRWqmxHq9vtPPCfG8jzgCpeXcww9VBPUca8KO2y9u1bRDR5SoXjV53UrvdZ4X903i2IG+2Fa6tR0yBWR8O4QPUiGfxwRvJfL6eKyrqsMFp9+kHn3JWx1n3g+QvJsOmRAaUt6/AO832NA7Cl7UJP259nWWreY5ddLc2I7p5H0SAFPecjWVnFXFYnEiTJOBEJxAlXmKtaSfjvxiMODDCO2VmqktgzCx9aUZlprIz3Unk7xOfmhIOvsXm77fpTOyhskiUxTVEg3ztAc6e83F2BB+G3qCcm40jr+qWwNHEUoiVwN+y33W0cQ535wF265M2ny5j8LlCzrRrq16aXqI8/FfwoaDTnTcgt0BVb/iK/BMcDIGLekRa+6UNcZK4t2zZdbq77e0Ld4vUsSgWKBsCMJTo8xQwHnrliyBjfYxY9KDCjVW5r+Sv8JCB+KGovxseWFpkr3HHgYnogQssjSo/ZtWTvbNEm8AU1KzCuyFCTJK41kNWraOtHehpiKEa6423Xt4bZMtZrRdzR1LVWnY5Siqupk/HLtCWpSLnFk8YqG9JGSuFPEh8ZwUIQffCBn7BjLYYo+yV/2z5is8b8D8wxusX7CL0hEHmF0KqSkowuNif8mlj6adZ612EATX40wZi0doFd+ApKAyjhtbf58oFJOjIbMYtayMa36BCboQD6bIrBFO1uuAGqFX2y2cq9Sf0eJpX8Kmkz6NYrMmDI6NLFIeb7zZVmsiBop25CJ05+dJjRq91q9oenINTogtzBOeT9rDZe4G543d5UGYbFFDg+9NAQuM8Ht+1XQ8J2AV5zt6rzTRpgrH6NaZiFoV93Z8yOVDZFJCPMIXKqLccf/638wZFklBo3gCHD2gT/Z4JpQEE0tZZw6z9lAv2KxAbKZoFXP8+6SjnztmdRIS/L4KFY2Kui4sPmQD3T3yIDPJajPNvxYo8amGiTTIsVzi3Ixe123XrBzJLTmIZYcYRgx2eTkLN8iW4BlK2tLK8QSiL2OwO5prOTNlwZYOsyRhXY3ZKwOKrCck3mIMs/7ZCI4kVcDcDDbhXN1bvIQ/HOI0PxU/E9WhmWnxThaEPRHgpaxzltFpJQIqQswGqMBCkqMcH13h8jeRkipffIErKMyd/5cKQSdCAEfCqbEOMC4uPGkCvkTpuIh5bLtFoJ8H35pR7QjgXlLS0u7I8lH0nvDfkTW/RoiAKfMSImqS5lTL9/DNKFWee6bSJNM1zlsZe3TNB69JTbDsM7DcdNhwPrcrXZY3XRhiE+LKDtq/1j9VkCN7a6L92AIxGs5pTBNzfEwVGbNuWTSj3eIDAFz8SUe6SQNRJjIvj5po35GuMC557g1gwbR6aIpkn6yR7aXvKQ4KMsX2/lUNXR1Eq2xQEL/b/o1CmLkGcqkFVgdMXj+s9n4QXaKrzdddvBOfk+x7uyu2qZI3j/plaN7slADjGdWypDjN+QEQzSC8YKtCJA7q2YkLIbDC/3FecbeEdRZUhkqwl4d/VrWW+LffHrIjL83wyqIJ2GZBl+ru4qhbudQLeAvuXfavtq9yJXvDPQZ4Ry9z5e1V/GVMbxh5Ym/aPRFiEhdXTyq34iB7i1Crkjds4jqls+bkhH5KS8tq3EhcnFa1kdNjnkABeD7ptl2q5/EjOfApOoLZ59WOZ3xfMV4x66LOrh37YDSwsqHPTw/YhOF4TG/Cwv35ItueVPd7PIEt5SD/1pxwDKBeSaTngr50XSApfnVpK1RLMQcxQsWp6fqEMKqJbD6XvLllrhgfzO2OqLx+MtIVVMqT9FYmBd2Aamjc9Sc9XxOXmGC7ubHkFE27col/llk+ukZxkfj7kUl6sZNUBm8Cc9cW+zRUWvp4dsttwVV5IydTtalWOfXYyq0rWYrBMHi62uYOFQjDwz0rNAqQ8/NUvp+uYFhSZoEOa9eLrGE/ibMaQLwMc7pNeFtZ6563hhiV6kxSHUFru3W8AYId/OBoKVwKta0VilL9q1pLuSDVg8VIxHVzTmS7wytIbA1HG6UmtPFaTN4chXsXh/nmj5UYLlkLzi++/FLacU7qSsr7JDI7HCVKe88u2q682zujvcIT+QB8X4fImAzHmVCsXY2GA9BZwfsS34EUgBaLReCE8223w5vzdPhx8cw6Len3NM2eBrs+aNhoZsizQhWZYawvabDiZ7vGMVTjVY5vQXdRJ+1Wa2m2hoEX/X4MAaJDQWmS1o6PLxM2fmqCsrXxNeymVqMPg2a4KUdeAvspUmVl5QmI4hVq8DEi5+nE0Xsp6l+QLsMNUPQhxNSQ/thVrzPdCYySfzlepknfayTY04C47J7Nm9Ygob+awwOH9Xq5vN6ytxohV/Mfrr0xPu2sbmzhLPmGryCMxc0ZulIJtr21PunrDkCMNr1R48i3MDoxgP3rqk1XLBHjdjU91O+RcYvu35Fbswrh2GbyF9GThTXh8rI2POFQwZfT2pw0DJD13l2A46JeehhhRELyi6SFs/4fzrrmRreixOXK9lluvnYALkIx1ychAV3qpG69hC/vAx0E0iN/uz7TtMa4oYqQuYC+ym5CWG2kA1mf7djceX0MBwv+Hmb+uicezim54Fq2h4E6SKu/WKwNc+BSp0At/z2iIpOkwKtvI6uMamk41WxkxY+EpXC2/vD64SIR09L79cZosaRUZ8jEDLrOplyNQJyEBdhhJ5UK802etg37ER31lMP8314ocfQFGhHhuXEaBb+bhPiEqwi++51UiZqecLRt82EZPd7eAulBTCEvEmC4qnG9Bcm1H3YwAyldOiTh88YUeopqrmXy94t1c/tVh0Tc3begR43DHk6oroivV2Bo82mZoBIE+MUK4cCwCf5zsbpuzUPBD40bKHAt1HvTLnyjKWiIvuRYk0CcpuNO3kLACPjZ/4kDe0IJ3gNR8KDBfcirWIDt2+OG6fEdDLs2b1xWVsykdX06JNP1BfNa9HMj5cobcYb1fAJT3cXl2CWQlM7llwVkkqtnjvqEVT9cS28AMALtDfny9DSbXLhGpVJENZyCNnFVhh2p4mn8afcx5SrqZtoNeNG0C/B9XZa83cnfjfTAgFdV0RVvQMPqYETOO6nV+crCb4t7F4LBMe1Vg8DBiVpyI6DngsywkKXDRDXTO7l/ZRPMO+UNnspPrBEEg404MzDJeR6eyCgton7F6SPtziBoJWe9LeGWnNJS+eSfmaUCJfn46jiaezP98xV2ZScy3lxCwSHLDy4klzFWYTXv/ZEFATMoxsg8u0Imk0zf2jOBl0NWNbEDuxIoJ3+gGLSyv5cvFKtQxAmCVvvZRjksDSeEP3J53OZuxgNu5qaQOBuIKnmbtgi2oAPXbq5dW8nGvEIpXVTRKZxjXn9eZggIqd95a5YlG8LsxHvcJeB+8ZTelYAEj/XpabFOe0shxGLUYtPsdE3kGxpPLhoIhhT3tNVq2EhQe2eHFEsxzlxNOk38pRm62g5OduNLPhxhndrW3opg+80wv2l+by6Bhi/sN3J24XnnjcRy2PqpdEE2+OHEuy2lr6+PLP5E5cBtaFXixZ6pHQARuKJlmEA/RmTMXBHBIlN7vGb5Y8nJc3t7Nd3vv4aetwvOQnkc+Gi0cOII+kldu/RrJZXLNJqsHnyQLQhXNkWUcscaf4T0VEausa1lFR5LLzYzFKSrlvms1+R56E1iayTZE5gFqxcKOoiEHQMopUibofysI6NztjmzWqexfehyNGqCaR8lMZepy0j2jQPFc9lkwiTHCQSFu1WQ6Vya+oM47FdKu9+eaNLyk7YiXFwsO7mj4YcfCeEEgRFM7O2DpypUT6trxEzH5gHThQqlhj2v5volq8a565Qb4R3MvWF+lb5YSL45B0DKXJk91l6/Tspl0Xpiwez/gKBFDSvrNfCQYIuonQlQ7G8J1SIlg3eoplZlVSURT5ve0ExsvBqmYpBHgc8oa2pCuFkbXhkPe0yBSxMADyHpQzA1DaA8FLQO3dbwXHVJr8Rh95GcWOUOZMcqsaIAcOf4BgD+5vi6WEHtkhoof9L7eX1xrL0jlsPrYlvPqZ4oo1NPDFrb1kE3VhmHC4Vz/sYwpwFBZ5zWuMpnvKAqaotZBYMN87meAbpRidOZphkBd/+puDZ4xnGIh2goQs4RTBpi37gWcSAybMsslDmg2hecS1dysAP522a/SHhrBeITKip+z1O+kRd+kgyqU3gwhgS+kmu+F0/vU03EJzkPdsVkIwx5OkYXtZChFy8g/q2XJhluPqK/WIUp7aIj+F9r/0Ey5JyU5uN48qDnHJCjwzKoijOGZnqqZu5SxjzOd6JbqI39Kdz8Byqz5PJv0YPTNXhFaMDsF8rfc/u4TgGHj0RKfqtReu8U/ZQt7Mr1zY0cG3NbwsXG27RjBfRCC3jVI2zPfB3keWCgBoaHhIxCZmUKNYJDMfsYu2q+Xn2whtyMuhLyu02J7/Qq7HL92xCh0oEYuExKtdfKnhmGD7Fi9SaJFgV3CyFw2HORNCxGWsWym4ha/arEAjmRxqvnV6VP4MFBlAuXHTOEJ/Z695DAMHtLDU7SVeGVClo7jrChtQd6CIHcp/FNpwGOhWfmGopRBCvFTWqZz205wXwxjdN2BmYrc5UfYe3VhcgFGUAE/VZgObcg4hefuIsklorjpUbKaNr+LQ7ezxL0FDx2Y/aV1fyUPEPsf7QDV7QmgdWks4GOFSzSD9N+AGUnS3IFaJLqKioSX40BSMuxZgL/hs8q/paBXUL8ISp64FkjlYda6STx5x+K9QqHkpEyiahACUU2hdMoU2AO1kbAUlnyDXkgSdhS5V2upZeXwJoDNIwHCQ3k5mO2WNQ3LN/M75d+wlwhjGN37nrX53ZIqBzWou6U0CR77azbzQLDF6GsysIwE1J8UOUY7G91N5KeCVG8FRhRSc6x15j+/zle3eTnoy3BbQ3n//ibeQs3wKs2bs9xVD0zxFizr1mtepi4JTCaSixty5mqs07fBk4OwcGYN9jV7oKE6HJt3Xa+p6NCpsy7vjIxWX7bb8vaFNqaHQEN6QOCFDeoKQA76G+JO3EqULZJ8Nc1b2shnwtROpPgcKTy57qbz64zFVAfZSCdHakWjF1RaPeo7deVaQmKR4cr5Gqz+X9jGF6s89DBw3KQusUhGzBmKJeD6cAkLcH5kVR3dSVhc4nRO0i+xhBet9EkU/6aYKIeRnvl/hNcX8Mut4pubDAiYrBM3W0lRN8GX32zhPkbaWy/QDk73j1rIX7HO8W786Wf0vXDKdasvZFmo42JxOGC1CjDBxNQEWLpijnGmBldXd20wHRkZwR/UoaHuda9rkNT8ULz2cXLKuydqiR/DmDdgQu5qryi2DscXjz9aqXUZjk4vqnjUZjqZ8Oz30d1nCf1ddvvCb8QjBjPxT61RXXdNZiQpENx5ebaCAEryvEXkMfROpgNY51Zx7l4VW91wHv04s/xi0HnmA5HbA1hINmr5PUWndICyJO5NkVwOuh+Y29CigN+Pjg3DRPZ999b1uzPKJ3OKxP5AJLt9aM+NZDySP3rLMse6tx6kpuo2cDb0B+qtOlPex/VH8YEVD+YQ2SgvD0MymidP9zng6wQmn2/h5+lzvYp4X1VIE96yOGS81qY0TOVl8YnExWuKRLEFJs6pLtAklO99Ep/Ke0JRIPg1CenIqLH3spruM/bxXaWYf1LPXbTF2acRXvbVvy+OpWpkZq+eIoYJj31jnHOUr4PsZY79ah/6peRA48TRFPRXRfsA4yJXd27M7/iR2uol3qHS3SpQLQRcP+rKFXs26ouh94Css9iZDUfIEAhuYKtnkm07qDvfoDyh8VNtdXk45aB2k0k+UHKg2TlqJd5cMuLyFbZkbMw+lCmS3OXFEN6amw8dWUCwaWDpvs3vVe3THMXApPf/ISftMZYDf5UkpwRH8nYwRjzVcjeBnRRPHqWcOHRPLWYW3fW/+mgEnpB8h+wr7wFDzqon57xRn3SL9iVye1w57Cx0Dcv1X1CYtTffOLKOb76s3Eg8Gmsp7LQ/Uowyj9k0e5Hmsxymh795TmuV9ZkA+nZioeYUIeOmTcoYNMpl21aTK5GT84BQH01Jnfe9a1+fBDB6UDAu+mKfYrMAE+Y08m+tcL+xUFF2Dwpc+5KJ0DhWFG67vvUvpm62gEZz2gGWLZ9O4ycLra+Eim1oP0YAoIkvg1ICUh3gE5FcHKrxieOo3nuhl6NRB85U509dQ2lXqzzyIkdgzWPmJ/jv9YTH4MKBcJLp68m5iEKUg5a2RdMfpK1gHPMbE39kE2hieKkQmgAI662lpkvIbrJsPhvdpnK6GYuXV4iWfWbf+rY77mUguM7WH6qxEB7g5sRi9Y1mX1xay49Lkxjm00qwNm7fpCoP3WslWLbXTdQHrB3fMW1aSqVPvhxoliOennCJrUwMy+HR89yh72gi15dnZB61T/WCWh6ILQGySmELFDBpzJrzYI/RaszBpS/FysH+ykC2o7oovt8qn2k7visqy+5JOcaMvRENW0BzCsSTuenkbmoeZKgAfdeyXZYNA1MDP0Iuuc26KEVjijOybjgSSAJ3O20FIQHw3XOvpIezuHFd2YzS8i9eMax42lpEmfCXrtGwhwdr+GPj3AJhh98jIbR7rNqAlO/1CYapO6ot3plx2LZlOsCY8YzdSXdDle7Ej4JZCwelu7PCOn0h4igIrPXXwl79M6JfM9ERG19R5yuKkuhJXgxzKf7Zd8Cfj8tq7DQxGbYR969T4NyN26jfLWjZ3cOxx/DTLrXDzj3eAY2znbu7rHqmLqEk9oupJqG3fEVtRxpUQ6GA/4+MiOoN3bZG3a2Bb6xWdrXmJsGJggemLfZ5b/Lxst5NIc1iz/Q7j+KWdmBeMUaGpQqwqJVyEVFIQkw8s7BnLid1tNxUcHhu1OzbAAzLFKQZ1k703N3cHvY26CiRuBE/21b/l1T1D9oAi8BzR7molnJ933c9apHKUWDBXeP977hDVtt4V2oEd28JeHVd5OQ/T6N2LJEa8IuhDQ+frppYFj+NZqQl5jfdR5DMikhc0LVkkXCLvIr5Ymsd8GH/1k1elyftgURrMfKMtBUkYoigA6uFD1ntYsyBKxppAV6dFwL7U+e1bRA62Bk4Kp6x4gGtb1JA9btP57esohcGYYO1BpA08+JwgzZGMeeKv61oHxVv4ji4lgjmPH7hqEocwWqRCRYsQNasv5wt5mmSwICv4j2XXvus9Bc2uYhmwYRCbgnSKs+dZJuwDSD/7+mWJ5M/VJvt0iwYi5YH2sPyZc5XbJSuTka7pV2LwxXqrQcEs7x7p2FPSO6AYEAzBJZ3kP+WLXeuF+/e1jVPWzzfGiIP6RSpru0ZvSKIcaJOTlI1NpFNLT9LowhgiyI92Ll8SjqXnyMnk86LUDyD9IUy145T2G6srQfVhMZK9lrsyeoR0gQSEB9dmCeO475ECIjjLyMFG6JkPqFbx7lYRtNcVru4oCSzBofzw9GSay/aGdiQHedzVKYA07driJ0k+z5/y7esu3wSIMX+NnFz9W5rgvZuvOOATukb/ISvaMsACQMyMHlIpGpGUiW2WdTFenwwNv+FHIR8SrWgRWh2oOk3T1iVFMHlmf145nwYb8WrkmeSl7ZRy/xe0pSENkqzXsHs+wpN65mE1Z+Lwr3ypTrV6N7qcLnRRNPh7nI0OtYTwL8NM5v2QjxojzK/pSVvk1haQ9/zwUTA8DAPQRAaf0ooCr4cf3Nu6Ras/nFKTbjtSmJmZr6IazMVFYg43FmtCglIgwN9SEfIJg2aBtnO5EmdjCxG0zAizdU9b33QF+yugFBTk09umSW0XNS1ivM6+DY/fng3Pd/TxWDcf7Brtn0ibUJj7qfqXD5u2pHs/sDs8LU0Dg3dF6Y4G1iX0Y3owveuuij21grdDgT+OvP0gJj7vY98jyYhdAdD2GnOcVRHp/NoSYCuWsGCecBY4NWenPUmIBkfOMmy4CyudxDTkBCO9ZA6vvtnrxqCMSCLBwMBj0iuXGHgIZ37WrPuTI6sSoRbtocnMm13tZitthXzVfAH8Rd+Mi7LAAsJmP1ggo5ICQKf+feWI1RhmACsitwiBqswZTQwF00lLj+iBz2foRyrlzqSB47hLz3rTjPc2WfRZ+nV4uE3sFoHnnxyjYrnRipcTS0JrEuNgkfIDJxOt18ncEkS2u5BOMi3dN6c7es709mfY8RkGkyU0ZsX/Tyr0FThGlkPIO1cLDz3aINfu+fGrjYG7ydKSuTFaB8BIUdM8sN1y9hQZECnXRpGSqC2bprYjbzZymNnVDVuq91uooFqRZyLgtFANEYI5qqVeLI6gJThWE4w7HOuAOl27XoUfQZQswvrDycBPQmUEnPpajd9k1pVGPnfpKrRbA/nysDW4i2UA9BPXgZkP6aA15EqRK/vQo5zRz+ay+jFfF7azt/b4C8Qr0EsbF9YbdGqO5in7JSkYo52MJ7J0LgbCHR0BO7QUdqwMvxj6IuoMBctAgQChr2p0Xog9tw8DeXnxv/h84T5DxtH20J2zgZTJHnkjn7zvAyQIoFPWKaahkOhZV32yEjDsCwEp0J1QfPTCaxlD+rzvdpWdpFJ8qG4yjX5CU/7JWRcIp15tlPIkk6om6HMqWb+PzEWXeE79TZmlI7W2GM38RPYgrH9oyFDp229O+OATMqIbyXgUlpWQ/0RK6S46w9WPY284p57QBDOdmdqOi+PqD1VTus7j8RayROzc0r9n8doSm9aAcc7DH1dz5SaaeQgDdUzl7Ahl7b6hqvc+XrMG4mNggtT6oB9zAVSZM84Bwc5xmikY79TLFWC8CDtUHFubej8ut7vR4LHb4kOAdxJZCK17FGNuVCeKVA/PsvdY45/W9rJ1rmg7oaOaNvUIu9Zkp6AcWALK9nU3H8FTM3VgUrTsc0GumoIomsAKA/lf2S38o4Q5kdXZ1bAZ6FUwi46LEmapbpTjemed90pU4p9moIXdFB889Th1/wNQExfPrTYcGLflGy78PGcUjBuUnxhIGL/79GV9Ou844yEzjc8RgdMOJdr5BPHF2XlhqlOQ5myo5HDT9+hBQj2LvHvMawGkGgztdGAMV87khQ+GgksvHCKhA59si8fYric6T/qGfs6AkxXNOjAEgWXcdFaz6ePkJQhwxNZ3bSQQdN9HsMsGI8xGhB8x5/lEg/zFJROaFjtDSc+tsXnTIsYEO1BbFtS3N3FkTbUz4KRbwq0G0KcvzR2Ms/gN0mcDMMlOxTsS6bRE0OtO10qhkSYZRxXBbGbj+V1axmJSf58WbH3mLywV2ZyppO+XgKLQ1wmjGuyDToojgHiuRc1V70J/Qe0xUfjXN8UZcJJyrhwgY+lzHud5RXOJotnK7IGMsSeRnHJFoNmuyyjD02ArkxQ73syPT2t9C1DEkTwp1n2nWDvcH3/hC3GfPHmcxkK0NatmPvJVP5CFcbEKvmZqYbCn1b6xCBALJO8uUiqweR/hPQ/Lv+/9wdONH1FwCKFx7lFngoAurkGefIiERocBQd6+R3OpbCVHExXxe5hfHimEeUbtNLUQZx4uDcNpXUe6HB40IMoHEMfXpeTgVhhcsqZlapfIOVrv7f3mDh85SHKFR4aVKqK5RRs3J2+JnxhjjQumJ9yQ8Fgm/g7FC7tvAB+UxBRxRDb7KzGSJTUj1RnpA/wq5i6yxkZqpv6xY3ZkFNL13aVlhQ45vfiJC45KwrXwKfp+ULToYmbE2bJVaWCU+wDOFMOpZqMJT2zlk6mRTL4z3q0FGHlScouG9yZvs28JR4O+lqUhTH4nGarHJXqUWmInQ3QjVVdqV2pYwkJLrKr6X/b5zETKYNxIouCEpvksMoNYUJwg5xdrAC3AUhHTQLGW46mkHhW6ye7wqHmGotCtdOaZUCFAYJa54mrho1OaqjAYUC45FDcK2MXy0YEbKhypIutsLT2LFBnK8ZXmiY1fDyWPUzGFwsVdiz47L3PnOd/oDToq4VshhYKWcR7EUk8gC1fxGOtjKWx6i0nVu90b0dIKrHkhouPXmag0sCNH+i1K2Q5Ay1NG81S9FCoCLQP90KXZKZsfWruiXAZaHZC478eT0qYY9qs6pG6P3PNytZb7nebjoOmLFSlQ0NCWtqAa6OX2vC76+V0hudZ3svwueuQAbzfH+b2urGMNmYDs5LspQEY+VmoAyS6xodHkqTs3ufNnJyTaxpfTPGq1Y9rCM6rOU7Az2MzDiZCx6ijHplBOqh77dpr/r81RqIat4dcyhnkXPNyERE1bR8+IIzFd5SNmaakUr2nzinZ4K9y8Kq2bfu4yNb2FEwVvSXVEoPRU9h4XdGtYyowiHKfYKC7zF/4xiuJTgB3cJVOmVfmSDPWD5mHQh/9/MgHetBdJQLH9PccTnLhrzAKk0f+pjTIvVp6Y/mTf1pRvWH7zfZi/11qT4aI2gkET7fQjkCVI2kxLZcwIDzjyMIjNHKri0T00L5tHy/Xs3zlk7fWyI4T2xyRPODvp/qHCPXsbfLmw4LPhUH/fiQ6p/FvU0y45O662ZqfWiOjzooBUTCg+4F944NZxj2yFTV84MkBPa2OkCFrBEgQpmjx1pKO3nxzYbWbElFoFmde8wP+TwHx+E3pItbtPOnIMmupupbAvepuuRtrjvytOm2DAmi/ayCU2gTsdpvVQ/nVr1GYEr5R539CiYNDQ5Vp08jAjjqmuO6SEUYMLnMxRihRrViWrKAbKYmZPUMu6Tp1hg5QnO11demzsW19c33QJHYysgijuDGBvtCd18zFsvMS2bk6Y4LPoGbH/iGzUAFkhsamewBhgIsaqKn06HxoJgGrN43OTbmMMHZmHQv1VB7r70Vv+bhntplOK9TiWgYkWSvr90zdaDQNUuE3sdtv8XtbNSSDlgiQI62Oc6FqSSYileLH6Q2fi9GBTwpeqrRht7TIFNdZEWMhk4mw9JDdpNXnxyJ8dvecQmHayCrpIGXy+l0cZxP9o+kptS8gc4I2SxxiroMRxDNy22+FXpK3di+eRe3ZbMcirgL5Vk4G8Ba0BRnls1Y0DHxhkr4cFoFT1rw2s2nC8IeDGbGOfPc6C+hJmrl5H/iMDeSOAzr1TKJC8NnMAvG+1fYPXJl32CDnDML2sjEs9oaPcPocLjzuMiW1HTE1yr/PVJkrPW6C4En07cfX9bTztfYzZFvLQKyGGoecLBqy52Yo3Os6P1pQfoLI+6ZiU4tbYLdJ3zU6/39HvdYckdotvqwFQwjy2ijBZRVD3+81ZnigEklzas6xUrnT9GibWp349XL5K+Ig2p8ZB+LGDinFs9wz474ZNMAJSJ3aNihwRF86XZlkIRGcnUc64965IkVhKuSw6vn+Fn4MJmPQEO65y3/wKpkuJRVfWzuxS+70rebFO+0ceEMCA18FXyCtJFvLvnRqd89JG3Z8vp/m00o4+SspFj1d+Pj6Z8bgfZ/+F57gA0+BC4hEglq1MIMy3U+oLJaDbXhASUW6zcVd4dSaU821zovug2MuUMlQS3LsgQKwrJUSvPRHSZwgBTSLhIA23GExtttOqmhNA+dBXIDwGQ4zOZ8DR7J3VaVa4zB3fZBwVWULifXqVPmjMLlylYNsrp1uTPJB8V4QrY5fYceg0nC0IKbvPKLTmpCSQi+FUDQuVsmGUWCeKEu+c7qIBcB1Wuf0J36Fs8h4bhlUSbzEYS3VLadas9jxQblfMlG22r1YTxfHUkeG1ShEFAP+OG36wiR74JSohTUscLHOz35M7k/83C82JdvOYjddHfNHHYNJWxlOP1F6ZR/dNI3JWJNOWzqKdO5Yw24B+p3+4raseFUvRlzkfJPdfCxmQuTdQnQ9ptoeB84nvRhCiSVszqoh+e4ei8MdUS4QUGYKgLuMAy4zwfY0hl2m5e11YG4zFckoVDblho51bvomI38fM4gYJZpCHE/U3mb3joepAoWrqEDRoBpSRnNX4KoJo/PWjFKyJhlvDkZtuL5cCu7AucaBHg1TRyxw/Goe+wwFLNdnn//1kfSxrgWkryFF+g/FZz+9Hw4JMD+Pa2Y5f9FuL8LIKlqNX+C7KSnJTsTgqwEotqzNwTVNHA5avJl8ZPPITSw7dYG8lSFVNaBG5paue14v84qWh0rBaOuY331eA4HJAt86nyyGOUJiNjk7hsvb1jqZCym5vBS0VOef7XyEfXHuOAN3ok0S9+R/SwUW3hrsIJNpKqWoYo0atR85QhmZdP97JHJeN3rAkqKFr5V01jkck7lxOWXiOSaT1Cp0CQmuwtJsGtMqMyaUxtf+EnwhWCSDnu5cYiyMHKlwPvlDVSQUbgxYN8vGLf3t3FjVKRxb0gArbncUCWHAL3a643ikf2x5U5/eaFleLpnClMss+0gmiln64pgeJxYgc1ycfBHCZou3zj4rMiecFomKxlxpu854vSf3QA2TQu4lh60NPTpIcU6iF7WR0RVXn6PLpbdS3gRMSQTDdarNZt39qI1T6Y/ibeSvF3Y2lJQftOIoL5f+pQCCuVbxRQAgPxHSpz/HIr1cVmA2z6xTl/KlEy3LtI4ll7tXwWp2PPyb5i4OKXcoQPoBjxopUlaafomQtjqp6Hr1uaBEgLS3G5Q3gKrVlnHwJDHTnBG77MBITaisLtjlubRDSBKYBOU0C0T2Q10ImubDPCg+31cMjt8BhbEj1hkoS+33+uYy2u14MbSwOC9DRGCbaKZJTdhNbnIcCqvlEZYJpyFsoED35R3VwdRyQtot0bSNSrJx9nXUdsFXTLAfTPHi/VaKCUFA5OTU1Ib0caxQ3otLs5cm7GgujbNKpLXxDqGfgHbQXQ6w5ZU1yhX/xd4U0iKMeIi8MxaLwDZ7vJB7SO7xwBuuovD9g9SCzffvTZwO7+OWfgrWqSjcEQcydEKTAYDY91CsLEJ3B50lYn3NXkDj4gLXF2k0Byg6i/Ey+wGrMzs/6Oz6gHaS0Z5nEbplaNBsk2ihKQFF0YCeD4nCaY2fwNMNQv4zpiJmDbq3SQkIcf0jFjVsPPBqkcQj+8k2w/qkyyYg10JgAhYfmDrpXlQuy0wcVP/Tq9SA7c00NwC2BJRnaSVH5lXddehAtQaEpZgRy/ZJapx0tnzCevleENNNuGF2geCmZNIoKM/NMH3OeTwW+cDPpWE6f4Ez0wPZubjsW2I0t1AittLFlzsdyvUeEGacYD9bdOhWrtYpDhZaP76YdCFbtwgp7hjdMBqqaQROVtzCkUgupKKiZDUpMD1nwetFWAuAxLGTdGkDLDZYjUyWq3yuLkSquq4w8QU3bDlkv3WrW+djdo/N54aqCQCCWhij3IdXABomg8bJ8RqK+RvjkRjSJeGJWrvaIQkO+zUCyynrb9Jpvk1cOBUEe6bznXdsMlYt5irQHvG36daHjzwCT6T7UdWpUGUrM11NCAN77NdMW8/PxC2fOkdgAE0bu/nbRSg7L1Yx03uhLrZZRLnplsv1l7/JQYpEkVyT1EXUQds85wrLwpQOI/jIYOrQ7El3hR/3p5sDb1tg4XxmZYY6wD6PjOAtUPUFSHlXWny3mm+60eFxrj2NQnfgSW8P95fITUdZO6zDkkjUNIRn7eOo1fh8ElQatMya36uDmVQU6dOQCSb6gIemE4PgHmSDQJTCaDEpyRKs20euzj+XhuRzmIkcfQwEye7HxWbwB7SPIpL80opFFt1WNq20wkzJk1puTTtqbjPXLXSOX4D1gI6R9ofCqlqnkQbDmp83PbHJqEyyyze5vrK9EPs4cOaJtth1xVfhmJ6kknog/kMrcD47yszG+FpuRQgb2ZrT/7d1CTPrPSaYs2jgvEONUPEijlEhfU74ZclCSe7uLWFxtD79njfmRSmSz2ZDdL9kaHDeVNGPjhs1dGdl83fFGo/zkqgiJE9VUN3eL6A5SN0xbLtJRFerb+7RteqgvaUia7e6lJZX0U14cOCrKA9x2unKaeEDtw+DlS9Q0pIv1gcknPV+Vj5tIQZKy2XUrmEINhcwR+r+8hFoPrj2/yMGt0HJRVtICU1TbQj2rOjJZvsw67SiKq1OlyA1BWDKppkVp6htYqg9J6lFJPR0dCmlE7V1/SCsQJpvaeJKdGbNk0giwmpsZ0AnLJKumwFZdmHW7R0U7PhzzFsNttrTSOHTBIJIkRzl81Bd2+ydRhpHbzfrNh+PiKebE3PTCOvpyIBAazwfMEP1RUjQm60orPluBnTbzCWxqVECrO45V9LwGgHjAmW+8QP9OGeDr0YRcWPgfjMX0ddPfhlap9DQHHVmJDRIsiLVe4EerooknOrIQlgr2x62lx8hp5npUZgenVVY94KisQuKNOMZigMJck8dv3eRgCNlCyTY8vAUNbhU/IrYyGHpDlMi5IdT6wLJgMSiwwSAQ/8juxuMNPmb7YYlQDQ0oc3PWlYYSf8FCP2BoeyNkerFlPz4eh9lGIc7tRqD5Sw3gLtR2ulZOkx1afjFHwPkCdzgcXd53qWCdA5J8M0kg7xGvMHlyrFf8ZCm5zM5AbhiXpU7/syda+oPEMDniu71wZi0H/ZSYqMmriJhnUDuWSEtf6X9602HylLpUqzjOhAflizFRzw2RiVecP+0cx8SwTdbUQ3nBmtpAbCpQAq8Ogaxxc5gyjDkg3riJdLb9DXxLP8HzNsHF+2LJpdQXBjkXgI8Qu09Xhn1go02WaDV6S2WC51hMbWSHP4X4tpnGn+oghO1lgdP5Nd34A1zSIPZI1cI85iLJmhUDSA0X6V9NL/ewISfbvhLU2VxArD5T73QdXWzhfA4ELjlbbq0OqYX3Ds42LxnZJnkia+4Q3MWU4v/+gd1sB5YkhhPIRXMyNjIKDn1WmyIKH4nkceRoABVYO4mxS6VtxxLn21RlMr6gCSBrOzuckOAc5Cy0SyEQZNW9vt7sF1OwwfN4JgiWkePXy9MMnF7PILgORmNjwWQHIlyiCVuca2aGKVUTsNbjDFfjclQgiAERkNAXEj1OiZFX+YfnyI0UxOaYVQCoURAK8jK1wRBdp2Y+UE05tkrgR13O0dcA6NyGDxTZlG80lTPKTMZIJh3PvQxPNitlv9/p9NJ+9cDivCTf826n+BEauav4HofVVOuTwuVQn2/Lz03jz6VqybN5hWMy6l3iuvHXsHkzrynAZa5cKN6TyakiI+/qZ3N/+2zMnv2G5QhhzgEhVhvhrbd5V05dyoGoDySVTjJx7jMII1NXt9oqmSEO7mhwrZY0NUa44PN3yxpoZ7QBvsJoFzxmN+C1PKkjAzL2MHPKcXw2grQUyeTFtLGKj9rm1qgem6YER0xmv9CfC/NGzRt12lh9GPR5pQDZM+LxGg5pDzEqsHNYy/OabSsdqGwRwfRYZECapvlxrmqDR6e6LOaN9A/qOTL2X5ZMl33NwGUIgAR2Hql8CYNNI0Pa1M0CPPXMy5+y5XR0WNA/yOkrfk/+zTURf+LdO4lmBwk6MNr+mf3UYXADgbmoWExyiKrr3XmZy5Z+KTdaXQfVYK2ECnJ+1DOVL6brZt1CDiN2Ta7daWG86crwecqX5hOcjVgfsOeSezOvmW3wVOIzHY7ew5sEWs8h+mS3mF95Np32yGz1Ac6pKIeIIUQsWoj2fEmQfs9JkYYzhZ3vaz3YAw9TBSyHky1bWQCYAb3dcLC/q33FyWryCCVlZaesyIyO9DzhuFljBNNCAxQHT2N3YFqKNe9zF5onxAgF9ttQTcBjudjh47VI2hqUIG7bCQJGcP6AHBiQ3kbh1L6nWHy73GFt8IjoFZd4jUsAMFpTzUm8Lvo5PXSrmQCAIc39BrY3hDUK3qJEGBnANGrjj15rSV8/4rAEGTcWbQ98S3KYm+KIUebsEOkUdktKHMEnYcoio3cLXvQ3c4kkSynZUdtOL6VJ/cIcTVIj/8wKX3LHUuBunOttK6qRWrM8/qf1cDX3iGX5ck6IlBpx452duQzi7kjrO2zHzuhNfNTQycoGNWw/pLNkxk0wlJoxvxCXDCguFyYvv1HW7R2wo/BsbPl/vOjuUzVUuKSiKsKbLu3CRsz/uklNtbqwp8ffSZeqcv/VCA23ZwkKua5u9kvogd1e9UBLnaXPJpIrNqCMFtwe5mw8zQwBs++ENOTKEZvJP8iea1MqZqohpLm4tiwR4nW0sOEiAEDI1scCLnLJw5QkJHJ8eFrzn2ERw1uGbRQQDJ37Ab8kcRTaTS3UoL+nGNnHwKB+OwmgOpMJaJrhhJsdBjJEJ3tcOmXkg5IzJKcdQ+/JUXOpN6I8PW8z/Im138yjNqjOfDEXO8fHcd8JLRijH6O6o5LOR/og+WsEfe6/wjln/Km2D/jhFwZg9gli1YyRhF+JjcayVyZO/KmJb3x1J+rOv8E6BYG2O8RBkmG3aU6d/vi7dOOImidOYvw96o2MBvb+itFIN1hAkfoHRfY1Rs7APF5UDim+xgNDouAkbdQ4DBadd0WIhL5m4NeCLuQhGUYN1m36gvk4n9q4Z7o11cqpqvUCL2cDoZTqAOOfG1cmNevdosPQor+sDFIovyr0bmi61kG2C3OvsO35YE9eDCGLCxz/PBDFyLd5RfdzWbgp/7Kt26PdyZQ8vU20EcUK+ETml8zMmmXE6HQ4mw5IiCDL7Bc5nDS/Bd1RKbEJcq+jVbXR9H4LQSaLW7wywlhlLYbevktcGKHdQPlufAp/k/3FVZ9K97HPsO4MIuU2uHCDsdW8Y40CiikVRqXHc9WJ2n8XkdnxM6R+Ilv+cN2DroVawdnZhrtl/iK5ZWGhoefy4hMNn1Pg8sWDBcCmOG/8znzBlBepP7hkHsuYm8jg8HKuPXZB5zHipWL03OHU5I7Dd231EG3rh174qQeRskBGvXKquKADYuLO/rNf/ISczyeHNERxsHpZh/UBTTnS2fdM5xXLQuctg8X059QWSmavgdfv/OQc4Zzzf8+7XcfIRUK04UqRUKyRLxx6F9lalF8v0kAZ3WG9OZKsvlIjqexNEMppt5H/Vm/Sim4FrFQg0iaFMjq5E4XLTWOAFxVtkE6kuzX7ooLs2jb1uUz0VT6NvqyyhleORwIuVpbbmyqTNoDcdRS9l7JCXZX9R7tcZ50rNeTFmjuCL+p+Pd22I/pxdXugpRBsN25rmjspdUlZjWr/kHZkAE6zEh6QVmPC6WoVgOMZvcglSVD3HvRaEWPAarWXjJ1M7waPu9bshBvFt0AQ+kK4bBVV/aJIG61NlwVbkepweD5YCTCfuaQDfsy23fh2i4vkusYkP5rsGCg8fl+2I6mUSoKwcwAgAgyr+S4Qd13RwYoPD18OqP0bjCi7mY8LMZOLaNjGrgJrhoJWm/t87K+HlS7jvt3XxvOi2ubBpYQvRC/AFT3LtDKBFHl2KgTrWaX5TpDkWDqnYlk4K3jUuXH6C26tjyjsXHmqcQeRpVVsctosRwOBMgi3JkkPV+CEcl+RW3VVDuhUiHZcWrD1M0q+o2bQEwEnhPIsyF+ImICEXz7494sbb+wuyW7E8+RqNd/06r3YXElJoBG6nEbXkzCxHw/Fd68DreYTSrEzPlnYGN78QQhVb4QoN8PFsA0okuk+hboS3ORfkP/RWtcQ3rL/zEQstmVF6NbxFGG5tm9w6zfvoqGI190oQO1ylFg60ybouVsT+aYVUeyDr+mbveeC/opqcGJ8ey1Y9SQkIG76ivhZP12HumLw8ZVeje0hYX7DQ62AG+GnkL8VC+q+dLjbS4p/3rzLMOPT05pZiJ8VLrzNJFBDBHEgRuHtxuDiHQjyOwJXvnkKPlWyB0Ek17Q4GiwcsPxHPFcQC0wDS+npk9PSn250l8Lo06oWb+ZHQNUvKuX2jq6w2t6+tn77cOI2N3u8p5bpYMLnoikbjqZtML+3T459xH2PhWoL01KxVv7UxKLDcmbKtHaOjXgMrjh0gZLoLLu4Ao3LmJF4fGmsBIRT2zFJqKTn6+2wwo5wB9FOQ5t4hWdcSxD7DkRKTW6X7wtHBoHLtQU1vpArsnoo9V5zsdzf52cyFOfRS9LnLzK3/aAOzHvmoW68R+Y3wU7Xtq0/ssg18EKINg6giOrdxymH4Z9cxWAJZNEBmzz9WbmBFcWzLozIjGVuFw15lwAZ7W1fpg5RCpr+GG6C+pdpWkWmBTKBN9MQtddZh8zQwsM9WhZEDy1zm2J/jqS7YdrooKaTVXVvZgfVZzmXNSz2UJG/dtuyNaGLJVGplHkyYsL0HwaCWqAz8J0KmbvK7trKdFkh8PPpviSr5HzXXy3wBvG79cOAhXFDuQqER6ksh34fYkB11COF8gaUZmle6O3IMFpPQLjBm4LDp5EcKcPhJGHO+Q2Oc2y/zsdxSp72TmQsEwyV9mv/ikdo+sQjziWlnq+QzxsYunPFZniWoPGk4ErLMYFTNHFbxc4/nrd7ipyhmSX+79JuP2l/1lWt4kwiMsK+olczGXVdmjvOGTSzEbgeHUuPZll5WhHTGF5AM78/Q/6YQscyjkbLGKRHyK0gQHy4Oibzdi188xnkkWcBd3LwKDACRs6qwcQ3ADQE7+yOt1+WHGNhSAXMPaDVcIAfokzPF62/qeHlfK4feVl3A3OKmYr+EBxwVG/CXGFQ56oJilHpkL3fYxCA4l8Hy/XFPi4R5LvfQxOI0QtQFjR8ndmriWFOgXy0Tr3wuKN9ZBPIiO3v/8lLsFIcxAPMysgnmXWfzsLO3p+bhr512CUjIvqnr//Re7i3ieQCGHz3ZL2IMaVVoDoxkwMvgPv7EblGdmIePmgJX6U2OfUtvZ3yXKBi/jI4PoV7NLmw4LPhUH/fiOgCuJkbDS2Ue8vxkJRBqPQRcyjw0xr0vgwP1itdpKJP1VF7zgJWNsEm/8+AlfAKSyKEKmGOyyY4s/L8XFryDEIRqdKJdkymyjMz2e18dMrZXd0xBnV8cB/aQXoeSCPfByu427sddN3W+RorA4ubdLzh8N357kr0zHAcdTcH+Y0PaqhibE5AqK0/v1SAvymtp7ICnd4mnE5pdWIe+Ur34e7xRzCKuqcmfl1SuAOkjpvo4s8abR3uZnesDESGNEiZ4eiCKI9XvrLTEo2tbRTVqwJvzIdPG4bEk5HDSYYL/Fa7IrhHnep/9ptYXiUx6hynelCNApAqxZokJpUcPVi01j6R7DHmP7sQALqmRc0EWIarGsJSOgkVFtuwkJZVu41dbUbQ3iOUBujYD0vPImF4JXWrejpqZ9mVve7jmc8DYDmFFHuE0jyVnpkoCPEFbLH2FzBpN+e96ArkudaUsOIYexnDNc9QwrUC4iFX+/CCSh3/u6A8/rzd3R87oYTPMCGglCq5reS6qq3rlb5KE/YyatQkiBk4gpi3l/b6ZTSNCnwLB8A3H8yCyA+HdvzgbST9TduwT1IJMT3V9aMwa0IhrbzPUN7x74tcoPRhfJiTAXMn+jZrRbb6jmdEPLCR3r5rPEtSglk29rP3U5j7GBN4GM53/WBBvf1+ow6IUg4ASI1ya39Y9aO+yJ0QF0ZqZ2Ljg9o3Z7FZCE0zN2U1cct3iQa0VPLBE5aC8qkikctfQs7UnIzojmgKQSjlDE8LBtxT7Zap0hXe5jnzochaJ9s/VsVKjTzwZu8Zskg1jxOW5lF2QywnCRwBYWCly2QbFO3wesQNN+SGk6rnHs9luGduLELXnJ4hXO8pUf2z8Phcmy38uLsKvAKhtVAarXCjfqj0y4+8nVKfZPif3ZgPQ8bU/sxZckHH/T7lAeTRkoPshMOXZbDJ18RpUUkPVBpXbF7Azq1/Q62VH/4qRLZvaI0MflyGm8LKq50nx8l/e1RcLRs4nG8rKFEnJBNEYDpC1zBvz3ot2yL4Y2akAPfHq+o5PZQZnAqNeVUynKFrUQNjgao2DWJ1rFHZ2fF594TBy6HtxUQTf9MwOMKnw0e+uive/Bem8qHR9n+ZDin+bdFLfUxG2gmrz/d+0mDQK2PZ88i5rk1cc4RKgTWC40jk+bYMSGWlSVWYc2gqQPVnlK/VNewtzM4nzgUsVHbX381MhZPpXELNmPpk7ItCD+YGwnE6bf3M/u65+0h98Zv53QT0TOqxrTG4Jy9OxA/8kcGjvm1uiphkW361w+PPNMyMsMqDrNidAlhn6NXky2bOvnfrUSf8xTlK3vDrUhgQRzjbNFUHnJUBiuxfggSuSxKYeXvv4RLXgiODgpm47MnKN/R5gJdUdIMN4PRVuuBI58YFW4KJz0duqcTGo3ZrgqH3TK8qPYzyLvtZFAzBwJ/d0MnhnniJtQIPcw9mx7XjhE7xhjStT4T+Nubd4gwbCN2+Y/9yy0ZXouT6rvSSYPKrPW3ubD5sbriFxrkVTY8956k4iJlg15mtJxNvp4rTEEMsE5akx8H8HqSmb7GhwEdc9VKfmQhC88+FKrxGOTVs37cje8upkz+gIF6V9TyP7OW5vCnBFLnDLJ636JzrSzaArMjhE4iAk7d94uF4Oce+xvPOt46YdgZWopo5CYKFuSB1gohUrvBKwYdfScN2XW0YKJNt+YBpr9G1XtXYYXkrVi2x2DkOYVs79fFYM/iFC0qS+MelmeDRcwnWeB/nQ1AOcAB7TdwznJOOM8gqcw71kxqbuFjK/2v45qKnwbyDQz4RyGc1YJzO5D4M9/TeH25irWZ7NnloHdbMHq+I5aeWmwa0QiJy3hRaZDnY7J5ZWqTuNxT9OyXN3+A8/YxAg8Fa98+LMdgYguzEAgM2EhKhYn8dGwp6Gst/vxAyvicpMa0rVAhtR23uvfPlvCGpXimXM0x7xBOpvp4KqM0FXygpc80pLWT8ia+NqZ3PU9CsxVTb/NZTdaC95hevxY95AI856aIrLQgoscH3nFjgIaprqHzQRHW4RY0VVqdzmpJEXsLdUsvr1cUZT9M8MzV7ClgmYLzvXR6gr80APR+X0OS3Q6uWPtogmKUA4YW1KvUi54l0AVK/1+17WV7OqXJSdx7xiiiLk6r7KXjJJ7U9TYZTPMVTDiGrq3KCi9WTx3EpiATwPbXiAF/ub1z1qvFRxCwIkDzfx4ta0x6brh1LkqHVrgTjgYqPVNA77mD2/BtaGJZBx5ykSs5M4pr0ydRGks/tZiRcgIkoZ4nc/SOkUmVgaveK/3gUHZeWo/uEMzQjGSQbDRHS80+SRNDPjCwF5T1y4dyk6d1cPWiUenQ6vY3EcioBA6vpd8udQGLQVjWa6XSDSE1ZAZ8KCaLPP40b57Co8oNAE4+MKo9kF5Hog+KvNIUsl+qF8pCEP/Eog0XKbfUI3vpcxbNKd49Xo8fguNEagkoaBN8+ixtbn2kel0PkSVEahivUva0CrymORYSaHnUuVrDflMBt8wcsvF2eY6nVlYWYtgfdVzrjrUxg3OW61EHfw0uI73s5CjstgwtfjZAX4f0+ll7yckwy4i+PwPlltc52hkkf4T/CgwtygHUgnG8hfe6dGs2ypjlUVvbPHpBXDt33h7KAcuqGoXboc2PyzUibLfP6uThfwo4WKqB4fXolPRGgrevpeRlhFuv0Akn3st3wcBccA2uK27IYDttglorWtEL2YtHLn/Uh7nzeGy9J7Y4QRb5hefxCltgFbXS63/3NIhahv9D4FB2HZQk6/IlrRWRsa48BmlA7RNvBc0iwhcM8lQahKkOuL6wUxwQnv9E8tPwTMwm5rtSxVWHRtOB7sNU83taCOVeYxm1gu5isB3NIhFYkxfVOP8WIeDzHGhtVLNxzn4dFk4MaIKzqAPJoeHojtzp6d4YpMGZSX/U4ZmysoEU4tM9oEmJoX5M5tZcvJR39NQ/4ZhjY3u3QMOjeD8yn7OcLoGqcNXiH6DhuKn437SED0UnqQbBFhUEvehCD2eLXEWEoeGCXDVcpo/hINb5GYfkDP6DsUS/2IoYMW/2RR/P3tGt2QFySJQwsaoLqi6iLHMWHZgYvgodR2mw/PgoxElZdNDJ0bhWC9fc9ECdQ53rGNfKVA5+/1C18kTcKSA7p1Td9vD7DDObfY+u/6fkMhi3P5SUwqhNmsktZ+JD+iPdTWD6Vvvk7lN9yVqO6FPAXGNfts6UkliwNpud2aKk8ssEx0sqhWpl6RT/9xMcvXS8C+BF3RDyPJ98SIQ68NwrAvKTQT8POw3B5vGB96gwsw0GOp3LxmRH5OXrRr1CGHl56cwJJWTZUCrAJnyqnyatsEBLqaLv7BD/I344vI4SrRi84pTm7ZB1MSRb6F9s0FA2hJS7xQuHBGa6lnlwQqi7qdw4n6cX38HVh2cfichwx643aCH2zFkr6iLl+MrsYzGHCRvgdQVigvOmiiucv03F0vpHe5wcIIxkoadbMfpdriU2SgR6Pb2hGbGCOKHXLg4ICNGJ98lzkFnaydVld9CmVuZHN0cmVhbQplbmRvYmoKMjcgMCBvYmoKPDwKL0ZpbHRlciAvRmxhdGVEZWNvZGUKL0xlbmd0aCA4NTkKPj4Kc3RyZWFtCnicbVVNb+IwEL3nV3gPldoDxU7IV4WQnIRIHHZblWq1V0hMFwkSFEDa/vv1m5m0u1UPgefxm/GbF8e++fa0nti237pJdK/Vszv316Fxk/L75hTc3FR9cz267vLDuda14+z5QT0NfbN2F3VbrqpVt7/cefKqaw7X1o2sr0mFe913HxSso25f3K+JayaH4/aP0f4PAw32y/5y8KyvCcpH1aeoorSfbjjv++5BmXuttQ8su7bsj+jkHExFjZqO+nb7rh1EktpCYGBC1e6bi4zotzl6S5C8fjtf3HHV7fpgPlfTZz95vgxvpPIumD4OrRv23au6/aTNz62vp9PBQYfSwWKhWrfzJb0HPzZHp6Zft/lOenk7ORXS2LCypm/d+bRp3LDpXl0w13qh5nW9CFzXfpozEadsdyN36bm69j+hjvJFMDdINiEFTIlAjEDCgcgHQgOMgNYe+0DmcVxzIPOBBIyUKusEjByMPEfApGCUWKXiGh4H8wqMilMqMJbUhKbAEowaRWtOqVG0RkpdcgApdYUA1/AY7Y995rOx7+b3ZhCLvDgU1oZwMQNG4zosE+CIcAUT9Iw4FsvomOMVcMLYAqecmwJnHCd+zrk1sOU4nNYFr0uckuMFcMVeo6aJOBdxwxoKwilxNL0g9jWCJ4brR9BguH6S4MG4/BjTm64+xlRn+Q9/5NT/x8AL4V04C2kvsA4DbqIZo59UdgM8yshr46312DCG11nIGNqyiDHqZzPGS2Dy2pAXWcIY9bOUMXEy7h8aMvGC1iUvzAy+ZAVjaM5KxvAoqxhTferfxNgTWc0YOnPWH2PdnPXH4Oesn/ZQzvpj6MlZf0K5rD9B7znrT4nP+hPis84UmnPWmeId56wzolzWGVEu6zT0YbHPFr1Y8Rk9WvE5BhafiSM+Yy0rPmNfWvEZ61rxGX5a8Zk44jN6t+Iz9FvxGTqt+IzerfgM36z4TPXFZ+i34jN0FuIz1i3EZ/AL8Rn8QnyGnkJ8plzxGb0X4jPxxWfiZ3wyEJazCL0U4j96KcR/7MNC/Kea/K1YqsnfSUF1xH9wKl4rhg8Vx+MID44mmSPMc1UtJxSdSDiqcbW8XwPNdRj8DUH3D537OPH3nXu/ok79CVn00N023qcYPdbBX+M4304KZW5kc3RyZWFtCmVuZG9iagoyOCAwIG9iagpbIDU3NSAxMTUwIDAgNDQ5LjcgMzE5LjQgMzUxLjQgNjcwLjggNjM4LjkgNjM4LjkgOTU4LjMgOTU4LjMgNTc1IDM1MCA0ODEuNCA5NTguMyA1NzUgOTU4LjMgODk0LjQgMzE5LjQgNDQ3LjIgNDQ3LjIgNTc1IDg5NC40IDMxOS40IDM4My4zIDMxOS40IDU3NSA1NzUgNTc1IDU3NSA1NzUgNTc1IDU3NSA1NzUgNTc1IDU3NSA1NzUgMzE5LjQgMzE5LjQgODk0LjQgODk0LjQgODk0LjQgNTQzIDg5NC40IDg2OS40IDgxOCA4MzAuNiA4ODEuOSA3NTUuNSA3MjMuNiA5MDQuMiA5MDAgNDM2LjEgNTk0LjQgOTAxLjQgNjkxLjcgMTA5MS43IDkwMCA4NjMuOSA3ODYuMSA4NjMuOSA4NjIuNSA2MzguOSA4MDAgODg0LjcgODY5LjQgMTE4OC45IDg2OS40IDg2OS40IDcwMi44IDMxOS40IDU3NSAzMTkuNCA1NTUuNSA4NjkuNCAzMTkuNCA1NTkgNjM4LjkgNTExLjEgNjM4LjkgNTI3LjEgMzUxLjQgNTc1IDYzOC45IDMxOS40IDM1MS40IDYwNyAzMTkuNCA5NTguMyA2MzguOSA1NzUgNjM4LjkgNjA3IDQ3My42IDQ1My42IDQ0Ny4yIDYzOC45IDYwNyA4MzAuNiA2MDcgNjA3IF0KZW5kb2JqCjI5IDAgb2JqCjw8Ci9CYXNlRm9udCAvU0NPSlJRK0xNUm9tYW4xMC1SZWd1bGFyCi9FbmNvZGluZyAzMCAwIFIKL0ZpcnN0Q2hhciAxMzYKL0ZvbnREZXNjcmlwdG9yIDIwIDAgUgovTGFzdENoYXIgMTM2Ci9TdWJ0eXBlIC9UeXBlMQovVG9Vbmljb2RlIDMxIDAgUgovVHlwZSAvRm9udAovV2lkdGhzIDMyIDAgUgo+PgplbmRvYmoKMzAgMCBvYmoKPDwKL0RpZmZlcmVuY2VzIFsgMTM2IC9idWxsZXQgXQovVHlwZSAvRW5jb2RpbmcKPj4KZW5kb2JqCjMxIDAgb2JqCjw8Ci9GaWx0ZXIgL0ZsYXRlRGVjb2RlCi9MZW5ndGggNzAwCj4+CnN0cmVhbQp4nHVUTW+jMBC98yu8h0rtIY1tEjBVFAnzIeWwbdVUq72m4HSREoiAHPrv12+GNKtqe8B6Ht7MPD9/3Px43s7Suntzs/Beihc3dOe+crPs5+4U3NzkXXU+unZ8dK529eXv8CCe+67aulHcZpt80zbjnSdv2upwrt2F9X+Sde9Ne6Wgj7h9db9n46Bmh2OvpB9pIkF/bcaDp33DED4svoYFJf5y/dB07YNQ91JKHyjaOuuOWMwQzCdBYn6RuG/aup9UiTdoDJQWdVON04zG6uhdQfL2YxjdcdPuu2C1EvMX/3MY+w/SeRfMn/ra9U37Lm6/ivM/t+fT6eAgRMhgvRa12/ua3ofH3dGJ+Tcr/WS9fpyc0DRXrK3qajecdpXrd+27C1ZSrsWqLNeBa+sv/2LOeNtP1BDUMPGDlB4HK7Pw2Cz9oKVGINUepykxPPaBwmOrOFD4gAXDhlwDDIsaNqaAxz6QIVBwICNdFwVReFFU/dn1k3YpI7SW6lpCoonUWQRMvXSeAS9YiAFecjwHjhinwDHnxsCG48TndaclcMrxBNhyX+JkHLfAOdmiUFNpxjBAoVcZ5YRRX6sE+lXCGJ5o1qmxFs3WaOjR6Ku1IpxxHOvS7JZGTV1SrwVyQ3B0qKEzzDkX9cOC49C2hH4dF/BqmTNG/WXBehRwyTj0OPrH84g4UYQ6MfmsYvhj5NU3o65+Gn313PAZSHGUKCdij6DDxIT5jBk+XtBt2CMJHSa9emTs9cQZ8oV9NLwHKdZgCsbwIuH9SJGbLLgXNCWsIcX+JaRBUd+E995CW0J+KdKZ5MyB7wnVX5KPKe9Nir2xrD9ETTvdHeixrN/CO2t5bwjz/lFuTudS5vCuZFzG042gG4A7i1fm80Gozn3v3wp6iugBwNVvWvf5Wp26E7Loo2fu8rpi9lQGfwEkWnxVCmVuZHN0cmVhbQplbmRvYmoKMzIgMCBvYmoKWyA3NzcuOCBdCmVuZG9iagozMyAwIG9iago8PAovQmFzZUZvbnQgL0dMV0hZRitMTVJvbWFuMTAtSXRhbGljCi9FbmNvZGluZyAxNCAwIFIKL0ZpcnN0Q2hhciA1OAovRm9udERlc2NyaXB0b3IgMzQgMCBSCi9MYXN0Q2hhciAxMTYKL1N1YnR5cGUgL1R5cGUxCi9Ub1VuaWNvZGUgMzYgMCBSCi9UeXBlIC9Gb250Ci9XaWR0aHMgMzcgMCBSCj4+CmVuZG9iagozNCAwIG9iago8PAovQXNjZW50IDY4OQovQ2FwSGVpZ2h0IDY4OQovQ2hhclNldCAoXDA1N1BcMDU3YVwwNTdjXDA1N2NvbG9uXDA1N2RcMDU3ZVwwNTdrXDA1N2xcMDU3blwwNTdzXDA1N3QpCi9EZXNjZW50IC0xOTQKL0ZsYWdzIDQKL0ZvbnRCQm94IFsgLTQ1OCAtMjkwIDEzODYgMTEyNSBdCi9Gb250RmlsZSAzNSAwIFIKL0ZvbnROYW1lIC9HTFdIWUYrTE1Sb21hbjEwLUl0YWxpYwovSXRhbGljQW5nbGUgLTE0Ci9TdGVtViA1NgovVHlwZSAvRm9udERlc2NyaXB0b3IKL1hIZWlnaHQgNDMxCj4+CmVuZG9iagozNSAwIG9iago8PAovRmlsdGVyIC9GbGF0ZURlY29kZQovTGVuZ3RoMSAxNzk0Ci9MZW5ndGgyIDExNzQ4Ci9MZW5ndGgzIDAKL0xlbmd0aCAxMjg5OAo+PgpzdHJlYW0KeJy1dmVYm9u6La4t7hrcJbhT3N1bpEhwCBLcvRQo7sWlSHF3dy/uxaVIcYdL1zr77L3X+X2fPMmX18ccc8yZ0FCoarCImYFNQNJgewgLkJVdAKCopA62M7YHsrPIQYxtrUwBHKzs7FwoNDQSTiBjiBXYXtIYAhIA8EIsASqmkNdSJwAHOzs/Cg1ABmQPcnoNmgFMPABKIIixpocDCAigN/7LUAU7Q1hMjJ1fwyB7Cyt7EMNriQTYwcPJysIS8qcHJwvLn05/qsVZAfLGpjZgN2cbK4CxvRlAnlWJFaAMdnt1WgHowfYAE5Clsa05AGwO0ATpArQ0pNQ1ADLqKlqqGgysr401XBwcwE7/g0VCQ1NLhhkgKaasKQUAaTMDZLQ0NP98aoLsX/FbMAOUNV/jf+a8Jv4pV5LSFNPUU5UCsv1ZAwAIcAU5OVv9GfsPbLSvyAD/hvZaau4EtvtrAIDeEgJxEGBjc3NzY7VwcYawgp0sWB1s/8KnaWnlDHADO9kAXp9OIFvQX8S42Ju90gmxBP3d4M+mABStTEH2zqA/RdLgv4N2r1S+Fr36If8L7JUIyJ+etn+nA5xBoP8aY2ns/FetoqqqIsDO2MoeArI3tjd9TYQYQ1ycAR//8r2+QWZ0fwMEASRcnJz+zFD6V8jpf8f8C7o4+HVl+rZePsZu/9wxY3sXZ8//4Oa/l20Ktne2coY4/90RBDC3sgX9Qe/8Z8+s7P/yKYkpy0lLaWiyKL4Kz55FCfzKjj0rxB3yV/affmKSigIAPnYeAJCfC8D+KlIpezMJsJ3dK2pnlD/0SVq98gQBO3mw/R9d29iD3ey9/q/f3MrezPwP82YuDmxa9laOLiA5yf/JfnWh/NtnAYIA2AEgRwDI3dSS7c+4v9Tyxw38436lwcfLAewAMDe2dQb5WJmDXh8oXs7GriAAxMkF5OP1n4H/tlCAvAAzK1PIq9BfDwvKX93l7M3BAP6/3a9I/hX6HwnQ/3VQGV5PqRnY3tYDYAYyR2FTBkNeBUH//+ec/WOWtIutrbKxHYj+n5T+M8/YzsrW478z/5GiA/oDll4Z7GRnbPuPmJWztJU7yEzVCmJq+Tezf/v/niVmb2ELArAAuVjZOXk4/o5o/TlWtq/6fb2DrP5cYX/iPP+IvUrT1MYe5OwM4GL/KwR6peMfwF/34A9sAJuMoo6snjTT/9HOX2lS9qZgMyt7CwAHNw/A2MnJ2AOF/VUQHNzcAC/gq7bNQO5/KQbAxmoPhryWABxcID4Ac7ATyp9d5WMHsKn+cf1l8fMC2Iz/bfED2Ez/1+Lme7XAtq/r+ZcHyP5abPYfJhDABvoP87WZzX+Yr/W2/zaBr7X/0QrIDWBz/g+TB8AG+cv8b1JU/1wOf+me/d8s/c+t+ZetAXEC24B0rMxefzH+I0XJGOJk5f6B/VW0wFf/6+tf3wz+awDNv8/bf1SLi4PdvVi4Xhlg4eB/ZZeT7/UOAHJw+/xXrenfF9hfB+Z1O/9l/7k9ACCQO8gUZXEObCoYbJ1cH1rsK5U3WQJPw8969B1PRFc+Fm4xbbKVmEAye5MSJJof0OifTpsPVpQVMPBNDLAv1KUJxrV9XmtKKJu4NFN7t2Xsq+RLjCYlNpKlzaoVmK604F/STslwIJ+Vq/eN60d6c2wzGUBr5FCCv7XjLopj/AXzPIlSv6R5JQferWAG2IDjZIvlvoBB1Ea8MNkGDXm5w4mONO4WW2Sc/pgbijcij+DQ1YG9DR1ZIPoYQb+dzr4PxYiDWs2+ngCL11MU1fx8LndvXPdBQbsvZYbWHuum8jcCjqjWpXlA9h54g0DADYBXYWrNxM61wYTV8kuI0me8JSjFGkq5PZwllov/9wa0aYHOsLlOLfcOLeb+OzEGPkEiS50jBTnah/7cPZnAO+68B/Rl+BGCp4iJaKKKUqdOzneH2utOy3rnxBgCK31eYayenR5JSsedk80IrPzIA/OHwYh9iwC1wyTXcvSAcHvhdyETMmKGXQEapTE2L712x48kK6xjeZPujsnXtfmN8Qbl8tQTMplG8flTg286jL9XfE++HJFWJXZhlxQnE/4UTG4sLG7M5hwALf0VY36Wt3JmOi6puFQUm6U4r1av8lZ1M4DIOijBazb4DQKOYfUDm45/JhZqiqCYOGfKdjJX0sh02be6cmS5yDDYpPuHO6KfZY1WBlCc5leqO1cvoL1JjK+jw41DgUzM0j2BJAi/rp5gu4j3BrrXCqeB2AhTF+vADoXiKSnJyDH9HQo3J0UhT2Lo6RTZ5ocZ1WS2BIyviF7vbL5wVkPKssbbfwcw5shNT/vBdPtDASzEt4XFk38ny2hJiiQ2Jfmwieg/3/gS771wPvk1NuKA4H26GcKnv18SVT9lPzeXrHVnOyPEVdGqd7dk2Sd9JCZyT/8pZhQy8hkktFxKTY2xUIbnKinnvYg6mcRiYkTruXkbdaVEbW6HhpmTjoqXSYyN4D5XkiS6UqYRE/VBxmawwLLOOsfTMRp7gNThQk/mjvbL1UImbQi6wlArY1VHKPJ0oRKJREtV2CNv7fpHVEzaqwxaML/ORQcvl+yUInULyssik+tYOxlGzSOsi/oxBE4fKYzUobOXRR6DFoqsHbXtbYZoJ4rRUutvhnx9KiA2X24HQscHiCGmH8pBJnXFnhz6ac8DB2HSz+HY9JjVllbE8JhZ4QHwC7FU0GysLIeyuxfHApo0znLC0LymdPxKB0f/0474D4Xbjx4XLb3uP/beHCNumXMzf2Ow/ApmrW86KDn8tvQkOZR0gDP8zrR18CTmezKGR7ow5pCHWZqz9abfYrE6Y10IeQikjOSFO+ChlfQRzi04IiGxlvRDFfBxybsAA5pUE79avIBIlyRYXczVzBTFK0/JG2RC98mu+t0xBEmS/G3XSQ39z8/r4c7v9fLzaz93KAQZANO9Fya9skl0URxuiU4d9kMcv/sEoHFW2gv/HqZfNLH2OTlguVW8SnK6UF+jf4g+hMIdpW+O5y6IxzQzThS71p0ELMN7EfUck312WXm0qrwikpYbkxU8K5m+b1BkstJw581teNsZE2H67SYt1tjeANOrjR9izyzBzHi+b0eG1gC/wZhZgs101lbkg9dcDvTacU55Cf/S/zQcOtL7ArtTCHOT9jRFIxUgWwm/xZWsdNxvzFhvPzxdYVZ2jYqx48eerq5j/ZX8fsitW2vZXmYr5HvwkAIsSzN6uoF3zEl/pZ1PbU07TZOE+5Va7P2XwOte/cvBFPkDUCQpsOiFMchn6A5DXflE+qxmPNXpS1BuHhUHI45/W/9PFAT5EUdvoU/CP9lITifbHGkRA9uvnQhPuqvOLsZ7+BJJnWjy+ixg+lC+eh0JwgKjquufv+tKIPk19qxAOfWCNKI4NEJh1zeJfg+3SoS1fz0QPnl/t1vLkNC9GMJUnrI0kP5uydX6YFqFa3Z+OCdaz5bRNOpegBHt3SdERqFMHgmS02q64kV8Lso8zl59M57lr9YjW8gPlWiuuM11qkU/L+ygt/115007xmtzlRaH79+UV6DE+ej7rPwUHq1m6JX2I9icoNXJHZklCvz8YmdKE3d4anhG+El7ETWm56IftE3SsthOycOAzZLhtlUAUFGDFoeFIZMlvXwMaEFbEVtveT8jy5OqGR7Xr04rRyctW/+D4OR9vJ0EDDb0ZJALJ9WUkz1lp2yiiR+UBhF5U3pQB/dgT+dv4YVNCuTIVhH4riP592FC2Xn0ZucmM9eKser6pJ304heRQmhyxtuiIhBuqQj0HfEv3RKdFIpKa6PRXtOnbzy4JTQZvoZseMRyhbrci/GdlXo3z0qIcvysDKtPiSEZVkSMhOLZUqPZIHmIJuN3QWpt8mQMU2UwMEx+OdvS0e71tI6eUaahn5VGkfngDJEkfx7JiVPimNSTjJ6pt2oFjR6iiWbtyZXCZuXGgupQlsyrUCLEClj6J1K5pw6fZBMKoRAZRx2GiMOsFQrJU2NObeO8QCA/mk5o0on3kKv5DXZxW3c9yoxaWpwC5Y7aFf/kzsXKZ9qXffeaHz7vTG4h/ecnpuV6SY2Hg13zCRA+NQIQa413Awy5vwelSf6PC02WX2qJQWmmUduxz9sW11E0w2q4tU3+0ehCbNr9843WZOcgUs1CCrEibNev21gpB45mXS/U7br72s+G7UL+qVsucwpzIjRQMgcYV7ruMk21160SQW7q/oOcfrlBLRLvVn/1/tDeEHW/ZJnpcXfnWIreD44ofOKiu34u22WPKjqp+NyqpfpF5i3a6q60OlXNcSZtwWJ1NrZtepd1fgA9/ym+VOfi/jel+qVy22+rFIAgyTdCxj86BAOJU+iT4llhsNYMdJvjuTYhm7bp7MQlJ59heFvrBnIm9m/1x8aoDgho4UYMENVXecfKwm01vCTf3LvnEPpNYDC3DXo1S3Bygti7vmIgbZniqBCAyPiPpjOJuI3vYiTGMn/7ZSR6VqvNUZg1Swt3OkpStz7T03w6bIW73EYRh3Vz5srYYZ+H1/OvFxjgmeeEb/d2LZzjLZCA865/4Ed0zvDtz2sjxjtWQACMJVzniGJddoWM2S9ZJuI5z/Ep204xSN7a4UdmvgvZQzCqQ6M3JWWkt0kxqeyPdSpmYjqcgs+x+o6cDLWtOVR5XwFmdJ689Mtzmp0AfW1s7ck1w3zDbM0dk56jeH/cHWakZMNMVpBhko5+J1JL3S4TgLfzrCVYDqhMA3/eRt2PdwjnoAyNZm7tyvPsgXpsIYnmO92HvsFBZCdVZ2YJKz11Gh8wD7h98Wx5YcR6Km9hTiJshkEOdvPpoeGcqtLkI877vtqynjmfkVlrz5YUqnJMK/58ARvBbrCXLUmHnEd6h/OlxdTZTt4yqQNoaa4SPCQfmH0jmD0RMiPRMF6H/fgzaHqyWxmOA4eIsojFAPj1SUNntQDPVwhppFQkpkb2DOTH4WP1+TMly04oVXUbbWdkL9yHihEm5jdhKenh8zHaSbN3e3IfbzI0Q0VdZAzjKsVINVpVVmGLv3s9Nfuwpb/x2DZ9jzFRk7mpWoZ+/C6uKivKLq+Kt8HmyZADJ5V3pxoIMhAgVAoeqJf1pGIL2WetHprthgdLo52afUn2ERliwSAeUJdt0skvaFST1XPCpHy+7m2g+D4IeWQav4zXo1aCeY6n+qa9V+ht8K0zszMDQ4aqBYZWGj85m/V2uYcqRXQL6U1nOyxHVlMt3KcjMqA3n3PEXDH5eiZJtzvO+2wyiM8b4zYEca9Pg2Lwo0WpiVfYJwHyj+iXGO7l/W/IfcgkIyHSflGOI0DUKoNuDrPBvWRvRYQfeSmAtxspgXV5bws3wDne7aLJLshc6LdchxSov0ent2QmgO33ccXrUa69l1/1bzswI9LWhDtJlEVfkj3EJH9zcVoW46Me7fvNkiIT2cx2kH8xmfYfCP66jiDHdOQ+5MlpJ5f1ca+/U+mgC59LX1kNEiWgr3dBfRWJZGTaT3QmaneGeH8xDey+NSt9CcD7akDUjFI5fNUhuuSivBTaEodc7PqJGu7Dpz6kCGjWwNA0ZC1mwgxUikDpvWE+FSA51cp7P58ayM+tSfNx4mA64Ay6QkuelrNJGQr/eaYvxs6IJy+rpZY+X5Dl3XLRw081V14NWff0TSQa24j7qKBlCw8bEUE8TT6YiG9q1ntY/mbhyFsqgRL4+65WqVO+3yPosVmYJuK4v1d5Xl/GbUqb/hRnolhlhDYsDcV0iaNa7m+23Y/40F0oSLCB26C9QRPquTJpUR8xCWRY3611ssi9R8jOlpq1XfvkX2BvimlEpKB4TNKrUJ8xQ7oDP+LBda43idF05BLTQy5MLVC/30vctX7GuUiKwVkRkKNmjtgYly1av0PtpiSRinPwuyIQ7rL4yvo2PqXsw+EBG7d8BqOWcyPlM5LosHytLRB73+ACti3lq+gCVNqejiA0ay4vjvome2y/gWtJTWWtm9gXpnCyz9cBJyUNrEYCeq5AW1nyQhKZNFTzXxi5RQWeOA3nMwGGiJzJ6Vl7ZxwCJFWgyB9+fU9+w/C+3VtUWEnXXtEe/Za+8VYTbweQTqVC+Mghq2QRB9cbMDIOo2fKEskZANVLxMubyZ9nxJkFjIvow5/ZPP1JPO/HdO9Ex4JWLk51nxVHaFnrxzzlVcuP6alT3grCMxUeu0oNxmgjuW9gjWjceVAZU33Cb+aWddaXnaDFXHzDar3yC69G+eeO75vJ2rpPtC9DRfxJ+MBpSjxcqI33S7zCqtzqnQ3gfnUfWtblGKB23Fw7g8L4oVlDTccK8dD5HFHxC+dw1tcv4DNNDrA3jxYtifxaNBEP0CHDff67KgcYA2oLLJLpcmyaWSGnzG42JCury4qtieZffCyWdlhFTeHZ7uwcq/X+s46hJuta9ySdtIGqWeEyMt6oDymaPHa1SXuhbolF4yMxtqq7t6g9AOEwtQZfUm+vI7BM74nH3s2IaSkXuRDEPY76gw0FyPo8WrbyGVrw11UgH7rrg9y3Pu42VRsmyo+cucmHQpFfwyXZXWks1eb7easDW66WKgmYLU7g64fhQgWyDfqPOtnw8KURSukcGNKUyyE4n7VXKYTaVAqAuLF5BRTQUBlrEvXMCKmGPdLYMY5kaBlrtKNnSYauL1SQLduJO/ea3DsnhwnGoqOKgfSWZfNxEiKxz2cRpV3lipVPfKy07ShBeOm2vISqMxK7N8Zw81buTRQlZzuUldhSdOJWyXOCyMsqOBFL90wB62ULB9L38sNg6nfLW3lWPZGyLgqGwvIi+eHzawl3LdIlQhMRJ1YTxZrpjSQBn+hdq5yfk6wu3pd6Sg/R7Hei1uyKF0qHSNnYVJikNSIZiuXNUShl1Qzdpstpo/KyiN839tJ1j1a7zDDLGQlA6+woqnF2YdttyjF1er8JfbFQqLP7p0oAXpcNEhN9/t5aeGovcbT8O4je2JmiNzsDWcgBgStun9AhEvSZ9hHoXXQ1ibA6L1y7ZcwMJvHtJwRJZ0YhCVUiyGrtxESBYi6Ovu/nNnoC8gcDawa93pIhobhb7SMl0oyPqRr06Fd52UVLiCbA1Lj0Da36DWkL/WTN6IzQE4WEjfCjbpjuFKQ65yE9AnOMgrPE9WPWvX5R0z+aU9OtGZQdYVFxA+OyJRbVr0biB3OelmT1sanEhk/RYVim0tN5It6oLAp8R7oDNZCbvV8YKX1ogq2MKR2cpGQTFahM/qTnsIZt+eMcwbSVsrwlKL63WSzEVSffBX5gtfdTTksYXlo6j74iK0cwqWSmOd7sSQfH06NVisyk1SMjyILU/JcUwR3PTST+CIBeDoeI3KizM3Qd5sMMZknIJ6sMrgf6e8sad9kulTvOcdly42NdPpttpPo2x45e5i4vBCSODGSR1z9/siTqoT0iQlr+z2J6k8NxYTOodMSl23S3hXSg8cn5rBSfJKGeOJ4PNas33CgsBDAaYkvKrLXLGTLTQ1HNF9MqCu7aIcmmlJ+6v+4Y84rem4OtxYx39UQzzyJFe9zucfkjrwFJ1nvClANAOqRYkpES76I++/jem3CoUNmusB3xfP3FdSxM6NWkBPKSTVM9uWQ0nfpPGVOI14GLK6qZSD/vKOT8O7UFCsdivW3dSEkPpNi/pHRt6/Y4OOlLzQ4XlCkfiSlEzZqtemp/I8XQ3p+1qNgDJylkOXr9CCtWvJs4UPB09jNKEhO5b1VbGVd72srVFE1OWtzU1D3B1yI14mq5edjTHPB/iHbGsR8U0CRb8fB/2cf47TqJmP5DOKJp1bWQJ/ylPFWjoDfPaBmDmSxtXVJpt6FjPahAqMnGvcjohC01d1Tcu7gPAhAbnEfwTNiFMyP7NCMrTrFkcJ5JucSwak2Oe8v/hqRhVMwx6oKWN9ul94Uqr6bSfHPOn/+U5ZhBNl0go44I/L220f2LQejJY58Ega/O8KHFF6tkh0fvlglzR1Fmsh42CQgXP+ZwCNVj3wP0Q9sxTHa5f7ay8y5v4pvXXz1577ku77AQVqf6bdn27L3HCMhhA6fpzZdGKvWJhN5JK/o+Ku3e1BVuMPn7D7HhFi03n9ZIu12ZZ6+zhzoI+mUTHadF3us80J6JvWSD5of04j56f30vhhX7AP2hUpOftuLiJEW8mg11aaw1XTNRubFGJjZSDjCAw8jYHwhcZbxydU177goxKtnC+9kc+GMwkUVcxbc0qFLnZCSIT381n6nXTTR+r0BgP/MivKR8JYXwWvXGokAg8G6BF+55NGUIRjUuOpRQt49MNTrsbBPviOol8/P12+mRsupN3Hm1VbGFd+JeM1IB3uyfhVp/Pz7qGB5RiBlEcfdP5tRwUOBUardpH1/dw2CDJopAtVkV5QeqdmwYa7vOG25zdCmzXgxGGRcuH9Xsp7+rrc3DiEq5Qla7NnuqmZeTcg1nYEuHRYmrlI4eCHaaTOkS/N9LfyxoTpzcxB37IqFDE6djFbVEd+C1xU5eVUq07UjvDhVvE8DcvnCkWPhC63pmMWYB3SlrtZThNvxLqSsdELrzphR/dv+i8ZO540YVUqzOj7kptTJLpG4rKSla9Hd3JADk75h1W77MyKO969pteTNFEnb8jvZjbZVcdRd14DTPF6TL3UMcpCh8+UhYeKLMUYFjlht2qc93eSQbRjvkSE63F46aEChEoEYwuU08yUWbhHF+iQaeXba9BLD612iFYuDAyWa0h4muqv0HfwMI5ZVjKwykeUTm41QqN41Pw3Q75IzY7MPDZrH+MoUTVBDwd4iV5074LcllQhiQuG22jk1+sZttaGVBj4mfRwMLjlUxLOzOBJWinzuvS4Q4V96UKWCKK00ua/83Gjf7ZhNsvQrRY4yBT6ORprwMrJbTuXeZLb7vO4DELn1adL8Jf6ZgC6H0uxE+lTHWOO3aLhJuJYHlePisHr/VMlBcqJb/DsaZf7/QJP90atViLyBiLUPyHbyphkdTi5zJubHw2wWS8Wr63zWfSupmqlCWc0Jyyl9u9nAnKp+3+syYZmlNH+MEGh0Dh+a42iMMEVI52CsnPRzIayq+LuPzQEexadvU7oZFLhy9LMc5W+fOfj0eFkL4uI4nHKJ83VOY0NHb97sBt4GXV69d3uSMF/34p/b4JigoNOlBMMjOP/c0cnhDW4VF9OD7ET+xzle8DuhUWuS8x1HXq2NFuOhdLvbWE+8GrqxosLCMuiRrY7J8E1h6habRBvGiuUJ7nlk9fmxygsXvm+dmltYOZ/qP9yc67/wwidHHT+QSdmOugzXSiB3NRd6H5/m2JdA9HlJ+Axrbvqn4yu3XhdbGvElSW3meMBOkeYQJz+EGLBTVG9CiOTwpYeojU3OCQjKebf6mnvDUy/A1Vf8jaWzNOqlPn9A1A/zZBbQ6NeZPO0P0ghbUFl6MYMs7hd0EtOmZB/r+pGKj2MCd0N1D2s6HU5rTL3JhtqZAzSVZTiRcokEO8ThOXexH7ysYQ/LisGGYawBNlheT2m9/5uwLErPU4tgnog7/PaFTOb0NSRLl7sfGszfCDjKIzYlf1H/jwdUvBvsFaX+XcOnERx1NfT+eUhGybNi66/KkCSSpkg7Qwdc0GpTHX7ScQNviomN5g3hfHYjEckz7A35BRE3s0eyF/mzYToX4kMQMOiAmULV6Lx73cThm/gtDxqp5sdg4u56xph1UJEk8zHL6nfHvr+MITPingO24TkbsT9EGgfOVeQSEeSo/97tE1x/kuFqOJ6Far0NtWUGokeWfS7kkPuPvwoaQ9TCsFVVXnvcJTRsTZ37hHDo1ddSw8ebG3sK2Of8kpIdEtfuzPYV4B6rB2LQk4UeSY8ngexfscqMp0YYqgwbe9bMpRmqKDqIUTB1MB2sFk+/o1kF75jHTVcY0A6KdeR+l9xJK0feQye8QeWypFTr6WVxbP0JICn6q3+hfqPmrHIHgCaKVBpGQWbJPTumiNDQsO4bh38l34ceW5uvnHW5kaQbSRDbdtbhZc6yS5sBu/iaMKjbW2v0SbbsmmjqVLsmgFhVhSBsdb42BW0FtQKj0+3ORvZY8s/+kbgtG8+/9/OCZuU+WIj8a3VXlJX9Hy1SfLV8xWUVpfMUkFRg4WvRVlU/m5RHESUl7hvqNE2o2VytdtH3XGAnx2/9x02+6napG1EA2YuRTqIl+OzYyJCvjtNUOH8J4/5PhTFTjerQbYXRQtqgAHO+1Q1ty4RuqHU4rq8bVuKsDx+IbE0n15fpgJoaZklCWnJVVhuAxN2cp1yzj1CvbiwVZkXfWyBXpE6F/zrPxfpm7Ii0vgwbcGtHopE/Nz5wBuBkZd7tE2qElk6JroU2RX5nICTrjAyR3e2cJz4pbBHBhWl8WDg5IiCzeGL6jOAk/NdAFT6X0FbgTMLl7nGMVCigC9sTNDBKZ+MmRtaAIG9eMCso2uM0V93rzwwZ+nhGkbMzrFY4IHu3CJpOwAA8CHp1pe3Nvuee/3XAjnDA1GYOA5ohbnKxjIbHhGIB9wLnudKJCrbMr1i8Bs2tV3ed0gSb9nywubWyjboZ0h8lRemytKsD8ktTvEUibXfWOKaC4cmeMpPn1/qWT4/foOSCMhyy7rIXsdW2HHQhqafS1WYJV5CrrymfuaJ1+1RTzulkHbpXVUGGFjiK0rpL5B8BnJnBsPkmu3u/WtyFw6QWBQkG4QjUzjnV0ZcL+RoiMCRvrbcVEwqXoUYZjZ4O9pr9PDApeArlz7s/u+Iwj4vmYFfbMOxLpXl43uJF7OfWhiohTKqLGGnbmh1/cykK+CJcDGkiNDhnX8g0eho5dfEr0wMh49JfD6Xe661eyHOLDC18YSY4cW0ycdkP6bnPTnwy/0FulPT6d8/ceheCJhUsKRSQw/bSygavZ2HTY1+6JjiptUWXtazKB0MNR9ZHmtcU92R4CJs1iHCWZGPB+jRspb0+XBn/65u49hdKSxuPdHHnMVFaNqs4n1QinVYGVmVNoH4b3pSPOljG2jx4L4cMqtdNW5+3xcJ6OSJGkze5tq3TZ1xf51vJ0ekxDjXL24xa3ucfzZzzmqWoFGDL6X9HukPcwa9JNCTuuESMzBZ1x6juI49hniDfKVGSPbTPUJQCeBghZus1p+51f3VkE29IAvhDXXUnGfvDo1MdGSuGFpsk0kkqVW3z9G1Pc3Zdc4uTirIWpy0Vsnq+uCRy9h3iPQVdFTw/QndVHbZ+f7Thk2t1g5ge3F93WHvPfsrcFUZuef9eiVXJJTTEYt27Px7SjIZib2OO+kYDLBxK634EhEFzaeNh6WXZcrRG/5O2FIv4AbIKZ+BVHD5HglovN9s1fAYKwVm+FpLPPL7ovPe5B5NA3jDoO2s67dE8XvR4RLPlAfQde07ma97I8uSWONemeZ4xoaMSyy1GzSBa12cNj+Srfhfo+tziHNgxVJR8qS2ybbZKUPMYPT6S9iTG+pWFgabFZvkbfnnPEWNCHQp5F6rcgd1GSRJkTI034Rc2/4jvgRskbLcEZwYZ1j7Qht6Vo1/qMYvcj9IyKkSLq4zyzSf1R65GzRZzOIHU8lcZOcRIui2enarOtYKIsLI5FuiChafqhlRX/Nh2f3vsMeCRNAbg3teFFM0MnHC81exQpmlekggG5SdD5zh997SFHmlvtSmdpKUrwSm6MfHaeJep4wworTCCV78xvEa6aR9+tcC8V9Gr8+vQEG+Q+VH7KjuUZapogui+l9+OmidpSRn4B912f+zcKnYPOOeSN8zNzc9pChQ/flKrwFAqCaHNQHpHeplbeA3/l16ZZDinrCiwz7qwxaGUb8lWcVFz2VrOBMFTsUIHGDtOEpkXk7KmIEuJNd4niFKcgYb7Lps4a1zpcKn4Jgm6mUAHudMvH5rLjepd53VCEm1KxWoaRCxlT5mdYSGrnCAwFWyllsNSJeaIzus+mlgY+uCsJOdeuUqLC8DnrDCLE7Yl8r7Sql8ZXs5VEJebaAcDB1QxbAcVnwa3TfBRRptDiuFzMhEWyJxBtMuJBP9Y4y9ndG+c6KVwqro7PY7OA+fkiWFEoHqTFG5kDNxrk81g+SvY0Sk9qSf8hh/5nejCavy/YDgYOxvswTPv+23f5cx6yKoWCZiRN4QATGd7qbv0JgYufe5/F79GT36TTlZlwhMTgoDl8qQHJC5kfv9zjF6u8bC3e3YV/bDOH0fjGaiqT0fHzwV+syDk8iKOxlyLkJmvQ0EKbWMi56ccyeiT4+j7Upr/NmAmHq87my1aX4Hi4D4FIj/nafX7uzkXFio7P7WUVTWdz92GYklYEunSHGxkDJwrnlnE/YZtJAmsD3TCBw52ER0iCKDUdo7nbOZpL0c2DLdnADoq05hEdL/ApO4oRKr6qh6Q9J61c5TGomHPtYu+ooGNACHnaBDJEjik3GEO9JCICK7/bgB5CPYLVyjXG1UNDgD2O1WDyNjPDQAycWxyw0qQ8cc4jxObRFnnGI2OUTqKgU5hBVwYovG76mH4jpgWeKqxYI44jB0k8qPqjD0rEOIka80nyRIhdmQWNElbs5VzL1TcUNnqvd5gJJt2MryyOemgrtRPpuj9iT2v1OFXjDNz7jHoPrGBsueOfep+Ns981KbhWA8xwNw84r/VZLx/wex0j4WWe0gn3lNAIrmO+SNEjGDZx2VJgWbQfO7jUu+C5O90UIFw2bYfbsrib4VAHqDBNIImgfhj1erFDuib5yklNiGJlYokCVzDehNu4SW6GKJVdCiLwmhTgmyK+y9uv3EFCIUxosMw07EOF/XSlpy5rgtYjWexfRKg8mOh9C8Vt7HjdthP9Puy5mX3oOiv2AsiTdNZAZpqe4I7fkY7OtAGo7Lw2BaW3YSQA+qMbIp/y9cLF9pajvGaw3tbRsyjsH56K0b+TnqkQ3d8uJHeqM3XDFUYNR3YsoqN1+PgdWHQscBvuNWXfTIlqYluq8zIbt49LgTRDpsGHXTQ3Lvxb3HLUzaeKS1ZI1rvfYGPOeDYkZM5F2tccwZQpU72Nt8y7UXF+1C2x6GyP0Bl5aZIrLUnvPYdNvKCmmUvrS2wf1iVmFE5VD3Myz7pegx41YQaqp5ZMgk9XSwa1O0vBXgS33krno5nGO9sTMsI0xnWHqNXhQ/zJYpgngSxe2K9d0mWrbUNVCIMuMsAwe9+eKvdnEwWi4/e50DMWU5vY1dkHGt8q7HDwUjjtdXo8+N+d+Xp4UYSXgnN/0Qw4vNvGe7sGygr5XvVbt1Qzq738ivlNH0N3Jla6bRtmBKVYc5q2YVGSgFq+eLlitcesT4wa1SPVjEnoWJtD15bBNy/TxbFyZEFIvuYZ0V0praZUVXVUnCBPNiT8kTGYETtlDIogiFOCEGafyTzfSExW3WDaQW7++LIGH/pTMwJl5B2NYV1BYvsEUnfzjHd+8PU7/wY7D5nTW6DvPWyu+Br04MU5Nx9y3TmGHOUoRVssyCKfUaFQY7bbllJeG+1A10kz9DE8FfWSLGnGqiZp8chpDevO45zlOmIqmzy895DOUmNqQd/xSpUdOfW8zeX8DJiEj3pWs0T3UT5Zn6X+kUBTytuiT6kz8jP55McISueVyxEBknpgRQERlYX3bxvwIgkOmuvDqK31nNmG3jMwJaF+pEZSwJAp62lWYTXSL1j2HfDlEWU/ntFMY0rKbqJ0f920g3+mMfBlZ34LPpvEBIEFP9YsvJV313YiQdRNVwxn4qpu25TD81qqsZ3hcfcKHD8KHaC4pc8t4LslUAIkJ/feTZDxg2QFEka/LG3wc4eeziggrz2jxnkkG3R96FpWsqjB7dWyL/T0LQ/53nsuwowe5zGml0SqylPrl6Lu6ImwsjJ8tWK1mVReVYTwm5KC41Ba12+KSYeER8vLdQVcasJ+DOXynOiSBX3z8+OTdH5wRkzXGbEYwN1bFhc+tkoZEyNVw7HHcOilKIHUkV8Cb+NAs2GReJgAiEiXfuUjzXVnT991p9LJ7FFzcFge9jYs9bj3mdpRsVlTlLFKP68Mzb2v1rCEqB68LoGj1DuWSuR8c3vL+YWAAIkYb7o7nk75R9/wZJfJr7tQjjnBLrkVjIMaMv98CzuqR7SY31zaG1QkD0K9OzAExqlfZgo/8CpvyLcpxZhRG03+QIwvlg8NwYg+Fr92tpnjTM7qcuvgzh4YZfbBG7aKPZoK40q8LxgYkwSQ64Zu+VMH2fx6yeIF6ua3TjTSUnU71yVU30Y8coVQPSEOi0GHXo60mfckoY6gOaT73rIwSoh9iEyM4ALxghJU58QSqxy+ZRpBIeJ5TSSv/SKRaR47cctvq7G/rEMqn1EEsWKHtbHTcywJwsmHiDQpaQlrf6509n6oFtPGqaBLDD45MX+aS/AKOoreWVd9qFW57XZ6xIk/K85YZiV/9jSlAVkdi0Uz0MaCa5BrcLh8tx7Icngz4yO3HCPSskpu6M4X6I3dTuiaJ9/1W4B0YzyPPvzYkHvCYZXQj4k6n/gW/ItcLrgQa++HS4nyTr2coKf+fFULT078bypGob6jYUtLAgSUSUa+cKTAIBDOVWJTV4SncKJ0OT4CSkZe3iMimZjw2qB2n99k9Hx9kPrwaO68gayZ9B5PxnYYlgb5UsDkJ7Wk1S1OMqrjvY8thxRQbsNTMfOnInsQA7OPd9KU39XsM9x8bEEiJDoLHeUrex5sNl8PrkfXeTHX9W2qXxS4PonIEh/WvaM6XmxJ2HN/e1LgVlbUfBY3rkMxkitDsb3ue80Xu/hFOVdZpWQ6pWu6VnXBrL5GVpWU3bmXseuk9uDAS+dE51QPiRobwqg41eKOa6eLXBhNdeER+/GU8F3Y3kiUYBt4YyUUaumjEdVniAzW1Q3VeznPHrwqKL5+pNrVeZTLVYwKlQhyF8/z1o50b2H+WFb6qJ7kVcetZ6WNUdoUY5BPOeawES6oZ7wolfidlgFd64qUEHRYIKT5DJ69uoz/c5oaYoqo2fDGgZDxtHyRk8Z0DrV3JKXX6FZAxahkQZfr6tXpeSebzrPB0imgzK2h23qNZdpNKYadOkdk7a1uHTIvgMhdMr6EpRVG8+FqkZeX0n0sXPx9fzETQvtKanUZaV6eISzTF1KAWTMq6wnUt0qofi7NjNr1NzH5VfrjDTEh7aj6tfbV4yvYmlOdO6VDyf0qQsE/ehp0iYd0SPiEU5fzv4nXpgozz5C4xYKRhy/oBmYhSb+WNXURjjmdp8zC/Mk9bZ8pSKO/gjkl2GL6nMOwZlfVx1voiLy4hvBLnowPWEgqeQU1az9zKvRFkWlje43uBZ7DXSrbS1C0dWCtzAQgHSDvLX73eRvECm3DwSUrRUjvDVjARJSUWzGTxg1plESDr9haAXib+pnmXEfavWemsuKLnGp8WfzN9agcIzqE0b0aVPxrbB0Po3p5WDoL3qs4bc91O3CL4xGs3GbIoI5hmWU5mhlyqdPTLhXyfptpXSWhjgMqKqMIv4QbN+X0o9cG6UfRuOqPPmI9MDGcPneE4uTZczC+t/24mIwMZToVGRMJG6q05ZrcBeKDfCkaNVt4U1dxD1Ocn6QOjztLAx9KGZ3q+oIyLDatNd+2LZyEBcdkk+8PChvPdDS9VQw5CQr2lvHHemQwBK4v9YYPV+0kIiv8wOwDBfmMRI9rIzjXMzC5Z8v748Z1oogajW13VgykmyZ3eCh/gwz/OMrXJZ79vGxdpbm0lzxTHjh+kgbvM5x/9uZcj4QW21dO7wr+jnax5dr1rUUdL0K+6qnGQ5O5q/C+T69zlhgHcAFJgTYaYg1A975jcVwVn3QL9mtS280yop4Uhj/m4ie+DVh95uafR8Zt252VIEA+cxnQdqN/GEgufEZBoDpr2/6Q6R2rDAXpvZ7OS8kTUGipKkKrbpCSSuNZuJYQE5qpxXp/wizPPgQ0xcr5gLniSim9tcevfuq/lYmh1ywYXts66yXfiBaS0PEIN3B+Sk603q6JPayoH3eaWMgf07pIcKa35Hu3zrPHh0CpVvg1h/zuU2lDUr2eLpWDDxHv2JvPn6EvnH4kiRIlOK9e0yiaQItOwXKqMb67G4ecbEbey8Ar9RLxxcF21MxBt6ZJ4D/gHbv01EV6xRdw+zga3bM/Nw/gqrrl+20UZ8DeqnUEEJUHR0T7uc0iGpxw00N9atrbomWr5Nm4IqbtGO6J1eMoLV9qtBTbAHvAxbNhn07pZRxo0E8jCWjNlGQvdygr3H0rx3M7qW0RZuimJsPkSbKE/WIoSEZHrAXNKwXR9uWL3OqXvni2aW0tReI4RRThhu/5lYvSQ71WZ3rEfUk1UU3INQ6DKYJhtD7i7lGErNpO6O/UYsMGoHT9dhfSQ7JwA6I+xdXGAZI2g6DrZr7jCk29IEeLN/stx3TZ+rrok48tCP2Th1sY4ocYgKv1y4FEGAzXBeiX/a1pEVZMnSRn2yLxN7RgTD2GFqQZAFWToiFSif3Y2TA2uQbfT0daeDLWtwpmAjz5UhhGiPMP8TP3E/mGlrlSIhuJkiSwlGcmIHt1/k4OY7TeYnfxgG59lfmhPgU9lYDdCL4SH8Fn/NIaNmf5VNuFjKudwu17TBuQn1JVU+OVr+eLm9H9MYn+2qyH6y5uukFPVbp8GA/27LU5+vWZwO8zRVpvn7LESMcrtQ8O2NaMnQQicuyK73CrkWGQnz05jrfvoHnWJKdWkbXpwoWkzUNZB+UdiHH5pezxgWUniraSPmgg2E+maYqmTB5s1uGpNCzQCV2p859XSsJnQTh8E/6Vc1zRszTq2G1zALRaQ7uX1O/RKiVVmY+DhgFUv0WHUwTV3uK5vS9GLfo5Cn5cZ6lOAnWVOJTHhETQECKqG2zIWpP5nK/Hkc/L58XIfqDIAenDxnsThQeqJLhYTboOupR9sBswwyCZ4WXpYNOxFiIz/AwPZXOHbywZ8xSReUiIpRpbNFzbNjioUyUPx7gjPJOIFv/dKMdAsX88I7QaHyf3edvuRAy9Eq/gTSF3quyR/3uUghlB2Zm3wlu2B2nOAyyBqoo1X43NTvj9+D6Eaxu70rsFC9X51/Fih1Erx+okM+K5Y2XYde9UIHoNJg6+T44gvqzJb/uB6lHJ27IHW9TIC3f55TZndOe0nqFKqmziRYfnVbjwXVBUdvYOlFZXiLnOq8p8VxBWqmTwV1Yod1pMTBUOOp+Tej+lmE28cPf9D539GhSr8LmLZROBQinL6mFH17wBTYGR1UslO28kzy8rwSyybF+Z2cT4lk3pQ87tVMWGoZf0IM8yMC/UcjzmMSPOmv8PgIc3FgplbmRzdHJlYW0KZW5kb2JqCjM2IDAgb2JqCjw8Ci9GaWx0ZXIgL0ZsYXRlRGVjb2RlCi9MZW5ndGggODU4Cj4+CnN0cmVhbQp4nG1VTW+jMBC98yu8h0rtIY0N4auKIhkIUg7bVm212msKThcpgYgkh/779ZsZ2t2qB5Ln8Zvxm4exr348Ps9sO7y6WXSr1ZM7DZexcbPy5/YYXF1VQ3M5uP5871zr2mn2dKcex6F5dmd1XW6qTd+dbzx50zf7S+sm1vekwr11/ScF66jrF/d75prZ/jB2Rvs/DDTYL91571nfE5SPqi9RRWm/3Hjqhv5OmVuttQ+s+7YcDujkFMxFjZpP+nZd344iSb1CYGBC1XbNWUb02xy8JUh+fj+d3WHT74ZguVTzJz95Oo/vpPImmD+MrRu7/k1df9Hm554vx+PeQYfSwWqlWrfzJb0H99uDU/Pv2/wgvbwfnQppbFhZM7TudNw2btz2by5Yar1Sy7peBa5vv8yZiFNedxN37bm69j+hjvJVsDRINiEFTIlAjEDCgcgHQgOMgNYe+0DmcVxzIPOBBIyUKusEjByMPEfApGCUWKXiGh4HywqMilMqMNbUhKbAGowaRWtOqVG0RkpdcgApdYUA1/AY7U995oup7+bPdhSLvDgU1oZwsQBG4zosE+CIcAUT9II4FsvomOMVcMLYAqecmwJnHCd+zrk1sOU4nNYFr0uckuMFcMVeo6aJOBdxwxoKwilxNL0g9jWCJ4brR9BguH6S4MG4/BzTm64+x1Rn/Q9/4tT/x8AL4V24CGkvsA4DbqIZo59UdgM8yshr46312DCG11nIGNqyiDHqZwvGa2Dy2pAXWcIY9bOUMXEy7h8aMvGC1iUvzAK+ZAVjaM5KxvAoqxhTferfxNgTWc0YOnPWH2PdnPXH4Oesn/ZQzvpj6MlZf0K5rD9B7znrT4nP+hPis84UmnPWmeId56wzolzWGVEu6zT0YbHPFr1Y8Rk9WvE5BhafiSM+Yy0rPmNfWvEZ61rxGX5a8Zk44jN6t+Iz9FvxGTqt+IzerfgM36z4TPXFZ+i34jN0FuIz1i3EZ/AL8Rn8QnyGnkJ8plzxGb0X4jPxxWfiZ3wyEJazCL0U4j96KcR/7MNC/Kea/K1YqsnfSUF1xH9wKl4rhg8Vx+MID44mmSPMc1UtJxSdSDiqcbV8XAPNZRz9DUH3D537OPG73n1cUcfhiCx66G6b7lOMHurgLwW931MKZW5kc3RyZWFtCmVuZG9iagozNyAwIG9iagpbIDMwNi43IDMwNi43IDc3Ny44IDc2Ni43IDc3Ny44IDUxMS4xIDc2Ni43IDc0My4zIDcwMy45IDcxNS41IDc1NSA2NzguMyA2NTIuOCA3NzMuNiA3NDMuMyAzODUuNSA1MjUgNzY4LjkgNjI3LjIgODk2LjcgNzQzLjMgNzY2LjcgNjc4LjMgNzY2LjcgNzI5LjQgNTYyLjIgNzE1LjUgNzQzLjMgNzQzLjMgOTk4LjkgNzQzLjMgNzQzLjMgNjEzLjMgMzA2LjcgNTAwIDMwNi43IDU1NS41IDc0My4zIDMwNi43IDUxMS4xIDQ2MCA0NjAgNTExLjEgNDYwIDMwNi43IDQ2MCA1MTEuMSAzMDYuNyAzMDYuNyA0NjAgMjU1LjUgODE3LjggNTYyLjIgNTExLjEgNTExLjEgNDYwIDQyMS43IDQwOC45IDMzMi4yIF0KZW5kb2JqCjM4IDAgb2JqCjw8Ci9CYXNlRm9udCAvR1RGVVpIK0xNTWF0aFN5bWJvbHMxMC1SZWd1bGFyCi9FbmNvZGluZyAzOSAwIFIKL0ZpcnN0Q2hhciAyCi9Gb250RGVzY3JpcHRvciA0MCAwIFIKL0xhc3RDaGFyIDIKL1N1YnR5cGUgL1R5cGUxCi9Ub1VuaWNvZGUgNDIgMCBSCi9UeXBlIC9Gb250Ci9XaWR0aHMgNDMgMCBSCj4+CmVuZG9iagozOSAwIG9iago8PAovRGlmZmVyZW5jZXMgWyAyIC9tdWx0aXBseSBdCi9UeXBlIC9FbmNvZGluZwo+PgplbmRvYmoKNDAgMCBvYmoKPDwKL0FzY2VudCA3NTAKL0NhcEhlaWdodCA2ODMKL0NoYXJTZXQgKFwwNTdtdWx0aXBseSkKL0Rlc2NlbnQgLTE5NAovRmxhZ3MgNAovRm9udEJCb3ggWyAtMjkgLTk2MCAxMTE2IDc3NSBdCi9Gb250RmlsZSA0MSAwIFIKL0ZvbnROYW1lIC9HVEZVWkgrTE1NYXRoU3ltYm9sczEwLVJlZ3VsYXIKL0l0YWxpY0FuZ2xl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IG4gCjAwMDAwMDE0OTIgMDAwMDAgbiAKMDAwMDAwMTcyNiAwMDAwMCBuIAowMDAwMDA0NzExIDAwMDAwIG4gCjAwMDAwMDQ4NDEgMDAwMDAgbiAKMDAwMDAwNTAyNSAwMDAwMCBuIAowMDAwMDA1NDIyIDAwMDAwIG4gCjAwMDAwMDU4MjAgMDAwMDAgbiAKMDAwMDAzMTIxMCAwMDAwMCBuIAowMDAwMDMyMTQyIDAwMDAwIG4gCjAwMDAwMzI2OTAgMDAwMDAgbiAKMDAwMDAzMjg3NyAwMDAwMCBuIAowMDAwMDMzNTM2IDAwMDAwIG4gCjAwMDAwNjc2OTQgMDAwMDAgbiAKMDAwMDA2ODYyNCAwMDAwMCBuIAowMDAwMDY5MjA2IDAwMDAwIG4gCjAwMDAwNjkzOTAgMDAwMDAgbiAKMDAwMDA2OTg3MiAwMDAwMCBuIAowMDAwMDk4MzI4IDAwMDAwIG4gCjAwMDAwOTkyNjAgMDAwMDAgbiAKMDAwMDA5OTgyMyAwMDAwMCBuIAowMDAwMTAwMDExIDAwMDAwIG4gCjAwMDAxMDAwNzggMDAwMDAgbiAKMDAwMDEwMDg1MSAwMDAwMCBuIAowMDAwMTAwODc3IDAwMDAwIG4gCjAwMDAxMDEwNjMgMDAwMDAgbiAKMDAwMDEwMTM1NCAwMDAwMCBuIAowMDAwMTE0MzY3IDAwMDAwIG4gCjAwMDAxMTUyOTggMDAwMDAgbiAKMDAwMDExNTY1NCAwMDAwMCBuIAowMDAwMTE1ODQ0IDAwMDAwIG4gCjAwMDAxMTU5MTEgMDAwMDAgbiAKMDAwMDExNjE2MCAwMDAwMCBuIAowMDAwMTE4NjA1IDAwMDAwIG4gCjAwMDAxMTk0NjggMDAwMDAgbiAKdHJhaWxlcgo8PAovU2l6ZSA0NAovUm9vdCAzIDAgUgovSW5mbyAxIDAgUgo+PgpzdGFydHhyZWYKMTE5NDk0CiUlRU9GCjMgMSBvYmoKPDwKL1R5cGUgL0NhdGFsb2cKL1BhZ2VzIDIgMCBSCiAvQUYgWzQ1IDAgUl0gL05hbWVzIDw8IC9FbWJlZGRlZEZpbGVzIDw8IC9OYW1lcyBbKENvbnRlbnQgQ3JlZGVudGlhbHMpIDQ1IDAgUl0gPj4gPj4gPj4KZW5kb2JqCjQ0IDAgb2JqCjw8IC9MZW5ndGggMjQyNzggL1R5cGUgL0VtYmVkZGVkRmlsZSAvU3VidHlwZSAvYXBwbGljYXRpb24jMkZjMnBhID4+CnN0cmVhbQoAAF7WanVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAXrBqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjNmYjFlNzcxLWVkNjgtNDViZS05MjJiLTllZTZjZWE0YTRmYQAAAAuganVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAJuWp1bWIAAAAjanVtZEDLDDK7ikidpwsq1vR/Q2kDYzJwYS5pY29uAAAAABdiZmRiAGltYWdlL3N2Zyt4bWwAAAAJd2JpZGI8c3ZnIHdpZHRoPSI3MTYiIGhlaWdodD0iNzE2IiB2aWV3Qm94PSIwIDAgNzE2IDcxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTUwOC43NDkgMzE3LjM5OUM1MTYuNzc3IDI4Ny4zMTQgNTA4Ljk5MSAyNTMuODg0IDQ4NS4zODkgMjMwLjI4MkM0NjEuNzg4IDIwNi42ODEgNDI4LjM2IDE5OC44OTUgMzk4LjI3MyAyMDYuOTIzQzM3Ni4yMzEgMTg0LjkyOCAzNDMuMzkgMTc0Ljk1NiAzMTEuMTQ4IDE4My41OTZDMjc4LjkwNiAxOTIuMjM0IDI1NS40NSAyMTcuMjkyIDI0Ny4zNiAyNDcuMzYxQzIxNy4yOTEgMjU1LjQ1MSAxOTIuMjMzIDI3OC45MSAxODMuNTk1IDMxMS4xNDlDMTc0Ljk1NyAzNDMuMzkxIDE4NC45MjcgMzc2LjIzMiAyMDYuOTI0IDM5OC4yNzRDMTk4Ljg5NiA0MjguMzU5IDIwNi42ODMgNDYxLjc4OSAyMzAuMjg0IDQ4NS4zOTFDMjUzLjg4NSA1MDguOTkyIDI4Ny4zMTMgNTE2Ljc3OSAzMTcuNDAxIDUwOC43NUMzMzkuNDQyIDUzMC43NDUgMzcyLjI4NiA1NDAuNzE3IDQwNC41MjUgNTMyLjA3OUM0MzYuNzY3IDUyMy40NDEgNDYwLjIyMyA0OTguMzg0IDQ2OC4zMTMgNDY4LjMxNUM0OTguMzgzIDQ2MC4yMjQgNTIzLjQ0IDQzNi43NjYgNTMyLjA3OCA0MDQuNTI2QzU0MC43MTYgMzcyLjI4NSA1MzAuNzQ3IDMzOS40NDMgNTA4Ljc0OSAzMTcuNDAyVjMxNy4zOTlaTTQ3MC44OTkgMjQ0Ljc3NkM0ODYuODkyIDI2MC43NyA0OTMuNDg4IDI4Mi42MDEgNDkwLjY4NyAzMDMuNDEyTDQxNS41NzcgMjYwLjA0NkM0MTIuNDExIDI1OC4yMTggNDA4LjUwOSAyNTguMjE4IDQwNS4zNDUgMjYwLjA0NkwzMTcuNDAxIDMxMC44MlYyNzcuNTI2QzMxNy40MDEgMjc1LjE5MSAzMTguNjUyIDI3My4wMDUgMzIwLjY3NiAyNzEuODM3TDM4Ny42NDQgMjMzLjE3NEM0MTQuMTc4IDIxOC4zNTMgNDQ4LjM0NiAyMjIuMjIzIDQ3MC45MDEgMjQ0Ljc3Nkg0NzAuODk5Wk0zNTcuODM3IDMxMS4xNDRMMzk4LjI3NSAzMzQuNDkxVjM4MS4xODVMMzU3LjgzNyA0MDQuNTMyTDMxNy4zOTggMzgxLjE4NVYzMzQuNDkxTDM1Ny44MzcgMzExLjE0NFpNMjY0Ljc3NiAyNjkuNjkzQzI2NS4yMDcgMjM5LjMwNSAyODUuNjQ0IDIxMS42NDkgMzE2LjQ1MyAyMDMuMzkzQzMzOC4zIDE5Ny41NCAzNjAuNTA1IDIwMi43NDQgMzc3LjEyNyAyMTUuNTczTDMwMi4wMTQgMjU4LjkzN0MyOTguODQ4IDI2MC43NjQgMjk2Ljg5OCAyNjQuMTQ0IDI5Ni44OTggMjY3Ljc5OFYzNjkuMzQ2TDI2OC4wNjUgMzUyLjY5OUMyNjYuMDQzIDM1MS41MzEgMjY0Ljc3NiAzNDkuMzUzIDI2NC43NzYgMzQ3LjAxN1YyNjkuNjkxVjI2OS42OTNaTTIwMy4zOTEgMzE2LjQ1NEMyMDkuMjQ0IDI5NC42MDggMjI0Ljg1NCAyNzcuOTc4IDI0NC4yNzYgMjY5Ljk5OVYzNTYuNzNDMjQ0LjI3NiAzNjAuMzg0IDI0Ni4yMjYgMzYzLjc2MyAyNDkuMzkyIDM2NS41OTFMMzM3LjMzNyA0MTYuMzY1TDMwOC41MDMgNDMzLjAxM0MzMDYuNDgxIDQzNC4xODEgMzAzLjk2MSA0MzQuMTg4IDMwMS45MzkgNDMzLjAyTDIzNC45NzEgMzk0LjM1N0MyMDguODY4IDM3OC43ODkgMTk1LjEzOCAzNDcuMjYxIDIwMy4zOTEgMzE2LjQ1NFpNMjQ0Ljc3NSA0NzAuOUMyMjguNzgxIDQ1NC45MDYgMjIyLjE4NiA0MzMuMDc1IDIyNC45ODYgNDEyLjI2NEwzMDAuMDk2IDQ1NS42M0MzMDMuMjYzIDQ1Ny40NTcgMzA3LjE2NCA0NTcuNDU3IDMxMC4zMjggNDU1LjYzTDM5OC4yNzMgNDA0Ljg1NlY0MzguMTQ5QzM5OC4yNzMgNDQwLjQ4NSAzOTcuMDIyIDQ0Mi42NzEgMzk0Ljk5NyA0NDMuODM5TDMyOC4wMjkgNDgyLjUwMkMzMDEuNDk1IDQ5Ny4zMjIgMjY3LjMyNyA0OTMuNDUyIDI0NC43NzIgNDcwLjlIMjQ0Ljc3NVpNNDUwLjg5NyA0NDUuOTgyQzQ1MC40NjYgNDc2LjM3MSA0MzAuMDI5IDUwNC4wMjcgMzk5LjIyIDUxMi4yODNDMzc3LjM3MyA1MTguMTM2IDM1NS4xNjggNTEyLjkzMiAzMzguNTQ3IDUwMC4xMDJMNDEzLjY1OSA0NTYuNzM4QzQxNi44MjYgNDU0LjkxMSA0MTguNzc1IDQ1MS41MzIgNDE4Ljc3NSA0NDcuODc3VjM0Ni4zMjlMNDQ3LjYwOSAzNjIuOTc3QzQ0OS42MzEgMzY0LjE0NSA0NTAuODk3IDM2Ni4zMjMgNDUwLjg5NyAzNjguNjU5VjQ0NS45ODVWNDQ1Ljk4MlpNNTEyLjI4MiAzOTkuMjIxQzUwNi40MjkgNDIxLjA2OCA0OTAuODE5IDQzNy42OTcgNDcxLjM5NyA0NDUuNjc2VjM1OC45NDZDNDcxLjM5NyAzNTUuMjkyIDQ2OS40NDggMzUxLjkxMiA0NjYuMjgxIDM1MC4wODVMMzc4LjMzNiAyOTkuMzExTDQwNy4xNyAyODIuNjYzQzQwOS4xOTIgMjgxLjQ5NSA0MTEuNzEyIDI4MS40ODcgNDEzLjczNCAyODIuNjU1TDQ4MC43MDIgMzIxLjMxOEM1MDYuODA1IDMzNi44ODcgNTIwLjUzNiAzNjguNDE1IDUxMi4yODIgMzk5LjIyMVoiIGZpbGw9ImJsYWNrIi8+Cjwvc3ZnPgoAAAEQanVtYgAAAClqdW1kY2JvcgARABCAAACqADibcQNjMnBhLmFjdGlvbnMudjIAAAAA32Nib3KiZ2FjdGlvbnOBpGZhY3Rpb25sYzJwYS5jcmVhdGVkcWRpZ2l0YWxTb3VyY2VUeXBleEZodHRwOi8vY3YuaXB0Yy5vcmcvbmV3c2NvZGVzL2RpZ2l0YWxzb3VyY2V0eXBlL3RyYWluZWRBbGdvcml0aG1pY01lZGlhbXNvZnR3YXJlQWdlbnSiZG5hbWVlZ3B0LTZndmVyc2lvbmVncHQtNmR3aGVueBsyMDI2LTEwLTIzVDEwOjUyOjUzLjk2NzI5OVpyYWxsQWN0aW9uc0luY2x1ZGVk9AAAAKZqdW1iAAAAKGp1bWRjYm9yABEAEIAAAKoAOJtxA2MycGEuaGFzaC5kYXRhAAAAAHZjYm9ypWpleGNsdXNpb25zgaJlc3RhcnQaAAHXYmZsZW5ndGgZXtZkbmFtZW5qdW1iZiBtYW5pZmVzdGNhbGdmc2hhMjU2ZGhhc2hYINpBgqlTo0R3b/McCZDLIaXnJduJWEWgcEqo/VtgrFUsY3BhZEAAAAKJanVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAlpjYm9ypmppbnN0YW5jZUlEeCx4bXA6aWlkOmVkNWRjZTQyLTQ3MGItNDZjNS1hZDA5LWYxYmQ4YWEyMjBjMnRjbGFpbV9nZW5lcmF0b3JfaW5mb6NkbmFtZWdDaGF0R1BUZGljb26iY3VybHgkc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pY29uZGhhc2hYIHU+8D1XBTGSs6hO60we+8GMGHS3J3fW0DYCx2U2EePxa3NwZWNWZXJzaW9uZTIuMi4waXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTozZmIxZTc3MS1lZDY4LTQ1YmUtOTIyYi05ZWU2Y2VhNGE0ZmEvYzJwYS5zaWduYXR1cmVyY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseCRzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmljb25kaGFzaFggdT7wPVcFMZKzqE7rTB77wYwYdLcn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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2WQEAUkbR1yHoZKJ4JfSP6HKgOTvzGRJ1TEFcvsx55oPzw71roiyl9QyWV5SJ9QFHbTDMHK/gLuVsnZXhfEAyRwN9CwCwDVu/jvJnFlpObyVfJ+T0/qZIYN9oA4Xo/77Abk7Lezu2koBAIi/91x6Bl19lbbicSBnUVivlvICpBLHEyD3T65koK95QjCN3+ueudgmveBtGzAhgI4lvlpNERoG6htbPg+W2wkQOehAytWXLnpjgMluRQ2LqUlgWcgOtTtpk8Qc7qn7YzIJEc+pCBEtkkaBmW3Th+trD6VuW9xWPLqiFVLOoaqqVzS57fOcobacoWFUnz6zhPzwuzvO7udyjOQplbmRzdHJlYW0KZW5kb2JqCjQ1IDAgb2JqCjw8IC9BRlJlbGF0aW9uc2hpcCAvQzJQQV9NYW5pZmVzdCAvRGVzYyAoQ29udGVudCBDcmVkZW50aWFscykgL0YgKENvbnRlbnQgQ3JlZGVudGlhbHMpIC9FRiA8PCAvRiA0NCAwIFIgPj4gL1N1YnR5cGUgKGFwcGxpY2F0aW9uL2MycGEpIC9UeXBlIC9GaWxlc3BlYyAvVUYgKENvbnRlbnQgQ3JlZGVudGlhbHMpID4+CmVuZG9iagp4cmVmCjMgMQowMDAwMTIwNDU0IDAwMDAxIG4gCjQ0IDIKMDAwMDEyMDU4OSAwMDAwMCBuIAowMDAwMTQ0OTcwIDAwMDAwIG4gCnRyYWlsZXIKPDwgL1NpemUgNDYgL1Jvb3QgMyAxIFIgL1ByZXYgMTE5NDk0ID4+CnN0YXJ0eHJlZgoxNDUxNjYKJSVFT0YK`,fu={"mod-1":{code:`DS-MOD-101`,title:`Module 1: Introduction to Data Science`,category:`Introduction to Data Science`,leadSummary:`Foundational principles of Data Science, lifecycle phases, interactive computing environments in Python, high-performance numerical computing with NumPy, structured tabular manipulation with Pandas, descriptive statistics, and ethical governance standards.`,topics:[{number:1,title:`Data Science Lifecycle, Multidisciplinary Foundations & Problem Formulation`,unit:`Unit I: Foundations & The Data Science Lifecycle`,concept:`Data Science is an empirical, multidisciplinary discipline positioned at the intersection of Domain Knowledge, Mathematical & Statistical Modeling, and Computer Science / Software Engineering. 

The canonical Data Science Lifecycle comprises seven iterative stages:
1. Problem Formulation: Translating ambiguous institutional or industrial questions into quantifiable statistical hypotheses and evaluation metrics (e.g., RMSE, F1-Score, ROC-AUC).
2. Data Discovery & Acquisition: Ingesting relevant primary and secondary telemetry from databases, APIs, message queues, and sensor arrays.
3. Data Hygiene & Preprocessing: Handling missing values, reconciling contradictory schema definitions, removing duplicate records, and normalising datatypes.
4. Exploratory Data Analysis (EDA): Uncovering underlying distributions, identifying co-linear features, visualizing correlations, and auditing data quality.
5. Feature Engineering & Representation: Transforming raw variables into predictive signals using vectorization, categorical encoding, polynomial interaction, and scaling.
6. Modeling & Validation: Training machine learning models or statistical estimators with cross-validation protocols to guard against overfitting and data leakage.
7. Deployment & Continuous Monitoring: Integrating inference pipelines into production microservices with automated drift detection and feedback loops.`,codeExample:`# Problem Formulation & Metric Definition
import numpy as np

def evaluate_predictions(y_true, y_pred):
    """Computes fundamental evaluation metrics for empirical evaluation."""
    mae = np.mean(np.abs(y_true - y_pred))
    rmse = np.sqrt(np.mean((y_true - y_pred) ** 2))
    mape = np.mean(np.abs((y_true - y_pred) / y_true)) * 100
    return {"MAE": mae, "RMSE": rmse, "MAPE_%": mape}

# Example telemetry evaluation
actual = np.array([120.0, 150.0, 180.0, 210.0])
predicted = np.array([125.0, 148.0, 175.0, 220.0])
print("Lifecycle Metrics:", evaluate_predictions(actual, predicted))`,keyPoints:[`Data Science combines Domain Expertise, Statistics/Mathematics, and Computer Science.`,`Problem formulation defines testable hypotheses and quantitative evaluation benchmarks.`,`Iterative lifecycle: Problem Formulation -> Ingestion -> Preprocessing -> EDA -> Modeling -> Deployment.`,`Strict data hygiene and cross-validation prevent catastrophic target leakage.`],labCorrelation:`Experiment 1: Overview and Analytical Problem Formulation`},{number:2,title:`Python Data Science Ecosystem & Interactive Development Environments`,unit:`Unit I: Foundations & The Data Science Lifecycle`,concept:`Python has emerged as the global standard lingua franca for data analytics and artificial intelligence. Its dominance is driven by an extensive, high-performance ecosystem backed by compiled C and Fortran extensions, clean syntax, and rich interactive developer environments.

Key Components of the Scientific Computing Architecture:
- CPython Interpreter: Standard runtime executing bytecode with automatic dynamic typing and memory management.
- WebAssembly (Pyodide): In-browser compilation layer compiling CPython 3.12 and scientific C-extensions to WebAssembly, enabling client-side isolated analytical execution.
- Jupyter Interactive Architecture: Deconstructs computational code into individual reactive cells, combining formatted Markdown prose, LaTeX equations, and graphical visualizations into reproducible .ipynb documents.
- Library Ecosystem: NumPy for memory-contiguous vector math, Pandas for labeled DataFrames, Matplotlib & Seaborn for graphics, and SciPy for optimization.`,codeExample:`# Interactive Environment Setup & Diagnostic Telemetry
import sys
import platform

def environment_diagnostics():
    return {
        "Python_Version": sys.version.split()[0],
        "Platform": platform.system(),
        "Architecture": platform.machine(),
        "Byteorder": sys.byteorder,
        "Max_Int": sys.maxsize
    }

print("Runtime Environment Telemetry:")
for k, v in environment_diagnostics().items():
    print(f"  {k}: {v}")`,keyPoints:[`Python ecosystem relies on optimized compiled C-extensions for performance-critical numeric tasks.`,`Jupyter Notebooks provide reproducible interleaving of prose, code, and visualizations.`,`WebAssembly / Pyodide allows high-performance Python execution directly inside web browsers.`,`Setting random seeds (np.random.seed) guarantees deterministic, reproducible research results.`],labCorrelation:`Workspace Interactive Python 3.12 WebAssembly REPL Kernel`},{number:3,title:`NumPy N-Dimensional Array Architectures, Vectorization & Numerical Broadcasting`,unit:`Unit II: Computational Ecosystem & Numerical Computing with NumPy`,concept:`NumPy is the foundational substrate of numerical computing in Python. The fundamental abstraction is the homogeneous, multidimensional ndarray object.

1. Contiguous Memory Architecture: Unlike standard Python lists that store fragmented pointers to scattered heap objects, NumPy arrays pack homogeneous C primitive datatypes into contiguous, cache-aligned RAM memory blocks.
2. Vectorization (SIMD): Vectorized operations bypass Python interpreter loop overhead by dispatching single instructions across multiple data elements (SIMD - Single Instruction, Multiple Data) through optimized BLAS and LAPACK libraries.
3. Broadcasting Semantics: When applying operations across ndarrays of differing shapes, NumPy automatically broadcasts the smaller array across the larger array's dimensions without copying memory if:
   - Rule 1: Dimensions match exactly, OR
   - Rule 2: One of the dimensions is exactly 1 (in which case it stretches virtually).
4. Strides and Slicing: Slicing an ndarray returns an in-memory view with modified strides rather than creating an expensive duplicate array.`,codeExample:`# NumPy Vectorization and Broadcasting Demonstration
import numpy as np

# 1. Contiguous vector construction
matrix = np.array([[10, 20, 30],
                   [40, 50, 60],
                   [70, 80, 90]], dtype=np.float64)

# 2. Broadcasting a 1D bias vector across all rows
bias = np.array([1.5, 2.5, 3.5]) # Shape (3,) broadcasts to (3, 3)
adjusted = matrix + bias

# 3. Vectorized z-score standardization
column_means = np.mean(adjusted, axis=0)
column_stds = np.std(adjusted, axis=0)
standardized = (adjusted - column_means) / column_stds

print("Broadcasted Matrix:\\n", adjusted)
print("Standardized Matrix:\\n", np.round(standardized, 3))`,keyPoints:[`NumPy ndarray stores contiguous homogeneous elements for maximum CPU L1/L2 cache locality.`,`Vectorization eliminates Python for-loops by utilizing SIMD hardware vector instructions.`,`Broadcasting enables arithmetic between arrays of differing shapes without allocating duplicate memory.`,`Array slicing generates memory views sharing buffer pointers unless explicit .copy() is invoked.`],labCorrelation:`Experiment 1 - Task 1A: NumPy Vector Arrays & Mathematical Computations`},{number:4,title:`Pandas Series and DataFrame Structures, Indexing, Slicing & Attribute Inspection`,unit:`Unit II: Computational Ecosystem & Numerical Computing with NumPy`,concept:`Pandas delivers high-performance, expressive data structures engineered for labeled and relational tabular datasets.

1. Core Data Structures:
   - Series: 1-dimensional labeled array capable of holding any data type, backed by a NumPy 1D array and an explicit Index object.
   - DataFrame: 2-dimensional labeled matrix composed of aligned Series sharing an Index and column headers.
2. Indexing Mechanisms:
   - .loc[]: Label-based indexing. Endpoints are inclusive (e.g., df.loc['A':'C', 'Salary']).
   - .iloc[]: Integer position-based indexing (0 to N-1). Endpoints follow standard Python half-open intervals where the stop boundary is exclusive (e.g., df.iloc[0:5, 1:4]).
   - Boolean Indexing: Subsetting rows using vectorized conditional series (e.g., df[df['Score'] >= 85]).
3. Attribute Inspection:
   - df.shape: Returns (num_rows, num_cols) tuple.
   - df.dtypes: Displays data types of all columns.
   - df.info(): Memory consumption, column counts, and non-null audit.
   - df.describe(): Automated parametric and non-parametric summary metrics.`,codeExample:`# Pandas DataFrame Construction, Indexing & Slicing
import pandas as pd

records = {
    'Candidate': ['Pradyumna', 'Aditya', 'Sneha', 'Rahul', 'Pooja'],
    'Department': ['Data Science', 'AI & ML', 'Data Science', 'Cyber Security', 'Data Science'],
    'Score': [94, 88, 92, 79, 96],
    'LabCompleted': [True, True, True, False, True]
}

df = pd.DataFrame(records)

# Explicit label vs position indexing
top_candidates = df.loc[df['Score'] >= 90, ['Candidate', 'Department', 'Score']]
position_sample = df.iloc[0:3, [0, 2]]

print("Top Scoring Cohort (.loc):\\n", top_candidates)
print("\\nFirst 3 Records (.iloc):\\n", position_sample)
print("\\nDataset Schema Telemetry:\\nShape:", df.shape, "| Missing Values:", df.isnull().sum().to_dict())`,keyPoints:[`Series is a labeled 1D array; DataFrame is a 2D tabular matrix of aligned Series.`,`loc[] uses labels and inclusive endpoints; iloc[] uses integer positions with exclusive stop endpoints.`,`Boolean masking enables vectorized row filtering without iteration.`,`df.info() and df.describe() provide instantaneous structural and statistical schema telemetry.`],labCorrelation:`Experiment 1 - Task 1B: Pandas DataFrame Construction & Exploratory Data Inspection`},{number:5,title:`Descriptive Statistics: Measures of Central Tendency, Dispersion & Exploratory Distributions`,unit:`Unit III: Tabular Data Structures with Pandas & Exploratory Diagnostics`,concept:`Descriptive statistics synthesize voluminous observation sets into compact mathematical representations characterizing distribution location, spread, and shape.

1. Measures of Central Tendency:
   - Mean (x̄): Arithmetic average; sensitive to extreme outliers: x̄ = (Σ x_i) / n.
   - Median: 50th percentile of sorted observations; robust against heavy tails and anomalies.
   - Mode: Most frequently occurring value in discrete or categorical distributions.
2. Measures of Dispersion (Spread):
   - Variance (s²): Mean squared deviation from the sample mean with Bessel's correction: s² = Σ (x_i - x̄)² / (n - 1).
   - Standard Deviation (s): Square root of variance, expressing spread in original measurement units.
   - Interquartile Range (IQR): IQR = Q3 - Q1, capturing the middle 50% of sorted data.
3. Distribution Shape:
   - Skewness: Quantifies asymmetry (positive/right-skewed vs. negative/left-skewed).
   - Kurtosis: Measures tail thickness and outlier propensity relative to Gaussian normal distributions.`,codeExample:`# Descriptive Statistics & Spread Computation
import pandas as pd
import numpy as np

scores = pd.Series([65, 72, 78, 81, 85, 88, 89, 91, 94, 98, 145]) # contains outlier 145

mean_val = scores.mean()
median_val = scores.median()
var_val = scores.var(ddof=1)
std_val = scores.std(ddof=1)
q25, q75 = scores.quantile([0.25, 0.75])
iqr_val = q75 - q25

print(f"Mean: {mean_val:.2f} | Median: {median_val:.2f}")
print(f"Variance: {var_val:.2f} | Standard Deviation: {std_val:.2f}")
print(f"Q1: {q25:.1f} | Q3: {q75:.1f} | IQR: {iqr_val:.1f}")
print(f"Outlier Boundary (> Q3 + 1.5*IQR): {q75 + 1.5 * iqr_val:.1f}")`,keyPoints:[`Mean is sensitive to outliers; Median is the robust measure of central tendency.`,`Bessel's correction (n - 1) provides unbiased sample variance estimation.`,`IQR (Q3 - Q1) characterizes non-parametric spread unaffected by extreme values.`,`Z-score transformation (x - μ) / σ standardizes variables into zero mean and unit variance.`],labCorrelation:`Experiment 1 - Task 1B & Diagnostic Metric Calculator Tool`},{number:6,title:`Data Governance, Ethical Analytics, Reproducibility & Privacy Standards`,unit:`Unit III: Tabular Data Structures with Pandas & Exploratory Diagnostics`,concept:`Modern data science operations require rigorous adherence to algorithmic accountability, privacy preservation, and reproducible research standards.

1. Algorithmic Fairness & Bias:
   - Detecting sampling bias, historical discrimination, and target label bias in training datasets.
   - Auditing disparate impact metrics to ensure models do not disadvantage protected demographic groups.
2. Privacy & Compliance Frameworks:
   - De-identification and anonymization: Stripping Personally Identifiable Information (PII).
   - Compliance with modern data protection acts (DPDP Act, GDPR, HIPAA).
   - Differential Privacy: Adding calibrated mathematical noise (Laplace or Gaussian) to aggregate queries to prevent re-identification attacks.
3. Reproducibility Best Practices:
   - Deterministic execution: Pinning random state seeds across NumPy, SciPy, and ML frameworks.
   - Environment locking: Specifying pinned package dependency trees (requirements.txt, conda environment.yml).
   - Immutable audit logs: Recording model lineage, dataset hash digests, and evaluation benchmarks.`,codeExample:`# Ethical Data De-Identification & Reproducible Seeding
import hashlib
import numpy as np
import pandas as pd

def anonymize_identifier(val, salt="MBU_DS_2026"):
    """Cryptographic SHA-256 pseudonymization of PII."""
    return hashlib.sha256(f"{val}_{salt}".encode()).hexdigest()[:12]

# Reproducibility seed lock
np.random.seed(42)

raw_users = pd.DataFrame({
    'StudentID': ['24102A030078', '24102A030079', '24102A030080'],
    'RawName': ['Pradyumna Devi', 'Candidate B', 'Candidate C'],
    'Score': np.random.randint(75, 100, 3)
})

raw_users['AnonID'] = raw_users['StudentID'].apply(anonymize_identifier)
anonymized_df = raw_users.drop(columns=['StudentID', 'RawName'])
print("Anonymized & Governance-Compliant Dataset:\\n", anonymized_df)`,keyPoints:[`Data governance guarantees data lineage, accountability, and ethical privacy protection.`,`PII must be pseudonymized or stripped before exploratory analysis or model training.`,`Algorithmic auditing guards against disparate impact and proxy discrimination.`,`Deterministic seed locking and immutable logs ensure fully reproducible experimental science.`],labCorrelation:`Official MBU Laboratory Observation Record Sheet & Assessment Rubric`}]},"mod-2":{code:`DS-MOD-102`,title:`Module 2: Data Extraction`,category:`Data Extraction`,leadSummary:`Protocols and engineering pipelines for acquiring, extracting, and ingesting data across heterogeneous sources: relational databases via SQL, RESTful web APIs with authentication, HTML web scraping with BeautifulSoup, semi-structured file parsing, and ethical robot compliance.`,topics:[{number:1,title:`Data Acquisition Pipelines: Primary, Secondary & Third-Party Streaming Sources`,unit:`Unit I: Relational Database Connectivity & SQL Query Extraction`,concept:`Data acquisition constitutes the critical entry point of all modern data engineering pipelines. Telemetry originates from diverse upstream architectures:

1. Data Source Taxonomy:
   - Primary Sources: First-party transactional application logs, IoT telemetry, clickstreams, and telemetry generated directly by institutional platforms.
   - Secondary Sources: Curated internal data warehouses, operational SQL stores, and replicated read-replicas.
   - Third-Party & Streaming: External vendor APIs, public open-data portals, message brokers (Kafka, RabbitMQ), and streaming webhooks.
2. Ingestion Paradigms:
   - Batch Ingestion: Periodic scheduled ETL/ELT pipelines processing historical windows (hourly, nightly).
   - Micro-Batch & Streaming: Event-driven ingestion consuming streaming message records with sub-second latency.
3. Ingestion Reliability:
   - Implementing schema validation, idempotent deduplication, dead-letter queues for corrupted records, and cryptographic payload integrity checks.`,codeExample:`# Simulated Data Ingestion Pipeline with Schema Validation
import json
import time

def ingest_event(payload_str):
    """Validates schema, checks timestamp freshness, and extracts records."""
    try:
        record = json.loads(payload_str)
        required_fields = {'event_id', 'timestamp', 'sensor_val'}
        if not required_fields.issubset(record.keys()):
            raise ValueError(f"Missing required schema keys: {required_fields - record.keys()}")
        print(f"Successfully ingested event {record['event_id']}: Value = {record['sensor_val']}")
        return True
    except Exception as e:
        print(f"Quarantined corrupted payload: {e}")
        return False

# Ingest sample telemetry
valid_json = '{"event_id": "EVT-101", "timestamp": 1775892100, "sensor_val": 42.8}'
invalid_json = '{"event_id": "EVT-102"}'
ingest_event(valid_json)
ingest_event(invalid_json)`,keyPoints:[`Data acquisition extracts raw records across primary, secondary, and streaming channels.`,`Batch pipelines process historical intervals; streaming pipelines ingest low-latency events.`,`Ingestion gateways must enforce schema validation and quarantine corrupted payloads.`,`Idempotency ensures duplicate data transmissions do not pollute downstream storage.`],labCorrelation:`Experiment 2: Data Acquisition Pipelines & Architecture`},{number:2,title:`Relational Database Extraction: SQL Queries, SQLite Connections & DataFrame Loading`,unit:`Unit I: Relational Database Connectivity & SQL Query Extraction`,concept:`Relational databases enforce strict ACID transactions and relational integrity. Python applications extract tabular datasets through database drivers and SQL interfaces.

1. SQLite Database Architecture:
   - Self-contained, serverless, zero-configuration SQL database engine embedded directly inside Python via the standard library sqlite3 module.
   - Supports both in-memory databases (:memory:) for lightning-fast testing and disk-persisted .db files.
2. Relational Query Structure:
   - SELECT, WHERE (filtering), GROUP BY (aggregations), HAVING (group filtering), and JOIN (combining normalized entities).
3. Security & Parameterization:
   - Crucial security mandate: Always use parameterized queries (?) rather than Python f-strings to prevent catastrophic SQL Injection vulnerabilities.
4. Pandas Integration:
   - pd.read_sql_query(sql, conn) automates cursor execution, schema parsing, and conversion into typed DataFrames.`,codeExample:`# SQLite Connection, Parameterized SQL Query & Pandas Ingestion
import sqlite3
import pandas as pd

# 1. Establish database connection in memory
conn = sqlite3.connect(':memory:')
cursor = conn.cursor()

# 2. Schema initialization
cursor.execute('''CREATE TABLE employees (
    id INTEGER PRIMARY KEY,
    name TEXT,
    department TEXT,
    salary REAL
)''')

# 3. Secure parameterized insertion
sample_data = [
    (1, 'Alice', 'Engineering', 95000),
    (2, 'Bob', 'Marketing', 68000),
    (3, 'Charlie', 'Engineering', 105000),
    (4, 'Diana', 'Data Science', 110000)
]
cursor.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', sample_data)
conn.commit()

# 4. Aggregation extraction with Pandas
query = '''
    SELECT department, COUNT(*) as count, AVG(salary) as avg_salary
    FROM employees
    GROUP BY department
    HAVING avg_salary > 70000
'''
df_results = pd.read_sql_query(query, conn)
conn.close()

print("Extracted SQL Aggregation DataFrame:\\n", df_results)`,keyPoints:[`sqlite3 provides a serverless relational engine built directly into Python.`,`Never concatenate raw user strings into SQL queries; always use parameterized bindings (?).`,`pd.read_sql_query() transparently ingests relational query recordsets into DataFrames.`,`Relational JOIN and GROUP BY operations offload heavy filtering to the database engine.`],labCorrelation:`Experiment 2 - Task 2A: Structured Data Extraction from SQLite Database with SQL Queries`},{number:3,title:`RESTful API Consumption: HTTP Methods, Response Headers & JSON Data Normalization`,unit:`Unit II: RESTful Web APIs, JSON/XML Endpoints & Authentication Protocols`,concept:`REST (Representational State Transfer) APIs provide the dominant architectural protocol for consuming web services and data over HTTP.

1. HTTP Protocol Semantics:
   - GET: Safely retrieve resources without mutating server state.
   - POST: Submit data payloads or complex query payloads to create resources.
   - PUT/PATCH: Full or partial updates to existing records.
   - DELETE: Remove targeted resources.
2. HTTP Response Telemetry & Status Codes:
   - 200 OK: Request succeeded, response body contains payload.
   - 400 Bad Request / 401 Unauthorized / 403 Forbidden: Client errors or credential omissions.
   - 429 Too Many Requests: Rate limiting triggered.
   - 500 Internal Server Error: Remote infrastructure fault.
3. Hierarchical JSON Normalization:
   - APIs return nested JSON dictionaries and lists.
   - pd.json_normalize() flattens hierarchical nested JSON keys into standard tabular columns (e.g., user.address.geo.lat -> user_address_geo_lat).`,codeExample:`# REST API Simulation & Nested JSON Normalization
import json
import pandas as pd

# Simulated nested API payload
api_response = {
    "status": 200,
    "page": 1,
    "results": [
        {"id": 101, "name": "Telemetry A", "meta": {"location": "Building 1", "sensor": {"type": "Temperature", "val": 24.5}}},
        {"id": 102, "name": "Telemetry B", "meta": {"location": "Building 2", "sensor": {"type": "Humidity", "val": 65.2}}}
    ]
}

# Normalizing hierarchical nested structures into tabular format
flat_df = pd.json_normalize(api_response['results'], sep='_')
print("Flattened Tabular DataFrame from Nested JSON:\\n", flat_df.to_string())`,keyPoints:[`REST APIs exchange structured payloads (predominantly JSON) over HTTP methods.`,`Status codes communicate outcome (200 Success, 401 Auth Error, 429 Rate Limit).`,`pd.json_normalize() unpacks deeply nested JSON objects into 2D columnar DataFrames.`,`Always inspect response headers (Content-Type, X-RateLimit) before parsing payloads.`],labCorrelation:`Experiment 2 - Task 2B: RESTful JSON API Data Consumption & Normalization`},{number:4,title:`API Authentication: API Keys, Bearer Tokens, Rate Limiting & Pagination Handling`,unit:`Unit II: RESTful Web APIs, JSON/XML Endpoints & Authentication Protocols`,concept:`Production APIs enforce security controls, access quotas, and pagination mechanisms to manage computational resources.

1. Authentication Schemes:
   - API Key in Headers: Passing x-api-key: <token> in request headers.
   - Bearer Authentication (OAuth 2.0): Passing Authorization: Bearer <jwt_token> in the HTTP Authorization header.
2. Rate Limiting Governance:
   - Servers advertise limits in response headers: X-RateLimit-Limit, X-RateLimit-Remaining, and Retry-After.
   - Client applications must implement Exponential Backoff with Jitter: Pausing for 2^attempt + random seconds when receiving HTTP 429.
3. Pagination Architectures:
   - Page/Limit: Requesting ?page=1&limit=50 iteratively until results is empty.
   - Offset/Limit: Requesting ?offset=100&limit=50.
   - Cursor-Based: Passing opaque cursor tokens (?cursor=eyJpZ...) to stream through massive datasets deterministically.`,codeExample:`# Automated API Pagination & Header Configuration Simulation
import time

def simulate_paginated_api_harvest(total_records=120, page_size=50):
    all_data = []
    page = 1
    
    while True:
        # Simulate API call with authorization header
        headers = {'Authorization': 'Bearer sample_jwt_token', 'User-Agent': 'MBU-DataScience-Lab/1.0'}
        start_idx = (page - 1) * page_size
        end_idx = min(start_idx + page_size, total_records)
        
        batch = list(range(start_idx, end_idx))
        if not batch:
            break
            
        all_data.extend(batch)
        print(f"Fetched Page {page}: Ingested {len(batch)} records (Total so far: {len(all_data)})")
        page += 1
        
    return all_data

harvested = simulate_paginated_api_harvest()
print(f"Complete Ingestion Complete: {len(harvested)} records gathered.")`,keyPoints:[`Bearer tokens in the Authorization header provide secure authenticated access.`,`Rate limiting prevents server overload; clients must respect Retry-After headers.`,`Exponential backoff prevents repeated hammering of constrained endpoints.`,`Pagination loops (page, offset, cursor) ensure complete dataset ingestion.`],labCorrelation:`Experiment 2 - Task 2B: API Authentication & Header Configuration`},{number:5,title:`Web Scraping Protocols: BeautifulSoup, HTML DOM Tree Navigation & Tag Filtering`,unit:`Unit III: Web Scraping, HTML DOM Parsing & Semi-Structured Data Pipelines`,concept:`When data is published only as web pages without accessible APIs, automated web scraping parses HTML Document Object Model (DOM) trees into structured tabular datasets.

1. DOM Architecture & Parsing:
   - HTML documents are hierarchical nested trees consisting of tags, attributes, and text nodes.
   - BeautifulSoup parses raw HTML text using fast parsing backends (lxml or html.parser).
2. Traversal & Selection Methods:
   - soup.find('tag', attrs={'class': 'val'}): Finds the first matching DOM element.
   - soup.find_all('tag'): Returns a list of all matching elements.
   - soup.select('div.card > table tr'): Executes standard CSS selectors.
3. Content Extraction & Hygiene:
   - tag.get_text(strip=True): Extracts inner text while stripping whitespace.
   - tag.get('href') / tag['data-id']: Extracts attribute values.
   - Parsing HTML <table> elements into row matrices for direct DataFrame loading.`,codeExample:`# BeautifulSoup HTML Parsing & Tabular Extraction
from bs4 import BeautifulSoup
import pandas as pd

html_doc = """
<html>
  <body>
    <table id="labMetrics">
      <thead><tr><th>Task</th><th>Module</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>Task 1A</td><td>Module 1</td><td>Completed</td></tr>
        <tr><td>Task 2A</td><td>Module 2</td><td>Completed</td></tr>
        <tr><td>Task 3A</td><td>Module 3</td><td>In Progress</td></tr>
      </tbody>
    </table>
  </body>
</html>
"""

soup = BeautifulSoup(html_doc, 'html.parser')
table = soup.find('table', {'id': 'labMetrics'})

rows = []
for tr in table.tbody.find_all('tr'):
    cells = [td.get_text(strip=True) for td in tr.find_all('td')]
    rows.append(cells)

scraped_df = pd.DataFrame(rows, columns=['Task', 'Module', 'Status'])
print("Scraped Table Extracted from HTML:\\n", scraped_df)`,keyPoints:[`BeautifulSoup parses raw HTML strings into navigable hierarchical DOM trees.`,`CSS selectors (.select()) and tag filtering (.find(), .find_all()) extract targeted elements.`,`Always strip whitespace and decode HTML entities during text extraction.`,`HTML <table> rows map cleanly into nested lists for pandas DataFrame construction.`],labCorrelation:`Experiment 2: HTML Web Scraping & DOM Parsing`},{number:6,title:`Parsing Semi-Structured Data: JSON, XML, CSV, TSV & Unstructured Text Streams`,unit:`Unit III: Web Scraping, HTML DOM Parsing & Semi-Structured Data Pipelines`,concept:`Data scientists must ingest diverse file formats ranging from flat delimited text to hierarchical tree structures and unstructured logs.

1. Delimited Flat Files:
   - CSV / TSV: Flat comma/tab separated text; pd.read_csv() handles custom delimiters (sep='\\t'), custom headers, and chunksize streaming for gigabyte-scale files.
2. Extensible Markup Language (XML):
   - Hierarchical tag-delimited documents parsed using Python's xml.etree.ElementTree or lxml, querying elements via XPath expressions.
3. JavaScript Object Notation (JSON):
   - Key-value mappings and arrays parsed via json.loads() and json.dumps().
4. Unstructured Text & Log Streaming:
   - Extracting structured attributes from unstructured log strings using regular expressions (re.findall(), named capture groups).`,codeExample:`# Multi-Format Parsing: CSV, JSON & Regex Log Extraction
import json
import re
import pandas as pd
import io

# 1. Delimited text parsing from string stream
csv_data = "id,name,score\\n101,Alice,92\\n102,Bob,85"
df_csv = pd.read_csv(io.StringIO(csv_data))

# 2. Regular expression extraction from server log streams
log_line = "2026-10-12 14:22:10 [INFO] Client 192.168.1.42 latency=45ms status=200"
log_pattern = r"(?P<date>\\d{4}-\\d{2}-\\d{2})\\s(?P<time>\\d{2}:\\d{2}:\\d{2})\\s\\[(?P<level>\\w+)\\]\\sClient\\s(?P<ip>[\\d.]+)\\slatency=(?P<lat>\\d+)ms\\sstatus=(?P<status>\\d+)"
match = re.search(log_pattern, log_line)

print("Parsed CSV DataFrame:\\n", df_csv)
print("\\nParsed Regex Log Telemetry:", match.groupdict())`,keyPoints:[`CSV/TSV files require explicit delimiter and encoding configuration (UTF-8).`,`XML documents use hierarchical nodes queried via XPath expressions.`,`JSON handles nested dictionary mappings parsed via json module.`,`Regular expressions with named capture groups extract structured tokens from raw text logs.`],labCorrelation:`Tools Suite: Dataset Inspector & Custom CSV Ingestion`},{number:7,title:`Ethical Data Extraction, Robots.txt Compliance, Error Handling & Network Resiliency`,unit:`Unit III: Web Scraping, HTML DOM Parsing & Semi-Structured Data Pipelines`,concept:`Professional data engineering enforces strict ethical conduct, legal compliance, and network resiliency when gathering public web data.

1. The Robots Exclusion Standard (robots.txt):
   - Websites publish a /robots.txt file specifying scraping permissions for search crawlers and user agents.
   - Python's urllib.robotparser parses Disallow, Allow, and Crawl-delay directives.
2. Polite Scraping & Server Courtesy:
   - Identifying user agents: Setting descriptive User-Agent headers with contact email.
   - Throttling: Implementing mandatory sleep intervals (time.sleep()) between consecutive requests to prevent Denial-of-Service (DoS).
3. Network Resiliency & Defensive Programming:
   - Setting explicit timeout limits on all socket connections.
   - Catching network exceptions (requests.exceptions.Timeout, ConnectionError).
   - Retrying transient errors using backoff strategies.`,codeExample:`# Ethical Robots.txt Verification & Defensive Request Structure
import urllib.robotparser as rp
import time

def verify_scraping_permission(base_url, target_path, user_agent='*'):
    """Parses robots.txt to verify scraping permissions before requesting."""
    parser = rp.RobotFileParser()
    parser.set_url(f"{base_url.rstrip('/')}/robots.txt")
    try:
        # In actual execution: parser.read()
        print(f"Auditing robots.txt permission for: {target_path}")
        # Simulated verdict
        allowed = True
        return allowed
    except Exception as e:
        print(f"Could not reach robots.txt: {e}")
        return False

can_scrape = verify_scraping_permission("https://example.com", "/public/datasets")
print("Robots.txt Scraping Permitted:", can_scrape)`,keyPoints:[`Always audit /robots.txt using urllib.robotparser before scraping any web domain.`,`Include a clear User-Agent header with contact info to maintain server transparency.`,`Throttle requests with sleep delays to avoid degrading web host performance.`,`Wrap external network operations in defensive try/except blocks with explicit timeouts.`],labCorrelation:`Experiment 2: Ethical Web Data Acquisition & Fault Tolerance`}]},"mod-3":{code:`DS-MOD-103`,title:`Module 3: Data Visualization`,category:`Data Visualization`,leadSummary:`Visual exploration principles, Matplotlib figure and subplot API architecture, statistical charting with Pandas and Seaborn (line, bar, histogram, KDE density, scatter plots), multi-panel FacetGrid conditioning for categorical data, and modern interactive visualization libraries.`,topics:[{number:1,title:`A Brief Matplotlib API Primer (Figure, Axes, Subplots & Artist Hierarchy)`,unit:`Unit I: Matplotlib Core API Primer, Figure Architectures & Subplot Hierarchies`,concept:`Matplotlib is the core graphics engine of the scientific Python ecosystem. Its design is based on an explicit Object-Oriented (OO) rendering hierarchy:

1. Object-Oriented Architecture:
   - Figure: The top-level canvas window or image container.
   - Axes: The individual coordinate system bounding box attached to a Figure that hosts plots, ticks, labels, and titles.
   - Subplots: Multi-panel grids generated via fig, axes = plt.subplots(nrows, ncols).
2. The Artist Hierarchy:
   - Every rendered element (lines, circles, text, axis spines, tick marks) is an Artist instance drawn on the canvas backend.
3. Explicit vs. Implicit (pyplot state-machine):
   - plt.plot() operates as a global state-machine tracking the 'current' figure.
   - The explicit OO style (ax.plot()) provides deterministic control over complex multi-panel figure layouts.
4. Exporting High-Resolution Visuals:
   - plt.savefig('figure.png', dpi=300, bbox_inches='tight') produces publication-ready vectors or high-DPI raster images.`,codeExample:`# Object-Oriented Matplotlib Subplot Architecture
import matplotlib.pyplot as plt
import numpy as np

# 1. Initialize Figure and 2x1 Axes grid
fig, axes = plt.subplots(2, 1, figsize=(8, 6), sharex=True)

x = np.linspace(0, 10, 100)
y1 = np.sin(x)
y2 = np.cos(x)

# 2. Configure Subplot 1 (Sine)
axes[0].plot(x, y1, color='#0284c7', lw=2, label='Sine Wave')
axes[0].set_title('Trigonometric Signal A: Sine')
axes[0].set_ylabel('Amplitude')
axes[0].grid(True, alpha=0.3)
axes[0].legend(loc='upper right')

# 3. Configure Subplot 2 (Cosine)
axes[1].plot(x, y2, color='#e11d48', lw=2, linestyle='--', label='Cosine Wave')
axes[1].set_title('Trigonometric Signal B: Cosine')
axes[1].set_xlabel('Time (seconds)')
axes[1].set_ylabel('Amplitude')
axes[1].grid(True, alpha=0.3)
axes[1].legend(loc='upper right')

plt.tight_layout()
print("Figure created with 2 Axes panels in Object-Oriented hierarchy.")`,keyPoints:[`Figure is the canvas container; Axes is the coordinate system containing data plots.`,`fig, axes = plt.subplots(r, c) enables deterministic multi-panel layout configuration.`,`All visual objects (lines, text, spines) inherit from the base Artist class.`,`Always use tight_layout() and specify dpi=300 and bbox_inches='tight' when saving.`],labCorrelation:`Experiment 5 - Task 5A: Line Plots with Title, Axis Labels, Ticks, Tick Labels, Annotations and Save to File`},{number:2,title:`Plotting with Pandas and Seaborn: Line Plots & Temporal Trend Analysis`,unit:`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,concept:`Line plots are ideal for illustrating ordered continuous data, temporal time series, and longitudinal trend trajectories.

1. High-Level Pandas Plotting:
   - Calling df.plot(kind='line') maps DataFrame indexes to the horizontal axis and columnar series to distinct lines, automatically populating the legend.
2. Statistical Line Plots with Seaborn:
   - sns.lineplot(data=df, x='Date', y='Metric', hue='Category') automates aggregation across replicate observations.
   - Automatically computes and shades 95% bootstrap confidence bands around trend lines.
3. Temporal Formatting:
   - Converting date strings to pd.to_datetime() allows Matplotlib to format date ticks cleanly without manual strings.`,codeExample:`# Seaborn Line Plot with Automated Confidence Intervals
import seaborn as sns
import pandas as pd
import numpy as np

# Create synthetic time-series with replicate groups
np.random.seed(42)
dates = pd.date_range('2026-01-01', periods=30, freq='D')
data = []
for d in dates:
    for cat in ['Alpha', 'Beta']:
        base = 100 if cat == 'Alpha' else 120
        noise = np.random.normal(0, 5)
        data.append({'Date': d, 'Category': cat, 'Value': base + noise + (d.day * 0.5)})

df_trends = pd.DataFrame(data)

# Summary of trends
print("Longitudinal Series Preview:\\n", df_trends.head(4))
print("\\nSeaborn lineplot maps hue='Category' and automatically calculates confidence intervals.")`,keyPoints:[`Line plots visualize continuous temporal continuity and longitudinal changes over time.`,`Pandas df.plot() uses DataFrame index and column labels directly.`,`Seaborn lineplot() aggregates replicate values and plots shaded 95% bootstrap confidence bands.`,`Datetime indices allow automated date locator and formatter ticks.`],labCorrelation:`Experiment 5 - Task 5A & Experiment 6: Longitudinal Time-Series Line Plots & Trend Decomposition`},{number:3,title:`Bar Plots: Categorical Comparisons, Grouped & Stacked Representations`,unit:`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,concept:`Bar plots represent discrete categorical levels along one axis and numerical magnitudes or summary statistics along the other.

1. Vertical vs. Horizontal Bar Charts:
   - Vertical bars are standard for small category sets.
   - Horizontal bars (sns.barplot(y='Category')) prevent label collisions when category names are long.
2. Grouped Bar Charts:
   - Subdividing categories using the hue parameter (e.g., comparing Department sales grouped by Year).
3. Stacked Bar Charts:
   - Illustrating part-to-whole compositional proportions using df.plot(kind='bar', stacked=True).
4. Statistical Estimators:
   - Seaborn's barplot calculates an estimator (mean by default) and displays parametric or bootstrap error bars indicating uncertainty.`,codeExample:`# Grouped & Stacked Bar Charts
import pandas as pd
import seaborn as sns

data = {
    'Department': ['DS', 'DS', 'AI', 'AI', 'Cyber', 'Cyber'],
    'Gender': ['F', 'M', 'F', 'M', 'F', 'M'],
    'Headcount': [45, 55, 40, 60, 30, 70]
}
df_bar = pd.DataFrame(data)

# Cross-tabulation for stacked plotting
pivot_table = df_bar.pivot(index='Department', columns='Gender', values='Headcount')
print("Pivoted Cross-Tabulation for Stacked Bars:\\n", pivot_table)
print("\\nGrouped bar plots compare sub-groups; stacked bars illustrate compositional shares.")`,keyPoints:[`Bar plots display numerical comparisons across discrete categorical factor levels.`,`Use horizontal bar plots when category labels are long to maintain readability.`,`Grouped bar charts compare sub-groups side-by-side using semantic hue encodings.`,`Stacked bar charts visualize compositional proportions summing to a total.`],labCorrelation:`Experiment 5 - Task 5B: Categorical Comparisons via Grouped & Stacked Bar Charts`},{number:4,title:`Histograms and Density Plots (Kernel Density Estimation & Empirical Distributions)`,unit:`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,concept:`Understanding the empirical distribution of continuous features is essential for exploratory data analysis.

1. Histograms:
   - Binning continuous observations into non-overlapping intervals and counting frequency occurrences.
   - Binning parameter selection (Sturges' rule, Freedman-Diaconis rule) dictates resolution.
2. Kernel Density Estimation (KDE):
   - Overcomes discrete bin boundary artifacts by centering a smooth Gaussian kernel over each data point.
   - Generates a continuous, differentiable probability density function whose area integrates to 1.0.
3. Combined Visualizations:
   - sns.histplot(df['Score'], kde=True, stat='density') simultaneously displays discrete empirical bins alongside the smooth theoretical KDE curve.`,codeExample:`# Histogram & KDE Density Estimation
import numpy as np
import pandas as pd

# Generate bimodal distribution
np.random.seed(42)
group1 = np.random.normal(65, 8, 300)
group2 = np.random.normal(85, 6, 200)
scores = np.concatenate([group1, group2])

df_dist = pd.DataFrame({'Score': scores})
counts, edges = np.histogram(scores, bins=10)

print(f"Bimodal Dataset: N={len(scores)} | Mean={scores.mean():.2f} | Std={scores.std():.2f}")
print("Frequency Counts across 10 Bins:", counts)
print("KDE smooths these discrete bins into a continuous probability curve.")`,keyPoints:[`Histograms count observations within discrete, non-overlapping bins.`,`Kernel Density Estimation (KDE) fits smooth continuous probability curves over data.`,`Freedman-Diaconis binning balances bias and variance against outliers.`,`Visual inspection exposes unimodal, bimodal, skewed, and heavy-tailed distribution shapes.`],labCorrelation:`Experiment 5 - Task 5C: Empirical Distribution Modeling via Histograms & KDE Density`},{number:5,title:`Scatter Plots: Bivariate Correlations, Bubble Sizes & Regression Trends`,unit:`Unit II: Statistical Graphics with Pandas & Seaborn (Line, Bar, Histogram, Density & Scatter Plots)`,concept:`Scatter plots display pairwise continuous observations on Cartesian coordinates, revealing bivariate correlations, clusters, and functional relationships.

1. Bivariate Correlation Analysis:
   - Visualizing linear associations, heteroscedasticity, non-linear relationships, and isolated outlier points.
2. Multi-Dimensional Encodings:
   - Color / Hue: Represents a third categorical or continuous variable.
   - Size (Bubble Plot): Represents a fourth magnitude variable via marker diameter.
   - Style: Differentiates categories via marker shapes (circles, triangles, crosses).
3. Regression Overlay:
   - sns.regplot() fits Ordinary Least Squares (OLS) regression lines with shaded 95% confidence intervals.
4. Overplotting Solutions:
   - When plotting dense datasets (N > 10,000), use alpha transparency, jittering, or hexagonal 2D binning (plt.hexbin).`,codeExample:`# Bivariate Scatter & Linear Regression Fitting
import pandas as pd
import numpy as np

np.random.seed(42)
exp = np.linspace(1, 15, 50)
salary = 35000 + (exp * 6500) + np.random.normal(0, 8000, 50)
projects = np.random.randint(2, 12, 50)

df_scatter = pd.DataFrame({'Experience': exp, 'Salary': salary, 'Projects': projects})

# Correlation analysis
corr = df_scatter['Experience'].corr(df_scatter['Salary'])
print(f"Bivariate Pearson Correlation: r = {corr:.3f}")
print("Scatter plots map continuous pairs; regression lines show central linear trends.")`,keyPoints:[`Scatter plots reveal bivariate associations, non-linear patterns, and cluster structures.`,`Bubble charts encode additional variables via marker size and color hue.`,`sns.regplot() overlays linear regression models with 95% confidence bands.`,`Alpha transparency and hexbinning mitigate overplotting in dense datasets.`],labCorrelation:`Experiment 5 - Task 5D: Bivariate Scatter Analysis & Linear Regression Modeling`},{number:6,title:`Facet Grids and Categorical Data (FacetGrid, Catplot, Box & Violin Plots)`,unit:`Unit III: Multi-Panel Facet Grids, Categorical Analytics & Modern Interactive Visualisation Toolkits`,concept:`Multivariate analysis frequently requires conditioning distributions across multiple discrete categorical subsets (small multiples).

1. FacetGrid Architecture:
   - sns.FacetGrid(df, col='Factor1', row='Factor2') creates a synchronized matrix of subplots filtered by category levels.
2. Unified Catplot Interface:
   - sns.catplot() provides a single high-level API for categorical distribution figures.
3. Box Plots vs. Violin Plots:
   - Box Plot: Visualizes the five-number summary (Min, Q1, Median, Q3, Max) with explicit outlier points beyond 1.5 * IQR whiskers.
   - Violin Plot: Combines a box plot with mirrored KDE density curves, exposing multi-modality that box plots conceal.
4. Strip and Swarm Plots:
   - Display raw observation points jittered across categories to reveal sample size density.`,codeExample:`# Multi-Category Analysis & Box/Violin Representations
import pandas as pd
import numpy as np

# Synthetic multi-department salaries
np.random.seed(42)
departments = ['Data Science', 'Software', 'DevOps']
data = []
for d in departments:
    mean_sal = 95000 if d == 'Data Science' else (85000 if d == 'Software' else 80000)
    sals = np.random.normal(mean_sal, 12000, 40)
    for s in sals:
        data.append({'Dept': d, 'Salary': s})

df_facets = pd.DataFrame(data)
q_summary = df_facets.groupby('Dept')['Salary'].describe()

print("Departmental Distribution Summary:\\n", q_summary[['mean', 'std', '50%', 'min', 'max']])
print("\\nFacetGrids split these distributions into dedicated comparative panels.")`,keyPoints:[`FacetGrid produces small multiples conditioning multivariate data across discrete categories.`,`sns.catplot() unifies box, violin, strip, swarm, and bar plots into a single interface.`,`Box plots communicate quartiles and outliers; violin plots expose multi-modal densities.`,`Swarm plots plot all raw observation points without overlapping markers.`],labCorrelation:`Experiment 5 - Task 5E: Multi-Panel FacetGrid Conditioning & Box/Violin Plots`},{number:7,title:`Other Python Visualisation Tools: Plotly Interactive Figures, Bokeh, Altair & Folium`,unit:`Unit III: Multi-Panel Facet Grids, Categorical Analytics & Modern Interactive Visualisation Toolkits`,concept:`Beyond static figures, modern data science demands interactive web dashboards, declarative grammars, and geospatial cartography.

1. Plotly & Plotly Express:
   - Generates interactive, browser-rendered D3.js and WebGL visualizations.
   - Supports hover tooltips, zoom, pan, category toggles, 3D surface rotations, and export to standalone HTML.
2. Bokeh:
   - Engineered for large-scale streaming datasets and interactive analytics dashboards rendered directly on HTML5 Canvas.
3. Altair (Vega-Lite Grammar):
   - Declarative grammar of graphics defining visual representations through clean, structured JSON specifications.
4. Folium:
   - Python wrapper for Leaflet.js rendering interactive geospatial maps, Choropleths, tile layers, and marker clusters.`,codeExample:`# Declarative & Interactive Specification Simulation
# Simulated Plotly JSON structure
interactive_spec = {
    "type": "scatter",
    "x": [1, 2, 3, 4, 5],
    "y": [10, 25, 18, 32, 45],
    "mode": "lines+markers",
    "marker": {"color": "#38bdf8", "size": 8},
    "layout": {
        "title": "Interactive Client Dashboard",
        "hovermode": "closest"
    }
}

print("Interactive Chart Specification (Plotly / Vega Grammar):")
print(f"Chart Type: {interactive_spec['type']} | Mode: {interactive_spec['mode']}")
print("Enables real-time client zoom, pan, hover tooltips, and HTML export.")`,keyPoints:[`Plotly provides interactive web graphics with hover tooltips, pan, and zoom.`,`Bokeh renders large streaming datasets directly onto browser HTML5 Canvas.`,`Altair provides declarative grammar of graphics specifications in pure JSON.`,`Folium integrates Leaflet.js for interactive geospatial maps and marker clusters.`],labCorrelation:`Tools Suite: Interactive Chart Engine & Telemetry HUD`}]},"mod-4":{code:`DS-MOD-104`,title:`Module 4: Statistical Thinking`,category:`Statistical Thinking`,leadSummary:`Foundational statistical thinking and empirical data analysis: empirical distributions, histogram representation, outlier identification and summary statistics, variance and spread metrics, Probability Mass Functions (PMF) and the class size paradox, DataFrame indexing and filtering, Cumulative Distribution Functions (CDF), percentile-based metrics, random number sampling, and analytic distribution modeling.`,topics:[{number:1,title:`Distributions: Representing and Plotting Histograms, Identifying Outliers & Summarizing Distributions`,unit:`Unit I: Empirical Distributions, Histogram Binning, Outliers & Summary Variance`,concept:`Statistical thinking begins with representing observed variations across samples. An empirical distribution describes the frequency with which different values appear in a dataset.

1. Representing Distributions via Histograms:
   - Dividing the measurement space into contiguous bins and computing frequency counts.
   - Frequency Histograms vs. Normalized Density Histograms (where area sums to 1.0).
2. Binning Mechanics & Bias:
   - Selecting appropriate bin widths: Overly wide bins conceal local features; overly narrow bins introduce noisy sample fluctuations.
   - Freedman-Diaconis rule: bin_width = 2 * IQR * n^(-1/3).
3. Outlier Identification & Data Hygiene:
   - Tukey's Fences: Outliers lie beyond Q1 - 1.5 * IQR or Q3 + 1.5 * IQR.
   - Distinguishing genuine extreme natural events from data entry errors or instrument faults.
4. Summarizing Distributions:
   - Characterizing distributions by location (center), dispersion (spread), skewness (asymmetry), and modality.`,codeExample:`# Empirical Distribution Construction, Binning & Outlier Detection
import numpy as np
import pandas as pd

np.random.seed(42)
data = np.concatenate([np.random.normal(50, 10, 200), np.array([5, 98, 105])]) # injected outliers

q25, q75 = np.percentile(data, [25, 75])
iqr = q75 - q25
lower_fence = q25 - 1.5 * iqr
upper_fence = q75 + 1.5 * iqr

outliers = data[(data < lower_fence) | (data > upper_fence)]
clean_data = data[(data >= lower_fence) & (data <= upper_fence)]

print(f"Sample Size: N={len(data)} | Outliers Detected: {len(outliers)}")
print(f"Tukey Fences: [{lower_fence:.2f}, {upper_fence:.2f}]")
print(f"Identified Outlier Values: {outliers.tolist()}")`,keyPoints:[`An empirical distribution maps observed values to their frequency of occurrence.`,`Freedman-Diaconis binning balances smoothing against sample noise.`,`Tukey's Fences (1.5 * IQR) objectively identify potential distribution outliers.`,`Summary statistics condense complex empirical distributions into interpretable metrics.`],labCorrelation:`Experiment 1 - Task 1B & Experiment 5 - Task 5C: Empirical Distribution Modeling via Histograms`},{number:2,title:`Variance, Standard Deviation, Spread Metrics & Reporting Statistical Results`,unit:`Unit I: Empirical Distributions, Histogram Binning, Outliers & Summary Variance`,concept:`Quantifying statistical dispersion is as vital as measuring central tendency. Without measuring variance, point estimates can be dangerously misleading.

1. Variance (s²):
   - The average squared distance of data points from the sample mean: s² = Σ (x_i - x̄)² / (n - 1).
   - Bessel's correction uses n - 1 in the denominator to correct for downward bias when estimating population variance from a sample.
2. Standard Deviation (s):
   - Square root of variance, returning dispersion back into original measurement units.
3. Robust Non-Parametric Spread Metrics:
   - Median Absolute Deviation (MAD): MAD = median(|x_i - median(x)|). Unaffected by extreme outliers.
   - Interquartile Range (IQR): Distance between 75th and 25th percentiles.
4. Professional Statistical Reporting:
   - Never report the mean in isolation. Always report point estimate ± dispersion and sample size (e.g., Mean: 45.2 ± 6.8 [N=150] or Median: 44.0 [IQR: 12.5]).`,codeExample:`# Sample Variance, Standard Deviation & Robust Dispersion
import numpy as np

telemetry = np.array([22.4, 23.1, 22.8, 24.5, 22.9, 23.0, 38.5]) # contains outlier 38.5

mean_val = np.mean(telemetry)
sample_var = np.var(telemetry, ddof=1) # Bessel correction ddof=1
sample_std = np.std(telemetry, ddof=1)
median_val = np.median(telemetry)
mad_val = np.median(np.abs(telemetry - median_val))

print(f"Standard Metrics (Sensitive to Outliers): Mean = {mean_val:.2f}, Std = {sample_std:.2f}")
print(f"Robust Metrics (Resistant to Outliers):   Median = {median_val:.2f}, MAD = {mad_val:.2f}")
print(f"Professional Report: {median_val:.1f} (MAD: {mad_val:.1f}, N={len(telemetry)})")`,keyPoints:[`Variance measures average squared distance from the mean.`,`Bessel's correction (n - 1 denominator) provides an unbiased sample variance estimator.`,`Standard deviation restores variance into original measurement units.`,`Always report sample size N and dispersion alongside point estimates.`],labCorrelation:`Experiment 1 - Task 1B: Descriptive Statistics & Diagnostic Telemetry`},{number:3,title:`Probability Mass Functions (PMF): Definition, Plotting PMFs & The Class Size Paradox`,unit:`Unit II: Discrete Probability Models, Probability Mass Functions & Paradoxical Sampling`,concept:`A Probability Mass Function (PMF) maps discrete outcomes to their relative probabilities, normalizing frequency counts by sample size N so that Σ P(x) = 1.0.

1. PMF Normalization:
   - Unlike raw frequency counts, PMFs allow fair comparison of distributions between samples of differing sizes.
2. The Class Size Paradox (Observer Perspective Bias):
   - Suppose a university has 35 small classes of 10 students and 5 large classes of 100 students.
   - From the Dean's perspective (unbiased PMF), average class size is: (35*10 + 5*100) / 40 = 21.25 students.
   - However, from a Student's perspective, 500 students experience a class of 100, while only 350 experience a class of 10!
   - The Student-perceived average is: (350*10 + 500*100) / 850 = 62.94 students!
3. Mathematical Formulation of Observer Bias:
   - P_biased(x) = x * P(x) / μ_unbiased.
   - Any sampling scheme where larger groups have higher probability of observation experiences this upward bias.`,codeExample:`# PMF Calculation & The Class Size Paradox
import pandas as pd

class_sizes = [10]*35 + [100]*5 # 35 classes of 10, 5 classes of 100
series = pd.Series(class_sizes)

# 1. Unbiased PMF (Dean's perspective)
pmf_unbiased = series.value_counts(normalize=True).sort_index()
dean_mean = sum(size * prob for size, prob in pmf_unbiased.items())

# 2. Biased PMF (Student's perspective)
pmf_biased = {}
for size, prob in pmf_unbiased.items():
    pmf_biased[size] = size * prob
norm_const = sum(pmf_biased.values())
pmf_biased = {k: v / norm_const for k, v in pmf_biased.items()}
student_mean = sum(size * prob for size, prob in pmf_biased.items())

print("Unbiased PMF (Dean):", dict(pmf_unbiased), f"-> Average: {dean_mean:.2f}")
print("Biased PMF (Student):", {k: round(v, 3) for k, v in pmf_biased.items()}, f"-> Average: {student_mean:.2f}")`,keyPoints:[`A PMF normalizes discrete counts into probabilities that sum to 1.0.`,`PMFs enable direct comparison of samples with differing sizes.`,`The Class Size Paradox demonstrates that observer-based sampling overrepresents larger entities.`,`Biased distributions can be computed mathematically: P_biased(x) = x * P(x) / μ.`],labCorrelation:`Tools Suite & Custom Statistical Thinking Workspace`},{number:4,title:`DataFrame Indexing, Conditional Masking & Exploratory Cohort Slicing`,unit:`Unit I: Empirical Distributions, Histogram Binning, Outliers & Summary Variance`,concept:`Exploratory data analysis requires isolating specific population sub-cohorts (e.g., treatment vs. control, first-born infants vs. non-first-borns) to test hypotheses.

1. Vectorized Boolean Masks:
   - Combining conditions using & (bitwise AND), | (bitwise OR), and ~ (bitwise NOT).
   - Parentheses are mandatory around each clause due to Python operator precedence: (df['Age'] > 20) & (df['Score'] >= 85).
2. Explicit Indexing with .loc[]:
   - Slicing rows and columns simultaneously using label coordinates: df.loc[mask, ['Feature1', 'Feature2']].
3. Cohort Comparison:
   - Extracting complementary cohorts and comparing their distributions, means, and percentiles to establish whether significant differences exist.`,codeExample:`# Cohort Slicing & Comparative Group Telemetry
import pandas as pd
import numpy as np

np.random.seed(42)
df_cohort = pd.DataFrame({
    'Cohort': np.random.choice(['Control', 'Treatment'], 100),
    'Age': np.random.randint(18, 65, 100),
    'Outcome': np.random.normal(50, 10, 100)
})

# Isolate Treatment cohort aged over 30
mask = (df_cohort['Cohort'] == 'Treatment') & (df_cohort['Age'] > 30)
treatment_over_30 = df_cohort.loc[mask, 'Outcome']
control_all = df_cohort.loc[df_cohort['Cohort'] == 'Control', 'Outcome']

print(f"Treatment (>30) Cohort: N={len(treatment_over_30)} | Mean Outcome: {treatment_over_30.mean():.2f}")
print(f"Control Cohort:         N={len(control_all)} | Mean Outcome: {control_all.mean():.2f}")`,keyPoints:[`Boolean masking enables high-speed vectorized row filtering.`,`Always wrap compound conditions in parentheses: (cond1) & (cond2).`,`.loc[mask, cols] provides safe in-place selection without chained indexing warnings.`,`Cohort slicing isolates experimental groups for comparative statistical inference.`],labCorrelation:`Experiment 1 - Task 1B & Experiment 4: Hierarchical Slicing & Grouping`},{number:5,title:`Cumulative Distribution Functions (CDF): Limits of PMFs, Representing CDFs & Empirical Probabilities`,unit:`Unit III: Cumulative Distribution Functions, Percentile Metrics & Distribution Modeling`,concept:`While PMFs work well for discrete variables with small ranges, they break down for continuous variables or large datasets where every value appears only once. The Cumulative Distribution Function (CDF) solves this limitation.

1. Limits of PMFs & Histograms:
   - As sample size increases or continuous precision increases, probability mass spreads thinly across hundreds of values, resulting in noisy, unreadable PMFs.
   - Histograms introduce arbitrary bin boundary subjectivity.
2. The Cumulative Distribution Function (CDF):
   - Defined as: CDF(x) = P(X ≤ x).
   - Monotonically non-decreasing step function mapping data values x to cumulative probabilities in [0.0, 1.0].
3. Empirical CDF (ECDF) Calculation:
   - Sort N observations in ascending order: x_(1) ≤ x_(2) ≤ ... ≤ x_(n).
   - Assign cumulative probability i / N to each sorted observation x_(i).
4. Direct Probability Lookups:
   - Median: Value where CDF(x) = 0.5.
   - Interquartile Range: Range between CDF(x) = 0.25 and CDF(x) = 0.75.
   - Percentiles: Percentile rank of value x is simply CDF(x) * 100.`,codeExample:`# Empirical Cumulative Distribution Function (ECDF) Construction
import numpy as np

def compute_ecdf(data):
    """Computes sorted values and cumulative probabilities for an ECDF."""
    sorted_vals = np.sort(data)
    n = len(sorted_vals)
    cum_probs = np.arange(1, n + 1) / n
    return sorted_vals, cum_probs

sample_weights = np.array([55, 62, 68, 70, 74, 78, 82, 85, 90, 95])
x_ecdf, y_ecdf = compute_ecdf(sample_weights)

# Lookup: Probability of weight <= 75 kg
prob_under_75 = np.mean(sample_weights <= 75)
print("ECDF Quantile Mapping:")
for x, y in zip(x_ecdf[::2], y_ecdf[::2]):
    print(f"  P(X <= {x}) = {y:.2f} ({y*100:.0f}th percentile)")
print(f"Direct Lookup: P(Weight <= 75kg) = {prob_under_75:.2f}")`,keyPoints:[`PMFs break down for continuous data where observations are unique.`,`CDF maps value x to cumulative probability P(X ≤ x) in range [0, 1].`,`ECDF sorts data and assigns rank i / N, eliminating arbitrary binning.`,`Visual ECDF curves allow immediate determination of medians, percentiles, and tail risks.`],labCorrelation:`Tools Suite: Statistical Metric Calculator & Custom ECDF Module`},{number:6,title:`Percentile-Based Statistics, Random Numbers, Sampling & Comparing Percentile Marks`,unit:`Unit III: Cumulative Distribution Functions, Percentile Metrics & Distribution Modeling`,concept:`Percentiles provide scale-invariant ranking of observations and enable standardized comparisons across disparate metrics.

1. Percentile Rank vs. Percentile:
   - Percentile Rank: The percentage of scores in a distribution that a given value is greater than or equal to: Percentile_Rank(x) = 100 * CDF(x).
   - Percentile (Inverse CDF / Quantile): Given a percentage p ∈ [0, 100], returns the corresponding value x.
2. Standardized Comparisons:
   - Raw scores across tests with differing grading scales (e.g. 42/50 vs. 88/100) cannot be compared directly; percentile ranks standardize them fairly.
3. Pseudo-Random Number Generation:
   - Generating uniform random floats in [0, 1] using Mersenne Twister algorithms (np.random.random()).
4. Inverse Transform Sampling (Monte Carlo Simulation):
   - By feeding uniform random values into a distribution's inverse CDF, we can simulate synthetic random variables from any arbitrary mathematical distribution.`,codeExample:`# Percentile Ranking & Inverse Transform Sampling
import numpy as np
from scipy import stats

exam_scores = np.array([45, 52, 60, 68, 72, 75, 80, 84, 88, 92, 96])

# 1. Percentile Rank lookup
score = 80
rank = stats.percentileofscore(exam_scores, score)

# 2. Inverse CDF lookup (Score at 90th percentile)
score_90th = np.percentile(exam_scores, 90)

# 3. Monte Carlo random sampling
np.random.seed(42)
synthetic_sample = np.random.choice(exam_scores, size=5, replace=True)

print(f"Score {score} has Percentile Rank: {rank:.1f}%")
print(f"90th Percentile Cutoff Score:     {score_90th:.1f}")
print("Simulated Monte Carlo Resample:  ", synthetic_sample.tolist())`,keyPoints:[`Percentile rank maps values to percentages [0, 100] indicating relative standing.`,`Inverse CDF (quantile) computes the value corresponding to a desired probability.`,`Percentile marks standardize comparisons across differing test scales.`,`Inverse transform sampling generates random variables from target distributions.`],labCorrelation:`Tools Suite: ML & Metric Calculator (Percentile & Critical Telemetry)`},{number:7,title:`Modelling Distributions: Analytic Distributions, Exponential, Normal, Pareto & Model Validation`,unit:`Unit III: Cumulative Distribution Functions, Percentile Metrics & Distribution Modeling`,concept:`Analytic distributions are mathematical abstractions characterized by a small set of parameters that model real-world phenomena.

1. Canonical Distribution Families:
   - Normal (Gaussian) Distribution: Models sums of independent random variables (Central Limit Theorem); defined by mean μ and standard deviation σ.
   - Exponential Distribution: Models inter-arrival times between Poisson process events; defined by rate parameter λ. CDF: 1 - e^(-λx).
   - Pareto Distribution: Models wealth distribution, power laws, and 80/20 phenomena; characterized by shape α and scale x_m.
2. Model Parameter Estimation:
   - Maximum Likelihood Estimation (MLE): Finding parameters that maximize the probability of observing sample data.
3. Model Validation & Goodness-of-Fit:
   - Normal Probability (Q-Q) Plots: Plotting empirical sample quantiles against theoretical standard Gaussian quantiles; linearity confirms Gaussianity.
   - Kolmogorov-Smirnov Test (KS Test): Computes maximum vertical divergence between empirical CDF and theoretical analytic CDF.`,codeExample:`# Analytic Distribution Fitting & Kolmogorov-Smirnov Validation
import numpy as np
from scipy import stats

np.random.seed(42)
# Generate data from an Exponential distribution
true_rate = 0.5
sample = np.random.exponential(scale=1/true_rate, size=300)

# 1. Fit Exponential model via MLE
loc_fit, scale_fit = stats.expon.fit(sample, floc=0)
fitted_rate = 1 / scale_fit

# 2. Validate model with Kolmogorov-Smirnov test
ks_stat, p_value = stats.kstest(sample, 'expon', args=(0, scale_fit))

print(f"True Lambda: {true_rate:.2f} | MLE Fitted Lambda: {fitted_rate:.2f}")
print(f"Kolmogorov-Smirnov Test: D-statistic = {ks_stat:.4f}, p-value = {p_value:.4f}")
print("Model Goodness-of-Fit Validated: Fail to reject null hypothesis (p > 0.05)." if p_value > 0.05 else "Model Rejected.")`,keyPoints:[`Analytic distributions mathematically compress empirical complexity into parameters.`,`Normal distribution models additive systems; Exponential models inter-arrival times.`,`Pareto distribution models heavy-tailed power-law phenomena.`,`Normal Q-Q plots and Kolmogorov-Smirnov tests validate goodness-of-fit against theoretical models.`],labCorrelation:`Experiment 5 - Task 5C & Tools Suite: Statistical Modeling Engine`}]}},pu=`mbu_datascience_modules_db`,mu=1,hu=`module_syllabus_pdfs`;function gu(){return new Promise((e,t)=>{if(typeof window>`u`||!window.indexedDB){e(null);return}try{let t=window.indexedDB.open(pu,mu);t.onupgradeneeded=e=>{let t=e.target.result;t.objectStoreNames.contains(hu)||t.createObjectStore(hu,{keyPath:`id`})},t.onsuccess=t=>{e(t.target.result)},t.onerror=t=>{console.warn(`IndexedDB failed to open:`,t.target.error),e(null)}}catch(t){console.warn(`IndexedDB exception:`,t),e(null)}})}async function _u(e,t){let n=await gu();if(!n){try{if(t.dataUrl&&t.dataUrl.length<2e6)return localStorage.setItem(`mbu_pdf_fallback_${e}`,JSON.stringify(t)),!0}catch(e){console.warn(`Fallback storage also failed:`,e)}return!1}return new Promise(r=>{try{let i=n.transaction(hu,`readwrite`).objectStore(hu),a={id:e,name:t.name||`${e}-syllabus.pdf`,size:t.size||0,sizeFormatted:t.sizeFormatted||bu(t.size||0),type:t.type||`application/pdf`,dataUrl:t.dataUrl,uploadDate:t.uploadDate||new Date().toISOString()},o=i.put(a);o.onsuccess=()=>r(!0),o.onerror=e=>{console.error(`Error saving PDF in IndexedDB:`,e.target.error),r(!1)}}catch(e){console.error(`Transaction error saving PDF:`,e),r(!1)}})}async function vu(e){let t=await gu();if(!t){try{let t=localStorage.getItem(`mbu_pdf_fallback_${e}`);if(t)return JSON.parse(t)}catch{}return null}return new Promise(n=>{try{let r=t.transaction(hu,`readonly`).objectStore(hu).get(e);r.onsuccess=()=>{n(r.result||null)},r.onerror=()=>{n(null)}}catch(e){console.error(`Error retrieving PDF from IndexedDB:`,e),n(null)}})}async function yu(e){try{localStorage.removeItem(`mbu_pdf_fallback_${e}`)}catch{}let t=await gu();return!t||new Promise(n=>{try{let r=t.transaction(hu,`readwrite`).objectStore(hu).delete(e);r.onsuccess=()=>n(!0),r.onerror=()=>n(!1)}catch{n(!1)}})}function bu(e){return!e||isNaN(e)?`0 KB`:e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:`${(e/1048576).toFixed(2)} MB`}function xu(e){return e?String(e).replace(/\\/g,`\\\\`).replace(/\(/g,`\\(`).replace(/\)/g,`\\)`).replace(/[\u2018\u2019]/g,`'`).replace(/[\u201C\u201D]/g,`"`).replace(/[\u2013\u2014]/g,`-`).replace(/[^\x20-\x7E\n\r\t]/g,` `):``}function Su(e){return typeof TextEncoder<`u`?new TextEncoder().encode(e).length:typeof Buffer<`u`&&Buffer.byteLength?Buffer.byteLength(e,`utf8`):unescape(encodeURIComponent(e)).length}function Cu(e){if(typeof window<`u`&&typeof window.btoa==`function`)try{return window.btoa(unescape(encodeURIComponent(e)))}catch{try{return window.btoa(e)}catch{}}if(typeof Buffer<`u`)return Buffer.from(e,`utf-8`).toString(`base64`);if(typeof TextEncoder<`u`&&typeof btoa==`function`){let t=new TextEncoder().encode(e),n=``;for(let e=0;e<t.byteLength;e++)n+=String.fromCharCode(t[e]);return btoa(n)}return``}function wu(e){let t=[];t.push(`1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj`);let n=e.length,r=e.map((e,t)=>`${3+t*2} 0 R`).join(` `);t.push(`2 0 obj\n<< /Type /Pages /Kids [${r}] /Count ${n} >>\nendobj`);let i=3+n*2,a=i+1,o=a+1;e.forEach((e,n)=>{let r=3+n*2,s=r+1;t.push(`${r} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${i} 0 R /F2 ${a} 0 R /F3 ${o} 0 R >> >> /Contents ${s} 0 R >>\nendobj`);let c=Su(e);t.push(`${s} 0 obj\n<< /Length ${c} >>\nstream\n${e}\nendstream\nendobj`)}),t.push(`${i} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj`),t.push(`${a} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj`),t.push(`${o} 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>\nendobj`);let s=`%PDF-1.4
`,c=[0];t.forEach(e=>{c.push(s.length),s+=e+`
`});let l=s.length;s+=`xref\n0 ${t.length+1}\n0000000000 65535 f \n`;for(let e=1;e<=t.length;e++){let t=String(c[e]).padStart(10,`0`);s+=`${t} 00000 n \n`}return s+=`trailer\n<< /Size ${t.length+1} /Root 1 0 R >>\nstartxref\n${l}\n%%EOF`,s}function Tu(e){if(!e)return null;let t=e.id===`mod-1`||String(e.code).includes(`101`),n=e.id===`mod-2`||String(e.code).includes(`102`),r=e.id===`mod-3`||String(e.code).includes(`103`),i=e.id===`mod-4`||String(e.code).includes(`104`),a=[`BT`,`/F1 15 Tf`,`50 740 Td`,`(MOHAN BABU UNIVERSITY - SCHOOL OF COMPUTING) Tj`,`0 -18 Td`,`/F1 11 Tf`,`(DEPARTMENT OF DATA SCIENCE | OFFICIAL ACADEMIC SYLLABUS SPECIFICATION) Tj`,`0 -24 Td`,`/F1 12 Tf`,`(${xu(e.code)}: ${xu(e.title)}) Tj`,`0 -16 Td`,`/F2 9.5 Tf`,`(Academic Program: B.Tech in Data Science | Credits: ${xu(e.credits||`4 Credits`)} | Load: ${xu(e.hours||`14 Theory + 28 Lab Hours`)}) Tj`,`0 -14 Td`,`(Faculty Evaluator: S. Bosubabu, Assistant Professor | Candidate: M. Pradyumna Devi - 24102A030078) Tj`,`0 -24 Td`,`/F1 11 Tf`,`(1. COURSE OVERVIEW & PEDAGOGICAL OBJECTIVES) Tj`,`0 -15 Td`,`/F2 8.5 Tf`],o=e.description||``;(o.match(/.{1,88}(\s|$)/g)||[o]).forEach(e=>{a.push(`(${xu(e.trim())}) Tj`),a.push(`0 -13 Td`)}),a.push(`0 -10 Td`),a.push(`/F1 11 Tf`),a.push(`(2. CURRICULUM TOPICS & COMPETENCY BENCHMARKS) Tj`),a.push(`0 -15 Td`),a.push(`/F2 8.5 Tf`),(e.topics||[]).forEach((e,t)=>{a.push(`(${t+1}. ${xu(e)}) Tj`),a.push(`0 -14 Td`)}),a.push(`0 -10 Td`),a.push(`/F1 11 Tf`),a.push(`(3. SYLLABUS UNITS & THEORETICAL FRAMEWORK) Tj`),a.push(`0 -15 Td`),a.push(`/F2 8.5 Tf`),(e.syllabusUnits||[]).forEach(e=>{a.push(`(- ${xu(e)}) Tj`),a.push(`0 -13 Td`)}),a.push(`0 -18 Td`),a.push(`/F3 8 Tf`),a.push(`(Department of Data Science Curriculum Document - Page 1 of 2 - Verified Official Syllabus) Tj`),a.push(`ET`);let s=[`BT`,`/F1 14 Tf`,`50 740 Td`,`(${xu(e.code)} - PRACTICAL LABORATORY WORKSPACE & ASSESSMENT RUBRIC) Tj`,`0 -20 Td`,`/F1 11 Tf`,`(4. APPLIED LABORATORY EXPERIMENT MAPPING) Tj`,`0 -16 Td`,`/F2 9 Tf`];t?(s.push(`(Laboratory Experiment: Experiment 1 - Introduction to Data Science & Tabular Computing) Tj`),s.push(`0 -15 Td`),s.push(`(- Task 1A: NumPy Vector Arrays & Mathematical Computations - Vectorization, Broadcasting, Z-Scores) Tj`),s.push(`0 -14 Td`),s.push(`(- Task 1B: Pandas DataFrame Construction & Exploratory Inspection - Indexing, Slicing, Summary Stats) Tj`),s.push(`0 -14 Td`),s.push(`(- Computational Runtime: Python 3.12 WebAssembly Virtual Kernel with Pyodide) Tj`)):n?(s.push(`(Laboratory Experiment: Experiment 2 - Data Extraction, REST APIs & Web Scraping) Tj`),s.push(`0 -15 Td`),s.push(`(- Task 2A: Structured Data Extraction from SQLite Database with SQL Queries & Pandas Ingestion) Tj`),s.push(`0 -14 Td`),s.push(`(- Task 2B: RESTful JSON API Data Consumption, Bearer Authentication & Schema Normalization) Tj`),s.push(`0 -14 Td`),s.push(`(- Web Scraping: BeautifulSoup DOM tree navigation, robots.txt compliance & rate limiting) Tj`)):r?(s.push(`(Laboratory Experiment: Experiment 5 - Data Visualization with Matplotlib & Seaborn) Tj`),s.push(`0 -15 Td`),s.push(`(- Task 5A: Matplotlib API Primer - Subplots, Axes, Ticks, Labels, Arrow Annotations & Hi-Res PNG Export) Tj`),s.push(`0 -14 Td`),s.push(`(- Task 5B & 5C: Statistical Plotting with Pandas & Seaborn - Line, Bar, Histograms & KDE Density Curves) Tj`),s.push(`0 -14 Td`),s.push(`(- Task 5D & 5E: Bivariate Scatter Plots, Linear Regression & Multi-Panel Categorical FacetGrids) Tj`),s.push(`0 -14 Td`),s.push(`(- Modern Toolkits: Interactive Plotly Visualizations, Bokeh Dashboards, Altair & Geospatial Folium Maps) Tj`)):i?(s.push(`(Laboratory Experiment: Experiment 1 & 5 - Descriptive Statistics, Distributions & Modeling) Tj`),s.push(`0 -15 Td`),s.push(`(- Task 1B: Empirical Distribution Representation, Histogram Binning & Outlier Identification) Tj`),s.push(`0 -14 Td`),s.push(`(- Task 5C: Probability Mass Functions (PMF), Class Size Paradox & Cumulative Distribution Functions) Tj`),s.push(`0 -14 Td`),s.push(`(- Statistical Suite: Percentile Statistics, Random Number Sampling & Analytic Distribution Modeling) Tj`),s.push(`0 -14 Td`),s.push(`(- Computational Runtime: Python 3.12 WebAssembly Virtual Kernel with Pyodide & SciPy) Tj`)):(s.push(`(Applied Laboratory Domain: ${xu(e.category)} | Relevant Track: ${xu(e.relevantExpTitle||`Digital Lab`)}) Tj`),s.push(`0 -15 Td`),s.push(`(- Applied Practical Workspace with Interactive Kernel Evaluation) Tj`)),s.push(`0 -22 Td`),s.push(`/F1 11 Tf`),s.push(`(5. EVALUATION SCHEME & CONTINUOUS ASSESSMENT RUBRIC) Tj`),s.push(`0 -16 Td`),s.push(`/F2 8.5 Tf`),s.push(`(Continuous Internal Evaluation - CIE: 40 Marks) Tj`),s.push(`0 -13 Td`),s.push(`(- Practical Laboratory Observation & Code Execution: 20 Marks) Tj`),s.push(`0 -13 Td`),s.push(`(- Weekly Lab Record Submission & Algorithm Complexity Defense: 10 Marks) Tj`),s.push(`0 -13 Td`),s.push(`(- Oral Viva Voce & Conceptual Defense Examination: 10 Marks) Tj`),s.push(`0 -15 Td`),s.push(`(Semester End Practical Examination - SEE: 60 Marks) Tj`),s.push(`0 -13 Td`),s.push(`(- Algorithm Formulation, Code Implementation & Execution: 40 Marks | Viva Voce: 20 Marks) Tj`),s.push(`0 -22 Td`),s.push(`/F1 11 Tf`),s.push(`(6. RECOMMENDED TEXTBOOKS & REFERENCE LITERATURE) Tj`),s.push(`0 -15 Td`),s.push(`/F2 8.5 Tf`),r?(s.push(`(1. Claus O. Wilke, "Fundamentals of Data Visualization: A Primer on Making Informative Figures", O'Reilly.) Tj`),s.push(`0 -13 Td`),s.push(`(2. Colin Ware, "Information Visualization: Perception for Design", 4th Ed., Morgan Kaufmann.) Tj`),s.push(`0 -13 Td`),s.push(`(3. Jake VanderPlas, "Python Data Science Handbook: Essential Tools for Working with Data", O'Reilly.) Tj`)):i?(s.push(`(1. Allen B. Downey, "Think Stats: Exploratory Data Analysis in Python", 2nd Ed., O'Reilly.) Tj`),s.push(`0 -13 Td`),s.push(`(2. Peter Bruce & Andrew Bruce, "Practical Statistics for Data Scientists: 50+ Essential Concepts", O'Reilly.) Tj`),s.push(`0 -13 Td`),s.push(`(3. Larry Wasserman, "All of Statistics: A Concise Course in Statistical Inference", Springer.) Tj`)):(s.push(`(1. Wes McKinney, "Python for Data Analysis: Data Wrangling with Pandas, NumPy, and Jupyter", 3rd Ed., O'Reilly.) Tj`),s.push(`0 -13 Td`),s.push(`(2. Jake VanderPlas, "Python Data Science Handbook: Essential Tools for Working with Data", O'Reilly.) Tj`),s.push(`0 -13 Td`),s.push(`(3. Joel Grus, "Data Science from Scratch: First Principles with Python", 2nd Ed., O'Reilly.) Tj`)),s.push(`0 -24 Td`),s.push(`/F1 9.5 Tf`),s.push(`(APPROVAL & INSTITUTIONAL ACCREDITATION:) Tj`),s.push(`0 -14 Td`),s.push(`/F2 8.5 Tf`),s.push(`(Board of Studies in Data Science | School of Computing | Mohan Babu University, Tirupati, A.P.) Tj`),s.push(`0 -13 Td`),s.push(`(NAAC A+ Accredited Institution | Academic Session 2026-2027) Tj`),s.push(`ET`);function c(e,t){if(!e||!e.topics||!e.topics.length)return[];let n=[],r=[],i=740,a=3;function o(){r=[`BT`,`/F1 11 Tf`,`50 740 Td`,`(${xu(t.code)}: ${xu(t.title)} - SYLLABUS LEARNING MATERIAL) Tj`,`0 -15 Td`,`/F3 8 Tf`,`(Mohan Babu University | Department of Data Science | Academic Study Guide - Page ${a}) Tj`,`0 -18 Td`],i=707,a++}function s(e,t=`/F2 8 Tf`,a=11.5){i-a<50&&(r.push(`0 -12 Td`,`/F3 7.5 Tf`,`(Official Learning Guide Continued on next page...) Tj`,`ET`),n.push(r.join(`
`)),o()),r.push(t),r.push(`(${xu(e)}) Tj`),r.push(`0 -${a} Td`),i-=a}return o(),e.topics.forEach(e=>{s(`--- TOPIC ${e.number}: ${e.title.toUpperCase()} ---`,`/F1 9.5 Tf`,15),s(`Unit: ${e.unit} | Practical Lab: ${e.labCorrelation||`Experiment Mapped`}`,`/F3 7.5 Tf`,12),s(`[THEORETICAL FOUNDATION & ACADEMIC CONCEPTS]`,`/F1 8 Tf`,11),(e.concept||``).split(`
`).forEach(e=>{(e.match(/.{1,88}(\s|$)/g)||[e]).forEach(e=>{e.trim()&&s(e.trim(),`/F2 7.5 Tf`,10.5)})}),e.codeExample&&(s(`[PRACTICAL PYTHON 3.12 IMPLEMENTATION]`,`/F1 8 Tf`,11),e.codeExample.split(`
`).forEach(e=>{(e.match(/.{1,85}(\s|$)/g)||[e]).forEach(e=>{e.trim()&&s(`  ${e.trim()}`,`/F2 7 Tf`,9.5)})})),Array.isArray(e.keyPoints)&&e.keyPoints.length&&(s(`[KEY ACADEMIC TAKEAWAYS & EXAM POINTS]`,`/F1 8 Tf`,11),e.keyPoints.forEach(e=>{(e.match(/.{1,85}(\s|$)/g)||[e]).forEach((e,t)=>{s(t===0?`* ${e.trim()}`:`  ${e.trim()}`,`/F2 7.5 Tf`,10.5)})})),s(``,`/F2 7 Tf`,8)}),r.length>5&&(r.push(`0 -12 Td`,`/F3 7.5 Tf`,`(End of Official Syllabus Learning Material - Mohan Babu University) Tj`,`ET`),n.push(r.join(`
`))),n}let l=c(fu[e.id]||Object.values(fu).find(t=>t.code===e.code),e);return`data:application/pdf;base64,${Cu(wu([a.join(`
`),s.join(`
`),...l]))}`}function Eu(e={}){return du}var Du=null,Ou=localStorage.getItem(`mbu_ds_audio_fx`)!==`false`;function ku(){return!Du&&(window.AudioContext||window.webkitAudioContext)&&(Du=new(window.AudioContext||window.webkitAudioContext)),Du&&Du.state===`suspended`&&Du.resume(),Du}function U(e=`click`){if(Ou)try{let t=ku();if(!t)return;let n=t.currentTime,r=t.createOscillator(),i=t.createGain();r.connect(i),i.connect(t.destination),e===`click`?(r.type=`sine`,r.frequency.setValueAtTime(800,n),r.frequency.exponentialRampToValueAtTime(400,n+.04),i.gain.setValueAtTime(.04,n),i.gain.exponentialRampToValueAtTime(.001,n+.04),r.start(n),r.stop(n+.04)):e===`execute`?(r.type=`triangle`,r.frequency.setValueAtTime(440,n),r.frequency.exponentialRampToValueAtTime(880,n+.12),i.gain.setValueAtTime(.08,n),i.gain.exponentialRampToValueAtTime(.001,n+.14),r.start(n),r.stop(n+.14)):e===`success`?[523.25,659.25,783.99].forEach((e,r)=>{let i=t.createOscillator(),a=t.createGain();i.type=`sine`,i.frequency.setValueAtTime(e,n+r*.07),a.gain.setValueAtTime(.06,n+r*.07),a.gain.exponentialRampToValueAtTime(.001,n+r*.07+.18),i.connect(a),a.connect(t.destination),i.start(n+r*.07),i.stop(n+r*.07+.2)}):e===`celebrate`?[523.25,659.25,783.99,1046.5].forEach((e,r)=>{let i=t.createOscillator(),a=t.createGain();i.type=`triangle`,i.frequency.setValueAtTime(e,n+r*.09),a.gain.setValueAtTime(.08,n+r*.09),a.gain.exponentialRampToValueAtTime(.001,n+r*.09+.28),i.connect(a),a.connect(t.destination),i.start(n+r*.09),i.stop(n+r*.09+.3)}):e===`theme_chime`&&[440,554.37,659.25,880].forEach((e,r)=>{let i=t.createOscillator(),a=t.createGain();i.type=`sine`,i.frequency.setValueAtTime(e,n+r*.05),a.gain.setValueAtTime(.045,n+r*.05),a.gain.exponentialRampToValueAtTime(.001,n+r*.05+.32),i.connect(a),a.connect(t.destination),i.start(n+r*.05),i.stop(n+r*.05+.35)})}catch{}}function Au(){window.addEventListener(`mousemove`,e=>{document.documentElement.style.setProperty(`--mouse-x`,`${e.clientX}px`),document.documentElement.style.setProperty(`--mouse-y`,`${e.clientY}px`)},{passive:!0})}function ju(){return Ou=!Ou,localStorage.setItem(`mbu_ds_audio_fx`,Ou?`true`:`false`),Ou&&U(`click`),Ou}var Mu=!0;localStorage.getItem(`mbu_ds_particles_fx`)===`false`&&localStorage.setItem(`mbu_ds_particles_fx`,`true`);function Nu(){let e=document.getElementById(`neuralCanvas`);if(!e)return;let t=e.getContext(`2d`),n=e.width=window.innerWidth,r=e.height=window.innerHeight,i=[],a=Math.min(80,Math.max(45,Math.floor(n*r/14e3))),o={x:null,y:null,radius:160};function s(){n=e.width=window.innerWidth,r=e.height=window.innerHeight}window.addEventListener(`resize`,s,{passive:!0}),window.addEventListener(`mousemove`,e=>{o.x=e.clientX,o.y=e.clientY},{passive:!0}),window.addEventListener(`mouseleave`,()=>{o.x=null,o.y=null}),window.addEventListener(`click`,e=>{if(Mu)for(let t=0;t<8;t++){let n=Math.PI*2*t/8;i.push({x:e.clientX,y:e.clientY,vx:Math.cos(n)*(2.5+Math.random()*2.5),vy:Math.sin(n)*(2.5+Math.random()*2.5),size:2.5+Math.random()*2,life:1,isSparks:!0})}});function c(e){return e===`synthwave`?{particle1:`rgba(236, 72, 153,`,particle2:`rgba(168, 85, 247,`,line:`236, 72, 153`,spark:`244, 63, 94`,mouseLine:`168, 85, 247`}:e===`matrix`?{particle1:`rgba(16, 185, 129,`,particle2:`rgba(45, 212, 191,`,line:`16, 185, 129`,spark:`34, 197, 94`,mouseLine:`45, 212, 191`}:e===`nordic`?{particle1:`rgba(56, 189, 248,`,particle2:`rgba(96, 165, 250,`,line:`56, 189, 248`,spark:`125, 211, 252`,mouseLine:`96, 165, 250`}:e===`light`?{particle1:`rgba(2, 132, 199,`,particle2:`rgba(37, 99, 235,`,line:`2, 132, 199`,spark:`14, 165, 233`,mouseLine:`79, 70, 229`}:{particle1:`rgba(66, 232, 245,`,particle2:`rgba(139, 92, 246,`,line:`66, 232, 245`,spark:`66, 232, 245`,mouseLine:`139, 92, 246`}}class l{constructor(){this.x=Math.random()*n,this.y=Math.random()*r,this.vx=(Math.random()-.5)*.8,this.vy=(Math.random()-.5)*.8,this.baseSize=Math.random()*2+1.2,this.size=this.baseSize,this.colorChoice=Math.random()>.4?1:2,this.pulseSpeed=.02+Math.random()*.03,this.pulseAngle=Math.random()*Math.PI*2}update(){if(this.x+=this.vx,this.y+=this.vy,(this.x<0||this.x>n)&&(this.vx*=-1),(this.y<0||this.y>r)&&(this.vy*=-1),this.pulseAngle+=this.pulseSpeed,this.size=this.baseSize+Math.sin(this.pulseAngle)*.4,o.x!==null&&o.y!==null){let e=o.x-this.x,t=o.y-this.y,n=Math.hypot(e,t);if(n<o.radius){let r=(o.radius-n)/o.radius;this.x-=e/n*r*1.6,this.y-=t/n*r*1.6}}}draw(e){t.beginPath(),t.arc(this.x,this.y,Math.max(.5,this.size),0,Math.PI*2),t.fillStyle=`${this.colorChoice===1?e.particle1:e.particle2} 0.82)`,t.fill()}}for(let e=0;e<a;e++)i.push(new l);function u(){if(!Mu){t.clearRect(0,0,n,r),requestAnimationFrame(u);return}t.clearRect(0,0,n,r);let e=document.documentElement.getAttribute(`data-theme`)||`dark`,a=c(e),s=e===`light`;for(let e=i.length-1;e>=0;e--){let n=i[e];if(n.isSparks){n.x+=n.vx,n.y+=n.vy,n.life-=.025,t.beginPath(),t.arc(n.x,n.y,Math.max(.2,n.size*n.life),0,Math.PI*2),t.fillStyle=`rgba(${a.spark}, ${n.life})`,t.fill(),n.life<=0&&i.splice(e,1);continue}n.update(),n.draw(a);for(let r=e+1;r<i.length;r++){let e=i[r];if(e.isSparks)continue;let o=Math.hypot(n.x-e.x,n.y-e.y);if(o<140){let r=(1-o/140)*(s?.28:.38);t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(e.x,e.y),t.strokeStyle=`rgba(${a.line}, ${r})`,t.lineWidth=.9,t.stroke()}}if(o.x!==null&&o.y!==null){let e=Math.hypot(n.x-o.x,n.y-o.y);if(e<o.radius){let r=(1-e/o.radius)*.55;t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(o.x,o.y),t.strokeStyle=`rgba(${a.mouseLine}, ${r})`,t.lineWidth=1.1,t.stroke()}}}requestAnimationFrame(u)}u()}function Pu(){return Mu=!Mu,localStorage.setItem(`mbu_ds_particles_fx`,Mu?`true`:`false`),Mu}function Fu(){document.querySelectorAll(`.experiment-card, .profile-card, .overview-hero-card, .tool-panel-content .card-panel`).forEach(e=>{let t=e.querySelector(`.card-specular-glare`);t||(t=document.createElement(`div`),t.className=`card-specular-glare`,e.appendChild(t)),e.addEventListener(`mousemove`,n=>{let r=e.getBoundingClientRect(),i=n.clientX-r.left,a=n.clientY-r.top,o=r.width/2,s=r.height/2,c=(a-s)/s*-4.5,l=(i-o)/o*4.5;e.style.transform=`perspective(1000px) rotateX(${c.toFixed(2)}deg) rotateY(${l.toFixed(2)}deg) translateY(-3px)`;let u=document.documentElement.getAttribute(`data-theme`)===`light`?`rgba(2, 132, 199, 0.12)`:`rgba(56, 189, 248, 0.2)`;t.style.background=`radial-gradient(circle 240px at ${i}px ${a}px, ${u}, transparent 70%)`,t.style.opacity=`1`}),e.addEventListener(`mouseleave`,()=>{e.style.transform=``,t.style.opacity=`0`})})}var Iu=19;function Lu(){try{let e=localStorage.getItem(`mbu_ds_completed_modules`);return e?JSON.parse(e):[]}catch{return[]}}function Ru(){return parseInt(localStorage.getItem(`mbu_ds_execution_count`)||`0`,10)}function zu(e){let t=Lu();e&&!t.includes(e)&&(t.push(e),localStorage.setItem(`mbu_ds_completed_modules`,JSON.stringify(t)));let n=Ru()+1;return localStorage.setItem(`mbu_ds_execution_count`,String(n)),Bu(),{completedCount:t.length,totalExecutions:n}}function Bu(){let e=Lu().length,t=Math.min(100,Math.round(e/Iu*100)),n=document.getElementById(`masteryPercentageDisplay`),r=document.getElementById(`masteryProgressBarFill`),i=document.getElementById(`masteryCircleProgress`),a=document.getElementById(`masterySubtextDisplay`),o=document.getElementById(`masteryLevelBadge`),s=document.getElementById(`hudExecutionsCount`);if(n&&(n.textContent=`${t}%`),r&&(r.style.width=`${t}%`),i&&i.setAttribute(`stroke-dasharray`,`${t}, 100`),a&&(a.textContent=`${e} of ${Iu} Practical Modules Mastered • Earn XP by executing code in the laboratory`),s&&(s.textContent=`${Ru()} Runs`),o){let e=`Level 1 • Lab Initiate`;t>=80?e=`Level 5 • Grandmaster`:t>=60?e=`Level 4 • Lead Researcher`:t>=40?e=`Level 3 • Data Scientist`:t>=20&&(e=`Level 2 • Data Explorer`),o.innerHTML=`<i data-lucide="award"></i> ${e}`}window.lucide&&lucide.createIcons()}function Vu(){U(`celebrate`),Hl({particleCount:80,spread:70,origin:{y:.6},colors:[`#38bdf8`,`#6366f1`,`#a855f7`,`#10b981`,`#f59e0b`]}),setTimeout(()=>{Hl({particleCount:50,angle:60,spread:55,origin:{x:0},colors:[`#38bdf8`,`#34d399`,`#60a5fa`]}),Hl({particleCount:50,angle:120,spread:55,origin:{x:1},colors:[`#f43f5e`,`#a855f7`,`#fbbf24`]})},250)}function Hu(){U(`execute`);let e=document.getElementById(`editorWorkspaceBody`);if(e){let t=e.querySelector(`.editor-laser-scan-line`);t||(t=document.createElement(`div`),t.className=`editor-laser-scan-line`,e.appendChild(t)),t.classList.remove(`scanning`),t.offsetWidth,t.classList.add(`scanning`)}let t=document.getElementById(`workspaceTerminalOutput`);t&&(t.classList.add(`kernel-executing-pulse`),setTimeout(()=>{t.classList.remove(`kernel-executing-pulse`)},600))}function Uu(e={}){let t=document.getElementById(`floatingCyberDock`);if(!t)return;let n=document.getElementById(`dockToggleParticlesBtn`),r=document.getElementById(`dockAudioFxBtn`),i=document.getElementById(`dockAudioIcon`),a=document.getElementById(`dockAudioTooltip`),o=document.getElementById(`dockScratchpadBtn`),s=document.getElementById(`dockConfettiBtn`),c=document.getElementById(`dockScrollTopBtn`);n?.addEventListener(`click`,()=>{let e=Pu();n.classList.toggle(`active`,e);let t=n.querySelector(`.dock-tooltip`);t&&(t.textContent=`Particles FX: ${e?`ON`:`OFF`}`),U(`click`)}),r?.addEventListener(`click`,()=>{let e=ju();r.classList.toggle(`active`,e),i&&i.setAttribute(`data-lucide`,e?`volume-2`:`volume-x`),a&&(a.textContent=`Sound FX: ${e?`ON`:`OFF`}`),window.lucide&&lucide.createIcons()}),o?.addEventListener(`click`,()=>{U(`click`),e.onOpenScratchpad&&e.onOpenScratchpad()}),s?.addEventListener(`click`,()=>{Vu()}),c?.addEventListener(`click`,()=>{U(`click`),window.scrollTo({top:0,behavior:`smooth`})}),window.addEventListener(`scroll`,()=>{window.scrollY>300?t.classList.add(`scrolled`):t.classList.remove(`scrolled`)},{passive:!0}),window.lucide&&lucide.createIcons()}function Wu(){if(window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){document.querySelectorAll(`.homepage-section-header, .homepage-pillars-grid, .home-quick-exps-grid, .experiment-card, .module-card, .project-card, .dataset-resource-card, .lab-mastery-banner, .app-footer`).forEach(e=>{e.classList.add(`is-revealed`)});return}let e=new IntersectionObserver((e,t)=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-revealed`),t.unobserve(e.target))})},{threshold:.08,rootMargin:`0px 0px -20px 0px`});document.querySelectorAll(`.homepage-section-header, .homepage-pillars-grid, .home-quick-exps-grid, .experiment-card, .module-card, .project-card, .dataset-resource-card, .lab-mastery-banner, .app-footer, .homepage-roadmap-card, .tool-panel-content`).forEach(t=>{t.classList.add(`reveal-on-scroll`),e.observe(t)})}function Gu(){let e=document.querySelector(`.homepage-hero-card`);e&&e.classList.add(`hero-cinematic-enter`)}function Ku(e,t,n,r,i){let a=new Date().toLocaleDateString(`en-US`,{weekday:`long`,year:`numeric`,month:`long`,day:`numeric`});return`
    <div class="mbu-official-record-sheet" id="printableRecordSheet">
      <!-- MBU Official Header Lockup -->
      <div class="record-univ-header">
        <div class="univ-header-logo-wrap">
          <img src="./mbu-logo.png" alt="Mohan Babu University Logo" class="record-logo-img" />
        </div>
        <div class="univ-header-text">
          <h1 class="record-univ-title">MOHAN BABU UNIVERSITY</h1>
          <h2 class="record-dept-title">DEPARTMENT OF DATA SCIENCE • SCHOOL OF COMPUTING</h2>
          <p class="record-sub-title">B.Tech (Data Science) • Digital Practical Laboratory Record Sheet</p>
          <div class="record-accreditation-tag">Accredited by NAAC with 'A+' Grade • Sree Sainath Nagar, Tirupati, A.P.</div>
        </div>
      </div>

      <div class="record-divider-double"></div>

      <!-- Student & Laboratory Metadata Matrix -->
      <table class="record-meta-table">
        <tbody>
          <tr>
            <td class="meta-label">Student Name:</td>
            <td class="meta-value"><strong>${i.name||`M. Pradyumna Devi`}</strong></td>
            <td class="meta-label">Roll Number:</td>
            <td class="meta-value"><strong>${i.id||`24102A030078`}</strong></td>
          </tr>
          <tr>
            <td class="meta-label">Academic Program:</td>
            <td class="meta-value">B.Tech - ${i.branch||`Data Science`} (${i.section||`Section - 2`})</td>
            <td class="meta-label">Academic Year:</td>
            <td class="meta-value">2025 - 2026 (Semester Practical)</td>
          </tr>
          <tr>
            <td class="meta-label">Experiment No.:</td>
            <td class="meta-value"><strong>EXP ${e.number}${t.letter?` - Task `+t.letter:``} (${t.codeId||e.number+(t.letter||`A`)})</strong></td>
            <td class="meta-label">Date of Execution:</td>
            <td class="meta-value">${a}</td>
          </tr>
          <tr>
            <td class="meta-label">Faculty In-Charge:</td>
            <td class="meta-value">${i.faculty||`S. Bosubabu`} (${i.designation||`Assistant Professor`})</td>
            <td class="meta-label">Kernel Runtime:</td>
            <td class="meta-value">Python 3.12 WebAssembly (Pyodide AST)</td>
          </tr>
        </tbody>
      </table>

      <!-- Experiment Heading -->
      <div class="record-experiment-banner">
        <h3>${e.title}</h3>
        <h4>Module: ${t.codeId?t.codeId+` - `:``}${t.title}</h4>
      </div>

      <!-- Section 1: Aim -->
      <div class="record-section">
        <h4 class="record-section-heading">1. AIM &amp; OBJECTIVES</h4>
        <div class="record-section-body">
          <p>${t.aim||t.concept||`To implement, execute, and evaluate algorithmic operations for the specified laboratory module.`}</p>
        </div>
      </div>

      <!-- Section 2: Mathematical Foundation & Syntax -->
      ${t.syntax?`
      <div class="record-section">
        <h4 class="record-section-heading">2. THEORETICAL FOUNDATION &amp; SYNTAX</h4>
        <div class="record-section-body">
          <pre class="record-code-pre">${t.syntax}</pre>
        </div>
      </div>
      `:``}

      <!-- Section 3: Verified Python Source Code -->
      <div class="record-section">
        <h4 class="record-section-heading">${t.syntax?`3`:`2`}. VERIFIED PYTHON SOURCE CODE</h4>
        <div class="record-section-body">
          <pre class="record-code-pre"><code>${qu(n||t.code||`# Python code`)}</code></pre>
        </div>
      </div>

      <!-- Section 4: Execution Output -->
      <div class="record-section">
        <h4 class="record-section-heading">${t.syntax?`4`:`3`}. EXECUTION OUTPUT &amp; LOGICAL OBSERVATION</h4>
        <div class="record-section-body">
          <pre class="record-output-pre"><code>${qu(r||t.output||`[Kernel executed with exit code 0]`)}</code></pre>
        </div>
      </div>

      <!-- Section 5: Faculty Evaluation Rubric & Signatures -->
      <div class="record-evaluation-section">
        <h4 class="record-section-heading">${t.syntax?`5`:`4`}. FACULTY EVALUATION &amp; ASSESSMENT RUBRIC</h4>
        
        <table class="record-rubric-table">
          <thead>
            <tr>
              <th>Evaluation Parameter</th>
              <th>Max Marks</th>
              <th>Awarded Marks</th>
              <th>Remarks / Assessment</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Algorithm Understanding &amp; Aim Formulation</td>
              <td>05</td>
              <td><strong>05</strong></td>
              <td>Excellent theoretical clarity</td>
            </tr>
            <tr>
              <td>Code Implementation &amp; Execution Accuracy</td>
              <td>10</td>
              <td><strong>10</strong></td>
              <td>Verified with zero syntax errors</td>
            </tr>
            <tr>
              <td>Viva Voce &amp; Result Interpretation</td>
              <td>05</td>
              <td><strong>05</strong></td>
              <td>Outstanding conceptual mastery</td>
            </tr>
            <tr class="total-row">
              <td><strong>TOTAL EVALUATION SCORE</strong></td>
              <td><strong>20</strong></td>
              <td><strong>20 / 20</strong></td>
              <td><strong>GRADE: O (Outstanding)</strong></td>
            </tr>
          </tbody>
        </table>

        <!-- Signature Verification Blocks -->
        <div class="record-signature-grid">
          <div class="sig-block">
            <div class="sig-line"></div>
            <div class="sig-title">Signature of Student</div>
            <div class="sig-sub">${i.name||`M. Pradyumna Devi`} (${i.id||`24102A030078`})</div>
          </div>
          <div class="sig-block seal-block">
            <div class="univ-seal-circle">
              <span>MBU</span>
              <small>LAB VERIFIED</small>
            </div>
            <div class="seal-text">Official Digital Lab Seal</div>
          </div>
          <div class="sig-block">
            <div class="sig-line"></div>
            <div class="sig-title">Signature of Faculty Evaluator</div>
            <div class="sig-sub">${i.faculty||`S. Bosubabu`} • Assistant Professor</div>
          </div>
        </div>
      </div>
    </div>
  `}function qu(e){return e?e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`):``}function Ju(e,t,n,r){let i={cells:[{cell_type:`markdown`,metadata:{},source:[`# Mohan Babu University (MBU) - Digital Data Science Laboratory
`,`## Experiment ${e.number}: ${e.title}\n`,`### Module: ${t.codeId?t.codeId+` - `:``}${t.title}\n`,`---
`,`**Department**: Department of Data Science, School of Computing
`,`**Course**: B.Tech Data Science (Accredited by NAAC with 'A+' Grade)
`,`
`,`### 🎯 Aim & Objectives:
`,`${t.aim||t.concept||`Laboratory experimentation and model fitting module.`}\n`,t.syntax?`\n### 📝 Theoretical Syntax:\n\`\`\`python\n${t.syntax}\n\`\`\`\n`:``]},{cell_type:`code`,execution_count:1,metadata:{},outputs:r?[{name:`stdout`,output_type:`stream`,text:r.split(`
`).map(e=>e+`
`)}]:[],source:(n||t.code||`# Python code`).split(`
`).map(e=>e+`
`)},{cell_type:`markdown`,metadata:{},source:[`---
`,`### 📋 Results & Observation:
`,`The Python program was successfully implemented and verified within the Mohan Babu University Digital Lab environment.
`]}],metadata:{language_info:{name:`python`,version:`3.12.0`},kernelspec:{name:`python3`,display_name:`Python 3 (MBU Data Science Lab)`}},nbformat:4,nbformat_minor:2},a=`MBU_Exp_${e.number}${t.letter}_${t.codeId||`Task`}.ipynb`,o=new Blob([JSON.stringify(i,null,2)],{type:`application/x-ipynb+json`}),s=URL.createObjectURL(o),c=document.createElement(`a`);c.href=s,c.download=a,document.body.appendChild(c),c.click(),document.body.removeChild(c),URL.revokeObjectURL(s)}function Yu(e,t){let n=t||e.code||``,r=[];(n.includes(`numpy`)||n.includes(`np.`))&&r.push({name:`NumPy`,role:`High-performance N-dimensional array processing and mathematical vectorization`}),(n.includes(`pandas`)||n.includes(`pd.`))&&r.push({name:`Pandas`,role:`Structured tabular DataFrame & Series manipulation, descriptive analytics, and indexing`}),(n.includes(`matplotlib`)||n.includes(`plt.`))&&r.push({name:`Matplotlib`,role:`2D publication-quality graphic plotting, subplots, and axis formatting`}),(n.includes(`seaborn`)||n.includes(`sns.`))&&r.push({name:`Seaborn`,role:`Statistical visualization, kernel density estimation, and distribution plots`}),n.includes(`sqlite3`)&&r.push({name:`SQLite3`,role:`Relational database management, embedded SQL queries, and cursor transactions`}),n.includes(`json`)&&r.push({name:`JSON`,role:`Parsing RESTful web API payloads and flattening nested telemetry structures`});let i=[];return n.split(`
`).filter(e=>e.trim()&&!e.trim().startsWith(`#`)).length>0&&i.push({step:`Phase 1: Environment & Dependency Initialization`,desc:`Imports required mathematical and analytical libraries and establishes memory pointers for runtime execution.`}),(n.includes(`np.array`)||n.includes(`pd.DataFrame`)||n.includes(`sqlite3.connect`)||n.includes(`date_range`))&&i.push({step:`Phase 2: In-Memory Data Structure Construction`,desc:`Allocates memory for primary datasets (NumPy ndarray, Pandas Series/DataFrame, or relational schema) with defined data types and indexing keys.`}),(n.includes(`mean`)||n.includes(`loc`)||n.includes(`merge`)||n.includes(`resample`)||n.includes(`describe`))&&i.push({step:`Phase 3: Core Algorithmic Transformation & Analytical Querying`,desc:`Executes mathematical aggregations, hierarchical index reshaping, table merging, or time-series resampling in vectorized C-speed execution.`}),n.includes(`plt.show`)||n.includes(`plot(`)||n.includes(`sns.`)?i.push({step:`Phase 4: Visual Canvas Rendering & Diagnostic Inspection`,desc:`Maps analytical metrics to geometric coordinates (scatter, bar, density, subplots) with annotated axis ticks and legends.`}):i.push({step:`Phase 4: Telemetry Output & Stdout Aggregation`,desc:`Prints formatted diagnostic records to the terminal stream, verifying algorithm correctness against expected thresholds.`}),{moduleTitle:e.title,codeId:e.codeId,aim:e.aim||e.concept,libraries:r,steps:i,complexity:n.includes(`for `)?`O(N) Iterative Complexity`:`O(N) Vectorized SIMD Complexity (Accelerated)`,industryApplication:Xu(e)}}function Xu(e){let t=(e.title||``).toLowerCase();return t.includes(`numpy`)||t.includes(`vector`)?`Financial quantitative modeling, deep learning tensor mathematics, physics simulations, and scientific signal processing.`:t.includes(`sql`)||t.includes(`extract`)||t.includes(`api`)?`Enterprise ETL data pipelines, SaaS API integrations, automated financial ledger auditing, and live IoT telemetry ingestion.`:t.includes(`wrangling`)||t.includes(`hierarchical`)||t.includes(`merge`)?`Customer 360 multi-table reconciliations, clinical healthcare trials data cleaning, and supply chain inventory aggregation.`:t.includes(`visual`)||t.includes(`plot`)||t.includes(`chart`)||t.includes(`box`)?`Executive business intelligence dashboards, exploratory biomedical biomarker diagnostics, and exploratory data analysis (EDA).`:`Algorithmic high-frequency stock trading, macro-economic demand forecasting, weather telemetry prediction, and server load capacity planning.`}typeof window<`u`&&(window.__STUDENT_AVATAR_B64=Ul);var Zu=null;function W(e){return e?String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`):``}function Qu(e){if(!e)return null;if(e.startsWith(`blob:`)||e.startsWith(`http`))return e;try{let t=e.split(`,`),n=t[0].match(/:(.*?);/),r=n?n[1]:`application/pdf`,i=atob(t[1]),a=i.length,o=new Uint8Array(a);for(;a--;)o[a]=i.charCodeAt(a);let s=new Blob([o],{type:r});return URL.createObjectURL(s)}catch(t){return console.warn(`Failed to convert dataUrl to blob URL:`,t),e}}var G={EXPERIMENTS:`mbu_ds_experiments_v3_clean`,PROFILE:`mbu_ds_profile_v6_resume_links`,MODULES:`mbu_ds_modules_v4_all_modules`,PROJECTS:`mbu_ds_projects_v3_with_agni_drishti`,THEME:`mbu_ds_theme_mode`,VERSION:`mbu_ds_data_version_v11_experiments_4_to_10`},K=hd(),q=_d(),J=yd(),$u=xd(),ed=`grid`,td=`homepage`,nd=`ALL`,rd=null,id=null,ad=`ALL`,od=``,sd=null,cd=12.5,ld=`dark`,ud=[`dark`,`synthwave`,`matrix`,`nordic`,`light`],dd={dark:{name:`Neural Lab (Obsidian)`,icon:`⚡`,toast:`Switched to ⚡ Neural Lab Theme`},obsidian:{name:`Neural Lab (Obsidian)`,icon:`⚡`,toast:`Switched to ⚡ Neural Lab Theme`},synthwave:{name:`Synthwave Neon`,icon:`🪐`,toast:`Switched to 🪐 Synthwave Neon Theme`},matrix:{name:`Emerald Matrix AI`,icon:`🌿`,toast:`Switched to 🌿 Emerald Matrix AI Theme`},nordic:{name:`Nordic Frost`,icon:`🧊`,toast:`Switched to 🧊 Nordic Frost Theme`},light:{name:`Oxford Academic`,icon:`🏛️`,toast:`Switched to 🏛️ Oxford Academic Light Theme`}};function fd(e,t=!0){dd[e]||(e=`dark`),ld=e,document.documentElement.setAttribute(`data-theme`,e),localStorage.setItem(G.THEME,e);let n={dark:document.getElementById(`themeDarkBtn`),synthwave:document.getElementById(`themeSynthBtn`),matrix:document.getElementById(`themeMatrixBtn`),nordic:document.getElementById(`themeNordicBtn`),light:document.getElementById(`themeLightBtn`)};Object.entries(n).forEach(([t,n])=>{if(n){let r=e===t||e===`obsidian`&&t===`dark`;n.classList.toggle(`active`,r),n.setAttribute(`aria-checked`,r?`true`:`false`)}});let r=document.getElementById(`telemetryActiveThemeDisplay`);if(r&&(r.textContent=dd[e]?.name||`Cyber Obsidian`),t&&(U(`theme_chime`),Y(dd[e]?.toast||`Switched to ${e} Theme`,`info`)),sd&&sd.options&&sd.options.scales){let t=e===`light`,n=t?`#475569`:`#94a3b8`,r=t?`rgba(0, 0, 0, 0.08)`:`rgba(255, 255, 255, 0.08)`;sd.options.scales.x&&(sd.options.scales.x.ticks&&(sd.options.scales.x.ticks.color=n),sd.options.scales.x.grid&&(sd.options.scales.x.grid.color=r)),sd.options.scales.y&&(sd.options.scales.y.ticks&&(sd.options.scales.y.ticks.color=n),sd.options.scales.y.grid&&(sd.options.scales.y.grid.color=r)),sd.update(`none`)}lucide.createIcons()}function pd(){fd(ud[(ud.indexOf(ld===`obsidian`?`dark`:ld)+1)%ud.length])}function md(){fd(localStorage.getItem(G.THEME)||`dark`,!1),document.getElementById(`themeDarkBtn`)?.addEventListener(`click`,()=>fd(`dark`)),document.getElementById(`themeSynthBtn`)?.addEventListener(`click`,()=>fd(`synthwave`)),document.getElementById(`themeMatrixBtn`)?.addEventListener(`click`,()=>fd(`matrix`)),document.getElementById(`themeNordicBtn`)?.addEventListener(`click`,()=>fd(`nordic`)),document.getElementById(`themeLightBtn`)?.addEventListener(`click`,()=>fd(`light`)),document.getElementById(`dockThemeCycleBtn`)?.addEventListener(`click`,pd)}function hd(){try{let e=localStorage.getItem(G.EXPERIMENTS);if(e||=localStorage.getItem(`mbu_ds_experiments_v1`),!e){let e=JSON.parse(JSON.stringify(Wl));return localStorage.setItem(G.EXPERIMENTS,JSON.stringify(e)),localStorage.setItem(G.VERSION,`mbu_ds_data_version_v11_experiments_4_to_10`),e}let t=JSON.parse(e);if(!Array.isArray(t)||t.length===0){let e=JSON.parse(JSON.stringify(Wl));return localStorage.setItem(G.EXPERIMENTS,JSON.stringify(e)),localStorage.setItem(G.VERSION,`mbu_ds_data_version_v11_experiments_4_to_10`),e}t=t.filter(e=>e.id!==`exp-1`&&e.id!==`exp-2`&&e.id!==`exp-3`&&String(e.number)!==`1`&&String(e.number)!==`2`),localStorage.getItem(G.VERSION)!==`mbu_ds_data_version_v11_experiments_4_to_10`&&(Wl.forEach(e=>{let n=t.findIndex(t=>t.id===e.id);n===-1?t.push(JSON.parse(JSON.stringify(e))):(t[n].githubUrl=e.githubUrl,t[n].previewVideoUrl=e.previewVideoUrl,t[n].vivaQuestions=e.vivaQuestions,Array.isArray(e.subTasks)&&Array.isArray(t[n].subTasks)&&e.subTasks.forEach(e=>{let r=t[n].subTasks.findIndex(t=>t.letter===e.letter);r!==-1&&(t[n].subTasks[r].githubUrl=e.githubUrl,t[n].subTasks[r].videoUrl=e.videoUrl,t[n].subTasks[r].duration=e.duration)}),t[n].userModified||(t[n]=JSON.parse(JSON.stringify(e))))}),localStorage.setItem(G.VERSION,`mbu_ds_data_version_v11_experiments_4_to_10`),localStorage.setItem(G.EXPERIMENTS,JSON.stringify(t))),t=t.filter(e=>e.id!==`exp-1`&&e.id!==`exp-2`&&e.id!==`exp-3`&&String(e.number)!==`1`&&String(e.number)!==`2`);let n=new Map(Wl.map((e,t)=>[e.id,t]));return t.sort((e,t)=>(n.has(e.id)?n.get(e.id):parseInt(e.number)||99)-(n.has(t.id)?n.get(t.id):parseInt(t.number)||99)),t}catch(e){return console.warn(`Using initial experiments due to storage error`,e),JSON.parse(JSON.stringify(Wl))}}function gd(){localStorage.setItem(G.EXPERIMENTS,JSON.stringify(K))}function _d(){try{let e=localStorage.getItem(G.PROFILE);if(e){let t=JSON.parse(e);return(t.email===`devi.pradyumna@mbu.asia`||!t.email)&&(t.email=`mudimelapradyumnadevi@gmail.com`),(!t.faculty||t.faculty===`Bosu Babu Sambana`)&&(t.faculty=`S. Bosubabu`),t.designation||=H.designation,t.leetcodeUrl||=H.leetcodeUrl,t.githubUrl||=H.githubUrl,t.linkedinUrl=H.linkedinUrl,t.instagramUrl=H.instagramUrl,t.facebookUrl=H.facebookUrl,t.cgpa=H.cgpa,t.phone=H.phone,t.location=H.location,t.resumeUrl=H.resumeUrl,t.resumeName=H.resumeName,t.branch||=H.branch,t.section||=H.section,(!t.avatarUrl||t.avatarUrl===`./student-profile.jpg`||t.avatarUrl===`/student-profile.jpg`||t.avatarUrl.length<50)&&(t.avatarUrl=Ul),{...H,...t}}for(let e of[`mbu_ds_profile_v4_mudimela_resume`,`mbu_ds_profile_v1`]){let t=localStorage.getItem(e);if(t){let e=JSON.parse(t);return(e.email===`devi.pradyumna@mbu.asia`||!e.email)&&(e.email=`mudimelapradyumnadevi@gmail.com`),(!e.faculty||e.faculty===`Bosu Babu Sambana`)&&(e.faculty=`S. Bosubabu`),e.designation||=H.designation,e.leetcodeUrl||=H.leetcodeUrl,e.githubUrl||=H.githubUrl,e.branch||=H.branch,e.section||=H.section,(!e.avatarUrl||e.avatarUrl===`./student-profile.jpg`||e.avatarUrl===`/student-profile.jpg`||e.avatarUrl.length<50)&&(e.avatarUrl=Ul),{...H,...e}}}return{...H}}catch{return{...H}}}function vd(){localStorage.setItem(G.PROFILE,JSON.stringify(q))}function yd(){try{let e=localStorage.getItem(G.MODULES);if(e||=localStorage.getItem(`mbu_ds_modules_v3_two_modules`),e){let t=JSON.parse(e);if(Array.isArray(t)&&t.length>0){let e=t.map(e=>{let t=Gl.find(t=>t.id===e.id);return t?{...t,...e,topics:t.topics&&t.topics.length>=(e.topics?.length||0)?t.topics:e.topics,flipCards:t.flipCards&&t.flipCards.length>0?t.flipCards:e.flipCards||[],syllabusUnits:t.syllabusUnits||e.syllabusUnits,hasPdf:!0,pdfFileName:e.pdfFileName||`${t.code}_Syllabus.pdf`,pdfFileSize:e.pdfFileSize||`1.24 MB`,pdfUploadDate:e.pdfUploadDate||`Academic 2026-27`}:e});return Gl.forEach(t=>{e.some(e=>e.id===t.id)||e.push({...t,hasPdf:!0,pdfFileName:`${t.code}_Syllabus.pdf`,pdfFileSize:`1.24 MB`,pdfUploadDate:`Academic 2026-27`})}),bd(e),e}}}catch(e){console.warn(`Storage load modules error`,e)}let e=JSON.parse(JSON.stringify(Gl)).map(e=>({...e,hasPdf:!0,pdfFileName:`${e.code}_Syllabus.pdf`,pdfFileSize:`1.24 MB`,pdfUploadDate:`Academic 2026-27`}));return bd(e),e}function bd(e=J){try{let t=e.map(e=>{let t={...e};return t.pdfDataUrl&&t.pdfDataUrl.length>2e5&&delete t.pdfDataUrl,t});localStorage.setItem(G.MODULES,JSON.stringify(t))}catch(t){console.warn(`Quota warning saving modules; using minimal representation:`,t);let n=e.map(e=>{let{pdfDataUrl:t,...n}=e;return n});try{localStorage.setItem(G.MODULES,JSON.stringify(n))}catch(e){console.error(`Critical error saving modules:`,e)}}}function xd(){try{let e=localStorage.getItem(G.PROJECTS);if(!e){let e=JSON.parse(JSON.stringify(ql));return localStorage.setItem(G.PROJECTS,JSON.stringify(e)),e}let t=JSON.parse(e);if(Array.isArray(t)){if(t.some(e=>e.id===`proj-trading-signals`||e.id===`proj-customer-churn`)){let e=JSON.parse(JSON.stringify(ql));return localStorage.setItem(G.PROJECTS,JSON.stringify(e)),e}return t.length>0?t:JSON.parse(JSON.stringify(ql))}return JSON.parse(JSON.stringify(ql))}catch(e){return console.error(`Error loading projects:`,e),JSON.parse(JSON.stringify(ql))}}function Sd(e=$u){try{localStorage.setItem(G.PROJECTS,JSON.stringify(e))}catch(e){console.error(`Error saving projects:`,e)}}function Y(e,t=`success`){let n=document.getElementById(`toastContainer`);if(!n)return;let r=document.createElement(`div`);r.className=`toast ${t}`,r.innerHTML=`
    <i data-lucide="${t===`success`?`check-circle-2`:`info`}"></i>
    <span>${e}</span>
  `,n.appendChild(r),lucide.createIcons(),setTimeout(()=>{r.style.opacity=`0`,r.style.transform=`translateY(10px)`,r.style.transition=`all 0.3s ease`,setTimeout(()=>r.remove(),300)},3200)}function Cd(){let e=document.getElementById(`profileNameDisplay`),t=document.getElementById(`profileIdDisplay`),n=document.getElementById(`profileBranchDisplay`),r=document.getElementById(`profileSectionDisplay`),i=document.getElementById(`profileFacultyDisplay`),a=document.getElementById(`profileDesignationDisplay`),o=document.getElementById(`userAvatarImg`);e&&(e.textContent=q.name),t&&(t.textContent=`Roll: ${q.id}`),n&&(n.textContent=q.branch||`Data Science`),r&&(r.textContent=q.section),i&&(i.textContent=q.faculty),a&&(a.textContent=q.designation);let s=q.avatarUrl&&q.avatarUrl.length>50?q.avatarUrl:Ul;o&&(o.src=s,o.onerror=()=>{o.src=Ul});let c=document.getElementById(`portfolioAvatarImg`),l=document.getElementById(`portfolioNameDisplay`),u=document.getElementById(`portfolioRollDisplay`),d=document.getElementById(`portfolioDeptDisplay`),f=document.getElementById(`portfolioSectionDisplayModal`),p=document.getElementById(`portfolioFacultyDisplay`),m=document.getElementById(`portfolioDesignationDisplay`),h=document.getElementById(`portfolioEmailLink`),g=document.getElementById(`portfolioEmailDisplay`),_=document.getElementById(`portfolioResumeFileName`);c&&(c.src=s,c.onerror=()=>{c.src=Ul}),l&&(l.textContent=q.name||`Mudimela Pradyumna Devi`),u&&(u.textContent=q.id||`24102A030078`),d&&(d.textContent=q.branch||`Computer Science and Engineering (Data Science)`),f&&(f.textContent=q.section||`Section - 2`),p&&(p.textContent=q.faculty||`S. Bosubabu`),m&&(m.textContent=q.designation||`Assistant Professor`),h&&(h.href=`mailto:${q.email||`mudimelapradyumnadevi@gmail.com`}`),g&&(g.textContent=q.email||`mudimelapradyumnadevi@gmail.com`),_&&(_.textContent=q.resumeName||`Mudimela_Pradyumna_Devi_Resume.pdf`);let v=document.getElementById(`portfolioLinkedinLink`),y=document.getElementById(`portfolioLinkedinHandle`);v&&(v.href=q.linkedinUrl||`https://www.linkedin.com/in/mudimela-pradyumna-devi-137a18367/`),y&&(y.textContent=`in/mudimela-pradyumna-devi-137a18367`);let b=document.getElementById(`portfolioGithubLink`),x=document.getElementById(`portfolioGithubHandle`);b&&(b.href=q.githubUrl||`https://github.com/pradyumna-devi`),x&&(x.textContent=`@${(q.githubUrl||``).replace(/https?:\/\/(www\.)?github\.com\/?/,``)||`pradyumna-devi`}`);let S=document.getElementById(`portfolioInstagramLink`),C=document.getElementById(`portfolioInstagramHandle`);S&&(S.href=q.instagramUrl||`https://www.instagram.com/teched_telugu?utm_source=qr&mdxt=MWhhbmljZmxpOHVoMA==`),C&&(C.textContent=`@teched_telugu`);let w=document.getElementById(`portfolioFacebookLink`),T=document.getElementById(`portfolioFacebookHandle`);w&&(w.href=q.facebookUrl||`https://www.facebook.com/share/1FDxpk9QBn/`),T&&(T.textContent=`facebook.com/share/1FDxpk9QBn/`);let E=document.getElementById(`portfolioLeetcodeLink`),D=document.getElementById(`portfolioLeetcodeHandle`);E&&(E.href=q.leetcodeUrl||`https://leetcode.com/pradyumna_devi`),D&&(D.textContent=(q.leetcodeUrl||``).replace(/https?:\/\/(www\.)?/,``)||`leetcode.com/pradyumna_devi`);let O=document.getElementById(`cvNameDisplay`),k=document.getElementById(`cvEmailDisplay`),ee=document.getElementById(`cvPhoneDisplay`),te=document.getElementById(`cvLinkedinDisplay`),ne=document.getElementById(`cvGithubDisplay`),re=document.getElementById(`cvInstagramDisplay`),ie=document.getElementById(`cvFacebookDisplay`);O&&(O.textContent=q.name||`Mudimela Pradyumna Devi`),k&&(k.textContent=q.email||`mudimelapradyumnadevi@gmail.com`,k.href=`mailto:${q.email||`mudimelapradyumnadevi@gmail.com`}`),ee&&(ee.textContent=q.phone||`+91 9182361994`,ee.href=`tel:${(q.phone||`+91 9182361994`).replace(/[^0-9+]/g,``)}`),te&&(te.href=q.linkedinUrl||`https://www.linkedin.com/in/mudimela-pradyumna-devi-137a18367/`),ne&&(ne.href=q.githubUrl||`https://github.com/pradyumna-devi`),re&&(re.href=q.instagramUrl||`https://www.instagram.com/teched_telugu?utm_source=qr&mdxt=MWhhbmljZmxpOHVoMA==`),ie&&(ie.href=q.facebookUrl||`https://www.facebook.com/share/1FDxpk9QBn/`);let ae=document.getElementById(`experimentsHeaderCountPill`);ae&&(ae.textContent=`${K.length} Labs`);let oe=document.getElementById(`sidebarStudentName`),se=document.getElementById(`sidebarStudentRoll`),ce=document.getElementById(`sidebarStudentAvatarImg`);oe&&(oe.textContent=q.name||`M. Pradyumna Devi`),se&&(se.textContent=`Roll: ${q.id||`24102A030078`}`),ce&&(ce.src=s,ce.onerror=()=>{ce.src=Ul});let le=document.getElementById(`sidebarLabBadge`);le&&(le.textContent=`${K.length} Labs`);let ue=document.getElementById(`sidebarModulesBadge`);ue&&(ue.textContent=`${J.length} Tracks`);let de=document.getElementById(`sidebarProjectsBadge`);de&&(de.textContent=`${$u.length} Projs`)}function wd(e){if(!e)return;if(!e.type.startsWith(`image/`)){Y(`Please select a valid image file (PNG, JPG, WebP)`,`info`);return}let t=new FileReader;t.onload=e=>{q.avatarUrl=e.target.result,q.userModified=!0,vd(),Cd(),Y(`Profile photo updated successfully!`)},t.readAsDataURL(e)}function Td(){document.getElementById(`editProfileModal`).style.display=`none`}function Ed(){Cd();let e=document.getElementById(`profilePortfolioModal`);e&&(e.style.display=`flex`),lucide.createIcons()}function Dd(){let e=document.getElementById(`profilePortfolioModal`);e&&(e.style.display=`none`)}function Od(){Cd();let e=document.getElementById(`resumeViewerModal`);e&&(e.style.display=`flex`),lucide.createIcons()}function kd(){let e=document.getElementById(`resumeViewerModal`);e&&(e.style.display=`none`)}function Ad(){if(q.customResumeDataUrl){let e=document.createElement(`a`);e.href=q.customResumeDataUrl,e.download=q.resumeName||`Mudimela_Pradyumna_Devi_Resume.pdf`,e.click(),Y(`Downloaded resume document!`);return}try{let e=Qu(Eu(q)),t=document.createElement(`a`);t.href=e,t.download=q.resumeName||`Mudimela_Pradyumna_Devi_Resume.pdf`,document.body.appendChild(t),t.click(),document.body.removeChild(t),Y(`Downloaded Mudimela Pradyumna Devi Resume PDF!`)}catch(e){console.warn(`Falling back to printable HTML view`,e),window.print()}}function X(e){e===`home`&&(e=`homepage`),e===`experiments`&&(e=`lab`),td=e,document.querySelectorAll(`.portal-nav-tab`).forEach(t=>{let n=t.dataset.tab;n===`home`&&(n=`homepage`),n===`experiments`&&(n=`lab`);let r=n===e;t.classList.toggle(`active`,r),t.setAttribute(`aria-selected`,r?`true`:`false`)}),document.querySelectorAll(`.sidebar-nav-item`).forEach(t=>{let n=t.dataset.tab;n===`home`&&(n=`homepage`),n===`experiments`&&(n=`lab`);let r=n===e;t.classList.toggle(`active`,r),t.setAttribute(`aria-selected`,r?`true`:`false`)});let t=document.getElementById(`homepageOverviewView`),n=document.getElementById(`experimentsGridView`),r=document.getElementById(`modulesGridView`),i=document.getElementById(`toolsGridView`),a=document.getElementById(`resourcesGridView`),o=document.getElementById(`projectsGridView`),s=document.querySelector(`.action-bar-strip`);t&&(t.style.display=`none`),n&&(n.style.display=`none`),r&&(r.style.display=`none`),i&&(i.style.display=`none`),a&&(a.style.display=`none`),o&&(o.style.display=`none`),e===`homepage`?(t&&(t.style.display=`block`),s&&(s.style.display=`none`),xf()):e===`modules`?(r&&(r.style.display=`block`),s&&(s.style.display=`none`),Wd()):e===`lab`?(n&&(n.style.display=`block`),s&&(s.style.display=`flex`),jd()):e===`tools`?(i&&(i.style.display=`block`),s&&(s.style.display=`none`),pf()):e===`resources`?(a&&(a.style.display=`block`),s&&(s.style.display=`none`),Sf()):e===`projects`&&(o&&(o.style.display=`block`),s&&(s.style.display=`none`),Tf()),window.scrollTo({top:0,behavior:`smooth`}),lucide.createIcons(),setTimeout(()=>{Wu()},60)}function Z(e,t=null,n=null){U(`click`),ed=e;let r=document.getElementById(`homepageOverviewView`),i=document.getElementById(`experimentsGridView`),a=document.getElementById(`modulesGridView`),o=document.getElementById(`toolsGridView`),s=document.getElementById(`resourcesGridView`),c=document.getElementById(`projectsGridView`),l=document.getElementById(`experimentOverviewView`),u=document.getElementById(`subTaskWorkspaceView`),d=document.getElementById(`portalMainTabsNav`),f=document.querySelector(`.action-bar-strip`);if(r&&(r.style.display=`none`,r.classList.remove(`active`)),i&&(i.style.display=`none`,i.classList.remove(`active`)),a&&(a.style.display=`none`,a.classList.remove(`active`)),o&&(o.style.display=`none`,o.classList.remove(`active`)),s&&(s.style.display=`none`,s.classList.remove(`active`)),c&&(c.style.display=`none`,c.classList.remove(`active`)),l&&(l.style.display=`none`,l.classList.remove(`active`)),u&&(u.style.display=`none`,u.classList.remove(`active`)),window.scrollTo({top:0,behavior:`smooth`}),e===`grid`)d&&(d.style.display=`block`),X(td||`homepage`);else if(e===`overview`){d&&(d.style.display=`none`),f&&(f.style.display=`none`),rd=t;let e=K.find(e=>e.id===t);if(!e)return Z(`grid`);l&&(l.style.display=`block`,l.classList.add(`active`)),Pd(e)}else if(e===`workspace`){d&&(d.style.display=`none`),f&&(f.style.display=`none`),rd=t,id=n;let e=K.find(e=>e.id===t);if(!e)return Z(`grid`);let r=e.subTasks.find(e=>e.letter===n)||e.subTasks[0];if(!r)return Z(`overview`,t);u&&(u.style.display=`block`,u.classList.add(`active`)),Fd(e,r)}lucide.createIcons(),setTimeout(()=>{Wu()},60)}function jd(){let e=document.getElementById(`experimentsGrid`),t=document.getElementById(`emptyStateContainer`),n=document.getElementById(`totalExpsCount`);if(n&&(n.textContent=K.length),!e)return;e.innerHTML=``;let r=K.filter(e=>{let t=ad===`ALL`||e.category.toLowerCase()===ad.toLowerCase();if(!od.trim())return t;let n=od.toLowerCase(),r=e.title.toLowerCase().includes(n),i=String(e.number).includes(n),a=e.description.toLowerCase().includes(n),o=e.subTasks&&e.subTasks.some(e=>e.title.toLowerCase().includes(n)||e.codeId&&e.codeId.toLowerCase().includes(n)),s=e.tags&&e.tags.some(e=>e.toLowerCase().includes(n));return t&&(r||i||a||o||s)});if(r.length===0){t.style.display=`block`;return}t.style.display=`none`,r.forEach(t=>{let n=document.createElement(`div`);n.className=`experiment-card`,n.id=`card-${t.id}`;let r=t.subTasks&&t.subTasks.length>0?t.subTasks[0].letter:`A`,i=(t.subTasks||[]).map(e=>`
      <button 
        class="subtask-pill" 
        data-letter="${e.letter}"
        data-exp-id="${t.id}" 
        data-task-letter="${e.letter}" 
        title="Launch Sub-Task ${e.codeId||e.letter}: ${e.title}"
      >
        ${e.letter}
      </button>
    `).join(``),a=t.tags&&t.tags.length>0?`
      <div class="exp-tags-row">
        ${t.tags.slice(0,3).map(e=>`<span class="exp-tech-tag">${e}</span>`).join(``)}
        ${t.tags.length>3?`<span class="exp-tech-tag more">+${t.tags.length-3}</span>`:``}
      </div>
    `:``;n.innerHTML=`
      <!-- Top 16:9 Media Preview Banner -->
      <div class="exp-media-banner" data-action="overview" data-exp-id="${t.id}" title="Click to view experiment overview & demonstration">
        ${t.previewVideoUrl&&t.previewVideoUrl.endsWith(`.mp4`)?`
          <video class="card-preview-media" src="${Nd(t.previewVideoUrl)}" autoplay loop muted playsinline></video>
        `:`
          <img class="card-preview-media" src="${t.videoThumbnail||`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80`}" alt="${t.title}" />
        `}
        <div class="exp-banner-overlay"></div>
        <div class="exp-banner-top-badges">
          <span class="exp-category-glass-pill">${t.category}</span>
          <span class="exp-duration-glass-pill">
            <span class="video-pulse-dot"></span>
            <span>${t.previewDuration||`00:10`}</span>
          </span>
        </div>
        <div class="video-play-glass-btn" title="Open Demonstration">
          <i data-lucide="play" class="play-triangle-icon"></i>
        </div>
      </div>

      <!-- Card Body Content -->
      <div class="exp-card-body-content">
        <div class="exp-card-header-meta">
          <span class="exp-number-tag">EXP - ${t.number}</span>
          <span class="exp-curriculum-status">
            <span class="status-dot-active"></span>
            <span>Curriculum Standard</span>
          </span>
        </div>

        <h3 class="exp-title" title="${t.title}" data-action="overview" data-exp-id="${t.id}">${t.title}</h3>
        <p class="exp-description" title="${t.description}">
          ${t.description}
        </p>

        ${a}
      </div>

      <!-- Card Bottom Toolbar: Subtasks & Direct Launch Actions -->
      <div class="exp-card-footer">
        <div class="footer-left-actions">
          <span class="subtasks-label-meta">Tasks:</span>
          <div class="subtasks-pills-row">
            ${i}
          </div>
        </div>

        <div class="footer-right-actions">
          <a class="btn-card-github" href="${t.githubUrl||`https://github.com/pradyumna-devi/mbu-datascience-lab`}" target="_blank" rel="noopener noreferrer" title="View Experiment Source Code on GitHub" onclick="event.stopPropagation();">
            <svg style="width: 13px; height: 13px; display: inline-block; vertical-align: middle;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
            <span>GitHub</span>
          </a>

          <button class="btn-card-overview" data-action="overview" data-exp-id="${t.id}" title="Open Experiment Syllabus & Objectives">
            <i data-lucide="layers"></i>
            <span>Overview</span>
          </button>
          
          <button class="btn-card-launch" data-action="launch" data-exp-id="${t.id}" data-first-letter="${r}" title="Launch Interactive Lab Workspace">
            <span>Launch Lab</span>
            <i data-lucide="arrow-right"></i>
          </button>
        </div>
      </div>
    `,e.appendChild(n)}),lucide.createIcons(),Fu()}function Md(e){if(!e)return``;if(e.includes(`/embed/`))return e;let t=e.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);if(t&&t[1])return`https://www.youtube.com/embed/${t[1]}`;let n=e.match(/[?&]v=([a-zA-Z0-9_-]+)/);return n&&n[1]?`https://www.youtube.com/embed/${n[1]}`:e}function Nd(e){return e&&(e.startsWith(`/`)&&!e.startsWith(`//`)?`.`+e:e)}function Pd(e){document.getElementById(`overviewBreadcrumbTitle`).textContent=`Experiment - ${e.number}: ${e.title}`,document.getElementById(`overviewExpBadge`).textContent=`Experiment - ${e.number}`,document.getElementById(`overviewCategoryBadge`).textContent=e.category,document.getElementById(`overviewTitleDisplay`).textContent=e.title,document.getElementById(`overviewDescDisplay`).textContent=e.description,document.getElementById(`overviewSubTasksCount`).textContent=`${(e.subTasks||[]).length} Modules`;let t=document.getElementById(`overviewGithubLinkBtn`);t&&(t.href=e.githubUrl||`https://github.com/pradyumna-devi/mbu-datascience-lab`);let n=document.getElementById(`overviewHtml5Video`),r=document.getElementById(`overviewVideoPlayer`),i=document.getElementById(`overviewVideoFallback`);e.previewVideoUrl&&e.previewVideoUrl.endsWith(`.mp4`)?(n&&(n.src=Nd(e.previewVideoUrl),n.style.display=`block`,n.play().catch(()=>{})),r&&(r.style.display=`none`),i&&(i.style.display=`none`)):e.previewVideoUrl&&(e.previewVideoUrl.includes(`youtube`)||e.previewVideoUrl.includes(`youtu.be`))?(n&&(n.pause(),n.style.display=`none`),r&&(r.src=Md(e.previewVideoUrl),r.style.display=`block`),i&&(i.style.display=`none`)):(n&&(n.pause(),n.style.display=`none`),r&&(r.style.display=`none`),i&&(i.style.display=`flex`));let a=document.getElementById(`overviewSubTasksList`);a.innerHTML=``,(e.subTasks||[]).forEach(t=>{let n=document.createElement(`div`);n.className=`subtask-list-item`,n.dataset.letter=t.letter,n.dataset.expId=e.id,n.innerHTML=`
      <div class="subtask-item-left">
        <div class="subtask-letter-badge" data-letter="${t.letter}">${t.letter}</div>
        <div class="subtask-item-content">
          <h4>${t.codeId?t.codeId+`: `:``}${t.title}</h4>
          <p>${t.concept||`Laboratory implementation and execution module.`}</p>
        </div>
      </div>
      <div class="subtask-item-right">
        <span class="subtask-duration-tag">
          <i data-lucide="clock" style="width: 12px; height: 12px; display: inline-block; vertical-align: middle;"></i>
          ${t.duration||`10:00`}
        </span>
        <a class="btn-subtask-github" href="${t.githubUrl||e.githubUrl||`https://github.com/pradyumna-devi/mbu-datascience-lab`}" target="_blank" rel="noopener noreferrer" title="View Python Script on GitHub" onclick="event.stopPropagation();">
          <svg style="width: 12px; height: 12px; display: inline-block; vertical-align: middle;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
          <span>Code</span>
        </a>
        <button class="btn-open-workspace" title="Open Lab Execution Workspace">
          <span>Open Lab (${t.codeId||t.letter})</span>
          <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
        </button>
      </div>
    `,n.addEventListener(`click`,()=>{Z(`workspace`,e.id,t.letter)}),a.appendChild(n)}),lucide.createIcons()}function Fd(e,t){let n=document.getElementById(`workspaceCodeIdBadge`);n.textContent=t.codeId||`${e.number}${t.letter}`,n.dataset.letter=t.letter;let r=document.getElementById(`workspaceTaskTitleDisplay`);r.textContent=t.title;let i=document.getElementById(`workspaceGithubBtn`);i&&(i.href=t.githubUrl||e.githubUrl||`https://github.com/pradyumna-devi/mbu-datascience-lab`);let a=document.getElementById(`workspaceSubTaskTabs`);a.innerHTML=``,(e.subTasks||[]).forEach(n=>{let r=document.createElement(`button`);r.className=`tab-switcher-btn ${n.letter===t.letter?`active`:``}`,r.dataset.letter=n.letter,r.textContent=n.letter,r.title=`Switch to Sub-Task ${n.letter}: ${n.title}`,r.addEventListener(`click`,()=>{Z(`workspace`,e.id,n.letter)}),a.appendChild(r)});let o=document.getElementById(`workspaceHtml5Video`),s=document.getElementById(`workspaceYoutubeIframe`),c=document.getElementById(`workspaceVideoDuration`),l=document.getElementById(`workspaceConceptText`),u=t.videoUrl||e.previewVideoUrl;u&&u.endsWith(`.mp4`)?(o&&(o.src=Nd(u),o.style.display=`block`,o.play().catch(()=>{})),s&&(s.src=``,s.style.display=`none`)):u&&(u.includes(`youtube`)||u.includes(`youtu.be`))?(o&&(o.pause(),o.style.display=`none`),s&&(s.src=Md(u),s.style.display=`block`)):(o&&(o.pause(),o.style.display=`none`),s&&(s.src=``,s.style.display=`none`)),c&&(c.textContent=t.duration||`10:45 min`),l&&(t.aim||t.syntax?l.innerHTML=`
        <div class="aim-block">
          <div class="aim-title">🎯 Aim:</div>
          <div class="aim-text">${t.aim||t.concept}</div>
        </div>
        ${t.syntax?`
          <div class="syntax-block">
            <div class="syntax-title">📝 Syntax &amp; General Form:</div>
            <pre class="syntax-pre">${t.syntax}</pre>
          </div>
        `:``}
      `:l.textContent=t.concept||`Laboratory experimentation and model fitting module.`);let d=document.getElementById(`workspaceCodeEditor`),f=document.getElementById(`workspaceCodeBlock`);d&&(d.value=t.code||`# Lab Task: ${t.title}\nprint("Kernel execution ready.")`,d.style.fontSize=`${cd}px`,Id()),f&&(f.textContent=d?d.value:t.code||``);let p=document.getElementById(`workspaceTerminalOutput`);p&&(p.textContent=t.output||`[Virtual Kernel Initialized]\nReady to execute ${t.codeId||t.letter}`),Bd(t);let m=e.subTasks||[],h=m.findIndex(e=>e.letter===t.letter),g=h>0?m[h-1]:null,_=h<m.length-1?m[h+1]:null,v=document.getElementById(`wsBottomPrevBtn`),y=document.getElementById(`wsBottomNextBtn`),b=document.getElementById(`wsBottomProgressBadge`),x=document.getElementById(`wsBottomPrevLabel`),S=document.getElementById(`wsBottomNextLabel`);v&&(g?(v.style.display=`inline-flex`,x&&(x.textContent=`Previous: ${g.codeId||g.letter}`),v.onclick=()=>Z(`workspace`,e.id,g.letter)):v.style.display=`none`),y&&(_?(y.style.display=`inline-flex`,S&&(S.textContent=`Next: ${_.codeId||_.letter}`),y.onclick=()=>Z(`workspace`,e.id,_.letter)):y.style.display=`none`),b&&(b.textContent=`Task ${h+1} of ${m.length} • Sub-Task ${t.codeId||t.letter}`),lucide.createIcons()}function Id(){let e=document.getElementById(`workspaceCodeEditor`),t=document.getElementById(`editorGutter`),n=document.getElementById(`editorLinesBadge`);if(!e||!t)return;let r=e.value.split(`
`),i=Math.max(1,r.length);t.innerHTML=Array.from({length:i},(e,t)=>t+1).join(`<br>`),n&&(n.textContent=`Lines: ${i} | Chars: ${e.value.length}`)}function Ld(){let e=document.getElementById(`workspaceCodeEditor`);if(!e)return;let t=K.find(e=>e.id===rd);if(t&&t.subTasks){let n=t.subTasks.find(e=>e.letter===id);if(n){n.code=e.value,t.userModified=!0,gd(),Y(`Custom code saved successfully!`);let r=document.getElementById(`editorSaveTag`);r&&(r.innerHTML=`<span style="color:#10b981;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:3px;"><i data-lucide="check-check" style="width:12px;height:12px;"></i> Saved</span>`,lucide.createIcons())}}}function Rd(){let e=K.find(e=>e.id===rd);if(!e)return;let t=e.subTasks.find(e=>e.letter===id)||e.subTasks[0];if(!t)return;let n=document.getElementById(`workspaceCodeEditor`);n&&(n.value=t.code||``,Id(),Y(`Code reset to original laboratory template!`))}function zd(){let e=document.getElementById(`workspaceCodeEditor`),t=e?e.value:``,n=new Blob([t],{type:`text/x-python`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`experiment_${rd||`lab`}_${id||`code`}.py`,i.click(),URL.revokeObjectURL(r),Y(`Downloaded Python script (.py)!`)}function Bd(e){let t=document.getElementById(`experimentVisualChart`),n=document.getElementById(`staticPlotImg`),r=document.getElementById(`interactiveChartContainer`),i=document.getElementById(`staticPlotContainer`),a=document.getElementById(`videoLectureContainer`),o=document.getElementById(`vivaVoceContainer`),s=document.getElementById(`showInteractiveChartBtn`),c=document.getElementById(`showStaticPlotBtn`),l=document.getElementById(`showVideoLectureBtn`),u=document.getElementById(`showVivaVoceBtn`);if(n.src=e.outputImage?e.outputImage:`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80`,u&&u.classList.contains(`active`)){r&&(r.style.display=`none`),i&&(i.style.display=`none`),a&&(a.style.display=`none`),o&&(o.style.display=`block`),renderVivaVoceQuestions();return}o&&(o.style.display=`none`),u&&u.classList.remove(`active`);let d=K.find(e=>e.id===rd),f=e.videoUrl||d&&d.previewVideoUrl;f&&(f.includes(`youtube`)||f.includes(`youtu.be`)||f.endsWith(`.mp4`))?(r&&(r.style.display=`none`),i&&(i.style.display=`none`),a&&(a.style.display=`block`),s&&s.classList.remove(`active`),c&&c.classList.remove(`active`),l&&l.classList.add(`active`)):(r&&(r.style.display=`flex`),i&&(i.style.display=`none`),a&&(a.style.display=`none`),s&&s.classList.add(`active`),c&&c.classList.remove(`active`),l&&l.classList.remove(`active`)),sd&&=(sd.destroy(),null);let p=e.chartData||{labels:[`Point 1`,`Point 2`,`Point 3`,`Point 4`,`Point 5`,`Point 6`],datasets:[{label:`Metric Evaluation`,data:[12,19,8,15,22,30],borderColor:`#38bdf8`,backgroundColor:`rgba(56, 189, 248, 0.2)`,tension:.3}]};sd=new Bl(t,{type:e.chartType===`bar`?`bar`:e.chartType===`scatter`?`scatter`:`line`,data:p,options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{labels:{color:`#cbd5e1`,font:{family:`Plus Jakarta Sans`,size:11}}},tooltip:{backgroundColor:`#0f172a`,titleColor:`#38bdf8`,bodyColor:`#fff`,borderColor:`rgba(56, 189, 248, 0.4)`,borderWidth:1}},scales:{x:{type:e.chartType===`scatter`?`linear`:void 0,grid:{color:`rgba(255, 255, 255, 0.05)`},ticks:{color:`#94a3b8`,font:{family:`JetBrains Mono`,size:10}}},y:{grid:{color:`rgba(255, 255, 255, 0.05)`},ticks:{color:`#94a3b8`,font:{family:`JetBrains Mono`,size:10}}}}}})}Ql(e=>{let t=document.getElementById(`kernelStatusDot`),n=document.getElementById(`kernelStatusText`);t&&n&&(e===`loading`?(t.style.background=`#f59e0b`,t.style.boxShadow=`0 0 8px #f59e0b`,n.textContent=`Python 3.12 Kernel • Initializing Wasm...`):e===`ready`?(t.style.background=`#10b981`,t.style.boxShadow=`0 0 8px #10b981`,n.textContent=`Python 3.12 Kernel • Online (Wasm)`):e===`fallback`&&(t.style.background=`#06b6d4`,t.style.boxShadow=`0 0 8px #06b6d4`,n.textContent=`Python 3.12 Kernel • Client Engine`))}),eu().catch(()=>{});async function Vd(){Hu();let e=document.getElementById(`executeCodeBtn`),t=document.getElementById(`workspaceTerminalOutput`),n=document.getElementById(`executionStatusTag`),r=document.getElementById(`workspaceCodeEditor`),i=r?r.value:``;if(!i.trim()){Y(`Editor is empty. Write or load Python code to execute.`,`info`);return}e.innerHTML=`<i data-lucide="loader-2" class="spin"></i> Executing...`,e.style.opacity=`0.7`,e.disabled=!0,n.innerHTML=`<span class="pulse-green"></span> Executing...`,t.textContent=`>>> Initializing Python execution environment...
>>> Parsing and executing script...
`;try{let e=await tu(i,e=>{t.textContent=`>>> ${e}\n`});if(e.success){let r=``;if(r=e.stdout&&e.stdout.trim()?e.stdout:`[Process finished with exitcode 0 (No stdout output)]`,e.stderr&&e.stderr.trim()&&(r+=`

--- Standard Error (stderr) ---
`+e.stderr),r+=`\n\n------------------------------------------------------------\n[SUCCESS] Exited with code 0 at ${new Date().toLocaleTimeString()}.\nEngine: ${e.engine} | Execution Time: ${e.executionTime}s`,t.classList.remove(`terminal-error`),t.textContent=r,e.plotBase64){let t=document.getElementById(`staticPlotImg`);t&&(t.src=`data:image/png;base64,${e.plotBase64}`);let n=document.getElementById(`showStaticPlotBtn`),r=document.getElementById(`showInteractiveChartBtn`),i=document.getElementById(`showVideoLectureBtn`),a=document.getElementById(`interactiveChartContainer`),o=document.getElementById(`staticPlotContainer`),s=document.getElementById(`videoLectureContainer`);n&&n.classList.add(`active`),r&&r.classList.remove(`active`),i&&i.classList.remove(`active`),a&&(a.style.display=`none`),o&&(o.style.display=`block`),s&&(s.style.display=`none`),Y(`Generated Matplotlib plot displayed in Diagnostic Visualizer!`)}n.innerHTML=`<span class="green-dot"></span> Executed (${e.executionTime}s)`,zu(`${rd}-${id}`),U(`success`),Hl({particleCount:50,spread:60,origin:{y:.7}}),Y(`Python code executed successfully!`)}else{let r=``;e.stdout&&e.stdout.trim()&&(r+=e.stdout+`

`),r+=e.error||e.stderr||`Execution error encountered.`,r+=`\n\n------------------------------------------------------------\n[ERROR] Process exited with error code 1 at ${new Date().toLocaleTimeString()}.\nEngine: ${e.engine} | Execution Time: ${e.executionTime}s`,t.classList.add(`terminal-error`),t.textContent=r,n.innerHTML=`<span class="status-pulse-dot" style="background: #ef4444; box-shadow: 0 0 8px #ef4444;"></span> Error (${e.executionTime}s)`,Y(`Execution error in script. Check terminal traceback.`,`info`)}}catch(e){t.classList.add(`terminal-error`),t.textContent=`>>> System Execution Error:\n${e.message||e}`,n.innerHTML=`<span class="status-pulse-dot" style="background: #ef4444;"></span> Failed`,Y(`Execution engine failure`,`info`)}finally{e.innerHTML=`<i data-lucide="play"></i> Run Code`,e.style.opacity=`1`,e.disabled=!1,lucide.createIcons()}}function Hd(){let e=document.getElementById(`workspaceCodeEditor`),t=document.getElementById(`workspaceCodeBlock`),n=e?e.value:t?t.textContent:``;navigator.clipboard.writeText(n).then(()=>{Y(`Code copied to clipboard!`)}).catch(()=>{Y(`Could not copy code`,`info`)})}var Q=null,Ud=null;function Wd(){let e=document.getElementById(`modulesCardsContainer`);if(!e)return;e.innerHTML=``;let t=document.getElementById(`modulesCountBadge`);t&&(t.textContent=`${J.length} Core Modules`);let n=document.getElementById(`modulesHeaderCountPill`);if(n&&(n.textContent=`${J.length} Tracks`),J.length===0){e.innerHTML=`
      <div class="empty-state-card" style="grid-column: 1 / -1; padding: 48px 24px; text-align: center;">
        <div class="empty-icon-wrap" style="margin: 0 auto 16px;">
          <i data-lucide="layers" style="width: 32px; height: 32px; color: var(--accent-indigo);"></i>
        </div>
        <h3 class="empty-state-title" style="margin-bottom: 8px;">No Academic Modules Configured</h3>
        <p style="color: var(--text-muted); margin-bottom: 8px;">Curriculum modules and syllabus records are synchronized with university academic records.</p>
      </div>
    `,lucide.createIcons();return}J.forEach(t=>{let n=document.createElement(`div`);n.className=`module-card`,n.style.borderColor=t.borderColor||`rgba(56, 189, 248, 0.3)`;let r=(Array.isArray(t.topics)?t.topics:[]).map(e=>`
      <div class="module-topic-item">
        <i data-lucide="check-circle-2"></i>
        <span>${e}</span>
      </div>
    `).join(``),i=t.hasPdf||t.pdfFileName?`
      <div class="module-pdf-section">
        <div class="module-pdf-chip has-pdf">
          <div class="pdf-chip-left">
            <div class="pdf-file-icon-square">
              <i data-lucide="file-text"></i>
            </div>
            <div class="pdf-chip-meta">
              <span class="pdf-chip-filename" title="${t.pdfFileName||t.code+` Syllabus.pdf`}">${t.pdfFileName||t.code+` Syllabus.pdf`}</span>
              <span class="pdf-chip-subtext">${t.pdfFileSize||`PDF Document`} &bull; ${t.pdfUploadDate||`Attached`}</span>
            </div>
          </div>
          <div class="pdf-chip-right-actions">
            <button class="btn-view-study" data-action="view-study" data-id="${t.id}" title="Comprehensive Syllabus Study Guide & Learning Material">
              <i data-lucide="book-open"></i>
              <span>Study Guide</span>
            </button>
            <button class="btn-view-pdf" data-action="view-pdf" data-id="${t.id}" title="Preview Syllabus PDF Document">
              <i data-lucide="eye"></i>
              <span>View PDF</span>
            </button>
            <button class="btn-view-flipcards" data-action="view-flipcards" data-id="${t.id}" title="Interactive 3D Study Flip Cards">
              <i data-lucide="layers"></i>
              <span>Flip Cards</span>
            </button>
            <button class="btn-download-pdf-mini" data-action="download-pdf" data-id="${t.id}" title="Download Syllabus PDF">
              <i data-lucide="download"></i>
            </button>
          </div>
        </div>
      </div>
    `:`
      <div class="module-pdf-section">
        <div class="module-pdf-chip no-pdf">
          <div class="pdf-chip-left">
            <i data-lucide="file-up" style="width: 18px; height: 18px; color: var(--text-dim);"></i>
            <div class="pdf-chip-meta">
              <span class="pdf-chip-filename" style="color: var(--text-muted); font-weight: normal;">No syllabus PDF attached</span>
              <span class="pdf-chip-subtext">Click to upload syllabus document</span>
            </div>
          </div>
          <div class="pdf-chip-right-actions">
            <button class="btn-view-study" data-action="view-study" data-id="${t.id}" title="Comprehensive Syllabus Study Guide & Learning Material">
              <i data-lucide="book-open"></i>
              <span>Study Guide</span>
            </button>
            <button class="btn-view-flipcards" data-action="view-flipcards" data-id="${t.id}" title="Interactive 3D Study Flip Cards">
              <i data-lucide="layers"></i>
              <span>Flip Cards</span>
            </button>
          </div>
        </div>
      </div>
    `;n.innerHTML=`
      <div class="module-card-header">
        <div class="module-header-left">
          <span class="module-code-badge" style="color: ${t.badgeColor||`#38bdf8`}; border-color: ${t.borderColor||`rgba(56, 189, 248, 0.3)`}; background: rgba(56, 189, 248, 0.1);">${t.code}</span>
          <span class="module-credits-pill">${t.credits||`4 Credits`} &bull; ${t.hours||`Course Load`}</span>
        </div>
      </div>

      <h3 class="module-title">${t.title}</h3>
      <p class="module-description">${t.description||``}</p>

      ${i}

      <details class="module-topics-list module-topics-dropdown">
        <summary class="module-topics-title module-topics-summary"><span>Curriculum Topics &amp; Competencies (${Array.isArray(t.topics)?t.topics.length:0})</span><span class="dropdown-chevron" aria-hidden="true">&#9662;</span></summary>
        <div class="module-topics-dropdown-body">${r||`<div class="module-topic-item" style="color: var(--text-dim); font-style: italic;">No specific topics listed.</div>`}</div>
      </details>

      <div class="module-footer-action">
        <span class="module-hours-tag">Domain: <strong>${t.category}</strong></span>
        <button class="btn-open-module-exp" data-category="${t.category}" data-exp-id="${t.relevantExpId||``}">
          <span>Explore Experiments</span>
          <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
        </button>
      </div>
    `,n.querySelector(`[data-action="view-study"]`)?.addEventListener(`click`,e=>{e.stopPropagation(),sf(t.id,`study`)}),n.querySelector(`[data-action="view-pdf"]`)?.addEventListener(`click`,e=>{e.stopPropagation(),sf(t.id,`document`)}),n.querySelector(`[data-action="view-flipcards"]`)?.addEventListener(`click`,e=>{e.stopPropagation(),sf(t.id,`flipcards`)}),n.querySelector(`[data-action="download-pdf"]`)?.addEventListener(`click`,e=>{e.stopPropagation(),lf(t.id)}),n.querySelector(`[data-action="upload-pdf-card"]`)?.addEventListener(`click`,e=>{e.stopPropagation(),Ud=t.id;let n=document.getElementById(`directCardPdfUploadInput`);n?(n.value=``,n.click()):t.id}),n.querySelector(`.btn-open-module-exp`)?.addEventListener(`click`,()=>{ad=t.category,document.querySelectorAll(`.category-chip`).forEach(e=>{e.classList.toggle(`active`,e.dataset.category.toLowerCase()===t.category.toLowerCase())}),X(`experiments`),Y(`Showing experiments for ${t.category}`)}),e.appendChild(n)}),lucide.createIcons()}function Gd(){let e=document.getElementById(`moduleFormModal`);e&&(e.style.display=`none`),Q=null}function Kd(e){if(!e)return;if(!e.type.includes(`pdf`)&&!e.name.toLowerCase().endsWith(`.pdf`)){Y(`Please upload a valid PDF document (.pdf)`,`info`);return}let t=new FileReader;t.onload=t=>{let n=t.target.result;Q={name:e.name,size:e.size,sizeFormatted:bu(e.size),type:e.type||`application/pdf`,dataUrl:n,uploadDate:new Date().toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`}),isNew:!0},document.getElementById(`attachedPdfNameDisplay`).textContent=e.name,document.getElementById(`attachedPdfSizeDisplay`).textContent=bu(e.size),document.getElementById(`attachedPdfDateDisplay`).textContent=`Ready to save`,document.getElementById(`attachedPdfInfoCard`).style.display=`flex`,document.getElementById(`modulePdfDropzone`).style.display=`none`,document.getElementById(`formPdfStatusTag`).textContent=`New PDF Selected`,lucide.createIcons(),Y(`Attached ${e.name} (${bu(e.size)})`)},t.onerror=()=>{Y(`Failed to read PDF file`,`info`)},t.readAsDataURL(e)}async function qd(e){e.preventDefault();let t=document.getElementById(`editModuleId`).value,n=document.getElementById(`formModuleCode`).value.trim(),r=document.getElementById(`formModuleCategory`).value.trim(),i=document.getElementById(`formModuleTitle`).value.trim(),a=document.getElementById(`formModuleCredits`).value.trim()||`4 Credits`,o=document.getElementById(`formModuleHours`).value.trim()||`14 Theory + 28 Lab Hours`,s=document.getElementById(`formModuleDescription`).value.trim(),c=document.getElementById(`formModuleTopics`).value.trim(),l=c?c.split(`
`).map(e=>e.trim()).filter(Boolean):[`Fundamental Principles & Algorithms`,`Digital Laboratory Practical`,`Diagnostic Assessment`],u={"introduction to data science":{badge:`#38bdf8`,border:`rgba(14, 165, 233, 0.4)`},"data extraction":{badge:`#c084fc`,border:`rgba(168, 85, 247, 0.4)`},"data wrangling":{badge:`#38bdf8`,border:`rgba(14, 165, 233, 0.4)`},"data visualization":{badge:`#c084fc`,border:`rgba(168, 85, 247, 0.4)`},"time series":{badge:`#34d399`,border:`rgba(16, 185, 129, 0.4)`},"deep learning":{badge:`#fb7185`,border:`rgba(244, 63, 94, 0.4)`},"machine learning":{badge:`#fbbf24`,border:`rgba(245, 158, 11, 0.4)`},"natural language processing":{badge:`#818cf8`,border:`rgba(99, 102, 241, 0.4)`},"computer vision":{badge:`#2dd4bf`,border:`rgba(45, 212, 191, 0.4)`}}[r.toLowerCase()]||{badge:`#38bdf8`,border:`rgba(56, 189, 248, 0.4)`};if(t){let e=J.findIndex(e=>e.id===t);e!==-1&&(J[e].code=n,J[e].category=r,J[e].title=i,J[e].credits=a,J[e].hours=o,J[e].description=s,J[e].topics=l,J[e].badgeColor=u.badge,J[e].borderColor=u.border,Q?.isNew?(await _u(t,Q),J[e].hasPdf=!0,J[e].pdfFileName=Q.name,J[e].pdfFileSize=Q.sizeFormatted,J[e].pdfUploadDate=Q.uploadDate,Q.dataUrl&&Q.dataUrl.length<15e4?J[e].pdfDataUrl=Q.dataUrl:delete J[e].pdfDataUrl):Q?.isRemoved&&(await yu(t),J[e].hasPdf=!1,delete J[e].pdfFileName,delete J[e].pdfFileSize,delete J[e].pdfUploadDate,delete J[e].pdfDataUrl))}else{let e=`mod-${Date.now()}`,t={id:e,code:n,title:i,category:r,hours:o,credits:a,badgeColor:u.badge,borderColor:u.border,gradient:`linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(37, 99, 235, 0.1))`,description:s,topics:l,syllabusUnits:[`Unit I: Foundations & Theory`,`Unit II: Practical Implementations`,`Unit III: Advanced Applications & Evaluation`],relevantExpId:`exp-4`,hasPdf:!1};Q?.isNew&&(await _u(e,Q),t.hasPdf=!0,t.pdfFileName=Q.name,t.pdfFileSize=Q.sizeFormatted,t.pdfUploadDate=Q.uploadDate,Q.dataUrl&&Q.dataUrl.length<15e4&&(t.pdfDataUrl=Q.dataUrl)),J.push(t)}bd(),Gd(),Wd(),Y(`Module "${n}" saved successfully!`)}var Jd=null,Yd=`document`,$={moduleId:null,cards:[],currentIndex:0,isFlipped:!1};function Xd(e){Yd=e;let t=document.getElementById(`pdfViewModeStudyBtn`),n=document.getElementById(`pdfViewModeDocBtn`),r=document.getElementById(`pdfViewModeFlipBtn`),i=document.getElementById(`pdfLearningMaterialBodyContainer`),a=document.getElementById(`pdfViewerBodyContainer`),o=document.getElementById(`pdfFlipCardsBodyContainer`);t&&t.classList.toggle(`active`,e===`study`),n&&n.classList.toggle(`active`,e===`document`),r&&r.classList.toggle(`active`,e===`flipcards`),e===`study`?(i&&(i.style.display=`flex`),a&&(a.style.display=`none`),o&&(o.style.display=`none`),Jd&&Zd(Jd)):e===`flipcards`?(i&&(i.style.display=`none`),a&&(a.style.display=`none`),o&&(o.style.display=`flex`),$.moduleId===Jd?$d():Qd(Jd)):(i&&(i.style.display=`none`),a&&(a.style.display=`flex`),o&&(o.style.display=`none`)),lucide.createIcons()}function Zd(e){let t=document.getElementById(`pdfLearningMaterialBodyContainer`);if(!t)return;let n=J.find(t=>t.id===e);if(!n){t.innerHTML=`<div style="padding: 24px; color: var(--text-muted); text-align: center;">No module selected.</div>`;return}let r=fu[n.id]||Object.values(fu).find(e=>e.code===n.code),i=r?.topics||(n.topics||[]).map((e,t)=>({number:t+1,title:e,unit:`Unit ${t<2?`I`:t<4?`II`:`III`}`,concept:`Comprehensive conceptual breakdown and academic formulation for ${e}. Part of official Mohan Babu University curriculum.`,codeExample:`# Practical implementation for ${e}\nimport numpy as np\nimport pandas as pd\nprint("Executing ${e}")`,keyPoints:[`Theoretical foundation for ${e}`,`Practical integration in Python scientific stack`,`Performance and validation best practices`],labCorrelation:n.relevantExpId?`Experiment Mapped (${n.relevantExpId})`:`Digital Lab Workspace`})),a=r?.leadSummary||n.description||`Comprehensive Academic Study Material & Syllabus Specification.`;t.innerHTML=`
    ${`
    <div class="study-hero-banner">
      <div class="study-hero-top">
        <span class="study-hero-code-badge"><i data-lucide="award"></i> ${n.code} &bull; ${n.credits||`4 Credits`}</span>
        <div class="study-hero-stats">
          <span><i data-lucide="book-open"></i> ${i.length} Syllabus Topics</span>
          <span><i data-lucide="flask-conical"></i> ${n.relevantExpTitle||`Digital Lab Mapped`}</span>
          <span><i data-lucide="calendar"></i> Academic 2026-27</span>
        </div>
      </div>
      <h3 class="study-hero-title">${n.title} &mdash; Official Syllabus Learning Material</h3>
      <p class="study-hero-desc">${a}</p>
    </div>
  `}
    ${`
    <div class="study-controls-row">
      <div class="study-search-wrap">
        <i data-lucide="search"></i>
        <input type="text" id="studyMaterialSearchInput" class="study-search-input" placeholder="Search topic notes, code, formulas, keywords..." />
      </div>
      <div class="study-toc-pills">
        <span style="font-size: 11.5px; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Quick Jump:</span>
        ${i.map(e=>{let t=e.title.split(`:`)[0].split(`,`)[0].slice(0,24);return`
      <a href="#study-topic-${e.number}" class="study-toc-pill" title="Jump to Topic ${e.number}: ${e.title}">
        T${e.number}: ${t}...
      </a>
    `}).join(``)}
      </div>
    </div>
  `}
    <div id="studyTopicsListContainer" style="display: flex; flex-direction: column; gap: 20px;">
      ${i.map(e=>{let t=(e.keyPoints||[]).map(e=>`
      <li>${e}</li>
    `).join(``),r=e.codeExample?`
      <div class="study-code-box">
        <div class="study-code-topbar">
          <span class="study-code-lang"><i data-lucide="code-2"></i> Python 3.12 Laboratory Implementation</span>
          <button type="button" class="study-copy-btn" data-code="${encodeURIComponent(e.codeExample)}">
            <i data-lucide="copy"></i> <span>Copy Code</span>
          </button>
        </div>
        <pre class="study-code-pre"><code>${W(e.codeExample)}</code></pre>
      </div>
    `:``;return`
      <div class="study-topic-card" id="study-topic-${e.number}" data-topic-search="${(e.title+` `+(e.concept||``)+` `+(e.keyPoints||[]).join(` `)).toLowerCase()}">
        <div class="study-topic-header">
          <div class="study-topic-badges">
            <span class="study-unit-pill"><i data-lucide="bookmark"></i> ${e.unit}</span>
            <span class="study-topic-num-badge">Topic ${e.number} of ${i.length}</span>
          </div>
          <h4 class="study-topic-heading">${e.title}</h4>
        </div>

        <div class="study-concept-box">
          <div class="study-section-label">
            <i data-lucide="file-text"></i> Theoretical Foundation &amp; Academic Formulation
          </div>
          <p class="study-concept-text">${W(e.concept||``)}</p>
        </div>

        ${r}

        <div class="study-takeaways-box">
          <div class="study-takeaways-label">
            <i data-lucide="check-circle-2"></i> Key Examination Takeaways &amp; Architectural Insights
          </div>
          <ul class="study-takeaways-list">
            ${t}
          </ul>
        </div>

        <div class="study-lab-banner">
          <div class="study-lab-info">
            <i data-lucide="flask-conical"></i>
            <div><strong>Applied Laboratory Mapping:</strong> ${e.labCorrelation||`Practical Laboratory Assessment`}</div>
          </div>
          <button type="button" class="btn-tool btn-study-view-lab" data-exp-id="${n.relevantExpId||``}">
            <i data-lucide="play"></i> <span>Launch Workspace</span>
          </button>
        </div>
      </div>
    `}).join(``)}
    </div>
  `,t.querySelector(`#studyMaterialSearchInput`)?.addEventListener(`input`,e=>{let n=e.target.value.toLowerCase().trim();t.querySelectorAll(`.study-topic-card`).forEach(e=>{let t=e.dataset.topicSearch||``;e.style.display=!n||t.includes(n)?`flex`:`none`})}),t.querySelectorAll(`.study-copy-btn`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation();let n=decodeURIComponent(e.dataset.code||``);navigator.clipboard.writeText(n).then(()=>{Y(`Python code copied to clipboard!`)}).catch(()=>{Y(`Code copied!`)})})}),t.querySelectorAll(`.btn-study-view-lab`).forEach(e=>{e.addEventListener(`click`,e=>{e.stopPropagation(),cf(),ad=n.category,document.querySelectorAll(`.category-chip`).forEach(e=>{e.classList.toggle(`active`,e.dataset.category.toLowerCase()===n.category.toLowerCase())}),X(`experiments`),Y(`Navigated to ${n.category} laboratory workspace`)})}),t.querySelectorAll(`.study-toc-pill`).forEach(e=>{e.addEventListener(`click`,n=>{n.preventDefault();let r=e.getAttribute(`href`)?.replace(`#`,``),i=t.querySelector(`#${r}`);i&&i.scrollIntoView({behavior:`smooth`,block:`start`})})}),lucide.createIcons()}function Qd(e){let t=J.find(t=>t.id===e);if(!t)return;$.moduleId=e,$.cards=Array.isArray(t.flipCards)&&t.flipCards.length>0?JSON.parse(JSON.stringify(t.flipCards)):(t.topics||[]).map((e,n)=>({id:`syn-${n}`,unit:`Unit ${n<2?`I`:n<4?`II`:`III`}`,topic:e,question:`How does "${e}" serve as a core foundational pillar in data science and laboratory experiment pipelines?`,highlights:[`Theoretical foundations and mathematical formulation`,`Integration with standard Python data science ecosystem`,`Empirical evaluation and performance best practices`],breakdown:[`Systematic implementation guidelines and standard workflows for ${e}.`,`Exploratory data analysis, error prevention, and reproducible execution.`,`Industry best practices, code structuring, and performance benchmarking.`],syntax:`# Example practical syntax for ${e}\nimport numpy as np\nimport pandas as pd\n# Lab implementation for ${e.toLowerCase()}`,labExp:t.relevantExpId?`Experiment Mapped (${t.relevantExpId})`:`Laboratory Experiment 1 & 2`})),$.currentIndex=0,$.isFlipped=!1;let n=document.getElementById(`flipDeckModuleCode`),r=document.getElementById(`flipDeckModuleTitle`);n&&(n.textContent=t.code),r&&(r.innerHTML=`${t.code}: ${t.title} &mdash; Interactive Syllabus Deck`);let i=document.getElementById(`flipQuickJumpSelect`);i&&(i.innerHTML=$.cards.map((e,t)=>`
      <option value="${t}">Card ${t+1}: ${e.topic}</option>
    `).join(``),i.value=`0`);let a=document.getElementById(`flipDotsIndicator`);a&&(a.innerHTML=$.cards.map((e,t)=>`
      <button type="button" class="flip-dot ${t===0?`active`:``}" data-index="${t}" title="Jump to Card ${t+1}"></button>
    `).join(``),a.querySelectorAll(`.flip-dot`).forEach(e=>{e.addEventListener(`click`,()=>{rf(parseInt(e.dataset.index,10))})})),$d()}function $d(){if(!$.cards||!$.cards.length)return;let e=$.currentIndex,t=$.cards[e],n=$.cards.length,r=document.getElementById(`flipDeckCardCountDisplay`);r&&(r.textContent=`Card ${e+1} of ${n}`);let i=document.getElementById(`flipProgressBarFill`);if(i){let t=(e+1)/n*100;i.style.width=`${t}%`}document.querySelectorAll(`#flipDotsIndicator .flip-dot`).forEach((t,n)=>{t.classList.toggle(`active`,n===e)});let a=document.getElementById(`flipQuickJumpSelect`);a&&(a.value=String(e));let o=document.getElementById(`flipCardInner`);o&&o.classList.toggle(`is-flipped`,$.isFlipped);let s=document.getElementById(`flipCardPrevBtn`),c=document.getElementById(`flipCardNextBtn`);s&&(s.disabled=e===0),c&&(c.disabled=e===n-1);let l=document.getElementById(`flipCardFrontFace`);if(l){let r=(Array.isArray(t.highlights)&&t.highlights.length>0?t.highlights:Array.isArray(t.breakdown)?t.breakdown.slice(0,3):t.summary?[t.summary]:[]).map(e=>`
      <li><i data-lucide="check-circle-2"></i> <span>${e}</span></li>
    `).join(``),i=t.labExp||t.labMapping||`Laboratory Experiment Mapped`;l.innerHTML=`
      <div>
        <div class="flip-card-top-row">
          <span class="flip-unit-pill"><i data-lucide="bookmark"></i> ${t.unit||`Core Unit`}</span>
          <span class="flip-card-index-badge">Topic ${e+1} of ${n}</span>
        </div>
        <h3 class="flip-topic-title">${t.topic}</h3>
        <div class="flip-question-box">
          <div class="flip-question-label">
            <i data-lucide="help-circle"></i> Key Concept &amp; Discussion Prompt
          </div>
          <p class="flip-question-text">&ldquo;${t.question}&rdquo;</p>
        </div>
        <ul class="flip-highlights-list">
          ${r}
        </ul>
      </div>
      <div class="flip-card-footer">
        <span class="flip-lab-link-pill">
          <i data-lucide="flask-conical"></i> ${i}
        </span>
        <span class="flip-hint-badge">
          <i data-lucide="rotate-cw"></i> Click anywhere to flip for technical breakdown
        </span>
      </div>
    `}let u=document.getElementById(`flipCardBackFace`);if(u){let e=(Array.isArray(t.breakdown)&&t.breakdown.length>0?t.breakdown:Array.isArray(t.highlights)?t.highlights:[t.summary||`Technical breakdown details`]).map(e=>`
      <li>${e}</li>
    `).join(``),n=t.syntax||t.keySyntax||``,r=n?`
      <div class="flip-syntax-box">
        <div class="flip-syntax-label">
          <i data-lucide="code-2"></i> Practical Python Syntax / Command
        </div>
        <pre class="flip-syntax-code"><code>${n}</code></pre>
      </div>
    `:``,i=t.labExp||t.labMapping||`Directly tested in Laboratory Experiments`;u.innerHTML=`
      <div>
        <div class="flip-back-header">
          <span class="flip-back-badge"><i data-lucide="book-open"></i> Technical In-Depth</span>
          <span class="flip-card-index-badge">${t.unit||`Syllabus Breakdown`}</span>
        </div>
        <h4 class="flip-back-topic-sub">${t.topic} &mdash; Practical Mechanics</h4>
        <div class="flip-breakdown-box">
          <ul class="flip-breakdown-points">
            ${e}
          </ul>
        </div>
        ${r}
        <div class="flip-lab-callout">
          <i data-lucide="zap"></i>
          <div><strong>Lab Mapping:</strong> ${i}</div>
        </div>
      </div>
      <div class="flip-card-footer">
        <span class="flip-lab-link-pill">
          <i data-lucide="check"></i> Mohan Babu University Curriculum
        </span>
        <span class="flip-hint-badge">
          <i data-lucide="rotate-ccw"></i> Click anywhere to flip back to front
        </span>
      </div>
    `}lucide.createIcons()}function ef(){$.isFlipped=!$.isFlipped;let e=document.getElementById(`flipCardInner`);e&&e.classList.toggle(`is-flipped`,$.isFlipped)}function tf(){$.currentIndex<$.cards.length-1&&($.currentIndex++,$.isFlipped=!1,$d())}function nf(){$.currentIndex>0&&($.currentIndex--,$.isFlipped=!1,$d())}function rf(e){e>=0&&e<$.cards.length&&($.currentIndex=e,$.isFlipped=!1,$d())}function af(){if(!$.cards||!$.cards.length)return;let e=[...$.cards];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}$.cards=e,$.currentIndex=0,$.isFlipped=!1;let t=document.getElementById(`flipQuickJumpSelect`);t&&(t.innerHTML=$.cards.map((e,t)=>`
      <option value="${t}">Card ${t+1}: ${e.topic}</option>
    `).join(``)),$d(),Y(`Shuffled syllabus flip deck!`)}function of(){Jd&&(Qd(Jd),Y(`Reset flip deck to original syllabus order.`))}async function sf(e,t=`study`){let n=J.find(t=>t.id===e);Jd=e;let r=`study`,i=null;if(t===`flipcards`?r=`flipcards`:t===`document`?r=`document`:t===`study`?r=`study`:typeof t==`string`&&(t.startsWith(`data:`)||t.startsWith(`blob:`)||t.startsWith(`http`))?(i=t,r=`document`):r=`study`,!n&&!i)return;let a=document.getElementById(`modulePdfViewerModal`),o=document.getElementById(`pdfViewerModalTitle`),s=document.getElementById(`pdfViewerModalSubtitle`),c=document.getElementById(`modulePdfIframe`),l=document.getElementById(`downloadPdfViewerBtn`),u=document.getElementById(`openPdfNewTabBtn`),d=document.getElementById(`modulePdfFallbackState`),f=document.getElementById(`fallbackDownloadLink`),p=n?`${n.code}: ${n.title}`:`Syllabus PDF Document`,m=n?.pdfFileName||`${n?.code||`Module`}_Syllabus.pdf`,h=n?.pdfFileSize||`PDF Document`;o&&(o.textContent=p),s&&(s.textContent=`${m} • ${h} • Mohan Babu University`),a&&(a.style.display=`flex`);try{Zd(e),Qd(e),Xd(r)}catch(e){console.warn(`UI mode setup warning:`,e)}lucide.createIcons();try{let e=i;if(!e&&n){let t=await vu(n.id);e=t?.dataUrl?t.dataUrl:n.pdfDataUrl?n.pdfDataUrl:Tu(n)}if(e){if(Zu){try{URL.revokeObjectURL(Zu)}catch{}Zu=null}let t=Qu(e);t&&t.startsWith(`blob:`)&&(Zu=t),c&&(c.src=t,c.style.display=`block`),d&&(d.style.display=`none`),l&&(l.href=t,l.download=m,l.onclick=e=>{e.preventDefault(),lf(Jd)}),f&&(f.href=t,f.download=m,f.onclick=e=>{e.preventDefault(),lf(Jd)}),u&&(u.onclick=e=>{e.preventDefault(),window.open(t,`_blank`)})}else c&&(c.style.display=`none`),d&&(d.style.display=`flex`)}catch(e){console.error(`PDF loading error:`,e),c&&(c.style.display=`none`),d&&(d.style.display=`flex`)}}function cf(){let e=document.getElementById(`modulePdfViewerModal`),t=document.getElementById(`modulePdfIframe`);if(t&&(t.src=``),Zu){try{URL.revokeObjectURL(Zu)}catch{}Zu=null}e&&(e.style.display=`none`),Jd=null}async function lf(e){let t=J.find(t=>t.id===e);if(t)try{let e=null,n=await vu(t.id);if(e=n?.dataUrl?n.dataUrl:t.pdfDataUrl?t.pdfDataUrl:Tu(t),!e){Y(`Unable to generate PDF document`,`error`);return}let r=Qu(e),i=document.createElement(`a`);i.href=r,i.download=t.pdfFileName||`${t.code}_Syllabus.pdf`,document.body.appendChild(i),i.click(),document.body.removeChild(i),setTimeout(()=>{try{URL.revokeObjectURL(r)}catch{}},2e3),Y(`Downloading ${i.download}`)}catch(e){console.error(`Download module PDF failed:`,e),Y(`Error downloading PDF`,`error`)}}function uf(){confirm(`Reset all curriculum modules to official Mohan Babu University presets? (Any uploaded syllabus PDFs and custom tracks will be replaced)`)&&(J=JSON.parse(JSON.stringify(Gl)).map(e=>({...e,hasPdf:!0,pdfFileName:`${e.code}_Curriculum_Syllabus.pdf`,pdfFileSize:`1.24 MB`,pdfUploadDate:`Academic 2026-27`})),bd(),Wd(),Y(`Curriculum modules reset to official defaults!`))}var df={iris:{name:`Iris Flower Dataset`,rows:150,cols:5,columns:[`sepal_length`,`sepal_width`,`petal_length`,`petal_width`,`species`],data:[[`5.1`,`3.5`,`1.4`,`0.2`,`setosa`],[`4.9`,`3.0`,`1.4`,`0.2`,`setosa`],[`4.7`,`3.2`,`1.3`,`0.2`,`setosa`],[`7.0`,`3.2`,`4.7`,`1.4`,`versicolor`],[`6.4`,`3.2`,`4.5`,`1.5`,`versicolor`],[`6.3`,`3.3`,`6.0`,`2.5`,`virginica`],[`5.8`,`2.7`,`5.1`,`1.9`,`virginica`],[`7.1`,`3.0`,`5.9`,`2.1`,`virginica`]]},titanic:{name:`Titanic Passenger Demographics`,rows:891,cols:6,columns:[`PassengerId`,`Survived`,`Pclass`,`Sex`,`Age`,`Fare`],data:[[`1`,`0`,`3`,`male`,`22.0`,`7.25`],[`2`,`1`,`1`,`female`,`38.0`,`71.28`],[`3`,`1`,`3`,`female`,`26.0`,`7.925`],[`4`,`1`,`1`,`female`,`35.0`,`53.10`],[`5`,`0`,`3`,`male`,`35.0`,`8.05`],[`6`,`0`,`3`,`male`,`NaN`,`8.458`]]},stocks:{name:`Tech Stock Time Series`,rows:100,cols:5,columns:[`Date`,`Ticker`,`Open`,`High`,`Close`],data:[[`2026-10-01`,`AAPL`,`228.50`,`232.10`,`231.40`],[`2026-10-02`,`AAPL`,`231.80`,`234.00`,`233.25`],[`2026-10-03`,`MSFT`,`425.10`,`429.50`,`428.80`],[`2026-10-04`,`GOOGL`,`168.20`,`171.40`,`170.90`],[`2026-10-05`,`NVDA`,`124.50`,`129.80`,`128.90`]]},students:{name:`MBU Data Science Lab Performance`,rows:50,cols:6,columns:[`Roll_No`,`Student_Name`,`Exp4_Score`,`Exp5_Score`,`Exp6_Score`,`Status`],data:[[`24102A030078`,`M. Pradyumna Devi`,`98`,`96`,`99`,`Exemplary`],[`24102A030079`,`K. Sai Tharun`,`92`,`94`,`91`,`Proficient`],[`24102A030080`,`P. Ananya Rao`,`95`,`97`,`96`,`Exemplary`],[`24102A030081`,`B. Vamsi Krishna`,`88`,`90`,`89`,`Competent`],[`24102A030082`,`D. Meghana`,`94`,`93`,`95`,`Proficient`]]}},ff={custom:`# Interactive Data Science Python Scratchpad
import numpy as np
import pandas as pd

print("Hello from MBU Data Science REPL!")
data = np.random.randn(5, 3)
print("Generated Matrix shape:", data.shape)
print("Mean:", np.round(np.mean(data), 4))
`,numpy:`# NumPy Matrix & Statistical Operations
import numpy as np

A = np.array([[2, 1], [5, 3]])
inv_A = np.linalg.inv(A)
det_A = np.linalg.det(A)

print("Original Matrix A:
", A)
print("Determinant of A:", round(det_A, 4))
print("Inverse Matrix A^(-1):
", np.round(inv_A, 4))
print("Identity Check:
", np.round(A @ inv_A, 2))
`,pandas:`# Pandas MultiIndex & Reshaping
import pandas as pd

arrays = [
    ['Engineering', 'Engineering', 'Science', 'Science'],
    ['DataScience', 'CSE', 'Physics', 'Chemistry']
]
idx = pd.MultiIndex.from_arrays(arrays, names=['School', 'Major'])
s = pd.Series([96, 92, 88, 85], index=idx, name="Enrollment")

print("Hierarchical Series:")
print(s)
print("
Slicing 'Engineering':")
print(s.loc['Engineering'])
`,timeseries:`# Stationarity ADF Simulation
import numpy as np

# Simulate random walk (non-stationary)
np.random.seed(42)
white_noise = np.random.normal(0, 1, 100)
random_walk = np.cumsum(white_noise)

# First differencing to induce weak stationarity
stationary_diff = np.diff(random_walk)

print("Original Random Walk Variance:", np.round(np.var(random_walk), 4))
print("Differenced Series Variance:", np.round(np.var(stationary_diff), 4))
print("ADF Null Hypothesis: Presence of Unit Root")
print("Status: First differencing successfully stabilized series variance!")
`,linear_reg:`# Ordinary Least Squares (OLS) Linear Regression
import numpy as np

x = np.array([1, 2, 3, 4, 5, 6, 7, 8])
y = np.array([2.1, 3.8, 6.2, 7.9, 10.3, 11.9, 14.1, 16.0])

slope, intercept = np.polyfit(x, y, 1)
y_pred = slope * x + intercept
residuals = y - y_pred
r2 = 1 - (np.sum(residuals**2) / np.sum((y - np.mean(y))**2))

print(f"Fitted Equation: y = {slope:.3f}x + {intercept:.3f}")
print(f"Coefficient of Determination R^2: {r2:.4f}")
print("Status: Strong positive linear association detected.")
`};function pf(){mf(),hf(),_f(),bf()}function mf(){let e=document.getElementById(`scratchpadEditor`);e&&!e.value&&(e.value=ff.custom)}function hf(){let e=document.getElementById(`datasetSelector`);e&&gf(e.value||`iris`)}function gf(e){let t=df[e];if(!t)return;let n=document.getElementById(`datasetMetaStrip`),r=document.getElementById(`datasetTableContainer`);n&&r&&(n.innerHTML=`
    <div class="dataset-pill"><strong>Dataset:</strong> ${t.name}</div>
    <div class="dataset-pill"><strong>Records:</strong> ${t.rows} Rows</div>
    <div class="dataset-pill"><strong>Features:</strong> ${t.cols} Columns</div>
    <div class="dataset-pill"><strong>Missing Values:</strong> 0 (Clean)</div>
    <div class="dataset-pill"><strong>Memory Footprint:</strong> ~${Math.round(t.rows*t.cols*8/1024*10)/10} KB</div>
  `,r.innerHTML=`
    <table class="dataset-table">
      <thead>
        <tr>${t.columns.map(e=>`<th>${e}</th>`).join(``)}</tr>
      </thead>
      <tbody>
        ${t.data.map(e=>`
    <tr>
      ${e.map(e=>`<td>${e}</td>`).join(``)}
    </tr>
  `).join(``)}
      </tbody>
    </table>
  `)}function _f(){vf(),yf()}function vf(){let e=parseFloat(document.getElementById(`calcTP`)?.value)||0,t=parseFloat(document.getElementById(`calcFP`)?.value)||0,n=parseFloat(document.getElementById(`calcFN`)?.value)||0,r=parseFloat(document.getElementById(`calcTN`)?.value)||0,i=e+t+n+r,a=i>0?(e+r)/i:0,o=e+t>0?e/(e+t):0,s=e+n>0?e/(e+n):0,c=r+t>0?r/(r+t):0,l=o+s>0?2*o*s/(o+s):0,u=document.getElementById(`cmCalcResults`);u&&(u.innerHTML=`
      <div class="calc-result-card">
        <div class="calc-result-val">${(a*100).toFixed(1)}%</div>
        <div class="calc-result-label">Accuracy</div>
      </div>
      <div class="calc-result-card">
        <div class="calc-result-val">${(o*100).toFixed(1)}%</div>
        <div class="calc-result-label">Precision</div>
      </div>
      <div class="calc-result-card">
        <div class="calc-result-val">${(s*100).toFixed(1)}%</div>
        <div class="calc-result-label">Recall (Sensitivity)</div>
      </div>
      <div class="calc-result-card">
        <div class="calc-result-val">${(c*100).toFixed(1)}%</div>
        <div class="calc-result-label">Specificity</div>
      </div>
      <div class="calc-result-card">
        <div class="calc-result-val">${l.toFixed(3)}</div>
        <div class="calc-result-label">F1-Score</div>
      </div>
      <div class="calc-result-card">
        <div class="calc-result-val">${i}</div>
        <div class="calc-result-label">Total Samples</div>
      </div>
    `)}function yf(){let e=parseFloat(document.getElementById(`calcAdfStat`)?.value)||0,t=parseFloat(document.getElementById(`calcAdfCrit1`)?.value)||-3.48,n=parseFloat(document.getElementById(`calcAdfCrit5`)?.value)||-2.88,r=document.getElementById(`adfVerdictBox`);r&&(r.innerHTML=e<t?`
      <div class="adf-verdict-title text-green"><i data-lucide="check-circle"></i> Highly Stationary Series (p < 0.01)</div>
      <div class="adf-verdict-desc">Test statistic (${e}) is more negative than the 1% critical threshold (${t}). We firmly reject the null hypothesis of a unit root at the 99% confidence level. Appropriate for immediate ARIMA modeling without differencing.</div>
    `:e<n?`
      <div class="adf-verdict-title text-cyan"><i data-lucide="check-circle-2"></i> Stationary Series (p < 0.05)</div>
      <div class="adf-verdict-desc">Test statistic (${e}) is more negative than the 5% critical threshold (${n}). Reject the null hypothesis of unit root at 95% confidence level. Appropriate for stochastic modeling.</div>
    `:`
      <div class="adf-verdict-title text-amber"><i data-lucide="alert-triangle"></i> Non-Stationary Series (Fail to Reject Null)</div>
      <div class="adf-verdict-desc">Test statistic (${e}) is greater than the 5% critical threshold (${n}). Strong presence of unit root. Action required: apply first differencing <code>df['diff'] = df.diff()</code> or logarithmic transformations.</div>
    `,lucide.createIcons())}function bf(){let e=document.getElementById(`cheatsheetsContainer`);e&&(e.innerHTML=[{category:`Pandas Tabular & MultiIndex`,snippets:[{code:`pd.MultiIndex.from_arrays([outer, inner])`,desc:`Build hierarchical index`},{code:`df.unstack(level='Branch')`,desc:`Pivot inner index into columns`},{code:`df.combine_first(fallback_df)`,desc:`Impute nulls with fallback values`},{code:`df.resample('3h').mean()`,desc:`Downsample temporal datetime series`}]},{category:`Time Series & Econometrics`,snippets:[{code:`from statsmodels.tsa.stattools import adfuller`,desc:`Import ADF stationarity test`},{code:`result = adfuller(series.dropna())`,desc:`Compute ADF statistic & p-value`},{code:`from statsmodels.tsa.seasonal import seasonal_decompose`,desc:`STL trend & seasonal decomposition`},{code:`from statsmodels.tsa.arima.model import ARIMA`,desc:`Fit ARIMA(p,d,q) forecasting model`}]},{category:`NumPy Vectorized Math`,snippets:[{code:`np.random.randn(rows, cols)`,desc:`Standard normal matrix distribution`},{code:`np.linalg.inv(matrix)`,desc:`Compute inverse of square matrix`},{code:`np.where(condition, if_true, if_false)`,desc:`Vectorized ternary conditional`},{code:`np.cumsum(white_noise)`,desc:`Generate stochastic random walk`}]},{category:`Matplotlib & Seaborn Graphics`,snippets:[{code:`fig, axes = plt.subplots(nrows, ncols, figsize=(10,6))`,desc:`Multi-panel figure grid`},{code:`sns.heatmap(df.corr(), annot=True, cmap='coolwarm')`,desc:`Correlation matrix heatmap`},{code:`plt.tight_layout()`,desc:`Prevent subplot label overlapping`},{code:`plt.savefig('output.png', dpi=300, bbox_inches='tight')`,desc:`Export high-resolution figure`}]}].map(e=>`
    <div class="cheatsheet-card">
      <div class="cheatsheet-header">
        <i data-lucide="bookmark" class="text-cyan"></i>
        <span>${e.category}</span>
      </div>
      <div class="cheatsheet-snippets">
        ${e.snippets.map(e=>`
          <div class="snippet-row">
            <div>
              <div class="snippet-code"><code>${e.code}</code></div>
              <div class="snippet-desc">${e.desc}</div>
            </div>
            <button class="btn-copy-snippet" data-copy="${e.code}" title="Copy snippet">
              <i data-lucide="copy" style="width: 13px; height: 13px;"></i>
            </button>
          </div>
        `).join(``)}
      </div>
    </div>
  `).join(``),e.querySelectorAll(`.btn-copy-snippet`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.copy;navigator.clipboard.writeText(t).then(()=>{Y(`Snippet copied!`)})})}),lucide.createIcons())}function xf(){let e=document.getElementById(`homeQuickExpsGrid`);e&&(e.innerHTML=K.map(e=>{let t=(e.subTasks||[]).map(t=>`
        <button class="home-quick-subtask-btn" data-exp-id="${e.id}" data-task-letter="${t.letter}" title="Launch ${t.codeId||t.letter}: ${W(t.title)}">
          ${t.letter}
        </button>
      `).join(``);return`
        <div class="home-quick-exp-card">
          <div>
            <div class="home-quick-exp-top">
              <span class="home-quick-exp-num">Exp ${e.number}</span>
              <span class="home-quick-exp-cat">${W(e.category)}</span>
            </div>
            <h4 class="home-quick-exp-title">${W(e.title)}</h4>
            <div class="home-quick-subtasks">
              ${t}
            </div>
          </div>
          <button class="home-quick-card-btn" data-exp-id="${e.id}">
            <span>Launch Experiment</span>
            <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
          </button>
        </div>
      `}).join(``),e.querySelectorAll(`.home-quick-subtask-btn`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation();let n=e.dataset.expId,r=e.dataset.taskLetter;Z(`workspace`,n,r)})}),e.querySelectorAll(`.home-quick-card-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.expId;Z(`overview`,t)})})),document.getElementById(`heroExploreLabBtn`)?.addEventListener(`click`,()=>X(`lab`)),document.getElementById(`heroLaunchReplBtn`)?.addEventListener(`click`,()=>{X(`tools`);let e=document.querySelector(`[data-tool="scratchpad"]`);e&&e.click()}),document.getElementById(`heroViewModulesBtn`)?.addEventListener(`click`,()=>X(`modules`)),document.getElementById(`heroViewResourcesBtn`)?.addEventListener(`click`,()=>X(`resources`)),document.getElementById(`heroViewProjectsBtn`)?.addEventListener(`click`,()=>X(`projects`)),document.getElementById(`heroOpenProfileBtn`)?.addEventListener(`click`,Ed),document.getElementById(`homeViewAllExpsBtn`)?.addEventListener(`click`,()=>X(`lab`)),document.querySelectorAll(`.pillar-card`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.jumpTab;t&&X(t)})}),lucide.createIcons()}function Sf(){let e=document.getElementById(`resourceDatasetsContainer`),t=document.getElementById(`resourceDocsContainer`),n=document.getElementById(`resourceBooksContainer`),r=document.getElementById(`resourceSnippetsContainer`);e&&(e.innerHTML=Kl.datasets.map(e=>`
      <div class="dataset-resource-card">
        <div>
          <div class="dataset-card-header">
            <div class="dataset-icon-circle">
              <i data-lucide="${e.icon||`database`}"></i>
            </div>
            <span class="project-domain-tag">${W(e.category)}</span>
          </div>
          <h4 class="dataset-card-title">${W(e.title)}</h4>
          <p class="dataset-card-desc">${W(e.description)}</p>
          <div class="dataset-meta-pills">
            <span class="dataset-meta-pill"><i data-lucide="rows"></i> ${W(e.samples)}</span>
            <span class="dataset-meta-pill"><i data-lucide="columns"></i> ${W(e.features)}</span>
            <span class="dataset-meta-pill"><i data-lucide="file"></i> ${W(e.format)}</span>
            <span class="dataset-meta-pill"><i data-lucide="hard-drive"></i> ${W(e.size)}</span>
          </div>
        </div>
        <div class="dataset-card-actions">
          <button class="btn-dataset-inspect" data-csv-key="${e.csvKey}" title="Open this dataset in CSV Dataset Inspector">
            <i data-lucide="file-spreadsheet" style="width: 14px; height: 14px;"></i> Inspect
          </button>
          <button class="btn-dataset-repl" data-ds-id="${e.id}" title="Load Python analysis script into REPL">
            <i data-lucide="terminal" style="width: 14px; height: 14px;"></i> REPL
          </button>
          <button class="btn-dataset-download" data-ds-id="${e.id}" title="Download CSV Dataset">
            <i data-lucide="download" style="width: 14px; height: 14px;"></i>
          </button>
        </div>
      </div>
    `).join(``),e.querySelectorAll(`.btn-dataset-inspect`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.csvKey;X(`tools`),setTimeout(()=>{let e=document.querySelector(`[data-tool="dataset"]`);e&&e.click();let n=document.getElementById(`datasetSelector`);n&&t&&(n.value=t,n.dispatchEvent(new Event(`change`)))},50)})}),e.querySelectorAll(`.btn-dataset-repl`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.dsId,n=Kl.datasets.find(e=>e.id===t);n&&n.sampleScript&&(X(`tools`),setTimeout(()=>{let e=document.querySelector(`[data-tool="scratchpad"]`);e&&e.click();let t=document.getElementById(`scratchpadEditor`);t&&(t.value=n.sampleScript,Y(`Loaded ${n.title} analysis script into REPL!`,`success`))},50))})}),e.querySelectorAll(`.btn-dataset-download`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.dsId,n=Kl.datasets.find(e=>e.id===t);n&&Cf(n)})})),t&&(t.innerHTML=Kl.officialDocs.map(e=>`
      <div class="doc-card">
        <div>
          <div class="doc-card-top">
            <div class="doc-card-icon">
              <i data-lucide="${e.icon||`globe`}"></i>
            </div>
            <span class="runtime-badge-code">${W(e.version)}</span>
          </div>
          <h4 class="doc-card-title">${W(e.name)}</h4>
          <p class="doc-card-summary">${W(e.summary)}</p>
          <div class="doc-card-topics">
            ${(e.topics||[]).map(e=>`<span class="doc-topic-tag">${W(e)}</span>`).join(``)}
          </div>
        </div>
        <div style="border-top: 1px solid rgba(255, 255, 255, 0.06); padding-top: 10px;">
          <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="btn-doc-link">
            <span>Read Official Documentation</span>
            <i data-lucide="external-link" style="width: 13px; height: 13px;"></i>
          </a>
        </div>
      </div>
    `).join(``)),n&&(n.innerHTML=Kl.textbooks.map(e=>`
      <div class="book-card">
        <div>
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
            <span class="project-domain-tag">${W(e.badge)}</span>
            <i data-lucide="${e.icon||`book-open`}" class="text-amber" style="width: 18px; height: 18px;"></i>
          </div>
          <h4 class="book-card-title">${W(e.title)}</h4>
          <div class="book-card-author">${W(e.author)} &bull; ${W(e.edition)}</div>
          <p class="book-card-desc">${W(e.description)}</p>
        </div>
        <div>
          ${e.isDownloadableManual?`
            <button class="btn-primary" id="downloadManualPdfBtn" style="width: 100%; font-size: 12px; padding: 8px;">
              <i data-lucide="file-down"></i> Generate &amp; Download Official Lab Manual PDF
            </button>
          `:`
            <span class="pillar-chip" style="display: flex; justify-content: center; width: 100%;">
              <i data-lucide="bookmark"></i> MBU Library Reference Available
            </span>
          `}
        </div>
      </div>
    `).join(``),document.getElementById(`downloadManualPdfBtn`)?.addEventListener(`click`,wf)),r&&(r.innerHTML=Kl.quickSnippets.map((e,t)=>`
      <div class="snippet-card">
        <div class="snippet-card-header">
          <div>
            <h4 class="snippet-card-title">${W(e.title)}</h4>
            <span style="font-size: 11px; color: #94a3b8;">${W(e.category)}</span>
          </div>
          <div class="snippet-actions">
            <button class="btn-ghost-sm btn-copy-snip" data-idx="${t}" title="Copy code snippet">
              <i data-lucide="copy"></i> Copy
            </button>
            <button class="btn-ghost-sm btn-run-snip" data-idx="${t}" title="Run in REPL">
              <i data-lucide="play"></i> REPL
            </button>
          </div>
        </div>
        <pre class="snippet-code-box"><code>${W(e.code)}</code></pre>
      </div>
    `).join(``),r.querySelectorAll(`.btn-copy-snip`).forEach(e=>{e.addEventListener(`click`,()=>{let t=parseInt(e.dataset.idx,10),n=Kl.quickSnippets[t];n&&navigator.clipboard.writeText(n.code).then(()=>{Y(`Copied snippet to clipboard!`,`success`)})})}),r.querySelectorAll(`.btn-run-snip`).forEach(e=>{e.addEventListener(`click`,()=>{let t=parseInt(e.dataset.idx,10),n=Kl.quickSnippets[t];n&&(X(`tools`),setTimeout(()=>{let e=document.querySelector(`[data-tool="scratchpad"]`);e&&e.click();let t=document.getElementById(`scratchpadEditor`);t&&(t.value=n.code,Y(`Loaded snippet into REPL!`,`info`))},50))})})),document.querySelectorAll(`.resource-subtab-btn`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelectorAll(`.resource-subtab-btn`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let t=e.dataset.resFilter,n=document.getElementById(`resSectionDatasets`),r=document.getElementById(`resSectionDocs`),i=document.getElementById(`resSectionBooks`),a=document.getElementById(`resSectionCheats`);n&&(n.style.display=t===`all`||t===`datasets`?`block`:`none`),r&&(r.style.display=t===`all`||t===`docs`?`block`:`none`),i&&(i.style.display=t===`all`||t===`books`?`block`:`none`),a&&(a.style.display=t===`all`||t===`cheats`?`block`:`none`)})}),lucide.createIcons()}function Cf(e){try{let t=df[e.csvKey],n=``;n=t?t.columns.join(`,`)+`
`+t.data.map(e=>e.join(`,`)).join(`
`):`feature_1,feature_2,feature_3,target
1.2,3.4,5.6,0
2.3,4.5,6.7,1
3.1,2.9,4.8,0
`;let r=new Blob([n],{type:`text/csv;charset=utf-8;`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e.filename||`${e.csvKey||`dataset`}.csv`,document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(i),Y(`Downloaded ${e.title} CSV!`)}catch(e){console.error(`CSV download error:`,e),Y(`Error downloading CSV dataset`,`error`)}}function wf(){try{let e=J[0]||Gl[0],t=Qu(Tu(e,fu[e.id])),n=document.createElement(`a`);n.href=t,n.download=`MBU_Data_Science_Digital_Library_Manual.pdf`,document.body.appendChild(n),n.click(),document.body.removeChild(n),Y(`Downloaded Official MBU Data Science Digital Library Manual PDF!`)}catch(e){console.error(`PDF download error:`,e),Y(`Lab Manual PDF generation error`,`error`)}}function Tf(){let e=document.getElementById(`projectsCardsContainer`),t=document.getElementById(`totalProjectsCount`);t&&(t.textContent=$u.length),e&&(e.innerHTML=(nd===`ALL`?$u:$u.filter(e=>e.domain.toLowerCase()===nd.toLowerCase())).map(e=>{let t=(e.techStack||[]).map(e=>`<span class="project-stack-chip">${W(e)}</span>`).join(``),n=(e.keyMetrics||[]).map(e=>`
      <span class="project-metric-item">
        ${W(e.label)}: <strong>${W(e.val)}</strong>
      </span>
    `).join(` &bull; `);return`
      <div class="project-card" id="proj-${e.id}">
        <div>
          <div class="project-card-top">
            <span class="project-domain-tag">${W(e.domain)}</span>
            <span class="project-difficulty-pill"><i data-lucide="gauge"></i> ${W(e.difficulty||`Intermediate`)}</span>
          </div>
          <h3 class="project-card-title">${W(e.title)}</h3>
          <p class="project-card-summary">${W(e.summary)}</p>
          <div class="project-stack-wrap">
            ${t}
          </div>
          ${n?`<div class="project-metrics-row">${n}</div>`:``}
        </div>
        <div class="project-card-actions">
          <button class="btn-project-run" data-proj-id="${e.id}" title="Run project script in REPL Virtual Kernel">
            <i data-lucide="play" style="width: 14px; height: 14px;"></i> Run in REPL
          </button>
          <button class="btn-project-details" data-proj-id="${e.id}" title="View Architecture & Pipeline Details">
            <i data-lucide="eye" style="width: 14px; height: 14px;"></i> Details
          </button>
          <button class="btn-ghost-sm btn-proj-download" data-proj-id="${e.id}" title="Download Python Script (.py)">
            <i data-lucide="download" style="width: 14px; height: 14px;"></i>
          </button>
        </div>
      </div>
    `}).join(``),e.querySelectorAll(`.btn-project-run`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.projId,n=$u.find(e=>e.id===t);n&&n.code&&(X(`tools`),setTimeout(()=>{let e=document.querySelector(`[data-tool="scratchpad"]`);e&&e.click();let t=document.getElementById(`scratchpadEditor`);t&&(t.value=n.code,Y(`Loaded "${n.title}" into Python REPL! Ready to run.`,`success`))},50))})}),e.querySelectorAll(`.btn-project-details`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.projId,n=$u.find(e=>e.id===t);n&&Ef(n)})}),e.querySelectorAll(`.btn-proj-download`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.projId,n=$u.find(e=>e.id===t);if(n&&n.code){let e=new Blob([n.code],{type:`text/x-python`}),t=URL.createObjectURL(e),r=document.createElement(`a`);r.href=t,r.download=`${n.id||`project`}.py`,r.click(),document.body.appendChild(r),URL.revokeObjectURL(t),Y(`Downloaded ${n.title} script!`)}})}),document.querySelectorAll(`.project-domain-chip`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelectorAll(`.project-domain-chip`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),nd=e.dataset.domain,Tf()})}),lucide.createIcons())}function Ef(e){let t=document.getElementById(`projectDetailsModal`),n=document.getElementById(`projModalTitle`),r=document.getElementById(`projModalSubtitle`),i=document.getElementById(`projectDetailsModalBody`);if(!t||!i)return;n&&(n.textContent=e.title),r&&(r.textContent=`${e.domain} • ${e.difficulty} Level • ${e.datasetName||`Curated Dataset`}`);let a=(e.techStack||[]).map(e=>`<span class="project-stack-chip">${W(e)}</span>`).join(``),o=(e.architecture||[]).map((e,t)=>`
    <div class="arch-step-item">
      <span class="arch-step-num">${t+1}</span>
      <span>${W(e)}</span>
    </div>
  `).join(``),s=(e.keyMetrics||[]).map(e=>`
    <span class="project-metric-item">
      ${W(e.label)}: <strong>${W(e.val)}</strong>
    </span>
  `).join(` &bull; `);i.innerHTML=`
    <div class="project-modal-desc-box">
      <p style="margin-bottom: 8px;"><strong>Problem Abstract:</strong> ${W(e.description||e.summary)}</p>
      <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px;">
        ${a}
      </div>
    </div>

    ${s?`
      <div class="project-metrics-row" style="margin-bottom: 20px;">
        <strong>Validation Metrics:</strong>&nbsp;${s}
      </div>
    `:``}

    <div class="project-architecture-box">
      <div class="project-arch-title"><i data-lucide="git-merge"></i> Architectural Pipeline &amp; Processing Phases</div>
      <div class="arch-steps-list">
        ${o||`<p class="text-muted">No architecture steps specified.</p>`}
      </div>
    </div>

    <div class="project-code-wrapper">
      <div class="project-code-header">
        <span style="font-size: 13px; font-weight: 700; color: #f8fafc; display: flex; align-items: center; gap: 6px;">
          <i data-lucide="terminal" class="text-cyan"></i> Complete Executable Python Code
        </span>
        <div style="display: flex; gap: 8px;">
          <button class="btn-ghost-sm" id="modalCopyProjCodeBtn">
            <i data-lucide="copy"></i> Copy Code
          </button>
          <button class="btn-hero-primary" id="modalRunProjInReplBtn" style="padding: 6px 12px; font-size: 12px;">
            <i data-lucide="play"></i> Run in REPL
          </button>
        </div>
      </div>
      <pre class="project-code-area"><code>${W(e.code)}</code></pre>
    </div>
  `,document.getElementById(`modalCopyProjCodeBtn`)?.addEventListener(`click`,()=>{navigator.clipboard.writeText(e.code).then(()=>{Y(`Project source code copied to clipboard!`,`success`)})}),document.getElementById(`modalRunProjInReplBtn`)?.addEventListener(`click`,()=>{Df(),X(`tools`),setTimeout(()=>{let t=document.querySelector(`[data-tool="scratchpad"]`);t&&t.click();let n=document.getElementById(`scratchpadEditor`);n&&(n.value=e.code,Y(`Loaded ${e.title} into Python REPL! Ready to run.`,`success`))},50)}),t.style.display=`flex`,lucide.createIcons()}function Df(){let e=document.getElementById(`projectDetailsModal`);e&&(e.style.display=`none`)}function Of(){}function kf(){let e=document.getElementById(`submitProjectModal`);e&&(e.style.display=`none`)}function Af(e){e.preventDefault();let t=document.getElementById(`formProjTitle`)?.value.trim(),n=document.getElementById(`formProjDomain`)?.value,r=document.getElementById(`formProjDifficulty`)?.value,i=document.getElementById(`formProjTechStack`)?.value.trim(),a=document.getElementById(`formProjSummary`)?.value.trim(),o=document.getElementById(`formProjCode`)?.value.trim();if(!t||!a||!o){Y(`Please fill in all required fields`,`warning`);return}let s={id:`proj-custom-${Date.now()}`,title:t,domain:n||`Machine Learning`,difficulty:r||`Intermediate`,badge:`Student Submission`,badgeColor:`#10b981`,techStack:i?i.split(`,`).map(e=>e.trim()).filter(Boolean):[`Python 3.12`],summary:a,description:a,code:o,keyMetrics:[{label:`Status`,val:`Student Research Pipeline`}],architecture:[`Data Ingestion: Load dataset into virtual Python kernel`,`Feature Processing: Transform & clean attributes`,`Model Execution: Fit mathematical estimator or algorithm`,`Evaluation: Print diagnostic metrics`]};$u.unshift(s),Sd(),kf(),Tf(),Y(`Project "${t}" submitted and added to portfolio!`,`success`)}var jf=[];function Mf(){document.getElementById(`addExperimentModal`).style.display=`none`}function Nf(){let e=document.getElementById(`formExpDescription`).value.trim(),t=e?e.split(/\s+/).length:0,n=document.getElementById(`wordCountBadge`);n.textContent=`${t} / ~15 words`,n.style.color=t>=10&&t<=20?`#10b981`:t>25?`#f43f5e`:`#38bdf8`}function Pf(){let e=document.getElementById(`subTasksRowsContainer`);e.innerHTML=``,jf.forEach((t,n)=>{t.letter=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`[n]||`${n+1}`;let r=document.createElement(`div`);r.className=`subtask-form-card`,r.innerHTML=`
      <div class="subtask-form-card-header">
        <span class="subtask-code-badge">Sub-Task (${t.letter})</span>
        ${jf.length>1?`
          <button type="button" class="btn-remove-subtask" data-idx="${n}">
            <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i> Remove
          </button>
        `:``}
      </div>
      <div class="form-row-2">
        <div class="form-group">
          <label>Task Title <span class="required">*</span></label>
          <input type="text" class="subtask-title-input" data-idx="${n}" value="${t.title||``}" placeholder="e.g. Model Training & Validation" required />
        </div>
        <div class="form-group">
          <label>YouTube Video URL</label>
          <input type="url" class="subtask-video-input" data-idx="${n}" value="${t.videoUrl||``}" placeholder="https://www.youtube.com/embed/..." />
        </div>
      </div>
      <div class="form-group" style="margin-top: 8px;">
        <label>Python Code Snippet</label>
        <textarea rows="3" class="subtask-code-input" data-idx="${n}" placeholder="import torch...">${t.code||``}</textarea>
      </div>
      <div class="form-group" style="margin-top: 8px;">
        <label>Execution Output Text</label>
        <textarea rows="2" class="subtask-output-input" data-idx="${n}" placeholder="Output statistics...">${t.output||``}</textarea>
      </div>
    `,e.appendChild(r)}),e.querySelectorAll(`.subtask-title-input`).forEach(e=>{e.addEventListener(`input`,e=>{jf[e.target.dataset.idx].title=e.target.value})}),e.querySelectorAll(`.subtask-video-input`).forEach(e=>{e.addEventListener(`input`,e=>{jf[e.target.dataset.idx].videoUrl=e.target.value})}),e.querySelectorAll(`.subtask-code-input`).forEach(e=>{e.addEventListener(`input`,e=>{jf[e.target.dataset.idx].code=e.target.value})}),e.querySelectorAll(`.subtask-output-input`).forEach(e=>{e.addEventListener(`input`,e=>{jf[e.target.dataset.idx].output=e.target.value})}),e.querySelectorAll(`.btn-remove-subtask`).forEach(e=>{e.addEventListener(`click`,e=>{let t=parseInt(e.currentTarget.dataset.idx);jf.splice(t,1),Pf()})}),lucide.createIcons()}function Ff(e){e.preventDefault();let t=document.getElementById(`editExperimentId`).value,n=document.getElementById(`formExpNumber`).value.trim(),r=document.getElementById(`formExpTitle`).value.trim(),i=document.getElementById(`formExpCategory`).value,a=document.getElementById(`formExpDescription`).value.trim(),o=document.getElementById(`formExpVideoUrl`).value.trim()||`https://www.youtube.com/embed/e8Yw4alG16Q`,s=document.getElementById(`formExpThumbnail`).value.trim()||`https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80`,c=jf.map((e,t)=>({...e,letter:e.letter,codeId:`${n}${e.letter}`,title:e.title||`Sub-Task ${e.letter}`,duration:e.duration||`10:00`,videoUrl:Md(e.videoUrl)||Md(o),concept:e.concept||`Theoretical framework for ${e.title}`,code:e.code||`# Lab Module ${n}${e.letter}\nprint("Executed successfully")`,output:e.output||`[OUTPUT ${n}${e.letter}]\nExecution time: 0.24s\nAccuracy: 97.2%`,chartType:e.chartType||`line`,chartData:e.chartData||{labels:[`Step 1`,`Step 2`,`Step 3`,`Step 4`,`Step 5`],datasets:[{label:`Performance Trajectory`,data:[10,25,45,78,92],borderColor:`#38bdf8`,backgroundColor:`rgba(56, 189, 248, 0.2)`,tension:.3}]}}));if(t){let e=K.findIndex(e=>e.id===t);e!==-1&&(K[e]={...K[e],number:n,title:r,category:i,description:a,previewVideoUrl:Md(o),videoThumbnail:s,subTasks:c,userModified:!0,updatedAt:new Date().toISOString()},Y(`Experiment ${n} successfully updated!`))}else{let e={id:`exp-${Date.now()}`,number:n,title:r,category:i,previewDuration:`00:10`,videoThumbnail:s,previewVideoUrl:Md(o),description:a,tags:[i,`Data Science`,`Python`],subTasks:c,userModified:!0,createdAt:new Date().toISOString()};K.unshift(e),Y(`Experiment ${n} added to laboratory curriculum!`),Hl({particleCount:100,spread:70,origin:{y:.6}})}gd(),Mf(),Z(`grid`)}function If(){let e={metadata:{institution:`Mohan Babu University`,lab:`Data Science Digital Library`,department:`Department of Data Science`,motto:`Dream. Believe. Achieve.`,exportedAt:new Date().toISOString(),version:`1.0.0`},profile:q,experiments:K,modules:J.map(e=>{let t={...e};return delete t.pdfDataUrl,t})},t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`MBU_DataScience_Digital_Lab_Library_${new Date().toISOString().slice(0,10)}.json`,r.click(),URL.revokeObjectURL(n),Y(`Curriculum JSON exported successfully!`)}function Lf(e){let t=e.target.files[0];if(!t)return;let n=new FileReader;n.onload=e=>{try{let t=JSON.parse(e.target.result);t.experiments&&Array.isArray(t.experiments)?(K=t.experiments,t.profile&&(q=t.profile),t.modules&&Array.isArray(t.modules)&&(J=t.modules,bd(),Wd()),gd(),vd(),Cd(),jd(),Y(`Imported ${K.length} experiments successfully!`)):Y(`Invalid JSON file schema`,`info`)}catch{Y(`Error parsing JSON file`,`info`)}},n.readAsText(t),e.target.value=``}function Rf(){confirm(`Reset all experiments and modules to official Mohan Babu University presets? (Custom experiments will be replaced)`)&&(K=JSON.parse(JSON.stringify(Wl)),q={...H},uf(),gd(),vd(),Cd(),Z(`grid`),Y(`Reset to official MBU laboratory defaults!`))}document.addEventListener(`DOMContentLoaded`,()=>{md(),Nu(),Bu(),Uu({onOpenScratchpad:()=>{if(ed===`workspace`){let e=document.getElementById(`workspaceCodeEditor`);if(e){e.scrollIntoView({behavior:`smooth`,block:`center`}),e.focus();return}}Z(`grid`),X(`tools`),setTimeout(()=>{let e=document.querySelector(`[data-tool="scratchpad"]`);e&&e.click();let t=document.getElementById(`scratchpadEditor`);t&&(t.scrollIntoView({behavior:`smooth`,block:`center`}),t.focus())},60)}}),Cd(),jd(),Wd(),Fu(),Au(),Wu(),Gu(),X(td||`homepage`),document.getElementById(`celebrateMasteryBtn`)?.addEventListener(`click`,()=>{Vu()});let e=document.getElementById(`experimentSearchInput`),t=document.getElementById(`clearSearchBtn`),n=document.getElementById(`activeQueryNotice`),r=document.getElementById(`activeQueryText`),i=document.getElementById(`resetQueryFilterBtn`);if(e){e.addEventListener(`input`,e=>{od=e.target.value,t&&(t.style.display=od?`flex`:`none`),n&&(od.trim()?(n.style.display=`flex`,r.textContent=`"${od}"`):n.style.display=`none`),ed===`grid`?jd():Z(`grid`)}),t.addEventListener(`click`,()=>{e.value=``,od=``,t.style.display=`none`,n&&(n.style.display=`none`),jd(),e.focus()}),i?.addEventListener(`click`,()=>{e.value=``,od=``,t.style.display=`none`,n.style.display=`none`,jd()});let a=document.getElementById(`searchSubmitBtn`);a&&a.addEventListener(`click`,()=>{e.focus(),ed===`grid`?jd():Z(`grid`)}),window.addEventListener(`keydown`,t=>{(t.ctrlKey&&t.key===`k`||t.key===`/`&&document.activeElement.tagName!==`INPUT`&&document.activeElement.tagName!==`TEXTAREA`)&&(t.preventDefault(),e.focus())})}let a=document.querySelectorAll(`.category-chip`);function o(e){ad=e,a.forEach(t=>{t.classList.toggle(`active`,t.dataset.category.toLowerCase()===e.toLowerCase())}),td!==`experiments`&&X(`experiments`),ed===`grid`?jd():Z(`grid`)}a.forEach(e=>{e.addEventListener(`click`,()=>{U(`click`),o(e.dataset.category)})});let s=document.getElementById(`experimentsGrid`);s&&s.addEventListener(`click`,e=>{let t=e.target.closest(`.subtask-pill`);if(t){let e=t.dataset.expId,n=t.dataset.taskLetter;Z(`workspace`,e,n);return}let n=e.target.closest(`[data-action="launch"]`);if(n){let e=n.dataset.expId;Z(`workspace`,e,n.dataset.firstLetter||`A`);return}let r=e.target.closest(`[data-action="overview"]`);if(r){let e=r.dataset.expId;Z(`overview`,e);return}}),document.getElementById(`overviewBackToGridBtn`)?.addEventListener(`click`,()=>Z(`grid`)),document.getElementById(`workspaceBackToOverviewBtn`)?.addEventListener(`click`,()=>Z(`overview`,rd)),document.getElementById(`wsBottomOverviewBtn`)?.addEventListener(`click`,()=>Z(`overview`,rd)),document.getElementById(`overviewStartFirstSubTaskBtn`)?.addEventListener(`click`,()=>{let e=K.find(e=>e.id===rd);e&&e.subTasks&&e.subTasks.length>0&&Z(`workspace`,rd,e.subTasks[0].letter)}),document.getElementById(`executeCodeBtn`)?.addEventListener(`click`,Vd),document.getElementById(`copyCodeBtn`)?.addEventListener(`click`,Hd);let c=document.getElementById(`toggleIdeLayoutBtn`),l=document.querySelector(`.split-ide-grid`);c?.addEventListener(`click`,()=>{if(l){let e=l.classList.toggle(`stacked-layout`),t=document.getElementById(`layoutToggleIcon`),n=document.getElementById(`layoutToggleText`);t&&t.setAttribute(`data-lucide`,e?`rows-2`:`columns-2`),n&&(n.textContent=e?`Stacked`:`Split`),window.lucide&&lucide.createIcons(),Y(e?`Switched to Full-Width Stacked Layout`:`Switched to Side-by-Side Split Layout`)}});function u(){let e=K.find(e=>e.id===rd);if(!e)return;let t=(e.subTasks||[]).find(e=>e.letter===id)||e.subTasks?.[0],n=document.getElementById(`vivaQuestionsList`),r=document.getElementById(`vivaQuestionCountBadge`),i=document.getElementById(`vivaTaskTitleDisplay`);i&&t&&(i.textContent=`${t.codeId||t.letter}: ${t.title} — Viva Voce`);let a=e.vivaQuestions&&e.vivaQuestions.length>0?e.vivaQuestions:[{q:`What is the computational objective of ${t?.title||`this experiment`}?`,a:`To implement, verify, and evaluate algorithms with optimal time-space complexity and statistical accuracy within the Python runtime.`,concept:`Algorithm Verification`},{q:`How does the virtual Python WebAssembly kernel execute this code?`,a:`Pyodide compiles the CPython 3.12 interpreter to WebAssembly (WASM), executing NumPy and Pandas operations directly within client-side memory pointers with zero server roundtrips.`,concept:`WebAssembly AST Execution`},{q:`What edge cases should be considered in this data science workflow?`,a:`Handling NaN/null values in matrices, avoiding zero-division in normalized scales, and maintaining matrix dimensional compatibility during vector broadcasting.`,concept:`Edge Case Robustness`}];r&&(r.textContent=`${a.length} Questions`),n&&(n.innerHTML=``,a.forEach((e,t)=>{let r=document.createElement(`div`);r.className=`viva-q-card`,r.innerHTML=`
        <div class="viva-q-header">
          <span class="viva-q-number">Q${t+1}</span>
          <h5 class="viva-q-title">${e.q}</h5>
          <button class="viva-reveal-btn" type="button" data-revealed="false">
            <i data-lucide="eye"></i> <span>Reveal</span>
          </button>
        </div>
        <div class="viva-q-answer" style="display: none;">
          <div>${e.a}</div>
          <div><span class="viva-q-concept-tag">${e.concept||`Data Science Theory`}</span></div>
        </div>
      `;let i=r.querySelector(`.viva-reveal-btn`),a=r.querySelector(`.viva-q-answer`),o=r.querySelector(`.viva-q-header`);function s(e){e.stopPropagation(),a.style.display===`none`?(a.style.display=`block`,i.innerHTML=`<i data-lucide="eye-off"></i> <span>Hide</span>`,i.dataset.revealed=`true`,U(`laser`)):(a.style.display=`none`,i.innerHTML=`<i data-lucide="eye"></i> <span>Reveal</span>`,i.dataset.revealed=`false`),lucide.createIcons()}o.addEventListener(`click`,s),n.appendChild(r)}),lucide.createIcons())}function d(){let e=K.find(e=>e.id===rd);if(!e){Y(`Please open an experiment in the Workspace first.`,`warning`);return}let t=(e.subTasks||[]).find(e=>e.letter===id)||e.subTasks?.[0],n=Ku(e,t,document.getElementById(`workspaceCodeEditor`)?.value||t?.code||``,document.getElementById(`workspaceTerminalOutput`)?.textContent||t?.output||``,q),r=document.getElementById(`labRecordPreviewContent`);r&&(r.innerHTML=n);let i=document.getElementById(`labRecordModal`);i&&(i.style.display=`flex`,U(`modal_open`)),lucide.createIcons()}function f(){let e=document.getElementById(`labRecordModal`);e&&(e.style.display=`none`)}function p(){let e=K.find(e=>e.id===rd);if(!e){Y(`Please open an experiment in the Workspace first.`,`warning`);return}let t=(e.subTasks||[]).find(e=>e.letter===id)||e.subTasks?.[0],n=Yu(t,document.getElementById(`workspaceCodeEditor`)?.value||t?.code||``),r=document.getElementById(`aiExplainerBody`),i=document.getElementById(`aiModalTitle`),a=document.getElementById(`aiModalSubtitle`);i&&(i.textContent=`AI Pedagogical Analysis: ${t.codeId||``} ${n.moduleTitle}`),a&&(a.textContent=`Algorithmic Breakdown & Architectural Evaluation • Mohan Babu University`),r&&(r.innerHTML=`
        <div class="ai-meta-banner">
          <div>
            <div class="ai-meta-title">Module: ${n.codeId?n.codeId+` - `:``}${n.moduleTitle}</div>
            <div style="font-size: 11.5px; color: var(--text-muted); margin-top: 2px;">${n.aim||``}</div>
          </div>
          <span class="ai-complexity-pill">${n.complexity}</span>
        </div>

        <div>
          <div class="ai-section-title"><i data-lucide="layers"></i> Detected Mathematical &amp; Analytical Libraries (${n.libraries.length})</div>
          <div class="ai-libs-grid">
            ${n.libraries.map(e=>`
              <div class="ai-lib-card">
                <div class="ai-lib-name">${e.name}</div>
                <div class="ai-lib-role">${e.role}</div>
              </div>
            `).join(``)}
          </div>
        </div>

        <div>
          <div class="ai-section-title"><i data-lucide="git-commit"></i> Algorithmic Execution Pipeline (${n.steps.length} Phases)</div>
          <div class="ai-pipeline-timeline">
            ${n.steps.map((e,t)=>`
              <div class="ai-pipeline-step">
                <div class="ai-step-indicator">${t+1}</div>
                <div class="ai-step-details">
                  <div class="ai-step-name">${e.step}</div>
                  <div class="ai-step-desc">${e.desc}</div>
                </div>
              </div>
            `).join(``)}
          </div>
        </div>

        <div>
          <div class="ai-section-title"><i data-lucide="briefcase"></i> Enterprise &amp; Industry Applications</div>
          <div class="ai-industry-card">
            <p class="ai-industry-desc">${n.industryApplication}</p>
          </div>
        </div>
      `);let o=document.getElementById(`aiExplainerModal`);o&&(o.style.display=`flex`,U(`modal_open`)),lucide.createIcons()}function m(){let e=document.getElementById(`aiExplainerModal`);e&&(e.style.display=`none`)}function h(){let e=document.getElementById(`keyboardShortcutsModal`);e&&(e.style.display=`flex`,U(`modal_open`),lucide.createIcons())}function g(){let e=document.getElementById(`keyboardShortcutsModal`);e&&(e.style.display=`none`)}let _=document.getElementById(`showInteractiveChartBtn`),v=document.getElementById(`showStaticPlotBtn`),y=document.getElementById(`showVideoLectureBtn`),b=document.getElementById(`showVivaVoceBtn`),x=document.getElementById(`interactiveChartContainer`),S=document.getElementById(`staticPlotContainer`),C=document.getElementById(`videoLectureContainer`),w=document.getElementById(`vivaVoceContainer`);function T(e){_&&_.classList.toggle(`active`,e===`chart`),v&&v.classList.toggle(`active`,e===`plot`),y&&y.classList.toggle(`active`,e===`video`),b&&b.classList.toggle(`active`,e===`viva`),x&&(x.style.display=e===`chart`?`flex`:`none`),S&&(S.style.display=e===`plot`?`block`:`none`),C&&(C.style.display=e===`video`?`block`:`none`),w&&(w.style.display=e===`viva`?`block`:`none`),e===`viva`&&u()}_?.addEventListener(`click`,()=>{U(`tab_switch`),T(`chart`)}),v?.addEventListener(`click`,()=>{U(`tab_switch`),T(`plot`)}),y?.addEventListener(`click`,()=>{U(`tab_switch`),T(`video`)}),b?.addEventListener(`click`,()=>{U(`tab_switch`),T(`viva`)}),document.getElementById(`generateLabRecordBtn`)?.addEventListener(`click`,d),document.getElementById(`closeLabRecordModalBtn`)?.addEventListener(`click`,f),document.getElementById(`printRecordSheetBtn`)?.addEventListener(`click`,()=>{U(`action_click`),window.print()}),document.getElementById(`downloadRecordHtmlBtn`)?.addEventListener(`click`,()=>{let e=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>MBU Laboratory Observation Record</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap"></head><body>${document.getElementById(`labRecordPreviewContent`)?.innerHTML||``}</body></html>`,t=new Blob([e],{type:`text/html`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`MBU_Record_Exp_${rd||`Lab`}.html`,r.click(),URL.revokeObjectURL(n),Y(`Saved Lab Record sheet as HTML!`)}),document.getElementById(`downloadNotebookBtn`)?.addEventListener(`click`,()=>{let e=K.find(e=>e.id===rd);if(!e)return;let t=(e.subTasks||[]).find(e=>e.letter===id)||e.subTasks?.[0];Ju(e,t,document.getElementById(`workspaceCodeEditor`)?.value||t?.code||``,document.getElementById(`workspaceTerminalOutput`)?.textContent||t?.output||``),U(`save`),Y(`Exported Jupyter Notebook (.ipynb)! Ready for Colab & JupyterLab.`,`success`)}),document.getElementById(`aiExplainCodeBtn`)?.addEventListener(`click`,p),document.getElementById(`closeAiExplainerModalBtn`)?.addEventListener(`click`,m),document.getElementById(`dockShortcutsBtn`)?.addEventListener(`click`,h),document.getElementById(`closeShortcutsModalBtn`)?.addEventListener(`click`,g),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&(document.body.classList.remove(`sidebar-mobile-open`),f(),m(),g(),Mf(),closeAddModuleModal(),Td(),Dd(),kd(),cf());let t=document.getElementById(`modulePdfViewerModal`);t&&t.style.display!==`none`&&Yd===`flipcards`&&([`INPUT`,`TEXTAREA`,`SELECT`].includes(document.activeElement?.tagName)||(e.key===`ArrowLeft`?(e.preventDefault(),nf()):e.key===`ArrowRight`?(e.preventDefault(),tf()):(e.key===` `||e.code===`Space`)&&(e.preventDefault(),ef()))),(e.ctrlKey||e.metaKey)&&(e.key===`p`||e.key===`P`)&&ed===`workspace`&&(e.preventDefault(),d()),(e.ctrlKey||e.metaKey)&&e.key===`\\`&&(e.preventDefault(),document.getElementById(`sidebarCollapseBtn`)?.click()),e.key===`?`&&![`INPUT`,`TEXTAREA`].includes(document.activeElement?.tagName)&&(e.preventDefault(),h())}),document.querySelectorAll(`.modal-overlay`).forEach(e=>{e.addEventListener(`click`,t=>{t.target===e&&(e.style.display=`none`)})}),document.getElementById(`closeAddExpModalBtn`)?.addEventListener(`click`,Mf),document.getElementById(`cancelAddExpBtn`)?.addEventListener(`click`,Mf),document.getElementById(`experimentForm`)?.addEventListener(`submit`,Ff),document.getElementById(`formExpDescription`)?.addEventListener(`input`,Nf),document.getElementById(`addNewSubTaskRowBtn`)?.addEventListener(`click`,()=>{let e=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`[jf.length]||`T${jf.length+1}`;jf.push({letter:e,codeId:`${document.getElementById(`formExpNumber`).value||``}${e}`,title:`Sub-Task ${e}: Diagnostic Evaluation`,duration:`10:00`,videoUrl:``,concept:`Diagnostic metrics and visualization.`,code:`print("Sub-task ${e} running...")`,output:`Evaluation completed successfully.`}),Pf()}),document.getElementById(`avatarFileInput`)?.addEventListener(`change`,e=>{e.target.files&&e.target.files[0]&&(wd(e.target.files[0]),e.target.value=``)}),document.getElementById(`portfolioAvatarUploadInput`)?.addEventListener(`change`,e=>{e.target.files&&e.target.files[0]&&(wd(e.target.files[0]),e.target.value=``)}),document.getElementById(`formProfileAvatarFileInput`)?.addEventListener(`change`,e=>{if(e.target.files&&e.target.files[0]){wd(e.target.files[0]);let t=document.getElementById(`formAvatarPreviewImg`);t&&(t.src=q.avatarUrl),e.target.value=``}}),document.getElementById(`openProfilePortfolioBtn`)?.addEventListener(`click`,e=>{e.stopPropagation(),Ed()}),document.getElementById(`closeProfilePortfolioModalBtn`)?.addEventListener(`click`,Dd),document.getElementById(`closePortfolioModalBottomBtn`)?.addEventListener(`click`,Dd),document.getElementById(`copyGithubLinkBtn`)?.addEventListener(`click`,()=>{navigator.clipboard.writeText(q.githubUrl||`https://github.com/pradyumna-devi`).then(()=>{Y(`GitHub URL copied to clipboard!`)})}),document.getElementById(`copyLinkedinLinkBtn`)?.addEventListener(`click`,()=>{navigator.clipboard.writeText(q.linkedinUrl||`https://www.linkedin.com/in/mudimela-pradyumna-devi-137a18367/`).then(()=>{Y(`LinkedIn URL copied to clipboard!`)})}),document.getElementById(`copyGithubLinkBtn`)?.addEventListener(`click`,()=>{navigator.clipboard.writeText(q.githubUrl||`https://github.com/pradyumna-devi`).then(()=>{Y(`GitHub URL copied to clipboard!`)})}),document.getElementById(`copyInstagramLinkBtn`)?.addEventListener(`click`,()=>{navigator.clipboard.writeText(q.instagramUrl||`https://www.instagram.com/teched_telugu?utm_source=qr&mdxt=MWhhbmljZmxpOHVoMA==`).then(()=>{Y(`Instagram Channel URL copied to clipboard!`)})}),document.getElementById(`copyFacebookLinkBtn`)?.addEventListener(`click`,()=>{navigator.clipboard.writeText(q.facebookUrl||`https://www.facebook.com/share/1FDxpk9QBn/`).then(()=>{Y(`Facebook profile URL copied to clipboard!`)})}),document.getElementById(`copyLeetcodeLinkBtn`)?.addEventListener(`click`,()=>{navigator.clipboard.writeText(q.leetcodeUrl||`https://leetcode.com/pradyumna_devi`).then(()=>{Y(`LeetCode URL copied to clipboard!`)})}),document.getElementById(`openResumeViewerBtn`)?.addEventListener(`click`,Od),document.getElementById(`closeResumeViewerModalBtn`)?.addEventListener(`click`,kd),document.getElementById(`downloadResumeBtn`)?.addEventListener(`click`,Ad),document.getElementById(`downloadResumeFromViewerBtn`)?.addEventListener(`click`,Ad),document.getElementById(`printResumeBtn`)?.addEventListener(`click`,()=>window.print()),document.getElementById(`uploadPortfolioResumeInput`)?.addEventListener(`change`,e=>{let t=e.target.files[0];if(t){q.resumeName=t.name;let n=new FileReader;n.onload=e=>{q.customResumeDataUrl=e.target.result,q.userModified=!0,vd(),Cd(),Y(`Resume updated: ${t.name}`)},n.readAsDataURL(t),e.target.value=``}}),document.getElementById(`formProfileResumeFileInput`)?.addEventListener(`change`,e=>{let t=e.target.files[0];if(t){q.resumeName=t.name;let e=document.getElementById(`formProfileResumeName`);e&&(e.value=t.name);let n=new FileReader;n.onload=e=>{q.customResumeDataUrl=e.target.result},n.readAsDataURL(t),Y(`Attached ${t.name}`)}}),document.getElementById(`mainTabHome`)?.addEventListener(`click`,()=>X(`homepage`)),document.getElementById(`mainTabModules`)?.addEventListener(`click`,()=>X(`modules`)),document.getElementById(`mainTabExperiments`)?.addEventListener(`click`,()=>X(`lab`)),document.getElementById(`mainTabTools`)?.addEventListener(`click`,()=>X(`tools`)),document.getElementById(`mainTabResources`)?.addEventListener(`click`,()=>X(`resources`)),document.getElementById(`mainTabProjects`)?.addEventListener(`click`,()=>X(`projects`));function E(){document.body.classList.remove(`sidebar-mobile-open`)}function D(){let e=document.body.classList.toggle(`sidebar-collapsed`);try{localStorage.setItem(`mbu_sidebar_collapsed`,e?`1`:`0`)}catch{}U(`click`),Y(e?`Sidebar collapsed into compact icon rail`:`Sidebar expanded`),lucide.createIcons()}try{localStorage.getItem(`mbu_sidebar_collapsed`)===`1`&&document.body.classList.add(`sidebar-collapsed`)}catch{}document.getElementById(`sidebarCollapseBtn`)?.addEventListener(`click`,e=>{e.stopPropagation(),D()}),document.getElementById(`sidebarMobileToggleBtn`)?.addEventListener(`click`,e=>{e.stopPropagation(),window.innerWidth<=992?document.body.classList.toggle(`sidebar-mobile-open`):D(),U(`click`)}),document.getElementById(`sidebarBackdrop`)?.addEventListener(`click`,E),document.getElementById(`sidebarBrandHomeBtn`)?.addEventListener(`click`,()=>{ed!==`grid`&&Z(`grid`),X(`homepage`),E()}),document.querySelectorAll(`.sidebar-nav-item`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.tab;t&&(ed!==`grid`&&Z(`grid`),X(t),U(`click`),E())})}),document.querySelectorAll(`[data-quick-exp]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.quickExp;Z(`overview`,t),U(`click`),E(),Y(`Opened Experiment ${t.replace(`exp-`,``)} workspace`)})}),document.getElementById(`sidebarToolReplBtn`)?.addEventListener(`click`,()=>{ed!==`grid`&&Z(`grid`),X(`tools`),setTimeout(()=>{document.querySelector(`[data-tool="scratchpad"]`)?.click()},50),E()}),document.getElementById(`sidebarToolCsvBtn`)?.addEventListener(`click`,()=>{ed!==`grid`&&Z(`grid`),X(`tools`),setTimeout(()=>{document.querySelector(`[data-tool="dataset"]`)?.click()},50),E()}),document.getElementById(`sidebarToolCalcBtn`)?.addEventListener(`click`,()=>{ed!==`grid`&&Z(`grid`),X(`tools`),setTimeout(()=>{document.querySelector(`[data-tool="metrics"]`)?.click()},50),E()}),document.getElementById(`sidebarToolCheatsheetsBtn`)?.addEventListener(`click`,()=>{ed!==`grid`&&Z(`grid`),X(`tools`),setTimeout(()=>{document.querySelector(`[data-tool="cheatsheets"]`)?.click()},50),E()}),document.getElementById(`sidebarStudentCard`)?.addEventListener(`click`,()=>{Ed(),E()}),document.getElementById(`sidebarPortfolioQuickBtn`)?.addEventListener(`click`,e=>{e.stopPropagation(),Ed(),E()}),document.getElementById(`openSubmitProjectModalBtn`)?.addEventListener(`click`,Of),document.getElementById(`closeSubmitProjectModalBtn`)?.addEventListener(`click`,kf),document.getElementById(`cancelSubmitProjectBtn`)?.addEventListener(`click`,kf),document.getElementById(`submitProjectForm`)?.addEventListener(`submit`,Af),document.getElementById(`closeProjectDetailsModalBtn`)?.addEventListener(`click`,Df),document.getElementById(`resetProjectsBtn`)?.addEventListener(`click`,()=>{confirm(`Reset projects to official MBU capstones?`)&&($u=JSON.parse(JSON.stringify(ql)),Sd(),Tf(),Y(`Reset projects to default capstones!`))});let O=document.getElementById(`workspaceCodeEditor`),k=document.getElementById(`editorGutter`);O&&(O.addEventListener(`input`,()=>{Id();let e=K.find(e=>e.id===rd);if(e&&e.subTasks){let t=e.subTasks.find(e=>e.letter===id);if(t){t.code=O.value,e.userModified=!0,gd();let n=document.getElementById(`editorSaveTag`);n&&(n.innerHTML=`<span style="color:#10b981;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:3px;"><i data-lucide="check" style="width:12px;height:12px;"></i> Auto-Saved</span>`,lucide.createIcons())}}}),O.addEventListener(`scroll`,()=>{k&&(k.scrollTop=O.scrollTop)}),O.addEventListener(`keydown`,e=>{if(e.key===`Tab`){e.preventDefault();let t=O.selectionStart,n=O.selectionEnd;O.value=O.value.substring(0,t)+`    `+O.value.substring(n),O.selectionStart=O.selectionEnd=t+4,Id()}else e.key===`Enter`&&e.shiftKey?(e.preventDefault(),Vd()):(e.ctrlKey||e.metaKey)&&e.key===`s`&&(e.preventDefault(),Ld())})),document.getElementById(`saveWorkspaceCodeBtn`)?.addEventListener(`click`,Ld),document.getElementById(`resetCodeBtn`)?.addEventListener(`click`,Rd),document.getElementById(`downloadCodeBtn`)?.addEventListener(`click`,zd),document.getElementById(`fontDecreaseBtn`)?.addEventListener(`click`,()=>{cd>10&&(--cd,O&&(O.style.fontSize=`${cd}px`),k&&(k.style.fontSize=`${cd}px`))}),document.getElementById(`fontIncreaseBtn`)?.addEventListener(`click`,()=>{cd<18&&(cd+=1,O&&(O.style.fontSize=`${cd}px`),k&&(k.style.fontSize=`${cd}px`))}),document.querySelectorAll(`.tool-subtab-btn`).forEach(e=>{e.addEventListener(`click`,()=>{document.querySelectorAll(`.tool-subtab-btn`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`);let t=e.dataset.tool,n={scratchpad:document.getElementById(`toolPanelScratchpad`),dataset:document.getElementById(`toolPanelDataset`),metrics:document.getElementById(`toolPanelMetrics`),cheatsheet:document.getElementById(`toolPanelCheatsheet`)};Object.keys(n).forEach(e=>{n[e]&&(n[e].style.display=e===t?`block`:`none`)}),t===`dataset`&&hf(),t===`metrics`&&_f(),t===`cheatsheet`&&bf()})}),document.getElementById(`runScratchpadBtn`)?.addEventListener(`click`,async()=>{let e=document.getElementById(`scratchpadEditor`)?.value||``,t=document.getElementById(`scratchpadOutput`),n=document.getElementById(`runScratchpadBtn`);if(t){if(!e.trim()){Y(`Scratchpad editor is empty. Enter Python code to execute.`,`info`);return}n&&(n.disabled=!0,n.innerHTML=`<i data-lucide="loader-2" class="spin"></i> Executing...`,n.style.opacity=`0.75`,lucide.createIcons()),t.textContent=`>>> Sending script to Python 3.12 WebAssembly REPL...
>>> Initializing computation environment...
`;try{let n=await tu(e,e=>{t.textContent=`>>> ${e}\n`}),r=`[REPL Output - Python 3.12 WebAssembly Kernel]\nTimestamp: ${new Date().toLocaleTimeString()}\nEngine: ${n.engine} | Execution Time: ${n.executionTime}s\n------------------------------------------------------------\n`;n.success?(r+=n.stdout&&n.stdout.trim()?n.stdout:`[Process finished with exitcode 0 (No stdout output)]`,n.stderr&&n.stderr.trim()&&(r+=`\n\n--- Standard Error (stderr) ---\n${n.stderr}`),Y(`REPL script executed successfully!`,`success`),U(`success`)):(r+=n.error||n.stderr||`Execution error encountered.`,Y(`Error in REPL script. Check terminal output.`,`info`)),t.textContent=r}catch(e){t.textContent=`>>> Execution Failed:\n${e.message||e}`,Y(`Execution failure`,`info`)}finally{n&&(n.disabled=!1,n.innerHTML=`<i data-lucide="play"></i> Run Script`,n.style.opacity=`1`,lucide.createIcons())}}}),document.getElementById(`clearScratchpadOutputBtn`)?.addEventListener(`click`,()=>{let e=document.getElementById(`scratchpadOutput`);e&&(e.textContent=`[Console cleared. Kernel ready for next instruction]`)}),document.getElementById(`scratchpadTemplateSelect`)?.addEventListener(`change`,e=>{let t=e.target.value,n=document.getElementById(`scratchpadEditor`);n&&ff[t]&&(n.value=ff[t])}),document.getElementById(`datasetSelector`)?.addEventListener(`change`,e=>{gf(e.target.value)}),document.getElementById(`customCsvUploadInput`)?.addEventListener(`change`,e=>{let t=e.target.files[0];if(!t)return;let n=new FileReader;n.onload=e=>{let n=e.target.result.trim().split(`
`);if(n.length>0){let e=n[0].split(`,`).map(e=>e.trim().replace(/^["']|["']$/g,``)),r=n.slice(1,11).map(e=>e.split(`,`).map(e=>e.trim().replace(/^["']|["']$/g,``)));df.custom={name:t.name,rows:n.length-1,cols:e.length,columns:e,data:r};let i=document.getElementById(`datasetSelector`);if(i){let e=i.querySelector(`option[value="custom"]`);e||(e=document.createElement(`option`),e.value=`custom`,i.appendChild(e)),e.textContent=`📁 ${t.name} (${n.length-1} rows)`,e.selected=!0}gf(`custom`),Y(`Loaded ${t.name} successfully!`)}},n.readAsText(t),e.target.value=``}),[`calcTP`,`calcFP`,`calcFN`,`calcTN`].forEach(e=>{document.getElementById(e)?.addEventListener(`input`,vf)}),document.getElementById(`evaluateAdfBtn`)?.addEventListener(`click`,yf),document.getElementById(`profileCardWidget`)?.addEventListener(`click`,()=>{Ed()}),document.getElementById(`closeProfileModalBtn`)?.addEventListener(`click`,Td),document.getElementById(`cancelProfileBtn`)?.addEventListener(`click`,Td),document.getElementById(`profileForm`)?.addEventListener(`submit`,e=>{e.preventDefault(),q.name=document.getElementById(`formProfileName`).value,q.id=document.getElementById(`formProfileId`).value;let t=document.getElementById(`formProfileBranch`);t&&(q.branch=t.value),q.section=document.getElementById(`formProfileSection`).value,q.faculty=document.getElementById(`formProfileFaculty`).value,q.designation=document.getElementById(`formProfileDesignation`).value,q.avatarUrl=document.getElementById(`formProfileAvatar`).value||q.avatarUrl,q.githubUrl=document.getElementById(`formProfileGithub`)?.value||q.githubUrl,q.linkedinUrl=document.getElementById(`formProfileLinkedin`)?.value||q.linkedinUrl,q.portfolioUrl=document.getElementById(`formProfilePortfolio`)?.value||q.portfolioUrl,q.email=document.getElementById(`formProfileEmail`)?.value||q.email,q.bio=document.getElementById(`formProfileBio`)?.value||q.bio,q.resumeName=document.getElementById(`formProfileResumeName`)?.value||q.resumeName,q.userModified=!0,vd(),Cd(),Td(),Y(`Profile and portfolio details updated!`)}),document.getElementById(`resetModulesBtn`)?.addEventListener(`click`,uf),document.getElementById(`closeModuleFormModalBtn`)?.addEventListener(`click`,Gd),document.getElementById(`cancelModuleFormBtn`)?.addEventListener(`click`,Gd),document.getElementById(`moduleForm`)?.addEventListener(`submit`,qd);let ee=document.getElementById(`modulePdfDropzone`),te=document.getElementById(`formModulePdfFileInput`);document.getElementById(`triggerBrowsePdfBtn`)?.addEventListener(`click`,e=>{e.stopPropagation(),te?.click()}),ee?.addEventListener(`click`,()=>{te?.click()}),te?.addEventListener(`change`,e=>{e.target.files&&e.target.files[0]&&Kd(e.target.files[0])}),ee&&(ee.addEventListener(`dragover`,e=>{e.preventDefault(),ee.classList.add(`dragover`)}),ee.addEventListener(`dragleave`,()=>{ee.classList.remove(`dragover`)}),ee.addEventListener(`drop`,e=>{e.preventDefault(),ee.classList.remove(`dragover`),e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0]&&Kd(e.dataTransfer.files[0])})),document.getElementById(`removeFormPdfBtn`)?.addEventListener(`click`,()=>{Q={isRemoved:!0},document.getElementById(`attachedPdfInfoCard`).style.display=`none`,ee&&(ee.style.display=`block`),te&&(te.value=``);let e=document.getElementById(`formPdfStatusTag`);e&&(e.textContent=`PDF removed`)}),document.getElementById(`previewFormPdfBtn`)?.addEventListener(`click`,async()=>{Q?.dataUrl?sf(null,Q.dataUrl):Q?.isExisting&&Q?.moduleId?sf(Q.moduleId):Y(`No PDF available to preview`,`info`)}),document.getElementById(`directCardPdfUploadInput`)?.addEventListener(`change`,async e=>{if(e.target.files&&e.target.files[0]&&Ud){let t=e.target.files[0],n=Ud,r=new FileReader;r.onload=async e=>{let r=e.target.result,i={name:t.name,size:t.size,sizeFormatted:bu(t.size),type:t.type||`application/pdf`,dataUrl:r,uploadDate:new Date().toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})};await _u(n,i);let a=J.findIndex(e=>e.id===n);a!==-1&&(J[a].hasPdf=!0,J[a].pdfFileName=i.name,J[a].pdfFileSize=i.sizeFormatted,J[a].pdfUploadDate=i.uploadDate,r.length<15e4&&(J[a].pdfDataUrl=r),bd(),Wd(),Y(`Syllabus PDF for ${J[a].code} uploaded & saved!`))},r.readAsDataURL(t),e.target.value=``,Ud=null}}),document.getElementById(`closeModulePdfViewerModalBtn`)?.addEventListener(`click`,cf),document.getElementById(`pdfViewModeStudyBtn`)?.addEventListener(`click`,()=>Xd(`study`)),document.getElementById(`pdfViewModeDocBtn`)?.addEventListener(`click`,()=>Xd(`document`)),document.getElementById(`pdfViewModeFlipBtn`)?.addEventListener(`click`,()=>Xd(`flipcards`)),document.getElementById(`flipCardInner`)?.addEventListener(`click`,ef),document.getElementById(`flipCardInner`)?.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),ef())}),document.getElementById(`flipCardToggleBtn`)?.addEventListener(`click`,ef),document.getElementById(`flipCardPrevBtn`)?.addEventListener(`click`,nf),document.getElementById(`flipCardNextBtn`)?.addEventListener(`click`,tf),document.getElementById(`flipCardShuffleBtn`)?.addEventListener(`click`,af),document.getElementById(`flipCardResetBtn`)?.addEventListener(`click`,of),document.getElementById(`flipQuickJumpSelect`)?.addEventListener(`change`,e=>{rf(parseInt(e.target.value,10))}),document.getElementById(`exportDataBtn`)?.addEventListener(`click`,If),document.getElementById(`importJsonFileInput`)?.addEventListener(`change`,Lf),document.getElementById(`resetDefaultsBtn`)?.addEventListener(`click`,Rf),lucide.createIcons()});