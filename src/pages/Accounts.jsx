import { useUser } from '../contexts/UserContext';
import { User, Shield, CreditCard, Activity, ChevronRight, Check } from 'lucide-react';
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import './Accounts.css';

const MOCK_CHART_DATA = Array.from({ length: 40 }, (_, i) => ({
  name: `Data ${i}`,
  value: Math.max(10, Math.random() * 500 + (i * 10) + (Math.sin(i / 2) * 200) + 100),
}));

export default function Accounts() {
  const { transactions } = useUser();

  return (
    <div className="accounts-page animate-fade-in py-12">
      <div className="container" style={{ maxWidth: '1200px' }}>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
          
          {/* Left Column: Profile Sidebar */}
          <div className="flex flex-col gap-6">
            <div className="glass-panel" style={{ padding: '2rem', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
              <div className="radar-bg"></div>
              
              <div className="flex items-center gap-4 relative z-10 mb-8" style={{ borderBottom: '1px solid rgba(0, 243, 255, 0.2)', paddingBottom: '1.5rem' }}>
                <div className="user-icon-circle">
                  <User size={28} color="#000" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontFamily: 'Outfit' }} className="text-white">John Investor</h3>
                  <p className="glow-cyan" style={{ fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase', marginTop: '4px' }}>Premium Member</p>
                </div>
              </div>

              <div className="flex flex-col gap-4 relative z-10">
                <button className="btn-sci-fi flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <Shield size={18} /> <span style={{ letterSpacing: '0.5px' }}>Security Settings</span>
                  </div>
                  <ChevronRight size={16} />
                </button>
                <button className="btn-sci-fi flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <CreditCard size={18} /> <span style={{ letterSpacing: '0.5px' }}>Bank Methods</span>
                  </div>
                  <Check size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Analytics & History */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* Active Investments Chart */}
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3 className="glow-magenta mb-6" style={{ fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'Outfit' }}>
                Active Investments
              </h3>
              
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_CHART_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="cyan-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#00f3ff" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#00f3ff" stopOpacity={0.1}/>
                      </linearGradient>
                      <linearGradient id="magenta-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#b500ff" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#b500ff" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" hide />
                    <YAxis stroke="rgba(0, 243, 255, 0.4)" tick={{ fill: 'rgba(0, 243, 255, 0.6)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ background: '#0b021d', border: '1px solid #b500ff', borderRadius: '4px' }}
                      itemStyle={{ color: '#00f3ff' }}
                      cursor={{ fill: 'rgba(0, 243, 255, 0.05)' }} 
                    />
                    <Bar dataKey="value" radius={[2, 2, 0, 0]} maxBarSize={12}>
                      {
                        MOCK_CHART_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={`url(#${index % 2 === 0 ? 'cyan' : 'magenta'}-gradient)`} />
                        ))
                      }
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Transaction History */}
            <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
              <h3 className="text-white mb-6" style={{ fontSize: '1.1rem', fontFamily: 'Outfit' }}>
                Transaction History
              </h3>
              
              {transactions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 opacity-50">
                   <p className="glow-cyan" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>No recent transactions.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-0" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                  {transactions.map(tx => (
                    <div key={tx.id} className="tx-row flex justify-between items-center py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div style={{ color: tx.type === 'INVESTMENT' ? '#b500ff' : '#00f3ff' }}>
                          <Activity size={18} />
                        </div>
                        <div>
                          <p style={{ fontWeight: 500, color: '#e2e8f0', fontSize: '0.95rem' }}>{tx.desc}</p>
                          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginTop: '2px' }}>{new Date(tx.date).toLocaleString()}</p>
                        </div>
                      </div>
                      <p style={{ fontWeight: 700, fontFamily: 'Outfit', fontSize: '1.1rem' }} className={tx.type === 'INVESTMENT' ? 'glow-magenta' : 'glow-cyan'}>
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
    </div>
  );
}
