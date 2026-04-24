/* Shared UI atoms — icons, placeholders, badges, product cards */

const Icon = ({ name, size = 20 }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.25" fill="none"/><path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/></>,
    bag: <><path d="M5 8h14l-1 12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 8Z" stroke="currentColor" strokeWidth="1.25" fill="none"/><path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.25" fill="none"/></>,
    heart: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" stroke="currentColor" strokeWidth="1.25" fill="none"/>,
    user: <><circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.25" fill="none"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6" stroke="currentColor" strokeWidth="1.25" fill="none"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/></>,
    close: <path d="M6 6 18 18M18 6 6 18" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>,
    arrowR: <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" fill="none"/>,
    arrowL: <path d="M19 12H5m5-5-5 5 5 5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" fill="none"/>,
    chevD: <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" fill="none"/>,
    chevR: <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" fill="none"/>,
    check: <path d="m5 12 5 5L20 7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" fill="none"/>,
    play: <path d="M8 5v14l11-7L8 5Z" fill="currentColor"/>,
    shield: <path d="M12 3 4 6v6c0 4.5 3.5 8 8 9 4.5-1 8-4.5 8-9V6l-8-3Z" stroke="currentColor" strokeWidth="1.25" fill="none"/>,
    truck: <><rect x="2" y="7" width="11" height="10" stroke="currentColor" strokeWidth="1.25" fill="none"/><path d="M13 10h4l4 4v3h-8v-7Z" stroke="currentColor" strokeWidth="1.25" fill="none"/><circle cx="7" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.25" fill="none"/><circle cx="17" cy="18" r="1.8" stroke="currentColor" strokeWidth="1.25" fill="none"/></>,
    sparkle: <path d="M12 3v6m0 6v6m-9-9h6m6 0h6M6 6l4 4m4 4 4 4M18 6l-4 4m-4 4-4 4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>,
    plus: <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>,
    minus: <path d="M5 12h14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>,
    compare: <><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/><circle cx="8" cy="7" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="17" r="2" fill="currentColor"/></>,
    filter: <path d="M4 5h16l-6 8v5l-4 2v-7L4 5Z" stroke="currentColor" strokeWidth="1.25" fill="none" strokeLinejoin="round"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">{paths[name] || null}</svg>;
};

const Placeholder = ({ tone = 'blush', initial = 'H', className = '' }) => (
  <div className={`ph ${tone} ${className}`}>
    <div className="initial">{initial}</div>
    <div className="grain"></div>
  </div>
);

const Stars = ({ rating = 4.7, showNum = true, count }) => {
  const full = Math.round(rating);
  return (
    <span className="prating">
      <span className="stars" aria-hidden>
        {'★★★★★'.slice(0, full)}
        <span style={{ color: 'rgba(26,26,26,.2)' }}>{'★★★★★'.slice(full)}</span>
      </span>
      {showNum && <span>{rating.toFixed(1)}{count != null && ` · ${count.toLocaleString()}`}</span>}
    </span>
  );
};

const Badge = ({ kind, children }) => <span className={`badge ${kind || ''}`}>{children}</span>;

const ProductCard = ({ p, onOpen, onAdd }) => {
  const ribbonMap = { best_seller: 'Best Seller', new: 'New', special_offer: 'On Sale', award_winning: 'Award' };
  return (
    <div className="pcard" onClick={() => onOpen && onOpen(p)}>
      <div className="pimg">
        <Placeholder tone={p.tone} initial={p.initial} />
        <div className="plabels">
          {p.ribbon === 'best_seller' && <Badge kind="best">Best Seller</Badge>}
          {p.ribbon === 'new' && <Badge kind="new">New</Badge>}
          {p.ribbon === 'special_offer' && <Badge kind="sale">Sale</Badge>}
          {p.ribbon === 'award_winning' && <Badge>Award</Badge>}
        </div>
        <button className="pquick" onClick={(e) => { e.stopPropagation(); onAdd && onAdd(p); }}>+ Quick add</button>
      </div>
      <div className="pbrand">{p.brand}</div>
      <h4 className="pname">{p.name}</h4>
      <div className="pmeta">
        <span>P {p.price.toLocaleString()}{p.compare && <span style={{ color: 'var(--hm-ink-muted)', textDecoration: 'line-through', marginLeft: 8, fontSize: 11 }}>P {p.compare.toLocaleString()}</span>}</span>
        <Stars rating={p.rating} showNum={false} />
      </div>
    </div>
  );
};

const EyebrowHeader = ({ eyebrow, title, link, onLink }) => (
  <div className="flex-between" style={{ alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
    <div>
      <div className="eyebrow-mono" style={{ marginBottom: 10 }}>{eyebrow}</div>
      <h2 className="display" style={{ fontSize: 'clamp(32px, 4.2vw, 56px)' }}>{title}</h2>
    </div>
    {link && <button className="link-cap" onClick={onLink}>{link} <Icon name="arrowR" size={14} /></button>}
  </div>
);

Object.assign(window, { Icon, Placeholder, Stars, Badge, ProductCard, EyebrowHeader });
