import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{T as t}from"./Typography.js";import{l as d,t as h,f as b,a as F,b as _}from"./typography-CmdbCWAc.js";const f=["display","title-xl","title-l","title-m","title-s","body-xl","body-l","body-m","body-s","caption-l","caption-m","caption-s","tiny-l","tiny-m","tiny-s"],J={title:"파운데이션/Typography",component:t,parameters:{layout:"padded",docs:{description:{component:"디자인 시스템의 타이포그래피 스케일이에요. Display → Title(XL/L/M/S) → Body(XL/L/M/S) → Caption(L/M/S) → Tiny(L/M/S) 15단계 Level 체계이며, Pretendard 폰트 기반이에요. 토큰명은 typography/&lt;level&gt;/&lt;weight&gt;/&lt;auto|reading&gt; 형식(src/tokens/typography.ts)을 그대로 따라요."}}},tags:["autodocs"],argTypes:{level:{control:"select",options:f},weight:{control:"select",options:["regular","medium","bold"]},reading:{control:"boolean"},overline:{control:"boolean"},monospace:{control:"boolean"},color:{control:"select",options:["default","muted","primary","success","warning","danger"]},align:{control:"select",options:["left","center","right"]},truncate:{control:"boolean"},children:{control:"text"}}},p={args:{level:"body-m",children:"안녕하세요. 디자인 시스템입니다."}},c={name:"Type Scale",render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-6)"},children:f.map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:"var(--spacing-4)",borderBottom:"1px solid var(--color-common-stroke-default)",paddingBottom:"var(--spacing-4)"},children:[e.jsx("span",{style:{fontSize:12,color:"var(--color-common-text-disabled)",minWidth:72,fontFamily:"monospace"},children:n}),e.jsx(t,{level:n,children:"제목·본문 텍스트 Sample 가나다라"})]},n))})},x=n=>n.replace("-","/"),P="보험 계약은 청약과 승낙으로 성립하고, 첫 보험료를 낸 날부터 보장이 시작돼요. 계약 후 30일 안에는 청약을 철회할 수 있고, 이미 낸 보험료는 3일 안에 돌려드려요.",G=["title-s","body-xl","body-l","body-m","body-s","caption-l","caption-m","caption-s"],l={fontSize:12,color:"var(--color-common-text-subtlest)"},u={fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace"};function O(n,o,a){const r=d[o],i=`${n}px${r.multiply!=null?` × ${r.multiply}`:""}${r.add?` + ${r.add}`:""}`,s=_(n,r);return s===a?`${i} = ${a}px`:`${i} = ${s}px → ${a}px 고정`}function V({lineHeight:n,children:o}){return e.jsx("div",{style:{backgroundImage:`repeating-linear-gradient(to bottom, var(--color-common-surface-neutral-subtle) 0 ${n}px, transparent ${n}px ${n*2}px)`,wordBreak:"keep-all"},children:o})}const g={name:"Auto vs Reading 행간",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-6)",maxWidth:960,wordBreak:"keep-all"},children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-4)"},children:[["auto","기본 행간","버튼 · 라벨 · 제목 · 표처럼 한두 줄로 끝나는 UI 글자"],["reading","긴 글 행간","약관 · 안내문 · 설명 문단처럼 여러 줄로 읽는 글"]].map(([n,o,a])=>e.jsxs("div",{style:{padding:"var(--spacing-4)",borderRadius:12,background:"var(--color-common-surface-page)",border:"1px solid var(--color-common-stroke-default)"},children:[e.jsxs(t,{level:"body-m",weight:"bold",children:[n," · ",o]}),e.jsx("div",{style:{...l,marginTop:"var(--spacing-1-5)"},children:a}),e.jsxs("div",{style:{...l,...u,marginTop:"var(--spacing-2)",color:"var(--color-common-text-brand)"},children:["행간 = 글자 크기",d[n].multiply!=null?` × ${d[n].multiply}`:"",d[n].add?` + ${d[n].add}px`:""]})]},n))}),G.map(n=>{const o=h[`${x(n)}/regular/auto`],a=h[`${x(n)}/regular/reading`],r=o.px.fontSize;return e.jsxs("section",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-3)",paddingBottom:"var(--spacing-6)",borderBottom:"1px solid var(--color-common-stroke-default)"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:"var(--spacing-2)"},children:[e.jsx(t,{level:"body-m",weight:"bold",children:n}),e.jsxs("span",{style:l,children:[r,"px · ",o.fontSize]})]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-8)"},children:[["auto",o],["reading",a]].map(([i,s])=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-2)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:"var(--spacing-2)"},children:[e.jsxs("span",{style:{...l,fontWeight:"var(--font-weight-bold)",color:i==="reading"?"var(--color-common-text-brand)":"var(--color-common-text-subtle)"},children:[i," · 행간 ",s.px.lineHeight,"px ",e.jsxs("span",{style:{fontWeight:"var(--font-weight-regular)"},children:["(",s.lineHeight,")"]})]}),e.jsx("span",{style:{...l,...u},children:O(r,i,s.px.lineHeight)})]}),e.jsx(V,{lineHeight:s.px.lineHeight,children:e.jsx(t,{level:n,reading:i==="reading",weight:"regular",children:P})})]},i))})]},n)}),e.jsx("div",{style:l,children:"줄마다 깔린 옅은 띠 하나가 한 줄의 높이(행간)예요. reading 쪽 띠가 더 높아서 줄 사이가 넉넉해요."})]})},N="보험료 Aa 123",U="보험료 Aa",m={name:"굵기 세트 (Regular · Medium · Bold)",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)",maxWidth:1080},children:[e.jsx("div",{style:l,children:"모든 level이 Regular · Medium · Bold 세 굵기를 세트로 가져요. 같은 줄에서 굵기만 바꿔 비교해 보세요."}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{borderCollapse:"collapse",width:"100%",whiteSpace:"nowrap"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{...l,textAlign:"left",padding:"var(--spacing-2) var(--spacing-3)",fontWeight:"var(--font-weight-medium)"},children:"level"}),b.map(n=>e.jsxs("th",{style:{...l,textAlign:"left",padding:"var(--spacing-2) var(--spacing-3)",fontWeight:"var(--font-weight-medium)"},children:[e.jsx("span",{style:{fontWeight:`var(--font-weight-${n})`,color:"var(--color-common-text-default)",fontSize:13},children:n[0].toUpperCase()+n.slice(1)})," ",e.jsx("span",{style:u,children:F[n]})]},n))]})}),e.jsx("tbody",{children:f.map(n=>{const o=h[`${x(n)}/regular/auto`],a=o.px.fontSize;return e.jsxs("tr",{style:{borderTop:"1px solid var(--color-common-stroke-default)"},children:[e.jsxs("td",{style:{padding:"var(--spacing-3)",verticalAlign:"middle"},children:[e.jsx("div",{style:{fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:n}),e.jsxs("div",{style:l,children:[a,"px · ",o.fontSize]})]}),b.map(r=>e.jsx("td",{style:{padding:"var(--spacing-3)",verticalAlign:"middle"},children:e.jsx(t,{level:n,weight:r,children:a>=30?U:N})},r))]},n)})})]})})]})},y={name:"Overline / Monospace",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:"var(--spacing-4)"},children:[e.jsx("span",{style:{fontSize:12,color:"var(--color-common-text-disabled)",minWidth:72,fontFamily:"monospace"},children:"overline"}),e.jsx(t,{level:"caption-s",overline:!0,color:"primary",children:"Design System"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:"var(--spacing-4)"},children:[e.jsx("span",{style:{fontSize:12,color:"var(--color-common-text-disabled)",minWidth:72,fontFamily:"monospace"},children:"monospace"}),e.jsx(t,{level:"body-s",monospace:!0,children:"const greeting = 'Hello World'"})]})]})},v={args:{level:"title-xl",color:"muted"},name:"Colors",render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-3)"},children:["default","muted","primary","success","warning","danger"].map(n=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"var(--spacing-4)"},children:[e.jsx("span",{style:{fontSize:12,color:"var(--color-common-text-disabled)",minWidth:80,fontFamily:"monospace"},children:n}),e.jsx(t,{level:"body-m",color:n,children:"색상 샘플 텍스트 Color Sample Text"})]},n))})};var S,j,T;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    level: 'body-m',
    children: '안녕하세요. 디자인 시스템입니다.'
  }
}`,...(T=(j=p.parameters)==null?void 0:j.docs)==null?void 0:T.source}}};var w,W,L;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Type Scale',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-6)'
  }}>\r
      {LEVELS.map(lv => <div key={lv} style={{
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--spacing-4)',
      borderBottom: '1px solid var(--color-common-stroke-default)',
      paddingBottom: 'var(--spacing-4)'
    }}>\r
          <span style={{
        fontSize: 12,
        color: 'var(--color-common-text-disabled)',
        minWidth: 72,
        fontFamily: 'monospace'
      }}>{lv}</span>\r
          <Typography level={lv}>제목·본문 텍스트 Sample 가나다라</Typography>\r
        </div>)}\r
    </div>
}`,...(L=(W=c.parameters)==null?void 0:W.docs)==null?void 0:L.source}}};var z,E,k;g.parameters={...g.parameters,docs:{...(z=g.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Auto vs Reading 행간',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-6)',
    maxWidth: 960,
    wordBreak: 'keep-all'
  }}>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--spacing-4)'
    }}>\r
        {([['auto', '기본 행간', '버튼 · 라벨 · 제목 · 표처럼 한두 줄로 끝나는 UI 글자'], ['reading', '긴 글 행간', '약관 · 안내문 · 설명 문단처럼 여러 줄로 읽는 글']] as const).map(([mode, title, desc]) => <div key={mode} style={{
        padding: 'var(--spacing-4)',
        borderRadius: 12,
        background: 'var(--color-common-surface-page)',
        border: '1px solid var(--color-common-stroke-default)'
      }}>\r
            <Typography level="body-m" weight="bold">{mode} · {title}</Typography>\r
            <div style={{
          ...note,
          marginTop: 'var(--spacing-1-5)'
        }}>{desc}</div>\r
            <div style={{
          ...note,
          ...mono,
          marginTop: 'var(--spacing-2)',
          color: 'var(--color-common-text-brand)'
        }}>\r
              행간 = 글자 크기{lineHeightFormula[mode].multiply != null ? \` × \${lineHeightFormula[mode].multiply}\` : ''}\r
              {lineHeightFormula[mode].add ? \` + \${lineHeightFormula[mode].add}px\` : ''}\r
            </div>\r
          </div>)}\r
      </div>\r
\r
      {READING_LEVELS.map(lv => {
      const auto = typography[\`\${levelPath(lv)}/regular/auto\` as TypographyStyleKey];
      const reading = typography[\`\${levelPath(lv)}/regular/reading\` as TypographyStyleKey];
      const size = auto.px.fontSize;
      return <section key={lv} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-3)',
        paddingBottom: 'var(--spacing-6)',
        borderBottom: '1px solid var(--color-common-stroke-default)'
      }}>\r
            <div style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 'var(--spacing-2)'
        }}>\r
              <Typography level="body-m" weight="bold">{lv}</Typography>\r
              <span style={note}>{size}px · {auto.fontSize}</span>\r
            </div>\r
            <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--spacing-8)'
        }}>\r
              {([['auto', auto], ['reading', reading]] as const).map(([mode, s]) => <div key={mode} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-2)'
          }}>\r
                  <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 'var(--spacing-2)'
            }}>\r
                    <span style={{
                ...note,
                fontWeight: 'var(--font-weight-bold)',
                color: mode === 'reading' ? 'var(--color-common-text-brand)' : 'var(--color-common-text-subtle)'
              }}>\r
                      {mode} · 행간 {s.px.lineHeight}px <span style={{
                  fontWeight: 'var(--font-weight-regular)'
                }}>({s.lineHeight})</span>\r
                    </span>\r
                    <span style={{
                ...note,
                ...mono
              }}>{formulaText(size, mode, s.px.lineHeight)}</span>\r
                  </div>\r
                  <LineBands lineHeight={s.px.lineHeight}>\r
                    <Typography level={lv} reading={mode === 'reading'} weight="regular">{READING_SAMPLE}</Typography>\r
                  </LineBands>\r
                </div>)}\r
            </div>\r
          </section>;
    })}\r
      <div style={note}>줄마다 깔린 옅은 띠 하나가 한 줄의 높이(행간)예요. reading 쪽 띠가 더 높아서 줄 사이가 넉넉해요.</div>\r
    </div>
}`,...(k=(E=g.parameters)==null?void 0:E.docs)==null?void 0:k.source}}};var A,$,D;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: '굵기 세트 (Regular · Medium · Bold)',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)',
    maxWidth: 1080
  }}>\r
      <div style={note}>모든 level이 Regular · Medium · Bold 세 굵기를 세트로 가져요. 같은 줄에서 굵기만 바꿔 비교해 보세요.</div>\r
      <div style={{
      overflowX: 'auto'
    }}>\r
        <table style={{
        borderCollapse: 'collapse',
        width: '100%',
        whiteSpace: 'nowrap'
      }}>\r
          <thead>\r
            <tr>\r
              <th style={{
              ...note,
              textAlign: 'left',
              padding: 'var(--spacing-2) var(--spacing-3)',
              fontWeight: 'var(--font-weight-medium)'
            }}>level</th>\r
              {fontWeights.map(w => <th key={w} style={{
              ...note,
              textAlign: 'left',
              padding: 'var(--spacing-2) var(--spacing-3)',
              fontWeight: 'var(--font-weight-medium)'
            }}>\r
                  <span style={{
                fontWeight: \`var(--font-weight-\${w})\`,
                color: 'var(--color-common-text-default)',
                fontSize: 13
              }}>{w[0].toUpperCase() + w.slice(1)}</span>{' '}\r
                  <span style={mono}>{fontWeight[w]}</span>\r
                </th>)}\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {LEVELS.map(lv => {
            const t = typography[\`\${levelPath(lv)}/regular/auto\` as TypographyStyleKey];
            const size = t.px.fontSize;
            return <tr key={lv} style={{
              borderTop: '1px solid var(--color-common-stroke-default)'
            }}>\r
                  <td style={{
                padding: 'var(--spacing-3)',
                verticalAlign: 'middle'
              }}>\r
                    <div style={{
                  fontSize: 13,
                  fontWeight: 'var(--font-weight-bold)',
                  color: 'var(--color-common-text-default)'
                }}>{lv}</div>\r
                    <div style={note}>{size}px · {t.fontSize}</div>\r
                  </td>\r
                  {fontWeights.map(w => <td key={w} style={{
                padding: 'var(--spacing-3)',
                verticalAlign: 'middle'
              }}>\r
                      <Typography level={lv} weight={w}>{size >= 30 ? WEIGHT_SAMPLE_LARGE : WEIGHT_SAMPLE}</Typography>\r
                    </td>)}\r
                </tr>;
          })}\r
          </tbody>\r
        </table>\r
      </div>\r
    </div>
}`,...(D=($=m.parameters)==null?void 0:$.docs)==null?void 0:D.source}}};var H,I,M;y.parameters={...y.parameters,docs:{...(H=y.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Overline / Monospace',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-4)'
  }}>\r
      <div style={{
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--spacing-4)'
    }}>\r
        <span style={{
        fontSize: 12,
        color: 'var(--color-common-text-disabled)',
        minWidth: 72,
        fontFamily: 'monospace'
      }}>overline</span>\r
        <Typography level="caption-s" overline color="primary">Design System</Typography>\r
      </div>\r
      <div style={{
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--spacing-4)'
    }}>\r
        <span style={{
        fontSize: 12,
        color: 'var(--color-common-text-disabled)',
        minWidth: 72,
        fontFamily: 'monospace'
      }}>monospace</span>\r
        <Typography level="body-s" monospace>const greeting = 'Hello World'</Typography>\r
      </div>\r
    </div>
}`,...(M=(I=y.parameters)==null?void 0:I.docs)==null?void 0:M.source}}};var B,R,C;v.parameters={...v.parameters,docs:{...(B=v.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    level: 'title-xl',
    color: 'muted'
  },
  name: 'Colors',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--spacing-3)'
  }}>\r
      {(['default', 'muted', 'primary', 'success', 'warning', 'danger'] as const).map(color => <div key={color} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--spacing-4)'
    }}>\r
          <span style={{
        fontSize: 12,
        color: 'var(--color-common-text-disabled)',
        minWidth: 80,
        fontFamily: 'monospace'
      }}>{color}</span>\r
          <Typography level="body-m" color={color}>색상 샘플 텍스트 Color Sample Text</Typography>\r
        </div>)}\r
    </div>
}`,...(C=(R=v.parameters)==null?void 0:R.docs)==null?void 0:C.source}}};const Q=["Default","TypeScale","ReadingLineHeight","Weights","OverlineAndMonospace","Colors"];export{v as Colors,p as Default,y as OverlineAndMonospace,g as ReadingLineHeight,c as TypeScale,m as Weights,Q as __namedExportsOrder,J as default};
