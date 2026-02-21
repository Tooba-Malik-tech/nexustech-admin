export const fmt = {
  currency: (n) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n),
  number:   (n) => new Intl.NumberFormat('en-US').format(n),
  percent:  (n) => `${n > 0 ? '+' : ''}${n.toFixed(1)}%`,
  compact:  (n) => n >= 1e6 ? `$${(n/1e6).toFixed(1)}M` : n >= 1e3 ? `$${(n/1e3).toFixed(0)}K` : `$${n}`,
  date:     (s) => new Date(s).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),
};

export const STATUS_CONFIG = {
  delivered:  { color:'#10B981', bg:'rgba(16,185,129,0.12)',  label:'Delivered'  },
  processing: { color:'#3B82F6', bg:'rgba(59,130,246,0.12)',  label:'Processing' },
  shipped:    { color:'#FFB800', bg:'rgba(255,184,0,0.12)',   label:'Shipped'    },
  pending:    { color:'#F97316', bg:'rgba(249,115,22,0.12)',  label:'Pending'    },
  cancelled:  { color:'#FF4D6D', bg:'rgba(255,77,109,0.12)', label:'Cancelled'  },
  active:     { color:'#10B981', bg:'rgba(16,185,129,0.12)',  label:'Active'     },
  paused:     { color:'#FFB800', bg:'rgba(255,184,0,0.12)',   label:'Paused'     },
  out:        { color:'#FF4D6D', bg:'rgba(255,77,109,0.12)', label:'Out of Stock'},
  inactive:   { color:'#FF4D6D', bg:'rgba(255,77,109,0.12)', label:'Inactive'   },
};

export const TIER_CONFIG = {
  VIP:      { color:'#FFB800', icon:'👑' },
  Gold:     { color:'#F97316', icon:'⭐' },
  Standard: { color:'#7C3AED', icon:'✦'  },
};
