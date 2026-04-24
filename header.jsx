/* Header — 4 nav modes via Tweaks:
 *   editorial  : status quo — mega-menu on hover (Shop + category links)
 *   concern    : concern-led top bar (Frizz, Damage, Scalp…) + simplified mega
 *   commandbar : command-bar / search-as-nav, pill shortcuts. Recommended.
 *   diagnose   : Diagnose • Shop • Journal; Shop opens full-screen takeover
 */
const { useState, useEffect, useRef } = React;

const AnnouncementBar = () => (
  <div className="ann-bar" role="region" aria-label="Announcements">
    <div className="rotor">
      <span>Free shipping within Metro Manila for orders P 2,000+</span>
      <span className="dot"></span>
      <span>TOUSLED members earn 2× points this week</span>
      <span className="dot"></span>
      <span>Book a studio consult — Brixton St., Pasig</span>
      <span className="dot"></span>
      <span>New: K18 Molecular Repair refill sizes</span>
      <span className="dot"></span>
      <span>Free shipping within Metro Manila for orders P 2,000+</span>
      <span className="dot"></span>
      <span>TOUSLED members earn 2× points this week</span>
      <span className="dot"></span>
      <span>Book a studio consult — Brixton St., Pasig</span>
      <span className="dot"></span>
      <span>New: K18 Molecular Repair refill sizes</span>
    </div>
  </div>
);

/* ---------- Editorial mega (original status-quo panel) ---------- */
const MegaEditorial = ({ onNav, onClose }) => {
  const { ISSUES, HAIR_TYPES, BRANDS_FEATURED } = window.HM.data;
  return (
    <div className="mega--editorial">
      <div className="mega-grid">
        <div className="mega-col">
          <h5>By Hair Issue</h5>
          <ul>
            {ISSUES.slice(0,7).map(i => (
              <li key={i.id}>
                <a onClick={() => { onNav('category', { issue: i }); onClose(); }}>{i.label}<span className="count">{i.count}</span></a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mega-col">
          <h5>By Hair Type</h5>
          <ul>
            {HAIR_TYPES.map(t => (
              <li key={t.id}><a onClick={() => { onNav('category', { type: t }); onClose(); }}>{t.label}</a></li>
            ))}
          </ul>
          <h5 style={{ marginTop: 32 }}>By Category</h5>
          <ul>
            <li><a>Shampoo</a></li>
            <li><a>Conditioner</a></li>
            <li><a>Treatments &amp; Masks</a></li>
            <li><a>Styling</a></li>
            <li><a>Tools</a></li>
          </ul>
        </div>
        <div className="mega-col">
          <h5>By Brand</h5>
          <ul>
            {BRANDS_FEATURED.map(b => (
              <li key={b.id}><a>{b.label}</a></li>
            ))}
          </ul>
        </div>
        <div className="mega-feature">
          <div className="pic ph sand">
            <div className="initial">D</div>
            <div className="grain"></div>
          </div>
          <div className="eyebrow">Featured · April</div>
          <h4><em>Humidity</em>, handled.</h4>
          <p>Six new arrivals from Davines and Kérastase built for Manila's rainy-season reality.</p>
          <button className="link-cap" onClick={() => { onNav('category', { issue: window.HM.data.ISSUES[2] }); onClose(); }}>Shop the edit <Icon name="arrowR" size={14} /></button>
        </div>
      </div>
    </div>
  );
};

/* ---------- Concern-first: simplified mega under each concern pill ---------- */
const MegaConcern = ({ issue, onNav, onClose }) => {
  const { PRODUCTS, BRANDS_FEATURED } = window.HM.data;
  const picks = PRODUCTS.slice(0, 3);
  return (
    <div className="mega--concern">
      <div className="mc-grid">
        <div>
          <h5>Start the routine</h5>
          <ul>
            <li><a onClick={() => { onNav('category', { issue }); onClose(); }}>Shop all for {issue.label.toLowerCase()}<span className="count">{issue.count}</span></a></li>
            <li><a onClick={() => { onNav('quiz'); onClose(); }}>Take the 2-min consult</a></li>
            <li><a onClick={() => { onNav('journal'); onClose(); }}>Read: editor's notes</a></li>
          </ul>
          <h5 style={{ marginTop: 28 }}>By step</h5>
          <ul className="mc-chips">
            <li><a>Shampoo</a></li><li><a>Conditioner</a></li>
            <li><a>Treatment</a></li><li><a>Leave-in</a></li>
            <li><a>Styling</a></li>
          </ul>
        </div>
        <div>
          <h5>Studio picks for {issue.label.toLowerCase()}</h5>
          <div className="mc-picks">
            {picks.map(p => (
              <div key={p.id} className="mc-pick" onClick={() => { onNav('product', { product: p }); onClose(); }}>
                <div className="mc-pick-ph"><Placeholder tone={p.tone} initial={p.initial} /></div>
                <div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'.14em', textTransform:'uppercase', color:'var(--hm-ink-muted)' }}>{p.brand}</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:16, lineHeight:1.2, marginTop:4 }}>{p.name}</div>
                  <div style={{ fontFamily:'var(--font-mono)', fontSize:11, marginTop:6 }}>P {p.price.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h5>Trusted brands</h5>
          <ul className="mc-brands">
            {BRANDS_FEATURED.slice(0,6).map(b => <li key={b.id}><a>{b.label}</a></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ---------- Diagnose-first: full-screen takeover for Shop ---------- */
const ShopTakeover = ({ onNav, onClose }) => {
  const { ISSUES, BRANDS_FEATURED, PRODUCTS } = window.HM.data;
  const featured = PRODUCTS[2];
  return (
    <div className="shop-takeover">
      <div className="sto-top">
        <div className="eyebrow-mono">Shop</div>
        <button className="sto-close" onClick={onClose} aria-label="Close"><Icon name="close" size={24} /></button>
      </div>
      <div className="sto-body">
        <div className="sto-col sto-col--concerns">
          <h4 className="sto-h">By Concern</h4>
          <ul>
            {ISSUES.map(i => (
              <li key={i.id}>
                <a onClick={() => { onNav('category', { issue: i }); onClose(); }}>
                  <span>{i.label}</span>
                  <span className="sto-cnt">{i.count}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="sto-col">
          <h4 className="sto-h">Routines</h4>
          <ul>
            <li><a onClick={() => { onNav('quiz'); onClose(); }}>Take the consult</a></li>
            <li><a>The 3-Step Reset</a></li>
            <li><a>Humidity-Proof Routine</a></li>
            <li><a>Bleach Recovery Protocol</a></li>
            <li><a>Curl Definition Stack</a></li>
            <li><a>Scalp Resurfacing Weekly</a></li>
          </ul>
          <h4 className="sto-h" style={{ marginTop: 40 }}>By Step</h4>
          <ul>
            <li><a>Shampoo</a></li>
            <li><a>Conditioner</a></li>
            <li><a>Treatments &amp; Masks</a></li>
            <li><a>Styling</a></li>
            <li><a>Tools &amp; Accessories</a></li>
          </ul>
        </div>
        <div className="sto-col">
          <h4 className="sto-h">Brands</h4>
          <ul className="sto-brands">
            {BRANDS_FEATURED.map(b => <li key={b.id}><a>{b.label}</a></li>)}
          </ul>
          <a className="sto-allbrands">All brands (24) →</a>
        </div>
        <div className="sto-feature">
          <div className="sto-feature-ph ph blush">
            <div className="initial">K</div>
            <div className="grain"></div>
          </div>
          <div className="eyebrow-mono">Featured · April drop</div>
          <h3 className="display"><em>Humidity</em>, handled.</h3>
          <p>Six new arrivals from Davines and Kérastase engineered for rainy-season Manila.</p>
          <button className="link-cap" onClick={() => { onNav('product', { product: featured }); onClose(); }}>Shop the edit <Icon name="arrowR" size={14} /></button>
        </div>
      </div>
    </div>
  );
};

/* ---------- Command-bar header ---------- */
const CommandBarHeader = ({ onNav, onOpenCart, cartCount }) => {
  const { PRODUCTS, ISSUES } = window.HM.data;
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const inputRef = useRef(null);
  const shortcuts = [
    { label: 'Frizz in humidity', issue: ISSUES[2] },
    { label: 'Bleach recovery', issue: ISSUES[1] },
    { label: 'Scalp reset', issue: ISSUES[5] },
    { label: 'Curl definition', issue: ISSUES[4] },
    { label: 'Thinning & density', issue: ISSUES[6] },
    { label: 'Color-safe', issue: ISSUES[3] },
  ];
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); inputRef.current?.focus(); }
      if (e.key === 'Escape') { setFocus(false); inputRef.current?.blur(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const results = q.length > 1 ? PRODUCTS.filter(p => (p.brand + p.name + p.line).toLowerCase().includes(q.toLowerCase())).slice(0, 4) : [];
  return (
    <>
      <AnnouncementBar />
      <header className="topnav topnav--cmd">
        <div className="cmd-row">
          <a className="logo" onClick={() => onNav('home')} style={{ cursor: 'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <div className={`cmd-bar ${focus ? 'focused' : ''}`}>
            <Icon name="search" size={18} />
            <input
              ref={inputRef}
              value={q}
              onChange={e => setQ(e.target.value)}
              onFocus={() => setFocus(true)}
              onBlur={() => setTimeout(() => setFocus(false), 150)}
              placeholder="What's your hair doing today?  Try “frizz”, “K18”, “oily roots”…"
            />
            <kbd className="cmd-kbd">/</kbd>
          </div>
          <div className="util">
            <button onClick={() => onNav('quiz')} className="cmd-diag" aria-label="Diagnose"><Icon name="sparkle" /><span>Diagnose</span></button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button aria-label="Wishlist"><Icon name="heart" /></button>
            <button onClick={onOpenCart} aria-label={`Bag — ${cartCount} items`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        <div className="cmd-pills">
          {shortcuts.map(s => (
            <button key={s.label} onClick={() => onNav('category', { issue: s.issue })}>{s.label}</button>
          ))}
          <span className="cmd-pill-div"></span>
          <button onClick={() => onNav('journal')} className="cmd-pill-ghost">Journal</button>
          <button className="cmd-pill-ghost">Brands A–Z</button>
          <button className="cmd-pill-ghost">TOUSLED</button>
        </div>
        {focus && (
          <>
            <div className="mega-scrim" onClick={() => setFocus(false)}></div>
            <div className="cmd-drop">
              <div className="cmd-drop-grid">
                <div>
                  <div className="eyebrow-mono">Jump to</div>
                  <ul className="cmd-jump">
                    <li><a onClick={() => { onNav('quiz'); setFocus(false); }}><kbd>D</kbd> Diagnose my hair</a></li>
                    <li><a onClick={() => { onNav('journal'); setFocus(false); }}><kbd>J</kbd> Read the Journal</a></li>
                    <li><a><kbd>R</kbd> My rewards (TOUSLED)</a></li>
                    <li><a><kbd>S</kbd> Book a studio consult</a></li>
                  </ul>
                  <div className="eyebrow-mono" style={{ marginTop: 22 }}>Concerns</div>
                  <ul className="cmd-jump">
                    {ISSUES.slice(0,6).map(i => (
                      <li key={i.id}><a onClick={() => { onNav('category', { issue: i }); setFocus(false); }}>{i.label}<span>{i.count}</span></a></li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="eyebrow-mono">{q.length > 1 ? `Matches for "${q}"` : 'Most searched'}</div>
                  <div className="cmd-results">
                    {(results.length ? results : PRODUCTS.slice(0, 4)).map(p => (
                      <div key={p.id} className="cmd-res" onClick={() => { onNav('product', { product: p }); setFocus(false); }}>
                        <div className="cmd-res-ph"><Placeholder tone={p.tone} initial={p.initial} /></div>
                        <div>
                          <div style={{ fontFamily:'var(--font-mono)', fontSize:10, letterSpacing:'.14em', textTransform:'uppercase', color:'var(--hm-ink-muted)' }}>{p.brand}</div>
                          <div style={{ fontFamily:'var(--font-display)', fontSize:15, lineHeight:1.2, marginTop:3 }}>{p.name}</div>
                          <div style={{ fontFamily:'var(--font-mono)', fontSize:11, marginTop:4 }}>P {p.price.toLocaleString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  );
};

/* ---------- Concern-first header ---------- */
const ConcernHeader = ({ onNav, onOpenCart, cartCount }) => {
  const { ISSUES } = window.HM.data;
  const concerns = ISSUES.slice(0, 6);
  const [openIdx, setOpenIdx] = useState(null);
  const [search, setSearch] = useState(false);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpenIdx(null); setSearch(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <>
      <AnnouncementBar />
      <header className="topnav topnav--concern">
        <div className="topnav-row">
          <a className="logo" onClick={() => onNav('home')} style={{ cursor: 'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <nav className="concern-links" aria-label="Primary">
            {concerns.map((c, i) => (
              <button
                key={c.id}
                aria-expanded={openIdx === i}
                onMouseEnter={() => setOpenIdx(i)}
                onClick={() => onNav('category', { issue: c })}
              >
                {c.label}
              </button>
            ))}
          </nav>
          <div className="util">
            <button onClick={() => onNav('quiz')} className="cmd-diag" aria-label="Diagnose"><Icon name="sparkle" /><span>Diagnose</span></button>
            <button onClick={() => setSearch(true)} aria-label="Search"><Icon name="search" /></button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button onClick={onOpenCart} aria-label={`Bag — ${cartCount} items`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        <div className="concern-sub">
          <a onClick={() => onNav('journal')}>Journal</a>
          <span className="cs-dot">·</span>
          <a>Brands A–Z</a>
          <span className="cs-dot">·</span>
          <a>Backbar (Pro)</a>
          <span className="cs-dot">·</span>
          <a>Studio</a>
          <span className="cs-dot">·</span>
          <a>TOUSLED Rewards</a>
        </div>
        {openIdx !== null && (
          <>
            <div className="mega-scrim" onClick={() => setOpenIdx(null)}></div>
            <div className="mega-panel" onMouseLeave={() => setOpenIdx(null)}>
              <MegaConcern issue={concerns[openIdx]} onNav={onNav} onClose={() => setOpenIdx(null)} />
            </div>
          </>
        )}
      </header>
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

/* ---------- Diagnose-first header ---------- */
const DiagnoseHeader = ({ onNav, onOpenCart, cartCount }) => {
  const [shopOpen, setShopOpen] = useState(false);
  const [search, setSearch] = useState(false);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setShopOpen(false); setSearch(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <>
      <AnnouncementBar />
      <header className="topnav topnav--diag">
        <div className="topnav-row">
          <a className="logo" onClick={() => onNav('home')} style={{ cursor: 'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <nav className="links diag-links" aria-label="Primary">
            <button className="diag-cta" onClick={() => onNav('quiz')}>
              <span className="diag-dot"></span>
              Diagnose
            </button>
            <button onClick={() => setShopOpen(true)} aria-expanded={shopOpen}>Shop <Icon name="chevD" size={10} /></button>
            <a onClick={() => onNav('journal')}>Journal</a>
          </nav>
          <div className="util">
            <button onClick={() => setSearch(true)} aria-label="Search"><Icon name="search" /></button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button aria-label="Wishlist"><Icon name="heart" /></button>
            <button onClick={onOpenCart} aria-label={`Bag — ${cartCount} items`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>
      {shopOpen && <ShopTakeover onNav={onNav} onClose={() => setShopOpen(false)} />}
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

/* ========== NEW NAV VARIANTS (5–10) ========== */

/* 5 — Minimal. Logo · Diagnose · Search · Bag. Nav lives inside search. */
const MinimalHeader = ({ onNav, onOpenCart, cartCount }) => {
  const [search, setSearch] = useState(false);
  return (
    <>
      <AnnouncementBar />
      <header className="topnav topnav--minimal">
        <div className="min-row">
          <a className="logo" onClick={() => onNav('home')} style={{ cursor:'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <div className="min-util">
            <button onClick={() => onNav('quiz')} className="cmd-diag"><Icon name="sparkle" /><span>Diagnose</span></button>
            <button onClick={() => setSearch(true)} className="min-search" aria-label="Search">
              <Icon name="search" size={16} /> <span>Search or browse</span>
            </button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button onClick={onOpenCart} aria-label={`Bag`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

/* 6 — Two-tier editorial. Row 1: utilities. Row 2: serif category links. Magazine feel. */
const TwoTierHeader = ({ onNav, onOpenCart, cartCount }) => {
  const { ISSUES, BRANDS_FEATURED } = window.HM.data;
  const [search, setSearch] = useState(false);
  return (
    <>
      <AnnouncementBar />
      <header className="topnav topnav--twotier">
        <div className="tt-row1">
          <div className="tt-date">Saturday, April 6 · Manila</div>
          <a className="logo tt-logo" onClick={() => onNav('home')} style={{ cursor:'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <div className="util">
            <button onClick={() => setSearch(true)} aria-label="Search"><Icon name="search" /></button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button onClick={onOpenCart} aria-label={`Bag`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        <div className="tt-row2">
          <a onClick={() => onNav('category', { issue: ISSUES[2] })}>Concerns</a>
          <a>Brands</a>
          <a>Routines</a>
          <a onClick={() => onNav('journal')}>Journal</a>
          <a>Studio</a>
          <a>TOUSLED</a>
          <span className="tt-sep"></span>
          <a onClick={() => onNav('quiz')} className="tt-cta"><em>Take</em> the consult →</a>
        </div>
      </header>
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

/* 7 — Left rail (app shell). Sticky sidebar on desktop, bottom tabs on mobile. */
const RailHeader = ({ onNav, onOpenCart, cartCount, currentRoute }) => {
  const [search, setSearch] = useState(false);
  const items = [
    { key:'home', icon:'search', label:'Home', active: currentRoute === 'home', onClick:() => onNav('home') },
    { key:'diagnose', icon:'sparkle', label:'Diagnose', active: currentRoute === 'quiz', onClick:() => onNav('quiz') },
    { key:'shop', icon:'bag', label:'Shop', active: currentRoute === 'category', onClick:() => onNav('category', { issue: window.HM.data.ISSUES[2] }) },
    { key:'journal', icon:'heart', label:'Journal', active: currentRoute === 'journal', onClick:() => onNav('journal') },
    { key:'rewards', icon:'user', label:'Rewards', active: false, onClick:() => {} },
  ];
  return (
    <>
      <aside className="rail" aria-label="Primary">
        <a className="rail-logo" onClick={() => onNav('home')}>
          <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
        </a>
        <button className="rail-search" onClick={() => setSearch(true)}>
          <Icon name="search" size={16} /> <span>Search</span><kbd>/</kbd>
        </button>
        <nav className="rail-nav">
          {items.map(it => (
            <button key={it.key} className={it.active ? 'on' : ''} onClick={it.onClick}>
              <Icon name={it.icon} size={18} />
              <span>{it.label}</span>
            </button>
          ))}
        </nav>
        <div className="rail-foot">
          <button onClick={onOpenCart} className="rail-bag">
            <Icon name="bag" size={18} /> <span>Bag {cartCount > 0 && `· ${cartCount}`}</span>
          </button>
          <div className="rail-meta">
            <div>TOUSLED · 2,140 pts</div>
            <div className="rail-meta-sub">Manila, PH</div>
          </div>
        </div>
      </aside>
      <div className="rail-ann"><AnnouncementBar /></div>
      {/* Mobile bottom tab bar */}
      <nav className="tabbar" aria-label="Primary mobile">
        {items.map(it => (
          <button key={it.key} className={it.active ? 'on' : ''} onClick={it.onClick}>
            <Icon name={it.icon} size={20} />
            <span>{it.label}</span>
          </button>
        ))}
      </nav>
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

/* 8 — Contextual chips. Tiny header. Contextual chip row tied to the current page. */
const ContextualHeader = ({ onNav, onOpenCart, cartCount, currentRoute, currentCtx }) => {
  const [search, setSearch] = useState(false);
  let chips = [];
  if (currentRoute === 'home') {
    chips = [
      { l:'Diagnose', a:() => onNav('quiz'), primary: true },
      { l:'Shop by concern', a:() => onNav('category', { issue: window.HM.data.ISSUES[2] }) },
      { l:'Journal', a:() => onNav('journal') },
      { l:'Best sellers', a:() => {} },
      { l:'New arrivals', a:() => {} },
      { l:'TOUSLED rewards', a:() => {} },
    ];
  } else if (currentRoute === 'category') {
    chips = [
      { l:'Refine', a:() => {}, primary: true },
      { l:'Compare picks', a:() => {} },
      { l:'Sort: Studio picks', a:() => {} },
      { l:'Not sure? Diagnose', a:() => onNav('quiz') },
      { l:'Editor\u2019s notes', a:() => onNav('journal') },
    ];
  } else if (currentRoute === 'product') {
    chips = [
      { l:'Add to routine', a:() => {}, primary: true },
      { l:'Similar products', a:() => {} },
      { l:'Same brand', a:() => {} },
      { l:'Pairs nicely', a:() => {} },
      { l:'Reviews (238)', a:() => {} },
      { l:'Ingredients', a:() => {} },
    ];
  } else if (currentRoute === 'quiz') {
    chips = [{ l:'Skip to shop', a:() => onNav('category', { issue: window.HM.data.ISSUES[2] }) }];
  } else {
    chips = [{ l:'Back to shop', a:() => onNav('category', { issue: window.HM.data.ISSUES[2] }) }];
  }
  return (
    <>
      <AnnouncementBar />
      <header className="topnav topnav--ctx">
        <div className="ctx-row">
          <a className="logo" onClick={() => onNav('home')} style={{ cursor:'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <div className="ctx-crumb">
            {currentRoute === 'home' && 'Home'}
            {currentRoute === 'category' && <>Shop · <em>{currentCtx?.issue?.label || 'Frizz Control'}</em></>}
            {currentRoute === 'product' && <>Shop · <em>{currentCtx?.product?.brand || 'Kérastase'}</em></>}
            {currentRoute === 'journal' && 'The Journal'}
            {currentRoute === 'quiz' && 'Diagnose'}
          </div>
          <div className="util">
            <button onClick={() => setSearch(true)} aria-label="Search"><Icon name="search" /></button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button onClick={onOpenCart} aria-label={`Bag`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        <div className="ctx-chips">
          <div className="ctx-chips-label">For this page ·</div>
          {chips.map((c, i) => (
            <button key={i} className={c.primary ? 'primary' : ''} onClick={c.a}>{c.l}</button>
          ))}
        </div>
      </header>
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

/* 9 — Mood-based. Leads with moods/moments, not concerns. */
const MoodHeader = ({ onNav, onOpenCart, cartCount }) => {
  const { ISSUES } = window.HM.data;
  const [search, setSearch] = useState(false);
  const moods = [
    { label:'Humid day', issue: ISSUES[2] },
    { label:'Post-bleach', issue: ISSUES[1] },
    { label:'Between salon visits', issue: ISSUES[0] },
    { label:'Big night out', issue: ISSUES[1] },
    { label:'Morning reset', issue: ISSUES[5] },
    { label:'Recovery mode', issue: ISSUES[1] },
  ];
  return (
    <>
      <AnnouncementBar />
      <header className="topnav topnav--mood">
        <div className="topnav-row">
          <a className="logo" onClick={() => onNav('home')} style={{ cursor:'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <nav className="mood-links">
            <a onClick={() => onNav('quiz')} className="mood-cta">Diagnose</a>
            <a>Shop</a>
            <a onClick={() => onNav('journal')}>Journal</a>
          </nav>
          <div className="util">
            <button onClick={() => setSearch(true)} aria-label="Search"><Icon name="search" /></button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button onClick={onOpenCart} aria-label={`Bag`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        <div className="mood-row">
          <span className="mood-lead">Today I'm dealing with…</span>
          <div className="mood-pills">
            {moods.map(m => (
              <button key={m.label} onClick={() => onNav('category', { issue: m.issue })}>{m.label}</button>
            ))}
          </div>
        </div>
      </header>
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

/* 10 — Tab nav. Three persistent tabs: Diagnose · Shop · Rewards. Shop reveals flat sub-nav. */
const TabHeader = ({ onNav, onOpenCart, cartCount, currentRoute }) => {
  const { ISSUES, BRANDS_FEATURED } = window.HM.data;
  const [tab, setTab] = useState('shop');
  const [search, setSearch] = useState(false);
  const subTab = { shop: ['Concerns', 'Brands', 'Routines', 'New', 'Sale'] }[tab] || [];
  return (
    <>
      <AnnouncementBar />
      <header className="topnav topnav--tab">
        <div className="tab-row">
          <a className="logo" onClick={() => onNav('home')} style={{ cursor:'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <nav className="tab-tabs" role="tablist">
            <button role="tab" className={tab === 'diagnose' ? 'on' : ''} onClick={() => { setTab('diagnose'); onNav('quiz'); }}>Diagnose</button>
            <button role="tab" className={tab === 'shop' ? 'on' : ''} onClick={() => setTab('shop')}>Shop</button>
            <button role="tab" className={tab === 'rewards' ? 'on' : ''} onClick={() => setTab('rewards')}>Rewards</button>
            <button role="tab" className={tab === 'journal' ? 'on' : ''} onClick={() => { setTab('journal'); onNav('journal'); }}>Journal</button>
          </nav>
          <div className="util">
            <button onClick={() => setSearch(true)} aria-label="Search"><Icon name="search" /></button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button onClick={onOpenCart} aria-label={`Bag`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        {tab === 'shop' && (
          <div className="tab-sub">
            {subTab.map((s, i) => (
              <button key={s} className={i === 0 ? 'on' : ''} onClick={() => i === 0 && onNav('category', { issue: ISSUES[2] })}>{s}</button>
            ))}
            <span className="tab-sub-sep"></span>
            <span className="tab-sub-label">Quick picks:</span>
            {ISSUES.slice(0, 4).map(c => (
              <a key={c.id} onClick={() => onNav('category', { issue: c })}>{c.label}</a>
            ))}
          </div>
        )}
      </header>
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

/* ---------- Editorial header (status quo) ---------- */
const EditorialHeader = ({ onNav, onOpenCart, cartCount }) => {
  const [openMega, setOpenMega] = useState(null);
  const [search, setSearch] = useState(false);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setOpenMega(null); setSearch(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <>
      <AnnouncementBar />
      <header className="topnav">
        <div className="topnav-row">
          <a className="logo" onClick={() => onNav('home')} style={{ cursor: 'pointer', borderBottom: 0 }}>
            <img src="assets/logo/horizontal_black.png" alt="HairMNL" />
          </a>
          <nav className="links" aria-label="Primary">
            <button
              className="mega-trigger"
              aria-expanded={openMega === 'shop'}
              onMouseEnter={() => setOpenMega('shop')}
              onClick={() => setOpenMega(openMega === 'shop' ? null : 'shop')}
            >
              Shop <Icon name="chevD" size={10} />
            </button>
            <a onClick={() => onNav('category', { issue: window.HM.data.ISSUES[2] })}>By Hair Issue</a>
            <a>Backbar</a>
            <a>Studio</a>
            <a onClick={() => onNav('journal')}>The Journal</a>
            <a>TOUSLED</a>
          </nav>
          <div className="util">
            <button onClick={() => setSearch(true)} aria-label="Search"><Icon name="search" /></button>
            <button aria-label="Account"><Icon name="user" /></button>
            <button aria-label="Wishlist"><Icon name="heart" /></button>
            <button onClick={onOpenCart} aria-label={`Bag — ${cartCount} items`}>
              <Icon name="bag" />{cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
        {openMega === 'shop' && (
          <>
            <div className="mega-scrim" onClick={() => setOpenMega(null)}></div>
            <div className="mega-panel" onMouseLeave={() => setOpenMega(null)}>
              <MegaEditorial onNav={onNav} onClose={() => setOpenMega(null)} />
            </div>
          </>
        )}
      </header>
      {search && <SearchOverlay onClose={() => setSearch(false)} onOpen={(p) => { onNav('product', { product: p }); setSearch(false); }} />}
    </>
  );
};

const Header = ({ onNav, onOpenCart, cartCount, navMode, currentRoute, currentCtx }) => {
  if (navMode === 'commandbar') return <CommandBarHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} />;
  if (navMode === 'concern') return <ConcernHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} />;
  if (navMode === 'diagnose') return <DiagnoseHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} />;
  if (navMode === 'minimal') return <MinimalHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} />;
  if (navMode === 'twotier') return <TwoTierHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} />;
  if (navMode === 'rail') return <RailHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} currentRoute={currentRoute} />;
  if (navMode === 'contextual') return <ContextualHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} currentRoute={currentRoute} currentCtx={currentCtx} />;
  if (navMode === 'mood') return <MoodHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} />;
  if (navMode === 'tabs') return <TabHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} currentRoute={currentRoute} />;
  return <EditorialHeader onNav={onNav} onOpenCart={onOpenCart} cartCount={cartCount} />;
};

const SearchOverlay = ({ onClose, onOpen }) => {
  const { PRODUCTS } = window.HM.data;
  const [q, setQ] = useState('');
  const results = q.length > 1 ? PRODUCTS.filter(p => (p.brand + p.name + p.line).toLowerCase().includes(q.toLowerCase())).slice(0, 5) : [];
  const suggestions = ['Kérastase', 'Frizz control', 'Olaplex No. 3', 'K18', 'Curly hair', 'Humidity'];
  return (
    <>
      <div className="mega-scrim" onClick={onClose} style={{ zIndex: 100 }}></div>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, background: 'var(--hm-paper)', zIndex: 101, borderBottom: '1px solid var(--color-hairline)', animation: 'mega-in 280ms var(--ease-standard)' }}>
        <div style={{ padding: '32px clamp(24px, 6vw, 96px) 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderBottom: '1px solid var(--hm-ink)', paddingBottom: 12 }}>
            <Icon name="search" size={22} />
            <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search products, brands, concerns…" style={{ flex: 1, border: 0, outline: 0, background: 'transparent', fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--hm-ink)' }} />
            <button onClick={onClose} style={{ background: 'none', border: 0, cursor: 'pointer' }}><Icon name="close" size={22} /></button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48, marginTop: 32 }}>
            <div>
              <div className="eyebrow-mono" style={{ marginBottom: 16 }}>Popular</div>
              {suggestions.map(s => (
                <div key={s} style={{ padding: '10px 0', borderBottom: '1px solid var(--color-hairline)', cursor: 'pointer' }} onClick={() => setQ(s)}>{s}</div>
              ))}
            </div>
            <div>
              <div className="eyebrow-mono" style={{ marginBottom: 16 }}>{q.length > 1 ? `Results for "${q}"` : 'Featured products'}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                {(results.length ? results : PRODUCTS.slice(0, 4)).map(p => (
                  <div key={p.id} style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: 16, cursor: 'pointer' }} onClick={() => onOpen(p)}>
                    <div style={{ aspectRatio: 1 }}><Placeholder tone={p.tone} initial={p.initial} /></div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--hm-ink-muted)' }}>{p.brand}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: 1.2, marginTop: 4 }}>{p.name}</div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, marginTop: 6 }}>P {p.price.toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

Object.assign(window, { Header });
