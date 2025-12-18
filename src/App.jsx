import React, { useState, useEffect } from 'react';
import Notebook from './components/Notebook';
import Rules from './components/Rules';

function App() {
  const [entries, setEntries] = useState([]);
  const [showRules, setShowRules] = useState(true);

  const addEntry = ({ name, cause }) => {
    const newEntry = {
      id: Date.now(),
      name,
      cause,
      timestamp: Date.now(),
      isDead: false,
      timeOfDeath: new Date(Date.now() + 10000).toLocaleTimeString() // Predicted time
    };
    setEntries(prev => [newEntry, ...prev]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setEntries(prevEntries =>
        prevEntries.map(entry => {
          if (!entry.isDead && Date.now() - entry.timestamp >= 10000) {
            return { ...entry, isDead: true };
          }
          return entry;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-red-900 selection:text-white">
      {showRules && <Rules onClose={() => setShowRules(false)} />}

      <div className="fixed top-4 right-4 z-40">
        <button
          onClick={() => setShowRules(true)}
          className="text-gray-600 hover:text-gray-400 font-gothic text-sm uppercase tracking-widest"
        >
          Rules
        </button>
      </div>

      <Notebook entries={entries} onAddEntry={addEntry} />
    </div>
  );
}

export default App;
