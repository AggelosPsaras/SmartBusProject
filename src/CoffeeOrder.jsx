import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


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
  const [step, setStep] = useState(1); 
  const [currentItem, setCurrentItem] = useState(null); 
  const [cart, setCart] = useState([]); 
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();


  const addToCart = () => {
    setCart([...cart, { ...currentItem, cartId: Date.now() }]);
    setNotification(`✅ Το ${currentItem.name} προστέθηκε!`);
    setTimeout(() => setNotification(null), 2000);
    setStep(1);
    setCurrentItem(null);
  };

  const removeFromCart = (idToRemove) => {
    setCart(cart.filter(item => item.cartId !== idToRemove));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  const handleFinalCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setNotification(`🎉 Η παραγγελία (${getTotalPrice()}€) εστάλη!`);
      setTimeout(() => {
        navigate('/'); 
      }, 3000);
    }, 1500);
  };

  //UI

  //ΚΑΤΑΛΟΓΟΣ
  const renderMenu = () => (
    <div className="step-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>📜 Κατάλογος</h2>
        {cart.length > 0 && (
          <button className="cart-badge-btn" onClick={() => setStep(5)}>
            🛒 {cart.length} προϊόντα ({getTotalPrice()}€)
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
                setStep(4); // Πάμε κατευθείαν στον έλεγχο
              } else {
                // Οι καφέδες πάνε στο Βήμα 2 (Μέγεθος)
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
      <button className="voice-btn">🎤 "Θέλω ένα τοστ..."</button>
    </div>
  );

  //ΜΕΓΕΘΟΣ (Μόνο για καφέδες)
  const renderSize = () => (
    <div className="step-container">
      <h2>📏 Μέγεθος για {currentItem.name}</h2>
      <div className="grid-buttons">
        <button onClick={() => { setCurrentItem({...currentItem, size: 'Medium'}); setStep(3); }}>
          Medium
        </button>
        <button onClick={() => { setCurrentItem({...currentItem, size: 'Large (+0.50€)', price: currentItem.price + 0.5}); setStep(3); }}>
          Large (+0.50€)
        </button>
      </div>
      <button className="back-btn" onClick={() => setStep(1)}>🔙 Πίσω</button>
    </div>
  );

  //ΖΑΧΑΡΗ (Μόνο για καφέδες)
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

  //REVIEW ITEM
  const renderItemReview = () => (
    <div className="summary-card">
      <h3>🧐 Έλεγχος Επιλογής</h3>
      <p><strong>Προϊόν:</strong> {currentItem.name}</p>
      <p><strong>Τιμή:</strong> {currentItem.price.toFixed(2)}€</p>
      
      {currentItem.size !== '-' && <p><strong>Μέγεθος:</strong> {currentItem.size}</p>}
      {currentItem.sugar !== '-' && <p><strong>Ζάχαρη:</strong> {currentItem.sugar}</p>}
      
      <button className="pay-btn" onClick={addToCart} style={{ backgroundColor: '#f39c12' }}>
        ➕ Προσθήκη στο Καλάθι
      </button>
      <button className="back-btn" onClick={() => setStep(1)}>❌ Ακύρωση</button>
    </div>
  );

  //CART
  const renderCart = () => (
    <div className="step-container">
      <h2>🛒 Το Καλάθι μου</h2>
      
      {cart.length === 0 ? (
        <p>Το καλάθι είναι άδειο.</p>
      ) : (
        <div style={styles.cartList}>
          {cart.map((item) => (
            <div key={item.cartId} style={styles.cartItem}>
              <div>
                <strong>{item.name}</strong> <br/>
                <small>{item.size !== '-' ? `${item.size}, ` : ''}{item.sugar !== '-' ? item.sugar : ''}</small>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>{item.price.toFixed(2)}€</span>
                <button onClick={() => removeFromCart(item.cartId)} style={styles.deleteBtn}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <hr />
      <h3>Σύνολο: {getTotalPrice()}€</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
        <button 
          className="pay-btn" 
          onClick={handleFinalCheckout} 
          disabled={cart.length === 0 || isProcessing}
          style={{ opacity: isProcessing ? 0.7 : 1 }}
        >
          {isProcessing ? '⏳ Πληρωμή...' : '💳 Πληρωμή & Ολοκλήρωση'}
        </button>

        {!isProcessing && (
          <button className="back-btn" onClick={() => setStep(1)}>
            ➕ Προσθήκη κι άλλων
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: '500px', margin: 'auto', textAlign: 'center', padding: '20px' }}>
      {notification && (
        <div className="custom-notification" style={{ backgroundColor: '#27ae60' }}>
          {notification}
        </div>
      )}

      {step === 1 && renderMenu()}
      {step === 2 && renderSize()}
      {step === 3 && renderSugar()}
      {step === 4 && renderItemReview()}
      {step === 5 && renderCart()}
    </div>
  );
}

const styles = {
  cartList: {
    textAlign: 'left',
    background: 'white',
    padding: '10px',
    borderRadius: '8px',
    maxHeight: '300px',
    overflowY: 'auto',
    marginBottom: '10px'
  },
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #eee',
    padding: '10px 0'
  },
  deleteBtn: {
    background: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    padding: '5px 8px',
    cursor: 'pointer'
  }
};