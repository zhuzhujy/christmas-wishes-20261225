(()=>{"use strict";const Wn=["pink","ice","gold","emerald","violet","dream","aurora","sunset"],Xn={pink:{label:"粉雪",codeName:"pink",poemAdj:"粉色",accentCss:"#f48fbe",darkSil:[.27,.12,.22],mid:[.86,.46,.72],bright:[1,.74,.9],core:[1,.96,.99],ribbon:[1,.46,.78],heartDeep:[.8,.22,.54],heartBright:[1,.76,.92],giftRibbon:[.95,.46,.72],giftGlow:[1,.5,.78]},ice:{label:"冰蓝",codeName:"ice",poemAdj:"冰蓝",accentCss:"#67d4ff",darkSil:[.08,.17,.3],mid:[.38,.74,.98],bright:[.72,.92,1],core:[.95,.99,1],ribbon:[.36,.82,1],heartDeep:[.18,.56,.94],heartBright:[.76,.95,1],giftRibbon:[.38,.78,1],giftGlow:[.42,.84,1]},gold:{label:"流金",codeName:"gold",poemAdj:"金色",accentCss:"#f7c96e",darkSil:[.24,.17,.08],mid:[.92,.7,.34],bright:[1,.89,.62],core:[1,.98,.9],ribbon:[1,.78,.36],heartDeep:[.86,.56,.14],heartBright:[1,.9,.62],giftRibbon:[.96,.74,.3],giftGlow:[1,.8,.38]},emerald:{label:"翠绿",codeName:"emerald",poemAdj:"翠绿",accentCss:"#5ee8a4",darkSil:[.08,.24,.16],mid:[.32,.82,.56],bright:[.7,.96,.82],core:[.95,1,.97],ribbon:[.36,.94,.66],heartDeep:[.16,.68,.42],heartBright:[.76,.98,.86],giftRibbon:[.34,.86,.58],giftGlow:[.4,.92,.64]},violet:{label:"星紫",codeName:"violet",poemAdj:"星紫",accentCss:"#b78bfa",darkSil:[.18,.11,.3],mid:[.66,.46,.96],bright:[.84,.74,1],core:[.97,.95,1],ribbon:[.72,.48,1],heartDeep:[.5,.24,.88],heartBright:[.88,.76,1],giftRibbon:[.72,.5,.98],giftGlow:[.76,.54,1]},dream:{label:"幻梦星河",codeName:"dream",codeColors:["ice","violet","pink"],poemAdj:"幻梦",accentCss:"#f48fbe",isMulti:!0,orbBg:"linear-gradient(135deg, #f48fbe 0%, #b78bfa 50%, #58d5ff 100%)",darkSil:[.16,.12,.28],midBot:[.28,.72,.98],mid:[.66,.44,.98],midTop:[.94,.42,.74],brightBot:[.64,.92,1],bright:[.88,.72,1],brightTop:[1,.76,.92],core:[1,.97,1],ribbonBot:[.3,.84,1],ribbon:[.76,.48,1],ribbonTop:[1,.46,.78],heartDeep:[.84,.24,.56],heartBright:[1,.78,.93],giftRibbon:[.95,.48,.76],giftGlow:[.76,.52,1]},aurora:{label:"北欧极光",codeName:"aurora",codeColors:["ice","mint","violet"],poemAdj:"极光",accentCss:"#5ee8c4",isMulti:!0,orbBg:"linear-gradient(135deg, #b78bfa 0%, #4ee8a8 50%, #4ec8ff 100%)",darkSil:[.08,.2,.26],midBot:[.26,.68,.98],mid:[.26,.86,.62],midTop:[.68,.46,.98],brightBot:[.64,.9,1],bright:[.66,.98,.84],brightTop:[.86,.76,1],core:[.96,1,.99],ribbonBot:[.3,.8,1],ribbon:[.32,.96,.7],ribbonTop:[.76,.52,1],heartDeep:[.54,.28,.9],heartBright:[.88,.78,1],giftRibbon:[.36,.9,.68],giftGlow:[.46,.86,1]},sunset:{label:"落日香槟",codeName:"sunset",codeColors:["gold","rose","pink"],poemAdj:"香槟",accentCss:"#f8a888",isMulti:!0,orbBg:"linear-gradient(135deg, #ff96c5 0%, #ff9878 52%, #f7c95e 100%)",darkSil:[.26,.14,.14],midBot:[.94,.68,.28],mid:[.96,.52,.56],midTop:[.94,.48,.76],brightBot:[1,.88,.56],bright:[1,.78,.78],brightTop:[1,.8,.92],core:[1,.97,.94],ribbonBot:[1,.78,.34],ribbon:[1,.58,.62],ribbonTop:[1,.52,.82],heartDeep:[.86,.28,.54],heartBright:[1,.8,.9],giftRibbon:[.98,.68,.44],giftGlow:[1,.64,.58]}};for(const $ of Wn){const O=Xn[$];O.midBot||(O.midBot=O.mid.slice()),O.midTop||(O.midTop=O.mid.slice()),O.brightBot||(O.brightBot=O.bright.slice()),O.brightTop||(O.brightTop=O.bright.slice()),O.ribbonBot||(O.ribbonBot=O.ribbon.slice()),O.ribbonTop||(O.ribbonTop=O.ribbon.slice()),O.orbBg||(O.orbBg=`radial-gradient(circle at 32% 30%, #ffffff 0%, ${O.accentCss} 42%, color-mix(in srgb, ${O.accentCss} 72%, #0a0812) 100%)`)}const mi=["heart","star","snowflake","moon","crown"],pi={heart:{label:"爱心",icon:"♡",codeFn:"heart"},star:{label:"圣诞星",icon:"★",codeFn:"star"},snowflake:{label:"雪花",icon:"❄",codeFn:"snowflake"},moon:{label:"星月",icon:"☾",codeFn:"moon"},crown:{label:"皇冠",icon:"♛",codeFn:"crown"}},_i=["soft","wave","twinkle","heartbeat"],m0={soft:{label:"柔光"},wave:{label:"光波"},twinkle:{label:"星闪"},heartbeat:{label:"心跳"}},qn=new WeakMap;function vi($){const O=document.getElementById("giftPrelude"),K=qn.get(O);if(K)return K.update($),K;const pt=document.getElementById("giftRecipient"),nt=document.getElementById("gl"),_t=nt.getAttribute("aria-label");let ct,le;function zt(Z){const G=Z.to.trim().replace(/^(?:to\s*[:：]\s*|致(?:\s*[:：]\s*|\s+))/i,"")||"特别的你",X=/^(?:致|送给|亲爱的|给|dear\b|to\s)/i.test(G)?G:"To: "+G;if(pt.textContent!==X&&(pt.textContent=X),pt.classList.toggle("long",Array.from(G).length>12),ct===Z.palette)return;ct=Z.palette;const{accentCss:Xt,bright:te}=ct;O.style.setProperty("--accent",Xt),O.style.setProperty("--accent-soft",Xt+"59"),te?O.style.setProperty("--accent-bright",`rgb(${te.map(he=>Math.round(he*255)).join(",")})`):O.style.removeProperty("--accent-bright")}function ot(){const Z=document.body.classList.contains("opened");le!==Z&&(le=Z,O.inert=Z,Z?(nt.removeAttribute("tabindex"),nt.removeAttribute("role"),_t?nt.setAttribute("aria-label",_t):nt.removeAttribute("aria-label")):(nt.tabIndex=0,nt.setAttribute("role","button"),nt.setAttribute("aria-label","点按礼盒开启圣诞惊喜")))}new MutationObserver(ot).observe(document.body,{attributes:!0,attributeFilter:["class"]}),zt($),ot();const D={update:zt};return qn.set(O,D),D}const Fa={defaults:"./assets/default-photos.5593907eb457.js",tracks:{starlight:"./assets/bgm.5742542091cf.m4a","winter-wish":"./assets/music-winter-wish.3cbdb00cd5f4.m4a","warm-letter":"./assets/music-warm-letter.9975219814d1.m4a"}},$n=document.getElementById("giftStatus"),bi=document.getElementById("giftMessage"),Hn=document.getElementById("giftRetry"),wo=document.getElementById("btnViewerRemake"),gi="这份礼物已过期或被撤回，请联系送礼人重新分享。";Hn.addEventListener("click",()=>location.reload());function ka($,O=!1){bi.textContent=$,Hn.hidden=!O,$n.classList.add("stopped")}async function xi(){const $=window.__GIFT_DRAFT__||(location.href==="about:srcdoc"&&window.frameElement?.id==="draftPlayer"?window.frameElement.giftDraft:null);let O,K,pt,nt;if($)K=$.config,pt=$.photos.map(ot=>({id:ot.id,src:ot.src})),nt=Promise.resolve(pt);else{const ot=location.pathname.match(/^\/s\/([a-zA-Z0-9_-]{22})\/?$/);if(!ot)return ka("链接不完整，请重新扫描贺卡上的二维码。");O=ot[1];const D="/api/cards/"+O,Z=new URLSearchParams(location.search).get("via")==="qr",G=new AbortController,X=setTimeout(()=>G.abort(),2e4);let Xt;try{const dt=await fetch(D+(Z?"?via=qr":""),{signal:G.signal,redirect:"error",credentials:"omit",cache:"no-store"});if(dt.status===404||dt.status===410)return ka(gi);if(!dt.ok)throw new Error("read");Xt=await dt.json()}finally{clearTimeout(X)}K=Xt.config;const{photos:te,expiresAt:he}=Xt;if(!Number.isFinite(he)||!Array.isArray(te)||te.length>12)throw new Error("format");const ee=()=>te.map(({id:dt,src:me})=>{if(me===null){const we=window.__DEFAULT_ALBUM_PHOTOS__?.find(qt=>qt.id===dt);if(we)return we}else if(/^up_([0-9]|1[01])$/.test(dt)&&me===`${D}/photos/${dt.slice(3)}.jpg`)return{id:dt,src:me};throw new Error("photo")});te.some(dt=>dt.src===null)?(pt=[],nt=import(Fa.defaults).then(ee).catch(()=>te.filter(dt=>dt.src&&/^up_([0-9]|1[01])$/.test(dt.id)&&dt.src===`${D}/photos/${dt.id.slice(3)}.jpg`))):pt=ee()}if(!Wn.includes(K.color)||!mi.includes(K.topper)||!_i.includes(K.light)||!Object.hasOwn(Fa.tracks,K.music))throw new Error("format");document.getElementById("bgmAudio").src=Fa.tracks[K.music];const _t=(ot,D)=>typeof ot=="string"?ot.slice(0,D):"",ct={scene:["galaxy","forest","aurora"].includes(K.scene)?K.scene:"classic",color:K.color,palette:Xn[K.color],topper:K.topper,topperMeta:pi[K.topper],light:K.light,music:K.music,muted:K.muted===!0,showCode:K.showCode===!0,photos:pt,to:_t(K.to,28),poem:_t(K.poem,160),sig:_t(K.sig,24)};async function le(ot){if(!$)try{await fetch("/api/events",{method:"POST",mode:"same-origin",credentials:"omit",redirect:"error",referrerPolicy:"origin",keepalive:!0,headers:{"Content-Type":"application/json"},body:JSON.stringify({event:ot,id:O})})}catch{}}wo.href="/?"+new URLSearchParams({remake:"1",...ct.scene==="classic"?{}:{scene:ct.scene},color:ct.color,topper:ct.topper,light:ct.light,music:ct.music,code:ct.showCode?"1":"0"}),$?(wo.textContent="返回编辑",wo.href="#",wo.onclick=ot=>{ot.preventDefault(),window.frameElement.returnToEditor()},window.addEventListener("keydown",ot=>{ot.key==="Escape"&&window.frameElement?.returnToEditor()})):wo.addEventListener("click",()=>{le("remakeClick")}),vi(ct),yi();let zt=!1;wi(ct,()=>{zt||(zt=!0,le("open"))},nt),$n.remove(),$&&window.frameElement&&(window.frameElement.giftDraft=null),document.body.classList.remove("gift-loading"),window.addEventListener("pageshow",ot=>{ot.persisted&&location.reload()})}let Ca;xi().catch(()=>ka("礼物暂时没能打开，请检查网络后再试。",!0));function yi(){const $=X=>document.getElementById(X),O=$("viewerBar"),K=$("btnViewerToggle"),pt=$("viewerActions"),nt=[$("photoCard"),$("mobileWishModal")];let _t=!1,ct=0;O.setAttribute("role","group"),O.setAttribute("aria-label","贺卡工具栏"),pt.prepend($("btnViewerMusic"),$("btnViewerEffect")),O.replaceChildren(K,pt),K.hidden=pt.hidden=!1;const le=()=>nt.some(X=>X.classList.contains("open"));function zt(){clearTimeout(ct),_t&&(ct=setTimeout(()=>ot(!1),5e3))}function ot(X){_t=X,!X&&pt.contains(document.activeElement)&&(!O.inert&&document.activeElement.matches(":focus-visible")?K.focus({preventScroll:!0}):document.activeElement.blur()),O.classList.toggle("expanded",X),K.setAttribute("aria-expanded",String(X)),K.setAttribute("aria-label",X?"收起工具栏":"展开工具栏"),pt.inert=!X,pt.setAttribute("aria-hidden",String(!X)),zt()}function D(){_t&&ot(!1)}function Z(){const X=le();O.classList.toggle("covered",X),O.inert=X||!O.classList.contains("visible"),O.inert&&D()}const G=new MutationObserver(Z);for(const X of nt)G.observe(X,{attributes:!0,attributeFilter:["class"]});ot(!1),Z(),K.addEventListener("click",()=>ot(!_t)),O.addEventListener("click",zt),O.addEventListener("focusin",zt),O.addEventListener("keydown",X=>{X.key==="Escape"&&_t&&(D(),K.focus({preventScroll:!0})),(X.code==="Space"||X.code==="Enter")&&X.stopPropagation()}),document.addEventListener("pointerdown",X=>{if(O.contains(X.target)){zt();return}D()},{capture:!0,passive:!0}),document.addEventListener("click",X=>{O.contains(X.target)||D()},!0),document.addEventListener("wheel",D,{capture:!0,passive:!0}),document.addEventListener("keydown",X=>{X.key==="Escape"&&D()}),window.addEventListener("blur",D),Ca={syncVisibility:Z,reset:D}}function wi($,O,K){"use strict";const pt="#christmas-recovery=";let nt=null;if(location.hash.startsWith(pt)){try{const e=JSON.parse(decodeURIComponent(location.hash.slice(pt.length)));e&&e.version===1&&(nt=e)}catch(e){console.warn("无法读取画面恢复记录",e)}history.replaceState(null,"",location.pathname+location.search)}let _t=!1,ct=document.hidden,le=!1;const zt=document.getElementById("err");function ot(e){zt.style.display="flex",zt.textContent=e}const D=document.getElementById("bgmAudio");let Z=!1,G=null,X=null,Xt=null,te=!1,he=null,ee=null,dt=null,me=0;const we=2;let qt=we;const Ke=.85;let Ae=!1,pe=!1,Fe=!1,Qe=!1,qo=0,ke=-1,jn=null;const $o=new Set,Ao=new Map;let Je=D&&D.getAttribute("src")||"",La=!1;const Ai=/Safari/i.test(navigator.userAgent)&&!/Chrome|Chromium|Edg|OPR|Android/i.test(navigator.userAgent),Mi=/iPhone|iPad|iPod|Android|Mobile|MicroMessenger/i.test(navigator.userAgent),Ti=location.protocol!=="file:"&&!Ai&&!Mi;function Ei(e){if(!e||!e.startsWith("data:audio/"))return e;if(Ao.has(e))return Ao.get(e);try{const a=e.indexOf(",");if(a<0)return e;const n=e.slice(5,a).split(";")[0]||"audio/mp4",i=e.slice(a+1),l=atob(i),r=new Uint8Array(l.length);for(let s=0;s<l.length;s++)r[s]=l.charCodeAt(s);const c=URL.createObjectURL(new Blob([r],{type:n}));return Ao.set(e,c),c}catch{return e}}function Ri(e,a=!1){if(!D||!e)return;Je=e,La=!1;const o=Ei(e);D.src!==o&&(D.src=o,a&&D.load())}D&&(D.volume=Ke,ke=Ke,Je&&Je.startsWith("data:audio/")&&Ri(Je,!1),D.addEventListener("error",()=>{!La&&Je&&D.src.startsWith("blob:")&&(La=!0,D.src=Je,D.load(),Ae&&!Z&&!wt&&!Q&&za(!1))})),window.addEventListener("pagehide",()=>{for(const e of Ao.values())try{URL.revokeObjectURL(e)}catch{}Ao.clear()});function Kn(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if((!G||G.state==="closed")&&(G=new e,ee=G.createDynamicsCompressor(),ee.threshold.value=-14,ee.knee.value=18,ee.ratio.value=6,ee.attack.value=.003,ee.release.value=.16,he=G.createGain(),he.gain.value=.78,he.connect(ee),ee.connect(G.destination),dt=null),G.state==="suspended"&&!ct&&!_t&&!wt&&G.resume().catch(()=>{}),!dt&&G){const a=Math.floor(G.sampleRate*.36),o=G.createBuffer(1,a,G.sampleRate),n=o.getChannelData(0);for(let i=0;i<a;i++)n[i]=Math.random()*2-1;dt=o}return G}catch{return null}}function Ho(){if(D&&(Kn(),!(!Ti||!G||te)))try{const e=G.createMediaElementSource(D);X=G.createAnalyser(),X.fftSize=256,X.smoothingTimeConstant=.8,Xt=new Uint8Array(X.frequencyBinCount),e.connect(X),X.connect(G.destination),te=!0}catch{X=null}}function Si(){if(!Z&&(Kn(),!(!G||!he)))try{const e=G.currentTime,a=he,o=G.createOscillator(),n=G.createGain();if(o.type="sine",o.frequency.setValueAtTime(195,e),o.frequency.exponentialRampToValueAtTime(84,e+.14),n.gain.setValueAtTime(.001,e),n.gain.linearRampToValueAtTime(.2,e+.015),n.gain.exponentialRampToValueAtTime(.001,e+.16),o.connect(n),n.connect(a),Mo(o),o.start(e),o.stop(e+.18),dt){const r=G.createBufferSource();r.buffer=dt;const c=G.createBiquadFilter();c.type="bandpass",c.Q.value=1.6,c.frequency.setValueAtTime(420,e+.02),c.frequency.exponentialRampToValueAtTime(1750,e+.3);const s=G.createGain();s.gain.setValueAtTime(.001,e+.02),s.gain.linearRampToValueAtTime(.1,e+.12),s.gain.exponentialRampToValueAtTime(.001,e+.35),r.connect(c),c.connect(s),s.connect(a),Mo(r),r.start(e+.02),r.stop(e+.37)}const i=[1046.5,1318.5,1568,1975.5,2349.3,3136];for(let r=0;r<i.length;r++){const c=e+.1+r*.08,s=G.createOscillator(),u=G.createOscillator(),m=G.createGain(),_=G.createGain();s.type="sine",s.frequency.setValueAtTime(i[r],c),u.type="sine",u.frequency.setValueAtTime(i[r]*2.756,c),m.gain.setValueAtTime(.001,c),m.gain.linearRampToValueAtTime(.075,c+.014),m.gain.exponentialRampToValueAtTime(8e-4,c+.85),_.gain.setValueAtTime(.001,c),_.gain.linearRampToValueAtTime(.016,c+.01),_.gain.exponentialRampToValueAtTime(5e-4,c+.32),s.connect(m),u.connect(_),m.connect(a),_.connect(a),Mo(s),Mo(u),s.start(c),u.start(c),s.stop(c+.9),u.stop(c+.36)}const l=[2960,3520,4186,3322,3951,4435];for(let r=0;r<l.length;r++){const c=e+.22+r*.11,s=G.createOscillator(),u=G.createGain();s.type="sine",s.frequency.setValueAtTime(l[r],c),u.gain.setValueAtTime(.001,c),u.gain.linearRampToValueAtTime(.022,c+.01),u.gain.exponentialRampToValueAtTime(5e-4,c+.42),s.connect(u),u.connect(a),Mo(s),s.start(c),s.stop(c+.45)}}catch{}}function Bi(e,a){let o=.16+.11*Math.sin(a*2.15)+.05*Math.sin(a*4.3+.9);if(X&&Xt&&D&&!D.paused&&!Z){X.getByteFrequencyData(Xt);let i=0;for(let s=1;s<=8;s++)i+=Xt[s];let l=0;for(let s=12;s<=40;s++)l+=Xt[s];const r=i/2040,c=l/7395;o=Y((r*.65+c*.35-.16)*1.45,0,1)}const n=1-Math.exp(-e*11);return me=me+(o-me)*n,me}function Ce(){const e=document.getElementById("btnViewerMusic");if(!e||!D)return;const a=Z||pe;e.classList.contains("viewer-icon-btn")?(e.classList.toggle("muted",a),e.setAttribute("aria-label",pe?"播放音乐":Z?"开启音乐":"静音")):e.textContent=Z?"静音":pe?"播放音乐":"音乐",e.title=pe?"点击恢复音乐播放":Z?"开启音乐":"关闭音乐",e.classList.toggle("active",!Z&&!D.paused&&!Qe)}function Mo(e){$o.add(e),e.onended=()=>{$o.delete(e);try{e.disconnect()}catch{}}}function Qn(){for(const e of $o){try{e.stop()}catch(a){a.name!=="InvalidStateError"&&console.warn("礼盒音效停止失败",a)}try{e.disconnect()}catch{}}$o.clear()}function jo(e,a){if(D&&(jn!==e&&(D.muted=e,jn=e),Math.abs(a-ke)>.006||a===0&&ke!==0||a===Ke&&ke!==Ke)){try{D.volume=Y(a,0,1)}catch{}ke=a}}function Le(e=!1){if(qo++,Fe=!1,Qe=!1,D&&(D.pause(),e))try{D.currentTime=0}catch{}G&&G.state==="running"&&G.suspend().catch(a=>console.warn("音乐暂停失败",a)),e&&Qn(),Ce()}function za(e=!1){if(!D||Fe||pe)return;const a=qo;Fe=!0,Qe=e,e&&jo(!0,0),D.play().then(()=>{if(a===qo){if(Fe=!1,e&&Ot<qt){D.pause();try{D.readyState>=1&&(D.currentTime=0)}catch{}}Qe=!1,ze(!0)}}).catch(o=>{a===qo&&(Fe=!1,Qe=!1,o.name!=="AbortError"&&(pe=!0,o.name!=="NotAllowedError"&&console.warn("音乐播放失败",o)),Ce())})}function Ko(){Ae=!0,pe=!1,Ho(),D&&!Q&&Ot<qt&&!wt&&(jo(!0,0),za(!0)),ze(!0)}function ze(e=!1){if(!le||!D)return;if(Q||wt||ct||_t){(!D.paused||Fe)&&Le();return}if(Ot<qt||!Ae){!Qe&&!D.paused&&D.pause();return}const o=Math.max(.025,Math.min(1,(Ot-qt)/.85));jo(Z,Ke*o);const n=D.duration;if(e&&Number.isFinite(n)&&n>0){const i=Math.max(0,Ot-qt)%n;if(Math.abs((D.currentTime||0)-i)>.35)try{D.currentTime=i}catch{}}D.paused&&!Fe&&!pe&&za(!1),Ce()}function Jn(){D&&(pe||!Ae&&!Q?Z=!1:Z=!Z,jo(Z,ke<0?Ke:ke),Z?Qn():Ko(),Ce())}const Zn=document.getElementById("btnViewerMusic");Zn&&Zn.addEventListener("click",Jn),D&&(D.addEventListener("play",Ce),D.addEventListener("pause",Ce),D.addEventListener("loadedmetadata",()=>ze(!0))),Ce();const at=document.getElementById("gl"),t=at.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t){ot("当前浏览器或环境不支持 WebGL2，请使用新版 Chrome / Edge / Safari 打开。");return}const Pi=t.getExtension("EXT_color_buffer_float"),p0=t.getExtension("OES_texture_float_linear"),Ze=!!Pi,De=$.palette,tr=$.topperMeta,Da=$.color,er=$.topper,or=$.light,Me=$.to,Ia=$.poem,To=$.sig,ar=$.showCode,Ie=(e,a,o,n)=>{const i=nt&&nt[e];return Number.isFinite(i)?Math.max(o,Math.min(n,i)):a},Ua=Ie("timeline",0,0,86400);qt=Ie("musicStartAt",we,0,86400);let Q=nt?nt.waiting===!0:!0;Z=nt&&typeof nt.muted=="boolean"?nt.muted:$.muted,D&&(D.muted=Z),Q||document.body.classList.add("opened"),document.body.classList.toggle("code-hidden",!ar);const nr=De,rr=["darkSil","midBot","mid","midTop","brightBot","bright","brightTop","core","ribbonBot","ribbon","ribbonTop","heartDeep","heartBright","giftRibbon","giftGlow"],w={};for(const e of rr)w[e]=nr[e].slice();document.documentElement.style.setProperty("--accent",De.accentCss),document.documentElement.style.setProperty("--accent-soft",De.accentCss+"59"),document.documentElement.style.setProperty("--accent-bright",`rgb(${De.bright.map(e=>Math.round(e*255)).join(",")})`),document.documentElement.style.setProperty("--accent-core",`rgb(${De.core.map(e=>Math.round(e*255)).join(",")})`);function Fi(){return{color:$.color,topper:$.topper,light:$.light,music:$.music}}function Mt(e){let a=e>>>0;return()=>{a=a+1831565813|0;let o=Math.imul(a^a>>>15,1|a);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function Y(e,a,o){return e<a?a:e>o?o:e}function f(e,a,o){return e+(a-e)*o}function V(e,a,o){const n=Y((o-e)/(a-e),0,1);return n*n*(3-2*n)}function Qo(e,a,o,n){const i=V(0,.54,n),l=V(.46,1,n);return[f(f(e[0],a[0],i),o[0],l),f(f(e[1],a[1],i),o[1],l),f(f(e[2],a[2],i),o[2],l)]}function Jo(e){const a=Y(e,0,1);return 1-Math.pow(1-a,3)}function ce(e){const a=Y(e,0,1);return a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2}function ki(e,a,o,n){const i=1/Math.tan(e*.5),l=1/(o-n);return new Float32Array([i/a,0,0,0,0,i,0,0,0,0,(n+o)*l,-1,0,0,2*n*o*l,0])}function Ci(e,a,o){let n=e[0]-a[0],i=e[1]-a[1],l=e[2]-a[2],r=Math.hypot(n,i,l)||1;n/=r,i/=r,l/=r;let c=o[1]*l-o[2]*i,s=o[2]*n-o[0]*l,u=o[0]*i-o[1]*n;r=Math.hypot(c,s,u)||1,c/=r,s/=r,u/=r;const m=i*u-l*s,_=l*c-n*u,v=n*s-i*c;return new Float32Array([c,m,n,0,s,_,i,0,u,v,l,0,-(c*e[0]+s*e[1]+u*e[2]),-(m*e[0]+_*e[1]+v*e[2]),-(n*e[0]+i*e[1]+l*e[2]),1])}function Li(e,a){const o=new Float32Array(16);for(let n=0;n<4;n++)for(let i=0;i<4;i++)o[n*4+i]=e[0+i]*a[n*4+0]+e[4+i]*a[n*4+1]+e[8+i]*a[n*4+2]+e[12+i]*a[n*4+3];return o}function ir(e,a){const o=t.createShader(e);if(t.shaderSource(o,a),t.compileShader(o),!t.getShaderParameter(o,t.COMPILE_STATUS)){const n=t.getShaderInfoLog(o)||"unknown shader error";throw t.deleteShader(o),new Error(n)}return o}function xt(e,a){const o=ir(t.VERTEX_SHADER,e),n=ir(t.FRAGMENT_SHADER,a),i=t.createProgram();if(t.attachShader(i,o),t.attachShader(i,n),t.linkProgram(i),t.deleteShader(o),t.deleteShader(n),!t.getProgramParameter(i,t.LINK_STATUS)){const l=t.getProgramInfoLog(i)||"link error";throw t.deleteProgram(i),new Error(l)}return i}const zi=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_pos;
  layout(location=1) in vec3 a_norm;
  layout(location=2) in float a_mat;
  uniform mat4 u_vp;
  uniform vec3 u_boxPos;
  uniform float u_boxScale;
  uniform float u_boxYaw;
  uniform float u_boxPitch;
  uniform float u_boxSquash;
  uniform float u_lidLift;
  uniform float u_lidTilt;
  uniform vec3 u_eye;
  uniform float u_bowKick;
  out vec3 v_localView;
  out vec3 v_norm;
  out vec3 v_world;
  out float v_mat;
  out vec3 v_local;
  void main() {
    float xzSquash = 1.0 / sqrt(max(0.45, u_boxSquash));
    vec3 p = vec3(a_pos.x * xzSquash, a_pos.y * u_boxSquash, a_pos.z * xzSquash);
    vec3 n = a_norm;
    if(a_mat>2.5){
      float arch=smoothstep(.025,.36,length(p.xz));
      p.y+=u_bowKick*(.008+.072*arch);
      p.xz*=1.+u_bowKick*.046*arch;
    }
    if (a_pos.y > 0.342 && a_mat != 2.0) {
      vec3 hinge = vec3(0.0, 0.35 * u_boxSquash, -0.36 * xzSquash);
      vec3 hp = p - hinge;
      float ct = cos(u_lidTilt);
      float st = sin(u_lidTilt);
      p = hinge + vec3(hp.x, hp.y * ct + hp.z * st, -hp.y * st + hp.z * ct);
      p.y += u_lidLift * 0.14;
      n = vec3(n.x, n.y * ct + n.z * st, -n.y * st + n.z * ct);
    }
    float c = cos(u_boxYaw);
    float s = sin(u_boxYaw);
    vec3 rp = vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
    vec3 rn = vec3(n.x * c - n.z * s, n.y, n.x * s + n.z * c);
    float cp = cos(u_boxPitch);
    float sp = sin(u_boxPitch);
    vec3 pp = vec3(rp.x, rp.y * cp - rp.z * sp, rp.y * sp + rp.z * cp);
    vec3 pn = vec3(rn.x, rn.y * cp - rn.z * sp, rn.y * sp + rn.z * cp);
    vec3 wp = u_boxPos + pp * u_boxScale;
    v_world = wp;
    v_norm = normalize(pn);
    v_mat = a_mat;
    v_local = a_pos;
    vec3 eye = u_eye - wp;
    vec3 unpitched=vec3(eye.x,cp*eye.y+sp*eye.z,-sp*eye.y+cp*eye.z);
    v_localView=vec3(c*eye.x+s*unpitched.z,unpitched.y,c*unpitched.z-s*eye.x);
    gl_Position = u_vp * vec4(wp, 1.0);
  }`,Di=`#version 300 es
precision highp float;
in vec3 v_norm;
in vec3 v_world;
in vec3 v_local;
in vec3 v_localView;
in float v_mat;
uniform vec3 u_eye, u_giftRibbon, u_giftGlow, u_ribbonBot, u_ribbonTop;
uniform float u_time, u_peekGlow, u_alpha;
out vec4 outColor;

// Keep foil details narrow even on the foreshortened sides of the lid.
float hairline(float x, float w) {
  float aa=max(.0001,.58*fwidth(x));
  return (1.-smoothstep(-aa,aa,abs(x)-w))*min(1.,w/aa+.26);
}
float gaussian(float x) {return exp2(-x*x);}
vec3 seed3(vec2 id) {
  vec3 p=fract(id.xyx*vec3(.1031,.103,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.xxy+p.yzz)*p.zyx);
}

// Star flecks at two different depths in the glass. The view vector is
// transformed back into box space so they drift behind, not across, the trim.
float flecks(vec2 st,float t,float depth) {
  vec2 uv=st*mix(8.,15.,depth)+vec2(.08*t,-.32*t);
  vec3 h=seed3(floor(uv));
  vec2 q=fract(uv)-.5+(h.xy-.5)*.57;
  q.x+=.06*sin(t*.94+13.*h.y);
  float d2=dot(q,q), k=.5+.5*sin(t*(1.7+h.y)+h.x*41.);
  float source=exp2(-d2*228.)+.095*exp2(-d2*33.);
  if(h.z>.72){
    vec2 a=abs(q)*vec2(1.16,.87);
    source+=exp2(-(max(a.x,a.y)+min(a.x,a.y)*5.)*12.);
  }
  return source*(.25+.75*k*k)*(.13+.87*h.z);
}

void main() {
  vec3 p=v_local;
  vec3 V=normalize(u_eye-v_world), N=normalize(v_norm);
  if(dot(N,V)<0.)N=-N;
  vec3 key=normalize(vec3(-.68,.86,.54));
  vec3 fill=normalize(vec3(.86,.35,.31));
  float fresnel=pow(max(0.,1.-dot(N,V)),2.6);
  float diffuse=max(dot(N,key),0.);
  float secondary=max(dot(N,fill),0.);
  float lid=step(.342,p.y);
  float side=min(abs(p.x),abs(p.z)), span=max(abs(p.x),abs(p.z));
  float pulse=clamp(u_peekGlow,0.,1.8);
  float seam=gaussian((p.y-.338)*29.);
  vec3 warm=vec3(1.,.81,.47);
  vec3 light=mix(u_giftGlow,vec3(1.,.95,.97),.56);
  vec3 ice=mix(vec3(.73,.84,1.),u_giftGlow,.48);
  float flash=.5+.5*sin(17.*(p.x+p.z)+5.*p.y+N.x*3.+u_time*.96);
  vec3 gold=mix(vec3(.43,.18,.044),vec3(1.72,1.06,.46),.14+.86*flash*flash);
  gold+=warm*pow(flash,12.)*.76;
  if(v_mat>1.5 && v_mat<2.5) {
    float core=1.-smoothstep(.11,.34,span);
    float glow=.045+.08*core+(.11+.56*core)*pulse;
    glow+=gaussian((p.y-.338)*174.)*(.18+.59*pulse);
    float hollow=smoothstep(.341,.345,p.y)*(1.-smoothstep(.295,.323,span));
    vec3 cavity=pow(ice,vec3(2.3))*(.036+.089*pulse)+light*core*core*(.12+.55*pulse);
    cavity+=warm*flecks(p.xz,u_time*1.6,0.)*.66;
    vec3 edge=mix(light*glow+warm*.024,cavity,hollow);
    outColor=vec4(edge,.11+.21*pulse)*u_alpha;
    return;
  }

  vec3 col;
  float foil=0., sparks=0.;
  if(v_mat<.5){
    float w=mix(.33,.385,lid);
    float wall=smoothstep(w-.017,w-.002,span);
    float low=mix(-.35,.345,lid), high=mix(.33,.485,lid);
    float rimDist=min(min(p.y-low,high-p.y),w-side);
    float thickness=exp(-max(0.,rimDist)*29.);
    vec3 ray=normalize(v_localView);
    vec2 uv=vec2(abs(p.z)>abs(p.x)?p.x:-p.z,p.y);
    vec2 through=vec2(abs(p.z)>abs(p.x)?ray.x:-ray.z,ray.y);
    float face=step(abs(p.z),abs(p.x));
    float up=smoothstep(-.33,.325,p.y);
    vec3 tint=mix(u_ribbonBot,u_giftGlow,.38+.42*up);
    vec3 glass=mix(ice,tint,.58);
    vec3 tint2=mix(tint,u_ribbonTop,.68);
    float glow=gaussian(length((uv-through*.11-vec2(0.,-.03))*vec2(2.7,3.6)));
    float drift=.5+.5*cos(16.*uv.x+4.*uv.y+through.x*8.+.55*u_time);
    float lightwell=glow*(.20+.14*pulse)+.036*drift;
    float slash=uv.x+.41*uv.y-.16*through.x+.10*sin(u_time*.62);
    float bevel=gaussian((slash-.18)*28.)+.25*gaussian((slash-.12)*23.);
    col=glass*glass*(.046+.128*diffuse+.022*secondary+.061*up);
    col+=mix(tint2*tint2,light,.33)*lightwell;
    col+=light*(.016+.074*bevel+.027*drift);
    if(lid<.5 && wall>.01) {
      vec2 cells=uv+vec2(face*2.8,0.);
      sparks=.92*flecks(cells-through*.072,u_time,0.)+.47*flecks(cells-through*.185,u_time+.5,1.);
      sparks*=smoothstep(.012,.07,rimDist)*wall;
      col+=mix(warm,light,.43)*sparks*(.81+.37*pulse);
      col*=1.-.36*smoothstep(.18,.32,p.y);
      col+=mix(ice,light,.32)*gaussian((p.y+.291)*15.)*.15;
    }
    // Frosted cap, soft ribbon shadows and polished chamfers.
    col=mix(col,col*.76+ice*(.074+.093*diffuse),lid);
    col*=1.-.28*exp(-abs(side-.073)*81.);
    col+=light*(.17*thickness+.28*fresnel+.12*pow(diffuse,8.));
    float spec=pow(max(0.,dot(N,normalize(key+V))),48.);
    col+=vec3(1.,.98,.95)*spec*.75;
    float edge=hairline(p.y-low-.026,.0046);
    edge=max(edge,hairline(high-p.y-.022,.0033));
    float fillet=hairline(w-side-.026,.0036);
    foil=max(edge,fillet)*wall;
    // Fine inset gilt line on the top, under the bow.
    foil=max(foil,hairline(w-span-.028,.0038)*lid*(1.-wall));
    col+=light*seam*(.05+.26*pulse);
  }else{
    bool bow=v_mat>2.5;
    float across=bow?abs(v_mat-3.)*2.5:side/mix(.072,.074,lid);
    float fold=bow?(v_mat-3.)*2.5:across;
    float sweep=.5+.5*sin(12.*p.y+6.2*p.x-4.4*p.z-.83*u_time+1.2*fold);
    vec3 base=mix(u_giftRibbon,mix(u_ribbonBot,u_ribbonTop,smoothstep(-.34,.68,p.y)),bow?.23:.44);
    vec3 silk=pow(max(base,vec3(0.)),vec3(2.9));
    float spec=pow(max(dot(N,normalize(key+V)),0.),17.);
    float pearl=pow(max(dot(N,normalize(fill+V)),0.),29.);
    float eyelet=bow?1.-smoothstep(.04,.16,length(p.xz)):0.;
    float satin=.18+.36*diffuse+.13*secondary+.19*sweep+.064*cos(fold*6.3);
    float highlight=.58*spec+.47*pearl+.18*pow(sweep,7.)+.14*fresnel;
    if(!bow){
      satin*=1.-.46*(1.-lid)*smoothstep(.21,.32,p.y);
      highlight+=.15*gaussian((across-.71)*14.);
    }
    col=silk*satin*(1.-.38*eyelet);
    col+=mix(base,vec3(1.,.93,.89),.46)*highlight;
    foil=v_mat>3.5?.97:hairline(across-.91,.054);
    col+=seam*light*(.04+.15*pulse);
  }
  col=mix(col,gold,foil*.91);
  float bloom=.032+foil*.13+sparks*.20+seam*.17*pulse;
  outColor=vec4(col,min(.46,bloom))*u_alpha;
}`,Ii=`#version 300 es
  precision highp float;
  layout(location=0) in vec2 a_quad;
  uniform mat4 u_vp;
  uniform vec3 u_center;
  uniform vec2 u_size;
  uniform vec3 u_camRight;
  uniform vec3 u_camUp;
  out vec2 v_uv;
  void main() {
    v_uv = a_quad;
    vec3 wp = u_center + u_camRight * (a_quad.x * u_size.x) + u_camUp * (a_quad.y * u_size.y);
    gl_Position = u_vp * vec4(wp, 1.0);
  }`,Ui=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  uniform vec3 u_color;
  uniform vec3 u_coreColor;
  uniform float u_intensity;
  uniform float u_flareStrength;
  out vec4 outColor;
  void main() {
    float r = length(v_uv);
    if (r >= 1.0) discard;
    float edgeFade = smoothstep(1.0, 0.26, r);
    // The negative flare band below -5 is the short opening light shaft.
    if(u_flareStrength < -5.0){
      float h=v_uv.y;
      if(h<0.) discard;
      float time=-u_flareStrength-5.;
      float ray=v_uv.x/(.112+.51*h);
      float streak=sin(17.*ray+time*3.)+.63*cos(36.*ray-time*2.);
      float blades=exp2(-ray*ray*2.3)*(.72+.22*streak);
      float shaft=exp2(-ray*ray*11.)*(1.-smoothstep(.06,.60,h));
      float energy=(.47*blades+.52*shaft)*smoothstep(0.,.046,h)
                   *exp2(-3.*h)*(1.-smoothstep(.52,.99,h))*u_intensity;
      outColor=vec4(mix(u_color,u_coreColor,.3+.6*shaft),.72)*energy;
      return;
    }

    if (u_flareStrength < -0.001) {
      float f = -u_flareStrength;
      float halo = (exp(-r * r * 14.0) * 0.34 + exp(-r * 6.8) * 0.10) * edgeFade;
      float core = exp(-r * r * 72.0) * edgeFade;
      float xFade = smoothstep(1.0, 0.20, abs(v_uv.x));
      float yFade = smoothstep(1.0, 0.20, abs(v_uv.y));
      float rayX = exp(-abs(v_uv.y) * 76.0) * exp(-abs(v_uv.x) * 4.2) * xFade * f;
      float rayY = exp(-abs(v_uv.x) * 76.0) * exp(-abs(v_uv.y) * 4.2) * yFade * f;
      vec2 d = vec2(v_uv.x + v_uv.y, v_uv.x - v_uv.y) * 0.70710678;
      float dFade = smoothstep(0.95, 0.25, r);
      float diag = (exp(-abs(d.y) * 86.0) * exp(-abs(d.x) * 7.8) + exp(-abs(d.x) * 86.0) * exp(-abs(d.y) * 7.8)) * dFade * f * 0.24;
      float rays = rayX + rayY + diag;
      vec3 col = u_color * (halo + rays * 0.55) + u_coreColor * (core * 1.15 + rays * 0.95);
      float alpha = clamp((halo + core + rays) * u_intensity, 0.0, 2.0);
      outColor = vec4(col * u_intensity, alpha);
      return;
    }
    float halo = (exp(-r * r * 6.8) * 0.62 + exp(-r * 4.4) * 0.22) * edgeFade;
    float core = exp(-r * r * 36.0) * edgeFade;
    float xFade = smoothstep(1.0, 0.40, abs(v_uv.x));
    float yFade = smoothstep(1.0, 0.40, abs(v_uv.y));
    float streakX = exp(-abs(v_uv.y) * 56.0) * exp(-abs(v_uv.x) * 3.2) * xFade * u_flareStrength;
    float streakY = exp(-abs(v_uv.x) * 52.0) * exp(-abs(v_uv.y) * 7.0) * yFade * u_flareStrength * 0.26;
    vec3 col = u_color * (halo + streakX * 0.65) + u_coreColor * (core * 1.10 + (streakX + streakY) * 0.95);
    float alpha = clamp((halo + core + streakX) * u_intensity, 0.0, 2.0);
    outColor = vec4(col * u_intensity, alpha);
  }`,Vi=`#version 300 es
  precision highp float;
  layout(location=0) in vec2 a_quad;
  uniform mat4 u_vp;
  uniform vec3 u_center;
  uniform vec3 u_camRight;
  uniform vec3 u_camUp;
  uniform float u_radius;
  uniform vec4 u_uvRect;
  uniform float u_cardMode;
  uniform float u_cardTilt;
  uniform float u_cardScaleX;
  out vec2 v_local;
  out vec4 v_uvRect;
  void main() {
    vec2 q = a_quad;
    if (u_cardMode > 0.001) {
      // Polaroid-style slightly tall framed card with subtle tilt & 3D carousel perspective foreshortening
      vec2 cq = vec2(q.x * u_cardScaleX, q.y * 1.14);
      float ct = cos(u_cardTilt), st = sin(u_cardTilt);
      cq = vec2(cq.x * ct - cq.y * st, cq.x * st + cq.y * ct);
      q = mix(q, cq, u_cardMode);
    }
    vec3 world = u_center + (u_camRight * q.x + u_camUp * q.y) * u_radius;
    gl_Position = u_vp * vec4(world, 1.0);
    v_local = a_quad;
    v_uvRect = u_uvRect;
  }`,Ni=`#version 300 es
  precision highp float;
  in vec2 v_local;
  in vec4 v_uvRect;
  uniform sampler2D u_atlas;
  uniform float u_alpha;
  uniform float u_highlight;
  uniform vec3 u_ringCol;
  uniform vec3 u_coreCol;
  uniform float u_hdrScale;
  uniform float u_time;
  uniform float u_seed;
  uniform float u_cardMode;
  out vec4 outColor;

  float pHash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  // Gentle, slow-breathing crushed-diamond micro-glint layer (zero harsh flicker)
  float diamondLayer(vec2 uv, float scale, float t, float speed, float densityCut) {
    vec2 gv = uv * scale;
    vec2 id = floor(gv);
    vec2 f = fract(gv) - 0.5;
    float h = pHash21(id + u_seed * 13.7);
    if (h < densityCut) return 0.0;
    vec2 off = vec2(pHash21(id + 17.3) - 0.5, pHash21(id + 41.9) - 0.5) * 0.58;
    vec2 d = f - off;
    float phase = h * 6.28318 + t * speed * (0.65 + fract(h * 19.3) * 0.55);
    float tw = pow(0.5 + 0.5 * sin(phase), 2.2);
    float rhomb = exp(-(abs(d.x) + abs(d.y)) * 13.5);
    float star = exp(-abs(d.x) * 28.0) * exp(-abs(d.y) * 8.0) + exp(-abs(d.y) * 28.0) * exp(-abs(d.x) * 8.0);
    return (rhomb * 0.85 + star * 0.42) * (0.35 + 0.65 * tw);
  }

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  void main() {
    // ---- Mode B: 3D Framed Rectangular Photo Card (Carousel around the Christmas Tree!) ----
    if (u_cardMode > 0.5) {
      float dCard = sdRoundBox(v_local, vec2(0.86, 0.90), 0.032);
      if (dCard > 0.10) discard;
      float cardMask = 1.0 - smoothstep(-0.008, 0.008, dCard);
      // Inner photo window (crisp thin white/pearly Polaroid-style border, slightly thicker bottom)
      vec2 innerCenter = v_local - vec2(0.0, 0.025);
      float dPhoto = sdRoundBox(innerCenter, vec2(0.795, 0.810), 0.016);
      float photoMask = 1.0 - smoothstep(-0.008, 0.008, dPhoto);

      vec2 cellUv = clamp(vec2(innerCenter.x / 1.59 + 0.5, 0.5 - innerCenter.y / 1.62), 0.012, 0.988);
      vec2 atlasUv = v_uvRect.xy + cellUv * v_uvRect.zw;
      vec3 photo = texture(u_atlas, atlasUv).rgb;
      float luma = dot(photo, vec3(0.299, 0.587, 0.114));
      photo = mix(vec3(luma), photo, 1.06);
      photo = clamp((photo - 0.5) * 1.04 + 0.5, 0.0, 1.0);

      // Subtle glossy sheen & pearly-white border tinted softly by theme
      float sheen = exp(-pow((v_local.x + v_local.y - 0.65) * 2.2, 2.0)) * 0.08;
      vec3 borderCol = mix(vec3(0.97, 0.96, 0.99), u_coreCol, 0.30);
      vec3 cardCol = mix(borderCol, photo + vec3(sheen), photoMask);

      // Soft outer luminous glow around the photo frame
      float outerGlow = exp(-max(0.0, dCard) * 22.0) * (0.28 + 0.22 * u_highlight);
      vec3 glowCol = mix(u_ringCol, u_coreCol, 0.45);
      vec3 col = cardCol * cardMask + glowCol * outerGlow * (1.0 - cardMask);
      float a = clamp(cardMask + outerGlow * 0.65, 0.0, 1.0) * u_alpha;
      outColor = vec4(col * a, a);
      return;
    }

    // ---- Mode A: Soft Crushed-Diamond Crystal Glass Photo Orb ----
    float r = length(v_local);
    if (r > 1.0) discard;

    float sphereR = 0.80;
    float rn = clamp(r / sphereR, 0.0, 1.0);
    float nz = sqrt(max(0.001, 1.0 - rn * rn));
    vec3 N = normalize(vec3(v_local / sphereR, nz));
    float innerMask = 1.0 - smoothstep(sphereR - 0.032, sphereR + 0.005, r);

    vec2 refrLocal = (v_local / sphereR) * (0.98 - 0.11 * nz);
    vec2 cellUv = clamp(vec2(refrLocal.x * 0.5 + 0.5, 0.5 - refrLocal.y * 0.5), 0.015, 0.985);
    vec2 atlasUv = v_uvRect.xy + cellUv * v_uvRect.zw;

    vec3 photo = texture(u_atlas, atlasUv).rgb;
    float luma = dot(photo, vec3(0.299, 0.587, 0.114));
    photo = mix(vec3(luma), photo, 1.08);
    photo = clamp((photo - 0.5) * 1.06 + 0.5, 0.0, 1.0);
    float edgeShade = mix(1.0, 0.65, pow(rn, 3.0));
    vec3 interior = photo * edgeShade;

    float fresnel = pow(1.0 - nz, 3.8);
    vec3 L1 = normalize(vec3(-0.52, 0.60, 0.60));
    vec3 H1 = normalize(L1 + vec3(0.0, 0.0, 1.0));
    float specCrisp = pow(max(dot(N, H1), 0.0), 72.0) * 0.50;
    vec3 L2 = normalize(vec3(0.55, -0.62, 0.56));
    float bounce = pow(max(dot(N, L2), 0.0), 18.0) * 0.12;

    // Gentle, slow-breathing crushed-diamond micro-glints around crystal rim
    float rotA = u_time * 0.10 + u_seed * 2.1;
    float cs = cos(rotA), sn = sin(rotA);
    vec3 rotN = vec3(N.x * cs - N.z * sn, N.y, N.x * sn + N.z * cs);
    vec2 sphUv = vec2(atan(rotN.x, rotN.z) / 6.28318 + 0.5, acos(clamp(rotN.y, -1.0, 1.0)) / 3.14159);
    float fineDust = diamondLayer(sphUv, 22.0, u_time, 0.72, 0.66);
    float heroGems = diamondLayer(sphUv + 0.37, 11.0, u_time, 0.95, 0.84);
    float shellWeight = mix(0.08, 0.78, pow(rn, 2.4)) * innerMask;

    float auraMask = smoothstep(sphereR - 0.05, sphereR + 0.03, r) * (1.0 - smoothstep(sphereR + 0.06, 0.98, r));
    vec2 angUv = vec2(atan(v_local.y, v_local.x) / 6.28318 + 0.5 + u_time * 0.015, r * 3.0);
    float auraDust = diamondLayer(angUv, 18.0, u_time, 0.82, 0.62) * auraMask;

    float rTilt = 0.34 + 0.18 * sin(u_seed * 3.7);
    vec2 rp = vec2(v_local.x * cos(rTilt) - v_local.y * sin(rTilt), v_local.x * sin(rTilt) + v_local.y * cos(rTilt));
    float ringEllipse = length(vec2(rp.x / 0.94, rp.y / 0.24));
    float ringBand = exp(-pow((ringEllipse - 1.0) / 0.13, 2.0)) * (1.0 - innerMask * step(0.0, rp.y));
    float ringSpark = diamondLayer(vec2(atan(rp.y, rp.x) * 2.2 + u_time * 0.07, ringEllipse * 3.6), 14.0, u_time, 0.85, 0.55);
    float ringGlow = ringBand * (0.10 + ringSpark * 0.52);

    float thinRim = exp(-pow((r - sphereR) / 0.020, 2.0)) * (0.38 + 0.22 * u_highlight);
    float outerHalo = exp(-pow(max(0.0, r - sphereR) * 7.5, 2.0)) * (0.14 + 0.12 * u_highlight);

    vec3 glassTint = mix(u_ringCol, u_coreCol, 0.45);
    vec3 diamondCol = mix(u_ringCol * 1.12, u_coreCol, 0.55);
    vec3 ringThemeCol = mix(u_ringCol * 1.15, u_coreCol, 0.45);

    float totalSparkle = (fineDust * 0.52 + heroGems * 0.85) * shellWeight + auraDust * 0.72;
    vec3 glassCol = interior + glassTint * (fresnel * 0.34 + bounce) + u_coreCol * specCrisp;
    vec3 col = glassCol * innerMask
             + glassTint * (thinRim + outerHalo)
             + diamondCol * totalSparkle
             + ringThemeCol * ringGlow;

    float sparkAlpha = clamp(totalSparkle * 0.58 + ringGlow * 0.65, 0.0, 0.88);
    float a = clamp(innerMask + thinRim * 0.72 + outerHalo * 0.34 + sparkAlpha, 0.0, 1.0) * u_alpha;
    outColor = vec4(col * a, a);
  }`,Oi=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_treePos;
  layout(location=1) in vec3 a_ringPos;
  layout(location=2) in vec3 a_gatherPos;
  layout(location=3) in vec4 a_meta; // x: hNorm, y: isSparkle, z: seed, w: ridgeWeight
  uniform mat4 u_vp;
  uniform float u_time;
  uniform float u_tScatter;
  uniform float u_ringDrop;
  uniform float u_tGather;
  uniform float u_tForm;
  uniform float u_sweepY;
  uniform float u_treeAlpha;
  uniform float u_treeYaw;
  uniform float u_pointScale;
  uniform float u_isMobile;
  uniform float u_breathWaveY;
  uniform float u_breathWaveAmp;
  uniform float u_twinkleBoost;
  out vec4 v_info; // x: lightMix, y: isSparkle, z: ridge, w: waveBand
  out float v_alpha;
  out float v_seed;
  out float v_hNorm;
  out float v_gradY;

  vec3 rotY(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
  }

  void main() {
    float seed = a_meta.z;
    float bloomMask = 1.0 - u_tGather;
    float colDelay = fract(seed * 17.31) * 0.28 + smoothstep(0.0, 4.5, abs(a_ringPos.x)) * 0.10;
    float rainT = clamp((u_ringDrop - colDelay * 0.65) / max(0.28, 1.0 - colDelay * 0.65), 0.0, 1.0);
    float rainEase = 1.0 - pow(max(1.0 - rainT, 1e-4), 2.6);
    float dropSpan = mix(3.4, 5.8, fract(seed * 9.73));
    float sway = sin(u_time * 1.15 + seed * 6.283 + a_ringPos.y * 0.7) * 0.045 * bloomMask;
    vec3 rp = vec3(
      a_ringPos.x + sway,
      a_ringPos.y + (1.0 - rainEase) * dropSpan - u_ringDrop * 0.16 * bloomMask,
      a_ringPos.z + cos(u_time * 0.95 + seed * 5.1) * 0.04 * bloomMask
    );
    rp = rotY(rp, u_time * 0.04 * (1.0 - u_tForm));

    vec3 gp = rotY(a_gatherPos, u_time * 1.65 - a_gatherPos.y * 0.35);
    gp.y += sin(u_time * 2.6 + seed * 9.0) * 0.04;

    vec3 p0 = rp;
    vec3 p1 = mix(p0, gp, u_tGather);

    vec3 tp = rotY(a_treePos, u_treeYaw);
    float breeze = sin(u_time * 1.2 + seed * 6.283 + a_treePos.y * 0.9) * 0.009 * (0.4 + 0.6 * a_meta.w);
    tp.x += breeze;

    vec2 outDir = normalize(tp.xz + vec2(1e-5));
    float sheen3d = mix(1.0, 0.84 + 0.30 * max(0.0, dot(outDir, normalize(vec2(-0.55, 0.84)))), u_tForm);

    float formAngle = (1.0 - u_tForm) * (1.6 + seed * 1.1);
    vec3 p = mix(p1, rotY(tp, formAngle), u_tForm);

    // Bottom-to-top lighting sweep curtain + breathing wave mode
    float lit = smoothstep(u_sweepY - 0.42, u_sweepY + 0.06, a_treePos.y);
    float lightMix = 1.0 - lit;
    float wDist = (a_treePos.y - u_sweepY) / 0.28;
    float bwDist = (a_treePos.y - u_breathWaveY) / 0.56;
    float breathBand = exp(-bwDist * bwDist) * u_breathWaveAmp * step(0.85, u_tForm) * lightMix;
    float waveBand = max(exp(-wDist * wDist) * step(0.1, u_tForm), breathBand);

    float shimmer = 0.72 + 0.28 * sin(u_time * (2.4 + fract(seed * 7.13) * 3.4) + seed * 42.0);
    float twOsc = 0.5 + 0.5 * sin(u_time * (5.2 + fract(seed * 13.7) * 6.0) + seed * 83.0);
    float heroGlint = step(0.90, fract(seed * 41.7)) * a_meta.y;
    float fastTwinkle = 0.5 + 0.5 * sin(u_time * (4.2 + fract(seed * 19.3) * 4.5) + seed * 67.0);
    float cloudBaseSize = mix(1.65, 2.05, u_tGather);
    float sizeCloud = mix(cloudBaseSize, 2.85, a_meta.y);
    sizeCloud = mix(sizeCloud, 4.65 * (0.68 + 0.52 * fastTwinkle), heroGlint);
    float sizeTree = mix(2.35, 1.65, a_meta.y) * (0.82 + 0.44 * a_meta.w);
    float baseSize = mix(sizeCloud, sizeTree, u_tForm);
    baseSize *= (1.0 + 0.40 * waveBand);
    if (a_meta.y > 0.5) {
      baseSize *= mix(0.78 + 0.44 * shimmer, 0.72 + 0.68 * twOsc, u_twinkleBoost * u_tForm);
    }

    vec4 clip = u_vp * vec4(p, 1.0);
    gl_Position = clip;
    float dist = max(clip.w, 1.0);
    gl_PointSize = clamp((baseSize * u_pointScale) / dist * (u_isMobile > 0.5 ? 1.06 : 1.0), 1.0, 8.5);

    float fadeIn = smoothstep(0.0, 0.16, u_tScatter) * mix(smoothstep(0.0, 0.22, rainT), 1.0, max(u_tGather, u_tForm));
    float treeShimmer = mix(0.60 + 0.40 * shimmer, mix(0.48 + 0.24 * shimmer, 0.16 + 1.38 * pow(max(twOsc, 1e-4), 2.1), a_meta.y), u_twinkleBoost);
    float cloudTwinkle = mix(0.28 + 0.72 * pow(max(fastTwinkle, 1e-4), 1.6), treeShimmer, u_tForm);
    float scatterBal = mix(mix(1.12, 0.58, u_tGather), 1.0, u_tForm);
    v_info = vec4(lightMix, a_meta.y, a_meta.w, waveBand);
    v_alpha = u_treeAlpha * fadeIn * cloudTwinkle * sheen3d * scatterBal;
    v_seed = seed;
    v_hNorm = a_meta.x;
    v_gradY = mix(clamp((p.y - 0.30) / 5.00, 0.0, 1.0), a_meta.x, u_tForm);
  }`,Yi=`#version 300 es
  precision highp float;
  in vec4 v_info;
  in float v_alpha;
  in float v_seed;
  in float v_hNorm;
  in float v_gradY;
  uniform float u_tForm;
  uniform vec3 u_darkSil;
  uniform vec3 u_midBot;
  uniform vec3 u_mid;
  uniform vec3 u_midTop;
  uniform vec3 u_brightBot;
  uniform vec3 u_bright;
  uniform vec3 u_brightTop;
  uniform vec3 u_ribbonBot;
  uniform vec3 u_ribbon;
  uniform vec3 u_ribbonTop;
  uniform vec3 u_core;
  uniform float u_hdrScale;
  out vec4 outColor;
  void main() {
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;

    float lightMix = v_info.x;
    float isSparkle = v_info.y;
    float ridge = v_info.z;
    float waveBand = v_info.w;

    float soft = exp(-r2 * 5.0);
    float crisp = exp(-r2 * 9.0);
    float glint = exp(-r2 * 15.0);
    float star = exp(-abs(uv.x) * 7.2) * exp(-abs(uv.y) * 2.1)
               + exp(-abs(uv.y) * 7.2) * exp(-abs(uv.x) * 2.1);

    float heroGlint = step(0.90, fract(v_seed * 41.7)) * isSparkle;
    float cloudShape = mix(crisp, glint * 1.15, isSparkle);
    cloudShape = mix(cloudShape, max(glint * 1.35, star * 0.78), heroGlint);
    float treeShape = mix(soft, max(glint * 1.18, star * 0.45), isSparkle * lightMix);
    float shape = mix(cloudShape, treeShape, u_tForm);

    float hLow = smoothstep(0.0, 0.54, v_gradY);
    float hHigh = smoothstep(0.46, 1.0, v_gradY);
    vec3 gMid = mix(mix(u_midBot, u_mid, hLow), u_midTop, hHigh);
    vec3 gBright = mix(mix(u_brightBot, u_bright, hLow), u_brightTop, hHigh);
    vec3 gRib = mix(mix(u_ribbonBot, u_ribbon, hLow), u_ribbonTop, hHigh);

    vec3 cloudDeep = mix(gMid * 0.78, gRib * 0.98, 0.54 + 0.46 * fract(v_seed * 13.7));
    vec3 cloudLit = mix(gRib * 1.06, gBright * 0.96, 0.36);
    vec3 cloudCol = mix(cloudDeep, cloudLit, isSparkle * 0.72);
    cloudCol = mix(cloudCol, mix(gBright, u_core, 0.45) * 1.18, heroGlint);

    vec3 silCol = u_darkSil * (0.48 + 0.96 * ridge);
    vec3 litBody = mix(gMid * 0.66, gBright * 0.84, smoothstep(0.06, 0.68, ridge));
    vec3 litFrost = mix(gBright * 0.92, u_core * 0.88, smoothstep(0.66, 0.98, ridge) * (0.18 + 0.52 * isSparkle));
    vec3 treeCol = mix(litBody, litFrost, 0.28 + 0.72 * pow(max(ridge, 1e-4), 1.18));
    treeCol = mix(silCol, treeCol, lightMix);
    treeCol += u_core * (waveBand * 0.72);

    vec3 col = mix(cloudCol, treeCol, u_tForm);

    float cloudDensity = mix(0.0052, 0.024, isSparkle);
    cloudDensity = mix(cloudDensity, 0.078, heroGlint);
    float silAlpha = mix(0.011, 0.036, ridge);
    float litAlpha = mix(0.040, 0.128, ridge) * mix(0.88, 1.28, isSparkle);
    float density = mix(cloudDensity, mix(silAlpha, litAlpha, lightMix), u_tForm);
    density += waveBand * 0.14;

    float a = shape * v_alpha * density * u_hdrScale;
    outColor = vec4(col * a, a);
  }`,Gi=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_basePos;
  layout(location=1) in vec4 a_rainMeta; // x: delay, y: tailLen, z: halfWidth, w: weight
  layout(location=2) in vec2 a_uv;       // x: -1..+1 width, y: 0(head)..1(tail top)
  uniform mat4 u_vp;
  uniform vec3 u_camRight;
  uniform float u_time;
  uniform float u_rainProg;
  uniform float u_retract;
  out vec2 v_uv;
  out float v_worldY;
  out float v_weight;
  out float v_seed;
  void main() {
    float p = clamp((u_rainProg - a_rainMeta.x) / max(0.22, 1.0 - a_rainMeta.x), 0.0, 1.0);
    float ease = 1.0 - pow(max(1.0 - p, 1e-4), 2.75);
    float startY = 6.95 + fract(a_rainMeta.x * 37.1) * 1.45;
    float headY = mix(startY, a_basePos.y, ease) - u_rainProg * 0.14;
    float tailLen = a_rainMeta.y * (1.0 - 0.84 * u_retract) * smoothstep(0.0, 0.14, p);
    float wy = headY + a_uv.y * tailLen;
    float widthBoost = mix(2.35, 0.65, smoothstep(0.0, 0.18, a_uv.y));
    vec3 wp = vec3(a_basePos.x, wy, a_basePos.z) + u_camRight * (a_uv.x * a_rainMeta.z * widthBoost);
    gl_Position = u_vp * vec4(wp, 1.0);
    v_uv = a_uv;
    v_worldY = wy;
    v_weight = a_rainMeta.w * smoothstep(0.0, 0.12, p) * (1.0 - u_retract);
    v_seed = a_rainMeta.x * 19.3 + a_basePos.x * 1.7;
  }`,Wi=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  in float v_worldY;
  in float v_weight;
  in float v_seed;
  uniform float u_time;
  uniform float u_alpha;
  uniform vec3 u_midBot;
  uniform vec3 u_mid;
  uniform vec3 u_midTop;
  uniform vec3 u_ribbonBot;
  uniform vec3 u_ribbon;
  uniform vec3 u_ribbonTop;
  uniform vec3 u_brightBot;
  uniform vec3 u_bright;
  uniform vec3 u_brightTop;
  uniform vec3 u_core;
  uniform float u_hdrScale;
  out vec4 outColor;
  void main() {
    float h = clamp((v_worldY - 0.30) / 5.00, 0.0, 1.0);
    float hLow = smoothstep(0.0, 0.54, h);
    float hHigh = smoothstep(0.46, 1.0, h);
    vec3 gMid = mix(mix(u_midBot, u_mid, hLow), u_midTop, hHigh);
    vec3 gRib = mix(mix(u_ribbonBot, u_ribbon, hLow), u_ribbonTop, hHigh);
    vec3 gBright = mix(mix(u_brightBot, u_bright, hLow), u_brightTop, hHigh);

    float xSilk = exp(-v_uv.x * v_uv.x * mix(5.0, 26.0, smoothstep(0.0, 0.10, v_uv.y)));
    float ySilk = exp(-v_uv.y * 3.0) * smoothstep(1.0, 0.12, v_uv.y);
    float thread = xSilk * ySilk;

    float hy = v_uv.y * 14.0;
    float headCore = exp(-(v_uv.x * v_uv.x * 4.5 + hy * hy * 2.2));
    float headCross = (exp(-abs(v_uv.x) * 8.5) * exp(-abs(hy) * 1.8) + exp(-abs(hy) * 8.0) * exp(-abs(v_uv.x) * 2.4)) * smoothstep(0.18, 0.0, v_uv.y);
    float tw = 0.72 + 0.28 * sin(u_time * 6.5 + v_seed * 17.0);

    vec3 silkCol = mix(gMid * 0.85, gRib * 1.15, 0.65);
    vec3 headCol = mix(gBright, u_core, 0.52) * 1.35;
    vec3 col = (silkCol * thread * 0.52 + headCol * (headCore * 0.92 + headCross * 0.52)) * tw * v_weight * u_alpha * u_hdrScale;
    float bloomMask = clamp((headCore * 0.62 + headCross * 0.36 + thread * 0.22) * v_weight * u_alpha, 0.0, 1.0);
    outColor = vec4(col, bloomMask);
  }`,Xi=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_pos;
  layout(location=1) in vec3 a_dir;
  layout(location=2) in vec2 a_uv; // x: u along length (0..1), y: side (-1 or +1)
  uniform mat4 u_vp;
  uniform vec3 u_eye;
  uniform float u_treeYaw;
  uniform float u_reveal;
  uniform float u_widthMul;
  uniform float u_scale;
  uniform float u_occlude;
  out vec2 v_uv;
  out float v_vis;
  out float v_occ;

  vec3 rotY(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
  }

  void main() {
    vec3 sp = vec3(a_pos.x * u_scale, a_pos.y, a_pos.z * u_scale);
    vec3 sd = vec3(a_dir.x * u_scale, a_dir.y, a_dir.z * u_scale);
    vec3 p = rotY(sp, u_treeYaw);
    vec3 t = normalize(rotY(sd, u_treeYaw));
    vec3 toEye = normalize(u_eye - p);
    vec3 sideDir = normalize(cross(t, toEye));
    float width = mix(0.088, 0.034, pow(max(a_uv.x, 1e-4), 0.82)) * u_widthMul;
    vec3 wp = p + sideDir * (a_uv.y * width);
    gl_Position = u_vp * vec4(wp, 1.0);
    v_uv = a_uv;
    v_vis = smoothstep(u_reveal + 0.012, u_reveal - 0.04, a_uv.x);
    vec2 outDir = normalize(p.xz + vec2(1e-5));
    vec2 eyeDir = normalize(u_eye.xz + vec2(1e-5));
    float front = dot(outDir, eyeDir);
    v_occ = mix(1.0, mix(0.05, 1.0, smoothstep(-0.30, 0.24, front)), u_occlude);
  }`,qi=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  in float v_vis;
  in float v_occ;
  uniform float u_time;
  uniform float u_reveal;
  uniform float u_ribbonAlpha;
  uniform float u_tailFade;
  uniform vec3 u_ribbonBot;
  uniform vec3 u_ribbon;
  uniform vec3 u_ribbonTop;
  uniform vec3 u_core;
  uniform float u_hdrScale;
  out vec4 outColor;
  void main() {
    if (v_vis <= 0.002 || v_occ <= 0.004) discard;
    float d = abs(v_uv.y);
    float core = exp(-d * d * 24.0) * 0.85;
    float neon = exp(-d * d * 5.2) * 0.65;
    float halo = exp(-d * d * 1.45) * 0.26;

    float endFade = smoothstep(0.0, 0.04, v_uv.x) * smoothstep(1.0, 0.95, v_uv.x);
    float hd = (v_uv.x - u_reveal) / 0.055;
    float headGlow = exp(-hd * hd) * step(u_reveal, 0.995);
    float sheen = 0.88 + 0.20 * sin(v_uv.x * 16.0 - u_time * 2.4);
    float tail = mix(1.0, mix(0.24, 1.0, exp(-max(0.0, u_reveal - v_uv.x) * 2.2)), u_tailFade);

    vec3 gRibbon = mix(mix(u_ribbonBot, u_ribbon, smoothstep(0.0, 0.54, v_uv.x)), u_ribbonTop, smoothstep(0.46, 1.0, v_uv.x));
    vec3 col = gRibbon * (neon * 1.15 + halo * 1.2) + u_core * (core * 1.05 + headGlow * 0.90);
    float a = (core * 0.65 + neon * 0.42 + halo * 0.20 + headGlow * 0.45) * v_vis * v_occ * endFade * tail * u_ribbonAlpha * sheen * u_hdrScale;
    outColor = vec4(col * a, a);
  }`,$i=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_pos;
  layout(location=1) in vec3 a_norm;
  uniform mat4 u_vp;
  uniform vec3 u_center;
  uniform float u_scale;
  uniform mat3 u_rot;
  out vec3 v_norm;
  out vec3 v_world;
  out vec3 v_local;
  void main() {
    vec3 rp = u_rot * a_pos;
    vec3 wp = u_center + rp * u_scale;
    v_world = wp;
    v_local = a_pos;
    v_norm = normalize(u_rot * a_norm);
    gl_Position = u_vp * vec4(wp, 1.0);
  }`,Hi=`#version 300 es
  precision highp float;
  in vec3 v_norm;
  in vec3 v_world;
  in vec3 v_local;
  uniform vec3 u_eye;
  uniform vec3 u_ribbon;
  uniform vec3 u_bright;
  uniform vec3 u_core;
  uniform float u_alpha;
  uniform float u_hdrScale;
  out vec4 outColor;
  void main() {
    vec3 N = normalize(v_norm);
    vec3 V = normalize(u_eye - v_world);
    vec3 L1 = normalize(vec3(0.55, 0.80, 0.70));
    vec3 L2 = normalize(vec3(-0.70, 0.45, 0.55));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float ndv = abs(dot(N, V));
    float fres = pow(max(1.0 - ndv, 1e-4), 2.1);
    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    float spec1 = pow(max(dot(N, H1), 1e-4), 56.0);
    float spec2 = pow(max(dot(N, H2), 1e-4), 42.0);
    float glint = pow(max(dot(N, normalize(vec3(0.2, 0.9, 0.4) + V)), 1e-4), 88.0);

    vec3 prism = vec3(
      0.86 + 0.20 * sin(N.x * 5.0 + 0.4),
      0.94 + 0.16 * sin(N.y * 5.0 + 2.1),
      1.08 + 0.18 * sin(N.z * 5.0 + 4.2)
    );
    vec3 baseCol = mix(u_ribbon * 0.34, u_bright * 0.96, 0.32 + 0.68 * diff1) * prism;
    vec3 col = baseCol * (0.48 + 0.62 * diff1 + 0.38 * diff2)
             + mix(u_bright, u_core, 0.72) * (fres * 1.35)
             + u_core * (spec1 * 2.2 + spec2 * 1.35 + glint * 2.6);

    float alpha = clamp(0.54 + 0.42 * fres + 0.35 * spec1, 0.0, 0.96) * u_alpha;
    col *= u_hdrScale;
    outColor = vec4(col * alpha, alpha * 0.78);
  }`,ji=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_vel;
  layout(location=1) in vec4 a_seed;
  uniform mat4 u_vp;
  uniform vec3 u_origin;
  uniform float u_burstAge;
  uniform float u_alpha;
  uniform float u_pointScale;
  out vec4 v_seed;
  out float v_life;
  void main() {
    float age = u_burstAge - a_seed.x * 0.12;
    if (age <= 0.0 || age >= 1.25 || u_alpha <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      v_life = 0.0;
      v_seed = a_seed;
      return;
    }
    vec3 wp = u_origin + a_vel * age + vec3(0.0, -2.55 * age * age, 0.0);
    gl_Position = u_vp * vec4(wp, 1.0);
    float life = smoothstep(0.0, 0.06, age) * (1.0 - smoothstep(0.55, 1.22, age));
    v_life = life * a_seed.y * u_alpha;
    v_seed = a_seed;
    gl_PointSize = clamp((u_pointScale * a_seed.z) / max(0.7, gl_Position.w), 1.4, 24.0);
  }`,Ki=`#version 300 es
  precision highp float;
  in vec4 v_seed;
  in float v_life;
  uniform vec3 u_colA;
  uniform vec3 u_colB;
  uniform vec3 u_colCore;
  uniform float u_hdrScale;
  out vec4 outColor;
  void main() {
    if (v_life <= 0.002) discard;
    vec2 p = gl_PointCoord - 0.5;
    float d2 = dot(p, p);
    if (d2 > 0.25) discard;
    float radial = exp(-d2 * 18.0);
    float starX = exp(-abs(p.x) * 28.0) * exp(-abs(p.y) * 9.0);
    float starY = exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 9.0);
    float energy = (radial + (starX + starY) * 0.42) * v_life;
    vec3 tint = mix(u_colA, u_colB, v_seed.w);
    vec3 col = mix(tint, u_colCore, clamp(radial * 0.72, 0.0, 1.0));
    float a = clamp(energy * 0.75 * u_hdrScale, 0.0, 1.0);
    outColor = vec4(col * energy * u_hdrScale, a);
  }`,Qi=`#version 300 es
  precision highp float;
  layout(location=0) in vec2 a_xz;
  uniform mat4 u_vp;
  out vec2 v_xz;
  void main() {
    v_xz = a_xz;
    gl_Position = u_vp * vec4(a_xz.x, 0.04, a_xz.y, 1.0);
  }`,Ji=`#version 300 es
  precision highp float;
  in vec2 v_xz;
  uniform float u_time;
  uniform float u_alpha;
  uniform float u_ignite;
  uniform vec3 u_mid;
  uniform vec3 u_bright;
  uniform vec3 u_core;
  uniform float u_hdrScale;
  out vec4 outColor;
  float ringBand(float r, float r0, float w) {
    float d = (r - r0) / w;
    return exp(-d * d);
  }
  void main() {
    float r = length(v_xz);
    float edgeFade = smoothstep(8.0, 4.4, r);
    if (edgeFade <= 0.002) discard;

    float ang = atan(v_xz.y, v_xz.x);
    float pool = exp(-r * r * 0.30) * 0.30;

    // 4 staggered outward-expanding wavy vortex ripples
    float ripples = 0.0;
    for (int k = 0; k < 4; k++) {
      float p = fract(u_time * 0.19 + float(k) * 0.25);
      float rk = mix(0.65, 7.6, pow(max(p, 1e-4), 0.88)) + 0.16 * sin(ang * 3.0 - r * 1.15 - u_time * 0.85);
      float life = smoothstep(0.0, 0.12, p) * pow(max(1.0 - p, 1e-4), 1.35);
      ripples += ringBand(r, rk, 0.34 + 0.28 * p) * life * 0.32;
    }

    // Continuous outward-drifting 3-arm spiral mist
    float spiralArm = pow(max(0.5 + 0.5 * cos(ang * 3.0 - r * 1.55 + u_time * 1.15), 1e-4), 2.4);
    float mist = spiralArm * exp(-max(r - 1.4, 0.0) * 0.38) * smoothstep(0.5, 2.2, r) * 0.28;

    float igDist = (r - 0.95) / 0.52;
    float igniteRing = exp(-igDist * igDist) * 0.45 + ringBand(r, 0.85, 0.12) * 0.95;

    float baseEnergy = (ripples + mist + pool) * u_alpha;
    vec3 col = mix(u_mid, u_bright, 0.48) * baseEnergy
             + u_core * (igniteRing * u_ignite);
    float a = (baseEnergy + igniteRing * u_ignite) * 0.36 * edgeFade * u_hdrScale;
    outColor = vec4(col * a, a);
  }`,Zi=`#version 300 es
  precision highp float;
  layout(location=0) in vec4 a_vortex; // x: baseAng, y: radialPhase, z: radialScatter, w: size
  layout(location=1) in vec3 a_seed;   // x: seed, y: colorMix, z: yOffset
  uniform mat4 u_vp;
  uniform float u_time;
  uniform float u_yaw;
  uniform float u_alpha;
  uniform float u_pointScale;
  out float v_seed;
  out float v_cmix;
  out float v_alpha;

  void main() {
    float seed = a_seed.x;
    float life = fract(a_vortex.y + u_time * (0.082 + 0.042 * seed));
    float r = mix(0.65, 7.6, pow(max(life, 1e-4), 0.86)) + a_vortex.z * (0.45 + 0.90 * life);
    float ang = a_vortex.x + life * 3.8 + u_time * 0.28 + u_yaw;
    vec3 wp = vec3(cos(ang) * r, 0.045 + a_seed.z, sin(ang) * r);
    vec4 clip = u_vp * vec4(wp, 1.0);
    gl_Position = clip;
    float dist = max(clip.w, 1.0);
    gl_PointSize = clamp((a_vortex.w * u_pointScale * (0.95 + 0.35 * life)) / dist, 1.0, 8.0);
    float radFade = smoothstep(0.0, 0.14, life) * pow(max(1.0 - life, 1e-4), 1.25);
    float twinkle = 0.65 + 0.35 * sin(u_time * 2.4 + seed * 53.0);
    v_seed = seed;
    v_cmix = a_seed.y;
    v_alpha = u_alpha * radFade * twinkle;
  }`,ts=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_pos;
  layout(location=1) in vec4 a_meta; // x: u/progress, y: seed, z: colorMix, w: size
  uniform mat4 u_vp;
  uniform vec3 u_eye;
  uniform float u_time;
  uniform float u_yaw;
  uniform float u_reveal;
  uniform float u_alpha;
  uniform float u_pointScale;
  uniform float u_pulseSpeed;
  uniform float u_explode; // 0 = normal, >0 = swirl in
  uniform float u_occlude;
  uniform float u_fallSpeed;
  uniform vec3 u_pivot;
  out float v_seed;
  out float v_cmix;
  out float v_alpha;

  vec3 rotY(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
  }

  void main() {
    vec3 lp = a_pos - u_pivot;
    if (u_explode > 0.001) {
      float sw = u_explode * (1.8 + a_meta.y * 2.5);
      lp = rotY(lp, sw) * (1.0 + u_explode * (0.4 + 0.9 * a_meta.y));
      lp.y += u_explode * 0.35 * sin(a_meta.y * 18.0);
    }
    vec3 wp = u_pivot + rotY(lp, u_yaw);
    if (u_fallSpeed > 0.001) {
      wp.y = mod(wp.y - u_time * u_fallSpeed * (0.65 + 0.70 * a_meta.y), 8.5) - 0.3;
      wp.x += sin(u_time * 0.6 + a_meta.y * 20.0) * 0.25;
    }
    float vis = u_reveal >= 0.999 ? 1.0 : smoothstep(u_reveal + 0.015, u_reveal - 0.06, a_meta.x);
    float twinkle = 0.62 + 0.38 * sin(u_time * u_pulseSpeed + a_meta.y * 57.0);
    float occ = 1.0;
    if (u_occlude > 0.5) {
      vec2 outDir = normalize(wp.xz + vec2(1e-5));
      vec2 eyeDir = normalize(u_eye.xz + vec2(1e-5));
      occ = mix(0.06, 1.0, smoothstep(-0.28, 0.22, dot(outDir, eyeDir)));
    }
    vec4 clip = u_vp * vec4(wp, 1.0);
    gl_Position = clip;
    float dist = max(clip.w, 1.0);
    gl_PointSize = clamp((a_meta.w * u_pointScale) / dist, 1.0, 8.0);
    v_seed = a_meta.y;
    v_cmix = a_meta.z;
    v_alpha = u_alpha * vis * twinkle * occ;
  }`,sr=`#version 300 es
  precision highp float;
  in float v_seed;
  in float v_cmix;
  in float v_alpha;
  uniform vec3 u_colA;
  uniform vec3 u_colB;
  uniform vec3 u_colCore;
  uniform float u_softness;
  uniform float u_hdrScale;
  out vec4 outColor;
  void main() {
    if (v_alpha <= 0.002) discard;
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;
    float shape = exp(-r2 * u_softness);
    vec3 base = mix(u_colA, u_colB, clamp(v_cmix, 0.0, 1.0));
    vec3 col = mix(base, u_colCore, smoothstep(0.65, 1.0, v_cmix) * 0.72);
    float a = shape * v_alpha * u_hdrScale;
    outColor = vec4(col * a, a);
  }`,es=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_pos;
  layout(location=1) in vec4 a_meta; // x: seed, y: sizeScale, z: alphaWeight, w: colorMix
  uniform mat4 u_vp;
  uniform float u_time;
  uniform float u_yaw;
  uniform float u_alpha;
  uniform float u_pointScale;
  out float v_alpha;
  out float v_cmix;
  out float v_rot;

  vec3 rotY(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
  }

  void main() {
    vec3 wp = rotY(a_pos, u_yaw);
    float seed = a_meta.x;
    wp.y = mod(wp.y - u_time * (0.20 + 0.16 * seed), 9.2) - 0.8;
    wp.x += sin(u_time * 0.42 + seed * 19.0) * 0.55;
    wp.z += cos(u_time * 0.35 + seed * 13.0) * 0.35;
    vec4 clip = u_vp * vec4(wp, 1.0);
    gl_Position = clip;
    float spinDir = seed > 0.5 ? 1.0 : -1.0;
    v_rot = seed * 6.28318 + u_time * (0.28 + 0.36 * seed) * spinDir;
    if (clip.w <= 1.2) {
      gl_PointSize = 0.0;
      v_alpha = 0.0;
      v_cmix = a_meta.w;
      return;
    }
    float nearFade = smoothstep(1.4, 3.8, clip.w);
    gl_PointSize = clamp((a_meta.y * u_pointScale * 3.0) / clip.w, 10.0, 42.0);
    v_alpha = u_alpha * a_meta.z * nearFade;
    v_cmix = a_meta.w;
  }`,os=`#version 300 es
  precision highp float;
  in float v_alpha;
  in float v_cmix;
  in float v_rot;
  uniform vec3 u_bright;
  uniform vec3 u_core;
  uniform float u_hdrScale;
  out vec4 outColor;
  float sdSeg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    return length(pa - ba * h);
  }
  void main() {
    if (v_alpha <= 0.002) discard;
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r = length(uv);
    if (r >= 1.0) discard;

    float cs = cos(v_rot), sn = sin(v_rot);
    vec2 rp = vec2(uv.x * cs - uv.y * sn, uv.x * sn + uv.y * cs);
    float seg = 1.04719755;
    float ang = atan(rp.y, rp.x);
    float a6 = abs(mod(ang + seg * 0.5, seg) - seg * 0.5);
    vec2 q = vec2(cos(a6), sin(a6)) * r;

    float d = sdSeg(q, vec2(0.0, 0.0), vec2(0.84, 0.0));
    d = min(d, sdSeg(q, vec2(0.30, 0.0), vec2(0.48, 0.31)));
    d = min(d, sdSeg(q, vec2(0.56, 0.0), vec2(0.70, 0.24)));
    d = min(d, sdSeg(q, vec2(0.16, 0.0), vec2(0.138, 0.080)));

    float flake = smoothstep(0.068, 0.018, d);
    float edgeMask = smoothstep(1.0, 0.78, r);
    float halo = exp(-r * r * 5.2) * 0.14 * edgeMask;
    float shape = (flake * 0.92 + halo) * edgeMask;

    vec3 col = mix(u_bright, u_core, clamp(v_cmix, 0.0, 1.0));
    float a = shape * v_alpha * u_hdrScale;
    outColor = vec4(col * a, a * 0.20);
  }`,as=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 a_pos;
  layout(location=1) in vec4 a_meta; // x: seed, y: size, z: warmMix, w: tierFrac
  uniform mat4 u_vp;
  uniform vec3 u_eye;
  uniform float u_time;
  uniform float u_yaw;
  uniform float u_sweepY;
  uniform float u_alpha;
  uniform float u_beat;
  uniform float u_pointScale;
  out float v_alpha;
  out float v_warmMix;
  out float v_seed;

  vec3 rotY(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c);
  }

  void main() {
    vec3 wp = rotY(a_pos, u_yaw);
    float seed = a_meta.x;
    float sweep = smoothstep(wp.y - 0.32, wp.y + 0.14, u_sweepY);
    vec2 outDir = normalize(wp.xz + vec2(1e-5));
    vec2 eyeDir = normalize(u_eye.xz + vec2(1e-5));
    float occ = mix(0.08, 1.0, smoothstep(-0.28, 0.24, dot(outDir, eyeDir)));
    float twinkle = 0.58 + 0.42 * sin(u_time * (2.2 + 1.6 * seed) + seed * 43.0);
    float pulse = twinkle * (1.0 + u_beat * 0.45);
    vec4 clip = u_vp * vec4(wp, 1.0);
    gl_Position = clip;
    gl_PointSize = clamp((a_meta.y * u_pointScale * (1.0 + u_beat * 0.22)) / max(clip.w, 1.0), 6.0, 26.0);
    v_alpha = u_alpha * sweep * occ * pulse;
    v_warmMix = a_meta.z;
    v_seed = seed;
  }`,ns=`#version 300 es
  precision highp float;
  in float v_alpha;
  in float v_warmMix;
  in float v_seed;
  uniform vec3 u_bright;
  uniform vec3 u_core;
  uniform vec3 u_warm;
  uniform float u_hdrScale;
  out vec4 outColor;
  void main() {
    if (v_alpha <= 0.002) discard;
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 >= 1.0) discard;
    float orb = exp(-r2 * 24.0) * 1.15;
    float halo = exp(-r2 * 5.2) * 0.32;
    float star = (exp(-abs(uv.x) * 22.0) * exp(-abs(uv.y) * 6.2)
               +  exp(-abs(uv.y) * 22.0) * exp(-abs(uv.x) * 6.2)) * 0.48;
    float lum = (orb + halo + star) * v_alpha * u_hdrScale;
    vec3 tint = mix(u_bright, u_warm, v_warmMix);
    vec3 col = mix(tint, u_core, clamp(orb * 0.72, 0.0, 1.0));
    outColor = vec4(col * lum, clamp(lum * 0.65, 0.0, 1.0));
  }`,Zo=`#version 300 es
  precision highp float;
  out vec2 v_uv;
  void main() {
    vec2 pos = vec2(
      (gl_VertexID == 1) ? 3.0 : -1.0,
      (gl_VertexID == 2) ? 3.0 : -1.0
    );
    v_uv = pos * 0.5 + 0.5;
    gl_Position = vec4(pos, 0.0, 1.0);
  }`,rs=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  uniform float u_time;
  uniform float u_bgAlpha;
  uniform vec3 u_darkSil;
  uniform vec3 u_mid;
  uniform vec3 u_bright;
  uniform float u_hdrScale;
  out vec4 outColor;

  void main() {
    float x = v_uv.x;
    float y = v_uv.y;

    // Ultra-Subtle Midnight Horizon Micro-Gradient (near-pure jet black backdrop)
    float hBand = smoothstep(0.36, 0.0, y);
    float hPow = hBand * hBand * hBand * hBand;
    vec2 gDist = (v_uv - vec2(0.5, 0.08)) * vec2(1.15, 2.5);
    float radGround = exp(-dot(gDist, gDist) * 2.4);
    vec3 skyCol = mix(vec3(0.0, 0.0, 0.0), mix(u_darkSil, u_mid, 0.14) * 0.009, hPow * 0.85 * u_bgAlpha)
                + u_darkSil * (radGround * 0.008 * u_bgAlpha);

    // Whisper-Quiet Flowing Aurora Borealis Curtains
    float w1 = 0.69 + 0.065 * sin(x * 4.1 + u_time * 0.16) + 0.030 * sin(x * 8.4 - u_time * 0.24);
    float dy1 = y - w1;
    float c1 = exp(-max(dy1, 0.0) * 8.2) * smoothstep(-0.045, 0.014, dy1);
    float r1 = 0.72 + 0.28 * sin(x * 26.0 + u_time * 0.34 + sin(x * 6.5) * 2.1);

    float w2 = 0.77 + 0.055 * cos(x * 3.5 - u_time * 0.13) + 0.025 * sin(x * 7.2 + u_time * 0.19);
    float dy2 = y - w2;
    float c2 = exp(-max(dy2, 0.0) * 7.2) * smoothstep(-0.052, 0.016, dy2);
    float r2 = 0.74 + 0.26 * sin(x * 21.0 - u_time * 0.28 + cos(x * 5.2) * 1.8);

    float dx = clamp(abs(x - 0.50) * 2.0, 0.0, 1.0);
    float edgeMask = 1.0 - 0.45 * dx * dx;
    vec3 aurCol1 = mix(u_darkSil, u_mid, 0.65);
    vec3 aurCol2 = mix(u_mid, u_bright, 0.40) * vec3(0.86, 1.02, 1.12);
    vec3 aurora = (aurCol1 * (c1 * r1 * 0.011) + aurCol2 * (c2 * r2 * 0.006)) * edgeMask * u_bgAlpha;

    outColor = vec4((skyCol + aurora) * u_hdrScale, 0.0);
  }`,is=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  uniform sampler2D u_scene;
  uniform float u_thresh;
  out vec4 outColor;
  void main() {
    vec4 s = texture(u_scene, v_uv);
    float lum = max(max(s.r, s.g), s.b);
    float w = smoothstep(u_thresh, u_thresh + 0.30, lum) * clamp(s.a * 1.45, 0.0, 1.0);
    outColor = vec4(s.rgb * w, 1.0);
  }`,ss=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  uniform sampler2D u_tex;
  uniform vec2 u_dir;
  out vec4 outColor;
  void main() {
    vec3 sum = texture(u_tex, v_uv).rgb * 0.227027;
    sum += texture(u_tex, v_uv + u_dir * 1.384615).rgb * 0.316216;
    sum += texture(u_tex, v_uv - u_dir * 1.384615).rgb * 0.316216;
    sum += texture(u_tex, v_uv + u_dir * 3.230769).rgb * 0.070270;
    sum += texture(u_tex, v_uv - u_dir * 3.230769).rgb * 0.070270;
    outColor = vec4(sum, 1.0);
  }`,ls=`#version 300 es
  precision highp float;
  in vec2 v_uv;
  uniform sampler2D u_scene;
  uniform sampler2D u_bloom1;
  uniform sampler2D u_bloom2;
  uniform float u_bloomStrength;
  uniform vec2 u_texelSize;
  out vec4 outColor;
// Scene plates are composed after bloom, underneath tree light, so that windows
// cannot bloom into the foreground. Both the editor and gift use this shader.
uniform sampler2D u_world;
uniform vec4 u_ambience;  // id, intensity, time, aspect
uniform vec3 u_palette;
uniform vec3 u_tone;
uniform float u_lowPower;
uniform vec2 u_reading;
uniform vec4 u_foot;
uniform float u_gift;
// Dust moves along the sky map's diagonal, independently of the distant stars.
vec3 galaxySeed(vec2 cell) {
  vec3 v=fract(cell.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.xxy+v.yzz)*v.zyx);
}
float galaxyDust(vec2 p,float t,float scale,float radius) {
  vec2 cell=p*scale;
  vec3 seed=galaxySeed(floor(cell));
  vec2 delta=fract(cell)-(.12+.76*seed.xy);
  float d2=dot(delta,delta);
  float phase=sin(t*(1.4+seed.x*1.9)+seed.y*29.);
  float pulse=phase*.5+.5;
  float size=radius*(.7+.65*seed.z);
  float light=.34+.66*pulse*pulse;
  float star=exp2(-d2/(size*size))+.095*exp2(-d2*260.);
  if(seed.z>.88){
    vec2 axis=abs(delta);
    float rays=exp2(-min(axis.x,axis.y)*92.-max(axis.x,axis.y)*21.);
    star+=rays*pulse*pulse;
  }
  return light*star*(.16+.84*seed.z);
}

// A shower contains one long trail and shorter, delayed companions. All
// distances are in screen heights, so a meteor stays round in portrait view.
float galaxyTrail(vec2 p,float ratio,float age,float cycle,float index) {
  if(age<=0. || age>1.42)return 0.;
  float s=cycle*3.71+index*2.06;
  vec2 start=vec2((.72+.19*sin(s+1.5))*ratio,.032+.14*(.5+.5*sin(s*2.2)));
  vec2 dir=normalize(vec2(-1.,.41+.14*cos(s)));
  float speed=min(.76,ratio*.90)*(.82+.18*cos(s));
  vec2 diff=p-start-dir*(age*speed);
  float behind=-dot(diff,dir);
  float dist=abs(dot(diff,vec2(dir.y,-dir.x)));
  float falloff=smoothstep(0.,.18,age)*(1.-smoothstep(.53,1.42,age));
  float core=1.3*exp(-length(diff)*245.);
  float tail=(exp(-dist*860.)+.15*exp(-dist*175.))*exp(-abs(behind)*11.);
  return (core+tail*smoothstep(-.002,.002,behind))*falloff;
}

vec3 galaxyWorld(vec2 screen,float t,float ratio,vec3 accent) {
  float slope=ratio<=1.?.71:.89;
  vec2 p=screen-.5;
  // Rock the band through a small arc while it streams past the tree.
  float theta=.115*sin(.21*t)+.025*sin(.65*t);
  float s=sin(theta),c=cos(theta);
  vec2 rotated=mat2(c,s,-s,c)*p;
  float drift=.051*sin(t*.37+rotated.y*2.);
  vec2 warped=rotated+vec2(drift,-slope*drift+.013*sin(rotated.x*8.-t*.56));
  vec2 uv=.5+warped*.92;
  // Feather the texture at the edges instead of stretching the outermost star.
  vec2 edge=smoothstep(vec2(.001),vec2(.038),min(uv,1.-uv));
  vec3 col=mix(vec3(.009,.012,.032),texture(u_world,uv).rgb,edge.x*edge.y);
  float density=dot(col,vec3(.25,.54,.21));
  float pulse=sin(13.*warped.x-1.1*t+2.*sin(5.*warped.y+.45*t));
  col=mix(col,density*(.34+accent*1.12),.40)*(1.31+.19*pulse);
  vec2 plane=vec2(ratio,1.);
  vec2 current=normalize(vec2(ratio,-slope));
  float lane=warped.y+slope*warped.x-.026;
  float band=exp(-lane*lane*32.);
  vec2 field=rotated*plane;
  float sparks=galaxyDust(field-current*(t*.028),t,16.,.017);
  if(u_lowPower<.5){
    sparks+=.52*galaxyDust(field-current*(t*.055),t+9.,32.,.024)*band;
  }
  col+=sparks*(.26+.81*band)*mix(vec3(.82,.87,1.),accent,.26);
  float cycle=floor((t+3.9)/5.6);
  float age=mod(t+3.9,5.6);
  if(age<2.55 && screen.y<.8){
    float streak=galaxyTrail(screen*plane,ratio,age,cycle,0.);
    streak+=.67*galaxyTrail(screen*plane,ratio,age-.46,cycle,1.);
    if(u_lowPower<.5)streak+=.48*galaxyTrail(screen*plane,ratio,age-1.09,cycle,2.);
    col+=streak*vec3(.93,.82,1.);
  }
  return col;
}

// One drifting flake per jittered cell. Keep its full halo inside the cell so
// a passing gust never clips a flake, without looking up adjacent cells.
float winterFlakes(vec2 uv, float t, float depth, float breeze) {
  float scale=mix(13.0,5.8,depth);
  vec2 grid=uv*scale-vec2(breeze*scale*(.47+.53*depth),t*(.53+.11*depth));
  vec2 cell=floor(grid);
  vec3 seed=fract(cell.xyx*vec3(.1031,.1030,.0973));
  seed+=dot(seed,seed.yzx+33.33);
  vec3 rnd=fract((seed.xxy+seed.yzz)*seed.zyx);
  vec2 d=fract(grid)-.5-(rnd.xy-.5)*.72;
  d.x+=.079*sin(t*(1.25+rnd.z)+rnd.x*31.0);
  d.y+=.041*cos(t*1.7+rnd.y*23.0);
  float radius=(.014+.019*rnd.z)*(1.+.17*depth);
  float d2=dot(d,d)/(radius*radius);
  float snow=.80*(1.-smoothstep(.0,1.0,d2))+.20*(1.-smoothstep(.0,3.6,d2));
  return snow*(.24+.46*rnd.z)*(.72+.28*depth);
}

// Source in texture UV and height in units of the cabin's projected height.
// A rising packet rolls around the plume axis, then spreads out in the wind.
float winterPlume(vec2 uv, vec3 chimney, float aspect, float t) {
  float h=(chimney.y-uv.y)/chimney.z;
  float x=(uv.x-chimney.x)*aspect/chimney.z;
  if(h<0. || h>1.58 || abs(x)>1.48)return 0.;
  float phase=chimney.x*53.;
  float curl=12.*h-3.55*t+phase;
  float wind=.27+.15*sin(t*1.17+phase*.12-1.6*h);
  x-=h*(h*wind+.11*sin(curl*.58)+.043*cos(curl));
  float width=.043+h*(.15+.037*sin(curl));
  float d=x/width;
  float vapour=exp(-.87*d*d)*(.73+.27*cos(curl+.87*d));
  return vapour*smoothstep(0.,.075,h)*(1.-smoothstep(.18,1.56,h));
}

vec3 winterWorld(vec2 screen, float t, float ratio, vec3 accent) {
  float x=screen.x,y=screen.y;
  bool tall=ratio<=1.;
  float side=min(x,1.-x);
  vec2 uv=screen;
  // Flex only the silhouettes at the edges; the ground and roofs stay fixed.
  float canopy=(1.-smoothstep(tall?.074:.059,tall?.139:.106,side))
               *smoothstep(.42,.56,y)*(1.-smoothstep(.67,.86,y));
  if(canopy>0.){
    float gust=sin(1.75*t-4.*x+5.*y)+.34*sin(3.1*t-11.*x+16.*y);
    uv.x-=canopy*(tall?.009:.0039)*gust;
    uv.y+=canopy*.0018*sin(2.7*t-17.*x+53.*y);
  }
  vec3 col=texture(u_world,clamp(uv,vec2(.001),vec2(.999))).rgb;
  float ember=smoothstep(.05,.31,col.r-col.b)*smoothstep(.71,.81,y);
  col*=mix(vec3(1.),.65+accent*.55,.62*(1.-ember));
  if(y<.64){
    float starlight=smoothstep(.12,.47,col.g)*(1.-smoothstep(.47,.62,y));
    col*=1.+starlight*.39*sin(t*2.65+x*133.+y*203.);
  }
  if(y>.55 && y<.93){
    float flicker=.16*sin(t*2.8+x*39.)+.09*sin(t*5.3+x*95.+2.);
    col+=vec3(1.,.64,.24)*ember*(flicker-.024);
    // Projected chimney caps from Landscape.cabin in art/forest.py.
    bool left=x<.5;
    float aspect=tall?1000./1800.:1920./1080.;
    float smoke;
    if(tall){
      smoke=winterPlume(screen,left?vec3(.10761,.80050,.059):vec3(.84314,.80279,.063),aspect,t);
      if(u_lowPower<.5)
        smoke+=.73*winterPlume(screen,left?vec3(.29942,.80819,.027):vec3(.78469,.80566,.030),aspect,t);
    }else{
      smoke=winterPlume(screen,left?vec3(.13131,.78034,.088):vec3(.90052,.77051,.087),aspect,t);
      if(u_lowPower<.5){
        smoke+=.83*winterPlume(screen,left?vec3(.24501,.79139,.054):vec3(.80980,.78507,.067),aspect,t);
        smoke+=.63*winterPlume(screen,left?vec3(.27421,.79459,.036):vec3(.72474,.79470,.041),aspect,t);
      }
    }
    col+=vec3(.35,.43,.54)*smoke;
    // Separate drifting banks at the tree line and above the ice.
    float gust=x*14.-t*.84;
    float veil=y-.746-.013*sin(gust)-.005*sin(gust*2.2+y*44.);
    float fog=exp(-abs(veil)*44.)*(.069+.038*sin(gust*.74+y*33.));
    fog+=exp(-abs(y-.846-.009*sin(gust*1.7))*61.)*(.039+.021*cos(gust*1.26));
    col+=vec3(.58,.78,1.)*fog*(1.-ember);
  }
  float breeze=.027*t+.03*sin(.86*t)+.009*sin(6.*y-t*1.3);
  vec2 sky=screen*vec2(ratio,1.);
  float snow=winterFlakes(sky,t,1.,breeze);
  if(u_lowPower<.5)snow+=.72*winterFlakes(sky+vec2(.39,1.73),t,0.,breeze);
  float edges=1.-smoothstep(.14,.48,side);
  col+=vec3(.79,.9,1.)*snow*(.26+.74*edges);
  return max(col,vec3(0.));
}

// The aurora is a sheet, not a moving skybox. Follow the magnetic perspective
// used by art/aurora.py, so the light travels along the existing folded rays.
vec3 auroraCurtain(vec2 p, float t, float tall) {
  float edge = smoothstep(0., .16, min(p.x, 1. - p.x));
  float bend = sin(6.8*p.x + .51*t + 1.7*p.y);
  float fold = sin(14.*p.x - .84*t + 1.3*bend);
  vec2 q = p;
  q.x += edge * ((.042 + .016*tall)*bend + .014*fold);
  q.y += smoothstep(0., .15, p.y) * (.046*sin(8.*q.x - .68*t)
                                + .021*sin(17.*q.x + .85*t + bend));

  // Suppress tiny star peaks on the moving plate. The fixed stars are added
  // back by auroraWorld. A single off-axis tap is enough for these thin rays.
  vec3 light = textureLod(u_world, q, 0.).rgb;
  if (u_lowPower < .5) {
    vec2 stepUV = vec2(2., 3.) / vec2(textureSize(u_world, 0));
    light = min(light, textureLod(u_world, q + stepUV, 0.).rgb + .043);
  }
  float ray = .49 + (q.x-.49) / (1. + mix(.182,.267,tall)*(q.y-.4));
  float wave = sin(13.*ray - 1.22*t + 1.65*bend);
  float pulse = .5 + .5*sin(6.2*ray + .63*t + .86*wave);
  float fibers = sin(52.*ray - 2.1*t + 3.1*wave);
  if (u_lowPower < .5) fibers += .58*sin(119.*ray + 2.4*t + 1.7*fibers);

  // West: a lower jade arc. East: an amethyst fold higher in the sky.
  // The two plates have different ridge profiles, especially on the right.
  float west = mix(.28,.322,tall) + mix(.266,.177,tall)*smoothstep(-.03,.18,q.x)
             + mix(.074,.11,tall)*smoothstep(.18,.48,q.x);
  float east = .354 - mix(.328,.25,tall)*smoothstep(.59,1.,q.x);
  float side = smoothstep(.31,.68,q.x);
  float height = mix(west,east,side) - q.y + .022*wave + .009*fold;
  float veil = exp2(-57.*height*height) * smoothstep(-.043,.025,height);
  float body = smoothstep(.035,.23,max(light.g,light.b));
  float spread = smoothstep(.035,.32,abs(q.x-.48));
  float energy = .92 + .24*wave + .095*fibers + .13*pulse;
  vec3 mint = mix(vec3(.075,1.,.56),vec3(.12,.81,1.),pulse);
  vec3 violet = mix(vec3(.16,.56,1.),vec3(.76,.32,1.),pulse);
  vec3 hue = mix(mint,violet,smoothstep(.027,.184,height) * (.62+.38*side));
  light *= 1. + body*(energy - 1.);
  light += spread*veil*hue*(.038+.109*pulse+.038*wave+.018*fibers);
  return mix(light, light.b*hue + .36*light, .22*body*pulse);
}

vec3 auroraWorld(vec2 screen, float t, float ratio, vec3 accent) {
  float tall = step(ratio,1.);
  float y = screen.y;
  vec3 plate = textureLod(u_world,screen,0.).rgb;
  vec3 tint = .85 + .23*accent;
  if (y < .71) {
    vec3 sky = auroraCurtain(screen,t,tall);
    if (u_lowPower < .5) {
      vec2 stepUV = vec2(2.,3.) / vec2(textureSize(u_world,0));
      vec3 peaks = max(plate-textureLod(u_world,screen+stepUV,0.).rgb-.042,0.);
      sky += min(peaks.r,min(peaks.g,peaks.b))*vec3(.88,.93,1.);
    }
    return mix(sky,plate,smoothstep(.565,.71,y))*tint;
  }
  // The terrain and shoreline stay fixed. Below the shore, reflect the same
  // sky through two wave frequencies, with ripples widening toward the camera.
  if (y <= .883) return plate*tint;
  float depth = (y-.883)/.117;
  float x = screen.x;
  float swell = sin(51.*depth - 1.49*t + 3.*sin(12.*x + .78*t));
  float ripple = sin(122.*depth - 2.3*t + 27.*x + 2.3*swell);
  float slope = .65*swell + .35*ripple;
  vec2 mirror = vec2(x + .018*slope, .61 - .53*depth + (.031+.045*depth)*slope);
  vec3 reflected = auroraCurtain(clamp(mirror,.001,.999), t, tall);
  float fade = smoothstep(0.,.15,depth)*(1.-.46*depth);
  float glint = .215 + .095*swell + .064*ripple;
  return (plate + reflected*fade*glint)*tint;
}

// Distances from the projected base in screen heights. The three scenes share
// an anchor, not a horizon: snow drifts, ice and stardust meet it differently.
vec3 mobileGround(vec3 col, vec2 screen, float id, float t, float ratio, vec3 accent, vec2 foot) {
  vec2 p=(screen-foot)*vec2(ratio,1.);
  if (p.y<-.11 || p.y>.26) return col;
  vec3 tint=mix(vec3(.74,.86,1.),accent,.46);
  float side=abs(screen.x-foot.x);
  float envelope=exp2(-36.*p.x*p.x);

  if(id<1.5) {
    // Broken, gently rotating arcs between the lowest sprays of stardust.
    vec2 q=vec2(p.x*5.05,(p.y-.008)*18.);
    float r=length(q);
    if(r>1.65) return col;
    float theta=atan(q.y,q.x+.00001);
    float spiral=r+.086*sin(3.*theta-5.*r-.6*t)+.024*cos(5.*theta+.4*t);
    float arc=.5+.5*sin(theta*3.-r*7.-.94*t);
    float trail=exp2(-340.*(spiral-.91)*(spiral-.91))*arc;
    float haze=exp2(-12.*(r-.88)*(r-.88));
    float dust=0.;
    if(u_lowPower<.5) {
      float c=cos(.17*t),s=sin(.17*t);
      vec2 orbit=mat2(c,s,-s,c)*q;
      dust=galaxyDust(orbit+vec2(5.7),t,9.,.048);
    }
    return col+tint*(.077*haze+.17*trail+(.2+.7*arc)*dust*haze);
  }

  if(id<2.5) {
    // Two wind-carved snow banks. The farther crest hides the pines under
    // the tree but dips into the existing valley before reaching the roofs.
    float x=screen.x;
    float undulation=.004*sin(18.*x)+.002*sin(37.*x+.8)+.001*sin(79.*x);
    float crest=p.y+.033-.095*smoothstep(.12,.38,side)-undulation;
    float mask=smoothstep(-.006,.006,crest)*(1.-smoothstep(.21,.322,side));
    mask*=1.-smoothstep(.044,.132,p.y);
    if(mask<=0.)return col;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5;
    float bank=p.y-.061-.012*sin(9.*x+.6)-undulation*.58;
    float ridge=exp2(-abs(bank)*57.)*(.58+.42*cos(15.*x+1.));
    float drift=exp2(-abs(crest)*29.)+.55*ridge;
    float falloff=exp2(-210.*p.y*p.y);
    vec3 snow=vec3(.05,.086,.162)+vec3(.145,.2,.27)*drift;
    snow+=tint*(.18*falloff*envelope+.056*grain);
    float shade=exp2(-69.*p.x*p.x-1010.*p.y*p.y);
    snow*=1.-.75*shade;
    // Light spilling from the lowest illuminated branches onto the snow.
    float spill=exp2(-1020.*(p.y-.039)*(p.y-.039))*envelope;
    snow+=mix(vec3(1.,.74,.56),tint,.55)*spill*(.082+.012*sin(t*1.5));
    snow*=1.-.48*exp2(-abs(bank+.013)*124.)*envelope;
    return mix(col,snow,mask);
  }

  // Mirror the actual lit tree, with a short, dark contact shadow at the
  // waterline. Displace the reflection, never the mountain silhouette.
  float h=p.y;
  float contact=exp2(-56.*p.x*p.x-1150.*h*h);
  col*=1.-.54*contact;
  if(h<=0.)return col;
  float wave=sin(296.*h+19.*p.x-1.54*t+1.17*sin(39.*p.x+1.4*t));
  float chop=sin(604.*h-30.*p.x+t*2.04+1.9*wave);
  float slope=.66*wave+.34*chop;
  float fade=smoothstep(0.,.036,h)*(1.-smoothstep(.115,.25,h));
  vec2 uv=vec2(screen.x+(.004+.065*h)*slope,1.-foot.y+1.92*h+.009*wave);
  vec3 light=textureLod(u_scene,clamp(uv,.001,.999),0.).rgb;
  if(u_lowPower<.5){
    light=.5*(light+textureLod(u_scene,clamp(uv+vec2(.004,.007),.001,.999),0.).rgb);
  }
  vec3 reflection=sqrt(clamp(light*3.,0.,1.));
  float strength=(.38+.21*slope)*exp2(-8.*h);
  vec3 glints=tint*(.043+.028*wave+.012*chop)*envelope;
  return col+fade*(glints+reflection*strength);
}

vec3 compositeWorld(vec3 front,vec2 uv){
  float id=u_ambience.x, a=u_ambience.y, t=u_ambience.z, ratio=u_ambience.w;
  if(id<.5 || a<.0001)return front;
  vec2 screen=vec2(uv.x,1.-uv.y);
  float x=screen.x,y=screen.y;
  float side=abs(x-.5)*2.;
  vec3 accent=clamp((u_palette*.74+u_tone*.26),.0,1.25);
  bool portrait=u_foot.w>.5;
  vec3 col;
  if(id<1.5){
    col=galaxyWorld(screen,t,ratio,accent);
  } else if(id<2.5){
    col=winterWorld(screen,t,ratio,accent);
  } else {
    vec2 lake=screen;
    if(portrait)lake.y=y<.76 ? y+.123*smoothstep(.52,.76,y) : .883+(y-.76)*.4875;
    col=auroraWorld(lake,t,ratio,accent);
  }
  vec3 glow=vec3(0.);
  // Keep the two desktop text columns and mobile letter area readable.
  float desktop=u_reading.y;
  float left=(1.-smoothstep(.14,.33,x))*(1.-smoothstep(.46,.65,y));
  float right=smoothstep(.59,.75,x)*(1.-smoothstep(.69,.82,y));
  float phoneCode=(1.-smoothstep(.26,.67,x))*(1.-smoothstep(.24,.42,y));
  float phoneTitle=(1.-smoothstep(.28,.67,side))*smoothstep(.72,.85,y);
  if(portrait)phoneTitle=(1.-smoothstep(.11,.285,y))*(1.-smoothstep(.43,.98,side));
  float mask=mix(phoneCode,left,desktop)*u_reading.x;
  mask=max(mask,mix(phoneTitle,right,desktop));
  // Keep the middle clear behind the gift, then ease into the reading layout.
  mask=mix(mask,(1.-smoothstep(.16,.79,side))*(1.-smoothstep(.77,.95,y)),u_gift);
  // Preserve the mountain line while keeping it darker than the particles.
  float center=(1.-smoothstep(.08,.41,side))*smoothstep(.41,.78,y);
  col*=1.-.53*mask;
  if(id>1.5)col*=1.-.31*center;
  if(portrait && u_foot.z>.001){
    col=mix(col,mobileGround(col,screen,id,t,ratio,accent,u_foot.xy),u_foot.z);
  }
  if(!portrait && id>1.5 && y>.884 && u_lowPower<.5){
    float h=y-.884;
    vec2 reflection=vec2(x+.0016*sin(501.*h+1.09*t+sin(15.*x-t)),.139+h*2.25);
    vec3 surface=texture(u_scene,reflection).rgb;
    glow+=sqrt(max(surface,vec3(0.)))*(.135*exp(-h*17.))*(.55+.45*sin(504.*h+1.2*t+3.*x));
  }
  vec3 world=clamp(col+glow,0.,1.);
  // Soft-screen preserves the original contrast of the particles and text.
  return front + a*world*(1.-front)*(1.-.52*max(front.r,max(front.g,front.b)));
}

  vec3 aces(vec3 x) {
    float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }
  void main() {
    vec3 scene = texture(u_scene, v_uv).rgb;
    vec3 avg4 = 0.25 * (
      texture(u_scene, v_uv + vec2(u_texelSize.x, 0.0)).rgb +
      texture(u_scene, v_uv - vec2(u_texelSize.x, 0.0)).rgb +
      texture(u_scene, v_uv + vec2(0.0, u_texelSize.y)).rgb +
      texture(u_scene, v_uv - vec2(0.0, u_texelSize.y)).rgb
    );
    vec3 sharp = max(vec3(0.0), scene + (scene - avg4) * 0.15);
    vec3 hdr = sharp
             + texture(u_bloom1, v_uv).rgb * (0.58 * u_bloomStrength)
             + texture(u_bloom2, v_uv).rgb * (0.72 * u_bloomStrength);
    vec3 mapped = aces(hdr * 1.08);
    outColor = vec4(compositeWorld(pow(mapped,vec3(1.0/2.15)),v_uv),1.0);
  }`;let Va,Na,Oa,Ya,ta,ea,Ga,Wa,Xa,qa,$a,Ha,ja,Ka,Qa,Ja;try{Va=xt(zi,Di),Na=xt(Ii,Ui),Oa=xt(Oi,Yi),Ya=xt(Gi,Wi),ta=xt(Xi,qi),ea=xt($i,Hi),Ga=xt(ji,Ki),Wa=xt(Qi,Ji),Xa=xt(ts,sr),qa=xt(Zi,sr),$a=xt(es,os),Ha=xt(as,ns),ja=xt(Zo,rs),Ka=xt(Zo,is),Qa=xt(Zo,ss),Ja=xt(Zo,ls)}catch(e){ot("WebGL2 着色器编译失败："+e.message);return}function yt(e,a){const o={};for(const n of a)o[n]=t.getUniformLocation(e,n);return o}const Tt=yt(Va,["u_vp","u_boxPos","u_boxScale","u_boxYaw","u_boxPitch","u_boxSquash","u_lidLift","u_lidTilt","u_bowKick","u_eye","u_giftRibbon","u_giftGlow","u_ribbonBot","u_ribbonTop","u_time","u_peekGlow","u_alpha"]),_e=yt(Na,["u_vp","u_center","u_size","u_camRight","u_camUp","u_color","u_coreColor","u_intensity","u_flareStrength"]),it=yt(Oa,["u_vp","u_time","u_tScatter","u_ringDrop","u_tGather","u_tForm","u_sweepY","u_treeAlpha","u_treeYaw","u_pointScale","u_isMobile","u_breathWaveY","u_breathWaveAmp","u_twinkleBoost","u_darkSil","u_midBot","u_mid","u_midTop","u_brightBot","u_bright","u_brightTop","u_ribbonBot","u_ribbon","u_ribbonTop","u_core","u_hdrScale"]),Et=yt(Ya,["u_vp","u_camRight","u_time","u_rainProg","u_retract","u_alpha","u_midBot","u_mid","u_midTop","u_ribbonBot","u_ribbon","u_ribbonTop","u_brightBot","u_bright","u_brightTop","u_core","u_hdrScale"]),tt=yt(ta,["u_vp","u_eye","u_treeYaw","u_reveal","u_widthMul","u_scale","u_occlude","u_tailFade","u_time","u_ribbonAlpha","u_ribbonBot","u_ribbon","u_ribbonTop","u_core","u_hdrScale"]),ht=yt(ea,["u_vp","u_center","u_scale","u_rot","u_eye","u_ribbon","u_bright","u_core","u_alpha","u_hdrScale"]),ve=yt(Ga,["u_vp","u_origin","u_burstAge","u_alpha","u_pointScale","u_colA","u_colB","u_colCore","u_hdrScale"]),Te=yt(Wa,["u_vp","u_time","u_alpha","u_ignite","u_mid","u_bright","u_core","u_hdrScale"]),Rt=yt(Xa,["u_vp","u_eye","u_time","u_yaw","u_reveal","u_alpha","u_pointScale","u_pulseSpeed","u_explode","u_occlude","u_fallSpeed","u_pivot","u_colA","u_colB","u_colCore","u_softness","u_hdrScale"]),ue=yt(qa,["u_vp","u_time","u_yaw","u_alpha","u_pointScale","u_colA","u_colB","u_colCore","u_softness","u_hdrScale"]),Ee=yt($a,["u_vp","u_time","u_yaw","u_alpha","u_pointScale","u_bright","u_core","u_hdrScale"]),$t=yt(Ha,["u_vp","u_eye","u_time","u_yaw","u_sweepY","u_alpha","u_beat","u_pointScale","u_bright","u_core","u_warm","u_hdrScale"]),to=yt(ja,["u_time","u_bgAlpha","u_darkSil","u_mid","u_bright","u_hdrScale"]),lr=yt(Ka,["u_scene","u_thresh"]),eo=yt(Qa,["u_tex","u_dir"]),Yt=yt(Ja,["u_scene","u_bloom1","u_bloom2","u_bloomStrength","u_texelSize","u_world","u_palette","u_tone","u_ambience","u_lowPower","u_reading","u_foot","u_gift"]),Za={classic:{id:0,label:"纯净星空",thumb:"./assets/swatch-classic.d0db40adf539.webp"},galaxy:{id:1,label:"梦幻星河",tall:"./assets/scene-galaxy-tall.f52a29c7418d.webp",wide:"./assets/scene-galaxy-wide.af63b82680ab.webp",thumb:"./assets/swatch-galaxy.72bd8740b947.webp"},forest:{id:2,label:"冬夜森林",tall:"./assets/scene-forest-tall.cb1b8e09855e.webp",wide:"./assets/scene-forest-wide.5a09ae166ef7.webp",thumb:"./assets/swatch-forest.a3c8fe5e8c92.webp"},aurora:{id:3,label:"极光雪境",tall:"./assets/scene-aurora-tall.644e9d7de094.webp",wide:"./assets/scene-aurora-wide.8dff246f3465.webp",thumb:"./assets/swatch-aurora.48fdf1909ae3.webp"}},cs=e=>typeof e=="string"&&Object.hasOwn(Za,e);let oa=(e=>cs(e)?e:"classic")($.scene);const us=(()=>{const e=t.createTexture();t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.activeTexture(t.TEXTURE0);const a=matchMedia("(prefers-reduced-motion: reduce)");let o="",n=null,i=0,l="classic",r=0,c=Promise.resolve();const s=()=>matchMedia("(orientation: portrait)").matches;function u(){const b=Za[oa][s()?"tall":"wide"]||"";if(b===n?.url)return c;const g=++i;if(n=null,!b||b===o)return l!==oa&&(r=performance.now()),l=oa,at.dataset.scene=l,c=Promise.resolve(),c;const h=new Image;return h.decoding="async",n={url:b,image:h},c=new Promise(p=>{h.onload=()=>{g===i&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,e),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,h),t.activeTexture(t.TEXTURE0),r=performance.now(),o=b,l=oa,n=null,at.dataset.scene=l),p()},h.onerror=()=>{g===i&&(n=null,l="classic",at.dataset.scene=l,typeof showToast=="function"&&showToast("场景加载失败，已暂时显示纯净星空")),p()},h.src=b}),c}const m=matchMedia("(orientation: portrait)");m.addEventListener?m.addEventListener("change",u):m.addListener(u),u();function _(v,b,g,h,p){t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,e),t.uniform1i(Yt.u_world,3);const d=a.matches||p?1:V(0,Q?240:440,g-r);t.uniform1f(Yt.u_gift,1-V(0,1.25,v)),t.uniform4f(Yt.u_ambience,Za[l].id,d,a.matches?0:b,at.width/at.height),t.uniform3fv(Yt.u_palette,w.bright),t.uniform3fv(Yt.u_tone,w.ribbon),t.uniform1f(Yt.u_lowPower,ne===2?1:0);const S=Jt.matches;t.uniform2f(Yt.u_reading,ar&&!mn?1:0,innerWidth>900?1:0);const B=h[15]+.04*h[7],T=.5-.5*(h[13]+.04*h[5])/B,y=V(4.35,7.25,v)*(1-V(.032,.112,Math.abs(T-.795)));t.uniform4f(Yt.u_foot,.5,T,y,S?1:0),t.activeTexture(t.TEXTURE0)}return{select:u,paint:_,ready:()=>c}})();function fs(){const e=[];function a(v,b,g,h){const p=b[0]-v[0],d=b[1]-v[1],S=b[2]-v[2],B=g[0]-v[0],T=g[1]-v[1],y=g[2]-v[2];let R=d*y-S*T,P=S*B-p*y,M=p*T-d*B;const A=Math.hypot(R,P,M)||1;R/=A,P/=A,M/=A,e.push(v[0],v[1],v[2],R,P,M,h,b[0],b[1],b[2],R,P,M,h,g[0],g[1],g[2],R,P,M,h)}function o(v,b,g,h,p,d,S=!1){const B=(b+h)*.5,T=[v,(h-b)*.5,g],y=T.map(P=>P-p),R=T.map((P,M)=>{const A=y[M],x=(A+P)*.5;return S?[-P,-x,-A,A,x,P]:[-P,-A,A,P]});for(let P=0;P<3;P++){const M=(P+1)%3,A=(P+2)%3;for(const x of[-1,1]){const k=R[A].map(I=>R[M].map(C=>{const E=[0,0,0];E[P]=x*T[P],E[M]=C,E[A]=I;const F=E.map((ut,It)=>Math.max(-y[It],Math.min(y[It],ut))),U=E.map((ut,It)=>ut-F[It]),rt=Math.hypot(...U),H=U.map(ut=>ut/rt);return[F[0]+H[0]*p,B+F[1]+H[1]*p,F[2]+H[2]*p,...H,d]}));for(let I=1;I<k.length;I++){const C=k[I-1],E=k[I];for(let F=1;F<C.length;F++){const U=C[F-1],rt=C[F],H=E[F],ut=E[F-1];x>0?e.push(...U,...rt,...H,...U,...H,...ut):e.push(...U,...ut,...H,...U,...H,...rt)}}}}}o(.33,-.35,.33,.33,.024,0,!0),o(.342,.305,.342,.345,.011,2),o(.385,.345,.385,.485,.018,0,!0),o(.072,-.356,.338,.326,.026,1),o(.338,-.359,.072,.328,.026,1),o(.074,.347,.394,.493,.024,1),o(.394,.349,.074,.495,.024,1);const n=Math.cos(.62),i=Math.sin(.62);function l(v,b,g){return[n*v+i*g,b,n*g-i*v]}function r(v,b,g=!1){const p=[];function d(B,T){return[B[0]-T[0],B[1]-T[1],B[2]-T[2]]}for(let B=0;B<=v;B++){const T=B/v,y=[];for(let R=0;R<=8;R++){const P=R*2/8-1,M=b(T,P),A=d(b(Math.min(1,T+.001),P),b(Math.max(0,T-.001),P)),x=d(b(T,P+.001),b(T,P-.001)),k=[A[1]*x[2]-A[2]*x[1],A[2]*x[0]-A[0]*x[2],A[0]*x[1]-A[1]*x[0]],I=Math.hypot(...k)||1,C=k.map(E=>E/I);y.push([-1,1].map(E=>[...M.map((F,U)=>F+E*.0045*C[U]),...C.map(F=>F*E),3+P*.4]))}p.push(y)}function S(B,T){a(B[0],T[0],T[1],4),a(B[0],T[1],B[1],4)}for(let B=0;B<v;B++){const T=p[B],y=p[B+1];for(let R=0;R<8;R++){for(let P=0;P<2;P++)e.push(...T[R][P],...y[R][P],...y[R+1][P],...T[R][P],...y[R+1][P],...T[R+1][P]);!g&&B===v-1&&S(y[R],y[R+1])}S(T[0],y[0]),S(T[8],y[8])}}for(const v of[-1,1])r(48,(b,g)=>{const h=Math.PI*b,p=Math.sin(h),d=Math.cos(h),S=.345*d,B=.069*d+.21*Math.cos(2*h),T=Math.hypot(S,B),y=(.029+.077*p)*g,R=.53+.26*d+v*.045,P=-y*Math.sin(R)+.017*p*(1-g*g)+.005*(1-p)*Math.cos(g*6.28),M=.027+.345*p-B/T*P,A=.576+.069*p+.105*Math.sin(2*h)+S/T*P,x=-.052*Math.sin(2*h)+y*Math.cos(R);return l(v*M,A,x)}),r(18,(b,g)=>{const h=b*(1-.15*(1-Math.abs(g))),p=(.032+.049*b)*g,d=v*(.016+.232*h+.032*Math.sin(4*h)+p*.83),S=.508+.046*(1-h)+.012*Math.sin(8*h)+.012*(1-g*g);return l(d,S,.027+.291*h-p*.55)});r(32,(v,b)=>{const g=2*Math.PI*v,h=1-.15*b*b+.04*Math.cos(5*b);return l(b*.073,.569+.071*h*Math.cos(g),.09*h*Math.sin(g))},!0);const c=l(0,.582,.123),s=Array.from({length:8},(v,b)=>{const g=b%2?.023:.059,h=b*Math.PI*.25;return l(Math.sin(h)*g,.582+Math.cos(h)*g,.092)});s.forEach((v,b)=>a(c,v,s[(b+1)%8],4));const u=new Float32Array(e),m=t.createVertexArray();t.bindVertexArray(m);const _=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,_),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),t.bindVertexArray(null),{vao:m,count:u.length/7}}function ds(){const e=new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),a=t.createVertexArray();t.bindVertexArray(a);const o=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,e,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.bindVertexArray(null),a}function cr(e){return f(.32,3.15,Math.pow(Y(e,0,1),1.48))}function ur(e){const a=Y((e-.2)/5.18,0,1);return 2.4*Math.pow(Math.max(.005,1-a*.985),.88)}function hs(){const a=Math.min(window.innerWidth,window.innerHeight)<760?1e5:2e5,o=Mt(20251225),n=new Float32Array(a*13),i=15;for(let c=0;c<a;c++){const s=c*13,u=(1-Math.pow(o(),.56))*i,m=Math.min(i-1,Math.floor(u)),_=m/(i-1),v=2.4*Math.pow(Math.max(.02,1-_*.96),.88),b=Math.round(f(13,6,_)),g=m*1.19,h=Math.floor(o()*b),p=h/b*Math.PI*2+g,d=v*(.9+.14*Math.sin(h*2.3+m)),S=.54+Math.pow(_,.94)*4.62,B=L=>Math.sin(L*Math.PI)*f(.1,.03,_),T=L=>Math.pow(L,1.32)*f(.5,.28,_),y=L=>Math.pow(Math.max(0,L-.78)/.22,2)*f(.06,.018,_),R=L=>S+B(L)-T(L)+y(L),P=o();let M,A,x,k;if(P<.22){const L=.06+.94*Math.pow(o(),.72),j=p+(o()-.5)*.028*(1.2-.5*L),lt=d*L;M=Math.cos(j)*lt,x=Math.sin(j)*lt,A=R(L)+(o()-.5)*f(.032,.014,_),k=Y(.72+.28*L,.68,1)}else if(P<.7){const L=.1+.84*Math.pow(o(),.68),j=o()<.5?-1:1,lt=f(10,5,_),Pt=Math.pow(o(),.6),Ut=.5+.5*Math.cos(L*Math.PI*2*lt),bt=f(.38,.08,_)*(.45+.75*Math.sin(L*Math.PI*.85)),xe=bt*Pt*.68,Se=j*bt*Pt*(.68+.24*Ut),Be=Math.cos(p),$e=Math.sin(p),He=Be*(d*L),Pe=$e*(d*L);M=He+Be*xe-$e*Se+(o()-.5)*.014,x=Pe+$e*xe+Be*Se+(o()-.5)*.014,A=R(L)-T(L)*.12*Pt+(o()-.42)*f(.056,.022,_)-Pt*f(.075,.042,_),k=Y(.46+.36*Pt+.18*Ut,.38,1)}else if(P<.86){const L=o()*Math.PI*2,lt=.5+.5*Math.cos((L-g)*b),Pt=.78+.24*Math.pow(lt,.75),Ut=f(.84,1.01,o()),bt=v*Pt*Ut;M=Math.cos(L)*bt,x=Math.sin(L)*bt,A=R(Y(Ut,0,1))-(1-Pt)*f(.08,.03,_)+(o()-.5)*.028,k=Y(.76+.24*lt,.7,1)}else{const L=.04+.68*Math.pow(o(),.75),j=o()*Math.PI*2,lt=v*.7*L;M=Math.cos(j)*lt,x=Math.sin(j)*lt,A=S-o()*f(.44,.3,_),k=Y(.32+.42*L,.28,.74)}const I=Y((A-.2)/5.2,0,1),C=o()<.14+.42*k?1:0;let E,F,U;if(o()<.76){E=(o()*2-1)*2.75;const L=Math.abs(E)/2.75,j=cr(L);o()<.22?F=j+Math.pow(o(),2.2)*.55:F=f(j,6.45,Math.pow(o(),.78)),U=(o()+o()-1)*f(1.05,.45,L)}else E=(o()<.5?-1:1)*f(2.55,6.2,Math.pow(o(),.85)),F=f(1.35,6.35,Math.pow(o(),.72)),U=(o()+o()-1)*2.2;const rt=Math.pow(o(),.9),H=f(2.35,.16,Math.pow(rt,.82)),ut=o()<.22;let It,de,ie;if(ut){const L=o()*Math.PI*2,j=H*.68*Math.pow(o(),.82);It=Math.cos(L)*j,ie=Math.sin(L)*j,de=f(.32,5,rt)+(o()-.5)*.3}else{const j=(c&1)*Math.PI+rt*Math.PI*5.6+(o()-.5)*f(.58,.26,rt),lt=H*(.8+.38*Math.pow(o(),1.35));It=Math.cos(j)*lt,ie=Math.sin(j)*lt,de=f(.28,5.08,rt)+(o()-.5)*.22}n[s+0]=M,n[s+1]=A,n[s+2]=x,n[s+3]=E,n[s+4]=F,n[s+5]=U,n[s+6]=It,n[s+7]=de,n[s+8]=ie,n[s+9]=I,n[s+10]=C,n[s+11]=o(),n[s+12]=k}const l=t.createVertexArray();t.bindVertexArray(l);const r=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,n,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,52,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,52,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,3,t.FLOAT,!1,52,24),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,52,36),t.bindVertexArray(null),{vao:l,count:a}}function ms(){const a=Math.min(window.innerWidth,window.innerHeight)<760?420:680,o=Mt(5052025),n=new Float32Array(a*6*9);let i=0;for(let c=0;c<a;c++){let s,u,m,_,v,b,g;if(o()<.74){s=(o()*2-1)*2.75;const p=Math.abs(s)/2.75,d=cr(p);o()<.32?(u=d+(o()-.5)*.28,b=f(.95,1.35,o()),_=f(.015,.026,o()),v=f(2.2,4.4,o()),g=Y(p*.14+o()*.18,0,.38)):(u=f(d+.15,5.75,Math.pow(o(),.82)),b=f(.55,1.05,o()),_=f(.012,.022,o()),v=f(1.6,3.8,o()),g=Y(p*.12+o()*.26,0,.38)),m=(o()+o()-1)*f(.95,.42,p)}else s=(o()<.5?-1:1)*f(2.6,6.3,Math.pow(o(),.85)),u=f(1.5,5.3,o()),m=(o()+o()-1)*1.9,_=f(.011,.018,o()),v=f(2.4,4.6,o()),b=f(.35,.72,o()),g=Y(.1+o()*.28,0,.38);const h=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]];for(let p=0;p<6;p++)n[i++]=s,n[i++]=u,n[i++]=m,n[i++]=g,n[i++]=v,n[i++]=_,n[i++]=b,n[i++]=h[p][0],n[i++]=h[p][1]}const l=t.createVertexArray();t.bindVertexArray(l);const r=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,n,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,36,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,36,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,36,28),t.bindVertexArray(null),{vao:l,count:a*6}}function fr(e,a){const o=new Float32Array((a+1)*2*8);for(let l=0;l<=a;l++){const r=l/a,c=e(r),s=e(Math.max(0,r-.004)),u=e(Math.min(1,r+.004));let m=u[0]-s[0],_=u[1]-s[1],v=u[2]-s[2];const b=Math.hypot(m,_,v)||1;m/=b,_/=b,v/=b;for(let g=0;g<2;g++){const h=(l*2+g)*8;o[h+0]=c[0],o[h+1]=c[1],o[h+2]=c[2],o[h+3]=m,o[h+4]=_,o[h+5]=v,o[h+6]=r,o[h+7]=g===0?-1:1}}const n=t.createVertexArray();t.bindVertexArray(n);const i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,32,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,32,24),t.bindVertexArray(null),{vao:n,vertexCount:(a+1)*2}}function aa(e){const a=f(.28,5.34,e),n=-.35+e*4.6*Math.PI*2,i=f(.42,ur(a)*.96+.04,V(0,.045,e));return[Math.cos(n)*i,a,Math.sin(n)*i]}function ps(){const e=fr(aa,420),a=Mt(88421),o=4400,n=new Float32Array(o*7);for(let r=0;r<o;r++){const c=a(),s=aa(c),u=r*7;n[u+0]=s[0]+(a()-.5)*.11,n[u+1]=s[1]+(a()-.5)*.095,n[u+2]=s[2]+(a()-.5)*.11,n[u+3]=c,n[u+4]=a(),n[u+5]=.5+.5*a(),n[u+6]=1+1.1*a()}const i=t.createVertexArray();t.bindVertexArray(i);const l=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,n,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,12),t.bindVertexArray(null),{vao:e.vao,vertexCount:e.vertexCount,sVao:i,sCount:o}}function tn(e){const a=f(1.05,5.4,Math.pow(e,.94))+1.665*(1-V(.028,.39,e)),n=-Math.PI*.72+e*1.85*Math.PI*2,i=V(0,.18,e),l=(2.25*Math.pow(Math.max(1-e,0),.78)+.03)*(.018+.982*i);return[Math.cos(n)*l,a,Math.sin(n)*l]}function _s(){const e=fr(tn,440),a=Mt(33190),o=2600,n=new Float32Array(o*7);for(let r=0;r<o;r++){const c=r/o,s=tn(c),u=.12,m=r*7;n[m+0]=s[0]+(a()-.5)*u,n[m+1]=s[1]+(a()-.5)*u,n[m+2]=s[2]+(a()-.5)*u,n[m+3]=c,n[m+4]=a(),n[m+5]=.45+.55*a(),n[m+6]=1+.95*a()}const i=t.createVertexArray();t.bindVertexArray(i);const l=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,n,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,12),t.bindVertexArray(null),{stripVao:e.vao,stripCount:e.vertexCount,vao:i,count:o}}function Eo(e,a,o){const n=t.createVertexArray();t.bindVertexArray(n);const i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,e,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,12),t.bindVertexArray(null),{vao:n,count:a,centerY:o}}function vs(){switch(er){case"crown":return(function(){const a=Mt(5209999),o=7200,n=new Float32Array(o*7),i=5.56,l=[[-.24,.16,.045],[0,.23,.052],[.24,.16,.045]];function r(c){const s=Math.abs(c);return s<=.125?f(.23,-.02,s/.125):s<=.24?f(-.02,.16,(s-.125)/.115):f(.16,-.17,(s-.24)/.055)}for(let c=0;c<o;c++){const s=c*7;let u=0,m=0,_=0,v=.5,b=1.4;const g=a();if(g<.18){const h=l[Math.floor(a()*3)],p=a()*Math.PI*2,d=Math.acos(2*a()-1),S=h[2]*Math.pow(a(),.45);u=h[0]+Math.sin(d)*Math.cos(p)*S,m=h[1]+.03+Math.cos(d)*S,_=Math.sin(d)*Math.sin(p)*S+.035,v=.8+.2*a(),b=1.45+.85*a()}else if(g<.42){u=f(-.275,.275,a());const h=.022*(1-u/.275*(u/.275));m=f(-.18,-.1,a())+h,_=.085*Math.cos(u/.28*1.15)*(a()<.72?1:-.6)+(a()-.5)*.045;const d=Math.abs(m-(-.14+h))>.028;v=d?.72+.28*a():.28+.48*a(),b=d?1.75:1.35}else{u=f(-.29,.29,a());const h=r(u),p=-.11+.02*(1-u/.29*(u/.29)),d=a()<.34,S=d?f(.88,1,a()):Math.pow(a(),.62);m=f(p,Math.max(p+.02,h),S),_=.085*Math.cos(u/.3*1.12)*(a()<.75?1:-.55)+(a()-.5)*.042,v=d?.76+.24*a():.2+.56*S+.16*a(),b=d?1.45+.8*a():1.15+.9*a()}n[s+0]=u+(a()-.5)*.006,n[s+1]=i+m+(a()-.5)*.006,n[s+2]=_,n[s+3]=0,n[s+4]=a(),n[s+5]=Y(v,0,1),n[s+6]=b}return Eo(n,o,i)})();case"heart":return(function(){const a=Mt(5201314),o=7500,n=new Float32Array(o*7),i=5.56,l=.0205;for(let r=0;r<o;r++){const c=r*7,s=a()*Math.PI*2,u=16*Math.pow(Math.sin(s),3),m=13*Math.cos(s)-5*Math.cos(2*s)-2*Math.cos(3*s)-Math.cos(4*s),_=a()<.36,v=_?f(.91,1,a()):Math.pow(a(),.46),b=u*l*v,g=i+m*l*v,h=.13*Math.sqrt(Math.max(.02,1-v*v*.72)),p=(a()*2-1)*h,d=_?.74+.26*a():.1+.5*v+.24*a();n[c+0]=b+(a()-.5)*.008,n[c+1]=g+(a()-.5)*.008,n[c+2]=p,n[c+3]=0,n[c+4]=a(),n[c+5]=Y(d,0,1),n[c+6]=_?1.45+.85*a():1.15+1.05*a()}return Eo(n,o,i)})();case"moon":return(function(){const a=Mt(5200815),o=7200,n=new Float32Array(o*7),i=5.6,l=.35,r=.135,c=.065,s=.258,u=-.22,m=Math.cos(u),_=Math.sin(u);let v=0,b=0;for(;v<o&&b<9e4;){b++;const g=v*7;let h=0,p=0,d=0,S=.5,B=1.5;if(a()<.82){const T=a()*Math.PI*2,y=l*Math.pow(a(),.56),R=Math.cos(T)*y,P=Math.sin(T)*y,M=Math.hypot(R-r,P-c);if(M<s)continue;const A=Math.min(l-y,M-s),x=A<.042;if(!x&&a()<.28)continue;h=R*m-P*_,p=R*_+P*m;const k=Math.sqrt(Math.max(.04,1-Math.pow(Math.max(0,1-A/.12),2)));d=(a()*2-1)*.095*k,S=x?.76+.24*a():.18+.55*(1-k*.5)+.2*a(),B=x?1.42+.82*a():1.15+.92*a()}else{const M=Math.floor(a()*4)*Math.PI*.5,A=Math.pow(a(),1.35),x=(a()-.5)*.022*(1-A),k=Math.cos(M)*.115*A-Math.sin(M)*x,I=Math.sin(M)*.115*A+Math.cos(M)*x,C=.15+k,E=.09+I;h=C*m-E*_,p=C*_+E*m,d=(a()*2-1)*.045,S=.72+.28*a(),B=1.28+.85*a()}n[g+0]=h,n[g+1]=i+p,n[g+2]=d,n[g+3]=0,n[g+4]=a(),n[g+5]=Y(S,0,1),n[g+6]=B,v++}return Eo(n,v,i)})();case"snowflake":return(function(){const a=Mt(5201225),o=7200,n=new Float32Array(o*7),i=5.6,l=[];for(let r=0;r<6;r++){const c=Math.PI*.5+r*Math.PI/3,s=Math.cos(c),u=Math.sin(c);l.push([0,0,s*.39,u*.39,1]);const m=(v,b)=>{const g=s*v,h=u*v;for(const p of[-1,1]){const d=c+p*1.0472;l.push([g,h,g+Math.cos(d)*b,h+Math.sin(d)*b,.82])}};m(.175,.15),m(.285,.105);const _=Math.PI*.5+(r+1)*Math.PI/3;l.push([s*.105,u*.105,Math.cos(_)*.105,Math.sin(_)*.105,.92])}for(let r=0;r<o;r++){const c=r*7,s=l[Math.floor(a()*l.length)],u=a(),m=f(.011,.022,a()),_=a()*Math.PI*2,v=f(s[0],s[2],u)+Math.cos(_)*m,b=f(s[1],s[3],u)+Math.sin(_)*m,g=(a()*2-1)*.055,h=Y(.42+.45*s[4]+(a()-.5)*.26,0,1);n[c+0]=v,n[c+1]=i+b,n[c+2]=g,n[c+3]=0,n[c+4]=a(),n[c+5]=h,n[c+6]=1.22+.95*a()}return Eo(n,o,i)})();case"star":return(function(){const a=Mt(5202025),o=7200,n=new Float32Array(o*7),i=5.6,l=.4,r=.165,c=[];for(let s=0;s<10;s++){const u=Math.PI*.5+s*Math.PI/5,m=(s&1)===0?l:r;c.push([Math.cos(u)*m,Math.sin(u)*m])}for(let s=0;s<o;s++){const u=s*7,m=Math.floor(a()*10),_=c[m],v=c[(m+1)%10];let b=a(),g=a();b+g>1&&(b=1-b,g=1-g);const h=a()<.38;if(h){const R=a();if(a()<.7){const P=f(.88,1,a());b=P*R,g=P*(1-R)}else b=f(.15,.96,R),g=a()*.06}const p=_[0]*b+v[0]*g,d=_[1]*b+v[1]*g,S=Y(b+g,0,1),B=.145*Math.max(.05,1-S*.92),T=(a()*2-1)*B,y=h?.76+.24*a():.14+.56*(1-S)+.22*a();n[u+0]=p+(a()-.5)*.006,n[u+1]=i+d+(a()-.5)*.006,n[u+2]=T,n[u+3]=0,n[u+4]=a(),n[u+5]=Y(y,0,1),n[u+6]=h?1.4+.85*a():1.1+.95*a()}return Eo(n,o,i)})()}}function bs(){const a=new Float32Array([-8.4,-8.4,8.4,-8.4,8.4,8.4,-8.4,-8.4,8.4,8.4,-8.4,8.4]),o=t.createVertexArray();t.bindVertexArray(o);const n=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,n),t.bufferData(t.ARRAY_BUFFER,a,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.bindVertexArray(null),o}function gs(){const e=Mt(77412),a=9e3,o=new Float32Array(a*7);for(let l=0;l<a;l++){const r=l*7,s=l%3*(Math.PI*2/3)+(e()-.5)*1.45,u=e(),m=(e()-.5)*.75;o[r+0]=s,o[r+1]=u,o[r+2]=m,o[r+3]=.95+1.05*e(),o[r+4]=e(),o[r+5]=Y(.28+.62*e(),0,1),o[r+6]=(e()-.5)*.04}const n=t.createVertexArray();t.bindVertexArray(n);const i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,16),t.bindVertexArray(null),{vao:n,count:a}}function xs(){const e=Mt(90909),a=2800,o=new Float32Array(a*7);for(let l=0;l<a;l++){const r=l*7,c=e()*Math.PI*2,s=Math.acos(2*e()-1),u=f(17,38,e()),m=e();let _;m<.7?_=f(1,1.7,e()):m<.92?_=f(1.8,2.6,e()):_=f(2.7,3.5,e()),o[r+0]=u*Math.sin(s)*Math.cos(c),o[r+1]=u*Math.cos(s)+2.5,o[r+2]=u*Math.sin(s)*Math.sin(c),o[r+3]=0,o[r+4]=e(),o[r+5]=m>.92?.9:.38+.62*e(),o[r+6]=_}const n=t.createVertexArray();t.bindVertexArray(n);const i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,12),t.bindVertexArray(null),{vao:n,count:a}}function ys(){const e=Mt(122502),a=450,o=new Float32Array(a*7);for(let l=0;l<a;l++){const r=l*7;o[r+0]=(e()*2-1)*7.5,o[r+1]=e()*8.5,o[r+2]=(e()*2-1)*7.5,o[r+3]=0,o[r+4]=e(),o[r+5]=.45+.55*e(),o[r+6]=f(1.1,2.1,e())}const n=t.createVertexArray();t.bindVertexArray(n);const i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,12),t.bindVertexArray(null),{vao:n,count:a}}function ws(){const e=[],c=[0,.34,0],s=[0,-.62,0];function u(h,p,d){const S=p[0]-h[0],B=p[1]-h[1],T=p[2]-h[2],y=d[0]-h[0],R=d[1]-h[1],P=d[2]-h[2];let M=B*P-T*R,A=T*y-S*P,x=S*R-B*y;const k=(h[0]+p[0]+d[0])/3,I=(h[1]+p[1]+d[1])/3,C=(h[2]+p[2]+d[2])/3;let E=p,F=d;M*k+A*I+x*C<0&&(M=-M,A=-A,x=-x,E=d,F=p);const U=Math.hypot(M,A,x)||1;M/=U,A/=U,x/=U,e.push(h[0],h[1],h[2],M,A,x,E[0],E[1],E[2],M,A,x,F[0],F[1],F[2],M,A,x)}const m=[],_=[];for(let h=0;h<8;h++){const p=h/8*Math.PI*2,d=(h+.5)/8*Math.PI*2;m.push([Math.cos(p)*.34,.34,Math.sin(p)*.34]),_.push([Math.cos(d)*.62,.08,Math.sin(d)*.62])}for(let h=0;h<8;h++){const p=(h+1)%8;u(c,m[p],m[h]),u(m[h],_[h],m[p]),u(m[p],_[h],_[p]),u(_[h],s,_[p])}const v=new Float32Array(e),b=t.createVertexArray();t.bindVertexArray(b);const g=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,g),t.bufferData(t.ARRAY_BUFFER,v,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,24,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,24,12),t.bindVertexArray(null),{vao:b,count:v.length/6}}function As(){const e=Mt(202612),a=280,o=new Float32Array(a*7);for(let l=0;l<a;l++){const r=l*7,c=e()*Math.PI*2,s=.25+1.55*Math.pow(e(),.72),u=1.65+2.55*e();o[r+0]=Math.cos(c)*s,o[r+1]=u,o[r+2]=Math.sin(c)*s,o[r+3]=e(),o[r+4]=.55+.45*e(),o[r+5]=1.15+1.45*e(),o[r+6]=e()}const n=t.createVertexArray();t.bindVertexArray(n);const i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,12),t.bindVertexArray(null),{vao:n,count:a}}const Ms=`#version 300 es
  precision highp float;
  uniform mat4 u_vp;
  uniform vec3 u_center;
  uniform float u_radius, u_time, u_segments, u_gather;
  uniform vec2 u_view;
  uniform float u_pixel;
  out float v_edge, v_light, v_warmth, v_star;

  vec3 hash(float i) {
    vec3 p = fract((i + 7.0) * vec3(.1031, .11369, .13787));
    p += dot(p, p.yzx + 33.33);
    return fract((p.xxy + p.yzz) * p.zyx);
  }
  void main() {
    const float TAU = 6.2831853;
    int id = gl_VertexID;
    bool line = u_segments > 0.0;
    bool other = line ? gl_InstanceID == 1 : id % 2 == 1;
    bool base = !line && id > 1 && id % 7 == 0;
    bool head = !line && id < 2;
    vec3 rnd = hash(float(id));
    float phase = other ? 3.22 - TAU * u_time / 7.6 : .13 + TAU * u_time / 5.4;
    // Concentrate one third of the points into a loose comet trail.
    float lag = head ? 0.0 : rnd.x * ((id % 3 == 0) ? 1.3 : TAU);
    if (line) lag = float(id / 2) * TAU / u_segments;
    float a = phase + (other ? lag : -lag);
    float s = sin(a), c = cos(a);
    vec3 right = other ? vec3(.977,-.211,0) : vec3(.966,.258,0);
    vec3 front = other ? vec3(-.039,-.181,.982) : vec3(.051,-.19,.980);
    float span = other ? .865 : 1.;
    vec3 p = (c * right + s * front) * span;
    p.y += other ? .087 : -.008;
    float tail = exp(-lag * 2.3);
    float fore = .79 + .21 * s;
    float pulse = .5 + .5 * sin(u_time * (1.9 + rnd.z * 2.1) + rnd.x * 46.0);
    v_edge = 0.0;
    v_star = 0.0;
    if (line) {
      v_edge = id % 2 == 0 ? -1.0 : 1.0;
      v_warmth = other ? .72 + .19 * tail : .062 + .29 * tail;
      v_light = fore * (other ? .066 + .34 * tail : .092 + .48 * tail);
    } else if (head) {
      v_star = 1.0;
      v_warmth = other ? .92 : .37;
      v_light = (other ? 1.22 : 1.55) * (.87 + .25 * pulse);
      gl_PointSize = u_pixel * (other ? 25.0 : 32.0);
    } else {
      float spread = mix(other ? .114 : .13, .034, tail);
      p *= 1.0 + (rnd.z - .5) * spread;
      p.y += (rnd.y - .5) * spread * (.23 + .8 * rnd.z * rnd.z);
      if (base) {
        float b = rnd.x * TAU + .22 * u_time;
        float r = (.47 + .26 * rnd.y) * (1.0 + .033 * sin(u_time * 2.0));
        p = vec3(r * cos(b), -.365 + .03 * (rnd.z - .5) - .07 * sin(b), r * sin(b));
      }
      v_light = (.061 + .24 * pulse * pulse + .19 * tail) * fore * (base ? .52 : other ? .77 : 1.);
      v_warmth = other ? .6+.34*rnd.y : .025+.38*rnd.y;
      gl_PointSize = u_pixel * (1.6 + 2.6 * rnd.z + tail);
      if (!base && rnd.z > .973) {
        v_star = 1.0;
        gl_PointSize = u_pixel * (7.0 + 7.0 * pulse);
        v_light *= 1.65;
      }
    }
    // Lift the lower arcs before their radius shrinks below the lid width.
    p.y *= 1. - .72 * u_gather;
    vec4 clip = u_vp * vec4(u_center + p * u_radius, 1.0);
    if (line) {
      // Extrude along the projected normal to keep the filament fine at the ends.
      vec3 delta = c * front - s * right;
      delta.y *= 1. - .72 * u_gather;
      vec4 d = u_vp * vec4(delta, 0.0);
      vec2 tangent = (d.xy * clip.w - clip.xy * d.w) * u_view;
      vec2 n = normalize(vec2(-tangent.y, tangent.x));
      clip.xy += n * v_edge * (2.55 + 1.7 * tail) * u_pixel * clip.w / u_view;
    }
    gl_Position = clip;
  }`,Ts=`#version 300 es
  precision highp float;
  uniform vec3 u_color;
  uniform float u_alpha, u_segments;
  in float v_edge, v_light, v_warmth, v_star;
  out vec4 outColor;
  void main() {
    float light;
    if (u_segments > 0.0) {
      light = exp(-v_edge * v_edge * 9.0);
    } else {
      vec2 q = abs(gl_PointCoord * 2.0 - 1.0);
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      light = exp(-r2 * 5.4);
      if (v_star > .5) {
        vec2 p = q * vec2(1.28, .92);
        float star = max(p.x, p.y) + 7.5 * min(p.x, p.y);
        light = 1.85 * (1.0 - smoothstep(.19, .60, star))
              + .68 * exp(-r2 * 64.0) + .14 * light;
      }
    }
    vec3 tint = mix(u_color * u_color, vec3(1.0, .86, .61), v_warmth);
    outColor = vec4(tint, 1.0) * (light * v_light * u_alpha);
  }`,na=matchMedia("(prefers-reduced-motion: reduce)");let en=0,on;try{on=xt(Ms,Ts)}catch(e){ot("WebGL2 着色器编译失败："+e.message);return}const oe=yt(on,["u_vp","u_center","u_radius","u_time","u_segments","u_view","u_pixel","u_color","u_alpha","u_gather"]),dr=fs(),ra=ws(),hr=As(),mr=ds(),Es=bs(),pr=hs(),_r=ms(),ia=ps(),sa=_s(),Rs=vs();function Ss(){const e=Mt(122599),a=26,o=new Float32Array(a*7);for(let l=0;l<a;l++){const r=l*7;let c,s,u;l<8?(c=f(3.8,6.8,e()),s=f(3.2,4.6,e()),u=f(.16,.24,e())):l<18?(c=f(-1.8,3.2,e()),s=f(2.2,3.4,e()),u=f(.18,.28,e())):(c=f(-8.5,-2.2,e()),s=f(1.6,2.5,e()),u=f(.18,.26,e())),o[r+0]=(e()*2-1)*7.8,o[r+1]=e()*9,o[r+2]=c,o[r+3]=e(),o[r+4]=s,o[r+5]=u,o[r+6]=e()}const n=t.createVertexArray();t.bindVertexArray(n);const i=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,i),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,12),t.bindVertexArray(null),{vao:n,count:a}}function Bs(){const e=Mt(241225),a=15,o=[];for(let r=0;r<14;r++){const c=r/(a-1),s=2.4*Math.pow(Math.max(.02,1-c*.96),.88),u=Math.round(f(13,6,c)),m=r*1.19,_=r<=4?5:r<=9?4:3,v=u/_,b=.54+Math.pow(c,.94)*4.62,g=S=>Math.sin(S*Math.PI)*f(.1,.03,c),h=S=>Math.pow(S,1.32)*f(.5,.28,c),p=S=>Math.pow(Math.max(0,S-.78)/.22,2)*f(.06,.018,c),d=S=>b+g(S)-h(S)+p(S);for(let S=0;S<_;S++){const B=Math.floor((S+.5)*v+e()*.55)%u,T=B/u*Math.PI*2+m+(e()-.5)*.05,y=s*(.9+.14*Math.sin(B*2.3+r)),R=f(.86,1,e()),P=y*R,M=Math.cos(T)*P,A=Math.sin(T)*P,x=d(R)-f(.048,.026,c),I=(S+r)%2===0?f(.62,.92,e()):f(.08,.38,e());o.push(M,x,A,e(),f(1.45,2.05,1-c*.35),I,c)}}const n=new Float32Array(o),i=t.createVertexArray();t.bindVertexArray(i);const l=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,n,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,12),t.bindVertexArray(null),{vao:i,count:o.length/7}}const vr=gs(),br=xs(),gr=ys(),xr=Ss(),yr=Bs(),an=t.createVertexArray();function Ps(e,a){const o=t.createTexture();t.bindTexture(t.TEXTURE_2D,o),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const n=Ze?t.RGBA16F:t.RGBA8,i=Ze?t.HALF_FLOAT:t.UNSIGNED_BYTE;return t.texImage2D(t.TEXTURE_2D,0,n,e,a,0,t.RGBA,i,null),o}function Ro(e,a,o){const n=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,n);const i=Ps(e,a);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0);let l=null;o&&(l=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,l),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e,a),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,l));const r=t.checkFramebufferStatus(t.FRAMEBUFFER);if(t.bindFramebuffer(t.FRAMEBUFFER,null),r!==t.FRAMEBUFFER_COMPLETE)throw new Error("FBO incomplete: 0x"+r.toString(16));return{fbo:n,tex:i,rbo:l,w:e,h:a}}function Fs(e,a){try{const o=t.getParameter(t.MAX_SAMPLES)||0,n=Math.min(4,o);if(n<2)return null;const i=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,i);const l=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,l);const r=Ze?t.RGBA16F:t.RGBA8;t.renderbufferStorageMultisample(t.RENDERBUFFER,n,r,e,a),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,l);const c=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,c),t.renderbufferStorageMultisample(t.RENDERBUFFER,n,t.DEPTH_COMPONENT24,e,a),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,c);const s=t.checkFramebufferStatus(t.FRAMEBUFFER);return t.bindFramebuffer(t.FRAMEBUFFER,null),s!==t.FRAMEBUFFER_COMPLETE?(t.deleteRenderbuffer(l),t.deleteRenderbuffer(c),t.deleteFramebuffer(i),null):{fbo:i,cRbo:l,dRbo:c,w:e,h:a}}catch{return t.bindFramebuffer(t.FRAMEBUFFER,null),null}}function oo(e){e&&(e.tex&&t.deleteTexture(e.tex),e.rbo&&t.deleteRenderbuffer(e.rbo),e.cRbo&&t.deleteRenderbuffer(e.cRbo),e.dRbo&&t.deleteRenderbuffer(e.dRbo),e.fbo&&t.deleteFramebuffer(e.fbo))}const So=document.getElementById("textFx"),N=So.getContext("2d");let Bo=1,St=1,Ht=1,ao=!0,no=null,Ue=null,Nt=null,ro=null,jt=null,io=null,ae=1,Gt=1,Po=1,ne=0,nn=!1,Fo=0,Re=0;function ks(e,a){if(!nn||a){Fo=Re=0,ne&&(ne=0,rn());return}if(ne===2)return;const o=e-Fo;if(Fo=e,o<=0||o>500){Re=0;return}Re=o>38?Re+Math.min(o,100):Math.max(0,Re-2*o),Re>=(ne?3e3:1800)&&(ne++,Fo=Re=0,rn())}function wr(){Po=Math.min(Math.max(window.devicePixelRatio||1,1.5),2);const e=at.getBoundingClientRect(),a=Math.max(1,Math.round(e.width)||window.innerWidth),o=Math.max(1,Math.round(e.height)||window.innerHeight);at.width=Math.max(2,Math.round(a*Po)),at.height=Math.max(2,Math.round(o*Po)),nn=Math.min(a,o)<760&&navigator.maxTouchPoints>0,Fo=Re=0,nn||(ne=0),Bo=Math.min(window.devicePixelRatio||1,2),St=a,Ht=o,So.width=Math.max(2,Math.round(a*Bo)),So.height=Math.max(2,Math.round(o*Bo)),ao=!0,rn()}function rn(){const e=ne===0?1:ne===1?.83:.68,a=Math.max(2,Math.round(at.width*e)),o=Math.max(2,Math.round(at.height*e));if(Ue&&a===ae&&o===Gt)return;ae=a,Gt=o,oo(no),oo(Ue),oo(Nt),oo(ro),oo(jt),oo(io);const n=Math.max(2,ae>>1),i=Math.max(2,Gt>>1),l=Math.max(2,ae>>2),r=Math.max(2,Gt>>2);Ue=Ro(ae,Gt,!0),no=Fs(ae,Gt),Nt=Ro(n,i,!1),ro=Ro(n,i,!1),jt=Ro(l,r,!1),io=Ro(l,r,!1)}try{wr()}catch(e){ot("帧缓冲初始化失败："+e.message);return}window.addEventListener("resize",wr);const Cs=document.getElementById("codeLines"),Ar=document.getElementById("greetingPanel"),Kt=document.getElementById("titleScript"),sn=document.getElementById("toLine"),Ls=document.getElementById("poemLines"),la=document.getElementById("sigLine");function Mr(){const e=De;let a,o;if(e.codeColors&&e.codeColors.length)a=`tree = Pine(color=[${e.codeColors.map(i=>`"${i}"`).join(",")}])`,o=[["tok-id","tree"],["tok-op"," = "],["tok-fn","Pine"],["tok-op","("],["tok-id","color"],["tok-op","=["]],e.codeColors.forEach((i,l)=>{l>0&&o.push(["tok-op",","]),o.push(["tok-str",`"${i}"`])}),o.push(["tok-op","])"]);else{const n=e.codeName;a=`tree = Pine(color="${n}")`,o=[["tok-id","tree"],["tok-op"," = "],["tok-fn","Pine"],["tok-op","("],["tok-id","color"],["tok-op","="],["tok-str",`"${n}"`],["tok-op",")"]]}return[{n:"1",text:"# Christmas Eve",start:0,end:.38,jump:0,runEnd:.45,tokens:[["tok-cm","# Christmas Eve"]]},{n:"2",text:a,start:.38,end:.78,jump:.4,runEnd:.8,tokens:o},{n:"3",text:"",start:.78,end:.8,jump:null,runEnd:.8,tokens:[]},{n:"4",text:"light = gift.open()",start:.8,end:1.18,jump:.75,runEnd:1.38,tokens:[["tok-id","light"],["tok-op"," = "],["tok-id","gift"],["tok-op","."],["tok-fn","open"],["tok-op","()"]]},{n:"5",text:"await light.spiral()",start:1.18,end:1.65,jump:1.55,runEnd:2.85,tokens:[["tok-kw","await "],["tok-id","light"],["tok-op","."],["tok-fn","spiral"],["tok-op","()"]]},{n:"6",text:"dust = light.scatter()",start:2.8,end:3.4,jump:3.05,runEnd:4,tokens:[["tok-id","dust"],["tok-op"," = "],["tok-id","light"],["tok-op","."],["tok-fn","scatter"],["tok-op","()"]]},{n:"7",text:"await dust.gather()",start:4.05,end:4.55,jump:4.25,runEnd:4.6,tokens:[["tok-kw","await "],["tok-id","dust"],["tok-op","."],["tok-fn","gather"],["tok-op","()"]]},{n:"8",text:"",start:5.05,end:5.07,jump:null,runEnd:5.07,tokens:[]},{n:"9",text:"tree.form_from(dust)",start:5.1,end:5.65,jump:5.85,runEnd:7.25,tokens:[["tok-id","tree"],["tok-op","."],["tok-fn","form_from"],["tok-op","("],["tok-id","dust"],["tok-op",")"]]},{n:"10",text:"",start:7.05,end:7.07,jump:null,runEnd:7.07,tokens:[]},{n:"11",text:"await tree.wrap(ribbon)",start:7.1,end:7.75,jump:7.75,runEnd:9.45,tokens:[["tok-kw","await "],["tok-id","tree"],["tok-op","."],["tok-fn","wrap"],["tok-op","("],["tok-id","ribbon"],["tok-op",")"]]},{n:"12",text:`tree.top = ${tr.codeFn}(dust)`,start:9.4,end:10,jump:9.6,runEnd:10.3,tokens:[["tok-id","tree"],["tok-op","."],["tok-id","top"],["tok-op"," = "],["tok-fn",tr.codeFn],["tok-op","("],["tok-id","dust"],["tok-op",")"]]},{n:"13",text:'write("Merry Christmas")',start:10.4,end:11.2,jump:10.45,runEnd:15.25,tokens:[["tok-fn","write"],["tok-op","("],["tok-str",'"Merry Christmas"'],["tok-op",")"]]}]}function zs(e,a,o){e.textContent="";let n=o;for(const[i,l]of a){if(n<=0)break;const r=Math.min(n,l.length),c=document.createElement("span");c.className=i,c.textContent=l.slice(0,r),e.appendChild(c),n-=r}}const Tr=[];for(let e=0;e<13;e++){const a=document.createElement("div");a.className="code-line";const o=document.createElement("span");o.className="code-ln";const n=document.createElement("span");n.className="code-txt";const i=document.createElement("span");i.className="code-caret",i.style.display="none",a.append(o,n,i),a.addEventListener("click",()=>{const l=Mr()[e];l&&l.jump!==null&&(Q=!1,document.body.classList.add("opened"),Le(!0),Ot=l.jump,qt=we,Ne=l.jump,Ft=Math.max(0,l.jump-5)*.14,bn(!1),Co="",Lo="",Ko())}),Cs.appendChild(a),Tr.push({row:a,ln:o,txt:n,caret:i})}const Ve=[];function ln(e){for(;Ve.length<e;){const a=document.createElement("div");a.className="poem-line",Ls.appendChild(a),Ve.push(a)}for(;Ve.length>e;){const a=Ve.pop();a&&a.remove()}}function Ds(){return["把冬夜的星光，",`折成一棵${De.poemAdj}的树。`,"愿你的心愿慢慢实现，","愿你的日子温暖明亮。","圣诞快乐，往后年年。"]}function ko(){if(Ia&&Ia.trim().length>0){const e=Ia.replace(/\r\n?/g,`
`).split(`
`).map(a=>a.trim()).filter(a=>a.length>0).slice(0,6);if(e.length>0)return e}return Ds()}ln(ko().length);let Co="",Lo="";const Qt=[];let cn=!1,zo=0,un=0,fn=0,dn=0,so=-1,ca=0,Do=0;const Io=[],hn=document.createElement("canvas"),Is=hn.getContext("2d",{willReadFrequently:!0});document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{ao=!0});const Jt=matchMedia("(max-width:900px) and (max-aspect-ratio:85/100)"),ua=()=>Jt.matches?11.78:10.4,Er=document.getElementById("codePanel");let mn=!1;const Uo=document.createElement("div");Uo.id="mobileRecipient",document.getElementById("titleWrap").after(Uo);let Rr,Sr;function Us(e){if(!Jt.matches)return;if(Rr!==Me){Rr=Me;const n="To: "+(Me.trim().replace(/^(?:(?:to\s*[:：]|致(?:\s*[:：]|\s+))\s*)+/i,"")||"特别的你");Uo.textContent=n;const i=Array.from(n).reduce((l,r)=>l+(/[ -~]/.test(r)?.62:1.07),0);Uo.style.setProperty("--name-width",String(i))}const a=V(1.22,1.72,e-ua());a!==Sr&&(Uo.style.opacity=String(a),Sr=a)}function Vs(e){if(!e||e.querySelector(".letter-rim"))return;const a="http://www.w3.org/2000/svg",o=document.createElementNS(a,"svg");o.setAttribute("class","letter-rim"),o.setAttribute("aria-hidden","true"),o.setAttribute("focusable","false");for(const[i,l]of[[29,.13],[22,.19],[15,.31],[8,.51],[3,.89]]){const r=document.createElementNS(a,"rect");r.setAttribute("width","100%"),r.setAttribute("height","100%"),r.setAttribute("rx","14.5"),r.setAttribute("pathLength","100"),r.setAttribute("stroke-dasharray",`0 ${100-i} ${i} 0`),r.setAttribute("opacity",l),o.append(r)}e.append(o);const n=()=>{const i=(e.offsetHeight-1)/2;if(i>0)for(const l of o.children)l.setAttribute("rx",i)};window.ResizeObserver?new ResizeObserver(n).observe(e):n()}Vs(document.getElementById("btnMobileWishCard"));function Ns(){if(ao=!1,Io.length=0,!Kt||!sn||!la)return;const e=Mt(20251225),a=28,o=18,n=window.innerWidth<=900,i=ko();ln(i.length);const l=i.reduce((s,u)=>s+u.length,0)||1;let r=0;const c=[{el:Kt,text:"Merry Christmas",t0:ua(),dur:1.3,step:2,keep:.82,szMin:.8,szMax:1.45,isBody:!1}];if(!n){Me.length>0&&c.push({el:sn,text:Me,t0:11.75,dur:.65,step:3,keep:.48,szMin:.72,szMax:1.18,isBody:!0,isSig:!1});for(let s=0;s<i.length;s++){const u=i[s],m=12.45+r/l*2.6,_=u.length/l*2.6;Ve[s]&&c.push({el:Ve[s],text:u,t0:m,dur:_,step:3,keep:.48,szMin:.72,szMax:1.18,isBody:!0,isSig:!1}),r+=u.length}}To.length>0&&c.push({el:la,text:To,t0:n?11.85:15.2,dur:n?.55:.5,step:2,keep:.68,szMin:.62,szMax:1.08,isBody:!1,isSig:!0});for(let s=0;s<c.length;s++){const u=c[s],m=u.el.getBoundingClientRect();if(m.width<=1||m.height<=1)continue;const _=getComputedStyle(u.el),v=Math.ceil(m.width+a*2),b=Math.ceil(m.height+o*2);if(v<=2||b<=2)continue;hn.width=v,hn.height=b;const g=Is;g.clearRect(0,0,v,b),g.font=`${_.fontWeight} ${_.fontSize} ${_.fontFamily}`,"letterSpacing"in g&&_.letterSpacing&&_.letterSpacing!=="normal"&&(g.letterSpacing=_.letterSpacing),g.fillStyle="#ffffff",g.textBaseline="middle";const h=_.textAlign==="center";g.textAlign=h?"center":"left";const p=h?v*.5:a;g.fillText(u.text,p,b*.5);const d=g.getImageData(0,0,v,b).data;let S=v,B=0;for(let y=0;y<b;y+=u.step)for(let R=0;R<v;R+=u.step)d[(y*v+R)*4+3]>36&&(R<S&&(S=R),R>B&&(B=R));const T=Math.max(8,B-S);for(let y=0;y<b;y+=u.step)for(let R=0;R<v;R+=u.step){if(d[(y*v+R)*4+3]<=36||e()>u.keep)continue;const M=Y((R-S)/T,0,1),A=u.isSig?.44:u.isBody?.35:.95,x=(e()-.5)*A,k=(e()-.5)*A,I=m.left-a+R+x,C=m.top-o+y+k,E=-26-e()*54,F=(e()-.5)*34,U=u.t0+M*u.dur+(e()-.5)*.09,rt=e(),H=rt<.64?0:rt<.92?1:2;Io.push({tx:I,ty:C,ox:E,oy:F,revT:U,ph:e()*Math.PI*2,sz:f(u.szMin,u.szMax,e()),tier:H,isBody:u.isBody,isSig:!!u.isSig})}}}function Os(e,a,o){let n=!1;for(let i=0,l=o.length-1;i<o.length;l=i++){const r=o[i][0],c=o[i][1],s=o[l][0],u=o[l][1];c>a!=u>a&&e<(s-r)*(a-c)/(u-c||1e-6)+r&&(n=!n)}return n}function Ys(){const e=[[-.64,-.35],[-.48,-.26],[-.24,-.17],[.08,-.15],[.24,-.26],[.34,-.5],[.3,-.63],[.41,-.57],[.52,-.53],[.66,-.43],[.62,-.37],[.5,-.39],[.41,-.24],[.32,-.02],[.22,.14],[-.08,.08],[-.38,.03],[-.5,-.14]],a=[[[.4,-.57],[.35,-.77],[.24,-.98],[.1,-1.21]],[[.36,-.74],[.47,-.86]],[[.27,-.94],[.39,-1.07]],[[.19,-1.07],[.27,-1.24]],[[.46,-.56],[.45,-.75],[.37,-.96],[.26,-1.17]],[[.44,-.75],[.56,-.84]],[[.39,-.92],[.5,-1.03]]],o=Mt(771225),n=[];let i=0;for(;n.length<380&&i<6e3;){i++;const r=f(-.65,.68,o()),c=f(-.64,.16,o());if(Os(r,c,e)){const s=o();n.push({x:r,y:c,ph:o()*Math.PI*2,sz:f(.85,1.75,o()),tier:s<.55?0:s<.88?1:2})}}function l(r,c,s,u){for(let m=0;m<r.length-1;m++){const _=r[m],v=r[m+1];for(let b=0;b<c;b++){const g=b/c+(o()-.5)/c,h=Y(g,0,1);n.push({x:f(_[0],v[0],h)+(o()-.5)*s,y:f(_[1],v[1],h)+(o()-.5)*s,ph:o()*Math.PI*2,sz:f(.95,1.85,o()),tier:o()<u?2:1})}}}l(e.concat([e[0]]),9,.018,.25);for(let r=0;r<a.length;r++)l(a[r],7,.014,.35);return{bodyPoly:e,antlerPaths:a,dots:n}}const fa=Ys();function Br(e,a){const o=Math.sin(e)*a,n=Math.cos(e)*a;return[[[.25,.08],[.51+o*.05,.12-o*.04],[.43+o*.06,.35-o*.03]],[[.18,.1],[.4-n*.05,.22+n*.03],[.27-n*.06,.42+n*.03]],[[-.41,-.07],[-.62-o*.04,.18+o*.03],[-.82-o*.06,.36+o*.04]],[[-.35,-.02],[-.52+n*.04,.24-n*.03],[-.7+n*.06,.45-n*.04]]]}function pn(e,a){const o=St/Math.max(1,Ht),n=St<=900||o<.85,i=Kt?Kt.getBoundingClientRect():null,l=Jt.matches,r=l?Y(Math.min(St*.072,Ht*.038),20,38):n?Y(Math.min(St,Ht)*.084,30,42):Y(St*.054,54,76);let c,s;if(l)c=Math.min(St-r*1.08,(i?.right||St*.8)+r*.96),s=Math.max(r*1.54,(i?.top||Ht*.105)-r*.34);else if(n){const P=i&&i.width>10?Math.max(St*.85,i.right-r*.15):St*.86;c=Y(P,St*.78,St-r*.88);const M=i&&i.height>10?i.top-r*.86:Ht*.78;s=Y(M,Ht*.74,Ht-130)}else c=i&&i.width>10?Y(i.left+i.width*.58,100,St-r*1.15):St*.84,s=i&&i.height>10?Math.max(r*1.38,i.top-r*.82):Ht*.19;const u=l?9:7.75,_=Y((e-u)/4.35,0,1),v=ce(_),b=-r*1.45,g=Ht*(l?.31:n?.64:.43),h=-Math.sin(_*Math.PI)*(n?28:54)-Math.abs(Math.sin(_*Math.PI*2))*(_<.99?(1-_)*26:0),p=_>=1?Math.sin(a*1.85)*4.2:0,d=_>=1?Math.cos(a*1.15)*2.6:0,S=f(b,c,v)+d,B=f(g,s,v)+h*(l?.45*(1-v):1)+p,T=(1-v)*(-.12+Math.cos(_*Math.PI*4)*.07)+v*(-.1+Math.sin(a*1.85)*.025),y=f(1,.18,V(.72,1,_)),R=(e-u)*4.2;return{x:S,y:B,scale:r,rot:T,u:_,gallopAmp:y,stridePhase:R}}function Gs(e,a,o){for(let p=Qt.length-1;p>=0;p--){const d=Qt[p];if(d.age+=a,d.age>=d.life){Qt.splice(p,1);continue}if(d.converge>0){const S=1-Math.exp(-a*d.converge);d.x+=(d.tx-d.x)*S,d.y+=(d.ty-d.y)*S}else d.x+=d.vx*a,d.y+=d.vy*a,d.vx*=Math.exp(-a*1.4),d.vy*=Math.exp(-a*1.1)}if(ao&&Ns(),!(!Q&&(e>=7.73||Qt.length>0))){cn&&(N.setTransform(1,0,0,1,0,0),N.clearRect(0,0,So.width,So.height),cn=!1);return}cn=!0,N.setTransform(Bo,0,0,Bo,0,0),N.clearRect(0,0,St,Ht),N.globalCompositeOperation="lighter";const i=w.ribbon,l=w.bright,r=w.core,c=Math.round(i[0]*255),s=Math.round(i[1]*255),u=Math.round(i[2]*255),m=Math.round(l[0]*255),_=Math.round(l[1]*255),v=Math.round(l[2]*255),b=Math.round(r[0]*255),g=Math.round(r[1]*255),h=Math.round(r[2]*255);if(e>=10.3&&Io.length>0)for(let p=0;p<Io.length;p++){const d=Io[p],S=e-d.revT;if(S<0)continue;let B=d.tx,T=d.ty,y=1,R=0;if(S<.56){const k=1-Math.pow(1-S/.56,3);B=d.tx+d.ox*(1-k),T=d.ty+d.oy*(1-k),y=V(0,.22,S),R=Math.sin(S/.56*Math.PI)*.65}const P=.62+.38*Math.sin(o*4.2+d.ph),M=d.isBody&&S>=.56?.54:d.isSig&&S>=.56?.84:1,A=Y((y*P+R*.38)*M,0,1.15);if(A<=.02)continue;const x=d.sz*(1+R*.45);if(d.tier===0)N.fillStyle=`rgba(${m},${_},${v},${(A*.88).toFixed(2)})`,N.fillRect(B-x*.5,T-x*.5,x,x);else if(d.tier===1)N.fillStyle=`rgba(${b},${g},${h},${(A*.95).toFixed(2)})`,N.fillRect(B-x*.55,T-x*.55,x*1.1,x*1.1);else if(N.fillStyle=`rgba(${b},${g},${h},${Math.min(1,A*1).toFixed(2)})`,N.fillRect(B-x*.65,T-x*.65,x*1.3,x*1.3),P>.8||R>.25){const k=x*2.5;N.strokeStyle=`rgba(${m},${_},${v},${(A*.45).toFixed(2)})`,N.lineWidth=.8,N.beginPath(),N.moveTo(B-k,T),N.lineTo(B+k,T),N.moveTo(B,T-k),N.lineTo(B,T+k),N.stroke()}}if(e>=7.73){const p=pn(e,o),d=Jt.matches?.84*V(9,9.35,e):V(7.73,8,e),S=Math.cos(p.rot),B=Math.sin(p.rot),T=(I,C,E=p)=>{const F=Math.cos(E.rot),U=Math.sin(E.rot);return[E.x+(I*F-C*U)*E.scale,E.y+(I*U+C*F)*E.scale]},y=Br(p.stridePhase,p.gallopAmp),R=[[-.64,-.35,0,4.5],[-.49,-.18,1.3,6.2],[y[2][2][0],y[2][2][1],2.5,5.4],[y[3][2][0],y[3][2][1],3.7,7]],P=f(1.55,.55,V(.75,1,p.u)),M=30;for(let I=0;I<R.length;I++){const C=R[I],E=[];for(let F=0;F<=M;F++){const U=F/M,rt=Math.max(8.35,e-U*P),H=pn(rt,o-U*P),ut=Br(H.stridePhase,H.gallopAmp),It=I===2?ut[2][2][0]:I===3?ut[3][2][0]:C[0],de=I===2?ut[2][2][1]:I===3?ut[3][2][1]:C[1],ie=T(It,de,H),L=Math.sin(U*8.2-o*3.8+C[2])*C[3]*2.1*Math.sin(U*Math.PI*.85)+Math.sin(U*3.1+C[2]*.7)*6.5*U,j=Math.pow(U,1.45)*f(16,9,V(.75,1,p.u)),lt=St<=900||St/Math.max(1,Ht)<.85,Pt=p.u>=1?-U*p.scale*((lt?.78:1.28)+I*(lt?.14:.25))*(1-U*.14):-U*24*(1-p.u),Ut=(p.u>=1?U*10+L*.85:L)+j;E.push([ie[0]+Pt,ie[1]+Ut])}for(let F=0;F<M;F++){const U=Math.pow(1-F/M,1.45)*d;U<=.02||(N.strokeStyle=`rgba(${c},${s},${u},${(U*.34).toFixed(3)})`,N.lineWidth=f(3.4,.8,F/M),N.beginPath(),N.moveTo(E[F][0],E[F][1]),N.lineTo(E[F+1][0],E[F+1][1]),N.stroke(),N.strokeStyle=`rgba(${b},${g},${h},${(U*.72).toFixed(3)})`,N.lineWidth=f(1.35,.4,F/M),N.beginPath(),N.moveTo(E[F][0],E[F][1]),N.lineTo(E[F+1][0],E[F+1][1]),N.stroke())}}N.lineCap="round",N.lineJoin="round";const A=(I,C)=>{N.beginPath();const E=T(I[0][0],I[0][1]);N.moveTo(E[0],E[1]);for(let F=1;F<I.length;F++){const U=T(I[F][0],I[F][1]);N.lineTo(U[0],U[1])}C&&N.closePath(),N.stroke()},x=(I,C)=>{N.lineWidth=Jt.matches?I*.78:I,N.strokeStyle=C,A(fa.bodyPoly,!0);for(let E=0;E<fa.antlerPaths.length;E++)A(fa.antlerPaths[E],!1);for(let E=0;E<y.length;E++)A(y[E],!1)};x(4.2,`rgba(${c},${s},${u},${(d*.3).toFixed(3)})`),x(1.6,`rgba(${b},${g},${h},${(d*.82).toFixed(3)})`);const k=fa.dots;for(let I=0;I<k.length;I++){const C=k[I],E=p.x+(C.x*S-C.y*B)*p.scale,F=p.y+(C.x*B+C.y*S)*p.scale,U=.55+.45*Math.sin(o*5.2+C.ph),rt=d*U,H=Jt.matches?C.sz*.62:C.sz;N.fillStyle=C.tier>=1?`rgba(${b},${g},${h},${(rt*.9).toFixed(2)})`:`rgba(${m},${_},${v},${(rt*.72).toFixed(2)})`,N.fillRect(E-H*.5,F-H*.5,H,H)}for(let I=0;I<y.length;I++){const C=y[I];for(let E=0;E<C.length-1;E++)for(let F=1;F<=4;F++){const U=F/5,rt=f(C[E][0],C[E+1][0],U),H=f(C[E][1],C[E+1][1],U),ut=T(rt,H);N.fillStyle=`rgba(${b},${g},${h},${(d*.8).toFixed(2)})`,N.fillRect(ut[0]-.8,ut[1]-.8,1.6,1.6)}}}for(let p=0;p<Qt.length;p++){const d=Qt[p],S=d.age/d.life,B=Math.sin(Math.min(1,S*4)*Math.PI*.5)*(1-Math.pow(S,1.45));if(B<=.01)continue;const T=Math.round(f(c,m,d.mixVal)),y=Math.round(f(s,_,d.mixVal)),R=Math.round(f(u,v,d.mixVal));if(N.fillStyle=`rgba(${T},${y},${R},${(B*.24).toFixed(3)})`,N.beginPath(),N.arc(d.x,d.y,d.size*1.9,0,Math.PI*2),N.fill(),N.fillStyle=`rgba(${b},${g},${h},${(B*.85).toFixed(3)})`,N.beginPath(),N.arc(d.x,d.y,d.size*.68,0,Math.PI*2),N.fill(),d.star){const P=d.size*3.4*(1-S*.35);N.strokeStyle=`rgba(${b},${g},${h},${(B*.62).toFixed(3)})`,N.lineWidth=.95,N.beginPath(),N.moveTo(d.x-P,d.y),N.lineTo(d.x+P,d.y),N.moveTo(d.x,d.y-P),N.lineTo(d.x,d.y+P),N.stroke()}}N.globalCompositeOperation="source-over"}function Vo(e,a,o,n,i,l){for(let r=0;r<o;r++)if(Qt.length>=320&&Qt.shift(),l==="ambient")Qt.push({x:e+(Math.random()-.5)*n*2,y:a+(Math.random()-.5)*i*2,vx:(Math.random()-.35)*14,vy:-10-Math.random()*18,tx:e,ty:a,converge:0,age:0,life:.75+Math.random()*.65,size:1.4+Math.random()*2,star:Math.random()<.35,mixVal:Math.random()});else{const c=r%2===0,s=Math.random()*Math.PI*2,u=c?14+Math.random()*24:3+Math.random()*8,m=e+Math.cos(s)*u+(Math.random()-.5)*n*1.25,_=a+Math.sin(s)*u+(Math.random()-.5)*i*1.25;Qt.push({x:m,y:_,vx:c?0:(Math.random()-.3)*32,vy:c?0:-14-Math.random()*26,tx:e+(Math.random()-.5)*n*.75,ty:a+(Math.random()-.5)*i*.75,converge:c?7.2+Math.random()*4.5:0,age:0,life:c?.48+Math.random()*.34:.58+Math.random()*.45,size:.85+Math.random()*1.25,star:Math.random()<.38,mixVal:Math.random()})}}function _n(e,a,o,n){for(;e.childElementCount>o;)e.lastChild.remove();const i=e.childElementCount;for(let r=0;r<i;r++)e.children[r].textContent!==a[r]&&(e.children[r].textContent=a[r]);let l=i>0?e.children[i-1]:null;for(let r=i;r<o;r++){const c=document.createElement("span");if(c.className=n?"g-ch fresh":"g-ch",c.textContent=a[r],e.appendChild(c),l=c,n){const s=c.getBoundingClientRect();(s.width>0||s.height>0)&&Vo(s.left+s.width*.5,s.top+s.height*.52,7,s.width*.65,s.height*.55,"condense")}}return l}function Ws(e,a=.016,o=!0,n=0){const i=so<0||e<so-.15,l=so<0||Math.abs(e-so)>.35;i&&(Qt.length=0,zo=0,un=0,fn=0,dn=0,Do=0),so=e;const r=Mr();let c=-1,s=-1;const u=[];for(let A=0;A<r.length;A++){const x=r[A];if(e>=x.start&&(c=A),x.jump!==null&&e>=x.start&&e<x.runEnd&&(s=A),e<x.start)u.push(-1);else{const k=x.text.length===0?1:Y((e-x.start)/Math.max(.05,x.end-x.start),0,1);u.push(Math.floor(k*x.text.length+.001))}}const m=`${Da}|${er}|${c}|${s}|${u.join(",")}`;if(m!==Co){Co=m;for(let A=0;A<r.length;A++){const x=r[A],k=Tr[A],I=u[A];if(k.ln.textContent=x.n,I<0)k.row.classList.remove("shown","active","running","jumpable"),k.row.removeAttribute("title"),k.txt.textContent="",k.caret.style.display="none";else{k.row.classList.add("shown");const C=x.jump!==null;k.row.classList.toggle("jumpable",C),C?k.row.title="点击跳转到该幕":k.row.removeAttribute("title"),zs(k.txt,x.tokens,I);const E=A===c,F=A===s;k.row.classList.toggle("active",E),k.row.classList.toggle("running",F),k.caret.style.display=E?"inline-block":"none"}}}const _=Jt.matches&&e>=11.25;_!==mn&&(mn=_,Er?.classList.toggle("code-finished",_),Er?.classList.remove("code-manual")),Us(e);const v=Jo((e-ua())/1.3);if(v<=0)Kt.style.opacity="0",Kt.style.clipPath="inset(0 100% 0 0)";else if(v>=.999)Kt.style.opacity=Jt.matches?"0.83":"0.58",Kt.style.clipPath="none";else{Kt.style.opacity=String(Y(v*.95,0,Jt.matches?.83:.58));const A=((1-v)*100).toFixed(2);Kt.style.clipPath=`inset(0 ${A}% 0 0)`}if(o&&v>.01&&v<.999){if(l||v>zo+.004){const A=Kt.getBoundingClientRect();if(A.width>0&&A.height>0){const x=l?22:7,k=A.left+A.width*v,I=A.top+A.height*.5;Vo(k,I,x,10,A.height*.34,"condense")}zo=v}}else zo=v;const b=window.innerWidth<=900,g=Me,h=b?0:Math.floor(Y((e-11.75)/.65,0,1)*g.length),p=ko();ln(p.length);const d=p.reduce((A,x)=>A+x.length,0),S=b?0:Math.floor(Y((e-12.45)/2.6,0,1)*d),B=To,T=b?11.85:15.2,y=b?.55:.5,R=Math.floor(Y((e-T)/y,0,1)*B.length),P=`${Da}|${b?1:0}|${g}|${p.join(`
`)}|${B}|${h}|${S}|${R}`,M=o&&!l;if(P!==Lo){Lo=P;const A=_n(sn,g,h,M);let x=S,k=null;for(let C=0;C<p.length;C++){const E=p[C],F=Y(x,0,E.length),U=_n(Ve[C],E,F,M);F>0&&U&&(k=U),x-=F}la.classList.toggle("shown",R>0&&B.length>0);const I=_n(la,B,R,M);if(o&&l&&e>=10.4&&e<=15.9){const C=I||k||A;if(C){const E=C.getBoundingClientRect();(E.width>0||E.height>0)&&Vo(E.left+E.width*.5,E.top+E.height*.52,22,16,12,"condense")}}un=h,fn=S,dn=R}if(o&&e>=7.75){Do+=a;const A=e<12.1?.04:.14;if(Do>=A){Do=0;const x=pn(e,n),k=e<12.1?2:1;Vo(x.x-x.scale*.55,x.y+x.scale*.05,k,x.scale*.35,x.scale*.35,"ambient")}}if(o&&e>=16.45&&(ca+=a,ca>=.1)){ca=0;const A=Math.random();let x=null;if(A<.25)x=Kt.getBoundingClientRect();else{const k=Ar?Ar.querySelectorAll(".g-ch"):[];k.length>0&&(x=k[Math.floor(Math.random()*k.length)].getBoundingClientRect())}x&&x.width>0&&x.height>0&&Vo(x.left+Math.random()*x.width,x.top+x.height*.5,2,4,x.height*.3,"ambient")}}let vn=Ie("yaw",0,-1e4,1e4),lo=Ie("pitch",.055,-1.5,1.5),co=Ie("distance",11.4,3,40),Ft=Ie("spin",Math.max(0,Ua-5)*.14,0,1e5),wt=!!(nt&&nt.paused),Ot=Ua,Ne=Ie("visualTime",Ua,0,1e5),No=Ne,Oe=performance.now();function da(e=performance.now()){const a=Math.max(0,(e-Oe)*.001);if(Oe=e,wt||ct||_t)return 0;if(Ne+=a,No+=a,!Q){const o=Ot;Ot+=a,Ft+=(Math.max(0,Ot-5)-Math.max(0,o-5))*.14}return Math.min(.05,a)}function bn(e){da(),wt=e,Oe=performance.now(),document.body.classList.toggle("playback-paused",wt),wt?Le():(Ae&&Ho(),ze(!0))}let ha={x:window.innerWidth*.5,y:window.innerHeight*.52,r:130},ma=0,uo=0;const mt={yaw:0,pitch:0,height:0,lift:0,tilt:0,scale:1.0752,squash:1,light:.4};function Pr(e,a){return Math.hypot(e-ha.x,a-ha.y)<=ha.r}function pa(){Q&&(Q=!1,ma=0,document.body.classList.add("opened"),Ot=0,qt=we,Ne=0,Ft=0,wt=!1,Oe=performance.now(),document.body.classList.remove("playback-paused"),at.style.cursor="",Co="",Lo="",ao=!0,Le(!0),Ko(),Si(),O(),vo())}at.addEventListener("click",e=>{Q&&e.detail===0&&pa()});const Dt=new Map;let be=null,Ye=null,Ge=!1,fo=0;at.addEventListener("pointerdown",e=>{if(at.setPointerCapture(e.pointerId),Dt.set(e.pointerId,{x:e.clientX,y:e.clientY}),Dt.size===1)be={x:e.clientX,y:e.clientY},Ye={x:e.clientX,y:e.clientY},Ge=!1;else if(Dt.size===2){const a=Array.from(Dt.values());fo=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),be=null,Ye=null,Ge=!0}}),at.addEventListener("pointermove",e=>{if(Q&&Dt.size===0){const a=Pr(e.clientX,e.clientY);at.style.cursor=a?"pointer":"",ma=a?1:0}else!Q&&Dt.size===0&&ge.length&&(at.style.cursor=Qs(e.clientX,e.clientY)>=0?"pointer":"");if(Dt.has(e.pointerId)){if(Dt.set(e.pointerId,{x:e.clientX,y:e.clientY}),Dt.size===1&&be){if(!Ge&&Ye&&Math.hypot(e.clientX-Ye.x,e.clientY-Ye.y)>7&&(Ge=!0,be={x:e.clientX,y:e.clientY}),Ge){const a=e.clientX-be.x,o=e.clientY-be.y;vn+=a*.0065,lo=Y(lo+o*.0045,-.35,.72),be={x:e.clientX,y:e.clientY}}}else if(Dt.size===2){const a=Array.from(Dt.values()),o=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(fo>0){const n=fo/Math.max(10,o);co=Y(co*n,6.2,18)}fo=o}}});function Fr(e){const a=Q&&Dt.size===1&&!Ge&&Ye&&Pr(e.clientX,e.clientY);if(Dt.delete(e.pointerId),Dt.size===1){const o=Array.from(Dt.values())[0];be={x:o.x,y:o.y},fo=0}else be=null,Ye=null,fo=0;if(a)pa();else if(!Q&&!Ge){const o=Nr(e.clientX,e.clientY);o?wa(o.idx,o.x,o.y):Wt>=0&&yn()}}at.addEventListener("pointerup",Fr),at.addEventListener("pointercancel",Fr),at.addEventListener("pointerleave",()=>{ma=0}),at.addEventListener("wheel",e=>{e.preventDefault(),co=Y(co*(1+e.deltaY*8e-4),6.2,18)},{passive:!1});function Xs(){Le(!0),Ot=0,qt=we,Ne=0,Ft=0,wt=!1,Oe=performance.now(),Q=!0,document.body.classList.remove("opened","playback-paused"),Ca.reset(),vo(),Co="",Lo="",ao=!0,Qt.length=0,so=-1,zo=0,un=fn=dn=0,ca=Do=0,me=0}function qs(){bn(!wt),!wt&&!Q&&Ko()}window.addEventListener("keydown",e=>{e.code==="KeyR"?Xs():Q&&["Space","Enter"].includes(e.code)?(e.preventDefault(),pa()):e.code==="Space"?(e.preventDefault(),qs()):e.code==="KeyM"&&Jn()});function _a(e,a,o,n){const i=Math.cos(n),l=Math.sin(n),r=1-i;return[i+e*e*r,a*e*r+o*l,o*e*r-a*l,e*a*r-o*l,i+a*a*r,o*a*r+e*l,e*o*r+a*l,a*o*r-e*l,i+o*o*r]}function kr(e,a){const o=new Float32Array(9);for(let n=0;n<3;n++){const i=a[n*3],l=a[n*3+1],r=a[n*3+2];o[n*3+0]=e[0]*i+e[3]*l+e[6]*r,o[n*3+1]=e[1]*i+e[4]*l+e[7]*r,o[n*3+2]=e[2]*i+e[5]*l+e[8]*r}return o}const v0=12,We=4,gn=3,ho=256;let kt=Array.isArray($.photos)?$.photos.slice(0,12):[];const $s=["carousel"],b0={carousel:{label:"相框环绕",scatterTree:0}};let re="tree",va="tree",Oo=1,Wt=-1,ge=[];const Cr=xt(Vi,Ni),Bt=yt(Cr,["u_vp","u_center","u_camRight","u_camUp","u_radius","u_uvRect","u_atlas","u_alpha","u_highlight","u_ringCol","u_coreCol","u_hdrScale","u_time","u_seed","u_cardMode","u_cardTilt","u_cardScaleX"]),Xe=document.createElement("canvas");Xe.width=We*ho,Xe.height=gn*ho;const Lr=Xe.getContext("2d"),ba=t.createTexture();t.bindTexture(t.TEXTURE_2D,ba),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,0]));let Yo=!1,xn=0;function zr(){const e=++xn;if(Lr.clearRect(0,0,Xe.width,Xe.height),!kt.length){Yo=!1,ge=[],vo();return}let a=0;const o=kt.length;kt.forEach((n,i)=>{const l=new Image;l.onload=()=>{if(e!==xn)return;const r=i%We,c=Math.floor(i/We),s=Math.min(l.naturalWidth||l.width,l.naturalHeight||l.height)||1,u=((l.naturalWidth||l.width)-s)*.5,m=((l.naturalHeight||l.height)-s)*.5;Lr.drawImage(l,u,m,s,s,r*ho,c*ho,ho,ho),a++,t.bindTexture(t.TEXTURE_2D,ba),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,Xe),t.generateMipmap(t.TEXTURE_2D),Yo=!0},l.onerror=()=>{e===xn&&(a++,a===o&&!Yo&&(t.bindTexture(t.TEXTURE_2D,ba),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,Xe),t.generateMipmap(t.TEXTURE_2D),Yo=!0))},l.src=n.src}),vo()}function Dr(e,a,o,n,i){const l=Math.max(1,o);if(e==="tree")return Ir(a,l,n);if(e==="carousel"){const r=(a*.6180339887+.23)%1,c=Math.sin(a*4.37+.7)*.13,s=a/l*Math.PI*2+c+i*.21,u=2.18+.56*Math.sin(a*2.71+.9),m=Math.sin(s)*u,_=Math.cos(s)*u,v=f(1.42,3.88,r)+Math.sin(i*.62+a*1.9)*.12;return[m,v,_]}return Ir(a,l,n)}function Ir(e,a,o){const n=Math.max(1,a),i=(e+.5)/n,l=Math.sin(e*4.17+.8)*.13,r=Y(f(.86,4.15,i)+l,.76,4.22),c=ur(r),s=.68+.14*Math.sin(e*6.31+1.4),u=Math.max(.12,c*s),m=e*2.3999632+.48+Math.sin(e*2.71)*.26,_=Math.cos(m)*u,v=Math.sin(m)*u,b=Math.cos(o),g=Math.sin(o);return[_*b-v*g,r,_*g+v*b]}const At=document.getElementById("photoCard"),Zt=document.getElementById("photoCardFrame"),mo=document.getElementById("photoCardImg"),Ur=document.getElementById("photoCardCount"),ga=document.getElementById("btnPhotoPrev"),xa=document.getElementById("btnPhotoNext"),Vr=document.getElementById("btnPhotoClose");let ya=null;function Hs(e,a){if(!At)return;const o=window.innerWidth||1280,n=window.innerHeight||720,i=Math.min(360,o*.86),l=Math.min(i,n*.56)+12,r=typeof e=="number"&&Number.isFinite(e)?e:o*.5,c=typeof a=="number"&&Number.isFinite(a)?a:n*.48,s=Y(r,i*.5+18,Math.max(i*.5+18,o-i*.5-18)),u=Y(c,l*.5+20,Math.max(l*.5+20,n-l*.5-86));ya={ox:r,oy:c,tx:s,ty:u},At.style.left=`${s}px`,At.style.top=`${u}px`,At.style.setProperty("--dx",`${r-s}px`),At.style.setProperty("--dy",`${c-u}px`)}function wa(e,a,o){if(!kt.length||!At||!mo)return;const n=kt.length,i=(e%n+n)%n,l=At.classList.contains("open");if(Wt=i,Ur&&(Ur.textContent=`${Wt+1} / ${n}`),ga&&(ga.style.display=n>1?"":"none"),xa&&(xa.style.display=n>1?"":"none"),At.classList.remove("closing"),l){mo.style.opacity="0.28",requestAnimationFrame(()=>{mo.src=kt[Wt].src,requestAnimationFrame(()=>{mo.style.opacity="1"})});return}let r=a,c=o;if(typeof r!="number"||typeof c!="number"){const s=ge.find(u=>u.idx===i);s&&(r=s.x,c=s.y)}At.style.transition="none",Hs(r,c),mo.style.opacity="1",mo.src=kt[Wt].src,At.offsetWidth,At.style.transition="",At.classList.add("open")}function yn(){const e=Wt;if(Wt=-1,!At||!At.classList.contains("open"))return;const a=ge.find(o=>o.idx===e);a&&ya&&(At.style.setProperty("--dx",`${a.x-ya.tx}px`),At.style.setProperty("--dy",`${a.y-ya.ty}px`)),At.classList.add("closing"),At.classList.remove("open")}if(Zt){let e=null,a=0,o=0,n=0,i=!1;Zt.addEventListener("pointerdown",r=>{if(!(r.target&&r.target.closest("button"))&&!(kt.length<=1)){e=r.pointerId,a=r.clientX,o=r.clientY,n=0,i=!1;try{Zt.setPointerCapture(r.pointerId)}catch{}Zt.style.transition="none"}}),Zt.addEventListener("pointermove",r=>{if(r.pointerId!==e)return;const c=r.clientX-a,s=r.clientY-o;if(!i&&Math.hypot(c,s)>8&&(i=Math.abs(c)>=Math.abs(s),!i)){e=null,Zt.style.transition="",Zt.style.transform="";return}i&&(n=c,Zt.style.transform=`translateX(${c*.42}px) rotate(${c*.015}deg)`)});const l=r=>{r.pointerId===e&&(e=null,Zt.style.transition="transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)",Zt.style.transform="",i&&Math.abs(n)>38&&wa(n<0?Wt+1:Wt-1))};Zt.addEventListener("pointerup",l),Zt.addEventListener("pointercancel",l)}function js(e,a=!1){if(e!=="tree"&&!kt.length){!a&&typeof showToast=="function"&&showToast("请先添加照片，即可开启相册特效");return}e!=="tree"&&Q&&pa();const o=re===e&&e!=="tree"?"tree":e;o!==re&&(va=re,re=o,Oo=0),re!=="tree"&&yn(),vo()}function Ks(){if(!kt.length)return;const e=["tree",...$s],a=e[(e.indexOf(re)+1)%e.length];js(a)}ga&&ga.addEventListener("click",e=>{e.stopPropagation(),wa(Wt-1)}),xa&&xa.addEventListener("click",e=>{e.stopPropagation(),wa(Wt+1)}),Vr&&Vr.addEventListener("click",e=>{e.stopPropagation(),yn()});function Nr(e,a){if(!ge.length)return null;for(let o=ge.length-1;o>=0;o--){const n=ge[o];if(Math.hypot(e-n.x,a-n.y)<=n.r)return n}return null}function Qs(e,a){const o=Nr(e,a);return o?o.idx:-1}function Js(e,a,o,n,i,l,r,c,s,u,m,_){if(ge=[],!Yo||!kt.length||Q||u<5.6)return;const v=V(5.6,7.2,u);if(v<=.01)return;const b=kt.length,g=at.getBoundingClientRect(),h=Math.hypot(a[0],a[2])||1,p=a[0]/h,d=a[2]/h,S=[],B=ce(Y(Oo,0,1)),T=f(va==="tree"?0:1,re==="tree"?0:1,B);for(let y=0;y<b;y++){const R=Dr(va,y,b,s,m),P=Dr(re,y,b,s,m),M=f(R[0],P[0],B),A=f(R[1],P[1],B),x=f(R[2],P[2],B),k=M-a[0],I=A-a[1],C=x-a[2],E=k*k+I*I+C*C,F=Math.hypot(M,x)||1,U=M/F*p+x/F*d,H=f(va==="carousel"?1:0,re==="carousel"?1:0,B),ut=f(.55,1,V(-.45,.18,U)),It=f(.36,1,V(-.65,.3,U)),de=v*f(f(ut,1,T),It,H),ie=.88+.2*(.5+.5*Math.sin(y*3.73+.5)),L=.26,lt=.78+.34*(Math.abs(Math.sin(y*12.9898+1.23)*43758.5453)%1),Pt=f(.28,.49,V(-.65,.65,U))*lt,Ut=f(f(.172*ie,L,T),Pt,H)*(Wt===y?1.14:1),bt=Math.abs(M/F*d-x/F*p),xe=f(.92,.64,bt*bt),Se=(y%2===0?1:-1)*.085+Math.sin(y*2.3)*.045;S.push({i:y,wx:M,wy:A,wz:x,depthSq:E,alpha:de,radius:Ut,cardBlend:H,cardScaleX:xe,cardTilt:Se})}S.sort((y,R)=>R.depthSq-y.depthSq),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.DEPTH_TEST),t.useProgram(Cr),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,ba),t.uniform1i(Bt.u_atlas,0),t.uniformMatrix4fv(Bt.u_vp,!1,e),t.uniform3f(Bt.u_camRight,o,n,i),t.uniform3f(Bt.u_camUp,l,r,c),t.uniform3fv(Bt.u_ringCol,w.ribbon),t.uniform3fv(Bt.u_coreCol,w.core),t.uniform1f(Bt.u_hdrScale,_),t.uniform1f(Bt.u_time,m),t.bindVertexArray(mr);for(const y of S){const R=y.i%We,P=Math.floor(y.i/We),M=Wt===y.i?1:0;t.uniform3f(Bt.u_center,y.wx,y.wy,y.wz),t.uniform1f(Bt.u_radius,y.radius*f(1.12,1,y.cardBlend)),t.uniform1f(Bt.u_seed,y.i*1.37+.5),t.uniform1f(Bt.u_cardMode,y.cardBlend),t.uniform1f(Bt.u_cardTilt,y.cardTilt),t.uniform1f(Bt.u_cardScaleX,y.cardScaleX),t.uniform4f(Bt.u_uvRect,R/We,P/gn,1/We,1/gn),t.uniform1f(Bt.u_alpha,y.alpha),t.uniform1f(Bt.u_highlight,M),t.drawArrays(t.TRIANGLES,0,6);const A=e[0]*y.wx+e[4]*y.wy+e[8]*y.wz+e[12],x=e[1]*y.wx+e[5]*y.wy+e[9]*y.wz+e[13],k=e[3]*y.wx+e[7]*y.wy+e[11]*y.wz+e[15];if(k>.2){const I=g.left+(A/k*.5+.5)*g.width,C=g.top+(.5-x/k*.5)*g.height,E=Math.max(28,y.radius*Math.abs(e[5])*.5/k*g.height*1.12);ge.push({idx:y.i,x:I,y:C,r:E})}}t.bindVertexArray(null)}const po=document.getElementById("btnMobileWishCard"),fe=document.getElementById("mobileWishModal"),qe=document.getElementById("mWishCard"),wn=document.getElementById("btnMobileWishClose"),An=document.getElementById("mWishTo"),Mn=document.getElementById("mWishPoem"),Tn=document.getElementById("mWishSig");function Zs(){if(!fe)return;const e=(typeof Me=="string"?Me:"").trim(),a=typeof ko=="function"?ko():[],o=(typeof To=="string"?To:"").trim();qe&&qe.classList.remove("instant-reveal"),An&&(An.textContent=e,An.style.display=e?"":"none");let n=0;if(Mn){Mn.textContent="";const i=e?.3:.16,l=.056;a.forEach(c=>{const s=document.createElement("div");s.className="mwish-poem-line";for(const u of Array.from(c)){const m=document.createElement("span");m.className="mwish-char",m.textContent=u===" "?" ":u,m.style.setProperty("--cd",(i+n*l).toFixed(3)+"s"),s.appendChild(m),n++}Mn.appendChild(s)});const r=qe?qe.querySelector(".mwish-footer"):null;if(r){const c=Math.min(2.8,i+n*l+.16);r.style.setProperty("--fd",c.toFixed(2)+"s")}}Tn&&(Tn.textContent=o,Tn.style.display=o?"":"none")}function Or(){fe&&(Zs(),fe.classList.add("open"))}function En(){fe&&fe.classList.remove("open")}po&&po.addEventListener("click",e=>{e.stopPropagation(),Or()});const Yr=document.getElementById("titleWrap");Yr&&Yr.addEventListener("click",e=>{window.innerWidth<=900&&po&&po.classList.contains("ready")&&(e.stopPropagation(),Or())}),qe&&qe.addEventListener("click",e=>{e.target!==wn&&qe.classList.add("instant-reveal")}),wn&&wn.addEventListener("click",e=>{e.stopPropagation(),En()}),fe&&fe.addEventListener("click",e=>{e.target===fe&&En()}),window.addEventListener("keydown",e=>{e.key==="Escape"&&fe&&fe.classList.contains("open")&&En()}),setInterval(()=>{if(!po)return;const e=document.getElementById("titleScript"),a=e?parseFloat(getComputedStyle(e).opacity||"0"):0,o=document.getElementById("quickPopover"),n=!!(o&&o.classList.contains("open")),i=!Q&&!n&&a>.45&&(!Jt.matches||Ot>=ua()+1.3+.5);po.classList.toggle("ready",i)},160);const Gr=document.getElementById("viewerBar"),_o=document.getElementById("btnViewerEffect");function vo(){const e=kt.length>0;_o&&(_o.style.display=e?"":"none",_o.classList.toggle("active",re==="carousel"),_o.textContent=re==="carousel"?"回到圣诞树":"相框环绕"),Gr&&(Gr.classList.toggle("visible",!Q),Ca.syncVisibility())}_o&&_o.addEventListener("click",Ks),K&&!kt.length&&K.then(e=>{e.length&&(kt=e,zr())}),kt.length>0?zr():vo();function Wr(e){if(requestAnimationFrame(Wr),_t||ct)return;const a=da(e);ze(),ks(e,Q||wt);const o=Q?0:Ot,n=Ne,i=1-Math.exp(-a*8.5);for(const z of rr){const q=nr[z],W=w[z];W[0]=f(W[0],q[0],i),W[1]=f(W[1],q[1],i),W[2]=f(W[2],q[2],i)}Ws(o,a,!Q&&!wt,n),Gs(o,a,n);const l=Bi(a,n);let r=0,c=0,s=-2,u=0;switch(or){case"heartbeat":{const z=n*.85%1,q=Math.exp(-Math.pow((z-.14)/.055,2)),W=.68*Math.exp(-Math.pow((z-.31)/.065,2));r=Math.min(1,q+W);break}case"soft":{r=.5+.5*Math.sin(n*1.45);break}case"twinkle":{c=1,r=.28+.45*(.5+.5*Math.sin(n*3.1));break}case"wave":{const z=n*.42%1;s=f(-.35,5.85,ce(z)),u=Math.sin(z*Math.PI)*.95,r=.25+.65*u;break}}const m=l*.55+r*.85,_=at.width/at.height,v=Math.min(window.innerWidth,window.innerHeight)<760,b=(_<.85?46:38)*Math.PI/180,g=_<.85?1.24:1,h=_<.85?Math.min(1.71,Math.max(1.18,_*3.54)):1.19,p=Q?1:1-V(.2,1.04,o),d=co*g/f(1,h,p),S=vn,B=_<.85?2.45:2.65;Oo<1&&(Oo=Math.min(1,Oo+a*1.15));const T=[Math.sin(S)*Math.cos(lo)*d,B+Math.sin(lo)*d*.72,Math.cos(S)*Math.cos(lo)*d],y=[0,B,0],R=ki(b,_,.1,100);Jt.matches&&(R[9]+=.19*(1-p));const P=Ci(T,y,[0,1,0]),M=Li(R,P),A=y[0]-T[0],x=y[1]-T[1],k=y[2]-T[2],I=Math.hypot(A,x,k)||1,C=A/I,E=x/I,F=k/I;let U=E*0-F*1,rt=F*0-C*0,H=C*1-E*0;U=-F,rt=0,H=C;const ut=Math.hypot(U,H)||1;U/=ut,H/=ut;const It=rt*F-H*E,de=H*C-U*F,ie=U*E-rt*C;uo+=((Q?ma:0)-uo)*(1-Math.exp(-a*8));let L,j,lt,Pt,Ut,bt,xe,Se,Be,$e=0,He=0;const Pe=na.matches;if(Q){const z=Pe?0:No,q=z%5.8,W=V(3.45,3.98,q)*(1-V(4.08,4.78,q)),et=.5+.5*Math.sin(z*1.92),J=Pe?0:uo;mt.height=.053*Math.sin(z*1.42)+J*.023,mt.yaw=.22*Math.sin(z*.55)+.025*Math.sin(z*1.05)+J*.052,mt.pitch=.027*Math.sin(z*.86)-.019*W,mt.scale=.96*1.12*(1+J*.036),mt.squash=1+.008*Math.sin(z*1.42),mt.lift=.044+.046*et+.13*W+.048*J,mt.tilt=.015*et+.088*W+.045*J,mt.light=.23+.34*et+.49*W+.25*J,L=[0,B-.15+mt.height,0],j=mt.scale,lt=mt.squash,Pt=mt.lift,Ut=mt.tilt,$e=mt.light,xe=.023+.048*et+.135*W+.048*J,bt=1,Se=-1,Be=0;const vt=M[0]*L[0]+M[4]*L[1]+M[8]*L[2]+M[12],gt=M[1]*L[0]+M[5]*L[1]+M[9]*L[2]+M[13],st=M[3]*L[0]+M[7]*L[1]+M[11]*L[2]+M[15]||1;ha={x:(vt/st*.5+.5)*window.innerWidth,y:(.5-gt/st*.5)*window.innerHeight,r:Math.max(95,window.innerHeight*.19)}}else{const z=V(.025,.27,o),q=Jo((o-.245)/.44),W=V(.18,.4,o)*(1-V(.4,.69,o)),et=ce((o-.69)/.66),J=Math.exp(-Math.pow((o-.424)/.182,2));He=Pe?0:W-.28*V(.44,.66,o)*(1-V(.66,.87,o)),lt=f(mt.squash,1,z)+(Pe?0:-.089*z*(1-q)+.057*W),Pt=f(mt.lift,1.04,q)+.12*He,Ut=f(mt.tilt,.98,q)+.082*He,j=f(f(1,mt.scale,p),.7,et),bt=1-V(1.01,1.4,o),L=[1.95*et,f(B-.15+mt.height*p,1.22,et),0],$e=mt.light*(1-z)+.79*z*(1-et)+.92*J,xe=J*(Pe?.44:1)+.14*z*(1-q),Se=o-.32,Be=o>=.32&&o<1.62?(1-V(.96,1.62,o))*(Pe?.4:1):0}const bo=ce((o-.45)/1.57),qr=ce((o-2.02)/.85),Sn=f(1,.72,qr),Aa=qr*1.15,Bn=o<.45?0:1-V(2.84,3.18,o),Pn=V(.45,.58,o)*(1-V(2.84,3.04,o)),t0=Jo((o-2.84)/.65),$r=Y((o-2.84)/1.12,0,1),e0=V(3.96,4.42,o),Fn=V(2.83,3,o)*(1-V(4.06,4.44,o)),o0=ce((o-3.98)/.62),Hr=ce((o-4.65)/.7),jr=V(5.45,5.65,o)*(1-V(5.8,6.25,o)),Kr=f(-.45,5.85,ce((o-5.65)/1.5)),Ma=V(2.84,2.98,o),Go=ce((o-7.18)/2.25),Ta=V(7.14,7.36,o),Ea=V(7.1,8.55,o),kn=V(9.45,10.1,o),a0=1-Jo((o-9.45)/.85),Qr=Q?1:1-V(0,1.2,o),n0=Q?1:1-V(0,.65,o),Ra=Math.max(V(5.4,7.45,o),Qr*.48),Sa=Math.max(V(5,7.2,o),Qr*.42),go=Gt*.0155,Ct=Ze?1:.72,r0=no?no.fbo:Ue.fbo;t.bindFramebuffer(t.FRAMEBUFFER,r0),t.viewport(0,0,ae,Gt),t.depthMask(!0),t.clearColor(0,0,0,0),t.clearDepth(1),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),Sa>.004&&(t.disable(t.DEPTH_TEST),t.depthMask(!1),t.disable(t.BLEND),t.useProgram(ja),t.uniform1f(to.u_time,n),t.uniform1f(to.u_bgAlpha,Sa),t.uniform3fv(to.u_darkSil,w.darkSil),t.uniform3fv(to.u_mid,w.mid),t.uniform3fv(to.u_bright,w.bright),t.uniform1f(to.u_hdrScale,Ct),t.bindVertexArray(an),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null));function i0(z,q,W,et,J,vt,gt,st,ft){ft<=.005||(t.enable(t.DEPTH_TEST),t.depthMask(!0),t.disable(t.BLEND),t.useProgram(Va),t.uniformMatrix4fv(Tt.u_vp,!1,M),t.uniform3fv(Tt.u_boxPos,z),t.uniform1f(Tt.u_boxScale,q),t.uniform1f(Tt.u_boxYaw,W),t.uniform1f(Tt.u_boxPitch,et),t.uniform1f(Tt.u_boxSquash,J),t.uniform1f(Tt.u_lidLift,vt),t.uniform1f(Tt.u_lidTilt,gt),t.uniform3fv(Tt.u_eye,T),t.uniform3fv(Tt.u_giftRibbon,w.giftRibbon),t.uniform3fv(Tt.u_giftGlow,w.giftGlow),t.uniform3fv(Tt.u_ribbonBot,w.ribbonBot),t.uniform3fv(Tt.u_ribbonTop,w.ribbonTop),t.uniform1f(Tt.u_time,na.matches?0:No),t.uniform1f(Tt.u_bowKick,He),t.uniform1f(Tt.u_peekGlow,st),t.uniform1f(Tt.u_alpha,ft),t.bindVertexArray(dr.vao),t.drawArrays(t.TRIANGLES,0,dr.count),t.bindVertexArray(null))}const Cn=.62+f(Math.sin(n*.75)*.05,mt.yaw,p),Ln=.22+(.065+mt.pitch)*p;bt>.005&&i0(L,j,Cn,Ln,lt,Pt,Ut,$e,bt),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.depthMask(!1),t.disable(t.DEPTH_TEST);function se(z,q,W,et,J,vt,gt){vt<=.002||(t.useProgram(Na),t.uniformMatrix4fv(_e.u_vp,!1,M),t.uniform3fv(_e.u_center,z),t.uniform2f(_e.u_size,q,W),t.uniform3f(_e.u_camRight,U,0,H),t.uniform3f(_e.u_camUp,It,de,ie),t.uniform3fv(_e.u_color,et),t.uniform3fv(_e.u_coreColor,J),t.uniform1f(_e.u_intensity,vt),t.uniform1f(_e.u_flareStrength,gt),t.bindVertexArray(mr),t.drawArrays(t.TRIANGLES,0,6),t.bindVertexArray(null))}if(bt>.005&&(t.enable(t.DEPTH_TEST),se([L[0]+C*.45,L[1]+.06+E*.45,L[2]+F*.45],1.48*j/.92,1.48*j/.92,w.giftGlow,w.core,bt*(.14+uo*.06),0),t.disable(t.DEPTH_TEST)),o>.29&&o<1.33){const z=V(.29,.54,o),q=(1-V(.61,1.33,o))*z,W=B+.18;t.enable(t.DEPTH_TEST),se([0,W,.075],.86+.26*z,1+2.18*z,w.giftGlow,w.core,q*Ct*(na.matches?.24:.67),-5-o),t.disable(t.DEPTH_TEST)}xe>.004&&bt>.02&&se([L[0],L[1]+.36*j,L[2]],1.45*j,.85*j,w.ribbon,w.core,xe*bt*.42,.77),Be>.004&&(t.useProgram(Ga),t.uniformMatrix4fv(ve.u_vp,!1,M),t.uniform3f(ve.u_origin,0,B+.19,0),t.uniform1f(ve.u_burstAge,Se),t.uniform1f(ve.u_alpha,Be),t.uniform1f(ve.u_pointScale,go*1.44),t.uniform3fv(ve.u_colA,w.ribbon),t.uniform3fv(ve.u_colB,w.bright),t.uniform3fv(ve.u_colCore,w.core),t.uniform1f(ve.u_hdrScale,Ct),t.bindVertexArray(hr.vao),t.drawArrays(t.POINTS,0,hr.count),t.bindVertexArray(null));function Wo(z,q,W,et,J,vt,gt,st,ft,Lt,ye,xo,je=0,Vt=0){J<=.002||(t.useProgram(Xa),t.uniformMatrix4fv(Rt.u_vp,!1,M),t.uniform3fv(Rt.u_eye,T),t.uniform1f(Rt.u_time,n),t.uniform1f(Rt.u_yaw,W),t.uniform1f(Rt.u_reveal,et),t.uniform1f(Rt.u_alpha,J),t.uniform1f(Rt.u_pointScale,go*xo),t.uniform1f(Rt.u_pulseSpeed,vt),t.uniform1f(Rt.u_explode,gt),t.uniform1f(Rt.u_occlude,je),t.uniform1f(Rt.u_fallSpeed,Vt),t.uniform3fv(Rt.u_pivot,st),t.uniform3fv(Rt.u_colA,ft),t.uniform3fv(Rt.u_colB,Lt),t.uniform3fv(Rt.u_colCore,w.core),t.uniform1f(Rt.u_softness,ye),t.uniform1f(Rt.u_hdrScale,Ct),t.bindVertexArray(z),t.drawArrays(t.POINTS,0,q),t.bindVertexArray(null))}if(n0>.004&&o<.395){const z=na.matches;z||(en+=a*(1+5*V(.03,.21,o)));const q=z?0:V(.03,.36,o),W=1-V(z?.01:.22,z?.2:.395,o),et=Math.sin(en*2),J=Math.min(1.43,.394*_*d*2*Math.tan(.5*b)),vt=z?0:V(.03,.23,o),gt=f(L[1]+.055,L[1]+.405*j,vt);t.enable(t.DEPTH_TEST),se([0,L[1]-.414*j,0],J*(1.24+.08*et),.35+.04*et,w.midBot,w.brightTop,W*(.12+.04*et+.04*uo),0),t.useProgram(on),t.uniformMatrix4fv(oe.u_vp,!1,M),t.uniform3f(oe.u_center,L[0],gt,L[2]+.12*vt),t.uniform1f(oe.u_radius,J*(1-.93*q)),t.uniform1f(oe.u_gather,vt),t.uniform1f(oe.u_time,en),t.uniform2f(oe.u_view,ae,Gt),t.uniform1f(oe.u_pixel,Po*Y(Gt/Po/800,.75,1.2)),t.uniform3fv(oe.u_color,w.giftGlow),t.uniform1f(oe.u_alpha,W*Ct*(1+.38*q)),t.bindVertexArray(an);const st=z?2:ne,ft=st===0?144:st===1?108:72;t.uniform1f(oe.u_segments,ft),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,2*(ft+1),2),t.uniform1f(oe.u_segments,0),t.drawArrays(t.POINTS,0,st===0?576:st===1?384:224),t.bindVertexArray(null),t.disable(t.DEPTH_TEST)}if(bt>.005){const z=1/Math.sqrt(Math.max(.45,lt)),q=.35*lt,W=-.36*z,et=.582*lt+.008*He-q,J=.097*z-W,vt=Math.cos(Ut),gt=Math.sin(Ut),st=0,ft=q+et*vt+J*gt+Pt*.14,Lt=W-et*gt+J*vt,ye=Math.cos(Cn),xo=Math.sin(Cn),je=st*ye-Lt*xo,Vt=st*xo+Lt*ye,yo=Math.cos(Ln),Xo=Math.sin(Ln),zn=[L[0]+je*j,L[1]+(ft*yo-Vt*Xo)*j,L[2]+(ft*Xo+Vt*yo)*j];se(zn,.26*j,.26*j,w.brightTop,w.core,bt*(.12+.065*Math.sin(No*2.4)+uo*.12),-.84)}if(Sa>.004&&se([0,2.75,-2.8],5.8,5.2,w.darkSil,w.mid,Sa*.028,0),Ra>.004){const z=1-.2*ne;Wo(br.vao,Math.floor(br.count*z),Ft*.08,1,Ra*.88,1.8,0,[0,2.5,0],[.8,.84,.98],[1,.96,1],4.6,.95),Wo(gr.vao,Math.floor(gr.count*z),Ft*.12,1,Ra*.34,2.2,0,[0,0,0],[.9,.92,1],w.bright,3.8,.92,0,.38),t.useProgram($a),t.uniformMatrix4fv(Ee.u_vp,!1,M),t.uniform1f(Ee.u_time,n),t.uniform1f(Ee.u_yaw,Ft*.06),t.uniform1f(Ee.u_alpha,Ra),t.uniform1f(Ee.u_pointScale,go),t.uniform3fv(Ee.u_bright,w.bright),t.uniform3fv(Ee.u_core,w.core),t.uniform1f(Ee.u_hdrScale,Ct),t.bindVertexArray(xr.vao),t.drawArrays(t.POINTS,0,Math.floor(xr.count*z)),t.bindVertexArray(null)}if((Ea>.004||jr>.004)&&(t.useProgram(Wa),t.uniformMatrix4fv(Te.u_vp,!1,M),t.uniform1f(Te.u_time,n),t.uniform1f(Te.u_alpha,Ea*(.94+m*.24)),t.uniform1f(Te.u_ignite,jr),t.uniform3fv(Te.u_mid,w.midBot),t.uniform3fv(Te.u_bright,w.brightBot),t.uniform3fv(Te.u_core,w.core),t.uniform1f(Te.u_hdrScale,Ct),t.bindVertexArray(Es),t.drawArrays(t.TRIANGLES,0,6),t.bindVertexArray(null)),Ea>.004&&(t.useProgram(qa),t.uniformMatrix4fv(ue.u_vp,!1,M),t.uniform1f(ue.u_time,n),t.uniform1f(ue.u_yaw,Ft*.35),t.uniform1f(ue.u_alpha,Ea*.32*(.94+m*.22)),t.uniform1f(ue.u_pointScale,go*.92),t.uniform3fv(ue.u_colA,w.midBot),t.uniform3fv(ue.u_colB,w.brightBot),t.uniform3fv(ue.u_colCore,w.core),t.uniform1f(ue.u_softness,3.6),t.uniform1f(ue.u_hdrScale,Ct),t.bindVertexArray(vr.vao),t.drawArrays(t.POINTS,0,vr.count),t.bindVertexArray(null)),Fn>.004){const z=V(2.84,3.05,o)*(1-V(3.2,3.85,o));z>.004&&se([0,5.65,0],3.2,1.3,w.ribbonTop,w.brightTop,z*.22*Fn,0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.depthMask(!1),t.disable(t.DEPTH_TEST),t.useProgram(Ya),t.uniformMatrix4fv(Et.u_vp,!1,M),t.uniform3f(Et.u_camRight,U,rt,H),t.uniform1f(Et.u_time,n),t.uniform1f(Et.u_rainProg,$r),t.uniform1f(Et.u_retract,e0),t.uniform1f(Et.u_alpha,Fn),t.uniform3fv(Et.u_midBot,w.midBot),t.uniform3fv(Et.u_mid,w.mid),t.uniform3fv(Et.u_midTop,w.midTop),t.uniform3fv(Et.u_ribbonBot,w.ribbonBot),t.uniform3fv(Et.u_ribbon,w.ribbon),t.uniform3fv(Et.u_ribbonTop,w.ribbonTop),t.uniform3fv(Et.u_brightBot,w.brightBot),t.uniform3fv(Et.u_bright,w.bright),t.uniform3fv(Et.u_brightTop,w.brightTop),t.uniform3fv(Et.u_core,w.core),t.uniform1f(Et.u_hdrScale,Ct),t.bindVertexArray(_r.vao),t.drawArrays(t.TRIANGLES,0,_r.count),t.bindVertexArray(null)}if(Ma>.003&&(Hr>.2&&se([0,2.35,0],1.5,2.3,w.mid,w.bright,Ma*V(5.65,7,o)*(.024+m*.014),0),t.useProgram(Oa),t.uniformMatrix4fv(it.u_vp,!1,M),t.uniform1f(it.u_time,n),t.uniform1f(it.u_tScatter,t0),t.uniform1f(it.u_ringDrop,$r),t.uniform1f(it.u_tGather,o0),t.uniform1f(it.u_tForm,Hr),t.uniform1f(it.u_sweepY,Kr),t.uniform1f(it.u_breathWaveY,s),t.uniform1f(it.u_breathWaveAmp,u),t.uniform1f(it.u_twinkleBoost,c),t.uniform1f(it.u_treeAlpha,Ma*(.95+m*.14)),t.uniform1f(it.u_treeYaw,Ft),t.uniform1f(it.u_pointScale,go),t.uniform1f(it.u_isMobile,v?1:0),t.uniform3fv(it.u_darkSil,w.darkSil),t.uniform3fv(it.u_midBot,w.midBot),t.uniform3fv(it.u_mid,w.mid),t.uniform3fv(it.u_midTop,w.midTop),t.uniform3fv(it.u_brightBot,w.brightBot),t.uniform3fv(it.u_bright,w.bright),t.uniform3fv(it.u_brightTop,w.brightTop),t.uniform3fv(it.u_ribbonBot,w.ribbonBot),t.uniform3fv(it.u_ribbon,w.ribbon),t.uniform3fv(it.u_ribbonTop,w.ribbonTop),t.uniform3fv(it.u_core,w.core),t.uniform1f(it.u_hdrScale,Ct),t.bindVertexArray(pr.vao),t.drawArrays(t.POINTS,0,pr.count),t.bindVertexArray(null)),o>5.55&&Ma>.1){const z=V(5.55,6.25,o)*(.44+c*.14),q=Da==="ice"?[.9,.98,1]:[1,.9,.7];t.useProgram(Ha),t.uniformMatrix4fv($t.u_vp,!1,M),t.uniform3fv($t.u_eye,T),t.uniform1f($t.u_time,n),t.uniform1f($t.u_yaw,Ft),t.uniform1f($t.u_sweepY,Kr),t.uniform1f($t.u_alpha,z),t.uniform1f($t.u_beat,m),t.uniform1f($t.u_pointScale,go),t.uniform3fv($t.u_bright,w.bright),t.uniform3fv($t.u_core,w.core),t.uniform3fv($t.u_warm,q),t.uniform1f($t.u_hdrScale,Ct),t.bindVertexArray(yr.vao),t.drawArrays(t.POINTS,0,yr.count),t.bindVertexArray(null)}if(Bn>.004&&bo>.002&&(t.useProgram(ta),t.uniformMatrix4fv(tt.u_vp,!1,M),t.uniform3fv(tt.u_eye,T),t.uniform1f(tt.u_treeYaw,Aa),t.uniform1f(tt.u_reveal,bo),t.uniform1f(tt.u_widthMul,.78),t.uniform1f(tt.u_scale,Sn),t.uniform1f(tt.u_occlude,0),t.uniform1f(tt.u_tailFade,1),t.uniform1f(tt.u_time,n),t.uniform1f(tt.u_ribbonAlpha,Bn*1.15),t.uniform3fv(tt.u_ribbonBot,w.ribbonBot),t.uniform3fv(tt.u_ribbon,w.ribbon),t.uniform3fv(tt.u_ribbonTop,w.ribbonTop),t.uniform3fv(tt.u_core,w.core),t.uniform1f(tt.u_hdrScale,Ct),t.bindVertexArray(sa.stripVao),t.drawArrays(t.TRIANGLE_STRIP,0,sa.stripCount),t.bindVertexArray(null),Wo(sa.vao,sa.count,Aa,bo,Bn*.4,3,0,[0,0,0],w.ribbon,w.bright,4.8,.88)),Pn>.004){const z=tn(bo),q=[z[0]*Sn,z[1],z[2]*Sn],W=Math.cos(Aa),et=Math.sin(Aa),J=[q[0]*W-q[2]*et,q[1],q[0]*et+q[2]*W],vt=1+V(2,2.75,o)*(.12+.08*Math.sin(n*10)),gt=Math.exp(-Math.pow((o-2.86)/.08,2)),st=Qo(w.ribbonBot,w.ribbon,w.ribbonTop,bo),ft=Qo(w.brightBot,w.bright,w.brightTop,bo);t.enable(t.DEPTH_TEST),t.depthMask(!0),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(ea),t.uniformMatrix4fv(ht.u_vp,!1,M),t.uniform3fv(ht.u_eye,T),t.uniform3fv(ht.u_ribbon,st),t.uniform3fv(ht.u_bright,ft),t.uniform3fv(ht.u_core,w.core),t.uniform1f(ht.u_hdrScale,Ct);const Lt=kr(_a(.32,.92,.22,n*3.2),_a(0,1,0,n*1.65));t.uniform3f(ht.u_center,J[0],J[1],J[2]),t.uniform1f(ht.u_scale,.095*vt),t.uniformMatrix3fv(ht.u_rot,!1,Lt),t.uniform1f(ht.u_alpha,Pn),t.bindVertexArray(ra.vao),t.drawArrays(t.TRIANGLES,0,ra.count),t.bindVertexArray(null),t.disable(t.CULL_FACE),t.blendFunc(t.ONE,t.ONE),t.depthMask(!1),t.disable(t.DEPTH_TEST);const ye=(.44+gt*.16)*vt;se(J,ye,ye,ft,w.core,Pn*(.42+gt*.28),-1.15)}if(Ta>.004&&Go>.002&&(t.useProgram(ta),t.uniformMatrix4fv(tt.u_vp,!1,M),t.uniform3fv(tt.u_eye,T),t.uniform1f(tt.u_treeYaw,Ft),t.uniform1f(tt.u_reveal,Go),t.uniform1f(tt.u_widthMul,1),t.uniform1f(tt.u_scale,1),t.uniform1f(tt.u_occlude,1),t.uniform1f(tt.u_tailFade,0),t.uniform1f(tt.u_time,n),t.uniform1f(tt.u_ribbonAlpha,Ta*(.82+m*.22)),t.uniform3fv(tt.u_ribbonBot,w.ribbonBot),t.uniform3fv(tt.u_ribbon,w.ribbon),t.uniform3fv(tt.u_ribbonTop,w.ribbonTop),t.uniform3fv(tt.u_core,w.core),t.uniform1f(tt.u_hdrScale,Ct),t.bindVertexArray(ia.vao),t.drawArrays(t.TRIANGLE_STRIP,0,ia.vertexCount),t.bindVertexArray(null),Wo(ia.sVao,ia.sCount,Ft,Go,Ta*.34,3.4,0,[0,0,0],w.ribbon,w.bright,5,.85,1,0),Go>.05)){const q=Math.cos(Ft),W=Math.sin(Ft),et=Math.hypot(T[0],T[2])||1,J=T[0]/et,vt=T[2]/et,gt=[];t.enable(t.DEPTH_TEST),t.depthMask(!0),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(ea),t.uniformMatrix4fv(ht.u_vp,!1,M),t.uniform3fv(ht.u_eye,T),t.uniform3fv(ht.u_ribbon,w.ribbon),t.uniform3fv(ht.u_bright,w.bright),t.uniform3fv(ht.u_core,w.core),t.uniform1f(ht.u_hdrScale,Ct),t.bindVertexArray(ra.vao);for(let st=0;st<6;st++){const ft=(st/6+n*.028)%1,Lt=f(.06,.96,ft),ye=V(.06,.12,Lt)*V(.96,.9,Lt),xo=V(Lt-.03,Lt+.03,Go),je=Ta*ye*xo;if(je<=.01)continue;const Vt=aa(Lt),yo=aa(Math.min(.999,Lt+.008)),Xo=Math.hypot(Vt[0],Vt[2])||1,zn=Vt[0]/Xo,s0=Vt[2]/Xo,Jr=.028,Zr=Vt[0]+zn*Jr,ti=Vt[1],ei=Vt[2]+s0*Jr,Ba=Zr*q-ei*W,Pa=Zr*W+ei*q,oi=Math.hypot(Ba,Pa)||1,Dn=Ba/oi,In=Pa/oi,l0=Dn*J+In*vt,ai=f(.06,1,V(-.3,.24,l0)),Un=je*ai;if(Un<=.01)continue;const ni=yo[0]-Vt[0],c0=yo[1]-Vt[1],ri=yo[2]-Vt[2],ii=ni*q-ri*W,si=c0,li=ni*W+ri*q,Vn=Math.hypot(ii,si,li)||1,ci=ii/Vn,ui=si/Vn,fi=li/Vn;let Nn=0*fi-In*ui,On=In*ci-Dn*fi,Yn=Dn*ui-0*ci;const Gn=Math.hypot(Nn,On,Yn)||1;Nn/=Gn,On/=Gn,Yn/=Gn;const u0=n*3.1+st*.85,f0=n*1.45+st*1.15,d0=kr(_a(Nn,On,Yn,u0),_a(0,1,0,f0)),di=f(.138,.082,Lt),h0=Qo(w.ribbonBot,w.ribbon,w.ribbonTop,Lt),hi=Qo(w.brightBot,w.bright,w.brightTop,Lt);t.uniform3fv(ht.u_ribbon,h0),t.uniform3fv(ht.u_bright,hi),t.uniform3f(ht.u_center,Ba,ti,Pa),t.uniform1f(ht.u_scale,di),t.uniformMatrix3fv(ht.u_rot,!1,d0),t.uniform1f(ht.u_alpha,Un),t.drawArrays(t.TRIANGLES,0,ra.count),ai>.55&&je>.35&&gt.push([Ba,ti,Pa,di,Un,hi])}t.bindVertexArray(null),t.disable(t.CULL_FACE),t.blendFunc(t.ONE,t.ONE),t.depthMask(!1),t.disable(t.DEPTH_TEST);for(let st=0;st<gt.length;st++){const ft=gt[st];se([ft[0],ft[1],ft[2]],ft[3]*3.1,ft[3]*3.1,ft[5],w.core,ft[4]*.28,1.45)}}if(kn>.004){const z=Rs,q=Math.sin(n*.85)*.2,W=0,et=Math.max(a0,W*.72),J=1+W*.1+(or==="heartbeat"?r*.08:0);se([0,z.centerY+.02,0],.92*J,.84*J,w.ribbon,w.heartBright,kn*(.09+m*.06+W*.14),0),Wo(z.vao,z.count,q,1,kn*(.21+m*.055),2.8,et,[0,z.centerY,0],w.heartDeep,w.heartBright,6.2,.9)}no&&(t.disable(t.BLEND),t.bindFramebuffer(t.READ_FRAMEBUFFER,no.fbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.fbo),t.blitFramebuffer(0,0,ae,Gt,0,0,ae,Gt,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)),t.disable(t.BLEND),t.bindVertexArray(an),t.bindFramebuffer(t.FRAMEBUFFER,Nt.fbo),t.viewport(0,0,Nt.w,Nt.h),t.useProgram(Ka),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Ue.tex),t.uniform1i(lr.u_scene,0),t.uniform1f(lr.u_thresh,Ze?.5:.38),t.drawArrays(t.TRIANGLES,0,3),t.useProgram(Qa),t.uniform1i(eo.u_tex,0),t.bindFramebuffer(t.FRAMEBUFFER,ro.fbo),t.viewport(0,0,ro.w,ro.h),t.bindTexture(t.TEXTURE_2D,Nt.tex),t.uniform2f(eo.u_dir,1.05/Nt.w,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,Nt.fbo),t.viewport(0,0,Nt.w,Nt.h),t.bindTexture(t.TEXTURE_2D,ro.tex),t.uniform2f(eo.u_dir,0,1.05/Nt.h),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,jt.fbo),t.viewport(0,0,jt.w,jt.h),t.bindTexture(t.TEXTURE_2D,Nt.tex),t.uniform2f(eo.u_dir,1.35/Nt.w,0),t.drawArrays(t.TRIANGLES,0,3);for(let z=0;z<2;z++)t.bindFramebuffer(t.FRAMEBUFFER,io.fbo),t.viewport(0,0,io.w,io.h),t.bindTexture(t.TEXTURE_2D,jt.tex),t.uniform2f(eo.u_dir,1.6/jt.w,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,jt.fbo),t.viewport(0,0,jt.w,jt.h),t.bindTexture(t.TEXTURE_2D,io.tex),t.uniform2f(eo.u_dir,0,1.6/jt.h),t.drawArrays(t.TRIANGLES,0,3);t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,at.width,at.height),t.useProgram(Ja),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Ue.tex),t.uniform1i(Yt.u_scene,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Nt.tex),t.uniform1i(Yt.u_bloom1,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,jt.tex),t.uniform1i(Yt.u_bloom2,2),t.uniform1f(Yt.u_bloomStrength,Ze?.4:.48),t.uniform2f(Yt.u_texelSize,1/ae,1/Gt),us.paint(o,No,e,M,!1),t.drawArrays(t.TRIANGLES,0,3),Js(M,T,U,rt,H,It,de,ie,Ft,o,n,Ct),t.bindVertexArray(null)}document.addEventListener("visibilitychange",()=>{da(),ct=document.hidden,Oe=performance.now(),ct?Le():!wt&&!_t&&Ae&&(Ho(),ze(!0))});let Rn=null;function Xr(){if(!Rn)return;const e=pt+encodeURIComponent(JSON.stringify(Rn));history.replaceState(null,"",location.pathname+location.search+e),location.reload()}at.addEventListener("webglcontextlost",e=>{if(e.preventDefault(),_t)return;da(),Rn={version:1,config:Fi(),timeline:Ot,visualTime:Ne,musicStartAt:qt,waiting:Q,paused:wt,audioUnlocked:Ae,muted:Z,yaw:vn,pitch:lo,distance:co,spin:Ft,uiHidden:document.body.classList.contains("ui-hidden")},_t=!0,Le(),zt.style.display="flex";const a=document.createElement("div");a.textContent="画面暂时中断，正在恢复你的圣诞树…";const o=document.createElement("button");o.type="button",o.className="viewer-retry",o.textContent="恢复画面",o.addEventListener("click",Xr);const n=document.createElement("div");n.append(a,o),zt.replaceChildren(n)}),at.addEventListener("webglcontextrestored",Xr),le=!0,Oe=performance.now(),bn(wt),nt&&nt.audioUnlocked&&!Q&&(Ae=!0,!wt&&!ct&&(Ho(),ze(!0))),requestAnimationFrame(Wr)}})();
