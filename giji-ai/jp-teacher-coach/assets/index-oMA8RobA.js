var L1=Object.defineProperty;var bl=e=>{throw TypeError(e)};var U1=(e,t,n)=>t in e?L1(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var $l=(e,t,n)=>U1(e,typeof t!="symbol"?t+"":t,n),vl=(e,t,n)=>t.has(e)||bl("Cannot "+n);var Ke=(e,t,n)=>(vl(e,t,"read from private field"),n?n.call(e):t.get(e)),pi=(e,t,n)=>t.has(e)?bl("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),fi=(e,t,n,i)=>(vl(e,t,"write to private field"),i?i.call(e,n):t.set(e,n),n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const xl=new Set(["int64","uint64"]);class F1{constructor({ort:t,gpu:n}){this._ort=t,this._gpu=n,this.currentProvider=null}async createSession(t){const n=this._gpu?["webgpu","wasm"]:["wasm"],i=[];for(const r of n)try{const s={executionProviders:[r],graphOptimizationLevel:"extended",enableMemPattern:!0},a=await this._ort.InferenceSession.create(t,s);if(r==="webgpu"&&this._hasUnsupportedDtypes(a)){console.warn("[piper-plus] Model uses int64 tensors unsupported by WebGPU (WGSL has no i64). Falling back to WASM execution provider."),typeof a.release=="function"&&await a.release(),i.push("webgpu: model uses int64 tensors (unsupported by WGSL)");continue}return this.currentProvider=r,a}catch(s){i.push(`${typeof r=="string"?r:r.name}: ${(s==null?void 0:s.message)??String(s)}`)}throw new Error(`All execution providers failed: ${i.join("; ")}`)}_hasUnsupportedDtypes(t){var n;try{const i=t.inputNames;if(!i)return!1;for(const s of i){const a=(n=t.inputMetadata)==null?void 0:n[s];if(a&&xl.has(a.dataType))return!0}const r=t.handler||t._handler;if(r!=null&&r.inputTypes){for(const s of r.inputTypes)if(xl.has(s))return!0}}catch{}return!1}async checkGPUCapacity(t){if(!this._gpu)return!1;const n=await this._gpu.requestAdapter();if(!n)return!1;const i=await n.requestDevice();try{return i.limits.maxBufferSize>=t&&i.limits.maxStorageBufferBindingSize>=t}finally{i.destroy()}}}const W1=/(?:Mr|Dr|Mrs|Ms|Prof|Sr|Jr|St|Mt|Inc|Ltd|Corp|Co|vs|etc|Vol|Dept|Est|approx|Gen|Gov|Sgt|Cpl|Pvt|Capt|Lt|Col|Maj|Rev|Ph\.D)\./gi,j1=Object.freeze(["e.g.","i.e."]),El=e=>e>="0"&&e<="9"||e>="０"&&e<="９",G1=e=>/^[0-9A-Za-z]$/.test(e);function q1(e,t){if(e[t]!=="."&&e[t]!=="．")return!1;if(t>0&&t+1<e.length&&El(e[t-1])&&El(e[t+1]))return!0;for(const n of j1)for(let i=0;i<n.length;i++){if(n[i]!==".")continue;const r=t-i,s=r+n.length;if(!(r<0||s>e.length)&&e.slice(r,s).replace(/[A-Z]/g,a=>a.toLowerCase())===n&&(r===0||!G1(e[r-1])))return!0}return!1}class qi{static split(t,n){return t?n==="ja"?qi._splitJapanese(t):qi._splitEnglish(t):[]}static _splitJapanese(t){const n=[];let i="";for(let r=0;r<t.length;r++)i+=t[r],"。！？!?".includes(t[r])&&(n.push(i),i="");return i&&n.push(i),n}static _splitEnglish(t){const i=t.replace(W1,(a,o)=>a.slice(0,-1)+"\0"),r=[];let s="";for(let a=0;a<i.length;a++)s+=i[a],".!?".includes(i[a])&&!q1(t,a)&&(r.push(s.replaceAll("\0",".")),s="");return s&&r.push(s.replaceAll("\0",".")),r.map((a,o)=>o===0?a:a.trimStart()).filter(a=>a.length>0)}}class V1{constructor({phonemize:t,synthesize:n,onAudioChunk:i}){if(typeof t!="function")throw new TypeError("phonemize must be a function");if(typeof n!="function")throw new TypeError("synthesize must be a function");if(typeof i!="function")throw new TypeError("onAudioChunk must be a function");this._phonemize=t,this._synthesize=n,this._onAudioChunk=i}async synthesizeAndPlay(t,n){const i=qi.split(t,n);if(i.length===0)return;let r=await this._phonemize(i[0]);for(let s=0;s<i.length;s++){const a=r,o=this._synthesize(a),u=s+1<i.length?this._phonemize(i[s+1]):Promise.resolve(null),[d,p]=await Promise.all([o,u]);this._onAudioChunk(d),r=p}}}var H1={};const K1="piper-plus-models",It="models",At="dictionaries",Z1=2,Y1="https://huggingface.co/api/models",Xs="https://huggingface.co",J1="e9860701a941db02149c7cfbe19cfb578c235c5e25020f1f592131d9b3b30f84",X1=Object.freeze([Object.freeze({key:"ja_JP-tsukuyomi-chan-medium",repoId:"ayousanz/piper-plus-tsukuyomi-chan",onnxFile:"tsukuyomi-chan-6lang-fp16.onnx",configFile:"config.json",aliases:Object.freeze(["tsukuyomi","tsukuyomi-chan","ja-tsukuyomi","ayousanz/piper-plus-tsukuyomi-chan"])}),Object.freeze({key:"ja_JP-css10-6lang-medium",repoId:"ayousanz/piper-plus-css10-ja-6lang",onnxFile:"css10-ja-6lang-fp16.onnx",configFile:"config.json",aliases:Object.freeze(["css10","css10-6lang","css10-ja","ja-css10","ayousanz/piper-plus-css10-ja-6lang"])}),Object.freeze({key:"multilingual-zero-shot-base-zs-v1",repoId:"ayousanz/piper-plus-base",revision:"3620ed788667cb76f08bd6cf2db8152c1f4c8bd1",onnxFile:"releases/zs-v1/base.onnx",configFile:"releases/zs-v1/base.onnx.json",sha256:J1,aliases:Object.freeze(["base","zero-shot-base-zs-v1","ayousanz/piper-plus-base"])})]),Qf=new Map(X1.flatMap(e=>[e.key,...e.aliases].map(t=>[t,e])));function Q1(e){const t=`${Xs}/${e.repoId}/resolve/${e.revision??"main"}/`,n=t+e.onnxFile,i={modelUrl:n,configUrl:t+e.configFile,configFallbackUrl:null,cacheKey:e.revision?n:e.repoId};return e.sha256&&(i.sha256=e.sha256),i}const ew=[{repoId:"ayousanz/piper-plus-tsukuyomi-chan",names:["ja_JP-tsukuyomi-chan-medium","tsukuyomi","tsukuyomi-chan","ja-tsukuyomi"],lines:Object.freeze(["[piper-plus] つくよみちゃんモデルの利用条件 / Terms for the Tsukuyomi-chan model","生成した音声を使うときは「Piper Plus:つくよみちゃん」のクレジット表記が必須です。","Credit 'Piper Plus:つくよみちゃん' is required when you use the generated audio.","非公式の作品です。夢前黎様は開発・サポートに携わっていません。お問い合わせは開発者へ。","Unofficial work. Rei Yumesaki is not involved in development or support; contact the developer.","禁止事項と規約 / Terms and prohibited uses: https://huggingface.co/ayousanz/piper-plus-tsukuyomi-chan"]),files:["tsukuyomi-chan-6lang-fp16.onnx","tsukuyomi.onnx"]}],tw="(この表示は PIPER_PLUS_DISABLE_MODEL_NOTICE=1 で消せます / Set PIPER_PLUS_DISABLE_MODEL_NOTICE=1 to hide this notice.)",nw="PIPER_PLUS_DISABLE_MODEL_NOTICE",iw=/^[a-z][a-z0-9+.-]*:\/\//i;let Sl=!1;function Qs(e){var s;if(typeof e!="string"||e==="")return null;const t=iw.test(e);let n=e;t&&(n=n.split(/[?#]/,1)[0]);const i=n.split(/[/\\]/),r=i[i.length-1];for(const a of ew)if(e===a.repoId||a.names.includes(e)||((s=Qf.get(e))==null?void 0:s.repoId)===a.repoId||t&&e.includes(`/${a.repoId}/`)||a.files.includes(r))return a.lines;return null}function rw(e=H1){const t=e==null?void 0:e[nw];return typeof t!="string"?!1:["1","true","yes"].includes(t.trim().toLowerCase())}function eh(e,t={}){return!e||e.length===0||Sl||t.showModelNotice===!1||rw()?!1:(Sl=!0,(t.logger??(i=>console.warn(i)))([...e,tw].join(`
`)),!0)}function sw(e){return new Promise((t,n)=>{const i=globalThis.indexedDB.open(e,Z1);i.onupgradeneeded=r=>{const s=r.target.result;s.objectStoreNames.contains(It)||s.createObjectStore(It),s.objectStoreNames.contains(At)||s.createObjectStore(At)},i.onsuccess=()=>t(i.result),i.onerror=()=>n(i.error)})}function cn(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)})}async function kl(e,t){const n=await fetch(e);if(!n.ok)throw new Error(`Failed to fetch ${e}: ${n.status} ${n.statusText}`);if(!t||!n.body)return n.arrayBuffer();const i=n.headers.get("Content-Length"),r=i?parseInt(i,10):0,s=n.body.getReader(),a=[];let o=0;for(;;){const{done:p,value:f}=await s.read();if(p)break;a.push(f),o+=f.byteLength;const h=r>0?Math.round(o/r*100):0;t({loaded:o,total:r,percentage:h})}const u=new Uint8Array(o);let d=0;for(const p of a)u.set(p,d),d+=p.byteLength;return u.buffer}async function aw(e){const t=`${Y1}/${e}`,n=await fetch(t);if(!n.ok)throw new Error(`Failed to query HuggingFace API for "${e}": ${n.status} ${n.statusText}`);const s=((await n.json()).siblings||[]).map(h=>h.rfilename),a=s.filter(h=>h.endsWith(".onnx"));if(a.length===0)throw new Error(`No .onnx file found in repository "${e}"`);const u=a.find(h=>h.includes("fp16"))||a[0],d=`${u}.json`,p=u.slice(0,u.lastIndexOf("/")+1)+"config.json";let f;if(s.includes(d))f=d;else if(s.includes(p))f=p;else throw new Error(`No config file found in repository "${e}"; expected "${d}" or "${p}"`);return{onnxFilename:u,configFilename:f}}class ow{constructor(t={}){this._dbName=t.cachePrefix||K1,this._db=null,this._verifyOnCacheHit=t.verifyOnCacheHit||!1,this._showModelNotice=t.showModelNotice!==!1}async _getDb(){return this._db||(this._db=await sw(this._dbName)),this._db}async _computeSha256(t){if(typeof globalThis.crypto>"u"||!globalThis.crypto.subtle||typeof globalThis.crypto.subtle.digest!="function")return null;try{const n=await globalThis.crypto.subtle.digest("SHA-256",t),i=new Uint8Array(n);return Array.from(i).map(r=>r.toString(16).padStart(2,"0")).join("")}catch{return null}}async _resolveUrls(t){const n=await this._resolveLocations(t);return n.notice=Qs(t)??Qs(n.modelUrl),n}async _resolveLocations(t){const n=Qf.get(t);if(n)return Q1(n);if(/^https?:\/\//i.test(t)){const u=t,d=u+".json",p=u.lastIndexOf("/"),f=p>=0?u.substring(0,p+1)+"config.json":null;return{modelUrl:u,configUrl:d,configFallbackUrl:f,cacheKey:u}}const i=t,{onnxFilename:r,configFilename:s}=await aw(i),a=`${Xs}/${i}/resolve/main/${r}`,o=`${Xs}/${i}/resolve/main/${s}`;return{modelUrl:a,configUrl:o,configFallbackUrl:null,cacheKey:i}}async resolveUrls(t){return this._resolveUrls(t)}async loadModel(t,n={}){const{onProgress:i}=n,{modelUrl:r,configUrl:s,configFallbackUrl:a,cacheKey:o,notice:u,sha256:d}=await this._resolveUrls(t);eh(u,{showModelNotice:this._showModelNotice});const p=await this.getFromCache(o);if(p)return{...p,notice:u};let f=await fetch(s);if(f.status===404&&a&&(f=await fetch(a)),!f.ok){const b=a?`${s} and ${a}`:s;throw new Error(`Failed to fetch model config from ${b}: ${f.status} ${f.statusText}`)}const h=await f.json(),g=await kl(r,i),_=await this._computeSha256(g);if(_===null)console.warn("[piper-plus] crypto.subtle unavailable — skipping SHA-256 integrity verification. Serve over HTTPS for full integrity checks.");else{const b=d??h.sha256;if(b&&_!==b)throw new Error(`SHA-256 mismatch for downloaded model: expected ${b}, got ${_}`)}const w=(await this._getDb()).transaction(It,"readwrite").objectStore(It);return await cn(w.put({modelData:g,config:h,timestamp:Date.now(),sha256:_},o)),{modelData:g,config:h,notice:u}}async getFromCache(t){const r=(await this._getDb()).transaction(It,"readonly").objectStore(It),s=await cn(r.get(t));if(!s)return null;if(this._verifyOnCacheHit&&s.sha256){const a=await this._computeSha256(s.modelData);if(a!==null&&a!==s.sha256)return console.warn(`[piper-plus] Cached model "${t}" failed SHA-256 integrity check (expected ${s.sha256}, got ${a}). Re-downloading.`),null}return{modelData:s.modelData,config:s.config}}async getDictionaryFromCache(t){const r=(await this._getDb()).transaction(At,"readonly").objectStore(At),s=await cn(r.get(t));return s?s.data:null}async cacheDictionary(t,n){const s=(await this._getDb()).transaction(At,"readwrite").objectStore(At);await cn(s.put({data:n,timestamp:Date.now()},t))}async fetchAndCacheDictionary(t,n,i={}){const r=await this.getDictionaryFromCache(n);if(r)return r;const s=await kl(t,i.onProgress);return await this.cacheDictionary(n,s),s}async clearCache(){const n=(await this._getDb()).transaction([It,At],"readwrite");await cn(n.objectStore(It).clear()),await cn(n.objectStore(At).clear())}}let kn=null;function uw(){if(!kn){const e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)throw new Error("AudioContext is not available in this environment");kn=new e}return kn.state==="suspended"&&kn.resume().catch(e=>{typeof console<"u"&&console.warn&&console.warn("[piper-plus] AudioContext.resume() failed:",e)}),kn}function lw(e,t){const s=e.length*2,a=44,o=new ArrayBuffer(a+s),u=new DataView(o);hi(u,0,"RIFF"),u.setUint32(4,36+s,!0),hi(u,8,"WAVE"),hi(u,12,"fmt "),u.setUint32(16,16,!0),u.setUint16(20,1,!0),u.setUint16(22,1,!0),u.setUint32(24,t,!0),u.setUint32(28,t*1*2,!0),u.setUint16(32,2,!0),u.setUint16(34,16,!0),hi(u,36,"data"),u.setUint32(40,s,!0);const d=a;for(let p=0;p<e.length;p++){const f=Math.max(-1,Math.min(1,e[p])),h=f<0?f*32768:f*32767;u.setInt16(d+p*2,h,!0)}return o}function hi(e,t,n){for(let i=0;i<n.length;i++)e.setUint8(t+i,n.charCodeAt(i))}function dw(e){if(e&&Array.isArray(e.phonemes)){for(const t of e.phonemes)Object.freeze(t);Object.freeze(e.phonemes)}return Object.freeze(e)}var yt,Ct,_n;class Or{constructor(t,n=22050,i=null){pi(this,yt);pi(this,Ct);pi(this,_n);if(!(t instanceof Float32Array))throw new TypeError("samples must be a Float32Array");if(typeof n!="number"||n<=0)throw new TypeError("sampleRate must be a positive number");fi(this,yt,t),fi(this,Ct,n),fi(this,_n,i!=null?dw(i):null)}get samples(){return Ke(this,yt)}get sampleRate(){return Ke(this,Ct)}get duration(){return Ke(this,yt).length/Ke(this,Ct)}get timing(){return Ke(this,_n)}get hasTimingInfo(){return Ke(this,_n)!=null}async play(){const t=uw(),n=t.createBuffer(1,Ke(this,yt).length,Ke(this,Ct));n.copyToChannel(Ke(this,yt),0);const i=t.createBufferSource();return i.buffer=n,i.connect(t.destination),new Promise(r=>{i.onended=()=>r(),i.start()})}toBlob(){const t=this.toWav();return new Blob([t],{type:"audio/wav"})}toWav(){return lw(Ke(this,yt),Ke(this,Ct))}download(t="output.wav"){const n=this.toBlob(),i=URL.createObjectURL(n),r=document.createElement("a");r.href=i,r.download=t,r.style.display="none",document.body.appendChild(r),r.click(),setTimeout(()=>{document.body.removeChild(r),URL.revokeObjectURL(i)},100)}}yt=new WeakMap,Ct=new WeakMap,_n=new WeakMap;function cw(e){const t=new Set(e.inputNames||[]),n=(s,a,o)=>{if(!t.has(s))return null;if(!Array.isArray(e.inputMetadata))throw new Error("ONNX inputMetadata is required for speaker inputs; use onnxruntime-web >=1.22.0.");const u=e.inputMetadata.find(p=>p.name===s);if(!u)throw new Error(`${s}: missing ONNX input metadata.`);if(u.isTensor===!1||u.type!==a||!Array.isArray(u.shape)||!o.includes(u.shape.length))throw new Error(`${s}: expected ${a} tensor of rank ${o.join(" or ")}.`);const d=u.shape[0];if(d!==1&&typeof d!="string")throw new Error(`${s}: only batch size 1 is supported; declared ${d}.`);return{shape:[...u.shape]}},i=n("speaker_embedding","float32",[2]);if(i){const s=i.shape[1];if(typeof s!="string"&&(!Number.isSafeInteger(s)||s<=0))throw new Error(`speaker_embedding: invalid declared dimension ${s}.`)}const r=n("speaker_embedding_mask","int64",[1,2]);if(r&&r.shape.length===2&&r.shape[1]!==1)throw new Error("speaker_embedding_mask: expected shape [batch, 1].");return{embedding:i,mask:r}}function Tl(e,t,n){const i=n!=null,{embedding:r,mask:s}=t;if(i&&!(n instanceof Float32Array))throw new TypeError("speaker_embedding must be a Float32Array.");if(i&&!r)throw new Error("speaker_embedding is not an input of the loaded model.");const a={};if(r){const o=r.shape[1],u=typeof o=="string";if(!i&&u)throw new Error("speaker_embedding has a dynamic dimension; provide an explicit speakerEmbedding.");const d=u?n.length:o;if(i&&(n.length===0||n.length!==d))throw new Error(`speaker_embedding: expected ${d} values, got ${n.length}.`);if(i&&!n.every(Number.isFinite))throw new Error("speaker_embedding must contain only finite values.");a.speaker_embedding=new e.Tensor("float32",i?n:new Float32Array(d),[1,d])}return s&&(a.speaker_embedding_mask=new e.Tensor("int64",new BigInt64Array([i?1n:0n]),s.shape.length===1?[1]:[1,1])),a}const pw={"a:":"","i:":"","u:":"","e:":"","o:":"",cl:"",ky:"",kw:"",gy:"",gw:"",sh:"",ch:"",ts:"",ny:"",hy:"",my:"",ry:"",ty:"",dy:"",by:"",py:"",N_m:"",N_n:"",N_ng:"",N_uvular:""},fw=/-([^-+]+)\+/,hw=/\/A:([\d-]+)\+/,Il=/\+([0-9]+)\+/,mw=/\+([0-9]+)\//,gw=new Set(["_","#","[","]","^","$","?","?!","?.","?~"]);function yw(e){const t=[];for(let n=0;n<e.length;n++){if(e[n]!=="N"){t.push(e[n]);continue}let i=null;for(let r=n+1;r<e.length;r++)if(!gw.has(e[r])){i=e[r];break}i===null?t.push("N_uvular"):["m","my","b","by","p","py"].includes(i)?t.push("N_m"):["n","ny","t","ty","d","dy","ts","ch"].includes(i)?t.push("N_n"):["k","ky","kw","g","gy","gw"].includes(i)?t.push("N_ng"):t.push("N_uvular")}return t}function _w(e){return e.map(t=>pw[t]||t)}function ww(e){const t=e.split(`
`).filter(a=>a.trim()),n=[],i=[];for(let a=0;a<t.length;a++){const o=t[a],u=o.match(fw);if(!u)continue;const d=u[1];if(d==="sil"){a===0?(n.push("^"),i.push(null)):a===t.length-1&&(n.push("$"),i.push(null));continue}if(d==="pau"){n.push("_"),i.push(null);continue}const p=o.match(hw),f=o.match(Il),h=o.match(mw);let g=null,_=null,$=null;if(p&&f&&h&&(g=parseInt(p[1],10),_=parseInt(f[1],10),$=parseInt(h[1],10)),n.push(d),i.push(g!==null?{a1:g,a2:_,a3:$}:null),g===null)continue;let E=-1;if(a<t.length-1){const w=t[a+1].match(Il);w&&(E=parseInt(w[1],10))}g===0&&E===_+1&&(n.push("]"),i.push(null)),_===$&&E===1&&(n.push("#"),i.push(null)),_===1&&E===2&&(n.push("["),i.push(null))}const r=yw(n);return{tokens:_w(r),prosody:i}}const bw=/[\u000B\u000C\u0085]/g,$w=/[\u0000-\u0008\u000E-\u001F\u007F-\u0084\u0086-\u009F]/g;function Ie(e){return typeof e!="string"?e:e.replace(bw," ").replace($w,"")}const Al=["char.bin","matrix.bin","sys.dic","unk.dic","left-id.def","pos-id.def","rewrite.def","right-id.def"];class vw{constructor(t={}){this._openjtalkModule=t.openjtalkModule||null,this._jaDict=t.jaDict||null,this._initialized=!1}get initialized(){return this._initialized}async initialize(t={}){const n=this._openjtalkModule||t.openjtalkModule,i=this._jaDict||t.jaDict;if(!n)throw new Error("openjtalkModule is required. Pass it via new JapaneseG2P({ openjtalkModule }) or initialize({ openjtalkModule }).");this._openjtalkModule=n,i&&this._loadDict(i);const r=n.allocateUTF8("/dict"),s=n._openjtalk_initialize(r);if(n._free(r),s!==0)throw new Error(`OpenJTalk initialization failed with code: ${s}`);this._initialized=!0}phonemize(t){t=Ie(t);const{tokens:n}=this._synthesizeLabelsAndExtract(t);return{tokens:n,prosody:n.map(()=>null)}}phonemizeWithProsody(t){return t=Ie(t),this._synthesizeLabelsAndExtract(t)}dispose(){this._openjtalkModule&&this._openjtalkModule._openjtalk_clear&&this._openjtalkModule._openjtalk_clear(),this._initialized=!1}_synthesizeLabelsAndExtract(t){if(!this._initialized)throw new Error("JapaneseG2P is not initialized. Call initialize() first.");const n=this._openjtalkModule,i=n.allocateUTF8(t),r=n._openjtalk_synthesis_labels(i),s=n.UTF8ToString(r);if(n._openjtalk_free_string(r),n._free(i),s.startsWith("ERROR:"))throw new Error(`OpenJTalk synthesis failed: ${s}`);return ww(s)}_loadDict(t){const n=this._openjtalkModule,i=t.dictFiles||t.dictData;if(!i)throw new Error("jaDict must have { dictFiles: { [filename]: ArrayBuffer } }.");const r=Al.filter(s=>!(i[s]instanceof ArrayBuffer));if(r.length>0)throw new Error(`Missing required dictionary files: ${r.join(", ")}. All 8 OpenJTalk dictionary files must be provided.`);try{n.FS.mkdir("/dict")}catch{}for(const s of Al)n.FS.writeFile(`/dict/${s}`,new Uint8Array(i[s]))}}const xw="modulepreload",Ew=function(e,t){return new URL(e,t).href},Cl={},ea=function(t,n,i){let r=Promise.resolve();if(n&&n.length>0){let a=function(p){return Promise.all(p.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),d=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));r=a(n.map(p=>{if(p=Ew(p,i),p in Cl)return;Cl[p]=!0;const f=p.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(!!i)for(let $=o.length-1;$>=0;$--){const E=o[$];if(E.href===p&&(!f||E.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${h}`))return;const _=document.createElement("link");if(_.rel=f?"stylesheet":xw,f||(_.as="script"),_.crossOrigin="",_.href=p,d&&_.setAttribute("nonce",d),document.head.appendChild(_),f)return new Promise(($,E)=>{_.addEventListener("load",$),_.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${p}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return t().catch(s)})};let zt=null,mi=null;const Sw="../../data/cmudict_data.json";function Ia(e){if(e instanceof Map)return e;if(!e||typeof e!="object")throw new TypeError("CMU dictionary must be an object mapping words to ARPAbet strings");const t=new Map;for(const[n,i]of Object.entries(e))typeof i=="string"&&t.set(n,i);return t}function th(){return zt?Promise.resolve(zt):(mi||(mi=ea(()=>import("./cmudict_data-BsB-DyDL.js"),[],import.meta.url).then(e=>(zt??(zt=Ia(e.default)),zt),e=>{throw mi=null,e})),mi)}function kw(){var i;if(zt)return zt;const e=(i=globalThis.process)==null?void 0:i.getBuiltinModule;if(typeof e!="function")return null;let t;try{t=new URL(Sw,import.meta.url)}catch{return null}const n=e.call(globalThis.process,"node:fs");return t.protocol!=="file:"||!n||typeof n.readFileSync!="function"?null:(zt=Ia(JSON.parse(n.readFileSync(t,"utf8"))),zt)}const Tw=/([0-9][0-9,]+[0-9])/g,Iw=/£([0-9,]*[0-9]+)/g,Aw=/\$([0-9.,]*[0-9]+)/g,Cw=/([0-9]+\.[0-9]+)/g,zw=/[0-9]+(st|nd|rd|th)/g,Ow=/[0-9]+/g,Pw=/\s+,/g,Rw=/, (\S+)\s+$/,Nw=/\s+/g,rr=["","one","two","three","four","five","six","seven","eight","nine"],Dw=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],Mw=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"],wn=[" "," thousand"," million"," billion"," trillion"," quadrillion"," quintillion"],Bw=["zero","one","two","three","four","five","six","seven","eight","nine"],Lw=[["ty","tieth"],["one","first"],["two","second"],["three","third"],["five","fifth"],["eight","eighth"],["nine","ninth"],["twelve","twelfth"]];function Uw(e){let t=e.replace(Tw,(n,i)=>i.replace(/,/g,""));return t=t.replace(Iw,"$1 pounds"),t=t.replace(Aw,(n,i)=>Fw(i)),t=t.replace(Cw,(n,i)=>i.replace(/\./g," point ")),t=t.replace(zw,n=>Ww(n)),t.replace(Ow,n=>jw(n))}function Vi(e){const t=e.replace(/[^0-9]/g,"").replace(/^0+/,"");return t===""?"0":t}function Fw(e){const t=e.split(".");if(t.length>2)return`${e} dollars`;const n=Vi(t[0]??""),i=Vi(t[1]??""),r=n==="1"?"dollar":"dollars",s=i==="1"?"cent":"cents";return n!=="0"&&i!=="0"?`${n} ${r}, ${i} ${s}`:n!=="0"?`${n} ${r}`:i!=="0"?`${i} ${s}`:"zero dollars"}function Ww(e){return Vw(Hi(Vi(e.slice(0,-2)),"and"))}function jw(e){const t=Vi(e);if(t.length===4){const n=Number(t);if(n>1e3&&n<3e3)return Gw(n)}return Hi(t,"")}function Gw(e){if(e===2e3)return"two thousand";if(e>2e3&&e<2010)return`two thousand ${Hi(String(e%100),"and")}`;if(e%100===0)return`${Hi(String(e/100),"and")} hundred`;const t=e%100,n=t<10?`oh ${rr[t]}`:Kn(Math.floor(t/10),t%10,0).trimEnd(),i=Math.floor(e/100);return`${Kn(Math.floor(i/10),i%10,0).trimEnd()} ${n}`}function Kn(e,t,n){if(e===1)return`${Dw[t]}${wn[n]}`;const i=e>0&&t>0?"-":"";return`${Mw[e]}${i}${rr[t]}${wn[n]}`}function qw(e,t,n,i,r){if(e>0){const s=t>0||n>0?` ${r} `:"";return`${rr[e]} hundred${s}${Kn(t,n,0)}${wn[i]}, `}return t>0||n>0?`${Kn(t,n,0)}${wn[i]}, `:""}function Hi(e,t){if(e==="0")return"zero";if(e==="1")return"one";const n=[...e].map(a=>a.charCodeAt(0)-48);if(n.length>3*wn.length)return n.map(a=>Bw[a]).join(" ");const i=Math.floor(n.length/3),r=n.length%3;let s="";r===2?s+=`${Kn(n[0],n[1],i)}, `:r===1&&(s+=`${rr[n[0]]}${wn[i]}, `);for(let a=0;a<i;a++){const o=r+3*a;s+=qw(n[o],n[o+1],n[o+2],i-1-a,t)}return s.endsWith(", ")&&(s=s.slice(0,-2)),s=s.replace(Pw,","),s=s.replace(Rw,(a,o)=>` ${t} ${o}`),s.replace(Nw," ").trim()}function Vw(e){for(const[t,n]of Lw)if(e.endsWith(t))return e.slice(0,-t.length)+n;return`${e}th`}const Hw="AAAAAA-CEEEEIIII-NOOOOO--UUUUY--aaaaaa-ceeeeiiii-nooooo--uuuuy-yAaAaAaCcCcCcCcDd--EeEeEeEeEeGgGgGgGgHh--IiIiIiIiI---JjKk-LlLlLl----NnNnNn---OoOoOo--RrRrRrSsSsSsSsTtTt--UuUuUuUuUuUuWwYyYZzZzZz---------------------------------Oo-------------Uu----------------------------AaIiOoUuUuUuUuUu-AaAa----GgKkOoOo--j---Gg--NnAa----AaAaEeEeIiIiOoOoRrRrUuUuSsTt--Hh------AaEeOoOoOoOoYy----------------------------",Kw="AaBbBbBbCcDdDdDdDdDdEeEeEeEeEeFfGgHhHhHhHhHhIiIiKkKkKkLlLlLlLlMmMmMmNnNnNnNnOoOoOoOoPpPpRrRrRrRrSsSsSsSsSsTtTtTtTtUuUuUuUuUuVvVvWwWwWwWwWwXxXxYyZzZzZzhtwy------AaAaAaAaAaAaAaAaAaAaAaAaEeEeEeEeEeEeEeEeIiIiOoOoOoOoOoOoOoOoOoOoOoOoUuUuUuUuUuUuUuYyYyYyYy------",Zw=/^[\t\n\v\f\r \u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000]$/,Yw=/^[A-Za-z '.,?!-]$/;function Jw(e){let t="-";return e>=192&&e<=591?t=Hw[e-192]??"-":e>=7680&&e<=7935?t=Kw[e-7680]??"-":e===8490?t="K":e===8491&&(t="A"),t==="-"?null:t}function Xw(e){let t="";for(const n of e){let i=n;if(Zw.test(n))i=" ";else{const r=n.codePointAt(0)??0;r>127&&(i=Jw(r)??"")}i&&Yw.test(i)&&(t+=i)}return t}function yn(e){return e>="a"&&e<="z"||e>="A"&&e<="Z"}function Qw(e){return yn(e)||e>="0"&&e<="9"}function eb(e){let t="",n=0;for(;n<e.length;){const i=e[n];let r=n+1;for(;r<e.length&&e[r]===i;)r++;t+=i.repeat(Qw(i)?r-n:Math.min(r-n,3)),n=r}return t}function ta(e,t){let n=t;for(;n<e.length&&yn(e[n]);)n++;return n}function tb(e,t){let n=ta(e,t);if(n===t)return null;const i=[];for(;n+1<e.length&&(e[n]==="."||e[n]==="-")&&yn(e[n+1]);){const r=ta(e,n+1);i.push([e[n],n+1,r]),n=r}for(let r=Math.min(i.length-1,126);r>=0;r--){const[s,a,o]=i[r];if(s==="."&&o-a>=2&&o-a<=13)return o}return null}function nb(e,t){if(!yn(e[t]))return null;let n=t+1;for(;n<e.length&&(yn(e[n])||e[n]==="'"||e[n]==="-");)n++;for(let i=n-1;i>=t+2;i--)if(yn(e[i]))return i+1;return null}function ib(e,t){if(e[t]!==".")return null;let n=null,i=t+1;for(;;){let r=i;for(;r<e.length&&e[r]===" ";)r++;if(r<e.length&&e[r]===".")n=r+1,i=r+1;else return n}}function rb(e){const t=eb(e),n=[];let i=0;for(;i<t.length;){if(t[i]===" "){i++;continue}let r=tb(t,i)??nb(t,i);if(r===null){const s=ta(t,i);r=s>i?s:ib(t,i)??i+1}n.push(t.slice(i,r)),i=r}return n}function sb(e){let t=Xw(Uw(e));return t=t.replace(/i\.e\./gi,"that is"),t=t.replace(/e\.g\./gi,"for example"),rb(t)}const zl={AA:"ɑ",AE:"æ",AH:"ʌ",AO:"ɔː",AW:"aʊ",AY:"aɪ",B:"b",CH:"tʃ",D:"d",DH:"ð",EH:"ɛ",ER:"ɚ",EY:"eɪ",F:"f",G:"ɡ",HH:"h",IH:"ɪ",IY:"iː",JH:"dʒ",K:"k",L:"l",M:"m",N:"n",NG:"ŋ",OW:"oʊ",OY:"ɔɪ",P:"p",R:"ɹ",S:"s",SH:"ʃ",T:"t",TH:"θ",UH:"ʊ",UW:"uː",V:"v",W:"w",Y:"j",Z:"z",ZH:"ʒ"},ab="ə",ob=new Set([",",".",";",":","!","?"]),ub=new Set(["a","an","the","i","me","my","mine","myself","you","your","yours","yourself","he","him","his","himself","she","her","hers","herself","it","its","itself","we","us","our","ours","ourselves","they","them","their","theirs","themselves","am","is","are","was","were","be","been","being","have","has","had","having","do","does","did","will","would","shall","should","can","could","may","might","must","at","by","for","from","in","of","on","to","with","about","after","before","between","into","through","under","and","but","or","nor","so","yet","if","that","than","when","while","as","because","since","not","no"]);function lb(e){return(e.match(/[a-zA-Z']+/g)??[]).map(t=>t.toLowerCase())}function db(e){return e.length===1&&ob.has(e)}const cb=new Map([["a","EY1"],["b","B IY1"],["c","S IY1"],["d","D IY1"],["e","IY1"],["f","EH1 F"],["g","JH IY1"],["h","EY1 CH"],["i","AY1"],["j","JH EY1"],["k","K EY1"],["l","EH1 L"],["m","EH1 M"],["n","EH1 N"],["o","OW1"],["p","P IY1"],["q","K Y UW1"],["r","AA1 R"],["s","EH1 S"],["t","T IY1"],["u","Y UW1"],["v","V IY1"],["w","D AH1 B AH0 L Y UW0"],["x","EH1 K S"],["y","W AY1"],["z","Z IY1"]]);function Ol(e){return e>="A"&&e<="Z"}function gi(e){return e>="a"&&e<="z"}function pb(e){const t=(r,s)=>{let a=r;for(;a<e.length&&s(e[a]);)a++;return a},n=[];let i=0;for(;i<e.length;)if(Ol(e[i])){const r=t(i,Ol),s=r<e.length&&gi(e[r]);if(s&&r-i>=2)n.push(e.slice(i,r-1)),i=r-1;else if(s){const a=t(r,gi);n.push(e.slice(i,a)),i=a}else n.push(e.slice(i,r)),i=r}else if(gi(e[i])){const r=t(i,gi);n.push(e.slice(i,r)),i=r}else i++;return n}function fb(e){return e.split(/\s+/).filter(t=>t).map(t=>{const n=t[t.length-1];return t.length>1&&(n==="0"||n==="1"||n==="2")?[t.slice(0,-1),Number(n)]:[t,-1]})}function hb(e){const t=[];let n=0;for(;n<e.length;){const[i,r]=e[n],s=e[n+1];if(i==="AA"&&s&&s[0]==="R"&&s[1]===-1){t.push(["ɑːɹ",r]),n+=2;continue}i==="ER"&&r===1?t.push(["ɜː",r]):i==="AH"&&r===0?t.push([ab,r]):Object.hasOwn(zl,i)&&t.push([zl[i],r]),n+=1}return t}function mb(e,t){const n=e.length,i=(s,a)=>{const o=t.get(s);return o===void 0?null:`${o} ${a}`},r=s=>s.length>=2&&s[s.length-1]===s[s.length-2];if(n>4&&e.endsWith("ing")){const s=e.slice(0,-3),a=i(s,"IH0 NG")??(r(s)?i(s.slice(0,-1),"IH0 NG"):null)??i(`${s}e`,"IH0 NG");if(a!==null)return a}if(n>3&&e.endsWith("ed")){const s=e.slice(0,-2),a=i(s,"D")??(r(s)?i(s.slice(0,-1),"D"):null)??i(e.slice(0,-1),"D");if(a!==null)return a}if(n>2&&e.endsWith("s")){const s=(n>4&&e.endsWith("ies")?i(`${e.slice(0,-3)}y`,"Z"):null)??(n>3&&e.endsWith("es")?i(e.slice(0,-2),"IH0 Z"):null)??i(e.slice(0,-1),"Z");if(s!==null)return s}if(n>3&&e.endsWith("er")){const s=e.slice(0,-2),a=i(s,"ER0")??(r(s)?i(s.slice(0,-1),"ER0"):null);if(a!==null)return a}if(n>3&&e.endsWith("ly")){const s=i(e.slice(0,-2),"L IY0")??(n>4&&e[n-3]==="i"?i(`${e.slice(0,-3)}y`,"L IY0"):null);if(s!==null)return s}return n>4&&e.endsWith("est")?i(e.slice(0,-3),"AH0 S T"):null}const gb="EnglishG2P: the CMU dictionary is not loaded. Call `await englishG2P.initialize()` (EnglishG2P.create() and G2P.create() do this) before phonemizing, or pass a preloaded dictionary as `new EnglishG2P({ cmuDict })`.";class Aa{constructor(t={}){this._options=t,this._dict=t.cmuDict?Ia(t.cmuDict):null}static async create(t={}){const n=new Aa(t);return await n.initialize(),n}async initialize(){return this._dict||(this._dict=await th()),this}get isInitialized(){return this._dict!==null}_requireDict(){if(!this._dict&&(this._dict=kw(),!this._dict))throw new Error(gb);return this._dict}_lookup(t){const n=this._requireDict(),i=t.toLowerCase();return n.get(i)??mb(i,n)}_wordArpabet(t){const n=this._lookup(t);if(n!==null)return n;const i=a=>{const o=a.map(u=>this._wordArpabet(u)).filter(u=>u!==null);return o.length>0?o.join(" "):null};if(t.includes("-")||t.includes("."))return i(t.split(/[-.]/).filter(a=>a));if(t.includes("'"))return this._wordArpabet(t.replace(/'/g,""));const r=pb(t);if(r.length>1)return i(r);const s=[...t.toLowerCase()].map(a=>cb.get(a)).filter(a=>a!==void 0);return s.length>0?s.join(" "):null}_phonemize(t){const n=[],i=[];if(!t||typeof t!="string")return{tokens:n,prosody:i};const r=sb(t),s=lb(t);let a=!1,o=0;for(const u of r){const d=db(u);let p;if(/[A-Za-z]/.test(u)){const h=this._wordArpabet(u);if(h===null)continue;p=hb(fb(h))}else p=[[u,-1]];d||(o<s.length&&(ub.has(s[o])&&(p=p.map(([h,g])=>[h,g>=1?0:g])),o+=1),a&&(n.push(" "),i.push({a1:0,a2:0,a3:0})));const f=p.reduce((h,[g])=>h+[...g].length,0);for(const[h,g]of p){const _=g===1?2:g===2?1:0;g===1?(n.push("ˈ"),i.push({a1:0,a2:_,a3:f})):g===2&&(n.push("ˌ"),i.push({a1:0,a2:_,a3:f}));for(const $ of h)n.push($),i.push({a1:0,a2:_,a3:f})}a=!0}return{tokens:n,prosody:i}}phonemize(t){t=Ie(t);const{tokens:n}=this._phonemize(t);return{tokens:n,prosody:new Array(n.length).fill(null)}}phonemizeWithProsody(t){return t=Ie(t),this._phonemize(t)}}class Pl{constructor(t,n){this._single=t,this._phrases=n}lookupChar(t){const n=String(t);if(!Object.hasOwn(this._single,n))return null;let i=this._single[n];return Array.isArray(i)&&(i=i[0]),typeof i!="string"||i===""?null:i.split(",")[0]}lookupPhrase(t){if(!Object.hasOwn(this._phrases,t))return null;const n=this._phrases[t];let i=[];if(typeof n=="string")i=n.split(/\s+/).filter(r=>r!=="");else if(Array.isArray(n))for(const r of n)typeof r=="string"?i.push(r):Array.isArray(r)&&typeof r[0]=="string"&&i.push(r[0]);return i.length>0?i:null}}function Rl(e,t){let n=e;if(typeof n=="string"?n=JSON.parse(n):(n instanceof Uint8Array||n instanceof ArrayBuffer)&&(n=JSON.parse(new TextDecoder().decode(n))),n===null||typeof n!="object"||Array.isArray(n))throw new TypeError(`pinyinDict.${t} must be a JSON object (or its JSON text)`);return n}function Ki(e){if(e instanceof Pl)return e;if(e===null||typeof e!="object")throw new TypeError("pinyinDict must be { single, phrases }");return new Pl(Rl(e.single,"single"),Rl(e.phrases,"phrases"))}let yi=null,Nl=null;function nh(){return yi||(yi=Promise.all([ea(()=>import("./pinyin_single-Dw5EjNuk.js"),[],import.meta.url),ea(()=>import("./pinyin_phrases-C4eXQjSs.js"),[],import.meta.url)]).then(([e,t])=>(Nl=Ki({single:e.default,phrases:t.default}),Nl),e=>{throw yi=null,new Error(`@piper-plus/g2p: failed to load the bundled pinyin dictionaries (data/pinyin_single.json, data/pinyin_phrases.json): ${(e==null?void 0:e.message)??e}. Pass pinyinDict to G2P.create() / ChineseG2P, or leave "zh" out of languages.`,{cause:e})})),yi}const yb=new Map([["b","p"],["p","pʰ"],["m","m"],["f","f"],["d","t"],["t","tʰ"],["n","n"],["l","l"],["g","k"],["k","kʰ"],["h","x"],["j","tɕ"],["q","tɕʰ"],["x","ɕ"],["zh","tʂ"],["ch","tʂʰ"],["sh","ʂ"],["r","ɻ"],["z","ts"],["c","tsʰ"],["s","s"]]),Dl=new Map([["a","a"],["o","o"],["e","ɤ"],["i","i"],["u","u"],["ü","y_vowel"],["v","y_vowel"],["ai","aɪ"],["ei","eɪ"],["ao","aʊ"],["ou","oʊ"],["an","an"],["en","ən"],["ang","aŋ"],["eng","əŋ"],["ong","uŋ"],["er","ɚ"],["ia","ia"],["ie","iɛ"],["iao","iaʊ"],["iu","iou"],["iou","iou"],["ian","iɛn"],["in","in"],["iang","iaŋ"],["ing","iŋ"],["iong","iuŋ"],["ua","ua"],["uo","uo"],["uai","uaɪ"],["ui","ueɪ"],["uei","ueɪ"],["uan","uan"],["un","uən"],["uen","uən"],["uang","uaŋ"],["ueng","uəŋ"],["üe","yɛ"],["ve","yɛ"],["üan","yɛn"],["van","yɛn"],["ün","yn"],["vn","yn"],["-i_retroflex","ɻ̩"],["-i_alveolar","ɨ"]]),_b=["zh","ch","sh","b","p","m","f","d","t","n","l","g","k","h","j","q","x","r","z","c","s"],wb=new Set(["zh","ch","sh","r"]),bb=new Set(["z","c","s"]),ih=new Map([["。","."],["，",","],["！","!"],["？","?"],["、",","],["；",";"],["：",":"],["…","."],["—",","],["“",'"'],["”",'"'],["‘","'"],["’","'"]]),$b=new Set([",",".",";",":","!","?",...ih.keys()]),vb=new RegExp("^\\p{White_Space}$","u"),xb=new RegExp("^\\p{Alphabetic}$","u"),Eb=/^[0-9]$/;function rh(e){return e>=19968&&e<=40959||e>=13312&&e<=19903}function na(e){const t=e.replaceAll("v","ü");if(t.startsWith("yu"))return`ü${t.slice(2)}`;if(t.startsWith("y")){const n=t.slice(1);return n.startsWith("i")?n:`i${n}`}if(t.startsWith("w")){const n=t.slice(1);return n.startsWith("u")?n:`u${n}`}return t}function Sb(e){for(const t of _b)if(e.startsWith(t)){let n=e.slice(t.length);if(n==="i"){if(wb.has(t))return[t,"-i_retroflex"];if(bb.has(t))return[t,"-i_alveolar"]}return(t==="j"||t==="q"||t==="x")&&n.startsWith("u")&&(n=`ü${n.slice(1)}`),[t,n]}return["",e]}function sh(e,t){const[n,i]=Sb(e),r=[];if(n!==""){const s=yb.get(n);s!==void 0&&r.push(s)}if(i!==""){const s=Dl.get(i);if(s!==void 0)r.push(s);else for(const a of i)a>="a"&&a<="z"&&r.push(Dl.get(a)??a)}return t>=1&&t<=5&&r.push(`tone${t}`),r}function ia(e){const t=e.charCodeAt(e.length-1);return t>=49&&t<=53?[e.slice(0,-1),t-48]:[e,5]}function kb(e){for(let t=0;t+1<e.length;t++){const n=e[t].tone,i=e[t+1].tone;if(n===3&&i===3){e[t].tone=2;continue}if(e[t].syllable==="i"&&n===1){i===4?e[t].tone=2:i>=1&&i<=3&&(e[t].tone=4);continue}e[t].syllable==="bu"&&n===4&&i===4&&(e[t].tone=2)}}function Tb(e){const t=new Map;let n=[];const i=()=>{n.forEach((r,s)=>t.set(r,[s+1,n.length])),n=[]};return e.forEach((r,s)=>{rh(r.codePointAt(0))?n.push(s):n.length>0&&i()}),n.length>0&&i(),t}function Ib(e,t){const n=[];let i=0;for(;i<e.length;){if(!rh(e[i].codePointAt(0))){n.push({isChinese:!1,syllable:"",tone:0}),i++;continue}let r=!1;for(let a=Math.min(e.length-i,8);a>=2;a--){const o=t.lookupPhrase(e.slice(i,i+a).join(""));if(o){for(let u=0;u<a;u++){const[d,p]=u<o.length?ia(o[u]):["",5];n.push({isChinese:!0,syllable:na(d),tone:p})}i+=a,r=!0;break}}if(r)continue;const s=t.lookupChar(e[i].codePointAt(0));if(s!==null){const[a,o]=ia(s);n.push({isChinese:!0,syllable:na(a),tone:o})}else n.push({isChinese:!1,syllable:"",tone:0});i++}return n}function Ab(e){let t=0;for(;t<e.length;){if(!e[t].isChinese){t++;continue}const n=t;for(;t<e.length&&e[t].isChinese;)t++;t-n>=2&&kb(e.slice(n,t))}}function Cb(e,t){const n=Array.from(e),i=Tb(n),r=Ib(n,t);Ab(r);const s=[],a=[];return r.forEach((o,u)=>{const d=n[u];if(!o.isChinese){const $=ih.get(d);$!==void 0?(s.push($),a.push(null)):$b.has(d)?(s.push(d),a.push(null)):vb.test(d)?(s.push(" "),a.push({a1:0,a2:0,a3:0})):(Eb.test(d)||xb.test(d))&&(s.push(d),a.push({a1:0,a2:0,a3:1}));return}let p=o.syllable;const f=p.length>1&&p!=="er"&&p.endsWith("r");f&&(p=p.slice(0,-1));const h=sh(p,o.tone);f&&h.length>0&&(h[h.length-1].startsWith("tone")?h.splice(h.length-1,0,"ɚ"):h.push("ɚ"));const[g,_]=i.get(u)??[1,1];for(const $ of h)s.push($),a.push({a1:o.tone,a2:g,a3:_})}),{tokens:s,prosody:a}}function zb(e){const t=[],n=[];for(const i of e){const[r,s]=ia(i);for(const a of sh(na(r),s))t.push(a),n.push({a1:s,a2:1,a3:1})}return{tokens:t,prosody:n}}const Ob=1,Pb="ZH-EN code-switching loanword dictionary. Maps English acronyms, loanwords, and individual letters to Mandarin pinyin syllables for phonemization in Chinese-context mixed text.",Rb={license:"MIT",schema:"Each entry maps a token to a list of pinyin syllables with tone numbers (e.g. 'ji4' = tone 4). letter_fallback covers A-Z for tokens not in acronyms or loanwords. All pinyin syllables MUST use standard Mandarin pinyin so that phonemize_from_pinyin_syllables can convert them to IPA without errors.",lookup_priority:"case-sensitive loanwords -> uppercase acronyms -> letter_fallback (char by char on uppercased text)"},Nb={GPS:["ji4","pi4","ai1","si4"],USB:["you1","ai1","si4","bi4"],CPU:["si4","pi4","you1"],GPU:["ji4","pi4","you1"],AI:["ei1","ai4"],API:["ei1","pi4","ai4"],URL:["you1","a4","er2","ai1","er2"],SDK:["ai1","si4","di4","kei4"],HTML:["ai1","chi4","ti4","ai1","mu5","ai1","er2"],CSS:["si4","ai1","si4","ai1","si4"],JS:["jie4","ai1","si4"],CSV:["si4","ai1","si4","wei1"],PDF:["pi4","di4","ai1","fu2"],XML:["ai4","ke4","si1","ai1","mu5","ai1","er2"],SQL:["ai1","si4","kiu1","ai1","er2"],UI:["you1","ai4"],UX:["you1","ai4","ke4","si1"],DNS:["di4","en1","ai1","si4"],IP:["ai4","pi4"],TCP:["ti4","si4","pi4"],UDP:["you1","di4","pi4"],SSH:["ai1","si4","ai1","si4","ai1","chi4"],SSL:["ai1","si4","ai1","si4","ai1","er2"],TLS:["ti4","ai1","er2","ai1","si4"],VPN:["wei1","pi4","en1"],NPC:["en1","pi4","si4"],RPG:["a4","er2","pi4","ji4"],FPS:["ai1","fu2","pi4","ai1","si4"],CEO:["si4","yi1","ou1"],CFO:["si4","ai1","fu2","ou1"],CTO:["si4","ti4","ou1"],COO:["si4","ou1","ou1"],PR:["pi4","a4","er2"],HR:["ai1","chi4","a4","er2"],KPI:["kei4","pi4","ai4"],ROI:["a4","er2","ou1","ai4"],OKR:["ou1","kei4","a4","er2"],CRM:["si4","a4","er2","ai1","mu5"],ERP:["yi1","a4","er2","pi4"],IOT:["ai4","ou1","ti4"],AR:["ei1","a4","er2"],VR:["wei1","a4","er2"],MR:["ai1","mu5","a4","er2"],ML:["ai1","mu5","ai1","er2"],DL:["di4","ai1","er2"],NLP:["en1","ai1","er2","pi4"],LED:["ai1","er2","yi1","di4"],LCD:["ai1","er2","si4","di4"],OLED:["ou1","ai1","er2","yi1","di4"],PHP:["pi4","ai1","chi4","pi4"],PNG:["pi4","en1","ji4"],JPG:["jie4","pi4","ji4"],MP3:["ai1","mu5","pi4","san1"],MP4:["ai1","mu5","pi4","si4"],FBI:["ai1","fu2","bi4","ai4"],CIA:["si4","ai4","ei1"],NBA:["en1","bi4","ei1"],UN:["you1","en1"],EU:["yi1","you1"],UK:["you1","kei4"],US:["you1","ai1","si4"],USA:["you1","ai1","si4","ei1"],ATM:["ei1","ti4","ai1","mu5"],PIN:["pi4","ai4","en1"],FAQ:["ai1","fu2","ei1","kiu1"],WTO:["shuang1","bi3","you1","ti4","ou1"]},Db={Python:["pai4","sen1"],iPhone:["ai4","feng1"],iPad:["ai4","pa4"],ChatGPT:["chai4","ti2","ji4","pi4","ti4"],Java:["jia3","wa3"],Google:["gu3","ge1"],Facebook:["fei4","si1","bu4","ke4"],Microsoft:["wei2","ruan3"],Twitter:["tui1","te4"],YouTube:["you1","tu4","bei4"],WhatsApp:["hua2","ci2","a1","pu1"],WeChat:["wei1","xin4"],TikTok:["ti4","ke4","ti4","ke4"],Linux:["li4","nei4","ke4","si1"],Docker:["dao4","ke4"],Kubernetes:["ku4","bo2","nei4","ti4","si1"],GitHub:["ji2","te4","ha2","bu4"],Slack:["si1","la1","ke4"],Zoom:["zu4","mu3"],Spotify:["si1","bo1","ti4","fei1"],Netflix:["nai4","fei1"],Amazon:["ya4","ma3","xun4"],Tesla:["te4","si1","la1"],Bitcoin:["bi3","te4","bi4"],Ethereum:["yi3","tai4","fang1"],Discord:["di2","si1","ke1","de2"],Reddit:["rui4","di2","te4"],Steam:["si1","ti4","mu3"],Minecraft:["mai4","ke4","la1","fu1","te4"],Excel:["yi1","ke4","sai1","er3"],Word:["wo4","de2"],PowerPoint:["pao4","wei4","pin3","te4"],Skype:["si1","kai1","pu3"],LinkedIn:["ling3","ying1"],Android:["an1","zhuo2"],iOS:["ai4","ou1","ai1","si4"],macOS:["ma3","ke4","ou1","ai1","si4"],Windows:["wen2","duo1","si1"],Apple:["a1","pou1"],Office:["ao4","fei1","si1"]},Mb={A:["ei1"],B:["bi4"],C:["si4"],D:["di4"],E:["yi1"],F:["ai1","fu2"],G:["ji4"],H:["ai1","chi4"],I:["ai4"],J:["jie4"],K:["kei4"],L:["ai1","er2"],M:["ai1","mu5"],N:["en1"],O:["ou1"],P:["pi4"],Q:["kiu1"],R:["a4","er2"],S:["ai1","si4"],T:["ti4"],U:["you1"],V:["wei1"],W:["shuang1","bi3","you1"],X:["ai4","ke4","si1"],Y:["wai4"],Z:["zi4"]},Bb={version:Ob,description:Pb,metadata:Rb,acronyms:Nb,loanwords:Db,letter_fallback:Mb};function Pr(){return{acronyms:new Map,loanwords:new Map,letterFallback:new Map}}function Lb(e){const t=Pr();if(e===null||typeof e!="object"||Array.isArray(e))return t;const n=[["acronyms",t.acronyms],["loanwords",t.loanwords],["letter_fallback",t.letterFallback]];for(const[i,r]of n){const s=e[i];if(s!==void 0){if(s===null||typeof s!="object"||Array.isArray(s))return Pr();for(const[a,o]of Object.entries(s)){if(!Array.isArray(o)||!o.every(u=>typeof u=="string"))return Pr();r.set(a,o)}}}return t}const Ub=Lb(Bb);function Fb(e){return e.match(/[A-Za-z0-9]+/g)??[]}function Ml(e,t=Ub){const n=[];for(const i of Fb(typeof e=="string"?e:"")){const r=t.loanwords.get(i);if(r){n.push(...r);continue}const s=i.toUpperCase(),a=t.acronyms.get(s);if(a){n.push(...a);continue}for(const o of s){const u=t.letterFallback.get(o);u&&n.push(...u)}}return zb(n)}class Wb{constructor(t={}){this.phonemeIdMap=t.phonemeIdMap||null,this._wasmPhonemizer=t.wasmPhonemizer||null,this._pinyinDict=t.pinyinDict?Ki(t.pinyinDict):null,this._zhEnDispatch=!0,this._lastError=null}async initialize(){return this._pinyinDict||(this._pinyinDict=await nh()),this}setPinyinDictionary(t){this._pinyinDict=t?Ki(t):null}get lastError(){return this._lastError}get mode(){return this._wasmPhonemizer?"wasm":this._pinyinDict?"dictionary":"fallback"}setPhonemeIdMap(t){this.phonemeIdMap=t}setWasmPhonemizer(t){this._wasmPhonemizer=t||null,this._lastError=null}setZhEnDispatch(t){this._zhEnDispatch=!!t,this._wasmPhonemizer&&typeof this._wasmPhonemizer.setZhEnDispatch=="function"&&this._wasmPhonemizer.setZhEnDispatch(!!t)}isZhEnDispatchEnabled(){return this._wasmPhonemizer?typeof this._wasmPhonemizer.isZhEnDispatchEnabled=="function"?!!this._wasmPhonemizer.isZhEnDispatchEnabled():null:this._pinyinDict?this._zhEnDispatch:null}phonemize(t){t=Ie(t);const{tokens:n}=this._phonemize(t);return{tokens:n,prosody:new Array(n.length).fill(null)}}phonemizeWithProsody(t){return t=Ie(t),this._phonemize(t)}phonemizeEmbeddedEnglish(t){t=Ie(t);const{tokens:n}=Ml(t);return{tokens:n,prosody:new Array(n.length).fill(null)}}phonemizeEmbeddedEnglishWithProsody(t){return t=Ie(t),Ml(t)}_phonemize(t){if(!t||typeof t!="string")return{tokens:[],prosody:[]};if(this._wasmPhonemizer)try{const n=this._wasmPhonemizer.phonemize(t,"zh");this._lastError=null;const i=n.tokens||[];return{tokens:i,prosody:i.map(()=>({a1:0,a2:0,a3:0}))}}catch(n){this._lastError=`WASM phonemize failed: ${n.message||n}`}return this._pinyinDict?Cb(t,this._pinyinDict):this._fallbackPhonemize(t)}_fallbackPhonemize(t){const n=Array.from(t);return{tokens:n,prosody:n.map(()=>({a1:0,a2:0,a3:0}))}}}const Ca=new Set([",",".",";",":","!","?","¡","¿","—","–","…","«","»"]);function Xn(e){return Ca.has(e)}const Mi=new Map;function le(e,t,n){Mi.has(e)||Mi.set(e,new Map),Mi.get(e).set(t,n)}le("̀","A","À");le("̀","a","à");le("̀","E","È");le("̀","e","è");le("̀","U","Ù");le("̀","u","ù");le("́","A","Á");le("́","a","á");le("́","E","É");le("́","e","é");le("́","I","Í");le("́","i","í");le("́","O","Ó");le("́","o","ó");le("́","U","Ú");le("́","u","ú");le("̂","A","Â");le("̂","a","â");le("̂","E","Ê");le("̂","e","ê");le("̂","I","Î");le("̂","i","î");le("̂","O","Ô");le("̂","o","ô");le("̂","U","Û");le("̂","u","û");le("̃","A","Ã");le("̃","a","ã");le("̃","N","Ñ");le("̃","n","ñ");le("̃","O","Õ");le("̃","o","õ");le("̈","E","Ë");le("̈","e","ë");le("̈","I","Ï");le("̈","i","ï");le("̈","U","Ü");le("̈","u","ü");le("̧","C","Ç");le("̧","c","ç");function za(e){if(e.length<2)return e.slice();const t=[];let n=0;const i=e.length;for(;n<i;){if(n+1<i){const r=e[n],s=e[n+1],a=Mi.get(s);if(a){const o=a.get(r);if(o!==void 0){t.push(o),n+=2;continue}}}t.push(e[n]),n+=1}return t}function ah(e){const t=[];let n=!0;for(const i of e)i===" "||i==="	"||i===`
`||i==="\r"?(n||t.push(" "),n=!0):(t.push(i),n=!1);return t.length>0&&t[t.length-1]===" "&&t.pop(),t}function oh(e,t){const n=[],i=e.length;let r=0;for(;r<i;){const s=e[r];if(t(s)){const a=[];for(;r<i&&t(e[r]);)a.push(e[r]),r+=1;n.push({chars:a,isPunct:!1})}else Xn(s)&&n.push({chars:[s],isPunct:!0}),r+=1}return n}const jb="β",Gb="ð",Rr="ɡ",Bl="ɣ",qb="ɲ",Vb="ɾ",Ll="ʝ",Bi="ˈ",Nr="",Hb="",Kb=new Set([",",".",";",":","!","?","¡","¿"]);function Ul(e){return Kb.has(e)}function Qn(e){return e==="a"||e==="e"||e==="i"||e==="o"||e==="u"}function Fl(e){return e==="a"||e==="e"||e==="o"}function Wl(e){return e==="i"||e==="u"}function nn(e){switch(e){case"á":return"a";case"é":return"e";case"í":return"i";case"ó":return"o";case"ú":return"u";case"ü":return"u";default:return e}}function Zi(e){return e==="á"||e==="é"||e==="í"||e==="ó"||e==="ú"}function Zb(e){return Qn(e)||Zi(e)||e==="ü"}function jl(e){const t=e.codePointAt(0);return t>=97&&t<=122?!0:e==="ñ"||e==="á"||e==="é"||e==="í"||e==="ó"||e==="ú"||e==="ü"}function Yb(e){const t=e.codePointAt(0);if(t>=65&&t<=90)return String.fromCodePoint(t+32);switch(e){case"Á":return"á";case"É":return"é";case"Í":return"í";case"Ó":return"ó";case"Ú":return"ú";case"Ü":return"ü";case"Ñ":return"ñ";default:return e}}function uh(e){const t=[...e];return za(t).map(i=>Yb(i))}function lh(e){const t=[],n=e.length;let i=0;for(;i<n;)if(jl(e[i])){const r=[];for(;i<n&&jl(e[i]);)r.push(e[i]),i+=1;t.push({type:"word",chars:r})}else if(Ul(e[i])){const r=[];for(;i<n&&Ul(e[i]);)r.push(e[i]),i+=1;t.push({type:"punct",chars:r})}else i+=1;return t}const dh=new Set(["el","la","los","las","un","una","de","del","al","a","en","con","por","y","o","que","se","me","te","le","lo","nos","su","mi","tu","es","no","si"]);function Jb(e){const t=e.map(s=>nn(s)),n=[],i=e.length;let r=0;for(;r<i;){const s=t[r];if(s==="q"&&r+1<i&&t[r+1]==="u"){n.push({chars:[e[r],e[r+1]],isVowel:!1,isSilent:!1}),r+=2;continue}if(s==="g"&&r+1<i&&e[r+1]==="ü"&&r+2<i&&(t[r+2]==="e"||t[r+2]==="i")){n.push({chars:[e[r],e[r+1]],isVowel:!1,isSilent:!1}),r+=2;continue}if(s==="g"&&r+1<i&&t[r+1]==="u"&&r+2<i&&(t[r+2]==="e"||t[r+2]==="i")){n.push({chars:[e[r],e[r+1]],isVowel:!1,isSilent:!1}),r+=2;continue}if(s==="c"&&r+1<i&&t[r+1]==="h"){n.push({chars:[e[r],e[r+1]],isVowel:!1,isSilent:!1}),r+=2;continue}if(s==="l"&&r+1<i&&t[r+1]==="l"){n.push({chars:[e[r],e[r+1]],isVowel:!1,isSilent:!1}),r+=2;continue}if(s==="r"&&r+1<i&&t[r+1]==="r"){n.push({chars:[e[r],e[r+1]],isVowel:!1,isSilent:!1}),r+=2;continue}if(s==="s"&&r+1<i&&t[r+1]==="c"&&r+2<i&&(t[r+2]==="e"||t[r+2]==="i")){n.push({chars:[e[r],e[r+1]],isVowel:!1,isSilent:!1}),r+=2;continue}if(s==="x"&&r+1<i&&t[r+1]==="c"&&r+2<i&&(t[r+2]==="e"||t[r+2]==="i")){n.push({chars:[e[r],e[r+1]],isVowel:!1,isSilent:!1}),r+=2;continue}if(s==="h"){n.push({chars:[e[r]],isVowel:!1,isSilent:!0}),r+=1;continue}if(Qn(s)){n.push({chars:[e[r]],isVowel:!0,isSilent:!1}),r+=1;continue}n.push({chars:[e[r]],isVowel:!1,isSilent:!1}),r+=1}return n}function Gl(e,t){return t==="l"?e==="b"||e==="c"||e==="f"||e==="g"||e==="p"||e==="t":t==="r"?e==="b"||e==="c"||e==="d"||e==="f"||e==="g"||e==="p"||e==="t":!1}function _i(e){return nn(e.chars[e.chars.length-1])}function Xb(e){const t=[],n=[];for(let a=0;a<e.length;a++)e[a].isSilent||(t.push(a),n.push(e[a].isVowel));const i=t.length;if(i===0)return[0];const r=[0];let s=1;for(;s<i;)if(n[s]){if(s>0&&n[s-1]){const a=e[t[s-1]].chars[e[t[s-1]].chars.length-1],o=e[t[s]].chars[e[t[s]].chars.length-1],u=nn(a),d=nn(o);(Fl(u)&&Fl(d)||Wl(d)&&Zi(o)||Wl(u)&&Zi(a))&&r.push(s)}s+=1}else{const a=s;for(;s<i&&!n[s];)s+=1;const o=s-a;if(s<i)if(o===1)r.push(a);else if(o===2){const u=_i(e[t[a]]),d=_i(e[t[a+1]]);Gl(u,d)?r.push(a):r.push(a+1)}else{const u=_i(e[t[s-2]]),d=_i(e[t[s-1]]);Gl(u,d)?r.push(s-2):r.push(s-1)}}return r.map(a=>t[a])}function Qb(e){for(let t=0;t<e.length;t++)if(Zi(e[t]))return t;return-1}function e2(e,t,n){const i=n.length;if(i===0)return 0;const r=Qb(e);if(r>=0){let a=0,o=0;for(let u=0;u<t.length;u++){const d=t[u].chars.length;if(a<=r&&r<a+d){o=u;break}a+=d}for(let u=i-1;u>=0;u--)if(n[u]<=o)return u;return 0}if(i===1)return 0;const s=nn(e[e.length-1]);return Qn(s)||s==="n"||s==="s"?Math.max(0,i-2):i-1}function ch(e){const t=[],n=e.length,i=e.map(f=>nn(f)),r=f=>f>0&&Zb(e[f-1]),s=f=>f>0&&(i[f-1]==="m"||i[f-1]==="n"),a=f=>f===0;let o=0;for(;o<n;){const f=i[o];if(Qn(f)){t.push(f),o+=1;continue}if(f==="q"&&o+1<n&&i[o+1]==="u"){t.push("k"),o+=2;continue}if(f==="c"&&o+1<n&&i[o+1]==="h"){t.push(Hb),o+=2;continue}if(f==="l"&&o+1<n&&i[o+1]==="l"){t.push(Ll),o+=2;continue}if(f==="r"&&o+1<n&&i[o+1]==="r"){t.push(Nr),o+=2;continue}if(f==="g"&&o+1<n&&e[o+1]==="ü"&&o+2<n&&(i[o+2]==="e"||i[o+2]==="i")){t.push(Rr),t.push("w"),o+=2;continue}if(f==="g"&&o+1<n&&i[o+1]==="u"&&o+2<n&&(i[o+2]==="e"||i[o+2]==="i")){r(o)&&!s(o)?t.push(Bl):t.push(Rr),o+=2;continue}if(f==="s"&&o+1<n&&i[o+1]==="c"&&o+2<n&&(i[o+2]==="e"||i[o+2]==="i")){t.push("s"),o+=2;continue}if(f==="b"||f==="v"){a(o)||s(o)||o>0&&i[o-1]==="l"?t.push("b"):t.push(jb),o+=1;continue}if(f==="c"){o+1<n&&(i[o+1]==="e"||i[o+1]==="i")?t.push("s"):t.push("k"),o+=1;continue}if(f==="d"){a(o)||s(o)||o>0&&i[o-1]==="l"?t.push("d"):t.push(Gb),o+=1;continue}if(f==="f"){t.push("f"),o+=1;continue}if(f==="g"){o+1<n&&(i[o+1]==="e"||i[o+1]==="i")?t.push("x"):a(o)||s(o)||o>0&&i[o-1]==="l"?t.push(Rr):t.push(Bl),o+=1;continue}if(f==="h"){o+=1;continue}if(f==="j"){t.push("x"),o+=1;continue}if(f==="k"){t.push("k"),o+=1;continue}if(f==="l"){t.push("l"),o+=1;continue}if(f==="m"){t.push("m"),o+=1;continue}if(f==="n"){t.push("n"),o+=1;continue}if(f==="ñ"){t.push(qb),o+=1;continue}if(f==="p"){t.push("p"),o+=1;continue}if(f==="r"){a(o)||o>0&&(i[o-1]==="l"||i[o-1]==="n"||i[o-1]==="s")?t.push(Nr):t.push(Vb),o+=1;continue}if(f==="s"){t.push("s"),o+=1;continue}if(f==="t"){t.push("t"),o+=1;continue}if(f==="w"){t.push("w"),o+=1;continue}if(f==="x"){if(o+1<n&&i[o+1]==="c"&&o+2<n&&(i[o+2]==="e"||i[o+2]==="i")){t.push("k"),t.push("s"),o+=2;continue}t.push("k"),t.push("s"),o+=1;continue}if(f==="y"){o===n-1?t.push("i"):t.push(Ll),o+=1;continue}if(f==="z"){t.push("s"),o+=1;continue}o+=1}const u=Jb(e),d=Xb(u),p=e2(e,u,d);return{phonemes:t,stressedSyl:p,units:u,boundaries:d}}function t2(e){const t=e.chars.map(n=>nn(n));return t.length===1&&t[0]==="h"?0:t.length===2&&t[0]==="g"&&e.chars[1]==="ü"||t.length===2&&t[0]==="x"&&t[1]==="c"||t.length===1&&t[0]==="x"?2:1}function ph(e,t,n,i){if(e.length===0||n.length===0||i>=n.length)return;const r=t.length,s=n[i],a=i+1<n.length?n[i+1]:r;let o=-1;for(let d=0;d<Math.min(a,r)-s;d++)if(t[s+d].isVowel){o=s+d;break}if(o<0)return;let u=0;for(let d=0;d<t.length;d++){if(d===o){e.splice(u,0,Bi);return}u+=t2(t[d])}}function n2(e){if(!e)return[];const t=uh(e),n=lh(t);if(n.length===0)return[];const i=[];let r=!1;for(const s of n)if(s.type==="punct")for(const a of s.chars)i.push(a);else if(s.type==="word"){r&&i.push(" ");const a=ch(s.chars),o=s.chars.join("");dh.has(o)||ph(a.phonemes,a.units,a.boundaries,a.stressedSyl);for(const d of a.phonemes)i.push(d);r=!0}return i}class i2{constructor(t={}){this.phonemeIdMap=t.phonemeIdMap||null}get languageCode(){return"es"}setPhonemeIdMap(t){this.phonemeIdMap=t}phonemize(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const n=n2(t),i=new Array(n.length).fill(null);return{tokens:n,prosody:i}}phonemizeWithProsody(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const n=uh(t),i=lh(n);if(i.length===0)return{tokens:[],prosody:[]};const r=[],s=[];let a=!1;for(const o of i)if(o.type==="punct")for(const u of o.chars)r.push(u),s.push({a1:0,a2:0,a3:0});else if(o.type==="word"){a&&(r.push(" "),s.push({a1:0,a2:0,a3:0}));const u=ch(o.chars),d=o.chars.join("");dh.has(d)||ph(u.phonemes,u.units,u.boundaries,u.stressedSyl);const f=u.phonemes.filter(h=>h!==Bi).length;for(let h=0;h<u.phonemes.length;h++){const g=u.phonemes[h];if(g===Bi)r.push(g),s.push({a1:0,a2:2,a3:f});else{const _=h>0&&u.phonemes[h-1]===Bi&&Qn(g);r.push(g),s.push({a1:0,a2:_?2:0,a3:f})}}a=!0}return{tokens:r,prosody:s}}}const Li="",kt="",fh="",ra="",gt="ɛ",hh="ɔ",mh="ə",Dr="ɡ",r2="ʃ",ql="ʒ",s2="ʁ",a2="ɲ",o2="ɥ",gh="ø",Ui="œ",u2=new Set(["a","e","i","o","u","y","à","â","æ","é","è","ê","ë","î","ï","ô","ù","û","ü","œ"]),l2=new Set(["b","c","d","f","g","h","j","k","l","m","n","p","q","r","s","t","v","w","x","z"]),d2=new Set(["d","g","h","m","n","p","s","t","x","z"]),c2=new Set(["e","i","y","é","è","ê","ë","î","ï"]);function Mr(e){const t=e.codePointAt(0);return t>=97&&t<=122?!0:e==="à"||e==="â"||e==="æ"||e==="é"||e==="è"||e==="ê"||e==="ë"||e==="î"||e==="ï"||e==="ô"||e==="ù"||e==="û"||e==="ü"||e==="œ"||e==="ç"||e==="ñ"}function Pe(e){return u2.has(e)}function wi(e){return l2.has(e)}function bi(e){return d2.has(e)}function Br(e){return c2.has(e)}const p2=new Set(["a","e","i","o","u",gt,hh,mh,gh,Ui,Li,kt,fh,ra]);function f2(e){return p2.has(e)}const h2=new Set(["ville","mille","tranquille"]),m2=new Set(["hiver","enfer","amer","cancer","super","laser","hamster","master","poster","cluster","starter","leader","transfer","fer"]);function g2(e){const t=e.codePointAt(0);return t>=65&&t<=90||t>=192&&t<=214||t>=216&&t<=222?String.fromCodePoint(t+32):t===338?"œ":e}function y2(e){let t=za([...e]);return t=t.map(g2),ah(t)}const _2=new Set(["l","d","j","n","s","c","m","t","qu"]),w2=new Map([["les","z"],["des","z"],["ces","z"],["mes","z"],["tes","z"],["ses","z"],["nos","z"],["vos","z"],["aux","z"],["petits","z"],["grands","z"],["gros","z"],["deux","z"],["trois","z"],["six","z"],["dix","z"],["nous","z"],["vous","z"],["ils","z"],["elles","z"],["on","n"],["en","n"],["dans","z"],["sans","z"],["chez","z"],["un","n"],["mon","n"],["ton","n"],["son","n"],["tout","t"],["quand","t"],["très","z"],["plus","z"],["est","t"],["ont","t"],["sont","t"],["font","t"],["vont","t"]]);function b2(e){const t=e.map(s=>s==="’"||s==="‘"?"'":s),n=[],i=t.length;let r=0;for(;r<i;){const s=t[r];if(Ca.has(s)){n.push({chars:[s],isPunct:!0}),r++;continue}if(!Mr(s)){r++;continue}const a=[[]];for(;r<i;)if(Mr(t[r]))a[a.length-1].push(t[r]),r++;else if(t[r]==="'"&&r+1<i&&Mr(t[r+1]))a.push([]),r++;else break;let o=null;a.forEach((u,d)=>{o?o.push(...u):d<a.length-1&&_2.has(u.join(""))?o=[...u]:n.push({chars:u,isPunct:!1})}),o&&n.push({chars:o,isPunct:!1})}return n}function $2(e){return e.length===0?!1:Pe(e[0])?!0:e[0]==="h"&&e.length>1&&Pe(e[1])}function v2(e){let t=0;for(const n of e)Pe(n)&&t++;return t}function x2(e){return h2.has(e.join(""))}function E2(e){return m2.has(e.join(""))}function Tn(e,t,n,i,r){if(t+1>=n)return!1;const s=e[t+1];return s!=="n"&&s!=="m"?!1:t+2>=n?(r.push(i),t+2):Pe(e[t+2])||e[t+2]===s?!1:(r.push(i),t+2)}function S2(e){const t=[];let n=0;const i=e.length;for(;n<i;){const r=e[n];if(r==="e"&&n+1===i-1&&e[n+1]==="r"&&v2(e)>=2&&!E2(e)){t.push("e"),n+=2;continue}if(r==="e"&&n+2<i&&e[n+1]==="a"&&e[n+2]==="u"){t.push("o"),n+=3;continue}if(r==="o"&&n+5<i&&e[n+1]==="u"&&e[n+2]==="i"&&e[n+3]==="l"&&e[n+4]==="l"&&e[n+5]==="e"&&(n+6>=i||!Pe(e[n+6]))){t.push("u"),t.push("j"),n+=6;continue}if(r==="a"&&n+4<i&&e[n+1]==="i"&&e[n+2]==="l"&&e[n+3]==="l"&&e[n+4]==="e"&&(n+5>=i||!Pe(e[n+5]))){t.push("a"),t.push("j"),n+=5;continue}if(r==="e"&&n+5<i&&e[n+1]==="u"&&e[n+2]==="i"&&e[n+3]==="l"&&e[n+4]==="l"&&e[n+5]==="e"&&n+6>=i){t.push(Ui),t.push("j"),n+=6;continue}if(r==="e"&&n+2<i&&e[n+1]==="i"&&e[n+2]==="l"&&n+3>=i){t.push(gt),t.push("j"),n+=3;continue}if(r==="e"&&n+4<i&&e[n+1]==="i"&&e[n+2]==="l"&&e[n+3]==="l"&&e[n+4]==="e"&&(n+5>=i||!Pe(e[n+5]))){t.push(gt),t.push("j"),n+=5;continue}if(r==="a"&&n+2<i&&e[n+1]==="i"&&(e[n+2]==="n"||e[n+2]==="m")&&(n+3>=i||!Pe(e[n+3]))){t.push(kt),n+=3;continue}if(r==="e"&&n+2<i&&e[n+1]==="i"&&(e[n+2]==="n"||e[n+2]==="m")&&(n+3>=i||!Pe(e[n+3]))){t.push(kt),n+=3;continue}if(r==="o"&&n+2<i&&e[n+1]==="i"&&e[n+2]==="n"&&(n+3>=i||!Pe(e[n+3]))){t.push("w"),t.push(kt),n+=3;continue}if(r==="i"&&n+2<i&&e[n+1]==="e"&&e[n+2]==="n"&&(n+3>=i||!Pe(e[n+3]))){t.push("j"),t.push(kt),n+=3;continue}if(r==="t"&&n+3<i&&e[n+1]==="i"&&e[n+2]==="o"&&e[n+3]==="n"&&(n+4>=i||!Pe(e[n+4]))){n>0&&e[n-1]==="s"?t.push("t"):t.push("s"),t.push("j"),t.push(ra),n+=4;continue}if(r==="i"&&n+3<i&&e[n+1]==="l"&&e[n+2]==="l"&&e[n+3]==="e"&&(n+4>=i||!Pe(e[n+4]))){t.push("i"),x2(e)?t.push("l"):t.push("j"),n+=4;continue}if(r==="g"&&n+1<i&&e[n+1]==="n"){t.push(a2),n+=2;continue}if(r==="p"&&n+1<i&&e[n+1]==="h"){t.push("f"),n+=2;continue}if(r==="t"&&n+1<i&&e[n+1]==="h"){t.push("t"),n+=2;continue}if(r==="c"&&n+1<i&&e[n+1]==="h"){t.push(r2),n+=2;continue}if(r==="q"&&n+1<i&&e[n+1]==="u"){t.push("k"),n+=2;continue}if(r==="g"&&n+1<i&&e[n+1]==="u"&&n+2<i&&Br(e[n+2])){t.push(Dr),n+=2;continue}if(r==="a"||r==="e"){const o=Tn(e,n,i,fh,t);if(o!==!1){n=o;continue}}if(r==="i"){const o=Tn(e,n,i,kt,t);if(o!==!1){n=o;continue}}if(r==="o"){const o=Tn(e,n,i,ra,t);if(o!==!1){n=o;continue}}if(r==="u"){const o=Tn(e,n,i,kt,t);if(o!==!1){n=o;continue}}if(r==="y"){const o=Tn(e,n,i,kt,t);if(o!==!1){n=o;continue}}if(r==="o"&&n+1<i&&e[n+1]==="u"){t.push("u"),n+=2;continue}if(r==="a"&&n+1<i&&e[n+1]==="u"){t.push("o"),n+=2;continue}if(r==="o"&&n+1<i&&e[n+1]==="i"){t.push("w"),t.push("a"),n+=2;continue}if(r==="a"&&n+1<i&&e[n+1]==="i"){t.push(gt),n+=2;continue}if(r==="e"&&n+1<i&&e[n+1]==="i"){t.push(gt),n+=2;continue}if((r==="e"||r==="œ")&&n+1<i&&e[n+1]==="u"){n+2<i&&wi(e[n+2])&&!bi(e[n+2])?t.push(Ui):t.push(gh),n+=2;continue}if(r==="é"){t.push("e"),n+=1;continue}if(r==="è"||r==="ê"){t.push(gt),n+=1;continue}if(r==="ë"){t.push(gt),n+=1;continue}if(r==="à"||r==="â"){t.push("a"),n+=1;continue}if(r==="a"){t.push("a"),n+=1;continue}if(r==="î"||r==="ï"){t.push("i"),n+=1;continue}if(r==="i"){n+1<i&&Pe(e[n+1])?n+1===i-1&&e[n+1]==="e"?t.push("i"):t.push("j"):t.push("i"),n+=1;continue}if(r==="ô"){t.push("o"),n+=1;continue}if(r==="o"){const o=n+1;let u=i;u>o&&(u-o>=2&&e[u-2]==="e"&&e[u-1]==="s"?u-=2:e[u-1]==="e"&&(u-=1));let d=!1,p=!0,f=!1;for(let h=o;h<u;h++){if(d=!0,!wi(e[h])){p=!1;break}bi(e[h])||(f=!0)}d&&p&&f?t.push(hh):t.push("o"),n+=1;continue}if(r==="ù"||r==="û"){t.push(Li),n+=1;continue}if(r==="ü"){t.push(Li),n+=1;continue}if(r==="u"){if(n+1<i&&e[n+1]==="i"){t.push(o2),t.push("i"),n+=2;continue}t.push(Li),n+=1;continue}if(r==="y"){n+1<i&&Pe(e[n+1])?t.push("j"):t.push("i"),n+=1;continue}if(r==="œ"){t.push(Ui),n+=1;continue}if(r==="æ"){t.push("e"),n+=1;continue}if(r==="e"){if(n===i-1){n+=1;continue}let o=0;for(let f=n+1;f<i&&wi(e[f]);f++)o++;if(o>=2){t.push(gt),n+=1;continue}const u=e.slice(n+1),d=u.length>0&&u.every(f=>wi(f)),p=u.some(f=>!bi(f));u.length>0&&d&&p?t.push(gt):t.push(mh),n+=1;continue}if(r==="c"){n+1<i&&Br(e[n+1])?t.push("s"):t.push("k"),n+=1;continue}if(r==="ç"){t.push("s"),n+=1;continue}if(r==="g"){n+1<i&&Br(e[n+1])?t.push(ql):t.push(Dr),n+=1;continue}if(r==="j"){t.push(ql),n+=1;continue}if(r==="r"){t.push(s2),n+1<i&&e[n+1]==="r"?n+=2:n+=1;continue}if(r==="x"){if(n===i-1){n+=1;continue}{const o=i-(n+1);let u=!1;if((o===1&&e[n+1]==="e"||o===2&&e[n+1]==="e"&&e[n+2]==="s")&&(u=!0),u){n+=1;continue}}if(n>0&&e[n-1]==="e"&&n+1<i&&Pe(e[n+1])){t.push(Dr),t.push("z"),n+=1;continue}t.push("k"),t.push("s"),n+=1;continue}if(r==="h"){n+=1;continue}const a={b:"b",d:"d",f:"f",k:"k",l:"l",m:"m",n:"n",p:"p",s:"s",t:"t",v:"v",w:"w",z:"z"}[r];if(a!==void 0){const o=n===i-1,u=i>=2&&n===i-2&&e[i-1]==="s";if((o||u)&&bi(r)){n+=1;continue}if(r==="s"){const p=n>0&&Pe(e[n-1]),f=n+1<i&&Pe(e[n+1]),h=!(n+1<i&&e[n+1]==="s");if(p&&f&&h){t.push("z"),n+=1;continue}}t.push(a),n+1<i&&e[n+1]===r?n+=2:n+=1;continue}if(Ca.has(r)){t.push(r),n+=1;continue}n+=1}return t}function Vl(e){if(!e)return{phonemes:[],prosody:[]};const t=y2(e),n=b2(t),i=[],r=[];let s=!1;for(let a=0;a<n.length;a++){const o=n[a];if(!o.isPunct&&s&&(i.push(" "),r.push({a1:0,a2:0,a3:0})),o.isPunct)for(const u of o.chars)i.push(u),r.push({a1:0,a2:0,a3:0});else{const u=S2(o.chars),d=w2.get(o.chars.join("")),p=n[a+1];d&&p&&!p.isPunct&&$2(p.chars)&&u.push(d);const f=u.length;let h=-1;for(let g=u.length-1;g>=0;g--)if(f2(u[g])){h=g;break}for(let g=0;g<u.length;g++){const _=g===h?2:0;i.push(u[g]),r.push({a1:0,a2:_,a3:f})}}s=!0}return{phonemes:i,prosody:r}}class k2{constructor(t={}){this.phonemeIdMap=t.phonemeIdMap||null}get languageCode(){return"fr"}setPhonemeIdMap(t){this.phonemeIdMap=t}phonemize(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const{phonemes:n}=Vl(t),i=new Array(n.length).fill(null);return{tokens:n,prosody:i}}phonemizeWithProsody(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const{phonemes:n,prosody:i}=Vl(t);return{tokens:n,prosody:i}}}const sr="",ar="",yh="ɛ",_h="ɔ",sa="ɡ",Fi="ʃ",aa="ʒ",oa="ʁ",wh="ɲ",bh="ɾ",$h="ʎ",Oa="ã",Pa="ẽ",Ra="ĩ",Na="õ",Da="ũ",T2=new Set(["a","e","i","o","u","á","à","â","ã","é","ê","í","ó","ô","õ","ú","ü"]);function dt(e){return T2.has(e)}const I2=new Set(["á","é","í","ó","ú"]);function ua(e){return I2.has(e)}const A2=new Set(["â","ê","ô"]);function la(e){return A2.has(e)}function da(e){return e==="ã"||e==="õ"}function C2(e){switch(e){case"á":case"à":case"â":case"ã":return"a";case"é":case"ê":return"e";case"í":return"i";case"ó":case"ô":case"õ":return"o";case"ú":case"ü":return"u";default:return e}}const z2=new Set(["a","e","i","o","u",yh,_h]);function O2(e){return z2.has(e)}const P2=new Set([Oa,Pa,Ra,Na,Da]);function vh(e){return P2.has(e)}function R2(e){return O2(e)||vh(e)}const N2=new Set(["b","c","d","f","h","j","k","l","m","n","p","s","t","v","w","z",sa,wh,bh,oa,Fi,$h,aa]);function D2(e){return N2.has(e)}const M2=new Set(["e","i","é","ê","í"]);function Jt(e){return M2.has(e)}function xh(e){const t=e.codePointAt(0);return t>=97&&t<=122||t>=224&&t<=255&&t!==247||e==="ç"||e==="ñ"||e==="ẽ"||e==="ĩ"||e==="ũ"}function B2(e){const t=e.codePointAt(0);return t>=65&&t<=90||t>=192&&t<=222&&t!==215?String.fromCodePoint(t+32):e}function Eh(e){let t=[...e];return t=za(t),t=t.map(B2),ah(t)}function Sh(e){let t=0,n=0;const i=e.length;for(;n<i;){const r=e[n];if(r==="q"&&n+1<i&&e[n+1]==="u"){n+=2;continue}if(r==="g"&&n+1<i&&e[n+1]==="u"&&n+2<i&&Jt(e[n+2])){n+=2;continue}if(r==="o"&&n+1<i&&e[n+1]==="u"){t+=1,n+=2;continue}dt(r)&&(t+=1),n+=1}return t}function L2(e){const t=Sh(e);let n=-1,i=0,r=0;const s=e.length;for(;r<s;){const d=e[r];if(d==="q"&&r+1<s&&e[r+1]==="u"){r+=2;continue}if(d==="g"&&r+1<s&&e[r+1]==="u"&&r+2<s&&Jt(e[r+2])){r+=2;continue}if(d==="o"&&r+1<s&&e[r+1]==="u"){(ua(d)||la(d)||da(d))&&(n=i),i+=1,r+=2;continue}dt(d)&&((ua(d)||la(d)||da(d))&&(n=i),i+=1),r+=1}if(t===0)return 0;if(n>=0)return t-1-n;const a=e.slice();for(;a.length>0&&a[a.length-1]==="s";)a.pop();const o=a.length;let u=!1;if(o>=1){const d=a[o-1];(d==="a"||d==="e"||d==="o")&&(u=!0)}if(!u&&o>=2){const d=a[o-2],p=a[o-1];(d==="a"&&p==="m"||d==="e"&&p==="m"||d==="e"&&p==="n")&&(u=!0)}return u?Math.min(1,t-1):0}function U2(e,t){return e===0||e>=t.length-1?!1:dt(t[e-1])&&dt(t[e+1])}function F2(e){switch(e){case"a":return Oa;case"e":return Pa;case"i":return Ra;case"o":return Na;case"u":return Da;default:return e}}function W2(e){switch(e){case"a":return"a";case"e":return yh;case"i":return"i";case"o":return _h;case"u":return"u";default:return e}}function j2(e){const t=[];let n=-1,i=0;const r=e.length,s=L2(e),o=Sh(e)-1-s;let u=0;for(;i<r;){const d=e[i];if(d==="n"&&i+1<r&&e[i+1]==="h"){t.push(wh),i+=2;continue}if(d==="l"&&i+1<r&&e[i+1]==="h"){t.push($h),i+=2;continue}if(d==="c"&&i+1<r&&e[i+1]==="h"){t.push(Fi),i+=2;continue}if(d==="r"&&i+1<r&&e[i+1]==="r"){t.push(oa),i+=2;continue}if(d==="s"&&i+1<r&&e[i+1]==="s"){t.push("s"),i+=2;continue}if(d==="s"&&i+1<r&&e[i+1]==="c"&&i+2<r&&Jt(e[i+2])){t.push("s"),i+=2;continue}if(d==="q"&&i+1<r&&e[i+1]==="u"){t.push("k"),i+2<r&&Jt(e[i+2])||t.push("w"),i+=2;continue}if(d==="g"&&i+1<r&&e[i+1]==="u"&&i+2<r&&Jt(e[i+2])){t.push(sa),i+=2;continue}if(d==="o"&&i+1<r&&e[i+1]==="u"){u===o&&(n=t.length),t.push("o"),u+=1,i+=2;continue}if(d==="r"){U2(i,e)?t.push(bh):t.push(oa),i+=1;continue}if(d==="s"){i>0&&i+1<r&&dt(e[i-1])&&dt(e[i+1])?t.push("z"):t.push("s"),i+=1;continue}if(d==="x"){i===0?t.push(Fi):i>0&&dt(e[i-1])&&i+1<r&&dt(e[i+1])?t.push("z"):t.push(Fi),i+=1;continue}if(d==="c"){i+1<r&&Jt(e[i+1])?t.push("s"):t.push("k"),i+=1;continue}if(d==="ç"){t.push("s"),i+=1;continue}if(d==="g"){i+1<r&&Jt(e[i+1])?t.push(aa):t.push(sa),i+=1;continue}if(d==="j"){t.push(aa),i+=1;continue}if(d==="t"){i+1<r&&(e[i+1]==="i"||e[i+1]==="í")?t.push(sr):t.push("t"),i+=1;continue}if(d==="d"){i+1<r&&(e[i+1]==="i"||e[i+1]==="í")?t.push(ar):t.push("d"),i+=1;continue}if(d==="h"){i+=1;continue}if(d==="b"||d==="f"||d==="k"||d==="l"||d==="m"||d==="n"||d==="p"||d==="v"){t.push(d),i+=1;continue}if(d==="z"){t.push("z"),i+=1;continue}if(d==="w"){t.push("w"),i+=1;continue}if(dt(d)){const p=u===o,f=C2(d);let h=!1,g=!1;da(d)?h=!0:i+1<r&&(e[i+1]==="n"||e[i+1]==="m")&&(e[i+1]==="n"&&i+2<r&&e[i+2]==="h"||(i+2>=r?(h=!0,g=!0):dt(e[i+2])||(h=!0,g=!0)));let _;h?_=F2(f):ua(d)?_=W2(f):(la(d),_=f),p&&(n=t.length),t.push(_),u+=1,g?i+=2:i+=1;continue}if(Xn(d)){t.push(d),i+=1;continue}i+=1}return{phonemes:t,stressIdx:n}}function G2(e,t){let n=e.length-1;for(;n>=1;)(e[n]==="n"||e[n]==="m")&&vh(e[n-1])&&(n===e.length-1||e[n+1]===" "||Xn(e[n+1]))&&(t>=0&&n<t&&(t-=1),e.splice(n,1)),n-=1;return{phonemes:e,stressIdx:t}}function q2(e){for(let t=0;t<e.length;t++){if(e[t]!=="l")continue;if(t===e.length-1){e[t]="w";continue}const n=e[t+1];if(n===" "||Xn(n)){e[t]="w";continue}(D2(n)||n===sr||n===ar)&&!R2(n)&&(e[t]="w")}}function V2(e){const t=[];let n=0;for(let i=0;i<e.length;i++)e[i]===" "&&(i>n&&t.push([n,i]),n=i+1);return n<e.length&&t.push([n,e.length]),t}function H2(e,t){const n=V2(e);for(const[i,r]of n){if(r-i<2)continue;let s=r-1;for(;s>=i&&Xn(e[s]);)s-=1;if(!(s<i))if(e[s]==="e"&&s!==t){if(s>i&&e[s-1]==="t"){e[s-1]=sr,e[s]="i";continue}if(s>i&&e[s-1]==="d"){e[s-1]=ar,e[s]="i";continue}e[s]="i"}else e[s]==="o"&&s!==t&&(e[s]="u")}}function kh(e){let t=j2(e);return t=G2(t.phonemes,t.stressIdx),q2(t.phonemes),H2(t.phonemes,t.stressIdx),t}function K2(e){if(!e)return[];const t=Eh(e),n=oh(t,xh),i=[];let r=!1;for(const s of n)if(s.isPunct){for(const a of s.chars)i.push(a);r=!0}else{r&&i.push(" ");const a=kh(s.chars);for(const o of a.phonemes)i.push(o);r=!0}return i}class Th{constructor(t={}){this.phonemeIdMap=t.phonemeIdMap||null}get languageCode(){return"pt"}setPhonemeIdMap(t){this.phonemeIdMap=t}phonemize(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const n=K2(t),i=new Array(n.length).fill(null);return{tokens:n,prosody:i}}phonemizeWithProsody(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const n=Eh(t),i=oh(n,xh),r=[],s=[];let a=!1;for(const o of i)if(o.isPunct){for(const u of o.chars)r.push(u),s.push({a1:0,a2:0,a3:0});a=!0}else{a&&(r.push(" "),s.push({a1:0,a2:0,a3:0}));const u=kh(o.chars),d=u.phonemes.length;for(let p=0;p<u.phonemes.length;p++){const f=p===u.stressIdx?2:0;r.push(u.phonemes[p]),s.push({a1:0,a2:f,a3:d})}a=!0}return{tokens:r,prosody:s}}}const Z2=new Set(["a","e","i","o","u","ɛ","ɔ",Oa,Pa,Ra,Na,Da,"ɨ"]),Y2=new Set(["b","d","f","k","l","m","n","p","r","s","t","v","w","z","ɡ","ɲ","ɾ","ʁ","ʃ","ʎ","ʒ","ʔ","h","ɫ"]),Lr=new Set([",",".",";",":","!","?","—","–","…"]);function Ih(e){return typeof e=="string"&&e.length>0?e[0]:""}function Ur(e){return Y2.has(Ih(e))}function Wi(e){return Z2.has(Ih(e))}function J2(e,t){for(let n=t+1;n<e.length;n++)if(e[n]!==" ")return Wi(e[n]);return!1}function Hl(e){const t=e.slice(),n=t.length;for(let i=0;i<n;i++){if(t[i]!=="i")continue;const r=i+1<n?t[i+1]:"";if(r===""||r===" "||Lr.has(r)){if(i>=1&&t[i-1]===sr){t[i-1]="t",t[i]="ɨ";continue}if(i>=1&&t[i-1]===ar){t[i-1]="d",t[i]="ɨ";continue}i>=1&&Ur(t[i-1])&&(t[i]="ɨ")}}for(let i=0;i<n;i++){if(t[i]!=="s"&&t[i]!=="z")continue;const r=i+1<n?t[i+1]:"";if(r===""||r===" "||Lr.has(r)){if(J2(t,i)){t[i]="ʒ";continue}t[i]=t[i]==="s"?"ʃ":"ʒ"}else Ur(r)&&!Wi(r)&&(t[i]=t[i]==="s"?"ʃ":"ʒ")}for(let i=0;i<n;i++){if(t[i]!=="w"||i===0||!Wi(t[i-1]))continue;const r=i+1<n?t[i+1]:"";(r===""||r===" "||Lr.has(r)||Ur(r)&&!Wi(r))&&(t[i]="ɫ")}for(let i=0;i<n;i++)t[i]==="h"&&(t[i]="ʁ");return t}class X2{constructor(t={}){this.brG2P=new Th(t),this.phonemeIdMap=this.brG2P.phonemeIdMap}get languageCode(){return"pt-PT"}phonemize(t){const n=this.brG2P.phonemizeWithProsody(t);return Hl(n.tokens)}phonemizeWithProsody(t){const n=this.brG2P.phonemizeWithProsody(t);return{tokens:Hl(n.tokens),prosody:n.prosody}}}const Fr=new Set(["e","i","y","ä","ö"]),Ah=new Set(["a","e","i","o","u","y","å","ä","ö"]),Ch=new Set(["b","c","d","f","g","h","j","k","l","m","n","p","q","r","s","t","v","w","x","z"]),Q2=new Set([".",",",";",":","!","?"]),e$={a:"ɑː",e:"eː",i:"iː",o:"uː",u:"ʉː",y:"yː",å:"oː",ä:"ɛː",ö:"øː"},Un={a:"a",e:"ɛ",i:"ɪ",o:"ɔ",u:"ɵ",y:"ʏ",å:"ɔ",ä:"ɛ",ö:"œ"},t$="oː",n$={b:"b",c:"k",d:"d",f:"f",g:"ɡ",h:"h",j:"j",k:"k",l:"l",m:"m",n:"n",p:"p",q:"k",r:"r",s:"s",t:"t",v:"v",w:"v",x:"ks",z:"s"},i$=new Set(["backe","bricka","docka","dricka","dyker","dyket","enkel","ficka","flicka","fröken","kebab","kennel","kent","keps","kerna","keso","ketchup","kex","kibbutz","kick","kikare","kille","kilo","kilt","kimono","kines","kinesisk","kiosk","kirke","kissa","kitsch","kiwi","leken","leker","lekerska","läker","läket","märke","märker","märket","mörker","naken","ocker","onkel","paket","pojke","raket","rike","ryker","räcker","röker","röket","silke","sjunker","skelett","skicka","smeker","sockel","socker","staket","steker","steket","sticker","stryker","säker","söker","söket","tecken","trycke","tänker","tänket","vacker","viker","vinkel","väcker"]),r$=new Set(["back","block","brick","dock","drick","dyk","fick","flick","lek","lock","läk","märk","pack","rock","ryk","räck","rök","sack","sick","sjunk","skick","smek","sock","stek","stick","stryk","sök","tack","trick","tryck","tänk","vik","väck"]),s$=new Set(["agera","arrangera","bagel","bageri","berg","borg","bygel","bygge","båge","dager","delegera","duger","engagera","finger","flygel","flyger","fogel","fågel","ge","gecko","gel","ger","hage","hagel","hunger","ignorera","intrigera","lager","ligger","ljuger","läge","läger","lägger","mage","nagel","navigera","negera","reagera","regel","segel","seger","segregera","spegel","stege","stiger","suger","tagel","tangera","tegel","tiger","tigger","tygel","väger","äger","ängel"]),a$=new Set(["bag","berg","borg","byg","dag","drag","dug","flyg","lag","lig","ljug","lägg","mag","nag","reg","seg","stig","sug","tag","tig","vag","väg","äg"]),o$=new Set(["blod","bo","bror","dom","flod","fon","fot","god","ion","jord","ko","kol","kontroll","lo","lov","mod","mol","mor","nod","ord","pol","ro","rod","roll","rot","son","tog","ton","tro","zon"]),u$=new Set(["dam","dom","dröm","dum","fem","glöm","gum","ham","hem","kam","lam","lem","ram","rum","som","stam","ström","tom"]),zh=new Set(["att","av","de","dem","den","det","din","du","en","ett","från","för","han","har","hon","hos","i","inte","jag","kan","med","men","min","när","och","om","på","sig","sin","ska","som","till","ur","var","vi","vill","är"]),l$=new Set(["människa","marskalk"]),d$=new Set(["krist","kristus","kron","kronik","och"]),c$=new Set(["bage","dage","drage","frage","hage","klage","lage","mage","plage","sage","tage"]),p$=[{suffix:"ssion",phonemes:["ɧ","uː","n"]},{suffix:"tion",phonemes:["ɧ","uː","n"]},{suffix:"sion",phonemes:["ɧ","uː","n"]},{suffix:"age",phonemes:["ɑː","ɧ"]},{suffix:"eur",phonemes:["øː","r"]},{suffix:"eum",phonemes:["eː","ɵ","m"]},{suffix:"ium",phonemes:["ɪ","ɵ","m"]}],f$=["ssion","tion","sion","itet","eri","era","ist","ör","ment","ans","ens","ell","ent","ant","ik","ur","al","ös"],h$=["för","be","ge","er","an"],m$=new Set(["a","e","i","o","u","y","å","ä","ö","ɑ","ɛ","ɪ","ɔ","ʊ","ʉ","ʏ","œ","ø","ɵ"]),Kl={t:"ʈ",d:"ɖ",s:"ʂ",n:"ɳ",l:"ɭ"},Zl=new Set(["ʈ","ɖ","ʂ","ɳ"]);function g$(e){return e=e.trim(),e=e.normalize("NFC"),e=e.toLowerCase(),e=e.replace(/\s+/g," "),e}function Yl(e){return e>=97&&e<=122||e===229||e===228||e===246||e===233||e===224||e===252||e===225||e===232||e===235||e===239}function y$(e){const t=[],n=[...e];let i=0;const r=n.length;for(;i<r;){const s=n[i],a=s.codePointAt(0);if(s===" "||s==="	"||s===`
`){i++;continue}if(Q2.has(s)){t.push({text:s,isPun:!0}),i++;continue}if(Yl(a)){const o=i;for(;i<r&&Yl(n[i].codePointAt(0));)i++;t.push({text:n.slice(o,i).join(""),isPun:!1});continue}i++}return t}function ca(e){let t=0,n=!1;for(const i of e)Ah.has(i)?(n||t++,n=!0):n=!1;return t===0?1:t}function _$(e){for(const t of p$)if(e.endsWith(t.suffix)&&e.length>t.suffix.length){if(t.suffix==="age"&&c$.has(e))continue;return{stem:e.slice(0,e.length-t.suffix.length),phonemes:t.phonemes,found:!0}}return{stem:"",phonemes:null,found:!1}}function w$(e){if(i$.has(e))return!0;const t=[...e];for(let n=3;n>=1;n--)if(t.length>n){const i=t.slice(0,t.length-n).join("");if(r$.has(i))return!0}return!1}function b$(e){if(s$.has(e)||e.endsWith("era")||e.endsWith("erar")||e.endsWith("erade"))return!0;const t=[...e];for(let n=3;n>=1;n--)if(t.length>n){const i=t.slice(0,t.length-n).join("");if(a$.has(i))return!0}return!1}function $$(e,t,n){const i=e.length,r=i-t,s=e[t],a=t+1<i?e[t+1]:"";if(r>=3)switch(e[t]+e[t+1]+e[t+2]){case"skj":return{ipa:["ɧ"],consumed:3};case"stj":return{ipa:["ɧ"],consumed:3};case"sch":return{ipa:["ɧ"],consumed:3};case"sng":return{ipa:["s","n"],consumed:3};case"ckj":return{ipa:["ɕ"],consumed:3}}if(r>=2){const u=e[t]+e[t+1];if(u==="sk")return r>=3&&Fr.has(e[t+2])&&!l$.has(n)?{ipa:["ɧ"],consumed:2}:{ipa:["s","k"],consumed:2};if(u==="sj")return{ipa:["ɧ"],consumed:2};if(u==="sh")return{ipa:["ɧ"],consumed:2};if(u==="ch")return d$.has(n)?{ipa:["k"],consumed:2}:{ipa:["ɧ"],consumed:2};if(u==="ph")return{ipa:["f"],consumed:2};if(u==="th")return{ipa:["t"],consumed:2};if(u==="tj")return{ipa:["ɕ"],consumed:2};if(u==="kj")return{ipa:["ɕ"],consumed:2};if(u==="gn")return t===0?{ipa:["ɡ","n"],consumed:2}:{ipa:["ŋ","n"],consumed:2};if(u==="ng")return{ipa:["ŋ"],consumed:2};if(u==="nk")return{ipa:["ŋ","k"],consumed:2};if(u==="ck")return{ipa:["k"],consumed:2};if(u==="gj"&&t===0)return{ipa:["j"],consumed:2};if(u==="lj"&&t===0)return{ipa:["j"],consumed:2};if(u==="dj"&&t===0)return{ipa:["j"],consumed:2};if(u==="hj"&&t===0)return{ipa:["j"],consumed:2}}if(s==="k"&&Fr.has(a))return w$(n)?{ipa:["k"],consumed:1}:{ipa:["ɕ"],consumed:1};if(s==="g"&&Fr.has(a))return b$(n)?{ipa:["ɡ"],consumed:1}:{ipa:["j"],consumed:1};if(s==="g")return{ipa:["ɡ"],consumed:1};if(s==="c")return a==="e"||a==="i"?{ipa:["s"],consumed:1}:{ipa:["k"],consumed:1};if(s==="x")return{ipa:["k","s"],consumed:1};const o=n$[s];return o!==void 0?o.length>1?{ipa:[...o],consumed:1}:{ipa:[o],consumed:1}:{ipa:[s],consumed:1}}function v$(e,t){let n=0,i=t+1;for(;i<e.length&&Ch.has(e[i]);)n++,i++;return n}function Wr(e,t){return e==="o"&&o$.has(t)?t$:e$[e]||e}function x$(e,t,n,i){const r=e[t];if(!i||zh.has(n)||u$.has(n))return Un[r]||r;const s=v$(e,t);return s===0&&t===e.length-1||s===2&&r!=="o"&&t+1<e.length&&e[t+1]==="r"?Wr(r,n):s>=2?Un[r]||r:Wr(r,n)}function Jl(e,t,n){const i=[...e],r=i.length,s=[];let a=0,o=0,u=!1;for(;a<r;){const d=i[a];if(Ah.has(d)){if(u)s.push(Un[d]||d);else{const p=o===n&&n>=0,f=x$(i,a,t,p);s.push(f),o++}u=!0,a++}else if(Ch.has(d)){u=!1;const{ipa:p,consumed:f}=$$(i,a,t);s.push(...p),a+=f}else u=!1,a++}return s}const Wt=0,jr=1,Xl=2;function E$(e){const t=[];let n=Wt;for(const i of e)switch(n){case Wt:i==="r"?n=jr:t.push(i);break;case jr:{if(i==="r")t.push("r","r"),n=Wt;else{const r=Kl[i];r?(t.push(r),n=Zl.has(r)?Xl:Wt):(t.push("r",i),n=Wt)}break}case Xl:{const r=Kl[i];r?(t.push(r),Zl.has(r)||(n=Wt)):(t.push(i),n=Wt);break}}return n===jr&&t.push("r"),t}function S$(e){if(zh.has(e))return-1;if(ca(e)<=1)return 0;for(const n of f$)if(e.endsWith(n)&&e.length>n.length){const i=e.slice(0,e.length-n.length);return ca(i)}for(const n of h$)if(e.startsWith(n)&&e.length>n.length+1)return 1;return 0}function Ql(e){for(const t of e)if(m$.has(t))return!0;return!1}function k$(e,t){if(t<0||e.length===0)return e;let n=0,i=-1,r=!1;for(let o=0;o<e.length;o++){const u=Ql(e[o]);if(u&&!r){if(n===t){i=o;break}n++}r=u}if(i<0)return e;let s=i;for(;s>0&&!Ql(e[s-1]);)s--;return t===0&&(s=0),[...e.slice(0,s),"ˈ",...e.slice(s)]}function T$(e){if(!e)return[];const t=S$(e);let n;const i=_$(e);if(i.found){const s=ca(i.stem),a=t>=s?-1:t;n=[...Jl(i.stem,e,a),...i.phonemes]}else n=Jl(e,e,t);let r=E$(n);return r=k$(r,t),r}class I${constructor(t={}){this._options=t}get languageCode(){return"sv"}phonemize(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const n=this._phonemizeInternal(t);return{tokens:n.tokens,prosody:new Array(n.tokens.length).fill(null)}}phonemizeWithProsody(t){return t=Ie(t),!t||typeof t!="string"?{tokens:[],prosody:[]}:this._phonemizeInternal(t)}_phonemizeInternal(t){const n=g$(t),i=y$(n),r=[],s=[];let a=!1;for(const o of i)if(o.isPun)for(const u of o.text)r.push(u),s.push({a1:0,a2:0,a3:0});else{a&&(r.push(" "),s.push({a1:0,a2:0,a3:0}));const u=T$(o.text);let d=0;for(const p of u)p!=="ˈ"&&p!=="ˌ"&&d++;for(const p of u){let f=0;p==="ˈ"&&(f=2),r.push(p),s.push({a1:0,a2:f,a3:d})}a=!0}return{tokens:r,prosody:s}}}const Oh=44032,A$=55203,C$=19,pa=21,mn=28,z$="",O$="",P$="",R$="",N$="",D$="",M$="",B$="",L$="",U$="",In="",jt="",Gr="",F$="ɾ",W$="ŋ",qr="ɛ",Vr="ʌ",j$="ɯ",G$="ɰ",q$=["k",B$,"n","t",M$,F$,"m","p",D$,"s",L$,null,R$,U$,N$,P$,O$,z$,"h"],V$=[["a",null],[qr,null],["j","a"],["j",qr],[Vr,null],["e",null],["j",Vr],["j","e"],["o",null],["w","a"],["w",qr],["w","e"],["j","o"],["u",null],["w",Vr],["w","e"],["w","i"],["j","u"],[j$,null],[G$,"i"],["i",null]],Ph=[{ph:null,liaisonInitial:-1,residualFinal:0},{ph:In,liaisonInitial:0,residualFinal:0},{ph:In,liaisonInitial:1,residualFinal:0},{ph:In,liaisonInitial:9,residualFinal:1},{ph:"n",liaisonInitial:-1,residualFinal:0},{ph:"n",liaisonInitial:12,residualFinal:4},{ph:"n",liaisonInitial:-1,residualFinal:0},{ph:jt,liaisonInitial:3,residualFinal:0},{ph:"l",liaisonInitial:5,residualFinal:0},{ph:In,liaisonInitial:0,residualFinal:8},{ph:"m",liaisonInitial:6,residualFinal:8},{ph:"l",liaisonInitial:7,residualFinal:8},{ph:"l",liaisonInitial:9,residualFinal:8},{ph:"l",liaisonInitial:16,residualFinal:8},{ph:"l",liaisonInitial:17,residualFinal:8},{ph:"l",liaisonInitial:-1,residualFinal:0},{ph:"m",liaisonInitial:-1,residualFinal:0},{ph:Gr,liaisonInitial:7,residualFinal:0},{ph:Gr,liaisonInitial:9,residualFinal:17},{ph:jt,liaisonInitial:9,residualFinal:0},{ph:jt,liaisonInitial:10,residualFinal:0},{ph:W$,liaisonInitial:-1,residualFinal:0},{ph:jt,liaisonInitial:12,residualFinal:0},{ph:jt,liaisonInitial:14,residualFinal:0},{ph:In,liaisonInitial:15,residualFinal:0},{ph:jt,liaisonInitial:16,residualFinal:0},{ph:Gr,liaisonInitial:17,residualFinal:0},{ph:jt,liaisonInitial:-1,residualFinal:0}],H$=new Set([",",".",";",":","!","?","。","，","！","？","、"]);function ed(e){return e>=Oh&&e<=A$}function K$(e){const t=e-Oh,n=Math.floor(t/(pa*mn)),i=Math.floor(t%(pa*mn)/mn),r=t%mn;return{initial:n,medial:i,final_:r}}function Z$(e){return e>=4352&&e<=4370}function Y$(e){return e>=4449&&e<=4469}function J$(e){return e>=4520&&e<=4546}function X$(e){const t=[],n=e.length;let i=0;for(;i<n;)if(Z$(e[i])&&i+1<n&&Y$(e[i+1])){const r=e[i]-4352,s=e[i+1]-4449;let a;i+2<n&&J$(e[i+2])?(a=e[i+2]-4520+1,i+=3):(a=0,i+=2);const o=(r*21+s)*28+a+44032;t.push(o)}else t.push(e[i]),i+=1;return t}function Q$(e,t){if(e.initial<C$){const n=q$[e.initial];n!==null&&t.push(n)}if(e.medial<pa){const[n,i]=V$[e.medial];t.push(n),i!==null&&t.push(i)}if(e.final_>0&&e.final_<mn){const n=Ph[e.final_];n.ph!==null&&t.push(n.ph)}}function ev(e,t){if(e.length===0)return;const n=e.map(i=>K$(i));for(let i=0;i<n.length-1;i++){const r=n[i].final_;if(r===0||r>=mn||n[i+1].initial!==11)continue;const s=Ph[r];s.liaisonInitial<0||(n[i+1].initial=s.liaisonInitial,n[i].final_=s.residualFinal)}for(const i of n)Q$(i,t)}function td(e){if(!e)return[];let t=[];for(const a of e)t.push(a.codePointAt(0));t=X$(t);const n=[];let i=!1;const r=t.length;let s=0;for(;s<r;){const a=t[s],o=String.fromCodePoint(a);if(o===" "||o==="	"||o===`
`||o==="\r"){i=!0,s++;continue}if(H$.has(o)){n.push(o),i=!1,s++;continue}if(ed(a)){i&&n.length>0&&n.push(" ");const u=s;for(;s<r&&ed(t[s]);)s++;ev(t.slice(u,s),n),i=!0;continue}if(a>=65&&a<=90||a>=97&&a<=122){i&&n.length>0&&n.push(" "),n.push(o.toLowerCase()),i=!0,s++;continue}s++}return n}class tv{constructor(t={}){this._options=t}get languageCode(){return"ko"}phonemize(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const n=td(t),i=new Array(n.length).fill(null);return{tokens:n,prosody:i}}phonemizeWithProsody(t){if(t=Ie(t),!t||typeof t!="string")return{tokens:[],prosody:[]};const n=td(t),i=n.map(()=>({a1:0,a2:0,a3:0}));return{tokens:n,prosody:i}}}const nv=["å","Å"],iv=["och","att","jag","det","den","inte","som","han","hon","var","har","kan","ska","med","för","sig","sin","min","din","vill","från","när","här","där","också","alla","denna","efter","eller","under","utan","mycket","mellan","genom","bara","sedan","redan","aldrig","alltid","igen","något","några","varje","vilken","vilket","är"],rv={strong_chars:nv,function_words:iv};function sv(e){const t=new Set,n=new Set;if(!e||typeof e!="object")return{functionWords:t,strongChars:n};if(Array.isArray(e.function_words))for(const i of e.function_words)typeof i=="string"&&i&&t.add(i.toLowerCase());if(Array.isArray(e.strong_chars)){for(const i of e.strong_chars)if(typeof i=="string"&&i)for(const r of i)n.add(r)}return{functionWords:t,strongChars:n}}const{functionWords:av,strongChars:ov}=sv(rv),uv=new Map([[12289,","],[12290,"."],[65377,"."],[65380,","]]);function Ma(e){return e>=12288&&e<=12351||e>=65280&&e<=65312||e>=65339&&e<=65344||e>=65371&&e<=65380||e>=65504&&e<=65519}function lv(e){const t=e.codePointAt(0);return Ma(t)?t>=65281&&t<=65374?String.fromCodePoint(t-65248):uv.get(t)??" ":e}function dv(e){let t=!1;for(const i of e)if(Ma(i.codePointAt(0))){t=!0;break}if(!t)return e;let n="";for(const i of e)n+=lv(i);return n}class nd{constructor(t=["ja","en","zh","es","fr","pt","sv"],n={}){this.languages=new Set(t),this.defaultLatinLanguage=n.defaultLatinLanguage||"en",this._hasJa=this.languages.has("ja"),this._hasZh=this.languages.has("zh"),this._hasKo=this.languages.has("ko"),this._hasSv=this.languages.has("sv");const i=new Set;for(const r of this.languages)(r==="en"||r==="es"||r==="pt"||r==="fr"||r==="sv")&&i.add(r);this._detectSwedish=this._hasSv&&i.size>=2}_isKana(t){return t>=12352&&t<=12447||t>=12448&&t<=12543||t>=12784&&t<=12799}_isCJK(t){return t>=19968&&t<=40959||t>=13312&&t<=19903||t>=63744&&t<=64255}_isHangul(t){return t>=44032&&t<=55215||t>=4352&&t<=4607||t>=12592&&t<=12687}_isFullwidthLatin(t){return t>=65313&&t<=65338||t>=65345&&t<=65370}_isHalfwidthScript(t){return t>=65381&&t<=65503}_isLatin(t){return t>=65&&t<=90||t>=97&&t<=122||t>=192&&t<=214||t>=216&&t<=246||t>=248&&t<=255}hasKana(t){for(const n of t)if(this._isKana(n.codePointAt(0)))return!0;return!1}detectChar(t,n=!1){const i=t.codePointAt(0);return this._isKana(i)?this._hasJa?"ja":null:this._isHangul(i)?this._hasKo?"ko":null:this._isCJK(i)?this._hasJa&&this._hasZh?n?"ja":"zh":this._hasJa?"ja":this._hasZh?"zh":null:this._isFullwidthLatin(i)?this.languages.has(this.defaultLatinLanguage)?this.defaultLatinLanguage:null:Ma(i)?null:this._isHalfwidthScript(i)?this._hasJa?"ja":null:this._isLatin(i)&&this.languages.has(this.defaultLatinLanguage)?this.defaultLatinLanguage:null}detectLanguage(t){const n=this.segmentText(t);if(n.length===0)return this.defaultLatinLanguage;const i=new Map;for(const a of n){const o=i.get(a.language)||0;i.set(a.language,o+a.text.length)}let r=this.defaultLatinLanguage,s=0;for(const[a,o]of i)o>s&&(s=o,r=a);return i.size<=1&&r===this.defaultLatinLanguage&&s>0&&console.debug(`[g2p/detect] Latin-only text detected -- defaulting to '${r}'. If this text is ES, FR, PT, or SV, pass options.language explicitly.`),r}segmentText(t){if(!t||!t.trim())return[];const n=this.hasKana(t),i=[];let r=null,s=[];for(const a of t){const o=this.detectChar(a,n);o!==null&&o!==r&&r!==null&&(i.push({language:r,text:s.join("")}),s=[]),o!==null&&(r=o),s.push(a)}return s.length>0&&r!==null&&i.push({language:r,text:s.join("")}),i.length===0&&t.trim()&&i.push({language:this.defaultLatinLanguage,text:t}),this._detectSwedish?this._refineLatinSegmentsForSwedish(i):i}_refineLatinSegmentsForSwedish(t){const n=this.defaultLatinLanguage;if(n==="sv")return t;const i=[];for(const r of t){if(r.language!==n){i.push(r);continue}let s=!1;for(const a of r.text.split(/\s+/)){const o=cv(a).toLowerCase();if(!o)continue;if(av.has(o)){s=!0;break}let u=!1;for(const d of o)if(ov.has(d)){u=!0;break}if(u){s=!0;break}}i.push(s?{language:"sv",text:r.text}:r)}return i}}function cv(e){const t=new Set([".",",",";",":","!","?"]);let n=0,i=e.length;for(;n<i&&t.has(e[n]);)n+=1;for(;i>n&&t.has(e[i-1]);)i-=1;return e.slice(n,i)}const id=2;function pv(e){return e==null?{compatible:!0}:e===id?{compatible:!0}:{compatible:!1,message:`PUA version mismatch: model has pua_compat_version=${e}, but @piper-plus/g2p expects version ${id}. Some phoneme tokens may not encode correctly.`}}const or={"a:":"","i:":"","u:":"","e:":"","o:":"",cl:"",ky:"",kw:"",gy:"",gw:"",ty:"",dy:"",py:"",by:"",ch:"",ts:"",sh:"",zy:"",hy:"",ny:"",my:"",ry:"","?!":"","?.":"","?~":"",N_m:"",N_n:"",N_ng:"",N_uvular:"",rr:"",y_vowel:"",pʰ:"",tʰ:"",kʰ:"",tɕ:"",tɕʰ:"",tʂ:"",tʂʰ:"",tsʰ:"",aɪ:"",eɪ:"",aʊ:"",oʊ:"",an:"",ən:"",aŋ:"",əŋ:"",uŋ:"",ia:"",iɛ:"",iou:"",iaʊ:"",iɛn:"",in:"",iaŋ:"",iŋ:"",iuŋ:"",ua:"",uo:"",uaɪ:"",ueɪ:"",uan:"",uən:"",uaŋ:"",uəŋ:"",yɛ:"",yɛn:"",yn:"",ɻ̩:"",tone1:"",tone2:"",tone3:"",tone4:"",tone5:"",p͈:"",t͈:"",k͈:"",s͈:"",t͈ɕ:"",k̚:"",t̚:"",p̚:"",tʃ:"",dʒ:"",ɛ̃:"",ɑ̃:"",ɔ̃:"",iː:"",yː:"",eː:"",ɛː:"",øː:"",ɑː:"",oː:"",uː:"",ʉː:"",ɔɪ:"",œ̃:"",ɐ̃:""},fv=Object.create(null);for(const[e,t]of Object.entries(or))fv[t]=e;function hv(e){return or[e]??e}class mv{constructor(t,n={}){if(!t||typeof t!="object")throw new Error("phonemeIdMap is required and must be an object");this._map=t,this._strict=n.strict===!0,this._lookupMap=new Map;for(const[i,r]of Object.entries(t))this._lookupMap.set(i,r);for(const[i,r]of Object.entries(or))if(!this._lookupMap.has(i)){const s=t[r];s&&this._lookupMap.set(i,s)}this._bos=this._resolveId("^","BOS"),this._eos=this._resolveId("$","EOS"),this._pad=this._resolveId("_","PAD")}_resolveId(t,n){const i=this._lookupMap.get(t);if(!i||i.length===0)throw new Error(`phonemeIdMap is missing required '${t}' (${n}) entry`);return i[0]}_lookupToken(t){return this._lookupMap.get(t)??null}encode(t){const n=[this._bos],i=new Set;for(let r=0;r<t.length;r++){const s=this._lookupToken(t[r]);if(s)n.push(...s);else{if(this._strict)throw new Error(`Unknown phoneme symbol "${t[r]}" not in phonemeIdMap`);i.add(t[r])}n.push(this._pad)}return n.push(this._eos),{phonemeIds:n,droppedSymbols:[...i]}}encodeWithProsody(t,n){if(!n)return{...this.encode(t),prosodyFlat:null};if(n.length!==t.length)throw new Error(`prosody length (${n.length}) must match tokens length (${t.length})`);const i=[],r=[],s=new Set;i.push(this._bos),r.push(0,0,0);for(let a=0;a<t.length;a++){const o=n[a],u=o?o.a1:0,d=o?o.a2:0,p=o?o.a3:0,f=this._lookupToken(t[a]);if(f)for(const h of f)i.push(h),r.push(u,d,p);else{if(this._strict)throw new Error(`Unknown phoneme symbol "${t[a]}" not in phonemeIdMap`);s.add(t[a])}i.push(this._pad),r.push(0,0,0)}return i.push(this._eos),r.push(0,0,0),{phonemeIds:i,prosodyFlat:r,droppedSymbols:[...s]}}}const rd=1e5,sd=Object.freeze({none:0,"x-weak":100,weak:200,medium:400,strong:700,"x-strong":1e3}),ad=Object.freeze({"x-slow":1.5,slow:1.25,medium:1,fast:.8,"x-fast":.6}),gv=/^\s*<speak[\s>]/s;function Rh(e){return typeof e!="string"?!1:gv.test(e)}function yv(e){const t=e.trim().toLowerCase();if(t.endsWith("ms")){const i=parseFloat(t.slice(0,-2));return Number.isFinite(i)?Math.trunc(i):0}if(t.endsWith("s")){const i=parseFloat(t.slice(0,-1));return Number.isFinite(i)?Math.trunc(i*1e3):0}const n=parseFloat(t);return Number.isFinite(n)?Math.trunc(n):0}function _v(e){const t=e.trim().toLowerCase();if(t in ad)return ad[t];if(t.endsWith("%")){const i=parseFloat(t.slice(0,-1));return Number.isFinite(i)&&i>0?100/i:1}const n=parseFloat(t);return Number.isFinite(n)&&n>0?n:1}function wv(e){const t=e.indexOf("}");return t>=0?e.slice(t+1):e}const od=Object.freeze({amp:"&",lt:"<",gt:">",quot:'"',apos:"'"});function Nh(e){return e.replace(/&([a-zA-Z]+|#\d+|#x[0-9a-fA-F]+);/g,(t,n)=>{if(n.startsWith("#x")){const i=parseInt(n.slice(2),16);return Number.isFinite(i)?String.fromCodePoint(i):t}if(n.startsWith("#")){const i=parseInt(n.slice(1),10);return Number.isFinite(i)?String.fromCodePoint(i):t}return n in od?od[n]:t})}function ud(e){const t={},n=/([a-zA-Z_:][\w:.-]*)\s*=\s*("([^"]*)"|'([^']*)')/g;let i;for(;(i=n.exec(e))!==null;){const r=i[1],s=i[3]!==void 0?i[3]:i[4];t[r]=Nh(s)}return t}function bv(e){const t=[];let n=0;const i=e.length;for(;n<i;){if(e[n]!=="<"){let h=e.indexOf("<",n);h===-1&&(h=i);const g=e.slice(n,h);t.push({kind:"text",text:Nh(g)}),n=h;continue}if(e.startsWith("<!--",n)){const h=e.indexOf("-->",n+4);if(h===-1)throw new SyntaxError("unterminated comment");n=h+3;continue}if(e.startsWith("<![CDATA[",n)){const h=e.indexOf("]]>",n+9);if(h===-1)throw new SyntaxError("unterminated CDATA");t.push({kind:"text",text:e.slice(n+9,h)}),n=h+3;continue}if(e.startsWith("<?",n)){const h=e.indexOf("?>",n+2);if(h===-1)throw new SyntaxError("unterminated processing instruction");n=h+2;continue}if(e.startsWith("<!",n))throw new SyntaxError("DTD / declaration not supported");const r=e.indexOf(">",n+1);if(r===-1)throw new SyntaxError("unterminated tag");let s=e.slice(n+1,r);n=r+1;let a=!1,o=!1;if(s.startsWith("/")&&(a=!0,s=s.slice(1)),s.endsWith("/")&&(o=!0,s=s.slice(0,-1)),s=s.trim(),s.length===0)throw new SyntaxError("empty tag");const u=s.search(/\s/),d=u===-1?s:s.slice(0,u),p=u===-1?"":s.slice(u),f=wv(d);if(a){if(p.trim().length>0)throw new SyntaxError(`close tag with attributes: ${f}`);t.push({kind:"close",name:f})}else o?t.push({kind:"self",name:f,attrs:ud(p)}):t.push({kind:"open",name:f,attrs:ud(p)})}return t}function $v(e){if(e.time!==void 0)return yv(e.time);if(e.strength!==void 0){const t=e.strength.toLowerCase();return sd[t]??400}return sd.medium}function vv(e){const t=[],n=[];let i=1;for(const r of e)if(r.kind==="text"){const s=r.text.trim();s&&t.push({text:s,breakMs:0,rate:i})}else if(r.kind==="open"){const s=i;r.name==="prosody"&&r.attrs.rate!==void 0&&(i=_v(r.attrs.rate)),n.push({name:r.name,prevRate:s})}else if(r.kind==="self")r.name==="break"?t.push({text:"",breakMs:$v(r.attrs),rate:i}):r.name==="prosody"&&r.attrs.rate;else if(r.kind==="close"){let s;for(;n.length>0&&(s=n.pop(),s.name!==r.name););if(s===void 0)throw new SyntaxError(`unmatched close tag: ${r.name}`);i=s.prevRate}if(n.length>0){const r=n.map(s=>s.name).join(", ");throw new SyntaxError(`unclosed tag(s): ${r}`)}return t}function xv(e){return e.filter(t=>t.text.trim().length>0||t.breakMs>0)}function ld(e){let t=e,n;do n=t,t=t.replace(/<[^>]*>/g,"");while(t!==n);return t.trim()}function Ev(e){if(typeof e!="string")throw new TypeError("parseSsml: expected a string");if(!Rh(e))return[{text:e,breakMs:0,rate:1}];if(e.length>rd)throw new RangeError(`SSML input too large: ${e.length} bytes (max: ${rd})`);let t;try{t=bv(e)}catch{return[{text:ld(e)||e,breakMs:0,rate:1}]}let n;try{n=vv(t)}catch{return[{text:ld(e)||e,breakMs:0,rate:1}]}const i=xv(n);return i.length>0?i:[{text:"",breakMs:0,rate:1}]}const Hr=["ja","en","zh","ko","es","fr","pt","pt-PT","sv"],Sv={en:e=>new Aa({cmuDict:e.cmuDict}),ko:()=>new tv,es:()=>new i2,fr:()=>new k2,pt:()=>new Th,"pt-PT":()=>new X2,sv:()=>new I$},kv=new Set(["en","es","fr","pt","pt-PT","sv"]),Tv=new Set(["^","$","?",...["?!","?.","?~"].flatMap(e=>[e,hv(e)])]);class Ba{constructor(t,n,i=null){this._phonemizers=t,this._detector=n,this._zhDetector=i,this._disposed=!1}static async create(t={}){const n=t.languages?t.languages.filter(a=>Hr.includes(a)):[...Hr];if(n.length===0)throw new Error(`G2P.create(): no valid languages specified. Supported languages: ${Hr.join(", ")}`);const i=new Map,r=new nd(n);if(n.includes("ja")){const a=new vw({openjtalkModule:t.openjtalkModule,jaDict:t.jaDict});await a.initialize(),i.set("ja",a)}let s=null;if(n.includes("zh")){const a=t.pinyinDict?Ki(t.pinyinDict):await nh();i.set("zh",new Wb({pinyinDict:a})),s=new nd(n,{defaultLatinLanguage:n.includes("en")?"en":"zh"})}for(const a of n){if(a==="ja"||a==="zh")continue;const o=Sv[a];if(o){const u=o(t);typeof u.initialize=="function"&&await u.initialize(),t.customDicts&&typeof u.setCustomDicts=="function"&&u.setCustomDicts(t.customDicts),i.set(a,u)}}return new Ba(i,r,s)}phonemize(t,n={}){this._ensureNotDisposed(),t=Ie(t);const i=this._resolveLanguage(t,n),r=this._getPhonemizerOrThrow(i),s=i==="zh"?this._phonemizeChineseText(t):r.phonemize(this._prepareText(t,i));return{tokens:s.tokens,prosody:new Array(s.tokens.length).fill(null),language:i}}phonemizeWithProsody(t,n={}){this._ensureNotDisposed(),t=Ie(t);const i=this._resolveLanguage(t,n),r=this._getPhonemizerOrThrow(i);if(i==="zh"){const a=this._phonemizeChineseText(t);return{tokens:a.tokens,prosody:a.prosody,language:i}}if(t=this._prepareText(t,i),typeof r.phonemizeWithProsody=="function"){const a=r.phonemizeWithProsody(t);return{tokens:a.tokens,prosody:a.prosody,language:i}}const s=r.phonemize(t);return{tokens:s.tokens,prosody:new Array(s.tokens.length).fill(null),language:i}}encode(t,n,i={}){this._ensureNotDisposed();const{tokens:r,prosody:s}=this.phonemizeWithProsody(t,i);return new mv(n).encodeWithProsody(r,s)}detectLanguage(t){return this._ensureNotDisposed(),t=Ie(t),this._detector.detectLanguage(t)}segmentText(t){return this._ensureNotDisposed(),t=Ie(t),this._detector.segmentText(t)}dispose(){if(!this._disposed){this._disposed=!0;for(const[,t]of this._phonemizers)typeof t.dispose=="function"&&t.dispose();this._phonemizers.clear()}}_resolveLanguage(t,n){return n.language?n.language:this._detector.detectLanguage(t)}_phonemizeChineseText(t){const n=this._getPhonemizerOrThrow("zh");if(typeof t!="string"||!this._zhDetector)return n.phonemizeWithProsody(t);const i=this._zhDetector.segmentText(t),r=i.some(u=>u.language==="zh"),s=n.isZhEnDispatchEnabled()===!0,a=[],o=[];return i.forEach((u,d)=>{var $,E;const p=u.language,f=this._prepareText(u.text,p),h=(($=i[d-1])==null?void 0:$.language)==="zh"||((E=i[d+1])==null?void 0:E.language)==="zh";if(s&&p==="en"&&r&&h){const w=n.phonemizeEmbeddedEnglishWithProsody(f);a.push(...w.tokens),o.push(...w.prosody);return}const g=this._getPhonemizerOrThrow(p),_=typeof g.phonemizeWithProsody=="function"?g.phonemizeWithProsody(f):g.phonemize(f);_.tokens.forEach((w,b)=>{var k;(p==="ja"?Tv.has(w):w==="^"||w==="$")||(a.push(w),o.push(((k=_.prosody)==null?void 0:k[b])??null))})}),{tokens:a,prosody:o}}_prepareText(t,n){return typeof t!="string"||!kv.has(n)?t:dv(t)}_getPhonemizerOrThrow(t){const n=this._phonemizers.get(t);if(!n){const i=[...this._phonemizers.keys()];throw new Error(`G2P: language "${t}" is not initialised. Available languages: [${i.join(", ")}]. Pass the language in G2P.create({ languages: [...] }) to enable it.`)}return n}_ensureNotDisposed(){if(this._disposed)throw new Error("G2P: instance has been disposed. Create a new instance with G2P.create().")}}const Iv=/[\u000B\u000C\u0085]/g,Av=/[\u0000-\u0008\u000E-\u001F\u007F-\u0084\u0086-\u009F]/g;function Gt(e){return typeof e!="string"?e:e.replace(Iv," ").replace(Av,"")}const Dh=256,Cv=new Set([0,1,2]);function zv(e,t){if(!e||!t||t.length!==e.phonemes.length)return e;const n=[];for(let i=0;i<e.phonemes.length;i++)Cv.has(t[i])||n.push(e.phonemes[i]);return e.phonemes=n,e}function Ov(e,t,n=Dh,i=null){var p,f;if(!Number.isFinite(t)||t<=0)throw new TypeError(`sampleRate must be a positive finite number (Hz), got ${t}`);if(!Number.isFinite(n)||n<=0)throw new TypeError(`hopLength must be a positive finite number (samples), got ${n}`);if(e==null||typeof e.length!="number")throw new TypeError("durations must be a Float32Array, Array, or indexable with a numeric length property");const r=e.length;if(i!=null){if(!Array.isArray(i))throw new TypeError("phonemeTokens must be an array of strings");if(i.length!==r)throw new RangeError(`length mismatch: durations has ${r} elements but phonemeTokens has ${i.length}`)}const s=n/t*1e3,a=new Array(r);let o=0,u=0;const d=i!=null;for(let h=0;h<r;h++){const g=e[h];g<0&&((f=(p=globalThis.console)==null?void 0:p.warn)==null||f.call(p,`negative phoneme duration clamped to 0 (index=${h}, value=${g})`));const $=Math.ceil(g>0?g:0)*s,E=o,w=o+$,b=d?i[h]:`ph_${h}`;a[h]={phoneme:b,start_ms:E,end_ms:w,duration_ms:$},o=w,u+=$}return{phonemes:a,total_duration_ms:u,sample_rate:t}}function Pv(e,t=null){const n={};if(!e)return n;const i=Object.entries(e).sort(([r],[s])=>r<s?-1:r>s?1:0);for(const[r,s]of i){if(!Array.isArray(s))continue;let a=r;if(t&&t[r]!==void 0)a=t[r];else if(r.length===1){const o=r.charCodeAt(0);o>=57344&&o<=63743&&(a=`U+${o.toString(16).toUpperCase().padStart(4,"0")}`)}for(const o of s)typeof o=="number"&&!(o in n)&&(n[o]=a)}return n}class La{constructor(t,n,i="not-requested"){this._wasm=t,this._languages=n,this._disposed=!1,this._japaneseDictionaryStatus=i}get japaneseDictionaryStatus(){return this._japaneseDictionaryStatus}static async create(t,n={}){let i;if(n.wasmLoader)i=await n.wasmLoader();else{const o=n.wasmUrl;if(!o)throw new Error("Either wasmUrl or wasmLoader must be provided");i=await import(o),await i.default()}const r=new i.WasmPhonemizer(t);if(typeof r.setChineseDictionary=="function")try{const o=n.zhDictBaseUrl||new URL("../../assets/",import.meta.url).href,[u,d]=await Promise.all([fetch(new URL("pinyin_single.json",o)),fetch(new URL("pinyin_phrases.json",o))]);if(u.ok&&d.ok){const p=new Uint8Array(await u.arrayBuffer()),f=new Uint8Array(await d.arrayBuffer());r.setChineseDictionary(p,f)}else console.warn("[piper-plus] Chinese pinyin dictionaries not found, zh will use passthrough")}catch(o){console.warn("[piper-plus] Failed to load Chinese dictionaries:",o.message)}const s=n.jaDict?await Nv(r,n.jaDict):"not-requested",a=typeof r.getSupportedLanguages=="function"?Array.from(r.getSupportedLanguages()):["ja","en","zh","ko","es","fr","pt","sv"];return new La(r,a,s)}async loadEnglishDictionary(t){if(typeof this._wasm.setEnglishDictionary!="function")return"unsupported";if(typeof t!="function")return console.warn("[piper-plus] @piper-plus/g2p has no loadCmuDict (CMU dictionary); digits and Latin words inside Chinese text are read letter by letter. Update @piper-plus/g2p."),"failed";try{const n=await t(),i=JSON.stringify(Object.fromEntries(n));return this._wasm.setEnglishDictionary(new TextEncoder().encode(i)),"loaded"}catch(n){return console.warn("[piper-plus] Failed to load the English dictionary into the Rust WASM G2P; English inside Chinese text will use passthrough:",n.message),"failed"}}encode(t,n){const i=this._wasm.phonemize(t,n);try{const r=Array.from(i.phonemeIds);let s=null;const a=i.prosodyFeatures;if(a&&a.length>0){s=[];for(let d=0;d<a.length;d+=3)s.push([a[d],a[d+1],a[d+2]])}const o=i.droppedSymbols,u=o===void 0?null:Array.from(o);return{phonemeIds:r,prosodyFeatures:s,droppedSymbols:u}}finally{i.free()}}detectLanguage(t){return this._wasm.detectLanguage(t)}get supportedLanguages(){return this._languages}dispose(){this._disposed||(this._disposed=!0,this._wasm.free())}}async function Rv(e){if(typeof crypto>"u"||!crypto.subtle)return null;const t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t)).map(n=>n.toString(16).padStart(2,"0")).join("")}async function Nv(e,t){if(typeof e.setJapaneseDictionary!="function")return console.warn("[piper-plus] jaDict was provided but this WASM build bundles its own Japanese dictionary; the option has no effect."),"unsupported";try{const n=await fetch(t.url);if(!n.ok)return console.warn(`[piper-plus] Japanese dictionary fetch failed (${n.status}); ja will use passthrough.`),"failed";const i=await n.arrayBuffer();if(t.sha256){const r=await Rv(i);if(r===null)console.warn("[piper-plus] crypto.subtle unavailable -- skipping Japanese dictionary integrity check. Serve over HTTPS for full verification.");else if(r!==t.sha256)return console.warn(`[piper-plus] Japanese dictionary SHA-256 mismatch (expected ${t.sha256}, got ${r}); ja will use passthrough.`),"failed"}return e.setJapaneseDictionary(new Uint8Array(i)),"loaded"}catch(n){return console.warn("[piper-plus] Failed to load Japanese dictionary:",n.message),"failed"}}class Ua{constructor(t,n,i){this._g2p=t,this._phonemeIdMap=n,this._languages=i,this._disposed=!1}static async create(t,n,i={}){const r=await Ba.create({languages:t,...i});return new Ua(r,n,t)}encode(t,n){const i=this._g2p.encode(t,this._phonemeIdMap,{language:n});let r=null;if(i.prosodyFlat&&i.prosodyFlat.length>0){const o=i.prosodyFlat;r=[];for(let u=0;u<o.length;u+=3)r.push([o[u],o[u+1],o[u+2]])}const s={phonemeIds:i.phonemeIds,prosodyFeatures:r};if(Array.isArray(i.droppedSymbols))return s.droppedSymbols=i.droppedSymbols,s;let a;return Object.defineProperty(s,"droppedSymbols",{enumerable:!0,get:()=>a??(a=this._findDroppedSymbols(t,n))}),s}_findDroppedSymbols(t,n){const i=this._phonemeIdMap,{tokens:r}=this._g2p.phonemizeWithProsody(t,{language:n}),s=r.filter(a=>!Object.hasOwn(i,a)&&!Object.hasOwn(i,or[a]??""));return[...new Set(s)]}detectLanguage(t){return this._g2p.detectLanguage(t)}get supportedLanguages(){return this._languages}dispose(){this._disposed||(this._disposed=!0,this._g2p.dispose())}}class Dv{constructor({phonemizers:t,fallback:n,detector:i}){this._phonemizers=t,this._fallback=n||null,this._detector=i||null,this._disposed=!1}encode(t,n){const i=n||this.detectLanguage(t),r=this._phonemizers.get(i)||this._fallback;if(!r)throw new Error(`No phonemizer registered for language "${i}" and no fallback configured`);return r.encode(t,i)}detectLanguage(t){if(this._detector)return this._detector.detectLanguage(t);const n=this._phonemizers.values().next().value;if(n)return n.detectLanguage(t);if(this._fallback)return this._fallback.detectLanguage(t);throw new Error("No phonemizers registered")}get supportedLanguages(){const t=new Set;for(const[n]of this._phonemizers)t.add(n);if(this._fallback)for(const n of this._fallback.supportedLanguages)t.add(n);return[...t]}dispose(){if(this._disposed)return;this._disposed=!0;const t=new Set;for(const n of this._phonemizers.values())t.has(n)||(t.add(n),n.dispose());this._fallback&&!t.has(this._fallback)&&this._fallback.dispose()}}const Yi=15,Mv=3,Mh=0,$i=256,dd=.01,pn=2205;function cd(e,t){const n=e.length;if(n-2<Mv)return{phonemeIds:e,prosodyFeatures:t,wasPadded:!1,frontPad:0,backPad:0};if(n>=Yi)return{phonemeIds:e,prosodyFeatures:t,wasPadded:!1,frontPad:0,backPad:0};const r=Yi-n,s=Math.floor(r/2),a=r-s,o=e.slice(0,1),u=e.slice(1,-1),d=e.slice(-1),p=[...o,...new Array(s).fill(0),...u,...new Array(a).fill(0),...d];let f=null;if(t!=null){const h=t.slice(0,1),g=t.slice(1,-1),_=t.slice(-1);f=[...h,...new Array(s).fill(null).map(()=>[0,0,0]),...g,...new Array(a).fill(null).map(()=>[0,0,0]),..._]}return{phonemeIds:p,prosodyFeatures:f,wasPadded:!0,frontPad:s,backPad:a}}function Bv(e,t,n,i,r,s=Mh){if(n<=0&&i<=0||t==null||r<=0)return e;const a=1+n+i+1;if(t.length<a)return e;let o=0;for(let w=0;w<1+n;w++)o+=t[w];const u=Math.trunc(o*r);let d=0;if(i>0){const w=t.length-1-i;for(let b=w;b<t.length-1;b++)d+=t[b]}const p=Math.trunc(d*r),f=t[t.length-1],h=Math.max(0,f-s),g=p+Math.trunc(h*r),_=e.length,$=Math.max(0,u);let E=_-g;return E<$&&(E=$),$>=_||E<=0||$>=E?e:e.subarray($,E)}function Lv(e,t,n,i=Mh){if(n<=0||t==null||t.length===0)return e;const r=t[t.length-1],s=Math.ceil(r),a=Math.max(0,s-i);if(a<=0)return e;const o=Math.trunc(a*n);return o>=e.length?e:e.subarray(0,e.length-o)}function pd(e,t=256){const n=e.length;if(n<=pn)return e;const i=Math.floor(n/t);if(i===0)return e;let r=-1,s=-1;for(let p=0;p<i;p++){const f=p*t;let h=0;for(let _=0;_<t;_++){const $=e[f+_];h+=$*$}Math.sqrt(h/t)>dd&&(r<0&&(r=p),s=p)}const a=n%t;if(a>0){const p=i*t;let f=0;for(let g=0;g<a;g++){const _=e[p+g];f+=_*_}Math.sqrt(f/a)>dd&&(r<0&&(r=i),s=i)}if(r<0)return e.slice(0,pn);let o=r*t,u=Math.min((s+1)*t,n);if(u-o<pn){const p=Math.floor((o+u)/2),f=Math.floor(pn/2);o=Math.max(0,p-f),u=Math.min(n,o+pn),o=Math.max(0,u-pn)}return e.slice(o,u)}function fd(e,t,n){if(e>=Yi)return{noiseScale:t,noiseW:n};const i=Math.min(1,e/Yi);return{noiseScale:t*Math.max(.5,i),noiseW:n*Math.max(.4,i)}}const Fn=.4,Wn=1,jn=.5,vi=22050,Kr=100,Uv=1,Fv=2,Wv=8,jv=2,Gv=Fn,qv=Wn,Vv=jn,Hv=/[\u3040-\u30FF]/,Kv=/[\u3400-\u9FFF]/;class Fa{constructor(){this._session=null,this._config=null,this._phonemizer=null,this._unavailableLanguages=new Map,this._loadWasmEnglishDictionary=null,this._ort=null,this._initialized=!1,this._warmupPromise=null,this._speakerInputSession=null,this._speakerInputContract=null}static async initialize(t={}){const n=new Fa;return await n._init(t),n}async synthesize(t,n={}){var I,A,z,x,M,B;if(t=Gt(t),this._assertReady(),this._warmupPromise&&(await this._warmupPromise,this._warmupPromise=null),!t)throw new Error("text is required");if(n.speakerEmbedding!==void 0&&n.speakerEmbedding!==null&&!(n.speakerEmbedding instanceof Float32Array))throw new TypeError("options.speakerEmbedding must be a Float32Array");if(n.ssml!==!1&&Rh(t))return this.synthesizeSsml(t,n);const i=n.language||this._detectLanguage(t);let r=n.noiseScale??((I=this._config.inference)==null?void 0:I.noise_scale)??Fn;const s=n.lengthScale??((A=this._config.inference)==null?void 0:A.length_scale)??Wn;let a=n.noiseW??((z=this._config.inference)==null?void 0:z.noise_w)??jn,{phonemeIds:o,prosodyFeatures:u}=await this._textToPhonemeIds(t,i);const d=o.length,p=fd(d,r,a);r=p.noiseScale,a=p.noiseW;const f=o,h=cd(o,u);o=h.phonemeIds,u=h.prosodyFeatures;const g=h.wasPadded,_=h.frontPad,$=h.backPad,E=await this._infer(o,u,{noiseScale:r,lengthScale:s,noiseW:a,language:i,speakerEmbedding:n.speakerEmbedding});let w=E.audio;const b=E.durations;if(g)if(b!=null){const W=((x=this._config.audio)==null?void 0:x.hop_size)??$i;w=Bv(w,b,_,$,W>0?W:$i)}else w=pd(w);else if(b!=null){const W=((M=this._config.audio)==null?void 0:M.hop_size)??$i;w=Lv(w,b,W>0?W:$i)}const S=((B=this._config.audio)==null?void 0:B.sample_rate)??vi,k=this._createTiming(b,f);return new Or(w,S,k)}async synthesizeSsml(t,n={}){var h,g,_,$;if(t=Gt(t),this._assertReady(),this._warmupPromise&&(await this._warmupPromise,this._warmupPromise=null),typeof t!="string"||t.length===0)throw new Error("ssmlText is required");const i=Ev(t),r=((h=this._config.audio)==null?void 0:h.sample_rate)??vi,s=n.noiseScale??((g=this._config.inference)==null?void 0:g.noise_scale)??Fn,a=n.lengthScale??((_=this._config.inference)==null?void 0:_.length_scale)??Wn,o=n.noiseW??(($=this._config.inference)==null?void 0:$.noise_w)??jn,u=[];for(const E of i){const w=Gt(E.text);if(w&&w.length>0){const b=n.language||this._detectLanguage(w),{phonemeIds:S,prosodyFeatures:k}=await this._textToPhonemeIds(w,b);if(S.length!==0){const I=await this._infer(S,k,{noiseScale:s,lengthScale:a*(E.rate??1),noiseW:o,language:b});u.push(I.audio)}}if(E.breakMs&&E.breakMs>0){const b=Math.max(0,Math.floor(E.breakMs/1e3*r));b>0&&u.push(new Float32Array(b))}}let d=0;for(const E of u)d+=E.length;const p=new Float32Array(d);let f=0;for(const E of u)p.set(E,f),f+=E.length;return new Or(p,r,null)}async synthesizeWithVoiceCloning(t,n,i={}){var S,k,I,A;if(t=Gt(t),this._assertReady(),this._warmupPromise&&(await this._warmupPromise,this._warmupPromise=null),!t)throw new Error("text is required");if(!n||!(n instanceof Float32Array))throw new Error("speakerEmbedding must be a Float32Array");if(n.length===0)throw new Error("speakerEmbedding must be non-empty");const r=i.language||this._detectLanguage(t);let s=i.noiseScale??((S=this._config.inference)==null?void 0:S.noise_scale)??Fn;const a=i.lengthScale??((k=this._config.inference)==null?void 0:k.length_scale)??Wn;let o=i.noiseW??((I=this._config.inference)==null?void 0:I.noise_w)??jn,{phonemeIds:u,prosodyFeatures:d}=await this._textToPhonemeIds(t,r);const p=u.length,f=fd(p,s,o);s=f.noiseScale,o=f.noiseW;const h=cd(u,d);u=h.phonemeIds,d=h.prosodyFeatures;const g=h.wasPadded,_=await this._infer(u,d,{noiseScale:s,lengthScale:a,noiseW:o,language:r,speakerEmbedding:n});let $=_.audio;const E=_.durations;g&&($=pd($));const w=((A=this._config.audio)==null?void 0:A.sample_rate)??vi,b=this._createTiming(E,u);return new Or($,w,b)}async synthesizeFromReferenceAudio({text:t,referenceWav:n,encoder:i,sampleRate:r,options:s={}}){if(t=Gt(t),!t)throw new Error("text is required");if(!n)throw new Error("referenceWav is required");if(!i||typeof i.encode!="function")throw new TypeError("encoder must be an initialized SpeakerEncoder instance");const a=await i.encode(n,r);return this.synthesize(t,{...s,speakerEmbedding:a})}async findDroppedSymbols(t,n={}){if(t=Gt(t),this._assertReady(),!t)throw new Error("text is required");const i=n.language||this._detectLanguage(t),{droppedSymbols:r}=await this._textToPhonemeIds(t,i);if(!Array.isArray(r))throw new Error(`The ${i} phonemizer does not report dropped symbols (outdated WASM or G2P build).`);return r}async synthesizeStreaming(t,n={}){var d,p,f;if(t=Gt(t),this._assertReady(),!t)throw new Error("text is required");const i=n.language||this._detectLanguage(t),r=n.noiseScale??((d=this._config.inference)==null?void 0:d.noise_scale)??Fn,s=n.lengthScale??((p=this._config.inference)==null?void 0:p.length_scale)??Wn,a=n.noiseW??((f=this._config.inference)==null?void 0:f.noise_w)??jn,o=n.onChunk||(()=>{});await new V1({phonemize:async h=>{const{phonemeIds:g}=await this._textToPhonemeIds(h,i);return g},synthesize:async h=>(await this._infer(h,null,{noiseScale:r,lengthScale:s,noiseW:a,language:i,speakerEmbedding:n.speakerEmbedding})).audio,onAudioChunk:o}).synthesizeAndPlay(t,i)}dispose(){this._session&&(typeof this._session.release=="function"&&this._session.release(),this._session=null),this._phonemizer&&(this._phonemizer.dispose(),this._phonemizer=null),this._sessionManager=null,this._speakerInputSession=null,this._speakerInputContract=null,this._modelUrl=null,this._warmupPromise=null,this._initialized=!1}get isInitialized(){return this._initialized}get config(){return this._config}async _init(t){const n=t.ort||globalThis.ort;if(!n)throw new Error("onnxruntime-web is required. Pass it via options.ort or load it globally.");this._ort=n;const i=t.onProgress||(()=>{});try{i({stage:"model",progress:0,message:"Resolving model..."});const s=await new ow({showModelNotice:t.showModelNotice}).resolveUrls(t.model),{modelUrl:a,configUrl:o,configFallbackUrl:u}=s;eh(s.notice??Qs(t.model),{showModelNotice:t.showModelNotice}),i({stage:"model",progress:.1,message:"Downloading config..."});let d=await fetch(o);if(!d.ok&&d.status===404&&u&&(d=await fetch(u)),!d.ok)throw new Error(`Failed to fetch config: ${d.status} ${d.statusText}`);this._config=await d.json();const p=pv(this._config.pua_compat_version);p.compatible||console.warn(`[piper-plus] ${p.message}`),i({stage:"model",progress:.3,message:"Creating ONNX session..."}),this._sessionManager=new F1({ort:n,gpu:void 0}),this._modelUrl=a,this._session=await this._sessionManager.createSession(a),this._refreshInputContract(),i({stage:"model",progress:.7,message:"Model loaded."}),i({stage:"phonemizer",progress:0,message:"Initializing phonemizer..."});let f=this._config.language_id_map?Object.keys(this._config.language_id_map):void 0;const h=new Map;let g=null;this._unavailableLanguages.clear();const _=new Set(["ja","zh"]),$=new Set(["en"]);if(f&&f.some(k=>_.has(k)))try{g=await La.create(JSON.stringify(this._config),{wasmUrl:t.wasmG2pUrl||"../../dist/rust-wasm/piper_plus_wasm.js",wasmLoader:t.wasmLoader});const k=g.supportedLanguages;for(const I of f)k.includes(I)&&!$.has(I)&&h.set(I,g)}catch(k){const I=f.filter(A=>_.has(A));if(f=f.filter(A=>!_.has(A)),f.length===0)throw new Error(`[piper-plus] Rust WASM G2P failed to load and the model has no other language (${I.join(", ")}): ${k.message}. Check that options.wasmG2pUrl points to a reachable piper_plus_wasm.js.`);console.warn(`[piper-plus] Rust WASM G2P failed to load, excluding ${I.join(", ")}:`,k.message);for(const A of I)this._unavailableLanguages.set(A,k.message)}const w=f==null?void 0:f.filter(k=>!h.has(k)),b=!w||w.length>0;let S=null;if(b&&(S=await Ua.create(w,this._config.phoneme_id_map),w))for(const k of w)h.set(k,S);if(this._loadWasmEnglishDictionary=null,g&&h.get("zh")===g&&f.includes("en")){let k=null;this._loadWasmEnglishDictionary=()=>(k??(k=g.loadEnglishDictionary(th).finally(()=>{this._loadWasmEnglishDictionary=null})),k)}this._phonemizer=new Dv({phonemizers:h,fallback:S||g,detector:g||S}),i({stage:"phonemizer",progress:1,message:"Phonemizer ready."}),this._initialized=!0,i({stage:"ready",progress:1,message:"PiperPlus ready."})}catch(r){throw this.dispose(),r}}_detectLanguage(t){const n=this._phonemizer.detectLanguage(t),i=this._unavailableLanguages;if(i.has("ja")&&Hv.test(t))return"ja";if(Kv.test(t)){if(i.has("zh"))return"zh";if(i.has("ja"))return"ja"}return n}async _textToPhonemeIds(t,n){const i=this._unavailableLanguages.get(n);if(i!==void 0)throw new Error(`[piper-plus] Cannot synthesize "${n}": the Rust WASM G2P failed to load (${i}). Check that options.wasmG2pUrl points to a reachable piper_plus_wasm.js.`);return this._loadWasmEnglishDictionary&&(n||this._phonemizer.detectLanguage(t))==="zh"&&await this._loadWasmEnglishDictionary(),this._phonemizer.encode(t,n)}_getPhonemeIdToTokenMap(){var t;return this._phonemeIdToTokenMap===void 0&&(this._phonemeIdToTokenMap=Pv(((t=this._config)==null?void 0:t.phoneme_id_map)??null)),this._phonemeIdToTokenMap}_createTiming(t,n){var d,p;if(!t)return null;const i=((p=(d=this._config)==null?void 0:d.audio)==null?void 0:p.sample_rate)??vi,r=this._getPhonemeIdToTokenMap(),s=Math.min(t.length,n.length),a=new Array(s);for(let f=0;f<s;f++)a[f]=r[n[f]]??`ph_${f}`;const o=s===t.length?t:t.subarray?t.subarray(0,s):Array.from(t).slice(0,s),u=Ov(o,i,Dh,a);return zv(u,n.slice(0,s))}async _infer(t,n,{noiseScale:i,lengthScale:r,noiseW:s,language:a,speakerEmbedding:o}){var w,b;const u=this._ort;this._speakerInputSession!==this._session&&this._refreshInputContract();const d=new u.Tensor("int64",new BigInt64Array(Array.from(t,S=>BigInt(S))),[1,t.length]),p=new u.Tensor("int64",new BigInt64Array([BigInt(t.length)]),[1]),f=new u.Tensor("float32",new Float32Array([i,r,s]),[3]),h={input:d,input_lengths:p,scales:f};if(this._config.language_id_map&&a){const S=this._config.language_id_map[a];S!==void 0&&(h.lid=new u.Tensor("int64",new BigInt64Array([BigInt(S)]),[1]))}if(Object.assign(h,Tl(u,this._speakerInputContract,o)),n&&this._config.prosody_id_map&&this._hasProsodyFeatures){const S=[];for(const[k,I,A]of n)S.push(BigInt(k),BigInt(I),BigInt(A));h.prosody_features=new u.Tensor("int64",new BigInt64Array(S),[1,t.length,3])}let g;try{g=await this._session.run(h)}catch(S){if(((w=this._sessionManager)==null?void 0:w.currentProvider)==="webgpu"&&((b=S==null?void 0:S.message)!=null&&b.includes("Unsupported data type")))console.warn("[piper-plus] WebGPU inference failed (likely int64 unsupported). Recreating session with WASM backend.",S.message),typeof this._session.release=="function"&&await this._session.release(),this._sessionManager._gpu=void 0,this._session=await this._sessionManager.createSession(this._modelUrl),this._refreshInputContract(),delete h.speaker_embedding,delete h.speaker_embedding_mask,Object.assign(h,Tl(u,this._speakerInputContract,o)),g=await this._session.run(h);else throw S}const _=g.output||g[Object.keys(g)[0]],$=new Float32Array(_.data);let E=null;return g.durations&&g.durations.data&&(E=new Float32Array(g.durations.data)),{audio:$,durations:E}}async _runWarmup(t=jv){const n=new Array(Kr);n[0]=Uv;for(let i=1;i<Kr-1;i++)n[i]=Wv;n[Kr-1]=Fv;for(let i=0;i<t;i++)try{await this._infer(n,null,{noiseScale:Gv,lengthScale:qv,noiseW:Vv})}catch(r){console.warn(`[piper-plus] warmup run ${i+1}/${t} failed:`,r);return}}_assertReady(){if(!this._initialized)throw new Error("PiperPlus is not initialized. Call PiperPlus.initialize() first.")}_refreshInputContract(){const t=cw(this._session);this._speakerInputContract=t,this._speakerInputSession=this._session,this._hasSpeakerEmbedding=t.embedding!==null,this._hasProsodyFeatures=(this._session.inputNames||[]).includes("prosody_features")}}/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Wa=Object.defineProperty,Zv=Object.getOwnPropertyDescriptor,Yv=Object.getOwnPropertyNames,Jv=Object.prototype.hasOwnProperty,Xv=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),L=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}},vn=(e,t)=>{for(var n in t)Wa(e,n,{get:t[n],enumerable:!0})},Qv=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Yv(t))!Jv.call(e,r)&&r!==n&&Wa(e,r,{get:()=>t[r],enumerable:!(i=Zv(t,r))||i.enumerable});return e},Zn=e=>Qv(Wa({},"__esModule",{value:!0}),e),fn,ft,Zr,tn,Yr,Bh,Lh,ja=L(()=>{"use strict";fn=new Map,ft=[],Zr=new WeakMap,tn=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=fn.get(e);if(i===void 0)fn.set(e,{backend:t,priority:n});else{if(i.priority>n)return;if(i.priority===n&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let r=ft.indexOf(e);r!==-1&&ft.splice(r,1);for(let s=0;s<ft.length;s++)if(fn.get(ft[s]).priority<=n){ft.splice(s,0,e);return}ft.push(e)}return}throw new TypeError("not a valid backend")},Yr=async e=>{let t=fn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{if(!n){let i=t.backend,r=Zr.get(i);t.initPromise=r?r.then(async()=>i.init(e),async()=>i.init(e)):i.init(e),Zr.set(i,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(i){return n||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Bh=async e=>{let t=e.executionProviders||[],n=t.map(u=>typeof u=="string"?u:u.name),i=n.length===0?ft:n,r,s=[],a=new Set;for(let u of i){let d=await Yr(u);typeof d=="string"?s.push({name:u,err:d}):(r||(r=d),r===d&&a.add(u))}if(!r)throw new Error(`no available backend found. ERR: ${s.map(u=>`[${u.name}] ${u.err}`).join(", ")}`);for(let{name:u,err:d}of s)n.includes(u)&&console.warn(`removing requested execution provider "${u}" from session options because it is not available: ${d}`);let o=t.filter(u=>a.has(typeof u=="string"?u:u.name));return[r,new Proxy(e,{get:(u,d)=>d==="executionProviders"?o:Reflect.get(u,d)})]},Lh=async()=>{let e=[];for(let n of ft){if(typeof fn.get(n).backend.createLoraAdapterHandler!="function")continue;let i=await Yr(n);if(typeof i!="string")return i;e.push({name:n,err:i})}let t=e.length===0?"":` ERR: ${e.map(n=>`[${n.name}] ${n.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),ex=L(()=>{"use strict";ja()}),Uh,tx=L(()=>{"use strict";Uh="1.31.1"}),Jr,Oe,Fh=L(()=>{"use strict";tx(),Jr="warning",Oe={wasm:{},webgl:{},webgpu:{},versions:{common:Uh},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Jr=e}},get logLevel(){return Jr}},Object.defineProperty(Oe,"logLevel",{enumerable:!0})}),xe,nx=L(()=>{"use strict";Fh(),xe=Oe}),Yn,Xr,qe,Ue,Ot,Pt,Ga=L(()=>{"use strict";Fh(),Yn=(e,t)=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||console.timeStamp(`${e}::ORT::${t}`)},Xr=(e,t)=>{var r;let n=((r=new Error().stack)==null?void 0:r.split(/\r\n|\r|\n/g))||[],i=!1;for(let s=0;s<n.length;s++){if(i&&!n[s].includes("TRACE_FUNC")){let a=`FUNC_${e}::${n[s].trim().split(" ")[1]}`;t&&(a+=`::${t}`),Yn("CPU",a);return}n[s].includes("TRACE_FUNC")&&(i=!0)}},qe=e=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||Xr("BEGIN",e)},Ue=e=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||Xr("END",e)},Ot=e=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||console.time(`ORT::${e}`)},Pt=e=>{(typeof Oe.trace>"u"?!Oe.wasm.trace:!Oe.trace)||console.timeEnd(`ORT::${e}`)}}),qa,Wh=L(()=>{"use strict";ja(),Ga(),qa=class jh{constructor(t,n){this.backend=t,this.handler=n}static async create(t){if(qe(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let n=await Lh(),i=await n.createLoraAdapterHandler(t);return Ue(),new jh(n,i)}async release(){return this.handler.dispose()}}}),Gh,qh,ix=L(()=>{"use strict";Gh=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let i=n.getContext("2d");if(i!=null){let r,s;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(r=e.dims[2],s=e.dims[3]):(r=e.dims[3],s=e.dims[2]);let a=(t==null?void 0:t.format)!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,u,d;o===void 0||o.mean===void 0?u=[255,255,255,255]:typeof o.mean=="number"?u=[o.mean,o.mean,o.mean,o.mean]:(u=[o.mean[0],o.mean[1],o.mean[2],0],o.mean[3]!==void 0&&(u[3]=o.mean[3])),o===void 0||o.bias===void 0?d=[0,0,0,0]:typeof o.bias=="number"?d=[o.bias,o.bias,o.bias,o.bias]:(d=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(d[3]=o.bias[3]));let p=s*r,f=0,h=p,g=p*2,_=-1;a==="RGBA"?(f=0,h=p,g=p*2,_=p*3):a==="RGB"?(f=0,h=p,g=p*2):a==="RBG"&&(f=0,g=p,h=p*2);for(let $=0;$<s;$++)for(let E=0;E<r;E++){let w=(e.data[f++]-d[0])*u[0],b=(e.data[h++]-d[1])*u[1],S=(e.data[g++]-d[2])*u[2],k=_===-1?255:(e.data[_++]-d[3])*u[3];i.fillStyle="rgba("+w+","+b+","+S+","+k+")",i.fillRect(E,$,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},qh=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(n!=null){let r,s,a;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(r=e.dims[2],s=e.dims[1],a=e.dims[3]):(r=e.dims[3],s=e.dims[2],a=e.dims[1]);let o=t!==void 0&&t.format!==void 0?t.format:"RGB",u=t==null?void 0:t.norm,d,p;u===void 0||u.mean===void 0?d=[255,255,255,255]:typeof u.mean=="number"?d=[u.mean,u.mean,u.mean,u.mean]:(d=[u.mean[0],u.mean[1],u.mean[2],255],u.mean[3]!==void 0&&(d[3]=u.mean[3])),u===void 0||u.bias===void 0?p=[0,0,0,0]:typeof u.bias=="number"?p=[u.bias,u.bias,u.bias,u.bias]:(p=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(p[3]=u.bias[3]));let f=s*r;if(t!==void 0&&(t.format!==void 0&&a===4&&t.format!=="RGBA"||a===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let h=4,g=0,_=1,$=2,E=3,w=0,b=f,S=f*2,k=-1;o==="RGBA"?(w=0,b=f,S=f*2,k=f*3):o==="RGB"?(w=0,b=f,S=f*2):o==="RBG"&&(w=0,S=f,b=f*2),i=n.createImageData(r,s);for(let I=0;I<s*r;g+=h,_+=h,$+=h,E+=h,I++)i.data[g]=(e.data[w++]-p[0])*d[0],i.data[_]=(e.data[b++]-p[1])*d[1],i.data[$]=(e.data[S++]-p[2])*d[2],i.data[E]=k===-1?255:(e.data[k++]-p[3])*d[3]}else throw new Error("Can not access image data");return i}}),xi,Vh,Hh,Kh,Zh,Yh,rx=L(()=>{"use strict";Va(),xi=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:i}=t,r=t.norm??{mean:255,bias:0},s,a;typeof r.mean=="number"?s=[r.mean,r.mean,r.mean,r.mean]:s=[r.mean[0],r.mean[1],r.mean[2],r.mean[3]??255],typeof r.bias=="number"?a=[r.bias,r.bias,r.bias,r.bias]:a=[r.bias[0],r.bias[1],r.bias[2],r.bias[3]??0];let o=t.format!==void 0?t.format:"RGBA",u=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=n*i,p=u==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),f=4,h=0,g=1,_=2,$=3,E=0,w=d,b=d*2,S=-1;o==="RGB"&&(f=3,h=0,g=1,_=2,$=-1),u==="RGBA"?S=d*3:u==="RBG"?(E=0,b=d,w=d*2):u==="BGR"&&(b=0,w=d,E=d*2);for(let k=0;k<d;k++,h+=f,_+=f,g+=f,$+=f)p[E++]=(e[h]+a[0])/s[0],p[w++]=(e[g]+a[1])/s[1],p[b++]=(e[_]+a[2])/s[2],S!==-1&&$!==-1&&(p[S++]=(e[$]+a[3])/s[3]);return u==="RGBA"?new je("float32",p,[1,4,n,i]):new je("float32",p,[1,3,n,i])},Vh=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,r=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,s=typeof e=="string",a,o=t??{},u=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=p=>typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||p instanceof OffscreenCanvas?p.getContext("2d"):null;if(n){let p=u();p.width=e.width,p.height=e.height;let f=d(p);if(f!=null){let h=e.height,g=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(h=t.resizedHeight,g=t.resizedWidth),t!==void 0){if(o=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");o.tensorFormat="RGBA",o.height=h,o.width=g}else o.tensorFormat="RGBA",o.height=h,o.width=g;f.drawImage(e,0,0),a=f.getImageData(0,0,g,h).data}else throw new Error("Can not access image data")}else if(i){let p,f;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(p=t.resizedHeight,f=t.resizedWidth):(p=e.height,f=e.width),t!==void 0&&(o=t),o.format="RGBA",o.height=p,o.width=f,t!==void 0){let h=u();h.width=f,h.height=p;let g=d(h);if(g!=null)g.putImageData(e,0,0),a=g.getImageData(0,0,f,p).data;else throw new Error("Can not access image data")}else a=e.data}else if(r){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let p=u();p.width=e.width,p.height=e.height;let f=d(p);if(f!=null){let h=e.height,g=e.width;return f.drawImage(e,0,0,g,h),a=f.getImageData(0,0,g,h).data,o.height=h,o.width=g,xi(a,o)}else throw new Error("Can not access image data")}else{if(s)return new Promise((p,f)=>{let h=u(),g=d(h);if(!e||!g)return f();let _=new Image;_.crossOrigin="Anonymous",_.src=e,_.onload=()=>{h.width=_.width,h.height=_.height,g.drawImage(_,0,0,h.width,h.height);let $=g.getImageData(0,0,h.width,h.height);o.height=h.height,o.width=h.width,p(xi($.data,o))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(a!==void 0)return xi(a,o);throw new Error("Input data provided is not supported - aborted tensor creation")},Hh=(e,t)=>{let{width:n,height:i,download:r,dispose:s}=t,a=[1,i,n,4];return new je({location:"texture",type:"float32",texture:e,dims:a,download:r,dispose:s})},Kh=(e,t)=>{let{dataType:n,dims:i,download:r,dispose:s}=t;return new je({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:i,download:r,dispose:s})},Zh=(e,t)=>{let{dataType:n,dims:i,download:r,dispose:s}=t;return new je({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:i,download:r,dispose:s})},Yh=(e,t,n)=>new je({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),Xt,Gn,Qr,Jh,sx=L(()=>{"use strict";Xt=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Gn=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Qr=!1,Jh=()=>{if(!Qr){Qr=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,i=typeof n<"u"&&n.from;e&&(Xt.set("int64",BigInt64Array),Gn.set(BigInt64Array,"int64")),t&&(Xt.set("uint64",BigUint64Array),Gn.set(BigUint64Array,"uint64")),i?(Xt.set("float16",n),Gn.set(n,"float16")):Xt.set("float16",Uint16Array)}}}),Xh,Qh,ax=L(()=>{"use strict";Va(),Xh=e=>{let t=1;for(let n=0;n<e.length;n++){let i=e[n];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${n}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${i}`);t*=i}return t},Qh=(e,t)=>{switch(e.location){case"cpu":return new je(e.type,e.data,t);case"cpu-pinned":return new je({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new je({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new je({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new je({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),je,Va=L(()=>{"use strict";ix(),rx(),sx(),ax(),je=class{constructor(e,t,n){Jh();let i,r;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,r=e.dims,e.location){case"cpu-pinned":{let a=Xt.get(i);if(!a)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof a))throw new TypeError(`buffer should be of type ${a.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let a,o;if(typeof e=="string")if(i=e,o=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");a=t}else{let u=Xt.get(e);if(u===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&u===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${u.name} as data.`);e==="uint64"||e==="int64"?a=u.from(t,BigInt):a=u.from(t)}else if(t instanceof u)a=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")a=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&u!==Uint16Array)a=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${i} tensor's data must be type of ${u}`)}else if(o=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let u=typeof e[0];if(u==="string")i="string",a=e;else if(u==="boolean")i="bool",a=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${u}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",a=Uint8Array.from(e);else{let u=Gn.get(e.constructor);if(u===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=u,a=e}if(o===void 0)o=[a.length];else if(!Array.isArray(o))throw new TypeError("A tensor's dims must be a number array");r=o,this.cpuData=a,this.dataLocation="cpu"}let s=Xh(r);if(this.cpuData&&s!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(s/2)===this.cpuData.length))throw new Error(`Tensor's size(${s}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=r,this.size=s}static async fromImage(e,t){return Vh(e,t)}static fromTexture(e,t){return Hh(e,t)}static fromGpuBuffer(e,t){return Kh(e,t)}static fromMLTensor(e,t){return Zh(e,t)}static fromPinnedBuffer(e,t,n){return Yh(e,t,n)}toDataURL(e){return Gh(this,e)}toImageData(e){return qh(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Qh(this,e)}}}),it,em=L(()=>{"use strict";Va(),it=je}),tm,ox=L(()=>{"use strict";ja(),Wh(),em(),Ga(),tm=class nm{constructor(t,n){this.handler=t,this.backend=n}async run(t,n,i){qe(),Ot("InferenceSession.run");let r={},s={};if(typeof t!="object"||t===null||t instanceof it||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let a=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof it)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");a=!1;for(let p of n){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);r[p]=null}if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,f=Object.getOwnPropertyNames(n);for(let h of this.outputNames)if(f.indexOf(h)!==-1){let g=n[h];(g===null||g instanceof it)&&(p=!0,a=!1,r[h]=g)}if(p){if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else s=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(a)for(let p of this.outputNames)r[p]=null;let o;if(s.activeLoraAdapters!==void 0){if(!Array.isArray(s.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");o=s.activeLoraAdapters.map(p=>{if(!(p instanceof qa))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(p.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return p.handler})}let u=await this.handler.run(t,r,s,o),d={};for(let p in u)if(Object.hasOwnProperty.call(u,p)){let f=u[p];f instanceof it?d[p]=f:d[p]=new it(f.type,f.data,f.dims)}return Pt("InferenceSession.run"),Ue(),d}async release(){return this.handler.dispose()}static async create(t,n,i,r){qe(),Ot("InferenceSession.create");let s,a={};if(typeof t=="string"){if(s=t,typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(s=t,typeof n=="object"&&n!==null)a=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let p=t,f=0,h=t.byteLength;if(typeof n=="object"&&n!==null)a=n;else if(typeof n=="number"){if(f=n,!Number.isSafeInteger(f))throw new RangeError("'byteOffset' must be an integer.");if(f<0||f>=p.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${p.byteLength}).`);if(h=t.byteLength-f,typeof i=="number"){if(h=i,!Number.isSafeInteger(h))throw new RangeError("'byteLength' must be an integer.");if(h<=0||f+h>p.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${p.byteLength-f}].`);if(typeof r=="object"&&r!==null)a=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");s=new Uint8Array(p,f,h)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[o,u]=await Bh(a),d=await o.createInferenceSessionHandler(s,u);return Pt("InferenceSession.create"),Ue(),new nm(d,o)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),Ha,ux=L(()=>{"use strict";ox(),Ha=tm}),Ka,lx=L(()=>{"use strict";Wh(),Ka=qa}),dx=L(()=>{"use strict"}),cx=L(()=>{"use strict"}),px=L(()=>{"use strict"}),fx=L(()=>{"use strict"}),im={};vn(im,{InferenceSession:()=>Ha,LoraAdapter:()=>Ka,TRACE:()=>Yn,TRACE_EVENT_BEGIN:()=>Ot,TRACE_EVENT_END:()=>Pt,TRACE_FUNC_BEGIN:()=>qe,TRACE_FUNC_END:()=>Ue,Tensor:()=>it,env:()=>xe,registerBackend:()=>tn});var Ve=L(()=>{"use strict";ex(),nx(),ux(),lx(),em(),dx(),cx(),Ga(),px(),fx()}),Za=L(()=>{"use strict"}),rm={};vn(rm,{default:()=>sm});var es,ts,sm,hx=L(()=>{"use strict";var e;hy(),on(),Ya(),es="ort-wasm-proxy-worker",ts=((e=globalThis.self)==null?void 0:e.name)===es,ts&&(self.onmessage=t=>{let{type:n,in:i}=t.data;try{switch(n){case"init-wasm":Ja(i.wasm).then(()=>{mo(i).then(()=>{postMessage({type:n})},r=>{postMessage({type:n,err:r})})},r=>{postMessage({type:n,err:r})});break;case"init-ep":{let{epName:r,env:s}=i;go(s,r).then(()=>{postMessage({type:n})},a=>{postMessage({type:n,err:a})});break}case"copy-from":{let{buffer:r}=i,s=ir(r);postMessage({type:n,out:s});break}case"create":{let{model:r,options:s}=i;yo(r,s).then(a=>{postMessage({type:n,out:a})},a=>{postMessage({type:n,err:a})});break}case"release":_o(i),postMessage({type:n});break;case"run":{let{sessionId:r,inputIndices:s,inputs:a,outputIndices:o,options:u}=i;wo(r,s,a,o,new Array(o.length).fill(null),u).then(d=>{d.some(p=>p[3]!=="cpu")?postMessage({type:n,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:n,out:d},$o([...a,...d]))},d=>{postMessage({type:n,err:d})});break}case"end-profiling":bo(i),postMessage({type:n});break;default:}}catch(r){postMessage({type:n,err:r})}}),sm=ts?null:t=>new Worker(t??We,{type:"module",name:es})}),am={};vn(am,{default:()=>om});async function hd(e={}){var _l,wl;var t=e,n=!!globalThis.window,i=!!globalThis.WorkerGlobalScope,r=i&&((_l=self.name)==null?void 0:_l.startsWith("em-pthread"));t.mountExternalData=(l,c)=>{l.startsWith("./")&&(l=l.substring(2)),(t.jd||(t.jd=new Map)).set(l,c)},t.unmountExternalData=()=>{delete t.jd,delete t.ke,delete t.je,delete t.le},globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let s=l=>async(...c)=>{var y;try{if(t.hd)throw Error("Session already started");let m=t.hd={Vd:c[0],errors:[]},v=await l(...c);if(t.hd!==m)throw Error("Session mismatch");(y=t.pd)==null||y.flush();let T=m.errors;if(0<T.length){let C=await Promise.all(T);if(C=C.filter(N=>N),0<C.length)throw Error(C.join(`
`))}return v}finally{t.hd=null}};t.jsepInit=(l,c)=>{if(l==="webgpu"){[t.pd,t.Ld,t.Pd,t.rd,t.Od,t.ic,t.Qd,t.Sd,t.Md,t.Nd,t.Rd]=c;let y=t.pd;t.jsepRegisterBuffer=(m,v,T,C)=>y.registerBuffer(m,v,T,C),t.jsepGetBuffer=m=>y.getBuffer(m),t.jsepCreateDownloader=(m,v,T)=>y.createDownloader(m,v,T),t.jsepOnCreateSession=m=>{y.onCreateSession(m)},t.jsepOnReleaseSession=m=>{y.onReleaseSession(m)},t.jsepOnRunStart=m=>y.onRunStart(m),t.Td=(m,v)=>{y.upload(m,v)}}else if(l==="webnn"){let y=c[0];[t.ce,t.Cd,t.webnnEnsureTensor,t.Dd,t.webnnDownloadTensor,t.be,t.webnnEnableTraceEvent]=c.slice(1),t.webnnReleaseTensorId=t.Cd,t.webnnUploadTensor=t.Dd,t.webnnRegisterMLContext=t.be,t.webnnOnRunStart=m=>y.onRunStart(m),t.webnnOnRunEnd=y.onRunEnd.bind(y),t.webnnOnReleaseSession=m=>{y.onReleaseSession(m)},t.webnnCreateMLTensorDownloader=(m,v)=>y.createMLTensorDownloader(m,v),t.webnnRegisterMLTensor=(m,v,T,C)=>y.registerMLTensor(m,v,T,C),t.webnnCreateMLContext=m=>y.createMLContext(m),t.webnnRegisterGraphInput=y.registerGraphInput.bind(y),t.webnnIsGraphInput=y.isGraphInput.bind(y),t.webnnRegisterGraphOutput=y.registerGraphOutput.bind(y),t.webnnIsGraphOutput=y.isGraphOutput.bind(y),t.webnnCreateTemporaryTensor=y.createTemporaryTensor.bind(y),t.webnnIsGraphInputOutputTypeSupported=y.isGraphInputOutputTypeSupported.bind(y)}};let a=()=>{let l=c=>(...y)=>{let m=at;return y=c(...y),at!=m?new Promise((v,T)=>{wr={resolve:v,reject:T}}):y};(c=>{for(let y of c)t[y]=l(t[y])})("_OrtAppendExecutionProvider _OrtAppendExecutionProviderV2 _OrtCreateSession _OrtRun _OrtRunWithBinding _OrtBindInput".split(" ")),s!==void 0&&(t._OrtRun=s(t._OrtRun),t._OrtRunWithBinding=s(t._OrtRunWithBinding)),a=void 0};t.asyncInit=()=>{a==null||a()};var o,u,d=(l,c)=>{throw c},p=import.meta.url,f="";if(n||i){try{f=new URL(".",p).href}catch{}i&&(u=l=>{var c=new XMLHttpRequest;return c.open("GET",l,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),o=async l=>{if(z(l))return new Promise((y,m)=>{var v=new XMLHttpRequest;v.open("GET",l,!0),v.responseType="arraybuffer",v.onload=()=>{v.status==200||v.status==0&&v.response?y(v.response):m(v.status)},v.onerror=m,v.send(null)});var c=await fetch(l,{credentials:"same-origin"});if(c.ok)return c.arrayBuffer();throw Error(c.status+" : "+c.url)}}var h,g,_,$,E,w,b=console.log.bind(console),S=console.error.bind(console),k=b,I=S,A=!1,z=l=>l.startsWith("file://");function x(){bt.buffer!=B.buffer&&K()}if(r){let l=function(c){try{var y=c.data,m=y.bd;if(m==="load"){let v=[];self.onmessage=T=>v.push(T),w=()=>{postMessage({bd:"loaded"});for(let T of v)l(T);self.onmessage=l};for(let T of y.Hd)t[T]&&!t[T].proxy||(t[T]=(...C)=>{postMessage({bd:"callHandler",Fd:T,args:C})},T=="print"&&(k=t[T]),T=="printErr"&&(I=t[T]));bt=y.Zd,K(),g=y.$d,$e(),ci()}else if(m==="run"){(function(v){var T=(x(),H)[v+52>>>2>>>0];v=(x(),H)[v+56>>>2>>>0],ku(T,T-v),ae(T)})(y.ad),Er(y.ad,0,0,1,0,0),ko(),gr(y.ad),M||(bu(),M=!0);try{Ay(y.Xd,y.nd)}catch(v){if(v!="unwind")throw v}}else y.target!=="setimmediate"&&(m==="checkMailbox"?M&&ri():m&&(I(`worker: received unknown command ${m}`),I(y)))}catch(v){throw $u(),v}};var M=!1;self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=l}var B,W,j,q,P,H,X,ee,ne,Q,_e,R=!1;function K(){var l=bt.buffer;t.HEAP8=B=new Int8Array(l),j=new Int16Array(l),t.HEAPU8=W=new Uint8Array(l),q=new Uint16Array(l),t.HEAP32=P=new Int32Array(l),t.HEAPU32=H=new Uint32Array(l),X=new Float32Array(l),ee=new Float64Array(l),ne=new BigInt64Array(l),Q=new BigUint64Array(l)}function J(){R=!0,r?w():pt.vb()}function U(l){throw I(l="Aborted("+l+")"),A=!0,l=new WebAssembly.RuntimeError(l+". Build with -sASSERTIONS for more info."),E==null||E(l),l}function we(){return{a:{na:X_,jb:J_,g:Cy,G:zy,f:Oy,o:Py,h:Ry,$:Ny,b:Dy,S:My,Ja:Oo,n:By,aa:Do,_a:Mo,Fa:Bo,Ha:Lo,$a:Uo,Ya:Fo,Ra:Wo,Xa:jo,la:Go,Ga:qo,Da:Vo,Za:Ho,Ea:Ko,eb:Ly,ga:Uy,ya:Fy,wa:jy,fa:qy,N:Vy,I:Hy,xa:Ky,_:t_,za:n_,Ua:i_,Ba:s_,Ka:a_,ua:o_,ha:u_,Ta:gr,bb:l_,Q:f_,r:__,c:hr,kb:w_,y:b_,M:$_,D:v_,m:x_,s:nu,lb:E_,J:S_,R:k_,j:T_,u:I_,q:A_,k:C_,Oa:z_,Pa:O_,Qa:P_,Ma:au,Na:ou,va:uu,gb:N_,db:M_,v:B_,ba:L_,ia:U_,cb:D_,V:F_,ab:W_,Ca:j_,F:R_,U:G_,ma:li,Aa:V_,ib:q_,hb:H_,Va:pu,Wa:fu,Ia:Fe,T:hu,La:mu,ka:gu,Sa:yu,ja:_u,nb:D1,oa:z1,ob:N1,pa:C1,H:w1,e:n1,t:e1,w:Q_,B:f1,pb:T1,Z:k1,x:a1,qa:I1,X:O1,ca:S1,qb:E1,ea:r1,O:h1,sb:$1,ra:x1,tb:b1,L:y1,Y:A1,d:t1,A:s1,l:i1,mb:M1,p:u1,z:l1,C:o1,E:d1,K:m1,sa:_1,P:P1,da:g1,W:R1,ub:p1,ta:c1,rb:v1,i:Z_,a:bt,fb:Te}}}async function $e(){function l(m,v){var T=pt=m.exports;m={};for(let[C,N]of Object.entries(T))typeof N=="function"?(T=d_(N),m[C]=T):m[C]=N;return pt=m,pt=(function(){var C=pt,N=G=>se=>G(se)>>>0,F=G=>()=>G()>>>0;return(C=Object.assign({},C)).wb=N(C.wb),C.ec=F(C.ec),C.gc=N(C.gc),C.uc=N(C.uc),C.vc=F(C.vc),C.zc=N(C.zc),C})(),Eo.push(pt.hc),wu=(m=pt).wb,bu=m.xb,t._OrtInit=m.yb,t._OrtGetLastError=m.zb,t._OrtCreateSessionOptions=m.Ab,t._OrtAppendExecutionProvider=m.Bb,t._OrtGetEpDevices=m.Cb,t._OrtEpDevice_EpName=m.Db,t._OrtAppendExecutionProviderV2=m.Eb,t._OrtAddFreeDimensionOverride=m.Fb,t._OrtAddSessionConfigEntry=m.Gb,t._OrtReleaseSessionOptions=m.Hb,t._OrtCreateSession=m.Ib,t._OrtReleaseSession=m.Jb,t._OrtGetInputOutputCount=m.Kb,t._OrtGetInputOutputMetadata=m.Lb,t._OrtFree=m.Mb,t._OrtCreateTensor=m.Nb,t._OrtGetTensorData=m.Ob,t._OrtReleaseTensor=m.Pb,t._OrtCreateLoraAdapter=m.Qb,t._OrtReleaseLoraAdapter=m.Rb,t._OrtCreateRunOptions=m.Sb,t._OrtAddRunConfigEntry=m.Tb,t._OrtRunOptionsAddActiveLoraAdapter=m.Ub,t._OrtReleaseRunOptions=m.Vb,t._OrtCreateBinding=m.Wb,t._OrtBindInput=m.Xb,t._OrtBindOutput=m.Yb,t._OrtClearBoundOutputs=m.Zb,t._OrtReleaseBinding=m._b,t._OrtRunWithBinding=m.$b,t._OrtRun=m.ac,t._OrtEndProfiling=m.bc,t._JsepOutput=m.cc,t._JsepGetNodeName=m.dc,di=m.ec,ot=t._free=m.fc,En=t._malloc=m.gc,Er=m.jc,$u=m.kc,vu=m.lc,xu=m.mc,Sr=m.nc,Eu=m.oc,Su=m.pc,ue=m.qc,Sn=m.rc,ku=m.sc,ae=m.tc,kr=m.uc,oe=m.vc,Tu=m.wc,Tr=m.xc,Iu=m.yc,Au=m.zc,Cu=m.Ac,Ir=m.Bc,zu=m.Cc,Ou=m.Dc,Pu=m.Ec,Ru=m.Fc,Nu=m.Gc,Du=m.Hc,Mu=m.Ic,Bu=m.Jc,Lu=m.Kc,Uu=m.Lc,Fu=m.Mc,Wu=m.Nc,ju=m.Oc,Gu=m.Pc,qu=m.Qc,Vu=m.Rc,Hu=m.Sc,Ku=m.Tc,Zu=m.Uc,Yu=m.Vc,Ju=m.Wc,Xu=m.Xc,Qu=m.Yc,el=m._c,tl=m.$c,nl=m.kd,il=m.ld,rl=m.qd,sl=m.vd,al=m.wd,ol=m.xd,ul=m.yd,ll=m.zd,dl=m.Ad,cl=m.Bd,pl=m.Gd,fl=m.Jd,hl=m.fe,ml=m.ge,gl=m.he,yl=m.ie,g=v,pt}var c,y=we();return t.instantiateWasm?new Promise(m=>{t.instantiateWasm(y,(v,T)=>{m(l(v,T))})}):r?l(new WebAssembly.Instance(g,we()),g):(_e??(_e=t.locateFile?t.locateFile?t.locateFile("ort-wasm-simd-threaded.jsep.wasm",f):f+"ort-wasm-simd-threaded.jsep.wasm":new URL(""+new URL("ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href,import.meta.url).href),c=await(async function(m){var v=_e;if(!h&&!z(v))try{var T=fetch(v,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(T,m)}catch(C){I(`wasm streaming compile failed: ${C}`),I("falling back to ArrayBuffer instantiation")}return(async function(C,N){try{var F=await(async function(G){if(!h)try{var se=await o(G);return new Uint8Array(se)}catch{}if(G==_e&&h)G=new Uint8Array(h);else{if(!u)throw"both async and sync fetching of the wasm failed";G=u(G)}return G})(C);return await WebAssembly.instantiate(F,N)}catch(G){I(`failed to asynchronously prepare wasm: ${G}`),U(G)}})(v,m)})(y),l(c.instance,c.module))}class ge{constructor(c){$l(this,"name","ExitStatus");this.message=`Program terminated with exit(${c})`,this.status=c}}var Me=l=>{l.terminate(),l.onmessage=()=>{}},Ne=[],Dt=0,Mt=null,Ze=l=>{rt.length==0&&(Io(),To(rt[0]));var c=rt.pop();if(!c)return 6;Bt.push(c),Lt[l.ad]=c,c.ad=l.ad;var y={bd:"run",Xd:l.Wd,nd:l.nd,ad:l.ad};return c.postMessage(y,l.ud),0},De=0,me=(l,c,...y)=>{var m,v=16*y.length,T=oe(),C=kr(v),N=C>>>3;for(m of y)typeof m=="bigint"?((x(),ne)[N++>>>0]=1n,(x(),ne)[N++>>>0]=m):((x(),ne)[N++>>>0]=0n,(x(),ee)[N++>>>0]=m);return l=vu(l,0,v,C,c),ae(T),l};function Te(l){if(r)return me(0,1,l);if(_=l,!(0<De)){for(var c of Bt)Me(c);for(c of rt)Me(c);rt=[],Bt=[],Lt={},A=!0}d(0,new ge(l))}function Ee(l){if(r)return me(1,0,l);Fe(l)}var Fe=l=>{if(_=l,r)throw Ee(l),"unwind";Te(l)},rt=[],Bt=[],Eo=[],Lt={},So=l=>{var c=l.ad;delete Lt[c],rt.push(l),Bt.splice(Bt.indexOf(l),1),l.ad=0,xu(c)};function ko(){Eo.forEach(l=>l())}var To=l=>new Promise(c=>{l.onmessage=v=>{var T=v.data;if(v=T.bd,T.md&&T.md!=di()){var C=Lt[T.md];C?C.postMessage(T,T.ud):I(`Internal error! Worker sent a message "${v}" to target pthread ${T.md}, but that thread no longer exists!`)}else v==="checkMailbox"?ri():v==="spawnThread"?Ze(T):v==="cleanupThread"?ii(()=>{So(Lt[T.Yd])}):v==="loaded"?(l.loaded=!0,c(l)):T.target==="setimmediate"?l.postMessage(T):v==="uncaughtException"?l.onerror(T.error):v==="callHandler"?t[T.Fd](...T.args):v&&I(`worker sent an unknown command ${v}`)},l.onerror=v=>{throw I(`worker sent an error! ${v.filename}:${v.lineno}: ${v.message}`),v};var y,m=[];for(y of[])t.propertyIsEnumerable(y)&&m.push(y);l.postMessage({bd:"load",Hd:m,Zd:bt,$d:g})});function Io(){var l=new Worker((()=>{let c=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new c("ort.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});rt.push(l)}var bt,Ay=(l,c)=>{De=0,l=Ir(l,c),0<De?_=l:Sr(l)},ei=[],ti=0;function Cy(l){var c=new dr(l>>>=0);return(x(),B)[c.cd+12>>>0]==0&&(Ao(c,!0),ti--),Co(c,!1),ei.push(c),Au(l)}var ln=0,zy=()=>{ue(0,0);var l=ei.pop();Tu(l.od),ln=0};function Ao(l,c){c=c?1:0,(x(),B)[l.cd+12>>>0]=c}function Co(l,c){c=c?1:0,(x(),B)[l.cd+13>>>0]=c}class dr{constructor(c){this.od=c,this.cd=c-24}}var cr=l=>{var c=ln;if(!c)return Sn(0),0;var y=new dr(c);(x(),H)[y.cd+16>>>2>>>0]=c;var m=(x(),H)[y.cd+4>>>2>>>0];if(!m)return Sn(0),c;for(var v of l){if(v===0||v===m)break;if(Iu(v,m,y.cd+16))return Sn(v),c}return Sn(m),c};function Oy(){return cr([])}function Py(l){return cr([l>>>0])}function Ry(l,c,y,m){return cr([l>>>0,c>>>0,y>>>0,m>>>0])}var Ny=()=>{var l=ei.pop();l||U("no exception to throw");var c=l.od;throw(x(),B)[l.cd+13>>>0]==0&&(ei.push(l),Co(l,!0),Ao(l,!1),ti++),Tr(c),ln=c};function Dy(l,c,y){var m=new dr(l>>>=0);throw c>>>=0,y>>>=0,(x(),H)[m.cd+16>>>2>>>0]=0,(x(),H)[m.cd+4>>>2>>>0]=c,(x(),H)[m.cd+8>>>2>>>0]=y,Tr(l),ti++,ln=l}var My=()=>ti;function zo(l,c,y,m){return r?me(2,1,l,c,y,m):Oo(l,c,y,m)}function Oo(l,c,y,m){if(l>>>=0,c>>>=0,y>>>=0,m>>>=0,!globalThis.SharedArrayBuffer)return 6;var v=[];return r&&v.length===0?zo(l,c,y,m):(l={Wd:y,ad:l,nd:m,ud:v},r?(l.bd="spawnThread",postMessage(l,v),0):Ze(l))}function By(l){throw ln||(ln=l>>>0),ln}var Po=globalThis.TextDecoder&&new TextDecoder,Ro=(l,c,y,m)=>{if(y=c+y,m)return y;for(;l[c]&&!(c>=y);)++c;return c},No=(l,c=0,y,m)=>{if(16<(y=Ro(l,c>>>=0,y,m))-c&&l.buffer&&Po)return Po.decode(l.buffer instanceof ArrayBuffer?l.subarray(c,y):l.slice(c,y));for(m="";c<y;){var v=l[c++];if(128&v){var T=63&l[c++];if((224&v)==192)m+=String.fromCharCode((31&v)<<6|T);else{var C=63&l[c++];65536>(v=(240&v)==224?(15&v)<<12|T<<6|C:(7&v)<<18|T<<12|C<<6|63&l[c++])?m+=String.fromCharCode(v):(v-=65536,m+=String.fromCharCode(55296|v>>10,56320|1023&v))}}else m+=String.fromCharCode(v)}return m},Ae=(l,c,y)=>(l>>>=0)?No((x(),W),l,c,y):"";function Do(l,c,y){return r?me(3,1,l,c,y):0}function Mo(l,c){if(r)return me(4,1,l,c)}function Bo(l,c){if(r)return me(5,1,l,c)}function Lo(l,c,y){if(r)return me(6,1,l,c,y)}function Uo(l,c,y){return r?me(7,1,l,c,y):0}function Fo(l,c){if(r)return me(8,1,l,c)}function Wo(l,c,y){if(r)return me(9,1,l,c,y)}function jo(l,c,y,m){if(r)return me(10,1,l,c,y,m)}function Go(l,c,y,m){if(r)return me(11,1,l,c,y,m)}function qo(l,c,y,m){if(r)return me(12,1,l,c,y,m)}function Vo(l){if(r)return me(13,1,l)}function Ho(l,c){if(r)return me(14,1,l,c)}function Ko(l,c,y){if(r)return me(15,1,l,c,y)}var Ly=()=>U(""),st=l=>{l>>>=0;for(var c="";;){var y=(x(),W)[l++>>>0];if(!y)return c;c+=String.fromCharCode(y)}},pr={},fr={},dn=class extends Error{constructor(l){super(l),this.name="BindingError"}};function ct(l,c,y={}){return(function(m,v,T={}){var C=v.name;if(!m)throw new dn(`type "${C}" must have a positive integer typeid pointer`);if(fr.hasOwnProperty(m)){if(T.Id)return;throw new dn(`Cannot register type '${C}' twice`)}fr[m]=v,pr.hasOwnProperty(m)&&(v=pr[m],delete pr[m],v.forEach(N=>N()))})(l,c,y)}var Zo=(l,c,y)=>{switch(c){case 1:return y?m=>(x(),B)[m>>>0]:m=>(x(),W)[m>>>0];case 2:return y?m=>(x(),j)[m>>>1>>>0]:m=>(x(),q)[m>>>1>>>0];case 4:return y?m=>(x(),P)[m>>>2>>>0]:m=>(x(),H)[m>>>2>>>0];case 8:return y?m=>(x(),ne)[m>>>3>>>0]:m=>(x(),Q)[m>>>3>>>0];default:throw new TypeError(`invalid integer width (${c}): ${l}`)}};function Uy(l,c,y,m,v){l>>>=0,y>>>=0,c=st(c>>>0);let T=C=>C;if(m=m===0n){let C=8*y;T=N=>BigInt.asUintN(C,N),v=T(v)}ct(l,{name:c,Zc:T,ed:(C,N)=>(typeof N=="number"&&(N=BigInt(N)),N),dd:Zo(c,y,!m),gd:null})}function Fy(l,c,y,m){ct(l>>>=0,{name:c=st(c>>>0),Zc:function(v){return!!v},ed:function(v,T){return T?y:m},dd:function(v){return this.Zc((x(),W)[v>>>0])},gd:null})}var Yo=[],Ut=[0,1,,1,null,1,!0,1,!1,1];function hr(l){9<(l>>>=0)&&--Ut[l+1]===0&&(Ut[l]=void 0,Yo.push(l))}var He=l=>{if(!l)throw new dn(`Cannot use deleted val. handle = ${l}`);return Ut[l]},Ye=l=>{switch(l){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=Yo.pop()||Ut.length;return Ut[c]=l,Ut[c+1]=1,c}};function mr(l){return this.Zc((x(),H)[l>>>2>>>0])}var Wy={name:"emscripten::val",Zc:l=>{var c=He(l);return hr(l),c},ed:(l,c)=>Ye(c),dd:mr,gd:null};function jy(l){return ct(l>>>0,Wy)}var Gy=(l,c)=>{switch(c){case 4:return function(y){return this.Zc((x(),X)[y>>>2>>>0])};case 8:return function(y){return this.Zc((x(),ee)[y>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${l}`)}};function qy(l,c,y){y>>>=0,ct(l>>>=0,{name:c=st(c>>>0),Zc:m=>m,ed:(m,v)=>v,dd:Gy(c,y),gd:null})}function Vy(l,c,y,m,v){l>>>=0,y>>>=0,c=st(c>>>0);let T=N=>N;if(m===0){var C=32-8*y;T=N=>N<<C>>>C,v=T(v)}ct(l,{name:c,Zc:T,ed:(N,F)=>F,dd:Zo(c,y,m!==0),gd:null})}function Hy(l,c,y){function m(T){var C=(x(),H)[T>>>2>>>0];return T=(x(),H)[T+4>>>2>>>0],new v((x(),B).buffer,T,C)}var v=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];ct(l>>>=0,{name:y=st(y>>>0),Zc:m,dd:m},{Id:!0})}var $t=(l,c,y)=>{var m=(x(),W);if(c>>>=0,0<y){var v=c;y=c+y-1;for(var T=0;T<l.length;++T){var C=l.codePointAt(T);if(127>=C){if(c>=y)break;m[c++>>>0]=C}else if(2047>=C){if(c+1>=y)break;m[c++>>>0]=192|C>>6,m[c++>>>0]=128|63&C}else if(65535>=C){if(c+2>=y)break;m[c++>>>0]=224|C>>12,m[c++>>>0]=128|C>>6&63,m[c++>>>0]=128|63&C}else{if(c+3>=y)break;m[c++>>>0]=240|C>>18,m[c++>>>0]=128|C>>12&63,m[c++>>>0]=128|C>>6&63,m[c++>>>0]=128|63&C,T++}}m[c>>>0]=0,l=c-v}else l=0;return l},ni=l=>{for(var c=0,y=0;y<l.length;++y){var m=l.charCodeAt(y);127>=m?c++:2047>=m?c+=2:55296<=m&&57343>=m?(c+=4,++y):c+=3}return c};function Ky(l,c){ct(l>>>=0,{name:c=st(c>>>0),Zc(y){var m=(x(),H)[y>>>2>>>0];return m=Ae(y+4,m,!0),ot(y),m},ed(y,m){m instanceof ArrayBuffer&&(m=new Uint8Array(m));var v=typeof m=="string";if(!(v||ArrayBuffer.isView(m)&&m.BYTES_PER_ELEMENT==1))throw new dn("Cannot pass non-string to std::string");var T=v?ni(m):m.length,C=En(4+T+1),N=C+4;return(x(),H)[C>>>2>>>0]=T,v?$t(m,N,T+1):(x(),W).set(m,N>>>0),y!==null&&y.push(ot,C),C},dd:mr,gd(y){ot(y)}})}var Jo=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Zy=(l,c,y)=>{if(l>>>=1,16<(c=Ro((x(),q),l,c/2,y))-l&&Jo)return Jo.decode((x(),q).slice(l,c));for(y="";l<c;++l){var m=(x(),q)[l>>>0];y+=String.fromCharCode(m)}return y},Yy=(l,c,y)=>{if(y??(y=2147483647),2>y)return 0;var m=c;y=(y-=2)<2*l.length?y/2:l.length;for(var v=0;v<y;++v){var T=l.charCodeAt(v);(x(),j)[c>>>1>>>0]=T,c+=2}return(x(),j)[c>>>1>>>0]=0,c-m},Jy=l=>2*l.length,Xy=(l,c,y)=>{var m="";l>>>=2;for(var v=0;!(v>=c/4);v++){var T=(x(),H)[l+v>>>0];if(!T&&!y)break;m+=String.fromCodePoint(T)}return m},Qy=(l,c,y)=>{if(c>>>=0,y??(y=2147483647),4>y)return 0;var m=c;y=m+y-4;for(var v=0;v<l.length;++v){var T=l.codePointAt(v);if(65535<T&&v++,(x(),P)[c>>>2>>>0]=T,(c+=4)+4>y)break}return(x(),P)[c>>>2>>>0]=0,c-m},e_=l=>{for(var c=0,y=0;y<l.length;++y)65535<l.codePointAt(y)&&y++,c+=4;return c};function t_(l,c,y){if(l>>>=0,c>>>=0,y=st(y>>>=0),c===2)var m=Zy,v=Yy,T=Jy;else m=Xy,v=Qy,T=e_;ct(l,{name:y,Zc:C=>{var N=(x(),H)[C>>>2>>>0];return N=m(C+4,N*c,!0),ot(C),N},ed:(C,N)=>{if(typeof N!="string")throw new dn(`Cannot pass non-string to C++ string type ${y}`);var F=T(N),G=En(4+F+c);return(x(),H)[G>>>2>>>0]=F/c,v(N,G+4,F+c),C!==null&&C.push(ot,G),G},dd:mr,gd(C){ot(C)}})}function n_(l,c){ct(l>>>=0,{Kd:!0,name:c=st(c>>>0),Zc:()=>{},ed:()=>{}})}function i_(l){Er(l>>>0,!i,1,!n,131072,!1),ko()}var ii=l=>{if(!A)try{if(l(),!(0<De))try{r?di()&&Sr(_):Fe(_)}catch(c){c instanceof ge||c=="unwind"||d(0,c)}}catch(c){c instanceof ge||c=="unwind"||d(0,c)}},r_=!Atomics.waitAsync||((wl=globalThis.navigator)==null?void 0:wl.userAgent)&&91>Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./)||[])[2]);function gr(l){l>>>=0,r_||(Atomics.waitAsync((x(),P),l>>>2,l).value.then(ri),l+=128,Atomics.store((x(),P),l>>>2,1))}var ri=()=>ii(()=>{var l=di();l&&(gr(l),Su())});function s_(l,c){(l>>>=0)==c>>>0?setTimeout(ri):r?postMessage({md:l,bd:"checkMailbox"}):(l=Lt[l])&&l.postMessage({bd:"checkMailbox"})}var yr=[];function a_(l,c,y,m,v){for(c>>>=0,v>>>=0,yr.length=0,y=v>>>3,m=v+m>>>3;y<m;){var T;T=(x(),ne)[y++>>>0]?(x(),ne)[y++>>>0]:(x(),ee)[y++>>>0],yr.push(T)}return(c?Ar[c]:Y_[l])(...yr)}var o_=()=>{De=0};function u_(l){l>>>=0,r?postMessage({bd:"cleanupThread",Yd:l}):So(Lt[l])}function l_(l){}var si=l=>{try{l()}catch(c){U(c)}};function d_(l){var c=(...y)=>{ai.push(l);try{return l(...y)}finally{A||(ai.pop(),at&&vt===1&&ai.length===0&&(vt=0,De+=1,si(ml),typeof Fibers<"u"&&Fibers.ne()))}};return eu.set(l,c),c}var vt=0,at=null,Xo=0,ai=[],_r=new Map,Qo=new Map,eu=new Map,c_=0,wr=null,p_=[],tu=l=>(function(c){if(!A){if(vt===0){var y=!1,m=!1;c((v=0)=>{if(!A&&(Xo=v,y=!0,m)){vt=2,si(()=>gl(at)),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.resume(),v=!1;try{var T=(function(){var F=(x(),P)[at+8>>>2>>>0];return F=Qo.get(F),F=eu.get(F),--De,F()})()}catch(F){T=F,v=!0}var C=!1;if(!at){var N=wr;N&&(wr=null,(v?N.reject:N.resolve)(T),C=!0)}if(v&&!C)throw T}}),m=!0,y||(vt=1,at=(function(){var v=En(65548),T=v+12;if((x(),H)[v>>>2>>>0]=T,(x(),H)[v+4>>>2>>>0]=T+65536,T=ai[0],!_r.has(T)){var C=c_++;_r.set(T,C),Qo.set(C,T)}return T=_r.get(T),(x(),P)[v+8>>>2>>>0]=T,v})(),typeof MainLoop<"u"&&MainLoop.Ed&&MainLoop.pause(),si(()=>hl(at)))}else vt===2?(vt=0,si(yl),ot(at),at=null,p_.forEach(ii)):U(`invalid state: ${vt}`);return Xo}})(c=>{l().then(c)});function f_(l){return l>>>=0,tu(async()=>{var c=await He(l);return Ye(c)})}var br=[],h_=l=>{var c=br.length;return br.push(l),c},m_=(l,c)=>{for(var y=Array(l),m=0;m<l;++m){var v=m,T=(x(),H)[c+4*m>>>2>>>0],C=fr[T];if(C===void 0)throw l=`parameter ${m}`,T=wu(T),c=st(T),ot(T),new dn(`${l} has unknown type ${c}`);y[v]=C}return y},g_=(l,c,y)=>{var m=[];return l=l(m,y),m.length&&((x(),H)[c>>>2>>>0]=Ye(m)),l},y_={},oi=l=>{var c=y_[l];return c===void 0?st(l):c};function __(l,c,y){var[m,...v]=m_(l,c>>>0);c=m.ed.bind(m);var T=v.map(F=>F.dd.bind(F));l--;var C={toValue:He};switch(l=T.map((F,G)=>{var se=`argFromPtr${G}`;return C[se]=F,`${se}(args${G?"+"+8*G:""})`}),y){case 0:var N="toValue(handle)";break;case 2:N="new (toValue(handle))";break;case 3:N="";break;case 1:C.getStringOrSymbol=oi,N="toValue(handle)[getStringOrSymbol(methodName)]"}return N+=`(${l})`,m.Kd||(C.toReturnWire=c,C.emval_returnValue=g_,N=`return emval_returnValue(toReturnWire, destructorsRef, ${N})`),N=`return function (handle, methodName, destructorsRef, args) {
  ${N}
  }`,y=new Function(Object.keys(C),N)(...Object.values(C)),N=`methodCaller<(${v.map(F=>F.name)}) => ${m.name}>`,h_(Object.defineProperty(y,"name",{value:N}))}function w_(l,c){return c>>>=0,(l=He(l>>>0))==He(c)}function b_(l){return(l>>>=0)?(l=oi(l),Ye(globalThis[l])):Ye(globalThis)}function $_(l){return l=oi(l>>>0),Ye(t[l])}function v_(l,c){return c>>>=0,l=He(l>>>0),c=He(c),Ye(l[c])}function x_(l){9<(l>>>=0)&&(Ut[l+1]+=1)}function nu(l,c,y,m,v){return br[l>>>0](c>>>0,y>>>0,m>>>0,v>>>0)}function E_(l,c,y,m,v){return nu(l>>>0,c>>>0,y>>>0,m>>>0,v>>>0)}function S_(){return Ye([])}function k_(l){l=He(l>>>0);for(var c=Array(l.length),y=0;y<l.length;y++)c[y]=l[y];return Ye(c)}function T_(l){return Ye(oi(l>>>0))}function I_(){return Ye({})}function A_(l){for(var c=He(l>>>=0);c.length;){var y=c.pop();c.pop()(y)}hr(l)}function C_(l,c,y){c>>>=0,y>>>=0,l=He(l>>>0),c=He(c),y=He(y),l[c]=y}function z_(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(x(),P)[c>>>2>>>0]=l.getUTCSeconds(),(x(),P)[c+4>>>2>>>0]=l.getUTCMinutes(),(x(),P)[c+8>>>2>>>0]=l.getUTCHours(),(x(),P)[c+12>>>2>>>0]=l.getUTCDate(),(x(),P)[c+16>>>2>>>0]=l.getUTCMonth(),(x(),P)[c+20>>>2>>>0]=l.getUTCFullYear()-1900,(x(),P)[c+24>>>2>>>0]=l.getUTCDay(),l=(l.getTime()-Date.UTC(l.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,(x(),P)[c+28>>>2>>>0]=l}var iu=l=>l%4==0&&(l%100!=0||l%400==0),ru=[0,31,60,91,121,152,182,213,244,274,305,335],su=[0,31,59,90,120,151,181,212,243,273,304,334];function O_(l,c){l=-9007199254740992>l||9007199254740992<l?NaN:Number(l),c>>>=0,l=new Date(1e3*l),(x(),P)[c>>>2>>>0]=l.getSeconds(),(x(),P)[c+4>>>2>>>0]=l.getMinutes(),(x(),P)[c+8>>>2>>>0]=l.getHours(),(x(),P)[c+12>>>2>>>0]=l.getDate(),(x(),P)[c+16>>>2>>>0]=l.getMonth(),(x(),P)[c+20>>>2>>>0]=l.getFullYear()-1900,(x(),P)[c+24>>>2>>>0]=l.getDay();var y=(iu(l.getFullYear())?ru:su)[l.getMonth()]+l.getDate()-1|0;(x(),P)[c+28>>>2>>>0]=y,(x(),P)[c+36>>>2>>>0]=-60*l.getTimezoneOffset(),y=new Date(l.getFullYear(),6,1).getTimezoneOffset();var m=new Date(l.getFullYear(),0,1).getTimezoneOffset();l=0|(y!=m&&l.getTimezoneOffset()==Math.min(m,y)),(x(),P)[c+32>>>2>>>0]=l}function P_(l){l>>>=0;var c=new Date((x(),P)[l+20>>>2>>>0]+1900,(x(),P)[l+16>>>2>>>0],(x(),P)[l+12>>>2>>>0],(x(),P)[l+8>>>2>>>0],(x(),P)[l+4>>>2>>>0],(x(),P)[l>>>2>>>0],0),y=(x(),P)[l+32>>>2>>>0],m=c.getTimezoneOffset(),v=new Date(c.getFullYear(),6,1).getTimezoneOffset(),T=new Date(c.getFullYear(),0,1).getTimezoneOffset(),C=Math.min(T,v);return 0>y?(x(),P)[l+32>>>2>>>0]=+(v!=T&&C==m):0<y!=(C==m)&&(v=Math.max(T,v),c.setTime(c.getTime()+6e4*((0<y?C:v)-m))),(x(),P)[l+24>>>2>>>0]=c.getDay(),y=(iu(c.getFullYear())?ru:su)[c.getMonth()]+c.getDate()-1|0,(x(),P)[l+28>>>2>>>0]=y,(x(),P)[l>>>2>>>0]=c.getSeconds(),(x(),P)[l+4>>>2>>>0]=c.getMinutes(),(x(),P)[l+8>>>2>>>0]=c.getHours(),(x(),P)[l+12>>>2>>>0]=c.getDate(),(x(),P)[l+16>>>2>>>0]=c.getMonth(),(x(),P)[l+20>>>2>>>0]=c.getYear(),l=c.getTime(),BigInt(isNaN(l)?-1:l/1e3)}function au(l,c,y,m,v,T,C){return r?me(16,1,l,c,y,m,v,T,C):-52}function ou(l,c,y,m,v,T){if(r)return me(17,1,l,c,y,m,v,T)}var xn={},R_=()=>performance.timeOrigin+performance.now();function uu(l,c){if(r)return me(18,1,l,c);if(xn[l]&&(clearTimeout(xn[l].id),delete xn[l]),!c)return 0;var y=setTimeout(()=>{delete xn[l],ii(()=>Eu(l,performance.timeOrigin+performance.now()))},c);return xn[l]={id:y,me:c},0}function N_(l,c,y,m){l>>>=0,c>>>=0,y>>>=0,m>>>=0;var v=new Date().getFullYear(),T=new Date(v,0,1).getTimezoneOffset();v=new Date(v,6,1).getTimezoneOffset();var C=Math.max(T,v);(x(),H)[l>>>2>>>0]=60*C,(x(),P)[c>>>2>>>0]=+(T!=v),l=(c=N=>{var F=Math.abs(N);return`UTC${0<=N?"-":"+"}${String(Math.floor(F/60)).padStart(2,"0")}${String(F%60).padStart(2,"0")}`})(T),c=c(v),v<T?($t(l,y,17),$t(c,m,17)):($t(l,m,17),$t(c,y,17))}var D_=()=>Date.now();function M_(l,c,y){return y>>>=0,0<=l&&3>=l?(l===0?l=Date.now():l=performance.timeOrigin+performance.now(),l=Math.round(1e6*l),(x(),ne)[y>>>3>>>0]=BigInt(l),0):28}var $r=[],lu=(l,c)=>{$r.length=0;for(var y;y=(x(),W)[l++>>>0];){var m=y!=105;c+=(m&=y!=112)&&c%8?4:0,$r.push(y==112?(x(),H)[c>>>2>>>0]:y==106?(x(),ne)[c>>>3>>>0]:y==105?(x(),P)[c>>>2>>>0]:(x(),ee)[c>>>3>>>0]),c+=m?8:4}return $r};function B_(l,c,y){return l>>>=0,c=lu(c>>>0,y>>>0),Ar[l](...c)}function L_(l,c,y){return l>>>=0,c=lu(c>>>0,y>>>0),Ar[l](...c)}var U_=()=>{};function F_(l,c){return I(Ae(l>>>0,c>>>0))}var W_=()=>{throw De+=1,"unwind"};function j_(){return 4294901760}var G_=()=>navigator.hardwareConcurrency,Ft={},ui=l=>{var c;return(c=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(l))?+c[1]:(c=/:(\d+):\d+(?:\)|$)/.exec(l))?2147483648|+c[1]:0},du=l=>{for(var c of l)(l=ui(c))&&(Ft[l]=c)};function q_(){var l=Error().stack.toString().split(`
`);return l[0]=="Error"&&l.shift(),du(l),Ft.sd=ui(l[3]),Ft.Ud=l,Ft.sd}function li(l){if(!(l=Ft[l>>>0]))return 0;var c;if(c=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(l))l=c[1];else if(c=/^\s+at (.*) \(.*\)$/.exec(l))l=c[1];else{if(!(c=/^(.+?)@/.exec(l)))return 0;l=c[1]}ot(li.td??0),c=ni(l)+1;var y=En(c);return y&&$t(l,y,c),li.td=y,li.td}function V_(l){l>>>=0;var c=(x(),W).length;if(l<=c||4294901760<l)return!1;for(var y=1;4>=y;y*=2){var m=c*(1+.2/y);m=Math.min(m,l+100663296);e:{m=(Math.min(4294901760,65536*Math.ceil(Math.max(l,m)/65536))-bt.buffer.byteLength+65535)/65536|0;try{bt.grow(m),K();var v=1;break e}catch{}v=void 0}if(v)return!0}return!1}function H_(l,c,y){if(l>>>=0,c>>>=0,Ft.sd==l)var m=Ft.Ud;else(m=Error().stack.toString().split(`
`))[0]=="Error"&&m.shift(),du(m);for(var v=3;m[v]&&ui(m[v])!=l;)++v;for(l=0;l<y&&m[l+v];++l)(x(),P)[c+4*l>>>2>>>0]=ui(m[l+v]);return l}var vr,xr={},cu=()=>{var m;if(!vr){var l,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(((m=globalThis.navigator)==null?void 0:m.language)??"C").replace("-","_")+".UTF-8",_:"./this.program"};for(l in xr)xr[l]===void 0?delete c[l]:c[l]=xr[l];var y=[];for(l in c)y.push(`${l}=${c[l]}`);vr=y}return vr};function pu(l,c){if(r)return me(19,1,l,c);l>>>=0,c>>>=0;var y,m=0,v=0;for(y of cu()){var T=c+m;(x(),H)[l+v>>>2>>>0]=T,m+=$t(y,T,1/0)+1,v+=4}return 0}function fu(l,c){if(r)return me(20,1,l,c);l>>>=0,c>>>=0;var y=cu();for(var m of((x(),H)[l>>>2>>>0]=y.length,l=0,y))l+=ni(m)+1;return(x(),H)[c>>>2>>>0]=l,0}function hu(l){return r?me(21,1,l):52}function mu(l,c,y,m,v){return r?me(22,1,l,c,y,m,v):52}function gu(l,c,y,m){return r?me(23,1,l,c,y,m):52}function yu(l,c,y,m){return r?me(24,1,l,c,y,m):70}var K_=[null,[],[]];function _u(l,c,y,m){if(r)return me(25,1,l,c,y,m);c>>>=0,y>>>=0,m>>>=0;for(var v=0,T=0;T<y;T++){var C=(x(),H)[c>>>2>>>0],N=(x(),H)[c+4>>>2>>>0];c+=8;for(var F=0;F<N;F++){var G=l,se=(x(),W)[C+F>>>0],ce=K_[G];se===0||se===10?((G===1?k:I)(No(ce)),ce.length=0):ce.push(se)}v+=N}return(x(),H)[m>>>2>>>0]=v,0}function Z_(l){return l>>>0}r||(function(){for(var l=t.numThreads-1;l--;)Io();Ne.push(async()=>{var c=(async function(){if(!r)return Promise.all(rt.map(To))})();Dt++,await c,--Dt==0&&Mt&&(c=Mt,Mt=null,c())})})(),r||(bt=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),K()),t.wasmBinary&&(h=t.wasmBinary),t.stackSave=()=>oe(),t.stackRestore=l=>ae(l),t.stackAlloc=l=>kr(l),t.setValue=function(l,c,y="i8"){switch(y.endsWith("*")&&(y="*"),y){case"i1":case"i8":(x(),B)[l>>>0]=c;break;case"i16":(x(),j)[l>>>1>>>0]=c;break;case"i32":(x(),P)[l>>>2>>>0]=c;break;case"i64":(x(),ne)[l>>>3>>>0]=BigInt(c);break;case"float":(x(),X)[l>>>2>>>0]=c;break;case"double":(x(),ee)[l>>>3>>>0]=c;break;case"*":(x(),H)[l>>>2>>>0]=c;break;default:U(`invalid type for setValue: ${y}`)}},t.getValue=function(l,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":case"i8":return(x(),B)[l>>>0];case"i16":return(x(),j)[l>>>1>>>0];case"i32":return(x(),P)[l>>>2>>>0];case"i64":return(x(),ne)[l>>>3>>>0];case"float":return(x(),X)[l>>>2>>>0];case"double":return(x(),ee)[l>>>3>>>0];case"*":return(x(),H)[l>>>2>>>0];default:U(`invalid type for getValue: ${c}`)}},t.UTF8ToString=Ae,t.stringToUTF8=$t,t.lengthBytesUTF8=ni;var wu,bu,di,ot,En,Er,$u,vu,xu,Sr,Eu,Su,ue,Sn,ku,ae,kr,oe,Tu,Tr,Iu,Au,Cu,Ir,zu,Ou,Pu,Ru,Nu,Du,Mu,Bu,Lu,Uu,Fu,Wu,ju,Gu,qu,Vu,Hu,Ku,Zu,Yu,Ju,Xu,Qu,el,tl,nl,il,rl,sl,al,ol,ul,ll,dl,cl,pl,fl,hl,ml,gl,yl,pt,Y_=[Te,Ee,zo,Do,Mo,Bo,Lo,Uo,Fo,Wo,jo,Go,qo,Vo,Ho,Ko,au,ou,uu,pu,fu,hu,mu,gu,yu,_u],Ar={1124124:(l,c,y,m,v)=>{if(t===void 0||!t.jd)return 1;if((l=Ae(Number(l>>>0))).startsWith("./")&&(l=l.substring(2)),!(l=t.jd.get(l)))return 2;if(c=Number(c>>>0),y=Number(y>>>0),m=Number(m>>>0),c+y>l.byteLength)return 3;try{let T=l.subarray(c,c+y);switch(v){case 0:(x(),W).set(T,m>>>0);break;case 1:t.ae?t.ae(m,T):t.Td(m,T);break;default:return 4}return 0}catch{return 4}},1124948:()=>typeof navigator<"u"&&navigator.de?1:0,1125020:(l,c,y)=>{t.Dd(l,(x(),W).subarray(c>>>0,c+y>>>0))},1125084:()=>t.ce(),1125126:l=>{t.Cd(l)},1125163:()=>{t.Md()},1125194:()=>{t.Nd()},1125223:()=>{t.Rd()},1125248:l=>t.Ld(l),1125281:l=>t.Pd(l),1125313:(l,c,y)=>{t.rd(Number(l),Number(c),Number(y),!0)},1125376:(l,c,y)=>{t.rd(Number(l),Number(c),Number(y))},1125433:()=>typeof wasmOffsetConverter<"u",1125490:l=>{t.ic("Abs",l,void 0)},1125541:l=>{t.ic("Neg",l,void 0)},1125592:l=>{t.ic("Floor",l,void 0)},1125645:l=>{t.ic("Ceil",l,void 0)},1125697:l=>{t.ic("Reciprocal",l,void 0)},1125755:l=>{t.ic("Sqrt",l,void 0)},1125807:l=>{t.ic("Exp",l,void 0)},1125858:l=>{t.ic("Erf",l,void 0)},1125909:l=>{t.ic("Sigmoid",l,void 0)},1125964:(l,c,y)=>{t.ic("HardSigmoid",l,{alpha:c,beta:y})},1126043:l=>{t.ic("HardSwish",l,void 0)},1126100:l=>{t.ic("Log",l,void 0)},1126151:l=>{t.ic("Sin",l,void 0)},1126202:l=>{t.ic("Cos",l,void 0)},1126253:l=>{t.ic("Tan",l,void 0)},1126304:l=>{t.ic("Asin",l,void 0)},1126356:l=>{t.ic("Acos",l,void 0)},1126408:l=>{t.ic("Atan",l,void 0)},1126460:l=>{t.ic("Sinh",l,void 0)},1126512:l=>{t.ic("Cosh",l,void 0)},1126564:l=>{t.ic("Asinh",l,void 0)},1126617:l=>{t.ic("Acosh",l,void 0)},1126670:l=>{t.ic("Atanh",l,void 0)},1126723:l=>{t.ic("Tanh",l,void 0)},1126775:l=>{t.ic("Not",l,void 0)},1126826:(l,c,y)=>{t.ic("Clip",l,{min:c,max:y})},1126895:l=>{t.ic("Clip",l,void 0)},1126947:(l,c)=>{t.ic("Elu",l,{alpha:c})},1127005:l=>{t.ic("Gelu",l,void 0)},1127057:l=>{t.ic("Relu",l,void 0)},1127109:(l,c)=>{t.ic("LeakyRelu",l,{alpha:c})},1127173:(l,c)=>{t.ic("ThresholdedRelu",l,{alpha:c})},1127243:(l,c)=>{t.ic("Cast",l,{to:c})},1127301:l=>{t.ic("Add",l,void 0)},1127352:l=>{t.ic("Sub",l,void 0)},1127403:l=>{t.ic("Mul",l,void 0)},1127454:l=>{t.ic("Div",l,void 0)},1127505:l=>{t.ic("Pow",l,void 0)},1127556:l=>{t.ic("Equal",l,void 0)},1127609:l=>{t.ic("Greater",l,void 0)},1127664:l=>{t.ic("GreaterOrEqual",l,void 0)},1127726:l=>{t.ic("Less",l,void 0)},1127778:l=>{t.ic("LessOrEqual",l,void 0)},1127837:(l,c,y,m,v)=>{t.ic("ReduceMean",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1128012:(l,c,y,m,v)=>{t.ic("ReduceMax",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1128186:(l,c,y,m,v)=>{t.ic("ReduceMin",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1128360:(l,c,y,m,v)=>{t.ic("ReduceProd",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1128535:(l,c,y,m,v)=>{t.ic("ReduceSum",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1128709:(l,c,y,m,v)=>{t.ic("ReduceL1",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1128882:(l,c,y,m,v)=>{t.ic("ReduceL2",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1129055:(l,c,y,m,v)=>{t.ic("ReduceLogSum",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1129232:(l,c,y,m,v)=>{t.ic("ReduceSumSquare",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1129412:(l,c,y,m,v)=>{t.ic("ReduceLogSumExp",l,{keepDims:!!c,noopWithEmptyAxes:!!y,axes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1129592:l=>{t.ic("Where",l,void 0)},1129645:(l,c,y)=>{t.ic("Transpose",l,{perm:c?Array.from((x(),P).subarray(Number(c)>>>0,Number(y)>>>0)):[]})},1129769:(l,c,y,m)=>{t.ic("DepthToSpace",l,{blocksize:c,mode:Ae(y),format:m?"NHWC":"NCHW"})},1129902:(l,c,y,m)=>{t.ic("DepthToSpace",l,{blocksize:c,mode:Ae(y),format:m?"NHWC":"NCHW"})},1130035:(l,c,y,m)=>{t.ic("DFT",l,{axis:c,inverse:y,onesided:m})},1130127:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve,xt)=>{t.ic("ConvTranspose",l,{format:F?"NHWC":"NCHW",autoPad:c,dilations:[y],group:m,kernelShape:[v],pads:[T,C],strides:[N],wIsConst:()=>!!(x(),B)[G>>>0],outputPadding:se?Array.from((x(),P).subarray(Number(se)>>>0,Number(ce)>>>0)):[],outputShape:be?Array.from((x(),P).subarray(Number(be)>>>0,Number(ve)>>>0)):[],activation:Ae(xt)})},1130560:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve)=>{t.ic("ConvTranspose",l,{format:N?"NHWC":"NCHW",autoPad:c,dilations:Array.from((x(),P).subarray(Number(y)>>>0,(Number(y)>>>0)+2>>>0)),group:m,kernelShape:Array.from((x(),P).subarray(Number(v)>>>0,(Number(v)>>>0)+2>>>0)),pads:Array.from((x(),P).subarray(Number(T)>>>0,(Number(T)>>>0)+4>>>0)),strides:Array.from((x(),P).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),wIsConst:()=>!!(x(),B)[F>>>0],outputPadding:G?Array.from((x(),P).subarray(Number(G)>>>0,Number(se)>>>0)):[],outputShape:ce?Array.from((x(),P).subarray(Number(ce)>>>0,Number(be)>>>0)):[],activation:Ae(ve)})},1131221:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve,xt)=>{t.ic("ConvTranspose",l,{format:F?"NHWC":"NCHW",autoPad:c,dilations:[y],group:m,kernelShape:[v],pads:[T,C],strides:[N],wIsConst:()=>!!(x(),B)[G>>>0],outputPadding:se?Array.from((x(),P).subarray(Number(se)>>>0,Number(ce)>>>0)):[],outputShape:be?Array.from((x(),P).subarray(Number(be)>>>0,Number(ve)>>>0)):[],activation:Ae(xt)})},1131654:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve)=>{t.ic("ConvTranspose",l,{format:N?"NHWC":"NCHW",autoPad:c,dilations:Array.from((x(),P).subarray(Number(y)>>>0,(Number(y)>>>0)+2>>>0)),group:m,kernelShape:Array.from((x(),P).subarray(Number(v)>>>0,(Number(v)>>>0)+2>>>0)),pads:Array.from((x(),P).subarray(Number(T)>>>0,(Number(T)>>>0)+4>>>0)),strides:Array.from((x(),P).subarray(Number(C)>>>0,(Number(C)>>>0)+2>>>0)),wIsConst:()=>!!(x(),B)[F>>>0],outputPadding:G?Array.from((x(),P).subarray(Number(G)>>>0,Number(se)>>>0)):[],outputShape:ce?Array.from((x(),P).subarray(Number(ce)>>>0,Number(be)>>>0)):[],activation:Ae(ve)})},1132315:(l,c)=>{t.ic("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},1132406:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve)=>{t.ic("AveragePool",l,{format:ve?"NHWC":"NCHW",auto_pad:c,ceil_mode:y,count_include_pad:m,storage_order:v,dilations:T?Array.from((x(),P).subarray(Number(T)>>>0,Number(C)>>>0)):[],kernel_shape:N?Array.from((x(),P).subarray(Number(N)>>>0,Number(F)>>>0)):[],pads:G?Array.from((x(),P).subarray(Number(G)>>>0,Number(se)>>>0)):[],strides:ce?Array.from((x(),P).subarray(Number(ce)>>>0,Number(be)>>>0)):[]})},1132885:(l,c)=>{t.ic("GlobalAveragePool",l,{format:c?"NHWC":"NCHW"})},1132976:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve)=>{t.ic("AveragePool",l,{format:ve?"NHWC":"NCHW",auto_pad:c,ceil_mode:y,count_include_pad:m,storage_order:v,dilations:T?Array.from((x(),P).subarray(Number(T)>>>0,Number(C)>>>0)):[],kernel_shape:N?Array.from((x(),P).subarray(Number(N)>>>0,Number(F)>>>0)):[],pads:G?Array.from((x(),P).subarray(Number(G)>>>0,Number(se)>>>0)):[],strides:ce?Array.from((x(),P).subarray(Number(ce)>>>0,Number(be)>>>0)):[]})},1133455:(l,c)=>{t.ic("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},1133542:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve)=>{t.ic("MaxPool",l,{format:ve?"NHWC":"NCHW",auto_pad:c,ceil_mode:y,count_include_pad:m,storage_order:v,dilations:T?Array.from((x(),P).subarray(Number(T)>>>0,Number(C)>>>0)):[],kernel_shape:N?Array.from((x(),P).subarray(Number(N)>>>0,Number(F)>>>0)):[],pads:G?Array.from((x(),P).subarray(Number(G)>>>0,Number(se)>>>0)):[],strides:ce?Array.from((x(),P).subarray(Number(ce)>>>0,Number(be)>>>0)):[]})},1134017:(l,c)=>{t.ic("GlobalMaxPool",l,{format:c?"NHWC":"NCHW"})},1134104:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve)=>{t.ic("MaxPool",l,{format:ve?"NHWC":"NCHW",auto_pad:c,ceil_mode:y,count_include_pad:m,storage_order:v,dilations:T?Array.from((x(),P).subarray(Number(T)>>>0,Number(C)>>>0)):[],kernel_shape:N?Array.from((x(),P).subarray(Number(N)>>>0,Number(F)>>>0)):[],pads:G?Array.from((x(),P).subarray(Number(G)>>>0,Number(se)>>>0)):[],strides:ce?Array.from((x(),P).subarray(Number(ce)>>>0,Number(be)>>>0)):[]})},1134579:(l,c,y,m,v)=>{t.ic("Gemm",l,{alpha:c,beta:y,transA:m,transB:v})},1134683:l=>{t.ic("MatMul",l,void 0)},1134737:(l,c,y,m)=>{t.ic("ArgMax",l,{keepDims:!!c,selectLastIndex:!!y,axis:m})},1134845:(l,c,y,m)=>{t.ic("ArgMin",l,{keepDims:!!c,selectLastIndex:!!y,axis:m})},1134953:(l,c)=>{t.ic("Softmax",l,{axis:c})},1135016:(l,c)=>{t.ic("Concat",l,{axis:c})},1135076:(l,c,y,m,v)=>{t.ic("Split",l,{axis:c,numOutputs:y,splitSizes:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1135232:l=>{t.ic("Expand",l,void 0)},1135286:(l,c)=>{t.ic("Gather",l,{axis:Number(c)})},1135357:(l,c)=>{t.ic("GatherElements",l,{axis:Number(c)})},1135436:(l,c)=>{t.ic("GatherND",l,{batch_dims:Number(c)})},1135515:(l,c,y,m,v,T,C,N,F,G,se)=>{t.ic("Resize",l,{antialias:c,axes:y?Array.from((x(),P).subarray(Number(y)>>>0,Number(m)>>>0)):[],coordinateTransformMode:Ae(v),cubicCoeffA:T,excludeOutside:C,extrapolationValue:N,keepAspectRatioPolicy:Ae(F),mode:Ae(G),nearestMode:Ae(se)})},1135877:(l,c,y,m,v,T,C)=>{t.ic("Slice",l,{starts:c?Array.from((x(),P).subarray(Number(c)>>>0,Number(y)>>>0)):[],ends:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[],axes:T?Array.from((x(),P).subarray(Number(T)>>>0,Number(C)>>>0)):[]})},1136141:l=>{t.ic("Tile",l,void 0)},1136193:(l,c,y)=>{t.ic("InstanceNormalization",l,{epsilon:c,format:y?"NHWC":"NCHW"})},1136307:(l,c,y)=>{t.ic("InstanceNormalization",l,{epsilon:c,format:y?"NHWC":"NCHW"})},1136421:l=>{t.ic("Range",l,void 0)},1136474:(l,c)=>{t.ic("Einsum",l,{equation:Ae(c)})},1136555:(l,c,y,m,v)=>{t.ic("Pad",l,{mode:c,value:y,pads:m?Array.from((x(),P).subarray(Number(m)>>>0,Number(v)>>>0)):[]})},1136698:(l,c,y,m,v,T)=>{t.ic("BatchNormalization",l,{epsilon:c,momentum:y,spatial:!!v,trainingMode:!!m,format:T?"NHWC":"NCHW"})},1136867:(l,c,y,m,v,T)=>{t.ic("BatchNormalization",l,{epsilon:c,momentum:y,spatial:!!v,trainingMode:!!m,format:T?"NHWC":"NCHW"})},1137036:(l,c,y)=>{t.ic("CumSum",l,{exclusive:Number(c),reverse:Number(y)})},1137133:(l,c,y)=>{t.ic("DequantizeLinear",l,{axis:c,blockSize:y})},1137223:(l,c,y,m,v)=>{t.ic("GridSample",l,{align_corners:c,mode:Ae(y),padding_mode:Ae(m),format:v?"NHWC":"NCHW"})},1137393:(l,c,y,m,v)=>{t.ic("GridSample",l,{align_corners:c,mode:Ae(y),padding_mode:Ae(m),format:v?"NHWC":"NCHW"})},1137563:(l,c)=>{t.ic("ScatterND",l,{reduction:Ae(c)})},1137648:(l,c,y,m,v,T,C,N,F)=>{t.ic("Attention",l,{numHeads:c,isUnidirectional:y,maskFilterValue:m,scale:v,doRotary:T,qkvHiddenSizes:C?Array.from((x(),P).subarray(Number(N)>>>0,Number(N)+C>>>0)):[],pastPresentShareBuffer:!!F})},1137920:l=>{t.ic("BiasAdd",l,void 0)},1137975:l=>{t.ic("BiasSplitGelu",l,void 0)},1138036:l=>{t.ic("FastGelu",l,void 0)},1138092:(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve,xt,Cr)=>{t.ic("Conv",l,{format:ce?"NHWC":"NCHW",auto_pad:c,dilations:y?Array.from((x(),P).subarray(Number(y)>>>0,Number(m)>>>0)):[],group:v,kernel_shape:T?Array.from((x(),P).subarray(Number(T)>>>0,Number(C)>>>0)):[],pads:N?Array.from((x(),P).subarray(Number(N)>>>0,Number(F)>>>0)):[],strides:G?Array.from((x(),P).subarray(Number(G)>>>0,Number(se)>>>0)):[],w_is_const:()=>!!(x(),B)[Number(be)>>>0],activation:Ae(ve),activation_params:xt?Array.from((x(),X).subarray(Number(xt)>>>0,Number(Cr)>>>0)):[]})},1138676:l=>{t.ic("Gelu",l,void 0)},1138728:(l,c,y,m,v,T,C,N,F)=>{t.ic("GroupQueryAttention",l,{numHeads:c,kvNumHeads:y,scale:m,softcap:v,doRotary:T,rotaryInterleaved:C,smoothSoftmax:N,localWindowSize:F})},1138945:(l,c,y,m)=>{t.ic("LayerNormalization",l,{axis:c,epsilon:y,simplified:!!m})},1139056:(l,c,y,m)=>{t.ic("LayerNormalization",l,{axis:c,epsilon:y,simplified:!!m})},1139167:(l,c,y,m,v,T)=>{t.ic("MatMulNBits",l,{k:c,n:y,accuracyLevel:m,bits:v,blockSize:T})},1139294:(l,c,y,m,v,T)=>{t.ic("MultiHeadAttention",l,{numHeads:c,isUnidirectional:y,maskFilterValue:m,scale:v,doRotary:T})},1139453:(l,c)=>{t.ic("QuickGelu",l,{alpha:c})},1139517:(l,c,y,m,v)=>{t.ic("RotaryEmbedding",l,{interleaved:!!c,numHeads:y,rotaryEmbeddingDim:m,scale:v})},1139656:(l,c,y)=>{t.ic("SkipLayerNormalization",l,{epsilon:c,simplified:!!y})},1139758:(l,c,y)=>{t.ic("SkipLayerNormalization",l,{epsilon:c,simplified:!!y})},1139860:(l,c,y,m)=>{t.ic("GatherBlockQuantized",l,{gatherAxis:c,quantizeAxis:y,blockSize:m})},1139981:l=>{t.Qd(l)},1140015:(l,c)=>t.Sd(Number(l),Number(c),t.hd.Vd,t.hd.errors)};function J_(l,c,y){return tu(async()=>{await t.Od(Number(l),Number(c),Number(y))})}function X_(){return typeof wasmOffsetConverter<"u"}function Q_(l,c,y,m){var v=oe();try{return Lu(l,c,y,m)}catch(T){if(ae(v),T!==T+0)throw T;ue(1,0)}}function e1(l,c,y){var m=oe();try{return Mu(l,c,y)}catch(v){if(ae(m),v!==v+0)throw v;ue(1,0)}}function t1(l){var c=oe();try{Nu(l)}catch(y){if(ae(c),y!==y+0)throw y;ue(1,0)}}function n1(l,c){var y=oe();try{return Ir(l,c)}catch(m){if(ae(y),m!==m+0)throw m;ue(1,0)}}function i1(l,c,y){var m=oe();try{Cu(l,c,y)}catch(v){if(ae(m),v!==v+0)throw v;ue(1,0)}}function r1(l,c,y,m){var v=oe();try{return Gu(l,c,y,m)}catch(T){if(ae(v),T!==T+0)throw T;ue(1,0)}}function s1(l,c){var y=oe();try{Uu(l,c)}catch(m){if(ae(y),m!==m+0)throw m;ue(1,0)}}function a1(l,c,y,m,v,T,C){var N=oe();try{return Bu(l,c,y,m,v,T,C)}catch(F){if(ae(N),F!==F+0)throw F;ue(1,0)}}function o1(l,c,y,m,v,T){var C=oe();try{zu(l,c,y,m,v,T)}catch(N){if(ae(C),N!==N+0)throw N;ue(1,0)}}function u1(l,c,y,m){var v=oe();try{Pu(l,c,y,m)}catch(T){if(ae(v),T!==T+0)throw T;ue(1,0)}}function l1(l,c,y,m,v){var T=oe();try{Du(l,c,y,m,v)}catch(C){if(ae(T),C!==C+0)throw C;ue(1,0)}}function d1(l,c,y,m,v,T,C){var N=oe();try{Wu(l,c,y,m,v,T,C)}catch(F){if(ae(N),F!==F+0)throw F;ue(1,0)}}function c1(l,c,y,m,v,T,C){var N=oe();try{ju(l,c,y,m,v,T,C)}catch(F){if(ae(N),F!==F+0)throw F;ue(1,0)}}function p1(l,c,y,m,v,T,C,N){var F=oe();try{Ku(l,c,y,m,v,T,C,N)}catch(G){if(ae(F),G!==G+0)throw G;ue(1,0)}}function f1(l,c,y,m,v){var T=oe();try{return Fu(l,c,y,m,v)}catch(C){if(ae(T),C!==C+0)throw C;ue(1,0)}}function h1(l,c,y){var m=oe();try{return Ru(l,c,y)}catch(v){if(ae(m),v!==v+0)throw v;ue(1,0)}}function m1(l,c,y,m,v,T,C,N){var F=oe();try{Zu(l,c,y,m,v,T,C,N)}catch(G){if(ae(F),G!==G+0)throw G;ue(1,0)}}function g1(l,c,y,m,v,T,C,N,F,G,se,ce){var be=oe();try{qu(l,c,y,m,v,T,C,N,F,G,se,ce)}catch(ve){if(ae(be),ve!==ve+0)throw ve;ue(1,0)}}function y1(l,c,y){var m=oe();try{return Yu(l,c,y)}catch(v){if(ae(m),v!==v+0)throw v;return ue(1,0),0n}}function _1(l,c,y,m,v,T,C,N,F){var G=oe();try{Ou(l,c,y,m,v,T,C,N,F)}catch(se){if(ae(G),se!==se+0)throw se;ue(1,0)}}function w1(l){var c=oe();try{return Ju(l)}catch(y){if(ae(c),y!==y+0)throw y;ue(1,0)}}function b1(l,c){var y=oe();try{return pl(l,c)}catch(m){if(ae(y),m!==m+0)throw m;return ue(1,0),0n}}function $1(l,c,y,m){var v=oe();try{return Xu(l,c,y,m)}catch(T){if(ae(v),T!==T+0)throw T;ue(1,0)}}function v1(l,c,y,m,v,T,C){var N=oe();try{fl(l,c,y,m,v,T,C)}catch(F){if(ae(N),F!==F+0)throw F;ue(1,0)}}function x1(l){var c=oe();try{return Qu(l)}catch(y){if(ae(c),y!==y+0)throw y;return ue(1,0),0n}}function E1(l,c,y,m,v){var T=oe();try{return sl(l,c,y,m,v)}catch(C){if(ae(T),C!==C+0)throw C;ue(1,0)}}function S1(l,c,y,m,v,T){var C=oe();try{return al(l,c,y,m,v,T)}catch(N){if(ae(C),N!==N+0)throw N;ue(1,0)}}function k1(l,c,y,m,v,T){var C=oe();try{return Vu(l,c,y,m,v,T)}catch(N){if(ae(C),N!==N+0)throw N;ue(1,0)}}function T1(l,c,y,m,v,T){var C=oe();try{return ol(l,c,y,m,v,T)}catch(N){if(ae(C),N!==N+0)throw N;ue(1,0)}}function I1(l,c,y,m,v,T,C,N){var F=oe();try{return Hu(l,c,y,m,v,T,C,N)}catch(G){if(ae(F),G!==G+0)throw G;ue(1,0)}}function A1(l,c,y,m,v){var T=oe();try{return ul(l,c,y,m,v)}catch(C){if(ae(T),C!==C+0)throw C;return ue(1,0),0n}}function C1(l,c,y,m){var v=oe();try{return ll(l,c,y,m)}catch(T){if(ae(v),T!==T+0)throw T;ue(1,0)}}function z1(l,c,y,m){var v=oe();try{return dl(l,c,y,m)}catch(T){if(ae(v),T!==T+0)throw T;ue(1,0)}}function O1(l,c,y,m,v,T,C,N,F,G,se,ce){var be=oe();try{return cl(l,c,y,m,v,T,C,N,F,G,se,ce)}catch(ve){if(ae(be),ve!==ve+0)throw ve;ue(1,0)}}function P1(l,c,y,m,v,T,C,N,F,G,se){var ce=oe();try{il(l,c,y,m,v,T,C,N,F,G,se)}catch(be){if(ae(ce),be!==be+0)throw be;ue(1,0)}}function R1(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve,xt,Cr){var B1=oe();try{rl(l,c,y,m,v,T,C,N,F,G,se,ce,be,ve,xt,Cr)}catch(zr){if(ae(B1),zr!==zr+0)throw zr;ue(1,0)}}function N1(l,c,y){var m=oe();try{return el(l,c,y)}catch(v){if(ae(m),v!==v+0)throw v;ue(1,0)}}function D1(l,c,y){var m=oe();try{return tl(l,c,y)}catch(v){if(ae(m),v!==v+0)throw v;ue(1,0)}}function M1(l,c,y,m){var v=oe();try{nl(l,c,y,m)}catch(T){if(ae(v),T!==T+0)throw T;ue(1,0)}}function ci(){if(0<Dt)Mt=ci;else if(r)$==null||$(t),J();else{for(var l=Ne;0<l.length;)l.shift()(t);0<Dt?Mt=ci:(t.calledRun=!0,A||(J(),$==null||$(t)))}}return r||(pt=await $e(),ci()),t.PTR_SIZE=4,R?t:new Promise((l,c)=>{$=l,E=c})}var om,md,mx=L(()=>{"use strict";var e,t;om=hd,md=(t=(e=globalThis.self)==null?void 0:e.name)==null?void 0:t.startsWith("em-pthread"),md&&hd()}),ns,fa,gd,We,um,Ei,yd,_d,is,wd,rs,lm,ss,dm,Ya=L(()=>{"use strict";Za(),ns=typeof location>"u"?void 0:location.origin,fa=import.meta.url>"file:"&&import.meta.url<"file;",gd=()=>{if(fa){let e=URL;return new URL(new e("ort.bundle.min.mjs",import.meta.url).href,ns).href}return import.meta.url},We=gd(),um=()=>{if(We&&!We.startsWith("blob:"))return We.substring(0,We.lastIndexOf("/")+1)},Ei=(e,t)=>{try{let n=t??We;return(n?new URL(e,n):new URL(e)).origin===ns}catch{return!1}},yd=(e,t)=>{let n=t??We;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},_d=(e,t)=>`${t??"./"}${e}`,is=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},wd=async e=>(await import(e)).default,rs=(hx(),Zn(rm)).default,lm=async()=>{if(!We)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Ei(We))return[void 0,rs()];let e=await is(We);return[e,rs(e)]},ss=(mx(),Zn(am)).default,dm=async(e,t,n,i)=>{let r=ss&&!(e||t);if(r)if(We)r=Ei(We)||i&&!n;else if(i&&!n)r=!0;else throw new Error("cannot determine the script source URL.");if(r)return[void 0,ss];{let s="ort-wasm-simd-threaded.jsep.mjs",a=e??yd(s,t),o=n&&a&&!Ei(a,t),u=o?await is(a):a??_d(s,t);return[o?u:void 0,await wd(u)]}}}),as,Si,An,os,bd,$d,vd,Ja,ye,on=L(()=>{"use strict";Ya(),Si=!1,An=!1,os=!1,bd=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},$d=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},vd=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},Ja=async e=>{if(Si)return Promise.resolve();if(An)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(os)throw new Error("previous call to 'initializeWebAssembly()' failed.");An=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!vd())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!$d())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let i=bd();n>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let r=e.wasmPaths,s=typeof r=="string"?r:void 0,a=r==null?void 0:r.mjs,o=(a==null?void 0:a.href)??a,u=r==null?void 0:r.wasm,d=(u==null?void 0:u.href)??u,p=e.wasmBinary,[f,h]=await dm(o,s,n>1,!!p||!!d),g=!1,_=[];if(t>0&&_.push(new Promise($=>{setTimeout(()=>{g=!0,$()},t)})),_.push(new Promise(($,E)=>{let w={numThreads:n};if(p)w.wasmBinary=p,w.locateFile=b=>b;else if(d||s)w.locateFile=b=>d??s+b;else if(o&&o.indexOf("blob:")!==0)w.locateFile=b=>new URL(b,o).href;else if(f){let b=um();b&&(w.locateFile=S=>b+S)}h(w).then(b=>{An=!1,Si=!0,as=b,$(),f&&URL.revokeObjectURL(f)},b=>{An=!1,os=!0,E(b)})})),await Promise.race(_),g)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ye=()=>{if(Si&&as)return as;throw new Error("WebAssembly is not initialized yet.")}}),nt,Ji,fe,Xa=L(()=>{"use strict";on(),nt=(e,t)=>{let n=ye(),i=n.lengthBytesUTF8(e)+1,r=n._malloc(i);return n.stringToUTF8(e,r,i),t.push(r),r},Ji=(e,t,n,i)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([r,s])=>{let a=t?t+r:r;if(typeof s=="object")Ji(s,a+".",n,i);else if(typeof s=="string"||typeof s=="number")i(a,s.toString());else if(typeof s=="boolean")i(a,s?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof s}`)})},fe=e=>{let t=ye(),n=t.stackSave();try{let i=t.PTR_SIZE,r=t.stackAlloc(2*i);t._OrtGetLastError(r,r+i);let s=Number(t.getValue(r,i===4?"i32":"i64")),a=t.getValue(r+i,"*"),o=a?t.UTF8ToString(a):"";throw new Error(`${e} ERROR_CODE: ${s}, ERROR_MESSAGE: ${o}`)}finally{t.stackRestore(n)}}}),cm,gx=L(()=>{"use strict";on(),Xa(),cm=(e,t)=>{let n=ye(),i=0,r=[],s=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)s.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)s.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(s.terminate=!1);let a=0;(e==null?void 0:e.tag)!==void 0&&(a=nt(e.tag,r)),i=n._OrtCreateRunOptions(s.logSeverityLevel,s.logVerbosityLevel,!!s.terminate,a),i===0&&fe("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&Ji(e.extra,"",new WeakSet,(o,u)=>{let d=nt(o,r),p=nt(u,r);n._OrtAddRunConfigEntry(i,d,p)!==0&&fe(`Can't set a run config entry: ${o} - ${u}.`)});for(let o of t)n._OrtRunOptionsAddActiveLoraAdapter(i,o)!==0&&fe("Can't add an active LoRA adapter.");return[i,r]}catch(a){throw i!==0&&n._OrtReleaseRunOptions(i),r.forEach(o=>n._free(o)),a}}}),xd,Ed,Sd,qt,kd,pm,yx=L(()=>{"use strict";on(),Xa(),xd=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Ed=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Sd=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},qt=(e,t,n,i)=>{let r=nt(t,i),s=nt(n,i);ye()._OrtAddSessionConfigEntry(e,r,s)!==0&&fe(`Can't set a session config entry: ${t} - ${n}.`)},kd=async(e,t,n)=>{let i=t.executionProviders;for(let r of i){let s=typeof r=="string"?r:r.name,a=[],o;switch(s){case"webnn":if(s="WEBNN",qt(e,"session.disable_quant_qdq","1",n),qt(e,"session.disable_qdq_constant_folding","1",n),typeof r!="string"){let h=r==null?void 0:r.deviceType;h&&qt(e,"deviceType",h,n)}break;case"webgpu":if(s="JS",typeof r!="string"){let h=r;if(h!=null&&h.preferredLayout){if(h.preferredLayout!=="NCHW"&&h.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${h.preferredLayout}`);qt(e,"preferredLayout",h.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${s}`)}let u=a.length,d=0,p=0;if(u>0){d=ye()._malloc(u*ye().PTR_SIZE),n.push(d),p=ye()._malloc(u*ye().PTR_SIZE),n.push(p);for(let h=0;h<u;h++)ye().setValue(d+h*ye().PTR_SIZE,a[h][0],"*"),ye().setValue(p+h*ye().PTR_SIZE,a[h][1],"*")}let f;if(o===void 0){let h=nt(s,n);f=await ye()._OrtAppendExecutionProvider(e,h,d,p,u)}f!==0&&fe(`Can't append execution provider: ${s}.`)}},pm=async e=>{let t=ye(),n=0,i=[],r=e||{};Sd(r);try{let s=xd(r.graphOptimizationLevel??"all"),a=Ed(r.executionMode??"sequential"),o=typeof r.logId=="string"?nt(r.logId,i):0,u=r.logSeverityLevel??2;if(!Number.isInteger(u)||u<0||u>4)throw new Error(`log severity level is not valid: ${u}`);let d=r.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let p=typeof r.optimizedModelFilePath=="string"?nt(r.optimizedModelFilePath,i):0;if(n=t._OrtCreateSessionOptions(s,!!r.enableCpuMemArena,!!r.enableMemPattern,a,!!r.enableProfiling,0,o,u,d,p),n===0&&fe("Can't create session options."),r.executionProviders&&await kd(n,r,i),r.enableGraphCapture!==void 0){if(typeof r.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${r.enableGraphCapture}`);qt(n,"enableGraphCapture",r.enableGraphCapture.toString(),i)}if(r.freeDimensionOverrides)for(let[f,h]of Object.entries(r.freeDimensionOverrides)){if(typeof f!="string")throw new Error(`free dimension override name must be a string: ${f}`);if(typeof h!="number"||!Number.isInteger(h)||h<0)throw new Error(`free dimension override value must be a non-negative integer: ${h}`);let g=nt(f,i);t._OrtAddFreeDimensionOverride(n,g,h)!==0&&fe(`Can't set a free dimension override: ${f} - ${h}.`)}return r.extra!==void 0&&Ji(r.extra,"",new WeakSet,(f,h)=>{qt(n,f,h,i)}),[n,i]}catch(s){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&fe("Can't release session options."),i.forEach(a=>t._free(a)),s}}}),Qt,_t,en,ur,Xi,Qa,eo,ha,te=L(()=>{"use strict";Qt=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},_t=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},en=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((r,s)=>r*s,1);return n>0?Math.ceil(i*n):void 0},ur=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Xi=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Qa=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",eo=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",ha=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),lr,to=L(()=>{"use strict";Za(),lr=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),i=n?parseInt(n,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let r=t.body.getReader(),s;try{s=new ArrayBuffer(i)}catch(o){if(o instanceof RangeError){let u=Math.ceil(i/65536);s=new WebAssembly.Memory({initial:u,maximum:u}).buffer}else throw o}let a=0;for(;;){let{done:o,value:u}=await r.read();if(o)break;let d=u.byteLength;new Uint8Array(s,a,d).set(u),a+=d}return new Uint8Array(s,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Td,Id,Ad,Cd,no,zd,de,wt=L(()=>{"use strict";te(),Td=["V","I","W","E","F"],Id=(e,t)=>{console.log(`[${Td[e]},${new Date().toISOString()}]${t}`)},no=(e,t)=>{Ad=e,Cd=t},zd=(e,t)=>{let n=Xi(e),i=Xi(Ad);n>=i&&Id(n,typeof t=="function"?t():t)},de=(...e)=>{Cd&&zd(...e)}}),Od,bn,O,Qi,fm,hm,mm,ie=L(()=>{"use strict";Od=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},bn=class{static calcShape(e,t,n=!1){let i=e.length,r=t.length;if(i===0)return t;if(r===0)return e;let s=Math.max(e.length,t.length),a=new Array(s);if(n){if(i<2||r<2)return;let o=Od.calcMatMulShape([e[i-2],e[i-1]],[t[r-2],t[r-1]]);if(o===void 0)return;[a[s-2],a[s-1]]=o}for(let o=n?3:1;o<=s;o++){let u=i-o<0?1:e[i-o],d=r-o<0?1:t[r-o];if(u!==d&&u>1&&d>1)return;let p=Math.max(u,d);if(u&&d)a[s-o]=Math.max(u,d);else{if(p>1)return;a[s-o]=0}}return a}static isValidBroadcast(e,t){let n=e.length,i=t.length;if(n>i)return!1;for(let r=1;r<=n;r++)if(e[n-r]!==1&&e[n-r]!==t[i-r])return!1;return!0}},O=class ji{static size(t){return ji.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,n=4){let i=t.length;if(i===0)return[];let r=new Array(i),s=i-1;for(;s>=0;){if(t[s]%n===0){r[s]=t[s]/n;break}if(n%t[s]!==0)throw new Error("cannot convert shape");r[s]=1,n/=t[s],s--}for(s--;s>=0;s--)r[s]=t[s];return r}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return ji.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return ji.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,i){let r=1;for(let s=n;s<i;s++){if(t[s]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");r*=Number(t[s])}return r}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let i=new Array(n);i[n-1]=1,i[n-2]=t[n-1];for(let r=n-3;r>=0;--r)i[r]=i[r+1]*t[r+1];return i}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(i=>this.normalizeAxis(i,n??t.length))}static sortBasedOnPerm(t,n){return n?n.map(i=>t[i]):t.slice().reverse()}static padShape(t,n){let i=t.length;return t.map((r,s)=>r+n[s]+n[s+i])}static areEqual(t,n){return t.length!==n.length?!1:t.every((i,r)=>i===n[r])}},Qi=class Tt{static adjustPoolAttributes(t,n,i,r,s,a){if(!t&&i.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let o=0;o<n.length-2;o++)o>=i.length?i.push(n[o+2]):i[o]=n[o+2];for(let o=0;o<i.length;o++)if(o<r.length){if(r[o]<0)throw new Error("strides should be greater than or equal to 1")}else r.push(1);for(let o=0;o<i.length;o++)if(o<s.length){if(s[o]<0)throw new Error("dilations should be greater than or equal to 1")}else s.push(1);for(let o=0;o<i.length*2;o++)if(o<a.length){if(a[o]<0)throw new Error("pad should be greater than or equal to 1")}else a.push(0);for(let o=0;o<i.length;o++){if(i[o]<=0)throw new Error("kernel shapes need to be greater than 0");if(a[o]>=i[o]||a[o+i.length]>=i[o])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,i,r,s,a,o){if(o){if(s.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let u=0;u<t.length-2;u++)Tt.adjustPadAndReturnShape(t[u+(a?1:2)],n[u],i[u],r[u],s,u,u+t.length-2,o)}}static computePoolOutputShape(t,n,i,r,s,a,o,u=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let d=[n[0],n[1]];return Tt.computeShapeHelper(t,n,d,i,r,s,a,o,u),d}static computeConvOutputShape(t,n,i,r,s,a,o){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let u=[t[0],n[0]];return Tt.computeShapeHelper(!1,t,u,i,r,s,a,o),u}static computeShapeHelper(t,n,i,r,s,a,o,u,d=0){if(t)for(let p=0;p<n.length-2;p++)i.push(1);else for(let p=0;p<n.length-2;p++)i.push(Tt.adjustPadAndReturnShape(n[p+2],r[p],s[p],a[p],o,p,p+n.length-2,u,d))}static computeOutputSize(t,n,i,r,s){let a=Math.floor(t/n)+1;return s===1&&(a=Math.ceil(t/n)+1,(a-1)*n>=i+r&&(a-=1)),a}static adjustPadAndReturnShape(t,n,i,r,s,a,o,u,d=0){let p=i*(r-1)+1;if(u&&u!=="NOTSET")switch(u){case"VALID":return s[a]=0,s[o]=0,Tt.computeOutputSize(t-p,n,t,0,d);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let f=(Math.floor((t+n-1)/n)-1)*n+r-t;return s[a]=Math.floor(u==="SAME_LOWER"?(f+1)/2:f/2),s[o]=f-s[a],Tt.computeOutputSize(t+s[a]+s[o]-p,n,t,s[a],d)}default:throw new Error("Unsupported AutoPad type")}else return Tt.computeOutputSize(t+s[a]+s[o]-p,n,t,s[a],d)}},fm=class{static getShapeOfGemmResult(e,t,n,i,r){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let s,a,o;t?(s=e[1],a=e[0]):(s=e[0],a=e[1]);let u=-1;if(i?(o=n[0],u=1):(o=n[1],u=0),n[u]!==a)throw new Error("dimension mismatch");if(s<=0||o<=0||a<=0)throw new Error("invalid shape specified");if(r&&!bn.isValidBroadcast(r,[s,o]))throw new Error("gemm: invalid bias shape for broadcast");return[s,o,a]}},hm=-34028234663852886e22,mm=34028234663852886e22}),io,gm=L(()=>{"use strict";te(),io=(e,t)=>new(ur(t))(e)}),us,Pd,ls,Rd,ds,Nd,cs,ps,fs,Dd,ym,_x=L(()=>{"use strict";te(),wt(),us=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Pd=(e,t)=>{if(t==="int32")return e;let n=us.get(t);if(!n)throw new Error(`WebNN backend does not support data type: ${t}`);let i=n/8;if(e.byteLength%i!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${i}.`);let r=e.byteLength/i,s=new(ur(t))(e.buffer,e.byteOffset,r);switch(t){case"int64":case"uint64":{let a=new Int32Array(r);for(let o=0;o<r;o++){let u=s[o];if(u>2147483647n||u<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");a[o]=Number(u)}return new Uint8Array(a.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&s.some(o=>o>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let a=Int32Array.from(s,Number);return new Uint8Array(a.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},ls=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let n=e.byteLength/4,i=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case"int64":{let r=BigInt64Array.from(i,BigInt);return new Uint8Array(r.buffer)}case"uint64":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let r=BigUint64Array.from(i,BigInt);return new Uint8Array(r.buffer)}case"int8":{if(i.some(s=>s<-128||s>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let r=Int8Array.from(i,Number);return new Uint8Array(r.buffer)}case"uint8":{if(i.some(r=>r<0||r>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(i,Number)}case"uint32":{if(i.some(s=>s<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let r=Uint32Array.from(i,Number);return new Uint8Array(r.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Rd=1,ds=()=>Rd++,Nd=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),cs=(e,t)=>{let n=us.get(e);if(!n)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((i,r)=>i*r)*n/8):0},ps=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:i,dataType:r,shape:s,fallbackDataType:a}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=i,this.dataType=r,this.tensorShape=s,this.fallbackDataType=a}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return cs(this.dataType,this.tensorShape)}destroy(){de("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=ls(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}else return new Uint8Array(n).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((i,r)=>i===n[r])}setIsDataConverted(e){this.isDataConverted=e}},fs=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,i){let r=this.tensorManager.getMLContext(e),s=this.tensorManager.getMLOpSupportLimits(e),a;if(!(s!=null&&s.input.dataTypes.includes(t))){if(a=Nd.get(t),!a||!(s!=null&&s.input.dataTypes.includes(a)))throw new Error(`WebNN backend does not support data type: ${t}`);de("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${a}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(r,t,n))return this.wrapper.tensor;if(i){if(this.wrapper.byteLength!==cs(t,n))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let o=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,o,!0,!0,a),i&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Pd(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else de("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,n;if(this.activeUpload){let i=(t=this.wrapper)!=null&&t.isDataConverted?ls(this.activeUpload,(n=this.wrapper)==null?void 0:n.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(i):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(i);return}else return i.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Dd=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=ds();return this.tensorTrackersById.set(e,new fs(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,i,r){de("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${i}, copyOld: ${r}}`);let s=this.tensorTrackersById.get(t);if(!s)throw new Error("Tensor not found.");return s.ensureTensor(e,n,i,r)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");n.upload(t)}async download(e,t){de("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,i){let r=this.getMLContext(e),s=ds(),a=new ps({sessionId:e,context:r,tensor:t,dataType:n,shape:i});return this.tensorTrackersById.set(s,new fs(this,a)),this.externalTensors.add(a),s}async getCachedTensor(e,t,n,i,r,s,a){let o=this.getMLContext(e);for(let[d,p]of this.freeTensors.entries())if(p.canReuseTensor(o,t,n)){de("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${a?`fallbackDataType: ${a},`:""} shape: ${n}`);let f=this.freeTensors.splice(d,1)[0];return f.sessionId=e,f}de("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${a?`fallbackDataType: ${a},`:""} shape: ${n}}`);let u=await o.createTensor({dataType:a??t,shape:n,dimensions:n,usage:i,writable:r,readable:s});return new ps({sessionId:e,context:o,tensor:u,dataType:t,shape:n,fallbackDataType:a})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},ym=(...e)=>new Dd(...e)}),Cn,Md,_m,wx=L(()=>{"use strict";te(),on(),gm(),_x(),wt(),Cn=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Md=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),i=Object.keys(t).sort();return n.length===i.length&&n.every((r,s)=>r===i[s]&&e[r]===t[r])},_m=class{constructor(e){this.tensorManager=ym(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,no(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){de("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){de("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let n of t)de("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${n}}`),this.tensorManager.releaseTensorId(n);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let n=this.mlContextCache.findIndex(i=>i.gpuDevice===e);if(n!==-1)return this.mlContextCache[n].mlContext;{let i=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:i}),i}}else if(e===void 0){let n=this.mlContextCache.findIndex(i=>i.options===void 0&&i.gpuDevice===void 0);if(n!==-1)return this.mlContextCache[n].mlContext;{let i=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:i}),i}}let t=this.mlContextCache.findIndex(n=>Md(n.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:n}),n}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let i=this.mlContextCache.findIndex(r=>r.mlContext===t);i!==-1&&this.mlContextCache.splice(i,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){de("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,i,r){let s=Cn.get(n);if(!s)throw new Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,s,i,r)}async createTemporaryTensor(e,t,n){de("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let i=Cn.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let r=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,r,i,n,!1);let s=this.temporarySessionTensorIds.get(e);return s?s.push(r):this.temporarySessionTensorIds.set(e,[r]),r}uploadTensor(e,t){if(!ye().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");de("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return io(n,t)}}registerMLTensor(e,t,n,i){let r=Cn.get(n);if(!r)throw new Error(`Unsupported ONNX data type: ${n}`);let s=this.tensorManager.registerTensor(e,t,r,i);return de("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${r}, dimensions: ${i}} -> {tensorId: ${s}}`),s}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let i=Cn.get(Qt(t)),r=this.mlOpSupportLimitsBySessionId.get(e);return typeof i>"u"?!1:n?!!(r!=null&&r.input.dataTypes.includes(i)):!!(r!=null&&r.output.dataTypes.includes(i))}flush(){}}}),ro=L(()=>{"use strict"}),hs,ki,Ti,Bd,Ld,ms,ma,Ud,wm,bx=L(()=>{"use strict";wt(),ro(),hs=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),ki=[],Ti=e=>Math.ceil(Number(e)/16)*16,Bd=e=>{for(let t=0;t<ki.length;t++){let n=ki[t];if(e<=n)return n}return Math.ceil(e/16)*16},Ld=1,ms=()=>Ld++,ma=async(e,t,n,i)=>{let r=Ti(n),s=e.device.createBuffer({size:r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let a=e.getCommandEncoder();e.endComputePass(),a.copyBufferToBuffer(t,0,s,0,r),e.flush(),await s.mapAsync(GPUMapMode.READ);let o=s.getMappedRange();if(i){let u=i();return u.set(new Uint8Array(o,0,n)),u}else return new Uint8Array(o.slice(0,n))}finally{s.destroy()}},Ud=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of hs)ki.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,i=t.byteOffset,r=t.byteLength,s=Ti(r),a=this.storageCache.get(e);if(!a)throw new Error("gpu data for uploading does not exist");if(Number(a.originalSize)!==r)throw new Error(`inconsistent data size. gpu data size=${a.originalSize}, data size=${r}`);if(s===r&&i%4===0)this.backend.device.queue.writeBuffer(a.gpuData.buffer,0,n,i,r);else{let o=new Uint8Array(s);o.set(t),this.backend.device.queue.writeBuffer(a.gpuData.buffer,0,o,0,s)}de("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(n.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let r=Ti(n.originalSize),s=this.backend.getCommandEncoder();this.backend.endComputePass(),s.copyBufferToBuffer(n.gpuData.buffer,0,i.gpuData.buffer,0,r)}registerExternalBuffer(e,t,n){let i;if(n){if(i=n[0],e===n[1])return de("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=ms();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),de("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),de("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=Bd(e),i,r=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,s=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(r||s){let o=(r?this.freeBuffers:this.freeUniformBuffers).get(n);o?o.length>0?i=o.pop():i=this.backend.device.createBuffer({size:n,usage:t}):i=this.backend.device.createBuffer({size:n,usage:t})}else i=this.backend.device.createBuffer({size:n,usage:t});let a={id:ms(),type:0,buffer:i};return this.storageCache.set(a.id,{gpuData:a,originalSize:Number(e)}),de("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${a.id}`),a}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return de("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw new Error("data does not exist");await ma(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=hs.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(n=>{n.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(de("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(n=>{n.gpuData.buffer.destroy()}),this.storageCache=new Map)}},wm=(...e)=>new Ud(...e)}),Fd,he,ke=L(()=>{"use strict";Fd=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},he=e=>new Fd(e)}),$n,Ii,ze,Ce,Y,Se,ga,gn,Rt,Z,zn,D,V,bm,so,Wd,$m,re=L(()=>{"use strict";te(),ie(),$n=64,Ii=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},ze=(e,t=1)=>{let n=Ii(e,t);return typeof n=="string"?n:n[0]},Ce=(e,t=1)=>{let n=Ii(e,t);return typeof n=="string"?n:n[1]},Y=(...e)=>{let t=[];return e.forEach(n=>{n.length!==0&&t.push({type:12,data:n},{type:12,data:O.computeStrides(n)})}),t},Se=e=>e%4===0?4:e%2===0?2:1,ga=(e="f32",t,n="0")=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,gn=(e,t,n)=>e==="f32"?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,Rt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,Z=(e,t,n,i)=>e.startsWith("uniforms.")&&n>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,zn=(e,t,n,i,r)=>{let s=typeof n=="number",a=s?n:n.length,o=[...new Array(a).keys()],u=a<2?"u32":a<=4?`vec${a}<u32>`:`array<u32, ${a}>`,d=Ii(t,r),p=typeof d=="string"?d:d[1],f=typeof d=="string"?d:d[0],h={indices:u,value:p,storage:f,tensor:t},g=R=>typeof R=="string"?R:`${R}u`,_={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},$=s?"uniforms.":"",E=`${$}${e}_shape`,w=`${$}${e}_strides`,b="";for(let R=0;R<a-1;R++)b+=`
    let dim${R} = current / ${Z(w,R,a)};
    let rest${R} = current % ${Z(w,R,a)};
    indices[${R}] = dim${R};
    current = rest${R};
    `;b+=`indices[${a-1}] = current;`;let S=a<2?"":`
  fn o2i_${e}(offset: u32) -> ${h.indices} {
    var indices: ${h.indices};
    var current = offset;
    ${b}
    return indices;
  }`,k=R=>(_.offsetToIndices=!0,a<2?R:`o2i_${e}(${R})`),I=[];if(a>=2)for(let R=a-1;R>=0;R--)I.push(`${Z(w,R,a)} * (indices[${R}])`);let A=a<2?"":`
  fn i2o_${e}(indices: ${h.indices}) -> u32 {
    return ${I.join("+")};
  }`,z=R=>(_.indicesToOffset=!0,a<2?R:`i2o_${e}(${R})`),x=(...R)=>a===0?"0u":`${h.indices}(${R.map(g).join(",")})`,M=(R,K)=>a<2?`${R}`:`${Z(R,K,a)}`,B=(R,K,J)=>a<2?`${R}=${J};`:`${Z(R,K,a)}=${J};`,W={},j=(R,K)=>{_.broadcastedIndicesToOffset=!0;let J=`${K.name}broadcastedIndicesTo${e}Offset`;if(J in W)return`${J}(${R})`;let U=[];for(let we=a-1;we>=0;we--){let $e=K.indicesGet("outputIndices",we+K.rank-a);U.push(`${M(w,we)} * (${$e} % ${M(E,we)})`)}return W[J]=`fn ${J}(outputIndices: ${K.type.indices}) -> u32 {
             return ${U.length>0?U.join("+"):"0u"};
           }`,`${J}(${R})`},q=(R,K)=>(()=>{if(h.storage===h.value)return`${e}[${R}]=${K};`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`${e}[${R}]=vec2<u32>(u32(${K}), select(0u, 0xFFFFFFFFu, ${K} < 0));`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`${e}[${R}]=vec2<u32>(u32(${K}), 0u);`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`${e}[${R}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${K}));`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),P=R=>(()=>{if(h.storage===h.value)return`${e}[${R}]`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`i32(${e}[${R}].x)`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`u32(${e}[${R}].x)`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${R}] & 0xFFu), bool(${e}[${R}] & 0xFF00u), bool(${e}[${R}] & 0xFF0000u), bool(${e}[${R}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),H=a<2?"":`
  fn get_${e}ByIndices(indices: ${h.indices}) -> ${p} {
    return ${P(`i2o_${e}(indices)`)};
  }`,X=a<2?"":(()=>{let R=o.map(J=>`d${J}: u32`).join(", "),K=o.map(J=>`d${J}`).join(", ");return`
  fn get_${e}(${R}) -> ${p} {
    return get_${e}ByIndices(${x(K)});
  }`})(),ee=(...R)=>{if(R.length!==a)throw new Error(`indices length must be ${a}`);let K=R.map(g).join(",");return a===0?P("0u"):a===1?P(K[0]):(_.get=!0,_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}(${K})`)},ne=R=>a<2?P(R):(_.getByIndices=!0,_.indicesToOffset=!0,`get_${e}ByIndices(${R})`),Q=a<2?"":`
  fn set_${e}ByIndices(indices: ${h.indices}, value: ${p}) {
    ${q(`i2o_${e}(indices)`,"value")}
  }`,_e=a<2?"":(()=>{let R=o.map(J=>`d${J}: u32`).join(", "),K=o.map(J=>`d${J}`).join(", ");return`
  fn set_${e}(${R}, value: ${p}) {
    set_${e}ByIndices(${x(K)}, value);
  }`})();return{impl:()=>{let R=[],K=!1;return _.offsetToIndices&&(R.push(S),K=!0),_.indicesToOffset&&(R.push(A),K=!0),_.broadcastedIndicesToOffset&&(Object.values(W).forEach(J=>R.push(J)),K=!0),_.set&&(R.push(_e),K=!0),_.setByIndices&&(R.push(Q),K=!0),_.get&&(R.push(X),K=!0),_.getByIndices&&(R.push(H),K=!0),!s&&K&&R.unshift(`const ${E} = ${h.indices}(${n.join(",")});`,`const ${w} = ${h.indices}(${O.computeStrides(n).join(",")});`),R.join(`
`)},type:h,offsetToIndices:k,indicesToOffset:z,broadcastedIndicesToOffset:j,indices:x,indicesGet:M,indicesSet:B,set:(...R)=>{if(R.length!==a+1)throw new Error(`indices length must be ${a}`);let K=R[a];if(typeof K!="string")throw new Error("value must be string");let J=R.slice(0,a).map(g).join(",");return a===0?q("0u",K):a===1?q(J[0],K):(_.set=!0,_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}(${J}, ${K})`)},setByOffset:q,setByIndices:(R,K)=>a<2?q(R,K):(_.setByIndices=!0,_.indicesToOffset=!0,`set_${e}ByIndices(${R}, ${K});`),get:ee,getByOffset:P,getByIndices:ne,usage:i,name:e,strides:w,shape:E,rank:a}},D=(e,t,n,i=1)=>zn(e,t,n,"input",i),V=(e,t,n,i=1)=>zn(e,t,n,"output",i),bm=(e,t,n)=>zn(e,t,n,"atomicOutput",1),so=(e,t,n,i=1)=>zn(e,t,n,"internal",i),Wd=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=$n){let t=typeof e=="number"?e:e[0],n=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${n}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${n}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let r=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,s=r?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,a=r?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*n*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${n}, ${i})
  fn main(${s}) {
    ${a}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let n=e.usage==="input"?"read":"read_write",i=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${n}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,n=1){return this.uniforms.push({name:e,type:t,length:n}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:n,length:i}of this.uniforms)if(i&&i>4)n==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${n}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${n}>, ${Math.ceil(i/4)}>`);else{let r=i==null||i===1?n:`vec${i}<${n}>`;e.push(`${t}:${r}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},$m=(e,t)=>new Wd(e,t)}),jd,gs,Gd,qd,Vd,Hd,Ge,vm,xm,Nt=L(()=>{"use strict";te(),ie(),ke(),re(),jd=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},gs=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Gd=(e,t)=>O.sortBasedOnPerm(e,gs(e.length,t)),qd=(e,t,n,i)=>{let r=`fn perm(i: ${i.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let s=0;s<t;++s)r+=`a[${e[s]}]=i[${s}];`;return r+="return a;}"},Vd=(e,t)=>{let n=[],i=[];for(let r=0;r<e.length;++r)e[r]!==1&&n.push(e[r]),e[t[r]]!==1&&i.push(t[r]);return{newShape:n,newPerm:i}},Hd=(e,t)=>{let n=0;for(let i=0;i<e.length;++i)if(t[e[i]]!==1){if(e[i]<n)return!1;n=e[i]}return!0},Ge=(e,t)=>{let n=e.dataType,i=e.dims.length,r=gs(i,t),s=Gd(e.dims,r),a=e.dims,o=s,u=i<2||Hd(r,e.dims),d;if(u)return d=_=>{let $=D("input",n,a,4),E=V("output",n,o,4);return`
  ${_.registerUniform("output_size","u32").declareVariables($,E)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let _=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64/4)},programUniforms:[{type:12,data:Math.ceil(_/4)}]}},getShaderSource:d};let{newShape:p,newPerm:f}=Vd(e.dims,r),h=O.areEqual(f,[2,3,1]),g=O.areEqual(f,[3,1,2]);if(p.length===2||h||g){a=h?[p[0],p[1]*p[2]]:g?[p[0]*p[1],p[2]]:p,o=[a[1],a[0]];let _=16;return d=$=>{let E=D("a",n,a.length),w=V("output",n,o.length);return`
  ${$.registerUniform("output_size","u32").declareVariables(E,w)}
  var<workgroup> tile : array<array<${w.type.value}, ${_+1}>, ${_}>;
  ${$.mainStart([_,_,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${_} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${_}u + local_id.x;
    let input_row = workgroup_id_x * ${_}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${E.getByIndices(`${E.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${_}u + local_id.x;
    let output_row = workgroup_id_y * ${_}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${w.setByIndices(`${w.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let $=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(o[1]/_),y:Math.ceil(o[0]/_)},programUniforms:[{type:12,data:$},...Y(a,o)]}},getShaderSource:d}}return d=_=>{let $=D("a",n,a.length),E=V("output",n,o.length);return`
  ${_.registerUniform("output_size","u32").declareVariables($,E)}

  ${qd(r,i,$,E)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${E.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${E.setByOffset("global_idx",$.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let _=O.size(s);return{outputs:[{dims:s,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...Y(a,o)]}},getShaderSource:d}},vm=(e,t)=>{jd(e.inputs,t.perm),e.compute(Ge(e.inputs[0],t.perm))},xm=e=>he({perm:e.perm})}),Kd,Zd,Yd,Jd,Xd,Qd,ec,tc,nc,ic,Je,Em,Sm,km,Tm,Im,Am,Cm,zm,Om,Pm,$x=L(()=>{"use strict";te(),ie(),re(),ao(),Nt(),Kd={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Zd={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Yd={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Jd={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Xd=(e,t)=>{let n=[];for(let i=t-e;i<t;++i)n.push(i);return n},Qd=(e,t)=>{let n=[],i=e.length;for(let s=0;s<i;s++)t.indexOf(s)===-1&&n.push(e[s]);let r=t.map(s=>e[s]);return[n,r]},ec=(e,t)=>{let n=e.length+t.length,i=[],r=0;for(let s=0;s<n;s++)t.indexOf(s)===-1?i.push(e[r++]):i.push(1);return i},tc=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},nc=(e,t)=>{let n=[];if(!tc(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&n.push(i);e.forEach(i=>n.push(i))}return n},ic=(e,t,n,i,r,s,a)=>{let o=n[0].dims,u=O.size(s),d=O.size(a),p=D("_A",n[0].dataType,o),f=V("output",r,s),h=64;u===1&&(h=256);let g=`
          var<workgroup> aBestValues : array<f32, ${h}>;
       `,_=$=>`
        ${$.registerUniform("reduceSize","u32").declareVariables(p,f)}
        ${g}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${$.mainStart(h)}

          let outputIndex = global_idx / ${h};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Yd[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${h}) {
           let candidate = f32(${p.getByOffset("offset + k")});
           bestValue = ${Kd[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${h}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Zd[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${f.setByOffset("outputIndex",`${i==="mean"?`${f.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${f.type.storage}(${Jd[i]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${h}`,inputDependencies:["type"]},getShaderSource:_,getRunData:()=>({outputs:[{dims:s,dataType:r}],dispatchGroup:{x:u},programUniforms:[{type:12,data:d}]})}},Je=(e,t,n,i)=>{let r=e.inputs.length===1?n:ya(e.inputs,n),s=r.axes;s.length===0&&!r.noopWithEmptyAxes&&(s=e.inputs[0].dims.map((g,_)=>_));let a=O.normalizeAxes(s,e.inputs[0].dims.length),o=a,u=e.inputs[0],d=nc(o,e.inputs[0].dims.length);d.length>0&&(u=e.compute(Ge(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],o=Xd(o.length,u.dims.length));let[p,f]=Qd(u.dims,o),h=p;r.keepDims&&(h=ec(p,a)),e.compute(ic(t,r.cacheKey,[u],i,e.inputs[0].dataType,h,f),{inputs:[u]})},Em=(e,t)=>{Je(e,"ReduceMeanShared",t,"mean")},Sm=(e,t)=>{Je(e,"ReduceL1Shared",t,"l1")},km=(e,t)=>{Je(e,"ReduceL2Shared",t,"l2")},Tm=(e,t)=>{Je(e,"ReduceLogSumExpShared",t,"logSumExp")},Im=(e,t)=>{Je(e,"ReduceMaxShared",t,"max")},Am=(e,t)=>{Je(e,"ReduceMinShared",t,"min")},Cm=(e,t)=>{Je(e,"ReduceProdShared",t,"prod")},zm=(e,t)=>{Je(e,"ReduceSumShared",t,"sum")},Om=(e,t)=>{Je(e,"ReduceSumSquareShared",t,"sumSquare")},Pm=(e,t)=>{Je(e,"ReduceLogSumShared",t,"logSum")}}),Xe,rc,er,ya,Qe,sc,ac,oc,uc,lc,dc,cc,pc,fc,hc,et,Rm,Nm,Dm,Mm,Bm,Lm,Um,Fm,Wm,jm,ao=L(()=>{"use strict";te(),ie(),ke(),re(),$x(),Xe=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},rc=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],er=(e,t,n,i,r,s,a=!1,o=!1)=>{let u=[],d=n[0].dims,p=d.length,f=O.normalizeAxes(r,p),h=!o&&f.length===0;d.forEach(($,E)=>{h||f.indexOf(E)>=0?a&&u.push(1):u.push($)});let g=u.length,_=O.size(u);return{name:e,shaderCache:t,getShaderSource:$=>{let E=[],w=D("_A",n[0].dataType,p),b=V("output",s,g),S=i(w,b,f),k=S[2];for(let I=0,A=0;I<p;I++)h||f.indexOf(I)>=0?(a&&A++,k=`for(var j${I}: u32 = 0; j${I} < ${d[I]}; j${I}++) {
                  ${S[2].includes("last_index")?`let last_index = j${I};`:""}
                  ${w.indicesSet("input_indices",I,`j${I}`)}
                  ${k}
                }`):(E.push(`${w.indicesSet("input_indices",I,b.indicesGet("output_indices",A))};`),A++);return`

        ${$.registerUniform("output_size","u32").declareVariables(w,b)}

        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${w.type.indices};
          let output_indices = ${b.offsetToIndices("global_idx")};

          ${E.join(`
`)}
          ${S[0]}       // init ops for reduce max/min
          ${S[1]}
          ${k}
          ${S[3]}
          ${S.length===4?b.setByOffset("global_idx","value"):S.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:u,dataType:s}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...Y(d,u)]})}},ya=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>n.push(Number(i))),he({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Qe=(e,t,n,i)=>{let r=e.inputs,s=r.length===1?n:ya(r,n);e.compute(er(t,{hint:s.cacheKey,inputDependencies:["rank"]},[r[0]],s.noopWithEmptyAxes&&s.axes.length===0?rc:i,s.axes,r[0].dataType,s.keepDims,s.noopWithEmptyAxes),{inputs:[0]})},sc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceLogSum",t,(n,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,"value = log(value);"])},ac=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceL1",t,(n,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${n.getByIndices("input_indices")});`,""])},oc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceL2",t,(n,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},uc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceLogSumExp",t,(n,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${n.getByIndices("input_indices")});`,"value = log(value);"])},lc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceMax",t,(n,i,r)=>{let s=[];for(let a=0;a<n.rank;a++)(r.indexOf(a)>=0||r.length===0)&&s.push(n.indicesSet("input_indices",a,0));return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = max(value, ${n.getByIndices("input_indices")});`,""]})},dc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceMean",t,(n,i,r)=>{let s=1;for(let a=0;a<n.rank;a++)(r.indexOf(a)>=0||r.length===0)&&(s*=e.inputs[0].dims[a]);return["var sum = f32(0);","",`sum += f32(${n.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${s});`]})},cc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceMin",t,(n,i,r)=>{let s=[];for(let a=0;a<n.rank;a++)(r.indexOf(a)>=0||r.length===0)&&s.push(`input_indices[${a}] = 0;`);return[`${s.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = min(value, ${n.getByIndices("input_indices")});`,""]})},pc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceProd",t,(n,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${n.getByIndices("input_indices")};`,""])},fc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceSum",t,(n,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,""])},hc=(e,t)=>{Xe(e.inputs),Qe(e,"ReduceSumSquare",t,(n,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += t * t;`,""])},et=(e,t,n)=>{if(t.length===0)return n;let i=1,r=1;for(let s=0;s<t.length;s++)t.indexOf(s)===-1?i*=e[s]:r*=e[s];return r<32&&i>1024},Rm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?dc(e,t):Em(e,t)},Nm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ac(e,t):Sm(e,t)},Dm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?oc(e,t):km(e,t)},Mm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?uc(e,t):Tm(e,t)},Bm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lc(e,t):Im(e,t)},Lm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?cc(e,t):Am(e,t)},Um=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?pc(e,t):Cm(e,t)},Fm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?fc(e,t):zm(e,t)},Wm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?hc(e,t):Om(e,t)},jm=(e,t)=>{et(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?sc(e,t):Pm(e,t)}}),ys,Gm,qm,_a,vx=L(()=>{"use strict";te(),ke(),ao(),ys=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Gm=(e,t)=>{ys(e.inputs);let n=(i,r,s)=>{let a=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&a.push(`input_indices[${o}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",r.setByOffset("global_idx","best_index")]};e.compute(er("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},qm=(e,t)=>{ys(e.inputs);let n=(i,r,s)=>{let a=[];for(let o=0;o<i.rank;o++)(s.indexOf(o)>=0||s.length===0)&&a.push(`input_indices[${o}] = 0;`);return[`${a.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",r.setByOffset("global_idx","best_index")]};e.compute(er("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},_a=e=>he(e)}),mc,Ai,gc,yc,_c,Jn,wc,Vm,oo=L(()=>{"use strict";te(),ie(),ro(),re(),mc=(e,t)=>{let n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5];if(a&&o)throw new Error("Attention cannot have both past and attention_bias");if(n.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let u=n.dims[0],d=n.dims[1],p=n.dims[2];if(r.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==p)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(r.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let f=r.dims[0]/3,h=f,g=h;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let S of t.qkvHiddenSizes)if(S%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");f=t.qkvHiddenSizes[0],h=t.qkvHiddenSizes[1],g=t.qkvHiddenSizes[2]}let _=d;if(f!==h)throw new Error("qkv_hidden_sizes first element should be same as the second");if(r.dims[0]!==f+h+g)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let $=0;if(a){if(h!==g)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(a.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(a.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(a.dims[1]!==u)throw new Error('Input "past" second dimension must be batch_size');if(a.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(a.dims[4]!==h/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||($=a.dims[3])}let E=_+$,w=-1,b=0;if(s)throw new Error("Mask not supported");if(a)throw new Error("past is not supported");if(o){if(o.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(o.dims[0]!==u||o.dims[1]!==t.numHeads||o.dims[2]!==d||o.dims[3]!==E)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:u,sequenceLength:d,pastSequenceLength:$,kvSequenceLength:_,totalSequenceLength:E,maxSequenceLength:w,inputHiddenSize:p,hiddenSize:f,vHiddenSize:g,headSize:Math.floor(f/t.numHeads),vHeadSize:Math.floor(g/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:b,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Ai=(e,t,n)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e==null?void 0:e.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${n?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,gc=(e,t,n,i,r,s,a,o)=>{let u=Se(a?1:s),d=64,p=s/u;p<d&&(d=32);let f=Math.ceil(s/u/d),h=[{type:12,data:t},{type:12,data:n},{type:12,data:i},{type:12,data:r},{type:12,data:p},{type:12,data:f}],g=ze(e.dataType,u),_=Ce(1,u),$=["type"];a&&$.push("type"),o&&$.push("type");let E=w=>{let b=V("x",e.dataType,e.dims,u),S=[b],k=a?D("seq_lens",a.dataType,a.dims):void 0;k&&S.push(k);let I=o?D("total_sequence_length_input",o.dataType,o.dims):void 0;I&&S.push(I);let A=Ce(e.dataType),z=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${w.registerUniforms(z).declareVariables(...S)}
  ${w.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Ai(k,I,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${a?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${_}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${_}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(u){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${_}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${_}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(u){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${u}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${b.type.value}(${A}(1.0) / ${A}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${_}(x[offset + i]);
        x[offset + i] = ${b.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${a?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${b.type.value}(${A}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${g};${u}`,inputDependencies:$},getShaderSource:E,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:r,z:t*n},programUniforms:h})}},yc=(e,t,n,i,r,s,a,o,u)=>{let d=a+s.kvSequenceLength,p=[s.batchSize,s.numHeads,s.sequenceLength,d],f=e>1&&i,h=s.kvNumHeads?s.kvNumHeads:s.numHeads,g=f?[s.batchSize,h,d,s.headSize]:void 0,_=s.nReps?s.nReps:1,$=s.scale===0?1/Math.sqrt(s.headSize):s.scale,E=Se(s.headSize),w=s.headSize/E,b=12,S={x:Math.ceil(d/b),y:Math.ceil(s.sequenceLength/b),z:s.batchSize*s.numHeads},k=[{type:12,data:s.sequenceLength},{type:12,data:w},{type:12,data:d},{type:12,data:s.numHeads},{type:12,data:s.headSize},{type:1,data:$},{type:12,data:a},{type:12,data:s.kvSequenceLength},{type:12,data:_}],I=f&&i&&O.size(i.dims)>0,A=["type","type"];I&&A.push("type"),r&&A.push("type"),o&&A.push("type"),u&&A.push("type");let z=[{dims:p,dataType:t.dataType,gpuDataType:0}];f&&z.push({dims:g,dataType:t.dataType,gpuDataType:0});let x=M=>{let B=D("q",t.dataType,t.dims,E),W=D("key",n.dataType,n.dims,E),j=[B,W];if(I){let Q=D("past_key",i.dataType,i.dims,E);j.push(Q)}r&&j.push(D("attention_bias",r.dataType,r.dims));let q=o?D("seq_lens",o.dataType,o.dims):void 0;q&&j.push(q);let P=u?D("total_sequence_length_input",u.dataType,u.dims):void 0;P&&j.push(P);let H=V("output",t.dataType,p),X=[H];f&&X.push(V("present_key",t.dataType,g,E));let ee=Ce(1,E),ne=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;

  var<workgroup> tileQ: array<${B.type.storage}, ${b*b}>;
  var<workgroup> tileK: array<${B.type.storage}, ${b*b}>;
  ${M.registerUniforms(ne).declareVariables(...j,...X)}
  ${M.mainStart([b,b,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${_===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${_===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Ai(q,P,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${I&&f?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${f?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${ee}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${I&&f?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${f?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${ee}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(E){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${E}`)}})()};
        output[outputIdx] = ${H.type.value} (sum * uniforms.alpha) + ${r?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${E};${r!==void 0};${i!==void 0};${e}`,inputDependencies:A},getRunData:()=>({outputs:z,dispatchGroup:S,programUniforms:k}),getShaderSource:x}},_c=(e,t,n,i,r,s,a=void 0,o=void 0)=>{let u=s+r.kvSequenceLength,d=r.nReps?r.nReps:1,p=r.vHiddenSize*d,f=e>1&&i,h=r.kvNumHeads?r.kvNumHeads:r.numHeads,g=f?[r.batchSize,h,u,r.headSize]:void 0,_=[r.batchSize,r.sequenceLength,p],$=12,E={x:Math.ceil(r.vHeadSize/$),y:Math.ceil(r.sequenceLength/$),z:r.batchSize*r.numHeads},w=[{type:12,data:r.sequenceLength},{type:12,data:u},{type:12,data:r.vHeadSize},{type:12,data:r.numHeads},{type:12,data:r.headSize},{type:12,data:p},{type:12,data:s},{type:12,data:r.kvSequenceLength},{type:12,data:d}],b=f&&i&&O.size(i.dims)>0,S=["type","type"];b&&S.push("type"),a&&S.push("type"),o&&S.push("type");let k=[{dims:_,dataType:t.dataType,gpuDataType:0}];f&&k.push({dims:g,dataType:t.dataType,gpuDataType:0});let I=A=>{let z=D("probs",t.dataType,t.dims),x=D("v",n.dataType,n.dims),M=[z,x];b&&M.push(D("past_value",i.dataType,i.dims));let B=a?D("seq_lens",a.dataType,a.dims):void 0;a&&M.push(B);let W=o?D("total_sequence_length_input",o.dataType,o.dims):void 0;o&&M.push(W);let j=[V("output",t.dataType,_)];f&&j.push(V("present_value",t.dataType,g));let q=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${$}u;
  var<workgroup> tileQ: array<${z.type.value}, ${$*$}>;
  var<workgroup> tileV: array<${z.type.value}, ${$*$}>;
  ${A.registerUniforms(q).declareVariables(...M,...j)}
  ${A.mainStart([$,$,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Ai(B,W,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${b&&f?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${f?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${z.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${b&&f?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${f?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:S},getRunData:()=>({outputs:k,dispatchGroup:E,programUniforms:w}),getShaderSource:I}},Jn=(e,t,n,i,r,s,a,o,u,d,p=void 0,f=void 0)=>{let h=Math.min(e.outputCount,1+(a?1:0)+(o?1:0)),g=h>1?a:void 0,_=h>1?o:void 0,$=h>1?d.pastSequenceLength:0,E=$+d.kvSequenceLength,w=u&&O.size(u.dims)>0?u:void 0,b=[t,n];g&&O.size(g.dims)>0&&b.push(g),w&&b.push(w),p&&b.push(p),f&&b.push(f);let S=e.compute(yc(h,t,n,g,w,d,$,p,f),{inputs:b,outputs:h>1?[-1,1]:[-1]})[0];e.compute(gc(S,d.batchSize,d.numHeads,$,d.sequenceLength,E,p,f),{inputs:p&&f?[S,p,f]:[S],outputs:[]});let k=[S,i];_&&O.size(_.dims)>0&&k.push(_),p&&k.push(p),f&&k.push(f),e.compute(_c(h,S,i,_,d,$,p,f),{inputs:k,outputs:h>1?[0,2]:[0]})},wc=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,r=t.inputHiddenSize,s=t.headSize,a=12,o={x:Math.ceil(t.headSize/a),y:Math.ceil(t.sequenceLength/a),z:t.batchSize*t.numHeads},u=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],p=f=>{let h=V("output_q",u[0].dataType,n),g=V("output_k",u[0].dataType,n),_=V("output_v",u[0].dataType,n),$=D("input",u[0].dataType,u[0].dims),E=D("weight",u[1].dataType,u[1].dims),w=D("bias",u[2].dataType,u[2].dims),b=$.type.storage,S=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${a}u;
  var<workgroup> tileInput: array<${b}, ${a*a}>;
  var<workgroup> tileWeightQ: array<${b}, ${a*a}>;
  var<workgroup> tileWeightK: array<${b}, ${a*a}>;
  var<workgroup> tileWeightV: array<${b}, ${a*a}>;
  ${f.registerUniforms(S).declareVariables($,E,w,h,g,_)}
  ${f.mainStart([a,a,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${b}(0);
    var valueK = ${b}(0);
    var valueV = ${b}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:o,programUniforms:d}),getShaderSource:p},{inputs:u,outputs:[-1,-1,-1]})},Vm=(e,t)=>{let n=mc(e.inputs,t),[i,r,s]=wc(e,n);return Jn(e,i,r,s,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),bc,$c,vc,Hm,xx=L(()=>{"use strict";Ve(),te(),ie(),ke(),re(),bc=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let n=(i,r,s)=>{let a=r.length;if(a!==i.length)throw new Error(`${s}: num dimensions != ${a}`);r.forEach((o,u)=>{if(o!==i[u])throw new Error(`${s}: dim[${u}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,i,"Invalid input scale"),n(e[2].dims,i,"Invalid input B"),n(e[3].dims,i,"Invalid input mean"),n(e[4].dims,i,"Invalid input var")}else n(e[1].dims,[1],"Invalid input scale"),n(e[2].dims,[1],"Invalid input B"),n(e[3].dims,[1],"Invalid input mean"),n(e[4].dims,[1],"Invalid input var")},$c=(e,t)=>{let{epsilon:n,spatial:i,format:r}=t,s=e[0].dims,a=i?Se(s[s.length-1]):1,o=r==="NHWC"&&s.length>1?a:1,u=O.size(s)/a,d=i,p=d?s.length:s,f=D("x",e[0].dataType,e[0].dims,a),h=D("scale",e[1].dataType,e[1].dims,o),g=D("bias",e[2].dataType,e[2].dims,o),_=D("inputMean",e[3].dataType,e[3].dims,o),$=D("inputVar",e[4].dataType,e[4].dims,o),E=V("y",e[0].dataType,p,a),w=()=>{let S="";if(i)S=`let cOffset = ${s.length===1?"0u":r==="NHWC"?`outputIndices[${s.length-1}] / ${a}`:"outputIndices[1]"};`;else if(r==="NCHW")S=`
            ${E.indicesSet("outputIndices","0","0")}
            let cOffset = ${E.indicesToOffset("outputIndices")};`;else{S=`var cIndices = ${h.type.indices}(0);
                       cIndices[0] = outputIndices[${s.length-1}];`;for(let k=1;k<h.rank;k++)S+=`cIndices[${k}] = outputIndices[${k}];`;S+=`let cOffset = ${h.indicesToOffset("cIndices")};`}return S},b=S=>`
  const epsilon = ${n};
  ${S.registerUniform("outputSize","u32").declareVariables(f,h,g,_,$,E)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${E.offsetToIndices(`global_idx * ${a}`)};
    ${w()}
    let scale = ${h.getByOffset("cOffset")};
    let bias = ${g.getByOffset("cOffset")};
    let inputMean = ${_.getByOffset("cOffset")};
    let inputVar = ${$.getByOffset("cOffset")};
    let x = ${f.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${E.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${a}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d?[{type:12,data:u},...Y(s)]:[{type:12,data:u}]})}},vc=e=>he(e),Hm=(e,t)=>{let{inputs:n,outputCount:i}=e,r=vc({...t,outputCount:i});if(xe.webgpu.validateInputContent&&bc(n,r),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute($c(n,r))}}),xc,Ec,Km,Ex=L(()=>{"use strict";ie(),re(),xc=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Ec=e=>{let t=e[0].dims,n=e[0].dims[2],i=O.size(t)/4,r=e[0].dataType,s=D("input",r,t,4),a=D("bias",r,[n],4),o=D("residual",r,t,4),u=V("output",r,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:d=>`
  const channels = ${n}u / 4;
  ${d.declareVariables(s,a,o,u)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${s.getByOffset("global_idx")}
      + ${a.getByOffset("global_idx % channels")} + ${o.getByOffset("global_idx")};
    ${u.setByOffset("global_idx","value")}
  }`}},Km=e=>{xc(e.inputs),e.compute(Ec(e.inputs))}}),Sc,pe,Zm,Ym,Jm,Xm,Qm,eg,tg,ng,ig,kc,rg,sg,ag,og,qn,ug,Gi,lg,dg,cg,pg,fg,hg,mg,gg,yg,_g,wg,bg,$g,vg,xg,Eg,Sg,_s,kg,wa,ba,Tg,Ig,Ag,Tc,Ic,Cg,uo=L(()=>{"use strict";te(),ie(),ke(),re(),Sc=(e,t,n,i,r,s,a)=>{let o=Math.ceil(t/4),u="";typeof r=="string"?u=`${r}(a)`:u=r("a");let d=D("inputData",n,[o],4),p=V("outputData",i,[o],4),f=[{name:"vec_size",type:"u32"}];return a&&f.push(...a),`
      ${e.registerUniforms(f).declareVariables(d,p)}

  ${s??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${p.setByOffset("global_idx",u)}
  }`},pe=(e,t,n,i,r,s=e.dataType,a,o)=>{let u=[{type:12,data:Math.ceil(O.size(e.dims)/4)}];return a&&u.push(...a),{name:t,shaderCache:{hint:r,inputDependencies:["type"]},getShaderSource:d=>Sc(d,O.size(e.dims),e.dataType,s,n,i,o),getRunData:d=>({outputs:[{dims:e.dims,dataType:s}],dispatchGroup:{x:Math.ceil(O.size(d[0].dims)/64/4)},programUniforms:u})}},Zm=e=>{e.compute(pe(e.inputs[0],"Abs","abs"))},Ym=e=>{e.compute(pe(e.inputs[0],"Acos","acos"))},Jm=e=>{e.compute(pe(e.inputs[0],"Acosh","acosh"))},Xm=e=>{e.compute(pe(e.inputs[0],"Asin","asin"))},Qm=e=>{e.compute(pe(e.inputs[0],"Asinh","asinh"))},eg=e=>{e.compute(pe(e.inputs[0],"Atan","atan"))},tg=e=>{e.compute(pe(e.inputs[0],"Atanh","atanh"))},ng=e=>he(e),ig=(e,t)=>{let n;switch(t.to){case 10:n="vec4<f16>";break;case 1:n="vec4<f32>";break;case 12:n="vec4<u32>";break;case 6:n="vec4<i32>";break;case 9:n="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(pe(e.inputs[0],"Cast",n,void 0,t.cacheKey,t.to))},kc=e=>{let t,n,i=e.length>=2&&e[1].data!==0,r=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,n=r?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,n=r?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return he({min:t,max:n})},rg=(e,t)=>{let n=t||kc(e.inputs),i=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Clip",r=>`clamp(${r}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},sg=e=>{e.compute(pe(e.inputs[0],"Ceil","ceil"))},ag=e=>{e.compute(pe(e.inputs[0],"Cos","cos"))},og=e=>{e.compute(pe(e.inputs[0],"Cosh","cosh"))},qn=e=>he(e),ug=(e,t)=>{let n=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Gi=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,lg=e=>{let t=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Erf",n=>`erf_vf32(${n})`,Gi(t)))},dg=e=>{e.compute(pe(e.inputs[0],"Exp","exp"))},cg=e=>{e.compute(pe(e.inputs[0],"Floor","floor"))},pg=e=>{let t=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Gelu",n=>`0.5 * ${n} * (1.0 + erf_vf32(${n} * 0.7071067811865475))`,Gi(t)))},fg=(e,t)=>{let n=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},hg=e=>{e.compute(pe(e.inputs[0],"Not",t=>`!${t}`))},mg=e=>{e.compute(pe(e.inputs[0],"Neg",t=>`-${t}`))},gg=e=>{e.compute(pe(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},yg=e=>{let t=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"Relu",n=>`select(vec4<${t}>(0.0), ${n}, ${n} > vec4<${t}>(0.0))`))},_g=e=>{e.compute(pe(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},wg=e=>he(e),bg=(e,t)=>{let n=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"HardSigmoid",i=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${i} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},$g=e=>{let t=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"HardSwish",n=>`${n} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${n} + vec4<${t}>(0.5)))`))},vg=e=>{e.compute(pe(e.inputs[0],"Sin","sin"))},xg=e=>{e.compute(pe(e.inputs[0],"Sinh","sinh"))},Eg=e=>{e.compute(pe(e.inputs[0],"Sqrt","sqrt"))},Sg=e=>{e.compute(pe(e.inputs[0],"Tan","tan"))},_s=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,kg=e=>{e.compute(pe(e.inputs[0],"Tanh",_s))},wa=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${_s("v")};
}
`,ba=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Tg=e=>{let t=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"FastGelu",ba,wa(t),void 0,e.inputs[0].dataType))},Ig=(e,t)=>{let n=Ce(e.inputs[0].dataType);return e.compute(pe(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${n}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},Ag=e=>{e.compute(pe(e.inputs[0],"Log","log"))},Tc=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Ic=e=>`quick_gelu_impl(${e})`,Cg=(e,t)=>{let n=Ce(e.inputs[0].dataType);e.compute(pe(e.inputs[0],"QuickGelu",Ic,Tc(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Ac,Cc,zg,Sx=L(()=>{"use strict";ie(),re(),uo(),Ac=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Cc=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let n=D("input",e[0].dataType,e[0].dims,4),i=D("bias",e[0].dataType,[e[0].dims[2]],4),r=V("output",e[0].dataType,t,4),s=O.size(t)/4,a=ze(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)}}),getShaderSource:o=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${o.declareVariables(n,i,r)}

  ${Gi(a)}

  ${o.mainStart()}
    ${o.guardAgainstOutOfBoundsWorkgroupSizes(s)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${r.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},zg=e=>{Ac(e.inputs),e.compute(Cc(e.inputs))}}),zc,Oc,tt,Og,Pg,Rg,Ng,Dg,Mg,Bg,Lg,Ug,Fg,kx=L(()=>{"use strict";te(),ie(),re(),zc=(e,t,n,i,r,s,a,o,u,d,p,f)=>{let h,g;typeof o=="string"?h=g=(b,S)=>`${o}((${b}),(${S}))`:typeof o=="function"?h=g=o:(h=o.scalar,g=o.vector);let _=V("outputData",p,i.length,4),$=D("aData",u,t.length,4),E=D("bData",d,n.length,4),w;if(r)if(s){let b=O.size(t)===1,S=O.size(n)===1,k=t.length>0&&t[t.length-1]%4===0,I=n.length>0&&n[n.length-1]%4===0;b||S?w=_.setByOffset("global_idx",g(b?`${$.type.value}(${$.getByOffset("0")}.x)`:$.getByOffset("global_idx"),S?`${E.type.value}(${E.getByOffset("0")}.x)`:E.getByOffset("global_idx"))):w=`
            let outputIndices = ${_.offsetToIndices("global_idx * 4u")};
            let offsetA = ${$.broadcastedIndicesToOffset("outputIndices",_)};
            let offsetB = ${E.broadcastedIndicesToOffset("outputIndices",_)};
            ${_.setByOffset("global_idx",g(a||k?$.getByOffset("offsetA / 4u"):`${$.type.value}(${$.getByOffset("offsetA / 4u")}[offsetA % 4u])`,a||I?E.getByOffset("offsetB / 4u"):`${E.type.value}(${E.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else w=_.setByOffset("global_idx",g($.getByOffset("global_idx"),E.getByOffset("global_idx")));else{if(!s)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let b=(S,k,I="")=>{let A=`aData[indexA${k}][componentA${k}]`,z=`bData[indexB${k}][componentB${k}]`;return`
            let outputIndices${k} = ${_.offsetToIndices(`global_idx * 4u + ${k}u`)};
            let offsetA${k} = ${$.broadcastedIndicesToOffset(`outputIndices${k}`,_)};
            let offsetB${k} = ${E.broadcastedIndicesToOffset(`outputIndices${k}`,_)};
            let indexA${k} = offsetA${k} / 4u;
            let indexB${k} = offsetB${k} / 4u;
            let componentA${k} = offsetA${k} % 4u;
            let componentB${k} = offsetB${k} % 4u;
            ${S}[${k}] = ${I}(${h(A,z)});
          `};p===9?w=`
            var data = vec4<u32>(0);
            ${b("data",0,"u32")}
            ${b("data",1,"u32")}
            ${b("data",2,"u32")}
            ${b("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:w=`
            ${b("outputData[global_idx]",0)}
            ${b("outputData[global_idx]",1)}
            ${b("outputData[global_idx]",2)}
            ${b("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables($,E,_)}

        ${f??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${w}
      }`},Oc=(e,t,n,i,r,s,a=n.dataType)=>{let o=n.dims.map(Number),u=i.dims.map(Number),d=!O.areEqual(o,u),p=o,f=O.size(o),h=!1,g=!1,_=[d];if(d){let $=bn.calcShape(o,u,!1);if(!$)throw new Error("Can't perform binary op on the given tensors");p=$.slice(),f=O.size(p);let E=O.size(o)===1,w=O.size(u)===1,b=o.length>0&&o[o.length-1]%4===0,S=u.length>0&&u[u.length-1]%4===0;_.push(E),_.push(w),_.push(b),_.push(S);let k=1;for(let I=1;I<p.length;I++){let A=o[o.length-I],z=u[u.length-I];if(A===z)k*=A;else break}k%4===0?(g=!0,h=!0):(E||w||b||S)&&(h=!0)}else h=!0;return _.push(h),{name:e,shaderCache:{hint:t+_.map($=>$.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:$=>zc($,o,u,p,h,d,g,r,n.dataType,i.dataType,a,s),getRunData:()=>({outputs:[{dims:p,dataType:a}],dispatchGroup:{x:Math.ceil(f/64/4)},programUniforms:[{type:12,data:Math.ceil(O.size(p)/4)},...Y(o,u,p)]})}},tt=(e,t,n,i,r,s)=>{e.compute(Oc(t,r??"",e.inputs[0],e.inputs[1],n,i,s))},Og=e=>{tt(e,"Add",(t,n)=>`${t}+${n}`)},Pg=e=>{tt(e,"Div",(t,n)=>`${t}/${n}`)},Rg=e=>{tt(e,"Equal",{scalar:(t,n)=>`u32(${t}==${n})`,vector:(t,n)=>`vec4<u32>(${t}==${n})`},void 0,void 0,9)},Ng=e=>{tt(e,"Mul",(t,n)=>`${t}*${n}`)},Dg=e=>{let t=D("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;tt(e,"Pow",{scalar:(n,i)=>`pow_custom(${n},${i})`,vector:(n,i)=>`pow_vector_custom(${n},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Mg=e=>{tt(e,"Sub",(t,n)=>`${t}-${n}`)},Bg=e=>{tt(e,"Greater",{scalar:(t,n)=>`u32(${t}>${n})`,vector:(t,n)=>`vec4<u32>(${t}>${n})`},void 0,void 0,9)},Lg=e=>{tt(e,"Less",{scalar:(t,n)=>`u32(${t}<${n})`,vector:(t,n)=>`vec4<u32>(${t}<${n})`},void 0,void 0,9)},Ug=e=>{tt(e,"GreaterOrEqual",{scalar:(t,n)=>`u32(${t}>=${n})`,vector:(t,n)=>`vec4<u32>(${t}>=${n})`},void 0,void 0,9)},Fg=e=>{tt(e,"LessOrEqual",{scalar:(t,n)=>`u32(${t}<=${n})`,vector:(t,n)=>`vec4<u32>(${t}<=${n})`},void 0,void 0,9)}}),Pc,Rc,Wg,jg,Tx=L(()=>{"use strict";te(),ie(),ke(),re(),Pc=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let n=0,i=e[n],r=i.dataType,s=i.dims.length;e.forEach((a,o)=>{if(o!==n){if(a.dataType!==r)throw new Error("input tensors should be one type");if(a.dims.length!==s)throw new Error("input tensors should have the same shape");a.dims.forEach((u,d)=>{if(d!==t&&u!==i.dims[d])throw new Error("non concat dimensions must match")})}})},Rc=(e,t,n,i,r=0)=>{let s=e.reduce((w,b)=>w+O.size(b.dims),0),a=new Array(e.length),o=new Array(e.length),u=new Array(e.length),d=0,p=r,f=[],h=[],g=[{type:12,data:s}];for(let w=0;w<e.length;++w)a[w]=d,o[w]=p,d+=O.size(e[w].dims),p+=e[w].dims[t],h.push(e[w].dims.length),u[w]=D(`input${w}`,i,h[w]),f.push("rank"),g.push({type:12,data:a[w]}),g.push({type:12,data:o[w]});for(let w=0;w<e.length;++w)g.push(...Y(e[w].dims));g.push(...Y(n));let _=V("output",i,n.length),$=u.map((w,b)=>{let S=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${b}`};
        var outputIndices = ${w.offsetToIndices("inputOffset")};
        ${_.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${b};
        ${_.setByIndices("outputIndices",w.getByOffset("inputOffset"))}`;return e.length===1?S:b===0?`if (inputIndex == 0u) {${S}}`:b===e.length-1?`else {${S}}`:`else if (inputIndex == ${b}u) {${S}}`}).join(`
`),E=w=>`

  ${(()=>{w.registerUniform("outputSize","u32");for(let b=0;b<e.length;b++)w.registerUniform(`inputOffset${b}`,"u32"),w.registerUniform(`outputAxisOffset${b}`,"u32");return w.declareVariables(...u,_)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${u.slice(1).map((b,S)=>`if (global_idx < uniforms.inputOffset${S+1}) {
      return ${S}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    let inputIndex = calculateInputIndex(global_idx);
    ${$}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:n,dataType:i}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:g}),getShaderSource:E}},Wg=(e,t)=>{let n=e.inputs,i=n[0].dims,r=O.normalizeAxis(t.axis,i.length);Pc(n,r);let s=i.slice();s[r]=n.reduce((d,p)=>d+(p.dims.length>r?p.dims[r]:0),0);let a=n.filter(d=>O.size(d.dims)>0);if(a.length===0){e.output(0,s);return}let o=e.deviceLimits.maxStorageBuffersPerShaderStage-1,u=0;for(let d=0;d<a.length;d+=o){let p=a.slice(d,d+o);e.compute(Rc(p,r,s,n[0].dataType,u),{inputs:p,outputs:[0]}),u+=p.reduce((f,h)=>f+h.dims[r],0)}},jg=e=>he({axis:e.axis})}),rn,sn,an,lo,un=L(()=>{"use strict";te(),ie(),rn=(e,t,n="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},sn=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},an=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},lo=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[n,i]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:n,beta:i}}else if(t==="Clip"){let[n,i]=(e==null?void 0:e.activation_params)||[hm,mm];return{activation:t,clipMax:i,clipMin:n}}else if(t==="LeakyRelu"){let[n]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:n}}return{activation:t}}}),Re,Gg,co=L(()=>{"use strict";Re=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Gg=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),qg,Ix=L(()=>{"use strict";qg=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Hn,po,fo=L(()=>{"use strict";te(),ie(),re(),un(),Hn=(e,t,n,i,r)=>{let s=i-n;return`
      ${Array.from({length:n}).map((a,o)=>`
      if (${Z(t.shape,o,t.rank)} != 1) {
        ${t.indicesSet(e,o,Z(r,o+s,i))}
      } else {
        ${t.indicesSet(e,o,0)}
      }`).join("")}
`},po=(e,t,n,i,r=!1,s)=>{let a=e[0].dims,o=e[1].dims,u=a[a.length-2],d=o[o.length-1],p=a[a.length-1],f=Se(d),h=Se(p),g=Se(u),_=O.size(n)/f/g,$=e.length>2,E=i?i.slice(0,-2):n.slice(0,-2),w=[O.size(E),u,d],b=[{type:12,data:_},{type:12,data:u},{type:12,data:d},{type:12,data:p}];sn(t,b),b.push(...Y(E,a,o)),$&&b.push(...Y(e[2].dims)),b.push(...Y(w));let S=k=>{let I=so("batch_dims",e[0].dataType,E.length),A=D("a",e[0].dataType,a.length,h),z=D("b",e[1].dataType,o.length,f),x=V("output",e[0].dataType,w.length,f),M=ze(x.type.tensor),B=rn(t,x.type.value,M),W=[A,z],j="";if($){let H=r?f:1;W.push(D("bias",e[2].dataType,e[2].dims.length,H)),j=`${r?`value += bias[col / ${H}];`:`value += ${x.type.value}(bias[row + i]);`}`}let q=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];an(t,q);let P=()=>{let H=`var a_data: ${A.type.value};`;for(let X=0;X<h;X++)H+=`
              let b_data${X} = b[(b_offset + (k + ${X}) * uniforms.N + col) / ${f}];`;for(let X=0;X<g;X++){H+=`a_data = a[(a_offset + (row + ${X}) * uniforms.K + k) / ${h}];`;for(let ee=0;ee<h;ee++)H+=`
            values[${X}] = fma(${z.type.value}(a_data${h===1?"":`[${ee}]`}), b_data${ee}, values[${X}]);
`}return H};return`
  ${k.registerUniforms(q).registerInternalVariables(I).declareVariables(...W,x)}
  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${f})) * ${f};
    var index1 = global_idx / (uniforms.N / ${f});
    let stride1 = uniforms.M / ${g};
    let row = (index1 % stride1) * ${g};
    let batch = index1 / stride1;

    ${n.length===2?"":`let batch_indices = ${I.offsetToIndices("batch")};`}

    var a_indices: ${A.type.indices};
    ${Hn("a_indices",A,A.rank-2,I.rank,"batch_indices")}
    ${A.indicesSet("a_indices",A.rank-2,0)}
    ${A.indicesSet("a_indices",A.rank-1,0)}
    let a_offset = ${A.indicesToOffset("a_indices")};

    var b_indices: ${z.type.indices};
    ${Hn("b_indices",z,z.rank-2,I.rank,"batch_indices")}
    ${z.indicesSet("b_indices",z.rank-2,0)}
    ${z.indicesSet("b_indices",z.rank-1,0)}
    let b_offset = ${z.indicesToOffset("b_indices")};
    var values: array<${x.type.value}, ${g}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${h}) {
      ${P()}
    }
    for (var i = 0u; i < ${g}u; i++) {
      var value = values[i];
      ${j}
      ${B}
      let cur_indices = ${x.type.indices}(batch, row + i, col);
      let offset = ${x.indicesToOffset("cur_indices")};
      ${x.setByOffset(`offset / ${f}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${f};${h};${g};${r}`,inputDependencies:$?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:s?s(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:b}),getShaderSource:S}}}),Nc,Dc,$a,ws,Mc,va,Bc,tr,ho=L(()=>{"use strict";te(),ie(),re(),un(),fo(),co(),Nc=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Dc=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,$a=(e,t,n="f32",i,r=!1,s=32,a=!1,o=32)=>{let u=t[1]*e[1],d=t[0]*e[0],p=r?u:s,f=r?s:u,h=p/t[0],g=s/t[1];if(!((r&&h===4&&e[1]===4||!r&&(h===3||h===4))&&p%t[0]===0&&s%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${r} is true, innerElementSize ${h} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${h} must be 3 or 4.
  tileAWidth ${p} must be divisible by workgroupSize[0]${t[0]}. tileInner ${s} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${h}<${n}>, ${p/h}>, ${f}>;
var<workgroup> mm_Bsub: array<array<vec4<${n}>, ${d/e[0]}>, ${s}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${h};
const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${a?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${u};

  let num_tiles = ${a?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${a?`i32(globalId.z) * ${o}`:"0"};

  var acc: array<vec4<${n}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${g};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Nc(r,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${g}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${h===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Dc(r,h)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},ws=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Mc=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",va=(e,t,n="f32",i,r=!1,s=32,a=!1,o=32,u=!1)=>{let d=e[1]*t[1],p=e[0]*t[0],f=r?d:s,h=r?s:d;if(!(h%t[1]===0&&f%t[0]===0&&s%t[1]===0))throw new Error(`tileAHight ${h} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}, tileInner ${s} must be divisible by workgroupSize[1]${t[1]}`);let g=h/t[1],_=f/t[0],$=s/t[1],E=u?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${p};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${h}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          ${ws(r,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${s}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${p}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${n}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${r?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${g};
let tileColA = i32(localId.x) * ${_};
let tileRowB = i32(localId.y) * ${$};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${g}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${_}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${ws(r,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${$}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${n}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Mc(r)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${n}, ${f}>, ${h}>;
  var<workgroup> mm_Bsub : array<array<${n}, ${p}>, ${s}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${s};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${a?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${a?`${Math.ceil(o/s)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${a?`i32(globalId.z) * ${o}`:"0"};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${E}
  }
`},Bc=(e,t,n,i,r=!1)=>{let[s,a,o,u]=i,d=ze(i[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${Re(e,d)} {
      var value = ${Re(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${a.type.indices};
        ${Hn("aIndices",a,a.rank-2,s.rank,"batchIndices")}
        ${a.indicesSet("aIndices",a.rank-2,"u32(row)")}
        ${a.indicesSet("aIndices",a.rank-1,"u32(colIn)")}
        value = ${a.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${s.type.indices}) -> ${Re(e,d)} {
      var value = ${Re(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${o.type.indices};
        ${Hn("bIndices",o,o.rank-2,s.rank,"batchIndices")}
        ${o.indicesSet("bIndices",o.rank-2,"u32(row)")}
        ${o.indicesSet("bIndices",o.rank-1,"u32(colIn)")}
        value = ${o.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Re(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${r?"bias[colIn]":`${Re(e,d)}(bias[row])`};`:""}
        ${n}
        ${u.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},tr=(e,t,n,i,r=!1,s)=>{let a=e[0].dims,o=e[1].dims,u=a.slice(0,-2),d=o.slice(0,-2),p=i?i.slice(0,-2):n.slice(0,-2),f=O.size(p),h=a[a.length-2],g=a[a.length-1],_=o[o.length-1],$=g%4===0&&_%4===0,E=h<=8?[4,1,1]:[4,4,1],w=[8,8,1],b=[Math.ceil(_/w[0]/E[0]),Math.ceil(h/w[1]/E[1]),Math.ceil(f/w[2]/E[2])],S=$?4:1,k=[...u,h,g/S],I=k.length,A=[...d,g,_/S],z=A.length,x=[f,h,_/S],M=[{type:6,data:h},{type:6,data:_},{type:6,data:g}];sn(t,M),M.push(...Y(p,k,A));let B=["rank","rank"],W=e.length>2;W&&(M.push(...Y(e[2].dims)),B.push("rank")),M.push(...Y(x));let j=q=>{let P=p.length,H=so("batchDims",e[0].dataType,P,1),X=ze(e[0].dataType),ee=D("a",e[0].dataType,I,S),ne=D("b",e[1].dataType,z,S),Q=V("result",e[0].dataType,x.length,S),_e=[ee,ne];if(W){let we=r?S:1;_e.push(D("bias",e[2].dataType,e[2].dims.length,we))}let R=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];an(t,R);let K=ze(Q.type.tensor),J=rn(t,Q.type.value,K),U=Bc(S,W,J,[H,ee,ne,Q],r);return`
  ${q.registerUniforms(R).registerInternalVariables(H).declareVariables(..._e,Q)}
  ${U}
  ${$?$a(E,w,X,H):va(E,w,X,H)}
                   `};return{name:"MatMul",shaderCache:{hint:`${E};${t.activation};${$};${r}`,inputDependencies:B},getRunData:()=>({outputs:[{dims:s?s(n):n,dataType:e[0].dataType}],dispatchGroup:{x:b[0],y:b[1],z:b[2]},programUniforms:M}),getShaderSource:j}}}),Lc,Vg,Ax=L(()=>{"use strict";te(),wt(),re(),un(),co(),Ix(),ho(),Lc=(e,t,n,i,r=!1,s,a=4,o=4,u=4,d="f32")=>{let p=M=>{switch(M){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${M} is not supported.`)}},f=M=>{switch(M){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${M} is not supported.`)}},h=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,g=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,_=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",$=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",E=e?"row":"col",w=e?"col":"row",b=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${E} / outWidth;
    let outCol = ${E} % outWidth;

    let WRow = ${w} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${w} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${w} % inChannels;
    var resData = ${Re(a,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${_} && xCol >= 0 && xCol < ${$}) {
      ${h}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${p(a)}
    }
    return resData;`,S=e?t&&i?`
    let col = colIn * ${a};
    ${b}`:`
    let col = colIn * ${a};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${b}
    }
    return ${Re(a,d)}(0.0);`:i&&n?`
    let col = colIn * ${a};
    ${b}`:`
    let col = colIn * ${a};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${b}
    }
    return ${Re(a,d)}(0.0);`,k=e?i&&n?f(o):`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${f(o)}
    }
    return ${Re(o,d)}(0.0);`:`
    let col = colIn * ${o};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${f(o)}
    }
    return ${Re(o,d)}(0.0);`,I=Re(u,d),A=Re(e?a:o,d),z=Re(e?o:a,d),x=rn(s,I,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${A} {
      ${e?S:k}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${z} {
      ${e?k:S}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${I}) {
      let col = colIn * ${u};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${g}
      ${Gg(r)}
      ${x}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},Vg=(e,t,n,i,r,s,a,o,u)=>{let d=t.format==="NHWC",p=d?e[0].dims[3]:e[0].dims[1],f=n[0],h=d?n[2]:n[3],g=d?n[1]:n[2],_=d?n[3]:n[1],$=d&&(p%4===0||p%3===0)&&_%4===0,E=d?_:h*g,w=d?h*g:_,b=[8,8,1],S=i<=8?[4,1,1]:[4,4,1],k=[Math.ceil(E/b[0]/S[0]),Math.ceil(w/b[1]/S[1]),Math.ceil(f/b[2]/S[2])];de("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${k}`);let I=$?d&&p%4!==0?3:4:1,A=b[1]*S[1],z=b[0]*S[0],x=Math.max(b[0]*I,b[1]),M=i%A===0,B=r%z===0,W=s%x===0,j=$?[I,4,4]:[1,1,1],q=[{type:6,data:i},{type:6,data:r},{type:6,data:s},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];sn(t,q),q.push(...Y(e[0].dims,e[1].dims));let P=["rank","rank"];a&&(q.push(...Y(e[2].dims)),P.push("rank")),q.push(...Y(n));let H=X=>{let ee=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];an(t,ee);let ne=$?4:1,Q=ze(e[0].dataType),_e=`
      fn setOutputAtIndex(flatIndex : i32, value : ${$?`vec4<${Q}>`:Q}) {
        result[flatIndex] = ${$?`vec4<${Q}>`:Q}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${$?`vec4<${Q}>`:Q}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${$?"/ 4":""}, value);
      }`,R=D("x",e[0].dataType,e[0].dims.length,I===3?1:I),K=D("w",e[1].dataType,e[1].dims.length,ne),J=[R,K],U=V("result",e[0].dataType,n.length,ne);if(a){let we=D("bias",e[2].dataType,e[2].dims.length,ne);J.push(we),_e+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${$?`vec4<${Q}>`:Q} {
          return bias[coords.${d?"w":"y"}${$?"/ 4":""}];
        }`}return`
        ${qg("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${X.registerUniforms(ee).declareVariables(...J,U)}
        ${_e}
        ${Lc(d,M,B,W,a,t,j[0],j[1],j[2],Q)}
        ${$?$a(S,b,Q,void 0,!d,x):va(S,b,Q,void 0,!d,x,!1,void 0,o)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${I};${$};${M};${B};${W};${A};${z};${x}`,inputDependencies:P},getRunData:()=>({outputs:[{dims:u?u(n):n,dataType:e[0].dataType}],dispatchGroup:{x:k[0],y:k[1],z:k[2]},programUniforms:q}),getShaderSource:H}}}),Uc,bs,On,Fc,$s,Wc,Hg,Kg,Cx=L(()=>{"use strict";te(),wt(),ie(),re(),un(),co(),Uc=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},bs=e=>typeof e=="number"?[e,e,e]:e,On=(e,t)=>t<=1?e:e+(e-1)*(t-1),Fc=(e,t,n,i=1)=>{let r=On(t,i);return Math.floor((e[0]*(n-1)-n+r)/2)},$s=(e,t,n,i,r)=>{r==null&&(r=Fc(e,t[0],i[0]));let s=[0,0,0,n];for(let a=0;a<3;a++)e[a]+2*r>=t[a]&&(s[a]=Math.trunc((e[a]-t[a]+2*r)/i[a]+1));return s},Wc=(e,t,n,i,r,s,a,o,u,d)=>{let p,f,h,g;if(e==="VALID"&&(e=0),typeof e=="number"){p={top:e,bottom:e,left:e,right:e,front:e,back:e};let _=$s([t,n,i,1],[o,u,d],1,[r,s,a],e);f=_[0],h=_[1],g=_[2]}else if(Array.isArray(e)){if(!e.every(($,E,w)=>$===w[0]))throw Error(`Unsupported padding parameter: ${e}`);p={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let _=$s([t,n,i,1],[o,u,d],1,[r,s,a],e[0]);f=_[0],h=_[1],g=_[2]}else if(e==="SAME_UPPER"){f=Math.ceil(t/r),h=Math.ceil(n/s),g=Math.ceil(i/a);let _=(f-1)*r+o-t,$=(h-1)*s+u-n,E=(g-1)*a+d-i,w=Math.floor(_/2),b=_-w,S=Math.floor($/2),k=$-S,I=Math.floor(E/2),A=E-I;p={top:S,bottom:k,left:I,right:A,front:w,back:b}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:p,outDepth:f,outHeight:h,outWidth:g}},Hg=(e,t,n,i,r,s=!1,a="channelsLast")=>{let o,u,d,p,f;if(a==="channelsLast")[o,u,d,p,f]=e;else if(a==="channelsFirst")[o,f,u,d,p]=e;else throw new Error(`Unknown dataFormat ${a}`);let[h,,g,_,$]=t,[E,w,b]=bs(n),[S,k,I]=bs(i),A=On(g,S),z=On(_,k),x=On($,I),{padInfo:M,outDepth:B,outHeight:W,outWidth:j}=Wc(r,u,d,p,E,w,b,A,z,x),q=s?h*f:h,P=[0,0,0,0,0];return a==="channelsFirst"?P=[o,q,B,W,j]:a==="channelsLast"&&(P=[o,B,W,j,q]),{batchSize:o,dataFormat:a,inDepth:u,inHeight:d,inWidth:p,inChannels:f,outDepth:B,outHeight:W,outWidth:j,outChannels:q,padInfo:M,strideDepth:E,strideHeight:w,strideWidth:b,filterDepth:g,filterHeight:_,filterWidth:$,effectiveFilterDepth:A,effectiveFilterHeight:z,effectiveFilterWidth:x,dilationDepth:S,dilationHeight:k,dilationWidth:I,inShape:e,outShape:P,filterShape:t}},Kg=(e,t,n,i,r,s)=>{let a=s==="channelsLast",o=a?e[0].dims[3]:e[0].dims[1],u=!1,d=[64,1,1],p={x:n.map((b,S)=>S)},f=[Math.ceil(Uc(p.x.map(b=>n[b]))/d[0]),1,1];de("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${f}`);let h=u?a&&o%4!==0?3:4:1,g=O.size(n),_=[{type:12,data:g},{type:12,data:i},{type:12,data:r},{type:12,data:t.strides},{type:12,data:t.dilations}];sn(t,_),_.push(...Y(e[0].dims,e[1].dims));let $=["rank","rank"],E=e.length===3;E&&(_.push(...Y(e[2].dims)),$.push("rank")),_.push(...Y(n));let w=b=>{let S=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:r.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];an(t,S);let k=u?4:1,I=ze(e[0].dataType),A=D("x",e[0].dataType,e[0].dims.length,h===3?1:h),z=D("W",e[1].dataType,e[1].dims.length,k),x=[A,z],M=V("result",e[0].dataType,n.length,k),B="";if(E){let q=D("bias",e[2].dataType,e[2].dims.length,k);x.push(q),B+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${u?`vec4<${I}>`:I} {
          return bias[${a?Z("coords",4,5):Z("coords",1,5)}${u?"/ 4":""}];
        }`}let W=Re(h,I),j=rn(t,W,I);return`
            ${B}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${I} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${A.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${I} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${z.getByIndices("aIndices")};
            }
          ${b.registerUniforms(S).declareVariables(...x,M)}
          ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${M.offsetToIndices("global_idx")};
              let batch = ${Z("coords",0,A.rank)};
              let d2 = ${a?Z("coords",A.rank-1,A.rank):Z("coords",1,A.rank)};
              let xFRCCorner = vec3<u32>(${a?Z("coords",1,A.rank):Z("coords",2,A.rank)},
              ${a?Z("coords",2,A.rank):Z("coords",3,A.rank)},
              ${a?Z("coords",3,A.rank):Z("coords",4,A.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${a?Z("uniforms.x_shape",1,A.rank):Z("uniforms.x_shape",2,A.rank)};
              let xShapeZ = ${a?Z("uniforms.x_shape",2,A.rank):Z("uniforms.x_shape",3,A.rank)};
              let xShapeW = ${a?Z("uniforms.x_shape",3,A.rank):Z("uniforms.x_shape",4,A.rank)};
              let xShapeU = ${a?Z("uniforms.x_shape",4,A.rank):Z("uniforms.x_shape",1,A.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${I}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${a?`let xValues = vec4<${I}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${I}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${I}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${a?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${a?`let xValues = vec2<${I}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${I}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${I}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${a?`let xValues = vec3<${I}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${I}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${I}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${E?"value = value + getBiasByOutputCoords(coords)":""};
              ${j}
              result[global_idx] = ${I}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${a};${h};${E}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:f[0],y:f[1],z:f[2]},programUniforms:_}),getShaderSource:w}}}),Zg,Yg,zx=L(()=>{"use strict";te(),ie(),re(),un(),Zg=(e,t,n,i)=>{let r=e.length>2,s=r?"value += b[output_channel];":"",a=e[0].dims,o=e[1].dims,u=t.format==="NHWC",d=u?n[3]:n[1],p=d/t.group,f=u&&p>=4?Se(d):1,h=O.size(n)/f,g=[{type:12,data:h},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:p}];sn(t,g),g.push(...Y(a,[o[0],o[1],o[2],o[3]/f]));let _=r?["rank","rank","rank"]:["rank","rank"];g.push(...Y([n[0],n[1],n[2],n[3]/f]));let $=E=>{let w=V("output",e[0].dataType,n.length,f),b=ze(w.type.tensor),S=rn(t,w.type.value,b),k=D("x",e[0].dataType,a.length),I=D("w",e[1].dataType,o.length,f),A=[k,I];r&&A.push(D("b",e[2].dataType,e[2].dims,f));let z=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];an(t,z);let x=u?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${k.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${I.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${k.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${I.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${E.registerUniforms(z).declareVariables(...A,w)}

  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${w.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${u?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${u?1:2}], outputIndices[${u?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${f} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${u?2:1}];

    var value: ${w.type.value} = ${w.type.value}(0);
    ${x}
    ${s}
    ${S}
    ${w.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${f}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:i?i(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:g}),getShaderSource:$}},Yg=(e,t,n,i)=>{let r=e.length>2,s=Se(n[3]),a=Se(n[2]),o=O.size(n)/s/a,u=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/s],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/s],p=[n[0],n[1],n[2],n[3]/s],f=[{type:12,data:o},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];sn(t,f),f.push(...Y(u,d,p));let h=(a-1)*t.strides[1]+d[1],g=_=>{let $=V("output",e[0].dataType,p.length,s),E=ze($.type.tensor),w=rn(t,$.type.value,E),b=D("x",e[0].dataType,u.length,s),S=D("w",e[1].dataType,d.length,s),k=[b,S];r&&k.push(D("b",e[2].dataType,e[2].dims,s));let I=r?"value += b[output_channel];":"",A=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return an(t,A),`
  ${_.registerUniforms(A).declareVariables(...k,$)}
  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${a}u;
    let col = (index1 % width1) * ${a}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${b.type.value}, ${h}>;
    var values: array<${$.type.value}, ${a}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${h}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${b.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${b.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${S.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${a}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${a}u; i++) {
      var value = values[i];
      ${I}
      ${w}
      ${$.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${s};${a};${h};${d[0]};${d[1]}`,inputDependencies:r?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:f}),getShaderSource:g}}}),jc,Ci,Gc,zi,xa,vs,qc,Vc,Ea,Ox=L(()=>{"use strict";ie(),Ax(),Cx(),ho(),zx(),un(),fo(),Nt(),jc=(e,t,n,i,r,s)=>{let a=e[0],o=e.slice(s?1:2,s?3:4),u=o.length,d=t[0],p=t.slice(2).map((h,g)=>h+(h-1)*(n[g]-1)),f=o.map((h,g)=>h+i[g]+i[g+u]).map((h,g)=>Math.floor((h-p[g]+r[g])/r[g]));return f.splice(0,0,a),f.splice(s?3:1,0,d),f},Ci=[2,3,1,0],Gc=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(n!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let r=e[0].dims.length-2;if(t.dilations.length!==r)throw new Error(`dilations should be ${r}D`);if(t.strides.length!==r)throw new Error(`strides should be ${r}D`);if(t.pads.length!==r*2)throw new Error(`pads should be ${r*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},zi=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let s=2;s<t[1].dims.length;++s)n[s-2]===0&&(n[s-2]=t[1].dims[s]);let i=e.pads.slice();Qi.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,i,e.format==="NHWC",e.autoPad);let r=Object.assign({},e);return Object.assign(r,{kernelShape:n,pads:i}),r},xa=e=>{let t=lo(e),n=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],r=e.dilations,s=e.group,a=e.kernel_shape,o=e.pads,u=e.strides,d=e.w_is_const();return{autoPad:i,format:n,dilations:r,group:s,kernelShape:a,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},vs=(e,t,n,i)=>{let r=n.format==="NHWC",s=jc(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,r);if(n.group!==1){let A=[t[0]];if(r){let z=e.kernelCustomData.wT??e.compute(Ge(t[1],Ci),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=z),A.push(z)}else A.push(t[1]);t.length===3&&A.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&r&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(Yg(A,n,s,i),{inputs:A}):e.compute(Zg(A,n,s,i),{inputs:A});return}let a=t.length===3,o=t[0].dims[r?1:2],u=t[0].dims[r?2:3],d=t[0].dims[r?3:1],p=t[1].dims[2],f=t[1].dims[3],h=s[r?1:2],g=s[r?2:3],_=s[r?3:1],$=r&&p===o&&f===u&&n.pads[0]===0&&n.pads[1]===0;if($||p===1&&f===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let A=s[0],z,x,M,B=[];if(r){let q=e.kernelCustomData.wT??e.compute(Ge(t[1],Ci),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=q),$){let P=o*u*d;z=t[0].reshape([1,A,P]),x=q.reshape([1,P,_]),M=[1,A,_]}else z=t[0].reshape([A,o*u,d]),x=q.reshape([1,d,_]),M=[A,h*g,_];B.push(z),B.push(x)}else z=t[0].reshape([A,d,o*u]),x=t[1].reshape([1,_,d]),M=[A,_,h*g],B.push(x),B.push(z);a&&B.push(t[2]);let W=M[2],j=B[0].dims[B[0].dims.length-1];W<8&&j<8?e.compute(po(B,n,s,M,r,i),{inputs:B}):e.compute(tr(B,n,s,M,r,i),{inputs:B});return}let E=!0,w=e.kernelCustomData.wT??e.compute(Ge(t[1],Ci),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=w);let b=[t[0],w];a&&b.push(t[2]);let S=r?h*g:_,k=r?_:h*g,I=p*f*d;e.compute(Vg(b,n,s,S,k,I,a,E,i),{inputs:b})},qc=(e,t)=>{let n=t.format==="NHWC",i=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let r=[0,t.pads[0],0,t.pads[1]],s=[1].concat(t.strides),a=[1].concat(t.dilations),o=[1].concat(t.kernelShape),u=zi({...t,pads:r,strides:s,dilations:a,kernelShape:o},i);vs(e,i,u,d=>n?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},Vc=(e,t,n)=>{let i=n.format==="NHWC"?"channelsLast":"channelsFirst",r=zi(n,t),s=n.autoPad==="NOTSET"?n.pads:n.autoPad,a=Hg(t[0].dims,t[1].dims,n.strides,n.dilations,s,!1,i);e.compute(Kg(t,r,a.outShape,[a.filterDepth,a.filterHeight,a.filterWidth],[a.padInfo.front,a.padInfo.top,a.padInfo.left],i))},Ea=(e,t)=>{if(Gc(e.inputs,t),e.inputs[0].dims.length===3)qc(e,t);else if(e.inputs[0].dims.length===5)Vc(e,e.inputs,t);else{let n=zi(t,e.inputs);vs(e,e.inputs,n)}}}),Jg,Px=L(()=>{"use strict";te(),wt(),ie(),re(),Jg=(e,t,n)=>{let i=e.length>2,r=t.outputShape,s=t.format==="NHWC",a=t.group,o=e[1].dims,u=o[2]/a,d=o[3],p=s?Se(u):1,f=s&&d===1&&u>=4,h=f?Math.floor(u/4)*4:Math.floor(u/p)*p,g=u-h,_=s?Se(d):1,$=s?d===1?p:_:1,E=O.size(r)/_,w=[Math.ceil(E/64),1,1];de("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${w}`);let b=["rank","rank"],S=[t.strides[0],t.strides[1]],k=[t.kernelShape[s?1:2],t.kernelShape[s?2:3]],I=[t.dilations[0],t.dilations[1]],A=[k[0]+(t.dilations[0]<=1?0:(t.kernelShape[s?1:2]-1)*(t.dilations[0]-1)),k[1]+(t.dilations[1]<=1?0:(t.kernelShape[s?2:3]-1)*(t.dilations[1]-1))],z=[A[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),A[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],x=[{type:12,data:E},{type:12,data:S},{type:12,data:k},{type:12,data:I},{type:12,data:A},{type:6,data:z},{type:12,data:h},{type:12,data:u},{type:12,data:d},...Y(e[0].dims,e[1].dims)];i&&(x.push(...Y(e[2].dims)),b.push("rank")),x.push(...Y(r));let M=B=>{let W=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:S.length},{name:"filter_dims",type:"u32",length:k.length},{name:"dilations",type:"u32",length:k.length},{name:"effective_filter_dims",type:"u32",length:A.length},{name:"pads",type:"i32",length:z.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],j=ze(e[0].dataType),q=s?1:2,P=s?2:3,H=s?3:1,X=D("W",e[1].dataType,e[1].dims.length,$),ee=D("Dy",e[0].dataType,e[0].dims.length,p),ne=[ee,X];i&&ne.push(D("bias",e[2].dataType,[r[H]].length,_));let Q=V("result",e[0].dataType,r.length,_),_e=()=>{let J="";if(f)p===4?J+=`
        let xValue = ${ee.getByOffset("x_offset")};
        let wValue = ${X.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:p===2?J+=`
          dotProd = dotProd + dot(vec4<${j}>(${ee.getByOffset("x_offset")}, ${ee.getByOffset("x_offset + 1u")}), vec4<${j}>(${X.getByOffset("w_offset")}, ${X.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:p===1&&(J+=`
          dotProd = dotProd + dot(vec4<${j}>(${ee.getByOffset("x_offset")}, ${ee.getByOffset("x_offset + 1u")}, ${ee.getByOffset("x_offset + 2u")}, ${ee.getByOffset("x_offset + 3u")}), vec4<${j}>(${X.getByOffset("w_offset")}, ${X.getByOffset("w_offset + 1u")}, ${X.getByOffset("w_offset + 2u")}, ${X.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(J+=`
                  let xValue = ${s?ee.getByOffset(`${ee.indicesToOffset(`${ee.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p}`):ee.get("batch","inputChannel","idyR","idyC")};
        `,p===1)J+=`
          let w_offset = ${X.indicesToOffset(`${X.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${X.getByOffset(`w_offset / ${$}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let U=0;U<p;U++)J+=`
            let wValue${U} = ${X.getByOffset(`${X.indicesToOffset(`${X.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${U}, wOutChannel)`)} / ${$}`)};
            dotProd = dotProd + xValue[${U}] * wValue${U};`;return J},R=()=>{if(g===0)return"";if(!f)throw new Error(`packInputAs4 ${f} is not true.`);let J="";if(p===1){J+="dotProd = dotProd";for(let U=0;U<g;U++)J+=`
            + ${ee.getByOffset(`x_offset + ${U}`)} * ${X.getByOffset(`w_offset + ${U}`)}`;J+=";"}else if(p===2){if(g!==2)throw new Error(`Invalid inputChannelsRemainder ${g}.`);J+=`
          let xValue = ${ee.getByOffset("x_offset")};
          let wValue = ${X.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return J},K=`
            let outputIndices = ${Q.offsetToIndices(`global_idx * ${_}`)};
            let batch = ${Q.indicesGet("outputIndices",0)};
            let d1 = ${Q.indicesGet("outputIndices",H)};
            let r = ${Q.indicesGet("outputIndices",q)};
            let c = ${Q.indicesGet("outputIndices",P)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${Q.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${j}(dyRCorner) + ${j}(wR)) / ${j}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${j}(uniforms.Dy_shape[${q}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${j}(dyCCorner) + ${j}(wC)) / ${j}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${j}(uniforms.Dy_shape[${P}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${f?`
                var x_offset = ${ee.indicesToOffset(`${ee.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${p};
                var w_offset = ${X.indicesToOffset(`${X.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${$};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${f?4:p}) {
                  ${_e()}
                  inputChannel = inputChannel + ${f?4:p};
                }
                ${R()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${i?` + bias[d1 / ${_}]`:""};
            ${Q.setByOffset("global_idx","value")};
          `;return`
    ${B.registerUniforms(W).declareVariables(...ne,Q)}
      ${B.mainStart()}
      ${B.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${K}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${p}${$}${_}${f}${g}`,inputDependencies:b},getRunData:()=>({dispatchGroup:{x:w[0],y:w[1],z:w[2]},outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],programUniforms:x}),getShaderSource:M}}}),Hc,Kc,Zc,xs,Xg,Yc,Es,Jc,Qg,Rx=L(()=>{"use strict";Px(),un(),Nt(),Hc=(e,t,n,i,r,s)=>(e-1)*t+n+(i-1)*r+1-s,Kc=(e,t,n,i,r)=>{let s=Math.floor(e/2);t==="SAME_UPPER"?(n[i]=s,n[r]=e-s):t==="SAME_LOWER"&&(n[i]=e-s,n[r]=s)},Zc=(e,t,n,i,r,s,a,o,u,d)=>{let p=e.length-2,f=d.length===0;u.length<p&&u.push(...Array(p-u.length).fill(0));let h=e[0],g=t[o?3:1]*r;for(let _=0,$=e.length-p-(o?1:0);_<p;++_,++$){let E=e[$],w=f?E*a[_]:d[_],b=Hc(E,a[_],s[_],t[$],n[_],w);Kc(b,i,s,_,_+p),f&&d.push(a[_]*(E-1)+u[_]+(t[$]-1)*n[_]+1-s[_]-s[_+p])}d.splice(0,0,h),d.splice(o?3:1,0,g)},xs=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((f,h)=>f*h,1)===0){n.length=0;for(let f=2;f<t[1].dims.length;++f)n.push(t[1].dims[f])}let i=e.format==="NHWC";n.splice(0,0,t[1].dims[0]),n.splice(i?3:1,0,t[1].dims[1]);let r=e.pads.slice(),s=e.outputShape.slice(),a=e.outputPadding.slice(),o=t[0].dims,u=e.dilations.slice();if(u.reduce((f,h)=>f+h,0)===0){let f=t[0].dims.length-2;u=new Array(f).fill(1)}let d=e.strides.slice();if(d.reduce((f,h)=>f+h,0)===0){let f=t[0].dims.length-2;d=new Array(f).fill(1)}Zc(o,n,u,e.autoPad,e.group,r,d,i,a,s);let p=Object.assign({},e);return Object.assign(p,{kernelShape:n,pads:r,outputPadding:a,outputShape:s,dilations:u,strides:d}),p},Xg=e=>{let t=lo(e),n=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],r=e.dilations,s=e.group??1,a=e.kernelShape,o=e.pads,u=e.strides,d=e.wIsConst(),p=e.outputPadding,f=e.outputShape;return{autoPad:i,format:n,dilations:r,group:s,kernelShape:a,outputPadding:p,outputShape:f,pads:o,strides:u,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Yc=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(n!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let r=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==r))throw new Error("invalid bias");let s=e[0].dims.length-2;if(t.dilations.reduce((a,o)=>a+o,0)>0&&t.dilations.length!==s)throw new Error(`dilations should be ${s}D`);if(t.strides.reduce((a,o)=>a+o,0)>0&&t.strides.length!==s)throw new Error(`strides should be ${s}D`);if(t.pads.reduce((a,o)=>a+o,0)>0&&t.pads.length!==s*2)throw new Error(`pads should be ${s*2}D`);if(t.outputPadding.length!==s&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${s}D`);if(t.kernelShape.reduce((a,o)=>a+o,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Es=(e,t,n,i)=>{let r=e.kernelCustomData.wT??e.compute(Ge(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=r);let s=[t[0],r];t.length===3&&s.push(t[2]),e.compute(Jg(s,n,i),{inputs:s})},Jc=(e,t)=>{let n=t.format==="NHWC",i=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let r=t.kernelShape;(r.length===0||r[0]===0)&&(r=[e.inputs[1].dims[2]]);let s=t.dilations;(s.length===0||s[0]===0)&&(s=[1]);let a=t.strides;(a.length===0||a[0]===0)&&(a=[1]);let o=t.pads;o.length===0&&(o=[0,0]),o=[0,o[0],0,o[1]],a=[1].concat(a),s=[1].concat(s),r=[1].concat(r);let u=t.outputPadding;u=[0].concat(u);let d=xs({...t,pads:o,strides:a,dilations:s,kernelShape:r,outputPadding:u},i);Es(e,i,d,p=>n?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},Qg=(e,t)=>{if(Yc(e.inputs,t),e.inputs[0].dims.length===3)Jc(e,t);else{let n=xs(t,e.inputs);Es(e,e.inputs,n)}}}),Xc,e0,t0,Nx=L(()=>{"use strict";te(),ie(),ke(),re(),Xc=(e,t,n,i)=>{let r=O.size(t),s=t.length,a=D("input",e,s),o=V("output",e,s),u=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),d=O.normalizeAxis(u,s),p=f=>{let h=` i32(${a.indicesGet("inputIndices","uniforms.axis")}) `,g=Z("uniforms.input_shape","uniforms.axis",s),_=i.reverse?h+(i.exclusive?" + 1":""):"0",$=i.reverse?g:h+(i.exclusive?"":" + 1");return`
                ${f.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(a,o)}
                ${f.mainStart()}
                  ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${o.offsetToIndices("global_idx")};
                  var sum = ${o.type.value}(0);
                  let first : i32 = ${_};
                  let last : i32 = ${$};
                  for (var i : i32 = first; i < last; i++) {
                    ${a.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${a.getByIndices("inputIndices")};
                  }
                  ${o.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:[{type:12,data:r},{type:12,data:d},...Y(t,t)]}),getShaderSource:p}},e0=(e,t)=>{let n=e.inputs[0].dims,i=e.inputs[0].dataType,r=e.inputs[1];e.compute(Xc(i,n,r,t),{inputs:[0]})},t0=e=>{let t=e.exclusive===1,n=e.reverse===1;return he({exclusive:t,reverse:n})}}),Qc,ep,tp,n0,i0,Dx=L(()=>{"use strict";te(),ie(),ke(),re(),Qc=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},ep=(e,t,n,i)=>{let r=[];r.push(`fn perm(i: ${i.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let s=0;s<t;++s)r.push(n.indicesSet("a",e[s],`i[${s}]`));return r.push("return a;}"),r.join(`
`)},tp=(e,t)=>{let n,i,r,s,a,o,u=t.format==="NHWC",d=t.blocksize,p=t.mode==="DCR";u?([n,i,r,s]=e.dims,a=p?[n,i,r,d,d,s/d**2]:[n,i,r,s/d**2,d,d],o=p?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,i,r,s]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],a=p?[n,d,d,s/d**2,i,r]:[n,s/d**2,d,d,i,r],o=p?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let f=e.reshape(a),h=f.dims.length,g=e.dataType,_=D("a",g,h),$=V("output",g,h),E=w=>`
  ${w.registerUniform("output_size","u32").declareVariables(_,$)}

  ${ep(o,h,_,$)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${$.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${$.setByOffset("global_idx",_.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:w=>{let b=u?[n,i*d,r*d,s/d**2]:[n,s/d**2,i*d,r*d],S=O.size(b),k=f.dims,I=O.sortBasedOnPerm(k,o);return{outputs:[{dims:b,dataType:w[0].dataType}],dispatchGroup:{x:Math.ceil(S/64)},programUniforms:[{type:12,data:S},...Y(k,I)]}},getShaderSource:E}},n0=(e,t)=>{Qc(e.inputs),e.compute(tp(e.inputs[0],t))},i0=e=>he({blocksize:e.blocksize,mode:e.mode,format:e.format})}),ht,Pn,Oi,Ss,Et,np,ip,rp,ks,Ts,Is,sp,ap,As,op,r0,s0,Mx=L(()=>{"use strict";te(),ie(),ke(),re(),ht=256,Pn=512,Oi=2*Math.PI,Ss=e=>{let t=[],n=e;for(let i of[4,2,3,5])for(;n%i===0;)t.push(i),n/=i;return n===1?t:void 0},Et=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},np=(e,t,n,i,r)=>{let s=n/e,a=Pn-i,o=d=>`smem[${a}u + base + ${d*t}u]`,u=`  for (var t = local_idx; t < ${s}u; t += ${ht}u) {
`;u+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,u+=`    var leg: array<vec2<f32>, 5>;
`;for(let d=0;d<e;d++){let p=`${i}u + t + ${d*s}u`;if(d===0)u+=`    leg[0] = smem[${p}];
`;else{let f=r*Oi*d/(e*t);u+=`    { let a = ${Et(f)} * angleUnit; leg[${d}] = cmul(smem[${p}], vec2<f32>(cos(a), sin(a))); }
`}}if(u+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)u+=`    ${o(0)} = leg[0] + leg[1];
    ${o(1)} = leg[0] - leg[1];
`;else if(e===4){let d=r<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";u+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,u+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,u+=`    let oddRot = ${d};
`,u+=`    ${o(0)} = evenSum + oddSum;
    ${o(1)} = evenDiff + oddRot;
`,u+=`    ${o(2)} = evenSum - oddSum;
    ${o(3)} = evenDiff - oddRot;
`}else for(let d=0;d<e;d++){let p=["leg[0]"];for(let f=1;f<e;f++){let h=r*Oi*(f*d)/e,g=Et(Math.cos(h)),_=Et(Math.sin(h));p.push(`vec2<f32>(leg[${f}].x*${g} - leg[${f}].y*${_}, leg[${f}].x*${_} + leg[${f}].y*${g})`)}u+=`    ${o(d)} = ${p.join(" + ")};
`}return`${u}  }
  workgroupBarrier();
`},ip=(e,t,n)=>{let i="",r=1,s=0;for(let a of e)i+=np(a,r,t,s,n),r*=a,s=Pn-s;return{code:i,resultOffset:s}},rp=(e,t,n,i,r)=>{let s=e.dims,a=s.length,o=s[a-1],u=s[t],d=n&&i?(u-1)*2:u;r!==void 0&&(d=r);let p=n&&i?1:2,f=i&&!n?Math.floor(d/2)+1:d,h=s.slice();h[t]=f,h[a-1]=p;let g=1;for(let $=t+1;$<a-1;$++)g*=s[$];let _=O.size(s)/o/u;return{dataType:e.dataType,outputDims:h,length:d,signalLength:u,inner:g,batch:_,inputComponents:o,outputComponents:p,outputLength:f,inverse:n,onesided:i}},ks=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),Ts=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Is=(e,t,n)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,n),sp=e=>{let{dataType:t,length:n,inputComponents:i,outputComponents:r,inverse:s,onesided:a}=e,o=Ce(t),u=s?1:-1,d=s?1/n:1,p=Ss(n),f=h=>{let g=D("x",t,[1]),_=V("y",t,[1]),$=I=>{let A=`inBase + (${I}) * uniforms.inner * ${i}u`,z=`f32(${g.getByOffset(A)})`,x=i===2?`f32(${g.getByOffset(`${A} + 1u`)})`:"0.0";return`vec2<f32>(${z}, ${x})`},E;if(s&&a){let I=Math.floor(n/2)+1,A=n%2===0?`select(provided, provided - 1u, provided == ${I}u)`:"provided";E=`
    let provided = min(uniforms.signalLength, ${I}u);
    for (var i = local_idx; i < ${n}u; i += ${ht}u) {
      if (i < provided) { smem[i] = ${$("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${A}; k += ${ht}u) {
      let h = smem[k];
      smem[${n}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else E=`
    let loadCount = min(uniforms.signalLength, ${n}u);
    for (var i = local_idx; i < ${n}u; i += ${ht}u) {
      if (i < loadCount) { smem[i] = ${$("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:w,resultOffset:b}=ip(p,n,u),S=d===1?`smem[${b}u + i]`:`smem[${b}u + i] * ${Et(d)}`,k=r===2?_.setByOffset("off + 1u",`${o}(v.y)`):"";return`
  ${Is(h,g,_)}
  var<workgroup> smem: array<vec2<f32>, ${2*Pn}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${h.mainStart(ht)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${r}u;
    ${E}
${w}    for (var i = local_idx; i < uniforms.outputLength; i += ${ht}u) {
      let v = ${S};
      let off = outBase + i * uniforms.inner * ${r}u;
      ${_.setByOffset("off",`${o}(v.x)`)}
      ${k}
    }
  }`};return{name:"DFT",shaderCache:{hint:ks(e,"fft"),inputDependencies:["type"]},getShaderSource:f,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Ts(e),dispatchGroup:{x:e.batch}})}},ap=e=>{let{dataType:t,length:n,inputComponents:i,outputComponents:r,inverse:s,onesided:a}=e,o=Ce(t),u=s?1:-1,d=s?1/n:1,p=f=>{let h=D("x",t,[1]),g=V("y",t,[1]),_=S=>{let k=`inBase + (${S}) * uniforms.inner * ${i}u`,I=`f32(${h.getByOffset(k)})`,A=i===2?`f32(${h.getByOffset(`${k} + 1u`)})`:"0.0";return`vec2<f32>(${I}, ${A})`},$=s&&a?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(n/2)+1}u);
    if (k < provided) { return ${_("k")}; }
    let m = ${n}u - k;
    if (m < provided) {
      let h = ${_("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${_("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,E=`
      let angle = ${Et(u*Oi)} * f32(knMod) / ${Et(n)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${n}u) { knMod -= ${n}u; }`,w=r===2?g.setByOffset("off + 1u",`${o}(v.y)`):"",b=d===1?"acc":`acc * ${Et(d)}`;return`
  ${Is(f,h,g)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${$}
  ${f.mainStart(ht)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${i}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${r}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${ht}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${n}u; n++) {${E}
      }
      let v = ${b};
      let off = outBase + k * uniforms.inner * ${r}u;
      ${g.setByOffset("off",`${o}(v.x)`)}
      ${w}
    }
  }`};return{name:"DFT",shaderCache:{hint:ks(e,"direct"),inputDependencies:["type"]},getShaderSource:p,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:Ts(e),dispatchGroup:{x:e.batch}})}},As=e=>{if(!e||e.dataType===0)return;if(O.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},op=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let n=t[t.length-1];if(n!==1&&n!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},r0=(e,t)=>{op(e.inputs);let n=e.inputs[0],i=n.dims.length,r=t.inverse!==0,s=t.onesided!==0,a=As(e.inputs[1]);if(a!==void 0&&a<=0)throw new Error("dft_length must be greater than zero.");let o=O.normalizeAxis(As(e.inputs[2])??t.axis,i);if(o===i-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(r&&s&&n.dims[i-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let u=rp(n,o,r,s,a);if(u.length<=0)throw new Error(`Invalid DFT length: ${u.length}`);let d=u.length<=Pn&&Ss(u.length)!==void 0?sp(u):ap(u);e.compute(d,{inputs:[0]})},s0=e=>he({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),Pi,Rn,Cs,up,lp,dp,cp,zs,pp,a0,o0,Bx=L(()=>{"use strict";te(),ie(),ke(),re(),Pi="[a-zA-Z]|\\.\\.\\.",Rn="("+Pi+")+",Cs="^"+Rn+"$",up="("+Rn+",)*"+Rn,lp="^"+up+"$",dp=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},cp=class{constructor(e,t){var r;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[n,i]=t.includes("->")?t.split("->",2):[t,""];if(!n.match(RegExp(lp)))throw new Error("Invalid LHS term");if(n.split(",").forEach((s,a)=>{let o=e[a].dims.slice();if(!s.match(RegExp(Cs)))throw new Error("Invalid LHS term");let u=this.processTerm(s,!0,o,a);this.lhs.push(u)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([s,a])=>a.count===1||s==="...").map(([s])=>s).join("");else if(!i.match(RegExp(Rn)))throw new Error("Invalid RHS");(r=i.match(RegExp(Pi,"g")))==null||r.forEach(s=>{if(s==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let a=this.symbolToInfo.get(s);if(a===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(a.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,n){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(n)}else i={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,i)}processTerm(e,t,n,i=-1){let r=n.length,s=!1,a=[],o=0;if(!e.match(RegExp(Cs))&&!t&&e!=="")throw new Error("Invalid LHS term");let u=e.match(RegExp(Pi,"g")),d=new dp(i);return u==null||u.forEach((p,f)=>{if(p==="..."){if(s)throw new Error("Only one ellipsis is allowed per input term");s=!0;let h=r-u.length+1;if(h<0)throw new Error("Ellipsis out of bounds");if(a=n.slice(o,o+h),this.hasEllipsis){if(this.ellipsisDims.length!==a.length||this.ellipsisDims.toString()!==a.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=a;else throw new Error("Ellipsis must be specified in the LHS");for(let g=0;g<a.length;g++){let _=String.fromCharCode(48+g);d.addSymbol(_,f+g),this.addSymbol(_,n[o++],i)}}else d.addSymbol(p,f+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(p,n[o++],i)}),d}},zs=e=>e+"_max",pp=(e,t,n,i)=>{let r=e.map(d=>d.length).map((d,p)=>D(`input${p}`,t,d)),s=O.size(i),a=V("output",t,i.length),o=[...n.symbolToInfo.keys()].filter(d=>!n.rhs.symbolToIndices.has(d)),u=d=>{let p=[],f="var prod = 1.0;",h="var sum = 0.0;",g="sum += prod;",_=[],$=[],E=[],w=[],b=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((k,I)=>{var A;if(n.rhs.symbolToIndices.has(I)){let z=(A=n.rhs.symbolToIndices.get(I))==null?void 0:A[0];z!==void 0&&n.lhs.forEach((x,M)=>{if(k.inputIndices.includes(M)){let B=x.symbolToIndices.get(I);if(B===void 0)throw new Error("Invalid symbol error");B.forEach(W=>{p.push(`${r[M].indicesSet(`input${M}Indices`,W,a.indicesGet("outputIndices",z))}`)})}})}else n.lhs.forEach((z,x)=>{if(k.inputIndices.includes(x)){let M=z.symbolToIndices.get(I);if(M===void 0)throw new Error("Invalid symbol error");M.forEach(B=>{_.push(`${r[x].indicesSet(`input${x}Indices`,B,`${I}`)}`)}),w.push(`prod *= ${r[x].getByIndices(`input${x}Indices`)};`)}}),$.push(`for(var ${I}: u32 = 0; ${I} < uniforms.${zs(I)}; ${I}++) {`),E.push("}")});let S=b?[...p,`let sum = ${r.map((k,I)=>k.getByIndices(`input${I}Indices`)).join(" * ")};`]:[...p,h,...$,..._,f,...w,g,...E];return`
            ${d.registerUniforms(o.map(k=>({name:`${zs(k)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...r,a)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${a.offsetToIndices("global_idx")};
            ${r.map((k,I)=>`var input${I}Indices: ${r[I].type.indices};`).join(`
`)}
            ${S.join(`
`)};
            ${a.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:n.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=o.filter(f=>n.symbolToInfo.has(f)).map(f=>{var h;return{type:12,data:((h=n.symbolToInfo.get(f))==null?void 0:h.dimValue)||0}});d.push({type:12,data:s});let p=e.map((f,h)=>[...Y(f)]).reduce((f,h)=>f.concat(h),d);return p.push(...Y(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:p}},getShaderSource:u}},a0=(e,t)=>{let n=new cp(e.inputs,t.equation),i=n.outputDims,r=e.inputs.map((s,a)=>s.dims);e.compute(pp(r,e.inputs[0].dataType,n,i))},o0=e=>{let t=e.equation.replace(/\s+/g,"");return he({equation:t})}}),fp,Os,hp,mp,u0,Lx=L(()=>{"use strict";te(),ie(),re(),fp=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),i=n.length<t.length?0:n.length-t.length,r=t.length<n.length?0:t.length-n.length;for(;i<n.length&&r<t.length;++i,++r)if(n[i]!==t[r]&&n[i]!==1&&t[r]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Os=(e,t)=>{let n=e.length-t.length,i=[];for(let r=0;r<n;++r)i.push(e[r]);for(let r=0;r<t.length;++r)i.push(t[r]===1?e[r+n]:t[r]);return i},hp=(e,t)=>e.length>t.length?Os(e,t):Os(t,e),mp=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),i=hp(t,n),r=e[0].dataType,s=r===9||O.size(t)===1,a=r===9||t.length>0&&t[t.length-1]%4===0?4:1,o=s||i.length>0&&i[i.length-1]%4===0?4:1,u=Math.ceil(O.size(i)/o),d=f=>{let h=D("input",r,t.length,a),g=V("output",r,i.length,o),_;if(r===9){let $=(E,w,b="")=>`
          let outputIndices${w} = ${g.offsetToIndices(`outputOffset + ${w}u`)};
          let offset${w} = ${h.broadcastedIndicesToOffset(`outputIndices${w}`,g)};
          let index${w} = offset${w} / 4u;
          let component${w} = offset${w} % 4u;
          ${E}[${w}] = ${b}(${h.getByOffset(`index${w}`)}[component${w}]);
        `;_=`
        let outputOffset = global_idx * ${o};
        var data = vec4<u32>(0);
        ${$("data",0,"u32")}
        ${$("data",1,"u32")}
        ${$("data",2,"u32")}
        ${$("data",3,"u32")}
        ${g.setByOffset("global_idx","data")}
      }`}else _=`
        let outputIndices = ${g.offsetToIndices(`global_idx * ${o}`)};
        let inputOffset = ${h.broadcastedIndicesToOffset("outputIndices",g)};
        let data = ${g.type.value}(${h.getByOffset(`inputOffset / ${a}`)});
        ${g.setByOffset("global_idx","data")}
      }`;return`
    ${f.registerUniform("vec_size","u32").declareVariables(h,g)}
    ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${_}`},p=[{type:12,data:u},...Y(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length};${a}${o}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:p})}},u0=e=>{fp(e.inputs),e.compute(mp(e.inputs),{inputs:[0]})}}),gp,l0,Ux=L(()=>{"use strict";te(),ie(),re(),uo(),gp=e=>{let t=e[0].dataType,n=O.size(e[0].dims),i=O.size(e[1].dims),r=i%4===0,s=a=>{let o=D("x",t,[1],4),u=D("bias",t,[1],4),d=V("y",t,[1],4),p=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],f=g=>`
      let bias${g}_offset: u32 = (global_idx * 4 + ${g}) % uniforms.bias_size;
      let bias${g} = ${u.getByOffset(`bias${g}_offset / 4`)}[bias${g}_offset % 4];`,h=r?`
      let bias = ${u.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${f(0)}${f(1)}${f(2)}${f(3)}
      let bias = ${o.type.value}(bias0, bias1, bias2, bias3);`;return`${a.registerUniforms(p).declareVariables(o,u,d)}

    ${wa(Ce(t))}

    ${a.mainStart($n)}
      ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${o.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",ba("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${r}`,inputDependencies:["type","type"]},getShaderSource:s,getRunData:a=>({outputs:[{dims:a[0].dims,dataType:a[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(n/$n/4)}})}},l0=e=>{e.inputs.length<2||O.size(e.inputs[1].dims)===0?Tg(e):e.compute(gp(e.inputs))}}),yp,_p,d0,c0,Fx=L(()=>{"use strict";te(),ie(),ke(),re(),yp=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},_p=(e,t)=>{let n=e[0].dims,i=e[1].dims,r=n.length,s=O.normalizeAxis(t.axis,r),a=n.slice(0);a.splice(s,1,...i);let o=n[s],u=e[0].dataType===9?4:1,d=Math.ceil(O.size(a)/u),p=[{type:12,data:d},{type:6,data:o},{type:12,data:s},...Y(e[0].dims,e[1].dims,a)],f=h=>{let g=D("data",e[0].dataType,e[0].dims.length,u),_=D("inputIndices",e[1].dataType,e[1].dims.length),$=V("output",e[0].dataType,a.length,u),E=b=>{let S=i.length,k=`var indicesIndices${b}  = ${_.type.indices}(0);`;for(let I=0;I<S;I++)k+=`${S>1?`indicesIndices${b}[${I}]`:`indicesIndices${b}`} = ${a.length>1?`outputIndices${b}[uniforms.axis + ${I}]`:`outputIndices${b}`};`;k+=`
          var idx${b} = ${_.getByIndices(`indicesIndices${b}`)};
          if (idx${b} < 0) {
            idx${b} = idx${b} + uniforms.axisDimLimit;
          }
          var dataIndices${b} : ${g.type.indices};
        `;for(let I=0,A=0;I<r;I++)I===s?(k+=`${r>1?`dataIndices${b}[${I}]`:`dataIndices${b}`} = u32(idx${b});`,A+=S):(k+=`${r>1?`dataIndices${b}[${I}]`:`dataIndices${b}`} = ${a.length>1?`outputIndices${b}[${A}]`:`outputIndices${b}`};`,A++);return k},w;if(e[0].dataType===9){let b=(S,k,I="")=>`
          let outputIndices${k} = ${$.offsetToIndices(`outputOffset + ${k}u`)};
          ${E(k)};
          let offset${k} = ${g.indicesToOffset(`dataIndices${k}`)};
          let index${k} = offset${k} / 4u;
          let component${k} = offset${k} % 4u;
          ${S}[${k}] = ${I}(${g.getByOffset(`index${k}`)}[component${k}]);
        `;w=`
        let outputOffset = global_idx * ${u};
        var value = vec4<u32>(0);
        ${b("value",0,"u32")}
        ${b("value",1,"u32")}
        ${b("value",2,"u32")}
        ${b("value",3,"u32")}
        ${$.setByOffset("global_idx","value")}
      `}else w=`
      let outputIndices = ${$.offsetToIndices("global_idx")};
      ${E("")};
      let value = ${g.getByIndices("dataIndices")};
      ${$.setByOffset("global_idx","value")};
      `;return`
      ${h.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(g,_,$)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${w}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:f}},d0=e=>he({axis:e.axis}),c0=(e,t)=>{let n=e.inputs;yp(n),e.compute(_p(e.inputs,t))}}),wp,p0,f0,Wx=L(()=>{"use strict";te(),ie(),re(),wp=(e,t,n,i,r,s,a,o,u)=>{let d=[{type:12,data:s},{type:12,data:i},{type:12,data:r},{type:12,data:n},{type:12,data:a},{type:12,data:o},{type:12,data:u}],p=[s];d.push(...Y(t.dims,p));let f=h=>{let g=D("indices_data",t.dataType,t.dims.length),_=V("input_slice_offsets_data",12,1,1),$=[g,_],E=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:r.length},{name:"sizes_from_slice_dims_data",type:"u32",length:n.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${h.registerUniforms(E).declareVariables(...$)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${r.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${n.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${r.length}_${n.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d}),getShaderSource:f},{inputs:[t],outputs:[-1]})[0]},p0=(e,t)=>{let n=e.inputs,i=n[0].dims,r=n[0].dataType,s=n[1].dims,a=s[s.length-1],o=O.sizeToDimension(s,s.length-1),u=O.sizeFromDimension(i,t.batchDims+a),d=O.sizeToDimension(i,t.batchDims),p=O.sizeFromDimension(i,t.batchDims),f=o/d,h=new Array(a),g=u;for(let k=0;k<a;++k)h[a-1-k]=g,g*=i[t.batchDims+a-1-k];let _=wp(e,n[1],h,t.batchDims,i,o,f,p,a),$=t.batchDims+a;if($>i.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let E=s.slice(0,-1).concat(i.slice($)),w=O.size(E),b=[{type:12,data:w},{type:12,data:u},...Y(n[0].dims,_.dims,E)],S=k=>{let I=D("data",n[0].dataType,n[0].dims.length),A=D("slice_offsets",12,_.dims.length),z=V("output",n[0].dataType,E.length);return`
          ${k.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(I,A,z)}
            ${k.mainStart()}
            ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:E,dataType:r}],dispatchGroup:{x:Math.ceil(w/64)},programUniforms:b}),getShaderSource:S},{inputs:[n[0],_]})},f0=e=>({batchDims:e.batch_dims,cacheKey:""})}),bp,$p,h0,m0,jx=L(()=>{"use strict";te(),ie(),ke(),re(),bp=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let n=O.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,r=e[0],s=e[2],a=e.length===4?e[3]:void 0;if(s.dims.length!==r.dims.length||!r.dims.map((o,u)=>u===n?Math.ceil(o/i)===s.dims[u]:o===s.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(a){if(a.dataType!==r.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(a.dims.length!==s.dims.length||!a.dims.map((o,u)=>o===s.dims[u]).reduce((o,u)=>o&&u,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},$p=(e,t)=>{let n=e[0].dims,i=e[1].dims,r=n.length,s=O.normalizeAxis(t.gatherAxis,r),a=O.normalizeAxis(t.quantizeAxis,r),o=n.slice(0);o.splice(s,1,...i);let u=O.size(o),d=e[2].dataType,p=e[0].dataType===22,f=[{type:12,data:u},{type:12,data:a},{type:12,data:s},{type:12,data:t.blockSize},...Y(...e.map((g,_)=>g.dims),o)],h=g=>{let _=D("data",e[0].dataType,e[0].dims.length),$=D("inputIndices",e[1].dataType,e[1].dims.length),E=D("scales",e[2].dataType,e[2].dims.length),w=e.length>3?D("zeroPoint",e[3].dataType,e[3].dims.length):void 0,b=V("output",d,o.length),S=[_,$,E];w&&S.push(w);let k=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${g.registerUniforms(k).declareVariables(...S,b)}
        ${g.mainStart()}
        let output_indices = ${b.offsetToIndices("global_idx")};
        var indices_indices = ${$.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${b.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${$.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${b.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${_.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${b.indicesGet("output_indices","i")};
          ${_.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${$.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${n[s]};
        }
        ${_.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${o.length}; i++) {
          let index = ${b.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${_.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${_.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${_.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${E.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${E.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${E.getByIndices("scale_indices")};
        ${w?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${w.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${w.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${p?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ce(d)}(quantized_data - zero_point) * scale;
        ${b.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((g,_)=>_!==1).map(g=>g.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(g,_)=>"rank")},getRunData:()=>({outputs:[{dims:o,dataType:d}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:f}),getShaderSource:h}},h0=(e,t)=>{let n=e.inputs;bp(n,t),e.compute($p(e.inputs,t))},m0=e=>he({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),vp,xp,g0,y0,Gx=L(()=>{"use strict";te(),ie(),ke(),re(),vp=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},xp=(e,t)=>{let n=e[0].dims,i=e[0].dataType,r=n.length,s=e[1].dims,a=e[1].dataType,o=O.normalizeAxis(t.axis,r),u=n[o],d=s.slice(0),p=O.size(d),f=D("input",i,r),h=D("indicesInput",a,s.length),g=V("output",i,d.length),_=[{type:12,data:p},{type:6,data:u},{type:12,data:o}];return _.push(...Y(n,s,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:_}),getShaderSource:$=>`
      ${$.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(f,h,g)}
      ${$.mainStart()}
      ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${g.offsetToIndices("global_idx")};

      var idx = ${h.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${f.type.indices}(outputIndices);
      ${f.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${f.getByIndices("inputIndices")};

      ${g.setByOffset("global_idx","value")};
  }`}},g0=e=>he({axis:e.axis}),y0=(e,t)=>{let n=e.inputs;vp(n),e.compute(xp(e.inputs,t))}}),Ep,Sp,_0,w0,qx=L(()=>{"use strict";te(),ie(),re(),Ep=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Sp=(e,t)=>{let n=e[0].dims.slice(),i=e[1].dims.slice(),[r,s,a]=fm.getShapeOfGemmResult(n,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),o=[r,s];if(!o)throw new Error("Can't use gemm on the given tensors");let u=16,d=Math.ceil(s/u),p=Math.ceil(r/u),f=!0,h=O.size(o),g=[{type:12,data:f?d:h},{type:12,data:r},{type:12,data:s},{type:12,data:a},{type:1,data:t.alpha},{type:1,data:t.beta}],_=["type","type"];e.length===3&&(g.push(...Y(e[2].dims)),_.push("rank")),g.push(...Y(o));let $=w=>{let b="";t.transA&&t.transB?b="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?b="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?b="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(b="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let S=t.alpha===1?"":"value *= uniforms.alpha;",k=D("a",e[0].dataType,e[0].dims),I=D("b",e[1].dataType,e[1].dims),A=k.type.value,z=null,x=[k,I];e.length===3&&(z=D("c",e[2].dataType,e[2].dims.length),x.push(z));let M=V("output",e[0].dataType,o.length);x.push(M);let B=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${w.registerUniforms(B).declareVariables(...x)}

  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${A}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${b}
    }

    ${S}
    ${z!=null?`let cOffset = ${z.broadcastedIndicesToOffset("vec2(m, n)",M)}; value += ${A}(uniforms.beta) * ${z.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},E=w=>{let b=D("a",e[0].dataType,e[0].dims),S=D("b",e[1].dataType,e[1].dims),k=null,I=[b,S];e.length===3&&(k=D("c",e[2].dataType,e[2].dims.length),I.push(k));let A=V("output",e[0].dataType,o.length);I.push(A);let z=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],x="",M="";t.transA&&t.transB?(M=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,x="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(M=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,x="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(M=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,x="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(M=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${b.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,x="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let B=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${w.registerUniforms(z).declareVariables(...I)}
  var<workgroup> tile_a: array<array<${b.type.storage}, ${u}>, ${u}>;
  var<workgroup> tile_b: array<array<${S.type.storage}, ${u}>, ${u}>;
  ${w.mainStart([u,u,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${u};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${u};
    let num_tiles = (uniforms.K - 1) / ${u} + 1;
    var k_start = 0u;
    var value = ${A.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${M}
      k_start = k_start + ${u};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${u}; k++) {
        ${x}
      }
      workgroupBarrier();
    }

    ${B}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${k!=null?`let cOffset = ${k.broadcastedIndicesToOffset("vec2(m, n)",A)}; value += ${A.type.value}(uniforms.beta) * ${k.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return f?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:d*p},programUniforms:g}),getShaderSource:E}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:o,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:g}),getShaderSource:$}},_0=e=>{let t=e.transA,n=e.transB,i=e.alpha,r=e.beta;return{transA:t,transB:n,alpha:i,beta:r,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},w0=(e,t)=>{Ep(e.inputs),e.compute(Sp(e.inputs,t))}}),ut,mt,Vt,Ht,kp,Tp,Ip,Ap,Cp,zp,Op,Pp,b0,$0,Vx=L(()=>{"use strict";te(),ie(),ke(),re(),[ut,mt,Vt,Ht]=[0,1,2,3],kp=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Tp=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Ip=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Ap=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Cp=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,zp=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${ut}] = batch;
     indices[${mt}] = channel;`+(()=>{switch(n.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Vt}] = u32(r);
            indices[${Ht}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Vt}] = u32(clamp(r, 0, H - 1));
          indices[${Ht}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Vt}] = gs_reflect(r, border[1], border[3]);
          indices[${Ht}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Op=(e,t,n)=>(()=>{switch(n.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${ut}], indices[${mt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${ut}], indices[${mt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${ut}], indices[${mt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${ut}], indices[${mt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${ut}], indices[${mt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${ut}], indices[${mt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Pp=(e,t)=>{let n=D("x",e[0].dataType,e[0].dims.length),i=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],r=D("grid",e[1].dataType,i.length,2),s=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(s=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[ut,mt,Vt,Ht]=[0,3,1,2]);let a=V("output",e[0].dataType,s.length),o=n.type.value,u=O.size(s),d=[{type:12,data:u},...Y(e[0].dims,i,s)],p=f=>`
  ${f.registerUniform("output_size","u32").declareVariables(n,r,a)}
  ${Tp}
  ${Ip(o)}
  ${Ap(t)}
  ${Cp(t)}
  ${zp(n,o,t)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Vt}]);
      let W_in = i32(uniforms.x_shape[${Ht}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${a.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${ut}], indices[${Vt}], indices[${Ht}]);
      let nxy = ${r.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Op(a,o,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:f=>{let h=O.size(s);return{outputs:[{dims:s,dataType:f[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:d}},getShaderSource:p}},b0=(e,t)=>{kp(e.inputs),e.compute(Pp(e.inputs,t))},$0=e=>he({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Be,Rp,v0,Ps,Np,Vn,x0,E0=L(()=>{"use strict";te(),ie(),ke(),ro(),oo(),re(),Nt(),Be=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Rp=(e,t)=>{let n=e[0],i=Be(e,1),r=Be(e,2),s=Be(e,3),a=Be(e,4),o=Be(e,5),u=Be(e,6),d=Be(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let p=n.dims[0],f=n.dims[1],h=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],g=f,_=0,$=0,E=Math.floor(h/t.numHeads);if(u&&d&&O.size(u.dims)&&O.size(d.dims)){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(u.dims[0]!==p||u.dims[1]!==t.numHeads||u.dims[3]!==E)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==p||d.dims[1]!==t.numHeads||d.dims[3]!==E)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(u.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');_=u.dims[2],$=u.dims[2]}else if(u&&O.size(u.dims)||d&&O.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w;if(i&&O.size(i.dims)>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==n.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');w=2,g=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==E)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(r)throw new Error('Expect "value" be none when "key" has packed kv format.');w=5,g=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==E)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');w=0,g=i.dims[2]}}else{if(n.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}if(s&&O.size(s.dims)>0){if(s.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let b=_+g,S=0;if(a&&O.size(a.dims)>0){S=8;let z=a.dims;throw z.length===1?z[0]===p?S=1:z[0]===3*p+2&&(S=3):z.length===2&&z[0]===p&&z[1]===b&&(S=5),S===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let k=!1,I=h;if(r&&O.size(r.dims)>0){if(r.dims.length!==3&&r.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==r.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(r.dims.length===3){if(g!==r.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=r.dims[2]}else{if(g!==r.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');I=r.dims[1]*r.dims[3],k=!0}}let A=!1;if(a&&O.size(a.dims)>0)throw new Error("Key padding mask is not supported");if(o&&O.size(o.dims)>0){if(o.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(o.dims[0]!==p||o.dims[1]!==t.numHeads||o.dims[2]!==f||o.dims[3]!==b)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:p,sequenceLength:f,pastSequenceLength:_,kvSequenceLength:g,totalSequenceLength:b,maxSequenceLength:$,inputHiddenSize:0,hiddenSize:h,vHiddenSize:I,headSize:E,vHeadSize:Math.floor(I/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:S,scale:t.scale,broadcastResPosBias:A,passPastInKv:k,qkvFormat:w}},v0=e=>he({...e}),Ps=he({perm:[0,2,1,3]}),Np=(e,t,n,i,r,s,a)=>{let o=[i,r,s],u=O.size(o),d=[{type:12,data:u},{type:12,data:a},{type:12,data:s}],p=f=>{let h=V("qkv_with_bias",t.dataType,o),g=D("qkv",t.dataType,o),_=D("bias",n.dataType,o),$=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${f.registerUniforms($).declareVariables(g,_,h)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:o,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:d}),getShaderSource:p},{inputs:[t,n],outputs:[-1]})[0]},Vn=(e,t,n,i,r,s,a,o)=>{let u=s;if(a&&O.size(a.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return u=Np(e,s,a,t,i,n*r,o),u=u.reshape([t,i,n,r]),n===1||i===1?u:e.compute(Ge(u,Ps.perm),{inputs:[u],outputs:[-1]})[0]}else return s.dims.length===3&&(u=s.reshape([t,i,n,r])),n===1||i===1?u:e.compute(Ge(u,Ps.perm),{inputs:[u],outputs:[-1]})[0]},x0=(e,t)=>{let n=Rp(e.inputs,t),i=e.inputs[0],r=Be(e.inputs,1),s=Be(e.inputs,2),a=Be(e.inputs,3),o=Be(e.inputs,4),u=Be(e.inputs,5),d=Be(e.inputs,6),p=Be(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if((r==null?void 0:r.dims.length)===5)throw new Error("Packed KV is not implemented");let f=r&&s&&r.dims.length===4&&s.dims.length===4,h=Vn(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,i,a,0);if(f)return Jn(e,h,r,s,o,void 0,d,p,u,n);if(!r||!s)throw new Error("key and value must be provided");let g=Vn(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,r,a,n.hiddenSize),_=Vn(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,s,a,2*n.hiddenSize);Jn(e,h,g,_,o,void 0,d,p,u,n)}}),Dp,Mp,Bp,Lp,Sa,S0,k0,T0=L(()=>{"use strict";te(),ie(),ke(),re(),Dp=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Mp=(e,t)=>{let n=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(r=>n.push(Number(r))),i=n.length),he({numOutputs:i,axis:t.axis,splitSizes:n})},Bp=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${Z("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Lp=e=>{let t=e.length,n=[];for(let i=0;i<t;++i){let r=e[i].setByIndices("indices","input[global_idx]");t===1?n.push(r):i===0?n.push(`if (output_number == ${i}u) { ${r} }`):i===t-1?n.push(`else { ${r} }`):n.push(`else if (output_number == ${i}) { ${r} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},Sa=(e,t)=>{let n=e[0].dims,i=O.size(n),r=e[0].dataType,s=O.normalizeAxis(t.axis,n.length),a=new Array(t.numOutputs),o=D("input",r,n.length),u=new Array(t.numOutputs),d=[],p=[],f=0,h=[{type:12,data:i}];for(let _=0;_<t.numOutputs;_++){f+=t.splitSizes[_],u[_]=f;let $=n.slice();$[s]=t.splitSizes[_],p.push($),a[_]=V(`output${_}`,r,$.length),d.push({dims:p[_],dataType:e[0].dataType})}h.push({type:12,data:u},...Y(n,...p));let g=_=>`
  ${_.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",u.length).declareVariables(o,...a)}
  ${Bp(u.length)}
  ${Lp(a)}

  ${_.mainStart()}
    ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${o.offsetToIndices("global_idx")};
    var index = ${o.indicesGet("indices",s)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${Z("uniforms.size_in_split_axis","output_number - 1u",u.length)};
      ${o.indicesSet("indices",s,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:g,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:h})}},S0=(e,t)=>{Dp(e.inputs);let n=e.inputs.length===1?t:Mp(e.inputs,t);e.compute(Sa(e.inputs,n),{inputs:[0]})},k0=e=>{let t=e.axis,n=e.splitSizes,i=e.numOutputs<0?n.length:e.numOutputs;if(i!==n.length)throw new Error("numOutputs and splitSizes length must be equal");return he({axis:t,numOutputs:i,splitSizes:n})}}),Up,nr,I0,A0=L(()=>{"use strict";te(),ie(),ke(),re(),Up=(e,t)=>{let[n,i,r,s]=e,{numHeads:a,rotaryEmbeddingDim:o}=t;if(n.dims.length!==3&&n.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!O.areEqual(i.dims,[])&&!O.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(r.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${r.dims.length}`);if(s.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${s.dims.length}`);if(!O.areEqual(r.dims,s.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(o>0&&a===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let u=n.dims[0],d=n.dims[n.dims.length-2],p=r.dims[0],f=O.sizeFromDimension(n.dims,1)/d,h=o===0?r.dims[1]*2:f/a;if(o>h)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(u!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(d!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(d>p)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(h/2!==r.dims[1]&&o/2!==r.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${r.dims[1]}`)},nr=(e,t)=>{let{interleaved:n,numHeads:i,rotaryEmbeddingDim:r,scale:s}=t,a=e[0].dims[0],o=O.sizeFromDimension(e[0].dims,1),u=e[0].dims[e[0].dims.length-2],d=o/u,p=e[2].dims[1],f=r===0?p*2:d/i,h=new Array(a,u,d/f,f-p),g=O.computeStrides(h),_=[{type:1,data:s},{type:12,data:h},{type:12,data:g},...e[0].dims.length===3?new Array({type:12,data:[o,d,f,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[o,f,u*f,1]}):[],...Y(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],$=E=>{let w=D("input",e[0].dataType,e[0].dims.length),b=D("position_ids",e[1].dataType,e[1].dims.length),S=D("cos_cache",e[2].dataType,e[2].dims.length),k=D("sin_cache",e[3].dataType,e[3].dims.length),I=V("output",e[0].dataType,e[0].dims.length);return E.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:h.length},{name:"global_strides",type:"u32",length:g.length},{name:"input_output_strides",type:"u32",length:g.length}]),`
        ${E.declareVariables(w,b,S,k,I)}

        ${E.mainStart($n)}
          let half_rotary_emb_dim = uniforms.${S.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${E.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${b.broadcastedIndicesToOffset("bsnh.xy",V("",b.type.tensor,2))};
            let position_id =
                u32(${b.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${n});
            let j = i + select(half_rotary_emb_dim, 1, ${n});
            let re = ${w.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} -
                ${w.getByOffset("j")} * ${k.get("position_id","bsnh[3]")};
            ${I.setByOffset("i","re")}
            let im = ${w.getByOffset("i")} * ${k.get("position_id","bsnh[3]")} +
                ${w.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${I.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${I.setByOffset("k",w.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:he({interleaved:n}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(h)/$n)},programUniforms:_})}},I0=(e,t)=>{Up(e.inputs,t),e.compute(nr(e.inputs,t))}}),Fp,Wp,Rs,jp,C0,Hx=L(()=>{"use strict";ke(),te(),oo(),E0(),T0(),Nt(),A0(),re(),Fp=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let n=e[0],i=e[1],r=e[2],s=e[3],a=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let o=!1,u=n.dims[0],d=n.dims[1],p=n.dims.length===3?o?n.dims[2]/3:n.dims[2]:t.numHeads*n.dims[4],f=d,h=0,g=!i||i.dims.length===0,_=Math.floor(g?p/(t.numHeads+2*t.kvNumHeads):p/t.numHeads);g&&(p=_*t.numHeads);let $=s&&s.dims.length!==0,E=a&&a.dims.length!==0;if($&&s.dims.length===4&&s.dims[0]===u&&s.dims[1]!==t.kvNumHeads&&s.dims[2]===t.kvNumHeads&&s.dims[3]===_)throw new Error("BSNH pastKey/pastValue is not supported");if($&&E){if(s.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(a.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=s.dims[2]}else if($||E)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let w=1;if(i&&i.dims.length>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(n.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');f=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==_)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(r)throw new Error('Expect "value" be none when "key" has packed kv format.');f=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==_)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');f=i.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');w=3}let b=0,S=!1,k=t.kvNumHeads?_*t.kvNumHeads:p;if(r&&r.dims.length>0){if(r.dims.length!==3&&r.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==r.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(r.dims.length===3){if(f!==r.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');k=r.dims[2]}else{if(f!==r.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');k=r.dims[1]*r.dims[3],S=!0}}let I=e.length>4?e[5]:void 0;if(I){if(I.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let A=I.dims.reduce((z,x)=>z*x,1);if(A!==u)throw new Error(`seqlens_k must have batch_size (${u}) elements, got ${A}.`);for(let z=0;z<I.dims.length;z++)if(I.dims[z]!==1&&I.dims[z]!==u)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${u}), got dims[${z}] = ${I.dims[z]}.`)}return{batchSize:u,sequenceLength:d,pastSequenceLength:h,kvSequenceLength:f,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:p,vHiddenSize:k,headSize:_,vHeadSize:Math.floor(k/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:b,scale:t.scale,broadcastResPosBias:!1,passPastInKv:S,qkvFormat:w}},Wp=he({perm:[0,2,1,3]}),Rs=(e,t,n)=>{let i=t,r=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(i=t.reshape([n.batchSize,n.kvSequenceLength,r,n.headSize]),i=e.compute(Ge(i,Wp.perm),{inputs:[i],outputs:[-1]})[0]),i},jp=(e,t,n,i)=>{let r=7,s=["type","type"],a=[e*t],o=e*t,u=[{type:12,data:o},{type:12,data:t},{type:12,data:e}],d=p=>{let f=D("seq_lens",n.dataType,n.dims),h=D("total_seq_lens",i.dataType,i.dims),g=V("pos_ids",r,a),_=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${p.registerUniforms(_).declareVariables(f,h,g)}
  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${h.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${f.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${g.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${g.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${g.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:a,dataType:r}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:u}),getShaderSource:d}},C0=(e,t)=>{var k;if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let n=Fp(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((k=e.inputs[1])==null?void 0:k.dims.length)===5)throw new Error("Packed KV is not implemented");let i=e.inputs[0],r=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,s=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,a=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,o=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,u=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,p=n.kvNumHeads?n.kvNumHeads:n.numHeads,f=he({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,p*n.headSize,p*n.headSize]}),[h,g,_]=!r&&!s?e.compute(Sa([i],f),{inputs:[i],outputs:[-1,-1,-1]}):[i,r,s],$,E;if(t.doRotary){let I=e.compute(jp(n.batchSize,n.sequenceLength,u,d),{inputs:[u,d],outputs:[-1]})[0],A=e.inputs[7],z=e.inputs[8],x=he({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),M=[h,I,A,z],B=[-1];$=e.compute(nr(M,x),{inputs:M,outputs:B})[0],M.splice(0,1,g);let W=he({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});E=e.compute(nr(M,W),{inputs:M,outputs:B})[0]}let w=Vn(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?$:h,void 0,0),b=Rs(e,t.doRotary?E:g,n),S=Rs(e,_,n);Jn(e,w,b,S,void 0,void 0,a,o,void 0,n,u,d)}}),Ns,Gp,qp,z0,Kx=L(()=>{"use strict";te(),ie(),Nt(),re(),Ns=(e,t,n,i,r,s,a,o)=>{let u=Se(s),d=u===1?"f32":`vec${u}f`,p=u===1?"vec2f":`mat2x${u}f`,f=r*a,h=64;f===1&&(h=256);let g=[r,a,s/u],_=[r,a,2],$=["rank","type","type"],E=[];E.push(...Y(g,_));let w=b=>{let S=D("x",t.dataType,3,u),k=D("scale",n.dataType,n.dims),I=D("bias",i.dataType,i.dims),A=V("output",1,3,2),z=[S,k,I,A];return`
  var<workgroup> workgroup_shared : array<${p}, ${h}>;
  const workgroup_size = ${h}u;
  ${b.declareVariables(...z)}
  ${b.mainStart(h)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${S.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${p}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Rt("workgroup_shared[0][0]",u)} / f32(hight * ${u});
      let squared_sum_final = ${Rt("workgroup_shared[0][1]",u)} / f32(hight * ${u});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${o}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${u};${o};${h}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:_,dataType:1}],dispatchGroup:{x:f},programUniforms:E}),getShaderSource:w},{inputs:[t,n,i],outputs:[-1]})[0]},Gp=(e,t,n)=>{let i=t[0].dims,r=i,s=2,a=i[0],o=i[1],u=O.sizeFromDimension(i,s),d=Se(u),p=O.size(r)/d,f=Ns(e,t[0],t[1],t[2],a,u,o,n.epsilon),h=[a,o,u/d],g=[a,o],_=["type","none"],$=E=>{let w=D("x",t[0].dataType,h.length,d),b=D("scale_shift",1,g.length,2),S=V("output",t[0].dataType,h.length,d),k=[w,b,S];return`
  ${E.registerUniform("output_size","u32").declareVariables(...k)}
  ${E.mainStart()}
  ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${S.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${b.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${w.getByOffset("global_idx")} * ${S.type.value}(scale_shift.x) + ${S.type.value}(scale_shift.y);
      ${S.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:_},getRunData:()=>({outputs:[{dims:r,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:[{type:12,data:p},...Y(h,g,h)]}),getShaderSource:$},{inputs:[t[0],f]})},qp=(e,t,n)=>{let i=t[0].dims,r=i,s=i[0],a=i[i.length-1],o=O.sizeFromDimension(i,1)/a,u=Se(a),d=O.size(r)/u,p=[{type:12,data:o},{type:12,data:Math.floor(a/u)}],f=["type","type"],h=!1,g=[0,i.length-1];for(let w=0;w<i.length-2;w++)h=h||i[w+1]!==1,g.push(w+1);h=h&&i[i.length-1]!==1;let _=h?e.compute(Ge(e.inputs[0],g),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:i.length},(w,b)=>i[g[b]])),$=Ns(e,_,t[1],t[2],s,o,a,n.epsilon),E=w=>{let b=ze(t[0].dataType),S=u===1?"vec2f":`mat${u}x2f`,k=z=>{let x=z===0?"x":"y",M=u===1?"f32":`vec${u}f`;switch(u){case 1:return`${b}(${M}(scale.${x}))`;case 2:return`vec2<${b}>(${M}(scale[0].${x}, scale[1].${x}))`;case 4:return`vec4<${b}>(${M}(scale[0].${x}, scale[1].${x}, scale[2].${x}, scale[3].${x}))`;default:throw new Error(`Not supported compoents ${u}`)}},I=D("input",t[0].dataType,t[0].dims,u),A=V("output",t[0].dataType,r,u);return`
  @group(0) @binding(0) var<storage, read> input : array<${I.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${S}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${A.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${w.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${k(0)}, ${k(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${u}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:r,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:E},{inputs:[t[0],$]})},z0=(e,t)=>{t.format==="NHWC"?qp(e,e.inputs,t):Gp(e,e.inputs,t)}}),Vp,Hp,O0,Zx=L(()=>{"use strict";te(),ie(),re(),Vp=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Hp=(e,t,n)=>{let i=t.simplified,r=e[0].dims,s=e[1],a=!i&&e[2],o=r,u=O.normalizeAxis(t.axis,r.length),d=O.sizeToDimension(r,u),p=O.sizeFromDimension(r,u),f=O.size(s.dims),h=a?O.size(a.dims):0;if(f!==p||a&&h!==p)throw new Error(`Size of X.shape()[axis:] == ${p}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${f} and bias size of ${h}`);let g=[];for(let I=0;I<r.length;++I)I<u?g.push(r[I]):g.push(1);let _=Se(p),$=["type","type"],E=[{type:12,data:d},{type:1,data:p},{type:12,data:Math.floor(p/_)},{type:1,data:t.epsilon}];a&&$.push("type");let w=n>1,b=n>2,S=I=>{let A=ze(e[0].dataType),z=[D("x",e[0].dataType,e[0].dims,_),D("scale",s.dataType,s.dims,_)];a&&z.push(D("bias",a.dataType,a.dims,_)),z.push(V("output",e[0].dataType,o,_)),w&&z.push(V("mean_data_output",1,g)),b&&z.push(V("inv_std_output",1,g));let x=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${I.registerUniforms(x).declareVariables(...z)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${ga("f32",_)};
    var mean_square_vector = ${ga("f32",_)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${gn(A,_,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Rt("mean_vector",_)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Rt("mean_square_vector",_)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${gn(A,_,"x[j + offset]")};
      let f32scale = ${gn(A,_,"scale[j]")};
      output[j + offset] = ${z[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${a?`+ ${gn(A,_,"bias[j]")}`:""}
      );
    }

    ${w?"mean_data_output[global_idx] = mean":""};
    ${b?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},k=[{dims:o,dataType:e[0].dataType}];return w&&k.push({dims:g,dataType:1}),b&&k.push({dims:g,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${_};${n};${i}`,inputDependencies:$},getRunData:()=>({outputs:k,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:E}),getShaderSource:S}},O0=(e,t)=>{Vp(e.inputs),e.compute(Hp(e.inputs,t,e.outputCount))}}),Kp,P0,Yx=L(()=>{"use strict";ie(),fo(),ho(),Kp=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},P0=e=>{Kp(e.inputs);let t=bn.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let n=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&i<8)e.compute(po(e.inputs,{activation:""},t));else{let r=t[t.length-2],s=O.size(e.inputs[0].dims.slice(0,-2)),a=O.size(e.inputs[1].dims.slice(0,-2));if(s!==1&&r===1&&a===1){let o=e.inputs[0].reshape([1,s,i]),u=e.inputs[1].reshape([1,i,n]),d=[1,s,n],p=[o,u];e.compute(tr(p,{activation:""},t,d),{inputs:p})}else e.compute(tr(e.inputs,{activation:""},t))}}}),Zp,Yp,Jp,R0,N0,Jx=L(()=>{"use strict";te(),ie(),ke(),re(),Zp=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let n=e[0],i=n.dims.length;if(n.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let r=Math.floor((t.k+t.blockSize-1)/t.blockSize),s=t.blockSize/8*t.bits,a=e[1];if(!O.areEqual(a.dims,[t.n,r,s]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let o=e[2].dims;if(O.size(o)!==t.n*r)throw new Error("scales input size error.");if(e.length===4){let u=e[3].dims,d=t.n*(t.bits===8?r:Math.floor((r*t.bits+7)/8));if(O.size(u)!==d)throw new Error("zeroPoints input size error.")}},Yp=(e,t)=>{let n=e[0].dims,i=n.length,r=n[i-2],s=t.k,a=t.n,o=n.slice(0,i-2),u=O.size(o),d=e[1].dims[2]/4,p=e[0].dataType,f=Se(t.k),h=Se(d),g=Se(a),_=o.concat([r,a]),$=r>1&&a/g%2===0?2:1,E=O.size(_)/g/$,w=64,b=[],S=[u,r,s/f],k=O.convertShape(e[1].dims).slice();k.splice(-1,1,d/h),b.push(...Y(S)),b.push(...Y(k)),b.push(...Y(e[2].dims)),e.length===4&&b.push(...Y(O.convertShape(e[3].dims)));let I=[u,r,a/g];b.push(...Y(I));let A=z=>{let x=S.length,M=D("a",e[0].dataType,x,f),B=D("b",12,k.length,h),W=D("scales",e[2].dataType,e[2].dims.length),j=[M,B,W],q=e.length===4?D("zero_points",12,e[3].dims.length):void 0;q&&j.push(q);let P=I.length,H=V("output",e[0].dataType,P,g),X=ze(e[0].dataType),ee=(()=>{switch(f){case 1:return`array<${X}, 8>`;case 2:return`mat4x2<${X}>`;case 4:return`mat2x4<${X}>`;default:throw new Error(`${f}-component is not supported.`)}})(),ne=Math.floor(32/t.bits),Q=Math.floor(ne/8),_e=()=>{let J="";for(let U=0;U<Q;U++){let we=U*t.bits*4,$e=we+t.bits;J+=`
          // reuse a data (pass ${U})
            var input_offset${U>0?U:""} = ${U===0?M.indicesToOffset(`${M.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${U>0?U:""}: ${ee};
            for (var j${U>0?U:""}: u32 = 0; j${U>0?U:""} < ${8/f}; j${U>0?U:""}++) {
              a_data${U>0?U:""}[j${U>0?U:""}] = ${M.getByOffset(`input_offset${U>0?U:""}`)};
              input_offset${U>0?U:""}++;
            }
          `;for(let ge=0;ge<g*$;ge++)J+=`
            b_value = ${h===1?`b${ge}_data`:`b${ge}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${U*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${we}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${$e}u) & b_mask);`}
            b_quantized_values = ${ee}(${Array.from({length:4},(Me,Ne)=>`${X}(b_value_lower[${Ne}]), ${X}(b_value_upper[${Ne}])`).join(", ")});
            b_dequantized_values = ${f===1?`${ee}(${Array.from({length:8},(Me,Ne)=>`(b_quantized_values[${Ne}] - ${q?`zero_point${ge}`:"zero_point"}) * scale${ge}`).join(", ")});`:`(b_quantized_values - ${ee}(${Array(8).fill(`${q?`zero_point${ge}`:"zero_point"}`).join(",")})) * scale${ge};`};
            workgroup_shared[local_id.x * ${$} + ${Math.floor(ge/g)}]${g>1?`[${ge%g}]`:""} += ${Array.from({length:8/f},(Me,Ne)=>`${f===1?`a_data${U>0?U:""}[${Ne}] * b_dequantized_values[${Ne}]`:`dot(a_data${U>0?U:""}[${Ne}], b_dequantized_values[${Ne}])`}`).join(" + ")};
          `}return J},R=()=>{let J=`
            var col_index = col * ${g};
            ${q?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${X}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let U=0;U<g*$;U++)J+=`
            let scale${U} = ${W.getByOffset("col_index * nBlocksPerCol + block")};
            ${q?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${q.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${U} = ${X}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return J},K=()=>{let J=`col_index = col * ${g};`;for(let U=0;U<g*$;U++)J+=`
            let b${U}_data = ${B.getByIndices(`${B.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return J+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${ee};
            var b_dequantized_values: ${ee};`,J};return`
        var<workgroup> workgroup_shared: array<${H.type.value}, ${$*w}>;
        ${z.declareVariables(...j,H)}
        ${z.mainStart([w,1,1])}
          let output_indices = ${H.offsetToIndices(`(global_idx / ${w}) * ${$}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${w}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/f};
            ${R()}
            for (var word: u32 = 0; word < ${d}; word += ${h}) {
              ${K()}
              for (var i: u32 = 0; i < ${h}; i++) {
                ${_e()}
                word_offset += ${ne/f};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${$}) {
            var output_value: ${H.type.value} = ${H.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${w}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${$};
            }
            ${H.setByIndices(`${H.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${f};${h};${g};${$};${w}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:_,dataType:p}],dispatchGroup:{x:E},programUniforms:b}),getShaderSource:A}},Jp=(e,t)=>{let n=e[0].dims,i=n.length,r=n[i-2],s=t.k,a=t.n,o=n.slice(0,i-2),u=O.size(o),d=e[1].dims[2]/4,p=e[0].dataType,f=Se(t.k),h=Se(d),g=o.concat([r,a]),_=128,$=a%8===0?8:a%4===0?4:1,E=_/$,w=Math.floor(32/t.bits),b=E*h*w,S=b/f,k=b/t.blockSize,I=O.size(g)/$,A=[],z=[u,r,s/f],x=O.convertShape(e[1].dims).slice();x.splice(-1,1,d/h),A.push(...Y(z)),A.push(...Y(x)),A.push(...Y(e[2].dims)),e.length===4&&A.push(...Y(O.convertShape(e[3].dims)));let M=[u,r,a];A.push(...Y(M));let B=W=>{let j=z.length,q=D("a",e[0].dataType,j,f),P=D("b",12,x.length,h),H=D("scales",e[2].dataType,e[2].dims.length),X=[q,P,H],ee=e.length===4?D("zero_points",12,e[3].dims.length):void 0;ee&&X.push(ee);let ne=M.length,Q=V("output",e[0].dataType,ne),_e=ze(e[0].dataType),R=()=>{switch(f){case 1:return`
          let a_data0 = vec4<${_e}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${_e}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${_e}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${_e}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${f}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${q.type.value}, ${S}>;
        var<workgroup> inter_results: array<array<${Q.type.value}, ${E}>, ${$}>;
        ${W.declareVariables(...X,Q)}
        ${W.mainStart([E,$,1])}
          let output_indices = ${Q.offsetToIndices(`workgroup_index * ${$}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${k} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${S};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${S}; a_offset += ${_})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${q.getByIndices(`${q.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${q.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${k} + local_id.x;
            ${ee?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${ee.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${_e}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${_e}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${H.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${P.getByIndices(`${P.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/f};
            for (var i: u32 = 0; i < ${h}; i++) {
              let b_value = ${h===1?"b_data":"b_data[i]"};
              ${(()=>{let K=Math.floor(w/8),J="";for(let U=0;U<K;U++){let we=U*t.bits*4,$e=we+t.bits;J+=`
              ${R()}
              {${t.bits===2?`
                let half_word = b_value >> ${U*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${we}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${$e}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${_e}>(${Array.from({length:4},(ge,Me)=>`${_e}(b_value_lower[${Me}]), ${_e}(b_value_upper[${Me}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${_e}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(ge,Me)=>`${`dot(a_data${Me}, b_dequantized_values[${Me}])`}`).join(" + ")};
              }
              word_offset += ${8/f};`}return J})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${$}) {
            var output_value: ${Q.type.value} = ${Q.type.value}(0);
            for (var b = 0u; b < ${E}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${Q.setByIndices(`${Q.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${f};${h};${E};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:g,dataType:p}],dispatchGroup:{x:I},programUniforms:A}),getShaderSource:B}},R0=(e,t)=>{Zp(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Jp(e.inputs,t)):e.compute(Yp(e.inputs,t))},N0=e=>he(e)}),Xp,Qp,ef,tf,nf,rf,sf,af,D0,Xx=L(()=>{"use strict";te(),ie(),re(),Xp=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Qp=(e,t,n)=>{let i="";for(let r=t-1;r>=0;--r)i+=`
            k = i32(${e.indicesGet("indices",r)}) - ${Z("uniforms.pads",r,n)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${Z("uniforms.x_shape",r,t)})) {
              break;
            }
            offset += k * i32(${Z("uniforms.x_strides",r,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},ef=(e,t,n)=>{let i="";for(let r=t-1;r>=0;--r)i+=`
                k = i32(${e.indicesGet("indices",r)}) - ${Z("uniforms.pads",r,n)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${Z("uniforms.x_shape",r,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${Z("uniforms.x_shape",r,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${Z("uniforms.x_strides",r,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},tf=(e,t,n)=>{let i="";for(let r=t-1;r>=0;--r)i+=`
                k = i32(${e.indicesGet("indices",r)}) - ${Z("uniforms.pads",r,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${Z("uniforms.x_shape",r,t)})) {
                  k = i32(${Z("uniforms.x_shape",r,t)}) - 1;
                }
                offset += k * i32(${Z("uniforms.x_strides",r,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},nf=(e,t,n)=>{let i="";for(let r=t-1;r>=0;--r)i+=`
                k = i32(${e.indicesGet("indices",r)}) - ${Z("uniforms.pads",r,n)};
                if (k < 0)  {
                  k += i32(${Z("uniforms.x_shape",r,t)}]);
                }
                if (k >= i32(${Z("uniforms.x_shape",r,t)})) {
                  k -= i32(${Z("uniforms.x_shape",r,t)});
                }
                offset += k * i32(${Z("uniforms.x_strides",r,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},rf=(e,t,n)=>{switch(n.mode){case 0:return Qp(e,t,n.pads.length);case 1:return ef(e,t,n.pads.length);case 2:return tf(e,t,n.pads.length);case 3:return nf(e,t,n.pads.length);default:throw new Error("Invalid mode")}},sf=(e,t)=>{let n=O.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,r=O.size(n),s=[{type:12,data:r},{type:6,data:t.pads}],a=e.length>=3&&e[2].data;t.mode===0&&s.push({type:a?e[2].dataType:1,data:t.value}),s.push(...Y(e[0].dims,n));let o=["rank"],u=d=>{let p=V("output",e[0].dataType,n.length),f=D("x",e[0].dataType,i.length),h=f.type.value,g=rf(p,i.length,t),_=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&_.push({name:"constant_value",type:a?h:"f32"}),`
            ${d.registerUniforms(_).declareVariables(f,p)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${p.offsetToIndices("global_idx")};

            var value = ${h}(0);
            ${g}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${a}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(O.size(n)/64)},programUniforms:s}),getShaderSource:u}},af=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,r=e[0].dims.length,s=new Int32Array(2*r).fill(0);if(e.length>=4){let o=e[3].getBigInt64Array();for(let u=0;u<o.length;u++)s[Number(o[u])]=Number(n[u]),s[Number(o[u])+r]=Number(n[u+o.length])}else n.forEach((o,u)=>s[Number(u)]=Number(o));let a=[];return s.forEach(o=>a.push(o)),{mode:t.mode,value:i,pads:a}}else return t},D0=(e,t)=>{Xp(e.inputs);let n=af(e.inputs,t);e.compute(sf(e.inputs,n),{inputs:[0]})}}),Nn,Ds,Ms,Bs,Ls,of,uf,Us,Fs,M0,B0,Ws,L0,U0,js,F0,W0,j0,G0,Qx=L(()=>{"use strict";Ve(),te(),ie(),re(),Nn=e=>{if(xe.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Ds=(e,t,n)=>{let i=t.format==="NHWC",r=e.dims.slice();i&&r.splice(1,0,r.pop());let s=Object.hasOwnProperty.call(t,"dilations"),a=t.kernelShape.slice(),o=t.strides.slice(),u=s?t.dilations.slice():[],d=t.pads.slice();Qi.adjustPoolAttributes(n,r,a,o,u,d);let p=Qi.computePoolOutputShape(n,r,o,u,a,d,t.autoPad,t.ceilMode),f=Object.assign({},t);s?Object.assign(f,{kernelShape:a,strides:o,pads:d,dilations:u,cacheKey:t.cacheKey}):Object.assign(f,{kernelShape:a,strides:o,pads:d,cacheKey:t.cacheKey});let h=p.slice();return h.push(h.splice(1,1)[0]),[f,i?h:p]},Ms=(e,t)=>{let n=t.format==="NHWC",i=O.size(e),r=O.size(t.kernelShape),s=[{type:12,data:i},{type:12,data:r}],a=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let o=t.kernelShape[t.kernelShape.length-1],u=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],p=t.pads[t.pads.length-1],f=!!(d+p);s.push({type:12,data:o},{type:12,data:u},{type:12,data:d},{type:12,data:p}),a.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let h=!1;if(t.kernelShape.length===2){let g=t.kernelShape[t.kernelShape.length-2],_=t.strides[t.strides.length-2],$=t.pads[t.pads.length/2-2],E=t.pads[t.pads.length-2];h=!!($+E),s.push({type:12,data:g},{type:12,data:_},{type:12,data:$},{type:12,data:E}),a.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[s,a,!0,f,h]}else{if(n)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let o=O.computeStrides(t.kernelShape);s.push({type:12,data:o},{type:12,data:t.pads},{type:12,data:t.strides}),a.push({name:"kernelStrides",type:"u32",length:o.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let u=t.pads.reduce((d,p)=>d+p);return[s,a,!!u,!1,!1]}},Bs=(e,t,n,i,r,s,a,o,u,d,p,f)=>{let h=r.format==="NHWC",g=t.type.value,_=V("output",t.type.tensor,i);if(r.kernelShape.length<=2){let $="",E="",w="",b=n-(h?2:1);if(p?$=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${b}] < 0 || xIndices[${b}]
                      >= uniforms.x_shape[${b}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`:$=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${b}] = indices[${b}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${s}
                }`,r.kernelShape.length===2){let S=n-(h?3:2);f?E=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${S}] < 0 || xIndices[${S}] >= uniforms.x_shape[${S}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:E=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                `,w=`
              }
            `}return`
            ${e.registerUniforms(u).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var value = ${g}(${o});
              var pad = 0;
              ${E}
              ${$}
              ${w}
              ${a}

              output[global_idx] = value;
            }`}else{if(h)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let $=r.kernelShape.length,E=r.pads.length,w="";return d?w=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${s}
              }`:w=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${s}
            `,`
            ${e.registerUniforms(u).declareVariables(t,_)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${_.offsetToIndices("global_idx")};
              var xIndices = ${_.offsetToIndices("global_idx")};

              var offsets: array<u32, ${$}>;

              var value = ${g}(${o});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${$-1}u; j++) {
                  offsets[j] = offset / ${Z("uniforms.kernelStrides","j",$)};
                  offset -= offsets[j] * ${Z("uniforms.kernelStrides","j",$)};
                }
                offsets[${$-1}] = offset;

                isPad = false;
                for (var j = ${n-$}u; j < ${n}u; j++) {
                  xIndices[j] = indices[j] * ${Z("uniforms.strides",`j - ${n-$}u`,$)}
                    + offsets[j - ${n-$}u] - ${Z("uniforms.pads","j - 2u",E)};
                  ${w}
              }
              ${a}

              output[global_idx] = value;
            }`}},Ls=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,of=e=>`${Ls(e)};${e.countIncludePad}`,uf=e=>`${Ls(e)};${e.storageOrder};${e.dilations}`,Us=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Fs=(e,t,n,i)=>{let[r,s]=Ds(t,i,n),a=D("x",t.dataType,t.dims.length),o=a.type.value,u="value += x_val;",d="";r.countIncludePad?d+=`value /= ${o}(uniforms.kernelSize);`:d+=`value /= ${o}(i32(uniforms.kernelSize) - pad);`;let[p,f,h,g,_]=Ms(s,r);p.push(...Y(t.dims,s));let $=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${h};${g};${_}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(s)/64)},programUniforms:p}),getShaderSource:E=>Bs(E,a,t.dims.length,s.length,r,u,d,0,f,h,g,_)}},M0=e=>{let t=e.count_include_pad!==0,n=Us(e);if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let i={countIncludePad:t,...n,cacheKey:""};return{...i,cacheKey:of(i)}},B0=(e,t)=>{Nn(e.inputs),e.compute(Fs("AveragePool",e.inputs[0],!1,t))},Ws={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},L0=e=>{let t=e.format;return{format:t,...Ws,cacheKey:t}},U0=(e,t)=>{Nn(e.inputs),e.compute(Fs("GlobalAveragePool",e.inputs[0],!0,t))},js=(e,t,n,i)=>{let[r,s]=Ds(t,i,n),a=`
      value = max(x_val, value);
    `,o="",u=D("x",t.dataType,t.dims.length),d=["rank"],[p,f,h,g,_]=Ms(s,r);return p.push(...Y(t.dims,s)),{name:e,shaderCache:{hint:`${i.cacheKey};${h};${g};${_}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:s,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(O.size(s)/64)},programUniforms:p}),getShaderSource:$=>Bs($,u,t.dims.length,s.length,r,a,o,t.dataType===10?-65504:-1e5,f,h,g,_)}},F0=(e,t)=>{Nn(e.inputs),e.compute(js("MaxPool",e.inputs[0],!1,t))},W0=e=>{let t=e.storage_order,n=e.dilations,i=Us(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let r={storageOrder:t,dilations:n,...i,cacheKey:""};return{...r,cacheKey:uf(r)}},j0=e=>{let t=e.format;return{format:t,...Ws,cacheKey:t}},G0=(e,t)=>{Nn(e.inputs),e.compute(js("GlobalMaxPool",e.inputs[0],!0,t))}}),lf,df,q0,V0,e3=L(()=>{"use strict";te(),ie(),ke(),re(),lf=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((n,i)=>n===e[2].dims[i]).reduce((n,i)=>n&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((r,s)=>s===t.axis||r===e[0].dims[s]).reduce((r,s)=>r&&s,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let n=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/i)||t.blockSize>Math.ceil(n/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},df=(e,t)=>{let n=O.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,r=i===3,s=e[0].dims,a=e[1].dataType,o=O.size(s),u=i===3||i===2,d=u?[Math.ceil(O.size(e[0].dims)/4)]:e[0].dims,p=e[1].dims,f=e.length>2?e[2]:void 0,h=f?u?[Math.ceil(O.size(f.dims)/4)]:f.dims:void 0,g=p.length===0||p.length===1&&p[0]===1,_=g===!1&&p.length===1,$=Se(o),E=g&&(!u||$===4),w=E?$:1,b=E&&!u?$:1,S=D("input",u?12:i,d.length,b),k=D("scale",a,p.length),I=f?D("zero_point",u?12:i,h.length):void 0,A=V("output",a,s.length,w),z=[S,k];I&&z.push(I);let x=[d,p];f&&x.push(h);let M=[{type:12,data:o/w},{type:12,data:n},{type:12,data:t.blockSize},...Y(...x,s)],B=W=>{let j=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${W.registerUniforms(j).declareVariables(...z,A)}
      ${W.mainStart()}
          ${W.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${A.offsetToIndices("global_idx")};

          // Set input x
          ${u?`
            let input = ${S.getByOffset("global_idx / 4")};
            let x_vec = ${r?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${w===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${S.getByOffset("global_idx")};`};

          // Set scale input
          ${g?`let scale_value= ${k.getByOffset("0")}`:_?`
            let scale_index = ${A.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${k.getByOffset("scale_index")};`:`
            var scale_indices: ${k.type.indices} = output_indices;
            let index = ${k.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${k.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${k.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${I?g?u?`
                let zero_point_input = ${I.getByOffset("0")};
                let zero_point_vec =  ${r?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${I.getByOffset("0")}`:_?u?`
                let zero_point_index = ${A.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${I.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${r?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${A.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${I.getByOffset("zero_point_index")};`:u?`
                let zero_point_offset = ${k.indicesToOffset("scale_indices")};
                let zero_point_input = ${I.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${r?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${I.getByIndices("scale_indices")};`:`let zero_point_value = ${u?r?"i32":"u32":S.type.value}(0);`};
      // Compute and write output
      ${A.setByOffset("global_idx",`${A.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:I?["rank","rank","rank"]:["rank","rank"]},getShaderSource:B,getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:Math.ceil(o/w/64),y:1,z:1},programUniforms:M})}},q0=(e,t)=>{lf(e.inputs,t),e.compute(df(e.inputs,t))},V0=e=>he({axis:e.axis,blockSize:e.blockSize})}),cf,pf,H0,t3=L(()=>{"use strict";Ve(),te(),re(),cf=(e,t,n)=>{let i=e===t,r=e<t&&n<0,s=e>t&&n>0;if(i||r||s)throw new Error("Range these inputs' contents are invalid.")},pf=(e,t,n,i)=>{let r=Math.abs(Math.ceil((t-e)/n)),s=[r],a=r,o=[{type:12,data:a},{type:i,data:e},{type:i,data:n},...Y(s)],u=d=>{let p=V("output",i,s.length),f=p.type.value,h=[{name:"outputSize",type:"u32"},{name:"start",type:f},{name:"delta",type:f}];return`
        ${d.registerUniforms(h).declareVariables(p)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${f}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:u,getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:o})}},H0=e=>{let t=0,n=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),xe.webgpu.validateInputContent&&cf(t,n,i),e.compute(pf(t,n,i,e.inputs[0].dataType),{inputs:[]})}}),ff,hf,K0,Z0,n3=L(()=>{"use strict";te(),ie(),ke(),re(),ff=(e,t,n,i)=>{if(e!=="none"&&i!=="i32"&&i!=="u32"&&i!=="f32")throw new Error(`Input ${i} is not supported with reduction ${e}.`);let r=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,s=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${n};`;case"add":return i==="i32"||i==="u32"?`atomicAdd(&${t}, bitcast<${i}>(${n}));`:`
              ${r}bitcast<${i}>(oldValue) + (${n})${s}`;case"max":return i==="i32"||i==="u32"?`atomicMax(&${t}, bitcast<${i}>(${n}));`:`
                ${r}max(bitcast<f32>(oldValue), (${n}))${s}`;case"min":return i==="i32"||i==="u32"?`atomicMin(&${t}, bitcast<${i}>(${n}));`:`${r}min(bitcast<${i}>(oldValue), (${n}))${s}`;case"mul":return`${r}(bitcast<${i}>(oldValue) * (${n}))${s}`;default:throw new Error(`Reduction ${e} is not supported.`)}},hf=(e,t)=>{let n=e[0].dims,i=e[1].dims,r=n,s=1,a=Math.ceil(O.sizeToDimension(i,i.length-1)/s),o=i[i.length-1],u=O.sizeFromDimension(n,o),d=[{type:12,data:a},{type:12,data:o},{type:12,data:u},...Y(e[1].dims,e[2].dims,r)],p=f=>{let h=D("indices",e[1].dataType,e[1].dims.length),g=D("updates",e[2].dataType,e[2].dims.length,s),_=t.reduction!=="none"&&t.reduction!==""?bm("output",e[0].dataType,r.length):V("output",e[0].dataType,r.length,s);return`
      ${f.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(h,g,_)}
      ${f.mainStart()}
        ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${ff(t.reduction,"output[data_offset + i]","value",_.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:d}),getShaderSource:p}},K0=e=>he({reduction:e.reduction}),Z0=(e,t)=>{e.compute(hf(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),mf,gf,yf,Gs,_f,wf,bf,$f,vf,xf,Ef,Sf,qs,kf,Tf,If,Af,Cf,Y0,J0,i3=L(()=>{"use strict";te(),ie(),ke(),re(),mf=(e,t)=>{if(e.every(n=>n>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},gf=(e,t,n)=>{t.every(r=>r>=0&&r<n||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(n).fill(1);return t.forEach((r,s)=>i[r]=e[s]),i},yf=(e,t,n,i,r,s)=>{let[a,o,u]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(a>0&&e.length>a&&e[a].dims.length>0)e[a].getFloat32Array().forEach(p=>s.push(p));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0){if(e[o].getFloat32Array().forEach(p=>i.push(p)),i.length!==0&&i.length!==d&&n>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");mf(i,t),t.axes.length>0&&gf(i,t.axes,d).forEach((p,f)=>i[f]=p)}if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0&&(e[u].getBigInt64Array().forEach(p=>r.push(Number(p))),r.length!==0&&r.length!==d&&n>=18&&r.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(r.length!==0&&r.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof r<"u"&&i.length>0&&r.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},Gs=(e,t,n,i)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${i}(big / (${n}));
  let fract = ${i}(big % (${n})) / ${i}(${n});
  return whole + fract;
`,_f=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Gs("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Gs("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",wf=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",bf=(e,t,n)=>{let i=new Array(n).fill(0).concat(new Array(n).fill(1)),r=e.length===0?i:e.slice();return t.length>0?(t.forEach((s,a)=>{i[s]=r[a],i[a+n]=r[t.length+a]}),i):r},$f=(e,t,n,i)=>{let r=[];if(n.length>0)if(i.length>0){if(e.forEach(s=>r.push(s)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((s,a)=>r[s]=n[a])}else n.forEach(s=>r.push(s));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");r=e.map((s,a)=>Math.round(s*t[a]))}return r},vf=(e,t,n)=>{let i=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(s=>t[s]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(s=>t[s]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let r=e.slice();return n.axes.length>0?(n.axes.forEach(s=>t[s]=i),n.axes.forEach(s=>r[s]=Math.round(e[s]*t[s]))):(t.fill(i,0,t.length),r.forEach((s,a)=>r[a]=Math.round(s*t[a]))),r},xf=(e,t,n,i,r)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${n.length}> {
      var original_indices: array<${e.type.value}, ${n.length}>;
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${Z("uniforms.scales","i",i)};
        var roi_low = ${Z("uniforms.roi","i",r)};
        var roi_hi = ${Z("uniforms.roi",`i + ${t.length}`,r)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${Z("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${Z("uniforms.output_shape","i",n.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Ef=(e,t,n,i,r,s,a)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${Z("uniforms.scales","i",r)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${Z("uniforms.roi","i",s)};
          var roi_hi = ${Z("uniforms.roi",`i + ${n.length}`,s)};
          var input_shape_i = ${Z("uniforms.input_shape","i",n.length)};
          var output_shape_i = ${Z("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${a} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,Sf=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${Z("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,qs=(e,t,n,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",n,"batch")};
`:"",kf=(e,t,n,i,r)=>{let[s,a,o,u]=n.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",a,`max(0, min(row, ${n[a]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(col, ${n[o]} - 1))`)};
      ${qs(e,u,s,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${a}];
      var col:${d} = originalIndices[${o}];
      ${i?`if (row < 0 || row > (${n[a]} - 1) || col < 0 || col > (${n[o]} - 1)) {
        return ${r};
      }`:""};
      row = max(0, min(row, ${n[a]} - 1));
      col = max(0, min(col, ${n[o]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${n.length>2?`u32(originalIndices[${u}])`:"0"};
      var batch: u32 =  ${n.length>2?`u32(originalIndices[${s}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Tf=(e,t,n,i,r,s,a,o,u,d)=>{let p=n.length===2,f=!0,[h,g]=p?[0,1]:f?[2,3]:[1,2],_=e.type.value,$=E=>{let w=E===h?"row":"col";return`
      fn ${w}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${_} {
        var output_index = ${t.indicesGet("output_indices",E)};
        var originalIdx: ${_} = getOriginalCoordinateFromResizedCoordinate(output_index, ${r[E]},
        ${i[E]}, ${n[E]}, ${s[E]}, ${s[E]} + ${n.length});
        var fractOriginalIdx: ${_} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${o} && (originalIdx < 0 || originalIdx > (${n[E]} - 1))) {
          return ${u};
        }
        var data: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${w}: ${_} = originalIdx + ${_}(i);
          if (${w} < 0 || ${w} >= ${n[E]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:o?`return ${u};`:`${w} = max(0, min(${w}, ${n[E]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",E,`u32(${w})`)};
          data[i + 1] = ${E===h?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${$(h)};
    ${$(g)};
  fn getCubicInterpolationCoefs(s: ${_}) -> array<${_}, 4> {
    var absS = abs(s);
    var coeffs: array<${_}, 4> = array<${_}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${_} = 1.0 - absS;
    var twoMinusAbsS: ${_} = 2.0 - absS;
    var onePlusAbsS: ${_} = 1.0 + absS;
    coeffs[0] = ((${a} * onePlusAbsS - 5 * ${a}) * onePlusAbsS + 8 * ${a}) * onePlusAbsS - 4 * ${a};
    coeffs[1] = ((${a} + 2) * absS - (${a} + 3)) * absS * absS + 1;
    coeffs[2] = ((${a} + 2) * oneMinusAbsS - (${a} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${a} * twoMinusAbsS - 5 * ${a}) * twoMinusAbsS + 8 * ${a}) * twoMinusAbsS - 4 * ${a};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${_}, 4>, coefs: array<${_}, 4>) -> ${_} {
    var coefsSum: ${_} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${_} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},If=(e,t,n,i,r)=>{let[s,a,o,u,d]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",a,`max(0, min(depth, ${n[a]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(height, ${n[o]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(width, ${n[u]} - 1))`)};
      ${qs(e,d,s,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${p} = originalIndices[${a}];
      var height:${p} = originalIndices[${o}];
      var width:${p} = originalIndices[${u}];
      ${i?`if (depth < 0 || depth > (${n[a]} - 1) || height < 0 || height > (${n[o]} - 1) || width < 0 || (width > ${n[u]} - 1)) {
      return ${r};
        }`:""};

    depth = max(0, min(depth, ${n[a]} - 1));
      height = max(0, min(height, ${n[o]} - 1));
      width = max(0, min(width, ${n[u]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${n.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${n.length>3?`u32(originalIndices[${s}])`:"0"};

      var x111: ${p} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${p} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${p} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${p} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${p} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${p} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${p} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${p} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${p} = abs(depth - ${p}(depth1));
      var dx2: ${p} = abs(${p}(depth2) - depth);
      var dy1: ${p} = abs(height - ${p}(height1));
      var dy2: ${p} = abs(${p}(height2) - height);
      var dz1: ${p} = abs(width - ${p}(width1));
      var dz2: ${p} = abs(${p}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},Af=(e,t,n,i,r,s)=>{let a=e.dims,o=bf(s,t.axes,a.length),u=$f(a,i,r,t.axes),d=i.slice();i.length===0&&(d=a.map((b,S)=>b===0?1:u[S]/b),t.keepAspectRatioPolicy!=="stretch"&&(u=vf(a,d,t)));let p=V("output",e.dataType,u.length),f=D("input",e.dataType,a.length),h=O.size(u),g=a.length===u.length&&a.every((b,S)=>b===u[S]),_=t.coordinateTransformMode==="tf_crop_and_resize",$=t.extrapolationValue,E=f.type.value,w=b=>`
      ${g?"":`
      ${_f(t.coordinateTransformMode,E)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${Sf(f,a)};
              ${wf(t.nearestMode,n,E)};
              ${Ef(f,p,a,u,d.length,o.length,_)};
              `;case"linear":return`
              ${xf(p,a,u,d.length,o.length)};
              ${(()=>{if(a.length===2||a.length===4)return`${kf(f,p,a,_,$)}`;if(a.length===3||a.length===5)return`${If(f,p,a,_,$)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(a.length===2||a.length===4)return`${Tf(f,p,a,u,d,o,t.cubicCoeffA,_,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${b.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",o.length).declareVariables(f,p)}
      ${b.mainStart()}
        ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${g?"output[global_idx] = input[global_idx];":`
        let output_indices = ${p.offsetToIndices("global_idx")};
        var input_indices: ${f.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${f.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${a.length===2||a.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${n}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${r.length>0?r:""}|${o.length>0?o:""}|${g}|${t.mode==="nearest"?a.length:a}`,inputDependencies:["rank"]},getShaderSource:w,getRunData:()=>({outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},{type:1,data:d},{type:1,data:o},...Y(a,u)]})}},Cf=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},Y0=(e,t)=>{let n=[],i=[],r=[],s=Cf(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");yf(e.inputs,t,s,n,i,r),e.compute(Af(e.inputs[0],t,s,n,i,r),{inputs:[0]})},J0=e=>{let t=e.antialias,n=e.axes,i=e.coordinateTransformMode,r=e.cubicCoeffA,s=e.excludeOutside!==0,a=e.extrapolationValue,o=e.keepAspectRatioPolicy,u=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return he({antialias:t,axes:n,coordinateTransformMode:i,cubicCoeffA:r,excludeOutside:s,extrapolationValue:a,keepAspectRatioPolicy:o,mode:u,nearestMode:d})}}),zf,Of,X0,r3=L(()=>{"use strict";te(),ie(),re(),zf=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],n=e[1],i=e[2];if(t.dataType!==n.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(n.dims.length!==3&&n.dims.length!==2)throw new Error("Skip must be 2D or 3D");let r=t.dims[t.dims.length-1],s=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==r)throw new Error("Skip must have the same hidden size as input");if(n.dims[n.dims.length-2]!==s)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==r)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let a=e[3];if(a.dims.length!==1)throw new Error("Beta must be 1D");if(a.dims[a.dims.length-1]!==r)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let a=e[4];if(a.dims.length!==1)throw new Error("Bias must be 1D");if(a.dims[a.dims.length-1]!==r)throw new Error("Bias must have the same hidden size as input")}},Of=(e,t,n,i)=>{let r=t.simplified,s=e[0].dims,a=O.size(s),o=s,u=a,d=s.slice(-1)[0],p=i?s.slice(0,-1).concat(1):[],f=!r&&e.length>3,h=e.length>4,g=i&&n>1,_=i&&n>2,$=n>3,E=64,w=Se(d),b=[{type:12,data:u},{type:12,data:w},{type:12,data:d},{type:1,data:t.epsilon}],S=I=>{let A=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],z=[D("x",e[0].dataType,e[0].dims,w),D("skip",e[1].dataType,e[1].dims,w),D("gamma",e[2].dataType,e[2].dims,w)];f&&z.push(D("beta",e[3].dataType,e[3].dims,w)),h&&z.push(D("bias",e[4].dataType,e[4].dims,w)),z.push(V("output",e[0].dataType,o,w)),g&&z.push(V("mean_output",1,p)),_&&z.push(V("inv_std_output",1,p)),$&&z.push(V("input_skip_bias_sum",e[0].dataType,o,w));let x=ze(e[0].dataType),M=ze(1,w);return`

      ${I.registerUniforms(A).declareVariables(...z)}
      var<workgroup> sum_shared : array<${M}, ${E}>;
      var<workgroup> sum_squared_shared : array<${M}, ${E}>;

      ${I.mainStart([E,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${E};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${E};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${E-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${h?"bias[offset1d + i]":x+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${$?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${gn(x,w,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${E};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Rt("sum",w)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Rt("square_sum",w)} / f32(uniforms.hidden_size) ${r?"":"- mean * mean"} + uniforms.epsilon);
        ${g?"mean_output[global_idx] = mean;":""}
        ${_?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${r?"":`- ${x}(mean)`}) *
            ${x}(inv_std_dev) * gamma[offset1d + i]
            ${f?"+ beta[offset1d + i]":""};
        }
      }`},k=[{dims:o,dataType:e[0].dataType}];return n>1&&k.push({dims:p,dataType:1}),n>2&&k.push({dims:p,dataType:1}),n>3&&k.push({dims:s,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${w};${g};${_};${$}`,inputDependencies:e.map((I,A)=>"type")},getShaderSource:S,getRunData:()=>({outputs:k,dispatchGroup:{x:Math.ceil(u/d)},programUniforms:b})}},X0=(e,t)=>{zf(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(Of(e.inputs,t,e.outputCount,!1),{outputs:n})}}),Pf,Dn,Rf,Vs,Nf,Df,Q0,ey,s3=L(()=>{"use strict";te(),ie(),ke(),re(),Pf=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((n,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},Dn=(e,t)=>{let n=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>n.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>n.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return n},Rf=(e,t)=>{if(e.length>1){let n=Dn(e,1),i=Dn(e,2),r=Dn(e,3);return r.length===0&&(r=[...Array(e[0].dims.length).keys()]),he({starts:n,ends:i,axes:r})}else return t},Vs=(e,t,n,i,r)=>{let s=e;return e<0&&(s+=n[i[t]]),r[t]<0?Math.max(0,Math.min(s,n[i[t]]-1)):Math.max(0,Math.min(s,n[i[t]]))},Nf=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${n.length-1}; i >= 0; i--) {
            let input_shape_i = ${Z("uniforms.input_shape","i",n.length)};
            let steps_i = ${Z("uniforms.steps","i",n.length)};
            let signs_i = ${Z("uniforms.signs","i",n.length)};
            let starts_i = ${Z("uniforms.starts","i",n.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Df=(e,t)=>{let n=e[0].dims,i=O.size(n),r=t.axes.length>0?O.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],s=Dn(e,4);s.forEach(w=>w!==0||(()=>{throw new Error("step cannot be 0")})),s.length===0&&(s=Array(r.length).fill(1));let a=t.starts.map((w,b)=>Vs(w,b,n,r,s)),o=t.ends.map((w,b)=>Vs(w,b,n,r,s));if(r.length!==a.length||r.length!==o.length)throw new Error("start, ends and axes should have the same number of elements");if(r.length!==n.length)for(let w=0;w<n.length;++w)r.includes(w)||(a.splice(w,0,0),o.splice(w,0,n[w]),s.splice(w,0,1));let u=s.map(w=>Math.sign(w));s.forEach((w,b,S)=>{if(w<0){let k=(o[b]-a[b])/w,I=a[b],A=I+k*s[b];a[b]=A,o[b]=I,S[b]=-w}});let d=n.slice(0);r.forEach((w,b)=>{d[w]=Math.ceil((o[w]-a[w])/s[w])});let p={dims:d,dataType:e[0].dataType},f=V("output",e[0].dataType,d.length),h=D("input",e[0].dataType,e[0].dims.length),g=O.size(d),_=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:a.length},{name:"signs",type:"i32",length:u.length},{name:"steps",type:"u32",length:s.length}],$=[{type:12,data:g},{type:12,data:a},{type:6,data:u},{type:12,data:s},...Y(e[0].dims,d)],E=w=>`
      ${w.registerUniforms(_).declareVariables(h,f)}
        ${Nf(h,f,n)}
        ${w.mainStart()}
          ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${f.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${f.setByOffset("global_idx",h.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${u.length}_${a.length}_${s.length}`,inputDependencies:["rank"]},getShaderSource:E,getRunData:()=>({outputs:[p],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:$})}},Q0=(e,t)=>{Pf(e.inputs,t);let n=Rf(e.inputs,t);e.compute(Df(e.inputs,n),{inputs:[0]})},ey=e=>{let t=e.starts,n=e.ends,i=e.axes;return he({starts:t,ends:n,axes:i})}}),Mf,Bf,ty,ny,a3=L(()=>{"use strict";te(),ie(),ke(),Nt(),re(),Mf=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Bf=(e,t)=>{let n=e.inputs[0],i=n.dims,r=O.size(i),s=i.length,a=O.normalizeAxis(t.axis,s),o=a<i.length-1,u,d=[];o?(d=Array.from({length:s},(z,x)=>x),d[a]=s-1,d[s-1]=a,u=e.compute(Ge(n,d),{inputs:[n],outputs:[-1]})[0]):u=n;let p=u.dims,f=p[s-1],h=r/f,g=Se(f),_=f/g,$=64;h===1&&($=256);let E=(z,x)=>x===4?`max(max(${z}.x, ${z}.y), max(${z}.z, ${z}.w))`:x===2?`max(${z}.x, ${z}.y)`:x===3?`max(max(${z}.x, ${z}.y), ${z}.z)`:z,w=D("x",u.dataType,u.dims,g),b=V("result",u.dataType,u.dims,g),S=w.type.value,k=ze(u.dataType)==="f32"?`var threadMax = ${S}(-3.4028234663852886e+38f);`:`var threadMax = ${S}(-65504.0h);`,I=z=>`
      var<workgroup> rowMaxShared : ${S};
      var<workgroup> rowSumShared : ${S};
      var<workgroup> threadShared : array<${S}, ${$}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${S} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${S}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${z.registerUniform("packedCols","i32").declareVariables(w,b)}
      ${z.mainStart($)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${$};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${k}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${S}(${E("threadShared[0]",g)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${S}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${S}(${Rt("threadShared[0]",g)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${S}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,A=e.compute({name:"Softmax",shaderCache:{hint:`${g};${$}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:p,dataType:u.dataType}],dispatchGroup:{x:h},programUniforms:[{type:6,data:_}]}),getShaderSource:I},{inputs:[u],outputs:[o?-1:0]})[0];o&&e.compute(Ge(A,d),{inputs:[A]})},ty=(e,t)=>{Mf(e.inputs),Bf(e,t)},ny=e=>he({axis:e.axis})}),Hs,Lf,Uf,Ff,iy,o3=L(()=>{"use strict";te(),ie(),re(),Hs=e=>Array.from(e.getBigInt64Array(),Number),Lf=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Hs(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Uf=(e,t)=>{let n=[];for(let i=0;i<e.length;++i)n.push(e[i]*t[i]);return n},Ff=(e,t)=>{let n=e[0].dims,i=t??Hs(e[1]),r=Uf(n,i),s=O.size(r),a=e[0].dataType,o=D("input",a,n.length),u=V("output",a,r.length),d=p=>`
      const inputShape = ${o.indices(...n)};
      ${p.registerUniform("output_size","u32").declareVariables(o,u)}
      ${p.mainStart()}
      ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${u.offsetToIndices("global_idx")};
      var input_indices: ${o.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${o.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${u.indicesGet("output_indices","i")}  % input_dim_i;

        ${o.indicesSet("input_indices","i","input_dim_value")}
      }
      ${u.setByOffset("global_idx",o.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:[{type:12,data:s},...Y(e[0].dims,r)]}),getShaderSource:d}},iy=e=>{Lf(e.inputs),e.compute(Ff(e.inputs),{inputs:[0]})}}),Wf,jf,ry,u3=L(()=>{"use strict";te(),ie(),re(),Wf=(e,t,n,i,r)=>{let s=V("output_data",r,n.length,4),a=D("a_data",t[1].dataType,t[1].dims.length,4),o=D("b_data",t[2].dataType,t[2].dims.length,4),u=D("c_data",t[0].dataType,t[0].dims.length,4),d,p=(f,h,g)=>`select(${h}, ${f}, ${g})`;if(!i)d=s.setByOffset("global_idx",p(a.getByOffset("global_idx"),o.getByOffset("global_idx"),u.getByOffset("global_idx")));else{let f=(h,g,_="")=>{let $=`a_data[index_a${g}][component_a${g}]`,E=`b_data[index_b${g}][component_b${g}]`,w=`bool(c_data[index_c${g}] & (0xffu << (component_c${g} * 8)))`;return`
            let output_indices${g} = ${s.offsetToIndices(`global_idx * 4u + ${g}u`)};
            let offset_a${g} = ${a.broadcastedIndicesToOffset(`output_indices${g}`,s)};
            let offset_b${g} = ${o.broadcastedIndicesToOffset(`output_indices${g}`,s)};
            let offset_c${g} = ${u.broadcastedIndicesToOffset(`output_indices${g}`,s)};
            let index_a${g} = offset_a${g} / 4u;
            let index_b${g} = offset_b${g} / 4u;
            let index_c${g} = offset_c${g} / 4u;
            let component_a${g} = offset_a${g} % 4u;
            let component_b${g} = offset_b${g} % 4u;
            let component_c${g} = offset_c${g} % 4u;
            ${h}[${g}] = ${_}(${p($,E,w)});
          `};r===9?d=`
            var data = vec4<u32>(0);
            ${f("data",0,"u32")}
            ${f("data",1,"u32")}
            ${f("data",2,"u32")}
            ${f("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${f("output_data[global_idx]",0)}
            ${f("output_data[global_idx]",1)}
            ${f("output_data[global_idx]",2)}
            ${f("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(u,a,o,s)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},jf=e=>{let t=e[1].dims,n=e[2].dims,i=e[0].dims,r=e[1].dataType,s=!(O.areEqual(t,n)&&O.areEqual(n,i)),a=t,o=O.size(t);if(s){let d=bn.calcShape(bn.calcShape(t,n,!1),i,!1);if(!d)throw new Error("Can't perform where op on the given tensors");a=d,o=O.size(a)}let u=Math.ceil(o/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>Wf(d,e,a,s,r),getRunData:()=>({outputs:[{dims:a,dataType:r}],dispatchGroup:{x:Math.ceil(o/64/4)},programUniforms:[{type:12,data:u},...Y(i,t,n,a)]})}},ry=e=>{e.compute(jf(e.inputs))}}),sy,l3=L(()=>{"use strict";vx(),oo(),xx(),Ex(),Sx(),kx(),Tx(),Ox(),Rx(),Nx(),Dx(),Mx(),Bx(),Lx(),Ux(),Fx(),Wx(),jx(),Gx(),qx(),Vx(),Hx(),Kx(),Zx(),Yx(),Jx(),E0(),Xx(),Qx(),e3(),t3(),n3(),ao(),i3(),A0(),r3(),s3(),a3(),T0(),o3(),Nt(),uo(),u3(),sy=new Map([["Abs",[Zm]],["Acos",[Ym]],["Acosh",[Jm]],["Add",[Og]],["ArgMax",[qm,_a]],["ArgMin",[Gm,_a]],["Asin",[Xm]],["Asinh",[Qm]],["Atan",[eg]],["Atanh",[tg]],["Attention",[Vm]],["AveragePool",[B0,M0]],["BatchNormalization",[Hm]],["BiasAdd",[Km]],["BiasSplitGelu",[zg]],["Cast",[ig,ng]],["Ceil",[sg]],["Clip",[rg]],["Concat",[Wg,jg]],["Conv",[Ea,xa]],["ConvTranspose",[Qg,Xg]],["Cos",[ag]],["Cosh",[og]],["CumSum",[e0,t0]],["DepthToSpace",[n0,i0]],["DequantizeLinear",[q0,V0]],["DFT",[r0,s0]],["Div",[Pg]],["Einsum",[a0,o0]],["Elu",[ug,qn]],["Equal",[Rg]],["Erf",[lg]],["Exp",[dg]],["Expand",[u0]],["FastGelu",[l0]],["Floor",[cg]],["FusedConv",[Ea,xa]],["Gather",[c0,d0]],["GatherElements",[y0,g0]],["GatherBlockQuantized",[h0,m0]],["GatherND",[p0,f0]],["Gelu",[pg]],["Gemm",[w0,_0]],["GlobalAveragePool",[U0,L0]],["GlobalMaxPool",[G0,j0]],["Greater",[Bg]],["GreaterOrEqual",[Ug]],["GridSample",[b0,$0]],["GroupQueryAttention",[C0]],["HardSigmoid",[bg,wg]],["HardSwish",[$g]],["InstanceNormalization",[z0]],["LayerNormalization",[O0]],["LeakyRelu",[fg,qn]],["Less",[Lg]],["LessOrEqual",[Fg]],["Log",[Ag]],["MatMul",[P0]],["MatMulNBits",[R0,N0]],["MaxPool",[F0,W0]],["Mul",[Ng]],["MultiHeadAttention",[x0,v0]],["Neg",[mg]],["Not",[hg]],["Pad",[D0]],["Pow",[Dg]],["QuickGelu",[Cg,qn]],["Range",[H0]],["Reciprocal",[gg]],["ReduceMin",[Lm]],["ReduceMean",[Rm]],["ReduceMax",[Bm]],["ReduceSum",[Fm]],["ReduceProd",[Um]],["ReduceL1",[Nm]],["ReduceL2",[Dm]],["ReduceLogSum",[jm]],["ReduceLogSumExp",[Mm]],["ReduceSumSquare",[Wm]],["Relu",[yg]],["Resize",[Y0,J0]],["RotaryEmbedding",[I0]],["ScatterND",[Z0,K0]],["Sigmoid",[_g]],["Sin",[vg]],["Sinh",[xg]],["Slice",[Q0,ey]],["SkipLayerNormalization",[X0]],["Split",[S0,k0]],["Sqrt",[Eg]],["Softmax",[ty,ny]],["Sub",[Mg]],["Tan",[Sg]],["Tanh",[kg]],["ThresholdedRelu",[Ig,qn]],["Tile",[iy]],["Transpose",[vm,xm]],["Where",[ry]]])}),ay,d3=L(()=>{"use strict";Ve(),wt(),re(),ay=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,i,r){qe(e.programInfo.name);let s=this.backend.device,a=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let o=[];for(let d of t)o.push({binding:o.length,resource:{buffer:d.buffer}});for(let d of n)o.push({binding:o.length,resource:{buffer:d.buffer}});r&&o.push({binding:o.length,resource:r});let u=s.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:o,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:u,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}a.setPipeline(e.computePipeline),a.setBindGroup(0,u),a.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ue(e.programInfo.name)}dispose(){}build(e,t){qe(e.name);let n=this.backend.device,i=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{n.features.has(d.feature)&&i.push(`enable ${d.extension};`)});let r=$m(t,this.backend.device.limits),s=e.getShaderSource(r),a=`${i.join(`
`)}
${r.additionalImplementations}
${s}`,o=n.createShaderModule({code:a,label:e.name});de("verbose",()=>`[WebGPU] ${e.name} shader code: ${a}`);let u=n.createComputePipeline({compute:{module:o,entryPoint:"main"},layout:"auto",label:e.name});return Ue(e.name),{programInfo:e,computePipeline:u,uniformVariablesInfo:r.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,n=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,r=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=r&&n<=r&&i<=r)return[t,n,i];let s=t*n*i,a=Math.ceil(Math.sqrt(s));if(a>r){if(a=Math.ceil(Math.cbrt(s)),a>r)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[a,a,a]}else return[a,a,1]}}}),oy={};vn(oy,{WebGpuBackend:()=>uy});var Gf,qf,Vf,uy,c3=L(()=>{"use strict";Ve(),te(),wt(),gm(),bx(),l3(),d3(),Gf=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let i=0;i<e.length;++i){let r=e[i].dataType;switch(t[i]){case"none":{n.push("");break}case"type":{n.push(`${r}`);break}case"rank":{let s=e[i].dims.length;n.push(`${r};${s}`);break}case"dims":{let s=e[i].dims.join(",");n.push(`${r};${s}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return n.join("|")},qf=(e,t,n)=>{var r,s;let i=e.name;return(r=e.shaderCache)!=null&&r.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+n+`:${Gf(t,((s=e.shaderCache)==null?void 0:s.inputDependencies)??new Array(t.length).fill("dims"))}`,i},Vf=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},uy=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},r=o=>t.features.has(o)&&n.push(o)&&!0;r("chromium-experimental-timestamp-query-inside-passes")||r("timestamp-query"),r("shader-f16"),r("subgroups"),this.device=await t.requestDevice(i);let s=t,a=t.info??(typeof s.requestAdapterInfo=="function"?await s.requestAdapterInfo():void 0);this.adapterInfo=new Vf(a),this.gpuDataManager=wm(this),this.programManager=new ay(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,no(e.logLevel,!!e.debug),this.device.onuncapturederror=o=>{o.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${o.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){var e;typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&((e=this.env)!=null&&e.webgpu)&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;qe(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var i;let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let r=0;r<t.length/2;r++){let s=n[r],a=s.kernelId,o=this.kernels.get(a),u=o.kernelType,d=o.kernelName,p=s.programName,f=s.inputTensorViews,h=s.outputTensorViews,g=t[r*2],_=t[r*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=g);let $=Number(g-this.queryTimeBase),E=Number(_-this.queryTimeBase);if(!Number.isSafeInteger($)||!Number.isSafeInteger(E))throw new RangeError("incorrect timestamp range");if((i=this.env.webgpu.profiling)!=null&&i.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:f.map(w=>({dims:w.dims,dataType:_t(w.dataType)})),outputsMetadata:h.map(w=>({dims:w.dims,dataType:_t(w.dataType)})),kernelId:a,kernelType:u,kernelName:d,programName:p,startTime:$,endTime:E});else{let w="";f.forEach((S,k)=>{w+=`input[${k}]: [${S.dims}] | ${_t(S.dataType)}, `});let b="";h.forEach((S,k)=>{b+=`output[${k}]: [${S.dims}] | ${_t(S.dataType)}, `}),console.log(`[profiling] kernel "${a}|${u}|${d}|${p}" ${w}${b}start time: ${$} ns, execution time: ${E-$} ns`)}Yn("GPU",`${p}::${g}::${_}`)}e.unmap(),this.pendingQueries.delete(e)}),Ue()}run(e,t,n,i,r,s){qe(e.name);let a=[];for(let b=0;b<t.length;++b){let S=t[b].data;if(S===0)continue;let k=this.gpuDataManager.get(S);if(!k)throw new Error(`no GPU data for input: ${S}`);a.push(k)}let{outputs:o,dispatchGroup:u,programUniforms:d}=e.getRunData(t),p=n.length===0?o.map((b,S)=>S):n;if(p.length!==o.length)throw new Error(`Output size ${p.length} must be equal to ${o.length}.`);let f=[],h=[];for(let b=0;b<o.length;++b){if(!Number.isInteger(p[b])||p[b]<-3||p[b]>=s)throw new Error(`Invalid output index: ${p[b]}`);if(p[b]===-3)continue;let S=p[b]===-1,k=p[b]===-2,I=S||k?r(o[b].dataType,o[b].dims):i(p[b],o[b].dataType,o[b].dims);if(f.push(I),I.data===0)continue;let A=this.gpuDataManager.get(I.data);if(!A)throw new Error(`no GPU data for output: ${I.data}`);if(S&&this.temporaryData.push(A),k){let z=this.kernelPersistentData.get(this.currentKernelId);z||(z=[],this.kernelPersistentData.set(this.currentKernelId,z)),z.push(A)}h.push(A)}if(a.length!==t.length||h.length!==f.length){if(h.length===0)return Ue(e.name),f;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let g;if(d){let b=0,S=[];d.forEach(z=>{let x=typeof z.data=="number"?[z.data]:z.data;if(x.length===0)return;let M=z.type===10?2:4,B,W;z.type===10?(W=x.length>4?16:x.length>2?8:x.length*M,B=x.length>4?16:M*x.length):(W=x.length<=2?x.length*M:16,B=16),b=Math.ceil(b/W)*W,S.push(b);let j=z.type===10?8:4;b+=x.length>4?Math.ceil(x.length/j)*B:x.length*M});let k=16;b=Math.ceil(b/k)*k;let I=new ArrayBuffer(b);d.forEach((z,x)=>{let M=S[x],B=typeof z.data=="number"?[z.data]:z.data;if(z.type===6)new Int32Array(I,M,B.length).set(B);else if(z.type===12)new Uint32Array(I,M,B.length).set(B);else if(z.type===10)new Uint16Array(I,M,B.length).set(B);else if(z.type===1)new Float32Array(I,M,B.length).set(B);else throw new Error(`Unsupported uniform type: ${_t(z.type)}`)});let A=this.gpuDataManager.create(b,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(A.buffer,0,I,0,b),this.gpuDataManager.release(A.id),g={offset:0,size:b,buffer:A.buffer}}let _=this.programManager.normalizeDispatchGroupSize(u),$=_[1]===1&&_[2]===1,E=qf(e,t,$),w=this.programManager.getArtifact(E);if(w||(w=this.programManager.build(e,_),this.programManager.setArtifact(E,w),de("info",()=>`[artifact] key: ${E}, programName: ${e.name}`)),d&&w.uniformVariablesInfo){if(d.length!==w.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${w.uniformVariablesInfo.length}, got ${d.length} in program "${w.programInfo.name}".`);for(let b=0;b<d.length;b++){let S=d[b],k=S.type,I=typeof S.data=="number"?1:S.data.length,[A,z]=w.uniformVariablesInfo[b];if(k!==A||I!==z)throw new Error(`Uniform variable ${b} mismatch: expect type ${A} with size ${z}, got type ${k} with size ${I} in program "${w.programInfo.name}".`)}}if(de("info",()=>`[ProgramManager] run "${e.name}" (key=${E}) with ${_[0]}x${_[1]}x${_[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let b={kernelId:this.currentKernelId,programName:w.programInfo.name,inputTensorViews:t,outputTensorViews:f};this.pendingKernels.push(b),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(b)}return this.programManager.run(w,a,h,_,g),Ue(e.name),f}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,i){let r=sy.get(e);if(!r)throw new Error(`kernel not implemented: ${e}`);let s={kernelType:e,kernelName:i,kernelEntry:r[0],attributes:[r[1],n]};this.kernels.set(t,s)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let n of t)this.gpuDataManager.release(n.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let r=i.kernelType,s=i.kernelName,a=i.kernelEntry,o=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${r}] ${s}" is not allowed to be called recursively`);this.currentKernelId=e,o[0]&&(o[1]=o[0](o[1]),o[0]=void 0),de("info",()=>`[WebGPU] Start to run kernel "[${r}] ${s}"...`);let u=this.env.debug;this.temporaryData=[];try{return u&&this.device.pushErrorScope("validation"),a(t,o[1]),0}catch(d){return n.push(Promise.resolve(`[WebGPU] Kernel "[${r}] ${s}" failed. ${d}`)),1}finally{u&&n.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${r}] ${s}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,i){let r=this.sessionExternalDataMapping.get(e);r||(r=new Map,this.sessionExternalDataMapping.set(e,r));let s=r.get(t),a=this.gpuDataManager.registerExternalBuffer(n,i,s);return r.set(t,[a,n]),a}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(n=>this.gpuDataManager.unregisterExternalBuffer(n[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let i=await ma(this,e,t);return io(i.buffer,n)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){de("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){de("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){de("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let i=0;i<n;i++){let r=this.getComputePassEncoder(),s=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),r.setPipeline(s.computePipeline),r.setBindGroup(0,s.bindGroup),r.dispatchWorkgroups(...s.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),ly={};vn(ly,{init:()=>dy});var Ri,Hf,dy,p3=L(()=>{"use strict";te(),wt(),ie(),wx(),Ri=class cy{constructor(t,n,i,r){this.module=t,this.dataType=n,this.data=i,this.dims=r}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=O.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(O.size(t)!==O.size(this.dims))throw new Error("Invalid new shape");return new cy(this.module,this.dataType,this.data,t)}},Hf=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let i=e.PTR_SIZE,r=n/e.PTR_SIZE,s=i===4?"i32":"i64";this.opKernelContext=Number(e.getValue(i*r++,s));let a=Number(e.getValue(i*r++,s));this.outputCount=Number(e.getValue(i*r++,s)),this.customDataOffset=Number(e.getValue(i*r++,"*")),this.customDataSize=Number(e.getValue(i*r++,s));let o=[];for(let u=0;u<a;u++){let d=Number(e.getValue(i*r++,s)),p=Number(e.getValue(i*r++,"*")),f=Number(e.getValue(i*r++,s)),h=[];for(let g=0;g<f;g++)h.push(Number(e.getValue(i*r++,s)));o.push(new Ri(e,d,p,h))}this.inputs=o}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var a;let n=((a=t==null?void 0:t.inputs)==null?void 0:a.map(o=>typeof o=="number"?this.inputs[o]:o))??this.inputs,i=(t==null?void 0:t.outputs)??[],r=(o,u,d)=>new Ri(this.module,u,this.output(o,d),d),s=(o,u)=>{let d=en(o,u);if(!d)throw new Error(`Unsupported data type: ${o}`);let p=d>0?this.backend.gpuDataManager.create(d).id:0;return new Ri(this.module,o,p,u)};return this.backend.run(e,n,i,r,s,this.outputCount)}output(e,t){let n=this.module.stackSave();try{let i=this.module.PTR_SIZE,r=i===4?"i32":"i64",s=this.module.stackAlloc((1+t.length)*i);this.module.setValue(s,t.length,r);for(let a=0;a<t.length;a++)this.module.setValue(s+i*(a+1),t[a],r);return this.module._JsepOutput(this.opKernelContext,e,s)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(n)}}},dy=async(e,t,n,i)=>{let r=t.jsepInit;if(!r)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let s=(c3(),Zn(oy)).WebGpuBackend,a=new s;await a.initialize(n,i),r("webgpu",[a,o=>a.alloc(Number(o)),o=>a.free(o),(o,u,d,p=!1)=>{if(p)de("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(o)}, dst=${Number(u)}, size=${Number(d)}`),a.memcpy(Number(o),Number(u));else{de("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(o)}, gpuDataId=${Number(u)}, size=${Number(d)}`);let f=t.HEAPU8.subarray(Number(o>>>0),Number(o>>>0)+Number(d));a.upload(Number(u),f)}},async(o,u,d)=>{de("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${o}, dataOffset=${u}, size=${d}`),await a.download(Number(o),()=>t.HEAPU8.subarray(Number(u)>>>0,Number(u+d)>>>0))},(o,u,d)=>a.createKernel(o,Number(u),d,t.UTF8ToString(t._JsepGetNodeName(Number(u)))),o=>a.releaseKernel(o),(o,u,d,p)=>{de("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${o}, contextDataOffset=${u}`);let f=new Hf(t,a,Number(u));return a.computeKernel(Number(o),f,p)},()=>a.captureBegin(),()=>a.captureEnd(),()=>a.replay()])}else{let s=new _m(n);r("webnn",[s,()=>s.reserveTensorId(),a=>s.releaseTensorId(a),async(a,o,u,d,p)=>s.ensureTensor(a,o,u,d,p),(a,o)=>{s.uploadTensor(a,o)},async(a,o)=>s.downloadTensor(a,o),(a,o)=>s.registerMLContext(a,o),!!n.trace])}}}),Kf,mo,go,St,Zf,Ks,ir,yo,_o,Mn,Yf,Kt,py,fy,Zs,wo,bo,$o,hy=L(()=>{"use strict";Ve(),gx(),yx(),te(),on(),Xa(),to(),Kf=(e,t)=>{ye()._OrtInit(e,t)!==0&&fe("Can't initialize onnxruntime.")},mo=async e=>{Kf(e.wasm.numThreads,Xi(e.logLevel))},go=async(e,t)=>{var i,r;(r=(i=ye()).asyncInit)==null||r.call(i);let n=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(n){if(typeof n.limits!="object"||typeof n.features!="object"||typeof n.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let s=e.webgpu.powerPreference;if(s!==void 0&&s!=="low-power"&&s!=="high-performance")throw new Error(`Invalid powerPreference setting: "${s}"`);let a=e.webgpu.forceFallbackAdapter;if(a!==void 0&&typeof a!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${a}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:s,forceFallbackAdapter:a}),!n)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let s=(p3(),Zn(ly)).init;t==="webgpu"&&await s("webgpu",ye(),e,n),t==="webnn"&&await s("webnn",ye(),e)}},St=new Map,Zf=e=>{let t=ye(),n=t.stackSave();try{let i=t.PTR_SIZE,r=t.stackAlloc(2*i);t._OrtGetInputOutputCount(e,r,r+i)!==0&&fe("Can't get session input/output count.");let s=i===4?"i32":"i64";return[Number(t.getValue(r,s)),Number(t.getValue(r+i,s))]}finally{t.stackRestore(n)}},Ks=(e,t)=>{let n=ye(),i=n.stackSave(),r=0;try{let s=n.PTR_SIZE,a=n.stackAlloc(2*s);n._OrtGetInputOutputMetadata(e,t,a,a+s)!==0&&fe("Can't get session input/output metadata.");let o=Number(n.getValue(a,"*"));r=Number(n.getValue(a+s,"*"));let u=n.HEAP32[r/4];if(u===0)return[o,0];let d=n.HEAPU32[r/4+1],p=[];for(let f=0;f<d;f++){let h=Number(n.getValue(r+8+f*s,"*"));p.push(h!==0?n.UTF8ToString(h):Number(n.getValue(r+8+(f+d)*s,"*")))}return[o,u,p]}finally{n.stackRestore(i),r!==0&&n._OrtFree(r)}},ir=e=>{let t=ye(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},yo=async(e,t)=>{var f,h,g,_;let n,i,r=ye();Array.isArray(e)?[n,i]=e:e.buffer===r.HEAPU8.buffer?[n,i]=[e.byteOffset,e.byteLength]:[n,i]=ir(e);let s=0,a=0,o=0,u=[],d=[],p=[];try{if([a,u]=await pm(t),(t==null?void 0:t.externalData)&&r.mountExternalData){let x=[];for(let M of t.externalData){let B=typeof M=="string"?M:M.path,W=typeof M=="string"?M:M.data;x.push(lr(W).then(j=>{r.mountExternalData(B,j)}))}await Promise.all(x)}for(let x of(t==null?void 0:t.executionProviders)??[])if((typeof x=="string"?x:x.name)==="webnn"){if(r.shouldTransferToMLTensor=!1,typeof x!="string"){let M=x,B=M==null?void 0:M.context,W=M==null?void 0:M.gpuDevice,j=M==null?void 0:M.deviceType,q=M==null?void 0:M.powerPreference;B?r.currentContext=B:W?r.currentContext=await r.webnnCreateMLContext(W):r.currentContext=await r.webnnCreateMLContext({deviceType:j,powerPreference:q})}else r.currentContext=await r.webnnCreateMLContext();break}s=await r._OrtCreateSession(n,i,a),(f=r.webgpuOnCreateSession)==null||f.call(r,s),s===0&&fe("Can't create a session."),(h=r.jsepOnCreateSession)==null||h.call(r),r.currentContext&&(r.webnnRegisterMLContext(s,r.currentContext),r.currentContext=void 0,r.shouldTransferToMLTensor=!0);let[$,E]=Zf(s),w=!!(t!=null&&t.enableGraphCapture),b=[],S=[],k=[],I=[],A=[];for(let x=0;x<$;x++){let[M,B,W]=Ks(s,x);M===0&&fe("Can't get an input name."),d.push(M);let j=r.UTF8ToString(M);b.push(j),k.push(B===0?{name:j,isTensor:!1}:{name:j,isTensor:!0,type:_t(B),shape:W})}for(let x=0;x<E;x++){let[M,B,W]=Ks(s,x+$);M===0&&fe("Can't get an output name."),p.push(M);let j=r.UTF8ToString(M);S.push(j),I.push(B===0?{name:j,isTensor:!1}:{name:j,isTensor:!0,type:_t(B),shape:W});{if(w&&(t==null?void 0:t.preferredOutputLocation)===void 0){A.push("gpu-buffer");continue}let q=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((g=t==null?void 0:t.preferredOutputLocation)==null?void 0:g[j])??"cpu",P=r.webnnIsGraphOutput;if(q==="cpu"&&P&&P(s,j)){A.push("ml-tensor-cpu-output");continue}if(q!=="cpu"&&q!=="cpu-pinned"&&q!=="gpu-buffer"&&q!=="ml-tensor")throw new Error(`Not supported preferred output location: ${q}.`);if(w&&q!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${q}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);A.push(q)}}let z=null;return A.some(x=>x==="gpu-buffer"||x==="ml-tensor"||x==="ml-tensor-cpu-output")&&(o=r._OrtCreateBinding(s),o===0&&fe("Can't create IO binding."),z={handle:o,outputPreferredLocations:A,outputPreferredLocationsEncoded:A.map(x=>x==="ml-tensor-cpu-output"?"ml-tensor":x).map(x=>ha(x))}),St.set(s,[s,d,p,z,w,!1]),[s,b,S,k,I]}catch($){throw d.forEach(E=>r._OrtFree(E)),p.forEach(E=>r._OrtFree(E)),o!==0&&r._OrtReleaseBinding(o)!==0&&fe("Can't release IO binding."),s!==0&&r._OrtReleaseSession(s)!==0&&fe("Can't release session."),$}finally{r._free(n),a!==0&&r._OrtReleaseSessionOptions(a)!==0&&fe("Can't release session options."),u.forEach($=>r._free($)),(_=r.unmountExternalData)==null||_.call(r)}},_o=e=>{var u,d,p;let t=ye(),n=St.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,r,s,a,o]=n;a&&(o&&t._OrtClearBoundOutputs(a.handle)!==0&&fe("Can't clear bound outputs."),t._OrtReleaseBinding(a.handle)!==0&&fe("Can't release IO binding.")),(u=t.jsepOnReleaseSession)==null||u.call(t,e),(d=t.webnnOnReleaseSession)==null||d.call(t,e),(p=t.webgpuOnReleaseSession)==null||p.call(t,e),r.forEach(f=>t._OrtFree(f)),s.forEach(f=>t._OrtFree(f)),t._OrtReleaseSession(i)!==0&&fe("Can't release session."),St.delete(e)},Mn=new Map,Yf=1,Kt=new Map,py=e=>{let t=ye(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,n);let i=t._OrtCreateLoraAdapter(n,e.byteLength);i===0&&fe("Can't create a LoRA adapter.");let r=Yf++;return Mn.set(r,i),r}finally{t._free(n)}},fy=e=>{let t=ye(),n=Mn.get(e);if(n===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(Kt.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(n)!==0&&fe("Can't release LoRA adapter."),Mn.delete(e)},Zs=async(e,t,n,i,r,s,a=!1)=>{if(!e){t.push(0);return}let o=ye(),u=o.PTR_SIZE,d=e[0],p=e[1],f=e[3],h=f,g,_;if(d==="string"&&(f==="gpu-buffer"||f==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(a&&f!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${s} when enableGraphCapture is true.`);if(f==="gpu-buffer"){let w=e[2].gpuBuffer;_=en(Qt(d),p);{let b=o.jsepRegisterBuffer;if(!b)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');g=b(i,s,w,_)}}else if(f==="ml-tensor"){let w=e[2].mlTensor;_=en(Qt(d),p);let b=o.webnnRegisterMLTensor;if(!b)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');g=b(i,w,Qt(d),p)}else{let w=e[2];if(Array.isArray(w)){_=u*w.length,g=o._malloc(_),n.push(g);for(let b=0;b<w.length;b++){if(typeof w[b]!="string")throw new TypeError(`tensor data at index ${b} is not a string`);o.setValue(g+b*u,nt(w[b],n),"*")}}else{let b=o.webnnIsGraphInput,S=o.webnnIsGraphOutput;if(d!=="string"&&b&&S){let k=o.UTF8ToString(r);if(b(i,k)||S(i,k)){let I=Qt(d);_=en(I,p),h="ml-tensor";let A=o.webnnCreateTemporaryTensor,z=o.webnnUploadTensor;if(!A||!z)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let x=await A(i,I,p);z(x,new Uint8Array(w.buffer,w.byteOffset,w.byteLength)),g=x}else _=w.byteLength,g=o._malloc(_),n.push(g),o.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,_),g)}else _=w.byteLength,g=o._malloc(_),n.push(g),o.HEAPU8.set(new Uint8Array(w.buffer,w.byteOffset,_),g)}}let $=o.stackSave(),E=o.stackAlloc(4*p.length);try{p.forEach((b,S)=>o.setValue(E+S*u,b,u===4?"i32":"i64"));let w=o._OrtCreateTensor(Qt(d),g,_,E,p.length,ha(h));w===0&&fe(`Can't create tensor for input/output. session=${i}, index=${s}.`),t.push(w)}finally{o.stackRestore($)}},wo=async(e,t,n,i,r,s,a=[])=>{var P,H,X,ee;let o=ye(),u=o.PTR_SIZE,d=St.get(e);if(!d)throw new Error(`cannot run inference. invalid session id: ${e}`);let p=d[0],f=d[1],h=d[2],g=d[3],_=d[4],$=d[5],E=[];if(a.length>0){if(g)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let ne of a){let Q=Mn.get(ne);if(Q===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${ne}`);E.push(Q)}}let w=t.length,b=i.length,S=0,k=[],I=[],A=[],z=[],x=[],M=o.stackSave(),B=o.stackAlloc(w*u),W=o.stackAlloc(w*u),j=o.stackAlloc(b*u),q=o.stackAlloc(b*u);try{for(let R of a)Kt.set(R,(Kt.get(R)??0)+1);[S,k]=cm(s,E),Ot("wasm prepareInputOutputTensor");for(let R=0;R<w;R++)await Zs(n[R],I,z,e,f[t[R]],t[R],_);for(let R=0;R<b;R++)await Zs(r[R],A,z,e,h[i[R]],w+i[R],_);Pt("wasm prepareInputOutputTensor");for(let R=0;R<w;R++)o.setValue(B+R*u,I[R],"*"),o.setValue(W+R*u,f[t[R]],"*");for(let R=0;R<b;R++)o.setValue(j+R*u,A[R],"*"),o.setValue(q+R*u,h[i[R]],"*");if(g&&!$){let{handle:R,outputPreferredLocations:K,outputPreferredLocationsEncoded:J}=g;if(f.length!==w)throw new Error(`input count from feeds (${w}) is expected to be always equal to model's input count (${f.length}).`);Ot("wasm bindInputsOutputs");for(let U=0;U<w;U++){let we=t[U];await o._OrtBindInput(R,f[we],I[U])!==0&&fe(`Can't bind input[${U}] for session=${e}.`)}for(let U=0;U<b;U++){let we=i[U];(P=r[U])!=null&&P[3]?(x.push(A[U]),o._OrtBindOutput(R,h[we],A[U],0)!==0&&fe(`Can't bind pre-allocated output[${U}] for session=${e}.`)):o._OrtBindOutput(R,h[we],0,J[we])!==0&&fe(`Can't bind output[${U}] to ${K[U]} for session=${e}.`)}Pt("wasm bindInputsOutputs"),St.set(e,[p,f,h,g,_,!0])}(H=o.jsepOnRunStart)==null||H.call(o,p),(X=o.webnnOnRunStart)==null||X.call(o,p);let ne;g?ne=await o._OrtRunWithBinding(p,g.handle,b,j,S):ne=await o._OrtRun(p,W,B,w,q,b,j,S),ne!==0&&fe("failed to call OrtRun().");let Q=[],_e=[];Ot("wasm ProcessOutputTensor");for(let R=0;R<b;R++){let K=Number(o.getValue(j+R*u,"*"));if(K===A[R]||x.includes(A[R])){Q.push(r[R]),K!==A[R]&&o._OrtReleaseTensor(K)!==0&&fe("Can't release tensor.");continue}let J=o.stackSave(),U=o.stackAlloc(4*u),we=!1,$e,ge=0;try{o._OrtGetTensorData(K,U,U+u,U+2*u,U+3*u)!==0&&fe(`Can't access output tensor data on index ${R}.`);let Me=u===4?"i32":"i64",Ne=Number(o.getValue(U,Me));ge=o.getValue(U+u,"*");let Dt=o.getValue(U+u*2,"*"),Mt=Number(o.getValue(U+u*3,Me)),Ze=[];for(let Te=0;Te<Mt;Te++)Ze.push(Number(o.getValue(Dt+Te*u,Me)));o._OrtFree(Dt)!==0&&fe("Can't free memory for tensor dims.");let De=Ze.reduce((Te,Ee)=>Te*Ee,1);$e=_t(Ne);let me=g==null?void 0:g.outputPreferredLocations[i[R]];if($e==="string"){if(me==="gpu-buffer"||me==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Te=[];for(let Ee=0;Ee<De;Ee++){let Fe=o.getValue(ge+Ee*u,"*"),rt=o.getValue(ge+(Ee+1)*u,"*"),Bt=Ee===De-1?void 0:rt-Fe;Te.push(o.UTF8ToString(Fe,Bt))}Q.push([$e,Ze,Te,"cpu"])}else if(me==="gpu-buffer"&&De>0){let Te=o.jsepGetBuffer;if(!Te)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Ee=Te(ge),Fe=en(Ne,De);if(Fe===void 0||!Qa($e))throw new Error(`Unsupported data type: ${$e}`);we=!0,Q.push([$e,Ze,{gpuBuffer:Ee,download:o.jsepCreateDownloader(Ee,Fe,$e),dispose:()=>{o._OrtReleaseTensor(K)!==0&&fe("Can't release tensor.")}},"gpu-buffer"])}else if(me==="ml-tensor"&&De>0){let Te=o.webnnEnsureTensor,Ee=o.webnnIsGraphInputOutputTypeSupported;if(!Te||!Ee)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(en(Ne,De)===void 0||!eo($e))throw new Error(`Unsupported data type: ${$e}`);if(!Ee(e,$e,!1))throw new Error(`preferredLocation "ml-tensor" for ${$e} output is not supported by current WebNN Context.`);let Fe=await Te(e,ge,Ne,Ze,!1);we=!0,Q.push([$e,Ze,{mlTensor:Fe,download:o.webnnCreateMLTensorDownloader(ge,$e),dispose:()=>{o.webnnReleaseTensorId(ge),o._OrtReleaseTensor(K)}},"ml-tensor"])}else if(me==="ml-tensor-cpu-output"&&De>0){let Te=o.webnnCreateMLTensorDownloader(ge,$e)(),Ee=Q.length;we=!0,_e.push((async()=>{let Fe=[Ee,await Te];return o.webnnReleaseTensorId(ge),o._OrtReleaseTensor(K),Fe})()),Q.push([$e,Ze,[],"cpu"])}else{let Te=ur($e),Ee=new Te(De);new Uint8Array(Ee.buffer,Ee.byteOffset,Ee.byteLength).set(o.HEAPU8.subarray(ge,ge+Ee.byteLength)),Q.push([$e,Ze,Ee,"cpu"])}}finally{o.stackRestore(J),$e==="string"&&ge&&o._free(ge),we||o._OrtReleaseTensor(K)}}g&&!_&&(o._OrtClearBoundOutputs(g.handle)!==0&&fe("Can't clear bound outputs."),St.set(e,[p,f,h,g,_,!1]));for(let[R,K]of await Promise.all(_e))Q[R][2]=K;return Pt("wasm ProcessOutputTensor"),Q}finally{(ee=o.webnnOnRunEnd)==null||ee.call(o,p),o.stackRestore(M),I.forEach(ne=>o._OrtReleaseTensor(ne)),A.forEach(ne=>o._OrtReleaseTensor(ne)),z.forEach(ne=>o._free(ne)),S!==0&&o._OrtReleaseRunOptions(S),k.forEach(ne=>o._free(ne));for(let ne of a){let Q=Kt.get(ne)-1;Q===0?Kt.delete(ne):Kt.set(ne,Q)}}},bo=e=>{let t=ye(),n=St.get(e);if(!n)throw new Error("invalid session id");let i=n[0],r=t._OrtEndProfiling(i);r===0&&fe("Can't get an profile file name."),t._OrtFree(r)},$o=e=>{let t=[];for(let n of e){let i=n[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),lt,Le,hn,Bn,Ln,Ni,Ys,Di,Zt,Yt,Jf,my,gy,yy,_y,wy,by,$y,vy,xy,vo=L(()=>{"use strict";Ve(),hy(),on(),Ya(),to(),lt=()=>!!xe.wasm.proxy&&typeof document<"u",hn=!1,Bn=!1,Ln=!1,Di=new Map,Zt=(e,t)=>{let n=Di.get(e);n?n.push(t):Di.set(e,[t])},Yt=()=>{if(hn||!Bn||Ln||!Le)throw new Error("worker not ready")},Jf=e=>{switch(e.data.type){case"init-wasm":hn=!1,e.data.err?(Ln=!0,Ys[1](e.data.err)):(Bn=!0,Ys[0]()),Ni&&(URL.revokeObjectURL(Ni),Ni=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Di.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},my=async()=>{if(!Bn){if(hn)throw new Error("multiple calls to 'initWasm()' detected.");if(Ln)throw new Error("previous call to 'initWasm()' failed.");if(hn=!0,lt())return new Promise((e,t)=>{Le==null||Le.terminate(),lm().then(([n,i])=>{try{Le=i,Le.onerror=s=>t(s),Le.onmessage=Jf,Ys=[e,t];let r={type:"init-wasm",in:xe};!r.in.wasm.wasmPaths&&(n||fa)&&(r.in.wasm.wasmPaths={wasm:new URL(""+new URL("ort-wasm-simd-threaded.jsep-Dt5UNR3U.wasm",import.meta.url).href,import.meta.url).href}),Le.postMessage(r),Ni=n}catch(r){t(r)}},t)});try{await Ja(xe.wasm),await mo(xe),Bn=!0}catch(e){throw Ln=!0,e}finally{hn=!1}}},gy=async e=>{if(lt())return Yt(),new Promise((t,n)=>{Zt("init-ep",[t,n]);let i={type:"init-ep",in:{epName:e,env:xe}};Le.postMessage(i)});await go(xe,e)},yy=async e=>lt()?(Yt(),new Promise((t,n)=>{Zt("copy-from",[t,n]);let i={type:"copy-from",in:{buffer:e}};Le.postMessage(i,[e.buffer])})):ir(e),_y=async(e,t)=>{if(lt()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Yt(),new Promise((n,i)=>{Zt("create",[n,i]);let r={type:"create",in:{model:e,options:{...t}}},s=[];e instanceof Uint8Array&&s.push(e.buffer),Le.postMessage(r,s)})}else return yo(e,t)},wy=async e=>{if(lt())return Yt(),new Promise((t,n)=>{Zt("release",[t,n]);let i={type:"release",in:e};Le.postMessage(i)});_o(e)},by=async e=>{if(lt())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await lr(e):e;return py(t)},$y=async e=>{if(lt())throw new Error("LoRA adapter is not supported for proxy.");fy(e)},vy=async(e,t,n,i,r,s,a)=>{if(lt()){if(a.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(n.some(o=>o[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(r.some(o=>o))throw new Error("pre-allocated output tensor is not supported for proxy.");return Yt(),new Promise((o,u)=>{Zt("run",[o,u]);let d=n,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:i,options:s}};Le.postMessage(p,$o(d))})}else return wo(e,t,n,i,r,s,a)},xy=async e=>{if(lt())return Yt(),new Promise((t,n)=>{Zt("end-profiling",[t,n]);let i={type:"end-profiling",in:e};Le.postMessage(i)});bo(e)}}),xo,Ey=L(()=>{"use strict";Ve(),vo(),xo=class{async loadAdapter(e){qe(),this.adapterId=await by(e),Ue()}async dispose(){return $y(this.adapterId)}}}),Js,Xf,Sy,f3=L(()=>{"use strict";Ve(),Ey(),vo(),te(),Za(),to(),Js=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Xf=e=>{switch(e[3]){case"cpu":return new it(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Qa(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:i,dispose:r}=e[2];return it.fromGpuBuffer(n,{dataType:t,dims:e[1],download:i,dispose:r})}case"ml-tensor":{let t=e[0];if(!eo(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:i,dispose:r}=e[2];return it.fromMLTensor(n,{dataType:t,dims:e[1],download:i,dispose:r})}default:throw new Error(`invalid data location: ${e[3]}`)}},Sy=class{async fetchModelAndCopyToWasmMemory(e){return yy(await lr(e))}async loadModel(e,t){qe();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await _y(n,t),Ue()}async dispose(){return wy(this.sessionId)}async run(e,t,n,i=[]){qe();let r=i.map(g=>{if(!(g instanceof xo))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return g.adapterId}),s=[],a=[];Object.entries(e).forEach(g=>{let _=g[0],$=g[1],E=this.inputNames.indexOf(_);if(E===-1)throw new Error(`invalid input '${_}'`);s.push($),a.push(E)});let o=[],u=[];Object.entries(t).forEach(g=>{let _=g[0],$=g[1],E=this.outputNames.indexOf(_);if(E===-1)throw new Error(`invalid output '${_}'`);o.push($),u.push(E)});let d=s.map((g,_)=>Js(g,()=>`input "${this.inputNames[a[_]]}"`)),p=o.map((g,_)=>g?Js(g,()=>`output "${this.outputNames[u[_]]}"`):null),f=await vy(this.sessionId,a,d,u,p,n,r),h={};for(let g=0;g<f.length;g++)h[this.outputNames[u[g]]]=o[g]??Xf(f[g]);return Ue(),h}startProfiling(){}endProfiling(){xy(this.sessionId)}}}),ky,h3=L(()=>{"use strict";ky=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),Ty={};vn(Ty,{OnnxruntimeWebAssemblyBackend:()=>Ta,initializeFlags:()=>ka,wasmBackend:()=>Iy});var ka,Ta,Iy,m3=L(()=>{"use strict";Ve(),Ey(),vo(),f3(),h3(),ka=()=>{(typeof xe.wasm.initTimeout!="number"||xe.wasm.initTimeout<0)&&(xe.wasm.initTimeout=0);let e=xe.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),xe.wasm.simd=!1),typeof xe.wasm.proxy!="boolean"&&(xe.wasm.proxy=!1),typeof xe.wasm.trace!="boolean"&&(xe.wasm.trace=!1),typeof xe.wasm.numThreads!="number"||!Number.isInteger(xe.wasm.numThreads)||xe.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)xe.wasm.numThreads=1;else{let t=typeof navigator>"u"?Xv("node:os").cpus().length:navigator.hardwareConcurrency;xe.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Ta=class{async init(e){ka(),await my(),await gy(e)}async createInferenceSessionHandler(e,t){ky(t);let n=new Sy;return await n.loadModel(e,t),n}async createLoraAdapterHandler(e){let t=new xo;return await t.loadAdapter(e),t}},Iy=new Ta});Ve();Ve();Ve();var g3="1.31.1",y3=im;{let e=(m3(),Zn(Ty)).wasmBackend;tn("webgpu",e,5),tn("webnn",e,5),tn("cpu",e,10),tn("wasm",e,10)}Object.defineProperty(xe.versions,"web",{value:g3,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const _3=Object.freeze(Object.defineProperty({__proto__:null,get InferenceSession(){return Ha},get LoraAdapter(){return Ka},get TRACE(){return Yn},get TRACE_EVENT_BEGIN(){return Ot},get TRACE_EVENT_END(){return Pt},get TRACE_FUNC_BEGIN(){return qe},get TRACE_FUNC_END(){return Ue},get Tensor(){return it},default:y3,get env(){return xe},get registerBackend(){return tn}},Symbol.toStringTag,{value:"Module"}));class w3{constructor(){this.piper=null,this.modelId="css10",this.loading=!1,this.enabled=!1,this.runToken=0,this.currentAudio=null,this.onStatus=null}emitStatus(t){typeof this.onStatus=="function"&&this.onStatus(t)}async init(t="css10"){if(this.piper&&this.modelId===t)return!0;if(this.loading)return!1;this.loading=!0,this.modelId=t;try{return this.emitStatus("日本語音声モデル準備中..."),this.piper=await Fa.initialize({model:t,ort:_3,showModelNotice:!1,onProgress:({stage:n,progress:i})=>{const r=Math.round((i||0)*100),s=n==="model"?"モデル取得":n==="phonemizer"?"日本語辞書準備":"初期化";this.emitStatus(`${s} ${r}%`)}}),this.emitStatus("準備完了（0円・ローカル生成）"),!0}catch(n){return console.error("[JP_TTS] init failed:",n),this.emitStatus("音声読込エラー"),this.piper=null,!1}finally{this.loading=!1}}stop(){if(this.runToken+=1,this.currentAudio){try{this.currentAudio.pause(),this.currentAudio.currentTime=0}catch{}this.currentAudio=null}}splitSentences(t){const n=t.replace(/[✨💜🌸💕🌙💡📖🔔🔕😫😤☕🍰🛏️🎮🫧🔥🎭♥]/g,"").replace(/\s+/g," ").trim();return n?(n.match(/[^。！？\n]+[。！？]?/g)||[n]).map(r=>r.trim()).filter(r=>r.length>0):[]}async playAudioResult(t,n){if(n!==this.runToken)return;let i=null;try{const r=typeof t.toBlob=="function"?t.toBlob():null;if(!r){typeof t.play=="function"&&await t.play();return}i=URL.createObjectURL(r),await new Promise(s=>{if(n!==this.runToken)return s();const a=new Audio(i);this.currentAudio=a,a.onended=()=>s(),a.onerror=()=>s(),a.play().catch(()=>s())})}finally{i&&URL.revokeObjectURL(i)}}async speak(t){if(!this.enabled||!this.piper||!t)return;this.stop();const n=this.runToken,i=this.splitSentences(t);if(i.length===0)return;const r=performance.now();let s=this.piper.synthesize(i[0],{language:"ja",lengthScale:1.02});for(let a=0;a<i.length;a++){if(n!==this.runToken)return;let o;try{o=await s}catch(u){console.warn("[JP_TTS] synth error:",u);return}if(n!==this.runToken)return;if(a===0){const u=((performance.now()-r)/1e3).toFixed(2);this.emitStatus(`再生中（初回応答 ${u}秒）`)}a+1<i.length&&(s=this.piper.synthesize(i[a+1],{language:"ja",lengthScale:1.02})),await this.playAudioResult(o,n)}n===this.runToken&&this.emitStatus("声: ON（0円ローカル）")}}window.JP_REALTIME_TTS=new w3;
