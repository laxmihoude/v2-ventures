import { Link } from 'react-router-dom';
import { HardHat, Layers, ShieldCheck, ArrowRight, Sprout, Building2, TrendingUp, ChevronLeft, ChevronRight, MapPin, BarChart3, Award, Users } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.15, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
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
        subtitle: 'Apex Business Park',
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

// ─── Animated Service Card ────────────────────────────────────────────────────
const serviceCards = [
  {
    icon: HardHat,
    color: '#fbbf24',
    label: 'CONSTRUCTION',
    title: 'Construction Works',
    desc: 'From commercial skyscrapers to residential complexes, our world-class engineering team delivers structural excellence on every project.',
    enterFrom: 'left',
  },
  {
    icon: Layers,
    color: '#3b82f6',
    label: 'DEVELOPMENT',
    title: 'Urban Development',
    desc: 'We specialize in land acquisition, zoning, and creating master-planned communities that redefine modern living and working.',
    enterFrom: 'bottom',
  },
  {
    icon: ShieldCheck,
    color: '#10b981',
    label: 'INVESTMENT',
    title: 'Secure Investments',
    desc: 'Our unique platform lets you invest directly into our projects like a stock market, with full transparency and quarterly returns.',
    enterFrom: 'right',
  },
];

const enterFromStyle = {
  left:   { opacity: 0, transform: 'translateX(-60px) scale(0.94)' },
  bottom: { opacity: 0, transform: 'translateY(60px)  scale(0.94)' },
  right:  { opacity: 0, transform: 'translateX(60px)  scale(0.94)' },
};

function ServicesSection() {
  const [headRef, headVisible] = useScrollReveal();
  const cardRefs = serviceCards.map(() => useScrollReveal());

  return (
    <section id="services" style={{ padding: '5rem 0 6rem' }}>
      <div className="container">

        {/* Animated heading */}
        <div
          ref={headRef}
          style={{
            textAlign: 'center',
            marginBottom: '3.5rem',
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <p style={{ color: '#fbbf24', fontWeight: 700, letterSpacing: '4px', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            What We Do
          </p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.1 }}>
            Our Core{' '}
            <span style={{ background: 'linear-gradient(to right, #fbbf24, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Services
            </span>
          </h2>
          <p className="text-muted" style={{ maxWidth: '500px', margin: '1rem auto 0', fontSize: '1rem' }}>
            Every service we offer is a building block of your long-term wealth.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.75rem',
        }}>
          {serviceCards.map((card, i) => {
            const [ref, visible] = cardRefs[i];
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                ref={ref}
                style={{
                  ...(visible ? { opacity: 1, transform: 'translate(0) scale(1)' } : enterFromStyle[card.enterFrom]),
                  transition: `opacity 0.7s ease ${i * 150}ms, transform 0.7s cubic-bezier(0.175,0.885,0.32,1.275) ${i * 150}ms`,
                  background: 'rgba(255,255,255,0.03)',
                  border: `1px solid rgba(255,255,255,0.08)`,
                  borderRadius: '20px',
                  padding: '2.5rem',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.border = `1px solid ${card.color}50`;
                  e.currentTarget.style.boxShadow = `0 0 40px ${card.color}18, 0 20px 60px rgba(0,0,0,0.4)`;
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.querySelector('.svc-icon').style.transform = 'scale(1.15) rotate(-6deg)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.querySelector('.svc-icon').style.transform = 'scale(1) rotate(0deg)';
                }}
              >
                {/* Corner glow */}
                <div style={{
                  position: 'absolute', top: 0, left: 0,
                  width: '140px', height: '140px',
                  background: `radial-gradient(circle, ${card.color}18 0%, transparent 70%)`,
                  pointerEvents: 'none',
                  transition: 'opacity 0.3s',
                }} />

                {/* Label chip */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center',
                  background: `${card.color}15`,
                  border: `1px solid ${card.color}35`,
                  color: card.color,
                  borderRadius: '30px',
                  padding: '4px 12px',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '2px',
                  marginBottom: '1.5rem',
                }}>
                  {card.label}
                </div>

                {/* Icon */}
                <div
                  className="svc-icon"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '68px', height: '68px',
                    borderRadius: '16px',
                    background: `${card.color}18`,
                    marginBottom: '1.5rem',
                    transition: 'transform 0.35s cubic-bezier(0.175,0.885,0.32,1.275)',
                  }}
                >
                  <Icon size={34} color={card.color} />
                </div>

                {/* Text */}
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc', marginBottom: '0.75rem' }}>{card.title}</h3>
                <p style={{ color: '#94a3b8', lineHeight: 1.75, fontSize: '0.97rem' }}>{card.desc}</p>

                {/* Bottom accent line */}
                <div style={{
                  position: 'absolute', bottom: 0, left: '2.5rem', right: '2.5rem',
                  height: '2px',
                  background: `linear-gradient(to right, transparent, ${card.color}60, transparent)`,
                  borderRadius: '2px',
                }} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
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
      <ServicesSection />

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
  );
}
