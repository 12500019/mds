import{j as n}from"./jsx-runtime-BjG_zV1W.js";import{M as r}from"./ModalList.js";const g={title:"컴포넌트/Modal/ModalList",component:r,parameters:{layout:"padded",docs:{description:{component:'Modal/BottomSheet 본문에 쓰이는 라벨-값 리스트예요. 항목마다 align을 "inline"(라벨 옆에 값이 바로 붙음) 또는 "right"(값이 우측 끝까지 정렬)으로 지정할 수 있어요.'}}},tags:["autodocs"]},e={args:{bordered:!0,items:[{label:"제목",value:"내용",align:"inline"},{label:"부서명",value:"00.00점",align:"right"}]}},a={name:"Align",render:()=>n.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)",maxWidth:420},children:[n.jsx(r,{bordered:!0,items:[{label:"라벨",value:"값",align:"inline"}]}),n.jsx(r,{bordered:!0,items:[{label:"라벨",value:"값",align:"right"}]})]})};var l,i,t;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    bordered: true,
    items: [{
      label: '제목',
      value: '내용',
      align: 'inline'
    }, {
      label: '부서명',
      value: '00.00점',
      align: 'right'
    }]
  }
}`,...(t=(i=e.parameters)==null?void 0:i.docs)==null?void 0:t.source}}};var s,o,d;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  name: 'Align',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)',
    maxWidth: 420
  }}>\r
      <ModalList bordered items={[{
      label: '라벨',
      value: '값',
      align: 'inline'
    }]} />\r
      <ModalList bordered items={[{
      label: '라벨',
      value: '값',
      align: 'right'
    }]} />\r
    </div>
}`,...(d=(o=a.parameters)==null?void 0:o.docs)==null?void 0:d.source}}};const u=["Default","AlignVariants"];export{a as AlignVariants,e as Default,u as __namedExportsOrder,g as default};
