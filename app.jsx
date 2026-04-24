/* App root — routes between screens, owns cart + tweaks state */
const { useState: useAS, useEffect: useAE } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "navMode": "editorial",
  "palette": "default",
  "density": "default",
  "checkoutMode": "headless",
  "showTweaks": true
}/*EDITMODE-END*/;

function App() {
  const [route, setRoute] = useAS({ name: 'home', ctx: null });
  const [cart, setCart] = useAS([]);
  const [cartOpen, setCartOpen] = useAS(false);
  const [tweaks, setTweaks] = useAS(TWEAK_DEFAULTS);
  const [tweaksOpen, setTweaksOpen] = useAS(false);
  const [standalone, setStandalone] = useAS(false);

  useAE(() => {
    try {
      if (window.parent === window) { setStandalone(true); setTweaksOpen(true); }
    } catch { setStandalone(true); setTweaksOpen(true); }
  }, []);

  useAE(() => {
    document.body.setAttribute('data-palette', tweaks.palette);
    document.body.setAttribute('data-density', tweaks.density);
    document.body.setAttribute('data-nav', tweaks.navMode);
  }, [tweaks]);

  useAE(() => {
    window.addEventListener('message', (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksOpen(false);
    });
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
  }, []);

  const nav = (name, ctx) => { setRoute({ name, ctx }); window.scrollTo({ top: 0, behavior: 'instant' }); };
  const openProduct = (p) => nav('product', { product: p });
  const add = (p, qty = 1) => {
    setCart(prev => {
      const i = prev.find(x => x.id === p.id);
      if (i) return prev.map(x => x.id === p.id ? { ...x, qty: x.qty + qty } : x);
      return [...prev, { ...p, qty }];
    });
    setCartOpen(true);
  };
  const updateQty = (id, qty) => setCart(prev => prev.map(x => x.id === id ? { ...x, qty } : x));
  const removeItem = (id) => setCart(prev => prev.filter(x => x.id !== id));
  const cartCount = cart.reduce((s, x) => s + x.qty, 0);

  const updateTweak = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
  };

  return (
    <>
      <Header onNav={nav} onOpenCart={() => setCartOpen(true)} cartCount={cartCount} navMode={tweaks.navMode} currentRoute={route.name} currentCtx={route.ctx} />
      <main data-screen-label={route.name === 'home' ? '01 Home' : route.name === 'category' ? '02 Category' : route.name === 'product' ? '03 Product' : route.name === 'journal' ? '04 Journal' : route.name === 'quiz' ? '05 Consult' : route.name === 'checkout' ? '06 Checkout' : route.name}>
        {route.name === 'home' && <Home onNav={nav} onAdd={add} onOpen={openProduct} />}
        {route.name === 'category' && <Category context={route.ctx} onNav={nav} onOpen={openProduct} onAdd={add} />}
        {route.name === 'product' && <PDP context={route.ctx} onNav={nav} onAdd={add} onOpen={openProduct} />}
        {route.name === 'journal' && <Journal onNav={nav} />}
        {route.name === 'quiz' && <Quiz onNav={nav} onAdd={add} />}
        {route.name === 'checkout' && <Checkout items={cart} mode={tweaks.checkoutMode} onNav={nav} />}
      </main>
      {cartOpen && <CartDrawer items={cart} onClose={() => setCartOpen(false)} onUpdate={updateQty} onRemove={removeItem} onAdd={add} onCheckout={() => { setCartOpen(false); nav('checkout'); }} />}
      {tweaksOpen && <TweaksPanel tweaks={tweaks} update={updateTweak} onClose={() => { setTweaksOpen(false); window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); }} />}
      {standalone && !tweaksOpen && (
        <button onClick={() => setTweaksOpen(true)} style={{ position:'fixed', bottom: 24, right: 24, zIndex: 150, background:'var(--hm-ink)', color:'var(--hm-paper)', border: 0, borderRadius: 100, padding:'12px 18px', fontFamily:'var(--font-sans)', fontSize: 11, letterSpacing:'0.18em', textTransform:'uppercase', fontWeight: 500, cursor:'pointer', boxShadow:'0 10px 30px rgba(26,26,26,.25)', display:'inline-flex', alignItems:'center', gap: 8 }} aria-label="Open Tweaks">
          <span style={{ width: 8, height: 8, borderRadius: '50%', background:'var(--hm-peach)' }}></span>
          Tweaks
        </button>
      )}
    </>
  );
}

const TweaksPanel = ({ tweaks, update, onClose }) => (
  <div style={{ position:'fixed', bottom: 24, right: 24, width: 320, background:'var(--hm-paper)', border:'1px solid var(--hm-ink)', zIndex: 200, fontFamily:'var(--font-sans)', boxShadow:'0 20px 60px rgba(26,26,26,.2)' }}>
    <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--color-hairline)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
      <div style={{ fontFamily:'var(--font-sans)', fontWeight: 500, fontSize: 11, letterSpacing:'0.18em', textTransform:'uppercase' }}>Tweaks</div>
      <button onClick={onClose} style={{ background:'none', border:0, cursor:'pointer' }}><Icon name="close" size={16} /></button>
    </div>
    <div style={{ padding: 20 }}>
      <TweakGroup label="Navigation" val={tweaks.navMode} opts={[['editorial','Mega-menu'],['concern','Concern-first'],['commandbar','Command bar'],['diagnose','Diagnose-first'],['minimal','Minimal'],['twotier','Two-tier editorial'],['rail','Left rail'],['contextual','Contextual chips'],['mood','Mood-based'],['tabs','Top tabs']]} onChange={v => update('navMode', v)} />
      <div style={{ fontFamily:'var(--font-mono)', fontSize: 10, lineHeight: 1.5, color:'var(--hm-ink-muted)', marginTop: -12, marginBottom: 18, paddingLeft: 2 }}>{navBlurb(tweaks.navMode)}</div>
      <TweakGroup label="Palette" val={tweaks.palette} opts={[['default','Blush'],['sage','Sage'],['sand','Sand'],['lilac','Lilac'],['ink','Ink']]} onChange={v => update('palette', v)} />
      <TweakGroup label="Density" val={tweaks.density} opts={[['compact','Compact'],['default','Default'],['roomy','Roomy']]} onChange={v => update('density', v)} />
      <TweakGroup label="Checkout" val={tweaks.checkoutMode} opts={[['headless','Headless'],['hybrid','Hybrid'],['shopify20','Shopify 2.0']]} onChange={v => update('checkoutMode', v)} />
      <div style={{ fontFamily:'var(--font-mono)', fontSize: 10, lineHeight: 1.5, color:'var(--hm-ink-muted)', marginTop: -12, marginBottom: 4, paddingLeft: 2 }}>{checkoutBlurb(tweaks.checkoutMode)}</div>
    </div>
  </div>
);
const checkoutBlurb = (m) => ({
  headless: 'Own domain, own pixels. Hydrogen on Oxygen. 8–12 wk build.',
  hybrid: 'Shopify chassis + UI extensions. PH rails, TOUSLED inline. 4–6 wk.',
  shopify20: 'Stock hosted checkout. Logo + color swap only. 2–3 wk.',
}[m] || '');

const navBlurb = (m) => ({
  editorial: 'Status quo — mega-menu on hover.',
  concern: 'Concerns as primary items. Brand A–Z tucked secondary.',
  commandbar: 'Header = search + pill shortcuts. Recommended.',
  diagnose: 'Diagnose • Shop • Journal. Shop opens full-screen takeover.',
  minimal: 'Logo · Diagnose · Search · Bag. Nav lives inside search.',
  twotier: 'Magazine-style two-row header with date and editorial links.',
  rail: 'Sticky left sidebar on desktop, bottom tab bar on mobile.',
  contextual: 'Chips change per page — different options on home vs PDP.',
  mood: '"Today I\'m dealing with…" moods instead of clinical concerns.',
  tabs: 'Three persistent tabs: Diagnose · Shop · Rewards.',
}[m] || '');

const TweakGroup = ({ label, val, opts, onChange }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--hm-ink-muted)', marginBottom: 8 }}>{label}</div>
    <div style={{ display:'flex', gap: 4, flexWrap:'wrap' }}>
      {opts.map(([v, l]) => (
        <button key={v} onClick={() => onChange(v)} style={{ padding:'7px 12px', background: val === v ? 'var(--hm-ink)' : 'transparent', color: val === v ? 'var(--hm-paper)' : 'var(--hm-ink)', border:'1px solid var(--hm-ink)', cursor:'pointer', fontFamily:'var(--font-sans)', fontSize: 10.5, letterSpacing:'0.14em', textTransform:'uppercase', fontWeight: 500 }}>{l}</button>
      ))}
    </div>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
