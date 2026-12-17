import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as M}from"./index-BSnFy17d.js";import{C as a}from"./Checkbox.js";const U={title:"컴포넌트/Checkbox",component:a,parameters:{layout:"centered",docs:{description:{component:"단일 또는 복수 선택을 위한 체크박스예요. indeterminate(부분 선택) 상태를 지원해요."}}},tags:["autodocs"],argTypes:{shape:{control:"select",options:["square","circle"]},disabled:{control:"boolean"},indeterminate:{control:"boolean"}}},s={args:{label:"동의합니다"}},l={args:{label:"마케팅 수신 동의",helperText:"이벤트 및 혜택 정보를 받아보실 수 있습니다."}},t={args:{label:"전체 선택",indeterminate:!0}},c={args:{label:"비활성화됨",disabled:!0}},o={name:"Disabled + Checked",args:{label:"변경 불가",disabled:!0,defaultChecked:!0}},d={name:"States",render:()=>e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-4)"},children:[e.jsx(a,{defaultChecked:!0,"aria-label":"선택됨"}),e.jsx(a,{"aria-label":"선택 안 됨"}),e.jsx(a,{defaultChecked:!0,disabled:!0,"aria-label":"비활성 선택됨"}),e.jsx(a,{disabled:!0,"aria-label":"비활성 선택 안 됨"})]})},n={name:"Circle Shape",render:()=>e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-4)"},children:[e.jsx(a,{shape:"circle",defaultChecked:!0,"aria-label":"선택됨"}),e.jsx(a,{shape:"circle","aria-label":"선택 안 됨"}),e.jsx(a,{shape:"circle",defaultChecked:!0,disabled:!0,"aria-label":"비활성 선택됨"}),e.jsx(a,{shape:"circle",disabled:!0,"aria-label":"비활성 선택 안 됨"})]})},i={name:"Checkbox Group",render:()=>{const[p,b]=M.useState([]),h=["보험료 납입","보장 내용 확인","청구 서류 안내","계약 변경"],B=r=>b(m=>m.includes(r)?m.filter(K=>K!==r):[...m,r]),u=p.length===h.length,F=p.length>0&&!u,J=()=>b(u?[]:h);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-2-5)"},children:[e.jsx(a,{label:"전체 선택",checked:u,indeterminate:F,onChange:J}),e.jsx("div",{style:{paddingLeft:"var(--spacing-6)",display:"flex",flexDirection:"column",gap:"var(--spacing-2)"},children:h.map(r=>e.jsx(a,{label:r,checked:p.includes(r),onChange:()=>B(r)},r))})]})}};var g,x,C;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: '동의합니다'
  }
}`,...(C=(x=s.parameters)==null?void 0:x.docs)==null?void 0:C.source}}};var k,f,v;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: '마케팅 수신 동의',
    helperText: '이벤트 및 혜택 정보를 받아보실 수 있습니다.'
  }
}`,...(v=(f=l.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var S,y,j;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    label: '전체 선택',
    indeterminate: true
  }
}`,...(j=(y=t.parameters)==null?void 0:y.docs)==null?void 0:j.source}}};var D,T,G;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    label: '비활성화됨',
    disabled: true
  }
}`,...(G=(T=c.parameters)==null?void 0:T.docs)==null?void 0:G.source}}};var A,E,H;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Disabled + Checked',
  args: {
    label: '변경 불가',
    disabled: true,
    defaultChecked: true
  }
}`,...(H=(E=o.parameters)==null?void 0:E.docs)==null?void 0:H.source}}};var I,L,W;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'States',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-4)'
  }}>\r
      <Checkbox defaultChecked aria-label="선택됨" />\r
      <Checkbox aria-label="선택 안 됨" />\r
      <Checkbox defaultChecked disabled aria-label="비활성 선택됨" />\r
      <Checkbox disabled aria-label="비활성 선택 안 됨" />\r
    </div>
}`,...(W=(L=d.parameters)==null?void 0:L.docs)==null?void 0:W.source}}};var _,q,O;n.parameters={...n.parameters,docs:{...(_=n.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Circle Shape',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-4)'
  }}>\r
      <Checkbox shape="circle" defaultChecked aria-label="선택됨" />\r
      <Checkbox shape="circle" aria-label="선택 안 됨" />\r
      <Checkbox shape="circle" defaultChecked disabled aria-label="비활성 선택됨" />\r
      <Checkbox shape="circle" disabled aria-label="비활성 선택 안 됨" />\r
    </div>
}`,...(O=(q=n.parameters)==null?void 0:q.docs)==null?void 0:O.source}}};var R,w,z;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Checkbox Group',
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);
    const options = ['보험료 납입', '보장 내용 확인', '청구 서류 안내', '계약 변경'];
    const toggle = (v: string) => setSelected(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v]);
    const allChecked = selected.length === options.length;
    const someChecked = selected.length > 0 && !allChecked;
    const toggleAll = () => setSelected(allChecked ? [] : options);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-2-5)'
    }}>\r
        <Checkbox label="전체 선택" checked={allChecked} indeterminate={someChecked} onChange={toggleAll} />\r
        <div style={{
        paddingLeft: 'var(--spacing-6)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-2)'
      }}>\r
          {options.map(opt => <Checkbox key={opt} label={opt} checked={selected.includes(opt)} onChange={() => toggle(opt)} />)}\r
        </div>\r
      </div>;
  }
}`,...(z=(w=i.parameters)==null?void 0:w.docs)==null?void 0:z.source}}};const V=["Default","WithHelperText","Indeterminate","Disabled","DisabledChecked","States","CircleShape","CheckboxGroup"];export{i as CheckboxGroup,n as CircleShape,s as Default,c as Disabled,o as DisabledChecked,t as Indeterminate,d as States,l as WithHelperText,V as __namedExportsOrder,U as default};
