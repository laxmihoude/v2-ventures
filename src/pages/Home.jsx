import { Link } from 'react-router-dom';
import { HardHat, Layers, ShieldCheck, ArrowRight, Sprout, Building2, TrendingUp, ChevronLeft, ChevronRight, MapPin, BarChart3, Award, Users, X, ZoomIn, Share2, Download } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';

// ── Upgraded Service Lightbox Modal ──────────────────────────────────────────
function ServiceModal({ images, startIndex, onClose }) {
  const [current, setCurrent] = useState(startIndex);
  const [animDir, setAnimDir] = useState(null); // 'left' | 'right'
  const [isAnimating, setIsAnimating] = useState(false);
  const [copied, setCopied] = useState(false);

  const total = images.length;
  const img = images[current];

  const goTo = useCallback((idx, dir) => {
    if (isAnimating) return;
    setAnimDir(dir);
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent((idx + total) % total);
      setAnimDir(null);
      setIsAnimating(false);
    }, 280);
  }, [isAnimating, total]);

  const prev = () => goTo(current - 1, 'right');
  const next = () => goTo(current + 1, 'left');

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, current]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const slideStyle = {
    transition: isAnimating ? 'opacity 0.28s ease, transform 0.28s ease' : 'none',
    opacity: isAnimating ? 0 : 1,
    transform: isAnimating
      ? `translateX(${animDir === 'left' ? '-40px' : '40px'})`
      : 'translateX(0)',
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(3,7,18,0.92)',
        backdropFilter: 'blur(16px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '16px',
        animation: 'mFadeIn 0.2s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '900px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: '24px',
          background: 'linear-gradient(145deg, rgba(15,23,42,0.98), rgba(7,9,20,0.99))',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 40px 100px rgba(0,0,0,0.8), 0 0 0 1px rgba(251,191,36,0.08)',
          overflow: 'hidden',
          animation: 'mSlideUp 0.35s cubic-bezier(0.34,1.2,0.64,1)',
        }}
      >
        {/* ── Top Bar ── */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '14px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          background: 'rgba(255,255,255,0.02)',
          flexShrink: 0,
        }}>
          {/* Left: tag + title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{
              background: `${img.accentColor}22`,
              border: `1px solid ${img.accentColor}55`,
              color: img.accentColor,
              borderRadius: '20px', padding: '3px 12px',
              fontSize: '0.7rem', fontWeight: 700, letterSpacing: '2px',
              textTransform: 'uppercase',
            }}>{img.tag}</span>
            <span style={{ color: '#f8fafc', fontWeight: 700, fontSize: '1rem' }}>{img.title}</span>
          </div>

          {/* Right: counter + actions + close */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#64748b', fontSize: '0.8rem', marginRight: '4px' }}>
              {current + 1} <span style={{ color: '#334155' }}>/</span> {total}
            </span>
            <button
              onClick={handleShare}
              title="Copy link"
              style={{
                background: copied ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px', width: '34px', height: '34px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: copied ? '#10b981' : '#94a3b8', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            ><Share2 size={14} /></button>
            <button
              onClick={onClose}
              title="Close (Esc)"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px', width: '34px', height: '34px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#94a3b8', cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background='rgba(239,68,68,0.2)'; e.currentTarget.style.color='#f87171'; }}
              onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.06)'; e.currentTarget.style.color='#94a3b8'; }}
            ><X size={15} /></button>
          </div>
        </div>

        {/* ── Image Area ── */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <img
            key={current}
            src={img.src}
            alt={img.title}
            style={{
              width: '100%',
              maxHeight: '46vh',
              objectFit: 'cover',
              display: 'block',
              ...slideStyle,
            }}
          />

          {/* Gradient fade bottom */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '80px',
            background: 'linear-gradient(to top, rgba(7,9,20,0.98), transparent)',
            pointerEvents: 'none',
          }} />

          {/* Prev arrow */}
          <button
            onClick={prev}
            aria-label="Previous"
            style={{
              position: 'absolute', left: '14px', top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(7,9,20,0.85)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '50%', width: '42px', height: '42px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#f8fafc', cursor: 'pointer', transition: 'all 0.2s',
              zIndex: 1,
            }}
            onMouseEnter={e => { e.currentTarget.style.background=`${img.accentColor}33`; e.currentTarget.style.borderColor=img.accentColor; }}
            onMouseLeave={e => { e.currentTarget.style.background='rgba(7,9,20,0.85)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'; }}
          ><ChevronLeft size={20} /></button>

          {/* Next arrow */}
          <button
            onClick={next}
            aria-label="Next"
            style={{
              position: 'absolute', right: '14px', top: '50%',
              transform: 'translateY(-50%)',
              background: 'rgba(7,9,20,0.85)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '50%', width: '42px', height: '42px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#f8fafc', cursor: 'pointer', transition: 'all 0.2s',
              zIndex: 1,
            }}
            onMouseEnter={e => { e.currentTarget.style.background=`${img.accentColor}33`; e.currentTarget.style.borderColor=img.accentColor; }}
            onMouseLeave={e => { e.currentTarget.style.background='rgba(7,9,20,0.85)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'; }}
          ><ChevronRight size={20} /></button>
        </div>

        {/* ── Content Panel (scrollable) ── */}
        <div style={{
          flex: 1, overflowY: 'auto', padding: '20px 24px 24px',
          scrollbarWidth: 'thin', scrollbarColor: '#1e293b transparent',
        }}>
          {/* Title + subtitle */}
          <div style={{ marginBottom: '16px' }}>
            <h2 style={{
              color: '#f8fafc', fontSize: '1.5rem', fontWeight: 800,
              marginBottom: '6px', lineHeight: 1.2,
            }}>{img.title}</h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{img.subtitle}</p>
          </div>

          {/* Feature pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
            {img.features.map((f, i) => (
              <span key={i} style={{
                background: `${img.accentColor}14`,
                border: `1px solid ${img.accentColor}35`,
                color: img.accentColor,
                borderRadius: '20px', padding: '5px 13px',
                fontSize: '0.78rem', fontWeight: 600,
              }}>{f}</span>
            ))}
          </div>

          {/* Stats row */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px', marginBottom: '20px',
          }}>
            {img.stats.map((s, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px', padding: '12px',
                textAlign: 'center',
              }}>
                <div style={{ color: img.accentColor, fontSize: '1.25rem', fontWeight: 800 }}>{s.value}</div>
                <div style={{ color: '#64748b', fontSize: '0.72rem', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Description */}
          <p style={{
            color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.7,
            borderLeft: `3px solid ${img.accentColor}`,
            paddingLeft: '14px',
          }}>{img.description}</p>
        </div>

        {/* ── Bottom Nav Dots ── */}
        <div style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          gap: '8px', padding: '12px 24px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(255,255,255,0.02)',
          flexShrink: 0,
        }}>
          {images.map((im, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx, idx > current ? 'left' : 'right')}
              title={im.title}
              style={{
                width: idx === current ? '28px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: idx === current ? img.accentColor : 'rgba(255,255,255,0.18)',
                border: 'none', padding: 0, cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            />
          ))}
          <span style={{ color: '#475569', fontSize: '0.72rem', marginLeft: '8px' }}>
            ← → keys to navigate • Esc to close
          </span>
        </div>
      </div>

      <style>{`
        @keyframes mFadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes mSlideUp { from { opacity: 0; transform: translateY(40px) scale(0.97) } to { opacity: 1; transform: translateY(0) scale(1) } }
      `}</style>
    </div>
  );
}

const slides = [
  {
    id: 1,
    cards: [
      {
        icon: <Building2 size={40} color="#fbbf24" />,
        label: 'CONSTRUCTION',
        title: 'Modern Project',
        subtitle: 'Skyline Residences Tower',
        description: 'A 42-story luxury residential tower in the heart of downtown. Engineered to LEED Platinum standards with panoramic city views and smart-home integration on every floor.',
        stats: [
          { icon: <MapPin size={14} />, text: 'Downtown Metro District' },
          { icon: <Award size={14} />, text: 'LEED Platinum Certified' },
          { icon: <Users size={14} />, text: '320 Premium Units' },
        ],
        badge: '15% Energy Savings',
        badgeColor: '#10b981',
      },
      {
        icon: <TrendingUp size={40} color="#3b82f6" />,
        label: 'INVESTMENT',
        title: 'Growth Project',
        subtitle: 'Eco-Living Hub Phase I',
        description: 'A fully off-grid sustainable community generating outstanding pre-sale ROI. Investors in Phase I saw consistent quarterly returns backed by zero-carbon infrastructure.',
        stats: [
          { icon: <BarChart3 size={14} />, text: '28% YOY ROI' },
          { icon: <Award size={14} />, text: 'Zero Carbon Footprint' },
          { icon: <Users size={14} />, text: '1,200+ Investors' },
        ],
        badge: 'Top Performer',
        badgeColor: '#3b82f6',
      },
    ],
  },
  {
    id: 2,
    cards: [
      {
        icon: <Building2 size={40} color="#fbbf24" />,
        label: 'CONSTRUCTION',
        title: 'Modern Project',
        subtitle: 'V2 Ventures Business Park',
        description: 'A sprawling commercial development tailored for tech enterprises and corporate hubs. Integrated smart infrastructure, fiber backbone, and co-working ecosystems.',
        stats: [
          { icon: <MapPin size={14} />, text: 'North Innovation Corridor' },
          { icon: <Award size={14} />, text: '45% Efficiency Increase' },
          { icon: <Users size={14} />, text: '12 Corporate Tenants' },
        ],
        badge: 'Fully Leased',
        badgeColor: '#10b981',
      },
      {
        icon: <TrendingUp size={40} color="#3b82f6" />,
        label: 'INVESTMENT',
        title: 'Growth Project',
        subtitle: 'Heritage Restoration Plaza',
        description: 'A historical mid-town restoration blending classic architecture with ultra-modern smart-home amenities. Award-winning design and 99% occupancy since opening.',
        stats: [
          { icon: <BarChart3 size={14} />, text: '99% Occupancy Rate' },
          { icon: <Award size={14} />, text: 'Architecture Award 2025' },
          { icon: <Users size={14} />, text: '850+ Residents' },
        ],
        badge: 'Award Winning',
        badgeColor: '#a855f7',
      },
    ],
  },
  {
    id: 3,
    cards: [
      {
        icon: <Building2 size={40} color="#fbbf24" />,
        label: 'CONSTRUCTION',
        title: 'Modern Project',
        subtitle: 'Coastal Marina Residences',
        description: 'Waterfront luxury living redefines the coastline skyline. Built with storm-resilient engineering and resort-style amenities for an unmatched lifestyle experience.',
        stats: [
          { icon: <MapPin size={14} />, text: 'Marina Bay Waterfront' },
          { icon: <Award size={14} />, text: 'Storm-Resilient Grade A' },
          { icon: <Users size={14} />, text: '180 Oceanfront Units' },
        ],
        badge: 'Pre-Sale Open',
        badgeColor: '#f59e0b',
      },
      {
        icon: <TrendingUp size={40} color="#3b82f6" />,
        label: 'INVESTMENT',
        title: 'Growth Project',
        subtitle: 'Green Valley Industrial Park',
        description: 'A next-generation logistics and industrial hub designed for e-commerce giants. Solar-powered facilities with automated warehousing generate steady dividend payouts.',
        stats: [
          { icon: <BarChart3 size={14} />, text: '22% Cash-on-Cash Return' },
          { icon: <Award size={14} />, text: '100% Solar Powered' },
          { icon: <Users size={14} />, text: '6 Enterprise Tenants' },
        ],
        badge: 'High Yield',
        badgeColor: '#3b82f6',
      },
    ],
  },
];

function SuccessStoriesCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  const goTo = (idx) => setCurrent((idx + slides.length) % slides.length);
  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  useEffect(() => {
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setCurrent((c) => (c + 1) % slides.length);
      }, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused, current]);

  return (
    <section
      style={{ background: '#07090f', padding: '6rem 0', overflow: 'hidden' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Heading */}
      <div className="container" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <p style={{ color: '#fbbf24', fontWeight: 700, letterSpacing: '4px', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '1rem' }}>
          Track Record
        </p>
        <h2 style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 800,
          letterSpacing: '-1px',
          lineHeight: 1.1,
          color: '#f8fafc',
        }}>
          CLIENT SUCCESS{' '}
          <span style={{ background: 'linear-gradient(to right, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            STORIES
          </span>
        </h2>
        <p className="text-muted" style={{ maxWidth: '560px', margin: '1.25rem auto 0', fontSize: '1.05rem' }}>
          Explore how our integrated approach to construction and investment delivers exceptional, measurable value.
        </p>
      </div>

      {/* Slider Viewport */}
      <div style={{ position: 'relative', width: '100%' }}>
        <div
          style={{
            display: 'flex',
            transition: 'transform 0.65s cubic-bezier(0.25, 0.8, 0.25, 1)',
            transform: `translateX(-${current * 100}%)`,
            willChange: 'transform',
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              style={{
                minWidth: '100%',
                padding: '0 24px',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  maxWidth: '1100px',
                  margin: '0 auto',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '1.75rem',
                }}
              >
                {slide.cards.map((card, i) => (
                  <div
                    key={i}
                    style={{
                      background: 'rgba(255,255,255,0.035)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '20px',
                      padding: '2.25rem',
                      backdropFilter: 'blur(12px)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                      cursor: 'default',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-6px)';
                      e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.5)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {/* Glow accent top-left */}
                    <div style={{
                      position: 'absolute', top: 0, left: 0,
                      width: '120px', height: '120px',
                      background: i === 0 ? 'radial-gradient(circle, rgba(251,191,36,0.12) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
                      pointerEvents: 'none',
                    }} />

                    {/* Label chip */}
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '30px',
                      padding: '4px 12px',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '2px',
                      color: i === 0 ? '#fbbf24' : '#3b82f6',
                      marginBottom: '1.5rem',
                    }}>
                      {card.label}
                    </div>

                    {/* Icon */}
                    <div style={{ marginBottom: '1.25rem' }}>{card.icon}</div>

                    {/* Titles */}
                    <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f8fafc', marginBottom: '0.35rem' }}>{card.title}</h3>
                    <p style={{ color: '#fbbf24', fontWeight: 600, fontSize: '0.92rem', marginBottom: '1rem', letterSpacing: '0.3px' }}>{card.subtitle}</p>

                    {/* Description */}
                    <p style={{ color: '#94a3b8', fontSize: '0.97rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>{card.description}</p>

                    {/* Stats */}
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.75rem' }}>
                      {card.stats.map((s, si) => (
                        <li key={si} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#cbd5e1', fontSize: '0.88rem' }}>
                          <span style={{ color: '#fbbf24' }}>{s.icon}</span>
                          {s.text}
                        </li>
                      ))}
                    </ul>

                    {/* Badge */}
                    <div style={{
                      display: 'inline-block',
                      background: `${card.badgeColor}20`,
                      border: `1px solid ${card.badgeColor}50`,
                      color: card.badgeColor,
                      borderRadius: '8px',
                      padding: '6px 14px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      letterSpacing: '0.5px',
                    }}>
                      {card.badge}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Prev / Next Arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          style={{
            position: 'absolute', top: '50%', left: '16px',
            transform: 'translateY(-50%)',
            background: 'rgba(15,23,42,0.85)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '50%',
            width: '44px', height: '44px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#f8fafc', cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            transition: 'background 0.2s',
            zIndex: 10,
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(251,191,36,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(15,23,42,0.85)'}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          style={{
            position: 'absolute', top: '50%', right: '16px',
            transform: 'translateY(-50%)',
            background: 'rgba(15,23,42,0.85)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '50%',
            width: '44px', height: '44px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#f8fafc', cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            transition: 'background 0.2s',
            zIndex: 10,
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(251,191,36,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(15,23,42,0.85)'}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Dots + Progress */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginTop: '2.5rem' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: idx === current ? '36px' : '10px',
                height: '10px',
                borderRadius: '5px',
                background: idx === current ? '#fbbf24' : 'rgba(255,255,255,0.18)',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.25,0.8,0.25,1)',
              }}
            />
          ))}
        </div>
        <p style={{ color: '#475569', fontSize: '0.78rem', letterSpacing: '1px' }}>
          {current + 1} / {slides.length} — {paused ? 'Paused' : 'Auto-advancing every 5s'}
        </p>
      </div>
    </section>
  );
}

const SERVICE_IMAGES = [
  {
    tag: 'Construction',
    title: 'Construction Works',
    subtitle: 'Building world-class projects with excellence',
    src: '/construction_works.png',
    accentColor: '#f59e0b',
    features: ['Site Planning', 'Structural Engineering', 'LEED Certified', 'Safety Standards', 'Material Management', 'Steel Framework'],
    stats: [
      { value: '42+', label: 'Projects Delivered' },
      { value: '99%', label: 'On-Time Rate' },
      { value: '15%', label: 'Energy Savings' },
    ],
    description: 'From commercial skyscrapers to residential complexes, our world-class engineering team delivers structural excellence on every project — on time, on budget, and to the highest safety and sustainability standards.',
  },
  {
    tag: 'Urban Planning',
    title: 'Urban Development',
    subtitle: 'Creating master-planned communities for modern living',
    src: '/urban_development.png',
    accentColor: '#3b82f6',
    features: ['Smart City Planning', 'Road & Transport', 'Green Spaces', 'Solar Infrastructure', 'Public Utilities', 'Zoning & Compliance'],
    stats: [
      { value: '15+', label: 'Cities Developed' },
      { value: '200k+', label: 'Residents Served' },
      { value: '40%', label: 'Green Coverage' },
    ],
    description: 'We specialize in land acquisition, zoning, and creating master-planned communities with smart infrastructure, sustainable landscaping, and integrated public utilities that redefine modern urban living.',
  },
  {
    tag: 'Investments',
    title: 'Secure Investments',
    subtitle: 'Investing with transparency and consistent returns',
    src: '/secure_investments.png',
    accentColor: '#10b981',
    features: ['Direct Project Investment', 'Quarterly Dividends', 'Portfolio Tracking', 'Audited Operations', 'Diversified Assets', 'Regulated Platform'],
    stats: [
      { value: '28%', label: 'Avg. Annual ROI' },
      { value: '1,200+', label: 'Active Investors' },
      { value: '100%', label: 'Fund Transparency' },
    ],
    description: 'Our unique investment platform lets you invest directly into our real estate projects like a stock market — with full transparency, quarterly dividend payouts, and real-time portfolio tracking at your fingertips.',
  },
];

export default function Home() {
  const [modalIndex, setModalIndex] = useState(null); // null = closed, 0/1/2 = open
  return (
    <>
      <div className="animate-fade-in">
        {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center overflow-hidden" style={{ minHeight: 'calc(100vh - 70px)', width: '100%' }}>
        
        {/* Animated Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center animate-bg-zoom"
          style={{ 
            backgroundImage: 'url(/bg.png)', 
            zIndex: -2,
            opacity: 1
          }}
        ></div>
        
        {/* Cinematic Dark Gradient Overlay */}
        <div className="absolute inset-0" style={{ zIndex: -1, background: 'linear-gradient(to bottom, rgba(15,23,42,0.5) 0%, rgba(15,23,42,0.95) 100%)' }}></div>

        <div className="container relative z-10 flex flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="animate-pop-in" style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', maxWidth: '1000px', margin: '0 auto', marginBottom: '1.5rem', textShadow: '0 4px 24px rgba(0,0,0,1)' }}>
            <span style={{ background: 'linear-gradient(to right, #10b981, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Green</span> is the <br className="md:hidden" />
            <span className="text-gradient">New Gold!</span>
          </h1>
          <p className="animate-pop-in delay-100 text-muted" style={{ fontSize: '1.5rem', maxWidth: '800px', marginBottom: '3rem', color: '#e2e8f0', textShadow: '0 2px 14px rgba(0,0,0,0.9)', fontWeight: 400 }}>
            Invest in landscapes that grow in beauty, value, and long-term returns.
          </p>
          <div className="animate-pop-in delay-200 flex flex-col sm:flex-row gap-6 justify-center" style={{ marginTop: '2rem' }}>
            <Link to="/portfolio" className="btn-liquid-gold flex items-center justify-center gap-3" style={{ fontSize: '1.125rem' }}>
              <Sprout size={24} /> View Portfolio
            </Link>
            <a href="#services" className="btn-gold-thread flex items-center justify-center gap-2" style={{ fontSize: '1.125rem' }}>
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="container py-20">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Our Core Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ display: 'grid' }}>
          
          {[{Icon: HardHat, idx: 0}, {Icon: Layers, idx: 1}, {Icon: ShieldCheck, idx: 2}].map(({ Icon, idx }) => {
            const svc = SERVICE_IMAGES[idx];
            return (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '2rem', cursor: 'pointer',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                  borderColor: 'rgba(255,255,255,0.07)',
                  position: 'relative', overflow: 'hidden',
                }}
                onClick={() => setModalIndex(idx)}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = `0 24px 60px ${svc.accentColor}25`;
                  e.currentTarget.style.borderColor = `${svc.accentColor}55`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                }}
              >
                {/* Accent glow */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, width: '140px', height: '140px',
                  background: `radial-gradient(circle, ${svc.accentColor}18 0%, transparent 70%)`,
                  pointerEvents: 'none',
                }} />
                <Icon color={svc.accentColor} size={44} style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: '#f8fafc' }}>{svc.title}</h3>
                <p className="text-muted" style={{ marginBottom: '1.25rem', lineHeight: 1.6, fontSize: '0.92rem' }}>
                  {svc.description.split(' ').slice(0, 20).join(' ')}…
                </p>
                {/* Mini stats */}
                <div style={{ display: 'flex', gap: '10px', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                  {svc.stats.map((s, si) => (
                    <div key={si} style={{
                      background: `${svc.accentColor}12`,
                      border: `1px solid ${svc.accentColor}30`,
                      borderRadius: '10px', padding: '6px 12px', textAlign: 'center', flex: '1', minWidth: '60px',
                    }}>
                      <div style={{ color: svc.accentColor, fontWeight: 800, fontSize: '1rem' }}>{s.value}</div>
                      <div style={{ color: '#64748b', fontSize: '0.65rem' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  color: svc.accentColor, fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.5px',
                }}>
                  <ZoomIn size={14} /> View Full Details
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* Client Success Stories Carousel */}
      <SuccessStoriesCarousel />

      {/* High-impact visual/CTA Section */}
      <section className="container py-20">
        <div className="glass-panel flex flex-col md:flex-row items-center justify-between p-12" style={{ padding: '4rem', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(59, 130, 246, 0.1))' }}>
          <div style={{ maxWidth: '600px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to build your portfolio?</h2>
            <p className="text-muted" style={{ fontSize: '1.125rem', marginBottom: '2rem' }}>
              Explore our real estate projects. Watch your capital grow quarter over quarter with full transparency and anytime withdrawals.
            </p>
          </div>
          <Link to="/portfolio" className="btn-primary flex items-center gap-2" style={{ fontSize: '1.25rem', padding: '16px 32px' }}>
            Get Started <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
    
    {/* Service Lightbox Modal */}
    {modalIndex !== null && (
      <ServiceModal
        images={SERVICE_IMAGES}
        startIndex={modalIndex}
        onClose={() => setModalIndex(null)}
      />
    )}
    </>
  );
}
