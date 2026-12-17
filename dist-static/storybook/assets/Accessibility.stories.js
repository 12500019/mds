import{j as r}from"./jsx-runtime-BjG_zV1W.js";import{r as A}from"./index-BSnFy17d.js";const B={title:"가이드라인/접근성",parameters:{layout:"padded",docs:{description:{component:"MDS 접근성 가이드라인. WCAG 2.1 AA 기준을 준수하는 보험 서비스 UI를 만드는 방법을 설명해요."}}}};function d({title:e,sub:o}){return r.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[r.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:e}),r.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:o})]})}function g({children:e,type:o="info"}){const t={info:{bg:"var(--color-common-surface-information-subtle)",border:"var(--color-info-base)",color:"var(--color-common-text-information)",label:"안내"},warning:{bg:"var(--color-warning-light)",border:"var(--color-warning-base)",color:"var(--color-warning-dark)",label:"주의"},tip:{bg:"var(--color-success-light)",border:"var(--color-success-base)",color:"var(--color-success-dark)",label:"팁"}}[o];return r.jsxs("div",{style:{background:t.bg,borderLeft:`4px solid ${t.border}`,borderRadius:"0 8px 8px 0",padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:t.color,lineHeight:1.6,marginBottom:"var(--spacing-4)"},children:[r.jsxs("strong",{children:["[",t.label,"]"]})," ",e]})}function z({dos:e,donts:o,title:t}){return r.jsxs("div",{children:[t&&r.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:t}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-4)"},children:[r.jsxs("div",{style:{background:"var(--color-success-light)",borderRadius:10,padding:"var(--spacing-4)"},children:[r.jsx("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-success-dark)",marginBottom:"var(--spacing-2-5)",textTransform:"uppercase",letterSpacing:"0.06em"},children:"DO"}),e.map(a=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)",marginBottom:"var(--spacing-2)",fontSize:13,color:"var(--color-success-dark)"},children:[r.jsx("span",{style:{fontWeight:"var(--font-weight-bold)",flexShrink:0},children:"✓"}),r.jsx("span",{children:a})]},a))]}),r.jsxs("div",{style:{background:"var(--color-danger-light)",borderRadius:10,padding:"var(--spacing-4)"},children:[r.jsx("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-danger-dark)",marginBottom:"var(--spacing-2-5)",textTransform:"uppercase",letterSpacing:"0.06em"},children:"DON'T"}),o.map(a=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)",marginBottom:"var(--spacing-2)",fontSize:13,color:"var(--color-danger-dark)"},children:[r.jsx("span",{style:{fontWeight:"var(--font-weight-bold)",flexShrink:0},children:"✗"}),r.jsx("span",{children:a})]},a))]})]})]})}const n={name:"접근성 개요",render:()=>{const e=[{code:"P",title:"Perceivable",label:"인식 가능",desc:"모든 UI 정보와 컴포넌트는 사용자가 인식할 수 있어야 합니다. 이미지에 대체 텍스트를 제공하고, 색상만으로 정보를 전달하지 않습니다."},{code:"O",title:"Operable",label:"운용 가능",desc:"모든 기능을 키보드로 사용할 수 있어야 합니다. 시간 제한이 있는 콘텐츠는 조정하거나 끌 수 있어야 합니다."},{code:"U",title:"Understandable",label:"이해 가능",desc:"UI 텍스트와 동작이 이해하기 쉬워야 합니다. 오류 메시지는 구체적이어야 하며 해결 방법을 안내해야 합니다."},{code:"R",title:"Robust",label:"견고함",desc:"보조 기술(스크린 리더, 확대 소프트웨어 등)이 콘텐츠를 올바르게 해석할 수 있어야 합니다."}];return r.jsxs("div",{style:{maxWidth:900},children:[r.jsx(d,{title:"접근성 개요",sub:"MDS는 WCAG 2.1 AA 기준을 준수해요. 네 가지 원칙(POUR)에 기반해요."}),r.jsx(g,{type:"info",children:"보험은 고령층 사용자 비중이 높아요. 접근성은 법적 의무를 넘어 더 많은 고객에게 동등한 서비스를 제공하기 위한 핵심 품질 기준이에요."}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"var(--spacing-4)",marginBottom:"var(--spacing-10)"},children:e.map(o=>r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:12,padding:"var(--spacing-5)",border:"1px solid var(--color-common-stroke-default)",display:"flex",gap:"var(--spacing-4)"},children:[r.jsx("div",{style:{width:40,height:40,background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:"var(--font-weight-bold)",flexShrink:0},children:o.code}),r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:12,color:"var(--color-common-text-subtlest)",marginBottom:"var(--spacing-0-5)"},children:o.title}),r.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:"0 0 var(--spacing-1-5)"},children:o.label}),r.jsx("p",{style:{fontSize:13,color:"var(--color-common-text-subtle)",lineHeight:1.65,margin:0},children:o.desc})]})]},o.code))}),r.jsx("h3",{style:{fontSize:16,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"WCAG 등급"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"var(--spacing-3)"},children:[{level:"A",color:"var(--color-warning-base)",bg:"var(--color-warning-light)",desc:"최소 요구사항. 이 기준을 충족하지 못하면 보조 기술로 콘텐츠에 접근이 불가해요."},{level:"AA",color:"var(--color-success-base)",bg:"var(--color-success-light)",desc:"MDS 목표 등급. 대부분의 법적 요구사항이 이 기준을 참조해요. (장애인차별금지법)"},{level:"AAA",color:"var(--color-info-base)",bg:"var(--color-common-surface-information-subtle)",desc:"최고 등급. 가능한 범위 내에서 AAA 기준을 추가로 달성하도록 노력해요."}].map(o=>r.jsxs("div",{style:{background:o.bg,borderRadius:10,padding:"var(--spacing-4)"},children:[r.jsxs("div",{style:{fontSize:24,fontWeight:"var(--font-weight-bold)",color:o.color,marginBottom:"var(--spacing-1-5)"},children:["WCAG ",o.level]}),r.jsx("p",{style:{fontSize:12,color:o.color,lineHeight:1.6,margin:0},children:o.desc})]},o.level))})]})}},l={name:"색상 & 대비",render:()=>r.jsxs("div",{style:{maxWidth:900},children:[r.jsx(d,{title:"색상 & 대비",sub:"색상만으로 정보를 전달하지 않고, 충분한 명도 대비를 확보해요."}),r.jsx(z,{title:"색상과 아이콘/텍스트를 함께 사용하세요",dos:['오류 상태: 빨간색 테두리 + 오류 아이콘 + "필수 항목입니다" 텍스트','성공 상태: 초록색 배경 + 체크 아이콘 + "확인되었습니다" 텍스트','필수 항목 표시: 레이블 옆 빨간 별표(*) + aria-required="true"'],donts:["오류 상태를 빨간색 테두리만으로 표현",'"빨간색으로 표시된 항목을 확인하세요"처럼 색상으로만 안내',"링크를 색상으로만 구분 (하이퍼링크에 밑줄 제거)"]}),r.jsxs("div",{style:{marginTop:"var(--spacing-6)"},children:[r.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-4)"},children:"실제 예시 — 인풋 오류 상태"}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-5)"},children:[r.jsxs("div",{style:{background:"var(--color-success-light)",border:"1px solid var(--color-success-base)",borderRadius:10,padding:"var(--spacing-4)"},children:[r.jsx("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-success-dark)",marginBottom:"var(--spacing-3)"},children:"DO — 색상 + 텍스트 + 아이콘"}),r.jsxs("label",{style:{fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",display:"block",marginBottom:"var(--spacing-1-5)"},children:["주민등록번호 ",r.jsx("span",{style:{color:"var(--color-danger-base)"},children:"*"})]}),r.jsxs("div",{style:{border:"2px solid var(--color-danger-base)",borderRadius:8,padding:"var(--spacing-2) var(--spacing-3)",fontSize:13,color:"var(--color-common-text-default)",background:"var(--color-common-surface-page)",display:"flex",alignItems:"center",justifyContent:"space-between"},children:[r.jsx("span",{children:"123456-"}),r.jsx("span",{style:{color:"var(--color-danger-base)",fontWeight:"var(--font-weight-bold)"},children:"!"})]}),r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-1)",alignItems:"center",marginTop:"var(--spacing-1-5)"},children:[r.jsx("span",{style:{color:"var(--color-danger-base)",fontSize:14,fontWeight:"var(--font-weight-bold)"},children:"!"}),r.jsx("span",{style:{fontSize:12,color:"var(--color-danger-dark)"},children:"주민등록번호 형식이 올바르지 않습니다. (예: 123456-7890123)"})]})]}),r.jsxs("div",{style:{background:"var(--color-danger-light)",border:"1px solid var(--color-danger-base)",borderRadius:10,padding:"var(--spacing-4)"},children:[r.jsx("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-danger-dark)",marginBottom:"var(--spacing-3)"},children:"DON'T — 색상만으로 오류 표현"}),r.jsx("label",{style:{fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",display:"block",marginBottom:"var(--spacing-1-5)"},children:"주민등록번호"}),r.jsx("div",{style:{border:"2px solid var(--color-danger-base)",borderRadius:8,padding:"var(--spacing-2) var(--spacing-3)",fontSize:13,color:"var(--color-common-text-default)",background:"var(--color-danger-light)"},children:"123456-"})]})]})]})]})},s={name:"키보드 접근성",render:()=>{const[e,o]=A.useState(null),t=["자동차보험","화재보험","여행보험","건강보험"];return r.jsxs("div",{style:{maxWidth:900},children:[r.jsx(d,{title:"키보드 접근성",sub:"모든 인터랙티브 요소는 키보드만으로 사용할 수 있어야 해요."}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-5)",marginBottom:"var(--spacing-8)"},children:[r.jsxs("div",{children:[r.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"필수 키보드 동작"}),[{key:"Tab",action:"다음 인터랙티브 요소로 이동"},{key:"Shift+Tab",action:"이전 인터랙티브 요소로 이동"},{key:"Enter / Space",action:"버튼, 링크, 체크박스 활성화"},{key:"Esc",action:"모달, 드롭다운, 팝오버 닫기"},{key:"↑ ↓",action:"목록, 드롭다운 항목 탐색"},{key:"Home / End",action:"목록 첫/끝 항목으로 이동"}].map(({key:a,action:i})=>r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"140px 1fr",gap:"var(--spacing-3)",padding:"var(--spacing-2) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)",alignItems:"center"},children:[r.jsx("code",{style:{fontFamily:"monospace",fontSize:11,background:"var(--color-common-surface-neutral-subtlest)",border:"1px solid var(--color-common-stroke-default)",borderRadius:4,padding:"var(--spacing-0-5) var(--spacing-1-5)",color:"var(--color-common-text-subtle)"},children:a}),r.jsx("span",{style:{fontSize:13,color:"var(--color-common-text-subtle)"},children:i})]},a))]}),r.jsxs("div",{children:[r.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"포커스 링 직접 체험"}),r.jsx(g,{type:"tip",children:"Tab 키를 눌러 포커스를 이동해보세요."}),r.jsx("div",{role:"listbox","aria-label":"보험 상품 목록",style:{background:"var(--color-common-surface-sunken)",borderRadius:10,border:"1px solid var(--color-common-stroke-default)",overflow:"hidden"},children:t.map((a,i)=>r.jsx("div",{role:"option",tabIndex:0,"aria-selected":e===i,onFocus:()=>o(i),onBlur:()=>o(null),style:{padding:"var(--spacing-3) var(--spacing-4)",fontSize:13,color:"var(--color-common-text-default)",borderBottom:i<t.length-1?"1px solid var(--color-common-stroke-default)":"none",cursor:"pointer",outline:e===i?"2px solid var(--color-primary-600)":"none",outlineOffset:-2,background:e===i?"var(--color-common-surface-brand-subtlest)":"var(--color-common-surface-page)",transition:"background 100ms"},children:a},a))}),r.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-disabled)",marginTop:"var(--spacing-2)"},children:"outline: 2px solid var(--color-common-stroke-focused)"})]})]}),r.jsx(z,{title:"포커스 링 가이드",dos:["포커스 링은 항상 표시하세요 (outline: none 제거)","포커스 링에 브랜드 색상(colorTokens['common/stroke/focused']) 사용","포커스 링의 명도 대비 3:1 이상 확보","focus-visible 가상 클래스로 마우스 클릭 시 링 숨기기"],donts:["outline: none / outline: 0 사용","포커스 링을 배경색과 같은 색으로 사용","커스텀 포커스 스타일 없이 브라우저 기본 파란 테두리에 의존"]})]})}},c={name:"ARIA & 스크린 리더",render:()=>r.jsxs("div",{style:{maxWidth:900},children:[r.jsx(d,{title:"ARIA & 스크린 리더",sub:"시각 정보가 없어도 의미를 전달할 수 있도록 마크업을 구성해요."}),r.jsx(g,{type:"info",children:"ARIA(Accessible Rich Internet Applications)는 HTML의 의미를 보조 기술에 추가 전달해요. 단, 의미론적 HTML 요소가 있다면 ARIA 대신 기본 요소를 우선 사용하세요."}),r.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"보험 UI에서 자주 사용하는 ARIA 속성"}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:0,marginBottom:"var(--spacing-8)"},children:[{attr:"aria-label",usage:"시각적으로 표시되지 않는 이름 제공",example:'<button aria-label="검색">아이콘만 있는 버튼</button>'},{attr:'aria-required="true"',usage:"필수 입력 항목 표시",example:'<input aria-required="true" />'},{attr:'aria-invalid="true"',usage:"유효성 검사 실패 상태",example:'<input aria-invalid="true" aria-describedby="error-msg" />'},{attr:"aria-describedby",usage:"추가 설명 텍스트와 연결",example:'<input aria-describedby="hint" /> <span id="hint">8자 이상</span>'},{attr:"aria-expanded",usage:"드롭다운, 아코디언 열림/닫힘 상태",example:'<button aria-expanded="false" aria-controls="menu">메뉴</button>'},{attr:'aria-live="polite"',usage:"동적으로 변경되는 콘텐츠 알림",example:'<div aria-live="polite">보험료: 82,400원</div>'},{attr:'role="alert"',usage:"즉각 읽혀야 하는 중요 메시지",example:'<div role="alert">오류가 발생했습니다.</div>'}].map(e=>r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"180px 1fr",gap:"var(--spacing-4)",padding:"var(--spacing-3) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)",alignItems:"start"},children:[r.jsx("code",{style:{fontFamily:"monospace",fontSize:11,color:"var(--color-primary-600)",fontWeight:"var(--font-weight-bold)",background:"var(--color-common-surface-brand-subtlest)",padding:"var(--spacing-0-5) var(--spacing-1-5)",borderRadius:4},children:e.attr}),r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:13,color:"var(--color-common-text-subtle)",marginBottom:"var(--spacing-1)"},children:e.usage}),r.jsx("code",{style:{fontFamily:"monospace",fontSize:11,color:"var(--color-common-text-subtlest)",background:"var(--color-common-surface-neutral-subtlest)",padding:"var(--spacing-1) var(--spacing-2)",borderRadius:4,display:"block"},children:e.example})]})]},e.attr))}),r.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"보험 서비스 특화 체크리스트"}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-2)"},children:[{category:"약관/동의서",items:["긴 약관 텍스트에 heading 구조 사용","체크박스에 aria-required 적용",'"전체 동의" 체크박스에 aria-controls로 하위 항목 연결']},{category:"보험료 계산기",items:["슬라이더에 aria-valuemin/max/now 제공",'실시간 계산 결과에 aria-live="polite" 적용','화폐 금액 읽기 방식 지정 (82400 → "8만 2천 4백원")']},{category:"청구/접수 폼",items:["폼 오류 시 첫 번째 오류 항목으로 포커스 이동","날짜 입력에 format 힌트(aria-describedby) 제공","파일 업로드 완료 시 aria-live로 알림"]},{category:"가입 완료 화면",items:['성공 메시지에 role="status" 사용',"증권번호를 명확하게 읽을 수 있도록 aria-label 제공","다음 단계 안내 링크에 명확한 텍스트 제공"]}].map(e=>r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:10,border:"1px solid var(--color-common-stroke-default)",overflow:"hidden"},children:[r.jsx("div",{style:{background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",padding:"var(--spacing-2) var(--spacing-4)",fontSize:12,fontWeight:"var(--font-weight-bold)"},children:e.category}),r.jsx("div",{style:{padding:"var(--spacing-3) var(--spacing-4)"},children:e.items.map(o=>r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)",padding:"var(--spacing-1) 0",fontSize:13,color:"var(--color-common-text-subtle)",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)"},children:[r.jsx("span",{style:{color:"var(--color-success-base)",fontWeight:"var(--font-weight-bold)",flexShrink:0},children:"□"}),o]},o))})]},e.category))})]})};var v,m,p;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: '접근성 개요',
  render: () => {
    const principles = [{
      code: 'P',
      title: 'Perceivable',
      label: '인식 가능',
      desc: '모든 UI 정보와 컴포넌트는 사용자가 인식할 수 있어야 합니다. 이미지에 대체 텍스트를 제공하고, 색상만으로 정보를 전달하지 않습니다.'
    }, {
      code: 'O',
      title: 'Operable',
      label: '운용 가능',
      desc: '모든 기능을 키보드로 사용할 수 있어야 합니다. 시간 제한이 있는 콘텐츠는 조정하거나 끌 수 있어야 합니다.'
    }, {
      code: 'U',
      title: 'Understandable',
      label: '이해 가능',
      desc: 'UI 텍스트와 동작이 이해하기 쉬워야 합니다. 오류 메시지는 구체적이어야 하며 해결 방법을 안내해야 합니다.'
    }, {
      code: 'R',
      title: 'Robust',
      label: '견고함',
      desc: '보조 기술(스크린 리더, 확대 소프트웨어 등)이 콘텐츠를 올바르게 해석할 수 있어야 합니다.'
    }];
    return <div style={{
      maxWidth: 900
    }}>\r
        <SectionHeading title="접근성 개요" sub="MDS는 WCAG 2.1 AA 기준을 준수해요. 네 가지 원칙(POUR)에 기반해요." />\r
\r
        <CalloutBox type="info">\r
          보험은 고령층 사용자 비중이 높아요. 접근성은 법적 의무를 넘어 더 많은 고객에게\r
          동등한 서비스를 제공하기 위한 핵심 품질 기준이에요.\r
        </CalloutBox>\r
\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 'var(--spacing-4)',
        marginBottom: 'var(--spacing-10)'
      }}>\r
          {principles.map(p => <div key={p.code} style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          border: '1px solid var(--color-common-stroke-default)',
          display: 'flex',
          gap: 'var(--spacing-4)'
        }}>\r
              <div style={{
            width: 40,
            height: 40,
            background: 'var(--color-primary-600)',
            color: 'var(--color-common-text-inverse)',
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            fontWeight: 'var(--font-weight-bold)',
            flexShrink: 0
          }}>\r
                {p.code}\r
              </div>\r
              <div>\r
                <div style={{
              fontSize: 12,
              color: 'var(--color-common-text-subtlest)',
              marginBottom: 'var(--spacing-0-5)'
            }}>{p.title}</div>\r
                <h3 style={{
              fontSize: 15,
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-common-text-default)',
              margin: '0 0 var(--spacing-1-5)'
            }}>{p.label}</h3>\r
                <p style={{
              fontSize: 13,
              color: 'var(--color-common-text-subtle)',
              lineHeight: 1.65,
              margin: 0
            }}>{p.desc}</p>\r
              </div>\r
            </div>)}\r
        </div>\r
\r
        {/* WCAG 등급 */}\r
        <h3 style={{
        fontSize: 16,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-3)'
      }}>WCAG 등급</h3>\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 'var(--spacing-3)'
      }}>\r
          {[{
          level: 'A',
          color: 'var(--color-warning-base)',
          bg: 'var(--color-warning-light)',
          desc: '최소 요구사항. 이 기준을 충족하지 못하면 보조 기술로 콘텐츠에 접근이 불가해요.'
        }, {
          level: 'AA',
          color: 'var(--color-success-base)',
          bg: 'var(--color-success-light)',
          desc: 'MDS 목표 등급. 대부분의 법적 요구사항이 이 기준을 참조해요. (장애인차별금지법)'
        }, {
          level: 'AAA',
          color: 'var(--color-info-base)',
          bg: 'var(--color-common-surface-information-subtle)',
          desc: '최고 등급. 가능한 범위 내에서 AAA 기준을 추가로 달성하도록 노력해요.'
        }].map(g => <div key={g.level} style={{
          background: g.bg,
          borderRadius: 10,
          padding: 'var(--spacing-4)'
        }}>\r
              <div style={{
            fontSize: 24,
            fontWeight: 'var(--font-weight-bold)',
            color: g.color,
            marginBottom: 'var(--spacing-1-5)'
          }}>WCAG {g.level}</div>\r
              <p style={{
            fontSize: 12,
            color: g.color,
            lineHeight: 1.6,
            margin: 0
          }}>{g.desc}</p>\r
            </div>)}\r
        </div>\r
      </div>;
  }
}`,...(p=(m=n.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,f,b;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: '색상 & 대비',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <SectionHeading title="색상 & 대비" sub="색상만으로 정보를 전달하지 않고, 충분한 명도 대비를 확보해요." />\r
\r
      <DoDont title="색상과 아이콘/텍스트를 함께 사용하세요" dos={['오류 상태: 빨간색 테두리 + 오류 아이콘 + "필수 항목입니다" 텍스트', '성공 상태: 초록색 배경 + 체크 아이콘 + "확인되었습니다" 텍스트', '필수 항목 표시: 레이블 옆 빨간 별표(*) + aria-required="true"']} donts={['오류 상태를 빨간색 테두리만으로 표현', '"빨간색으로 표시된 항목을 확인하세요"처럼 색상으로만 안내', '링크를 색상으로만 구분 (하이퍼링크에 밑줄 제거)']} />\r
\r
      {/* 실제 예시 */}\r
      <div style={{
      marginTop: 'var(--spacing-6)'
    }}>\r
        <h3 style={{
        fontSize: 15,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-4)'
      }}>실제 예시 — 인풋 오류 상태</h3>\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--spacing-5)'
      }}>\r
          {/* DO */}\r
          <div style={{
          background: 'var(--color-success-light)',
          border: '1px solid var(--color-success-base)',
          borderRadius: 10,
          padding: 'var(--spacing-4)'
        }}>\r
            <div style={{
            fontSize: 11,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-success-dark)',
            marginBottom: 'var(--spacing-3)'
          }}>DO — 색상 + 텍스트 + 아이콘</div>\r
            <label style={{
            fontSize: 13,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            display: 'block',
            marginBottom: 'var(--spacing-1-5)'
          }}>\r
              주민등록번호 <span style={{
              color: 'var(--color-danger-base)'
            }}>*</span>\r
            </label>\r
            <div style={{
            border: '2px solid var(--color-danger-base)',
            borderRadius: 8,
            padding: 'var(--spacing-2) var(--spacing-3)',
            fontSize: 13,
            color: 'var(--color-common-text-default)',
            background: 'var(--color-common-surface-page)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>\r
              <span>123456-</span>\r
              <span style={{
              color: 'var(--color-danger-base)',
              fontWeight: 'var(--font-weight-bold)'
            }}>!</span>\r
            </div>\r
            <div style={{
            display: 'flex',
            gap: 'var(--spacing-1)',
            alignItems: 'center',
            marginTop: 'var(--spacing-1-5)'
          }}>\r
              <span style={{
              color: 'var(--color-danger-base)',
              fontSize: 14,
              fontWeight: 'var(--font-weight-bold)'
            }}>!</span>\r
              <span style={{
              fontSize: 12,
              color: 'var(--color-danger-dark)'
            }}>주민등록번호 형식이 올바르지 않습니다. (예: 123456-7890123)</span>\r
            </div>\r
          </div>\r
\r
          {/* DON'T */}\r
          <div style={{
          background: 'var(--color-danger-light)',
          border: '1px solid var(--color-danger-base)',
          borderRadius: 10,
          padding: 'var(--spacing-4)'
        }}>\r
            <div style={{
            fontSize: 11,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-danger-dark)',
            marginBottom: 'var(--spacing-3)'
          }}>DON'T — 색상만으로 오류 표현</div>\r
            <label style={{
            fontSize: 13,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            display: 'block',
            marginBottom: 'var(--spacing-1-5)'
          }}>\r
              주민등록번호\r
            </label>\r
            <div style={{
            border: '2px solid var(--color-danger-base)',
            borderRadius: 8,
            padding: 'var(--spacing-2) var(--spacing-3)',
            fontSize: 13,
            color: 'var(--color-common-text-default)',
            background: 'var(--color-danger-light)'
          }}>\r
              123456-\r
            </div>\r
            {/* 오류 메시지 없음 — 색상만으로 표현 */}\r
          </div>\r
        </div>\r
      </div>\r
    </div>
}`,...(b=(f=l.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var x,h,y;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: '키보드 접근성',
  render: () => {
    const [focusedItem, setFocusedItem] = useState<number | null>(null);
    const items = ['자동차보험', '화재보험', '여행보험', '건강보험'];
    return <div style={{
      maxWidth: 900
    }}>\r
        <SectionHeading title="키보드 접근성" sub="모든 인터랙티브 요소는 키보드만으로 사용할 수 있어야 해요." />\r
\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--spacing-5)',
        marginBottom: 'var(--spacing-8)'
      }}>\r
          <div>\r
            <h3 style={{
            fontSize: 15,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-3)'
          }}>필수 키보드 동작</h3>\r
            {[{
            key: 'Tab',
            action: '다음 인터랙티브 요소로 이동'
          }, {
            key: 'Shift+Tab',
            action: '이전 인터랙티브 요소로 이동'
          }, {
            key: 'Enter / Space',
            action: '버튼, 링크, 체크박스 활성화'
          }, {
            key: 'Esc',
            action: '모달, 드롭다운, 팝오버 닫기'
          }, {
            key: '↑ ↓',
            action: '목록, 드롭다운 항목 탐색'
          }, {
            key: 'Home / End',
            action: '목록 첫/끝 항목으로 이동'
          }].map(({
            key,
            action
          }) => <div key={key} style={{
            display: 'grid',
            gridTemplateColumns: '140px 1fr',
            gap: 'var(--spacing-3)',
            padding: 'var(--spacing-2) 0',
            borderBottom: '1px solid var(--color-common-surface-neutral-subtlest)',
            alignItems: 'center'
          }}>\r
                <code style={{
              fontFamily: 'monospace',
              fontSize: 11,
              background: 'var(--color-common-surface-neutral-subtlest)',
              border: '1px solid var(--color-common-stroke-default)',
              borderRadius: 4,
              padding: 'var(--spacing-0-5) var(--spacing-1-5)',
              color: 'var(--color-common-text-subtle)'
            }}>\r
                  {key}\r
                </code>\r
                <span style={{
              fontSize: 13,
              color: 'var(--color-common-text-subtle)'
            }}>{action}</span>\r
              </div>)}\r
          </div>\r
\r
          <div>\r
            <h3 style={{
            fontSize: 15,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-3)'
          }}>포커스 링 직접 체험</h3>\r
            <CalloutBox type="tip">\r
              Tab 키를 눌러 포커스를 이동해보세요.\r
            </CalloutBox>\r
            <div role="listbox" aria-label="보험 상품 목록" style={{
            background: 'var(--color-common-surface-sunken)',
            borderRadius: 10,
            border: '1px solid var(--color-common-stroke-default)',
            overflow: 'hidden'
          }}>\r
              {items.map((item, i) => <div key={item} role="option" tabIndex={0} aria-selected={focusedItem === i} onFocus={() => setFocusedItem(i)} onBlur={() => setFocusedItem(null)} style={{
              padding: 'var(--spacing-3) var(--spacing-4)',
              fontSize: 13,
              color: 'var(--color-common-text-default)',
              borderBottom: i < items.length - 1 ? '1px solid var(--color-common-stroke-default)' : 'none',
              cursor: 'pointer',
              outline: focusedItem === i ? '2px solid var(--color-primary-600)' : 'none',
              outlineOffset: -2,
              background: focusedItem === i ? 'var(--color-common-surface-brand-subtlest)' : 'var(--color-common-surface-page)',
              transition: 'background 100ms'
            }}>\r
                  {item}\r
                </div>)}\r
            </div>\r
            <div style={{
            fontSize: 11,
            color: 'var(--color-common-text-disabled)',
            marginTop: 'var(--spacing-2)'
          }}>\r
              outline: 2px solid var(--color-common-stroke-focused)\r
            </div>\r
          </div>\r
        </div>\r
\r
        <DoDont title="포커스 링 가이드" dos={['포커스 링은 항상 표시하세요 (outline: none 제거)', "포커스 링에 브랜드 색상(colorTokens['common/stroke/focused']) 사용", '포커스 링의 명도 대비 3:1 이상 확보', 'focus-visible 가상 클래스로 마우스 클릭 시 링 숨기기']} donts={['outline: none / outline: 0 사용', '포커스 링을 배경색과 같은 색으로 사용', '커스텀 포커스 스타일 없이 브라우저 기본 파란 테두리에 의존']} />\r
      </div>;
  }
}`,...(y=(h=s.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var k,S,j;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'ARIA & 스크린 리더',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <SectionHeading title="ARIA & 스크린 리더" sub="시각 정보가 없어도 의미를 전달할 수 있도록 마크업을 구성해요." />\r
\r
      <CalloutBox type="info">\r
        ARIA(Accessible Rich Internet Applications)는 HTML의 의미를 보조 기술에 추가 전달해요.\r
        단, 의미론적 HTML 요소가 있다면 ARIA 대신 기본 요소를 우선 사용하세요.\r
      </CalloutBox>\r
\r
      {/* 핵심 ARIA 속성 */}\r
      <h3 style={{
      fontSize: 15,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      marginBottom: 'var(--spacing-3)'
    }}>보험 UI에서 자주 사용하는 ARIA 속성</h3>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
      marginBottom: 'var(--spacing-8)'
    }}>\r
        {[{
        attr: 'aria-label',
        usage: '시각적으로 표시되지 않는 이름 제공',
        example: '<button aria-label="검색">아이콘만 있는 버튼</button>'
      }, {
        attr: 'aria-required="true"',
        usage: '필수 입력 항목 표시',
        example: '<input aria-required="true" />'
      }, {
        attr: 'aria-invalid="true"',
        usage: '유효성 검사 실패 상태',
        example: '<input aria-invalid="true" aria-describedby="error-msg" />'
      }, {
        attr: 'aria-describedby',
        usage: '추가 설명 텍스트와 연결',
        example: '<input aria-describedby="hint" /> <span id="hint">8자 이상</span>'
      }, {
        attr: 'aria-expanded',
        usage: '드롭다운, 아코디언 열림/닫힘 상태',
        example: '<button aria-expanded="false" aria-controls="menu">메뉴</button>'
      }, {
        attr: 'aria-live="polite"',
        usage: '동적으로 변경되는 콘텐츠 알림',
        example: '<div aria-live="polite">보험료: 82,400원</div>'
      }, {
        attr: 'role="alert"',
        usage: '즉각 읽혀야 하는 중요 메시지',
        example: '<div role="alert">오류가 발생했습니다.</div>'
      }].map(item => <div key={item.attr} style={{
        display: 'grid',
        gridTemplateColumns: '180px 1fr',
        gap: 'var(--spacing-4)',
        padding: 'var(--spacing-3) 0',
        borderBottom: '1px solid var(--color-common-surface-neutral-subtlest)',
        alignItems: 'start'
      }}>\r
            <code style={{
          fontFamily: 'monospace',
          fontSize: 11,
          color: 'var(--color-primary-600)',
          fontWeight: 'var(--font-weight-bold)',
          background: 'var(--color-common-surface-brand-subtlest)',
          padding: 'var(--spacing-0-5) var(--spacing-1-5)',
          borderRadius: 4
        }}>\r
              {item.attr}\r
            </code>\r
            <div>\r
              <div style={{
            fontSize: 13,
            color: 'var(--color-common-text-subtle)',
            marginBottom: 'var(--spacing-1)'
          }}>{item.usage}</div>\r
              <code style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: 'var(--color-common-text-subtlest)',
            background: 'var(--color-common-surface-neutral-subtlest)',
            padding: 'var(--spacing-1) var(--spacing-2)',
            borderRadius: 4,
            display: 'block'
          }}>\r
                {item.example}\r
              </code>\r
            </div>\r
          </div>)}\r
      </div>\r
\r
      {/* 보험 특화 예시 */}\r
      <h3 style={{
      fontSize: 15,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      marginBottom: 'var(--spacing-3)'
    }}>\r
        보험 서비스 특화 체크리스트\r
      </h3>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-2)'
    }}>\r
        {[{
        category: '약관/동의서',
        items: ['긴 약관 텍스트에 heading 구조 사용', '체크박스에 aria-required 적용', '"전체 동의" 체크박스에 aria-controls로 하위 항목 연결']
      }, {
        category: '보험료 계산기',
        items: ['슬라이더에 aria-valuemin/max/now 제공', '실시간 계산 결과에 aria-live="polite" 적용', '화폐 금액 읽기 방식 지정 (82400 → "8만 2천 4백원")']
      }, {
        category: '청구/접수 폼',
        items: ['폼 오류 시 첫 번째 오류 항목으로 포커스 이동', '날짜 입력에 format 힌트(aria-describedby) 제공', '파일 업로드 완료 시 aria-live로 알림']
      }, {
        category: '가입 완료 화면',
        items: ['성공 메시지에 role="status" 사용', '증권번호를 명확하게 읽을 수 있도록 aria-label 제공', '다음 단계 안내 링크에 명확한 텍스트 제공']
      }].map(section => <div key={section.category} style={{
        background: 'var(--color-common-surface-sunken)',
        borderRadius: 10,
        border: '1px solid var(--color-common-stroke-default)',
        overflow: 'hidden'
      }}>\r
            <div style={{
          background: 'var(--color-primary-600)',
          color: 'var(--color-common-text-inverse)',
          padding: 'var(--spacing-2) var(--spacing-4)',
          fontSize: 12,
          fontWeight: 'var(--font-weight-bold)'
        }}>\r
              {section.category}\r
            </div>\r
            <div style={{
          padding: 'var(--spacing-3) var(--spacing-4)'
        }}>\r
              {section.items.map(item => <div key={item} style={{
            display: 'flex',
            gap: 'var(--spacing-2)',
            padding: 'var(--spacing-1) 0',
            fontSize: 13,
            color: 'var(--color-common-text-subtle)',
            borderBottom: '1px solid var(--color-common-surface-neutral-subtlest)'
          }}>\r
                  <span style={{
              color: 'var(--color-success-base)',
              fontWeight: 'var(--font-weight-bold)',
              flexShrink: 0
            }}>□</span>\r
                  {item}\r
                </div>)}\r
            </div>\r
          </div>)}\r
      </div>\r
    </div>
}`,...(j=(S=c.parameters)==null?void 0:S.docs)==null?void 0:j.source}}};const R=["Overview","ColorAndContrast","KeyboardAccess","AriaAndScreenReader"];export{c as AriaAndScreenReader,l as ColorAndContrast,s as KeyboardAccess,n as Overview,R as __namedExportsOrder,B as default};
