import { useState, useEffect, useRef, useCallback } from 'react';
import { useUser } from '../contexts/UserContext';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import {
  TrendingUp, Wallet, MapPin, Shield, Zap, BarChart3,
  X, ChevronRight, Building2, Cpu, Leaf, CheckCircle2,
  Info, ArrowUpRight, ArrowDownRight, Flame
} from 'lucide-react';
import './Portfolio.css';

/* ─── Mock Data ─────────────────────────────────────────────────────────────── */
const MOCK_PROJECTS = [
  {
    id: 1,
    name: 'Nova Residential Complex',
    location: 'Downtown Metro',
    apy: 12.5,
    minInvest: 500,
    risk: 'Low',
    riskLevel: 0.25,
    status: 'In Progress',
    completion: 68,
    chartColor: '#50C878',
    glowColor: 'rgba(80,200,120,0.25)',
    borderColor: 'rgba(80,200,120,0.35)',
    icon: Building2,
    tag: 'badge-emerald',
    remaining: 32,
    entryPrice: 1000,
    currentVal: 1125,
    forecastExit: 1380,
    description: 'A 38-floor luxury residential tower with LEED Platinum certification and full smart-home integration.',
  },
  {
    id: 2,
    name: 'Azure Tech Park',
    location: 'Silicon Valley',
    apy: 18.2,
    minInvest: 1000,
    risk: 'Medium',
    riskLevel: 0.55,
    status: 'Foundation',
    completion: 22,
    chartColor: '#2196F3',
    glowColor: 'rgba(33,150,243,0.25)',
    borderColor: 'rgba(33,150,243,0.35)',
    icon: Cpu,
    tag: 'badge-blue',
    remaining: 15,
    entryPrice: 1000,
    currentVal: 1182,
    forecastExit: 1650,
    description: 'Next-gen tech campus connecting 12 enterprise tenants with fiber backbone & co-working ecosystems.',
  },
  {
    id: 3,
    name: 'Evergreen Luxury Villas',
    location: 'Beverly Hills',
    apy: 24.0,
    minInvest: 2500,
    risk: 'High',
    riskLevel: 0.85,
    status: 'Planning',
    completion: 8,
    chartColor: '#8B5CF6',
    glowColor: 'rgba(139,92,246,0.25)',
    borderColor: 'rgba(139,92,246,0.35)',
    icon: Leaf,
    tag: 'badge-gold',
    remaining: 61,
    entryPrice: 1000,
    currentVal: 1240,
    forecastExit: 2100,
    description: 'Ultra-premium off-grid villas with 100% solar power, generating outstanding pre-sale ROI quarterly.',
  },
];

const generateChartData = (proj) => {
  const base = proj.entryPrice;
  return [
    { month: 'Jan', value: base },
    { month: 'Feb', value: base + 40  + Math.random() * 30 },
    { month: 'Mar', value: base + 90  + Math.random() * 40 },
    { month: 'Apr', value: base + 160 + Math.random() * 50 },
    { month: 'May', value: proj.currentVal - 20 + Math.random() * 15 },
    { month: 'Jun', value: proj.currentVal },
  ];
};

/* ─── Risk Meter ─────────────────────────────────────────────────────────────── */
function RiskMeter({ level, label }) {
  const pct = Math.round(level * 100);
  const rightPct = `${100 - pct}%`;
  const color = level < 0.4 ? '#50C878' : level < 0.7 ? '#F1C40F' : '#FF4757';
  return (
    <div className="risk-meter-wrapper">
      <div className="risk-meter-header">
        <span className="risk-meter-label">Risk Level</span>
        <span className="risk-meter-value" style={{ color }}>{label}</span>
      </div>
      <div className="risk-meter">
        <div className="risk-meter-fill" style={{ width: rightPct }} />
        <div style={{
          position: 'absolute',
          left: `calc(${pct}% - 5px)`,
          top: '-3px',
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: color,
          border: '2px solid var(--bg-base)',
          boxShadow: `0 0 8px ${color}`,
        }} />
      </div>
    </div>
  );
}

/* ─── Custom Tooltip ─────────────────────────────────────────────────────────── */
function CustomTooltip({ active, payload, label, proj }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-month">{label}</p>
      <div className="chart-tooltip-rows">
        <div className="chart-tooltip-row">
          <span className="chart-tooltip-key">Current Valuation</span>
          <span className="chart-tooltip-val" style={{ color: proj.chartColor }}>${payload[0]?.value?.toFixed(0)}</span>
        </div>
        <div className="chart-tooltip-row">
          <span className="chart-tooltip-key">Entry Price</span>
          <span className="chart-tooltip-val entry">${proj.entryPrice}</span>
        </div>
        <div className="chart-tooltip-row">
          <span className="chart-tooltip-key">Forecast Exit</span>
          <span className="chart-tooltip-val forecast">${proj.forecastExit}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Confetti ───────────────────────────────────────────────────────────────── */
function Confetti({ show }) {
  if (!show) return null;
  const colors = ['#50C878', '#2196F3', '#F1C40F', '#8B5CF6', '#FF4757', '#4ECDC4'];
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 40}%`,
    color: colors[i % colors.length],
    delay: `${Math.random() * 0.6}s`,
    size: 6 + Math.random() * 8,
    rotate: Math.random() * 360,
    round: Math.random() > 0.5,
  }));

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', borderRadius: 'inherit' }}>
      {particles.map(p => (
        <div
          key={p.id}
          className="confetti-particle"
          style={{
            left: p.left,
            top: p.top,
            background: p.color,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            transform: `rotate(${p.rotate}deg)`,
            borderRadius: p.round ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
}

/* ─── Success Modal ──────────────────────────────────────────────────────────── */
function SuccessModal({ project, amount, onClose }) {
  const [showConfetti, setShowConfetti] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 1800);
    return () => clearTimeout(t);
  }, []);
  const expectedReturn = ((amount * project.apy) / 100 / 2).toFixed(2);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box success-modal" style={{ textAlign: 'center', boxShadow: '0 30px 80px rgba(0,0,0,0.7), 0 0 60px rgba(80,200,120,0.25)' }}>
        <Confetti show={showConfetti} />
        <div className="success-modal-icon">
          <CheckCircle2 size={40} color="#50C878" />
        </div>
        <p className="success-modal-tag">Investment Confirmed</p>
        <h2 className="success-modal-title">You're In! 🎉</h2>
        <p className="success-modal-desc">
          <strong style={{ color: 'var(--text-main)' }}>${parseFloat(amount).toLocaleString()}</strong> invested in{' '}
          <strong style={{ color: 'var(--emerald)' }}>{project.name}</strong>
        </p>
        <div className="success-modal-stats">
          <div>
            <p className="success-stat-label">Projected APY</p>
            <p className="success-stat-value emerald">+{project.apy}%</p>
          </div>
          <div>
            <p className="success-stat-label">Expected Return (6mo)</p>
            <p className="success-stat-value gold">+${expectedReturn}</p>
          </div>
        </div>
        <button className="btn-emerald w-full" style={{ justifyContent: 'center', borderRadius: 14, width: '100%' }} onClick={onClose}>
          Continue Investing
        </button>
      </div>
    </div>
  );
}

/* ─── Investment Modal ───────────────────────────────────────────────────────── */
function InvestModal({ project, balance, onClose, onConfirm }) {
  const [amount, setAmount] = useState(project.minInvest);
  const max = Math.min(balance, 50000);
  const expectedReturn = ((amount * project.apy) / 100 / 2).toFixed(2);
  const riskColor = project.riskLevel < 0.4 ? 'var(--emerald)' : project.riskLevel < 0.7 ? '#F1C40F' : 'var(--red)';

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" style={{ '--card-color': project.chartColor }}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={16} />
        </button>

        <span className={`badge ${project.tag} invest-modal-badge`}>{project.risk} Risk</span>
        <h2 className="invest-modal-title">Invest in Project</h2>
        <p className="invest-modal-project">{project.name}</p>

        <div className="invest-modal-stats">
          {[
            { label: 'Projected APY', value: `+${project.apy}%`, color: 'var(--emerald)' },
            { label: 'Min. Investment', value: `$${project.minInvest.toLocaleString()}`, color: 'var(--blue)' },
            { label: 'Risk', value: project.risk, color: riskColor },
          ].map(s => (
            <div key={s.label} className="invest-stat-box">
              <p className="invest-stat-label">{s.label}</p>
              <p className="invest-stat-value" style={{ color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Slider */}
        <div className="invest-slider-section">
          <div className="invest-slider-header">
            <label className="invest-slider-label">Investment Amount</label>
            <span className="invest-slider-amount">${amount.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min={project.minInvest}
            max={max}
            step={100}
            value={amount}
            onChange={e => setAmount(Number(e.target.value))}
            style={{ width: '100%', accentColor: project.chartColor }}
          />
          <div className="invest-slider-limits">
            <span className="invest-slider-min">Min ${project.minInvest.toLocaleString()}</span>
            <span className="invest-slider-max">Max ${max.toLocaleString()}</span>
          </div>
        </div>

        {/* Return calculator */}
        <div className="invest-calculator">
          <div className="invest-calculator-left">
            <p className="invest-return-label">Expected Return after 6 months</p>
            <p className="invest-return-value">+${expectedReturn}</p>
          </div>
          <div className="invest-calculator-icon">
            <ArrowUpRight size={20} color="var(--emerald)" />
          </div>
        </div>

        {/* Balance */}
        <div className="invest-balance-row">
          <span className="invest-balance-label">Your Available Balance</span>
          <span className={`invest-balance-value ${amount > balance ? 'insufficient' : 'ok'}`}>
            ${balance.toLocaleString()}
          </span>
        </div>

        <div className="invest-modal-actions">
          <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-emerald"
            style={{ flex: 2, justifyContent: 'center', opacity: amount > balance ? 0.5 : 1 }}
            disabled={amount > balance}
            onClick={() => onConfirm(amount)}
          >
            <CheckCircle2 size={18} /> Confirm Investment
          </button>
        </div>
        {amount > balance && (
          <p className="invest-error-msg">⚠ Insufficient balance</p>
        )}
      </div>
    </div>
  );
}

/* ─── Urgency Toast ──────────────────────────────────────────────────────────── */
function UrgencyToast({ proj, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 8000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  return (
    <div className="toast toast-urgency">
      <div className="toast-urgency-icon">
        <Flame size={18} color="#FF4757" />
      </div>
      <div style={{ flex: 1 }}>
        <p className="toast-urgency-title">Only {proj.remaining}% remaining!</p>
        <p className="toast-urgency-body">{proj.name}</p>
      </div>
      <button className="toast-dismiss-btn" onClick={onDismiss}>
        <X size={14} />
      </button>
    </div>
  );
}

/* ─── Balance Hero Card ──────────────────────────────────────────────────────── */
function BalanceCard({ balance }) {
  const profitLoss = ((balance - 25000) / 25000 * 100).toFixed(1);
  const isPos = profitLoss >= 0;
  return (
    <div className="balance-card">
      <div className="balance-card-orb" />
      <div className="balance-card-header">
        <div className="balance-card-icon">
          <Wallet size={18} color="#2196F3" />
        </div>
        <span className="balance-card-label">Available Balance</span>
      </div>
      <p className="balance-card-amount">${balance.toLocaleString()}</p>
      <div className="balance-card-pnl">
        {isPos
          ? <ArrowUpRight size={15} color="var(--emerald)" />
          : <ArrowDownRight size={15} color="var(--red)" />
        }
        <span className={`balance-pnl-value ${isPos ? 'positive' : 'negative'}`}>
          {isPos ? '+' : ''}{profitLoss}%
        </span>
        <span className="balance-pnl-label">vs. initial deposit</span>
      </div>
    </div>
  );
}

/* ─── Project Card ───────────────────────────────────────────────────────────── */
function ProjectCard({ proj, isSelected, onClick }) {
  const Icon = proj.icon;
  return (
    <div
      className={`project-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
      style={{
        '--card-color': proj.chartColor,
        '--card-border': proj.borderColor,
        '--card-glow': proj.glowColor,
        '--progress': `${proj.completion}%`,
      }}
    >
      <div className="project-card-header">
        <div className="project-card-icon">
          <Icon size={22} color={proj.chartColor} />
        </div>
        <span className={`badge ${proj.tag}`}>{proj.risk}</span>
      </div>

      <h3 className="project-card-name">{proj.name}</h3>
      <div className="project-card-location">
        <MapPin size={12} color="var(--text-dim)" />
        <span className="project-card-location-text">{proj.location}</span>
      </div>

      <div className="project-card-tags">
        <div className="info-tag" style={{ flex: 1 }}>
          <BarChart3 size={12} color={proj.chartColor} />
          <span className="project-card-apy">+{proj.apy}% APY</span>
        </div>
        <div className="info-tag" style={{ flex: 1 }}>
          <Zap size={12} color="var(--text-muted)" />
          <span>${proj.minInvest.toLocaleString()} min</span>
        </div>
      </div>

      <RiskMeter level={proj.riskLevel} label={proj.risk} />

      <div className="project-progress">
        <div className="project-progress-header">
          <span className="project-progress-label">Completion</span>
          <span className="project-progress-value">{proj.completion}%</span>
        </div>
        <div className="project-progress-track">
          <div className="project-progress-fill" />
        </div>
      </div>
    </div>
  );
}

/* ─── Main Portfolio Page ─────────────────────────────────────────────────────── */
export default function Portfolio() {
  const { balance, invest } = useUser();
  const [selectedProject, setSelectedProject] = useState(MOCK_PROJECTS[0]);
  const [chartData, setChartData] = useState([]);
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const t = setTimeout(() => {
      setToasts([{ id: Date.now(), proj: MOCK_PROJECTS[1] }]);
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setChartData(generateChartData(selectedProject));
  }, [selectedProject]);

  const handleInvestConfirm = useCallback((amount) => {
    if (invest(selectedProject, amount)) {
      setShowInvestModal(false);
      setSuccessData({ project: selectedProject, amount });
      setShowSuccessModal(true);
    }
  }, [selectedProject, invest]);

  const dismissToast = useCallback((id) => {
    setToasts(t => t.filter(x => x.id !== id));
  }, []);

  return (
    <div className="container portfolio-page animate-fade-in">

      {/* Header */}
      <div className="portfolio-header">
        <div>
          <p className="portfolio-tagline">Real Estate Exchange</p>
          <h1 className="portfolio-title">Investment Dashboard</h1>
          <p className="portfolio-subtitle">Track, invest, and grow your real estate portfolio in real time.</p>
        </div>
        <BalanceCard balance={balance} />
      </div>

      {/* Main Grid */}
      <div className="portfolio-grid">

        {/* Left: Project List */}
        <div className="projects-column">
          <h2 className="projects-label">Available Projects</h2>
          {MOCK_PROJECTS.map(proj => (
            <ProjectCard
              key={proj.id}
              proj={proj}
              isSelected={selectedProject.id === proj.id}
              onClick={() => setSelectedProject(proj)}
            />
          ))}
        </div>

        {/* Right: Chart + Action */}
        <div
          className="dashboard-column"
          style={{
            '--card-color': selectedProject.chartColor,
            '--card-border': selectedProject.borderColor,
            '--card-glow': selectedProject.glowColor,
          }}
        >
          {/* Chart Panel */}
          <div className="glass-card chart-panel">
            <div className="chart-panel-header">
              <div className="chart-header-left">
                <div className="chart-title-row">
                  <h2 className="chart-title">{selectedProject.name}</h2>
                  <div className="live-indicator">
                    <span className="live-dot" />
                    <span className="live-indicator-text">LIVE</span>
                  </div>
                </div>
                <div className="chart-header-meta">
                  <span className="chart-header-apy">
                    <TrendingUp size={15} /> +{selectedProject.apy}% APY
                  </span>
                  <span className="chart-header-period">6-Month Forecast</span>
                </div>
              </div>
              <div className="chart-header-right">
                <div className="info-tag">
                  <Shield size={12} color={selectedProject.chartColor} />
                  {selectedProject.risk} Risk
                </div>
                <div className="chart-status-pill">{selectedProject.status}</div>
              </div>
            </div>

            {/* Stat mini-cards */}
            <div className="chart-stat-cards">
              {[
                { label: 'Entry Price',      value: `$${selectedProject.entryPrice}`,  color: 'var(--text-muted)' },
                { label: 'Current Value',    value: `$${selectedProject.currentVal}`,  color: selectedProject.chartColor },
                { label: 'Forecast Exit',    value: `$${selectedProject.forecastExit}`,color: '#F1C40F' },
              ].map(s => (
                <div key={s.label} className="chart-stat-card">
                  <p className="chart-stat-label">{s.label}</p>
                  <p className="chart-stat-value" style={{ color: s.color }}>{s.value}</p>
                </div>
              ))}
            </div>

            {/* Area Chart */}
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`grad-${selectedProject.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%"   stopColor={selectedProject.chartColor} stopOpacity={0.35} />
                      <stop offset="100%" stopColor={selectedProject.chartColor} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    stroke="var(--text-dim)"
                    tick={{ fill: 'var(--text-muted)', fontSize: 12, fontFamily: 'Inter' }}
                    axisLine={{ stroke: 'var(--border)' }}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="var(--text-dim)"
                    tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'Inter' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={v => `$${v}`}
                  />
                  <Tooltip content={<CustomTooltip proj={selectedProject} />} />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke={selectedProject.chartColor}
                    strokeWidth={3}
                    fill={`url(#grad-${selectedProject.id})`}
                    dot={{ fill: selectedProject.chartColor, r: 4, strokeWidth: 0 }}
                    activeDot={{
                      r: 8,
                      fill: selectedProject.chartColor,
                      stroke: 'var(--bg-base)',
                      strokeWidth: 2,
                      filter: `drop-shadow(0 0 8px ${selectedProject.chartColor})`,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-footer">
              <span className="live-dot" style={{ width: 10, height: 10 }} />
              <span className="chart-footer-label">Real-time tracking active</span>
            </div>
          </div>

          {/* Action Panel */}
          <div className="glass-card action-panel">
            <h3 className="action-panel-title">
              Invest in <span className="action-panel-name">{selectedProject.name}</span>
            </h3>
            <p className="action-panel-desc">
              Minimum investment: ${selectedProject.minInvest.toLocaleString()}. Withdrawals processed within 24 hours.
            </p>

            <div className="action-info-box">
              <Info size={16} color="var(--blue)" style={{ flexShrink: 0, marginTop: 2 }} />
              <p className="action-info-text">{selectedProject.description}</p>
            </div>

            <div className="action-btns">
              <button
                className="btn-emerald"
                style={{ flex: 1, justifyContent: 'center', fontSize: '1rem' }}
                onClick={() => setShowInvestModal(true)}
              >
                <TrendingUp size={18} /> Invest Now
              </button>
              <button className="btn-outline" style={{ padding: '14px 20px' }}>
                Details <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showInvestModal && (
        <InvestModal
          project={selectedProject}
          balance={balance}
          onClose={() => setShowInvestModal(false)}
          onConfirm={handleInvestConfirm}
        />
      )}
      {showSuccessModal && successData && (
        <SuccessModal
          project={successData.project}
          amount={successData.amount}
          onClose={() => setShowSuccessModal(false)}
        />
      )}

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map(t => (
          <UrgencyToast key={t.id} proj={t.proj} onDismiss={() => dismissToast(t.id)} />
        ))}
      </div>
    </div>
  );
}
