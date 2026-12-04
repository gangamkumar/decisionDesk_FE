import { createContext, useContext, useState } from 'react';

const DecisionContext = createContext();

const EMPTY_DECISION = {
  id: '',
  title: '',
  description: '',
  category: '',
  options: [],
  criteria: [
  { id: 1, name: 'Price', type: 'Cost / Price', weight: 40 },
  { id: 2, name: 'Quality', type: 'Quality', weight: 35 },
  { id: 3, name: 'Performance', type: 'Performance', weight: 25 },
],
  ratings: {},
};

export const DecisionProvider = ({ children }) => {

const [currentDecision, setCurrentDecision] = useState(EMPTY_DECISION);
  const [savedDecisions, setSavedDecisions] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem('savedDecisions')) || [];
  } catch {
    return [];
  }
});

  const [results, setResults] = useState(null);

  const getCurrentResults = () => results;

  return (
    <DecisionContext.Provider
      value={{
        currentDecision,
        setCurrentDecision,
        savedDecisions,
        setSavedDecisions,
        results,
        setResults,
        getCurrentResults,
      }}
    >
      {children}
    </DecisionContext.Provider>
  );
};

export const useDecision = () => {
  const context = useContext(DecisionContext);
  if (!context) {
    throw new Error('useDecision must be used within a DecisionProvider');
  }
  return context;
};
