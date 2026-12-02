(()=>{var Kp=Object.create;var lh=Object.defineProperty;var jp=Object.getOwnPropertyDescriptor;var Qp=Object.getOwnPropertyNames;var em=Object.getPrototypeOf,tm=Object.prototype.hasOwnProperty;var nm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var im=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Qp(e))!tm.call(i,s)&&s!==t&&lh(i,s,{get:()=>e[s],enumerable:!(n=jp(e,s))||n.enumerable});return i};var sm=(i,e,t)=>(t=i!=null?Kp(em(i)):{},im(e||!i||!i.__esModule?lh(t,"default",{value:i,enumerable:!0}):t,i));var mp=nm((B1,fs)=>{(function(e){"use strict";if(!e)return;if(e.AkashicTelemetry){try{typeof fs=="object"&&fs.exports&&(fs.exports=e.AkashicTelemetry)}catch{}return}let t="G-G9MYW7GEC1",n="akashic-ga4-gtag-loader",s="https://www.googletagmanager.com/gtag/js?id="+t,r=30*1e3,o=5*1e3,a=15*1e3,c="akashic:game-telemetry:v3:",l="akashic-game-telemetry-v1",u=null,h="akashic-game-telemetry-v3:",f=300*1e3,d=1e6,g=/^[A-Za-z0-9][A-Za-z0-9._:-]{0,63}$/,_=Object.create(null),m=null,p=!1,A=!1,x=!1,M=!1,P=0,C=null,w=null,L=D();function y(S,T){try{return S()}catch{return T}}function v(S){return typeof S=="string"&&g.test(S)?S:null}function D(){let S=y(function(){return new Uint8Array(16)},null);if(!S)return null;if(!y(function(){return!e.crypto||typeof e.crypto.getRandomValues!="function"?!1:(e.crypto.getRandomValues(S),!0)},!1)){P+=1;let $=(z()^P*2654435769)>>>0;for(let q=0;q<S.length;q+=1){$=Math.imul($^$>>>16,73244475)+655360001>>>0;let Oe=y(function(){return Math.floor(Math.random()*256)},0);S[q]=($^Oe)&255}}S[6]=S[6]&15|64,S[8]=S[8]&63|128;let F=[];for(let $=0;$<S.length;$+=1)F.push((S[$]+256).toString(16).slice(1));return F.slice(0,4).join("")+"-"+F.slice(4,6).join("")+"-"+F.slice(6,8).join("")+"-"+F.slice(8,10).join("")+"-"+F.slice(10,16).join("")}function z(){return y(function(){return Date.now()},0)}function U(){return y(function(){return e.performance&&typeof e.performance.now=="function"?e.performance.now():Date.now()},0)}function N(){return y(function(){let S=e.document;return!S||S.visibilityState!=="hidden"&&S.hidden!==!0},!1)}function k(S){let T=y(function(){return e.URLSearchParams||URLSearchParams},null);return typeof T!="function"?S?null:new URLSearchParams(""):y(function(){return new T(S||"")},null)}function V(S){let T=!1;return S?(S.forEach(function(F,$){let q=String($).toLowerCase().replace(/[^a-z0-9]/g,""),Oe=String(F).trim().toLowerCase();/^(debug|preview|qa|test|testing|e2e|automation|playwright|selenium|webdriver)/.test(q)&&(T=!0),/^(mode|env|environment|build|target)$/.test(q)&&/^(debug|preview|qa|test|testing|e2e|automation)$/.test(Oe)&&(T=!0)}),T):!0}function Z(){return y(function(){let S=e.location,T=e.navigator;return!(!S||S.hostname!=="games.escape-safari.com"||S.protocol!=="https:"||!T||T.webdriver!==!1||V(k(S.search||""))||["__AKASHIC_DEBUG__","__AKASHIC_PREVIEW__","__AKASHIC_QA__","__AKASHIC_TEST__","__E2E__","__PLAYWRIGHT__"].some(function($){return!!e[$]}))},!1)}function H(){return M&&Z()}function J(S){return typeof S!="string"||!S?null:y(function(){let T=e.URL||URL,F=new T(S);if(F.protocol!=="http:"&&F.protocol!=="https:")return null;let $=F.origin+F.pathname;return $.length<=512?$:null},null)}function oe(){return y(function(){let S=e.location;if(!S)return null;let T=typeof S.href=="string"?S.href:null;return!T&&S.protocol&&S.host&&(T=S.protocol+"//"+S.host+(S.pathname||"/")),J(T)},null)}function ve(){return y(function(){let S=e.document&&e.document.referrer;return J(S)},null)}function Pe(){return y(function(){let S=e.location,T=k(S&&S.search);if(!T)return{};let F={},$={utm_source:["source","campaign_source"],utm_medium:["medium","campaign_medium"],utm_campaign:["campaign","campaign_name"],utm_content:["content","campaign_content"]};return Object.keys($).forEach(function(q){let Oe=v(T.get(q));Oe&&(F[q]=Oe,$[q].forEach(function(E){F[E]=Oe}))}),F},{})}function qe(S){S.page_location=oe()||"",S.page_referrer=ve()||"";let T=Pe();return Object.keys(T).forEach(function(F){S[F]=T[F]}),S}function Qe(){return qe({send_page_view:!1,allow_google_signals:!1,allow_ad_personalization_signals:!1})}function Je(S){return S<30?"0-30s":S<60?"30-60s":S<120?"1-2m":S<300?"2-5m":S<600?"5-10m":S<1200?"10-20m":"20m+"}function ie(){return{generation:D(),started:!1,cleared:!1,failed:!1,playId:null,observationSeq:0,paused:!0,resumeArmed:!1,timeOwner:!1,activeMs:0,lastSampleAt:null,lastCheckpointActiveMs:0,stage:"playing",step:0,hints:0,wrongAnswers:0,checkpoints:0}}function ne(S,T){if(typeof S!="string")return null;let F=JSON.parse(S);if(!F||F.schema!==1||F.game_id!==T||!v(F.generation)||typeof F.joinable!="boolean"||!["pending","playing","cleared","failed"].includes(F.status)||!Number.isSafeInteger(F.observation_seq)||F.observation_seq<0||!Number.isFinite(F.active_ms)||F.active_ms<0||!v(F.stage)||!Number.isSafeInteger(F.step)||F.step<0||!Number.isFinite(F.last_checkpoint_active_ms)||F.last_checkpoint_active_ms<0)return null;let $=F.play_id===null?null:v(F.play_id);if(F.status!=="pending"&&!$||F.status==="pending"&&$)return null;let q=null;if(F.time_owner!==null){if(!F.time_owner||!v(F.time_owner.document_id)||!Number.isFinite(F.time_owner.lease_until)||F.time_owner.lease_until<0)return null;q={document_id:F.time_owner.document_id,lease_until:F.time_owner.lease_until}}return{schema:1,game_id:T,generation:F.generation,joinable:F.joinable,play_id:$,observation_seq:F.observation_seq,status:F.status,stage:F.stage,step:F.step,active_ms:F.active_ms,last_checkpoint_active_ms:F.last_checkpoint_active_ms,hints:Number.isSafeInteger(F.hints)&&F.hints>=0?F.hints:0,wrong_answers:Number.isSafeInteger(F.wrong_answers)&&F.wrong_answers>=0?F.wrong_answers:0,checkpoints:Number.isSafeInteger(F.checkpoints)&&F.checkpoints>=0?F.checkpoints:0,time_owner:q}}function be(S,T,F){let $=S.state;return{schema:1,game_id:S.gameId,generation:T,joinable:!!F,play_id:null,observation_seq:0,status:"pending",stage:v($.stage)||"playing",step:$.step,active_ms:0,last_checkpoint_active_ms:0,hints:0,wrong_answers:0,checkpoints:0,time_owner:null}}function Ee(S){let T=ie();return T.generation=S.generation,T.started=S.status!=="pending",T.cleared=S.status==="cleared",T.failed=S.status==="failed",T.playId=S.play_id,T.observationSeq=S.observation_seq,T.paused=T.started,T.resumeArmed=T.started,T.activeMs=S.active_ms,T.lastCheckpointActiveMs=S.last_checkpoint_active_ms,T.stage=S.stage,T.step=S.step,T.hints=S.hints,T.wrongAnswers=S.wrong_answers,T.checkpoints=S.checkpoints,T}function we(S){return H()?y(function(){let T=e.localStorage,F=e.navigator&&e.navigator.locks;if(!e.indexedDB||!T||typeof T.getItem!="function"||typeof T.setItem!="function"||!F||typeof F.request!="function")return{enabled:!1,record:null};let $=T.getItem(c+S),q=null;if(typeof $=="string")try{q=ne($,S)}catch{q=null}return{enabled:!0,storage:T,locks:F,record:q}},{enabled:!1,record:null}):{enabled:!1,record:null}}function pe(S){return Math.floor(Math.max(0,S.activeMs)/1e3)}function Ce(S,T){if(!S.started||S.cleared||S.failed||S.paused||!S.timeOwner||!T&&!N())return;let F=U();if(S.lastSampleAt===null){S.lastSampleAt=F;return}let $=F-S.lastSampleAt;S.lastSampleAt=F,Number.isFinite($)&&$>0&&(S.activeMs+=Math.min($,f))}function I(S,T,F){let $=Math.floor(Math.max(0,T.active_ms)/1e3),q={send_to:t,telemetry_version:1,game_id:S.gameId,play_id:T.play_id,observation_seq:T.observation_seq,game_stage:v(T.stage)||"playing",game_step:Number.isInteger(T.step)&&T.step>=0?T.step:0,active_seconds:$,elapsed_bucket:Je($),play_status:F};return S.revision&&(q.game_revision=S.revision),qe(q)}function ee(){return y(function(){let S=e.document;if(!S)return!1;if(typeof S.getElementById=="function"&&S.getElementById(n))return!0;if(typeof S.getElementsByTagName!="function")return!1;let T=S.getElementsByTagName("script");return Array.from(T||[]).some(function(F){let $=F&&(F.src||typeof F.getAttribute=="function"&&F.getAttribute("src"));return typeof $=="string"&&$.indexOf("https://www.googletagmanager.com/gtag/js")===0&&$.indexOf("id="+t)!==-1})},!1)}function re(){if(x||ee()){x=!0;return}y(function(){let S=e.document;if(!S||typeof S.createElement!="function")return;let T=S.head||S.documentElement||S.body;if(!T||typeof T.appendChild!="function")return;let F=S.createElement("script");F.id=n,F.async=!0,F.src=s,x=!0,T.appendChild(F)},void 0)}function Q(S,T){return y(function(){let F=e.dataLayer;if(!Array.isArray(F))return null;for(let $=0;$<F.length;$+=1){let q=F[$];if(q&&q[0]===S&&(T===void 0||q[1]===T))return q}return null},null)}function j(S,T){return Q(S,T)!==null}function he(S,T){return y(function(){if(!S)return!1;let F=S[2]&&typeof S[2]=="object"?Object.assign({},S[2]):{};return Object.keys(T).forEach(function($){F[$]=T[$]}),S[2]=F,!0},!1)}function ue(){if(!H())return null;let S=y(function(){return e.gtag},null);if(typeof S!="function"&&(S=y(function(){if(e.gtag!==void 0)return null;let F=e.dataLayer;if(F===void 0&&(F=[],e.dataLayer=F),!Array.isArray(F))return null;let $=function(){F.push(arguments)};return e.gtag=$,e.gtag!==$?null:$},null)),typeof S!="function")return null;if(!p){p=!0;let T=Qe();y(function(){S("set",Object.assign({},T))},void 0),!j("js")&&!A&&(A=!0,y(function(){S("js",new Date)},void 0));let F=Q("config",t);F?he(F,T):y(function(){S("config",t,T)},void 0)}return re(),S}function _e(S){let T={send_to:t,telemetry_version:1,game_id:S.gameId};return S.revision&&(T.game_revision=S.revision),qe(T)}function Ye(S){if(S.pageViewed)return!1;let T=ue();if(!T)return!1;let F=_e(S);return S.pageViewed=!0,y(function(){return T("event","page_view",F),!0},!1)}function De(S){return Object.assign({},S,{time_owner:S.time_owner?Object.assign({},S.time_owner):null})}function R(S,T,F){F.setItem(c+S.gameId,JSON.stringify(T))}function b(S,T,F){if(!F.visibleAt)return!1;let $=z();return S.time_owner&&S.time_owner.document_id===L&&S.time_owner.lease_until>F.observedWall?(S.time_owner.lease_until=$+a,T.state.timeOwner=!0,T.timeOwner=!0,!1):S.time_owner&&S.time_owner.lease_until>F.observedWall?!1:(S.time_owner={document_id:L,lease_until:$+a},T.state.timeOwner=!0,T.timeOwner=!0,T.timeSampleAt=F.observedAt,!0)}function W(S,T,F,$){if(!S.time_owner||S.time_owner.document_id!==L||S.time_owner.lease_until<=$.observedWall)return!1;let q=T.timeSampleAt;if(q!==null&&(F||$.visibleAt)){let Oe=$.observedAt-q;Number.isFinite(Oe)&&Oe>0&&(S.active_ms+=Math.min(Oe,f))}return T.timeSampleAt=$.visibleAt?$.observedAt:null,S.time_owner.lease_until=z()+a,!0}function te(S,T){T.hasStage&&T.stage&&(S.stage=T.stage),T.hasStep&&Number.isSafeInteger(T.step)&&T.step>=0&&(S.step=Math.min(d,T.step))}function ae(S,T,F){return!S.play_id||!Number.isSafeInteger(S.observation_seq+1)?null:(S.observation_seq+=1,{name:T,status:F,record:De(S)})}function se(S,T,F){let $=F.getItem(c+S.gameId),q=null;if(typeof $=="string")try{q=ne($,S.gameId)}catch{q=null}if(T.kind==="initialize")return q?q.generation===T.generation?{record:De(q),cacheGeneration:T.generation,bindGeneration:!0}:!S.generationBound&&q.joinable?{record:De(q),cacheGeneration:q.generation,bindGeneration:!0}:{stale:!0}:(q=be(S,T.generation,!0),R(S,q,F),{record:De(q),cacheGeneration:T.generation,bindGeneration:!0});if(T.kind==="reset"){if(q&&q.generation!==T.generation)return{stale:!0};let Y=null;q&&q.status==="playing"&&q.play_id&&(q.time_owner&&q.time_owner.document_id===L&&W(q,S,!1,T),q.status="reset",q.time_owner=null,Y=ae(q,"game_reset","reset"));let K=be(S,T.nextGeneration,!1);return R(S,K,F),{record:K,cacheGeneration:T.nextGeneration,event:Y}}if(q){if(q.generation!==T.generation)return{stale:!0}}else{if(T.kind!=="start")return null;q=be(S,T.generation,!0)}if(T.kind==="start"){if((T.hasStage||T.hasStep)&&te(q,T),q.status==="pending"){if(q.play_id=D(),!q.play_id)return null;q.status="playing",q.time_owner=null,T.visibleAt&&b(q,S,T);let X=ae(q,"game_start","playing");return R(S,q,F),{record:De(q),cacheGeneration:T.generation,event:X}}if(q.status!=="playing")return null;let K=b(q,S,T)?ae(q,"game_resume","playing"):null;return R(S,q,F),{record:De(q),cacheGeneration:T.generation,event:K}}if(q.status!=="playing")return null;if(T.kind==="pause"){if(!q.time_owner||q.time_owner.document_id!==L)return null;W(q,S,!0,T),q.time_owner=null;let Y=ae(q,"game_pause","playing");return R(S,q,F),{record:De(q),cacheGeneration:T.generation,event:Y}}if(T.kind==="resume"){if(!b(q,S,T))return null;let K=ae(q,"game_resume","playing");return R(S,q,F),{record:De(q),cacheGeneration:T.generation,event:K}}if(T.kind==="heartbeat"){let Y=q.time_owner&&q.time_owner.document_id,K=b(q,S,T),X=!!(q.time_owner&&q.time_owner.document_id===L);X&&W(q,S,!1,T);let me=null;return K&&Y!==L?me=ae(q,"game_resume","playing"):X&&q.active_ms-q.last_checkpoint_active_ms>=r&&(q.checkpoints+=1,q.last_checkpoint_active_ms=q.active_ms,me=ae(q,"game_checkpoint","playing")),X||me?(R(S,q,F),{record:De(q),cacheGeneration:T.generation,event:me}):null}if(T.kind==="clear"||T.kind==="fail"){(T.hasStage||T.hasStep)&&te(q,T),q.time_owner&&q.time_owner.document_id===L&&W(q,S,!1,T),q.status=T.kind==="clear"?"cleared":"failed",q.time_owner=null;let Y=ae(q,T.kind==="clear"?"game_clear":"game_fail",T.kind==="clear"?"cleared":"failed");return R(S,q,F),{record:De(q),cacheGeneration:T.generation,event:Y}}(T.hasStage||T.hasStep)&&te(q,T),b(q,S,T),q.time_owner&&q.time_owner.document_id===L&&W(q,S,!1,T),T.kind==="hint"?q.hints+=1:T.kind==="wrong"?q.wrong_answers+=1:T.kind==="checkpoint"&&(q.checkpoints+=1,q.last_checkpoint_active_ms=q.active_ms);let E={progress:"game_progress",hint:"game_hint",wrong:"game_wrong_answer",checkpoint:"game_checkpoint"}[T.kind];if(!E)return null;let G=ae(q,E,"playing");return R(S,q,F),{record:De(q),cacheGeneration:T.generation,event:G}}function Ne(S,T,F){if(S.generation!==F)return;let $=S.state;$.generation=T.generation,$.started=T.status!=="pending",$.cleared=T.status==="cleared",$.failed=T.status==="failed",$.playId=T.play_id,$.observationSeq=T.observation_seq,$.activeMs=T.active_ms,$.lastCheckpointActiveMs=T.last_checkpoint_active_ms,$.stage=T.stage,$.step=T.step,$.hints=T.hints,$.wrongAnswers=T.wrong_answers,$.checkpoints=T.checkpoints,S.timeOwner=!!(T.time_owner&&T.time_owner.document_id===L),$.timeOwner=S.timeOwner,(!S.timeOwner||!N()||$.paused)&&(S.timeSampleAt=null,$.lastSampleAt=null)}function Me(S,T){if(!T||!H())return;let F=ue();F&&y(function(){F("event",T.name,I(S,T.record,T.status))},void 0)}function ze(){return u||(u=new Promise(function(S,T){let F=e.indexedDB.open(l,1);F.addEventListener("upgradeneeded",function(){F.result.createObjectStore("records")}),F.addEventListener("error",function(){T(new Error("Telemetry database unavailable"))}),F.addEventListener("blocked",function(){T(new Error("Telemetry database blocked"))}),F.addEventListener("success",function(){let $=F.result;$.addEventListener("versionchange",function(){$.close()}),S($)})})),u}async function Fe(S,T){let F=await ze();return new Promise(function($,q){let Oe=F.transaction(["records"],"readwrite",{durability:"strict"});if(Oe.durability!=="strict"){Oe.abort(),q(new Error("Durable telemetry transactions unavailable"));return}let E=Oe.objectStore("records"),G=E.get(S.gameId),Y=null,K=null;G.addEventListener("success",function(){try{let X=G.result===void 0?S.storage.getItem(c+S.gameId):G.result;if(G.result!==void 0&&!ne(X,S.gameId))throw new Error("Invalid durable telemetry record");let me={getItem:function(){return X},setItem:function(Ie,Ve){K=Ve,E.put(Ve,S.gameId)}};Y=se(S,T,me),G.result===void 0&&K===null&&Y&&Y.record&&me.setItem(null,JSON.stringify(Y.record))}catch{Oe.abort()}}),Oe.addEventListener("abort",function(){q(new Error("Telemetry transaction aborted"))}),Oe.addEventListener("complete",function(){K!==null&&y(function(){S.storage.setItem(c+S.gameId,K)},void 0),$(Y)})})}function de(S,T){let F=S.generationBound?null:S.initialBinding,$=T.generation||S.generation;T.generation=$,T.binding=F,T.stage=v(T.stage),T.observedAt=U(),T.observedWall=z(),T.visibleAt=N();let q=S.queue.then(function(){return!H()||!S.persistenceEnabled?null:(T.binding&&(T.generation=T.binding.generation),S.locks.request(h+S.gameId,{mode:"exclusive"},function(){return H()?Fe(S,T):null}))}).then(function(Oe){if(Oe){if(Oe.stale){S.stale=!0,S.timeOwner=!1,S.state.timeOwner=!1;return}Oe.bindGeneration&&T.binding&&(T.binding.generation=Oe.cacheGeneration,T.binding.bound=!0,S.generation===$&&(S.generation=Oe.cacheGeneration,S.generationBound=!0)),Oe.record&&Ne(S,Oe.record,Oe.cacheGeneration||T.generation||$),Me(S,Oe.event),T.kind==="initialize"&&Oe.record&&Oe.record.status==="playing"&&B(S)}});return S.queue=q.catch(function(){S.persistenceEnabled=!1,S.timeOwner=!1,S.state.timeOwner=!1}),S.queue}function Se(S,T,F,$){let q=S.state;if(S.persistenceEnabled){let E={game_start:"start",game_progress:"progress",game_hint:"hint",game_wrong_answer:"wrong",game_checkpoint:"checkpoint",game_pause:"pause",game_resume:"resume",game_clear:"clear",game_fail:"fail"}[T];return E?(de(S,{kind:E,status:F,generation:S.generation,stage:q.stage,step:q.step,hasStage:!!($&&$.hasStage),hasStep:!!($&&$.hasStep),finalSample:E==="pause"}),!0):!1}return M||(q.playId||(q.playId=D()),!q.playId||!Number.isSafeInteger(q.observationSeq+1))||(q.observationSeq+=1),!1}function Ze(){C!==null&&(y(function(){typeof e.clearTimeout=="function"&&e.clearTimeout(C)},void 0),C=null,w=null)}function He(S){return m===S&&S.state.started&&!S.state.cleared&&!S.state.failed&&!S.state.paused&&N()}function Te(S){Ze(),!(!e.document||!He(S)||typeof e.setTimeout!="function")&&(w=S,C=y(function(){return e.setTimeout(function(){C=null;let T=w;if(w=null,!T||!He(T)){T&&m===T&&T.state.started&&!T.state.cleared&&!T.state.failed&&!N()&&Le(T);return}T.persistenceEnabled?de(T,{kind:"heartbeat",generation:T.generation,stage:T.state.stage,step:T.state.step}):M||(Ce(T.state),T.state.activeMs-T.state.lastCheckpointActiveMs>=r&&(T.state.checkpoints+=1,T.state.lastCheckpointActiveMs=T.state.activeMs,Se(T,"game_checkpoint","playing"))),Te(T)},o)},null),C===null&&(w=null))}function Le(S){if(m!==S)return!1;let T=S.state;return!T.started||T.cleared||T.failed||T.paused?!1:(S.persistenceEnabled||Ce(T,!0),T.paused=!0,S.persistenceEnabled||(T.lastSampleAt=null),Ze(),Se(S,"game_pause","playing"),!0)}function B(S){if(m!==S)return!1;let T=S.state;return!T.started||T.cleared||T.failed||!T.paused||!N()?!1:(T.paused=!1,T.resumeArmed=!0,S.persistenceEnabled||(T.timeOwner=!0,S.timeOwner=!0,T.lastSampleAt=U()),Se(S,"game_resume","playing"),Te(S),!0)}function le(S,T){!T||typeof T!="object"&&typeof T!="function"||y(function(){let F=v(T.stage);F&&(S.stage=F);let $=T.step;typeof $=="number"&&Number.isFinite($)&&$>=0&&(S.step=Math.min(d,Math.floor($)))},void 0)}function xe(S){return y(function(){return!S||typeof S!="object"?{hasStage:!1,hasStep:!1}:{hasStage:!!v(S.stage),hasStep:typeof S.step=="number"&&Number.isFinite(S.step)&&S.step>=0}},{hasStage:!1,hasStep:!1})}function Re(S,T,F){let $={};return S&&typeof S=="object"?($.stage=S.stage,$.step=S.step,S.generation!==void 0&&($.generation=S.generation)):typeof S=="string"&&($.stage=S),typeof T=="number"&&($.step=T),F!==void 0&&($.generation=F),$}function ge(S,T){if(m!==S||T&&T.generation!==void 0&&v(T.generation)!==S.generation)return!1;let F=S.state;return le(F,T),F.cleared||F.failed?!1:F.started?(F.resumeArmed=!0,F.paused?B(S):!1):(F.started=!0,F.paused=!N(),F.resumeArmed=!0,S.persistenceEnabled||(F.timeOwner=!0,S.timeOwner=!0,F.lastSampleAt=F.paused?null:U()),F.lastCheckpointActiveMs=F.activeMs,Se(S,"game_start","playing",xe(T)),Te(S),!0)}function ce(S,T){return m!==S||T&&T.generation!==void 0&&v(T.generation)!==S.generation?!1:(ke(S),le(S.state,T),ge(S,T))}function ke(S){if(m!==S)return!1;let T=S.state,F=S.generation,$=D();return $?(Ze(),S.generation=$,S.generationBound=!0,S.state=ie(),S.state.generation=$,S.persistenceEnabled?de(S,{kind:"reset",generation:F,nextGeneration:$,stage:T.stage,step:T.step}):!M&&T.started&&!T.cleared&&!T.failed&&(T.playId||(T.playId=D()),T.playId&&Number.isSafeInteger(T.observationSeq+1)&&(T.observationSeq+=1)),!0):!1}function Ke(S,T,F){if(m!==S||typeof T!="string")return!1;if(F&&typeof F=="object"&&Object.prototype.hasOwnProperty.call(F,"generation")){let Oe=v(F.generation);if(!Oe||Oe!==S.generation)return!1}if(!Object.prototype.hasOwnProperty.call(mt,T))return!1;let $=mt[T];le(S.state,F);let q=S.state;return $==="start"?ge(S,F):$==="restart"?ce(S,F):$==="reset"?ke(S):$==="pause"?Le(S):$==="resume"?(q.resumeArmed=!0,B(S)):$==="clear"||$==="fail"?!q.started||q.cleared||q.failed?!1:(!S.persistenceEnabled&&!q.paused&&N()&&Ce(q),q.cleared=$==="clear",q.failed=$==="fail",q.paused=!1,S.persistenceEnabled||(q.lastSampleAt=null,q.timeOwner=!1),Ze(),Se(S,$==="clear"?"game_clear":"game_fail",$==="clear"?"cleared":"failed",xe(F)),!0):$==="progress"&&!q.started||!q.started||q.cleared||q.failed||q.paused?!1:(S.persistenceEnabled||Ce(q),$==="progress"?Se(S,"game_progress","playing",xe(F)):$==="hint"?(q.hints+=1,Se(S,"game_hint","playing",xe(F))):$==="wrong"?(q.wrongAnswers+=1,Se(S,"game_wrong_answer","playing",xe(F))):$==="checkpoint"&&(q.checkpoints+=1,q.lastCheckpointActiveMs=q.activeMs,Se(S,"game_checkpoint","playing",xe(F))),$==="checkpoint"&&Te(S),!0)}let mt={start:"start",game_start:"start",progress:"progress",game_progress:"progress",clear:"clear",game_clear:"clear",fail:"fail",game_fail:"fail",hint:"hint",game_hint:"hint",wrong:"wrong",wrong_answer:"wrong",game_wrong_answer:"wrong",restart:"restart",reset:"reset",game_reset:"reset",checkpoint:"checkpoint",game_checkpoint:"checkpoint",pause:"pause",game_pause:"pause",resume:"resume",game_resume:"resume"};function ft(S){let T=S.state;m===S&&!S.persistenceEnabled&&Ce(T);let F=pe(T);return{gameId:S.gameId,revision:S.revision||null,generation:S.generation,started:T.started,cleared:T.cleared,failed:T.failed,play_id:T.playId,observation_seq:T.observationSeq,paused:T.started&&!T.cleared&&T.paused,play_status:T.cleared?"cleared":T.failed?"failed":T.started?"playing":"not_started",stage:v(T.stage)||"playing",step:Number.isInteger(T.step)&&T.step>=0?T.step:0,active_seconds:F,elapsed_bucket:Je(F),hint_count:T.hints,wrong_count:T.wrongAnswers,checkpoint_count:T.checkpoints}}function Rt(S,T,F){return y(function(){return T(S)},F)}let an={track:function(){return!1},start:function(){return!1},progress:function(){return!1},clear:function(){return!1},fail:function(){return!1},hint:function(){return!1},wrong:function(){return!1},restart:function(){return!1},reset:function(){return!1},checkpoint:function(){return!1},snapshot:function(){return null},flush:function(){return Promise.resolve()}};function To(S,T,F,$){let q={gameId:S,revision:T,state:F,generation:F.generation,generationBound:!!$.record,initialBinding:{generation:F.generation,bound:!!$.record},persistenceEnabled:$.enabled,storage:$.storage||null,locks:$.locks||null,queue:Promise.resolve(),timeOwner:!1,timeSampleAt:null,pageViewed:!1,api:null};return q.api={gameId:S,track:function(Oe,E){return Rt(q,function(G){return Ke(G,Oe,E)},!1)},start:function(Oe,E,G){return Rt(q,function(Y){return ge(Y,Re(Oe,E,G))},!1)},progress:function(Oe,E,G){return Rt(q,function(Y){return Ke(Y,"progress",Re(Oe,E,G))},!1)},clear:function(Oe,E,G){return Rt(q,function(Y){return Ke(Y,"clear",Re(Oe,E,G))},!1)},fail:function(Oe,E,G){return Rt(q,function(Y){return Ke(Y,"fail",Re(Oe,E,G))},!1)},hint:function(Oe,E,G){return Rt(q,function(Y){return Ke(Y,"hint",Re(Oe,E,G))},!1)},wrong:function(Oe,E,G){return Rt(q,function(Y){return Ke(Y,"wrong",Re(Oe,E,G))},!1)},restart:function(Oe,E,G){return Rt(q,function(Y){return ce(Y,Re(Oe,E,G))},!1)},reset:function(){return Rt(q,ke,!1)},checkpoint:function(Oe,E,G){return Rt(q,function(Y){return Ke(Y,"checkpoint",Re(Oe,E,G))},!1)},snapshot:function(){return Rt(q,ft,null)},flush:async function(){let Oe;do Oe=q.queue,await Oe;while(Oe!==q.queue)}},q}function ti(S){if(m===S){S.state.started&&!S.state.cleared&&!S.state.failed&&S.state.paused&&N()&&B(S);return}m&&Le(m),Ze(),m=S,S.state.started&&!S.state.cleared&&!S.state.failed&&S.state.paused&&N()&&B(S)}function ur(S){return y(function(){return S&&typeof S=="object"?S:{}},{})}function hr(S){return y(function(){S=ur(S);let T=v(S.gameId);if(!T)return an;let F=v(S.revision),$=_[T];if($)!$.revision&&F&&($.revision=F);else{let q=we(T),Oe=q.record?Ee(q.record):ie();$=To(T,F,Oe,q),_[T]=$,q.enabled&&de($,{kind:"initialize",generation:Oe.generation,stage:Oe.stage,step:Oe.step})}return ti($),Ye($),$.api},an)}function Yt(S,T){return!m||!m.api?!1:y(function(){return m.api[S].apply(m.api,T||[])},!1)}let Vi={init:hr,track:function(S,T){return Yt("track",[S,T])},start:function(S,T,F){return Yt("start",[S,T,F])},progress:function(S,T,F){return Yt("progress",[S,T,F])},clear:function(S,T,F){return Yt("clear",[S,T,F])},fail:function(S,T,F){return Yt("fail",[S,T,F])},hint:function(S,T,F){return Yt("hint",[S,T,F])},wrong:function(S,T,F){return Yt("wrong",[S,T,F])},restart:function(S,T,F){return Yt("restart",[S,T,F])},reset:function(){return Yt("reset",[])},checkpoint:function(S,T,F){return Yt("checkpoint",[S,T,F])},snapshot:function(){return Yt("snapshot",[])},flush:function(){return Yt("flush",[])||Promise.resolve()}};function Ao(S){y(function(){let T=S&&S.detail;if(!T||typeof T!="object"||typeof T.type!="string"||!Object.prototype.hasOwnProperty.call(mt,T.type))return;let F;if(T.gameId!==void 0){let $=v(T.gameId);if(!$)return;F=hr({gameId:$,revision:T.revision})}else if(m)F=m.api;else return;if(F&&typeof F.track=="function"){let $={stage:T.stage,step:T.step};T.generation!==void 0&&($.generation=T.generation),F.track(T.type,$)}},void 0)}function ps(){y(function(){let S=m;!S||!S.state.started||S.state.cleared||(N()?S.state.resumeArmed&&B(S):Le(S))},void 0)}function Eo(){y(function(){m&&Le(m)},void 0)}function wo(S){y(function(){if(!S||S.persisted!==!0)return;let T=m;T&&T.state.resumeArmed&&B(T)},void 0)}y(function(){M=Z()},void 0),y(function(){typeof e.addEventListener=="function"&&e.addEventListener("akashic:game",Ao)},void 0),y(function(){typeof e.addEventListener=="function"&&e.addEventListener("pagehide",Eo)},void 0),y(function(){typeof e.addEventListener=="function"&&e.addEventListener("pageshow",wo)},void 0),y(function(){e.document&&typeof e.document.addEventListener=="function"&&e.document.addEventListener("visibilitychange",ps)},void 0),y(function(){e.AkashicTelemetry=Vi},void 0),y(function(){typeof fs=="object"&&fs.exports&&(fs.exports=Vi)},void 0)})(typeof window<"u"?window:typeof globalThis<"u"?globalThis:null)});var uh=[3,7,5,8,4,6,8,4],dr=.9;function hh(i,e){let t=i+1550,n=Math.floor(t/1020),s=Math.max(0,Math.floor((t-3560)/1020)+1),r=[],o=[];for(let a=s;a<=n;a++){let c=uh[a%uh.length],u=((t-a*1020)/3560-.5)*9.4;for(let h=0;h<c;h++){let f=a*8+h;if(e.has(f))continue;let d=h%3,g=u+(d-(Math.min(c,3)-1)/2)*.38+Math.floor(h/3)*.098,_=1.11+Math.floor(h/3)*.28+d*.018,m={id:f,slot:a%4*8+h,x:g,z:_};r.push(m),Math.abs(g)<=dr&&o.push(m)}}return{onPlatform:r,atDoor:o,firstId:s*8}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xh=0,kl=1,qh=2;var Vl=1,Yh=2,Xn=3,ci=0,Qt=1,qn=2,ui=0,Ji=1,Gl=2,Hl=3,Wl=4,Zh=5,Ai=100,Jh=101,$h=102,Kh=103,jh=104,Qh=200,ef=201,tf=202,nf=203,ta=204,na=205,sf=206,rf=207,of=208,af=209,cf=210,lf=211,uf=212,hf=213,ff=214,Da=0,Na=1,Fa=2,$i=3,Oa=4,Ba=5,za=6,ka=7,Xl=0,df=1,pf=2,hi=0,mf=1,gf=2,_f=3,xf=4,yf=5,vf=6,Mf=7;var ql=300,is=301,ss=302,Va=303,Ga=304,ro=306,ia=1e3,Ti=1001,sa=1002,tn=1003,Sf=1004;var oo=1005;var Pn=1006,Ha=1007;var Ci=1008;var Dn=1009,Yl=1010,Zl=1011,Ys=1012,Wa=1013,Ri=1014,Nn=1015,Zs=1016,Xa=1017,qa=1018,Js=1020,Jl=35902,$l=35899,Kl=1021,jl=1022,Tn=1023,Is=1026,$s=1027,Ya=1028,Za=1029,Ql=1030,Ja=1031;var $a=1033,ao=33776,co=33777,lo=33778,uo=33779,Ka=35840,ja=35841,Qa=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,uc=37814,hc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,_c=37821,xc=36492,yc=36494,vc=36495,Mc=36283,Sc=36284,bc=36285,Tc=36286;var wr=2300,ra=2301,ea=2302,wl=2400,Ul=2401,Cl=2402;var bf=3200,Tf=3201;var eu=0,Af=1,fi="",$t="srgb",Ki="srgb-linear",Ur="linear",_t="srgb";var Yi=7680;var Rl=519,Ef=512,wf=513,Uf=514,tu=515,Cf=516,Rf=517,If=518,Pf=519,Il=35044,ho=35048;var nu="300 es",In=2e3,Cr=2001;var li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,br=Math.PI/180,Ps=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function iu(i,e){return(i%e+e)%e}function rm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function om(i,e,t){return i!==e?(t-i)/(e-i):0}function Tr(i,e,t){return(1-t)*i+t*e}function am(i,e,t,n){return Tr(i,e,1-Math.exp(-t*n))}function cm(i,e=1){return e-Math.abs(iu(i,e*2)-e)}function lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fm(i,e){return i+Math.random()*(e-i)}function dm(i){return i*(.5-Math.random())}function pm(i){i!==void 0&&(fh=i);let e=fh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mm(i){return i*br}function gm(i){return i*Ps}function _m(i){return(i&i-1)===0&&i!==0}function xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ym(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:br,RAD2DEG:Ps,generateUUID:rs,clamp:rt,euclideanModulo:iu,mapLinear:rm,inverseLerp:om,lerp:Tr,damp:am,pingpong:cm,smoothstep:lm,smootherstep:um,randInt:hm,randFloat:fm,randFloatSpread:dm,seededRandom:pm,degToRad:mm,radToDeg:gm,isPowerOfTwo:_m,ceilPowerOfTwo:xm,floorPowerOfTwo:ym,setQuaternionFromProperEuler:vm,normalize:Jt,denormalize:Cs},Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*_,A=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let P=Math.sqrt(x),C=Math.atan2(P,p*A);m=Math.sin(m*C)/P,a=Math.sin(a*C)/P}let M=a*A;if(c=c*m+f*M,l=l*m+d*M,u=u*m+g*M,h=h*m+_*M,m===1-a){let P=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=P,l*=P,u*=P,h*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new O,dh=new bn,nt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],A=s[1],x=s[4],M=s[7],P=s[2],C=s[5],w=s[8];return r[0]=o*_+a*A+c*P,r[3]=o*m+a*x+c*C,r[6]=o*p+a*M+c*w,r[1]=l*_+u*A+h*P,r[4]=l*m+u*x+h*C,r[7]=l*p+u*M+h*w,r[2]=f*_+d*A+g*P,r[5]=f*m+d*x+g*C,r[8]=f*p+d*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new nt;function su(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=Rr("canvas");return i.style.display="block",i}var ph={};function Ls(i){i in ph||(ph[i]=!0,console.warn(i))}function Df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var ut=Mm();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Rr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bm=0,il=new O,nn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=Pn,o=Ci,a=Tn,c=Dn,l=i.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=rs(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ia:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ia:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=ql;nn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,M=(d+1)/2,P=(p+1)/2,C=(u+f)/4,w=(h+_)/4,L=(g+m)/4;return x>M&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=C/n,r=w/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=w/r,s=L/r),this.set(n,s,r,t),this}let A=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(h-_)/A,this.z=(f-u)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new nn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Co.subVectors(this.max,pr),_s.subVectors(e.a,pr),xs.subVectors(e.b,pr),ys.subVectors(e.c,pr),_i.subVectors(xs,_s),xi.subVectors(ys,xs),Hi.subVectors(_s,ys);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Hi.z,Hi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Hi.z,0,-Hi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Hi.y,Hi.x,0];return!sl(t,_s,xs,ys,Co)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,_s,xs,ys,Co))?!1:(Ro.crossVectors(_i,xi),t=[Ro.x,Ro.y,Ro.z],sl(t,_s,xs,ys,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,Uo=new Gn,_s=new O,xs=new O,ys=new O,_i=new O,xi=new O,Hi=new O,pr=new O,Co=new O,Ro=new O,Wi=new O;function sl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),c=e.dot(Wi),l=t.dot(Wi),u=n.dot(Wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Tm=new Gn,mr=new O,rl=new O,Hn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(rl)),this.expandByPoint(mr.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ii=new O,ol=new O,Io=new O,yi=new O,al=new O,Po=new O,cl=new O,Ns=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ol.copy(e).add(t).multiplyScalar(.5),Io.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Io),a=yi.dot(this.direction),c=-yi.dot(Io),l=yi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ol).addScaledVector(Io,f),d}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){al.subVectors(t,e),Po.subVectors(n,e),cl.crossVectors(al,Po);let o=this.direction.dot(cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,e);let c=a*this.direction.dot(Po.crossVectors(yi,Po));if(c<0)return null;let l=a*this.direction.dot(al.cross(yi));if(l<0||c+l>o)return null;let u=-a*yi.dot(cl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Em)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),vi.crossVectors(n,un),vi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),vi.crossVectors(n,un)),vi.normalize(),Lo.crossVectors(un,vi),s[0]=vi.x,s[4]=Lo.x,s[8]=un.x,s[1]=vi.y,s[5]=Lo.y,s[9]=un.y,s[2]=vi.z,s[6]=Lo.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],A=n[3],x=n[7],M=n[11],P=n[15],C=s[0],w=s[4],L=s[8],y=s[12],v=s[1],D=s[5],z=s[9],U=s[13],N=s[2],k=s[6],V=s[10],Z=s[14],H=s[3],J=s[7],oe=s[11],ve=s[15];return r[0]=o*C+a*v+c*N+l*H,r[4]=o*w+a*D+c*k+l*J,r[8]=o*L+a*z+c*V+l*oe,r[12]=o*y+a*U+c*Z+l*ve,r[1]=u*C+h*v+f*N+d*H,r[5]=u*w+h*D+f*k+d*J,r[9]=u*L+h*z+f*V+d*oe,r[13]=u*y+h*U+f*Z+d*ve,r[2]=g*C+_*v+m*N+p*H,r[6]=g*w+_*D+m*k+p*J,r[10]=g*L+_*z+m*V+p*oe,r[14]=g*y+_*U+m*Z+p*ve,r[3]=A*C+x*v+M*N+P*H,r[7]=A*w+x*D+M*k+P*J,r[11]=A*L+x*z+M*V+P*oe,r[15]=A*y+x*U+M*Z+P*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],A=h*m*l-_*f*l+_*c*d-a*m*d-h*c*p+a*f*p,x=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,M=u*_*l-g*h*l+g*a*d-o*_*d-u*a*p+o*h*p,P=g*h*c-u*_*c-g*a*f+o*_*f+u*a*m-o*h*m,C=t*A+n*x+s*M+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/C;return e[0]=A*w,e[1]=(_*f*r-h*m*r-_*s*d+n*m*d+h*s*p-n*f*p)*w,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*w,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*w,e[4]=x*w,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*w,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*w,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*w,e[8]=M*w,e[9]=(g*h*r-u*_*r-g*n*d+t*_*d+u*n*p-t*h*p)*w,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*w,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*w,e[12]=P*w,e[13]=(u*_*s-g*h*s+g*n*f-t*_*f-u*n*m+t*h*m)*w,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*w,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,_=o*u,m=o*h,p=a*h,A=c*l,x=c*u,M=c*h,P=n.x,C=n.y,w=n.z;return s[0]=(1-(_+p))*P,s[1]=(d+M)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(f+p))*C,s[6]=(m+A)*C,s[7]=0,s[8]=(g+x)*w,s[9]=(m-A)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let l=1/r,u=1/o,h=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=In,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===In)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Cr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===In)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Cr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new O,Cn=new vt,Am=new O(0,0,0),Em=new O(1,1,1),vi=new O,Lo=new O,un=new O,_h=new vt,xh=new bn,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _h.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_h,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wm=0,yh=new O,Ms=new bn,si=new vt,Do=new O,gr=new O,Um=new O,Cm=new bn,vh=new O(1,0,0),Mh=new O(0,1,0),Sh=new O(0,0,1),bh={type:"added"},Rm={type:"removed"},Ss={type:"childadded",child:null},ll={type:"childremoved",child:null},Dt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new fn,n=new bn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new nt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Do.copy(e):Do.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(gr,Do,this.up):si.lookAt(Do,gr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(si),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rm),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new O(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new O,ri=new O,ul=new O,oi=new O,bs=new O,Ts=new O,Th=new O,hl=new O,fl=new O,dl=new O,pl=new gt,ml=new gt,gl=new gt,bi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),ri.subVectors(n,t),ul.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(ri),c=Rn.dot(ul),l=ri.dot(ri),u=ri.dot(ul),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),ri.subVectors(e,t),Rn.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Rn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ts.subVectors(r,n),hl.subVectors(e,n);let c=bs.dot(hl),l=Ts.dot(hl);if(c<=0&&l<=0)return t.copy(n);fl.subVectors(e,s);let u=bs.dot(fl),h=Ts.dot(fl);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(bs,o);dl.subVectors(e,r);let d=bs.dot(dl),g=Ts.dot(dl);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ts,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Th.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Th,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(bs,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},No={h:0,s:0,l:0};function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=iu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_l(o,r,e+1/3),this.g=_l(o,r,e),this.b=_l(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return ut.workingToColorSpace(Ht.copy(this),e),Math.round(rt(Ht.r*255,0,255))*65536+Math.round(rt(Ht.g*255,0,255))*256+Math.round(rt(Ht.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=$t){ut.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(No);let n=Tr(Mi.h,No.h,t),s=Tr(Mi.s,No.s,t),r=Tr(Mi.l,No.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Xe;Xe.NAMES=Nf;var Im=0,Wn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Ji,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dn=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new O,Fo=new Ae,Pm=0,Wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),n=Jt(n,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Il&&(e.usage=this.usage),e}};var Lr=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Dr=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lm=0,Sn=new vt,xl=new Dt,As=new O,hn=new Gn,_r=new Gn,zt=new O,Ct=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(su(e)?Dr:Lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(hn.min,_r.min),hn.expandByPoint(zt),zt.addVectors(hn.max,_r.max),hn.expandByPoint(zt)):(hn.expandByPoint(_r.min),hn.expandByPoint(_r.max))}hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)zt.fromBufferAttribute(a,l),c&&(As.fromBufferAttribute(e,l),zt.add(As)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;let l=new O,u=new O,h=new O,f=new Ae,d=new Ae,g=new Ae,_=new O,m=new O;function p(L,y,v){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(D),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[L].add(_),a[y].add(_),a[v].add(_),c[L].add(m),c[y].add(m),c[v].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,y=A.length;L<y;++L){let v=A[L],D=v.start,z=v.count;for(let U=D,N=D+z;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let x=new O,M=new O,P=new O,C=new O;function w(L){P.fromBufferAttribute(s,L),C.copy(P);let y=a[L];x.copy(y),x.sub(P.multiplyScalar(P.dot(y))).normalize(),M.crossVectors(C,y);let D=M.dot(c[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,D)}for(let L=0,y=A.length;L<y;++L){let v=A[L],D=v.start,z=v.count;for(let U=D,N=D+z;U<N;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Wt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new vt,Xi=new Ns,Oo=new Hn,Eh=new O,Bo=new O,zo=new O,ko=new O,yl=new O,Vo=new O,wh=new O,Go=new O,xt=class extends Dt{constructor(e=new Ct,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(yl.fromBufferAttribute(h,e),o?Vo.addScaledVector(yl,u):Vo.addScaledVector(yl.sub(t),u))}t.add(Vo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Oo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Oo,Eh)===null||Xi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,P=x;M<P;M+=3){let C=a.getX(M),w=a.getX(M+1),L=a.getX(M+2);s=Ho(this,p,e,n,l,u,h,C,w,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let A=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);s=Ho(this,o,e,n,l,u,h,A,x,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=A,P=x;M<P;M+=3){let C=M,w=M+1,L=M+2;s=Ho(this,p,e,n,l,u,h,C,w,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let A=m,x=m+1,M=m+2;s=Ho(this,o,e,n,l,u,h,A,x,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Dm(i,e,t,n,s,r,o,a){let c;if(e.side===Qt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ci,a),c===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:i}}function Ho(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Bo),i.getVertexPosition(c,zo),i.getVertexPosition(l,ko);let u=Dm(i,e,t,n,Bo,zo,ko,wh);if(u){let h=new O;bi.getBarycoord(wh,Bo,zo,ko,h),s&&(u.uv=bi.getInterpolatedAttribute(s,a,c,l,h,new Ae)),r&&(u.uv1=bi.getInterpolatedAttribute(r,a,c,l,h,new Ae)),o&&(u.normal=bi.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};bi.getNormal(Bo,zo,ko,f.normal),u.face=f,u.barycoord=h}return u}var Xt=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function g(_,m,p,A,x,M,P,C,w,L,y){let v=M/w,D=P/L,z=M/2,U=P/2,N=C/2,k=w+1,V=L+1,Z=0,H=0,J=new O;for(let oe=0;oe<V;oe++){let ve=oe*D-U;for(let Pe=0;Pe<k;Pe++){let qe=Pe*v-z;J[_]=qe*A,J[m]=ve*x,J[p]=N,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=C>0?1:-1,u.push(J.x,J.y,J.z),h.push(Pe/w),h.push(1-oe/L),Z+=1}}for(let oe=0;oe<L;oe++)for(let ve=0;ve<w;ve++){let Pe=f+ve+k*oe,qe=f+ve+k*(oe+1),Qe=f+(ve+1)+k*(oe+1),Je=f+(ve+1)+k*oe;c.push(Pe,qe,Je),c.push(qe,Qe,Je),H+=6}a.addGroup(d,H,y),d+=H,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function Nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ff={clone:os,merge:qt},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new O,Uh=new Ae,Ch=new Ae,Kt=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Uh,Ch),t.subVectors(Ch,Uh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(br*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,ws=1,la=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Es,ws,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Es,ws,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Es,ws,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Es,ws,e,t);a.layers=this.layers,this.add(a);let c=new Kt(Es,ws,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Es,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fr=class extends nn{constructor(e=[],t=is,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:ui});r.uniforms.tEquirect.value=t;let o=new xt(s,r),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Pn),new la(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ht=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Or=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Br=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ha=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=tn,u=tn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new vt,Rh=new vt,Wo=[],Ih=new Gn,zm=new vt,xr=new xt,yr=new Hn,ji=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Ih.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(Ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),yr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Rh.multiplyMatrices(n,Us),xr.matrixWorld=Rh,xr.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=r,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,Ya,Nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vl=new O,km=new O,Vm=new nt,kn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vl.subVectors(n,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vm.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Hn,Gm=new Ae(.5,.5),Xo=new O,Bs=class{constructor(e=new kn,t=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],A=r[12],x=r[13],M=r[14],P=r[15];if(s[0].setComponents(l-o,d-u,p-g,P-A).normalize(),s[1].setComponents(l+o,d+u,p+g,P+A).normalize(),s[2].setComponents(l+a,d+h,p+_,P+x).normalize(),s[3].setComponents(l-a,d-h,p-_,P-x).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,p-m,P-M).normalize();else if(s[4].setComponents(l-c,d-f,p-m,P-M).normalize(),t===In)s[5].setComponents(l+c,d+f,p+m,P+M).normalize();else if(t===Cr)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let t=Gm.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xo.x=s.normal.x>0?e.max.x:e.min.x,Xo.y=s.normal.y>0?e.max.y:e.min.y,Xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zs=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fa=new O,da=new O,Ph=new vt,vr=new Ns,qo=new Hn,Ml=new O,Lh=new O,pa=class extends Dt{constructor(e=new Ct,t=new zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fa.fromBufferAttribute(t,s-1),da.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fa.distanceTo(da);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;Ph.copy(s).invert(),vr.copy(e.ray).applyMatrix4(Ph);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){let p=u.getX(_),A=u.getX(_+1),x=Yo(this,e,vr,c,p,A,_);x&&t.push(x)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(d),p=Yo(this,e,vr,c,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){let p=Yo(this,e,vr,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Yo(this,e,vr,c,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(fa.fromBufferAttribute(a,s),da.fromBufferAttribute(a,r),t.distanceSqToSegment(fa,da,Ml,Lh)>n)return;Ml.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ml);if(!(l<e.near||l>e.far))return{distance:l,point:Lh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Dh=new O,Nh=new O,zr=class extends pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dh.fromBufferAttribute(t,s),Nh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dh.distanceTo(Nh);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ks=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fh=new vt,Pl=new Ns,Zo=new Hn,Jo=new O,kr=class extends Dt{constructor(e=new Ct,t=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;Fh.copy(s).invert(),Pl.copy(e.ray).applyMatrix4(Fh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=l.getX(g);Jo.fromBufferAttribute(h,m),Oh(Jo,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Jo.fromBufferAttribute(h,g),Oh(Jo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oh(i,e,t,n,s,r,o){let a=Pl.distanceSqToPoint(i);if(a<t){let c=new O;Pl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vr=class extends nn{constructor(e,t,n=Ri,s,r,o,a=tn,c=tn,l,u=Is,h=1){if(u!==Is&&u!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gr=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vs=class i extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,g=n*2+r,_=s+1,m=new O,p=new O;for(let A=0;A<=g;A++){let x=0,M=0,P=0,C=0;if(A<=n){let y=A/n,v=y*Math.PI/2;M=-u-e*Math.cos(v),P=e*Math.sin(v),C=-e*Math.cos(v),x=y*h}else if(A<=n+r){let y=(A-n)/r;M=-u+y*t,P=e,C=0,x=h+y*f}else{let y=(A-n-r)/n,v=y*Math.PI/2;M=u+e*Math.sin(v),P=e*Math.cos(v),C=e*Math.sin(v),x=h+f+y*h}let w=Math.max(0,Math.min(1,x/d)),L=0;A===0?L=.5/s:A===g&&(L=-.5/s);for(let y=0;y<=s;y++){let v=y/s,D=v*Math.PI*2,z=Math.sin(D),U=Math.cos(D);p.x=-P*U,p.y=M,p.z=P*z,a.push(p.x,p.y,p.z),m.set(-P*U,C,P*z),m.normalize(),c.push(m.x,m.y,m.z),l.push(v+L,w)}if(A>0){let y=(A-1)*_;for(let v=0;v<s;v++){let D=y+v,z=y+v+1,U=A*_+v,N=A*_+v+1;o.push(D,z,U),o.push(z,N,U)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Qi=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],m=n/2,p=0;A(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function A(){let M=new O,P=new O,C=0,w=(t-e)/n;for(let L=0;L<=r;L++){let y=[],v=L/r,D=v*(t-e)+e;for(let z=0;z<=s;z++){let U=z/s,N=U*c+a,k=Math.sin(N),V=Math.cos(N);P.x=D*k,P.y=-v*n+m,P.z=D*V,h.push(P.x,P.y,P.z),M.set(k,w,V).normalize(),f.push(M.x,M.y,M.z),d.push(U,1-v),y.push(g++)}_.push(y)}for(let L=0;L<s;L++)for(let y=0;y<r;y++){let v=_[y][L],D=_[y+1][L],z=_[y+1][L+1],U=_[y][L+1];(e>0||y!==0)&&(u.push(v,D,U),C+=3),(t>0||y!==r-1)&&(u.push(D,z,U),C+=3)}l.addGroup(p,C,0),p+=C}function x(M){let P=g,C=new Ae,w=new O,L=0,y=M===!0?e:t,v=M===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let D=g;for(let z=0;z<=s;z++){let N=z/s*c+a,k=Math.cos(N),V=Math.sin(N);w.x=y*V,w.y=m*v,w.z=y*k,h.push(w.x,w.y,w.z),f.push(0,v,0),C.x=k*.5+.5,C.y=V*.5*v+.5,d.push(C.x,C.y),g++}for(let z=0;z<s;z++){let U=P+z,N=D+z;M===!0?u.push(N,N+1,U):u.push(N+1,N,U),L+=3}l.addGroup(p,L,M===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hr=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(r.slice(),3)),this.setAttribute("uv",new ct(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let x=new O,M=new O,P=new O;for(let C=0;C<t.length;C+=3)d(t[C+0],x),d(t[C+1],M),d(t[C+2],P),c(x,M,P,A)}function c(A,x,M,P){let C=P+1,w=[];for(let L=0;L<=C;L++){w[L]=[];let y=A.clone().lerp(M,L/C),v=x.clone().lerp(M,L/C),D=C-L;for(let z=0;z<=D;z++)z===0&&L===C?w[L][z]=y:w[L][z]=y.clone().lerp(v,z/D)}for(let L=0;L<C;L++)for(let y=0;y<2*(C-L)-1;y++){let v=Math.floor(y/2);y%2===0?(f(w[L][v+1]),f(w[L+1][v]),f(w[L][v])):(f(w[L][v+1]),f(w[L+1][v+1]),f(w[L+1][v]))}}function l(A){let x=new O;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(A),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function u(){let A=new O;for(let x=0;x<r.length;x+=3){A.x=r[x+0],A.y=r[x+1],A.z=r[x+2];let M=m(A)/2/Math.PI+.5,P=p(A)/Math.PI+.5;o.push(M,1-P)}g(),h()}function h(){for(let A=0;A<o.length;A+=6){let x=o[A+0],M=o[A+2],P=o[A+4],C=Math.max(x,M,P),w=Math.min(x,M,P);C>.9&&w<.1&&(x<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),P<.2&&(o[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function d(A,x){let M=A*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function g(){let A=new O,x=new O,M=new O,P=new O,C=new Ae,w=new Ae,L=new Ae;for(let y=0,v=0;y<r.length;y+=9,v+=6){A.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),C.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),L.set(o[v+4],o[v+5]),P.copy(A).add(x).add(M).divideScalar(3);let D=m(P);_(C,v+0,A,D),_(w,v+2,x,D),_(L,v+4,M,D)}}function _(A,x,M,P){P<0&&A.x===1&&(o[x]=A.x-1),M.x===0&&M.z===0&&(o[x]=P/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Wr=class i extends Hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ae:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new vt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gs=class extends pn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ma=class extends Gs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $o=new O,Sl=new ou,bl=new ou,Tl=new ou,ga=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),l=$o);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Sl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,_,m),bl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,_,m),Tl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),bl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Tl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Sl.calc(c),bl.calc(c),Tl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Hm(i,e){let t=1-i;return t*t*e}function Wm(i,e){return 2*(1-i)*i*e}function Xm(i,e){return i*i*e}function Ar(i,e,t,n){return Hm(i,e)+Wm(i,t)+Xm(i,n)}function qm(i,e){let t=1-i;return t*t*t*e}function Ym(i,e){let t=1-i;return 3*t*t*i*e}function Zm(i,e){return 3*(1-i)*i*i*e}function Jm(i,e){return i*i*i*e}function Er(i,e,t,n,s){return qm(i,e)+Ym(i,t)+Zm(i,n)+Jm(i,s)}var Xr=class extends pn{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(e,s.x,r.x,o.x,a.x),Er(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends pn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Er(e,s.x,r.x,o.x,a.x),Er(e,s.y,r.y,o.y,a.y),Er(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qr=class extends pn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends pn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends pn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends pn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(e,s.x,r.x,o.x),Ar(e,s.y,r.y,o.y),Ar(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Bh(a,c.x,l.x,u.x,h.x),Bh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:ga,CubicBezierCurve:Xr,CubicBezierCurve3:_a,EllipseCurve:Gs,LineCurve:qr,LineCurve3:xa,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:ya,SplineCurve:Zr}),va=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ll[s.type]().fromJSON(s))}return this}},Jr=class extends va{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qr(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Yr(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Xr(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Gs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hs=class extends Jr{constructor(e){super(e),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Jr().fromJSON(s))}return this}};function $m(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Of(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=t0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return $r(r,o,t,a,c,l,0),o}function Of(i,e,t,n,s){let r;if(s===f0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zh(o/n|0,i[o],i[o+1],r);return r&&Ws(r,r.next)&&(jr(r),r=r.next),r}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ws(t,t.next)||wt(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $r(i,e,t,n,s,r,o){if(!i)return;!o&&r&&o0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?jm(i,n,s,r):Km(i)){e.push(c.i,i.i,l.i),jr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Qm(es(i),e),$r(i,e,t,n,s,r,2)):o===2&&e0(i,e,t,n,s,r):$r(es(i),e,t,n,s,r,1);break}}}function Km(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Sr(s,a,r,c,o,l,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),_=Math.max(a,c,l),m=Math.max(u,h,f),p=Dl(d,g,e,t,n),A=Dl(_,m,e,t,n),x=i.prevZ,M=i.nextZ;for(;x&&x.z>=p&&M&&M.z<=A;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Sr(a,u,c,h,l,f,x.x,x.y)&&wt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Sr(a,u,c,h,l,f,M.x,M.y)&&wt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Sr(a,u,c,h,l,f,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=A;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Sr(a,u,c,h,l,f,M.x,M.y)&&wt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ws(n,s)&&zf(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return es(t)}function e0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l0(o,a)){let c=kf(o,a);o=es(o,o.next),c=es(c,c.next),$r(o,e,t,n,s,r,0),$r(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function t0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Of(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(c0(l))}s.sort(n0);for(let r=0;r<s.length;r++)t=i0(s[r],t);return t}function n0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function i0(i,e){let t=s0(i,e);if(!t)return e;let n=kf(t,i);return es(n,n.next),es(t,t.next)}function s0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ws(i,t))return t;do{if(Ws(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Bf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&r0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function r0(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function o0(i,e,t,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,a0(s)}function a0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Dl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function c0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Sr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Bf(i,e,t,n,s,r,o,a)}function l0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!u0(i,e)&&(Kr(i,e)&&Kr(e,i)&&h0(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||Ws(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ws(i,e){return i.x===e.x&&i.y===e.y}function zf(i,e,t,n){let s=jo(wt(i,e,t)),r=jo(wt(i,e,n)),o=jo(wt(t,n,i)),a=jo(wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ko(i,t,e)||r===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||a===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function jo(i){return i>0?1:i<0?-1:0}function u0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function h0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kf(i,e){let t=Nl(i.i,i.x,i.y),n=Nl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zh(i,e,t,n){let s=Nl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function f0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fl=class{static triangulate(e,t,n=2){return $m(e,t,n)}},Zi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kh(e),Vh(n,e);let o=e.length;t.forEach(kh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Vh(n,t[c]);let a=Fl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function kh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qr=class i extends Ct{constructor(e=new Hs([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:d0,x,M=!1,P,C,w,L;p&&(x=p.getSpacedPoints(u),M=!0,f=!1,P=p.computeFrenetFrames(u,!1),C=new O,w=new O,L=new O),f||(m=0,d=0,g=0,_=0);let y=a.extractPoints(l),v=y.shape,D=y.holes;if(!Zi.isClockWise(v)){v=v.reverse();for(let ee=0,re=D.length;ee<re;ee++){let Q=D[ee];Zi.isClockWise(Q)&&(D[ee]=Q.reverse())}}function U(ee){let Q=10000000000000001e-36,j=ee[0];for(let he=1;he<=ee.length;he++){let ue=he%ee.length,_e=ee[ue],Ye=_e.x-j.x,De=_e.y-j.y,R=Ye*Ye+De*De,b=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(j.x),Math.abs(j.y)),W=Q*b*b;if(R<=W){ee.splice(ue,1),he--;continue}j=_e}}U(v),D.forEach(U);let N=D.length,k=v;for(let ee=0;ee<N;ee++){let re=D[ee];v=v.concat(re)}function V(ee,re,Q){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(re,Q)}let Z=v.length;function H(ee,re,Q){let j,he,ue,_e=ee.x-re.x,Ye=ee.y-re.y,De=Q.x-ee.x,R=Q.y-ee.y,b=_e*_e+Ye*Ye,W=_e*R-Ye*De;if(Math.abs(W)>Number.EPSILON){let te=Math.sqrt(b),ae=Math.sqrt(De*De+R*R),se=re.x-Ye/te,Ne=re.y+_e/te,Me=Q.x-R/ae,ze=Q.y+De/ae,Fe=((Me-se)*R-(ze-Ne)*De)/(_e*R-Ye*De);j=se+_e*Fe-ee.x,he=Ne+Ye*Fe-ee.y;let de=j*j+he*he;if(de<=2)return new Ae(j,he);ue=Math.sqrt(de/2)}else{let te=!1;_e>Number.EPSILON?De>Number.EPSILON&&(te=!0):_e<-Number.EPSILON?De<-Number.EPSILON&&(te=!0):Math.sign(Ye)===Math.sign(R)&&(te=!0),te?(j=-Ye,he=_e,ue=Math.sqrt(b)):(j=_e,he=Ye,ue=Math.sqrt(b/2))}return new Ae(j/ue,he/ue)}let J=[];for(let ee=0,re=k.length,Q=re-1,j=ee+1;ee<re;ee++,Q++,j++)Q===re&&(Q=0),j===re&&(j=0),J[ee]=H(k[ee],k[Q],k[j]);let oe=[],ve,Pe=J.concat();for(let ee=0,re=N;ee<re;ee++){let Q=D[ee];ve=[];for(let j=0,he=Q.length,ue=he-1,_e=j+1;j<he;j++,ue++,_e++)ue===he&&(ue=0),_e===he&&(_e=0),ve[j]=H(Q[j],Q[ue],Q[_e]);oe.push(ve),Pe=Pe.concat(ve)}let qe;if(m===0)qe=Zi.triangulateShape(k,D);else{let ee=[],re=[];for(let Q=0;Q<m;Q++){let j=Q/m,he=d*Math.cos(j*Math.PI/2),ue=g*Math.sin(j*Math.PI/2)+_;for(let _e=0,Ye=k.length;_e<Ye;_e++){let De=V(k[_e],J[_e],ue);Ee(De.x,De.y,-he),j===0&&ee.push(De)}for(let _e=0,Ye=N;_e<Ye;_e++){let De=D[_e];ve=oe[_e];let R=[];for(let b=0,W=De.length;b<W;b++){let te=V(De[b],ve[b],ue);Ee(te.x,te.y,-he),j===0&&R.push(te)}j===0&&re.push(R)}}qe=Zi.triangulateShape(ee,re)}let Qe=qe.length,Je=g+_;for(let ee=0;ee<Z;ee++){let re=f?V(v[ee],Pe[ee],Je):v[ee];M?(w.copy(P.normals[0]).multiplyScalar(re.x),C.copy(P.binormals[0]).multiplyScalar(re.y),L.copy(x[0]).add(w).add(C),Ee(L.x,L.y,L.z)):Ee(re.x,re.y,0)}for(let ee=1;ee<=u;ee++)for(let re=0;re<Z;re++){let Q=f?V(v[re],Pe[re],Je):v[re];M?(w.copy(P.normals[ee]).multiplyScalar(Q.x),C.copy(P.binormals[ee]).multiplyScalar(Q.y),L.copy(x[ee]).add(w).add(C),Ee(L.x,L.y,L.z)):Ee(Q.x,Q.y,h/u*ee)}for(let ee=m-1;ee>=0;ee--){let re=ee/m,Q=d*Math.cos(re*Math.PI/2),j=g*Math.sin(re*Math.PI/2)+_;for(let he=0,ue=k.length;he<ue;he++){let _e=V(k[he],J[he],j);Ee(_e.x,_e.y,h+Q)}for(let he=0,ue=D.length;he<ue;he++){let _e=D[he];ve=oe[he];for(let Ye=0,De=_e.length;Ye<De;Ye++){let R=V(_e[Ye],ve[Ye],j);M?Ee(R.x,R.y+x[u-1].y,x[u-1].x+Q):Ee(R.x,R.y,h+Q)}}}ie(),ne();function ie(){let ee=s.length/3;if(f){let re=0,Q=Z*re;for(let j=0;j<Qe;j++){let he=qe[j];we(he[2]+Q,he[1]+Q,he[0]+Q)}re=u+m*2,Q=Z*re;for(let j=0;j<Qe;j++){let he=qe[j];we(he[0]+Q,he[1]+Q,he[2]+Q)}}else{for(let re=0;re<Qe;re++){let Q=qe[re];we(Q[2],Q[1],Q[0])}for(let re=0;re<Qe;re++){let Q=qe[re];we(Q[0]+Z*u,Q[1]+Z*u,Q[2]+Z*u)}}n.addGroup(ee,s.length/3-ee,0)}function ne(){let ee=s.length/3,re=0;be(k,re),re+=k.length;for(let Q=0,j=D.length;Q<j;Q++){let he=D[Q];be(he,re),re+=he.length}n.addGroup(ee,s.length/3-ee,1)}function be(ee,re){let Q=ee.length;for(;--Q>=0;){let j=Q,he=Q-1;he<0&&(he=ee.length-1);for(let ue=0,_e=u+m*2;ue<_e;ue++){let Ye=Z*ue,De=Z*(ue+1),R=re+j+Ye,b=re+he+Ye,W=re+he+De,te=re+j+De;pe(R,b,W,te)}}}function Ee(ee,re,Q){c.push(ee),c.push(re),c.push(Q)}function we(ee,re,Q){Ce(ee),Ce(re),Ce(Q);let j=s.length/3,he=A.generateTopUV(n,s,j-3,j-2,j-1);I(he[0]),I(he[1]),I(he[2])}function pe(ee,re,Q,j){Ce(ee),Ce(re),Ce(j),Ce(re),Ce(Q),Ce(j);let he=s.length/3,ue=A.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);I(ue[0]),I(ue[1]),I(ue[3]),I(ue[1]),I(ue[2]),I(ue[3])}function Ce(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function I(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return p0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ll[s.type]().fromJSON(s)),new i(n,e.options)}},d0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ae(r,o),new Ae(a,c),new Ae(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ae(o,1-c),new Ae(l,1-h),new Ae(f,1-g),new Ae(_,1-p)]:[new Ae(a,1-c),new Ae(u,1-h),new Ae(d,1-g),new Ae(m,1-p)]}};function p0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var eo=class i extends Hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var to=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let A=p*f-o;for(let x=0;x<l;x++){let M=x*h-r;g.push(M,-A,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let x=A+l*p,M=A+l*(p+1),P=A+1+l*(p+1),C=A+1+l*p;d.push(x,M,C),d.push(M,P,C)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var sn=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,f=new O,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let A=[],x=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let C=P/t;h.x=-e*Math.cos(s+C*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+C*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(C+M,1-x),A.push(l++)}u.push(A)}for(let p=0;p<n;p++)for(let A=0;A<t;A++){let x=u[p][A+1],M=u[p][A],P=u[p+1][A],C=u[p+1][A+1];(p!==0||o>0)&&d.push(x,M,C),(p!==n-1||c<Math.PI)&&d.push(M,P,C)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ei=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new O,h=new O,f=new O;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,A=(s+1)*d+g;o.push(_,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jt=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ma=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sa=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ba=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=e,a=2*t-n;break;case Cl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ul:o=e,c=2*n-t;break;case Cl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,A=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let P=0;P!==a;++P)r[P]=p*o[u+P]+A*o[l+P]+x*o[c+P]+M*o[h+P];return r}},Ta=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Aa=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ba(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case ra:t=this.InterpolantFactoryMethodLinear;break;case ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&m0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ra;var wi=class extends mn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=wr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="color";var wa=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};wa.prototype.ValueTypeName="number";var Ua=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},no=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends mn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=wr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="vector";var Ra=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vf=new Ra,Ia=class{constructor(e){this.manager=e!==void 0?e:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},io=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Al=new vt,Gh=new O,Hh=new O,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gh),Hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hh),t.updateMatrixWorld(),Al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wh=new vt,Mr=new O,El=new O,Ol=class extends Pa{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),El.copy(n.position),El.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(El),n.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh,n.coordinateSystem,n.reversedDepth)}},so=class extends Xs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ns=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bl=class extends Pa{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var La=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var au="\\[\\]\\.:\\/",g0=new RegExp("["+au+"]","g"),cu="[^"+au+"]",_0="[^"+au.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",cu),y0=/(WCOD+)?/.source.replace("WCOD",_0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),M0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),S0=new RegExp("^"+x0+y0+v0+M0+"$"),b0=["material","materials","bones","map"],zl=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=zl;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hM=new Float32Array(1);function lu(i,e,t,n){let s=T0(n);switch(t){case Kl:return i*e;case Ya:return i*e/s.components*s.byteLength;case Za:return i*e/s.components*s.byteLength;case Ql:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case jl:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case $a:return i*e*4/s.components*s.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case ec:return Math.max(i,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case yc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bc:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T0(i){switch(i){case Dn:case Yl:return{byteLength:1,components:1};case Ys:case Zl:case Zs:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Ri:case Wa:case Nn:return{byteLength:4,components:1};case Jl:case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I0(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,V0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Rg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P_=`uniform sampler2D t2D;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,k_=`#define DISTANCE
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#define LAMBERT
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
}`,Z_=`#define LAMBERT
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
}`,J_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:N0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:B0,aomap_pars_fragment:z0,batching_pars_vertex:k0,batching_vertex:V0,begin_vertex:G0,beginnormal_vertex:H0,bsdfs:W0,iridescence_fragment:X0,bumpmap_pars_fragment:q0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:$0,color_fragment:K0,color_pars_fragment:j0,color_pars_vertex:Q0,color_vertex:eg,common:tg,cube_uv_reflection_fragment:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:cg,colorspace_pars_fragment:lg,envmap_fragment:ug,envmap_common_pars_fragment:hg,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Tg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:_g,fog_pars_fragment:xg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:vg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Eg,lights_phong_fragment:wg,lights_phong_pars_fragment:Ug,lights_physical_fragment:Cg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Ig,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:kg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:Kg,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:o_,premultiplied_alpha_fragment:a_,project_vertex:c_,dithering_fragment:l_,dithering_pars_fragment:u_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:f_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:__,skinning_pars_vertex:x_,skinning_vertex:y_,skinnormal_vertex:v_,specularmap_fragment:M_,specularmap_pars_fragment:S_,tonemapping_fragment:b_,tonemapping_pars_fragment:T_,transmission_fragment:A_,transmission_pars_fragment:E_,uv_pars_fragment:w_,uv_pars_vertex:U_,uv_vertex:C_,worldpos_vertex:R_,background_vert:I_,background_frag:P_,backgroundCube_vert:L_,backgroundCube_frag:D_,cube_vert:N_,cube_frag:F_,depth_vert:O_,depth_frag:B_,distanceRGBA_vert:z_,distanceRGBA_frag:k_,equirect_vert:V_,equirect_frag:G_,linedashed_vert:H_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:q_,meshlambert_vert:Y_,meshlambert_frag:Z_,meshmatcap_vert:J_,meshmatcap_frag:$_,meshnormal_vert:K_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:ex,meshphysical_vert:tx,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ox,shadow_vert:ax,shadow_frag:cx,sprite_vert:lx,sprite_frag:ux},Ue={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Yn={basic:{uniforms:qt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:qt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:qt([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:qt([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:qt([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Xe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:qt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:qt([Ue.points,Ue.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:qt([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:qt([Ue.common,Ue.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:qt([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:qt([Ue.sprite,Ue.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:qt([Ue.common,Ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:qt([Ue.lights,Ue.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Yn.physical={uniforms:qt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Ac={r:0,b:0,g:0},as=new fn,hx=new vt;function fx(i,e,t,n,s,r,o){let a=new Xe(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function _(x){let M=!1,P=g(x);P===null?p(a,c):P&&P.isColor&&(p(P,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,M){let P=g(M);P&&(P.isCubeTexture||P.mapping===ro)?(u===void 0&&(u=new xt(new Xt(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:os(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),as.copy(M.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(as)),u.material.toneMapped=ut.getTransfer(P.colorSpace)!==_t,(h!==P||f!==P.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=P,f=P.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new xt(new to(2,2),new Ln({name:"BackgroundMaterial",uniforms:os(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ut.getTransfer(P.colorSpace)!==_t,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||f!==P.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=P,f=P.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(Ac,ru(i)),n.buffers.color.setClear(Ac.r,Ac.g,Ac.b,M,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:_,addToRenderList:m,dispose:A}}function dx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,D,z,U,N){let k=!1,V=h(U,z,D);r!==V&&(r=V,l(r.object)),k=d(v,U,z,N),k&&g(v,U,z,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(v,D,z,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,D,z){let U=z.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let k=N[D.id];k===void 0&&(k={},N[D.id]=k);let V=k[U];return V===void 0&&(V=f(c()),k[U]=V),V}function f(v){let D=[],z=[],U=[];for(let N=0;N<t;N++)D[N]=0,z[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,D,z,U){let N=r.attributes,k=D.attributes,V=0,Z=z.getAttributes();for(let H in Z)if(Z[H].location>=0){let oe=N[H],ve=k[H];if(ve===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ve=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ve=v.instanceColor)),oe===void 0||oe.attribute!==ve||ve&&oe.data!==ve.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function g(v,D,z,U){let N={},k=D.attributes,V=0,Z=z.getAttributes();for(let H in Z)if(Z[H].location>=0){let oe=k[H];oe===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor));let ve={};ve.attribute=oe,oe&&oe.data&&(ve.data=oe.data),N[H]=ve,V++}r.attributes=N,r.attributesNum=V,r.index=U}function _(){let v=r.newAttributes;for(let D=0,z=v.length;D<z;D++)v[D]=0}function m(v){p(v,0)}function p(v,D){let z=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;z[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),N[v]!==D&&(i.vertexAttribDivisor(v,D),N[v]=D)}function A(){let v=r.newAttributes,D=r.enabledAttributes;for(let z=0,U=D.length;z<U;z++)D[z]!==v[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function x(v,D,z,U,N,k,V){V===!0?i.vertexAttribIPointer(v,D,z,N,k):i.vertexAttribPointer(v,D,z,U,N,k)}function M(v,D,z,U){_();let N=U.attributes,k=z.getAttributes(),V=D.defaultAttributeValues;for(let Z in k){let H=k[Z];if(H.location>=0){let J=N[Z];if(J===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){let oe=J.normalized,ve=J.itemSize,Pe=e.get(J);if(Pe===void 0)continue;let qe=Pe.buffer,Qe=Pe.type,Je=Pe.bytesPerElement,ie=Qe===i.INT||Qe===i.UNSIGNED_INT||J.gpuType===Wa;if(J.isInterleavedBufferAttribute){let ne=J.data,be=ne.stride,Ee=J.offset;if(ne.isInstancedInterleavedBuffer){for(let we=0;we<H.locationSize;we++)p(H.location+we,ne.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let we=0;we<H.locationSize;we++)m(H.location+we);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let we=0;we<H.locationSize;we++)x(H.location+we,ve/H.locationSize,Qe,oe,be*Je,(Ee+ve/H.locationSize*we)*Je,ie)}else{if(J.isInstancedBufferAttribute){for(let ne=0;ne<H.locationSize;ne++)p(H.location+ne,J.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ne=0;ne<H.locationSize;ne++)m(H.location+ne);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ne=0;ne<H.locationSize;ne++)x(H.location+ne,ve/H.locationSize,Qe,oe,ve*Je,ve/H.locationSize*ne*Je,ie)}}else if(V!==void 0){let oe=V[Z];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(H.location,oe);break;case 3:i.vertexAttrib3fv(H.location,oe);break;case 4:i.vertexAttrib4fv(H.location,oe);break;default:i.vertexAttrib1fv(H.location,oe)}}}}A()}function P(){L();for(let v in n){let D=n[v];for(let z in D){let U=D[z];for(let N in U)u(U[N].object),delete U[N];delete D[z]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let z in D){let U=D[z];for(let N in U)u(U[N].object),delete U[N];delete D[z]}delete n[v.id]}function w(v){for(let D in n){let z=n[D];if(z[v.id]===void 0)continue;let U=z[v.id];for(let N in U)u(U[N].object),delete U[N];delete z[v.id]}}function L(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function px(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Tn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let L=w===Zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Nn&&!L)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:P,maxSamples:C}}function gx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new kn,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let A=r?0:n,x=A*4,M=p.clippingState||null;c.value=M,M=u(g,f,x,d);for(let P=0;P!==x;++P)M[P]=t[P];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=d;x!==_;++x,M+=4)o.copy(h[x]).applyMatrix4(A,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function _x(i){let e=new WeakMap;function t(o,a){return a===Va?o.mapping=is:a===Ga&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Va||a===Ga)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ua(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var js=4,Gf=[.125,.215,.35,.446,.526,.582],us=20,uu=new ns,Hf=new Xe,hu=null,fu=0,du=0,pu=!1,ls=(1+Math.sqrt(5))/2,Ks=1/ls,Wf=[new O(-ls,Ks,0),new O(ls,Ks,0),new O(-Ks,0,ls),new O(Ks,0,ls),new O(0,ls,-Ks),new O(0,ls,Ks),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],xx=new O,Uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=xx}=r;hu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hu,fu,du),this._renderer.xr.enabled=pu,e.scissorTest=!1,Ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Zs,format:Tn,colorSpace:Ki,depthBuffer:!1},s=Xf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(r)),this._blurMaterial=vx(r,e,t)}return s}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,uu)}_sceneToCubeUV(e,t,n,s,r){let c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Hf),h.toneMapping=hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new dn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new xt(new Xt,_),p=!1,A=e.background;A?A.isColor&&(_.color.copy(A),e.background=null,p=!0):(_.color.copy(Hf),p=!0);for(let x=0;x<6;x++){let M=x%3;M===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):M===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));let P=this._cubeSize;Ec(s,M*P,x>2?P:0,P,P),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===is||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ec(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,uu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wf[(s-r-1)%Wf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new xt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let p=[],A=0;for(let w=0;w<us;++w){let L=w/_,y=Math.exp(-L*L/2);p.push(y),w===0?A+=y:w<m&&(A+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/A;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let M=this._sizeLods[s],P=3*M*(s>x-js?s-x+js:0),C=4*(this._cubeSize-M);Ec(t,P,C,3*M,2*M),c.setRenderTarget(t),c.render(h,uu)}};function yx(i){let e=[],t=[],n=[],s=i,r=i-js+1+Gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-js?c=Gf[o-i+js-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,m=2,p=1,A=new Float32Array(_*g*d),x=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let C=0;C<d;C++){let w=C%3*2/3-1,L=C>2?0:-1,y=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];A.set(y,_*g*C),x.set(f,m*g*C);let v=[C,C,C,C,C,C];M.set(v,p*g*C)}let P=new Ct;P.setAttribute("position",new Wt(A,_)),P.setAttribute("uv",new Wt(x,m)),P.setAttribute("faceIndex",new Wt(M,p)),e.push(P),s>js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xf(i,e,t){let n=new Vn(i,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ec(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function vx(i,e,t){let n=new Float32Array(us),s=new O(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function qf(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Yf(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function Mx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Va||c===Ga,u=c===is||c===ss;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Uc(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Uc(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bx(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let A=d.array;_=d.version;for(let x=0,M=A.length;x<M;x+=3){let P=A[x+0],C=A[x+1],w=A[x+2];f.push(P,C,C,w,w,P)}}else if(g!==void 0){let A=g.array;_=g.version;for(let x=0,M=A.length/3-1;x<M;x+=3){let P=x+0,C=x+1,w=x+2;f.push(P,C,C,w,w,P)}}else return;let m=new(su(f)?Dr:Lr)(f,1);m.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Tx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let A=0;A<g;A++)p+=d[A]*_[A];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ax(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let M=a.attributes.position.count*x,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*P*4*h),w=new Ir(C,M,P,h);w.type=Nn,w.needsUpdate=!0;let L=x*4;for(let v=0;v<h;v++){let D=m[v],z=p[v],U=A[v],N=M*P*4*v;for(let k=0;k<D.count;k++){let V=k*L;d===!0&&(s.fromBufferAttribute(D,k),C[N+V+0]=s.x,C[N+V+1]=s.y,C[N+V+2]=s.z,C[N+V+3]=0),g===!0&&(s.fromBufferAttribute(z,k),C[N+V+4]=s.x,C[N+V+5]=s.y,C[N+V+6]=s.z,C[N+V+7]=0),_===!0&&(s.fromBufferAttribute(U,k),C[N+V+8]=s.x,C[N+V+9]=s.y,C[N+V+10]=s.z,C[N+V+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new Ae(M,P)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wx(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var fd=new nn,Zf=new Vr(1,1),dd=new Ir,pd=new ca,md=new Fr,Jf=[],$f=[],Kf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rc(i,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Qf.set(n),i.uniformMatrix2fv(this.addr,!1,Qf),Ft(t,n)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),Ft(t,n)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Kf.set(n),i.uniformMatrix4fv(this.addr,!1,Kf),Ft(t,n)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zf.compareFunction=tu,r=Zf):r=fd,t.setTexture2D(e||r,s)}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||md,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function Yx(i){switch(i){case 5126:return Ux;case 35664:return Cx;case 35665:return Rx;case 35666:return Ix;case 35674:return Px;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return kx;case 36295:return Vx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function Zx(i,e){i.uniform1fv(this.addr,e)}function Jx(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function $x(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function Kx(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function jx(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qx(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ey(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ty(i,e){i.uniform1iv(this.addr,e)}function ny(i,e){i.uniform2iv(this.addr,e)}function iy(i,e){i.uniform3iv(this.addr,e)}function sy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function oy(i,e){i.uniform2uiv(this.addr,e)}function ay(i,e){i.uniform3uiv(this.addr,e)}function cy(i,e){i.uniform4uiv(this.addr,e)}function ly(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fd,r[o])}function uy(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pd,r[o])}function hy(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||md,r[o])}function fy(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dd,r[o])}function dy(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return $x;case 35666:return Kx;case 35674:return jx;case 35675:return Qx;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return oy;case 36295:return ay;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return fy}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},_u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function ed(i,e){i.seq.push(e),i.map[e.id]=e}function py(i,e,t){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),o=mu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ed(t,l===void 0?new gu(a,i,e):new _u(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new xu(a),ed(t,h)),t=h}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);py(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function td(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var my=37297,gy=0;function _y(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var nd=new nt;function xy(i){ut._getMatrix(nd,ut.workingColorSpace,i);let e=`mat3( ${nd.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function id(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_y(i.getShaderSource(e),a)}else return r}function yy(i,e){let t=xy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vy(i,e){let t;switch(e){case mf:t="Linear";break;case gf:t="Reinhard";break;case _f:t="Cineon";break;case xf:t="ACESFilmic";break;case vf:t="AgX";break;case Mf:t="Neutral";break;case yf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new O;function My(){ut.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function by(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fo(i){return i!==""}function sd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(Ay,wy)}var Ey=new Map;function wy(i,e){let t=st[e];if(t===void 0){let n=Ey.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(Uy,Cy)}function Cy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ry(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Iy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Py(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ss&&(e="ENVMAP_MODE_REFRACTION"),e}function Ly(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xl:e="ENVMAP_BLENDING_MULTIPLY";break;case df:e="ENVMAP_BLENDING_MIX";break;case pf:e="ENVMAP_BLENDING_ADD";break}return e}function Dy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ny(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ry(t),l=Iy(t),u=Py(t),h=Ly(t),f=Dy(t),d=Sy(t),g=by(r),_=s.createProgram(),m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(m=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?st.tonemapping_pars_fragment:"",t.toneMapping!==hi?vy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),My(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=yu(o),o=sd(o,t),o=rd(o,t),a=yu(a),a=sd(a,t),a=rd(a,t),o=od(o),a=od(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=A+m+o,M=A+p+a,P=td(s,s.VERTEX_SHADER,x),C=td(s,s.FRAGMENT_SHADER,M);s.attachShader(_,P),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(D){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(P)||"",N=s.getShaderInfoLog(C)||"",k=z.trim(),V=U.trim(),Z=N.trim(),H=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,C);else{let oe=id(s,P,"vertex"),ve=id(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+oe+`
`+ve)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(V===""||Z==="")&&(J=!1);J&&(D.diagnostics={runnable:H,programLog:k,vertexShader:{log:V,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(P),s.deleteShader(C),L=new Qs(s,_),y=Ty(s,_)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,my)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=C,this}var Fy=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=Fy++,this.code=e,this.usedTimes=0}};function Oy(i,e,t,n,s,r,o){let a=new Pr,c=new vu,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,v,D,z,U){let N=z.fog,k=U.geometry,V=y.isMeshStandardMaterial?z.environment:null,Z=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),H=Z&&Z.mapping===ro?Z.image.height:null,J=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let oe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ve=oe!==void 0?oe.length:0,Pe=0;k.morphAttributes.position!==void 0&&(Pe=1),k.morphAttributes.normal!==void 0&&(Pe=2),k.morphAttributes.color!==void 0&&(Pe=3);let qe,Qe,Je,ie;if(J){let ft=Yn[J];qe=ft.vertexShader,Qe=ft.fragmentShader}else qe=y.vertexShader,Qe=y.fragmentShader,c.update(y),Je=c.getVertexShaderID(y),ie=c.getFragmentShaderID(y);let ne=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ee=U.isInstancedMesh===!0,we=U.isBatchedMesh===!0,pe=!!y.map,Ce=!!y.matcap,I=!!Z,ee=!!y.aoMap,re=!!y.lightMap,Q=!!y.bumpMap,j=!!y.normalMap,he=!!y.displacementMap,ue=!!y.emissiveMap,_e=!!y.metalnessMap,Ye=!!y.roughnessMap,De=y.anisotropy>0,R=y.clearcoat>0,b=y.dispersion>0,W=y.iridescence>0,te=y.sheen>0,ae=y.transmission>0,se=De&&!!y.anisotropyMap,Ne=R&&!!y.clearcoatMap,Me=R&&!!y.clearcoatNormalMap,ze=R&&!!y.clearcoatRoughnessMap,Fe=W&&!!y.iridescenceMap,de=W&&!!y.iridescenceThicknessMap,Se=te&&!!y.sheenColorMap,Ze=te&&!!y.sheenRoughnessMap,He=!!y.specularMap,Te=!!y.specularColorMap,Le=!!y.specularIntensityMap,B=ae&&!!y.transmissionMap,le=ae&&!!y.thicknessMap,xe=!!y.gradientMap,Re=!!y.alphaMap,ge=y.alphaTest>0,ce=!!y.alphaHash,ke=!!y.extensions,Ke=hi;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let mt={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:qe,fragmentShader:Qe,defines:y.defines,customVertexShaderID:Je,customFragmentShaderID:ie,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:we,batchingColor:we&&U._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&U.instanceColor!==null,instancingMorph:Ee&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Ki,alphaToCoverage:!!y.alphaToCoverage,map:pe,matcap:Ce,envMap:I,envMapMode:I&&Z.mapping,envMapCubeUVHeight:H,aoMap:ee,lightMap:re,bumpMap:Q,normalMap:j,displacementMap:f&&he,emissiveMap:ue,normalMapObjectSpace:j&&y.normalMapType===Af,normalMapTangentSpace:j&&y.normalMapType===eu,metalnessMap:_e,roughnessMap:Ye,anisotropy:De,anisotropyMap:se,clearcoat:R,clearcoatMap:Ne,clearcoatNormalMap:Me,clearcoatRoughnessMap:ze,dispersion:b,iridescence:W,iridescenceMap:Fe,iridescenceThicknessMap:de,sheen:te,sheenColorMap:Se,sheenRoughnessMap:Ze,specularMap:He,specularColorMap:Te,specularIntensityMap:Le,transmission:ae,transmissionMap:B,thicknessMap:le,gradientMap:xe,opaque:y.transparent===!1&&y.blending===Ji&&y.alphaToCoverage===!1,alphaMap:Re,alphaTest:ge,alphaHash:ce,combine:y.combine,mapUv:pe&&_(y.map.channel),aoMapUv:ee&&_(y.aoMap.channel),lightMapUv:re&&_(y.lightMap.channel),bumpMapUv:Q&&_(y.bumpMap.channel),normalMapUv:j&&_(y.normalMap.channel),displacementMapUv:he&&_(y.displacementMap.channel),emissiveMapUv:ue&&_(y.emissiveMap.channel),metalnessMapUv:_e&&_(y.metalnessMap.channel),roughnessMapUv:Ye&&_(y.roughnessMap.channel),anisotropyMapUv:se&&_(y.anisotropyMap.channel),clearcoatMapUv:Ne&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:de&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&_(y.sheenRoughnessMap.channel),specularMapUv:He&&_(y.specularMap.channel),specularColorMapUv:Te&&_(y.specularColorMap.channel),specularIntensityMapUv:Le&&_(y.specularIntensityMap.channel),transmissionMapUv:B&&_(y.transmissionMap.channel),thicknessMapUv:le&&_(y.thicknessMap.channel),alphaMapUv:Re&&_(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(j||De),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(pe||Re),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Pe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:pe&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:ue&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qn,flipSided:y.side===Qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ke&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&y.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)v.push(D),v.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(A(v,y),x(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function A(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function x(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let v=g[y.type],D;if(v){let z=Yn[v];D=Ff.clone(z.uniforms)}else D=y.uniforms;return D}function P(y,v){let D;for(let z=0,U=u.length;z<U;z++){let N=u[z];if(N.cacheKey===v){D=N,++D.usedTimes;break}}return D===void 0&&(D=new Ny(i,v,y,r),u.push(D)),D}function C(y){if(--y.usedTimes===0){let v=u.indexOf(y);u[v]=u[u.length-1],u.pop(),y.destroy()}}function w(y){c.remove(y)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:C,releaseShaderCache:w,programs:u,dispose:L}}function By(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ld(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,_,m){let p=o(h,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||zy),n.length>1&&n.sort(f||cd),s.length>1&&s.sort(f||cd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function ky(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ld,i.set(n,[o])):s>=r.length?(o=new ld,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Xe};break;case"SpotLight":t={position:new O,direction:new O,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Gy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hy=0;function Wy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xy(i){let e=new Vy,t=Gy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new vt,o=new vt;function a(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,A=0,x=0,M=0,P=0,C=0,w=0;l.sort(Wy);for(let y=0,v=l.length;y<v;y++){let D=l[y],z=D.color,U=D.intensity,N=D.distance,k=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=z.r*U,h+=z.g*U,f+=z.b*U;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],U);w++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,H=t.get(D);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=D.shadow.matrix,A++}n.directional[d]=V,d++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(z).multiplyScalar(U),V.distance=N,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[_]=V;let Z=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,Z.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=Z.matrix,D.castShadow){let H=t.get(D);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=k,M++}_++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(z).multiplyScalar(U),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=V,m++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let Z=D.shadow,H=t.get(D);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=V,g++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(U),V.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==A||L.numPointShadows!==x||L.numSpotShadows!==M||L.numSpotMaps!==P||L.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=w,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=A,L.numPointShadows=x,L.numSpotShadows=M,L.numSpotMaps=P,L.numLightProbes=w,n.version=Hy++)}function c(l,u){let h=0,f=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let x=l[p];if(x.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),h++}else if(x.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let M=n.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function ud(i){let e=new Xy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ud(i),e.set(s,[a])):r>=o.length?(a=new ud(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`;function Jy(i,e,t){let n=new Bs,s=new Ae,r=new Ae,o=new gt,a=new Ma({depthPacking:Tf}),c=new Sa,l={},u=t.maxTextureSize,h={[ci]:Qt,[Qt]:ci,[qn]:qn},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Yy,fragmentShader:Zy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let p=this.type;this.render=function(C,w,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ui),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=p!==Xn&&this.type===Xn,N=p===Xn&&this.type!==Xn;for(let k=0,V=C.length;k<V;k++){let Z=C[k],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();if(s.multiply(J),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,H.mapSize.y=r.y)),H.map===null||U===!0||N===!0){let ve=this.type!==Xn?{minFilter:tn,magFilter:tn}:{};H.map!==null&&H.map.dispose(),H.map=new Vn(s.x,s.y,ve),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let oe=H.getViewportCount();for(let ve=0;ve<oe;ve++){let Pe=H.getViewport(ve);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),z.viewport(o),H.updateMatrices(Z,ve),n=H.getFrustum(),M(w,L,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===Xn&&A(H,L),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,D)};function A(C,w){let L=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Vn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(w,null,L,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(w,null,L,d,_,null)}function x(C,w,L,y){let v=null,D=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)v=D;else if(v=L.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let z=v.uuid,U=w.uuid,N=l[z];N===void 0&&(N={},l[z]=N);let k=N[U];k===void 0&&(k=v.clone(),N[U]=k,w.addEventListener("dispose",P)),v=k}if(v.visible=w.visible,v.wireframe=w.wireframe,y===Xn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:h[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=i.properties.get(v);z.light=L}return v}function M(C,w,L,y,v){if(C.visible===!1)return;if(C.layers.test(w.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Xn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);let U=e.update(C),N=C.material;if(Array.isArray(N)){let k=U.groups;for(let V=0,Z=k.length;V<Z;V++){let H=k[V],J=N[H.materialIndex];if(J&&J.visible){let oe=x(C,J,y,v);C.onBeforeShadow(i,C,w,L,U,oe,H),i.renderBufferDirect(L,null,U,oe,C,H),C.onAfterShadow(i,C,w,L,U,oe,H)}}}else if(N.visible){let k=x(C,N,y,v);C.onBeforeShadow(i,C,w,L,U,k,null),i.renderBufferDirect(L,null,U,k,C,null),C.onAfterShadow(i,C,w,L,U,k,null)}}let z=C.children;for(let U=0,N=z.length;U<N;U++)M(z[U],w,L,y,v)}function P(C){C.target.removeEventListener("dispose",P);for(let L in l){let y=l[L],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var $y={[Da]:Na,[Fa]:za,[Oa]:ka,[$i]:Ba,[Na]:Da,[za]:Fa,[ka]:Oa,[Ba]:$i};function Ky(i,e){function t(){let B=!1,le=new gt,xe=null,Re=new gt(0,0,0,0);return{setMask:function(ge){xe!==ge&&!B&&(i.colorMask(ge,ge,ge,ge),xe=ge)},setLocked:function(ge){B=ge},setClear:function(ge,ce,ke,Ke,mt){mt===!0&&(ge*=Ke,ce*=Ke,ke*=Ke),le.set(ge,ce,ke,Ke),Re.equals(le)===!1&&(i.clearColor(ge,ce,ke,Ke),Re.copy(le))},reset:function(){B=!1,xe=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,xe=null,Re=null,ge=null;return{setReversed:function(ce){if(le!==ce){let ke=e.get("EXT_clip_control");ce?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),le=ce;let Ke=ge;ge=null,this.setClear(Ke)}},getReversed:function(){return le},setTest:function(ce){ce?ne(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ce){xe!==ce&&!B&&(i.depthMask(ce),xe=ce)},setFunc:function(ce){if(le&&(ce=$y[ce]),Re!==ce){switch(ce){case Da:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=ce}},setLocked:function(ce){B=ce},setClear:function(ce){ge!==ce&&(le&&(ce=1-ce),i.clearDepth(ce),ge=ce)},reset:function(){B=!1,xe=null,Re=null,ge=null,le=!1}}}function s(){let B=!1,le=null,xe=null,Re=null,ge=null,ce=null,ke=null,Ke=null,mt=null;return{setTest:function(ft){B||(ft?ne(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(ft){le!==ft&&!B&&(i.stencilMask(ft),le=ft)},setFunc:function(ft,Rt,an){(xe!==ft||Re!==Rt||ge!==an)&&(i.stencilFunc(ft,Rt,an),xe=ft,Re=Rt,ge=an)},setOp:function(ft,Rt,an){(ce!==ft||ke!==Rt||Ke!==an)&&(i.stencilOp(ft,Rt,an),ce=ft,ke=Rt,Ke=an)},setLocked:function(ft){B=ft},setClear:function(ft){mt!==ft&&(i.clearStencil(ft),mt=ft)},reset:function(){B=!1,le=null,xe=null,Re=null,ge=null,ce=null,ke=null,Ke=null,mt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,A=null,x=null,M=null,P=null,C=null,w=new Xe(0,0,0),L=0,y=!1,v=null,D=null,z=null,U=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Z>=2);let J=null,oe={},ve=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),qe=new gt().fromArray(ve),Qe=new gt().fromArray(Pe);function Je(B,le,xe,Re){let ge=new Uint8Array(4),ce=i.createTexture();i.bindTexture(B,ce),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<xe;ke++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(le+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ce}let ie={};ie[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc($i),Q(!1),j(kl),ne(i.CULL_FACE),ee(ui);function ne(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function be(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ee(B,le){return h[B]!==le?(i.bindFramebuffer(B,le),h[B]=le,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=le),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=le),!0):!1}function we(B,le){let xe=d,Re=!1;if(B){xe=f.get(le),xe===void 0&&(xe=[],f.set(le,xe));let ge=B.textures;if(xe.length!==ge.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,ke=ge.length;ce<ke;ce++)xe[ce]=i.COLOR_ATTACHMENT0+ce;xe.length=ge.length,Re=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(xe)}function pe(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let Ce={[Ai]:i.FUNC_ADD,[Jh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};Ce[Kh]=i.MIN,Ce[jh]=i.MAX;let I={[Qh]:i.ZERO,[ef]:i.ONE,[tf]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(B,le,xe,Re,ge,ce,ke,Ke,mt,ft){if(B===ui){_===!0&&(be(i.BLEND),_=!1);return}if(_===!1&&(ne(i.BLEND),_=!0),B!==Zh){if(B!==m||ft!==y){if((p!==Ai||M!==Ai)&&(i.blendEquation(i.FUNC_ADD),p=Ai,M=Ai),ft)switch(B){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gl:i.blendFunc(i.ONE,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}A=null,x=null,P=null,C=null,w.set(0,0,0),L=0,m=B,y=ft}return}ge=ge||le,ce=ce||xe,ke=ke||Re,(le!==p||ge!==M)&&(i.blendEquationSeparate(Ce[le],Ce[ge]),p=le,M=ge),(xe!==A||Re!==x||ce!==P||ke!==C)&&(i.blendFuncSeparate(I[xe],I[Re],I[ce],I[ke]),A=xe,x=Re,P=ce,C=ke),(Ke.equals(w)===!1||mt!==L)&&(i.blendColor(Ke.r,Ke.g,Ke.b,mt),w.copy(Ke),L=mt),m=B,y=!1}function re(B,le){B.side===qn?be(i.CULL_FACE):ne(i.CULL_FACE);let xe=B.side===Qt;le&&(xe=!xe),Q(xe),B.blending===Ji&&B.transparent===!1?ee(ui):ee(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Re=B.stencilWrite;a.setTest(Re),Re&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ue(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(B){v!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),v=B)}function j(B){B!==Xh?(ne(i.CULL_FACE),B!==D&&(B===kl?i.cullFace(i.BACK):B===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),D=B}function he(B){B!==z&&(V&&i.lineWidth(B),z=B)}function ue(B,le,xe){B?(ne(i.POLYGON_OFFSET_FILL),(U!==le||N!==xe)&&(i.polygonOffset(le,xe),U=le,N=xe)):be(i.POLYGON_OFFSET_FILL)}function _e(B){B?ne(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Ye(B){B===void 0&&(B=i.TEXTURE0+k-1),J!==B&&(i.activeTexture(B),J=B)}function De(B,le,xe){xe===void 0&&(J===null?xe=i.TEXTURE0+k-1:xe=J);let Re=oe[xe];Re===void 0&&(Re={type:void 0,texture:void 0},oe[xe]=Re),(Re.type!==B||Re.texture!==le)&&(J!==xe&&(i.activeTexture(xe),J=xe),i.bindTexture(B,le||ie[B]),Re.type=B,Re.texture=le)}function R(){let B=oe[J];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ze(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(B){qe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),qe.copy(B))}function Ze(B){Qe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Qe.copy(B))}function He(B,le){let xe=l.get(le);xe===void 0&&(xe=new WeakMap,l.set(le,xe));let Re=xe.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(le,B.name),xe.set(B,Re))}function Te(B,le){let Re=l.get(le).get(B);c.get(le)!==Re&&(i.uniformBlockBinding(le,Re,B.__bindingPointIndex),c.set(le,Re))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,oe={},h={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,A=null,x=null,M=null,P=null,C=null,w=new Xe(0,0,0),L=0,y=!1,v=null,D=null,z=null,U=null,N=null,qe.set(0,0,i.canvas.width,i.canvas.height),Qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:be,bindFramebuffer:Ee,drawBuffers:we,useProgram:pe,setBlending:ee,setMaterial:re,setFlipSided:Q,setCullFace:j,setLineWidth:he,setPolygonOffset:ue,setScissorTest:_e,activeTexture:Ye,bindTexture:De,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:Fe,texImage3D:de,updateUBOMapping:He,uniformBlockBinding:Te,texStorage2D:Me,texStorage3D:ze,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:se,compressedTexSubImage3D:Ne,scissor:Se,viewport:Ze,reset:Le}}function jy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return d?new OffscreenCanvas(R,b):Rr("canvas")}function _(R,b,W){let te=1,ae=De(R);if((ae.width>W||ae.height>W)&&(te=W/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let se=Math.floor(te*ae.width),Ne=Math.floor(te*ae.height);h===void 0&&(h=g(se,Ne));let Me=b?g(se,Ne):h;return Me.width=se,Me.height=Ne,Me.getContext("2d").drawImage(R,0,0,se,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+se+"x"+Ne+")."),Me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,b,W,te,ae=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se=b;if(b===i.RED&&(W===i.FLOAT&&(se=i.R32F),W===i.HALF_FLOAT&&(se=i.R16F),W===i.UNSIGNED_BYTE&&(se=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.R8UI),W===i.UNSIGNED_SHORT&&(se=i.R16UI),W===i.UNSIGNED_INT&&(se=i.R32UI),W===i.BYTE&&(se=i.R8I),W===i.SHORT&&(se=i.R16I),W===i.INT&&(se=i.R32I)),b===i.RG&&(W===i.FLOAT&&(se=i.RG32F),W===i.HALF_FLOAT&&(se=i.RG16F),W===i.UNSIGNED_BYTE&&(se=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RG8UI),W===i.UNSIGNED_SHORT&&(se=i.RG16UI),W===i.UNSIGNED_INT&&(se=i.RG32UI),W===i.BYTE&&(se=i.RG8I),W===i.SHORT&&(se=i.RG16I),W===i.INT&&(se=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RGB8UI),W===i.UNSIGNED_SHORT&&(se=i.RGB16UI),W===i.UNSIGNED_INT&&(se=i.RGB32UI),W===i.BYTE&&(se=i.RGB8I),W===i.SHORT&&(se=i.RGB16I),W===i.INT&&(se=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),W===i.UNSIGNED_INT&&(se=i.RGBA32UI),W===i.BYTE&&(se=i.RGBA8I),W===i.SHORT&&(se=i.RGBA16I),W===i.INT&&(se=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),b===i.RGBA){let Ne=ae?Ur:ut.getTransfer(te);W===i.FLOAT&&(se=i.RGBA32F),W===i.HALF_FLOAT&&(se=i.RGBA16F),W===i.UNSIGNED_BYTE&&(se=Ne===_t?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function M(R,b){let W;return R?b===null||b===Ri||b===Js?W=i.DEPTH24_STENCIL8:b===Nn?W=i.DEPTH32F_STENCIL8:b===Ys&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ri||b===Js?W=i.DEPTH_COMPONENT24:b===Nn?W=i.DEPTH_COMPONENT32F:b===Ys&&(W=i.DEPTH_COMPONENT16),W}function P(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==Pn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=R.target;b.removeEventListener("dispose",C),L(b),b.isVideoTexture&&u.delete(b)}function w(R){let b=R.target;b.removeEventListener("dispose",w),v(b)}function L(R){let b=n.get(R);if(b.__webglInit===void 0)return;let W=R.source,te=f.get(W);if(te){let ae=te[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&y(R),Object.keys(te).length===0&&f.delete(W)}n.remove(R)}function y(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let W=R.source,te=f.get(W);delete te[b.__cacheKey],o.memory.textures--}function v(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let ae=0;ae<b.__webglFramebuffer[te].length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[te][ae]);else i.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)i.deleteFramebuffer(b.__webglFramebuffer[te]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=R.textures;for(let te=0,ae=W.length;te<ae;te++){let se=n.get(W[te]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(W[te])}n.remove(R)}let D=0;function z(){D=0}function U(){let R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function N(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function k(R,b){let W=n.get(R);if(R.isVideoTexture&&_e(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let te=R.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(W,R,b);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function V(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ie(W,R,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Z(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ie(W,R,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function H(R,b){let W=n.get(R);if(R.version>0&&W.__version!==R.version){ne(W,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let J={[ia]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},oe={[tn]:i.NEAREST,[Sf]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},ve={[Ef]:i.NEVER,[Pf]:i.ALWAYS,[wf]:i.LESS,[tu]:i.LEQUAL,[Uf]:i.EQUAL,[If]:i.GEQUAL,[Cf]:i.GREATER,[Rf]:i.NOTEQUAL};function Pe(R,b){if(b.type===Nn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Pn||b.magFilter===Ha||b.magFilter===oo||b.magFilter===Ci||b.minFilter===Pn||b.minFilter===Ha||b.minFilter===oo||b.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,J[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,oe[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,oe[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==oo&&b.minFilter!==Ci||b.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function qe(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C));let te=b.source,ae=f.get(te);ae===void 0&&(ae={},f.set(te,ae));let se=N(b);if(se!==R.__cacheKey){ae[se]===void 0&&(ae[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ae[se].usedTimes++;let Ne=ae[R.__cacheKey];Ne!==void 0&&(ae[R.__cacheKey].usedTimes--,Ne.usedTimes===0&&y(b)),R.__cacheKey=se,R.__webglTexture=ae[se].texture}return W}function Qe(R,b,W){return Math.floor(Math.floor(R/W)/b)}function Je(R,b,W,te){let se=R.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,te,b.data);else{se.sort((de,Se)=>de.start-Se.start);let Ne=0;for(let de=1;de<se.length;de++){let Se=se[Ne],Ze=se[de],He=Se.start+Se.count,Te=Qe(Ze.start,b.width,4),Le=Qe(Se.start,b.width,4);Ze.start<=He+1&&Te===Le&&Qe(Ze.start+Ze.count-1,b.width,4)===Te?Se.count=Math.max(Se.count,Ze.start+Ze.count-Se.start):(++Ne,se[Ne]=Ze)}se.length=Ne+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),ze=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let de=0,Se=se.length;de<Se;de++){let Ze=se[de],He=Math.floor(Ze.start/4),Te=Math.ceil(Ze.count/4),Le=He%b.width,B=Math.floor(He/b.width),le=Te,xe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Le,B,le,xe,W,te,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function ie(R,b,W){let te=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=i.TEXTURE_3D);let ae=qe(R,b),se=b.source;t.bindTexture(te,R.__webglTexture,i.TEXTURE0+W);let Ne=n.get(se);if(se.version!==Ne.__version||ae===!0){t.activeTexture(i.TEXTURE0+W);let Me=ut.getPrimaries(ut.workingColorSpace),ze=b.colorSpace===fi?null:ut.getPrimaries(b.colorSpace),Fe=b.colorSpace===fi||Me===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let de=_(b.image,!1,s.maxTextureSize);de=Ye(b,de);let Se=r.convert(b.format,b.colorSpace),Ze=r.convert(b.type),He=x(b.internalFormat,Se,Ze,b.colorSpace,b.isVideoTexture);Pe(te,b);let Te,Le=b.mipmaps,B=b.isVideoTexture!==!0,le=Ne.__version===void 0||ae===!0,xe=se.dataReady,Re=P(b,de);if(b.isDepthTexture)He=M(b.format===$s,b.type),le&&(B?t.texStorage2D(i.TEXTURE_2D,1,He,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,He,de.width,de.height,0,Se,Ze,null));else if(b.isDataTexture)if(Le.length>0){B&&le&&t.texStorage2D(i.TEXTURE_2D,Re,He,Le[0].width,Le[0].height);for(let ge=0,ce=Le.length;ge<ce;ge++)Te=Le[ge],B?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Te.width,Te.height,Se,Ze,Te.data):t.texImage2D(i.TEXTURE_2D,ge,He,Te.width,Te.height,0,Se,Ze,Te.data);b.generateMipmaps=!1}else B?(le&&t.texStorage2D(i.TEXTURE_2D,Re,He,de.width,de.height),xe&&Je(b,de,Se,Ze)):t.texImage2D(i.TEXTURE_2D,0,He,de.width,de.height,0,Se,Ze,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){B&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,He,Le[0].width,Le[0].height,de.depth);for(let ge=0,ce=Le.length;ge<ce;ge++)if(Te=Le[ge],b.format!==Tn)if(Se!==null)if(B){if(xe)if(b.layerUpdates.size>0){let ke=lu(Te.width,Te.height,b.format,b.type);for(let Ke of b.layerUpdates){let mt=Te.data.subarray(Ke*ke/Te.data.BYTES_PER_ELEMENT,(Ke+1)*ke/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Ke,Te.width,Te.height,1,Se,mt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Te.width,Te.height,de.depth,Se,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,He,Te.width,Te.height,de.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Te.width,Te.height,de.depth,Se,Ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,He,Te.width,Te.height,de.depth,0,Se,Ze,Te.data)}else{B&&le&&t.texStorage2D(i.TEXTURE_2D,Re,He,Le[0].width,Le[0].height);for(let ge=0,ce=Le.length;ge<ce;ge++)Te=Le[ge],b.format!==Tn?Se!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Te.width,Te.height,Se,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,He,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Te.width,Te.height,Se,Ze,Te.data):t.texImage2D(i.TEXTURE_2D,ge,He,Te.width,Te.height,0,Se,Ze,Te.data)}else if(b.isDataArrayTexture)if(B){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,He,de.width,de.height,de.depth),xe)if(b.layerUpdates.size>0){let ge=lu(de.width,de.height,b.format,b.type);for(let ce of b.layerUpdates){let ke=de.data.subarray(ce*ge/de.data.BYTES_PER_ELEMENT,(ce+1)*ge/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,de.width,de.height,1,Se,Ze,ke)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,Ze,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,de.width,de.height,de.depth,0,Se,Ze,de.data);else if(b.isData3DTexture)B?(le&&t.texStorage3D(i.TEXTURE_3D,Re,He,de.width,de.height,de.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,Ze,de.data)):t.texImage3D(i.TEXTURE_3D,0,He,de.width,de.height,de.depth,0,Se,Ze,de.data);else if(b.isFramebufferTexture){if(le)if(B)t.texStorage2D(i.TEXTURE_2D,Re,He,de.width,de.height);else{let ge=de.width,ce=de.height;for(let ke=0;ke<Re;ke++)t.texImage2D(i.TEXTURE_2D,ke,He,ge,ce,0,Se,Ze,null),ge>>=1,ce>>=1}}else if(Le.length>0){if(B&&le){let ge=De(Le[0]);t.texStorage2D(i.TEXTURE_2D,Re,He,ge.width,ge.height)}for(let ge=0,ce=Le.length;ge<ce;ge++)Te=Le[ge],B?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Se,Ze,Te):t.texImage2D(i.TEXTURE_2D,ge,He,Se,Ze,Te);b.generateMipmaps=!1}else if(B){if(le){let ge=De(de);t.texStorage2D(i.TEXTURE_2D,Re,He,ge.width,ge.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ze,de)}else t.texImage2D(i.TEXTURE_2D,0,He,Se,Ze,de);m(b)&&p(te),Ne.__version=se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ne(R,b,W){if(b.image.length!==6)return;let te=qe(R,b),ae=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let se=n.get(ae);if(ae.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+W);let Ne=ut.getPrimaries(ut.workingColorSpace),Me=b.colorSpace===fi?null:ut.getPrimaries(b.colorSpace),ze=b.colorSpace===fi||Ne===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Fe=b.isCompressedTexture||b.image[0].isCompressedTexture,de=b.image[0]&&b.image[0].isDataTexture,Se=[];for(let ce=0;ce<6;ce++)!Fe&&!de?Se[ce]=_(b.image[ce],!0,s.maxCubemapSize):Se[ce]=de?b.image[ce].image:b.image[ce],Se[ce]=Ye(b,Se[ce]);let Ze=Se[0],He=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),Le=x(b.internalFormat,He,Te,b.colorSpace),B=b.isVideoTexture!==!0,le=se.__version===void 0||te===!0,xe=ae.dataReady,Re=P(b,Ze);Pe(i.TEXTURE_CUBE_MAP,b);let ge;if(Fe){B&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Le,Ze.width,Ze.height);for(let ce=0;ce<6;ce++){ge=Se[ce].mipmaps;for(let ke=0;ke<ge.length;ke++){let Ke=ge[ke];b.format!==Tn?He!==null?B?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,0,0,Ke.width,Ke.height,He,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,Le,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,0,0,Ke.width,Ke.height,He,Te,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke,Le,Ke.width,Ke.height,0,He,Te,Ke.data)}}}else{if(ge=b.mipmaps,B&&le){ge.length>0&&Re++;let ce=De(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Le,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(de){B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Se[ce].width,Se[ce].height,He,Te,Se[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,Se[ce].width,Se[ce].height,0,He,Te,Se[ce].data);for(let ke=0;ke<ge.length;ke++){let mt=ge[ke].image[ce].image;B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,0,0,mt.width,mt.height,He,Te,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,Le,mt.width,mt.height,0,He,Te,mt.data)}}else{B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,He,Te,Se[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Le,He,Te,Se[ce]);for(let ke=0;ke<ge.length;ke++){let Ke=ge[ke];B?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,0,0,He,Te,Ke.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ke+1,Le,He,Te,Ke.image[ce])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),se.__version=ae.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function be(R,b,W,te,ae,se){let Ne=r.convert(W.format,W.colorSpace),Me=r.convert(W.type),ze=x(W.internalFormat,Ne,Me,W.colorSpace),Fe=n.get(b),de=n.get(W);if(de.__renderTarget=b,!Fe.__hasExternalTextures){let Se=Math.max(1,b.width>>se),Ze=Math.max(1,b.height>>se);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,se,ze,Se,Ze,b.depth,0,Ne,Me,null):t.texImage2D(ae,se,ze,Se,Ze,0,Ne,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ue(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ae,de.__webglTexture,0,he(b)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ae,de.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(R,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let te=b.depthTexture,ae=te&&te.isDepthTexture?te.type:null,se=M(b.stencilBuffer,ae),Ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=he(b);ue(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,se,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,R)}else{let te=b.textures;for(let ae=0;ae<te.length;ae++){let se=te[ae],Ne=r.convert(se.format,se.colorSpace),Me=r.convert(se.type),ze=x(se.internalFormat,Ne,Me,se.colorSpace),Fe=he(b);W&&ue(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,ze,b.width,b.height):ue(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,ze,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ze,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(b.depthTexture);te.__renderTarget=b,(!te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);let ae=te.__webglTexture,se=he(b);if(b.depthTexture.format===Is)ue(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(b.depthTexture.format===$s)ue(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function pe(R){let b=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=te}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let te=R.texture.mipmaps;te&&te.length>0?we(b.__webglFramebuffer[0],R):we(b.__webglFramebuffer,R)}else if(W){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=i.createRenderbuffer(),Ee(b.__webglDepthbuffer[te],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,se)}}else{let te=R.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ee(b.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(R,b,W){let te=n.get(R);b!==void 0&&be(te.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&pe(R)}function I(R){let b=R.texture,W=n.get(R),te=n.get(b);R.addEventListener("dispose",w);let ae=R.textures,se=R.isWebGLCubeRenderTarget===!0,Ne=ae.length>1;if(Ne||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=b.version,o.memory.textures++),se){W.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[Me]=[];for(let ze=0;ze<b.mipmaps.length;ze++)W.__webglFramebuffer[Me][ze]=i.createFramebuffer()}else W.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Me=0;Me<b.mipmaps.length;Me++)W.__webglFramebuffer[Me]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let Me=0,ze=ae.length;Me<ze;Me++){let Fe=n.get(ae[Me]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ue(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Me=0;Me<ae.length;Me++){let ze=ae[Me];W.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Me]);let Fe=r.convert(ze.format,ze.colorSpace),de=r.convert(ze.type),Se=x(ze.internalFormat,Fe,de,ze.colorSpace,R.isXRRenderTarget===!0),Ze=he(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Se,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,W.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,b);for(let Me=0;Me<6;Me++)if(b.mipmaps&&b.mipmaps.length>0)for(let ze=0;ze<b.mipmaps.length;ze++)be(W.__webglFramebuffer[Me][ze],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ze);else be(W.__webglFramebuffer[Me],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let Me=0,ze=ae.length;Me<ze;Me++){let Fe=ae[Me],de=n.get(Fe),Se=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Se=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,de.__webglTexture),Pe(Se,Fe),be(W.__webglFramebuffer,R,Fe,i.COLOR_ATTACHMENT0+Me,Se,0),m(Fe)&&p(Se)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,te.__webglTexture),Pe(Me,b),b.mipmaps&&b.mipmaps.length>0)for(let ze=0;ze<b.mipmaps.length;ze++)be(W.__webglFramebuffer[ze],R,b,i.COLOR_ATTACHMENT0,Me,ze);else be(W.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,Me,0);m(b)&&p(Me),t.unbindTexture()}R.depthBuffer&&pe(R)}function ee(R){let b=R.textures;for(let W=0,te=b.length;W<te;W++){let ae=b[W];if(m(ae)){let se=A(R),Ne=n.get(ae).__webglTexture;t.bindTexture(se,Ne),p(se),t.unbindTexture()}}}let re=[],Q=[];function j(R){if(R.samples>0){if(ue(R)===!1){let b=R.textures,W=R.width,te=R.height,ae=i.COLOR_BUFFER_BIT,se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(R),Me=b.length>1;if(Me)for(let Fe=0;Fe<b.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let ze=R.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Fe=0;Fe<b.length;Fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Fe]);let de=n.get(b[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,W,te,0,0,W,te,ae,i.NEAREST),c===!0&&(re.length=0,Q.length=0,re.push(i.COLOR_ATTACHMENT0+Fe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(re.push(se),Q.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Fe=0;Fe<b.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Fe]);let de=n.get(b[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function he(R){return Math.min(s.maxSamples,R.samples)}function ue(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function _e(R){let b=o.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Ye(R,b){let W=R.colorSpace,te=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ki&&W!==fi&&(ut.getTransfer(W)===_t?(te!==Tn||ae!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function De(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=Ce,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ue}function Qy(i,e){function t(n,s=fi){let r,o=ut.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$l)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Zs)return i.HALF_FLOAT;if(n===Kl)return i.ALPHA;if(n===jl)return i.RGB;if(n===Tn)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Ql)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===uo)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===ja||n===Qa||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===yc||n===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===Sc||n===bc||n===Tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new to(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Su,p={},A=t.getContextAttributes(),x=null,M=null,P=[],C=[],w=new Ae,L=null,y=new Kt;y.viewport=new gt;let v=new Kt;v.viewport=new gt;let D=[y,v],z=new La,U=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ne=P[ie];return ne===void 0&&(ne=new Fs,P[ie]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(ie){let ne=P[ie];return ne===void 0&&(ne=new Fs,P[ie]=ne),ne.getGripSpace()},this.getHand=function(ie){let ne=P[ie];return ne===void 0&&(ne=new Fs,P[ie]=ne),ne.getHandSpace()};function k(ie){let ne=C.indexOf(ie.inputSource);if(ne===-1)return;let be=P[ne];be!==void 0&&(be.update(ie.inputSource,ie.frame,l||o),be.dispatchEvent({type:ie.type,data:ie.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let ie=0;ie<P.length;ie++){let ne=C[ie];ne!==null&&(C[ie]=null,P[ie].disconnect(ne))}U=null,N=null,m.reset();for(let ie in p)delete p[ie];e.setRenderTarget(x),d=null,f=null,h=null,s=null,M=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),A.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ee=null,we=null;A.depth&&(we=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=A.stencil?$s:Is,Ee=A.stencil?Js:Ri);let pe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Vn(f.textureWidth,f.textureHeight,{format:Tn,type:Dn,depthTexture:new Vr(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Vn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(ie){for(let ne=0;ne<ie.removed.length;ne++){let be=ie.removed[ne],Ee=C.indexOf(be);Ee>=0&&(C[Ee]=null,P[Ee].disconnect(be))}for(let ne=0;ne<ie.added.length;ne++){let be=ie.added[ne],Ee=C.indexOf(be);if(Ee===-1){for(let pe=0;pe<P.length;pe++)if(pe>=C.length){C.push(be),Ee=pe;break}else if(C[pe]===null){C[pe]=be,Ee=pe;break}if(Ee===-1)break}let we=P[Ee];we&&we.connect(be)}}let H=new O,J=new O;function oe(ie,ne,be){H.setFromMatrixPosition(ne.matrixWorld),J.setFromMatrixPosition(be.matrixWorld);let Ee=H.distanceTo(J),we=ne.projectionMatrix.elements,pe=be.projectionMatrix.elements,Ce=we[14]/(we[10]-1),I=we[14]/(we[10]+1),ee=(we[9]+1)/we[5],re=(we[9]-1)/we[5],Q=(we[8]-1)/we[0],j=(pe[8]+1)/pe[0],he=Ce*Q,ue=Ce*j,_e=Ee/(-Q+j),Ye=_e*-Q;if(ne.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ye),ie.translateZ(_e),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),we[10]===-1)ie.projectionMatrix.copy(ne.projectionMatrix),ie.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let De=Ce+_e,R=I+_e,b=he-Ye,W=ue+(Ee-Ye),te=ee*I/R*De,ae=re*I/R*De;ie.projectionMatrix.makePerspective(b,W,te,ae,De,R),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function ve(ie,ne){ne===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ne.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ne=ie.near,be=ie.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(be=m.depthFar)),z.near=v.near=y.near=ne,z.far=v.far=y.far=be,(U!==z.near||N!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),U=z.near,N=z.far),z.layers.mask=ie.layers.mask|6,y.layers.mask=z.layers.mask&3,v.layers.mask=z.layers.mask&5;let Ee=ie.parent,we=z.cameras;ve(z,Ee);for(let pe=0;pe<we.length;pe++)ve(we[pe],Ee);we.length===2?oe(z,y,v):z.projectionMatrix.copy(y.projectionMatrix),Pe(ie,z,Ee)};function Pe(ie,ne,be){be===null?ie.matrix.copy(ne.matrixWorld):(ie.matrix.copy(be.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ne.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ne.projectionMatrix),ie.projectionMatrixInverse.copy(ne.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Ps*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ie){c=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(ie){return p[ie]};let qe=null;function Qe(ie,ne){if(u=ne.getViewerPose(l||o),g=ne,u!==null){let be=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ee=!1;be.length!==z.cameras.length&&(z.cameras.length=0,Ee=!0);for(let I=0;I<be.length;I++){let ee=be[I],re=null;if(d!==null)re=d.getViewport(ee);else{let j=h.getViewSubImage(f,ee);re=j.viewport,I===0&&(e.setRenderTargetTextures(M,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(M))}let Q=D[I];Q===void 0&&(Q=new Kt,Q.layers.enable(I),Q.viewport=new gt,D[I]=Q),Q.matrix.fromArray(ee.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ee.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(re.x,re.y,re.width,re.height),I===0&&(z.matrix.copy(Q.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ee===!0&&z.cameras.push(Q)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let I=h.getDepthInformation(be[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<be.length;I++){let ee=be[I].camera;if(ee){let re=p[ee];re||(re=new Gr,p[ee]=re);let Q=h.getCameraImage(ee);re.sourceTexture=Q}}}}for(let be=0;be<P.length;be++){let Ee=C[be],we=P[be];Ee!==null&&we!==void 0&&we.update(Ee,ne,l||o)}qe&&qe(ie,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Je=new hd;Je.setAnimationLoop(Qe),this.setAnimationLoop=function(ie){qe=ie},this.dispose=function(){}}},cs=new fn,nv=new vt;function iv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ru(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,A,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=e.get(p),x=A.envMap,M=A.envMapRotation;x&&(m.envMap.value=x,cs.copy(M),cs.x*=-1,cs.y*=-1,cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(cs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,x){let M=x.program;n.uniformBlockBinding(A,M)}function l(A,x){let M=s[A.id];M===void 0&&(g(A),M=u(A),s[A.id]=M,A.addEventListener("dispose",m));let P=x.program;n.updateUBOMapping(A,P);let C=e.render.frame;r[A.id]!==C&&(f(A),r[A.id]=C)}function u(A){let x=h();A.__bindingPointIndex=x;let M=i.createBuffer(),P=A.__size,C=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let x=s[A.id],M=A.uniforms,P=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let C=0,w=M.length;C<w;C++){let L=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,v=L.length;y<v;y++){let D=L[y];if(d(D,C,y,P)===!0){let z=D.__offset,U=Array.isArray(D.value)?D.value:[D.value],N=0;for(let k=0;k<U.length;k++){let V=U[k],Z=_(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,z+N,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,x,M,P){let C=A.value,w=x+"_"+M;if(P[w]===void 0)return typeof C=="number"||typeof C=="boolean"?P[w]=C:P[w]=C.clone(),!0;{let L=P[w];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return P[w]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(A){let x=A.uniforms,M=0,P=16;for(let w=0,L=x.length;w<L;w++){let y=Array.isArray(x[w])?x[w]:[x[w]];for(let v=0,D=y.length;v<D;v++){let z=y[v],U=Array.isArray(z.value)?z.value:[z.value];for(let N=0,k=U.length;N<k;N++){let V=U[N],Z=_(V),H=M%P,J=H%Z.boundary,oe=H+J;M+=J,oe!==0&&P-oe<Z.storage&&(M+=P-oe),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=Z.storage}}}let C=M%P;return C>0&&(M+=P-C),A.__size=M,A.__cache={},this}function _(A){let x={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(x.boundary=4,x.storage=4):A.isVector2?(x.boundary=8,x.storage=8):A.isVector3||A.isColor?(x.boundary=16,x.storage=12):A.isVector4?(x.boundary=16,x.storage=16):A.isMatrix3?(x.boundary=48,x.storage=48):A.isMatrix4?(x.boundary=64,x.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),x}function m(A){let x=A.target;x.removeEventListener("dispose",m);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Cc=class{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,A=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,P=!1;this._outputColorSpace=$t;let C=0,w=0,L=null,y=-1,v=null,D=new gt,z=new gt,U=null,N=new Xe(0),k=0,V=t.width,Z=t.height,H=1,J=null,oe=null,ve=new gt(0,0,V,Z),Pe=new gt(0,0,V,Z),qe=!1,Qe=new Bs,Je=!1,ie=!1,ne=new vt,be=new O,Ee=new gt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Ce(){return L===null?H:1}let I=n;function ee(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),I===null){let G="webgl2";if(I=ee(G,E),I===null)throw ee(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let re,Q,j,he,ue,_e,Ye,De,R,b,W,te,ae,se,Ne,Me,ze,Fe,de,Se,Ze,He,Te,Le;function B(){re=new Sx(I),re.init(),He=new Qy(I,re),Q=new mx(I,re,e,He),j=new Ky(I,re),Q.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),he=new Ax(I),ue=new By,_e=new jy(I,re,j,ue,Q,He,he),Ye=new _x(M),De=new Mx(M),R=new I0(I),Te=new dx(I,R),b=new bx(I,R,he,Te),W=new wx(I,b,R,he),de=new Ex(I,Q,_e),Me=new gx(ue),te=new Oy(M,Ye,De,re,Q,Te,Me),ae=new iv(M,ue),se=new ky,Ne=new qy(re),Fe=new fx(M,Ye,De,j,W,d,c),ze=new Jy(M,W,Q),Le=new sv(I,he,Q,j),Se=new px(I,re,he),Ze=new Tx(I,re,he),he.programs=te.programs,M.capabilities=Q,M.extensions=re,M.properties=ue,M.renderLists=se,M.shadowMap=ze,M.state=j,M.info=he}B();let le=new bu(M,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(V,Z,!1))},this.getSize=function(E){return E.set(V,Z)},this.setSize=function(E,G,Y=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,Z=G,t.width=Math.floor(E*H),t.height=Math.floor(G*H),Y===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(V*H,Z*H).floor()},this.setDrawingBufferSize=function(E,G,Y){V=E,Z=G,H=Y,t.width=Math.floor(E*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(ve)},this.setViewport=function(E,G,Y,K){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,G,Y,K),j.viewport(D.copy(ve).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Pe)},this.setScissor=function(E,G,Y,K){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,G,Y,K),j.scissor(z.copy(Pe).multiplyScalar(H).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(E){j.setScissorTest(qe=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){oe=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Y=!0){let K=0;if(E){let X=!1;if(L!==null){let me=L.texture.format;X=me===$a||me===Ja||me===Za}if(X){let me=L.texture.type,Ie=me===Dn||me===Ri||me===Ys||me===Js||me===Xa||me===qa,Ve=Fe.getClearColor(),Be=Fe.getClearAlpha(),et=Ve.r,tt=Ve.g,$e=Ve.b;Ie?(g[0]=et,g[1]=tt,g[2]=$e,g[3]=Be,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=et,_[1]=tt,_[2]=$e,_[3]=Be,I.clearBufferiv(I.COLOR,0,_))}else K|=I.COLOR_BUFFER_BIT}G&&(K|=I.DEPTH_BUFFER_BIT),Y&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Fe.dispose(),se.dispose(),Ne.dispose(),ue.dispose(),Ye.dispose(),De.dispose(),W.dispose(),Te.dispose(),Le.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",an),le.removeEventListener("sessionend",To),ti.stop()};function xe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let E=he.autoReset,G=ze.enabled,Y=ze.autoUpdate,K=ze.needsUpdate,X=ze.type;B(),he.autoReset=E,ze.enabled=G,ze.autoUpdate=Y,ze.needsUpdate=K,ze.type=X}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let G=E.target;G.removeEventListener("dispose",ce),ke(G)}function ke(E){Ke(E),ue.remove(E)}function Ke(E){let G=ue.get(E).programs;G!==void 0&&(G.forEach(function(Y){te.releaseProgram(Y)}),E.isShaderMaterial&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Y,K,X,me){G===null&&(G=we);let Ie=X.isMesh&&X.matrixWorld.determinant()<0,Ve=S(E,G,Y,K,X);j.setMaterial(K,Ie);let Be=Y.index,et=1;if(K.wireframe===!0){if(Be=b.getWireframeAttribute(Y),Be===void 0)return;et=2}let tt=Y.drawRange,$e=Y.attributes.position,at=tt.start*et,yt=(tt.start+tt.count)*et;me!==null&&(at=Math.max(at,me.start*et),yt=Math.min(yt,(me.start+me.count)*et)),Be!==null?(at=Math.max(at,0),yt=Math.min(yt,Be.count)):$e!=null&&(at=Math.max(at,0),yt=Math.min(yt,$e.count));let Ut=yt-at;if(Ut<0||Ut===1/0)return;Te.setup(X,K,Ve,Y,Be);let bt,Mt=Se;if(Be!==null&&(bt=R.get(Be),Mt=Ze,Mt.setIndex(bt)),X.isMesh)K.wireframe===!0?(j.setLineWidth(K.wireframeLinewidth*Ce()),Mt.setMode(I.LINES)):Mt.setMode(I.TRIANGLES);else if(X.isLine){let je=K.linewidth;je===void 0&&(je=1),j.setLineWidth(je*Ce()),X.isLineSegments?Mt.setMode(I.LINES):X.isLineLoop?Mt.setMode(I.LINE_LOOP):Mt.setMode(I.LINE_STRIP)}else X.isPoints?Mt.setMode(I.POINTS):X.isSprite&&Mt.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let je=X._multiDrawStarts,At=X._multiDrawCounts,dt=X._multiDrawCount,cn=Be?R.get(Be).bytesPerElement:1,ms=ue.get(K).currentProgram.getUniforms();for(let ln=0;ln<dt;ln++)ms.setValue(I,"_gl_DrawID",ln),Mt.render(je[ln]/cn,At[ln])}else if(X.isInstancedMesh)Mt.renderInstances(at,Ut,X.count);else if(Y.isInstancedBufferGeometry){let je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,je);Mt.renderInstances(at,Ut,At)}else Mt.render(at,Ut)};function mt(E,G,Y){E.transparent===!0&&E.side===qn&&E.forceSinglePass===!1?(E.side=Qt,E.needsUpdate=!0,ps(E,G,Y),E.side=ci,E.needsUpdate=!0,ps(E,G,Y),E.side=qn):ps(E,G,Y)}this.compile=function(E,G,Y=null){Y===null&&(Y=E),p=Ne.get(Y),p.init(G),x.push(p),Y.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let K=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let Ie=0;Ie<me.length;Ie++){let Ve=me[Ie];mt(Ve,Y,X),K.add(Ve)}else mt(me,Y,X),K.add(me)}),p=x.pop(),K},this.compileAsync=function(E,G,Y=null){let K=this.compile(E,G,Y);return new Promise(X=>{function me(){if(K.forEach(function(Ie){ue.get(Ie).currentProgram.isReady()&&K.delete(Ie)}),K.size===0){X(E);return}setTimeout(me,10)}re.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ft=null;function Rt(E){ft&&ft(E)}function an(){ti.stop()}function To(){ti.start()}let ti=new hd;ti.setAnimationLoop(Rt),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(E){ft=E,le.setAnimationLoop(E),E===null?ti.stop():ti.start()},le.addEventListener("sessionstart",an),le.addEventListener("sessionend",To),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(G),G=le.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,G,L),p=Ne.get(E,x.length),p.init(G),x.push(p),ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Qe.setFromProjectionMatrix(ne,In,G.reversedDepth),ie=this.localClippingEnabled,Je=Me.init(this.clippingPlanes,ie),m=se.get(E,A.length),m.init(),A.push(m),le.enabled===!0&&le.isPresenting===!0){let me=M.xr.getDepthSensingMesh();me!==null&&ur(me,G,-1/0,M.sortObjects)}ur(E,G,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(J,oe),pe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,pe&&Fe.addToRenderList(m,E),this.info.render.frame++,Je===!0&&Me.beginShadows();let Y=p.state.shadowsArray;ze.render(Y,E,G),Je===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,X=m.transmissive;if(p.setupLights(),G.isArrayCamera){let me=G.cameras;if(X.length>0)for(let Ie=0,Ve=me.length;Ie<Ve;Ie++){let Be=me[Ie];Yt(K,X,E,Be)}pe&&Fe.render(E);for(let Ie=0,Ve=me.length;Ie<Ve;Ie++){let Be=me[Ie];hr(m,E,Be,Be.viewport)}}else X.length>0&&Yt(K,X,E,G),pe&&Fe.render(E),hr(m,E,G);L!==null&&w===0&&(_e.updateMultisampleRenderTarget(L),_e.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(M,E,G),Te.resetDefaultState(),y=-1,v=null,x.pop(),x.length>0?(p=x[x.length-1],Je===!0&&Me.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function ur(E,G,Y,K){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Qe.intersectsSprite(E)){K&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);let Ie=W.update(E),Ve=E.material;Ve.visible&&m.push(E,Ie,Ve,Y,Ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Qe.intersectsObject(E))){let Ie=W.update(E),Ve=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ee.copy(Ie.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Ve)){let Be=Ie.groups;for(let et=0,tt=Be.length;et<tt;et++){let $e=Be[et],at=Ve[$e.materialIndex];at&&at.visible&&m.push(E,Ie,at,Y,Ee.z,$e)}}else Ve.visible&&m.push(E,Ie,Ve,Y,Ee.z,null)}}let me=E.children;for(let Ie=0,Ve=me.length;Ie<Ve;Ie++)ur(me[Ie],G,Y,K)}function hr(E,G,Y,K){let X=E.opaque,me=E.transmissive,Ie=E.transparent;p.setupLightsView(Y),Je===!0&&Me.setGlobalState(M.clippingPlanes,Y),K&&j.viewport(D.copy(K)),X.length>0&&Vi(X,G,Y),me.length>0&&Vi(me,G,Y),Ie.length>0&&Vi(Ie,G,Y),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Yt(E,G,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Vn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Zs:Dn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let me=p.state.transmissionRenderTarget[K.id],Ie=K.viewport||D;me.setSize(Ie.z*M.transmissionResolutionScale,Ie.w*M.transmissionResolutionScale);let Ve=M.getRenderTarget(),Be=M.getActiveCubeFace(),et=M.getActiveMipmapLevel();M.setRenderTarget(me),M.getClearColor(N),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),pe&&Fe.render(Y);let tt=M.toneMapping;M.toneMapping=hi;let $e=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),Je===!0&&Me.setGlobalState(M.clippingPlanes,K),Vi(E,Y,K),_e.updateMultisampleRenderTarget(me),_e.updateRenderTargetMipmap(me),re.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let yt=0,Ut=G.length;yt<Ut;yt++){let bt=G[yt],Mt=bt.object,je=bt.geometry,At=bt.material,dt=bt.group;if(At.side===qn&&Mt.layers.test(K.layers)){let cn=At.side;At.side=Qt,At.needsUpdate=!0,Ao(Mt,Y,K,je,At,dt),At.side=cn,At.needsUpdate=!0,at=!0}}at===!0&&(_e.updateMultisampleRenderTarget(me),_e.updateRenderTargetMipmap(me))}M.setRenderTarget(Ve,Be,et),M.setClearColor(N,k),$e!==void 0&&(K.viewport=$e),M.toneMapping=tt}function Vi(E,G,Y){let K=G.isScene===!0?G.overrideMaterial:null;for(let X=0,me=E.length;X<me;X++){let Ie=E[X],Ve=Ie.object,Be=Ie.geometry,et=Ie.group,tt=Ie.material;tt.allowOverride===!0&&K!==null&&(tt=K),Ve.layers.test(Y.layers)&&Ao(Ve,G,Y,Be,tt,et)}}function Ao(E,G,Y,K,X,me){E.onBeforeRender(M,G,Y,K,X,me),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(M,G,Y,K,E,me),X.transparent===!0&&X.side===qn&&X.forceSinglePass===!1?(X.side=Qt,X.needsUpdate=!0,M.renderBufferDirect(Y,G,K,X,E,me),X.side=ci,X.needsUpdate=!0,M.renderBufferDirect(Y,G,K,X,E,me),X.side=qn):M.renderBufferDirect(Y,G,K,X,E,me),E.onAfterRender(M,G,Y,K,X,me)}function ps(E,G,Y){G.isScene!==!0&&(G=we);let K=ue.get(E),X=p.state.lights,me=p.state.shadowsArray,Ie=X.state.version,Ve=te.getParameters(E,X.state,me,G,Y),Be=te.getProgramCacheKey(Ve),et=K.programs;K.environment=E.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(E.isMeshStandardMaterial?De:Ye).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,et===void 0&&(E.addEventListener("dispose",ce),et=new Map,K.programs=et);let tt=et.get(Be);if(tt!==void 0){if(K.currentProgram===tt&&K.lightsStateVersion===Ie)return wo(E,Ve),tt}else Ve.uniforms=te.getUniforms(E),E.onBeforeCompile(Ve,M),tt=te.acquireProgram(Ve,Be),et.set(Be,tt),K.uniforms=Ve.uniforms;let $e=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($e.clippingPlanes=Me.uniform),wo(E,Ve),K.needsLights=F(E),K.lightsStateVersion=Ie,K.needsLights&&($e.ambientLightColor.value=X.state.ambient,$e.lightProbe.value=X.state.probe,$e.directionalLights.value=X.state.directional,$e.directionalLightShadows.value=X.state.directionalShadow,$e.spotLights.value=X.state.spot,$e.spotLightShadows.value=X.state.spotShadow,$e.rectAreaLights.value=X.state.rectArea,$e.ltc_1.value=X.state.rectAreaLTC1,$e.ltc_2.value=X.state.rectAreaLTC2,$e.pointLights.value=X.state.point,$e.pointLightShadows.value=X.state.pointShadow,$e.hemisphereLights.value=X.state.hemi,$e.directionalShadowMap.value=X.state.directionalShadowMap,$e.directionalShadowMatrix.value=X.state.directionalShadowMatrix,$e.spotShadowMap.value=X.state.spotShadowMap,$e.spotLightMatrix.value=X.state.spotLightMatrix,$e.spotLightMap.value=X.state.spotLightMap,$e.pointShadowMap.value=X.state.pointShadowMap,$e.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=tt,K.uniformsList=null,tt}function Eo(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Qs.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function wo(E,G){let Y=ue.get(E);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function S(E,G,Y,K,X){G.isScene!==!0&&(G=we),_e.resetTextureUnits();let me=G.fog,Ie=K.isMeshStandardMaterial?G.environment:null,Ve=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ki,Be=(K.isMeshStandardMaterial?De:Ye).get(K.envMap||Ie),et=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,tt=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),$e=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,yt=!!Y.morphAttributes.color,Ut=hi;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ut=M.toneMapping);let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mt=bt!==void 0?bt.length:0,je=ue.get(K),At=p.state.lights;if(Je===!0&&(ie===!0||E!==v)){let Zt=E===v&&K.id===y;Me.setState(K,E,Zt)}let dt=!1;K.version===je.__version?(je.needsLights&&je.lightsStateVersion!==At.state.version||je.outputColorSpace!==Ve||X.isBatchedMesh&&je.batching===!1||!X.isBatchedMesh&&je.batching===!0||X.isBatchedMesh&&je.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&je.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&je.instancing===!1||!X.isInstancedMesh&&je.instancing===!0||X.isSkinnedMesh&&je.skinning===!1||!X.isSkinnedMesh&&je.skinning===!0||X.isInstancedMesh&&je.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&je.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&je.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&je.instancingMorph===!1&&X.morphTexture!==null||je.envMap!==Be||K.fog===!0&&je.fog!==me||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Me.numPlanes||je.numIntersection!==Me.numIntersection)||je.vertexAlphas!==et||je.vertexTangents!==tt||je.morphTargets!==$e||je.morphNormals!==at||je.morphColors!==yt||je.toneMapping!==Ut||je.morphTargetsCount!==Mt)&&(dt=!0):(dt=!0,je.__version=K.version);let cn=je.currentProgram;dt===!0&&(cn=ps(K,G,X));let ms=!1,ln=!1,fr=!1,Et=cn.getUniforms(),vn=je.uniforms;if(j.useProgram(cn.program)&&(ms=!0,ln=!0,fr=!0),K.id!==y&&(y=K.id,ln=!0),ms||v!==E){j.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(I,"projectionMatrix",E.projectionMatrix),Et.setValue(I,"viewMatrix",E.matrixWorldInverse);let en=Et.map.cameraPosition;en!==void 0&&en.setValue(I,be.setFromMatrixPosition(E.matrixWorld)),Q.logarithmicDepthBuffer&&Et.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Et.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,ln=!0,fr=!0)}if(X.isSkinnedMesh){Et.setOptional(I,X,"bindMatrix"),Et.setOptional(I,X,"bindMatrixInverse");let Zt=X.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Et.setValue(I,"boneTexture",Zt.boneTexture,_e))}X.isBatchedMesh&&(Et.setOptional(I,X,"batchingTexture"),Et.setValue(I,"batchingTexture",X._matricesTexture,_e),Et.setOptional(I,X,"batchingIdTexture"),Et.setValue(I,"batchingIdTexture",X._indirectTexture,_e),Et.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&Et.setValue(I,"batchingColorTexture",X._colorsTexture,_e));let Mn=Y.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&de.update(X,Y,cn),(ln||je.receiveShadow!==X.receiveShadow)&&(je.receiveShadow=X.receiveShadow,Et.setValue(I,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(vn.envMap.value=Be,vn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),ln&&(Et.setValue(I,"toneMappingExposure",M.toneMappingExposure),je.needsLights&&T(vn,fr),me&&K.fog===!0&&ae.refreshFogUniforms(vn,me),ae.refreshMaterialUniforms(vn,K,H,Z,p.state.transmissionRenderTarget[E.id]),Qs.upload(I,Eo(je),vn,_e)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Qs.upload(I,Eo(je),vn,_e),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Et.setValue(I,"center",X.center),Et.setValue(I,"modelViewMatrix",X.modelViewMatrix),Et.setValue(I,"normalMatrix",X.normalMatrix),Et.setValue(I,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Zt=K.uniformsGroups;for(let en=0,Qc=Zt.length;en<Qc;en++){let Gi=Zt[en];Le.update(Gi,cn),Le.bind(Gi,cn)}}return cn}function T(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function F(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,G,Y){let K=ue.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ue.get(E.texture).__webglTexture=G,ue.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Y,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let Y=ue.get(E);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};let $=I.createFramebuffer();this.setRenderTarget=function(E,G=0,Y=0){L=E,C=G,w=Y;let K=!0,X=null,me=!1,Ie=!1;if(E){let Be=ue.get(E);if(Be.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Be.__webglFramebuffer===void 0)_e.setupRenderTarget(E);else if(Be.__hasExternalTextures)_e.rebindTextures(E,ue.get(E.texture).__webglTexture,ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(Be.__boundDepthTexture!==$e){if($e!==null&&ue.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(E)}}let et=E.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ie=!0);let tt=ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(tt[G])?X=tt[G][Y]:X=tt[G],me=!0):E.samples>0&&_e.useMultisampledRTT(E)===!1?X=ue.get(E).__webglMultisampledFramebuffer:Array.isArray(tt)?X=tt[Y]:X=tt,D.copy(E.viewport),z.copy(E.scissor),U=E.scissorTest}else D.copy(ve).multiplyScalar(H).floor(),z.copy(Pe).multiplyScalar(H).floor(),U=qe;if(Y!==0&&(X=$),j.bindFramebuffer(I.FRAMEBUFFER,X)&&K&&j.drawBuffers(E,X),j.viewport(D),j.scissor(z),j.setScissorTest(U),me){let Be=ue.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Be.__webglTexture,Y)}else if(Ie){let Be=G;for(let et=0;et<E.textures.length;et++){let tt=ue.get(E.textures[et]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+et,tt.__webglTexture,Y,Be)}}else if(E!==null&&Y!==0){let Be=ue.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Be.__webglTexture,Y)}y=-1},this.readRenderTargetPixels=function(E,G,Y,K,X,me,Ie,Ve=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be){j.bindFramebuffer(I.FRAMEBUFFER,Be);try{let et=E.textures[Ve],tt=et.format,$e=et.type;if(!Q.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-K&&Y>=0&&Y<=E.height-X&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ve),I.readPixels(G,Y,K,X,He.convert(tt),He.convert($e),me))}finally{let et=L!==null?ue.get(L).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(E,G,Y,K,X,me,Ie,Ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Be=Be[Ie]),Be)if(G>=0&&G<=E.width-K&&Y>=0&&Y<=E.height-X){j.bindFramebuffer(I.FRAMEBUFFER,Be);let et=E.textures[Ve],tt=et.format,$e=et.type;if(!Q.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,at),I.bufferData(I.PIXEL_PACK_BUFFER,me.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ve),I.readPixels(G,Y,K,X,He.convert(tt),He.convert($e),0);let yt=L!==null?ue.get(L).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,yt);let Ut=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Df(I,Ut,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,at),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,me),I.deleteBuffer(at),I.deleteSync(Ut),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,Y=0){let K=Math.pow(2,-Y),X=Math.floor(E.image.width*K),me=Math.floor(E.image.height*K),Ie=G!==null?G.x:0,Ve=G!==null?G.y:0;_e.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,Ie,Ve,X,me),j.unbindTexture()};let q=I.createFramebuffer(),Oe=I.createFramebuffer();this.copyTextureToTexture=function(E,G,Y=null,K=null,X=0,me=null){me===null&&(X!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=X,X=0):me=0);let Ie,Ve,Be,et,tt,$e,at,yt,Ut,bt=E.isCompressedTexture?E.mipmaps[me]:E.image;if(Y!==null)Ie=Y.max.x-Y.min.x,Ve=Y.max.y-Y.min.y,Be=Y.isBox3?Y.max.z-Y.min.z:1,et=Y.min.x,tt=Y.min.y,$e=Y.isBox3?Y.min.z:0;else{let Mn=Math.pow(2,-X);Ie=Math.floor(bt.width*Mn),Ve=Math.floor(bt.height*Mn),E.isDataArrayTexture?Be=bt.depth:E.isData3DTexture?Be=Math.floor(bt.depth*Mn):Be=1,et=0,tt=0,$e=0}K!==null?(at=K.x,yt=K.y,Ut=K.z):(at=0,yt=0,Ut=0);let Mt=He.convert(G.format),je=He.convert(G.type),At;G.isData3DTexture?(_e.setTexture3D(G,0),At=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(_e.setTexture2DArray(G,0),At=I.TEXTURE_2D_ARRAY):(_e.setTexture2D(G,0),At=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let dt=I.getParameter(I.UNPACK_ROW_LENGTH),cn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ms=I.getParameter(I.UNPACK_SKIP_PIXELS),ln=I.getParameter(I.UNPACK_SKIP_ROWS),fr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,et),I.pixelStorei(I.UNPACK_SKIP_ROWS,tt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e);let Et=E.isDataArrayTexture||E.isData3DTexture,vn=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Mn=ue.get(E),Zt=ue.get(G),en=ue.get(Mn.__renderTarget),Qc=ue.get(Zt.__renderTarget);j.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qc.__webglFramebuffer);for(let Gi=0;Gi<Be;Gi++)Et&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ue.get(E).__webglTexture,X,$e+Gi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ue.get(G).__webglTexture,me,Ut+Gi)),I.blitFramebuffer(et,tt,Ie,Ve,at,yt,Ie,Ve,I.DEPTH_BUFFER_BIT,I.NEAREST);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||ue.has(E)){let Mn=ue.get(E),Zt=ue.get(G);j.bindFramebuffer(I.READ_FRAMEBUFFER,q),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,Oe);for(let en=0;en<Be;en++)Et?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mn.__webglTexture,X,$e+en):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mn.__webglTexture,X),vn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Zt.__webglTexture,me,Ut+en):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Zt.__webglTexture,me),X!==0?I.blitFramebuffer(et,tt,Ie,Ve,at,yt,Ie,Ve,I.COLOR_BUFFER_BIT,I.NEAREST):vn?I.copyTexSubImage3D(At,me,at,yt,Ut+en,et,tt,Ie,Ve):I.copyTexSubImage2D(At,me,at,yt,et,tt,Ie,Ve);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else vn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(At,me,at,yt,Ut,Ie,Ve,Be,Mt,je,bt.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(At,me,at,yt,Ut,Ie,Ve,Be,Mt,bt.data):I.texSubImage3D(At,me,at,yt,Ut,Ie,Ve,Be,Mt,je,bt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,me,at,yt,Ie,Ve,Mt,je,bt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,me,at,yt,bt.width,bt.height,Mt,bt.data):I.texSubImage2D(I.TEXTURE_2D,me,at,yt,Ie,Ve,Mt,je,bt);I.pixelStorei(I.UNPACK_ROW_LENGTH,dt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,cn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ms),I.pixelStorei(I.UNPACK_SKIP_ROWS,ln),I.pixelStorei(I.UNPACK_SKIP_IMAGES,fr),me===0&&G.generateMipmaps&&I.generateMipmap(At),j.unbindTexture()},this.initRenderTarget=function(E){ue.get(E).__webglFramebuffer===void 0&&_e.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?_e.setTextureCube(E,0):E.isData3DTexture?_e.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?_e.setTexture2DArray(E,0):_e.setTexture2D(E,0),j.unbindTexture()},this.resetState=function(){C=0,w=0,L=null,j.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function Au(i,e){let t=e-i;return t<0?.91-t*.012:Math.max(0,.91-t/290)}function gd(i,e){let t=Math.max(0,Math.min(1,(i-.1)/.72));return(.036+e*68e-5)*(.23+t*.77)}function Eu(i,e){return Math.max(0,i-Math.max(0,e)*76e-5)}var Zn=108,mo=218,go=525;function ot(i,e,t){let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)}function wu(i,e){return{x:i.x,y:e?i.y+.92:.185,z:e?i.z:i.z+.54}}function Uu(i,e){return{x:i.x,y:e?i.y-.24:i.y,z:e?i.z:i.z-.36}}function di(i,e,t){return{x:i.x+(e.x-i.x)*t,y:i.y+(e.y-i.y)*t,z:i.z+(e.z-i.z)*t}}function Ic(i,e){let t=e?.793103448275862:.6;return i<Zn?t*ot(i,12,Zn):t+(1-t)*ot(i,Zn,mo)}var Fn=new Xt,Ot=new sn(1,14,9),_d=new Qi(1,1,1,16);function pt(i,e,t,n,s,r=0){let o=new xt(e,new jt({color:t,roughness:.58,metalness:t==="#ffbf43"?.5:.07}));return o.position.set(...n),o.scale.set(...s),o.rotation.z=r,i.add(o),o}function rv(i,e){let t=e?"#d59265":"#244265",n=e?"#e7bd25":"#1b2539",s=e?1.45:1,r=[],o=[];for(let a of[-1,1]){let c=new ht,l=new ht;c.position.set(a*.19*s,.65,0),l.position.set(0,-.29,0),i.add(c),c.add(l),pt(c,Ot,t,[0,-.13,0],[.18*s,.219,.2],a*.09),pt(l,Ot,t,[0,-.128,0],[.145*s,.177,.169]),pt(l,Ot,n,[0,-.275,.069],[.179*s,.084,.243]),o.push({side:a,hip:c,knee:l});let u=new ht,h=new ht;u.position.set(a*.36*s,1.21,.035),h.position.set(0,-.32,0),i.add(u),u.add(h),pt(u,Ot,t,[0,-.15,0],[.121*s,.208,.127]),pt(h,Ot,t,[0,-.143,0],[.1*s,.177,.112]),pt(h,Ot,e?"#e9ad7d":"#ebe7cb",[0,-.295,.014],[.112*s,.085,.1]),r.push({side:a,shoulder:u,elbow:h})}return pt(i,Ot,t,[0,.89,0],[.44*s,.57,.3*s],-.07),pt(i,Ot,n,[0,.61,.018],[.42*s,.13,.31*s]),pt(i,Ot,"#e9ad7d",[0,1.48,.033],[.27*s,.31,.26*s]),e?(pt(i,Ot,"#272126",[0,1.77,-.045],[.23,.095,.23]),pt(i,Ot,"#272126",[0,1.867,-.08],[.091,.09,.085])):(pt(i,Ot,n,[0,1.72,.022],[.31,.103,.3]),pt(i,Fn,"#efcc6a",[0,1.695,.24],[.26,.071,.1]),pt(i,Ot,n,[0,1.67,.238],[.25,.037,.19],-.03),pt(i,Fn,"#fff0c8",[.16,1.015,.285],[.135,.046,.022])),function(c,l,u,h,f){let d=Math.sin(h)*f;for(let{side:g,hip:_,knee:m}of o){let p=g===1?.54:-.29;_.rotation.x=-g*d*.4*(1-l)-l*p,m.rotation.x=Math.max(0,-g*d*.51)*(1-l)+l*(g===1?.51:.26)}for(let{side:g,shoulder:_,elbow:m}of r){let p=u?.78:1.13;_.rotation.set(-.12-c*p-l*(u?-.33:.31)+g*d*.1*(1-c),g*.035,g*(.28-c*.08)),m.rotation.x=-.14-c*(u?.44:.65)+l*(u?.81:.7)}}}function ov(i,e){let t=e?"#f1b02f":"#ed712e",n=[];for(let r of[-1,1]){let o=r*.53;pt(i,Fn,"#292f35",[o,.26,0],[.33,.45,1.63]);for(let a of[-.61,-.31,0,.31,.61]){let c=pt(i,_d,"#74716b",[o+r*.175,.26,a],[.145,.054,.145]);c.rotation.z=Math.PI/2,pt(c,Fn,"#b8ab8d",[0,.5,0],[.21,.035,1.55]),n.push(c)}pt(i,Fn,t,[o*.89,.48,.32],[.16,.16,1.08])}pt(i,Fn,t,[0,.59,.025],[1.11,.43,1.35]),pt(i,Fn,"#242c36",[.03,1.01,-.28],[.65,.59,.66]),pt(i,Fn,"#91c5be",[.03,1.045,.063],[.55,.36,.061]),pt(i,Fn,t,[0,1.34,-.27],[.79,.115,.74]);let s=new ht;return s.position.set(0,.19,.63),i.add(s),pt(s,Fn,"#f9d474",[0,.2,.24],[1.55,.6,.17]),pt(s,Fn,"#faf0bb",[0,-.05,.305],[1.59,.11,.085]),function(o,a,c,l){for(let u of n)u.rotation.set(0,l*.83,Math.PI/2,"ZXY");s.rotation.x=-o*(c?.26:.15)+a*(c?.64:.36),s.position.y=.19+o*.1-a*(c?.24:.16)}}function av(i){let e="#ffbf43";pt(i,Ot,e,[0,.25,-.66],[.35,.25,.62]),pt(i,Ot,e,[0,.19,-.16],[.55,.245,.54]);let t=[];for(let r=0;r<4;r++){let o=new ht,a=new ht;o.position.set((r-1.5)*.29,.19,.2),a.position.set(0,0,.32),i.add(o),o.add(a);let c=.83-Math.abs(r-1.6)*.095;pt(o,Ot,e,[0,0,.15],[.111,.128,.238]),pt(a,Ot,e,[0,0,c*.28],[.104,.109,c*.36]),pt(a,Ot,"#ffd376",[0,.029,c*.46],[.073,.067,.114]),t.push({root:o,mid:a,index:r})}let n=new ht;n.position.set(-.45,.23,-.09),i.add(n),pt(n,Ot,"#ffce69",[0,0,.26],[.163,.161,.37]);let s=pt(i,_d,"#f7dc8e",[0,.25,-.84],[.4,.18,.295]);return s.rotation.x=Math.PI/2,function(o,a,c){for(let{root:l,mid:u,index:h}of t)l.rotation.x=-.2+o*.14+a*(c?.13:.19),l.rotation.y=(h-1.5)*(.19+o*.12),u.rotation.x=-.21+o*.17+a*.11;n.rotation.set(-.2+o*.11,-.92-o*.2,-a*.1)}}function xd(i){let e=Array.from({length:5},(s,r)=>{let o=new ht;o.visible=!1,i.add(o);let a=r===4?av(o):r>=2?ov(o,r===3):rv(o,r===1);return{model:o,articulate:a}}),t=[.84,.98,.85,1.39,1.82];function n({index:s,point:r,drop:o},a,c){let{model:l,articulate:u}=e[s];l.visible=!0;let h=o?.tool===s?Math.max(0,a-o.at):1/0,f=h<go?o:void 0,d=f?.top??r?.top??!1,g=f?Ic(h,d):0,_=f?ot(h,310,go):r?0:1,m=r?ot(r.advance,.39,1)*.57:0,p=f?ot(h,0,100):0,A=f?kt.lerp(Math.max(.56,m),1,p*(1-_)):m,x=f?g*(1-_):0;u(A,x,d,r?.gait??0,c?0:r?.speed??0);let P={x:s===4?-.46:-.91,y:.22,z:3.43},C={x:s===4?-.22:0,y:s===4?1.25:2.76,z:s===4?.34:0},w=f?di(f.approach,f.contact,g):r;if(!w){l.position.set(P.x,P.y,P.z),l.rotation.set(C.x,C.y,C.z,"YXZ"),l.scale.setScalar(t[s]);return}let L=f&&!c?Math.sin(Math.PI*Math.min(1,h/75))*.13:0,y,v;if(s===4)y=d?{x:w.x-.48,y:w.y+.46+L-x*.07,z:w.z+1.61}:{x:w.x-.08,y:w.y+.81,z:w.z+.61+L-x*.09},v=d?{x:-.08-x*.21,y:2.85,z:.04-x*.14}:{x:-1.27-x*.18,y:-.14,z:-.19+x*.13};else{let U=s>=2,N=U?s===3?1.39:.88:.48,k=U?2.88:2.57,V=N+(d?0:L),Z=d?U?.2:.34:0;y={x:w.x-Math.sin(k)*V,y:w.y+Z+(d?L:0)-x*(d?.08:0),z:w.z-Math.cos(k)*V-x*(d?.07:.13)},v={x:d?.13+x*(U?.44:.27):.055+x*(U?.095:.22),y:k,z:-.055*x}}let D=r?di(y,{x:y.x+(r.x-w.x),y:y.y+(r.y-w.y),z:y.z+(r.z-w.z)},_):di(y,P,_),z=r?v:di(v,C,_);l.position.set(D.x,D.y,D.z),l.rotation.set(z.x,z.y,z.z,"YXZ"),l.scale.setScalar(t[s]*(1+x*(c?0:.05)))}return function(r,o,a,c){for(let{model:l}of e)l.visible=!1;o&&n(o,r,c),a&&n(a,r,c)}}function vd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ct,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=yd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let g=yd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function yd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Md=620,Sd=175;function Pc(i,e,t){let n=.28*ot(i,.04,.43)+.72*ot(i,.38,1),s=Math.min(1,Math.max(0,e));return n*(t?.93:1.24)+s*.39}function bd(i,e){return .48*Math.max(ot(i,.72,1),ot(e,.67,1))}function Cu(i,e,t,n,s){let r=Math.max(0,1-(i/5.5)**2)**1.12,o=Math.max(0,Math.min(1,(e-.42)/2.27)),a=s?s.door*(1-ot(Math.abs(i-.05),.42,2.5)):0,c=s?s.wave*(1-ot(Math.abs(Math.abs(i-.05)-s.distance),.15,1.58)):0,l=n*r+(a+c)*r;return{x:i,y:e+l*(o*.81+o**2*.29),z:t*(1+l*(o*.27+Math.sin(o*Math.PI)*.48))}}function tr(i,e,t,n){return ot(i,e,t)*(1-ot(i,t,n))}function Td(i,e){if(!e)return;let t=i-e.at;if(t<0||t>=440)return;if(!e.amount)return{door:-.33*tr(t,0,57,250),wave:0,distance:0};let n=(.26+Math.min(.53,e.amount*.006))*(.8+.35*Math.min(1,e.fill));return{door:n*(tr(t,0,68,207)-.18*tr(t,171,241,365)),wave:n*.82*tr(t,49,146,440),distance:1.15+3.3*ot(t,55,370)}}function Ad(i,e,t){let n=i<0?0:t?.2:.51*tr(i,0,85,218)+.92*tr(i,288,410,590),s=e<0?0:(t?.44:1)*(1-ot(e,55,210));return Math.max(n,s)}function Ed(i,e){let t=new Map;for(let o of i.children.slice()){if(o.geometry!==e)continue;let{x:a,y:c,z:l}=o.scale,u=new Xt(a,c,l,Math.max(1,Math.ceil(a*2.4)),Math.max(1,Math.ceil(c*3)),1);u.translate(o.position.x,o.position.y,o.position.z);let h=t.get(o.material)??[];h.push(u),t.set(o.material,h),i.remove(o)}let n=[];for(let[o,a]of t){let c=vd(a);a.forEach(h=>h.dispose());let l=new xt(c,o);l.name="elastic panel",l.frustumCulled=!1,i.add(l);let u=c.getAttribute("position");u.setUsage(ho),n.push({geometry:c,positions:u,source:u.array.slice()})}let s=-1,r;return(o,a)=>{let c=!a&&!r||a&&r&&Math.abs(a.door-r.door)<.009&&Math.abs(a.wave-r.wave)<.009&&(a.wave<.009||Math.abs(a.distance-r.distance)<.07);if(!(Math.abs(s-o)<.009&&c)){s=o,r=a;for(let{positions:l,source:u,geometry:h}of n){for(let f=0;f<u.length;f+=3){let{x:d,y:g,z:_}=Cu(u[f],u[f+1],u[f+2],o,a);l.setXYZ(f/3,d,g,_)}l.needsUpdate=!0,h.computeVertexNormals()}}}}function Ii(i){let e=Math.sin(i*17.193+20.55)*43758.5453;return e-Math.floor(e)}function wd(i){let e=new ht;e.name="ground fragments",i.add(e);let t=new jt({color:"#2a2832",roughness:1}),n=new jt({color:"#62475a",roughness:1}),s=new jt({color:"#3f354b",roughness:1,flatShading:!0}),r=[],o=6,a=4,c=4.5,l=4.8,u=(h,f)=>{let d=h*(a+1)+f;return{x:(h-o/2)*c+(Ii(d+4)-.5)*1.55,z:(f-a/2)*l+1.7+(Ii(d+70)-.5)*1.58}};for(let h=0;h<o;h++)for(let f=0;f<a;f++){let d=[u(h,f),u(h+1,f),u(h+1,f+1),u(h,f+1)],g=d.reduce((L,y)=>({x:L.x+y.x/4,z:L.z+y.z/4}),{x:0,z:0}),_=new Hs;d.forEach(({x:L,z:y},v)=>{let D=L-g.x,z=y-g.z;v===0?_.moveTo(D,z):_.lineTo(D,z)}),_.closePath();let m=.6+Ii(h*6+f+10)*.77,p=new Qr(_,{depth:m,bevelEnabled:!0,bevelSize:.055,bevelThickness:.044,bevelSegments:1});p.rotateX(Math.PI/2);let A=new xt(p,[t,n]),x=new xt(new Wr(.78,0),s);x.position.set(-.55,-m*.84,.47),x.scale.set(1.7,.68,1.42);let M=new ht;M.add(A,x),M.position.set(g.x,-.25,g.z);let P=r.length,C=Math.atan2(g.z-1,g.x),w=4.3+Ii(P+48)*6;r.push({slab:M,origin:g,angle:C,speed:w,spin:(Ii(P+240)-.5)*2.55}),e.add(M)}return function(f,d){if(e.visible=f<1540,!e.visible)return;let g=Math.max(0,f)/1e3,_=ot(g,0,.78)*(d?.72:1);for(let{slab:m,origin:p,angle:A,speed:x,spin:M}of r)m.position.set(p.x+Math.cos(A)*x*_,-.25+Math.sin(Math.PI*_)*1.5-g**2*(3.2+Math.abs(M)),p.z+Math.sin(A)*x*_),m.rotation.set(_*M,_*.54*M,_*(M+.34))}}function Ud(i){let e=new ht;e.name="space backdrop",e.visible=!1,i.add(e);let t=[],n=[],s=new Xe;for(let _=0;_<220;_++)t.push((Ii(_+1)-.5)*2.5,(Ii(_+302)-.5)*2.5,0),s.set(_%7===0?"#9ddeff":_%5===0?"#fbbdff":"#eee8ff"),s.multiplyScalar(.38+Ii(_+802)*.62),n.push(s.r,s.g,s.b);let r=new Ct;r.setAttribute("position",new ct(t,3)),r.setAttribute("color",new ct(n,3));let o=new ks({size:2.5,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1}),a=new kr(r,o);a.frustumCulled=!1,e.add(a);let c=new ht,l=new sn(1,32,18),u=new xt(l,new jt({color:"#745bf2",emissive:"#38247d",emissiveIntensity:.6,roughness:.92,fog:!1})),h=new xt(new Ei(1.36,.05,5,54),new dn({color:"#9dedff",fog:!1,transparent:!0,opacity:.83})),f=new xt(new Ei(1.53,.018,5,58),new dn({color:"#bc94f8",fog:!1,transparent:!0,opacity:.83})),d=new ht;d.add(h,f),d.rotation.set(-1.1,.25,.37),c.add(u,d),e.add(c);let g=new O;return function(m,p){if(e.visible=p>=110,!e.visible)return;let A=ot(p,110,780),x=m.right/m.zoom,M=m.top/m.zoom;m.getWorldDirection(g),e.position.copy(m.position).addScaledVector(g,37),e.quaternion.copy(m.quaternion),a.scale.set(x,M,1),o.opacity=.94*A,c.visible=p>=400,c.position.set(x*.52,-M*.2,1),c.scale.setScalar(M*(.235+.055*A)),c.rotation.z=.09-A*.26}}var Ru=[.05,1,1.22],Iu=[.36,2.74,.08],Cd=[[-5.5,-.85],[.95,5.5]],Rd=Cd.flatMap(([i,e])=>{let t=[];for(let n=i+.14;n<e-.28;n+=1.32){let s=Math.min(e-.11,n+1.21);s-n>=.25&&t.push([n,s])}return t}),_o=new Xt,cv=new eo(1,1),Vt=i=>(i*73+17)%101/101;function lv(i){let e=Array.from({length:7},(n,s)=>{let r=new ht,o=(s-3)*3.2;return r.position.x=o,{frame:r,origin:o}}),t=[...i.children];for(let n of t)if(n.geometry===_o&&n.scale.x>=12){for(let{frame:s}of e)it(s,n.material,0,n.position.y,n.position.z,3.22,n.scale.y,n.scale.z);i.remove(n)}else{let{frame:s,origin:r}=e[kt.clamp(Math.round(n.position.x/3.2)+3,0,6)];n.position.x-=r,s.add(n)}for(let{frame:n}of e)Id(n),i.add(n);return e}function uv(i){let e=new ht,t=new dn({color:"#ffd66a",transparent:!0,depthWrite:!1}),n=new dn({color:"#fb6035",transparent:!0,depthWrite:!1}),s=new zs({color:"#fff0b5",transparent:!0,depthWrite:!1}),r=[];for(let h=0;h<30;h++){let f=h*2.39996,d=Vt(h+45)*1.8-.56,g=1.8+Vt(h+52)*6.4,_=new O(Math.cos(f)*g,d*g*.76,Math.sin(f)*g);r.push(.24*_.x,.24*_.y,.24*_.z,_.x,_.y,_.z)}let o=new Ct;o.setAttribute("position",new ct(r,3));let a=new zr(o,s);a.frustumCulled=!1,e.add(a);let c=new jt({color:"#314451",roughness:1,transparent:!0,depthWrite:!1}),l=new xt(new Ei(1,.028,5,48),new dn({color:"#ffe7a0",transparent:!0,depthWrite:!1}));l.rotation.x=Math.PI/2,e.add(l);let u=Array.from({length:32},(h,f)=>{let d=new xt(cv,f<8?t:f<19?n:c);return e.add(d),d});return e.visible=!1,i.add(e),function(f,d,g){if(e.visible=f>=0&&f<1950,!e.visible)return;let _=f/1e3,m=g?.53:1;e.position.set(0,1.59+d*.45,.82),s.opacity=(g?.46:.9)*(1-ot(f,154,430)),a.visible=s.opacity>.01,a.scale.setScalar(.23+ot(f,0,280)*1.2);let p=kt.clamp(1-_*2.15,0,1);t.opacity=p*.96,n.opacity=kt.clamp(1.03-_*1.13,0,.92),c.opacity=kt.clamp(_*1.9,0,.78)*kt.clamp((1.92-_)*1.34,0,1),l.material.opacity=kt.clamp(.77-_*1.28,0,1),l.visible=l.material.opacity>0,l.scale.setScalar(.46+_*13.4*m),u.forEach((A,x)=>{let M=x*2.39996,P=Vt(x+2)*2.3+_*(1.5+Vt(x+9)*6.3)*m;A.visible=A.material.opacity>.025,A.position.set(Math.cos(M)*P,.17+Vt(x+19)*1.53+_*(1.9+Vt(x+23)*2)*m,Math.sin(M)*P*.73),A.rotation.set(x+_*1.2,M,_*.8);let C=((x>=19?.46:.38)+Vt(x+4)*.71)*(1+_*(x<19?2:1.08));A.scale.set(C,C*(.76+Vt(x+29)*.43),C)})}}function It(i,e={}){return new jt({color:i,roughness:.78,...e})}function it(i,e,t,n,s,r,o,a){let c=new xt(_o,e);return c.position.set(t,n,s),c.scale.set(r,o,a),i.add(c),c}function Id(i){let e=new Map;for(let t of i.children){if(t.geometry!==_o||t.material.transparent)continue;let n=e.get(t.material)??[];n.push(t),e.set(t.material,n)}for(let[t,n]of e){if(n.length<2)continue;let s=new ji(_o,t,n.length);n.forEach((r,o)=>{r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),i.remove(...n),i.add(s)}}function hv(i){let e=It("#414751"),t=It("#282e39"),n=It("#d89b3e"),s=It("#30323a"),r=It("#586270");it(i,t,0,-.11,5.46,45,.44,8.18),it(i,e,0,.125,5.44,45,.12,8.18),it(i,n,0,.201,1.67,43,.027,.31);for(let h=-18;h<=18;h+=.32)it(i,s,h,.217,1.67,.013,.007,.3);for(let h=-18;h<=18;h+=1.45)it(i,s,h,.188,5.7,.014,.01,7.74);for(let h=2.32;h<9;h+=1.2)it(i,s,0,.189,h,43,.01,.014);for(let h of[-.8,.79])it(i,r,0,-.056,h,45,.1,.067);for(let h=-15;h<=15;h+=.55)it(i,t,h,-.146,0,.18,.09,2.17);for(let h of[-6.6,6.6])it(i,r,h,2.55,3.81,.27,4.7,.28),it(i,t,h,.3,3.81,.43,.24,.43);let o=It("#182633"),a=It("#213140"),c=It("#d0aa77",{emissive:"#ad7340",emissiveIntensity:.66}),l=It("#658299",{emissive:"#283e6e",emissiveIntensity:.55});for(let h=0;h<19;h++){let f=h*1.05-10,d=2.2+h*29%31*.095;it(i,h%3===0?a:o,f,d*.5-.1,-5.52,.94,d,.63);for(let g=1;g*.52<d-.23;g++)for(let _=-1;_<=1;_++){let m=(h*53+g*29+_*19)%10;m>4&&it(i,m>7?c:l,f+_*.239,g*.52,-5.19,.123,.154,.01)}}let u=It("#ffe1ad",{emissive:"#ffb454",emissiveIntensity:1});for(let h of[-5.6,-2.4,.8,4])it(i,u,h,4.65,2.13,1.6,.058,.105)}function fv(i){let e=new ht;i.add(e);let t=It("#909b9e",{metalness:.25,roughness:.44}),n=It("#34424b",{metalness:.18}),s=It("#285e59",{metalness:.07}),r=It("#192830"),o=It("#464c48"),a=It("#91bbaf",{transparent:!0,opacity:.24,depthWrite:!1,roughness:.26}),c=It("#fff0be",{emissive:"#ffc565",emissiveIntensity:1}),l=It("#f7554d",{emissive:"#932720",emissiveIntensity:1}),u=It("#ffe2a2",{emissive:"#d19a3a",emissiveIntensity:1.45}),h={group:"#86f5a1",jam:"#ff674c",blocked:"#ff674c",empty:"#647881"},f;function d(w){if(f===w)return;f=w;let L=h[w]??"#ffdd96";u.color.set(L),u.emissive.set(L),u.emissiveIntensity=w==="group"?2.5:1.1}let g=11,_=[new ht,new ht];e.add(..._),it(e,n,0,.16,0,g,.37,2.45),it(e,o,0,.35,0,g,.13,2.1);for(let w of[-1,1]){let L=_[w===1?1:0],y=w*1.11;for(let[v,D]of Cd){let z=(v+D)/2,U=D-v;it(L,t,z,.68,y,U,.66,.15),it(L,s,z,.71,y+w*.083,U,.16,.025),it(L,t,z,2.48,y,U,.35,.16);for(let[N,k]of Rd)N<v||k>D||(it(L,r,N,.1+1.57,y,.075,1.26,.18),it(L,r,k,.1+1.57,y,.075,1.26,.18),it(L,r,(N+k)/2,2.29,y,k-N,.043,.18),it(L,r,(N+k)/2,1.068,y,k-N,.048,.18),it(L,a,(N+k)/2,1.68,y+w*.1,k-N-.055,1.17,.018))}for(let v of[-.87,.97])it(L,t,v,1.41,y,.12,2.06,.19);it(L,t,.05,2.43,y,1.83,.42,.17),it(L,w===1?u:c,.05,2.23,y+w*.087,.98,.065,.046),w===-1?it(L,t,.04,1.21,y,1.75,1.88,.13):(it(L,Pd,.05,.386,1.22,1.72,.028,.21),it(L,n,.06,.27,1.28,1.78,.075,.21))}for(let w of[-5.49,5.49]){it(e,t,w,1.47,0,.14,2.34,2.3),it(e,s,w+Math.sign(w)*.077,.68,0,.02,.17,2.21),it(e,a,w+Math.sign(w)*.09,1.81,0,.024,.86,1.56);for(let L of[-.72,.72])it(e,l,w+Math.sign(w)*.083,.86,L,.023,.109,.23)}for(let w of[-4.02,-3.42,3.42,4.02]){let L=new xt(new Qi(.215,.215,2.02,18),n);L.rotation.x=Math.PI*.5,L.position.set(w,.065,0),e.add(L)}for(let w of[-4,-2,0,2,4])it(e,c,w,2.46,-.65,1.46,.034,.075);let m=new ht;for(let[w,L,y]of[[2.64,2.44,0],[2.74,2.27,0],[2.82,1.94,0]])it(m,t,0,w,y,g-.1,.115,L);it(m,n,-1.56,2.94,0,1.31,.145,1.18);for(let w=0;w<8;w++)it(m,t,-2.08+w*.15,3.023,0,.048,.034,.87);Id(e);let p=[..._,m].map(w=>Ed(w,_o));e.add(m);let A=[t,n,s,r],x=new Xe("#ffdd98"),M=a.color.clone(),P=new Xe("#deb17f");return{shell:e,roof:m,sides:_,paint:(w,L,y,v)=>{for(let D of p)D(w,y);a.color.copy(M).lerp(P,v);for(let D of A)D.emissive.copy(x),D.emissiveIntensity=L*(D===t?1.12:.72);c.emissiveIntensity=1+v*.32+L*1.8},signalDoor:d}}var Pd=It("#ffcc5d");function Ld(i){let e=new Br;e.background=new Xe("#172633"),e.fog=new Or("#162330",14,34);let t=new Cc({antialias:!0,powerPreference:"low-power"});t.setPixelRatio(Math.min(devicePixelRatio,1.6)),t.domElement.setAttribute("aria-hidden","true"),t.outputColorSpace=$t,i.prepend(t.domElement);let n=new ns(-4,4,5,-5,.05,60);n.position.set(7.1,7.7,13.2),n.lookAt(.08,1.16,1.18),n.updateMatrixWorld(),e.add(new io("#d5e5ff","#746759",2.31));let s=new qs("#ffe1bd",2.28);s.position.set(-4,10,4),e.add(s);let r=new qs("#a9c5ff",1.15);r.position.set(2,3,-5),e.add(r);let o=new ht;hv(o);let a=lv(o);e.add(o);let c=new Xe("#172633"),l=new Xe("#100c28"),u=new Xe("#162330"),h=new Xe("#171137"),f=wd(e),d=Ud(e),{shell:g,roof:_,sides:m,paint:p,signalDoor:A}=fv(e),x=new so("#ffc072",0,14,1.65);x.position.set(.3,2.6,1.3),e.add(x);let M=new ht,P=new dn({color:"#ffd476",transparent:!0,opacity:.84}),C=.96;for(let pe of[-C/2,C/2])it(M,P,0,0,pe,dr*2,.018,.044);for(let pe of[-dr,dr])it(M,P,pe,0,0,.044,.018,C);M.visible=!1,e.add(M);let w={empty:"#91acaa",group:"#a9ffbf",jam:"#ff9478",blocked:"#ff775f"};function L(pe,Ce){M.visible=!!pe,pe&&(M.position.set(pe.x,.185+.019,pe.z+1.44),P.color.set(w[Ce]??"#ffd476"))}let y=xd(e),v=uv(e),D=new ht;e.add(D);let z=Array.from({length:36},(pe,Ce)=>it(D,Ce%3===0?Pd:It(Ce%2===0?"#adb7ba":"#5c6870"),0,0,0,.12,.08,.2)),U=1,N=1,k=0,V=1,Z=0,H=0,J;function oe(){U=i.clientWidth||1,N=i.clientHeight||1;let pe=U/N,Ce=Math.max(3.25,2.9/pe);n.left=-Ce*pe,n.right=Ce*pe,n.top=Ce,n.bottom=-Ce,n.updateProjectionMatrix(),t.setSize(U,N,!1)}new ResizeObserver(oe).observe(i),oe();let ve=new O;function Pe(pe){return pe.project(n),{x:(pe.x+1)*U*.5,y:(1-pe.y)*N*.5,depth:pe.z}}function qe(pe,Ce,I){return Pe(ve.set(pe,Ce,I))}function Qe(pe,Ce,I){let ee=Cu(pe,Ce,I,H,J);return ve.set(ee.x,ee.y,ee.z).applyMatrix4(g.matrixWorld)}function Je(pe,Ce,I){let ee=Qe(pe,Ce,I);return{x:ee.x,y:ee.y,z:ee.z}}function ie(pe,Ce){return Je(pe,.415,Ce)}function ne(pe,Ce,I){if(!Rd.some(([_e,Ye])=>pe>_e+.13&&pe<Ye-.13))return;let ee=I*1.195,re=1.125,Q=2.22;if(Ce<Qe(pe,re,ee).y||Ce>Qe(pe,Q,ee).y)return;for(let _e=0;_e<8;_e++){let Ye=(re+Q)*.5;Qe(pe,Ye,ee).y<Ce?re=Ye:Q=Ye}let j=(re+Q)*.5,he=Je(pe,j,ee),ue=Je(pe,j-.24,ee);return{...he,side:I,slope:(he.z-ue.z)/(he.y-ue.y)}}function be(pe,Ce=pe?Iu[0]:Ru[0]){return pe?Je(Ce,Iu[1],Iu[2]):{...Je(Ce,1.2,Ru[2]),y:ie(Ce,Ru[2]).y}}function Ee(pe,Ce,I,ee,re){let Q=I.breakage?Math.max(0,pe-I.breakage.at):1/0,j=I.breakage?.type==="car",he=I.breakage?.type==="roof"&&Q<1300,ue=j?Q/1e3:0,_e=ee?.5:1,Ye=pe-(I.surge?.at??-1/0),De=(I.surge?.tier??0)/7*(1-ot(Ye,40,410)),R=Math.max(Ad(I.warningAge,j?Q:-1,ee),De*(ee?.2:.7)),b=ee?0:Math.min(I.strain,1.3)*.031+I.jolt*.042+R*.055+De*.17+(j?Math.max(0,.25-ue)*1.35:0),W=j?Math.min(ue,.86)*_e:0,te=ot(I.count,240,680),ae=ee?0:Math.sin(pe*.018)*.085*te,se=pe-(I.hit?.at??-1/0),Ne=ee?0:(I.hit?.force??0)*(1-ot(se,0,160)),Me=I.departure?ee?+(pe>=I.departure.at+I.departure.duration):ot(pe-I.departure.at,85,I.departure.duration):0,ze=ee||!De?0:De*(.26+Math.sin(Ye*.027)*.19),Fe=j?I.breakage.inflation*(1-ot(Q,140,600)):Pc(I.cabinFill,I.strain,I.roofOpen)+I.jolt*(.19+te*.22)+I.impulse*.56+ae+R*.23+ze;H=j&&Q<130?Math.max(H,Fe):kt.damp(H,Fe,12,Ce),J=ee||he||j||I.departure?void 0:Td(pe,I.doorImpact),p(H,R,J,ot(I.cabinFill,.57,1)),x.intensity=R*7;let de=j?ot(Q,120,880):0;e.background.copy(c).lerp(l,de),e.fog.color.copy(u).lerp(h,de),f(j?Q:-1,ee),g.scale.y=1+I.extent*.085-Ne*.067,g.position.set(Math.sin(pe*.102)*b-W*3.5-Me*16,Math.cos(pe*.13)*b*.55+W*(4.8-2.6*W)-Ne*.032,-W*4.35-Ne*.16),g.rotation.set(Math.cos(pe*.11)*b*.29-W*.88,-W*.35,Math.sin(pe*.097)*b*.12+W*1.26),g.visible=Me<1&&(!j||Q<1080),g.updateMatrixWorld();for(let[Le,B]of m.entries()){let le=Le===0?-1:1;B.position.z=le*W*5.7,B.position.y=W*(4.2-Le*.57),B.rotation.x=le*W*1.29}for(let[Le,{frame:B,origin:le}]of a.entries()){let xe=Le<3?-1:1;B.position.set(le+xe*W*(3+Vt(Le)*8),W*(5.5+Vt(Le+12)*9)-W*W*8,W*(Vt(Le+2)-.55)*10),B.rotation.set(W*(Vt(Le+9)-.55)*2.6,W*xe*(1.8+Vt(Le+7)),W*(Vt(Le+12)-.46)*4),B.visible=!j||Q<1040+Le*55}k=kt.damp(k,Number(I.roofOpen),7,Ce);let Se=I.roofOpen&&!he?0:bd(he?1:I.cabinFill,he?1:I.strain)*(ee?.55:1),Ze=Se+(he?Math.sin(Q/1300*Math.PI*.78)*3.15:k*1.24);if(_.position.set(-k*1.1,Ze,-k*2.64),_.rotation.z=Se*.08+(he?Q*.0019:-k*.22),_.rotation.x=he?-Q*83e-5:0,_.visible=he?Q<1170:k<.985,D.visible=(he||j)&&Q<(j?1670:880),D.visible){let Le=Q/1e3;z.forEach((B,le)=>{let xe=(Vt(le+4)-.5)*(j?21.8:7.8),Re=(Vt(le+15)-.5)*(j?18.8:4.4);B.position.set(xe*(.32+Le*_e),(he?2.85:1.22)+Le*(j?8.3+Vt(le)*6.9-5.4*Le:4.3-4.5*Le)+le%4*.075,Re*Le*1.38),B.scale.set(j?.36:.12,j?.18:.08,j?.52:.2),B.rotation.set(Le*(le%4+3),Le*(le%5+3),Le*le*.7)})}v(j?Q:-1,0,ee);let He=1/(1+I.pile*.027+H*.11+W*.3+(re?.13:0));V=kt.damp(V,He,5,Ce);let Te=Math.min(1.22,I.pile*.11)+H*.17+W*1.06+(re?.72:0);Z=kt.damp(Z,Te,5,Ce),n.zoom=V,n.position.y=7.7+Z,n.lookAt(.08,1.16+Z,1.18),n.updateMatrixWorld(),n.updateProjectionMatrix(),d(n,j?Q:-1)}function we(pe,Ce,I,ee){y(pe,Ce,I,ee),t.render(e,n)}return{scene:e,project:qe,gate:be,cabinFloor:ie,cabinInterior:Je,windowContact:ne,prepare:Ee,draw:we,signalDoor:A,markDoorReach:L,get width(){return U},get height(){return N}}}var dv=35,pv=590,Bd=24,mv=18,gv=530,Dc=30,zd=[.9,-.9,.565,-.56,.19,-.19],nr=Dc*zd.length,_v=.693,Dd=["#415365","#253746","#5a6261","#71685c","#5d4950","#314b4d","#565761","#8e805c"],Nd=["#d09a77","#bd856c","#a87055","#e1ad86","#c78e6c"],Fd=["#25262a","#302523","#494039","#3b302c"],rn=kt.damp,kd=kt.clamp,lt=i=>(i*53+17)%97/97,xv=i=>ot(i,125,455);function Lc(i){if(i===0)return 0;let e=kd((nr-i)/(nr-100),0,1);return Math.min(gv,i+Math.round(44*e))}function Od(i,e){return i.upper>0?Math.min(180,Math.round(e*i.upper/i.count)):0}function yv(i){let e=new jt({color:"#fff",roughness:.9}),t={torso:new Vs(.5,.6,3,7),cheek:new sn(.5,9,7),hair:new sn(.5,9,6),legs:new Xt(1,1,1),arms:new Vs(.5,.95,2,6),shoes:new Xt(1,1,1),bag:new Xt(1,1,1),glassFace:new sn(.5,12,8),eyes:new sn(.5,6,5),mouth:new sn(.5,6,5),pressedCheeks:new sn(.5,10,6)},n=Object.fromEntries(Object.entries(t).map(([m,p])=>{let A=new ji(p,e,(pv+Bd)*(["legs","arms","shoes","eyes","pressedCheeks"].includes(m)?2:1));return A.instanceMatrix.setUsage(ho),A.count=0,A.frustumCulled=!1,i.add(A),[m,A]})),s=new Dt,r=new bn,o=new bn,a=new fn(0,0,0,"YXZ");function c(m,p,A,x,M,P,C,w,L,y=0){let v=p.size;s.position.set(A,x-.56,M).multiplyScalar(v).applyQuaternion(r),s.position.x+=p.x,s.position.y+=p.y+.56*v,s.position.z+=p.z,s.quaternion.copy(r),y&&s.quaternion.multiply(o.setFromEuler(a.set(y,0,0))),s.scale.set(v*P,v*C,v*w),l(m,L)}function l(m,p){s.updateMatrix();let A=m.count++;m.setMatrixAt(A,s.matrix),m.setColorAt(A,p)}function u(m,p,A,x,M,P,C,w,L,y=0,v=0){let D=p.faceOnGlass,z=p.size,U=x*z;s.position.set(D.x+A*z,D.y+U,D.z+U*D.slope-D.side*M),s.rotation.set(v,0,y),s.scale.set(P*z,C*z,w),l(m,L)}let h=new Xe("#242a30"),f=new Xe("#231a21"),d=new Xe("#fff0dc"),g=new Xe;function _(m,p,A){for(let x of Object.values(n))x.count=0;for(let x of m){r.setFromEuler(a.set(x.pitch??0,x.angle,x.tilt??0));let M=A?Math.sin(p*x.pace+x.phase)*x.walk:0,P=A?Math.abs(M)*.024:0,C=x.squeeze??0,w=x.atWindow??0,L=w>.4&&x.faceOnGlass,y=L?Math.atan(L.slope):0,v=.35+C*.091,D=.312+C*.052;g.copy(x.skin).lerp(d,w*.26),L?(u(n.torso,x,0,-.34,.171,v,D,.19*x.size,x.suit,0,y),u(n.cheek,x,0,-.105,.09,.108,.155,.088*x.size,g),u(n.hair,x,0,.097,.093,.253+C*.044,.147,.18*x.size,x.hair),u(n.glassFace,x,0,.018,.043,.216+w*.068,.214-w*.017,.078,g),u(n.mouth,x,0,-.041,.014,.046,.015,.012,f)):(c(n.torso,x,0,.7+P,0,v,D,.244+C*.13,x.suit),c(n.cheek,x,0,1.078+P,.014,.245+C*.06,.27-C*.021,.232-w*.045,g),c(n.hair,x,0,1.158+P,-.038,.255+C*.047,.145,.24,x.hair));for(let z of[-1,1])c(n.legs,x,z*.092,.291,M*z*.055,.114,.41,.135,x.trousers,z*M*.17),L?(u(n.arms,x,z*v*.49,-.29,.146,.096,.17,.09*x.size,x.suit,-z*.42,y),u(n.eyes,x,z*.049,.042,.011,.026,.017,.012,f),g.copy(x.skin).lerp(d,.26+w*.41),u(n.pressedCheeks,x,z*.073,-.017,.017,.065+w*.027,.032+w*.022,.023,g)):c(n.arms,x,z*(.194+C*.006),_v+P,0,.093,.191,.095,x.suit,-z*M*.28),c(n.shoes,x,z*.092,.0505,.039+M*z*.075,.128,.101,.208,h);x.satchel&&c(n.bag,x,.098,.66+P,-.163,.242,.282,.129,x.satchel)}for(let x of Object.values(n))x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0)}return _}function vv(i){let e=Math.floor(i/7),t=i%7;return{index:i,x:-2.06+t*.59+e*.37+(lt(i+19)-.5)*.34,z:1.89+e*.72+lt(i+13)*.37}}function Mv(i,e,t){let{at:n,x:s,y:r,z:o,vx:a,vz:c,spin:l}=i.fall,u=Math.max(0,(e-n)/1e3),h=Math.min(u,.77);i.x=s+a*h,i.z=o+c*h,i.y=Math.max(.185,r+1.25*h-7.3*h*h),i.tilt=(i.y===.185?1.25:h*l)*(t?.9:.55),i.pitch=h*.6}function Sv(i,e,t){let{at:n,from:s,vx:r,vy:o,vz:a,spin:c}=i.blast,l=(e-n)/1e3,u=(1-Math.exp(-l*2.9))*.52+l*.24,h=i.uid%8===0?.41:1;i.x=s.x+r*u*h,i.z=s.z+a*u*h,i.y=s.y+o*u*h-.74*l,i.tilt=u*c*(t?.88:.3),i.pitch=u*c*.44,i.squeeze=0,i.atWindow=0}function Vd(i){let e=yv(i.scene),t=[],n=[],s=[],r=[],o=0,a,c,l=[],u=[],h=[];function f(U,N,k){let V=++o,Z=new Xe(Dd[V%Dd.length]);return{uid:V,x:U,y:N,z:k,suit:Z,skin:new Xe(Nd[V%Nd.length]),hair:new Xe(Fd[V%Fd.length]),trousers:Z.clone().lerp(new Xe("#17202a"),.56),satchel:V%3===0?new Xe(V%2?"#654c3e":"#30404b"):null,size:.8+lt(V)*.24,pace:6.8+lt(V+13)*3.5,phase:lt(V+29)*Math.PI*2,angle:Math.PI,walk:0}}function d(U=!1){for(let N=0;N<dv;N++){if(t[N])continue;let k=vv(N),V=f(U?k.x:k.x+.15+lt(o)*.18,.185,U?k.z:k.z+.26+lt(o+3)*.26);V.slot=k,t[N]=V}}function g(U,N,k){let V=xv(k.count),Z=Lc(k.count),H=Od(k,Z),J=U-(Z-H);if(H&&J>=0){let Q=Math.floor(J/44),j=J%44,he=(j%11-5)/5,ue=he*(4.68-Q*.41)+(lt(N.uid)-.5)*.32,_e=(Math.floor(j/11)-1.5)*.43+(lt(N.uid+2)-.5)*.22,Ye=J>=Math.round(H*k.fixed/k.upper),De=i.cabinInterior(ue,1.77+Q*.32,_e);return{x:De.x,y:De.y+(Ye?.12:0)+(1-he*he)*Q*.048,z:De.z,tilt:(lt(N.uid+21)>.45?1:-1)*(1.11+lt(N.uid+18)*.4),pitch:(lt(N.uid+15)-.5)*.31,squeeze:.85+V*.15,stable:!Ye}}let oe=Math.floor(U/nr),ve=U%nr,Pe=Math.floor(ve/Dc),Qe=((ve%Dc*11+Pe*7+oe*5)%Dc-14.5)*.352+(lt(N.uid)-.5)*.19,Je=Pe<2,ie=Pe===0?1:-1,ne=Pe===0&&Math.abs(Qe-.05)<.68,be=ne?.24*V:Je?.018*V-oe*.052:0,Ee=zd[Pe]+ie*be+(lt(N.uid+11)-.5)*.076;if(oe===0){let Q=i.cabinFloor(Qe,Ee),j=Je&&V>.22?i.windowContact(Qe,Q.y+N.size*1.065,ie):void 0;return{...Q,grounded:!0,tilt:0,pitch:ne?-.13*V:0,squeeze:V,pane:j?V:0,angle:Je?ie===1?.025:Math.PI:void 0,window:j}}let we=(lt(N.uid+43)-.5)*.26,pe=Math.min(oe,3)*.44,Ce=i.cabinInterior(Qe+(Pe%2-.5)*.15,.415+pe+we,Ee),I=Ce.y+N.size*(.88+(lt(N.uid+31)-.5)*.18),ee=Je&&V>.74?i.windowContact(Qe,I,ie):void 0,re=ee?.23:.74+oe*.22;return{...Ce,tilt:re*V*(lt(N.uid+27)>.43?1:-1),pitch:ee?0:V*(lt(N.uid+8)-.5)*(.56+oe*.2),squeeze:V,pane:ee?V*.88:0,window:ee,angle:ee?ie===1?.025:Math.PI:void 0}}function _(U,N){t=[],n=[],s=[],r=[],a=void 0,c=void 0,l=[],u=[],o=0,d(!0);let k=Lc(U);for(let V=0;V<k;V++){let Z=f(0,0,0),H=g(V,Z,N);Z.x=H.x,Z.y=H.y,Z.z=H.z,Z.angle=lt(V)*Math.PI*2,n.push(Z)}}function m(U,N){c=U?{gate:U,bySlot:new Map(N.map(k=>[k.slot,k]))}:void 0}function p(U){return t.filter(N=>!N.offPlatform).toSorted((N,k)=>Math.hypot(N.x-U.x,N.z-U.z)-Math.hypot(k.x-U.x,k.z-U.z)).slice(0,mv)}function A(U,N,k){let V=N?N.map(({slot:Z,x:H,z:J})=>{let oe=t[Z];return oe.x=k.x+H,oe.z=k.z+J,oe.offPlatform=!1,oe}):p(U.approach);a={shove:U,group:V}}function x(U,N){l=a?.group??Array.from({length:N},()=>f(U.x,.185,U.z+1)),a=void 0;for(let[k,V]of l.entries()){let Z=t.indexOf(V);Z!==-1&&(t[Z]=void 0),V.offPlatform=!1,V.jamGoal={x:U.x+(k%4-1.5)*.32,z:U.z+.44+Math.floor(k/4)*.3}}d()}function M(U,N,k,V){let Z=Math.ceil(l.length*N),H=l.slice(0,Z),J=l.slice(Z);for(let oe of J)oe.passingAt=V.at;u.push(...J),l=[],U&&P(U,k,V,H)}function P(U,N,k,V){let{approach:Z,contact:H,top:J,at:oe}=k,ve=J?[]:V??(a?.shove===k?a.group:p(Z));J||(a=void 0);let Pe=Lc(N.count),qe=Od(N,Pe),Qe=J?Math.min(qe,Math.ceil(U*.25)+7,47):Math.min(Pe-qe,ve.length);for(let ne=n.length-1;ne>=nr&&n.length>Pe-Qe;ne--)n[ne].flight||n.splice(ne,1);let Je=Math.min(Qe,Pe-n.length);for(;n.length<Pe-Je;){let ne=f(0,0,0);Object.assign(ne,g(n.length,ne,N)),ne.angle=lt(ne.uid)*Math.PI*2,n.push(ne)}let ie=J?n.length:Math.max(0,n.length-qe);for(let ne=0;ne<Je;ne++){let be=ve[ne]??f(Z.x+(lt(ne)-.5)*2.8,.185,2.65+lt(ne+8)*2.25),Ee=t.indexOf(be);Ee!==-1&&(t[Ee]=void 0);let we=ne===0,pe=we?0:(lt(ne+12)-.5)*(J?1.55:1.2),Ce=we?0:J?(lt(ne+5)-.46)*.63:lt(ne+5)*.5,I=J&&!we?ne%3*.26:0,ee=kd(Z.x+pe,-5.17,5.17),re={x:ee,y:Z.y+I,z:Z.z+Ce},Q={x:ee,y:H.y+(J?I*.48:0),z:H.z+Ce*.42},j=J?re:{x:be.x,y:be.y,z:be.z};be.flight={from:j,ready:re,into:Q,top:J,at:oe+Math.min(280,ne*(J?8:10))},n.splice(ie++,0,be)}d()}function C(U,N,k){if(!U)return;let V=Math.min(Bd,Math.max(1,Math.ceil(U*.32)),n.length);r=n.splice(n.length-V,V).map((H,J)=>(H.atWindow=0,H.faceOnGlass=void 0,H.fall={at:k,x:H.x,y:H.y,z:H.z,vx:(lt(J+47)-.47)*3.2,vz:1.9+lt(J+8)*2.3,spin:(lt(J+12)-.5)*11},H));let Z=Lc(N.count);for(n.length=Math.min(n.length,Z);n.length<Z;){let H=f(0,0,0);Object.assign(H,g(n.length,H,N)),n.push(H)}}function w(U){s=[...t.filter(N=>!N.offPlatform),...n,...r,...l,...u],a=void 0,r=[],t=[],n=[],c=void 0,l=[],u=[];for(let[N,k]of s.entries()){let V=lt(N*23+7)*Math.PI*2,Z=3.8+lt(N*11+8)*10.9;k.blast={at:U,from:{x:k.x,y:k.y,z:k.z},vx:Math.cos(V)*Z,vz:Math.sin(V)*Z,vy:3.9+lt(N*19+5)*8.3,spin:(lt(N*13+20)-.5)*17.8},k.walk=0}}function L(U){if(U.atWindow>.4&&U.faceOnGlass){let{x:k,y:V,z:Z}=U.faceOnGlass;return i.project(k,V,Z)}let N=Math.abs(Math.sin(U.tilt??0));return i.project(U.x,U.y+(1.21-N*.44)*U.size,U.z)}function y(U,N,k){let V=U==="blast"?s:U==="waiting"||U==="god"?t:n,Z,H=1/0,J=i.width*(N%2?.76:.24),oe=i.height*(U==="waiting"||U==="god"?.55:.35);for(let ve=0;ve<V.length;ve++){let Pe=V[ve];if(k.has(Pe)||Pe.offPlatform||U==="piled"&&ve<nr)continue;let qe=L(Pe);if(qe.x<12||qe.x>i.width-12||qe.y<75||qe.y>i.height-50)continue;let Qe=Math.hypot(qe.x-J,qe.y-oe)+lt(Pe.uid+N*7)*62-Pe.z*6;Qe<H&&(Z=Pe,H=Qe)}return Z??V.find(ve=>!k.has(ve)&&!ve.offPlatform)}function v(U,N,k,V){let Z=a&&!a.shove.top?a.group.indexOf(U):-1;if(Z>=0){let{approach:ve,at:Pe}=a.shove,qe=ot(N*1e3-Pe,4,Zn);U.x=rn(U.x,ve.x+(lt(Z+8)-.5)*.9,6+qe*24,k),U.z=rn(U.z,ve.z+Z*.075,6+qe*24,k),U.walk=1,U.offPlatform=!1;return}let H=c?.bySlot.get(U.slot.index);if(U.offPlatform=!!(c&&!H),c){if(!H)return;U.x=c.gate.x+H.x,U.z=c.gate.z+H.z,U.y=.185,U.angle=Math.PI/2,U.walk=1;return}let J=U.slot.x+Math.sin(N*.92+U.phase)*.075*V,oe=U.slot.z+Math.sin(N*.67+U.phase)*.06*V;U.walk=Math.min(1,Math.hypot(J-U.x,oe-U.z)*1.8),U.x=rn(U.x,J,2.3+U.size,k),U.z=rn(U.z,oe,2.3+U.size,k),U.y=.185,U.angle=Math.PI+Math.sin(N*.55+U.phase)*.23*V}function D(U,N,k,V,Z,H,J){let oe=g(N,U,k),ve=oe.grounded||oe.stable?0:Math.min(1.4,k.strain+.24)*J*(1-(oe.pane??0)*.54),Pe=Math.sin(Z*(2+U.pace*.32)+U.phase),qe=(k.roofOpen?.18:.093)*ve,Qe=V-(k.lockedAt??-1/0),Je=!oe.grounded&&oe.stable&&J?.19*Math.sin(Math.PI*ot(Qe,0,220)):0;oe.y+=Pe*qe-Je;let ie=V-(k.repackedAt??-1/0),ne=ie<0?0:1-ot(ie,0,460),be=k.repacking||ne;be&&J&&oe.grounded&&(oe.z-=Math.max(0,oe.z)*.28*be),U.tilt=oe.grounded?0:rn(U.tilt??0,oe.tilt+Pe*.27*ve,8,H),U.pitch=rn(U.pitch??0,oe.pitch,8,H);let Ee=U.flight;if(U.squeeze=rn(U.squeeze??0,oe.squeeze??0,10,H),U.atWindow=rn(U.atWindow??0,Ee?0:oe.pane??0,8,H),U.faceOnGlass=Ee?void 0:oe.window,!Ee&&oe.angle!==void 0&&(U.angle=rn(U.angle,oe.angle,9,H)),k.departure){U.x=oe.x,U.y=oe.y,U.z=oe.z,U.walk=0;return}if(!Ee){U.x=rn(U.x,oe.x+Pe*.117*ve,6,H),U.y=oe.grounded?oe.y:rn(U.y,oe.y,6,H),U.z=rn(U.z,oe.z,6,H),U.walk=oe.grounded?0:.055;return}let we=V-Ee.at,pe=Ic(we,Ee.top),Ce=ot(we,mo,Ee.top?565:505),I=di(Ee.from,Ee.ready,ot(we,0,115)),ee=di(I,Ee.into,pe),re=di(ee,oe,Ce);U.x=re.x,U.y=re.y,U.z=re.z,!Ee.top&&we>42&&(U.tilt+=Math.sin(Math.PI*pe)*.19*J),U.walk=(1-pe)*.74*J,Ce===1&&(U.flight=void 0)}function z(U,N,k,V){let Z=V?0:1,H=U/1e3;for(let J of t)v(J,H,N,Z);n.forEach((J,oe)=>D(J,oe,k,U,H,N,Z));for(let J of s)Sv(J,U,Z);r=r.filter(J=>U-J.fall.at<1210);for(let J of r)Mv(J,U,Z);for(let J of l)J.x=rn(J.x,J.jamGoal.x,16,N),J.z=rn(J.z,J.jamGoal.z,16,N),J.angle=Math.PI,J.walk=.12*Z;u=u.filter(J=>U-J.passingAt<820);for(let J of u)J.angle=Math.PI/2,J.x+=N*3.4,J.z+=N*.44,J.walk=1;h.length=0,h.push(...t.filter(J=>!J.offPlatform),...n,...s,...r,...l,...u),e(h,H,Z)}return{reset:_,frame:z,guide:m,prime:A,board:P,blockDoor:x,releaseDoor:M,spill:C,disperse:w,speaker:y,headPoint:L}}var Gd="data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYyLjEyLjEwMgAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAAeQAAOXgABwkLDREUFhgaHiAiJCYrLS8xMzc5Oz1BREZISk5QUlRWW11fYWNnaWttcnR2eHp+gIKEhouNj5GTl5mbnaKkpqiqrrCytLa7vb/Bw8fJy83S1NbY2t7g4uTm6+3v8fP3+fv9AAAAAExhdmM2Mi4yOAAAAAAAAAAAAAAAACQC1AAAAAAAADl41w50oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NUxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxGsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxJQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQDAPF2GEvAPALePG4G2fgoGw7IBwD/wMRgELQB1hQDf+HugKAMBgjhf//NUxJQAAANIAAAAAFAwiA//wMGgcEIGAwoAA1wFgIGJ/9n8ApDAYcGYGfyOBrMfgYcAAGKw2CIJf//ggD4GQQ2Bg8Hg2sAEIAMOA4QBEAw/L///8ExCBjkKgZNEYAAuAxkDANKDADD4VAwMBhYBnBAAYP////+J//NUxJQAAANIAUAAAOgbEANBAaYggNAvDgGgTwzBcRNx3mH//////+zKNCqZDgGgbEEKiRofNSfVAArpyRQ6nKRgFhrGlA1on1ImDUCsalJjFIwMKClqM2qMmTWzmRFDxEFqPJlclTVRVGNJYWWTR5j45gt503SU//NUxP8v1CGkEZKoAGJ4TuRd2ZyIkTHQZWUVhWhIGnOFAZ8RuOMvuugZj+J1GEbXJwwJwXIRUZsoltqDIOeABooAVOYGzpom4nsWwLXBOYGyFcKgeK5Npkuhb/+T5uaIf/kQJ8qHev7v6P/WzrUROZmkQ4mFPUcr//NUxKon4v48BYWIAITzvOcuFmV1OU9qnzsW7WOeHfy7r+/+GPcIl8bbeUQyzNhcsciVWM7tf89cmLEoetn7xv2uRMCkciGcaOrWtZVMMqR/JXTNYYAX8ZYs9b7A2uS6WXrdDfww1ytchiMSZIiZL3qxG/o8NJYv//NUxHUrGrY8I8XAAWDJZgQqHDA45YMw1pSFF13Im40Yn7k595/43ZtRCOZ2Xvya59jv2NQ5eww5dzMjyfda9r+AINYKAb0tl+ABOD/+b5PtYBQQLVV3Sfb7RrnATUaUTSEJ+ujX0sC6AgJJax/cFZqJkBcnbKMD//NUxDMjmqZuVlpe3GKBIxc57/6zVWxBRCCAQNOj0EMrP/U/KficOBxXVToeRH026Y/+//AzHczcRieHUZAsBSlhRYBmhyXWEIbn8s6fwzxocja7wzPHbt5fGZ9zRr1xeJVTW/kDHj01F21tlvUhyj/xnRIK5EYI//NUxA8aGoKmVknHjjACA/xAOKPgq34k6NHVKRhViBg+eLl5bd3DN/2EIsTbVX1s2Zkn97/rMG4LxsCQluLReSMb1VzNB8mWFhRF6f/R2RXFRo4fHHZzlECHkYi6zXkhZgr5///zapu6mZd4na2TgDLG400RHx1H//NUxBEaaVb3Ht5MXrH2TBowwChSQGGydepEklwyilLPiBA72UsoZbhBqp5FdqZvpDmOWNq/YpsdRiUwtwIS9Sl7gQzZ6dIO6KyAt4JLogjbfvv/7e3ack8UZ+uW/+p5IRRx59tFjviZ6XWcHw/S1hgPDQtdjh4u//NUxBIbiOazEO70UExOFkw2El2oeMkejFwZZzc3YELSe+LHZ1QCKAwSMiQTQZ8wFCRUYZQthFSQQknbcw2Nj+VupdUWOQcJhEvqMMNFEMwIYb/KGmy1rc060+xi1Cc+WIDlGWP4P3E0KojBBVoGOt6qoNp83Lut//NUxA4amZ6dbsINRpZeGY3ZxKpwWiNQdyuIMrNvX+1U3XN//oUUY3veLZFVbeer7InBi/EgNSk4OT+hZPxSeu3wOvrlh4WWfvj1bt6bwSMcaeAyrxpmgKHAB6K2DgKeOAsFXf/rrvnTVYRBsUD9V9SsQFDpxTHk//NUxA4YsYqVTsJQ6gKpF/VKkrEAzlVqW7PtxTBqb9YZAmo7BEKsjJILEzVSSAMAI9lcHQh9ZFTa4Ulfi/68lGOijjWGmkjmGHNK1JoMjDUOlnuiihx4FHf//8q7ZnVuHmUJGXADVepD62BglHZTyJD5Xi+okYDD//NUxBYXqdZcHuJG7IDgLFoxQwy3VrasdJaqui8kMYRkuOk88/i0rDnTB0+kmFVCE+jQkTp8hXD7kczYSpGTIKqSxr5NP/93LKZRf6xUxgwpzLVq7kIyBNtgAN1IPFKnfnLleZjhmtmyWF21RWFBhUCAEHUavVSG//NUxCIgAeqQXgZeDSvV89PeMnIrytIjen1Xil4DIwKiu/Afv37O3s5/nWzxMZx29+o2Aet2dgmB0H4XhTApAAsAVkPL4XgfZxos5g01IyJyKuEIY25bpfDykOzw51HHvt/eBN6axEqZEfsAI0D/wD3GUOQHz9fe//NUxA0aEb6llBYSOFTLJNQnisy/dLWHHlbYjLrsVlMENbk/MfZCdJ/WxGgDj6COLLnhG/9VkAw4GzLMZJqCRFdpye4wjDwrQqA6DAgTHgPEoiJRMWRIUaBazz1Pih5u8mmxofUSarrqEAAGpQnaB7ND8j1uGLhg//NUxA8Wwaq2NpPQ6jakh8hVB6NH6hIoGm7x81sGMSTX9lyFSM15r4sHhEtKygbF81e3//arT2VePPqKqpaP83klCxxbvBQKINvHC5INF9vHNu//b2Ew6qoQphfoylPwPWZLEjRUkySIjoXG/qEiFjbk1sth543j//NUxB8XAW7KPoPG7jVqE7af/e5di3uevBy2FvPNzRKnIBJGUvnp6N/0QorWUauewOQhaYupNh2lbPhs2QT41qrhfGtnDd4bMAUgAGFaB7oJhqkYZmdVODVBpE1XRYMmB2T7awMpVZrv1bgKh9//WIYmUb/xKDNz//NUxC4XYW6lhovQ6sJh3KpXUtbJm2lMZMxfTzoeeE8c0VPhQ1FKwtuq+Cp8dOnrO96Fn0CCLIcyGgNcmjFGbXY0/A9D0A08z5D8FDrw5FU2D2R2/1LNoWuBaFf2C0Il9/8xRdTJcfh6LWrKAPC4Jx4cej/10c9T//NUxDsXYZLBtlPUeojlXdaLtZpMBBVjjPKkrRD+i1+jqQhSDBNRZNQjJFhcUCaaJWbkUtT8D6zgdVCb3ixgjqWxppYC8x7DXw+omfcDADHi1dWp3fHjDkmY1D2hy1e8Sel7xdOhxiwS4QBkm1BIJnVDNuLJ/6xz//NUxEgWmVq9topQqlwHEjyITY/Sp9x5iVzZY4CrgrUMox6yJFTfgfcyLBBbzN/DHyCBbp7vfKQR++U8CkASwymzgqrVTVvh9YyJtHZgJUNmNrBT5JVCGMZDGcK/+idDCBrwkzBb/sKgisJESlCnJt8DPdvJDFsH//NUxFgWSZq+XgPGGk6qDBMTdmly0D/2gkCBcqma0FwjZOo4zxb/9RRpvs3uZ7DWjckaHucYefnxf9mtVZOX4a/swwpmW5kX9XIMjZQ1/v/5f6fChcTluvQ55zpp4hA4znTzADEIBhQc9B+2+6oc4jBzuN+Qo9GE//NUxGkXkoaiVnmGroQhXDJH3a7BDjR2Hcf3ZxxvVquGbnjUSJefGr6ceQW7zuNVP6p57zMSyUtRLu8a6IdIh1QNPUtyBxkSkSQGPeS2LcIg6WBqS7QaETzqj2HcjYEEPx1Vzdul1F2XmJSs9Nav4CayzCLLGXGb//NUxHUWqTZYTVgwAD4XxDnCHIstR0WeO8WMAc4FkAWMBaa2RssnzzoAYUhsgNQhsY1/pEEaTBOMH/D52FJCMSf1UV5gaGiaZwoIiA4coIIFwgVf8ijJuhMzcXGLnEAB5EuE+GIs8P4HpV/o1TeMmpk3+HxhccBB//NUxIUpuyIgBZiYAAdrk4cTIELgPEpV//t/ofmqnsXzc3LB00oV1gr//+QUCVQamg/mDcTAYk52MglyMKMdmd/GXo+Y2Z/H1Pv0hbzTGfiEn37PAazTYjoZXkzhveNQKSKhvUcd/pTmmdaoY3ag3jTyMhh0MjAM//NUxEkoqr5cFcV4AQEMG6P8AcD9FmAWAYg7wb4/1Al2Au5Y3yILwpKqFCwVY5AK4SsBcAAB4HITROk7jIYoGFnvSA8cH7PeBhOKx02KiIrIlIGryRM7pf3vjUOPvFNPCK/Ujv14fQBbbHJI0Q4B/xdRFgmOZBou//NUxBEa6p6uXivPS6u2LISxquhmiqLW3jHxuiVUROIYPsiyMHClGuPiNT/3hQ4jgc7mXc/3Z5pjq/8wIAWlxoFAQElygkGsc9dzvqjnGFEun/XNd1MnOikzqO9nPa0f6+TSrCLtT9IMyqq5WG2YAvA//e9WAysk//NUxBAaEZ6zHtPOnOu5DAz5UoVEgouno6tOaBbCwPnrxWU1I8zjXp73ntHvvGKazfWb3Y37tSIQwGgsnGhiiF6jhYDrd+8f80bo4jhOMNb/1nHFEeSJgy1XwddDvzP2Tf1aUIuqC+tkhlhgMW4H/86oEYsnpunu//NUxBIYsOqrFuaSTBiE4iRIBgUGEzBTjVpRIPTfeqrPqw3qBYbRz+a9A6KpMKiougpIugFB0/H5frrLNoygHAYbrn1SAKgwCekFYRSIjYlX/cCrPqeW4lU9H/7lPiCboC7AP/+Uw4M2Janz6siBlQlVDljjHUqV//NUxBoXoZKdjsJG8i+jxyruC3Ynr5yFTL8hECf/8oCsn2pBYbbhUlg0ZRzy4Sy31NCCQOAAS2SyFMrdfKCQFAFkP36XV2TQ13/7M+acfWw2upAzWQIwMe45YtyIclXWbkzMwWFDUuyxQ42IYnjwxNwEaAWgLw8M//NUxCYXgUaVpsvMmtvmC63n+Cwpxwr/Ksj/Z/8olCkZT+qBi4f1WzFmARI0zKgweLAqxFpQ0BAE2r//gVrv/6F1OcZrFCOnsT13YCrMrRlKv6hvrHyQ4JGuDrzMIsAnhvOpk2XzAK2Nr/SC8fOkKZf+8kkAc/3L//NUxDMXWYq6VgPWHpz+EiTfL/dSpyErVtnER3M/3MPa5M4EyAV+oUFGvIqe5tP//2jW3pe+VTUQM1pRcgHMqUZEEx6O7Tyq08IcIr2GsN86qtDOVhuENnAbrEg76xPJLWopCOAf0J2sjBFvolr9CqvTWp3RUYhc//NUxEAWST6ZrgZiGvGWDkNRAJqP+UIqB8mIXWIoa13/8UoxUneqCAENaOZIByGArAw8q39LMdZgXxUJLpuXzeCxUuXXWJOPPGEJsCRjlPbuNYpafPCmDAKTprczHsOV/MEfoLpbuzIoqqOHzM3vyJ5wo/548HAU//NUxFEXYUKaTi5aPgMSOE0ZFH//0qqC2PoEAUoA0AD//VVwiJkHtUvGsz1wlKGlnHh2NSmXPo36h7MKJxILsKxsnjbLZAmPjColPCg69gmaRSnElWaj98SzXPux9UlhXLaP5FfyWEZ4o0C0EFP9JI6Ao4GwzA0R//NUxF4XOZp+LspHCID804A6jo3AMchJjWMpXBDAbxYr98Ss8ml0w9eJOyqd2k06zQsSNURquyzuNbvf+QqrFOyemct0SlkR8c4a0olTYuo+zYWKDFi/yy//z/5ZCrvm8hEggAgh0m+KNkhUKkA/8BTq4Q1onZ5n//NUxGwXGj6BdpvGXWKZAv76DFHnVdZbWk1lX1RAYVZMz3nq9/UkpH5RyJYokLnqJjtdmNp0l9wvo/2ZtZxJiVSi/0+2jMq/dEOcSEB9DRwsO/8q2RMkhRAyOgDAq2J7gD/37W2WnCYBxJPbpKRPQFERV4HhsTxe//NUxHoW8jqJdnjFLgWY7c9H4HYHKwYGyWOiI8Qo0KBlW+3VYMKvrrZqrQobf8VtS/Ms6d6j7+wt1FMZzvC//+Hn2bI3mQCXBr/GwjQAwD+agAf+Uhf5K0hYjTySyOrWdUyvcSdprJkAINAKLhgW4cndNgspqqGi//NUxIkXQhqGPspG5REqve6zGaXAkLIbyRC1i/EIk9/+/joDFt/7gAAUEQyAAQ6NdlOx7EBMmIAgn/FhPBI4ahAA6AqOB+9ZzCywLrQkyCXQ9Do6OPMfDrzDabC22AyjISdAZWR+JqSkAEAUoOPVPhvn1q3lL+Nu//NUxJcXsZ6GNtLFCJ9ahp8xt/NniHuPxdoBAyJv13wXz+c1x/JJQTYR9Lb2nNMSVmwgJCcuZejZqObc///7aajv607LI2ACxA1///vhUetQSCIBe4J10AwBjAaMeGRqAcTG69JRWKoCQJRwZsChqdjLhPo15krt//NUxKMgWgZ8ftPS0BPPPOXHCd2xlUdUM9t1g5JiNDQmWSSJwBwKF3CoMyM6xOtLs/8q01ea+ymNsXVXKhFUD9J0+paee+urXWYs/WXTrlHSWw8ehLnv//+dCVSjQVhVICwHQPWVPCw4CiNM9UGJHIxq5QDgg5Kh//NUxIwc8Zp1VlbYMNEppktIEIzVwqMqAg7A1KNySLQyn8Hpxl+4ZAhj+SiEv2cs5a0XcmspBs8R/4u255ZVwCPIvwR/5mDv//jjx8g/3cEXM/gEcag/VfsNq3m9IG6PLtdyYZIY/OfeabMys5RROSCoHTvTXafR//NUxIMXeaJkBB4MD1Vw0N1BHLmJu8+hdRrCR8EvUgEjSGC3Wnu+zFCks3ATP4MXI8alDUIW4kvGJ0P6GuaoJfGSmvHWql46Jy2JYhj+O54bFe75MPiUclpmbLIkI8TLy8mLJyPWIalaUvPXRCKbDFT4vDWHg3Uk//NUxJArQnpkzNMHcHMYWKPO3y9ZllilVaM1UNWWxWCgmseRMznieoxtRAOVkcbbdwH/r/gEqksd3jnitk0LytMWVHv0iojGCbB5nXjjvusFnzAB1VpJK8DcAiiL2pIyIu8GLFYEphmGWHKZF8kcWGu7DMVvp+Z///NUxE4lwwamXspFp6y/bry3uu1Yjqzq5ZqzLNLOD6TMaDYyqHAmgq114QKLguPkLBTMZg+GT/3al+hrKRL2TWv8tf///nLPOpLECA1QpmAJ1NcQTiOgMpYQC7R/7hXljKwYTbexYzzgAYkLOuOk9NWGxtcus6rx//NUxCIeOuqVntYKmgHRjUtYbxX2DRvLh+X1EMYF/f/Uf1itrnMWBstqX+E2+E29AsVZmQTBUJSybsaYxnWRJrb29xtkTSQTdWdWQz7rOX////KdWcqHMZWONccEwZ2///kF0fACW5mU4OB+t6kqqSMkn//rswCw//NUxBQb+v6pvsCNd+Tb5qfKoRIVvDuOaS8ax5uYSdMAovr63tiFpUeOsOPFlP47w9Wmi/9U+wr4J0MWoRCxBAjkRisGcg4EQgCAPf/5pasyXKxuv//////9T6749c2yJduJNRJpfJYUIADozEA//yiLbmpLuNP2//NUxA8XwZ6FdtMQkuGemBUHDMPmnMCVEAKEydYxDEPQGT49YMwRASeR2zDIAMtpKqOE8xMbd+tf8N/+uqrJNKvDNZKKl/5LFC2UerO5V4SBo9UHW////pFhE8sSclg0wyqzUfbsBEU4zkTdjkOtFGigw4cQvXra//NUxBsXoWpcHtvGsG1rLgaihVK8cRMALD0fQsqs4E+XMyZlpnUCMVuWLwomccUindcq84kLO3/OidnVqxzBzAQkDINhkFQF9///+///7HaqBbkkAAw2sg5LzjdiUS1ItMOR6lkTZQtSJz80ZwMMQz+IrR7aZOkg//NUxCcY0aaUvgYSFs9zkj3o3sJk6NAgxHJjJ0jq/BAgQCgfIDo+KConIGFwHA2sqCYn8yAMKitGAcN7120BcNvE4Jh//k5BZ+p222gDn/li/wm021BSv6zE1JzJAb6/YUPAnR0JyveNDCzJLncp+1kobA1qn+nl//NUxC4i4b6MHsvZMaUDy3OIIM8D0jpO1kHAx0+qqcg68xP9HYBqCWw8c10NwvCfV5pHkPwWQ/CAk6IW+UIs5IlAT9DFWebYQsnZyv1eepXgfXjAUJxiSHmWn27pEZ+EdPJ48HYwbByF7aoMmWgD0ANYXZNVEJOC//NUxA0aSa6cHm4Sfa0i5dmHoI5R6exuPoWcT6zzwhhhjrd5yJt4ptIv46bB1I0vaV92dzE9v8Ld74z06GlfbZGRepJagXTeyvCoCmBQr1GJuvNY3lB4eeK3so1nqAa7qyV/taHxy/rNVQaYJSNOAP//zVlCp28h//NUxA4Xqkq6FsJEt1uSNBWvIZzddxw6rpQKDZmrgQJ5/yMSrbBhGSs5MgOwNRobFT/CCkM6zsn/ZKIxTOcUQ8t21ZSuzEGHJoz/Z7E73REeZttlBzhmhpAh+2zv4t6CUZqfgf77eRoimBOCvgLyshPCYEkElU0q//NUxBoXEVq1lnsGkk5Mq1oknKKc1h7ttVM9YxN0gsQ9vchDp0LFX//UNVJmMgoUgiJRxsYDUyEgMoAsXc9oaHv+VOtwVZR+v5m0XMHiBGogB0ADWYxGDoYIftxTGVNAVXslYahyMcB14hLaR3oJkE9jTS4wK03K//NUxCgWYWJwNg5MGXampknIotRoBUk5STycSPCW2Wp8bXn/tVzJrEqkoKuTkot8UWT5QUFhfCfiL5jLF/vKGksKWAD/tgtiMiIsQsFo3wxHxS05BhIY7/zt5Fj0ngszChbIxwoagjsj+9osfPpSuZJr4fyKwfjY//NUxDkiopqIXnsHjnQnzcVCvXllbYKdPb++wspSlk5PO1dX6TrG63l3DhBJhXP1cBYJaQ+PFhgek9IsUCQVxKJovA4V41qWOUMqH6k/YJluM4lhF4cMJOxi+vLN4IoMP/48FyLkwlhI0JD+qsMDIQgj8HcLbIHK//NUxBkdWcZ8CtYSvQz9aqz8IHPfx/pH3cGtv37Mkk+tthcfe6ta19Z44Hx+UuBA1yTkrQ6cNOiyE1nW58tVsgTfwCw+KyrpcyEW4yvBSBEDpKKnHZQFD4esucoV7WJFS+DAmTgK22bh9QoQJpCxQNocMcZQvgnD//NUxA4WkZamLgYaHmuQEVNvLzSW4e7eTwsM3+271MdR2IbrDuhjOYaxnbOpcfWxdEjrCoLyI2sq1DUUNITvlfUvr61zIUALDldAIxy////21hcq8eJGigZVFkIrdaP4cD/+4QR5/SAA/mehi6XOz/bY00HttJ6K//NUxB4XcfbGVsKG+ueft9RNzA14HQpXQLkPtAuG1bi7lS/Ffo3HvOLakCM4xL7jtJqslvZGk8n/h6ksDq4I1s///+ssXWGiwEEpla02AqIgE/gJtBNf+oooqHKavCTbOVRYr22sHgYtf3Xbk9vaFkTq95BdW4Nz//NUxCsXYVqxtgYQHnyH9FqpYlKcPGQgPQiWyC/cY3sKrBAlNiKOv67hIge9xVbGmUf9bV7g5XX1+28YKETpdQIBAFAH/8y4vPghH6Hazou2rS73ofGsAQlpgCRazyqe7LJ7M8u360hdtaz04uen1py5AdiTFZCC//NUxDgWeZKJdMMKvWA0XScuXLr1q7apVJrstCUfL3KEhYOlL/yh1+RRWKX+TAzHUdZywpaz1ILBY642eI9nTYchC5fphUNCOzhGSURKJ0ZyfXWyy4ZXyVrlmrrc1ntpGY8STEJh2uVQImgJK4tWwLrT2sGWUFfU//NUxEkWqU48AMMMuUGAwqpioKaSKYwv+Xgy3DnX1UPz9PlS0KLYBPDLYDHKoYts4ygk2XmJH8yfUWQUAcFjNYga9y6aVGoZEf8VY5LSaCl0zq/Y/ov67f6+9Ifs/df3Y1WBwEa/z940zucEbiVPw0BP0eS+bZkI//NUxFkQkQIgohhHCnn+ijQHouo2tpmzikFXwFjavvOrM4kis7HJM8YIkjI3sTSoQ5phpJHAkLpqRlknfirP8uTuo3LV1um2eKCWbmChe3859Mk4PDuyEA9W5aKDvxXqEHo+////9frb+tUd/7/tMzMzM4y+4vL0//NUxIEc0aosrH4ZZEYk+KLmKjWVYRDfqJS/101nuWVOz2Pt29OHkhL0GiiyEJqPSA9N0a+HQiNoDREsIKBHB2+ortW7nG2fu0vgtSxdmCgRcQxyQGGLOztKLjJI++uJoPLiEQE69GZSEnJP//GE3YVKFpodLPpF//NUxHgaOa5Y+GZZZWRlDuIyA6O40/GvXInrtwTvI1NnI9ZbLSUe3ROxYT0X04mWqNacdqWMFSjAVCElHIv31ubZOIpVBydErfu//+7/+j/+n//poAAclnZ8bYgoCR/GgYUFExqQUYMzHV9gzKR0vVdjX+Fo0JCQ//NUxHoVgZpADkvRYA2UFPl+/KTXYBcd+CoYEQ7/+d1B3g1yP/I8l+V3ZLld2/68jVllhl3MjVgoYEDR0ssKeLypo0trzf2d//////uUacBllHxcOzvF5snGlFFw7PRpRR8Xjs7FOGXesVFsWF2RCKiweqF//1Mx//NUxI8R6Uot5hmHYFFG4sK//+Ki3F/61QBQKBAAAAABgKBQABgOwx4ard6i8Bw2N0IAysmn3QYDTlwMWNAUL/QaGIA9wZsDMEv6acDFAA9whCsOD9NN003GMD4BAAPuOYLg+zJ33gFCw1WVg+ANWCPBb7Nt9C7c//NUxLIUkZV4AUMwAIYVBH5eLgZbFLuZ73e7/dTOpn5fPitBZBEBwHTc8X00f//69Pf8vm5OMZmiCKBgy1IOh+zbe//tt//oGiQGMPe5tY8gITJMLwvacUHguQvUOgoaCCkYWgycpBuYBAchoZmoiY9gOayMGa4j//NUxMooI+4GX5SgA8qxswVIdw2GDECWB/lebvzmUI7hrDuvSiSg+zT2GGbhYjEB4DQSxOW2+ca3eiM3bg9YRslFR1JzuN+Yy5SVY5XjkJzgmednPWeF7HsUkkCPnh1/GAJjl41oayYhb1c1r7n6fCVybncu82mI//NUxJQr2k5IAZ3YAKw//OZ8t8/v73v///t6ufzv///9afnV/R///QoA6AggH5TUPFRADhB1GcAAfNVTDoBhHFlU8aLvGmERaRjYXCDQ0A0gQL6M2LAiDlgwsxDDIlJIwZBNEQlGJPvqRGJXtTgzLtGLpgjR4kN///NUxE8iWf5sV9t4ACxJo7+V7aJFiPYUStMV35dSMd3bXhks/8aJVWRGqTOP9w2PeNfP//////3V52u0/jwo5kPlP///6E3VICxgP5lShcYM1LR4DUqQDNNNOoTNQdhzCSUgNRGAiAkzZWWq3AgHSvlamRcYwkaI//NUxDAhyu5wrtpLMACUJkaJxgIEWZSDvPizJusWqgOMkCesKqtwr7O9uthPZ1kqlbBeJyhQ2oHCjaR9Cbkk10lZtLycipEDDKk3X+ymZndhMhqom6//////oSi6XUlxhCpZdSqBCOMp2SXfgZ+BML1LzR0Tg/TF//NUxBMY2Y6yXlMGPtEkQkdiUuEpd7MTTLstLl1lz0+ytGrYU16msDAgJjVYw7X1I/sDOAlk9UTr1VZm/okCYIiweAw58rEQ54bBVo6dhGxUEzh9D6m1kUyySoKy1RUsuh1YYCTn5iPKL2uNgLbPHFJXGI212kj0//NUxBoWuZY4CVlAAP8uztqlxhkJRwOiIIYQiEPoq1xgNhppSqKmq1itT6ozNMpNNFqrbWqrkvDM16xEitRayHJ2VLNW7kZ0SuBr6egi/82l3Y7/q7CAFvQcv/gSHCbSrnwv4+BeAQkeITd+DvJdx6AngjycSX0S//NUxCohcxYwAZhoAPrOEoJIHKAl5JDAfjnHGS5cHASgJ+CFl4G2C1k3+bpqTMzcoImp4KmJkVJ/9A0UzoNMC0kyXQdBnMv/zRA3TfppuXGLRhzGtzAwY6O///2//5vNNOgXy7v///5S//7Wa2HHgZx4PUdd2zFE//NUxA8aCoZwAcZAAEgHYsNcXYeJirS6zzxpUh2C8P7ECjCxU6B1WRSC4uKclK//+ku6U7///83cS983Ff///FFnlsHg8YKAsEMPxcOw/ESRe+/SJe5hYqoThBovLiB2/6trCkpIVSEYMA4PP/SXxkCjCweDKS2v//NUxBEXSiaNlEBLZPpdLSrvJTi6nouBU8PQng+T4rl3IwrYn/yIaIKOJWVv+jFUhHXX/9ksAoDCwwXOcQYaFjS1NDwgAp0PgIkKpLgP/3SwEJja0sYBLwiqn8b/1ONpuj/7FEtgQPzg+ZOhmcABI/QixABQa1fM//NUxB4X0Ta6PuMGTjad9YE2zEE6qZnp1tEQnOnEFOLKrDrL7SEBSTOIIAARGh8VCa/+3+p6VgqyeEohGiIkWU9LyENHf/9zEgqGr4K6qhsBZgLAHKxMgc2ZimZq8CQ1qZf+4Fg3DTlNdh2nUPWNb5+7rcwRYlKl//NUxCkWYVqOLJcSNBA1BAXwLhOJQ1K1wEJo0RkoJlYZtQYrffXnDUnIXTtBFowbt0Fomja33Dw4fgN//or1NOIxpzfAbJlwJEBeDuRxlahAOjk0VQiCpl6uKT3oXPYTW/u9a77AKBShhigKCmqySt1QW61KUrVY//NUxDoX0fKxvosKWkg6K5nlL6GiRzKVDG+UrdlzKHSiIatTMNA0px2d/Ut0SulcFYVqJqtXj0AkgQMOvc/cQQgeqWNyAoCCBs58kFgaQuNGGVhgdD0NbweJHF/aC9WgBnLu2Mptrbgu7OZQ2tNiUWl31rIUlrfN//NUxEUW+Q5QEObMX/jtbbrUf2O1m1lfvnagFErbsXvf+V+pGROSf/62MzJi1OV7aCBrFnqaQ4bhkEBWezzp1CqvwyEMf/U6QAQgxGWAwTtyAQGCNZheKPco5DQVp1n4Lgdoh6HC2C4Iy8ejAyMbmwKiGhjIpDor//NUxFQXgaKYWMJen3P8uc9nkF/cPfr/3qhGGJMNoaX0pixMBV19524z4eDjSfcq7sxU37VmPzXtazLNb1ZTcxCjSKIcazBe0WwjZ5sFmYfABQp/qCXck+rbqb7E+ynW4oGV20PEhY5Gao10yzpRJhjCjggbSphn//NUxGEYeZ6IANPM2XYMSfHrgAHrFU3IBvOg7xEvlQOkWxfUZmYyktQ7CVbUSBLNmabe3mBKo6aTA5LDlstgGc5FVWG/V7LX0ohh1N2JX5oxoKKRnvupPpQvkEoJjf0MzG+b/a0lb4YKG62BV+A+ceQkgvhwS6N8//NUxGoWQdq5lmvNZmqAMqBXZMxCkortTFZPr3EkV8C8M/yVf2TG2hApb/zkFOrgA7qrsbZJWo5bCmFOVeqbUc1SslS/47lhEV/oaKICzXE45Od3UKH675pmDFStzfvwP8dcGOTxI1wOVAqNQGXhO0pG3VG29Yar//NUxHwXQdq6VnmFAnjm9eJ0sqolsmDPfjeVZysNAqs1VZ5FR1Q4qJiiiwFsLMbtSjqro70OX/jjKVG/qzRN1qf/uLVulkA0eI2AN3JtuBhUEeQErhR+AuAmQECxBp0ommvQbG5bjZrX/yq7SVvfXp2tvz8tv1rN//NUxIoW6da6VnjLCnvy2YdGRk9bUJIIyokqU4ETwnIROe8kuJVBKPcnNo99xv/jk3x/hX/hOluDsbFaz2iVAAgIDEgp/K/+SCENYf2dHooer9fLGodwRbhLiWFg7R6kid80J5LjeOEcpIj1MPkiHPC5mCZiOEKi//NUxJkX0WZUBVhgAziKRj+PNUwNI7Ryj8oyf/qYcjOgdLqK0UTJIx/6kC41DNkV1F6oypJf/zUlxg1M/2SeoyRrSRNa2RV//63UgyakEi4gX03QLidtjJFSV0VUf////NC+8Pze54gACBAoCAOVIACRiD8/qYw///NUxKQlA+oYF49oAUjV44z50gkCxGcISmGLAqWBxbO37bg6a9kj4ZhqndN7zQMHA1fCRrsuS3cyUzIKOKw+GA4uFNcMpoxC3jYs7ppMHTwP9iz665/P/z92mLONGoYsq83QUkxOWMMaff/fpqee1q3TSGURiWVM//NUxHsr2lJZt5jIAL8/5/7txj//L/1CFfYf/4W6dwkHLtSB+9////9HBQBtp3v//7/6VoLGac1/fw5r31///8OKW/T+RyVvAD/2xYAIB3VwdIHGpwIZdGqohox6acXcxjq+5R9ymrXLONeV07M5bM2bE3Z809IU//NUxDYaqe6mP9tAAswuHJRJsytHUaSOVYH82mQHA4FYfkKLjyDsehEm1pEGIZ/LvfVXVT/UHQzKMFiSiyvJZGp9BgqkjKlsu4H//wANFRJamxCPj1+NMlIosiP38nrEhz+GoNTow1YelTqk/c07NjLkExS//5yq//NUxDYjoxauXsJFpnPz7SZ9/6TDm8nxh+/XzgF+7958nmLiPN7cxQoPGw+bryw8sFDA8OYmG5isFxEOvi5GZTILk72SVG98Kw7EreSzHT/u23///6SKpzQaIRkEwAWocJVXZQZFlF5AmpaB9YyOYGjQ5UoX0NU///NUxBIXwYqdl08wAn1jvOC9pEiyMXpVhm/kjn/Oyvzq/7V8OJEl/Wf+pip9cl5kjTq0FUdT2daO4zVM56olS0iUBSxZ82gjnjz88WPJkv98rdFgZEoCVHPoHqIs1cwb+mr/bNgSwPTE1Ja4LiNqh0ZWKCpctZm2//NUxB4fQlpc8ZloAG0MCMoD2I5k4nYyz2tRogx4LAcY9wHOo4ZnCEkgaIoAUMzF4ewcwknWus30EEBgxzD0G4FsIyo9V/U24NgepDHMCsDAANz//8E4EoJMtYOefQEr////UxLl83T///3J0DAoGg0WZtWQ2m2A//NUxAwaqeq2X49YAAALmjIHxz/bCwSkHUBGGVRp84xliNKl50HA6DwuHDiTQ/QXOlhpbWvQQNEk+VTyiZw01lB/M3Ux7zXYXvXY6mtPHXGprvfL75pxyuj60xEPiLm3bu7rm/43oFH9/qC6U4EACkSQW4AH8F6J//NUxAwXicq2/89oAcroQ4gxYlwLSy1gsoWLNv4CFuOc5GSjjE3OB+IOoQA3eYjHNHWdEIXWSSH4lWrOl59Ze87/1K1GJss4mbpNoItqk9JM1cwnTCkeSnlkIziluevVBiKMN0Af/6KgV+S1hyeRKJotr7rGDidx//NUxBgWMZ6mDsMG7qv2hSk+py6tqeO1hgDpre/k5VTKEk8cu+PRm/MoWzN24v6JP9v/65ihiC4gxcsWIqRTkOEuIBYBBlHFrED7SvB5BrZGAVpgB4TwowBI2JDKg90/ykUCRSkcQuTLgyFGQPRqFmkRECRr9PY5//NUxCoXQVaiNoYSMmrnk0ofVUtZF/4/KRbkZbsYbl5UcnFmpYmpiIUOlnlohDoNFgq4klUpLDn/gr9hwUIF6gwBJBqWCWHNIRFAXF32Rik6siNx5JdNkpOMo9Jazo6FSQgpWRmFkaEBh2U2f0XuytYrMULa+tG///NUxDgVoqqJRoLEOP/////8II3f0JqdFA3KLQ7sd4QRD5CfSt99VmoMYfX9wYgGnHEqnWmiddaOzZgWXZjRUy3PwWnc8uMbuPrdQwNngs42FSXIx3FZJRrP9MyFOOFahjMpSzG69Hu/3//7X1KYz/SpS9KVBXIC//NUxEwXCqpwAFpEuBRUMLGrF/+vbIiMERG5rQ6qC/8sU4k/yi4FFBWjxW4GylFO8HIMKLdUl0eFci4q8a7VQuD5lsMYlHMR4sUyfpKVwIBDqMEK3/U6Ea5CmWb/+iKz3Ox0e9f//WiglYzsocJcrb2T///9VWVj//NUxFoXw15plCoEfSMIYosJJYqZO2GIGhaRgs5EYTJptz6KPukzpJtBiCVo0c5ZkkBeS5OFzbpoEDCe+6xR21n////piBG2mgcoox+Jw/EH+caFgqCYrt/gAocQJwqOFzf//LpJKAJwJQiFN5S60jYAB/yeHSLe//NUxGYV+Wpw5AGSPELFfFiJUBgKVdMIueCxCQnQGoRrOpjQdJJDJMVsqhJzk15EpO6UyMjCw4TAibDJ8RkFuwxlL/9v/XPaDKCrCo3Pv+74ISwxhnIzvn0qCHRX1cjjcoAH/7amX1ZyAfOYNPQELO7Qs+DCw3Ma//NUxHkWia6e/npG7VYzGAUdMzWy8iLGAQ8FQkDB71S2AkGl8mn3jPCQwtWPAcSG5xcWNBIHEfZFNvoQp/K+iBjpINtY7rQH1wL7UUVmoJgrTADQTDqrOIECB8XvXBNkKXLIG3mLy6A1XdcMBTzbgHIlvsmrNjYU//NUxIkXaTrW/tsG6n21OYrEW7IvDHe5t3jvrbZqoskMQKHbXd3x9z/9yr8ZZb2kEpOoFwAH178IZNiljbRpRq7wBrUAtDZofwLr8AHoqvcngLZ3RcgSUKeiIGM5fLFX8wlXKje/gdJAgaU75DsI2/sb3/3MfMhN//NUxJYWYa6yFoPMcqy315nodu8a2/GKo+EnllSxOsPBAIkFCgFA/eseGUu5JetFlEaYAf+7iN9jswokPSsw8vBOmd09afT9WMVKxYNFncYe52PW5slvbgu+QmJthDAGS3HrFlleojdQSfHxf/w6Uc+uBjFK/I3w//NUxKcXIa6+NovMcqhicYgENSnSKvDW0GvFRCt6CyLqlYUOAFMAP9N6Fb1OFrcqDvEytfAIcdLtlV4GijcZUiqfixs9/+xqP+M7vJuP9msnKNFQcehM2dHsuVTi1QElBVvvrMYtEnKZ232R5nXV//zKaWphyoRn//NUxLUXkZ6tlsIHDscY9QWmBrcB/5lVry0MQUATW4noBBiWKMYEycBCJWKTZyCSKS8FmqLZVpeVzJT4SBbHLy4QRWXNEJFgVKGYIFDfmSmfoZEJA63m3PlgL+JyKg+aBBLwMdFZ1//yBEhVIC/+RpQB/z6jJwMR//NUxMEV+nKldnmE8x070AqOLZ3qFxUbqBOzPdvpXFsIDoWaP5YlOTZYox6naahLv+miMhiRjitWSHMTSSYHoTHitKqr9a1TGGdAqs1TKhvL//3SyGhQw4tATIKBDolVRQH7gq7FyqEIhX2XicPw1k3ULuA6aFuZ//NUxNQXCZqllsJGcgfMDBqSsYvimm60pxhS2bGMln+Uak102ctZuPpZpUs5oFWKhrpHOJIRixi+k5VKuezMTE5IawvGaFuve6vWlrVg0tGfMwGS5P2KDsSGxUGRwKAq9UxBTUUzLjEwMFVVVVVVVYJL//8iiXJ6//NUxOIXklaVlnoE+gsSlKI8VEbqUQqCxOUJSE+HhCEPkL8n4sw+LEwiF8IUYUISRMDEoZiU7xF//Xsnv/qHNPREQPFTqS2S6/v3ysr4aQoRyZWWRyZYNcmscmWx0MmChgToasrWoatYfmsqGrSo5GoYKDRyZWUF//NUxO4a4apQJMpeuByZZS8mscmWx0MmChgToasrA6hq1h+ayoatLHI1DBQaOTKygo5MspeTWOTLZUMmChgToasrA6hq1h+ayoatLHI1DBQaORqygo5MspeTWOTLZUMmCxVMQU1FMy4xMDBVVVVVVVVVVVVVVVVV//NUxN4ScV48FnhGvFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NUxP8fg/GcABhGgVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";var Lu=matchMedia("(prefers-reduced-motion: reduce)"),hs=(i,e,t)=>Math.min(t,Math.max(e,i));var Hd=(i,e,t)=>Math.max(e,Math.min(t,i)),Tv={waiting:["\u6B21\u306E\u96FB\u8ECA\u3001\u5F85\u3066\u3070\u3088\u304B\u3063\u305F\u3002","\u3044\u307E\u76EE\u304C\u5408\u3063\u305F\u3051\u3069\u3001\u5225\u306B\u77E5\u308A\u5408\u3044\u3058\u3083\u306A\u3044\u3067\u3059\u3002","\u3064\u308A\u9769\u3001\u7A7A\u3044\u3066\u307E\u3059\uFF1F","\u62BC\u3057\u305F\u306E\u3001\u79C1\u3058\u3083\u306A\u3044\u3067\u3059\u3002","\u3042\u3001\u3053\u3053\u7ACB\u3064\u3068\u3053\u306A\u3093\u3067\u3059\u306D\u3002"],packed:["\u305D\u308C\u79C1\u306E\u30AB\u30D0\u30F3\u3067\u3059\u3002","\u8DB3\u3001\u3069\u306A\u305F\u306E\u3067\u3059\u304B\u3002","\u53F3\u306B\u884C\u304D\u305F\u3044\u3093\u3067\u3059\u3051\u3069\u3001\u53F3\u3063\u3066\u3069\u3063\u3061\u3067\u3059\u304B\u3002","\u3044\u307E\u547C\u5438\u3001\u4EA4\u4EE3\u5236\u3067\u3059\u304B\uFF1F","\u8AB0\u304B\u3001\u79C1\u306E\u8155\u3092\u8FD4\u3057\u3066\u304F\u3060\u3055\u3044\u3002","\u540A\u308A\u9769\u306E\u65B9\u304B\u3089\u6765\u3066\u304F\u308C\u306A\u3044\u304B\u306A\u3002","\u80CC\u4E2D\u3067\u8FD4\u4FE1\u3057\u307E\u3057\u305F\u3002"],piled:["\u7ACB\u3063\u3066\u308B\u3064\u3082\u308A\u306A\u3093\u3067\u3059\u3051\u3069\u306D\u3002","\u3053\u306E\u59FF\u52E2\u3067\u4E57\u308A\u63DB\u3048\u3067\u304D\u307E\u3059\uFF1F","\u6D6E\u3044\u3066\u308B\u306E\u306B\u3001\u7D50\u69CB\u304E\u3085\u3046\u304E\u3085\u3046\u3002","\u3059\u3044\u307E\u305B\u3093\u3001\u6A2A\u5411\u304D\u3067\u5931\u793C\u3057\u307E\u3059\u3002","\u3053\u306E\u8FBA\u3001\u3082\u3046\u4E8C\u968E\u3067\u3059\u3088\u3002","\u79C1\u3001\u3055\u3063\u304D\u307E\u3067\u5E8A\u306B\u3044\u305F\u3093\u3067\u3059\u3002","\u9774\u3060\u3051\u5148\u306B\u964D\u308A\u307E\u3059\u3002"],god:["\u624B\u305D\u306E\u3082\u306E\u304C\u6765\u305F\u3002","\u982D\u306E\u4E0A\u306B\u3001\u624B\u306E\u3072\u3089\u304C\u6765\u305F\u3002","\u3053\u306E\u624B\u3001\u3069\u3053\u306E\u9244\u9053\u4F1A\u793E\uFF1F"],roof:["\u5C4B\u6839\u3001\u5148\u306B\u964D\u308A\u305F\u3002","\u6025\u306B\u7A7A\u304C\u8FD1\u3044\u306A\u3002","\u3053\u308C\u306F\u6307\u5B9A\u5E2D\u3067\u3059\u304B\u3002"],complaint:["\u3082\u3046\u8A70\u3081\u3089\u308C\u306A\u3044\u3088\uFF01","\u3053\u308C\u4EE5\u4E0A\u306F\u7121\u7406\u3067\u3059\uFF01","\u8DB3\u306E\u7F6E\u304D\u5834\u3082\u306A\u3044\u3093\u3067\u3059\u3051\u3069\uFF01","\u3053\u3063\u3061\u304C\u805E\u304D\u305F\u3044\u3067\u3059\u3088\uFF01","\u5965\u3082\u4EBA\u3067\u57CB\u307E\u3063\u3066\u307E\u3059\uFF01"],movingIn:["\u3061\u3087\u3063\u3068\u3060\u3051\u306A\u3089\u2026","\u306F\u3044\u3001\u534A\u6B69\u3060\u3051\u3002","\u5965\u3082\u8A70\u307E\u3063\u3066\u307E\u3059\u3088\u3002"],blast:["\u8A00\u308F\u3093\u3053\u3063\u3061\u3083\u306A\u3044\u3002","\u7D42\u70B9\u3001\u7A7A\u3067\u3059\u304B\u3002","\u5C4B\u6839\u3060\u3051\u3058\u3083\u306A\u304B\u3063\u305F\u3002","\u6B21\u306E\u96FB\u8ECA\u306B\u3059\u308C\u3070\u3088\u304B\u3063\u305F\u3002","\u3042\u3001\u5B9A\u671F\u304C\u98DB\u3093\u3067\u3063\u305F\u3002","\u6B21\u306F\u3001\u6708\u9762\u3067\u3059\u3002","\u3053\u308C\u3001\u4E57\u308A\u63DB\u3048\u3067\u5408\u3063\u3066\u307E\u3059\uFF1F","\u3053\u306E\u5B9A\u671F\u3001\u5B87\u5B99\u307E\u3067\u4F7F\u3048\u307E\u3059\uFF1F"]};function Wd(i,e,t){let n=new Map,s=[],r=3,o=0,a=0;function c(m){let p=Tv[m],A=n.get(m)??0;return n.set(m,A+1),p[A%p.length]}function l(m){s[m].node.remove(),s.splice(m,1)}function u(){for(;s.length;)l(s.length-1)}function h(m,p,A={}){if(!A.force&&p<o)return;let x=new Set(s.map(v=>v.actor)),M=a%2,P=t.speaker(m,a++,x);if(!P)return;s.length>=r&&l(0);let C=document.createElement("span");C.className="passenger-line",C.hidden=!!A.delay,C.dataset.kind=m,C.textContent=A.text??c(m),C.style.setProperty("--slant",M?".9deg":"-1.4deg"),i.append(C);let w=[0,1,2].find(v=>s.every(D=>D.slot!==v)),L=m==="blast"||m==="complaint"||m==="movingIn",y=[.23,.69,.48][w];s.push({actor:P,node:C,kind:m,slot:w,born:p+(A.delay??0),lane:L?y:M?.73:.27,ttl:m==="blast"?1950:2300}),o=p+(m==="blast"?3100:m==="piled"?1020:1360)}function f(m,p,A){let x=A?"god":p>=430?"piled":p>=205?"packed":"waiting";h(x,m)}function d(m){u();for(let p of[0,230,485])h("blast",m,{force:!0,delay:p})}function g(m,p){u();let A=p?"complaint":"movingIn";h(A,m,{force:!0,delay:1050,text:"\u30C1\u30E5\u30A6\u30DB\u30C9\u3063\u3066\u306A\u3093\u3060\u3088"});for(let x of[1240,1430])h(A,m,{force:!0,delay:x});o=m+2350}function _(m,p){for(let A=s.length-1;A>=0;A--){let x=s[A],M=m-x.born;if(M>=x.ttl){l(A);continue}if(x.node.hidden=M<0,M<0)continue;let P=t.headPoint(x.actor),C=e.width,w=e.height,L=x.node.offsetWidth*.5,y=x.kind==="blast",v=y?p?.05:.3:.35,D=Hd(C*x.lane*(1-v)+P.x*v,L+8,C-L-8),z=[.245,.37,.5][x.slot],U=y?Math.max(118,w*.255):105,N=Hd(w*z*.7+(P.y-12)*.3,U+x.slot*43,w*.81);x.node.style.left=D+"px",x.node.style.top=N+"px",x.node.style.opacity=String(Math.min(1,(x.ttl-M)/250))}}return{drop:f,burst:d,announce:g,say:h,frame:_,clear:u,begin(m){u(),o=m+850},idle(m,p){p>=170&&h(p>=430?"piled":p>=205?"packed":"waiting",m)}}}var Av=new Set([" ","Enter"]);function Du(i,e){let t=null,n=null,s=null,r=()=>t!==null||n!==null;function o(){i.toggleAttribute("data-held",r())}function a(){if(!t)return;let{id:f,type:d}=t;t=null,d==="touch"&&(s=null),i.hasPointerCapture(f)&&i.releasePointerCapture(f),o()}function c(){n!==null&&(n=null,o())}function l(){s=null,a(),c()}i.addEventListener("pointerdown",f=>{i.disabled||r()||!f.isPrimary&&f.pointerType!=="touch"||f.button!==0||(t={id:f.pointerId,type:f.pointerType,bounds:i.getBoundingClientRect()},i.setPointerCapture(t.id),o(),e())}),i.addEventListener("pointermove",f=>{if(f.pointerId!==t?.id)return;let{left:d,right:g,top:_,bottom:m}=t.bounds;(!(f.clientX>=d&&f.clientX<g&&f.clientY>=_&&f.clientY<m)||f.pointerType==="mouse"&&!(f.buttons&1))&&a()});function u(f){f.pointerId===t?.id&&a()}for(let f of["pointerup","pointercancel"])window.addEventListener(f,u,!0);i.addEventListener("lostpointercapture",u),i.addEventListener("touchstart",f=>{if(s!==null)return;let d=Array.from(f.changedTouches).find(g=>i.contains(g.target));d&&(s=d.identifier)},{passive:!0});function h(f){!Array.from(f.changedTouches).some(g=>g.identifier===s)&&f.touches.length!==0||(s=null,t?.type==="touch"&&a())}for(let f of["touchend","touchcancel"])window.addEventListener(f,h,{capture:!0,passive:!0});return i.addEventListener("keydown",f=>{Av.has(f.key)&&(f.preventDefault(),!(i.disabled||r()||f.repeat)&&(n=f.key,o(),e()))}),window.addEventListener("keyup",f=>{f.key===n&&c()}),i.addEventListener("click",f=>{f.detail===0&&!i.disabled&&!r()&&e()}),i.addEventListener("contextmenu",f=>f.preventDefault()),i.addEventListener("blur",c),window.addEventListener("blur",l),window.addEventListener("pagehide",l),document.addEventListener("visibilitychange",()=>{document.hidden&&l()}),{held:r,reset:l}}var Yd="#211d20",Nu="#ffedab",xo=["#f6da91","#fed054","#ffa24b","#ff6956"],Ev=["","\u30AE\u30E5\u30C3","\u30AE\u30C1\u30C3\uFF01","\u30DF\u30B7\u30DF\u30B7\u2026","\u30E1\u30AD\u30C3\uFF01\uFF01"],Xd=["#ffe2a0","#ffe08a","#ffb05f","#ff7e69","#ff95bc","#d5a7ff","#9ceaff","#bdffd0"],Fc=i=>Xd[i]??Xd[0],qd=i=>i>=700?4:i>=525?3:i>=355?2:i>=220?1:0,_n=i=>(i*47+19)%101/101,ir=(i,e,t)=>Math.max(e,Math.min(t,i));function Nc(i,e,t,n,s,r,o){i.save(),i.translate(e,t),i.rotate(n),i.beginPath(),i.moveTo(-s*.6,0),i.lineTo(s*.35,-r),i.lineTo(s*.5,0),i.lineTo(s*.35,r),i.closePath(),i.strokeStyle=Yd,i.lineWidth=2.3,i.stroke(),i.fillStyle=o,i.fill(),i.restore()}function wv(i,e,t,n,s,r){let o=r?6:8+s*3,a=Fc(s);for(let c=0;c<o;c++){let l=(c/o+_n(c+14)*.06)*Math.PI*2,u=Math.cos(l),h=Math.sin(l),f=r?.5:(e*(5e-4+s*8e-5)+_n(c+35))%1,d=.76+.33*f+_n(c)*.12,g=t*(.5+u*.52*d),_=n*(.47+h*.48*d),m=(16+s*5+_n(c+3)*39)*(.65+.52*f);i.globalAlpha=r?.3:.23+.6*Math.sin(Math.PI*f),Nc(i,g,_,l,m,1.5+s*.48,c%4===0?Nu:a)}}function Uv(i,e,t,n,s,r){let o=r?.33:Math.min(1,s/650),a=1-(1-o)**2,c=ir(n.point.x,e*.19,e*.81),l=ir(n.point.y,t*.29,t*.66),u=Fc(n.tier),h=Math.min(e,t)*(.12+a*.94);i.save(),i.translate(c,l),i.rotate(-.16),i.globalAlpha=(r?.5:1-o)*.92,i.strokeStyle=u,i.lineWidth=2+n.tier*.55,i.beginPath(),i.ellipse(0,0,h,h*.46,0,0,Math.PI*2),i.stroke(),n.tier>=3&&(i.globalAlpha*=.48,i.beginPath(),i.ellipse(0,0,h*.77,h*.62,0,0,Math.PI*2),i.stroke()),i.restore();let f=r?8:14+n.tier*4;for(let d=0;d<f;d++){let g=(d/f+_n(d+n.tier)*.09)*Math.PI*2,_=h*(.58+_n(d+12)*.64);i.globalAlpha=(r?.55:1-o)*(.78+_n(d)*.19),Nc(i,c+Math.cos(g)*_,l+Math.sin(g)*_*.69,g,22+n.tier*5+_n(d+2)*51,2+n.tier*.66,d%3===0?Nu:u)}}function Zd(i){let e=i.getContext("2d"),t=[],n=0,s=!1,r;function o(){r=void 0}function a(){o(),t=[],s&&e?.clearRect(0,0,i.width,i.height),s=!1}function c(h,f,d,g=0,_){let m=d==="load"?Math.max(1,qd(g)):d==="group"||d==="lock"?3:4;e&&(t.push({now:h,point:f,type:d,level:m,detail:_,seed:++n}),t.length>3&&t.shift())}function l(h,f,d){r={now:h,point:f,tier:d}}function u(h,f,d,g,_,m,p){if(!e)return;let A=Math.min(1.6,window.devicePixelRatio||1);(i.width!==Math.round(f*A)||i.height!==Math.round(d*A))&&(i.width=Math.round(f*A),i.height=Math.round(d*A)),e.setTransform(A,0,0,A,0,0),s&&e.clearRect(0,0,f,d);let x=qd(g),M=Math.min(1,_),P=x>=3||M>=.5,C=m>=2;if(r&&h-r.now>=650&&o(),t=t.filter(w=>h-w.now<620),s=!!(P||C||r||t.length),!!s){if(C&&wv(e,h,f,d,m,p),P&&!C){let w=Math.max((x-2)*.22,M),L=M>=.88?xo[3]:xo[1],y=p?6:8+Math.floor(10*w);for(let v=0;v<y;v++){let D=v%2===0?1:-1,z=d*(.25+_n(v+15)*.52),U=p?0:Math.sin(h*.016+v*1.15)*Math.min(9,8*w);e.globalAlpha=(p?.25:.36)+w*.32,Nc(e,D===1?15+U:f-15-U,z,D===1?(z-d*.52)*.003:Math.PI-(z-d*.52)*.003,10+w*(24+_n(v)*27),2+w*2,L)}}for(let w of t){let L=h-w.now,y=w.level,v=L/620,D=w.type==="lock",z=w.type==="car"||w.type==="roof",U=ir(w.point.x,f*.22,f*.78),N=ir(w.point.y,d*.26,d*.67),k=(z?77:29+y*15)*(p?.8:.42+v*.95),V=p?4:3+y*3;e.globalAlpha=Math.pow(1-v,.75)*.92;for(let Z=0;Z<V;Z++){let H=(Z/V+_n(w.seed)*.22)*Math.PI*2,J=k*(.76+_n(Z+w.seed)*.56);Nc(e,U+Math.cos(H)*J,N+Math.sin(H)*J,H,9+y*6+_n(Z)*16,2+y*.6,D?Z%2?"#86f0cf":"#f4f8c7":xo[(Z+y)%xo.length])}{let Z=D||w.type==="group"?w.detail:w.type==="car"?"\u30C9\u30AB\u30F3\uFF01":w.type==="roof"?"\u30D0\u30AD\u30C3\uFF01":y===1?w.detail:Ev[y],H=w.seed%2===0,J=p?1:1+Math.sin(Math.min(1,L/160)*Math.PI)*.21;e.save(),e.translate(D?ir(U,72,f-72):ir(U+(H?-1:1)*(56+y*6),68,f-68),N-(D?49:32)),e.rotate(D?-.06:H?-.16:.14),e.scale(J,J),e.font="950 "+(z?34:16+y*3)+"px system-ui, sans-serif",e.textAlign="center",e.lineJoin="round",e.strokeStyle=Yd,e.lineWidth=5.3,e.strokeText(Z,0,0),e.fillStyle=D?"#c2ffdc":y>=3?xo[1]:Nu,e.fillText(Z,0,0),e.restore()}}r&&Uv(e,f,d,r,h-r.now,p),e.globalAlpha=1}}return{clear:a,clearBreakthrough:o,hit:c,breakthrough:l,draw:u}}var sr=["#ffe36a","#ff894d","#ff75b6","#9e8dff","#65e6ff","#8fffb5"],Cv=[[0,.5,.26],[145,.17,.41],[230,.82,.34],[445,.22,.14],[540,.78,.16]],Li=(i,e)=>(i*41+e*67)%103/103;function Jd(i){let e=i.getContext("2d");return(t,n,s)=>{if(!e)return;let r=Math.min(1.6,window.devicePixelRatio||1),o=Math.round(n*r),a=Math.round(s*r);(i.width!==o||i.height!==a)&&(i.width=o,i.height=a),e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,n,s);for(let[c,[l,u,h]]of Cv.entries()){let f=(t-l)/820;if(f<0||f>=1)continue;let d=Math.min(n,s)*(.05+.39*(1-(1-f)**2)),g=n*u,_=s*h;e.globalAlpha=(1-f)**1.35*.86,e.strokeStyle=sr[c*2%sr.length],e.lineWidth=4*(1-f)+1,e.beginPath(),e.arc(g,_,d,0,Math.PI*2),e.stroke();for(let m=0;m<22;m++){let p=(m+Li(c,m)*.52)/22*Math.PI*2,A=d*(.65+Li(m,c)*.66),x=Math.max(0,A-(12+Li(c,m)*42)*(1-f));e.strokeStyle=sr[(m+c*2)%sr.length],e.beginPath(),e.moveTo(g+Math.cos(p)*x,_+Math.sin(p)*x),e.lineTo(g+Math.cos(p)*A,_+Math.sin(p)*A),e.stroke()}}for(let c=0;c<96;c++){let l=(t-Li(c,1)*380)/1e3;if(l<0)continue;let u=c%2===0?-1:1,h=n*(.5+u*.27*(1-Math.exp(-l*3)))+u*(18+Li(c,2)*145)*l,f=s*.43-(115+Li(c,3)*240)*l+182*l*l,d=5+Li(c,4)*9;e.save(),e.translate(h,f),e.rotate(c+l*(u*4)),e.globalAlpha=Math.min(1,Math.max(0,(2.1-l)*2.15)),e.fillStyle=sr[c%sr.length],e.fillRect(-d/2,-2,d,3+Li(c,5)*4),e.restore()}e.globalAlpha=1}}var yo=[499,874,1305,1604],$d=420,Rv=240,Fu=i=>70+35*i,rr=[{key:"space",label:"\u8ECA\u5185\u3092\u5E83\u304F\u3059\u308B",effect:"\u8ECA\u5185\u306B\u3082\u4E0A\u306B\u3082\u3001\u3082\u3063\u3068\u4E57\u305B\u3089\u308C\u308B",max:3,cost:Fu},{key:"compress",label:"\u30D6\u30EB\u30C9\u30FC\u30B6\u30FC\u3067\u62BC\u3059",effect:"\u4E00\u5EA6\u306B\u62BC\u305B\u308B\u4EBA\u6570\u3068\u8ECA\u5185\u306E\u7A7A\u304D\u304C\u5897\u3048\u308B",max:3,cost:Fu},{key:"stack",label:"\u4E0A\u304B\u3089\u3082\u4E57\u305B\u308B",effect:"\u5C4B\u6839\u3092\u5916\u3057\u3066\u3001\u795E\u306E\u624B\u3067\u4E0A\u304B\u3089\u4E57\u305B\u308B",nextLabel:"\u4E0A\u304B\u3089\u3082\u3063\u3068\u4E57\u305B\u308B",nextEffect:"\u4E00\u5EA6\u306B\u4E57\u305B\u308B\u4EBA\u6570\u3082\u4E0A\u9650\u3082\u5897\u3048\u308B",max:3,cost:Fu}];function Kd({space:i,compress:e},t=0,n=0){return 600+i*95+e*(86+i*149)-t+n}function or(i,e){return Kd(e,i.dents,i.packed)+(i.roofLost?Rv:0)}var Oc=i=>Math.floor(Kd(i)*.12);function Ou(i,e,t){let n=Math.max(0,or(i,e)-i.cabin),s=e.compress?46+12*e.compress:28,r=Math.round(s*t/3),o=r>n,a=t>=5,c=o?0:r,l=a&&!o?Math.min(Math.floor(r*.3),Oc(e)-i.packed):0;return{size:r,room:n,group:a,jam:o,amount:c,packed:l}}function jd(i,e){let t=Math.max(0,or(i,e)-i.cabin),n=Math.min(Math.max(0,i.jam.size-t),Oc(e)-i.packed),s=Math.min(i.jam.size,t+n);return{amount:s,packed:n,left:i.jam.size-s}}function vo(i,{space:e,stack:t}){let n=Math.max(0,Math.min(1,(i.cabin-100)/(240+50*e)));return Math.max(0,Math.floor(t*(105+140*e)*n)-i.anchorDamage)}var Bu=i=>i.cabin+i.fixed+i.loose;function Qd(i,e){let t=vo(i,e)-i.fixed-i.loose,n=72+e.stack*19;return t<=0||i.loose+Math.min(t,n)>140+e.stack*38?0:Math.min(t,n)}function ep(i,e){let t=i.fixed+i.loose;return i.anchorDamage+=25,i.fixed=Math.min(Math.floor(i.fixed*.75),vo(i,e)),i.loose=0,t-i.fixed}function tp(i,e){if(i===0)return 40;let t=i/yo[e];return t>=1.25?175:t>=1?160:t>=.75?140:t>=.5?115:75}var pi=12e7,Bc=7e10,ku=1e11;function Bt(i){let e=Math.max(0,i-500)/110+Math.max(0,i-2200)/48.5;return Math.round(i*144/100*2**e)}var zu=[{name:"\u71B1\u6D77\u5E02",population:34208},{name:"\u938C\u5009\u5E02",population:172710},{name:"\u4ED9\u53F0\u5E02",population:1096704},{name:"\u4EAC\u90FD\u5E02",population:1463723},{name:"\u5927\u962A\u5E02",population:2752412},{name:"\u6A2A\u6D5C\u5E02",population:3777491},{name:"\u6771\u4EAC23\u533A",population:9733276},{name:"\u65E5\u672C",population:12e7},{name:"\u30E8\u30FC\u30ED\u30C3\u30D1",population:745084e3},{name:"\u30A2\u30B8\u30A2",population:4806898e3},{name:"\u5730\u7403",population:8161973e3,space:!0},{name:"\u592A\u967D\u7CFB\u304B\u3089\u534A\u5F8450\u5149\u5E74\u4EE5\u5185",population:1e10,space:!0,fiction:!0},{name:"\u9280\u6CB3\u7CFB\u30AA\u30EA\u30AA\u30F3\u8155\u306E\u8FD1\u508D\u5B99\u57DF",population:15e9,space:!0,fiction:!0},{name:"\u9280\u6CB3\u7CFB\u30AA\u30EA\u30AA\u30F3\u8155\u4E00\u5E2F",population:Bc,space:!0,fiction:!0},{name:"\u9280\u6CB3\u7CFB\u306E\u8907\u6570\u306E\u8155",population:ku,space:!0,fiction:!0}];function np(i){let e=zu.findLastIndex(({population:t})=>i>=t);return{reached:zu[e],next:zu[e+1]}}var ip=[0,1e4,1e5,1e6,1e7,1e8,1e9,1e10],Vu=i=>ip.findLastIndex(e=>i>=e),sp=i=>ip[i];var $n=yo.length,Gu=[15e3,15e3,15e3,19e3],op="akashic-pack-four-trips-timed-v1",Di=(i,e=0)=>Number.isSafeInteger(i)&&i>=e,Jn=i=>Di(i)?i:0;function Hu(){return{coins:30,upgrades:Object.fromEntries(rr.map(({key:e})=>[e,0])),trips:[],current:null}}function ap(){return{cabin:100,fixed:0,loose:0,dents:0,packed:0,jam:null,anchorDamage:0,roofLost:!1,shoveLoad:0,shoveAt:0,deadlineAt:0,claimed:[]}}var cp=i=>i.reduce((e,t)=>e+t.people,0),zc=i=>i.reduce((e,t)=>e+Bt(t.people),0),lp=(i,e)=>e.passengers-i.passengers||i.at-e.at;function up(i,e){return{trips:i,at:e,people:cp(i),passengers:zc(i)}}function hp(i){if(!Di(i?.people))return;let e=(i.people===0?["missed","crash"]:["departure","scheduled"]).includes(i.reason)?i.reason:i.people===0?"crash":"departure";return{people:i.people,crashed:i.people===0,coins:Jn(i.coins),reason:e}}function Iv(i){if(!Di(i?.coins)||!Array.isArray(i.trips)||i.trips.length>=$n)return null;let e=i.trips.map(hp);if(e.some(o=>!o))return null;let t=Object.fromEntries(rr.map(({key:o,max:a})=>[o,Math.min(a,Jn(i.upgrades?.[o]))])),n=i.current,s=n?.jam,r=Di(n?.cabin,100)?{cabin:n.cabin,fixed:Jn(n.fixed),loose:Jn(n.loose),dents:Jn(n.dents),packed:Math.min(Oc(t),Jn(n.packed)),anchorDamage:Jn(n.anchorDamage),jam:Di(s?.size,1)&&Di(s?.opensAt,1)?{size:Math.min(s.size,250),figures:Math.min(12,Math.max(1,Jn(s.figures))),opensAt:s.opensAt,announced:s.announced===!0}:null,roofLost:n.roofLost===!0,shoveLoad:Number.isFinite(n.shoveLoad)?Math.max(0,Math.min(2,n.shoveLoad)):0,shoveAt:Jn(n.shoveAt),deadlineAt:Jn(n.deadlineAt),claimed:Array.isArray(n.claimed)?n.claimed.filter(o=>Di(o)).slice(-32):[]}:null;return{coins:i.coins,upgrades:t,trips:e,current:r}}function rp(i){if(!Di(i?.at)||!Array.isArray(i.trips)||i.trips.length!==$n)return null;let e=i.trips.map(hp);return e.some(t=>!t)||i.people!==cp(e)?null:up(e,i.at)}function fp(){try{let i=JSON.parse(localStorage.getItem(op)),e=(Array.isArray(i?.records)?i.records:[]).map(rp).filter(Boolean).toSorted(lp).slice(0,5);return{series:Iv(i?.series),records:e,latest:rp(i?.latest)}}catch{return{series:null,records:[],latest:null}}}function dp(i){try{return localStorage.setItem(op,JSON.stringify(i)),!0}catch{return!1}}function pp(i,e,t,n=t===0?"crash":"departure"){let s=tp(t,e.trips.length),r={people:t,crashed:t===0,coins:s,reason:n};if(e.coins+=s,e.trips.push(r),e.current=null,e.trips.length<$n)return{trip:r};let o=up(e.trips.slice(),Date.now()),a=[...i.records,o].toSorted(lp);return i.records=a.slice(0,5),i.latest=o,i.series=null,{trip:r,record:o,rank:a.indexOf(o)+1}}var z1=sm(mp()),Pv=new Set(["start","progress","clear","hint","wrong","fail","reset","restart"]),gp=Object.freeze({"weekday-alley":"nazo-20261107-shared-windows","press-all-buttons":"nazo-20261107-picture-kanji",mukaiau:"nazo-20261107-ordering-sticks","moving-editor":"nazo-20261107-single-punch"});function _p(i){if(typeof i!="string"||!i.trim())return{gameId:""};let e=i.trim(),t,n=/^(.*)-r(\d+)$/.exec(e);return n&&(e=n[1],t=`r${n[2]}`),/^[a-z0-9][a-z0-9_-]{0,63}$/i.test(e)?(Object.prototype.hasOwnProperty.call(gp,e)&&(e=gp[e]),t?{gameId:e,revision:t}:{gameId:e}):{gameId:""}}function Lv(i){if(!i||typeof i!="object")return;let e={};return typeof i.stage=="string"&&/^[a-z][a-z0-9_]{0,39}$/.test(i.stage)&&(e.stage=i.stage),Number.isSafeInteger(i.step)&&i.step>=0&&i.step<=9999&&(e.step=i.step),Object.keys(e).length?e:void 0}function xp(i){let e=_p(i);if(!e.gameId)return!1;try{let t=globalThis.AkashicTelemetry?.init(e);return!(!t||typeof t.track!="function")}catch{return!1}}function Wu(i,e,t){if(typeof e!="string"||!Pv.has(e))return!1;let n=_p(i);if(!n.gameId)return!1;try{let s=globalThis.AkashicTelemetry;if(!s||typeof s.init!="function")return!1;let r=s.init(n);if(!r||typeof r.track!="function")return!1;if(e==="start"&&typeof r.snapshot=="function"){let c=null;try{c=r.snapshot()}catch{}c&&(c.cleared===!0||c.failed===!0||["cleared","failed","fail"].includes(c.play_status))&&r.track("reset")}let o=e==="restart"?"reset":e,a=r.track(o,Lv(t))===!0;return a&&Dv(n.gameId),a}catch{return!1}}function Dv(i){try{globalThis.AkashicTelemetrySemanticGame=i}catch{}}var We=i=>document.getElementById(i),Wc=document.querySelector(".screen"),Oi=document.querySelector(".station"),Xu=document.querySelector(".hud"),Bn=We("push-target"),vp=We("gate-label"),qu=We("gate-detail"),Ku=We("push"),Mp=We("push-detail"),Xc=We("roof-push"),Sp=We("roof-detail"),ju=We("announce"),Pp=We("announcement-caption"),Qu=new Audio(Gd),Lp=We("trip-index"),Yu=We("countdown"),sh=We("trip-summary"),bo=We("clear-effect"),Nv=Jd(bo.querySelector("canvas")),eh=We("final-breakdown"),th=We("post-result"),bp=We("trip-scores"),Dp=We("population-result"),Fi=We("actions"),Fv=We("upgrades"),Ov=We("current-tool"),Bv=We("shop-tool"),xn=Zd(We("comic")),yn=We("status"),cr=We("sheet"),zv=cr.querySelector(".result-content"),lr=We("start"),Kn=We("impact"),qc=We("boarding-burst"),kc=We("boarding-number"),kv=We("boarding-threshold"),mi=We("boarding-gain"),Tp=We("strain-meter"),Ap=We("strain-label"),Zu=We("strain-hint"),Yc=We("strain"),Vv=We("cash"),Ep=We("occupancy"),Ju=We("onboard"),Vc=We("cargo-plan"),Gc=We("upper-plan"),$u=We("leaders"),On=new Intl.NumberFormat("ja-JP"),Np=new Intl.NumberFormat("ja-JP",{notation:"compact",maximumSignificantDigits:4}),fe={count:100,cabinFill:0,roofOpen:!1,extent:0,upper:0,fixed:0,strain:0,impulse:0,jolt:0,pile:0,warningAge:-1,boardingTier:0},jn=fp(),Ge=jn.series??Hu(),ye,St,Pt,ei,Ni,So,wp=0,nh=0,Up=-1/0,ar=0,ds=0,Fp=0,Op=110,ih=1/0,Bp=!0,Gv={0:550,2:620,4:665},zp=2650,kp=1120,Hv=280,Vp=Du(Ku,()=>qp(performance.now(),!1)),Jc=Du(Xc,()=>qp(performance.now(),!0));function Gp(){Vp.reset(),Jc.reset()}function gi(i){if(i<1e4)return On.format(i)+"\u4EBA";let e=Math.floor(i/1e8),t=Math.floor(i/1e4)%1e4,n=i%1e4;return(e?On.format(e)+"\u5104":"")+(t?On.format(t)+"\u4E07":"")+(n?On.format(n):"")+"\u4EBA"}var on=i=>Np.format(i)+"\u4EBA";function Mo(i){for(let[e,t]of[[1e12,"\u5146"],[1e8,"\u5104"],[1e4,"\u4E07"]]){if(i<e)continue;let n=i<e*10?100:i<e*100?10:1;return On.format(Math.floor(i/(e/n))/n)+t+"\u4EBA"}return gi(i)}var Wv=document.querySelector("link[rel=canonical]").href,rh="mada-noremasu",Xv=$n+"\u4FBF\u5408\u8A08\u3067"+gi(pi)+"\u4EE5\u4E0A\u3092\u904B\u3076";for(let i of document.querySelectorAll("[data-clear-target]"))i.textContent=Xv;function Qn(){ye&&!ye.result&&Ge.current&&(Ge.current.claimed=[...ye.claimed]),Bp=dp(jn)}function qv(i,e,t,n){let s=document.createElement("span");s.textContent=e;let r=document.createElement("strong");if(r.textContent=t,i.replaceChildren(s,r),n){let o=document.createElement("small");o.textContent=n,i.insertBefore(o,r)}}function oh(i){return i?4:Ge.upgrades.compress?2:0}function Yv(){let i=Ge.upgrades.compress?"\u30D6\u30EB\u30C9\u30FC\u30B6\u30FC":"\u99C5\u54E1",e=Ge.upgrades.stack?" \uFF0B \u795E\u306E\u624B":"";Ov.textContent="\u88C5\u5099\u3000"+i+e,Bv.textContent="\u88C5\u5099\u4E2D\u3000"+i+e}function Zv(){let i=Ge.current;return Au(i.cabin,or(i,Ge.upgrades))}function En(){let i=Ge.current,e=!!(ye&&!ye.result);fe.extent=Ge.upgrades.space,fe.roofOpen=!!(Ge.upgrades.stack||i?.roofLost||!i&&fe.roofOpen);let t=i?or(i,Ge.upgrades):100;i&&(fe.cabinFill=(i.cabin-100)/Math.max(1,t-100),fe.upper=i.fixed+i.loose,fe.fixed=i.fixed,fe.count=Bu(i)),fe.pile=Math.log2(1+fe.upper/100)*1.65;let n=e?Au(i.cabin,t):0;fe.impulse=e?ye.shoveLoad:0;let s=n+fe.impulse;fe.strain=s;let r=s>=.87?"danger":s>=.47?"warn":"safe";Yc.dataset.level!==r&&(Yc.dataset.level=r);let o=Math.min(100,Math.round(s*100));Tp.value!==o&&(Tp.value=o);let a=e&&i.cabin>=t,c=s>=1?"\u9650\u754C\uFF01":a?"\u8ECA\u5185\u306F\u6E80\u676F":r==="danger"?"\u7834\u88C2\u5BF8\u524D":r==="warn"?"\u30AE\u30B7\u30AE\u30B7":e&&i.roofLost?"\u307E\u3060\u5165\u308B\uFF01":"\u5E73\u5E38";Ap.textContent!==c&&(Ap.textContent=c);let l=e&&i.loose>0,u=n>=1?fe.roofOpen?"\u8ECA\u4F53\u304C\u6301\u305F\u306A\u3044":"\u5C4B\u6839\u304C\u5916\u308C\u305D\u3046":s>=1?"\u96E2\u3057\u3066\u8CA0\u8377\u3092\u9003\u304C\u3059":l?"\u6307\u3092\u96E2\u3059\u3068\u4E57\u8ECA\u78BA\u5B9A":fe.impulse>.034&&!Jc.held()?"\u8CA0\u8377\u304C\u629C\u3051\u3066\u3044\u304F":s>=.79?"\u6B21\u306E\u4E00\u62BC\u3057\u306B\u6CE8\u610F":"";if(Zu.textContent!==u&&(Zu.textContent=u,Zu.hidden=!u),Vc.hidden=!e||!Ge.upgrades.stack,Gc.hidden=Vc.hidden,e&&!Gc.hidden){let h="\u8ECA\u5185 "+on(Bt(i.cabin))+" / "+on(Bt(t));Vc.textContent!==h&&(Vc.textContent=h);let f=i.loose?"\u4E0A\u304B\u3089\u4E57\u8ECA\u4E2D":i.fixed?"\u4E0A\u304B\u3089\u4E57\u8ECA\u6E08\u307F":"\u4E0A\u304B\u3089\u3082\u4E57\u8ECA\u53EF";Gc.textContent!==f&&(Gc.textContent=f)}}function Jv(i,e){let t=i-ye.pressureAt;if(ye.pressureAt=i,e)ye.releasedAt=i;else{ye.shoveLoad=Eu(ye.shoveLoad,t);let n=Ge.current;if(n.loose&&i-ye.releasedAt>=$d){let s=n.loose;n.fixed+=s,n.loose=0;let r=Bt(fe.count)-Bt(fe.count-s);yn.textContent="\u4E0A\u304B\u3089\u306E\u4E57\u8ECA\u78BA\u5B9A\u3002"+on(r)+"\u304C\u4E57\u308A\u8FBC\u3093\u3060\u3002",fe.lockedAt=i;let o=St.gate(!0);xn.hit(i,St.project(o.x,o.y+.23,o.z),"lock",fe.count,on(r)+" \u4E57\u8ECA\uFF01"),wn("lock"),Zc(),Qn()}}En()}function Zc(){Ge.current.shoveLoad=ye.shoveLoad,Ge.current.shoveAt=Date.now()}var $v=rr.map(i=>{let e=document.createElement("button");return e.className="train-upgrade",e.type="button",e.dataset.upgrade=i.key,e.addEventListener("click",()=>jv(i)),We("train-upgrades").append(e),e});function Hp(){return!ye&&!Ge.current&&Ge.trips.length>0&&Ge.trips.length<$n}function Bi(){Vv.textContent=On.format(Ge.coins)+" \u30B3\u30A4\u30F3",Yv();let i=Hp();if(Fv.hidden=!i,i)for(let[e,{key:t,max:n=1/0,label:s,effect:r,nextLabel:o,nextEffect:a,cost:c}]of rr.entries()){let l=Ge.upgrades[t],u=c(l),h=l>=n,f=$v[e],d=l>=1&&o?o:s;f.disabled=h||Ge.coins<u,qv(f,d+(l&&n!==1?" Lv."+l:""),h?"\u5F37\u5316\u6E08\u307F":On.format(u)+" \u30B3\u30A4\u30F3",l>=1&&a?a:r)}}function Kv(i){yn.textContent=i,En(),Bi(),Qn(),zn(850)}function jv({key:i,effect:e,nextEffect:t,max:n=1/0,cost:s}){let r=Ge.upgrades[i],o=s(r);!Hp()||r>=n||Ge.coins<o||(Ge.coins-=o,Ge.upgrades[i]++,Kv((r>=1&&t?t:e)+"\u3002"))}function zi(i,e){i.classList.remove(e),i.offsetWidth,i.classList.add(e)}function ki(i=0){let e=Bt(fe.count),t=Vu(e);fe.boardingTier!==t&&(fe.boardingTier=t,Oi.style.setProperty("--boarding-accent",Fc(t)));let n=Math.round(e*100/144);if(Ep.textContent=Np.format(n)+"%",Ep.title=On.format(n)+"%",Ju.textContent=on(e),Ju.title=gi(e),!i)return 0;let s=Math.abs(e-Bt(fe.count-i));return zi(Ju,"flash"),s}function $c(){fe.surge=void 0,ar=0,ds=0,qc.hidden=!0,mi.hidden=!0}function Wp(i,e,t,n){let s=fe.boardingTier;s>ye.highestTier?(ye.highestTier=s,fe.surge={at:i,tier:s},xn.breakthrough(i,e,s),kv.textContent=on(sp(s))+"\u7A81\u7834\uFF01",kc.textContent=on(Bt(fe.count)),kc.classList.remove("number-hit"),mi.hidden=!0,ds=0,qc.hidden=!1,zi(qc,"burst-in"),ar=i+1e3,wn(s>=5?"cosmic":"surge")):i<ar?(kc.textContent=on(Bt(fe.count)),zi(kc,"number-hit")):(n||s>=2)&&(ah(i,"+"+t,n?"group":"load"),n&&wn("group"))}function ah(i,e,t){mi.dataset.kind=t,mi.textContent=e,mi.hidden=!1,zi(mi,"gain-in"),ds=i+650}function Qv(){try{Ni??=new AudioContext,Ni.state==="suspended"&&Ni.resume().catch(()=>{})}catch{}}var eM={station:[["triangle",187,65,.085,.105,0]],dozer:[["triangle",106,39,.134,.16,0],["sawtooth",264,81,.043,.032,0]],hand:[["sine",115,43,.15,.16,0],["triangle",370,123,.064,.07,0]],lock:[["triangle",538,175,.055,.1,0],["triangle",807,399,.1,.055,.038]],depart:[["triangle",330,294,.16,.074,0],["sine",495,484,.26,.083,.08]],full:[["triangle",392,368,.26,.081,0],["sine",587,554,.25,.1,.085],["triangle",784,740,.27,.053,.16]],clear:[["sine",132,48,.28,.21,0],["sawtooth",523,523,.17,.105,0],["triangle",262,262,.18,.14,0],["sawtooth",659,659,.17,.105,.15],["triangle",330,330,.18,.14,.15],["sawtooth",784,784,.19,.12,.3],["triangle",392,392,.2,.14,.3],["sine",144,46,.32,.18,.46],["triangle",131,131,.83,.12,.46],["triangle",262,262,1.02,.19,.46],["sawtooth",523,523,.93,.12,.46],["triangle",659,659,.89,.13,.49],["sawtooth",784,784,.84,.075,.5],["triangle",1047,1047,.82,.1,.51],["sine",2093,2093,.51,.047,.56]],surge:[["sine",86,42,.22,.095,0],["triangle",494,392,.13,.058,.026],["triangle",784,523,.21,.045,.103]],cosmic:[["sine",73,34,.3,.11,0],["triangle",466,392,.18,.044,.02],["triangle",698,554,.19,.05,.079],["sine",1047,784,.29,.067,.15]],group:[["sine",138,52,.15,.1,0],["triangle",390,490,.095,.045,.045],["triangle",622,460,.17,.055,.115]],jam:[["square",126,66,.115,.032,0],["triangle",102,40,.195,.065,.024]],countdown:[["sine",740,710,.09,.035,0]],announce:[["sine",659,659,.19,.075,0],["sine",880,880,.25,.075,.2]],roof:[["triangle",270,49,.24,.1,0]],car:[["triangle",92,36,.4,.1,0]]};function wn(i,e=0){if(Ni?.state!=="running")return;let t=Ni.currentTime;if(t-Up<.055&&i==="load")return;Up=t;let n=i==="load"?e===4?"hand":e===2?"dozer":"station":i;for(let[s,r,o,a,c,l]of eM[n]){let u=t+l,h=Ni.createOscillator(),f=Ni.createGain();h.type=s,h.frequency.setValueAtTime(r,u),h.frequency.exponentialRampToValueAtTime(o,u+a),f.gain.setValueAtTime(.001,u),f.gain.linearRampToValueAtTime(c,u+.004),i==="clear"&&f.gain.linearRampToValueAtTime(c*.72,u+a*.36),f.gain.exponentialRampToValueAtTime(.001,u+a),h.connect(f).connect(Ni.destination),h.start(u),h.stop(u+a)}}function Cp(i){if(ye.result){i>=ye.showAt&&cM(ye.result);return}if(fe.strain<1){ye.overloadSince=void 0;return}ye.overloadSince??=i;let e=fe.roofOpen?Md:Sd;if(i-ye.overloadSince<e)return;ye.overloadSince=void 0;let t=fe.roofOpen?"car":"roof";if($c(),xn.clearBreakthrough(),xn.hit(i,St.project(.1,1.86,1.18),t),fe.breakage={type:t,at:i,inflation:Pc(fe.cabinFill,fe.strain,fe.roofOpen)+.3},wn(t),t==="roof"){let n=Ge.current;n.roofLost=!0,ye.shoveLoad=0,n.jam&&(n.jam.opensAt=Math.min(n.jam.opensAt,Date.now()+Hv)),Zc(),yn.textContent="\u5C4B\u6839\u304C\u98DB\u3093\u3067\u8ECA\u5185\u306B\u4F59\u88D5\u304C\u3067\u304D\u305F\u3002\u307E\u3060\u62BC\u3057\u8FBC\u3081\u308B\uFF01",Kn.textContent="\u30D0\u30A1\u30F3\uFF01 \u5C4B\u6839\u304C\u98DB\u3093\u3060",En(),zi(Yc,"roof-relief"),Bi(),ei.say("roof",i,{force:!0}),Qn()}else{let n=fe.count;fe.count=0,Jp(0),ye.showAt=i+2530,Fi.hidden=!0,Pt.disperse(i),fe.upper=0,fe.fixed=0,ei.burst(i),Bn.hidden=!0,Oi.classList.add("exploding"),En(),ki(-n),Bi(),yn.textContent=on(Bt(n))+"\u3001\u99C5\u3068\u5730\u9762\u3054\u3068\u5B87\u5B99\u3078\uFF01",Kn.textContent="\u5730\u9762\u3054\u3068\u30C9\u30C3\u30AB\u30FC\u30F3\uFF01"}Kn.hidden=!1,zi(Kn,"hit"),zn(2530)}function ch(i){let e=Math.max(0,Math.ceil(i/1e3));return Yu.firstChild.nodeValue!==String(e)&&(Yu.firstChild.nodeValue=String(e)),Yu.toggleAttribute("data-urgent",e<=3),e}function tM(i){if(ye.result){Cp(i);return}let e=ch(ye.deadline-i);e!==ye.secondsLeft&&e>0&&e<=3&&wn("countdown"),ye.secondsLeft=e;let t=Math.min(i,ye.deadline);if(Jv(t,Jc.held()),i<ye.deadline&&Cp(i),ye.result)return;let n=ye.door.pending,s=ye.roof.pending;s&&n&&s.stroke.at<n.stroke.at?(Hc(t,s),Hc(t,n)):(Hc(t,n),Hc(t,s)),Ge.current.jam?.opensAt<=Math.min(Date.now(),Ge.current.deadlineAt)&&sM(t),i>=ye.deadline&&aM(i)}function Hc(i,e){e&&i>=e.stroke.at+Zn&&nM(i,e)}function Rp(i,e,t,n,s){let r=n-(i.lastDrop?.at??-1/0)<mo,o=i.advance;i.advance=hs(o+s*(r?5.8:-1.8),.14,1);let a=Math.min(1,Math.abs(i.advance-o)/s*.2);i.gait+=a*s*14;let c=(1-i.advance)*(t?.69:1.76);return{index:oh(t),drop:i.lastDrop,point:{x:e.x,y:t?e.y+.82+c*.38:.185,z:e.z+(t?c:.55+c),top:t,advance:i.advance,gait:i.gait,speed:a}}}function Xp(i){if(So=void 0,!St||!Pt)return;let e=hs((i-wp)/1e3,.001,.05);wp=i;let t=Lu.matches;ye&&tM(i),fe.warningAge=ye?.overloadSince===void 0?-1:i-ye.overloadSince,ar&&i>=ar&&(qc.hidden=!0,ar=0),ds&&i>=ds&&(mi.hidden=!0,ds=0),fe.breakage?.type==="roof"&&!fe.departure&&i-fe.breakage.at>=1100&&(Kn.hidden=!0),fe.jolt=Math.max(0,fe.jolt-e*3.4),St.prepare(i,e,fe,t,!!(ye&&!ye.result&&Ge.upgrades.stack));let n=ye?.result?void 0:{index:oh(!1)},s;if(ye&&!ye.result){let l=St.gate(!1);n=Rp(ye.door,l,!1,i,e);let u=ye.roof.lastDrop;u&&i-u.at<go&&(s=Rp(ye.roof,St.gate(!0),!0,i,e));let h=Kc(i);Pt.guide(l,h.onPlatform),jc(i,h),St.markDoorReach(l,Bn.dataset.cue);let f=St.project(l.x,l.y+1.38,l.z);Bn.style.left=hs(f.x,77,St.width-77)+"px",Bn.style.top=hs(f.y,Math.min(Op,ih),ih)+"px"}else Pt.guide(),St.signalDoor("small"),St.markDoorReach(null);let r=!t&&fe.hit&&i<fe.hit.at+34,o=r?fe.hit.poseAt:i,a=ye&&!ye.result?Ge.current.jam:null;fe.repacking=a?1-hs((a.opensAt-Date.now())/(a.announced?kp:zp),0,1):0,Pt.frame(o,r?0:e,fe,t),ye&&!ye.result&&ei.idle(i,fe.count),ei.frame(i,t),St.draw(o,n,s,t);let c=ye&&!ye.result;if(xn.draw(i,St.width,St.height,c?fe.count:0,c?fe.strain:0,c?fe.boardingTier:0,t),!bo.hidden){let l=i-Fp;l>=2400?(bo.hidden=!0,$p(!0)):t||Nv(l,St.width,St.height)}(ye||i<nh)&&!So&&(So=requestAnimationFrame(Xp))}function zn(i=0){nh=Math.max(nh,performance.now()+i),So||(So=requestAnimationFrame(Xp))}function Kc(i){let e=hh(i-ye.startedAt,ye.claimed);for(let t of ye.claimed)t<e.firstId&&ye.claimed.delete(t);return e}function jc(i,e){let t=Ge.current,n=!!ye.door.pending||i<ye.door.nextPush,s=t.jam,r=e.atDoor.length,o=Ou(t,Ge.upgrades,r),a=s?"blocked":r?o.jam?"jam":o.group?"group":"small":"empty",c=on(Bt(fe.count+o.size)-Bt(fe.count)),l=o.jam?on(Bt(fe.count+o.room)-Bt(fe.count)):"",u={blocked:s?.announced?"\u8ECA\u5185\u653E\u9001\u4E2D":"\u30C9\u30A2\u304C\u3064\u304B\u3048\u305F",jam:"\u3053\u306E\u4E00\u56E3\u306F\u3064\u304B\u3048\u305D\u3046",group:"\u4ECA\u306A\u3089\u307E\u3068\u3081\u3066\u5165\u308B",empty:"\u4EBA\u304C\u6765\u308B\u306E\u3092\u5F85\u3064",small:"\u30C9\u30A2\u524D\u3092\u901A\u904E\u4E2D"},h=a==="blocked"?"\u5965\u3078\u8A70\u307E\u308B\u306E\u3092\u5F85\u3064":a==="jam"?"\u4E00\u56E3 "+c+" \uFF0F \u7A7A\u304D "+l:a==="group"||a==="small"?"\uFF0B"+c:"",f=n?"\u62BC\u3057\u8FBC\u307F\u4E2D":a==="empty"?"\u4EBA\u304C\u67A0\u306B\u5165\u3063\u305F\u3089\u62BC\u3059":a==="jam"?"\u62BC\u3057\u8FBC\u3080\u3068\u3064\u304B\u3048\u308B":"\u67A0\u306B\u3044\u308B\u4EBA\u3092\u62BC\u3059";if(Ku.hidden=!!s,ju.hidden=!s,ju.disabled=!!s?.announced,Pp.hidden=i>=(ye.announcementUntil??0),Bn.dataset.cue!==a&&(Bn.dataset.cue=a,Ku.dataset.cue=a),St.signalDoor(a),vp.textContent!==u[a]&&(vp.textContent=u[a]),qu.textContent!==h&&(qu.textContent=h,qu.hidden=!h),Mp.textContent!==f&&(Mp.textContent=f),Ge.upgrades.stack){let d=vo(t,Ge.upgrades)<=0;Xc.disabled!==d&&(Xc.disabled=d);let g=d?"\u5148\u306B\u8ECA\u5185\u3092\u57CB\u3081\u308B":ye.roof.pending?"\u4E57\u305B\u3066\u3044\u308B\u9014\u4E2D":t.loose&&!Jc.held()?"\u4E57\u8ECA\u3092\u78BA\u5B9A\u4E2D":"\u96E2\u3059\u3068\u4E57\u8ECA\u78BA\u5B9A";Sp.textContent!==g&&(Sp.textContent=g)}}function qp(i,e){if(!ye||ye.result||i+Zn>ye.deadline)return;let t=e?ye.roof:ye.door;if(t.pending||i<t.nextPush)return;let n=Ge.current,s=Ge.upgrades;if(e?!s.stack||vo(n,s)<=0:n.jam)return;let r=Kc(i);if(!e&&!r.atDoor.length){yn.textContent="\u30C9\u30A2\u524D\u306E\u67A0\u306B\u4EBA\u304C\u6765\u305F\u3089\u62BC\u3057\u8FBC\u3081\u308B\u3002";return}let o=oh(e),a=St.gate(e),c=e?{amount:Qd(n,s)}:Ou(n,s,r.atDoor.length);t.nextPush=i+Gv[o];let l=!e&&!c.jam&&s.compress&&fe.strain>=.94,u={approach:wu(a,e),contact:Uu(a,e),top:e,tool:o,at:i};if(t.lastDrop=u,t.pending={stroke:u,gate:a,dent:l,figures:r.atDoor.length,...c},!e){Pt.prime(u,r.atDoor,a);for(let{id:h}of r.atDoor)ye.claimed.add(h)}jc(i,r),zn()}function nM(i,{stroke:e,gate:t,amount:n,dent:s,group:r,jam:o,packed:a,size:c,figures:l}){let{top:u,tool:h}=e,f=u?ye.roof:ye.door;f.pending=void 0;let d=Ge.current,g=Ge.upgrades,_=St.project(t.x,t.y+(u?-.31:1.05),t.z);if(o){fe.doorImpact={at:i,amount:0,fill:fe.cabinFill},d.jam={size:c,figures:l,opensAt:Date.now()+zp,announced:!1},Pt.blockDoor(t,l),Vp.reset(),ye.shoveLoad+=.26,fe.jolt=Math.min(2.2,fe.jolt+.98),Zc(),En(),xn.hit(i,_,"load",fe.count,"\u30AC\u30C4\u30C3\uFF01"),ah(i,"\u3064\u304B\u3048\u305F\uFF01","jam"),yn.textContent="\u5965\u3078\u8A70\u307E\u308B\u306E\u3092\u5F85\u3064\u304B\u3001\u8ECA\u5185\u653E\u9001\u3067\u58F0\u3092\u304B\u3051\u3088\u3046\u3002",wn("jam"),Bi(),Qn();return}if(u&&n===0){let x=ep(d,g);x&&($c(),xn.clearBreakthrough()),En();let M=ki(-x);Pt.spill(x,fe,i),xn.hit(i,_,"roof"),wn("roof"),yn.textContent="\u4E0A\u306B\u7A4D\u3093\u3060\u4EBA\u304C\u5D29\u308C\u305F\u3002"+on(M)+"\u304C\u843D\u3061\u3001\u4E0A\u304B\u3089\u4E57\u305B\u3089\u308C\u308B\u4EBA\u6570\u3082\u6E1B\u3063\u305F\u3002",Qn(),zn(1250);return}u?(d.loose+=n,ye.releasedAt=i):(d.cabin+=n,d.packed+=a,s&&(d.dents+=8)),ye.shoveLoad+=gd(Zv(),n)*(u?.38:1),Zc(),En(),u||(fe.doorImpact={at:i,amount:n,fill:fe.cabinFill});let m=on(ki(n)),p=fe.boardingTier;fe.jolt=hs(fe.jolt+.41+h*.12+Math.min(.44,(fe.count-100)/1800)+p*.075+(r?.43:0),0,2.2);let A=h===2?1:h===4?.76:.39;fe.hit={at:i,poseAt:e.at+Zn,force:A+p*.08+(r?.39:0)},xn.hit(i,_,r?"group":"load",fe.count,r?"\u30B4\u30B4\u30F3\uFF01":h===2?"\u30B4\u30F3\uFF01":h===4?"\u30C9\u30B9\u30F3\uFF01":"\u30C9\u30F3\uFF01"),Qn(),Pt.board(n,fe,e),wn("load",h),Wp(i,_,m,r),ei.drop(i,fe.count,u),yn.textContent=u?"\u4E0A\u304B\u3089 "+m+"\u3002\u6307\u3092\u96E2\u3059\u3068\u4E57\u8ECA\u78BA\u5B9A\u3002":s?"\u8ECA\u5185\u306B "+m+"\u3002\u8ECA\u4F53\u304C\u6B6A\u3093\u3067\u8ECA\u5185\u306E\u4F59\u88D5\u304C\u6E1B\u3063\u305F\u3002":a?"\u4E00\u56E3\u307E\u308B\u3054\u3068 "+m+"\u3002\u5965\u307E\u3067\u8A70\u307E\u3063\u3066\u7A7A\u304D\u304C\u3067\u304D\u305F\u3002":r?"\u4E00\u56E3\u307E\u308B\u3054\u3068 "+m+"\u3092\u62BC\u3057\u8FBC\u3093\u3060\u3002":"\u8ECA\u5185\u306B "+m+"\u3092\u62BC\u3057\u8FBC\u3093\u3060\u3002",zn()}function iM(){let i=Ge.current;if(!ye||ye.result||!i?.jam||i.jam.announced)return;let e=performance.now();e>=ye.deadline||(i.jam.announced=!0,ye.announcementUntil=e+2850,i.jam.opensAt=Math.min(i.jam.opensAt,Date.now()+kp),mi.dataset.kind==="jam"&&(mi.hidden=!0,ds=0),Qu.currentTime=0,Qu.play().catch(()=>{}),wn("announce"),ei.announce(e,i.cabin>=or(i,Ge.upgrades)*.86),yn.textContent="\u8ECA\u5185\u653E\u9001\u300C\u8ECA\u5185\u4E2D\u307B\u3069\u307E\u3067\u3001\u304A\u8A70\u3081\u304F\u3060\u3055\u3044\u300D",jc(e,Kc(e)),Qn())}function sM(i){let e=Ge.current,{size:t}=e.jam,{amount:n,packed:s,left:r}=jd(e,Ge.upgrades);e.jam=null,e.cabin+=n,e.packed+=s,fe.repackedAt=i;let o=St.gate(!1),a={approach:wu(o,!1),contact:Uu(o,!1),top:!1,at:i-Zn};En();let c=on(ki(n));if(Pt.releaseDoor(n,n/t,fe,a),n){fe.doorImpact={at:i,amount:n,fill:fe.cabinFill};let l=St.project(o.x,o.y+1.05,o.z);xn.hit(i,l,"group",fe.count,"\u30B9\u30C3\u2026\uFF01"),Wp(i,l,c,n===t),r&&ah(i,"+"+c,"load"),wn("lock")}yn.textContent=r===0?"\u5965\u306B\u8A70\u307E\u3063\u3066\u9053\u304C\u958B\u3044\u305F\u3002"+c+"\u304C\u4E57\u8ECA\u3002":n?"\u5165\u308C\u308B\u5206\u3060\u3051 "+c+"\u304C\u4E57\u8ECA\u3002\u6B8B\u308A\u306F\u6B21\u306E\u96FB\u8ECA\u3078\u3002":"\u5965\u307E\u3067\u6E80\u54E1\u3002\u3064\u304B\u3048\u3066\u3044\u305F\u4EBA\u306F\u6B21\u306E\u96FB\u8ECA\u3078\u3002",Bi(),Qn()}function rM(i){$u.replaceChildren();for(let e of jn.records){let t=document.createElement("li");t.textContent=Mo(e.passengers)+(e.at===i.at&&e.passengers===i.passengers?"\uFF08\u4ECA\u56DE\uFF09":""),t.title=gi(e.passengers),$u.append(t)}$u.hidden=!jn.records.length}function Yp(i,e){let t=i.passengers,{reached:n}=np(t),s=t>=pi,r=t>=Bc;sh.hidden=!0,cr.toggleAttribute("data-cleared",s),We("heading").textContent=r?"\u4F1D\u8AAC\u9054\u6210":s?"\u76EE\u6A19\u9054\u6210":"\u8F38\u9001\u5B8C\u4E86\uFF01",We("note").hidden=!0;let o=We("record-note");o.textContent=(e===1&&t>0?"\u81EA\u5DF1\u30D9\u30B9\u30C8\u66F4\u65B0\uFF01":"")+(Bp?"":" \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3067\u306F\u8A18\u9332\u3092\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002"),o.hidden=!o.textContent;let a=Mo(t),c=We("final-passengers"),l=document.createElement("span"),u=document.createElement("span"),h=a.search(/[^0-9.,]/);l.className="score-number",l.textContent=a.slice(0,h),u.className="score-unit",u.textContent=a.slice(h),c.replaceChildren(l,u),c.title=gi(t);let f=l.textContent.match(/[.,]/g)?.length??0,g=(l.textContent.length-f)*.63+f*.26+u.textContent.length*.5+.06;c.style.setProperty("--score-fit",Math.min(1,3.12/g));let _=We("transport-progress");_.max=pi,_.value=Math.min(t,pi);let m=gi(pi);We("result-target").textContent=s?"\u76EE\u6A19 "+m:m+"\u307E\u3067 \u3042\u3068"+Mo(pi-t);let A=["\u300E"+document.title+"\u300F\u3067\u3001\u5408\u8A08"+a+"\u304C\u4E57\u308A\u8FBC\u307F\u307E\u3057\u305F\uFF01",Wv,"#Web\u30B2\u30FC\u30E0"].join(`

`);th.href="https://twitter.com/intent/tweet?"+new URLSearchParams({text:A}),th.hidden=!1;let x=We("comparison");if(n?.fiction)x.textContent=n.name+"\u306E\u77E5\u7684\u751F\u547D\u4F53\u306B\u5339\u6575\uFF01";else if(n?.space)x.textContent="\u5730\u7403\u306E\u5168\u4EBA\u53E3\u306B\u5230\u9054\uFF01";else if(n){let P=Math.floor(t/n.population);x.textContent=n.name+(P>=2?"\u306E\u4EBA\u53E3 "+On.format(P)+"\u500D\u5206\uFF01":"\u306E\u4EBA\u53E3\u306B\u5339\u6575\uFF01")}else{let P=Math.floor(t/144);x.textContent=P?"\u6E80\u54E1\u306E\u901A\u52E4\u96FB\u8ECA "+On.format(P)+"\u4E21\u5206\u3002":"\u8F38\u9001\u3067\u304D\u305F\u4E57\u5BA2\u306F0\u4EBA\u3002"}let M=We("next-comparison");x.hidden=!1,M.textContent=s?t>=ku?"1,000\u5104\u4EBA\u7A81\u7834\uFF01":r?"\u4F1D\u8AAC\u30E9\u30A4\u30F3 700\u5104\u4EBA\u9054\u6210":"\u4F1D\u8AAC\u30E9\u30A4\u30F3\u307E\u3067\u3042\u3068"+Mo(Bc-t):"",M.hidden=!s,Dp.hidden=!1,lr.textContent="\u65B0\u3057\u30444\u9023\u6226",bp.replaceChildren();for(let[P,C]of i.trips.entries()){let w=document.createElement("li"),L=document.createElement("strong");L.textContent=P+1+"\u4FBF";let y=C.crashed?"\u767A\u8ECA\u3067\u304D\u305A":Mo(Bt(C.people));w.append(L,y),bp.append(w)}eh.open=!1,eh.hidden=!1,rM(i)}function Zp(i){let e=i.at(-1),t={missed:"\u6642\u9593\u5207\u308C\u3067\u767A\u8ECA\u3067\u304D\u305A",crash:"\u8ECA\u4E21\u304C\u7206\u767A",scheduled:"\u5B9A\u523B\u767A\u8ECA",departure:"\u767A\u8ECA"},n=zc(i),s=Math.max(0,Bt(e.people)-144);We("heading").textContent="\u7B2C"+i.length+"\u4FBF "+t[e.reason],We("note").textContent="\uFF0B"+On.format(e.coins)+"\u30B3\u30A4\u30F3",We("note").hidden=!1,We("trip-pushed").textContent=gi(s),We("trip-total").textContent=gi(n),sh.hidden=!1}function oM(){if(ye||!Pt)return;Qv(),jn.series||(jn.series=Ge),Ge.current??=ap();let i=Ge.current,{shoveLoad:e,shoveAt:t}=i,n=performance.now(),s=Date.now(),r=Gu[Ge.trips.length];i.deadlineAt||=s+r;let o=n+i.deadlineAt-s;ye={index:Ge.trips.length+1,door:{advance:.14,gait:0,nextPush:0},roof:{advance:.14,gait:0,nextPush:0},pressureAt:Math.min(n,o),releasedAt:n,startedAt:o-r,deadline:o,claimed:new Set(i.claimed),shoveLoad:Eu(e,Math.min(s,i.deadlineAt)-t),highestTier:Vu(Bt(Bu(Ge.current)))},fe.breakage=void 0,Yc.classList.remove("roof-relief"),fe.departure=void 0,fe.hit=void 0,fe.doorImpact=void 0,fe.lockedAt=void 0,fe.repackedAt=void 0,fe.jolt=0,$c(),xn.clear(),bo.hidden=!0,cr.removeAttribute("data-cleared"),sh.hidden=!0,th.hidden=!0,eh.hidden=!0,We("next-comparison").hidden=!0,En(),Pt.reset(fe.count,fe),Ge.current.jam&&Pt.blockDoor(St.gate(!1),Ge.current.jam.figures),ei.begin(n),Gp(),Qn(),ki(),Lp.textContent=ye.index+" / "+$n+"\u4FBF",ye.secondsLeft=ch(o-n),Wc.dataset.state="playing",Wu(rh,ye.index===1?"start":"progress",{stage:"trip_"+ye.index,step:ye.index-1}),cr.hidden=!0;let a=!!Ge.upgrades.stack;Xc.hidden=!a,Fi.toggleAttribute("data-roof-unlocked",a),Fi.hidden=!1,Bn.hidden=!1,jc(n,Kc(n)),Kn.hidden=!0,Bi(),yn.textContent="\u6D41\u308C\u3066\u304F\u308B\u4EBA\u304C\u30C9\u30A2\u524D\u306E\u67A0\u306B\u5165\u3063\u305F\u3089\u62BC\u3057\u8FBC\u3082\u3046\u3002",zn()}function Jp(i,e){if(Gp(),Pp.hidden=!0,Qu.pause(),ye.result=pp(jn,Ge,i,e),Qn(),ye.result.record){let t=ye.result.record.passengers>=pi;Wu(rh,t?"clear":"fail",{stage:"trip_"+$n,step:$n})}return ye.result}function aM(i){let e=Ge.current,t=e.loose;e.jam&&Pt.releaseDoor(0,0,fe,{at:i}),e.jam=null,e.loose=0,En(),t&&Pt.spill(t,fe,i),ki(-t);let n=fe.count>=yo[ye.index-1],s=Lu.matches?220:n?650:490;fe.departure={at:i,duration:s,full:n},Jp(fe.count,"scheduled"),ye.showAt=i+s,Fi.hidden=!0,Bn.hidden=!0,ei.clear(),$c(),xn.clear(),Oi.classList.add("departing"),Oi.toggleAttribute("data-full",n),Kn.textContent="\u5B9A\u523B\u767A\u8ECA\uFF01",Kn.hidden=!1,zi(Kn,"hit"),wn(n?"full":"depart"),zn(s)}function cM(i){let{trip:e,record:t,rank:n}=i,s=Ge.trips;ye=void 0,ei.clear(),xn.clear(),fe.breakage=void 0,fe.warningAge=-1,Oi.classList.remove("exploding","departing"),Oi.removeAttribute("data-full"),Kn.hidden=!0,Fi.hidden=!0,Bn.hidden=!0;let r=!!(t&&t.passengers>=pi);t?(Yp(t,n),Ge=Hu(),r&&(Fp=performance.now(),bo.hidden=!1,wn("clear"))):(Zp(s),Dp.hidden=!0,lr.textContent="\u7B2C"+(s.length+1)+"\u4FBF\u3078"),Wc.dataset.state=t?"finished":"between",En(),Bi(),e.crashed&&Pt.reset(0,fe),ki(),yn.textContent=t?"\u6B21\u306E4\u9023\u6226\u306B\u5411\u3051\u3066\u88C5\u5099\u3068\u30B3\u30A4\u30F3\u3092\u30EA\u30BB\u30C3\u30C8\u3057\u307E\u3057\u305F\u3002":"\u6B21\u306E\u4FBF\u306B\u5411\u3051\u3066\u88C5\u5099\u3092\u5F37\u5316\u3067\u304D\u307E\u3059\u3002",r?zn(2450):$p(!!t)}function $p(i){cr.hidden=!1,cr.scrollTop=0,zv.scrollTop=0;let e=We("heading");fe.departure?.full?zi(e,"score-pop"):e.classList.remove("score-pop"),(i?e:lr).focus({preventScroll:!0}),zn(500)}ju.addEventListener("click",iM);lr.addEventListener("click",oM);try{St=Ld(Oi),Pt=Vd(St),ei=Wd(We("passenger-lines"),St,Pt),En(),ki(),Pt.reset(fe.count,fe);let i=new ResizeObserver(()=>{Fi.hidden||(Op=Xu.offsetTop+Xu.offsetHeight+Bn.offsetHeight+7,ih=Fi.offsetTop-7),zn()});for(let e of[Oi,Xu,Fi,Bn])i.observe(e);zn(400)}catch(i){console.error(i),We("note").textContent="\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u30673D\u3092\u8868\u793A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002WebGL\u304C\u4F7F\u3048\u308B\u30D6\u30E9\u30A6\u30B6\u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",lr.disabled=!0}Bi();xp(rh);yn.textContent="1\u4E21\u306E\u5B9A\u54E1\u306F "+144+"\u4EBA\u3002";if(Pt&&jn.series){let i=Ge.trips.length+1;Lp.textContent=i+" / "+$n+"\u4FBF",ch(Ge.current?.deadlineAt?Ge.current.deadlineAt-Date.now():Gu[i-1]),Wc.dataset.state=Ge.current?"ready":"between",Ge.current?We("note").textContent="\u3053\u3053\u307E\u3067 "+gi(zc(Ge.trips))+"\u3092\u8F38\u9001\u3002":Ge.trips.length&&Zp(Ge.trips),lr.textContent=Ge.current?"\u7B2C"+i+"\u4FBF\u3092\u518D\u958B":"\u7B2C"+i+"\u4FBF\u3078"}else Pt&&jn.latest&&(Wc.dataset.state="finished",Yp(jn.latest));})();
