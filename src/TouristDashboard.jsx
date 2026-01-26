import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function TouristDashboard() {
  const [activeTab, setActiveTab] = useState('view'); // 'view' ή 'guide'

  // Δεδομένα Αξιοθέατων (Simulated GPS Data)
  const landmarks = [
    { id: 1, name: '🏛️ Παρθενώνας', dist: '500m', info: 'Ο ναός του Παρθενώνα στην Ακρόπολη...' },
    { id: 2, name: '🏟️ Καλλιμάρμαρο', dist: '1.2km', info: 'Το στάδιο των πρώτων σύγχρονων Ολυμπιακών Αγώνων...' },
    { id: 3, name: '🌳 Εθνικός Κήπος', dist: '200m', info: 'Πνεύμονας πρασίνου στην καρδιά της Αθήνας.' }
  ];

  return (
    <div style={styles.container}>
      {/* Header της Οθόνης */}
      <div style={styles.header}>
        <div>
          <h2>👋 Καλώς ήρθατε!</h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#bdc3c7' }}>Smart Bus WiFi: Connected 📶</p>
        </div>
        <div style={styles.weatherWidget}>☀️ 28°C Αθήνα</div>
      </div>

      {/* Κεντρικό Περιεχόμενο */}
      <div style={styles.mainContent}>
        
        {/* Αριστερά: Επιλογές & Καφές */}
        <div style={styles.sidebar}>
          <button 
            style={{...styles.menuBtn, background: activeTab === 'view' ? '#e74c3c' : '#34495e'}}
            onClick={() => setActiveTab('view')}
          >
            📷 Θέα Οδηγού
          </button>
          
          <button 
            style={{...styles.menuBtn, background: activeTab === 'guide' ? '#e74c3c' : '#34495e'}}
            onClick={() => setActiveTab('guide')}
          >
            🏛️ Ξενάγηση (GPS)
          </button>

          {/* Κουμπί που σε πάει στην οθόνη του ΚΑΦΕ που φτιάξαμε πριν */}
          <Link to="/coffee" style={styles.coffeeLink}>
            ☕ Παραγγελία Online
          </Link>
        </div>

        {/* Δεξιά: Η Οθόνη Προβολής */}
        <div style={styles.displayArea}>
          
          {/* ΛΕΙΤΟΥΡΓΙΑ 1: ΘΕΑ ΟΔΗΓΟΥ  */}
          {activeTab === 'view' && (
            <div style={styles.liveFeed}>
              <div style={styles.liveBadge}>🔴 LIVE CAM</div>
              <div style={styles.roadSimulation}>
                🛣️ <br/>
                (Προσομοίωση Δρόμου)
                <br/>
                🚐💨
              </div>
              <p style={{ marginTop: '15px' }}>Απολαύστε τη διαδρομή ανεμπόδιστα!</p>
            </div>
          )}

          {/* ΛΕΙΤΟΥΡΓΙΑ 2: ΞΕΝΑΓΗΣΗ  */}
          {activeTab === 'guide' && (
            <div style={styles.guideContainer}>
              <h3>📍 Κοντινά Αξιοθέατα</h3>
              <div style={styles.landmarkList}>
                {landmarks.map(land => (
                  <div key={land.id} style={styles.card}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{land.name}</strong>
                      <span style={{ color: '#e74c3c' }}>{land.dist}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>{land.info}</p>
                    <button style={styles.audioBtn}>🎧 Ακρόαση</button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    background: '#2c3e50', // Σκούρο πλαίσιο (Tablet look)
    borderRadius: '20px',
    padding: '20px',
    color: 'white',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    minHeight: '500px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #7f8c8d',
    paddingBottom: '15px',
    marginBottom: '20px'
  },
  weatherWidget: {
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  mainContent: {
    display: 'flex',
    gap: '20px',
    height: '400px' // Σταθερό ύψος
  },
  sidebar: {
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  menuBtn: {
    padding: '15px',
    border: 'none',
    color: 'white',
    borderRadius: '10px',
    cursor: 'pointer',
    textAlign: 'left',
    fontSize: '1rem',
    transition: 'all 0.3s'
  },
  coffeeLink: {
    marginTop: 'auto', // Το σπρώχνει κάτω
    padding: '20px',
    background: '#f1c40f', // Κίτρινο για να ξεχωρίζει
    color: '#2c3e50',
    textAlign: 'center',
    borderRadius: '10px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    boxShadow: '0 4px 0 #d35400'
  },
  displayArea: {
    flex: '2',
    background: '#ecf0f1', // Ανοιχτόχρωμη οθόνη
    borderRadius: '15px',
    color: '#2c3e50',
    padding: '20px',
    overflowY: 'auto',
    position: 'relative'
  },
  liveFeed: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#bdc3c7',
    borderRadius: '10px',
    position: 'relative'
  },
  liveBadge: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    background: 'red',
    color: 'white',
    padding: '5px 10px',
    borderRadius: '5px',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    animation: 'pulse 2s infinite'
  },
  roadSimulation: {
    fontSize: '3rem',
    textAlign: 'center',
    animation: 'bounce 1s infinite alternate' // Απλό εφέ κίνησης
  },
  guideContainer: {
    textAlign: 'left'
  },
  landmarkList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  card: {
    background: 'white',
    padding: '15px',
    borderRadius: '10px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  audioBtn: {
    background: '#3498db',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '15px',
    cursor: 'pointer',
    marginTop: '5px',
    fontSize: '0.8rem'
  }
};