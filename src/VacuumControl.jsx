import { useState } from 'react';

export default function VacuumControl() {
  const [seats, setSeats] = useState(Array(12).fill(0)); // 0: Βρώμικο, 1: Καθαρίζει, 2: Καθαρό, 3: Alert/Found
  const [notification, setNotification] = useState(null);
  
  // ΚΡΥΦΟ STATE: Το αντικείμενο που υπάρχει αλλά δεν το έχουμε βρει ακόμα
  const [hiddenItem, setHiddenItem] = useState(null); 
  
  // ΦΑΝΕΡΟ STATE: Το αντικείμενο που βρέθηκε
  const [foundItem, setFoundItem] = useState(null);

  const showNotification = (message, isAlert = false) => {
    setNotification({ message, isAlert });
    setTimeout(() => setNotification(null), isAlert ? 5000 : 3000);
  };

  // --- Λειτουργία 0: Προετοιμασία Σεναρίου (Για την παρουσίαση) ---
  const plantHiddenItem = () => {
    const randomIndex = Math.floor(Math.random() * 12);
    const items = ['🛂 Διαβατήριο', '👛 Πορτοφόλι', '🔑 Κλειδιά', '💍 Κόσμημα', '📱 Κινητό'];
    const randomItem = items[Math.floor(Math.random() * items.length)];

    setHiddenItem({ index: randomIndex, type: randomItem });
    setFoundItem(null); // Καθαρίζουμε προηγούμενα ευρήματα
    
    // Επαναφέρουμε τις θέσεις σε "Βρώμικες" για να έχει νόημα το σκούπισμα
    setSeats(Array(12).fill(0)); 
    
    showNotification("🕵️ Ένα αντικείμενο κρύφτηκε στο λεωφορείο! Ξεκινήστε καθαρισμό για να το βρείτε.", false);
  };

  // --- Λειτουργία Α (Manual Clean) ---
  const handleManualClean = (index) => {
    // Αν έχουμε ήδη βρει αντικείμενο εδώ, το μαζεύουμε
    if (seats[index] === 3) {
      showNotification(`🎒 Μαζέψατε το ${foundItem.type}!`, true);
      setFoundItem(null);
      setHiddenItem(null);
      
      // Η θέση γίνεται καθαρή
      const newSeats = [...seats];
      newSeats[index] = 2;
      setSeats(newSeats);
      return;
    }

    if (seats[index] === 2) return; // Αν είναι καθαρό, τέλος

    // ΕΛΕΓΧΟΣ: Υπάρχει κρυμμένο αντικείμενο εδώ;
    if (hiddenItem && hiddenItem.index === index) {
      // Εντοπισμός!
      const newSeats = [...seats];
      newSeats[index] = 3; // Status 3 = Alert
      setSeats(newSeats);
      setFoundItem(hiddenItem);
      showNotification(`🚨 ΒΡΕΘΗΚΕ: ${hiddenItem.type} κατά τον καθαρισμό!`, true);
      return; // Σταματάμε εδώ, δεν γίνεται "Καθαρό"
    }

    // Κανονικός Καθαρισμός (αν δεν υπάρχει αντικείμενο)
    const newSeats = [...seats];
    newSeats[index] = 1; // Καθαρίζει...
    setSeats(newSeats);

    setTimeout(() => {
      setSeats(prev => {
        // Αν στο ενδιάμεσο βρέθηκε κάτι (ακραία περίπτωση), μην το σβήσεις
        if (prev[index] === 3) return prev;
        
        const updated = [...prev];
        updated[index] = 2; // Έγινε Καθαρό
        return updated;
      });
    }, 1000);
  };

  // --- Λειτουργία Β (Σενάρια) ---
  const runScenario = (type) => {
    if (seats.includes(3)) {
      showNotification("⚠️ Υπάρχει εντοπισμένο αντικείμενο! Μαζέψτε το πρώτα.", true);
      return;
    }

    if (type === 'reset') {
      setSeats(Array(12).fill(0));
      setHiddenItem(null);
      setFoundItem(null);
      showNotification("🔄 Επαναφορά συστήματος.");
      return;
    }

    let message = "";
    if (type === 'full') message = "🚀 Πλήρης Καθαρισμός...";
    if (type === 'quick') message = "⚡ Γρήγορο Σκούπισμα...";
    showNotification(message);

    // Προσομοίωση "Scanning" όλου του χώρου
    const indicesToClean = type === 'full' 
      ? [0,1,2,3,4,5,6,7,8,9,10,11] 
      : [0,2,4,6,8,10];

    // Εφαρμόζουμε την αλλαγή
    setSeats(prev => {
      const nextSeats = [...prev];
      
      indicesToClean.forEach(i => {
         // Αν πέσουμε πάνω στο κρυμμένο αντικείμενο
         if (hiddenItem && hiddenItem.index === i) {
           nextSeats[i] = 3; // ALERT
           setFoundItem(hiddenItem);
           // Ειδοποίηση με καθυστέρηση για να φανεί ρεαλιστικό
           setTimeout(() => showNotification(`🚨 ΤΟ ΡΟΜΠΟΤ ΒΡΗΚΕ ${hiddenItem.type} στη θέση ${i+1}!`, true), 800);
         } else {
           nextSeats[i] = 1; // Καθαρίζει
         }
      });
      return nextSeats;
    });

    // Ολοκλήρωση καθαρισμού (μόνο για όσα δεν έχουν αντικείμενο)
    setTimeout(() => {
      setSeats(prev => prev.map(s => s === 1 ? 2 : s));
      // Αν δεν βρέθηκε τίποτα, βγάλε μήνυμα ολοκλήρωσης
      if (!hiddenItem || !indicesToClean.includes(hiddenItem.index)) {
         showNotification("✨ Ολοκληρώθηκε!");
      }
    }, 2000);
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      {notification && (
        <div 
          className="custom-notification" 
          style={{ backgroundColor: notification.isAlert ? '#e74c3c' : '#27ae60' }}
        >
          {notification.message}
        </div>
      )}

      <h1>🤖 Έλεγχος Σκούπας</h1>
      <p style={{ marginBottom: '20px', color: '#7f8c8d' }}>
        Υβριδική Διεπαφή & Ανίχνευση Αντικειμένων
      </p>

      {/* --- Κουμπιά Ελέγχου --- */}
      <div className="scenarios-container">
        <h3>⚡ Λειτουργίες</h3>
        <div className="scenario-buttons">
          <button className="scenario-btn full" onClick={() => runScenario('full')}>
            🧹 Πλήρης
          </button>
          <button className="scenario-btn quick" onClick={() => runScenario('quick')}>
            🏃 Γρήγορο
          </button>
          
          {/* Κουμπί Simulation (Setup) */}
          <button className="scenario-btn scan" onClick={plantHiddenItem} title="Προετοιμασία σεναρίου εύρεσης">
            🕵️ Κρύψε Αντικείμενο (Demo)
          </button>
          
          <button className="scenario-btn reset" onClick={() => runScenario('reset')}>
            🔄 Reset
          </button>
        </div>
      </div>

      <hr style={{ margin: '30px 0', border: '1px solid #ddd' }} />

      {/* --- Οπτικός Χάρτης --- */}
      <div style={styles.busContainer}>
        <div style={styles.driverSeat}>👮 Οδηγός</div>
        
        <div style={styles.seatsGrid}>
          {seats.map((status, index) => {
            const isAlert = status === 3; // Αν βρέθηκε αντικείμενο

            return (
              <div 
                key={index} 
                onClick={() => handleManualClean(index)}
                style={{
                  ...styles.seat,
                  backgroundColor: isAlert 
                    ? '#e74c3c' 
                    : (status === 0 ? '#bdc3c7' : (status === 1 ? '#f39c12' : '#2ecc71')),
                  cursor: 'pointer',
                  transform: (status === 1 || isAlert) ? 'scale(1.05)' : 'scale(1)',
                  boxShadow: isAlert ? '0 0 15px #e74c3c' : 'none',
                  border: isAlert ? '2px solid red' : '2px solid rgba(0,0,0,0.1)'
                }}
              >
                {isAlert ? (
                   <span style={{ fontSize: '1.5rem' }}>🚨</span>
                ) : (
                   status === 0 ? '💺' : (status === 1 ? '⚙️' : '✨')
                )}
                
                <br/>
                <small style={{ fontWeight: isAlert ? 'bold' : 'normal', color: isAlert ? 'white' : 'inherit' }}>
                  {isAlert && foundItem ? foundItem.type.split(' ')[0] : `Θέση ${index + 1}`}
                </small>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '15px', fontSize: '0.9rem' }}>
        <span>💺 Βρώμικο</span>
        <span style={{ color: '#f39c12' }}>⚙️ Καθαρίζει</span>
        <span style={{ color: '#2ecc71' }}>✨ Καθαρό</span>
        <span style={{ color: '#e74c3c', fontWeight: 'bold' }}>🚨 Ευρήματα</span>
      </div>
    </div>
  );
}

const styles = {
  busContainer: {
    border: '4px solid #2c3e50',
    borderRadius: '30px',
    padding: '30px',
    maxWidth: '350px',
    margin: '0 auto',
    backgroundColor: '#ecf0f1',
    boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
  },
  driverSeat: {
    backgroundColor: '#34495e',
    color: 'white',
    padding: '10px',
    borderRadius: '8px',
    marginBottom: '30px',
    width: '80px',
    fontWeight: 'bold'
  },
  seatsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
    columnGap: '50px'
  },
  seat: {
    padding: '15px',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    minHeight: '60px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  }
};