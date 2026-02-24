import React, { useState } from 'react';
import { skillList } from './data'; // Note: updated variable name
import './App.css';

function App() {
  const [index, setIndex] = useState(0);
  const currentSkill = skillList[index];

  const nextSkill = () => {
    setIndex((prevIndex) => (prevIndex + 1) % skillList.length);
  };

  const prevSkill = () => {
    setIndex((prevIndex) => (prevIndex - 1 + skillList.length) % skillList.length);
  };

  return (
    <div className="App">
      <header>
        <h1>10 Things that Require Zero Talent</h1>
        <p>by Marcus Noel L. Capulong</p> {/* Updated with your name from the path */}
      </header>

      <main className="card">
        {/* Requirement 3, 4, 5: Using updated data keys */}
        <img src={currentSkill.url} alt={currentSkill.alt} />
        <h2>{currentSkill.thing}</h2>
        <p>{currentSkill.detail}</p>
        
        <div className="button-group">
          {/* Requirement 6: Navigation buttons */}
          <button onClick={prevSkill}>BACK</button>
          <button onClick={nextSkill}>NEXT</button>
        </div>
      </main>
    </div>
  );
}

export default App;