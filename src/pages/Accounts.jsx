import { useUser } from '../contexts/UserContext';
import { User, Shield, CreditCard, ArrowUpRight, ArrowDownRight, Clock, TrendingUp, Wallet, Activity } from 'lucide-react';
import './Accounts.css';

export default function Accounts() {
  const { balance, investments, transactions, withdraw } = useUser();

  const totalInvested = investments.reduce((acc, inv) => acc + inv.currentValue, 0);
  const totalAssets = balance + totalInvested;
  const portfolioPct = totalAssets > 0 ? Math.round((totalInvested / totalAssets) * 100) : 0;

  return (
    <div className="container accounts-page animate-fade-in">

      {/* Page header */}
      <div className="accounts-header">
        <p className="accounts-tagline">Account Center</p>
        <h1 className="accounts-title">My Dashboard</h1>
        <p className="accounts-subtitle">Full overview of your assets, investments, and transaction history.</p>
      </div>

      {/* ── Top Metrics ── */}
      <div className="metrics-grid">

        {/* Total Assets */}
        <div className="metric-card primary">
          <div className="metric-card-header">
            <div className="metric-card-icon blue">
              <Activity size={16} color="var(--blue)" />
            </div>
            <span className="metric-card-label">Total Assets</span>
          </div>
          <p className="metric-card-value">${totalAssets.toLocaleString()}</p>
          <div className="metric-card-growth">
            <ArrowUpRight size={14} />
            +4.2% this quarter
          </div>
        </div>

        {/* Available Cash */}
        <div className="metric-card">
          <div className="metric-card-header">
            <div className="metric-card-icon emerald">
              <Wallet size={16} color="var(--emerald)" />
            </div>
            <span className="metric-card-label">Available Cash</span>
          </div>
          <p className="metric-card-value md">${balance.toLocaleString()}</p>
          <div className="metric-mini-bar">
            <div
              className="metric-mini-bar-fill emerald"
              style={{ width: `${100 - portfolioPct}%` }}
            />
          </div>
          <p className="metric-mini-note">{100 - portfolioPct}% of total assets</p>
        </div>

        {/* Active Investments */}
        <div className="metric-card">
          <div className="metric-card-header">
            <div className="metric-card-icon gold">
              <TrendingUp size={16} color="var(--gold)" />
            </div>
            <span className="metric-card-label">Invested</span>
          </div>
          <p className="metric-card-value md">${totalInvested.toLocaleString()}</p>
          <div className="metric-mini-bar">
            <div
              className="metric-mini-bar-fill gold"
              style={{ width: `${portfolioPct}%` }}
            />
          </div>
          <p className="metric-mini-note">{portfolioPct}% of total assets</p>
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div className="accounts-grid">

        {/* Sidebar */}
        <div className="accounts-sidebar">

          <div className="glass-card profile-card">
            <div className="profile-card-header">
              <div className="profile-avatar">
                <User size={28} color="#fff" />
              </div>
              <div>
                <h3 className="profile-name">John Investor</h3>
                <span className="badge badge-blue">Premium Member</span>
              </div>
            </div>

            {[
              { icon: Shield,     label: 'Security Settings', variant: 'blue',   color: 'var(--blue)'    },
              { icon: CreditCard, label: 'Bank Methods',      variant: 'emerald', color: 'var(--emerald)' },
            ].map(item => (
              <button key={item.label} className="profile-menu-btn">
                <div className={`profile-menu-icon ${item.variant}`}>
                  <item.icon size={15} color={item.color} />
                </div>
                {item.label}
              </button>
            ))}
          </div>

          {/* Allocation mini card */}
          <div className="glass-card allocation-card">
            <p className="allocation-card-title">Portfolio Allocation</p>
            <div className="allocation-bar">
              <div className="allocation-bar-inner">
                <div className="allocation-bar-invested" style={{ flex: portfolioPct }} />
                <div className="allocation-bar-cash"     style={{ flex: 100 - portfolioPct }} />
              </div>
            </div>
            <div className="allocation-legend">
              <div className="allocation-legend-item">
                <div className="allocation-dot blue" />
                <span className="allocation-legend-label">Invested {portfolioPct}%</span>
              </div>
              <div className="allocation-legend-item">
                <div className="allocation-dot cash" />
                <span className="allocation-legend-label">Cash {100 - portfolioPct}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="accounts-right">

          {/* Active Investments */}
          <div className="glass-card investments-panel">
            <h3 className="investments-panel-title">Active Investments</h3>

            {investments.length === 0 ? (
              <div className="investments-empty">
                <div className="investments-empty-icon">
                  <TrendingUp size={24} color="var(--text-dim)" />
                </div>
                <p className="investments-empty-primary">No active investments yet.</p>
                <p className="investments-empty-secondary">Head to Portfolio to start growing your wealth.</p>
              </div>
            ) : (
              <div className="investments-list">
                {investments.map(inv => (
                  <div key={inv.id} className="investment-row">
                    <div className="investment-row-left">
                      <h4 className="investment-row-name">{inv.projectName}</h4>
                      <div className="investment-row-date">
                        <Clock size={12} /> {new Date(inv.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="investment-row-right">
                      <div className="investment-row-value">
                        <p className="investment-row-amount">${inv.currentValue.toLocaleString()}</p>
                        <p className="investment-row-status">
                          <ArrowUpRight size={12} /> Growth Active
                        </p>
                      </div>
                      <button
                        onClick={() => withdraw(inv.id)}
                        className="btn-outline"
                        style={{ padding: '7px 14px', fontSize: '0.82rem', borderRadius: 10 }}
                      >
                        Withdraw
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Transaction History */}
          <div className="glass-card history-panel">
            <h3 className="history-panel-title">Transaction History</h3>

            {transactions.length === 0 ? (
              <p className="history-empty">No recent transactions.</p>
            ) : (
              <div className="history-list">
                {transactions.map(tx => (
                  <div key={tx.id} className="history-row">
                    <div className="history-row-left">
                      <div className={`history-row-icon ${tx.type === 'INVESTMENT' ? 'investment' : 'withdrawal'}`}>
                        {tx.type === 'INVESTMENT'
                          ? <ArrowDownRight size={18} color="var(--red)" />
                          : <ArrowUpRight size={18} color="var(--emerald)" />
                        }
                      </div>
                      <div>
                        <p className="history-row-desc">{tx.desc}</p>
                        <p className="history-row-time">{new Date(tx.date).toLocaleString()}</p>
                      </div>
                    </div>
                    <p className={`history-row-amount ${tx.type === 'INVESTMENT' ? 'investment' : 'withdrawal'}`}>
                      {tx.type === 'INVESTMENT' ? '-' : '+'}${tx.amount.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
