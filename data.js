/* Shared data for the HairMNL prototype. Global (window.HM.data). */
(function () {
  const BRANDS = ['Kérastase','Davines','L\u2019Or\u00e9al Pro','Redken','Olaplex','K18','Schwarzkopf','TIGI','Moroccanoil','Biolage','Dyson','BaByliss PRO'];

  const PRODUCTS = [
    { id:'p1', brand:'Kérastase', line:'Résistance', name:'Bain Extentioniste Length-Strengthening Shampoo', size:'250 ml', price:1800, compare:null, tone:'sand', initial:'K', ribbon:'best_seller', rating:4.8, reviews:412, stock:'In stock · Ships tomorrow', issue:['Damaged'], type:['All'], cat:'Shampoo', short:'Fortifies weak mid-lengths with Ciment-Alpha + Creatine R.' },
    { id:'p2', brand:'Davines', line:'OI', name:'OI All-In-One Milk 135 ml', size:'135 ml', price:1575, compare:null, tone:'lilac', initial:'D', ribbon:'new', rating:4.9, reviews:238, stock:'In stock · Ships tomorrow', issue:['Frizz','Curls'], type:['Wavy','Curly'], cat:'Leave-in', short:'A weightless multi-benefit leave-in for every texture.' },
    { id:'p3', brand:'Olaplex', line:'No.3', name:'No. 3 Hair Perfector', size:'100 ml', price:1650, compare:1850, tone:'blush', initial:'O', ribbon:null, rating:4.7, reviews:1042, stock:'Low stock · 6 left', issue:['Damaged','Colored'], type:['All'], cat:'Treatment', short:'Pre-wash bond builder that repairs broken disulfides.' },
    { id:'p4', brand:'K18', line:'Molecular Repair', name:'Leave-In Molecular Repair Mask', size:'50 ml', price:3200, compare:null, tone:'ink', initial:'K', ribbon:'award_winning', rating:4.9, reviews:612, stock:'In stock · Ships tomorrow', issue:['Damaged','Colored'], type:['All'], cat:'Treatment', short:'Clinically tested to reverse damage from bleach, heat, and color.' },
    { id:'p5', brand:'Kérastase', line:'Discipline', name:'Bain Fluidealiste Smooth-in-Motion Shampoo', size:'250 ml', price:1825, compare:null, tone:'sand', initial:'K', ribbon:null, rating:4.8, reviews:318, stock:'In stock', issue:['Frizz'], type:['Straight','Wavy'], cat:'Shampoo', short:'Anti-frizz cleanser that controls lift without flattening.' },
    { id:'p6', brand:'Davines', line:'MELU', name:'MELU Shampoo for Long Hair', size:'250 ml', price:1350, compare:null, tone:'sage', initial:'D', ribbon:null, rating:4.7, reviews:186, stock:'In stock', issue:['Damaged'], type:['All'], cat:'Shampoo', short:'Gentle cleanse for long, prone-to-breakage hair.' },
    { id:'p7', brand:'Redken', line:'Frizz Dismiss', name:'Frizz Dismiss Deep Smoothing Mask', size:'250 ml', price:2100, compare:2400, tone:'peach', initial:'R', ribbon:'special_offer', rating:4.6, reviews:271, stock:'In stock', issue:['Frizz'], type:['Wavy','Curly'], cat:'Mask', short:'Rich mask that tames humidity for up to 72 hours.' },
    { id:'p8', brand:'L\u2019Oréal Pro', line:'Liss Unlimited', name:'Liss Unlimited Prokeratin Serum', size:'125 ml', price:1450, compare:null, tone:'sky', initial:'L', ribbon:null, rating:4.5, reviews:148, stock:'In stock', issue:['Frizz'], type:['Straight'], cat:'Styling', short:'Heat-activated serum that locks in smoothness.' },
    { id:'p9', brand:'Olaplex', line:'No.6', name:'No. 6 Bond Smoother', size:'100 ml', price:1475, compare:null, tone:'blush', initial:'O', ribbon:null, rating:4.7, reviews:522, stock:'In stock', issue:['Frizz','Damaged'], type:['All'], cat:'Leave-in', short:'Reparative styling cream — six hours of frizz control.' },
    { id:'p10', brand:'Moroccanoil', line:'Frizz Control', name:'Frizz Control Spray', size:'160 ml', price:1900, compare:null, tone:'sand', initial:'M', ribbon:'new', rating:4.6, reviews:94, stock:'In stock', issue:['Frizz'], type:['Wavy','Curly'], cat:'Styling', short:'Anti-humidity spray with an argan-oil finish.' },
    { id:'p11', brand:'TIGI Bed Head', line:'Control Freak', name:'Control Freak Serum', size:'240 ml', price:990, compare:null, tone:'peach', initial:'T', ribbon:null, rating:4.4, reviews:412, stock:'In stock', issue:['Frizz'], type:['All'], cat:'Styling', short:'Humidity-proof serum that takes heat like a pro.' },
    { id:'p12', brand:'Schwarzkopf', line:'BC', name:'BC Smooth Perfect Mask', size:'200 ml', price:1150, compare:null, tone:'lilac', initial:'S', ribbon:'best_seller', rating:4.6, reviews:156, stock:'In stock', issue:['Frizz','Damaged'], type:['All'], cat:'Mask', short:'Deep-conditioning mask for smoothness that lasts wash after wash.' }
  ];

  const ISSUES = [
    { id:'hairfall', label:'Hairfall & Thinning', icon:'hairfall', count:38, tone:'blush' },
    { id:'damaged',  label:'Damaged',             icon:'damaged',  count:76, tone:'sand' },
    { id:'frizz',    label:'Frizz Control',       icon:'frizz',    count:54, tone:'sage' },
    { id:'curls',    label:'Defined Curls',       icon:'curls',    count:41, tone:'lilac' },
    { id:'colored',  label:'Colored Hair',        icon:'colored',  count:62, tone:'peach' },
    { id:'dandruff', label:'Dandruff Control',    icon:'dandruff', count:29, tone:'sky' },
    { id:'brassiness', label:'Remove Brassiness', icon:'brassiness', count:18, tone:'lilac' },
  ];

  const HAIR_TYPES = [
    { id:'straight', label:'Straight',    img:'straight' },
    { id:'wavy',     label:'Wavy',        img:'wavy' },
    { id:'curly',    label:'Curly',       img:'curly' },
    { id:'short',    label:'Short',       img:'short' },
    { id:'mens',     label:'Men\u2019s Styling', img:'mens_styling_23' },
  ];

  const BRANDS_FEATURED = [
    { id:'kerastase', label:'Kérastase',       tagline:'Luxury bespoke haircare' },
    { id:'davines',   label:'Davines',         tagline:'Sustainable Italian beauty' },
    { id:'loreal',    label:'L\u2019Oréal Pro',tagline:'Salon innovation, home-ready' },
    { id:'olaplex',   label:'Olaplex',         tagline:'Bond-building repair' },
    { id:'k18',       label:'K18',             tagline:'Clinically proven, 4 minutes' },
    { id:'redken',    label:'Redken',          tagline:'Performance-driven science' },
    { id:'tigi',      label:'TIGI Bed Head',   tagline:'Salon-caliber styling' },
    { id:'dyson',     label:'Dyson',           tagline:'Engineered hair tools' },
  ];

  const JOURNAL = [
    { id:'j1', cat:'Routine', tone:'sand', title:'The five-step humidity routine we\u2019re actually using this rainy season', excerpt:'Rica, our lead stylist, on why serum-before-oil isn\u2019t a myth — and the exact Kérastase + Davines combo our studio clients are repurchasing.', read:'6 min', author:'Rica Dela Cruz', date:'Apr 18, 2026' },
    { id:'j2', cat:'Tutorial', tone:'lilac', title:'How to diffuse curls without frizz (no, really)', excerpt:'A 90-second technique, four diffuser positions, and the two products that do 80% of the work.', read:'4 min', author:'Mon Villarba',  date:'Apr 10, 2026' },
    { id:'j3', cat:'Review', tone:'ink', title:'K18 vs. Olaplex No. 3: which bond builder actually works on Filipino hair?', excerpt:'We ran both in the studio for 6 weeks. Here\u2019s what held up in Manila weather.', read:'9 min', author:'Studio Team', date:'Mar 28, 2026' },
    { id:'j4', cat:'At the Root', tone:'peach', title:'Three years in: why we still call it The Real Deal', excerpt:'A note from our founder on the rebrand anniversary — and what\u2019s next for HairMNL Studio.', read:'5 min', author:'Nikki Huang', date:'Mar 22, 2026' }
  ];

  const ROUTINES = [
    { step:1, phase:'Cleanse', name:'Bain Extentioniste', brand:'Kérastase', price:1800, tone:'sand', initial:'K' },
    { step:2, phase:'Treat',   name:'No. 3 Hair Perfector', brand:'Olaplex', price:1650, tone:'blush', initial:'O' },
    { step:3, phase:'Style',   name:'OI All-In-One Milk', brand:'Davines', price:1575, tone:'lilac', initial:'D' }
  ];

  window.HM = window.HM || {};
  window.HM.data = { BRANDS, PRODUCTS, ISSUES, HAIR_TYPES, BRANDS_FEATURED, JOURNAL, ROUTINES };
})();
