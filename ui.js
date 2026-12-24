// 效果图共用的小零件。?theme=dark 看深色
document.documentElement.dataset.theme=new URLSearchParams(location.search).get("theme")==="dark"?"dark":"light";
const P={ // 图标：实现时用 SF Symbols，这里画近似的（对照表见 方案.md 第 6 节）
 q:'<circle cx="8" cy="8" r="6.2"/><path d="M6.3 6.4a1.7 1.7 0 1 1 2.5 1.5c-.6.3-.8.6-.8 1.2M8 11.3v.1"/>',
 warn:'<path d="M8 2.2 14.2 13H1.8zM8 6.4v3M8 11.2v.1"/>',eye:'<path d="M1.5 8S4 3.8 8 3.8 14.5 8 14.5 8 12 12.2 8 12.2 1.5 8 1.5 8z"/><circle cx="8" cy="8" r="1.8"/>',
 pen:'<path d="m3 13 .7-2.9 7.2-7.2 2.2 2.2-7.2 7.2z"/>',term:'<rect x="1.8" y="2.8" width="12.4" height="10.4" rx="2.4"/><path d="m4.6 6 2 2-2 2M8.4 10.2h2.8"/>',
 merge:'<circle cx="4" cy="3.6" r="1.6"/><circle cx="4" cy="12.4" r="1.6"/><circle cx="12" cy="9" r="1.6"/><path d="M4 5.2v5.6M4 5.6c.4 2.2 2.6 3.4 6.4 3.4"/>',
 list:'<rect x="2.4" y="2" width="11.2" height="12" rx="2"/><path d="M5.2 5.4h5.6M5.2 8h5.6M5.2 10.6h3.4"/>',check:'<circle cx="8" cy="8" r="6.2"/><path d="m5.3 8.2 1.9 1.9 3.6-4"/>',
 stop:'<path d="M5.4 1.8h5.2l3.6 3.6v5.2l-3.6 3.6H5.4l-3.6-3.6V5.4zM8 4.9v3.6M8 11v.1"/>',win:'<rect x="1.8" y="2.6" width="12.4" height="10.8" rx="2.2"/><path d="M1.8 5.8h12.4"/>',
 gear:'<circle cx="8" cy="8" r="2.2"/><path d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6 5 5M11 11l1.4 1.4M12.4 3.6 11 5M5 11l-1.4 1.4"/>',
 sq:'<circle cx="8" cy="8" r="6.2"/><rect x="5.8" y="5.8" width="4.4" height="4.4" rx=".6"/>',pow:'<path d="M8 1.8v5.6M4.6 4.2a5.2 5.2 0 1 0 6.8 0"/>',
 dn:'<path d="m4.4 6.4 3.6 3.6 3.6-3.6"/>',rt:'<path d="m6.4 4.4 3.6 3.6-3.6 3.6"/>',x:'<path d="m4.6 4.6 6.8 6.8M11.4 4.6l-6.8 6.8"/>',
 bell:'<path d="M3.4 11.4c1-1 1-2.2 1-4a3.6 3.6 0 0 1 7.2 0c0 1.8 0 3 1 4zM6.8 13.4c.6.7 1.8.7 2.4 0M2 2l12 12"/>',clock:'<circle cx="8" cy="8" r="6.2"/><path d="M8 4.6V8l2.4 1.6"/>',
 find:'<circle cx="7" cy="7" r="4.4"/><path d="m10.4 10.4 3.4 3.4"/>',grid:'<rect x="2" y="2" width="5" height="5" rx="1.2"/><rect x="9" y="2" width="5" height="5" rx="1.2"/><rect x="2" y="9" width="5" height="5" rx="1.2"/><rect x="9" y="9" width="5" height="5" rx="1.2"/>',
 chat:'<path d="M2 4.4A2 2 0 0 1 4 2.4h8a2 2 0 0 1 2 2v4.8a2 2 0 0 1-2 2H7.2L4 13.8v-2.6a2 2 0 0 1-2-2z"/>',bars:'<path d="M3 13V8M8 13V3M13 13V6"/>',play:'<circle cx="8" cy="8" r="6.2"/><path d="M6.6 5.4v5.2L10.8 8z"/>',cut:'<path d="M9 1.8 3.6 9H8l-1 5.2L12.4 7H8z"/>',load:'<path d="M8 1.8a6.2 6.2 0 1 0 6.2 6.2"/>'};
const ic=(n,c="")=>`<svg class="i ${c}" viewBox="0 0 16 16">${P[n]}</svg>`;
const petal=(f)=>[0,120,240].map((d,i)=>`<ellipse cx="16" cy="9.6" rx="4.3" ry="7.4" transform="rotate(${d} 16 16)" ${f?`fill="${["#16a34a","#0f7a37","#4ade80"][i]}"`:""}/>`).join("");
const mark=`<svg class="l" viewBox="4 3 24 24">${petal(0)}</svg>`,appic=`<div class="ai"><svg viewBox="0 0 32 32"><g transform="translate(0 2)">${petal(1)}</g></svg></div>`;
const LOGO="logo-",AN={claude:"Claude",codex:"Codex",antigravity:"Antigravity"};
const logo=(a)=>`<img class="ag ${a}" src="${LOGO}${a}.png" alt="">`;
const b=(t,c="")=>`<span class="b ${c}">${t}</span>`;
const shot=(t,s,h)=>`<div class="shot"><div class="cap">${t}<small>${s}</small></div>${h}</div>`;
const RISK={write:["pen","会改东西",""],attention:["warn","要留意","you"],read:["eye","只读",""],unknown:["q","看原文","you"]};
const risk=(k,t)=>`<div class="risk ${RISK[k][2]}">${ic(RISK[k][0])}<span>${RISK[k][1]}${t?"："+t:""}</span></div>`;
const meta=(a,p,c,w,role="")=>`<div class="meta">${a?logo(a)+`<span>${AN[a]}${role}</span><span>·</span>`:""}<span>${p}</span><span>·</span><span>${c}</span>${w?`<span>·</span><span>等了 ${w}</span>`:""}</div>`;
// 请求卡：k 图标 种类；body 正文；foot 底部按钮；left 还剩几件
const card=({i="q",k,c="you",left=0,body,foot,close=1})=>`<div class="card"><div class="ch">${ic(i,c)}<span>${k}</span><span class="q">${left?`还剩 ${left} 件`:""}</span>${close?b(ic("x"),"ic"):""}</div><div class="cb">${body}</div>${foot||""}</div>`;
const foot=(h,...bs)=>`<div class="cf"><span class="h">${h}</span>${bs.join("")}</div>`;
const askf=(h,...bs)=>`<div class="cf ask" style="flex-wrap:wrap"><span class="h" style="flex-basis:100%">${h}</span><span style="flex:1"></span>${bs.join("")}</div>`;
const opt=(key,t,why,on,rec,then)=>`<div class="o ${on?"on":""}"><i></i><div><b>${key}</b> ${t}${rec?'<span class="rec">推荐</span>':""}</div>${why?`<small>${why}</small>`:""}${on&&then?`<small>选了以后：${then}</small>`:""}</div>`;
const own=(on,txt)=>`<div class="o ${on?"on":""}"><i></i><div>其他（自己写）</div>${on?`<div class="in f" style="grid-column:2">${txt}</div>`:""}</div>`;
const add=`<div class="in">补充一句（可不填），和选择一起发给代理</div>`;
const page=(t,lead,html)=>{document.title=t;document.body.innerHTML=`<div class="board"><h1>${t}</h1><p class="lead">${lead}</p>${html}</div>`;document.documentElement.dataset.h=Math.ceil(document.body.getBoundingClientRect().height)};
