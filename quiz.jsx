/* Diagnose → Prescribe quiz + Architecture note (rendered in-page) */
const { useState: useQS } = React;

const Quiz = ({ onNav, onAdd }) => {
  const { PRODUCTS } = window.HM.data;
  const [step, setStep] = useQS(0);
  const [a, setA] = useQS({});
  const questions = [
    { k:'type', q:'What texture are we working with?', opts:['Straight','Wavy','Curly','Coily'] },
    { k:'concern', q:'What are we treating first?', opts:['Frizz & humidity','Damage & breakage','Colored / bleached','Scalp & flakes','Length & hairfall'] },
    { k:'porosity', q:'How does your hair drink product?', opts:['Slow — takes forever to absorb','Balanced — feels just right','Fast — dries out quickly'] },
    { k:'habits', q:'How often do you heat-style or color?', opts:['Rarely','Once a week','Every few days','Daily'] },
    { k:'finish', q:'And the finish you love?', opts:['Sleek & smooth','Natural & touchable','Defined & bouncy','Volume & lift'] }
  ];
  const done = step >= questions.length;
  const prescription = PRODUCTS.slice(0, 3);
  const total = prescription.reduce((s, p) => s + p.price, 0);

  return (
    <div className="page" style={{ minHeight: '100vh', background: 'var(--hm-blush)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: "url('assets/patterns/hair_strands.png') center/cover", opacity: .08, mixBlendMode: 'multiply' }}></div>
      <div style={{ position: 'relative', maxWidth: 920, margin: '0 auto', padding: 'clamp(40px, 6vw, 96px) clamp(24px, 5vw, 64px)' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 48 }}>
          <div className="eyebrow-mono">The 2-minute consult · {done ? 'Prescription' : `${step + 1} of ${questions.length}`}</div>
          <button className="link-cap" onClick={() => onNav('home')}>Close <Icon name="close" size={14} /></button>
        </div>
        <div style={{ height: 2, background: 'rgba(26,26,26,.12)', marginBottom: 64, position:'relative' }}>
          <div style={{ position:'absolute', left:0, top:0, bottom:0, background:'var(--hm-ink)', width: `${(done ? 100 : (step/questions.length)*100)}%`, transition:'width 420ms var(--ease-standard)' }}></div>
        </div>
        {!done ? (
          <div>
            <div className="eyebrow-mono" style={{ marginBottom: 16 }}>0{step+1} — Studio consult</div>
            <h2 className="display" style={{ fontSize:'clamp(40px, 6vw, 88px)', marginBottom: 48, maxWidth: 820 }}>{questions[step].q}</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
              {questions[step].opts.map(o => (
                <button key={o} onClick={() => { setA({ ...a, [questions[step].k]: o }); setStep(step + 1); }} style={{ background:'var(--hm-paper)', border:'1px solid var(--color-hairline)', padding:'24px 20px', textAlign:'left', cursor:'pointer', fontFamily:'var(--font-display)', fontSize: 20, transition:'all 220ms var(--ease-standard)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--hm-ink)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-hairline)'; e.currentTarget.style.transform = 'none'; }}>
                  {o}<div style={{ fontFamily:'var(--font-mono)', fontSize: 11, color:'var(--hm-ink-muted)', letterSpacing:'0.12em', textTransform:'uppercase', marginTop: 8 }}>Select →</div>
                </button>
              ))}
            </div>
            {step > 0 && <button className="link-cap" style={{ marginTop: 40 }} onClick={() => setStep(step - 1)}><Icon name="arrowL" size={14} /> Back</button>}
          </div>
        ) : (
          <div>
            <div className="eyebrow-mono" style={{ marginBottom: 16 }}>Your prescription · Curated by Rica</div>
            <h2 className="display" style={{ fontSize:'clamp(40px, 6vw, 88px)', marginBottom: 24, maxWidth: 820 }}>For <em>{(a.type || 'your').toLowerCase()}</em> hair, treating <em>{(a.concern || '').toLowerCase()}</em>.</h2>
            <p style={{ color:'var(--hm-ink-soft)', fontSize: 16, maxWidth: 640, marginBottom: 48 }}>Three bottles, one routine. Start here — we'll refine it after your first wash.</p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 20, marginBottom: 32 }}>
              {prescription.map((p, i) => (
                <div key={p.id} style={{ background:'var(--hm-paper)', padding: 24, border:'1px solid var(--color-hairline)' }}>
                  <div className="eyebrow-mono" style={{ marginBottom: 12 }}>Step 0{i+1} · {['Cleanse','Treat','Style'][i]}</div>
                  <div style={{ aspectRatio:'4/5', marginBottom: 16 }}><Placeholder tone={p.tone} initial={p.initial} /></div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize: 10.5, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--hm-ink-muted)' }}>{p.brand}</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize: 17, lineHeight: 1.2, margin: '6px 0 12px' }}>{p.name}</div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize: 12 }}>P {p.price.toLocaleString()}</div>
                </div>
              ))}
            </div>
            <div style={{ background:'var(--hm-ink)', color:'var(--hm-paper)', padding: 24, display:'grid', gridTemplateColumns:'1fr auto auto', gap: 16, alignItems:'center' }}>
              <div>
                <div className="eyebrow-mono" style={{ color:'rgba(250,246,242,.6)', marginBottom: 4 }}>Full routine</div>
                <div style={{ fontFamily:'var(--font-display)', fontSize: 28 }}>P {total.toLocaleString()}</div>
              </div>
              <button className="btn" style={{ color:'var(--hm-paper)', borderColor:'var(--hm-paper)' }} onClick={() => setStep(0)}>Redo consult</button>
              <button className="btn solid" style={{ background:'var(--hm-paper)', color:'var(--hm-ink)', border:0 }} onClick={() => { prescription.forEach(p => onAdd(p)); onNav('home'); }}>Add all to bag <Icon name="arrowR" size={14} /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

Object.assign(window, { Quiz });
