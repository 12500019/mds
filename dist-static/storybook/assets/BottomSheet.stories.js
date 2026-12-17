import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as y}from"./index-BSnFy17d.js";import{O as B}from"./index-CjqGi09T.js";import{n as k}from"./nodeControls.js";import{B as c}from"./Button.js";import"./index-Bo0G6jxk.js";import"./Spinner.js";const C="mds-bottom-sheet__overlay",z="mds-bottom-sheet__sheet",D="mds-bottom-sheet__grabber",N="mds-bottom-sheet__header",E="mds-bottom-sheet__title",L="mds-bottom-sheet__description",O="mds-bottom-sheet__closeButton",w="mds-bottom-sheet__body",W="mds-bottom-sheet__footer",t={overlay:C,sheet:z,grabber:D,header:N,title:E,description:L,closeButton:O,body:w,footer:W};function j({open:r,onClose:o,title:s,description:l,children:d,footer:m,closeOnOverlay:_=!0}){return y.useEffect(()=>{if(!r)return;const n=S=>{S.key==="Escape"&&o()};return document.addEventListener("keydown",n),document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",n),document.body.style.overflow=""}},[r,o]),r?B.createPortal(e.jsx("div",{className:t.overlay,onClick:_?o:void 0,role:"dialog","aria-modal":"true","aria-labelledby":s?"bottom-sheet-title":void 0,children:e.jsxs("div",{className:t.sheet,onClick:n=>n.stopPropagation(),children:[e.jsx("div",{className:t.grabber,"aria-hidden":"true"}),(s||l)&&e.jsxs("div",{className:t.header,children:[e.jsxs("div",{children:[s&&e.jsx("h2",{id:"bottom-sheet-title",className:t.title,children:s}),l&&e.jsx("p",{className:t.description,children:l})]}),e.jsx("button",{className:t.closeButton,onClick:o,"aria-label":"닫기"})]}),d&&e.jsx("div",{className:t.body,children:d}),m&&e.jsx("div",{className:t.footer,children:m})]})}),document.body):null}const T={title:"컴포넌트/BottomSheet",component:j,parameters:{layout:"centered",docs:{description:{component:"Portal 기반, 화면 하단에서 올라오는 시트 컴포넌트예요. ESC 키와 오버레이 클릭으로 닫혀요. Modal과 같은 title/description/footer 슬롯 구조를 공유해요."}}},tags:["autodocs"],argTypes:{closeOnOverlay:{control:"boolean"},footer:k}};function g({triggerLabel:r="시트 열기",...o}){const[s,l]=y.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(c,{onClick:()=>l(!0),children:r}),e.jsx(j,{open:s,onClose:()=>l(!1),...o})]})}const a={render:()=>e.jsx(g,{title:"주요문구",description:"부가설명",footer:e.jsx(c,{variant:"primary",size:"xl",fullWidth:!0,onClick:()=>{},children:"버튼명"}),children:e.jsx("p",{style:{margin:0,fontSize:14,color:"var(--color-common-text-subtle)",lineHeight:1.6},children:"시트 본문 내용이 이 영역에 들어갑니다."})})};function u({label:r,value:o}){return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"var(--spacing-3)",padding:"var(--spacing-3-5) 0"},children:[e.jsx("span",{style:{color:"var(--color-common-icon-subtlest)",fontSize:16},"aria-hidden":"true",children:"✓"}),e.jsx("span",{style:{fontSize:15,color:"var(--color-common-text-default)"},children:r}),e.jsx("span",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-brand)"},children:o})]})}const i={name:"선택 목록 케이스",render:()=>e.jsx(g,{triggerLabel:"선택 목록 시트 열기",title:"주요문구",description:"부가설명",footer:e.jsx(c,{variant:"primary",size:"xl",fullWidth:!0,onClick:()=>{},children:"버튼명"}),children:e.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[e.jsx(u,{label:"문구",value:"000+"}),e.jsx(u,{label:"문구",value:"000+"})]})})};var h,p,f;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <BottomSheetDemo title="주요문구" description="부가설명" footer={<Button variant="primary" size="xl" fullWidth onClick={() => {}}>버튼명</Button>}>\r
      <p style={{
      margin: 0,
      fontSize: 14,
      color: 'var(--color-common-text-subtle)',
      lineHeight: 1.6
    }}>\r
        시트 본문 내용이 이 영역에 들어갑니다.\r
      </p>\r
    </BottomSheetDemo>
}`,...(f=(p=a.parameters)==null?void 0:p.docs)==null?void 0:f.source}}};var x,b,v;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: '선택 목록 케이스',
  render: () => <BottomSheetDemo triggerLabel="선택 목록 시트 열기" title="주요문구" description="부가설명" footer={<Button variant="primary" size="xl" fullWidth onClick={() => {}}>버튼명</Button>}>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column'
    }}>\r
        <ListItem label="문구" value="000+" />\r
        <ListItem label="문구" value="000+" />\r
      </div>\r
    </BottomSheetDemo>
}`,...(v=(b=i.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};const q=["Default","SelectionCase"];export{a as Default,i as SelectionCase,q as __namedExportsOrder,T as default};
