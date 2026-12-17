import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{e as r}from"./elevation-Q3BuyeJx.js";const f={title:"파운데이션/Elevation",parameters:{layout:"padded",docs:{description:{component:"MDS 고도(Elevation) 시스템. 그림자와 레이어 순서를 통해 UI 계층 구조를 표현해요."}}}};function g({title:a,sub:o}){return e.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[e.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:a}),e.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:o})]})}function p({children:a,type:o="info"}){const n={info:{bg:"var(--color-common-surface-information-subtle)",border:"var(--color-info-base)",color:"var(--color-common-text-information)"},warning:{bg:"var(--color-warning-light)",border:"var(--color-warning-base)",color:"var(--color-warning-dark)"},tip:{bg:"var(--color-success-light)",border:"var(--color-success-base)",color:"var(--color-success-dark)"}}[o];return e.jsx("div",{style:{background:n.bg,borderLeft:`4px solid ${n.border}`,borderRadius:"0 8px 8px 0",padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:n.color,lineHeight:1.6,marginBottom:"var(--spacing-6)"},children:a})}const t={name:"고도 스케일",render:()=>{const a=[{token:"elevation.none",value:r.none,level:0,label:"None",usage:"기본 페이지 배경, 인라인 요소",example:"테이블 행, 목록 항목"},{token:"elevation.xs",value:r.xs,level:1,label:"Extra Small",usage:"구분이 필요한 인라인 컨테이너",example:"코드 블록, 배경색과 구분이 필요한 카드"},{token:"elevation.sm",value:r.sm,level:2,label:"Small",usage:"일반 카드, 패널",example:"보험 상품 카드, 정보 패널"},{token:"elevation.md",value:r.md,level:3,label:"Medium",usage:"드롭다운, 팝오버",example:"Select 메뉴, 날짜 선택기"},{token:"elevation.lg",value:r.lg,level:4,label:"Large",usage:"스티키 헤더, 플로팅 액션 버튼",example:"고정 내비게이션, FAB"},{token:"elevation.xl",value:r.xl,level:5,label:"Extra Large",usage:"사이드 드로어, 토스트",example:"알림 토스트, 사이드바 패널"},{token:"elevation.overlay",value:r.overlay,level:6,label:"Overlay",usage:"모달 다이얼로그 (최상위)",example:"보험 가입 완료 모달, 경고 다이얼로그"}];return e.jsxs("div",{style:{maxWidth:900},children:[e.jsx(g,{title:"Elevation Scale",sub:"레이어 높이에 따라 그림자가 강해져요. 레벨이 높을수록 중요하거나 일시적인 요소예요."}),e.jsx(p,{type:"info",children:"그림자는 Z 레벨을 나타내며, 그림자가 강할수록 사용자 주목도가 높아져요. 같은 화면에서 동일 레벨의 그림자를 가진 요소는 시각적으로 동등하게 인식돼요."}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"var(--spacing-6)",marginBottom:"var(--spacing-10)",padding:"var(--spacing-8)",background:"var(--color-common-surface-neutral-subtlest)",borderRadius:16},children:a.map(o=>e.jsxs("div",{style:{background:"var(--color-common-surface-page)",borderRadius:12,padding:"var(--spacing-5)",boxShadow:o.value,display:"flex",flexDirection:"column",gap:"var(--spacing-1)"},children:[e.jsxs("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-primary-600)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"var(--spacing-1)"},children:["Level ",o.level]}),e.jsx("div",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:o.label}),e.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-subtlest)"},children:o.example})]},o.token))}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"200px 1fr 200px",gap:"var(--spacing-4)",padding:"var(--spacing-2) 0",borderBottom:"2px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-1)"},children:["토큰","용도 / 예시","CSS shadow"].map(o=>e.jsx("span",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-disabled)",textTransform:"uppercase",letterSpacing:"0.06em"},children:o},o))}),a.map(o=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"200px 1fr 200px",gap:"var(--spacing-4)",padding:"var(--spacing-2-5) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)",alignItems:"start"},children:[e.jsx("code",{style:{fontFamily:"monospace",fontSize:12,color:"var(--color-common-text-subtle)"},children:o.token}),e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:13,color:"var(--color-common-text-default)",marginBottom:"var(--spacing-0-5)"},children:o.usage}),e.jsx("div",{style:{fontSize:12,color:"var(--color-common-text-disabled)"},children:o.example})]}),e.jsx("code",{style:{fontFamily:"monospace",fontSize:10,color:"var(--color-common-text-subtlest)",wordBreak:"break-all",lineHeight:1.5},children:o.value==="none"?"none":o.value})]},o.token))]})}},l={name:"실제 사용 예시",render:()=>e.jsxs("div",{style:{maxWidth:900},children:[e.jsx(g,{title:"실제 사용 예시",sub:"보험 업무 UI에서 고도를 활용하는 방법."}),e.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-subtle)",marginBottom:"var(--spacing-4)"},children:"보험 가입 화면 레이어 구성"}),e.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:16,padding:"var(--spacing-8)",position:"relative",marginBottom:"var(--spacing-10)"},children:[e.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-disabled)",marginBottom:"var(--spacing-3)"},children:"elevation.none — 페이지 배경"}),e.jsxs("div",{style:{background:"var(--color-common-surface-page)",borderRadius:12,padding:"var(--spacing-6)",boxShadow:r.sm,marginBottom:"var(--spacing-4)"},children:[e.jsx("div",{style:{fontSize:11,color:"var(--color-primary-600)",marginBottom:"var(--spacing-2)",fontWeight:"var(--font-weight-bold)"},children:"elevation.sm — 보험 상품 카드"}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("div",{children:[e.jsx("div",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:"자동차보험"}),e.jsx("div",{style:{fontSize:13,color:"var(--color-common-text-subtlest)"},children:"월 납입 보험료 82,400원"})]}),e.jsx("button",{style:{background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:8,padding:"var(--spacing-2) var(--spacing-4-5)",fontSize:13,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"가입하기"})]}),e.jsxs("div",{style:{background:"var(--color-common-surface-page)",borderRadius:10,padding:"var(--spacing-3)",boxShadow:r.md,marginTop:"var(--spacing-4)",border:"1px solid var(--color-common-stroke-default)"},children:[e.jsx("div",{style:{fontSize:11,color:"var(--color-info-base)",marginBottom:"var(--spacing-2)",fontWeight:"var(--font-weight-bold)"},children:"elevation.md — 드롭다운 메뉴"}),["1년 납입","3년 납입","5년 납입"].map(a=>e.jsx("div",{style:{padding:"var(--spacing-2) var(--spacing-3)",fontSize:13,color:"var(--color-common-text-subtle)",borderRadius:6,cursor:"pointer"},children:a},a))]})]}),e.jsxs("div",{style:{position:"absolute",top:20,right:20,background:"var(--color-common-text-default)",color:"var(--color-common-text-inverse)",borderRadius:10,padding:"var(--spacing-2-5) var(--spacing-4-5)",boxShadow:r.xl,fontSize:13,fontWeight:"var(--font-weight-medium)"},children:[e.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-disabled)",marginBottom:"var(--spacing-0-5)"},children:"elevation.xl — 토스트"}),"가입 신청이 완료되었습니다"]})]}),e.jsx(p,{type:"warning",children:"모달(elevation.overlay)은 반드시 스크림(반투명 어두운 배경)과 함께 사용하세요. 스크림 없이 모달을 표시하면 사용자가 레이어 구조를 인식하기 어려워요."})]})};var i,s,c;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: '고도 스케일',
  render: () => {
    const levels = [{
      token: 'elevation.none',
      value: elevation.none,
      level: 0,
      label: 'None',
      usage: '기본 페이지 배경, 인라인 요소',
      example: '테이블 행, 목록 항목'
    }, {
      token: 'elevation.xs',
      value: elevation.xs,
      level: 1,
      label: 'Extra Small',
      usage: '구분이 필요한 인라인 컨테이너',
      example: '코드 블록, 배경색과 구분이 필요한 카드'
    }, {
      token: 'elevation.sm',
      value: elevation.sm,
      level: 2,
      label: 'Small',
      usage: '일반 카드, 패널',
      example: '보험 상품 카드, 정보 패널'
    }, {
      token: 'elevation.md',
      value: elevation.md,
      level: 3,
      label: 'Medium',
      usage: '드롭다운, 팝오버',
      example: 'Select 메뉴, 날짜 선택기'
    }, {
      token: 'elevation.lg',
      value: elevation.lg,
      level: 4,
      label: 'Large',
      usage: '스티키 헤더, 플로팅 액션 버튼',
      example: '고정 내비게이션, FAB'
    }, {
      token: 'elevation.xl',
      value: elevation.xl,
      level: 5,
      label: 'Extra Large',
      usage: '사이드 드로어, 토스트',
      example: '알림 토스트, 사이드바 패널'
    }, {
      token: 'elevation.overlay',
      value: elevation.overlay,
      level: 6,
      label: 'Overlay',
      usage: '모달 다이얼로그 (최상위)',
      example: '보험 가입 완료 모달, 경고 다이얼로그'
    }];
    return <div style={{
      maxWidth: 900
    }}>\r
        <SectionHeading title="Elevation Scale" sub="레이어 높이에 따라 그림자가 강해져요. 레벨이 높을수록 중요하거나 일시적인 요소예요." />\r
\r
        <CalloutBox type="info">\r
          그림자는 Z 레벨을 나타내며, 그림자가 강할수록 사용자 주목도가 높아져요.\r
          같은 화면에서 동일 레벨의 그림자를 가진 요소는 시각적으로 동등하게 인식돼요.\r
        </CalloutBox>\r
\r
        {/* 스케일 시각화 */}\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 'var(--spacing-6)',
        marginBottom: 'var(--spacing-10)',
        padding: 'var(--spacing-8)',
        background: 'var(--color-common-surface-neutral-subtlest)',
        borderRadius: 16
      }}>\r
          {levels.map(lv => <div key={lv.token} style={{
          background: 'var(--color-common-surface-page)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          boxShadow: lv.value,
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-1)'
        }}>\r
              <div style={{
            fontSize: 11,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-primary-600)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: 'var(--spacing-1)'
          }}>\r
                Level {lv.level}\r
              </div>\r
              <div style={{
            fontSize: 14,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)'
          }}>{lv.label}</div>\r
              <div style={{
            fontSize: 11,
            color: 'var(--color-common-text-subtlest)'
          }}>{lv.example}</div>\r
            </div>)}\r
        </div>\r
\r
        {/* 토큰 테이블 */}\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: '200px 1fr 200px',
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2) 0',
        borderBottom: '2px solid var(--color-common-stroke-default)',
        marginBottom: 'var(--spacing-1)'
      }}>\r
          {['토큰', '용도 / 예시', 'CSS shadow'].map(h => <span key={h} style={{
          fontSize: 11,
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-common-text-disabled)',
          textTransform: 'uppercase',
          letterSpacing: '0.06em'
        }}>\r
              {h}\r
            </span>)}\r
        </div>\r
        {levels.map(lv => <div key={lv.token} style={{
        display: 'grid',
        gridTemplateColumns: '200px 1fr 200px',
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-2-5) 0',
        borderBottom: '1px solid var(--color-common-surface-neutral-subtlest)',
        alignItems: 'start'
      }}>\r
            <code style={{
          fontFamily: 'monospace',
          fontSize: 12,
          color: 'var(--color-common-text-subtle)'
        }}>\r
              {lv.token}\r
            </code>\r
            <div>\r
              <div style={{
            fontSize: 13,
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-0-5)'
          }}>{lv.usage}</div>\r
              <div style={{
            fontSize: 12,
            color: 'var(--color-common-text-disabled)'
          }}>{lv.example}</div>\r
            </div>\r
            <code style={{
          fontFamily: 'monospace',
          fontSize: 10,
          color: 'var(--color-common-text-subtlest)',
          wordBreak: 'break-all',
          lineHeight: 1.5
        }}>\r
              {lv.value === 'none' ? 'none' : lv.value}\r
            </code>\r
          </div>)}\r
      </div>;
  }
}`,...(c=(s=t.parameters)==null?void 0:s.docs)==null?void 0:c.source}}};var d,v,m;l.parameters={...l.parameters,docs:{...(d=l.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: '실제 사용 예시',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <SectionHeading title="실제 사용 예시" sub="보험 업무 UI에서 고도를 활용하는 방법." />\r
\r
      {/* 예시 1: 페이지 내 레이어 */}\r
      <h3 style={{
      fontSize: 15,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-subtle)',
      marginBottom: 'var(--spacing-4)'
    }}>\r
        보험 가입 화면 레이어 구성\r
      </h3>\r
      <div style={{
      background: 'var(--color-common-surface-sunken)',
      borderRadius: 16,
      padding: 'var(--spacing-8)',
      position: 'relative',
      marginBottom: 'var(--spacing-10)'
    }}>\r
        {/* 페이지 배경 (elevation: none) */}\r
        <div style={{
        fontSize: 11,
        color: 'var(--color-common-text-disabled)',
        marginBottom: 'var(--spacing-3)'
      }}>elevation.none — 페이지 배경</div>\r
\r
        {/* 카드 (elevation: sm) */}\r
        <div style={{
        background: 'var(--color-common-surface-page)',
        borderRadius: 12,
        padding: 'var(--spacing-6)',
        boxShadow: elevation.sm,
        marginBottom: 'var(--spacing-4)'
      }}>\r
          <div style={{
          fontSize: 11,
          color: 'var(--color-primary-600)',
          marginBottom: 'var(--spacing-2)',
          fontWeight: 'var(--font-weight-bold)'
        }}>\r
            elevation.sm — 보험 상품 카드\r
          </div>\r
          <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>\r
            <div>\r
              <div style={{
              fontSize: 15,
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-common-text-default)'
            }}>자동차보험</div>\r
              <div style={{
              fontSize: 13,
              color: 'var(--color-common-text-subtlest)'
            }}>월 납입 보험료 82,400원</div>\r
            </div>\r
            <button style={{
            background: 'var(--color-primary-600)',
            color: 'var(--color-common-text-inverse)',
            border: 'none',
            borderRadius: 8,
            padding: 'var(--spacing-2) var(--spacing-4-5)',
            fontSize: 13,
            fontWeight: 'var(--font-weight-bold)',
            cursor: 'pointer'
          }}>\r
              가입하기\r
            </button>\r
          </div>\r
\r
          {/* 드롭다운 (elevation: md) */}\r
          <div style={{
          background: 'var(--color-common-surface-page)',
          borderRadius: 10,
          padding: 'var(--spacing-3)',
          boxShadow: elevation.md,
          marginTop: 'var(--spacing-4)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
            <div style={{
            fontSize: 11,
            color: 'var(--color-info-base)',
            marginBottom: 'var(--spacing-2)',
            fontWeight: 'var(--font-weight-bold)'
          }}>\r
              elevation.md — 드롭다운 메뉴\r
            </div>\r
            {['1년 납입', '3년 납입', '5년 납입'].map(opt => <div key={opt} style={{
            padding: 'var(--spacing-2) var(--spacing-3)',
            fontSize: 13,
            color: 'var(--color-common-text-subtle)',
            borderRadius: 6,
            cursor: 'pointer'
          }}>\r
                {opt}\r
              </div>)}\r
          </div>\r
        </div>\r
\r
        {/* 토스트 (elevation: xl) */}\r
        <div style={{
        position: 'absolute',
        top: 20,
        right: 20,
        background: 'var(--color-common-text-default)',
        color: 'var(--color-common-text-inverse)',
        borderRadius: 10,
        padding: 'var(--spacing-2-5) var(--spacing-4-5)',
        boxShadow: elevation.xl,
        fontSize: 13,
        fontWeight: 'var(--font-weight-medium)'
      }}>\r
          <div style={{
          fontSize: 11,
          color: 'var(--color-common-text-disabled)',
          marginBottom: 'var(--spacing-0-5)'
        }}>elevation.xl — 토스트</div>\r
          가입 신청이 완료되었습니다\r
        </div>\r
      </div>\r
\r
      <CalloutBox type="warning">\r
        모달(elevation.overlay)은 반드시 스크림(반투명 어두운 배경)과 함께 사용하세요.\r
        스크림 없이 모달을 표시하면 사용자가 레이어 구조를 인식하기 어려워요.\r
      </CalloutBox>\r
    </div>
}`,...(m=(v=l.parameters)==null?void 0:v.docs)==null?void 0:m.source}}};const b=["ElevationScale","ElevationInContext"];export{l as ElevationInContext,t as ElevationScale,b as __namedExportsOrder,f as default};
