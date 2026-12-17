import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as v}from"./index-BSnFy17d.js";import{i as a}from"./icon-Cqkszfym.js";const S={title:"파운데이션/Icon",parameters:{layout:"padded",docs:{description:{component:"MDS 아이콘 크기 스케일이에요. 모두 정사각형(width = height)이며, 토큰 키는 실제 px 값과 동일해요."}}}};function y({title:n,sub:r}){return e.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[e.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:n}),e.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:r})]})}function f({code:n}){const[r,o]=v.useState(!1);return e.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:360},children:[e.jsx("pre",{style:{background:"var(--color-common-text-default)",color:"var(--color-common-stroke-default)",fontSize:12,fontFamily:"monospace",padding:"var(--spacing-3-5) var(--spacing-12) var(--spacing-3-5) var(--spacing-3-5)",borderRadius:8,overflowX:"auto",margin:0,lineHeight:1.7,whiteSpace:"pre"},children:n}),e.jsx("button",{onClick:()=>{navigator.clipboard.writeText(n),o(!0),setTimeout(()=>o(!1),1500)},style:{position:"absolute",top:8,right:8,background:r?"var(--color-success-base)":"var(--color-common-text-subtle)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:6,padding:"var(--spacing-1) var(--spacing-2)",fontSize:11,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:r?"복사됨":"복사"})]})}const x={16:"인풋박스",20:"—",24:"네비게이션 바, 리스트 (기본 크기)",28:"메인 아이콘",30:"AI 아이콘",32:"빈 페이지 안내",40:"메인 아이콘",48:"메인 아이콘",56:"팝업"};function u({size:n}){return e.jsxs("svg",{width:n,height:n,viewBox:"0 0 24 24",fill:"none",style:{flexShrink:0},children:[e.jsx("circle",{cx:"12",cy:"12",r:"10",fill:"var(--color-common-surface-brand-subtlest)",stroke:"var(--color-primary-600)",strokeWidth:"1.5"}),e.jsx("path",{d:"M8 12.5l2.5 2.5L16 9.5",stroke:"var(--color-primary-600)",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]})}const t={name:"Icon",render:()=>{const n=Object.entries(a).map(([o,s])=>({key:Number(o),value:s,usage:x[Number(o)]})),r="90px 1fr 90px";return e.jsxs("div",{style:{maxWidth:700},children:[e.jsx(y,{title:"Icon",sub:"아이콘 크기(iconSize.<px>)예요. 항상 정사각형으로 사용해요."}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:r,gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:"2px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-1)"},children:["Size","Usage","Example"].map(o=>e.jsx("span",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-disabled)",textTransform:"uppercase",letterSpacing:"0.06em"},children:o},o))}),n.map(o=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:r,gap:"var(--spacing-4)",padding:"var(--spacing-3) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)",alignItems:"center"},children:[e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:[o.key," × ",o.key]}),e.jsxs("code",{style:{fontSize:11,color:"var(--color-common-text-disabled)",fontFamily:"monospace"},children:["iconSize[",o.key,"]"]})]}),e.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)"},children:o.usage}),e.jsx("div",{style:{display:"flex",justifyContent:"center"},children:e.jsx(u,{size:o.value})})]},o.key))]})}},i={name:"Playground",argTypes:{size:{control:"select",options:Object.keys(a).map(Number)}},args:{size:24},render:n=>{const{size:r}=n,o=a[r],s=["// TS 토큰으로 사용","import { iconSize } from '@/tokens/icon'",`width: iconSize[${r}], height: iconSize[${r}]  // ${o}`,"","// 또는 CSS 변수로 사용",`width: var(--icon-size-${r});`,`height: var(--icon-size-${r});`].join(`
`);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"var(--spacing-4)"},children:[e.jsx("div",{style:{padding:"var(--spacing-6)",background:"var(--color-common-surface-sunken)",border:"1px solid var(--color-common-stroke-default)",borderRadius:12,display:"flex",justifyContent:"center"},children:e.jsx(u,{size:o})}),e.jsxs("code",{style:{fontSize:13,color:"var(--color-common-text-subtle)",fontFamily:"monospace",background:"var(--color-common-surface-neutral-subtlest)",padding:"var(--spacing-1) var(--spacing-3)",borderRadius:6},children:["iconSize[",r,"] (",o,")"]}),e.jsx(f,{code:s})]})}};var c,l,d;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: 'Icon',
  render: () => {
    const rows = (Object.entries(iconSize) as [string, string][]).map(([key, value]) => ({
      key: Number(key) as IconSizeKey,
      value,
      usage: USAGE[Number(key) as IconSizeKey]
    }));
    const cols = '90px 1fr 90px';
    return <div style={{
      maxWidth: 700
    }}>\r
        <SectionHeading title="Icon" sub="아이콘 크기(iconSize.<px>)예요. 항상 정사각형으로 사용해요." />\r
\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: cols,
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2) 0',
        borderBottom: '2px solid var(--color-common-stroke-default)',
        marginBottom: 'var(--spacing-1)'
      }}>\r
          {['Size', 'Usage', 'Example'].map(h => <span key={h} style={{
          fontSize: 11,
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-common-text-disabled)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em'
        }}>{h}</span>)}\r
        </div>\r
        {rows.map(r => <div key={r.key} style={{
        display: 'grid',
        gridTemplateColumns: cols,
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-3) 0',
        borderBottom: '1px solid var(--color-common-surface-neutral-subtlest)',
        alignItems: 'center'
      }}>\r
            <div>\r
              <div style={{
            fontSize: 14,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)'
          }}>{r.key} × {r.key}</div>\r
              <code style={{
            fontSize: 11,
            color: 'var(--color-common-text-disabled)',
            fontFamily: 'monospace'
          }}>iconSize[{r.key}]</code>\r
            </div>\r
            <span style={{
          fontSize: 13,
          color: 'var(--color-common-text-subtle)'
        }}>{r.usage}</span>\r
            <div style={{
          display: 'flex',
          justifyContent: 'center'
        }}>\r
              <IconGlyph size={r.value} />\r
            </div>\r
          </div>)}\r
      </div>;
  }
}`,...(d=(l=t.parameters)==null?void 0:l.docs)==null?void 0:d.source}}};var m,p,g;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Playground',
  argTypes: {
    size: {
      control: 'select',
      options: Object.keys(iconSize).map(Number)
    }
  },
  args: {
    size: 24
  },
  render: args => {
    const {
      size
    } = args as unknown as {
      size: IconSizeKey;
    };
    const value = iconSize[size];
    const code = ['// TS 토큰으로 사용', "import { iconSize } from '@/tokens/icon'", \`width: iconSize[\${size}], height: iconSize[\${size}]  // \${value}\`, '', '// 또는 CSS 변수로 사용', \`width: var(--icon-size-\${size});\`, \`height: var(--icon-size-\${size});\`].join('\\n');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--spacing-4)'
    }}>\r
        <div style={{
        padding: 'var(--spacing-6)',
        background: 'var(--color-common-surface-sunken)',
        border: '1px solid var(--color-common-stroke-default)',
        borderRadius: 12,
        display: 'flex',
        justifyContent: 'center'
      }}>\r
          <IconGlyph size={value} />\r
        </div>\r
        <code style={{
        fontSize: 13,
        color: 'var(--color-common-text-subtle)',
        fontFamily: 'monospace',
        background: 'var(--color-common-surface-neutral-subtlest)',
        padding: 'var(--spacing-1) var(--spacing-3)',
        borderRadius: 6
      }}>\r
          iconSize[{size}] ({value})\r
        </code>\r
        <CopyableCode code={code} />\r
      </div>;
  }
}`,...(g=(p=i.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};const k=["Icon","Playground"];export{t as Icon,i as Playground,k as __namedExportsOrder,S as default};
