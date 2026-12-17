import{j as a}from"./jsx-runtime-BjG_zV1W.js";import{B as r}from"./Badge.js";const f={title:"컴포넌트/Badge",component:r,parameters:{layout:"centered",docs:{description:{component:"상태나 카테고리를 표시하는 뱃지 컴포넌트예요."}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","success","warning","danger","info"]},size:{control:"select",options:["sm","md","lg"]},showDot:{control:"boolean"},children:{control:"text"}}},e={args:{variant:"primary",children:"신규"}},s={name:"All Variants",render:()=>a.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)",flexWrap:"wrap"},children:[a.jsx(r,{variant:"primary",children:"Primary"}),a.jsx(r,{variant:"secondary",children:"Secondary"}),a.jsx(r,{variant:"success",children:"성공"}),a.jsx(r,{variant:"warning",children:"경고"}),a.jsx(r,{variant:"danger",children:"오류"}),a.jsx(r,{variant:"info",children:"정보"})]})},i={name:"With Status Dot",render:()=>a.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)",flexWrap:"wrap"},children:[a.jsx(r,{variant:"success",showDot:!0,children:"활성"}),a.jsx(r,{variant:"warning",showDot:!0,children:"대기 중"}),a.jsx(r,{variant:"danger",showDot:!0,children:"오프라인"}),a.jsx(r,{variant:"secondary",showDot:!0,children:"비활성"})]})},n={name:"All Sizes",render:()=>a.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)",alignItems:"center"},children:[a.jsx(r,{size:"sm",variant:"primary",children:"Small"}),a.jsx(r,{size:"md",variant:"primary",children:"Medium"}),a.jsx(r,{size:"lg",variant:"primary",children:"Large"})]})};var t,d,o;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: '신규'
  }
}`,...(o=(d=e.parameters)==null?void 0:d.docs)==null?void 0:o.source}}};var c,l,g;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-2)',
    flexWrap: 'wrap'
  }}>\r
      <Badge variant="primary">Primary</Badge>\r
      <Badge variant="secondary">Secondary</Badge>\r
      <Badge variant="success">성공</Badge>\r
      <Badge variant="warning">경고</Badge>\r
      <Badge variant="danger">오류</Badge>\r
      <Badge variant="info">정보</Badge>\r
    </div>
}`,...(g=(l=s.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var p,m,v;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'With Status Dot',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-2)',
    flexWrap: 'wrap'
  }}>\r
      <Badge variant="success" showDot>활성</Badge>\r
      <Badge variant="warning" showDot>대기 중</Badge>\r
      <Badge variant="danger" showDot>오프라인</Badge>\r
      <Badge variant="secondary" showDot>비활성</Badge>\r
    </div>
}`,...(v=(m=i.parameters)==null?void 0:m.docs)==null?void 0:v.source}}};var y,h,u;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-2)',
    alignItems: 'center'
  }}>\r
      <Badge size="sm" variant="primary">Small</Badge>\r
      <Badge size="md" variant="primary">Medium</Badge>\r
      <Badge size="lg" variant="primary">Large</Badge>\r
    </div>
}`,...(u=(h=n.parameters)==null?void 0:h.docs)==null?void 0:u.source}}};const j=["Default","AllVariants","WithDot","AllSizes"];export{n as AllSizes,s as AllVariants,e as Default,i as WithDot,j as __namedExportsOrder,f as default};
