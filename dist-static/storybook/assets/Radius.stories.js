import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as x}from"./index-BSnFy17d.js";import{r as n}from"./spacing-CPvXpmY8.js";const k={title:"파운데이션/Radius",parameters:{layout:"padded",docs:{description:{component:"MDS 모서리 반경(Radius) 시스템. Level 스케일(radius.<level>.<size>)이 기준이에요."}}}};function b({title:r,sub:a}){return e.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[e.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:r}),e.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:a})]})}function y({code:r}){const[a,t]=x.useState(!1);return e.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:360},children:[e.jsx("pre",{style:{background:"var(--color-common-text-default)",color:"var(--color-common-stroke-default)",fontSize:12,fontFamily:"monospace",padding:"var(--spacing-3-5) var(--spacing-12) var(--spacing-3-5) var(--spacing-3-5)",borderRadius:8,overflowX:"auto",margin:0,lineHeight:1.7,whiteSpace:"pre"},children:r}),e.jsx("button",{onClick:()=>{navigator.clipboard.writeText(r),t(!0),setTimeout(()=>t(!1),1500)},style:{position:"absolute",top:8,right:8,background:a?"var(--color-success-base)":"var(--color-common-text-subtle)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:6,padding:"var(--spacing-1) var(--spacing-2)",fontSize:11,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:a?"복사됨":"복사"})]})}function h(r,a){const t=n[r];if(t[a])return{value:t[a],resolvedSize:a};const o=Object.keys(t)[0];return{value:t[o],resolvedSize:o}}function S({level:r,size:a}){const{value:t,resolvedSize:o}=h(r,a),s=o!==a,v=`--radius-${r}-${o}`,f=["// TS 토큰으로 사용","import { radius } from '@/tokens/spacing'",`borderRadius: radius.${r}.${o}  // ${t}`,"","// 또는 CSS 변수로 사용",`border-radius: var(${v});`].join(`
`);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"var(--spacing-4)"},children:[e.jsx("div",{style:{width:180,height:180,background:"linear-gradient(135deg, var(--color-common-surface-brand-subtle) 0%, var(--color-primary-600) 100%)",borderRadius:t,display:"flex",alignItems:"center",justifyContent:"center",color:"var(--color-common-text-inverse)",fontWeight:"var(--font-weight-bold)",fontSize:22,transition:"border-radius 0.15s ease"},children:t}),e.jsxs("code",{style:{fontSize:13,color:"var(--color-common-text-subtle)",fontFamily:"monospace",background:"var(--color-common-surface-neutral-subtlest)",padding:"var(--spacing-1) var(--spacing-3)",borderRadius:6},children:["radius.",r,".",o]}),e.jsx(y,{code:f}),s&&e.jsxs("span",{style:{fontSize:12,color:"var(--color-primary-800)",background:"var(--color-common-surface-brand-subtlest)",padding:"var(--spacing-1) var(--spacing-2-5)",borderRadius:6},children:["radius.",r,".",a,"는 없어서 ",o,"로 대체했어요."]})]})}const i={name:"Radius",render:()=>{const r={xs:{usage:"가장 작은 크기로 뱃지, 소형 상태 표시 박스 등에 사용",apply:"프로그레스 바, 뱃지, 체크박스",example:e.jsx("span",{style:{display:"inline-block",background:"var(--color-common-surface-brand-subtlest)",color:"var(--color-primary-600)",fontSize:11,fontWeight:"var(--font-weight-bold)",padding:"var(--spacing-0-5) var(--spacing-2)",borderRadius:n.xs.medium},children:"NEW"})},s:{usage:"작은 컴포넌트에 사용",apply:"썸네일, 드롭다운 리스트, 검색 입력창, 버튼",example:e.jsx("button",{style:{background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",border:"none",padding:"var(--spacing-1-5) var(--spacing-4)",fontSize:12,fontWeight:"var(--font-weight-bold)",borderRadius:n.s.medium,cursor:"default"},children:"버튼"})},m:{usage:"기본이 되는 값으로 주로 버튼, 인풋에 사용",apply:"버튼, 인풋, 토스트 메시지, 콘텐츠 컨테이너, 카드, 배너, 비주얼 강조",example:e.jsx("div",{style:{width:88,padding:"var(--spacing-2-5) var(--spacing-3)",background:"var(--color-common-surface-page)",border:"1px solid var(--color-common-stroke-default)",borderRadius:n.m.medium,boxShadow:"0 1px 3px rgba(0,0,0,0.06)"},children:e.jsx("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:"카드"})})},l:{usage:"큰 컴포넌트에 사용",apply:"바텀시트 상단, 팝업 모달",example:e.jsx("div",{style:{width:96,height:44,background:"var(--color-common-surface-page)",border:"1px solid var(--color-common-stroke-default)",borderTopLeftRadius:n.l.small,borderTopRightRadius:n.l.small,boxShadow:"0 -2px 10px rgba(0,0,0,0.08)",display:"flex",justifyContent:"center",paddingTop:"var(--spacing-2)"},children:e.jsx("div",{style:{width:28,height:4,background:"var(--color-common-stroke-default)",borderRadius:999}})})},xl:{usage:"가장 큰 크기로 온전한 원 형태를 적용하는 경우에 사용",apply:"프로필, 아바타, 버튼",example:e.jsx("div",{style:{width:44,height:44,background:"linear-gradient(135deg, var(--color-common-surface-brand-subtle) 0%, var(--color-primary-600) 100%)",borderRadius:n.xl.small,display:"flex",alignItems:"center",justifyContent:"center",color:"var(--color-common-text-inverse)",fontWeight:"var(--font-weight-bold)",fontSize:14},children:"M"})}},a=Object.entries(n).map(([o,s])=>({level:o,entries:Object.entries(s),...r[o]})),t="52px 130px 1.1fr 1.6fr 1.6fr 110px";return e.jsxs("div",{style:{maxWidth:1080},children:[e.jsx(b,{title:"Radius",sub:"컴포넌트의 모서리 곡률이에요. Level 스케일(radius.<level>.<size>)이 기준이에요."}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:t,gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:"2px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-1)"},children:["Level","Radius Size","Token","Usage","Apply components","Example"].map(o=>e.jsx("span",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-disabled)",textTransform:"uppercase",letterSpacing:"0.06em"},children:o},o))}),a.map(o=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:t,gap:"var(--spacing-4)",padding:"var(--spacing-3-5) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:o.level.toUpperCase()}),e.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)"},children:o.entries.map(([,s])=>s).join(" / ")}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-1)"},children:o.entries.map(([s])=>e.jsxs("code",{style:{display:"inline-block",fontFamily:"monospace",fontSize:12,color:"var(--color-common-text-information)",background:"var(--color-common-surface-information-subtle)",borderRadius:6,padding:"var(--spacing-0-5) var(--spacing-2)",width:"fit-content"},children:["radius.",o.level,".",s]},s))}),e.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)",lineHeight:1.5},children:o.usage}),e.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)",lineHeight:1.5},children:o.apply}),e.jsx("div",{style:{display:"flex",justifyContent:"center"},children:o.example})]},o.level))]})}},l={name:"Playground",argTypes:{level:{control:"select",options:["xs","s","m","l","xl"]},size:{control:"select",options:["small","medium","large"]}},args:{level:"m",size:"medium"},render:r=>{const{level:a,size:t}=r;return e.jsx(S,{level:a,size:t})}};var d,c,p;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Radius',
  render: () => {
    const LEVEL_META: Record<keyof typeof radius, {
      usage: string;
      apply: string;
      example: React.ReactNode;
    }> = {
      xs: {
        usage: '가장 작은 크기로 뱃지, 소형 상태 표시 박스 등에 사용',
        apply: '프로그레스 바, 뱃지, 체크박스',
        example: <span style={{
          display: 'inline-block',
          background: 'var(--color-common-surface-brand-subtlest)',
          color: 'var(--color-primary-600)',
          fontSize: 11,
          fontWeight: 'var(--font-weight-bold)',
          padding: 'var(--spacing-0-5) var(--spacing-2)',
          borderRadius: radius.xs.medium
        }}>\r
            NEW\r
          </span>
      },
      s: {
        usage: '작은 컴포넌트에 사용',
        apply: '썸네일, 드롭다운 리스트, 검색 입력창, 버튼',
        example: <button style={{
          background: 'var(--color-primary-600)',
          color: 'var(--color-common-text-inverse)',
          border: 'none',
          padding: 'var(--spacing-1-5) var(--spacing-4)',
          fontSize: 12,
          fontWeight: 'var(--font-weight-bold)',
          borderRadius: radius.s.medium,
          cursor: 'default'
        }}>\r
            버튼\r
          </button>
      },
      m: {
        usage: '기본이 되는 값으로 주로 버튼, 인풋에 사용',
        apply: '버튼, 인풋, 토스트 메시지, 콘텐츠 컨테이너, 카드, 배너, 비주얼 강조',
        example: <div style={{
          width: 88,
          padding: 'var(--spacing-2-5) var(--spacing-3)',
          background: 'var(--color-common-surface-page)',
          border: '1px solid var(--color-common-stroke-default)',
          borderRadius: radius.m.medium,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)'
        }}>\r
            <div style={{
            fontSize: 11,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)'
          }}>카드</div>\r
          </div>
      },
      l: {
        usage: '큰 컴포넌트에 사용',
        apply: '바텀시트 상단, 팝업 모달',
        example: <div style={{
          width: 96,
          height: 44,
          background: 'var(--color-common-surface-page)',
          border: '1px solid var(--color-common-stroke-default)',
          borderTopLeftRadius: radius.l.small,
          borderTopRightRadius: radius.l.small,
          boxShadow: '0 -2px 10px rgba(0,0,0,0.08)',
          display: 'flex',
          justifyContent: 'center',
          paddingTop: 'var(--spacing-2)'
        }}>\r
            <div style={{
            width: 28,
            height: 4,
            background: 'var(--color-common-stroke-default)',
            borderRadius: 999
          }} />\r
          </div>
      },
      xl: {
        usage: '가장 큰 크기로 온전한 원 형태를 적용하는 경우에 사용',
        apply: '프로필, 아바타, 버튼',
        example: <div style={{
          width: 44,
          height: 44,
          background: 'linear-gradient(135deg, var(--color-common-surface-brand-subtle) 0%, var(--color-primary-600) 100%)',
          borderRadius: radius.xl.small,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-common-text-inverse)',
          fontWeight: 'var(--font-weight-bold)',
          fontSize: 14
        }}>\r
            M\r
          </div>
      }
    };
    const levelRows = (Object.entries(radius) as [keyof typeof radius, Record<string, string>][]).map(([level, sizes]) => ({
      level,
      entries: Object.entries(sizes) as [string, string][],
      ...LEVEL_META[level]
    }));
    const cols = '52px 130px 1.1fr 1.6fr 1.6fr 110px';
    return <div style={{
      maxWidth: 1080
    }}>\r
        <SectionHeading title="Radius" sub="컴포넌트의 모서리 곡률이에요. Level 스케일(radius.<level>.<size>)이 기준이에요." />\r
\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: cols,
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2) 0',
        borderBottom: '2px solid var(--color-common-stroke-default)',
        marginBottom: 'var(--spacing-1)'
      }}>\r
          {['Level', 'Radius Size', 'Token', 'Usage', 'Apply components', 'Example'].map(h => <span key={h} style={{
          fontSize: 11,
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-common-text-disabled)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em'
        }}>{h}</span>)}\r
        </div>\r
        {levelRows.map(r => <div key={r.level} style={{
        display: 'grid',
        gridTemplateColumns: cols,
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-3-5) 0',
        borderBottom: '1px solid var(--color-common-surface-neutral-subtlest)',
        alignItems: 'center'
      }}>\r
            <span style={{
          fontSize: 14,
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-common-text-default)'
        }}>{r.level.toUpperCase()}</span>\r
            <span style={{
          fontSize: 13,
          color: 'var(--color-common-text-subtle)'
        }}>{r.entries.map(([, v]) => v).join(' / ')}</span>\r
            <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-1)'
        }}>\r
              {r.entries.map(([size]) => <code key={size} style={{
            display: 'inline-block',
            fontFamily: 'monospace',
            fontSize: 12,
            color: 'var(--color-common-text-information)',
            background: 'var(--color-common-surface-information-subtle)',
            borderRadius: 6,
            padding: 'var(--spacing-0-5) var(--spacing-2)',
            width: 'fit-content'
          }}>\r
                  radius.{r.level}.{size}\r
                </code>)}\r
            </div>\r
            <span style={{
          fontSize: 13,
          color: 'var(--color-common-text-subtle)',
          lineHeight: 1.5
        }}>{r.usage}</span>\r
            <span style={{
          fontSize: 13,
          color: 'var(--color-common-text-subtle)',
          lineHeight: 1.5
        }}>{r.apply}</span>\r
            <div style={{
          display: 'flex',
          justifyContent: 'center'
        }}>{r.example}</div>\r
          </div>)}\r
      </div>;
  }
}`,...(p=(c=i.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,u,g;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Playground',
  argTypes: {
    level: {
      control: 'select',
      options: ['xs', 's', 'm', 'l', 'xl']
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large']
    }
  },
  args: {
    level: 'm',
    size: 'medium'
  },
  render: args => {
    const {
      level,
      size
    } = args as unknown as {
      level: RadiusLevel;
      size: RadiusSize;
    };
    return <RadiusPlayground level={level} size={size} />;
  }
}`,...(g=(u=l.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};const w=["Radius","Playground"];export{l as Playground,i as Radius,w as __namedExportsOrder,k as default};
