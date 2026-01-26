import { useState, useEffect, useRef } from 'react';

export default function DriverDashboard() {
  // --- State για Φυσική Κίνηση ---
  const [speed, setSpeed] = useState(0);
  const [isAccelerating, setIsAccelerating] = useState(false);
  const [isBraking, setIsBraking] = useState(false);
  
  // --- State Οχήματος ---
  const [temperature, setTemperature] = useState(24);
  const [doorsOpen, setDoorsOpen] = useState(true);
  const [roofOpen, setRoofOpen] = useState(false);
  const [solarEnergy, setSolarEnergy] = useState(85);
  const [weather, setWeather] = useState('☀️ Ηλιόλουστος');
  const [alert, setAlert] = useState(null);

  // --- PHYSICS ENGINE: Τρέχει κάθε 50ms ---
  useEffect(() => {
    let interval;
    
    // Αν το λεωφορείο κινείται ή πατάμε πετάλ, τρέξε τη φυσική
    if (isAccelerating || isBraking || speed > 0) {
      interval = setInterval(() => {
        setSpeed((prevSpeed) => {
          let newSpeed = prevSpeed;

          // 1. Λογική Επιτάχυνσης
          if (isAccelerating) {
            if (doorsOpen) {
              // Ασφάλεια: Δεν γκαζώνει με ανοιχτές πόρτες
              return 0; 
            }
            newSpeed += 0.8; // Πόσο γρήγορα ανεβάζει στροφές
          } 
          // 2. Λογική Φρεναρίσματος
          else if (isBraking) {
            newSpeed -= 2.5; // Το φρένο είναι πιο δυνατό από το γκάζι
          } 
          // 3. Λογική Τριβής (Coasting - όταν αφήνεις το γκάζι)
          else {
            newSpeed -= 0.3; // Σιγά σιγά σταματάει μόνο του
          }

          // Όρια Ταχύτητας (0 - 120 km/h)
          if (newSpeed < 0) newSpeed = 0;
          if (newSpeed > 120) newSpeed = 120;

          return parseFloat(newSpeed.toFixed(1));
        });
      }, 50);
    }
    
    return () => clearInterval(interval);
  }, [isAccelerating, isBraking, speed, doorsOpen]);

  // --- Handlers για τα Κουμπιά (Mouse & Touch) ---
  const startGas = () => {
    if (doorsOpen) {
      setAlert('⛔ ΚΛΕΙΣΤΕ ΤΙΣ ΠΟΡΤΕΣ ΠΡΩΤΑ!');
      setTimeout(() => setAlert(null), 2000);
    } else {
      setIsAccelerating(true);
    }
  };
  const stopGas = () => setIsAccelerating(false);

  const startBrake = () => setIsBraking(true);
  const stopBrake = () => setIsBraking(false);

  // --- Λειτουργίες Κουμπιών ---
  const toggleDoors = () => {
    if (speed > 1) { // Αν κινείται έστω και λίγο
      setAlert('⚠️ Σταματήστε τελείως για να ανοίξετε πόρτες!');
      setTimeout(() => setAlert(null), 3000);
      return;
    }
    setDoorsOpen(!doorsOpen);
  };

  const toggleRoof = () => {
    if (weather.includes('Βροχή') && !roofOpen) {
      setAlert('⚠️ Προσοχή: Βρέχει! Ανοίγετε με ευθύνη σας.');
      setTimeout(() => setAlert(null), 4000);
    }
    setRoofOpen(!roofOpen);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>👨‍✈️ Smart Bus Control</h1>
        <div style={styles.statusIcons}>
           <span>{weather}</span>
           <span>🔋 {solarEnergy}%</span>
        </div>
      </header>
      
      {alert && <div style={styles.alertBox}>{alert}</div>}

      <div style={styles.dashboardGrid}>
        
        {/* 1. Κάρτα Οδήγησης (Realism Mode) */}
        <div style={styles.card}>
          <h3>🚌 Οδήγηση</h3>
          
          {/* Κοντέρ */}
          <div style={styles.speedometer}>
            <h1 style={{ 
              color: speed > 80 ? '#e74c3c' : '#2c3e50', 
              fontSize: '3.5rem',
              margin: '10px 0'
            }}>
              {Math.floor(speed)} <span style={{fontSize: '1rem'}}>km/h</span>
            </h1>
            {/* Μπάρα Ταχύτητας */}
            <div style={{ width: '100%', height: '10px', background: '#ecf0f1', borderRadius: '5px', overflow: 'hidden' }}>
               <div style={{ 
                 width: `${(speed / 120) * 100}%`, 
                 height: '100%', 
                 background: speed > 80 ? '#e74c3c' : '#2ecc71',
                 transition: 'width 0.1s linear' 
               }}></div>
            </div>
          </div>

          <div style={styles.pedalsGroup}>
            {/* ΠΕΤΑΛ ΓΚΑΖΙΟΥ */}
            <button 
              onMouseDown={startGas} 
              onMouseUp={stopGas}
              onMouseLeave={stopGas} // Αν βγει το ποντίκι από το κουμπί
              onTouchStart={startGas} // Για κινητά
              onTouchEnd={stopGas}
              style={{
                ...styles.pedalBtn, 
                backgroundColor: isAccelerating ? '#27ae60' : '#2ecc71',
                transform: isAccelerating ? 'scale(0.95)' : 'scale(1)'
              }}
            >
              💨 ΓΚΑΖΙ (Hold)
            </button>

            {/* ΠΕΤΑΛ ΦΡΕΝΟΥ */}
            <button 
              onMouseDown={startBrake} 
              onMouseUp={stopBrake}
              onMouseLeave={stopBrake}
              onTouchStart={startBrake}
              onTouchEnd={stopBrake}
              style={{
                ...styles.pedalBtn, 
                backgroundColor: isBraking ? '#c0392b' : '#e74c3c',
                transform: isBraking ? 'scale(0.95)' : 'scale(1)'
              }}
            >
              🛑 ΦΡΕΝΟ (Hold)
            </button>
          </div>

          <hr style={{ margin: '20px 0' }}/>
          
          <button 
            onClick={toggleDoors}
            style={{
              ...styles.actionBtn,
              backgroundColor: doorsOpen ? '#e74c3c' : '#34495e',
              opacity: speed > 0 ? 0.6 : 1
            }}
          >
            {doorsOpen ? '🚪 Κλείσιμο Πορτών' : '🔒 Άνοιγμα Πορτών'}
          </button>
        </div>

        {/* 2. Κάρτα Οροφής & Ενέργειας */}
        <div style={styles.card}>
          <h3>☀️ Οροφή & PV</h3>
          <div style={styles.solarDisplay}>
            <div>Παραγωγή: <strong>12.5 kW</strong></div>
            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: `${solarEnergy}%` }}></div>
            </div>
          </div>
          <button 
            onClick={toggleRoof}
            style={{
              ...styles.actionBtn,
              backgroundColor: roofOpen ? '#3498db' : '#34495e',
              marginTop: '20px'
            }}
          >
            {roofOpen ? '🔽 Κλείσιμο Οροφής' : '🔼 Άνοιγμα Οροφής'}
          </button>
        </div>

        {/* 3. Κλίμα */}
        <div style={styles.card}>
          <h3>❄️ Κλίμα</h3>
          <h1 style={{ color: temperature > 26 ? '#e67e22' : '#3498db' }}>{temperature}°C</h1>
          <div style={styles.tempControls}>
            <button onClick={() => setTemperature(t => t - 1)} style={styles.tempBtn}>❄️</button>
            <button onClick={() => setTemperature(t => t + 1)} style={styles.tempBtn}>🔥</button>
          </div>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: { padding: '20px', maxWidth: '900px', margin: 'auto', fontFamily: '"Poppins", sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '2px solid #ddd', paddingBottom: '10px' },
  statusIcons: { fontSize: '1.2rem', fontWeight: 'bold', color: '#2c3e50', display: 'flex', gap: '20px' },
  dashboardGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' },
  card: { background: 'white', padding: '25px', borderRadius: '15px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', textAlign: 'center' },
  alertBox: { backgroundColor: '#c0392b', color: 'white', padding: '15px', borderRadius: '8px', fontWeight: 'bold', textAlign: 'center', marginBottom: '20px', animation: 'pulse 1s infinite' },
  
  // Styles για τα πετάλια
  pedalsGroup: { display: 'flex', gap: '15px', marginTop: '20px' },
  pedalBtn: { 
    flex: 1, 
    padding: '20px 10px', 
    border: 'none', 
    borderRadius: '10px', 
    color: 'white', 
    fontWeight: 'bold', 
    cursor: 'pointer',
    boxShadow: '0 4px 0 rgba(0,0,0,0.2)', // 3D effect
    transition: 'all 0.1s'
  },
  
  actionBtn: { width: '100%', padding: '12px', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', transition: 'background 0.3s' },
  solarDisplay: { background: '#ecf0f1', padding: '10px', borderRadius: '8px', marginTop: '10px' },
  progressBar: { height: '10px', background: '#bdc3c7', borderRadius: '5px', overflow: 'hidden', marginTop: '5px' },
  progressFill: { height: '100%', background: '#f1c40f', transition: 'width 0.5s' },
  tempControls: { display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '10px' },
  tempBtn: { background: '#ecf0f1', border: 'none', padding: '10px 15px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.2rem' }
};