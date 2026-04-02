import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [balance, setBalance] = useState(50000); // Initial mock balance
  const [investments, setInvestments] = useState([]); // Array of investments
  const [transactions, setTransactions] = useState([]); // History

  const invest = (project, amount) => {
    if (amount > balance) return false;
    
    setBalance(prev => prev - amount);
    
    const newInvestment = {
      id: Date.now(),
      projectId: project.id,
      projectName: project.name,
      amount: amount,
      currentValue: amount,
      date: new Date().toISOString()
    };
    
    setInvestments([...investments, newInvestment]);
    
    setTransactions([{
      id: Date.now(),
      type: 'INVESTMENT',
      amount: amount,
      desc: `Invested in ${project.name}`,
      date: new Date().toISOString()
    }, ...transactions]);
    
    return true;
  };

  const withdraw = (investmentId) => {
    const inv = investments.find(i => i.id === investmentId);
    if (!inv) return;
    
    setBalance(prev => prev + inv.currentValue);
    setInvestments(investments.filter(i => i.id !== investmentId));
    
    setTransactions([{
      id: Date.now(),
      type: 'WITHDRAWAL',
      amount: inv.currentValue,
      desc: `Withdrew from ${inv.projectName}`,
      date: new Date().toISOString()
    }, ...transactions]);
  };

  return (
    <UserContext.Provider value={{ balance, investments, transactions, invest, withdraw }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
