import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as A}from"./index-BSnFy17d.js";const W="mds-switch__wrapper",E="mds-switch__input",H="mds-switch__label",R="mds-switch__track",V="mds-switch__sm",B="mds-switch__md",F="mds-switch__lg",G="mds-switch__thumb",J="mds-switch__text",K="mds-switch__helperText",P="mds-switch__noMotion",s={wrapper:W,input:E,label:H,track:R,sm:V,md:B,lg:F,thumb:G,text:J,helperText:K,noMotion:P};function t({label:r,helperText:n,size:p="md",motion:a=!0,id:u,className:g,...I}){const O=A.useId(),h=u??O;return e.jsxs("div",{className:[s.wrapper,s[p],a?"":s.noMotion,g].filter(Boolean).join(" "),children:[e.jsx("input",{type:"checkbox",role:"switch",id:h,className:s.input,...I}),e.jsxs("label",{htmlFor:h,className:s.label,children:[e.jsx("span",{className:s.track,"aria-hidden":"true",children:e.jsx("span",{className:s.thumb})}),r&&e.jsx("span",{className:s.text,children:r})]}),n&&e.jsx("span",{className:s.helperText,children:n})]})}t.__docgenInfo={description:"",methods:[],displayName:"Switch",props:{label:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"",defaultValue:{value:"'md'",computed:!1}},motion:{required:!1,tsType:{name:"boolean"},description:'펼침·체크·누름 애니메이션. `false`면 바로 바뀌어요. 앱 전체는 상위 요소에 `data-mds-motion="off"`로 끌 수 있어요.',defaultValue:{value:"true",computed:!1}}},composes:["Omit"]};const X={title:"컴포넌트/Switch",component:t,parameters:{layout:"centered",docs:{description:{component:'설정을 켜거나 끄는 토글 스위치예요. role="switch"를 사용해 스크린리더에서 올바르게 읽혀요.'}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},disabled:{control:"boolean"}}},l={args:{label:"알림 받기",size:"md"}},i={args:{label:"이메일 알림",helperText:"중요 공지 및 보험 만기 안내를 이메일로 받습니다.",defaultChecked:!0}},c={args:{label:"비활성화됨",disabled:!0}},o={name:"All Sizes",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)"},children:[e.jsx(t,{size:"sm",label:"Small"}),e.jsx(t,{size:"md",label:"Medium"}),e.jsx(t,{size:"lg",label:"Large"})]})},d={name:"Toggle (레이블 없음)",render:()=>e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-4)"},children:[e.jsx(t,{size:"lg","aria-label":"꺼짐"}),e.jsx(t,{size:"lg","aria-label":"켜짐",defaultChecked:!0})]})},m={name:"Settings List",render:()=>{const[r,n]=A.useState({email:!0,sms:!1,push:!0,marketing:!1}),p={email:"이메일 알림",sms:"SMS 알림",push:"앱 푸시 알림",marketing:"마케팅 수신 동의"};return e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-5)",minWidth:280},children:Object.keys(r).map(a=>e.jsx(t,{label:p[a],checked:r[a],onChange:u=>n(g=>({...g,[a]:u.target.checked}))},a))})}};var x,f,b;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: '알림 받기',
    size: 'md'
  }
}`,...(b=(f=l.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var S,y,w;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    label: '이메일 알림',
    helperText: '중요 공지 및 보험 만기 안내를 이메일로 받습니다.',
    defaultChecked: true
  }
}`,...(w=(y=i.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var _,k,v;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    label: '비활성화됨',
    disabled: true
  }
}`,...(v=(k=c.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var j,z,T;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)'
  }}>\r
      <Switch size="sm" label="Small" />\r
      <Switch size="md" label="Medium" />\r
      <Switch size="lg" label="Large" />\r
    </div>
}`,...(T=(z=o.parameters)==null?void 0:z.docs)==null?void 0:T.source}}};var D,M,N;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Toggle (레이블 없음)',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--spacing-4)'
  }}>\r
      <Switch size="lg" aria-label="꺼짐" />\r
      <Switch size="lg" aria-label="켜짐" defaultChecked />\r
    </div>
}`,...(N=(M=d.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};var C,L,q;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Settings List',
  render: () => {
    const [settings, setSettings] = useState({
      email: true,
      sms: false,
      push: true,
      marketing: false
    });
    const labels: Record<keyof typeof settings, string> = {
      email: '이메일 알림',
      sms: 'SMS 알림',
      push: '앱 푸시 알림',
      marketing: '마케팅 수신 동의'
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-5)',
      minWidth: 280
    }}>\r
        {(Object.keys(settings) as (keyof typeof settings)[]).map(key => <Switch key={key} label={labels[key]} checked={settings[key]} onChange={e => setSettings(prev => ({
        ...prev,
        [key]: e.target.checked
      }))} />)}\r
      </div>;
  }
}`,...(q=(L=m.parameters)==null?void 0:L.docs)==null?void 0:q.source}}};const Y=["Default","WithHelperText","Disabled","AllSizes","Toggle","SettingsList"];export{o as AllSizes,l as Default,c as Disabled,m as SettingsList,d as Toggle,i as WithHelperText,Y as __namedExportsOrder,X as default};
