import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function TouristDashboard() {
  const [activeTab, setActiveTab] = useState('view'); // 'view' ή 'guide'
  const [selectedLandmark, setSelectedLandmark] = useState(null); // Ποιο αξιοθέατο βλέπουμε αναλυτικά

  // Δεδομένα Αξιοθέατων
  const landmarks = [
    { 
      id: 1, 
      name: '🏛️ Παρθενώνας', 
      dist: '500m', 
      shortInfo: 'Ο εμβληματικός ναός της Ακρόπολης.',
      fullInfo: 'Ο Παρθενώνας είναι ναός αφιερωμένος στη θεά Αθηνά, προστάτιδα της πόλης της Αθήνας. Κατασκευάστηκε τον 5ο αιώνα π.Χ. και αποτελεί το λαμπρότερο μνημείο της Αθηναϊκής πολιτείας και τον κολοφώνα του Δωρικού ρυθμού.'
    },
    { 
      id: 2, 
      name: '🏟️ Καλλιμάρμαρο', 
      dist: '1.2km', 
      shortInfo: 'Το στάδιο των πρώτων σύγχρονων Ολυμπιακών Αγώνων.',
      fullInfo: 'Το Παναθηναϊκό Στάδιο είναι ένα διαχρονικό πολιτιστικό σύμβολο. Είναι το μοναδικό στάδιο στον κόσμο κατασκευασμένο εξ ολοκλήρου από μάρμαρο. Εδώ αναβίωσαν οι Ολυμπιακοί Αγώνες το 1896.'
    },
    { 
      id: 3, 
      name: '🌳 Εθνικός Κήπος', 
      dist: '200m', 
      shortInfo: 'Πνεύμονας πρασίνου στην καρδιά της Αθήνας.',
      fullInfo: 'Ο Εθνικός Κήπος είναι ένα δημόσιο πάρκο 155 στρεμμάτων στο κέντρο της Αθήνας. Φιλοξενεί εκατοντάδες είδη δέντρων, φυτών, καθώς και λιμνούλες με πάπιες και έναν μικρό ζωολογικό κήπο.'
    }
  ];

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h2>👋 Καλώς ήρθατε!</h2>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#bdc3c7' }}>Smart Bus WiFi: Connected 📶</p>
        </div>
        <div style={styles.weatherWidget}>☀️ 28°C Αθήνα</div>
      </div>

      {/* Κεντρικό Περιεχόμενο */}
      <div style={styles.mainContent}>
        
        {/* Αριστερά: Sidebar */}
        <div style={styles.sidebar}>
          <button 
            style={{...styles.menuBtn, background: activeTab === 'view' ? '#e74c3c' : '#34495e'}}
            onClick={() => { setActiveTab('view'); setSelectedLandmark(null); }}
          >
            📷 Θέα Οδηγού
          </button>
          
          <button 
            style={{...styles.menuBtn, background: activeTab === 'guide' ? '#e74c3c' : '#34495e'}}
            onClick={() => setActiveTab('guide')}
          >
            🏛️ Ξενάγηση (GPS)
          </button>

          <Link to="/coffee" style={styles.coffeeLink}>
            ☕ Παραγγελία Online
          </Link>
        </div>

        {/* Δεξιά: Display Area */}
        <div style={styles.displayArea}>
          
          {/* ΛΕΙΤΟΥΡΓΙΑ 1: ΘΕΑ ΟΔΗΓΟΥ */}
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

          {/* ΛΕΙΤΟΥΡΓΙΑ 2: ΞΕΝΑΓΗΣΗ */}
          {activeTab === 'guide' && (
            <div style={styles.guideContainer}>
              
              {/* Αν ΔΕΝ έχουμε επιλέξει αξιοθέατο -> Δείξε Λίστα */}
              {!selectedLandmark ? (
                <>
                  <h3>📍 Κοντινά Αξιοθέατα</h3>
                  <p style={{ fontSize: '0.8rem', marginBottom: '15px' }}>Επιλέξτε ένα για περισσότερες πληροφορίες:</p>
                  <div style={styles.landmarkList}>
                    {landmarks.map(land => (
                      <div 
                        key={land.id} 
                        style={styles.cardClickable}
                        onClick={() => setSelectedLandmark(land)}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '1.1rem' }}>{land.name}</strong>
                          <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>{land.dist}</span>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: '#7f8c8d', margin: '5px 0' }}>{land.shortInfo}</p>
                        <small style={{ color: '#3498db', fontWeight: 'bold' }}>👆 Πατήστε για info</small>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                // Αν ΕΧΟΥΜΕ επιλέξει αξιοθέατο -> Δείξε Λεπτομέρειες (Χωρίς Χάρτη/Εικόνα)
                <div style={styles.detailView}>
                  <button style={styles.backBtn} onClick={() => setSelectedLandmark(null)}>🔙 Επιστροφή στη λίστα</button>
                  
                  <h2 style={{ marginTop: '10px', borderBottom: '2px solid #e74c3c', paddingBottom: '10px' }}>
                    {selectedLandmark.name}
                  </h2>
                  
                  {/* Μόνο το κείμενο πλέον */}
                  <div style={styles.infoBox}>
                    <p>{selectedLandmark.fullInfo}</p>
                  </div>
                </div>
              )}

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
    background: '#2c3e50',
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
  weatherWidget: { fontSize: '1.2rem', fontWeight: 'bold' },
  mainContent: { display: 'flex', gap: '20px', height: '400px' },
  sidebar: { flex: '1', display: 'flex', flexDirection: 'column', gap: '15px' },
  menuBtn: {
    padding: '15px', border: 'none', color: 'white', borderRadius: '10px',
    cursor: 'pointer', textAlign: 'left', fontSize: '1rem', transition: 'all 0.3s'
  },
  coffeeLink: {
    marginTop: 'auto', padding: '20px', background: '#f1c40f', color: '#2c3e50',
    textAlign: 'center', borderRadius: '10px', textDecoration: 'none',
    fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 4px 0 #d35400'
  },
  displayArea: {
    flex: '2', background: '#ecf0f1', borderRadius: '15px', color: '#2c3e50',
    padding: '20px', overflowY: 'auto', position: 'relative'
  },
  liveFeed: {
    height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center',
    alignItems: 'center', background: '#bdc3c7', borderRadius: '10px', position: 'relative'
  },
  liveBadge: {
    position: 'absolute', top: '10px', right: '10px', background: 'red', color: 'white',
    padding: '5px 10px', borderRadius: '5px', fontSize: '0.8rem', fontWeight: 'bold', animation: 'pulse 2s infinite'
  },
  roadSimulation: { fontSize: '3rem', textAlign: 'center', animation: 'bounce 1s infinite alternate' },
  
  // Styles για τη Λίστα
  guideContainer: { textAlign: 'left', height: '100%' },
  landmarkList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  cardClickable: {
    background: 'white', padding: '15px', borderRadius: '10px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)', cursor: 'pointer', transition: 'transform 0.2s, background 0.2s'
  },
  
  // Styles για τη Λεπτομερή Προβολή
  detailView: { display: 'flex', flexDirection: 'column', gap: '15px', height: '100%' },
  backBtn: { alignSelf: 'flex-start', background: 'none', border: 'none', color: '#2980b9', cursor: 'pointer', fontSize: '1rem', padding: 0, fontWeight: 'bold' },
  infoBox: { background: 'white', padding: '20px', borderRadius: '10px', lineHeight: '1.8', fontSize: '1.1rem' }
};