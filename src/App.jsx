import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import TouristDashboard from './TouristDashboard';
import CoffeeOrder from './CoffeeOrder';
import DriverDashboard from './DriverDashboard';
import VacuumControl from './VacuumControl';
import Login from './Login'; // Import το νέο αρχείο

function App() {
  // State: 'null' (δεν έχει μπει), 'passenger' ή 'admin'
  const [userRole, setUserRole] = useState(null);

  // Αν δεν έχει συνδεθεί κανείς, δείξε την οθόνη Login
  if (!userRole) {
    return <Login onLogin={(role) => setUserRole(role)} />;
  }

  // Λειτουργία Logout
  const handleLogout = () => {
    setUserRole(null);
  };

  return (
    <Router>
      <nav style={styles.nav}>
        {/* Κουμπιά που βλέπουν ΟΛΟΙ */}
        <Link to="/" style={styles.link}>📱 Home</Link>
        
        {/* Κουμπιά που βλέπει ΜΟΝΟ ο ADMIN (Οδηγός) */}
        {userRole === 'admin' && (
          <>
            <Link to="/driver" style={{...styles.link, color: '#f1c40f'}}>👨‍✈️ Οδηγός</Link>
            <Link to="/vacuum" style={{...styles.link, color: '#f1c40f'}}>🧹 Σκούπα</Link>
          </>
        )}

        {/* Κουμπί Εξόδου (Δεξιά μεριά) */}
        <button onClick={handleLogout} style={styles.logoutBtn}>
          🚪 Έξοδος ({userRole === 'admin' ? 'Οδηγός' : 'Επιβάτης'})
        </button>
      </nav>

      <div style={styles.container}>
        <Routes>
          {/* ΟΛΟΙ έχουν πρόσβαση στο Tablet του Επιβάτη */}
          <Route path="/" element={<TouristDashboard />} />
          <Route path="/coffee" element={<CoffeeOrder />} />
          
          {/* Προστασία Διαδρομών: Αν μπει επιβάτης και γράψει /driver στο URL, τον πετάει έξω */}
          <Route 
            path="/driver" 
            element={userRole === 'admin' ? <DriverDashboard /> : <Navigate to="/" />} 
          />
          <Route 
            path="/vacuum" 
            element={userRole === 'admin' ? <VacuumControl /> : <Navigate to="/" />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'center', // Κεντράρισμα των Links
    alignItems: 'center',
    gap: '30px',
    background: '#2c3e50',
    padding: '15px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  link: {
    color: '#ecf0f1',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 'bold',
    fontFamily: '"Poppins", sans-serif',
    textTransform: 'uppercase'
  },
  logoutBtn: {
    position: 'absolute', // Το βάζουμε τέρμα δεξιά
    right: '20px',
    background: '#c0392b',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  container: {
    minHeight: '100vh',
    background: '#f8f9fa',
    padding: '20px'
  }
};

export default App;