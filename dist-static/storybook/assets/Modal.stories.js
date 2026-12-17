import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as s}from"./index-BSnFy17d.js";import{O as T}from"./index-CjqGi09T.js";import{u as G}from"./useDialogFocus-CRlH8ZoP.js";import{n as H}from"./nodeControls.js";import{B as o}from"./Button.js";import{I as x}from"./Input.js";import{M as J}from"./ModalInfo.js";import"./index-Bo0G6jxk.js";import"./Spinner.js";import"./amount.js";import"./FieldCount.js";import"./ModalList.js";const Q="mds-modal__overlay",X="mds-modal__fadeIn",Y="mds-modal__modal",Z="mds-modal__slideUp",ee="mds-modal__sm",oe="mds-modal__md",re="mds-modal__lg",te="mds-modal__full",ae="mds-modal__header",le="mds-modal__title",ie="mds-modal__description",ne="mds-modal__closeButton",se="mds-modal__body",de="mds-modal__footer",ce="mds-modal__left",me="mds-modal__between",ue="mds-modal__single",pe="mds-modal__half",fe="mds-modal__double",t={overlay:Q,fadeIn:X,modal:Y,slideUp:Z,sm:ee,md:oe,lg:re,full:te,header:ae,title:le,description:ie,closeButton:ne,body:se,footer:de,left:ce,between:me,single:ue,half:pe,double:fe};function O({open:r,onClose:i,title:n,description:l,size:V="md",children:v,footer:h,footerAlign:P="center",footerLayout:y,closeOnOverlay:A=!0}){const b=s.useRef(null),j=s.useId(),k=s.useId();return G(r,b),s.useEffect(()=>{if(!r)return;const d=K=>{K.key==="Escape"&&i()};return document.addEventListener("keydown",d),document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",d),document.body.style.overflow=""}},[r,i]),r?T.createPortal(e.jsx("div",{className:t.overlay,onClick:A?i:void 0,children:e.jsxs("div",{ref:b,role:"dialog","aria-modal":"true","aria-labelledby":n?j:void 0,"aria-describedby":l?k:void 0,tabIndex:-1,className:`${t.modal} ${t[V]}`,onClick:d=>d.stopPropagation(),children:[(n||l)&&e.jsxs("div",{className:t.header,children:[e.jsxs("div",{children:[n&&e.jsx("h2",{id:j,className:t.title,children:n}),l&&e.jsx("p",{id:k,className:t.description,children:l})]}),e.jsx("button",{className:t.closeButton,onClick:i,"aria-label":"닫기"})]}),v&&e.jsx("div",{className:t.body,children:v}),h&&e.jsx("div",{className:[t.footer,t[P],y?t[y]:""].filter(Boolean).join(" "),children:h})]})}),document.body):null}const De={title:"컴포넌트/Modal",component:O,parameters:{layout:"centered",docs:{description:{component:"Portal 기반 모달 컴포넌트예요. ESC 키와 오버레이 클릭으로 닫혀요."}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg","full"]},footerLayout:{control:"select",options:["single","half","double"]},closeOnOverlay:{control:"boolean"},footer:H}};function a({triggerLabel:r="모달 열기",...i}){const[n,l]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(o,{onClick:()=>l(!0),children:r}),e.jsx(O,{open:n,onClose:()=>l(!1),...i})]})}const c={render:()=>e.jsx(a,{title:"알림",description:"이 작업은 되돌릴 수 없습니다. 계속하시겠습니까?",footerLayout:"single",footer:e.jsx(o,{variant:"dark",size:"xl",onClick:()=>{},children:"버튼명"})})},m={name:"Delete Confirm",render:()=>e.jsx(a,{title:"항목 삭제",description:"선택한 항목을 삭제하면 복구할 수 없습니다.",footer:e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"secondary",onClick:()=>{},children:"취소"}),e.jsx(o,{variant:"danger",onClick:()=>{},children:"삭제"})]})})},u={name:"With Form",render:()=>e.jsx(a,{title:"프로필 수정",size:"md",footerLayout:"double",footer:e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"light",onClick:()=>{},children:"취소"}),e.jsx(o,{variant:"dark",onClick:()=>{},children:"저장"})]}),children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)"},children:[e.jsx(x,{label:"이름",defaultValue:"홍길동",required:!0}),e.jsx(x,{label:"이메일",type:"email",defaultValue:"hong@example.com",required:!0}),e.jsx(x,{label:"소개",placeholder:"자기소개를 입력해주세요"})]})})},p={name:"안내 확인 케이스",render:()=>e.jsx(a,{size:"sm",footerLayout:"single",footer:e.jsx(o,{variant:"dark",size:"xl",onClick:()=>{},children:"버튼명"}),footerAlign:"center",children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-5)"},children:[e.jsx("div",{style:{width:56,height:56,border:"1.5px dashed var(--color-common-stroke-default)",borderRadius:10}}),e.jsx("span",{style:{fontSize:22,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:"주요문구"}),e.jsx("div",{style:{background:"var(--color-common-surface-brand-subtlest)",color:"var(--color-common-text-brand)",fontWeight:"var(--font-weight-bold)",borderRadius:10,padding:"var(--spacing-4) var(--spacing-4-5)"},children:"문구"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-2-5)"},children:[e.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtlest)"},children:"부가설명"}),e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:"var(--spacing-2-5)",cursor:"pointer"},children:[e.jsx("input",{type:"radio",name:"modal-demo-radio",style:{width:20,height:20,accentColor:"var(--color-primary-600)"}}),e.jsx("span",{style:{fontSize:14,color:"var(--color-common-text-default)"},children:"문구"})]})]}),e.jsx(J,{title:"제목",items:[{label:"제목",value:"내용",align:"inline"},{label:"부서명",value:"00.00점",align:"right"}]})]})})},f={name:"모달 버튼 케이스",render:()=>e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)",flexWrap:"wrap"},children:[e.jsx(a,{triggerLabel:"single",title:"single",description:'버튼 1개, footerLayout="single" — 전체 너비를 꽉 채워요.',footerLayout:"single",footer:e.jsx(o,{variant:"dark",size:"xl",onClick:()=>{},children:"버튼명"})}),e.jsx(a,{triggerLabel:"half",title:"half",description:'버튼 2개, footerLayout="half" — 50:50로 전체 너비를 나눠 채워요.',footerLayout:"half",footer:e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"light",onClick:()=>{},children:"버튼명"}),e.jsx(o,{variant:"dark",onClick:()=>{},children:"버튼명"})]})}),e.jsx(a,{triggerLabel:"double",title:"double",description:'버튼 2개, footerLayout="double" — 우측 버튼이 좌측의 2배 너비(1:2)로 전체를 채워요.',footerLayout:"double",footer:e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"light",onClick:()=>{},children:"버튼명"}),e.jsx(o,{variant:"dark",onClick:()=>{},children:"버튼명"})]})})]})},g={name:"Sizes",render:()=>e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3)"},children:[e.jsx(a,{triggerLabel:"SM 모달 열기",title:"SM 모달",description:"max-width: 400px",size:"sm",footerLayout:"single",footer:e.jsx(o,{variant:"dark",size:"xl",onClick:()=>{},children:"확인"})}),["md","lg"].map(r=>e.jsx(a,{triggerLabel:`${r.toUpperCase()} 모달 열기`,title:`${r.toUpperCase()} 모달`,description:`max-width: ${r==="md"?"560px":"720px"}`,size:r,footerLayout:"double",footer:e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"light",onClick:()=>{},children:"취소"}),e.jsx(o,{variant:"dark",onClick:()=>{},children:"확인"})]})},r))]})};var C,_,B;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <ModalDemo title="알림" description="이 작업은 되돌릴 수 없습니다. 계속하시겠습니까?" footerLayout="single" footer={<Button variant="dark" size="xl" onClick={() => {}}>버튼명</Button>} />
}`,...(B=(_=c.parameters)==null?void 0:_.docs)==null?void 0:B.source}}};var L,z,D;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Delete Confirm',
  render: () => <ModalDemo title="항목 삭제" description="선택한 항목을 삭제하면 복구할 수 없습니다." footer={<>\r
          <Button variant="secondary" onClick={() => {}}>취소</Button>\r
          <Button variant="danger" onClick={() => {}}>삭제</Button>\r
        </>} />
}`,...(D=(z=m.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var S,w,M;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'With Form',
  render: () => <ModalDemo title="프로필 수정" size="md" footerLayout="double" footer={<>\r
          <Button variant="light" onClick={() => {}}>취소</Button>\r
          <Button variant="dark" onClick={() => {}}>저장</Button>\r
        </>}>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-4)'
    }}>\r
        <Input label="이름" defaultValue="홍길동" required />\r
        <Input label="이메일" type="email" defaultValue="hong@example.com" required />\r
        <Input label="소개" placeholder="자기소개를 입력해주세요" />\r
      </div>\r
    </ModalDemo>
}`,...(M=(w=u.parameters)==null?void 0:w.docs)==null?void 0:M.source}}};var I,F,q;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: '안내 확인 케이스',
  render: () => <ModalDemo size="sm" footerLayout="single" footer={<Button variant="dark" size="xl" onClick={() => {}}>버튼명</Button>} footerAlign="center">\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-5)'
    }}>\r
        <div style={{
        width: 56,
        height: 56,
        border: '1.5px dashed var(--color-common-stroke-default)',
        borderRadius: 10
      }} />\r
\r
        <span style={{
        fontSize: 22,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)'
      }}>주요문구</span>\r
\r
        <div style={{
        background: 'var(--color-common-surface-brand-subtlest)',
        color: 'var(--color-common-text-brand)',
        fontWeight: 'var(--font-weight-bold)',
        borderRadius: 10,
        padding: 'var(--spacing-4) var(--spacing-4-5)'
      }}>\r
          문구\r
        </div>\r
\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-2-5)'
      }}>\r
          <span style={{
          fontSize: 13,
          color: 'var(--color-common-text-subtlest)'
        }}>부가설명</span>\r
          <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-2-5)',
          cursor: 'pointer'
        }}>\r
            <input type="radio" name="modal-demo-radio" style={{
            width: 20,
            height: 20,
            accentColor: 'var(--color-primary-600)'
          }} />\r
            <span style={{
            fontSize: 14,
            color: 'var(--color-common-text-default)'
          }}>문구</span>\r
          </label>\r
        </div>\r
\r
        <ModalInfo title="제목" items={[{
        label: '제목',
        value: '내용',
        align: 'inline'
      }, {
        label: '부서명',
        value: '00.00점',
        align: 'right'
      }]} />\r
      </div>\r
    </ModalDemo>
}`,...(q=(F=p.parameters)==null?void 0:F.docs)==null?void 0:q.source}}};var W,E,N;f.parameters={...f.parameters,docs:{...(W=f.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: '모달 버튼 케이스',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)',
    flexWrap: 'wrap'
  }}>\r
      <ModalDemo triggerLabel="single" title="single" description="버튼 1개, footerLayout=&quot;single&quot; — 전체 너비를 꽉 채워요." footerLayout="single" footer={<Button variant="dark" size="xl" onClick={() => {}}>버튼명</Button>} />\r
      <ModalDemo triggerLabel="half" title="half" description="버튼 2개, footerLayout=&quot;half&quot; — 50:50로 전체 너비를 나눠 채워요." footerLayout="half" footer={<>\r
            <Button variant="light" onClick={() => {}}>버튼명</Button>\r
            <Button variant="dark" onClick={() => {}}>버튼명</Button>\r
          </>} />\r
      <ModalDemo triggerLabel="double" title="double" description="버튼 2개, footerLayout=&quot;double&quot; — 우측 버튼이 좌측의 2배 너비(1:2)로 전체를 채워요." footerLayout="double" footer={<>\r
            <Button variant="light" onClick={() => {}}>버튼명</Button>\r
            <Button variant="dark" onClick={() => {}}>버튼명</Button>\r
          </>} />\r
    </div>
}`,...(N=(E=f.parameters)==null?void 0:E.docs)==null?void 0:N.source}}};var $,R,U;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Sizes',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-3)'
  }}>\r
      <ModalDemo triggerLabel="SM 모달 열기" title="SM 모달" description="max-width: 400px" size="sm" footerLayout="single" footer={<Button variant="dark" size="xl" onClick={() => {}}>확인</Button>} />\r
      {(['md', 'lg'] as const).map(size => <ModalDemo key={size} triggerLabel={\`\${size.toUpperCase()} 모달 열기\`} title={\`\${size.toUpperCase()} 모달\`} description={\`max-width: \${size === 'md' ? '560px' : '720px'}\`} size={size} footerLayout="double" footer={<>\r
              <Button variant="light" onClick={() => {}}>취소</Button>\r
              <Button variant="dark" onClick={() => {}}>확인</Button>\r
            </>} />)}\r
    </div>
}`,...(U=(R=g.parameters)==null?void 0:R.docs)==null?void 0:U.source}}};const Se=["Default","DeleteConfirm","WithForm","InfoConfirm","FooterButtonCases","Sizes"];export{c as Default,m as DeleteConfirm,f as FooterButtonCases,p as InfoConfirm,g as Sizes,u as WithForm,Se as __namedExportsOrder,De as default};
