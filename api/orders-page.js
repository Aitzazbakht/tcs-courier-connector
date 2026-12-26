// Orders page: /orders/<CONNECTOR_KEY>
import { keyOk } from "../lib/auth.js";

export default function handler(req, res) {
  const key = new URL(req.url, "http://x").searchParams.get("key");
  if (!keyOk(key)) return res.status(403).send("Forbidden");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  res.status(200).send(PAGE.replace("__KEY__", JSON.stringify(key)));
}

// String.raw keeps backslashes in the browser script exactly as written.
const PAGE = String.raw`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#15211D">
<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Orders"><meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="apple-touch-icon" href="/pwa-icon-180.png"><link rel="icon" type="image/png" href="/pwa-icon-192.png">
<title>TCS Orders</title>
<script>try{var __t=localStorage.getItem("theme");if(__t==="light"||__t==="dark")document.documentElement.setAttribute("data-theme",__t);if(sessionStorage.getItem("splash"))document.documentElement.className="nosplash";else sessionStorage.setItem("splash","1")}catch(e){}</script>
<script>
(function(){
 var A={rose:["#ff7ba1","#2a0814","#c2395f","#ffffff","#ff9ebb","#a62e51"],coral:["#ff8f6b","#2b0e06","#cb4a2e","#ffffff","#ffb199","#b6361a"],green:["#5fd392","#06240f","#1a8752","#ffffff","#8fe3b3","#007443"],teal:["#3fd6cc","#04201e","#00847e","#ffffff","#7fe6df","#00706b"],ocean:["#7fb2f0","#07162b","#2563c9","#ffffff","#a6caf6","#1150b5"],graphite:["#c9cbd3","#1a1b20","#46474d","#ffffff","#e1e2e8","#36373d"]};
 function hex(c){c=c.replace("#","");return [parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]}
 function toHex(a){return "#"+a.map(function(v){v=Math.max(0,Math.min(255,Math.round(v)));return (v<16?"0":"")+v.toString(16)}).join("")}
 function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
 function lum(a){var f=function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(a[0])+0.7152*f(a[1])+0.0722*f(a[2])}
 var mem=null;
 function read(){if(mem)return mem;try{return JSON.parse(localStorage.getItem("mx:appearance")||"{}")}catch(e){return {}}}
 window.__mxRead=read; window.__mxSet=function(st){mem=st;try{localStorage.setItem("mx:appearance",JSON.stringify(st))}catch(e){}}; window.__mxAccents=A;
 function a2dark(key,st){if(key==="custom"&&/^#[0-9a-fA-F]{6}$/.test(st.custom||""))return st.custom;return (A[key]||A.rose)[0]}
 window.__mxApply=function(st){
  st=st||read(); var th=st.theme||"dark", sysDark=!!(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches), mode=th==="system"?(sysDark?"dark":"light"):th, r=document.documentElement;
  r.setAttribute("data-mx",mode); if(st.rail==="icons")r.classList.add("mx-rail"); else r.classList.remove("mx-rail");
  var key=st.accent||"rose", ax, ink, text;
  if(key==="custom"&&/^#[0-9a-fA-F]{6}$/.test(st.custom||"")){ax=st.custom; var rgb=hex(ax); ink=lum(rgb)>0.5?"#1a0f12":"#ffffff"; text=toHex(mix(rgb,mode==="dark"?[255,255,255]:[0,0,0],0.3));}
  else {var a=A[key]||A.rose; ax=mode==="dark"?a[0]:a[2]; ink=mode==="dark"?a[1]:a[3]; text=mode==="dark"?a[4]:a[5];}
  var c=hex(ax), hi=toHex(mix(c,[255,255,255],0.25)), deep=toHex(mix(c,[0,0,0],0.3));
  var set=function(k,v){r.style.setProperty(k,v)};
  set("--ax",ax);set("--ax-ink",ink);set("--ax-hi",hi);set("--ax-deep",deep);set("--ax-text",text);set("--ax-soft",ax+"24");set("--ax-edge",ax+"44");set("--ax-a1",ax+"55");set("--ax-a2",deep+"44");var o1=mode==="dark"?mix(hex(ax),[0,0,0],0.3):mix(hex(ax),[255,255,255],0.45), o5=mode==="dark"?mix(hex(ax),[0,0,0],0.42):mix(hex(ax),[255,255,255],0.65);
  set("--ax-orb1",toHex(o1)+(mode==="dark"?"80":"a8"));set("--ax-orb5",toHex(o5)+(mode==="dark"?"4d":"75"));set("--ax-ink2",ink);
  var dk=mode==="dark"?hex(ax):hex(a2dark(key,st)); set("--ax-mark-a",toHex(mix(dk,[0,0,0],0.14)));set("--ax-mark-b",toHex(mix(dk,[0,0,0],0.5)));
 };
 window.__mxApply();
 try{if(window.matchMedia)matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){if((read().theme||"dark")==="system")window.__mxApply()});}catch(e){}
})();
</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Urbanist:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#F2F4F3; --surface:#FFFFFF; --ink:#1C2826; --mute:#67736F; --line:#DCE2DF; --soft:#EAEEEC;
  --hh:68px;
  --pine:#2E6A4E; --pine-ink:#FFFFFF; --pine-soft:#E3EFE8;
  --rust:#B0502A; --rust-soft:#FBEDE6;
  --house:#1F5F8B; --house-soft:#E2EEF6; --herbs:#8A5A12; --herbs-soft:#F7EDD9;
}
@media (prefers-color-scheme:dark){:root{
  --bg:#121816; --surface:#1A2220; --ink:#E6ECE9; --mute:#93A09B; --line:#2C3633; --soft:#222B29;
  --pine:#6FC39A; --pine-ink:#0D1A14; --pine-soft:#1C3229;
  --rust:#F0946B; --rust-soft:#33221A;
  --house:#8CC4EA; --house-soft:#1A2B37; --herbs:#E5BE7A; --herbs-soft:#33291A;
}}
*{box-sizing:border-box}
[hidden]{display:none!important}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.5 Manrope,system-ui,-apple-system,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
button,input,select{font:inherit;color:inherit}
:focus-visible{outline:2px solid var(--pine);outline-offset:2px}
a{color:var(--pine)}
.wrap{max-width:1240px;margin:0 auto;padding:0 20px}

/* header */
header.top{background:#15211D;color:#E6ECE9;border-bottom:1px solid #0E1613;position:sticky;top:0;z-index:30;height:var(--hh)}
.bar{display:flex;align-items:center;gap:10px;padding:0 16px;height:var(--hh)}
.brandlink{display:flex;align-items:center;flex:none;text-decoration:none;color:inherit;border-radius:8px}
.brandlink:focus-visible{outline:2px solid #6FC39A}
header.top .icon-btn{width:42px;height:42px;padding:0;min-height:0;flex:none}
.brand{font-weight:800;font-size:17px;letter-spacing:-.01em;margin-right:auto;display:flex;align-items:center;gap:10px}
.brand span{color:#93A09B;font-weight:500;font-size:13px;margin-left:2px}
.logoimg{height:46px;width:auto;display:block;flex:none}
.logo{width:30px;height:30px;border-radius:9px;background:#6FC39A;color:#0D1A14;display:grid;place-items:center;font-style:normal;font-weight:800}
.btn.menu-btn{display:none}
header.top .bar .ctrl,header.top .bar .btn{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.16);color:#E6ECE9}
header.top .bar .ctrl:hover,header.top .bar .btn:hover{border-color:rgba(255,255,255,.4)}
header.top .switch{background:rgba(255,255,255,.22)}
header.top .ctrl[aria-checked="true"] .switch{background:#6FC39A}
.shell{display:flex;align-items:flex-start}
.content{flex:1;min-width:0}
.side{width:256px;flex:none;position:sticky;top:var(--hh);height:calc(100vh - var(--hh));overflow-y:auto;background:#1B2925;color:#C9D4CF;padding:14px 12px;border-right:1px solid #0E1613}
.sidehead{font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#7F8E88;padding:4px 12px 10px}
.scrim{display:none}
.dgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px}
.dcard{display:flex;flex-direction:column;justify-content:flex-start;text-align:left;width:100%;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px;cursor:pointer;color:inherit}
.dcard:hover{border-color:var(--pine)}
.dcard .dh{display:flex;align-items:center;justify-content:space-between;color:var(--mute);font-weight:700;font-size:13px;margin-bottom:6px}
.dcard .dv{font-size:34px;font-weight:800;letter-spacing:-.02em;line-height:1.15}
.dcard .dv.ok{color:var(--pine)}.dcard .dv.bad{color:var(--rust)}
.dcard .dl{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--mute);padding:3px 0;border-top:1px solid var(--soft)}
.dcard .dl:first-of-type{margin-top:10px}
.dcard .dl b{color:var(--ink);font-weight:700}
.dashempty{background:var(--surface);border:1px dashed var(--line);border-radius:14px;padding:60px 20px;text-align:center;color:var(--mute)}
.dashempty h2{margin:0 0 6px;color:var(--ink)}
.ctrl{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:999px;padding:5px 6px 5px 12px;background:var(--surface);cursor:pointer;white-space:nowrap}
.ctrl:hover{border-color:var(--mute)}
.switch{width:34px;height:20px;border-radius:999px;background:var(--line);position:relative;transition:background .15s;flex:none}
.switch::after{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .15s}
.ctrl[aria-checked="true"] .switch{background:var(--pine)}
.ctrl[aria-checked="true"] .switch::after{left:17px}
.btn{border:1px solid var(--line);background:var(--surface);border-radius:8px;padding:7px 12px;cursor:pointer;white-space:nowrap}
.btn:hover{border-color:var(--mute)}
.btn.primary{background:var(--pine);border-color:var(--pine);color:var(--pine-ink);font-weight:700}
.btn:disabled{opacity:.45;cursor:not-allowed}
.icon-btn{width:34px;height:34px;padding:0;display:grid;place-items:center;border-radius:50%}

/* sidebar menu */
nav.tabs{display:flex;flex-direction:column;gap:3px}
.tab{border:0;background:none;padding:10px 12px;cursor:pointer;color:#C9D4CF;border-radius:10px;display:flex;align-items:center;gap:12px;font-weight:600;text-align:left;width:100%}
.tab .tl{flex:1;min-width:0}
.tab .ti{flex:none;opacity:.85}
.tab:hover{background:rgba(255,255,255,.07)}
.tab b{font-size:12px;font-weight:700;background:rgba(255,255,255,.12);color:#E6ECE9;border-radius:999px;padding:1px 9px;line-height:1.6}
.tab[aria-selected="true"]{background:#6FC39A;color:#0D1A14}
.tab[aria-selected="true"] .ti{opacity:1}
.tab[aria-selected="true"] b{background:rgba(13,26,20,.16);color:#0D1A14}
.tab.alert b{background:var(--rust);color:#fff}

#log{min-height:20px;font-size:13px;color:var(--mute);padding:8px 0 0}

/* WhatsApp setup popover */
#waPanel{display:none;position:absolute;right:16px;top:calc(var(--hh) + 6px);width:min(380px,calc(100vw - 40px));background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;box-shadow:0 12px 32px rgba(28,40,38,.14);z-index:20}
tr.dup td{background:var(--rust-soft)}
tr.dup td:first-child{box-shadow:inset 3px 0 0 var(--rust)}
.dupnote{color:var(--rust)!important;font-weight:600}
#waPanel.open{display:block;color:var(--ink)}
#ctrlHold:not(:empty){display:flex;flex-direction:column;gap:8px;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--line)}
#ctrlHold .ctrl{justify-content:space-between;width:100%}
#waPanel h3{margin:0 0 4px;font-size:15px}
#waPanel p{margin:0 0 12px;color:var(--mute);font-size:13px}
#waPanel .row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}
#waPanel input{border:1px solid var(--line);border-radius:8px;padding:7px 10px;width:130px;background:var(--surface)}
#waOut{white-space:pre-wrap;font-size:12px;color:var(--mute);margin:8px 0 0;max-height:220px;overflow:auto}

/* panels */
main{padding:18px 0 40px}
.panel[hidden]{display:none}
.toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
.stats{margin-right:auto;color:var(--mute)}
.stats strong{color:var(--ink);font-weight:700}
.check{display:flex;align-items:center;gap:6px;color:var(--mute);cursor:pointer;white-space:nowrap}
.sheet{background:var(--surface);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse;min-width:920px}
th{font-size:12px;font-weight:600;color:var(--mute);text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);background:var(--surface)}
td{padding:11px 12px;border-bottom:1px solid var(--soft);vertical-align:top}
tr:last-child td{border-bottom:0}
tbody tr:hover td{background:color-mix(in srgb,var(--soft) 45%,transparent)}
.num{text-align:right;white-space:nowrap}
.sub{color:var(--mute);font-size:12.5px}
.order{font-weight:700}
.empty{padding:48px 16px;text-align:center;color:var(--mute)}
.note{color:var(--mute);font-size:13px;margin:0 0 12px}
.adgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:8px 0}
.adf{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--mute)}
.adf input{border:1px solid var(--line);border-radius:8px;padding:7px 10px;background:var(--surface);color:var(--ink)}

.badge{display:inline-block;white-space:nowrap;font-size:11px;font-weight:700;border-radius:5px;padding:1px 6px;margin-left:6px;vertical-align:1px}
.store-house{background:var(--house-soft);color:var(--house)}
.store-herbs{background:var(--herbs-soft);color:var(--herbs)}
.chip{display:inline-block;font-size:12px;font-weight:600;border-radius:6px;padding:2px 7px;margin:0 4px 4px 0}
.chip.ok{background:var(--pine);color:var(--pine-ink);font-weight:700}
.chip.bad{background:var(--rust-soft);color:var(--rust)}
.chip.wait{background:var(--soft);color:var(--mute)}
.flag{color:var(--rust);font-weight:700;font-size:12px}
.prepaid{color:var(--pine);font-weight:700;font-size:12px}
.link{border:0;background:none;color:var(--pine);padding:0;font-size:12.5px;font-weight:600;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.link.danger{color:var(--mute);margin-top:6px;font-weight:500;font-size:12px}
.link.danger:hover{color:var(--rust)}
.link:disabled{opacity:.5;cursor:default}
select{max-width:180px;padding:5px 6px;border:1px solid var(--line);border-radius:7px;background:var(--surface)}
select.bad,select.fuzzy{border:2px solid var(--rust)}

/* delivery report */
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:14px}
.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 14px}
.card .k{font-size:12px;color:var(--mute);font-weight:600}
.card .v{font-size:26px;font-weight:800;letter-spacing:-.02em;line-height:1.25}
.card .s{font-size:12.5px;color:var(--mute)}
.card.main{border-color:var(--pine)}
.card.main .v{color:var(--pine)}
.card.ret .v{color:var(--rust)}
.field{display:flex;align-items:center;gap:6px;color:var(--mute);white-space:nowrap}
.field input[type=date],.field input[type=search]{border:1px solid var(--line);border-radius:8px;padding:6px 9px;background:var(--surface);color:var(--ink)}
.seg{display:inline-flex;border:1px solid var(--line);border-radius:9px;background:var(--surface);overflow:hidden}
.seg button{border:0;background:transparent;color:var(--mute);padding:7px 12px;cursor:pointer;white-space:nowrap;font:inherit;border-right:1px solid var(--line)}
.seg button:last-child{border-right:0}
.seg button:hover{color:var(--ink);background:var(--soft)}
.seg button.on,.seg button[aria-pressed="true"]{background:var(--pine-soft);color:var(--pine);font-weight:700}
.field select{border:1px solid var(--line);border-radius:8px;padding:6px 9px;background:var(--surface);color:var(--ink);font:inherit}
.mkcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}
.mkcard{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px 14px;text-align:left;font:inherit;color:inherit}
.mkcard.click{cursor:pointer}.mkcard.click:hover{border-color:var(--pine)}.mkcard.on{border-color:var(--pine);background:var(--pine-soft)}
.mkcard .v{font-size:22px;font-weight:800;letter-spacing:-.02em;line-height:1.25}.mkcard .s{font-size:12.5px;color:var(--mute)}
#mkTable td.n,#mkTable th.n{text-align:right;white-space:nowrap}
#mkTable{min-width:760px}
.daterange{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--pine);border-radius:9px;background:var(--surface);padding:3px 4px 3px 10px}
.daterange input[type=date]{border:0;background:transparent;color:var(--ink);font:inherit;padding:4px 2px;outline:0}
.daterange .arr{color:var(--mute)}
.daterange:focus-within{box-shadow:0 0 0 3px var(--pine-soft)}
@media (max-width:560px){.seg{width:100%}.seg button{flex:1;padding:7px 6px}.daterange{width:100%;justify-content:space-between}}
.ratiobox{background:var(--pine-soft);border:1px solid var(--pine);border-radius:14px;padding:16px 20px;display:flex;align-items:center;gap:20px;flex-wrap:wrap;margin-bottom:14px}
.ratiobox .big{font-size:44px;font-weight:800;color:var(--pine);line-height:1}
.ratiobox p{margin:0;flex:1;min-width:220px}
.tgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:12px}
@media (max-width:820px){.tgrid{grid-template-columns:minmax(0,1fr)}}
.tbox{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:12px 14px;min-width:0}
.fold{margin-top:14px;border:1px solid var(--line);border-radius:10px;padding:0 12px;background:var(--surface)}
.fold>summary{cursor:pointer;font-weight:700;font-size:14px;padding:10px 0;color:var(--rust);list-style:none}
.fold>summary::before{content:"\25B8  "}
.fold[open]>summary::before{content:"\25BE  "}
.fold[open]{padding-bottom:10px}
.tbox h3{margin:0 0 8px;font-size:14px}
.tbox table,.lst table{min-width:0;width:100%;border-collapse:collapse;font-size:13px}
.tbox td,.tbox th{padding:5px 6px;border-bottom:1px solid var(--line);text-align:left}
.tbox th{color:var(--mute);font-weight:600}
.tbox td.n,.tbox th.n{text-align:right;white-space:nowrap}
.tbox tr.sum td{font-weight:800;border-bottom:0}
.tbox .sub{font-size:12px}
.lst details{background:var(--surface);border:1px solid var(--line);border-radius:12px;margin-bottom:8px;padding:8px 14px}
.lst summary{cursor:pointer;font-weight:700}
.lst table{min-width:0;width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}
.lst td{padding:5px 6px;border-top:1px solid var(--line);vertical-align:top}
.lst td.n{text-align:right;white-space:nowrap}
.btn.on{background:var(--pine-soft);border-color:var(--pine);font-weight:700}
.t-sm{min-width:1000px}
th[data-sort]{cursor:pointer;user-select:none;white-space:nowrap}
th[data-sort]:hover{color:var(--ink)}
.meter{height:6px;background:var(--soft);border-radius:3px;margin-top:5px;overflow:hidden;min-width:90px}
.meter i{display:block;height:100%;background:var(--pine)}
.charts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:14px}
.chart{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;min-width:0}
.chart h3{margin:0;font-size:14px;font-weight:700}
.chart .cap{margin:2px 0 12px;color:var(--mute);font-size:12.5px}
.donutwrap{display:flex;align-items:center;gap:22px;flex-wrap:wrap}
.donutwrap svg{flex:none}
.legend{display:grid;gap:9px;font-size:13px;flex:1;min-width:150px}
.legend div{display:flex;align-items:center;gap:8px}
.legend i{width:10px;height:10px;border-radius:3px;flex:none}
.legend b{margin-left:auto;padding-left:14px;font-weight:700}
.legend .sub{min-width:46px;text-align:right}
.hb.sw{grid-template-columns:200px minmax(0,1fr) auto}
.hb{display:grid;grid-template-columns:104px minmax(0,1fr) auto;align-items:center;gap:10px;margin:8px 0;font-size:13px}
.hl{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ht{position:relative;height:14px;background:var(--soft);border-radius:7px}
.ht>i{display:block;height:100%;border-radius:7px}
.ht .avg{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--ink);opacity:.5;border-radius:1px}
.hv{white-space:nowrap;font-weight:700;min-width:96px;text-align:right}
.hv small{color:var(--mute);font-weight:500}
.stk{display:flex;height:14px;border-radius:7px;overflow:hidden;gap:1px}
.stk i{display:block;height:100%;min-width:2px}
.c-del{background:var(--pine)}.c-ret{background:var(--rust)}.c-pro{background:var(--house)}
.key{display:flex;gap:14px;flex-wrap:wrap;color:var(--mute);font-size:12px;margin-top:10px}
.key span{display:flex;align-items:center;gap:6px}
.key i{width:10px;height:10px;border-radius:3px}
.chart.wide{grid-column:1/-1}
.sv{width:100%;height:auto;display:block;overflow:visible}
.sv text{font-size:11px;fill:var(--mute)}
.sv .g{stroke:var(--line);stroke-width:1}
.f-bk{fill:var(--house)}.f-del{fill:var(--pine)}.f-ret{fill:var(--rust)}.f-pro{fill:#5b7fd6}
.sv rect:hover{opacity:.75}
@media (max-width:820px){.hb.sw{grid-template-columns:120px minmax(0,1fr) auto}.charts{grid-template-columns:minmax(0,1fr)}.hb{grid-template-columns:84px minmax(0,1fr) auto}}
#tip{position:fixed;z-index:60;max-width:300px;background:var(--ink);color:var(--surface);font-size:12.5px;line-height:1.45;font-weight:500;padding:8px 11px;border-radius:8px;pointer-events:none;opacity:0;transform:translateY(2px);transition:opacity .12s,transform .12s;box-shadow:0 6px 18px rgba(0,0,0,.18)}
#tip.on{opacity:1;transform:none}
[data-tip]{cursor:help}
button[data-tip],a[data-tip],select[data-tip],input[data-tip],label[data-tip],.tab[data-tip]{cursor:pointer}
@media (max-width:640px){
  .wrap{padding:0 14px}
  #waPanel{right:14px}
}
@media (max-width:1100px){
  .bar{overflow-x:auto;scrollbar-width:none}
  .ctrl{flex:none}
}
@media (max-width:900px){
  .btn.menu-btn{display:grid}
  .side{position:fixed;left:0;top:var(--hh);z-index:40;transform:translateX(-100%);transition:transform .18s;width:260px}
  .side.open{transform:none}
  .scrim.on{display:block;position:fixed;inset:var(--hh) 0 0 0;background:rgba(0,0,0,.45);z-index:35}
  .brand{margin-right:auto;flex:none}
}
@media (max-width:720px){
  main{padding-bottom:calc(40px + env(safe-area-inset-bottom));overflow-x:hidden}
  input,select,textarea{font-size:16px}
  .btn{padding:9px 14px;min-height:40px}
  .btn.icon-btn{padding:0;min-height:0}
  .toolbar{gap:8px}
  table{min-width:0}
  /* wide tables become cards (set by labelTables) */
  table.cardt{min-width:0}
  table.cardt thead,table.cardt tr.hrow{display:none!important}
  table.cardt,table.cardt tbody{display:block;width:100%}
  table.cardt tr{display:block;padding:10px 12px;border-bottom:8px solid var(--bg)}
  table.cardt td{display:block;border:0;padding:5px 0;width:100%;text-align:left;font-size:14px}
  table.cardt td.num{text-align:left}
  table.cardt td::before{content:attr(data-label);display:block;color:var(--mute);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-bottom:1px}
  table.cardt td[data-label=""]::before,table.cardt td:not([data-label])::before{display:none}
  table.cardt td.empty{padding:16px 0;text-align:center}
  table.cardt tr.dup td:first-child{box-shadow:none}
  table.cardt tr.dup{box-shadow:inset 3px 0 0 var(--rust)}
  /* number tables (group results, city table): name on top, figures in two columns */
  table.cardn tr{display:grid;grid-template-columns:1fr 1fr;gap:2px 14px}
  table.cardn td:first-child{grid-column:1/-1;font-size:15px}
  table.cardn td{padding:3px 0}
  table.cardn td:first-child::before{display:none}
  table.cardn td.n,table.cardn td.num{text-align:left}
  .sheet,.tbox{overflow:hidden}
}
#bnav,#moreSheet,#p-menu{display:none}
@media (max-width:900px){
  #p-menu:not([hidden]){display:block}
  .mhello{padding:6px 4px 16px}
  .mh1{font-size:28px;font-weight:800;letter-spacing:-.02em;line-height:1.15}
  .mh2{color:var(--mute);font-size:14px;margin-top:4px}
  #menuGrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .mtile{display:flex;flex-direction:column;justify-content:space-between;gap:18px;min-height:132px;text-align:left;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:22px;padding:16px;cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent;transition:transform .12s ease}
  .mtile:active{transform:scale(.97)}
  .mtile .mi{width:44px;height:44px;border-radius:14px;background:var(--pine-soft);color:var(--pine);display:flex;align-items:center;justify-content:center}
  .mtile .mi svg{width:23px;height:23px}
  .mtile .ml{font-size:19px;font-weight:700;letter-spacing:-.01em;line-height:1.2}
  .mtile .ms{font-size:12.5px;color:var(--mute);margin-top:3px;font-weight:500}
  .mtile .mc{position:absolute;top:14px;right:14px;min-width:26px;height:26px;border-radius:13px;background:var(--soft);color:var(--ink);font-size:13px;font-weight:800;line-height:26px;text-align:center;padding:0 8px}
  .mtile .mc:empty{display:none}
  .mtile .mc.alert{background:var(--rust);color:#fff}
  .mtile.wide{grid-column:1/-1;min-height:0;flex-direction:row;align-items:center;justify-content:flex-start;gap:14px;padding:16px}
  .mtile.hero{background:#15211D;border-color:#15211D;color:#fff}
  .mtile.hero .mi{background:#6FC39A;color:#0D1A14}
  .mtile.hero .ms{color:#9FB0A9}
  .mtile.hero .mc{background:#2A3B35;color:#fff}
}
@media (max-width:900px){
  /* phone / small tablet: app-style layout with a bottom menu instead of the sidebar */
  .menu-btn,.btn.menu-btn,.side,.scrim,.scrim.on{display:none!important}
  main{padding-bottom:calc(96px + env(safe-area-inset-bottom))!important}
  #bnav{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:40;background:#15211D;border-top:1px solid #0E1613;padding:6px 6px calc(6px + env(safe-area-inset-bottom));justify-content:space-around;box-shadow:0 -6px 18px rgba(0,0,0,.18)}
  #bnav button{flex:1;min-width:0;border:0;background:none;color:#9FB0A9;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;border-radius:12px;font-size:10.5px;font-weight:700;position:relative;cursor:pointer}
  #bnav button svg{width:22px;height:22px}
  #bnav button[aria-selected="true"]{color:#0D1A14;background:#6FC39A}
  #bnav .bb{position:absolute;top:1px;left:50%;margin-left:6px;min-width:17px;height:17px;border-radius:9px;background:#3A4A44;color:#E6ECE9;font-size:10px;line-height:17px;text-align:center;padding:0 4px}
  #bnav button[aria-selected="true"] .bb{background:#0D1A14;color:#6FC39A}
  #bnav .bb.alert{background:var(--rust);color:#fff}
  #bnav .bb:empty,#bnav .bb[data-v="–"]{display:none}
  #moreSheet:not([hidden]){display:block;position:fixed;inset:0;z-index:60}
  #moreSheet .msback{position:absolute;inset:0;background:rgba(0,0,0,.5)}
  #moreSheet .mssheet{position:absolute;left:0;right:0;bottom:0;background:var(--surface);border-radius:20px 20px 0 0;padding:10px 14px calc(18px + env(safe-area-inset-bottom));max-height:78vh;overflow-y:auto;box-shadow:0 -10px 30px rgba(0,0,0,.3)}
  #moreSheet .mshead{font-weight:800;font-size:15px;padding:6px 6px 10px}
  #moreSheet .mssheet::before{content:"";display:block;width:40px;height:4px;border-radius:2px;background:var(--line);margin:0 auto 8px}
  #moreList button{display:flex;align-items:center;gap:14px;width:100%;border:0;background:none;padding:13px 8px;border-radius:12px;font-size:15px;font-weight:600;color:var(--ink);text-align:left;cursor:pointer}
  #moreList button:active{background:var(--soft)}
  #moreList button[aria-selected="true"]{background:var(--pine-soft);color:var(--pine)}
  #moreList button span.cnt:empty{display:none}
  #moreList button span.cnt{margin-left:auto;font-size:12px;font-weight:700;background:var(--soft);border-radius:999px;padding:1px 9px;color:var(--mute)}
  .seg{max-width:100%;overflow-x:auto;scrollbar-width:none}
  .seg button{flex:none}
  .dgrid{grid-template-columns:minmax(0,1fr)}
  .dcard .dv{font-size:30px}
  .panel>.toolbar:first-child{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:10px 12px}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
.stalerts{display:flex;flex-wrap:wrap;gap:8px}
.stchip{font-size:12px;padding:6px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--line);white-space:nowrap}
.stchip.out{background:var(--rust-soft);color:var(--rust);border-color:transparent}.stchip.low{background:var(--herbs-soft);color:var(--herbs);border-color:transparent}.stchip.ok{background:var(--pine-soft);color:var(--pine);border-color:transparent}
.sth{font-size:12px;text-transform:uppercase;letter-spacing:.07em;color:var(--mute);margin:14px 0 6px}
.stlist .strow{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;gap:6px 16px;align-items:center;padding:9px 14px;border-top:1px solid var(--line)}
.stlist .strow:first-child{border-top:0}
.stlist .stin{grid-template-columns:minmax(0,1fr) auto}
.stname{min-width:0;font-weight:600}
.stnum{text-align:right;white-space:nowrap;font-weight:600}.stnum small,.stname small{color:var(--mute);font-weight:400}
.stneg{color:var(--rust)}
.stalf{display:flex;flex-direction:column;gap:2px;font-size:11px;color:var(--mute)}
.stalf input,.stq{width:90px;text-align:right;border:1px solid var(--line);border-radius:8px;padding:5px 8px;background:var(--surface);color:var(--ink);font:inherit}
.stpill{font-size:11px;font-weight:700;text-transform:uppercase;padding:5px 8px;border-radius:5px;min-width:44px;text-align:center}
.stpill.ok{background:var(--pine-soft);color:var(--pine)}.stpill.low{background:var(--herbs-soft);color:var(--herbs)}.stpill.out{background:var(--rust-soft);color:var(--rust)}
.stalert{background:var(--herbs-soft);border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;margin-bottom:6px}
.stalert ul{margin:0;padding:0;list-style:none;display:grid;gap:5px}.stalert li{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.stalert em{font-style:normal;font-weight:700;font-size:12px}.stalert em.out{color:var(--rust)}.stalert em.low{color:var(--herbs)}
.stdet{display:block!important}.stdet summary{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 16px;align-items:center;cursor:pointer;list-style:none}
.stdet summary::-webkit-details-marker{display:none}
.stbom{margin:8px 0 2px;padding:0;list-style:none;display:grid;gap:4px;font-size:13px;color:var(--mute)}.stbom li{display:flex;justify-content:space-between;gap:12px}.stbom li.lim{color:var(--rust);font-weight:700}
.sttag{font-size:11px;font-weight:700;text-transform:uppercase;padding:3px 6px;border-radius:4px;background:var(--soft);margin-right:6px}
#stToast{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .2s;z-index:50}#stToast.show{opacity:1}
@media (max-width:560px){.stlist .strow{grid-template-columns:minmax(0,1fr) auto}}
/* ===== phone redesign (<=900px only; desktop untouched) ===== */
#phead{display:none}
@media (max-width:900px){
  :root{
    --m-s1:4px;--m-s2:8px;--m-s3:12px;--m-s4:16px;--m-s5:24px;
    --m-r1:10px;--m-r2:16px;--m-r3:22px;
    --m-t0:12px;--m-t1:14px;--m-t2:16px;--m-t3:22px;--m-t4:30px;
    --m-sh1:0 1px 2px rgba(28,40,38,.06),0 2px 8px rgba(28,40,38,.05);
    --m-sh2:0 8px 24px rgba(28,40,38,.14);
    --m-tap:44px;
    --mute:#566360;
    --hh:calc(68px + env(safe-area-inset-top));
    --m-bar:calc(64px + env(safe-area-inset-bottom));
    --m-amber:#8A5A12;--m-amber-soft:#F7EDD9;
  }
  body{font-size:var(--m-t1);-webkit-tap-highlight-color:transparent}
  header.top{padding-top:env(safe-area-inset-top)}
  header.top .bar{height:68px;padding-left:max(var(--m-s4),env(safe-area-inset-left));padding-right:max(var(--m-s4),env(safe-area-inset-right))}
  header.top .icon-btn{width:var(--m-tap);height:var(--m-tap)}
  .wrap{padding-left:max(var(--m-s4),env(safe-area-inset-left));padding-right:max(var(--m-s4),env(safe-area-inset-right))}
  main{padding-top:var(--m-s3)}
  #log:empty{display:none}
  #log{padding:var(--m-s2) var(--m-s3);margin-bottom:var(--m-s2);background:var(--surface);border:1px solid var(--line);border-radius:var(--m-r1);font-size:var(--m-t1)}
  .panel:not([hidden]){animation:mIn .2s ease-out both}
  @keyframes mIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}

  /* page header with back-to-menu */
  #phead:not([hidden]){display:flex;align-items:center;gap:var(--m-s2);position:sticky;top:var(--hh);z-index:25;margin:calc(-1*var(--m-s3)) calc(-1*var(--m-s4)) var(--m-s3);padding:var(--m-s2) var(--m-s4);background:color-mix(in srgb,var(--bg) 92%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
  #phead{margin-left:0}
  #pBack{display:inline-flex;align-items:center;gap:2px;min-height:var(--m-tap);padding:0 var(--m-s3) 0 var(--m-s2);border:0;background:var(--soft);color:var(--ink);border-radius:999px;font-weight:700;font-size:var(--m-t1);cursor:pointer;transition:transform .12s,background .12s}
  #pBack:active{transform:scale(.96);background:var(--line)}
  #pBack svg{width:20px;height:20px}
  #pTitle{margin:0;font-size:var(--m-t3);font-weight:800;letter-spacing:-.02em;line-height:1.2;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

  /* touch targets and form controls */
  .btn,.seg button,select,.field input[type=date],.field input[type=search],.daterange input[type=date],input[type=search],input[type=text],input[type=password],input[type=date],input[type=number]{min-height:var(--m-tap)}
  .btn{border-radius:var(--m-r1);padding:0 var(--m-s4);font-weight:600;transition:transform .12s,background .12s,border-color .12s}
  .btn:active,.seg button:active,.dcard:active,.mkcard.click:active{transform:scale(.97)}
  .btn.primary{box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 2px 6px rgba(46,106,78,.28)}
  select{max-width:none;border-radius:var(--m-r1);padding:0 var(--m-s3)}
  .field{flex-direction:column;align-items:stretch;gap:var(--m-s1);font-size:var(--m-t0);font-weight:700;color:var(--mute);flex:1 1 140px;min-width:0}
  .field input,.field select{width:100%;border-radius:var(--m-r1);font-size:16px;font-weight:500;color:var(--ink)}
  .check{min-height:var(--m-tap)}
  /* iOS gives date inputs a wide intrinsic width: make them shrink to their cell */
  input[type=date]{-webkit-appearance:none;appearance:none;display:block;width:100%;min-width:0;max-width:100%;text-align:left;background:var(--surface);margin:0}
  input[type=date]::-webkit-date-and-time-value{text-align:left;min-height:1.3em}
  input[type=date]::-webkit-calendar-picker-indicator{margin-left:auto}
  .field,.adf,.daterange,.toolbar>*{min-width:0}
  .field>input,.field>select,.adf>input{min-width:0;max-width:100%}
  .toolbar>.field,.toolbar>.adf{flex:1 1 calc(50% - var(--m-s2))}
  .toolbar>.btn{flex:1 1 auto}
  .daterange input[type=date]{width:auto;flex:1 1 0;min-width:0;background:transparent}
  .field:has(input[type=checkbox]){flex-direction:row;align-items:center;gap:var(--m-s2);min-height:var(--m-tap);flex:1 0 100%;font-size:var(--m-t1);font-weight:600;color:var(--ink)}
  .field input[type=checkbox]{width:22px;height:22px;min-height:0;flex:none}
  .link{min-height:var(--m-tap);display:inline-flex;align-items:center;padding:0 var(--m-s3);font-size:var(--m-t1)}
  .link.danger{margin-top:var(--m-s2);border:1px solid color-mix(in srgb,var(--rust) 45%,transparent);border-radius:var(--m-r1);color:var(--rust);text-decoration:none;font-weight:700;background:transparent;width:100%;justify-content:center}
  .link.danger:active{background:var(--rust-soft)}
  .toolbar{gap:var(--m-s2)}
  .toolbar input[type=search],.toolbar input[type=text]{width:100%;flex:1 0 100%;border-radius:var(--m-r1);font-size:16px}
  #p-blocked>.toolbar:first-child{position:sticky;top:calc(var(--hh) + 60px);z-index:20}
  .toolbar .stats{flex:1 0 100%;font-size:var(--m-t1)}
  .seg{display:flex;gap:var(--m-s2);border:0;background:none;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;padding:2px 0;margin:0 calc(-1*var(--m-s4));padding-left:var(--m-s4);padding-right:var(--m-s4);width:auto;max-width:none;flex:1 0 100%;scrollbar-width:none}
  .toolbar .seg{margin:0 calc(-1*var(--m-s3));padding-left:var(--m-s3);padding-right:var(--m-s3)}
  .seg::-webkit-scrollbar{display:none}
  .seg button{flex:none;border:1px solid var(--line);border-radius:999px;background:var(--surface);padding:0 var(--m-s4);color:var(--ink);font-weight:600;scroll-snap-align:start;border-right:1px solid var(--line)}
  .seg button:last-child{border-right:1px solid var(--line)}
  .seg button.on,.seg button[aria-pressed="true"]{background:var(--pine);color:var(--pine-ink);border-color:var(--pine);font-weight:700}
  .panel>.toolbar:first-child{border-radius:var(--m-r2);box-shadow:var(--m-sh1);padding:var(--m-s3)}
  .daterange{border-radius:var(--m-r1);min-height:var(--m-tap);padding:0 var(--m-s2) 0 var(--m-s3)}

  /* bottom bar */
  #bnav{padding:var(--m-s1) var(--m-s2) calc(var(--m-s1) + env(safe-area-inset-bottom));gap:var(--m-s1)}
  #bnav button{min-height:52px;font-size:var(--m-t0);gap:2px;padding:var(--m-s1) 2px;transition:transform .12s,background .12s}
  #bnav button:active{transform:scale(.94)}
  #bnav button svg{width:24px;height:24px}
  #bnav .bb{font-size:var(--m-t0);min-width:20px;height:20px;line-height:20px;top:0;margin-left:8px;border-radius:10px}
  main{padding-bottom:calc(var(--m-bar) + var(--m-s5))!important}

  /* menu launcher */
  .mhello{padding:var(--m-s2) var(--m-s1) var(--m-s4)}
  .mh1{font-size:var(--m-t4);line-height:1.15}
  .mh2{font-size:var(--m-t1)}
  #menuGrid{gap:var(--m-s3)}
  .mtile{border-radius:var(--m-r3);padding:var(--m-s4);box-shadow:var(--m-sh1);min-height:136px;transition:transform .12s,box-shadow .12s}
  .mtile .mi{border-radius:var(--m-r2)}
  .mtile .ml{font-size:var(--m-t2);font-weight:800}
  .mtile .ms{font-size:var(--m-t0);color:var(--mute)}
  .mtile.hero .ms{color:#B6C4BE}
  .mtile .mc{font-size:var(--m-t0);top:var(--m-s3);right:var(--m-s3)}
  .mtile[data-tab="problems"]{order:1}.mtile[data-tab="waiting"]{order:2}.mtile[data-tab="dashboard"]{order:3}
  .mtile[data-tab="abandoned"]{order:4}.mtile[data-tab="delivery"]{order:5}.mtile[data-tab="total"]{order:6}
  .mtile[data-tab="marketing"]{order:7}.mtile[data-tab="blocked"]{order:8}.mtile[data-tab="stock"]{order:9}.mtile[data-tab="setup"]{order:10}
  .mtile.attn{border-color:var(--rust);box-shadow:0 0 0 1px var(--rust),var(--m-sh1)}
  .mtile.attn .mi{background:var(--rust);color:#fff}
  .mtile.attn .ms{color:var(--rust);font-weight:700}
  .mtile[data-tab="problems"].attn .mc::after{content:" to fix"}.mtile[data-tab="waiting"].attn .mc::after{content:" waiting"}
  .mtile[data-tab="waiting"].attn{border-color:var(--m-amber);box-shadow:0 0 0 1px var(--m-amber),var(--m-sh1)}
  .mtile[data-tab="waiting"].attn .mi{background:var(--m-amber);color:#fff}
  .mtile[data-tab="waiting"].attn .ms{color:var(--m-amber)}
  .mtile[data-tab="waiting"].attn .mc{background:var(--m-amber);color:#fff}
  .mtile.attn .mc{background:var(--rust);color:#fff}
  .mtile:active{transform:scale(.97)}

  /* cards: tables become cards */
  .sheet{background:transparent;border:0;border-radius:0;overflow:visible!important}
  .sheet .scroll{overflow:visible}
  table.cardt tr{margin-bottom:var(--m-s3);padding:var(--m-s4);background:var(--surface);border:1px solid var(--line)!important;border-radius:var(--m-r2);box-shadow:var(--m-sh1);border-bottom-width:1px}
  table.cardt tr:last-child{margin-bottom:0}
  table.cardt td{padding:var(--m-s1) 0;font-size:var(--m-t1)}
  table.cardt td a{display:inline-flex;align-items:center;min-height:var(--m-tap);font-weight:600}
  table.cardt td::before{font-size:var(--m-t0);color:var(--mute);letter-spacing:.05em}
  table.cardt tbody tr:hover td{background:none}
  table.cardt tr.dup{box-shadow:inset 4px 0 0 var(--rust),var(--m-sh1);background:color-mix(in srgb,var(--rust-soft) 55%,var(--surface))}
  table.cardt tr.dup td{background:none}
  table.cardt .order,.order{font-size:var(--m-t2);font-weight:800}
  .badge{font-size:var(--m-t0);padding:2px var(--m-s2);border-radius:6px}
  .chip{font-size:var(--m-t0);padding:var(--m-s1) var(--m-s2);border-radius:999px;margin:0 var(--m-s1) var(--m-s1) 0;display:inline-flex;align-items:center;gap:var(--m-s1)}
  .chip::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;flex:none}
  .chip.ok{background:var(--pine-soft);color:var(--pine);font-weight:700}
  .chip.wait{color:var(--mute)}
  .sub{font-size:var(--m-t0);line-height:1.45}
  td.empty{border-radius:var(--m-r2)}
  table.cardt td.empty{padding:var(--m-s5) var(--m-s4);text-align:center;color:var(--mute);font-size:var(--m-t1)}
  .empty{background:var(--surface);border:1px dashed var(--line);border-radius:var(--m-r2)}
  td.empty.err{color:var(--rust);border-style:solid;border-color:var(--rust);background:var(--rust-soft)}
  td.empty.err::before{content:"Something went wrong";display:block!important;font-weight:800;color:var(--rust);font-size:var(--m-t2);margin-bottom:var(--m-s1);text-transform:none;letter-spacing:0}

  /* skeleton loader (class added by labelTables for Loading... cells) */
  td.empty.skel{color:transparent!important;position:relative;min-height:120px;height:120px;border-style:solid;
    background:linear-gradient(90deg,var(--soft) 0,color-mix(in srgb,var(--soft) 40%,var(--surface)) 50%,var(--soft) 100%) 0 0/200% 100%;animation:mShim 1.3s linear infinite}
  td.empty.skel::before{display:none!important}
  @keyframes mShim{to{background-position:-200% 0}}

  /* waiting orders */
  #pending tr{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:var(--m-s1) var(--m-s2);align-items:start}
  #pending tr td{grid-column:1/-1}
  #pending tr td:nth-child(1){grid-column:1;grid-row:1;padding:0}
  #pending tr td:nth-child(2){grid-column:2;grid-row:1}
  #pending tr td:nth-child(5){grid-column:3;grid-row:1;text-align:right;font-size:var(--m-t3);font-weight:800;letter-spacing:-.02em;width:auto}
  #pending tr td:nth-child(7){grid-row:2;grid-column:1/-1;padding:var(--m-s2) 0;border-top:1px solid var(--soft);margin-top:var(--m-s1)}
  #pending tr td:nth-child(3){grid-row:3}
  #pending tr td:nth-child(4){grid-row:4}
  #pending tr td:nth-child(6){grid-row:5}
  #pending tr td:nth-child(1)::before,#pending tr td:nth-child(2)::before,#pending tr td:nth-child(5)::before,#pending tr td:nth-child(7)::before{display:none}
  #pending td:nth-child(4) select{width:100%}
  .sel,#all{-webkit-appearance:none;appearance:none;width:var(--m-tap);height:var(--m-tap);margin:0;border:0;background:var(--mute);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='3.5' y='3.5' width='17' height='17' rx='4.5' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E") center/26px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='3.5' y='3.5' width='17' height='17' rx='4.5' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E") center/26px no-repeat}
  .sel:checked,#all:checked{background:var(--pine);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='2' y='2' width='20' height='20' rx='5.5'/%3E%3Cpath d='M7 12.5l3.2 3.2L17 8.8' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/26px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='2' y='2' width='20' height='20' rx='5.5'/%3E%3Cpath d='M7 12.5l3.2 3.2L17 8.8' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/26px no-repeat}
  .sel:disabled{opacity:.4}
  #p-waiting:not([hidden]){padding-bottom:calc(var(--m-tap) + var(--m-s5))}
  #p-waiting .toolbar{padding-bottom:var(--m-s3)}
  #pushAll,#pushSel{position:fixed;bottom:calc(var(--m-bar) + var(--m-s3));z-index:38;min-height:48px;box-shadow:var(--m-sh2)}
  #pushAll{right:max(var(--m-s4),env(safe-area-inset-right));padding:0 var(--m-s5)}
  #pushSel{left:max(var(--m-s4),env(safe-area-inset-left))}
  #pushSel:disabled{display:none}

  /* problems / carts / blocked rows */
  #problems tr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--m-s1) var(--m-s3);align-items:start}
  #problems tr td{grid-column:1/-1}
  #problems tr td:nth-child(1){grid-column:1;grid-row:1}
  #problems tr td:nth-child(4){grid-column:2;grid-row:1;text-align:right;width:auto}
  #problems tr td:nth-child(1)::before,#problems tr td:nth-child(2)::before,#problems tr td:nth-child(4)::before,#problems tr td:nth-child(5)::before,#problems tr td:nth-child(6)::before,#problems tr td:nth-child(7)::before{display:none}
  #problems tr td:nth-child(7) .btn{width:100%}
  #problems tr td:nth-child(7){padding-top:var(--m-s2);border-top:1px solid var(--soft);margin-top:var(--m-s1)}
  #abBody tr td:nth-child(5) .btn,#blocked tr td:nth-child(5) .btn{width:100%;margin-top:var(--m-s1)}
  #abBody tr td:nth-child(1)::before,#blocked tr td:nth-child(1)::before,#abBody tr td:nth-child(5)::before,#blocked tr td:nth-child(5)::before{display:none}

  /* dashboard */
  .dgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--m-s3)}
  .dcard{border-radius:var(--m-r2);padding:var(--m-s3) var(--m-s4);box-shadow:var(--m-sh1);transition:transform .12s;min-height:var(--m-tap)}
  .dcard .dh{font-size:var(--m-t0);margin-bottom:var(--m-s1);gap:var(--m-s1)}
  .dcard .dh span:last-child{display:none}
  .dcard .dv{font-size:var(--m-t4);line-height:1.1}
  .dcard .dl{font-size:var(--m-t0);gap:var(--m-s2);padding:var(--m-s1) 0;flex-wrap:nowrap;align-items:baseline}.dcard .dl span{min-width:0}.dcard .dl b{flex:none}
  .dcard .dl:first-of-type{margin-top:var(--m-s2)}
  #dGrid .dcard:nth-child(1),#dGrid .dcard:nth-child(2){grid-column:auto}
  #p-dashboard .toolbar{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--m-s2)}
  #p-dashboard .toolbar .seg,#p-dashboard .toolbar .sub,#p-dashboard #dRun{grid-column:1/-1}
  #p-dashboard #dMeta{font-size:var(--m-t0);color:var(--mute)}

  /* marketing: compact customer / order cards (was 760px wide with right-aligned cells) */
  #mkTable{min-width:0!important;width:100%}
  #mkTable tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px var(--m-s2);padding:var(--m-s3) var(--m-s4);margin-bottom:var(--m-s2)}
  #mkTable td,#mkTable td.n{grid-column:1/-1;padding:2px 0;text-align:left!important;white-space:normal!important;min-width:0;overflow-wrap:anywhere}
  #mkTable td::before{margin-bottom:0}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(1){font-size:var(--m-t0);font-weight:800;color:var(--mute)}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(1)::before{display:inline;content:"#"}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(2){font-size:var(--m-t2)}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(2)::before,#mkTable tr:has(>td:nth-child(9)) td:nth-child(3)::before,#mkTable tr:has(>td:nth-child(9)) td:nth-child(9)::before{display:none}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(3){color:var(--mute);padding-bottom:var(--m-s2)}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(n+4):nth-child(-n+6){grid-column:auto;background:var(--soft);border-radius:var(--m-r1);padding:var(--m-s2) var(--m-s3);font-weight:800;font-size:var(--m-t1)}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(n+4):nth-child(-n+6)::before{font-size:var(--m-t0);font-weight:700;letter-spacing:0;text-transform:none}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(7){display:flex;gap:var(--m-s2);align-items:baseline;padding-top:var(--m-s2)}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(7)::before{display:inline}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(8){color:var(--mute);font-size:var(--m-t0);line-height:1.4}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(8)::before{margin-bottom:2px}
  #mkTable tr:has(>td:nth-child(9)) td:nth-child(9){padding-top:var(--m-s1)}
  #mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(1){grid-column:1/3}
  #mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(5){grid-column:3;grid-row:1;font-weight:800;font-size:var(--m-t2);text-align:right!important}
  #mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(1)::before,#mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(5)::before{display:none}
  #mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(2){font-weight:700}
  #mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(2)::before,#mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(3)::before,#mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(6)::before{display:none}
  #mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(3){color:var(--mute)}
  #mkTable tr:has(>td:nth-child(6):last-child) td:nth-child(6){color:var(--mute);font-size:var(--m-t0)}
  /* cards & charts */
  .cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--m-s3)}
  .card{border-radius:var(--m-r2);box-shadow:var(--m-sh1);padding:var(--m-s3) var(--m-s4)}
  .card .v{font-size:var(--m-t3)}
  .card .k,.card .s{font-size:var(--m-t0)}
  .mkcards{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--m-s2)}
  .mkcard{border-radius:var(--m-r2);padding:var(--m-s3);box-shadow:var(--m-sh1)}
  .chart,.tbox,.ratiobox,.stalert{border-radius:var(--m-r2);box-shadow:var(--m-sh1)}
  .chart{padding:var(--m-s3)}
  .sv text{font-size:12px!important}
  .donutwrap svg text[font-size="11"]{font-size:12px}
  .hv small,.key{font-size:var(--m-t0)}
  .hb{grid-template-columns:96px minmax(0,1fr) auto}
  .hv{min-width:0}
  .donutwrap{gap:var(--m-s4)}
  .ratiobox .big{font-size:var(--m-t4)}
  .fold{border-radius:var(--m-r1)}
  .fold>summary{min-height:var(--m-tap);display:flex;align-items:center}
  .lst summary{min-height:var(--m-tap);display:flex;align-items:center}
  .lst details{border-radius:var(--m-r2)}
  th[data-sort]{min-height:var(--m-tap)}

  /* stock */
  .stchip{font-size:var(--m-t0);padding:var(--m-s2) var(--m-s3)}
  .stpill,.sttag{font-size:var(--m-t0)}
  .stalf{font-size:var(--m-t0)}
  .stalf input,.stq{min-height:var(--m-tap);font-size:16px}
  .stnum small,.stname small,small{font-size:var(--m-t0)}
  #stToast{bottom:calc(var(--m-bar) + var(--m-s3));font-size:var(--m-t1)}

  /* WhatsApp settings panel as bottom-safe popover */
  #waPanel{right:var(--m-s3);left:var(--m-s3);width:auto;top:calc(var(--hh) + var(--m-s2));border-radius:var(--m-r2);max-height:calc(100vh - var(--hh) - var(--m-bar) - 16px);overflow-y:auto;box-shadow:var(--m-sh2)}
  #ctrlHold .ctrl{min-height:var(--m-tap)}
  #tip{font-size:var(--m-t0)}

  :focus-visible{outline:3px solid var(--pine);outline-offset:2px}
}

@media (max-width:900px) and (prefers-reduced-motion:reduce){
  .panel:not([hidden]){animation:none}
  td.empty.skel{animation:none}
  .btn:active,.mtile:active,.dcard:active,#bnav button:active{transform:none}
}
@media (max-width:900px){main{overflow-x:clip}}
/* ===== phone: Setup tab and sales/profit report ===== */
@media (max-width:900px){
  #setupGate{margin:var(--m-s5) auto!important;padding:var(--m-s5)!important;border:1px solid var(--line);border-radius:var(--m-r3);background:var(--surface);box-shadow:var(--m-sh1)}
  #setupForm{flex-direction:column}
  #setupForm .btn{width:100%}
  #setupPin{text-align:center;font-size:22px!important;letter-spacing:.3em;border-radius:var(--m-r1)!important}
  #setupBody .toolbar{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--m-s2);align-items:end!important}
  #setupBody .toolbar .adf{font-weight:700;font-size:var(--m-t0)}
  #setupBody .toolbar .adf input{width:100%;font-size:16px;font-weight:500;color:var(--ink)}
  #setupBody .toolbar #prRun,#setupBody .toolbar #pfMeta{grid-column:1/-1}
  #setupBody .toolbar #prRun{min-height:48px}
  #setupBody .toolbar #pfMeta{margin:0!important;font-size:var(--m-t0)}
  #setupBody>.sheet{border:1px solid var(--line);border-radius:var(--m-r2)!important;background:var(--surface);box-shadow:var(--m-sh1);padding:var(--m-s4)!important}
  #setupBody>.sheet #prFetchAds{width:100%}
  #setupBody .adgrid{grid-template-columns:1fr;gap:var(--m-s3)}
  .adf{font-size:var(--m-t0);font-weight:700;color:var(--mute)}
  .adf input{min-height:var(--m-tap);font-size:16px;font-weight:500;border-radius:var(--m-r1)}
  #prBody>.note{background:var(--surface);border:1px dashed var(--line);border-radius:var(--m-r2);padding:var(--m-s5) var(--m-s4);text-align:center;font-size:var(--m-t1)}

  /* the report itself: themed, readable, no print styling */
  #prBody .pr{background:transparent;color:var(--ink);border:0;padding:0;font-size:var(--m-t1);line-height:1.5}
  #prBody .pr h1{font-size:var(--m-t3);color:var(--ink);letter-spacing:-.02em;line-height:1.2;margin:var(--m-s1) 0}
  #prBody .pr .sub{color:var(--mute);font-size:var(--m-t0);margin:0 0 var(--m-s4)}
  #prBody .pr h2{font-size:var(--m-t2);color:var(--pine);border:0;margin:var(--m-s5) 0 var(--m-s2);padding:0}
  #prBody .pr .note,#prBody .pr ul,#prBody .pr li{font-size:var(--m-t1);color:var(--mute)}
  #prBody .pr ul{margin:var(--m-s1) 0 var(--m-s3) var(--m-s4)}
  #prBody .pr li{margin:var(--m-s1) 0}
  #prBody .pr .muted{color:var(--mute)}
  #prBody .pr .note b,#prBody .pr .note strong{color:var(--ink)}
  /* KPI strip becomes cards, net profit first */
  #prBody .pr table.kpis{display:block;width:100%;margin:0 0 var(--m-s3);border-spacing:0}
  #prBody .pr table.kpis tbody{display:block}
  #prBody .pr table.kpis tr{display:grid;grid-template-columns:1fr 1fr;gap:var(--m-s2)}
  #prBody .pr td.kpi{display:block;width:auto;border:1px solid var(--line);background:var(--surface);border-radius:var(--m-r2);padding:var(--m-s3) var(--m-s4);box-shadow:var(--m-sh1)}
  #prBody .pr td.kpi small{font-size:var(--m-t0);color:var(--mute);font-weight:700}
  #prBody .pr td.kpi b{font-size:var(--m-t3);letter-spacing:-.02em;color:var(--ink)}
  #prBody .pr td.kpi:last-child{order:-1;grid-column:1/-1;border-color:var(--pine);background:var(--pine-soft)}
  #prBody .pr td.kpi:last-child b{font-size:var(--m-t4);color:var(--pine)}
  #prBody .pr td.kpi.neg{border-color:var(--rust);background:var(--rust-soft)}
  #prBody .pr td.kpi.neg b{color:var(--rust)}
  /* collapsible sections (phone only; built by prHtml) */
  #prBody .pr details.prfold{margin:var(--m-s3) 0;background:var(--surface);border:1px solid var(--line);border-radius:var(--m-r2);box-shadow:var(--m-sh1);padding:0 var(--m-s4)}
  #prBody .pr details.prfold>summary{display:flex;align-items:center;gap:var(--m-s2);min-height:52px;cursor:pointer;list-style:none;font-size:var(--m-t2);font-weight:800;color:var(--pine)}
  #prBody .pr details.prfold>summary::-webkit-details-marker{display:none}
  #prBody .pr details.prfold>summary::after{content:"";margin-left:auto;width:10px;height:10px;border-right:2.5px solid var(--mute);border-bottom:2.5px solid var(--mute);transform:rotate(45deg);transition:transform .15s}
  #prBody .pr details.prfold[open]>summary::after{transform:rotate(-135deg)}
  #prBody .pr details.prfold .prn{font-size:var(--m-t1);font-weight:700;color:var(--mute);background:var(--soft);border-radius:999px;padding:0 var(--m-s2)}
  #prBody .pr details.prfold[open]{padding-bottom:var(--m-s3)}
  #prBody .pr details.prfold table.cardt tr{background:var(--bg)}
  #prBody .pr table.cardt td:empty{display:none}
  /* report tables -> light cards */
  #prBody .pr th,#prBody .pr td{font-size:var(--m-t1)}
  #prBody .pr table:not(.cardt):not(.kpis) th{background:var(--soft);color:var(--ink);padding:var(--m-s2) var(--m-s3)}
  #prBody .pr table:not(.cardt):not(.kpis) td{padding:var(--m-s2) var(--m-s3);border-bottom:1px solid var(--line);color:var(--ink);background:transparent!important}
  #prBody .pr table:not(.cardt):not(.kpis){background:var(--surface);border:1px solid var(--line);border-radius:var(--m-r2);overflow:hidden}
  #prBody .pr table{margin:0 0 var(--m-s2)}
  #prBody .pr table.cardt tr{margin-bottom:var(--m-s2);padding:var(--m-s3) var(--m-s4);box-shadow:none;display:grid;grid-template-columns:1fr 1fr;gap:var(--m-s1) var(--m-s4)}
  #prBody .pr table.cardt td{background:transparent!important;border:0;padding:var(--m-s1) 0;font-size:var(--m-t1);color:var(--ink);text-align:left;white-space:normal}
  #prBody .pr table.cardt td:first-child{grid-column:1/-1;font-weight:800;font-size:var(--m-t2)}
  #prBody .pr table.cardt:not(.cardn) td:not(.n){grid-column:1/-1}
  #prBody .pr table.cardt td::before{font-size:var(--m-t0);color:var(--mute)}
  #prBody .pr table.cardt td:first-child::before{display:none}
  #prBody .pr table.cardt tr.tot{background:var(--pine-soft);border-color:var(--pine)!important}
  #prBody .pr table.cardt tr.tot td{font-weight:800}
  #prBody .pr table.cardt td .muted{display:block;font-size:var(--m-t0)}
  /* three-column money tables (item | PKR | detail): amount beside the item, detail underneath */
  #prBody .pr table.cardt tr:has(>td:nth-child(3):last-child){grid-template-columns:minmax(0,1fr) auto;gap:var(--m-s1) var(--m-s3);align-items:baseline}
  #prBody .pr table.cardt tr:has(>td:nth-child(3):last-child) td:first-child{grid-column:1;font-size:var(--m-t1)}
  #prBody .pr table.cardt tr:has(>td:nth-child(3):last-child) td:nth-child(2){grid-column:2;text-align:right;font-weight:800;font-size:var(--m-t2);white-space:nowrap}
  #prBody .pr table.cardt tr:has(>td:nth-child(3):last-child) td:nth-child(3){grid-column:1/-1;color:var(--mute);font-size:var(--m-t0);padding-top:0}
  #prBody .pr table.cardt tr:has(>td:nth-child(3):last-child) td:nth-child(3):empty{display:none}
  #prBody .pr table.cardt tr:has(>td:nth-child(3):last-child) td::before{display:none}
  /* charts: horizontal scroll when many days, themed text, 12px labels */
  #prBody .pr .keep{min-width:0}
  #prBody .pr .prsc{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:0 calc(-1*var(--m-s4));padding:0 var(--m-s4);scrollbar-width:thin}
  #prBody .pr svg text{font-size:12px!important;fill:var(--mute)}
  #prBody .pr svg line{stroke:var(--line)}
  #prBody .pr svg line[stroke="#555"]{stroke:var(--mute)}
  #prBody .pr .keep>svg,#prBody .pr .prsc svg{background:var(--surface);border:1px solid var(--line);border-radius:var(--m-r2);padding:var(--m-s2) 0}
}
/* ===== phone v2: soft pastel bento (<=900px only; desktop untouched) ===== */
.dbars,.pfilt,#pSheet,.mribbon,.mtop,.dhd{display:none}
@media (max-width:900px){
  :root{
    --b-bg1:#F4F1FA;--b-bg2:#FBF6EC;--b-card:#FFFFFF;--b-soft:#F1EEF8;
    --b-lav:#D9D2F7;--b-lav-ink:#4B3FA3;--b-but:#FBE8B0;--b-but-ink:#7A5A00;
    --b-dark:#17171C;--b-dark-ink:#FFFFFF;--b-ink:#1C1B22;--b-mute:#6B6878;
    --b-ok:#2F7F55;--b-ok-bg:#DDF1E6;--b-warn:#8A5A00;--b-warn-bg:#FBEBC4;--b-bad:#C4372F;--b-bad-bg:#FCE3E0;
    --b-line:rgba(40,30,90,.10);
    --b-sh:0 8px 24px rgba(40,30,90,.08);--b-sh2:0 12px 32px rgba(40,30,90,.16);
    --b-r1:16px;--b-r2:24px;--b-r3:28px;--b-pill:999px;
    --b-bar:calc(76px + env(safe-area-inset-bottom));
    --bg:var(--b-bg1);--surface:var(--b-card);--ink:var(--b-ink);--mute:var(--b-mute);--line:var(--b-line);--soft:var(--b-soft);
    --pine:var(--b-ok);--pine-ink:#fff;--pine-soft:var(--b-ok-bg);--rust:var(--b-bad);--rust-soft:var(--b-bad-bg);
    --herbs:var(--b-warn);--herbs-soft:var(--b-warn-bg);
    --m-r2:var(--b-r2);--m-r1:var(--b-r1);--m-r3:var(--b-r3);--m-sh1:var(--b-sh);--m-sh2:var(--b-sh2);--m-bar:var(--b-bar);
    --m-amber:var(--b-but-ink);--m-amber-soft:var(--b-but);
  }
  html{background:var(--b-bg2)}
  body{background:linear-gradient(180deg,var(--b-bg1) 0,var(--b-bg2) 100%) no-repeat;background-color:var(--b-bg2);min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",Roboto,system-ui,sans-serif;font-size:15px;color:var(--b-ink)}
  header.top{background:var(--b-dark);border-bottom:0}
  header.top .icon-btn{border-radius:50%;background:rgba(255,255,255,.1);border-color:transparent}
  main{padding-bottom:calc(var(--b-bar) + 28px)!important}
  #log{background:var(--b-card);border:0;box-shadow:var(--b-sh);border-radius:var(--b-r1)}

  /* app bar */
  #phead:not([hidden]){display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:var(--m-s2);align-items:center;margin:calc(-1*var(--m-s3)) calc(-1*var(--m-s4)) var(--m-s3);padding:var(--m-s3) var(--m-s4);background:color-mix(in srgb,var(--b-bg1) 88%,transparent);border-bottom:0}
  #pBack,#pMore{width:48px;height:48px;min-height:48px;padding:0;border:0;border-radius:50%;background:var(--b-card);color:var(--b-ink);box-shadow:var(--b-sh);display:inline-grid;place-items:center;font-size:0;cursor:pointer;transition:transform .15s}
  #pBack svg,#pMore svg{width:22px;height:22px}
  #pBack:active,#pMore:active{transform:scale(.92);background:var(--b-soft)}
  #pTitle{text-align:center;font-size:19px;font-weight:700;letter-spacing:-.01em;color:var(--b-ink)}
  #pSheet:not([hidden]){display:block;position:fixed;inset:0;z-index:80}
  .psback{position:absolute;inset:0;background:rgba(20,18,40,.45);animation:mFade .18s ease-out}
  .psbody{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));background:var(--b-card);border-radius:var(--b-r3);padding:12px 16px 16px;box-shadow:var(--b-sh2);animation:mUp .2s ease-out}
  .psgrab{width:44px;height:5px;border-radius:3px;background:var(--b-line);margin:0 auto 8px}
  .psbody button{display:flex;align-items:center;width:100%;min-height:56px;border:0;background:none;border-radius:var(--b-r1);font-size:17px;font-weight:600;color:var(--b-ink);text-align:left;padding:0 12px;cursor:pointer}
  .psbody button:active{background:var(--b-soft)}
  @keyframes mFade{from{opacity:0}to{opacity:1}}
  @keyframes mUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}

  /* floating bottom bar */
  #bnav{left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));padding:6px;border:0;border-radius:var(--b-pill);background:color-mix(in srgb,var(--b-card) 92%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:var(--b-sh2);justify-content:space-between;gap:2px}
  #bnav button{min-height:52px;border-radius:var(--b-pill);color:var(--b-mute);font-size:12px;font-weight:600;transition:background .18s,color .18s,transform .15s}
  #bnav button[aria-selected="true"]{background:var(--b-dark);color:var(--b-dark-ink)}
  #bnav .bb{background:var(--b-lav);color:var(--b-lav-ink);right:auto;border:2px solid var(--b-card)}
  #bnav button[aria-selected="true"] .bb{background:var(--b-lav);color:var(--b-lav-ink);border-color:var(--b-dark)}
  #bnav .bb.alert{background:var(--b-bad);color:#fff}

  /* menu */
  #p-menu{position:relative;overflow:visible}
  .mribbon{display:block;position:absolute;top:-24px;right:-40px;width:340px;height:120px;color:var(--b-lav);opacity:.7;pointer-events:none;z-index:0}
  #p-menu>*:not(.mribbon){position:relative;z-index:1}
  .mtop{display:flex;align-items:center;justify-content:space-between;padding:0 0 var(--m-s4)}
  .mstore{display:inline-flex;align-items:center;gap:var(--m-s2);min-height:44px;padding:0 var(--m-s4) 0 var(--m-s3);border-radius:var(--b-pill);background:var(--b-card);box-shadow:var(--b-sh);font-weight:600;font-size:15px;color:var(--b-ink)}
  .mstore i{width:26px;height:26px;border-radius:50%;background:var(--b-dark);display:inline-block}
  .mavatar{width:48px;height:48px;border-radius:50%;background:var(--b-lav);color:var(--b-lav-ink);display:grid;place-items:center;font-weight:800;font-size:18px;box-shadow:var(--b-sh)}
  .mhello{padding:var(--m-s2) 0 var(--m-s4)}
  .mh1{font-size:34px;font-weight:600;letter-spacing:-.03em;line-height:1.1;color:var(--b-ink)}
  .mh2{font-size:15px;color:var(--b-mute);margin-top:var(--m-s2)}
  #menuGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--m-s3);grid-auto-rows:auto}
  .mtile{border:0;border-radius:var(--b-r2);padding:var(--m-s4);min-height:120px;box-shadow:none;gap:var(--m-s3);color:var(--b-ink);background:var(--b-card)}
  .mtile .mi{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.7);color:inherit}
  .mtile .ml{font-size:17px;font-weight:600;letter-spacing:-.01em}
  .mtile .ms{font-size:13px;color:inherit;opacity:.78;font-weight:500}
  .mtile.mt-lav{background:var(--b-lav);color:var(--b-lav-ink)}
  .mtile.mt-but{background:var(--b-but);color:var(--b-but-ink)}
  .mtile.mt-white{background:var(--b-card);color:var(--b-ink)}
  .mtile.mt-white .mi{background:var(--b-soft);color:var(--b-lav-ink)}
  .mtile.mt-dark,.mtile.hero{background:var(--b-dark);color:var(--b-dark-ink);border:0}
  .mtile.mt-dark .mi,.mtile.hero .mi{background:rgba(255,255,255,.14);color:#fff}
  .mtile.mt-dark .ms,.mtile.hero .ms{color:#fff;opacity:.75}
  .mtile .mc{background:rgba(255,255,255,.78);color:inherit;border-radius:var(--b-pill);font-size:14px;font-weight:800;min-width:30px;height:30px;line-height:30px}
  .mtile.mt-tall{grid-row:span 2;min-height:252px;justify-content:space-between}
  .mtile.mt-tall .mc{position:static;order:-1;align-self:flex-start;background:none;min-width:0;padding:0;height:auto;line-height:1;font-size:56px;font-weight:600;letter-spacing:-.04em}
  .mtile.mt-tall .mc:empty{display:none}
  .mtile[data-tab="waiting"]{order:1}.mtile[data-tab="problems"]{order:2}.mtile[data-tab="dashboard"]{order:3}
  .mtile[data-tab="abandoned"]{order:4}.mtile[data-tab="marketing"]{order:5}.mtile[data-tab="delivery"]{order:6}
  .mtile[data-tab="total"]{order:7}.mtile[data-tab="blocked"]{order:8}.mtile[data-tab="stock"]{order:9}.mtile[data-tab="setup"]{order:10}
  .mtile.mt-dark,.mtile[data-tab="dashboard"]{grid-column:2;min-height:120px}
  .mtile[data-tab="sales"]{order:97}.mtile[data-tab="waord"]{order:98}.mtile[data-tab="setup"]{order:99}
  .mtile.wide{grid-column:1/-1;min-height:0}
  .mtile.attn,.mtile[data-tab="waiting"].attn{box-shadow:none;border:0}
  .mtile.attn .mi,.mtile[data-tab="waiting"].attn .mi{background:rgba(255,255,255,.78);color:inherit}
  .mtile.attn .ms,.mtile[data-tab="waiting"].attn .ms{color:inherit;font-weight:700}
  .mtile.attn .mc{background:var(--b-bad);color:#fff}
  .mtile[data-tab="waiting"].attn .mc{background:none;color:inherit}
  .mtile[data-tab="problems"].attn .mc::after{content:" to fix"}
  .mtile[data-tab="waiting"].attn .mc::after{content:" waiting";font-size:15px;font-weight:600;letter-spacing:0}
  .mtile:active{transform:scale(.97)}
  .msec{display:flex;align-items:baseline;justify-content:space-between;margin:var(--m-s5) 0 var(--m-s2)}
  .msec h2{margin:0;font-size:20px;font-weight:600;letter-spacing:-.01em}
  .mall{border:0;background:none;color:var(--b-mute);font-size:15px;font-weight:600;min-height:44px;padding:0 var(--m-s2);cursor:pointer}
  #mRecent{display:grid;gap:var(--m-s2)}
  .mrow{display:flex;align-items:center;gap:var(--m-s3);width:100%;min-height:64px;border:0;border-radius:var(--b-r2);background:var(--b-card);padding:var(--m-s2) var(--m-s4) var(--m-s2) var(--m-s2);text-align:left;color:var(--b-ink);font-size:15px;cursor:pointer;box-shadow:var(--b-sh);transition:transform .15s}
  .mrow:active{transform:scale(.98)}
  .mri{width:48px;height:48px;border-radius:50%;background:var(--b-lav);color:var(--b-lav-ink);display:grid;place-items:center;flex:none}
  .mrow:nth-child(2n) .mri{background:var(--b-but);color:var(--b-but-ink)}
  .mri svg{width:22px;height:22px}
  .mrt{flex:1;min-width:0;font-weight:500}
  .mrt b{font-weight:800;font-size:17px}
  .mrt b:empty{display:none}
  .mrg{font-size:24px;color:var(--b-mute)}

  /* controls */
  .panel>.toolbar:first-child,.toolbar{border-radius:var(--b-r3)}
  .panel>.toolbar:first-child{background:var(--b-card);border:0;box-shadow:var(--b-sh);padding:var(--m-s4)}
  .field,.adf{font-size:15px;font-weight:600;color:var(--b-ink);gap:var(--m-s2)}
  .field input,.field select,.adf input,select,input[type=search],input[type=text],input[type=password],input[type=number],input[type=date]{min-height:48px;border:0!important;border-radius:var(--b-r1);background:var(--b-soft)!important;color:var(--b-ink);font-size:16px;padding:0 var(--m-s4);box-shadow:none}
  input[type=date]{padding:0 var(--m-s3)}
  select{padding-right:var(--m-s4)}
  .daterange{border:0;background:var(--b-soft);border-radius:var(--b-r1);min-height:48px}
  .field:has(input[type=checkbox]){min-height:48px}
  .btn{min-height:48px;border:0;border-radius:var(--b-pill);background:var(--b-lav);color:var(--b-lav-ink);font-weight:700;font-size:15px;padding:0 var(--m-s5);box-shadow:none}
  .btn:hover{border-color:transparent}
  .btn.primary{min-height:52px;background:var(--b-dark);color:var(--b-dark-ink);box-shadow:0 8px 20px rgba(23,23,28,.22);font-size:16px}
  .btn.on{background:var(--b-dark);color:var(--b-dark-ink)}
  .btn:disabled{opacity:.4}
  .btn.icon-btn{border-radius:50%}
  .toolbar>.btn.primary{flex:1 1 100%}
  .seg{border:0}
  .seg button{border:0!important;background:var(--b-card);color:var(--b-ink);border-radius:var(--b-pill);box-shadow:var(--b-sh);min-height:44px;font-weight:600;transition:background .18s,color .18s}
  .seg button.on,.seg button[aria-pressed="true"]{background:var(--b-dark);color:var(--b-dark-ink)}
  .link{color:var(--b-lav-ink);font-weight:700}
  .link.danger{border:0;background:none;color:var(--b-bad);font-weight:700;font-size:15px;width:auto;min-height:48px;justify-content:flex-start;padding:0 var(--m-s3);margin-top:0;border-radius:var(--b-pill)}
  .link{font-size:15px}
  .link.danger:active{background:var(--b-bad-bg)}
  .stats{color:var(--b-mute)}

  /* containers */
  .sheet,.tbox,.chart,.card,.mkcard,.stalert,.ratiobox,.lst details,.fold,#setupBody>.sheet,#log{border:0;border-radius:var(--b-r2);box-shadow:var(--b-sh);background:var(--b-card)}
  .sheet{background:transparent;box-shadow:none}
  table.cardt tr{border:0!important;border-radius:var(--b-r2);box-shadow:var(--b-sh);background:var(--b-card);padding:var(--m-s4)}
  table.cardt td::before{color:var(--b-mute);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
  table.cardt td{font-size:15px}
  .note{color:var(--b-mute);font-size:15px}
  .sub{color:var(--b-mute);font-size:14px}
  details.howto{background:var(--b-card);border-radius:var(--b-r2);box-shadow:var(--b-sh);padding:0 var(--m-s4);margin:var(--m-s3) 0}
  details.howto>summary{min-height:52px;display:flex;align-items:center;cursor:pointer;list-style:none;font-weight:700;color:var(--b-lav-ink)}
  details.howto>summary::-webkit-details-marker{display:none}
  details.howto>summary::after{content:"";margin-left:auto;width:9px;height:9px;border-right:2.5px solid var(--b-mute);border-bottom:2.5px solid var(--b-mute);transform:rotate(45deg);transition:transform .18s}
  details.howto[open]>summary::after{transform:rotate(-135deg)}
  details.howto>.note{margin:0 0 var(--m-s4)}

  /* chips: pastel + dot + text */
  .chip{border-radius:var(--b-pill);font-size:13px;font-weight:700;padding:5px 12px;background:var(--b-soft);color:var(--b-mute)}
  .chip.ok{background:var(--b-ok-bg);color:var(--b-ok)}
  .chip.bad{background:var(--b-bad-bg);color:var(--b-bad)}
  .chip.wait{background:var(--b-lav);color:var(--b-lav-ink)}
  .badge{border-radius:var(--b-pill);padding:2px 10px;font-size:12px}
  .store-house{background:var(--b-lav);color:var(--b-lav-ink)}
  .store-herbs{background:var(--b-but);color:var(--b-but-ink)}

  /* record cards */
  .sel,#all{border-radius:50%;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='8.5' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E") center/28px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='8.5' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E") center/28px no-repeat;background:var(--b-mute)}
  .sel:checked,#all:checked{background:var(--b-dark);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M7.5 12.5l3 3L16.5 9' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/28px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M7.5 12.5l3 3L16.5 9' fill='none' stroke='white' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/28px no-repeat}
  #pending tr td:nth-child(3){grid-row:2;font-weight:700;font-size:16px}
  #pending tr td:nth-child(3) .sub{font-weight:500}
  #pending tr td:nth-child(7){grid-row:5;border-top:0;margin-top:var(--m-s2);padding:var(--m-s2) 0 0}
  #pending tr td:nth-child(4){grid-row:3}
  #pending tr td:nth-child(6){grid-row:4}
  #pending tr td:nth-child(5){font-size:22px;color:var(--b-ink)}
  #pending tr td:nth-child(2){font-weight:800;font-size:17px}
  #pending tr td:nth-child(2) .sub{font-weight:500}
  table.cardt tr.dup{box-shadow:var(--b-sh);background:var(--b-card);outline:2px solid var(--b-bad-bg);outline-offset:-2px}
  #pushAll,#pushSel{bottom:calc(var(--b-bar) + 8px);min-height:52px;box-shadow:0 10px 26px rgba(23,23,28,.3)}
  #pushSel{background:var(--b-card);color:var(--b-ink)}
  #problems tr td:nth-child(2){font-weight:700;font-size:16px}
  #problems tr td:nth-child(2) .sub{font-weight:500}
  #problems tr td:nth-child(7){border-top:0}
  #problems tr td:nth-child(7) .btn,#abBody tr td:nth-child(5) .btn,#blocked tr td:nth-child(5) .btn{width:100%;min-height:48px}
  #abBody tr td:nth-child(1){font-size:17px}
  #abBody tr td:nth-child(5) .btn:first-child:not(:only-child){background:var(--b-dark);color:var(--b-dark-ink)}
  #blocked tr td:nth-child(2){font-weight:700}
  .retry{display:flex;align-items:center;justify-content:center;margin:var(--m-s4) auto 0}
  .toolbar>details.howto{flex:1 1 100%;margin:0;background:var(--b-soft);box-shadow:none}
  .legend .sub{min-width:0}

  /* dashboard bento */
  #p-dashboard .toolbar{background:none!important;box-shadow:none!important;padding:0!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
  #p-dashboard .toolbar .seg{order:-1}
  #p-dashboard .toolbar .field input{background:var(--b-card)!important;box-shadow:var(--b-sh)}
  #p-dashboard #dRun{box-shadow:none}
  .dgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--m-s3);margin-top:var(--m-s3)}
  .dcard{border:0;border-radius:var(--b-r2);padding:var(--m-s4);box-shadow:none;background:var(--b-card);min-height:140px}
  .dcard .dh{color:inherit;opacity:.8;font-size:14px;font-weight:600}
  .dcard .dv{font-size:40px;font-weight:600;letter-spacing:-.03em;color:inherit}
  .dcard .dv.ok,.dcard .dv.bad{color:inherit}
  .dcard .dl{border-top:0;color:inherit;opacity:.85;font-size:13px;padding:2px 0}
  .dcard .dl b{color:inherit;font-weight:700}
  #dGrid .dcard:nth-child(1){order:3;background:var(--b-but);color:var(--b-but-ink)}
  #dGrid .dcard:nth-child(2){order:1;grid-column:1/-1;background:var(--b-dark);color:var(--b-dark-ink);min-height:200px}
  #dGrid .dcard:nth-child(3){order:2;background:var(--b-lav);color:var(--b-lav-ink)}
  #dGrid .dcard:nth-child(4){order:4;background:var(--b-card);color:var(--b-ink)}
  #dGrid .dcard:nth-child(5){order:5;background:var(--b-lav);color:var(--b-lav-ink)}
  #dGrid .dcard:nth-child(6){order:6;background:var(--b-card);color:var(--b-ink)}
  #dGrid .dcard:nth-child(7){order:7;background:var(--b-but);color:var(--b-but-ink)}
  #dGrid .dcard:nth-child(2) .dv{font-size:56px}
  #dGrid .dcard:nth-child(2) .dh span:last-child{display:inline;opacity:.7}
  #dGrid .dcard:nth-child(2) .dl{display:inline-flex;width:calc(50% - 6px);gap:var(--m-s2);font-size:14px}
  .dbars{display:flex;gap:4px;height:14px;margin:var(--m-s3) 0 var(--m-s2)}
  .dbars i{display:block;border-radius:var(--b-pill);min-width:6px}
  .dbars .bd{background:#7FD6A6}.dbars .br{background:#F2918A}.dbars .bp{background:var(--b-lav)}

  /* report cards and charts */
  .cards .card:nth-child(3n+1){background:var(--b-lav);color:var(--b-lav-ink)}
  .cards .card:nth-child(3n+2){background:var(--b-card)}
  .cards .card:nth-child(3n){background:var(--b-but);color:var(--b-but-ink)}
  .cards .card:nth-child(3n+1) .k,.cards .card:nth-child(3n+1) .s,.cards .card:nth-child(3n) .k,.cards .card:nth-child(3n) .s{color:inherit;opacity:.85}
  .cards .card .v{font-size:32px;font-weight:600;letter-spacing:-.03em}
  .cards .card.main .v,.cards .card.ret .v{color:inherit}
  .card.main{border:0}
  .mkcards .mkcard.on{background:var(--b-lav);color:var(--b-lav-ink)}
  .chart{padding:var(--m-s4)}
  .chart h3{font-size:17px;font-weight:700}
  .ratiobox{background:var(--b-lav);color:var(--b-lav-ink)}
  .ratiobox .big{color:inherit}
  .ht,.meter,.stk{border-radius:var(--b-pill);height:12px}
  .ht>i,.meter i,.stk i{border-radius:var(--b-pill)}
  .stalert{background:var(--b-but);color:var(--b-but-ink)}
  .stchip{border:0;background:var(--b-card);box-shadow:var(--b-sh)}
  .stchip.out{background:var(--b-bad-bg);color:var(--b-bad)}.stchip.low{background:var(--b-warn-bg);color:var(--b-warn)}.stchip.ok{background:var(--b-ok-bg);color:var(--b-ok)}
  .stpill{border-radius:var(--b-pill);padding:6px 12px}
  .stpill.ok{background:var(--b-ok-bg);color:var(--b-ok)}.stpill.low{background:var(--b-warn-bg);color:var(--b-warn)}.stpill.out{background:var(--b-bad-bg);color:var(--b-bad)}
  .stlist.sheet{background:var(--b-card);box-shadow:var(--b-sh);border-radius:var(--b-r2);overflow:hidden}
  #stTabs.seg button{box-shadow:var(--b-sh)}

  /* empty, error, loading */
  td.empty,#prBody>.note{border:0;background:var(--b-card);border-radius:var(--b-r3);box-shadow:var(--b-sh);color:var(--b-mute);font-size:16px;padding:88px var(--m-s5) var(--m-s5);text-align:center;background-repeat:no-repeat;background-position:center 24px;background-size:48px 48px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23D9D2F7'/%3E%3Cpath d='M13 27h6l2 4h6l2-4h6M15 18l3-5h12l3 5v13a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z' fill='none' stroke='%234B3FA3' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
  table.cardt td.empty{padding:88px var(--m-s5) var(--m-s5)}
  td.empty.err{background-color:var(--b-card);color:var(--b-ink);border:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%23FCE3E0'/%3E%3Cpath d='M24 14v13M24 33.5v.5' stroke='%23C4372F' stroke-width='3.2' stroke-linecap='round'/%3E%3C/svg%3E")}
  td.empty.err::before{color:var(--b-ink)}
  td.empty,td.empty.err{background-repeat:no-repeat;background-position:center 24px;background-size:48px 48px}
  td.empty.skel{background-size:200% 100%;background-position:0 0}
  #pending tr td.empty,#problems tr td.empty,#abBody tr td.empty,#blocked tr td.empty,#mkBody tr td.empty{grid-column:1/-1;grid-row:auto;width:100%;padding:88px var(--m-s5) var(--m-s5);text-align:center;font-size:16px;font-weight:500}
  table.cardt tr:has(>td.empty){background:none;box-shadow:none;padding:0;outline:0}
  #bnav .bb[data-v="0"],.mc[data-v="0"]{display:none}
  #p-waiting:has(#pending td.empty) #pushAll,#p-waiting:has(#pending td.empty) #pushSel{display:none}
  td.empty.skel{background-image:none;background:linear-gradient(90deg,var(--b-soft) 0,var(--b-card) 50%,var(--b-soft) 100%) 0 0/200% 100%;border-radius:var(--b-r3)}

  /* setup lock card */
  #setupGate{max-width:none!important;margin:var(--m-s5) 0!important;padding:var(--m-s5)!important;border-radius:var(--b-r3);box-shadow:var(--b-sh);background:var(--b-card)!important}
  #setupGate::before{content:"";display:block;width:72px;height:72px;margin:0 auto var(--m-s4);border-radius:50%;background:var(--b-lav) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%234B3FA3' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='5' y='11' width='14' height='9' rx='2.5'/%3E%3Cpath d='M8 11V8a4 4 0 0 1 8 0v3'/%3E%3C/svg%3E") center/34px no-repeat}
  #setupGate .note{font-size:16px}
  #setupPin{min-height:64px!important;font-size:28px!important;letter-spacing:.4em;background:var(--b-soft)!important;border:0!important;border-radius:var(--b-r1)!important}
  #setupGo{min-height:56px}

  /* marketing filters accordion */
  .pfilt{display:flex;align-items:center;gap:var(--m-s2);min-height:48px;margin:0 0 var(--m-s3);padding:0 var(--m-s5);border:0;border-radius:var(--b-pill);background:var(--b-lav);color:var(--b-lav-ink);font-weight:700;font-size:15px;cursor:pointer}
  .pfilt::after{content:"";width:9px;height:9px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg);margin-top:-3px;transition:transform .18s}
  #p-marketing.fopen .pfilt::after{transform:rotate(-135deg);margin-top:3px}
  #p-marketing:not(.fopen) .toolbar:nth-of-type(2) .field:not(:has(#mkSearch)),#p-marketing:not(.fopen) .toolbar:nth-of-type(2) .daterange,#p-marketing:not(.fopen) #mkOfferBar .field{display:none}
  #p-marketing .toolbar:nth-of-type(2){background:none!important;box-shadow:none!important;padding:0!important}
  #p-marketing .field:has(#mkSearch){flex:1 1 100%}
  #p-marketing #mkOfferBar .btn{flex:1 1 auto}

  /* dark-ish tweaks that don't need tokens */
  .mtile .mc:empty{display:none}
}

@media (max-width:900px) and (prefers-color-scheme:dark){:root:not([data-theme="light"]){
    --b-bg1:#14131A;--b-bg2:#1A1822;--b-card:#1F1D28;--b-soft:#2A2736;
    --b-lav:#3A3466;--b-lav-ink:#DAD3FA;--b-but:#4A3D17;--b-but-ink:#FBE8B0;
    --b-dark:#E9E6F7;--b-dark-ink:#17171C;--b-ink:#ECEAF5;--b-mute:#A6A2B8;
    --b-ok:#7CD3A1;--b-ok-bg:#1F3A2E;--b-warn:#EBC275;--b-warn-bg:#3F3216;--b-bad:#F29A93;--b-bad-bg:#42201E;
    --b-line:rgba(255,255,255,.09);
    --b-sh:0 8px 24px rgba(0,0,0,.35);--b-sh2:0 12px 32px rgba(0,0,0,.6);
  }html:not([data-theme="light"]) header.top{background:#0E0D13}html:not([data-theme="light"]) header.top .icon-btn{background:rgba(255,255,255,.08)}html:not([data-theme="light"]) .mtile .mi{background:rgba(255,255,255,.12)}html:not([data-theme="light"]) .mtile.mt-white .mi{background:var(--b-soft)}html:not([data-theme="light"]) .mtile.mt-dark,html:not([data-theme="light"]) .mtile.hero{background:#2C2942;color:#fff}html:not([data-theme="light"]) #dGrid .dcard:nth-child(2){background:#2C2942;color:#fff}html:not([data-theme="light"]) .mtile.mt-dark .mi,html:not([data-theme="light"]) .mtile.hero .mi{background:rgba(255,255,255,.14)}html:not([data-theme="light"]) .mtile .mc{background:rgba(255,255,255,.14)}html:not([data-theme="light"]) .btn.primary{box-shadow:0 8px 20px rgba(0,0,0,.45)}html:not([data-theme="light"]) #bnav button[aria-selected="true"]{background:#E9E6F7;color:#17171C}html:not([data-theme="light"]) #bnav button[aria-selected="true"] .bb{border-color:#E9E6F7}html:not([data-theme="light"]) .mribbon{opacity:.35}html:not([data-theme="light"]) .dbars .bd{background:#4FAF7C}html:not([data-theme="light"]) .dbars .br{background:#D96B63}html:not([data-theme="light"]) td.empty{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%233A3466'/%3E%3Cpath d='M13 27h6l2 4h6l2-4h6M15 18l3-5h12l3 5v13a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z' fill='none' stroke='%23DAD3FA' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}html:not([data-theme="light"]) td.empty.err{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%2342201E'/%3E%3Cpath d='M24 14v13M24 33.5v.5' stroke='%23F29A93' stroke-width='3.2' stroke-linecap='round'/%3E%3C/svg%3E")}html:not([data-theme="light"]) #setupGate::before{background-color:var(--b-lav);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23DAD3FA' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='5' y='11' width='14' height='9' rx='2.5'/%3E%3Cpath d='M8 11V8a4 4 0 0 1 8 0v3'/%3E%3C/svg%3E")}
}
@media (max-width:900px){:root[data-theme="dark"]{
    --b-bg1:#14131A;--b-bg2:#1A1822;--b-card:#1F1D28;--b-soft:#2A2736;
    --b-lav:#3A3466;--b-lav-ink:#DAD3FA;--b-but:#4A3D17;--b-but-ink:#FBE8B0;
    --b-dark:#E9E6F7;--b-dark-ink:#17171C;--b-ink:#ECEAF5;--b-mute:#A6A2B8;
    --b-ok:#7CD3A1;--b-ok-bg:#1F3A2E;--b-warn:#EBC275;--b-warn-bg:#3F3216;--b-bad:#F29A93;--b-bad-bg:#42201E;
    --b-line:rgba(255,255,255,.09);
    --b-sh:0 8px 24px rgba(0,0,0,.35);--b-sh2:0 12px 32px rgba(0,0,0,.6);
  }html[data-theme="dark"] header.top{background:#0E0D13}html[data-theme="dark"] header.top .icon-btn{background:rgba(255,255,255,.08)}html[data-theme="dark"] .mtile .mi{background:rgba(255,255,255,.12)}html[data-theme="dark"] .mtile.mt-white .mi{background:var(--b-soft)}html[data-theme="dark"] .mtile.mt-dark,html[data-theme="dark"] .mtile.hero{background:#2C2942;color:#fff}html[data-theme="dark"] #dGrid .dcard:nth-child(2){background:#2C2942;color:#fff}html[data-theme="dark"] .mtile.mt-dark .mi,html[data-theme="dark"] .mtile.hero .mi{background:rgba(255,255,255,.14)}html[data-theme="dark"] .mtile .mc{background:rgba(255,255,255,.14)}html[data-theme="dark"] .btn.primary{box-shadow:0 8px 20px rgba(0,0,0,.45)}html[data-theme="dark"] #bnav button[aria-selected="true"]{background:#E9E6F7;color:#17171C}html[data-theme="dark"] #bnav button[aria-selected="true"] .bb{border-color:#E9E6F7}html[data-theme="dark"] .mribbon{opacity:.35}html[data-theme="dark"] .dbars .bd{background:#4FAF7C}html[data-theme="dark"] .dbars .br{background:#D96B63}html[data-theme="dark"] td.empty{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%233A3466'/%3E%3Cpath d='M13 27h6l2 4h6l2-4h6M15 18l3-5h12l3 5v13a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z' fill='none' stroke='%23DAD3FA' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}html[data-theme="dark"] td.empty.err{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Ccircle cx='24' cy='24' r='24' fill='%2342201E'/%3E%3Cpath d='M24 14v13M24 33.5v.5' stroke='%23F29A93' stroke-width='3.2' stroke-linecap='round'/%3E%3C/svg%3E")}html[data-theme="dark"] #setupGate::before{background-color:var(--b-lav);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23DAD3FA' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='5' y='11' width='14' height='9' rx='2.5'/%3E%3Cpath d='M8 11V8a4 4 0 0 1 8 0v3'/%3E%3C/svg%3E")}
}
@media (max-width:900px) and (prefers-reduced-motion:reduce){
  .psback,.psbody{animation:none}
  #pBack:active,#pMore:active,.mrow:active,.mtile:active,#bnav button:active{transform:none}
}

@media (max-width:900px){
  :root{--hh:env(safe-area-inset-top,0px)}
  header.top{height:0!important;min-height:0;padding:0!important;background:none!important;border:0!important;overflow:visible;z-index:70}
  header.top .bar{display:none!important}
  #waPanel{position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:12px;right:12px;width:auto;z-index:71}
  #waPanel.open{max-height:calc(100vh - 140px)}
  main{padding-top:calc(env(safe-area-inset-top,0px) + 12px)!important}
  html,body{overscroll-behavior-y:none}
  .mtop{padding-bottom:var(--m-s3)}
  .mlogo{height:56px;width:auto;display:block}
  .mavatar{border:0;cursor:pointer;background:var(--b-card);color:var(--b-ink);transition:transform .15s}
  .mavatar:active{transform:scale(.92)}
  .mavatar svg{width:24px;height:24px}
  .mribbon{top:-8px}
  /* menu tiles: icon on top, number in the middle, label at the bottom; dashboard fills the gap under Problems */
  .mtile.mt-tall{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:var(--m-s3);align-items:start;align-content:stretch}
  .mtile.mt-tall .mi{grid-column:1;grid-row:1}
  .mtile.mt-tall .mc{grid-column:2;grid-row:1;align-self:center;font-size:44px;line-height:1;margin:0;order:0;text-align:left}
  .mtile[data-tab="waiting"].attn .mc::after{display:block;font-size:14px;font-weight:600;letter-spacing:0;margin-top:2px}
  .mtile.mt-tall>span:not(.mi):not(.mc){grid-column:1/-1;grid-row:2;align-self:end}
  .mtile.wide.mt-dark,.mtile.hero.mt-dark{grid-column:2;min-height:0}
  .mtile.mt-dark{flex-direction:column;align-items:flex-start;justify-content:space-between;gap:var(--m-s3)}
  .mtile[data-tab="problems"]{min-height:120px}
  #ptr{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 8px);width:44px;height:44px;margin-left:0;border-radius:50%;background:var(--b-card);color:var(--b-ink);box-shadow:var(--b-sh2);display:grid;place-items:center;z-index:75;opacity:0;pointer-events:none;transform:translate(-50%,0)}
  #ptr svg{width:22px;height:22px}
  #ptr.ready{background:var(--b-dark);color:var(--b-dark-ink)}
  #ptr.spin svg{animation:mSpin .8s linear infinite}
  @keyframes mSpin{to{transform:rotate(360deg)}}
}
@media (max-width:900px) and (prefers-color-scheme:dark){html:not([data-theme="light"]) .mlogo,html:not([data-theme="light"]) .splogo{filter:invert(1)}html:not([data-theme="light"]) #splash{background:#14131A}html:not([data-theme="light"]) .mtile.attn .mi,html:not([data-theme="light"]) .mtile[data-tab="waiting"].attn .mi,html:not([data-theme="light"]) .mtile.mt-tall .mi{background:rgba(255,255,255,.14);color:inherit}}
@media (max-width:900px){html[data-theme="dark"] .mlogo,html[data-theme="dark"] .splogo{filter:invert(1)}html[data-theme="dark"] #splash{background:#14131A}html[data-theme="dark"] .mtile.attn .mi,html[data-theme="dark"] .mtile[data-tab="waiting"].attn .mi,html[data-theme="dark"] .mtile.mt-tall .mi{background:rgba(255,255,255,.14);color:inherit}}
@media (max-width:900px) and (prefers-reduced-motion:reduce){#ptr.spin svg{animation:none}}
#ptr{display:none}
@media (max-width:900px){#ptr{display:grid}}

#splash,.appear{display:none}
@media (max-width:900px){
  #splash{display:grid;place-items:center;position:fixed;inset:0;z-index:100;background:#fff;pointer-events:none;animation:spOut .45s ease 1.6s forwards}
  html.nosplash #splash{display:none}
  .splogo{width:min(64vw,320px);height:auto;animation:spIn .8s ease both}
  @keyframes spIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:none}}
  @keyframes spOut{to{opacity:0;visibility:hidden}}
  .appear{display:block;margin-bottom:var(--m-s4);padding-bottom:var(--m-s3);border-bottom:1px solid var(--b-line)}
  .appear h3{margin:0}
  .ahead{display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--m-s2)}
  .adone{min-height:44px;padding:0 var(--m-s5);border:0;border-radius:var(--b-pill);background:var(--b-dark);color:var(--b-dark-ink);font-weight:700;font-size:15px;cursor:pointer}
  .aseg{display:flex;gap:var(--m-s2)}
  .aseg button{flex:1;min-height:48px;border:0;border-radius:var(--b-pill);background:var(--b-soft);color:var(--b-ink);font-weight:700;font-size:15px;cursor:pointer}
  .aseg button[aria-pressed="true"]{background:var(--b-dark);color:var(--b-dark-ink)}
  html[data-theme="dark"]{color-scheme:dark}html[data-theme="light"]{color-scheme:light}
}
@media (max-width:900px) and (prefers-reduced-motion:reduce){#splash{animation:spOut .01s linear .7s forwards}.splogo{animation:none}}

@media (max-width:900px){
  .mribbon{left:calc(-1*var(--m-s4));right:auto;top:-8px;width:100vw;height:150px}
  .mtop{justify-content:flex-end}
  /* no accidental text selection, copy/look-up bubbles or link previews on touch */
  html,body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  input,textarea,select,[contenteditable],#waOut{-webkit-user-select:text;user-select:text}
  a,button,img,svg{-webkit-touch-callout:none}
}

@media (max-width:900px){
  /* menu: Sales report sits right after Dashboard */
  .mtile[data-tab="waiting"]{order:1}.mtile[data-tab="problems"]{order:2}.mtile[data-tab="dashboard"]{order:3}.mtile[data-tab="sales"]{order:4}.mtile[data-tab="waord"]{order:4}
  .mtile[data-tab="abandoned"]{order:5}.mtile[data-tab="marketing"]{order:6}.mtile[data-tab="delivery"]{order:7}.mtile[data-tab="total"]{order:8}
  .mtile[data-tab="blocked"]{order:9}.mtile[data-tab="stock"]{order:10}.mtile[data-tab="setup"]{order:11}
  /* Sales report: neon dashboard (new blocks only exist on phones) */
  #salBody .salk,#salBody .salk+p.note{display:none}
  #p-sales .toolbar #salYest,#p-sales .toolbar #sal7{flex:1 1 calc(50% - var(--m-s2))}
  .sxwrap{display:grid;gap:var(--m-s3);margin-bottom:var(--m-s3);color:#fff}
  .sxhero,.sxc,.sxtile{background:#0B0B10;color:#fff;border:1px solid rgba(255,255,255,.07);border-radius:var(--b-r3);box-shadow:var(--b-sh)}
  .sxhero{padding:20px 18px 22px}
  .sxht{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--m-s3)}
  .sxhero h2{margin:0;font-size:26px;font-weight:700;letter-spacing:-.02em;color:#fff}
  .sxsub{margin:2px 0 0;color:#A6A6B8;font-size:14px}
  .sxbadge{padding:6px 12px;border-radius:var(--b-pill);background:rgba(123,255,123,.14);color:#7BFF7B;font-size:13px;font-weight:700;white-space:nowrap}
  .sxsvg{width:100%;height:auto;display:block;margin:var(--m-s3) 0 var(--m-s2);overflow:visible}
  .sxl{font-size:12px;fill:#A6A6B8}.sxv{font-size:12px;fill:#fff;font-weight:700}.sxy{font-size:12px;fill:#FFC93C;font-weight:700;paint-order:stroke;stroke:#0B0B10;stroke-width:4px;stroke-linejoin:round}.sxdt{font-size:24px;font-weight:700;fill:#fff}
  .sxhs{display:grid;grid-template-columns:1fr 1fr;gap:var(--m-s4) var(--m-s3);margin-top:var(--m-s3)}
  .sxbig{grid-column:1/-1}
  .sxkl{display:flex;align-items:center;gap:8px;color:#C9C9D8;font-size:15px}
  .sxkl i,.sxtl i{width:10px;height:10px;border-radius:50%;display:inline-block;flex:none}
  i.dg{background:#6BFF6B;box-shadow:0 0 8px #6BFF6B}i.dy{background:#FFC93C}i.dc{background:#22D3EE}i.dv{background:#8B5CF6}
  .sxnum{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:38px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums;color:#fff}
  .sxnum.sm{font-size:26px}
  .sxch{font-weight:700;font-size:15px}.sxch.up{color:#4ADE80}.sxch.dn{color:#FF8A80}
  .sxms{color:#9494A8;font-size:14px}
  .sxtiles{display:grid;grid-template-columns:1fr 1fr;gap:var(--m-s3)}
  .sxtile{padding:var(--m-s4)}
  .sxtl{display:flex;align-items:center;gap:8px;color:#C9C9D8;font-size:14px}
  .sxtv{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:22px;letter-spacing:-.04em;white-space:nowrap;font-weight:700;margin:8px 0 2px;color:#fff;font-variant-numeric:tabular-nums}
  .sxts{color:#9494A8;font-size:13px;line-height:1.35}
  .sxc{padding:var(--m-s4) 18px 20px}
  .sxc h3{margin:0;font-size:18px;font-weight:700;color:#fff}
  .sxlist .sxr{margin-top:var(--m-s4)}
  .sxrt{display:flex;justify-content:space-between;gap:var(--m-s3);font-size:15px;color:#fff}
  .sxrt b{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:nowrap}
  .sxbar{height:12px;border-radius:var(--b-pill);background:rgba(255,255,255,.09);margin:8px 0 4px;overflow:hidden}
  .sxbar i{display:block;height:100%;border-radius:var(--b-pill);background:linear-gradient(90deg,#22D3EE,#7C5CFF)}
  .sxlist.green .sxbar i{background:linear-gradient(90deg,#4ADE80,#BEFF6B);box-shadow:0 0 12px rgba(123,255,123,.55)}
  .sxrs{color:#9494A8;font-size:13px}
  .sxdw{display:flex;align-items:center;gap:var(--m-s4);flex-wrap:wrap;margin-top:var(--m-s3)}
  .sxdn{width:150px;height:150px;flex:none}
  .sxleg{flex:1;min-width:150px;display:grid;gap:10px;font-size:14px;color:#fff}
  .sxleg div{display:flex;align-items:center;gap:8px}.sxleg i{width:10px;height:10px;border-radius:3px;flex:none}.sxleg b{margin-left:auto;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
  .sxkey{display:flex;gap:var(--m-s4);font-size:13px;color:#A6A6B8;margin:2px 0 var(--m-s2)}
  .sxkey i{width:10px;height:10px;border-radius:3px;display:inline-block;margin-right:6px}
  .sxkey .kv{background:linear-gradient(#22D3EE,#6D5BF0)}.sxkey .ky{background:#FFC93C}
  .sxat{display:grid;margin-top:var(--m-s2);color:#fff}
  .sxar{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) auto;gap:var(--m-s2);padding:10px 0;border-top:1px solid rgba(255,255,255,.08);font-size:14px;align-items:center}
  .sxar span{min-width:0;overflow-wrap:anywhere}
  .sxar b{background:rgba(255,201,60,.16);color:#FFC93C;border-radius:var(--b-pill);padding:3px 10px;font-size:13px;white-space:nowrap}
  .sxah{color:#9494A8;font-size:12px;border-top:0;font-weight:700}.sxah b{background:none;color:#9494A8;padding:0}
  .sxn{color:#A6A6B8;font-size:14px;margin:var(--m-s3) 0 0}
  .sxdh{font-size:20px;font-weight:700;margin:var(--m-s5) 0 0;color:var(--b-ink)}
  #salBody>.note,#salBody>p.note{border-radius:var(--b-r2)}
}

@media (max-width:900px){
  #salBody details.fold{padding:0 var(--m-s4)!important;margin-bottom:var(--m-s3)!important;background:var(--b-card)}
  #salBody details.fold>summary{color:var(--b-lav-ink);font-size:16px;font-weight:700;min-height:56px;display:flex;align-items:center;list-style:none}
  #salBody details.fold>summary::before{display:none}
  #salBody details.fold>summary::-webkit-details-marker{display:none}
  #salBody details.fold>summary::after{content:"";margin-left:auto;width:9px;height:9px;border-right:2.5px solid var(--b-mute);border-bottom:2.5px solid var(--b-mute);transform:rotate(45deg);transition:transform .18s}
  #salBody details.fold[open]>summary::after{transform:rotate(-135deg)}
  #salBody details.fold[open]{padding-bottom:var(--m-s3)!important}
  #salBody .tbox{background:transparent;box-shadow:none;border:0;padding:0;margin-top:0!important}
  #salBody details table.cardt tr{background:var(--b-soft);box-shadow:none}
}

@media (max-width:900px){
  /* TCS delivery report: same neon dashboard language as Sales (new blocks only exist on phones) */
  #repCards:empty{display:none}
  .dseg{display:flex;gap:3px;height:12px;border-radius:var(--b-pill);overflow:hidden;background:rgba(255,255,255,.08)}
  .dseg i{display:block;height:100%;min-width:0}
  .dseg i:not([style*="flex:0"]){min-width:6px}
  .sg{background:#6BFF6B}.sr{background:#FF6B6B}.sc{background:#22D3EE}
  .sxhero>.dseg{margin-top:var(--m-s4)}
  .dtrack{margin-top:8px;min-width:48px}
  i.dr{background:#FF6B6B}
  .sxbar{position:relative}
  .sxbar i.bad{background:linear-gradient(90deg,#FF6B6B,#FF9E7A)}
  .sxbar i.good{background:linear-gradient(90deg,#4ADE80,#BEFF6B);box-shadow:0 0 12px rgba(123,255,123,.5)}
  .sxbar u{position:absolute;top:-3px;bottom:-3px;width:2px;background:#fff;opacity:.8;border-radius:1px;text-decoration:none}
  .sxwarn{color:#FF8A80;font-weight:700}
  .sxkey.dk{margin-top:0}
  .sxkey i{border-radius:3px}
  .sxdw .sxleg b{white-space:nowrap}
  .sxdn{width:136px;height:136px}
  .sxleg{min-width:0}
  /* city table: compact stat cards instead of a long label list */
  #repBody tr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px var(--m-s2);padding:14px 16px}
  #repBody td{grid-column:auto;padding:2px 0;min-width:0;font-size:15px;font-weight:600}
  #repBody td:nth-child(1){grid-column:1/-1;font-size:18px;font-weight:800;padding-bottom:var(--m-s2)}
  #repBody td:nth-child(1)::before{display:none}
  #repBody td:nth-child(6),#repBody td:nth-child(7),#repBody td:nth-child(8),#repBody td:nth-child(9){grid-column:span 2;margin-top:var(--m-s2)}
  #repBody td::before{font-size:11px;letter-spacing:.04em;white-space:nowrap}
  #repBody td .sub{font-weight:500;font-size:12px}
  #repBody td .meter{min-width:0;height:10px;margin-top:6px}
  #repBody td .flag{font-size:15px}
}

@media (max-width:900px){
  /* Total delivery report: neon dashboard replaces the boxes, ratio chart and tables on phones */
  #totBody>.ratiobox,#totBody>.chart,#totBody>.tgrid{display:none}
  .sy{background:#FFC93C}
  .sxkvs{display:grid;margin-top:var(--m-s2)}
  .sxkv{display:flex;justify-content:space-between;gap:var(--m-s3);padding:11px 0;border-top:1px solid rgba(255,255,255,.08);font-size:14px;color:#fff}
  .sxkv:first-child{border-top:0}
  .sxkv span{min-width:0}
  .sxkv b{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;text-align:right;white-space:nowrap}
  .sxkv.tot{font-weight:800}
  .sxok{display:inline-block;margin-top:var(--m-s2);padding:3px 12px;border-radius:var(--b-pill);background:rgba(74,222,128,.15);color:#4ADE80;font-size:13px;font-weight:700}
  .sxok.bad{background:rgba(255,107,107,.15);color:#FF8A80}
}

@media (max-width:900px){
  .sxkv{flex-wrap:wrap}
  .sxkv b{margin-left:auto}
  #totBody .lst details{padding:0 var(--m-s4);border-radius:var(--b-r2);margin-bottom:var(--m-s3)}
  #totBody .lst summary{min-height:56px;display:flex;align-items:center;list-style:none;font-size:16px;font-weight:700;color:var(--b-lav-ink)}
  #totBody .lst summary::-webkit-details-marker{display:none}
  #totBody .lst summary::after{content:"";margin-left:auto;flex:none;width:9px;height:9px;border-right:2.5px solid var(--b-mute);border-bottom:2.5px solid var(--b-mute);transform:rotate(45deg);transition:transform .18s}
  #totBody .lst details[open]>summary::after{transform:rotate(-135deg)}
  #totBody .lst details[open]{padding-bottom:var(--m-s3)}
  #totBody .lst details table.cardt tr{background:var(--b-soft);box-shadow:none}
}

@media (max-width:900px){
  .sxleg div{flex-wrap:wrap}
  .sxleg b{margin-left:auto;font-size:13px}
  .sxdn{width:124px;height:124px}
}
/* WhatsApp orders tab */
.wopaste{padding:14px 16px;margin-bottom:14px;overflow:visible}
.wolab{display:block;font-weight:700;margin-bottom:6px}
#woText{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:inherit;padding:10px 12px;font:inherit;font-size:14px;line-height:1.45;resize:vertical;min-height:150px}
.wotest{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--mute);cursor:pointer}
.woh{margin:22px 0 8px;font-size:15px}
.wosum{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0 12px}
.wocard{border:1px solid var(--line);border-left-width:4px;border-radius:12px;background:var(--surface);padding:12px 14px;margin-bottom:10px}
.wocard.ready{border-left-color:var(--pine)}.wocard.attention{border-left-color:var(--herbs)}.wocard.blocked{border-left-color:var(--rust)}.wocard.skipped{opacity:.6}
.wohd{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.wohd b{font-size:15px}
.wost{font-size:12px;font-weight:700;border-radius:6px;padding:2px 8px}
.wost.ready{background:var(--pine-soft);color:var(--pine)}.wost.attention{background:var(--herbs-soft);color:var(--herbs)}.wost.blocked{background:var(--rust-soft);color:var(--rust)}.wost.skipped{background:var(--line);color:var(--mute)}
.wol{margin:6px 0 0;font-size:13.5px;line-height:1.5;overflow-wrap:anywhere}
.wol span.k{color:var(--mute)}
.woflag{margin-top:8px;padding:8px 10px;border-radius:8px;font-size:13px;background:var(--herbs-soft);color:var(--ink)}
.woflag.block{background:var(--rust-soft)}
.woflag .fx{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.woflag .fx button,.woact button,.woedit .pl button{border:1px solid var(--line);background:var(--surface);color:inherit;border-radius:8px;padding:5px 10px;font:inherit;font-size:12.5px;cursor:pointer}
.woflag .fx button:hover,.woedit .pl button.on{border-color:var(--pine);background:var(--pine-soft)}
.woact{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;align-items:center}
.woact .btn{padding:7px 14px}.woact .btn:disabled,.wosum .btn:disabled{opacity:.4;cursor:not-allowed}
.woedit{margin-top:8px;font-size:13px}
.woedit summary{cursor:pointer;color:var(--pine);font-weight:600}
.woedit .gr{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-top:8px}
.woedit label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--mute)}
.woedit input,.woedit textarea,.woedit select{border:1px solid var(--line);border-radius:8px;padding:6px 8px;background:var(--surface);color:inherit;font:inherit;font-size:13px;min-width:0}
.woedit .wide{grid-column:1/-1}
.woedit .it{display:flex;gap:6px;margin-top:6px}.woedit .it select{flex:1}.woedit .it input{width:64px}
.woedit .pl{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.wodone{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 12px;border-radius:10px;background:var(--pine-soft);margin-bottom:8px;font-size:13.5px}
.wodone.bad{background:var(--rust-soft)}
.wolog{border:1px solid var(--line);border-radius:10px;background:var(--surface);padding:9px 12px;margin-bottom:8px;font-size:13px}
.wolog .r1{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.wolog .r1 b{font-size:14px}
.wolog pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;margin:6px 0 0;color:var(--mute)}
.wolog button.undo{margin-left:auto;border:1px solid var(--rust);color:var(--rust);background:none;border-radius:8px;padding:4px 10px;font:inherit;font-size:12.5px;cursor:pointer}
.wolog button.undo.sure{background:var(--rust);color:#fff}
@media (max-width:900px){.woact .btn{flex:1 1 auto}#woText{font-size:16px}}

/* v1: only tabs that work for any merchant */


/* v2 desktop shell: deep-green sidebar with grouped menu, white top bar, soft rounded cards */
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-bottom:14px}
.kpi{position:relative;background:var(--surface);border-radius:18px;padding:16px 18px;box-shadow:0 1px 2px rgba(16,40,32,.05),0 8px 24px -14px rgba(16,40,32,.18);overflow:hidden}
.kpi .kh{display:flex;justify-content:space-between;align-items:center;color:var(--mute);font-size:12.5px;font-weight:700}
.kpi .ki{width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:var(--pine-soft);color:var(--pine)}
.kpi .kv{font-size:30px;font-weight:800;letter-spacing:-.02em;margin:10px 0 6px;line-height:1.1}
.kpi .kd{display:inline-block;font-size:12px;font-weight:700;border-radius:99px;padding:2px 9px;background:var(--soft);color:var(--mute)}
.kpi .kd.up{background:var(--pine-soft);color:var(--pine)}.kpi .kd.dn{background:var(--rust-soft);color:var(--rust)}
.kpi.warn .ki{background:#FBEFD6;color:#9A6A12}.kpi.bad .ki{background:var(--rust-soft);color:var(--rust)}
.odrawer{position:fixed;top:0;right:0;bottom:0;width:min(440px,100vw);background:var(--surface);z-index:80;box-shadow:-24px 0 60px -20px rgba(16,40,32,.35);transform:translateX(105%);transition:transform .2s;overflow-y:auto;padding:22px 22px 30px}
.odrawer.on{transform:none}
.oscrim{display:none;position:fixed;inset:0;background:rgba(10,24,19,.35);z-index:70}.oscrim.on{display:block}
.odrawer h2{margin:0;font-size:24px;font-weight:800;letter-spacing:-.02em}
.odrawer .osec{margin-top:18px}.odrawer .osec h4{margin:0 0 6px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute);font-weight:800}
.odrawer .orow{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-top:1px solid var(--soft);font-size:14px}
.odrawer .orow span:last-child{text-align:right;font-weight:600}
.odrawer .ox{position:absolute;top:16px;right:16px}
#oqBody tr[data-i]{cursor:pointer}#oqBody tr[data-i]:hover td{background:var(--soft)}
.ovk{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:14px}
.ovbar{display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap}.ovbar input[type=search]{flex:1;min-width:180px;max-width:320px;padding:9px 12px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:500 14px inherit}
.ovact{position:relative;margin-left:auto}.ovact .btn.primary{display:inline-flex;gap:6px;align-items:center}
.ovmenu{display:none;position:absolute;right:0;top:calc(100% + 6px);min-width:210px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:6px;box-shadow:0 18px 40px -16px rgba(16,40,32,.35);z-index:40}.ovmenu.on{display:block}
.ovmenu button{display:block;width:100%;text-align:left;border:0;background:none;padding:9px 12px;border-radius:10px;color:var(--ink);font-weight:600;font-size:14px;cursor:pointer}.ovmenu button:hover{background:var(--soft)}
.ovtbl{background:var(--surface);border-radius:18px;box-shadow:0 1px 2px rgba(16,40,32,.05),0 8px 24px -14px rgba(16,40,32,.18);overflow:auto;margin-bottom:14px}
.ovtbl table{width:100%;border-collapse:collapse}.ovtbl th{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);text-align:left;padding:12px 16px;background:var(--soft)}.ovtbl td{padding:12px 16px;border-top:1px solid var(--soft);font-size:14px;vertical-align:middle}
.ovtbl td.ovempty{text-align:center;color:var(--mute);padding:46px 16px}
.chipbtn{border:1px solid var(--line);background:var(--surface);border-radius:99px;padding:6px 12px;font-weight:700;font-size:12.5px;cursor:pointer;color:var(--ink)}.chipbtn.amber{background:#FBEFD6;border-color:#EBCB85;color:#7A5410}.chipbtn.on{background:var(--pine);border-color:var(--pine);color:var(--pine-ink)}
.ofilter{display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:90vh;overflow:auto;background:var(--surface);border-radius:20px;padding:22px;z-index:90;box-shadow:0 30px 80px -20px rgba(10,24,19,.5)}.ofilter.on{display:block}
.ofilter textarea,.ofilter select,.ofilter input{width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font:500 14px inherit}.ofilter .ofield{margin-bottom:10px}.ofgrid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.ofield small{font-weight:500;color:var(--mute)}
.pager{display:flex;gap:6px;justify-content:flex-end;padding:12px 16px;border-top:1px solid var(--soft)}
.rpsec{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--mute);margin:18px 2px 10px}
.rpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.rpcard{position:relative;text-align:left;display:flex;flex-direction:column;gap:6px;background:var(--surface);border:0;border-radius:18px;padding:16px 18px;cursor:pointer;color:var(--ink);box-shadow:0 1px 2px rgba(16,40,32,.05),0 8px 24px -14px rgba(16,40,32,.18);transition:transform .15s,box-shadow .15s}
.rpcard:hover{transform:translateY(-2px);box-shadow:0 14px 30px -14px rgba(16,40,32,.3)}
.rptitle{font-weight:800;font-size:15px;padding-right:24px}.rpdesc{color:var(--mute);font-size:13px;line-height:1.45;flex:1}.rpcard .chip{align-self:flex-start}
.rpstar{position:absolute;top:12px;right:14px;color:var(--line);font-size:18px}.rpstar.on{color:#E0A526}.rpstar:hover{color:#E0A526}
.backlnk{display:inline-block;margin:0 0 6px;font-size:13px;font-weight:700;color:var(--pine);text-decoration:none;cursor:pointer}
.dwide{margin-bottom:14px}
.ofield{display:flex;flex-direction:column;gap:5px;font-size:13px;font-weight:700;color:var(--mute)}.ofield input[type=text],.ofield input[type=number]{width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font:500 14px inherit}.ofield.chk{flex-direction:row;align-items:center;color:var(--ink)}
.pill{display:inline-block;font-size:12px;font-weight:700;border-radius:99px;padding:2px 10px;background:var(--soft);color:var(--mute);white-space:nowrap}.pill.ok{background:var(--pine-soft);color:var(--pine)}.pill.bad{background:var(--rust-soft);color:var(--rust)}.pill.wait{background:#FBEFD6;color:#9A6A12}
.wcard{background:var(--surface);border-radius:18px;padding:16px 18px;box-shadow:0 1px 2px rgba(16,40,32,.05),0 8px 24px -14px rgba(16,40,32,.18);min-width:0}
.wcard h3{margin:0;font-size:15px;font-weight:800}.wcard .ws{color:var(--mute);font-size:12.5px;margin:2px 0 12px}
.wrow{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid var(--soft);font-size:13px}
.wrow b{font-weight:700}.wrow small{display:block;color:var(--mute);font-size:12px}
.wrow .wr{text-align:right;white-space:nowrap;font-weight:700}
.wempty{color:var(--mute);font-size:13px;padding:10px 0;border-top:1px solid var(--soft)}
.rings{display:flex;gap:18px;justify-content:space-around;padding:6px 0}
.ring{text-align:center;font-size:12.5px;color:var(--mute);font-weight:600}
.ring i{display:grid;place-items:center;width:104px;height:104px;border-radius:50%;margin:0 auto 6px;background:conic-gradient(var(--c) calc(var(--p)*1%),var(--soft) 0)}
.ring i::before{content:attr(data-v);display:grid;place-items:center;width:78px;height:78px;border-radius:50%;background:var(--surface);color:var(--ink);font-size:20px;font-weight:800;font-style:normal}
.chbar{height:7px;border-radius:99px;background:var(--soft);margin-top:5px;overflow:hidden}.chbar i{display:block;height:100%;background:linear-gradient(90deg,#6FE3A8,#2FB67A);border-radius:99px}
#pgTitle,.sgroup,.sfoot,.tab.sub,#pgTitle[hidden],.tbdate,.tbright,.sbrand{display:none!important}
@media (min-width:901px){
  #pgTitle:not([hidden]),.sgroup,.sfoot,.sbrand{display:block!important}
    #side .tab.rep{display:none!important}
  .tab.sub{padding:7px 12px 7px 42px;font-size:13px;font-weight:600;display:none}.tab.sub.show{display:flex!important}.tab.sub[aria-selected="true"]{background:rgba(63,178,127,.18);color:#fff;box-shadow:none}
  .tbdate{display:block!important}.tbright{display:flex!important;align-items:center;gap:10px}
  :root{--bg:#EEF2F0;--hh:64px}
  .side{width:244px;background:linear-gradient(180deg,#0B2A22 0%,#0A211B 100%);border-right:0;padding:18px 12px 14px;display:flex;flex-direction:column}
  #hubBar,#installBtn,#refresh,#waOpen{display:none!important}
  header.top{background:var(--surface);color:var(--ink);border-bottom:1px solid var(--line)}
  header.top .brand{display:none}
  header.top .bar{padding:0 24px}
  header.top .bar .ctrl,header.top .bar .btn{background:var(--surface);border-color:var(--line);color:var(--ink)}
  header.top .bar .ctrl:hover,header.top .bar .btn:hover{border-color:var(--pine)}
  header.top .icon-btn{border-radius:12px}
  .tbdate{margin-right:auto;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
  .tbl{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font-weight:700;font-size:13px;text-decoration:none;cursor:pointer;position:relative;white-space:nowrap}
  .tbl:hover{border-color:var(--pine)}
  .tbl .dot{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;border-radius:99px;background:var(--rust);color:#fff;font-size:11px;font-weight:800;display:grid;place-items:center;padding:0 5px}
  .tbl.ic{width:40px;padding:0;justify-content:center}
  .tbuser{display:flex;align-items:center;gap:10px;height:44px;padding:0 12px 0 6px;border:1px solid var(--line);border-radius:14px;background:var(--surface);cursor:pointer;color:var(--ink)}
  .tbuser:hover{border-color:var(--pine)}
  .tbuser .av{width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,#3FB27F,#2A9467);color:#fff;font-weight:800;font-size:13px;display:grid;place-items:center}
  .tbuser span.nm{font-weight:700;font-size:13.5px;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .tbwrap{position:relative}
  .tbmenu{display:none;position:absolute;right:0;top:calc(100% + 8px);min-width:220px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:6px;box-shadow:0 18px 40px -16px rgba(16,40,32,.35);z-index:50}
  .tbmenu.on{display:block}
  .tbmenu small{display:block;padding:8px 12px 6px;color:var(--mute);font-size:12px;word-break:break-all}
  .tbmenu a{display:block;padding:9px 12px;border-radius:10px;color:var(--ink);text-decoration:none;font-weight:600;font-size:14px}
  .tbmenu a:hover{background:var(--soft)}
  .sbrand{display:block;padding:2px 8px 14px}
  .sbrand img{height:40px;width:auto;display:block}
  .sidehead{display:none}
  nav.tabs{gap:2px}
  .sgroup{font-size:10.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#5F7F73;padding:16px 12px 6px}
  .sgroup:first-child{padding-top:2px}
  .tab{padding:9px 12px;border-radius:12px;color:#B8CCC4;font-weight:600;font-size:14px;transition:background .12s,color .12s}
  .tab:hover{background:rgba(255,255,255,.07);color:#fff}
  .tab[aria-selected="true"]{background:linear-gradient(135deg,#3FB27F,#2A9467);color:#fff;box-shadow:0 6px 16px -6px rgba(63,178,127,.7)}
  .tab[aria-selected="true"] b{background:rgba(255,255,255,.22);color:#fff}
  .tab b{background:rgba(255,255,255,.1);color:#CFE0D9}
  .sfoot{margin-top:auto;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);border-radius:14px;padding:12px 14px;color:#B8CCC4;font-size:12px;line-height:1.5}
  .sfoot b{display:block;color:#fff;font-size:13px;margin-bottom:2px}
  .pgtitle{margin:2px 0 16px}
  .pgtitle small{display:block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin-bottom:2px}
  .pgtitle h1{margin:0;font-size:34px;font-weight:800;letter-spacing:-.025em;line-height:1.1}
  .pgtitle h1 em{font-style:normal;color:var(--pine)}
  .dcard,.dashempty{border-radius:18px;border-color:transparent;box-shadow:0 1px 2px rgba(16,40,32,.05),0 8px 24px -14px rgba(16,40,32,.18);transition:transform .15s,box-shadow .15s}
  .dcard:hover{transform:translateY(-2px);box-shadow:0 14px 30px -14px rgba(16,40,32,.3);border-color:transparent}
  .toolbar{background:#fff;border-radius:14px;padding:8px 12px;box-shadow:0 1px 2px rgba(16,40,32,.05)}
}

/* ===== v3 desktop theme: frosted glass, light or dark, any accent colour (desktop only; phones keep their own skin) ===== */
@media all{
  html[data-mx="dark"]{
    --bg:#130c0f;--surface:#231a1e;--ink:#f6eef0;--mute:#bba9ae;--line:#fae8ee17;--soft:#ffffff0f;
    --rust:#f48a80;--rust-soft:#f48a8024;--house:#8cbdf0;--house-soft:#8cbdf024;--herbs:#ecbb62;--herbs-soft:#ecbb6226;
    --good:#6fd09a;--good-soft:#6fd09a24;--warn:#ecbb62;--warn-soft:#ecbb6226;--info:#8cbdf0;
    --mx-glass:#22161b47;--mx-hi:#ffffff12;--mx-hi2:#ffffff1f;--mx-edge:#ffffff38;--mx-edge-soft:#ffffff0f;--mx-solid:#1e1418f2;--mx-opaque:#1e1418;--mx-line2:#fae8ee2b;
    --mx-rim-a:#ffffff80;--mx-rim-b:#ffffff14;--mx-sheen:#ffffff12;--mx-catch:#ffffff12;--mx-pool:#ffffff06;--mx-band:#ffffff09;--mx-grain:.12;
    --mx-inset:inset 0 1px 0 #ffffff24,inset 0 0 22px #ffffff0a,inset 0 -18px 30px -24px #ffffff17;--mx-o6:#96503047;
    --mx-lift:0 1px 1px #0000004d,0 20px 44px -20px #000000bf;--mx-strong:#ffffff;--mx-th:#ffffff0a;--mx-hover:#ffffff0a;--mx-track:#ffffff14;--mx-ph:#bba9ae99;
    --mx-wash:linear-gradient(160deg,#1b0d13 0%,#170f14 40%,#18110c 72%,#0c1119 100%);
    --mx-o2:#3464be6b;--mx-o3:#c25c287a;--mx-o4:#a0741866;--mx-scrim:#0a05078c;--mx-text-chip:#f6c57a;
    color-scheme:dark;
  }
  html[data-mx="light"]{
    --bg:#f4e6e2;--surface:#fcf8f7;--ink:#24181c;--mute:#5b4a50;--line:#461e2a17;--soft:#461e2a0d;
    --rust:#c2392b;--rust-soft:#c2392b1a;--house:#1f5f8b;--house-soft:#1f5f8b1a;--herbs:#8a5a12;--herbs-soft:#8a5a1220;
    --good:#1d7a48;--good-soft:#1d7a481f;--warn:#9a6208;--warn-soft:#d9951a29;--info:#1f5f8b;
    --mx-glass:#fff3;--mx-hi:#ffffff57;--mx-hi2:#ffffff94;--mx-edge:#fffffff2;--mx-edge-soft:#ffffff59;--mx-solid:#fdf8f7e0;--mx-opaque:#fdf8f7;--mx-line2:#461e2a2b;
    --mx-rim-a:#fff;--mx-rim-b:#fff6;--mx-sheen:#ffffff57;--mx-catch:#ffffff57;--mx-pool:#ffffff29;--mx-band:#ffffff52;--mx-grain:.09;
    --mx-inset:inset 0 1px 0 #ffffffe6,inset 0 0 22px #ffffff47,inset 0 -18px 30px -24px #ffffffb3;--mx-o6:#ffba925c;
    --mx-lift:0 1px 1px #461e2a0d,0 18px 40px -22px #461e2a5c;--mx-strong:#24181c;--mx-th:#461e2a0a;--mx-hover:#461e2a08;--mx-track:#461e2a14;--mx-ph:#5b4a5099;
    --mx-wash:linear-gradient(160deg,#fbe2d8 0%,#f9dde4 34%,#f7e8d4 66%,#dfeaf4 100%);
    --mx-o2:#68a4f099;--mx-o3:#ff9260c7;--mx-o4:#ffc654b8;--mx-scrim:#461e2a55;--mx-text-chip:#8a5a12;
    color-scheme:light;
  }
  html[data-mx]{--pine:var(--ax,#ff7ba1);--pine-ink:var(--ax-ink,#2a0814);--pine-soft:var(--ax-soft,#ff7ba124)}
  html[data-mx]{background:var(--bg);--mx-side:252px}
  html[data-mx].mx-rail{--mx-side:84px}
  html[data-mx] body{font-family:Urbanist,Manrope,system-ui,-apple-system,"Segoe UI",sans-serif;background:transparent;color:var(--ink)}
  html[data-mx] body::before{content:"";position:fixed;inset:0;z-index:-2;pointer-events:none;background:
    radial-gradient(circle 40vmax at 4% 6%,var(--ax-orb1,#c43a6480),var(--ax-orb1,#c43a6480) 22%,transparent 64%),
    radial-gradient(circle 30vmax at 96% 8%,var(--mx-o2),var(--mx-o2) 20%,transparent 62%),
    radial-gradient(circle 42vmax at 94% 98%,var(--mx-o3),var(--mx-o3) 24%,transparent 64%),
    radial-gradient(circle 28vmax at 26% 98%,var(--mx-o4),var(--mx-o4) 22%,transparent 62%),
    radial-gradient(circle 20vmax at 60% 30%,var(--ax-orb5,#aa3a5c4d),var(--ax-orb5,#aa3a5c4d) 16%,transparent 68%),
    radial-gradient(circle 16vmax at 40% 62%,var(--mx-o6),transparent 70%),var(--mx-wash)}
  html[data-mx] body::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:var(--mx-grain);mix-blend-mode:overlay;background:url(data:image/png;base64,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) 0 0/96px 96px repeat}
}
@media (min-width:901px){
  html[data-mx]{--hh:68px}
  /* top bar: a floating glass strip */
  header.top{background:transparent!important;border:0;box-shadow:none;height:auto;padding:16px 16px 0 calc(var(--mx-side) + 32px);position:sticky;top:0;z-index:30;transition:padding .25s}
  header.top .bar{height:64px;padding:0 14px 0 18px;border-radius:20px}
  .tbdate{color:var(--mute);letter-spacing:.1em}
  .tbl,.tbuser,header.top .bar .btn,header.top .bar .ctrl{background:var(--mx-hi)!important;border:1px solid var(--mx-edge-soft)!important;color:var(--ink)!important;border-radius:14px}
  .tbl:hover,.tbuser:hover{border-color:var(--mx-edge)!important;background:var(--mx-hi2)!important}
  .tbuser .av,.sbrand::before{background:linear-gradient(135deg,var(--ax-mark-a,#e2587f),var(--ax-mark-b,#a62e51));color:#fff}
  .tbl .dot{background:var(--pine);color:var(--pine-ink)}
  #mxTheme svg{display:block}
  .tbmenu,.ovmenu{border-radius:16px}
  .tbmenu a,.ovmenu button{color:var(--ink)}.tbmenu a:hover,.ovmenu button:hover{background:var(--mx-hi)}
  /* sidebar: floating glass panel */
  .shell{padding:0 16px 18px calc(var(--mx-side) + 32px);gap:0;display:block;transition:padding .25s}
  .side{position:fixed!important;top:16px;left:16px;bottom:16px;height:auto;width:var(--mx-side);border-radius:26px;padding:16px 12px 12px;color:var(--ink);transition:width .25s;z-index:40}
  .side{overflow:hidden!important;display:flex;flex-direction:column}
  .side nav.tabs{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;-ms-overflow-style:none}
  .side nav.tabs::-webkit-scrollbar{display:none;width:0;height:0}
  .side .sfoot{flex:none}
  .side{clip-path:inset(0 round 26px);-webkit-clip-path:inset(0 round 26px);isolation:isolate;transform:translateZ(0)}
  .kpi,.wcard,.dcard,.ovtbl,.rpcard{isolation:isolate}
  .side .collapse{margin-left:auto;flex:none;width:32px;height:32px;border-radius:10px;display:grid;place-items:center;cursor:pointer;color:var(--ink);background:var(--mx-hi);box-shadow:inset 0 0 0 1px var(--mx-edge-soft);border:0}
  .sbrand{display:flex!important;align-items:center;gap:10px;padding:2px 8px 16px}
  .sbrand::before{content:"C";display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:12px;font-weight:800;font-size:18px;box-shadow:inset 0 1px 0 #ffffff55,0 8px 18px -8px var(--ax,#e2587f)}
  .sbrand img{height:30px;filter:none}
  html[data-mx="light"] .sbrand img{filter:invert(1) brightness(.25)}
  .sgroup{color:var(--mx-ph);letter-spacing:.14em;font-size:10px}
  .tab{color:var(--ink);opacity:.86;border-radius:14px;font-weight:600;border:1px solid transparent}
  .tab:hover{background:var(--mx-hi);opacity:1}
  .tab[aria-selected="true"]{background:linear-gradient(135deg,var(--ax-a1,#e2587f55),var(--ax-a2,#a62e5133))!important;border-color:var(--ax-edge,#ff7ba133);color:var(--mx-strong)!important;opacity:1;box-shadow:inset 0 1px 0 #ffffff26}
  .tab b{background:var(--mx-hi);color:var(--ink)}.tab[aria-selected="true"] b{background:#ffffff33}
  .tab.sub[aria-selected="true"]{background:var(--ax-soft,#ff7ba11f)!important;box-shadow:none;border-color:transparent}
  .tab .ti{opacity:.9}
  .sfoot{background:var(--mx-hi);border:1px solid var(--mx-edge-soft);color:var(--mute)}.sfoot b{color:var(--ink)}
  /* page header */
  .pgtitle{margin:22px 0 18px}.pgtitle h1{font-weight:500;letter-spacing:-.02em;color:var(--mx-strong)}.pgtitle h1 em{color:inherit;font-style:normal}
  .pgtitle small{color:var(--mute)}.backlnk{color:var(--pine)}
  .wrap{max-width:1480px}
  /* glass surfaces: the same recipe as the reference (surface + highlight layers + inner light + a bright rim ring) */
  .kpi,.wcard,.dcard,.ovtbl,.rpcard,.tbox,.sheet,.toolbar,.dashempty,.cncard,.cnpanel,.odrawer,.ofilter,.side,header.top .bar,.tbmenu,.ovmenu{background-color:var(--mx-glass)!important;
    background-image:radial-gradient(130% 70% at 0% 0%,var(--mx-catch),transparent 58%),linear-gradient(180deg,var(--mx-sheen),transparent 38%),linear-gradient(0deg,var(--mx-pool),transparent 22%)!important;
    box-shadow:var(--mx-inset),var(--mx-lift)!important;border:0!important;backdrop-filter:blur(20px) saturate(200%);-webkit-backdrop-filter:blur(20px) saturate(200%);color:var(--ink)}
  .kpi,.wcard,.dcard,.ovtbl,.rpcard,.tbox,.sheet,.toolbar,.dashempty,.cncard,.cnpanel,header.top .bar{position:relative}
  .kpi,.wcard,.dcard,.ovtbl,.rpcard,.tbox,.sheet,.toolbar,.dashempty,.cncard,.cnpanel{border-radius:20px}
  .odrawer,.ofilter,.tbmenu,.ovmenu{background-color:var(--mx-solid)!important}
  .kpi::before,.wcard::before,.dcard::before,.ovtbl::before,.rpcard::before,.tbox::before,.sheet::before,.toolbar::before,.dashempty::before,.cncard::before,.cnpanel::before,.odrawer::before,.ofilter::before,.side::before,header.top .bar::before,.tbmenu::before,.ovmenu::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;padding:1.5px;
    background:linear-gradient(145deg,var(--mx-rim-a),var(--mx-rim-b) 32%,transparent 52%,var(--mx-rim-b) 78%,var(--mx-rim-a))!important;
    -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
  .dcard:hover,.rpcard:hover,.kpi:hover{border-color:var(--mx-edge)!important;transform:translateY(-2px)}
  .kpi .kv,.dcard .dv{color:var(--mx-strong)}.kpi .kh,.dcard .dh{color:var(--mute)}
  .kpi .kd{background:var(--mx-hi);color:var(--mute)}.kpi .kd.up{background:var(--good-soft);color:var(--good)}.kpi .kd.dn{background:var(--rust-soft);color:var(--rust)}
  .kpi .ki{background:var(--ax-soft,#ff7ba124);color:var(--ax-text,#ff9ebb)}.kpi:nth-child(4n+2) .ki{background:#8cbdf024;color:var(--info)}.kpi:nth-child(4n+3) .ki{background:var(--warn-soft);color:var(--warn)}.kpi:nth-child(4n+4) .ki{background:var(--rust-soft);color:var(--rust)}
  .kpi.warn .ki{background:var(--warn-soft);color:var(--warn)}.kpi.bad .ki{background:var(--rust-soft);color:var(--rust)}
  .dcard .dv.ok{color:var(--good)}.dcard .dv.bad{color:var(--rust)}
  .dcard .dl,.wrow,.ovtbl td{border-color:var(--line)!important}
  .wrow small,.sub,.note,.ws,.rpdesc{color:var(--mute)}
  /* tables */
  .ovtbl th,th{background:var(--mx-th)!important;color:var(--mute)!important;border-color:var(--line)!important}
  td{border-color:var(--line)!important}
  tbody tr:hover td{background:var(--mx-hover)}
  .ovtbl td.ovempty,td.empty{color:var(--mute)}
  /* controls */
  .btn,.chipbtn,.seg,.ovbar input[type=search],.ofield input,.ofield select,.ofield textarea,.ofilter input,.ofilter select,.ofilter textarea,input:not([type=checkbox]):not([type=radio]):not([type=color]),select,textarea,.tbl,.tbuser{background-color:var(--mx-hi)!important;color:var(--ink);border:0!important;box-shadow:inset 0 1px 0 var(--mx-edge),inset 0 0 0 1px var(--mx-edge-soft),0 0 0 1px var(--line),0 2px 6px -3px #461e2a24!important}
  .btn,.chipbtn,.tbl,.tbuser{border-radius:13px}
  input::placeholder,textarea::placeholder{color:var(--mx-ph)}
  .btn:hover,.chipbtn:hover,.tbl:hover,.tbuser:hover{background-color:var(--mx-hi2)!important}
  .btn.primary{background:linear-gradient(180deg,color-mix(in oklab,var(--ax,#ff7ba1) 78%,#fff),var(--ax,#ff7ba1) 60%)!important;color:var(--ax-ink,#2a0814);box-shadow:inset 0 1px 0 #ffffff8c,inset 0 -1px 0 #0000001a,0 8px 20px -8px var(--ax,#ff7ba1)!important}
  .btn.primary:hover{filter:brightness(1.06)}
  .seg{border-radius:13px;padding:3px;gap:2px}
  .seg button{border-radius:10px!important;padding:7px 13px}
  .seg button:focus-visible,.tab:focus-visible,.chipbtn:focus-visible,.btn:focus-visible{outline:2px solid var(--ax-edge,#ff7ba144);outline-offset:-2px;border-radius:inherit}
  .seg button{border:0;background:transparent;color:var(--mute);box-shadow:none!important}.seg button.on,.seg button[aria-pressed="true"]{background:linear-gradient(180deg,color-mix(in oklab,var(--ax,#ff7ba1) 78%,#fff),var(--ax,#ff7ba1) 60%)!important;color:var(--ax-ink,#2a0814);box-shadow:inset 0 1px 0 #ffffff8c,0 6px 14px -8px var(--ax,#ff7ba1)!important}
  .chipbtn.on{background:linear-gradient(180deg,color-mix(in oklab,var(--ax,#ff7ba1) 78%,#fff),var(--ax,#ff7ba1) 60%)!important;color:var(--ax-ink,#2a0814)}.chipbtn.amber{background-color:var(--warn-soft)!important;color:var(--warn)}
  select option{background:var(--mx-opaque);color:var(--ink)}
  /* status colours: green stays green */
  .pill{background:var(--mx-hi);color:var(--ink)}.pill.ok{background:var(--good-soft);color:var(--good)}.pill.bad{background:var(--rust-soft);color:var(--rust)}.pill.wait{background:var(--warn-soft);color:var(--warn)}
  .chip.ok{background:var(--good-soft);color:var(--good)}.chip.bad{background:var(--rust-soft);color:var(--rust)}.chip.wait{background:var(--warn-soft);color:var(--warn)}
  .chbar{background:var(--mx-track)}.chbar i,[style*="6FE3A8"]{background:linear-gradient(90deg,var(--ax-hi,#ff95b4),var(--ax,#e2587f))!important}
  .ring i{background:conic-gradient(var(--c) calc(var(--p)*1%),var(--mx-track) 0)!important}.ring i::before{background:var(--mx-opaque)!important;color:var(--mx-strong)}
  .rpstar{color:var(--mx-track)}.rpstar.on{color:#f2b04e}
  .tab b,.pill{border-radius:99px}
  a{color:var(--pine)}
  ::selection{background:var(--ax-soft,#ff7ba155)}
  ::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:var(--mx-edge-soft);border-radius:10px}::-webkit-scrollbar-track{background:transparent}
  .oscrim.on{background:var(--mx-scrim);backdrop-filter:blur(4px)}
  #stToast{background:var(--mx-solid)!important;color:var(--ink)!important;border:1px solid var(--mx-edge-soft);border-radius:14px}
  .pr{border-radius:20px;box-shadow:var(--mx-lift)}
  /* appearance page */
  .apgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:760px}
  .aptheme{position:relative;text-align:left;border:1px solid var(--mx-edge-soft);border-radius:18px;padding:10px;background:var(--mx-hi);cursor:pointer;color:var(--ink)}
  .aptheme.on{border-color:var(--pine);box-shadow:0 0 0 1px var(--pine)}
  .aptheme .pv{display:flex;gap:7px;height:80px;border-radius:14px;padding:7px;margin-bottom:8px;overflow:hidden}.aptheme .pv i{display:block;border-radius:10px}
  .pv .hf{border-radius:0}
  .pv.l{background:#f7e6e4}.pv.l .s{width:30%;background:#fffdfb}.pv.l .m{flex:1;display:flex;flex-direction:column;gap:5px}.pv.l .m i:first-child{height:14px;background:#fffdfb}.pv.l .m i:last-child{flex:1;background:#e3bcc8}
  .pv.d{background:#0c0709}.pv.d .s{width:30%;background:#2a1e22}.pv.d .m{flex:1;display:flex;flex-direction:column;gap:5px}.pv.d .m i:first-child{height:14px;background:#2a1e22}.pv.d .m i:last-child{flex:1;background:#b88d9a}
  .pv.s{padding:0;gap:0;overflow:hidden}.pv .hf{flex:1;display:flex;gap:6px;padding:6px}.pv .hf .m{flex:1;display:flex;flex-direction:column;gap:5px}.pv .hf.l{background:#f7e6e4}.pv .hf.d{background:#0c0709}
  .pv .hf .s{width:28%;border-radius:8px}.pv .hf.l .s,.pv .hf.l .m i:first-child{background:#fffdfb}.pv .hf.l .m i:last-child{background:#e3bcc8}.pv .hf.d .s,.pv .hf.d .m i:first-child{background:#2a1e22}.pv .hf.d .m i:last-child{background:#b88d9a}.pv .hf .m i:first-child{height:14px}.pv .hf .m i:last-child{flex:1}
  .apsw{display:flex;gap:18px;flex-wrap:wrap;margin-top:10px}
  .apsw button{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;color:var(--ink);font-weight:600;font-size:12.5px;cursor:pointer}
  .apsw .dot{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;border:2px solid transparent;box-shadow:inset 0 0 0 2px #ffffff40;color:#fff;font-size:15px}
  .apsw button.on .dot{border-color:var(--ink)}
  .apsw input[type=color]{position:absolute;top:0;left:50%;transform:translateX(-50%);width:34px;height:34px;padding:0;border:0;opacity:0;cursor:pointer}
  .apheading{font-weight:800;font-size:15px;margin:0}.apsubt{color:var(--mute);font-size:12.5px;margin:2px 0 12px}
  /* icon-only sidebar */
  html.mx-rail .side{padding:16px 10px 12px;overflow-x:hidden}
  html.mx-rail .side .collapse{display:none}
  html.mx-rail .side .tl,html.mx-rail .side .sgroup,html.mx-rail .side .sfoot,html.mx-rail .side .tab.sub,html.mx-rail .side .sbrand img{display:none!important}
  html.mx-rail .side .tab{justify-content:center;padding:12px 0;position:relative}
  html.mx-rail .side .tab b{position:absolute;top:2px;right:6px;font-size:10px;padding:0 6px;line-height:1.5}
  html.mx-rail .side .sbrand{justify-content:center;padding:2px 0 14px}
  html.mx-rail .side nav.tabs{gap:6px}
}
/* ===== v4 phone theme: the same frosted glass, orbs and accent colours as desktop (phones only) ===== */
@media (max-width:900px){
  html[data-mx][data-mx]{
    --b-bg1:var(--bg);--b-bg2:var(--bg);--b-card:var(--mx-glass);--b-soft:var(--mx-hi);
    --b-lav:var(--ax-soft,#ff7ba124);--b-lav-ink:var(--ax-text,#ff9ebb);--b-but:var(--warn-soft);--b-but-ink:var(--warn);
    --b-dark:var(--ax,#ff7ba1);--b-dark-ink:var(--ax-ink,#2a0814);--b-ink:var(--ink);--b-mute:var(--mute);
    --b-ok:var(--good);--b-ok-bg:var(--good-soft);--b-warn:var(--warn);--b-warn-bg:var(--warn-soft);--b-bad:var(--rust);--b-bad-bg:var(--rust-soft);
    --b-line:var(--line);--b-sh:var(--mx-lift);--b-sh2:var(--mx-lift);
    --m-amber:var(--warn);--m-amber-soft:var(--warn-soft);
  }
  html[data-mx] body{font-family:Urbanist,Manrope,-apple-system,system-ui,sans-serif}
  html[data-mx] #hubBar{display:none!important}
  /* top bar: a floating glass strip */
  html[data-mx] header.top{background:transparent!important;border:0!important;box-shadow:none;padding-left:10px;padding-right:10px;padding-top:calc(8px + env(safe-area-inset-top))}
  html[data-mx] header.top .bar{height:56px;padding:0 10px 0 14px;border-radius:20px}
  html[data-mx] header.top .icon-btn,html[data-mx] header.top .bar .btn,html[data-mx] header.top .bar .ctrl{background:var(--mx-hi)!important;color:var(--ink)!important;border:0!important;box-shadow:inset 0 0 0 1px var(--mx-edge-soft)}
  html[data-mx] #phead:not([hidden]){background:transparent!important}
  html[data-mx] #pTitle,html[data-mx] .mh1{color:var(--mx-strong);font-weight:500}
  html[data-mx] .mh2{color:var(--mute)}
  html[data-mx] .mribbon{color:var(--ax-soft,#ff7ba124);opacity:.9}
  html[data-mx] .mlogo,html[data-mx] .splogo{filter:none}
  html[data-mx="light"] .mlogo,html[data-mx="light"] .splogo{filter:invert(1) brightness(.25)}
  html[data-mx="dark"] .mlogo,html[data-mx="dark"] .splogo{filter:invert(1)}
  html[data-mx] #splash{background:var(--bg)}
  /* glass surfaces */
  html[data-mx] header.top .bar,html[data-mx] .mtile,html[data-mx] .mrow,html[data-mx] .dcard,html[data-mx] .kpi,html[data-mx] .wcard,html[data-mx] .ovtbl,html[data-mx] .rpcard,html[data-mx] .stlist.sheet,html[data-mx] .stchip,
  html[data-mx] #setupGate,html[data-mx] #setupBody>.sheet,html[data-mx] .empty,html[data-mx] .mstore,html[data-mx] .mavatar,html[data-mx] #pBack,html[data-mx] #pMore,html[data-mx] #bnav,html[data-mx] .psbody,html[data-mx] .odrawer,html[data-mx] .ofilter,html[data-mx] #log,html[data-mx] .tbox,html[data-mx] .cncard,html[data-mx] .cnpanel,html[data-mx] .toolbar,html[data-mx] #prBody .pr td.kpi,html[data-mx] #prBody .pr details.prfold,html[data-mx] #prBody .pr table:not(.cardt):not(.kpis),html[data-mx] #prBody .pr table.cardt tr{
    background-color:var(--mx-glass)!important;
    background-image:radial-gradient(130% 70% at 0% 0%,var(--mx-catch),transparent 58%),linear-gradient(180deg,var(--mx-sheen),transparent 38%),linear-gradient(0deg,var(--mx-pool),transparent 22%)!important;
    box-shadow:var(--mx-inset),var(--mx-lift)!important;border:0!important;color:var(--ink);
    -webkit-backdrop-filter:blur(18px) saturate(190%);backdrop-filter:blur(18px) saturate(190%)}
  html[data-mx] .toolbar{-webkit-backdrop-filter:none;backdrop-filter:none;background-color:var(--mx-solid)!important}
  html[data-mx] .odrawer,html[data-mx] .ofilter,html[data-mx] .psbody{background-color:var(--mx-solid)!important}
  html[data-mx] .mtile,html[data-mx] .mrow,html[data-mx] .dcard,html[data-mx] .kpi,html[data-mx] .wcard,html[data-mx] .ovtbl,html[data-mx] .rpcard,html[data-mx] .stlist.sheet,html[data-mx] .stchip,html[data-mx] #bnav,html[data-mx] .psbody,html[data-mx] header.top .bar,html[data-mx] .mstore,html[data-mx] #setupGate,html[data-mx] #setupBody>.sheet,html[data-mx] .empty,html[data-mx] #pBack,html[data-mx] #pMore{position:relative;isolation:isolate}
  html[data-mx] #bnav{position:fixed}
  html[data-mx] .mtile::before,html[data-mx] .mrow::before,html[data-mx] .dcard::before,html[data-mx] .kpi::before,html[data-mx] .wcard::before,html[data-mx] .ovtbl::before,html[data-mx] .rpcard::before,html[data-mx] .stlist.sheet::before,html[data-mx] .stchip::before,html[data-mx] #bnav::before,html[data-mx] .psbody::before,html[data-mx] header.top .bar::before,html[data-mx] .mstore::before,html[data-mx] #setupGate::before,html[data-mx] #setupBody>.sheet::before,html[data-mx] .empty::before,html[data-mx] #pBack::before,html[data-mx] #pMore::before{
    content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;z-index:1;
    background:linear-gradient(145deg,var(--mx-rim-a),var(--mx-rim-b) 32%,transparent 52%,var(--mx-rim-b) 78%,var(--mx-rim-a))!important;
    -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
  html[data-mx] .mtile,html[data-mx] .dcard,html[data-mx] .kpi,html[data-mx] .wcard,html[data-mx] .rpcard{border-radius:24px}
  html[data-mx] .mtile.mt-dark,html[data-mx] .mtile.hero,html[data-mx] #dGrid .dcard:nth-child(2),html[data-mx] .mtile.mt-tall{color:var(--ink)}
  html[data-mx] .mtile.mt-dark,html[data-mx] .mtile.hero,html[data-mx] .mtile.mt-lav,html[data-mx] .stalert,html[data-mx] .ratiobox,html[data-mx] .pfilt{background-color:var(--ax-soft,#ff7ba124)!important}
  html[data-mx] .mtile.mt-dark .ms,html[data-mx] .mtile.hero .ms{color:inherit}
  html[data-mx] .mtile .mi,html[data-mx] .mtile.mt-dark .mi,html[data-mx] .mtile.hero .mi,html[data-mx] .mtile.mt-white .mi,html[data-mx] .mtile.mt-tall .mi,html[data-mx] .mri{background:var(--ax-soft,#ff7ba124)!important;color:var(--ax-text,#ff9ebb)!important}
  html[data-mx] .mtile .mc{background:var(--mx-hi)!important;color:var(--ink)!important}
  html[data-mx] .mtile.mt-tall .mc{background:none!important;color:var(--mx-strong)!important}
  html[data-mx] .mtile.mt-but{background-color:var(--warn-soft)!important;color:var(--warn)}
  html[data-mx] .mtile.attn,html[data-mx] .mtile[data-tab="waiting"].attn{background-color:var(--rust-soft)!important}
  html[data-mx] .mavatar{color:var(--ink)}
  html[data-mx] .mstore i{background:linear-gradient(135deg,var(--ax-mark-a,#e2587f),var(--ax-mark-b,#a62e51))}
  /* bottom bar */
  html[data-mx] #bnav button{color:var(--mute)}
  html[data-mx] #bnav{border-radius:30px;padding:6px;-webkit-backdrop-filter:blur(22px) saturate(220%);backdrop-filter:blur(22px) saturate(220%)}
  html[data-mx] #bnav button{border-radius:24px}
  html[data-mx] #bnav button:focus,html[data-mx] #bnav button:focus-visible{outline:none}
  html[data-mx] #bnav button{position:relative;z-index:1}
  html[data-mx] #bnav .bn-pill{position:absolute;left:0;top:0;z-index:0;pointer-events:none;border-radius:24px;opacity:0;background:linear-gradient(180deg,color-mix(in oklab,var(--ax,#ff7ba1) 78%,#fff),var(--ax,#ff7ba1) 60%);box-shadow:inset 0 1px 0 #ffffff8c,0 8px 20px -8px var(--ax,#ff7ba1)}
  html[data-mx] #bnav .bn-pill.ready{transition:transform .55s cubic-bezier(.16,1,.3,1),width .45s cubic-bezier(.16,1,.3,1),opacity .2s}
  html[data-mx] #bnav button[aria-selected="true"],html[data-mx] #bnav button.mxm-sel{background:transparent!important;box-shadow:none!important;color:var(--ax-ink,#2a0814)!important}
  html[data-mx] #bnav:has(.mxm-sel) button[aria-selected="true"]:not(.mxm-sel){color:var(--mute)!important}
  html[data-mx] #bnav button[aria-selected="true"]:not(.mxm-sel) svg{color:var(--ax-ink,#2a0814)}
  html[data-mx] #phead:not([hidden]){margin:0 0 var(--m-s3);padding:8px;border-radius:24px;background-color:var(--mx-glass)!important;background-image:radial-gradient(130% 70% at 0% 0%,var(--mx-catch),transparent 58%),linear-gradient(180deg,var(--mx-sheen),transparent 38%)!important;box-shadow:var(--mx-inset),var(--mx-lift);-webkit-backdrop-filter:blur(18px) saturate(190%);backdrop-filter:blur(18px) saturate(190%);position:sticky;top:8px}
  html[data-mx] #pBack,html[data-mx] #pMore{box-shadow:inset 0 0 0 1px var(--mx-edge-soft)!important;background-color:var(--mx-hi)!important;-webkit-backdrop-filter:none;backdrop-filter:none}
  html[data-mx] #pBack::before,html[data-mx] #pMore::before{display:none}
  html[data-mx] .seg{background:var(--mx-hi);border-radius:18px;padding:4px!important;margin:0;gap:2px;box-shadow:inset 0 0 0 1px var(--mx-edge-soft);overflow-x:auto}
  html[data-mx] .seg button{background:transparent!important;border-radius:14px!important;box-shadow:none}
  html[data-mx] .seg button.on,html[data-mx] .seg button[aria-pressed="true"],html[data-mx] .seg button[aria-selected="true"]{background:var(--mx-hi2)!important;color:var(--mx-strong)!important;box-shadow:inset 0 1px 0 #ffffff26!important}

  html[data-mx] #bnav .bb{background:var(--ax,#ff7ba1);color:var(--ax-ink,#2a0814);border-color:transparent}
  html[data-mx] #bnav button[aria-selected="true"] .bb{background:var(--ax,#ff7ba1);color:var(--ax-ink,#2a0814)}
  html[data-mx] #bnav .bb.alert{background:var(--rust);color:#fff}
  /* controls */
  html[data-mx] .btn,html[data-mx] .daterange,html[data-mx] .chipbtn,html[data-mx] input:not([type=checkbox]):not([type=radio]):not([type=color]),html[data-mx] select,html[data-mx] textarea{background-color:var(--mx-hi)!important;color:var(--ink);border:0!important;box-shadow:inset 0 0 0 1px var(--mx-edge-soft)}
  html[data-mx] .btn.primary,html[data-mx] .adone,html[data-mx] .btn.on,html[data-mx] .chipbtn.on{background:linear-gradient(180deg,color-mix(in oklab,var(--ax,#ff7ba1) 78%,#fff),var(--ax,#ff7ba1) 60%)!important;color:var(--ax-ink,#2a0814)!important;box-shadow:inset 0 1px 0 #ffffff8c,inset 0 -1px 0 #0000001a,0 8px 20px -8px var(--ax,#ff7ba1)!important}
  html[data-mx] .seg button{background:var(--mx-hi);color:var(--mute);border:0}
  html[data-mx] input::placeholder,html[data-mx] textarea::placeholder{color:var(--mx-ph)}
  html[data-mx] select option{background:var(--mx-opaque);color:var(--ink)}
  html[data-mx] .chip,html[data-mx] .pill{background:var(--mx-hi);color:var(--ink)}
  html[data-mx] .chip.ok,html[data-mx] .pill.ok,html[data-mx] .stpill.ok{background:var(--good-soft);color:var(--good)}
  html[data-mx] .chip.bad,html[data-mx] .pill.bad,html[data-mx] .stchip.out{background:var(--rust-soft);color:var(--rust)}
  html[data-mx] .chip.wait,html[data-mx] .pill.wait{background:var(--warn-soft);color:var(--warn)}
  html[data-mx] .chbar{background:var(--mx-track)}html[data-mx] .chbar i{background:linear-gradient(90deg,var(--ax-hi,#ff95b4),var(--ax,#e2587f))!important}
  html[data-mx] th{background:var(--mx-th)!important;color:var(--mute)!important}
  html[data-mx] td,html[data-mx] th{border-color:var(--line)!important}
  html[data-mx] .kpi .kv,html[data-mx] .dcard .dv{color:var(--mx-strong)}
  html[data-mx] .kpi .ki{background:var(--ax-soft,#ff7ba124)!important;color:var(--ax-text,#ff9ebb)!important}html[data-mx] .kpi:nth-child(4n+2) .ki{background:#8cbdf024!important;color:var(--info)!important}html[data-mx] .kpi:nth-child(4n+3) .ki{background:var(--warn-soft)!important;color:var(--warn)!important}html[data-mx] .kpi:nth-child(4n+4) .ki,html[data-mx] .kpi.bad .ki{background:var(--rust-soft)!important;color:var(--rust)!important}
  html[data-mx] .kpi .kd{background:var(--mx-hi);color:var(--mute)}html[data-mx] .kpi .kd.up{background:var(--good-soft);color:var(--good)}html[data-mx] .kpi .kd.dn{background:var(--rust-soft);color:var(--rust)}
  html[data-mx] .psback,html[data-mx] .oscrim{background:var(--mx-scrim)}
  html[data-mx] .psgrab{background:var(--mx-edge)}
  html[data-mx] .dcard .dl{flex-wrap:wrap!important;row-gap:2px}
  html[data-mx] .dcard .dl span{flex:1 1 auto}
  html[data-mx] .dcard .dl b{flex:0 1 auto!important;min-width:0;max-width:100%;text-align:right;overflow-wrap:anywhere}
  html[data-mx] .dcard{overflow:hidden;min-width:0}
  html[data-mx] .wrow{flex-wrap:wrap;gap:2px 10px}html[data-mx] .wrow>div:first-child{flex:1 1 90px;min-width:0;overflow-wrap:anywhere}html[data-mx] .wrow .wr{white-space:normal;flex:0 1 auto;margin-left:auto}
  /* dashboard header (phone) */
  .dhd{display:flex;align-items:center;gap:5px;margin:0 0 14px;padding:7px 8px;min-height:58px;border-radius:22px;position:sticky;top:8px;z-index:25;background-color:var(--mx-glass);
    background-image:radial-gradient(130% 70% at 0% 0%,var(--mx-catch),transparent 58%),linear-gradient(180deg,var(--mx-sheen),transparent 38%);box-shadow:var(--mx-inset),var(--mx-lift);-webkit-backdrop-filter:blur(18px) saturate(190%);backdrop-filter:blur(18px) saturate(190%)}
  .dhd::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;background:linear-gradient(145deg,var(--mx-rim-a),var(--mx-rim-b) 32%,transparent 52%,var(--mx-rim-b) 78%,var(--mx-rim-a));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
  .dhd button{border:0;cursor:pointer;color:var(--ink);font:inherit;position:relative;flex:none}
  .dhd-menu{width:28px;height:42px;background:none}.dhd-menu svg,.dhd-b svg,.dhd-plus svg{width:20px;height:20px}
  .dhd-mark{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;flex:none;font-weight:800;font-size:16px;color:#fff;background:linear-gradient(135deg,var(--ax-mark-a,#e2587f),var(--ax-mark-b,#a62e51));box-shadow:inset 0 1px 0 #ffffff55}
  .dhd-t{flex:1;min-width:0;font-size:16px;font-weight:700;letter-spacing:-.01em;color:var(--mx-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-left:2px}
  .dhd-b{width:38px;height:40px;border-radius:13px;background:var(--mx-hi);box-shadow:inset 0 0 0 1px var(--mx-edge-soft);display:grid;place-items:center}
  .dhd-n{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:var(--ax,#ff7ba1);color:var(--ax-ink,#2a0814);font-style:normal;font-size:11.5px;font-weight:800;display:grid;place-items:center;box-shadow:0 0 0 2px var(--mx-opaque)}
  .dhd-n[hidden]{display:none}
  .dhd-plus{width:38px;height:40px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(180deg,color-mix(in oklab,var(--ax,#ff7ba1) 78%,#fff),var(--ax,#ff7ba1) 60%);color:var(--ax-ink,#2a0814)!important;box-shadow:inset 0 1px 0 #ffffff8c,0 8px 20px -8px var(--ax,#ff7ba1)}
  .dhd-av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,var(--ax-hi,#ff95b4),var(--ax,#e2587f));color:var(--ax-ink,#2a0814)!important;font-weight:800;font-size:15px;display:grid;place-items:center}
  /* appearance (phone) */
  .apside{display:none!important}
  .apgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .aptheme{position:relative;text-align:center;border:0;border-radius:18px;padding:8px;background:var(--mx-hi);box-shadow:inset 0 0 0 1px var(--mx-edge-soft);cursor:pointer;color:var(--ink);font:inherit;font-size:13px;font-weight:700}
  .aptheme.on{box-shadow:inset 0 0 0 2px var(--pine)}
  .aptheme .pv{display:flex;gap:6px;height:64px;border-radius:12px;padding:6px;margin-bottom:6px;overflow:hidden}.aptheme .pv i{display:block;border-radius:8px}
  .pv.l{background:#f7e6e4}.pv.l .s{width:30%;background:#fffdfb}.pv.l .m{flex:1;display:flex;flex-direction:column;gap:5px}.pv.l .m i:first-child{height:12px;background:#fffdfb}.pv.l .m i:last-child{flex:1;background:#e3bcc8}
  .pv.d{background:#0c0709}.pv.d .s{width:30%;background:#2a1e22}.pv.d .m{flex:1;display:flex;flex-direction:column;gap:5px}.pv.d .m i:first-child{height:12px;background:#2a1e22}.pv.d .m i:last-child{flex:1;background:#b88d9a}
  .pv.s{padding:0;gap:0}.pv .hf{flex:1;display:flex;gap:5px;padding:5px;border-radius:0}.pv .hf .m{flex:1;display:flex;flex-direction:column;gap:4px}.pv .hf.l{background:#f7e6e4}.pv .hf.d{background:#0c0709}
  .pv .hf .s{width:28%;border-radius:6px}.pv .hf.l .s,.pv .hf.l .m i:first-child{background:#fffdfb}.pv .hf.l .m i:last-child{background:#e3bcc8}.pv .hf.d .s,.pv .hf.d .m i:first-child{background:#2a1e22}.pv .hf.d .m i:last-child{background:#b88d9a}.pv .hf .m i:first-child{height:12px}.pv .hf .m i:last-child{flex:1}
  .apsw{display:flex;flex-wrap:wrap;gap:14px 16px;margin-top:6px}
  .apsw button{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;border:0!important;background:none!important;box-shadow:none!important;color:var(--ink);font-weight:600;font-size:12px;cursor:pointer;padding:0;min-height:0}
  .apsw .dot{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:2px solid transparent;box-shadow:inset 0 0 0 2px #ffffff40;color:#fff;font-size:15px}
  .apsw button.on .dot{border-color:var(--ink)}
  .apsw input[type=color]{position:absolute;top:0;left:50%;transform:translateX(-50%);width:38px;height:38px;padding:0;border:0!important;opacity:0;cursor:pointer;background:none!important;box-shadow:none!important}
  .apheading{font-weight:800;font-size:16px;margin:0}.apsubt{color:var(--mute);font-size:13px;margin:2px 0 12px;line-height:1.4}
  #p-appearance .wcard,#p-connections .wcard{padding:18px}
  /* More: bottom glass sheet */
  .mxm-scrim{position:fixed;inset:0;z-index:95;background:rgba(40,14,24,.16);-webkit-backdrop-filter:blur(10px) saturate(140%);backdrop-filter:blur(10px) saturate(140%);opacity:0;transition:opacity .3s ease}
  html[data-mx="dark"] .mxm-scrim{background:rgba(0,0,0,.4)}
  .mxm-scrim.on{opacity:1}
  .mxm{position:fixed;left:0;right:0;bottom:0;z-index:96;max-height:92dvh;display:flex;flex-direction:column;border-radius:26px 26px 0 0;overflow:hidden;background-color:var(--mx-solid);
    background-image:radial-gradient(130% 70% at 0% 0%,var(--mx-catch),transparent 58%),linear-gradient(180deg,var(--mx-sheen),transparent 38%),linear-gradient(0deg,var(--mx-pool),transparent 22%);
    box-shadow:var(--mx-inset),0 -30px 70px -26px #000000a6;-webkit-backdrop-filter:blur(48px) saturate(200%);backdrop-filter:blur(48px) saturate(200%);color:var(--ink);
    transform:translateY(105%);transition:transform .38s cubic-bezier(.22,1,.36,1);will-change:transform}
  .mxm.on{transform:none}
  .mxm::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;z-index:2;background:linear-gradient(145deg,var(--mx-rim-a),var(--mx-rim-b) 32%,transparent 52%,var(--mx-rim-b) 78%,var(--mx-rim-a));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
  .mxm-grip{display:grid;place-items:center;height:18px;flex:none;padding-top:4px}.mxm-grip i{width:40px;height:5px;border-radius:5px;background:var(--mx-edge)}
  .mxm-head{display:flex;align-items:flex-start;gap:12px;padding:6px 18px 14px 20px;border-bottom:1px solid var(--line);flex:none}
  .mxm-head>div{flex:1;min-width:0}.mxm-head h2{margin:0;font-size:26px;font-weight:700;letter-spacing:-.02em;line-height:1.15;color:var(--mx-strong)}.mxm-head p{margin:4px 0 0;font-size:13.5px;color:var(--mute)}
  .mxm-x{width:40px;height:40px;border:0;border-radius:12px;background:transparent;color:var(--ink);display:grid;place-items:center;cursor:pointer}.mxm-x svg{width:22px;height:22px}
  .mxm-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px 18px calc(28px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:6px}
  .mxm-new{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:6px}
  .mxm-q{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border:0;border-radius:16px;background:var(--mx-hi);box-shadow:inset 0 0 0 1px var(--mx-edge-soft);color:var(--ink);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}.mxm-q svg{width:22px;height:22px;color:var(--ax-text,#ff9ebb)}
  .mxm-gl{font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--mx-ph);padding:14px 10px 4px}
  .mxm-area{border-radius:16px}.mxm-area.on{background:var(--mx-hi)}
  .mxm-head2{display:flex;align-items:center;gap:12px;width:100%;padding:10px;border:0;background:none;color:var(--ink);font:inherit;font-size:17px;font-weight:600;text-align:left;cursor:pointer}.mxm-head2 b{flex:1;font-weight:600}
  .mxm-ico{width:34px;height:34px;border-radius:11px;background:var(--mx-th);box-shadow:inset 0 0 0 1px var(--line);color:var(--ax-text,#ff9ebb);display:grid;place-items:center;flex:none}.mxm-ico svg{width:18px;height:18px}
  .mxm-cnt{min-width:22px;height:20px;padding:0 7px;border-radius:99px;background:var(--ax,#ff7ba1);color:var(--ax-ink,#2a0814);font-size:11.5px;font-weight:700;display:inline-grid;place-items:center}
  .mxm-subs{display:flex;flex-wrap:wrap;gap:6px;padding:0 10px 12px 56px}
  .mxm-chip{height:36px;padding:0 12px;border:0;border-radius:11px;background:var(--mx-th);box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center}
  .mxm-chip.on{background:var(--ax,#ff7ba1);color:var(--ax-ink,#2a0814);box-shadow:none}
  body.mxm-open{overflow:hidden}
  /* neon dashboards: dark glass in both themes */
  html[data-mx] .sxhero,html[data-mx] .sxc,html[data-mx] .sxtile{background-color:#0b0b10b3!important;background-image:radial-gradient(130% 70% at 0% 0%,#ffffff14,transparent 58%)!important;border:1px solid #ffffff1f!important;-webkit-backdrop-filter:blur(18px) saturate(190%);backdrop-filter:blur(18px) saturate(190%);box-shadow:var(--mx-lift)!important}
}

/* ===== motion (same easing and timing as the reference; off when the device asks for reduced motion) ===== */
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
@keyframes mxRise{from{opacity:0;transform:translateY(8px)}}
@keyframes mxPop{from{opacity:0;transform:translateY(-18px) scale(.97)}}
@keyframes mxPopC{from{opacity:0;transform:translate(-50%,calc(-50% - 18px)) scale(.97)}}
@keyframes mxFade{from{opacity:0}}
@keyframes mxSheetUp{from{opacity:0;transform:translateY(40px)}}
@keyframes mxBar{from{transform:scaleX(0)}}
@keyframes mxBreathe{0%,100%{box-shadow:0 0 0 0 #208c5273}50%{box-shadow:0 0 0 5px #208c5200}}
@media (prefers-reduced-motion:no-preference){
  html[data-mx] .panel:not([hidden]){animation:none!important}
  @media (max-width:900px){
    html[data-mx] .psbody{animation:mxSheetUp .5s cubic-bezier(.16,1,.3,1)}
    html[data-mx] .psback{animation:mxFade .25s ease}
    html[data-mx] .mtile:active,html[data-mx] .mrow:active,html[data-mx] .dcard:active,html[data-mx] .rpcard:active,html[data-mx] .btn:active,html[data-mx] .dhd button:active,html[data-mx] #pBack:active,html[data-mx] #pMore:active{transform:scale(.97);transition:transform .12s}
    html[data-mx] #bnav button:active{transform:scale(.92)}
  }
  html[data-mx] .tbmenu.on,html[data-mx] .ovmenu.on,html[data-mx] #waPanel.open{animation:mxPop .45s cubic-bezier(.34,1.56,.64,1)}
  html[data-mx] .ofilter.on{animation:mxPopC .45s cubic-bezier(.34,1.56,.64,1)}
  html[data-mx] .oscrim.on{animation:mxFade .25s ease}
  html[data-mx] .odrawer{transition:transform .5s cubic-bezier(.16,1,.3,1),visibility 0s .5s;visibility:hidden}
  html[data-mx] .odrawer.on{visibility:visible;transition:transform .5s cubic-bezier(.16,1,.3,1),visibility 0s}
  html[data-mx] .tab[aria-selected="true"]{transition:background-color .2s}
}

@media (min-width:901px){
  html[data-mx] .tbdate.crumbs{display:flex!important;align-items:center;gap:8px;text-transform:none;letter-spacing:0;font-size:13px;font-weight:600;color:var(--mute);white-space:nowrap}
  html[data-mx] .tbdate.crumbs i{font-style:normal;opacity:.6}html[data-mx] .tbdate.crumbs b{color:var(--mx-strong);font-weight:700}
  html[data-mx] .tbl.srch{width:260px;justify-content:flex-start;gap:10px;color:var(--mute)!important;font-weight:600}html[data-mx] .tbl.srch span{overflow:hidden;text-overflow:ellipsis}
  html[data-mx] nav.tabs{position:relative}
  html[data-mx] nav.tabs .tab{position:relative;z-index:1}
  html[data-mx] .snav-pill{position:absolute;left:0;top:0;z-index:0;pointer-events:none;border-radius:14px;opacity:0;background:linear-gradient(135deg,var(--ax-a1,#e2587f55),var(--ax-a2,#a62e5133));box-shadow:inset 0 1px 0 #ffffff26,inset 0 0 0 1px var(--ax-edge,#ff7ba133)}
  html[data-mx] .snav-pill.ready{transition:transform .55s cubic-bezier(.16,1,.3,1),width .45s cubic-bezier(.16,1,.3,1),height .45s cubic-bezier(.16,1,.3,1),opacity .2s}
  html[data-mx] .tab[aria-selected="true"]:not(.sub){background:transparent!important;border-color:transparent!important;box-shadow:none!important}
  html[data-mx] .tab.sub.show{animation:mxSub .4s cubic-bezier(.215,.61,.355,1) backwards}
  html[data-mx] .tab.sub.show:nth-of-type(n){animation-delay:.08s}
}
@keyframes mxSub{from{opacity:0;transform:translateX(-8px)}}
.odrawer:not(.on){visibility:hidden}

/* ===== Chitral House: keep this app's own controls visible inside the new look ===== */
html[data-mx] #refresh,html[data-mx] #waOpen{display:inline-flex!important}
html[data-mx] #installBtn:not([hidden]){display:inline-flex!important}
html[data-mx] #waPanel .appear{display:none}
html[data-mx] .tbright{margin-left:0}
@media (min-width:901px){html[data-mx] header.top .bar{gap:10px}html[data-mx] header.top .bar .ctrl{white-space:nowrap}}

/* ===== glass for the report pages (Total delivery, TCS delivery, Sales, Profit): same recipe as the cards, readable in light and dark ===== */
html[data-mx] .chart,html[data-mx] .ratiobox,html[data-mx] .lst details,html[data-mx] .stchip,html[data-mx] .stlist,html[data-mx] #totBody .tbox,html[data-mx] #repBody .tbox{background-color:var(--mx-glass)!important;background-image:radial-gradient(130% 70% at 0% 0%,var(--mx-catch),transparent 58%),linear-gradient(180deg,var(--mx-sheen),transparent 38%),linear-gradient(0deg,var(--mx-pool),transparent 22%)!important;box-shadow:var(--mx-inset),var(--mx-lift)!important;border:0!important;color:var(--ink);-webkit-backdrop-filter:blur(18px) saturate(190%);backdrop-filter:blur(18px) saturate(190%)}
html[data-mx] .chart,html[data-mx] .ratiobox{border-radius:20px}
html[data-mx] .ratiobox .big{color:var(--ax-text,var(--pine))}
html[data-mx] .meter{background:var(--mx-track)}html[data-mx] .meter i{background:linear-gradient(90deg,var(--ax-hi,#ff95b4),var(--ax,#e2587f))}
html[data-mx] .lst td,html[data-mx] .lst table td{border-color:var(--line)}
@media (max-width:900px){
  html[data-mx] .sxwrap{color:var(--ink)}
  html[data-mx] .sxhero,html[data-mx] .sxc,html[data-mx] .sxtile{background-color:var(--mx-glass)!important;background-image:radial-gradient(130% 70% at 0% 0%,var(--mx-catch),transparent 58%),linear-gradient(180deg,var(--mx-sheen),transparent 38%),linear-gradient(0deg,var(--mx-pool),transparent 22%)!important;border:0!important;color:var(--ink);box-shadow:var(--mx-inset),var(--mx-lift)!important;-webkit-backdrop-filter:blur(18px) saturate(190%);backdrop-filter:blur(18px) saturate(190%)}
  html[data-mx] .sxhero h2,html[data-mx] .sxc h3,html[data-mx] .sxnum,html[data-mx] .sxtv,html[data-mx] .sxrt,html[data-mx] .sxleg,html[data-mx] .sxat,html[data-mx] .sxkv{color:var(--mx-strong)}
  html[data-mx] .sxsub,html[data-mx] .sxms,html[data-mx] .sxts,html[data-mx] .sxrs,html[data-mx] .sxkl,html[data-mx] .sxtl,html[data-mx] .sxkey,html[data-mx] .sxn,html[data-mx] .sxah,html[data-mx] .sxah b{color:var(--mute)}
  html[data-mx] .sxar,html[data-mx] .sxkv{border-color:var(--line)}
  html[data-mx] .sxbar,html[data-mx] .dseg{background:var(--mx-track)}
  html[data-mx] .sxbar u{background:var(--ink)}
  html[data-mx] .sxl{fill:var(--mute)}html[data-mx] .sxv{fill:var(--ink)}html[data-mx] .sxy{stroke:var(--mx-opaque)}
  html[data-mx] .sxch.up,html[data-mx] .sxok{color:var(--good)}html[data-mx] .sxch.dn,html[data-mx] .sxwarn{color:var(--rust)}
  html[data-mx] .sxok{background:var(--good-soft)}html[data-mx] .sxok.bad{background:var(--rust-soft);color:var(--rust)}
  html[data-mx] .sxbadge{background:var(--good-soft);color:var(--good)}
  html[data-mx] .sxar b{background:var(--warn-soft);color:var(--warn)}
}
@media (min-width:901px){
  html[data-mx] #prBody .pr{background-color:var(--mx-glass)!important;background-image:radial-gradient(130% 70% at 0% 0%,var(--mx-catch),transparent 58%),linear-gradient(180deg,var(--mx-sheen),transparent 38%),linear-gradient(0deg,var(--mx-pool),transparent 22%)!important;box-shadow:var(--mx-inset),var(--mx-lift)!important;border:0!important;border-radius:20px;color:var(--ink);padding:22px 24px;font-size:13.5px;-webkit-backdrop-filter:blur(18px) saturate(190%);backdrop-filter:blur(18px) saturate(190%)}
  html[data-mx] #prBody .pr h1{color:var(--mx-strong)}
  html[data-mx] #prBody .pr h2{color:var(--ax-text,var(--ink));border-bottom:1px solid var(--line)}
  html[data-mx] #prBody .pr .sub,html[data-mx] #prBody .pr td.kpi small,html[data-mx] #prBody .pr .muted{color:var(--mute)}
  html[data-mx] #prBody .pr td.kpi{background:var(--mx-hi);border:0;box-shadow:inset 0 0 0 1px var(--mx-edge-soft);color:var(--ink);border-radius:14px}
  html[data-mx] #prBody .pr td.kpi.neg b{color:var(--rust)}
  html[data-mx] #prBody .pr th{background:var(--mx-th);color:var(--mute)}
  html[data-mx] #prBody .pr td{color:var(--ink);border-bottom-color:var(--line)}
  html[data-mx] #prBody .pr tbody tr:nth-child(even) td{background:var(--mx-hover)}
  html[data-mx] #prBody .pr tr.tot td{background:var(--ax-soft,var(--mx-hi));border-top:2px solid var(--ax-edge,var(--line))}
  html[data-mx] #prBody>.note{background:var(--mx-hi);color:var(--mute);border-color:var(--line)}
}

/* ===== fixes: centred header icons, readable charts on glass, lighter phone rendering ===== */
@media (min-width:901px){
  html[data-mx] #refresh,html[data-mx] #waOpen{width:42px;height:42px;padding:0;align-items:center;justify-content:center;flex:none}
  html[data-mx] #installBtn{height:42px;padding:0 16px;border-radius:14px;align-items:center}
  html[data-mx] #prBody .pr svg text{fill:var(--ink)!important}
  html[data-mx] #prBody .pr svg line{stroke:var(--line)}
  html[data-mx] #prBody .pr svg line[stroke="#555"]{stroke:var(--mute)}
  html[data-mx] #prBody .pr .note,html[data-mx] #prBody .pr .note *,html[data-mx] #prBody .pr p{color:var(--mute)}
  html[data-mx] #prBody .pr .note b,html[data-mx] #prBody .pr .note strong{color:var(--ink)}
  html[data-mx] #prBody .pr .keep>svg{background:var(--mx-hi);border-radius:14px}
}
/* The phone has to scroll smoothly: blur only where it is small (bars and sheets), no film-grain blend, lighter shadows. */
@media (max-width:900px){
  html[data-mx] body::after{display:none}
  html[data-mx] *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
  html[data-mx] :is(#bnav,.psbody,.mxm,.dhd,#phead:not([hidden])){-webkit-backdrop-filter:blur(16px) saturate(170%)!important;backdrop-filter:blur(16px) saturate(170%)!important}
  html[data-mx] :is(.mtile,.mrow,.dcard,.kpi,.wcard,.ovtbl,.rpcard,.stlist.sheet,.stchip,#setupGate,#setupBody>.sheet,.empty,.tbox,.toolbar,.chart,.ratiobox,.lst details,.sxhero,.sxc,.sxtile,.pr){box-shadow:var(--mx-inset),0 6px 14px -10px #00000066!important}
  html[data-mx] :is(#prBody .pr table.cardt tr,#prBody .pr details.prfold,#prBody .pr td.kpi)::before{display:none}
  html[data-mx] .mxm-scrim,html[data-mx] .oscrim,html[data-mx] .psback{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
}

/* ===== charts: gradient areas, rounded bars, stacked bars, segmented ring, ring gauges on the dashboard ===== */
.chart{padding:18px 20px}.chart h3{font-size:17px;font-weight:700}.chart .cap{font-size:13.5px;margin:3px 0 14px}
.chart.wide .sv{margin:0 auto;display:block}
.sv.chs text{font-size:13px;fill:var(--mute)}
.sv.chs .ya{text-anchor:end}.sv.chs .xa{text-anchor:middle}
.sv.chs .g{stroke:color-mix(in srgb,var(--ink) 24%,transparent);stroke-width:1.2;stroke-dasharray:3 5}
.sv.chs .g.m{stroke:color-mix(in srgb,var(--ink) 17%,transparent);stroke-dasharray:2 6;opacity:1}
.sv.chs .ya.m{font-size:11.5px;opacity:.85}
.sv.chs .g0{stroke:var(--mute);stroke-width:1.2;opacity:.6}
.sv.chs .vl{text-anchor:middle;font-size:13px;font-weight:700;fill:var(--ink)}
.sv.chs .vl.v{font-weight:600}
.sv.chs .ln{stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.sv.chs .ln.dl{stroke-dasharray:6 6}
.sv.chs .ln.ma{stroke:var(--ink);stroke-width:2.4;opacity:.8}
.sv.chs .ar{stroke:none}
.sv.chs .ld{stroke:var(--mx-opaque,#fff);stroke-width:2.5}
.sv.chs .avl{stroke:var(--mute);stroke-width:1.4;stroke-dasharray:5 5;opacity:.9}
.sv.chs .avp rect{fill:var(--mx-hi,rgba(128,128,128,.18));stroke:var(--mx-edge-soft,rgba(128,128,128,.3));stroke-width:1}
.sv.chs .avp line{stroke:var(--mute);stroke-width:1.6;stroke-dasharray:4 3}
.sv.chs .avp text{text-anchor:start;font-size:13px;font-weight:700;fill:var(--ink)}
.sv.chs .chb{transition:filter .15s}
.sv.chs .chb.pk{filter:drop-shadow(0 0 7px color-mix(in srgb,currentColor 0%,var(--ax,#ff7ba1)))}
.sv.chs .chh{fill:transparent;opacity:1}
.sv.chs .chc:hover .chh,.sv.chs g:hover>.chh{fill:var(--mx-hi,rgba(128,128,128,.12))}
.sv.chs .chh:hover{fill:var(--mx-hi,rgba(128,128,128,.12));opacity:1}
.sv.chs .chg{stroke:var(--mx-edge,rgba(128,128,128,.5));stroke-width:1.2;stroke-dasharray:3 4;opacity:0}
.sv.chs .chdot{opacity:0;stroke:var(--mx-opaque,#fff);stroke-width:2.5}
.sv.chs .chc:hover .chg,.sv.chs .chc:hover .chdot{opacity:1}
.sv rect:hover{opacity:1}
.ringsv{display:block;filter:drop-shadow(0 6px 18px color-mix(in srgb,var(--ax,#ff7ba1) 22%,transparent))}
.ringsv .rgt{stroke:var(--mx-track,var(--soft))}
.ringsv .rbig{text-anchor:middle;font-size:30px;font-weight:800;fill:var(--ink)}
.ringsv .rsm{text-anchor:middle;font-size:12px;fill:var(--mute)}
.donutwrap{gap:30px;justify-content:center}.legend{font-size:14.5px;gap:12px;min-width:210px}.legend i{width:12px;height:12px;border-radius:50%}
.ht{height:12px;background:var(--mx-track,var(--soft));border-radius:8px}.ht>i{border-radius:8px}
.stk{height:14px;border-radius:8px}
.c-del{background:linear-gradient(90deg,color-mix(in srgb,var(--good,var(--pine)) 70%,#fff),var(--good,var(--pine)))}
.c-ret{background:linear-gradient(90deg,color-mix(in srgb,var(--rust) 75%,#fff),var(--rust))}
.c-pro{background:linear-gradient(90deg,color-mix(in srgb,var(--info,var(--house)) 75%,#fff),var(--info,var(--house)))}
.hb{font-size:14px;grid-template-columns:120px minmax(0,1fr) auto}
.key{font-size:13px;gap:18px;margin-top:14px;justify-content:center}.key i{width:12px;height:12px;border-radius:50%}
.dcard{position:relative}
.spark{width:100%;height:46px;display:block;margin:8px 0 2px}
.dring{position:absolute;right:18px;top:48px;width:62px;height:62px;border-radius:50%;background:conic-gradient(var(--good,var(--pine)) calc(var(--p)*1%),var(--mx-track,var(--soft)) 0);filter:drop-shadow(0 0 10px color-mix(in srgb,var(--good,var(--pine)) 35%,transparent))}
.dring::after{content:"";position:absolute;inset:9px;border-radius:50%;background:var(--mx-opaque,var(--surface))}
@media (prefers-reduced-motion:no-preference){
  .sv.chs .ln:not(.dl){animation:chDraw 1.1s cubic-bezier(.16,1,.3,1)}
  .sv.chs .ar{animation:chFade 1.1s ease-out}
  .sv.chs .chb{transform-box:fill-box;transform-origin:50% 100%;animation:chGrow .8s cubic-bezier(.16,1,.3,1) backwards;animation-delay:calc(var(--i,0)*16ms)}
  .ringsv .rg{animation:chRing 1s cubic-bezier(.16,1,.3,1) backwards}
  @keyframes chDraw{from{stroke-dashoffset:1}}
  @keyframes chFade{from{opacity:0}}
  @keyframes chGrow{from{transform:scaleY(0)}}
  @keyframes chRing{from{opacity:0}}
}
/* Profit report: bigger text, big centred charts */
@media (min-width:901px){
  html[data-mx] #prBody .pr{font-size:16px;line-height:1.5}
  html[data-mx] #prBody .pr h1{font-size:30px}
  html[data-mx] #prBody .pr h2{font-size:20px;margin:26px 0 10px}
  html[data-mx] #prBody .pr .sub{font-size:14px}
  html[data-mx] #prBody .pr td.kpi{padding:12px 14px}html[data-mx] #prBody .pr td.kpi small{font-size:13px}html[data-mx] #prBody .pr td.kpi b{font-size:22px}
  html[data-mx] #prBody .pr th{font-size:13px;padding:9px 10px}
  html[data-mx] #prBody .pr td{font-size:14.5px;padding:8px 10px}
  html[data-mx] #prBody .pr .note,html[data-mx] #prBody .pr p{font-size:14px}
  html[data-mx] #prBody .pr .chk{text-align:center}
  html[data-mx] #prBody .pr .chk svg{margin:0 auto;display:block;width:100%}
  html[data-mx] #prBody .pr .chk .note{text-align:left}
  html[data-mx] #prBody .pr .chk h2{text-align:left}
}
html[data-mx] #prBody .pr .chk svg text{font-size:12.5px!important}
html[data-mx] #prBody .pr svg text.ya,html[data-mx] #prBody .pr svg text.xa,html[data-mx] #prBody .pr svg text.avt{fill:var(--mute)!important}
html[data-mx] #prBody .pr .chk .keep>svg,html[data-mx] #prBody .pr .chk>svg{background:transparent;border:0}

@media (min-width:901px){
  html[data-mx] .side .tab{gap:10px}
  html[data-mx] .side .tab .tl{flex:1 1 auto;min-width:0;white-space:nowrap;font-size:13.5px;letter-spacing:-.005em}
  html[data-mx] .side .tab b{flex:none;padding:1px 8px;font-size:11.5px}
}

/* ===== Return orders tab ===== */
.rtsum{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.rtsum .chip{font-size:13px;padding:5px 12px;border:0;cursor:default}
.rtsum button.chip{cursor:pointer}
.rtr{font-weight:800;letter-spacing:.05em;cursor:help;min-width:34px;text-align:center}
.rtsel{min-width:150px}
.rtcustom{display:block;margin-top:6px;width:100%;min-width:150px;box-sizing:border-box}
.rtleg{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px 18px;padding:8px 2px;font-size:14px}
.rtedit{margin-top:6px;border:0;background:none;padding:0;font:inherit;font-size:12.5px;font-weight:700;color:var(--ax-text,var(--pine));cursor:pointer;text-decoration:underline}
.rtaddr{margin-top:8px;display:grid;gap:6px;max-width:300px}
.rtaddr textarea,.rtaddr input{width:100%;box-sizing:border-box}
.rtab{display:flex;gap:8px;flex-wrap:wrap}
.rtbook{white-space:nowrap}
.rterr{margin-top:6px;max-width:260px;font-size:12.5px;line-height:1.35;color:var(--rust,#d4533f);font-weight:600;word-break:break-word}
/* ---------- Sheets tab ---------- */
#p-sheets .shbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}
#p-sheets .shbar select,#p-sheets .shbar input{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:8px;padding:7px 10px;font:inherit}
#shTabs{display:flex;gap:4px;overflow-x:auto;margin:6px 0 0;padding-bottom:2px}
#shTabs button{border:1px solid var(--line);border-bottom:none;background:var(--soft);color:var(--mute);border-radius:8px 8px 0 0;padding:6px 14px;cursor:pointer;white-space:nowrap;font:inherit}
#shTabs button.on{background:var(--surface);color:var(--ink);font-weight:700}
#shInfo{color:var(--mute);font-size:12.5px;margin:8px 0}
#shImp{display:none;border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:12px;margin-bottom:10px;gap:8px;flex-wrap:wrap;align-items:center}
#shImp.on{display:flex}#shImp input{flex:1 1 260px}
#shWrap{border:1px solid var(--line);border-radius:10px;background:var(--surface);overflow:auto;max-height:68vh}
#shGrid{border-collapse:separate;border-spacing:0;font-size:13px;min-width:100%}
#shGrid th{position:sticky;top:0;background:var(--soft);color:var(--mute);font-weight:600;border-bottom:1px solid var(--line);border-right:1px solid var(--line);padding:4px 8px;z-index:2;text-align:center}
#shGrid td{border-bottom:1px solid var(--line);border-right:1px solid var(--line);padding:4px 8px;min-width:90px;max-width:340px;white-space:pre-wrap;word-break:break-word;outline:none;background:var(--surface)}
#shGrid td.rn{position:sticky;left:0;min-width:44px;background:var(--soft);color:var(--mute);text-align:center;cursor:pointer;user-select:none;z-index:1}
#shGrid td.rn.sel{background:rgba(120,120,120,.35);color:var(--ink)}
#shGrid td:focus{box-shadow:inset 0 0 0 2px var(--ax,#2f7d68)}
#shGrid td.hit{background:rgba(255,200,0,.18)}
#shGrid td.rs{background:rgba(70,140,255,.28)!important}#shGrid.dragging{user-select:none;cursor:cell}#shGrid th{cursor:pointer}
#shGrid td.saved{animation:shsv .9s}@keyframes shsv{from{background:rgba(60,170,120,.35)}to{background:transparent}}
#shHist{display:none;border:1px solid var(--line);border-radius:12px;background:var(--surface);margin-top:10px;max-height:340px;overflow:auto}
#shHist.on{display:block}
#shHist .hr{display:flex;gap:10px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--line);font-size:13px}
#shHist .hr .t{color:var(--mute);min-width:128px;font-size:12px}#shHist .hr .d{flex:1;word-break:break-word}
#shSave{font-size:12px;color:var(--mute);margin-left:auto}
#p-problems .dpill{display:inline-block;min-width:36px;text-align:center;padding:3px 11px;border-radius:999px;font-weight:800;font-variant-numeric:tabular-nums}
#p-problems .dpill.ok{background:rgba(47,179,107,.22);color:#2fb36b}
#p-problems .dpill.warn{background:rgba(245,166,35,.3);color:#f0a020}
#p-problems .dpill.bad{background:rgba(232,66,52,.3);color:#ff6b5e}
#p-problems .dpill.crit{background:#d92d20;color:#fff}
#p-problems tr.sk-crit>td{background:rgba(217,45,32,.22)}
#p-problems tr.sk-bad>td:last-child,#p-problems tr.sk-warn>td:last-child{box-shadow:inset -3px 0 0 currentColor}
#p-codpay .wpill{display:inline-block;padding:3px 11px;border-radius:999px;font-weight:700;white-space:nowrap}
#p-codpay .wpill.ok{background:rgba(47,179,107,.22);color:#2fb36b}
#p-codpay .wpill.warn{background:rgba(245,166,35,.3);color:#f0a020}
#p-codpay .wpill.bad{background:rgba(232,66,52,.3);color:#ff6b5e}
#p-codpay .wpill.paid{background:rgba(120,140,255,.22);color:#8d9cff}
#p-codpay tr.cp-bad>td{background:rgba(217,45,32,.16)}
#p-advice .wpill{display:inline-block;padding:3px 11px;border-radius:999px;font-weight:700;white-space:nowrap}
#p-advice .wpill.ok{background:rgba(47,179,107,.22);color:#2fb36b}
#p-advice .wpill.warn{background:rgba(245,166,35,.3);color:#f0a020}
#p-advice .wpill.bad{background:rgba(232,66,52,.3);color:#ff6b5e}
#p-advice tr.ad-bad>td{background:rgba(217,45,32,.16)}
#p-returns td.num{text-align:right;white-space:nowrap;font-weight:700}
#p-returns .dpill{display:inline-block;min-width:36px;text-align:center;padding:3px 11px;border-radius:999px;font-weight:800;font-variant-numeric:tabular-nums}
#p-returns .dpill.ok{background:rgba(47,179,107,.22);color:#2fb36b}
#p-returns .dpill.warn{background:rgba(245,166,35,.3);color:#f0a020}
#p-returns .dpill.bad{background:rgba(232,66,52,.3);color:#ff6b5e}
#p-returns .dpill.crit{background:#d92d20;color:#fff}
#p-returns tr.sk-crit>td{background:rgba(217,45,32,.22)}
#p-returns tr.sk-bad>td:last-child,#p-returns tr.sk-warn>td:last-child{box-shadow:inset -3px 0 0 currentColor}
</style></head>
<body>
<div id="splash" aria-hidden="true"><img id="spLogo" class="splogo" alt=""></div>
<header class="top">
  <div class="bar">
    <button class="btn icon-btn menu-btn" id="menuBtn" aria-label="Menu" aria-controls="side"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <div class="brand"><a class="brandlink" id="brandHome" href="#dashboard" aria-label="Dashboard"><img class="logoimg" src="data:image/png;base64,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" alt="Chitral House"></a><span id="storeNames" hidden>Chitral House</span></div>
    <button class="ctrl" id="waSw" role="switch" aria-checked="false">WhatsApp messages <span class="switch"></span></button>
    <button class="ctrl" id="auto" role="switch" aria-checked="false">Auto-book <span class="switch"></span></button>
    <button class="ctrl" id="webSw" role="switch" aria-checked="true">Website blocking <span class="switch"></span></button>
    <button class="btn" id="installBtn" hidden>Install app</button>
    <button class="btn icon-btn" id="waOpen" aria-expanded="false" aria-controls="waPanel" aria-label="WhatsApp setup" data-tip="WhatsApp setup"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>
    <button class="btn icon-btn" id="refresh" aria-label="Refresh">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>
    </button>
  </div>
  <div id="waPanel" role="dialog" aria-label="WhatsApp setup">
    <div class="appear"><div class="ahead"><h3>Appearance</h3><button type="button" class="adone" id="waDone">Done</button></div><div class="aseg" role="group" aria-label="Theme"><button type="button" data-th="auto" aria-pressed="true">Auto</button><button type="button" data-th="light" aria-pressed="false">Light</button><button type="button" data-th="dark" aria-pressed="false">Dark</button></div></div>
    <div id="ctrlHold"></div>
    <h3>WhatsApp setup</h3>
    <p>Only needed when setting up or changing the WhatsApp number.</p>
    <div class="row"><button class="btn" id="waStatus">Check number status</button><button class="btn" id="waTpl">Check templates</button></div>
    <div class="row"><button class="btn" id="waTplNew">Submit new templates</button><button class="btn" id="codFix">Fix "Rs 0" messages</button></div>
    <div class="row"><input id="waPin" type="password" inputmode="numeric" maxlength="6" placeholder="6-digit PIN"><button class="btn primary" id="waReg">Register number</button></div>
    <pre id="waOut"></pre>
  </div>
</header>
<div class="shell">
<aside class="side" id="side">
  <div class="sidehead">Menu</div>
  <nav class="tabs" role="tablist" aria-orientation="vertical">
    <button class="tab" role="tab" data-tab="dashboard" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg><span class="tl">Dashboard</span></button>
    <button class="tab" role="tab" data-tab="waiting" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/></svg><span class="tl">Waiting to book</span><b id="cWaiting">–</b></button>
    <button class="tab" role="tab" data-tab="problems" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg><span class="tl">Delivery problems</span><b id="cProblems">–</b></button>
    <button class="tab" role="tab" data-tab="returns" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg><span class="tl">Return orders</span><b id="cReturns">–</b></button>
    <button class="tab" role="tab" data-tab="advice" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg><span class="tl">Shipper advice</span><b id="cAdvice">–</b></button>
    <button class="tab" role="tab" data-tab="sheets" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/></svg><span class="tl">Sheets</span></button>
    <button class="tab" role="tab" data-tab="abandoned" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/><path d="M2 3h3l2.5 12h11L21 7H6"/></svg><span class="tl">Abandoned carts</span><b id="cAband">–</b></button>
    <button class="tab" role="tab" data-tab="marketing" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v3a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M16 8a5 5 0 0 1 0 8"/></svg><span class="tl">Marketing Workflow</span><b id="cMk">–</b></button>
    <button class="tab" role="tab" data-tab="blocked" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg><span class="tl">Blocked</span><b id="cBlocked">–</b></button>
    <button class="tab" role="tab" data-tab="delivery" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg><span class="tl">TCS delivery report</span><b id="cDelivery">–</b></button>
    <button class="tab" role="tab" data-tab="total" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg><span class="tl">Total delivery report</span><b id="cTotal">–</b></button>
    <button class="tab" role="tab" data-tab="codpay" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-.8-1.5-1.2-2.8-1.2-1.7 0-2.8.8-2.8 2s1 1.7 2.8 2 2.8.8 2.8 2-1.1 2-2.8 2c-1.3 0-2.3-.4-2.8-1.2M12 6.5V8m0 8v1.5"/></svg><span class="tl">COD payments</span></button>
    <button class="tab" role="tab" data-tab="stock" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg><span class="tl">Stock</span></button>
    <button class="tab" role="tab" data-tab="sales" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg><span class="tl">Sales report</span></button>
    <button class="tab" role="tab" data-tab="waord" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.2 18.6z"/><path d="M12 8v6M9 11h6"/></svg><span class="tl">WhatsApp orders</span></button>
    <button class="tab" role="tab" data-tab="setup" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span class="tl">Setup</span></button>
    <button class="tab" role="tab" data-tab="connections" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg><span class="tl">Connections</span></button>
    <button class="tab" role="tab" data-tab="appearance" aria-selected="false"><svg class="ti" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><span class="tl">Appearance</span></button>
  </nav>
</aside>
<div class="scrim" id="scrim"></div>
<div class="content">
<main class="wrap">
  <div id="phead" hidden><button type="button" id="pBack" aria-label="Back to Menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><h1 id="pTitle"></h1><button type="button" id="pMore" aria-label="Page options" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button></div>
  <section class="panel" id="p-menu" hidden><svg class="mribbon" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path d="M-40 92 C 50 22, 150 22, 220 72 S 360 132, 450 52" fill="none" stroke="currentColor" stroke-width="46" stroke-linecap="round"/></svg><div class="mtop"><button type="button" class="mavatar" id="mSet" aria-label="Settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button></div><div class="mhello"><div class="mh1" id="mHi">Menu</div><div class="mh2" id="mDate"></div></div><div id="menuGrid"></div><div class="msec"><h2>Recent activity</h2><button type="button" class="mall" id="mAll">See all</button></div><div id="mRecent"></div></section>
  <div id="log" aria-live="polite"></div>

  <section class="panel" id="p-dashboard" hidden>
    <div class="toolbar">
      <label class="field">From <input type="date" id="dFrom"></label>
      <label class="field">To <input type="date" id="dTo"></label>
      <div class="seg" id="dPreset"><button data-d="0">Today</button><button data-d="1">Yesterday</button><button data-d="7">7 days</button><button data-d="30">30 days</button></div>
      <button class="btn" id="dRun">Refresh</button>
      <span class="sub" id="dMeta"></span>
    </div>
    <div class="dgrid" id="dGrid"></div>
  </section>

  <section class="panel" id="p-waiting">
    <div class="toolbar">
      <div class="stats" id="summary"></div>
      <select id="storeFilter" aria-label="Show orders from" hidden>
        <option value="all">All stores</option><option value="house">Chitral House</option><option value="herbs">Chitral Herbs</option>
      </select>
      <div class="seg" id="dateSeg" role="group" aria-label="Order date">
        <button type="button" data-d="all" class="on">All time</button><button type="button" data-d="today">Today</button><button type="button" data-d="yest">Yesterday</button><button type="button" data-d="dby" id="dbyBtn">Day before</button><button type="button" data-d="custom">Custom</button>
      </div>
      <span class="daterange" id="dateCustom" hidden>
        <input type="date" id="wFrom" aria-label="From date"><span class="arr">→</span><input type="date" id="wTo" aria-label="To date">
      </span>
      <label class="check" id="onlyConfWrap" hidden><input type="checkbox" id="onlyConf" checked> Only confirmed</label>
      <button class="btn" id="resendConf" hidden data-tip="Send the WhatsApp confirmation again to waiting orders from an order number onward. Use it when the first messages never arrived. WhatsApp orders, confirmed and cancelled ones are skipped.">Resend confirmations</button>
      <button class="btn" id="pushSel" disabled>Push selected</button>
      <button class="btn primary" id="pushAll">Push all ready</button>
    </div>
    <div class="sheet"><div class="scroll"><table>
      <thead><tr><th style="width:34px"><input type="checkbox" id="all" aria-label="Select all"></th><th>Order</th><th>Customer</th><th>City</th><th class="num">COD</th><th>Products</th><th>Status</th></tr></thead>
      <tbody id="pending"><tr><td colspan="7" class="empty">Loading orders…</td></tr></tbody>
    </table></div></div>
  </section>

  <section class="panel" id="p-problems" hidden>
    <div class="toolbar"><div class="seg" id="prView"><button type="button" data-v="list" class="on">Problem list</button><button type="button" data-v="stuck">Stuck parcels</button></div></div>
    <div id="prListWrap">
    <div class="toolbar">
      <label class="field">Status <select id="prStatus"><option value="">All statuses</option></select></label>
      <label class="field">Order date <input type="date" id="prDate"></label>
      <button class="btn on" id="prAll" data-tip="Show orders from every date.">All dates</button>
      <button class="btn" id="prRefresh" data-tip="Ask TCS again for every parcel instead of using the results saved in the last 15 minutes.">Refresh TCS status</button>
      <span class="stats" id="prMeta" style="margin-left:auto"></span>
    </div>
    <p class="note">Every parcel still in process with TCS (not delivered, not returned), from both stores. Call the customer or TCS, then press Mark done.</p>
    <div class="sheet"><div class="scroll"><table>
      <thead><tr><th>Order</th><th>Customer</th><th>CN</th><th>Status</th><th>Details</th><th>Customer reply</th><th></th></tr></thead>
      <tbody id="problems"><tr><td colspan="7" class="empty">Open this tab to load in-process parcels.</td></tr></tbody>
    </table></div></div>
    </div>
    <div id="prStuckWrap" hidden>
      <div class="toolbar">
        <label class="field">Search <input type="search" id="skSearch" placeholder="Name, phone, order, tracking number, city, product"></label>
        <label class="field">Store <select id="skStore"><option value="">Both stores</option></select></label>
        <button class="btn" id="skRefresh" data-tip="Ask TCS again for every parcel instead of using the results saved in the last 15 minutes.">Refresh TCS status</button>
        <span class="stats" id="skMeta" style="margin-left:auto"></span>
      </div>
      <div id="skSum" class="rtsum"></div>
      <p class="note">Every parcel booked with TCS that is not delivered or returned yet, the longest-waiting first. <b>Days</b> counts from the day it was booked, when the courier normally picks it up. 0 to 3 days is normal (green), 4 to 5 amber, 6 to 9 red (check these first), 10 or more makes the whole row red.</p>
      <div class="sheet"><div class="scroll"><table>
        <thead><tr><th>Customer</th><th>Address</th><th>Tracking number</th><th>Current status</th><th>Products</th><th class="n">Amount</th><th class="n">Last status change</th><th class="n">Days</th></tr></thead>
        <tbody id="skBody"><tr><td colspan="8" class="empty">Open this tab to load in-process parcels.</td></tr></tbody>
      </table></div></div>
    </div>
  </section>
  <section class="panel" id="p-returns" hidden>
    <div class="toolbar">
      <label class="field">From <input type="date" id="rtFrom"></label>
      <label class="field">To <input type="date" id="rtTo"></label>
      <div class="seg" id="rtPreset"><button type="button" data-d="7">Weekly</button><button type="button" data-d="30" class="on">Last 30 days</button><button type="button" data-d="0">All</button></div>
      <button class="btn" id="rtRun">Show returns</button>
      <button class="btn" id="rtRefresh" data-tip="Ask TCS again for every return reason instead of using the saved ones.">Refresh TCS</button>
      <span class="stats" id="rtMeta" style="margin-left:auto"></span>
    </div>
    <div class="toolbar">
      <label class="field">Status <select id="rtStatus"></select></label>
      <label class="field">Reason <select id="rtReason"></select></label>
      <label class="field">Sort by <select id="rtSort"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="status">Status</option><option value="amount">Amount, high to low</option><option value="reason">Reason</option></select></label>
      <label class="field">Search <input type="search" id="rtSearch" placeholder="Name, phone, order, CN, product"></label>
    </div>
    <div id="rtSum" class="rtsum"></div>
    <div id="rtDays" class="rtsum" hidden></div>
    <div id="rtBulk" class="rtsum" hidden><span class="chip" id="rtSelN"></span><button type="button" class="btn primary" id="rtSendSel">Send message to selected</button><button type="button" class="btn" id="rtClearSel">Clear</button></div>
    <p class="note">Parcels TCS sent back, shown by the day they were booked (nothing before 21 Oct). Set a status when you contact the customer. Parcels marked <b>rts</b> in the shipper advice sheet are read from it every time and shown as RTS (never rebooked). <b>Book this order</b> creates a new cash-on-delivery order in the same store with the same items, address and prices, already marked WhatsApp-confirmed and tagged Rebooked, and marks this return as rebooked.</p>
    <div class="sheet"><div class="scroll"><table>
      <thead><tr><th style="width:30px"><input type="checkbox" id="rtAll" aria-label="Select all"></th><th>Customer</th><th>Order</th><th>Address</th><th>Products</th><th class="n">Amount</th><th>Reason</th><th>Status</th><th>Ask customer</th><th>Book</th><th class="n" id="rtDaysTh" hidden>Days since message</th></tr></thead>
      <tbody id="rtBody"><tr><td colspan="10" class="empty">Open this tab to load the returns.</td></tr></tbody>
    </table></div></div>
    <details class="howto"><summary>What the reason codes mean</summary><div id="rtLegend"></div></details>
  </section>

  <section class="panel" id="p-codpay" hidden>
    <div class="toolbar">
      <label class="field">Booked from <input type="date" id="cpFrom"></label>
      <label class="field">To <input type="date" id="cpTo"></label>
      <div class="seg" id="cpPreset"><button type="button" data-d="14">2 weeks</button><button type="button" data-d="30" class="on">30 days</button><button type="button" data-d="60">60 days</button></div>
      <button class="btn" id="cpRun">Show payments</button>
      <span class="stats" id="cpMeta" style="margin-left:auto"></span>
    </div>
    <div class="toolbar">
      <div class="seg" id="cpView"><button type="button" data-v="waiting" class="on">Waiting for payment</button><button type="button" data-v="paid">Paid</button><button type="button" data-v="returned">Returned</button><button type="button" data-v="nocod">No COD</button><button type="button" data-v="nodispatch">No tracking</button><button type="button" data-v="all">All</button></div>
      <label class="field">Search <input type="search" id="cpSearch" placeholder="CN, order number, city"></label>
    </div>
    <div id="cpSum" class="rtsum"></div>
    <details class="howto"><summary>How to read this tab</summary>
    <p class="note">What TCS has paid you for cash-on-delivery parcels, by the day they were booked. <b>Waiting for payment</b> lists delivered parcels TCS has not paid out yet, longest wait first: up to 7 days is normal (green), 8 to 12 amber, 13 or more red. The COD amount of a parcel TCS has not paid yet is its booking value. <b>No COD</b> lists delivered parcels booked by hand on the TCS portal with no COD amount (the booking list says 0), so there is no money to collect for them. <b>No tracking</b> lists parcels TCS's payment list calls delivered but whose tracking has no history at all: a tracking number was made but the parcel was never picked up, so nothing is owed for them and they are left out of the waiting totals. Charges are delivery, fuel surcharge, area charges and sales tax.</p>
    </details>
    <div class="sheet"><div class="scroll"><table>
      <thead><tr><th>CN</th><th>Order</th><th>Booked</th><th>Delivered</th><th>City</th><th>Status</th><th>Payment</th><th class="n">COD amount</th><th class="n">Charges</th></tr></thead>
      <tbody id="cpBody"><tr><td colspan="10" class="empty">Open this tab to load the payments.</td></tr></tbody>
    </table></div></div>
    <details class="howto"><summary>Payments received by day</summary><div class="sheet"><div class="scroll"><table>
      <thead><tr><th>Payment date</th><th>Billing week</th><th class="n">Parcels</th><th class="n">COD paid</th><th class="n">Delivery charges of the week</th><th class="n">Returned parcels' charges</th><th class="n">Tax withheld (2% + 2%)</th><th class="n">Estimated deposit</th></tr></thead>
      <tbody id="cpDays"></tbody>
    </table></div></div></details>
  </section>
  <section class="panel" id="p-advice" hidden>
    <div class="toolbar">
      <button class="btn" id="adRefresh">Refresh from TCS</button>
      <span class="stats" id="adMeta" style="margin-left:auto"></span>
    </div>
    <div id="adSum" class="rtsum"></div>
    <p class="note">Parcels TCS could not deliver and is <b>waiting for your instruction on</b> (a ticket). Until you answer, TCS holds the parcel. TCS offers two answers: <b>Re-forward</b> (edited address, new address, hold at the TCS counter, or same address) or <b>Return to the shipper</b>. The waiting time turns amber after 2 days and red after 4 days.</p>
    <div id="adFormBox" class="sheet" hidden style="padding:14px;margin-bottom:12px">
      <h3 id="adFTitle" style="margin:0 0 10px"></h3>
      <div class="toolbar" style="flex-wrap:wrap">
        <label class="field">Your answer <select id="adFAns"><option value="">Choose…</option><option value="same">Re-forward to the same address</option><option value="edited">Re-forward to an edited address</option><option value="new">Re-forward to a new address</option><option value="hfc">Hold at the TCS counter (HFC)</option><option value="rts">Return to the shipper (RTS)</option></select></label>
        <label class="field" id="adFPhoneRow">New phone (optional) <input type="tel" id="adFPhone" placeholder="03XX XXXXXXX"></label>
        <label class="field">Note for TCS (optional) <input type="text" id="adFRem" maxlength="200" placeholder="e.g. customer confirmed on WhatsApp"></label>
      </div>
      <label class="field" id="adFAddrRow" hidden style="display:block;margin-top:8px">Delivery address <textarea id="adFAddr" rows="2" style="width:100%" placeholder="Full address with area and city"></textarea></label>
      <div class="toolbar" style="margin-top:10px"><button class="btn on" id="adFSend">Send answer to TCS</button><button class="btn" id="adFCancel">Cancel</button><span class="stats" id="adFMsg"></span></div>
      <p class="note" style="margin:6px 0 0">This tells TCS what to do with a real parcel and cannot be undone from here.</p>
    </div>
    <div class="sheet"><div class="scroll"><table>
      <thead><tr><th>Ticket</th><th>Parcel</th><th>Customer</th><th>Address</th><th>Products</th><th class="n">COD</th><th>TCS says</th><th class="n">Waiting</th><th></th></tr></thead>
      <tbody id="adBody"><tr><td colspan="10" class="empty">Open this tab to load the tickets.</td></tr></tbody>
    </table></div></div>
    <details class="howto"><summary>The answers TCS accepts</summary><div id="adActs"></div></details>
  </section>
  <section class="panel" id="p-sheets" hidden>
    <div class="shbar">
      <select id="shSel" aria-label="Sheet"></select>
      <button class="btn" id="shNew">New sheet</button>
      <button class="btn" id="shImpBtn">Import from Google</button>
      <button class="btn" id="shRen">Rename</button>
      <label class="field" style="display:flex;gap:6px;align-items:center">Used by <select id="shKindSet"><option value="">Nothing (just a sheet)</option><option value="courier">Total delivery report</option><option value="advice">Return orders (RTS)</option></select></label>
      <button class="btn" id="shLab" hidden data-tip="Read the tab names again from the Google sheet it was copied from">Fix tab names</button>
      <button class="btn" id="shDel">Delete</button>
      <input id="shUser" placeholder="Your name (shown in history)" maxlength="40" style="width:200px">
      <span id="shSave"></span>
    </div>
    <div id="shImp"><input id="shUrl" placeholder="Paste the Google Sheet link (shared as Anyone with the link can view)"><input id="shImpName" placeholder="Name (optional)" style="flex:0 1 180px"><select id="shKind"><option value="">Normal sheet</option><option value="courier">Courier sheet (delivered / cancelled)</option><option value="advice">Shipper advice sheet (RTS)</option></select><button class="btn" id="shImpGo">Import</button></div>
    <div id="shTabs"></div>
    <div class="shbar" style="margin-top:0;padding-top:8px">
      <input id="shFind" type="search" placeholder="Find in this tab" style="width:200px">
      <button class="btn" id="shAddRow">+ Row below</button>
      <button class="btn" id="shDelRow">Delete selected row</button>
      <button class="btn" id="shReload">Reload</button>
      <button class="btn" id="shHistBtn">Edit history</button>
    </div>
    <div id="shInfo"></div>
    <div id="shWrap"><table id="shGrid"></table></div>
    <div id="shMore" style="margin:8px 0"></div>
    <div id="shHist"></div>
    <p class="note">Click a cell and type. Enter moves down, Tab moves right, you can paste a block copied from Excel or Google Sheets. Every change is saved at once and listed in Edit history, where it can be reverted.</p>
  </section>

  <section class="panel" id="p-abandoned" hidden>
    <div class="toolbar">
      <label class="field">From <input type="date" id="abFrom"></label>
      <label class="field">To <input type="date" id="abTo"></label>
      <button class="btn primary" id="abRun">Show</button>
      <label class="field"><input type="checkbox" id="abHidden"> Show handled</label>
      <button class="btn primary" id="abAll" data-tip="Sends the 10% offer on WhatsApp to every customer below who has a mobile number and has not been messaged yet. Each one is marked done after the message is sent.">Send offer to all</button>
      <button class="btn" id="abTest" data-tip="Sends the 10% offer message for the first cart below to a phone number you type, so you can try the link yourself. Nothing is marked as sent.">Send a test</button>
      <span class="stats" id="abMeta" style="margin-left:auto"></span>
    </div>
    <p class="note">Customers who started checkout and left their name and a phone number or email, but did not order. Contact them, then press Mark done.</p>
    <div class="sheet"><div class="scroll"><table>
      <thead><tr><th>Customer</th><th>Contact</th><th>Cart</th><th>Left</th><th></th></tr></thead>
      <tbody id="abBody"><tr><td colspan="5" class="empty">Open this tab to load abandoned carts.</td></tr></tbody>
    </table></div></div>
    <div id="abStats" style="margin-top:14px"></div>
  </section>
  <section class="panel" id="p-marketing" hidden>
    <div class="toolbar">
      <label class="field">Load <select id="mkDays"><option value="0">All orders</option><option value="365">Last 12 months</option><option value="180">Last 6 months</option><option value="60">Last 2 months</option></select></label>
      <button class="btn primary" id="mkRefresh" data-tip="Asks Shopify for every order from both stores. It runs on Shopify's side and takes a few minutes for a large history. The result is kept in this browser so the tab opens instantly next time.">Refresh orders from Shopify</button>
      <button class="btn" id="mkCsv" disabled data-tip="Downloads what is shown below (all rows, not just the first page) as a spreadsheet file.">Download CSV</button>
      <span class="stats" id="mkMeta" style="margin-left:auto"></span>
    </div>
    <button type="button" class="pfilt" id="mkFilt" aria-expanded="false" aria-controls="p-marketing">Filters</button>
    <div class="toolbar">
      <div class="seg" id="mkView" role="group" aria-label="View"><button type="button" data-v="customers" class="on">Customers</button><button type="button" data-v="orders">Orders</button></div>
      <label class="field">Period <select id="mkPeriod">
        <option value="all">All time</option><option value="today">Today</option><option value="week">This week</option><option value="7d">Last 7 days</option>
        <option value="month">This month</option><option value="lastmonth">Last month</option><option value="30d">Last 30 days</option><option value="90d">Last 90 days</option><option value="custom">Custom range</option></select></label>
      <span class="daterange" id="mkCustom" hidden><input type="date" id="mkFrom" aria-label="From date"><span class="arr">→</span><input type="date" id="mkTo" aria-label="To date"></span>
      <label class="field">Orders <select id="mkGroup"><option value="all">Any number</option><option value="1">Single (1)</option><option value="2">Double (2)</option><option value="3">3 or more</option></select></label>
      <label class="field">Sort <select id="mkSort"></select></label>
      <label class="field">Show <select id="mkLimit"><option value="0">All</option><option value="100">Top 100</option><option value="200">Top 200</option><option value="500">Top 500</option><option value="1000">Top 1000</option><option value="2000">Top 2000</option></select></label>
      <label class="field">Store <select id="mkStore"><option value="all">Both stores</option><option value="house">Chitral House</option><option value="herbs">Chitral Herbs</option></select></label>
      <label class="field">Last order <select id="mkLast"><option value="any">Any time</option><option value="0-30">Within 30 days</option><option value="30-90">30 to 90 days ago</option><option value="90+">Over 90 days ago</option></select></label>
      <label class="field">Offer <select id="mkOffer"><option value="all">Any</option><option value="none">Not sent yet</option><option value="sent">Already sent</option><option value="bought">Already sent, bought</option><option value="notbought">Already sent, not bought</option><option value="gift">Year-end gift sent</option></select></label>
      <label class="field"><input type="search" id="mkSearch" placeholder="Search name, phone or order"></label>
    </div>
    <div class="toolbar" id="mkOfferBar">
      <label class="field">Group name <input type="text" id="mkGroupName" maxlength="40" placeholder="e.g. Last order 30-90 days" style="width:200px;border:1px solid var(--line);border-radius:8px;padding:6px 9px;background:var(--surface);color:var(--ink)"></label>
      <label class="field">Daily limit <input type="number" id="mkCap" min="1" max="2000" value="1500" style="width:80px;border:1px solid var(--line);border-radius:8px;padding:6px 9px;background:var(--surface);color:var(--ink)"></label>
      <label class="field">Message <select id="mkTpl"><option value="img">With picture (ch_yearend_gift_img)</option><option value="text">Text only (ch_yearend_gift)</option></select></label>
      <span class="stats">Year-end gift: codes valid until 31 Dec 2026, 11:59 pm</span>
      <button class="btn primary" id="mkSend" data-tip="Sends each customer shown below (customers view) their own one-time 10% code on WhatsApp. Customers who got the earlier 10% offer get the gift too; nobody gets the gift twice. Stops at the daily limit.">Send 10% offer to shown customers</button>
      <button class="btn" id="mkTest" data-tip="Sends the offer message for the first customer below to a phone number you type. Nothing is marked as sent.">Send a test</button>
      <button class="btn" id="mkResBtn" data-tip="Counts how many of the codes were used on an order.">Check results</button>
      <span class="stats" id="mkOfferMeta" style="margin-left:auto"></span>
    </div>
    <div id="mkResults" style="margin-bottom:12px"></div>
    <div class="mkcards" id="mkCards"></div>
    <div class="sheet"><div class="scroll"><table id="mkTable">
      <thead id="mkHead"></thead>
      <tbody id="mkBody"><tr><td class="empty">Open this tab to load orders.</td></tr></tbody>
    </table></div></div>
    <div class="toolbar" style="margin-top:10px"><button class="btn" id="mkMore" hidden>Show more</button><span class="stats" id="mkCount"></span></div>
    <p class="note" id="mkNote"></p>
  </section>

  <section class="panel" id="p-blocked" hidden>
    <div class="toolbar">
      <p class="note" style="margin:0;margin-right:auto">Devices that placed a fake order. On these devices the website shows "Order on WhatsApp" instead of Buy now and Checkout.</p>
      <label class="field">Store <select id="blkStoreF"><option value="">All stores</option></select></label>
      <input id="blkSearch" type="search" placeholder="Search order, name or phone" aria-label="Search blocked" style="border:1px solid var(--line);border-radius:8px;padding:7px 10px;min-width:220px;background:var(--surface)">
    </div>
    <div class="toolbar" id="blkForm">
      <strong style="margin-right:6px">Block a customer</strong>
      <label class="field">Order number <input id="blkOrder" inputmode="numeric" placeholder="e.g. 52379" autocomplete="off"></label>
      <label class="field">Name <input id="blkName" placeholder="Customer name" autocomplete="off"></label>
      <label class="field">Phone number <input id="blkPhone" type="tel" placeholder="03xx xxxxxxx" autocomplete="off"></label>
      <label class="field">Store <select id="blkStore"><option value="">Any store</option><option value="house">Chitral House</option><option value="herbs">Chitral Herbs</option></select></label>
      <button class="btn primary" id="blkAdd">Block customer</button>
      <span class="sub" id="blkMsg" style="flex:1 1 100%"></span>
    </div>
    <p class="note" style="margin:0 0 10px">For a customer who is no longer in Waiting to book: type their order number and the website device that placed it is blocked. Name and phone are saved with it (if left empty, the order's own are used). Works for website orders from either store, however old.</p>
    <div class="sheet"><div class="scroll"><table>
      <thead><tr><th>Order</th><th>Customer</th><th>Blocked on</th><th>Blocked visits</th><th></th></tr></thead>
      <tbody id="blocked"><tr><td colspan="5" class="empty">Loading…</td></tr></tbody>
    </table></div></div>
  </section>

  <section class="panel" id="p-delivery" hidden>
    <div class="toolbar">
      <label class="field">From <input type="date" id="repFrom"></label>
      <label class="field">To <input type="date" id="repTo"></label>
      <button class="btn primary" id="repRun">Show report</button>
      <span style="display:flex;gap:6px;flex-wrap:wrap" id="repPresets">
        <button class="btn on" data-preset="30d">Last 30 days</button>
        <button class="btn" data-preset="3m">Last 3 months</button>
        <button class="btn" data-preset="6m">Last 6 months</button>
      </span>
    </div>
    <div class="cards" id="repCards"></div>
    <div class="charts" id="repCharts"></div>
    <div class="toolbar" style="justify-content:flex-end">
      <label class="field"><input type="search" id="repSearch" placeholder="Search city" aria-label="Search city"></label>
    </div>
    <div class="sheet"><div class="scroll"><table class="t-sm">
      <thead><tr>
        <th data-sort="city">City</th><th class="num" data-sort="booked">Booked</th><th class="num" data-sort="delivered">Delivered</th>
        <th class="num" data-sort="returned">Returned</th><th class="num" data-sort="inProcess">In process</th>
        <th class="num" data-sort="deliveredAmount">Delivered amount</th><th class="num" data-sort="returnedAmount">Returned amount</th>
        <th data-sort="deliveredPctClosed" style="min-width:150px">Delivered %</th><th class="num" data-sort="deliveredAmountPct">Amount delivered %</th>
      </tr></thead>
      <tbody id="repBody"><tr><td colspan="10" class="empty">Open this tab to load the report.</td></tr></tbody>
    </table></div></div>
    <p class="note" style="margin-top:12px" id="repNote">Data comes from TCS bulk inquiry: every parcel booked in the date range with its status, city and COD value, the same source as the TCS portal dashboard. Parcels are picked by booking date. Delivered % is delivered ÷ (delivered + returned), so parcels still on the way don't count against you. Returned includes parcels on their way back. Cancelled bookings are left out. Delivered amount and Returned amount are the COD values of those parcels. Amount delivered % is delivered amount ÷ (delivered + returned amount). If TCS bulk inquiry is unavailable the page falls back to payment data, load sheets and Shopify orders.</p>
  </section>

  <section class="panel" id="p-total" hidden>
    <div class="toolbar">
      <label class="field">From <input type="date" id="totDate"></label>
      <label class="field">To <input type="date" id="totTo"></label>
      <button class="btn primary" id="totRun">Show report</button>
      <button class="btn" id="totRefresh" data-tip="Ask TCS again for every parcel instead of using the results saved in the last 15 minutes.">Refresh TCS status</button>
      <button class="btn" id="totPdf" disabled data-tip="Opens a 2-page A4 print view. Choose Save as PDF in the print window.">Download PDF</button>
      <span class="stats" id="totMeta" style="margin-left:auto"></span>
    </div>
    <div id="totBody"><p class="note">Open this tab to load yesterday's orders, or pick a From and To date.</p></div>
  </section>

  <section class="panel" id="p-stock" hidden>
      <div id="stockBody">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px"><div class="seg" id="stTabs" role="group" aria-label="Stock sections"><button data-st="stock" aria-pressed="true">Stock</button><button data-st="pack" aria-pressed="false">Can pack</button><button data-st="record" aria-pressed="false">Record</button><button data-st="history" aria-pressed="false">History</button><button data-st="tidy" aria-pressed="false">Auto &amp; tidy up</button></div><div class="stalerts" id="stAlerts"></div></div>
        <p class="note" style="margin:0 0 10px">One shared stock for Chitral House and Chitral Herbs. Packaging parts are tracked one by one.</p>
        <div id="stView"></div>
        <div id="stToast" role="status" aria-live="polite"></div>
      </div>
  </section>

  <section class="panel" id="p-sales" hidden>
    <div class="toolbar">
      <label class="field">From <input type="date" id="salDate"></label>
      <label class="field">To <input type="date" id="salTo"></label>
      <button class="btn primary" id="salRun">Show report</button>
      <button class="btn" id="salYest">Yesterday</button>
      <button class="btn" id="sal7">Last 7 days</button>
      <button class="btn" id="salPdf" disabled data-tip="Opens a print view. Choose Save as PDF in the print window.">Download PDF</button>
      <span class="stats" id="salMeta" style="margin-left:auto"></span>
    </div>
    <div id="salBody"><p class="note">Open this tab to load yesterday's sales, or pick a date or a range of up to 7 days.</p></div>
  </section>

  <section class="panel" id="p-waord" hidden>
    <div id="woBody">
      <div class="sheet wopaste">
        <label for="woText" class="wolab">Paste the WhatsApp orders (one or many)</label>
        <textarea id="woText" rows="9" spellcheck="false" placeholder="Name :: ...&#10;Address :: ...&#10;City :: ...&#10;Mobile :: ...&#10;PKG :: ...&#10;Amount :: ...&#10;Platform :: ..."></textarea>
        <div class="toolbar" style="margin:10px 0 0">
          <button class="btn primary" id="woGo">Read orders</button>
          <button class="btn" id="woClear" type="button">Clear</button>
          <label class="wotest" data-tip="Adds the Test tag. Test orders are never booked on TCS automatically. Cancel them afterwards."><input type="checkbox" id="woTest"> Test mode</label>
          <span class="stats" id="woMeta" style="margin-left:auto" aria-live="polite"></span>
        </div>
        <p class="note" id="woMsg" style="margin:8px 0 0" aria-live="polite"></p>
      </div>
      <div id="woDone"></div>
      <div id="woRes"></div>
      <h3 class="woh">Recent WhatsApp orders</h3>
      <div id="woLog"><p class="note">Nothing yet.</p></div>
    </div>
  </section>

<section class="panel" id="p-connections" hidden>
    <div class="wcard" style="max-width:820px">
      <h3 class="apheading">Connections</h3><div class="apsubt">Ad accounts for the Profit and Sales reports. The same connection is shown in the Profit report.</div>
      <div class="metaconn" style="margin-top:8px"><div class="note">Checking the Meta connection...</div></div>
      <div class="googleconn" style="margin-top:18px"><div class="note">Checking the Google connection...</div></div>
    </div>
  </section>

  <section class="panel" id="p-appearance" hidden>
    <div class="wcard" style="max-width:820px">
      <h3 class="apheading">Appearance</h3><div class="apsubt">Just for you, on this device.</div>
      <div class="apgrid" id="apThemes">
        <button class="aptheme" data-th="light" type="button"><div class="pv l"><i class="s"></i><div class="m"><i></i><i></i></div></div><b>Light</b></button>
        <button class="aptheme" data-th="dark" type="button"><div class="pv d"><i class="s"></i><div class="m"><i></i><i></i></div></div><b>Dark</b></button>
        <button class="aptheme" data-th="system" type="button"><div class="pv s"><div class="hf l"><i class="s"></i><div class="m"><i></i><i></i></div></div><div class="hf d"><i class="s"></i><div class="m"><i></i><i></i></div></div></div><b>Match system</b></button>
      </div>
      <h3 class="apheading" style="margin-top:22px">Accent colour</h3><div class="apsubt">Buttons, links, highlights and the glow behind the glass. Delivered, returned and warning colours stay the same.</div>
      <div class="apsw" id="apAccents"></div>
      <h3 class="apheading apside" style="margin-top:22px">Sidebar</h3>
      <div class="apside" style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div class="apsubt" style="margin:0">Fold it to icons for more room. Shortcut: press [ .</div><div class="seg" id="apRail"><button data-r="full" type="button">Full</button><button data-r="icons" type="button">Icons</button></div></div>
    </div>
  </section>
  <section class="panel" id="p-setup" hidden>
    <div class="sheet" id="setupGate" style="max-width:360px;margin:48px auto;padding:24px;text-align:center">
      <p class="note" style="margin:0 0 14px">This tab is locked. Enter the PIN to open it.</p>
      <form id="setupForm" style="display:flex;gap:8px;justify-content:center">
        <input id="setupPin" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="PIN" aria-label="Setup PIN" style="border:1px solid var(--line);border-radius:8px;padding:7px 10px;min-width:0;flex:1;background:var(--surface)">
        <button class="btn primary" id="setupGo" type="submit">Unlock</button>
      </form>
      <p class="note" id="setupMsg" style="margin:12px 0 0" aria-live="polite"></p>
    </div>
    <div id="setupBody" hidden>
      <div class="toolbar" style="align-items:flex-end">
        <label class="adf">Orders from <input type="date" id="pfDate"></label>
        <label class="adf">to (optional, for a range) <input type="date" id="pfTo"></label>
        <button class="btn primary" id="prRun">Build report</button>
        <button class="btn" id="pfRefresh">Refresh TCS status</button>
        <button class="btn" id="prPdf" disabled>Download PDF</button>
        <span class="stats" id="pfMeta" style="margin-left:auto"></span>
      </div>
      <div class="sheet metaconn" style="padding:14px 16px;margin-bottom:14px"><div class="note">Checking the Meta connection...</div></div>
      <div class="sheet googleconn" style="padding:14px 16px;margin-bottom:14px"><div class="note">Checking the Google connection...</div></div>
      <div class="sheet" style="padding:14px 16px;margin-bottom:14px">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div style="font-weight:700">Ad spend for the selected date(s) (PKR)</div><button class="btn" id="prFetchAds" type="button">Fetch ad spend</button></div>
        <p class="note" style="margin:2px 0 6px">Fetch fills what Meta (connected above) or Windsor knows. Anything it cannot find stays blank: type it in. The report adds them up.</p>
        <div class="note" id="prAdNote" style="margin:0 0 8px" aria-live="polite"></div>
        <div class="adgrid" id="prAds"></div>
        <label class="adf" style="margin-top:8px">USD rate (PKR per $, market rate) <input type="number" min="1" step="0.5" inputmode="decimal" id="pfRate" value="276"></label>
        <p class="note" style="margin:2px 0 0">USD-PKR cost = ad spend &divide; USD rate &times; 8 (we buy dollars at the rate + 8). It is deducted from profit.</p>
        <div class="sub" id="prAdTotal"></div>
      </div>
      <div id="prBody"><p class="note">Pick the order date, enter the ad spend, then press Build report.</p></div>
    </div>
  </section>
</main>
</div></div>
<div id="ptr" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg></div>
<div id="pSheet" hidden><div class="psback" id="psBack"></div><div class="psbody" role="dialog" aria-label="Page options"><div class="psgrab"></div><button type="button" id="psRefresh">Refresh this page</button><button type="button" id="psSettings">Settings</button><button type="button" id="psMenu">Back to Menu</button></div></div>
<nav id="bnav" aria-label="Main menu"></nav>
<div id="tip" role="tooltip"></div>

<script>
const KEY = __KEY__;
const API = "/api/orders?key=" + encodeURIComponent(KEY);
let state = { pending: [], booked: [], cities: [], auto: false, waOn: false, stores: [] };
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const log = (m) => { $("#log").textContent = m || ""; };
const rs = (n) => "Rs " + Number(n || 0).toLocaleString("en-PK");
const when = (d) => d ? new Date(d).toLocaleString("en-PK", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";
const post = (body) => fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(async (r) => { const t = await r.text(); let d; try { d = JSON.parse(t); } catch (e) { throw new Error("The server did not answer in time (it was probably waiting on TCS). Press the button again: what was already read is kept."); } if (!r.ok) throw new Error(d.error || r.status); return d; });

/* ---------- delivery report: state and default dates (set up before the tabs run) ---------- */
let rep = { data: null, loading: false, sort: "booked", dir: -1, preset: "30d" };
const pad2 = (n) => String(n).padStart(2, "0");
const isoLocal = (d) => d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
function presetRange(kind) {
  const to = new Date(), from = new Date();
  if (kind === "30d") from.setDate(from.getDate() - 29); else from.setMonth(from.getMonth() - (kind === "6m" ? 6 : 3));
  return [isoLocal(from), isoLocal(to)];
}
function applyPreset(kind) {
  const [f, t] = presetRange(kind);
  $("#repFrom").value = f; $("#repTo").value = t; rep.preset = kind;
  document.querySelectorAll("[data-preset]").forEach(b => b.classList.toggle("on", b.dataset.preset === kind));
}
applyPreset("30d");
let tot = { data: null, loading: false };
let pr = { data: null, loading: false };
let ab = { data: null, loading: false };
let mk = { rows: [], at: null, loaded: false, loading: false, view: "customers", shown: 100, excluded: 0, offers: {}, gift: {}, bought: null, checking: false, today: 0, sending: false };
function ensureReport() { if (!rep.data && !rep.loading) runReport(); }

/* ---------- total delivery report (one order day, both stores + local rider) ---------- */
function yesterdayPK() { return new Date(Date.now() + 5 * 3600e3 - 86400000).toISOString().slice(0, 10); }
$("#totDate").value = yesterdayPK(); $("#totTo").value = yesterdayPK();
$("#totDate").onchange = () => { if ($("#totTo").value < $("#totDate").value) $("#totTo").value = $("#totDate").value; };
function ensureTotal() { if (!tot.data && !tot.loading) runTotal(false); }
async function runTotal(refresh) {
  if (tot.loading) return;
  const date = $("#totDate").value, to = $("#totTo").value || date; if (!date) return log("Pick an order date."); if (to < date) return log("The end date is before the start date.");
  tot.loading = true; $("#totRun").disabled = true; $("#totRefresh").disabled = true; $("#totPdf").disabled = true; log("");
  $("#totBody").innerHTML = '<p class="note">Reading orders and checking every parcel with TCS… this can take up to a minute.</p>';
  try {
    // A long range is prepared in blocks of 10 days first (each block is saved), then the report is built from the saved data.
    const span = Math.round((Date.parse(to) - Date.parse(date)) / 86400000) + 1;
    if (span > 10) {
      const add = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);
      for (let a = date, blk = 1; a <= to; a = add(a, 10), blk++) {
        const b = add(a, 9) > to ? to : add(a, 9);
        for (let tryN = 0; tryN < 4; tryN++) {
          $("#totBody").innerHTML = '<p class="note">Saving data for the report: ' + esc(a) + " to " + esc(b) + " (block " + blk + " of " + Math.ceil(span / 10) + (tryN ? ", checking the rest" : "") + ")… the first time takes a while, later reports are quick.</p>";
          const w = await post({ action: "daily_warm", date: a, to: b, refresh: !!refresh && tryN === 0 });
          if (!w.pending) break;
        }
      }
      $("#totBody").innerHTML = '<p class="note">Building the report…</p>';
    }
    tot.data = await post({ action: "daily_report", date, to, refresh: span > 10 ? false : !!refresh });
    renderTotal();
    if (tot.data.warnings.length) log(tot.data.warnings.join("  ·  "));
  } catch (e) { tot.data = null; $("#cTotal").textContent = "–"; $("#totBody").innerHTML = '<p class="note">Could not load the report: ' + esc(e.message) + "</p>"; log(e.message); }
  finally { tot.loading = false; $("#totRun").disabled = false; $("#totRefresh").disabled = false; }
}
$("#totRun").onclick = () => runTotal(false);
$("#totRefresh").onclick = () => runTotal(true);
$("#totDate").onkeydown = (e) => { if (e.key === "Enter") runTotal(false); };

function trow(label, n, sub, cls) { return "<tr" + (cls ? ' class="' + cls + '"' : "") + "><td>" + label + '</td><td class="n">' + n + '</td><td class="n sub">' + (sub == null ? "" : sub) + "</td></tr>"; }
function listRows(a) { return a.length ? "<table>" + a.map(x => "<tr><td><strong>" + esc(x.order) + '</strong><div class="sub">' + esc(x.store) + "</div>" + (x.cn ? '<div class="sub">TCS <a href="https://www.tcsexpress.com/track/' + esc(x.cn) + '" target="_blank" rel="noopener">' + esc(x.cn) + "</a></div>" : "") + "</td><td>" + esc(x.detail) + '</td><td class="n">' + rs(x.amount) + "</td></tr>").join("") + "</table>" : '<p class="sub">None.</p>'; }
function totalSections(d) {
  const t = d.totals, sc = d.scenarios;
  const lists = [["Cancelled", d.lists.cancelled], ["Returned or refused", d.lists.failed], ["Still open", d.lists.open], ["Needs manual check", d.lists.manual]];
  return { t, sc, lists };
}
/* ---------- Total delivery report: phone dashboard (built only on phones; the detail lists below stay) ---------- */
function dsegN(a) { return '<div class="dseg">' + a.map(x => '<i class="' + x[1] + '" style="flex:' + (x[0] || 0) + '"></i>').join("") + "</div>"; }
function totBars(dl) {
  if (!dl.length) return "";
  const W = chartW(), H = 176, L = 4, R = 4, T = 22, B = 28, n = dl.length, pw = (W - L - R) / n, bw = Math.max(3, Math.min(n <= 3 ? 40 : 14, pw * 0.34)), step = Math.max(1, Math.ceil(n / 5));
  const best = Math.max.apply(null, dl.map(x => x.ratio == null ? -1 : x.ratio));
  let g = '<defs><filter id="ttgl" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
    '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + T + '" y2="' + T + '" stroke="rgba(255,255,255,.12)" stroke-dasharray="3 5"/><text x="' + L + '" y="' + (T - 6) + '" class="sxl">100%</text>';
  dl.forEach((x, i) => {
    const x0 = L + i * pw + (pw - bw * 2 - 2) / 2;
    [[x.ratio, DLC.del, 0], [x.localRatio, DLC.pro, 1]].forEach(p => {
      if (p[0] == null) return; const h = Math.max(3, (H - T - B) * p[0] / 100), bx = x0 + p[2] * (bw + 2);
      g += '<rect x="' + bx.toFixed(1) + '" y="' + (H - B - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + Math.min(bw / 2, 4).toFixed(1) + '" fill="' + p[1] + '"' + (p[2] === 0 && x.ratio === best ? ' filter="url(#ttgl)"' : "") + "/>";
      if (n <= 7) g += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (H - B - h - 5).toFixed(1) + '" text-anchor="middle" class="sxv">' + Math.round(p[0]) + "%</text>";
    });
    g += '<rect x="' + (L + i * pw).toFixed(1) + '" y="' + T + '" width="' + pw.toFixed(1) + '" height="' + (H - T - B) + '" fill="transparent"><title>' + esc(sxDate(x.day) + " · overall " + (x.ratio == null ? "–" : x.ratio + "% (" + x.delivered + " of " + x.counted + ")") + " · ISB/RWP " + (x.localRatio == null ? "no orders" : x.localRatio + "% (" + x.riderDelivered + " of " + x.riderTotal + ")")) + "</title></rect>";
    if (i % step === 0 || i === n - 1) g += '<text x="' + (x0 + bw + 1).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" class="sxl">' + esc(sxDate(x.day)) + "</text>";
  });
  return '<svg class="sxsvg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Delivery ratio by order day">' + g + "</svg>";
}
function totRate(rows) {
  return '<div class="sxlist">' + rows.map(r => '<div class="sxr"><div class="sxrt"><span>' + esc(r.a) + "</span><b>" + esc(r.b) + '</b></div><div class="sxbar"><i class="' + r.cls + '" style="width:' + Math.max(2, Math.min(100, r.v || 0)) + '%"></i>' + (r.mark != null ? '<u style="left:' + r.mark + '%"></u>' : "") + '</div><div class="sxrs">' + esc(r.c) + "</div></div>").join("") + "</div>";
}
function totalPhone(d) {
  const t = d.totals, L0 = d.local || { total: 0, delivered: 0, ratio: null }, sc = d.scenarios, sp = d.split, nm = (x) => (x == null ? "–" : Number(x).toLocaleString("en-PK"));
  const card = (title, sub, inner) => '<section class="sxc"><h3>' + title + "</h3>" + (sub ? '<p class="sxsub">' + sub + "</p>" : "") + inner + "</section>";
  const range = d.dateTo && d.dateTo !== d.date ? sxDate(d.date) + " to " + sxDate(d.dateTo) : sxDate(d.date, 1);
  const tiles = [
    ["Delivered by TCS", nm(t.deliveredTcs), "of " + nm(t.shipped) + " shipped orders", "g"],
    ["Delivered by ISB/RWP", nm(t.deliveredRider), "our own rider", "c"],
    ["Returned or refused", nm(t.failed), "returned, refused or cancelled", "r"],
    ["Still open", nm(t.open), "no final status yet", "y"],
    ["Cancelled fake", nm(t.cancelled), "left out of the ratio", "r"],
    ["Not accounted for", nm(t.unaccounted), "not in the ratio", "c"]
  ];
  const kv = (a, b, x) => '<div class="sxkv' + (x ? " tot" : "") + '"><span>' + esc(a) + "</span><b>" + esc(String(b)) + "</b></div>";
  const ok = (c) => c && c.ok ? '<span class="sxok">adds up</span>' : '<span class="sxok bad">does not add up</span>';
  return '<div class="sxwrap">' +
    '<section class="sxhero"><div class="sxht"><div><h2>Total Delivery</h2><p class="sxsub">' + esc(range) + '</p></div><span class="sxbadge">' + ((d.daily || []).length || 1) + (((d.daily || []).length || 1) === 1 ? " day" : " days") + "</span></div>" + totBars(d.daily || []) +
    '<div class="sxkey dk"><span><i style="background:' + DLC.del + '"></i>Overall</span><span><i style="background:' + DLC.pro + '"></i>ISB/RWP</span></div>' +
    '<div class="sxhs"><div class="sxbig"><div class="sxkl"><i class="dg"></i>Delivery ratio</div><div class="sxnum">' + pc(t.ratio) + '</div><div class="sxms">' + nm(t.delivered) + " of " + nm(t.counted) + " shipped orders delivered</div></div>" +
    '<div><div class="sxkl"><i class="dc"></i>ISB/RWP</div><div class="sxnum sm">' + pc(L0.ratio) + '</div><div class="sxms">' + nm(L0.delivered) + " of " + nm(L0.total) + '</div></div><div><div class="sxkl"><i class="dy"></i>Still open</div><div class="sxnum sm">' + nm(t.open) + '</div></div></div>' +
    dsegN([[t.deliveredTcs, "sg"], [t.deliveredRider, "sc"], [t.failed, "sr"], [t.open, "sy"]]) +
    '<div class="sxkey dk" style="margin-top:12px"><span><i style="background:' + DLC.del + '"></i>TCS</span><span><i style="background:' + DLC.pro + '"></i>ISB/RWP</span><span><i style="background:' + DLC.ret + '"></i>Failed</span><span><i style="background:#FFC93C"></i>Open</span></div>' +
    '<p class="sxsub" style="margin-top:12px">' + nm(t.cancelled) + " cancelled fake orders are left out because they were never booked." + (t.unaccounted ? " " + nm(t.unaccounted) + " orders could not be accounted for." : "") + "</p></section>" +
    '<div class="sxtiles">' + tiles.map(x => '<div class="sxtile"><div class="sxtl"><i class="d' + x[3] + '"></i>' + esc(x[0]) + '</div><div class="sxtv">' + esc(x[1]) + '</div><div class="sxts">' + esc(x[2]) + "</div></div>").join("") + "</div>" +
    card("What the final ratio could be", "As open orders get their final status", totRate([
      { a: "Best case", b: pc(sc.best.ratio), v: sc.best.ratio, cls: "good", mark: t.ratio, c: "Every open order gets delivered · " + sc.best.delivered + " of " + t.counted },
      { a: "Worst case", b: pc(sc.worst.ratio), v: sc.worst.ratio, cls: "bad", mark: t.ratio, c: "No more deliveries · " + sc.worst.delivered + " delivered, " + sc.worst.failures + " did not" },
      { a: "With the " + t.cancelled + " cancelled orders", b: pc(sc.withCancelled.ratio), v: sc.withCancelled.ratio, cls: "", mark: t.ratio, c: t.delivered + " of " + sc.withCancelled.base }])
    + '<p class="sxsub" style="margin-top:12px">White line = ratio today (' + pc(t.ratio) + ")</p>") +
    card("By store", "Delivered share of counted orders", totRate((d.stores || []).map(s => ({ a: s.label, b: pc(s.ratio), v: s.ratio, cls: "good", c: s.delivered + " of " + s.counted + " delivered" + (s.small ? " · fewer than 5 orders, not reliable" : "") })))) +
    card("All orders placed", "", '<div class="sxkvs">' + kv("Cancelled or fake", nm(sp.cancelled)) + kv("Delivered by ISB/RWP (courier sheet)", nm(sp.rider)) + kv("Booked on TCS", nm(sp.tcs)) + kv("Not accounted for", nm(sp.unaccounted)) + kv("Total orders placed", nm(sp.total), 1) + "</div>" + ok(d.checks && d.checks[1])) +
    card("Order numbers and booking dates", "TCS bookings often happen 1 to 3 days after the order date", '<div class="sxkvs">' + (d.stores || []).map(s => kv(s.label, "#" + s.first + " to #" + s.last + " · " + s.total + " orders")).join("") + Object.keys(d.bookedDays || {}).sort().map(k => kv("Booked on TCS " + sxDate(k), nm(d.bookedDays[k]))).join("") + "</div>") +
    '<h2 class="sxdh">Order lists</h2></div>';
}
function renderTotal() {
  const d = tot.data; if (!d) return;
  const { t, sc, lists } = totalSections(d);
  $("#cTotal").textContent = t.ratio == null ? "–" : Math.round(t.ratio) + "%";
  $("#totPdf").disabled = false;
  $("#totMeta").textContent = "Status as of " + new Date().toLocaleString("en-PK", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) + " · " + d.cache.fetched + " parcels checked with TCS, " + d.cache.reused + " reused from the last 15 minutes";
  const box = '<div class="ratiobox"><div class="big">' + pc(t.ratio) + "</div><p><strong>" + t.delivered + " of " + t.counted + " shipped orders delivered.</strong> The " + t.cancelled + " cancelled fake orders are excluded because they were never booked." + (t.unaccounted ? " The " + t.unaccounted + " orders we could not trace are not counted in this ratio; they are listed under Needs manual check." : "") + "</p></div>";
  const L0 = d.local || { total: 0, delivered: 0, failed: 0, open: 0, ratio: null };
  const localBox = '<div class="ratiobox" style="padding:10px 20px"><div class="big" style="font-size:32px">' + pc(L0.ratio) + "</div><p><strong>ISB/RWP delivery: " + L0.delivered + " of " + L0.total + " orders delivered.</strong> " + L0.failed + " returned or cancelled, " + L0.open + " still open. This is the local delivery ratio for Islamabad and Rawalpindi.</p></div>";
  const outcome = '<div class="tbox"><h3>Outcome of shipped orders</h3><table>' +
    trow("Delivered by TCS", t.deliveredTcs) + trow("Delivered by ISB/RWP delivery", t.deliveredRider) + trow("Returned, refused or cancelled", t.failed) + trow("Still open", t.open) + trow("Not accounted for (not in the ratio)", t.unaccounted) +
    trow("Shipped orders", t.shipped, d.checks[0].ok ? "adds up" : "does not add up", "sum") + "</table></div>";
  const stores = '<div class="tbox"><h3>By store</h3><table><tr><th>Store</th><th class="n">Counted</th><th class="n">Delivered</th><th class="n">Ratio</th></tr>' +
    d.stores.map(s => "<tr><td>" + esc(s.label) + (s.small ? '<div class="sub">fewer than 5 orders, ratio is not reliable</div>' : "") + '</td><td class="n">' + s.counted + '</td><td class="n">' + s.delivered + '</td><td class="n"><strong>' + pc(s.ratio) + "</strong></td></tr>").join("") + "</table></div>";
  const scen = '<div class="tbox"><h3>What the final ratio could be</h3><table>' +
    trow("Best case: every open order gets delivered", pc(sc.best.ratio), sc.best.delivered + " of " + t.counted) +
    trow("Worst case: no more deliveries", pc(sc.worst.ratio), sc.worst.delivered + " delivered, " + sc.worst.failures + " did not") +
    trow("If the " + t.cancelled + " cancelled orders were counted", pc(sc.withCancelled.ratio), t.delivered + " of " + sc.withCancelled.base) + "</table></div>";
  const split = '<div class="tbox"><h3>All orders placed</h3><table>' + trow("Cancelled or fake", d.split.cancelled) + trow("Delivered by ISB/RWP delivery (courier sheet)", d.split.rider) + trow("Booked on TCS", d.split.tcs) + trow("Not accounted for", d.split.unaccounted) +
    trow("Total orders placed", d.split.total, d.checks[1].ok ? "adds up" : "does not add up", "sum") + "</table></div>";
  const ranges = '<div class="tbox"><h3>Order numbers and booking dates</h3><table>' + d.stores.map(s => trow(esc(s.label), "#" + s.first + " to #" + s.last, s.total + " orders")).join("") +
    Object.keys(d.bookedDays).sort().map(k => trow("Booked on TCS on " + k, d.bookedDays[k])).join("") + "</table><p class=\"sub\">TCS bookings often happen 1 to 3 days after the order date.</p></div>";
  const rd = d.lists.rider || [];
  const rcount = (st) => rd.filter(x => x.status === st).length;
  const riderBox = '<details><summary>ISB/RWP delivery orders (' + rd.length + "): " + rcount("Delivered") + " delivered, " + rcount("Returned") + " returned, " + rcount("Still open") + " still open</summary>" +
    (rd.length ? "<table><tr><th>Order</th><th>City</th><th>Status</th><th class=\"n\">Amount</th></tr>" + rd.map(x => "<tr><td><strong>" + esc(x.order) + '</strong><div class="sub">' + esc(x.store) + "</div></td><td>" + esc(x.city || "") + "</td><td>" + x.status + '</td><td class="n">' + rs(x.amount) + "</td></tr>").join("") + "</table>" : '<p class="sub">No orders were matched to our rider for this day.</p>') + "</details>";
  const lst = '<div class="lst">' + riderBox + lists.map(([n, a]) => "<details><summary>" + n + " (" + a.length + ")</summary>" + listRows(a) + "</details>").join("") + "</div>";
  const foot = '<p class="note">' + esc(d.window.note) + ". ISB/RWP delivery orders are matched to the courier sheet by amount and a similar name" + (d.sheet ? " (" + d.sheet.rows + " sheet rows read just now, " + new Date(d.sheet.fetchedAt).toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" }) + ")" : "") + ". Checks: " + d.checks.map(c => (c.ok ? "✓ " : "✗ ") + esc(c.name)).join(" · ") + "</p>";
  $("#totBody").innerHTML = (smallMQ() ? totalPhone(d) : "") + box + localBox + ratioBars(d.daily, false, d.rangeSummary) + ratioBars(d.daily, true, d.rangeSummary) + '<div class="tgrid">' + outcome + stores + scen + split + "</div>" + '<div class="tgrid">' + ranges + "</div>" + lst + foot;
}

$("#totPdf").onclick = () => {
  const d = tot.data; if (!d) return;
  const { t, sc, lists } = totalSections(d);
  const T = (rows) => "<table>" + rows + "</table>";
  const r2 = (a, b, c) => "<tr><td>" + a + '</td><td class="n">' + b + '</td><td class="n">' + (c == null ? "" : c) + "</td></tr>";
  const today = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const fd = (x) => new Date(x + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const ord = d.dateTo && d.dateTo !== d.date ? fd(d.date) + " to " + fd(d.dateTo) : fd(d.date);
  const L = (n, a) => "<h3>" + n + " (" + a.length + ")</h3>" + (a.length ? "<table class=\"l\"><tr><th style=\"width:15%\">Order</th><th>Detail</th><th class=\"n\" style=\"width:14%\">Amount (PKR)</th></tr>" + a.map(x => "<tr><td>" + esc(x.order) + (x.cn ? '<br>TCS <a href="https://www.tcsexpress.com/track/' + esc(x.cn) + '">' + esc(x.cn) + "</a>" : "") + "</td><td>" + esc(x.detail) + '</td><td class="n">' + Number(x.amount).toLocaleString("en-PK") + "</td></tr>").join("") + "</table>" : "<p>None.</p>");
  const css = "@page{size:A4;margin:11mm}*{box-sizing:border-box}body{font:9.5pt/1.35 Arial,Helvetica,sans-serif;color:#111;margin:0}h1{font-size:17pt;margin:0}h2{font-size:10.5pt;margin:0 0 6px}h3{font-size:9.5pt;margin:8px 0 3px}.sub{color:#555;margin:2px 0 10px}.box{border:2px solid #2E6A4E;background:#E3EFE8;border-radius:8px;padding:10px 14px;margin-bottom:10px;display:flex;gap:16px;align-items:center}.big{font-size:32pt;font-weight:800;color:#2E6A4E}.g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.c{border:1px solid #ccc;border-radius:6px;padding:7px 9px;margin-bottom:10px}table{width:100%;border-collapse:collapse}td,th{padding:3px 4px;border-bottom:1px solid #ddd;text-align:left;vertical-align:top}.n{text-align:right;white-space:nowrap}.s td{font-weight:800;border-bottom:0}table.l{font-size:8.5pt}table.l td,table.l th{padding:2px 4px}.pg{page-break-after:always}.pg:last-child{page-break-after:auto}.fn{font-size:8.5pt;color:#444;margin-top:8px}";
  const p1 = '<div class="pg"><h1>Delivery Ratio: ' + ord + " Orders</h1><div class=\"sub\">Status as of " + today + "</div>" +
    '<div class="box"><div class="big">' + pc(t.ratio) + "</div><div><strong>" + t.delivered + " of " + t.counted + " shipped orders delivered.</strong> The " + t.cancelled + " cancelled fake orders are excluded because they were never booked." + (t.unaccounted ? " The " + t.unaccounted + " orders we could not trace are not counted in this ratio; they are listed on page 2." : "") + "</div></div>" +
    '<div class="box" style="padding:6px 14px"><div class="big" style="font-size:20pt">' + pc((d.local || {}).ratio) + "</div><div><strong>ISB/RWP delivery: " + (d.local || {}).delivered + " of " + (d.local || {}).total + " orders delivered.</strong> " + (d.local || {}).failed + " returned or cancelled, " + (d.local || {}).open + " still open.</div></div>" + '<div class="g"><div class="c"><h2>Outcome of shipped orders</h2>' + T(r2("Delivered by TCS", t.deliveredTcs) + r2("Delivered by ISB/RWP delivery", t.deliveredRider) + r2("Returned, refused or cancelled", t.failed) + r2("Still open", t.open) + r2("Not accounted for (not in the ratio)", t.unaccounted) + '<tr class="s"><td>Shipped orders</td><td class="n">' + t.shipped + "</td><td></td></tr>") + "</div>" +
    '<div class="c"><h2>By store</h2>' + T("<tr><th>Store</th><th class=\"n\">Counted</th><th class=\"n\">Delivered</th><th class=\"n\">Ratio</th></tr>" + d.stores.map(s => "<tr><td>" + esc(s.label) + (s.small ? " *" : "") + '</td><td class="n">' + s.counted + '</td><td class="n">' + s.delivered + '</td><td class="n">' + pc(s.ratio) + "</td></tr>").join("")) + (d.stores.some(s => s.small) ? '<div class="fn">* fewer than 5 orders, so the ratio is not reliable.</div>' : "") + "</div></div>" +
    '<div class="g"><div class="c"><h2>What the final ratio could be</h2>' + T(r2("Best case: all open orders get delivered", pc(sc.best.ratio), sc.best.delivered + " of " + t.counted) + r2("Worst case: no more deliveries", pc(sc.worst.ratio), sc.worst.delivered + " delivered, " + sc.worst.failures + " did not") + r2("If the " + t.cancelled + " cancelled orders were counted", pc(sc.withCancelled.ratio), t.delivered + " of " + sc.withCancelled.base)) + "</div>" +
    '<div class="c"><h2>All orders placed</h2>' + T(r2("Cancelled or fake", d.split.cancelled) + r2("Delivered by ISB/RWP delivery", d.split.rider) + r2("Booked on TCS", d.split.tcs) + r2("Not accounted for", d.split.unaccounted) + '<tr class="s"><td>Total orders placed</td><td class="n">' + d.split.total + "</td><td></td></tr>") + "</div></div>" +
    '<div class="c"><h2>Order numbers and booking dates</h2>' + T(d.stores.map(s => r2(esc(s.label), "#" + s.first + " to #" + s.last, s.total + " orders")).join("") + Object.keys(d.bookedDays).sort().map(k => r2("Booked on TCS on " + k, d.bookedDays[k])).join("")) + '<div class="fn">TCS bookings often happen 1 to 3 days after the order date.</div></div></div>';
  const rd = d.lists.rider || [];
  const riderPdf = "<h3>ISB/RWP delivery orders (" + rd.length + ")</h3>" + (rd.length ? '<table class="l"><tr><th style="width:15%">Order</th><th>City</th><th>Status</th><th class="n" style="width:14%">Amount (PKR)</th></tr>' + rd.map(x => "<tr><td>" + esc(x.order) + "</td><td>" + esc(x.city || "") + "</td><td>" + x.status + '</td><td class="n">' + Number(x.amount).toLocaleString("en-PK") + "</td></tr>").join("") + "</table>" : "<p>None.</p>");
  const p2 = '<div class="pg"><h1>Order details</h1>' + riderPdf + lists.map(([n, a]) => L(n, a)).join("") +
    '<div class="fn"><strong>Sources and method.</strong> Orders come from both Shopify stores for the Pakistan time period ' + ord + " (" + esc(d.window.note) + "). Parcels booked on TCS are checked live with TCS tracking and counted by their latest status. Orders delivered locally in Rawalpindi and Islamabad (ISB/RWP delivery) are matched to the courier sheet by amount and a similar name. Cancelled and fake orders are left out of the ratio.</div></div>";
  const w = window.open("", "_blank"); if (!w) return log("Allow pop-ups to open the print view.");
  w.document.write("<!doctype html><html><head><meta charset=\"utf-8\"><title>Delivery Ratio " + esc(d.date + (d.dateTo && d.dateTo !== d.date ? " to " + d.dateTo : "")) + "</title><style>" + css + "</style></head><body>" + p1 + p2 + "</body></html>");
  w.document.close(); setTimeout(() => { w.focus(); w.print(); }, 400);
};

let dash = { cards: {}, seq: 0 };
function dashDay(n) { return new Date(Date.now() + 5 * 3600e3 - n * 86400000).toISOString().slice(0, 10); }
function dashSet(n) { $("#dFrom").value = n === 1 ? dashDay(1) : dashDay(n === 0 ? 0 : n - 1); $("#dTo").value = n === 1 ? dashDay(1) : dashDay(0); }
function ensureDash() { if (!$("#dFrom").value) dashSet(7); if (!dash.loaded) runDash(); }
function dcard(go, title, big, cls, lines, extra) {
  const pm = /^(\d{1,3})%$/.exec(String(big)), ring = pm ? '<span class="dring" style="--p:' + Math.min(100, Number(pm[1])) + '" aria-hidden="true"></span>' : "";
  return '<button class="dcard" data-go="' + go + '">' + ring + '<div class="dh"><span>' + esc(title) + '</span><span>Open &rarr;</span></div><div class="dv ' + (cls || "") + '">' + big + "</div>" + (extra || "") + (dashSpark[go] || "") +
    lines.map(l => '<div class="dl"><span>' + esc(l[0]) + "</span><b>" + l[1] + "</b></div>").join("") + "</button>";
}
function dashPaint() {
  const c = dash.cards, order = ["waiting", "delivery", "total", "problems", "abandoned", "blocked", "marketing"];
  $("#dGrid").innerHTML = order.map(k => c[k] || "").join("");
  document.querySelectorAll("#dGrid .dcard").forEach(b => b.onclick = () => showTab(b.dataset.go));
}
function dashPut(k, html) { dash.cards[k] = html; dashPaint(); }
function dashLoading(k, title, go) { dashPut(k, dcard(go, title, "…", "", [["Loading", ""]])); }
function dashFail(k, title, go, e) { dashPut(k, dcard(go, title, "–", "", [["Couldn't load", esc(e && e.message || "error")]])); }
async function runDash() {
  const a = $("#dFrom").value, b = $("#dTo").value || a;
  if (!a) return; if (b < a) return log("The end date is before the start date.");
  dashSpark = {}; dash.loaded = true; const my = ++dash.seq; const ok = () => my === dash.seq; dash.cards = {};
  $("#dMeta").textContent = a + (b !== a ? " to " + b : "");
  const inR = (iso) => iso && pkDay(iso) >= a && pkDay(iso) <= b;
  const n = (x) => Number(x || 0).toLocaleString("en-PK");
  // instant ones from data already on the page
  const pend = (state.pending || []).filter(o => inR(o.createdAt));
  dashPut("waiting", dcard("waiting", "Waiting to book", n(pend.length), pend.length ? "bad" : "", [["All waiting orders now", n((state.pending || []).length)]]));
  const blk = (state.blocked || []).filter(r => inR(r.at));
  dashPut("blocked", dcard("blocked", "Blocked devices", n(blk.length), "", [["Blocked in total", n((state.blocked || []).length)]]));
  const mkIn = mk.rows.filter(o => inR(o.d));
  dashPut("marketing", mk.rows.length ? dcard("marketing", "Marketing orders", n(mkIn.length), "", [["Orders loaded in total", n(mk.rows.length)]]) : dcard("marketing", "Marketing orders", "–", "", [["Open the tab once to load all orders", ""]]));
  dashLoading("delivery", "TCS delivery report", "delivery"); dashLoading("total", "Total delivery ratio", "total");
  dashLoading("problems", "Delivery problems", "problems"); dashLoading("abandoned", "Abandoned carts", "abandoned");
  post({ action: "delivery_report", from: a, to: b }).then(d => { if (!ok()) return; const t = d.totals; dashSpark.delivery = chSpark((d.daily || []).map(x => x.booked || 0), "var(--good,var(--pine))");
    dashPut("delivery", dcard("delivery", "TCS delivery report", t.deliveredPctClosed == null ? "–" : Math.round(t.deliveredPctClosed) + "%", "ok", [["Booked", n(t.booked)], ["Delivered", n(t.delivered)], ["Returned", n(t.returned)], ["In process", n(t.inProcess)]], '<div class="dbars" aria-hidden="true"><i class="bd" style="flex:' + (t.delivered || 0) + '"></i><i class="br" style="flex:' + (t.returned || 0) + '"></i><i class="bp" style="flex:' + (t.inProcess || 0) + '"></i></div>'));
  }).catch(e => ok() && dashFail("delivery", "TCS delivery report", "delivery", e));
  post({ action: "abandoned", from: a, to: b }).then(async d => { if (!ok()) return;
    const open = d.rows.filter(r => !r.handled).length; let st = null; try { st = await post({ action: "abandoned_stats", from: a, to: b }); } catch (e) {}
    if (!ok()) return;
    dashPut("abandoned", dcard("abandoned", "Abandoned carts", n(d.rows.length), "", [["To follow up", n(open)], ["Handled", n(d.rows.length - open)]].concat(st ? [["10% offers sent", n(st.sent)], ["Recovered", n(st.recovered)]] : [])));
  }).catch(e => ok() && dashFail("abandoned", "Abandoned carts", "abandoned", e));
  post({ action: "in_process", refresh: false }).then(d => { if (!ok()) return;
    const rows = d.rows.filter(r => inR(r.createdAt)), need = rows.filter(r => r.issue && !r.handled).length;
    dashPut("problems", dcard("problems", "Delivery problems", n(rows.length), need ? "bad" : "", [["In process (orders in range)", n(rows.length)], ["Need a call", n(need)], ["In process, all dates", n(d.rows.length)]]));
  }).catch(e => ok() && dashFail("problems", "Delivery problems", "problems", e));
  post({ action: "daily_report", date: a, to: b, refresh: false }).then(d => { if (!ok()) return; const t = d.totals; dashSpark.total = chSpark((d.daily || []).map(x => x.ratio), "var(--info,var(--house))");
    dashPut("total", dcard("total", "Total delivery ratio", t.ratio == null ? "–" : Math.round(t.ratio) + "%", "ok", [["Orders counted", n(t.counted)], ["Delivered", n(t.delivered)], ["Cancelled (not counted)", n(t.cancelled)]]));
  }).catch(e => ok() && dashFail("total", "Total delivery ratio", "total", e));
}

/* ---------- setup tab (PIN protected, blank for now) ---------- */
let setupOpen = false;
function ensureSetup() {
  $("#setupGate").hidden = setupOpen; $("#setupBody").hidden = !setupOpen;
  if (!setupOpen) setTimeout(() => $("#setupPin").focus(), 0); else prInit();
}
function setupLock(msg) { setupOpen = false; setupPin = ""; $("#setupMsg").textContent = msg || ""; ensureSetup(); }
function ensureStock() { stInit(); }
$("#setupForm").onsubmit = async (e) => {
  e.preventDefault();
  const pin = $("#setupPin").value.trim(); if (!pin) return;
  $("#setupGo").disabled = true; $("#setupMsg").textContent = "Checking…";
  try {
    await post({ action: "setup_unlock", pin: pin });
    setupOpen = true; setupPin = pin; $("#setupMsg").textContent = "";
  } catch (err) { $("#setupMsg").textContent = err.message; }
  finally { $("#setupPin").value = ""; $("#setupGo").disabled = false; ensureSetup(); }
};

/* ---------- WhatsApp orders tab (no PIN, like the other tabs) ---------- */
let wo = { orders: [], catalog: [], warnings: [], busy: false, log: null, done: [] };
const woCall = async (b) => { const d = await post(Object.assign({ pin: setupPin }, b)); if (d && d.error) throw new Error(d.error); return d; };
const woMsg = (t, bad) => { const m = $("#woMsg"); m.textContent = t || ""; m.style.color = bad ? "var(--rust)" : ""; };
function woBusy(on, t) { wo.busy = on; ["#woGo", "#woClear"].forEach((s) => { $(s).disabled = on; }); document.querySelectorAll("#woRes button").forEach((b) => { b.disabled = on; }); if (t) woMsg(t); }
function ensureWaord() { if (!wo.log) woLoadLog(); }
const woPlain = (o) => ({ name: o.name, address: o.address, city: o.city, phones: o.phones, items: (o.items || []).map((i) => ({ key: i.key, qty: i.qty, raw: i.raw })), custom: o.custom, amount: o.amount, platform: o.platform, platformTags: o.platformTags, note: o.note, discount: o.discount, delivery: o.delivery, ack: o.ack, skip: o.skip, salt: o.salt, raw: o.raw, isTest: $("#woTest").checked });
function woApply(d) { wo.orders = d.orders || []; if (d.catalog && d.catalog.length) wo.catalog = d.catalog; wo.warnings = d.warnings || []; woRender(); }
async function woAnalyze() {
  const text = $("#woText").value;
  if (!text.trim()) return woMsg("Paste the orders first.", true);
  woBusy(true, "Reading the orders with Claude… this can take 10 to 30 seconds.");
  try { const d = await woCall({ action: "waord_analyze", text: text }); wo.done = []; woApply(d); woMsg(""); }
  catch (e) { woMsg(e.message + " Your pasted text is still here.", true); if (/Wrong PIN/i.test(e.message)) { setupOpen = false; ensureWaord(); } }
  finally { woBusy(false); }
}
async function woRecheck() {
  if (!wo.orders.length) return;
  woBusy(true, "Checking…");
  try { woApply(await woCall({ action: "waord_check", orders: wo.orders.map(woPlain) })); woMsg(""); }
  catch (e) { woMsg(e.message, true); }
  finally { woBusy(false); }
}
function woPatch(o, p) {
  Object.keys(p).forEach((k) => {
    if (k === "ackAdd") o.ack = (o.ack || []).concat([p[k]]);
    else if (k === "replaceItem") {
      const r = p[k]; const old = (o.items || []).find((x) => x.key === "unknown" && x.raw === r.raw); const q = old ? old.qty : 1;
      o.items = (o.items || []).filter((x) => x !== old);
      if (r.key) o.items.push({ key: r.key, qty: q, raw: r.raw });
      if (r.custom) o.custom = (o.custom || []).concat([{ title: r.custom.title, qty: q, price: r.custom.price }]);
    } else if (p[k] === null) delete o[k]; else o[k] = p[k];
  });
}
const woMoney = (n) => "Rs " + Number(n || 0).toLocaleString("en-PK");
function woCard(o, i) {
  const st = o.status;
  const lab = { ready: "Ready", attention: "Needs attention", blocked: "Blocked", skipped: "Skipped" }[st] || st;
  const items = (o.items || []).map((it) => esc(it.title) + " × " + it.qty + (it.price != null ? " @ " + woMoney(it.price) : "")).concat((o.custom || []).map((c) => esc(c.title) + " × " + c.qty + " @ " + woMoney(c.price))).join("<br>") || "<i>no package</i>";
  const money = o.mode === "prepaid" ? "Prepaid, total " + woMoney(o.total) : o.mode === "free" ? "Free gift (100% discount)" : o.amount == null ? "COD amount missing" : "COD " + woMoney(o.amount) + (o.deliveryFee ? " (includes " + woMoney(o.deliveryFee) + " delivery)" : "") + (o.discount ? " (after " + woMoney(o.discount) + " discount)" : "");
  const flags = (o.flags || []).map((f, j) => '<div class="woflag ' + f.sev + '">' + esc(f.msg) + ((f.fix || []).length ? '<div class="fx">' + f.fix.map((x, k) => '<button type="button" data-act="fix" data-i="' + i + '" data-j="' + j + '" data-k="' + k + '">' + esc(x.label) + "</button>").join("") + "</div>" : "") + "</div>").join("");
  const phones = (o.phone || "") + ((o.altPhones || []).length ? " (also " + o.altPhones.join(", ") + ")" : "");
  const cust = o.customer ? '<span class="chip" style="background:var(--house-soft);color:var(--house)">Existing customer · ' + o.customer.orders + ' order' + (o.customer.orders === 1 ? '' : 's') + '</span>' : (o.customer === null ? '<span class="chip" style="background:var(--pine-soft);color:var(--pine)">New customer</span>' : '');
  const tags = cust + (o.tags || []).map((t) => '<span class="chip" style="background:var(--line)">' + esc(t) + "</span>").join("");
  const catOpts = (sel) => (wo.catalog || []).map((c) => '<option value="' + esc(c.key) + '"' + (c.key === sel ? " selected" : "") + ">" + esc(c.title.slice(0, 48)) + (c.price != null ? " (Rs " + c.price + ")" : "") + "</option>").join("");
  const itemRows = (o.items || []).map((it, k) => '<div class="it"><select data-i="' + i + '" data-it="' + k + '" data-f="itemkey"><option value="unknown"' + (it.key === "unknown" ? " selected" : "") + ">Choose…</option>" + catOpts(it.key) + '</select><input type="number" min="1" value="' + it.qty + '" data-i="' + i + '" data-it="' + k + '" data-f="itemqty" aria-label="Quantity"><button type="button" data-act="rmitem" data-i="' + i + '" data-it="' + k + '">✕</button></div>').join("");
  const platOn = o.platTags || [];
  const pl = (wo.catalog.length ? ["Facebook", "Instagram", "TikTok", "Google", "YouTube", "Chouse", "Chitral Herbs", "Repeat Customer", "Referral", "Resend"] : []).map((t) => '<button type="button" class="' + (platOn.indexOf(t) >= 0 ? "on" : "") + '" data-act="plat" data-i="' + i + '" data-t="' + esc(t) + '">' + esc(t) + "</button>").join("");
  const edit = '<details class="woedit"><summary>Edit</summary><div class="gr">' +
    '<label>Name<input data-i="' + i + '" data-f="name" value="' + esc(o.name) + '"></label>' +
    '<label>Phone(s), comma separated<input data-i="' + i + '" data-f="phones" value="' + esc((o.phones || []).join(", ")) + '"></label>' +
    '<label>City<input data-i="' + i + '" data-f="city" value="' + esc(o.city) + '"></label>' +
    '<label>Amount (Rs, 0 = prepaid)<input type="number" data-i="' + i + '" data-f="amount" value="' + (o.amount == null ? "" : o.amount) + '"></label>' +
    '<label class="wide">Address<textarea rows="2" data-i="' + i + '" data-f="address">' + esc(o.address) + "</textarea></label>" +
    '<label class="wide">Platform text<input data-i="' + i + '" data-f="platform" value="' + esc(o.platform) + '"></label></div>' +
    '<div style="margin-top:8px"><span class="k" style="color:var(--mute)">Platform tags</span><div class="pl">' + pl + "</div></div>" +
    '<div style="margin-top:8px"><span class="k" style="color:var(--mute)">Packages</span>' + itemRows + '<div class="it"><select data-i="' + i + '" data-f="additem"><option value="">Add a package…</option>' + catOpts("") + "</select></div></div></details>";
  const raw = '<details class="woedit"><summary style="color:var(--mute)">Original message</summary><pre style="white-space:pre-wrap;font-size:12px;margin:6px 0 0">' + esc(o.raw || "") + "</pre></details>";
  const act = '<div class="woact">' + (st === "skipped" ? '<button type="button" data-act="unskip" data-i="' + i + '">Undo skip</button>' : '<button class="btn primary" type="button" data-act="create" data-i="' + i + '"' + (st === "ready" ? "" : " disabled") + ">Create this order</button><button type=\"button\" data-act=\"skip\" data-i=\"" + i + '">Skip</button>') + "</div>";
  return '<div class="wocard ' + st + '"><div class="wohd"><b>' + (i + 1) + ". " + esc(o.name || "(no name)") + '</b><span class="wost ' + st + '">' + lab + "</span>" + tags + "</div>" +
    '<div class="wol"><span class="k">Phone</span> ' + esc(phones || "–") + " · <span class=\"k\">City</span> " + esc(o.cityShown || o.city || "–") + "</div>" +
    '<div class="wol"><span class="k">Address</span> ' + esc(o.address || "–") + "</div>" +
    '<div class="wol">' + items + "</div>" +
    '<div class="wol"><b>' + esc(money) + "</b></div>" + flags + edit + raw + act + "</div>";
}
function woRender() {
  const os = wo.orders; const c = { ready: 0, attention: 0, blocked: 0, skipped: 0 }; os.forEach((o) => { c[o.status] = (c[o.status] || 0) + 1; });
  let h = (wo.warnings || []).map((w) => '<div class="woflag">' + esc(w) + "</div>").join("");
  if (os.length) h += '<div class="wosum"><span class="wost ready">Ready ' + c.ready + '</span><span class="wost attention">Needs attention ' + c.attention + '</span><span class="wost blocked">Blocked ' + c.blocked + '</span>' + (c.skipped ? '<span class="wost skipped">Skipped ' + c.skipped + "</span>" : "") + '<button class="btn primary" type="button" data-act="createall"' + (c.ready ? "" : " disabled") + ' style="margin-left:auto">Create all ready (' + c.ready + ")</button></div>" + os.map(woCard).join("");
  $("#woRes").innerHTML = h;
  $("#woDone").innerHTML = wo.done.map((d) => '<div class="wodone' + (d.bad ? " bad" : "") + '">' + esc(d.text) + "</div>").join("");
}
async function woCreate(idxs) {
  const list = idxs.map((i) => wo.orders[i]);
  if (!list.length) return;
  woBusy(true, "Creating " + list.length + " order" + (list.length > 1 ? "s" : "") + " in Shopify…");
  try {
    const d = await woCall({ action: "waord_create", orders: list.map(woPlain) });
    const keep = [];
    idxs.forEach((oi, n) => {
      const r = d.results[n] || {};
      if (r.status === "created") wo.done.push({ bad: !!r.customerNote, text: "Created " + r.name + " for " + list[n].name + " (" + woMoney(r.total) + ")" + (r.customerNote ? ". Warning: " + r.customerNote : "") + (r.customerOrders ? ", customer now has " + r.customerOrders + " order" + (r.customerOrders > 1 ? "s" : "") : "") });
      else if (r.status === "failed") { wo.done.push({ bad: true, text: "Not created: " + list[n].name + ". " + r.error }); keep.push(oi); }
      else keep.push(oi);
    });
    wo.orders = wo.orders.filter((o, i) => idxs.indexOf(i) < 0 || keep.indexOf(i) >= 0);
    if (d.logError) wo.done.push({ bad: true, text: "The orders were created, but saving the log failed: " + d.logError });
    woMsg(""); woRender(); woLoadLog();
    if (wo.orders.length) woRecheck();
  } catch (e) { woMsg(e.message + " Nothing is lost: press the button again and duplicates are blocked.", true); }
  finally { woBusy(false); }
}
$("#woRes").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-act]"); if (!b || wo.busy) return;
  const act = b.dataset.act, i = Number(b.dataset.i), o = wo.orders[i];
  if (act === "createall") return woCreate(wo.orders.map((x, k) => x.status === "ready" ? k : -1).filter((k) => k >= 0));
  if (act === "create") return woCreate([i]);
  if (!o) return;
  if (act === "skip") o.skip = true;
  else if (act === "unskip") o.skip = false;
  else if (act === "fix") woPatch(o, o.flags[Number(b.dataset.j)].fix[Number(b.dataset.k)].patch);
  else if (act === "plat") { const t = b.dataset.t; const cur = (o.platTags || []).slice(); const at = cur.indexOf(t); if (at >= 0) cur.splice(at, 1); else cur.push(t); o.platformTags = cur; }
  else if (act === "rmitem") o.items.splice(Number(b.dataset.it), 1);
  woRecheck();
});
$("#woRes").addEventListener("change", (e) => {
  const t = e.target; const f = t.dataset.f; if (!f || wo.busy) return;
  const i = Number(t.dataset.i), o = wo.orders[i]; if (!o) return;
  if (f === "phones") o.phones = t.value.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
  else if (f === "amount") o.amount = t.value === "" ? null : Number(t.value);
  else if (f === "itemkey") o.items[Number(t.dataset.it)].key = t.value;
  else if (f === "itemqty") o.items[Number(t.dataset.it)].qty = Math.max(1, Number(t.value) || 1);
  else if (f === "additem") { if (!t.value) return; o.items.push({ key: t.value, qty: 1, raw: "added" }); }
  else o[f] = t.value;
  woRecheck();
});
$("#woGo").onclick = woAnalyze;
$("#woClear").onclick = () => { $("#woText").value = ""; wo.orders = []; wo.done = []; woRender(); woMsg(""); };
$("#woTest").onchange = () => { woRecheck(); };
async function woLoadLog() {
  try { const d = await woCall({ action: "waord_log" }); wo.log = d.log || []; } catch (e) { $("#woLog").innerHTML = '<p class="note">' + esc(e.message) + "</p>"; return; }
  $("#woLog").innerHTML = wo.log.length ? wo.log.slice(0, 40).map((r, k) => '<div class="wolog"><div class="r1"><b>' + esc(r.name) + "</b> " + esc(r.customer || "") + " · " + woMoney(r.total) + " · " + esc(r.mode || "") + ' · <span style="color:var(--mute)">' + esc(new Date(r.at).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })) + "</span>" +
    (r.state === "undone" ? ' <span class="wost skipped">Cancelled</span>' : '<button class="undo" type="button" data-id="' + esc(r.id) + '">Undo (cancel order)</button>') +
    '</div><details><summary style="cursor:pointer;color:var(--mute);font-size:12px">Details</summary><pre>' + esc((r.raw || "") + "\n\nRead as: " + JSON.stringify(r.parsed || {}, null, 1)) + "</pre></details></div>").join("") : '<p class="note">Nothing yet.</p>';
}
$("#woLog").addEventListener("click", async (e) => {
  const b = e.target.closest("button.undo"); if (!b) return;
  if (!b.classList.contains("sure")) { b.classList.add("sure"); b.textContent = "Really cancel it?"; setTimeout(() => { b.classList.remove("sure"); b.textContent = "Undo (cancel order)"; }, 4000); return; }
  b.disabled = true; b.textContent = "Cancelling…";
  try { await woCall({ action: "waord_undo", id: b.dataset.id }); } catch (err) { woMsg(err.message, true); }
  woLoadLog();
});

/* ---------- profit report (Setup tab) ---------- */
let setupPin = "";
let pf = { data: null, loading: false, ready: false };
const PR_ADS = [["metaHouse", "Meta: Chitral House (Myadaccount)"], ["metaHerbs", "Meta: Chitral Herbs (Not use)"], ["tiktokHouse", "TikTok: Chitral House SMC PVT LTD1119"], ["google", "Google Ads (790-385-1046)"], ["otherMeta", "Other Chitral Meta accounts (expected 0)"]];
/* PR-RENDER-START */
const PR_MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PR_DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const prN = (x) => Number(x || 0).toLocaleString("en-PK");
const prM = (x) => (Number(x) < 0 ? "-" : "") + prN(Math.abs(Number(x) || 0));
function prD(iso) { const d = new Date(iso + "T00:00:00Z"); return d.getUTCDate() + " " + PR_MON[d.getUTCMonth()] + " " + d.getUTCFullYear(); }
function prDL(iso) { const d = new Date(iso + "T00:00:00Z"); return PR_DAY[d.getUTCDay()] + ", " + prD(iso); }
function prFile(iso, to) { return "Sales_Profit_Report_" + prD(iso).replace(/ /g, "") + (to && to !== iso ? "_to_" + prD(to).replace(/ /g, "") : ""); }
function prAddDay(iso, n) { return new Date(Date.parse(iso + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10); }
const PR_CSS = [
  ".pr{font:12px/1.4 Arial,Helvetica,sans-serif;color:#111;background:#fff;padding:18px 20px;border:1px solid #DCE2DF;border-radius:12px;-webkit-print-color-adjust:exact;print-color-adjust:exact}",
  ".pr h1{font-size:21px;margin:0 0 2px;color:#2E5E45}",
  ".pr .sub{color:#555;margin:0 0 12px;font-size:11px}",
  ".pr h2{font-size:13.5px;margin:18px 0 6px;color:#2E5E45;border-bottom:2px solid #2E5E45;padding-bottom:2px;page-break-after:avoid}",
  ".pr table{width:100%;min-width:0;border-collapse:collapse;margin:0 0 4px}",
  ".pr table.kpis{border-collapse:separate;border-spacing:5px 0;margin:0 -5px 6px;width:calc(100% + 10px)}",
  ".pr td.kpi{width:20%;border:1px solid #BFD6C9;background:#F1F7F3;border-radius:6px;padding:8px 10px;vertical-align:top}",
  ".pr td.kpi small{display:block;color:#555;font-size:10px}",
  ".pr td.kpi b{display:block;font-size:17px;margin-top:2px}",
  ".pr td.kpi.neg b{color:#B0302A}",
  ".pr th{background:#2E5E45;color:#fff;text-align:left;padding:5px 7px;font-size:11px;font-weight:700;border:0}",
  ".pr td{padding:4px 7px;border-bottom:1px solid #DCE8E1;font-size:11px;vertical-align:top;color:#111}",
  ".pr tbody tr:nth-child(even) td{background:#EAF3EE}",
  ".pr .n{text-align:right;white-space:nowrap}",
  ".pr tr.tot td{font-weight:700;border-top:2px solid #2E5E45;background:#D6E8DC}",
  ".pr tr{page-break-inside:avoid}",
  ".pr .keep{page-break-inside:avoid;break-inside:avoid}",
  ".pr thead{display:table-header-group}",
  ".pr .note{color:#444;font-size:11px;margin:4px 0}",
  ".pr .muted{color:#666}",
  ".pr ul{margin:2px 0 6px 18px;padding:0;font-size:11px}",
  ".pr li{margin:1px 0}"
].join("");
function prT(cols, rows, tot) {
  const th = cols.map((c) => "<th" + (c[1] ? ' class="n"' : "") + ">" + esc(c[0]) + "</th>").join("");
  const tr = (cells, cls) => "<tr" + (cls ? ' class="' + cls + '"' : "") + ">" + cells.map((c, i) => "<td" + (cols[i] && cols[i][1] ? ' class="n"' : "") + ">" + c + "</td>").join("") + "</tr>";
  return "<table><thead><tr>" + th + "</tr></thead><tbody>" + (rows.length ? rows.map((r) => tr(r)).join("") : '<tr><td colspan="' + cols.length + '">None.</td></tr>') + (tot ? tr(tot, "tot") : "") + "</tbody></table>";
}
function prUl(items, max) {
  max = max || 30;
  if (!items.length) return '<p class="note">None.</p>';
  return "<ul>" + items.slice(0, max).map((x) => "<li>" + x + "</li>").join("") + (items.length > max ? "<li>...and " + (items.length - max) + " more</li>" : "") + "</ul>";
}
/* ---------- chart kit: smooth gradient areas, rounded bars, stacked bars, segmented ring (look only; same numbers as before) ---------- */
let chN = 0;
const chX = (n) => Number(n).toFixed(1);
function chNice(m) { if (m <= 4) return 4; const raw = m / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / mag, st = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((c) => c >= f - 1e-9) * mag; return Math.ceil(st * 4 - 1e-9); }
let dashSpark = {};
function chSpark(vals, color) {
  const v = (vals || []).filter((x) => x != null); if (v.length < 2) return "";
  const id = "sp" + (++chN), lo = Math.min.apply(null, v), hi = Math.max.apply(null, v), span = (hi - lo) || 1, W = 120, H = 40;
  const pts = v.map((x, i) => [W * i / (v.length - 1), 4 + (H - 8) * (1 - (x - lo) / span)]), d = chSmooth(pts);
  return '<svg class="spark" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + color + ';stop-opacity:.4"/><stop offset="1" style="stop-color:' + color + ';stop-opacity:0"/></linearGradient></defs><path d="' + d + "L" + W + " " + H + "L0 " + H + 'Z" fill="url(#' + id + ')"/><path d="' + d + '" fill="none" style="stroke:' + color + '" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>';
}
function chWide() { const m = document.querySelector("main"); return Math.max(300, Math.min(1080, ((m && m.clientWidth) || 760) - 64)); }
function chSmooth(p) {
  const n = p.length; if (n < 2) return "";
  const dx = [], m = [], t = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = (p[i + 1][0] - p[i][0]) || 1; m[i] = (p[i + 1][1] - p[i][1]) / dx[i]; }
  t[0] = m[0]; t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
  for (let i = 0; i < n - 1; i++) { if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; continue; } const a = t[i] / m[i], b = t[i + 1] / m[i], s = a * a + b * b; if (s > 9) { const k = 3 / Math.sqrt(s); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; } }
  let d = "M" + chX(p[0][0]) + " " + chX(p[0][1]);
  for (let i = 0; i < n - 1; i++) { const h = dx[i] / 3; d += "C" + chX(p[i][0] + h) + " " + chX(p[i][1] + t[i] * h) + " " + chX(p[i + 1][0] - h) + " " + chX(p[i + 1][1] - t[i + 1] * h) + " " + chX(p[i + 1][0]) + " " + chX(p[i + 1][1]); }
  return d;
}
function chGrid(g, L, W, R, T, ph, lo, hi, fmt, y) {
  for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4, yy = y(v); g.s += '<line class="g" x1="' + L + '" x2="' + (W - R) + '" y1="' + chX(yy) + '" y2="' + chX(yy) + '"/><text class="ya" x="' + (L - 10) + '" y="' + chX(yy + 4) + '">' + fmt(v) + "</text>"; }
}
// Smooth lines with soft gradient areas. o: { days:[{label}], series:[{name,color,vals,area,dash}], W, H, min, max, fmt, tip(i) }
function chArea(o) {
  const days = o.days, n = days.length; if (n < 2) return "";
  const W = o.W, H = o.H, L = o.L || 52, R = 16, T = 16, B = 38, pw = W - L - R, ph = H - T - B, lo = o.min == null ? 0 : o.min, hi = o.max;
  const x = (i) => L + pw * i / (n - 1), y = o.yf ? (v) => T + ph * (1 - o.yf(v)) : (v) => T + ph * (1 - (v - lo) / ((hi - lo) || 1));
  const id = "ch" + (++chN), grid = { s: "" };
  let g = "<defs>" + o.series.map((s, j) => '<linearGradient id="' + id + "g" + j + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + s.color + ';stop-opacity:.42"/><stop offset="1" style="stop-color:' + s.color + ';stop-opacity:0"/></linearGradient>').join("") + "</defs>";
  if (o.ticks) o.ticks.forEach((v) => { const yy = y(v), mi = o.minor && o.minor.indexOf(v) >= 0; grid.s += '<line class="g' + (mi ? " m" : "") + '" x1="' + L + '" x2="' + (W - R) + '" y1="' + chX(yy) + '" y2="' + chX(yy) + '"/><text class="ya' + (mi ? " m" : "") + '" x="' + (L - 10) + '" y="' + chX(yy + 4) + '">' + o.fmt(v) + "</text>"; });
  else chGrid(grid, L, W, R, T, ph, lo, hi, o.fmt, y);
  g += grid.s;
  const step = Math.max(1, Math.ceil(n / Math.max(3, Math.floor(pw / 64))));
  days.forEach((d, i) => { if (i % step === 0 || i === n - 1) g += '<text class="xa" x="' + chX(x(i)) + '" y="' + (H - 12) + '">' + esc(d.label) + "</text>"; });
  o.series.forEach((s, j) => {
    const pts = []; s.vals.forEach((v, i) => { if (v != null) pts.push([x(i), y(v), i]); });
    if (pts.length < 2) return;
    const d = chSmooth(pts);
    if (s.area) g += '<path class="ar" d="' + d + "L" + chX(pts[pts.length - 1][0]) + " " + chX(T + ph) + "L" + chX(pts[0][0]) + " " + chX(T + ph) + 'Z" fill="url(#' + id + "g" + j + ')"/>';
    g += '<path class="' + (s.dash ? "ln dl" : "ln") + '" d="' + d + '" pathLength="1" fill="none" style="stroke:' + s.color + '"' + (s.dash ? ' stroke-dasharray="6 6"' : "") + "/>";
    const last = pts[pts.length - 1]; g += '<circle class="ld" cx="' + chX(last[0]) + '" cy="' + chX(last[1]) + '" r="5" style="fill:' + s.color + '"/>';
  });
  const cw = pw / (n - 1);
  days.forEach((d, i) => {
    g += '<g class="chc"><rect class="chh" x="' + chX(x(i) - cw / 2) + '" y="' + T + '" width="' + chX(cw) + '" height="' + ph + '" data-tip="' + esc(o.tip(i)) + '"/><line class="chg" x1="' + chX(x(i)) + '" x2="' + chX(x(i)) + '" y1="' + T + '" y2="' + (T + ph) + '"/>';
    o.series.forEach((s) => { const v = s.vals[i]; if (v != null) g += '<circle class="chdot" cx="' + chX(x(i)) + '" cy="' + chX(y(v)) + '" r="5" style="fill:' + s.color + '"/>'; });
    g += "</g>";
  });
  return '<svg class="sv chs" viewBox="0 0 ' + W + " " + H + '" role="img" style="max-width:' + W + 'px">' + g + "</svg>";
}
// Rounded bars with an average line, a smooth trend line and the best day lit up. o: { items:[{label,v,tip}], W, H, fmt, color, many, sc }
function chBars(o) {
  const it = o.items, n = it.length; if (n < 1) return "";
  const W = o.W, H = o.H, vals = it.map((x) => x.v), many = n > 16, L = 64, R = 16, T = many ? 58 : 34, B = 44, pw = W - L - R, ph = H - T - B;
  const hi0 = Math.max(0, Math.max.apply(null, vals)), lo = Math.min(0, Math.min.apply(null, vals)), hi = hi0 === 0 && lo === 0 ? 1 : hi0;
  const span = (hi - lo) || 1, y = (v) => T + ph * (hi - v) / span, bw = pw / n, w = Math.max(5, Math.min(46, bw * 0.62));
  const id = "chb" + (++chN), avg = vals.reduce((s, v) => s + v, 0) / n, grid = { s: "" };
  let g = '<defs><linearGradient id="' + id + 'p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + o.color + '"/><stop offset="1" style="stop-color:' + o.color + ';stop-opacity:.55"/></linearGradient><linearGradient id="' + id + 'n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--rust,#d4533f)"/><stop offset="1" style="stop-color:var(--rust,#d4533f);stop-opacity:.55"/></linearGradient></defs>';
  chGrid(grid, L, W, R, T, ph, lo, hi, o.fmt, y); g += grid.s;
  if (lo < 0) g += '<line class="g0" x1="' + L + '" x2="' + (W - R) + '" y1="' + chX(y(0)) + '" y2="' + chX(y(0)) + '"/>';
  const mx = Math.max.apply(null, vals), lab = Math.max(1, Math.ceil(n / 16));
  it.forEach((x, i) => {
    const cx = L + (i + 0.5) * bw, y0 = y(0), y1 = y(x.v), top = Math.min(y0, y1), h = Math.max(2, Math.abs(y1 - y0)), r = Math.min(8, w / 2, h / 2);
    g += '<rect class="chb' + (x.v === mx && mx > 0 ? " pk" : "") + '" style="--i:' + i + '" x="' + chX(cx - w / 2) + '" y="' + chX(top) + '" width="' + chX(w) + '" height="' + chX(h) + '" rx="' + chX(r) + '" fill="url(#' + id + (x.v < 0 ? "n" : "p") + ')"/>';
    if (!many) g += '<text class="vl" x="' + chX(cx) + '" y="' + chX(x.v < 0 ? top + h + 16 : top - 8) + '">' + o.fmt(x.v) + "</text>";
    else g += '<text class="vl v" transform="translate(' + chX(cx + 4) + " " + chX(x.v < 0 ? top + h + 8 : top - 8) + ') rotate(-90)" style="text-anchor:' + (x.v < 0 ? "end" : "start") + ";font-size:" + (bw < 15 ? 11 : 12.5) + 'px">' + o.fmt(x.v) + "</text>";
    if (i % lab === 0 || i === n - 1) g += '<text class="xa" x="' + chX(cx) + '" y="' + (H - 14) + '">' + esc(x.label) + "</text>";
  });
  const avl = "Average " + o.fmt(avg), pwid = Math.round(avl.length * 7.4 + 44);
  g += '<line class="avl" x1="' + L + '" x2="' + (W - R) + '" y1="' + chX(y(avg)) + '" y2="' + chX(y(avg)) + '"/><g class="avp"><rect x="' + chX(W - R - pwid) + '" y="3" width="' + pwid + '" height="26" rx="13"/><line x1="' + chX(W - R - pwid + 12) + '" x2="' + chX(W - R - pwid + 28) + '" y1="16" y2="16"/><text x="' + chX(W - R - pwid + 34) + '" y="21">' + avl + "</text></g>";
  if (n >= 9) { const pts = it.map((x, i) => { let s = 0, c = 0; for (let k = Math.max(0, i - 3); k <= Math.min(n - 1, i + 3); k++) { s += it[k].v; c++; } return [L + (i + 0.5) * bw, y(s / c)]; }); g += '<path class="ln ma" d="' + chSmooth(pts) + '" pathLength="1" fill="none"/>'; }
  it.forEach((x, i) => { g += '<rect class="chh" x="' + chX(L + i * bw) + '" y="' + T + '" width="' + chX(bw) + '" height="' + ph + '" data-tip="' + esc(x.tip) + '"/>'; });
  return '<svg class="sv chs" viewBox="0 0 ' + W + " " + H + '" role="img" style="' + (o.sc ? "max-width:none;width:" + W + "px" : "max-width:" + W + "px") + '">' + g + "</svg>";
}
// Stacked rounded bars per day. o: { days:[{label,tip,parts:[v...]}], parts:[{name,color}], W, H }
function chStack(o) {
  const days = o.days, n = days.length; if (!n) return "";
  const W = o.W, H = o.H, L = 46, R = 16, T = 16, B = 38, pw = W - L - R, ph = H - T - B, max = chNice(Math.max(1, Math.max.apply(null, days.map((d) => d.parts.reduce((s, v) => s + v, 0)))));
  const y = (v) => T + ph * (1 - v / max), bw = pw / n, w = Math.max(4, Math.min(34, bw * 0.66)), grid = { s: "" };
  chGrid(grid, L, W, R, T, ph, 0, max, (v) => String(Math.round(v)), y);
  let g = grid.s; const step = Math.max(1, Math.ceil(n / Math.max(3, Math.floor(pw / 64))));
  days.forEach((d, i) => {
    const cx = L + (i + 0.5) * bw; let acc = 0;
    const live = d.parts.map((v, k) => [v, k]).filter((p) => p[0] > 0);
    live.forEach((p, idx) => {
      const y1 = y(acc + p[0]), y0 = y(acc), h = Math.max(2, y0 - y1 - (idx ? 2 : 0)), top = idx === live.length - 1;
      g += '<rect class="chb" style="--i:' + i + ';fill:' + o.parts[p[1]].color + '" x="' + chX(cx - w / 2) + '" y="' + chX(y1) + '" width="' + chX(w) + '" height="' + chX(h) + '" rx="' + (top ? Math.min(7, w / 2) : 2) + '"/>';
      acc += p[0];
    });
    if (i % step === 0 || i === n - 1) g += '<text class="xa" x="' + chX(cx) + '" y="' + (H - 12) + '">' + esc(d.label) + "</text>";
    g += '<rect class="chh" x="' + chX(L + i * bw) + '" y="' + T + '" width="' + chX(bw) + '" height="' + ph + '" data-tip="' + esc(d.tip) + '"/>';
  });
  return '<svg class="sv chs" viewBox="0 0 ' + W + " " + H + '" role="img" style="max-width:' + W + 'px">' + g + "</svg>";
}
// Segmented ring with rounded ends. parts: [[name, value, color]]
function chRing(parts, big, small, size) {
  const tot = parts.reduce((x, p) => x + p[1], 0), r = 62, sw = 18, C = 2 * Math.PI * r, live = parts.filter((p) => p[1]);
  let off = 0, a = "";
  live.forEach((p) => {
    const len = C * p[1] / tot, gap = live.length > 1 && len > 30 ? sw + 4 : (live.length > 1 ? 2 : 0), draw = Math.max(0.1, len - gap), cap = live.length > 1 && len > 30 ? "round" : "butt";
    a += '<circle class="rg" cx="80" cy="80" r="' + r + '" fill="none" style="stroke:' + p[2] + '" stroke-width="' + sw + '" stroke-linecap="' + cap + '" stroke-dasharray="' + chX(draw) + " " + chX(C - draw) + '" stroke-dashoffset="' + chX(-(off + (cap === "round" ? gap / 2 : 0))) + '" transform="rotate(-90 80 80)" data-tip="' + esc(p[3] || p[0]) + '"/>';
    off += len;
  });
  return '<svg class="ringsv" width="' + (size || 190) + '" height="' + (size || 190) + '" viewBox="0 0 160 160" role="img"><circle cx="80" cy="80" r="' + r + '" fill="none" class="rgt" stroke-width="' + sw + '"/>' + a + '<text x="80" y="82" class="rbig">' + big + '</text><text x="80" y="102" class="rsm">' + small + "</text></svg>";
}

function prChart(series, field, title, note, pos, fmt) {
  fmt = fmt || ((v) => prN(Math.round(v)));
  if (!series || series.length < 2) return "";
  field = field || "net";
  const sc = smallMQ() && series.length > 7, W = sc ? Math.max(chWide(), series.length * 56 + 90) : chWide();
  const tot = series.reduce((s, x) => s + x[field], 0);
  const items = series.map((x) => ({ label: prD(x.date).replace(/ \d{4}$/, ""), v: x[field], tip: prD(x.date) + ": " + fmt(x[field]) }));
  let g = chBars({ items, W, H: smallMQ() ? 300 : 380, fmt, color: pos ? "var(--info,#4c8fd6)" : "var(--good,var(--pine))", sc });
  if (sc) g = '<div class="prsc">' + g + "</div>";
  return '<div class="keep chk"><h2>' + title + "</h2>" + g + '<p class="note">' + note.replace("{tot}", prM(tot)) + "</p></div>";
}
function prHtml(d, fold) {
  const k = d.kpi, p = d.pnl, n = d.notes;
  const pct = (x) => (x == null ? "-" : x + "%");
  const pcl = (c) => c + (c === 1 ? " order" : " orders");
  const kpi =(label, val, cls) => '<td class="kpi' + (cls ? " " + cls : "") + '"><small>' + esc(label) + "</small><b>" + val + "</b></td>";
  let h = "<h1>Daily Sales &amp; Profit Report</h1>";
  const wrap = (from, title, cnt) => { if (!fold) return; const part = h.slice(from).replace("<h2>" + title + "</h2>", ""); h = h.slice(0, from) + '<details class="prfold"><summary>' + title + (cnt == null ? "" : ' <span class="prn">' + cnt + "</span>") + "</summary>" + part + "</details>"; };
  h += '<div class="sub">Chitral House + Chitral Herbs (+ WhatsApp) | Orders of ' + (d.dateTo && d.dateTo !== d.date ? esc(prD(d.date)) + " to " + esc(prD(d.dateTo)) : esc(prDL(d.date))) + " | Currency: PKR</div>";
  h += prChart(d.series, "net", "Profit per day", "Net profit by order date, same rules as the table below (delivered orders only). Days add up to {tot}. Ad spend for the range is shared across the days by Windsor's daily spend. Orders still in process add to their day later.");
  h += prChart(d.series, "adSpend", "Total campaign cost per day (PKR)", "Ad spend of all accounts for each day of the range. Total {tot}. Not including the USD-PKR cost.", true);
  const bs = d.series ? d.series.reduce((t, x) => t + x.bookedSales, 0) : 0, as = d.series ? d.series.reduce((t, x) => t + x.adSpend, 0) : 0;
  h += prChart(d.series, "roas", "ROAS per day (booked sales / campaign cost)", "Booked sales (every order placed that day, delivered or not) divided by that day's ad spend. Whole range: " + (as ? (bs / as).toFixed(2) + "x" : "-") + ". A day with no ad spend shows a dash.", true, (v) => (v ? Number(v).toFixed(2) + "x" : "-"));
  h += '<table class="kpis"><tr>' + kpi("Orders booked", prN(k.orders)) + kpi("Booked sales", prN(k.bookedSales)) + kpi("Delivered", prN(k.delivered) + " of " + prN(k.shipped)) +
    kpi("Delivered sales", prN(k.deliveredSales)) + kpi("Net profit (delivered)", prM(k.net), k.net < 0 ? "neg" : "") + "</tr></table>";

  h += "<h2>Orders &amp; sales by source</h2>" + prT([["Source"], ["Orders", 1], ["Units", 1], ["Sales", 1], ["Product cost", 1]],
    d.sources.map((r) => [esc(r.label), prN(r.orders), prN(r.units), prN(r.sales), prN(r.cost)]),
    ["Total", prN(d.sourcesTotal.orders), prN(d.sourcesTotal.units), prN(d.sourcesTotal.sales), prN(d.sourcesTotal.cost)]);

  const m1 = h.length;
  h += "<h2>Product-wise sales</h2>" + prT([["Product"], ["Orders", 1], ["Units", 1], ["Sales", 1], ["Unit cost total", 1], ["Share of sales", 1]],
    d.products.map((r) => [esc(r.label), prN(r.orders), prN(r.units), prN(r.sales), prN(r.cost), r.share + "%"]),
    ["Total", prN(d.sourcesTotal.orders), prN(d.sourcesTotal.units), prN(d.sourcesTotal.sales), prN(d.sourcesTotal.cost), "100%"]);
  wrap(m1, "Product-wise sales");

  h += "<h2>Campaign cost per account</h2>" + prT([["Account"], ["Spend (PKR)", 1]], d.ads.rows.map((r) => [esc(r.label), prN(r.amount)]), ["Total ad spend", prN(d.ads.total)]);

  const perParcel = k.delivered ? Math.round(p.net / k.delivered) : 0;
  const adShare = p.deliveredSales ? (100 * p.adSpend / p.deliveredSales).toFixed(1) : "-";
  h += '<div class="keep"><h2>Profit &amp; loss (delivered orders)</h2>' + prT([["Item"], ["PKR", 1], ["Detail"]], [
    ["Delivered sales", prM(p.deliveredSales), prN(k.delivered) + " delivered orders (" + prN(d.delivery.tcs) + " by TCS, " + prN(d.delivery.rider) + " by our ISB/RWP rider)"],
    ["Less: product cost of delivered units", prM(-p.productCost), "Returned units go back to stock"],
    ["Less: delivery", prM(-p.delivery), prN(p.parcels) + " TCS parcels x " + prN(p.tcsPer) + " + " + prN(p.riderOrders) + " own-rider orders x " + prN(p.riderPer)],
    ["Less: ad spend", prM(-p.adSpend), "All accounts"],
    ["Less: USD-PKR cost", prM(-p.usdPkr), "Ad spend / " + prN(p.usdRate) + " x " + prN(p.usdMarkup) + " (dollars bought at rate + " + prN(p.usdMarkup) + ")"],
    ["Less: " + p.feePct + "% of delivered TCS sales", prM(-p.fee), "On " + prN(p.feeBase) + " of TCS delivered sales; not on our own rider's orders"]
  ], ["Net profit (delivered)", prM(p.net), pct(p.marginPct) + " of delivered sales"]);
  h += prT([["If more orders deliver"], ["PKR", 1], ["Detail"]], [
    ["Extra profit if the " + prN(p.inProcessCount) + (p.inProcessCount === 1 ? " in-process order delivers" : " in-process orders deliver"), prM(p.inProcessExtra), "Sales less product cost and the " + p.feePct + "% (TCS orders only)"],
    ["Profit if in-process orders deliver", prM(p.profitIfInProcess), ""],
    ["Extra profit if the " + prN(p.notDeliveredCount) + (p.notDeliveredCount === 1 ? " not-delivered order had delivered" : " not-delivered orders had delivered"), prM(p.notDeliveredExtra), "Sales less product cost and the " + p.feePct + "% (TCS orders only)"],
    ["Profit if every shipped order had delivered", prM(p.profitAllDelivered), ""]
  ]);
  h += '<p class="note">Net margin ' + pct(p.marginPct) + " of delivered sales (" + prM(perParcel) + " per delivered order). Ad spend is " + adShare + "% of delivered sales. Ads and the delivery charge are paid on every shipped order, but sales only count once an order is delivered, so the delivered figure is the lowest the day can end at.</p></div>";

  h += "<h2>Delivery status by source</h2>" + prT([["Source"], ["Shipped", 1], ["Delivered", 1], ["In process", 1], ["Not delivered", 1], ["Delivered sales", 1], ["Delivery rate", 1]],
    d.tcs.rows.map((r) => [esc(r.label), prN(r.shipped), prN(r.delivered), prN(r.inProcess), prN(r.notDelivered), prN(r.deliveredSales), pct(r.rate)]),
    ["Total", prN(d.tcs.total.shipped), prN(d.tcs.total.delivered), prN(d.tcs.total.inProcess), prN(d.tcs.total.notDelivered), prN(d.tcs.total.deliveredSales), pct(d.tcs.total.rate)]);
  h += '<p class="note">Delivery rate = delivered / shipped, the same way the Total delivery report counts it. An order TCS shows as refused or returned counts as not delivered.</p>';

  const who = (r) => esc(r.customer) + (r.order ? ' <span class="muted">' + esc(r.order) + "</span>" : "");
  const m2 = h.length;
  h += "<h2>Not delivered</h2>" + prT([["Customer"], ["Product"], ["Sales", 1], ["Status"]],
    d.notDelivered.rows.map((r) => [who(r), esc(r.product), prN(r.cod), esc(r.status)]), ["Total (" + pcl(d.notDelivered.rows.length) + ")", "",prN(d.notDelivered.total), ""]);
  wrap(m2, "Not delivered", d.notDelivered.rows.length);
  const m3 = h.length;
  h += "<h2>Still in process</h2>" + prT([["Customer"], ["Product"], ["Sales", 1], ["Status"]],
    d.inProcess.rows.map((r) => [who(r), esc(r.product), prN(r.cod), esc(r.status)]), ["Total (" + pcl(d.inProcess.rows.length) + ")", "",prN(d.inProcess.total), ""]);
  wrap(m3, "Still in process", d.inProcess.rows.length);

  h += "<h2>Notes</h2>";
  const rf = d.delivery.ref;
  h += '<p class="note">Every order placed on this day is followed to its outcome, whenever it was booked. ' + (rf ? "This matches the Total delivery report: <b>" + prN(rf.delivered) + " of " + prN(rf.counted) + " shipped orders delivered (" + pct(rf.ratio) + ")</b>, " + prN(rf.riderDelivered) + " of them by our own ISB/RWP rider." : "") + "</p>";
  const sec = (title, items, max) => '<p class="note" style="margin-top:8px"><b>' + esc(title) + " (" + items.length + ")</b></p>" + prUl(items, max);
  h += sec("Orders not traced (not shipped, or not on the courier sheet; they count in booked sales only)", n.untraced.map((r) => esc(r.order + " " + r.customer + " | Rs " + prN(r.sales) + " | " + r.note)));
  h += sec("Prepaid, zero-amount or free orders", n.flagged.map((r) => esc(r.order + " " + r.customer + " | " + r.note)));
  h += sec("Duplicates merged (same customer counted once)", n.duplicates.map((r) => esc(r.order + " (" + r.customer + ", Rs " + prN(r.sales) + ") counted once with " + r.kept)));
  h += sec("Same customer with separate orders (all counted)", n.repeat.map((r) => esc(r.customer + ": " + r.orders.join(", "))));
  h += sec("Cancelled or fake orders left out", n.excluded.map((r) => esc(r.order + " " + r.customer + " | Rs " + prN(r.sales) + " | " + r.reason)));
  h += sec("Items not in the cost list (cost counted as 0)", n.unmapped.map((r) => esc(r.order + " | " + r.title)));
  if (d.warnings && d.warnings.length) h += sec("Warnings", d.warnings.map((w) => esc(w)));

  const costs = d.assumptions.costs.map((c) => c.label + " " + prN(c.cost)).join(", ");
  h += "<h2>Assumptions</h2><ul>" + [
    "Unit costs (PKR): " + costs + ". Loose sachets are costed per sachet. 60g + 10g free counts as 2 units (" + prN(1430) + ").",
    "Net profit = delivered sales - cost of delivered units - delivery (TCS parcels x " + d.assumptions.tcsPer + " + own-rider orders x " + d.assumptions.riderPer + ") - total ad spend - USD-PKR cost (ad spend / USD rate x " + d.assumptions.usdMarkup + ") - " + d.assumptions.feePct + "% of delivered TCS sales.",
    "Pakistan day: orders created 00:00 to 23:59 PKT on the order date, from both Shopify stores. WhatsApp orders on the Chitral House store are shown as their own source.",
    "Orders are followed to their outcome whenever they were booked (same data as the Total delivery report): delivered or returned by TCS, delivered by our own ISB/RWP rider (courier sheet), or still open. Orders that cannot be traced count in booked sales only.",
    "Delivery: " + d.assumptions.tcsPer + " per TCS parcel, " + d.assumptions.riderPer + " per order carried by our own ISB/RWP rider. The " + d.assumptions.feePct + "% is not taken on our own rider's orders.",
    "Sales are the order total (COD including the delivery fee). A zero-amount order is counted at list price.",
    "Cancelled and fake orders are left out. The same customer with the same order is counted once, only when one of the two could not be traced.",
    "Only delivered units are costed: returned units go back to stock.",
    "Ad spend is fetched from Windsor (or typed in) for the selected date(s). Meta Chitral Herbs is the account named Not use.",
    "Delivery status was read live on " + new Date(d.generatedAt).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) + "."
  ].map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
  return h;
}
/* PR-RENDER-END */
function prAdsRead() { const o = {}; PR_ADS.forEach((a) => { o[a[0]] = Number($("#ad_" + a[0]).value) || 0; }); return o; }
function prAdsSum() { const t = Object.values(prAdsRead()).reduce((s, x) => s + x, 0); $("#prAdTotal").textContent = "Total ad spend: Rs " + prN(t); }
function prAdsKey() { return "prAds:" + $("#pfDate").value + ($("#pfTo").value ? ":" + $("#pfTo").value : ""); }
function prAdsSave() { try { localStorage.setItem(prAdsKey(), JSON.stringify(prAdsRead())); } catch (e) {} prAdsSum(); }
function prAdsLoad() {
  let v = {}; try { v = JSON.parse(localStorage.getItem(prAdsKey()) || "{}"); } catch (e) {}
  PR_ADS.forEach((a) => { $("#ad_" + a[0]).value = v[a[0]] ? v[a[0]] : ""; });
  prAdsSum();
}
function prInit() {
  if (pf.ready) return;
  pf.ready = true;
  $("#prAds").innerHTML = PR_ADS.map((a) => '<label class="adf">' + esc(a[1]) + ' <input type="number" min="0" step="1" inputmode="numeric" placeholder="0" id="ad_' + a[0] + '"></label>').join("");
  $("#pfDate").value = yesterdayPK();
  PR_ADS.forEach((a) => { $("#ad_" + a[0]).oninput = prAdsSave; });
  $("#pfDate").onchange = prAdsLoad; $("#pfTo").onchange = prAdsLoad;
  try { const r = localStorage.getItem("prRate"); if (r) $("#pfRate").value = r; } catch (e) {}
  $("#pfRate").onchange = () => { try { localStorage.setItem("prRate", $("#pfRate").value); } catch (e) {} };
  $("#prRun").onclick = () => runProfit(false);
  $("#pfRefresh").onclick = () => runProfit(true);
  $("#prPdf").onclick = prPdf;
  $("#prFetchAds").onclick = prFetchAds;
  prAdsLoad();
}
// Direct Meta connection (our own Merchixo Meta app, read-only). Replaces the Windsor Meta connector when connected.
// Shown in every ".metaconn" box (the Connections tab, and the Profit report).
const metaBoxes = () => Array.prototype.slice.call(document.querySelectorAll(".metaconn"));
const metaPaint = (html) => metaBoxes().forEach((b) => { b.innerHTML = html; });
const metaNote = (t) => metaBoxes().forEach((b) => b.insertAdjacentHTML("beforeend", '<div class="note">' + esc(t) + "</div>"));
async function prMetaLoad() {
  if (!metaBoxes().length) return;
  let m;
  try { m = await Promise.race([post({ action: "meta_status" }), new Promise((_, no) => setTimeout(() => no(new Error("no answer after 20 seconds")), 20000))]); }
  catch (e) { metaPaint('<div class="note">Could not check Meta: ' + esc(e.message) + ' <button class="btn" data-meta="retry" type="button">Try again</button></div>'); return; }
  const q = new URLSearchParams(location.search).get("meta");
  const msg = q === "ok" ? "Meta connected." : q === "denied" ? "Meta sign-in was cancelled." : q === "failed" ? "Meta sign-in did not work. Try again." : "";
  if (q) history.replaceState(null, "", location.pathname + location.hash);
  if (!m.enabled) { metaPaint('<div style="font-weight:700">Meta ads (direct)</div><div class="note">Not switched on yet. Add META_APP_SECRET (the Merchixo Meta app secret) in Vercel and redeploy. Until then ad spend comes from Windsor.</div>'); return; }
  metaPaint('<div style="font-weight:700">Meta ads' + (m.connected ? " connected" + (m.name ? " as " + esc(m.name) : "") : " (direct, replaces Windsor Meta)") + "</div>" +
    '<div class="note" style="margin:2px 0 8px">' + (m.connected ? (m.expired ? "Your Meta login expired. Reconnect to keep spend updating. " : "Spend and campaigns are read straight from Meta (" + m.accounts + " ad accounts visible, read-only). Windsor is only used if Meta fails. ") : "Sign in with Facebook once. We only read spend and results and never change your ads. ") + esc(msg) + "</div>" +
    '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" data-meta="go" type="button">' + (m.connected ? "Reconnect Meta" : "Connect Meta Ads") + "</button>" + (m.connected ? '<button class="btn" data-meta="off" type="button">Disconnect</button>' : "") + "</div>");
}
document.addEventListener("click", async function (ev) {
  const b = ev.target.closest && ev.target.closest("[data-meta]"); if (!b) return;
  const what = b.dataset.meta;
  if (what === "retry") { prMetaLoad(); return; }
  if (what === "off" && !confirm("Disconnect Meta? The saved Meta login is deleted and Windsor is used again.")) return;
  b.disabled = true;
  try {
    if (what === "go") { const r = await post({ action: "meta_start" }); location.href = r.url; return; }
    await post({ action: "meta_disconnect" }); prMetaLoad();
  } catch (e) { b.disabled = false; metaNote(e.message); }
});
setTimeout(prMetaLoad, 0); // at page start: it needs only the key, so it does not depend on the Setup unlock
// Direct Google Ads connection (our own Google Cloud OAuth client, read-only). Replaces the Windsor Google Ads connector when connected.
const googleBoxes = () => Array.prototype.slice.call(document.querySelectorAll(".googleconn"));
const googlePaint = (html) => googleBoxes().forEach((b) => { b.innerHTML = html; });
async function googleLoad() {
  if (!googleBoxes().length) return;
  let g;
  try { g = await Promise.race([post({ action: "google_status" }), new Promise((_, no) => setTimeout(() => no(new Error("no answer after 20 seconds")), 20000))]); }
  catch (e) { googlePaint('<div class="note">Could not check Google: ' + esc(e.message) + ' <button class="btn" data-google="retry" type="button">Try again</button></div>'); return; }
  const q = new URLSearchParams(location.search).get("google");
  const msg = q === "ok" ? "Google connected." : q === "denied" ? "Google sign-in was cancelled." : q === "failed" ? "Google sign-in did not work. Try again." : "";
  if (q) history.replaceState(null, "", location.pathname + location.hash);
  if (!g.enabled) { googlePaint('<div style="font-weight:700">Google Ads (direct)</div><div class="note">Not switched on yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (from the Google Cloud OAuth client) in Vercel and redeploy. Until then Google spend comes from Windsor.</div>'); return; }
  googlePaint('<div style="font-weight:700">Google Ads' + (g.connected ? " connected" + (g.email ? " as " + esc(g.email) : "") : " (direct, replaces Windsor Google Ads)") + "</div>" +
    '<div class="note" style="margin:2px 0 8px">' + (g.connected ? "Spend and campaigns are read straight from Google Ads (read-only, " + g.customers + " accounts open directly). Windsor is only used if Google fails. " : "Sign in with Google once. We only read spend and results and never change your ads. ") + esc(msg) + "</div>" +
    '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" data-google="go" type="button">' + (g.connected ? "Reconnect Google" : "Connect Google Ads") + "</button>" + (g.connected ? '<button class="btn" data-google="off" type="button">Disconnect</button>' : "") + "</div>");
}
document.addEventListener("click", async function (ev) {
  const b = ev.target.closest && ev.target.closest("[data-google]"); if (!b) return;
  const what = b.dataset.google;
  if (what === "retry") { googleLoad(); return; }
  if (what === "off" && !confirm("Disconnect Google Ads? The saved Google login is deleted and Windsor is used again.")) return;
  b.disabled = true;
  try {
    if (what === "go") { const r = await post({ action: "google_start" }); location.href = r.url; return; }
    await post({ action: "google_disconnect" }); googleLoad();
  } catch (e) { b.disabled = false; googleBoxes().forEach((x) => x.insertAdjacentHTML("beforeend", '<div class="note">' + esc(e.message) + "</div>")); }
});
setTimeout(googleLoad, 0);
async function prFetchAds(auto) {
  const date = $("#pfDate").value;
  if (!date) return log("Pick the order date.");
  const btn = $("#prFetchAds"), note = $("#prAdNote");
  btn.disabled = true; note.textContent = "Asking Windsor...";
  try {
    const r = await post({ action: "ad_spend", pin: setupPin, date: date, to: $("#pfTo").value });
    pf.adsDaily = r.daily || {};
    const missing = [];
    PR_ADS.forEach((a) => {
      const st = r.status[a[0]] || {};
      if (st.ok) $("#ad_" + a[0]).value = r.amounts[a[0]] ? r.amounts[a[0]] : "";
      else missing.push(a[1] + " (" + (st.note || "not found") + ")");
    });
    prAdsSave();
    note.textContent = missing.length ? "Filled from Windsor. Still to type in: " + missing.join("; ") + "." : "All accounts filled from Windsor.";
  } catch (e) {
    if (e.message === "Wrong PIN") setupLock("The PIN was not accepted. Enter it again.");
    else note.textContent = "Could not fetch ad spend: " + e.message;
  } finally { btn.disabled = false; }
}
function renderProfit() {
  const d = pf.data; if (!d) return;
  if (!$("#prStyle")) { const s = document.createElement("style"); s.id = "prStyle"; s.textContent = PR_CSS; document.head.appendChild(s); }
  $("#prBody").innerHTML = '<div class="pr">' + prHtml(d, smallMQ()) + "</div>";
  $("#prPdf").disabled = false;
  $("#pfMeta").textContent = "Built " + new Date(d.generatedAt).toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" }) + (d.cache ? " · " + d.cache.fetched + " parcels checked with TCS, " + d.cache.reused + " reused" : "");
  log((d.warnings || []).join("  ·  "));
}
async function runProfit(refresh) {
  if (pf.loading) return;
  const date = $("#pfDate").value;
  if (!date) return log("Pick the order date.");
  pf.loading = true; $("#prRun").disabled = true; $("#pfRefresh").disabled = true; $("#prPdf").disabled = true; log("");
  $("#prBody").innerHTML = '<p class="note">Getting ad spend from Windsor, then reading both stores and checking every parcel with TCS... this can take up to a minute.</p>';
  try {
    await prFetchAds(true);
    // A range over 10 days is first read in blocks of 10 days (each saved, nothing can time out), then the report is built from the saved data.
    const pfDate = date, pfTo = $("#pfTo").value || date, pfSpan = Math.round((Date.parse(pfTo) - Date.parse(pfDate)) / 86400000) + 1;
    if (pfSpan > 10) {
      const add = (d, n) => new Date(Date.parse(d + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);
      for (let a = pfDate, blk = 1; a <= pfTo; a = add(a, 10), blk++) {
        const b = add(a, 9) > pfTo ? pfTo : add(a, 9);
        for (let tryN = 0; tryN < 4; tryN++) {
          $("#prBody").innerHTML = '<p class="note">Reading orders and parcels: ' + esc(a) + " to " + esc(b) + " (block " + blk + " of " + Math.ceil(pfSpan / 10) + (tryN ? ", checking the rest" : "") + ")… the first time takes a while, later reports are quick.</p>";
          const w = await post({ action: "daily_warm", date: a, to: b, refresh: !!refresh && tryN === 0 });
          if (!w.pending) break;
        }
      }
      $("#prBody").innerHTML = '<p class="note">Building the report…</p>';
    }
    pf.data = await post({ action: "profit_report", pin: setupPin, date: date, to: $("#pfTo").value, usdRate: Number($("#pfRate").value) || 276, ads: prAdsRead(), adsDaily: pf.adsDaily || {}, refresh: pfSpan > 10 ? false : !!refresh });
    renderProfit();
  } catch (e) {
    pf.data = null;
    if (e.message === "Wrong PIN") setupLock("The PIN was not accepted. Enter it again.");
    else { $("#prBody").innerHTML = '<p class="note">Could not build the report: ' + esc(e.message) + "</p>"; log(e.message); }
  } finally { pf.loading = false; $("#prRun").disabled = false; $("#pfRefresh").disabled = false; }
}
function prPdf() {
  const d = pf.data; if (!d) return;
  const w = window.open("", "_blank"); if (!w) return log("Allow pop-ups to open the print view.");
  w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>' + esc(prFile(d.date, d.dateTo)) + "</title><style>@page{size:A4;margin:11mm}body{margin:0;background:#fff}" + PR_CSS + ".pr{padding:0;border:0;border-radius:0}</style></head><body><div class=\"pr\">" + prHtml(d) + "</div></body></html>");
  w.document.close(); setTimeout(() => { w.focus(); w.print(); }, 400);
}

/* ---------- stock tracker (Setup > Stock) ---------- */
const ST_GROUPS = [["resin", "Shilajit resin"], ["gummies", "Gummies"], ["honey", "Honey Shilajit"], ["drops", "Drops 30ml"], ["shared", "Every parcel"]];
const ST_TYPES = {
  dispatch: { label: "Dispatch", hint: "Orders packed and sent out. Every part in each pack is deducted, plus one flyer per parcel.", by: "product", sign: -1 },
  "return": { label: "Return", hint: "Returned parcels that are fine to resell. Their parts go back into stock.", by: "product", sign: 1 },
  receive: { label: "Receive", hint: "New stock arrived from a supplier or printer. Enter how many came in.", by: "component", sign: 1 },
  count: { label: "Stock count", hint: "Enter what you physically counted. Only items you fill in change; blanks stay as they are.", by: "component", sign: 0 },
  writeoff: { label: "Write-off", hint: "Damaged, used for samples, or lost.", by: "component", sign: -1 }
};
const ST_CH = ["Chitral House", "Chitral Herbs", "WhatsApp", "Wholesale", "Other"];
const ST_FLYER = "resin-flyer";
const ST_AU = { g: { mult: 1000, label: "kg" }, ml: { mult: 1000, label: "L" } };
const ST = { d: null, tab: "stock", arm: null, busy: false, form: { type: "dispatch", day: "", channel: "Chitral House", note: "", parcels: "", lines: {} } };
const stR1 = (n) => Math.round(n * 10) / 10;
const stFmt = (n) => Number(n || 0).toLocaleString("en-PK", { maximumFractionDigits: 1 });
const stUnit = (c) => (c && c.unit === "g" ? " g" : c && c.unit === "ml" ? " ml" : "");
const stAu = (c) => ST_AU[c.unit] || { mult: 1, label: "pcs" };
function stStock() {
  const d = ST.d, q = Object.assign({}, d.base.qty || {});
  d.moves.forEach((m) => { if (m.at > (d.base.at || "")) Object.keys(m.delta || {}).forEach((c) => { q[c] = stR1((q[c] || 0) + m.delta[c]); }); });
  return q;
}
function stComps() { const go = {}; ST_GROUPS.forEach((g, i) => { go[g[0]] = i; }); return Object.values(ST.d.comps).sort((a, b) => ((go[a.group] == null ? 9 : go[a.group]) - (go[b.group] == null ? 9 : go[b.group])) || ((a.order || 0) - (b.order || 0))); }
function stProds() { return Object.values(ST.d.prods).sort((a, b) => (a.order || 0) - (b.order || 0)); }
function stStatus(c, q) { const v = q[c.id] || 0; if (v <= 0) return "out"; if (c.reorder > 0 && v < c.reorder) return "low"; return "ok"; }
function stQtyText(c, v) { if (c.unit === "g") return stFmt(v) + " g <small>" + (v / 1000).toFixed(2) + " kg</small>"; if (c.unit === "ml") return stFmt(v) + " ml <small>" + (v / 1000).toFixed(2) + " L</small>"; return stFmt(v); }
function stCan(p, q) { let best = Infinity, lim = null; Object.keys(p.bom || {}).forEach((c) => { const n = Math.floor(Math.max(0, q[c] || 0) / p.bom[c]); if (n < best) { best = n; lim = c; } }); return { n: best === Infinity ? 0 : best, lim: lim }; }
function stToast(t) { const el = $("#stToast"); el.textContent = t; el.classList.add("show"); clearTimeout(stToast.t); stToast.t = setTimeout(() => el.classList.remove("show"), 2600); }
async function stCall(body) {
  ST.busy = true;
  try { const r = await post(body); ST.d = r; return r; }
  finally { ST.busy = false; }
}
async function stLoad() {
  $("#stView").innerHTML = '<p class="note">Loading stock...</p>';
  try { await stCall({ action: "stock_get" }); stRender(); }
  catch (e) { $("#stView").innerHTML = '<p class="note">Could not load stock: ' + esc(e.message) + "</p>"; }
}
function stRender() {
  if (!ST.d) return;
  document.querySelectorAll("#stTabs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.st === ST.tab)));
  const q = stStock(), cs = stComps();
  let out = 0, low = 0; cs.forEach((c) => { const s = stStatus(c, q); if (s === "out") out++; else if (s === "low") low++; });
  const bulk = ST.d.comps["resin-bulk"];
  let h = "";
  if (out) h += '<span class="stchip out"><b>' + out + "</b> out of stock</span>";
  if (low) h += '<span class="stchip low"><b>' + low + "</b> running low</span>";
  if (!out && !low) h += '<span class="stchip ok">All parts in stock</span>';
  if (bulk) h += '<span class="stchip">Resin <b>' + ((q["resin-bulk"] || 0) / 1000).toFixed(2) + " kg</b></span>";
  $("#stAlerts").innerHTML = h;
  ({ stock: stVStock, pack: stVPack, record: stVRecord, history: stVHistory, tidy: stVTidy }[ST.tab] || stVStock)($("#stView"));
}
function stVStock(v) {
  const q = stStock(), cs = stComps();
  const lows = cs.map((c) => ({ c: c, s: stStatus(c, q) })).filter((x) => x.s !== "ok");
  let h = "";
  if (lows.length) h += '<div class="stalert" role="alert"><b>' + lows.length + (lows.length === 1 ? " item needs" : " items need") + " restocking</b><ul>" + lows.map((x) => "<li><span>" + esc(x.c.name) + '</span><span class="stnum">' + stQtyText(x.c, q[x.c.id] || 0) + ' <em class="' + x.s + '">' + (x.s === "out" ? "out of stock" : "below " + stFmt(x.c.reorder / stAu(x.c).mult) + " " + stAu(x.c).label) + "</em></span></li>").join("") + "</ul></div>";
  else h += '<p class="note">Everything is above its alert level. Set an <b>Alert below</b> value next to any item to be warned when it runs low.</p>';
  ST_GROUPS.forEach((g) => {
    const rows = cs.filter((c) => c.group === g[0]); if (!rows.length) return;
    h += '<h3 class="sth">' + g[1] + '</h3><div class="sheet stlist">';
    rows.forEach((c) => {
      const s = stStatus(c, q), a = stAu(c), shown = c.reorder > 0 ? Math.round(c.reorder / a.mult * 1000) / 1000 : "";
      h += '<div class="strow"><div class="stname">' + esc(c.name) + (c.note ? '<div class="note" style="margin:0">' + esc(c.note) + "</div>" : "") + '</div><div class="stnum">' + stQtyText(c, q[c.id] || 0) + "</div>" +
        '<label class="stalf">Alert below <span><input type="number" min="0" step="any" inputmode="decimal" data-reorder="' + esc(c.id) + '" data-mult="' + a.mult + '" value="' + shown + '" placeholder="off" aria-label="Alert below for ' + esc(c.name) + '"> ' + a.label + "</span></label>" +
        '<span class="stpill ' + s + '">' + (s === "ok" ? "OK" : s === "low" ? "Low" : "Out") + "</span></div>";
    });
    h += "</div>";
  });
  v.innerHTML = h;
}
function stVPack(v) {
  const q = stStock();
  let h = '<p class="note">How many of each product you can pack right now with the parts on hand. The part that runs out first is shown in red.</p><div class="sheet stlist">';
  stProds().forEach((p) => {
    const r = stCan(p, q), lc = ST.d.comps[r.lim];
    h += '<details class="strow stdet"><summary><div class="stname">' + esc(p.name) + '<div class="note" style="margin:0">' + (r.n ? "limited by " : "blocked by ") + esc(lc ? lc.name : r.lim || "") + '</div></div><div class="stnum">' + stFmt(r.n) + " <small>packs</small></div></summary><ul class=\"stbom\">";
    Object.keys(p.bom || {}).forEach((c) => { const cc = ST.d.comps[c]; h += '<li class="' + (c === r.lim ? "lim" : "") + '"><span>' + esc(cc ? cc.name : c) + "</span><span>" + stFmt(p.bom[c]) + stUnit(cc) + " each &middot; " + stFmt(q[c] || 0) + stUnit(cc) + " on hand</span></li>"; });
    h += "</ul></details>";
  });
  v.innerHTML = h + "</div>";
}
function stVRecord(v) {
  const f = ST.form, t = ST_TYPES[f.type]; if (!f.day) f.day = pfToday();
  let h = '<div class="seg" role="group" aria-label="Entry type">' + Object.keys(ST_TYPES).map((k) => '<button data-sttype="' + k + '" aria-pressed="' + (k === f.type) + '">' + ST_TYPES[k].label + "</button>").join("") + '</div><p class="note">' + t.hint + "</p>";
  h += '<div class="toolbar" style="align-items:flex-end"><label class="adf">Date <input type="date" id="stDay" value="' + esc(f.day) + '"></label>';
  if (f.type === "dispatch") h += '<label class="adf">Parcels sent (1 flyer each) <input type="number" min="0" inputmode="numeric" id="stParc" value="' + esc(f.parcels) + '" placeholder="number of parcels"></label>';
  if (t.by === "product") h += '<label class="adf">Store / channel <select id="stCh">' + ST_CH.map((c) => "<option" + (c === f.channel ? " selected" : "") + ">" + c + "</option>").join("") + "</select></label>";
  h += '<label class="adf">Note (optional) <input id="stNote" value="' + esc(f.note) + '" placeholder="' + (t.by === "product" ? "e.g. TCS batch 12 Oct" : "e.g. supplier, invoice no.") + '"></label></div>';
  const q = stStock();
  if (t.by === "product") {
    h += '<div class="sheet stlist">' + stProds().map((p) => '<div class="strow stin"><div class="stname">' + esc(p.name) + '</div><input class="stq" type="number" min="0" inputmode="numeric" data-line="' + esc(p.id) + '" value="' + esc(f.lines[p.id] == null ? "" : f.lines[p.id]) + '" placeholder="0"></div>').join("") + "</div>";
  } else {
    ST_GROUPS.forEach((g) => {
      const rows = stComps().filter((c) => c.group === g[0]); if (!rows.length) return;
      h += '<h3 class="sth">' + g[1] + '</h3><div class="sheet stlist">' + rows.map((c) => '<div class="strow stin"><div class="stname">' + esc(c.name) + '<div class="note" style="margin:0">now ' + stFmt(q[c.id] || 0) + stUnit(c) + '</div></div><input class="stq" type="number" min="0" inputmode="numeric" data-line="' + esc(c.id) + '" value="' + esc(f.lines[c.id] == null ? "" : f.lines[c.id]) + '" placeholder="' + (f.type === "count" ? "counted" : c.unit === "g" ? "grams" : c.unit === "ml" ? "ml" : "0") + '"></div>').join("") + "</div>";
    });
  }
  h += '<h3 class="sth">What will change</h3><div id="stPrev"></div><div class="toolbar"><button class="btn primary" data-stact="save">Save entry</button><button class="btn" data-stact="clear">Clear</button></div>';
  v.innerHTML = h; stPreview();
}
function stDelta() {
  const f = ST.form, t = ST_TYPES[f.type], q = stStock(), delta = {}, items = {};
  Object.keys(f.lines).forEach((id) => {
    const raw = f.lines[id]; if (raw === "" || raw == null) return;
    const n = Math.round(Number(raw)); if (!isFinite(n) || n < 0) return;
    if (t.by === "product") { if (!n) return; items[id] = n; const bom = (ST.d.prods[id] || {}).bom || {}; Object.keys(bom).forEach((c) => { delta[c] = (delta[c] || 0) + t.sign * bom[c] * n; }); }
    else if (f.type === "count") { const dd = n - (q[id] || 0); if (dd) delta[id] = dd; }
    else if (n) delta[id] = t.sign * n;
  });
  let parcels = 0;
  if (f.type === "dispatch") { parcels = Math.max(0, Math.round(Number(f.parcels) || 0)); if (parcels) delta[ST_FLYER] = (delta[ST_FLYER] || 0) - parcels; }
  Object.keys(delta).forEach((k) => { delta[k] = stR1(delta[k]); if (!delta[k]) delete delta[k]; });
  return { delta: delta, items: items, parcels: parcels };
}
function stPreview() {
  const el = $("#stPrev"); if (!el) return;
  const r = stDelta(), q = stStock(), ks = stComps().filter((c) => r.delta[c.id]);
  if (!ks.length) { el.innerHTML = '<p class="note">Enter quantities above to see the effect on stock.</p>'; return; }
  let h = "";
  if (ST.form.type === "dispatch" && Object.keys(r.items).length && !r.parcels) h += '<p class="note"><b>Parcels is empty.</b> Enter how many parcels went out so flyers are deducted too.</p>';
  h += '<div class="sheet stlist">' + ks.map((c) => { const d = r.delta[c.id], after = stR1((q[c.id] || 0) + d), u = stUnit(c); return '<div class="strow stin"><div class="stname">' + esc(c.name) + '</div><div class="stnum">' + (d > 0 ? "+" : "") + stFmt(d) + u + ' &rarr; <span class="' + (after < 0 ? "stneg" : "") + '">' + stFmt(after) + u + "</span></div></div>"; }).join("") + "</div>";
  if (ks.some((c) => (q[c.id] || 0) + r.delta[c.id] < 0)) h += '<p class="note"><b>Some parts would go below zero.</b> You can still save; run a stock count when you can.</p>';
  el.innerHTML = h;
}
function stVHistory(v) {
  const hist = ST.d.moves.slice().sort((a, b) => b.at.localeCompare(a.at)).slice(0, 150);
  if (!hist.length) { v.innerHTML = '<p class="note">No entries yet. Dispatches, deliveries, counts and write-offs appear here.</p>'; return; }
  let h = '<div class="sheet stlist">';
  hist.forEach((m) => {
    const t = ST_TYPES[m.type] || { label: m.type };
    const lines = Object.keys(m.items || {}).length ? Object.keys(m.items).map((p) => esc((ST.d.prods[p] || {}).name || p) + " x " + stFmt(m.items[p])).join(" &middot; ") + (m.parcels ? " &middot; " + stFmt(m.parcels) + " parcels" : "")
      : Object.keys(m.delta || {}).map((c) => esc((ST.d.comps[c] || {}).name || c) + " " + (m.delta[c] > 0 ? "+" : "") + stFmt(m.delta[c]) + stUnit(ST.d.comps[c])).join(" &middot; ");
    const who = m.by === "app" ? "this app" : m.by === "auto" ? "auto" : m.by ? "artifact" : "auto (earlier)";
    const open = m.at > (ST.d.base.at || "");
    h += '<div class="strow stin"><div class="stname"><span class="sttag">' + esc(t.label) + '</span><span class="note">' + esc(m.day) + (m.channel ? " &middot; " + esc(m.channel) : "") + " &middot; " + who + '</span><div>' + lines + "</div>" + (m.note ? '<div class="note" style="margin:0">' + esc(m.note) + "</div>" : "") + "</div><div>" +
      (open ? (ST.arm === m.id ? '<button class="btn" style="border-color:var(--rust);color:var(--rust)" data-stact="del" data-id="' + esc(m.id) + '">Confirm undo</button>' : '<button class="btn" data-stact="arm" data-id="' + esc(m.id) + '">Undo</button>') : "") + "</div></div>";
  });
  v.innerHTML = h + '</div><p class="note">Showing the latest ' + hist.length + " entries.</p>";
}
function stVTidy(v) {
  const n = ST.d.moves.filter((m) => m.at > (ST.d.base.at || "")).length, a = ST.d.auto || {}, log = (ST.d.autoLog || []).slice().reverse().slice(0, 7);
  let h = '<h3 class="sth">Automatic deduction</h3><p class="note">Every night at 11:50 PM the app deducts parcels booked on TCS (from ' + esc(a.startDate || "not set") + ') and adds back parcels TCS marks returned or cancelled (from ' + esc(a.returnsFrom || "not set") + '). Flyers are never added back, and neither are 10g boxes of parcels that travelled. Each parcel is counted once.</p>' +
    '<div class="toolbar"><button class="btn primary" data-stact="auto">Run now</button><span class="stats" id="stAutoMsg"></span></div>';
  if (log.length) h += '<div class="sheet stlist">' + log.map((l) => '<div class="strow stin"><div class="stname">' + esc(new Date(l.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })) + '<div class="note" style="margin:0">' + l.deducted + " parcels deducted, " + l.returned + " returned/cancelled added back" + (l.unmapped ? ", " + l.unmapped + " could not be matched to a product" + (l.unmappedList && l.unmappedList.length ? " (" + l.unmappedList.map((u) => esc(u.order + ": " + u.title)).join("; ") + ")" : "") : "") + (l.notFound ? ", " + l.notFound + " returns with no order found" + (l.notFoundList && l.notFoundList.length ? " (" + l.notFoundList.map((u) => esc("CN " + u.cn + " order " + u.order)).join("; ") + ")" : "") : "") + (l.warnings && l.warnings.length ? " | " + esc(l.warnings.join("; ")) : "") + "</div></div></div>").join("") + "</div>";
  h += '<h3 class="sth">Tidy up totals</h3><p class="note">' + n + " entries since the last tidy-up. Tidying saves today's totals as the new starting point. History is kept, but entries before the tidy-up can no longer be undone.</p><div class=\"toolbar\">" +
    (ST.arm === "roll" ? '<button class="btn" style="border-color:var(--rust);color:var(--rust)" data-stact="roll">Confirm tidy-up</button><button class="btn" data-stact="disarm">Cancel</button>' : '<button class="btn" data-stact="armroll"' + (n ? "" : " disabled") + ">Tidy up totals</button>") + "</div>";
  v.innerHTML = h;
}
function pfToday() { return new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10); }
function stInit() {
  if (ST.ready) return; ST.ready = true;
  $("#stTabs").onclick = (e) => { const b = e.target.closest("button[data-st]"); if (!b || !ST.d) return; ST.tab = b.dataset.st; ST.arm = null; stRender(); };
  const v = $("#stView");
  v.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-sttype]");
    if (t) { ST.form.type = t.dataset.sttype; ST.form.lines = {}; stRender(); return; }
    const b = e.target.closest("[data-stact]"); if (!b) return; const a = b.dataset.stact;
    try {
      if (a === "clear") { ST.form.lines = {}; ST.form.note = ""; ST.form.parcels = ""; stRender(); }
      else if (a === "arm") { ST.arm = b.dataset.id; stRender(); }
      else if (a === "disarm") { ST.arm = null; stRender(); }
      else if (a === "armroll") { ST.arm = "roll"; stRender(); }
      else if (a === "del") { b.disabled = true; await stCall({ action: "stock_undo", id: b.dataset.id }); ST.arm = null; stToast("Entry undone"); stRender(); }
      else if (a === "auto") { b.disabled = true; const r = await stCall({ action: "stock_auto" }); const d = r.run.deducted.reduce((t, x) => t + x.parcels, 0), rt = r.run.returned.reduce((t, x) => t + x.parcels, 0); stRender(); stToast("Auto run: " + d + " parcels deducted, " + rt + " added back" + (r.run.unmapped.length ? ", " + r.run.unmapped.length + " unmatched" : "")); }
      else if (a === "roll") { b.disabled = true; await stCall({ action: "stock_roll" }); ST.arm = null; stToast("Totals saved"); stRender(); }
      else if (a === "save") {
        const f = ST.form, r = stDelta();
        if (!Object.keys(r.delta).length) return stToast("Nothing to save. Enter at least one quantity.");
        b.disabled = true;
        await stCall({ action: "stock_move", move: { type: f.type, day: f.day, channel: ST_TYPES[f.type].by === "product" ? f.channel : "", note: f.note, items: r.items, parcels: r.parcels, delta: r.delta } });
        f.lines = {}; f.note = ""; f.parcels = ""; stToast(ST_TYPES[f.type].label + " saved"); stRender();
      }
    } catch (err) { stToast("Could not save: " + err.message); stRender(); }
  });
  v.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.line) { ST.form.lines[t.dataset.line] = t.value; stPreview(); }
    else if (t.id === "stParc") { ST.form.parcels = t.value; stPreview(); }
    else if (t.id === "stDay") ST.form.day = t.value;
    else if (t.id === "stNote") ST.form.note = t.value;
    else if (t.id === "stCh") ST.form.channel = t.value;
  });
  v.addEventListener("change", async (e) => {
    const t = e.target; if (!t.dataset.reorder) return;
    const raw = t.value.trim(), x = Number(raw);
    if (raw !== "" && !(isFinite(x) && x >= 0)) return stToast("Enter a number, or leave it empty to turn the alert off.");
    const c = ST.d.comps[t.dataset.reorder];
    try { await stCall({ action: "stock_alert", id: t.dataset.reorder, reorder: raw === "" ? 0 : Math.round(x * Number(t.dataset.mult || 1)) }); stToast(raw === "" ? "Alert off for " + c.name : "Alert set: " + c.name + " below " + stFmt(x) + " " + stAu(c).label); stRender(); }
    catch (err) { stToast("Could not save the alert: " + err.message); }
  });
  stLoad();
}
/* ---------- tabs ---------- */

/* ---------- Sales report tab ---------- */
let sal = { data: null, loading: false };
$("#salDate").value = yesterdayPK(); $("#salTo").value = yesterdayPK();
$("#salDate").onchange = () => { if ($("#salTo").value < $("#salDate").value) $("#salTo").value = $("#salDate").value; };
function ensureSales() { if (!sal.data && !sal.loading) runSales(); }
async function runSales() {
  if (sal.loading) return;
  const date = $("#salDate").value, to = $("#salTo").value || date; if (!date) return log("Pick a date."); if (to < date) return log("The end date is before the start date.");
  sal.loading = true; $("#salRun").disabled = true; $("#salPdf").disabled = true; log("");
  $("#salBody").innerHTML = '<p class="note">Reading orders, Chitral Herbs orders and ad spend… this can take up to a minute.</p>';
  try { sal.data = await post({ action: "sales_report", date, to }); renderSales(); if (sal.data.warnings.length) log(sal.data.warnings.join("  ·  ")); }
  catch (e) { sal.data = null; $("#salBody").innerHTML = '<p class="note">Could not load the report: ' + esc(e.message) + "</p>"; log(e.message); }
  finally { sal.loading = false; $("#salRun").disabled = false; }
}
$("#salRun").onclick = () => runSales();
$("#salYest").onclick = () => { $("#salDate").value = yesterdayPK(); $("#salTo").value = yesterdayPK(); runSales(); };
$("#sal7").onclick = () => { const y = yesterdayPK(); $("#salTo").value = y; $("#salDate").value = new Date(Date.parse(y + "T00:00:00Z") - 6 * 86400000).toISOString().slice(0, 10); runSales(); };
$("#salDate").onkeydown = (e) => { if (e.key === "Enter") runSales(); };
const xr = (v) => v == null ? "–" : v + "x";
const spct = (v) => v == null ? "–" : Number(v).toFixed(2) + "%";
function stbl(head, rows, cls) {
  return '<table class="' + (cls || "") + '"><tr>' + head.map(h => "<th" + (h[1] ? ' class="n"' : "") + ">" + esc(h[0]) + "</th>").join("") + "</tr>" + rows.join("") + "</table>";
}
const srow = (cells, sum) => "<tr" + (sum ? ' class="sum"' : "") + ">" + cells.map((c, i) => "<td" + (c[1] ? ' class="n"' : "") + ">" + c[0] + "</td>").join("") + "</tr>";
function salesSections(d) {
  const k = d.kpi, m = d.mix;
  const kp = [
    ["Total sales", rs(k.totalSales), k.change == null ? "" : (k.change >= 0 ? "+" : "") + k.change + (d.days > 1 ? "% vs previous " + d.days + " days" : "% vs previous day")],
    ["Orders", String(k.orders), k.prevOrders == null ? "" : (d.days > 1 ? "Previous period " : "Previous day ") + k.prevOrders],
    ["Average order", rs(k.aov), ""],
    ["Sessions", k.sessions == null ? "–" : String(k.sessions), k.conversion == null ? "Not available from Shopify" : "Web conversion " + spct(k.conversion)],
    ["Paid share", spct(k.paidShare), rs(k.paidSales)],
    ["Blended ROAS", xr(d.ads.blended), d.ads.knownSpend ? "Ad spend " + rs(d.ads.knownSpend) : "Ad spend not loaded"],
  ];
  const mix = "WhatsApp: " + m.whatsapp.orders + " orders, " + rs(m.whatsapp.sales) + " (" + spct(m.whatsapp.share) + ") · WhatsApp Marketing links: " + m.wm.orders + " orders, " + rs(m.wm.sales) + " (" + spct(m.wm.share) + ") · Chitral Herbs: " + m.herbs.orders + " orders, " + rs(m.herbs.sales) + " (" + spct(m.herbs.share) + ")";
  const tot = (a, f) => a.reduce((x, y) => x + (f(y) || 0), 0);
  const hasF = !!d.funnel;
  const ch = stbl([["Channel"], ["Type"], ["Orders", 1], ["Total sales", 1], ["Share", 1], ["AOV", 1]].concat(hasF ? [["Sessions", 1], ["Conv. rate", 1]] : []),
    d.channels.map(r => srow([[esc(r.channel)], [esc(r.type)], [r.orders, 1], [rs(r.sales), 1], [spct(r.share), 1], [rs(r.aov), 1]].concat(hasF ? [[r.sessions == null ? "–" : r.sessions, 1], [r.conv == null || r.conv > 100 ? "–" : spct(r.conv), 1]] : []))).concat(srow([["Total"], [""], [tot(d.channels, r => r.orders), 1], [rs(tot(d.channels, r => r.sales)), 1], ["100%", 1], [rs(k.aov), 1]].concat(hasF ? [[k.sessions == null ? "–" : k.sessions, 1], [k.conversion == null ? "–" : spct(k.conversion), 1]] : []), 1)));
  const pl = stbl([["Platform"], ["Orders", 1], ["Total sales", 1], ["Share", 1]], d.platforms.map(r => srow([[esc(r.platform)], [r.orders, 1], [rs(r.sales), 1], [spct(r.share), 1]])));
  const hasC = !!d.camps;
  const ad = stbl([["Platform"], ["Spend", 1], ["Platform purchases", 1], ["Platform value", 1], ["Platform ROAS", 1], ["Shopify orders", 1], ["Credited sales", 1], ["Shopify ROAS", 1]],
    d.ads.rows.map(r => srow([[esc(r.label)], [r.spend == null ? "–" : rs(r.spend), 1], [r.pPurchases == null ? "–" : r.pPurchases, 1], [r.pValue == null ? "–" : rs(r.pValue), 1], [xr(r.pRoas), 1], [r.orders, 1], [rs(r.sales), 1], [xr(r.roas), 1]])).concat(srow([["Blended (all sales ÷ known spend)"], [d.ads.knownSpend ? rs(d.ads.knownSpend) : "–", 1], [""], [""], [""], [k.orders, 1], [rs(k.totalSales), 1], [xr(d.ads.blended), 1]], 1)));
  const camp = hasC && d.camps.length ? stbl([["Platform / account"], ["Campaign"], ["Spend", 1], ["Purchases", 1], ["Value", 1], ["ROAS", 1]],
    d.camps.map(r => srow([[esc(r.platform)], [esc(r.campaign)], [rs(r.spend), 1], [r.purchases, 1], [rs(r.value), 1], [xr(r.roas), 1]])).concat(srow([["Total"], [""], [rs(tot(d.camps, r => r.spend)), 1], [+tot(d.camps, r => r.purchases).toFixed(2), 1], [rs(tot(d.camps, r => r.value)), 1], [xr(tot(d.camps, r => r.spend) ? +(tot(d.camps, r => r.value) / tot(d.camps, r => r.spend)).toFixed(2) : null), 1]], 1))) : '<p class="note">' + (hasC ? "No campaign spent anything on this date." : "Campaign details are not available (check the Windsor key).") + "</p>";
  const fun = d.funnel ? stbl([["Channel"], ["Type"], ["Sessions", 1], ["Visitors", 1], ["Add to cart", 1], ["Reached checkout", 1], ["Completed", 1], ["Conv. rate", 1]],
    d.funnel.rows.map(r => srow([[esc(r.channel)], [esc(r.type)], [r.sessions, 1], [r.visitors, 1], [r.atc, 1], [r.checkout, 1], [r.completed, 1], [r.sessions ? spct(r.completed / r.sessions * 100) : "–", 1]])).concat(srow([["Total"], [""], [tot(d.funnel.rows, r => r.sessions), 1], [tot(d.funnel.rows, r => r.visitors), 1], [tot(d.funnel.rows, r => r.atc), 1], [tot(d.funnel.rows, r => r.checkout), 1], [tot(d.funnel.rows, r => r.completed), 1], [""]], 1))) :
    '<p class="note">The sessions funnel needs Shopify Analytics access, which this app does not have yet. Shopify said: ' + esc(d.funnelError || "no answer") + '. To turn it on: Shopify Dev Dashboard → your app → Versions → add the <b>read_reports</b> access scope, release the version, then approve the update in the store. Then press Show report again.</p>';
  const wa = d.whatsapp.length ? stbl([["Order"], ["Source"], ["Payment"], ["Credited to"], ["Total", 1]], d.whatsapp.map(r => srow([[esc(r.order)], [esc(r.source)], [esc(r.payment)], [esc(r.credited || "not credited")], [rs(r.total), 1]]))) : '<p class="note">No WhatsApp orders recorded.</p>';
  const wm = d.wm.length ? stbl([["Order"], ["Matched by"], ["Was filed as"], ["Code"], ["Discount", 1], ["Total", 1]], d.wm.map(r => srow([[esc(r.order)], [esc(r.by)], [esc(r.was)], [esc(r.code)], [rs(r.discount), 1], [rs(r.total), 1]]))) : '<p class="note">No WhatsApp Marketing link orders recorded.</p>';
  const hb = d.herbs.length ? stbl([["Order"], ["Source"], ["Products"], ["Payment"], ["Total", 1]], d.herbs.map(r => srow([[esc(r.order)], [esc(r.source)], [esc(r.items)], [esc(r.payment)], [rs(r.total), 1]]))) : '<p class="note">No Chitral Herbs orders for this date.</p>';
  const pr = stbl([["Product"], ["Orders", 1], ["Units", 1], ["Gross sales", 1], ["Share", 1]], d.products.map(r => srow([[esc(r.product)], [r.orders, 1], [r.units, 1], [rs(r.gross), 1], [spct(r.share), 1]])).concat(srow([["Total"], [""], [tot(d.products, r => r.units), 1], [rs(tot(d.products, r => r.gross)), 1], ["100%", 1]], 1)));
  const od = stbl([["Order"], ["Channel"], ["Type"], ["UTM source"], ["UTM medium"], ["Total", 1]], d.orders.map(r => srow([[esc(r.order)], [esc(r.channel)], [esc(r.type)], [r.missingUtm ? '<span style="color:#D9730D">missing</span>' : esc(r.utmSource || "–")], [esc(r.utmMedium || "–")], [rs(r.total), 1]])).concat(srow([["Total"], [""], [""], [""], [""], [rs(k.totalSales), 1]], 1)));
  const pbc = stbl([["Channel"], ["Type"], ["Product"], ["Orders", 1], ["Units", 1], ["Gross sales", 1]], d.productsByChannel.map(r => srow([[esc(r.channel)], [esc(r.type)], [esc(r.product)], [r.orders, 1], [r.units, 1], [rs(r.gross), 1]])).concat(srow([["Total"], [""], [""], [""], [tot(d.productsByChannel, r => r.units), 1], [rs(tot(d.productsByChannel, r => r.gross)), 1]], 1)));
  const rv = stbl([["Channel"], ["Referrer"], ["Orders", 1], ["Total sales", 1]], d.referrerView.map(r => srow([[esc(r.source)], [esc(r.name)], [r.orders, 1], [rs(r.sales), 1]])));
  const uv = stbl([["UTM source"], ["UTM medium"], ["Orders", 1], ["Total sales", 1]], d.utmView.map(r => srow([[esc(r.source)], [esc(r.medium)], [r.orders, 1], [rs(r.sales), 1]])));
  // Rebooked return parcels: shown on their own, never counted in the sales above.
  const rb = d.rebooked || { count: 0, total: 0, house: { orders: 0, total: 0 }, herbs: { orders: 0, total: 0 }, cod: { orders: 0, total: 0 }, prepaid: { orders: 0, total: 0 }, rows: [] };
  const rbLine = "Rebooked return parcels (not counted in sales): " + rb.count + (rb.count === 1 ? " order, " : " orders, ") + rs(rb.total);
  const rbSummary = rb.count ? "<p class=\"note\"><b>" + rb.count + (rb.count === 1 ? " rebooked order" : " rebooked orders") + " · " + rs(rb.total) + "</b> — Chitral House " + rb.house.orders + " (" + rs(rb.house.total) + "), Chitral Herbs " + rb.herbs.orders + " (" + rs(rb.herbs.total) + ") · COD " + rb.cod.orders + " (" + rs(rb.cod.total) + "), Prepaid " + rb.prepaid.orders + " (" + rs(rb.prepaid.total) + ")</p>" : "";
  const rbT = rb.count ? stbl([["New order"], ["Original order"], ["Store"], ["Products"], ["Payment"], ["Total", 1]],
    rb.rows.map(r => srow([[esc(r.order)], [esc(r.original)], [esc(r.store)], [esc(r.products)], [esc(r.payment)], [rs(r.total), 1]])).concat(srow([["Total (" + rb.count + ")"], [""], [""], [""], [""], [rs(rb.total), 1]], 1)))
    : '<p class="note">No rebooked return parcels for this date</p>';
  const rbx = rbSummary + rbT + '<p class="note">These orders re-ship parcels that TCS returned; the original orders were already counted as sales on their own days.</p>';
  return { kp, mix, ch, pl, ad, camp, fun, wa, wm, hb, pr, pbc, rv, uv, od, rbLine, rbx };
}
/* ---------- Sales report: phone dashboard (built only on phones; the tables below stay) ---------- */
const SXC = ["#6BFF6B", "#22D3EE", "#8B5CF6", "#FFC93C", "#F2918A", "#60A5FA", "#9CA3AF"];
function sxK(n) { n = Number(n || 0); return n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e4 ? Math.round(n / 1e3) + "k" : n >= 1e3 ? (n / 1e3).toFixed(1) + "k" : String(Math.round(n)); }
function sxDate(iso, long) { return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: long ? "short" : undefined, day: "numeric", month: "short", timeZone: "UTC" }); }
function sxTime(d) {
  const rows = (d.orders || []).filter(o => o.at);
  const pk = (iso) => new Date(Date.parse(iso) + 5 * 3600e3).toISOString();
  if ((d.days || 1) <= 1) {
    const b = Array.from({ length: 12 }, (_, h) => ({ k: h * 2, v: 0, n: 0 }));
    rows.forEach(o => { const h = Math.floor(Number(pk(o.at).slice(11, 13)) / 2); if (b[h]) { b[h].v += o.total || 0; b[h].n++; } });
    return { mode: "hour", b };
  }
  const b = [];
  for (let t = Date.parse(d.date + "T00:00:00Z"), e = Date.parse((d.dateTo || d.date) + "T00:00:00Z"); t <= e; t += 86400000) b.push({ k: new Date(t).toISOString().slice(0, 10), v: 0, n: 0 });
  rows.forEach(o => { const k = pk(o.at).slice(0, 10); const x = b.find(y => y.k === k); if (x) { x.v += o.total || 0; x.n++; } });
  return { mode: "day", b };
}
function sxBars(t) {
  const W = chartW(), H = 176, L = 4, R = 4, T = 22, B = 28, n = t.b.length, pw = (W - L - R) / n, bw = Math.max(4, Math.min(24, pw * 0.58));
  const max = Math.max.apply(null, t.b.map(x => x.v).concat([1]));
  const top = t.b.map(x => x.v).filter(v => v > 0).sort((a, b) => b - a)[Math.min(2, t.b.filter(x => x.v > 0).length - 1)] || max;
  let g = '<defs><linearGradient id="sxg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7BFF7B"/><stop offset="1" stop-color="#7BFF7B" stop-opacity=".06"/></linearGradient><filter id="sxgl" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  const lab = (x) => t.mode === "hour" ? ((x.k % 12 || 12) + (x.k < 12 ? "am" : "pm")) : sxDate(x.k);
  t.b.forEach((x, i) => {
    const h = Math.max(x.v ? 6 : 2, (H - T - B) * x.v / max), bx = L + i * pw + (pw - bw) / 2, by = H - B - h, hot = x.v > 0 && x.v >= top;
    g += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + (bw / 2).toFixed(1) + '" fill="' + (x.v ? (hot ? "#7BFF7B" : "url(#sxg1)") : "rgba(255,255,255,.14)") + '"' + (hot ? ' filter="url(#sxgl)"' : "") + "><title>" + esc(lab(x) + ": " + rs(x.v) + " · " + x.n + (x.n === 1 ? " order" : " orders")) + "</title></rect>";
    if (t.mode === "day" && n <= 8 && x.v) g += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" text-anchor="middle" class="sxv">' + sxK(x.v) + "</text>";
    if (t.mode === "hour" ? i % 2 === 0 : true) g += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" class="sxl">' + esc(lab(x)) + "</text>";
  });
  return '<svg class="sxsvg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Sales over time">' + g + "</svg>";
}
function sxList(rows, cls) {
  const mx = Math.max.apply(null, rows.map(r => r.v).concat([1]));
  return '<div class="sxlist ' + (cls || "") + '">' + rows.map(r => '<div class="sxr"><div class="sxrt"><span>' + esc(r.a) + "</span><b>" + esc(r.b) + '</b></div><div class="sxbar"><i style="width:' + Math.max(3, 100 * r.v / mx).toFixed(1) + '%"></i></div><div class="sxrs">' + esc(r.c) + "</div></div>").join("") + "</div>";
}
function sxDonut(d) {
  const rows = (d.platforms || []).filter(r => r.sales > 0).sort((a, b) => b.sales - a.sales);
  const tot = rows.reduce((s, r) => s + r.sales, 0); if (!tot) return "";
  const R = 52, C = 2 * Math.PI * R; let off = 0;
  const arcs = rows.map((r, i) => { const len = C * r.sales / tot, draw = Math.max(0.5, len - (rows.length > 1 ? 3 : 0)); const el = '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="' + SXC[i % SXC.length] + '" stroke-width="16" stroke-linecap="butt" stroke-dasharray="' + draw.toFixed(2) + " " + (C - draw).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 70 70)"/>'; off += len; return el; }).join("");
  const svg = '<svg class="sxdn" viewBox="0 0 140 140" role="img" aria-label="Sales by platform"><circle cx="70" cy="70" r="' + R + '" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="16"/>' + arcs + '<text x="70" y="68" text-anchor="middle" class="sxdt">' + sxK(tot) + '</text><text x="70" y="86" text-anchor="middle" class="sxl">Rs total</text></svg>';
  const leg = '<div class="sxleg">' + rows.map((r, i) => '<div><i style="background:' + SXC[i % SXC.length] + '"></i><span>' + esc(r.platform) + "</span><b>" + spct(r.share) + "</b></div>").join("") + "</div>";
  return '<div class="sxdw">' + svg + leg + "</div>";
}
function sxShort2(l) { const w = String(l || "").split(/[\s:·–-]+/).filter(Boolean); const h = w.find(x => /^(House|Herbs)$/i.test(x)); return [(w[0] || "").slice(0, 9), h && /^(meta|facebook|tiktok|google)/i.test(w[0] || "") ? h : ""]; }
function sxShort(l) { const w = String(l || "").split(/[\s:·–-]+/).filter(Boolean); let t = w[0] || ""; const h = w.find(x => /^(House|Herbs)$/i.test(x)); if (h && /^(meta|facebook|tiktok|google)/i.test(t)) t += " " + h; return t.slice(0, 11); }
function sxAds(d) {
  const rows = ((d.ads && d.ads.rows) || []).filter(r => (r.sales || 0) > 0 || (r.spend || 0) > 0);
  if (!rows.length) return '<p class="sxn">' + esc((d.ads && d.ads.note) || "Ad spend is not loaded for this period.") + "</p>";
  const W = chartW(), H = 212, L = 10, R = 10, T = 30, B = 46, n = rows.length, pw = (W - L - R) / n, bw = Math.min(38, pw * 0.5), ph = H - T - B;
  const mx = Math.max.apply(null, rows.map(r => r.sales || 0).concat([1])), rmx = Math.max.apply(null, rows.map(r => r.roas || 0).concat([1]));
  let g = '<defs><linearGradient id="sxg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22D3EE"/><stop offset=".55" stop-color="#6D5BF0"/><stop offset="1" stop-color="#3B1FA3"/></linearGradient></defs>';
  const pts = [];
  rows.forEach((r, i) => {
    const h = Math.max(4, ph * (r.sales || 0) / mx), bx = L + i * pw + (pw - bw) / 2;
    g += '<rect x="' + bx.toFixed(1) + '" y="' + (T + ph - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="12" fill="url(#sxg2)"><title>' + esc(r.label + ": sales " + rs(r.sales) + ", spend " + rs(r.spend)) + "</title></rect>";
    pts.push([bx + bw / 2, T + ph - ph * 0.9 * (r.roas || 0) / rmx, r]);
    g += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (H - 24) + '" text-anchor="middle" class="sxl">' + sxShort2(r.label).map((t, k) => t ? '<tspan x="' + (bx + bw / 2).toFixed(1) + '" dy="' + (k ? 14 : 0) + '">' + esc(t) + "</tspan>" : "").join("") + "</text>";
  });
  if (pts.length > 1) g += '<polyline points="' + pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ") + '" fill="none" stroke="#FFC93C" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
  pts.forEach(p => { g += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4.5" fill="#101018" stroke="#fff" stroke-width="2"/><text x="' + p[0].toFixed(1) + '" y="' + (p[1] - 10).toFixed(1) + '" text-anchor="middle" class="sxy">' + xr(p[2].roas) + "</text>"; });
  const list = rows.map(r => '<div class="sxar"><span>' + esc(r.label) + '</span><span>' + (r.spend == null ? "–" : rs(r.spend)) + '</span><span>' + rs(r.sales) + '</span><b>' + xr(r.roas) + "</b></div>").join("");
  return '<svg class="sxsvg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Ad sales and ROAS by platform">' + g + '</svg><div class="sxkey"><span><i class="kv"></i>Shopify sales</span><span><i class="ky"></i>ROAS</span></div><div class="sxat"><div class="sxar sxah"><span>Platform</span><span>Spend</span><span>Sales</span><b>ROAS</b></div>' + list + "</div>";
}
function sxTiles(d) {
  const k = d.kpi, m = d.mix, tl = [
    ["Paid share", spct(k.paidShare), rs(k.paidSales) + " from ads", "g"],
    ["Blended ROAS", xr(d.ads.blended), d.ads.knownSpend ? "Spend " + rs(d.ads.knownSpend) : "Spend not loaded", "y"],
    ["WhatsApp", spct(m.whatsapp.share), m.whatsapp.orders + (m.whatsapp.orders === 1 ? " order · " : " orders · ") + rs(m.whatsapp.sales), "c"],
    ["WhatsApp links", spct(m.wm.share), m.wm.orders + (m.wm.orders === 1 ? " order · " : " orders · ") + rs(m.wm.sales), "v"],
    ["Chitral Herbs", spct(m.herbs.share), m.herbs.orders + (m.herbs.orders === 1 ? " order · " : " orders · ") + rs(m.herbs.sales), "g"],
    ["Sessions", k.sessions == null ? "–" : String(k.sessions), k.conversion == null ? "Not available yet" : "Conversion " + spct(k.conversion), "c"]
  ];
  return '<div class="sxtiles">' + tl.map(t => '<div class="sxtile"><div class="sxtl"><i class="d' + t[3] + '"></i>' + esc(t[0]) + '</div><div class="sxtv">' + esc(t[1]) + '</div><div class="sxts">' + esc(t[2]) + "</div></div>").join("") + "</div>";
}
function salesPhone(d) {
  const k = d.kpi, t = sxTime(d), any = t.b.some(x => x.v > 0);
  const range = d.dateTo && d.dateTo !== d.date ? sxDate(d.date) + " to " + sxDate(d.dateTo) : sxDate(d.date, 1);
  const chg = k.change == null ? '<span class="sxch">No earlier data to compare</span>' : '<span class="sxch ' + (k.change >= 0 ? "up" : "dn") + '">' + (k.change >= 0 ? "&uarr; " : "&darr; ") + Math.abs(k.change) + '%</span> <span class="sxms">' + (d.days > 1 ? "vs previous " + d.days + " days" : "vs previous day") + "</span>";
  const ch = (d.channels || []).filter(r => r.sales > 0).sort((a, b) => b.sales - a.sales).slice(0, 7).map(r => ({ a: r.channel, b: rs(r.sales), c: r.orders + (r.orders === 1 ? " order" : " orders") + " · " + spct(r.share), v: r.sales }));
  const pr = (d.products || []).slice().sort((a, b) => b.gross - a.gross).slice(0, 6).map(r => ({ a: r.product, b: rs(r.gross), c: r.units + (r.units === 1 ? " unit" : " units") + " · " + spct(r.share), v: r.gross }));
  const card = (title, sub, inner, cls) => '<section class="sxc ' + (cls || "") + '"><h3>' + title + "</h3>" + (sub ? '<p class="sxsub">' + sub + "</p>" : "") + inner + "</section>";
  return '<div class="sxwrap">' +
    '<section class="sxhero"><div class="sxht"><div><h2>Sales Report</h2><p class="sxsub">' + esc(range) + '</p></div><span class="sxbadge">' + (d.days > 1 ? d.days + " days" : "1 day") + "</span></div>" +
    (any ? sxBars(t) : '<p class="sxn">No orders with a time in this period.</p>') +
    '<div class="sxhs"><div class="sxbig"><div class="sxkl"><i class="dg"></i>Total sales</div><div class="sxnum">' + esc(rs(k.totalSales)) + "</div><div>" + chg + '</div></div><div><div class="sxkl"><i class="dy"></i>Orders</div><div class="sxnum sm">' + esc(String(k.orders)) + '</div><div class="sxms">' + (k.prevOrders == null ? "" : "Before: " + k.prevOrders) + '</div></div><div><div class="sxkl"><i class="dc"></i>Average order</div><div class="sxnum sm">' + esc(rs(k.aov)) + "</div></div></div></section>" +
    sxTiles(d) +
    (ch.length ? card("Sales by channel", "Where the sales came from", sxList(ch, "cyan")) : "") +
    (sxDonut(d) ? card("Platform mix", "Share of total sales", sxDonut(d)) : "") +
    card("Ads vs sales", "Bars: sales credited by Shopify. Line: return on ad spend", sxAds(d)) +
    (pr.length ? card("Top products", "By gross sales", sxList(pr, "green")) : "") +
    '<h2 class="sxdh">Details and tables</h2></div>';
}
function renderSales() {
  const d = sal.data; if (!d) return;
  const S = salesSections(d);
  $("#salPdf").disabled = false;
  $("#salMeta").textContent = "Channels: " + (d.attribBy || "last visit") + " · Pulled " + new Date(d.pulledAt).toLocaleString("en-PK", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const box = (title, inner, open) => '<details class="fold sheet" style="padding:12px 16px;margin-bottom:12px"' + (open ? " open" : "") + '><summary style="cursor:pointer;font-weight:700">' + title + '</summary><div class="tbox" style="margin-top:10px;overflow-x:auto">' + inner + "</div></details>";
  const notes = [];
  if (d.notes.missingUtm.length) notes.push("Paid orders with no UTM source (missing tracking): " + d.notes.missingUtm.join(", "));
  if ((d.notes.unmatchedMeta || []).length) notes.push("Meta orders whose campaign id matched no campaign with spend (counted under Chitral House): " + d.notes.unmatchedMeta.join(", "));
  if ((d.notes.adjustments || []).length) notes.push("Refunds and returns booked today for earlier orders (NOT deducted; sales count only orders created in the period): " + d.notes.adjustments.map(x => x.name + " " + rs(x.amount) + " (" + x.channel + ")").join(", "));
  if (d.notes.cancelled.length) notes.push("Cancelled orders left out: " + d.notes.cancelled.join(", "));
  if (d.notes.herbsSkipped.length) notes.push("Chitral Herbs orders left out: " + d.notes.herbsSkipped.join(", "));
  $("#salBody").innerHTML = (smallMQ() ? salesPhone(d) : "") +
    '<div class="dgrid salk">' + S.kp.map(c => '<div class="dcard" style="cursor:default"><div class="dh">' + esc(c[0]) + '</div><div class="dv">' + esc(c[1]) + '</div><div class="dl" style="border-top:0">' + esc(c[2]) + "</div></div>").join("") + "</div>" +
    '<p class="note" style="margin:12px 0">' + esc(S.mix) + "</p>" +
    '<p class="note" style="margin:-6px 0 12px">' + esc(S.rbLine) + "</p>" +
    box("1. Sales by channel", S.ch, true) + box("2. Sales by platform", S.pl, true) +
    box("3. Ad platforms vs Shopify", S.ad + '<p class="note">Spend and platform-reported purchases come from Windsor.ai (platforms count view-through and 7-day click conversions, so they can exceed Shopify). Shopify-credited sales come from each order\'s last visit (Meta, TikTok, Google paid) and from the source tag on WhatsApp orders. Meta web orders are split between the two Meta accounts by the campaign id in the order\'s UTM. All Chitral Herbs orders are credited to the Chitral Herbs Meta account. WhatsApp Marketing link orders are credited to no ad platform.</p>', true) +
    box("3a. Campaigns with spend", S.camp, true) +
    box("4. Sessions funnel by traffic source", S.fun) +
    box("5. WhatsApp orders (" + d.whatsapp.length + ")", S.wa) + box("6. WhatsApp Marketing link orders (" + d.wm.length + ")", S.wm) + box("7. Chitral Herbs orders (" + d.herbs.length + ")", S.hb) +
    box("8. Products sold", S.pr) + box("9. Products by channel", S.pbc) + box("10. All orders with attribution (" + d.orders.length + ")", S.od) +
    box("11. Referrer view (Chitral House)", S.rv) + box("12. UTM view (Chitral House)", S.uv) +
    box("13. Rebooked return parcels (not counted in sales) (" + ((d.rebooked && d.rebooked.count) || 0) + ")", S.rbx, !!(d.rebooked && d.rebooked.count)) +
    (notes.length ? '<p class="note">' + notes.map(esc).join("<br>") + "</p>" : "") +
    '<p class="note">Channels are worked out from each order\'s last visit in Shopify, so they can differ slightly from Shopify Analytics. The sessions funnel and the referrer and UTM views use Chitral House orders only (Chitral Herbs traffic is not included).</p>';
}
$("#salPdf").onclick = () => {
  const d = sal.data; if (!d) return; const S = salesSections(d);
  const css = "@page{size:A4;margin:11mm}*{box-sizing:border-box}body{font:9pt/1.35 Arial,Helvetica,sans-serif;color:#111;margin:0}h1{font-size:17pt;margin:0}h2{font-size:10.5pt;margin:12px 0 4px;color:#2F6B4F}.sub{color:#555;margin:2px 0 10px}.k{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.k div{border:1px solid #ccc;border-radius:6px;padding:6px 9px}.k b{display:block;font-size:14pt}.k small{color:#555}table{width:100%;border-collapse:collapse;font-size:8.5pt}th{background:#2F6B4F;color:#fff;text-align:left;padding:3px 5px}td{padding:3px 5px;border-bottom:1px solid #ddd;vertical-align:top}.n{text-align:right;white-space:nowrap}tr.sum td{font-weight:800;background:#E3EFE8}.note{font-size:8.5pt;color:#444}";
  const fd1 = (x, w) => new Date(x + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: w ? "long" : undefined, day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const fdate = d.dateTo && d.dateTo !== d.date ? fd1(d.date) + " to " + fd1(d.dateTo) : fd1(d.date, 1);
  const sec = (t, h) => "<h2>" + t + "</h2>" + h;
  const body = "<h1>Chitral House — Daily Sales Report</h1><div class=\"sub\">chitralhouse.com + chitralherbs.com · " + esc(fdate) + " · currency PKR · pulled " + esc(d.pulledAt) + "</div>" +
    '<div class="k">' + S.kp.map(c => "<div><small>" + esc(c[0]) + "</small><b>" + esc(c[1]) + "</b><small>" + esc(c[2]) + "</small></div>").join("") + "</div><p class=\"note\">" + esc(S.mix) + "</p><p class=\"note\">" + esc(S.rbLine) + "</p>" +
    sec("1. Sales by channel", S.ch) + sec("2. Sales by platform", S.pl) + sec("3. Ad platforms vs Shopify", S.ad) + sec("3a. Campaigns with spend", S.camp) + sec("4. Sessions funnel by traffic source", S.fun) +
    sec("5. WhatsApp orders", S.wa) + sec("6. WhatsApp Marketing link orders", S.wm) + sec("7. Chitral Herbs orders", S.hb) + sec("8. Products sold", S.pr) + sec("9. Products by channel", S.pbc) + sec("10. All orders with attribution", S.od) + sec("11. Referrer view", S.rv) + sec("12. UTM view", S.uv) + sec("13. Rebooked return parcels (not counted in sales)", S.rbx);
  const w = window.open("", "_blank"); if (!w) return log("Allow pop-ups to open the print view.");
  w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Sales report ' + esc(d.date + (d.dateTo && d.dateTo !== d.date ? ' to ' + d.dateTo : '')) + "</title><style>" + css + "</style></head><body>" + body + "</body></html>"); w.document.close(); setTimeout(() => w.print(), 300);
};

function showTab(name) {
  document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", String(t.dataset.tab === name)));
  $("#side").classList.remove("open"); $("#scrim").classList.remove("on");
  document.querySelectorAll("#bnav .btab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === name)));
  document.querySelectorAll(".panel").forEach(p => p.hidden = p.id !== "p-" + name);
  { const PT = { dashboard: "Dashboard", waiting: "Waiting to book", problems: "Delivery problems", abandoned: "Abandoned carts", marketing: "Marketing", blocked: "Blocked", delivery: "TCS delivery report", total: "Total delivery report", stock: "Stock", sales: "Sales report", waord: "WhatsApp orders", setup: "Setup" }; const ph = $("#phead"); if (ph) { ph.hidden = name === "menu"; $("#pTitle").textContent = PT[name] || ""; } }
  try { history.replaceState(null, "", "#" + name); } catch (e) {}
  if (name === "dashboard") ensureDash();
  if (name === "delivery") ensureReport();
  if (name === "total") ensureTotal();
  if (name === "problems") ensureProblems();
  if (name === "abandoned") ensureAband();
  if (name === "marketing") ensureMarketing();
  if (name === "sales") ensureSales();
  if (name === "waord") ensureWaord();
  if (name === "setup") ensureSetup();
  if (name === "stock") ensureStock();
}
document.querySelectorAll(".tab").forEach(t => t.onclick = () => showTab(t.dataset.tab));
/* ---------- phone: bottom menu (Dashboard, Waiting, Problems, Carts, More) ---------- */
function smallMQ() { try { return window.matchMedia("(max-width:900px)").matches; } catch (e) { return false; } }
const BN_MAIN = [["dashboard", "Dashboard"], ["waiting", "Waiting"], ["problems", "Problems"], ["abandoned", "Carts"], ["menu", "More"]];
const GRID_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>';
const LOGO = "data:image/png;base64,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X1PslP8kilBtViBVAf3yp361c7ZUD5+wAlbACliBugpopqB/XQ+ftAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACVsAKWAErYAWsgBWwAlbAClgBK2AFrIAVsAJWwApYAStgBayAFbACnaPAJJ0TaldFOg216QszwfQwJci+hHHwLoyFj6BsNjsB9QPFrPhehfchL+tPRgNgKvgYXgPp0S6blIInK7jwr8hf176dNjmFt/J5oPqq3u0y1VV1bsa+IPE/m8mgJGlnJI5p68QircZDOz+HdcJLPdWHM3OAnrG6Vm/DK2ALVKCVD4TAkLrSTQ3eErAyLAfzwqwwHaihVSMk08Pmc1DDq5v5WbgdRsAjoOPtsjUp+MewPOiBopgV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";
const MT = { waiting: "mt-lav mt-tall", problems: "mt-but", abandoned: "mt-white", marketing: "mt-lav", blocked: "mt-white", delivery: "mt-but", total: "mt-white", stock: "mt-lav", sales: "mt-lav", waord: "mt-white", returns: "mt-but", sheets: "mt-lav", codpay: "mt-white", advice: "mt-lav" };
const RECENT = [["waiting", "orders waiting to book"], ["problems", "parcels need attention"], ["abandoned", "abandoned carts to follow up"], ["blocked", "blocked devices"]];
const SUBS = { dashboard: "Overview of everything", waiting: "Orders to confirm and book", problems: "Parcels needing attention", abandoned: "Recover lost checkouts", marketing: "10% offer flow", blocked: "Blocked orders", delivery: "TCS delivered / returned", total: "Overall delivery ratio", stock: "Inventory levels", sales: "Daily sales, channels and ads", waord: "Paste orders, create in Shopify", returns: "Parcels sent back, rebook them", sheets: "Data entry sheets", codpay: "What TCS has paid, what it owes", advice: "Parcels TCS waits on you for", connections: "Meta and Google ads", setup: "Connections and settings" };
try {
  const tabs = [...document.querySelectorAll(".tab")];
  const info = (name) => { const t = tabs.find(x => x.dataset.tab === name); const sv = t && t.querySelector("svg"); const lb = t && t.querySelector(".tl"); const b = t && t.querySelector("b"); return { svg: sv ? sv.outerHTML : "", label: lb ? lb.textContent : name, cid: b ? b.id : "" }; };
  const iconOf = (n) => n === "menu" ? GRID_SVG : info(n).svg;
  $("#bnav").innerHTML = BN_MAIN.map(m => { const i = info(m[0]); return '<button class="btab" data-tab="' + m[0] + '" aria-selected="false">' + iconOf(m[0]) + "<span>" + m[1] + "</span>" + (i.cid ? '<i class="bb" data-src="' + i.cid + '"></i>' : "") + "</button>"; }).join("");
  $("#menuGrid").innerHTML = tabs.map(t => { const n = t.dataset.tab; const i = info(n); const cls = (n === "dashboard" ? " wide hero mt-dark" : (n === "setup" || n === "sales" || n === "waord") ? " wide mt-white" : " " + (MT[n] || "mt-white"));
    return '<button class="mtile' + cls + '" data-tab="' + n + '"><span class="mi">' + i.svg + '</span><span><div class="ml">' + esc(i.label) + '</div><div class="ms">' + esc(SUBS[n] || "") + "</div></span>" + (i.cid ? '<span class="mc" data-src="' + i.cid + '"></span>' : "") + "</button>"; }).join("");
  $("#mRecent").innerHTML = RECENT.map(r => { const i = info(r[0]); return '<button type="button" class="mrow" data-tab="' + r[0] + '"><span class="mri">' + i.svg + '</span><span class="mrt"><b data-src="' + i.cid + '"></b> ' + esc(r[1]) + '</span><span class="mrg" aria-hidden="true">&rsaquo;</span></button>'; }).join("");
  $("#spLogo").src = LOGO;
  $("#mSet").onclick = (e) => { e.stopPropagation(); $("#waOpen").click(); };
  $("#mAll").onclick = () => { showTab("dashboard"); window.scrollTo(0, 0); };
  try { $("#mHi").textContent = "Hello, Chitral House"; $("#mDate").textContent = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); } catch (e) {}
  const sync = () => document.querySelectorAll("[data-src]").forEach(e => { const src = document.querySelector("#" + e.dataset.src); const v = src ? src.textContent : ""; e.textContent = /^[0-9]/.test(v) ? v : ""; e.setAttribute("data-v", v);
    if (e.classList.contains("mc")) { const tl = e.closest(".mtile"); if (tl) tl.classList.toggle("attn", (tl.dataset.tab === "problems" || tl.dataset.tab === "waiting") && /^[1-9]/.test(v)); }
    if (e.classList.contains("bb") || e.classList.contains("mc")) { const tb = document.querySelector('.tab[data-tab="problems"]'); const isP = e.dataset.src === "cProblems"; e.classList.toggle("alert", !!(isP && tb && tb.classList.contains("alert"))); } });
  sync();
  if (typeof MutationObserver !== "undefined") new MutationObserver(sync).observe(document.querySelector("#side"), { childList: true, characterData: true, subtree: true, attributes: true });
  document.querySelectorAll("#bnav .btab,.mtile,.mrow").forEach(b => b.onclick = () => { if (b.classList.contains("btab") && b.dataset.tab === "menu") { if (document.body.classList.contains("mxm-open")) mxmClose(); else mxmOpen(); return; } showTab(b.dataset.tab); window.scrollTo(0, 0); });
} catch (e) {}
document.querySelectorAll("#dPreset button").forEach(b => b.onclick = () => { dashSet(Number(b.dataset.d)); runDash(); });
$("#dRun").onclick = () => runDash(); $("#dFrom").onchange = () => { if ($("#dTo").value < $("#dFrom").value) $("#dTo").value = $("#dFrom").value; runDash(); }; $("#dTo").onchange = () => runDash();
$("#mkFilt").onclick = () => { const o = $("#p-marketing").classList.toggle("fopen"); $("#mkFilt").setAttribute("aria-expanded", String(o)); };
$("#pBack").onclick = () => { showTab("dashboard"); window.scrollTo(0, 0); };
function refreshPanel(hard) { const p = document.querySelector(".panel:not([hidden])"); const id = p ? p.id : ""; if (id === "p-waiting") load(); else if (id === "p-problems") loadProblems(!!hard); else if (id === "p-abandoned") loadAband(); else if (id === "p-delivery") runReport(); else if (id === "p-total") runTotal(!!hard); else if (id === "p-dashboard") runDash(); else if (id === "p-stock") stLoad(); else if (id === "p-sales") runSales(); else if (id === "p-waord") { /* keep what is on screen */ } else $("#refresh").click(); }
const psShow = (on) => { $("#pSheet").hidden = !on; $("#pMore").setAttribute("aria-expanded", String(on)); };
$("#pMore").onclick = () => psShow($("#pSheet").hidden);
$("#psBack").onclick = () => psShow(false);
$("#waDone").onclick = (e) => { e.stopPropagation(); $("#waPanel").classList.remove("open"); $("#waOpen").setAttribute("aria-expanded", "false"); };
(function () {
  let cur = "auto"; try { const t = localStorage.getItem("theme"); if (t === "light" || t === "dark") cur = t; } catch (e) {}
  const mark = () => document.querySelectorAll(".aseg button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.th === cur)));
  document.querySelectorAll(".aseg button").forEach(b => b.onclick = (e) => { e.stopPropagation(); cur = b.dataset.th; try { if (cur === "auto") { localStorage.removeItem("theme"); document.documentElement.removeAttribute("data-theme"); } else { localStorage.setItem("theme", cur); document.documentElement.setAttribute("data-theme", cur); } } catch (er) {} mark(); });
  mark();
})();
(function () {
  const ind = $("#ptr"); let y0 = null, dy = 0, pull = false;
  const reset = () => { ind.classList.remove("on", "ready", "spin"); ind.style.transform = ""; ind.style.opacity = ""; y0 = null; dy = 0; pull = false; };
  addEventListener("touchstart", (e) => { if (!smallMQ() || window.scrollY > 0 || e.touches.length !== 1 || !$("#pSheet").hidden || (e.target.closest && e.target.closest(".prsc,.seg,#waPanel,input,select,textarea,#bnav"))) { y0 = null; return; } y0 = e.touches[0].clientY; dy = 0; pull = false; }, { passive: true });
  addEventListener("touchmove", (e) => { if (y0 == null) return; dy = e.touches[0].clientY - y0; if (dy > 8 && window.scrollY <= 0) { pull = true; const t = Math.min(dy * 0.45, 64); ind.classList.add("on"); ind.classList.toggle("ready", dy > 110); ind.style.transform = "translate(-50%," + t + "px) rotate(" + Math.min(dy * 2, 270) + "deg)"; ind.style.opacity = String(Math.min(1, dy / 90)); } else if (dy < 0) reset(); }, { passive: true });
  addEventListener("touchend", () => { const go = y0 != null && pull && dy > 110; y0 = null; pull = false; if (go) { ind.classList.add("spin"); ind.style.transform = "translate(-50%,40px)"; refreshPanel(false); setTimeout(reset, 900); } else reset(); }, { passive: true });
  addEventListener("touchcancel", reset, { passive: true });
})();
$("#psRefresh").onclick = () => { psShow(false); refreshPanel(true); };
$("#psSettings").onclick = (e) => { e.stopPropagation(); psShow(false); $("#waOpen").click(); window.scrollTo(0, 0); };
$("#psMenu").onclick = () => { psShow(false); mxmOpen(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") psShow(false); });
$("#brandHome").onclick = (e) => { e.preventDefault(); showTab("dashboard"); window.scrollTo(0, 0); };
$("#menuBtn").onclick = () => { const o = $("#side").classList.toggle("open"); $("#scrim").classList.toggle("on", o); };
$("#scrim").onclick = () => { $("#side").classList.remove("open"); $("#scrim").classList.remove("on"); };
const AP_NAMES = [["rose", "Rose"], ["coral", "Coral"], ["green", "Green"], ["teal", "Teal"], ["ocean", "Ocean"], ["graphite", "Graphite"]];
function apState() { return Object.assign({ theme: "dark", accent: "rose", custom: "#7c5cff", rail: "full" }, window.__mxRead ? window.__mxRead() : {}); }
function apSave(patch) { const st = Object.assign(apState(), patch); mxReveal(() => { window.__mxSet(st); if (window.__mxApply) window.__mxApply(st); apPaint(); mxIcon(); }); }
function apPaint() {
  const st = apState(), root = document.documentElement.getAttribute("data-mx") || "dark", pick = (k) => (window.__mxAccents[k] || window.__mxAccents.rose)[root === "dark" ? 0 : 2];
  document.querySelectorAll("#apThemes .aptheme").forEach(b => b.classList.toggle("on", b.dataset.th === st.theme));
  $("#apAccents").innerHTML = AP_NAMES.map(a => '<button type="button" data-ac="' + a[0] + '"' + (st.accent === a[0] ? ' class="on"' : "") + '><span class="dot" style="background:' + pick(a[0]) + '">' + (st.accent === a[0] ? "&#10003;" : "") + "</span>" + a[1] + "</button>").join("") +
    '<button type="button" data-ac="custom"' + (st.accent === "custom" ? ' class="on"' : "") + '><span class="dot" style="background:conic-gradient(#f06892,#ffc654,#4caf77,#56a5ff,#c05cf0,#f06892)">' + (st.accent === "custom" ? "&#10003;" : "") + '</span>Custom<input type="color" id="apColor" value="' + st.custom + '"></button>';
  document.querySelectorAll("#apRail button").forEach(b => b.classList.toggle("on", b.dataset.r === st.rail));
}
$("#apThemes").onclick = (e) => { const b = e.target.closest("[data-th]"); if (b) apSave({ theme: b.dataset.th }); };
$("#apAccents").onclick = (e) => { const b = e.target.closest("[data-ac]"); if (!b) return; if (b.dataset.ac === "custom") { const c = $("#apColor"); if (e.target === c) return; apSave({ accent: "custom" }); const c2 = $("#apColor"); try { c2.showPicker(); } catch (x) { c2.click(); } return; } apSave({ accent: b.dataset.ac }); };
$("#apAccents").oninput = (e) => { if (e.target.id === "apColor") { window.__mxSet(Object.assign(apState(), { accent: "custom", custom: e.target.value })); window.__mxApply(); } };
$("#apAccents").onchange = (e) => { if (e.target.id === "apColor") apSave({ accent: "custom", custom: e.target.value }); };
$("#apRail").onclick = (e) => { const b = e.target.closest("[data-r]"); if (b) apSave({ rail: b.dataset.r }); };
function ensureAppearance() { apPaint(); }
document.addEventListener("keydown", (e) => { if (e.key !== "[" || e.metaKey || e.ctrlKey || e.altKey) return; const t = e.target; if (t && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable)) return; apSave({ rail: apState().rail === "icons" ? "full" : "icons" }); });
const MX_SUN = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MX_MOON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function mxIcon() { const b = document.getElementById("mxTheme"); if (b) b.innerHTML = (document.documentElement.getAttribute("data-mx") === "dark") ? MX_SUN : MX_MOON; }
/* motion: the same timings as the reference theme (expo / power3 / back easings, circular theme reveal, staggered page enter) */
const MX = { expo: "cubic-bezier(.16,1,.3,1)", p3: "cubic-bezier(.215,.61,.355,1)", back: "cubic-bezier(.34,1.56,.64,1)", inout: "cubic-bezier(.65,0,.35,1)" };
const mxCalm = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
function mxFrom(el, from, d, e, delay) { if (!el || mxCalm() || !el.animate) return; try { el.animate([from, { opacity: 1, transform: "none" }], { duration: d, delay: delay || 0, easing: e, fill: "backwards" }); } catch (x) {} }
function mxStagger(list, from, d, e, each, delay) { [].slice.call(list || [], 0, 40).forEach((el, i) => mxFrom(el, from, d, e, (delay || 0) + i * each)); }
addEventListener("pointerdown", (ev) => { const t = ev.target && ev.target.closest ? ev.target.closest("button,a,.tab,[role=button]") : null; const r = t ? t.getBoundingClientRect() : null; window.__mxPt = r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : { x: ev.clientX, y: ev.clientY }; }, true);
function mxReveal(fn) {
  const r = document.documentElement;
  if (!document.startViewTransition || mxCalm()) { fn(); return; }
  const p = window.__mxPt || { x: innerWidth - 40, y: 40 }, rad = Math.hypot(Math.max(p.x, innerWidth - p.x), Math.max(p.y, innerHeight - p.y));
  try { document.startViewTransition(fn).ready.then(() => r.animate({ clipPath: ["circle(0px at " + p.x + "px " + p.y + "px)", "circle(" + rad + "px at " + p.x + "px " + p.y + "px)"] }, { duration: 450, easing: MX.inout, pseudoElement: "::view-transition-new(root)" })).catch(() => {}); } catch (x) { fn(); }
}
let mxLastTab = null;
function mxPageIn(name) {
  if (name === mxLastTab) return; mxLastTab = name;
  const pn = document.getElementById("p-" + name); if (!pn || pn.hidden) return;
  mxStagger([].filter.call(pn.children, (c) => !c.hidden && !c.classList.contains("odrawer") && !c.classList.contains("oscrim") && !c.classList.contains("ofilter") && getComputedStyle(c).position !== "fixed" && getComputedStyle(c).display !== "none"), { opacity: 0, transform: "translateY(8px)" }, 450, MX.p3, 40, 80);
}
function mxBnPill(anim) {
  const bn = document.getElementById("bnav"); if (!bn || !smallMQ()) return;
  let pl = bn.querySelector(".bn-pill"); if (!pl) { pl = document.createElement("i"); pl.className = "bn-pill"; bn.insertBefore(pl, bn.firstChild); }
  const s = bn.querySelector(".btab.mxm-sel") || bn.querySelector('.btab[aria-selected="true"]');
  if (!s || !s.offsetWidth) { pl.style.opacity = "0"; return; }
  if (!anim) pl.classList.remove("ready");
  pl.style.opacity = "1"; pl.style.width = s.offsetWidth + "px"; pl.style.height = s.offsetHeight + "px"; pl.style.transform = "translate(" + s.offsetLeft + "px," + s.offsetTop + "px)";
  if (!anim) { void pl.offsetWidth; pl.classList.add("ready"); }
}
{ const orig = showTab; showTab = function (n) { const r = orig.apply(this, arguments); try { mxPageIn(n); mxBnPill(true); const ph = document.getElementById("phead"); if (ph && !ph.hidden && smallMQ()) mxStagger(ph.children, { opacity: 0, transform: "translateX(-8px)" }, 400, MX.p3, 40, 40); } catch (x) {} return r; }; }
addEventListener("resize", () => mxBnPill(false)); addEventListener("load", () => { setTimeout(() => mxBnPill(false), 120); setTimeout(() => mxBnPill(false), 800); });
function mxBoot() {
  if (mxCalm()) return;
  const sm = smallMQ();
  if (!sm) {
    mxFrom(document.querySelector(".side"), { opacity: 0, transform: "translateX(-40px)" }, 800, MX.expo);
    mxStagger(document.querySelectorAll(".side .sbrand,.side .sgroup,.side .tab:not(.sub),.side .sfoot"), { opacity: 0, transform: "translateX(-12px)" }, 500, MX.p3, 22, 120);
    mxFrom(document.querySelector("header.top .bar"), { opacity: 0, transform: "translateY(-20px)" }, 700, MX.expo, 150);
    mxStagger(document.querySelectorAll("header.top .bar > *"), { opacity: 0, transform: "translateY(-8px)" }, 450, MX.p3, 30, 250);
  } else {
    mxFrom(document.getElementById("bnav"), { opacity: 1, transform: "translateY(100px)" }, 700, MX.expo, 200);
    mxFrom(document.getElementById("dhd"), { opacity: 0, transform: "translateY(-20px)" }, 700, MX.expo, 150);
    mxStagger(document.querySelectorAll("#dhd > *"), { opacity: 0, transform: "translateY(-8px)" }, 450, MX.p3, 30, 250);
  }
}
function mxRing(btn, badge) {
  if (mxCalm()) return;
  const sv = btn && btn.querySelector("svg"); if (sv) { try { sv.style.transformOrigin = "50% 10%"; sv.animate({ transform: ["rotate(0)", "rotate(16deg)", "rotate(-14deg)", "rotate(10deg)", "rotate(-6deg)", "rotate(0)"] }, { duration: 800, easing: MX.p3 }); } catch (x) {} }
  if (badge) { try { badge.animate({ transform: ["scale(.4)", "scale(1)"] }, { duration: 600, easing: MX.back }); } catch (x) {} }
}
(function () { const cw = document.getElementById("cWaiting"); if (!cw) return; let prev = parseInt(cw.textContent, 10) || 0;
  new MutationObserver(() => { const n = parseInt(cw.textContent, 10) || 0; if (n > prev) { mxRing(document.getElementById("tbBell"), document.getElementById("tbDot")); mxRing(document.getElementById("dhBell"), document.getElementById("dhBadge")); } prev = n; }).observe(cw, { childList: true, characterData: true, subtree: true }); })();
addEventListener("load", () => setTimeout(mxBoot, 60));
/* phone "More": a glass bottom sheet that slides up with every page, grouped like the sidebar */
let mxmEl = null;
function mxmClose() { if (!mxmEl) return; mxmEl.sh.classList.remove("on"); mxmEl.sc.classList.remove("on"); document.body.classList.remove("mxm-open"); document.querySelectorAll("#bnav .btab").forEach(b => b.classList.remove("mxm-sel")); if (typeof mxBnPill === "function") mxBnPill(true); setTimeout(() => { if (mxmEl && !mxmEl.sh.classList.contains("on")) { mxmEl.sh.hidden = true; mxmEl.sc.hidden = true; } }, 360); }
function mxmOpen() {
  if (!mxmEl) {
    const sc = document.createElement("div"); sc.className = "mxm-scrim"; sc.hidden = true;
    const sh = document.createElement("div"); sh.className = "mxm"; sh.hidden = true; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.setAttribute("aria-label", "More");
    sh.innerHTML = '<div class="mxm-grip"><i></i></div><div class="mxm-head"><div><h2>Chitral House</h2><p>Every page</p></div><button type="button" class="mxm-x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="mxm-body"></div>';
    document.body.appendChild(sc); document.body.appendChild(sh);
    sc.onclick = mxmClose; sh.querySelector(".mxm-x").onclick = mxmClose;
    addEventListener("keydown", (e) => { if (e.key === "Escape") mxmClose(); });
    mxmEl = { sc, sh, body: sh.querySelector(".mxm-body") };
  }
  const nav = document.querySelector("#side nav.tabs"); let h = "", open = false, quick = "";
  const ico = (t) => { const v = t.querySelector("svg"); return v ? v.outerHTML : ""; };
  const lab = (t) => { const l = t.querySelector(".tl"); return l ? l.textContent : t.dataset.tab; };
  [["waiting", "Book orders"], ["problems", "Problems"], ["sales", "Sales report"]].forEach((q) => { const t = nav.querySelector('.tab[data-tab="' + q[0] + '"]'); if (t) quick += '<button type="button" class="mxm-q" data-go="' + q[0] + '">' + ico(t) + "<span>" + q[1] + "</span></button>"; });
  if (quick) h += '<div class="mxm-new">' + quick + "</div>";
  [...nav.children].forEach((t) => {
    if (t.classList.contains("sgroup")) { if (open) h += "</div></section>"; open = false; h += '<div class="mxm-gl">' + esc(t.textContent) + "</div>"; return; }
    if (!t.classList.contains("tab") || t.classList.contains("rep")) return;
    const on = t.getAttribute("aria-selected") === "true";
    if (t.classList.contains("sub")) { h += '<button type="button" class="mxm-chip' + (on ? " on" : "") + '" data-sub="' + t.dataset.sub + '">' + esc(lab(t)) + "</button>"; return; }
    if (open) h += "</div></section>";
    const b = t.querySelector("b"), cnt = b && b.textContent.trim() ? '<span class="mxm-cnt">' + esc(b.textContent.trim()) + "</span>" : "";
    h += '<section class="mxm-area' + (on ? " on" : "") + '"><button type="button" class="mxm-head2" data-go="' + t.dataset.tab + '"><span class="mxm-ico">' + ico(t) + "</span><b>" + esc(lab(t)) + "</b>" + cnt + '</button><div class="mxm-subs">'; open = true;
  });
  if (open) h += "</div></section>";
  h = h.replace(/<div class="mxm-subs"><\/div>/g, "");
  mxmEl.body.innerHTML = h;
  mxmEl.body.querySelectorAll("[data-go],[data-sub]").forEach((b) => b.onclick = () => { const t = b.dataset.sub ? nav.querySelector('.tab.sub[data-sub="' + b.dataset.sub + '"]') : nav.querySelector('.tab[data-tab="' + b.dataset.go + '"]'); mxmClose(); if (t) t.click(); else if (b.dataset.go) showTab(b.dataset.go); window.scrollTo(0, 0); });
  mxmEl.sh.hidden = false; mxmEl.sc.hidden = false; mxmEl.body.scrollTop = 0;
  void mxmEl.sh.offsetHeight;
  mxmEl.sh.classList.add("on"); mxmEl.sc.classList.add("on"); document.body.classList.add("mxm-open");
  document.querySelectorAll("#bnav .btab").forEach(b => b.classList.toggle("mxm-sel", b.dataset.tab === "menu"));
  mxBnPill(true);
  mxStagger(mxEl_items(), { opacity: 0, transform: "translateX(-12px)" }, 420, MX.p3, 12, 160);
}
function mxEl_items() { return mxmEl ? mxmEl.body.querySelectorAll(".mxm-q,.mxm-gl,.mxm-head2") : []; }
/* phone dashboard header: menu, brand, title, search, bell, quick book, avatar */
(function () {
  const pd = document.getElementById("p-dashboard"); if (!pd) return;
  const I = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  const hd = document.createElement("div"); hd.className = "dhd"; hd.id = "dhd";
  const av = document.querySelector("#tbUser .av"), letter = (av && av.textContent.trim()) || "C";
  hd.innerHTML = '<button type="button" class="dhd-menu" id="dhMenu" aria-label="All pages">' + I('<path d="M4 7h16M4 12h10M4 17h16"/>') + '</button><span class="dhd-mark">C</span><b class="dhd-t">Dashboard</b>' +
    '<button type="button" class="dhd-b" id="dhSearch" aria-label="Search waiting orders">' + I('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>') + '</button>' +
    '<button type="button" class="dhd-b" id="dhBell" aria-label="Waiting to book">' + I('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5h4"/>') + '<i class="dhd-n" id="dhBadge" hidden></i></button>' +
    '<button type="button" class="dhd-plus" id="dhPlus" aria-label="Book orders">' + I('<path d="M12 5v14M5 12h14"/>') + '</button>' +
    '<button type="button" class="dhd-av" id="dhAv" aria-label="Appearance">' + esc(letter.charAt(0).toUpperCase()) + "</button>";
  pd.insertBefore(hd, pd.firstChild);
  const go = (n) => { showTab(n); window.scrollTo(0, 0); };
  $("#dhMenu").onclick = () => mxmOpen();
  $("#dhBell").onclick = () => go("waiting"); $("#dhPlus").onclick = () => go("waiting"); $("#dhAv").onclick = () => go("appearance");
  $("#dhSearch").onclick = () => { go("waiting"); setTimeout(() => { const i = document.querySelector("#p-waiting input[type=search],#p-waiting input"); if (i) i.focus(); }, 250); };
  const cw = document.getElementById("cWaiting"), bd = $("#dhBadge");
  const bell = () => { const n = parseInt(cw && cw.textContent, 10); bd.hidden = !(n > 0); bd.textContent = n > 0 ? n : ""; };
  if (cw) { new MutationObserver(bell).observe(cw, { childList: true, characterData: true, subtree: true }); bell(); }
})();

/* hooks that tie the new look to this app's pages */
{ const prev = showTab; showTab = function (n) {
    const r = prev.apply(this, arguments);
    try {
      if (n === "appearance") { ensureAppearance(); const t = $("#pTitle"); if (t) t.textContent = "Appearance"; }
      if (n === "connections") { prMetaLoad(); googleLoad(); const t = $("#pTitle"); if (t) t.textContent = "Connections"; }
      if (n === "advice") { ensureAdvice(); const t = $("#pTitle"); if (t) t.textContent = "Shipper advice"; }
      if (n === "codpay") { ensureCodPay(); const t = $("#pTitle"); if (t) t.textContent = "COD payments"; }
      if (n === "sheets") { ensureSheets(); const t = $("#pTitle"); if (t) t.textContent = "Sheets"; }
      if (n === "returns") { ensureReturns(); const t = $("#pTitle"); if (t) t.textContent = "Return orders"; }
      const ph = $("#phead"); if (ph && n === "dashboard" && smallMQ()) ph.hidden = true;
    } catch (x) {}
    return r;
  }; }
const RT_START = "2026-10-21";
const rt = { band: "", sel: new Set(), data: null, loading: false, seq: 0, status: "none", reason: "", sort: "new", q: "" };
const RT_ST = [["", "No status"], ["contacted", "Contacted"], ["reorder", "Reorder confirm"], ["dontneed", "Don't need"], ["custom", "Custom text"], ["rebooked", "Rebooked"], ["waiting", "Waiting for reply"], ["notbooked", "Not booked"]];
const RT_LABEL = { "": "No status", contacted: "Contacted", reorder: "Reorder confirm", dontneed: "Don't need", rts: "RTS", rebooked: "Rebooked", waiting: "Waiting for reply", notbooked: "Not booked" };
/* ---------- Sheets tab ---------- */
const SH = { list: [], sid: "", tid: "", rows: [], q: "", limit: 300, sel: -1, q2: [], busy: false };
const shUser = () => { let u = ""; try { u = localStorage.getItem("shUser") || ""; } catch (e) {} return u || ($("#shUser") && $("#shUser").value.trim()) || "Someone"; };
const shCol = (i) => { let s = ""; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
const shWhen = (iso) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const shCur = () => { const s = SH.list.find((x) => x.id === SH.sid); return s ? { s, t: s.tabs.find((x) => x.id === SH.tid) } : { s: null, t: null }; };
function shSaveMsg(m) { $("#shSave").textContent = m; }
async function shCall(body) { shSaveMsg("Saving…"); try { const d = await post(Object.assign({ user: shUser() }, body)); shSaveMsg("Saved"); return d; } catch (e) { shSaveMsg("Not saved"); log(e.message); throw e; } }
async function ensureSheets() {
  try { $("#shUser").value = localStorage.getItem("shUser") || ""; } catch (e) {}
  try { const d = await post({ action: "sheet_list" }); SH.list = d.sheets; }
  catch (e) { $("#shInfo").textContent = "Couldn't open Sheets: " + e.message; return; }
  if (!SH.list.find((x) => x.id === SH.sid)) SH.sid = SH.list[0] ? SH.list[0].id : "";
  shDrawSel(); shOpenSheet(SH.sid);
}
function shDrawSel() { $("#shSel").innerHTML = SH.list.length ? SH.list.map((s) => '<option value="' + s.id + '"' + (s.id === SH.sid ? " selected" : "") + ">" + esc(s.name) + "</option>").join("") : '<option value="">No sheets yet</option>'; }
function shOpenSheet(id) {
  SH.sid = id; const s = SH.list.find((x) => x.id === id);
  if (!s) { $("#shTabs").innerHTML = ""; $("#shGrid").innerHTML = ""; $("#shInfo").textContent = "No sheets yet. Press New sheet, or Import from Google to copy one of your existing sheets."; return; }
  if (!s.tabs.find((x) => x.id === SH.tid)) SH.tid = s.tabs[0].id;
  $("#shLab").hidden = !s.source; $("#shKindSet").value = s.kind || ""; shDrawTabs(); shLoadTab();
}
function shDrawTabs() {
  const s = shCur().s; if (!s) return;
  $("#shTabs").innerHTML = s.tabs.map((t) => '<button type="button" data-t="' + t.id + '" class="' + (t.id === SH.tid ? "on" : "") + '">' + esc(t.name) + "</button>").join("") + '<button type="button" data-add="1">+</button>';
}
async function shLoadTab() {
  const c = shCur(); if (!c.t) return;
  $("#shGrid").innerHTML = '<tr><td class="empty">Loading…</td></tr>';
  try { const d = await post({ action: "sheet_get", sheet: SH.sid, tab: SH.tid }); SH.rows = d.rows; SH.limit = 300; SH.sel = -1; shRender(); shInfo(); }
  catch (e) { $("#shGrid").innerHTML = '<tr><td class="empty">' + esc(e.message) + "</td></tr>"; }
}
function shInfo() {
  const c = shCur(); if (!c.t) return;
  const e = c.t.editedAt ? c.t : c.s;
  $("#shInfo").textContent = SH.rows.length + " rows" + (e && e.editedAt ? " · Last edit: " + e.editedBy + ", " + shWhen(e.editedAt) : "");
}
function shRender() {
  const q = SH.q.trim().toLowerCase(); const w = SH.rows.reduce((m, r) => Math.max(m, r.length), 0) || 4;
  let idx = []; for (let i = 0; i < SH.rows.length; i++) { if (!q || SH.rows[i].some((v) => String(v).toLowerCase().includes(q))) idx.push(i); }
  const total = idx.length; idx = idx.slice(0, SH.limit);
  let h = '<thead><tr><th></th>'; for (let c = 0; c < w; c++) h += '<th data-ch="' + c + '">' + shCol(c) + "</th>"; h += "</tr></thead><tbody>";
  for (const i of idx) { const r = SH.rows[i]; h += '<tr><td class="rn' + (i === SH.sel ? " sel" : "") + '" data-rn="' + i + '">' + (i + 1) + "</td>"; for (let c = 0; c < w; c++) { const v = r[c] == null ? "" : String(r[c]); h += '<td contenteditable="plaintext-only" data-r="' + i + '" data-c="' + c + '"' + (q && v.toLowerCase().includes(q) ? ' class="hit"' : "") + ">" + esc(v) + "</td>"; } h += "</tr>"; }
  $("#shGrid").innerHTML = h + "</tbody>";
  shPaint();
  $("#shMore").innerHTML = total > idx.length ? '<button class="btn" id="shMoreBtn">Show ' + Math.min(500, total - idx.length) + " more (" + idx.length + " of " + total + ")</button>" : (q ? total + " matching rows" : "");
}
const shQueue = new Map(); let shTimer = null;
function shQueueEdit(r, c, v) {
  if (!SH.rows[r]) SH.rows[r] = []; while (SH.rows[r].length <= c) SH.rows[r].push("");
  if ((SH.rows[r][c] == null ? "" : String(SH.rows[r][c])) === v) return;
  SH.rows[r][c] = v; shQueue.set(r + ":" + c, { r, c, v }); clearTimeout(shTimer); shTimer = setTimeout(shFlush, 400); shSaveMsg("Unsaved…");
}
async function shFlush() {
  if (!shQueue.size) return; const edits = [...shQueue.values()]; shQueue.clear(); const sid = SH.sid, tid = SH.tid;
  try { const d = await shCall({ action: "sheet_edit", sheet: sid, tab: tid, edits }); const c = shCur(); if (c.t && d.editedAt) { c.t.editedAt = d.editedAt; c.t.editedBy = d.editedBy; c.s.editedAt = d.editedAt; c.s.editedBy = d.editedBy; shInfo(); } }
  catch (e) { edits.forEach((x) => shQueue.set(x.r + ":" + x.c, x)); }
}
function shMove(td, dr, dc) { const r = +td.dataset.r + dr, c = +td.dataset.c + dc; const n = document.querySelector('#shGrid td[data-r="' + r + '"][data-c="' + c + '"]'); if (n) { n.focus(); const s = getSelection(), g = document.createRange(); g.selectNodeContents(n); s.removeAllRanges(); s.addRange(g); } }
$("#shGrid").addEventListener("focusin", (e) => { const t = e.target; if (t.dataset && t.dataset.r) t.dataset.old = t.textContent; });
$("#shGrid").addEventListener("focusout", (e) => { const t = e.target; if (t.dataset && t.dataset.r && t.dataset.old !== undefined) { shQueueEdit(+t.dataset.r, +t.dataset.c, t.textContent.replace(/\r?\n$/, "")); } });
$("#shGrid").addEventListener("keydown", (e) => {
  const t = e.target; if (!t.dataset || !t.dataset.r) return;
  if (e.key === "Enter" && !e.altKey) { e.preventDefault(); shMove(t, e.shiftKey ? -1 : 1, 0); }
  else if (e.key === "Tab") { e.preventDefault(); shMove(t, 0, e.shiftKey ? -1 : 1); }
  else if (e.key === "Escape") { t.textContent = t.dataset.old || ""; t.blur(); }
  else if (e.key === "ArrowDown" && !e.altKey) { e.preventDefault(); shMove(t, 1, 0); }
  else if (e.key === "ArrowUp" && !e.altKey) { e.preventDefault(); shMove(t, -1, 0); }
});
$("#shGrid").addEventListener("paste", (e) => {
  const t = e.target; if (!t.dataset || !t.dataset.r) return;
  const txt = (e.clipboardData || window.clipboardData).getData("text"); if (!/[\t\n]/.test(txt.replace(/\n$/, ""))) return;
  e.preventDefault();
  const lines = txt.replace(/\r/g, "").replace(/\n$/, "").split("\n").map((l) => l.split("\t")); const r0 = +t.dataset.r, c0 = +t.dataset.c;
  lines.forEach((cells, i) => cells.forEach((v, j) => shQueueEdit(r0 + i, c0 + j, v)));
  shRender();
});
$("#shGrid").addEventListener("click", (e) => { const t = e.target; if (t.dataset && t.dataset.rn !== undefined) { SH.sel = +t.dataset.rn; document.querySelectorAll("#shGrid td.rn").forEach((x) => x.classList.toggle("sel", +x.dataset.rn === SH.sel)); } });
$("#shTabs").addEventListener("click", async (e) => {
  const b = e.target.closest("button"); if (!b) return; await shFlush();
  if (b.dataset.add) { const n = prompt("Name of the new tab"); if (n === null) return; try { const d = await shCall({ action: "sheet_tab_add", sheet: SH.sid, name: n }); const i = SH.list.findIndex((x) => x.id === SH.sid); SH.list[i] = d.sheet; SH.tid = d.sheet.tabs[d.sheet.tabs.length - 1].id; shDrawTabs(); shLoadTab(); } catch (x) {} return; }
  SH.tid = b.dataset.t; shDrawTabs(); shLoadTab();
});
$("#shTabs").addEventListener("dblclick", async (e) => {
  const b = e.target.closest("button[data-t]"); if (!b) return; const cur = shCur().s.tabs.find((x) => x.id === b.dataset.t);
  const act = prompt('Rename this tab (leave empty and press OK to keep it). Type DELETE to delete the tab.', cur.name); if (act === null) return;
  try {
    const d = act.trim() === "DELETE" ? await shCall({ action: "sheet_tab_delete", sheet: SH.sid, tab: b.dataset.t }) : await shCall({ action: "sheet_tab_rename", sheet: SH.sid, tab: b.dataset.t, name: act });
    const i = SH.list.findIndex((x) => x.id === SH.sid); SH.list[i] = d.sheet; if (!d.sheet.tabs.find((x) => x.id === SH.tid)) SH.tid = d.sheet.tabs[0].id; shDrawTabs(); shLoadTab();
  } catch (x) {}
});
$("#shSel").addEventListener("change", async () => { await shFlush(); SH.tid = ""; shOpenSheet($("#shSel").value); });
$("#shUser").addEventListener("change", () => { try { localStorage.setItem("shUser", $("#shUser").value.trim()); } catch (e) {} });
$("#shFind").addEventListener("input", () => { SH.q = $("#shFind").value; SH.limit = 300; shRender(); });
$("#shMore").addEventListener("click", (e) => { if (e.target.id === "shMoreBtn") { SH.limit += 500; shRender(); } });
$("#shReload").addEventListener("click", async () => { await shFlush(); await ensureSheets(); });
$("#shImpBtn").addEventListener("click", () => $("#shImp").classList.toggle("on"));
$("#shImpGo").addEventListener("click", async () => {
  const url = $("#shUrl").value.trim(); if (!url) return log("Paste the Google Sheet link first.");
  $("#shImpGo").disabled = true; shSaveMsg("Importing… this can take up to a minute for big sheets");
  try { const d = await shCall({ action: "sheet_import", url, name: $("#shImpName").value, kind: $("#shKind").value }); $("#shImp").classList.remove("on"); $("#shUrl").value = ""; $("#shImpName").value = ""; await ensureSheets(); SH.sid = d.sheet.id; SH.tid = ""; shDrawSel(); shOpenSheet(SH.sid); log("Imported " + d.sheet.name + " (" + d.sheet.tabs.length + " tabs)."); }
  catch (e) {} finally { $("#shImpGo").disabled = false; }
});
$("#shLab").addEventListener("click", async () => { try { const d = await shCall({ action: "sheet_relabel", sheet: SH.sid }); SH.list[SH.list.findIndex((x) => x.id === SH.sid)] = d.sheet; shDrawTabs(); log(d.renamed + " tabs renamed."); } catch (e) {} });
$("#shKindSet").addEventListener("change", async () => { try { const d = await shCall({ action: "sheet_kind", sheet: SH.sid, kind: $("#shKindSet").value }); SH.list = d.sheets; shDrawSel(); log($("#shKindSet").value ? "This sheet is now read by the " + $("#shKindSet").selectedOptions[0].textContent + "." : "This sheet is no longer used by a report."); } catch (e) { $("#shKindSet").value = (shCur().s || {}).kind || ""; } });
$("#shNew").addEventListener("click", async () => { const n = prompt("Name of the new sheet"); if (n === null) return; try { const d = await shCall({ action: "sheet_create", name: n }); SH.list.push(d.sheet); SH.sid = d.sheet.id; SH.tid = ""; shDrawSel(); shOpenSheet(SH.sid); } catch (e) {} });
$("#shRen").addEventListener("click", async () => { const c = shCur(); if (!c.s) return; const n = prompt("New name", c.s.name); if (n === null) return; try { const d = await shCall({ action: "sheet_rename", sheet: SH.sid, name: n }); SH.list[SH.list.findIndex((x) => x.id === SH.sid)] = d.sheet; shDrawSel(); } catch (e) {} });
$("#shDel").addEventListener("click", async () => { const c = shCur(); if (!c.s) return; if (prompt('This deletes the whole sheet "' + c.s.name + '" with all its tabs and history, and cannot be undone. Type DELETE to confirm.') !== "DELETE") return; try { await shCall({ action: "sheet_delete", sheet: SH.sid }); SH.sid = ""; await ensureSheets(); } catch (e) {} });
$("#shAddRow").addEventListener("click", async () => { await shFlush(); const at = SH.sel >= 0 ? SH.sel + 1 : SH.rows.length; try { await shCall({ action: "sheet_rows_add", sheet: SH.sid, tab: SH.tid, at, count: 1 }); const w = SH.rows.reduce((m, r) => Math.max(m, r.length), 4); SH.rows.splice(at, 0, Array(w).fill("")); SH.sel = at; SH.q = ""; $("#shFind").value = ""; SH.limit = Math.max(SH.limit, at + 20); shRender(); shInfo(); const n = document.querySelector('#shGrid td[data-r="' + at + '"][data-c="0"]'); if (n) { n.scrollIntoView({ block: "center" }); n.focus(); } } catch (e) {} });
$("#shDelRow").addEventListener("click", async () => { if (SH.sel < 0) return log("Click a row number first."); await shFlush(); if (!confirm("Delete row " + (SH.sel + 1) + "? You can bring it back from Edit history.")) return; try { await shCall({ action: "sheet_rows_delete", sheet: SH.sid, tab: SH.tid, at: SH.sel, count: 1 }); SH.rows.splice(SH.sel, 1); if (!SH.rows.length) SH.rows.push(["", "", "", ""]); SH.sel = -1; shRender(); shInfo(); } catch (e) {} });
$("#shHistBtn").addEventListener("click", async () => {
  const box = $("#shHist"); if (box.classList.toggle("on") === false) return; await shFlush();
  box.innerHTML = '<div class="hr">Loading…</div>';
  try {
    const d = await post({ action: "sheet_history", sheet: SH.sid });
    box.innerHTML = d.entries.length ? d.entries.map((x) => {
      let t = x.d || ""; if (x.k === "cell") t = shCol(x.c) + (x.r + 1) + ': "' + (x.o || "") + '" → "' + (x.n || "") + '"'; if (x.k === "paste") t = "pasted/edited " + x.n + " cells";
      return '<div class="hr"><span class="t">' + esc(shWhen(x.at)) + "</span><span class='d'><b>" + esc(x.u) + "</b> · " + esc(x.tn || "") + " · " + esc(t) + "</span>" + (["cell", "paste", "delrows"].includes(x.k) ? '<button class="btn" data-rev="' + esc(x.at) + '">Revert</button>' : "") + "</div>";
    }).join("") : '<div class="hr">No edits yet.</div>';
  } catch (e) { box.innerHTML = '<div class="hr">' + esc(e.message) + "</div>"; }
});
$("#shHist").addEventListener("click", async (e) => { const b = e.target.closest("button[data-rev]"); if (!b) return; if (!confirm("Put this change back the way it was?")) return; try { await shCall({ action: "sheet_revert", sheet: SH.sid, at: b.dataset.rev }); await ensureSheets(); $("#shHist").classList.remove("on"); } catch (x) {} });
/* range selection: drag, shift+click, row/column headers, copy, cut, delete, paste */
SH.rng = null; SH.anchor = null; SH.drag = false;
function shPaint() {
  document.querySelectorAll("#shGrid td.rs").forEach((x) => x.classList.remove("rs"));
  const g = SH.rng; if (!g) return;
  const r1 = Math.min(g.r1, g.r2), r2 = Math.max(g.r1, g.r2), c1 = Math.min(g.c1, g.c2), c2 = Math.max(g.c1, g.c2);
  document.querySelectorAll("#shGrid td[data-r]").forEach((x) => { const r = +x.dataset.r, c = +x.dataset.c; if (r >= r1 && r <= r2 && c >= c1 && c <= c2) x.classList.add("rs"); });
}
function shBox() { const g = SH.rng; return g ? { r1: Math.min(g.r1, g.r2), r2: Math.max(g.r1, g.r2), c1: Math.min(g.c1, g.c2), c2: Math.max(g.c1, g.c2) } : null; }
function shText(b) { const out = []; for (let r = b.r1; r <= b.r2; r++) { const row = []; for (let c = b.c1; c <= b.c2; c++) row.push(String((SH.rows[r] || [])[c] == null ? "" : SH.rows[r][c]).replace(/[\t\n\r]+/g, " ")); out.push(row.join("\t")); } return out.join("\n"); }
function shClearRange() { const b = shBox(); if (!b) return; for (let r = b.r1; r <= b.r2; r++) for (let c = b.c1; c <= b.c2; c++) if ((SH.rows[r] || [])[c]) shQueueEdit(r, c, ""); shRender(); shPaint(); }
function shSetRange(r1, c1, r2, c2) { SH.rng = { r1, c1, r2, c2 }; shPaint(); }
const shCell = (t) => t && t.closest ? t.closest("#shGrid td[data-r]") : null;
$("#shGrid").addEventListener("mousedown", (e) => {
  if (e.button !== 0) return; const td = shCell(e.target); if (!td) return;
  const r = +td.dataset.r, c = +td.dataset.c;
  if (e.shiftKey && SH.anchor) { e.preventDefault(); shSetRange(SH.anchor.r, SH.anchor.c, r, c); if (document.activeElement) document.activeElement.blur(); return; }
  SH.anchor = { r, c }; SH.drag = true; if (SH.rng) { SH.rng = null; shPaint(); }
});
$("#shGrid").addEventListener("mouseover", (e) => {
  if (!SH.drag) return; const td = shCell(e.target); if (!td || !SH.anchor) return;
  const r = +td.dataset.r, c = +td.dataset.c; if (r === SH.anchor.r && c === SH.anchor.c && !SH.rng) return;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  getSelection().removeAllRanges(); $("#shGrid").classList.add("dragging"); shSetRange(SH.anchor.r, SH.anchor.c, r, c);
});
document.addEventListener("mouseup", () => { SH.drag = false; const g = $("#shGrid"); if (g) g.classList.remove("dragging"); });
$("#shGrid").addEventListener("click", (e) => {
  const t = e.target;
  if (t.dataset && t.dataset.rn !== undefined) { const w = SH.rows.reduce((m, x) => Math.max(m, x.length), 1); SH.anchor = { r: +t.dataset.rn, c: 0 }; shSetRange(+t.dataset.rn, 0, +t.dataset.rn, w - 1); }
  else if (t.dataset && t.dataset.ch !== undefined) { SH.anchor = { r: 0, c: +t.dataset.ch }; shSetRange(0, +t.dataset.ch, Math.max(0, SH.rows.length - 1), +t.dataset.ch); }
});
const shOpen = () => { const p = $("#p-sheets"); return p && !p.hidden; };
const shEditing = () => { const a = document.activeElement; return a && a.dataset && a.dataset.r !== undefined; };
document.addEventListener("copy", (e) => { if (!shOpen() || !SH.rng || shEditing()) return; const b = shBox(); if (b.r1 === b.r2 && b.c1 === b.c2) return; e.clipboardData.setData("text/plain", shText(b)); e.preventDefault(); shSaveMsg("Copied " + (b.r2 - b.r1 + 1) + " × " + (b.c2 - b.c1 + 1) + " cells"); });
document.addEventListener("cut", (e) => { if (!shOpen() || !SH.rng || shEditing()) return; const b = shBox(); e.clipboardData.setData("text/plain", shText(b)); e.preventDefault(); shClearRange(); });
document.addEventListener("keydown", (e) => {
  if (!shOpen() || !SH.rng || shEditing()) return;
  if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); shClearRange(); }
  else if (e.key === "Escape") { SH.rng = null; shPaint(); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a") { e.preventDefault(); const w = SH.rows.reduce((m, x) => Math.max(m, x.length), 1); shSetRange(0, 0, SH.rows.length - 1, w - 1); }
});
document.addEventListener("paste", (e) => {
  if (!shOpen() || !SH.rng || shEditing()) return; const b = shBox();
  const txt = (e.clipboardData || window.clipboardData).getData("text"); if (!txt) return; e.preventDefault();
  const lines = txt.replace(/\r/g, "").replace(/\n$/, "").split("\n").map((l) => l.split("\t"));
  lines.forEach((cells, i) => cells.forEach((v, j) => shQueueEdit(b.r1 + i, b.c1 + j, v))); shRender(); shSetRange(b.r1, b.c1, b.r1 + lines.length - 1, b.c1 + Math.max(...lines.map((x) => x.length)) - 1);
});
window.addEventListener("beforeunload", () => { if (shQueue.size) shFlush(); });
/* ---------- COD payments tab ---------- */
const cp = { data: null, loading: false, view: "waiting", q: "" };
function cpDates(n) { $("#cpFrom").value = dashDay(n - 1); $("#cpTo").value = dashDay(0); }
cpDates(30);
function ensureCodPay() { if (!cp.data && !cp.loading) loadCodPay(); }
async function loadCodPay() {
  if (cp.loading) return;
  const from = $("#cpFrom").value, to = $("#cpTo").value || from; if (!from) return log("Pick a start date.");
  cp.loading = true; $("#cpRun").disabled = true;
  $("#cpBody").innerHTML = '<tr><td colspan="10" class="empty">Reading payments from TCS…</td></tr>';
  try {
    // TCS answers one request at a time, so the range is read in 10-day blocks first (each kept for 20 minutes), then shown.
    for (let i = 0; i < 12; i++) {
      const p = await post({ action: "cod_prepare", from, to });
      if (!p.missing) break;
      $("#cpBody").innerHTML = '<tr><td colspan="10" class="empty">Reading payments from TCS: ' + (p.blocks - p.missing) + " of " + p.blocks + " blocks done…</td></tr>";
    }
    cp.data = await post({ action: "cod_payments", from, to }); $("#cpMeta").textContent = cp.data.rows.length + " parcels booked " + from + " to " + to; renderCodPay(); }
  catch (e) { cp.data = null; $("#cpBody").innerHTML = '<tr><td colspan="10" class="empty">Couldn\'t load payments: ' + esc(e.message) + "</td></tr>"; }
  finally { cp.loading = false; $("#cpRun").disabled = false; }
}
function renderCodPay() {
  const d = cp.data; if (!d) return; const t = d.totals, q = cp.q.trim().toLowerCase();
  $("#cpSum").innerHTML = [
    ["Waiting for payment", t.waitingCount + " parcels" + (t.waitingAmount ? " · " + rs(t.waitingAmount) : ""), t.late ? t.late + " waiting 13+ days" : "", t.late ? "bad" : "wait"],
    ...(d.upcoming ? [["Next payment (~" + d.upcoming.expectedPay.slice(5) + ")", "~ " + rs(d.upcoming.estimatedDeposit), d.upcoming.parcels + " parcels, week " + d.upcoming.weekFrom.slice(5) + " to " + d.upcoming.weekTo.slice(5) + " so far", "ok"]] : []),
    ["Paid by TCS", t.paidCount + " parcels · " + rs(t.paidAmount), "", "ok"],
    ["Returned / in transit", t.returned + " / " + t.transit, "", ""],
    ...(t.noCodCount ? [["No COD to collect", t.noCodCount + " parcels", "booked by hand, left out of waiting", "wait"]] : []),
    ...(t.noTrackingCount ? [["No tracking history", t.noTrackingCount + " parcels", "left out of waiting", "wait"]] : []),
    ...(t.unchecked ? [["Not checked yet", t.unchecked + " parcels", "press Show payments again", ""]] : []),
    ["Charges", rs(Math.round(t.charges)), "withheld tax " + rs(Math.round(t.withheld)), ""],
  ].map(c => '<span class="chip ' + c[3] + '"><b>' + esc(c[0]) + "</b> " + esc(c[1]) + (c[2] ? " · " + esc(c[2]) : "") + "</span>").join("");
  const pick = (r) => cp.view === "all" || (cp.view === "waiting" && r.waiting) || (cp.view === "paid" && r.paid) || (cp.view === "returned" && r.group === "returned") || (cp.view === "nodispatch" && r.group === "nodispatch") || (cp.view === "nocod" && r.group === "nocod");
  const list = d.rows.filter(r => pick(r) && (!q || [r.cn, r.order, r.city].join(" ").toLowerCase().includes(q)));
  const pay = (r) => r.paid ? '<span class="wpill paid">Paid ' + esc(String(r.payDate).slice(0, 10)) + "</span>" : r.group === "nocod" ? '<span class="wpill" style="background:rgba(150,150,150,.25)">No COD</span>' : r.group === "nodispatch" ? '<span class="wpill" style="background:rgba(150,150,150,.25)">No tracking</span>' : r.waiting ? '<span class="wpill ' + r.band + '">Waiting ' + r.days + (r.days === 1 ? " day" : " days") + "</span>" : '<span class="sub">–</span>';
  const amt = (r) => r.paid ? rs(r.amountPaid) : r.cod != null ? "~ " + rs(r.cod) : '<span class="sub">not known</span>';
  $("#cpBody").innerHTML = list.length ? list.slice(0, 1500).map(r =>
    '<tr class="cp-' + esc(r.band || "") + '"><td><a href="https://www.tcsexpress.com/track/' + esc(r.cn) + '" target="_blank" rel="noopener">' + esc(r.cn) + "</a></td><td>" + esc(r.order || "–") + "</td><td>" + esc(r.booked) + "</td><td>" + esc(r.delivered || "–") + "</td><td>" + esc(r.city) + "</td><td>" + esc(r.status) + "</td><td>" + pay(r) + '</td><td class="num">' + amt(r) + '</td><td class="num">' + rs(r.charges) + "</td></tr>").join("")
    : '<tr><td colspan="10" class="empty">' + (d.rows.length ? "Nothing matches these filters." : "No parcels booked in this range.") + "</td></tr>";
  const up = d.upcoming ? '<tr style="font-style:italic"><td>~ ' + esc(d.upcoming.expectedPay) + " (expected)</td><td>" + esc(d.upcoming.weekFrom.slice(5)) + " to " + esc(d.upcoming.weekTo.slice(5)) + " (so far)</td>" + '<td class="num">' + d.upcoming.parcels + '</td><td class="num">' + rs(d.upcoming.cod) + '</td><td class="num">' + rs(Math.round(d.upcoming.charges)) + '</td><td class="num">' + rs(Math.round(d.upcoming.returnedCharges)) + '</td><td class="num">' + rs(Math.round(d.upcoming.tax)) + '</td><td class="num"><b>~ ' + rs(d.upcoming.estimatedDeposit) + "</b></td></tr>" + '<tr><td colspan="8" class="sub">Expected next payment: every delivered parcel TCS has not paid yet (' + d.upcoming.carriedOver + " carried over from the last billing week, " + d.upcoming.thisWeek + " delivered so far this week). The carried-over parcels' delivery charges were already deducted in the last payment, so only this week's deliveries are charged here" + (d.upcoming.unknownAmount ? "; " + d.upcoming.unknownAmount + " parcels without a known amount are left out" : "") + ". It grows as more parcels are delivered this week, and it is an estimate.</td></tr>" : "";
  $("#cpDays").innerHTML = d.payments.length ? up + d.payments.map(p => "<tr><td>" + esc(p.date) + "</td><td>" + (p.weekFrom ? esc(p.weekFrom.slice(5)) + " to " + esc(p.weekTo.slice(5)) : "–") + '</td><td class="num">' + p.parcels + '</td><td class="num">' + rs(p.amount) + '</td><td class="num">' + rs(Math.round(p.weekCharges != null ? p.weekCharges : p.charges)) + '</td><td class="num">' + rs(Math.round(p.returnedCharges || 0)) + '</td><td class="num">' + rs(Math.round(p.tax || 0)) + '</td><td class="num"><b>~ ' + rs(p.estimatedDeposit) + "</b></td></tr>").join("") + '<tr><td colspan="8" class="sub">Estimated deposit = COD paid, minus the delivery charges of every parcel delivered in that billing week (TCS deducts a parcel\'s charges in the week it was delivered, even when its COD is paid in a later payment), minus the charges on parcels returned that week, minus the two 2% taxes TCS withholds. It is an estimate, within about 1 to 3 percent of TCS\'s own weekly statement, because the TCS data does not say which returned parcels belong to which week. Returns booked before the first date of the range are not counted.</td></tr>' : '<tr><td colspan="8" class="empty">No payments yet in this range.</td></tr>';
}
document.querySelectorAll("#cpPreset button").forEach(b => b.onclick = () => { document.querySelectorAll("#cpPreset button").forEach(x => x.classList.toggle("on", x === b)); cpDates(+b.dataset.d); loadCodPay(); });
document.querySelectorAll("#cpView button").forEach(b => b.onclick = () => { cp.view = b.dataset.v; document.querySelectorAll("#cpView button").forEach(x => x.classList.toggle("on", x === b)); renderCodPay(); });
$("#cpRun").onclick = loadCodPay;
$("#cpSearch").oninput = () => { cp.q = $("#cpSearch").value; renderCodPay(); };
/* ---------- Shipper advice tab ---------- */
const ad = { data: null, loading: false };
function ensureAdvice() { if (!ad.data && !ad.loading) loadAdvice(); }
async function loadAdvice() {
  if (ad.loading) return; ad.loading = true; $("#adRefresh").disabled = true;
  $("#adBody").innerHTML = '<tr><td colspan="10" class="empty">Reading tickets from TCS…</td></tr>';
  try { ad.data = await post({ action: "advice_list" }); renderAdvice(); if (ad.data.warnings.length) log(ad.data.warnings.join("  ·  ")); }
  catch (e) { ad.data = null; $("#adBody").innerHTML = '<tr><td colspan="10" class="empty">Couldn\'t load tickets: ' + esc(e.message) + "</td></tr>"; }
  finally { ad.loading = false; $("#adRefresh").disabled = false; }
}
function renderAdvice() {
  const d = ad.data; if (!d) return; const rows = d.rows; $("#cAdvice").textContent = rows.length;
  const late = rows.filter(r => r.band === "bad").length;
  $("#adSum").innerHTML = '<span class="chip ' + (rows.length ? "bad" : "ok") + '"><b>' + rows.length + "</b> " + (rows.length === 1 ? "ticket" : "tickets") + " waiting for your advice</span>" + (late ? '<span class="chip bad">' + late + " waiting 4+ days</span>" : "");
  $("#adMeta").textContent = "Read from TCS " + new Date(d.pulledAt).toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" });
  $("#adBody").innerHTML = rows.length ? rows.map((r, i) =>
    '<tr class="ad-' + esc(r.band) + '"><td>' + esc(r.ticket) + "</td>" +
    '<td><a href="https://www.tcsexpress.com/track/' + esc(r.cn) + '" target="_blank" rel="noopener">' + esc(r.cn) + "</a>" + (r.order ? '<div class="sub">' + esc(r.order) + (r.storeLabel ? " · " + esc(r.storeLabel) : "") + "</div>" : '<div class="sub">no matching order</div>') + "</td>" +
    "<td>" + esc(r.customer || "–") + '<div class="sub"><a href="tel:' + esc(r.phone || r.cell) + '">' + esc(r.phone || r.cell) + "</a></div></td>" +
    "<td>" + esc(r.address || "–") + '<div class="sub">' + esc(r.city || r.destination) + (r.origin ? " · from " + esc(r.origin) : "") + "</div></td>" +
    "<td>" + esc(r.products || "–") + "</td>" +
    '<td class="num">' + (r.cod && r.cod.cod_amount != null ? rs(r.cod.cod_amount) : (typeof r.cod === "number" ? rs(r.cod) : "–")) + "</td>" +
    "<td>" + esc(r.status) + '<div class="sub">' + esc(r.remarks) + (r.when ? " · " + esc(r.when) : "") + "</div></td>" +
    '<td class="num">' + (r.days == null ? '<span class="sub">unknown</span>' : '<span class="wpill ' + esc(r.band) + '">' + (r.days === 0 ? "today" : r.days + (r.days === 1 ? " day" : " days")) + "</span>") + '</td><td><button class="btn" data-adans="' + i + '">Answer…</button></td></tr>').join("")
    : '<tr><td colspan="10" class="empty">No tickets are waiting for your advice.</td></tr>';
  document.querySelectorAll("[data-adans]").forEach(b => b.onclick = () => adOpen(+b.dataset.adans));
  $("#adActs").innerHTML = d.actions.map(a => "<p><b>" + esc(a.name) + "</b>" + (a.details.length ? ": " + a.details.map(x => esc(x.name)).join(", ") : "") + "</p>").join("");
}
let adSel = null;
function adAddrShow() { const v = $("#adFAns").value; $("#adFAddrRow").hidden = !(v === "edited" || v === "new"); $("#adFAddrRow").style.display = $("#adFAddrRow").hidden ? "none" : "block"; }
function adOpen(i) {
  const r = ad.data && ad.data.rows[i]; if (!r) return; adSel = r;
  $("#adFTitle").textContent = "Answer ticket " + r.ticket + " for parcel " + r.cn + (r.order ? " (" + r.order + (r.customer ? ", " + r.customer : "") + ")" : "");
  $("#adFAns").value = ""; $("#adFAddr").value = r.address || ""; $("#adFPhone").value = ""; $("#adFRem").value = ""; $("#adFMsg").textContent = "";
  adAddrShow(); $("#adFormBox").hidden = false; $("#adFormBox").scrollIntoView({ block: "center" });
}
$("#adFAns").onchange = adAddrShow;
$("#adFCancel").onclick = () => { $("#adFormBox").hidden = true; adSel = null; };
$("#adFSend").onclick = async () => {
  const r = adSel; if (!r) return; const ans = $("#adFAns").value; if (!ans) return ($("#adFMsg").textContent = "Choose an answer first.");
  const label = $("#adFAns").selectedOptions[0].textContent;
  if (!confirm("Send this answer to TCS?\n\nTicket " + r.ticket + " · parcel " + r.cn + "\n" + label + "\n\nTCS will act on it and it cannot be undone from here.")) return;
  $("#adFSend").disabled = true; $("#adFMsg").textContent = "Sending to TCS…";
  try {
    const d = await post({ action: "advice_answer", cn: r.cn, ticket: r.ticket, answer: ans, address: $("#adFAddr").value, phone: $("#adFPhone").value, remarks: $("#adFRem").value, confirm: true });
    $("#adFMsg").textContent = "Sent: " + d.answer + ". TCS replied: " + JSON.stringify(d.response).slice(0, 160);
    log("Answer sent to TCS for ticket " + r.ticket + ": " + d.answer);
    ad.data = null; setTimeout(() => { $("#adFormBox").hidden = true; loadAdvice(); }, 1800);
  } catch (e) { $("#adFMsg").textContent = "Not sent: " + e.message; }
  finally { $("#adFSend").disabled = false; }
};
$("#adRefresh").onclick = loadAdvice;
showTab(["dashboard", "waiting", "problems", "abandoned", "marketing", "blocked", "delivery", "total", "stock", "sales", "waord", "returns", "sheets", "codpay", "advice", "setup", "connections", "appearance", "menu"].includes(location.hash.slice(1)) && !(location.hash === "#menu" && !smallMQ()) ? location.hash.slice(1) : (smallMQ() ? "dashboard" : "waiting"));

/* ---------- WhatsApp setup popover ---------- */
$("#waOpen").onclick = (e) => { e.stopPropagation(); const open = $("#waPanel").classList.toggle("open"); $("#waOpen").setAttribute("aria-expanded", String(open)); };
document.addEventListener("click", (e) => { if (!$("#waPanel").contains(e.target) && e.target !== $("#waOpen")) { $("#waPanel").classList.remove("open"); $("#waOpen").setAttribute("aria-expanded", "false"); } });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#waPanel").classList.remove("open"); });
async function waCall(body, fmt) {
  $("#waOut").textContent = "Working…";
  try { const d = await post(body); $("#waOut").textContent = fmt ? fmt(d) : JSON.stringify(d.phone || d, null, 2); }
  catch (e) { $("#waOut").textContent = "Couldn't complete: " + e.message; }
}
$("#waStatus").onclick = () => waCall({ action: "wa_status" }, (d) => {
  const p = d.phone || {};
  return [p.verified_name + "  " + p.display_phone_number, "Status: " + p.status, "Display name: " + p.name_status, "Quality: " + p.quality_rating].join("\n");
});
$("#waTpl").onclick = () => waCall({ action: "wa_templates" }, (d) => (d.templates || []).filter(t => t.name.startsWith("ch_")).map(t => t.name + ": " + t.status).join("\n"));
$("#waTplNew").onclick = () => waCall({ action: "wa_templates_create" }, (d) => (d.templates || []).map(t => t.name + ": " + (t.ok ? "submitted (" + (t.status || "pending") + ")" : /exist|duplicate|already/i.test(t.error) ? "already exists" : t.error)).join("\n"));
$("#codFix").onclick = async () => {
  $("#waOut").textContent = "Checking…";
  try {
    const d = await post({ action: "cod_fix" });
    const list = d.rows.map(r => r.error ? r.store + ": " + r.error : r.name + " " + r.customer + " · Rs " + r.cod.toLocaleString("en-PK") + " · " + r.action).join("\n");
    $("#waOut").textContent = d.affected + " customer(s) got the wrong Rs 0 message.\n" + list;
    if (!d.toSend) return;
    if (!confirm("Send the correction message to " + d.toSend + " customer(s) with the correct COD amount?")) return;
    $("#waOut").textContent = "Sending…";
    const r = await post({ action: "cod_fix", send: true });
    $("#waOut").textContent = r.rows.map(x => x.error ? x.store + ": " + x.error : x.name + " " + x.customer + " · Rs " + x.cod.toLocaleString("en-PK") + " · " + x.action).join("\n");
  } catch (e) { $("#waOut").textContent = "Couldn't complete: " + e.message; }
};
$("#waReg").onclick = () => {
  const pin = $("#waPin").value.trim();
  if (!/^\d{6}$/.test(pin)) return ($("#waOut").textContent = "Enter the 6-digit PIN.");
  $("#waPin").value = "";
  waCall({ action: "wa_register", pin }, (d) => d.register ? "Number registered." : JSON.stringify(d, null, 2));
};

/* ---------- switches ---------- */
function setSwitch(el, on) { el.setAttribute("aria-checked", String(!!on)); }
$("#waSw").onclick = async () => {
  const want = !state.waOn;
  if (want && !confirm("Turn on WhatsApp messages? Customers get order confirmations, dispatch updates and delivery updates.")) return;
  try { const d = await post({ action: "wa_toggle", value: want }); state.waOn = d.waOn; renderWaiting(); log(d.waOn ? "WhatsApp messages turned on." : "WhatsApp messages turned off."); }
  catch (e) { log("Couldn't change WhatsApp messages: " + e.message); }
};
$("#auto").onclick = async () => {
  const want = !state.auto;
  if (want && !confirm("Turn on auto-book? New orders are booked on TCS automatically" + (state.waOn ? " once the customer confirms on WhatsApp." : " as soon as they come in."))) return;
  try { const d = await post({ action: "auto", value: want }); state.auto = d.auto; renderWaiting(); log(d.auto ? "Auto-book turned on." : "Auto-book turned off."); }
  catch (e) { log("Couldn't change auto-book: " + e.message); }
};

$("#webSw").onclick = async () => {
  const want = !state.webBlock;
  if (!want && !confirm("Turn off website blocking? Blocked devices will be able to check out again until you turn it back on.")) return;
  try { const d = await post({ action: "web_block", value: want }); state.webBlock = d.webBlock; setSwitch($("#webSw"), d.webBlock); log(d.webBlock ? "Website blocking turned on." : "Website blocking turned off. Nobody is blocked on the website now."); }
  catch (e) { log("Couldn't change website blocking: " + e.message); }
};

/* ---------- waiting to book ---------- */
let storeFilter = "all";
try { storeFilter = localStorage.getItem("tcsStoreFilter") || "all"; } catch (e) {}
$("#storeFilter").value = storeFilter;
$("#storeFilter").onchange = () => {
  storeFilter = $("#storeFilter").value;
  try { localStorage.setItem("tcsStoreFilter", storeFilter); } catch (e) {}
  $("#all").checked = false; renderWaiting();
};
// Order date filter (Pakistan dates). Default: all time.
const pkDay = (iso) => new Date(Date.parse(iso) + 5 * 3600e3).toISOString().slice(0, 10);
const addDays = (iso, n) => new Date(Date.parse(iso + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);
let dateMode = "all";
function dateRange() {
  const m = dateMode, today = pkDay(new Date().toISOString());
  if (m === "today") return [today, today];
  if (m === "yest") return [addDays(today, -1), addDays(today, -1)];
  if (m === "dby") return [addDays(today, -2), addDays(today, -2)];
  if (m === "custom") return [$("#wFrom").value || "", $("#wTo").value || ""];
  return ["", ""];
}
function visiblePending() {
  const [a, b] = dateRange();
  return state.pending.filter(o => (storeFilter === "all" || o.store === storeFilter) && (!a || (o.createdAt && pkDay(o.createdAt) >= a)) && (!b || (o.createdAt && pkDay(o.createdAt) <= b)));
}
{ const t = pkDay(new Date().toISOString()), x = addDays(t, -2); $("#dbyBtn").textContent = new Date(x + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }); $("#dbyBtn").setAttribute("data-tip", "Orders placed the day before yesterday"); }
$("#dateSeg").onclick = (e) => {
  const b = e.target.closest && e.target.closest("button[data-d]"); if (!b) return;
  dateMode = b.dataset.d;
  document.querySelectorAll("#dateSeg button").forEach(x => x.classList.toggle("on", x === b));
  $("#dateCustom").hidden = dateMode !== "custom";
  if (dateMode === "custom" && !$("#wFrom").value && !$("#wTo").value) { const t = pkDay(new Date().toISOString()); $("#wFrom").value = addDays(t, -6); $("#wTo").value = t; }
  $("#all").checked = false; renderWaiting();
};
$("#resendConf").onclick = async () => {
  const from = prompt("Resend the WhatsApp confirmation to waiting orders from this order number onward (for example 52057). WhatsApp orders and orders that already replied are skipped:", "52057");
  if (!from) return; const n = Number(String(from).replace(/\D/g, "")); if (!n) return log("Enter an order number like 52057.");
  const list = state.pending.filter(o => (Number(String(o.name).replace(/\D/g, "")) || 0) >= n && o.wa !== "confirmed" && o.wa !== "cancelled").sort((a, b) => (Number(String(a.name).replace(/\D/g, "")) || 0) - (Number(String(b.name).replace(/\D/g, "")) || 0));
  if (!list.length) return log("No waiting orders from #" + n + " onward need a confirmation.");
  if (!confirm("Send the WhatsApp confirmation again to " + list.length + " waiting order" + (list.length === 1 ? "" : "s") + " (#" + n + " onward)? Orders placed on WhatsApp are skipped automatically.")) return;
  $("#resendConf").disabled = true; let ok = 0, skip = 0, fail = 0;
  for (const o of list) {
    log("Resending confirmations… " + (ok + skip + fail) + " of " + list.length);
    try { const d = await post({ action: "wa_confirm_send", id: o.id, force: true }); if (d.sent) { ok++; o.wa = "sent"; } else skip++; }
    catch (e) { fail++; log("Couldn't send to " + o.name + ": " + e.message); if (fail >= 3) break; }
  }
  $("#resendConf").disabled = false; renderWaiting();
  log(ok + " confirmation" + (ok === 1 ? "" : "s") + " sent" + (skip ? ", " + skip + " skipped (WhatsApp orders or already answered)" : "") + (fail ? ", " + fail + " failed" : "") + ".");
};
$("#wFrom").onchange = $("#wTo").onchange = () => { $("#all").checked = false; renderWaiting(); };
const cityVal = (code, name) => code ? code + "|" + name : "";
function cityOptions(sel) {
  return '<option value="">Pick city</option>' + state.cities.map(c => { const v = cityVal(c.code, c.name); return '<option value="' + esc(v) + '"' + (v === sel ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("");
}
function cityFor(o) { const s = document.querySelector('select[data-id="' + CSS.escape(o.id) + '"]'); return s ? s.value : cityVal(o.city_code, o.city_name); }
function ready(o) {
  if (o.processing || !cityFor(o) || o.issues.filter(i => !i.startsWith("City")).length) return false;
  if (o.wa === "cancelled") return false;
  if (state.waOn && $("#onlyConf").checked && o.wa !== "confirmed") return false;
  return true;
}
function storeBadge(o) {
  if (!state.stores || state.stores.length < 2 || !o.store) return "";
  return '<span class="badge store-' + esc(o.store) + '">' + esc(o.storeLabel || o.store) + "</span>";
}
function waChip(o) {
  if (o.wa === "confirmed") return '<span class="chip ok">Confirmed</span>';
  if (o.wa === "cancelled") return '<span class="chip bad">Customer cancelled</span>';
  if (o.wa === "sent") return '<span class="chip wait">Awaiting reply</span> <button class="link" data-resend="' + esc(o.id) + '" data-tip="The first message may not have arrived. Send it again.">Resend</button>';
  return state.waOn ? '<button class="link" data-conf="' + esc(o.id) + '">Send confirmation</button>' : "";
}
function summaryHtml(p, readyN, cod) {
  return "<strong>" + readyN + "</strong> ready to push · " + (p.length - readyN) + " waiting on confirmation or details · " + rs(cod) + " COD" +
    (p.length !== state.pending.length ? " · showing " + p.length + " of " + state.pending.length + " orders" : "");
}
function phoneKey(v) { const d = String(v || "").replace(/\D/g, ""); return d.length >= 10 ? d.slice(-10) : ""; }
function dupMap() {
  const g = {};
  state.pending.forEach(o => { const k = phoneKey(o.phone); if (k) (g[k] = g[k] || []).push(o); });
  const m = {};
  Object.keys(g).forEach(k => { if (g[k].length > 1) g[k].forEach(o => { m[o.id] = g[k].filter(x => x.id !== o.id).map(x => x.name); }); });
  return m;
}
function dupTail(p) {
  const d = dupMap(), n = p.filter(o => d[o.id]).length;
  return n ? ' · <strong style="color:var(--rust)">' + n + " duplicate orders</strong>" : "";
}
function renderWaiting() {
  setSwitch($("#auto"), state.auto); setSwitch($("#waSw"), state.waOn);
  $("#onlyConfWrap").hidden = !state.waOn; $("#resendConf").hidden = !state.waOn;
  const p = visiblePending(); const dups = dupMap();
  const readyN = p.filter(ready).length;
  const cod = p.reduce((s, o) => s + (o.cod || 0), 0);
  $("#cWaiting").textContent = state.pending.length;
  $("#storeFilter").hidden = !(state.stores && state.stores.length > 1);
  $("#summary").innerHTML = summaryHtml(p, readyN, cod) + dupTail(p);
  $("#pending").innerHTML = p.length ? p.map(o => {
    const other = o.issues.filter(i => !i.startsWith("City"));
    const fuzzy = o.city_match && !["exact", "alias", "manual"].includes(o.city_match);
    const dp = dups[o.id];
    return '<tr data-row="' + esc(o.id) + '"' + (dp ? ' class="dup"' : "") + ">" +
      '<td><input type="checkbox" class="sel" value="' + esc(o.id) + '"' + (o.processing ? " disabled" : "") + ' aria-label="Select ' + esc(o.name) + '"></td>' +
      '<td><span class="order">' + esc(o.name) + "</span>" + storeBadge(o) + '<div class="sub">' + when(o.createdAt) + "</div>" + (dp ? '<div><span class="chip bad">Duplicate</span></div><div class="sub dupnote">Same number as ' + dp.map(esc).join(", ") + "</div>" : "") + "</td>" +
      "<td>" + esc(o.customer) + '<div class="sub">' + esc(o.phone) + '</div><div class="sub">' + esc(o.address) + "</div></td>" +
      '<td><select data-id="' + esc(o.id) + '" class="' + (o.city_code ? (fuzzy ? "fuzzy" : "") : "bad") + '" aria-label="TCS city">' + cityOptions(cityVal(o.city_code, o.city_name)) + "</select>" +
        '<div class="sub">Typed: ' + esc(o.city_input) + (fuzzy ? ' <span class="flag">Check city</span>' : "") + "</div></td>" +
      '<td class="num">' + (o.prepaid ? '<span class="prepaid">Prepaid</span>' : rs(o.cod)) + "</td>" +
      "<td>" + esc(o.products) + '<div class="sub">' + esc(o.payment) + "</div></td>" +
      '<td class="status">' + waChip(o) +
        (o.processing ? '<span class="chip wait">Booking…</span>' : "") + (o.failed ? '<span class="chip bad">Last push failed</span>' : "") +
        other.map(i => '<span class="chip bad">' + esc(i) + "</span>").join("") + (!o.city_code ? '<span class="chip bad">Pick city</span>' : "") +
        (o.processing || o.wa === "confirmed" ? "" : '<div><button class="link danger" data-cancel="' + esc(o.id) + '" data-name="' + esc(o.name) + '">Cancel &amp; restock</button></div>') + "</td>" +
      "</tr>";
  }).join("") : '<tr><td colspan="7" class="empty">' + ((storeFilter !== "all" || dateMode !== "all") && state.pending.length ? "No waiting orders match this " + (storeFilter !== "all" ? "store" : "date range") + (storeFilter !== "all" && dateMode !== "all" ? " and date range" : "") + "." : "No orders waiting. New orders from your stores appear here.") + "</td></tr>";
  document.querySelectorAll("select[data-id]").forEach(s => s.onchange = () => { s.classList.toggle("bad", !s.value); s.classList.remove("fuzzy"); const f = s.parentElement.querySelector(".flag"); if (f) f.remove(); renderSummaryOnly(); });
  document.querySelectorAll(".sel").forEach(c => c.onchange = updateSel);
  document.querySelectorAll("[data-conf]").forEach(b => b.onclick = async () => {
    b.disabled = true; b.textContent = "Sending…";
    try { const d = await post({ action: "wa_confirm_send", id: b.dataset.conf }); b.outerHTML = d.sent ? '<span class="chip wait">Awaiting reply</span>' : '<span class="chip bad">' + esc(d.error || d.skipped || "Not sent") + "</span>"; }
    catch (e) { b.textContent = "Couldn't send: " + e.message; }
  });
  document.querySelectorAll("[data-resend]").forEach(b => b.onclick = async () => {
    b.disabled = true; b.textContent = "Sending…";
    try { const d = await post({ action: "wa_confirm_send", id: b.dataset.resend, force: true }); b.outerHTML = d.sent ? '<span class="chip ok">Sent again</span>' : '<span class="chip bad">' + esc(d.error || d.skipped || "Not sent") + "</span>"; }
    catch (e) { b.textContent = "Couldn't send: " + e.message; }
  });
  document.querySelectorAll("[data-cancel]").forEach(b => b.onclick = async () => {
    if (!confirm("Cancel order " + b.dataset.name + " as a FAKE order?\n\nStock goes back to inventory, the customer is not emailed, and this can't be undone.")) return;
    b.disabled = true; b.textContent = "Cancelling…";
    try {
      const d = await post({ action: "cancel_fake", id: b.dataset.cancel });
      if (!d.ok) throw new Error(d.error || "Not cancelled");
      state.pending = state.pending.filter(x => x.id !== b.dataset.cancel);
      renderWaiting();
      const blk = d.block && d.block.blocked ? " Their device is now blocked on the website." : "";
      log("Order " + (d.name || b.dataset.name) + " cancelled as fake order and restocked." + blk);
      if (blk) post({ action: "blocked_list" }).then(r => { state.blocked = r.rows; renderBlocked(); }).catch(() => {});
    } catch (e) { b.disabled = false; b.textContent = "Cancel & restock"; log("Couldn't cancel " + b.dataset.name + ": " + e.message); }
  });
  updateSel();
}
function renderSummaryOnly() {
  const p = visiblePending(); const readyN = p.filter(ready).length; const cod = p.reduce((s, o) => s + (o.cod || 0), 0);
  $("#summary").innerHTML = summaryHtml(p, readyN, cod) + dupTail(p);
}
$("#onlyConf").onchange = renderSummaryOnly;
function updateSel() { $("#pushSel").disabled = !document.querySelectorAll(".sel:checked").length; }
$("#all").onchange = (e) => { document.querySelectorAll(".sel:not(:disabled)").forEach(c => c.checked = e.target.checked); updateSel(); };

async function push(ids) {
  if (!ids.length) return log("Nothing ready to push.");
  if (!confirm("Book " + ids.length + " order(s) on TCS? They'll be marked fulfilled and paid in Shopify, and customers get their tracking number.")) return;
  ["#pushSel", "#pushAll", "#refresh"].forEach(s => $(s).disabled = true);
  let ok = 0, fail = 0;
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]; const o = state.pending.find(x => x.id === id);
    log("Booking " + (i + 1) + " of " + ids.length + ": " + (o ? o.name : id));
    const cell = document.querySelector('tr[data-row="' + CSS.escape(id) + '"] .status');
    try {
      const d = await post({ action: "push", id, city: cityFor(o) });
      if (d.ok) { ok++; if (cell) cell.innerHTML = '<span class="chip ok">' + (d.cn ? "Booked · CN " + esc(d.cn) : esc(d.skipped || "Done")) + "</span>" + (d.warning ? '<span class="chip bad">' + esc(d.warning) + "</span>" : ""); }
      else { fail++; if (cell) cell.innerHTML = '<span class="chip bad">' + esc(d.error || "Failed") + "</span>"; }
    } catch (e) { fail++; if (cell) cell.innerHTML = '<span class="chip bad">' + esc(e.message) + "</span>"; }
  }
  log(ok + " booked" + (fail ? ", " + fail + " failed (see the red notes)" : "") + ". Refreshing…");
  ["#pushSel", "#pushAll", "#refresh"].forEach(s => $(s).disabled = false);
  setTimeout(loadAll, fail ? 4000 : 1500);
}
$("#pushSel").onclick = () => push([...document.querySelectorAll(".sel:checked")].map(c => c.value));
$("#pushAll").onclick = () => push(visiblePending().filter(ready).map(o => o.id));

/* ---------- abandoned carts ---------- */
function ensureAband() { if (!ab.data && !ab.loading) loadAband(); }
async function loadAband() {
  if (ab.loading) return;
  const from = $("#abFrom").value, to = $("#abTo").value;
  ab.loading = true; $("#abRun").disabled = true;
  $("#abBody").innerHTML = '<tr><td colspan="5" class="empty">Loading abandoned carts…</td></tr>';
  try {
    ab.data = await post({ action: "abandoned", from, to });
    if (!from) $("#abFrom").value = ab.data.from; if (!to) $("#abTo").value = ab.data.to;
    if (ab.data.warnings.length) log(ab.data.warnings.join("  ·  "));
    renderAband(); loadAbStats(from, to);
  } catch (e) { ab.data = null; $("#abBody").innerHTML = '<tr><td colspan="5" class="empty">Couldn\'t load abandoned carts: ' + esc(e.message) + "</td></tr>"; }
  finally { ab.loading = false; $("#abRun").disabled = false; }
}
function renderAband() {
  if (!ab.data) return;
  const all = ab.data.rows, open = all.filter(r => !r.handled);
  $("#cAband").textContent = open.length;
  const list = $("#abHidden").checked ? all : open;
  const od = open.filter(r => r.ordered).length;
  $("#abMeta").textContent = open.length + " to follow up · " + (all.length - open.length) + " handled" + (od ? " · " + od + " already ordered (no offer will be sent)" : "");
  $("#abBody").innerHTML = list.length ? list.map(r =>
    '<tr' + (r.ordered ? ' class="dup"' : "") + '><td><strong>' + esc(r.name) + "</strong>" + storeBadge(r) + '<div class="sub">' + esc(r.city) + "</div>" + (r.ordered ? '<div><span class="chip bad">Already ordered</span></div><div class="sub dupnote">Order ' + esc(r.ordered) + " from the same number or email</div>" : "") + "</td>" +
    "<td>" + (r.phone ? '<a href="tel:' + esc(r.phone) + '">' + esc(r.phone) + "</a>" + (r.wa ? ' · <a href="https://wa.me/92' + esc(r.wa.slice(1)) + '" target="_blank" rel="noopener">WhatsApp</a>' : "") : "") + (r.email ? '<div class="sub"><a href="mailto:' + esc(r.email) + '">' + esc(r.email) + "</a></div>" : "") + "</td>" +
    "<td>" + esc(r.items || "No items") + '<div class="sub">Rs ' + esc(r.amount) + (r.url ? ' · <a href="' + esc(r.url) + '" target="_blank" rel="noopener">Checkout link</a>' : "") + "</div></td>" +
    "<td>" + when(r.createdAt) + "</td>" +
    "<td>" + (r.offered ? '<span class="chip wait" data-tip="10% offer sent on WhatsApp">Offer sent</span> ' : (r.wa && !r.handled && !r.ordered ? '<button class="btn" data-aboffer="' + esc(r.id) + '">Send 10% offer</button> ' : "")) + (r.handled ? '<span class="chip ok">Handled</span>' : '<button class="btn" data-abdone="' + esc(r.id) + '">Mark done</button>') + "</td></tr>").join("")
    : '<tr><td colspan="5" class="empty">No abandoned carts with contact details in this range.</td></tr>';
  document.querySelectorAll("[data-aboffer]").forEach(b => b.onclick = async () => {
    if (!confirm("Send this customer a WhatsApp message with a one-time 10% discount link?")) return;
    b.disabled = true;
    try { await post({ action: "abandoned_offer", id: b.dataset.aboffer }); const r = ab.data.rows.find(x => x.id === b.dataset.aboffer); if (r) { r.offered = new Date().toISOString(); r.handled = true; } log("Offer sent and marked done."); renderAband(); }
    catch (e) { b.disabled = false; log("Couldn't send the offer: " + e.message); }
  });
  document.querySelectorAll("[data-abdone]").forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { await post({ action: "abandoned_handled", id: b.dataset.abdone }); const r = ab.data.rows.find(x => x.id === b.dataset.abdone); if (r) r.handled = true; renderAband(); }
    catch (e) { b.disabled = false; log("Couldn't mark done: " + e.message); }
  });
  if (typeof renderStuck === "function") renderStuck();
}
async function loadAbStats(from, to) {
  $("#abStats").innerHTML = '<p class="note">Checking how many offers worked…</p>';
  try {
    const d = await post({ action: "abandoned_stats", from: from || ab.data.from, to: to || ab.data.to });
    const rows = d.orders.map(o => "<tr><td><strong>" + esc(o.name) + "</strong><div class=\"sub\">" + esc(o.store) + "</div></td><td>" + esc(o.customer) + "</td><td>" + when(o.at) + '</td><td class="n">' + rs(o.amount) + '</td><td class="n">' + rs(o.discount) + "</td></tr>").join("");
    $("#abStats").innerHTML = '<div class="tbox"><h3>How the 10% offers worked (' + esc(d.from) + " to " + esc(d.to) + ")</h3>" +
      '<table><tr><td>Offers sent</td><td class="n">' + d.sent + "</td></tr><tr><td>Carts recovered (ordered with their code)</td><td class=\"n\"><strong>" + d.recovered + "</strong>" + (d.rate == null ? "" : " (" + d.rate + "%)") + "</td></tr><tr><td>Sales recovered</td><td class=\"n\"><strong>" + rs(d.revenue) + "</strong></td></tr><tr><td>Discount given</td><td class=\"n\">" + rs(d.discount) + "</td></tr></table>" +
      (d.sent ? '<p class="sub">Counts offers sent in this date range. Cancelled orders are not counted. An offer only counts when the customer orders with the code we sent.</p>' : '<p class="sub">No offers sent in this date range yet.</p>') +
      (rows ? '<table style="margin-top:8px"><tr><th>Order</th><th>Customer</th><th>Placed</th><th class="n">Total</th><th class="n">Discount</th></tr>' + rows + "</table>" : "") + "</div>";
  } catch (e) { $("#abStats").innerHTML = '<p class="note">Couldn\'t load offer results: ' + esc(e.message) + "</p>"; }
}
{ const t = new Date(Date.now() + 5 * 3600e3); $("#abTo").value = t.toISOString().slice(0, 10); $("#abFrom").value = new Date(t - 6 * 86400000).toISOString().slice(0, 10); }
$("#abRun").onclick = loadAband;
$("#abAll").onclick = async () => {
  if (!ab.data) return log("Press Show first.");
  const todo = ab.data.rows.filter(r => r.wa && !r.offered && !r.handled && !r.ordered);
  if (!todo.length) return log("Nobody left to message: every cart with a mobile number has been messaged or marked done.");
  if (!confirm("Send the WhatsApp 10% offer to " + todo.length + " customer" + (todo.length === 1 ? "" : "s") + "? Each one gets their own one-time code and is marked done after the message is sent.")) return;
  $("#abAll").disabled = true; let ok = 0, fail = 0, streak = 0;
  for (const r of todo) {
    log("Sending offers… " + (ok + fail) + " of " + todo.length);
    try { await post({ action: "abandoned_offer", id: r.id }); r.offered = new Date().toISOString(); r.handled = true; ok++; streak = 0; }
    catch (e) { fail++; streak++; log("Couldn't send to " + r.name + ": " + e.message); if (streak >= 3) { log("Stopped after 3 failures in a row. " + ok + " sent."); break; } }
  }
  $("#abAll").disabled = false; renderAband();
  log(ok + " offer" + (ok === 1 ? "" : "s") + " sent and marked done" + (fail ? ", " + fail + " failed (still in the list)" : "") + ".");
};
$("#abTest").onclick = async () => {
  const row = ab.data && ab.data.rows.find(r => !r.handled && !r.offered && r.wa) || ab.data && ab.data.rows.find(r => r.wa);
  if (!row) return log("There is no cart with a phone number to use for the test.");
  const to = prompt("Your own WhatsApp number (03XX XXXXXXX). The test message uses the cart of " + row.name + " but is sent only to you:"); if (!to) return;
  try { const r = await post({ action: "abandoned_offer", id: row.id, testTo: to }); log("Test sent to " + r.to + ". Link: " + r.link); }
  catch (e) { log("Couldn't send the test: " + e.message); }
};
$("#abHidden").onchange = renderAband;

/* ---------- marketing workflow: all orders, grouped into customers ---------- */
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function idb(mode, fn) {
  return new Promise((resolve) => {
    try {
      const q = indexedDB.open("tcs-marketing", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("kv");
      q.onerror = () => resolve(null);
      q.onsuccess = () => {
        try { const t = q.result.transaction("kv", mode), r = fn(t.objectStore("kv")); t.oncomplete = () => resolve(r && r.result !== undefined ? r.result : null); t.onerror = () => resolve(null); } catch (e) { resolve(null); }
      };
    } catch (e) { resolve(null); }
  });
}
function idbGet() { return idb("readonly", s => s.get("data")); }
function idbPut(v) { return idb("readwrite", s => s.put(v, "data")); }

async function ensureMarketing() {
  if (mk.loaded || mk.loading) return;
  mk.loaded = true;
  const d = await idbGet();
  loadMkOffers();
  if (d && d.rows && d.rows.length) { mk.rows = d.rows; mk.at = d.at; mk.excluded = d.excluded || 0; mkReady(); }
  else { $("#mkBody").innerHTML = '<tr><td class="empty">No orders loaded yet. Press "Refresh orders from Shopify" to load them (takes a few minutes the first time).</td></tr>'; $("#mkMeta").textContent = ""; }
}
function mkMsg(m) { $("#mkMeta").textContent = m; }
async function mkStream(key, onCount) {
  const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "mk_data", store: key }) });
  if (!r.ok) { let m = "HTTP " + r.status; try { m = (await r.json()).error || m; } catch (e) {} throw new Error(m); }
  const reader = r.body.getReader(), dec = new TextDecoder(), out = []; let buf = "";
  for (;;) {
    const x = await reader.read(); if (x.done) break;
    buf += dec.decode(x.value, { stream: true });
    let i; while ((i = buf.indexOf("\n")) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (line) out.push(JSON.parse(line)); }
    onCount(out.length);
  }
  if (buf.trim()) out.push(JSON.parse(buf));
  return out;
}
async function mkRefresh() {
  if (mk.loading) return; mk.loading = true; $("#mkRefresh").disabled = true; log("");
  try {
    mkMsg("Asking Shopify to export all orders…");
    const st = await post({ action: "mk_start", days: Number($("#mkDays").value) || 0 }), ids = {};
    st.stores.forEach(s => { if (s.error) throw new Error(s.label + ": " + s.error); ids[s.key] = s.id; });
    const t0 = Date.now();
    for (;;) {
      await sleep(4000);
      const d = await post({ action: "mk_status" });
      const bad = d.stores.find(s => ["FAILED", "CANCELED", "EXPIRED"].includes(s.status) && s.id === ids[s.key]);
      if (bad) throw new Error(bad.label + ": Shopify's export " + bad.status.toLowerCase() + (bad.error ? " (" + bad.error + ")" : ""));
      d.stores.forEach(s => { if (s.id && s.id !== ids[s.key] && s.status !== "COMPLETED") ids[s.key] = s.id; });
      mkMsg("Shopify is preparing the export: " + d.stores.map(s => s.label + " " + (s.status === "COMPLETED" ? "ready" : s.count.toLocaleString("en-PK") + " records")).join(" · ") + " (" + Math.round((Date.now() - t0) / 1000) + "s)");
      if (d.stores.every(s => s.id === ids[s.key] && s.status === "COMPLETED")) break;
      if (Date.now() - t0 > 25 * 60e3) throw new Error("Shopify is taking too long. Try again in a few minutes.");
    }
    let all = [];
    for (const s of st.stores) {
      const base = all.length;
      const rows = await mkStream(s.key, n => mkMsg("Downloading " + s.label + ": " + (base + n).toLocaleString("en-PK") + " orders…"));
      all = all.concat(rows);
    }
    mk.excluded = all.filter(o => o.x).length;
    mk.rows = all.filter(o => !o.x); mk.at = new Date().toISOString();
    await idbPut({ rows: mk.rows, at: mk.at, excluded: mk.excluded });
    mkReady();
  } catch (e) { log("Couldn't load orders: " + e.message); mkMsg(mk.rows.length ? "Showing the earlier saved copy." : ""); }
  finally { mk.loading = false; $("#mkRefresh").disabled = false; }
}
function mkReady() {
  const oldest = mk.rows.reduce((m, o) => (o.d < m ? o.d : m), "9999");
  $("#mkMeta").textContent = mk.rows.length.toLocaleString("en-PK") + " orders · oldest " + (mk.rows.length ? pkDay(oldest) : "–") + " · loaded " + when(mk.at);
  $("#mkCsv").disabled = false;
  mkRender();
}

function mkPeriodRange() {
  const p = $("#mkPeriod").value, t = pkDay(new Date().toISOString());
  if (p === "all") return [null, null];
  if (p === "today") return [t, t];
  if (p === "7d") return [addDays(t, -6), t];
  if (p === "30d") return [addDays(t, -29), t];
  if (p === "90d") return [addDays(t, -89), t];
  if (p === "week") { const dow = (new Date(t + "T00:00:00Z").getUTCDay() + 6) % 7; return [addDays(t, -dow), t]; }
  if (p === "month") return [t.slice(0, 8) + "01", t];
  if (p === "lastmonth") { const first = t.slice(0, 8) + "01", prev = addDays(first, -1); return [prev.slice(0, 8) + "01", prev]; }
  return [$("#mkFrom").value || null, $("#mkTo").value || null];
}
function mkSortOptions() {
  const o = mk.view === "customers"
    ? [["spend", "Highest total spent"], ["orders", "Most orders"], ["avg", "Highest average order"], ["recent", "Newest order"], ["oldest", "Oldest order"], ["name", "Name A–Z"], ["random", "Random order"]]
    : [["recent", "Newest first"], ["oldest", "Oldest first"], ["amount", "Highest amount"], ["name", "Name A–Z"]];
  const cur = $("#mkSort").value;
  $("#mkSort").innerHTML = o.map(x => '<option value="' + x[0] + '">' + x[1] + "</option>").join("");
  if (o.some(x => x[0] === cur)) $("#mkSort").value = cur; else $("#mkSort").value = mk.view === "customers" ? "spend" : "recent";
}
// stable random order for this page load, so the list does not reshuffle on every filter change
const mkRndMap = {};
function mkRnd(k) { return mkRndMap[k] === undefined ? (mkRndMap[k] = Math.random()) : mkRndMap[k]; }
function mkLastOk(x) {
  const f = $("#mkLast").value; if (f === "any") return true;
  const age = (Date.parse(pkDay(new Date().toISOString())) - Date.parse(pkDay(x.last))) / 86400000;
  return f === "0-30" ? age <= 30 : f === "30-90" ? age > 30 && age <= 90 : age > 90;
}
function mkCompute() {
  const [a, b] = mkPeriodRange(), store = $("#mkStore").value, q = $("#mkSearch").value.trim().toLowerCase();
  const orders = mk.rows.filter(o => (store === "all" || o.s === store) && (!a || pkDay(o.d) >= a) && (!b || pkDay(o.d) <= b));
  // customers: same phone number = same person, across both stores
  const map = new Map();
  for (const o of orders) {
    const key = /^03\d{9}$/.test(o.p) ? o.p : "o" + o.s + o.n;
    let c = map.get(key);
    if (!c) { c = { key, store: o.s, name: o.c, phone: /^03\d{9}$/.test(o.p) ? o.p : (o.p || ""), city: o.y, orders: 0, spent: 0, last: o.d, first: o.d, products: [], stores: {} }; map.set(key, c); }
    c.orders++; c.spent += o.a; c.stores[o.s] = 1;
    if (o.d > c.last) { c.last = o.d; c.store = o.s; if (o.c) c.name = o.c; if (o.y) c.city = o.y; }
    if (o.d < c.first) c.first = o.d;
    if (o.i && c.products.length < 3 && c.products.indexOf(o.i) < 0) c.products.push(o.i);
  }
  const all = [...map.values()];
  const counts = { all: all.length, 1: 0, 2: 0, 3: 0 };
  all.forEach(c => { counts[c.orders >= 3 ? 3 : c.orders]++; });
  const g = $("#mkGroup").value;
  const okC = c => (g === "all" || (g === "3" ? c.orders >= 3 : c.orders === Number(g)));
  const hit = (txt) => !q || txt.toLowerCase().indexOf(q) >= 0;
  return { orders, all, counts, g, okC, hit, revenue: orders.reduce((s, o) => s + o.a, 0) };
}
var mkView = [];
// "Sent" and "bought" are about the earlier 10% offer. Bought = an order used that customer's code.
function mkOfferOk(ph, of) {
  const sent = !!mk.offers[ph];
  if (of === "none") return !sent && !mk.gift[ph];
  if (of === "sent") return sent;
  if (of === "gift") return !!mk.gift[ph];
  if (of === "bought" || of === "notbought") return sent && !!mk.bought && mk.bought.has(ph) === (of === "bought");
  return true;
}
function mkKeepBought(d) {
  // If one store could not be read, "not bought" would be wrong for its customers.
  if ((d.warnings || []).length) return log("Couldn't check who bought: " + d.warnings.join("; "));
  mk.bought = new Set(d.bought || []);
}
async function mkLoadBought() {
  if (mk.checking) return;
  mk.checking = true; log("Checking who bought with the earlier offer…");
  try { mkKeepBought(await post({ action: "mk_results" })); if (mk.bought) log("Done checking who bought."); }
  catch (e) { log("Couldn't check who bought: " + e.message); }
  mk.checking = false; mkRender();
}
function mkRender() {
  if (!mk.rows.length) return;
  mkSortOptions();
  const c = mkCompute(), sort = $("#mkSort").value, lim = Number($("#mkLimit").value);
  if (mk.view === "customers") {
    const of = $("#mkOffer").value;
    let list = c.all.filter(x => c.okC(x) && c.hit(x.name + " " + x.phone) && mkOfferOk(x.phone, of) && mkLastOk(x));
    const by = { spend: (x, y) => y.spent - x.spent, orders: (x, y) => y.orders - x.orders || y.spent - x.spent, avg: (x, y) => y.spent / y.orders - x.spent / x.orders, recent: (x, y) => (y.last > x.last ? 1 : -1), oldest: (x, y) => (x.last > y.last ? 1 : -1), name: (x, y) => String(x.name).localeCompare(String(y.name)), random: (x, y) => mkRnd(x.key) - mkRnd(y.key) };
    list.sort(by[sort] || by.spend);
    if (lim) list = list.slice(0, lim);
    mkView = list;
    $("#mkHead").innerHTML = "<tr><th>#</th><th>Customer</th><th>Phone</th><th class=\"n\">Orders</th><th class=\"n\">Total spent</th><th class=\"n\">Average</th><th>Last order</th><th>Products bought</th><th>Offer</th></tr>";
    $("#mkBody").innerHTML = list.length ? list.slice(0, mk.shown).map((x, i) =>
      "<tr><td>" + (i + 1) + "</td><td><strong>" + esc(x.name || "–") + '</strong><div class="sub">' + esc(x.city) + (x.stores.house && x.stores.herbs ? " · both stores" : x.stores.herbs ? " · Herbs" : "") + "</div></td><td>" + esc(x.phone || "–") + '</td><td class="n"><strong>' + x.orders + '</strong></td><td class="n">' + rs(x.spent) + '</td><td class="n">' + rs(Math.round(x.spent / x.orders)) + "</td><td>" + esc(pkDay(x.last)) + "</td><td>" + esc(x.products.join(" · ")) + "</td><td>" + mkOfferCell(x.phone) + "</td></tr>").join("")
      : '<tr><td colspan="10" class="empty">No customers match.</td></tr>';
  } else {
    const ok = new Set(c.all.filter(c.okC).map(x => x.key));
    let list = c.orders.filter(o => { const key = /^03\d{9}$/.test(o.p) ? o.p : "o" + o.s + o.n; return (c.g === "all" || ok.has(key)) && c.hit(o.c + " " + o.p + " " + o.n); });
    const by = { recent: (x, y) => (y.d > x.d ? 1 : -1), oldest: (x, y) => (x.d > y.d ? 1 : -1), amount: (x, y) => y.a - x.a, name: (x, y) => String(x.c).localeCompare(String(y.c)) };
    list.sort(by[sort] || by.recent);
    if (lim) list = list.slice(0, lim);
    mkView = list;
    $("#mkHead").innerHTML = "<tr><th>Order</th><th>Customer</th><th>Phone</th><th>Product bought</th><th class=\"n\">Amount</th><th>Date</th></tr>";
    $("#mkBody").innerHTML = list.length ? list.slice(0, mk.shown).map(o =>
      "<tr><td><strong>" + esc(o.n) + '</strong><div class="sub">' + (o.s === "herbs" ? "Chitral Herbs" : "Chitral House") + "</div></td><td>" + esc(o.c || "–") + '<div class="sub">' + esc(o.y) + "</div></td><td>" + esc(o.p || "–") + "</td><td>" + esc(o.i) + '</td><td class="n">' + rs(o.a) + "</td><td>" + when(o.d) + "</td></tr>").join("")
      : '<tr><td colspan="6" class="empty">No orders match.</td></tr>';
  }
  $("#mkMore").hidden = mkView.length <= mk.shown;
  $("#mkCount").textContent = "Showing " + Math.min(mk.shown, mkView.length).toLocaleString("en-PK") + " of " + mkView.length.toLocaleString("en-PK") + (mk.view === "customers" ? " customers" : " orders");
  $("#cMk").textContent = c.all.length.toLocaleString("en-PK");
  const card = (v, label, sub, grp) => '<' + (grp ? 'button type="button" class="mkcard click' + (c.g === grp ? " on" : "") + '" data-g="' + grp + '"' : 'div class="mkcard"') + '><div class="v">' + v + '</div><div class="s">' + label + (sub ? " · " + sub : "") + "</div></" + (grp ? "button" : "div") + ">";
  const pct = (n) => (c.all.length ? Math.round(100 * n / c.all.length) + "%" : "–");
  $("#mkCards").innerHTML = card(c.all.length.toLocaleString("en-PK"), "Customers", "", "all") + card(c.orders.length.toLocaleString("en-PK"), "Orders", "") + card(rs(c.revenue), "Sales", "") +
    card(c.counts[1].toLocaleString("en-PK"), "Single order", pct(c.counts[1]), "1") + card(c.counts[2].toLocaleString("en-PK"), "Double order", pct(c.counts[2]), "2") + card(c.counts[3].toLocaleString("en-PK"), "3 or more", pct(c.counts[3]), "3");
  document.querySelectorAll("#mkCards [data-g]").forEach(b => b.onclick = () => { $("#mkGroup").value = b.dataset.g; mk.shown = 100; mkRender(); });
  $("#mkNote").textContent = (mk.excluded ? mk.excluded.toLocaleString("en-PK") + " cancelled, voided, refunded or fake orders are left out. " : "") + "Customers are matched by phone number across both stores. Returned parcels are not excluded yet, because Shopify does not record TCS returns.";
}

function mkOfferCell(ph) {
  const chip = (v, word) => '<span class="chip ok" data-tip="Code ' + esc(v[0]) + '">' + word + " " + esc(pkDay(v[1])) + "</span>";
  const old = mk.offers[ph], gift = mk.gift[ph];
  if (!old && !gift) return "–";
  return (old ? chip(old, "Sent") + (mk.bought && mk.bought.has(ph) ? ' <span class="chip ok">Bought</span>' : "") : "") + (gift ? " " + chip(gift, "Gift") : "") + mkStatChip(ph);
}
async function loadMkOffers() {
  try { const d = await post({ action: "mk_offers" }); mk.offers = d.sent || {}; mk.gift = d.gift || {}; mk.status = d.status || {}; mk.today = d.today || 0; $("#mkOfferMeta").textContent = d.total.toLocaleString("en-PK") + " year-end gifts sent · " + d.today.toLocaleString("en-PK") + " today"; if (mk.rows.length) mkRender(); }
  catch (e) { $("#mkOfferMeta").textContent = "Couldn't load the sent-offers list: " + e.message; }
}
async function mkSendOffers() {
  if (mk.sending) { mk.stop = true; return log("Stopping after the current batch…"); }
  if (mk.view !== "customers") return log("Switch to the Customers view to send offers.");
  const cap = Number($("#mkCap").value) || 1500;
  const grp = $("#mkGroupName").value.trim();
  if (!grp) return log("Type a Group name first (for example: Last order 30-90 days), so the results can be compared by group.");
  const todo = mkView.filter(x => /^03\d{9}$/.test(x.phone) && !mk.gift[x.phone]);
  const room = Math.max(0, cap - mk.today), n = Math.min(todo.length, room);
  if (!todo.length) return log("Nobody to message: every customer shown has already been sent the year-end gift, or has no valid mobile number.");
  if (!n) return log("The daily limit of " + cap + " is already used up today.");
  if (!confirm("Send a unique one-time 10% code on WhatsApp to " + n.toLocaleString("en-PK") + " customer" + (n === 1 ? "" : "s") + (todo.length > n ? " (the daily limit allows " + n + " of the " + todo.length + " shown)" : "") + "?\n\nEstimated message cost: about Rs " + Math.round(n * 13.5).toLocaleString("en-PK") + ". Each code works once and is valid until 31 December 2026, 11:59 pm.")) return;
  mk.sending = true; mk.stop = false; $("#mkSend").textContent = "Stop sending";
  let ok = 0, fail = 0, skip = 0;
  const list = todo.slice(0, n);
  try {
    for (let i = 0; i < list.length && !mk.stop; i += 10) {
      const batch = list.slice(i, i + 10).map(x => ({ phone: x.phone, name: x.name, store: x.store }));
      log("Sending offers… " + (ok + fail + skip) + " of " + list.length);
      const d = await post({ action: "mk_send", items: batch, cap, image: $("#mkTpl").value === "img", group: grp });
      d.results.forEach(r => { if (r.ok) ok++; else if (r.skipped) skip++; else { fail++; if (fail <= 3) log("Couldn't send to " + r.phone + ": " + r.error); } });
      await loadMkOffers();
      if (fail >= 10 && ok === 0) { log("Stopped: the first sends all failed. Check that the template is approved."); break; }
    }
  } catch (e) { log("Stopped: " + e.message); }
  mk.sending = false; $("#mkSend").textContent = "Send 10% offer to shown customers";
  log(ok + " offer" + (ok === 1 ? "" : "s") + " sent" + (skip ? ", " + skip + " skipped" : "") + (fail ? ", " + fail + " failed" : "") + ".");
}
$("#mkSend").onclick = mkSendOffers;
$("#mkOffer").onchange = () => { mk.shown = 100; mkRender(); if (/bought/.test($("#mkOffer").value)) { mk.bought = null; mkRender(); mkLoadBought(); } };
$("#mkTest").onclick = async () => {
  const x = mkView[0]; if (!x || mk.view !== "customers") return log("Switch to the Customers view first.");
  const to = prompt("Your own WhatsApp number (03XX XXXXXXX). The test uses the name " + x.name + " but is sent only to you:"); if (!to) return;
  try { const d = await post({ action: "mk_send", items: [{ phone: x.phone, name: x.name, store: x.store }], testTo: to, image: $("#mkTpl").value === "img" }); const r = d.results[0]; log(r.ok ? "Test sent. Link: " + r.link : "Couldn't send the test: " + (r.error || r.skipped)); }
  catch (e) { log("Couldn't send the test: " + e.message); }
};
$("#mkResBtn").onclick = async () => {
  $("#mkResults").innerHTML = '<p class="note">Checking which codes were used…</p>';
  try {
    const d = await post({ action: "mk_results" });
    mkKeepBought(d); mkRender();
    const rows = d.orders.map(o => "<tr><td><strong>" + esc(o.name) + '</strong><div class="sub">' + esc(o.store) + "</div></td><td>" + esc(o.customer) + "</td><td>" + when(o.at) + '</td><td class="n">' + rs(o.amount) + '</td><td class="n">' + rs(o.discount) + "</td></tr>").join("");
    $("#mkResults").innerHTML = '<div class="tbox"><h3>How the 10% offers worked</h3>' + '<table><tr><th>Group</th><th class="n">Sent</th><th class="n" data-tip="Delivered to the phone (includes read). Only offers sent after tracking was added are counted.">Delivered</th><th class="n">Read</th><th class="n" data-tip="Accepted by WhatsApp but no delivery report yet: the phone is off or offline, or the report has not arrived. WhatsApp keeps trying for up to 30 days.">Waiting</th><th class="n" data-tip="Meta did not deliver the message. See the list below for the reason.">Not delivered</th><th class="n">Used</th><th class="n">Rate</th><th class="n">Sales</th><th class="n">Discount</th></tr>' + (d.groups || []).map(g => "<tr><td><strong>" + esc(g.name) + '</strong></td><td class="n">' + g.sent + '</td><td class="n">' + (g.delivered || 0) + '</td><td class="n">' + (g.read || 0) + '</td><td class="n">' + (g.tracked ? Math.max(0, g.sent - (g.delivered || 0) - (g.failed || 0)) : "–") + '</td><td class="n">' + (g.failed ? '<span style="color:var(--rust)">' + g.failed + "</span>" : 0) + '</td><td class="n">' + g.used + '</td><td class="n"><strong>' + g.rate + '%</strong></td><td class="n">' + rs(g.revenue) + '</td><td class="n">' + rs(g.discount) + "</td></tr>").join("") + '</table><table style="margin-top:8px"><tr><td>Offers sent (all groups)</td><td class="n">' + d.sent + '</td></tr><tr><td>Codes used on an order</td><td class="n"><strong>' + d.used + "</strong>" + (d.sent ? " (" + (100 * d.used / d.sent).toFixed(1) + "%)" : "") + '</td></tr><tr><td>Sales from these orders</td><td class="n"><strong>' + rs(d.revenue) + '</strong></td></tr><tr><td>Discount given</td><td class="n">' + rs(d.discount) + "</td></tr></table>" +
      ((d.failed || []).length ? '<details class="fold"><summary>Not delivered (' + d.failed.length + ")</summary><p class=\"sub\">These numbers did not get the offer. Trying again rarely helps, so leave them out of the next send.</p>" + '<table><tr><th>Customer</th><th>Phone</th><th>Group</th><th>Why</th></tr>' + d.failed.map(f => { const c = mk.rows.find(o => o.p === f.phone); return "<tr><td>" + esc(c ? c.c : "–") + "</td><td>" + esc(f.phone) + "</td><td>" + esc(f.group) + '</td><td style="color:var(--rust)">' + esc(f.reason) + "</td></tr>"; }).join("") + "</table></details>" : "") +
      (rows ? '<details class="fold" style="margin-top:10px"><summary style="color:var(--pine)">Orders that used the code (' + d.orders.length + ')</summary><table style="margin-top:8px"><tr><th>Order</th><th>Customer</th><th>Placed</th><th class="n">Total</th><th class="n">Discount</th></tr>' + rows + "</table></details>" : "") + "</div>";
  } catch (e) { $("#mkResults").innerHTML = '<p class="note">Couldn\'t load results: ' + esc(e.message) + "</p>"; }
};
function mkStatChip(ph) {
  const s = mk.status && mk.status[ph]; if (!s) return "";
  if (s[0] === "failed") return ' <span class="chip bad" data-tip="' + esc(s[1]) + '">Not delivered</span>';
  if (s[0] === "read") return ' <span class="chip ok">Read</span>';
  if (s[0] === "delivered") return ' <span class="chip">Delivered</span>';
  return "";
}
function mkCsv() {
  const q = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
  const head = mk.view === "customers" ? ["Customer", "Phone", "City", "Orders", "Total spent", "Average order", "First order", "Last order", "Products", "Offer sent", "Gift sent"] : ["Order", "Store", "Customer", "Phone", "City", "Product", "Amount", "Date"];
  const rows = mkView.map(x => mk.view === "customers" ? [x.name, x.phone, x.city, x.orders, x.spent, Math.round(x.spent / x.orders), pkDay(x.first), pkDay(x.last), x.products.join(" · "), mk.offers[x.phone] ? pkDay(mk.offers[x.phone][1]) : "", mk.gift[x.phone] ? pkDay(mk.gift[x.phone][1]) : ""] : [x.n, x.s === "herbs" ? "Chitral Herbs" : "Chitral House", x.c, x.p, x.y, x.i, x.a, pkDay(x.d)]);
  const blob = new Blob(["﻿" + [head].concat(rows).map(r => r.map(q).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "marketing-" + mk.view + "-" + pkDay(new Date().toISOString()) + ".csv"; document.body.appendChild(a); a.click(); a.remove();
}
document.querySelectorAll("#mkView button").forEach(b => b.onclick = () => { mk.view = b.dataset.v; mk.shown = 100; document.querySelectorAll("#mkView button").forEach(x => x.classList.toggle("on", x === b)); $("#mkSort").value = ""; mkRender(); });
["#mkPeriod", "#mkGroup", "#mkLast", "#mkSort", "#mkLimit", "#mkStore", "#mkFrom", "#mkTo"].forEach(id => { $(id).onchange = () => { if (id === "#mkPeriod") $("#mkCustom").hidden = $("#mkPeriod").value !== "custom"; mk.shown = 100; mkRender(); }; });
$("#mkSearch").oninput = () => { mk.shown = 100; mkRender(); };
$("#mkMore").onclick = () => { mk.shown += 200; mkRender(); };
$("#mkRefresh").onclick = mkRefresh;
$("#mkCsv").onclick = mkCsv;

/* ---------- blocked devices ---------- */
$("#blkAdd").onclick = async () => {
  const order = $("#blkOrder").value.trim(), name = $("#blkName").value.trim(), phone = $("#blkPhone").value.trim(), store = $("#blkStore").value, msg = $("#blkMsg");
  msg.style.color = ""; 
  if (!/[0-9]/.test(order)) { msg.textContent = "Type the order number."; msg.style.color = "var(--rust)"; return; }
  if (!confirm("Block this customer on the website?  Order " + order + (name ? " · " + name : "") + (phone ? " · " + phone : "") + ".  Their device will see Order on WhatsApp instead of Buy now and Checkout.")) return;
  $("#blkAdd").disabled = true; msg.textContent = "Looking up the order…";
  try {
    const d = await post({ action: "block_add", order, name, phone, store });
    if (d.blocked > 0) {
      msg.textContent = "Blocked: " + d.order + " (" + d.storeLabel + ") · " + (d.name || "customer") + (d.phone ? " · " + d.phone : "") + " · " + d.blocked + (d.blocked > 1 ? " devices" : " device") + ".";
      $("#blkOrder").value = ""; $("#blkName").value = ""; $("#blkPhone").value = "";
      state.blocked = d.blockedList; renderBlocked(); log(d.order + " blocked on the website.");
    } else if (d.already > 0) { msg.textContent = d.order + " is already blocked."; }
    else { msg.textContent = "Not blocked: " + (d.note || "nothing to block."); msg.style.color = "var(--rust)"; }
  } catch (e) { msg.textContent = "Not blocked: " + e.message; msg.style.color = "var(--rust)"; }
  finally { $("#blkAdd").disabled = false; }
};
$("#blkOrder").addEventListener("keydown", (e) => { if (e.key === "Enter") $("#blkAdd").click(); });
function renderBlocked() {
  const all = state.blocked || [];
  $("#cBlocked").textContent = all.length;
  setSwitch($("#webSw"), state.webBlock !== false);
  const q = ($("#blkSearch").value || "").toLowerCase().replace(/[\s#-]/g, "");
  const qd = q.replace(/\D/g, "").replace(/^(92|0)/, "");
  const sf = $("#blkStoreF"), sc = {}; all.forEach(x => { sc[x.store] = (sc[x.store] || 0) + 1; });
  const labels = {}; all.forEach(x => { labels[x.store] = x.storeLabel; });
  (state.stores || []).forEach(l => { if (!Object.values(labels).includes(l)) labels[l] = l; });
  const keep = sf.value;
  sf.innerHTML = '<option value="">All stores (' + all.length + ")</option>" + Object.keys(labels).map(k => '<option value="' + esc(k) + '">' + esc(labels[k]) + " (" + (sc[k] || 0) + ")</option>").join("");
  sf.value = labels[keep] ? keep : "";
  const byStore = sf.value ? all.filter(x => x.store === sf.value) : all;
  const rows = q ? byStore.filter(x => (x.order + x.name + x.phone + x.city).toLowerCase().replace(/[\s#-]/g, "").includes(q)
    || (qd.length >= 6 && String(x.phone).replace(/\D/g, "").includes(qd))) : byStore;
  $("#blocked").innerHTML = rows.length ? rows.map(x =>
    '<tr><td><span class="order">' + esc(x.order) + "</span>" + storeBadge({ store: x.store, storeLabel: x.storeLabel }) +
      '<div class="sub">' + (x.ids.length > 1 ? x.ids.length + " devices" : "1 device") + (x.manual ? " · blocked by hand" : "") + "</div></td>" +
    "<td>" + esc(x.name) + '<div class="sub">' + esc(x.phone) + (x.city ? " · " + esc(x.city) : "") + "</div></td>" +
    "<td>" + when(x.at) + "</td>" +
    "<td>" + (x.hits || 0) + (x.last ? '<div class="sub">last ' + when(x.last) + "</div>" : "") + "</td>" +
    '<td><button class="btn" data-unblock="' + esc(x.key) + '">Unblock</button></td></tr>').join("")
    : '<tr><td colspan="5" class="empty">' + (q || sf.value ? "No blocked device matches your search." : "No blocked devices. When you cancel a fake website order, its device appears here.") + "</td></tr>";
  document.querySelectorAll("[data-unblock]").forEach(b => b.onclick = async () => {
    const x = all.find(r => r.key === b.dataset.unblock); if (!x) return;
    if (!confirm("Unblock " + x.name + " (" + x.order + ")? They can check out on the website again.")) return;
    b.disabled = true;
    try { await post({ action: "unblock", ids: x.ids }); state.blocked = all.filter(r => r !== x); renderBlocked(); log(x.order + " unblocked."); }
    catch (e) { b.disabled = false; log("Couldn't unblock: " + e.message); }
  });
}
$("#blkSearch").oninput = renderBlocked;
$("#blkStoreF").onchange = renderBlocked;

/* ---------- delivery problems: every in-process parcel ---------- */
/* ---------- Return orders tab ---------- */
const rtStLabel = (r) => r.status.key === "custom" ? r.status.text : (RT_LABEL[r.status.key] || "No status");
function rtDates(n) { const f = n ? dashDay(n - 1) : RT_START; $("#rtFrom").value = f < RT_START ? RT_START : f; $("#rtTo").value = dashDay(0); }
function rtDefaults() { rt.status = "none"; rt.reason = ""; rt.q = ""; rt.sort = "new"; $("#rtSearch").value = ""; $("#rtSort").value = "new"; document.querySelectorAll("#rtPreset button").forEach(x => x.classList.toggle("on", x.dataset.d === "30")); }
// Every time the tab is opened: the last 30 days, newest booking first, only returns with no status yet.
function ensureReturns() {
  $("#rtFrom").min = RT_START; $("#rtTo").min = RT_START;
  const f0 = $("#rtFrom").value, t0 = $("#rtTo").value;
  rtDefaults(); rtDates(30);
  if (!rt.data || f0 !== $("#rtFrom").value || t0 !== $("#rtTo").value) { if (!rt.loading) loadReturns(false); } else renderReturns();
}
async function loadReturns(refresh) {
  let from = $("#rtFrom").value, to = $("#rtTo").value || from;
  if (!from) return log("Pick a start date.");
  if (from < RT_START) { from = RT_START; $("#rtFrom").value = from; }
  // Show returns stays usable while an earlier load is still running: the newest request wins and an older answer is ignored.
  const my = ++rt.seq;
  rt.loading = true; $("#rtRefresh").disabled = true;
  $("#rtBody").innerHTML = '<tr><td colspan="10" class="empty">Reading returned parcels from TCS for ' + esc(from) + " to " + esc(to) + " and matching them to your orders… this can take up to a minute when TCS is slow.</td></tr>";
  try {
    const got = await post({ action: "returns_list", from, to, refresh: !!refresh });
    if (my !== rt.seq) return;
    rt.data = got;
    $("#rtMeta").textContent = rt.data.rows.length + " returned parcels · " + from + " to " + to;
    if (rt.data.warnings.length) log(rt.data.warnings.join("  ·  "));
    $("#rtLegend").innerHTML = '<div class="rtleg">' + Object.keys(rt.data.reasons).map(k => '<span><b class="chip ' + (k === "RD" ? "bad" : "wait") + '">' + k + "</b> " + esc(rt.data.reasons[k]) + "</span>").join("") + "</div>";
    renderReturns();
  } catch (e) { if (my !== rt.seq) return; rt.data = null; $("#rtBody").innerHTML = '<tr><td colspan="10" class="empty">Couldn\'t load returns: ' + esc(e.message) + "</td></tr>"; }
  finally { if (my === rt.seq) { rt.loading = false; $("#rtRefresh").disabled = false; } }
}
function rtCount() { if (!rt.data) return; const n = rt.data.rows.filter(r => !r.status.key && r.id).length; $("#cReturns").textContent = n || "0"; }
// Days since the WhatsApp message was (last) sent. Messages sent before the day was recorded were sent on or before RT_ASK_SINCE.
const RT_ASK_SINCE = "2026-12-26";
const rtDaysOf = (r) => Math.max(0, Math.round((Date.parse(dashDay(0)) - Date.parse(r.askedOn || RT_ASK_SINCE)) / 86400000));
const rtBand = (d) => d == null ? "" : d >= 10 ? "crit" : d >= 6 ? "bad" : d >= 4 ? "warn" : "ok";
function rtKey(r) { if (!r.id && !r.rts) return "unmatched"; return r.status.key === "custom" ? "c:" + String(r.status.text).toLowerCase() : (r.status.key || "none"); }
function renderReturns() {
  if (!rt.data) return;
  const rows = rt.data.rows, stc = {}, rzc = {}, ctx = {}, ctn = {};
  rows.forEach(r => { const k = rtKey(r); stc[k] = (stc[k] || 0) + 1; if (r.status.key === "custom") { ctx[k] = r.status.text; ctn[k] = (ctn[k] || 0) + 1; } if (r.reason) rzc[r.reason.code] = (rzc[r.reason.code] || 0) + 1; });
  const customs = Object.keys(ctx).sort((a, b) => ctn[b] - ctn[a] || ctx[a].localeCompare(ctx[b]));
  const stList = [["none", "No status"], ["contacted", "Contacted"], ["reorder", "Reorder confirm"], ["dontneed", "Don't need"]].concat(customs.map(k => [k, ctx[k]]), [["waiting", "Waiting for reply"], ["rts", "RTS"], ["rebooked", "Rebooked"], ["notbooked", "Not booked"], ["unmatched", "Unmatched (no Shopify order)"]]);
  const ss = $("#rtStatus"), rz = $("#rtReason");
  ss.innerHTML = '<option value="">All statuses (' + rows.length + ")</option>" + stList.map(x => '<option value="' + esc(x[0]) + '">' + esc(x[1]) + " (" + (stc[x[0]] || 0) + ")</option>").join("");
  ss.value = rt.status; if (ss.value !== rt.status) { rt.status = ""; ss.value = ""; }
  rz.innerHTML = '<option value="">All reasons</option>' + Object.keys(rzc).sort((a, b) => rzc[b] - rzc[a]).map(k => '<option value="' + k + '">' + k + " · " + esc(rt.data.reasons[k] || "") + " (" + rzc[k] + ")</option>").join("");
  rz.value = rt.reason; if (rz.value !== rt.reason) { rt.reason = ""; rz.value = ""; }
  const q = rt.q.trim().toLowerCase();
  let list = rows.filter(r => (!rt.status || rtKey(r) === rt.status) && (!rt.reason || (r.reason && r.reason.code === rt.reason)) &&
    (!q || [r.customer, r.phone, r.order, r.cn, r.address, r.city, r.products].some(x => String(x || "").toLowerCase().includes(q))));
  const cmp = { new: (a, b) => String(b.booked).localeCompare(String(a.booked)), old: (a, b) => String(a.booked).localeCompare(String(b.booked)), amount: (a, b) => b.amount - a.amount,
    status: (a, b) => rtStLabel(a).localeCompare(rtStLabel(b)) || String(b.booked).localeCompare(String(a.booked)), reason: (a, b) => String(a.reason ? a.reason.code : "~").localeCompare(String(b.reason ? b.reason.code : "~")) || String(b.booked).localeCompare(String(a.booked)) };
  list = list.slice().sort(cmp[rt.sort] || cmp.new);
  // "Waiting for reply" is shown day-wise, like Stuck parcels: days since the message was sent, colour bands, longest waiting first.
  const dayWise = rt.status === "waiting", bandCnt = {};
  if (!dayWise) rt.band = "";
  else {
    list.forEach(r => { const b = rtBand(rtDaysOf(r)); if (b) bandCnt[b] = (bandCnt[b] || 0) + 1; });
    if (rt.band && !bandCnt[rt.band]) rt.band = "";
    if (rt.band) list = list.filter(r => rtBand(rtDaysOf(r)) === rt.band);
    if (rt.sort === "new") list.sort((a, b) => rtDaysOf(b) - rtDaysOf(a) || !!a.askedOn - !!b.askedOn || b.amount - a.amount);
  }
  $("#rtDaysTh").hidden = !dayWise;
  $("#rtDays").hidden = !dayWise;
  $("#rtDays").innerHTML = dayWise ? SK_BANDS.filter(b => bandCnt[b[0]]).map(b => '<button type="button" class="chip' + (rt.band === b[0] ? " ok" : "") + '" data-rtb="' + b[0] + '"><span class="dpill ' + b[0] + '" style="min-width:0;padding:0 8px">' + bandCnt[b[0]] + "</span> " + b[1] + "</button>").join("") : "";
  const tot = list.reduce((t, r) => t + (r.amount || 0), 0);
  $("#rtSum").innerHTML = '<span class="chip">' + list.length + " of " + rows.length + " returns</span><span class=\"chip\">" + rs(tot) + "</span>" + stList.filter(x => stc[x[0]]).map(x => '<button type="button" class="chip' + (rt.status === x[0] ? " ok" : "") + '" data-rtf="' + esc(x[0]) + '">' + esc(x[1]) + " " + stc[x[0]] + "</button>").join("");
  const opt = (v, label, on, t) => '<option value="' + esc(v) + '"' + (t != null ? ' data-t="' + esc(t) + '"' : "") + (on ? " selected" : "") + ">" + esc(label) + "</option>";
  $("#rtBody").innerHTML = list.length ? list.map(r => {
    const rc = r.reason ? '<span class="chip ' + (r.reason.code === "RD" ? "bad" : "wait") + ' rtr" data-tip="' + esc(r.reason.label + (r.reason.text ? " · TCS: " + r.reason.text : "")) + '">' + esc(r.reason.code) + "</span>" : '<span class="sub">checking…</span>';
    const cur = rtKey(r);
    const opts = [["none", "No status"], ["contacted", "Contacted"], ["reorder", "Reorder confirm"], ["dontneed", "Don't need"]].map(x => opt(x[0] === "none" ? "" : x[0], x[1], cur === x[0])).join("") +
      customs.map(k => opt(k, ctx[k], cur === k, ctx[k])).join("") + opt("waiting", "Waiting for reply", cur === "waiting") + opt("notbooked", "Not booked", cur === "notbooked") + opt("rts", "RTS", cur === "rts") + opt("rebooked", "Rebooked", cur === "rebooked") + opt("custom", "New custom text…", false);
    const stc2 = r.rts ? '<span class="chip bad rtr" data-tip="Marked rts in the shipper advice sheet. Change it there.">RTS</span><div class="sub">Shipper advice sheet' + (r.rts.day ? " · " + esc(r.rts.day) : "") + "</div>" : r.id ? '<select class="rtsel" data-id="' + esc(r.id) + '" aria-label="Status">' + opts + '</select><input class="rtcustom" data-id="' + esc(r.id) + '" placeholder="Type the new status" hidden>' : '<span class="sub">No matching order</span>';
    const none = '<span class="sub">–</span>', mbtn = (t) => '<button type="button" class="link rtmsg" data-id="' + esc(r.id) + '">' + t + "</button>";
    const asked = r.asked || r.status.key === "waiting";
    const ask = r.status.key === "rts" || r.status.key === "rebooked" || r.rebookedAs || !r.canBook ? none
      : r.status.key === "notbooked" ? '<span class="chip bad">Customer said No</span><div class="sub">' + mbtn("Ask again") + "</div>"
      : asked ? '<span class="chip wait">Message sent, waiting</span><div class="sub">' + mbtn("Send again") + "</div>"
      : '<button type="button" class="btn rtmsg" data-id="' + esc(r.id) + '">Send message</button>' + (r.msgErr ? '<div class="rterr">Not sent: ' + esc(r.msgErr) + "</div>" : "");
    const cbx = r.canBook && !r.rebookedAs && r.status.key !== "rts" && r.status.key !== "rebooked" ? '<input type="checkbox" class="rtck" data-id="' + esc(r.id) + '"' + (rt.sel.has(r.id) ? " checked" : "") + ' aria-label="Select">' : "";
    const book = r.status.key === "rts" ? '<span class="chip bad">RTS, not sent again</span>' : r.rebookedAs ? '<span class="chip ok">Rebooked ' + esc(r.rebookedAs) + "</span>" : r.status.key === "rebooked" ? '<span class="chip ok">Rebooked</span>' : r.loose && !r.loose.confident ? '<span class="sub">Not sure this is the right order, so it is not booked from here</span>' : r.canBook ? '<button class="btn primary rtbook" data-id="' + esc(r.id) + '">' + (r.err ? "Try again" : "Book this order") + "</button>" + (r.err ? '<div class="rterr">No order was created: ' + esc(r.err) + "</div>" : "") : '<span class="sub">–</span>';
    const days = dayWise ? rtDaysOf(r) : null, band = rtBand(days);
    return "<tr" + (band ? ' class="sk-' + band + '"' : "") + "><td>" + cbx + "</td><td>" + esc(r.customer || "–") + '<div class="sub">' + (r.phone ? '<a href="tel:' + esc(r.phone) + '">' + esc(r.phone) + "</a>" : "") + "</div></td>" +
      '<td><span class="order">' + esc(r.order || "–") + "</span>" + (r.storeLabel ? storeBadge(r) : "") + '<div class="sub">' + (r.booked ? "Booked " + esc(r.booked) + " · " : "") + esc(r.tcsState) + "</div>" + (!r.id ? '<div class="sub">No Shopify order found for this parcel</div>' : r.loose ? '<div class="sub" data-tip="This parcel was booked outside the app, so the order was found by the customer name ' + esc(r.loose.how === "name and amount" ? "and amount" : "and city") + '.">' + (r.loose.confident ? "Order found by name and amount" : "Possible match: check it in Shopify") + "</div>" : "") + '<div class="sub"><a href="https://www.tcsexpress.com/track/' + esc(r.cn) + '" target="_blank" rel="noopener">' + esc(r.cn) + "</a></div></td>" +
      '<td><div class="rtaddrv">' + esc(r.address || "–") + '<div class="sub">' + esc(r.city) + "</div></div>" + (r.canBook ? '<button type="button" class="link rtedit" data-id="' + esc(r.id) + '">Edit address</button>' +
        '<div class="rtaddr" hidden><textarea class="rta" rows="3" placeholder="New address">' + esc(r.address) + '</textarea><input class="rtc" placeholder="City" value="' + esc(r.city) + '"><input class="rtp" type="tel" placeholder="New phone (optional)"><div class="rtab"><button type="button" class="btn primary rtasave" data-id="' + esc(r.id) + '">Save address</button><button type="button" class="btn rtacancel">Cancel</button></div></div>' : "") + "</td>" +
      "<td>" + (r.items.length ? r.items.map(i => esc(i.title) + " &times;" + i.qty).join("<br>") : '<span class="sub">–</span>') + '</td><td class="num">' + rs(r.amount) + "</td><td>" + rc + "</td><td>" + stc2 + "</td><td>" + ask + "</td><td>" + book + "</td>" +
      (dayWise ? '<td class="num">' + ('<span class="dpill ' + band + '">' + days + (r.askedOn ? "" : "+") + '</span><div class="sub">' + (r.askedOn ? "sent " + esc(r.askedOn) : "sent by " + RT_ASK_SINCE) + "</div>") + "</td>" : "") + "</tr>";
  }).join("") : '<tr><td colspan="10" class="empty">' + (rows.length ? "No returns match these filters." : "No returned parcels in this range.") + "</td></tr>";
  const okIds = new Set(list.filter(r => r.canBook && !r.rebookedAs && r.status.key !== "rts" && r.status.key !== "rebooked").map(r => r.id));
  rt.sel.forEach(i => { if (!okIds.has(i)) rt.sel.delete(i); });
  const ALL = $("#rtAll"); ALL.checked = okIds.size > 0 && [...okIds].every(i => rt.sel.has(i)); ALL.disabled = !okIds.size; ALL.dataset.ids = [...okIds].join(",");
  $("#rtBulk").hidden = !rt.sel.size; $("#rtSelN").textContent = rt.sel.size + " selected";
  rtCount();
}
// Send the "do you want it again?" WhatsApp message to one return. setStatus = also set that status (used by "working").
async function rtAsk(r, setStatus) {
  const d = await post({ action: "return_message", id: r.id, reason: r.reason ? r.reason.code : "", status: setStatus || "" });
  r.status = d.status; r.asked = true; r.askedOn = d.askedOn || r.askedOn; r.msgErr = "";
  return d;
}
// The "working" status sends the message by itself, once.
async function rtWorking(id, text) {
  const r = rt.data.rows.find(x => x.id === id); if (!r) return;
  try {
    if (r.canBook && !r.asked && r.status.key !== "waiting") {
      await rtAsk(r, text);
      log("Status working, and the message was sent to " + (r.customer || r.order) + ". Waiting for their Yes or No.");
    } else {
      const d = await post({ action: "return_status", id, status: "custom", text }); r.status = d.status;
      log("Status working." + (r.asked ? " The message was already sent to this customer." : " No message sent: this order can't be rebooked from here."));
    }
  } catch (e) { r.msgErr = e.message; log("Couldn't send the message: " + e.message + ". The status was not changed."); }
  renderReturns();
}
async function rtSaveStatus(id, key, text) {
  const r = rt.data.rows.find(x => x.id === id); if (!r) return;
  try { const d = await post({ action: "return_status", id, status: key, text: text || "" }); r.status = d.status; renderReturns(); }
  catch (e) { log("Couldn't save the status: " + e.message); renderReturns(); }
}
$("#rtBody").addEventListener("change", (e) => {
  const t = e.target;
  if (t.classList.contains("rtsel")) {
    const row = t.closest("tr"), inp = row.querySelector(".rtcustom"), o = t.selectedOptions[0];
    if (t.value === "custom") { inp.hidden = false; inp.focus(); return; }
    inp.hidden = true;
    if (t.value.slice(0, 2) === "c:" && String(o.dataset.t || "").trim().toLowerCase() === "working") rtWorking(t.dataset.id, "working");
    else if (t.value.slice(0, 2) === "c:") rtSaveStatus(t.dataset.id, "custom", o.dataset.t || "");
    else rtSaveStatus(t.dataset.id, t.value, "");
  } else if (t.classList.contains("rtck")) {
    if (t.checked) rt.sel.add(t.dataset.id); else rt.sel.delete(t.dataset.id);
    renderReturns();
  } else if (t.classList.contains("rtcustom")) { if (t.value.trim()) { if (t.value.trim().toLowerCase() === "working") rtWorking(t.dataset.id, "working"); else rtSaveStatus(t.dataset.id, "custom", t.value.trim()); } }
});
$("#rtBody").addEventListener("click", async (e) => {
  const ed = e.target.closest(".rtedit"), cx = e.target.closest(".rtacancel"), sv = e.target.closest(".rtasave");
  if (ed) { const f = ed.parentElement.querySelector(".rtaddr"); f.hidden = !f.hidden; if (!f.hidden) f.querySelector(".rta").focus(); return; }
  if (cx) { cx.closest(".rtaddr").hidden = true; return; }
  if (sv) {
    const f = sv.closest(".rtaddr"), r = rt.data.rows.find(x => x.id === sv.dataset.id); if (!r) return;
    sv.disabled = true; sv.textContent = "Saving…";
    try {
      const d = await post({ action: "return_address", id: r.id, address: f.querySelector(".rta").value, city: f.querySelector(".rtc").value, phone: f.querySelector(".rtp").value });
      r.address = d.address; r.city = d.city; if (d.phone) r.phone = d.phone; r.addrErr = "";
      log("Address saved for " + (r.customer || r.order) + (f.querySelector(".rtp").value.trim() ? " (new phone " + d.phone + ")" : "") + ". Book this order will use it.");
      renderReturns();
    } catch (x) { sv.disabled = false; sv.textContent = "Save address"; let m = f.querySelector(".rterr"); if (!m) { m = document.createElement("div"); m.className = "rterr"; f.appendChild(m); } m.textContent = "Not saved: " + x.message; }
    return;
  }
  const mg = e.target.closest(".rtmsg");
  if (mg) {
    const r = rt.data.rows.find(x => x.id === mg.dataset.id); if (!r) return;
    if (!confirm("Send a WhatsApp message to " + (r.customer || "this customer") + " (" + (r.phone || "no phone") + ")?  It tells them order " + r.order + " came back" + (r.reason ? " (" + r.reason.label + ")" : "") + " and asks if they want it sent again, with Yes and No buttons. Yes books a new confirmed order, No marks it Not booked.")) return;
    mg.disabled = true; mg.textContent = "Sending…";
    try {
      await rtAsk(r, "");
      log("Message sent to " + (r.customer || r.order) + ". Waiting for their Yes or No.");
    } catch (x) { r.msgErr = x.message; log("Couldn't send the message: " + x.message); }
    renderReturns(); return;
  }
  const b = e.target.closest(".rtbook"); if (!b) return;
  const r = rt.data.rows.find(x => x.id === b.dataset.id); if (!r) return;
  if (!confirm("Create a new order for " + (r.customer || "this customer") + " in " + r.storeLabel + "?  " + r.order + " · " + rs(r.amount) + " · " + r.items.map(i => i.title + " x" + i.qty).join(", ") + ".  It is created as cash on delivery, marked WhatsApp-confirmed and tagged Rebooked.")) return;
  b.disabled = true; b.textContent = "Creating…";
  try {
    const d = await post({ action: "return_rebook", id: r.id });
    r.status = d.status; r.rebookedAs = d.rebookedAs; r.canBook = false; r.err = "";
    log("Created " + d.order + " (" + rs(d.total) + ") for " + (r.customer || "the customer") + ". It is in Waiting to book, already confirmed." + (d.warning ? " " + d.warning : ""));
    renderReturns();
  } catch (x) { r.err = x.message; log("Couldn't create the order: " + x.message); renderReturns(); }
});
$("#rtSum").addEventListener("click", (e) => { const b = e.target.closest("[data-rtf]"); if (!b) return; rt.status = rt.status === b.dataset.rtf ? "" : b.dataset.rtf; renderReturns(); });
$("#rtDays").addEventListener("click", (e) => { const b = e.target.closest("[data-rtb]"); if (!b) return; rt.band = rt.band === b.dataset.rtb ? "" : b.dataset.rtb; renderReturns(); });
$("#rtStatus").onchange = () => { rt.status = $("#rtStatus").value; renderReturns(); };
$("#rtReason").onchange = () => { rt.reason = $("#rtReason").value; renderReturns(); };

$("#rtAll").onchange = () => { const ids = ($("#rtAll").dataset.ids || "").split(",").filter(Boolean); ids.forEach(i => { if ($("#rtAll").checked) rt.sel.add(i); else rt.sel.delete(i); }); renderReturns(); };
$("#rtClearSel").onclick = () => { rt.sel.clear(); renderReturns(); };
$("#rtSendSel").onclick = async () => {
  const rows = [...rt.sel].map(i => rt.data.rows.find(x => x.id === i)).filter(Boolean), fresh = rows.filter(r => !r.asked && r.status.key !== "waiting");
  if (!fresh.length) return log("Every selected customer was already messaged. Use Send again on a row if you want to ask again.");
  if (!confirm("Send the WhatsApp message to " + fresh.length + " customer" + (fresh.length === 1 ? "" : "s") + (rows.length > fresh.length ? " (" + (rows.length - fresh.length) + " already asked are skipped)" : "") + "?  Each gets Yes and No buttons. Yes books a new confirmed order, No marks it Not booked.")) return;
  const b = $("#rtSendSel"); b.disabled = true; let ok = 0, bad = 0;
  for (const r of fresh) {
    b.textContent = "Sending " + (ok + bad + 1) + " of " + fresh.length + "…";
    try { await rtAsk(r, ""); ok++; rt.sel.delete(r.id); } catch (e) { bad++; r.msgErr = e.message; }
  }
  b.disabled = false; b.textContent = "Send message to selected";
  log(ok + " message" + (ok === 1 ? "" : "s") + " sent" + (bad ? ", " + bad + " failed (see the red text in the Ask customer column)" : "") + ".");
  renderReturns();
};
$("#rtSort").onchange = () => { rt.sort = $("#rtSort").value; renderReturns(); };
$("#rtSearch").oninput = () => { rt.q = $("#rtSearch").value; renderReturns(); };
// Picking a date shows that range after a short pause, so nothing has to be pressed.
let rtDeb = null;
$("#rtFrom").onchange = $("#rtTo").onchange = () => { document.querySelectorAll("#rtPreset button").forEach(x => x.classList.remove("on")); clearTimeout(rtDeb); rtDeb = setTimeout(() => loadReturns(false), 500); };
$("#rtRun").onclick = () => { document.querySelectorAll("#rtPreset button").forEach(x => x.classList.remove("on")); loadReturns(false); };
$("#rtRefresh").onclick = () => loadReturns(true);
document.querySelectorAll("#rtPreset button").forEach(b => b.onclick = () => { document.querySelectorAll("#rtPreset button").forEach(x => x.classList.toggle("on", x === b)); rtDates(Number(b.dataset.d)); loadReturns(false); });
function ensureProblems() { if (!pr.data && !pr.loading) loadProblems(false); }
async function loadProblems(refresh) {
  if (pr.loading) return;
  pr.loading = true; $("#prRefresh").disabled = true;
  $("#problems").innerHTML = '<tr><td colspan="7" class="empty">Checking every in-process parcel with TCS… this can take up to a minute.</td></tr>';
  try {
    pr.data = await post({ action: "in_process", refresh: !!refresh });
    const sel = $("#prStatus"), keep = sel.value, counts = {};
    pr.data.rows.forEach(r => { counts[r.status] = (counts[r.status] || 0) + 1; });
    sel.innerHTML = '<option value="">All statuses (' + pr.data.rows.length + ")</option>" + Object.keys(counts).sort((a, b) => counts[b] - counts[a]).map(k => '<option value="' + esc(k) + '">' + esc(k) + " (" + counts[k] + ")</option>").join("");
    sel.value = counts[keep] ? keep : "";
    $("#cProblems").textContent = pr.data.rows.length;
    document.querySelector('.tab[data-tab="problems"]').classList.toggle("alert", pr.data.rows.some(r => r.issue && !r.handled));
    $("#prMeta").textContent = pr.data.checked + " parcels checked with TCS, " + pr.data.reused + " reused from the last 15 minutes";
    if (pr.data.warnings.length) log(pr.data.warnings.join("  ·  "));
    renderProblems();
  } catch (e) { pr.data = null; $("#problems").innerHTML = '<tr><td colspan="7" class="empty">Couldn\'t load delivery problems: ' + esc(e.message) + "</td></tr>"; }
  finally { pr.loading = false; $("#prRefresh").disabled = false; }
}
function renderProblems() {
  if (!pr.data) return;
  const st = $("#prStatus").value, day = $("#prDate").value;
  const list = pr.data.rows.filter(r => (!st || r.status === st) && (!day || pkDay(r.createdAt) === day));
  const reply = (p) => p.reply === "retry" ? '<span class="chip ok">Wants delivery again</span>'
    : p.reply === "cancel" ? '<span class="chip bad">Wants to cancel</span>'
    : p.reply === "asked" ? '<span class="chip wait">Asked, no reply</span>' : '<span class="sub">Not messaged</span>';
  $("#problems").innerHTML = list.length ? list.map(p =>
    '<tr><td><span class="order">' + esc(p.name) + "</span>" + storeBadge(p) + '<div class="sub">' + esc(pkDay(p.createdAt)) + " · " + esc(p.city) + " · Rs " + esc(p.cod) + "</div></td>" +
    "<td>" + esc(p.customer) + '<div class="sub"><a href="tel:' + esc(p.phone) + '">' + esc(p.phone) + "</a></div></td>" +
    '<td><a href="https://www.tcsexpress.com/track/' + esc(p.cn) + '" target="_blank" rel="noopener">' + esc(p.cn) + "</a></td>" +
    '<td><span class="chip ' + (p.issue ? "bad" : "wait") + '">' + esc(p.status) + "</span></td>" +
    "<td>" + esc(p.latest) + '<div class="sub">' + esc(p.when) + (p.booked ? " · booked " + esc(p.booked) : "") + "</div>" + (p.events || []).map(e => '<div class="sub">' + esc(e) + "</div>").join("") + "</td>" +
    "<td>" + reply(p) + "</td>" +
    "<td>" + (p.handled ? '<span class="chip ok">Handled</span>' : '<button class="btn" data-handled="' + esc(p.id) + '">Mark done</button>') + "</td></tr>").join("")
    : '<tr><td colspan="7" class="empty">No in-process parcels match.</td></tr>';
  document.querySelectorAll("[data-handled]").forEach(b => b.onclick = async () => {
    b.disabled = true;
    try { await post({ action: "problem_handled", id: b.dataset.handled }); const r = pr.data.rows.find(x => x.id === b.dataset.handled); if (r) r.handled = true; renderProblems(); }
    catch (e) { b.disabled = false; log("Couldn't mark done: " + e.message); }
  });
}
/* ---------- Delivery problems: Stuck parcels view ---------- */
pr.v = "list"; pr.sk = { band: "", q: "", store: "" };
const SK_BANDS = [["crit", "10+ days"], ["bad", "6-9 days"], ["warn", "4-5 days"], ["ok", "0-3 days"]];
function skRows() { return (pr.data ? pr.data.rows : []).slice().sort((a, b) => (b.days - a.days) || (b.cod - a.cod) || String(a.name).localeCompare(String(b.name))); }
function renderStuck() {
  if (!pr.data) return;
  const rows = skRows(), q = pr.sk.q.trim().toLowerCase();
  const stores = [...new Set(rows.map(r => r.store))];
  const sel = $("#skStore"); if (sel.options.length !== stores.length + 1) sel.innerHTML = '<option value="">Both stores</option>' + stores.map(k => '<option value="' + esc(k) + '">' + esc((rows.find(r => r.store === k) || {}).storeLabel || k) + "</option>").join("");
  sel.value = pr.sk.store;
  const base = rows.filter(r => (!pr.sk.store || r.store === pr.sk.store) && (!q || [r.name, r.customer, r.phone, r.cn, r.city, r.address, r.products, r.status].join(" ").toLowerCase().includes(q)));
  const list = base.filter(r => !pr.sk.band || r.band === pr.sk.band);
  const cnt = {}; base.forEach(r => cnt[r.band] = (cnt[r.band] || 0) + 1);
  const tot = list.reduce((t, r) => t + (Number(r.cod) || 0), 0);
  $("#skSum").innerHTML = '<span class="chip">' + list.length + " of " + rows.length + " parcels</span><span class=\"chip\">" + rs(tot) + "</span>" + SK_BANDS.filter(b => cnt[b[0]]).map(b => '<button type="button" class="chip' + (pr.sk.band === b[0] ? " ok" : "") + '" data-skb="' + b[0] + '"><span class="dpill ' + b[0] + '" style="min-width:0;padding:0 8px">' + cnt[b[0]] + "</span> " + b[1] + "</button>").join("");
  $("#skMeta").textContent = rows.length + " parcels still with TCS" + (pr.data.windowDays ? " · orders from the last " + pr.data.windowDays + " days" : "");
  $("#skBody").innerHTML = list.length ? list.map(r =>
    '<tr class="sk-' + esc(r.band) + '"><td><span class="order">' + esc(r.name) + "</span>" + storeBadge(r) + '<div>' + esc(r.customer) + '</div><div class="sub"><a href="tel:' + esc(r.phone) + '">' + esc(r.phone) + "</a></div></td>" +
    "<td>" + esc(r.address || "–") + '<div class="sub">' + esc(r.city) + "</div></td>" +
    '<td><a href="https://www.tcsexpress.com/track/' + esc(r.cn) + '" target="_blank" rel="noopener">' + esc(r.cn) + "</a></td>" +
    '<td><span class="chip ' + (r.issue ? "bad" : "wait") + '">' + esc(r.status) + "</span><div class=\"sub\">" + esc(r.latest) + (r.when ? " · " + esc(r.when) : "") + "</div></td>" +
    "<td>" + esc(r.products || "–") + "</td>" +
    '<td class="num">' + rs(r.cod) + "</td>" +
    '<td class="num">' + (r.lastDays == null ? '<span class="sub">no date from TCS</span>' : (r.lastDays === 0 ? "Today" : r.lastDays === 1 ? "Yesterday" : r.lastDays + " days ago") + '<div class="sub">' + esc(r.lastDay) + "</div>") + "</td>" +
    '<td class="num"><span class="dpill ' + esc(r.band) + '">' + r.days + '</span><div class="sub">booked ' + esc(r.bookedDay || "?") + "</div></td></tr>").join("")
    : '<tr><td colspan="10" class="empty">' + (rows.length ? "No stuck parcels match these filters." : "No parcels are in process.") + "</td></tr>";
  document.querySelectorAll("[data-skb]").forEach(b => b.onclick = () => { pr.sk.band = pr.sk.band === b.dataset.skb ? "" : b.dataset.skb; renderStuck(); });
}
function prSetView(v) { pr.v = v; $("#prListWrap").hidden = v !== "list"; $("#prStuckWrap").hidden = v !== "stuck"; document.querySelectorAll("#prView button").forEach(b => b.classList.toggle("on", b.dataset.v === v)); if (v === "stuck") renderStuck(); }
document.querySelectorAll("#prView button").forEach(b => b.onclick = () => prSetView(b.dataset.v));
$("#skSearch").oninput = () => { pr.sk.q = $("#skSearch").value; renderStuck(); };
$("#skStore").onchange = () => { pr.sk.store = $("#skStore").value; renderStuck(); };
$("#skRefresh").onclick = () => loadProblems(true);
$("#prStatus").onchange = renderProblems;
$("#prDate").onchange = () => { $("#prAll").classList.toggle("on", !$("#prDate").value); renderProblems(); };
$("#prAll").onclick = () => { $("#prDate").value = ""; $("#prAll").classList.add("on"); renderProblems(); };
$("#prRefresh").onclick = () => loadProblems(true);


/* ---------- delivery report ---------- */
const pc = (v) => v == null ? "–" : v + "%";
async function runReport() {
  if (rep.loading) return;
  const from = $("#repFrom").value, to = $("#repTo").value;
  if (!from || !to) return log("Pick both dates.");
  if (from > to) return log("The From date is after the To date.");
  rep.loading = true; $("#repRun").disabled = true; log("");
  $("#repCards").innerHTML = ""; $("#repCharts").innerHTML = "";
  $("#repBody").innerHTML = '<tr><td colspan="10" class="empty">Pulling parcels from TCS… this can take up to a minute for longer ranges.</td></tr>';
  try {
    rep.data = await post({ action: "delivery_report", from, to });
    renderReport();
    if (rep.data.partial) log("Some of the range couldn't be loaded from TCS, so these numbers are incomplete: " + rep.data.warnings.join("  ·  "));
  } catch (e) {
    rep.data = null;
    $("#cDelivery").textContent = "–"; $("#repCharts").innerHTML = "";
    $("#repBody").innerHTML = '<tr><td colspan="10" class="empty">Couldn\'t load the report: ' + esc(e.message) + "</td></tr>";
  } finally { rep.loading = false; $("#repRun").disabled = false; }
}
function statusLine(map) {
  const e = Object.entries(map || {}).sort((a, b) => b[1] - a[1]);
  return e.map(([k, v]) => v + " " + k.toLowerCase()).join(" · ");
}
/* ---------- TCS delivery report: phone dashboard (built only on phones; the city table below stays) ---------- */
const DLC = { del: "#6BFF6B", ret: "#FF6B6B", pro: "#22D3EE" };
function dlvBars(dl) {
  if (!dl.length) return "";
  const W = chartW(), H = 176, L = 4, R = 4, T = 14, B = 28, n = dl.length, pw = (W - L - R) / n, bw = Math.max(3, Math.min(22, pw * 0.64));
  const tot = (x) => (x.delivered || 0) + (x.returned || 0) + (x.inProcess || 0);
  const max = Math.max.apply(null, dl.map(tot).concat([1])), step = Math.max(1, Math.ceil(n / 5));
  let g = '<defs><filter id="dlgl" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  dl.forEach((x, i) => {
    const bx = L + i * pw + (pw - bw) / 2; let y = H - B; const hot = tot(x) === max;
    [["delivered", DLC.del], ["returned", DLC.ret], ["inProcess", DLC.pro]].forEach(s => {
      const v = x[s[0]] || 0; if (!v) return; const h = Math.max(2, (H - T - B) * v / max); y -= h;
      g += '<rect x="' + bx.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + Math.min(bw / 2, 3).toFixed(1) + '" fill="' + s[1] + '"' + (hot && s[0] === "delivered" ? ' filter="url(#dlgl)"' : "") + "/>";
    });
    g += '<rect x="' + (L + i * pw).toFixed(1) + '" y="' + T + '" width="' + pw.toFixed(1) + '" height="' + (H - T - B) + '" fill="transparent"><title>' + esc(sxDate(x.day) + ": " + tot(x) + " booked · " + (x.delivered || 0) + " delivered · " + (x.returned || 0) + " returned · " + (x.inProcess || 0) + " in process") + "</title></rect>";
    if (i % step === 0 || i === n - 1) g += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" class="sxl">' + esc(sxDate(x.day)) + "</text>";
  });
  return '<svg class="sxsvg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Parcels booked each day by outcome">' + g + "</svg>";
}
function dlvSeg(x, y, z) { return '<div class="dseg"><i class="sg" style="flex:' + (x || 0) + '"></i><i class="sr" style="flex:' + (y || 0) + '"></i><i class="sc" style="flex:' + (z || 0) + '"></i></div>'; }
function dlvRing(t) {
  const parts = [["Delivered", t.delivered || 0, DLC.del], ["Returned", t.returned || 0, DLC.ret], ["In process", t.inProcess || 0, DLC.pro]], tot = parts.reduce((s, p) => s + p[1], 0);
  if (!tot) return "";
  const R = 52, C = 2 * Math.PI * R; let off = 0;
  const arcs = parts.filter(p => p[1]).map(p => { const len = C * p[1] / tot, draw = Math.max(0.5, len - 3); const el = '<circle cx="70" cy="70" r="' + R + '" fill="none" stroke="' + p[2] + '" stroke-width="16" stroke-dasharray="' + draw.toFixed(2) + " " + (C - draw).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 70 70)"/>'; off += len; return el; }).join("");
  const svg = '<svg class="sxdn" viewBox="0 0 140 140" role="img" aria-label="Delivered, returned and in process share"><circle cx="70" cy="70" r="' + R + '" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="16"/>' + arcs + '<text x="70" y="68" text-anchor="middle" class="sxdt">' + tot.toLocaleString("en-PK") + '</text><text x="70" y="86" text-anchor="middle" class="sxl">parcels</text></svg>';
  const leg = '<div class="sxleg">' + parts.map(p => '<div><i style="background:' + p[2] + '"></i><span>' + p[0] + "</span><b>" + p[1].toLocaleString("en-PK") + " · " + (100 * p[1] / tot).toFixed(1) + "%</b></div>").join("") + "</div>";
  return '<div class="sxdw">' + svg + leg + "</div>";
}
function dlvStuck(d) {
  const e = Object.entries(d.inProcessStatus || {}).sort((a, b) => b[1] - a[1]); if (!e.length) return "";
  const issues = new Set(d.issueLabels || []), tot = e.reduce((a, x) => a + x[1], 0), mx = e[0][1];
  return '<div class="sxlist">' + e.map(x => { const bad = issues.has(x[0]); return '<div class="sxr"><div class="sxrt"><span>' + esc(x[0]) + "</span><b>" + x[1] + '</b></div><div class="sxbar"><i class="' + (bad ? "bad" : "") + '" style="width:' + Math.max(3, 100 * x[1] / mx).toFixed(1) + '%"></i></div><div class="sxrs">' + Math.round(100 * x[1] / tot) + "% of in-process" + (bad ? ' · <span class="sxwarn">needs attention</span>' : "") + "</div></div>"; }).join("") + "</div>";
}
function dlvCities(d) {
  const top = (d.cities || []).filter(c => c.booked).slice().sort((a, b) => b.booked - a.booked).slice(0, 10); if (!top.length) return "";
  const mx = top[0].booked;
  return '<div class="sxlist">' + top.map(c => '<div class="sxr"><div class="sxrt"><span>' + esc(c.city) + "</span><b>" + c.booked + " · " + (c.deliveredPctClosed == null ? "–" : c.deliveredPctClosed + "%") + '</b></div><div class="dtrack" style="width:' + Math.max(8, 100 * c.booked / mx).toFixed(1) + '%">' + dlvSeg(c.delivered, c.returned, c.inProcess) + '</div></div>').join("") + "</div>" +
    '<div class="sxkey"><span><i style="background:' + DLC.del + '"></i>Delivered</span><span><i style="background:' + DLC.ret + '"></i>Returned</span><span><i style="background:' + DLC.pro + '"></i>In process</span></div>';
}
function dlvRate(list, bad, avg) {
  if (!list.length) return '<p class="sxn">Not enough cities with ' + MIN_FINISHED + " or more finished parcels yet.</p>";
  return '<div class="sxlist">' + list.map(c => '<div class="sxr"><div class="sxrt"><span>' + esc(c.city) + "</span><b>" + c.deliveredPctClosed + "%</b></div>" + '<div class="sxbar">' + '<i class="' + (bad ? "bad" : "good") + '" style="width:' + Math.max(2, c.deliveredPctClosed) + '%"></i>' + (avg != null ? '<u style="left:' + avg + '%"></u>' : "") + '</div><div class="sxrs">' + c.delivered + " delivered of " + c.closed + " finished" + (c.inProcess ? " · " + c.inProcess + " in process" : "") + "</div></div>").join("") + "</div>";
}
function deliveryPhone(d) {
  const t = d.totals, dl = d.daily || [], card = (title, sub, inner) => '<section class="sxc"><h3>' + title + "</h3>" + (sub ? '<p class="sxsub">' + sub + "</p>" : "") + inner + "</section>";
  const fin = t.closed || 0, nm = (x) => (x == null ? "–" : Number(x).toLocaleString("en-PK"));
  const q = (d.cities || []).filter(c => c.closed >= MIN_FINISHED && c.deliveredPctClosed != null).sort((a, b) => b.deliveredPctClosed - a.deliveredPctClosed || b.closed - a.closed);
  const k = Math.min(7, Math.floor(q.length / 2)), best = q.slice(0, k), worst = q.slice(q.length - k).reverse(), avg = t.deliveredPctClosed;
  const tiles = [
    ["Delivered amount", rs(t.deliveredAmount), pc(t.deliveredAmountPct) + " of delivered + returned" + (t.deliveredNoAmount ? " · " + t.deliveredNoAmount + " with no amount yet" : ""), "g"],
    ["Returned amount", rs(t.returnedAmount), "Value of " + ((t.returned || 0) - (t.returnedNoAmount || 0)) + " returned parcels" + (t.returnedNoAmount ? " · " + t.returnedNoAmount + " with no amount" : ""), "r"],
    ["Booked", nm(t.booked), rs(t.bookedAmount) + " booked" + (t.cancelled ? " · " + t.cancelled + " cancelled left out" : "") + (t.notPicked ? " · " + t.notPicked + " not picked up yet" : ""), "c"],
    ["Undelivered", nm(t.undelivered || 0), "Failed attempt or address / phone problem (part of in process)", "y"],
    ["Delivered of booked", pc(t.deliveredPctBooked), nm(t.delivered) + " of " + nm(t.booked) + " booked", "g"],
    ["Returned of finished", pc(t.returnedPctClosed), nm(t.returned) + " of " + nm(fin) + " finished", "r"]
  ];
  return '<div class="sxwrap">' +
    '<section class="sxhero"><div class="sxht"><div><h2>TCS Delivery</h2><p class="sxsub">' + esc(sxDate(d.range.from) + " to " + sxDate(d.range.to)) + '</p></div><span class="sxbadge">' + (d.range.days || dl.length) + " days</span></div>" + dlvBars(dl) +
    '<div class="sxkey dk"><span><i style="background:' + DLC.del + '"></i>Delivered</span><span><i style="background:' + DLC.ret + '"></i>Returned</span><span><i style="background:' + DLC.pro + '"></i>In process</span></div>' +
    '<div class="sxhs"><div class="sxbig"><div class="sxkl"><i class="dg"></i>Delivered rate</div><div class="sxnum">' + pc(t.deliveredPctClosed) + '</div><div class="sxms">of ' + nm(fin) + " finished parcels</div></div>" +
    '<div><div class="sxkl"><i class="dg"></i>Delivered</div><div class="sxnum sm">' + nm(t.delivered) + '</div></div><div><div class="sxkl"><i class="dr"></i>Returned</div><div class="sxnum sm">' + nm(t.returned) + '</div></div><div class="sxbig"><div class="sxkl"><i class="dc"></i>In process</div><div class="sxnum sm">' + nm(t.inProcess) + '</div><div class="sxms">' + esc(statusLine(d.inProcessStatus) || "Nothing on the way") + "</div></div></div>" +
    dlvSeg(t.delivered, t.returned, t.inProcess) + "</section>" +
    '<div class="sxtiles">' + tiles.map(x => '<div class="sxtile"><div class="sxtl"><i class="d' + x[3] + '"></i>' + esc(x[0]) + '</div><div class="sxtv">' + esc(x[1]) + '</div><div class="sxts">' + esc(x[2]) + "</div></div>").join("") + "</div>" +
    card("Parcel status", "Share of all parcels booked in this range", dlvRing(t)) +
    (dlvStuck(d) ? card("Where in-process parcels are stuck", "Latest TCS status of parcels not yet delivered or returned", dlvStuck(d)) : "") +
    card("Busiest cities", "Top 10 by parcels booked · parcels · delivered %", dlvCities(d)) +
    card("Highest delivery rate", "Cities with " + MIN_FINISHED + "+ finished parcels · line = overall " + pc(avg), dlvRate(best, false, avg)) +
    card("Lowest delivery rate", "Cities with " + MIN_FINISHED + "+ finished parcels · line = overall " + pc(avg), dlvRate(worst, true, avg)) +
    '<h2 class="sxdh">All cities</h2></div>';
}
function renderReport() {
  const d = rep.data; if (!d) return;
  const t = d.totals;
  $("#cDelivery").textContent = t.deliveredPctClosed == null ? "–" : Math.round(t.deliveredPctClosed) + "%";
  const card = (cls, k, v, sub) => '<div class="card ' + cls + '"><div class="k">' + k + '</div><div class="v">' + v + '</div><div class="s">' + sub + "</div></div>";
  $("#repCards").innerHTML =
    card("main", "Delivered %", pc(t.deliveredPctClosed), "of " + t.closed + " finished parcels") +
    card("", "Delivered", t.delivered, pc(t.deliveredPctBooked) + " of all booked") +
    card("ret", "Returned", t.returned, pc(t.returnedPctClosed) + " of finished parcels") +
    card("", "In process", t.inProcess, esc(statusLine(d.inProcessStatus)) || "Nothing on the way") +
    card("ret", "Undelivered", t.undelivered || 0, "failed attempt or address / phone problem (part of in process)") +
    card("main", "Delivered amount", rs(t.deliveredAmount), pc(t.deliveredAmountPct) + " of delivered + returned amount" + (t.deliveredNoAmount ? " · " + t.deliveredNoAmount + " delivered parcels have no amount yet, not counted" : "")) +
    card("ret", "Returned amount", rs(t.returnedAmount), "real order value of " + (t.returned - (t.returnedNoAmount || 0)) + " returned parcels" + (t.returnedNoAmount ? " · " + t.returnedNoAmount + " with no amount found, not counted" : "")) +
    card("", "Booked", t.booked, "<strong>" + rs(t.bookedAmount) + "</strong> booked amount · " + esc(d.range.from) + " to " + esc(d.range.to) + (t.cancelled ? " · " + t.cancelled + " cancelled left out" : "") + (t.notPicked ? " · " + t.notPicked + " booked but not picked up yet, left out" : "") + (d.supplemented ? " · " + d.supplemented + " still on the way added from tracking" : ""));
  renderCharts();
  renderCities();
  if (smallMQ()) { $("#repCards").innerHTML = ""; $("#repCharts").innerHTML = deliveryPhone(d); }
}

/* ---------- charts (plain SVG/CSS, no libraries) ---------- */
const MIN_FINISHED = 8; // a city needs this many delivered + returned parcels to be ranked best/lowest
const CIRC = 2 * Math.PI * 52;
function donutChart(t) {
  const parts = [["Delivered", t.delivered, "var(--good,var(--pine))"], ["Returned", t.returned, "var(--rust)"], ["In process", t.inProcess, "var(--info,var(--house))"]];
  const tot = parts.reduce((x, p) => x + p[1], 0);
  if (!tot) return "";
  const tip = (p) => p[0] + ": " + p[1].toLocaleString("en-PK") + " parcels (" + (100 * p[1] / tot).toFixed(1) + "% of " + tot.toLocaleString("en-PK") + ")";
  const legend = parts.map((p) => '<div data-tip="' + esc(tip(p)) + '"><i style="background:' + p[2] + '"></i>' + p[0] + "<b>" + p[1].toLocaleString("en-PK") + '</b><span class="sub">' + (100 * p[1] / tot).toFixed(1) + "%</span></div>").join("");
  return '<div class="chart"><h3>Parcel status</h3><p class="cap">Share of all ' + tot.toLocaleString("en-PK") + " parcels booked in this range</p>" +
    '<div class="donutwrap">' + chRing(parts.map((p) => [p[0], p[1], p[2], tip(p)]), tot.toLocaleString("en-PK"), "parcels", 200) + '<div class="legend">' + legend + "</div></div></div>";
}
function rateBars(title, cap, list, cls, avg) {
  const rows = list.map(c => '<div class="hb" data-tip="' + esc(c.city + ": " + c.deliveredPctClosed + "% delivered. " + c.delivered + " delivered, " + c.returned + " returned (" + c.closed + " finished)" + (c.inProcess ? ", " + c.inProcess + " still in process" : "") + (c.deliveredAmount ? ". Delivered " + rs(c.deliveredAmount) + ", returned " + rs(c.returnedAmount) : "")) + '"><span class="hl" title="' + esc(c.city) + '">' + esc(c.city) + '</span><div class="ht"><i class="' + cls + '" style="width:' + c.deliveredPctClosed + '%"></i>' +
    (avg != null ? '<b class="avg" style="left:' + avg + '%"></b>' : "") + '</div><span class="hv">' + c.deliveredPctClosed + '%<small> · ' + c.delivered + "/" + c.closed + "</small></span></div>").join("");
  return '<div class="chart"><h3>' + title + '</h3><p class="cap">' + cap + "</p>" + (rows || '<p class="sub">Not enough cities with ' + MIN_FINISHED + " or more finished parcels yet.</p>") + "</div>";
}
function volumeChart(cities) {
  const top = cities.filter(c => c.booked).slice(0, 10);
  if (!top.length) return "";
  const max = Math.max(...top.map(c => c.booked));
  const rows = top.map(c => '<div class="hb" data-tip="' + esc(c.city + ": " + c.booked + " booked (" + rs(c.bookedAmount) + "). " + c.delivered + " delivered, " + c.returned + " returned, " + c.inProcess + " in process" + (c.deliveredPctClosed == null ? "" : ". " + c.deliveredPctClosed + "% delivered")) + '"><span class="hl" title="' + esc(c.city) + '">' + esc(c.city) + '</span><div><div class="stk" style="width:' + Math.max(4, 100 * c.booked / max) + '%">' +
    (c.delivered ? '<i class="c-del" style="flex:' + c.delivered + '" data-tip="' + esc(c.city + " · Delivered: " + c.delivered) + '"></i>' : "") + (c.returned ? '<i class="c-ret" style="flex:' + c.returned + '" data-tip="' + esc(c.city + " · Returned: " + c.returned) + '"></i>' : "") + (c.inProcess ? '<i class="c-pro" style="flex:' + c.inProcess + '" data-tip="' + esc(c.city + " · In process: " + c.inProcess) + '"></i>' : "") +
    '</div></div><span class="hv">' + c.booked + "<small> · " + (c.deliveredPctClosed == null ? "–" : c.deliveredPctClosed + "%") + "</small></span></div>").join("");
  return '<div class="chart"><h3>Busiest cities</h3><p class="cap">Top ' + top.length + ' cities by parcels booked, split by outcome. Right side: parcels · delivered %</p>' + rows +
    '<div class="key"><span><i class="c-del"></i>Delivered</span><span><i class="c-ret"></i>Returned</span><span><i class="c-pro"></i>In process</span></div></div>';
}

// Chart width follows the screen so numbers stay readable on a phone.
function chartW() { const m = document.querySelector("main"); return Math.max(300, Math.min(760, ((m && m.clientWidth) || 760) - 70)); }
function niceMax(m) { if (m <= 5) return 5; const p = Math.pow(10, Math.floor(Math.log10(m))); const f = m / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; }
function dayBars(title, cap, days, series) {
  if (!days.length) return "";
  const W = chWide(), H = 320;
  const lab = (d) => new Date(d.day + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const col = { "f-bk": "var(--ax,var(--house))", "f-pro": "var(--info,#5b7fd6)", "f-del": "var(--good,var(--pine))", "f-ret": "var(--rust)" };
  let svg, key = "";
  if (series.length === 1) {
    const s = series[0], vals = days.map((d) => d[s.k] || 0), max = chNice(Math.max(1, ...vals));
    svg = days.length < 2 ? chBars({ items: days.map((d, i) => ({ label: lab(d), v: vals[i], tip: lab(d) + " - " + s.name + ": " + vals[i] })), W, H: 260, fmt: (v) => String(Math.round(v)), color: col[s.cls] })
      : chArea({ days: days.map((d) => ({ label: lab(d) })), series: [{ name: s.name, color: col[s.cls], vals, area: true }], W, H, max, fmt: (v) => String(Math.round(v)), tip: (i) => lab(days[i]) + " - " + s.name + ": " + vals[i] });
  } else {
    svg = chStack({ days: days.map((d) => ({ label: lab(d), tip: lab(d) + " - " + series.map((s) => s.name + ": " + (d[s.k] || 0)).join(" · "), parts: series.map((s) => d[s.k] || 0) })), parts: series.map((s) => ({ name: s.name, color: col[s.cls] })), W, H });
    key = '<div class="key">' + series.map((s) => '<span><i style="background:' + col[s.cls] + '"></i>' + s.name + "</span>").join("") + "</div>";
  }
  return '<div class="chart wide"><h3>' + title + '</h3><p class="cap">' + cap + "</p>" + svg + key + "</div>";
}

function ratioSummary(rs0, amt) {
  if (!rs0) return "";
  const cell = (label, x) => '<div style="min-width:140px;padding:8px 12px;border:1px solid rgba(128,128,128,.28);border-radius:10px"><div class="sub">' + label + '</div><div style="font-size:20px;font-weight:700">' + (x == null ? "–" : (amt ? x.amountRatio : x.ratio) == null ? "–" : (amt ? x.amountRatio : x.ratio) + "%") + '</div><div class="sub">' + (x ? (amt ? rs(x.amountDelivered) + " of " + rs(x.amount) : x.delivered + " of " + x.parcels + " parcels") : "") + "</div></div>";
  return '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px">' + cell("Overall", rs0.all) + cell("ISB/RWP (local)", rs0.rider) + cell("TCS", rs0.tcs) + "</div>";
}

function ratioBars(days, amt, sumData) {
  if (!days || !days.length) return "";
  const fa = amt ? "amtRatio" : "ratio", fb = amt ? "localAmtRatio" : "localRatio", W = chWide(), H = 330;
  const lab = (d) => new Date(d.day + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const tipOf = (d) => { const dt = lab(d); return amt ? dt + " - Overall: " + (d.amtRatio == null ? "-" : d.amtRatio + "%") + " (" + rs(d.amtDel) + " of " + rs(d.amt) + ") · ISB/RWP: " + (d.localAmtRatio == null ? "no orders" : d.localAmtRatio + "% (" + rs(d.rAmtDel) + " of " + rs(d.rAmt) + ")")
    : dt + " - Overall: " + (d.ratio == null ? "-" : d.ratio + "%") + " (" + d.delivered + " of " + d.counted + ") · ISB/RWP: " + (d.localRatio == null ? "no orders" : d.localRatio + "% (" + d.riderDelivered + " of " + d.riderTotal + ")"); };
  const svg = days.length < 2 ? chBars({ items: days.map((d) => ({ label: lab(d), v: d[fa] || 0, tip: tipOf(d) })), W, H: 280, fmt: (v) => Math.round(v) + "%", color: "var(--good,var(--pine))" })
    : chArea({ days: days.map((d) => ({ label: lab(d) })), series: [{ name: "Overall", color: "var(--good,var(--pine))", vals: days.map((d) => d[fa]), area: true }, { name: "ISB/RWP", color: "var(--info,var(--house))", vals: days.map((d) => d[fb]) }], W, H: 440, min: 0, max: 100, yf: (v) => (v >= 75 ? 0.45 + 0.55 * (v - 75) / 25 : 0.45 * Math.max(0, v) / 75), ticks: [0, 25, 50, 75, 80, 85, 90, 95, 100], minor: [80, 85, 90, 95], fmt: (v) => Math.round(v) + "%", tip: (i) => tipOf(days[i]) });
  return '<div class="chart wide" style="margin-bottom:14px"><h3>' + (amt ? "Amount delivered by order day" : "Delivery ratio by order day") + '</h3><p class="cap">' + (amt ? "For orders placed each day: share of the order value (Rs) that was delivered, overall and for ISB/RWP. Hover a day for the exact amounts." : "For orders placed each day: overall ratio and ISB/RWP ratio. Hover a day for the exact numbers.") + "</p>" + svg +
    '<div class="key"><span><i style="background:var(--good,var(--pine))"></i>' + (amt ? "Overall amount delivered" : "Overall delivery ratio") + '</span><span><i style="background:var(--info,var(--house))"></i>' + (amt ? "ISB/RWP amount delivered" : "ISB/RWP delivery ratio") + "</span></div>" + ratioSummary(sumData, amt) + "</div>";
}

function stuckChart(d) {
  const e = Object.entries(d.inProcessStatus || {}).sort((a, b) => b[1] - a[1]);
  if (!e.length) return "";
  const issues = new Set(d.issueLabels || []);
  const max = e[0][1], tot = e.reduce((a, x) => a + x[1], 0);
  const rows = e.map(x => '<div class="hb sw" data-tip="' + esc(x[0] + ": " + x[1] + " parcels (" + Math.round(100 * x[1] / tot) + "% of in-process)") + '"><span class="hl" title="' + esc(x[0]) + '">' + esc(x[0]) + '</span><div class="ht"><i class="' + (issues.has(x[0]) ? "c-ret" : "c-pro") + '" style="width:' + Math.max(2, 100 * x[1] / max) + '%"></i></div><span class="hv">' + x[1] + "<small> · " + Math.round(100 * x[1] / tot) + "%</small></span></div>").join("");
  return '<div class="chart wide"><h3>Where in-process parcels are stuck</h3><p class="cap">Latest TCS status of the ' + tot + ' parcels not yet delivered or returned. Red = something needs attention (failed attempt, address or phone problem, hold).</p>' + rows +
    '<div class="key"><span><i class="c-ret"></i>Problem</span><span><i class="c-pro"></i>Normal movement</span></div></div>';
}
function renderCharts() {
  const d = rep.data; if (!d) return;
  const q = d.cities.filter(c => c.closed >= MIN_FINISHED && c.deliveredPctClosed != null)
    .sort((a, b) => b.deliveredPctClosed - a.deliveredPctClosed || b.closed - a.closed);
  const n = Math.min(7, Math.floor(q.length / 2));
  const best = q.slice(0, n), worst = q.slice(q.length - n).reverse();
  const avg = d.totals.deliveredPctClosed;
  const cap = "Cities with " + MIN_FINISHED + "+ finished parcels. Line = overall " + pc(avg) + ". Right side: rate · delivered/finished";
  const dl = d.daily || [];
  $("#repCharts").innerHTML = dayBars("Booked shipments", "Parcels booked with TCS each day (cancelled left out). Hover a bar for the exact count.", dl, [{ k: "booked", name: "Booked", cls: "f-bk" }]) +
    dayBars("In-process, delivered and returned shipments", "Where the parcels booked each day ended up. Hover a bar for the exact count.", dl, [{ k: "inProcess", name: "In process", cls: "f-pro" }, { k: "delivered", name: "Delivered", cls: "f-del" }, { k: "returned", name: "Returned", cls: "f-ret" }]) +
    stuckChart(d) + donutChart(d.totals) + volumeChart(d.cities) +
    rateBars("Highest delivery rate", cap, best, "c-del", avg) + rateBars("Lowest delivery rate", cap, worst, "c-ret", avg);
}

function renderCities() {
  const d = rep.data; if (!d) return;
  const q = ($("#repSearch").value || "").trim().toLowerCase();
  let rows = d.cities.filter(c => c.booked && (!q || c.city.toLowerCase().includes(q)));
  const k = rep.sort, dir = rep.dir;
  rows = rows.slice().sort((a, b) => {
    if (k === "city") return dir * a.city.localeCompare(b.city);
    const av = a[k] == null ? -1 : a[k], bv = b[k] == null ? -1 : b[k];
    return (av - bv) * dir || b.booked - a.booked || a.city.localeCompare(b.city);
  });
  document.querySelectorAll("th[data-sort]").forEach(th => {
    const base = th.textContent.replace(/\s*[▲▼]$/, "");
    th.textContent = base + (th.dataset.sort === k ? (dir > 0 ? " ▲" : " ▼") : "");
  });
  $("#repBody").innerHTML = rows.length ? rows.map(c =>
    "<tr><td>" + esc(c.city) + "</td>" +
    '<td class="num">' + c.booked + '<div class="sub">' + rs(c.bookedAmount) + "</div></td>" +
    '<td class="num">' + c.delivered + "</td>" +
    '<td class="num">' + (c.returned ? '<span class="flag">' + c.returned + "</span>" : 0) + "</td>" +
    '<td class="num">' + (c.inProcess ? '<span data-tip="' + esc(statusLine(c.status)) + '">' + c.inProcess + "</span>" : 0) + "</td>" +
    '<td class="num">' + rs(c.deliveredAmount) + "</td>" +
    '<td class="num">' + (c.returned ? rs(c.returnedAmount) + (c.returnedNoAmount ? ' <span class="sub" data-tip="' + c.returnedNoAmount + ' returned parcel(s) not matched to a Shopify order">*</span>' : "") : "–") + "</td>" +
    "<td>" + (c.deliveredPctClosed == null ? '<span class="sub">None finished yet</span>' : "<strong>" + c.deliveredPctClosed + "%</strong>" +
      '<div class="meter"><i style="width:' + c.deliveredPctClosed + '%"></i></div>') + "</td>" +
    '<td class="num">' + (c.deliveredAmountPct == null ? "–" : "<strong>" + c.deliveredAmountPct + "%</strong>") + "</td></tr>").join("")
    : '<tr><td colspan="10" class="empty">' + (q ? "No city matches your search." : "No parcels booked in this date range.") + "</td></tr>";
}
document.querySelectorAll("th[data-sort]").forEach(th => th.onclick = () => {
  const k = th.dataset.sort;
  if (rep.sort === k) rep.dir = -rep.dir; else { rep.sort = k; rep.dir = k === "city" ? 1 : -1; }
  renderCities();
});
document.querySelectorAll("[data-preset]").forEach(b => b.onclick = () => { applyPreset(b.dataset.preset); runReport(); });
["#repFrom", "#repTo"].forEach(s => $(s).onchange = () => document.querySelectorAll("[data-preset]").forEach(b => b.classList.remove("on")));
$("#repRun").onclick = runReport;
$("#repSearch").oninput = renderCities;

/* ---------- hover help (for customer support) ---------- */
const CHIP_TIPS = {
  "Confirmed": "The customer tapped \"Confirm order\" on WhatsApp. Safe to book.",
  "Awaiting reply": "The WhatsApp confirmation was sent, but the customer hasn't replied yet. Call them if it's urgent.",
  "Customer cancelled": "The customer tapped \"Cancel order\" on WhatsApp. Push all ready skips it. Use Cancel & restock to cancel it in Shopify.",
  "Booking…": "This order is being booked on TCS right now. Wait a moment and refresh.",
  "Last push failed": "The last attempt to book this on TCS failed. Fix the problem shown and push it again.",
  "Pick city": "TCS needs a city from its own list. Choose it in the City box before booking.",
  "Wants delivery again": "The customer tapped \"Deliver again\" on WhatsApp. Ask TCS to attempt delivery again.",
  "Wants to cancel": "The customer tapped \"Cancel order\" on WhatsApp after a failed delivery. Arrange the return with TCS.",
  "Asked, no reply": "We sent the \"couldn't deliver\" WhatsApp message, but the customer hasn't replied. Call them.",
};
const TIPS = [
  ["#waSw", "ON: customers automatically get WhatsApp messages: order confirmation, dispatched with tracking number, out for delivery, and delivery problems. OFF: no messages are sent."],
  ["#auto", "ON: orders are booked on TCS automatically. With WhatsApp messages on, this happens only after the customer confirms. OFF: nothing is booked until you press Push."],
  ["#webSw", "ON: phones/browsers that placed a fake order see \"Order on WhatsApp\" instead of Buy now and Checkout on the website. OFF: nobody is blocked."],
  ["#waOpen", "Check the WhatsApp number and message templates. Only needed when setting up or if messages stop working."],
  ["#refresh", "Reload the latest orders from both stores."],
  ['.tab[data-tab="dashboard"]', "One overview of every tab for the date range you pick. Click a card to open that tab."],
  ['.tab[data-tab="waiting"]', "New orders not yet booked on TCS. Check details, then push them to TCS."],
  ['.tab[data-tab="problems"]', "Every parcel still in process with TCS. Filter by status or order date, call the customer, then press Mark done."],
  ['.tab[data-tab="marketing"]', "All orders from both stores, grouped into customers. Sort by date, spend or number of orders to pick who to message."],
  ['.tab[data-tab="abandoned"]', "People who started checkout and left their name and phone or email but didn't order. Contact them, then press Mark done."],
  ['.tab[data-tab="blocked"]', "Devices blocked on the website after a fake order. Unblock someone here if they should be allowed to order again."],
  ["#storeFilter", "Show orders from one store or both. Push all ready only books the orders shown."],
  ["#onlyConfWrap", "Ticked: Push all ready only books orders the customer confirmed on WhatsApp. Unticked: it also books orders still awaiting a reply."],
  ["#pushSel", "Book only the ticked orders on TCS. Each gets marked fulfilled and paid in Shopify, and the customer receives the tracking number."],
  ["#pushAll", "Book every order counted as \"ready\" (city chosen, details OK and confirmed) on TCS in one go. You'll be asked to confirm first."],
  ["#all", "Tick or untick all orders shown."],
  ["#pending .sel", "Tick to include this order in Push selected."],
  ["#pending select[data-id]", "TCS city for this parcel. A red border means check it: the city the customer typed didn't match exactly."],
  ["#pending .flag", "The city was matched by a spelling guess. Make sure it's the right city before booking."],
  [".prepaid", "Already paid. Booked with COD Rs 0, so the rider collects nothing."],
  ["#pending td.num", "Cash on delivery: the amount the TCS rider collects from the customer."],
  [".badge.store-house", "Order from the Chitral House store."],
  [".badge.store-herbs", "Order from the Chitral Herbs store."],
  ["[data-conf]", "Send the WhatsApp confirmation message (Confirm / Cancel buttons) to this customer now."],
  ["[data-cancel]", "Use for fake orders only. Cancels the order in Shopify, puts the stock back, doesn't notify the customer, and blocks their device on the website. Can't be undone."],
  ["[data-handled]", "Press after you've dealt with it (called the customer or TCS). It disappears from this list."],
  ['a[href*="tcsexpress.com/track"]', "Open live TCS tracking for this parcel."],
  ['a[href*="/label/"]', "Open the TCS airway bill (label) PDF to print and stick on the parcel."],
  ['a[href^="tel:"]', "Tap to call the customer."],
  ["[data-unblock]", "Let this person order on the website again. It takes effect on their next page load."],
  ["#blkSearch", "Find a blocked person by order number, name or phone number."],
  ["#p-blocked th:nth-child(4)", "How many times this blocked device came back to the website and was stopped."],
  ['.tab[data-tab="delivery"]', "How many of your TCS parcels were delivered or returned, city by city, for any date range you pick."],
  ['.tab[data-tab="total"]', "The delivery ratio of every order placed on one day, from both stores: TCS parcels tracked live plus orders delivered locally in Islamabad and Rawalpindi (ISB/RWP delivery, from the courier sheet) (from the courier sheet)."],
  ['.tab[data-tab="stock"]', "Packaging-parts stock: levels, alerts, what can be packed, and recording dispatches, returns, deliveries and counts."],
  ['.tab[data-tab="sales"]', "The daily sales report: sales by channel, WhatsApp, Chitral Herbs, products and ad spend for one day."],
  ['.tab[data-tab="waord"]', "Paste WhatsApp orders, check them, and create real Shopify orders."],
  ['.tab[data-tab="setup"]', "Locked settings area. Enter the PIN to open it."],
  ["#setupGo", "Checks the PIN with the server. Nothing opens until it is correct."],
  ["#pfDate", "The day the orders were placed (Pakistan time), or the first day of a range. Defaults to yesterday."],
  ["#pfTo", "Leave empty for one day. Fill it to get one combined report for the whole range."],
  ["#prFetchAds", "Reads that day's spend for each ad account from Windsor.ai and fills the boxes. Accounts Windsor cannot find stay blank."],
  ["#prRun", "Fetches that day's ad spend from Windsor, reads that day's orders from both stores, matches them to the TCS parcels, and works out sales and profit."],
  ["#pfRefresh", "Ask TCS again for every parcel instead of using the results saved in the last 15 minutes."],
  ["#prPdf", "Opens a print view of the report. Choose Save as PDF in the print window; the file is named Sales_Profit_Report_<date>."],
  ["#repRun", "Pull the parcels booked between the two dates from TCS and rebuild the report. Ranges of 3 months or more can take up to a minute."],
  ["#p-delivery th:nth-child(8)", "Delivered ÷ (delivered + returned) by number of parcels. Parcels still on the way are left out until they finish."],
  ["#p-delivery th:nth-child(6)", "COD value of the delivered parcels in this city."],
  ["#p-delivery th:nth-child(7)", "Real order value of returned parcels, read from the Shopify order. * means some returned parcels in that city have no amount and are not counted."],
  ["#p-delivery th:nth-child(9)", "Delivered amount ÷ (delivered + returned amount). Shows how much money, not just how many parcels, came back."],
  ["#waStatus", "Shows whether the WhatsApp number is connected and its quality rating."],
  ["#waTpl", "Shows whether each WhatsApp message template is approved by Meta."],
  ["#waTplNew", "Sends any new message templates to Meta for approval. Existing ones are not changed."],
  ["#codFix", "Lists customers who got the wrong \"Rs 0\" message and lets you send them a correction. Nothing is sent until you confirm."],
  ["#waReg", "Only for first-time setup: connects the WhatsApp number using its 6-digit PIN."],
];
function chipTip(el) {
  const t = el.textContent.trim();
  if (CHIP_TIPS[t]) return CHIP_TIPS[t];
  if (t.startsWith("Booked")) return "Booked on TCS. The order is fulfilled in Shopify and the customer got the tracking number.";
  if (el.classList.contains("bad") && el.closest("#pending")) return "This has to be fixed before the order can be booked. Edit the order in Shopify, then refresh.";
  return "";
}
function applyTips(root) {
  for (const [sel, text] of TIPS) root.querySelectorAll(sel).forEach(el => { if (!el.dataset.tip) el.dataset.tip = text; });
  root.querySelectorAll(".chip").forEach(el => { const t = chipTip(el); if (t) el.dataset.tip = t; });
  root.querySelectorAll('.sub').forEach(el => { if (!el.dataset.tip && /^Typed:/.test(el.textContent)) el.dataset.tip = "The city exactly as the customer typed it at checkout."; });
}
(function () {
  const tip = $("#tip"); let cur = null, timer = null;
  function place(el) {
    const r = el.getBoundingClientRect(); tip.style.left = "0px"; tip.style.top = "0px";
    const w = tip.offsetWidth, h = tip.offsetHeight, vw = innerWidth, vh = innerHeight;
    let x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8);
    let y = r.bottom + 8; if (y + h > vh - 8) y = Math.max(8, r.top - h - 8);
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  function show(el) { cur = el; clearTimeout(timer); timer = setTimeout(() => { if (cur !== el) return; tip.textContent = el.dataset.tip; place(el); tip.classList.add("on"); }, 350); }
  function hide() { cur = null; clearTimeout(timer); tip.classList.remove("on"); }
  document.addEventListener("mouseover", (e) => { const el = e.target.closest && e.target.closest("[data-tip]"); if (el === cur) return; if (el) show(el); else hide(); });
  document.addEventListener("focusin", (e) => { const el = e.target.closest && e.target.closest("[data-tip]"); if (el && e.target.matches(":focus-visible")) show(el); });
  document.addEventListener("focusout", hide);
  document.addEventListener("mousedown", hide);
  addEventListener("scroll", hide, true);
  applyTips(document);
  let q = false;
  new MutationObserver(() => { if (q) return; q = true; requestAnimationFrame(() => { q = false; applyTips(document); }); })
    .observe(document.body, { childList: true, subtree: true });
})();

/* ---------- phone: the three switches move into the settings panel ---------- */
const smallScreen = window.matchMedia ? window.matchMedia("(max-width:900px)") : { matches: false };
function placeCtrls() {
  const hold = $("#ctrlHold"), bar = document.querySelector("header.top .bar"), anchor = $("#installBtn");
  ["waSw", "auto", "webSw"].forEach(id => { const el = $("#" + id); if (smallScreen.matches) hold.appendChild(el); else if (el.parentNode !== bar) bar.insertBefore(el, anchor); });
}
if (smallScreen.matches) placeCtrls();
if (smallScreen.addEventListener) smallScreen.addEventListener("change", placeCtrls);

/* ---------- phone: label table cells so rows can show as cards ---------- */
let labelQueued = false;
function labelTables() {
  labelQueued = false;
  if (smallMQ()) document.querySelectorAll("#repNote,#p-problems>p.note,#p-abandoned>p.note,#p-blocked .toolbar>p.note").forEach(p => { if (p.closest("details.howto")) return; const d = document.createElement("details"); d.className = "howto"; const sm = document.createElement("summary"); sm.textContent = p.id === "repNote" ? "How this is calculated" : "About this page"; p.parentNode.insertBefore(d, p); d.appendChild(sm); d.appendChild(p); });
  if (smallMQ()) document.querySelectorAll("#salBody details.fold:not([data-pc])").forEach(x => { x.open = false; x.dataset.pc = "1"; });
  document.querySelectorAll("main td.empty").forEach(c => { const t = (c.textContent || "").trim(); c.classList.toggle("skel", /^(Loading|Pulling|Checking)/.test(t)); c.classList.toggle("err", /^Couldn/.test(t)); });
  document.querySelectorAll("main td.empty.err").forEach(c => { if (c.querySelector(".retry")) return; const b = document.createElement("button"); b.type = "button"; b.className = "btn retry"; b.textContent = "Try again"; b.onclick = () => refreshPanel(false); c.appendChild(b); });
  document.querySelectorAll("main table").forEach(t => {
    let heads = [...t.querySelectorAll("thead th")].map(h => (h.textContent || "").trim());
    let headRow = null;
    if (!heads.length) { headRow = [...t.querySelectorAll("tr")].find(r => r.children.length && [...r.children].every(c => c.tagName === "TH")) || null; if (headRow) heads = [...headRow.children].map(h => (h.textContent || "").trim()); }
    if (heads.length < 3) return;
    t.classList.add("cardt");
    if (headRow) headRow.classList.add("hrow");
    const first = [...t.querySelectorAll("tr")].find(r => r !== headRow && r.querySelector("td"));
    if (first && first.children.length > 3) { const nn = [...first.children].slice(1).filter(c => c.classList.contains("n") || c.classList.contains("num")).length; t.classList.toggle("cardn", nn >= (first.children.length - 1) * 0.6); }
    t.querySelectorAll("tr").forEach(r => {
      if (r === headRow || !r.querySelector("td")) return;
      if (r.dataset.lab === "1" && r.dataset.labn === String(heads.length)) return;
      [...r.children].forEach((c, i) => { if (c.tagName === "TD" && !c.hasAttribute("colspan")) c.setAttribute("data-label", heads[i] || ""); });
      r.dataset.lab = "1"; r.dataset.labn = String(heads.length);
    });
  });
}
new MutationObserver(() => { if (!labelQueued) { labelQueued = true; requestAnimationFrame(labelTables); } }).observe(document.querySelector("main"), { childList: true, subtree: true });

/* ---------- installable app (home screen icon on Android and iPhone) ---------- */
try {
  const ml = document.createElement("link"); ml.rel = "manifest"; ml.href = "/orders/" + encodeURIComponent(KEY) + "/manifest.webmanifest"; document.head.appendChild(ml);
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/orders/" + encodeURIComponent(KEY) + "/sw.js", { scope: "/orders/" + encodeURIComponent(KEY) }).catch(() => {});
  let installEv = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEv = e; $("#installBtn").hidden = false; });
  $("#installBtn").onclick = async () => { if (!installEv) return; installEv.prompt(); try { await installEv.userChoice; } catch (e) {} installEv = null; $("#installBtn").hidden = true; };
  window.addEventListener("appinstalled", () => { $("#installBtn").hidden = true; });
} catch (e) {}

/* ---------- load ---------- */
async function load() {
  try {
    const r = await fetch(API); const d = await r.json();
    if (!r.ok) throw new Error(d.error || r.status);
    state = d;
    $("#storeNames").textContent = (d.stores || []).join(" + ");
    renderWaiting(); renderBlocked();
    if (dash.loaded && !$("#p-dashboard").hidden) runDash();
    log((d.storeErrors || []).map(e => e.store + ": " + e.error).join("  ·  "));
  } catch (e) {
    log("Couldn't load orders: " + e.message);
    $("#pending").innerHTML = '<tr><td colspan="7" class="empty">Couldn\'t load orders. Check your connection and refresh.</td></tr>';
  }
}
/* ---------- desktop shell: grouped sidebar, brand, breadcrumbs, page title, sliding highlight (look only) ---------- */
(function () {
  var nav = document.querySelector("nav.tabs"), side = document.getElementById("side"), main = document.querySelector("main.wrap");
  if (!nav || !side || !main) return;
  var order = ["dashboard", "waiting", "waord", "problems", "returns", "advice", "sheets", "abandoned", "blocked", "delivery", "total", "codpay", "sales", "setup", "stock", "marketing", "connections", "appearance"];
  var map = { dashboard: "Daily work", waiting: "Orders", waord: "Orders", problems: "Orders", returns: "Orders", advice: "Orders", sheets: "Orders", abandoned: "Orders", blocked: "Orders", delivery: "Reports", total: "Reports", codpay: "Reports", sales: "Reports", setup: "Reports", stock: "Reports", marketing: "Growth", connections: "Setup", appearance: "Setup" };
  var names = { waiting: "Waiting to book", waord: "WhatsApp orders", problems: "Delivery problems", returns: "Return orders", advice: "Shipper advice", sheets: "Sheets", abandoned: "Abandoned carts", blocked: "Blocked", delivery: "TCS delivery report", total: "Total delivery report", codpay: "COD payments", sales: "Sales report", setup: "Profit report", stock: "Stock", marketing: "Marketing Workflow", connections: "Connections", appearance: "Appearance", dashboard: "Dashboard" };
  var tabs = {}; [].forEach.call(nav.querySelectorAll(".tab"), function (t) { tabs[t.getAttribute("data-tab")] = t; });
  var last = "";
  order.forEach(function (k) {
    var t = tabs[k]; if (!t) return;
    if (map[k] !== last) { var g = document.createElement("div"); g.className = "sgroup"; g.textContent = map[k]; nav.appendChild(g); last = map[k]; }
    nav.appendChild(t);
  });
  var logo = document.querySelector(".logoimg");
  var sb = document.createElement("a"); sb.className = "sbrand"; sb.href = "#dashboard"; sb.setAttribute("aria-label", "Dashboard");
  sb.innerHTML = logo ? '<img alt="Chitral House" src="' + logo.src + '">' : "<span class=\"sbname\">Chitral House</span>";
  side.insertBefore(sb, side.firstChild);
  var cb = document.createElement("button"); cb.type = "button"; cb.className = "collapse"; cb.setAttribute("aria-label", "Fold the sidebar");
  cb.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M16 10l-2 2 2 2"/></svg>';
  cb.onclick = function (e) { e.preventDefault(); e.stopPropagation(); apSave({ rail: "icons" }); }; sb.appendChild(cb);
  var bar = document.querySelector("header.top .bar");
  if (bar) {
    var dt = document.createElement("div"); dt.className = "tbdate crumbs"; dt.id = "tbCrumbs"; dt.innerHTML = "<span>Chitral House</span>";
    var right = document.createElement("div"); right.className = "tbright";
    right.innerHTML = '<button type="button" class="tbl ic" id="mxTheme" aria-label="Switch light or dark"></button>' +
      '<button type="button" class="tbl ic" id="tbBell" aria-label="Orders waiting to book"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg><span class="dot" id="tbDot" hidden></span></button>';
    var brand = bar.querySelector(".brand"); bar.insertBefore(dt, brand || bar.firstChild);
    var anchor = document.getElementById("installBtn"); bar.insertBefore(right, anchor || null);
    document.getElementById("tbBell").onclick = function () { showTab("waiting"); };
    document.getElementById("mxTheme").onclick = function () { apSave({ theme: document.documentElement.getAttribute("data-mx") === "dark" ? "light" : "dark" }); };
    mxIcon();
    var dot = document.getElementById("tbDot"), cw = document.getElementById("cWaiting");
    function bell() { var n = parseInt(cw && cw.textContent, 10); if (n > 0) { dot.hidden = false; dot.textContent = n; } else dot.hidden = true; }
    if (cw) { new MutationObserver(bell).observe(cw, { childList: true, characterData: true, subtree: true }); bell(); }
  }
  var foot = document.createElement("div"); foot.className = "sfoot";
  foot.innerHTML = "<b>Chitral House</b>Shopify orders to TCS, one dashboard.";
  side.appendChild(foot);
  var head = document.createElement("div"); head.className = "pgtitle"; head.id = "pgTitle";
  main.insertBefore(head, main.firstChild);
  function sync() {
    var a = nav.querySelector('.tab[aria-selected="true"]'), k = a && a.getAttribute("data-tab");
    if (!k || k === "dashboard" || !names[k]) { head.hidden = true; var c0 = document.getElementById("tbCrumbs"); if (c0 && k === "dashboard") { c0.dataset.k = "d"; c0.innerHTML = "<span>Chitral House</span><i>›</i><b>Dashboard</b>"; } return; }
    var crumbs = document.getElementById("tbCrumbs"), ckey = map[k] + "|" + names[k];
    if (crumbs && crumbs.dataset.k !== ckey) { crumbs.dataset.k = ckey; crumbs.innerHTML = "<span>Chitral House</span><i>›</i><span>" + map[k] + "</span><i>›</i><b>" + names[k] + "</b>"; if (typeof mxFrom === "function") { mxStagger(crumbs.children, { opacity: 0, transform: "translateX(-8px)" }, 400, MX.p3, 40, 0); } }
    head.hidden = false; head.innerHTML = "<small>" + map[k] + "</small><h1>" + names[k] + "</h1>";
    if (head.dataset.k !== ckey) { head.dataset.k = ckey; if (typeof mxFrom === "function") mxStagger(head.children, { opacity: 0, transform: "translateX(-10px)" }, 450, MX.p3, 50, 60); }
  }
  var pill = document.createElement("div"); pill.className = "snav-pill"; nav.insertBefore(pill, nav.firstChild);
  function movePill(anim) {
    var s = nav.querySelector('.tab[aria-selected="true"]:not(.sub)');
    if (!s || !s.offsetHeight || smallMQ()) { pill.style.opacity = "0"; return; }
    if (!anim) pill.classList.remove("ready");
    pill.style.opacity = "1"; pill.style.width = s.offsetWidth + "px"; pill.style.height = s.offsetHeight + "px"; pill.style.transform = "translate(" + s.offsetLeft + "px," + s.offsetTop + "px)";
    if (!anim) { void pill.offsetWidth; pill.classList.add("ready"); }
  }
  new MutationObserver(function () { movePill(true); sync(); }).observe(nav, { attributes: true, subtree: true, attributeFilter: ["aria-selected", "class"] });
  if (window.ResizeObserver) new ResizeObserver(function () { movePill(false); }).observe(nav);
  new MutationObserver(function () { setTimeout(function () { movePill(false); }, 300); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  addEventListener("load", function () { movePill(false); }); setTimeout(function () { movePill(false); }, 400);
  window.__titleSync = sync; sync(); mxIcon();
})();

function loadAll() { load(); }
$("#refresh").onclick = loadAll;
loadAll();
</script>
</body></html>`;
