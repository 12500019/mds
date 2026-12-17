import{j as a}from"./jsx-runtime-BjG_zV1W.js";import{w as V,u as i,e as y}from"./index-CbgCAxCv.js";import{r as l}from"./index-BSnFy17d.js";import{B as K}from"./Button.js";import{I as S}from"./Input.js";import"./Spinner.js";import"./amount.js";import"./FieldCount.js";const Q="mds-login-form__wrapper",U="mds-login-form__header",X="mds-login-form__logo",Y="mds-login-form__subtitle",Z="mds-login-form__form",ee="mds-login-form__submitButton",te="mds-login-form__footer",ae="mds-login-form__link",re="mds-login-form__inlineLink",n={wrapper:Q,header:U,logo:X,subtitle:Y,form:Z,submitButton:ee,footer:te,link:ae,inlineLink:re},ne=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function m(e,t){if(e==="email"){if(!t.trim())return"이메일을 입력해 주세요.";if(!ne.test(t.trim()))return"이메일 형식이 맞지 않아요. 예) example@email.com"}if(e==="password"&&!t)return"비밀번호를 입력해 주세요."}function $({onSubmit:e,onSignup:t,onForgotPassword:w,loading:b=!1,error:v}){const[r,A]=l.useState({email:"",password:""}),[x,h]=l.useState({email:!1,password:!1}),[B,M]=l.useState(0),T=l.useRef(null),c={email:x.email?m("email",r.email):void 0,password:x.password?m("password",r.password):void 0};l.useEffect(()=>{var s,o;B!==0&&((o=(s=T.current)==null?void 0:s.querySelector('input[aria-invalid="true"]'))==null||o.focus())},[B]);const k=s=>o=>A(H=>({...H,[s]:o.target.value})),E=s=>()=>h(o=>({...o,[s]:!0})),G=s=>{s.preventDefault(),h({email:!0,password:!0}),M(o=>o+1),!(m("email",r.email)||m("password",r.password))&&(e==null||e({email:r.email.trim(),password:r.password}))};return a.jsxs("div",{className:n.wrapper,children:[a.jsxs("div",{className:n.header,children:[a.jsx("div",{className:n.logo,children:"메리츠화재"}),a.jsx("p",{className:n.subtitle,children:"계정에 로그인하세요"})]}),a.jsxs("form",{ref:T,className:n.form,onSubmit:G,noValidate:!0,children:[a.jsx(S,{label:"이메일",type:"email",placeholder:"example@email.com",value:r.email,onChange:k("email"),onBlur:E("email"),required:!0,status:c.email||v?"error":"default",errorText:c.email}),a.jsx(S,{label:"비밀번호",type:"password",placeholder:"비밀번호를 입력해주세요",value:r.password,onChange:k("password"),onBlur:E("password"),required:!0,status:c.password||v?"error":"default",errorText:c.password??v,rightIcon:w&&a.jsx("button",{type:"button",className:`${n.link} ${n.inlineLink}`,onClick:w,children:"찾기"})}),a.jsx(K,{type:"submit",fullWidth:!0,size:"lg",className:n.submitButton,loading:b,disabled:!r.email.trim()||!r.password,children:b?"로그인 중...":"로그인"})]}),t&&a.jsxs("p",{className:n.footer,children:["계정이 없으신가요?"," ",a.jsx("button",{type:"button",className:n.link,onClick:t,children:"회원가입"})]})]})}$.__docgenInfo={description:"",methods:[],displayName:"LoginForm",props:{onSubmit:{required:!1,tsType:{name:"signature",type:"function",raw:"(values: { email: string; password: string }) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ email: string; password: string }",signature:{properties:[{key:"email",value:{name:"string",required:!0}},{key:"password",value:{name:"string",required:!0}}]}},name:"values"}],return:{name:"void"}}},description:""},onSignup:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onForgotPassword:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"string"},description:"서버에서 받은 로그인 실패 문구. 비밀번호 칸 아래에 표시하고 두 칸을 오류 상태로 바꿔요."}}};const pe={title:"패턴/LoginForm",component:$,parameters:{layout:"centered",docs:{description:{component:"Input + Button을 조합한 로그인 폼 패턴이에요."}}},tags:["autodocs"],argTypes:{loading:{control:"boolean"},error:{control:"text"}},decorators:[e=>a.jsx("div",{style:{padding:"var(--spacing-10)",background:"var(--color-common-surface-sunken)",borderRadius:16,minWidth:440},children:a.jsx(e,{})})]},u={args:{onSubmit:e=>alert(JSON.stringify(e)),onSignup:()=>alert("회원가입 클릭"),onForgotPassword:()=>alert("비밀번호 찾기 클릭")}},d={name:"필수 항목 미입력",parameters:{docs:{description:{story:"두 칸을 모두 입력하기 전에는 로그인 버튼이 비활성이에요. 칸을 비운 채 벗어나면(blur) 그 칸 아래에 오류 문구가 나와요."}}},args:{onSubmit:e=>alert(JSON.stringify(e))},play:async({canvasElement:e})=>{const t=V(e);await y(t.getByRole("button",{name:"로그인"})).toBeDisabled(),await i.click(t.getByLabelText(/이메일/)),await i.click(t.getByLabelText(/비밀번호/)),await i.click(e),await y(t.getByText("이메일을 입력해 주세요.")).toBeInTheDocument(),await y(t.getByText("비밀번호를 입력해 주세요.")).toBeInTheDocument()}},p={name:"이메일 형식 오류",args:{onSubmit:e=>alert(JSON.stringify(e))},play:async({canvasElement:e})=>{const t=V(e);await i.type(t.getByLabelText(/이메일/),"meritz.co.kr"),await i.type(t.getByLabelText(/비밀번호/),"12345678"),await i.click(t.getByRole("button",{name:"로그인"})),await y(t.getByText(/이메일 형식이 맞지 않아요/)).toBeInTheDocument()}},g={args:{loading:!0}},f={name:"With Error",args:{error:"이메일 또는 비밀번호가 올바르지 않습니다."}};var _,L,N;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    onSubmit: v => alert(JSON.stringify(v)),
    onSignup: () => alert('회원가입 클릭'),
    onForgotPassword: () => alert('비밀번호 찾기 클릭')
  }
}`,...(N=(L=u.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};var j,I,q;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: '필수 항목 미입력',
  parameters: {
    docs: {
      description: {
        story: '두 칸을 모두 입력하기 전에는 로그인 버튼이 비활성이에요. 칸을 비운 채 벗어나면(blur) 그 칸 아래에 오류 문구가 나와요.'
      }
    }
  },
  args: {
    onSubmit: v => alert(JSON.stringify(v))
  },
  // 스토리를 열면 두 칸을 차례로 거쳐 지나가서 오류 상태를 보여줌
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', {
      name: '로그인'
    })).toBeDisabled();
    await userEvent.click(canvas.getByLabelText(/이메일/));
    await userEvent.click(canvas.getByLabelText(/비밀번호/));
    await userEvent.click(canvasElement);
    await expect(canvas.getByText('이메일을 입력해 주세요.')).toBeInTheDocument();
    await expect(canvas.getByText('비밀번호를 입력해 주세요.')).toBeInTheDocument();
  }
}`,...(q=(I=d.parameters)==null?void 0:I.docs)==null?void 0:q.source}}};var D,R,O;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: '이메일 형식 오류',
  args: {
    onSubmit: v => alert(JSON.stringify(v))
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText(/이메일/), 'meritz.co.kr');
    await userEvent.type(canvas.getByLabelText(/비밀번호/), '12345678');
    await userEvent.click(canvas.getByRole('button', {
      name: '로그인'
    }));
    await expect(canvas.getByText(/이메일 형식이 맞지 않아요/)).toBeInTheDocument();
  }
}`,...(O=(R=p.parameters)==null?void 0:R.docs)==null?void 0:O.source}}};var C,J,W;g.parameters={...g.parameters,docs:{...(C=g.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...(W=(J=g.parameters)==null?void 0:J.docs)==null?void 0:W.source}}};var F,z,P;f.parameters={...f.parameters,docs:{...(F=f.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'With Error',
  args: {
    error: '이메일 또는 비밀번호가 올바르지 않습니다.'
  }
}`,...(P=(z=f.parameters)==null?void 0:z.docs)==null?void 0:P.source}}};const ge=["Default","RequiredError","InvalidEmail","Loading","WithError"];export{u as Default,p as InvalidEmail,g as Loading,d as RequiredError,f as WithError,ge as __namedExportsOrder,pe as default};
