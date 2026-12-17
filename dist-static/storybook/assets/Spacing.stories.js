import{j as r}from"./jsx-runtime-BjG_zV1W.js";import{s as h,a as j,S as l,D as k}from"./spacing-CPvXpmY8.js";const C={title:"파운데이션/Spacing",parameters:{layout:"padded",docs:{description:{component:"MDS 간격(Spacing) 시스템. 4px 기반 그리드로 일관된 레이아웃을 구성해요."}}}};function c({title:o,sub:a}){return r.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[r.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:o}),r.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:a})]})}function y({children:o,type:a="info"}){const e={info:{bg:"var(--color-common-surface-information-subtle)",border:"var(--color-info-base)",color:"var(--color-common-text-information)"},warning:{bg:"var(--color-warning-light)",border:"var(--color-warning-base)",color:"var(--color-warning-dark)"},tip:{bg:"var(--color-success-light)",border:"var(--color-success-base)",color:"var(--color-success-dark)"}}[a];return r.jsx("div",{style:{background:e.bg,borderLeft:`4px solid ${e.border}`,borderRadius:"0 8px 8px 0",padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:e.color,lineHeight:1.6,marginBottom:"var(--spacing-6)"},children:o})}const s={name:"간격 스케일",render:()=>{const o=h.map(a=>[a,j[a]]);return r.jsxs("div",{style:{maxWidth:800},children:[r.jsx(c,{title:"Spacing Scale",sub:`기본 단위 ${l}px의 배수. margin·padding·gap은 이 스케일의 토큰만 써요 (npm run lint:spacing이 검사).`}),r.jsxs(y,{type:"info",children:["키는 기본 단위의 몇 배인지예요(",r.jsx("code",{children:"--spacing-4"})," = 4 × ",l,"px = 16px, ",r.jsx("code",{children:"--spacing-1-5"})," = 6px). 컴포넌트 내부 패딩은 ",r.jsx("strong",{children:"--spacing-3 ~ 4"}),", 컴포넌트 간 간격은 ",r.jsx("strong",{children:"--spacing-4 ~ 8"}),"을 권장해요. 간격을 정하지 않은 곳은 기본 간격 ",r.jsx("code",{children:"--spacing-default"}),"(--spacing-",k,")를 써요."]}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-0-5)",marginBottom:"var(--spacing-10)"},children:o.map(([a,e])=>{const n=parseInt(e);return r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"80px 1fr 80px",alignItems:"center",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)"},children:[r.jsxs("code",{style:{fontFamily:"monospace",fontSize:12,color:"var(--color-common-text-subtle)",background:"var(--color-common-surface-sunken)",padding:"var(--spacing-0-5) var(--spacing-1-5)",borderRadius:4,textAlign:"right"},children:["spacing[",a,"]"]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"var(--spacing-2)"},children:[r.jsx("div",{style:{width:Math.min(n*2,320),height:20,background:"linear-gradient(90deg, var(--color-primary-600) 0%, var(--color-common-surface-brand-default) 100%)",borderRadius:4,minWidth:n>0?4:0,transition:"width 0.2s"}}),n===0&&r.jsx("span",{style:{fontSize:11,color:"var(--color-common-stroke-default)"},children:"— 0px"})]}),r.jsx("div",{style:{textAlign:"right"},children:r.jsx("span",{style:{fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:e})})]},a)})}),r.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-4)"},children:"토큰 사용 가이드"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"var(--spacing-4)"},children:[{range:"spacing[1] — spacing[2]",desc:"아이콘 내부 패딩, 뱃지 여백, 인라인 요소 간격"},{range:"spacing[3] — spacing[4]",desc:"버튼, 인풋, 칩 내부 패딩"},{range:"spacing[4] — spacing[6]",desc:"카드, 패널 내부 패딩"},{range:"spacing[6] — spacing[8]",desc:"섹션 간 세로 간격"},{range:"spacing[8] — spacing[12]",desc:"페이지 레이아웃 패딩"},{range:"spacing[16]+",desc:"히어로 영역, 풀스크린 섹션 패딩"}].map(a=>r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:8,padding:"var(--spacing-3-5)",border:"1px solid var(--color-common-stroke-default)"},children:[r.jsx("code",{style:{fontFamily:"monospace",fontSize:11,color:"var(--color-primary-600)",fontWeight:"var(--font-weight-bold)"},children:a.range}),r.jsx("p",{style:{fontSize:13,color:"var(--color-common-text-subtle)",margin:"var(--spacing-1-5) 0 0",lineHeight:1.5},children:a.desc})]},a.range))})]})}},i={name:"그리드 시스템",render:()=>{const o=[{name:"Mobile",token:"xs",range:"< 640px",cols:4,gutter:"16px",margin:"16px"},{name:"Tablet",token:"sm",range:"640–1024px",cols:8,gutter:"20px",margin:"24px"},{name:"Desktop",token:"md",range:"1024–1440px",cols:12,gutter:"24px",margin:"40px"},{name:"Wide",token:"lg",range:"> 1440px",cols:12,gutter:"24px",margin:"auto (max 1440px)"}];return r.jsxs("div",{style:{maxWidth:800},children:[r.jsx(c,{title:"Grid System",sub:"반응형 레이아웃을 위한 컬럼 기반 그리드예요."}),r.jsxs(y,{type:"tip",children:["보험 업무 화면의 경우 복잡한 폼과 데이터 테이블이 많으므로, 데스크탑(12컬럼)에서 ",r.jsx("strong",{children:"콘텐츠 영역 8컬럼 + 사이드바 4컬럼"})," 레이아웃을 권장해요."]}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-6)"},children:o.map(a=>r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:12,padding:"var(--spacing-5)",border:"1px solid var(--color-common-stroke-default)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"120px 100px 80px 100px 1fr",gap:"var(--spacing-3)",alignItems:"center",marginBottom:"var(--spacing-3-5)",fontSize:12,color:"var(--color-common-text-subtlest)",fontWeight:"var(--font-weight-bold)",textTransform:"uppercase",letterSpacing:"0.05em"},children:[r.jsx("span",{children:a.name}),r.jsx("span",{children:a.range}),r.jsxs("span",{children:[a.cols,"컬럼"]}),r.jsxs("span",{children:["Gutter ",a.gutter]}),r.jsxs("span",{children:["Margin ",a.margin]})]}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${a.cols}, 1fr)`,gap:a.gutter},children:Array.from({length:a.cols}).map((e,n)=>r.jsx("div",{style:{height:36,background:n%2===0?"var(--color-common-surface-brand-subtle)":"var(--color-common-surface-brand-subtlest)",borderRadius:4,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"var(--color-primary-600)",fontWeight:"var(--font-weight-bold)"},children:n+1},n))})]},a.token))})]})}},t={name:"사용 가이드",render:()=>r.jsxs("div",{style:{maxWidth:800},children:[r.jsx(c,{title:"간격 사용 가이드",sub:"일관된 간격 사용을 위한 DO / DON'T 가이드."}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-5)"},children:[r.jsxs("div",{children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"var(--spacing-2)",marginBottom:"var(--spacing-3)"},children:[r.jsx("span",{style:{background:"var(--color-success-light)",color:"var(--color-success-dark)",borderRadius:6,padding:"var(--spacing-0-5) var(--spacing-2-5)",fontSize:12,fontWeight:"var(--font-weight-bold)"},children:"DO"}),r.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)",fontWeight:"var(--font-weight-medium)"},children:"토큰 값을 사용하세요"})]}),r.jsxs("div",{style:{background:"var(--color-common-text-default)",borderRadius:10,padding:"var(--spacing-4) var(--spacing-5)",fontFamily:"monospace",fontSize:12,color:"var(--color-common-stroke-default)",lineHeight:1.8},children:[r.jsx("span",{style:{color:"#86EFAC"},children:"// ✓ 토큰 임포트 후 사용"}),r.jsx("br",{}),r.jsx("span",{style:{color:"#C084FC"},children:"import"})," ","{"," spacing ","}"," ",r.jsx("span",{style:{color:"#C084FC"},children:"from"})," ",r.jsx("span",{style:{color:"#86EFAC"},children:"'@meritz/tokens'"}),r.jsx("br",{}),r.jsx("br",{}),"padding: spacing[",r.jsx("span",{style:{color:"#FCD34D"},children:"4"}),"]  ",r.jsx("span",{style:{color:"var(--color-common-text-subtlest)"},children:"// 16px"}),r.jsx("br",{}),"gap: spacing[",r.jsx("span",{style:{color:"#FCD34D"},children:"3"}),"]      ",r.jsx("span",{style:{color:"var(--color-common-text-subtlest)"},children:"// 12px"})]}),r.jsx("div",{style:{background:"var(--color-success-light)",border:"1px solid var(--color-success-base)",borderRadius:10,padding:"var(--spacing-4)",marginTop:"var(--spacing-3)"},children:r.jsx("div",{style:{background:"var(--color-common-surface-page)",borderRadius:8,padding:"var(--spacing-4)",display:"flex",flexDirection:"column",gap:"var(--spacing-4)"},children:[1,2].map(o=>r.jsxs("div",{style:{background:"var(--color-common-surface-neutral-subtlest)",borderRadius:6,padding:"var(--spacing-4)",fontSize:13,color:"var(--color-common-text-subtle)"},children:["카드 항목 ",o," — padding: 16px (spacing[4])"]},o))})})]}),r.jsxs("div",{children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"var(--spacing-2)",marginBottom:"var(--spacing-3)"},children:[r.jsx("span",{style:{background:"var(--color-danger-light)",color:"var(--color-danger-dark)",borderRadius:6,padding:"var(--spacing-0-5) var(--spacing-2-5)",fontSize:12,fontWeight:"var(--font-weight-bold)"},children:"DON'T"}),r.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)",fontWeight:"var(--font-weight-medium)"},children:"임의 값을 사용하지 마세요"})]}),r.jsxs("div",{style:{background:"var(--color-common-text-default)",borderRadius:10,padding:"var(--spacing-4) var(--spacing-5)",fontFamily:"monospace",fontSize:12,color:"var(--color-common-stroke-default)",lineHeight:1.8},children:[r.jsx("span",{style:{color:"#F87171"},children:"// ✗ 임의 px 값 하드코딩"}),r.jsx("br",{}),"padding: ",r.jsx("span",{style:{color:"#F87171"},children:"15px"}),"  ",r.jsx("span",{style:{color:"var(--color-common-text-subtlest)"},children:"// 스케일 외 값"}),r.jsx("br",{}),"margin: ",r.jsx("span",{style:{color:"#F87171"},children:"13px"}),"   ",r.jsx("span",{style:{color:"var(--color-common-text-subtlest)"},children:"// 일관성 깨짐"}),r.jsx("br",{}),"gap: ",r.jsx("span",{style:{color:"#F87171"},children:"7px"}),"       ",r.jsx("span",{style:{color:"var(--color-common-text-subtlest)"},children:"// 그리드 벗어남"})]}),r.jsx("div",{style:{background:"var(--color-danger-light)",border:"1px solid var(--color-danger-base)",borderRadius:10,padding:"var(--spacing-4)",marginTop:"var(--spacing-3)"},children:r.jsx("div",{style:{background:"var(--color-common-surface-page)",borderRadius:8,padding:16,display:"flex",flexDirection:"column",gap:13},children:[1,2].map(o=>r.jsxs("div",{style:{background:"var(--color-common-surface-neutral-subtlest)",borderRadius:6,padding:15,fontSize:13,color:"var(--color-common-text-subtle)"},children:["카드 항목 ",o," — padding: 15px (스케일 외 값)"]},o))})})]})]})]})};var d,p,g;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: '간격 스케일',
  render: () => {
    // 키 순서대로 ('1-5'처럼 소수 단계가 끝으로 밀리지 않게 spacingSteps 순서를 따름)
    const entries = spacingSteps.map(key => [key, spacing[key]] as [string, string]);
    return <div style={{
      maxWidth: 800
    }}>\r
        <SectionHeading title="Spacing Scale" sub={\`기본 단위 \${SPACING_UNIT}px의 배수. margin·padding·gap은 이 스케일의 토큰만 써요 (npm run lint:spacing이 검사).\`} />\r
        <CalloutBox type="info">\r
          키는 기본 단위의 몇 배인지예요(<code>--spacing-4</code> = 4 × {SPACING_UNIT}px = 16px, <code>--spacing-1-5</code> = 6px).\r
          컴포넌트 내부 패딩은 <strong>--spacing-3 ~ 4</strong>, 컴포넌트 간 간격은 <strong>--spacing-4 ~ 8</strong>을 권장해요.\r
          간격을 정하지 않은 곳은 기본 간격 <code>--spacing-default</code>(--spacing-{DEFAULT_GAP})를 써요.\r
        </CalloutBox>\r
\r
        {/* 시각적 스케일 */}\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-0-5)',
        marginBottom: 'var(--spacing-10)'
      }}>\r
          {entries.map(([key, value]) => {
          const px = parseInt(value);
          return <div key={key} style={{
            display: 'grid',
            gridTemplateColumns: '80px 1fr 80px',
            alignItems: 'center',
            gap: 'var(--spacing-4)',
            padding: 'var(--spacing-2) 0',
            borderBottom: '1px solid var(--color-common-surface-neutral-subtlest)'
          }}>\r
                {/* 토큰 이름 */}\r
                <code style={{
              fontFamily: 'monospace',
              fontSize: 12,
              color: 'var(--color-common-text-subtle)',
              background: 'var(--color-common-surface-sunken)',
              padding: 'var(--spacing-0-5) var(--spacing-1-5)',
              borderRadius: 4,
              textAlign: 'right'
            }}>\r
                  spacing[{key}]\r
                </code>\r
\r
                {/* 시각적 막대 */}\r
                <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-2)'
            }}>\r
                  <div style={{
                width: Math.min(px * 2, 320),
                height: 20,
                background: 'linear-gradient(90deg, var(--color-primary-600) 0%, var(--color-common-surface-brand-default) 100%)',
                borderRadius: 4,
                minWidth: px > 0 ? 4 : 0,
                transition: 'width 0.2s'
              }} />\r
                  {px === 0 && <span style={{
                fontSize: 11,
                color: 'var(--color-common-stroke-default)'
              }}>— 0px</span>}\r
                </div>\r
\r
                {/* px 값 */}\r
                <div style={{
              textAlign: 'right'
            }}>\r
                  <span style={{
                fontSize: 13,
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-common-text-default)'
              }}>{value}</span>\r
                </div>\r
              </div>;
        })}\r
        </div>\r
\r
        {/* 토큰 사용 가이드 */}\r
        <h3 style={{
        fontSize: 16,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-4)'
      }}>\r
          토큰 사용 가이드\r
        </h3>\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 'var(--spacing-4)'
      }}>\r
          {[{
          range: 'spacing[1] — spacing[2]',
          desc: '아이콘 내부 패딩, 뱃지 여백, 인라인 요소 간격'
        }, {
          range: 'spacing[3] — spacing[4]',
          desc: '버튼, 인풋, 칩 내부 패딩'
        }, {
          range: 'spacing[4] — spacing[6]',
          desc: '카드, 패널 내부 패딩'
        }, {
          range: 'spacing[6] — spacing[8]',
          desc: '섹션 간 세로 간격'
        }, {
          range: 'spacing[8] — spacing[12]',
          desc: '페이지 레이아웃 패딩'
        }, {
          range: 'spacing[16]+',
          desc: '히어로 영역, 풀스크린 섹션 패딩'
        }].map(r => <div key={r.range} style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 8,
          padding: 'var(--spacing-3-5)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
              <code style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: 'var(--color-primary-600)',
            fontWeight: 'var(--font-weight-bold)'
          }}>\r
                {r.range}\r
              </code>\r
              <p style={{
            fontSize: 13,
            color: 'var(--color-common-text-subtle)',
            margin: 'var(--spacing-1-5) 0 0',
            lineHeight: 1.5
          }}>\r
                {r.desc}\r
              </p>\r
            </div>)}\r
        </div>\r
      </div>;
  }
}`,...(g=(p=s.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var m,v,x;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: '그리드 시스템',
  render: () => {
    const breakpoints = [{
      name: 'Mobile',
      token: 'xs',
      range: '< 640px',
      cols: 4,
      gutter: '16px',
      margin: '16px'
    },
    // spacing-exempt: 표에 글자로 보여주는 값
    {
      name: 'Tablet',
      token: 'sm',
      range: '640–1024px',
      cols: 8,
      gutter: '20px',
      margin: '24px'
    },
    // spacing-exempt: 표에 글자로 보여주는 값
    {
      name: 'Desktop',
      token: 'md',
      range: '1024–1440px',
      cols: 12,
      gutter: '24px',
      margin: '40px'
    },
    // spacing-exempt: 표에 글자로 보여주는 값
    {
      name: 'Wide',
      token: 'lg',
      range: '> 1440px',
      cols: 12,
      gutter: '24px',
      margin: 'auto (max 1440px)'
    } // spacing-exempt: 표에 글자로 보여주는 값
    ];
    return <div style={{
      maxWidth: 800
    }}>\r
        <SectionHeading title="Grid System" sub="반응형 레이아웃을 위한 컬럼 기반 그리드예요." />\r
        <CalloutBox type="tip">\r
          보험 업무 화면의 경우 복잡한 폼과 데이터 테이블이 많으므로,\r
          데스크탑(12컬럼)에서 <strong>콘텐츠 영역 8컬럼 + 사이드바 4컬럼</strong> 레이아웃을 권장해요.\r
        </CalloutBox>\r
\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-6)'
      }}>\r
          {breakpoints.map(bp => <div key={bp.token} style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
              <div style={{
            display: 'grid',
            gridTemplateColumns: '120px 100px 80px 100px 1fr',
            gap: 'var(--spacing-3)',
            alignItems: 'center',
            marginBottom: 'var(--spacing-3-5)',
            fontSize: 12,
            color: 'var(--color-common-text-subtlest)',
            fontWeight: 'var(--font-weight-bold)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>\r
                <span>{bp.name}</span>\r
                <span>{bp.range}</span>\r
                <span>{bp.cols}컬럼</span>\r
                <span>Gutter {bp.gutter}</span>\r
                <span>Margin {bp.margin}</span>\r
              </div>\r
              {/* 컬럼 시각화 */}\r
              <div style={{
            display: 'grid',
            gridTemplateColumns: \`repeat(\${bp.cols}, 1fr)\`,
            gap: bp.gutter
          }}>\r
                {Array.from({
              length: bp.cols
            }).map((_, i) => <div key={i} style={{
              height: 36,
              background: i % 2 === 0 ? 'var(--color-common-surface-brand-subtle)' : 'var(--color-common-surface-brand-subtlest)',
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 9,
              color: 'var(--color-primary-600)',
              fontWeight: 'var(--font-weight-bold)'
            }}>\r
                    {i + 1}\r
                  </div>)}\r
              </div>\r
            </div>)}\r
        </div>\r
      </div>;
  }
}`,...(x=(v=i.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var u,f,b;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: '사용 가이드',
  render: () => <div style={{
    maxWidth: 800
  }}>\r
      <SectionHeading title="간격 사용 가이드" sub="일관된 간격 사용을 위한 DO / DON'T 가이드." />\r
\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--spacing-5)'
    }}>\r
        {/* DO */}\r
        <div>\r
          <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-2)',
          marginBottom: 'var(--spacing-3)'
        }}>\r
            <span style={{
            background: 'var(--color-success-light)',
            color: 'var(--color-success-dark)',
            borderRadius: 6,
            padding: 'var(--spacing-0-5) var(--spacing-2-5)',
            fontSize: 12,
            fontWeight: 'var(--font-weight-bold)'
          }}>\r
              DO\r
            </span>\r
            <span style={{
            fontSize: 13,
            color: 'var(--color-common-text-subtle)',
            fontWeight: 'var(--font-weight-medium)'
          }}>\r
              토큰 값을 사용하세요\r
            </span>\r
          </div>\r
          <div style={{
          background: 'var(--color-common-text-default)',
          borderRadius: 10,
          padding: 'var(--spacing-4) var(--spacing-5)',
          fontFamily: 'monospace',
          fontSize: 12,
          color: 'var(--color-common-stroke-default)',
          lineHeight: 1.8
        }}>\r
            <span style={{
            color: '#86EFAC'
          }}>// ✓ 토큰 임포트 후 사용</span><br />\r
            <span style={{
            color: '#C084FC'
          }}>import</span>{' '}{'{'} spacing {'}'}{' '}<span style={{
            color: '#C084FC'
          }}>from</span>{' '}<span style={{
            color: '#86EFAC'
          }}>'@meritz/tokens'</span><br />\r
            <br />\r
            padding: spacing[<span style={{
            color: '#FCD34D'
          }}>4</span>]  <span style={{
            color: 'var(--color-common-text-subtlest)'
          }}>// 16px</span><br />\r
            gap: spacing[<span style={{
            color: '#FCD34D'
          }}>3</span>]      <span style={{
            color: 'var(--color-common-text-subtlest)'
          }}>// 12px</span>\r
          </div>\r
\r
          <div style={{
          background: 'var(--color-success-light)',
          border: '1px solid var(--color-success-base)',
          borderRadius: 10,
          padding: 'var(--spacing-4)',
          marginTop: 'var(--spacing-3)'
        }}>\r
            <div style={{
            background: 'var(--color-common-surface-page)',
            borderRadius: 8,
            padding: 'var(--spacing-4)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-4)'
          }}>\r
              {[1, 2].map(i => <div key={i} style={{
              background: 'var(--color-common-surface-neutral-subtlest)',
              borderRadius: 6,
              padding: 'var(--spacing-4)',
              fontSize: 13,
              color: 'var(--color-common-text-subtle)'
            }}>\r
                  카드 항목 {i} — padding: 16px (spacing[4]){/* spacing-exempt: 화면에 보여주는 설명 글 */}\r
                </div>)}\r
            </div>\r
          </div>\r
        </div>\r
\r
        {/* DON'T */}\r
        <div>\r
          <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-2)',
          marginBottom: 'var(--spacing-3)'
        }}>\r
            <span style={{
            background: 'var(--color-danger-light)',
            color: 'var(--color-danger-dark)',
            borderRadius: 6,
            padding: 'var(--spacing-0-5) var(--spacing-2-5)',
            fontSize: 12,
            fontWeight: 'var(--font-weight-bold)'
          }}>\r
              DON'T\r
            </span>\r
            <span style={{
            fontSize: 13,
            color: 'var(--color-common-text-subtle)',
            fontWeight: 'var(--font-weight-medium)'
          }}>\r
              임의 값을 사용하지 마세요\r
            </span>\r
          </div>\r
          <div style={{
          background: 'var(--color-common-text-default)',
          borderRadius: 10,
          padding: 'var(--spacing-4) var(--spacing-5)',
          fontFamily: 'monospace',
          fontSize: 12,
          color: 'var(--color-common-stroke-default)',
          lineHeight: 1.8
        }}>\r
            <span style={{
            color: '#F87171'
          }}>// ✗ 임의 px 값 하드코딩</span><br />\r
            padding: <span style={{
            color: '#F87171'
          }}>15px</span>  <span style={{
            color: 'var(--color-common-text-subtlest)'
          }}>// 스케일 외 값</span><br />\r
            margin: <span style={{
            color: '#F87171'
          }}>13px</span>   <span style={{
            color: 'var(--color-common-text-subtlest)'
          }}>// 일관성 깨짐</span><br />\r
            gap: <span style={{
            color: '#F87171'
          }}>7px</span>       <span style={{
            color: 'var(--color-common-text-subtlest)'
          }}>// 그리드 벗어남</span>\r
          </div>\r
\r
          <div style={{
          background: 'var(--color-danger-light)',
          border: '1px solid var(--color-danger-base)',
          borderRadius: 10,
          padding: 'var(--spacing-4)',
          marginTop: 'var(--spacing-3)'
        }}>\r
            <div style={{
            background: 'var(--color-common-surface-page)',
            borderRadius: 8,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 13
          }}>{/* spacing-exempt: 스케일 밖 값을 보여주는 나쁜 예시 */}\r
              {[1, 2].map(i => <div key={i} style={{
              background: 'var(--color-common-surface-neutral-subtlest)',
              borderRadius: 6,
              padding: 15,
              fontSize: 13,
              color: 'var(--color-common-text-subtle)'
            }}>{/* spacing-exempt: 스케일 밖 값을 보여주는 나쁜 예시 */}\r
                  카드 항목 {i} — padding: 15px (스케일 외 값){/* spacing-exempt: 화면에 보여주는 설명 글 */}\r
                </div>)}\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </div>
}`,...(b=(f=t.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};const D=["SpacingScale","GridSystem","SpacingGuidelines"];export{i as GridSystem,t as SpacingGuidelines,s as SpacingScale,D as __namedExportsOrder,C as default};
