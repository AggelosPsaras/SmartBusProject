import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Λίστα Συνεργαζόμενων Καφετεριών (Simulated Data)
const PARTNER_SHOPS = [
  { id: 1, name: 'Coffee Island', rating: '4.8⭐', time: '10-15\'' },
  { id: 2, name: 'Gregorys', rating: '4.6⭐', time: '5-10\'' },
  { id: 3, name: 'Starbucks', rating: '4.7⭐', time: '15-20\'' },
  { id: 4, name: 'Everest', rating: '4.5⭐', time: '5-10\'' },
];

// Οι επόμενες στάσεις του λεωφορείου (για την παράδοση)
const BUS_STOPS = ['Σύνταγμα', 'Ακρόπολη', 'Θησείο', 'Μοναστηράκι', 'Ομόνοια'];

const MENU_ITEMS = [
  { id: 'freddo', name: 'Freddo Espresso', price: 2.50, icon: '☕' },
  { id: 'cappuccino', name: 'Cappuccino', price: 2.50, icon: '🥛' },
  { id: 'juice', name: 'Φυσικός Χυμός', price: 3.00, icon: '🍊' },
  { id: 'water', name: 'Νερό (500ml)', price: 0.50, icon: '💧' },
  { id: 'toast', name: 'Τοστ (Γαλοπούλα-Τυρί)', price: 2.00, icon: '🥪' },
  { id: 'muffin', name: 'Muffin Σοκολάτας', price: 2.30, icon: '🧁' },
  { id: 'croissant', name: 'Κρουασάν Βουτύρου', price: 1.50, icon: '🥐' },
];

export default function CoffeeOrder() {
  // State
  const [step, setStep] = useState(0); // 0: Shops, 1: Menu, ...
  const [selectedShop, setSelectedShop] = useState(null); // Ποιο μαγαζί διαλέξαμε
  const [deliveryStop, setDeliveryStop] = useState(''); // Πού θα παραδοθεί
  
  const [currentItem, setCurrentItem] = useState(null); 
  const [cart, setCart] = useState([]); 
  const [isProcessing, setIsProcessing] = useState(false);
  
  const navigate = useNavigate();

  // --- Logic ---

  const addToCart = () => {
    setCart([...cart, { ...currentItem, cartId: Date.now() }]);
    setStep(1); // Πίσω στο μενού
    setCurrentItem(null);
  };

  const removeFromCart = (idToRemove) => {
    setCart(cart.filter(item => item.cartId !== idToRemove));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  const handleCardPayment = () => {
    setIsProcessing(true);
    
    // Επιλογή τυχαίας στάσης για παράδοση (Προσομοίωση GPS)
    const randomStop = BUS_STOPS[Math.floor(Math.random() * BUS_STOPS.length)];
    setDeliveryStop(randomStop);

    setTimeout(() => {
      setIsProcessing(false);
      setStep(6); // Πάμε στην οθόνη Επιτυχίας/Παράδοσης
      
      // Αυτόματη επιστροφή μετά από 6 δευτερόλεπτα
      setTimeout(() => navigate('/'), 6000);
    }, 2000);
  };

  // --- Βήματα UI ---

  // ΒΗΜΑ 0: ΕΠΙΛΟΓΗ ΣΥΝΕΡΓΑΤΗ (ΚΑΙΝΟΥΡΓΙΟ)
  const renderShops = () => (
    <div className="step-container">
      <h2>🏪 Επιλέξτε Κατάστημα</h2>
      <p style={{ fontSize: '0.9rem', color: '#7f8c8d', marginBottom: '20px' }}>
        Οι παραγγελίες παραδίδονται στην επόμενη στάση.
      </p>
      
      <div className="grid-buttons menu-grid">
        {PARTNER_SHOPS.map((shop) => (
          <button 
            key={shop.id} 
            onClick={() => { setSelectedShop(shop); setStep(1); }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', background: 'white', color: '#2c3e50', border: '2px solid #ecf0f1' }}
          >
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{shop.name}</span>
            <small>⭐ {shop.rating} | 🕒 {shop.time}</small>
          </button>
        ))}
      </div>
      <button className="back-btn" onClick={() => navigate('/')}>🏠 Επιστροφή</button>
    </div>
  );

  // ΒΗΜΑ 1: ΚΑΤΑΛΟΓΟΣ
  const renderMenu = () => (
    <div className="step-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <div style={{textAlign: 'left'}}>
          <h2 style={{margin:0}}>📜 Menu</h2>
          <small style={{color: '#7f8c8d'}}>από <strong>{selectedShop?.name}</strong></small>
        </div>
        
        {cart.length > 0 && (
          <button className="cart-badge-btn" onClick={() => setStep(5)}>
            🛒 {cart.length} ({getTotalPrice()}€)
          </button>
        )}
      </div>

      <div className="grid-buttons menu-grid">
        {MENU_ITEMS.map((item) => (
          <button 
            key={item.id} 
            onClick={() => {
              if (['water', 'toast', 'muffin', 'croissant', 'juice'].includes(item.id)) {
                setCurrentItem({ ...item, size: '-', sugar: '-' });
                setStep(4);
              } else {
                setCurrentItem({ ...item });
                setStep(2);
              }
            }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}
          >
            <span style={{ fontSize: '2rem' }}>{item.icon}</span>
            <span>{item.name}</span>
            <small style={{ color: '#f1c40f' }}>{item.price.toFixed(2)}€</small>
          </button>
        ))}
      </div>
      
      {/* ΑΦΑΙΡΕΘΗΚΕ ΤΟ ΚΟΥΜΠΙ ΦΩΝΗΤΙΚΗΣ ΕΝΤΟΛΗΣ */}
      
      <button className="back-btn" onClick={() => { setStep(0); setCart([]); }}>🔙 Αλλαγή Καταστήματος</button>
    </div>
  );

  // ΒΗΜΑ 2: ΜΕΓΕΘΟΣ
  const renderSize = () => (
    <div className="step-container">
      <h2>📏 Μέγεθος</h2>
      <div className="grid-buttons">
        <button onClick={() => { setCurrentItem({...currentItem, size: 'Medium'}); setStep(3); }}>Medium</button>
        <button onClick={() => { setCurrentItem({...currentItem, size: 'Large (+0.50€)', price: currentItem.price + 0.5}); setStep(3); }}>Large (+0.50€)</button>
      </div>
      <button className="back-btn" onClick={() => setStep(1)}>🔙 Πίσω</button>
    </div>
  );

  // ΒΗΜΑ 3: ΖΑΧΑΡΗ
  const renderSugar = () => (
    <div className="step-container">
      <h2>🍬 Ζάχαρη;</h2>
      <div className="grid-buttons">
        <button onClick={() => { setCurrentItem({...currentItem, sugar: 'Σκέτος'}); setStep(4); }}>Σκέτος</button>
        <button onClick={() => { setCurrentItem({...currentItem, sugar: 'Μέτριος'}); setStep(4); }}>Μέτριος</button>
        <button onClick={() => { setCurrentItem({...currentItem, sugar: 'Γλυκός'}); setStep(4); }}>Γλυκός</button>
      </div>
      <button className="back-btn" onClick={() => setStep(2)}>🔙 Πίσω</button>
    </div>
  );

  // ΒΗΜΑ 4: REVIEW
  const renderItemReview = () => (
    <div className="summary-card">
      <h3>🧐 Επιβεβαίωση Προϊόντος</h3>
      <p><strong>{currentItem.name}</strong></p>
      <p>{currentItem.price.toFixed(2)}€</p>
      {currentItem.size !== '-' && <p>{currentItem.size} | {currentItem.sugar}</p>}
      
      <button className="pay-btn" onClick={addToCart} style={{ backgroundColor: '#f39c12' }}>
        ➕ Προσθήκη στο Καλάθι
      </button>
      <button className="back-btn" onClick={() => setStep(1)}>❌ Ακύρωση</button>
    </div>
  );

  // ΒΗΜΑ 5: CHECKOUT
  const renderCart = () => (
    <div className="step-container">
      <h2>🛒 Καλάθι ({selectedShop?.name})</h2>
      
      <div style={styles.cartList}>
        {cart.map((item) => (
          <div key={item.cartId} style={styles.cartItem}>
            <div>
              <strong>{item.name}</strong> <br/>
              <small>{item.size !== '-' ? `${item.size}, ${item.sugar}` : ''}</small>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span>{item.price.toFixed(2)}€</span>
              <button onClick={() => removeFromCart(item.cartId)} style={styles.deleteBtn}>🗑️</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: '#ecf0f1', padding: '10px', borderRadius: '8px', margin: '15px 0' }}>
        <h3>Σύνολο: {getTotalPrice()}€</h3>
        <small>Πληρωμή μόνο με κάρτα</small>
      </div>

      <button 
        className="pay-btn" 
        onClick={handleCardPayment} 
        disabled={cart.length === 0 || isProcessing}
        style={{ opacity: isProcessing ? 0.7 : 1 }}
      >
        {isProcessing ? '⏳ Επικοινωνία με κατάστημα...' : '💳 Πληρωμή με Κάρτα'}
      </button>

      {!isProcessing && <button className="back-btn" onClick={() => setStep(1)}>➕ Προσθήκη κι άλλων</button>}
    </div>
  );

  // ΒΗΜΑ 6: ΕΠΙΤΥΧΙΑ & ΕΙΔΟΠΟΙΗΣΗ ΠΑΡΑΔΟΣΗΣ (ΚΑΙΝΟΥΡΓΙΟ)
  const renderSuccess = () => (
    <div className="step-container" style={{ border: '2px solid #27ae60' }}>
      <div style={{ fontSize: '4rem', marginBottom: '10px' }}>✅</div>
      <h2 style={{ color: '#27ae60' }}>Η Παραγγελία Εγκρίθηκε!</h2>
      <p>Το κατάστημα <strong>{selectedShop?.name}</strong> έλαβε την πληρωμή.</p>
      
      <hr style={{ margin: '20px 0' }} />
      
      <div style={{ background: '#f1c40f', color: '#2c3e50', padding: '15px', borderRadius: '10px' }}>
        <h3>🚚 Ειδοποίηση Παράδοσης</h3>
        <p style={{ margin: 0 }}>Η παραγγελία σας θα παραδοθεί στη στάση:</p>
        <h1 style={{ margin: '10px 0', textTransform: 'uppercase' }}>📍 {deliveryStop}</h1>
        <small>Παρακαλούμε ετοιμαστείτε για παραλαβή.</small>
      </div>

      <p style={{ marginTop: '20px', fontSize: '0.8rem', color: '#7f8c8d' }}>
        Επιστροφή στην αρχική σελίδα σε λίγα δευτερόλεπτα...
      </p>
    </div>
  );

  return (
    <div style={{ maxWidth: '500px', margin: 'auto', textAlign: 'center', padding: '20px' }}>
      {step === 0 && renderShops()}
      {step === 1 && renderMenu()}
      {step === 2 && renderSize()}
      {step === 3 && renderSugar()}
      {step === 4 && renderItemReview()}
      {step === 5 && renderCart()}
      {step === 6 && renderSuccess()}
    </div>
  );
}

const styles = {
  cartList: { textAlign: 'left', background: 'white', padding: '10px', borderRadius: '8px', maxHeight: '200px', overflowY: 'auto' },
  cartItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', padding: '10px 0' },
  deleteBtn: { background: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px', padding: '5px 8px', cursor: 'pointer' }
};

