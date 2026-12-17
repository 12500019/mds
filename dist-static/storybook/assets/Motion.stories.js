import{j as r}from"./jsx-runtime-BjG_zV1W.js";import{r as i}from"./index-BSnFy17d.js";import{e as s,d}from"./motion-VHIkMJz7.js";const A={title:"파운데이션/Motion",parameters:{layout:"padded",docs:{description:{component:"MDS 모션(Motion) 시스템. 시간, 이징, 애니메이션 패턴에 대한 원칙과 토큰을 제공해요."}}}};function b({title:a,sub:o}){return r.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[r.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:a}),r.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:o})]})}function h({children:a,type:o="info"}){const t={info:{bg:"var(--color-common-surface-information-subtle)",border:"var(--color-info-base)",color:"var(--color-common-text-information)"},warning:{bg:"var(--color-warning-light)",border:"var(--color-warning-base)",color:"var(--color-warning-dark)"},tip:{bg:"var(--color-success-light)",border:"var(--color-success-base)",color:"var(--color-success-dark)"}}[o];return r.jsx("div",{style:{background:t.bg,borderLeft:`4px solid ${t.border}`,borderRadius:"0 8px 8px 0",padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:t.color,lineHeight:1.6,marginBottom:"var(--spacing-6)"},children:a})}const g={name:"지속 시간",render:()=>{const[a,o]=i.useState(null),[t,n]=i.useState({}),l=[{key:"instant",ms:parseInt(d.instant),label:"Instant",usage:"즉각 상태 변경 (체크박스, 라디오 토글)",bg:"var(--color-common-surface-neutral-subtlest)",accent:"var(--color-common-text-disabled)"},{key:"fast",ms:parseInt(d.fast),label:"Fast (100ms)",usage:"마이크로 인터랙션 (버튼 hover, 포커스 링)",bg:"var(--color-common-surface-brand-subtlest)",accent:"var(--color-primary-600)"},{key:"normal",ms:parseInt(d.normal),label:"Normal (200ms)",usage:"드롭다운 열기, 툴팁 표시, 탭 전환",bg:"var(--color-common-surface-information-subtle)",accent:"var(--color-info-base)"},{key:"slow",ms:parseInt(d.slow),label:"Slow (300ms)",usage:"모달 등장, 사이드바 슬라이드, 페이지 전환",bg:"var(--color-success-light)",accent:"var(--color-success-base)"},{key:"xslow",ms:parseInt(d.xslow),label:"X-Slow (500ms)",usage:"온보딩 애니메이션, 성공 상태 피드백",bg:"var(--color-warning-light)",accent:"var(--color-warning-base)"}],m=(e,c)=>{o(e),n(f=>({...f,[e]:100})),setTimeout(()=>{n(f=>({...f,[e]:0}))},c+50),setTimeout(()=>{o(null)},c+200)};return r.jsxs("div",{style:{maxWidth:800},children:[r.jsx(b,{title:"Duration Scale",sub:"각 재생 버튼을 눌러 실제 지속 시간을 체감해보세요."}),r.jsx(h,{type:"info",children:"모션 지속 시간은 요소의 크기와 이동 거리에 비례해야 해요. 작은 인라인 요소는 짧게, 화면 전체를 덮는 오버레이는 길게 설정하세요."}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-3)"},children:l.map(e=>r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:10,padding:"var(--spacing-3-5) var(--spacing-4-5)",border:"1px solid var(--color-common-stroke-default)",display:"grid",gridTemplateColumns:"180px 1fr 90px",alignItems:"center",gap:"var(--spacing-4)"},children:[r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:13,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:e.label}),r.jsxs("code",{style:{fontSize:11,color:"var(--color-common-text-subtlest)",fontFamily:"monospace"},children:["duration.",e.key]})]}),r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-1)"},children:[r.jsx("div",{style:{fontSize:12,color:"var(--color-common-text-subtle)"},children:e.usage}),r.jsx("div",{style:{height:4,background:"var(--color-common-stroke-default)",borderRadius:2,overflow:"hidden"},children:r.jsx("div",{style:{height:"100%",width:`${t[e.key]??0}%`,background:e.accent,borderRadius:2,transition:a===e.key?`width ${e.ms}ms linear`:"width 150ms ease"}})})]}),r.jsx("button",{onClick:()=>m(e.key,e.ms),style:{background:e.accent,color:"var(--color-common-text-inverse)",border:"none",borderRadius:7,padding:"var(--spacing-2) var(--spacing-3-5)",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer",opacity:a===e.key?.6:1},children:"재생"})]},e.key))})]})}},v={name:"이징 함수",render:()=>{const a=[{key:"standard",label:"Standard",value:s.standard,usage:"대부분의 UI 전환에 사용. 자연스럽고 빠른 시작, 부드러운 종료.",when:"버튼 호버, 색상 전환, 크기 변경"},{key:"enter",label:"Enter",value:s.enter,usage:"요소가 화면에 진입할 때. 느리게 시작해 빠르게 안착.",when:"모달 등장, 드롭다운 열기, 토스트 슬라이드 인"},{key:"exit",label:"Exit",value:s.exit,usage:"요소가 화면에서 퇴장할 때. 빠르게 시작해 사라짐.",when:"모달 닫기, 드롭다운 닫기, 토스트 페이드 아웃"},{key:"emphasized",label:"Emphasized",value:s.emphasized,usage:"중요한 전환이나 주목이 필요한 요소. 결정적인 느낌을 줌.",when:"성공/오류 상태 전환, 주요 컨텐츠 변경"},{key:"spring",label:"Spring",value:s.spring,usage:"탄성 피드백. 생동감 있는 인터랙션을 위해 조심스럽게 사용.",when:"확인 애니메이션, 선택 토글, 좋아요 버튼"},{key:"smooth",label:"Smooth",value:s.smooth,usage:"천천히 시작해 천천히 멈춰서 움직임 전체가 보여요.",when:"아코디언 펼침·접힘, 높이가 바뀌는 영역"}];return r.jsxs("div",{style:{maxWidth:800},children:[r.jsx(b,{title:"Easing Functions",sub:"같은 지속 시간이라도 이징에 따라 움직임의 성격이 달라져요."}),r.jsx(h,{type:"tip",children:"Enter와 Exit 이징은 반드시 쌍으로 사용하세요. 요소가 진입하는 방향과 퇴장하는 방향이 다르면 어색한 모션이 돼요."}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)"},children:a.map(o=>{const[t,n]=i.useState(!1);return r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",border:"1px solid var(--color-common-stroke-default)",borderRadius:12,padding:"var(--spacing-5)",display:"grid",gridTemplateColumns:"140px 1fr 120px",gap:"var(--spacing-5)",alignItems:"center"},children:[r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)"},children:o.label}),r.jsx("code",{style:{fontSize:10,color:"var(--color-common-text-subtlest)",fontFamily:"monospace",wordBreak:"break-all"},children:o.value})]}),r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:13,color:"var(--color-common-text-subtle)",marginBottom:"var(--spacing-1)"},children:o.usage}),r.jsx("div",{style:{fontSize:11,color:"var(--color-common-text-disabled)"},children:o.when}),r.jsx("div",{style:{position:"relative",height:8,background:"var(--color-common-stroke-default)",borderRadius:4,marginTop:"var(--spacing-2)",overflow:"hidden"},children:r.jsx("div",{style:{position:"absolute",left:t?"calc(100% - 16px)":0,width:16,height:8,background:"var(--color-primary-600)",borderRadius:4,transition:t?`left 400ms ${o.value}`:"left 0ms"}})})]}),r.jsx("button",{onClick:()=>{n(!1),requestAnimationFrame(()=>{requestAnimationFrame(()=>n(!0))})},style:{background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:7,padding:"var(--spacing-2) var(--spacing-4)",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"미리보기"})]},o.key)})})]})}},u={name:"애니메이션 패턴",render:()=>{const[a,o]=i.useState(!1),[t,n]=i.useState(!1),[l,m]=i.useState(!1),[e,c]=i.useState(!1);return r.jsxs("div",{style:{maxWidth:800},children:[r.jsx(b,{title:"애니메이션 패턴",sub:"MDS에서 사용하는 표준 애니메이션 패턴."}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-5)"},children:[r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:12,padding:"var(--spacing-5)",border:"1px solid var(--color-common-stroke-default)"},children:[r.jsx("div",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-1)"},children:"Fade In/Out"}),r.jsxs("div",{style:{fontSize:12,color:"var(--color-common-text-subtlest)",marginBottom:"var(--spacing-4)"},children:["투명도 변화. 토스트, 툴팁, 오버레이 스크림에 사용.",r.jsx("br",{}),"duration: normal (200ms), easing: standard"]}),r.jsx("div",{style:{height:80,display:"flex",alignItems:"center",justifyContent:"center",background:"var(--color-common-surface-page)",borderRadius:8,border:"1px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-3)"},children:a&&r.jsx("div",{style:{background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",borderRadius:8,padding:"var(--spacing-2) var(--spacing-5)",fontSize:13,fontWeight:"var(--font-weight-bold)",animation:"none",opacity:a?1:0,transition:"opacity 200ms cubic-bezier(0.2, 0.0, 0.0, 1.0)"},children:"토스트 메시지"})}),r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)"},children:[r.jsx("button",{onClick:()=>o(!0),style:{flex:1,background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:7,padding:"var(--spacing-2) 0",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"Fade In"}),r.jsx("button",{onClick:()=>o(!1),style:{flex:1,background:"var(--color-common-surface-neutral-subtlest)",color:"var(--color-common-text-subtle)",border:"none",borderRadius:7,padding:"var(--spacing-2) 0",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"Fade Out"})]})]}),r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:12,padding:"var(--spacing-5)",border:"1px solid var(--color-common-stroke-default)"},children:[r.jsx("div",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-1)"},children:"Slide In/Out"}),r.jsxs("div",{style:{fontSize:12,color:"var(--color-common-text-subtlest)",marginBottom:"var(--spacing-4)"},children:["위치 이동. 드롭다운, 사이드바, 바텀 시트에 사용.",r.jsx("br",{}),"duration: slow (300ms), easing: enter/exit"]}),r.jsx("div",{style:{height:80,overflow:"hidden",background:"var(--color-common-surface-page)",borderRadius:8,border:"1px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-3)",position:"relative"},children:r.jsx("div",{style:{position:"absolute",top:0,left:0,right:0,background:"var(--color-common-text-default)",color:"var(--color-common-text-inverse)",padding:"var(--spacing-2) var(--spacing-4)",fontSize:13,transform:t?"translateY(0)":"translateY(-100%)",transition:t?"transform 300ms cubic-bezier(0.0, 0.0, 0.2, 1.0)":"transform 300ms cubic-bezier(0.4, 0.0, 1.0, 1.0)"},children:"드롭다운 메뉴"})}),r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)"},children:[r.jsx("button",{onClick:()=>n(!0),style:{flex:1,background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:7,padding:"var(--spacing-2) 0",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"Slide In"}),r.jsx("button",{onClick:()=>n(!1),style:{flex:1,background:"var(--color-common-surface-neutral-subtlest)",color:"var(--color-common-text-subtle)",border:"none",borderRadius:7,padding:"var(--spacing-2) 0",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"Slide Out"})]})]}),r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:12,padding:"var(--spacing-5)",border:"1px solid var(--color-common-stroke-default)"},children:[r.jsx("div",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-1)"},children:"Scale"}),r.jsxs("div",{style:{fontSize:12,color:"var(--color-common-text-subtlest)",marginBottom:"var(--spacing-4)"},children:["크기 변화. 팝오버, 컨텍스트 메뉴 등장에 사용.",r.jsx("br",{}),"duration: fast (100ms), easing: spring"]}),r.jsx("div",{style:{height:80,display:"flex",alignItems:"center",justifyContent:"center",background:"var(--color-common-surface-page)",borderRadius:8,border:"1px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-3)"},children:r.jsx("div",{style:{background:"var(--color-common-surface-page)",border:"1px solid var(--color-common-stroke-default)",borderRadius:10,padding:"var(--spacing-2) var(--spacing-5)",fontSize:13,color:"var(--color-common-text-subtle)",boxShadow:"0 4px 6px rgba(0,0,0,0.07)",transform:l?"scale(1)":"scale(0.8)",opacity:l?1:0,transition:l?"transform 100ms cubic-bezier(0.34, 1.56, 0.64, 1.0), opacity 100ms":"transform 100ms, opacity 100ms",transformOrigin:"top center"},children:"팝오버 메뉴"})}),r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)"},children:[r.jsx("button",{onClick:()=>m(!0),style:{flex:1,background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:7,padding:"var(--spacing-2) 0",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"Scale In"}),r.jsx("button",{onClick:()=>m(!1),style:{flex:1,background:"var(--color-common-surface-neutral-subtlest)",color:"var(--color-common-text-subtle)",border:"none",borderRadius:7,padding:"var(--spacing-2) 0",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"Scale Out"})]})]}),r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:12,padding:"var(--spacing-5)",border:"1px solid var(--color-common-stroke-default)"},children:[r.jsx("div",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-1)"},children:"Success Feedback"}),r.jsxs("div",{style:{fontSize:12,color:"var(--color-common-text-subtlest)",marginBottom:"var(--spacing-4)"},children:["완료 상태 피드백. 보험 가입 완료, 결제 성공 등.",r.jsx("br",{}),"duration: xslow (500ms), easing: spring"]}),r.jsx("div",{style:{height:80,display:"flex",alignItems:"center",justifyContent:"center",background:"var(--color-common-surface-page)",borderRadius:8,border:"1px solid var(--color-common-stroke-default)",marginBottom:"var(--spacing-3)"},children:r.jsx("div",{style:{width:48,height:48,borderRadius:"50%",background:e?"var(--color-success-base)":"var(--color-common-stroke-default)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,color:"var(--color-common-text-inverse)",transition:"background 500ms cubic-bezier(0.34, 1.56, 0.64, 1.0)",transform:e?"scale(1.2)":"scale(1)",transitionProperty:"background, transform"},children:e?"✓":"○"})}),r.jsx("button",{onClick:()=>{c(!1),setTimeout(()=>c(!0),50)},style:{width:"100%",background:"var(--color-success-base)",color:"var(--color-common-text-inverse)",border:"none",borderRadius:7,padding:"var(--spacing-2) 0",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer"},children:"가입 완료"})]})]}),r.jsx("div",{style:{marginTop:"var(--spacing-6)"},children:r.jsxs(h,{type:"warning",children:[r.jsx("strong",{children:"prefers-reduced-motion"})," 미디어 쿼리를 항상 준수하세요. MDS의 global.css는 이 설정을 기본 지원해요. 모션에 민감한 사용자를 위해 모든 전환 시간을 0.01ms로 줄여요."]})})]})}},p={name:"모션 원칙",render:()=>{const a=[{title:"목적이 있는 모션",desc:"모든 애니메이션은 사용자가 상태 변화를 이해하도록 돕거나, 계층 구조를 명확히 하거나, 중요한 이벤트에 주목하게 해야 해요. 장식적 모션은 사용하지 않아요.",good:["모달 등장 시 배경 어두워짐 → 레이어 계층 인식","보험 가입 완료 체크 애니메이션 → 성공 상태 확인"],bad:["로딩 없이 버튼에 반복 회전 효과","페이지 스크롤 시 모든 요소 순차 등장"]},{title:"빠르고 부드러운 응답",desc:"인터랙션 응답은 항상 100ms 이내(Fast)로 시작해야 해요. 실제 처리 시간이 길더라도 즉각적인 시각적 피드백을 제공하세요.",good:["버튼 클릭 즉시 활성 상태(pressed) 표시","입력 즉시 유효성 검사 결과 표시"],bad:["클릭 후 0.5초 후 응답","폼 제출 후 피드백 없이 화면 이동"]},{title:"일관된 방향성",desc:"관련 요소는 같은 방향으로 이동해야 해요. 다음 단계는 오른쪽에서 등장하고, 이전 단계는 왼쪽으로 나가는 식으로 공간적 일관성을 유지하세요.",good:["보험 가입 단계 전진 → 왼쪽에서 새 화면 슬라이드","모달 닫기 → 모달이 아래로 퇴장"],bad:["단계 전진인데 오른쪽으로 나가고 새 화면이 왼쪽에서 진입","임의의 방향으로 퇴장"]}];return r.jsxs("div",{style:{maxWidth:800},children:[r.jsx(b,{title:"모션 원칙",sub:"MDS 모션 디자인의 세 가지 핵심 원칙."}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-6)"},children:a.map((o,t)=>r.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:12,padding:"var(--spacing-6)",border:"1px solid var(--color-common-stroke-default)"},children:[r.jsxs("div",{style:{display:"flex",gap:"var(--spacing-3-5)",marginBottom:"var(--spacing-3)"},children:[r.jsx("div",{style:{width:32,height:32,background:"var(--color-primary-600)",color:"var(--color-common-text-inverse)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:"var(--font-weight-bold)",flexShrink:0},children:t+1}),r.jsx("div",{children:r.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:o.title})})]}),r.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtle)",lineHeight:1.7,margin:"0 0 var(--spacing-4)"},children:o.desc}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-3)"},children:[r.jsxs("div",{style:{background:"var(--color-success-light)",borderRadius:8,padding:"var(--spacing-3)"},children:[r.jsx("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-success-dark)",marginBottom:"var(--spacing-1-5)"},children:"DO"}),o.good.map(n=>r.jsxs("div",{style:{fontSize:12,color:"var(--color-success-dark)",display:"flex",gap:"var(--spacing-1-5)",marginBottom:"var(--spacing-1)"},children:[r.jsx("span",{style:{fontWeight:"var(--font-weight-bold)"},children:"+"}),r.jsx("span",{children:n})]},n))]}),r.jsxs("div",{style:{background:"var(--color-danger-light)",borderRadius:8,padding:"var(--spacing-3)"},children:[r.jsx("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:"var(--color-danger-dark)",marginBottom:"var(--spacing-1-5)"},children:"DON'T"}),o.bad.map(n=>r.jsxs("div",{style:{fontSize:12,color:"var(--color-danger-dark)",display:"flex",gap:"var(--spacing-1-5)",marginBottom:"var(--spacing-1)"},children:[r.jsx("span",{style:{fontWeight:"var(--font-weight-bold)"},children:"-"}),r.jsx("span",{children:n})]},n))]})]})]},o.title))})]})}};var x,y,k;g.parameters={...g.parameters,docs:{...(x=g.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: '지속 시간',
  render: () => {
    const [activeKey, setActiveKey] = useState<string | null>(null);
    const [barWidths, setBarWidths] = useState<Record<string, number>>({});
    const durations = [{
      key: 'instant',
      ms: parseInt(duration.instant),
      label: 'Instant',
      usage: '즉각 상태 변경 (체크박스, 라디오 토글)',
      bg: 'var(--color-common-surface-neutral-subtlest)',
      accent: 'var(--color-common-text-disabled)'
    }, {
      key: 'fast',
      ms: parseInt(duration.fast),
      label: 'Fast (100ms)',
      usage: '마이크로 인터랙션 (버튼 hover, 포커스 링)',
      bg: 'var(--color-common-surface-brand-subtlest)',
      accent: 'var(--color-primary-600)'
    }, {
      key: 'normal',
      ms: parseInt(duration.normal),
      label: 'Normal (200ms)',
      usage: '드롭다운 열기, 툴팁 표시, 탭 전환',
      bg: 'var(--color-common-surface-information-subtle)',
      accent: 'var(--color-info-base)'
    }, {
      key: 'slow',
      ms: parseInt(duration.slow),
      label: 'Slow (300ms)',
      usage: '모달 등장, 사이드바 슬라이드, 페이지 전환',
      bg: 'var(--color-success-light)',
      accent: 'var(--color-success-base)'
    }, {
      key: 'xslow',
      ms: parseInt(duration.xslow),
      label: 'X-Slow (500ms)',
      usage: '온보딩 애니메이션, 성공 상태 피드백',
      bg: 'var(--color-warning-light)',
      accent: 'var(--color-warning-base)'
    }];
    const handleAnimate = (key: string, ms: number) => {
      setActiveKey(key);
      setBarWidths(prev => ({
        ...prev,
        [key]: 100
      }));
      setTimeout(() => {
        setBarWidths(prev => ({
          ...prev,
          [key]: 0
        }));
      }, ms + 50);
      setTimeout(() => {
        setActiveKey(null);
      }, ms + 200);
    };
    return <div style={{
      maxWidth: 800
    }}>\r
        <SectionHeading title="Duration Scale" sub="각 재생 버튼을 눌러 실제 지속 시간을 체감해보세요." />\r
\r
        <CalloutBox type="info">\r
          모션 지속 시간은 요소의 크기와 이동 거리에 비례해야 해요.\r
          작은 인라인 요소는 짧게, 화면 전체를 덮는 오버레이는 길게 설정하세요.\r
        </CalloutBox>\r
\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-3)'
      }}>\r
          {durations.map(d => <div key={d.key} style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 10,
          padding: 'var(--spacing-3-5) var(--spacing-4-5)',
          border: '1px solid var(--color-common-stroke-default)',
          display: 'grid',
          gridTemplateColumns: '180px 1fr 90px',
          alignItems: 'center',
          gap: 'var(--spacing-4)'
        }}>\r
              <div>\r
                <div style={{
              fontSize: 13,
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-common-text-default)'
            }}>{d.label}</div>\r
                <code style={{
              fontSize: 11,
              color: 'var(--color-common-text-subtlest)',
              fontFamily: 'monospace'
            }}>\r
                  duration.{d.key}\r
                </code>\r
              </div>\r
\r
              <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-1)'
          }}>\r
                <div style={{
              fontSize: 12,
              color: 'var(--color-common-text-subtle)'
            }}>{d.usage}</div>\r
                {/* 진행 바 */}\r
                <div style={{
              height: 4,
              background: 'var(--color-common-stroke-default)',
              borderRadius: 2,
              overflow: 'hidden'
            }}>\r
                  <div style={{
                height: '100%',
                width: \`\${barWidths[d.key] ?? 0}%\`,
                background: d.accent,
                borderRadius: 2,
                transition: activeKey === d.key ? \`width \${d.ms}ms linear\` : 'width 150ms ease'
              }} />\r
                </div>\r
              </div>\r
\r
              <button onClick={() => handleAnimate(d.key, d.ms)} style={{
            background: d.accent,
            color: 'var(--color-common-text-inverse)',
            border: 'none',
            borderRadius: 7,
            padding: 'var(--spacing-2) var(--spacing-3-5)',
            fontSize: 12,
            fontWeight: 'var(--font-weight-bold)',
            cursor: 'pointer',
            opacity: activeKey === d.key ? 0.6 : 1
          }}>\r
                재생\r
              </button>\r
            </div>)}\r
        </div>\r
      </div>;
  }
}`,...(k=(y=g.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};var S,w,j;v.parameters={...v.parameters,docs:{...(S=v.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: '이징 함수',
  render: () => {
    const easings = [{
      key: 'standard',
      label: 'Standard',
      value: easing.standard,
      usage: '대부분의 UI 전환에 사용. 자연스럽고 빠른 시작, 부드러운 종료.',
      when: '버튼 호버, 색상 전환, 크기 변경'
    }, {
      key: 'enter',
      label: 'Enter',
      value: easing.enter,
      usage: '요소가 화면에 진입할 때. 느리게 시작해 빠르게 안착.',
      when: '모달 등장, 드롭다운 열기, 토스트 슬라이드 인'
    }, {
      key: 'exit',
      label: 'Exit',
      value: easing.exit,
      usage: '요소가 화면에서 퇴장할 때. 빠르게 시작해 사라짐.',
      when: '모달 닫기, 드롭다운 닫기, 토스트 페이드 아웃'
    }, {
      key: 'emphasized',
      label: 'Emphasized',
      value: easing.emphasized,
      usage: '중요한 전환이나 주목이 필요한 요소. 결정적인 느낌을 줌.',
      when: '성공/오류 상태 전환, 주요 컨텐츠 변경'
    }, {
      key: 'spring',
      label: 'Spring',
      value: easing.spring,
      usage: '탄성 피드백. 생동감 있는 인터랙션을 위해 조심스럽게 사용.',
      when: '확인 애니메이션, 선택 토글, 좋아요 버튼'
    }, {
      key: 'smooth',
      label: 'Smooth',
      value: easing.smooth,
      usage: '천천히 시작해 천천히 멈춰서 움직임 전체가 보여요.',
      when: '아코디언 펼침·접힘, 높이가 바뀌는 영역'
    }];
    return <div style={{
      maxWidth: 800
    }}>\r
        <SectionHeading title="Easing Functions" sub="같은 지속 시간이라도 이징에 따라 움직임의 성격이 달라져요." />\r
\r
        <CalloutBox type="tip">\r
          Enter와 Exit 이징은 반드시 쌍으로 사용하세요.\r
          요소가 진입하는 방향과 퇴장하는 방향이 다르면 어색한 모션이 돼요.\r
        </CalloutBox>\r
\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-4)'
      }}>\r
          {easings.map(e => {
          const [animated, setAnimated] = useState(false);
          return <div key={e.key} style={{
            background: 'var(--color-common-surface-sunken)',
            border: '1px solid var(--color-common-stroke-default)',
            borderRadius: 12,
            padding: 'var(--spacing-5)',
            display: 'grid',
            gridTemplateColumns: '140px 1fr 120px',
            gap: 'var(--spacing-5)',
            alignItems: 'center'
          }}>\r
                <div>\r
                  <div style={{
                fontSize: 14,
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-common-text-default)'
              }}>{e.label}</div>\r
                  <code style={{
                fontSize: 10,
                color: 'var(--color-common-text-subtlest)',
                fontFamily: 'monospace',
                wordBreak: 'break-all'
              }}>\r
                    {e.value}\r
                  </code>\r
                </div>\r
\r
                <div>\r
                  <div style={{
                fontSize: 13,
                color: 'var(--color-common-text-subtle)',
                marginBottom: 'var(--spacing-1)'
              }}>{e.usage}</div>\r
                  <div style={{
                fontSize: 11,
                color: 'var(--color-common-text-disabled)'
              }}>{e.when}</div>\r
                  {/* 이징 미리보기 트랙 */}\r
                  <div style={{
                position: 'relative',
                height: 8,
                background: 'var(--color-common-stroke-default)',
                borderRadius: 4,
                marginTop: 'var(--spacing-2)',
                overflow: 'hidden'
              }}>\r
                    <div style={{
                  position: 'absolute',
                  left: animated ? 'calc(100% - 16px)' : 0,
                  width: 16,
                  height: 8,
                  background: 'var(--color-primary-600)',
                  borderRadius: 4,
                  transition: animated ? \`left 400ms \${e.value}\` : 'left 0ms'
                }} />\r
                  </div>\r
                </div>\r
\r
                <button onClick={() => {
              setAnimated(false);
              requestAnimationFrame(() => {
                requestAnimationFrame(() => setAnimated(true));
              });
            }} style={{
              background: 'var(--color-primary-600)',
              color: 'var(--color-common-text-inverse)',
              border: 'none',
              borderRadius: 7,
              padding: 'var(--spacing-2) var(--spacing-4)',
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)',
              cursor: 'pointer'
            }}>\r
                  미리보기\r
                </button>\r
              </div>;
        })}\r
        </div>\r
      </div>;
  }
}`,...(j=(w=v.parameters)==null?void 0:w.docs)==null?void 0:j.source}}};var z,R,W;u.parameters={...u.parameters,docs:{...(z=u.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: '애니메이션 패턴',
  render: () => {
    const [showFade, setShowFade] = useState(false);
    const [showSlide, setShowSlide] = useState(false);
    const [showScale, setShowScale] = useState(false);
    const [checkDone, setCheckDone] = useState(false);
    return <div style={{
      maxWidth: 800
    }}>\r
        <SectionHeading title="애니메이션 패턴" sub="MDS에서 사용하는 표준 애니메이션 패턴." />\r
\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'var(--spacing-5)'
      }}>\r
          {/* 페이드 */}\r
          <div style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
            <div style={{
            fontSize: 14,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-1)'
          }}>Fade In/Out</div>\r
            <div style={{
            fontSize: 12,
            color: 'var(--color-common-text-subtlest)',
            marginBottom: 'var(--spacing-4)'
          }}>\r
              투명도 변화. 토스트, 툴팁, 오버레이 스크림에 사용.\r
              <br />duration: normal (200ms), easing: standard\r
            </div>\r
            <div style={{
            height: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-common-surface-page)',
            borderRadius: 8,
            border: '1px solid var(--color-common-stroke-default)',
            marginBottom: 'var(--spacing-3)'
          }}>\r
              {showFade && <div style={{
              background: 'var(--color-primary-600)',
              color: 'var(--color-common-text-inverse)',
              borderRadius: 8,
              padding: 'var(--spacing-2) var(--spacing-5)',
              fontSize: 13,
              fontWeight: 'var(--font-weight-bold)',
              animation: 'none',
              opacity: showFade ? 1 : 0,
              transition: 'opacity 200ms cubic-bezier(0.2, 0.0, 0.0, 1.0)'
            }}>\r
                  토스트 메시지\r
                </div>}\r
            </div>\r
            <div style={{
            display: 'flex',
            gap: 'var(--spacing-2)'
          }}>\r
              <button onClick={() => setShowFade(true)} style={{
              flex: 1,
              background: 'var(--color-primary-600)',
              color: 'var(--color-common-text-inverse)',
              border: 'none',
              borderRadius: 7,
              padding: 'var(--spacing-2) 0',
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)',
              cursor: 'pointer'
            }}>\r
                Fade In\r
              </button>\r
              <button onClick={() => setShowFade(false)} style={{
              flex: 1,
              background: 'var(--color-common-surface-neutral-subtlest)',
              color: 'var(--color-common-text-subtle)',
              border: 'none',
              borderRadius: 7,
              padding: 'var(--spacing-2) 0',
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)',
              cursor: 'pointer'
            }}>\r
                Fade Out\r
              </button>\r
            </div>\r
          </div>\r
\r
          {/* 슬라이드 */}\r
          <div style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
            <div style={{
            fontSize: 14,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-1)'
          }}>Slide In/Out</div>\r
            <div style={{
            fontSize: 12,
            color: 'var(--color-common-text-subtlest)',
            marginBottom: 'var(--spacing-4)'
          }}>\r
              위치 이동. 드롭다운, 사이드바, 바텀 시트에 사용.\r
              <br />duration: slow (300ms), easing: enter/exit\r
            </div>\r
            <div style={{
            height: 80,
            overflow: 'hidden',
            background: 'var(--color-common-surface-page)',
            borderRadius: 8,
            border: '1px solid var(--color-common-stroke-default)',
            marginBottom: 'var(--spacing-3)',
            position: 'relative'
          }}>\r
              <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              background: 'var(--color-common-text-default)',
              color: 'var(--color-common-text-inverse)',
              padding: 'var(--spacing-2) var(--spacing-4)',
              fontSize: 13,
              transform: showSlide ? 'translateY(0)' : 'translateY(-100%)',
              transition: showSlide ? 'transform 300ms cubic-bezier(0.0, 0.0, 0.2, 1.0)' : 'transform 300ms cubic-bezier(0.4, 0.0, 1.0, 1.0)'
            }}>\r
                드롭다운 메뉴\r
              </div>\r
            </div>\r
            <div style={{
            display: 'flex',
            gap: 'var(--spacing-2)'
          }}>\r
              <button onClick={() => setShowSlide(true)} style={{
              flex: 1,
              background: 'var(--color-primary-600)',
              color: 'var(--color-common-text-inverse)',
              border: 'none',
              borderRadius: 7,
              padding: 'var(--spacing-2) 0',
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)',
              cursor: 'pointer'
            }}>\r
                Slide In\r
              </button>\r
              <button onClick={() => setShowSlide(false)} style={{
              flex: 1,
              background: 'var(--color-common-surface-neutral-subtlest)',
              color: 'var(--color-common-text-subtle)',
              border: 'none',
              borderRadius: 7,
              padding: 'var(--spacing-2) 0',
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)',
              cursor: 'pointer'
            }}>\r
                Slide Out\r
              </button>\r
            </div>\r
          </div>\r
\r
          {/* 스케일 */}\r
          <div style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
            <div style={{
            fontSize: 14,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-1)'
          }}>Scale</div>\r
            <div style={{
            fontSize: 12,
            color: 'var(--color-common-text-subtlest)',
            marginBottom: 'var(--spacing-4)'
          }}>\r
              크기 변화. 팝오버, 컨텍스트 메뉴 등장에 사용.\r
              <br />duration: fast (100ms), easing: spring\r
            </div>\r
            <div style={{
            height: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-common-surface-page)',
            borderRadius: 8,
            border: '1px solid var(--color-common-stroke-default)',
            marginBottom: 'var(--spacing-3)'
          }}>\r
              <div style={{
              background: 'var(--color-common-surface-page)',
              border: '1px solid var(--color-common-stroke-default)',
              borderRadius: 10,
              padding: 'var(--spacing-2) var(--spacing-5)',
              fontSize: 13,
              color: 'var(--color-common-text-subtle)',
              boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
              transform: showScale ? 'scale(1)' : 'scale(0.8)',
              opacity: showScale ? 1 : 0,
              transition: showScale ? 'transform 100ms cubic-bezier(0.34, 1.56, 0.64, 1.0), opacity 100ms' : 'transform 100ms, opacity 100ms',
              transformOrigin: 'top center'
            }}>\r
                팝오버 메뉴\r
              </div>\r
            </div>\r
            <div style={{
            display: 'flex',
            gap: 'var(--spacing-2)'
          }}>\r
              <button onClick={() => setShowScale(true)} style={{
              flex: 1,
              background: 'var(--color-primary-600)',
              color: 'var(--color-common-text-inverse)',
              border: 'none',
              borderRadius: 7,
              padding: 'var(--spacing-2) 0',
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)',
              cursor: 'pointer'
            }}>\r
                Scale In\r
              </button>\r
              <button onClick={() => setShowScale(false)} style={{
              flex: 1,
              background: 'var(--color-common-surface-neutral-subtlest)',
              color: 'var(--color-common-text-subtle)',
              border: 'none',
              borderRadius: 7,
              padding: 'var(--spacing-2) 0',
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)',
              cursor: 'pointer'
            }}>\r
                Scale Out\r
              </button>\r
            </div>\r
          </div>\r
\r
          {/* 성공 피드백 */}\r
          <div style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
            <div style={{
            fontSize: 14,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-common-text-default)',
            marginBottom: 'var(--spacing-1)'
          }}>Success Feedback</div>\r
            <div style={{
            fontSize: 12,
            color: 'var(--color-common-text-subtlest)',
            marginBottom: 'var(--spacing-4)'
          }}>\r
              완료 상태 피드백. 보험 가입 완료, 결제 성공 등.\r
              <br />duration: xslow (500ms), easing: spring\r
            </div>\r
            <div style={{
            height: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-common-surface-page)',
            borderRadius: 8,
            border: '1px solid var(--color-common-stroke-default)',
            marginBottom: 'var(--spacing-3)'
          }}>\r
              <div style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: checkDone ? 'var(--color-success-base)' : 'var(--color-common-stroke-default)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
              color: 'var(--color-common-text-inverse)',
              transition: 'background 500ms cubic-bezier(0.34, 1.56, 0.64, 1.0)',
              transform: checkDone ? 'scale(1.2)' : 'scale(1)',
              transitionProperty: 'background, transform'
            }}>\r
                {checkDone ? '✓' : '○'}\r
              </div>\r
            </div>\r
            <button onClick={() => {
            setCheckDone(false);
            setTimeout(() => setCheckDone(true), 50);
          }} style={{
            width: '100%',
            background: 'var(--color-success-base)',
            color: 'var(--color-common-text-inverse)',
            border: 'none',
            borderRadius: 7,
            padding: 'var(--spacing-2) 0',
            fontSize: 12,
            fontWeight: 'var(--font-weight-bold)',
            cursor: 'pointer'
          }}>\r
              가입 완료\r
            </button>\r
          </div>\r
        </div>\r
\r
        <div style={{
        marginTop: 'var(--spacing-6)'
      }}>\r
          <CalloutBox type="warning">\r
            <strong>prefers-reduced-motion</strong> 미디어 쿼리를 항상 준수하세요.\r
            MDS의 global.css는 이 설정을 기본 지원해요.\r
            모션에 민감한 사용자를 위해 모든 전환 시간을 0.01ms로 줄여요.\r
          </CalloutBox>\r
        </div>\r
      </div>;
  }
}`,...(W=(R=u.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};var B,C,I;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: '모션 원칙',
  render: () => {
    const principles = [{
      title: '목적이 있는 모션',
      desc: '모든 애니메이션은 사용자가 상태 변화를 이해하도록 돕거나, 계층 구조를 명확히 하거나, 중요한 이벤트에 주목하게 해야 해요. 장식적 모션은 사용하지 않아요.',
      good: ['모달 등장 시 배경 어두워짐 → 레이어 계층 인식', '보험 가입 완료 체크 애니메이션 → 성공 상태 확인'],
      bad: ['로딩 없이 버튼에 반복 회전 효과', '페이지 스크롤 시 모든 요소 순차 등장']
    }, {
      title: '빠르고 부드러운 응답',
      desc: '인터랙션 응답은 항상 100ms 이내(Fast)로 시작해야 해요. 실제 처리 시간이 길더라도 즉각적인 시각적 피드백을 제공하세요.',
      good: ['버튼 클릭 즉시 활성 상태(pressed) 표시', '입력 즉시 유효성 검사 결과 표시'],
      bad: ['클릭 후 0.5초 후 응답', '폼 제출 후 피드백 없이 화면 이동']
    }, {
      title: '일관된 방향성',
      desc: '관련 요소는 같은 방향으로 이동해야 해요. 다음 단계는 오른쪽에서 등장하고, 이전 단계는 왼쪽으로 나가는 식으로 공간적 일관성을 유지하세요.',
      good: ['보험 가입 단계 전진 → 왼쪽에서 새 화면 슬라이드', '모달 닫기 → 모달이 아래로 퇴장'],
      bad: ['단계 전진인데 오른쪽으로 나가고 새 화면이 왼쪽에서 진입', '임의의 방향으로 퇴장']
    }];
    return <div style={{
      maxWidth: 800
    }}>\r
        <SectionHeading title="모션 원칙" sub="MDS 모션 디자인의 세 가지 핵심 원칙." />\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-6)'
      }}>\r
          {principles.map((p, i) => <div key={p.title} style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 12,
          padding: 'var(--spacing-6)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
              <div style={{
            display: 'flex',
            gap: 'var(--spacing-3-5)',
            marginBottom: 'var(--spacing-3)'
          }}>\r
                <div style={{
              width: 32,
              height: 32,
              background: 'var(--color-primary-600)',
              color: 'var(--color-common-text-inverse)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 'var(--font-weight-bold)',
              flexShrink: 0
            }}>\r
                  {i + 1}\r
                </div>\r
                <div>\r
                  <h3 style={{
                fontSize: 15,
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-common-text-default)',
                margin: 0
              }}>{p.title}</h3>\r
                </div>\r
              </div>\r
              <p style={{
            fontSize: 14,
            color: 'var(--color-common-text-subtle)',
            lineHeight: 1.7,
            margin: '0 0 var(--spacing-4)'
          }}>{p.desc}</p>\r
              <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--spacing-3)'
          }}>\r
                <div style={{
              background: 'var(--color-success-light)',
              borderRadius: 8,
              padding: 'var(--spacing-3)'
            }}>\r
                  <div style={{
                fontSize: 11,
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-success-dark)',
                marginBottom: 'var(--spacing-1-5)'
              }}>DO</div>\r
                  {p.good.map(g => <div key={g} style={{
                fontSize: 12,
                color: 'var(--color-success-dark)',
                display: 'flex',
                gap: 'var(--spacing-1-5)',
                marginBottom: 'var(--spacing-1)'
              }}>\r
                      <span style={{
                  fontWeight: 'var(--font-weight-bold)'
                }}>+</span>\r
                      <span>{g}</span>\r
                    </div>)}\r
                </div>\r
                <div style={{
              background: 'var(--color-danger-light)',
              borderRadius: 8,
              padding: 'var(--spacing-3)'
            }}>\r
                  <div style={{
                fontSize: 11,
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-danger-dark)',
                marginBottom: 'var(--spacing-1-5)'
              }}>DON'T</div>\r
                  {p.bad.map(b => <div key={b} style={{
                fontSize: 12,
                color: 'var(--color-danger-dark)',
                display: 'flex',
                gap: 'var(--spacing-1-5)',
                marginBottom: 'var(--spacing-1)'
              }}>\r
                      <span style={{
                  fontWeight: 'var(--font-weight-bold)'
                }}>-</span>\r
                      <span>{b}</span>\r
                    </div>)}\r
                </div>\r
              </div>\r
            </div>)}\r
        </div>\r
      </div>;
  }
}`,...(I=(C=p.parameters)==null?void 0:C.docs)==null?void 0:I.source}}};const E=["DurationScale","EasingFunctions","AnimationPatterns","MotionPrinciples"];export{u as AnimationPatterns,g as DurationScale,v as EasingFunctions,p as MotionPrinciples,E as __namedExportsOrder,A as default};
