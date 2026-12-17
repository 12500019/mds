import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{I as r}from"./Input.js";import{i as u}from"./nodeControls.js";import"./index-BSnFy17d.js";import"./amount.js";import"./FieldCount.js";import"./Button.js";import"./Spinner.js";import"./index-Bo0G6jxk.js";const ae={title:"컴포넌트/Input",component:r,parameters:{layout:"centered",docs:{description:{component:"텍스트 입력을 위한 컴포넌트예요. 라벨, 유효성 상태, 아이콘을 지원해요."}}},tags:["autodocs"],argTypes:{maxLength:{control:"number"},showCount:{control:"boolean"},align:{control:"inline-radio",options:["left","right"]},size:{control:"select",options:["sm","md","lg"]},status:{control:"select",options:["default","error","success"]},disabled:{control:"boolean"},required:{control:"boolean"},clearable:{control:"boolean"},format:{control:"select",options:[void 0,"amount"]},leftIcon:u,rightIcon:u}},a={args:{label:"이름",placeholder:"이름을 입력해주세요"}},s={args:{label:"이메일",placeholder:"example@email.com",helperText:"로그인에 사용되는 이메일 주소입니다."}},o={args:{label:"비밀번호",type:"password",status:"error",errorText:"비밀번호는 8자 이상이어야 합니다.",defaultValue:"1234"}},l={args:{label:"사용자명",status:"success",defaultValue:"johndoe",helperText:"사용 가능한 아이디입니다."}},t={args:{label:"휴대폰 번호",placeholder:"010-0000-0000",required:!0}},n={args:{label:"가입일",defaultValue:"2024-01-15",disabled:!0}},c={name:"지우기 버튼",parameters:{docs:{description:{story:"`clearable`을 주면 입력값이 있을 때 오른쪽에 지우기 버튼이 나타나요. 입력칸에서 Esc를 눌러도 지워져요."}}},args:{label:"차량 번호",placeholder:"12가 3456",defaultValue:"12가 3456",clearable:!0}},p={name:"글자 수 제한",parameters:{docs:{description:{story:"`maxLength`로 최대 글자 수를 정하고 `showCount`로 글자 수를 보여줘요. 금액 칸에서는 콤마를 뺀 숫자 자릿수예요."}}},args:{label:"닉네임",maxLength:10,showCount:!0,defaultValue:"안전운전왕",helperText:"한글·영문 10자까지 쓸 수 있어요."}},d={name:"금액 입력",parameters:{docs:{description:{story:'`format="amount"`를 주면 숫자만 입력되고 세 자리마다 콤마가 자동으로 들어가요. 숫자 값은 `parseAmount()`로 꺼내요.'}}},args:{label:"보험가입금액",format:"amount",defaultValue:"1000000",rightIcon:"원",clearable:!0}},m={name:"All Sizes",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)",width:320},children:[e.jsx(r,{size:"sm",placeholder:"Small (32px)",label:"Small"}),e.jsx(r,{size:"md",placeholder:"Medium (40px)",label:"Medium"}),e.jsx(r,{size:"lg",placeholder:"Large (48px)",label:"Large"})]})},i={name:"With Icons",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)",width:320},children:[e.jsx(r,{label:"검색",leftIcon:"🔍",placeholder:"검색어를 입력하세요"}),e.jsx(r,{label:"이메일",rightIcon:"✉",placeholder:"example@email.com"})]})};var g,h,b;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: '이름',
    placeholder: '이름을 입력해주세요'
  }
}`,...(b=(h=a.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var x,f,S;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: '이메일',
    placeholder: 'example@email.com',
    helperText: '로그인에 사용되는 이메일 주소입니다.'
  }
}`,...(S=(f=s.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};var I,y,V;o.parameters={...o.parameters,docs:{...(I=o.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: '비밀번호',
    type: 'password',
    status: 'error',
    errorText: '비밀번호는 8자 이상이어야 합니다.',
    defaultValue: '1234'
  }
}`,...(V=(y=o.parameters)==null?void 0:y.docs)==null?void 0:V.source}}};var j,v,w;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    label: '사용자명',
    status: 'success',
    defaultValue: 'johndoe',
    helperText: '사용 가능한 아이디입니다.'
  }
}`,...(w=(v=l.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var z,L,T;t.parameters={...t.parameters,docs:{...(z=t.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    label: '휴대폰 번호',
    placeholder: '010-0000-0000',
    required: true
  }
}`,...(T=(L=t.parameters)==null?void 0:L.docs)==null?void 0:T.source}}};var A,C,D;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    label: '가입일',
    defaultValue: '2024-01-15',
    disabled: true
  }
}`,...(D=(C=n.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};var E,M,W;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: '지우기 버튼',
  parameters: {
    docs: {
      description: {
        story: '\`clearable\`을 주면 입력값이 있을 때 오른쪽에 지우기 버튼이 나타나요. 입력칸에서 Esc를 눌러도 지워져요.'
      }
    }
  },
  args: {
    label: '차량 번호',
    placeholder: '12가 3456',
    defaultValue: '12가 3456',
    clearable: true
  }
}`,...(W=(M=c.parameters)==null?void 0:M.docs)==null?void 0:W.source}}};var q,R,H;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: '글자 수 제한',
  parameters: {
    docs: {
      description: {
        story: '\`maxLength\`로 최대 글자 수를 정하고 \`showCount\`로 글자 수를 보여줘요. 금액 칸에서는 콤마를 뺀 숫자 자릿수예요.'
      }
    }
  },
  args: {
    label: '닉네임',
    maxLength: 10,
    showCount: true,
    defaultValue: '안전운전왕',
    helperText: '한글·영문 10자까지 쓸 수 있어요.'
  }
}`,...(H=(R=p.parameters)==null?void 0:R.docs)==null?void 0:H.source}}};var _,O,k;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: '금액 입력',
  parameters: {
    docs: {
      description: {
        story: '\`format="amount"\`를 주면 숫자만 입력되고 세 자리마다 콤마가 자동으로 들어가요. 숫자 값은 \`parseAmount()\`로 꺼내요.'
      }
    }
  },
  args: {
    label: '보험가입금액',
    format: 'amount',
    defaultValue: '1000000',
    rightIcon: '원',
    clearable: true
  }
}`,...(k=(O=d.parameters)==null?void 0:O.docs)==null?void 0:k.source}}};var B,F,G;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)',
    width: 320
  }}>\r
      <Input size="sm" placeholder="Small (32px)" label="Small" />\r
      <Input size="md" placeholder="Medium (40px)" label="Medium" />\r
      <Input size="lg" placeholder="Large (48px)" label="Large" />\r
    </div>
}`,...(G=(F=m.parameters)==null?void 0:F.docs)==null?void 0:G.source}}};var J,K,N;i.parameters={...i.parameters,docs:{...(J=i.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'With Icons',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)',
    width: 320
  }}>\r
      <Input label="검색" leftIcon="🔍" placeholder="검색어를 입력하세요" />\r
      <Input label="이메일" rightIcon="✉" placeholder="example@email.com" />\r
    </div>
}`,...(N=(K=i.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};const se=["Default","WithHelperText","Error","Success","Required","Disabled","Clearable","MaxLength","Amount","AllSizes","WithIcons"];export{m as AllSizes,d as Amount,c as Clearable,a as Default,n as Disabled,o as Error,p as MaxLength,t as Required,l as Success,s as WithHelperText,i as WithIcons,se as __namedExportsOrder,ae as default};
