import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as g,R as Ye}from"./index-BSnFy17d.js";import{f as le,a as Ue,b as Ge,c as He,d as Je}from"./amount.js";import{t as U,F as Qe}from"./FieldCount.js";import{f as Xe,i as Ze,t as Ke}from"./nodeControls.js";import"./Button.js";import"./Spinner.js";import"./index-Bo0G6jxk.js";const et="mds-textfield__wrapper",tt="mds-textfield__titleRow",lt="mds-textfield__label",rt="mds-textfield__titleAction",at="mds-textfield__field",st="mds-textfield__error",ot="mds-textfield__sm",nt="mds-textfield__md",it="mds-textfield__lg",dt="mds-textfield__input",ct="mds-textfield__divider",pt="mds-textfield__segmentIcon",mt="mds-textfield__icon",ut="mds-textfield__action",ft="mds-textfield__suffix",xt="mds-textfield__helperText",ht="mds-textfield__errorText",gt="mds-textfield__listbox",bt="mds-textfield__option",r={wrapper:et,titleRow:tt,label:lt,titleAction:rt,field:at,error:st,sm:ot,md:nt,lg:it,input:dt,divider:ct,segmentIcon:pt,icon:mt,action:ut,suffix:ft,helperText:xt,errorText:ht,listbox:gt,option:bt};function l({label:a,titleAction:s,size:b="md",status:o="default",helperText:p,errorText:m,icon:F,action:q,suffix:E,options:c,segments:u,format:De,align:Fe,maxLength:O,showCount:qe=!1,onValueChange:W,onSelectOption:z,id:Ee,className:Oe,disabled:S,defaultValue:G,value:k,onFocus:M,onBlur:We,onKeyDown:P,...H}){const ze=g.useId(),x=Ee??ze,J=`${x}-help`,Q=`${x}-error`,X=`${x}-listbox`,Z=`${x}-count`,d=De==="amount",j=Je(O),B=k!==void 0,[ke,Me]=g.useState(()=>d?le(G,j):G??""),h=d&&B?le(k,j):String(B?k:ke),$=qe&&!u,Pe=d?Ue(h):h.length,[v,y]=g.useState(!1),[K,w]=g.useState(0),Y=g.useRef(null),f=(c??[]).filter(t=>h?t.label.toLowerCase().includes(h.toLowerCase()):!0);g.useEffect(()=>{if(!v)return;const t=i=>{Y.current&&!Y.current.contains(i.target)&&y(!1)};return document.addEventListener("mousedown",t),()=>document.removeEventListener("mousedown",t)},[v]);function ee(t){B||Me(t),W==null||W(t)}function te(t){ee(t.label),z==null||z(t),y(!1)}const Be=[o==="error"&&m?Q:"",p&&o!=="error"?J:"",$?Z:""].filter(Boolean).join(" ")||void 0;return e.jsxs("div",{className:[r.wrapper,r[b],o!=="default"?r[o]:"",Oe??""].filter(Boolean).join(" "),children:[(a||s)&&e.jsxs("div",{className:r.titleRow,children:[a&&e.jsx("label",{className:r.label,htmlFor:u?void 0:x,children:a}),s&&e.jsx("div",{className:r.titleAction,children:s})]}),e.jsxs("div",{className:r.field,"data-disabled":S||void 0,ref:Y,children:[u?u.map((t,i)=>e.jsxs(Ye.Fragment,{children:[e.jsx("input",{className:r.input,placeholder:t.placeholder,defaultValue:t.defaultValue,disabled:S,autoComplete:"off","aria-invalid":o==="error"||void 0}),t.icon&&e.jsx("span",{className:r.segmentIcon,children:t.icon}),i<u.length-1&&e.jsx("span",{className:r.divider,"aria-hidden":"true",children:"-"})]},i)):e.jsx("input",{id:x,className:[r.input,U[Fe??(d?"right":"left")],d?U.tabular:""].filter(Boolean).join(" "),inputMode:d?"numeric":void 0,maxLength:d?void 0:O,disabled:S,autoComplete:H.type==="password"?"new-password":"off",value:h,role:c?"combobox":void 0,"aria-expanded":c?v:void 0,"aria-controls":c?X:void 0,"aria-autocomplete":c?"list":void 0,"aria-describedby":Be,"aria-invalid":o==="error"||void 0,onChange:t=>{d&&He(t.target,j),ee(t.target.value),c&&y(!0),w(0)},onFocus:t=>{c&&c.length>0&&y(!0),M==null||M(t)},onBlur:We,onKeyDown:t=>{d&&Ge(t,j),v&&f.length>0&&(t.key==="ArrowDown"?(t.preventDefault(),w(i=>(i+1)%f.length)):t.key==="ArrowUp"?(t.preventDefault(),w(i=>(i-1+f.length)%f.length)):t.key==="Enter"?(t.preventDefault(),te(f[K])):t.key==="Escape"&&y(!1)),P==null||P(t)},...H}),!u&&(F||q||E)&&e.jsxs(e.Fragment,{children:[F&&e.jsx("span",{className:r.icon,children:F}),q&&e.jsx("span",{className:r.action,children:q}),E&&e.jsx("span",{className:r.suffix,children:E})]}),!u&&v&&f.length>0&&e.jsx("div",{id:X,role:"listbox",className:r.listbox,children:f.map((t,i)=>e.jsx("div",{role:"option","aria-selected":t.label===h,"data-active":i===K,className:r.option,onMouseEnter:()=>w(i),onMouseDown:$e=>$e.preventDefault(),onClick:()=>te(t),children:t.label},t.value))})]}),(o==="error"&&m||p&&o!=="error"||$)&&e.jsxs("div",{className:U.footer,children:[o==="error"&&m&&e.jsx("span",{id:Q,className:r.errorText,role:"alert",children:m}),p&&o!=="error"&&e.jsx("span",{id:J,className:r.helperText,children:p}),$&&e.jsx(Qe,{id:Z,length:Pe,maxLength:O,disabled:S})]})]})}l.__docgenInfo={description:"",methods:[],displayName:"Textfield",props:{label:{required:!1,tsType:{name:"string"},description:""},titleAction:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"라벨 오른쪽에 놓는 선택적 액션 버튼(예: 단위 변경, 지우기)."},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},status:{required:!1,tsType:{name:"union",raw:"'default' | 'error'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'error'"}]},description:"",defaultValue:{value:"'default'",computed:!1}},helperText:{required:!1,tsType:{name:"string"},description:""},errorText:{required:!1,tsType:{name:"string"},description:""},icon:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"필드 안, suffix/action 앞에 놓는 작은 아이콘."},action:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"필드 안 오른쪽에 놓는 pill 버튼(단위 선택 등). suffix와 동시에 쓰지 않아요."},suffix:{required:!1,tsType:{name:"string"},description:'필드 안 오른쪽에 놓는 굵은 단위 텍스트(예: "원"). action과 동시에 쓰지 않아요.'},options:{required:!1,tsType:{name:"Array",elements:[{name:"TextfieldOption"}],raw:"TextfieldOption[]"},description:"입력에 따라 아래 뜨는 자동완성 제안 목록. segments와 동시에 쓰지 않아요."},segments:{required:!1,tsType:{name:"Array",elements:[{name:"TextfieldSegment"}],raw:"TextfieldSegment[]"},description:`하나의 필드 안을 "-"로 구분된 여러 입력칸으로 나눠요(전화번호, 코드 입력 등).\r
지정하면 value/onValueChange/options는 무시돼요.`},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},onSelectOption:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: TextfieldOption) => void",signature:{arguments:[{type:{name:"TextfieldOption"},name:"option"}],return:{name:"void"}}},description:""},autoComplete:{required:!1,tsType:{name:"string"},description:'브라우저 자동완성. 기본값은 입력 필드에 직접 꺼 두는 값이에요:\r\n일반 칸은 `off`, `type="password"`는 `new-password`(Chrome이 비밀번호 칸의 `off`를 무시하고 저장된 비밀번호를 채우는 걸 막음).\r\n다시 켜려면 `autoComplete="email"`처럼 값을 주면 돼요.'},format:{required:!1,tsType:{name:"literal",value:"'amount'"},description:"`amount`면 금액 입력칸이 돼요. 숫자만 받고 세 자리마다 콤마를 자동으로 넣어요(최대 15자리).\r\n`onValueChange`로 받는 값은 콤마가 들어간 값이에요. 숫자가 필요하면 `parseAmount()`를 쓰세요.\r\nsegments와 함께 쓰면 무시돼요."},align:{required:!1,tsType:{name:"union",raw:"'left' | 'right'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'right'"}]},description:'입력 글자(와 placeholder) 정렬. 기본값은 `format="amount"`면 `right`, 그 밖에는 `left`예요.'},maxLength:{required:!1,tsType:{name:"number"},description:'최대 글자 수. 이보다 길게 입력되지 않아요.\r\n`format="amount"`에서는 콤마를 뺀 **숫자 자릿수**예요(최대 15). `maxLength={8}`이면 99,999,999까지.\r\nsegments와 함께 쓰면 무시돼요(칸마다 `<input>`이 따로라서).'},showCount:{required:!1,tsType:{name:"boolean"},description:'입력칸 오른쪽 아래에 글자 수를 표시해요. `maxLength`를 함께 주면 "12 / 20"처럼 최대 글자 수도 보여요. segments에서는 무시돼요.',defaultValue:{value:"false",computed:!1}}},composes:["Omit"]};const vt=[{value:"seoul",label:"서울"},{value:"busan",label:"부산"},{value:"incheon",label:"인천"}],Ct={title:"컴포넌트/Textfield",component:l,parameters:{layout:"centered",docs:{description:{component:"제목+선택적 액션 버튼 헤더, 아이콘/pill 액션/단위 접미사 슬롯, 자동완성 제안 목록을 지원하는 텍스트 입력 필드예요. 포커스 시 브랜드색이 아닌 두꺼운 다크 보더로 강조해요."}}},tags:["autodocs"],argTypes:{maxLength:{control:"number"},showCount:{control:"boolean"},format:{control:"select",options:[void 0,"amount"]},align:{control:"inline-radio",options:["left","right"]},size:{control:"select",options:["sm","md","lg"]},status:{control:"select",options:["default","error"]},disabled:{control:"boolean"},titleAction:Ke,icon:Ze,action:Xe}},T={args:{label:"제목",placeholder:"문구",titleAction:"텍스트 버튼"}},A={name:"단위 접미사",args:{label:"제목",placeholder:"문구",suffix:"원"}},_={name:"글자 수 제한",parameters:{docs:{description:{story:"`maxLength`로 최대 글자 수를 정하고 `showCount`로 글자 수를 보여줘요. 금액 칸에서는 콤마를 뺀 숫자 자릿수예요."}}},args:{label:"차량 별칭",maxLength:10,showCount:!0,placeholder:"예: 출퇴근용"}},N={name:"금액 입력",parameters:{docs:{description:{story:'`format="amount"`를 주면 숫자만 입력되고 세 자리마다 콤마가 자동으로 들어가요. 숫자 값은 `parseAmount()`로 꺼내요.'}}},args:{label:"청구 금액(원)",placeholder:"0",format:"amount",defaultValue:"1000000",suffix:"원"}},C={name:"자동완성",args:{label:"도시",placeholder:"도시를 입력하세요",options:vt,defaultValue:"서울"}},V={name:"Error",args:{label:"제목",placeholder:"문구",status:"error",errorText:"문구",suffix:"원"}},I={args:{label:"제목",placeholder:"문구",disabled:!0,suffix:"원"}},n=e.jsx("span",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:"var(--color-primary-600)"},children:"버튼명"}),L={name:"세그먼트 입력",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-5)",width:700},children:[e.jsx(l,{label:"제목",titleAction:n,segments:[{placeholder:"문구",icon:e.jsx("span",{})},{placeholder:"문구",icon:e.jsx("span",{})}]}),e.jsx(l,{label:"제목",titleAction:n,segments:[{placeholder:"문구"},{placeholder:"문구"},{placeholder:"문구"},{placeholder:"문구"}]})]})},R={name:"세그먼트 입력 — All States",render:()=>{const a={display:"grid",gridTemplateColumns:"90px 1fr 1fr",gap:"var(--spacing-5)",alignItems:"start"},s={fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtlest)",paddingTop:"var(--spacing-3-5)"},b=[{placeholder:"문구",icon:e.jsx("span",{})},{placeholder:"문구",icon:e.jsx("span",{})}],o=[{placeholder:"문구"},{placeholder:"문구"},{placeholder:"문구"},{placeholder:"문구"}],p=[{placeholder:"문구",defaultValue:"문구",icon:e.jsx("span",{})},{placeholder:"문구",defaultValue:"문구",icon:e.jsx("span",{})}],m=[{placeholder:"문구",defaultValue:"문구"},{placeholder:"문구",defaultValue:"문구"},{placeholder:"문구",defaultValue:"문구"},{placeholder:"문구",defaultValue:"문구"}];return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-6)",width:780},children:[e.jsx("style",{children:".tf-focus-demo div:has(> input) { border-color: var(--color-common-text-default) !important; border-width: 2px !important; }"}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Default"}),e.jsx(l,{label:"제목",titleAction:n,segments:b}),e.jsx(l,{label:"제목",titleAction:n,segments:o})]}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Focused"}),e.jsx(l,{className:"tf-focus-demo",label:"제목",titleAction:n,segments:p}),e.jsx(l,{className:"tf-focus-demo",label:"제목",titleAction:n,segments:m})]}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Filled"}),e.jsx(l,{label:"제목",titleAction:n,segments:p}),e.jsx(l,{label:"제목",titleAction:n,segments:m})]}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Inactive"}),e.jsx(l,{label:"제목",titleAction:n,segments:b,disabled:!0}),e.jsx(l,{label:"제목",titleAction:n,segments:o,disabled:!0})]}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Error"}),e.jsx(l,{label:"제목",titleAction:n,segments:b,status:"error",errorText:"문구"}),e.jsx(l,{label:"제목",titleAction:n,segments:o,status:"error",errorText:"문구"})]})]})}},D={name:"All States",render:()=>{const a={display:"grid",gridTemplateColumns:"90px 1fr 1fr",gap:"var(--spacing-5)",alignItems:"start"},s={fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtlest)",paddingTop:"var(--spacing-3-5)"};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-6)",width:780},children:[e.jsx("style",{children:".tf-focus-demo div:has(> input) { border-color: var(--color-common-text-default) !important; border-width: 2px !important; }"}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Default"}),e.jsx(l,{label:"제목",placeholder:"문구"}),e.jsx(l,{label:"제목",placeholder:"문구",suffix:"원"})]}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Focused"}),e.jsx(l,{className:"tf-focus-demo",label:"제목",placeholder:"문구",defaultValue:"문구"}),e.jsx(l,{className:"tf-focus-demo",label:"제목",placeholder:"문구",defaultValue:"문구",suffix:"원"})]}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Filled"}),e.jsx(l,{label:"제목",placeholder:"문구",defaultValue:"문구"}),e.jsx(l,{label:"제목",placeholder:"문구",defaultValue:"문구",suffix:"원"})]}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Inactive"}),e.jsx(l,{label:"제목",placeholder:"문구",disabled:!0}),e.jsx(l,{label:"제목",placeholder:"문구",disabled:!0,suffix:"원"})]}),e.jsxs("div",{style:a,children:[e.jsx("span",{style:s,children:"Error"}),e.jsx(l,{label:"제목",placeholder:"문구",status:"error",errorText:"문구"}),e.jsx(l,{label:"제목",placeholder:"문구",status:"error",errorText:"문구",suffix:"원"})]})]})}};var re,ae,se;T.parameters={...T.parameters,docs:{...(re=T.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    label: '제목',
    placeholder: '문구',
    titleAction: '텍스트 버튼'
  }
}`,...(se=(ae=T.parameters)==null?void 0:ae.docs)==null?void 0:se.source}}};var oe,ne,ie;A.parameters={...A.parameters,docs:{...(oe=A.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  name: '단위 접미사',
  args: {
    label: '제목',
    placeholder: '문구',
    suffix: '원'
  }
}`,...(ie=(ne=A.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};var de,ce,pe;_.parameters={..._.parameters,docs:{...(de=_.parameters)==null?void 0:de.docs,source:{originalSource:`{
  name: '글자 수 제한',
  parameters: {
    docs: {
      description: {
        story: '\`maxLength\`로 최대 글자 수를 정하고 \`showCount\`로 글자 수를 보여줘요. 금액 칸에서는 콤마를 뺀 숫자 자릿수예요.'
      }
    }
  },
  args: {
    label: '차량 별칭',
    maxLength: 10,
    showCount: true,
    placeholder: '예: 출퇴근용'
  }
}`,...(pe=(ce=_.parameters)==null?void 0:ce.docs)==null?void 0:pe.source}}};var me,ue,fe;N.parameters={...N.parameters,docs:{...(me=N.parameters)==null?void 0:me.docs,source:{originalSource:`{
  name: '금액 입력',
  parameters: {
    docs: {
      description: {
        story: '\`format="amount"\`를 주면 숫자만 입력되고 세 자리마다 콤마가 자동으로 들어가요. 숫자 값은 \`parseAmount()\`로 꺼내요.'
      }
    }
  },
  args: {
    label: '청구 금액(원)',
    placeholder: '0',
    format: 'amount',
    defaultValue: '1000000',
    suffix: '원'
  }
}`,...(fe=(ue=N.parameters)==null?void 0:ue.docs)==null?void 0:fe.source}}};var xe,he,ge;C.parameters={...C.parameters,docs:{...(xe=C.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  name: '자동완성',
  args: {
    label: '도시',
    placeholder: '도시를 입력하세요',
    options: CITY_OPTIONS,
    defaultValue: '서울'
  }
}`,...(ge=(he=C.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};var be,ve,ye;V.parameters={...V.parameters,docs:{...(be=V.parameters)==null?void 0:be.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    label: '제목',
    placeholder: '문구',
    status: 'error',
    errorText: '문구',
    suffix: '원'
  }
}`,...(ye=(ve=V.parameters)==null?void 0:ve.docs)==null?void 0:ye.source}}};var Se,je,we;I.parameters={...I.parameters,docs:{...(Se=I.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    label: '제목',
    placeholder: '문구',
    disabled: true,
    suffix: '원'
  }
}`,...(we=(je=I.parameters)==null?void 0:je.docs)==null?void 0:we.source}}};var Te,Ae,_e;L.parameters={...L.parameters,docs:{...(Te=L.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  name: '세그먼트 입력',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-5)',
    width: 700
  }}>\r
      <Textfield label="제목" titleAction={titleActionLabel} segments={[{
      placeholder: '문구',
      icon: <span />
    }, {
      placeholder: '문구',
      icon: <span />
    }]} />\r
      <Textfield label="제목" titleAction={titleActionLabel} segments={[{
      placeholder: '문구'
    }, {
      placeholder: '문구'
    }, {
      placeholder: '문구'
    }, {
      placeholder: '문구'
    }]} />\r
    </div>
}`,...(_e=(Ae=L.parameters)==null?void 0:Ae.docs)==null?void 0:_e.source}}};var Ne,Ce,Ve;R.parameters={...R.parameters,docs:{...(Ne=R.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  name: '세그먼트 입력 — All States',
  render: () => {
    const rowStyle: React.CSSProperties = {
      display: 'grid',
      gridTemplateColumns: '90px 1fr 1fr',
      gap: 'var(--spacing-5)',
      alignItems: 'start'
    };
    const labelStyle: React.CSSProperties = {
      fontSize: 13,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-subtlest)',
      paddingTop: 'var(--spacing-3-5)'
    };
    const twoSegments = [{
      placeholder: '문구',
      icon: <span />
    }, {
      placeholder: '문구',
      icon: <span />
    }];
    const fourSegments = [{
      placeholder: '문구'
    }, {
      placeholder: '문구'
    }, {
      placeholder: '문구'
    }, {
      placeholder: '문구'
    }];
    const twoSegmentsFilled = [{
      placeholder: '문구',
      defaultValue: '문구',
      icon: <span />
    }, {
      placeholder: '문구',
      defaultValue: '문구',
      icon: <span />
    }];
    const fourSegmentsFilled = [{
      placeholder: '문구',
      defaultValue: '문구'
    }, {
      placeholder: '문구',
      defaultValue: '문구'
    }, {
      placeholder: '문구',
      defaultValue: '문구'
    }, {
      placeholder: '문구',
      defaultValue: '문구'
    }];
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-6)',
      width: 780
    }}>\r
        <style>{\`.tf-focus-demo div:has(> input) { border-color: var(--color-common-text-default) !important; border-width: 2px !important; }\`}</style>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Default</span>\r
          <Textfield label="제목" titleAction={titleActionLabel} segments={twoSegments} />\r
          <Textfield label="제목" titleAction={titleActionLabel} segments={fourSegments} />\r
        </div>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Focused</span>\r
          <Textfield className="tf-focus-demo" label="제목" titleAction={titleActionLabel} segments={twoSegmentsFilled} />\r
          <Textfield className="tf-focus-demo" label="제목" titleAction={titleActionLabel} segments={fourSegmentsFilled} />\r
        </div>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Filled</span>\r
          <Textfield label="제목" titleAction={titleActionLabel} segments={twoSegmentsFilled} />\r
          <Textfield label="제목" titleAction={titleActionLabel} segments={fourSegmentsFilled} />\r
        </div>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Inactive</span>\r
          <Textfield label="제목" titleAction={titleActionLabel} segments={twoSegments} disabled />\r
          <Textfield label="제목" titleAction={titleActionLabel} segments={fourSegments} disabled />\r
        </div>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Error</span>\r
          <Textfield label="제목" titleAction={titleActionLabel} segments={twoSegments} status="error" errorText="문구" />\r
          <Textfield label="제목" titleAction={titleActionLabel} segments={fourSegments} status="error" errorText="문구" />\r
        </div>\r
      </div>;
  }
}`,...(Ve=(Ce=R.parameters)==null?void 0:Ce.docs)==null?void 0:Ve.source}}};var Ie,Le,Re;D.parameters={...D.parameters,docs:{...(Ie=D.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  name: 'All States',
  render: () => {
    const rowStyle: React.CSSProperties = {
      display: 'grid',
      gridTemplateColumns: '90px 1fr 1fr',
      gap: 'var(--spacing-5)',
      alignItems: 'start'
    };
    const labelStyle: React.CSSProperties = {
      fontSize: 13,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-subtlest)',
      paddingTop: 'var(--spacing-3-5)'
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-6)',
      width: 780
    }}>\r
        {/* 포커스 상태를 정적으로 보여주기 위한 데모 전용 스타일 (실제 :focus-within은 한 번에 하나만 걸림) */}\r
        <style>{\`.tf-focus-demo div:has(> input) { border-color: var(--color-common-text-default) !important; border-width: 2px !important; }\`}</style>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Default</span>\r
          <Textfield label="제목" placeholder="문구" />\r
          <Textfield label="제목" placeholder="문구" suffix="원" />\r
        </div>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Focused</span>\r
          <Textfield className="tf-focus-demo" label="제목" placeholder="문구" defaultValue="문구" />\r
          <Textfield className="tf-focus-demo" label="제목" placeholder="문구" defaultValue="문구" suffix="원" />\r
        </div>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Filled</span>\r
          <Textfield label="제목" placeholder="문구" defaultValue="문구" />\r
          <Textfield label="제목" placeholder="문구" defaultValue="문구" suffix="원" />\r
        </div>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Inactive</span>\r
          <Textfield label="제목" placeholder="문구" disabled />\r
          <Textfield label="제목" placeholder="문구" disabled suffix="원" />\r
        </div>\r
\r
        <div style={rowStyle}>\r
          <span style={labelStyle}>Error</span>\r
          <Textfield label="제목" placeholder="문구" status="error" errorText="문구" />\r
          <Textfield label="제목" placeholder="문구" status="error" errorText="문구" suffix="원" />\r
        </div>\r
      </div>;
  }
}`,...(Re=(Le=D.parameters)==null?void 0:Le.docs)==null?void 0:Re.source}}};const Vt=["Default","WithSuffix","MaxLength","Amount","WithAutocomplete","ErrorState","Disabled","Segmented","SegmentedAllStates","AllStates"];export{D as AllStates,N as Amount,T as Default,I as Disabled,V as ErrorState,_ as MaxLength,L as Segmented,R as SegmentedAllStates,C as WithAutocomplete,A as WithSuffix,Vt as __namedExportsOrder,Ct as default};
