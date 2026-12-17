import{j as r}from"./jsx-runtime-BjG_zV1W.js";import{B as a}from"./Button.js";import{i as I}from"./nodeControls.js";import"./Spinner.js";import"./index-Bo0G6jxk.js";const zr={title:"컴포넌트/Button",component:a,parameters:{layout:"centered",docs:{description:{component:"액션을 트리거하는 기본 버튼 컴포넌트예요. 8가지 variant와 4가지 size(26/40/48/56px)를 지원해요."}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","dark","light","outline","ghost","secondary","danger","ai"],description:"버튼의 시각적 스타일"},size:{control:"select",options:["sm","md","lg","xl"],description:"버튼 크기 (sm=26px, md=40px, lg=48px, xl=56px)"},fullWidth:{control:"boolean",description:"부모 너비에 맞게 확장"},disabled:{control:"boolean"},children:{control:"text"},leftIcon:I,rightIcon:I,badge:{control:"text"}}},e={args:{variant:"primary",children:"저장하기",size:"md"}},n={args:{variant:"secondary",children:"취소",size:"md"}},t={args:{variant:"outline",children:"더 보기",size:"md"}},i={args:{variant:"ghost",children:"건너뛰기",size:"md"}},s={args:{variant:"danger",children:"삭제",size:"md"}},o={args:{variant:"dark",children:"어두운 버튼",size:"md"}},c={args:{variant:"light",children:"밝은 버튼",size:"md"}},d={name:"AI",args:{variant:"ai",children:"AI로 작성",size:"md"}},l={args:{variant:"primary",children:"비활성화",disabled:!0}},p={args:{variant:"primary",children:"저장 중...",loading:!0}},m={name:"Loading Variants",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center",flexWrap:"wrap"},children:[r.jsx(a,{variant:"primary",loading:!0,children:"저장 중..."}),r.jsx(a,{variant:"secondary",loading:!0,children:"처리 중..."}),r.jsx(a,{variant:"outline",loading:!0,children:"불러오는 중..."})]})},g={name:"All Variants",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",flexWrap:"wrap",alignItems:"center"},children:[r.jsx(a,{variant:"primary",children:"Primary"}),r.jsx(a,{variant:"dark",children:"Dark"}),r.jsx(a,{variant:"light",children:"Light"}),r.jsx(a,{variant:"outline",children:"Outline"}),r.jsx(a,{variant:"ghost",children:"Ghost"}),r.jsx(a,{variant:"secondary",children:"Secondary"}),r.jsx(a,{variant:"danger",children:"Danger"}),r.jsx(a,{variant:"ai",children:"AI"})]})},u={name:"All Sizes",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center"},children:[r.jsx(a,{size:"sm",children:"Small 26"}),r.jsx(a,{size:"md",children:"Medium 40"}),r.jsx(a,{size:"lg",children:"Large 48"}),r.jsx(a,{size:"xl",children:"XL 56"})]})},v={name:"With Icons",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center"},children:[r.jsx(a,{leftIcon:"+",variant:"primary",children:"추가하기"}),r.jsx(a,{rightIcon:"→",variant:"outline",children:"다음 단계"}),r.jsx(a,{leftIcon:"↓",variant:"secondary",children:"다운로드"})]})},h={name:"With Badge",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",alignItems:"center",flexWrap:"wrap"},children:[r.jsx(a,{variant:"primary",leftIcon:"□",rightIcon:"□",badge:"00",children:"버튼명"}),r.jsx(a,{variant:"dark",leftIcon:"□",rightIcon:"□",badge:"00",children:"버튼명"}),r.jsx(a,{variant:"light",leftIcon:"□",rightIcon:"□",badge:"00",children:"버튼명"}),r.jsx(a,{variant:"light",leftIcon:"□",rightIcon:"□",badge:"00",disabled:!0,children:"버튼명"})]})},x={name:"Spec Sheet",render:()=>{const vr=["xl","lg","md","sm"],hr=["primary","dark","light","outline"];return r.jsxs("div",{style:{background:"var(--color-common-text-default)",padding:"var(--spacing-6)",borderRadius:12,display:"flex",flexDirection:"column",gap:"var(--spacing-8)"},children:[hr.map(y=>r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-3)"},children:vr.map(B=>r.jsx(a,{variant:y,size:B,leftIcon:"□",rightIcon:"□",badge:"00",children:"버튼명"},B))},y)),r.jsx(a,{variant:"ai",size:"sm",children:"버튼명"})]})}};var f,z,S;e.parameters={...e.parameters,docs:{...(f=e.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: '저장하기',
    size: 'md'
  }
}`,...(S=(z=e.parameters)==null?void 0:z.docs)==null?void 0:S.source}}};var j,b,k;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: '취소',
    size: 'md'
  }
}`,...(k=(b=n.parameters)==null?void 0:b.docs)==null?void 0:k.source}}};var A,W,D;t.parameters={...t.parameters,docs:{...(A=t.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    children: '더 보기',
    size: 'md'
  }
}`,...(D=(W=t.parameters)==null?void 0:W.docs)==null?void 0:D.source}}};var L,V,w;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    variant: 'ghost',
    children: '건너뛰기',
    size: 'md'
  }
}`,...(w=(V=i.parameters)==null?void 0:V.docs)==null?void 0:w.source}}};var O,G,P;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    children: '삭제',
    size: 'md'
  }
}`,...(P=(G=s.parameters)==null?void 0:G.docs)==null?void 0:P.source}}};var R,E,M;o.parameters={...o.parameters,docs:{...(R=o.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    variant: 'dark',
    children: '어두운 버튼',
    size: 'md'
  }
}`,...(M=(E=o.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};var X,_,C;c.parameters={...c.parameters,docs:{...(X=c.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    variant: 'light',
    children: '밝은 버튼',
    size: 'md'
  }
}`,...(C=(_=c.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var T,q,F;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'AI',
  args: {
    variant: 'ai',
    children: 'AI로 작성',
    size: 'md'
  }
}`,...(F=(q=d.parameters)==null?void 0:q.docs)==null?void 0:F.source}}};var H,J,K;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: '비활성화',
    disabled: true
  }
}`,...(K=(J=l.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var N,Q,U;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: '저장 중...',
    loading: true
  }
}`,...(U=(Q=p.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var Y,Z,$;m.parameters={...m.parameters,docs:{...(Y=m.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Loading Variants',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    alignItems: 'center',
    flexWrap: 'wrap'
  }}>\r
      <Button variant="primary" loading>저장 중...</Button>\r
      <Button variant="secondary" loading>처리 중...</Button>\r
      <Button variant="outline" loading>불러오는 중...</Button>\r
    </div>
}`,...($=(Z=m.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var rr,ar,er;g.parameters={...g.parameters,docs:{...(rr=g.parameters)==null?void 0:rr.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>\r
      <Button variant="primary">Primary</Button>\r
      <Button variant="dark">Dark</Button>\r
      <Button variant="light">Light</Button>\r
      <Button variant="outline">Outline</Button>\r
      <Button variant="ghost">Ghost</Button>\r
      <Button variant="secondary">Secondary</Button>\r
      <Button variant="danger">Danger</Button>\r
      <Button variant="ai">AI</Button>\r
    </div>
}`,...(er=(ar=g.parameters)==null?void 0:ar.docs)==null?void 0:er.source}}};var nr,tr,ir;u.parameters={...u.parameters,docs:{...(nr=u.parameters)==null?void 0:nr.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    alignItems: 'center'
  }}>\r
      <Button size="sm">Small 26</Button>\r
      <Button size="md">Medium 40</Button>\r
      <Button size="lg">Large 48</Button>\r
      <Button size="xl">XL 56</Button>\r
    </div>
}`,...(ir=(tr=u.parameters)==null?void 0:tr.docs)==null?void 0:ir.source}}};var sr,or,cr;v.parameters={...v.parameters,docs:{...(sr=v.parameters)==null?void 0:sr.docs,source:{originalSource:`{
  name: 'With Icons',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    alignItems: 'center'
  }}>\r
      <Button leftIcon="+" variant="primary">추가하기</Button>\r
      <Button rightIcon="→" variant="outline">다음 단계</Button>\r
      <Button leftIcon="↓" variant="secondary">다운로드</Button>\r
    </div>
}`,...(cr=(or=v.parameters)==null?void 0:or.docs)==null?void 0:cr.source}}};var dr,lr,pr;h.parameters={...h.parameters,docs:{...(dr=h.parameters)==null?void 0:dr.docs,source:{originalSource:`{
  name: 'With Badge',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    alignItems: 'center',
    flexWrap: 'wrap'
  }}>\r
      <Button variant="primary" leftIcon="□" rightIcon="□" badge="00">버튼명</Button>\r
      <Button variant="dark" leftIcon="□" rightIcon="□" badge="00">버튼명</Button>\r
      <Button variant="light" leftIcon="□" rightIcon="□" badge="00">버튼명</Button>\r
      <Button variant="light" leftIcon="□" rightIcon="□" badge="00" disabled>버튼명</Button>\r
    </div>
}`,...(pr=(lr=h.parameters)==null?void 0:lr.docs)==null?void 0:pr.source}}};var mr,gr,ur;x.parameters={...x.parameters,docs:{...(mr=x.parameters)==null?void 0:mr.docs,source:{originalSource:`{
  name: 'Spec Sheet',
  render: () => {
    const sizes = ['xl', 'lg', 'md', 'sm'] as const;
    const variants = ['primary', 'dark', 'light', 'outline'] as const;
    return <div style={{
      background: 'var(--color-common-text-default)',
      padding: 'var(--spacing-6)',
      borderRadius: 12,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-8)'
    }}>\r
        {variants.map(variant => <div key={variant} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-3)'
      }}>\r
            {sizes.map(size => <Button key={size} variant={variant} size={size} leftIcon="□" rightIcon="□" badge="00">\r
                버튼명\r
              </Button>)}\r
          </div>)}\r
        <Button variant="ai" size="sm">버튼명</Button>\r
      </div>;
  }
}`,...(ur=(gr=x.parameters)==null?void 0:gr.docs)==null?void 0:ur.source}}};const Sr=["Primary","Secondary","Outline","Ghost","Danger","Dark","Light","Ai","Disabled","Loading","LoadingVariants","AllVariants","AllSizes","WithIcons","WithBadge","SpecSheet"];export{d as Ai,u as AllSizes,g as AllVariants,s as Danger,o as Dark,l as Disabled,i as Ghost,c as Light,p as Loading,m as LoadingVariants,t as Outline,e as Primary,n as Secondary,x as SpecSheet,h as WithBadge,v as WithIcons,Sr as __namedExportsOrder,zr as default};
