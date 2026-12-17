import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as L}from"./index-BSnFy17d.js";import{t as ae,F as le}from"./FieldCount.js";import{t as oe}from"./nodeControls.js";import"./Button.js";import"./Spinner.js";import"./index-Bo0G6jxk.js";const se="mds-textarea__wrapper",ne="mds-textarea__titleRow",ie="mds-textarea__label",ce="mds-textarea__titleAction",de="mds-textarea__textarea",pe="mds-textarea__error",me="mds-textarea__helperText",ue="mds-textarea__errorText",a={wrapper:se,titleRow:ne,label:ie,titleAction:ce,textarea:de,error:pe,helperText:me,errorText:ue};function o({label:r,titleAction:t,status:l="default",helperText:i,errorText:c,showCount:y=!1,id:M,className:Q,rows:X=4,maxLength:v,value:d,defaultValue:S,onChange:g,...A}){const Y=L.useId(),s=M??Y,j=`${s}-help`,T=`${s}-error`,w=`${s}-count`,[Z,ee]=L.useState(String(S??"").length),te=d!==void 0?String(d).length:Z,re=[l==="error"&&c?T:"",i&&l!=="error"?j:"",y?w:""].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:[a.wrapper,l!=="default"?a[l]:"",Q??""].filter(Boolean).join(" "),children:[(r||t)&&e.jsxs("div",{className:a.titleRow,children:[r&&e.jsx("label",{className:a.label,htmlFor:s,children:r}),t&&e.jsx("div",{className:a.titleAction,children:t})]}),e.jsx("textarea",{id:s,className:a.textarea,rows:X,"aria-describedby":re,"aria-invalid":l==="error"||void 0,autoComplete:"off",maxLength:v,value:d,defaultValue:S,onChange:_=>{d===void 0&&ee(_.target.value.length),g==null||g(_)},...A}),(c||i||y)&&e.jsxs("div",{className:ae.footer,children:[l==="error"&&c&&e.jsx("span",{id:T,className:a.errorText,role:"alert",children:c}),i&&l!=="error"&&e.jsx("span",{id:j,className:a.helperText,children:i}),y&&e.jsx(le,{id:w,length:te,maxLength:v,disabled:A.disabled})]})]})}o.__docgenInfo={description:"",methods:[],displayName:"Textarea",props:{label:{required:!1,tsType:{name:"string"},description:""},titleAction:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"라벨 오른쪽에 놓는 선택적 액션 버튼."},status:{required:!1,tsType:{name:"union",raw:"'default' | 'error'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'error'"}]},description:"",defaultValue:{value:"'default'",computed:!1}},helperText:{required:!1,tsType:{name:"string"},description:""},errorText:{required:!1,tsType:{name:"string"},description:""},showCount:{required:!1,tsType:{name:"boolean"},description:'오른쪽 아래에 글자 수를 표시해요. `maxLength`를 함께 주면 "12 / 200"처럼 최대 글자 수도 보여요.',defaultValue:{value:"false",computed:!1}},rows:{defaultValue:{value:"4",computed:!1},required:!1}},composes:["Omit"]};const n=e.jsx("span",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:"var(--color-primary-600)"},children:"버튼명"}),Se={title:"컴포넌트/Textarea",component:o,parameters:{layout:"centered",docs:{description:{component:"여러 줄 텍스트를 입력하는 필드예요. 제목+선택적 액션 버튼 헤더, 포커스 시 두꺼운 다크 보더는 Textfield와 동일한 시각 언어를 공유해요."}}},tags:["autodocs"],argTypes:{status:{control:"select",options:["default","error"]},disabled:{control:"boolean"},rows:{control:"number"},titleAction:oe,showCount:{control:"boolean"},maxLength:{control:"number"}}},p={args:{label:"제목",placeholder:"문구",titleAction:"텍스트 버튼"}},m={name:"Error",args:{label:"제목",placeholder:"문구",titleAction:"텍스트 버튼",status:"error",errorText:"문구"}},u={args:{label:"제목",placeholder:"문구",titleAction:"텍스트 버튼",disabled:!0}},x={name:"글자 수 표시",args:{label:"문의 내용",placeholder:"궁금한 점을 적어 주세요",helperText:"개인정보는 적지 마세요.",showCount:!0,maxLength:200,defaultValue:"자동차보험 갱신 일정이 궁금해요."}},f={name:"글자 수 표시 (최대 도달)",args:{label:"한 줄 소개",showCount:!0,maxLength:20,defaultValue:"안전 운전을 최우선으로 생각해요"}},h={name:"커스텀 스크롤",args:{label:"제목",titleAction:"텍스트 버튼",rows:4,defaultValue:Array.from({length:20},(r,t)=>`${t+1}번째 줄 — 스크롤 확인용 긴 텍스트입니다.`).join(`
`)}},b={name:"All States",render:()=>{const r={display:"flex",flexDirection:"column",gap:"var(--spacing-2)",width:220},t={fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtlest)"};return e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-4)"},children:[e.jsx("style",{children:".ta-focus-demo textarea { border-color: var(--color-common-text-default) !important; border-width: 2px !important; padding: calc(var(--spacing-3) - 0.5px) calc(var(--spacing-3-5) - 0.5px) !important; /* spacing-exempt: 굵어진 포커스 테두리만큼 빼기 (컴포넌트 CSS와 동일) */ }"}),e.jsxs("div",{style:r,children:[e.jsx("span",{style:t,children:"Default"}),e.jsx(o,{label:"제목",titleAction:n,placeholder:"문구"})]}),e.jsxs("div",{style:r,children:[e.jsx("span",{style:t,children:"Focused"}),e.jsx(o,{className:"ta-focus-demo",label:"제목",titleAction:n,defaultValue:"문구"})]}),e.jsxs("div",{style:r,children:[e.jsx("span",{style:t,children:"Filled"}),e.jsx(o,{label:"제목",titleAction:n,defaultValue:"문구"})]}),e.jsxs("div",{style:r,children:[e.jsx("span",{style:t,children:"Inactive"}),e.jsx(o,{label:"제목",titleAction:n,placeholder:"문구",disabled:!0})]}),e.jsxs("div",{style:r,children:[e.jsx("span",{style:{...t,color:"var(--color-primary-600)"},children:"Error"}),e.jsx(o,{label:"제목",titleAction:n,defaultValue:"문구",status:"error",errorText:"문구"})]})]})}};var C,V,N;p.parameters={...p.parameters,docs:{...(C=p.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    label: '제목',
    placeholder: '문구',
    titleAction: '텍스트 버튼'
  }
}`,...(N=(V=p.parameters)==null?void 0:V.docs)==null?void 0:N.source}}};var R,E,I;m.parameters={...m.parameters,docs:{...(R=m.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    label: '제목',
    placeholder: '문구',
    titleAction: '텍스트 버튼',
    status: 'error',
    errorText: '문구'
  }
}`,...(I=(E=m.parameters)==null?void 0:E.docs)==null?void 0:I.source}}};var D,q,F;u.parameters={...u.parameters,docs:{...(D=u.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    label: '제목',
    placeholder: '문구',
    titleAction: '텍스트 버튼',
    disabled: true
  }
}`,...(F=(q=u.parameters)==null?void 0:q.docs)==null?void 0:F.source}}};var W,$,z;x.parameters={...x.parameters,docs:{...(W=x.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: '글자 수 표시',
  args: {
    label: '문의 내용',
    placeholder: '궁금한 점을 적어 주세요',
    helperText: '개인정보는 적지 마세요.',
    showCount: true,
    maxLength: 200,
    defaultValue: '자동차보험 갱신 일정이 궁금해요.'
  }
}`,...(z=($=x.parameters)==null?void 0:$.docs)==null?void 0:z.source}}};var B,O,P;f.parameters={...f.parameters,docs:{...(B=f.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: '글자 수 표시 (최대 도달)',
  args: {
    label: '한 줄 소개',
    showCount: true,
    maxLength: 20,
    defaultValue: '안전 운전을 최우선으로 생각해요'
  }
}`,...(P=(O=f.parameters)==null?void 0:O.docs)==null?void 0:P.source}}};var U,k,G;h.parameters={...h.parameters,docs:{...(U=h.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: '커스텀 스크롤',
  args: {
    label: '제목',
    titleAction: '텍스트 버튼',
    rows: 4,
    defaultValue: Array.from({
      length: 20
    }, (_, i) => \`\${i + 1}번째 줄 — 스크롤 확인용 긴 텍스트입니다.\`).join('\\n')
  }
}`,...(G=(k=h.parameters)==null?void 0:k.docs)==null?void 0:G.source}}};var H,J,K;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'All States',
  render: () => {
    const colStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-2)',
      width: 220
    };
    const labelStyle: React.CSSProperties = {
      fontSize: 13,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-subtlest)'
    };
    return <div style={{
      display: 'flex',
      gap: 'var(--spacing-4)'
    }}>\r
        {/* 포커스 상태를 정적으로 보여주기 위한 데모 전용 스타일 (실제 :focus는 한 번에 하나만 걸림) */}\r
        <style>{\`.ta-focus-demo textarea { border-color: var(--color-common-text-default) !important; border-width: 2px !important; padding: calc(var(--spacing-3) - 0.5px) calc(var(--spacing-3-5) - 0.5px) !important; /* spacing-exempt: 굵어진 포커스 테두리만큼 빼기 (컴포넌트 CSS와 동일) */ }\`}</style>\r
\r
        <div style={colStyle}>\r
          <span style={labelStyle}>Default</span>\r
          <Textarea label="제목" titleAction={titleActionLabel} placeholder="문구" />\r
        </div>\r
        <div style={colStyle}>\r
          <span style={labelStyle}>Focused</span>\r
          <Textarea className="ta-focus-demo" label="제목" titleAction={titleActionLabel} defaultValue="문구" />\r
        </div>\r
        <div style={colStyle}>\r
          <span style={labelStyle}>Filled</span>\r
          <Textarea label="제목" titleAction={titleActionLabel} defaultValue="문구" />\r
        </div>\r
        <div style={colStyle}>\r
          <span style={labelStyle}>Inactive</span>\r
          <Textarea label="제목" titleAction={titleActionLabel} placeholder="문구" disabled />\r
        </div>\r
        <div style={colStyle}>\r
          <span style={{
          ...labelStyle,
          color: 'var(--color-primary-600)'
        }}>Error</span>\r
          <Textarea label="제목" titleAction={titleActionLabel} defaultValue="문구" status="error" errorText="문구" />\r
        </div>\r
      </div>;
  }
}`,...(K=(J=b.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};const Ae=["Default","ErrorState","Disabled","WithCount","WithCountAtLimit","ScrollableContent","AllStates"];export{b as AllStates,p as Default,u as Disabled,m as ErrorState,h as ScrollableContent,x as WithCount,f as WithCountAtLimit,Ae as __namedExportsOrder,Se as default};
