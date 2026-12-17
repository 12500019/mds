import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as T}from"./index-BSnFy17d.js";const D="mds-information__card",I="mds-information__accent",S="mds-information__title",b="mds-information__description",q="mds-information__list",A="mds-information__section",B="mds-information__sectionHeader",H="mds-information__sectionBody",w="mds-information__sectionDescription",t={card:D,default:"mds-information__default",accent:I,title:S,description:b,list:q,section:A,sectionHeader:B,sectionBody:H,sectionDescription:w};function E({subtitle:m,description:o,items:n,defaultOpen:r=!0}){const[i,u]=T.useState(r);return e.jsxs("div",{className:t.section,children:[e.jsx("button",{type:"button",className:t.sectionHeader,onClick:()=>u(s=>!s),"aria-expanded":i,children:e.jsx("span",{children:m})}),i&&e.jsxs("div",{className:t.sectionBody,children:[o&&e.jsx("p",{className:t.sectionDescription,children:o}),n&&n.length>0&&e.jsx("ul",{className:t.list,children:n.map((s,a)=>e.jsx("li",{children:s},a))})]})]})}function p({type:m="default",title:o,description:n,items:r,sections:i,className:u}){return e.jsxs("div",{className:[t.card,t[m],u??""].filter(Boolean).join(" "),children:[e.jsx("h3",{className:t.title,children:o}),n&&e.jsx("p",{className:t.description,children:n}),r&&r.length>0&&e.jsx("ul",{className:t.list,children:r.map((s,a)=>e.jsx("li",{children:s},a))}),i==null?void 0:i.map((s,a)=>e.jsx(E,{...s},a))]})}p.__docgenInfo={description:"",methods:[],displayName:"Information",props:{type:{required:!1,tsType:{name:"union",raw:"'default' | 'accent'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'accent'"}]},description:"",defaultValue:{value:"'default'",computed:!1}},title:{required:!0,tsType:{name:"string"},description:""},description:{required:!1,tsType:{name:"string"},description:""},items:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:""},sections:{required:!1,tsType:{name:"Array",elements:[{name:"InformationSection"}],raw:"InformationSection[]"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const k={title:"컴포넌트/Information",component:p,parameters:{layout:"padded",docs:{description:{component:"안내/보조 정보를 표시하는 카드 컴포넌트예요. Default는 중립 배경, Accent는 브랜드(레드) 강조 배경을 사용해요. sections를 전달하면 소제목과 부가 설명/문구를 접고 펼칠 수 있는 영역이 추가돼요."}}},tags:["autodocs"],argTypes:{type:{control:"radio",options:["default","accent"]}}},c={args:{type:"default",title:"제목",description:"부가설명",items:["문구"]}},d={args:{type:"accent",title:"제목",description:"부가설명",sections:[{subtitle:"소제목",description:"부가설명",items:["문구"]}]}},l={name:"Type",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)",maxWidth:480},children:[e.jsx(p,{type:"default",title:"제목",description:"부가설명",items:["문구"]}),e.jsx(p,{type:"accent",title:"제목",description:"부가설명",sections:[{subtitle:"소제목",description:"부가설명",items:["문구"]}]})]})};var f,y,x;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    type: 'default',
    title: '제목',
    description: '부가설명',
    items: ['문구']
  }
}`,...(x=(y=c.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var _,g,h;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    type: 'accent',
    title: '제목',
    description: '부가설명',
    sections: [{
      subtitle: '소제목',
      description: '부가설명',
      items: ['문구']
    }]
  }
}`,...(h=(g=d.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var j,v,N;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Type',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)',
    maxWidth: 480
  }}>\r
      <Information type="default" title="제목" description="부가설명" items={['문구']} />\r
      <Information type="accent" title="제목" description="부가설명" sections={[{
      subtitle: '소제목',
      description: '부가설명',
      items: ['문구']
    }]} />\r
    </div>
}`,...(N=(v=l.parameters)==null?void 0:v.docs)==null?void 0:N.source}}};const C=["Default","Accent","Types"];export{d as Accent,c as Default,l as Types,C as __namedExportsOrder,k as default};
