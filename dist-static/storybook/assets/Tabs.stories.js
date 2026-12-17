import{j as a}from"./jsx-runtime-BjG_zV1W.js";import{r}from"./index-BSnFy17d.js";import{T as i}from"./Typography.js";import"./typography-CmdbCWAc.js";const z="mds-tabs__root",K="mds-tabs__tablist",W="mds-tabs__line",G="mds-tabs__pill",H="mds-tabs__boxed",J="mds-tabs__tab",Q="mds-tabs__active",U="mds-tabs__indicator",X="mds-tabs__indicatorReady",Y="mds-tabs__badge",Z="mds-tabs__panel",C="mds-tabs__noMotion",s={root:z,tablist:K,line:W,pill:G,boxed:H,tab:J,active:Q,indicator:U,indicatorReady:X,badge:Y,panel:Z,noMotion:C};function g({items:t,defaultKey:V,variant:u="line",onChange:v,motion:L=!0}){var _;const[l,F]=r.useState(V??((_=t[0])==null?void 0:_.key)),h=r.useRef(null),[n,P]=r.useState(null),[b,D]=r.useState(!1),y=u==="pill"||u==="line";r.useLayoutEffect(()=>{if(!y)return;const e=h.current;if(!e)return;const j=()=>{const f=e.querySelector('[role="tab"][aria-selected="true"]');f&&P({x:f.offsetLeft,width:f.offsetWidth})};j();const T=new ResizeObserver(j);return T.observe(e),()=>T.disconnect()},[l,y,t]),r.useLayoutEffect(()=>{n&&!b&&requestAnimationFrame(()=>D(!0))},[n,b]);const O=e=>{F(e),v==null||v(e)},x=t.find(e=>e.key===l);return a.jsxs("div",{className:[s.root,L?"":s.noMotion].filter(Boolean).join(" "),children:[a.jsxs("div",{ref:h,className:`${s.tablist} ${s[u]}`,role:"tablist",children:[y&&n&&a.jsx("span",{className:[s.indicator,b?s.indicatorReady:""].filter(Boolean).join(" "),style:{"--tab-x":`${n.x}px`,"--tab-w":`${n.width}px`},"aria-hidden":"true"}),t.map(e=>a.jsxs("button",{role:"tab","aria-selected":l===e.key,"aria-controls":`panel-${e.key}`,className:`${s.tab} ${l===e.key?s.active:""}`,onClick:()=>!e.disabled&&O(e.key),disabled:e.disabled,children:[e.icon&&a.jsx("span",{children:e.icon}),e.label,e.badge!==void 0&&a.jsx("span",{className:s.badge,children:e.badge})]},e.key))]}),x&&a.jsx("div",{id:`panel-${x.key}`,role:"tabpanel",className:s.panel,children:x.children})]})}g.__docgenInfo={description:"",methods:[],displayName:"Tabs",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"TabItem"}],raw:"TabItem[]"},description:""},defaultKey:{required:!1,tsType:{name:"string"},description:""},variant:{required:!1,tsType:{name:"union",raw:"'line' | 'pill' | 'boxed'",elements:[{name:"literal",value:"'line'"},{name:"literal",value:"'pill'"},{name:"literal",value:"'boxed'"}]},description:"",defaultValue:{value:"'line'",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(key: string) => void",signature:{arguments:[{type:{name:"string"},name:"key"}],return:{name:"void"}}},description:""},motion:{required:!1,tsType:{name:"boolean"},description:'선택 표시(pill 박스·line 밑줄)가 탭 사이를 미끄러지듯 이동. `false`면 바로 옮겨가요. 앱 전체는 상위 요소에 `data-mds-motion="off"`로 끌 수 있어요.',defaultValue:{value:"true",computed:!1}}}};const p=[{key:"overview",label:"개요",children:a.jsxs("div",{children:[a.jsx(i,{level:"title-s",children:"개요"}),a.jsx(i,{level:"caption-l",color:"muted",style:{marginTop:"var(--spacing-2)"},children:"프로젝트의 전체적인 현황과 요약 정보를 확인할 수 있습니다."})]})},{key:"members",label:"멤버",badge:12,children:a.jsxs("div",{children:[a.jsx(i,{level:"title-s",children:"멤버"}),a.jsx(i,{level:"caption-l",color:"muted",style:{marginTop:"var(--spacing-2)"},children:"현재 12명의 멤버가 이 프로젝트에 참여하고 있습니다."})]})},{key:"settings",label:"설정",children:a.jsxs("div",{children:[a.jsx(i,{level:"title-s",children:"설정"}),a.jsx(i,{level:"caption-l",color:"muted",style:{marginTop:"var(--spacing-2)"},children:"프로젝트 설정을 변경합니다."})]})},{key:"archive",label:"아카이브",disabled:!0,children:a.jsx("div",{})}],ie={title:"컴포넌트/Tabs",component:g,parameters:{layout:"padded",docs:{description:{component:"콘텐츠 영역을 탭으로 전환하는 컴포넌트예요. line / pill / boxed 3가지 variant를 지원해요."}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["line","pill","boxed"]}}},o={args:{items:p,variant:"line"}},c={args:{items:p,variant:"pill"}},d={args:{items:p,variant:"boxed"}},m={name:"All Variants",render:()=>a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-12)"},children:["line","pill","boxed"].map(t=>a.jsxs("div",{children:[a.jsxs(i,{level:"caption-m",color:"muted",style:{marginBottom:"var(--spacing-3)",display:"block",fontFamily:"monospace"},children:['variant="',t,'"']}),a.jsx(g,{items:p.slice(0,3),variant:t})]},t))})};var k,S,E;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    items: ITEMS,
    variant: 'line'
  }
}`,...(E=(S=o.parameters)==null?void 0:S.docs)==null?void 0:E.source}}};var I,R,M;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    items: ITEMS,
    variant: 'pill'
  }
}`,...(M=(R=c.parameters)==null?void 0:R.docs)==null?void 0:M.source}}};var w,$,q;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    items: ITEMS,
    variant: 'boxed'
  }
}`,...(q=($=d.parameters)==null?void 0:$.docs)==null?void 0:q.source}}};var A,N,B;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
}`,...(B=(N=m.parameters)==null?void 0:N.docs)==null?void 0:B.source}}};const re=["Line","Pill","Boxed","AllVariants"];export{m as AllVariants,d as Boxed,o as Line,c as Pill,re as __namedExportsOrder,ie as default};
