import{j as t}from"./jsx-runtime-BjG_zV1W.js";import{r as f}from"./index-BSnFy17d.js";import{R as B}from"./Radio.js";const C="mds-select-list__list",O="mds-select-list__row",M="mds-select-list__disabled",E="mds-select-list__srOnlyInput",z="mds-select-list__justToggled",D="mds-select-list__label",F="mds-select-list__labelActive",G="mds-select-list__value",H="mds-select-list__valueActive",J="mds-select-list__noMotion",K="mds-select-list__radioRow",a={list:C,row:O,disabled:M,srOnlyInput:E,justToggled:z,label:D,labelActive:F,value:G,valueActive:H,noMotion:J,radioRow:K};function c({variant:m="check",items:A,name:R,selected:u,defaultSelected:x,onChange:d,className:q,motion:p=!0}){const b=u!==void 0,[I,L]=f.useState(x??[]),[N,V]=f.useState(null),r=b?u:I,v=e=>{const s=m==="radio"?[e]:r.includes(e)?r.filter(l=>l!==e):[...r,e];V(e),b||L(s),d==null||d(s)};return t.jsx("div",{className:[a.list,p?"":a.noMotion,q??""].filter(Boolean).join(" "),children:A.map((e,s)=>{const l=r.includes(s);return m==="radio"?t.jsx(B,{className:[a.radioRow,e.disabled?a.disabled:""].filter(Boolean).join(" "),name:R,label:e.label,checked:l,disabled:e.disabled,motion:p,onChange:()=>v(s)},s):t.jsxs("label",{className:[a.row,e.disabled?a.disabled:"",N===s?a.justToggled:""].filter(Boolean).join(" "),children:[t.jsx("input",{type:"checkbox",className:a.srOnlyInput,checked:l,disabled:e.disabled,onChange:()=>v(s)}),t.jsx("span",{className:[a.label,l?a.labelActive:""].filter(Boolean).join(" "),children:e.label}),e.value!==void 0&&t.jsx("span",{className:[a.value,l?a.valueActive:""].filter(Boolean).join(" "),children:e.value})]},s)})})}c.__docgenInfo={description:"",methods:[],displayName:"SelectList",props:{variant:{required:!1,tsType:{name:"union",raw:"'radio' | 'check'",elements:[{name:"literal",value:"'radio'"},{name:"literal",value:"'check'"}]},description:"",defaultValue:{value:"'check'",computed:!1}},items:{required:!0,tsType:{name:"Array",elements:[{name:"SelectListItem"}],raw:"SelectListItem[]"},description:""},name:{required:!1,tsType:{name:"string"},description:""},selected:{required:!1,tsType:{name:"Array",elements:[{name:"number"}],raw:"number[]"},description:""},defaultSelected:{required:!1,tsType:{name:"Array",elements:[{name:"number"}],raw:"number[]"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(selected: number[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"number"}],raw:"number[]"},name:"selected"}],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""},motion:{required:!1,tsType:{name:"boolean"},description:'펼침·체크·누름 애니메이션. `false`면 바로 바뀌어요. 앱 전체는 상위 요소에 `data-mds-motion="off"`로 끌 수 있어요.',defaultValue:{value:"true",computed:!1}}}};const W={title:"컴포넌트/Checkbox/SelectList",component:c,parameters:{layout:"padded",docs:{description:{component:'항목을 선택하는 인터랙티브 리스트예요. variant="radio"는 동그라미 인디케이터로 단일 선택, variant="check"는 체크마크 인디케이터로 항목별 선택을 토글하며 라벨 옆에 값(value)을 함께 보여줄 수 있어요.'}}},tags:["autodocs"],argTypes:{variant:{control:"radio",options:["radio","check"]}}},n={name:"Radio",args:{variant:"radio",name:"select-list-radio",items:[{label:"문구"},{label:"문구",disabled:!0}]}},i={name:"Check",args:{variant:"check",defaultSelected:[1],items:[{label:"문구",value:"000+"},{label:"문구",value:"000+"}]}},o={name:"Type",render:()=>t.jsxs("div",{style:{display:"flex",gap:"var(--spacing-12)"},children:[t.jsx(c,{variant:"radio",name:"select-list-type-radio",items:[{label:"문구"},{label:"문구",disabled:!0}]}),t.jsx(c,{variant:"check",defaultSelected:[1],items:[{label:"문구",value:"000+"},{label:"문구",value:"000+"}]})]})};var y,g,_;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Radio',
  args: {
    variant: 'radio',
    name: 'select-list-radio',
    items: [{
      label: '문구'
    }, {
      label: '문구',
      disabled: true
    }]
  }
}`,...(_=(g=n.parameters)==null?void 0:g.docs)==null?void 0:_.source}}};var h,j,T;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Check',
  args: {
    variant: 'check',
    defaultSelected: [1],
    items: [{
      label: '문구',
      value: '000+'
    }, {
      label: '문구',
      value: '000+'
    }]
  }
}`,...(T=(j=i.parameters)==null?void 0:j.docs)==null?void 0:T.source}}};var k,S,w;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Type',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-12)'
  }}>\r
      <SelectList variant="radio" name="select-list-type-radio" items={[{
      label: '문구'
    }, {
      label: '문구',
      disabled: true
    }]} />\r
      <SelectList variant="check" defaultSelected={[1]} items={[{
      label: '문구',
      value: '000+'
    }, {
      label: '문구',
      value: '000+'
    }]} />\r
    </div>
}`,...(w=(S=o.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};const X=["RadioVariant","CheckVariant","Types"];export{i as CheckVariant,n as RadioVariant,o as Types,X as __namedExportsOrder,W as default};
