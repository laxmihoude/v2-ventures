import { useUser } from '../contexts/UserContext';
import { User, Shield, CreditCard, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';

export default function Accounts() {
  const { balance, investments, transactions, withdraw } = useUser();

  const totalInvested = investments.reduce((acc, inv) => acc + inv.currentValue, 0);
  const totalAssets = balance + totalInvested;

  return (
    <div className="container py-12 animate-fade-in">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Account Dashboard</h1>

      {/* Top Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" style={{ display: 'grid' }}>
        <div className="glass-panel p-6" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(30,41,59,0.9), rgba(59,130,246,0.1))' }}>
          <p className="text-muted" style={{ marginBottom: '0.5rem' }}>Total Assets Value</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }} className="text-gradient">${totalAssets.toLocaleString()}</h2>
        </div>
        
        <div className="glass-panel p-6" style={{ padding: '1.5rem' }}>
          <p className="text-muted" style={{ marginBottom: '0.5rem' }}>Available Cash</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>${balance.toLocaleString()}</h2>
        </div>

        <div className="glass-panel p-6" style={{ padding: '1.5rem' }}>
          <p className="text-muted" style={{ marginBottom: '0.5rem' }}>Active Investments</p>
          <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>${totalInvested.toLocaleString()}</h2>
          <p className="text-positive text-sm mt-2 flex items-center gap-1" style={{ marginTop: '0.5rem' }}>
            <ArrowUpRight size={16} /> +4.2% This Quarter
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ display: 'grid' }}>
        
        {/* Profile Sidebar */}
        <div className="glass-panel p-6 flex flex-col gap-6" style={{ padding: '2rem' }}>
          <div className="flex items-center gap-4 border-b pb-6" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={32} color="#000" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem' }}>John Investor</h3>
              <p className="text-muted text-sm">Premium Member</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button className="flex items-center gap-3 p-3 rounded" style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.05)' }}>
              <Shield className="text-primary" size={20} /> Security Settings
            </button>
            <button className="flex items-center gap-3 p-3 rounded" style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.05)' }}>
              <CreditCard className="text-primary" size={20} /> Bank Methods
            </button>
          </div>
        </div>

        {/* Portfolio & History */}
        <div className="lg:col-span-2 flex flex-col gap-8" style={{ gridColumn: 'span 2' }}>
          
          {/* Current Active Investments */}
          <div className="glass-panel p-6" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Active Investments</h3>
            
            {investments.length === 0 ? (
              <p className="text-muted text-center py-8" style={{ padding: '2rem 0', textAlign: 'center' }}>No active investments. Head to the portfolio to start.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {investments.map(inv => (
                  <div key={inv.id} className="flex justify-between items-center p-4 rounded" style={{ padding: '1rem', backgroundColor: 'rgba(15, 23, 42, 0.5)', border: '1px solid var(--border)' }}>
                    <div>
                      <h4 style={{ fontWeight: 600 }}>{inv.projectName}</h4>
                      <p className="text-muted text-sm flex items-center gap-1" style={{ marginTop: '0.25rem' }}>
                        <Clock size={14} /> Invested: {new Date(inv.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right flex items-center gap-6">
                      <div>
                        <p style={{ fontWeight: 700, fontSize: '1.125rem' }}>${inv.currentValue.toLocaleString()}</p>
                        <p className="text-positive text-sm text-right">Growth Active</p>
                      </div>
                      <button 
                        onClick={() => withdraw(inv.id)}
                        className="btn-outline text-sm" 
                        style={{ padding: '6px 12px', fontSize: '0.875rem' }}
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
          <div className="glass-panel p-6" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Transaction History</h3>
            
            {transactions.length === 0 ? (
              <p className="text-muted text-center py-8" style={{ padding: '2rem 0', textAlign: 'center' }}>No recent transactions.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {transactions.map(tx => (
                  <div key={tx.id} className="flex justify-between items-center py-3 border-b" style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="flex items-center gap-3">
                      <div style={{ padding: '8px', borderRadius: '50%', backgroundColor: tx.type === 'INVESTMENT' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)' }}>
                        {tx.type === 'INVESTMENT' ? <ArrowDownRight className="text-negative" size={20} /> : <ArrowUpRight className="text-positive" size={20} />}
                      </div>
                      <div>
                        <p style={{ fontWeight: 500 }}>{tx.desc}</p>
                        <p className="text-muted text-sm">{new Date(tx.date).toLocaleString()}</p>
                      </div>
                    </div>
                    <p style={{ fontWeight: 600 }} className={tx.type === 'INVESTMENT' ? 'text-negative' : 'text-positive'}>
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
