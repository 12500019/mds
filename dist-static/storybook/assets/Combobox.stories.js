import{j as s}from"./jsx-runtime-BjG_zV1W.js";import{r as n}from"./index-BSnFy17d.js";const he="mds-combobox__wrapper",_e="mds-combobox__label",Ne="mds-combobox__required",Te="mds-combobox__field",Se="mds-combobox__trigger",ye="mds-combobox__value",Ie="mds-combobox__placeholder",Oe="mds-combobox__sm",Ee="mds-combobox__md",we="mds-combobox__lg",je="mds-combobox__error",Ae="mds-combobox__success",qe="mds-combobox__listbox",Ce="mds-combobox__popIn",De="mds-combobox__option",Re="mds-combobox__empty",ze="mds-combobox__helperText",Ue="mds-combobox__errorText",a={wrapper:he,label:_e,required:Ne,field:Te,trigger:Se,value:ye,placeholder:Ie,sm:Oe,md:Ee,lg:we,error:je,success:Ae,listbox:qe,popIn:Ce,option:De,empty:Re,helperText:ze,errorText:Ue};function p({label:u,required:q=!1,size:ce="md",status:i="default",helperText:S,errorText:y,options:o,placeholder:de="선택하세요",value:C,defaultValue:pe,onChange:I,disabled:D=!1,id:ue,className:me}){const be=n.useId(),t=ue??be,R=`${t}-listbox`,z=`${t}-help`,U=`${t}-error`,V=C!==void 0,[fe,xe]=n.useState(pe),m=V?C:fe,[c,d]=n.useState(!1),[b,f]=n.useState(0),O=n.useRef(null),k=n.useRef(null),E=n.useMemo(()=>o.find(e=>e.value===m),[o,m]);n.useEffect(()=>{if(!c)return;const e=r=>{O.current&&!O.current.contains(r.target)&&d(!1)};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[c]);function P(e){var r;V||xe(e),I==null||I(e),d(!1),(r=k.current)==null||r.focus()}function w(e,r){const j=o.length;for(let A=1;A<=j;A++){const M=(e+r*A+j)%j;if(!o[M].disabled)return M}return e}function $(){if(D||o.length===0)return;const e=o.findIndex(r=>r.value===m);f(e>=0?e:w(-1,1)),d(!0)}function ge(e){if(!c){["Enter"," ","ArrowDown","ArrowUp"].includes(e.key)&&(e.preventDefault(),$());return}switch(e.key){case"ArrowDown":e.preventDefault(),f(r=>w(r,1));break;case"ArrowUp":e.preventDefault(),f(r=>w(r,-1));break;case"Enter":case" ":e.preventDefault(),o[b]&&!o[b].disabled&&P(o[b].value);break;case"Escape":e.preventDefault(),d(!1);break;case"Tab":d(!1);break}}const ve=[i==="error"&&y?U:"",S&&i!=="error"?z:""].filter(Boolean).join(" ")||void 0;return s.jsxs("div",{className:[a.wrapper,a[ce],i!=="default"?a[i]:"",me].filter(Boolean).join(" "),children:[u&&s.jsxs("label",{className:a.label,id:`${t}-label`,htmlFor:t,children:[u,q&&s.jsx("span",{className:a.required,children:"*"})]}),s.jsxs("div",{className:a.field,ref:O,children:[s.jsx("button",{type:"button",id:t,ref:k,className:a.trigger,disabled:D,role:"combobox","aria-haspopup":"listbox","aria-expanded":c,"aria-controls":R,"aria-labelledby":u?`${t}-label`:void 0,"aria-describedby":ve,"aria-invalid":i==="error"||void 0,"aria-required":q||void 0,onClick:()=>c?d(!1):$(),onKeyDown:ge,children:s.jsx("span",{className:[a.value,E?"":a.placeholder].filter(Boolean).join(" "),children:E?E.label:de})}),c&&s.jsxs("div",{id:R,role:"listbox",className:a.listbox,"aria-labelledby":u?`${t}-label`:void 0,children:[o.length===0&&s.jsx("div",{className:a.empty,children:"항목이 없습니다"}),o.map((e,r)=>s.jsx("div",{role:"option","aria-selected":e.value===m,"aria-disabled":e.disabled||void 0,"data-active":r===b,className:a.option,onMouseEnter:()=>f(r),onClick:()=>!e.disabled&&P(e.value),children:e.label},e.value))]})]}),i==="error"&&y&&s.jsx("span",{id:U,className:a.errorText,role:"alert",children:y}),S&&i!=="error"&&s.jsx("span",{id:z,className:a.helperText,children:S})]})}p.__docgenInfo={description:"",methods:[],displayName:"Combobox",props:{label:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},status:{required:!1,tsType:{name:"union",raw:"'default' | 'error' | 'success'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'error'"},{name:"literal",value:"'success'"}]},description:"",defaultValue:{value:"'default'",computed:!1}},helperText:{required:!1,tsType:{name:"string"},description:""},errorText:{required:!1,tsType:{name:"string"},description:""},options:{required:!0,tsType:{name:"Array",elements:[{name:"ComboboxOption"}],raw:"ComboboxOption[]"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'선택하세요'",computed:!1}},value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},id:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const l=[{value:"life",label:"생명보험"},{value:"car",label:"자동차보험"},{value:"fire",label:"화재보험"},{value:"health",label:"건강보험"},{value:"travel",label:"여행자보험"},{value:"pet",label:"펫보험",disabled:!0}],Pe={title:"컴포넌트/Combobox",component:p,parameters:{layout:"centered",docs:{description:{component:'native <select>/<option> 없이 div로 완전히 커스텀 구현한 드롭다운 선택 컴포넌트예요. role="combobox"/"listbox" 패턴으로 키보드(방향키·Enter·Esc) 탐색을 지원하며, Select와 동일한 size·status 체계를 공유해요.'}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},status:{control:"select",options:["default","error","success"]},disabled:{control:"boolean"}}},x={args:{label:"보험 종류",placeholder:"선택해주세요",options:l}},g={args:{label:"보험 종류",helperText:"가입하실 보험 종류를 선택해주세요.",options:l,placeholder:"선택해주세요"}},v={args:{label:"보험 종류",status:"error",errorText:"보험 종류를 선택해주세요.",options:l,placeholder:"선택해주세요"}},h={args:{label:"보험 종류",status:"success",helperText:"선택되었습니다.",options:l,defaultValue:"car"}},_={args:{label:"보험 종류",disabled:!0,options:l,placeholder:"선택 불가"}},N={name:"비활성 옵션",args:{label:"보험 종류",helperText:"펫보험은 현재 선택할 수 없습니다.",options:l,placeholder:"선택해주세요"}},T={name:"All Sizes",render:()=>s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)",width:280},children:[s.jsx(p,{size:"sm",label:"Small",placeholder:"선택해주세요",options:l}),s.jsx(p,{size:"md",label:"Medium",placeholder:"선택해주세요",options:l}),s.jsx(p,{size:"lg",label:"Large",placeholder:"선택해주세요",options:l})]})};var B,L,H;x.parameters={...x.parameters,docs:{...(B=x.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    placeholder: '선택해주세요',
    options: INSURANCE_OPTIONS
  }
}`,...(H=(L=x.parameters)==null?void 0:L.docs)==null?void 0:H.source}}};var K,W,F;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    helperText: '가입하실 보험 종류를 선택해주세요.',
    options: INSURANCE_OPTIONS,
    placeholder: '선택해주세요'
  }
}`,...(F=(W=g.parameters)==null?void 0:W.docs)==null?void 0:F.source}}};var G,J,Q;v.parameters={...v.parameters,docs:{...(G=v.parameters)==null?void 0:G.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    status: 'error',
    errorText: '보험 종류를 선택해주세요.',
    options: INSURANCE_OPTIONS,
    placeholder: '선택해주세요'
  }
}`,...(Q=(J=v.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var X,Y,Z;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    status: 'success',
    helperText: '선택되었습니다.',
    options: INSURANCE_OPTIONS,
    defaultValue: 'car'
  }
}`,...(Z=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,re,se;_.parameters={..._.parameters,docs:{...(ee=_.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    label: '보험 종류',
    disabled: true,
    options: INSURANCE_OPTIONS,
    placeholder: '선택 불가'
  }
}`,...(se=(re=_.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var ae,oe,le;N.parameters={...N.parameters,docs:{...(ae=N.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  name: '비활성 옵션',
  args: {
    label: '보험 종류',
    helperText: '펫보험은 현재 선택할 수 없습니다.',
    options: INSURANCE_OPTIONS,
    placeholder: '선택해주세요'
  }
}`,...(le=(oe=N.parameters)==null?void 0:oe.docs)==null?void 0:le.source}}};var te,ne,ie;T.parameters={...T.parameters,docs:{...(te=T.parameters)==null?void 0:te.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)',
    width: 280
  }}>\r
      <Combobox size="sm" label="Small" placeholder="선택해주세요" options={INSURANCE_OPTIONS} />\r
      <Combobox size="md" label="Medium" placeholder="선택해주세요" options={INSURANCE_OPTIONS} />\r
      <Combobox size="lg" label="Large" placeholder="선택해주세요" options={INSURANCE_OPTIONS} />\r
    </div>
}`,...(ie=(ne=T.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};const $e=["Default","WithHelperText","Error","Success","Disabled","DisabledOption","AllSizes"];export{T as AllSizes,x as Default,_ as Disabled,N as DisabledOption,v as Error,h as Success,g as WithHelperText,$e as __namedExportsOrder,Pe as default};
