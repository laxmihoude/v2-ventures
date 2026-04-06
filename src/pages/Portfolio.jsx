import { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Home, Activity, TriangleAlert, Triangle, Square, Circle, Hexagon } from 'lucide-react';
import './Portfolio.css';

const MOCK_PROJECTS = [
  { id: 1, name: 'Azure Tech Park', location: 'Silicon Valley', apy: 18.2, risk: 'Medium', chartColor: '#00f3ff' },
  { id: 2, name: 'Evergreen Luxury Villas', location: 'Beverly Hills', apy: 24.0, risk: 'High', chartColor: '#00f3ff' },
];

const generateChartData = () => {
  return [
    { name: 'Jan', value: 0 },
    { name: 'Feb', value: 200 },
    { name: 'Mar', value: 450 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 1200 },
    { name: 'Jun', value: 1500 },
  ];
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
    <div className="portfolio-page animate-fade-in">
      
      {/* Horizontal Ticker */}
      <div className="ticker-container">
        <div className="ticker-track">
          {/* We repeat the items twice to create an infinite scroll illusion */}
          {[...Array(2)].map((_, i) => (
            <div key={`ticker-group-${i}`} className="flex items-center" style={{ gap: '3rem' }}>
              <div className="ticker-item"><Triangle size={16} /> SYSTEM STABLE</div>
              <div className="ticker-item"><Square size={16} /> DATA SYNCING</div>
              <div className="ticker-item"><Circle size={16} /> SECURITY ACTIVE</div>
              <div className="ticker-item"><Hexagon size={16} /> LATEST MARKET DATA</div>
              <div className="ticker-item"><Triangle size={16} viewBox="0 0 24 24" style={{ transform: 'rotate(180deg)' }} /> NODE UPLINK OK</div>
              <div className="ticker-item"><Square size={16} /> PROCESSING</div>
            </div>
          ))}
        </div>
      </div>

      <div className="container py-12" style={{ maxWidth: '1200px' }}>
        
        {/* Header */}
        <div className="flex items-center gap-2 mb-8">
          <TriangleAlert className="text-neon-orange" size={24} style={{ fill: '#ffaa00', color: '#000' }} />
          <h1 className="text-neon-blue" style={{ fontSize: '1.5rem', fontFamily: 'Outfit', letterSpacing: '1px' }}>V2 Ventures</h1>
        </div>
        
        <div className="flex flex-col gap-8 relative z-10">
          
          {/* Top Full-Width: Chart Panel */}
          <div className="sci-fi-card glow-border-blue chart-container w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.3)" 
                  tick={{fill: 'rgba(255,255,255,0.6)', fontSize: 11}}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.3)" 
                  tick={{fill: 'rgba(255,255,255,0.6)', fontSize: 11}}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 1500]}
                  ticks={[0, 650, 1300]}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(4, 18, 43, 0.9)', border: '1px solid rgba(255,170,0,0.5)', borderRadius: '8px' }}
                  itemStyle={{ color: '#ffaa00' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="url(#colorUv)" 
                  strokeWidth={3}
                  dot={{ fill: '#ffaa00', stroke: '#fff', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#fff', stroke: '#ffaa00' }}
                />
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ff8a00" />
                    <stop offset="100%" stopColor="#ffd000" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column: Project Cards */}
            <div className="flex flex-col gap-6">
              {MOCK_PROJECTS.map((proj) => (
                <div 
                  key={proj.id}
                  className={`sci-fi-card p-6 cursor-pointer ${selectedProject.id === proj.id ? 'glow-border-blue active' : ''}`}
                  style={{
                    border: selectedProject.id !== proj.id ? '1px solid rgba(255, 255, 255, 0.1)' : undefined,
                    padding: '1.5rem'
                  }}
                  onClick={() => setSelectedProject(proj)}
                >
                  <h3 className="card-title mb-2">{proj.name}</h3>
                  <p className="card-subtitle mb-8">{proj.location}</p>
                  
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-muted">Projected APY</span>
                    <span className="text-neon-blue" style={{ fontSize: '1.125rem' }}>+{proj.apy}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted">Risk Level</span>
                    <span style={{ color: proj.risk === 'High' ? '#ffaa00' : '#00f3ff', fontWeight: '600' }}>{proj.risk}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Invest Form */}
            <div className="flex flex-col gap-6">
              
              {/* Invest Panel */}
              <div className="sci-fi-card glow-border-orange p-6" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 className="card-title mb-2">Invest in Nova Residential Complex</h3>
                  <p className="card-subtitle mb-6 text-muted" style={{ fontSize: '0.8rem', lineHeight: '1.4' }}>
                    Minimum investment: $500. Withdrawals can be requested anytime with a 24-hour processing window.
                  </p>
                  
                  <form onSubmit={handleInvest} className="flex flex-col gap-4">
                    <div className="sci-fi-input-wrapper">
                      <span className="currency-symbol">$</span>
                      <input 
                        type="number" 
                        value={investAmount}
                        onChange={(e) => setInvestAmount(e.target.value)}
                        placeholder="0.00"
                        className="sci-fi-input"
                      />
                    </div>
                    <button type="submit" className="sci-fi-btn" style={{ width: '100%' }}>
                      Proceed
                    </button>
                  </form>
                </div>
                
                {/* Bottom Nav indicators inside card referencing the image's structure */}
                <div className="flex justify-center gap-8 mt-6 pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <div className="flex flex-col items-center gap-1 cursor-pointer text-muted hover:text-white transition-colors" style={{ fontSize: '0.75rem' }}>
                    <Home size={16} /> Home
                  </div>
                  <div className="flex flex-col items-center gap-1 text-neon-orange cursor-pointer" style={{ fontSize: '0.75rem' }}>
                    <Activity size={16} /> Portfolio
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
