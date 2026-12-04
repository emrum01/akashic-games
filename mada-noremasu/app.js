(function(){
// Shared by classic games and bundled clients. Store flags only, never answers.
const akashicCompletionValid = (id, revision) =>
  typeof id === "string" &&
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) &&
  (revision === undefined || (typeof revision === "string" && /^[a-z0-9-]{1,48}$/.test(revision)));
const akashicCompletionSuffix = (id, revision) =>
  id + (revision === undefined ? "" : ":" + revision);
const akashicCompletionRead = (key) => {
  try {
    return globalThis.localStorage.getItem(key);
  } catch {
    return null;
  }
};
const akashicCompletionWrite = (key, value) => {
  try {
    globalThis.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};
// Keep the published adapter API compatible while retiring hint classification.
// Legacy attempt/no-hint records are neither read nor written.
const akashicCompletionReadNoHintCleared = () => false;
const akashicCompletionCreateCompletionAttempt = (id, revision) => {
  const enabled = akashicCompletionValid(id, revision);
  let completed = false;
  return {
    restored: false,
    hint() {},
    complete() {
      if (enabled && !completed) {
        completed = true;
        akashicCompletionWrite("akashic.clear.v1:" + akashicCompletionSuffix(id, revision), "1");
      }
      return false;
    },
    reset() {
      completed = false;
    },
    noHints: false,
  };
};
const akashicProgressKey = (id) =>
  akashicCompletionValid(id) ? "akashic:progress:" + id + ":v1" : "";
const akashicProgressRead = (id, validate) => {
  const key = akashicProgressKey(id);
  if (!key) {
    return null;
  }
  const raw = akashicCompletionRead(key);
  if (raw === null || raw.length > 32768) {
    return null;
  }
  try {
    const envelope = JSON.parse(raw);
    if (
      !envelope ||
      envelope.version !== 1 ||
      !envelope.data ||
      typeof envelope.data !== "object" ||
      Array.isArray(envelope.data)
    ) {
      return null;
    }
    return typeof validate !== "function" || validate(envelope.data) ? envelope.data : null;
  } catch {
    return null;
  }
};
const akashicProgressWrite = (id, value) => {
  const key = akashicProgressKey(id);
  if (!key || !value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  try {
    const raw = JSON.stringify({ version: 1, data: value });
    return raw.length <= 32768 && akashicCompletionWrite(key, raw);
  } catch {
    return false;
  }
};
const akashicProgressRemove = (id) => {
  const key = akashicProgressKey(id);
  if (!key) {
    return false;
  }
  try {
    globalThis.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
};
globalThis.AkashicProgress = {
  readProgress: akashicProgressRead,
  writeProgress: akashicProgressWrite,
  removeProgress: akashicProgressRemove,
};
const akashicCompletionFormatShareText = (text, publicUrl, hashtags = "") =>
  [text, publicUrl, hashtags].filter(Boolean).join("\n");
// Public projection only: game URLs and verified official X posts, never draft IDs.
const akashicCompletionSharePosts = /* BEGIN VERIFIED X POSTS */ {
  "https://games.escape-safari.com/beyond-the-fold/":
    "https://x.com/nazotoki_cafe/status/2127713998447710523",
  "https://games.escape-safari.com/connected-frames/":
    "https://x.com/nazotoki_cafe/status/2125499736979554699",
  "https://games.escape-safari.com/counter-rush/":
    "https://x.com/nazotoki_cafe/status/2127341882934178102",
  "https://games.escape-safari.com/games/nazo-20261104-open-interval/":
    "https://x.com/nazotoki_cafe/status/2125137348518420569",
  "https://games.escape-safari.com/kobako/":
    "https://x.com/nazotoki_cafe/status/2117889641483489451",
  "https://games.escape-safari.com/last-bridge/":
    "https://x.com/nazotoki_cafe/status/2118251997342437577",
  "https://games.escape-safari.com/letter-delivery/":
    "https://x.com/nazotoki_cafe/status/2125862123356172293",
  "https://games.escape-safari.com/long-way/":
    "https://x.com/nazotoki_cafe/status/2121513467517759511",
  "https://games.escape-safari.com/mada-noremasu/":
    "https://x.com/nazotoki_cafe/status/2128791471084257376",
  "https://games.escape-safari.com/missing-second/":
    "https://x.com/nazotoki_cafe/status/2126979495437680755",
  "https://games.escape-safari.com/moving-editor/":
    "https://x.com/nazotoki_cafe/status/2124412569364611292",
  "https://games.escape-safari.com/mukaiau/":
    "https://x.com/nazotoki_cafe/status/2124050183252234308",
  "https://games.escape-safari.com/night-post/":
    "https://x.com/nazotoki_cafe/status/2126617118246612997",
  "https://games.escape-safari.com/nine-minutes/":
    "https://x.com/nazotoki_cafe/status/2121875855404351883",
  "https://games.escape-safari.com/one-heavy/":
    "https://x.com/nazotoki_cafe/status/2120449994834797044",
  "https://games.escape-safari.com/press-all-buttons/":
    "https://x.com/nazotoki_cafe/status/2123325411086213575",
  "https://games.escape-safari.com/symbol-rule/":
    "https://x.com/nazotoki_cafe/status/2119701536263807206",
  "https://games.escape-safari.com/three-cuts/":
    "https://x.com/nazotoki_cafe/status/2120788699990597901",
  "https://games.escape-safari.com/three-forward-two-back/":
    "https://x.com/nazotoki_cafe/status/2122238275972952462",
  "https://games.escape-safari.com/three-pictures/":
    "https://x.com/nazotoki_cafe/status/2118614376290930847",
  "https://games.escape-safari.com/turtle-soup/play/empty-music-room/":
    "https://x.com/nazotoki_cafe/status/2120063925060510010",
  "https://games.escape-safari.com/turtle-soup/play/missing-portrait/":
    "https://x.com/nazotoki_cafe/status/2121151085696160185",
  "https://games.escape-safari.com/turtle-soup/play/nazo-20261101-bedtime-story/":
    "https://x.com/nazotoki_cafe/status/2118976777016180885",
  "https://games.escape-safari.com/turtle-soup/play/nazo-20261103-doorway-load/":
    "https://x.com/nazotoki_cafe/status/2122600635204022348",
  "https://games.escape-safari.com/turtle-soup/play/nazo-20261104-no-sale/":
    "https://x.com/nazotoki_cafe/status/2123687796586226142",
  "https://games.escape-safari.com/two-exits/":
    "https://x.com/nazotoki_cafe/status/2119339142056415708",
  "https://games.escape-safari.com/voice-return-desk/":
    "https://x.com/nazotoki_cafe/status/2128066651933594064",
  "https://games.escape-safari.com/waterway-inspection/":
    "https://x.com/nazotoki_cafe/status/2122963020561474044",
  "https://games.escape-safari.com/weekday-alley/":
    "https://x.com/nazotoki_cafe/status/2126254710395117592",
  "https://games.escape-safari.com/weight-of-wind/":
    "https://x.com/nazotoki_cafe/status/2128429041732694191",
}; /* END VERIFIED X POSTS */
const akashicCompletionShareUrl = (publicUrl) => {
  if (typeof publicUrl !== "string") {
    return publicUrl;
  }
  const canonical = publicUrl
    .replace(/[?#].*$/, "")
    .replace(/\/index\.html$/, "/")
    .replace(/\/?$/, "/");
  return Object.hasOwn(akashicCompletionSharePosts, canonical)
    ? akashicCompletionSharePosts[canonical]
    : publicUrl;
};
const akashicCompletionAppendVerifiedPostToIntent = (intent, publicUrl) => {
  const postUrl = akashicCompletionShareUrl(publicUrl);
  if (postUrl === publicUrl) {
    return intent;
  }
  let url;
  try {
    url = new URL(intent);
  } catch {
    return intent;
  }
  if (!["twitter.com", "x.com"].includes(url.hostname) || url.pathname !== "/intent/tweet") {
    return intent;
  }
  const text = url.searchParams.get("text");
  if (!text?.trim() || text.includes(postUrl)) {
    return intent;
  }
  url.searchParams.set("text", text.replace(/[\r\n]+$/, "") + "\n\n" + postUrl);
  return url.toString();
};
globalThis.AkashicCompletion = {
  createCompletionAttempt: akashicCompletionCreateCompletionAttempt,
  readNoHintCleared: akashicCompletionReadNoHintCleared,
  formatShareText: akashicCompletionFormatShareText,
  shareUrl: akashicCompletionShareUrl,
  appendVerifiedPostToIntent: akashicCompletionAppendVerifiedPostToIntent,
  createShareIntent(text, publicUrl, hashtags = "#Web謎", includeVerifiedPost = true) {
    const postUrl = includeVerifiedPost ? akashicCompletionShareUrl(publicUrl) : publicUrl;
    return (
      "https://twitter.com/intent/tweet?" +
      new URLSearchParams({
        text: [text, publicUrl, postUrl !== publicUrl ? postUrl : "", hashtags]
          .filter(Boolean)
          .join("\n\n"),
      })
    );
  },
};

})();
(()=>{var dm=Object.create;var mh=Object.defineProperty;var pm=Object.getOwnPropertyDescriptor;var mm=Object.getOwnPropertyNames;var gm=Object.getPrototypeOf,_m=Object.prototype.hasOwnProperty;var xm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ym=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of mm(e))!_m.call(i,s)&&s!==t&&mh(i,s,{get:()=>e[s],enumerable:!(n=pm(e,s))||n.enumerable});return i};var vm=(i,e,t)=>(t=i!=null?dm(gm(i)):{},ym(e||!i||!i.__esModule?mh(t,"default",{value:i,enumerable:!0}):t,i));var wp=xm((aT,ps)=>{(function(e){"use strict";if(!e)return;if(e.AkashicTelemetry){try{typeof ps=="object"&&ps.exports&&(ps.exports=e.AkashicTelemetry)}catch{}return}let t="G-G9MYW7GEC1",n="akashic-ga4-gtag-loader",s="https://www.googletagmanager.com/gtag/js?id="+t,r=30*1e3,o=5*1e3,a=15*1e3,c="akashic:game-telemetry:v3:",l="akashic-game-telemetry-v1",u=null,h="akashic-game-telemetry-v3:",f=300*1e3,d=1e6,g=/^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$/,_=Object.create(null),m=null,p=!1,T=!1,y=!1,M=!1,R=0,w=null,C=null,I=D();function x(S,E){try{return S()}catch{return E}}function v(S){return typeof S=="string"&&g.test(S)?S:null}function D(){let S=x(function(){return new Uint8Array(16)},null);if(!S)return null;if(!x(function(){return!e.crypto||typeof e.crypto.getRandomValues!="function"?!1:(e.crypto.getRandomValues(S),!0)},!1)){R+=1;let K=(F()^R*2654435769)>>>0;for(let W=0;W<S.length;W+=1){K=Math.imul(K^K>>>16,73244475)+655360001>>>0;let Ne=x(function(){return Math.floor(Math.random()*256)},0);S[W]=(K^Ne)&255}}S[6]=S[6]&15|64,S[8]=S[8]&63|128;let B=[];for(let K=0;K<S.length;K+=1)B.push((S[K]+256).toString(16).slice(1));return B.slice(0,4).join("")+"-"+B.slice(4,6).join("")+"-"+B.slice(6,8).join("")+"-"+B.slice(8,10).join("")+"-"+B.slice(10,16).join("")}function F(){return x(function(){return Date.now()},0)}function Y(){return x(function(){return e.performance&&typeof e.performance.now=="function"?e.performance.now():Date.now()},0)}function Z(){return x(function(){let S=e.document;return!S||S.visibilityState!=="hidden"&&S.hidden!==!0},!1)}function P(S){let E=x(function(){return e.URLSearchParams||URLSearchParams},null);return typeof E!="function"?S?null:new URLSearchParams(""):x(function(){return new E(S||"")},null)}function N(S){let E=!1;return S?(S.forEach(function(B,K){let W=String(K).toLowerCase().replace(/[^a-z0-9]/g,""),Ne=String(B).trim().toLowerCase();/^(debug|preview|qa|test|testing|e2e|automation|playwright|selenium|webdriver)/.test(W)&&(E=!0),/^(mode|env|environment|build|target)$/.test(W)&&/^(debug|preview|qa|test|testing|e2e|automation)$/.test(Ne)&&(E=!0)}),E):!0}function G(){return x(function(){let S=e.location,E=e.navigator;return!(!S||S.hostname!=="games.escape-safari.com"||S.protocol!=="https:"||!E||E.webdriver!==!1||N(P(S.search||""))||["__AKASHIC_DEBUG__","__AKASHIC_PREVIEW__","__AKASHIC_QA__","__AKASHIC_TEST__","__E2E__","__PLAYWRIGHT__"].some(function(K){return!!e[K]}))},!1)}function O(){return M&&G()}function j(S){return typeof S!="string"||!S?null:x(function(){let E=e.URL||URL,B=new E(S);if(B.protocol!=="http:"&&B.protocol!=="https:")return null;let K=B.origin+B.pathname;return K.length<=512?K:null},null)}function oe(){return x(function(){let S=e.location;if(!S)return null;let E=typeof S.href=="string"?S.href:null;return!E&&S.protocol&&S.host&&(E=S.protocol+"//"+S.host+(S.pathname||"/")),j(E)},null)}function ne(){return x(function(){let S=e.document&&e.document.referrer;return j(S)},null)}function ge(){return x(function(){let S=e.location,E=P(S&&S.search);if(!E)return{};let B={},K={utm_source:["source","campaign_source"],utm_medium:["medium","campaign_medium"],utm_campaign:["campaign","campaign_name"],utm_content:["content","campaign_content"]};return Object.keys(K).forEach(function(W){let Ne=v(E.get(W));Ne&&(B[W]=Ne,K[W].forEach(function(A){B[A]=Ne}))}),B},{})}function Ge(S){S.page_location=oe()||"",S.page_referrer=ne()||"";let E=ge();return Object.keys(E).forEach(function(B){S[B]=E[B]}),S}function Xe(){return Ge({send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1})}function qe(S){return S<30?"0-30s":S<60?"30-60s":S<120?"1-2m":S<300?"2-5m":S<600?"5-10m":S<1200?"10-20m":"20m+"}function ie(){return{generation:D(),started:!1,cleared:!1,failed:!1,playId:null,observationSeq:0,paused:!0,resumeArmed:!1,timeOwner:!1,activeMs:0,lastSampleAt:null,lastCheckpointActiveMs:0,stage:"playing",step:0,hints:0,wrongAnswers:0,checkpoints:0}}function ce(S,E){if(typeof S!="string")return null;let B=JSON.parse(S);if(!B||B.schema!==1||B.game_id!==E||!v(B.generation)||typeof B.joinable!="boolean"||!["pending","playing","cleared","failed"].includes(B.status)||!Number.isSafeInteger(B.observation_seq)||B.observation_seq<0||!Number.isFinite(B.active_ms)||B.active_ms<0||!v(B.stage)||!Number.isSafeInteger(B.step)||B.step<0||!Number.isFinite(B.last_checkpoint_active_ms)||B.last_checkpoint_active_ms<0)return null;let K=B.play_id===null?null:v(B.play_id);if(B.status!=="pending"&&!K||B.status==="pending"&&K)return null;let W=null;if(B.time_owner!==null){if(!B.time_owner||!v(B.time_owner.document_id)||!Number.isFinite(B.time_owner.lease_until)||B.time_owner.lease_until<0)return null;W={document_id:B.time_owner.document_id,lease_until:B.time_owner.lease_until}}return{schema:1,game_id:E,generation:B.generation,joinable:B.joinable,play_id:K,observation_seq:B.observation_seq,status:B.status,stage:B.stage,step:B.step,active_ms:B.active_ms,last_checkpoint_active_ms:B.last_checkpoint_active_ms,hints:Number.isSafeInteger(B.hints)&&B.hints>=0?B.hints:0,wrong_answers:Number.isSafeInteger(B.wrong_answers)&&B.wrong_answers>=0?B.wrong_answers:0,checkpoints:Number.isSafeInteger(B.checkpoints)&&B.checkpoints>=0?B.checkpoints:0,time_owner:W}}function Ae(S,E,B){let K=S.state;return{schema:1,game_id:S.gameId,generation:E,joinable:!!B,play_id:null,observation_seq:0,status:"pending",stage:v(K.stage)||"playing",step:K.step,active_ms:0,last_checkpoint_active_ms:0,hints:0,wrong_answers:0,checkpoints:0,time_owner:null}}function Te(S){let E=ie();return E.generation=S.generation,E.started=S.status!=="pending",E.cleared=S.status==="cleared",E.failed=S.status==="failed",E.playId=S.play_id,E.observationSeq=S.observation_seq,E.paused=E.started,E.resumeArmed=E.started,E.activeMs=S.active_ms,E.lastCheckpointActiveMs=S.last_checkpoint_active_ms,E.stage=S.stage,E.step=S.step,E.hints=S.hints,E.wrongAnswers=S.wrong_answers,E.checkpoints=S.checkpoints,E}function Ce(S){return O()?x(function(){let E=e.localStorage,B=e.navigator&&e.navigator.locks;if(!e.indexedDB||!E||typeof E.getItem!="function"||typeof E.setItem!="function"||!B||typeof B.request!="function")return{enabled:!1,record:null};let K=E.getItem(c+S),W=null;if(typeof K=="string")try{W=ce(K,S)}catch{W=null}return{enabled:!0,storage:E,locks:B,record:W}},{enabled:!1,record:null}):{enabled:!1,record:null}}function Ye(S){return Math.floor(Math.max(0,S.activeMs)/1e3)}function xe(S,E){if(!S.started||S.cleared||S.failed||S.paused||!S.timeOwner||!E&&!Z())return;let B=Y();if(S.lastSampleAt===null){S.lastSampleAt=B;return}let K=B-S.lastSampleAt;S.lastSampleAt=B,Number.isFinite(K)&&K>0&&(S.activeMs+=Math.min(K,f))}function L(S,E,B){let K=Math.floor(Math.max(0,E.active_ms)/1e3),W={send_to:t,telemetry_version:1,game_id:S.gameId,play_id:E.play_id,observation_seq:E.observation_seq,game_stage:v(E.stage)||"playing",game_step:Number.isInteger(E.step)&&E.step>=0?E.step:0,active_seconds:K,elapsed_bucket:qe(K),play_status:B};return S.revision&&(W.game_revision=S.revision),Ge(W)}function J(){return x(function(){let S=e.document;if(!S)return!1;if(typeof S.getElementById=="function"&&S.getElementById(n))return!0;if(typeof S.getElementsByTagName!="function")return!1;let E=S.getElementsByTagName("script");return Array.from(E||[]).some(function(B){let K=B&&(B.src||typeof B.getAttribute=="function"&&B.getAttribute("src"));return typeof K=="string"&&K.indexOf("https://www.googletagmanager.com/gtag/js")===0&&K.indexOf("id="+t)!==-1})},!1)}function te(){if(y||J()){y=!0;return}x(function(){let S=e.document;if(!S||typeof S.createElement!="function")return;let E=S.head||S.documentElement||S.body;if(!E||typeof E.appendChild!="function")return;let B=S.createElement("script");B.id=n,B.async=!0,B.src=s,y=!0,E.appendChild(B)},void 0)}function se(S,E){return x(function(){let B=e.dataLayer;if(!Array.isArray(B))return null;for(let K=0;K<B.length;K+=1){let W=B[K];if(W&&W[0]===S&&(E===void 0||W[1]===E))return W}return null},null)}function ee(S,E){return se(S,E)!==null}function le(S,E){return x(function(){if(!S)return!1;let B=S[2]&&typeof S[2]=="object"?Object.assign({},S[2]):{};return Object.keys(E).forEach(function(K){B[K]=E[K]}),S[2]=B,!0},!1)}function ae(){if(!O())return null;let S=x(function(){return e.gtag},null);if(typeof S!="function"&&(S=x(function(){if(e.gtag!==void 0)return null;let B=e.dataLayer;if(B===void 0&&(B=[],e.dataLayer=B),!Array.isArray(B))return null;let K=function(){B.push(arguments)};return e.gtag=K,e.gtag!==K?null:K},null)),typeof S!="function")return null;if(!p){p=!0;let E=Xe();x(function(){S("set",Object.assign({},E))},void 0),!ee("js")&&!T&&(T=!0,x(function(){S("js",new Date)},void 0));let B=se("config",t);B?le(B,E):x(function(){S("config",t,E)},void 0)}return te(),S}function ve(S){let E={send_to:t,telemetry_version:1,game_id:S.gameId};return S.revision&&(E.game_revision=S.revision),Ge(E)}function He(S){if(S.pageViewed)return!1;let E=ae();if(!E)return!1;let B=ve(S);return S.pageViewed=!0,x(function(){return E("event","page_view",B),!0},!1)}function Pe(S){return Object.assign({},S,{time_owner:S.time_owner?Object.assign({},S.time_owner):null})}function U(S,E,B){B.setItem(c+S.gameId,JSON.stringify(E))}function b(S,E,B){if(!B.visibleAt)return!1;let K=F();return S.time_owner&&S.time_owner.document_id===I&&S.time_owner.lease_until>B.observedWall?(S.time_owner.lease_until=K+a,E.state.timeOwner=!0,E.timeOwner=!0,!1):S.time_owner&&S.time_owner.lease_until>B.observedWall?!1:(S.time_owner={document_id:I,lease_until:K+a},E.state.timeOwner=!0,E.timeOwner=!0,E.timeSampleAt=B.observedAt,!0)}function X(S,E,B,K){if(!S.time_owner||S.time_owner.document_id!==I||S.time_owner.lease_until<=K.observedWall)return!1;let W=E.timeSampleAt;if(W!==null&&(B||K.visibleAt)){let Ne=K.observedAt-W;Number.isFinite(Ne)&&Ne>0&&(S.active_ms+=Math.min(Ne,f))}return E.timeSampleAt=K.visibleAt?K.observedAt:null,S.time_owner.lease_until=F()+a,!0}function $(S,E){E.hasStage&&E.stage&&(S.stage=E.stage),E.hasStep&&Number.isSafeInteger(E.step)&&E.step>=0&&(S.step=Math.min(d,E.step))}function he(S,E,B){return!S.play_id||!Number.isSafeInteger(S.observation_seq+1)?null:(S.observation_seq+=1,{name:E,status:B,record:Pe(S)})}function re(S,E,B){let K=B.getItem(c+S.gameId),W=null;if(typeof K=="string")try{W=ce(K,S.gameId)}catch{W=null}if(E.kind==="initialize")return W?W.generation===E.generation?{record:Pe(W),cacheGeneration:E.generation,bindGeneration:!0}:!S.generationBound&&W.joinable?{record:Pe(W),cacheGeneration:W.generation,bindGeneration:!0}:{stale:!0}:(W=Ae(S,E.generation,!0),U(S,W,B),{record:Pe(W),cacheGeneration:E.generation,bindGeneration:!0});if(E.kind==="reset"){if(W&&W.generation!==E.generation)return{stale:!0};let q=null;W&&W.status==="playing"&&W.play_id&&(W.time_owner&&W.time_owner.document_id===I&&X(W,S,!1,E),W.status="reset",W.time_owner=null,q=he(W,"game_reset","reset"));let Q=Ae(S,E.nextGeneration,!1);return U(S,Q,B),{record:Q,cacheGeneration:E.nextGeneration,event:q}}if(W){if(W.generation!==E.generation)return{stale:!0}}else{if(E.kind!=="start")return null;W=Ae(S,E.generation,!0)}if(E.kind==="start"){if((E.hasStage||E.hasStep)&&$(W,E),W.status==="pending"){if(W.play_id=D(),!W.play_id)return null;W.status="playing",W.time_owner=null,E.visibleAt&&b(W,S,E);let H=he(W,"game_start","playing");return U(S,W,B),{record:Pe(W),cacheGeneration:E.generation,event:H}}if(W.status!=="playing")return null;let Q=b(W,S,E)?he(W,"game_resume","playing"):null;return U(S,W,B),{record:Pe(W),cacheGeneration:E.generation,event:Q}}if(W.status!=="playing")return null;if(E.kind==="pause"){if(!W.time_owner||W.time_owner.document_id!==I)return null;X(W,S,!0,E),W.time_owner=null;let q=he(W,"game_pause","playing");return U(S,W,B),{record:Pe(W),cacheGeneration:E.generation,event:q}}if(E.kind==="resume"){if(!b(W,S,E))return null;let Q=he(W,"game_resume","playing");return U(S,W,B),{record:Pe(W),cacheGeneration:E.generation,event:Q}}if(E.kind==="heartbeat"){let q=W.time_owner&&W.time_owner.document_id,Q=b(W,S,E),H=!!(W.time_owner&&W.time_owner.document_id===I);H&&X(W,S,!1,E);let _e=null;return Q&&q!==I?_e=he(W,"game_resume","playing"):H&&W.active_ms-W.last_checkpoint_active_ms>=r&&(W.checkpoints+=1,W.last_checkpoint_active_ms=W.active_ms,_e=he(W,"game_checkpoint","playing")),H||_e?(U(S,W,B),{record:Pe(W),cacheGeneration:E.generation,event:_e}):null}if(E.kind==="clear"||E.kind==="fail"){(E.hasStage||E.hasStep)&&$(W,E),W.time_owner&&W.time_owner.document_id===I&&X(W,S,!1,E),W.status=E.kind==="clear"?"cleared":"failed",W.time_owner=null;let q=he(W,E.kind==="clear"?"game_clear":"game_fail",E.kind==="clear"?"cleared":"failed");return U(S,W,B),{record:Pe(W),cacheGeneration:E.generation,event:q}}(E.hasStage||E.hasStep)&&$(W,E),b(W,S,E),W.time_owner&&W.time_owner.document_id===I&&X(W,S,!1,E),E.kind==="hint"?W.hints+=1:E.kind==="wrong"?W.wrong_answers+=1:E.kind==="checkpoint"&&(W.checkpoints+=1,W.last_checkpoint_active_ms=W.active_ms);let A={progress:"game_progress",hint:"game_hint",wrong:"game_wrong_answer",checkpoint:"game_checkpoint"}[E.kind];if(!A)return null;let V=he(W,A,"playing");return U(S,W,B),{record:Pe(W),cacheGeneration:E.generation,event:V}}function ke(S,E,B){if(S.generation!==B)return;let K=S.state;K.generation=E.generation,K.started=E.status!=="pending",K.cleared=E.status==="cleared",K.failed=E.status==="failed",K.playId=E.play_id,K.observationSeq=E.observation_seq,K.activeMs=E.active_ms,K.lastCheckpointActiveMs=E.last_checkpoint_active_ms,K.stage=E.stage,K.step=E.step,K.hints=E.hints,K.wrongAnswers=E.wrong_answers,K.checkpoints=E.checkpoints,S.timeOwner=!!(E.time_owner&&E.time_owner.document_id===I),K.timeOwner=S.timeOwner,(!S.timeOwner||!Z()||K.paused)&&(S.timeSampleAt=null,K.lastSampleAt=null)}function Me(S,E){if(!E||!O())return;let B=ae();B&&x(function(){B("event",E.name,L(S,E.record,E.status))},void 0)}function De(){return u||(u=new Promise(function(S,E){let B=e.indexedDB.open(l,1);B.addEventListener("upgradeneeded",function(){B.result.createObjectStore("records")}),B.addEventListener("error",function(){E(new Error("Telemetry database unavailable"))}),B.addEventListener("blocked",function(){E(new Error("Telemetry database blocked"))}),B.addEventListener("success",function(){let K=B.result;K.addEventListener("versionchange",function(){K.close()}),S(K)})})),u}async function Oe(S,E){let B=await De();return new Promise(function(K,W){let Ne=B.transaction(["records"],"readwrite",{durability:"strict"});if(Ne.durability!=="strict"){Ne.abort(),W(new Error("Durable telemetry transactions unavailable"));return}let A=Ne.objectStore("records"),V=A.get(S.gameId),q=null,Q=null;V.addEventListener("success",function(){try{let H=V.result===void 0?S.storage.getItem(c+S.gameId):V.result;if(V.result!==void 0&&!ce(H,S.gameId))throw new Error("Invalid durable telemetry record");let _e={getItem:function(){return H},setItem:function(Ie,Be){Q=Be,A.put(Be,S.gameId)}};q=re(S,E,_e),V.result===void 0&&Q===null&&q&&q.record&&_e.setItem(null,JSON.stringify(q.record))}catch{Ne.abort()}}),Ne.addEventListener("abort",function(){W(new Error("Telemetry transaction aborted"))}),Ne.addEventListener("complete",function(){Q!==null&&x(function(){S.storage.setItem(c+S.gameId,Q)},void 0),K(q)})})}function me(S,E){let B=S.generationBound?null:S.initialBinding,K=E.generation||S.generation;E.generation=K,E.binding=B,E.stage=v(E.stage),E.observedAt=Y(),E.observedWall=F(),E.visibleAt=Z();let W=S.queue.then(function(){return!O()||!S.persistenceEnabled?null:(E.binding&&(E.generation=E.binding.generation),S.locks.request(h+S.gameId,{mode:"exclusive"},function(){return O()?Oe(S,E):null}))}).then(function(Ne){if(Ne){if(Ne.stale){S.stale=!0,S.timeOwner=!1,S.state.timeOwner=!1;return}Ne.bindGeneration&&E.binding&&(E.binding.generation=Ne.cacheGeneration,E.binding.bound=!0,S.generation===K&&(S.generation=Ne.cacheGeneration,S.generationBound=!0)),Ne.record&&ke(S,Ne.record,Ne.cacheGeneration||E.generation||K),Me(S,Ne.event),E.kind==="initialize"&&Ne.record&&Ne.record.status==="playing"&&k(S)}});return S.queue=W.catch(function(){S.persistenceEnabled=!1,S.timeOwner=!1,S.state.timeOwner=!1}),S.queue}function Ee(S,E,B,K){let W=S.state;if(S.persistenceEnabled){let A={game_start:"start",game_progress:"progress",game_hint:"hint",game_wrong_answer:"wrong",game_checkpoint:"checkpoint",game_pause:"pause",game_resume:"resume",game_clear:"clear",game_fail:"fail"}[E];return A?(me(S,{kind:A,status:B,generation:S.generation,stage:W.stage,step:W.step,hasStage:!!(K&&K.hasStage),hasStep:!!(K&&K.hasStep),finalSample:A==="pause"}),!0):!1}return M||(W.playId||(W.playId=D()),!W.playId||!Number.isSafeInteger(W.observationSeq+1))||(W.observationSeq+=1),!1}function Ze(){w!==null&&(x(function(){typeof e.clearTimeout=="function"&&e.clearTimeout(w)},void 0),w=null,C=null)}function Ve(S){return m===S&&S.state.started&&!S.state.cleared&&!S.state.failed&&!S.state.paused&&Z()}function we(S){Ze(),!(!e.document||!Ve(S)||typeof e.setTimeout!="function")&&(C=S,w=x(function(){return e.setTimeout(function(){w=null;let E=C;if(C=null,!E||!Ve(E)){E&&m===E&&E.state.started&&!E.state.cleared&&!E.state.failed&&!Z()&&Qe(E);return}E.persistenceEnabled?me(E,{kind:"heartbeat",generation:E.generation,stage:E.state.stage,step:E.state.step}):M||(xe(E.state),E.state.activeMs-E.state.lastCheckpointActiveMs>=r&&(E.state.checkpoints+=1,E.state.lastCheckpointActiveMs=E.state.activeMs,Ee(E,"game_checkpoint","playing"))),we(E)},o)},null),w===null&&(C=null))}function Qe(S){if(m!==S)return!1;let E=S.state;return!E.started||E.cleared||E.failed||E.paused?!1:(S.persistenceEnabled||xe(E,!0),E.paused=!0,S.persistenceEnabled||(E.lastSampleAt=null),Ze(),Ee(S,"game_pause","playing"),!0)}function k(S){if(m!==S)return!1;let E=S.state;return!E.started||E.cleared||E.failed||!E.paused||!Z()?!1:(E.paused=!1,E.resumeArmed=!0,S.persistenceEnabled||(E.timeOwner=!0,S.timeOwner=!0,E.lastSampleAt=Y()),Ee(S,"game_resume","playing"),we(S),!0)}function ye(S,E){!E||typeof E!="object"&&typeof E!="function"||x(function(){let B=v(E.stage);B&&(S.stage=B);let K=E.step;typeof K=="number"&&Number.isFinite(K)&&K>=0&&(S.step=Math.min(d,Math.floor(K)))},void 0)}function fe(S){return x(function(){return!S||typeof S!="object"?{hasStage:!1,hasStep:!1}:{hasStage:!!v(S.stage),hasStep:typeof S.step=="number"&&Number.isFinite(S.step)&&S.step>=0}},{hasStage:!1,hasStep:!1})}function be(S,E,B){let K={};return S&&typeof S=="object"?(K.stage=S.stage,K.step=S.step,S.generation!==void 0&&(K.generation=S.generation)):typeof S=="string"&&(K.stage=S),typeof E=="number"&&(K.step=E),B!==void 0&&(K.generation=B),K}function de(S,E){if(m!==S||E&&E.generation!==void 0&&v(E.generation)!==S.generation)return!1;let B=S.state;return ye(B,E),B.cleared||B.failed?!1:B.started?(B.resumeArmed=!0,B.paused?k(S):!1):(B.started=!0,B.paused=!Z(),B.resumeArmed=!0,S.persistenceEnabled||(B.timeOwner=!0,S.timeOwner=!0,B.lastSampleAt=B.paused?null:Y()),B.lastCheckpointActiveMs=B.activeMs,Ee(S,"game_start","playing",fe(E)),we(S),!0)}function ue(S,E){return m!==S||E&&E.generation!==void 0&&v(E.generation)!==S.generation?!1:(Le(S),ye(S.state,E),de(S,E))}function Le(S){if(m!==S)return!1;let E=S.state,B=S.generation,K=D();return K?(Ze(),S.generation=K,S.generationBound=!0,S.state=ie(),S.state.generation=K,S.persistenceEnabled?me(S,{kind:"reset",generation:B,nextGeneration:K,stage:E.stage,step:E.step}):!M&&E.started&&!E.cleared&&!E.failed&&(E.playId||(E.playId=D()),E.playId&&Number.isSafeInteger(E.observationSeq+1)&&(E.observationSeq+=1)),!0):!1}function Ke(S,E,B){if(m!==S||typeof E!="string")return!1;if(B&&typeof B=="object"&&Object.prototype.hasOwnProperty.call(B,"generation")){let Ne=v(B.generation);if(!Ne||Ne!==S.generation)return!1}if(!Object.prototype.hasOwnProperty.call(gt,E))return!1;let K=gt[E];ye(S.state,B);let W=S.state;return K==="start"?de(S,B):K==="restart"?ue(S,B):K==="reset"?Le(S):K==="pause"?Qe(S):K==="resume"?(W.resumeArmed=!0,k(S)):K==="clear"||K==="fail"?!W.started||W.cleared||W.failed?!1:(!S.persistenceEnabled&&!W.paused&&Z()&&xe(W),W.cleared=K==="clear",W.failed=K==="fail",W.paused=!1,S.persistenceEnabled||(W.lastSampleAt=null,W.timeOwner=!1),Ze(),Ee(S,K==="clear"?"game_clear":"game_fail",K==="clear"?"cleared":"failed",fe(B)),!0):K==="progress"&&!W.started||!W.started||W.cleared||W.failed||W.paused?!1:(S.persistenceEnabled||xe(W),K==="progress"?Ee(S,"game_progress","playing",fe(B)):K==="hint"?(W.hints+=1,Ee(S,"game_hint","playing",fe(B))):K==="wrong"?(W.wrongAnswers+=1,Ee(S,"game_wrong_answer","playing",fe(B))):K==="checkpoint"&&(W.checkpoints+=1,W.lastCheckpointActiveMs=W.activeMs,Ee(S,"game_checkpoint","playing",fe(B))),K==="checkpoint"&&we(S),!0)}let gt={start:"start",game_start:"start",progress:"progress",game_progress:"progress",clear:"clear",game_clear:"clear",fail:"fail",game_fail:"fail",hint:"hint",game_hint:"hint",wrong:"wrong",wrong_answer:"wrong",game_wrong_answer:"wrong",restart:"restart",reset:"reset",game_reset:"reset",checkpoint:"checkpoint",game_checkpoint:"checkpoint",pause:"pause",game_pause:"pause",resume:"resume",game_resume:"resume"};function ft(S){let E=S.state;m===S&&!S.persistenceEnabled&&xe(E);let B=Ye(E);return{gameId:S.gameId,revision:S.revision||null,generation:S.generation,started:E.started,cleared:E.cleared,failed:E.failed,play_id:E.playId,observation_seq:E.observationSeq,paused:E.started&&!E.cleared&&E.paused,play_status:E.cleared?"cleared":E.failed?"failed":E.started?"playing":"not_started",stage:v(E.stage)||"playing",step:Number.isInteger(E.step)&&E.step>=0?E.step:0,active_seconds:B,elapsed_bucket:qe(B),hint_count:E.hints,wrong_count:E.wrongAnswers,checkpoint_count:E.checkpoints}}function Lt(S,E,B){return x(function(){return E(S)},B)}let un={track:function(){return!1},start:function(){return!1},progress:function(){return!1},clear:function(){return!1},fail:function(){return!1},hint:function(){return!1},wrong:function(){return!1},restart:function(){return!1},reset:function(){return!1},checkpoint:function(){return!1},snapshot:function(){return null},flush:function(){return Promise.resolve()}};function Co(S,E,B,K){let W={gameId:S,revision:E,state:B,generation:B.generation,generationBound:!!K.record,initialBinding:{generation:B.generation,bound:!!K.record},persistenceEnabled:K.enabled,storage:K.storage||null,locks:K.locks||null,queue:Promise.resolve(),timeOwner:!1,timeSampleAt:null,pageViewed:!1,api:null};return W.api={gameId:S,track:function(Ne,A){return Lt(W,function(V){return Ke(V,Ne,A)},!1)},start:function(Ne,A,V){return Lt(W,function(q){return de(q,be(Ne,A,V))},!1)},progress:function(Ne,A,V){return Lt(W,function(q){return Ke(q,"progress",be(Ne,A,V))},!1)},clear:function(Ne,A,V){return Lt(W,function(q){return Ke(q,"clear",be(Ne,A,V))},!1)},fail:function(Ne,A,V){return Lt(W,function(q){return Ke(q,"fail",be(Ne,A,V))},!1)},hint:function(Ne,A,V){return Lt(W,function(q){return Ke(q,"hint",be(Ne,A,V))},!1)},wrong:function(Ne,A,V){return Lt(W,function(q){return Ke(q,"wrong",be(Ne,A,V))},!1)},restart:function(Ne,A,V){return Lt(W,function(q){return ue(q,be(Ne,A,V))},!1)},reset:function(){return Lt(W,Le,!1)},checkpoint:function(Ne,A,V){return Lt(W,function(q){return Ke(q,"checkpoint",be(Ne,A,V))},!1)},snapshot:function(){return Lt(W,ft,null)},flush:async function(){let Ne;do Ne=W.queue,await Ne;while(Ne!==W.queue)}},W}function ei(S){if(m===S){S.state.started&&!S.state.cleared&&!S.state.failed&&S.state.paused&&Z()&&k(S);return}m&&Qe(m),Ze(),m=S,S.state.started&&!S.state.cleared&&!S.state.failed&&S.state.paused&&Z()&&k(S)}function dr(S){return x(function(){return S&&typeof S=="object"?S:{}},{})}function pr(S){return x(function(){S=dr(S);let E=v(S.gameId);if(!E)return un;let B=v(S.revision),K=_[E];if(K)!K.revision&&B&&(K.revision=B);else{let W=Ce(E),Ne=W.record?Te(W.record):ie();K=Co(E,B,Ne,W),_[E]=K,W.enabled&&me(K,{kind:"initialize",generation:Ne.generation,stage:Ne.stage,step:Ne.step})}return ei(K),He(K),K.api},un)}function Yt(S,E){return!m||!m.api?!1:x(function(){return m.api[S].apply(m.api,E||[])},!1)}let Vi={init:pr,track:function(S,E){return Yt("track",[S,E])},start:function(S,E,B){return Yt("start",[S,E,B])},progress:function(S,E,B){return Yt("progress",[S,E,B])},clear:function(S,E,B){return Yt("clear",[S,E,B])},fail:function(S,E,B){return Yt("fail",[S,E,B])},hint:function(S,E,B){return Yt("hint",[S,E,B])},wrong:function(S,E,B){return Yt("wrong",[S,E,B])},restart:function(S,E,B){return Yt("restart",[S,E,B])},reset:function(){return Yt("reset",[])},checkpoint:function(S,E,B){return Yt("checkpoint",[S,E,B])},snapshot:function(){return Yt("snapshot",[])},flush:function(){return Yt("flush",[])||Promise.resolve()}};function Ro(S){x(function(){let E=S&&S.detail;if(!E||typeof E!="object"||typeof E.type!="string"||!Object.prototype.hasOwnProperty.call(gt,E.type))return;let B;if(E.gameId!==void 0){let K=v(E.gameId);if(!K)return;B=pr({gameId:K,revision:E.revision})}else if(m)B=m.api;else return;if(B&&typeof B.track=="function"){let K={stage:E.stage,step:E.step};E.generation!==void 0&&(K.generation=E.generation),B.track(E.type,K)}},void 0)}function xs(){x(function(){let S=m;!S||!S.state.started||S.state.cleared||(Z()?S.state.resumeArmed&&k(S):Qe(S))},void 0)}function Io(){x(function(){m&&Qe(m)},void 0)}function Po(S){x(function(){if(!S||S.persisted!==!0)return;let E=m;E&&E.state.resumeArmed&&k(E)},void 0)}x(function(){M=G()},void 0),x(function(){typeof e.addEventListener=="function"&&e.addEventListener("akashic:game",Ro)},void 0),x(function(){typeof e.addEventListener=="function"&&e.addEventListener("pagehide",Io)},void 0),x(function(){typeof e.addEventListener=="function"&&e.addEventListener("pageshow",Po)},void 0),x(function(){e.document&&typeof e.document.addEventListener=="function"&&e.document.addEventListener("visibilitychange",xs)},void 0),x(function(){e.AkashicTelemetry=Vi},void 0),x(function(){typeof ps=="object"&&ps.exports&&(ps.exports=Vi)},void 0)})(typeof window<"u"?window:typeof globalThis<"u"?globalThis:null)});var gh=[3,7,5,8,4,6,8,4],gr=.9;function _h(i,e){let t=i+1550,n=Math.floor(t/1020),s=Math.max(0,Math.floor((t-3560)/1020)+1),r=[],o=[];for(let a=s;a<=n;a++){let c=gh[a%gh.length],u=((t-a*1020)/3560-.5)*9.4;for(let h=0;h<c;h++){let f=a*8+h;if(e.has(f))continue;let d=h%3,g=u+(d-(Math.min(c,3)-1)/2)*.38+Math.floor(h/3)*.098,_=1.11+Math.floor(h/3)*.28+d*.018,m={id:f,slot:a%4*8+h,x:g,z:_};r.push(m),Math.abs(g)<=gr&&o.push(m)}}return{onPlatform:r,atDoor:o,firstId:s*8}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kh=0,ql=1,jh=2;var Yl=1,Qh=2,qn=3,ai=0,Qt=1,Yn=2,ui=0,Ji=1,Zl=2,Jl=3,$l=4,ef=5,Ui=100,tf=101,nf=102,sf=103,rf=104,of=200,af=201,cf=202,lf=203,oa=204,aa=205,uf=206,hf=207,ff=208,df=209,pf=210,mf=211,gf=212,_f=213,xf=214,za=0,ka=1,Va=2,$i=3,Ga=4,Ha=5,Wa=6,Xa=7,Kl=0,yf=1,vf=2,hi=0,Mf=1,Sf=2,bf=3,Tf=4,Ef=5,Af=6,wf=7;var jl=300,is=301,ss=302,qa=303,Ya=304,co=306,ca=1e3,wi=1001,la=1002,nn=1003,Uf=1004;var lo=1005;var Dn=1006,Za=1007;var Ii=1008;var Fn=1009,Ql=1010,eu=1011,Ks=1012,Ja=1013,Pi=1014,On=1015,js=1016,$a=1017,Ka=1018,Qs=1020,tu=35902,nu=35899,iu=1021,su=1022,wn=1023,Ns=1026,er=1027,ja=1028,Qa=1029,ru=1030,ec=1031;var tc=1033,uo=33776,ho=33777,fo=33778,po=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,cc=37496,lc=37808,uc=37809,hc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,_c=37816,xc=37817,yc=37818,vc=37819,Mc=37820,Sc=37821,bc=36492,Tc=36494,Ec=36495,Ac=36283,wc=36284,Uc=36285,Cc=36286;var Rr=2300,ua=2301,ra=2302,Ll=2400,Dl=2401,Nl=2402;var Cf=3200,Rf=3201;var ou=0,If=1,fi="",$t="srgb",Ki="srgb-linear",Ir="linear",xt="srgb";var Yi=7680;var Fl=519,Pf=512,Lf=513,Df=514,au=515,Nf=516,Ff=517,Of=518,Bf=519,Ol=35044,mo=35048;var cu="300 es",Ln=2e3,Pr=2001;var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,Ar=Math.PI/180,Fs=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function lu(i,e){return(i%e+e)%e}function Mm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sm(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function bm(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function Tm(i,e=1){return e-Math.abs(lu(i,e*2)-e)}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Um(i,e){return i+Math.random()*(e-i)}function Cm(i){return i*(.5-Math.random())}function Rm(i){i!==void 0&&(xh=i);let e=xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Im(i){return i*Ar}function Pm(i){return i*Fs}function Lm(i){return(i&i-1)===0&&i!==0}function Dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vt={DEG2RAD:Ar,RAD2DEG:Fs,generateUUID:rs,clamp:at,euclideanModulo:lu,mapLinear:Mm,inverseLerp:Sm,lerp:wr,damp:bm,pingpong:Tm,smoothstep:Em,smootherstep:Am,randInt:wm,randFloat:Um,randFloatSpread:Cm,seededRandom:Rm,degToRad:Im,radToDeg:Pm,isPowerOfTwo:Lm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Fm,normalize:Jt,denormalize:Ls},Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*_,T=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),w=Math.atan2(R,p*T);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let M=a*T;if(c=c*m+f*M,l=l*m+d*M,u=u*m+g*M,h=h*m+_*M,m===1-a){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new z,yh=new An,it=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],T=s[1],y=s[4],M=s[7],R=s[2],w=s[5],C=s[8];return r[0]=o*_+a*T+c*R,r[3]=o*m+a*y+c*w,r[6]=o*p+a*M+c*C,r[1]=l*_+u*T+h*R,r[4]=l*m+u*y+h*w,r[7]=l*p+u*M+h*C,r[2]=f*_+d*T+g*R,r[5]=f*m+d*y+g*w,r[8]=f*p+d*M+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(al.makeScale(e,t)),this}rotate(e){return this.premultiply(al.makeRotation(-e)),this}translate(e,t){return this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},al=new it;function uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){let i=Lr("canvas");return i.style.display="block",i}var vh={};function Os(i){i in vh||(vh[i]=!0,console.warn(i))}function kf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Mh,fromXYZ:Sh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var ht=Om();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Lr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,Bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cl(s[o].image)):r.push(cl(s[o]))}else r=cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zm=0,ll=new z,sn=class i extends ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=Dn,o=Ii,a=wn,c=Fn,l=i.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=rs(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ca:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ca:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=jl;sn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(d+1)/2,R=(p+1)/2,w=(u+f)/4,C=(h+_)/4,I=(g+m)/4;return y>M&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=C/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=I/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-_)/T,this.z=(f-u)/T,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),Do.subVectors(this.max,_r),Ms.subVectors(e.a,_r),Ss.subVectors(e.b,_r),bs.subVectors(e.c,_r),vi.subVectors(Ss,Ms),Mi.subVectors(bs,Ss),Hi.subVectors(Ms,bs);let t=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Hi.z,Hi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Hi.z,0,-Hi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Hi.y,Hi.x,0];return!ul(t,Ms,Ss,bs,Do)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,Ms,Ss,bs,Do))?!1:(No.crossVectors(vi,Mi),t=[No.x,No.y,No.z],ul(t,Ms,Ss,bs,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,Lo=new Hn,Ms=new z,Ss=new z,bs=new z,vi=new z,Mi=new z,Hi=new z,_r=new z,Do=new z,No=new z,Wi=new z;function ul(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),c=e.dot(Wi),l=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var km=new Hn,xr=new z,hl=new z,Wn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):km.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(hl)),this.expandByPoint(xr.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new z,fl=new z,Fo=new z,Si=new z,dl=new z,Oo=new z,pl=new z,zs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fl.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(fl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=Si.dot(this.direction),c=-Si.dot(Fo),l=Si.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fl).addScaledVector(Fo,f),d}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,s,r){dl.subVectors(t,e),Oo.subVectors(n,e),pl.crossVectors(dl,Oo);let o=this.direction.dot(pl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,e);let c=a*this.direction.dot(Oo.crossVectors(Si,Oo));if(c<0)return null;let l=a*this.direction.dot(dl.cross(Si));if(l<0||c+l>o)return null;let u=-a*Si.dot(pl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Gm)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),bi.crossVectors(n,dn),bi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),bi.crossVectors(n,dn)),bi.normalize(),Bo.crossVectors(dn,bi),s[0]=bi.x,s[4]=Bo.x,s[8]=dn.x,s[1]=bi.y,s[5]=Bo.y,s[9]=dn.y,s[2]=bi.z,s[6]=Bo.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],T=n[3],y=n[7],M=n[11],R=n[15],w=s[0],C=s[4],I=s[8],x=s[12],v=s[1],D=s[5],F=s[9],Y=s[13],Z=s[2],P=s[6],N=s[10],G=s[14],O=s[3],j=s[7],oe=s[11],ne=s[15];return r[0]=o*w+a*v+c*Z+l*O,r[4]=o*C+a*D+c*P+l*j,r[8]=o*I+a*F+c*N+l*oe,r[12]=o*x+a*Y+c*G+l*ne,r[1]=u*w+h*v+f*Z+d*O,r[5]=u*C+h*D+f*P+d*j,r[9]=u*I+h*F+f*N+d*oe,r[13]=u*x+h*Y+f*G+d*ne,r[2]=g*w+_*v+m*Z+p*O,r[6]=g*C+_*D+m*P+p*j,r[10]=g*I+_*F+m*N+p*oe,r[14]=g*x+_*Y+m*G+p*ne,r[3]=T*w+y*v+M*Z+R*O,r[7]=T*C+y*D+M*P+R*j,r[11]=T*I+y*F+M*N+R*oe,r[15]=T*x+y*Y+M*G+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],T=h*m*l-_*f*l+_*c*d-a*m*d-h*c*p+a*f*p,y=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,M=u*_*l-g*h*l+g*a*d-o*_*d-u*a*p+o*h*p,R=g*h*c-u*_*c-g*a*f+o*_*f+u*a*m-o*h*m,w=t*T+n*y+s*M+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=T*C,e[1]=(_*f*r-h*m*r-_*s*d+n*m*d+h*s*p-n*f*p)*C,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*C,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*C,e[4]=y*C,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*C,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*C,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*C,e[8]=M*C,e[9]=(g*h*r-u*_*r-g*n*d+t*_*d+u*n*p-t*h*p)*C,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*C,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*C,e[12]=R*C,e[13]=(u*_*s-g*h*s+g*n*f-t*_*f-u*n*m+t*h*m)*C,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*C,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,_=o*u,m=o*h,p=a*h,T=c*l,y=c*u,M=c*h,R=n.x,w=n.y,C=n.z;return s[0]=(1-(_+p))*R,s[1]=(d+M)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+p))*w,s[6]=(m+T)*w,s[7]=0,s[8]=(g+y)*C,s[9]=(m-T)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),a=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],In.copy(this);let l=1/r,u=1/o,h=1/a;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ln,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Ln)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Pr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ln,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Ln)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Pr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new z,In=new vt,Vm=new z(0,0,0),Gm=new z(1,1,1),bi=new z,Bo=new z,dn=new z,bh=new vt,Th=new An,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hm=0,Eh=new z,Es=new An,ii=new vt,zo=new z,yr=new z,Wm=new z,Xm=new An,Ah=new z(1,0,0),wh=new z(0,1,0),Uh=new z(0,0,1),Ch={type:"added"},qm={type:"removed"},As={type:"childadded",child:null},ml={type:"childremoved",child:null},Ft=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new mn,n=new An,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new it}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zo.copy(e):zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(yr,zo,this.up):ii.lookAt(zo,yr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ii),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ft.DEFAULT_UP=new z(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new z,si=new z,gl=new z,ri=new z,ws=new z,Us=new z,Rh=new z,_l=new z,xl=new z,yl=new z,vl=new _t,Ml=new _t,Sl=new _t,Ai=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),si.subVectors(n,t),gl.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(si),c=Pn.dot(gl),l=si.dot(si),u=si.dot(gl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return vl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),vl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,n),Sl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vl,r.x),o.addScaledVector(Ml,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),si.subVectors(e,t),Pn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Pn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Us.subVectors(r,n),_l.subVectors(e,n);let c=ws.dot(_l),l=Us.dot(_l);if(c<=0&&l<=0)return t.copy(n);xl.subVectors(e,s);let u=ws.dot(xl),h=Us.dot(xl);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ws,o);yl.subVectors(e,r);let d=ws.dot(yl),g=Us.dot(yl);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Us,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Rh.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Rh,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(ws,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ko={h:0,s:0,l:0};function bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=lu(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bl(o,r,e+1/3),this.g=bl(o,r,e),this.b=bl(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ht.workingToColorSpace(Ht.copy(this),e),Math.round(at(Ht.r*255,0,255))*65536+Math.round(at(Ht.g*255,0,255))*256+Math.round(at(Ht.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=$t){ht.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(ko);let n=wr(Ti.h,ko.h,t),s=wr(Ti.s,ko.s,t),r=wr(Ti.l,ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Je;Je.NAMES=Vf;var Ym=0,Xn=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Ji,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new z,Vo=new Ue,Zm=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}};var Fr=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jm=0,En=new vt,Tl=new Ft,Cs=new z,pn=new Hn,vr=new Hn,kt=new z,It=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uu(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Tl.lookAt(e),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(pn.min,vr.min),pn.expandByPoint(kt),kt.addVectors(pn.max,vr.max),pn.expandByPoint(kt)):(pn.expandByPoint(vr.min),pn.expandByPoint(vr.max))}pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)kt.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(e,l),kt.add(Cs)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new z,c[I]=new z;let l=new z,u=new z,h=new z,f=new Ue,d=new Ue,g=new Ue,_=new z,m=new z;function p(I,x,v){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,v),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,v),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(D),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[I].add(_),a[x].add(_),a[v].add(_),c[I].add(m),c[x].add(m),c[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,x=T.length;I<x;++I){let v=T[I],D=v.start,F=v.count;for(let Y=D,Z=D+F;Y<Z;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let y=new z,M=new z,R=new z,w=new z;function C(I){R.fromBufferAttribute(s,I),w.copy(R);let x=a[I];y.copy(x),y.sub(R.multiplyScalar(R.dot(x))).normalize(),M.crossVectors(w,x);let D=M.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,x=T.length;I<x;++I){let v=T[I],D=v.start,F=v.count;for(let Y=D,Z=D+F;Y<Z;Y+=3)C(e.getX(Y+0)),C(e.getX(Y+1)),C(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Wt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new vt,Xi=new zs,Go=new Wn,Ph=new z,Ho=new z,Wo=new z,Xo=new z,El=new z,qo=new z,Lh=new z,Yo=new z,mt=class extends Ft{constructor(e=new It,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(El.fromBufferAttribute(h,e),o?qo.addScaledVector(El,u):qo.addScaledVector(El.sub(t),u))}t.add(qo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Go.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Go,Ph)===null||Xi.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=T,R=y;M<R;M+=3){let w=a.getX(M),C=a.getX(M+1),I=a.getX(M+2);s=Zo(this,p,e,n,l,u,h,w,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let T=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Zo(this,o,e,n,l,u,h,T,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=T,R=y;M<R;M+=3){let w=M,C=M+1,I=M+2;s=Zo(this,p,e,n,l,u,h,w,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let T=m,y=m+1,M=m+2;s=Zo(this,o,e,n,l,u,h,T,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $m(i,e,t,n,s,r,o,a){let c;if(e.side===Qt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ai,a),c===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Yo);return l<t.near||l>t.far?null:{distance:l,point:Yo.clone(),object:i}}function Zo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ho),i.getVertexPosition(c,Wo),i.getVertexPosition(l,Xo);let u=$m(i,e,t,n,Ho,Wo,Xo,Lh);if(u){let h=new z;Ai.getBarycoord(Lh,Ho,Wo,Xo,h),s&&(u.uv=Ai.getInterpolatedAttribute(s,a,c,l,h,new Ue)),r&&(u.uv1=Ai.getInterpolatedAttribute(r,a,c,l,h,new Ue)),o&&(u.normal=Ai.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};Ai.getNormal(Ho,Wo,Xo,f.normal),u.face=f,u.barycoord=h}return u}var Xt=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function g(_,m,p,T,y,M,R,w,C,I,x){let v=M/C,D=R/I,F=M/2,Y=R/2,Z=w/2,P=C+1,N=I+1,G=0,O=0,j=new z;for(let oe=0;oe<N;oe++){let ne=oe*D-Y;for(let ge=0;ge<P;ge++){let Ge=ge*v-F;j[_]=Ge*T,j[m]=ne*y,j[p]=Z,l.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=w>0?1:-1,u.push(j.x,j.y,j.z),h.push(ge/C),h.push(1-oe/I),G+=1}}for(let oe=0;oe<I;oe++)for(let ne=0;ne<C;ne++){let ge=f+ne+P*oe,Ge=f+ne+P*(oe+1),Xe=f+(ne+1)+P*(oe+1),qe=f+(ne+1)+P*oe;c.push(ge,Ge,qe),c.push(Ge,Xe,qe),O+=6}a.addGroup(d,O,x),d+=O,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function Km(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Gf={clone:os,merge:qt},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Br=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new z,Dh=new Ue,Nh=new Ue,Kt=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,Nh),t.subVectors(Nh,Dh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=-90,Is=1,pa=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Rs,Is,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Rs,Is,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Rs,Is,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Rs,Is,e,t);a.layers=this.layers,this.add(a);let c=new Kt(Rs,Is,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Rs,Is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zr=class extends sn{constructor(e=[],t=is,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ma=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xt(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ui});r.uniforms.tEquirect.value=t;let o=new mt(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Dn),new pa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var kr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vr=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ga=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=nn,u=nn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new vt,Fh=new vt,Jo=[],Oh=new Hn,t0=new vt,Mr=new mt,Sr=new Wn,ji=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Oh.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Sr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Fh.multiplyMatrices(n,Ps),Mr.matrixWorld=Fh,Mr.raycast(e,Jo);for(let o=0,a=Jo.length;o<a;o++){let c=Jo[o];c.instanceId=r,c.object=this,t.push(c)}Jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,ja,On));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Al=new z,n0=new z,i0=new it,Vn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Al.subVectors(n,t).cross(n0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||i0.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Wn,s0=new Ue(.5,.5),$o=new z,Gs=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],T=r[12],y=r[13],M=r[14],R=r[15];if(s[0].setComponents(l-o,d-u,p-g,R-T).normalize(),s[1].setComponents(l+o,d+u,p+g,R+T).normalize(),s[2].setComponents(l+a,d+h,p+_,R+y).normalize(),s[3].setComponents(l-a,d-h,p-_,R-y).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,p-m,R-M).normalize();else if(s[4].setComponents(l-c,d-f,p-m,R-M).normalize(),t===Ln)s[5].setComponents(l+c,d+f,p+m,R+M).normalize();else if(t===Pr)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=s0.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($o.x=s.normal.x>0?e.max.x:e.min.x,$o.y=s.normal.y>0?e.max.y:e.min.y,$o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_a=new z,xa=new z,Bh=new vt,br=new zs,Ko=new Wn,wl=new z,zh=new z,ya=class extends Ft{constructor(e=new It,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_a.fromBufferAttribute(t,s-1),xa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_a.distanceTo(xa);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;Bh.copy(s).invert(),br.copy(e.ray).applyMatrix4(Bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){let p=u.getX(_),T=u.getX(_+1),y=jo(this,e,br,c,p,T,_);y&&t.push(y)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(d),p=jo(this,e,br,c,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){let p=jo(this,e,br,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=jo(this,e,br,c,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(_a.fromBufferAttribute(a,s),xa.fromBufferAttribute(a,r),t.distanceSqToSegment(_a,xa,wl,zh)>n)return;wl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(wl);if(!(l<e.near||l>e.far))return{distance:l,point:zh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var kh=new z,Vh=new z,Gr=class extends ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kh.fromBufferAttribute(t,s),Vh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kh.distanceTo(Vh);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gh=new vt,Bl=new zs,Qo=new Wn,ea=new z,Hr=class extends Ft{constructor(e=new It,t=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;Gh.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(Gh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=l.getX(g);ea.fromBufferAttribute(h,m),Hh(ea,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)ea.fromBufferAttribute(h,g),Hh(ea,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hh(i,e,t,n,s,r,o){let a=Bl.distanceSqToPoint(i);if(a<t){let c=new z;Bl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Wr=class extends sn{constructor(e,t,n=Pi,s,r,o,a=nn,c=nn,l,u=Ns,h=1){if(u!==Ns&&u!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class i extends It{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,_=s+1,m=new z,p=new z;for(let T=0;T<=g;T++){let y=0,M=0,R=0,w=0;if(T<=n){let x=T/n,v=x*Math.PI/2;M=-u-e*Math.cos(v),R=e*Math.sin(v),w=-e*Math.cos(v),y=x*h}else if(T<=n+r){let x=(T-n)/r;M=-u+x*t,R=e,w=0,y=h+x*f}else{let x=(T-n-r)/n,v=x*Math.PI/2;M=u+e*Math.sin(v),R=e*Math.cos(v),w=e*Math.sin(v),y=h+f+x*h}let C=Math.max(0,Math.min(1,y/d)),I=0;T===0?I=.5/s:T===g&&(I=-.5/s);for(let x=0;x<=s;x++){let v=x/s,D=v*Math.PI*2,F=Math.sin(D),Y=Math.cos(D);p.x=-R*Y,p.y=M,p.z=R*F,a.push(p.x,p.y,p.z),m.set(-R*Y,w,R*F),m.normalize(),c.push(m.x,m.y,m.z),l.push(v+I,C)}if(T>0){let x=(T-1)*_;for(let v=0;v<s;v++){let D=x+v,F=x+v+1,Y=T*_+v,Z=T*_+v+1;o.push(D,F,Y),o.push(F,Z,Y)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Qi=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],m=n/2,p=0;T(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function T(){let M=new z,R=new z,w=0,C=(t-e)/n;for(let I=0;I<=r;I++){let x=[],v=I/r,D=v*(t-e)+e;for(let F=0;F<=s;F++){let Y=F/s,Z=Y*c+a,P=Math.sin(Z),N=Math.cos(Z);R.x=D*P,R.y=-v*n+m,R.z=D*N,h.push(R.x,R.y,R.z),M.set(P,C,N).normalize(),f.push(M.x,M.y,M.z),d.push(Y,1-v),x.push(g++)}_.push(x)}for(let I=0;I<s;I++)for(let x=0;x<r;x++){let v=_[x][I],D=_[x+1][I],F=_[x+1][I+1],Y=_[x][I+1];(e>0||x!==0)&&(u.push(v,D,Y),w+=3),(t>0||x!==r-1)&&(u.push(D,F,Y),w+=3)}l.addGroup(p,w,0),p+=w}function y(M){let R=g,w=new Ue,C=new z,I=0,x=M===!0?e:t,v=M===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let Z=F/s*c+a,P=Math.cos(Z),N=Math.sin(Z);C.x=x*N,C.y=m*v,C.z=x*P,h.push(C.x,C.y,C.z),f.push(0,v,0),w.x=P*.5+.5,w.y=N*.5*v+.5,d.push(w.x,w.y),g++}for(let F=0;F<s;F++){let Y=R+F,Z=D+F;M===!0?u.push(Z,Z+1,Y):u.push(Z+1,Z,Y),I+=3}l.addGroup(p,I,M===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qr=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let y=new z,M=new z,R=new z;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],M),d(t[w+2],R),c(y,M,R,T)}function c(T,y,M,R){let w=R+1,C=[];for(let I=0;I<=w;I++){C[I]=[];let x=T.clone().lerp(M,I/w),v=y.clone().lerp(M,I/w),D=w-I;for(let F=0;F<=D;F++)F===0&&I===w?C[I][F]=x:C[I][F]=x.clone().lerp(v,F/D)}for(let I=0;I<w;I++)for(let x=0;x<2*(w-I)-1;x++){let v=Math.floor(x/2);x%2===0?(f(C[I][v+1]),f(C[I+1][v]),f(C[I][v])):(f(C[I][v+1]),f(C[I+1][v+1]),f(C[I+1][v]))}}function l(T){let y=new z;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(T),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let T=new z;for(let y=0;y<r.length;y+=3){T.x=r[y+0],T.y=r[y+1],T.z=r[y+2];let M=m(T)/2/Math.PI+.5,R=p(T)/Math.PI+.5;o.push(M,1-R)}g(),h()}function h(){for(let T=0;T<o.length;T+=6){let y=o[T+0],M=o[T+2],R=o[T+4],w=Math.max(y,M,R),C=Math.min(y,M,R);w>.9&&C<.1&&(y<.2&&(o[T+0]+=1),M<.2&&(o[T+2]+=1),R<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,y){let M=T*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let T=new z,y=new z,M=new z,R=new z,w=new Ue,C=new Ue,I=new Ue;for(let x=0,v=0;x<r.length;x+=9,v+=6){T.set(r[x+0],r[x+1],r[x+2]),y.set(r[x+3],r[x+4],r[x+5]),M.set(r[x+6],r[x+7],r[x+8]),w.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),I.set(o[v+4],o[v+5]),R.copy(T).add(y).add(M).divideScalar(3);let D=m(R);_(w,v+0,T,D),_(C,v+2,y,D),_(I,v+4,M,D)}}function _(T,y,M,R){R<0&&T.x===1&&(o[y]=T.x-1),M.x===0&&M.z===0&&(o[y]=R/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Yr=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ue:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new vt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qs=class extends gn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends qs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ta=new z,Ul=new fu,Cl=new fu,Rl=new fu,Ma=class extends gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),l=ta);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ul.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,m),Cl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,m),Rl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Cl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Rl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ul.calc(c),Cl.calc(c),Rl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function r0(i,e){let t=1-i;return t*t*e}function o0(i,e){return 2*(1-i)*i*e}function a0(i,e){return i*i*e}function Ur(i,e,t,n){return r0(i,e)+o0(i,t)+a0(i,n)}function c0(i,e){let t=1-i;return t*t*t*e}function l0(i,e){let t=1-i;return 3*t*t*i*e}function u0(i,e){return 3*(1-i)*i*i*e}function h0(i,e){return i*i*i*e}function Cr(i,e,t,n,s){return c0(i,e)+l0(i,t)+u0(i,n)+h0(i,s)}var Zr=class extends gn{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,s.x,r.x,o.x,a.x),Cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends gn{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,s.x,r.x,o.x,a.x),Cr(e,s.y,r.y,o.y,a.y),Cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jr=class extends gn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends gn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends gn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends gn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(e,s.x,r.x,o.x),Ur(e,s.y,r.y,o.y),Ur(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Wh(a,c.x,l.x,u.x,h.x),Wh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},zl=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:Ma,CubicBezierCurve:Zr,CubicBezierCurve3:Sa,EllipseCurve:qs,LineCurve:Jr,LineCurve3:ba,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Ta,SplineCurve:Kr}),Ea=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zl[s.type]().fromJSON(s))}return this}},jr=class extends Ea{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jr(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $r(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Zr(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Kr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new qs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ys=class extends jr{constructor(e){super(e),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new jr().fromJSON(s))}return this}};function f0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=_0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Qr(r,o,t,a,c,l,0),o}function Hf(i,e,t,n,s){let r;if(s===U0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Xh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Xh(o/n|0,i[o],i[o+1],r);return r&&Zs(r,r.next)&&(to(r),r=r.next),r}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zs(t,t.next)||wt(t.prev,t,t.next)===0)){if(to(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&S0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?p0(i,n,s,r):d0(i)){e.push(c.i,i.i,l.i),to(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=m0(es(i),e),Qr(i,e,t,n,s,r,2)):o===2&&g0(i,e,t,n,s,r):Qr(es(i),e,t,n,s,r,1);break}}}function d0(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Er(s,a,r,c,o,l,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),_=Math.max(a,c,l),m=Math.max(u,h,f),p=kl(d,g,e,t,n),T=kl(_,m,e,t,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=T;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Er(a,u,c,h,l,f,y.x,y.y)&&wt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Er(a,u,c,h,l,f,M.x,M.y)&&wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Er(a,u,c,h,l,f,y.x,y.y)&&wt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=T;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Er(a,u,c,h,l,f,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function m0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zs(n,s)&&Xf(n,t,t.next,s)&&eo(n,s)&&eo(s,n)&&(e.push(n.i,t.i,s.i),to(t),to(t.next),t=i=s),t=t.next}while(t!==i);return es(t)}function g0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E0(o,a)){let c=qf(o,a);o=es(o,o.next),c=es(c,c.next),Qr(o,e,t,n,s,r,0),Qr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Hf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(T0(l))}s.sort(x0);for(let r=0;r<s.length;r++)t=y0(s[r],t);return t}function x0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function y0(i,e){let t=v0(i,e);if(!t)return e;let n=qf(t,i);return es(n,n.next),es(t,t.next)}function v0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Zs(i,t))return t;do{if(Zs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Wf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);eo(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&M0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function M0(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function S0(i,e,t,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function kl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function T0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Wf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Er(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Wf(i,e,t,n,s,r,o,a)}function E0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!A0(i,e)&&(eo(i,e)&&eo(e,i)&&w0(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||Zs(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zs(i,e){return i.x===e.x&&i.y===e.y}function Xf(i,e,t,n){let s=ia(wt(i,e,t)),r=ia(wt(i,e,n)),o=ia(wt(t,n,i)),a=ia(wt(t,n,e));return!!(s!==r&&o!==a||s===0&&na(i,t,e)||r===0&&na(i,n,e)||o===0&&na(t,i,n)||a===0&&na(t,e,n))}function na(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ia(i){return i>0?1:i<0?-1:0}function A0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function eo(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function w0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qf(i,e){let t=Vl(i.i,i.x,i.y),n=Vl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xh(i,e,t,n){let s=Vl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gl=class{static triangulate(e,t,n=2){return f0(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qh(e),Yh(n,e);let o=e.length;t.forEach(qh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Yh(n,t[c]);let a=Gl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function qh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var no=class i extends It{constructor(e=new Ys([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:C0,y,M=!1,R,w,C,I;p&&(y=p.getSpacedPoints(u),M=!0,f=!1,R=p.computeFrenetFrames(u,!1),w=new z,C=new z,I=new z),f||(m=0,d=0,g=0,_=0);let x=a.extractPoints(l),v=x.shape,D=x.holes;if(!Zi.isClockWise(v)){v=v.reverse();for(let J=0,te=D.length;J<te;J++){let se=D[J];Zi.isClockWise(se)&&(D[J]=se.reverse())}}function Y(J){let se=10000000000000001e-36,ee=J[0];for(let le=1;le<=J.length;le++){let ae=le%J.length,ve=J[ae],He=ve.x-ee.x,Pe=ve.y-ee.y,U=He*He+Pe*Pe,b=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(ee.x),Math.abs(ee.y)),X=se*b*b;if(U<=X){J.splice(ae,1),le--;continue}ee=ve}}Y(v),D.forEach(Y);let Z=D.length,P=v;for(let J=0;J<Z;J++){let te=D[J];v=v.concat(te)}function N(J,te,se){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(te,se)}let G=v.length;function O(J,te,se){let ee,le,ae,ve=J.x-te.x,He=J.y-te.y,Pe=se.x-J.x,U=se.y-J.y,b=ve*ve+He*He,X=ve*U-He*Pe;if(Math.abs(X)>Number.EPSILON){let $=Math.sqrt(b),he=Math.sqrt(Pe*Pe+U*U),re=te.x-He/$,ke=te.y+ve/$,Me=se.x-U/he,De=se.y+Pe/he,Oe=((Me-re)*U-(De-ke)*Pe)/(ve*U-He*Pe);ee=re+ve*Oe-J.x,le=ke+He*Oe-J.y;let me=ee*ee+le*le;if(me<=2)return new Ue(ee,le);ae=Math.sqrt(me/2)}else{let $=!1;ve>Number.EPSILON?Pe>Number.EPSILON&&($=!0):ve<-Number.EPSILON?Pe<-Number.EPSILON&&($=!0):Math.sign(He)===Math.sign(U)&&($=!0),$?(ee=-He,le=ve,ae=Math.sqrt(b)):(ee=ve,le=He,ae=Math.sqrt(b/2))}return new Ue(ee/ae,le/ae)}let j=[];for(let J=0,te=P.length,se=te-1,ee=J+1;J<te;J++,se++,ee++)se===te&&(se=0),ee===te&&(ee=0),j[J]=O(P[J],P[se],P[ee]);let oe=[],ne,ge=j.concat();for(let J=0,te=Z;J<te;J++){let se=D[J];ne=[];for(let ee=0,le=se.length,ae=le-1,ve=ee+1;ee<le;ee++,ae++,ve++)ae===le&&(ae=0),ve===le&&(ve=0),ne[ee]=O(se[ee],se[ae],se[ve]);oe.push(ne),ge=ge.concat(ne)}let Ge;if(m===0)Ge=Zi.triangulateShape(P,D);else{let J=[],te=[];for(let se=0;se<m;se++){let ee=se/m,le=d*Math.cos(ee*Math.PI/2),ae=g*Math.sin(ee*Math.PI/2)+_;for(let ve=0,He=P.length;ve<He;ve++){let Pe=N(P[ve],j[ve],ae);Te(Pe.x,Pe.y,-le),ee===0&&J.push(Pe)}for(let ve=0,He=Z;ve<He;ve++){let Pe=D[ve];ne=oe[ve];let U=[];for(let b=0,X=Pe.length;b<X;b++){let $=N(Pe[b],ne[b],ae);Te($.x,$.y,-le),ee===0&&U.push($)}ee===0&&te.push(U)}}Ge=Zi.triangulateShape(J,te)}let Xe=Ge.length,qe=g+_;for(let J=0;J<G;J++){let te=f?N(v[J],ge[J],qe):v[J];M?(C.copy(R.normals[0]).multiplyScalar(te.x),w.copy(R.binormals[0]).multiplyScalar(te.y),I.copy(y[0]).add(C).add(w),Te(I.x,I.y,I.z)):Te(te.x,te.y,0)}for(let J=1;J<=u;J++)for(let te=0;te<G;te++){let se=f?N(v[te],ge[te],qe):v[te];M?(C.copy(R.normals[J]).multiplyScalar(se.x),w.copy(R.binormals[J]).multiplyScalar(se.y),I.copy(y[J]).add(C).add(w),Te(I.x,I.y,I.z)):Te(se.x,se.y,h/u*J)}for(let J=m-1;J>=0;J--){let te=J/m,se=d*Math.cos(te*Math.PI/2),ee=g*Math.sin(te*Math.PI/2)+_;for(let le=0,ae=P.length;le<ae;le++){let ve=N(P[le],j[le],ee);Te(ve.x,ve.y,h+se)}for(let le=0,ae=D.length;le<ae;le++){let ve=D[le];ne=oe[le];for(let He=0,Pe=ve.length;He<Pe;He++){let U=N(ve[He],ne[He],ee);M?Te(U.x,U.y+y[u-1].y,y[u-1].x+se):Te(U.x,U.y,h+se)}}}ie(),ce();function ie(){let J=s.length/3;if(f){let te=0,se=G*te;for(let ee=0;ee<Xe;ee++){let le=Ge[ee];Ce(le[2]+se,le[1]+se,le[0]+se)}te=u+m*2,se=G*te;for(let ee=0;ee<Xe;ee++){let le=Ge[ee];Ce(le[0]+se,le[1]+se,le[2]+se)}}else{for(let te=0;te<Xe;te++){let se=Ge[te];Ce(se[2],se[1],se[0])}for(let te=0;te<Xe;te++){let se=Ge[te];Ce(se[0]+G*u,se[1]+G*u,se[2]+G*u)}}n.addGroup(J,s.length/3-J,0)}function ce(){let J=s.length/3,te=0;Ae(P,te),te+=P.length;for(let se=0,ee=D.length;se<ee;se++){let le=D[se];Ae(le,te),te+=le.length}n.addGroup(J,s.length/3-J,1)}function Ae(J,te){let se=J.length;for(;--se>=0;){let ee=se,le=se-1;le<0&&(le=J.length-1);for(let ae=0,ve=u+m*2;ae<ve;ae++){let He=G*ae,Pe=G*(ae+1),U=te+ee+He,b=te+le+He,X=te+le+Pe,$=te+ee+Pe;Ye(U,b,X,$)}}}function Te(J,te,se){c.push(J),c.push(te),c.push(se)}function Ce(J,te,se){xe(J),xe(te),xe(se);let ee=s.length/3,le=T.generateTopUV(n,s,ee-3,ee-2,ee-1);L(le[0]),L(le[1]),L(le[2])}function Ye(J,te,se,ee){xe(J),xe(te),xe(ee),xe(te),xe(se),xe(ee);let le=s.length/3,ae=T.generateSideWallUV(n,s,le-6,le-3,le-2,le-1);L(ae[0]),L(ae[1]),L(ae[3]),L(ae[1]),L(ae[2]),L(ae[3])}function xe(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function L(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return R0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zl[s.type]().fromJSON(s)),new i(n,e.options)}},C0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ue(r,o),new Ue(a,c),new Ue(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ue(o,1-c),new Ue(l,1-h),new Ue(f,1-g),new Ue(_,1-p)]:[new Ue(a,1-c),new Ue(u,1-h),new Ue(d,1-g),new Ue(m,1-p)]}};function R0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var io=class i extends qr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var so=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let T=p*f-o;for(let y=0;y<l;y++){let M=y*h-r;g.push(M,-T,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){let y=T+l*p,M=T+l*(p+1),R=T+1+l*(p+1),w=T+1+l*p;d.push(y,M,w),d.push(M,R,w)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var on=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new z,f=new z,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let T=[],y=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let w=R/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(w+M,1-y),T.push(l++)}u.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let y=u[p][T+1],M=u[p][T],R=u[p+1][T],w=u[p+1][T+1];(p!==0||o>0)&&d.push(y,M,w),(p!==n-1||c<Math.PI)&&d.push(M,R,w)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var li=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new z,h=new z,f=new z;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,T=(s+1)*d+g;o.push(_,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jt=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Aa=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ua=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dl:r=e,a=2*t-n;break;case Nl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dl:o=e,c=2*n-t;break;case Nl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,T=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+T*o[l+R]+y*o[c+R]+M*o[h+R];return r}},Ca=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Ra=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&I0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ua;var Ci=class extends _n{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Rr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="color";var Pa=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="number";var La=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)An.slerpFlat(r,0,o,l-a,o,l,c);return r}},ro=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends _n{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Rr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="vector";var Na=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yf=new Na,Fa=class{constructor(e){this.manager=e!==void 0?e:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},oo=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Il=new vt,Zh=new z,Jh=new z,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $h=new vt,Tr=new z,Pl=new z,Hl=class extends Oa{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Tr),Pl.copy(n.position),Pl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pl),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),$h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,n.coordinateSystem,n.reversedDepth)}},ao=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ns=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wl=class extends Oa{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Wl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ba=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var du="\\[\\]\\.:\\/",P0=new RegExp("["+du+"]","g"),pu="[^"+du+"]",L0="[^"+du.replace("\\.","")+"]",D0=/((?:WC+[\/:])*)/.source.replace("WC",pu),N0=/(WCOD+)?/.source.replace("WCOD",L0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),B0=new RegExp("^"+D0+N0+F0+O0+"$"),z0=["material","materials","bones","map"],Xl=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(e){let t=B0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Xl;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);function mu(i,e,t,n){let s=k0(n);switch(t){case iu:return i*e;case ja:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case ru:return i*e*2/s.components*s.byteLength;case ec:return i*e*2/s.components*s.byteLength;case su:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case tc:return i*e*4/s.components*s.byteLength;case uo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(e,8)/2;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case Tc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ac:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k0(i){switch(i){case Fn:case Ql:return{byteLength:1,components:1};case Ks:case eu:case js:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case Pi:case Ja:case On:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _d(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ag=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_g=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,kg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,i_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,P_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,G_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ex=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,tx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_x=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ex=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:$0,alphamap_pars_fragment:K0,alphatest_fragment:j0,alphatest_pars_fragment:Q0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:cg,clipping_planes_fragment:lg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:hg,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:_g,cube_uv_reflection_fragment:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:vg,displacementmap_vertex:Mg,emissivemap_fragment:Sg,emissivemap_pars_fragment:bg,colorspace_fragment:Tg,colorspace_pars_fragment:Eg,envmap_fragment:Ag,envmap_common_pars_fragment:wg,envmap_pars_fragment:Ug,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:kg,envmap_vertex:Rg,fog_vertex:Ig,fog_pars_vertex:Pg,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Fg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Hg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:qg,lights_fragment_begin:Yg,lights_fragment_maps:Zg,lights_fragment_end:Jg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Qg,map_fragment:e_,map_pars_fragment:t_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:o_,morphcolor_vertex:a_,morphnormal_vertex:c_,morphtarget_pars_vertex:l_,morphtarget_vertex:u_,normal_fragment_begin:h_,normal_fragment_maps:f_,normal_pars_fragment:d_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:v_,opaque_fragment:M_,packing:S_,premultiplied_alpha_fragment:b_,project_vertex:T_,dithering_fragment:E_,dithering_pars_fragment:A_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:U_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:R_,shadowmap_vertex:I_,shadowmask_pars_fragment:P_,skinbase_vertex:L_,skinning_pars_vertex:D_,skinning_vertex:N_,skinnormal_vertex:F_,specularmap_fragment:O_,specularmap_pars_fragment:B_,tonemapping_fragment:z_,tonemapping_pars_fragment:k_,transmission_fragment:V_,transmission_pars_fragment:G_,uv_pars_fragment:H_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:q_,background_vert:Y_,background_frag:Z_,backgroundCube_vert:J_,backgroundCube_frag:$_,cube_vert:K_,cube_frag:j_,depth_vert:Q_,depth_frag:ex,distanceRGBA_vert:tx,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:cx,meshlambert_vert:lx,meshlambert_frag:ux,meshmatcap_vert:hx,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:_x,meshphysical_frag:xx,meshtoon_vert:yx,meshtoon_frag:vx,points_vert:Mx,points_frag:Sx,shadow_vert:bx,shadow_frag:Tx,sprite_vert:Ex,sprite_frag:Ax},Re={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Zn={basic:{uniforms:qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Je(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:qt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:qt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:qt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Je(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:qt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:qt([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:qt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:qt([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:qt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:qt([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:qt([Re.common,Re.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:qt([Re.lights,Re.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Zn.physical={uniforms:qt([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Rc={r:0,b:0,g:0},as=new mn,wx=new vt;function Ux(i,e,t,n,s,r,o){let a=new Je(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1,R=g(y);R===null?p(a,c):R&&R.isColor&&(p(R,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let R=g(M);R&&(R.isCubeTexture||R.mapping===co)?(u===void 0&&(u=new mt(new Xt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:os(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),as.copy(M.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(as)),u.material.toneMapped=ht.getTransfer(R.colorSpace)!==xt,(h!==R||f!==R.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,f=R.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new mt(new so(2,2),new Nn({name:"BackgroundMaterial",uniforms:os(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ht.getTransfer(R.colorSpace)!==xt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||f!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,f=R.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Rc,hu(i)),n.buffers.color.setClear(Rc.r,Rc.g,Rc.b,M,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m,dispose:T}}function Cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,D,F,Y,Z){let P=!1,N=h(Y,F,D);r!==N&&(r=N,l(r.object)),P=d(v,Y,F,Z),P&&g(v,Y,F,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(v,D,F,Y),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,D,F){let Y=F.wireframe===!0,Z=n[v.id];Z===void 0&&(Z={},n[v.id]=Z);let P=Z[D.id];P===void 0&&(P={},Z[D.id]=P);let N=P[Y];return N===void 0&&(N=f(c()),P[Y]=N),N}function f(v){let D=[],F=[],Y=[];for(let Z=0;Z<t;Z++)D[Z]=0,F[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:Y,object:v,attributes:{},index:null}}function d(v,D,F,Y){let Z=r.attributes,P=D.attributes,N=0,G=F.getAttributes();for(let O in G)if(G[O].location>=0){let oe=Z[O],ne=P[O];if(ne===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),oe===void 0||oe.attribute!==ne||ne&&oe.data!==ne.data)return!0;N++}return r.attributesNum!==N||r.index!==Y}function g(v,D,F,Y){let Z={},P=D.attributes,N=0,G=F.getAttributes();for(let O in G)if(G[O].location>=0){let oe=P[O];oe===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor));let ne={};ne.attribute=oe,oe&&oe.data&&(ne.data=oe.data),Z[O]=ne,N++}r.attributes=Z,r.attributesNum=N,r.index=Y}function _(){let v=r.newAttributes;for(let D=0,F=v.length;D<F;D++)v[D]=0}function m(v){p(v,0)}function p(v,D){let F=r.newAttributes,Y=r.enabledAttributes,Z=r.attributeDivisors;F[v]=1,Y[v]===0&&(i.enableVertexAttribArray(v),Y[v]=1),Z[v]!==D&&(i.vertexAttribDivisor(v,D),Z[v]=D)}function T(){let v=r.newAttributes,D=r.enabledAttributes;for(let F=0,Y=D.length;F<Y;F++)D[F]!==v[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function y(v,D,F,Y,Z,P,N){N===!0?i.vertexAttribIPointer(v,D,F,Z,P):i.vertexAttribPointer(v,D,F,Y,Z,P)}function M(v,D,F,Y){_();let Z=Y.attributes,P=F.getAttributes(),N=D.defaultAttributeValues;for(let G in P){let O=P[G];if(O.location>=0){let j=Z[G];if(j===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let oe=j.normalized,ne=j.itemSize,ge=e.get(j);if(ge===void 0)continue;let Ge=ge.buffer,Xe=ge.type,qe=ge.bytesPerElement,ie=Xe===i.INT||Xe===i.UNSIGNED_INT||j.gpuType===Ja;if(j.isInterleavedBufferAttribute){let ce=j.data,Ae=ce.stride,Te=j.offset;if(ce.isInstancedInterleavedBuffer){for(let Ce=0;Ce<O.locationSize;Ce++)p(O.location+Ce,ce.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ce=0;Ce<O.locationSize;Ce++)m(O.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Ce=0;Ce<O.locationSize;Ce++)y(O.location+Ce,ne/O.locationSize,Xe,oe,Ae*qe,(Te+ne/O.locationSize*Ce)*qe,ie)}else{if(j.isInstancedBufferAttribute){for(let ce=0;ce<O.locationSize;ce++)p(O.location+ce,j.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ce=0;ce<O.locationSize;ce++)m(O.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let ce=0;ce<O.locationSize;ce++)y(O.location+ce,ne/O.locationSize,Xe,oe,ne*qe,ne/O.locationSize*ce*qe,ie)}}else if(N!==void 0){let oe=N[G];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(O.location,oe);break;case 3:i.vertexAttrib3fv(O.location,oe);break;case 4:i.vertexAttrib4fv(O.location,oe);break;default:i.vertexAttrib1fv(O.location,oe)}}}}T()}function R(){I();for(let v in n){let D=n[v];for(let F in D){let Y=D[F];for(let Z in Y)u(Y[Z].object),delete Y[Z];delete D[F]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let F in D){let Y=D[F];for(let Z in Y)u(Y[Z].object),delete Y[Z];delete D[F]}delete n[v.id]}function C(v){for(let D in n){let F=n[D];if(F[v.id]===void 0)continue;let Y=F[v.id];for(let Z in Y)u(Y[Z].object),delete Y[Z];delete F[v.id]}}function I(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Rx(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let I=C===js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Fn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==On&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:R,maxSamples:w}}function Px(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vn,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let T=r?0:n,y=T*4,M=p.clippingState||null;c.value=M,M=u(g,f,y,d);for(let R=0;R!==y;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=d;y!==_;++y,M+=4)o.copy(h[y]).applyMatrix4(T,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Lx(i){let e=new WeakMap;function t(o,a){return a===qa?o.mapping=is:a===Ya&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qa||a===Ya)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ma(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var nr=4,Zf=[.125,.215,.35,.446,.526,.582],us=20,gu=new ns,Jf=new Je,_u=null,xu=0,yu=0,vu=!1,ls=(1+Math.sqrt(5))/2,tr=1/ls,$f=[new z(-ls,tr,0),new z(ls,tr,0),new z(-tr,0,ls),new z(tr,0,ls),new z(0,ls,-tr),new z(0,ls,tr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Dx=new z,Lc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dx}=r;_u=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_u,xu,yu),this._renderer.xr.enabled=vu,e.scissorTest=!1,Ic(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_u=this._renderer.getRenderTarget(),xu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:js,format:wn,colorSpace:Ki,depthBuffer:!1},s=Kf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nx(r)),this._blurMaterial=Fx(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,gu)}_sceneToCubeUV(e,t,n,s,r){let c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Jf),h.toneMapping=hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new rn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new mt(new Xt,_),p=!1,T=e.background;T?T.isColor&&(_.color.copy(T),e.background=null,p=!0):(_.color.copy(Jf),p=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let R=this._cubeSize;Ic(s,M*R,y>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=T}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===is||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ic(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,gu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$f[(s-r-1)%$f.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new mt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let p=[],T=0;for(let C=0;C<us;++C){let I=C/_,x=Math.exp(-I*I/2);p.push(x),C===0?T+=x:C<m&&(T+=2*x)}for(let C=0;C<p.length;C++)p[C]=p[C]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let M=this._sizeLods[s],R=3*M*(s>y-nr?s-y+nr:0),w=4*(this._cubeSize-M);Ic(t,R,w,3*M,2*M),c.setRenderTarget(t),c.render(h,gu)}};function Nx(i){let e=[],t=[],n=[],s=i,r=i-nr+1+Zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-nr?c=Zf[o-i+nr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,T=new Float32Array(_*g*d),y=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,I=w>2?0:-1,x=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];T.set(x,_*g*w),y.set(f,m*g*w);let v=[w,w,w,w,w,w];M.set(v,p*g*w)}let R=new It;R.setAttribute("position",new Wt(T,_)),R.setAttribute("uv",new Wt(y,m)),R.setAttribute("faceIndex",new Wt(M,p)),e.push(R),s>nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kf(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ic(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Fx(i,e,t){let n=new Float32Array(us),s=new z(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function jf(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Qf(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Ru(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ox(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===qa||c===Ya,u=c===is||c===ss;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Lc(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Lc(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zx(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let T=d.array;_=d.version;for(let y=0,M=T.length;y<M;y+=3){let R=T[y+0],w=T[y+1],C=T[y+2];f.push(R,w,w,C,C,R)}}else if(g!==void 0){let T=g.array;_=g.version;for(let y=0,M=T.length/3-1;y<M;y+=3){let R=y+0,w=y+1,C=y+2;f.push(R,w,w,C,C,R)}}else return;let m=new(uu(f)?Or:Fr)(f,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function kx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let T=0;T<g;T++)p+=d[T]*_[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gx(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*R*4*h),C=new Dr(w,M,R,h);C.type=On,C.needsUpdate=!0;let I=y*4;for(let v=0;v<h;v++){let D=m[v],F=p[v],Y=T[v],Z=M*R*4*v;for(let P=0;P<D.count;P++){let N=P*I;d===!0&&(s.fromBufferAttribute(D,P),w[Z+N+0]=s.x,w[Z+N+1]=s.y,w[Z+N+2]=s.z,w[Z+N+3]=0),g===!0&&(s.fromBufferAttribute(F,P),w[Z+N+4]=s.x,w[Z+N+5]=s.y,w[Z+N+6]=s.z,w[Z+N+7]=0),_===!0&&(s.fromBufferAttribute(Y,P),w[Z+N+8]=s.x,w[Z+N+9]=s.y,w[Z+N+10]=s.z,w[Z+N+11]=Y.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new Ue(M,R)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Hx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var xd=new sn,ed=new Wr(1,1),yd=new Dr,vd=new da,Md=new zr,td=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nc(i,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function Yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),Bt(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),Bt(t,n)}}function $x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),Bt(t,n)}}function Kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ed.compareFunction=au,r=ed):r=xd,t.setTexture2D(e||r,s)}function oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vd,s)}function ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Md,s)}function cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yd,s)}function ly(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(i,e){i.uniform1fv(this.addr,e)}function hy(i,e){let t=sr(e,this.size,2);i.uniform2fv(this.addr,t)}function fy(i,e){let t=sr(e,this.size,3);i.uniform3fv(this.addr,t)}function dy(i,e){let t=sr(e,this.size,4);i.uniform4fv(this.addr,t)}function py(i,e){let t=sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function my(i,e){let t=sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gy(i,e){let t=sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _y(i,e){i.uniform1iv(this.addr,e)}function xy(i,e){i.uniform2iv(this.addr,e)}function yy(i,e){i.uniform3iv(this.addr,e)}function vy(i,e){i.uniform4iv(this.addr,e)}function My(i,e){i.uniform1uiv(this.addr,e)}function Sy(i,e){i.uniform2uiv(this.addr,e)}function by(i,e){i.uniform3uiv(this.addr,e)}function Ty(i,e){i.uniform4uiv(this.addr,e)}function Ey(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xd,r[o])}function Ay(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vd,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Md,r[o])}function Uy(i,e,t){let n=this.cache,s=e.length,r=Nc(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yd,r[o])}function Cy(i){switch(i){case 5126:return uy;case 35664:return hy;case 35665:return fy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return _y;case 35667:case 35671:return xy;case 35668:case 35672:return yy;case 35669:case 35673:return vy;case 5125:return My;case 36294:return Sy;case 36295:return by;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Uy}}var Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ly(t.type)}},bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cy(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function od(i,e){i.seq.push(e),i.map[e.id]=e}function Ry(i,e,t){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),o=Mu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){od(t,l===void 0?new Su(a,i,e):new bu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Tu(a),od(t,h)),t=h}}}var ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ry(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ad(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Iy=37297,Py=0;function Ly(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var cd=new it;function Dy(i){ht._getMatrix(cd,ht.workingColorSpace,i);let e=`mat3( ${cd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ly(i.getShaderSource(e),a)}else return r}function Ny(i,e){let t=Dy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fy(i,e){let t;switch(e){case Mf:t="Linear";break;case Sf:t="Reinhard";break;case bf:t="Cineon";break;case Tf:t="ACESFilmic";break;case Af:t="AgX";break;case wf:t="Neutral";break;case Ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pc=new z;function Oy(){ht.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),e=Pc.y.toFixed(4),t=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function zy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ky(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function go(i){return i!==""}function ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(i){return i.replace(Vy,Hy)}var Gy=new Map;function Hy(i,e){let t=rt[e];if(t===void 0){let n=Gy.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eu(t)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Wy,Xy)}function Xy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Yy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zy(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ss&&(e="ENVMAP_MODE_REFRACTION"),e}function Jy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kl:e="ENVMAP_BLENDING_MULTIPLY";break;case yf:e="ENVMAP_BLENDING_MIX";break;case vf:e="ENVMAP_BLENDING_ADD";break}return e}function $y(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ky(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=qy(t),l=Yy(t),u=Zy(t),h=Jy(t),f=$y(t),d=By(t),g=zy(r),_=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(go).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(go).join(`
`),p.length>0&&(p+=`
`)):(m=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),p=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?rt.tonemapping_pars_fragment:"",t.toneMapping!==hi?Fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Ny("linearToOutputTexel",t.outputColorSpace),Oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=Eu(o),o=ud(o,t),o=hd(o,t),a=Eu(a),a=ud(a,t),a=hd(a,t),o=fd(o),a=fd(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=T+m+o,M=T+p+a,R=ad(s,s.VERTEX_SHADER,y),w=ad(s,s.FRAGMENT_SHADER,M);s.attachShader(_,R),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(R)||"",Z=s.getShaderInfoLog(w)||"",P=F.trim(),N=Y.trim(),G=Z.trim(),O=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,w);else{let oe=ld(s,R,"vertex"),ne=ld(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+oe+`
`+ne)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(N===""||G==="")&&(j=!1);j&&(D.diagnostics={runnable:O,programLog:P,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(R),s.deleteShader(w),I=new ir(s,_),x=ky(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Iy)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Py++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=w,this}var jy=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wu(e),t.set(e,n)),n}},wu=class{constructor(e){this.id=jy++,this.code=e,this.usedTimes=0}};function Qy(i,e,t,n,s,r,o){let a=new Nr,c=new Au,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,D,F,Y){let Z=F.fog,P=Y.geometry,N=x.isMeshStandardMaterial?F.environment:null,G=(x.isMeshStandardMaterial?t:e).get(x.envMap||N),O=G&&G.mapping===co?G.image.height:null,j=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let oe=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=oe!==void 0?oe.length:0,ge=0;P.morphAttributes.position!==void 0&&(ge=1),P.morphAttributes.normal!==void 0&&(ge=2),P.morphAttributes.color!==void 0&&(ge=3);let Ge,Xe,qe,ie;if(j){let ft=Zn[j];Ge=ft.vertexShader,Xe=ft.fragmentShader}else Ge=x.vertexShader,Xe=x.fragmentShader,c.update(x),qe=c.getVertexShaderID(x),ie=c.getFragmentShaderID(x);let ce=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Te=Y.isInstancedMesh===!0,Ce=Y.isBatchedMesh===!0,Ye=!!x.map,xe=!!x.matcap,L=!!G,J=!!x.aoMap,te=!!x.lightMap,se=!!x.bumpMap,ee=!!x.normalMap,le=!!x.displacementMap,ae=!!x.emissiveMap,ve=!!x.metalnessMap,He=!!x.roughnessMap,Pe=x.anisotropy>0,U=x.clearcoat>0,b=x.dispersion>0,X=x.iridescence>0,$=x.sheen>0,he=x.transmission>0,re=Pe&&!!x.anisotropyMap,ke=U&&!!x.clearcoatMap,Me=U&&!!x.clearcoatNormalMap,De=U&&!!x.clearcoatRoughnessMap,Oe=X&&!!x.iridescenceMap,me=X&&!!x.iridescenceThicknessMap,Ee=$&&!!x.sheenColorMap,Ze=$&&!!x.sheenRoughnessMap,Ve=!!x.specularMap,we=!!x.specularColorMap,Qe=!!x.specularIntensityMap,k=he&&!!x.transmissionMap,ye=he&&!!x.thicknessMap,fe=!!x.gradientMap,be=!!x.alphaMap,de=x.alphaTest>0,ue=!!x.alphaHash,Le=!!x.extensions,Ke=hi;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let gt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ge,fragmentShader:Xe,defines:x.defines,customVertexShaderID:qe,customFragmentShaderID:ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&Y._colorsTexture!==null,instancing:Te,instancingColor:Te&&Y.instanceColor!==null,instancingMorph:Te&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ki,alphaToCoverage:!!x.alphaToCoverage,map:Ye,matcap:xe,envMap:L,envMapMode:L&&G.mapping,envMapCubeUVHeight:O,aoMap:J,lightMap:te,bumpMap:se,normalMap:ee,displacementMap:f&&le,emissiveMap:ae,normalMapObjectSpace:ee&&x.normalMapType===If,normalMapTangentSpace:ee&&x.normalMapType===ou,metalnessMap:ve,roughnessMap:He,anisotropy:Pe,anisotropyMap:re,clearcoat:U,clearcoatMap:ke,clearcoatNormalMap:Me,clearcoatRoughnessMap:De,dispersion:b,iridescence:X,iridescenceMap:Oe,iridescenceThicknessMap:me,sheen:$,sheenColorMap:Ee,sheenRoughnessMap:Ze,specularMap:Ve,specularColorMap:we,specularIntensityMap:Qe,transmission:he,transmissionMap:k,thicknessMap:ye,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Ji&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:de,alphaHash:ue,combine:x.combine,mapUv:Ye&&_(x.map.channel),aoMapUv:J&&_(x.aoMap.channel),lightMapUv:te&&_(x.lightMap.channel),bumpMapUv:se&&_(x.bumpMap.channel),normalMapUv:ee&&_(x.normalMap.channel),displacementMapUv:le&&_(x.displacementMap.channel),emissiveMapUv:ae&&_(x.emissiveMap.channel),metalnessMapUv:ve&&_(x.metalnessMap.channel),roughnessMapUv:He&&_(x.roughnessMap.channel),anisotropyMapUv:re&&_(x.anisotropyMap.channel),clearcoatMapUv:ke&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Me&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&_(x.sheenRoughnessMap.channel),specularMapUv:Ve&&_(x.specularMap.channel),specularColorMapUv:we&&_(x.specularColorMap.channel),specularIntensityMapUv:Qe&&_(x.specularIntensityMap.channel),transmissionMapUv:k&&_(x.transmissionMap.channel),thicknessMapUv:ye&&_(x.thicknessMap.channel),alphaMapUv:be&&_(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ee||Pe),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!P.attributes.uv&&(Ye||be),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:Y.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ge,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Ye&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:ae&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yn,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)v.push(D),v.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(T(v,x),y(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function T(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function y(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function M(x){let v=g[x.type],D;if(v){let F=Zn[v];D=Gf.clone(F.uniforms)}else D=x.uniforms;return D}function R(x,v){let D;for(let F=0,Y=u.length;F<Y;F++){let Z=u[F];if(Z.cacheKey===v){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new Ky(i,v,x,r),u.push(D)),D}function w(x){if(--x.usedTimes===0){let v=u.indexOf(x);u[v]=u[u.length-1],u.pop(),x.destroy()}}function C(x){c.remove(x)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:I}}function ev(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function md(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||tv),n.length>1&&n.sort(f||pd),s.length>1&&s.sort(f||pd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function nv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new md,i.set(n,[o])):s>=r.length?(o=new md,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function iv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Je};break;case"SpotLight":t={position:new z,direction:new z,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rv=0;function ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function av(i){let e=new iv,t=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new vt,o=new vt;function a(l){let u=0,h=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,T=0,y=0,M=0,R=0,w=0,C=0;l.sort(ov);for(let x=0,v=l.length;x<v;x++){let D=l[x],F=D.color,Y=D.intensity,Z=D.distance,P=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=F.r*Y,h+=F.g*Y,f+=F.b*Y;else if(D.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(D.sh.coefficients[N],Y);C++}else if(D.isDirectionalLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=D.shadow.matrix,T++}n.directional[d]=N,d++}else if(D.isSpotLight){let N=e.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(F).multiplyScalar(Y),N.distance=Z,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,n.spot[_]=N;let G=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,G.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[_]=G.matrix,D.castShadow){let O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=P,M++}_++}else if(D.isRectAreaLight){let N=e.get(D);N.color.copy(F).multiplyScalar(Y),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=N,m++}else if(D.isPointLight){let N=e.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){let G=D.shadow,O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=N,g++}else if(D.isHemisphereLight){let N=e.get(D);N.skyColor.copy(D.color).multiplyScalar(Y),N.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==T||I.numPointShadows!==y||I.numSpotShadows!==M||I.numSpotMaps!==R||I.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=T,I.numPointShadows=y,I.numSpotShadows=M,I.numSpotMaps=R,I.numLightProbes=C,n.version=rv++)}function c(l,u){let h=0,f=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let y=l[p];if(y.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(y.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function gd(i){let e=new av(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function cv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gd(i),e.set(s,[a])):r>=o.length?(a=new gd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function hv(i,e,t){let n=new Gs,s=new Ue,r=new Ue,o=new _t,a=new Aa({depthPacking:Rf}),c=new wa,l={},u=t.maxTextureSize,h={[ai]:Qt,[Qt]:ai,[Yn]:Yn},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:lv,fragmentShader:uv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(w,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let x=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ui),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Y=p!==qn&&this.type===qn,Z=p===qn&&this.type!==qn;for(let P=0,N=w.length;P<N;P++){let G=w[P],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||Y===!0||Z===!0){let ne=this.type!==qn?{minFilter:nn,magFilter:nn}:{};O.map!==null&&O.map.dispose(),O.map=new Gn(s.x,s.y,ne),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let oe=O.getViewportCount();for(let ne=0;ne<oe;ne++){let ge=O.getViewport(ne);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),F.viewport(o),O.updateMatrices(G,ne),n=O.getFrustum(),M(C,I,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===qn&&T(O,I),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,D)};function T(w,C){let I=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Gn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,I,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,I,d,_,null)}function y(w,C,I,x){let v=null,D=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)v=D;else if(v=I.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=v.uuid,Y=C.uuid,Z=l[F];Z===void 0&&(Z={},l[F]=Z);let P=Z[Y];P===void 0&&(P=v.clone(),Z[Y]=P,C.addEventListener("dispose",R)),v=P}if(v.visible=C.visible,v.wireframe=C.wireframe,x===qn?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:h[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=I}return v}function M(w,C,I,x,v){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===qn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let Y=e.update(w),Z=w.material;if(Array.isArray(Z)){let P=Y.groups;for(let N=0,G=P.length;N<G;N++){let O=P[N],j=Z[O.materialIndex];if(j&&j.visible){let oe=y(w,j,x,v);w.onBeforeShadow(i,w,C,I,Y,oe,O),i.renderBufferDirect(I,null,Y,oe,w,O),w.onAfterShadow(i,w,C,I,Y,oe,O)}}}else if(Z.visible){let P=y(w,Z,x,v);w.onBeforeShadow(i,w,C,I,Y,P,null),i.renderBufferDirect(I,null,Y,P,w,null),w.onAfterShadow(i,w,C,I,Y,P,null)}}let F=w.children;for(let Y=0,Z=F.length;Y<Z;Y++)M(F[Y],C,I,x,v)}function R(w){w.target.removeEventListener("dispose",R);for(let I in l){let x=l[I],v=w.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}var fv={[za]:ka,[Va]:Wa,[Ga]:Xa,[$i]:Ha,[ka]:za,[Wa]:Va,[Xa]:Ga,[Ha]:$i};function dv(i,e){function t(){let k=!1,ye=new _t,fe=null,be=new _t(0,0,0,0);return{setMask:function(de){fe!==de&&!k&&(i.colorMask(de,de,de,de),fe=de)},setLocked:function(de){k=de},setClear:function(de,ue,Le,Ke,gt){gt===!0&&(de*=Ke,ue*=Ke,Le*=Ke),ye.set(de,ue,Le,Ke),be.equals(ye)===!1&&(i.clearColor(de,ue,Le,Ke),be.copy(ye))},reset:function(){k=!1,fe=null,be.set(-1,0,0,0)}}}function n(){let k=!1,ye=!1,fe=null,be=null,de=null;return{setReversed:function(ue){if(ye!==ue){let Le=e.get("EXT_clip_control");ue?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ye=ue;let Ke=de;de=null,this.setClear(Ke)}},getReversed:function(){return ye},setTest:function(ue){ue?ce(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ue){fe!==ue&&!k&&(i.depthMask(ue),fe=ue)},setFunc:function(ue){if(ye&&(ue=fv[ue]),be!==ue){switch(ue){case za:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ue}},setLocked:function(ue){k=ue},setClear:function(ue){de!==ue&&(ye&&(ue=1-ue),i.clearDepth(ue),de=ue)},reset:function(){k=!1,fe=null,be=null,de=null,ye=!1}}}function s(){let k=!1,ye=null,fe=null,be=null,de=null,ue=null,Le=null,Ke=null,gt=null;return{setTest:function(ft){k||(ft?ce(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(ft){ye!==ft&&!k&&(i.stencilMask(ft),ye=ft)},setFunc:function(ft,Lt,un){(fe!==ft||be!==Lt||de!==un)&&(i.stencilFunc(ft,Lt,un),fe=ft,be=Lt,de=un)},setOp:function(ft,Lt,un){(ue!==ft||Le!==Lt||Ke!==un)&&(i.stencilOp(ft,Lt,un),ue=ft,Le=Lt,Ke=un)},setLocked:function(ft){k=ft},setClear:function(ft){gt!==ft&&(i.clearStencil(ft),gt=ft)},reset:function(){k=!1,ye=null,fe=null,be=null,de=null,ue=null,Le=null,Ke=null,gt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,T=null,y=null,M=null,R=null,w=null,C=new Je(0,0,0),I=0,x=!1,v=null,D=null,F=null,Y=null,Z=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=G>=2);let j=null,oe={},ne=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Ge=new _t().fromArray(ne),Xe=new _t().fromArray(ge);function qe(k,ye,fe,be){let de=new Uint8Array(4),ue=i.createTexture();i.bindTexture(k,ue),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<fe;Le++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ye+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ue}let ie={};ie[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc($i),se(!1),ee(ql),ce(i.CULL_FACE),J(ui);function ce(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Ae(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Te(k,ye){return h[k]!==ye?(i.bindFramebuffer(k,ye),h[k]=ye,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ye),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ce(k,ye){let fe=d,be=!1;if(k){fe=f.get(ye),fe===void 0&&(fe=[],f.set(ye,fe));let de=k.textures;if(fe.length!==de.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Le=de.length;ue<Le;ue++)fe[ue]=i.COLOR_ATTACHMENT0+ue;fe.length=de.length,be=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,be=!0);be&&i.drawBuffers(fe)}function Ye(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let xe={[Ui]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};xe[sf]=i.MIN,xe[rf]=i.MAX;let L={[of]:i.ZERO,[af]:i.ONE,[cf]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function J(k,ye,fe,be,de,ue,Le,Ke,gt,ft){if(k===ui){_===!0&&(Ae(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),k!==ef){if(k!==m||ft!==x){if((p!==Ui||M!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,M=Ui),ft)switch(k){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,y=null,R=null,w=null,C.set(0,0,0),I=0,m=k,x=ft}return}de=de||ye,ue=ue||fe,Le=Le||be,(ye!==p||de!==M)&&(i.blendEquationSeparate(xe[ye],xe[de]),p=ye,M=de),(fe!==T||be!==y||ue!==R||Le!==w)&&(i.blendFuncSeparate(L[fe],L[be],L[ue],L[Le]),T=fe,y=be,R=ue,w=Le),(Ke.equals(C)===!1||gt!==I)&&(i.blendColor(Ke.r,Ke.g,Ke.b,gt),C.copy(Ke),I=gt),m=k,x=!1}function te(k,ye){k.side===Yn?Ae(i.CULL_FACE):ce(i.CULL_FACE);let fe=k.side===Qt;ye&&(fe=!fe),se(fe),k.blending===Ji&&k.transparent===!1?J(ui):J(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let be=k.stencilWrite;a.setTest(be),be&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ae(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function ee(k){k!==Kh?(ce(i.CULL_FACE),k!==D&&(k===ql?i.cullFace(i.BACK):k===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),D=k}function le(k){k!==F&&(N&&i.lineWidth(k),F=k)}function ae(k,ye,fe){k?(ce(i.POLYGON_OFFSET_FILL),(Y!==ye||Z!==fe)&&(i.polygonOffset(ye,fe),Y=ye,Z=fe)):Ae(i.POLYGON_OFFSET_FILL)}function ve(k){k?ce(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function He(k){k===void 0&&(k=i.TEXTURE0+P-1),j!==k&&(i.activeTexture(k),j=k)}function Pe(k,ye,fe){fe===void 0&&(j===null?fe=i.TEXTURE0+P-1:fe=j);let be=oe[fe];be===void 0&&(be={type:void 0,texture:void 0},oe[fe]=be),(be.type!==k||be.texture!==ye)&&(j!==fe&&(i.activeTexture(fe),j=fe),i.bindTexture(k,ye||ie[k]),be.type=k,be.texture=ye)}function U(){let k=oe[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(k){Ge.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ge.copy(k))}function Ze(k){Xe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Xe.copy(k))}function Ve(k,ye){let fe=l.get(ye);fe===void 0&&(fe=new WeakMap,l.set(ye,fe));let be=fe.get(k);be===void 0&&(be=i.getUniformBlockIndex(ye,k.name),fe.set(k,be))}function we(k,ye){let be=l.get(ye).get(k);c.get(ye)!==be&&(i.uniformBlockBinding(ye,be,k.__bindingPointIndex),c.set(ye,be))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,oe={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,T=null,y=null,M=null,R=null,w=null,C=new Je(0,0,0),I=0,x=!1,v=null,D=null,F=null,Y=null,Z=null,Ge.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ae,bindFramebuffer:Te,drawBuffers:Ce,useProgram:Ye,setBlending:J,setMaterial:te,setFlipSided:se,setCullFace:ee,setLineWidth:le,setPolygonOffset:ae,setScissorTest:ve,activeTexture:He,bindTexture:Pe,unbindTexture:U,compressedTexImage2D:b,compressedTexImage3D:X,texImage2D:Oe,texImage3D:me,updateUBOMapping:Ve,uniformBlockBinding:we,texStorage2D:Me,texStorage3D:De,texSubImage2D:$,texSubImage3D:he,compressedTexSubImage2D:re,compressedTexSubImage3D:ke,scissor:Ee,viewport:Ze,reset:Qe}}function pv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,b){return d?new OffscreenCanvas(U,b):Lr("canvas")}function _(U,b,X){let $=1,he=Pe(U);if((he.width>X||he.height>X)&&($=X/Math.max(he.width,he.height)),$<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let re=Math.floor($*he.width),ke=Math.floor($*he.height);h===void 0&&(h=g(re,ke));let Me=b?g(re,ke):h;return Me.width=re,Me.height=ke,Me.getContext("2d").drawImage(U,0,0,re,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+re+"x"+ke+")."),Me}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,b,X,$,he=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let re=b;if(b===i.RED&&(X===i.FLOAT&&(re=i.R32F),X===i.HALF_FLOAT&&(re=i.R16F),X===i.UNSIGNED_BYTE&&(re=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.R8UI),X===i.UNSIGNED_SHORT&&(re=i.R16UI),X===i.UNSIGNED_INT&&(re=i.R32UI),X===i.BYTE&&(re=i.R8I),X===i.SHORT&&(re=i.R16I),X===i.INT&&(re=i.R32I)),b===i.RG&&(X===i.FLOAT&&(re=i.RG32F),X===i.HALF_FLOAT&&(re=i.RG16F),X===i.UNSIGNED_BYTE&&(re=i.RG8)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RG8UI),X===i.UNSIGNED_SHORT&&(re=i.RG16UI),X===i.UNSIGNED_INT&&(re=i.RG32UI),X===i.BYTE&&(re=i.RG8I),X===i.SHORT&&(re=i.RG16I),X===i.INT&&(re=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RGB8UI),X===i.UNSIGNED_SHORT&&(re=i.RGB16UI),X===i.UNSIGNED_INT&&(re=i.RGB32UI),X===i.BYTE&&(re=i.RGB8I),X===i.SHORT&&(re=i.RGB16I),X===i.INT&&(re=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),X===i.UNSIGNED_INT&&(re=i.RGBA32UI),X===i.BYTE&&(re=i.RGBA8I),X===i.SHORT&&(re=i.RGBA16I),X===i.INT&&(re=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),b===i.RGBA){let ke=he?Ir:ht.getTransfer($);X===i.FLOAT&&(re=i.RGBA32F),X===i.HALF_FLOAT&&(re=i.RGBA16F),X===i.UNSIGNED_BYTE&&(re=ke===xt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(U,b){let X;return U?b===null||b===Pi||b===Qs?X=i.DEPTH24_STENCIL8:b===On?X=i.DEPTH32F_STENCIL8:b===Ks&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Pi||b===Qs?X=i.DEPTH_COMPONENT24:b===On?X=i.DEPTH_COMPONENT32F:b===Ks&&(X=i.DEPTH_COMPONENT16),X}function R(U,b){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==nn&&U.minFilter!==Dn?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function w(U){let b=U.target;b.removeEventListener("dispose",w),I(b),b.isVideoTexture&&u.delete(b)}function C(U){let b=U.target;b.removeEventListener("dispose",C),v(b)}function I(U){let b=n.get(U);if(b.__webglInit===void 0)return;let X=U.source,$=f.get(X);if($){let he=$[b.__cacheKey];he.usedTimes--,he.usedTimes===0&&x(U),Object.keys($).length===0&&f.delete(X)}n.remove(U)}function x(U){let b=n.get(U);i.deleteTexture(b.__webglTexture);let X=U.source,$=f.get(X);delete $[b.__cacheKey],o.memory.textures--}function v(U){let b=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let he=0;he<b.__webglFramebuffer[$].length;he++)i.deleteFramebuffer(b.__webglFramebuffer[$][he]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=U.textures;for(let $=0,he=X.length;$<he;$++){let re=n.get(X[$]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(X[$])}n.remove(U)}let D=0;function F(){D=0}function Y(){let U=D;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),D+=1,U}function Z(U){let b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function P(U,b){let X=n.get(U);if(U.isVideoTexture&&ve(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&X.__version!==U.version){let $=U.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(X,U,b);return}}else U.isExternalTexture&&(X.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function N(U,b){let X=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){ie(X,U,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function G(U,b){let X=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){ie(X,U,b);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function O(U,b){let X=n.get(U);if(U.version>0&&X.__version!==U.version){ce(X,U,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let j={[ca]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},oe={[nn]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},ne={[Pf]:i.NEVER,[Bf]:i.ALWAYS,[Lf]:i.LESS,[au]:i.LEQUAL,[Df]:i.EQUAL,[Of]:i.GEQUAL,[Nf]:i.GREATER,[Ff]:i.NOTEQUAL};function ge(U,b){if(b.type===On&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Dn||b.magFilter===Za||b.magFilter===lo||b.magFilter===Ii||b.minFilter===Dn||b.minFilter===Za||b.minFilter===lo||b.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,j[b.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,j[b.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,j[b.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,oe[b.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,oe[b.minFilter]),b.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,ne[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==lo&&b.minFilter!==Ii||b.type===On&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ge(U,b){let X=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",w));let $=b.source,he=f.get($);he===void 0&&(he={},f.set($,he));let re=Z(b);if(re!==U.__cacheKey){he[re]===void 0&&(he[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),he[re].usedTimes++;let ke=he[U.__cacheKey];ke!==void 0&&(he[U.__cacheKey].usedTimes--,ke.usedTimes===0&&x(b)),U.__cacheKey=re,U.__webglTexture=he[re].texture}return X}function Xe(U,b,X){return Math.floor(Math.floor(U/X)/b)}function qe(U,b,X,$){let re=U.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,$,b.data);else{re.sort((me,Ee)=>me.start-Ee.start);let ke=0;for(let me=1;me<re.length;me++){let Ee=re[ke],Ze=re[me],Ve=Ee.start+Ee.count,we=Xe(Ze.start,b.width,4),Qe=Xe(Ee.start,b.width,4);Ze.start<=Ve+1&&we===Qe&&Xe(Ze.start+Ze.count-1,b.width,4)===we?Ee.count=Math.max(Ee.count,Ze.start+Ze.count-Ee.start):(++ke,re[ke]=Ze)}re.length=ke+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let me=0,Ee=re.length;me<Ee;me++){let Ze=re[me],Ve=Math.floor(Ze.start/4),we=Math.ceil(Ze.count/4),Qe=Ve%b.width,k=Math.floor(Ve/b.width),ye=we,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Qe,k,ye,fe,X,$,b.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function ie(U,b,X){let $=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=i.TEXTURE_3D);let he=Ge(U,b),re=b.source;t.bindTexture($,U.__webglTexture,i.TEXTURE0+X);let ke=n.get(re);if(re.version!==ke.__version||he===!0){t.activeTexture(i.TEXTURE0+X);let Me=ht.getPrimaries(ht.workingColorSpace),De=b.colorSpace===fi?null:ht.getPrimaries(b.colorSpace),Oe=b.colorSpace===fi||Me===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let me=_(b.image,!1,s.maxTextureSize);me=He(b,me);let Ee=r.convert(b.format,b.colorSpace),Ze=r.convert(b.type),Ve=y(b.internalFormat,Ee,Ze,b.colorSpace,b.isVideoTexture);ge($,b);let we,Qe=b.mipmaps,k=b.isVideoTexture!==!0,ye=ke.__version===void 0||he===!0,fe=re.dataReady,be=R(b,me);if(b.isDepthTexture)Ve=M(b.format===er,b.type),ye&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ve,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Ve,me.width,me.height,0,Ee,Ze,null));else if(b.isDataTexture)if(Qe.length>0){k&&ye&&t.texStorage2D(i.TEXTURE_2D,be,Ve,Qe[0].width,Qe[0].height);for(let de=0,ue=Qe.length;de<ue;de++)we=Qe[de],k?fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,Ee,Ze,we.data):t.texImage2D(i.TEXTURE_2D,de,Ve,we.width,we.height,0,Ee,Ze,we.data);b.generateMipmaps=!1}else k?(ye&&t.texStorage2D(i.TEXTURE_2D,be,Ve,me.width,me.height),fe&&qe(b,me,Ee,Ze)):t.texImage2D(i.TEXTURE_2D,0,Ve,me.width,me.height,0,Ee,Ze,me.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ve,Qe[0].width,Qe[0].height,me.depth);for(let de=0,ue=Qe.length;de<ue;de++)if(we=Qe[de],b.format!==wn)if(Ee!==null)if(k){if(fe)if(b.layerUpdates.size>0){let Le=mu(we.width,we.height,b.format,b.type);for(let Ke of b.layerUpdates){let gt=we.data.subarray(Ke*Le/we.data.BYTES_PER_ELEMENT,(Ke+1)*Le/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ke,we.width,we.height,1,Ee,gt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,me.depth,Ee,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ve,we.width,we.height,me.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,me.depth,Ee,Ze,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ve,we.width,we.height,me.depth,0,Ee,Ze,we.data)}else{k&&ye&&t.texStorage2D(i.TEXTURE_2D,be,Ve,Qe[0].width,Qe[0].height);for(let de=0,ue=Qe.length;de<ue;de++)we=Qe[de],b.format!==wn?Ee!==null?k?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,Ee,we.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ve,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,Ee,Ze,we.data):t.texImage2D(i.TEXTURE_2D,de,Ve,we.width,we.height,0,Ee,Ze,we.data)}else if(b.isDataArrayTexture)if(k){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ve,me.width,me.height,me.depth),fe)if(b.layerUpdates.size>0){let de=mu(me.width,me.height,b.format,b.type);for(let ue of b.layerUpdates){let Le=me.data.subarray(ue*de/me.data.BYTES_PER_ELEMENT,(ue+1)*de/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,Ee,Ze,Le)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ee,Ze,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,me.width,me.height,me.depth,0,Ee,Ze,me.data);else if(b.isData3DTexture)k?(ye&&t.texStorage3D(i.TEXTURE_3D,be,Ve,me.width,me.height,me.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ee,Ze,me.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,me.width,me.height,me.depth,0,Ee,Ze,me.data);else if(b.isFramebufferTexture){if(ye)if(k)t.texStorage2D(i.TEXTURE_2D,be,Ve,me.width,me.height);else{let de=me.width,ue=me.height;for(let Le=0;Le<be;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ve,de,ue,0,Ee,Ze,null),de>>=1,ue>>=1}}else if(Qe.length>0){if(k&&ye){let de=Pe(Qe[0]);t.texStorage2D(i.TEXTURE_2D,be,Ve,de.width,de.height)}for(let de=0,ue=Qe.length;de<ue;de++)we=Qe[de],k?fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee,Ze,we):t.texImage2D(i.TEXTURE_2D,de,Ve,Ee,Ze,we);b.generateMipmaps=!1}else if(k){if(ye){let de=Pe(me);t.texStorage2D(i.TEXTURE_2D,be,Ve,de.width,de.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ze,me)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ee,Ze,me);m(b)&&p($),ke.__version=re.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function ce(U,b,X){if(b.image.length!==6)return;let $=Ge(U,b),he=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+X);let re=n.get(he);if(he.version!==re.__version||$===!0){t.activeTexture(i.TEXTURE0+X);let ke=ht.getPrimaries(ht.workingColorSpace),Me=b.colorSpace===fi?null:ht.getPrimaries(b.colorSpace),De=b.colorSpace===fi||ke===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Oe=b.isCompressedTexture||b.image[0].isCompressedTexture,me=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let ue=0;ue<6;ue++)!Oe&&!me?Ee[ue]=_(b.image[ue],!0,s.maxCubemapSize):Ee[ue]=me?b.image[ue].image:b.image[ue],Ee[ue]=He(b,Ee[ue]);let Ze=Ee[0],Ve=r.convert(b.format,b.colorSpace),we=r.convert(b.type),Qe=y(b.internalFormat,Ve,we,b.colorSpace),k=b.isVideoTexture!==!0,ye=re.__version===void 0||$===!0,fe=he.dataReady,be=R(b,Ze);ge(i.TEXTURE_CUBE_MAP,b);let de;if(Oe){k&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Qe,Ze.width,Ze.height);for(let ue=0;ue<6;ue++){de=Ee[ue].mipmaps;for(let Le=0;Le<de.length;Le++){let Ke=de[Le];b.format!==wn?Ve!==null?k?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,0,0,Ke.width,Ke.height,Ve,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,Qe,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,0,0,Ke.width,Ke.height,Ve,we,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,Qe,Ke.width,Ke.height,0,Ve,we,Ke.data)}}}else{if(de=b.mipmaps,k&&ye){de.length>0&&be++;let ue=Pe(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Qe,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ee[ue].width,Ee[ue].height,Ve,we,Ee[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Qe,Ee[ue].width,Ee[ue].height,0,Ve,we,Ee[ue].data);for(let Le=0;Le<de.length;Le++){let gt=de[Le].image[ue].image;k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,0,0,gt.width,gt.height,Ve,we,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,Qe,gt.width,gt.height,0,Ve,we,gt.data)}}else{k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ve,we,Ee[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Qe,Ve,we,Ee[ue]);for(let Le=0;Le<de.length;Le++){let Ke=de[Le];k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,0,0,Ve,we,Ke.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,Qe,Ve,we,Ke.image[ue])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),re.__version=he.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Ae(U,b,X,$,he,re){let ke=r.convert(X.format,X.colorSpace),Me=r.convert(X.type),De=y(X.internalFormat,ke,Me,X.colorSpace),Oe=n.get(b),me=n.get(X);if(me.__renderTarget=b,!Oe.__hasExternalTextures){let Ee=Math.max(1,b.width>>re),Ze=Math.max(1,b.height>>re);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,re,De,Ee,Ze,b.depth,0,ke,Me,null):t.texImage2D(he,re,De,Ee,Ze,0,ke,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,he,me.__webglTexture,0,le(b)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,he,me.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(U,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,U),b.depthBuffer){let $=b.depthTexture,he=$&&$.isDepthTexture?$.type:null,re=M(b.stencilBuffer,he),ke=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=le(b);ae(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,re,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,U)}else{let $=b.textures;for(let he=0;he<$.length;he++){let re=$[he],ke=r.convert(re.format,re.colorSpace),Me=r.convert(re.type),De=y(re.internalFormat,ke,Me,re.colorSpace),Oe=le(b);X&&ae(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,De,b.width,b.height):ae(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,De,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,De,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),P(b.depthTexture,0);let he=$.__webglTexture,re=le(b);if(b.depthTexture.format===Ns)ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(b.depthTexture.format===er)ae(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Ye(U){let b=n.get(U),X=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){let $=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let he=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",he)};$.addEventListener("dispose",he),b.__depthDisposeCallback=he}b.__boundDepthTexture=$}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let $=U.texture.mipmaps;$&&$.length>0?Ce(b.__webglFramebuffer[0],U):Ce(b.__webglFramebuffer,U)}else if(X){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=i.createRenderbuffer(),Te(b.__webglDepthbuffer[$],U,!1);else{let he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,re)}}else{let $=U.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Te(b.__webglDepthbuffer,U,!1);else{let he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(U,b,X){let $=n.get(U);b!==void 0&&Ae($.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ye(U)}function L(U){let b=U.texture,X=n.get(U),$=n.get(b);U.addEventListener("dispose",C);let he=U.textures,re=U.isWebGLCubeRenderTarget===!0,ke=he.length>1;if(ke||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=b.version,o.memory.textures++),re){X.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[Me]=[];for(let De=0;De<b.mipmaps.length;De++)X.__webglFramebuffer[Me][De]=i.createFramebuffer()}else X.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let Me=0;Me<b.mipmaps.length;Me++)X.__webglFramebuffer[Me]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ke)for(let Me=0,De=he.length;Me<De;Me++){let Oe=n.get(he[Me]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&ae(U)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Me=0;Me<he.length;Me++){let De=he[Me];X.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Me]);let Oe=r.convert(De.format,De.colorSpace),me=r.convert(De.type),Ee=y(De.internalFormat,Oe,me,De.colorSpace,U.isXRRenderTarget===!0),Ze=le(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ee,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,X.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(X.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),ge(i.TEXTURE_CUBE_MAP,b);for(let Me=0;Me<6;Me++)if(b.mipmaps&&b.mipmaps.length>0)for(let De=0;De<b.mipmaps.length;De++)Ae(X.__webglFramebuffer[Me][De],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,De);else Ae(X.__webglFramebuffer[Me],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Me=0,De=he.length;Me<De;Me++){let Oe=he[Me],me=n.get(Oe),Ee=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ee=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,me.__webglTexture),ge(Ee,Oe),Ae(X.__webglFramebuffer,U,Oe,i.COLOR_ATTACHMENT0+Me,Ee,0),m(Oe)&&p(Ee)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Me=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,$.__webglTexture),ge(Me,b),b.mipmaps&&b.mipmaps.length>0)for(let De=0;De<b.mipmaps.length;De++)Ae(X.__webglFramebuffer[De],U,b,i.COLOR_ATTACHMENT0,Me,De);else Ae(X.__webglFramebuffer,U,b,i.COLOR_ATTACHMENT0,Me,0);m(b)&&p(Me),t.unbindTexture()}U.depthBuffer&&Ye(U)}function J(U){let b=U.textures;for(let X=0,$=b.length;X<$;X++){let he=b[X];if(m(he)){let re=T(U),ke=n.get(he).__webglTexture;t.bindTexture(re,ke),p(re),t.unbindTexture()}}}let te=[],se=[];function ee(U){if(U.samples>0){if(ae(U)===!1){let b=U.textures,X=U.width,$=U.height,he=i.COLOR_BUFFER_BIT,re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(U),Me=b.length>1;if(Me)for(let Oe=0;Oe<b.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let De=U.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Oe=0;Oe<b.length;Oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Oe]);let me=n.get(b[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,X,$,0,0,X,$,he,i.NEAREST),c===!0&&(te.length=0,se.length=0,te.push(i.COLOR_ATTACHMENT0+Oe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(te.push(re),se.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Oe=0;Oe<b.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Oe]);let me=n.get(b[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let b=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function le(U){return Math.min(s.maxSamples,U.samples)}function ae(U){let b=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ve(U){let b=o.render.frame;u.get(U)!==b&&(u.set(U,b),U.update())}function He(U,b){let X=U.colorSpace,$=U.format,he=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||X!==Ki&&X!==fi&&(ht.getTransfer(X)===xt?($!==wn||he!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Pe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=F,this.setTexture2D=P,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=xe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ae}function mv(i,e){function t(n,s=fi){let r,o=ht.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===eu)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===wn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===ja)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===ru)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===uo||n===ho||n===fo||n===po)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===ac)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===xc||n===yc||n===vc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Tc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===wc||n===Uc||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:gv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new so(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Uu,p={},T=t.getContextAttributes(),y=null,M=null,R=[],w=[],C=new Ue,I=null,x=new Kt;x.viewport=new _t;let v=new Kt;v.viewport=new _t;let D=[x,v],F=new Ba,Y=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=R[ie];return ce===void 0&&(ce=new ks,R[ie]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=R[ie];return ce===void 0&&(ce=new ks,R[ie]=ce),ce.getGripSpace()},this.getHand=function(ie){let ce=R[ie];return ce===void 0&&(ce=new ks,R[ie]=ce),ce.getHandSpace()};function P(ie){let ce=w.indexOf(ie.inputSource);if(ce===-1)return;let Ae=R[ce];Ae!==void 0&&(Ae.update(ie.inputSource,ie.frame,l||o),Ae.dispatchEvent({type:ie.type,data:ie.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let ie=0;ie<R.length;ie++){let ce=w[ie];ce!==null&&(w[ie]=null,R[ie].disconnect(ce))}Y=null,Z=null,m.reset();for(let ie in p)delete p[ie];e.setRenderTarget(y),d=null,f=null,h=null,s=null,M=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),T.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Te=null,Ce=null;T.depth&&(Ce=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=T.stencil?er:Ns,Te=T.stencil?Qs:Pi);let Ye={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ye),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Gn(f.textureWidth,f.textureHeight,{format:wn,type:Fn,depthTexture:new Wr(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Gn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(ie){for(let ce=0;ce<ie.removed.length;ce++){let Ae=ie.removed[ce],Te=w.indexOf(Ae);Te>=0&&(w[Te]=null,R[Te].disconnect(Ae))}for(let ce=0;ce<ie.added.length;ce++){let Ae=ie.added[ce],Te=w.indexOf(Ae);if(Te===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=w.length){w.push(Ae),Te=Ye;break}else if(w[Ye]===null){w[Ye]=Ae,Te=Ye;break}if(Te===-1)break}let Ce=R[Te];Ce&&Ce.connect(Ae)}}let O=new z,j=new z;function oe(ie,ce,Ae){O.setFromMatrixPosition(ce.matrixWorld),j.setFromMatrixPosition(Ae.matrixWorld);let Te=O.distanceTo(j),Ce=ce.projectionMatrix.elements,Ye=Ae.projectionMatrix.elements,xe=Ce[14]/(Ce[10]-1),L=Ce[14]/(Ce[10]+1),J=(Ce[9]+1)/Ce[5],te=(Ce[9]-1)/Ce[5],se=(Ce[8]-1)/Ce[0],ee=(Ye[8]+1)/Ye[0],le=xe*se,ae=xe*ee,ve=Te/(-se+ee),He=ve*-se;if(ce.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(He),ie.translateZ(ve),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Ce[10]===-1)ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Pe=xe+ve,U=L+ve,b=le-He,X=ae+(Te-He),$=J*L/U*Pe,he=te*L/U*Pe;ie.projectionMatrix.makePerspective(b,X,$,he,Pe,U),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function ne(ie,ce){ce===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ce=ie.near,Ae=ie.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),F.near=v.near=x.near=ce,F.far=v.far=x.far=Ae,(Y!==F.near||Z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),Y=F.near,Z=F.far),F.layers.mask=ie.layers.mask|6,x.layers.mask=F.layers.mask&3,v.layers.mask=F.layers.mask&5;let Te=ie.parent,Ce=F.cameras;ne(F,Te);for(let Ye=0;Ye<Ce.length;Ye++)ne(Ce[Ye],Te);Ce.length===2?oe(F,x,v):F.projectionMatrix.copy(x.projectionMatrix),ge(ie,F,Te)};function ge(ie,ce,Ae){Ae===null?ie.matrix.copy(ce.matrixWorld):(ie.matrix.copy(Ae.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Fs*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ie){c=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(ie){return p[ie]};let Ge=null;function Xe(ie,ce){if(u=ce.getViewerPose(l||o),g=ce,u!==null){let Ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Te=!1;Ae.length!==F.cameras.length&&(F.cameras.length=0,Te=!0);for(let L=0;L<Ae.length;L++){let J=Ae[L],te=null;if(d!==null)te=d.getViewport(J);else{let ee=h.getViewSubImage(f,J);te=ee.viewport,L===0&&(e.setRenderTargetTextures(M,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(M))}let se=D[L];se===void 0&&(se=new Kt,se.layers.enable(L),se.viewport=new _t,D[L]=se),se.matrix.fromArray(J.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(J.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(te.x,te.y,te.width,te.height),L===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Te===!0&&F.cameras.push(se)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let L=h.getDepthInformation(Ae[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<Ae.length;L++){let J=Ae[L].camera;if(J){let te=p[J];te||(te=new Xr,p[J]=te);let se=h.getCameraImage(J);te.sourceTexture=se}}}}for(let Ae=0;Ae<R.length;Ae++){let Te=w[Ae],Ce=R[Ae];Te!==null&&Ce!==void 0&&Ce.update(Te,ce,l||o)}Ge&&Ge(ie,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let qe=new _d;qe.setAnimationLoop(Xe),this.setAnimationLoop=function(ie){Ge=ie},this.dispose=function(){}}},cs=new mn,xv=new vt;function yv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,T,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),y=T.envMap,M=T.envMapRotation;y&&(m.envMap.value=y,cs.copy(M),cs.x*=-1,cs.y*=-1,cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(cs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,y){let M=y.program;n.uniformBlockBinding(T,M)}function l(T,y){let M=s[T.id];M===void 0&&(g(T),M=u(T),s[T.id]=M,T.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(T,R);let w=e.render.frame;r[T.id]!==w&&(f(T),r[T.id]=w)}function u(T){let y=h();T.__bindingPointIndex=y;let M=i.createBuffer(),R=T.__size,w=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let y=s[T.id],M=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,C=M.length;w<C;w++){let I=Array.isArray(M[w])?M[w]:[M[w]];for(let x=0,v=I.length;x<v;x++){let D=I[x];if(d(D,w,x,R)===!0){let F=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value],Z=0;for(let P=0;P<Y.length;P++){let N=Y[P],G=_(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,F+Z,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,Z),Z+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,y,M,R){let w=T.value,C=y+"_"+M;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{let I=R[C];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return R[C]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(T){let y=T.uniforms,M=0,R=16;for(let C=0,I=y.length;C<I;C++){let x=Array.isArray(y[C])?y[C]:[y[C]];for(let v=0,D=x.length;v<D;v++){let F=x[v],Y=Array.isArray(F.value)?F.value:[F.value];for(let Z=0,P=Y.length;Z<P;Z++){let N=Y[Z],G=_(N),O=M%R,j=O%G.boundary,oe=O+j;M+=j,oe!==0&&R-oe<G.storage&&(M+=R-oe),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=G.storage}}}let w=M%R;return w>0&&(M+=R-w),T.__size=M,T.__cache={},this}function _(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function m(T){let y=T.target;y.removeEventListener("dispose",m);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Dc=class{constructor(e={}){let{canvas:t=zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,T=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,R=!1;this._outputColorSpace=$t;let w=0,C=0,I=null,x=-1,v=null,D=new _t,F=new _t,Y=null,Z=new Je(0),P=0,N=t.width,G=t.height,O=1,j=null,oe=null,ne=new _t(0,0,N,G),ge=new _t(0,0,N,G),Ge=!1,Xe=new Gs,qe=!1,ie=!1,ce=new vt,Ae=new z,Te=new _t,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function xe(){return I===null?O:1}let L=n;function J(A,V){return t.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){let V="webgl2";if(L=J(V,A),L===null)throw J(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let te,se,ee,le,ae,ve,He,Pe,U,b,X,$,he,re,ke,Me,De,Oe,me,Ee,Ze,Ve,we,Qe;function k(){te=new Bx(L),te.init(),Ve=new mv(L,te),se=new Ix(L,te,e,Ve),ee=new dv(L,te),se.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),le=new Vx(L),ae=new ev,ve=new pv(L,te,ee,ae,se,Ve,le),He=new Lx(M),Pe=new Ox(M),U=new Y0(L),we=new Cx(L,U),b=new zx(L,U,le,we),X=new Hx(L,b,U,le),me=new Gx(L,se,ve),Me=new Px(ae),$=new Qy(M,He,Pe,te,se,we,Me),he=new yv(M,ae),re=new nv,ke=new cv(te),Oe=new Ux(M,He,Pe,ee,X,d,c),De=new hv(M,X,se),Qe=new vv(L,le,se,ee),Ee=new Rx(L,te,le),Ze=new kx(L,te,le),le.programs=$.programs,M.capabilities=se,M.extensions=te,M.properties=ae,M.renderLists=re,M.shadowMap=De,M.state=ee,M.info=le}k();let ye=new Cu(M,L);this.xr=ye,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(N,G,!1))},this.getSize=function(A){return A.set(N,G)},this.setSize=function(A,V,q=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,G=V,t.width=Math.floor(A*O),t.height=Math.floor(V*O),q===!0&&(t.style.width=A+"px",t.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(N*O,G*O).floor()},this.setDrawingBufferSize=function(A,V,q){N=A,G=V,O=q,t.width=Math.floor(A*q),t.height=Math.floor(V*q),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ne)},this.setViewport=function(A,V,q,Q){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,V,q,Q),ee.viewport(D.copy(ne).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(ge)},this.setScissor=function(A,V,q,Q){A.isVector4?ge.set(A.x,A.y,A.z,A.w):ge.set(A,V,q,Q),ee.scissor(F.copy(ge).multiplyScalar(O).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(A){ee.setScissorTest(Ge=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){oe=A},this.getClearColor=function(A){return A.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,q=!0){let Q=0;if(A){let H=!1;if(I!==null){let _e=I.texture.format;H=_e===tc||_e===ec||_e===Qa}if(H){let _e=I.texture.type,Ie=_e===Fn||_e===Pi||_e===Ks||_e===Qs||_e===$a||_e===Ka,Be=Oe.getClearColor(),Fe=Oe.getClearAlpha(),et=Be.r,tt=Be.g,$e=Be.b;Ie?(g[0]=et,g[1]=tt,g[2]=$e,g[3]=Fe,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=et,_[1]=tt,_[2]=$e,_[3]=Fe,L.clearBufferiv(L.COLOR,0,_))}else Q|=L.COLOR_BUFFER_BIT}V&&(Q|=L.DEPTH_BUFFER_BIT),q&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Oe.dispose(),re.dispose(),ke.dispose(),ae.dispose(),He.dispose(),Pe.dispose(),X.dispose(),we.dispose(),Qe.dispose(),$.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",un),ye.removeEventListener("sessionend",Co),ei.stop()};function fe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let A=le.autoReset,V=De.enabled,q=De.autoUpdate,Q=De.needsUpdate,H=De.type;k(),le.autoReset=A,De.enabled=V,De.autoUpdate=q,De.needsUpdate=Q,De.type=H}function de(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ue(A){let V=A.target;V.removeEventListener("dispose",ue),Le(V)}function Le(A){Ke(A),ae.remove(A)}function Ke(A){let V=ae.get(A).programs;V!==void 0&&(V.forEach(function(q){$.releaseProgram(q)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,q,Q,H,_e){V===null&&(V=Ce);let Ie=H.isMesh&&H.matrixWorld.determinant()<0,Be=S(A,V,q,Q,H);ee.setMaterial(Q,Ie);let Fe=q.index,et=1;if(Q.wireframe===!0){if(Fe=b.getWireframeAttribute(q),Fe===void 0)return;et=2}let tt=q.drawRange,$e=q.attributes.position,ct=tt.start*et,yt=(tt.start+tt.count)*et;_e!==null&&(ct=Math.max(ct,_e.start*et),yt=Math.min(yt,(_e.start+_e.count)*et)),Fe!==null?(ct=Math.max(ct,0),yt=Math.min(yt,Fe.count)):$e!=null&&(ct=Math.max(ct,0),yt=Math.min(yt,$e.count));let Rt=yt-ct;if(Rt<0||Rt===1/0)return;we.setup(H,Q,Be,q,Fe);let bt,Mt=Ee;if(Fe!==null&&(bt=U.get(Fe),Mt=Ze,Mt.setIndex(bt)),H.isMesh)Q.wireframe===!0?(ee.setLineWidth(Q.wireframeLinewidth*xe()),Mt.setMode(L.LINES)):Mt.setMode(L.TRIANGLES);else if(H.isLine){let je=Q.linewidth;je===void 0&&(je=1),ee.setLineWidth(je*xe()),H.isLineSegments?Mt.setMode(L.LINES):H.isLineLoop?Mt.setMode(L.LINE_LOOP):Mt.setMode(L.LINE_STRIP)}else H.isPoints?Mt.setMode(L.POINTS):H.isSprite&&Mt.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let je=H._multiDrawStarts,Et=H._multiDrawCounts,dt=H._multiDrawCount,hn=Fe?U.get(Fe).bytesPerElement:1,ys=ae.get(Q).currentProgram.getUniforms();for(let fn=0;fn<dt;fn++)ys.setValue(L,"_gl_DrawID",fn),Mt.render(je[fn]/hn,Et[fn])}else if(H.isInstancedMesh)Mt.renderInstances(ct,Rt,H.count);else if(q.isInstancedBufferGeometry){let je=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,je);Mt.renderInstances(ct,Rt,Et)}else Mt.render(ct,Rt)};function gt(A,V,q){A.transparent===!0&&A.side===Yn&&A.forceSinglePass===!1?(A.side=Qt,A.needsUpdate=!0,xs(A,V,q),A.side=ai,A.needsUpdate=!0,xs(A,V,q),A.side=Yn):xs(A,V,q)}this.compile=function(A,V,q=null){q===null&&(q=A),p=ke.get(q),p.init(V),y.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Q=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let Be=_e[Ie];gt(Be,q,H),Q.add(Be)}else gt(_e,q,H),Q.add(_e)}),p=y.pop(),Q},this.compileAsync=function(A,V,q=null){let Q=this.compile(A,V,q);return new Promise(H=>{function _e(){if(Q.forEach(function(Ie){ae.get(Ie).currentProgram.isReady()&&Q.delete(Ie)}),Q.size===0){H(A);return}setTimeout(_e,10)}te.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ft=null;function Lt(A){ft&&ft(A)}function un(){ei.stop()}function Co(){ei.start()}let ei=new _d;ei.setAnimationLoop(Lt),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(A){ft=A,ye.setAnimationLoop(A),A===null?ei.stop():ei.start()},ye.addEventListener("sessionstart",un),ye.addEventListener("sessionend",Co),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(V),V=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,V,I),p=ke.get(A,y.length),p.init(V),y.push(p),ce.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Xe.setFromProjectionMatrix(ce,Ln,V.reversedDepth),ie=this.localClippingEnabled,qe=Me.init(this.clippingPlanes,ie),m=re.get(A,T.length),m.init(),T.push(m),ye.enabled===!0&&ye.isPresenting===!0){let _e=M.xr.getDepthSensingMesh();_e!==null&&dr(_e,V,-1/0,M.sortObjects)}dr(A,V,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(j,oe),Ye=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ye&&Oe.addToRenderList(m,A),this.info.render.frame++,qe===!0&&Me.beginShadows();let q=p.state.shadowsArray;De.render(q,A,V),qe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let _e=V.cameras;if(H.length>0)for(let Ie=0,Be=_e.length;Ie<Be;Ie++){let Fe=_e[Ie];Yt(Q,H,A,Fe)}Ye&&Oe.render(A);for(let Ie=0,Be=_e.length;Ie<Be;Ie++){let Fe=_e[Ie];pr(m,A,Fe,Fe.viewport)}}else H.length>0&&Yt(Q,H,A,V),Ye&&Oe.render(A),pr(m,A,V);I!==null&&C===0&&(ve.updateMultisampleRenderTarget(I),ve.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,V),we.resetDefaultState(),x=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],qe===!0&&Me.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function dr(A,V,q,Q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Xe.intersectsSprite(A)){Q&&Te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let Ie=X.update(A),Be=A.material;Be.visible&&m.push(A,Ie,Be,q,Te.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Xe.intersectsObject(A))){let Ie=X.update(A),Be=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Te.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Te.copy(Ie.boundingSphere.center)),Te.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(Be)){let Fe=Ie.groups;for(let et=0,tt=Fe.length;et<tt;et++){let $e=Fe[et],ct=Be[$e.materialIndex];ct&&ct.visible&&m.push(A,Ie,ct,q,Te.z,$e)}}else Be.visible&&m.push(A,Ie,Be,q,Te.z,null)}}let _e=A.children;for(let Ie=0,Be=_e.length;Ie<Be;Ie++)dr(_e[Ie],V,q,Q)}function pr(A,V,q,Q){let H=A.opaque,_e=A.transmissive,Ie=A.transparent;p.setupLightsView(q),qe===!0&&Me.setGlobalState(M.clippingPlanes,q),Q&&ee.viewport(D.copy(Q)),H.length>0&&Vi(H,V,q),_e.length>0&&Vi(_e,V,q),Ie.length>0&&Vi(Ie,V,q),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Yt(A,V,q,Q){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Gn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?js:Fn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let _e=p.state.transmissionRenderTarget[Q.id],Ie=Q.viewport||D;_e.setSize(Ie.z*M.transmissionResolutionScale,Ie.w*M.transmissionResolutionScale);let Be=M.getRenderTarget(),Fe=M.getActiveCubeFace(),et=M.getActiveMipmapLevel();M.setRenderTarget(_e),M.getClearColor(Z),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),Ye&&Oe.render(q);let tt=M.toneMapping;M.toneMapping=hi;let $e=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),qe===!0&&Me.setGlobalState(M.clippingPlanes,Q),Vi(A,q,Q),ve.updateMultisampleRenderTarget(_e),ve.updateRenderTargetMipmap(_e),te.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let yt=0,Rt=V.length;yt<Rt;yt++){let bt=V[yt],Mt=bt.object,je=bt.geometry,Et=bt.material,dt=bt.group;if(Et.side===Yn&&Mt.layers.test(Q.layers)){let hn=Et.side;Et.side=Qt,Et.needsUpdate=!0,Ro(Mt,q,Q,je,Et,dt),Et.side=hn,Et.needsUpdate=!0,ct=!0}}ct===!0&&(ve.updateMultisampleRenderTarget(_e),ve.updateRenderTargetMipmap(_e))}M.setRenderTarget(Be,Fe,et),M.setClearColor(Z,P),$e!==void 0&&(Q.viewport=$e),M.toneMapping=tt}function Vi(A,V,q){let Q=V.isScene===!0?V.overrideMaterial:null;for(let H=0,_e=A.length;H<_e;H++){let Ie=A[H],Be=Ie.object,Fe=Ie.geometry,et=Ie.group,tt=Ie.material;tt.allowOverride===!0&&Q!==null&&(tt=Q),Be.layers.test(q.layers)&&Ro(Be,V,q,Fe,tt,et)}}function Ro(A,V,q,Q,H,_e){A.onBeforeRender(M,V,q,Q,H,_e),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(M,V,q,Q,A,_e),H.transparent===!0&&H.side===Yn&&H.forceSinglePass===!1?(H.side=Qt,H.needsUpdate=!0,M.renderBufferDirect(q,V,Q,H,A,_e),H.side=ai,H.needsUpdate=!0,M.renderBufferDirect(q,V,Q,H,A,_e),H.side=Yn):M.renderBufferDirect(q,V,Q,H,A,_e),A.onAfterRender(M,V,q,Q,H,_e)}function xs(A,V,q){V.isScene!==!0&&(V=Ce);let Q=ae.get(A),H=p.state.lights,_e=p.state.shadowsArray,Ie=H.state.version,Be=$.getParameters(A,H.state,_e,V,q),Fe=$.getProgramCacheKey(Be),et=Q.programs;Q.environment=A.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(A.isMeshStandardMaterial?Pe:He).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,et===void 0&&(A.addEventListener("dispose",ue),et=new Map,Q.programs=et);let tt=et.get(Fe);if(tt!==void 0){if(Q.currentProgram===tt&&Q.lightsStateVersion===Ie)return Po(A,Be),tt}else Be.uniforms=$.getUniforms(A),A.onBeforeCompile(Be,M),tt=$.acquireProgram(Be,Fe),et.set(Fe,tt),Q.uniforms=Be.uniforms;let $e=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($e.clippingPlanes=Me.uniform),Po(A,Be),Q.needsLights=B(A),Q.lightsStateVersion=Ie,Q.needsLights&&($e.ambientLightColor.value=H.state.ambient,$e.lightProbe.value=H.state.probe,$e.directionalLights.value=H.state.directional,$e.directionalLightShadows.value=H.state.directionalShadow,$e.spotLights.value=H.state.spot,$e.spotLightShadows.value=H.state.spotShadow,$e.rectAreaLights.value=H.state.rectArea,$e.ltc_1.value=H.state.rectAreaLTC1,$e.ltc_2.value=H.state.rectAreaLTC2,$e.pointLights.value=H.state.point,$e.pointLightShadows.value=H.state.pointShadow,$e.hemisphereLights.value=H.state.hemi,$e.directionalShadowMap.value=H.state.directionalShadowMap,$e.directionalShadowMatrix.value=H.state.directionalShadowMatrix,$e.spotShadowMap.value=H.state.spotShadowMap,$e.spotLightMatrix.value=H.state.spotLightMatrix,$e.spotLightMap.value=H.state.spotLightMap,$e.pointShadowMap.value=H.state.pointShadowMap,$e.pointShadowMatrix.value=H.state.pointShadowMatrix),Q.currentProgram=tt,Q.uniformsList=null,tt}function Io(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=ir.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Po(A,V){let q=ae.get(A);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function S(A,V,q,Q,H){V.isScene!==!0&&(V=Ce),ve.resetTextureUnits();let _e=V.fog,Ie=Q.isMeshStandardMaterial?V.environment:null,Be=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ki,Fe=(Q.isMeshStandardMaterial?Pe:He).get(Q.envMap||Ie),et=Q.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,tt=!!q.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),$e=!!q.morphAttributes.position,ct=!!q.morphAttributes.normal,yt=!!q.morphAttributes.color,Rt=hi;Q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Rt=M.toneMapping);let bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=bt!==void 0?bt.length:0,je=ae.get(Q),Et=p.state.lights;if(qe===!0&&(ie===!0||A!==v)){let Zt=A===v&&Q.id===x;Me.setState(Q,A,Zt)}let dt=!1;Q.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Et.state.version||je.outputColorSpace!==Be||H.isBatchedMesh&&je.batching===!1||!H.isBatchedMesh&&je.batching===!0||H.isBatchedMesh&&je.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&je.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&je.instancing===!1||!H.isInstancedMesh&&je.instancing===!0||H.isSkinnedMesh&&je.skinning===!1||!H.isSkinnedMesh&&je.skinning===!0||H.isInstancedMesh&&je.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&je.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&je.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&je.instancingMorph===!1&&H.morphTexture!==null||je.envMap!==Fe||Q.fog===!0&&je.fog!==_e||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Me.numPlanes||je.numIntersection!==Me.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==tt||je.morphTargets!==$e||je.morphNormals!==ct||je.morphColors!==yt||je.toneMapping!==Rt||je.morphTargetsCount!==Mt)&&(dt=!0):(dt=!0,je.__version=Q.version);let hn=je.currentProgram;dt===!0&&(hn=xs(Q,V,H));let ys=!1,fn=!1,mr=!1,At=hn.getUniforms(),bn=je.uniforms;if(ee.useProgram(hn.program)&&(ys=!0,fn=!0,mr=!0),Q.id!==x&&(x=Q.id,fn=!0),ys||v!==A){ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(L,"projectionMatrix",A.projectionMatrix),At.setValue(L,"viewMatrix",A.matrixWorldInverse);let tn=At.map.cameraPosition;tn!==void 0&&tn.setValue(L,Ae.setFromMatrixPosition(A.matrixWorld)),se.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&At.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,fn=!0,mr=!0)}if(H.isSkinnedMesh){At.setOptional(L,H,"bindMatrix"),At.setOptional(L,H,"bindMatrixInverse");let Zt=H.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),At.setValue(L,"boneTexture",Zt.boneTexture,ve))}H.isBatchedMesh&&(At.setOptional(L,H,"batchingTexture"),At.setValue(L,"batchingTexture",H._matricesTexture,ve),At.setOptional(L,H,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",H._indirectTexture,ve),At.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",H._colorsTexture,ve));let Tn=q.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&me.update(H,q,hn),(fn||je.receiveShadow!==H.receiveShadow)&&(je.receiveShadow=H.receiveShadow,At.setValue(L,"receiveShadow",H.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(bn.envMap.value=Fe,bn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),fn&&(At.setValue(L,"toneMappingExposure",M.toneMappingExposure),je.needsLights&&E(bn,mr),_e&&Q.fog===!0&&he.refreshFogUniforms(bn,_e),he.refreshMaterialUniforms(bn,Q,O,G,p.state.transmissionRenderTarget[A.id]),ir.upload(L,Io(je),bn,ve)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ir.upload(L,Io(je),bn,ve),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&At.setValue(L,"center",H.center),At.setValue(L,"modelViewMatrix",H.modelViewMatrix),At.setValue(L,"normalMatrix",H.normalMatrix),At.setValue(L,"modelMatrix",H.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Zt=Q.uniformsGroups;for(let tn=0,rl=Zt.length;tn<rl;tn++){let Gi=Zt[tn];Qe.update(Gi,hn),Qe.bind(Gi,hn)}}return hn}function E(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function B(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,V,q){let Q=ae.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ae.get(A.texture).__webglTexture=V,ae.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:q,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let q=ae.get(A);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};let K=L.createFramebuffer();this.setRenderTarget=function(A,V=0,q=0){I=A,w=V,C=q;let Q=!0,H=null,_e=!1,Ie=!1;if(A){let Fe=ae.get(A);if(Fe.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(Fe.__webglFramebuffer===void 0)ve.setupRenderTarget(A);else if(Fe.__hasExternalTextures)ve.rebindTextures(A,ae.get(A.texture).__webglTexture,ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $e=A.depthTexture;if(Fe.__boundDepthTexture!==$e){if($e!==null&&ae.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(A)}}let et=A.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ie=!0);let tt=ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(tt[V])?H=tt[V][q]:H=tt[V],_e=!0):A.samples>0&&ve.useMultisampledRTT(A)===!1?H=ae.get(A).__webglMultisampledFramebuffer:Array.isArray(tt)?H=tt[q]:H=tt,D.copy(A.viewport),F.copy(A.scissor),Y=A.scissorTest}else D.copy(ne).multiplyScalar(O).floor(),F.copy(ge).multiplyScalar(O).floor(),Y=Ge;if(q!==0&&(H=K),ee.bindFramebuffer(L.FRAMEBUFFER,H)&&Q&&ee.drawBuffers(A,H),ee.viewport(D),ee.scissor(F),ee.setScissorTest(Y),_e){let Fe=ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,q)}else if(Ie){let Fe=V;for(let et=0;et<A.textures.length;et++){let tt=ae.get(A.textures[et]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+et,tt.__webglTexture,q,Fe)}}else if(A!==null&&q!==0){let Fe=ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,q)}x=-1},this.readRenderTargetPixels=function(A,V,q,Q,H,_e,Ie,Be=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){ee.bindFramebuffer(L.FRAMEBUFFER,Fe);try{let et=A.textures[Be],tt=et.format,$e=et.type;if(!se.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Q&&q>=0&&q<=A.height-H&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Be),L.readPixels(V,q,Q,H,Ve.convert(tt),Ve.convert($e),_e))}finally{let et=I!==null?ae.get(I).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(A,V,q,Q,H,_e,Ie,Be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe)if(V>=0&&V<=A.width-Q&&q>=0&&q<=A.height-H){ee.bindFramebuffer(L.FRAMEBUFFER,Fe);let et=A.textures[Be],tt=et.format,$e=et.type;if(!se.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.bufferData(L.PIXEL_PACK_BUFFER,_e.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Be),L.readPixels(V,q,Q,H,Ve.convert(tt),Ve.convert($e),0);let yt=I!==null?ae.get(I).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,yt);let Rt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await kf(L,Rt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_e),L.deleteBuffer(ct),L.deleteSync(Rt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,q=0){let Q=Math.pow(2,-q),H=Math.floor(A.image.width*Q),_e=Math.floor(A.image.height*Q),Ie=V!==null?V.x:0,Be=V!==null?V.y:0;ve.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Ie,Be,H,_e),ee.unbindTexture()};let W=L.createFramebuffer(),Ne=L.createFramebuffer();this.copyTextureToTexture=function(A,V,q=null,Q=null,H=0,_e=null){_e===null&&(H!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=H,H=0):_e=0);let Ie,Be,Fe,et,tt,$e,ct,yt,Rt,bt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(q!==null)Ie=q.max.x-q.min.x,Be=q.max.y-q.min.y,Fe=q.isBox3?q.max.z-q.min.z:1,et=q.min.x,tt=q.min.y,$e=q.isBox3?q.min.z:0;else{let Tn=Math.pow(2,-H);Ie=Math.floor(bt.width*Tn),Be=Math.floor(bt.height*Tn),A.isDataArrayTexture?Fe=bt.depth:A.isData3DTexture?Fe=Math.floor(bt.depth*Tn):Fe=1,et=0,tt=0,$e=0}Q!==null?(ct=Q.x,yt=Q.y,Rt=Q.z):(ct=0,yt=0,Rt=0);let Mt=Ve.convert(V.format),je=Ve.convert(V.type),Et;V.isData3DTexture?(ve.setTexture3D(V,0),Et=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ve.setTexture2DArray(V,0),Et=L.TEXTURE_2D_ARRAY):(ve.setTexture2D(V,0),Et=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let dt=L.getParameter(L.UNPACK_ROW_LENGTH),hn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ys=L.getParameter(L.UNPACK_SKIP_PIXELS),fn=L.getParameter(L.UNPACK_SKIP_ROWS),mr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,et),L.pixelStorei(L.UNPACK_SKIP_ROWS,tt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$e);let At=A.isDataArrayTexture||A.isData3DTexture,bn=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Tn=ae.get(A),Zt=ae.get(V),tn=ae.get(Tn.__renderTarget),rl=ae.get(Zt.__renderTarget);ee.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,rl.__webglFramebuffer);for(let Gi=0;Gi<Fe;Gi++)At&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(A).__webglTexture,H,$e+Gi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(V).__webglTexture,_e,Rt+Gi)),L.blitFramebuffer(et,tt,Ie,Be,ct,yt,Ie,Be,L.DEPTH_BUFFER_BIT,L.NEAREST);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||ae.has(A)){let Tn=ae.get(A),Zt=ae.get(V);ee.bindFramebuffer(L.READ_FRAMEBUFFER,W),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ne);for(let tn=0;tn<Fe;tn++)At?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tn.__webglTexture,H,$e+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tn.__webglTexture,H),bn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,_e,Rt+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,_e),H!==0?L.blitFramebuffer(et,tt,Ie,Be,ct,yt,Ie,Be,L.COLOR_BUFFER_BIT,L.NEAREST):bn?L.copyTexSubImage3D(Et,_e,ct,yt,Rt+tn,et,tt,Ie,Be):L.copyTexSubImage2D(Et,_e,ct,yt,et,tt,Ie,Be);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Et,_e,ct,yt,Rt,Ie,Be,Fe,Mt,je,bt.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Et,_e,ct,yt,Rt,Ie,Be,Fe,Mt,bt.data):L.texSubImage3D(Et,_e,ct,yt,Rt,Ie,Be,Fe,Mt,je,bt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_e,ct,yt,Ie,Be,Mt,je,bt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_e,ct,yt,bt.width,bt.height,Mt,bt.data):L.texSubImage2D(L.TEXTURE_2D,_e,ct,yt,Ie,Be,Mt,je,bt);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ys),L.pixelStorei(L.UNPACK_SKIP_ROWS,fn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,mr),_e===0&&V.generateMipmaps&&L.generateMipmap(Et),ee.unbindTexture()},this.initRenderTarget=function(A){ae.get(A).__webglFramebuffer===void 0&&ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ve.setTextureCube(A,0):A.isData3DTexture?ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ve.setTexture2DArray(A,0):ve.setTexture2D(A,0),ee.unbindTexture()},this.resetState=function(){w=0,C=0,I=null,ee.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function Iu(i,e){let t=e-i;return t<0?.91-t*.012:Math.max(0,.91-t/290)}function Sd(i,e){let t=Math.max(0,Math.min(1,(i-.1)/.72));return(.036+e*68e-5)*(.23+t*.77)}function Pu(i,e){return Math.max(0,i-Math.max(0,e)*76e-5)}var Jn=108,xo=218,yo=525;function nt(i,e,t){let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)}function Lu(i,e){return{x:i.x,y:e?i.y+.92:.185,z:e?i.z:i.z+.54}}function Du(i,e){return{x:i.x,y:e?i.y-.24:i.y,z:e?i.z:i.z-.36}}function di(i,e,t){return{x:i.x+(e.x-i.x)*t,y:i.y+(e.y-i.y)*t,z:i.z+(e.z-i.z)*t}}function Fc(i,e){let t=e?.793103448275862:.6;return i<Jn?t*nt(i,12,Jn):t+(1-t)*nt(i,Jn,xo)}var Bn=new Xt,zt=new on(1,14,9),bd=new Qi(1,1,1,16);function pt(i,e,t,n,s,r=0){let o=new mt(e,new jt({color:t,roughness:.58,metalness:t==="#ffbf43"?.5:.07}));return o.position.set(...n),o.scale.set(...s),o.rotation.z=r,i.add(o),o}function Mv(i,e){let t=e?"#d59265":"#244265",n=e?"#e7bd25":"#1b2539",s=e?1.45:1,r=[],o=[];for(let a of[-1,1]){let c=new lt,l=new lt;c.position.set(a*.19*s,.65,0),l.position.set(0,-.29,0),i.add(c),c.add(l),pt(c,zt,t,[0,-.13,0],[.18*s,.219,.2],a*.09),pt(l,zt,t,[0,-.128,0],[.145*s,.177,.169]),pt(l,zt,n,[0,-.275,.069],[.179*s,.084,.243]),o.push({side:a,hip:c,knee:l});let u=new lt,h=new lt;u.position.set(a*.36*s,1.21,.035),h.position.set(0,-.32,0),i.add(u),u.add(h),pt(u,zt,t,[0,-.15,0],[.121*s,.208,.127]),pt(h,zt,t,[0,-.143,0],[.1*s,.177,.112]),pt(h,zt,e?"#e9ad7d":"#ebe7cb",[0,-.295,.014],[.112*s,.085,.1]),r.push({side:a,shoulder:u,elbow:h})}return pt(i,zt,t,[0,.89,0],[.44*s,.57,.3*s],-.07),pt(i,zt,n,[0,.61,.018],[.42*s,.13,.31*s]),pt(i,zt,"#e9ad7d",[0,1.48,.033],[.27*s,.31,.26*s]),e?(pt(i,zt,"#272126",[0,1.77,-.045],[.23,.095,.23]),pt(i,zt,"#272126",[0,1.867,-.08],[.091,.09,.085])):(pt(i,zt,n,[0,1.72,.022],[.31,.103,.3]),pt(i,Bn,"#efcc6a",[0,1.695,.24],[.26,.071,.1]),pt(i,zt,n,[0,1.67,.238],[.25,.037,.19],-.03),pt(i,Bn,"#fff0c8",[.16,1.015,.285],[.135,.046,.022])),function(c,l,u,h,f){let d=Math.sin(h)*f;for(let{side:g,hip:_,knee:m}of o){let p=g===1?.54:-.29;_.rotation.x=-g*d*.4*(1-l)-l*p,m.rotation.x=Math.max(0,-g*d*.51)*(1-l)+l*(g===1?.51:.26)}for(let{side:g,shoulder:_,elbow:m}of r){let p=u?.78:1.13;_.rotation.set(-.12-c*p-l*(u?-.33:.31)+g*d*.1*(1-c),g*.035,g*(.28-c*.08)),m.rotation.x=-.14-c*(u?.44:.65)+l*(u?.81:.7)}}}function Sv(i,e){let t=e?"#f1b02f":"#ed712e",n=[];for(let r of[-1,1]){let o=r*.53;pt(i,Bn,"#292f35",[o,.26,0],[.33,.45,1.63]);for(let a of[-.61,-.31,0,.31,.61]){let c=pt(i,bd,"#74716b",[o+r*.175,.26,a],[.145,.054,.145]);c.rotation.z=Math.PI/2,pt(c,Bn,"#b8ab8d",[0,.5,0],[.21,.035,1.55]),n.push(c)}pt(i,Bn,t,[o*.89,.48,.32],[.16,.16,1.08])}pt(i,Bn,t,[0,.59,.025],[1.11,.43,1.35]),pt(i,Bn,"#242c36",[.03,1.01,-.28],[.65,.59,.66]),pt(i,Bn,"#91c5be",[.03,1.045,.063],[.55,.36,.061]),pt(i,Bn,t,[0,1.34,-.27],[.79,.115,.74]);let s=new lt;return s.position.set(0,.19,.63),i.add(s),pt(s,Bn,"#f9d474",[0,.2,.24],[1.55,.6,.17]),pt(s,Bn,"#faf0bb",[0,-.05,.305],[1.59,.11,.085]),function(o,a,c,l){for(let u of n)u.rotation.set(0,l*.83,Math.PI/2,"ZXY");s.rotation.x=-o*(c?.26:.15)+a*(c?.64:.36),s.position.y=.19+o*.1-a*(c?.24:.16)}}function bv(i){let e="#ffbf43";pt(i,zt,e,[0,.25,-.66],[.35,.25,.62]),pt(i,zt,e,[0,.19,-.16],[.55,.245,.54]);let t=[];for(let r=0;r<4;r++){let o=new lt,a=new lt;o.position.set((r-1.5)*.29,.19,.2),a.position.set(0,0,.32),i.add(o),o.add(a);let c=.83-Math.abs(r-1.6)*.095;pt(o,zt,e,[0,0,.15],[.111,.128,.238]),pt(a,zt,e,[0,0,c*.28],[.104,.109,c*.36]),pt(a,zt,"#ffd376",[0,.029,c*.46],[.073,.067,.114]),t.push({root:o,mid:a,index:r})}let n=new lt;n.position.set(-.45,.23,-.09),i.add(n),pt(n,zt,"#ffce69",[0,0,.26],[.163,.161,.37]);let s=pt(i,bd,"#f7dc8e",[0,.25,-.84],[.4,.18,.295]);return s.rotation.x=Math.PI/2,function(o,a,c){for(let{root:l,mid:u,index:h}of t)l.rotation.x=-.2+o*.14+a*(c?.13:.19),l.rotation.y=(h-1.5)*(.19+o*.12),u.rotation.x=-.21+o*.17+a*.11;n.rotation.set(-.2+o*.11,-.92-o*.2,-a*.1)}}function Td(i){let e=Array.from({length:5},(s,r)=>{let o=new lt;o.visible=!1,i.add(o);let a=r===4?bv(o):r>=2?Sv(o,r===3):Mv(o,r===1);return{model:o,articulate:a}}),t=[.84,.98,.85,1.39,1.82];function n({index:s,point:r,drop:o},a,c){let{model:l,articulate:u}=e[s];l.visible=!0;let h=o?.tool===s?Math.max(0,a-o.at):1/0,f=h<yo?o:void 0,d=f?.top??r?.top??!1,g=f?Fc(h,d):0,_=f?nt(h,310,yo):r?0:1,m=r?nt(r.advance,.39,1)*.57:0,p=f?nt(h,0,100):0,T=f?Vt.lerp(Math.max(.56,m),1,p*(1-_)):m,y=f?g*(1-_):0;u(T,y,d,r?.gait??0,c?0:r?.speed??0);let R={x:s===4?-.46:-.91,y:.22,z:3.43},w={x:s===4?-.22:0,y:s===4?1.25:2.76,z:s===4?.34:0},C=f?di(f.approach,f.contact,g):r;if(!C){l.position.set(R.x,R.y,R.z),l.rotation.set(w.x,w.y,w.z,"YXZ"),l.scale.setScalar(t[s]);return}let I=f&&!c?Math.sin(Math.PI*Math.min(1,h/75))*.13:0,x,v;if(s===4)x=d?{x:C.x-.48,y:C.y+.46+I-y*.07,z:C.z+1.61}:{x:C.x-.08,y:C.y+.81,z:C.z+.61+I-y*.09},v=d?{x:-.08-y*.21,y:2.85,z:.04-y*.14}:{x:-1.27-y*.18,y:-.14,z:-.19+y*.13};else{let Y=s>=2,Z=Y?s===3?1.39:.88:.48,P=Y?2.88:2.57,N=Z+(d?0:I),G=d?Y?.2:.34:0;x={x:C.x-Math.sin(P)*N,y:C.y+G+(d?I:0)-y*(d?.08:0),z:C.z-Math.cos(P)*N-y*(d?.07:.13)},v={x:d?.13+y*(Y?.44:.27):.055+y*(Y?.095:.22),y:P,z:-.055*y}}let D=r?di(x,{x:x.x+(r.x-C.x),y:x.y+(r.y-C.y),z:x.z+(r.z-C.z)},_):di(x,R,_),F=r?v:di(v,w,_);l.position.set(D.x,D.y,D.z),l.rotation.set(F.x,F.y,F.z,"YXZ"),l.scale.setScalar(t[s]*(1+y*(c?0:.05)))}return function(r,o,a,c){for(let{model:l}of e)l.visible=!1;o&&n(o,r,c),a&&n(a,r,c)}}function Ad(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new It,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Ed(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let g=Ed(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Ed(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var wd=620,Ud=175;function Oc(i,e,t){let n=.28*nt(i,.04,.43)+.72*nt(i,.38,1),s=Math.min(1,Math.max(0,e));return n*(t?.93:1.24)+s*.39}function Cd(i,e){return .48*Math.max(nt(i,.72,1),nt(e,.67,1))}function Nu(i,e,t,n,s){let r=Math.max(0,1-(i/5.5)**2)**1.12,o=Math.max(0,Math.min(1,(e-.42)/2.27)),a=s?s.door*(1-nt(Math.abs(i-.05),.42,2.5)):0,c=s?s.wave*(1-nt(Math.abs(Math.abs(i-.05)-s.distance),.15,1.58)):0,l=n*r+(a+c)*r;return{x:i,y:e+l*(o*.81+o**2*.29),z:t*(1+l*(o*.27+Math.sin(o*Math.PI)*.48))}}function rr(i,e,t,n){return nt(i,e,t)*(1-nt(i,t,n))}function Rd(i,e){if(!e)return;let t=i-e.at;if(t<0||t>=440)return;if(!e.amount)return{door:-.33*rr(t,0,57,250),wave:0,distance:0};let n=(.26+Math.min(.53,e.amount*.006))*(.8+.35*Math.min(1,e.fill));return{door:n*(rr(t,0,68,207)-.18*rr(t,171,241,365)),wave:n*.82*rr(t,49,146,440),distance:1.15+3.3*nt(t,55,370)}}function Id(i,e,t){let n=i<0?0:t?.2:.51*rr(i,0,85,218)+.92*rr(i,288,410,590),s=e<0?0:(t?.44:1)*(1-nt(e,55,210));return Math.max(n,s)}function Pd(i,e){let t=new Map;for(let o of i.children.slice()){if(o.geometry!==e)continue;let{x:a,y:c,z:l}=o.scale,u=new Xt(a,c,l,Math.max(1,Math.ceil(a*2.4)),Math.max(1,Math.ceil(c*3)),1);u.translate(o.position.x,o.position.y,o.position.z);let h=t.get(o.material)??[];h.push(u),t.set(o.material,h),i.remove(o)}let n=[];for(let[o,a]of t){let c=Ad(a);a.forEach(h=>h.dispose());let l=new mt(c,o);l.name="elastic panel",l.frustumCulled=!1,i.add(l);let u=c.getAttribute("position");u.setUsage(mo),n.push({geometry:c,positions:u,source:u.array.slice()})}let s=-1,r;return(o,a)=>{let c=!a&&!r||a&&r&&Math.abs(a.door-r.door)<.009&&Math.abs(a.wave-r.wave)<.009&&(a.wave<.009||Math.abs(a.distance-r.distance)<.07);if(!(Math.abs(s-o)<.009&&c)){s=o,r=a;for(let{positions:l,source:u,geometry:h}of n){for(let f=0;f<u.length;f+=3){let{x:d,y:g,z:_}=Nu(u[f],u[f+1],u[f+2],o,a);l.setXYZ(f/3,d,g,_)}l.needsUpdate=!0,h.computeVertexNormals()}}}}function Li(i){let e=Math.sin(i*17.193+20.55)*43758.5453;return e-Math.floor(e)}function Ld(i){let e=new lt;e.name="ground fragments",i.add(e);let t=new jt({color:"#2a2832",roughness:1}),n=new jt({color:"#62475a",roughness:1}),s=new jt({color:"#3f354b",roughness:1,flatShading:!0}),r=[],o=6,a=4,c=4.5,l=4.8,u=(h,f)=>{let d=h*(a+1)+f;return{x:(h-o/2)*c+(Li(d+4)-.5)*1.55,z:(f-a/2)*l+1.7+(Li(d+70)-.5)*1.58}};for(let h=0;h<o;h++)for(let f=0;f<a;f++){let d=[u(h,f),u(h+1,f),u(h+1,f+1),u(h,f+1)],g=d.reduce((I,x)=>({x:I.x+x.x/4,z:I.z+x.z/4}),{x:0,z:0}),_=new Ys;d.forEach(({x:I,z:x},v)=>{let D=I-g.x,F=x-g.z;v===0?_.moveTo(D,F):_.lineTo(D,F)}),_.closePath();let m=.6+Li(h*6+f+10)*.77,p=new no(_,{depth:m,bevelEnabled:!0,bevelSize:.055,bevelThickness:.044,bevelSegments:1});p.rotateX(Math.PI/2);let T=new mt(p,[t,n]),y=new mt(new Yr(.78,0),s);y.position.set(-.55,-m*.84,.47),y.scale.set(1.7,.68,1.42);let M=new lt;M.add(T,y),M.position.set(g.x,-.25,g.z);let R=r.length,w=Math.atan2(g.z-1,g.x),C=4.3+Li(R+48)*6;r.push({slab:M,origin:g,angle:w,speed:C,spin:(Li(R+240)-.5)*2.55}),e.add(M)}return function(f,d){if(e.visible=f<1540,!e.visible)return;let g=Math.max(0,f)/1e3,_=nt(g,0,.78)*(d?.72:1);for(let{slab:m,origin:p,angle:T,speed:y,spin:M}of r)m.position.set(p.x+Math.cos(T)*y*_,-.25+Math.sin(Math.PI*_)*1.5-g**2*(3.2+Math.abs(M)),p.z+Math.sin(T)*y*_),m.rotation.set(_*M,_*.54*M,_*(M+.34))}}function Dd(i){let e=new lt;e.name="space backdrop",e.visible=!1,i.add(e);let t=[],n=[],s=new Je;for(let _=0;_<220;_++)t.push((Li(_+1)-.5)*2.5,(Li(_+302)-.5)*2.5,0),s.set(_%7===0?"#9ddeff":_%5===0?"#fbbdff":"#eee8ff"),s.multiplyScalar(.38+Li(_+802)*.62),n.push(s.r,s.g,s.b);let r=new It;r.setAttribute("position",new ut(t,3)),r.setAttribute("color",new ut(n,3));let o=new Ws({size:2.5,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1}),a=new Hr(r,o);a.frustumCulled=!1,e.add(a);let c=new lt,l=new on(1,32,18),u=new mt(l,new jt({color:"#745bf2",emissive:"#38247d",emissiveIntensity:.6,roughness:.92,fog:!1})),h=new mt(new li(1.36,.05,5,54),new rn({color:"#9dedff",fog:!1,transparent:!0,opacity:.83})),f=new mt(new li(1.53,.018,5,58),new rn({color:"#bc94f8",fog:!1,transparent:!0,opacity:.83})),d=new lt;d.add(h,f),d.rotation.set(-1.1,.25,.37),c.add(u,d),e.add(c);let g=new z;return function(m,p){if(e.visible=p>=110,!e.visible)return;let T=nt(p,110,780),y=m.right/m.zoom,M=m.top/m.zoom;m.getWorldDirection(g),e.position.copy(m.position).addScaledVector(g,37),e.quaternion.copy(m.quaternion),a.scale.set(y,M,1),o.opacity=.94*T,c.visible=p>=400,c.position.set(y*.52,-M*.2,1),c.scale.setScalar(M*(.235+.055*T)),c.rotation.z=.09-T*.26}}var Fu=[.05,1,1.22],hs=[.36,2.74,.08],Nd=[[-5.5,-.85],[.95,5.5]],Fd=Nd.flatMap(([i,e])=>{let t=[];for(let n=i+.14;n<e-.28;n+=1.32){let s=Math.min(e-.11,n+1.21);s-n>=.25&&t.push([n,s])}return t}),vo=new Xt,Od=new io(1,1),Ut=i=>(i*73+17)%101/101;function Tv(i){let e=Array.from({length:7},(n,s)=>{let r=new lt,o=(s-3)*3.2;return r.position.x=o,{frame:r,origin:o}}),t=[...i.children];for(let n of t)if(n.geometry===vo&&n.scale.x>=12){for(let{frame:s}of e)st(s,n.material,0,n.position.y,n.position.z,3.22,n.scale.y,n.scale.z);i.remove(n)}else{let{frame:s,origin:r}=e[Vt.clamp(Math.round(n.position.x/3.2)+3,0,6)];n.position.x-=r,s.add(n)}for(let{frame:n}of e)Bd(n),i.add(n);return e}function Ev(i){let e=new lt,t=new rn({color:"#ffd66a",transparent:!0,depthWrite:!1}),n=new rn({color:"#fb6035",transparent:!0,depthWrite:!1}),s=new Hs({color:"#fff0b5",transparent:!0,depthWrite:!1}),r=[];for(let h=0;h<30;h++){let f=h*2.39996,d=Ut(h+45)*1.8-.56,g=1.8+Ut(h+52)*6.4,_=new z(Math.cos(f)*g,d*g*.76,Math.sin(f)*g);r.push(.24*_.x,.24*_.y,.24*_.z,_.x,_.y,_.z)}let o=new It;o.setAttribute("position",new ut(r,3));let a=new Gr(o,s);a.frustumCulled=!1,e.add(a);let c=new jt({color:"#314451",roughness:1,transparent:!0,depthWrite:!1}),l=new mt(new li(1,.028,5,48),new rn({color:"#ffe7a0",transparent:!0,depthWrite:!1}));l.rotation.x=Math.PI/2,e.add(l);let u=Array.from({length:32},(h,f)=>{let d=new mt(Od,f<8?t:f<19?n:c);return e.add(d),d});return e.visible=!1,i.add(e),function(f,d,g){if(e.visible=f>=0&&f<1950,!e.visible)return;let _=f/1e3,m=g?.53:1;e.position.set(0,1.59+d*.45,.82),s.opacity=(g?.46:.9)*(1-nt(f,154,430)),a.visible=s.opacity>.01,a.scale.setScalar(.23+nt(f,0,280)*1.2);let p=Vt.clamp(1-_*2.15,0,1);t.opacity=p*.96,n.opacity=Vt.clamp(1.03-_*1.13,0,.92),c.opacity=Vt.clamp(_*1.9,0,.78)*Vt.clamp((1.92-_)*1.34,0,1),l.material.opacity=Vt.clamp(.77-_*1.28,0,1),l.visible=l.material.opacity>0,l.scale.setScalar(.46+_*13.4*m),u.forEach((T,y)=>{let M=y*2.39996,R=Ut(y+2)*2.3+_*(1.5+Ut(y+9)*6.3)*m;T.visible=T.material.opacity>.025,T.position.set(Math.cos(M)*R,.17+Ut(y+19)*1.53+_*(1.9+Ut(y+23)*2)*m,Math.sin(M)*R*.73),T.rotation.set(y+_*1.2,M,_*.8);let w=((y>=19?.46:.38)+Ut(y+4)*.71)*(1+_*(y<19?2:1.08));T.scale.set(w,w*(.76+Ut(y+29)*.43),w)})}}function Av(i){let e=new rn({color:"#d6f4ff",transparent:!0,depthWrite:!1}),t=e.clone(),n=new lt;n.visible=!1,i.add(n);let s=new mt(new li(1,.022,5,48),t);n.add(s);let r=Array.from({length:10},()=>{let o=new mt(Od,e);return n.add(o),o});return(o,a,c)=>{if(n.visible=o>=0&&o<740,!n.visible)return;let l=nt(o,0,550),u=c?.57:1;n.position.set(0,a,.18),t.opacity=(c?.45:.92)*(1-nt(o,80,570)),s.position.y=l*.96*u,s.scale.set(1.6+4.9*l*u,.88+2.25*l*u,1),s.rotation.x=Math.PI/2,e.opacity=(c?.34:.62)*(1-nt(o,120,740));for(let[h,f]of r.entries()){let d=h%2?1:-1;f.position.set((Ut(h+3)-.5)*(6+2.4*l),.09+Ut(h+12)*l*1.47*u,d*(.3+l*u*(1.05+Ut(h+35))));let g=(.52+Ut(h)*.34)*(.55+l*.9);f.scale.set(g*1.6,g*.61,g)}}}function Dt(i,e={}){return new jt({color:i,roughness:.78,...e})}function st(i,e,t,n,s,r,o,a){let c=new mt(vo,e);return c.position.set(t,n,s),c.scale.set(r,o,a),i.add(c),c}function Bd(i){let e=new Map;for(let t of i.children){if(t.geometry!==vo||t.material.transparent)continue;let n=e.get(t.material)??[];n.push(t),e.set(t.material,n)}for(let[t,n]of e){if(n.length<2)continue;let s=new ji(vo,t,n.length);n.forEach((r,o)=>{r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),i.remove(...n),i.add(s)}}function wv(i){let e=Dt("#414751"),t=Dt("#282e39"),n=Dt("#d89b3e"),s=Dt("#30323a"),r=Dt("#586270");st(i,t,0,-.11,5.46,45,.44,8.18),st(i,e,0,.125,5.44,45,.12,8.18),st(i,n,0,.201,1.67,43,.027,.31);for(let h=-18;h<=18;h+=.32)st(i,s,h,.217,1.67,.013,.007,.3);for(let h=-18;h<=18;h+=1.45)st(i,s,h,.188,5.7,.014,.01,7.74);for(let h=2.32;h<9;h+=1.2)st(i,s,0,.189,h,43,.01,.014);for(let h of[-.8,.79])st(i,r,0,-.056,h,45,.1,.067);for(let h=-15;h<=15;h+=.55)st(i,t,h,-.146,0,.18,.09,2.17);for(let h of[-6.6,6.6])st(i,r,h,2.55,3.81,.27,4.7,.28),st(i,t,h,.3,3.81,.43,.24,.43);let o=Dt("#182633"),a=Dt("#213140"),c=Dt("#d0aa77",{emissive:"#ad7340",emissiveIntensity:.66}),l=Dt("#658299",{emissive:"#283e6e",emissiveIntensity:.55});for(let h=0;h<19;h++){let f=h*1.05-10,d=2.2+h*29%31*.095;st(i,h%3===0?a:o,f,d*.5-.1,-5.52,.94,d,.63);for(let g=1;g*.52<d-.23;g++)for(let _=-1;_<=1;_++){let m=(h*53+g*29+_*19)%10;m>4&&st(i,m>7?c:l,f+_*.239,g*.52,-5.19,.123,.154,.01)}}let u=Dt("#ffe1ad",{emissive:"#ffb454",emissiveIntensity:1});for(let h of[-5.6,-2.4,.8,4])st(i,u,h,4.65,2.13,1.6,.058,.105)}function Uv(i){let e=new lt;i.add(e);let t=Dt("#909b9e",{metalness:.25,roughness:.44}),n=Dt("#34424b",{metalness:.18}),s=Dt("#285e59",{metalness:.07}),r=Dt("#192830"),o=Dt("#464c48"),a=Dt("#91bbaf",{transparent:!0,opacity:.24,depthWrite:!1,roughness:.26}),c=Dt("#fff0be",{emissive:"#ffc565",emissiveIntensity:1}),l=Dt("#f7554d",{emissive:"#932720",emissiveIntensity:1}),u=Dt("#ffe2a2",{emissive:"#d19a3a",emissiveIntensity:1.45}),h={group:"#86f5a1",jam:"#ff674c",blocked:"#ff674c",empty:"#647881"},f;function d(I){if(f===I)return;f=I;let x=h[I]??"#ffdd96";u.color.set(x),u.emissive.set(x),u.emissiveIntensity=I==="group"?2.5:1.1}let g=11,_=[new lt,new lt];e.add(..._),st(e,n,0,.16,0,g,.37,2.45),st(e,o,0,.35,0,g,.13,2.1);for(let I of[-1,1]){let x=_[I===1?1:0],v=I*1.11;for(let[D,F]of Nd){let Y=(D+F)/2,Z=F-D;st(x,t,Y,.68,v,Z,.66,.15),st(x,s,Y,.71,v+I*.083,Z,.16,.025),st(x,t,Y,2.48,v,Z,.35,.16);for(let[P,N]of Fd)P<D||N>F||(st(x,r,P,.1+1.57,v,.075,1.26,.18),st(x,r,N,.1+1.57,v,.075,1.26,.18),st(x,r,(P+N)/2,2.29,v,N-P,.043,.18),st(x,r,(P+N)/2,1.068,v,N-P,.048,.18),st(x,a,(P+N)/2,1.68,v+I*.1,N-P-.055,1.17,.018))}for(let D of[-.87,.97])st(x,t,D,1.41,v,.12,2.06,.19);st(x,t,.05,2.43,v,1.83,.42,.17),st(x,I===1?u:c,.05,2.23,v+I*.087,.98,.065,.046),I===-1?st(x,t,.04,1.21,v,1.75,1.88,.13):(st(x,zd,.05,.386,1.22,1.72,.028,.21),st(x,n,.06,.27,1.28,1.78,.075,.21))}for(let I of[-5.49,5.49]){st(e,t,I,1.47,0,.14,2.34,2.3),st(e,s,I+Math.sign(I)*.077,.68,0,.02,.17,2.21),st(e,a,I+Math.sign(I)*.09,1.81,0,.024,.86,1.56);for(let x of[-.72,.72])st(e,l,I+Math.sign(I)*.083,.86,x,.023,.109,.23)}for(let I of[-4.02,-3.42,3.42,4.02]){let x=new mt(new Qi(.215,.215,2.02,18),n);x.rotation.x=Math.PI*.5,x.position.set(I,.065,0),e.add(x)}for(let I of[-4,-2,0,2,4])st(e,c,I,2.46,-.65,1.46,.034,.075);let m=new lt;for(let[I,x,v]of[[2.64,2.44,0],[2.74,2.27,0],[2.82,1.94,0]])st(m,t,0,I,v,g-.1,.115,x);st(m,n,-1.56,2.94,0,1.31,.145,1.18);for(let I=0;I<8;I++)st(m,t,-2.08+I*.15,3.023,0,.048,.034,.87);Bd(e);let p=[..._,m].map(I=>Pd(I,vo)),T=new lt;T.add(m),m.position.y=-hs[1],e.add(T);let y=[t,n,s,r],M=new Je("#ffdd98"),R=a.color.clone(),w=new Je("#deb17f");return{shell:e,roof:T,sides:_,paint:(I,x,v,D)=>{for(let F of p)F(I,v);a.color.copy(R).lerp(w,D);for(let F of y)F.emissive.copy(M),F.emissiveIntensity=x*(F===t?1.12:.72);c.emissiveIntensity=1+D*.32+x*1.8},signalDoor:d}}var zd=Dt("#ffcc5d");function kd(i){let e=new Vr;e.background=new Je("#172633"),e.fog=new kr("#162330",14,34);let t=new Dc({antialias:!0,powerPreference:"low-power"});t.setPixelRatio(Math.min(devicePixelRatio,1.6)),t.domElement.setAttribute("aria-hidden","true"),t.outputColorSpace=$t,i.prepend(t.domElement);let n=new ns(-4,4,5,-5,.05,60);n.position.set(7.1,7.7,13.2),n.lookAt(.08,1.16,1.18),n.updateMatrixWorld(),e.add(new oo("#d5e5ff","#746759",2.31));let s=new $s("#ffe1bd",2.28);s.position.set(-4,10,4),e.add(s);let r=new $s("#a9c5ff",1.15);r.position.set(2,3,-5),e.add(r);let o=new lt;wv(o);let a=Tv(o);e.add(o);let c=new Je("#172633"),l=new Je("#100c28"),u=new Je("#162330"),h=new Je("#171137"),f=Ld(e),d=Dd(e),{shell:g,roof:_,sides:m,paint:p,signalDoor:T}=Uv(e),y=new ao("#ffc072",0,14,1.65);y.position.set(.3,2.6,1.3),e.add(y);let M=new lt,R=new rn({color:"#ffd476",transparent:!0,opacity:.84}),w=.96;for(let xe of[-w/2,w/2])st(M,R,0,0,xe,gr*2,.018,.044);for(let xe of[-gr,gr])st(M,R,xe,0,0,.044,.018,w);M.visible=!1,e.add(M);let C={empty:"#91acaa",group:"#a9ffbf",jam:"#ff9478",blocked:"#ff775f"};function I(xe,L){M.visible=!!xe,xe&&(M.position.set(xe.x,.185+.019,xe.z+1.44),R.color.set(C[L]??"#ffd476"))}let x=Td(e),v=Av(g),D=Ev(e),F=new lt;e.add(F);let Y=Array.from({length:36},(xe,L)=>st(F,L%3===0?zd:Dt(L%2===0?"#adb7ba":"#5c6870"),0,0,0,.12,.08,.2)),Z=1,P=1,N=0,G=1,O=0,j=0,oe;function ne(){Z=i.clientWidth||1,P=i.clientHeight||1;let xe=Z/P,L=Math.max(3.25,2.9/xe);n.left=-L*xe,n.right=L*xe,n.top=L,n.bottom=-L,n.updateProjectionMatrix(),t.setSize(Z,P,!1)}new ResizeObserver(ne).observe(i),ne();let ge=new z;function Ge(xe){return xe.project(n),{x:(xe.x+1)*Z*.5,y:(1-xe.y)*P*.5,depth:xe.z}}function Xe(xe,L,J){return Ge(ge.set(xe,L,J))}function qe(xe,L,J){let te=Nu(xe,L,J,j,oe);return ge.set(te.x,te.y,te.z).applyMatrix4(g.matrixWorld)}function ie(xe,L,J){let te=qe(xe,L,J);return{x:te.x,y:te.y,z:te.z}}function ce(xe,L){return ie(xe,.415,L)}function Ae(xe,L,J){if(!Fd.some(([He,Pe])=>xe>He+.13&&xe<Pe-.13))return;let te=J*1.195,se=1.125,ee=2.22;if(L<qe(xe,se,te).y||L>qe(xe,ee,te).y)return;for(let He=0;He<8;He++){let Pe=(se+ee)*.5;qe(xe,Pe,te).y<L?se=Pe:ee=Pe}let le=(se+ee)*.5,ae=ie(xe,le,te),ve=ie(xe,le-.24,te);return{...ae,side:J,slope:(ae.z-ve.z)/(ae.y-ve.y)}}function Te(xe,L=xe?hs[0]:Fu[0]){return xe?ie(L,hs[1],hs[2]):{...ie(L,1.2,Fu[2]),y:ce(L,Fu[2]).y}}function Ce(xe,L,J,te,se){let ee=J.breakage?Math.max(0,xe-J.breakage.at):1/0,le=J.breakage?.type==="car",ae=J.breakage?.type==="roof"&&ee<1300,ve=le?ee/1e3:0,He=te?.5:1,Pe=xe-(J.surge?.at??-1/0),U=(J.surge?.tier??0)/7*(1-nt(Pe,40,410)),b=Math.max(Id(J.warningAge,le?ee:-1,te),U*(te?.2:.7),ae&&!te?.86*(1-nt(ee,34,218)):0),X=te?0:Math.min(J.strain,1.3)*.031+J.jolt*.042+b*.055+U*.17+(le?Math.max(0,.25-ve)*1.35:0),$=le?Math.min(ve,.86)*He:0,he=nt(J.count,240,680),re=te?0:Math.sin(xe*.018)*.085*he,ke=xe-(J.hit?.at??-1/0),Me=te?0:(J.hit?.force??0)*(1-nt(ke,0,160)),De=J.departure?te?+(xe>=J.departure.at+J.departure.duration):nt(xe-J.departure.at,85,J.departure.duration):0,Oe=te||!U?0:U*(.26+Math.sin(Pe*.027)*.19),me=le?J.breakage.inflation*(1-nt(ee,140,600)):Oc(J.cabinFill,J.strain,J.roofOpen)+J.jolt*(.19+he*.22)+J.impulse*.56+re+b*.23+Oe;j=le&&ee<130?Math.max(j,me):Vt.damp(j,me,12,L),oe=te||ae||le||J.departure?void 0:Rd(xe,J.doorImpact),p(j,b,oe,nt(J.cabinFill,.57,1)),y.intensity=b*7;let Ee=le?nt(ee,120,880):0;e.background.copy(c).lerp(l,Ee),e.fog.color.copy(u).lerp(h,Ee),f(le?ee:-1,te),g.scale.y=1+J.extent*.085-Me*.067,g.position.set(Math.sin(xe*.102)*X-$*3.5-De*16,Math.cos(xe*.13)*X*.55+$*(4.8-2.6*$)-Me*.032,-$*4.35-Me*.16),g.rotation.set(Math.cos(xe*.11)*X*.29-$*.88,-$*.35,Math.sin(xe*.097)*X*.12+$*1.26),g.visible=De<1&&(!le||ee<1080),g.updateMatrixWorld();for(let[fe,be]of m.entries()){let de=fe===0?-1:1;be.position.z=de*$*5.7,be.position.y=$*(4.2-fe*.57),be.rotation.x=de*$*1.29}for(let[fe,{frame:be,origin:de}]of a.entries()){let ue=fe<3?-1:1;be.position.set(de+ue*$*(3+Ut(fe)*8),$*(5.5+Ut(fe+12)*9)-$*$*8,$*(Ut(fe+2)-.55)*10),be.rotation.set($*(Ut(fe+9)-.55)*2.6,$*ue*(1.8+Ut(fe+7)),$*(Ut(fe+12)-.46)*4),be.visible=!le||ee<1040+fe*55}N=Vt.damp(N,Number(J.roofOpen),7,L);let Ze=J.roofOpen&&!ae?0:Cd(ae?1:J.cabinFill,ae?1:J.strain)*(te?.55:1);if(ae){let fe=nt(ee,0,490),be=nt(ee,150,1120);_.position.set(-be*7.4*He,hs[1]+Ze+fe*2.45*He+be,-be*2.2),_.rotation.set(-.75*fe*He,(fe*.44+be*2.7)*He,fe*.21),_.visible=ee<1120}else _.position.set(-N*1.1,hs[1]+Ze+N*1.24,-N*2.64),_.rotation.set(0,0,Ze*.08-N*.22),_.visible=!J.roofReleased&&N<.985;if(v(ae?ee:-1,hs[1]+j*.72,te),F.visible=(ae||le)&&ee<(le?1670:980),F.visible){let fe=ee/1e3;Y.forEach((be,de)=>{let ue=(Ut(de+4)-.5)*(le?21.8:12.6),Le=(Ut(de+15)-.5)*(le?18.8:8.8);be.position.set(ue*(.32+fe*He),(ae?2.85+j*.62:1.22)+fe*(le?8.3+Ut(de)*6.9-5.4*fe:(5.7+Ut(de)*3.6)*He-7.8*fe)+de%4*.075,Le*fe*1.38),be.scale.set(le?.36:.14+Ut(de+3)*.16,le?.18:.055,le?.52:.28),be.rotation.set(fe*(de%4+3),fe*(de%5+3),fe*de*.7)})}D(le?ee:-1,0,te);let Ve=ae?nt(ee,0,180)*(1-nt(ee,500,1260)):0,we=1/(1+J.pile*.027+j*.11+$*.3+Ve*.13+(se?.13:0));G=Vt.damp(G,we,5,L);let Qe=Math.min(1.22,J.pile*.11)+j*.17+$*1.06+(se?.72:0);O=Vt.damp(O,Qe,5,L),n.zoom=G;let k=Ve*(te?.5:P<620?2.35:1.55),ye=O+k;n.position.y=7.7+ye,n.lookAt(.08,1.16+ye,1.18),n.updateMatrixWorld(),n.updateProjectionMatrix(),d(n,le?ee:-1)}function Ye(xe,L,J,te){x(xe,L,J,te),t.render(e,n)}return{scene:e,project:Xe,gate:Te,cabinFloor:ce,cabinInterior:ie,windowContact:Ae,prepare:Ce,draw:Ye,signalDoor:T,markDoorReach:I,get width(){return Z},get height(){return P}}}var pi=12e7,Bc=7e10,zu=1e11,zc=.075;function Ct(i){let e=Math.max(0,i-500)/110+Math.max(0,i-2200)/48.5;return Math.round(i*144/100*2**e)}function Mo(i){return Math.max(0,Ct(i)-144)}function Vd(i){let e=Ct(i)*(1-zc),t=Math.min(100,i),n=t,s=i;for(;n<s;){let o=Math.floor((n+s)/2);Ct(o)<e?n=o+1:s=o}let r=Math.max(t,n-1);return Math.abs(Ct(n)-e)<Math.abs(Ct(r)-e)?n:r}var Bu=[{name:"\u71B1\u6D77\u5E02",population:34208},{name:"\u938C\u5009\u5E02",population:172710},{name:"\u4ED9\u53F0\u5E02",population:1096704},{name:"\u4EAC\u90FD\u5E02",population:1463723},{name:"\u5927\u962A\u5E02",population:2752412},{name:"\u6A2A\u6D5C\u5E02",population:3777491},{name:"\u6771\u4EAC23\u533A",population:9733276},{name:"\u65E5\u672C",population:12e7},{name:"\u30E8\u30FC\u30ED\u30C3\u30D1",population:745084e3},{name:"\u30A2\u30B8\u30A2",population:4806898e3},{name:"\u5730\u7403",population:8161973e3,space:!0},{name:"\u592A\u967D\u7CFB\u304B\u3089\u534A\u5F8450\u5149\u5E74\u4EE5\u5185",population:1e10,space:!0,fiction:!0},{name:"\u9280\u6CB3\u7CFB\u30AA\u30EA\u30AA\u30F3\u8155\u306E\u8FD1\u508D\u5B99\u57DF",population:15e9,space:!0,fiction:!0},{name:"\u9280\u6CB3\u7CFB\u30AA\u30EA\u30AA\u30F3\u8155\u4E00\u5E2F",population:Bc,space:!0,fiction:!0},{name:"\u9280\u6CB3\u7CFB\u306E\u8907\u6570\u306E\u8155",population:zu,space:!0,fiction:!0}];function Gd(i){let e=Bu.findLastIndex(({population:t})=>i>=t);return{reached:Bu[e],next:Bu[e+1]}}var Hd=[0,1e4,1e5,1e6,1e7,1e8,1e9,1e10],ku=i=>Hd.findLastIndex(e=>i>=e),Wd=i=>Hd[i];var Cv=35,Rv=590,Jd=24,Iv=18,$d=530,Pv=Math.round($d*zc),Lv=1500,Vc=30,Kd=[.9,-.9,.565,-.56,.19,-.19],or=Vc*Kd.length,Dv=.693,Xd=["#415365","#253746","#5a6261","#71685c","#5d4950","#314b4d","#565761","#8e805c"],qd=["#d09a77","#bd856c","#a87055","#e1ad86","#c78e6c"],Yd=["#25262a","#302523","#494039","#3b302c"],cn=Vt.damp,jd=Vt.clamp,ot=i=>(i*53+17)%97/97,Nv=i=>nt(i,125,455);function kc(i){if(i===0)return 0;let e=jd((or-i)/(or-100),0,1);return Math.min($d,i+Math.round(44*e))}function Zd(i,e){return i.upper>0?Math.min(180,Math.round(e*i.upper/i.count)):0}function Fv(i){let e=new jt({color:"#fff",roughness:.9}),t={torso:new Xs(.5,.6,3,7),cheek:new on(.5,9,7),hair:new on(.5,9,6),legs:new Xt(1,1,1),arms:new Xs(.5,.95,2,6),shoes:new Xt(1,1,1),bag:new Xt(1,1,1),glassFace:new on(.5,12,8),eyes:new on(.5,6,5),mouth:new on(.5,6,5),pressedCheeks:new on(.5,10,6)},n=Object.fromEntries(Object.entries(t).map(([m,p])=>{let T=new ji(p,e,(Rv+Jd+Pv)*(["legs","arms","shoes","eyes","pressedCheeks"].includes(m)?2:1));return T.instanceMatrix.setUsage(mo),T.count=0,T.frustumCulled=!1,i.add(T),[m,T]})),s=new Ft,r=new An,o=new An,a=new mn(0,0,0,"YXZ");function c(m,p,T,y,M,R,w,C,I,x=0){let v=p.size;s.position.set(T,y-.56,M).multiplyScalar(v).applyQuaternion(r),s.position.x+=p.x,s.position.y+=p.y+.56*v,s.position.z+=p.z,s.quaternion.copy(r),x&&s.quaternion.multiply(o.setFromEuler(a.set(x,0,0))),s.scale.set(v*R,v*w,v*C),l(m,I)}function l(m,p){s.updateMatrix();let T=m.count++;m.setMatrixAt(T,s.matrix),m.setColorAt(T,p)}function u(m,p,T,y,M,R,w,C,I,x=0,v=0){let D=p.faceOnGlass,F=p.size,Y=y*F;s.position.set(D.x+T*F,D.y+Y,D.z+Y*D.slope-D.side*M),s.rotation.set(v,0,x),s.scale.set(R*F,w*F,C),l(m,I)}let h=new Je("#242a30"),f=new Je("#231a21"),d=new Je("#fff0dc"),g=new Je;function _(m,p,T){for(let y of Object.values(n))y.count=0;for(let y of m){r.setFromEuler(a.set(y.pitch??0,y.angle,y.tilt??0));let M=T?Math.sin(p*y.pace+y.phase)*y.walk:0,R=T?Math.abs(M)*.024:0,w=y.squeeze??0,C=y.atWindow??0,I=C>.4&&y.faceOnGlass,x=I?Math.atan(I.slope):0,v=.35+w*.091,D=.312+w*.052;g.copy(y.skin).lerp(d,C*.26),I?(u(n.torso,y,0,-.34,.171,v,D,.19*y.size,y.suit,0,x),u(n.cheek,y,0,-.105,.09,.108,.155,.088*y.size,g),u(n.hair,y,0,.097,.093,.253+w*.044,.147,.18*y.size,y.hair),u(n.glassFace,y,0,.018,.043,.216+C*.068,.214-C*.017,.078,g),u(n.mouth,y,0,-.041,.014,.046,.015,.012,f)):(c(n.torso,y,0,.7+R,0,v,D,.244+w*.13,y.suit),c(n.cheek,y,0,1.078+R,.014,.245+w*.06,.27-w*.021,.232-C*.045,g),c(n.hair,y,0,1.158+R,-.038,.255+w*.047,.145,.24,y.hair));for(let F of[-1,1])c(n.legs,y,F*.092,.291,M*F*.055,.114,.41,.135,y.trousers,F*M*.17),I?(u(n.arms,y,F*v*.49,-.29,.146,.096,.17,.09*y.size,y.suit,-F*.42,x),u(n.eyes,y,F*.049,.042,.011,.026,.017,.012,f),g.copy(y.skin).lerp(d,.26+C*.41),u(n.pressedCheeks,y,F*.073,-.017,.017,.065+C*.027,.032+C*.022,.023,g)):c(n.arms,y,F*(.194+w*.006),Dv+R,0,.093,.191,.095,y.suit,y.ejection?F*1.8:-F*M*.28),c(n.shoes,y,F*.092,.0505,.039+M*F*.075,.128,.101,.208,h);y.satchel&&c(n.bag,y,.098,.66+R,-.163,.242,.282,.129,y.satchel)}for(let y of Object.values(n))y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}return _}function Ov(i){let e=Math.floor(i/7),t=i%7;return{index:i,x:-2.06+t*.59+e*.37+(ot(i+19)-.5)*.34,z:1.89+e*.72+ot(i+13)*.37}}function Bv(i,e,t){let{at:n,x:s,y:r,z:o,vx:a,vz:c,spin:l}=i.fall,u=Math.max(0,(e-n)/1e3),h=Math.min(u,.77);i.x=s+a*h,i.z=o+c*h,i.y=Math.max(.185,r+1.25*h-7.3*h*h),i.tilt=(i.y===.185?1.25:h*l)*(t?.9:.55),i.pitch=h*.6}function zv(i,e,t){let{at:n,from:s,vx:r,vy:o,vz:a,spin:c}=i.blast,l=(e-n)/1e3,u=(1-Math.exp(-l*2.9))*.52+l*.24,h=i.uid%8===0?.41:1;i.x=s.x+r*u*h,i.z=s.z+a*u*h,i.y=s.y+o*u*h-.74*l,i.tilt=u*c*(t?.88:.3),i.pitch=u*c*.44,i.squeeze=0,i.atWindow=0}function kv(i,e,t){let{at:n,x:s,y:r,z:o,vx:a,vy:c,vz:l,spin:u}=i.ejection,h=Math.max(0,(e-n)/1e3),f=h*(t?.66:1);i.x=s+a*f,i.y=Math.max(.185,r+c*f-9.6*f*f),i.z=o+l*f,i.tilt=u*Math.min(h,.86)*(t?.2:1),i.pitch=Math.min(h,.54)*(t?.2:1)}function Qd(i){let e=Fv(i.scene),t=[],n=[],s=[],r=[],o=[],a=0,c,l,u=[],h=[],f=[];function d(P,N,G){let O=++a,j=new Je(Xd[O%Xd.length]);return{uid:O,x:P,y:N,z:G,suit:j,skin:new Je(qd[O%qd.length]),hair:new Je(Yd[O%Yd.length]),trousers:j.clone().lerp(new Je("#17202a"),.56),satchel:O%3===0?new Je(O%2?"#654c3e":"#30404b"):null,size:.8+ot(O)*.24,pace:6.8+ot(O+13)*3.5,phase:ot(O+29)*Math.PI*2,angle:Math.PI,walk:0}}function g(P=!1){for(let N=0;N<Cv;N++){if(t[N])continue;let G=Ov(N),O=d(P?G.x:G.x+.15+ot(a)*.18,.185,P?G.z:G.z+.26+ot(a+3)*.26);O.slot=G,t[N]=O}}function _(P,N,G){let O=Nv(G.count),j=kc(G.count),oe=Zd(G,j),ne=P-(j-oe);if(oe&&ne>=0){let le=Math.floor(ne/44),ae=ne%44,ve=(ae%11-5)/5,He=ve*(4.68-le*.41)+(ot(N.uid)-.5)*.32,Pe=(Math.floor(ae/11)-1.5)*.43+(ot(N.uid+2)-.5)*.22,U=ne>=Math.round(oe*G.fixed/G.upper),b=i.cabinInterior(He,1.77+le*.32,Pe);return{x:b.x,y:b.y+(U?.12:0)+(1-ve*ve)*le*.048,z:b.z,tilt:(ot(N.uid+21)>.45?1:-1)*(1.11+ot(N.uid+18)*.4),pitch:(ot(N.uid+15)-.5)*.31,squeeze:.85+O*.15,stable:!U}}let ge=Math.floor(P/or),Ge=P%or,Xe=Math.floor(Ge/Vc),ie=((Ge%Vc*11+Xe*7+ge*5)%Vc-14.5)*.352+(ot(N.uid)-.5)*.19,ce=Xe<2,Ae=Xe===0?1:-1,Te=Xe===0&&Math.abs(ie-.05)<.68,Ce=Te?.24*O:ce?.018*O-ge*.052:0,Ye=Kd[Xe]+Ae*Ce+(ot(N.uid+11)-.5)*.076;if(ge===0){let le=i.cabinFloor(ie,Ye),ae=ce&&O>.22?i.windowContact(ie,le.y+N.size*1.065,Ae):void 0;return{...le,grounded:!0,tilt:0,pitch:Te?-.13*O:0,squeeze:O,pane:ae?O:0,angle:ce?Ae===1?.025:Math.PI:void 0,window:ae}}let xe=(ot(N.uid+43)-.5)*.26,L=Math.min(ge,3)*.44,J=i.cabinInterior(ie+(Xe%2-.5)*.15,.415+L+xe,Ye),te=J.y+N.size*(.88+(ot(N.uid+31)-.5)*.18),se=ce&&O>.74?i.windowContact(ie,te,Ae):void 0,ee=se?.23:.74+ge*.22;return{...J,tilt:ee*O*(ot(N.uid+27)>.43?1:-1),pitch:se?0:O*(ot(N.uid+8)-.5)*(.56+ge*.2),squeeze:O,pane:se?O*.88:0,window:se,angle:se?Ae===1?.025:Math.PI:void 0}}function m(P,N){t=[],n=[],s=[],r=[],o=[],c=void 0,l=void 0,u=[],h=[],a=0,g(!0);let G=kc(P);for(let O=0;O<G;O++){let j=d(0,0,0),oe=_(O,j,N);j.x=oe.x,j.y=oe.y,j.z=oe.z,j.angle=ot(O)*Math.PI*2,n.push(j)}}function p(P,N){l=P?{gate:P,bySlot:new Map(N.map(G=>[G.slot,G]))}:void 0}function T(P){return t.filter(N=>!N.offPlatform).toSorted((N,G)=>Math.hypot(N.x-P.x,N.z-P.z)-Math.hypot(G.x-P.x,G.z-P.z)).slice(0,Iv)}function y(P,N,G){let O=N?N.map(({slot:j,x:oe,z:ne})=>{let ge=t[j];return ge.x=G.x+oe,ge.z=G.z+ne,ge.offPlatform=!1,ge}):T(P.approach);c={shove:P,group:O}}function M(P,N){u=c?.group??Array.from({length:N},()=>d(P.x,.185,P.z+1)),c=void 0;for(let[G,O]of u.entries()){let j=t.indexOf(O);j!==-1&&(t[j]=void 0),O.offPlatform=!1,O.jamGoal={x:P.x+(G%4-1.5)*.32,z:P.z+.44+Math.floor(G/4)*.3}}g()}function R(P,N,G,O){let j=Math.ceil(u.length*N),oe=u.slice(0,j),ne=u.slice(j);for(let ge of ne)ge.passingAt=O.at;h.push(...ne),u=[],P&&w(P,G,O,oe)}function w(P,N,G,O){let{approach:j,contact:oe,top:ne,at:ge}=G,Ge=ne?[]:O??(c?.shove===G?c.group:T(j));ne||(c=void 0);let Xe=kc(N.count),qe=Zd(N,Xe),ie=ne?Math.min(qe,Math.ceil(P*.25)+7,47):Math.min(Xe-qe,Ge.length);for(let Te=n.length-1;Te>=or&&n.length>Xe-ie;Te--)n[Te].flight||n.splice(Te,1);let ce=Math.min(ie,Xe-n.length);for(;n.length<Xe-ce;){let Te=d(0,0,0);Object.assign(Te,_(n.length,Te,N)),Te.angle=ot(Te.uid)*Math.PI*2,n.push(Te)}let Ae=ne?n.length:Math.max(0,n.length-qe);for(let Te=0;Te<ce;Te++){let Ce=Ge[Te]??d(j.x+(ot(Te)-.5)*2.8,.185,2.65+ot(Te+8)*2.25),Ye=t.indexOf(Ce);Ye!==-1&&(t[Ye]=void 0);let xe=Te===0,L=xe?0:(ot(Te+12)-.5)*(ne?1.55:1.2),J=xe?0:ne?(ot(Te+5)-.46)*.63:ot(Te+5)*.5,te=ne&&!xe?Te%3*.26:0,se=jd(j.x+L,-5.17,5.17),ee={x:se,y:j.y+te,z:j.z+J},le={x:se,y:oe.y+(ne?te*.48:0),z:oe.z+J*.42},ae=ne?ee:{x:Ce.x,y:Ce.y,z:Ce.z};Ce.flight={from:ae,ready:ee,into:le,top:ne,at:ge+Math.min(280,Te*(ne?8:10))},n.splice(Ae++,0,Ce)}g()}function C(P,N,G){if(!P)return;let O=Math.min(Jd,Math.max(1,Math.ceil(P*.32)),n.length);r=n.splice(n.length-O,O).map((oe,ne)=>(oe.atWindow=0,oe.faceOnGlass=void 0,oe.fall={at:G,x:oe.x,y:oe.y,z:oe.z,vx:(ot(ne+47)-.47)*3.2,vz:1.9+ot(ne+8)*2.3,spin:(ot(ne+12)-.5)*11},oe));let j=kc(N.count);for(n.length=Math.min(n.length,j);n.length<j;){let oe=d(0,0,0);Object.assign(oe,_(n.length,oe,N)),n.push(oe)}}function I(P){let N=Math.round(n.length*zc);o=n.splice(n.length-N,N);for(let[G,O]of o.entries()){let j=i.cabinInterior((ot(G*7+11)-.5)*6.2,2.25,.16);Object.assign(O,j),O.ejection={at:P+G*5,...j,vx:(ot(G*11+29)-.5)*8.6,vy:6.6+ot(G*13+50)*6.8,vz:1.55+ot(G*17+7)*4.2,spin:(ot(G*19+12)-.5)*11},O.flight=void 0,O.walk=0,O.squeeze=0,O.atWindow=0,O.faceOnGlass=void 0}}function x(P){s=[...t.filter(N=>!N.offPlatform),...n,...r,...o,...u,...h],c=void 0,r=[],o=[],t=[],n=[],l=void 0,u=[],h=[];for(let[N,G]of s.entries()){let O=ot(N*23+7)*Math.PI*2,j=3.8+ot(N*11+8)*10.9;G.blast={at:P,from:{x:G.x,y:G.y,z:G.z},vx:Math.cos(O)*j,vz:Math.sin(O)*j,vy:3.9+ot(N*19+5)*8.3,spin:(ot(N*13+20)-.5)*17.8},G.ejection=void 0,G.walk=0}}function v(P){if(P.atWindow>.4&&P.faceOnGlass){let{x:G,y:O,z:j}=P.faceOnGlass;return i.project(G,O,j)}let N=Math.abs(Math.sin(P.tilt??0));return i.project(P.x,P.y+(1.21-N*.44)*P.size,P.z)}function D(P,N,G){let O=P==="blast"?s:P==="waiting"||P==="god"?t:n,j,oe=1/0,ne=i.width*(N%2?.76:.24),ge=i.height*(P==="waiting"||P==="god"?.55:.35);for(let Ge=0;Ge<O.length;Ge++){let Xe=O[Ge];if(G.has(Xe)||Xe.offPlatform||P==="piled"&&Ge<or)continue;let qe=v(Xe);if(qe.x<12||qe.x>i.width-12||qe.y<75||qe.y>i.height-50)continue;let ie=Math.hypot(qe.x-ne,qe.y-ge)+ot(Xe.uid+N*7)*62-Xe.z*6;ie<oe&&(j=Xe,oe=ie)}return j??O.find(Ge=>!G.has(Ge)&&!Ge.offPlatform)}function F(P,N,G,O){let j=c&&!c.shove.top?c.group.indexOf(P):-1;if(j>=0){let{approach:Ge,at:Xe}=c.shove,qe=nt(N*1e3-Xe,4,Jn);P.x=cn(P.x,Ge.x+(ot(j+8)-.5)*.9,6+qe*24,G),P.z=cn(P.z,Ge.z+j*.075,6+qe*24,G),P.walk=1,P.offPlatform=!1;return}let oe=l?.bySlot.get(P.slot.index);if(P.offPlatform=!!(l&&!oe),l){if(!oe)return;P.x=l.gate.x+oe.x,P.z=l.gate.z+oe.z,P.y=.185,P.angle=Math.PI/2,P.walk=1;return}let ne=P.slot.x+Math.sin(N*.92+P.phase)*.075*O,ge=P.slot.z+Math.sin(N*.67+P.phase)*.06*O;P.walk=Math.min(1,Math.hypot(ne-P.x,ge-P.z)*1.8),P.x=cn(P.x,ne,2.3+P.size,G),P.z=cn(P.z,ge,2.3+P.size,G),P.y=.185,P.angle=Math.PI+Math.sin(N*.55+P.phase)*.23*O}function Y(P,N,G,O,j,oe,ne){let ge=_(N,P,G),Ge=ge.grounded||ge.stable?0:Math.min(1.4,G.strain+.24)*ne*(1-(ge.pane??0)*.54),Xe=Math.sin(j*(2+P.pace*.32)+P.phase),qe=(G.roofOpen?.18:.093)*Ge,ie=O-(G.lockedAt??-1/0),ce=!ge.grounded&&ge.stable&&ne?.19*Math.sin(Math.PI*nt(ie,0,220)):0;ge.y+=Xe*qe-ce;let Ae=O-(G.repackedAt??-1/0),Te=Ae<0?0:1-nt(Ae,0,460),Ce=G.repacking||Te;Ce&&ne&&ge.grounded&&(ge.z-=Math.max(0,ge.z)*.28*Ce),P.tilt=ge.grounded?0:cn(P.tilt??0,ge.tilt+Xe*.27*Ge,8,oe),P.pitch=cn(P.pitch??0,ge.pitch,8,oe);let Ye=P.flight;if(P.squeeze=cn(P.squeeze??0,ge.squeeze??0,10,oe),P.atWindow=cn(P.atWindow??0,Ye?0:ge.pane??0,8,oe),P.faceOnGlass=Ye?void 0:ge.window,!Ye&&ge.angle!==void 0&&(P.angle=cn(P.angle,ge.angle,9,oe)),G.departure){P.x=ge.x,P.y=ge.y,P.z=ge.z,P.walk=0;return}if(!Ye){P.x=cn(P.x,ge.x+Xe*.117*Ge,6,oe),P.y=ge.grounded?ge.y:cn(P.y,ge.y,6,oe),P.z=cn(P.z,ge.z,6,oe),P.walk=ge.grounded?0:.055;return}let xe=O-Ye.at,L=Fc(xe,Ye.top),J=nt(xe,xo,Ye.top?565:505),te=di(Ye.from,Ye.ready,nt(xe,0,115)),se=di(te,Ye.into,L),ee=di(se,ge,J);P.x=ee.x,P.y=ee.y,P.z=ee.z,!Ye.top&&xe>42&&(P.tilt+=Math.sin(Math.PI*L)*.19*ne),P.walk=(1-L)*.74*ne,J===1&&(P.flight=void 0)}function Z(P,N,G,O){let j=O?0:1,oe=P/1e3;for(let ne of t)F(ne,oe,N,j);n.forEach((ne,ge)=>Y(ne,ge,G,P,oe,N,j));for(let ne of s)zv(ne,P,j);o=o.filter(ne=>P-ne.ejection.at<Lv);for(let ne of o)kv(ne,P,O);r=r.filter(ne=>P-ne.fall.at<1210);for(let ne of r)Bv(ne,P,j);for(let ne of u)ne.x=cn(ne.x,ne.jamGoal.x,16,N),ne.z=cn(ne.z,ne.jamGoal.z,16,N),ne.angle=Math.PI,ne.walk=.12*j;h=h.filter(ne=>P-ne.passingAt<820);for(let ne of h)ne.angle=Math.PI/2,ne.x+=N*3.4,ne.z+=N*.44,ne.walk=1;f.length=0,f.push(...t.filter(ne=>!ne.offPlatform),...n,...s,...r,...o.filter(ne=>P>=ne.ejection.at),...u,...h),e(f,oe,j)}return{reset:m,frame:Z,guide:p,prime:y,board:w,blockDoor:M,releaseDoor:R,spill:C,ejectThroughRoof:I,disperse:x,speaker:D,headPoint:v}}var ep="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAAeQAAOXgABwkLDREUFhgaHiAiJCYrLS8xMzc5Oz1BREZISk5QUlRWW11fYWNnaWttcnR2eHp+gIKEhouNj5GTl5mbnaKkpqiqrrCytLa7vb/Bw8fJy83S1NbY2t7g4uTm6+3v8fP3+fv9AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQC1AAAAAAAADl41w50oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NUxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxGsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQDAPF2GEvAPALePG4G2fgoGw7IBwD/wMRgELQB1hQDf+HugKAMBgjhf//NUxJQAAANIAAAAAFAwiA//wMGgcEIGAwoAA1wFgIGJ/9n8ApDAYcGYGfyOBrMfgYcAAGKw2CIJf//ggD4GQQ2Bg8Hg2sAEIAMOA4QBEAw/L///8ExCBjkKgZNEYAAuAxkDANKDADD4VAwMBhYBnBAAYP////+J//NUxJQAAANIAUAAAOgbEANBAaYggNAvDgGgTwzBcRNx3mH//////+zKNCqZDgGgbEEKiRofNSfVAArpyRQ6nKRgFhrGlA1on1ImDUCsalJjFIwMKClqM2qMmTWzmRFDxEFqPJlclTVRVGNJYWWTR5j45gt503SU//NUxP8v1CGkEZKoAGJ4TuRd2ZyIkTHQZWUVhWhIGnOFAZ8RuOMvuugZj+J1GEbXJwwJwXIRUZsoltqDIOeABooAVOYGzpom4nsWwLXBOYGyFcKgeK5Npkuhb/+T5uaIf/kQJ8qHev7v6P/WzrUROZmkQ4mFPUcr//NUxKon4v48BYWIAITzvOcuFmV1OU9qnzsW7WOeHfy7r+/+GPcIl8bbeUQyzNhcsciVWM7tf89cmLEoetn7xv2uRMCkciGcaOrWtZVMMqR/JXTNYYAX8ZYs9b7A2uS6WXrdDfww1ytchiMSZIiZL3qxG/o8NJYv//NUxHUrGrY8I8XAAWDJZgQqHDA45YMw1pSFF13Im40Yn7k595/43ZtRCOZ2Xvya59jv2NQ5eww5dzMjyfda9r+AINYKAb0tl+ABOD/+b5PtYBQQLVV3Sfb7RrnATUaUTSEJ+ujX0sC6AgJJax/cFZqJkBcnbKMD//NUxDMjmqZuVlpe3GKBIxc57/6zVWxBRCCAQNOj0EMrP/U/KficOBxXVToeRH026Y/+//AzHczcRieHUZAsBSlhRYBmhyXWEIbn8s6fwzxocja7wzPHbt5fGZ9zRr1xeJVTW/kDHj01F21tlvUhyj/xnRIK5EYI//NUxA8aGoKmVknHjjACA/xAOKPgq34k6NHVKRhViBg+eLl5bd3DN/2EIsTbVX1s2Zkn97/rMG4LxsCQluLReSMb1VzNB8mWFhRF6f/R2RXFRo4fHHZzlECHkYi6zXkhZgr5///zapu6mZd4na2TgDLG400RHx1H//NUxBEaaVb3Ht5MXrH2TBowwChSQGGydepEklwyilLPiBA72UsoZbhBqp5FdqZvpDmOWNq/YpsdRiUwtwIS9Sl7gQzZ6dIO6KyAt4JLogjbfvv/7e3ack8UZ+uW/+p5IRRx59tFjviZ6XWcHw/S1hgPDQtdjh4u//NUxBIbiOazEO70UExOFkw2El2oeMkejFwZZzc3YELSe+LHZ1QCKAwSMiQTQZ8wFCRUYZQthFSQQknbcw2Nj+VupdUWOQcJhEvqMMNFEMwIYb/KGmy1rc060+xi1Cc+WIDlGWP4P3E0KojBBVoGOt6qoNp83Lut//NUxA4amZ6dbsINRpZeGY3ZxKpwWiNQdyuIMrNvX+1U3XN//oUUY3veLZFVbeer7InBi/EgNSk4OT+hZPxSeu3wOvrlh4WWfvj1bt6bwSMcaeAyrxpmgKHAB6K2DgKeOAsFXf/rrvnTVYRBsUD9V9SsQFDpxTHk//NUxA4YsYqVTsJQ6gKpF/VKkrEAzlVqW7PtxTBqb9YZAmo7BEKsjJILEzVSSAMAI9lcHQh9ZFTa4Ulfi/68lGOijjWGmkjmGHNK1JoMjDUOlnuiihx4FHf//8q7ZnVuHmUJGXADVepD62BglHZTyJD5Xi+okYDD//NUxBYXqdZcHuJG7IDgLFoxQwy3VrasdJaqui8kMYRkuOk88/i0rDnTB0+kmFVCE+jQkTp8hXD7kczYSpGTIKqSxr5NP/93LKZRf6xUxgwpzLVq7kIyBNtgAN1IPFKnfnLleZjhmtmyWF21RWFBhUCAEHUavVSG//NUxCIgAeqQXgZeDSvV89PeMnIrytIjen1Xil4DIwKiu/Afv37O3s5/nWzxMZx29+o2Aet2dgmB0H4XhTApAAsAVkPL4XgfZxos5g01IyJyKuEIY25bpfDykOzw51HHvt/eBN6axEqZEfsAI0D/wD3GUOQHz9fe//NUxA0aEb6llBYSOFTLJNQnisy/dLWHHlbYjLrsVlMENbk/MfZCdJ/WxGgDj6COLLnhG/9VkAw4GzLMZJqCRFdpye4wjDwrQqA6DAgTHgPEoiJRMWRIUaBazz1Pih5u8mmxofUSarrqEAAGpQnaB7ND8j1uGLhg//NUxA8Wwaq2NpPQ6jakh8hVB6NH6hIoGm7x81sGMSTX9lyFSM15r4sHhEtKygbF81e3//arT2VePPqKqpaP83klCxxbvBQKINvHC5INF9vHNu//b2Ew6qoQphfoylPwPWZLEjRUkySIjoXG/qEiFjbk1sth543j//NUxB8XAW7KPoPG7jVqE7af/e5di3uevBy2FvPNzRKnIBJGUvnp6N/0QorWUauewOQhaYupNh2lbPhs2QT41qrhfGtnDd4bMAUgAGFaB7oJhqkYZmdVODVBpE1XRYMmB2T7awMpVZrv1bgKh9//WIYmUb/xKDNz//NUxC4XYW6lhovQ6sJh3KpXUtbJm2lMZMxfTzoeeE8c0VPhQ1FKwtuq+Cp8dOnrO96Fn0CCLIcyGgNcmjFGbXY0/A9D0A08z5D8FDrw5FU2D2R2/1LNoWuBaFf2C0Il9/8xRdTJcfh6LWrKAPC4Jx4cej/10c9T//NUxDsXYZLBtlPUeojlXdaLtZpMBBVjjPKkrRD+i1+jqQhSDBNRZNQjJFhcUCaaJWbkUtT8D6zgdVCb3ixgjqWxppYC8x7DXw+omfcDADHi1dWp3fHjDkmY1D2hy1e8Sel7xdOhxiwS4QBkm1BIJnVDNuLJ/6xz//NUxEgWmVq9topQqlwHEjyITY/Sp9x5iVzZY4CrgrUMox6yJFTfgfcyLBBbzN/DHyCBbp7vfKQR++U8CkASwymzgqrVTVvh9YyJtHZgJUNmNrBT5JVCGMZDGcK/+idDCBrwkzBb/sKgisJESlCnJt8DPdvJDFsH//NUxFgWSZq+XgPGGk6qDBMTdmly0D/2gkCBcqma0FwjZOo4zxb/9RRpvs3uZ7DWjckaHucYefnxf9mtVZOX4a/swwpmW5kX9XIMjZQ1/v/5f6fChcTluvQ55zpp4hA4znTzADEIBhQc9B+2+6oc4jBzuN+Qo9GE//NUxGkXkoaiVnmGroQhXDJH3a7BDjR2Hcf3ZxxvVquGbnjUSJefGr6ceQW7zuNVP6p57zMSyUtRLu8a6IdIh1QNPUtyBxkSkSQGPeS2LcIg6WBqS7QaETzqj2HcjYEEPx1Vzdul1F2XmJSs9Nav4CayzCLLGXGb//NUxHUWqTZYTVgwAD4XxDnCHIstR0WeO8WMAc4FkAWMBaa2RssnzzoAYUhsgNQhsY1/pEEaTBOMH/D52FJCMSf1UV5gaGiaZwoIiA4coIIFwgVf8ijJuhMzcXGLnEAB5EuE+GIs8P4HpV/o1TeMmpk3+HxhccBB//NUxIUpuyIgBZiYAAdrk4cTIELgPEpV//t/ofmqnsXzc3LB00oV1gr//+QUCVQamg/mDcTAYk52MglyMKMdmd/GXo+Y2Z/H1Pv0hbzTGfiEn37PAazTYjoZXkzhveNQKSKhvUcd/pTmmdaoY3ag3jTyMhh0MjAM//NUxEkoqr5cFcV4AQEMG6P8AcD9FmAWAYg7wb4/1Al2Au5Y3yILwpKqFCwVY5AK4SsBcAAB4HITROk7jIYoGFnvSA8cH7PeBhOKx02KiIrIlIGryRM7pf3vjUOPvFNPCK/Ujv14fQBbbHJI0Q4B/xdRFgmOZBou//NUxBEa6p6uXivPS6u2LISxquhmiqLW3jHxuiVUROIYPsiyMHClGuPiNT/3hQ4jgc7mXc/3Z5pjq/8wIAWlxoFAQElygkGsc9dzvqjnGFEun/XNd1MnOikzqO9nPa0f6+TSrCLtT9IMyqq5WG2YAvA//e9WAysk//NUxBAaEZ6zHtPOnOu5DAz5UoVEgouno6tOaBbCwPnrxWU1I8zjXp73ntHvvGKazfWb3Y37tSIQwGgsnGhiiF6jhYDrd+8f80bo4jhOMNb/1nHFEeSJgy1XwddDvzP2Tf1aUIuqC+tkhlhgMW4H/86oEYsnpunu//NUxBIYsOqrFuaSTBiE4iRIBgUGEzBTjVpRIPTfeqrPqw3qBYbRz+a9A6KpMKiougpIugFB0/H5frrLNoygHAYbrn1SAKgwCekFYRSIjYlX/cCrPqeW4lU9H/7lPiCboC7AP/+Uw4M2Janz6siBlQlVDljjHUqV//NUxBoXoZKdjsJG8i+jxyruC3Ynr5yFTL8hECf/8oCsn2pBYbbhUlg0ZRzy4Sy31NCCQOAAS2SyFMrdfKCQFAFkP36XV2TQ13/7M+acfWw2upAzWQIwMe45YtyIclXWbkzMwWFDUuyxQ42IYnjwxNwEaAWgLw8M//NUxCYXgUaVpsvMmtvmC63n+Cwpxwr/Ksj/Z/8olCkZT+qBi4f1WzFmARI0zKgweLAqxFpQ0BAE2r//gVrv/6F1OcZrFCOnsT13YCrMrRlKv6hvrHyQ4JGuDrzMIsAnhvOpk2XzAK2Nr/SC8fOkKZf+8kkAc/3L//NUxDMXWYq6VgPWHpz+EiTfL/dSpyErVtnER3M/3MPa5M4EyAV+oUFGvIqe5tP//2jW3pe+VTUQM1pRcgHMqUZEEx6O7Tyq08IcIr2GsN86qtDOVhuENnAbrEg76xPJLWopCOAf0J2sjBFvolr9CqvTWp3RUYhc//NUxEAWST6ZrgZiGvGWDkNRAJqP+UIqB8mIXWIoa13/8UoxUneqCAENaOZIByGArAw8q39LMdZgXxUJLpuXzeCxUuXXWJOPPGEJsCRjlPbuNYpafPCmDAKTprczHsOV/MEfoLpbuzIoqqOHzM3vyJ5wo/548HAU//NUxFEXYUKaTi5aPgMSOE0ZFH//0qqC2PoEAUoA0AD//VVwiJkHtUvGsz1wlKGlnHh2NSmXPo36h7MKJxILsKxsnjbLZAmPjColPCg69gmaRSnElWaj98SzXPux9UlhXLaP5FfyWEZ4o0C0EFP9JI6Ao4GwzA0R//NUxF4XOZp+LspHCID804A6jo3AMchJjWMpXBDAbxYr98Ss8ml0w9eJOyqd2k06zQsSNURquyzuNbvf+QqrFOyemct0SlkR8c4a0olTYuo+zYWKDFi/yy//z/5ZCrvm8hEggAgh0m+KNkhUKkA/8BTq4Q1onZ5n//NUxGwXGj6BdpvGXWKZAv76DFHnVdZbWk1lX1RAYVZMz3nq9/UkpH5RyJYokLnqJjtdmNp0l9wvo/2ZtZxJiVSi/0+2jMq/dEOcSEB9DRwsO/8q2RMkhRAyOgDAq2J7gD/37W2WnCYBxJPbpKRPQFERV4HhsTxe//NUxHoW8jqJdnjFLgWY7c9H4HYHKwYGyWOiI8Qo0KBlW+3VYMKvrrZqrQobf8VtS/Ms6d6j7+wt1FMZzvC//+Hn2bI3mQCXBr/GwjQAwD+agAf+Uhf5K0hYjTySyOrWdUyvcSdprJkAINAKLhgW4cndNgspqqGi//NUxIkXQhqGPspG5REqve6zGaXAkLIbyRC1i/EIk9/+/joDFt/7gAAUEQyAAQ6NdlOx7EBMmIAgn/FhPBI4ahAA6AqOB+9ZzCywLrQkyCXQ9Do6OPMfDrzDabC22AyjISdAZWR+JqSkAEAUoOPVPhvn1q3lL+Nu//NUxJcXsZ6GNtLFCJ9ahp8xt/NniHuPxdoBAyJv13wXz+c1x/JJQTYR9Lb2nNMSVmwgJCcuZejZqObc///7aajv607LI2ACxA1///vhUetQSCIBe4J10AwBjAaMeGRqAcTG69JRWKoCQJRwZsChqdjLhPo15krt//NUxKMgWgZ8ftPS0BPPPOXHCd2xlUdUM9t1g5JiNDQmWSSJwBwKF3CoMyM6xOtLs/8q01ea+ymNsXVXKhFUD9J0+paee+urXWYs/WXTrlHSWw8ehLnv//+dCVSjQVhVICwHQPWVPCw4CiNM9UGJHIxq5QDgg5Kh//NUxIwc8Zp1VlbYMNEppktIEIzVwqMqAg7A1KNySLQyn8Hpxl+4ZAhj+SiEv2cs5a0XcmspBs8R/4u255ZVwCPIvwR/5mDv//jjx8g/3cEXM/gEcag/VfsNq3m9IG6PLtdyYZIY/OfeabMys5RROSCoHTvTXafR//NUxIMXeaJkBB4MD1Vw0N1BHLmJu8+hdRrCR8EvUgEjSGC3Wnu+zFCks3ATP4MXI8alDUIW4kvGJ0P6GuaoJfGSmvHWql46Jy2JYhj+O54bFe75MPiUclpmbLIkI8TLy8mLJyPWIalaUvPXRCKbDFT4vDWHg3Uk//NUxJArQnpkzNMHcHMYWKPO3y9ZllilVaM1UNWWxWCgmseRMznieoxtRAOVkcbbdwH/r/gEqksd3jnitk0LytMWVHv0iojGCbB5nXjjvusFnzAB1VpJK8DcAiiL2pIyIu8GLFYEphmGWHKZF8kcWGu7DMVvp+Z///NUxE4lwwamXspFp6y/bry3uu1Yjqzq5ZqzLNLOD6TMaDYyqHAmgq114QKLguPkLBTMZg+GT/3al+hrKRL2TWv8tf///nLPOpLECA1QpmAJ1NcQTiOgMpYQC7R/7hXljKwYTbexYzzgAYkLOuOk9NWGxtcus6rx//NUxCIeOuqVntYKmgHRjUtYbxX2DRvLh+X1EMYF/f/Uf1itrnMWBstqX+E2+E29AsVZmQTBUJSybsaYxnWRJrb29xtkTSQTdWdWQz7rOX////KdWcqHMZWONccEwZ2///kF0fACW5mU4OB+t6kqqSMkn//rswCw//NUxBQb+v6pvsCNd+Tb5qfKoRIVvDuOaS8ax5uYSdMAovr63tiFpUeOsOPFlP47w9Wmi/9U+wr4J0MWoRCxBAjkRisGcg4EQgCAPf/5pasyXKxuv//////9T6749c2yJduJNRJpfJYUIADozEA//yiLbmpLuNP2//NUxA8XwZ6FdtMQkuGemBUHDMPmnMCVEAKEydYxDEPQGT49YMwRASeR2zDIAMtpKqOE8xMbd+tf8N/+uqrJNKvDNZKKl/5LFC2UerO5V4SBo9UHW////pFhE8sSclg0wyqzUfbsBEU4zkTdjkOtFGigw4cQvXra//NUxBsXoWpcHtvGsG1rLgaihVK8cRMALD0fQsqs4E+XMyZlpnUCMVuWLwomccUindcq84kLO3/OidnVqxzBzAQkDINhkFQF9///+///7HaqBbkkAAw2sg5LzjdiUS1ItMOR6lkTZQtSJz80ZwMMQz+IrR7aZOkg//NUxCcY0aaUvgYSFs9zkj3o3sJk6NAgxHJjJ0jq/BAgQCgfIDo+KConIGFwHA2sqCYn8yAMKitGAcN7120BcNvE4Jh//k5BZ+p222gDn/li/wm021BSv6zE1JzJAb6/YUPAnR0JyveNDCzJLncp+1kobA1qn+nl//NUxC4i4b6MHsvZMaUDy3OIIM8D0jpO1kHAx0+qqcg68xP9HYBqCWw8c10NwvCfV5pHkPwWQ/CAk6IW+UIs5IlAT9DFWebYQsnZyv1eepXgfXjAUJxiSHmWn27pEZ+EdPJ48HYwbByF7aoMmWgD0ANYXZNVEJOC//NUxA0aSa6cHm4Sfa0i5dmHoI5R6exuPoWcT6zzwhhhjrd5yJt4ptIv46bB1I0vaV92dzE9v8Ld74z06GlfbZGRepJagXTeyvCoCmBQr1GJuvNY3lB4eeK3so1nqAa7qyV/taHxy/rNVQaYJSNOAP//zVlCp28h//NUxA4Xqkq6FsJEt1uSNBWvIZzddxw6rpQKDZmrgQJ5/yMSrbBhGSs5MgOwNRobFT/CCkM6zsn/ZKIxTOcUQ8t21ZSuzEGHJoz/Z7E73REeZttlBzhmhpAh+2zv4t6CUZqfgf77eRoimBOCvgLyshPCYEkElU0q//NUxBoXEVq1lnsGkk5Mq1oknKKc1h7ttVM9YxN0gsQ9vchDp0LFX//UNVJmMgoUgiJRxsYDUyEgMoAsXc9oaHv+VOtwVZR+v5m0XMHiBGogB0ADWYxGDoYIftxTGVNAVXslYahyMcB14hLaR3oJkE9jTS4wK03K//NUxCgWYWJwNg5MGXampknIotRoBUk5STycSPCW2Wp8bXn/tVzJrEqkoKuTkot8UWT5QUFhfCfiL5jLF/vKGksKWAD/tgtiMiIsQsFo3wxHxS05BhIY7/zt5Fj0ngszChbIxwoagjsj+9osfPpSuZJr4fyKwfjY//NUxDkiopqIXnsHjnQnzcVCvXllbYKdPb++wspSlk5PO1dX6TrG63l3DhBJhXP1cBYJaQ+PFhgek9IsUCQVxKJovA4V41qWOUMqH6k/YJluM4lhF4cMJOxi+vLN4IoMP/48FyLkwlhI0JD+qsMDIQgj8HcLbIHK//NUxBkdWcZ8CtYSvQz9aqz8IHPfx/pH3cGtv37Mkk+tthcfe6ta19Z44Hx+UuBA1yTkrQ6cNOiyE1nW58tVsgTfwCw+KyrpcyEW4yvBSBEDpKKnHZQFD4esucoV7WJFS+DAmTgK22bh9QoQJpCxQNocMcZQvgnD//NUxA4WkZamLgYaHmuQEVNvLzSW4e7eTwsM3+271MdR2IbrDuhjOYaxnbOpcfWxdEjrCoLyI2sq1DUUNITvlfUvr61zIUALDldAIxy////21hcq8eJGigZVFkIrdaP4cD/+4QR5/SAA/mehi6XOz/bY00HttJ6K//NUxB4XcfbGVsKG+ueft9RNzA14HQpXQLkPtAuG1bi7lS/Ffo3HvOLakCM4xL7jtJqslvZGk8n/h6ksDq4I1s///+ssXWGiwEEpla02AqIgE/gJtBNf+oooqHKavCTbOVRYr22sHgYtf3Xbk9vaFkTq95BdW4Nz//NUxCsXYVqxtgYQHnyH9FqpYlKcPGQgPQiWyC/cY3sKrBAlNiKOv67hIge9xVbGmUf9bV7g5XX1+28YKETpdQIBAFAH/8y4vPghH6Hazou2rS73ofGsAQlpgCRazyqe7LJ7M8u360hdtaz04uen1py5AdiTFZCC//NUxDgWeZKJdMMKvWA0XScuXLr1q7apVJrstCUfL3KEhYOlL/yh1+RRWKX+TAzHUdZywpaz1ILBY642eI9nTYchC5fphUNCOzhGSURKJ0ZyfXWyy4ZXyVrlmrrc1ntpGY8STEJh2uVQImgJK4tWwLrT2sGWUFfU//NUxEkWqU48AMMMuUGAwqpioKaSKYwv+Xgy3DnX1UPz9PlS0KLYBPDLYDHKoYts4ygk2XmJH8yfUWQUAcFjNYga9y6aVGoZEf8VY5LSaCl0zq/Y/ov67f6+9Ifs/df3Y1WBwEa/z940zucEbiVPw0BP0eS+bZkI//NUxFkQkQIgohhHCnn+ijQHouo2tpmzikFXwFjavvOrM4kis7HJM8YIkjI3sTSoQ5phpJHAkLpqRlknfirP8uTuo3LV1um2eKCWbmChe3859Mk4PDuyEA9W5aKDvxXqEHo+////9frb+tUd/7/tMzMzM4y+4vL0//NUxIEc0aosrH4ZZEYk+KLmKjWVYRDfqJS/101nuWVOz2Pt29OHkhL0GiiyEJqPSA9N0a+HQiNoDREsIKBHB2+ortW7nG2fu0vgtSxdmCgRcQxyQGGLOztKLjJI++uJoPLiEQE69GZSEnJP//GE3YVKFpodLPpF//NUxHgaOa5Y+GZZZWRlDuIyA6O40/GvXInrtwTvI1NnI9ZbLSUe3ROxYT0X04mWqNacdqWMFSjAVCElHIv31ubZOIpVBydErfu//+7/+j/+n//poAAclnZ8bYgoCR/GgYUFExqQUYMzHV9gzKR0vVdjX+Fo0JCQ//NUxHoVgZpADkvRYA2UFPl+/KTXYBcd+CoYEQ7/+d1B3g1yP/I8l+V3ZLld2/68jVllhl3MjVgoYEDR0ssKeLypo0trzf2d//////uUacBllHxcOzvF5snGlFFw7PRpRR8Xjs7FOGXesVFsWF2RCKiweqF//1Mx//NUxI8R6Uot5hmHYFFG4sK//+Ki3F/61QBQKBAAAAABgKBQABgOwx4ard6i8Bw2N0IAysmn3QYDTlwMWNAUL/QaGIA9wZsDMEv6acDFAA9whCsOD9NN003GMD4BAAPuOYLg+zJ33gFCw1WVg+ANWCPBb7Nt9C7c//NUxLIUkZV4AUMwAIYVBH5eLgZbFLuZ73e7/dTOpn5fPitBZBEBwHTc8X00f//69Pf8vm5OMZmiCKBgy1IOh+zbe//tt//oGiQGMPe5tY8gITJMLwvacUHguQvUOgoaCCkYWgycpBuYBAchoZmoiY9gOayMGa4j//NUxMooI+4GX5SgA8qxswVIdw2GDECWB/lebvzmUI7hrDuvSiSg+zT2GGbhYjEB4DQSxOW2+ca3eiM3bg9YRslFR1JzuN+Yy5SVY5XjkJzgmednPWeF7HsUkkCPnh1/GAJjl41oayYhb1c1r7n6fCVybncu82mI//NUxJQr2k5IAZ3YAKw//OZ8t8/v73v///t6ufzv///9afnV/R///QoA6AggH5TUPFRADhB1GcAAfNVTDoBhHFlU8aLvGmERaRjYXCDQ0A0gQL6M2LAiDlgwsxDDIlJIwZBNEQlGJPvqRGJXtTgzLtGLpgjR4kN///NUxE8iWf5sV9t4ACxJo7+V7aJFiPYUStMV35dSMd3bXhks/8aJVWRGqTOP9w2PeNfP//////3V52u0/jwo5kPlP///6E3VICxgP5lShcYM1LR4DUqQDNNNOoTNQdhzCSUgNRGAiAkzZWWq3AgHSvlamRcYwkaI//NUxDAhyu5wrtpLMACUJkaJxgIEWZSDvPizJusWqgOMkCesKqtwr7O9uthPZ1kqlbBeJyhQ2oHCjaR9Cbkk10lZtLycipEDDKk3X+ymZndhMhqom6//////oSi6XUlxhCpZdSqBCOMp2SXfgZ+BML1LzR0Tg/TF//NUxBMY2Y6yXlMGPtEkQkdiUuEpd7MTTLstLl1lz0+ytGrYU16msDAgJjVYw7X1I/sDOAlk9UTr1VZm/okCYIiweAw58rEQ54bBVo6dhGxUEzh9D6m1kUyySoKy1RUsuh1YYCTn5iPKL2uNgLbPHFJXGI212kj0//NUxBoWuZY4CVlAAP8uztqlxhkJRwOiIIYQiEPoq1xgNhppSqKmq1itT6ozNMpNNFqrbWqrkvDM16xEitRayHJ2VLNW7kZ0SuBr6egi/82l3Y7/q7CAFvQcv/gSHCbSrnwv4+BeAQkeITd+DvJdx6AngjycSX0S//NUxCohcxYwAZhoAPrOEoJIHKAl5JDAfjnHGS5cHASgJ+CFl4G2C1k3+bpqTMzcoImp4KmJkVJ/9A0UzoNMC0kyXQdBnMv/zRA3TfppuXGLRhzGtzAwY6O///2//5vNNOgXy7v///5S//7Wa2HHgZx4PUdd2zFE//NUxA8aCoZwAcZAAEgHYsNcXYeJirS6zzxpUh2C8P7ECjCxU6B1WRSC4uKclK//+ku6U7///83cS983Ff///FFnlsHg8YKAsEMPxcOw/ESRe+/SJe5hYqoThBovLiB2/6trCkpIVSEYMA4PP/SXxkCjCweDKS2v//NUxBEXSiaNlEBLZPpdLSrvJTi6nouBU8PQng+T4rl3IwrYn/yIaIKOJWVv+jFUhHXX/9ksAoDCwwXOcQYaFjS1NDwgAp0PgIkKpLgP/3SwEJja0sYBLwiqn8b/1ONpuj/7FEtgQPzg+ZOhmcABI/QixABQa1fM//NUxB4X0Ta6PuMGTjad9YE2zEE6qZnp1tEQnOnEFOLKrDrL7SEBSTOIIAARGh8VCa/+3+p6VgqyeEohGiIkWU9LyENHf/9zEgqGr4K6qhsBZgLAHKxMgc2ZimZq8CQ1qZf+4Fg3DTlNdh2nUPWNb5+7rcwRYlKl//NUxCkWYVqOLJcSNBA1BAXwLhOJQ1K1wEJo0RkoJlYZtQYrffXnDUnIXTtBFowbt0Fomja33Dw4fgN//or1NOIxpzfAbJlwJEBeDuRxlahAOjk0VQiCpl6uKT3oXPYTW/u9a77AKBShhigKCmqySt1QW61KUrVY//NUxDoX0fKxvosKWkg6K5nlL6GiRzKVDG+UrdlzKHSiIatTMNA0px2d/Ut0SulcFYVqJqtXj0AkgQMOvc/cQQgeqWNyAoCCBs58kFgaQuNGGVhgdD0NbweJHF/aC9WgBnLu2Mptrbgu7OZQ2tNiUWl31rIUlrfN//NUxEUW+Q5QEObMX/jtbbrUf2O1m1lfvnagFErbsXvf+V+pGROSf/62MzJi1OV7aCBrFnqaQ4bhkEBWezzp1CqvwyEMf/U6QAQgxGWAwTtyAQGCNZheKPco5DQVp1n4Lgdoh6HC2C4Iy8ejAyMbmwKiGhjIpDor//NUxFQXgaKYWMJen3P8uc9nkF/cPfr/3qhGGJMNoaX0pixMBV19524z4eDjSfcq7sxU37VmPzXtazLNb1ZTcxCjSKIcazBe0WwjZ5sFmYfABQp/qCXck+rbqb7E+ynW4oGV20PEhY5Gao10yzpRJhjCjggbSphn//NUxGEYeZ6IANPM2XYMSfHrgAHrFU3IBvOg7xEvlQOkWxfUZmYyktQ7CVbUSBLNmabe3mBKo6aTA5LDlstgGc5FVWG/V7LX0ohh1N2JX5oxoKKRnvupPpQvkEoJjf0MzG+b/a0lb4YKG62BV+A+ceQkgvhwS6N8//NUxGoWQdq5lmvNZmqAMqBXZMxCkortTFZPr3EkV8C8M/yVf2TG2hApb/zkFOrgA7qrsbZJWo5bCmFOVeqbUc1SslS/47lhEV/oaKICzXE45Od3UKH675pmDFStzfvwP8dcGOTxI1wOVAqNQGXhO0pG3VG29Yar//NUxHwXQdq6VnmFAnjm9eJ0sqolsmDPfjeVZysNAqs1VZ5FR1Q4qJiiiwFsLMbtSjqro70OX/jjKVG/qzRN1qf/uLVulkA0eI2AN3JtuBhUEeQErhR+AuAmQECxBp0ommvQbG5bjZrX/yq7SVvfXp2tvz8tv1rN//NUxIoW6da6VnjLCnvy2YdGRk9bUJIIyokqU4ETwnIROe8kuJVBKPcnNo99xv/jk3x/hX/hOluDsbFaz2iVAAgIDEgp/K/+SCENYf2dHooer9fLGodwRbhLiWFg7R6kid80J5LjeOEcpIj1MPkiHPC5mCZiOEKi//NUxJkX0WZUBVhgAziKRj+PNUwNI7Ryj8oyf/qYcjOgdLqK0UTJIx/6kC41DNkV1F6oypJf/zUlxg1M/2SeoyRrSRNa2RV//63UgyakEi4gX03QLidtjJFSV0VUf////NC+8Pze54gACBAoCAOVIACRiD8/qYw///NUxKQlA+oYF49oAUjV44z50gkCxGcISmGLAqWBxbO37bg6a9kj4ZhqndN7zQMHA1fCRrsuS3cyUzIKOKw+GA4uFNcMpoxC3jYs7ppMHTwP9iz665/P/z92mLONGoYsq83QUkxOWMMaff/fpqee1q3TSGURiWVM//NUxHsr2lJZt5jIAL8/5/7txj//L/1CFfYf/4W6dwkHLtSB+9////9HBQBtp3v//7/6VoLGac1/fw5r31///8OKW/T+RyVvAD/2xYAIB3VwdIHGpwIZdGqohox6acXcxjq+5R9ymrXLONeV07M5bM2bE3Z809IU//NUxDYaqe6mP9tAAswuHJRJsytHUaSOVYH82mQHA4FYfkKLjyDsehEm1pEGIZ/LvfVXVT/UHQzKMFiSiyvJZGp9BgqkjKlsu4H//wANFRJamxCPj1+NMlIosiP38nrEhz+GoNTow1YelTqk/c07NjLkExS//5yq//NUxDYjoxauXsJFpnPz7SZ9/6TDm8nxh+/XzgF+7958nmLiPN7cxQoPGw+bryw8sFDA8OYmG5isFxEOvi5GZTILk72SVG98Kw7EreSzHT/u23///6SKpzQaIRkEwAWocJVXZQZFlF5AmpaB9YyOYGjQ5UoX0NU///NUxBIXwYqdl08wAn1jvOC9pEiyMXpVhm/kjn/Oyvzq/7V8OJEl/Wf+pip9cl5kjTq0FUdT2daO4zVM56olS0iUBSxZ82gjnjz88WPJkv98rdFgZEoCVHPoHqIs1cwb+mr/bNgSwPTE1Ja4LiNqh0ZWKCpctZm2//NUxB4fQlpc8ZloAG0MCMoD2I5k4nYyz2tRogx4LAcY9wHOo4ZnCEkgaIoAUMzF4ewcwknWus30EEBgxzD0G4FsIyo9V/U24NgepDHMCsDAANz//8E4EoJMtYOefQEr////UxLl83T///3J0DAoGg0WZtWQ2m2A//NUxAwaqeq2X49YAAALmjIHxz/bCwSkHUBGGVRp84xliNKl50HA6DwuHDiTQ/QXOlhpbWvQQNEk+VTyiZw01lB/M3Ux7zXYXvXY6mtPHXGprvfL75pxyuj60xEPiLm3bu7rm/43oFH9/qC6U4EACkSQW4AH8F6J//NUxAwXicq2/89oAcroQ4gxYlwLSy1gsoWLNv4CFuOc5GSjjE3OB+IOoQA3eYjHNHWdEIXWSSH4lWrOl59Ze87/1K1GJss4mbpNoItqk9JM1cwnTCkeSnlkIziluevVBiKMN0Af/6KgV+S1hyeRKJotr7rGDidx//NUxBgWMZ6mDsMG7qv2hSk+py6tqeO1hgDpre/k5VTKEk8cu+PRm/MoWzN24v6JP9v/65ihiC4gxcsWIqRTkOEuIBYBBlHFrED7SvB5BrZGAVpgB4TwowBI2JDKg90/ykUCRSkcQuTLgyFGQPRqFmkRECRr9PY5//NUxCoXQVaiNoYSMmrnk0ofVUtZF/4/KRbkZbsYbl5UcnFmpYmpiIUOlnlohDoNFgq4klUpLDn/gr9hwUIF6gwBJBqWCWHNIRFAXF32Rik6siNx5JdNkpOMo9Jazo6FSQgpWRmFkaEBh2U2f0XuytYrMULa+tG///NUxDgVoqqJRoLEOP/////8II3f0JqdFA3KLQ7sd4QRD5CfSt99VmoMYfX9wYgGnHEqnWmiddaOzZgWXZjRUy3PwWnc8uMbuPrdQwNngs42FSXIx3FZJRrP9MyFOOFahjMpSzG69Hu/3//7X1KYz/SpS9KVBXIC//NUxEwXCqpwAFpEuBRUMLGrF/+vbIiMERG5rQ6qC/8sU4k/yi4FFBWjxW4GylFO8HIMKLdUl0eFci4q8a7VQuD5lsMYlHMR4sUyfpKVwIBDqMEK3/U6Ea5CmWb/+iKz3Ox0e9f//WiglYzsocJcrb2T///9VWVj//NUxFoXw15plCoEfSMIYosJJYqZO2GIGhaRgs5EYTJptz6KPukzpJtBiCVo0c5ZkkBeS5OFzbpoEDCe+6xR21n////piBG2mgcoox+Jw/EH+caFgqCYrt/gAocQJwqOFzf//LpJKAJwJQiFN5S60jYAB/yeHSLe//NUxGYV+Wpw5AGSPELFfFiJUBgKVdMIueCxCQnQGoRrOpjQdJJDJMVsqhJzk15EpO6UyMjCw4TAibDJ8RkFuwxlL/9v/XPaDKCrCo3Pv+74ISwxhnIzvn0qCHRX1cjjcoAH/7amX1ZyAfOYNPQELO7Qs+DCw3Ma//NUxHkWia6e/npG7VYzGAUdMzWy8iLGAQ8FQkDB71S2AkGl8mn3jPCQwtWPAcSG5xcWNBIHEfZFNvoQp/K+iBjpINtY7rQH1wL7UUVmoJgrTADQTDqrOIECB8XvXBNkKXLIG3mLy6A1XdcMBTzbgHIlvsmrNjYU//NUxIkXaTrW/tsG6n21OYrEW7IvDHe5t3jvrbZqoskMQKHbXd3x9z/9yr8ZZb2kEpOoFwAH178IZNiljbRpRq7wBrUAtDZofwLr8AHoqvcngLZ3RcgSUKeiIGM5fLFX8wlXKje/gdJAgaU75DsI2/sb3/3MfMhN//NUxJYWYa6yFoPMcqy315nodu8a2/GKo+EnllSxOsPBAIkFCgFA/eseGUu5JetFlEaYAf+7iN9jswokPSsw8vBOmd09afT9WMVKxYNFncYe52PW5slvbgu+QmJthDAGS3HrFlleojdQSfHxf/w6Uc+uBjFK/I3w//NUxKcXIa6+NovMcqhicYgENSnSKvDW0GvFRCt6CyLqlYUOAFMAP9N6Fb1OFrcqDvEytfAIcdLtlV4GijcZUiqfixs9/+xqP+M7vJuP9msnKNFQcehM2dHsuVTi1QElBVvvrMYtEnKZ232R5nXV//zKaWphyoRn//NUxLUXkZ6tlsIHDscY9QWmBrcB/5lVry0MQUATW4noBBiWKMYEycBCJWKTZyCSKS8FmqLZVpeVzJT4SBbHLy4QRWXNEJFgVKGYIFDfmSmfoZEJA63m3PlgL+JyKg+aBBLwMdFZ1//yBEhVIC/+RpQB/z6jJwMR//NUxMEV+nKldnmE8x070AqOLZ3qFxUbqBOzPdvpXFsIDoWaP5YlOTZYox6naahLv+miMhiRjitWSHMTSSYHoTHitKqr9a1TGGdAqs1TKhvL//3SyGhQw4tATIKBDolVRQH7gq7FyqEIhX2XicPw1k3ULuA6aFuZ//NUxNQXCZqllsJGcgfMDBqSsYvimm60pxhS2bGMln+Uak102ctZuPpZpUs5oFWKhrpHOJIRixi+k5VKuezMTE5IawvGaFuve6vWlrVg0tGfMwGS5P2KDsSGxUGRwKAq9UxBTUUzLjEwMFVVVVVVVYJL//8iiXJ6//NUxOIXklaVlnoE+gsSlKI8VEbqUQqCxOUJSE+HhCEPkL8n4sw+LEwiF8IUYUISRMDEoZiU7xF//Xsnv/qHNPREQPFTqS2S6/v3ysr4aQoRyZWWRyZYNcmscmWx0MmChgToasrWoatYfmsqGrSo5GoYKDRyZWUF//NUxO4a4apQJMpeuByZZS8mscmWx0MmChgToasrA6hq1h+ayoatLHI1DBQaOTKygo5MspeTWOTLZUMmChgToasrA6hq1h+ayoatLHI1DBQaORqygo5MspeTWOTLZUMmCxVMQU1FMy4xMDBVVVVVVVVVVVVVVVVV//NUxN4ScV48FnhGvFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxP8fg/GcABhGgVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";var Vu=matchMedia("(prefers-reduced-motion: reduce)"),fs=(i,e,t)=>Math.min(t,Math.max(e,i));var tp=(i,e,t)=>Math.max(e,Math.min(t,i)),Gv={waiting:["\u6B21\u306E\u96FB\u8ECA\u3001\u5F85\u3066\u3070\u3088\u304B\u3063\u305F\u3002","\u3044\u307E\u76EE\u304C\u5408\u3063\u305F\u3051\u3069\u3001\u5225\u306B\u77E5\u308A\u5408\u3044\u3058\u3083\u306A\u3044\u3067\u3059\u3002","\u3064\u308A\u9769\u3001\u7A7A\u3044\u3066\u307E\u3059\uFF1F","\u62BC\u3057\u305F\u306E\u3001\u79C1\u3058\u3083\u306A\u3044\u3067\u3059\u3002","\u3042\u3001\u3053\u3053\u7ACB\u3064\u3068\u3053\u306A\u3093\u3067\u3059\u306D\u3002"],packed:["\u305D\u308C\u79C1\u306E\u30AB\u30D0\u30F3\u3067\u3059\u3002","\u8DB3\u3001\u3069\u306A\u305F\u306E\u3067\u3059\u304B\u3002","\u53F3\u306B\u884C\u304D\u305F\u3044\u3093\u3067\u3059\u3051\u3069\u3001\u53F3\u3063\u3066\u3069\u3063\u3061\u3067\u3059\u304B\u3002","\u3044\u307E\u547C\u5438\u3001\u4EA4\u4EE3\u5236\u3067\u3059\u304B\uFF1F","\u8AB0\u304B\u3001\u79C1\u306E\u8155\u3092\u8FD4\u3057\u3066\u304F\u3060\u3055\u3044\u3002","\u540A\u308A\u9769\u306E\u65B9\u304B\u3089\u6765\u3066\u304F\u308C\u306A\u3044\u304B\u306A\u3002","\u80CC\u4E2D\u3067\u8FD4\u4FE1\u3057\u307E\u3057\u305F\u3002"],piled:["\u7ACB\u3063\u3066\u308B\u3064\u3082\u308A\u306A\u3093\u3067\u3059\u3051\u3069\u306D\u3002","\u3053\u306E\u59FF\u52E2\u3067\u4E57\u308A\u63DB\u3048\u3067\u304D\u307E\u3059\uFF1F","\u6D6E\u3044\u3066\u308B\u306E\u306B\u3001\u7D50\u69CB\u304E\u3085\u3046\u304E\u3085\u3046\u3002","\u3059\u3044\u307E\u305B\u3093\u3001\u6A2A\u5411\u304D\u3067\u5931\u793C\u3057\u307E\u3059\u3002","\u3053\u306E\u8FBA\u3001\u3082\u3046\u4E8C\u968E\u3067\u3059\u3088\u3002","\u79C1\u3001\u3055\u3063\u304D\u307E\u3067\u5E8A\u306B\u3044\u305F\u3093\u3067\u3059\u3002","\u9774\u3060\u3051\u5148\u306B\u964D\u308A\u307E\u3059\u3002"],god:["\u624B\u305D\u306E\u3082\u306E\u304C\u6765\u305F\u3002","\u982D\u306E\u4E0A\u306B\u3001\u624B\u306E\u3072\u3089\u304C\u6765\u305F\u3002","\u3053\u306E\u624B\u3001\u3069\u3053\u306E\u9244\u9053\u4F1A\u793E\uFF1F"],roof:["\u5C4B\u6839\u3001\u5148\u306B\u964D\u308A\u305F\u3002","\u6025\u306B\u7A7A\u304C\u8FD1\u3044\u306A\u3002","\u3053\u308C\u306F\u6307\u5B9A\u5E2D\u3067\u3059\u304B\u3002"],complaint:["\u3082\u3046\u8A70\u3081\u3089\u308C\u306A\u3044\u3088\uFF01","\u3053\u308C\u4EE5\u4E0A\u306F\u7121\u7406\u3067\u3059\uFF01","\u8DB3\u306E\u7F6E\u304D\u5834\u3082\u306A\u3044\u3093\u3067\u3059\u3051\u3069\uFF01","\u3053\u3063\u3061\u304C\u805E\u304D\u305F\u3044\u3067\u3059\u3088\uFF01","\u5965\u3082\u4EBA\u3067\u57CB\u307E\u3063\u3066\u307E\u3059\uFF01"],movingIn:["\u3061\u3087\u3063\u3068\u3060\u3051\u306A\u3089\u2026","\u306F\u3044\u3001\u534A\u6B69\u3060\u3051\u3002","\u5965\u3082\u8A70\u307E\u3063\u3066\u307E\u3059\u3088\u3002"],blast:["\u8A00\u308F\u3093\u3053\u3063\u3061\u3083\u306A\u3044\u3002","\u7D42\u70B9\u3001\u7A7A\u3067\u3059\u304B\u3002","\u5C4B\u6839\u3060\u3051\u3058\u3083\u306A\u304B\u3063\u305F\u3002","\u6B21\u306E\u96FB\u8ECA\u306B\u3059\u308C\u3070\u3088\u304B\u3063\u305F\u3002","\u3042\u3001\u5B9A\u671F\u304C\u98DB\u3093\u3067\u3063\u305F\u3002","\u6B21\u306F\u3001\u6708\u9762\u3067\u3059\u3002","\u3053\u308C\u3001\u4E57\u308A\u63DB\u3048\u3067\u5408\u3063\u3066\u307E\u3059\uFF1F","\u3053\u306E\u5B9A\u671F\u3001\u5B87\u5B99\u307E\u3067\u4F7F\u3048\u307E\u3059\uFF1F"]};function np(i,e,t){let n=new Map,s=[],r=3,o=0,a=0;function c(m){let p=Gv[m],T=n.get(m)??0;return n.set(m,T+1),p[T%p.length]}function l(m){s[m].node.remove(),s.splice(m,1)}function u(){for(;s.length;)l(s.length-1)}function h(m,p,T={}){if(!T.force&&p<o)return;let y=new Set(s.map(v=>v.actor)),M=a%2,R=t.speaker(m,a++,y);if(!R)return;s.length>=r&&l(0);let w=document.createElement("span");w.className="passenger-line",w.hidden=!!T.delay,w.dataset.kind=m,w.textContent=T.text??c(m),w.style.setProperty("--slant",M?".9deg":"-1.4deg"),i.append(w);let C=[0,1,2].find(v=>s.every(D=>D.slot!==v)),I=m==="blast"||m==="complaint"||m==="movingIn",x=[.23,.69,.48][C];s.push({actor:R,node:w,kind:m,slot:C,born:p+(T.delay??0),lane:I?x:M?.73:.27,ttl:m==="blast"?1950:2300}),o=p+(m==="blast"?3100:m==="piled"?1020:1360)}function f(m,p,T){let y=T?"god":p>=430?"piled":p>=205?"packed":"waiting";h(y,m)}function d(m){u();for(let p of[0,230,485])h("blast",m,{force:!0,delay:p})}function g(m,p){u();let T=p?"complaint":"movingIn";h(T,m,{force:!0,delay:1050,text:"\u30C1\u30E5\u30A6\u30DB\u30C9\u3063\u3066\u306A\u3093\u3060\u3088"});for(let y of[1240,1430])h(T,m,{force:!0,delay:y});o=m+2350}function _(m,p){for(let T=s.length-1;T>=0;T--){let y=s[T],M=m-y.born;if(M>=y.ttl){l(T);continue}if(y.node.hidden=M<0,M<0)continue;let R=t.headPoint(y.actor),w=e.width,C=e.height,I=y.node.offsetWidth*.5,x=y.kind==="blast",v=x?p?.05:.3:.35,D=tp(w*y.lane*(1-v)+R.x*v,I+8,w-I-8),F=[.245,.37,.5][y.slot],Y=x?Math.max(118,C*.255):105,Z=tp(C*F*.7+(R.y-12)*.3,Y+y.slot*43,C*.81);y.node.style.left=D+"px",y.node.style.top=Z+"px",y.node.style.opacity=String(Math.min(1,(y.ttl-M)/250))}}return{drop:f,burst:d,announce:g,say:h,frame:_,clear:u,begin(m){u(),o=m+850},idle(m,p){p>=170&&h(p>=430?"piled":p>=205?"packed":"waiting",m)}}}var Hv=new Set([" ","Enter"]);function Gu(i,e){let t=null,n=null,s=null,r=()=>t!==null||n!==null;function o(){i.toggleAttribute("data-held",r())}function a(){if(!t)return;let{id:f,type:d}=t;t=null,d==="touch"&&(s=null),i.hasPointerCapture(f)&&i.releasePointerCapture(f),o()}function c(){n!==null&&(n=null,o())}function l(){s=null,a(),c()}i.addEventListener("pointerdown",f=>{i.disabled||r()||!f.isPrimary&&f.pointerType!=="touch"||f.button!==0||(t={id:f.pointerId,type:f.pointerType,bounds:i.getBoundingClientRect()},i.setPointerCapture(t.id),o(),e())}),i.addEventListener("pointermove",f=>{if(f.pointerId!==t?.id)return;let{left:d,right:g,top:_,bottom:m}=t.bounds;(!(f.clientX>=d&&f.clientX<g&&f.clientY>=_&&f.clientY<m)||f.pointerType==="mouse"&&!(f.buttons&1))&&a()});function u(f){f.pointerId===t?.id&&a()}for(let f of["pointerup","pointercancel"])window.addEventListener(f,u,!0);i.addEventListener("lostpointercapture",u),i.addEventListener("touchstart",f=>{if(s!==null)return;let d=Array.from(f.changedTouches).find(g=>i.contains(g.target));d&&(s=d.identifier)},{passive:!0});function h(f){!Array.from(f.changedTouches).some(g=>g.identifier===s)&&f.touches.length!==0||(s=null,t?.type==="touch"&&a())}for(let f of["touchend","touchcancel"])window.addEventListener(f,h,{capture:!0,passive:!0});return i.addEventListener("keydown",f=>{Hv.has(f.key)&&(f.preventDefault(),!(i.disabled||r()||f.repeat)&&(n=f.key,o(),e()))}),window.addEventListener("keyup",f=>{f.key===n&&c()}),i.addEventListener("click",f=>{f.detail===0&&!i.disabled&&!r()&&e()}),i.addEventListener("contextmenu",f=>f.preventDefault()),i.addEventListener("blur",c),window.addEventListener("blur",l),window.addEventListener("pagehide",l),document.addEventListener("visibilitychange",()=>{document.hidden&&l()}),{held:r,reset:l}}var rp="#211d20",Hu="#ffedab",So=["#f6da91","#fed054","#ffa24b","#ff6956"],Wv=["","\u30AE\u30E5\u30C3","\u30AE\u30C1\u30C3\uFF01","\u30DF\u30B7\u30DF\u30B7\u2026","\u30E1\u30AD\u30C3\uFF01\uFF01"],ip=["#ffe2a0","#ffe08a","#ffb05f","#ff7e69","#ff95bc","#d5a7ff","#9ceaff","#bdffd0"],Hc=i=>ip[i]??ip[0],sp=i=>i>=700?4:i>=525?3:i>=355?2:i>=220?1:0,yn=i=>(i*47+19)%101/101,ar=(i,e,t)=>Math.max(e,Math.min(t,i));function Gc(i,e,t,n,s,r,o){i.save(),i.translate(e,t),i.rotate(n),i.beginPath(),i.moveTo(-s*.6,0),i.lineTo(s*.35,-r),i.lineTo(s*.5,0),i.lineTo(s*.35,r),i.closePath(),i.strokeStyle=rp,i.lineWidth=2.3,i.stroke(),i.fillStyle=o,i.fill(),i.restore()}function Xv(i,e,t,n,s,r){let o=r?6:8+s*3,a=Hc(s);for(let c=0;c<o;c++){let l=(c/o+yn(c+14)*.06)*Math.PI*2,u=Math.cos(l),h=Math.sin(l),f=r?.5:(e*(5e-4+s*8e-5)+yn(c+35))%1,d=.76+.33*f+yn(c)*.12,g=t*(.5+u*.52*d),_=n*(.47+h*.48*d),m=(16+s*5+yn(c+3)*39)*(.65+.52*f);i.globalAlpha=r?.3:.23+.6*Math.sin(Math.PI*f),Gc(i,g,_,l,m,1.5+s*.48,c%4===0?Hu:a)}}function qv(i,e,t,n,s,r){let o=r?.33:Math.min(1,s/650),a=1-(1-o)**2,c=ar(n.point.x,e*.19,e*.81),l=ar(n.point.y,t*.29,t*.66),u=Hc(n.tier),h=Math.min(e,t)*(.12+a*.94);i.save(),i.translate(c,l),i.rotate(-.16),i.globalAlpha=(r?.5:1-o)*.92,i.strokeStyle=u,i.lineWidth=2+n.tier*.55,i.beginPath(),i.ellipse(0,0,h,h*.46,0,0,Math.PI*2),i.stroke(),n.tier>=3&&(i.globalAlpha*=.48,i.beginPath(),i.ellipse(0,0,h*.77,h*.62,0,0,Math.PI*2),i.stroke()),i.restore();let f=r?8:14+n.tier*4;for(let d=0;d<f;d++){let g=(d/f+yn(d+n.tier)*.09)*Math.PI*2,_=h*(.58+yn(d+12)*.64);i.globalAlpha=(r?.55:1-o)*(.78+yn(d)*.19),Gc(i,c+Math.cos(g)*_,l+Math.sin(g)*_*.69,g,22+n.tier*5+yn(d+2)*51,2+n.tier*.66,d%3===0?Hu:u)}}function op(i){let e=i.getContext("2d"),t=[],n=0,s=!1,r;function o(){r=void 0}function a(){o(),t=[],s&&e?.clearRect(0,0,i.width,i.height),s=!1}function c(h,f,d,g=0,_){let m=d==="load"?Math.max(1,sp(g)):d==="group"||d==="lock"?3:4;e&&(t.push({now:h,point:f,type:d,level:m,detail:_,seed:++n}),t.length>3&&t.shift())}function l(h,f,d){r={now:h,point:f,tier:d}}function u(h,f,d,g,_,m,p){if(!e)return;let T=Math.min(1.6,window.devicePixelRatio||1);(i.width!==Math.round(f*T)||i.height!==Math.round(d*T))&&(i.width=Math.round(f*T),i.height=Math.round(d*T)),e.setTransform(T,0,0,T,0,0),s&&e.clearRect(0,0,f,d);let y=sp(g),M=Math.min(1,_),R=y>=3||M>=.5,w=m>=2;if(r&&h-r.now>=650&&o(),t=t.filter(C=>h-C.now<620),s=!!(R||w||r||t.length),!!s){if(w&&Xv(e,h,f,d,m,p),R&&!w){let C=Math.max((y-2)*.22,M),I=M>=.88?So[3]:So[1],x=p?6:8+Math.floor(10*C);for(let v=0;v<x;v++){let D=v%2===0?1:-1,F=d*(.25+yn(v+15)*.52),Y=p?0:Math.sin(h*.016+v*1.15)*Math.min(9,8*C);e.globalAlpha=(p?.25:.36)+C*.32,Gc(e,D===1?15+Y:f-15-Y,F,D===1?(F-d*.52)*.003:Math.PI-(F-d*.52)*.003,10+C*(24+yn(v)*27),2+C*2,I)}}for(let C of t){let I=h-C.now,x=C.level,v=I/620,D=C.type==="lock",F=C.type==="car"||C.type==="roof",Y=ar(C.point.x,f*.22,f*.78),Z=ar(C.point.y,d*.26,d*.67),P=(F?77:29+x*15)*(p?.8:.42+v*.95),N=p?4:3+x*3;e.globalAlpha=Math.pow(1-v,.75)*.92;for(let G=0;G<N;G++){let O=(G/N+yn(C.seed)*.22)*Math.PI*2,j=P*(.76+yn(G+C.seed)*.56);Gc(e,Y+Math.cos(O)*j,Z+Math.sin(O)*j,O,9+x*6+yn(G)*16,2+x*.6,D?G%2?"#86f0cf":"#f4f8c7":So[(G+x)%So.length])}{let G=D||C.type==="group"?C.detail:C.type==="car"?"\u30C9\u30AB\u30F3\uFF01":C.type==="roof"?"\u30D0\u30AD\u30C3\uFF01":x===1?C.detail:Wv[x],O=C.seed%2===0,j=p?1:1+Math.sin(Math.min(1,I/160)*Math.PI)*.21;e.save(),e.translate(D?ar(Y,72,f-72):ar(Y+(O?-1:1)*(56+x*6),68,f-68),Z-(D?49:32)),e.rotate(D?-.06:O?-.16:.14),e.scale(j,j),e.font="950 "+(F?34:16+x*3)+"px system-ui, sans-serif",e.textAlign="center",e.lineJoin="round",e.strokeStyle=rp,e.lineWidth=5.3,e.strokeText(G,0,0),e.fillStyle=D?"#c2ffdc":x>=3?So[1]:Hu,e.fillText(G,0,0),e.restore()}}r&&qv(e,f,d,r,h-r.now,p),e.globalAlpha=1}}return{clear:a,clearBreakthrough:o,hit:c,breakthrough:l,draw:u}}var cr=["#ffe36a","#ff894d","#ff75b6","#9e8dff","#65e6ff","#8fffb5"],Yv=[[0,.5,.26],[145,.17,.41],[230,.82,.34],[445,.22,.14],[540,.78,.16]],Ni=(i,e)=>(i*41+e*67)%103/103;function ap(i){let e=i.getContext("2d");return(t,n,s)=>{if(!e)return;let r=Math.min(1.6,window.devicePixelRatio||1),o=Math.round(n*r),a=Math.round(s*r);(i.width!==o||i.height!==a)&&(i.width=o,i.height=a),e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,n,s);for(let[c,[l,u,h]]of Yv.entries()){let f=(t-l)/820;if(f<0||f>=1)continue;let d=Math.min(n,s)*(.05+.39*(1-(1-f)**2)),g=n*u,_=s*h;e.globalAlpha=(1-f)**1.35*.86,e.strokeStyle=cr[c*2%cr.length],e.lineWidth=4*(1-f)+1,e.beginPath(),e.arc(g,_,d,0,Math.PI*2),e.stroke();for(let m=0;m<22;m++){let p=(m+Ni(c,m)*.52)/22*Math.PI*2,T=d*(.65+Ni(m,c)*.66),y=Math.max(0,T-(12+Ni(c,m)*42)*(1-f));e.strokeStyle=cr[(m+c*2)%cr.length],e.beginPath(),e.moveTo(g+Math.cos(p)*y,_+Math.sin(p)*y),e.lineTo(g+Math.cos(p)*T,_+Math.sin(p)*T),e.stroke()}}for(let c=0;c<96;c++){let l=(t-Ni(c,1)*380)/1e3;if(l<0)continue;let u=c%2===0?-1:1,h=n*(.5+u*.27*(1-Math.exp(-l*3)))+u*(18+Ni(c,2)*145)*l,f=s*.43-(115+Ni(c,3)*240)*l+182*l*l,d=5+Ni(c,4)*9;e.save(),e.translate(h,f),e.rotate(c+l*(u*4)),e.globalAlpha=Math.min(1,Math.max(0,(2.1-l)*2.15)),e.fillStyle=cr[c%cr.length],e.fillRect(-d/2,-2,d,3+Ni(c,5)*4),e.restore()}e.globalAlpha=1}}var bo=[499,874,1305,1604],cp=420,Zv=240,Jv=[105n,2500n,600000n,10000000n],Wu=i=>70+35*i,ds=[{key:"space",label:"\u8ECA\u5185\u3092\u5E83\u304F\u3059\u308B",effect:"\u8ECA\u5185\u306B\u3082\u4E0A\u306B\u3082\u3001\u3082\u3063\u3068\u4E57\u305B\u3089\u308C\u308B",max:3,cost:Wu},{key:"compress",label:"\u30D6\u30EB\u30C9\u30FC\u30B6\u30FC\u3067\u62BC\u3059",effect:"\u4E00\u5EA6\u306B\u62BC\u305B\u308B\u4EBA\u6570\u3068\u8ECA\u5185\u306E\u7A7A\u304D\u304C\u5897\u3048\u308B",max:3,cost:Wu},{key:"stack",label:"\u4E0A\u304B\u3089\u3082\u4E57\u305B\u308B",effect:"\u5C4B\u6839\u3092\u5916\u3057\u3066\u3001\u795E\u306E\u624B\u3067\u4E0A\u304B\u3089\u4E57\u305B\u308B",nextLabel:"\u4E0A\u304B\u3089\u3082\u3063\u3068\u4E57\u305B\u308B",nextEffect:"\u4E00\u5EA6\u306B\u4E57\u305B\u308B\u4EBA\u6570\u3082\u4E0A\u9650\u3082\u5897\u3048\u308B",max:3,cost:Wu}];function lp({space:i,compress:e},t=0,n=0){return 600+i*95+e*(86+i*149)-t+n}function lr(i,e){return lp(e,i.dents,i.packed)+(i.roofLost?Zv:0)}var Wc=i=>Math.floor(lp(i)*.12);function Xu(i,e,t){let n=Math.max(0,lr(i,e)-i.cabin),s=e.compress?46+12*e.compress:28,r=Math.round(s*t/3),o=r>n,a=t>=5,c=o?0:r,l=a&&!o?Math.min(Math.floor(r*.3),Wc(e)-i.packed):0;return{size:r,room:n,group:a,jam:o,amount:c,packed:l}}function up(i,e){let t=Math.max(0,lr(i,e)-i.cabin),n=Math.min(Math.max(0,i.jam.size-t),Wc(e)-i.packed),s=Math.min(i.jam.size,t+n);return{amount:s,packed:n,left:i.jam.size-s}}function To(i,{space:e,stack:t}){let n=Math.max(0,Math.min(1,(i.cabin-100)/(240+50*e)));return Math.max(0,Math.floor(t*(105+140*e)*n)-i.anchorDamage)}var qu=i=>i.cabin+i.fixed+i.loose;function hp(i,e){let t=To(i,e)-i.fixed-i.loose,n=72+e.stack*19;return t<=0||i.loose+Math.min(t,n)>140+e.stack*38?0:Math.min(t,n)}function fp(i,e){let t=i.fixed+i.loose;return i.anchorDamage+=25,i.fixed=Math.min(Math.floor(i.fixed*.75),To(i,e)),i.loose=0,t-i.fixed}function dp(i,e){let t=bo[e];if(i>=t){let n=BigInt(Mo(t)),s=Mo(i),o=(Number.isFinite(s)?BigInt(s)-n:0n)/Jv[e];return{coins:160n+o,bonusCoins:o}}return i>=t*.75?{coins:140n,bonusCoins:0n}:i>=t*.5?{coins:115n,bonusCoins:0n}:{coins:i===0?40n:75n,bonusCoins:0n}}var $n=bo.length,Ju=[15e3,15e3,15e3,19e3],mp="akashic-pack-four-trips-timed-v1",Yu=800n,gp=30n,Fi=(i,e=0)=>Number.isSafeInteger(i)&&i>=e,mi=i=>Fi(i)?i:0;function Zu(i){return Fi(i)||typeof i=="string"&&/^\d+$/.test(i)?BigInt(i):null}function _p(i){let e=0n;for(let{key:t,cost:n}of ds)for(let s=0;s<i[t];s++)e+=BigInt(n(s));return e<Yu?Yu-e:0n}function $v(i){return _p(i.upgrades)-i.coins}function $u(){let i=Object.fromEntries(ds.map(({key:e})=>[e,0]));return{coins:gp,upgrades:i,trips:[],current:null}}function xp(){return{cabin:100,fixed:0,loose:0,dents:0,packed:0,jam:null,anchorDamage:0,roofLost:!1,shoveLoad:0,shoveAt:0,deadlineAt:0,claimed:[]}}var yp=i=>i.reduce((e,t)=>e+t.people,0),Xc=i=>i.reduce((e,t)=>e+Ct(t.people),0),vp=(i,e)=>e.passengers-i.passengers||i.at-e.at;function Mp(i,e){return{trips:i,at:e,people:yp(i),passengers:Xc(i)}}function Sp(i){if(!Fi(i?.people))return;let e=(i.people===0?["missed","crash"]:["departure","scheduled"]).includes(i.reason)?i.reason:i.people===0?"crash":"departure",t=Zu(i.coins)??0n,n=Zu(i.bonusCoins)??0n;return{people:i.people,crashed:i.people===0,coins:t,bonusCoins:n>t?t:n,reason:e}}function bp(i,e){let t=i.coins<e?i.coins:e,n=i.coins-i.bonusCoins,s=t>n?t-n:0n;return{coins:t,bonusCoins:s}}function Kv(i){let e=Zu(i?.coins);if(e===null||!Array.isArray(i.trips)||i.trips.length>=$n)return null;let t=i.trips.map(Sp);if(t.some(l=>!l))return null;let n=Yu-gp;for(let l of t)Object.assign(l,bp(l,n)),n-=l.coins;let s=Object.fromEntries(ds.map(({key:l,max:u})=>[l,Math.min(u,mi(i.upgrades?.[l]))])),r=i.current,o=r?.jam,a=Fi(r?.cabin,100)?{cabin:r.cabin,fixed:mi(r.fixed),loose:mi(r.loose),dents:mi(r.dents),packed:Math.min(Wc(s),mi(r.packed)),anchorDamage:mi(r.anchorDamage),jam:Fi(o?.size,1)&&Fi(o?.opensAt,1)?{size:Math.min(o.size,250),figures:Math.min(12,Math.max(1,mi(o.figures))),opensAt:o.opensAt,announced:o.announced===!0}:null,roofLost:r.roofLost===!0,shoveLoad:Number.isFinite(r.shoveLoad)?Math.max(0,Math.min(2,r.shoveLoad)):0,shoveAt:mi(r.shoveAt),deadlineAt:mi(r.deadlineAt),claimed:Array.isArray(r.claimed)?r.claimed.filter(l=>Fi(l)).slice(-32):[]}:null,c=_p(s);return{coins:e<c?e:c,upgrades:s,trips:t,current:a}}function pp(i){if(!Fi(i?.at)||!Array.isArray(i.trips)||i.trips.length!==$n)return null;let e=i.trips.map(Sp);return e.some(t=>!t)||i.people!==yp(e)?null:Mp(e,i.at)}function Tp(){try{let i=JSON.parse(localStorage.getItem(mp)),e=(Array.isArray(i?.records)?i.records:[]).map(pp).filter(Boolean).toSorted(vp).slice(0,5);return{series:Kv(i?.series),records:e,latest:pp(i?.latest)}}catch{return{series:null,records:[],latest:null}}}function Ep(i){try{let e=JSON.stringify(i,(t,n)=>typeof n!="bigint"?n:n<=BigInt(Number.MAX_SAFE_INTEGER)?Number(n):n.toString());return localStorage.setItem(mp,e),!0}catch{return!1}}function Ap(i,e,t,n=t===0?"crash":"departure"){let s=dp(t,e.trips.length),{coins:r,bonusCoins:o}=bp(s,$v(e)),a={people:t,crashed:t===0,coins:r,bonusCoins:o,reason:n};if(e.coins+=r,e.trips.push(a),e.current=null,e.trips.length<$n)return{trip:a};let c=Mp(e.trips.slice(),Date.now()),l=[...i.records,c].toSorted(vp);return i.records=l.slice(0,5),i.latest=c,i.series=null,{trip:a,record:c,rank:l.indexOf(c)+1}}var cT=vm(wp()),jv=new Set(["start","progress","clear","hint","wrong","fail","reset","restart"]),Up=Object.freeze({"weekday-alley":"nazo-20261107-shared-windows","press-all-buttons":"nazo-20261107-picture-kanji",mukaiau:"nazo-20261107-ordering-sticks","moving-editor":"nazo-20261107-single-punch"});function Cp(i){if(typeof i!="string"||!i.trim())return{gameId:""};let e=i.trim(),t,n=/^(.*)-r(\d+)$/.exec(e);return n&&(e=n[1],t=`r${n[2]}`),/^[a-z0-9][a-z0-9_-]{0,63}$/i.test(e)?(Object.prototype.hasOwnProperty.call(Up,e)&&(e=Up[e]),t?{gameId:e,revision:t}:{gameId:e}):{gameId:""}}function Qv(i){if(!i||typeof i!="object")return;let e={};return typeof i.stage=="string"&&/^[a-z][a-z0-9_]{0,39}$/.test(i.stage)&&(e.stage=i.stage),Number.isSafeInteger(i.step)&&i.step>=0&&i.step<=9999&&(e.step=i.step),Object.keys(e).length?e:void 0}function Rp(i){let e=Cp(i);if(!e.gameId)return!1;try{let t=globalThis.AkashicTelemetry?.init(e);return!(!t||typeof t.track!="function")}catch{return!1}}function Ku(i,e,t){if(typeof e!="string"||!jv.has(e))return!1;let n=Cp(i);if(!n.gameId)return!1;try{let s=globalThis.AkashicTelemetry;if(!s||typeof s.init!="function")return!1;let r=s.init(n);if(!r||typeof r.track!="function")return!1;if(e==="start"&&typeof r.snapshot=="function"){let c=null;try{c=r.snapshot()}catch{}c&&(c.cleared===!0||c.failed===!0||["cleared","failed","fail"].includes(c.play_status))&&r.track("reset")}let o=e==="restart"?"reset":e,a=r.track(o,Qv(t))===!0;return a&&eM(n.gameId),a}catch{return!1}}function eM(i){try{globalThis.AkashicTelemetrySemanticGame=i}catch{}}var We=i=>document.getElementById(i),$c=document.querySelector(".screen"),Bi=document.querySelector(".station"),ju=document.querySelector(".hud"),zn=We("push-target"),Pp=We("gate-label"),Qu=We("gate-detail"),sh=We("push"),Lp=We("push-detail"),Kc=We("roof-push"),Dp=We("roof-detail"),rh=We("announce"),Wp=We("announcement-caption"),Xp=We("sound-toggle"),qp="mada-noremasu-sound-enabled",Yp=We("trip-index"),eh=We("countdown"),uh=We("trip-summary"),Uo=We("clear-effect"),tM=ap(Uo.querySelector("canvas")),oh=We("final-breakdown"),ah=We("post-result"),Np=We("trip-scores"),Zp=We("population-result"),Oi=We("actions"),nM=We("upgrades"),iM=We("current-tool"),sM=We("shop-tool"),vn=op(We("comic")),Mn=We("status"),hr=We("sheet"),rM=hr.querySelector(".result-content"),fr=We("start"),ln=We("impact"),jc=We("boarding-burst"),qc=We("boarding-number"),oM=We("boarding-threshold"),_i=We("boarding-gain"),Fp=We("strain-meter"),Op=We("strain-label"),th=We("strain-hint"),Qc=We("strain"),aM=We("cash"),Bp=We("occupancy"),nh=We("onboard"),Yc=We("cargo-plan"),Zc=We("upper-plan"),ih=We("leaders"),Un=new Intl.NumberFormat("ja-JP"),Jp=new Intl.NumberFormat("ja-JP",{notation:"compact",maximumSignificantDigits:4}),pe={count:100,cabinFill:0,roofOpen:!1,roofReleased:!1,extent:0,upper:0,fixed:0,strain:0,impulse:0,jolt:0,pile:0,warningAge:-1,boardingTier:0},Kn=Tp(),ze=Kn.series??$u(),Se,St,Pt,Qn,Ao,gi,gs,wo,ms=yM(),zp=0,ch=0,kp=-1/0,ur=0,_s=0,$p=0,Kp=110,lh=1/0,jp=!0,cM={0:550,2:620,4:665},Qp=2650,em=1120,lM=280,tm=Gu(sh,()=>cm(performance.now(),!1)),tl=Gu(Kc,()=>cm(performance.now(),!0));function nm(){tm.reset(),tl.reset()}function xi(i){if(i<1e4)return Un.format(i)+"\u4EBA";let e=Math.floor(i/1e8),t=Math.floor(i/1e4)%1e4,n=i%1e4;return(e?Un.format(e)+"\u5104":"")+(t?Un.format(t)+"\u4E07":"")+(n?Un.format(n):"")+"\u4EBA"}var en=i=>Jp.format(i)+"\u4EBA";function Eo(i){for(let[e,t]of[[1e12,"\u5146"],[1e8,"\u5104"],[1e4,"\u4E07"]]){if(i<e)continue;let n=i<e*10?100:i<e*100?10:1;return Un.format(Math.floor(i/(e/n))/n)+t+"\u4EBA"}return xi(i)}var uM=document.querySelector("link[rel=canonical]").href,hh="mada-noremasu",hM=$n+"\u4FBF\u5408\u8A08\u3067"+xi(pi)+"\u4EE5\u4E0A\u3092\u904B\u3076";for(let i of document.querySelectorAll("[data-clear-target]"))i.textContent=hM;function jn(){Se&&!Se.result&&ze.current&&(ze.current.claimed=[...Se.claimed]),jp=Ep(Kn)}function fM(i,e,t,n){let s=document.createElement("span");s.textContent=e;let r=document.createElement("strong");if(r.textContent=t,i.replaceChildren(s,r),n){let o=document.createElement("small");o.textContent=n,i.insertBefore(o,r)}}function fh(i){return i?4:ze.upgrades.compress?2:0}function dM(){let i=ze.upgrades.compress?"\u30D6\u30EB\u30C9\u30FC\u30B6\u30FC":"\u99C5\u54E1",e=ze.upgrades.stack?" \uFF0B \u795E\u306E\u624B":"";iM.textContent="\u88C5\u5099\u3000"+i+e,sM.textContent="\u88C5\u5099\u4E2D\u3000"+i+e}function pM(){let i=ze.current;return Iu(i.cabin,lr(i,ze.upgrades))}function Cn(){let i=ze.current,e=!!(Se&&!Se.result);pe.extent=ze.upgrades.space,pe.roofOpen=!!(ze.upgrades.stack||i?.roofLost||!i&&pe.roofOpen);let t=i?lr(i,ze.upgrades):100;i&&(pe.roofReleased=i.roofLost,pe.cabinFill=(i.cabin-100)/Math.max(1,t-100),pe.upper=i.fixed+i.loose,pe.fixed=i.fixed,pe.count=qu(i)),pe.pile=Math.log2(1+pe.upper/100)*1.65;let n=e?Iu(i.cabin,t):0;pe.impulse=e?Se.shoveLoad:0;let s=n+pe.impulse;pe.strain=s;let r=s>=.87?"danger":s>=.47?"warn":"safe";Qc.dataset.level!==r&&(Qc.dataset.level=r);let o=Math.min(100,Math.round(s*100));Fp.value!==o&&(Fp.value=o);let a=e&&i.cabin>=t,c=s>=1?"\u9650\u754C\uFF01":a?"\u8ECA\u5185\u306F\u6E80\u676F":r==="danger"?"\u7834\u88C2\u5BF8\u524D":r==="warn"?"\u30AE\u30B7\u30AE\u30B7":e&&i.roofLost?"\u307E\u3060\u5165\u308B\uFF01":"\u5E73\u5E38";Op.textContent!==c&&(Op.textContent=c);let l=e&&i.loose>0,u=n>=1?pe.roofOpen?"\u8ECA\u4F53\u304C\u6301\u305F\u306A\u3044":"\u5C4B\u6839\u304C\u5916\u308C\u305D\u3046":s>=1?"\u96E2\u3057\u3066\u8CA0\u8377\u3092\u9003\u304C\u3059":l?"\u6307\u3092\u96E2\u3059\u3068\u4E57\u8ECA\u78BA\u5B9A":pe.impulse>.034&&!tl.held()?"\u8CA0\u8377\u304C\u629C\u3051\u3066\u3044\u304F":s>=.79?"\u6B21\u306E\u4E00\u62BC\u3057\u306B\u6CE8\u610F":"";if(th.textContent!==u&&(th.textContent=u,th.hidden=!u),Yc.hidden=!e||!ze.upgrades.stack,Zc.hidden=Yc.hidden,e&&!Zc.hidden){let h="\u8ECA\u5185 "+en(Ct(i.cabin))+" / "+en(Ct(t));Yc.textContent!==h&&(Yc.textContent=h);let f=i.loose?"\u4E0A\u304B\u3089\u4E57\u8ECA\u4E2D":i.fixed?"\u4E0A\u304B\u3089\u4E57\u8ECA\u6E08\u307F":"\u4E0A\u304B\u3089\u3082\u4E57\u8ECA\u53EF";Zc.textContent!==f&&(Zc.textContent=f)}}function mM(i,e){let t=i-Se.pressureAt;if(Se.pressureAt=i,e)Se.releasedAt=i;else{Se.shoveLoad=Pu(Se.shoveLoad,t);let n=ze.current;if(n.loose&&i-Se.releasedAt>=cp){let s=n.loose;n.fixed+=s,n.loose=0;let r=Ct(pe.count)-Ct(pe.count-s);Mn.textContent="\u4E0A\u304B\u3089\u306E\u4E57\u8ECA\u78BA\u5B9A\u3002"+en(r)+"\u304C\u4E57\u308A\u8FBC\u3093\u3060\u3002",pe.lockedAt=i;let o=St.gate(!0);vn.hit(i,St.project(o.x,o.y+.23,o.z),"lock",pe.count,en(r)+" \u4E57\u8ECA\uFF01"),Sn("lock"),el(),jn()}}Cn()}function el(){ze.current.shoveLoad=Se.shoveLoad,ze.current.shoveAt=Date.now()}var gM=ds.map(i=>{let e=document.createElement("button");return e.className="train-upgrade",e.type="button",e.dataset.upgrade=i.key,e.addEventListener("click",()=>xM(i)),We("train-upgrades").append(e),e});function im(){return!Se&&!ze.current&&ze.trips.length>0&&ze.trips.length<$n}function zi(){aM.textContent=Un.format(ze.coins)+" \u30B3\u30A4\u30F3",dM();let i=im();if(nM.hidden=!i,i)for(let[e,{key:t,max:n=1/0,label:s,effect:r,nextLabel:o,nextEffect:a,cost:c}]of ds.entries()){let l=ze.upgrades[t],u=c(l),h=l>=n,f=gM[e],d=l>=1&&o?o:s;f.disabled=h||ze.coins<u,fM(f,d+(l&&n!==1?" Lv."+l:""),h?"\u5F37\u5316\u6E08\u307F":Un.format(u)+" \u30B3\u30A4\u30F3",l>=1&&a?a:r)}}function _M(i){Mn.textContent=i,Cn(),zi(),jn(),kn(850)}function xM({key:i,effect:e,nextEffect:t,max:n=1/0,cost:s}){let r=ze.upgrades[i],o=s(r);!im()||r>=n||ze.coins<o||(ze.coins-=BigInt(o),ze.upgrades[i]++,_M((r>=1&&t?t:e)+"\u3002"))}function ki(i,e){i.classList.remove(e),i.offsetWidth,i.classList.add(e)}function yi(i=0){let e=Ct(pe.count),t=ku(e);pe.boardingTier!==t&&(pe.boardingTier=t,Bi.style.setProperty("--boarding-accent",Hc(t)));let n=Math.round(e*100/144);if(Bp.textContent=Jp.format(n)+"%",Bp.title=Un.format(n)+"%",nh.textContent=en(e),nh.title=xi(e),!i)return 0;let s=Math.abs(e-Ct(pe.count-i));return ki(nh,"flash"),s}function nl(){pe.surge=void 0,ur=0,_s=0,jc.hidden=!0,_i.hidden=!0}function sm(i,e,t,n){let s=pe.boardingTier;s>Se.highestTier?(Se.highestTier=s,pe.surge={at:i,tier:s},vn.breakthrough(i,e,s),oM.textContent=en(Wd(s))+"\u7A81\u7834\uFF01",qc.textContent=en(Ct(pe.count)),qc.classList.remove("number-hit"),_i.hidden=!0,_s=0,jc.hidden=!1,ki(jc,"burst-in"),ur=i+1e3,Sn(s>=5?"cosmic":"surge")):i<ur?(qc.textContent=en(Ct(pe.count)),ki(qc,"number-hit")):(n||s>=2)&&(dh(i,"+"+t,n?"group":"load"),n&&Sn("group"))}function dh(i,e,t){_i.dataset.kind=t,_i.textContent=e,_i.hidden=!1,ki(_i,"gain-in"),_s=i+650}function yM(){try{return localStorage.getItem(qp)==="true"}catch{return!1}}function rm(){Xp.setAttribute("aria-pressed",String(ms))}function vM(){ms=!ms,rm();try{localStorage.setItem(qp,String(ms))}catch{}ms?om():(gs?.disconnect(),gs=void 0,wo?.pause())}function om(){if(ms)try{gi??=new AudioContext,gs||(gs=gi.createGain(),gs.connect(gi.destination)),gi.state==="suspended"&&gi.resume().catch(()=>{})}catch{}}var MM={station:[["triangle",187,65,.085,.105,0]],dozer:[["triangle",106,39,.134,.16,0],["sawtooth",264,81,.043,.032,0]],hand:[["sine",115,43,.15,.16,0],["triangle",370,123,.064,.07,0]],lock:[["triangle",538,175,.055,.1,0],["triangle",807,399,.1,.055,.038]],depart:[["triangle",330,294,.16,.074,0],["sine",495,484,.26,.083,.08]],full:[["triangle",392,368,.26,.081,0],["sine",587,554,.25,.1,.085],["triangle",784,740,.27,.053,.16]],clear:[["sine",132,48,.28,.21,0],["sawtooth",523,523,.17,.105,0],["triangle",262,262,.18,.14,0],["sawtooth",659,659,.17,.105,.15],["triangle",330,330,.18,.14,.15],["sawtooth",784,784,.19,.12,.3],["triangle",392,392,.2,.14,.3],["sine",144,46,.32,.18,.46],["triangle",131,131,.83,.12,.46],["triangle",262,262,1.02,.19,.46],["sawtooth",523,523,.93,.12,.46],["triangle",659,659,.89,.13,.49],["sawtooth",784,784,.84,.075,.5],["triangle",1047,1047,.82,.1,.51],["sine",2093,2093,.51,.047,.56]],surge:[["sine",86,42,.22,.095,0],["triangle",494,392,.13,.058,.026],["triangle",784,523,.21,.045,.103]],cosmic:[["sine",73,34,.3,.11,0],["triangle",466,392,.18,.044,.02],["triangle",698,554,.19,.05,.079],["sine",1047,784,.29,.067,.15]],group:[["sine",138,52,.15,.1,0],["triangle",390,490,.095,.045,.045],["triangle",622,460,.17,.055,.115]],jam:[["square",126,66,.115,.032,0],["triangle",102,40,.195,.065,.024]],countdown:[["sine",740,710,.09,.035,0]],announce:[["sine",659,659,.19,.075,0],["sine",880,880,.25,.075,.2]],roof:[["triangle",270,49,.24,.1,0]],roofBurst:[["square",135,39,.14,.04,0],["triangle",360,62,.39,.12,0],["triangle",340,890,.43,.036,.04],["sine",970,410,.31,.024,.19]],car:[["triangle",92,36,.4,.1,0]]};function Sn(i,e=0){if(!gs||gi?.state!=="running")return;let t=gi.currentTime;if(t-kp<.055&&i==="load")return;kp=t;let n=i==="load"?e===4?"hand":e===2?"dozer":"station":i;for(let[s,r,o,a,c,l]of MM[n]){let u=t+l,h=gi.createOscillator(),f=gi.createGain();h.type=s,h.frequency.setValueAtTime(r,u),h.frequency.exponentialRampToValueAtTime(o,u+a),f.gain.setValueAtTime(.001,u),f.gain.linearRampToValueAtTime(c,u+.004),i==="clear"&&f.gain.linearRampToValueAtTime(c*.72,u+a*.36),f.gain.exponentialRampToValueAtTime(.001,u+a),h.connect(f).connect(gs),h.start(u),h.stop(u+a)}}function Vp(i){if(Se.result){i>=Se.showAt&&CM(Se.result);return}if(pe.strain<1){Se.overloadSince=void 0;return}Se.overloadSince??=i;let e=pe.roofOpen?wd:Ud;if(i-Se.overloadSince<e)return;Se.overloadSince=void 0;let t=pe.roofOpen?"car":"roof";if(nl(),vn.clear(),pe.breakage={type:t,at:i,inflation:Oc(pe.cabinFill,pe.strain,pe.roofOpen)+.3},ln.toggleAttribute("data-roof-burst",t==="roof"),t==="roof"){let n=ze.current,s=n.cabin;n.roofLost=!0,n.cabin=Vd(s),Se.shoveLoad=0,n.jam&&(n.jam.opensAt=Math.min(n.jam.opensAt,Date.now()+lM)),el(),Cn();let r=en(yi(n.cabin-s));Pt.ejectThroughRoof(i),Sn("roofBurst"),Mn.textContent=r+"\u304C\u8ECA\u5916\u3078\u3002\u8ECA\u5185\u306B\u4F59\u88D5\u304C\u3067\u304D\u305F\uFF01",ln.textContent="\u5C4B\u6839\u304C\u98DB\u3093\u3060\uFF01 \u2212"+r,ki(Qc,"roof-relief"),zi(),Qn.say("roof",i,{force:!0}),jn()}else{vn.hit(i,St.project(.1,1.86,1.18),t),Sn(t);let n=pe.count;pe.count=0,hm(0),Se.showAt=i+2530,Oi.hidden=!0,Pt.disperse(i),pe.upper=0,pe.fixed=0,Qn.burst(i),zn.hidden=!0,Bi.classList.add("exploding"),Cn(),yi(-n),zi(),Mn.textContent=en(Ct(n))+"\u3001\u99C5\u3068\u5730\u9762\u3054\u3068\u5B87\u5B99\u3078\uFF01",ln.textContent="\u5730\u9762\u3054\u3068\u30C9\u30C3\u30AB\u30FC\u30F3\uFF01"}ln.hidden=!1,ki(ln,"hit"),kn(2530)}function ph(i){let e=Math.max(0,Math.ceil(i/1e3));return eh.firstChild.nodeValue!==String(e)&&(eh.firstChild.nodeValue=String(e)),eh.toggleAttribute("data-urgent",e<=3),e}function SM(i){if(Se.result){Vp(i);return}let e=ph(Se.deadline-i);e!==Se.secondsLeft&&e>0&&e<=3&&Sn("countdown"),Se.secondsLeft=e;let t=Math.min(i,Se.deadline);if(mM(t,tl.held()),i<Se.deadline&&Vp(i),Se.result)return;let n=Se.door.pending,s=Se.roof.pending;s&&n&&s.stroke.at<n.stroke.at?(Jc(t,s),Jc(t,n)):(Jc(t,n),Jc(t,s)),ze.current.jam?.opensAt<=Math.min(Date.now(),ze.current.deadlineAt)&&EM(t),i>=Se.deadline&&UM(i)}function Jc(i,e){e&&i>=e.stroke.at+Jn&&bM(i,e)}function Gp(i,e,t,n,s){let r=n-(i.lastDrop?.at??-1/0)<xo,o=i.advance;i.advance=fs(o+s*(r?5.8:-1.8),.14,1);let a=Math.min(1,Math.abs(i.advance-o)/s*.2);i.gait+=a*s*14;let c=(1-i.advance)*(t?.69:1.76);return{index:fh(t),drop:i.lastDrop,point:{x:e.x,y:t?e.y+.82+c*.38:.185,z:e.z+(t?c:.55+c),top:t,advance:i.advance,gait:i.gait,speed:a}}}function am(i){if(Ao=void 0,!St||!Pt)return;let e=fs((i-zp)/1e3,.001,.05);zp=i;let t=Vu.matches;Se&&SM(i),pe.warningAge=Se?.overloadSince===void 0?-1:i-Se.overloadSince,ur&&i>=ur&&(jc.hidden=!0,ur=0),_s&&i>=_s&&(_i.hidden=!0,_s=0),pe.breakage?.type==="roof"&&!pe.departure&&i-pe.breakage.at>=1100&&(ln.hidden=!0,ln.removeAttribute("data-roof-burst")),pe.jolt=Math.max(0,pe.jolt-e*3.4),St.prepare(i,e,pe,t,!!(Se&&!Se.result&&ze.upgrades.stack));let n=Se?.result?void 0:{index:fh(!1)},s;if(Se&&!Se.result){let l=St.gate(!1);n=Gp(Se.door,l,!1,i,e);let u=Se.roof.lastDrop;u&&i-u.at<yo&&(s=Gp(Se.roof,St.gate(!0),!0,i,e));let h=il(i);Pt.guide(l,h.onPlatform),sl(i,h),St.markDoorReach(l,zn.dataset.cue);let f=St.project(l.x,l.y+1.38,l.z);zn.style.left=fs(f.x,77,St.width-77)+"px",zn.style.top=fs(f.y,Math.min(Kp,lh),lh)+"px"}else Pt.guide(),St.signalDoor("small"),St.markDoorReach(null);let r=!t&&pe.hit&&i<pe.hit.at+34,o=r?pe.hit.poseAt:i,a=Se&&!Se.result?ze.current.jam:null;pe.repacking=a?1-fs((a.opensAt-Date.now())/(a.announced?em:Qp),0,1):0,Pt.frame(o,r?0:e,pe,t),Se&&!Se.result&&Qn.idle(i,pe.count),Qn.frame(i,t),St.draw(o,n,s,t);let c=Se&&!Se.result;if(vn.draw(i,St.width,St.height,c?pe.count:0,c?pe.strain:0,c?pe.boardingTier:0,t),!Uo.hidden){let l=i-$p;l>=2400?(Uo.hidden=!0,fm(!0)):t||tM(l,St.width,St.height)}(Se||i<ch)&&!Ao&&(Ao=requestAnimationFrame(am))}function kn(i=0){ch=Math.max(ch,performance.now()+i),Ao||(Ao=requestAnimationFrame(am))}function il(i){let e=_h(i-Se.startedAt,Se.claimed);for(let t of Se.claimed)t<e.firstId&&Se.claimed.delete(t);return e}function sl(i,e){let t=ze.current,n=!!Se.door.pending||i<Se.door.nextPush,s=t.jam,r=e.atDoor.length,o=Xu(t,ze.upgrades,r),a=s?"blocked":r?o.jam?"jam":o.group?"group":"small":"empty",c=en(Ct(pe.count+o.size)-Ct(pe.count)),l=o.jam?en(Ct(pe.count+o.room)-Ct(pe.count)):"",u={blocked:s?.announced?"\u8ECA\u5185\u653E\u9001\u4E2D":"\u30C9\u30A2\u304C\u3064\u304B\u3048\u305F",jam:"\u3053\u306E\u4E00\u56E3\u306F\u3064\u304B\u3048\u305D\u3046",group:"\u4ECA\u306A\u3089\u307E\u3068\u3081\u3066\u5165\u308B",empty:"\u4EBA\u304C\u6765\u308B\u306E\u3092\u5F85\u3064",small:"\u30C9\u30A2\u524D\u3092\u901A\u904E\u4E2D"},h=a==="blocked"?"\u5965\u3078\u8A70\u307E\u308B\u306E\u3092\u5F85\u3064":a==="jam"?"\u4E00\u56E3 "+c+" \uFF0F \u7A7A\u304D "+l:a==="group"||a==="small"?"\uFF0B"+c:"",f=n?"\u62BC\u3057\u8FBC\u307F\u4E2D":a==="empty"?"\u4EBA\u304C\u67A0\u306B\u5165\u3063\u305F\u3089\u62BC\u3059":a==="jam"?"\u62BC\u3057\u8FBC\u3080\u3068\u3064\u304B\u3048\u308B":"\u67A0\u306B\u3044\u308B\u4EBA\u3092\u62BC\u3059";if(sh.hidden=!!s,rh.hidden=!s,rh.disabled=!!s?.announced,Wp.hidden=i>=(Se.announcementUntil??0),zn.dataset.cue!==a&&(zn.dataset.cue=a,sh.dataset.cue=a),St.signalDoor(a),Pp.textContent!==u[a]&&(Pp.textContent=u[a]),Qu.textContent!==h&&(Qu.textContent=h,Qu.hidden=!h),Lp.textContent!==f&&(Lp.textContent=f),ze.upgrades.stack){let d=To(t,ze.upgrades)<=0;Kc.disabled!==d&&(Kc.disabled=d);let g=d?"\u5148\u306B\u8ECA\u5185\u3092\u57CB\u3081\u308B":Se.roof.pending?"\u4E57\u305B\u3066\u3044\u308B\u9014\u4E2D":t.loose&&!tl.held()?"\u4E57\u8ECA\u3092\u78BA\u5B9A\u4E2D":"\u96E2\u3059\u3068\u4E57\u8ECA\u78BA\u5B9A";Dp.textContent!==g&&(Dp.textContent=g)}}function cm(i,e){if(!Se||Se.result||i+Jn>Se.deadline)return;let t=e?Se.roof:Se.door;if(t.pending||i<t.nextPush)return;let n=ze.current,s=ze.upgrades;if(e?!s.stack||To(n,s)<=0:n.jam)return;let r=il(i);if(!e&&!r.atDoor.length){Mn.textContent="\u30C9\u30A2\u524D\u306E\u67A0\u306B\u4EBA\u304C\u6765\u305F\u3089\u62BC\u3057\u8FBC\u3081\u308B\u3002";return}let o=fh(e),a=St.gate(e),c=e?{amount:hp(n,s)}:Xu(n,s,r.atDoor.length);t.nextPush=i+cM[o];let l=!e&&!c.jam&&s.compress&&pe.strain>=.94,u={approach:Lu(a,e),contact:Du(a,e),top:e,tool:o,at:i};if(t.lastDrop=u,t.pending={stroke:u,gate:a,dent:l,figures:r.atDoor.length,...c},!e){Pt.prime(u,r.atDoor,a);for(let{id:h}of r.atDoor)Se.claimed.add(h)}sl(i,r),kn()}function bM(i,{stroke:e,gate:t,amount:n,dent:s,group:r,jam:o,packed:a,size:c,figures:l}){let{top:u,tool:h}=e,f=u?Se.roof:Se.door;f.pending=void 0;let d=ze.current,g=ze.upgrades,_=St.project(t.x,t.y+(u?-.31:1.05),t.z);if(o){pe.doorImpact={at:i,amount:0,fill:pe.cabinFill},d.jam={size:c,figures:l,opensAt:Date.now()+Qp,announced:!1},Pt.blockDoor(t,l),tm.reset(),Se.shoveLoad+=.26,pe.jolt=Math.min(2.2,pe.jolt+.98),el(),Cn(),vn.hit(i,_,"load",pe.count,"\u30AC\u30C4\u30C3\uFF01"),dh(i,"\u3064\u304B\u3048\u305F\uFF01","jam"),Mn.textContent="\u5965\u3078\u8A70\u307E\u308B\u306E\u3092\u5F85\u3064\u304B\u3001\u8ECA\u5185\u653E\u9001\u3067\u58F0\u3092\u304B\u3051\u3088\u3046\u3002",Sn("jam"),zi(),jn();return}if(u&&n===0){let y=fp(d,g);y&&(nl(),vn.clearBreakthrough()),Cn();let M=yi(-y);Pt.spill(y,pe,i),vn.hit(i,_,"roof"),Sn("roof"),Mn.textContent="\u4E0A\u306B\u7A4D\u3093\u3060\u4EBA\u304C\u5D29\u308C\u305F\u3002"+en(M)+"\u304C\u843D\u3061\u3001\u4E0A\u304B\u3089\u4E57\u305B\u3089\u308C\u308B\u4EBA\u6570\u3082\u6E1B\u3063\u305F\u3002",jn(),kn(1250);return}u?(d.loose+=n,Se.releasedAt=i):(d.cabin+=n,d.packed+=a,s&&(d.dents+=8)),Se.shoveLoad+=Sd(pM(),n)*(u?.38:1),el(),Cn(),u||(pe.doorImpact={at:i,amount:n,fill:pe.cabinFill});let m=en(yi(n)),p=pe.boardingTier;pe.jolt=fs(pe.jolt+.41+h*.12+Math.min(.44,(pe.count-100)/1800)+p*.075+(r?.43:0),0,2.2);let T=h===2?1:h===4?.76:.39;pe.hit={at:i,poseAt:e.at+Jn,force:T+p*.08+(r?.39:0)},vn.hit(i,_,r?"group":"load",pe.count,r?"\u30B4\u30B4\u30F3\uFF01":h===2?"\u30B4\u30F3\uFF01":h===4?"\u30C9\u30B9\u30F3\uFF01":"\u30C9\u30F3\uFF01"),jn(),Pt.board(n,pe,e),Sn("load",h),sm(i,_,m,r),Qn.drop(i,pe.count,u),Mn.textContent=u?"\u4E0A\u304B\u3089 "+m+"\u3002\u6307\u3092\u96E2\u3059\u3068\u4E57\u8ECA\u78BA\u5B9A\u3002":s?"\u8ECA\u5185\u306B "+m+"\u3002\u8ECA\u4F53\u304C\u6B6A\u3093\u3067\u8ECA\u5185\u306E\u4F59\u88D5\u304C\u6E1B\u3063\u305F\u3002":a?"\u4E00\u56E3\u307E\u308B\u3054\u3068 "+m+"\u3002\u5965\u307E\u3067\u8A70\u307E\u3063\u3066\u7A7A\u304D\u304C\u3067\u304D\u305F\u3002":r?"\u4E00\u56E3\u307E\u308B\u3054\u3068 "+m+"\u3092\u62BC\u3057\u8FBC\u3093\u3060\u3002":"\u8ECA\u5185\u306B "+m+"\u3092\u62BC\u3057\u8FBC\u3093\u3060\u3002",kn()}function TM(){let i=ze.current;if(!Se||Se.result||!i?.jam||i.jam.announced)return;let e=performance.now();e>=Se.deadline||(i.jam.announced=!0,Se.announcementUntil=e+2850,i.jam.opensAt=Math.min(i.jam.opensAt,Date.now()+em),_i.dataset.kind==="jam"&&(_i.hidden=!0,_s=0),ms&&(wo??=new Audio(ep),wo.currentTime=0,wo.play().catch(()=>{})),Sn("announce"),Qn.announce(e,i.cabin>=lr(i,ze.upgrades)*.86),Mn.textContent="\u8ECA\u5185\u653E\u9001\u300C\u8ECA\u5185\u4E2D\u307B\u3069\u307E\u3067\u3001\u304A\u8A70\u3081\u304F\u3060\u3055\u3044\u300D",sl(e,il(e)),jn())}function EM(i){let e=ze.current,{size:t}=e.jam,{amount:n,packed:s,left:r}=up(e,ze.upgrades);e.jam=null,e.cabin+=n,e.packed+=s,pe.repackedAt=i;let o=St.gate(!1),a={approach:Lu(o,!1),contact:Du(o,!1),top:!1,at:i-Jn};Cn();let c=en(yi(n));if(Pt.releaseDoor(n,n/t,pe,a),n){pe.doorImpact={at:i,amount:n,fill:pe.cabinFill};let l=St.project(o.x,o.y+1.05,o.z);vn.hit(i,l,"group",pe.count,"\u30B9\u30C3\u2026\uFF01"),sm(i,l,c,n===t),r&&dh(i,"+"+c,"load"),Sn("lock")}Mn.textContent=r===0?"\u5965\u306B\u8A70\u307E\u3063\u3066\u9053\u304C\u958B\u3044\u305F\u3002"+c+"\u304C\u4E57\u8ECA\u3002":n?"\u5165\u308C\u308B\u5206\u3060\u3051 "+c+"\u304C\u4E57\u8ECA\u3002\u6B8B\u308A\u306F\u6B21\u306E\u96FB\u8ECA\u3078\u3002":"\u5965\u307E\u3067\u6E80\u54E1\u3002\u3064\u304B\u3048\u3066\u3044\u305F\u4EBA\u306F\u6B21\u306E\u96FB\u8ECA\u3078\u3002",zi(),jn()}function AM(i){ih.replaceChildren();for(let e of Kn.records){let t=document.createElement("li");t.textContent=Eo(e.passengers)+(e.at===i.at&&e.passengers===i.passengers?"\uFF08\u4ECA\u56DE\uFF09":""),t.title=xi(e.passengers),ih.append(t)}ih.hidden=!Kn.records.length}function lm(i,e){let t=i.passengers,{reached:n}=Gd(t),s=t>=pi,r=t>=Bc;uh.hidden=!0,hr.toggleAttribute("data-cleared",s),We("heading").textContent=r?"\u4F1D\u8AAC\u9054\u6210":s?"\u76EE\u6A19\u9054\u6210":"\u8F38\u9001\u5B8C\u4E86\uFF01",We("note").hidden=!0;let o=We("record-note");o.textContent=(e===1&&t>0?"\u81EA\u5DF1\u30D9\u30B9\u30C8\u66F4\u65B0\uFF01":"")+(jp?"":" \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u8A18\u9332\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002"),o.hidden=!o.textContent;let a=Eo(t),c=We("final-passengers"),l=document.createElement("span"),u=document.createElement("span"),h=a.search(/[^0-9.,]/);l.className="score-number",l.textContent=a.slice(0,h),u.className="score-unit",u.textContent=a.slice(h),c.replaceChildren(l,u),c.title=xi(t);let f=l.textContent.match(/[.,]/g)?.length??0,g=(l.textContent.length-f)*.63+f*.26+u.textContent.length*.5+.06;c.style.setProperty("--score-fit",Math.min(1,3.12/g));let _=We("transport-progress");_.max=pi,_.value=Math.min(t,pi);let m=xi(pi);We("result-target").textContent=s?"\u76EE\u6A19 "+m:m+"\u307E\u3067 \u3042\u3068"+Eo(pi-t);let T=["\u300E"+document.title+"\u300F\u3067\u3001\u5408\u8A08"+a+"\u304C\u4E57\u308A\u8FBC\u307F\u307E\u3057\u305F\uFF01",uM,"#Web\u30B2\u30FC\u30E0"].join(`

`);ah.href=globalThis.AkashicCompletion.appendVerifiedPostToIntent("https://twitter.com/intent/tweet?"+new URLSearchParams({text:T}),"https://games.escape-safari.com/mada-noremasu/"),ah.hidden=!1;let y=We("comparison");if(n?.fiction)y.textContent=n.name+"\u306E\u77E5\u7684\u751F\u547D\u4F53\u306B\u5339\u6575\uFF01";else if(n?.space)y.textContent="\u5730\u7403\u306E\u5168\u4EBA\u53E3\u306B\u5230\u9054\uFF01";else if(n){let R=Math.floor(t/n.population);y.textContent=n.name+(R>=2?"\u306E\u4EBA\u53E3 "+Un.format(R)+"\u500D\u5206\uFF01":"\u306E\u4EBA\u53E3\u306B\u5339\u6575\uFF01")}else{let R=Math.floor(t/144);y.textContent=R?"\u6E80\u54E1\u306E\u901A\u52E4\u96FB\u8ECA "+Un.format(R)+"\u4E21\u5206\u3002":"\u8F38\u9001\u3067\u304D\u305F\u4E57\u5BA2\u306F0\u4EBA\u3002"}let M=We("next-comparison");y.hidden=!1,M.textContent=s?t>=zu?"1,000\u5104\u4EBA\u7A81\u7834\uFF01":r?"\u4F1D\u8AAC\u30E9\u30A4\u30F3 700\u5104\u4EBA\u9054\u6210":"\u4F1D\u8AAC\u30E9\u30A4\u30F3\u307E\u3067\u3042\u3068"+Eo(Bc-t):"",M.hidden=!s,Zp.hidden=!1,fr.textContent="\u65B0\u3057\u30444\u9023\u6226",Np.replaceChildren();for(let[R,w]of i.trips.entries()){let C=document.createElement("li"),I=document.createElement("strong");I.textContent=R+1+"\u4FBF";let x=w.crashed?"\u767A\u8ECA\u3067\u304D\u305A":Eo(Ct(w.people));C.append(I,x),Np.append(C)}oh.open=!1,oh.hidden=!1,AM(i)}function um(i){let e=i.at(-1),t={missed:"\u6642\u9593\u5207\u308C\u3067\u767A\u8ECA\u3067\u304D\u305A",crash:"\u8ECA\u4E21\u304C\u7206\u767A",scheduled:"\u5B9A\u523B\u767A\u8ECA",departure:"\u767A\u8ECA"},n=Xc(i),s=Mo(e.people);We("heading").textContent="\u7B2C"+i.length+"\u4FBF "+t[e.reason];let r=e.bonusCoins?"\uFF08\u4E57\u8ECA\u30DC\u30FC\u30CA\u30B9 \uFF0B"+Un.format(e.bonusCoins)+"\uFF09":"";We("note").textContent="\uFF0B"+Un.format(e.coins)+"\u30B3\u30A4\u30F3"+r,We("note").hidden=!1,We("trip-pushed").textContent=xi(s),We("trip-total").textContent=xi(n),uh.hidden=!1}function wM(){if(Se||!Pt)return;om(),Kn.series||(Kn.series=ze),ze.current??=xp();let i=ze.current,{shoveLoad:e,shoveAt:t}=i,n=performance.now(),s=Date.now(),r=Ju[ze.trips.length];i.deadlineAt||=s+r;let o=n+i.deadlineAt-s;Se={index:ze.trips.length+1,door:{advance:.14,gait:0,nextPush:0},roof:{advance:.14,gait:0,nextPush:0},pressureAt:Math.min(n,o),releasedAt:n,startedAt:o-r,deadline:o,claimed:new Set(i.claimed),shoveLoad:Pu(e,Math.min(s,i.deadlineAt)-t),highestTier:ku(Ct(qu(ze.current)))},pe.breakage=void 0,ln.removeAttribute("data-roof-burst"),Qc.classList.remove("roof-relief"),pe.departure=void 0,pe.hit=void 0,pe.doorImpact=void 0,pe.lockedAt=void 0,pe.repackedAt=void 0,pe.jolt=0,nl(),vn.clear(),Uo.hidden=!0,hr.removeAttribute("data-cleared"),uh.hidden=!0,ah.hidden=!0,oh.hidden=!0,We("next-comparison").hidden=!0,Cn(),Pt.reset(pe.count,pe),ze.current.jam&&Pt.blockDoor(St.gate(!1),ze.current.jam.figures),Qn.begin(n),nm(),jn(),yi(),Yp.textContent=Se.index+" / "+$n+"\u4FBF",Se.secondsLeft=ph(o-n),$c.dataset.state="playing",Ku(hh,Se.index===1?"start":"progress",{stage:"trip_"+Se.index,step:Se.index-1}),hr.hidden=!0;let a=!!ze.upgrades.stack;Kc.hidden=!a,Oi.toggleAttribute("data-roof-unlocked",a),Oi.hidden=!1,zn.hidden=!1,sl(n,il(n)),ln.hidden=!0,zi(),Mn.textContent="\u6D41\u308C\u3066\u304F\u308B\u4EBA\u304C\u30C9\u30A2\u524D\u306E\u67A0\u306B\u5165\u3063\u305F\u3089\u62BC\u3057\u8FBC\u3082\u3046\u3002",kn()}function hm(i,e){if(nm(),Wp.hidden=!0,wo?.pause(),Se.result=Ap(Kn,ze,i,e),jn(),Se.result.record){let t=Se.result.record.passengers>=pi;Ku(hh,t?"clear":"fail",{stage:"trip_"+$n,step:$n})}return Se.result}function UM(i){let e=ze.current,t=e.loose;e.jam&&Pt.releaseDoor(0,0,pe,{at:i}),e.jam=null,e.loose=0,Cn(),t&&Pt.spill(t,pe,i),yi(-t);let n=pe.count>=bo[Se.index-1],s=Vu.matches?220:n?650:490;pe.departure={at:i,duration:s,full:n},hm(pe.count,"scheduled"),Se.showAt=i+s,Oi.hidden=!0,zn.hidden=!0,Qn.clear(),nl(),vn.clear(),Bi.classList.add("departing"),Bi.toggleAttribute("data-full",n),ln.removeAttribute("data-roof-burst"),ln.textContent="\u5B9A\u523B\u767A\u8ECA\uFF01",ln.hidden=!1,ki(ln,"hit"),Sn(n?"full":"depart"),kn(s)}function CM(i){let{trip:e,record:t,rank:n}=i,s=ze.trips;Se=void 0,Qn.clear(),vn.clear(),pe.breakage=void 0,pe.warningAge=-1,Bi.classList.remove("exploding","departing"),Bi.removeAttribute("data-full"),ln.hidden=!0,Oi.hidden=!0,zn.hidden=!0;let r=!!(t&&t.passengers>=pi);t?(lm(t,n),ze=$u(),r&&($p=performance.now(),Uo.hidden=!1,Sn("clear"))):(um(s),Zp.hidden=!0,fr.textContent="\u7B2C"+(s.length+1)+"\u4FBF\u3078"),$c.dataset.state=t?"finished":"between",Cn(),zi(),e.crashed&&Pt.reset(0,pe),yi(),Mn.textContent=t?"\u6B21\u306E4\u9023\u6226\u306B\u5411\u3051\u3066\u88C5\u5099\u3068\u30B3\u30A4\u30F3\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\u3002":"\u6B21\u306E\u4FBF\u306B\u5411\u3051\u3066\u88C5\u5099\u3092\u5F37\u5316\u3067\u304D\u307E\u3059\u3002",r?kn(2450):fm(!!t)}function fm(i){hr.hidden=!1,hr.scrollTop=0,rM.scrollTop=0;let e=We("heading");pe.departure?.full?ki(e,"score-pop"):e.classList.remove("score-pop"),(i?e:fr).focus({preventScroll:!0}),kn(500)}rh.addEventListener("click",TM);Xp.addEventListener("click",vM);rm();fr.addEventListener("click",wM);try{St=kd(Bi),Pt=Qd(St),Qn=np(We("passenger-lines"),St,Pt),Cn(),yi(),Pt.reset(pe.count,pe);let i=new ResizeObserver(()=>{Oi.hidden||(Kp=ju.offsetTop+ju.offsetHeight+zn.offsetHeight+7,lh=Oi.offsetTop-7),kn()});for(let e of[Bi,ju,Oi,zn])i.observe(e);kn(400)}catch(i){console.error(i),We("note").textContent="\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u30673D\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002WebGL\u304C\u4F7F\u3048\u308B\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",fr.disabled=!0}zi();Rp(hh);Mn.textContent="1\u4E21\u306E\u5B9A\u54E1\u306F "+144+"\u4EBA\u3002";if(Pt&&Kn.series){let i=ze.trips.length+1;Yp.textContent=i+" / "+$n+"\u4FBF",ph(ze.current?.deadlineAt?ze.current.deadlineAt-Date.now():Ju[i-1]),$c.dataset.state=ze.current?"ready":"between",ze.current?We("note").textContent="\u3053\u3053\u307E\u3067 "+xi(Xc(ze.trips))+"\u3092\u8F38\u9001\u3002":ze.trips.length&&um(ze.trips),fr.textContent=ze.current?"\u7B2C"+i+"\u4FBF\u3092\u518D\u958B":"\u7B2C"+i+"\u4FBF\u3078"}else Pt&&Kn.latest&&($c.dataset.state="finished",lm(Kn.latest));})();
