/* ------------------- CHECKOUT SCREENS ------------------- */
/* Three architecture modes — all render from same cart state but show
   distinct levels of brand ownership at the final step. */

const Checkout = ({ items, mode, onNav }) => {
  const { PRODUCTS } = window.HM.data;
  const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
  const ship = sub >= 2000 ? 0 : 150;
  const points = Math.floor(sub / 10);
  const total = sub + ship;

  if (items.length === 0) {
    return (
      <div style={{ minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', padding: 80, background:'var(--hm-paper)' }}>
        <div style={{ textAlign:'center', maxWidth: 420 }}>
          <div className="eyebrow-mono" style={{ marginBottom: 14 }}>Empty bag</div>
          <h2 className="display" style={{ fontSize: 40, marginBottom: 18 }}>Nothing to check out, <em>yet</em>.</h2>
          <button className="btn solid" onClick={() => onNav('home')}>Back to the studio</button>
        </div>
      </div>
    );
  }

  if (mode === 'headless') return <CheckoutHeadless items={items} sub={sub} ship={ship} points={points} total={total} onNav={onNav} />;
  if (mode === 'hybrid') return <CheckoutHybrid items={items} sub={sub} ship={ship} points={points} total={total} onNav={onNav} />;
  return <CheckoutShopify20 items={items} sub={sub} ship={ship} points={points} total={total} onNav={onNav} />;
};

/* ======================================================================
   A. HEADLESS — Hydrogen on Oxygen, fully branded checkout on own domain
   ====================================================================== */
const CheckoutHeadless = ({ items, sub, ship, points, total, onNav }) => {
  return (
    <div style={{ background:'var(--hm-paper)', minHeight:'100vh' }}>
      {/* Minimal brand header */}
      <div style={{ borderBottom:'1px solid var(--color-hairline)', padding:'22px clamp(24px, 5vw, 64px)', display:'flex', alignItems:'center', justifyContent:'space-between', background:'var(--hm-paper)', position:'sticky', top:0, zIndex:20 }}>
        <button onClick={() => onNav('home')} style={{ background:'none', border:0, cursor:'pointer', display:'flex', alignItems:'center', gap: 10 }}>
          <span style={{ fontFamily:'var(--font-display)', fontSize: 24, letterSpacing:'-0.02em' }}>HairMNL</span>
        </button>
        <div className="eyebrow-mono" style={{ color:'var(--hm-ink-muted)' }}>checkout.hairmnl.com · <span style={{ color:'var(--hm-terracotta)' }}>● secure</span></div>
        <button onClick={() => onNav('home')} className="link-cap">← Back to bag</button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.35fr 1fr', maxWidth: 1440, margin:'0 auto' }}>
        {/* LEFT — the form */}
        <div style={{ padding:'56px clamp(24px, 5vw, 72px) 80px' }}>
          <div className="eyebrow-mono" style={{ marginBottom: 14 }}>One studio. One cart. One checkout.</div>
          <h1 className="display" style={{ fontSize:'clamp(40px, 5vw, 64px)', lineHeight: 1, marginBottom: 40 }}>Let's get this to <em>you</em>.</h1>

          {/* Steps rail */}
          <div style={{ display:'flex', gap: 8, marginBottom: 40, fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.14em', textTransform:'uppercase' }}>
            <span style={{ color:'var(--hm-ink)', fontWeight:600 }}>01 Contact</span>
            <span style={{ color:'var(--hm-ink-muted)' }}>·</span>
            <span style={{ color:'var(--hm-ink)', fontWeight:600 }}>02 Delivery</span>
            <span style={{ color:'var(--hm-ink-muted)' }}>·</span>
            <span style={{ color:'var(--hm-ink-muted)' }}>03 Payment</span>
          </div>

          {/* Express */}
          <div style={{ background:'var(--hm-blush)', padding: 20, marginBottom: 32, display:'flex', gap: 10, flexWrap:'wrap' }}>
            <CheckoutButton label="▸ Shop Pay" dark />
            <CheckoutButton label="G Pay" />
            <CheckoutButton label="PayMaya" />
            <CheckoutButton label="GCash" />
          </div>
          <div style={{ display:'flex', alignItems:'center', gap: 16, marginBottom: 32 }}>
            <div style={{ flex:1, height:1, background:'var(--color-hairline)' }}></div>
            <div className="eyebrow-mono" style={{ color:'var(--hm-ink-muted)' }}>or fill in details</div>
            <div style={{ flex:1, height:1, background:'var(--color-hairline)' }}></div>
          </div>

          {/* Contact */}
          <Section title="Contact" num="01">
            <Field label="Email" placeholder="maria@mail.com" value="maria@mail.com" />
            <label style={{ display:'flex', gap: 10, alignItems:'center', marginTop: 12, fontSize: 13, color:'var(--hm-ink-soft)' }}>
              <input type="checkbox" defaultChecked style={{ accentColor:'var(--hm-ink)' }} /> Email me with news, stories and restocks.
            </label>
          </Section>

          {/* Delivery */}
          <Section title="Delivery" num="02">
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12, marginBottom: 12 }}>
              <Field label="First name" value="Maria" />
              <Field label="Last name" value="Santos" />
            </div>
            <Field label="Address" value="Unit 12B, One Rockwell, Plaza Drive" />
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 12, marginTop: 12 }}>
              <Field label="City" value="Makati" />
              <Field label="Region" value="Metro Manila" />
              <Field label="Postal" value="1210" />
            </div>

            {/* Pickup option — branded editorial */}
            <div style={{ marginTop: 20, border:'1px dashed var(--hm-ink)', padding:'18px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', gap: 16 }}>
              <div>
                <div className="eyebrow-mono" style={{ marginBottom: 6, color:'var(--hm-terracotta)' }}>NEW · Studio pickup</div>
                <div style={{ fontFamily:'var(--font-display)', fontSize: 18, lineHeight: 1.3 }}>Collect from our Rockwell studio, ready in 2 hours.</div>
              </div>
              <button className="link-cap">Switch to pickup →</button>
            </div>
          </Section>

          {/* Shipping method */}
          <Section title="Shipping method" num="—">
            <ShipOption name="Metro Manila · standard" time="1–2 days" price={ship === 0 ? 'Free' : 'P 150'} sel />
            <ShipOption name="Metro Manila · express" time="Same day if before 11am" price="P 299" />
            <ShipOption name="Nationwide · LBC" time="3–5 days" price="P 220" />
          </Section>

          {/* TOUSLED redemption — branded chrome */}
          <div style={{ background:'var(--hm-ink)', color:'var(--hm-paper)', padding:'28px 32px', marginBottom: 32, display:'grid', gridTemplateColumns:'auto 1fr auto', gap: 24, alignItems:'center' }}>
            <div style={{ width: 56, height: 56, borderRadius:'50%', background:'var(--hm-honey)', color:'var(--hm-ink)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-display)', fontStyle:'italic', fontSize: 28 }}>T</div>
            <div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--hm-honey)', marginBottom: 4 }}>TOUSLED · your balance</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize: 22 }}>1,240 points → <em>P 310 off</em></div>
            </div>
            <button style={{ background:'var(--hm-honey)', color:'var(--hm-ink)', border: 0, padding:'14px 22px', fontFamily:'var(--font-sans)', fontSize: 11, letterSpacing:'0.14em', textTransform:'uppercase', fontWeight: 600, cursor:'pointer' }}>Apply points</button>
          </div>

          <button className="btn solid" style={{ padding:'20px 28px', fontSize: 13 }}>Continue to payment <Icon name="arrowR" size={14} /></button>
        </div>

        {/* RIGHT — sticky summary */}
        <aside style={{ background:'var(--hm-blush)', padding:'56px clamp(24px, 4vw, 56px)', borderLeft:'1px solid var(--color-hairline)' }}>
          <div style={{ position:'sticky', top: 96 }}>
            <div className="eyebrow-mono" style={{ marginBottom: 18 }}>Your order · {items.length} {items.length === 1 ? 'item' : 'items'}</div>
            {items.map(i => (
              <div key={i.id} style={{ display:'grid', gridTemplateColumns:'72px 1fr auto', gap: 14, alignItems:'center', marginBottom: 18 }}>
                <div style={{ aspectRatio:'1', position:'relative' }}>
                  <Placeholder tone={i.tone} initial={i.initial} />
                  <div style={{ position:'absolute', top:-6, right:-6, width: 22, height: 22, borderRadius:'50%', background:'var(--hm-ink)', color:'var(--hm-paper)', fontFamily:'var(--font-mono)', fontSize: 11, display:'flex', alignItems:'center', justifyContent:'center' }}>{i.qty}</div>
                </div>
                <div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--hm-ink-muted)', marginBottom: 2 }}>{i.brand}</div>
                  <div style={{ fontSize: 13, lineHeight: 1.3 }}>{i.name}</div>
                </div>
                <div style={{ fontFamily:'var(--font-mono)', fontSize: 12 }}>P {(i.price * i.qty).toLocaleString()}</div>
              </div>
            ))}

            <div style={{ borderTop:'1px solid var(--color-hairline)', paddingTop: 20, marginTop: 12 }}>
              <SumRow label="Subtotal" val={`P ${sub.toLocaleString()}`} />
              <SumRow label="Shipping" val={ship === 0 ? 'Free · over P 2,000' : `P ${ship}`} />
              <SumRow label="TOUSLED earning" val={`+${points} pts`} accent />
              <div style={{ display:'flex', justifyContent:'space-between', paddingTop: 16, marginTop: 8, borderTop:'1px solid var(--color-hairline)', fontFamily:'var(--font-display)', fontSize: 24 }}>
                <span>Total</span>
                <span>P {total.toLocaleString()}</span>
              </div>
            </div>

            {/* Editorial upsell unique to headless */}
            <div style={{ marginTop: 32, padding: 20, border:'1px solid var(--hm-ink)', background:'var(--hm-paper)' }}>
              <div className="eyebrow-mono" style={{ marginBottom: 8, color:'var(--hm-terracotta)' }}>Paired by the editor</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize: 18, lineHeight: 1.3, marginBottom: 10 }}><em>Finish the routine</em> — silk pillowcase, P 1,890.</div>
              <button className="link-cap">Add to bag →</button>
            </div>

            <div style={{ marginTop: 24, fontFamily:'var(--font-mono)', fontSize: 10, lineHeight: 1.7, color:'var(--hm-ink-muted)' }}>
              ◆ Free returns within 14 days<br/>
              ◆ Authenticated by our studio<br/>
              ◆ Checkout by Shopify · PCI DSS
            </div>
          </div>
        </aside>
      </div>

      {/* Footnote explaining this mode */}
      <ModeNote
        title="Headless · Hydrogen on Oxygen"
        body="You own the full checkout surface. Custom domain, your typography, your copy, editorial upsells inside the flow. Shopify handles PCI, fraud and payment rails underneath. Longest build (8–12 weeks), highest brand payoff."
      />
    </div>
  );
};

/* ======================================================================
   B. HYBRID — Hydrogen storefront + Shopify Checkout Extensibility
   Shopify's chassis, HairMNL fabric via UI extensions.
   ====================================================================== */
const CheckoutHybrid = ({ items, sub, ship, points, total, onNav }) => {
  return (
    <div style={{ background:'#fafafa', minHeight:'100vh', fontFamily:'var(--font-sans)' }}>
      {/* Shopify-style header but branded */}
      <div style={{ borderBottom:'1px solid #e6e6e6', padding:'18px 48px', background:'#fff' }}>
        <div style={{ maxWidth: 1200, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize: 22 }}>HairMNL</div>
          <div style={{ display:'flex', alignItems:'center', gap: 8, fontSize: 11, color:'#666' }}>
            <span style={{ width: 8, height: 8, borderRadius:'50%', background:'#2ea44f' }}></span>
            Secure checkout by Shopify
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin:'0 auto', display:'grid', gridTemplateColumns:'1.3fr 1fr', gap: 0 }}>
        {/* LEFT */}
        <div style={{ padding:'40px 56px 80px', background:'#fff' }}>
          {/* Breadcrumbs Shopify style */}
          <div style={{ fontSize: 12, color:'#737373', marginBottom: 32 }}>
            <span style={{ color:'#0a70f5', cursor:'pointer' }}>Cart</span> <span style={{ margin:'0 6px' }}>›</span>
            <span style={{ color:'#0a70f5', cursor:'pointer' }}>Information</span> <span style={{ margin:'0 6px' }}>›</span>
            <span style={{ color:'#737373' }}>Shipping</span> <span style={{ margin:'0 6px' }}>›</span>
            <span style={{ color:'#bdbdbd' }}>Payment</span>
          </div>

          {/* HairMNL-branded UI extension block — welcome note from editor */}
          <div style={{ background:'var(--hm-blush)', border:'1px solid var(--hm-ink)', padding:'18px 22px', marginBottom: 32, display:'flex', gap: 16, alignItems:'center' }}>
            <div style={{ width: 44, height: 44, borderRadius:'50%', background:'var(--hm-honey)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-display)', fontStyle:'italic', fontSize: 22, flexShrink: 0 }}>R</div>
            <div style={{ flex: 1 }}>
              <div className="eyebrow-mono" style={{ marginBottom: 3 }}>UI EXTENSION · Editor's note</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize: 15, lineHeight: 1.4 }}><em>"We hand-packed this on Tuesday. Thanks for trusting the studio."</em> — Rhea, Editor-in-Chief</div>
            </div>
          </div>

          <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 8, color:'#1a1a1a' }}>Contact</h2>
          <ShopifyField label="Email" value="maria@mail.com" />
          <label style={{ display:'flex', gap: 8, alignItems:'center', marginTop: 14, fontSize: 13, color:'#555' }}>
            <input type="checkbox" defaultChecked /> Email me with news and offers
          </label>

          <h2 style={{ fontSize: 20, fontWeight: 500, marginTop: 40, marginBottom: 12, color:'#1a1a1a' }}>Shipping address</h2>
          <ShopifyField label="Country/Region" value="Philippines" select />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
            <ShopifyField label="First name" value="Maria" />
            <ShopifyField label="Last name" value="Santos" />
          </div>
          <ShopifyField label="Address" value="Unit 12B, One Rockwell, Plaza Drive" />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 12 }}>
            <ShopifyField label="City" value="Makati" />
            <ShopifyField label="Region" value="Metro Manila" select />
            <ShopifyField label="Postal code" value="1210" />
          </div>

          {/* HairMNL-branded UI extension — local payment rails */}
          <div style={{ marginTop: 32, border:'1.5px solid var(--hm-ink)', padding:'20px 22px', background:'#fff', position:'relative' }}>
            <div style={{ position:'absolute', top:-10, left: 14, background:'var(--hm-honey)', padding:'2px 10px', fontFamily:'var(--font-mono)', fontSize: 9, letterSpacing:'0.14em', textTransform:'uppercase' }}>UI Extension · PH rails</div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 14, marginTop: 4 }}>Preferred payment in the Philippines</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 10 }}>
              <PHPay name="GCash" sub="Most used" sel />
              <PHPay name="Maya" sub="Instant" />
              <PHPay name="GrabPay" sub="Earn points" />
            </div>
          </div>

          {/* HairMNL-branded UI extension — TOUSLED */}
          <div style={{ marginTop: 20, border:'1.5px solid var(--hm-ink)', padding:'20px 22px', background:'var(--hm-ink)', color:'var(--hm-paper)', position:'relative' }}>
            <div style={{ position:'absolute', top:-10, left: 14, background:'var(--hm-honey)', color:'var(--hm-ink)', padding:'2px 10px', fontFamily:'var(--font-mono)', fontSize: 9, letterSpacing:'0.14em', textTransform:'uppercase' }}>UI Extension · TOUSLED</div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap: 20, marginTop: 4 }}>
              <div>
                <div style={{ fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--hm-honey)', marginBottom: 4 }}>Your balance</div>
                <div style={{ fontFamily:'var(--font-display)', fontSize: 18 }}>1,240 points → <em>P 310 off</em></div>
              </div>
              <button style={{ background:'var(--hm-honey)', color:'var(--hm-ink)', border: 0, padding:'10px 16px', fontFamily:'var(--font-sans)', fontSize: 11, letterSpacing:'0.12em', textTransform:'uppercase', fontWeight: 600, cursor:'pointer' }}>Apply</button>
            </div>
          </div>

          <button style={{ marginTop: 32, background:'#1a1a1a', color:'#fff', border: 0, padding:'16px 24px', fontSize: 14, fontWeight: 500, cursor:'pointer', width:'100%' }}>Continue to shipping →</button>
        </div>

        {/* RIGHT — Shopify-style summary */}
        <aside style={{ background:'#fafafa', padding:'40px 48px', borderLeft:'1px solid #e6e6e6' }}>
          {items.map(i => (
            <div key={i.id} style={{ display:'grid', gridTemplateColumns:'64px 1fr auto', gap: 12, alignItems:'center', marginBottom: 14 }}>
              <div style={{ aspectRatio:'1', position:'relative', border:'1px solid #e6e6e6', borderRadius: 8, overflow:'hidden' }}>
                <Placeholder tone={i.tone} initial={i.initial} />
                <div style={{ position:'absolute', top:-6, right:-6, width: 20, height: 20, borderRadius:'50%', background:'#737373', color:'#fff', fontSize: 11, display:'flex', alignItems:'center', justifyContent:'center' }}>{i.qty}</div>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color:'#1a1a1a' }}>{i.name}</div>
                <div style={{ fontSize: 12, color:'#737373' }}>{i.brand}</div>
              </div>
              <div style={{ fontSize: 13, color:'#1a1a1a' }}>P {(i.price * i.qty).toLocaleString()}</div>
            </div>
          ))}

          <div style={{ display:'flex', gap: 8, marginTop: 20 }}>
            <input placeholder="Gift card or discount code" style={{ flex:1, padding:'12px 14px', border:'1px solid #bdbdbd', fontSize: 13, borderRadius: 4 }} />
            <button style={{ padding:'12px 18px', background:'#f4f4f4', border:'1px solid #bdbdbd', fontSize: 13, cursor:'pointer', borderRadius: 4 }}>Apply</button>
          </div>

          <div style={{ marginTop: 24, paddingTop: 20, borderTop:'1px solid #e6e6e6', fontSize: 14, color:'#1a1a1a' }}>
            <SumRow2 label="Subtotal" val={`P ${sub.toLocaleString()}`} />
            <SumRow2 label="Shipping" val={ship === 0 ? 'Free' : `P ${ship}`} muted={ship === 0} />
            <div style={{ display:'flex', justifyContent:'space-between', paddingTop: 14, marginTop: 10, borderTop:'1px solid #e6e6e6' }}>
              <span style={{ fontSize: 15 }}>Total</span>
              <span style={{ fontSize: 20, fontWeight: 600 }}>PHP P {total.toLocaleString()}</span>
            </div>
          </div>

          <div style={{ marginTop: 20, padding:'12px 14px', background:'var(--hm-blush)', border:'1px solid var(--hm-ink)', fontSize: 12, color:'var(--hm-ink)', display:'flex', gap: 10, alignItems:'center' }}>
            <span style={{ fontFamily:'var(--font-mono)', fontSize: 9, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--hm-terracotta)' }}>Extension</span>
            You'll earn <strong>+{points} TOUSLED points</strong> on this order.
          </div>
        </aside>
      </div>

      <ModeNote
        title="Hybrid · Hydrogen storefront + Shopify Checkout Extensibility"
        body="Storefront is custom-built in Hydrogen, but checkout stays on Shopify's hosted flow. UI extensions inject branded blocks — editor's note, PH payment rails, TOUSLED redemption. PCI is Shopify's problem. Fastest safe path (4–6 weeks) with ~80% of the brand payoff."
        tone="hybrid"
      />
    </div>
  );
};

/* ======================================================================
   C. SHOPIFY 2.0 — stock Shopify checkout, minimal theming
   ====================================================================== */
const CheckoutShopify20 = ({ items, sub, ship, points, total, onNav }) => {
  return (
    <div style={{ background:'#fff', minHeight:'100vh', fontFamily:'-apple-system, "Segoe UI", Helvetica, Arial, sans-serif', color:'#1a1a1a' }}>
      {/* Stock Shopify header */}
      <div style={{ borderBottom:'1px solid #e6e6e6', padding:'20px 48px' }}>
        <div style={{ maxWidth: 1200, margin:'0 auto', fontSize: 24, fontWeight: 500 }}>HairMNL</div>
      </div>

      <div style={{ maxWidth: 1200, margin:'0 auto', display:'grid', gridTemplateColumns:'1.3fr 1fr' }}>
        <div style={{ padding:'40px 56px 80px' }}>
          <div style={{ fontSize: 12, color:'#737373', marginBottom: 28 }}>
            <span style={{ color:'#0a70f5' }}>Cart</span> › <span style={{ color:'#0a70f5' }}>Information</span> › <span style={{ color:'#737373' }}>Shipping</span> › <span style={{ color:'#bdbdbd' }}>Payment</span>
          </div>

          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 14 }}>
            <h2 style={{ fontSize: 18, fontWeight: 500 }}>Contact</h2>
            <div style={{ fontSize: 13, color:'#737373' }}>Have an account? <a style={{ color:'#0a70f5' }}>Log in</a></div>
          </div>
          <ShopifyField label="Email" value="maria@mail.com" />
          <label style={{ display:'flex', gap: 8, alignItems:'center', marginTop: 14, fontSize: 13, color:'#555' }}>
            <input type="checkbox" defaultChecked /> Email me with news and offers
          </label>

          <h2 style={{ fontSize: 18, fontWeight: 500, marginTop: 36, marginBottom: 12 }}>Shipping address</h2>
          <ShopifyField label="Country/Region" value="Philippines" select />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
            <ShopifyField label="First name" value="Maria" />
            <ShopifyField label="Last name" value="Santos" />
          </div>
          <ShopifyField label="Address" value="Unit 12B, One Rockwell, Plaza Drive" />
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 12 }}>
            <ShopifyField label="City" value="Makati" />
            <ShopifyField label="Region" value="Metro Manila" select />
            <ShopifyField label="Postal code" value="1210" />
          </div>
          <ShopifyField label="Phone" value="+63 917 123 4567" />

          <button style={{ marginTop: 28, background:'#1a1a1a', color:'#fff', border: 0, padding:'16px 24px', fontSize: 14, fontWeight: 500, cursor:'pointer', width:'100%', borderRadius: 4 }}>Continue to shipping</button>
          <div style={{ marginTop: 12, fontSize: 13 }}><a style={{ color:'#0a70f5' }}>← Return to cart</a></div>
        </div>

        <aside style={{ background:'#fafafa', padding:'40px 48px', borderLeft:'1px solid #e6e6e6' }}>
          {items.map(i => (
            <div key={i.id} style={{ display:'grid', gridTemplateColumns:'64px 1fr auto', gap: 12, alignItems:'center', marginBottom: 14 }}>
              <div style={{ aspectRatio:'1', position:'relative', border:'1px solid #e6e6e6', borderRadius: 8, overflow:'hidden' }}>
                <Placeholder tone={i.tone} initial={i.initial} />
                <div style={{ position:'absolute', top:-6, right:-6, width: 20, height: 20, borderRadius:'50%', background:'#737373', color:'#fff', fontSize: 11, display:'flex', alignItems:'center', justifyContent:'center' }}>{i.qty}</div>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{i.name}</div>
                <div style={{ fontSize: 12, color:'#737373' }}>{i.brand}</div>
              </div>
              <div style={{ fontSize: 13 }}>P {(i.price * i.qty).toLocaleString()}</div>
            </div>
          ))}
          <div style={{ display:'flex', gap: 8, marginTop: 20 }}>
            <input placeholder="Gift card or discount code" style={{ flex:1, padding:'12px 14px', border:'1px solid #bdbdbd', fontSize: 13, borderRadius: 4 }} />
            <button style={{ padding:'12px 18px', background:'#f4f4f4', border:'1px solid #bdbdbd', fontSize: 13, cursor:'pointer', borderRadius: 4 }}>Apply</button>
          </div>
          <div style={{ marginTop: 24, paddingTop: 20, borderTop:'1px solid #e6e6e6', fontSize: 14 }}>
            <SumRow2 label="Subtotal" val={`P ${sub.toLocaleString()}`} />
            <SumRow2 label="Shipping" val={ship === 0 ? 'Free' : `P ${ship}`} muted={ship === 0} />
            <div style={{ display:'flex', justifyContent:'space-between', paddingTop: 14, marginTop: 10, borderTop:'1px solid #e6e6e6' }}>
              <span style={{ fontSize: 15 }}>Total</span>
              <span style={{ fontSize: 20, fontWeight: 600 }}>PHP P {total.toLocaleString()}</span>
            </div>
          </div>
        </aside>
      </div>

      <ModeNote
        title="Shopify 2.0 · stock hosted checkout"
        body="Storefront is a Dawn-based Online Store 2.0 theme. Checkout is stock Shopify with the theme's logo, color and a content block. Shortest build (2–3 weeks), smallest brand payoff — the final step looks like any other Shopify store. Good as phase-0, not a destination."
        tone="shopify20"
      />
    </div>
  );
};

/* ------------------- SHARED CHECKOUT BITS ------------------- */

const Section = ({ title, num, children }) => (
  <div style={{ marginBottom: 36 }}>
    <div style={{ display:'flex', alignItems:'baseline', gap: 12, marginBottom: 18, borderBottom:'1px solid var(--color-hairline)', paddingBottom: 10 }}>
      <span style={{ fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--hm-ink-muted)' }}>{num}</span>
      <h2 className="display" style={{ fontSize: 24 }}>{title}</h2>
    </div>
    {children}
  </div>
);

const Field = ({ label, value, placeholder }) => (
  <div style={{ marginBottom: 10 }}>
    <label style={{ display:'block', fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--hm-ink-muted)', marginBottom: 6 }}>{label}</label>
    <input defaultValue={value} placeholder={placeholder} style={{ width:'100%', padding:'14px 16px', border:'1px solid var(--hm-ink)', background:'var(--hm-paper)', fontFamily:'var(--font-sans)', fontSize: 14, color:'var(--hm-ink)' }} />
  </div>
);

const ShopifyField = ({ label, value, select }) => (
  <div style={{ marginBottom: 12 }}>
    <label style={{ display:'block', fontSize: 12, color:'#737373', marginBottom: 6 }}>{label}</label>
    <div style={{ position:'relative' }}>
      <input defaultValue={value} style={{ width:'100%', padding:'12px 14px', border:'1px solid #bdbdbd', fontSize: 14, borderRadius: 4, color:'#1a1a1a', fontFamily:'inherit' }} />
      {select && <span style={{ position:'absolute', right: 14, top:'50%', transform:'translateY(-50%)', fontSize: 10, color:'#737373' }}>▾</span>}
    </div>
  </div>
);

const CheckoutButton = ({ label, dark }) => (
  <button style={{ flex:'1 1 120px', padding:'12px 16px', background: dark ? 'var(--hm-ink)' : 'var(--hm-paper)', color: dark ? 'var(--hm-paper)' : 'var(--hm-ink)', border:'1px solid var(--hm-ink)', fontFamily:'var(--font-sans)', fontSize: 12, fontWeight: 500, cursor:'pointer' }}>{label}</button>
);

const ShipOption = ({ name, time, price, sel }) => (
  <div style={{ padding:'14px 18px', border: sel ? '1.5px solid var(--hm-ink)' : '1px solid var(--color-hairline)', marginBottom: 10, display:'flex', justifyContent:'space-between', alignItems:'center', background: sel ? 'var(--hm-paper)' : 'transparent', cursor:'pointer' }}>
    <div style={{ display:'flex', gap: 14, alignItems:'center' }}>
      <div style={{ width: 14, height: 14, borderRadius:'50%', border:'1.5px solid var(--hm-ink)', position:'relative' }}>{sel && <div style={{ position:'absolute', inset: 2, borderRadius:'50%', background:'var(--hm-ink)' }}></div>}</div>
      <div>
        <div style={{ fontSize: 14 }}>{name}</div>
        <div style={{ fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--hm-ink-muted)', marginTop: 3 }}>{time}</div>
      </div>
    </div>
    <div style={{ fontFamily:'var(--font-mono)', fontSize: 13 }}>{price}</div>
  </div>
);

const PHPay = ({ name, sub, sel }) => (
  <div style={{ padding:'14px 10px', border: sel ? '1.5px solid var(--hm-ink)' : '1px solid #bdbdbd', textAlign:'center', background: sel ? 'var(--hm-blush)' : '#fff', cursor:'pointer', borderRadius: 4 }}>
    <div style={{ fontFamily:'var(--font-sans)', fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{name}</div>
    <div style={{ fontFamily:'var(--font-mono)', fontSize: 9, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--hm-ink-muted)' }}>{sub}</div>
  </div>
);

const SumRow = ({ label, val, accent }) => (
  <div style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', fontFamily:'var(--font-mono)', fontSize: 12, color: accent ? 'var(--hm-terracotta)' : 'var(--hm-ink-soft)' }}>
    <span style={{ textTransform:'uppercase', letterSpacing:'0.12em' }}>{label}</span>
    <span>{val}</span>
  </div>
);

const SumRow2 = ({ label, val, muted }) => (
  <div style={{ display:'flex', justifyContent:'space-between', padding:'4px 0', fontSize: 13, color: muted ? '#2ea44f' : '#1a1a1a' }}>
    <span style={{ color:'#555' }}>{label}</span>
    <span>{val}</span>
  </div>
);

const ModeNote = ({ title, body, tone }) => (
  <div style={{ background:'var(--hm-ink)', color:'var(--hm-paper)', padding:'40px clamp(24px, 6vw, 96px)', marginTop: 0 }}>
    <div style={{ maxWidth: 1200, margin:'0 auto', display:'grid', gridTemplateColumns:'auto 1fr', gap: 32, alignItems:'center' }}>
      <div style={{ fontFamily:'var(--font-mono)', fontSize: 10, letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--hm-honey)', writingMode:'vertical-rl', transform:'rotate(180deg)' }}>Arch. note</div>
      <div>
        <div className="eyebrow-mono" style={{ color:'var(--hm-honey)', marginBottom: 10 }}>{title}</div>
        <p style={{ fontFamily:'var(--font-display)', fontSize: 22, lineHeight: 1.4, maxWidth: 820 }}>{body}</p>
      </div>
    </div>
  </div>
);

Object.assign(window, { Checkout });
