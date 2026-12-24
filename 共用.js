// 三个方向共用。先加载定稿效果图的 ui.js，卡片零件和演示数据都用它的，不另画
const want=new URLSearchParams(location.search).get("theme"),mq=matchMedia("(prefers-color-scheme:dark)");
const theme=()=>document.documentElement.dataset.theme=want||(mq.matches?"dark":"light");theme();mq.addEventListener("change",theme);
const bt=(t,c,go)=>`<button class="b ${c}" data-go="${go}">${t}</button>`;
const leaf=`<svg viewBox="4 3 24 24" aria-hidden="true">${petal(1)}</svg>`;
const low=`<div class="ttl">新建目录 docs/对账单、新建文件 docs/对账单/说明.md</div><div class="why">导出规则改了三处，先把说明文档的位置建好，再往里写。</div>${meta("claude","pay","BE-01","2 分钟")}${risk("write","")}<div class="cmd">mkdir -p docs/对账单 && touch docs/对账单/说明.md</div>`;
const mg=`<div class="ttl">合并 BE-05 支付回调重试</div><div class="why">审查通过，1 条建议。你已验收。</div>${meta("claude","shop-mini","BE-05","2 小时 12 分")}`;
const CARDS={
 命令:(n=0)=>card({i:"term",k:"等你批准",left:n,close:0,body:low,foot:foot("",bt("拒绝","","拒绝"),bt("批准","p","下一张"))}),
 拒绝:(n=0)=>card({i:"term",k:"等你批准",left:n,close:0,body:low+`<div class="in f">不用单独建文档，写进 README 就行</div>`,foot:foot("代理这一轮结束后收到",bt("取消","","命令"),bt("拒绝","d","下一张"))}),
 回答:(n=0)=>card({k:"等你定",left:n,close:0,body:`<div class="ttl">订单列表的旧参数 page_no 还要兼容多久？</div><div class="why">旧版小程序还在用 page_no，新接口用 cursor。两套都留会多一层判断。</div>${meta("claude","shop-mini","BE-03","6 分钟")}<div class="opts">${opt("A","兼容到下个大版本","旧版小程序不用马上发版",1,1,"代理接着做")}${opt("B","这次就去掉","代码最简单，旧版小程序会报错")}${own()}</div>${add}`,foot:foot("",bt("按 A 回答","p","下一张"))}),
 合并:(n=0)=>card({i:"merge",k:"待合并",left:n,close:0,body:mg+`<div class="disc">${ic("rt")}合并内容</div>`,foot:foot("",bt("看合并内容","","展开"))}),
 展开:(n=0)=>card({i:"merge",k:"待合并",left:n,close:0,body:mg+`<div class="disc">${ic("dn")}合并内容</div><dl class="fact"><dt>PR</dt><dd>#41 支付回调重试</dd><dt>合到</dt><dd>main</dd><dt>CI</dt><dd>通过</dd><dt>审查</dt><dd>通过，没有必改。建议：重试次数写进配置</dd><dt>验收</dt><dd>你已通过</dd></dl><div class="lnk">在 PR 上看改动 ↗</div>`,foot:askf("看完了？确认后 BE-05 合进 main。",bt("取消","","合并"),bt("确认合并","p","下一张"))}),
 批准:()=>card({i:"list",k:"方案等你批准",close:0,body:`<div class="ttl">优惠券：领取、使用和过期</div><div class="why">分 2 批，共 5 张卡。批准后会建卡，并派出第一批。</div>${meta("","shop-mini","PLAN-07","25 分钟")}<div class="box"><b>第一批</b>\nBE-07 优惠券数据表和领取接口\nBE-08 下单时抵扣\n\n<b>第二批</b>\nFE-04 领券页\nFE-05 结算页选券\nBE-09 到期自动失效</div>`,foot:foot("",bt("退回","",""),bt("批准并派出第一批","p","下一张"))}),
 验收:()=>card({i:"check",k:"待验收",close:0,body:`<div class="ttl">验收 FE-01 购物车空状态和加载占位</div><div class="why">审查通过。看过 PR 或预览后再决定。</div>${meta("codex","shop-mini","FE-01","35 分钟")}<div class="lnk">打开 PR #42 ↗</div>`,foot:foot("",bt("退回修复","",""),bt("验收通过","p","下一张"))})};
