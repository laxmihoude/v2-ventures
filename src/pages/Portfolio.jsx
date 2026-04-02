import { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, RefreshCw, Wallet, Download } from 'lucide-react';

const MOCK_PROJECTS = [
  { id: 1, name: 'Nova Residential Complex', location: 'Downtown', apy: 12.5, risk: 'Low', status: 'In Progress', chartColor: '#fbbf24' },
  { id: 2, name: 'Azure Tech Park', location: 'Silicon Valley', apy: 18.2, risk: 'Medium', status: 'Foundation', chartColor: '#3b82f6' },
  { id: 3, name: 'Evergreen Luxury Villas', location: 'Beverly Hills', apy: 24.0, risk: 'High', status: 'Planning', chartColor: '#10b981' },
];

const generateChartData = () => {
  return Array.from({ length: 6 }, (_, i) => ({
    name: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i],
    value: 1000 + Math.random() * 500 + (i * 200)
  }));
};

export default function Portfolio() {
  const { balance, invest } = useUser();
  const [selectedProject, setSelectedProject] = useState(MOCK_PROJECTS[0]);
  const [investAmount, setInvestAmount] = useState('');
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    setChartData(generateChartData());
  }, [selectedProject]);

  const handleInvest = (e) => {
    e.preventDefault();
    const amount = parseFloat(investAmount);
    if (!amount || amount <= 0) return alert('Enter a valid amount');
    if (amount > balance) return alert('Insufficient funds');
    
    if (invest(selectedProject, amount)) {
      alert(`Successfully invested $${amount} in ${selectedProject.name}`);
      setInvestAmount('');
    }
  };

  return (
    <div className="container py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Real Estate Portfolio Exchange</h1>
          <p className="text-muted">Invest in premium construction projects with real-time tracking.</p>
        </div>
        <div className="glass-panel p-4 flex items-center gap-4" style={{ padding: '1rem 2rem' }}>
          <div className="flex border-r pe-4" style={{ paddingRight: '1rem', borderRight: '1px solid var(--border)' }}>
            <Wallet className="text-primary mr-2" style={{ marginRight: '0.5rem' }} />
            <div>
              <p className="text-sm text-muted" style={{ fontSize: '0.875rem' }}>Available Balance</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>${balance.toLocaleString()}</p>
            </div>
          </div>
          <button className="btn-outline text-sm" style={{ padding: '8px 16px', fontSize: '0.875rem' }}>
            Deposit Funds
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ display: 'grid' }}>
        
        {/* Project List */}
        <div className="flex flex-col gap-4">
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Available Projects</h2>
          {MOCK_PROJECTS.map((proj) => (
            <div 
              key={proj.id}
              className={`glass-panel p-6 cursor-pointer transition-all ${selectedProject.id === proj.id ? 'border-primary' : ''}`}
              style={{ 
                padding: '1.5rem', 
                border: selectedProject.id === proj.id ? '1px solid var(--primary)' : '1px solid var(--border)',
                transform: selectedProject.id === proj.id ? 'scale(1.02)' : 'none'
              }}
              onClick={() => setSelectedProject(proj)}
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>{proj.name}</h3>
              <p className="text-muted text-sm mb-4" style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>{proj.location}</p>
              
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted">Projected APY</span>
                <span className="text-positive font-bold" style={{ fontWeight: 700 }}>+{proj.apy}%</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted">Risk Level</span>
                <span>{proj.risk}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard/Chart Area */}
        <div className="lg:col-span-2 flex flex-col gap-6" style={{ gridColumn: 'span 2' }}>
          
          {/* Chart Panel */}
          <div className="glass-panel p-6" style={{ padding: '2rem' }}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 style={{ fontSize: '1.5rem' }}>{selectedProject.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-positive flex items-center gap-1" style={{ fontSize: '0.875rem' }}>
                    <TrendingUp size={16} /> +{selectedProject.apy}% 
                  </span>
                  <span className="text-muted" style={{ fontSize: '0.875rem' }}>Expected Growth (6 Months)</span>
                </div>
              </div>
              <span style={{ padding: '4px 12px', borderRadius: '16px', backgroundColor: 'rgba(251, 191, 36, 0.1)', color: 'var(--primary)', fontSize: '0.875rem' }}>
                {selectedProject.status}
              </span>
            </div>

            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: selectedProject.chartColor }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke={selectedProject.chartColor} 
                    strokeWidth={3}
                    dot={{ fill: selectedProject.chartColor, r: 4 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Action Panel */}
          <div className="glass-panel p-6 bg-gradient" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Invest in {selectedProject.name}</h3>
            <p className="text-muted text-sm mb-6" style={{ marginBottom: '1.5rem' }}>
              Minimum investment: $500. Withdrawals can be requested anytime with a 24-hour processing window.
            </p>
            
            <form onSubmit={handleInvest} className="flex flex-col md:flex-row gap-4">
              <div style={{ flex: 1, position: 'relative' }}>
                <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>$</span>
                <input 
                  type="number" 
                  value={investAmount}
                  onChange={(e) => setInvestAmount(e.target.value)}
                  placeholder="0.00"
                  style={{ 
                    width: '100%', 
                    padding: '12px 16px 12px 32px', 
                    borderRadius: '8px', 
                    border: '1px solid var(--border)', 
                    backgroundColor: 'rgba(15, 23, 42, 0.5)',
                    color: 'white',
                    fontSize: '1.125rem'
                  }}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ padding: '12px 32px', fontSize: '1.125rem' }}>
                Confirm Investment
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
