import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as W}from"./index-BSnFy17d.js";import{R as a}from"./Radio.js";const w={title:"컴포넌트/Radio",component:a,parameters:{layout:"centered",docs:{description:{component:"단일 항목 선택을 위한 라디오 버튼이에요. 같은 name을 공유하는 항목끼리 그룹을 이뤄요."}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md"]},disabled:{control:"boolean"}}},s={args:{label:"옵션 A",name:"radio-default"}},d={args:{label:"자동이체",helperText:"매월 자동으로 보험료가 이체됩니다.",name:"radio-helper"}},o={args:{label:"비활성화됨",disabled:!0,name:"radio-disabled"}},t={name:"Disabled + Checked",args:{label:"변경 불가",disabled:!0,defaultChecked:!0,name:"radio-disabled-checked"}},l={name:"States",render:()=>e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-4)"},children:[e.jsx(a,{defaultChecked:!0,"aria-label":"선택됨",name:"radio-states"}),e.jsx(a,{"aria-label":"선택 안 됨",name:"radio-states-2"}),e.jsx(a,{defaultChecked:!0,disabled:!0,"aria-label":"비활성 선택됨",name:"radio-states-3"}),e.jsx(a,{disabled:!0,"aria-label":"비활성 선택 안 됨",name:"radio-states-4"})]})},i={name:"All Sizes",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-3)"},children:[e.jsx(a,{size:"sm",label:"Small (16px)",name:"radio-size"}),e.jsx(a,{size:"md",label:"Medium (18px)",name:"radio-size"})]})},n={name:"Radio Group",render:()=>{const[E,H]=W.useState("보장 내용 확인"),M=["보험료 납입","보장 내용 확인","청구 서류 안내","계약 변경"];return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-2)"},children:M.map(r=>e.jsx(a,{label:r,name:"radio-group",checked:E===r,onChange:()=>H(r)},r))})}};var c,m,p;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: '옵션 A',
    name: 'radio-default'
  }
}`,...(p=(m=s.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,b,g;d.parameters={...d.parameters,docs:{...(u=d.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    label: '자동이체',
    helperText: '매월 자동으로 보험료가 이체됩니다.',
    name: 'radio-helper'
  }
}`,...(g=(b=d.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var x,h,f;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: '비활성화됨',
    disabled: true,
    name: 'radio-disabled'
  }
}`,...(f=(h=o.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var S,k,v;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Disabled + Checked',
  args: {
    label: '변경 불가',
    disabled: true,
    defaultChecked: true,
    name: 'radio-disabled-checked'
  }
}`,...(v=(k=t.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var y,R,z;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'States',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-4)'
  }}>\r
      <Radio defaultChecked aria-label="선택됨" name="radio-states" />\r
      <Radio aria-label="선택 안 됨" name="radio-states-2" />\r
      <Radio defaultChecked disabled aria-label="비활성 선택됨" name="radio-states-3" />\r
      <Radio disabled aria-label="비활성 선택 안 됨" name="radio-states-4" />\r
    </div>
}`,...(z=(R=l.parameters)==null?void 0:R.docs)==null?void 0:z.source}}};var j,C,D;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-3)'
  }}>\r
      <Radio size="sm" label="Small (16px)" name="radio-size" />\r
      <Radio size="md" label="Medium (18px)" name="radio-size" />\r
    </div>
}`,...(D=(C=i.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};var A,T,G;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Radio Group',
  render: () => {
    const [selected, setSelected] = useState('보장 내용 확인');
    const options = ['보험료 납입', '보장 내용 확인', '청구 서류 안내', '계약 변경'];
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-2)'
    }}>\r
        {options.map(opt => <Radio key={opt} label={opt} name="radio-group" checked={selected === opt} onChange={() => setSelected(opt)} />)}\r
      </div>;
  }
}`,...(G=(T=n.parameters)==null?void 0:T.docs)==null?void 0:G.source}}};const B=["Default","WithHelperText","Disabled","DisabledChecked","States","AllSizes","RadioGroup"];export{i as AllSizes,s as Default,o as Disabled,t as DisabledChecked,n as RadioGroup,l as States,d as WithHelperText,B as __namedExportsOrder,w as default};
