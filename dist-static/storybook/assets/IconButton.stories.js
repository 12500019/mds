import{j as a}from"./jsx-runtime-BjG_zV1W.js";import{I as e,P as r,E as s,C as u,T as p,U as x,a as F,b as P,c as R,M as T,F as d,i as m}from"./index-Bo0G6jxk.js";const V={title:"컴포넌트/IconButton",component:e,parameters:{layout:"centered",docs:{description:{component:"아이콘만 있는 정사각형/원형 버튼이에요. shape(square/circle) × variant(default/dark/primary) × size(26/40/48/56px) 조합을 지원하며, 스크린리더를 위해 aria-label이 필수예요."}}},tags:["autodocs"],argTypes:{icon:{control:"select",options:m.map(t=>t.name),mapping:Object.fromEntries(m.map(({name:t,component:A})=>[t,a.jsx(A,{})]))},shape:{control:"select",options:["square","circle"]},variant:{control:"select",options:["default","dark","primary"]},size:{control:"select",options:["sm","md","lg","xl"]},disabled:{control:"boolean"}}},i={args:{icon:"plus","aria-label":"추가",shape:"square",variant:"default",size:"md"}},n={name:"All Variants",render:()=>a.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center"},children:[a.jsx(e,{icon:a.jsx(s,{}),"aria-label":"편집",variant:"default"}),a.jsx(e,{icon:a.jsx(s,{}),"aria-label":"편집",variant:"dark"}),a.jsx(e,{icon:a.jsx(s,{}),"aria-label":"편집",variant:"primary"}),a.jsx(e,{icon:a.jsx(s,{}),"aria-label":"편집",variant:"default",disabled:!0})]})},l={name:"Shapes",render:()=>a.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center"},children:[a.jsx(e,{icon:a.jsx(u,{}),"aria-label":"닫기",shape:"square"}),a.jsx(e,{icon:a.jsx(u,{}),"aria-label":"닫기",shape:"circle"})]})},o={name:"All Sizes",render:()=>a.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center"},children:[a.jsx(e,{icon:a.jsx(r,{}),"aria-label":"추가",size:"sm"}),a.jsx(e,{icon:a.jsx(r,{}),"aria-label":"추가",size:"md"}),a.jsx(e,{icon:a.jsx(r,{}),"aria-label":"추가",size:"lg"}),a.jsx(e,{icon:a.jsx(r,{}),"aria-label":"추가",size:"xl"})]})},c={name:"Spec Sheet",render:()=>a.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center",padding:"var(--spacing-5)",background:"var(--color-common-surface-page)",border:"1px dashed #C4B5FD",borderRadius:8,flexWrap:"wrap"},children:[a.jsx(e,{icon:a.jsx(p,{}),"aria-label":"텍스트 축소",shape:"square",variant:"default"}),a.jsx(e,{icon:a.jsx(p,{}),"aria-label":"텍스트 축소",shape:"square",variant:"dark"}),a.jsx(e,{icon:a.jsx(p,{}),"aria-label":"텍스트 축소",shape:"square",variant:"default",disabled:!0}),a.jsx(e,{icon:a.jsx(x,{}),"aria-label":"멤버 추가",shape:"square",variant:"default"}),a.jsx(e,{icon:a.jsx(x,{}),"aria-label":"멤버 추가",shape:"square",variant:"default",disabled:!0}),a.jsx(e,{icon:a.jsx(F,{}),"aria-label":"위로",shape:"circle",variant:"default"}),a.jsx(e,{icon:a.jsx(P,{}),"aria-label":"이전",shape:"circle",variant:"default"}),a.jsx(e,{icon:a.jsx(R,{}),"aria-label":"다음",shape:"circle",variant:"default"}),a.jsx(e,{icon:a.jsx(u,{}),"aria-label":"닫기",shape:"circle",variant:"default"}),a.jsx(e,{icon:a.jsx(s,{}),"aria-label":"편집",shape:"circle",variant:"primary"}),a.jsx(e,{icon:a.jsx(r,{}),"aria-label":"추가",shape:"circle",variant:"primary"}),a.jsx(e,{icon:a.jsx(T,{}),"aria-label":"음성 입력",shape:"circle",variant:"primary"}),a.jsx(e,{icon:a.jsx(d,{}),"aria-label":"필터",shape:"square",variant:"default"}),a.jsx(e,{icon:a.jsx(d,{}),"aria-label":"필터",shape:"square",variant:"dark"}),a.jsx(e,{icon:a.jsx(d,{}),"aria-label":"필터",shape:"square",variant:"default",disabled:!0})]})};var v,b,I;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    icon: 'plus',
    'aria-label': '추가',
    shape: 'square',
    variant: 'default',
    size: 'md'
  }
}`,...(I=(b=i.parameters)==null?void 0:b.docs)==null?void 0:I.source}}};var h,j,f;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    alignItems: 'center'
  }}>\r
      <IconButton icon={<EditIcon />} aria-label="편집" variant="default" />\r
      <IconButton icon={<EditIcon />} aria-label="편집" variant="dark" />\r
      <IconButton icon={<EditIcon />} aria-label="편집" variant="primary" />\r
      <IconButton icon={<EditIcon />} aria-label="편집" variant="default" disabled />\r
    </div>
}`,...(f=(j=n.parameters)==null?void 0:j.docs)==null?void 0:f.source}}};var g,y,B;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Shapes',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    alignItems: 'center'
  }}>\r
      <IconButton icon={<CloseIcon />} aria-label="닫기" shape="square" />\r
      <IconButton icon={<CloseIcon />} aria-label="닫기" shape="circle" />\r
    </div>
}`,...(B=(y=l.parameters)==null?void 0:y.docs)==null?void 0:B.source}}};var S,q,z;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    alignItems: 'center'
  }}>\r
      <IconButton icon={<PlusIcon />} aria-label="추가" size="sm" />\r
      <IconButton icon={<PlusIcon />} aria-label="추가" size="md" />\r
      <IconButton icon={<PlusIcon />} aria-label="추가" size="lg" />\r
      <IconButton icon={<PlusIcon />} aria-label="추가" size="xl" />\r
    </div>
}`,...(z=(q=o.parameters)==null?void 0:q.docs)==null?void 0:z.source}}};var C,k,E;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Spec Sheet',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    alignItems: 'center',
    padding: 'var(--spacing-5)',
    background: 'var(--color-common-surface-page)',
    border: '1px dashed #C4B5FD',
    borderRadius: 8,
    flexWrap: 'wrap'
  }}>\r
      <IconButton icon={<TextSizeIcon />} aria-label="텍스트 축소" shape="square" variant="default" />\r
      <IconButton icon={<TextSizeIcon />} aria-label="텍스트 축소" shape="square" variant="dark" />\r
      <IconButton icon={<TextSizeIcon />} aria-label="텍스트 축소" shape="square" variant="default" disabled />\r
      <IconButton icon={<UserIcon />} aria-label="멤버 추가" shape="square" variant="default" />\r
      <IconButton icon={<UserIcon />} aria-label="멤버 추가" shape="square" variant="default" disabled />\r
      <IconButton icon={<ChevronUpIcon />} aria-label="위로" shape="circle" variant="default" />\r
      <IconButton icon={<ChevronLeftIcon />} aria-label="이전" shape="circle" variant="default" />\r
      <IconButton icon={<ChevronRightIcon />} aria-label="다음" shape="circle" variant="default" />\r
      <IconButton icon={<CloseIcon />} aria-label="닫기" shape="circle" variant="default" />\r
      <IconButton icon={<EditIcon />} aria-label="편집" shape="circle" variant="primary" />\r
      <IconButton icon={<PlusIcon />} aria-label="추가" shape="circle" variant="primary" />\r
      <IconButton icon={<MicIcon />} aria-label="음성 입력" shape="circle" variant="primary" />\r
      <IconButton icon={<FilterIcon />} aria-label="필터" shape="square" variant="default" />\r
      <IconButton icon={<FilterIcon />} aria-label="필터" shape="square" variant="dark" />\r
      <IconButton icon={<FilterIcon />} aria-label="필터" shape="square" variant="default" disabled />\r
    </div>
}`,...(E=(k=c.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};const M=["Default","AllVariants","Shapes","AllSizes","SpecSheet"];export{o as AllSizes,n as AllVariants,i as Default,l as Shapes,c as SpecSheet,M as __namedExportsOrder,V as default};
