
import React, { useEffect, useState } from 'react';

function App() {
  const [stats, setStats] = useState({});
  const [countryCode, setCountryCode] = useState('');

  // Fetch stats from backend
  useEffect(() => {
    fetch('http://localhost:3000/get-stats')
      .then(response => response.json())
      .then(data => setStats(data));
  }, []);

  // Handle country code input change
  const handleCountryCodeChange = (event) => {
    setCountryCode(event.target.value);
  };

  // Update stats
  const updateStats = () => {
    fetch('http://localhost:3000/update-stats', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ country_code: countryCode }),
    })
      .then(response => response.json())
      .then(() => {
        // Refresh stats after updating
        fetch('http://localhost:3000/get-stats')
          .then(response => response.json())
          .then(data => setStats(data));
      });
  };

  return (
    <div>
      <h1>Website Visit Tracker</h1>
      <div>
        <input
          type="text"
          placeholder="Enter country code (e.g., US)"
          value={countryCode}
          onChange={handleCountryCodeChange}
        />
        <button onClick={updateStats}>Update Stats</button>
      </div>
      <div>
        <h2>Visit Statistics:</h2>
        <pre>{JSON.stringify(stats, null, 2)}</pre>
      </div>
    </div>
  );
}

export default App;
