import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as u,R as S}from"./index-BSnFy17d.js";import{B as j}from"./Button.js";import"./Spinner.js";const I="mds-dropdown__wrapper",E="mds-dropdown__trigger",D="mds-dropdown__menu",N="mds-dropdown__popIn",B="mds-dropdown__item",O="mds-dropdown__danger",A="mds-dropdown__icon",G="mds-dropdown__separator",L="mds-dropdown__label",r={wrapper:I,trigger:E,menu:D,popIn:N,"bottom-left":"mds-dropdown__bottom-left","bottom-right":"mds-dropdown__bottom-right","top-left":"mds-dropdown__top-left","top-right":"mds-dropdown__top-right",item:B,danger:O,icon:A,separator:G,label:L};function s({trigger:n,groups:C,placement:P="bottom-left"}){const[p,l]=u.useState(!1),m=u.useRef(null);return u.useEffect(()=>{if(!p)return;const o=t=>{m.current&&!m.current.contains(t.target)&&l(!1)},a=t=>{t.key==="Escape"&&l(!1)};return document.addEventListener("mousedown",o),document.addEventListener("keydown",a),()=>{document.removeEventListener("mousedown",o),document.removeEventListener("keydown",a)}},[p]),e.jsxs("div",{className:r.wrapper,ref:m,children:[e.jsx("div",{className:r.trigger,onClick:()=>l(o=>!o),children:n}),p&&e.jsx("div",{className:`${r.menu} ${r[P]}`,role:"menu",children:C.map((o,a)=>e.jsxs(S.Fragment,{children:[a>0&&e.jsx("div",{className:r.separator}),o.label&&e.jsx("div",{className:r.label,children:o.label}),o.items.map(t=>e.jsxs("button",{role:"menuitem",className:`${r.item} ${t.danger?r.danger:""}`,disabled:t.disabled,onClick:()=>{var g;(g=t.onClick)==null||g.call(t),l(!1)},children:[t.icon&&e.jsx("span",{className:r.icon,children:t.icon}),t.label]},t.key))]},a))})]})}s.__docgenInfo={description:"",methods:[],displayName:"Dropdown",props:{trigger:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},groups:{required:!0,tsType:{name:"Array",elements:[{name:"DropdownGroup"}],raw:"DropdownGroup[]"},description:""},placement:{required:!1,tsType:{name:"union",raw:"'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'",elements:[{name:"literal",value:"'bottom-left'"},{name:"literal",value:"'bottom-right'"},{name:"literal",value:"'top-left'"},{name:"literal",value:"'top-right'"}]},description:"",defaultValue:{value:"'bottom-left'",computed:!1}}}};const R=[{items:[{key:"edit",label:"수정",icon:"✏️",onClick:()=>alert("수정")},{key:"copy",label:"복사",icon:"📋",onClick:()=>alert("복사")},{key:"share",label:"공유",icon:"🔗",onClick:()=>alert("공유")}]},{items:[{key:"delete",label:"삭제",icon:"🗑️",danger:!0,onClick:()=>alert("삭제")}]}],T=[{label:"계정",items:[{key:"profile",label:"프로필 보기",icon:"👤"},{key:"settings",label:"설정",icon:"⚙️"}]},{label:"팀",items:[{key:"team",label:"팀 관리",icon:"👥"},{key:"invite",label:"멤버 초대",icon:"➕"},{key:"billing",label:"결제",icon:"💳",disabled:!0}]},{items:[{key:"logout",label:"로그아웃",icon:"🚪",danger:!0}]}],q={title:"컴포넌트/Dropdown",component:s,parameters:{layout:"centered",docs:{description:{component:"외부 클릭 및 ESC 키로 닫히는 드롭다운 메뉴예요. 그룹 구분선, 라벨, danger/disabled 항목을 지원해요."}}},tags:["autodocs"],argTypes:{placement:{control:"select",options:["bottom-left","bottom-right","top-left","top-right"]}}},i={render:()=>e.jsx(s,{trigger:e.jsx(j,{variant:"secondary",rightIcon:"▾",children:"옵션"}),groups:R})},d={name:"Profile Menu",render:()=>e.jsx(s,{trigger:e.jsx("button",{style:{width:36,height:36,borderRadius:"50%",background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",border:"none",cursor:"pointer",fontSize:14,fontWeight:"var(--font-weight-bold)"},children:"김"}),groups:T,placement:"bottom-right"})},c={name:"All Placements",render:()=>e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-12)",padding:"var(--spacing-12)"},children:["bottom-left","bottom-right","top-left","top-right"].map(n=>e.jsx("div",{style:{display:"flex",justifyContent:n.includes("right")?"flex-end":"flex-start"},children:e.jsx(s,{trigger:e.jsx(j,{variant:"outline",size:"sm",rightIcon:"▾",children:n}),groups:R,placement:n})},n))})};var f,b,h;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <Dropdown trigger={<Button variant="secondary" rightIcon="▾">옵션</Button>} groups={BASIC_GROUPS} />
}`,...(h=(b=i.parameters)==null?void 0:b.docs)==null?void 0:h.source}}};var y,v,w;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Profile Menu',
  render: () => <Dropdown trigger={<button style={{
    width: 36,
    height: 36,
    borderRadius: '50%',
    background: 'var(--color-primary-600)',
    color: 'var(--color-common-text-inverse)',
    border: 'none',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 'var(--font-weight-bold)'
  }}>\r
          김\r
        </button>} groups={PROFILE_GROUPS} placement="bottom-right" />
}`,...(w=(v=d.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var _,x,k;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'All Placements',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 'var(--spacing-12)',
    padding: 'var(--spacing-12)'
  }}>\r
      {(['bottom-left', 'bottom-right', 'top-left', 'top-right'] as const).map(p => <div key={p} style={{
      display: 'flex',
      justifyContent: p.includes('right') ? 'flex-end' : 'flex-start'
    }}>\r
          <Dropdown trigger={<Button variant="outline" size="sm" rightIcon="▾">{p}</Button>} groups={BASIC_GROUPS} placement={p} />\r
        </div>)}\r
    </div>
}`,...(k=(x=c.parameters)==null?void 0:x.docs)==null?void 0:k.source}}};const F=["Default","ProfileMenu","AllPlacements"];export{c as AllPlacements,i as Default,d as ProfileMenu,F as __namedExportsOrder,q as default};
