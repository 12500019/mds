import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as b}from"./index-BSnFy17d.js";import{g as l}from"./spacing-CPvXpmY8.js";const R={title:"파운데이션/Gap",parameters:{layout:"padded",docs:{description:{component:"MDS 요소 간 간격(Space / Gap) 시스템. Level 스케일(gap.<level>.<size>)이 기준이에요."}}}};function j({title:r,sub:t}){return e.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[e.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:r}),e.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:t})]})}function S({code:r}){const[t,a]=b.useState(!1);return e.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:360},children:[e.jsx("pre",{style:{background:"var(--color-common-text-default)",color:"var(--color-common-stroke-default)",fontSize:12,fontFamily:"monospace",padding:"var(--spacing-3-5) var(--spacing-12) var(--spacing-3-5) var(--spacing-3-5)",borderRadius:8,overflowX:"auto",margin:0,lineHeight:1.7,whiteSpace:"pre"},children:r}),e.jsx("button",{onClick:()=>{navigator.clipboard.writeText(r),a(!0),setTimeout(()=>a(!1),1500)},style:{position:"absolute",top:8,right:8,background:t?"var(--color-success-base)":"var(--color-common-text-subtle)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:6,padding:"var(--spacing-1) var(--spacing-2)",fontSize:11,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:t?"복사됨":"복사"})]})}function i({value:r,width:t,cols:a,height:o=36,vertical:n=!1}){return e.jsx("div",{style:{width:t,display:n?"flex":"grid",flexDirection:n?"column":void 0,gridTemplateColumns:n?void 0:`repeat(${a}, 1fr)`,gap:r},children:Array.from({length:a}).map((d,s)=>e.jsx("div",{style:{height:o,background:s%2===0?"var(--color-common-surface-brand-subtle)":"var(--color-common-surface-brand-subtlest)",borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,color:"var(--color-primary-600)",fontWeight:"var(--font-weight-bold)"},children:n?`섹션 ${s+1}`:s+1},s))})}function z(r,t){const a=l[r];if(a[t])return{value:a[t],resolvedSize:t};const o=Object.keys(a)[0];return{value:a[o],resolvedSize:o}}function G(r){return r<=8?8:r<=16?6:r<=32?4:r<=48?3:2}function k({level:r,size:t}){const{value:a,resolvedSize:o}=z(r,t),n=o!==t,d=`--gap-${r}-${o}`,s=r==="xl",y=s?3:G(parseFloat(a)||0),h=["// TS 토큰으로 사용","import { gap } from '@/tokens/spacing'",`gap: gap.${r}.${o}  // ${a}`,"","// 또는 CSS 변수로 사용",`gap: var(${d});`].join(`
`);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"var(--spacing-4)"},children:[e.jsx("div",{style:{padding:"var(--spacing-6)",background:"var(--color-common-surface-sunken)",border:"1px solid var(--color-common-stroke-default)",borderRadius:12,display:"flex",justifyContent:"center"},children:e.jsx(i,{value:a,width:s?280:400,cols:y,height:s?44:40,vertical:s})}),e.jsxs("code",{style:{fontSize:13,color:"var(--color-common-text-subtle)",fontFamily:"monospace",background:"var(--color-common-surface-neutral-subtlest)",padding:"var(--spacing-1) var(--spacing-3)",borderRadius:6},children:["gap.",r,".",o," (",a,")"]}),e.jsx(S,{code:h}),n&&e.jsxs("span",{style:{fontSize:12,color:"var(--color-primary-800)",background:"var(--color-common-surface-brand-subtlest)",padding:"var(--spacing-1) var(--spacing-2-5)",borderRadius:6},children:["gap.",r,".",t,"는 없어서 ",o,"로 대체했어요."]})]})}const c={name:"Gap",render:()=>{const r={s:{usage:"컴포넌트 내 객체, Chip 또는 Tag 내부 간격에 사용하는 작은 크기",apply:"버튼, Chip, 테이블",example:e.jsx(i,{value:l.s.medium,width:90,cols:2,height:24})},m:{usage:"가장 많이 사용되는 범주로 다양한 상황에서 사용",apply:"인풋, CTA, 리스트, 버튼",example:e.jsx(i,{value:l.m.medium,width:90,cols:2,height:24})},l:{usage:"대형 컴포넌트 내 좌우 간격이나 정보 구분 간격으로 사용",apply:"컨텐츠, 모달 팝업, 바텀시트",example:e.jsx(i,{value:l.l.medium,width:90,cols:2,height:24})},xl:{usage:"가장 큰 크기로 컨텐츠 페이지 내 섹션 간 간격에 주로 사용",apply:"컨텐츠, 네비게이션 바",example:e.jsx(i,{value:l.xl.small,width:70,cols:2,height:16,vertical:!0})}},t=Object.entries(l).map(([o,n])=>({level:o,entries:Object.entries(n),...r[o]})),a="52px 150px 1.1fr 1.6fr 1.6fr 130px";return e.jsxs("div",{style:{maxWidth:1080},children:[e.jsx(j,{title:"Gap",sub:"요소 사이의 간격(Space / Gap)이에요. Level 스케일(gap.<level>.<size>)이 기준이에요."}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:a,gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:"2px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-1)"},children:["Level","Spacing","Token","Usage","Apply components","Example"].map(o=>e.jsx("span",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-disabled)",textTransform:"uppercase",letterSpacing:"0.06em"},children:o},o))}),t.map(o=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:a,gap:"var(--spacing-4)",padding:"var(--spacing-3-5) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)",alignItems:"center"},children:[e.jsx("span",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:o.level.toUpperCase()}),e.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)"},children:o.entries.map(([,n])=>n).join(" / ")}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-1)"},children:o.entries.map(([n])=>e.jsxs("code",{style:{display:"inline-block",fontFamily:"monospace",fontSize:12,color:"var(--color-common-text-information)",background:"var(--color-common-surface-information-subtle)",borderRadius:6,padding:"var(--spacing-0-5) var(--spacing-2)",width:"fit-content"},children:["gap.",o.level,".",n]},n))}),e.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)",lineHeight:1.5},children:o.usage}),e.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)",lineHeight:1.5},children:o.apply}),e.jsx("div",{style:{display:"flex",justifyContent:"center"},children:o.example})]},o.level))]})}},p={name:"Playground",argTypes:{level:{control:"select",options:["s","m","l","xl"]},size:{control:"select",options:["small","medium","large"]}},args:{level:"m",size:"medium"},render:r=>{const{level:t,size:a}=r;return e.jsx(k,{level:t,size:a})}};var m,g,u;c.parameters={...c.parameters,docs:{...(m=c.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Gap',
  render: () => {
    const LEVEL_META: Record<GapLevel, {
      usage: string;
      apply: string;
      example: React.ReactNode;
    }> = {
      s: {
        usage: '컴포넌트 내 객체, Chip 또는 Tag 내부 간격에 사용하는 작은 크기',
        apply: '버튼, Chip, 테이블',
        example: <GapGrid value={gap.s.medium} width={90} cols={2} height={24} />
      },
      m: {
        usage: '가장 많이 사용되는 범주로 다양한 상황에서 사용',
        apply: '인풋, CTA, 리스트, 버튼',
        example: <GapGrid value={gap.m.medium} width={90} cols={2} height={24} />
      },
      l: {
        usage: '대형 컴포넌트 내 좌우 간격이나 정보 구분 간격으로 사용',
        apply: '컨텐츠, 모달 팝업, 바텀시트',
        example: <GapGrid value={gap.l.medium} width={90} cols={2} height={24} />
      },
      xl: {
        usage: '가장 큰 크기로 컨텐츠 페이지 내 섹션 간 간격에 주로 사용',
        apply: '컨텐츠, 네비게이션 바',
        example: <GapGrid value={gap.xl.small} width={70} cols={2} height={16} vertical />
      }
    };
    const levelRows = (Object.entries(gap) as [GapLevel, Record<string, string>][]).map(([level, sizes]) => ({
      level,
      entries: Object.entries(sizes) as [string, string][],
      ...LEVEL_META[level]
    }));
    const cols = '52px 150px 1.1fr 1.6fr 1.6fr 130px';
    return <div style={{
      maxWidth: 1080
    }}>\r
        <SectionHeading title="Gap" sub="요소 사이의 간격(Space / Gap)이에요. Level 스케일(gap.<level>.<size>)이 기준이에요." />\r
\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: cols,
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2) 0',
        borderBottom: '2px solid var(--color-common-stroke-default)',
        marginBottom: 'var(--spacing-1)'
      }}>\r
          {['Level', 'Spacing', 'Token', 'Usage', 'Apply components', 'Example'].map(h => <span key={h} style={{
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
                  gap.{r.level}.{size}\r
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
}`,...(u=(g=c.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var v,f,x;p.parameters={...p.parameters,docs:{...(v=p.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Playground',
  argTypes: {
    level: {
      control: 'select',
      options: ['s', 'm', 'l', 'xl']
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
      level: GapLevel;
      size: GapSize;
    };
    return <GapPlayground level={level} size={size} />;
  }
}`,...(x=(f=p.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};const E=["Gap","Playground"];export{c as Gap,p as Playground,E as __namedExportsOrder,R as default};
