import{M as s}from"./ModalInfo.js";import"./jsx-runtime-BjG_zV1W.js";import"./ModalList.js";const d={title:"컴포넌트/Modal/ModalInfo",component:s,parameters:{layout:"padded",docs:{description:{component:"ModalList를 감싸는 카드형 상위 컴포넌트예요. 선택적으로 title을 헤더로 표시하고, 그 아래 ModalList(라벨-값 목록)를 렌더링해요."}}},tags:["autodocs"]},e={args:{title:"제목",items:[{label:"제목",value:"내용",align:"inline"},{label:"부서명",value:"00.00점",align:"right"}]}},a={name:"Without Title",args:{items:[{label:"제목",value:"내용",align:"inline"},{label:"부서명",value:"00.00점",align:"right"}]}};var n,l,t;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    title: '제목',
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
}`,...(t=(l=e.parameters)==null?void 0:l.docs)==null?void 0:t.source}}};var i,o,r;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'Without Title',
  args: {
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
}`,...(r=(o=a.parameters)==null?void 0:o.docs)==null?void 0:r.source}}};const g=["Default","NoTitle"];export{e as Default,a as NoTitle,g as __namedExportsOrder,d as default};
