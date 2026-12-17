import{j as o}from"./jsx-runtime-BjG_zV1W.js";const w={title:"가이드라인/글쓰기 가이드",parameters:{layout:"padded",docs:{description:{component:"메리츠 화재 UX 라이팅 가이드. 보험 서비스에서 신뢰감 있고 명확한 텍스트를 작성하는 원칙을 제공해요."}}}};function s({title:r,sub:e}){return o.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[o.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:r}),o.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:e})]})}function n({bad:r,good:e,reason:l}){return o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-4)",marginBottom:"var(--spacing-3)",background:"var(--color-common-surface-sunken)",borderRadius:10,overflow:"hidden",border:"1px solid var(--color-common-stroke-default)"},children:[o.jsxs("div",{style:{padding:"var(--spacing-3-5) var(--spacing-4)",borderRight:"1px solid var(--color-common-stroke-default)"},children:[o.jsx("div",{style:{fontSize:10,fontWeight:"var(--font-weight-bold)",color:"var(--color-danger-dark)",marginBottom:"var(--spacing-2)",textTransform:"uppercase",letterSpacing:"0.06em"},children:"BEFORE (어색함)"}),o.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtle)",margin:0,lineHeight:1.6},children:r})]}),o.jsxs("div",{style:{padding:"var(--spacing-3-5) var(--spacing-4)"},children:[o.jsx("div",{style:{fontSize:10,fontWeight:"var(--font-weight-bold)",color:"var(--color-success-dark)",marginBottom:"var(--spacing-2)",textTransform:"uppercase",letterSpacing:"0.06em"},children:"AFTER (개선)"}),o.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-default)",fontWeight:"var(--font-weight-medium)",margin:0,lineHeight:1.6},children:e})]}),o.jsxs("div",{style:{gridColumn:"1 / -1",padding:"var(--spacing-2-5) var(--spacing-4)",background:"var(--color-common-surface-brand-subtlest)",borderTop:"1px solid var(--color-common-stroke-default)",fontSize:12,color:"var(--color-common-text-subtlest)",display:"flex",gap:"var(--spacing-1-5)"},children:[o.jsx("span",{style:{color:"var(--color-primary-600)",fontWeight:"var(--font-weight-bold)"},children:"이유:"}),l]})]})}const a={name:"보이스 & 톤",render:()=>{const r=[{attribute:"신뢰 (Trustworthy)",desc:"정확하고 솔직하게 정보를 전달해요. 불명확한 약관 용어를 쉬운 말로 바꾸고, 숨겨진 조건을 앞에 공개해요.",example:'"면책 기간이 있습니다. 가입 후 30일 이내 사고는 보상되지 않습니다."'},{attribute:"명확 (Clear)",desc:"보험 전문 용어를 최소화하고 누구나 이해할 수 있는 언어를 사용해요. 꼭 필요한 경우에는 즉시 설명을 덧붙여요.",example:'"대인 배상 II (상대방 부상·사망 시 보상) 가입을 권장합니다."'},{attribute:"친절 (Helpful)",desc:"고객이 다음에 무엇을 해야 할지 알 수 있도록 안내해요. 오류 상황에서도 해결책을 제시해요.",example:'"주민등록번호 형식이 올바르지 않습니다. 앞 6자리-뒤 7자리 형식으로 입력해주세요."'},{attribute:"간결 (Concise)",desc:'필요한 정보만 담아요. 불필요한 경어 중복("~을 하여 주시기 바랍니다")이나 형식적인 표현을 제거해요.',example:'"지금 보험료를 확인하세요." (→ "지금 바로 보험료를 확인하여 주시기 바랍니다." 대신)'}];return o.jsxs("div",{style:{maxWidth:900},children:[o.jsx(s,{title:"메리츠 보이스 & 톤",sub:"메리츠 화재의 글쓰기 성격(Voice)과 상황별 어조(Tone)를 정의해요."}),o.jsxs("div",{style:{background:"linear-gradient(135deg, var(--color-primary-600) 0%, var(--color-primary-800) 100%)",borderRadius:16,padding:"var(--spacing-7)",color:"var(--color-common-text-inverse)",marginBottom:"var(--spacing-8)"},children:[o.jsx("div",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",opacity:.8,marginBottom:"var(--spacing-2)",textTransform:"uppercase",letterSpacing:"0.1em"},children:"메리츠 화재의 목소리"}),o.jsx("p",{style:{fontSize:18,fontWeight:"var(--font-weight-bold)",margin:"0 0 var(--spacing-3)",lineHeight:1.5},children:'"우리는 고객의 옆에서 복잡한 보험을 쉽게 설명해 주는 믿음직한 전문가입니다."'}),o.jsx("p",{style:{fontSize:14,opacity:.85,margin:0,lineHeight:1.65},children:"딱딱한 관료적 언어 대신, 고객과 나란히 앉아 대화하듯 써요. 전문성은 갖추되 권위적이지 않고, 친근하되 가볍지 않아요."})]}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"var(--spacing-4)"},children:r.map(e=>o.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:12,padding:"var(--spacing-5)",border:"1px solid var(--color-common-stroke-default)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:"var(--font-weight-bold)",color:"var(--color-primary-600)",margin:"0 0 var(--spacing-1-5)"},children:e.attribute}),o.jsx("p",{style:{fontSize:13,color:"var(--color-common-text-subtle)",lineHeight:1.65,margin:"0 0 var(--spacing-3)"},children:e.desc}),o.jsx("div",{style:{background:"var(--color-common-surface-page)",border:"1px solid var(--color-common-stroke-default)",borderRadius:8,padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:"var(--color-common-text-default)",fontStyle:"italic"},children:e.example})]},e.attribute))})]})}},t={name:"버튼 & 액션 텍스트",render:()=>o.jsxs("div",{style:{maxWidth:900},children:[o.jsx(s,{title:"버튼 & 액션 텍스트",sub:"버튼 레이블은 사용자가 다음에 일어날 일을 정확히 알 수 있어야 해요."}),o.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[o.jsxs("div",{style:{background:"var(--color-common-surface-brand-subtlest)",border:"1px solid var(--color-common-surface-brand-default)",borderRadius:10,padding:"var(--spacing-3-5) var(--spacing-4-5)",fontSize:14,color:"var(--color-primary-900)",marginBottom:"var(--spacing-6)",lineHeight:1.65},children:[o.jsx("strong",{children:"원칙:"}),' 버튼 레이블은 "동사 + 목적어" 형식으로 작성하세요. 동사로 시작하여 클릭 후 무슨 일이 일어나는지 명확하게 전달해요. "확인", "완료" 같은 모호한 단어는 피하세요.']}),o.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"Before / After 비교"}),o.jsx(n,{bad:"확인",good:"보험료 조회하기",reason:"'확인'은 무엇을 확인하는지 알 수 없어요. 클릭 후 일어나는 일을 명확히 표현하세요."}),o.jsx(n,{bad:"Submit",good:"청구서 제출하기",reason:"영문 레이블은 한국어 사용자에게 낯설고 맥락을 잃어요. 한국어로, 구체적으로 표현하세요."}),o.jsx(n,{bad:"다음",good:"약관 동의 후 다음 단계로",reason:"여러 단계로 구성된 폼에서는 현재 단계를 포함하여 사용자가 현재 위치를 인식할 수 있게 해요."}),o.jsx(n,{bad:"Delete",good:"이 계약을 해지하기",reason:"돌이킬 수 없는 액션은 구체적으로 무엇을 삭제/해지하는지 명시해요."}),o.jsx(n,{bad:"취소",good:"가입 신청 취소하기",reason:"어떤 것을 취소하는지 명시하여 실수로 클릭했을 때 사용자가 내용을 인식할 수 있게 해요."})]}),o.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"보험 서비스 표준 버튼 레이블"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"var(--spacing-3)"},children:[{context:"조회",labels:["보험료 조회하기","보장 내용 확인하기","청구 내역 보기"]},{context:"신청/가입",labels:["보험 가입 신청하기","다음 단계로","가입 완료하기"]},{context:"취소/해지",labels:["가입 신청 취소","계약 해지 신청하기","이전 단계로 돌아가기"]}].map(r=>o.jsxs("div",{style:{background:"var(--color-common-surface-sunken)",borderRadius:10,border:"1px solid var(--color-common-stroke-default)",overflow:"hidden"},children:[o.jsx("div",{style:{background:"var(--color-common-text-subtle)",color:"var(--color-common-text-inverse)",padding:"var(--spacing-2) var(--spacing-3-5)",fontSize:12,fontWeight:"var(--font-weight-bold)"},children:r.context}),o.jsx("div",{style:{padding:"var(--spacing-2-5) var(--spacing-3-5)"},children:r.labels.map(e=>o.jsxs("div",{style:{fontSize:13,color:"var(--color-common-text-default)",padding:"var(--spacing-1-5) 0",borderBottom:"1px solid var(--color-common-surface-neutral-subtlest)",display:"flex",gap:"var(--spacing-2)"},children:[o.jsx("span",{style:{color:"var(--color-success-base)",fontWeight:"var(--font-weight-bold)"},children:"✓"}),e]},e))})]},r.context))})]})},i={name:"오류 & 안내 메시지",render:()=>o.jsxs("div",{style:{maxWidth:900},children:[o.jsx(s,{title:"오류 & 안내 메시지",sub:"오류는 사용자의 잘못이 아니에요. 해결 방법을 안내하는 파트너처럼 써요."}),o.jsxs("div",{style:{background:"var(--color-common-surface-brand-subtlest)",border:"1px solid var(--color-common-surface-brand-default)",borderRadius:10,padding:"var(--spacing-3-5) var(--spacing-4-5)",fontSize:14,color:"var(--color-primary-900)",marginBottom:"var(--spacing-6)",lineHeight:1.65},children:[o.jsx("strong",{children:"오류 메시지 3요소:"})," (1) 무엇이 문제인지, (2) 왜 문제인지(필요시), (3) 어떻게 해결하는지. 세 가지 중 최소 1번과 3번은 반드시 포함해야 해요."]}),o.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"Before / After 비교"}),o.jsx(n,{bad:"오류가 발생했습니다.",good:"잠시 문제가 발생했습니다. 잠시 후 다시 시도하거나 고객센터(1588-5656)로 문의해주세요.",reason:"시스템 오류 메시지는 원인과 해결 방법을 함께 제공해야 해요."}),o.jsx(n,{bad:"유효하지 않은 입력입니다.",good:"생년월일 형식이 올바르지 않습니다. YYYY-MM-DD 형식으로 입력해주세요. (예: 1990-01-15)",reason:"'유효하지 않음'은 구체적이지 않아요. 무엇이 잘못되었는지, 어떻게 입력해야 하는지 예시와 함께 안내하세요."}),o.jsx(n,{bad:"세션이 만료되었습니다. 다시 로그인하세요.",good:"보안을 위해 30분 동안 활동이 없어 자동으로 로그아웃되었습니다. 다시 로그인하면 이전 작업을 이어서 할 수 있습니다.",reason:"사용자를 탓하지 않고 이유와 재시작 방법을 설명해요."}),o.jsx(n,{bad:"네트워크 오류: ERR_CONNECTION_REFUSED",good:"인터넷 연결을 확인해주세요. 연결 후 새로고침하면 계속 진행할 수 있습니다.",reason:"기술적 오류 코드는 사용자에게 의미가 없어요. 사람이 이해할 수 있는 언어로 변환하세요."}),o.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)",marginTop:"var(--spacing-8)"},children:"상황별 메시지 톤"}),o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-3)"},children:[{type:"성공",bg:"var(--color-success-light)",border:"var(--color-success-base)",color:"var(--color-success-dark)",icon:"✓",example:"보험 가입 신청이 완료되었습니다. 계약 확인서를 등록된 이메일로 발송했습니다.",note:"간결하고 긍정적으로. 다음 단계가 있다면 안내하세요."},{type:"경고",bg:"var(--color-warning-light)",border:"var(--color-warning-base)",color:"var(--color-warning-dark)",icon:"!",example:"보험료 자동이체일이 3일 후입니다. 계좌 잔액을 확인해 미납을 예방하세요.",note:"위협적이지 않게. 예방적 행동을 권유하는 톤으로 쓰세요."},{type:"정보",bg:"var(--color-common-surface-information-subtle)",border:"var(--color-info-base)",color:"var(--color-common-text-information)",icon:"i",example:"이 보험은 운전자 본인만 보장됩니다. 가족도 보장이 필요하다면 가족 운전자 특약을 추가하세요.",note:"중립적이고 객관적으로. 사용자가 더 나은 결정을 하도록 돕는 정보를 제공하세요."},{type:"오류",bg:"var(--color-danger-light)",border:"var(--color-danger-base)",color:"var(--color-danger-dark)",icon:"x",example:"주민등록번호를 확인해주세요. 입력하신 번호로 고객 정보를 찾을 수 없습니다.",note:"사용자를 비난하지 않고. 무엇을 어떻게 해결할지 명확하게 안내하세요."}].map(r=>o.jsxs("div",{style:{background:r.bg,border:`1px solid ${r.border}`,borderRadius:10,overflow:"hidden"},children:[o.jsxs("div",{style:{padding:"var(--spacing-3-5) var(--spacing-4)",display:"flex",gap:"var(--spacing-3)",alignItems:"flex-start"},children:[o.jsx("div",{style:{width:24,height:24,background:r.border,color:"var(--color-common-text-inverse)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:"var(--font-weight-bold)",flexShrink:0},children:r.icon}),o.jsxs("div",{children:[o.jsxs("div",{style:{fontSize:11,fontWeight:"var(--font-weight-bold)",color:r.color,marginBottom:"var(--spacing-1)",textTransform:"uppercase",letterSpacing:"0.05em"},children:[r.type," 메시지"]}),o.jsx("p",{style:{fontSize:14,color:r.color,margin:0,lineHeight:1.65},children:r.example})]})]}),o.jsx("div",{style:{borderTop:`1px solid color-mix(in srgb, ${r.border} 27%, transparent)`,padding:"var(--spacing-2) var(--spacing-4)",fontSize:12,color:r.color,opacity:.8},children:r.note})]},r.type))})]})},d={name:"숫자 & 금액 표기",render:()=>o.jsxs("div",{style:{maxWidth:900},children:[o.jsx(s,{title:"숫자 & 금액 표기",sub:"보험 서비스에서 자주 사용하는 숫자, 날짜, 금액 표기 기준."}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"var(--spacing-6)"},children:[o.jsxs("div",{children:[o.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"금액 표기"}),o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-2)"},children:[{bad:"82400원",good:"82,400원",note:"3자리 콤마 구분 필수"},{bad:"1000000원",good:"100만 원",note:"1백만 이상은 만 단위 병기"},{bad:"82,400원/월",good:"월 82,400원",note:"단위는 앞에 표기"},{bad:"$82,400",good:"82,400원",note:"한국 서비스에서는 항상 원화로"},{bad:"0원",good:"무료",note:'0원은 "무료"로 표기'}].map(r=>o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",borderRadius:8,overflow:"hidden",border:"1px solid var(--color-common-stroke-default)",fontSize:13},children:[o.jsx("div",{style:{padding:"var(--spacing-2) var(--spacing-3)",background:"var(--color-danger-light)",color:"var(--color-danger-dark)",textDecoration:"line-through"},children:r.bad}),o.jsx("div",{style:{padding:"var(--spacing-2) var(--spacing-3)",background:"var(--color-success-light)",color:"var(--color-success-dark)",fontWeight:"var(--font-weight-bold)"},children:r.good})]},r.bad))})]}),o.jsxs("div",{children:[o.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginBottom:"var(--spacing-3)"},children:"날짜 & 시간"}),o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-2)"},children:[{bad:"2026/06/30",good:"2026.06.30",note:"날짜 구분자는 마침표"},{bad:"26.6.30",good:"2026.06.30",note:"연도 4자리, 월·일 2자리"},{bad:"6:30 PM",good:"오후 6:30",note:"12시간제 사용 시 한국어 오전/오후"},{bad:"2026.6.30 ~ 2027.6.29",good:"2026.06.30 – 2027.06.29",note:"기간 구분에 en-dash(–) 사용"},{bad:"가입일로부터 1년",good:"2026.06.30 – 2027.06.29 (1년)",note:"보험 기간은 날짜로 명시"}].map(r=>o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",borderRadius:8,overflow:"hidden",border:"1px solid var(--color-common-stroke-default)",fontSize:13},children:[o.jsx("div",{style:{padding:"var(--spacing-2) var(--spacing-3)",background:"var(--color-danger-light)",color:"var(--color-danger-dark)",textDecoration:"line-through"},children:r.bad}),o.jsx("div",{style:{padding:"var(--spacing-2) var(--spacing-3)",background:"var(--color-success-light)",color:"var(--color-success-dark)",fontWeight:"var(--font-weight-bold)"},children:r.good})]},r.bad))})]})]}),o.jsx("h3",{style:{fontSize:15,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",marginTop:"var(--spacing-8)",marginBottom:"var(--spacing-3)"},children:"쉬운 말 바꾸기 — 보험 전문 용어"}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"200px 200px 1fr",gap:0,border:"1px solid var(--color-common-stroke-default)",borderRadius:10,overflow:"hidden"},children:[o.jsx("div",{style:{background:"var(--color-common-text-subtle)",color:"var(--color-common-text-inverse)",padding:"var(--spacing-2) var(--spacing-3-5)",fontSize:11,fontWeight:"var(--font-weight-bold)",textTransform:"uppercase"},children:"전문 용어"}),o.jsx("div",{style:{background:"var(--color-common-text-subtle)",color:"var(--color-common-text-inverse)",padding:"var(--spacing-2) var(--spacing-3-5)",fontSize:11,fontWeight:"var(--font-weight-bold)",textTransform:"uppercase"},children:"쉬운 표현"}),o.jsx("div",{style:{background:"var(--color-common-text-subtle)",color:"var(--color-common-text-inverse)",padding:"var(--spacing-2) var(--spacing-3-5)",fontSize:11,fontWeight:"var(--font-weight-bold)",textTransform:"uppercase"},children:"설명이 필요할 때"}),[["보험료","보험료 (월 납입금)","매달 내는 금액"],["보험금","보험금 (사고 후 받는 돈)","사고나 질병 발생 시 받는 금액"],["면책 기간","보장 시작일 이전 기간","가입 후 바로 보장이 시작되지 않는 기간"],["실손 보상","실제 치료비 보상","내가 낸 의료비를 돌려받는 보장"],["피보험자","보장 대상자","실제로 보험 혜택을 받는 사람"],["보험 계약자","보험 가입자","보험을 계약하고 보험료를 내는 사람"],["갱신형","갱신형 (주기적으로 재계약)","일정 기간마다 보험료가 변경될 수 있는 상품"],["비갱신형","비갱신형 (보험료 고정)","가입 시 확정된 보험료로 계약 기간 유지"]].map(([r,e,l],c)=>[o.jsx("div",{style:{padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:"var(--color-common-text-subtle)",borderTop:"1px solid var(--color-common-stroke-default)",fontFamily:"monospace"},children:r},`t${c}`),o.jsx("div",{style:{padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:"var(--color-success-dark)",borderTop:"1px solid var(--color-common-stroke-default)",fontWeight:"var(--font-weight-medium)"},children:e},`s${c}`),o.jsx("div",{style:{padding:"var(--spacing-2-5) var(--spacing-3-5)",fontSize:13,color:"var(--color-common-text-subtlest)",borderTop:"1px solid var(--color-common-stroke-default)"},children:l},`e${c}`)])]})]})};var g,v,p;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: '보이스 & 톤',
  render: () => {
    const attributes = [{
      attribute: '신뢰 (Trustworthy)',
      desc: '정확하고 솔직하게 정보를 전달해요. 불명확한 약관 용어를 쉬운 말로 바꾸고, 숨겨진 조건을 앞에 공개해요.',
      example: '"면책 기간이 있습니다. 가입 후 30일 이내 사고는 보상되지 않습니다."'
    }, {
      attribute: '명확 (Clear)',
      desc: '보험 전문 용어를 최소화하고 누구나 이해할 수 있는 언어를 사용해요. 꼭 필요한 경우에는 즉시 설명을 덧붙여요.',
      example: '"대인 배상 II (상대방 부상·사망 시 보상) 가입을 권장합니다."'
    }, {
      attribute: '친절 (Helpful)',
      desc: '고객이 다음에 무엇을 해야 할지 알 수 있도록 안내해요. 오류 상황에서도 해결책을 제시해요.',
      example: '"주민등록번호 형식이 올바르지 않습니다. 앞 6자리-뒤 7자리 형식으로 입력해주세요."'
    }, {
      attribute: '간결 (Concise)',
      desc: '필요한 정보만 담아요. 불필요한 경어 중복("~을 하여 주시기 바랍니다")이나 형식적인 표현을 제거해요.',
      example: '"지금 보험료를 확인하세요." (→ "지금 바로 보험료를 확인하여 주시기 바랍니다." 대신)'
    }];
    return <div style={{
      maxWidth: 900
    }}>\r
        <SectionHeading title="메리츠 보이스 & 톤" sub="메리츠 화재의 글쓰기 성격(Voice)과 상황별 어조(Tone)를 정의해요." />\r
\r
        <div style={{
        background: 'linear-gradient(135deg, var(--color-primary-600) 0%, var(--color-primary-800) 100%)',
        borderRadius: 16,
        padding: 'var(--spacing-7)',
        color: 'var(--color-common-text-inverse)',
        marginBottom: 'var(--spacing-8)'
      }}>\r
          <div style={{
          fontSize: 12,
          fontWeight: 'var(--font-weight-bold)',
          opacity: 0.8,
          marginBottom: 'var(--spacing-2)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em'
        }}>\r
            메리츠 화재의 목소리\r
          </div>\r
          <p style={{
          fontSize: 18,
          fontWeight: 'var(--font-weight-bold)',
          margin: '0 0 var(--spacing-3)',
          lineHeight: 1.5
        }}>\r
            "우리는 고객의 옆에서 복잡한 보험을 쉽게 설명해 주는 믿음직한 전문가입니다."\r
          </p>\r
          <p style={{
          fontSize: 14,
          opacity: 0.85,
          margin: 0,
          lineHeight: 1.65
        }}>\r
            딱딱한 관료적 언어 대신, 고객과 나란히 앉아 대화하듯 써요.\r
            전문성은 갖추되 권위적이지 않고, 친근하되 가볍지 않아요.\r
          </p>\r
        </div>\r
\r
        <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 'var(--spacing-4)'
      }}>\r
          {attributes.map(a => <div key={a.attribute} style={{
          background: 'var(--color-common-surface-sunken)',
          borderRadius: 12,
          padding: 'var(--spacing-5)',
          border: '1px solid var(--color-common-stroke-default)'
        }}>\r
              <h3 style={{
            fontSize: 14,
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-primary-600)',
            margin: '0 0 var(--spacing-1-5)'
          }}>\r
                {a.attribute}\r
              </h3>\r
              <p style={{
            fontSize: 13,
            color: 'var(--color-common-text-subtle)',
            lineHeight: 1.65,
            margin: '0 0 var(--spacing-3)'
          }}>\r
                {a.desc}\r
              </p>\r
              <div style={{
            background: 'var(--color-common-surface-page)',
            border: '1px solid var(--color-common-stroke-default)',
            borderRadius: 8,
            padding: 'var(--spacing-2-5) var(--spacing-3-5)',
            fontSize: 13,
            color: 'var(--color-common-text-default)',
            fontStyle: 'italic'
          }}>\r
                {a.example}\r
              </div>\r
            </div>)}\r
        </div>\r
      </div>;
  }
}`,...(p=(v=a.parameters)==null?void 0:v.docs)==null?void 0:p.source}}};var m,f,b;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: '버튼 & 액션 텍스트',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <SectionHeading title="버튼 & 액션 텍스트" sub="버튼 레이블은 사용자가 다음에 일어날 일을 정확히 알 수 있어야 해요." />\r
\r
      <div style={{
      marginBottom: 'var(--spacing-6)'
    }}>\r
        <div style={{
        background: 'var(--color-common-surface-brand-subtlest)',
        border: '1px solid var(--color-common-surface-brand-default)',
        borderRadius: 10,
        padding: 'var(--spacing-3-5) var(--spacing-4-5)',
        fontSize: 14,
        color: 'var(--color-primary-900)',
        marginBottom: 'var(--spacing-6)',
        lineHeight: 1.65
      }}>\r
          <strong>원칙:</strong> 버튼 레이블은 "동사 + 목적어" 형식으로 작성하세요.\r
          동사로 시작하여 클릭 후 무슨 일이 일어나는지 명확하게 전달해요.\r
          "확인", "완료" 같은 모호한 단어는 피하세요.\r
        </div>\r
\r
        <h3 style={{
        fontSize: 15,
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--color-common-text-default)',
        marginBottom: 'var(--spacing-3)'
      }}>Before / After 비교</h3>\r
        <ComparisonRow bad="확인" good="보험료 조회하기" reason="'확인'은 무엇을 확인하는지 알 수 없어요. 클릭 후 일어나는 일을 명확히 표현하세요." />\r
        <ComparisonRow bad="Submit" good="청구서 제출하기" reason="영문 레이블은 한국어 사용자에게 낯설고 맥락을 잃어요. 한국어로, 구체적으로 표현하세요." />\r
        <ComparisonRow bad="다음" good="약관 동의 후 다음 단계로" reason="여러 단계로 구성된 폼에서는 현재 단계를 포함하여 사용자가 현재 위치를 인식할 수 있게 해요." />\r
        <ComparisonRow bad="Delete" good="이 계약을 해지하기" reason="돌이킬 수 없는 액션은 구체적으로 무엇을 삭제/해지하는지 명시해요." />\r
        <ComparisonRow bad="취소" good="가입 신청 취소하기" reason="어떤 것을 취소하는지 명시하여 실수로 클릭했을 때 사용자가 내용을 인식할 수 있게 해요." />\r
      </div>\r
\r
      <h3 style={{
      fontSize: 15,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      marginBottom: 'var(--spacing-3)'
    }}>\r
        보험 서비스 표준 버튼 레이블\r
      </h3>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--spacing-3)'
    }}>\r
        {[{
        context: '조회',
        labels: ['보험료 조회하기', '보장 내용 확인하기', '청구 내역 보기']
      }, {
        context: '신청/가입',
        labels: ['보험 가입 신청하기', '다음 단계로', '가입 완료하기']
      }, {
        context: '취소/해지',
        labels: ['가입 신청 취소', '계약 해지 신청하기', '이전 단계로 돌아가기']
      }].map(group => <div key={group.context} style={{
        background: 'var(--color-common-surface-sunken)',
        borderRadius: 10,
        border: '1px solid var(--color-common-stroke-default)',
        overflow: 'hidden'
      }}>\r
            <div style={{
          background: 'var(--color-common-text-subtle)',
          color: 'var(--color-common-text-inverse)',
          padding: 'var(--spacing-2) var(--spacing-3-5)',
          fontSize: 12,
          fontWeight: 'var(--font-weight-bold)'
        }}>\r
              {group.context}\r
            </div>\r
            <div style={{
          padding: 'var(--spacing-2-5) var(--spacing-3-5)'
        }}>\r
              {group.labels.map(label => <div key={label} style={{
            fontSize: 13,
            color: 'var(--color-common-text-default)',
            padding: 'var(--spacing-1-5) 0',
            borderBottom: '1px solid var(--color-common-surface-neutral-subtlest)',
            display: 'flex',
            gap: 'var(--spacing-2)'
          }}>\r
                  <span style={{
              color: 'var(--color-success-base)',
              fontWeight: 'var(--font-weight-bold)'
            }}>✓</span>\r
                  {label}\r
                </div>)}\r
            </div>\r
          </div>)}\r
      </div>\r
    </div>
}`,...(b=(f=t.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var u,x,h;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: '오류 & 안내 메시지',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <SectionHeading title="오류 & 안내 메시지" sub="오류는 사용자의 잘못이 아니에요. 해결 방법을 안내하는 파트너처럼 써요." />\r
\r
      <div style={{
      background: 'var(--color-common-surface-brand-subtlest)',
      border: '1px solid var(--color-common-surface-brand-default)',
      borderRadius: 10,
      padding: 'var(--spacing-3-5) var(--spacing-4-5)',
      fontSize: 14,
      color: 'var(--color-primary-900)',
      marginBottom: 'var(--spacing-6)',
      lineHeight: 1.65
    }}>\r
        <strong>오류 메시지 3요소:</strong> (1) 무엇이 문제인지, (2) 왜 문제인지(필요시), (3) 어떻게 해결하는지.\r
        세 가지 중 최소 1번과 3번은 반드시 포함해야 해요.\r
      </div>\r
\r
      <h3 style={{
      fontSize: 15,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      marginBottom: 'var(--spacing-3)'
    }}>Before / After 비교</h3>\r
      <ComparisonRow bad="오류가 발생했습니다." good="잠시 문제가 발생했습니다. 잠시 후 다시 시도하거나 고객센터(1588-5656)로 문의해주세요." reason="시스템 오류 메시지는 원인과 해결 방법을 함께 제공해야 해요." />\r
      <ComparisonRow bad="유효하지 않은 입력입니다." good="생년월일 형식이 올바르지 않습니다. YYYY-MM-DD 형식으로 입력해주세요. (예: 1990-01-15)" reason="'유효하지 않음'은 구체적이지 않아요. 무엇이 잘못되었는지, 어떻게 입력해야 하는지 예시와 함께 안내하세요." />\r
      <ComparisonRow bad="세션이 만료되었습니다. 다시 로그인하세요." good="보안을 위해 30분 동안 활동이 없어 자동으로 로그아웃되었습니다. 다시 로그인하면 이전 작업을 이어서 할 수 있습니다." reason="사용자를 탓하지 않고 이유와 재시작 방법을 설명해요." />\r
      <ComparisonRow bad="네트워크 오류: ERR_CONNECTION_REFUSED" good="인터넷 연결을 확인해주세요. 연결 후 새로고침하면 계속 진행할 수 있습니다." reason="기술적 오류 코드는 사용자에게 의미가 없어요. 사람이 이해할 수 있는 언어로 변환하세요." />\r
\r
      {/* 메시지 유형별 톤 */}\r
      <h3 style={{
      fontSize: 15,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      marginBottom: 'var(--spacing-3)',
      marginTop: 'var(--spacing-8)'
    }}>\r
        상황별 메시지 톤\r
      </h3>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-3)'
    }}>\r
        {[{
        type: '성공',
        bg: 'var(--color-success-light)',
        border: 'var(--color-success-base)',
        color: 'var(--color-success-dark)',
        icon: '✓',
        example: '보험 가입 신청이 완료되었습니다. 계약 확인서를 등록된 이메일로 발송했습니다.',
        note: '간결하고 긍정적으로. 다음 단계가 있다면 안내하세요.'
      }, {
        type: '경고',
        bg: 'var(--color-warning-light)',
        border: 'var(--color-warning-base)',
        color: 'var(--color-warning-dark)',
        icon: '!',
        example: '보험료 자동이체일이 3일 후입니다. 계좌 잔액을 확인해 미납을 예방하세요.',
        note: '위협적이지 않게. 예방적 행동을 권유하는 톤으로 쓰세요.'
      }, {
        type: '정보',
        bg: 'var(--color-common-surface-information-subtle)',
        border: 'var(--color-info-base)',
        color: 'var(--color-common-text-information)',
        icon: 'i',
        example: '이 보험은 운전자 본인만 보장됩니다. 가족도 보장이 필요하다면 가족 운전자 특약을 추가하세요.',
        note: '중립적이고 객관적으로. 사용자가 더 나은 결정을 하도록 돕는 정보를 제공하세요.'
      }, {
        type: '오류',
        bg: 'var(--color-danger-light)',
        border: 'var(--color-danger-base)',
        color: 'var(--color-danger-dark)',
        icon: 'x',
        example: '주민등록번호를 확인해주세요. 입력하신 번호로 고객 정보를 찾을 수 없습니다.',
        note: '사용자를 비난하지 않고. 무엇을 어떻게 해결할지 명확하게 안내하세요.'
      }].map(msg => <div key={msg.type} style={{
        background: msg.bg,
        border: \`1px solid \${msg.border}\`,
        borderRadius: 10,
        overflow: 'hidden'
      }}>\r
            <div style={{
          padding: 'var(--spacing-3-5) var(--spacing-4)',
          display: 'flex',
          gap: 'var(--spacing-3)',
          alignItems: 'flex-start'
        }}>\r
              <div style={{
            width: 24,
            height: 24,
            background: msg.border,
            color: 'var(--color-common-text-inverse)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 'var(--font-weight-bold)',
            flexShrink: 0
          }}>\r
                {msg.icon}\r
              </div>\r
              <div>\r
                <div style={{
              fontSize: 11,
              fontWeight: 'var(--font-weight-bold)',
              color: msg.color,
              marginBottom: 'var(--spacing-1)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>\r
                  {msg.type} 메시지\r
                </div>\r
                <p style={{
              fontSize: 14,
              color: msg.color,
              margin: 0,
              lineHeight: 1.65
            }}>{msg.example}</p>\r
              </div>\r
            </div>\r
            <div style={{
          borderTop: \`1px solid color-mix(in srgb, \${msg.border} 27%, transparent)\`,
          padding: 'var(--spacing-2) var(--spacing-4)',
          fontSize: 12,
          color: msg.color,
          opacity: 0.8
        }}>\r
              {msg.note}\r
            </div>\r
          </div>)}\r
      </div>\r
    </div>
}`,...(h=(x=i.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var y,k,S;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: '숫자 & 금액 표기',
  render: () => <div style={{
    maxWidth: 900
  }}>\r
      <SectionHeading title="숫자 & 금액 표기" sub="보험 서비스에서 자주 사용하는 숫자, 날짜, 금액 표기 기준." />\r
\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--spacing-6)'
    }}>\r
        {/* 금액 */}\r
        <div>\r
          <h3 style={{
          fontSize: 15,
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-common-text-default)',
          marginBottom: 'var(--spacing-3)'
        }}>금액 표기</h3>\r
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-2)'
        }}>\r
            {[{
            bad: '82400원',
            good: '82,400원',
            note: '3자리 콤마 구분 필수'
          }, {
            bad: '1000000원',
            good: '100만 원',
            note: '1백만 이상은 만 단위 병기'
          }, {
            bad: '82,400원/월',
            good: '월 82,400원',
            note: '단위는 앞에 표기'
          }, {
            bad: '$82,400',
            good: '82,400원',
            note: '한국 서비스에서는 항상 원화로'
          }, {
            bad: '0원',
            good: '무료',
            note: '0원은 "무료"로 표기'
          }].map(r => <div key={r.bad} style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            borderRadius: 8,
            overflow: 'hidden',
            border: '1px solid var(--color-common-stroke-default)',
            fontSize: 13
          }}>\r
                <div style={{
              padding: 'var(--spacing-2) var(--spacing-3)',
              background: 'var(--color-danger-light)',
              color: 'var(--color-danger-dark)',
              textDecoration: 'line-through'
            }}>{r.bad}</div>\r
                <div style={{
              padding: 'var(--spacing-2) var(--spacing-3)',
              background: 'var(--color-success-light)',
              color: 'var(--color-success-dark)',
              fontWeight: 'var(--font-weight-bold)'
            }}>{r.good}</div>\r
              </div>)}\r
          </div>\r
        </div>\r
\r
        {/* 날짜 & 시간 */}\r
        <div>\r
          <h3 style={{
          fontSize: 15,
          fontWeight: 'var(--font-weight-bold)',
          color: 'var(--color-common-text-default)',
          marginBottom: 'var(--spacing-3)'
        }}>날짜 & 시간</h3>\r
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-2)'
        }}>\r
            {[{
            bad: '2026/06/30',
            good: '2026.06.30',
            note: '날짜 구분자는 마침표'
          }, {
            bad: '26.6.30',
            good: '2026.06.30',
            note: '연도 4자리, 월·일 2자리'
          }, {
            bad: '6:30 PM',
            good: '오후 6:30',
            note: '12시간제 사용 시 한국어 오전/오후'
          }, {
            bad: '2026.6.30 ~ 2027.6.29',
            good: '2026.06.30 – 2027.06.29',
            note: '기간 구분에 en-dash(–) 사용'
          }, {
            bad: '가입일로부터 1년',
            good: '2026.06.30 – 2027.06.29 (1년)',
            note: '보험 기간은 날짜로 명시'
          }].map(r => <div key={r.bad} style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            borderRadius: 8,
            overflow: 'hidden',
            border: '1px solid var(--color-common-stroke-default)',
            fontSize: 13
          }}>\r
                <div style={{
              padding: 'var(--spacing-2) var(--spacing-3)',
              background: 'var(--color-danger-light)',
              color: 'var(--color-danger-dark)',
              textDecoration: 'line-through'
            }}>{r.bad}</div>\r
                <div style={{
              padding: 'var(--spacing-2) var(--spacing-3)',
              background: 'var(--color-success-light)',
              color: 'var(--color-success-dark)',
              fontWeight: 'var(--font-weight-bold)'
            }}>{r.good}</div>\r
              </div>)}\r
          </div>\r
        </div>\r
      </div>\r
\r
      {/* 보험 전용 용어 */}\r
      <h3 style={{
      fontSize: 15,
      fontWeight: 'var(--font-weight-bold)',
      color: 'var(--color-common-text-default)',
      marginTop: 'var(--spacing-8)',
      marginBottom: 'var(--spacing-3)'
    }}>\r
        쉬운 말 바꾸기 — 보험 전문 용어\r
      </h3>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: '200px 200px 1fr',
      gap: 0,
      border: '1px solid var(--color-common-stroke-default)',
      borderRadius: 10,
      overflow: 'hidden'
    }}>\r
        <div style={{
        background: 'var(--color-common-text-subtle)',
        color: 'var(--color-common-text-inverse)',
        padding: 'var(--spacing-2) var(--spacing-3-5)',
        fontSize: 11,
        fontWeight: 'var(--font-weight-bold)',
        textTransform: 'uppercase'
      }}>전문 용어</div>\r
        <div style={{
        background: 'var(--color-common-text-subtle)',
        color: 'var(--color-common-text-inverse)',
        padding: 'var(--spacing-2) var(--spacing-3-5)',
        fontSize: 11,
        fontWeight: 'var(--font-weight-bold)',
        textTransform: 'uppercase'
      }}>쉬운 표현</div>\r
        <div style={{
        background: 'var(--color-common-text-subtle)',
        color: 'var(--color-common-text-inverse)',
        padding: 'var(--spacing-2) var(--spacing-3-5)',
        fontSize: 11,
        fontWeight: 'var(--font-weight-bold)',
        textTransform: 'uppercase'
      }}>설명이 필요할 때</div>\r
        {[['보험료', '보험료 (월 납입금)', '매달 내는 금액'], ['보험금', '보험금 (사고 후 받는 돈)', '사고나 질병 발생 시 받는 금액'], ['면책 기간', '보장 시작일 이전 기간', '가입 후 바로 보장이 시작되지 않는 기간'], ['실손 보상', '실제 치료비 보상', '내가 낸 의료비를 돌려받는 보장'], ['피보험자', '보장 대상자', '실제로 보험 혜택을 받는 사람'], ['보험 계약자', '보험 가입자', '보험을 계약하고 보험료를 내는 사람'], ['갱신형', '갱신형 (주기적으로 재계약)', '일정 기간마다 보험료가 변경될 수 있는 상품'], ['비갱신형', '비갱신형 (보험료 고정)', '가입 시 확정된 보험료로 계약 기간 유지']].map(([term, simple, explain], i) => [<div key={\`t\${i}\`} style={{
        padding: 'var(--spacing-2-5) var(--spacing-3-5)',
        fontSize: 13,
        color: 'var(--color-common-text-subtle)',
        borderTop: '1px solid var(--color-common-stroke-default)',
        fontFamily: 'monospace'
      }}>{term}</div>, <div key={\`s\${i}\`} style={{
        padding: 'var(--spacing-2-5) var(--spacing-3-5)',
        fontSize: 13,
        color: 'var(--color-success-dark)',
        borderTop: '1px solid var(--color-common-stroke-default)',
        fontWeight: 'var(--font-weight-medium)'
      }}>{simple}</div>, <div key={\`e\${i}\`} style={{
        padding: 'var(--spacing-2-5) var(--spacing-3-5)',
        fontSize: 13,
        color: 'var(--color-common-text-subtlest)',
        borderTop: '1px solid var(--color-common-stroke-default)'
      }}>{explain}</div>])}\r
      </div>\r
    </div>
}`,...(S=(k=d.parameters)==null?void 0:k.docs)==null?void 0:S.source}}};const z=["VoiceAndTone","ButtonAndActions","ErrorMessages","NumbersAndCurrency"];export{t as ButtonAndActions,i as ErrorMessages,d as NumbersAndCurrency,a as VoiceAndTone,z as __namedExportsOrder,w as default};
