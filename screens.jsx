/* Category (PLP), PDP, Cart drawer, Journal */
const { useState: useS3, useEffect: useE3, useMemo } = React;

/* ------------------- CATEGORY ------------------- */
const Category = ({ context, onNav, onOpen, onAdd }) => {
  const { PRODUCTS, JOURNAL } = window.HM.data;
  const issue = context?.issue;
  const [filters, setFilters] = useS3({ cat: 'All' });
  const [sort, setSort] = useS3('featured');
  const [view, setView] = useS3('grid4');
  const list = useMemo(() => {
    let l = PRODUCTS.slice();
    if (filters.cat !== 'All') l = l.filter(p => p.cat === filters.cat);
    if (sort === 'price') l.sort((a,b) => a.price - b.price);
    if (sort === 'rating') l.sort((a,b) => b.rating - a.rating);
    return l;
  }, [filters, sort]);
  const cats = ['All','Shampoo','Conditioner','Treatment','Mask','Leave-in','Styling'];

  return (
    <div className="page">
      <section style={{ background: 'var(--hm-lilac)', padding: 'clamp(72px, 9vw, 120px) clamp(24px, 6vw, 96px) 80px', borderBottom: '1px solid var(--color-hairline)', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, background:"url('assets/patterns/hair_strands.png') right center/cover", opacity:.12, mixBlendMode:'multiply' }}></div>
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr auto', gap: 48, alignItems: 'end' }}>
          <div>
            <div className="eyebrow-mono" style={{ marginBottom: 18 }}>Home · By Hair Issue · {issue?.label || 'Frizz Control'}</div>
            <h1 className="display" style={{ fontSize: 'clamp(48px, 7vw, 104px)', marginBottom: 20 }}>{issue?.label?.split(' ')[0] || 'Frizz'}, but make it <em>flow</em>.</h1>
            <p style={{ maxWidth: 560, color: 'var(--hm-ink-soft)', fontSize: 16.5, lineHeight: 1.6 }}>Humidity isn't the enemy — under-nourished cuticles are. These {list.length} products smooth the lift without flattening the life out of your hair. Curated by our studio team.</p>
          </div>
          {issue && <img src={`assets/icons/solutions/${issue.icon}.png`} alt="" style={{ width: 160, height: 160 }} />}
        </div>
      </section>

      <div style={{ position: 'sticky', top: 76, zIndex: 10, background: 'rgba(250,246,242,.94)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--color-hairline)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px clamp(24px, 6vw, 96px)', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
            <button className="link-cap" style={{ border: '1px solid var(--hm-ink)', padding: '8px 14px' }}><Icon name="filter" size={14} /> Filters · 3</button>
            {cats.map(c => (
              <button key={c} onClick={() => setFilters({ ...filters, cat: c })} style={{ background: 'none', border: 0, cursor: 'pointer', padding: '6px 0', fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: filters.cat === c ? 'var(--hm-ink)' : 'var(--hm-ink-muted)', borderBottom: filters.cat === c ? '1px solid var(--hm-ink)' : '1px solid transparent' }}>{c}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--hm-ink-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{list.length} products</span>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{ background: 'none', border: 0, fontFamily: 'var(--font-sans)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', cursor: 'pointer' }}>
              <option value="featured">Sort · Featured</option>
              <option value="price">Price, low to high</option>
              <option value="rating">Highest rated</option>
            </select>
          </div>
        </div>
      </div>

      <section style={{ padding: '56px clamp(24px, 6vw, 96px) 96px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
          {list.slice(0,4).map(p => <ProductCard key={p.id} p={p} onOpen={onOpen} onAdd={onAdd} />)}
        </div>
        {/* Editorial interstitial */}
        <div style={{ margin: '64px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--hm-sand)', minHeight: 360 }}>
          <div style={{ padding: 'clamp(40px, 5vw, 72px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="eyebrow-mono" style={{ marginBottom: 16 }}>From the Journal · 6 min read</div>
            <h3 className="display" style={{ fontSize: 'clamp(28px, 3.4vw, 48px)', marginBottom: 16, maxWidth: 520 }}>{JOURNAL[0].title}</h3>
            <p style={{ color: 'var(--hm-ink-soft)', maxWidth: 480, marginBottom: 24 }}>{JOURNAL[0].excerpt}</p>
            <button className="link-cap" style={{ alignSelf: 'flex-start' }} onClick={() => onNav('journal')}>Read the routine <Icon name="arrowR" size={14} /></button>
          </div>
          <div style={{ position: 'relative' }}><Placeholder tone="sand" initial="R" /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
          {list.slice(4).map(p => <ProductCard key={p.id} p={p} onOpen={onOpen} onAdd={onAdd} />)}
        </div>
      </section>
      <Footer />
    </div>
  );
};

/* ------------------- PDP ------------------- */
const PDP = ({ context, onNav, onAdd, onOpen }) => {
  const { PRODUCTS } = window.HM.data;
  const p = context?.product || PRODUCTS[0];
  const [qty, setQty] = useS3(1);
  const [variant, setVariant] = useS3('250ml');
  const [tab, setTab] = useS3('details');
  const related = PRODUCTS.filter(x => x.id !== p.id).slice(0, 4);
  const reviews = [
    { n: 'Bianca L.', r: 5, t: 'Two weeks in and my ends are no longer wispy. Worth every peso.', date: 'Apr 10, 2026', verified: true },
    { n: 'Marco D.', r: 5, t: 'The only shampoo that survives Manila humidity on my post-bleach hair.', date: 'Apr 02, 2026', verified: true },
    { n: 'Yna R.', r: 4, t: 'Nice scent and a good lather. Wish the bottle were bigger.', date: 'Mar 28, 2026', verified: true }
  ];
  return (
    <div className="page">
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', minHeight: 'calc(100vh - 120px)' }}>
        <div style={{ background: 'var(--hm-blush)', position: 'sticky', top: 120, height: 'calc(100vh - 120px)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid var(--color-hairline)' }}>
          <div style={{ width: '70%', maxWidth: 560, aspectRatio: 1 }}><Placeholder tone={p.tone} initial={p.initial} /></div>
          <div style={{ position: 'absolute', left: 32, bottom: 32, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{ width: 56, height: 56, border: i === 0 ? '1px solid var(--hm-ink)' : '1px solid var(--color-hairline)', cursor: 'pointer' }}><Placeholder tone={p.tone} initial={p.initial} /></div>
            ))}
          </div>
          <div style={{ position: 'absolute', top: 32, right: 32, fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)' }}>01 / 04</div>
        </div>
        <div style={{ padding: 'clamp(40px, 5vw, 80px) clamp(40px, 5vw, 80px)' }}>
          <div className="eyebrow-mono" style={{ marginBottom: 12 }}>Home · {p.brand} · {p.line}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)', marginBottom: 16 }}>{p.brand}</div>
          <h1 className="display" style={{ fontSize: 'clamp(32px, 3.6vw, 52px)', marginBottom: 16, maxWidth: 560 }}>{p.name.split(' ').slice(0,-2).join(' ')} <em>{p.name.split(' ').slice(-2).join(' ')}</em></h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
            <Stars rating={p.rating} count={p.reviews} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--hm-ink-muted)', letterSpacing: '0.08em' }}>· Judge.me verified</span>
          </div>
          <p style={{ color: 'var(--hm-ink-soft)', fontSize: 16, lineHeight: 1.6, maxWidth: 520, marginBottom: 28 }}>{p.short}</p>

          {/* Expert note */}
          <div style={{ background: 'var(--hm-paper-warm)', border: '1px solid var(--color-hairline)', padding: 20, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 16, marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, borderRadius: 999, background: 'var(--hm-honey)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 20, fontStyle: 'italic' }}>R</div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)', marginBottom: 6 }}>Studio pick · Rica, Lead Stylist</div>
              <p style={{ fontSize: 14.5, lineHeight: 1.55, margin: 0, color: 'var(--hm-ink)' }}>“If your lengths feel like straw past the cheekbone, this is the one. Pair it with Olaplex No. 3 once a week. Don't skip the massage.”</p>
            </div>
          </div>

          {/* Variants */}
          <div className="eyebrow-mono" style={{ marginBottom: 10 }}>Size</div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
            {['75ml','250ml','500ml'].map(v => (
              <button key={v} onClick={() => setVariant(v)} style={{ padding: '12px 20px', background: variant === v ? 'var(--hm-ink)' : 'transparent', color: variant === v ? 'var(--hm-paper)' : 'var(--hm-ink)', border: '1px solid var(--hm-ink)', fontFamily: 'var(--font-sans)', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500 }}>{v}</button>
            ))}
          </div>

          {/* Price + stock */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, borderTop: '1px solid var(--color-hairline)', paddingTop: 20, marginBottom: 20 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 36 }}>P {p.price.toLocaleString()}</div>
            {p.compare && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--hm-ink-muted)', textDecoration: 'line-through' }}>P {p.compare.toLocaleString()}</div>}
            <div style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', color: p.stock.includes('Low') ? 'var(--hm-terracotta)' : 'var(--color-success)' }}>● {p.stock}</div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            <div style={{ display: 'inline-flex', border: '1px solid var(--hm-ink)' }}>
              <button onClick={() => setQty(Math.max(1, qty-1))} style={{ background: 'none', border: 0, width: 44, height: 52, cursor: 'pointer' }}><Icon name="minus" size={14} /></button>
              <div style={{ width: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)' }}>{qty}</div>
              <button onClick={() => setQty(qty+1)} style={{ background: 'none', border: 0, width: 44, height: 52, cursor: 'pointer' }}><Icon name="plus" size={14} /></button>
            </div>
            <button className="btn solid" style={{ flex: 1 }} onClick={() => onAdd(p, qty)}>Add to bag · P {(p.price * qty).toLocaleString()}</button>
          </div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
            <button className="btn sm" style={{ flex: 1 }}><Icon name="heart" size={14} /> Wishlist</button>
            <button className="btn sm" style={{ flex: 1 }}><Icon name="compare" size={14} /> Compare</button>
            <button className="btn sm" style={{ flex: 1 }}>Apply in-studio</button>
          </div>

          {/* Delivery */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 32, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 12px', background: 'var(--hm-paper-warm)' }}><Icon name="truck" size={16} /> Metro Manila · Tomorrow</div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 12px', background: 'var(--hm-paper-warm)' }}><Icon name="shield" size={16} /> 100% Authentic</div>
          </div>

          {/* Claims */}
          <div style={{ display: 'flex', gap: 14, marginBottom: 32 }}>
            <img src="assets/icons/product/paraben_free.png" alt="Paraben Free" style={{ height: 56 }} />
            <img src="assets/icons/product/sulfate_free.png" alt="Sulfate Free" style={{ height: 56 }} />
            <img src="assets/icons/product/vegan.png" alt="Vegan" style={{ height: 56 }} />
          </div>

          {/* Tabs: details / ingredients / how-to-use */}
          <div style={{ borderTop: '1px solid var(--color-hairline)', borderBottom: '1px solid var(--color-hairline)' }}>
            {[
              { id: 'details', l: 'Details' },
              { id: 'ingredients', l: 'Ingredients' },
              { id: 'how', l: 'How to use' },
              { id: 'reviews', l: `Reviews · ${p.reviews}` }
            ].map(t => (
              <div key={t.id} style={{ borderBottom: tab === t.id ? 0 : '1px solid var(--color-hairline)' }}>
                <button onClick={() => setTab(tab === t.id ? null : t.id)} style={{ width: '100%', background: 'none', border: 0, cursor: 'pointer', padding: '20px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                  {t.l} <Icon name={tab === t.id ? 'minus' : 'plus'} size={14} />
                </button>
                {tab === t.id && (
                  <div style={{ padding: '0 0 20px', color: 'var(--hm-ink-soft)', fontSize: 14, lineHeight: 1.6 }}>
                    {t.id === 'details' && <>A cleansing routine formulated with Ciment-Alpha and Creatine R, strengthening the fibre from root to tip. Translated from salon use for everyday home care — because resilient length starts in the shower.</>}
                    {t.id === 'ingredients' && <>Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Glycerin, Ciment-Alpha Complex (Arginine, Creatine), Panthenol, Parfum. Full list on pack. <br/><br/><em>No parabens · No sulfates · Vegan</em></>}
                    {t.id === 'how' && <>1. Apply to wet hair, massage for 30 seconds at the roots. 2. Rinse. 3. Repeat if you lathered lightly the first time. 4. Follow with Résistance conditioner on mid-lengths to ends.</>}
                    {t.id === 'reviews' && (
                      <div>
                        <div style={{ display:'flex', alignItems:'baseline', gap:24, paddingBottom:20, borderBottom:'1px solid var(--color-hairline)', marginBottom:20 }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: 56 }}>{p.rating.toFixed(1)}</div>
                          <div>
                            <Stars rating={p.rating} showNum={false} />
                            <div style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'var(--hm-ink-muted)', marginTop:4, letterSpacing:'0.08em', textTransform:'uppercase' }}>{p.reviews} verified reviews · Judge.me</div>
                          </div>
                        </div>
                        {reviews.map((r,i) => (
                          <div key={i} style={{ padding:'16px 0', borderBottom:'1px solid var(--color-hairline)' }}>
                            <div style={{ display:'flex', gap:12, alignItems:'center', marginBottom:8 }}>
                              <Stars rating={r.r} showNum={false} />
                              <span style={{ fontFamily:'var(--font-sans)', fontWeight:500, fontSize:13 }}>{r.n}</span>
                              {r.verified && <span style={{ fontFamily:'var(--font-mono)', fontSize:10, color:'var(--color-success)', letterSpacing:'0.1em', textTransform:'uppercase' }}>✓ Verified</span>}
                              <span style={{ marginLeft:'auto', fontFamily:'var(--font-mono)', fontSize:10.5, color:'var(--hm-ink-muted)' }}>{r.date}</span>
                            </div>
                            <p style={{ margin:0, fontSize:14 }}>{r.t}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Routine / Pairs nicely */}
      <section style={{ padding: 'clamp(64px, 8vw, 112px) clamp(24px, 6vw, 96px)', background: 'var(--hm-paper-warm)' }}>
        <EyebrowHeader eyebrow="Complete the routine" title={<>Pairs <em>nicely</em> with.</>} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
          {related.map(r => <ProductCard key={r.id} p={r} onOpen={onOpen} onAdd={onAdd} />)}
        </div>
      </section>

      {/* Compare */}
      <section style={{ padding: 'clamp(64px, 8vw, 112px) clamp(24px, 6vw, 96px)' }}>
        <EyebrowHeader eyebrow="Compare at a glance" title={<>Three ways to <em>treat</em>.</>} />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 2, background:'var(--color-hairline)', border:'1px solid var(--color-hairline)' }}>
          {[p, related[0], related[1]].map((x, i) => (
            <div key={i} style={{ background:'var(--hm-paper)', padding: 32 }}>
              <div style={{ aspectRatio:1, marginBottom:20 }}><Placeholder tone={x.tone} initial={x.initial} /></div>
              <div className="eyebrow-mono" style={{ marginBottom:8 }}>{x.brand}</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:18, marginBottom:16 }}>{x.name}</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, fontFamily:'var(--font-mono)', fontSize:11.5, paddingTop:16, borderTop:'1px solid var(--color-hairline)' }}>
                <div><div style={{ color:'var(--hm-ink-muted)', fontSize:10, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:4 }}>Price</div>P {x.price.toLocaleString()}</div>
                <div><div style={{ color:'var(--hm-ink-muted)', fontSize:10, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:4 }}>Rating</div>{x.rating} / 5</div>
                <div><div style={{ color:'var(--hm-ink-muted)', fontSize:10, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:4 }}>Best for</div>{x.issue.join(', ')}</div>
                <div><div style={{ color:'var(--hm-ink-muted)', fontSize:10, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:4 }}>Category</div>{x.cat}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

/* ------------------- CART DRAWER ------------------- */
const CartDrawer = ({ items, onClose, onUpdate, onRemove, onAdd, onCheckout }) => {
  const { PRODUCTS } = window.HM.data;
  const sub = items.reduce((s,i) => s + i.price * i.qty, 0);
  const target = 2000;
  const pct = Math.min(100, (sub / target) * 100);
  const left = Math.max(0, target - sub);
  const cross = PRODUCTS.filter(p => !items.find(i => i.id === p.id)).slice(0, 2);
  return (
    <>
      <div className="cart-scrim" onClick={onClose}></div>
      <aside className="cart-drawer" role="dialog" aria-label="Shopping bag">
        <div className="ch">
          <h3>Your bag <span style={{ fontFamily:'var(--font-mono)', fontSize:13, color:'var(--hm-ink-muted)', marginLeft:8 }}>({items.length})</span></h3>
          <button onClick={onClose} style={{ background:'none', border:0, cursor:'pointer' }}><Icon name="close" size={20} /></button>
        </div>
        <div className="ship-prog">
          <p>{left === 0 ? <><strong>You've unlocked free Metro Manila shipping.</strong> Nice one.</> : <>Add <strong>P {left.toLocaleString()}</strong> for free Metro Manila shipping.</>}</p>
          <div className="bar"><div className="bar-fill" style={{ width: pct + '%' }}></div></div>
        </div>
        <div className="citems">
          {items.length === 0 ? (
            <div style={{ padding: '60px 0', textAlign: 'center' }}>
              <div className="eyebrow-mono" style={{ marginBottom:12 }}>Empty bag</div>
              <p style={{ fontFamily:'var(--font-display)', fontSize:24, maxWidth:260, margin:'0 auto 24px', lineHeight:1.2 }}><em>Your mane</em> is still to be prescribed.</p>
              <button className="btn" onClick={onClose}>Continue browsing</button>
            </div>
          ) : items.map(i => (
            <div key={i.id} className="citem">
              <div className="img"><Placeholder tone={i.tone} initial={i.initial} /></div>
              <div className="meta">
                <div>
                  <div className="brand">{i.brand}</div>
                  <div className="n">{i.name}</div>
                </div>
                <div className="qty">
                  <button onClick={() => onUpdate(i.id, Math.max(1, i.qty-1))}>−</button>
                  <div className="n2">{i.qty}</div>
                  <button onClick={() => onUpdate(i.id, i.qty+1)}>+</button>
                </div>
              </div>
              <div>
                <div className="price">P {(i.price * i.qty).toLocaleString()}</div>
                <button className="rm" onClick={() => onRemove(i.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && cross.length > 0 && (
          <div className="cross-sell">
            <h5>You might also like · Limespot</h5>
            {cross.map(c => (
              <div key={c.id} className="mini">
                <div className="img"><Placeholder tone={c.tone} initial={c.initial} /></div>
                <div><div className="n">{c.name}</div><div className="p">P {c.price.toLocaleString()}</div></div>
                <button className="add" onClick={() => onAdd(c)}>+ Add</button>
              </div>
            ))}
          </div>
        )}
        {items.length > 0 && (
          <div className="cfoot">
            <div className="row"><span>Subtotal</span><span>P {sub.toLocaleString()}</span></div>
            <div className="row"><span>TOUSLED points earned</span><span style={{ color:'var(--hm-terracotta)' }}>+{Math.floor(sub/10)} pts</span></div>
            <div className="row total"><span>Total</span><span>P {sub.toLocaleString()}</span></div>
            <button className="btn solid" onClick={onCheckout} style={{ width:'100%', marginTop:8 }}>Checkout · Shopify secure <Icon name="arrowR" size={14}/></button>
            <div style={{ textAlign:'center', fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--hm-ink-muted)', marginTop:12 }}>✓ Shop Pay · GCash · Visa · Mastercard</div>
          </div>
        )}
      </aside>
    </>
  );
};

/* ------------------- JOURNAL ------------------- */
const Journal = ({ onNav }) => {
  const { JOURNAL } = window.HM.data;
  const feature = JOURNAL[0];
  const rest = JOURNAL.slice(1);
  return (
    <div className="page">
      <section style={{ padding: 'clamp(72px, 9vw, 128px) clamp(24px, 6vw, 96px) 48px', background:'var(--hm-paper)' }}>
        <div className="eyebrow-mono" style={{ marginBottom: 24 }}>The Journal · Volume III · 2026</div>
        <h1 className="display" style={{ fontSize:'clamp(56px, 8vw, 144px)', maxWidth: 1100 }}>Stories from the <em>studio</em> floor.</h1>
      </section>
      <section style={{ padding:'32px clamp(24px, 6vw, 96px) 80px' }}>
        <article style={{ display:'grid', gridTemplateColumns:'1.3fr 1fr', gap: 48, marginBottom: 96, borderBottom:'1px solid var(--color-hairline)', paddingBottom: 72 }}>
          <div style={{ aspectRatio:'4/3' }}><Placeholder tone={feature.tone} initial="R"/></div>
          <div style={{ display:'flex', flexDirection:'column', justifyContent:'center' }}>
            <div className="eyebrow-mono" style={{ marginBottom: 14 }}>Featured · {feature.cat} · {feature.read} read</div>
            <h2 className="display" style={{ fontSize:'clamp(32px, 4vw, 56px)', marginBottom: 20 }}>{feature.title}</h2>
            <p style={{ color:'var(--hm-ink-soft)', fontSize: 16, lineHeight: 1.65, marginBottom: 24 }}>{feature.excerpt}</p>
            <div style={{ display:'flex', gap: 14, alignItems:'center', marginBottom: 28 }}>
              <div style={{ width:40, height:40, borderRadius:999, background:'var(--hm-honey)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-display)', fontStyle:'italic' }}>R</div>
              <div className="eyebrow-mono">{feature.author} · {feature.date}</div>
            </div>
            <button className="link-cap" style={{ alignSelf:'flex-start' }}>Read the piece <Icon name="arrowR" size={14} /></button>
          </div>
        </article>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 40 }}>
          {rest.map(j => (
            <article key={j.id} style={{ cursor:'pointer' }}>
              <div style={{ aspectRatio:'4/5', marginBottom: 20 }}><Placeholder tone={j.tone} initial="J"/></div>
              <div className="eyebrow-mono" style={{ marginBottom: 10 }}>{j.cat} · {j.read} read</div>
              <h3 className="display" style={{ fontSize: 24, marginBottom: 12, lineHeight: 1.2 }}>{j.title}</h3>
              <p style={{ color:'var(--hm-ink-soft)', fontSize: 14, marginBottom: 12 }}>{j.excerpt}</p>
              <div className="eyebrow-mono">{j.author} · {j.date}</div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

Object.assign(window, { Category, PDP, CartDrawer, Journal });
