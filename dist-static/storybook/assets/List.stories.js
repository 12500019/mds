import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{R as L}from"./index-BSnFy17d.js";import{s as V}from"./spacing-CPvXpmY8.js";const B="mds-list__list",O="mds-list__item",C="mds-list__bullet",W="mds-list__dash",F="mds-list__number",G="mds-list__wide",J="mds-list__muted",l={list:B,item:O,bullet:C,dash:W,number:F,wide:G,default:"mds-list__default",muted:J};function s({type:t="bullet",level:r,color:u,gap:k="1-5",start:i,className:A,style:D,children:y,...H}){const q=t==="number"?"ol":"ul",n=r&&`--typography-${r}-regular-reading`,z=(i??1)+L.Children.toArray(y).filter(L.isValidElement).length-1,$=[l.list,l[t],t==="number"&&z>=10?l.wide:"",u?l[u]:"",A??""].filter(Boolean).join(" ");return e.jsx(q,{role:"list",className:$,start:t==="number"?i:void 0,style:{gap:`var(--spacing-${k})`,...n?{fontSize:`var(${n}-font-size)`,fontWeight:`var(${n}-font-weight)`,lineHeight:`var(${n}-line-height)`}:null,...t==="number"&&i!==void 0?{counterReset:`mds-list ${i-1}`}:null,...D},...H,children:y})}function R({className:t,...r}){return e.jsx("li",{className:[l.item,t??""].filter(Boolean).join(" "),...r})}s.Item=R;s.__docgenInfo={description:"글머리표(•)·대시(-)·번호(1.) 목록. 항목은 `<List.Item>`(또는 `ListItem`)으로 넣어요.\r\n줄이 넘어가면 둘째 줄이 첫 글자에 맞춰 들어가요(내어쓰기). 항목 안에 List를 넣으면 하위 목록이 돼요.",methods:[{name:"Item",docblock:null,modifiers:["static"],params:[{name:"{ className, ...props }: React.LiHTMLAttributes<HTMLLIElement>",optional:!1,type:{name:"ReactLiHTMLAttributes",raw:"React.LiHTMLAttributes<HTMLLIElement>",elements:[{name:"HTMLLIElement"}],alias:"React.LiHTMLAttributes"}}],returns:null}],displayName:"List",props:{type:{required:!1,tsType:{name:"union",raw:"'bullet' | 'dash' | 'number'",elements:[{name:"literal",value:"'bullet'"},{name:"literal",value:"'dash'"},{name:"literal",value:"'number'"}]},description:"앞 표시. `bullet`은 •, `dash`는 -, `number`는 1. 2. 3. (번호는 `<ol>`로 렌더링돼요)",defaultValue:{value:"'bullet'",computed:!1}},level:{required:!1,tsType:{name:"union",raw:"'body-l' | 'body-m' | 'body-s' | 'caption-l' | 'caption-m' | 'caption-s'",elements:[{name:"literal",value:"'body-l'"},{name:"literal",value:"'body-m'"},{name:"literal",value:"'body-s'"},{name:"literal",value:"'caption-l'"},{name:"literal",value:"'caption-m'"},{name:"literal",value:"'caption-s'"}]},description:"글자 크기 — 타이포그래피 level. 여러 줄로 읽는 글이라 reading 행간을 써요. 기본 body-m, 하위 목록은 바깥 목록을 따라요."},color:{required:!1,tsType:{name:"union",raw:"'default' | 'muted'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'muted'"}]},description:"글자 색. 안내·유의사항처럼 보조 정보는 `muted`. 기본 default, 하위 목록은 바깥 목록을 따라요."},gap:{required:!1,tsType:{name:"unknown[number]",raw:"(typeof spacingSteps)[number]"},description:"항목 사이 간격 — 간격 토큰 키('1' = 4px, '2' = 8px …). 기본 '1-5'(6px)",defaultValue:{value:"'1-5'",computed:!1}},start:{required:!1,tsType:{name:"number"},description:'번호 목록의 시작 번호 (type="number"일 때)'},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}},composes:["Omit"]};R.__docgenInfo={description:"",methods:[],displayName:"ListItem"};const U={title:"컴포넌트/List",component:s,parameters:{layout:"centered",docs:{description:{component:"글머리표(•)·대시(-)·번호(1.) 목록이에요. 줄이 넘어가면 둘째 줄이 첫 글자에 맞춰 들어가요."}}},tags:["autodocs"],argTypes:{type:{control:"inline-radio",options:["bullet","dash","number"]},level:{control:"select",options:[void 0,"body-l","body-m","body-s","caption-l","caption-m","caption-s"]},color:{control:"inline-radio",options:[void 0,"default","muted"]},gap:{control:"select",options:V},start:{control:"number"},children:{control:!1}},decorators:[t=>e.jsx("div",{style:{width:360},children:e.jsx(t,{})})]},a=["보험료는 매월 자동이체일에 출금돼요.","만기 30일 전부터 갱신할 수 있으며, 갱신하지 않으면 계약이 자동으로 끝나요.","보장 내용은 약관을 확인해 주세요."],o={args:{type:"bullet"},render:t=>e.jsx(s,{...t,children:a.map(r=>e.jsx(s.Item,{children:r},r))})},m={name:"All Types",render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-6)"},children:["bullet","dash","number"].map(t=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-2)"},children:[e.jsxs("code",{style:{fontSize:"var(--typography-caption-m-regular-auto-font-size)",color:"var(--color-common-text-subtlest)"},children:['type="',t,'"']}),e.jsx(s,{type:t,children:a.map(r=>e.jsx(s.Item,{children:r},r))})]},t))})},c={name:"하위 목록",render:()=>e.jsxs(s,{type:"number",children:[e.jsxs(s.Item,{children:["가입 전 확인해 주세요.",e.jsxs(s,{type:"dash",children:[e.jsx(s.Item,{children:"나이·직업에 따라 가입이 제한될 수 있어요."}),e.jsx(s.Item,{children:"과거 병력은 사실대로 알려 주세요."})]})]}),e.jsxs(s.Item,{children:["보험금 청구",e.jsxs(s,{children:[e.jsx(s.Item,{children:"사고일로부터 3년 안에 청구해야 해요."}),e.jsx(s.Item,{children:"진단서 등 서류가 필요해요."})]})]})]})},d={name:"크기와 색",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-6)"},children:[e.jsx(s,{level:"body-l",children:a.slice(0,2).map(t=>e.jsx(s.Item,{children:t},t))}),e.jsx(s,{level:"body-s",children:a.slice(0,2).map(t=>e.jsx(s.Item,{children:t},t))}),e.jsx(s,{level:"caption-m",color:"muted",children:a.slice(0,2).map(t=>e.jsx(s.Item,{children:t},t))})]})},p={name:"두 자리 번호",render:()=>e.jsx(s,{type:"number",start:8,children:["제8조 보험금의 지급","제9조 보험금 지급의 절차","제10조 보험금을 지급하지 않는 사유","제11조 계약의 해지"].map(t=>e.jsx(s.Item,{children:t},t))})};var b,f,I;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    type: 'bullet'
  },
  render: args => <List {...args}>\r
      {ITEMS.map(t => <List.Item key={t}>{t}</List.Item>)}\r
    </List>
}`,...(I=(f=o.parameters)==null?void 0:f.docs)==null?void 0:I.source}}};var v,h,x;m.parameters={...m.parameters,docs:{...(v=m.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'All Types',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-6)'
  }}>\r
      {(['bullet', 'dash', 'number'] as const).map(type => <div key={type} style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-2)'
    }}>\r
          <code style={{
        fontSize: 'var(--typography-caption-m-regular-auto-font-size)',
        color: 'var(--color-common-text-subtlest)'
      }}>type="{type}"</code>\r
          <List type={type}>\r
            {ITEMS.map(t => <List.Item key={t}>{t}</List.Item>)}\r
          </List>\r
        </div>)}\r
    </div>
}`,...(x=(h=m.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var g,j,T;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: '하위 목록',
  render: () => <List type="number">\r
      <List.Item>\r
        가입 전 확인해 주세요.\r
        <List type="dash">\r
          <List.Item>나이·직업에 따라 가입이 제한될 수 있어요.</List.Item>\r
          <List.Item>과거 병력은 사실대로 알려 주세요.</List.Item>\r
        </List>\r
      </List.Item>\r
      <List.Item>\r
        보험금 청구\r
        <List>\r
          <List.Item>사고일로부터 3년 안에 청구해야 해요.</List.Item>\r
          <List.Item>진단서 등 서류가 필요해요.</List.Item>\r
        </List>\r
      </List.Item>\r
    </List>
}`,...(T=(j=c.parameters)==null?void 0:j.docs)==null?void 0:T.source}}};var _,S,w;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: '크기와 색',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-6)'
  }}>\r
      <List level="body-l">{ITEMS.slice(0, 2).map(t => <List.Item key={t}>{t}</List.Item>)}</List>\r
      <List level="body-s">{ITEMS.slice(0, 2).map(t => <List.Item key={t}>{t}</List.Item>)}</List>\r
      <List level="caption-m" color="muted">{ITEMS.slice(0, 2).map(t => <List.Item key={t}>{t}</List.Item>)}</List>\r
    </div>
}`,...(w=(S=d.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var M,N,E;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: '두 자리 번호',
  render: () => <List type="number" start={8}>\r
      {['제8조 보험금의 지급', '제9조 보험금 지급의 절차', '제10조 보험금을 지급하지 않는 사유', '제11조 계약의 해지'].map(t => <List.Item key={t}>{t}</List.Item>)}\r
    </List>
}`,...(E=(N=p.parameters)==null?void 0:N.docs)==null?void 0:E.source}}};const X=["Default","AllTypes","Nested","Levels","LongNumbers"];export{m as AllTypes,o as Default,d as Levels,p as LongNumbers,c as Nested,X as __namedExportsOrder,U as default};
