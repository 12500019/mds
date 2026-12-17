import{j as r}from"./jsx-runtime-BjG_zV1W.js";import{S as e}from"./Spinner.js";const x={title:"컴포넌트/Spinner",component:e,parameters:{layout:"centered",docs:{description:{component:"로딩 상태를 나타내는 인디케이터예요. Button의 loading 상태에 자동으로 사용돼요."}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]}}},s={args:{size:"md"}},o={name:"All Sizes",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-6)",alignItems:"center"},children:[r.jsx(e,{size:"sm"}),r.jsx(e,{size:"md"}),r.jsx(e,{size:"lg"})]})},a={name:"On Colored Background",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-4)"},children:[r.jsx("div",{style:{background:"var(--color-primary-600)",padding:"var(--spacing-4)",borderRadius:8,color:"var(--color-common-text-inverse)"},children:r.jsx(e,{size:"md"})}),r.jsx("div",{style:{background:"var(--color-common-text-subtle)",padding:"var(--spacing-4)",borderRadius:8,color:"var(--color-common-text-inverse)"},children:r.jsx(e,{size:"md"})})]})};var n,i,d;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    size: 'md'
  }
}`,...(d=(i=s.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};var c,t,l;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-6)',
    alignItems: 'center'
  }}>\r
      <Spinner size="sm" />\r
      <Spinner size="md" />\r
      <Spinner size="lg" />\r
    </div>
}`,...(l=(t=o.parameters)==null?void 0:t.docs)==null?void 0:l.source}}};var m,p,g;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'On Colored Background',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-4)'
  }}>\r
      <div style={{
      background: 'var(--color-primary-600)',
      padding: 'var(--spacing-4)',
      borderRadius: 8,
      color: 'var(--color-common-text-inverse)'
    }}>\r
        <Spinner size="md" />\r
      </div>\r
      <div style={{
      background: 'var(--color-common-text-subtle)',
      padding: 'var(--spacing-4)',
      borderRadius: 8,
      color: 'var(--color-common-text-inverse)'
    }}>\r
        <Spinner size="md" />\r
      </div>\r
    </div>
}`,...(g=(p=a.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};const z=["Default","AllSizes","OnColoredBackground"];export{o as AllSizes,s as Default,a as OnColoredBackground,z as __namedExportsOrder,x as default};
