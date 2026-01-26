import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import TouristDashboard from './TouristDashboard';
import CoffeeOrder from './CoffeeOrder';
import DriverDashboard from './DriverDashboard';
import VacuumControl from './VacuumControl';

function App() {
  return (
    <Router>
      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>📱 Οθόνη Επιβάτη</Link>
        <Link to="/driver" style={styles.link}>👨‍✈️ Οδηγός</Link>
        <Link to="/vacuum" style={styles.link}>🧹 Σκούπα</Link>
      </nav>

      <div style={styles.container}>
        <Routes>
          <Route path="/" element={<TouristDashboard />} />         
          <Route path="/coffee" element={<CoffeeOrder />} />         
          <Route path="/driver" element={<DriverDashboard />} />
          <Route path="/vacuum" element={<VacuumControl />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'center',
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
  container: {
    minHeight: '100vh',
    background: '#f8f9fa',
    padding: '20px'
  }
};

export default App;