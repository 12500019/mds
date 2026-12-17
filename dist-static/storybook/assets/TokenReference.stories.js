import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{a as d,r as E}from"./spacing-CPvXpmY8.js";import{t as W}from"./typography-CmdbCWAc.js";import{c as a,a as c}from"./semantic-BA3GcBxh.js";import{e as H}from"./elevation-Q3BuyeJx.js";import{d as M,e as O}from"./motion-VHIkMJz7.js";const K={title:"파운데이션/Token Reference",parameters:{layout:"padded",docs:{description:{component:"색상 · 타이포그래피 · 간격 · 고도 · 모션 토큰이 src/tokens/ 소스와 실제 컴포넌트 구현에서 얼마나 일치하는지 정리한 현황판이에요. 디자인 변수명과 코드 토큰명을 맞출 때 기준으로 사용하세요."}}}};function y({title:r,sub:t}){return e.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[e.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:a["common/text/default"],margin:0},children:r}),e.jsx("p",{style:{fontSize:14,color:a["common/text/subtlest"],marginTop:"var(--spacing-1-5)",marginBottom:0},children:t})]})}function b({children:r,type:t="info"}){const n={info:{bg:a["common/surface/information/subtle"],border:a["common/stroke/information"],color:a["common/text/information"]},warning:{bg:a["common/surface/warning/subtle"],border:a["common/stroke/warning"],color:a["common/text/warning"]},tip:{bg:a["common/surface/success/subtle"],border:a["common/stroke/success"],color:a["common/text/success"]}}[t];return e.jsx("div",{style:{background:n.bg,borderLeft:`4px solid ${n.border}`,borderRadius:"0 8px 8px 0",padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:n.color,lineHeight:1.6,marginBottom:"var(--spacing-6)"},children:r})}function l({cols:r}){return e.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${r.length}, 1fr)`,gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:`2px solid ${a["common/stroke/default"]}`,marginBottom:"var(--spacing-1)"},children:r.map(t=>e.jsx("span",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:c.gray[500],textTransform:"uppercase",letterSpacing:"0.06em"},children:t},t))})}function i({hex:r}){return e.jsxs("span",{className:"swatch-cell",children:[e.jsx("span",{className:"swatch",style:{background:r}}),e.jsx("span",{className:"mono",children:r})]})}const I=`
.mds-token-doc {
  --paper: #FAF8F6;
  --paper-raised: #FFFFFF;
  --ink: #211815;
  --ink-soft: #5B5350;
  --muted: #8B837E;
  --line: #E9E3DE;
  --line-strong: #DCD4CD;
  --accent: #EF3B24;
  --accent-soft: #FDECE8;
  --accent-ink: #B02B17;
  --code-bg: #F1ECE7;
  --status-ok: #1F8A5B;
  --status-ok-bg: #E7F5EE;
  --status-warn: #9C6A05;
  --status-warn-bg: #FBF1DD;
  --status-bad: #B23A2A;
  --status-bad-bg: #FBEAE6;
  --swatch-border: rgba(0,0,0,0.08);
  --font-ui: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Malgun Gothic', system-ui, sans-serif;
  --font-mono: ui-monospace, 'JetBrains Mono', 'SFMono-Regular', Menlo, Consolas, monospace;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-ui);
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  border-radius: 12px;
}
@media (prefers-color-scheme: dark) {
  .mds-token-doc {
    --paper: #191512;
    --paper-raised: #221D19;
    --ink: #F3EDE8;
    --ink-soft: #C9C0BA;
    --muted: #948C86;
    --line: #372F2A;
    --line-strong: #453B34;
    --accent: #FF6B4F;
    --accent-soft: #3A2019;
    --accent-ink: #FFB7A3;
    --code-bg: #241E1A;
    --status-ok: #3FCB93;
    --status-ok-bg: #14261E;
    --status-warn: #E3A93E;
    --status-warn-bg: #2B2213;
    --status-bad: #F08469;
    --status-bad-bg: #2C1D19;
    --swatch-border: rgba(255,255,255,0.14);
  }
}
.mds-token-doc, .mds-token-doc *, .mds-token-doc *::before, .mds-token-doc *::after { box-sizing: border-box; }
.mds-token-doc code, .mds-token-doc .mono { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
.mds-token-doc .doc-wrap { max-width: 960px; margin: 0 auto; padding: 0 var(--spacing-6) var(--spacing-16); }
.mds-token-doc header.doc { padding: var(--spacing-10) var(--spacing-6) var(--spacing-5); max-width: 960px; margin: 0 auto; }
.mds-token-doc .eyebrow { font-size: 11px; font-weight: var(--font-weight-bold); letter-spacing: 0.09em; text-transform: uppercase; color: var(--accent-ink); margin: 0 0 var(--spacing-2-5); }
.mds-token-doc h1 { font-size: 26px; font-weight: var(--font-weight-bold); letter-spacing: -0.01em; margin: 0 0 var(--spacing-2-5); text-wrap: balance; }
.mds-token-doc .lede { font-size: 14.5px; color: var(--ink-soft); max-width: 640px; margin: 0 0 var(--spacing-1); line-height: 1.7; }
.mds-token-doc .meta { font-size: 12.5px; color: var(--muted); margin-top: var(--spacing-3-5); }
.mds-token-doc nav.jump { position: sticky; top: 0; z-index: 5; background: var(--paper); border-bottom: 1px solid var(--line); padding: var(--spacing-3) var(--spacing-6); display: flex; gap: var(--spacing-2); overflow-x: auto; }
.mds-token-doc nav.jump a { flex: none; font-size: 12.5px; font-weight: var(--font-weight-bold); color: var(--ink-soft); text-decoration: none; padding: var(--spacing-1-5) var(--spacing-3); border-radius: 999px; border: 1px solid var(--line); white-space: nowrap; }
.mds-token-doc nav.jump a:hover { border-color: var(--accent); color: var(--accent-ink); }
.mds-token-doc section.cat { padding-top: var(--spacing-12); scroll-margin-top: 56px; }
.mds-token-doc section.cat:first-of-type { padding-top: var(--spacing-8); }
.mds-token-doc .cat-head { display: flex; align-items: baseline; justify-content: space-between; gap: var(--spacing-4); flex-wrap: wrap; margin-bottom: var(--spacing-1-5); }
.mds-token-doc .cat-head h2 { font-size: 19px; font-weight: var(--font-weight-bold); margin: 0; letter-spacing: -0.01em; }
.mds-token-doc .cat-desc { font-size: 13.5px; color: var(--ink-soft); margin: var(--spacing-1-5) 0 var(--spacing-1); max-width: 640px; }
.mds-token-doc .source { font-size: 12px; color: var(--muted); margin: 0 0 var(--spacing-4-5); }
.mds-token-doc .source code { color: var(--ink-soft); background: var(--code-bg); padding: var(--spacing-0-5) var(--spacing-1); border-radius: 4px; }
.mds-token-doc .status { display: inline-flex; align-items: center; gap: var(--spacing-1-5); font-size: 11.5px; font-weight: var(--font-weight-bold); padding: var(--spacing-1) var(--spacing-2-5) var(--spacing-1) var(--spacing-2); border-radius: 999px; white-space: nowrap; }
.mds-token-doc .status::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.mds-token-doc .status.ok { background: var(--status-ok-bg); color: var(--status-ok); }
.mds-token-doc .status.warn { background: var(--status-warn-bg); color: var(--status-warn); }
.mds-token-doc .status.bad { background: var(--status-bad-bg); color: var(--status-bad); }
.mds-token-doc .table-wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; background: var(--paper-raised); }
.mds-token-doc table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 560px; }
.mds-token-doc thead th { text-align: left; font-size: 10.5px; font-weight: var(--font-weight-bold); text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); padding: var(--spacing-2-5) var(--spacing-3-5); border-bottom: 1px solid var(--line-strong); white-space: nowrap; }
.mds-token-doc tbody td { padding: var(--spacing-2) var(--spacing-3-5); border-bottom: 1px solid var(--line); vertical-align: middle; color: var(--ink-soft); }
.mds-token-doc tbody tr:last-child td { border-bottom: none; }
.mds-token-doc tbody tr:hover td { background: var(--accent-soft); }
.mds-token-doc td.token { color: var(--ink); font-weight: var(--font-weight-bold); white-space: nowrap; }
.mds-token-doc td.value { white-space: nowrap; color: var(--ink); }
.mds-token-doc td.note { color: var(--muted); font-size: 12.5px; }
.mds-token-doc .swatch-cell { display: flex; align-items: center; gap: var(--spacing-2); white-space: nowrap; }
.mds-token-doc .swatch { width: 18px; height: 18px; border-radius: 5px; flex: none; border: 1px solid var(--swatch-border); }
.mds-token-doc .subhead { font-size: 11px; font-weight: var(--font-weight-bold); text-transform: uppercase; letter-spacing: 0.07em; color: var(--muted); margin: var(--spacing-6) 0 var(--spacing-2); }
.mds-token-doc .subhead:first-child { margin-top: 0; }
.mds-token-doc .callout { border: 1px solid var(--line-strong); border-left: 3px solid var(--accent); background: var(--paper-raised); border-radius: 0 8px 8px 0; padding: var(--spacing-3) var(--spacing-4); font-size: 13px; color: var(--ink-soft); line-height: 1.65; margin: var(--spacing-4) 0 0; }
.mds-token-doc .callout code { background: var(--code-bg); padding: var(--spacing-0-5) var(--spacing-1); border-radius: 4px; color: var(--ink); }
.mds-token-doc .checklist { display: flex; flex-direction: column; gap: var(--spacing-3); }
.mds-token-doc .check-item { display: grid; grid-template-columns: 22px 1fr; gap: var(--spacing-2-5); border: 1px solid var(--line); background: var(--paper-raised); border-radius: 10px; padding: var(--spacing-3-5) var(--spacing-4); }
.mds-token-doc .check-item.resolved { opacity: 0.6; }
.mds-token-doc .check-item .n { font-size: 12px; font-weight: var(--font-weight-bold); color: var(--muted); padding-top: var(--spacing-0-5); }
.mds-token-doc .check-item h3 { font-size: 14px; margin: 0 0 var(--spacing-1); font-weight: var(--font-weight-bold); }
.mds-token-doc .check-item h3.done { text-decoration: line-through; }
.mds-token-doc .check-item p { font-size: 13px; color: var(--ink-soft); margin: 0 0 var(--spacing-1-5); line-height: 1.6; }
.mds-token-doc .check-item .fix { font-size: 12.5px; color: var(--status-ok); font-weight: var(--font-weight-bold); }
.mds-token-doc .check-item .fix code { font-family: var(--font-mono); background: var(--status-ok-bg); padding: var(--spacing-0-5) var(--spacing-1); border-radius: 4px; }
.mds-token-doc footer.doc { margin-top: var(--spacing-14); padding-top: var(--spacing-5); border-top: 1px solid var(--line); font-size: 12px; color: var(--muted); }
.mds-token-doc a { color: var(--accent-ink); }
`,h={name:"미리보기 (전체 문서)",render:()=>{const r={600:"브랜드 기준색",700:"링크 hover",800:"링크 visited",900:"링크 pressed"},t={"000":"page / raised / overlay 배경","050":"sunken 배경",100:"태그/칩 subtlest 배경",200:"subtle 배경, 섬세한 구분선",300:"기본 배경, 기본 구분선·인풋 테두리",400:"비활성 테두리, 비활성 아이콘",500:"비활성 텍스트, 아이콘 보조(subtlest)",600:"힌트 텍스트, 플레이스홀더, 강조 테두리(bold)",700:"기본 아이콘, 보조 텍스트",800:"반전 표면(bold)",900:"기본 텍스트, 반전 표면 최고 강조(boldest)",1e3:"순수 검정 (미사용)"},n=[{token:"common/surface/page",hex:a["common/surface/page"],ref:"gray.000"},{token:"common/surface/sunken",hex:a["common/surface/sunken"],ref:"gray.050"},{token:"common/surface/brand/subtle",hex:a["common/surface/brand/subtle"],ref:"primary.200"},{token:"common/surface/brand/bold",hex:a["common/surface/brand/bold"],ref:"primary.600"},{token:"common/surface/neutral/bold",hex:a["common/surface/neutral/bold"],ref:"gray.800"},{token:"common/text/default",hex:a["common/text/default"],ref:"gray.900"},{token:"common/text/subtle",hex:a["common/text/subtle"],ref:"gray.700"},{token:"common/text/subtlest",hex:a["common/text/subtlest"],ref:"gray.600 (플레이스홀더 겸용)"},{token:"common/text/brand",hex:a["common/text/brand"],ref:"primary.600"},{token:"common/text/danger",hex:a["common/text/danger"],ref:"danger.dark"},{token:"common/stroke/default",hex:a["common/stroke/default"],ref:"gray.300"},{token:"common/stroke/subtle",hex:a["common/stroke/subtle"],ref:"gray.200"},{token:"common/stroke/focused",hex:a["common/stroke/focused"],ref:"primary.600"},{token:"common/link/default",hex:a["common/link/default"],ref:"primary.600"}],g=Object.entries(W).map(([s,o])=>({key:s,fontSize:`${o.fontSize} (${o.px.fontSize}px)`,fontWeight:o.fontWeight,lineHeight:`${o.lineHeight} (${o.px.lineHeight}px)`})),k=[{key:"0",usage:""},{key:"1",usage:""},{key:"2",usage:"gap: var(--spacing-2) (Button)"},{key:"3",usage:"padding: 0 var(--spacing-3) (Button sm)"},{key:"4",usage:"padding: 0 var(--spacing-4) (Button md)"},{key:"5",usage:""},{key:"6",usage:"padding: 0 var(--spacing-6) (Button lg)"},{key:"8",usage:"height: var(--spacing-8) (Button sm)"},{key:"10",usage:"height: var(--spacing-10) (Button md)"},{key:"12",usage:"height: var(--spacing-12) (Button lg)"},{key:"16",usage:""},{key:"20",usage:""},{key:"24",usage:""}],L=Object.entries(H).map(([s,o])=>({key:s,value:o,usage:{none:"테이블 행, 목록 항목",xs:"코드 블록",sm:"카드, 패널",md:"드롭다운, 팝오버",lg:"스티키 헤더, FAB",xl:"토스트, 드로어",overlay:"모달"}[s]})),A=Object.entries(M).map(([s,o])=>({key:s,value:o,usage:{instant:"체크박스, 라디오 토글",fast:"버튼 hover, 포커스 링",normal:"드롭다운, 툴팁, 탭 전환",slow:"모달, 사이드바",xslow:"온보딩, 성공 피드백"}[s]})),V=Object.entries(O).map(([s,o])=>({key:s,value:o,note:s==="emphasized"?"standard와 값 동일 (미해결)":""})),D=[{title:"Typography 컴포넌트가 fontSize 토큰을 참조하지 않음",desc:"Typography.module.css의 모든 variant가 이제 var(--font-size-*), var(--font-weight-*), var(--line-height-*)를 참조해요.",resolved:!0},{title:"h3 / h4의 line-height가 토큰 스케일 밖 값",desc:"1.33 / 1.4였던 값을 lineHeight 토큰의 normal(1.5)로 통일했어요.",resolved:!0},{title:"spacing 토큰이 CSS 변수로 노출되지 않음",desc:"cssVariables.ts에 buildSpacingVariables()를 추가해 --spacing-*, --radius-*로 노출하고, Button.module.css가 이를 참조해요.",resolved:!0},{title:"고도 · 모션 토큰이 src/tokens/에 없음",desc:"src/tokens/elevation.ts, src/tokens/motion.ts로 승격했고, 각 스토리 파일이 이를 import해요.",resolved:!0},{title:"easing.emphasized가 easing.standard와 완전히 동일한 값",desc:"두 토큰 모두 cubic-bezier(.2,0,0,1)이에요. 토큰화는 됐지만 값 자체의 중복은 아직 해소되지 않았어요 — 전용 커브 정의 또는 토큰 통합이 필요해요.",resolved:!1}];return e.jsxs("div",{className:"mds-token-doc",children:[e.jsx("style",{children:I}),e.jsxs("header",{className:"doc",children:[e.jsx("p",{className:"eyebrow",children:"Internal Reference · Design ↔ Engineering"}),e.jsx("h1",{children:"MDS 디자인 토큰 레퍼런스"}),e.jsxs("p",{className:"lede",children:["Storybook 파운데이션 스토리에 실제로 표시되는 값을 ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"src/tokens/"})," 소스와 대조해 정리한 문서예요."]}),e.jsx("p",{className:"meta",children:"생성일 2026-07-06 · 대상 저장소 react/design-system"})]}),e.jsx("nav",{className:"jump",children:[["mds-color","색상"],["mds-type","타이포그래피"],["mds-space","간격 & 반경"],["mds-elevation","고도"],["mds-motion","모션"],["mds-checklist","체크리스트"]].map(([s,o])=>e.jsx("a",{href:`#${s}`,target:"_self",onClick:p=>{var m;p.preventDefault(),(m=document.getElementById(s))==null||m.scrollIntoView({behavior:"smooth",block:"start"})},children:o},s))}),e.jsxs("div",{className:"doc-wrap",children:[e.jsxs("section",{className:"cat",id:"mds-color",children:[e.jsxs("div",{className:"cat-head",children:[e.jsx("h2",{children:"색상 (Color)"}),e.jsx("span",{className:"status ok",children:"완전 연결"})]}),e.jsx("p",{className:"cat-desc",children:"원시 팔레트 → 시맨틱 토큰 → CSS 변수까지 이어지는 카테고리. 다른 카테고리도 이 구조를 따르도록 맞췄어요."}),e.jsxs("p",{className:"source",children:["정의 ",e.jsx("code",{children:"src/tokens/colors.ts"}),", ",e.jsx("code",{children:"src/tokens/semantic.ts"})," → ",e.jsx("code",{children:"cssVariables.ts"})," → ",e.jsx("code",{children:"var(--color-*)"})]}),e.jsx("div",{className:"subhead",children:"원시 팔레트 — Primary"}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"값"}),e.jsx("th",{children:"비고"})]})}),e.jsx("tbody",{children:Object.entries(c.primary).sort(([s],[o])=>Number(s)-Number(o)).map(([s,o])=>e.jsxs("tr",{children:[e.jsxs("td",{className:"token",children:["primary.",s]}),e.jsx("td",{className:"value",children:e.jsx(i,{hex:o})}),e.jsx("td",{className:"note",children:r[s]??""})]},s))})]})}),e.jsx("div",{className:"subhead",children:"원시 팔레트 — Gray / 상태색"}),e.jsxs("p",{className:"cat-desc",style:{marginBottom:"var(--spacing-3)"},children:["Gray 스케일은 ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"#FBFBFB"}),", ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"#222222"}),"처럼 R=G=B 반복 hex(무채색)로만 구성돼요."]}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"값"}),e.jsx("th",{children:"비고"})]})}),e.jsxs("tbody",{children:[["000","050","100","200","300","400","500","600","700","800","900","1000"].map(s=>e.jsxs("tr",{children:[e.jsxs("td",{className:"token",children:["gray.",s]}),e.jsx("td",{className:"value",children:e.jsx(i,{hex:c.gray[s]})}),e.jsx("td",{className:"note",children:t[s]??""})]},s)),e.jsxs("tr",{children:[e.jsx("td",{className:"token",children:"success.base"}),e.jsx("td",{className:"value",children:e.jsx(i,{hex:c.success.base})}),e.jsxs("td",{className:"note",children:["light ",c.success.light," · dark ",c.success.dark]})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"token",children:"warning.base"}),e.jsx("td",{className:"value",children:e.jsx(i,{hex:c.warning.base})}),e.jsxs("td",{className:"note",children:["light ",c.warning.light," · dark ",c.warning.dark]})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"token",children:"danger.base"}),e.jsx("td",{className:"value",children:e.jsx(i,{hex:c.danger.base})}),e.jsxs("td",{className:"note",children:["hover ",c.danger.hover," · active ",c.danger.active]})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"token",children:"info.base"}),e.jsx("td",{className:"value",children:e.jsx(i,{hex:c.info.base})}),e.jsxs("td",{className:"note",children:["light ",c.info.light," · dark ",c.info.dark]})]})]})]})}),e.jsx("div",{className:"subhead",children:"시맨틱 토큰 — 대표값"}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"값"}),e.jsx("th",{children:"참조"})]})}),e.jsx("tbody",{children:n.map(s=>e.jsxs("tr",{children:[e.jsx("td",{className:"token",children:s.token}),e.jsx("td",{className:"value",children:e.jsx(i,{hex:s.hex})}),e.jsx("td",{className:"note",children:s.ref})]},s.token))})]})}),e.jsxs("p",{className:"callout",children:["전체 ",e.jsx("code",{children:"colorTokens"}),"는 background / text / border / icon / link 5개 속성 × subtlest→bold 강조 단계로 약 50개 항목이 있어요. 전체 목록은 ",e.jsx("strong",{children:"파운데이션/Colors → 시맨틱 토큰"})," 스토리를 참고하세요."]})]}),e.jsxs("section",{className:"cat",id:"mds-type",children:[e.jsxs("div",{className:"cat-head",children:[e.jsx("h2",{children:"타이포그래피 (Typography)"}),e.jsx("span",{className:"status ok",children:"완전 연결"})]}),e.jsxs("p",{className:"cat-desc",children:["Display → Title(XL/L/M/S) → Body(XL/L/M/S) → Caption(L/M/S) → Tiny(L/M/S) 15단계 Level 체계예요. 토큰 키는 ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"typography/<level>/<weight>/<auto|reading>"})," slash-path이며, ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"var(--typography-*-font-size)"})," / ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"var(--typography-*-font-weight)"})," / ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"var(--typography-*-line-height)"}),"로 노출돼요. Typography 컴포넌트의 ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"level"}),"/",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"weight"}),"/",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"reading"})," prop이 이 값을 그대로 참조해요."]}),e.jsxs("p",{className:"source",children:["정의 ",e.jsx("code",{children:"src/tokens/typography.ts"})," → ",e.jsx("code",{children:"cssVariables.ts"})," → ",e.jsx("code",{children:"var(--typography-*)"})," → ",e.jsx("code",{children:"src/components/Typography/Typography.tsx"})]}),e.jsx("div",{className:"subhead",children:"토큰 스케일 — Text Styles"}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"font-size"}),e.jsx("th",{children:"weight"}),e.jsx("th",{children:"line-height"})]})}),e.jsx("tbody",{children:g.map(s=>e.jsxs("tr",{children:[e.jsxs("td",{className:"token",children:["typography/",s.key]}),e.jsx("td",{className:"value",children:s.fontSize}),e.jsx("td",{className:"value",children:s.fontWeight}),e.jsx("td",{className:"value",children:s.lineHeight})]},s.key))})]})})]}),e.jsxs("section",{className:"cat",id:"mds-space",children:[e.jsxs("div",{className:"cat-head",children:[e.jsx("h2",{children:"간격 & 반경 (Spacing / Radius)"}),e.jsx("span",{className:"status ok",children:"완전 연결"})]}),e.jsxs("p",{className:"cat-desc",children:["색상과 같은 방식으로 ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"--spacing-*"}),", ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"--radius-*"})," CSS 변수로 노출돼요. Button.module.css는 아직 이 변수 대신 자체 px 값을 써요 — 아래 border radius 각주 참고."]}),e.jsxs("p",{className:"source",children:["정의 ",e.jsx("code",{children:"src/tokens/spacing.ts"})," → ",e.jsx("code",{children:"cssVariables.ts"})," → ",e.jsx("code",{children:"var(--spacing-*)"})," / ",e.jsx("code",{children:"var(--radius-*)"})]}),e.jsx("div",{className:"subhead",children:"spacing scale"}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"값"}),e.jsx("th",{children:"실사용 예"})]})}),e.jsx("tbody",{children:k.map(s=>e.jsxs("tr",{children:[e.jsxs("td",{className:"token",children:["spacing[",s.key,"]"]}),e.jsx("td",{className:"value",children:d[s.key]}),e.jsx("td",{className:"note",style:s.usage?{color:"var(--status-ok)"}:void 0,children:s.usage||"—"})]},s.key))})]})}),e.jsx("div",{className:"subhead",children:"Radius — Level (radius.<level>.<size>)"}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"값"})]})}),e.jsx("tbody",{children:Object.entries(E).flatMap(([s,o])=>Object.entries(o).map(([p,m])=>e.jsxs("tr",{children:[e.jsxs("td",{className:"token",children:["radius.",s,".",p]}),e.jsx("td",{className:"value",children:m})]},`${s}.${p}`)))})]})}),e.jsxs("p",{className:"callout",children:["Button의 ",e.jsx("code",{children:"sm/md/lg"})," border-radius(6/8/10px)는 위 스케일과 정확히 맞물리지 않아 그대로 두었어요 — 시각 변경이 필요한 별도 결정 사항이에요. 적용 예시는 ",e.jsx("strong",{children:"파운데이션/Radius"})," 스토리를 참고하세요."]})]}),e.jsxs("section",{className:"cat",id:"mds-elevation",children:[e.jsxs("div",{className:"cat-head",children:[e.jsx("h2",{children:"고도 (Elevation)"}),e.jsx("span",{className:"status ok",children:"완전 연결"})]}),e.jsxs("p",{className:"cat-desc",children:[e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"src/tokens/elevation.ts"}),"로 승격했고, ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"var(--elevation-*)"}),"로도 노출돼요."]}),e.jsxs("p",{className:"source",children:["정의 ",e.jsx("code",{children:"src/tokens/elevation.ts"})," → ",e.jsx("code",{children:"cssVariables.ts"})," → ",e.jsx("code",{children:"var(--elevation-*)"})," · 사용처 ",e.jsx("code",{children:"src/stories/Elevation.stories.tsx"})]}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"box-shadow"}),e.jsx("th",{children:"용도"})]})}),e.jsx("tbody",{children:L.map(s=>e.jsxs("tr",{children:[e.jsxs("td",{className:"token",children:["elevation.",s.key]}),e.jsx("td",{className:"value",style:{fontFamily:"var(--font-mono)",fontSize:11},children:s.value}),e.jsx("td",{className:"note",children:s.usage})]},s.key))})]})})]}),e.jsxs("section",{className:"cat",id:"mds-motion",children:[e.jsxs("div",{className:"cat-head",children:[e.jsx("h2",{children:"모션 (Motion)"}),e.jsx("span",{className:"status ok",children:"완전 연결"})]}),e.jsxs("p",{className:"cat-desc",children:[e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"src/tokens/motion.ts"}),"로 승격했어요. 다만 ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"easing.emphasized"}),"가 ",e.jsx("code",{style:{background:"var(--code-bg)",padding:"var(--spacing-0-5) var(--spacing-1)",borderRadius:4},children:"easing.standard"}),"와 값이 같은 문제는 아직 남아 있어요."]}),e.jsxs("p",{className:"source",children:["정의 ",e.jsx("code",{children:"src/tokens/motion.ts"})," → ",e.jsx("code",{children:"cssVariables.ts"})," → ",e.jsx("code",{children:"var(--motion-duration-*)"})," / ",e.jsx("code",{children:"var(--motion-easing-*)"})," · 사용처 ",e.jsx("code",{children:"src/stories/Motion.stories.tsx"})]}),e.jsx("div",{className:"subhead",children:"duration"}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"값"}),e.jsx("th",{children:"용도"})]})}),e.jsx("tbody",{children:A.map(s=>e.jsxs("tr",{children:[e.jsxs("td",{className:"token",children:["duration.",s.key]}),e.jsx("td",{className:"value",children:s.value}),e.jsx("td",{className:"note",children:s.usage})]},s.key))})]})}),e.jsx("div",{className:"subhead",children:"easing"}),e.jsx("div",{className:"table-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"토큰"}),e.jsx("th",{children:"값"}),e.jsx("th",{children:"비고"})]})}),e.jsx("tbody",{children:V.map(s=>e.jsxs("tr",{style:s.note?{background:"var(--status-warn-bg)"}:void 0,children:[e.jsxs("td",{className:"token",children:["easing.",s.key]}),e.jsx("td",{className:"value",style:{fontFamily:"var(--font-mono)",fontSize:11},children:s.value}),e.jsx("td",{className:"note",style:s.note?{color:"var(--status-bad)",fontWeight:"var(--font-weight-bold)"}:void 0,children:s.note})]},s.key))})]})})]}),e.jsxs("section",{className:"cat",id:"mds-checklist",children:[e.jsx("div",{className:"cat-head",children:e.jsx("h2",{children:"네이밍 통일 체크리스트"})}),e.jsx("p",{className:"cat-desc",children:"4개 항목은 토큰화 작업으로 해소됐어요. 아직 값 자체의 결정이 필요한 1개 항목이 남아 있어요."}),e.jsx("div",{className:"checklist",children:D.map((s,o)=>e.jsxs("div",{className:`check-item${s.resolved?" resolved":""}`,children:[e.jsx("span",{className:"n",children:s.resolved?"✓":String(o+1).padStart(2,"0")}),e.jsxs("div",{children:[e.jsx("h3",{className:s.resolved?"done":void 0,children:s.title}),e.jsx("p",{children:s.desc})]})]},s.title))})]}),e.jsxs("footer",{className:"doc",children:["이 문서는 ",e.jsx("code",{children:"src/tokens/*.ts"}),"와 ",e.jsx("code",{children:"src/stories/*.stories.tsx"}),", 각 컴포넌트의 ",e.jsx("code",{children:"*.module.css"}),"를 직접 대조해 생성했어요."]})]})]})}},u={name:"타이포그래피 대조",render:()=>{const r=Object.entries(W).map(([t,n])=>({key:t,fontSize:`${n.fontSize} (${n.px.fontSize}px)`,fontWeight:n.fontWeight,lineHeight:`${n.lineHeight} (${n.px.lineHeight}px)`}));return e.jsxs("div",{style:{maxWidth:900},children:[e.jsx(y,{title:"타이포그래피 — 토큰 vs 구현",sub:"Typography 컴포넌트의 level/weight/reading prop이 src/tokens/typography.ts의 typography 객체를 CSS 변수(var(--typography-*))로 그대로 참조해요."}),e.jsxs(b,{type:"tip",children:["토큰 키는 이미지 스펙의 Text Styles 컬럼과 동일한 ",e.jsx("code",{children:"typography/<level>/<weight>/<auto|reading>"})," slash-path예요. 모든 Level이 regular · medium · bold 세 굵기를 세트로 가져요. reading 행간은 title-s · body · caption에만 있고, 없는 Level에서 요청하면 같은 굵기의 auto 행간으로 대체돼요."]}),e.jsx("h3",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:a["common/text/default"],marginBottom:"var(--spacing-2-5)"},children:"typography 토큰 (src/tokens/typography.ts)"}),e.jsx(l,{cols:["토큰","font-size","weight","line-height"]}),r.map(t=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:`1px solid ${a["common/stroke/subtle"]}`},children:[e.jsxs("code",{style:{fontFamily:"monospace",fontSize:12,color:a["common/text/subtle"]},children:["typography/",t.key]}),e.jsx("span",{style:{fontSize:13,color:a["common/text/default"]},children:t.fontSize}),e.jsx("span",{style:{fontSize:13,color:a["common/text/default"]},children:t.fontWeight}),e.jsx("span",{style:{fontSize:13,color:a["common/text/subtlest"]},children:t.lineHeight})]},t.key))]})}},v={name:"간격 대조",render:()=>{const r=[{key:"0",px:d[0],usage:""},{key:"1",px:d[1],usage:""},{key:"2",px:d[2],usage:"Button.module.css — gap: var(--spacing-2)"},{key:"3",px:d[3],usage:"Button.module.css — padding: 0 var(--spacing-3)"},{key:"4",px:d[4],usage:"Button.module.css — padding: 0 var(--spacing-4)"},{key:"6",px:d[6],usage:"Button.module.css — padding: 0 var(--spacing-6)"},{key:"8",px:d[8],usage:"Button.module.css — height: var(--spacing-8) (sm)"},{key:"10",px:d[10],usage:"Button.module.css — height: var(--spacing-10) (md)"},{key:"12",px:d[12],usage:"Button.module.css — height: var(--spacing-12) (lg)"}];return e.jsxs("div",{style:{maxWidth:900},children:[e.jsx(y,{title:"간격 — 토큰 vs 구현",sub:"spacing 토큰이 색상과 같은 방식으로 CSS 변수로 노출되고, Button.module.css가 이를 직접 참조해요."}),e.jsxs(b,{type:"tip",children:[e.jsx("code",{children:"src/tokens/cssVariables.ts"}),"에 ",e.jsx("code",{children:"buildSpacingVariables()"}),"를 추가해 ",e.jsx("code",{children:"--spacing-*"}),", ",e.jsx("code",{children:"--radius-*"}),"로 노출했어요. 이제 값이 바뀌면 컴포넌트에도 자동으로 반영돼요."]}),e.jsx(l,{cols:["토큰","값","실사용 예"]}),r.map(t=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 2fr",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:`1px solid ${a["common/stroke/subtle"]}`,alignItems:"center"},children:[e.jsxs("code",{style:{fontFamily:"monospace",fontSize:12,color:a["common/text/subtle"]},children:["spacing[",t.key,"]"]}),e.jsx("span",{style:{fontSize:13,color:a["common/text/default"]},children:t.px}),e.jsx("span",{style:{fontSize:12.5,color:t.usage?a["common/text/success"]:c.gray[400]},children:t.usage||"—"})]},t.key)),e.jsx("h3",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:a["common/text/default"],margin:"var(--spacing-8) 0 var(--spacing-2-5)"},children:"radius — Level (radius.<level>.<size>)"}),e.jsx(l,{cols:["토큰","값"]}),Object.entries(E).flatMap(([t,n])=>Object.entries(n).map(([g,k])=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:`1px solid ${a["common/stroke/subtle"]}`},children:[e.jsxs("code",{style:{fontFamily:"monospace",fontSize:12,color:a["common/text/subtle"]},children:["radius.",t,".",g]}),e.jsx("span",{style:{fontSize:13,color:a["common/text/default"]},children:k})]},`${t}.${g}`))),e.jsxs(b,{type:"warning",children:["Button의 ",e.jsx("code",{children:"sm/md/lg"})," border-radius(6/8/10px)는 위 radius 스케일과 정확히 일치하지 않아 그대로 두었어요. 토큰 연결 문제가 아니라 시각적 크기를 바꿀지 말지에 대한 별도 디자인 결정이 필요해요."]})]})}},x={name:"고도 · 모션",render:()=>e.jsxs("div",{style:{maxWidth:900},children:[e.jsx(y,{title:"고도 · 모션 — 토큰화 완료",sub:"둘 다 src/tokens/에 정식 파일로 승격했고, 각 파운데이션 스토리 파일이 이를 import해서 사용해요."}),e.jsxs(b,{type:"tip",children:[e.jsx("code",{children:"src/tokens/elevation.ts"}),", ",e.jsx("code",{children:"src/tokens/motion.ts"}),"가 새로 생겼고,",e.jsx("code",{children:"src/stories/Elevation.stories.tsx"})," / ",e.jsx("code",{children:"Motion.stories.tsx"}),"의 로컬 상수는 제거했어요."]}),e.jsx("h3",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:a["common/text/default"],marginBottom:"var(--spacing-2-5)"},children:"elevation (그림자)"}),e.jsx(l,{cols:["토큰","box-shadow"]}),Object.entries(H).map(([r,t])=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 3fr",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:`1px solid ${a["common/stroke/subtle"]}`},children:[e.jsxs("code",{style:{fontFamily:"monospace",fontSize:12,color:a["common/text/subtle"]},children:["elevation.",r]}),e.jsx("code",{style:{fontFamily:"monospace",fontSize:11,color:a["common/text/subtlest"],wordBreak:"break-all"},children:t})]},r)),e.jsx("h3",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:a["common/text/default"],margin:"var(--spacing-8) 0 var(--spacing-2-5)"},children:"motion.duration"}),e.jsx(l,{cols:["토큰","값"]}),Object.entries(M).map(([r,t])=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:`1px solid ${a["common/stroke/subtle"]}`},children:[e.jsxs("code",{style:{fontFamily:"monospace",fontSize:12,color:a["common/text/subtle"]},children:["duration.",r]}),e.jsx("span",{style:{fontSize:13,color:a["common/text/default"]},children:t})]},r)),e.jsx("h3",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:a["common/text/default"],margin:"var(--spacing-8) 0 var(--spacing-2-5)"},children:"motion.easing"}),e.jsx(l,{cols:["토큰","값","비고"]}),Object.entries(O).map(([r,t])=>{const n=r==="emphasized"?"standard와 값 동일 (미해결)":"";return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 2fr 1fr",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:`1px solid ${a["common/stroke/subtle"]}`,background:n?a["common/surface/warning/subtle"]:"transparent"},children:[e.jsxs("code",{style:{fontFamily:"monospace",fontSize:12,color:a["common/text/subtle"]},children:["easing.",r]}),e.jsx("code",{style:{fontFamily:"monospace",fontSize:11,color:a["common/text/subtlest"]},children:t}),e.jsx("span",{style:{fontSize:12,color:a["common/text/warning"],fontWeight:n?"var(--font-weight-bold)":"var(--font-weight-regular)"},children:n})]},r)})]})};var f,j,N;h.parameters={...h.parameters,docs:{...(f=h.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: '미리보기 (전체 문서)',
  render: () => {
    const primaryNotes: Record<string, string> = {
      '600': '브랜드 기준색',
      '700': '링크 hover',
      '800': '링크 visited',
      '900': '링크 pressed'
    };
    const grayNotes: Record<string, string> = {
      '000': 'page / raised / overlay 배경',
      '050': 'sunken 배경',
      '100': '태그/칩 subtlest 배경',
      '200': 'subtle 배경, 섬세한 구분선',
      '300': '기본 배경, 기본 구분선·인풋 테두리',
      '400': '비활성 테두리, 비활성 아이콘',
      '500': '비활성 텍스트, 아이콘 보조(subtlest)',
      '600': '힌트 텍스트, 플레이스홀더, 강조 테두리(bold)',
      '700': '기본 아이콘, 보조 텍스트',
      '800': '반전 표면(bold)',
      '900': '기본 텍스트, 반전 표면 최고 강조(boldest)',
      '1000': '순수 검정 (미사용)'
    };
    const semanticRows: {
      token: string;
      hex: string;
      ref: string;
    }[] = [{
      token: 'common/surface/page',
      hex: colorTokens['common/surface/page'],
      ref: 'gray.000'
    }, {
      token: 'common/surface/sunken',
      hex: colorTokens['common/surface/sunken'],
      ref: 'gray.050'
    }, {
      token: 'common/surface/brand/subtle',
      hex: colorTokens['common/surface/brand/subtle'],
      ref: 'primary.200'
    }, {
      token: 'common/surface/brand/bold',
      hex: colorTokens['common/surface/brand/bold'],
      ref: 'primary.600'
    }, {
      token: 'common/surface/neutral/bold',
      hex: colorTokens['common/surface/neutral/bold'],
      ref: 'gray.800'
    }, {
      token: 'common/text/default',
      hex: colorTokens['common/text/default'],
      ref: 'gray.900'
    }, {
      token: 'common/text/subtle',
      hex: colorTokens['common/text/subtle'],
      ref: 'gray.700'
    }, {
      token: 'common/text/subtlest',
      hex: colorTokens['common/text/subtlest'],
      ref: 'gray.600 (플레이스홀더 겸용)'
    }, {
      token: 'common/text/brand',
      hex: colorTokens['common/text/brand'],
      ref: 'primary.600'
    }, {
      token: 'common/text/danger',
      hex: colorTokens['common/text/danger'],
      ref: 'danger.dark'
    }, {
      token: 'common/stroke/default',
      hex: colorTokens['common/stroke/default'],
      ref: 'gray.300'
    }, {
      token: 'common/stroke/subtle',
      hex: colorTokens['common/stroke/subtle'],
      ref: 'gray.200'
    }, {
      token: 'common/stroke/focused',
      hex: colorTokens['common/stroke/focused'],
      ref: 'primary.600'
    }, {
      token: 'common/link/default',
      hex: colorTokens['common/link/default'],
      ref: 'primary.600'
    }];
    const typographyRows = Object.entries(typography).map(([key, s]) => ({
      key,
      fontSize: \`\${s.fontSize} (\${s.px.fontSize}px)\`,
      fontWeight: s.fontWeight,
      lineHeight: \`\${s.lineHeight} (\${s.px.lineHeight}px)\`
    }));
    const spacingRows = [{
      key: '0',
      usage: ''
    }, {
      key: '1',
      usage: ''
    }, {
      key: '2',
      usage: 'gap: var(--spacing-2) (Button)'
    }, {
      key: '3',
      usage: 'padding: 0 var(--spacing-3) (Button sm)'
    }, {
      key: '4',
      usage: 'padding: 0 var(--spacing-4) (Button md)'
    }, {
      key: '5',
      usage: ''
    }, {
      key: '6',
      usage: 'padding: 0 var(--spacing-6) (Button lg)'
    }, {
      key: '8',
      usage: 'height: var(--spacing-8) (Button sm)'
    }, {
      key: '10',
      usage: 'height: var(--spacing-10) (Button md)'
    }, {
      key: '12',
      usage: 'height: var(--spacing-12) (Button lg)'
    }, {
      key: '16',
      usage: ''
    }, {
      key: '20',
      usage: ''
    }, {
      key: '24',
      usage: ''
    }];
    const elevationRows = (Object.entries(elevation) as [string, string][]).map(([key, value]) => ({
      key,
      value,
      usage: {
        none: '테이블 행, 목록 항목',
        xs: '코드 블록',
        sm: '카드, 패널',
        md: '드롭다운, 팝오버',
        lg: '스티키 헤더, FAB',
        xl: '토스트, 드로어',
        overlay: '모달'
      }[key]
    }));
    const durationRows = (Object.entries(duration) as [string, string][]).map(([key, value]) => ({
      key,
      value,
      usage: {
        instant: '체크박스, 라디오 토글',
        fast: '버튼 hover, 포커스 링',
        normal: '드롭다운, 툴팁, 탭 전환',
        slow: '모달, 사이드바',
        xslow: '온보딩, 성공 피드백'
      }[key]
    }));
    const easingRows = (Object.entries(easing) as [string, string][]).map(([key, value]) => ({
      key,
      value,
      note: key === 'emphasized' ? 'standard와 값 동일 (미해결)' : ''
    }));
    const checklist = [{
      title: 'Typography 컴포넌트가 fontSize 토큰을 참조하지 않음',
      desc: 'Typography.module.css의 모든 variant가 이제 var(--font-size-*), var(--font-weight-*), var(--line-height-*)를 참조해요.',
      resolved: true
    }, {
      title: 'h3 / h4의 line-height가 토큰 스케일 밖 값',
      desc: '1.33 / 1.4였던 값을 lineHeight 토큰의 normal(1.5)로 통일했어요.',
      resolved: true
    }, {
      title: 'spacing 토큰이 CSS 변수로 노출되지 않음',
      desc: 'cssVariables.ts에 buildSpacingVariables()를 추가해 --spacing-*, --radius-*로 노출하고, Button.module.css가 이를 참조해요.',
      resolved: true
    }, {
      title: '고도 · 모션 토큰이 src/tokens/에 없음',
      desc: 'src/tokens/elevation.ts, src/tokens/motion.ts로 승격했고, 각 스토리 파일이 이를 import해요.',
      resolved: true
    }, {
      title: 'easing.emphasized가 easing.standard와 완전히 동일한 값',
      desc: '두 토큰 모두 cubic-bezier(.2,0,0,1)이에요. 토큰화는 됐지만 값 자체의 중복은 아직 해소되지 않았어요 — 전용 커브 정의 또는 토큰 통합이 필요해요.',
      resolved: false
    }];
    return <div className="mds-token-doc">\r
        <style>{docCss}</style>\r
\r
        <header className="doc">\r
          <p className="eyebrow">Internal Reference · Design ↔ Engineering</p>\r
          <h1>MDS 디자인 토큰 레퍼런스</h1>\r
          <p className="lede">\r
            Storybook 파운데이션 스토리에 실제로 표시되는 값을 <code style={{
            background: 'var(--code-bg)',
            padding: 'var(--spacing-0-5) var(--spacing-1)',
            borderRadius: 4
          }}>src/tokens/</code> 소스와 대조해 정리한 문서예요.\r
          </p>\r
          <p className="meta">생성일 2026-07-06 · 대상 저장소 react/design-system</p>\r
        </header>\r
\r
        <nav className="jump">\r
          {[['mds-color', '색상'], ['mds-type', '타이포그래피'], ['mds-space', '간격 & 반경'], ['mds-elevation', '고도'], ['mds-motion', '모션'], ['mds-checklist', '체크리스트']].map(([id, label]) => <a key={id} href={\`#\${id}\`} target="_self" onClick={e => {
          e.preventDefault();
          document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }}>\r
              {label}\r
            </a>)}\r
        </nav>\r
\r
        <div className="doc-wrap">\r
          <section className="cat" id="mds-color">\r
            <div className="cat-head">\r
              <h2>색상 (Color)</h2>\r
              <span className="status ok">완전 연결</span>\r
            </div>\r
            <p className="cat-desc">원시 팔레트 → 시맨틱 토큰 → CSS 변수까지 이어지는 카테고리. 다른 카테고리도 이 구조를 따르도록 맞췄어요.</p>\r
            <p className="source">정의 <code>src/tokens/colors.ts</code>, <code>src/tokens/semantic.ts</code> → <code>cssVariables.ts</code> → <code>var(--color-*)</code></p>\r
\r
            <div className="subhead">원시 팔레트 — Primary</div>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>값</th><th>비고</th></tr></thead>\r
                <tbody>\r
                  {Object.entries(colors.primary).sort(([a], [b]) => Number(a) - Number(b)).map(([key, hex]) => <tr key={key}>\r
                      <td className="token">primary.{key}</td>\r
                      <td className="value"><Swatch hex={hex as string} /></td>\r
                      <td className="note">{primaryNotes[key] ?? ''}</td>\r
                    </tr>)}\r
                </tbody>\r
              </table>\r
            </div>\r
\r
            <div className="subhead">원시 팔레트 — Gray / 상태색</div>\r
            <p className="cat-desc" style={{
            marginBottom: 'var(--spacing-3)'
          }}>Gray 스케일은 <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>#FBFBFB</code>, <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>#222222</code>처럼 R=G=B 반복 hex(무채색)로만 구성돼요.</p>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>값</th><th>비고</th></tr></thead>\r
                <tbody>\r
                  {(['000', '050', '100', '200', '300', '400', '500', '600', '700', '800', '900', '1000'] as const).map(key => <tr key={key}>\r
                      <td className="token">gray.{key}</td>\r
                      <td className="value"><Swatch hex={(colors.gray as Record<string, string>)[key]} /></td>\r
                      <td className="note">{grayNotes[key] ?? ''}</td>\r
                    </tr>)}\r
                  <tr>\r
                    <td className="token">success.base</td>\r
                    <td className="value"><Swatch hex={colors.success.base} /></td>\r
                    <td className="note">light {colors.success.light} · dark {colors.success.dark}</td>\r
                  </tr>\r
                  <tr>\r
                    <td className="token">warning.base</td>\r
                    <td className="value"><Swatch hex={colors.warning.base} /></td>\r
                    <td className="note">light {colors.warning.light} · dark {colors.warning.dark}</td>\r
                  </tr>\r
                  <tr>\r
                    <td className="token">danger.base</td>\r
                    <td className="value"><Swatch hex={colors.danger.base} /></td>\r
                    <td className="note">hover {colors.danger.hover} · active {colors.danger.active}</td>\r
                  </tr>\r
                  <tr>\r
                    <td className="token">info.base</td>\r
                    <td className="value"><Swatch hex={colors.info.base} /></td>\r
                    <td className="note">light {colors.info.light} · dark {colors.info.dark}</td>\r
                  </tr>\r
                </tbody>\r
              </table>\r
            </div>\r
\r
            <div className="subhead">시맨틱 토큰 — 대표값</div>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>값</th><th>참조</th></tr></thead>\r
                <tbody>\r
                  {semanticRows.map(r => <tr key={r.token}>\r
                      <td className="token">{r.token}</td>\r
                      <td className="value"><Swatch hex={r.hex} /></td>\r
                      <td className="note">{r.ref}</td>\r
                    </tr>)}\r
                </tbody>\r
              </table>\r
            </div>\r
            <p className="callout">\r
              전체 <code>colorTokens</code>는 background / text / border / icon / link 5개 속성 × subtlest→bold 강조 단계로 약 50개 항목이 있어요.\r
              전체 목록은 <strong>파운데이션/Colors → 시맨틱 토큰</strong> 스토리를 참고하세요.\r
            </p>\r
          </section>\r
\r
          <section className="cat" id="mds-type">\r
            <div className="cat-head">\r
              <h2>타이포그래피 (Typography)</h2>\r
              <span className="status ok">완전 연결</span>\r
            </div>\r
            <p className="cat-desc">Display → Title(XL/L/M/S) → Body(XL/L/M/S) → Caption(L/M/S) → Tiny(L/M/S) 15단계 Level 체계예요. 토큰 키는 <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>typography/&lt;level&gt;/&lt;weight&gt;/&lt;auto|reading&gt;</code> slash-path이며, <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>var(--typography-*-font-size)</code> / <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>var(--typography-*-font-weight)</code> / <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>var(--typography-*-line-height)</code>로 노출돼요. Typography 컴포넌트의 <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>level</code>/<code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>weight</code>/<code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>reading</code> prop이 이 값을 그대로 참조해요.</p>\r
            <p className="source">정의 <code>src/tokens/typography.ts</code> → <code>cssVariables.ts</code> → <code>var(--typography-*)</code> → <code>src/components/Typography/Typography.tsx</code></p>\r
\r
            <div className="subhead">토큰 스케일 — Text Styles</div>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>font-size</th><th>weight</th><th>line-height</th></tr></thead>\r
                <tbody>\r
                  {typographyRows.map(s => <tr key={s.key}>\r
                      <td className="token">typography/{s.key}</td>\r
                      <td className="value">{s.fontSize}</td>\r
                      <td className="value">{s.fontWeight}</td>\r
                      <td className="value">{s.lineHeight}</td>\r
                    </tr>)}\r
                </tbody>\r
              </table>\r
            </div>\r
          </section>\r
\r
          <section className="cat" id="mds-space">\r
            <div className="cat-head">\r
              <h2>간격 &amp; 반경 (Spacing / Radius)</h2>\r
              <span className="status ok">완전 연결</span>\r
            </div>\r
            <p className="cat-desc">색상과 같은 방식으로 <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>--spacing-*</code>, <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>--radius-*</code> CSS 변수로 노출돼요. Button.module.css는 아직 이 변수 대신 자체 px 값을 써요 — 아래 border radius 각주 참고.</p>\r
            <p className="source">정의 <code>src/tokens/spacing.ts</code> → <code>cssVariables.ts</code> → <code>var(--spacing-*)</code> / <code>var(--radius-*)</code></p>\r
\r
            <div className="subhead">spacing scale</div>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>값</th><th>실사용 예</th></tr></thead>\r
                <tbody>\r
                  {spacingRows.map(r => <tr key={r.key}>\r
                      <td className="token">spacing[{r.key}]</td>\r
                      <td className="value">{(spacing as Record<string, string>)[r.key]}</td>\r
                      <td className="note" style={r.usage ? {
                    color: 'var(--status-ok)'
                  } : undefined}>{r.usage || '—'}</td>\r
                    </tr>)}\r
                </tbody>\r
              </table>\r
            </div>\r
\r
            <div className="subhead">Radius — Level (radius.&lt;level&gt;.&lt;size&gt;)</div>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>값</th></tr></thead>\r
                <tbody>\r
                  {(Object.entries(radius) as [string, Record<string, string>][]).flatMap(([level, sizes]) => Object.entries(sizes).map(([size, value]) => <tr key={\`\${level}.\${size}\`}>\r
                        <td className="token">radius.{level}.{size}</td>\r
                        <td className="value">{value}</td>\r
                      </tr>))}\r
                </tbody>\r
              </table>\r
            </div>\r
            <p className="callout">\r
              Button의 <code>sm/md/lg</code> border-radius(6/8/10px)는 위 스케일과 정확히 맞물리지 않아 그대로 두었어요 — 시각 변경이 필요한 별도 결정 사항이에요.\r
              적용 예시는 <strong>파운데이션/Radius</strong> 스토리를 참고하세요.\r
            </p>\r
          </section>\r
\r
          <section className="cat" id="mds-elevation">\r
            <div className="cat-head">\r
              <h2>고도 (Elevation)</h2>\r
              <span className="status ok">완전 연결</span>\r
            </div>\r
            <p className="cat-desc"><code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>src/tokens/elevation.ts</code>로 승격했고, <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>var(--elevation-*)</code>로도 노출돼요.</p>\r
            <p className="source">정의 <code>src/tokens/elevation.ts</code> → <code>cssVariables.ts</code> → <code>var(--elevation-*)</code> · 사용처 <code>src/stories/Elevation.stories.tsx</code></p>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>box-shadow</th><th>용도</th></tr></thead>\r
                <tbody>\r
                  {elevationRows.map(r => <tr key={r.key}>\r
                      <td className="token">elevation.{r.key}</td>\r
                      <td className="value" style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11
                  }}>{r.value}</td>\r
                      <td className="note">{r.usage}</td>\r
                    </tr>)}\r
                </tbody>\r
              </table>\r
            </div>\r
          </section>\r
\r
          <section className="cat" id="mds-motion">\r
            <div className="cat-head">\r
              <h2>모션 (Motion)</h2>\r
              <span className="status ok">완전 연결</span>\r
            </div>\r
            <p className="cat-desc"><code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>src/tokens/motion.ts</code>로 승격했어요. 다만 <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>easing.emphasized</code>가 <code style={{
              background: 'var(--code-bg)',
              padding: 'var(--spacing-0-5) var(--spacing-1)',
              borderRadius: 4
            }}>easing.standard</code>와 값이 같은 문제는 아직 남아 있어요.</p>\r
            <p className="source">정의 <code>src/tokens/motion.ts</code> → <code>cssVariables.ts</code> → <code>var(--motion-duration-*)</code> / <code>var(--motion-easing-*)</code> · 사용처 <code>src/stories/Motion.stories.tsx</code></p>\r
\r
            <div className="subhead">duration</div>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>값</th><th>용도</th></tr></thead>\r
                <tbody>\r
                  {durationRows.map(r => <tr key={r.key}>\r
                      <td className="token">duration.{r.key}</td>\r
                      <td className="value">{r.value}</td>\r
                      <td className="note">{r.usage}</td>\r
                    </tr>)}\r
                </tbody>\r
              </table>\r
            </div>\r
\r
            <div className="subhead">easing</div>\r
            <div className="table-wrap">\r
              <table>\r
                <thead><tr><th>토큰</th><th>값</th><th>비고</th></tr></thead>\r
                <tbody>\r
                  {easingRows.map(r => <tr key={r.key} style={r.note ? {
                  background: 'var(--status-warn-bg)'
                } : undefined}>\r
                      <td className="token">easing.{r.key}</td>\r
                      <td className="value" style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11
                  }}>{r.value}</td>\r
                      <td className="note" style={r.note ? {
                    color: 'var(--status-bad)',
                    fontWeight: 'var(--font-weight-bold)'
                  } : undefined}>{r.note}</td>\r
                    </tr>)}\r
                </tbody>\r
              </table>\r
            </div>\r
          </section>\r
\r
          <section className="cat" id="mds-checklist">\r
            <div className="cat-head">\r
              <h2>네이밍 통일 체크리스트</h2>\r
            </div>\r
            <p className="cat-desc">4개 항목은 토큰화 작업으로 해소됐어요. 아직 값 자체의 결정이 필요한 1개 항목이 남아 있어요.</p>\r
            <div className="checklist">\r
              {checklist.map((item, i) => <div className={\`check-item\${item.resolved ? ' resolved' : ''}\`} key={item.title}>\r
                  <span className="n">{item.resolved ? '✓' : String(i + 1).padStart(2, '0')}</span>\r
                  <div>\r
                    <h3 className={item.resolved ? 'done' : undefined}>{item.title}</h3>\r
                    <p>{item.desc}</p>\r
                  </div>\r
                </div>)}\r
            </div>\r
          </section>\r
\r
          <footer className="doc">\r
            이 문서는 <code>src/tokens/*.ts</code>와 <code>src/stories/*.stories.tsx</code>, 각 컴포넌트의 <code>*.module.css</code>를 직접 대조해 생성했어요.\r
          </footer>\r
        </div>\r
      </div>;
  }
}`,...(N=(j=h.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};var w,S,z;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: '타이포그래피 대조',
  render: () => {
    const rows = Object.entries(typography).map(([key, s]) => ({
      key,
      fontSize: \`\${s.fontSize} (\${s.px.fontSize}px)\`,
      fontWeight: s.fontWeight,
      lineHeight: \`\${s.lineHeight} (\${s.px.lineHeight}px)\`
    }));
    return <div style={{
      maxWidth: 900
    }}>\r
        <SectionHeading title="타이포그래피 — 토큰 vs 구현" sub="Typography 컴포넌트의 level/weight/reading prop이 src/tokens/typography.ts의 typography 객체를 CSS 변수(var(--typography-*))로 그대로 참조해요." />\r
        <CalloutBox type="tip">\r
          토큰 키는 이미지 스펙의 Text Styles 컬럼과 동일한 <code>typography/&lt;level&gt;/&lt;weight&gt;/&lt;auto|reading&gt;</code> slash-path예요.\r
          모든 Level이 regular · medium · bold 세 굵기를 세트로 가져요. reading 행간은 title-s · body · caption에만 있고, 없는 Level에서 요청하면 같은 굵기의 auto 행간으로 대체돼요.\r
        </CalloutBox>\r
\r
        <h3 style={{
        fontSize: 14,
        fontWeight: 'var(--font-weight-bold)',
        color: colorTokens['common/text/default'],
        marginBottom: 'var(--spacing-2-5)'
      }}>typography 토큰 (src/tokens/typography.ts)</h3>\r
        <TableHeader cols={['토큰', 'font-size', 'weight', 'line-height']} />\r
        {rows.map(r => <div key={r.key} style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr 1fr',
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2) 0',
        borderBottom: \`1px solid \${colorTokens['common/stroke/subtle']}\`
      }}>\r
            <code style={{
          fontFamily: 'monospace',
          fontSize: 12,
          color: colorTokens['common/text/subtle']
        }}>typography/{r.key}</code>\r
            <span style={{
          fontSize: 13,
          color: colorTokens['common/text/default']
        }}>{r.fontSize}</span>\r
            <span style={{
          fontSize: 13,
          color: colorTokens['common/text/default']
        }}>{r.fontWeight}</span>\r
            <span style={{
          fontSize: 13,
          color: colorTokens['common/text/subtlest']
        }}>{r.lineHeight}</span>\r
          </div>)}\r
      </div>;
  }
}`,...(z=(S=u.parameters)==null?void 0:S.docs)==null?void 0:z.source}}};var B,T,R;v.parameters={...v.parameters,docs:{...(B=v.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: '간격 대조',
  render: () => {
    const rows = [{
      key: '0',
      px: spacing[0],
      usage: ''
    }, {
      key: '1',
      px: spacing[1],
      usage: ''
    }, {
      key: '2',
      px: spacing[2],
      usage: 'Button.module.css — gap: var(--spacing-2)'
    }, {
      key: '3',
      px: spacing[3],
      usage: 'Button.module.css — padding: 0 var(--spacing-3)'
    }, {
      key: '4',
      px: spacing[4],
      usage: 'Button.module.css — padding: 0 var(--spacing-4)'
    }, {
      key: '6',
      px: spacing[6],
      usage: 'Button.module.css — padding: 0 var(--spacing-6)'
    }, {
      key: '8',
      px: spacing[8],
      usage: 'Button.module.css — height: var(--spacing-8) (sm)'
    }, {
      key: '10',
      px: spacing[10],
      usage: 'Button.module.css — height: var(--spacing-10) (md)'
    }, {
      key: '12',
      px: spacing[12],
      usage: 'Button.module.css — height: var(--spacing-12) (lg)'
    }];
    return <div style={{
      maxWidth: 900
    }}>\r
        <SectionHeading title="간격 — 토큰 vs 구현" sub="spacing 토큰이 색상과 같은 방식으로 CSS 변수로 노출되고, Button.module.css가 이를 직접 참조해요." />\r
        <CalloutBox type="tip">\r
          <code>src/tokens/cssVariables.ts</code>에 <code>buildSpacingVariables()</code>를 추가해 <code>--spacing-*</code>, <code>--radius-*</code>로 노출했어요.\r
          이제 값이 바뀌면 컴포넌트에도 자동으로 반영돼요.\r
        </CalloutBox>\r
\r
        <TableHeader cols={['토큰', '값', '실사용 예']} />\r
        {rows.map(r => <div key={r.key} style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 2fr',
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2) 0',
        borderBottom: \`1px solid \${colorTokens['common/stroke/subtle']}\`,
        alignItems: 'center'
      }}>\r
            <code style={{
          fontFamily: 'monospace',
          fontSize: 12,
          color: colorTokens['common/text/subtle']
        }}>spacing[{r.key}]</code>\r
            <span style={{
          fontSize: 13,
          color: colorTokens['common/text/default']
        }}>{r.px}</span>\r
            <span style={{
          fontSize: 12.5,
          color: r.usage ? colorTokens['common/text/success'] : colors.gray['400']
        }}>{r.usage || '—'}</span>\r
          </div>)}\r
\r
        <h3 style={{
        fontSize: 14,
        fontWeight: 'var(--font-weight-bold)',
        color: colorTokens['common/text/default'],
        margin: 'var(--spacing-8) 0 var(--spacing-2-5)'
      }}>radius — Level (radius.&lt;level&gt;.&lt;size&gt;)</h3>\r
        <TableHeader cols={['토큰', '값']} />\r
        {(Object.entries(radius) as [string, Record<string, string>][]).flatMap(([level, sizes]) => Object.entries(sizes).map(([size, value]) => <div key={\`\${level}.\${size}\`} style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2) 0',
        borderBottom: \`1px solid \${colorTokens['common/stroke/subtle']}\`
      }}>\r
              <code style={{
          fontFamily: 'monospace',
          fontSize: 12,
          color: colorTokens['common/text/subtle']
        }}>radius.{level}.{size}</code>\r
              <span style={{
          fontSize: 13,
          color: colorTokens['common/text/default']
        }}>{value}</span>\r
            </div>))}\r
\r
        <CalloutBox type="warning">\r
          Button의 <code>sm/md/lg</code> border-radius(6/8/10px)는 위 radius 스케일과 정확히 일치하지 않아 그대로 두었어요.\r
          토큰 연결 문제가 아니라 시각적 크기를 바꿀지 말지에 대한 별도 디자인 결정이 필요해요.\r
        </CalloutBox>\r
      </div>;
  }
}`,...(R=(T=v.parameters)==null?void 0:T.docs)==null?void 0:R.source}}};var F,C,$;x.parameters={...x.parameters,docs:{...(F=x.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: '고도 · 모션',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <SectionHeading title="고도 · 모션 — 토큰화 완료" sub="둘 다 src/tokens/에 정식 파일로 승격했고, 각 파운데이션 스토리 파일이 이를 import해서 사용해요." />\r
      <CalloutBox type="tip">\r
        <code>src/tokens/elevation.ts</code>, <code>src/tokens/motion.ts</code>가 새로 생겼고,\r
        <code>src/stories/Elevation.stories.tsx</code> / <code>Motion.stories.tsx</code>의 로컬 상수는 제거했어요.\r
      </CalloutBox>\r
\r
      <h3 style={{
      fontSize: 14,
      fontWeight: 'var(--font-weight-bold)',
      color: colorTokens['common/text/default'],
      marginBottom: 'var(--spacing-2-5)'
    }}>elevation (그림자)</h3>\r
      <TableHeader cols={['토큰', 'box-shadow']} />\r
      {(Object.entries(elevation) as [string, string][]).map(([key, value]) => <div key={key} style={{
      display: 'grid',
      gridTemplateColumns: '1fr 3fr',
      gap: 'var(--spacing-4)',
      padding: 'var(--spacing-2) 0',
      borderBottom: \`1px solid \${colorTokens['common/stroke/subtle']}\`
    }}>\r
          <code style={{
        fontFamily: 'monospace',
        fontSize: 12,
        color: colorTokens['common/text/subtle']
      }}>elevation.{key}</code>\r
          <code style={{
        fontFamily: 'monospace',
        fontSize: 11,
        color: colorTokens['common/text/subtlest'],
        wordBreak: 'break-all'
      }}>{value}</code>\r
        </div>)}\r
\r
      <h3 style={{
      fontSize: 14,
      fontWeight: 'var(--font-weight-bold)',
      color: colorTokens['common/text/default'],
      margin: 'var(--spacing-8) 0 var(--spacing-2-5)'
    }}>motion.duration</h3>\r
      <TableHeader cols={['토큰', '값']} />\r
      {(Object.entries(duration) as [string, string][]).map(([key, value]) => <div key={key} style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--spacing-4)',
      padding: 'var(--spacing-2) 0',
      borderBottom: \`1px solid \${colorTokens['common/stroke/subtle']}\`
    }}>\r
          <code style={{
        fontFamily: 'monospace',
        fontSize: 12,
        color: colorTokens['common/text/subtle']
      }}>duration.{key}</code>\r
          <span style={{
        fontSize: 13,
        color: colorTokens['common/text/default']
      }}>{value}</span>\r
        </div>)}\r
\r
      <h3 style={{
      fontSize: 14,
      fontWeight: 'var(--font-weight-bold)',
      color: colorTokens['common/text/default'],
      margin: 'var(--spacing-8) 0 var(--spacing-2-5)'
    }}>motion.easing</h3>\r
      <TableHeader cols={['토큰', '값', '비고']} />\r
      {(Object.entries(easing) as [string, string][]).map(([key, value]) => {
      const note = key === 'emphasized' ? 'standard와 값 동일 (미해결)' : '';
      return <div key={key} style={{
        display: 'grid',
        gridTemplateColumns: '1fr 2fr 1fr',
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2) 0',
        borderBottom: \`1px solid \${colorTokens['common/stroke/subtle']}\`,
        background: note ? colorTokens['common/surface/warning/subtle'] : 'transparent'
      }}>\r
            <code style={{
          fontFamily: 'monospace',
          fontSize: 12,
          color: colorTokens['common/text/subtle']
        }}>easing.{key}</code>\r
            <code style={{
          fontFamily: 'monospace',
          fontSize: 11,
          color: colorTokens['common/text/subtlest']
        }}>{value}</code>\r
            <span style={{
          fontSize: 12,
          color: colorTokens['common/text/warning'],
          fontWeight: note ? 'var(--font-weight-bold)' : 'var(--font-weight-regular)'
        }}>{note}</span>\r
          </div>;
    })}\r
    </div>
}`,...($=(C=x.parameters)==null?void 0:C.docs)==null?void 0:$.source}}};const Q=["Preview","TypographyAudit","SpacingAudit","ElevationMotionAudit"];export{x as ElevationMotionAudit,h as Preview,v as SpacingAudit,u as TypographyAudit,Q as __namedExportsOrder,K as default};
