import { Link } from 'react-router-dom';
import { HardHat, Layers, ShieldCheck, ArrowRight, Sprout, Building2, TrendingUp, ChevronLeft, ChevronRight, MapPin, BarChart3, Award, Users } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import './Home.css';

/* ─── Scroll Reveal Hook ─────────────────────────────────────────────────────── */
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

/* ─── Carousel Data ──────────────────────────────────────────────────────────── */
const slides = [
  {
    id: 1,
    cards: [
      {
        icon: <Building2 size={40} color="#50C878" />,
        labelClass: 'construction',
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
        icon: <TrendingUp size={40} color="#2196F3" />,
        labelClass: 'investment',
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
        icon: <Building2 size={40} color="#50C878" />,
        labelClass: 'construction',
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
        icon: <TrendingUp size={40} color="#2196F3" />,
        labelClass: 'investment',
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
        icon: <Building2 size={40} color="#50C878" />,
        labelClass: 'construction',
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
        icon: <TrendingUp size={40} color="#2196F3" />,
        labelClass: 'investment',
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

/* ─── Success Stories Carousel ───────────────────────────────────────────────── */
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
        setCurrent(c => (c + 1) % slides.length);
      }, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [paused, current]);

  return (
    <section
      className="stories-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container stories-header">
        <p className="stories-tag">Track Record</p>
        <h2 className="stories-title">
          CLIENT SUCCESS{' '}
          <span className="stories-title-accent">STORIES</span>
        </h2>
        <p className="stories-subtitle">
          Explore how our integrated approach to construction and investment delivers exceptional, measurable value.
        </p>
      </div>

      <div className="carousel-viewport">
        <div className="carousel-track-outer">
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map(slide => (
              <div key={slide.id} className="carousel-slide">
                <div className="carousel-cards">
                  {slide.cards.map((card, i) => (
                    <div key={i} className="story-card">
                      <div className={`story-card-glow ${card.labelClass}`} />

                      <div className={`story-label ${card.labelClass}`}>{card.label}</div>

                      <div className="story-icon">{card.icon}</div>

                      <h3 className="story-title">{card.title}</h3>
                      <p className="story-subtitle">{card.subtitle}</p>
                      <p className="story-desc">{card.description}</p>

                      <ul className="story-stats">
                        {card.stats.map((s, si) => (
                          <li key={si} className="story-stat-item">
                            <span className="story-stat-icon">{s.icon}</span>
                            {s.text}
                          </li>
                        ))}
                      </ul>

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
        </div>

        <button className="carousel-btn prev" onClick={prev} aria-label="Previous slide">
          <ChevronLeft size={20} />
        </button>
        <button className="carousel-btn next" onClick={next} aria-label="Next slide">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Dots */}
      <div className="carousel-dots">
        <div className="carousel-dot-row">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`carousel-dot ${idx === current ? 'active' : ''}`}
            />
          ))}
        </div>
        <p className="carousel-dot-status">
          {current + 1} / {slides.length} — {paused ? 'Paused' : 'Auto-advancing every 5s'}
        </p>
      </div>
    </section>
  );
}

/* ─── Service Cards Data ─────────────────────────────────────────────────────── */
const serviceCards = [
  {
    icon: HardHat,
    color: '#50C878',
    colorGlow: 'rgba(80,200,120,0.18)',
    colorMid:  'rgba(80,200,120,0.6)',
    label: 'CONSTRUCTION',
    title: 'Construction Works',
    desc: 'From commercial skyscrapers to residential complexes, our world-class engineering team delivers structural excellence on every project.',
    enterFrom: 'left',
  },
  {
    icon: Layers,
    color: '#2196F3',
    colorGlow: 'rgba(33,150,243,0.18)',
    colorMid:  'rgba(33,150,243,0.6)',
    label: 'DEVELOPMENT',
    title: 'Urban Development',
    desc: 'We specialize in land acquisition, zoning, and creating master-planned communities that redefine modern living and working.',
    enterFrom: 'bottom',
  },
  {
    icon: ShieldCheck,
    color: '#4ECDC4',
    colorGlow: 'rgba(78,205,196,0.18)',
    colorMid:  'rgba(78,205,196,0.6)',
    label: 'INVESTMENT',
    title: 'Secure Investments',
    desc: 'Our unique platform lets you invest directly into our projects like a stock market, with full transparency and quarterly returns.',
    enterFrom: 'right',
  },
];

const enterFromStyle = {
  left:   { opacity: 0, transform: 'translateX(-60px) scale(0.94)' },
  bottom: { opacity: 0, transform: 'translateY(60px) scale(0.94)' },
  right:  { opacity: 0, transform: 'translateX(60px) scale(0.94)' },
};

/* ─── Services Section ───────────────────────────────────────────────────────── */
function ServicesSection() {
  const [headRef, headVisible] = useScrollReveal();
  const cardData = serviceCards.map(() => useScrollReveal());

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div
          ref={headRef}
          className="services-header"
          style={{
            opacity: headVisible ? 1 : 0,
            transform: headVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <p className="services-tag">What We Do</p>
          <h2 className="services-title">
            Our Core{' '}
            <span className="services-title-accent">Services</span>
          </h2>
          <p className="services-subtitle">
            Every service we offer is a building block of your long-term wealth.
          </p>
        </div>

        <div className="services-grid">
          {serviceCards.map((card, i) => {
            const [ref, visible] = cardData[i];
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                ref={ref}
                className="service-card"
                style={{
                  ...(visible ? { opacity: 1, transform: 'translate(0) scale(1)' } : enterFromStyle[card.enterFrom]),
                  transition: `opacity 0.7s ease ${i * 150}ms, transform 0.7s cubic-bezier(0.175,0.885,0.32,1.275) ${i * 150}ms`,
                  '--svc-color': card.color,
                  '--svc-color-glow': card.colorGlow,
                  '--svc-color-mid': card.colorMid,
                  '--svc-label-bg': `${card.color}15`,
                  '--svc-label-border': `${card.color}35`,
                  '--svc-icon-bg': `${card.color}18`,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.border = `1px solid ${card.color}50`;
                  e.currentTarget.style.boxShadow = `0 0 40px ${card.colorGlow}, 0 20px 60px rgba(0,0,0,0.4)`;
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.querySelector('.service-card-icon').style.transform = 'scale(1.15) rotate(-6deg)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = visible ? 'translate(0) scale(1)' : '';
                  e.currentTarget.querySelector('.service-card-icon').style.transform = 'scale(1) rotate(0deg)';
                }}
              >
                <div className="service-card-glow" />
                <div className="service-card-label">{card.label}</div>
                <div className="service-card-icon">
                  <Icon size={34} color={card.color} />
                </div>
                <h3 className="service-card-title">{card.title}</h3>
                <p className="service-card-desc">{card.desc}</p>
                <div className="service-card-accent" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Home Page ──────────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="animate-fade-in">

      {/* Hero */}
      <section className="hero-section">
        <div
          className="hero-bg animate-bg-zoom"
          style={{ backgroundImage: 'url(/bg.png)' }}
        />
        <div className="hero-overlay" />

        <div className="hero-content">
          <h1 className="hero-title animate-pop-in">
            <span className="hero-title-green">Green</span> is the{' '}
            <span className="hero-title-gold">New Gold!</span>
          </h1>
          <p className="hero-subtitle animate-pop-in delay-100">
            Invest in landscapes that grow in beauty, value, and long-term returns.
          </p>
          <div className="hero-actions animate-pop-in delay-200">
            <Link to="/portfolio" className="btn-liquid-gold">
              <Sprout size={24} /> View Portfolio
            </Link>
            <a href="#services" className="btn-gold-thread">
              Our Services
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <ServicesSection />

      {/* Client Stories Carousel */}
      <SuccessStoriesCarousel />

      {/* CTA */}
      <section className="container cta-section">
        <div className="cta-box glass-card">
          <div>
            <h2 className="cta-title">Ready to build your portfolio?</h2>
            <p className="cta-desc">
              Explore our real estate projects. Watch your capital grow quarter over quarter with full transparency and anytime withdrawals.
            </p>
          </div>
          <Link to="/portfolio" className="btn-emerald cta-btn">
            Get Started <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
