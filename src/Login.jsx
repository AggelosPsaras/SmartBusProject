import { useState } from 'react';

export default function Login({ onLogin }) {
  const [showPin, setShowPin] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleAdminLogin = () => {
    if (pin === '1234') {
      onLogin('admin'); // Επιτυχής είσοδος ως Οδηγός
    } else {
      setError('❌ Λάθος PIN');
      setPin('');
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={{ color: 'white', marginBottom: '40px' }}>🚌 Smart City Bus System</h1>
      
      {!showPin ? (
        // ΟΘΟΝΗ ΕΠΙΛΟΓΗΣ ΡΟΛΟΥ
        <div style={styles.cardsContainer}>
          {/* Κάρτα Επιβάτη */}
          <div style={styles.card} onClick={() => onLogin('passenger')}>
            <div style={{ fontSize: '4rem' }}>☕</div>
            <h2>Είμαι Επιβάτης</h2>
            <p>Παραγγελίες, Θέα, Αξιοθέατα</p>
          </div>

          {/* Κάρτα Οδηγού */}
          <div style={{...styles.card, border: '2px solid #e74c3c'}} onClick={() => setShowPin(true)}>
            <div style={{ fontSize: '4rem' }}>👨‍✈️</div>
            <h2>Είμαι Οδηγός</h2>
            <p>Πίνακας Ελέγχου, Σκούπα, Ασφάλεια</p>
          </div>
        </div>
      ) : (
        // ΟΘΟΝΗ PIN (Μόνο για Admin)
        <div style={styles.pinContainer}>
          <h2>🔐 Απαιτείται Κωδικός Ασφαλείας</h2>
          <input 
            type="password" 
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Εισάγετε PIN (1234)"
            style={styles.input}
          />
          {error && <p style={{ color: '#e74c3c', fontWeight: 'bold' }}>{error}</p>}
          
          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button style={styles.backBtn} onClick={() => setShowPin(false)}>🔙 Πίσω</button>
            <button style={styles.loginBtn} onClick={handleAdminLogin}>Είσοδος</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    height: '100vh',
    background: 'linear-gradient(135deg, #2c3e50, #000000)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: '"Poppins", sans-serif'
  },
  cardsContainer: {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  card: {
    background: 'rgba(255, 255, 255, 0.95)',
    padding: '40px',
    borderRadius: '20px',
    textAlign: 'center',
    cursor: 'pointer',
    width: '250px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 10px 20px rgba(0,0,0,0.3)'
  },
  pinContainer: {
    background: 'white',
    padding: '40px',
    borderRadius: '20px',
    textAlign: 'center',
    width: '350px'
  },
  input: {
    padding: '15px',
    fontSize: '1.2rem',
    borderRadius: '10px',
    border: '2px solid #bdc3c7',
    width: '80%',
    textAlign: 'center',
    marginTop: '10px'
  },
  loginBtn: {
    padding: '10px 20px',
    background: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    flex: 1
  },
  backBtn: {
    padding: '10px 20px',
    background: '#7f8c8d',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    flex: 1
  }
}; 