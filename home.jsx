/* Home page */
const { useState: useState2, useEffect: useEffect2 } = React;

const HeroEditorial = ({ onNav }) => {
  return (
    <section style={{ position: 'relative', minHeight: 'calc(100vh - 120px)', display: 'grid', gridTemplateColumns: '1.05fr 1fr', background: 'var(--hm-paper)' }}>
      <div style={{ padding: 'clamp(48px, 8vw, 120px) clamp(32px, 6vw, 96px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
        <div className="eyebrow-mono" style={{ marginBottom: 32 }}>Spring / Summer 2026 · Volume III</div>
        <h1 className="display" style={{ fontSize: 'clamp(56px, 8vw, 128px)', marginBottom: 40 }}>
          We speak <em>curl</em>.<br/>
          We speak <em>coil</em>.<br/>
          We speak <em>you</em>.
        </h1>
        <p style={{ maxWidth: 480, fontSize: 17, lineHeight: 1.65, color: 'var(--hm-ink-soft)', marginBottom: 40 }}>
          Every texture gets a voice — and a routine built around your pattern, your porosity, and the humid Manila air. Curated by our studio team, prescribed by the pros.
        </p>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <button className="btn solid lg" onClick={() => onNav('category', { issue: window.HM.data.ISSUES[2] })}>Shop the edit</button>
          <button className="btn lg" onClick={() => onNav('quiz')}>Take the 2-min consult</button>
        </div>
        <div style={{ position: 'absolute', bottom: 40, left: 'clamp(32px, 6vw, 96px)', display: 'flex', gap: 32, alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)' }}>01 / 03</div>
          <div style={{ width: 120, height: 1, background: 'var(--color-hairline)' }}></div>
          <button style={{ background: 'none', border: 0, cursor: 'pointer', color: 'var(--hm-ink-muted)' }}><Icon name="arrowL" size={18}/></button>
          <button style={{ background: 'none', border: 0, cursor: 'pointer' }}><Icon name="arrowR" size={18}/></button>
        </div>
      </div>
      <div style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, #C9B9A8 0%, #E7D8C3 55%, #EFE6E3 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, background: "url('assets/patterns/hair_strands.png') center/cover", opacity: 0.18, mixBlendMode: 'multiply' }}></div>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(60% 60% at 70% 40%, rgba(26,26,26,0.18), transparent 80%)' }}></div>
        <div className="initial" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 320, color: 'rgba(26,26,26,0.08)', fontStyle: 'italic' }}>D</div>
        <div style={{ position: 'absolute', top: 32, left: 32, fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(26,26,26,.5)' }}>[ Photography — Marta Capaldi / 2026 ]</div>
        <img className="hero-seal" src="assets/logo/seal_black.png" style={{ position: 'absolute', right: 48, bottom: 48, width: 112, opacity: .85 }} alt="" />
      </div>
    </section>
  );
};

const SolutionsStrip = ({ onNav }) => {
  const { ISSUES } = window.HM.data;
  return (
    <section className="section" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <EyebrowHeader eyebrow="01 — Browse by concern" title={<>What are you <em>treating</em> today?</>} link="See all concerns" onLink={() => {}} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 24 }}>
        {ISSUES.map((i, idx) => (
          <button key={i.id} onClick={() => onNav('category', { issue: i })} style={{ background: 'none', border: 0, cursor: 'pointer', textAlign: 'center', padding: '24px 8px', transition: 'transform 220ms var(--ease-standard)' }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <img src={`assets/icons/solutions/${i.icon}.png`} alt="" style={{ width: 96, height: 96, marginBottom: 14 }} />
            <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--hm-ink)' }}>{i.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'var(--hm-ink-muted)', marginTop: 4, textTransform: 'uppercase' }}>{i.count} products</div>
          </button>
        ))}
      </div>
    </section>
  );
};

const RoutineBuilder = ({ onAdd, onNav }) => {
  const { ROUTINES } = window.HM.data;
  const [active, setActive] = useState2(0);
  const total = ROUTINES.reduce((s, r) => s + r.price, 0);
  return (
    <section style={{ background: 'var(--hm-blush)', padding: 'clamp(72px, 10vw, 128px) clamp(24px, 6vw, 96px)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: "url('assets/patterns/hair_strands.png') right center/cover", opacity: .14, mixBlendMode: 'multiply', pointerEvents: 'none' }}></div>
      <div style={{ position: 'relative' }}>
        <div className="eyebrow-mono" style={{ marginBottom: 12 }}>02 — Prescribed routine</div>
        <h2 className="display" style={{ fontSize: 'clamp(40px, 5.5vw, 80px)', maxWidth: 900, marginBottom: 20 }}>
          Three steps. <em>One routine.</em> Built for your mane.
        </h2>
        <p style={{ maxWidth: 560, color: 'var(--hm-ink-soft)', fontSize: 16, marginBottom: 56 }}>
          Our studio team prescribes in threes — cleanse, treat, style. Tap each step to swap the pick, or add the whole set to your bag.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr) auto', gap: 24, alignItems: 'stretch' }}>
          {ROUTINES.map((r, i) => (
            <div key={r.step}
              onClick={() => setActive(i)}
              style={{ background: 'var(--hm-paper)', border: active === i ? '1px solid var(--hm-ink)' : '1px solid var(--color-hairline)', padding: 28, cursor: 'pointer', transition: 'all 220ms var(--ease-standard)', position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 20 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 48, color: active === i ? 'var(--hm-ink)' : 'var(--hm-ink-muted)', lineHeight: 1 }}>0{r.step}</span>
                <div>
                  <div className="eyebrow-mono">Step {r.step}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 13, letterSpacing: '0.16em', textTransform: 'uppercase', marginTop: 4 }}>{r.phase}</div>
                </div>
              </div>
              <div style={{ aspectRatio: '4/5', marginBottom: 16 }}>
                <Placeholder tone={r.tone} initial={r.initial} />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)', marginBottom: 4 }}>{r.brand}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, lineHeight: 1.2, marginBottom: 10 }}>{r.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>P {r.price.toLocaleString()}</div>
            </div>
          ))}
          <div style={{ background: 'var(--hm-ink)', color: 'var(--hm-paper)', padding: 32, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: 220 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: .65, marginBottom: 12 }}>The routine</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 1 }}>P {total.toLocaleString()}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: .7, marginTop: 8 }}>Save P 300 as a set</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn solid" style={{ background: 'var(--hm-paper)', color: 'var(--hm-ink)', border: 0 }} onClick={() => ROUTINES.forEach(r => onAdd({ id: 'r'+r.step, brand: r.brand, name: r.name, price: r.price, tone: r.tone, initial: r.initial }))}>Add all 3 to bag</button>
              <button className="btn" style={{ color: 'var(--hm-paper)', borderColor: 'var(--hm-paper)' }} onClick={() => onNav('quiz')}>Customize my routine</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BestSellers = ({ onOpen, onAdd }) => {
  const { PRODUCTS } = window.HM.data;
  const picks = PRODUCTS.slice(0, 4);
  return (
    <section className="section">
      <EyebrowHeader eyebrow="03 — Best sellers · this week" title={<>The most-<em>loved</em> bottles.</>} link="Shop all bestsellers" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
        {picks.map(p => <ProductCard key={p.id} p={p} onOpen={onOpen} onAdd={onAdd} />)}
      </div>
    </section>
  );
};

const EditorialSplit = ({ onNav }) => {
  return (
    <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      <div style={{ background: 'var(--hm-sage)', padding: 'clamp(64px, 9vw, 112px) clamp(32px, 6vw, 80px)', minHeight: 480, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div className="eyebrow-mono" style={{ marginBottom: 16 }}>01 — The Real Deal</div>
          <h3 className="display" style={{ fontSize: 'clamp(34px, 4vw, 56px)', maxWidth: 480, marginBottom: 20 }}>Diagnose first, <em>shop second</em>.</h3>
          <p style={{ maxWidth: 440, fontSize: 15.5, lineHeight: 1.65, color: 'var(--hm-ink-soft)' }}>Our studio stylists translate hair science into a 2-minute online consult. No questionnaire bingo — just the real deal, a honest prescription, and products you'll actually finish.</p>
        </div>
        <button className="link-cap" style={{ alignSelf: 'flex-start' }} onClick={() => onNav('quiz')}>Start the consult <Icon name="arrowR" size={14} /></button>
      </div>
      <div style={{ position: 'relative', background: 'var(--hm-ink)', color: 'var(--hm-paper)', padding: 'clamp(64px, 9vw, 112px) clamp(32px, 6vw, 80px)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: "url('assets/patterns/hair_strands.png') center/cover", opacity: 0.2, mixBlendMode: 'screen' }}></div>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', minHeight: 380 }}>
          <div>
            <div className="eyebrow-mono" style={{ color: 'rgba(250,246,242,.65)', marginBottom: 16 }}>03 — At the Root</div>
            <h3 className="display" style={{ fontSize: 'clamp(34px, 4vw, 56px)', maxWidth: 520, marginBottom: 20 }}>Book a chair at <em>HairMNL Studio</em>.</h3>
            <p style={{ maxWidth: 460, fontSize: 15.5, lineHeight: 1.65, color: 'rgba(250,246,242,.82)' }}>Brixton St., Pasig. In-person consults, pro color, Brazilian blow-outs, and scalp treatments — by the same team that curates the shop.</p>
          </div>
          <button className="link-cap" style={{ alignSelf: 'flex-start', color: 'var(--hm-paper)', borderColor: 'var(--hm-paper)' }}>Book a chair <Icon name="arrowR" size={14} /></button>
        </div>
      </div>
    </section>
  );
};

const JournalStrip = ({ onNav }) => {
  const { JOURNAL } = window.HM.data;
  return (
    <section className="section" style={{ background: 'var(--hm-paper-warm)' }}>
      <EyebrowHeader eyebrow="04 — The Journal" title={<>Read before you <em>routine</em>.</>} link="All stories" onLink={() => onNav('journal')} />
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', gap: 32 }}>
        <article onClick={() => onNav('journal')} style={{ cursor: 'pointer' }}>
          <div style={{ aspectRatio: '3/2', marginBottom: 20 }}><Placeholder tone={JOURNAL[0].tone} initial="J" /></div>
          <div className="eyebrow-mono" style={{ marginBottom: 10 }}>{JOURNAL[0].cat} · {JOURNAL[0].read} read</div>
          <h3 className="display" style={{ fontSize: 'clamp(24px, 2.8vw, 40px)', marginBottom: 12 }}>{JOURNAL[0].title}</h3>
          <p style={{ color: 'var(--hm-ink-soft)', fontSize: 15, maxWidth: 560, marginBottom: 12 }}>{JOURNAL[0].excerpt}</p>
          <div className="eyebrow-mono">{JOURNAL[0].author} · {JOURNAL[0].date}</div>
        </article>
        {JOURNAL.slice(1, 3).map(j => (
          <article key={j.id} onClick={() => onNav('journal')} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}>
            <div style={{ aspectRatio: '4/5', marginBottom: 20 }}><Placeholder tone={j.tone} initial="J" /></div>
            <div className="eyebrow-mono" style={{ marginBottom: 10 }}>{j.cat} · {j.read} read</div>
            <h4 className="display" style={{ fontSize: 22, marginBottom: 12 }}>{j.title}</h4>
            <div className="eyebrow-mono" style={{ marginTop: 'auto' }}>{j.author} · {j.date}</div>
          </article>
        ))}
      </div>
    </section>
  );
};

const TrustStrip = () => (
  <section style={{ background: 'var(--hm-paper)', padding: '48px clamp(24px, 6vw, 96px)', borderTop: '1px solid var(--color-hairline)', borderBottom: '1px solid var(--color-hairline)' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 48, alignItems: 'center' }}>
      {[
        { icon: 'truck', t: 'Free Metro Manila ship', s: 'On orders P 2,000 and up' },
        { icon: 'shield', t: '100% authentic pro', s: 'Direct from distributors' },
        { icon: 'sparkle', t: 'TOUSLED rewards', s: 'Points on every peso' },
        { icon: 'check', t: 'Real studio team', s: 'Pro stylists, not chatbots' }
      ].map((x, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Icon name={x.icon} size={24} />
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{x.t}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--hm-ink-muted)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{x.s}</div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Newsletter = () => (
  <section style={{ background: 'var(--hm-ink)', color: 'var(--hm-paper)', padding: 'clamp(64px, 9vw, 112px) clamp(32px, 6vw, 96px)', textAlign: 'center' }}>
    <div className="eyebrow-mono" style={{ color: 'rgba(250,246,242,.6)', marginBottom: 16 }}>The Brief · Monthly letter</div>
    <h3 className="display" style={{ fontSize: 'clamp(34px, 5vw, 72px)', maxWidth: 880, margin: '0 auto 20px' }}>One routine, one review, one <em>read</em> — each month.</h3>
    <p style={{ color: 'rgba(250,246,242,.75)', fontSize: 16, maxWidth: 520, margin: '0 auto 40px' }}>Studio-tested picks and the honest why behind them. No spam, no 11-email welcome flows — promise.</p>
    <form onSubmit={e => { e.preventDefault(); alert('Subscribed — via Klaviyo'); }} style={{ display: 'flex', maxWidth: 520, margin: '0 auto', borderBottom: '1px solid rgba(250,246,242,.3)' }}>
      <input type="email" required placeholder="you@your-mane.com" style={{ flex: 1, background: 'transparent', border: 0, outline: 0, padding: '16px 0', color: 'var(--hm-paper)', fontFamily: 'var(--font-sans)', fontSize: 15 }} />
      <button type="submit" style={{ background: 'none', border: 0, color: 'var(--hm-paper)', fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', cursor: 'pointer' }}>Subscribe <Icon name="arrowR" size={14} /></button>
    </form>
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(250,246,242,.5)', marginTop: 24, letterSpacing: '0.08em' }}>Powered by Klaviyo · Unsubscribe anytime</div>
  </section>
);

const Footer = () => (
  <footer style={{ background: 'var(--hm-blush)', padding: '72px clamp(24px, 6vw, 96px) 40px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr 1fr 1fr', gap: 48, marginBottom: 56 }}>
      <div>
        <img className="foot-logo" src="assets/logo/seal_black.png" alt="" style={{ width: 96, marginBottom: 20 }} />
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)', lineHeight: 1.8 }}>
          2F Brixton St.<br/>Kapitolyo, Pasig<br/>Metro Manila 1603<br/><br/>Mon–Sat 1000–1900<br/>(+63) 908 897 7364<br/>care@hairmnl.com
        </div>
      </div>
      {[
        { h: 'Shop', l: ['By Hair Issue', 'By Hair Type', 'By Brand', 'By Collection', 'Men', 'Gifting'] },
        { h: 'Discover', l: ['The Journal', 'HairMNL Studio', 'Backbar · B2B', 'TOUSLED Rewards', 'The Consult'] },
        { h: 'Help', l: ['Contact', 'Shipping & Returns', 'Payments', 'Track order', 'FAQs'] },
        { h: 'Follow', l: ['Instagram', 'TikTok', 'Pinterest', 'YouTube'] }
      ].map(col => (
        <div key={col.h}>
          <h5 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', margin: '0 0 18px' }}>{col.h}</h5>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {col.l.map(x => <li key={x} style={{ fontFamily: 'var(--font-sans)', fontSize: 13.5, color: 'var(--hm-ink-soft)', marginBottom: 10, cursor: 'pointer' }}>{x}</li>)}
          </ul>
        </div>
      ))}
    </div>
    <div style={{ borderTop: '1px solid var(--color-hairline)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)', flexWrap: 'wrap', gap: 16 }}>
      <div>© 2026 HairMNL, Inc. Your <em style={{ fontStyle: 'italic' }}>Mane</em> Authority.</div>
      <div style={{ display: 'flex', gap: 32 }}><span>Privacy</span><span>Terms</span><span>Cookies</span></div>
    </div>
  </footer>
);

const Home = ({ onNav, onAdd, onOpen }) => (
  <div className="page">
    <HeroEditorial onNav={onNav} />
    <TrustStrip />
    <SolutionsStrip onNav={onNav} />
    <RoutineBuilder onAdd={onAdd} onNav={onNav} />
    <BestSellers onOpen={onOpen} onAdd={onAdd} />
    <EditorialSplit onNav={onNav} />
    <JournalStrip onNav={onNav} />
    <Newsletter />
    <Footer />
  </div>
);

Object.assign(window, { Home, Footer });
