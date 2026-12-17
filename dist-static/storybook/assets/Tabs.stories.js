import{j as a}from"./jsx-runtime-BjG_zV1W.js";import{r}from"./index-BSnFy17d.js";import{T as l}from"./Typography.js";import"./typography-CmdbCWAc.js";const Q="mds-tabs__root",U="mds-tabs__tablist",X="mds-tabs__line",Y="mds-tabs__pill",Z="mds-tabs__boxed",C="mds-tabs__tab",ee="mds-tabs__active",ae="mds-tabs__indicator",te="mds-tabs__indicatorReady",se="mds-tabs__badge",ne="mds-tabs__panel",ie="mds-tabs__noMotion",n={root:Q,tablist:U,line:X,pill:Y,boxed:Z,tab:C,active:ee,indicator:ae,indicatorReady:te,badge:se,panel:ne,noMotion:ie};function j({items:i,defaultKey:O,variant:f="line",onChange:x,motion:z=!0}){var w;const[o,H]=r.useState(O??((w=i[0])==null?void 0:w.key)),T=r.useRef(null),[d,W]=r.useState(null),[g,G]=r.useState(!1),h=f==="pill"||f==="line";r.useLayoutEffect(()=>{if(!h)return;const e=T.current;if(!e)return;const t=()=>{const s=e.querySelector('[role="tab"][aria-selected="true"]');s&&W({x:s.offsetLeft,width:s.offsetWidth})};t();const c=new ResizeObserver(t);return c.observe(e),()=>c.disconnect()},[o,h,i]),r.useLayoutEffect(()=>{d&&!g&&requestAnimationFrame(()=>G(!0))},[d,g]);const I=e=>{H(e),x==null||x(e)},S=r.useId(),_=e=>`${S}-tab-${e}`,E=e=>`${S}-panel-${e}`,J=e=>{var R;const t=i.filter(k=>!k.disabled);if(t.length===0)return;const c=t.findIndex(k=>k.key===o);let s;e.key==="ArrowRight"?s=t[(c+1)%t.length]:e.key==="ArrowLeft"?s=t[(c-1+t.length)%t.length]:e.key==="Home"?s=t[0]:e.key==="End"&&(s=t[t.length-1]),s&&(e.preventDefault(),I(s.key),(R=document.getElementById(_(s.key)))==null||R.focus())},m=i.find(e=>e.key===o);return a.jsxs("div",{className:[n.root,z?"":n.noMotion].filter(Boolean).join(" "),children:[a.jsxs("div",{ref:T,className:`${n.tablist} ${n[f]}`,role:"tablist",onKeyDown:J,children:[h&&d&&a.jsx("span",{className:[n.indicator,g?n.indicatorReady:""].filter(Boolean).join(" "),style:{"--tab-x":`${d.x}px`,"--tab-w":`${d.width}px`},"aria-hidden":"true"}),i.map(e=>a.jsxs("button",{id:_(e.key),role:"tab","aria-selected":o===e.key,"aria-controls":E(e.key),tabIndex:o===e.key?0:-1,className:`${n.tab} ${o===e.key?n.active:""}`,onClick:()=>!e.disabled&&I(e.key),disabled:e.disabled,children:[e.icon&&a.jsx("span",{children:e.icon}),e.label,e.badge!==void 0&&a.jsx("span",{className:n.badge,children:e.badge})]},e.key))]}),m&&a.jsx("div",{id:E(m.key),role:"tabpanel","aria-labelledby":_(m.key),tabIndex:0,className:n.panel,children:m.children})]})}j.__docgenInfo={description:"",methods:[],displayName:"Tabs",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"TabItem"}],raw:"TabItem[]"},description:""},defaultKey:{required:!1,tsType:{name:"string"},description:""},variant:{required:!1,tsType:{name:"union",raw:"'line' | 'pill' | 'boxed'",elements:[{name:"literal",value:"'line'"},{name:"literal",value:"'pill'"},{name:"literal",value:"'boxed'"}]},description:"",defaultValue:{value:"'line'",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(key: string) => void",signature:{arguments:[{type:{name:"string"},name:"key"}],return:{name:"void"}}},description:""},motion:{required:!1,tsType:{name:"boolean"},description:'선택 표시(pill 박스·line 밑줄)가 탭 사이를 미끄러지듯 이동. `false`면 바로 옮겨가요. 앱 전체는 상위 요소에 `data-mds-motion="off"`로 끌 수 있어요.',defaultValue:{value:"true",computed:!1}}}};const v=[{key:"overview",label:"개요",children:a.jsxs("div",{children:[a.jsx(l,{level:"title-s",children:"개요"}),a.jsx(l,{level:"caption-l",color:"muted",style:{marginTop:"var(--spacing-2)"},children:"프로젝트의 전체적인 현황과 요약 정보를 확인할 수 있습니다."})]})},{key:"members",label:"멤버",badge:12,children:a.jsxs("div",{children:[a.jsx(l,{level:"title-s",children:"멤버"}),a.jsx(l,{level:"caption-l",color:"muted",style:{marginTop:"var(--spacing-2)"},children:"현재 12명의 멤버가 이 프로젝트에 참여하고 있습니다."})]})},{key:"settings",label:"설정",children:a.jsxs("div",{children:[a.jsx(l,{level:"title-s",children:"설정"}),a.jsx(l,{level:"caption-l",color:"muted",style:{marginTop:"var(--spacing-2)"},children:"프로젝트 설정을 변경합니다."})]})},{key:"archive",label:"아카이브",disabled:!0,children:a.jsx("div",{})}],ce={title:"컴포넌트/Tabs",component:j,parameters:{layout:"padded",docs:{description:{component:"콘텐츠 영역을 탭으로 전환하는 컴포넌트예요. line / pill / boxed 3가지 variant를 지원해요."}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["line","pill","boxed"]}}},p={args:{items:v,variant:"line"}},u={args:{items:v,variant:"pill"}},y={args:{items:v,variant:"boxed"}},b={name:"All Variants",render:()=>a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-12)"},children:["line","pill","boxed"].map(i=>a.jsxs("div",{children:[a.jsxs(l,{level:"caption-m",color:"muted",style:{marginBottom:"var(--spacing-3)",display:"block",fontFamily:"monospace"},children:['variant="',i,'"']}),a.jsx(j,{items:v.slice(0,3),variant:i})]},i))})};var $,A,M;p.parameters={...p.parameters,docs:{...($=p.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    items: ITEMS,
    variant: 'line'
  }
}`,...(M=(A=p.parameters)==null?void 0:A.docs)==null?void 0:M.source}}};var q,B,N;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    items: ITEMS,
    variant: 'pill'
  }
}`,...(N=(B=u.parameters)==null?void 0:B.docs)==null?void 0:N.source}}};var L,V,D;y.parameters={...y.parameters,docs:{...(L=y.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    items: ITEMS,
    variant: 'boxed'
  }
}`,...(D=(V=y.parameters)==null?void 0:V.docs)==null?void 0:D.source}}};var F,P,K;b.parameters={...b.parameters,docs:{...(F=b.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-12)'
  }}>\r
      {(['line', 'pill', 'boxed'] as const).map(v => <div key={v}>\r
          <Typography level="caption-m" color="muted" style={{
        marginBottom: 'var(--spacing-3)',
        display: 'block',
        fontFamily: 'monospace'
      } as React.CSSProperties}>\r
            variant="{v}"\r
          </Typography>\r
          <Tabs items={ITEMS.slice(0, 3)} variant={v} />\r
        </div>)}\r
    </div>
}`,...(K=(P=b.parameters)==null?void 0:P.docs)==null?void 0:K.source}}};const me=["Line","Pill","Boxed","AllVariants"];export{b as AllVariants,y as Boxed,p as Line,u as Pill,me as __namedExportsOrder,ce as default};
