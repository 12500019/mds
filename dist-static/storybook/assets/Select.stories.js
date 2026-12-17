import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as F}from"./index-BSnFy17d.js";const k="mds-select__wrapper",G="mds-select__label",J="mds-select__required",K="mds-select__selectWrapper",Q="mds-select__select",X="mds-select__sm",Y="mds-select__md",Z="mds-select__lg",ee="mds-select__error",re="mds-select__success",se="mds-select__helperText",le="mds-select__errorText",r={wrapper:k,label:G,required:J,selectWrapper:K,select:Q,sm:X,md:Y,lg:Z,error:ee,success:re,helperText:se,errorText:le};function a({label:b,required:S=!1,size:W="md",status:l="default",helperText:u,errorText:h,options:V,placeholder:f,id:B,className:H,...L}){const M=F.useId(),t=B??M,g=`${t}-help`,_=`${t}-error`,$=[l==="error"&&h?_:"",u&&l!=="error"?g:""].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:[r.wrapper,r[W],l!=="default"?r[l]:"",H].filter(Boolean).join(" "),children:[b&&e.jsxs("label",{className:r.label,htmlFor:t,children:[b,S&&e.jsx("span",{className:r.required,children:"*"})]}),e.jsx("div",{className:r.selectWrapper,children:e.jsxs("select",{id:t,className:r.select,"aria-describedby":$,"aria-invalid":l==="error"||void 0,"aria-required":S||void 0,...L,children:[f&&e.jsx("option",{value:"",disabled:!0,children:f}),V.map(o=>e.jsx("option",{value:o.value,disabled:o.disabled,children:o.label},o.value))]})}),l==="error"&&h&&e.jsx("span",{id:_,className:r.errorText,role:"alert",children:h}),u&&l!=="error"&&e.jsx("span",{id:g,className:r.helperText,children:u})]})}a.__docgenInfo={description:"",methods:[],displayName:"Select",props:{label:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},status:{required:!1,tsType:{name:"union",raw:"'default' | 'error' | 'success'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'error'"},{name:"literal",value:"'success'"}]},description:"",defaultValue:{value:"'default'",computed:!1}},helperText:{required:!1,tsType:{name:"string"},description:""},errorText:{required:!1,tsType:{name:"string"},description:""},options:{required:!0,tsType:{name:"Array",elements:[{name:"SelectOption"}],raw:"SelectOption[]"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""}},composes:["Omit"]};const s=[{value:"life",label:"생명보험"},{value:"car",label:"자동차보험"},{value:"fire",label:"화재보험"},{value:"health",label:"건강보험"},{value:"travel",label:"여행자보험"}],oe={title:"컴포넌트/Select",component:a,parameters:{layout:"centered",docs:{description:{component:"옵션 목록에서 하나를 선택하는 셀렉트 컴포넌트예요. Input과 동일한 size, status 체계를 공유해요."}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},status:{control:"select",options:["default","error","success"]},disabled:{control:"boolean"}}},c={args:{label:"보험 종류",placeholder:"선택해주세요",options:s}},n={args:{label:"보험 종류",helperText:"가입하실 보험 종류를 선택해주세요.",options:s,placeholder:"선택해주세요"}},i={args:{label:"보험 종류",status:"error",errorText:"보험 종류를 선택해주세요.",options:s,placeholder:"선택해주세요"}},d={args:{label:"보험 종류",status:"success",helperText:"선택되었습니다.",options:s,defaultValue:"car"}},p={args:{label:"보험 종류",disabled:!0,options:s,placeholder:"선택 불가"}},m={name:"All Sizes",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)",width:280},children:[e.jsx(a,{size:"sm",label:"Small",placeholder:"선택해주세요",options:s}),e.jsx(a,{size:"md",label:"Medium",placeholder:"선택해주세요",options:s}),e.jsx(a,{size:"lg",label:"Large",placeholder:"선택해주세요",options:s})]})};var x,N,T;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    placeholder: '선택해주세요',
    options: INSURANCE_OPTIONS
  }
}`,...(T=(N=c.parameters)==null?void 0:N.docs)==null?void 0:T.source}}};var v,I,O;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    helperText: '가입하실 보험 종류를 선택해주세요.',
    options: INSURANCE_OPTIONS,
    placeholder: '선택해주세요'
  }
}`,...(O=(I=n.parameters)==null?void 0:I.docs)==null?void 0:O.source}}};var y,j,A;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    status: 'error',
    errorText: '보험 종류를 선택해주세요.',
    options: INSURANCE_OPTIONS,
    placeholder: '선택해주세요'
  }
}`,...(A=(j=i.parameters)==null?void 0:j.docs)==null?void 0:A.source}}};var E,q,z;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    status: 'success',
    helperText: '선택되었습니다.',
    options: INSURANCE_OPTIONS,
    defaultValue: 'car'
  }
}`,...(z=(q=d.parameters)==null?void 0:q.docs)==null?void 0:z.source}}};var R,w,C;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    disabled: true,
    options: INSURANCE_OPTIONS,
    placeholder: '선택 불가'
  }
}`,...(C=(w=p.parameters)==null?void 0:w.docs)==null?void 0:C.source}}};var P,U,D;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)',
    width: 280
  }}>\r
      <Select size="sm" label="Small" placeholder="선택해주세요" options={INSURANCE_OPTIONS} />\r
      <Select size="md" label="Medium" placeholder="선택해주세요" options={INSURANCE_OPTIONS} />\r
      <Select size="lg" label="Large" placeholder="선택해주세요" options={INSURANCE_OPTIONS} />\r
    </div>
}`,...(D=(U=m.parameters)==null?void 0:U.docs)==null?void 0:D.source}}};const ce=["Default","WithHelperText","Error","Success","Disabled","AllSizes"];export{m as AllSizes,c as Default,p as Disabled,i as Error,d as Success,n as WithHelperText,ce as __namedExportsOrder,oe as default};
