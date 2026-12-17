import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as q}from"./index-BSnFy17d.js";import{B as w}from"./Button.js";import{I as B}from"./Input.js";import"./Spinner.js";import"./amount.js";import"./FieldCount.js";const _="mds-search-bar__wrapper",T="mds-search-bar__inputWrapper",u={wrapper:_,inputWrapper:T};function a({placeholder:r="검색어를 입력하세요",defaultValue:z="",onSearch:n,onClear:o,size:p="md",fullWidth:V=!1}){const[i,c]=q.useState(z),b=d=>{d.preventDefault(),n==null||n(i)},W=()=>{c(""),o==null||o()};return e.jsxs("form",{className:u.wrapper,onSubmit:b,style:V?void 0:{width:"fit-content"},children:[e.jsx("div",{className:u.inputWrapper,children:e.jsx(B,{placeholder:r,value:i,onChange:d=>c(d.target.value),size:p,leftIcon:"🔍",rightIcon:i?e.jsx("button",{type:"button",onClick:W,style:{background:"none",border:"none",cursor:"pointer",color:"#9CA3AF",fontSize:14,padding:0,lineHeight:1},children:"✕"}):void 0})}),e.jsx(w,{type:"submit",size:p,children:"검색"})]})}a.__docgenInfo={description:"",methods:[],displayName:"SearchBar",props:{placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'검색어를 입력하세요'",computed:!1}},defaultValue:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},onSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"(query: string) => void",signature:{arguments:[{type:{name:"string"},name:"query"}],return:{name:"void"}}},description:""},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const M={title:"패턴/SearchBar",component:a,parameters:{layout:"centered",docs:{description:{component:"Input + Button을 조합한 검색바 패턴이에요. 검색어 초기화 버튼이 내장되어 있어요."}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},fullWidth:{control:"boolean"},placeholder:{control:"text"}},decorators:[r=>e.jsx("div",{style:{minWidth:400},children:e.jsx(r,{})})]},t={args:{onSearch:r=>alert(`검색: ${r}`)}},s={name:"All Sizes",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-3)",width:400},children:[e.jsx(a,{size:"sm",placeholder:"Small"}),e.jsx(a,{size:"md",placeholder:"Medium"}),e.jsx(a,{size:"lg",placeholder:"Large"})]})},l={name:"With Value",args:{defaultValue:"디자인 시스템"}};var m,f,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    onSearch: q => alert(\`검색: \${q}\`)
  }
}`,...(g=(f=t.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var h,y,v;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-3)',
    width: 400
  }}>\r
      <SearchBar size="sm" placeholder="Small" />\r
      <SearchBar size="md" placeholder="Medium" />\r
      <SearchBar size="lg" placeholder="Large" />\r
    </div>
}`,...(v=(y=s.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var x,S,j;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'With Value',
  args: {
    defaultValue: '디자인 시스템'
  }
}`,...(j=(S=l.parameters)==null?void 0:S.docs)==null?void 0:j.source}}};const $=["Default","AllSizes","WithValue"];export{s as AllSizes,t as Default,l as WithValue,$ as __namedExportsOrder,M as default};
