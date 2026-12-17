import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as u}from"./index-BSnFy17d.js";import{i as k,I as j}from"./index-Bo0G6jxk.js";import{i as S}from"./icon-Cqkszfym.js";const V={title:"파운데이션/Icon Gallery",parameters:{layout:"padded",docs:{description:{component:["MDS 아이콘 세트예요. 원본은 `src/icons/svg/`의 SVG 파일이고, `npm run icons`가 React 컴포넌트로 변환해요.","단색 아이콘은 `currentColor`로 그려지므로 부모의 `color`(IconButton variant, disabled 등)를 그대로 따라가요."].join(`

`)}}}},W=Object.keys(S).map(Number),z={default:{label:"기본",color:"var(--color-common-icon-default)",bg:"var(--color-common-surface-page)"},inverse:{label:"반전",color:"var(--color-common-icon-inverse)",bg:"var(--color-common-text-default)"},primary:{label:"브랜드",color:"var(--color-common-icon-brand)",bg:"var(--color-common-surface-page)"}},G=/\b(fill|stroke|stop-color)="(?!none"|currentColor"|url\()[^"]*"/g;function E({title:n,sub:c}){return e.jsxs("div",{style:{marginBottom:"var(--spacing-6)"},children:[e.jsx("h2",{style:{fontSize:20,fontWeight:"var(--font-weight-bold)",color:"var(--color-common-text-default)",margin:0},children:n}),e.jsx("p",{style:{fontSize:14,color:"var(--color-common-text-subtlest)",marginTop:"var(--spacing-1-5)",marginBottom:0},children:c})]})}function C({value:n,options:c,onChange:l}){return e.jsx("div",{style:{display:"inline-flex",background:"var(--color-common-surface-neutral-subtlest)",borderRadius:8,padding:"var(--spacing-1)",gap:"var(--spacing-0-5)"},children:c.map(s=>e.jsx("button",{onClick:()=>l(s.value),style:{border:"none",borderRadius:6,padding:"var(--spacing-1) var(--spacing-2-5)",fontSize:12,fontWeight:"var(--font-weight-bold)",cursor:"pointer",background:s.value===n?"var(--color-common-surface-page)":"transparent",color:s.value===n?"var(--color-common-text-default)":"var(--color-common-text-subtlest)",boxShadow:s.value===n?"0 1px 2px rgba(0,0,0,0.08)":"none"},children:s.label},s.value))})}const y={name:"Gallery",render:()=>{const[n,c]=u.useState(""),[l,s]=u.useState(24),[i,v]=u.useState("default"),[a,p]=u.useState(null),r=u.useMemo(()=>{const o=n.trim().toLowerCase();return k.filter(m=>!o||m.name.includes(o)||m.componentName.toLowerCase().includes(o))},[n]),g=(o,m)=>{navigator.clipboard.writeText(m),p(o),setTimeout(()=>p(t=>t===o?null:t),1500)},d=z[i];return e.jsxs("div",{style:{maxWidth:960},children:[e.jsx(E,{title:"Icon Gallery",sub:`아이콘 ${k.length}개. 카드를 클릭하면 import 코드가 복사돼요.`}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--spacing-3)",alignItems:"center",marginBottom:"var(--spacing-5)"},children:[e.jsx("input",{value:n,onChange:o=>c(o.target.value),placeholder:"아이콘 검색 (예: chevron)",style:{flex:"1 1 220px",padding:"var(--spacing-2) var(--spacing-3)",fontSize:14,border:"1px solid var(--color-common-stroke-default)",borderRadius:8}}),e.jsx(C,{value:l,onChange:s,options:W.map(o=>({value:o,label:String(o)}))}),e.jsx(C,{value:i,onChange:v,options:Object.keys(z).map(o=>({value:o,label:z[o].label}))})]}),r.length===0?e.jsxs("p",{style:{fontSize:14,color:"var(--color-common-text-disabled)"},children:["“",n,"”에 해당하는 아이콘이 없어요."]}):e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(140px, 1fr))",gap:"var(--spacing-3)"},children:r.map(({name:o,componentName:m,component:t,multicolor:f})=>e.jsxs("button",{onClick:()=>g(o,`import { ${m} } from '@/icons'

<${m} />`),title:`${m} 복사`,style:{position:"relative",display:"flex",flexDirection:"column",alignItems:"center",gap:"var(--spacing-2-5)",padding:"var(--spacing-5) var(--spacing-2) var(--spacing-3-5)",border:"1px solid var(--color-common-stroke-default)",borderRadius:10,background:d.bg,cursor:"pointer"},children:[f&&e.jsx("span",{style:{position:"absolute",top:6,right:6,fontSize:10,fontWeight:"var(--font-weight-bold)",color:"#7C3AED",background:"#F5F3FF",borderRadius:4,padding:"var(--spacing-0-5) var(--spacing-1)"},children:"다색"}),e.jsx("span",{style:{display:"flex",alignItems:"center",justifyContent:"center",height:56,color:d.color},children:e.jsx(t,{width:S[l],height:S[l]})}),e.jsx("span",{style:{fontSize:12,fontWeight:"var(--font-weight-bold)",color:i==="inverse"?"var(--color-common-surface-sunken)":"var(--color-common-text-default)"},children:o}),e.jsx("code",{style:{fontSize:11,fontFamily:"monospace",color:a===o?"var(--color-success-base)":"var(--color-common-text-disabled)"},children:a===o?"복사됨":m})]},o))})]})}};function q(n){return n.replace(/(^|-)([a-z0-9])/g,(c,l,s)=>s.toUpperCase())+"Icon"}function F(n,c,l){const s=n.replace(/\.svg$/i,""),i=[];/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(s)||i.push({level:"error",text:"파일명은 kebab-case여야 해요. 예) chevron-left.svg"});const v=new DOMParser().parseFromString(c,"image/svg+xml"),a=v.documentElement;if(a.nodeName!=="svg"||v.querySelector("parsererror"))return{fileName:n,name:s,componentName:"",svg:"",issues:[{level:"error",text:"SVG 파일을 읽을 수 없어요."}]};const p=a.getAttribute("viewBox");p?p.trim()!=="0 0 24 24"&&i.push({level:"warn",text:`viewBox가 "${p}"로 되어 있어요. 24×24 프레임으로 내보내 주세요.`}):i.push({level:"error",text:"viewBox가 없어요. 크기 조절이 되지 않아요."}),a.querySelector("image")&&i.push({level:"error",text:"비트맵 이미지(<image>)가 포함돼 있어요. 벡터로 내보내 주세요."}),a.querySelector("text")&&i.push({level:"warn",text:"텍스트(<text>)가 있어요. Outline 처리해 주세요."});const r=!!a.querySelector("linearGradient, radialGradient");!l&&r&&i.push({level:"warn",text:'그라데이션이 있어 단색으로 평평해져요. 그라데이션을 살리려면 "다색 아이콘으로 검수"를 켜고 multicolor 폴더에 넣으세요.'}),l&&r&&i.push({level:"warn",text:"그라데이션 아이콘은 버튼 variant 색을 따르지 않고, disabled에서는 흑백으로 표시돼요."});const g=new Set(Array.from(c.matchAll(/\b(?:fill|stroke|stop-color)="([^"]*)"/g),t=>t[1].toLowerCase()).filter(t=>t!=="none"&&t!=="currentcolor"&&!t.startsWith("url(")));!l&&!r&&g.size>1&&i.push({level:"warn",text:`색이 ${g.size}개(${[...g].join(", ")}) 쓰였어요. 단색으로 바뀌므로 의도한 모양인지 확인하세요. 다색이면 multicolor 폴더에 넣으세요.`}),a.querySelector('[stroke]:not([stroke="none"])')&&i.push({level:"warn",text:"선(stroke)이 남아 있어요. 크기를 바꿀 때 굵기가 달라 보이면 Outline stroke 처리해 주세요."}),a.querySelectorAll("script, foreignObject").forEach(t=>t.remove()),a.querySelectorAll("*").forEach(t=>{for(const f of Array.from(t.attributes))f.name.startsWith("on")&&t.removeAttribute(f.name)}),a.removeAttribute("width"),a.removeAttribute("height"),l&&a.setAttribute("data-multicolor","true");const d=`check-${s.replace(/[^a-zA-Z0-9-]/g,"_")}-`,o=Array.from(a.querySelectorAll("[id]"),t=>t.id);a.querySelectorAll("[id]").forEach(t=>t.id=d+t.id),o.length&&a.querySelectorAll("*").forEach(t=>{for(const f of Array.from(t.attributes)){let x=f.value;for(const w of o)x=x.split(`url(#${w})`).join(`url(#${d}${w})`);x.startsWith("#")&&o.includes(x.slice(1))&&(x=`#${d}${x.slice(1)}`),x!==f.value&&t.setAttribute(f.name,x)}});let m=new XMLSerializer().serializeToString(a);return l||(m=m.replace(G,'$1="currentColor"')),{fileName:n,name:s,componentName:q(s),svg:m,issues:i}}function h({svg:n,size:c}){return e.jsx("span",{style:{display:"inline-flex",width:c,height:c},dangerouslySetInnerHTML:{__html:n.replace("<svg",'<svg width="100%" height="100%"')}})}const b={name:"SVG 검수",parameters:{docs:{description:{story:"디자이너가 만든 SVG를 올려서, 코드에 넣었을 때 어떻게 보일지 미리 확인해요. 파일은 브라우저 안에서만 읽고 어디에도 업로드되지 않아요."}}},render:()=>{const[n,c]=u.useState(!1),[l,s]=u.useState([]),[i,v]=u.useState(!1),a=u.useMemo(()=>l.map(r=>F(r.fileName,r.raw,n)),[l,n]),p=async r=>{if(!r)return;const g=Array.from(r).filter(d=>d.name.toLowerCase().endsWith(".svg"));s(await Promise.all(g.map(async d=>({fileName:d.name,raw:await d.text()}))))};return e.jsxs("div",{style:{maxWidth:960},children:[e.jsx(E,{title:"SVG 검수",sub:"SVG를 끌어다 놓거나 선택하면, 아이콘 규칙 위반 여부와 실제 버튼에서의 모습을 보여줘요."}),e.jsxs("label",{onDragOver:r=>{r.preventDefault(),v(!0)},onDragLeave:()=>v(!1),onDrop:r=>{r.preventDefault(),v(!1),p(r.dataTransfer.files)},style:{display:"block",padding:"var(--spacing-8)",textAlign:"center",border:`2px dashed ${i?"var(--color-primary-600)":"var(--color-common-stroke-default)"}`,borderRadius:12,background:i?"var(--color-common-surface-brand-subtlest)":"var(--color-common-surface-sunken)",cursor:"pointer",fontSize:14,color:"var(--color-common-text-subtle)"},children:[e.jsx("input",{type:"file",accept:".svg,image/svg+xml",multiple:!0,hidden:!0,onChange:r=>p(r.target.files)}),e.jsx("strong",{children:"SVG 파일을 여기에 놓거나 클릭해서 선택"}),e.jsx("div",{style:{fontSize:12,color:"var(--color-common-text-disabled)",marginTop:"var(--spacing-1-5)"},children:"여러 개를 한 번에 올릴 수 있어요."})]}),e.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"var(--spacing-1-5)",fontSize:13,color:"var(--color-common-text-subtle)",margin:"var(--spacing-3-5) 0 var(--spacing-5)"},children:[e.jsx("input",{type:"checkbox",checked:n,onChange:r=>c(r.target.checked)}),"다색 아이콘으로 검수 (색을 currentColor로 바꾸지 않음)"]}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--spacing-4)"},children:a.map(r=>{const g=r.issues.some(o=>o.level==="error"),d=`src/icons/svg/${n?"multicolor/":""}${r.name}.svg`;return e.jsxs("div",{style:{border:"1px solid var(--color-common-stroke-default)",borderRadius:12,padding:"var(--spacing-5)"},children:[e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"baseline",gap:"var(--spacing-2-5)",marginBottom:"var(--spacing-3-5)"},children:[e.jsx("strong",{style:{fontSize:15,color:"var(--color-common-text-default)"},children:r.fileName}),r.componentName&&e.jsxs("code",{style:{fontSize:12,color:"var(--color-common-text-subtlest)",fontFamily:"monospace"},children:["→ ",r.componentName]}),e.jsx("span",{style:{marginLeft:"auto",fontSize:12,fontWeight:"var(--font-weight-bold)",color:g?"var(--color-danger-active)":r.issues.length?"var(--color-common-text-warning)":"var(--color-common-text-success)"},children:g?"수정 필요":r.issues.length?"확인 필요":"통과"})]}),r.issues.length>0&&e.jsx("ul",{style:{margin:"0 0 var(--spacing-4)",paddingLeft:"var(--spacing-4-5)",fontSize:13,lineHeight:1.7},children:r.issues.map(o=>e.jsx("li",{style:{color:o.level==="error"?"var(--color-danger-active)":"var(--color-common-text-warning)"},children:o.text},o.text))}),r.svg&&e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"var(--spacing-6)",alignItems:"center"},children:[e.jsx("div",{style:{display:"flex",gap:"var(--spacing-3-5)",alignItems:"end",color:"var(--color-common-icon-default)"},children:[16,24,32,48].map(o=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:"var(--spacing-1)"},children:[e.jsx(h,{svg:r.svg,size:S[o]}),e.jsx("span",{style:{fontSize:10,color:"var(--color-common-text-disabled)"},children:o})]},o))}),e.jsxs("div",{style:{display:"flex",gap:"var(--spacing-2)",alignItems:"center"},children:[["default","dark","primary"].map(o=>e.jsx(j,{icon:e.jsx(h,{svg:r.svg,size:"100%"}),"aria-label":r.name,variant:o},o)),e.jsx(j,{icon:e.jsx(h,{svg:r.svg,size:"100%"}),"aria-label":r.name,disabled:!0}),e.jsx(j,{icon:e.jsx(h,{svg:r.svg,size:"100%"}),"aria-label":r.name,shape:"circle"})]})]}),!g&&e.jsxs("p",{style:{fontSize:12,color:"var(--color-common-text-subtlest)",margin:"var(--spacing-4) 0 0"},children:["적용: ",e.jsx("code",{style:{fontFamily:"monospace"},children:d}),"에 저장 후 ",e.jsx("code",{style:{fontFamily:"monospace"},children:"npm run icons"})]})]},r.fileName)})})]})}};var I,$,D;y.parameters={...y.parameters,docs:{...(I=y.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Gallery',
  render: () => {
    const [query, setQuery] = useState('');
    const [size, setSize] = useState<IconSizeKey>(24);
    const [tone, setTone] = useState<Tone>('default');
    const [copied, setCopied] = useState<string | null>(null);
    const list = useMemo(() => {
      const q = query.trim().toLowerCase();
      return iconRegistry.filter(i => !q || i.name.includes(q) || i.componentName.toLowerCase().includes(q));
    }, [query]);
    const copy = (name: string, text: string) => {
      navigator.clipboard.writeText(text);
      setCopied(name);
      setTimeout(() => setCopied(c => c === name ? null : c), 1500);
    };
    const t = TONES[tone];
    return <div style={{
      maxWidth: 960
    }}>\r
        <SectionHeading title="Icon Gallery" sub={\`아이콘 \${iconRegistry.length}개. 카드를 클릭하면 import 코드가 복사돼요.\`} />\r
\r
        <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--spacing-3)',
        alignItems: 'center',
        marginBottom: 'var(--spacing-5)'
      }}>\r
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="아이콘 검색 (예: chevron)" style={{
          flex: '1 1 220px',
          padding: 'var(--spacing-2) var(--spacing-3)',
          fontSize: 14,
          border: '1px solid var(--color-common-stroke-default)',
          borderRadius: 8
        }} />\r
          <Segmented value={size} onChange={setSize} options={SIZE_KEYS.map(k => ({
          value: k,
          label: String(k)
        }))} />\r
          <Segmented value={tone} onChange={setTone} options={(Object.keys(TONES) as Tone[]).map(k => ({
          value: k,
          label: TONES[k].label
        }))} />\r
        </div>\r
\r
        {list.length === 0 ? <p style={{
        fontSize: 14,
        color: 'var(--color-common-text-disabled)'
      }}>“{query}”에 해당하는 아이콘이 없어요.</p> : <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: 'var(--spacing-3)'
      }}>\r
            {list.map(({
          name,
          componentName,
          component: Icon,
          multicolor
        }) => {
          return <button key={name} onClick={() => copy(name, \`import { \${componentName} } from '@/icons'\\n\\n<\${componentName} />\`)} title={\`\${componentName} 복사\`} style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--spacing-2-5)',
            padding: 'var(--spacing-5) var(--spacing-2) var(--spacing-3-5)',
            border: '1px solid var(--color-common-stroke-default)',
            borderRadius: 10,
            background: t.bg,
            cursor: 'pointer'
          }}>\r
                  {multicolor && <span style={{
              position: 'absolute',
              top: 6,
              right: 6,
              fontSize: 10,
              fontWeight: 'var(--font-weight-bold)',
              color: '#7C3AED',
              background: '#F5F3FF',
              borderRadius: 4,
              padding: 'var(--spacing-0-5) var(--spacing-1)'
            }}>\r
                      다색\r
                    </span>}\r
                  <span style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 56,
              color: t.color
            }}>\r
                    <Icon width={iconSize[size]} height={iconSize[size]} />\r
                  </span>\r
                  <span style={{
              fontSize: 12,
              fontWeight: 'var(--font-weight-bold)',
              color: tone === 'inverse' ? 'var(--color-common-surface-sunken)' : 'var(--color-common-text-default)'
            }}>{name}</span>\r
                  <code style={{
              fontSize: 11,
              fontFamily: 'monospace',
              color: copied === name ? 'var(--color-success-base)' : 'var(--color-common-text-disabled)'
            }}>\r
                    {copied === name ? '복사됨' : componentName}\r
                  </code>\r
                </button>;
        })}\r
          </div>}\r
      </div>;
  }
}`,...(D=($=y.parameters)==null?void 0:$.docs)==null?void 0:D.source}}};var A,N,T;b.parameters={...b.parameters,docs:{...(A=b.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'SVG 검수',
  parameters: {
    docs: {
      description: {
        story: '디자이너가 만든 SVG를 올려서, 코드에 넣었을 때 어떻게 보일지 미리 확인해요. 파일은 브라우저 안에서만 읽고 어디에도 업로드되지 않아요.'
      }
    }
  },
  render: () => {
    const [multicolor, setMulticolor] = useState(false);
    const [files, setFiles] = useState<{
      fileName: string;
      raw: string;
    }[]>([]);
    const [dragging, setDragging] = useState(false);
    const results = useMemo(() => files.map(f => checkSvg(f.fileName, f.raw, multicolor)), [files, multicolor]);
    const load = async (list: FileList | null) => {
      if (!list) return;
      const svgs = Array.from(list).filter(f => f.name.toLowerCase().endsWith('.svg'));
      setFiles(await Promise.all(svgs.map(async f => ({
        fileName: f.name,
        raw: await f.text()
      }))));
    };
    return <div style={{
      maxWidth: 960
    }}>\r
        <SectionHeading title="SVG 검수" sub="SVG를 끌어다 놓거나 선택하면, 아이콘 규칙 위반 여부와 실제 버튼에서의 모습을 보여줘요." />\r
\r
        <label onDragOver={e => {
        e.preventDefault();
        setDragging(true);
      }} onDragLeave={() => setDragging(false)} onDrop={e => {
        e.preventDefault();
        setDragging(false);
        load(e.dataTransfer.files);
      }} style={{
        display: 'block',
        padding: 'var(--spacing-8)',
        textAlign: 'center',
        border: \`2px dashed \${dragging ? 'var(--color-primary-600)' : 'var(--color-common-stroke-default)'}\`,
        borderRadius: 12,
        background: dragging ? 'var(--color-common-surface-brand-subtlest)' : 'var(--color-common-surface-sunken)',
        cursor: 'pointer',
        fontSize: 14,
        color: 'var(--color-common-text-subtle)'
      }}>\r
          <input type="file" accept=".svg,image/svg+xml" multiple hidden onChange={e => load(e.target.files)} />\r
          <strong>SVG 파일을 여기에 놓거나 클릭해서 선택</strong>\r
          <div style={{
          fontSize: 12,
          color: 'var(--color-common-text-disabled)',
          marginTop: 'var(--spacing-1-5)'
        }}>여러 개를 한 번에 올릴 수 있어요.</div>\r
        </label>\r
\r
        <label style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--spacing-1-5)',
        fontSize: 13,
        color: 'var(--color-common-text-subtle)',
        margin: 'var(--spacing-3-5) 0 var(--spacing-5)'
      }}>\r
          <input type="checkbox" checked={multicolor} onChange={e => setMulticolor(e.target.checked)} />\r
          다색 아이콘으로 검수 (색을 currentColor로 바꾸지 않음)\r
        </label>\r
\r
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-4)'
      }}>\r
          {results.map(r => {
          const hasError = r.issues.some(i => i.level === 'error');
          const target = \`src/icons/svg/\${multicolor ? 'multicolor/' : ''}\${r.name}.svg\`;
          return <div key={r.fileName} style={{
            border: '1px solid var(--color-common-stroke-default)',
            borderRadius: 12,
            padding: 'var(--spacing-5)'
          }}>\r
                <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'baseline',
              gap: 'var(--spacing-2-5)',
              marginBottom: 'var(--spacing-3-5)'
            }}>\r
                  <strong style={{
                fontSize: 15,
                color: 'var(--color-common-text-default)'
              }}>{r.fileName}</strong>\r
                  {r.componentName && <code style={{
                fontSize: 12,
                color: 'var(--color-common-text-subtlest)',
                fontFamily: 'monospace'
              }}>→ {r.componentName}</code>}\r
                  <span style={{
                marginLeft: 'auto',
                fontSize: 12,
                fontWeight: 'var(--font-weight-bold)',
                color: hasError ? 'var(--color-danger-active)' : r.issues.length ? 'var(--color-common-text-warning)' : 'var(--color-common-text-success)'
              }}>\r
                    {hasError ? '수정 필요' : r.issues.length ? '확인 필요' : '통과'}\r
                  </span>\r
                </div>\r
\r
                {r.issues.length > 0 && <ul style={{
              margin: '0 0 var(--spacing-4)',
              paddingLeft: 'var(--spacing-4-5)',
              fontSize: 13,
              lineHeight: 1.7
            }}>\r
                    {r.issues.map(i => <li key={i.text} style={{
                color: i.level === 'error' ? 'var(--color-danger-active)' : 'var(--color-common-text-warning)'
              }}>{i.text}</li>)}\r
                  </ul>}\r
\r
                {r.svg && <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--spacing-6)',
              alignItems: 'center'
            }}>\r
                    <div style={{
                display: 'flex',
                gap: 'var(--spacing-3-5)',
                alignItems: 'end',
                color: 'var(--color-common-icon-default)'
              }}>\r
                      {([16, 24, 32, 48] as IconSizeKey[]).map(s => <div key={s} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 'var(--spacing-1)'
                }}>\r
                          <SvgPreview svg={r.svg} size={iconSize[s]} />\r
                          <span style={{
                    fontSize: 10,
                    color: 'var(--color-common-text-disabled)'
                  }}>{s}</span>\r
                        </div>)}\r
                    </div>\r
                    <div style={{
                display: 'flex',
                gap: 'var(--spacing-2)',
                alignItems: 'center'
              }}>\r
                      {(['default', 'dark', 'primary'] as const).map(v => <IconButton key={v} icon={<SvgPreview svg={r.svg} size="100%" />} aria-label={r.name} variant={v} />)}\r
                      <IconButton icon={<SvgPreview svg={r.svg} size="100%" />} aria-label={r.name} disabled />\r
                      <IconButton icon={<SvgPreview svg={r.svg} size="100%" />} aria-label={r.name} shape="circle" />\r
                    </div>\r
                  </div>}\r
\r
                {!hasError && <p style={{
              fontSize: 12,
              color: 'var(--color-common-text-subtlest)',
              margin: 'var(--spacing-4) 0 0'
            }}>\r
                    적용: <code style={{
                fontFamily: 'monospace'
              }}>{target}</code>에 저장 후 <code style={{
                fontFamily: 'monospace'
              }}>npm run icons</code>\r
                  </p>}\r
              </div>;
        })}\r
        </div>\r
      </div>;
  }
}`,...(T=(N=b.parameters)==null?void 0:N.docs)==null?void 0:T.source}}};const M=["Gallery","SvgCheck"];export{y as Gallery,b as SvgCheck,M as __namedExportsOrder,V as default};
