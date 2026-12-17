import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{c as o,a as c}from"./semantic-BA3GcBxh.js";const q={title:"파운데이션/Colors",parameters:{layout:"padded",docs:{description:{component:"MDS 색상 시스템. 원시 팔레트(Palette)와 시맨틱 토큰(Semantic Tokens) 두 레이어로 구성돼요. 코드에서는 항상 시맨틱 토큰을 사용하세요."}}}};function I(t){const n=parseInt(t.slice(1,3),16),a=parseInt(t.slice(3,5),16),r=parseInt(t.slice(5,7),16);return(.299*n+.587*a+.114*r)/255>.5?"var(--color-common-text-default)":"var(--color-common-surface-page)"}function F(t,n){const a=d=>{const[g,p,P]=[1,3,5].map(u=>parseInt(d.slice(u,u+2),16)/255).map(u=>u<=.03928?u/12.92:((u+.055)/1.055)**2.4);return .2126*g+.7152*p+.0722*P},[r,s]=[a(t),a(n)].sort((d,g)=>g-d);return(r+.05)/(s+.05)}function H(t){if(!t.startsWith("#"))return null;for(const[n,a]of Object.entries(c))if(n!=="gradient"){for(const[r,s]of Object.entries(a))if(typeof s=="string"&&s.toUpperCase()===t.toUpperCase())return`colors.${n}.${r}`}return null}function _({children:t,color:n="var(--color-common-text-subtlest)"}){return e.jsx("span",{style:{fontSize:10,fontWeight:"var(--font-weight-bold)",color:n,background:`color-mix(in srgb, ${n} 9%, transparent)`,border:`1px solid color-mix(in srgb, ${n} 20%, transparent)`,borderRadius:4,padding:"var(--spacing-0-5) var(--spacing-1-5)",letterSpacing:"0.04em",textTransform:"uppercase"},children:t})}function h({type:t,children:n}){const a={info:{bg:"var(--color-common-surface-information-subtle)",border:"var(--color-info-base)",icon:"ℹ",label:"안내",color:"var(--color-common-text-information)"},warning:{bg:"var(--color-warning-light)",border:"var(--color-warning-base)",icon:"!",label:"주의",color:"var(--color-warning-dark)"},tip:{bg:"var(--color-success-light)",border:"var(--color-success-base)",icon:"✓",label:"팁",color:"var(--color-success-dark)"}}[t];return e.jsxs("div",{style:{background:a.bg,borderLeft:`4px solid ${a.border}`,borderRadius:"0 8px 8px 0",padding:"var(--spacing-3) var(--spacing-4)",display:"flex",gap:"var(--spacing-2-5)",fontSize:13,color:a.color,lineHeight:1.6,marginBottom:"var(--spacing-6)"},children:[e.jsxs("span",{style:{fontWeight:"var(--font-weight-bold)",flexShrink:0},children:["[",a.label,"]"]}),e.jsx("span",{children:n})]})}function m({name:t,shades:n}){const a=Object.entries(n).sort(([r],[s])=>Number(r)-Number(s));return e.jsxs("div",{style:{marginBottom:"var(--spacing-10)"},children:[e.jsx("h3",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtlest)",margin:"0 0 var(--spacing-3)",textTransform:"uppercase",letterSpacing:"0.08em"},children:t}),e.jsx("div",{style:{display:"flex",borderRadius:12,overflow:"hidden",height:80},children:a.map(([r,s])=>e.jsx("div",{title:`${r}: ${s}`,style:{flex:1,background:s,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",padding:"0 0 var(--spacing-2)",cursor:"default",transition:"flex 0.15s"},children:e.jsx("span",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:I(s)},children:r})},r))}),e.jsx("div",{style:{display:"flex",marginTop:"var(--spacing-2)",gap:0},children:a.map(([r,s])=>e.jsx("div",{style:{flex:1,textAlign:"center"},children:e.jsx("div",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtle)",fontFamily:"monospace"},children:s})},r))})]})}function i({token:t,value:n,usage:a,tags:r=[]}){const s=H(n);return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"280px 56px 1fr auto",alignItems:"center",gap:"var(--spacing-4)",padding:"var(--spacing-2-5) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)"},children:[e.jsx("code",{style:{fontFamily:"'JetBrains Mono', 'Fira Code', monospace",fontSize:12,color:"var(--color-common-text-subtle)",background:"var(--color-common-surface-sunken)",padding:"var(--spacing-0-5) var(--spacing-1-5)",borderRadius:4},children:t}),e.jsx("div",{title:n,style:{width:40,height:40,borderRadius:8,background:n,border:"1px solid rgba(0,0,0,0.08)",flexShrink:0}}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:13,color:"var(--color-common-text-subtle)"},children:a}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"var(--spacing-1-5)",marginTop:"var(--spacing-1)"},children:[e.jsx("span",{style:{fontSize:11,color:"var(--color-common-text-disabled)",fontFamily:"monospace"},children:n}),s&&e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--spacing-1)",fontSize:10.5,color:"var(--color-common-text-success)",fontFamily:"monospace"},children:[e.jsx("span",{style:{color:"var(--color-common-stroke-default)"},children:"←"}),s]})]})]}),e.jsx("div",{style:{display:"flex",gap:"var(--spacing-1)",flexWrap:"wrap",justifyContent:"flex-end"},children:r.map(d=>e.jsx(_,{children:d},d))})]})}function l(){return e.jsx("div",{style:{display:"grid",gridTemplateColumns:"280px 56px 1fr auto",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:"2px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-1)"},children:["토큰 이름","색상","용도","속성"].map(t=>e.jsx("span",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-disabled)",textTransform:"uppercase",letterSpacing:"0.06em"},children:t},t))})}const v={name:"색상 시스템 개요",render:()=>e.jsxs("div",{style:{maxWidth:900},children:[e.jsxs("div",{style:{marginBottom:"var(--spacing-10)"},children:[e.jsx("h2",{style:{fontSize:24,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-2)"},children:"색상 시스템"}),e.jsxs("p",{style:{fontSize:15,color:"var(--color-common-text-subtle)",lineHeight:1.7,marginBottom:"var(--spacing-6)"},children:["MDS 색상 시스템은 ",e.jsx("strong",{children:"두 개의 레이어"}),"로 구성돼요. 원시 팔레트(Raw Palette)는 브랜드 색상을 정의하고, 시맨틱 토큰(Semantic Tokens)은 컨텍스트에 맞는 색상을 추상화하여 제공해요.",e.jsx("strong",{children:" 코드에서는 항상 시맨틱 토큰을 사용하세요."})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:"var(--spacing-3)",alignItems:"center"},children:[e.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",border:"1px solid var(--color-common-stroke-default)",borderRadius:12,padding:"var(--spacing-5)",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtlest)",marginBottom:"var(--spacing-2)",textTransform:"uppercase",letterSpacing:"0.06em"},children:"Layer 1"}),e.jsx("div",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-1)"},children:"Raw Palette"}),e.jsxs("div",{style:{fontSize:12,color:"var(--color-common-text-disabled)"},children:["colors.primary['600']",e.jsx("br",{}),"colors.gray['200']"]})]}),e.jsx("div",{style:{fontSize:20,color:"var(--color-common-stroke-default)"},children:"→"}),e.jsxs("div",{style:{background:"var(--color-common-surface-brand-subtlest)",border:"1px solid var(--color-common-surface-brand-default)",borderRadius:12,padding:"var(--spacing-5)",textAlign:"center"},children:[e.jsx("div",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:"var(--color-primary-600)",marginBottom:"var(--spacing-2)",textTransform:"uppercase",letterSpacing:"0.06em"},children:"Layer 2"}),e.jsx("div",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-1)"},children:"Semantic Tokens"}),e.jsxs("div",{style:{fontSize:12,color:"var(--color-common-text-disabled)"},children:["colorTokens['common/surface/brand/bold']",e.jsx("br",{}),"colorTokens['common/text/default']"]})]})]})]}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-4)"},children:"색상 역할 (Color Roles)"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"var(--spacing-3)",marginBottom:"var(--spacing-10)"},children:[{name:"Brand",color:o["common/icon/brand"],desc:"주요 액션, 브랜드 강조"},{name:"Neutral",color:o["common/icon/subtle"],desc:"기본 텍스트, 구분선, 배경"},{name:"Success",color:o["common/icon/success"],desc:"성공 상태, 긍정적 결과"},{name:"Warning",color:o["common/icon/warning"],desc:"주의 필요, 예방적 경고"},{name:"Danger",color:o["common/icon/danger"],desc:"오류 상태, 중요 경고"},{name:"Information",color:o["common/icon/information"],desc:"정보 안내, 진행 상태"}].map(t=>e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center",background:"var(--color-common-surface-sunken)",borderRadius:8,padding:"var(--spacing-3) var(--spacing-3-5)",border:"1px solid var(--color-common-stroke-default)"},children:[e.jsx("div",{style:{width:12,height:12,borderRadius:"50%",background:t.color,flexShrink:0}}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:t.name}),e.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-disabled)",marginTop:"var(--spacing-0-5)"},children:t.desc})]})]},t.name))}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"강조 레벨 (Emphasis)"}),e.jsxs(h,{type:"info",children:["같은 역할 안에서 ",e.jsx("code",{children:"subtlest → subtle → default → bold"})," 순으로 시각적 강조가 강해져요. 배경색은 subtlest/subtle을, 버튼 같이 주목이 필요한 요소는 bold를 사용하세요."]}),e.jsx("div",{style:{display:"flex",gap:"var(--spacing-2)",marginBottom:"var(--spacing-10)"},children:[{label:"subtlest",bg:o["common/surface/brand/subtlest"],text:o["common/text/brand"]},{label:"subtle",bg:o["common/surface/brand/subtle"],text:o["common/text/brand"]},{label:"default",bg:o["common/surface/brand/default"],text:o["common/text/inverse"]},{label:"bold",bg:o["common/surface/brand/bold"],text:o["common/text/inverse"]}].map(t=>e.jsx("div",{style:{flex:1,background:t.bg,color:t.text,borderRadius:8,padding:"var(--spacing-4) var(--spacing-3)",textAlign:"center",fontSize:12,fontWeight:"var(--font-weight-bold)"},children:t.label},t.label))}),e.jsxs(h,{type:"warning",children:["원시 팔레트 값(예: ",e.jsx("code",{children:"colors.primary['600']"}),")을 코드에 직접 사용하지 마세요. 테마 전환이나 토큰 업데이트 시 일관성이 무너져요."]})]})},f={name:"원시 팔레트",render:()=>e.jsxs("div",{style:{maxWidth:900},children:[e.jsxs("div",{style:{marginBottom:"var(--spacing-8)"},children:[e.jsx("h2",{style:{fontSize:22,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-2)"},children:"Raw Palette"}),e.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",lineHeight:1.6,margin:0},children:"브랜드 색상의 전체 팔레트예요. 이 값들은 시맨틱 토큰의 소스 오브 트루스(Source of Truth)예요. 컴포넌트 코드에서 직접 참조하지 마세요."})]}),e.jsx(m,{name:"Primary (메리츠 레드)",shades:c.primary}),e.jsx(m,{name:"Gray",shades:c.gray}),e.jsx(m,{name:"Red",shades:c.red}),e.jsx(m,{name:"Orange",shades:c.orange}),e.jsx(m,{name:"Blue",shades:c.blue}),e.jsx(m,{name:"Green",shades:c.green}),e.jsx(m,{name:"Yellow",shades:c.yellow}),e.jsx(m,{name:"Blue Gray",shades:c.bluegray}),e.jsx("h3",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtlest)",margin:"0 0 var(--spacing-4)",textTransform:"uppercase",letterSpacing:"0.08em"},children:"Semantic Colors"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"var(--spacing-4)"},children:["success","warning","danger"].map(t=>e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-disabled)",marginBottom:"var(--spacing-2)",textTransform:"capitalize"},children:t}),e.jsx("div",{style:{display:"flex",height:56,borderRadius:10,overflow:"hidden"},children:Object.entries(c[t]).map(([n,a])=>e.jsx("div",{title:`${n}: ${a}`,style:{flex:1,background:a}},n))}),e.jsx("div",{style:{display:"flex",marginTop:"var(--spacing-1)"},children:Object.entries(c[t]).map(([n,a])=>e.jsxs("div",{style:{flex:1,textAlign:"center"},children:[e.jsx("div",{style:{fontSize:9,color:"var(--color-common-text-disabled)"},children:n}),e.jsx("div",{style:{fontSize:9,color:"var(--color-common-text-disabled)",fontFamily:"monospace"},children:a})]},n))})]},t))}),e.jsx("h3",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtlest)",margin:"var(--spacing-8) 0 var(--spacing-4)",textTransform:"uppercase",letterSpacing:"0.08em"},children:"Gradient"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"var(--spacing-4)"},children:Object.entries(c.gradient).map(([t,n])=>e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-disabled)",marginBottom:"var(--spacing-2)",textTransform:"capitalize"},children:t}),e.jsx("div",{title:n,style:{height:56,borderRadius:10,background:n}}),e.jsx("div",{style:{fontSize:9,color:"var(--color-common-text-disabled)",fontFamily:"monospace",marginTop:"var(--spacing-1)"},children:n})]},t))})]})},x={name:"시맨틱 토큰",render:()=>e.jsxs("div",{style:{maxWidth:900},children:[e.jsxs("div",{style:{marginBottom:"var(--spacing-8)"},children:[e.jsx("h2",{style:{fontSize:22,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-2)"},children:"Semantic Tokens"}),e.jsxs("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",lineHeight:1.6,margin:0},children:["컴포넌트에서 사용하는 모든 색상은 이 토큰을 통해 적용돼요. 토큰 이름은 ",e.jsx("code",{children:"common/[property]/[role]/[emphasis]"})," slash-path 형식을 따라요. hex 값 아래 초록색 텍스트(",e.jsx("code",{children:"← colors.*"}),")는 이 토큰이 실제로 참조하는 원시 팔레트 값이에요."]})]}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"0 0 var(--spacing-1)"},children:"Background"}),e.jsx("p",{style:{fontSize:13,color:"var(--color-common-text-subtlest)",margin:"0 0 var(--spacing-3)"},children:"컨테이너, 카드, 페이지 배경에 사용되는 색상 토큰"}),e.jsx(l,{}),e.jsx(O,{}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"var(--spacing-8) 0 var(--spacing-1)"},children:"Text"}),e.jsx("p",{style:{fontSize:13,color:"var(--color-common-text-subtlest)",margin:"0 0 var(--spacing-3)"},children:"모든 텍스트 요소에 사용되는 색상 토큰"}),e.jsx(l,{}),e.jsx(D,{}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"var(--spacing-8) 0 var(--spacing-1)"},children:"Border"}),e.jsx("p",{style:{fontSize:13,color:"var(--color-common-text-subtlest)",margin:"0 0 var(--spacing-3)"},children:"구분선, 아웃라인, 포커스 링에 사용되는 색상 토큰"}),e.jsx(l,{}),e.jsx(L,{}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"var(--spacing-8) 0 var(--spacing-1)"},children:"Icon"}),e.jsx("p",{style:{fontSize:13,color:"var(--color-common-text-subtlest)",margin:"0 0 var(--spacing-3)"},children:"아이콘 및 장식 요소에 사용되는 색상 토큰"}),e.jsx(l,{}),e.jsx($,{}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"var(--spacing-8) 0 var(--spacing-1)"},children:"Overlay"}),e.jsx("p",{style:{fontSize:13,color:"var(--color-common-text-subtlest)",margin:"0 0 var(--spacing-3)"},children:"모달/시트 뒤 딤(dim) 처리에 사용되는 색상 토큰"}),e.jsx(l,{}),e.jsx(G,{}),e.jsxs("div",{style:{margin:"var(--spacing-12) 0 var(--spacing-6)",paddingTop:"var(--spacing-6)",borderTop:"2px solid var(--color-common-stroke-default)"},children:[e.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-2)"},children:"Component"}),e.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",lineHeight:1.6,margin:0},children:"특정 컴포넌트 전용으로 정의된 시맨틱 토큰이에요. 위 Common 토큰만으로 표현하기 어려운 컴포넌트별 강조 단계(예: 뱃지의 filled 배경)를 다뤄요."})]}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"0 0 var(--spacing-1)"},children:"Button"}),e.jsx(l,{}),e.jsx(E,{}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"var(--spacing-8) 0 var(--spacing-1)"},children:"Badge"}),e.jsx(l,{}),e.jsx(K,{}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"var(--spacing-8) 0 var(--spacing-1)"},children:"Textfield"}),e.jsx(l,{}),e.jsx(M,{}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"var(--spacing-8) 0 var(--spacing-1)"},children:"Checkbox"}),e.jsx(l,{}),e.jsx(N,{}),e.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"var(--spacing-8) 0 var(--spacing-1)"},children:"Radio Button"}),e.jsx(l,{}),e.jsx(U,{})]})};function O(){const t=[{token:"common/surface/page",value:o["common/surface/page"],usage:"기본 페이지 배경",tags:["surface"]},{token:"common/surface/sunken",value:o["common/surface/sunken"],usage:"한 단계 낮은 표면 (사이드바)",tags:["surface"]},{token:"common/surface/raised",value:o["common/surface/raised"],usage:"카드, 부유 요소",tags:["surface"]},{token:"common/surface/overlay",value:o["common/surface/overlay"],usage:"모달, 다이얼로그",tags:["surface"]},{token:"common/surface/brand/subtlest",value:o["common/surface/brand/subtlest"],usage:"브랜드 강조 없는 배경",tags:["brand"]},{token:"common/surface/brand/subtle",value:o["common/surface/brand/subtle"],usage:"선택된 항목 배경",tags:["brand"]},{token:"common/surface/brand/bold",value:o["common/surface/brand/bold"],usage:"주요 브랜드 버튼",tags:["brand","bold"]},{token:"common/surface/brand/gradient",value:o["common/surface/brand/gradient"],usage:"히어로 배경, 강조 카드",tags:["brand","gradient"]},{token:"common/surface/neutral/subtle",value:o["common/surface/neutral/subtle"],usage:"태그, 칩, 비활성 배경",tags:["neutral"]},{token:"common/surface/neutral/bold",value:o["common/surface/neutral/bold"],usage:"반전 배경 (다크 헤더)",tags:["neutral","bold"]},{token:"common/surface/success/subtle",value:o["common/surface/success/subtle"],usage:"성공 알림 배경",tags:["success"]},{token:"common/surface/success/bold",value:o["common/surface/success/bold"],usage:"성공 뱃지",tags:["success","bold"]},{token:"common/surface/warning/subtle",value:o["common/surface/warning/subtle"],usage:"경고 알림 배경",tags:["warning"]},{token:"common/surface/warning/bold",value:o["common/surface/warning/bold"],usage:"경고 뱃지",tags:["warning","bold"]},{token:"common/surface/danger/subtle",value:o["common/surface/danger/subtle"],usage:"오류 메시지 배경",tags:["danger"]},{token:"common/surface/danger/bold",value:o["common/surface/danger/bold"],usage:"삭제, 위험 액션 버튼",tags:["danger","bold"]},{token:"common/surface/information/subtle",value:o["common/surface/information/subtle"],usage:"정보 안내 배경",tags:["info"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function D(){const t=[{token:"common/text/default",value:o["common/text/default"],usage:"주요 본문 텍스트",tags:["default"]},{token:"common/text/subtle",value:o["common/text/subtle"],usage:"보조 텍스트, 레이블",tags:["secondary"]},{token:"common/text/subtlest",value:o["common/text/subtlest"],usage:"힌트 텍스트, 플레이스홀더",tags:["tertiary"]},{token:"common/text/disabled",value:o["common/text/disabled"],usage:"비활성 상태 텍스트",tags:["disabled"]},{token:"common/text/inverse",value:o["common/text/inverse"],usage:"어두운 배경 위 텍스트",tags:["inverse"]},{token:"common/text/brand",value:o["common/text/brand"],usage:"브랜드 강조 텍스트, 링크",tags:["brand"]},{token:"common/text/success",value:o["common/text/success"],usage:"성공 상태 메시지",tags:["success"]},{token:"common/text/warning",value:o["common/text/warning"],usage:"경고 메시지",tags:["warning"]},{token:"common/text/danger",value:o["common/text/danger"],usage:"오류 메시지, 필수 표시(*)",tags:["danger"]},{token:"common/text/information",value:o["common/text/information"],usage:"정보성 메시지",tags:["info"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function L(){const t=[{token:"common/stroke/default",value:o["common/stroke/default"],usage:"기본 구분선, 인풋 테두리",tags:["default"]},{token:"common/stroke/bold",value:o["common/stroke/bold"],usage:"강조 테두리 (호버 시)",tags:["bold"]},{token:"common/stroke/subtle",value:o["common/stroke/subtle"],usage:"섬세한 구분선",tags:["subtle"]},{token:"common/stroke/focused",value:o["common/stroke/focused"],usage:"포커스 링 (키보드 탐색)",tags:["a11y","focus"]},{token:"common/stroke/disabled",value:o["common/stroke/disabled"],usage:"비활성 인풋 테두리",tags:["disabled"]},{token:"common/stroke/brand",value:o["common/stroke/brand"],usage:"브랜드 선택 상태 테두리",tags:["brand"]},{token:"common/stroke/success",value:o["common/stroke/success"],usage:"유효성 검사 통과",tags:["success"]},{token:"common/stroke/warning",value:o["common/stroke/warning"],usage:"경고 상태 인풋",tags:["warning"]},{token:"common/stroke/danger",value:o["common/stroke/danger"],usage:"오류 상태 인풋",tags:["danger"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function $(){const t=[{token:"common/icon/default",value:o["common/icon/default"],usage:"기본 아이콘",tags:["default"]},{token:"common/icon/subtle",value:o["common/icon/subtle"],usage:"보조 아이콘",tags:["subtle"]},{token:"common/icon/subtlest",value:o["common/icon/subtlest"],usage:"비강조 아이콘",tags:["subtle"]},{token:"common/icon/disabled",value:o["common/icon/disabled"],usage:"비활성 아이콘",tags:["disabled"]},{token:"common/icon/inverse",value:o["common/icon/inverse"],usage:"어두운 배경 아이콘",tags:["inverse"]},{token:"common/icon/brand",value:o["common/icon/brand"],usage:"브랜드 아이콘",tags:["brand"]},{token:"common/icon/success",value:o["common/icon/success"],usage:"성공 상태 아이콘",tags:["success"]},{token:"common/icon/warning",value:o["common/icon/warning"],usage:"경고 아이콘",tags:["warning"]},{token:"common/icon/danger",value:o["common/icon/danger"],usage:"오류 아이콘",tags:["danger"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function G(){const t=[{token:"common/overlay/default",value:o["common/overlay/default"],usage:"모달, 바텀시트 뒤 딤 배경",tags:["overlay"]},{token:"common/overlay/strong",value:o["common/overlay/strong"],usage:"더 어두운 딤 처리가 필요할 때",tags:["overlay","bold"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function E(){const t=[{token:"button/surface/primary",value:o["button/surface/primary"],usage:"Primary 버튼 배경 (그라데이션)",tags:["surface"]},{token:"button/surface/accent",value:o["button/surface/accent"],usage:"단색 브랜드 버튼 배경",tags:["surface"]},{token:"button/surface/dark",value:o["button/surface/dark"],usage:"Dark 버튼 배경",tags:["surface"]},{token:"button/surface/light",value:o["button/surface/light"],usage:"Light 버튼 배경",tags:["surface"]},{token:"button/surface/secondary",value:o["button/surface/secondary"],usage:"Secondary 버튼 배경",tags:["surface"]},{token:"button/surface/danger",value:o["button/surface/danger"],usage:"Danger 버튼 배경",tags:["surface","danger"]},{token:"button/surface/inactive",value:o["button/surface/inactive"],usage:"비활성 버튼 배경",tags:["surface","disabled"]},{token:"button/text/inverse",value:o["button/text/inverse"],usage:"어두운 배경 위 버튼 텍스트",tags:["text"]},{token:"button/text/default",value:o["button/text/default"],usage:"Light 버튼 텍스트",tags:["text"]},{token:"button/text/secondary",value:o["button/text/secondary"],usage:"Secondary 버튼 텍스트",tags:["text"]},{token:"button/text/brand",value:o["button/text/brand"],usage:"Outline/Ghost 버튼 텍스트",tags:["text","brand"]},{token:"button/text/inactive",value:o["button/text/inactive"],usage:"비활성 버튼 텍스트",tags:["text","disabled"]},{token:"button/stroke/default",value:o["button/stroke/default"],usage:"Light 버튼 테두리",tags:["stroke"]},{token:"button/stroke/brand",value:o["button/stroke/brand"],usage:"Outline 버튼 테두리",tags:["stroke","brand"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function K(){const t=[{token:"badge/surface/primary",value:o["badge/surface/primary"],usage:"Primary 뱃지 배경",tags:["surface"]},{token:"badge/surface/secondary",value:o["badge/surface/secondary"],usage:"Secondary 뱃지 배경",tags:["surface"]},{token:"badge/surface/success",value:o["badge/surface/success"],usage:"성공 뱃지 배경",tags:["surface","success"]},{token:"badge/surface/warning",value:o["badge/surface/warning"],usage:"경고 뱃지 배경",tags:["surface","warning"]},{token:"badge/surface/danger",value:o["badge/surface/danger"],usage:"위험 뱃지 배경",tags:["surface","danger"]},{token:"badge/surface/info",value:o["badge/surface/info"],usage:"정보 뱃지 배경",tags:["surface","info"]},{token:"badge/surface/accent-strong",value:o["badge/surface/accent-strong"],usage:"Filled 강조 뱃지 배경",tags:["surface","strong"]},{token:"badge/surface/neutral-strong",value:o["badge/surface/neutral-strong"],usage:"Filled 중립 뱃지 배경",tags:["surface","strong"]},{token:"badge/surface/success-strong",value:o["badge/surface/success-strong"],usage:"Filled 성공 뱃지 배경",tags:["surface","strong"]},{token:"badge/surface/warning-strong",value:o["badge/surface/warning-strong"],usage:"Filled 경고 뱃지 배경",tags:["surface","strong"]},{token:"badge/surface/info-strong",value:o["badge/surface/info-strong"],usage:"Filled 정보 뱃지 배경",tags:["surface","strong"]},{token:"badge/text/primary",value:o["badge/text/primary"],usage:"Primary 뱃지 텍스트",tags:["text"]},{token:"badge/text/secondary",value:o["badge/text/secondary"],usage:"Secondary 뱃지 텍스트",tags:["text"]},{token:"badge/text/success",value:o["badge/text/success"],usage:"성공 뱃지 텍스트",tags:["text","success"]},{token:"badge/text/warning",value:o["badge/text/warning"],usage:"경고 뱃지 텍스트",tags:["text","warning"]},{token:"badge/text/danger",value:o["badge/text/danger"],usage:"위험 뱃지 텍스트",tags:["text","danger"]},{token:"badge/text/info",value:o["badge/text/info"],usage:"정보 뱃지 텍스트",tags:["text","info"]},{token:"badge/text/success-strong",value:o["badge/text/success-strong"],usage:"Filled 성공 뱃지 텍스트",tags:["text","strong"]},{token:"badge/text/warning-strong",value:o["badge/text/warning-strong"],usage:"Filled 경고 뱃지 텍스트",tags:["text","strong"]},{token:"badge/text/info-strong",value:o["badge/text/info-strong"],usage:"Filled 정보 뱃지 텍스트",tags:["text","strong"]},{token:"badge/text/inactive",value:o["badge/text/inactive"],usage:"비활성 뱃지 텍스트",tags:["text","disabled"]},{token:"badge/stroke/inactive",value:o["badge/stroke/inactive"],usage:"비활성 뱃지 테두리",tags:["stroke","disabled"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function M(){const t=[{token:"textfield/surface/default",value:o["textfield/surface/default"],usage:"기본 입력 필드 배경",tags:["surface"]},{token:"textfield/surface/disabled",value:o["textfield/surface/disabled"],usage:"비활성 입력 필드 배경",tags:["surface","disabled"]},{token:"textfield/stroke/default",value:o["textfield/stroke/default"],usage:"기본 테두리",tags:["stroke"]},{token:"textfield/stroke/hover",value:o["textfield/stroke/hover"],usage:"호버 시 테두리",tags:["stroke"]},{token:"textfield/stroke/focus",value:o["textfield/stroke/focus"],usage:"포커스 시 테두리",tags:["stroke","focus"]},{token:"textfield/stroke/danger",value:o["textfield/stroke/danger"],usage:"오류 상태 테두리",tags:["stroke","danger"]},{token:"textfield/text/default",value:o["textfield/text/default"],usage:"입력된 텍스트",tags:["text"]},{token:"textfield/text/placeholder",value:o["textfield/text/placeholder"],usage:"플레이스홀더 텍스트",tags:["text"]},{token:"textfield/text/disabled",value:o["textfield/text/disabled"],usage:"비활성 텍스트",tags:["text","disabled"]},{token:"textfield/text/danger",value:o["textfield/text/danger"],usage:"오류 메시지 텍스트",tags:["text","danger"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function N(){const t=[{token:"checkbox/surface/default",value:o["checkbox/surface/default"],usage:"미선택 배경",tags:["surface"]},{token:"checkbox/surface/checked",value:o["checkbox/surface/checked"],usage:"선택됨 배경",tags:["surface"]},{token:"checkbox/surface/inactive",value:o["checkbox/surface/inactive"],usage:"비활성 배경",tags:["surface","disabled"]},{token:"checkbox/surface/inactive-strong",value:o["checkbox/surface/inactive-strong"],usage:"비활성 + 선택됨 배경",tags:["surface","disabled"]},{token:"checkbox/stroke/default",value:o["checkbox/stroke/default"],usage:"기본 테두리",tags:["stroke"]},{token:"checkbox/stroke/checked",value:o["checkbox/stroke/checked"],usage:"선택됨 테두리",tags:["stroke"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}function U(){const t=[{token:"radiobutton/surface/default",value:o["radiobutton/surface/default"],usage:"미선택 배경",tags:["surface"]},{token:"radiobutton/surface/checked",value:o["radiobutton/surface/checked"],usage:"선택됨 배경",tags:["surface"]},{token:"radiobutton/surface/inactive",value:o["radiobutton/surface/inactive"],usage:"비활성 배경",tags:["surface","disabled"]},{token:"radiobutton/surface/inactive-strong",value:o["radiobutton/surface/inactive-strong"],usage:"비활성 + 선택됨 배경",tags:["surface","disabled"]},{token:"radiobutton/stroke/default",value:o["radiobutton/stroke/default"],usage:"기본 테두리",tags:["stroke"]},{token:"radiobutton/stroke/checked",value:o["radiobutton/stroke/checked"],usage:"선택됨 테두리",tags:["stroke"]}];return e.jsx("div",{children:t.map(n=>e.jsx(i,{...n},n.token))})}const b={name:"접근성 — 명도 대비",render:()=>{const t=o,n=[["common/surface/brand/bold","common/text/inverse","Brand Bold / Text Inverse"],["common/surface/page","common/text/brand","Page / Text Brand"],["common/surface/page","common/text/default","Page / Text Default"],["common/surface/page","common/text/subtle","Page / Text Subtle"],["common/surface/page","common/text/subtlest","Page / Text Subtlest"],["common/surface/page","common/text/disabled","Page / Text Disabled"],["common/surface/danger/subtle","common/text/danger","Danger Subtle / Text Danger"],["common/surface/success/subtle","common/text/success","Success Subtle / Text Success"]].map(([r,s,d])=>{const g=F(t[r],t[s]),p=g>=7?"AAA":g>=4.5?"AA":g>=3?"AA Large":"FAIL";return{bg:t[r],text:t[s],ratio:`${g.toFixed(2)}:1`,level:p,label:d}}),a=r=>r==="AAA"?"var(--color-success-base)":r==="AA"?"var(--color-info-base)":r==="AA Large"?"var(--color-warning-base)":"var(--color-danger-base)";return e.jsxs("div",{style:{maxWidth:900},children:[e.jsx("h2",{style:{fontSize:22,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-2)"},children:"접근성 — 명도 대비"}),e.jsxs("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",lineHeight:1.6,marginBottom:"var(--spacing-2)"},children:["WCAG 2.1 기준: 일반 텍스트(18px 미만) ",e.jsx("strong",{children:"4.5:1 이상(AA)"}),", 대형 텍스트(18px 이상 Bold 또는 24px 이상) ",e.jsx("strong",{children:"3:1 이상(AA)"})]}),e.jsx("div",{style:{background:"var(--color-warning-light)",border:"1px solid var(--color-warning-base)",borderRadius:8,padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:"var(--color-warning-dark)",marginBottom:"var(--spacing-6)"},children:"FAIL 등급 색상은 텍스트에 사용할 수 없어요. AA Large 등급은 18px 이상 Bold 또는 24px 이상 큰 텍스트에만 사용하세요."}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-3)"},children:n.map(r=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"260px 100px 100px 1fr",alignItems:"center",gap:"var(--spacing-4)",padding:"var(--spacing-3) var(--spacing-4)",background:"var(--color-common-surface-sunken)",borderRadius:10,border:"1px solid var(--color-common-stroke-default)"},children:[e.jsx("div",{style:{background:r.bg,borderRadius:8,padding:"var(--spacing-2-5) var(--spacing-4)",border:"1px solid rgba(0,0,0,0.06)"},children:e.jsx("span",{style:{color:r.text,fontWeight:"var(--font-weight-bold)",fontSize:14},children:"보험료 조회"})}),e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:r.ratio}),e.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-disabled)"},children:"대비율"})]}),e.jsx("div",{style:{textAlign:"center"},children:e.jsx("span",{style:{display:"inline-block",background:`color-mix(in srgb, ${a(r.level)} 9%, transparent)`,color:a(r.level),border:`1px solid color-mix(in srgb, ${a(r.level)} 27%, transparent)`,borderRadius:6,padding:"var(--spacing-1) var(--spacing-2-5)",fontSize:12,fontWeight:"var(--font-weight-bold)"},children:r.level})}),e.jsx("div",{style:{fontSize:13,color:"var(--color-common-text-subtle)"},children:r.label})]},r.label))})]})}};var k,y,S;v.parameters={...v.parameters,docs:{...(k=v.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: '색상 시스템 개요',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      {/* 개요 */}\r
      <div style={{
      marginBottom: 'var(--spacing-10)'
    }}>\r
        <h2 style={{
        fontSize: 24,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-2)'
      }}>\r
          색상 시스템\r
        </h2>\r
        <p style={{
        fontSize: 15,
        color: 'var(--color-common-text-subtle)',
        lineHeight: 1.7,
        marginBottom: 'var(--spacing-6)'
      }}>\r
          MDS 색상 시스템은 <strong>두 개의 레이어</strong>로 구성돼요.\r
          원시 팔레트(Raw Palette)는 브랜드 색상을 정의하고,\r
          시맨틱 토큰(Semantic Tokens)은 컨텍스트에 맞는 색상을 추상화하여 제공해요.\r
          <strong> 코드에서는 항상 시맨틱 토큰을 사용하세요.</strong>\r
        </p>\r
\r
        {/* 레이어 다이어그램 */}\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        gap: 'var(--spacing-3)',
        alignItems: 'center'
      }}>\r
          <div style={{
          background: 'var(--color-common-surface-sunken)',
          border: '1px solid var(--color-common-stroke-default)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          textAlign: 'center'
        }}>\r
            <div style={{
            fontSize: 12,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-subtlest)',
            marginBottom: 'var(--spacing-2)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em'
          }}>Layer 1</div>\r
            <div style={{
            fontSize: 16,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-1)'
          }}>Raw Palette</div>\r
            <div style={{
            fontSize: 12,
            color: 'var(--color-common-text-disabled)'
          }}>colors.primary['600']<br />colors.gray['200']</div>\r
          </div>\r
          <div style={{
          fontSize: 20,
          color: 'var(--color-common-stroke-default)'
        }}>→</div>\r
          <div style={{
          background: 'var(--color-common-surface-brand-subtlest)',
          border: '1px solid var(--color-common-surface-brand-default)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          textAlign: 'center'
        }}>\r
            <div style={{
            fontSize: 12,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-primary-600)',
            marginBottom: 'var(--spacing-2)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em'
          }}>Layer 2</div>\r
            <div style={{
            fontSize: 16,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-1)'
          }}>Semantic Tokens</div>\r
            <div style={{
            fontSize: 12,
            color: 'var(--color-common-text-disabled)'
          }}>colorTokens['common/surface/brand/bold']<br />colorTokens['common/text/default']</div>\r
          </div>\r
        </div>\r
      </div>\r
\r
      {/* 시맨틱 역할 */}\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      marginBottom: 'var(--spacing-4)'
    }}>\r
        색상 역할 (Color Roles)\r
      </h3>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--spacing-3)',
      marginBottom: 'var(--spacing-10)'
    }}>\r
        {[{
        name: 'Brand',
        color: colorTokens['common/icon/brand'],
        desc: '주요 액션, 브랜드 강조'
      }, {
        name: 'Neutral',
        color: colorTokens['common/icon/subtle'],
        desc: '기본 텍스트, 구분선, 배경'
      }, {
        name: 'Success',
        color: colorTokens['common/icon/success'],
        desc: '성공 상태, 긍정적 결과'
      }, {
        name: 'Warning',
        color: colorTokens['common/icon/warning'],
        desc: '주의 필요, 예방적 경고'
      }, {
        name: 'Danger',
        color: colorTokens['common/icon/danger'],
        desc: '오류 상태, 중요 경고'
      }, {
        name: 'Information',
        color: colorTokens['common/icon/information'],
        desc: '정보 안내, 진행 상태'
      }].map(role => <div key={role.name} style={{
        display: 'flex',
        gap: 'var(--spacing-3)',
        alignItems: 'center',
        background: 'var(--color-common-surface-sunken)',
        borderRadius: 8,
        padding: 'var(--spacing-3) var(--spacing-3-5)',
        border: '1px solid var(--color-common-stroke-default)'
      }}>\r
            <div style={{
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: role.color,
          flexShrink: 0
        }} />\r
            <div>\r
              <div style={{
            fontSize: 13,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)'
          }}>{role.name}</div>\r
              <div style={{
            fontSize: 11,
            color: 'var(--color-common-text-disabled)',
            marginTop: 'var(--spacing-0-5)'
          }}>{role.desc}</div>\r
            </div>\r
          </div>)}\r
      </div>\r
\r
      {/* 강조 레벨 */}\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      marginBottom: 'var(--spacing-3)'
    }}>\r
        강조 레벨 (Emphasis)\r
      </h3>\r
      <CalloutBox type="info">\r
        같은 역할 안에서 <code>subtlest → subtle → default → bold</code> 순으로 시각적 강조가 강해져요.\r
        배경색은 subtlest/subtle을, 버튼 같이 주목이 필요한 요소는 bold를 사용하세요.\r
      </CalloutBox>\r
      <div style={{
      display: 'flex',
      gap: 'var(--spacing-2)',
      marginBottom: 'var(--spacing-10)'
    }}>\r
        {[{
        label: 'subtlest',
        bg: colorTokens['common/surface/brand/subtlest'],
        text: colorTokens['common/text/brand']
      }, {
        label: 'subtle',
        bg: colorTokens['common/surface/brand/subtle'],
        text: colorTokens['common/text/brand']
      }, {
        label: 'default',
        bg: colorTokens['common/surface/brand/default'],
        text: colorTokens['common/text/inverse']
      }, {
        label: 'bold',
        bg: colorTokens['common/surface/brand/bold'],
        text: colorTokens['common/text/inverse']
      }].map(e => <div key={e.label} style={{
        flex: 1,
        background: e.bg,
        color: e.text,
        borderRadius: 8,
        padding: 'var(--spacing-4) var(--spacing-3)',
        textAlign: 'center',
        fontSize: 12,
        fontWeight: 'var(--font-weight-bold)'
      }}>\r
            {e.label}\r
          </div>)}\r
      </div>\r
\r
      <CalloutBox type="warning">\r
        원시 팔레트 값(예: <code>colors.primary['600']</code>)을 코드에 직접 사용하지 마세요.\r
        테마 전환이나 토큰 업데이트 시 일관성이 무너져요.\r
      </CalloutBox>\r
    </div>
}`,...(S=(y=v.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var j,w,T;f.parameters={...f.parameters,docs:{...(j=f.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: '원시 팔레트',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <div style={{
      marginBottom: 'var(--spacing-8)'
    }}>\r
        <h2 style={{
        fontSize: 22,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-2)'
      }}>\r
          Raw Palette\r
        </h2>\r
        <p style={{
        fontSize: 14,
        color: 'var(--color-common-text-subtlest)',
        lineHeight: 1.6,
        margin: 0
      }}>\r
          브랜드 색상의 전체 팔레트예요. 이 값들은 시맨틱 토큰의 소스 오브 트루스(Source of Truth)예요.\r
          컴포넌트 코드에서 직접 참조하지 마세요.\r
        </p>\r
      </div>\r
\r
      <PaletteStrip name="Primary (메리츠 레드)" shades={colors.primary as unknown as Record<string, string>} />\r
\r
      <PaletteStrip name="Gray" shades={colors.gray as unknown as Record<string, string>} />\r
\r
      <PaletteStrip name="Red" shades={colors.red as unknown as Record<string, string>} />\r
\r
      <PaletteStrip name="Orange" shades={colors.orange as unknown as Record<string, string>} />\r
\r
      <PaletteStrip name="Blue" shades={colors.blue as unknown as Record<string, string>} />\r
\r
      <PaletteStrip name="Green" shades={colors.green as unknown as Record<string, string>} />\r
\r
      <PaletteStrip name="Yellow" shades={colors.yellow as unknown as Record<string, string>} />\r
\r
      <PaletteStrip name="Blue Gray" shades={colors.bluegray as unknown as Record<string, string>} />\r
\r
      <h3 style={{
      fontSize: 12,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-subtlest)',
      margin: '0 0 var(--spacing-4)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }}>\r
        Semantic Colors\r
      </h3>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--spacing-4)'
    }}>\r
        {(['success', 'warning', 'danger'] as const).map(role => <div key={role}>\r
            <div style={{
          fontSize: 11,
          color: 'var(--color-common-text-disabled)',
          marginBottom: 'var(--spacing-2)',
          textTransform: 'capitalize'
        }}>\r
              {role}\r
            </div>\r
            <div style={{
          display: 'flex',
          height: 56,
          borderRadius: 10,
          overflow: 'hidden'
        }}>\r
              {Object.entries(colors[role]).map(([key, value]) => <div key={key} title={\`\${key}: \${value}\`} style={{
            flex: 1,
            background: value
          }} />)}\r
            </div>\r
            <div style={{
          display: 'flex',
          marginTop: 'var(--spacing-1)'
        }}>\r
              {Object.entries(colors[role]).map(([key, value]) => <div key={key} style={{
            flex: 1,
            textAlign: 'center'
          }}>\r
                  <div style={{
              fontSize: 9,
              color: 'var(--color-common-text-disabled)'
            }}>{key}</div>\r
                  <div style={{
              fontSize: 9,
              color: 'var(--color-common-text-disabled)',
              fontFamily: 'monospace'
            }}>{value}</div>\r
                </div>)}\r
            </div>\r
          </div>)}\r
      </div>\r
\r
      <h3 style={{
      fontSize: 12,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-subtlest)',
      margin: 'var(--spacing-8) 0 var(--spacing-4)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }}>\r
        Gradient\r
      </h3>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 'var(--spacing-4)'
    }}>\r
        {Object.entries(colors.gradient).map(([key, value]) => <div key={key}>\r
            <div style={{
          fontSize: 11,
          color: 'var(--color-common-text-disabled)',
          marginBottom: 'var(--spacing-2)',
          textTransform: 'capitalize'
        }}>\r
              {key}\r
            </div>\r
            <div title={value} style={{
          height: 56,
          borderRadius: 10,
          background: value
        }} />\r
            <div style={{
          fontSize: 9,
          color: 'var(--color-common-text-disabled)',
          fontFamily: 'monospace',
          marginTop: 'var(--spacing-1)'
        }}>\r
              {value}\r
            </div>\r
          </div>)}\r
      </div>\r
    </div>
}`,...(T=(w=f.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};var z,B,W;x.parameters={...x.parameters,docs:{...(z=x.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: '시맨틱 토큰',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <div style={{
      marginBottom: 'var(--spacing-8)'
    }}>\r
        <h2 style={{
        fontSize: 22,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-2)'
      }}>\r
          Semantic Tokens\r
        </h2>\r
        <p style={{
        fontSize: 14,
        color: 'var(--color-common-text-subtlest)',
        lineHeight: 1.6,
        margin: 0
      }}>\r
          컴포넌트에서 사용하는 모든 색상은 이 토큰을 통해 적용돼요.\r
          토큰 이름은 <code>common/[property]/[role]/[emphasis]</code> slash-path 형식을 따라요.\r
          hex 값 아래 초록색 텍스트(<code>← colors.*</code>)는 이 토큰이 실제로 참조하는 원시 팔레트 값이에요.\r
        </p>\r
      </div>\r
\r
      {/* Background */}\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: '0 0 var(--spacing-1)'
    }}>\r
        Background\r
      </h3>\r
      <p style={{
      fontSize: 13,
      color: 'var(--color-common-text-subtlest)',
      margin: '0 0 var(--spacing-3)'
    }}>\r
        컨테이너, 카드, 페이지 배경에 사용되는 색상 토큰\r
      </p>\r
      <TableHeader />\r
      <SemanticTokens_Background />\r
\r
      {/* Text */}\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: 'var(--spacing-8) 0 var(--spacing-1)'
    }}>\r
        Text\r
      </h3>\r
      <p style={{
      fontSize: 13,
      color: 'var(--color-common-text-subtlest)',
      margin: '0 0 var(--spacing-3)'
    }}>\r
        모든 텍스트 요소에 사용되는 색상 토큰\r
      </p>\r
      <TableHeader />\r
      <SemanticTokens_Text />\r
\r
      {/* Border */}\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: 'var(--spacing-8) 0 var(--spacing-1)'
    }}>\r
        Border\r
      </h3>\r
      <p style={{
      fontSize: 13,
      color: 'var(--color-common-text-subtlest)',
      margin: '0 0 var(--spacing-3)'
    }}>\r
        구분선, 아웃라인, 포커스 링에 사용되는 색상 토큰\r
      </p>\r
      <TableHeader />\r
      <SemanticTokens_Border />\r
\r
      {/* Icon */}\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: 'var(--spacing-8) 0 var(--spacing-1)'
    }}>\r
        Icon\r
      </h3>\r
      <p style={{
      fontSize: 13,
      color: 'var(--color-common-text-subtlest)',
      margin: '0 0 var(--spacing-3)'
    }}>\r
        아이콘 및 장식 요소에 사용되는 색상 토큰\r
      </p>\r
      <TableHeader />\r
      <SemanticTokens_Icon />\r
\r
      {/* Overlay */}\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: 'var(--spacing-8) 0 var(--spacing-1)'
    }}>\r
        Overlay\r
      </h3>\r
      <p style={{
      fontSize: 13,
      color: 'var(--color-common-text-subtlest)',
      margin: '0 0 var(--spacing-3)'
    }}>\r
        모달/시트 뒤 딤(dim) 처리에 사용되는 색상 토큰\r
      </p>\r
      <TableHeader />\r
      <SemanticTokens_Overlay />\r
\r
      {/* ── Component ── */}\r
      <div style={{
      margin: 'var(--spacing-12) 0 var(--spacing-6)',
      paddingTop: 'var(--spacing-6)',
      borderTop: '2px solid var(--color-common-stroke-default)'
    }}>\r
        <h2 style={{
        fontSize: 20,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-2)'
      }}>\r
          Component\r
        </h2>\r
        <p style={{
        fontSize: 14,
        color: 'var(--color-common-text-subtlest)',
        lineHeight: 1.6,
        margin: 0
      }}>\r
          특정 컴포넌트 전용으로 정의된 시맨틱 토큰이에요. 위 Common 토큰만으로 표현하기 어려운\r
          컴포넌트별 강조 단계(예: 뱃지의 filled 배경)를 다뤄요.\r
        </p>\r
      </div>\r
\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: '0 0 var(--spacing-1)'
    }}>\r
        Button\r
      </h3>\r
      <TableHeader />\r
      <SemanticTokens_Button />\r
\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: 'var(--spacing-8) 0 var(--spacing-1)'
    }}>\r
        Badge\r
      </h3>\r
      <TableHeader />\r
      <SemanticTokens_Badge />\r
\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: 'var(--spacing-8) 0 var(--spacing-1)'
    }}>\r
        Textfield\r
      </h3>\r
      <TableHeader />\r
      <SemanticTokens_Textfield />\r
\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: 'var(--spacing-8) 0 var(--spacing-1)'
    }}>\r
        Checkbox\r
      </h3>\r
      <TableHeader />\r
      <SemanticTokens_Checkbox />\r
\r
      <h3 style={{
      fontSize: 16,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      margin: 'var(--spacing-8) 0 var(--spacing-1)'
    }}>\r
        Radio Button\r
      </h3>\r
      <TableHeader />\r
      <SemanticTokens_RadioButton />\r
    </div>
}`,...(W=(B=x.parameters)==null?void 0:B.docs)==null?void 0:W.source}}};var A,R,C;b.parameters={...b.parameters,docs:{...(A=b.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: '접근성 — 명도 대비',
  render: () => {
    // 표의 대비율·등급은 토큰 값에서 계산하므로 토큰이 바뀌면 자동으로 갱신됩니다.
    const t = colorTokens;
    const pairs = ([['common/surface/brand/bold', 'common/text/inverse', 'Brand Bold / Text Inverse'], ['common/surface/page', 'common/text/brand', 'Page / Text Brand'], ['common/surface/page', 'common/text/default', 'Page / Text Default'], ['common/surface/page', 'common/text/subtle', 'Page / Text Subtle'], ['common/surface/page', 'common/text/subtlest', 'Page / Text Subtlest'], ['common/surface/page', 'common/text/disabled', 'Page / Text Disabled'], ['common/surface/danger/subtle', 'common/text/danger', 'Danger Subtle / Text Danger'], ['common/surface/success/subtle', 'common/text/success', 'Success Subtle / Text Success']] as const).map(([bgKey, textKey, label]) => {
      const ratio = contrastRatio(t[bgKey], t[textKey]);
      const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA Large' : 'FAIL';
      return {
        bg: t[bgKey],
        text: t[textKey],
        ratio: \`\${ratio.toFixed(2)}:1\`,
        level,
        label
      };
    });
    const levelColor = (level: string) => {
      if (level === 'AAA') return 'var(--color-success-base)';
      if (level === 'AA') return 'var(--color-info-base)';
      if (level === 'AA Large') return 'var(--color-warning-base)';
      return 'var(--color-danger-base)';
    };
    return <div style={{
      maxWidth: 900
    }}>\r
        <h2 style={{
        fontSize: 22,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-2)'
      }}>\r
          접근성 — 명도 대비\r
        </h2>\r
        <p style={{
        fontSize: 14,
        color: 'var(--color-common-text-subtlest)',
        lineHeight: 1.6,
        marginBottom: 'var(--spacing-2)'
      }}>\r
          WCAG 2.1 기준: 일반 텍스트(18px 미만) <strong>4.5:1 이상(AA)</strong>,\r
          대형 텍스트(18px 이상 Bold 또는 24px 이상) <strong>3:1 이상(AA)</strong>\r
        </p>\r
        <div style={{
        background: 'var(--color-warning-light)',
        border: '1px solid var(--color-warning-base)',
        borderRadius: 8,
        padding: 'var(--spacing-2-5) var(--spacing-3-5)',
        fontSize: 13,
        color: 'var(--color-warning-dark)',
        marginBottom: 'var(--spacing-6)'
      }}>\r
          FAIL 등급 색상은 텍스트에 사용할 수 없어요. AA Large 등급은 18px 이상 Bold 또는 24px 이상 큰 텍스트에만 사용하세요.\r
        </div>\r
\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-3)'
      }}>\r
          {pairs.map(p => <div key={p.label} style={{
          display: 'grid',
          gridTemplateColumns: '260px 100px 100px 1fr',
          alignItems: 'center',
          gap: 'var(--spacing-4)',
          padding: 'var(--spacing-3) var(--spacing-4)',
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 10,
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
              {/* 미리보기 */}\r
              <div style={{
            background: p.bg,
            borderRadius: 8,
            padding: 'var(--spacing-2-5) var(--spacing-4)',
            border: '1px solid rgba(0,0,0,0.06)'
          }}>\r
                <span style={{
              color: p.text,
              fontWeight: 'var(--font-weight-bold)',
              fontSize: 14
            }}>\r
                  보험료 조회\r
                </span>\r
              </div>\r
              {/* 비율 */}\r
              <div style={{
            textAlign: 'center'
          }}>\r
                <div style={{
              fontSize: 16,
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-common-text-default)'
            }}>{p.ratio}</div>\r
                <div style={{
              fontSize: 11,
              color: 'var(--color-common-text-disabled)'
            }}>대비율</div>\r
              </div>\r
              {/* 등급 */}\r
              <div style={{
            textAlign: 'center'
          }}>\r
                <span style={{
              display: 'inline-block',
              background: \`color-mix(in srgb, \${levelColor(p.level)} 9%, transparent)\`,
              color: levelColor(p.level),
              border: \`1px solid color-mix(in srgb, \${levelColor(p.level)} 27%, transparent)\`,
              borderRadius: 6,
              padding: 'var(--spacing-1) var(--spacing-2-5)',
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)'
            }}>\r
                  {p.level}\r
                </span>\r
              </div>\r
              {/* 레이블 */}\r
              <div style={{
            fontSize: 13,
            color: 'var(--color-common-text-subtle)'
          }}>{p.label}</div>\r
            </div>)}\r
        </div>\r
      </div>;
  }
}`,...(C=(R=b.parameters)==null?void 0:R.docs)==null?void 0:C.source}}};const Q=["Overview","RawPalette","SemanticTokens","AccessibilityContrast"];export{b as AccessibilityContrast,v as Overview,f as RawPalette,x as SemanticTokens,Q as __namedExportsOrder,q as default};
