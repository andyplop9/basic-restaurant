import { useState, useEffect } from 'react';
import { ShoppingCart, Moon, Sun, Plus, Minus, X, MapPin, Star, Phone, Instagram } from 'lucide-react';
import './index.css';

const menuItems = [
  { id: 1, name: 'چیزبرگر ویژه', price: 195000, category: 'برگر', rating: 4.8, sales: 3200, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600' },
  { id: 2, name: 'دابل برگر', price: 265000, category: 'برگر', rating: 4.9, sales: 2800, img: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?w=600' },
  { id: 3, name: 'برگر قارچ و پنیر', price: 225000, category: 'برگر', rating: 4.7, sales: 2100, img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600' },
  { id: 4, name: 'پیتزا پپرونی', price: 385000, category: 'پیتزا', rating: 5.0, sales: 5200, img: 'https://images.unsplash.com/photo-1628840042765-0a4722b7c6c5?w=600' },
  { id: 5, name: 'پیتزا مخلوط', price: 410000, category: 'پیتزا', rating: 4.9, sales: 4800, img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600' },
  { id: 6, name: 'هات‌داگ مکزیکی', price: 165000, category: 'ساندویچ', rating: 4.6, sales: 1800, img: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?w=600' },
  { id: 7, name: 'سیب‌زمینی با پنیر', price: 115000, category: 'کنار غذا', rating: 4.8, sales: 3900, img: 'https://images.unsplash.com/photo-1573083295379-7d44c6f8e8e7?w=600' },
  { id: 8, name: 'نوشابه قوطی', price: 45000, category: 'نوشیدنی', rating: 4.5, sales: 7100, img: 'https://images.unsplash.com/photo-1622480763693-58dc16c338d5?w=600' },
  { id: 9, name: 'میلک‌شیک شکلاتی', price: 95000, category: 'نوشیدنی', rating: 4.9, sales: 2900, img: 'https://images.unsplash.com/photo-1553787433-9d8aac1e1a68?w=600' },
];

const categories = ['پرطرفدار', 'برگر', 'پیتزا', 'ساندویچ', 'کنار غذا', 'نوشیدنی'];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('پرطرفدار');

  useEffect(() => {
    document.body.style.background = darkMode ? '#0f0f0f' : '#f9f9f9';
    document.body.style.transition = 'background 0.4s';
  }, [darkMode]);

  const addToCart = (item) => {
    setCart(prev => {
      const exist = prev.find(i => i.id === item.id);
      if (exist) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev
      .map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i)
      .filter(i => i.quantity > 0)
    );
  };

  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);

  const filtered = selectedCategory === 'پرطرفدار'
    ? [...menuItems].sort((a, b) => b.sales - a.sales)
    : menuItems.filter(i => i.category === selectedCategory);

  return (
    <>
      <div className={darkMode ? 'dark' : ''} style={{ minHeight: '100vh', background: darkMode ? '#0f0f0f' : '#f9f9f9' }}>

        {/* هدر خوش‌دست و زیبا */}
        <header style={{
          background: darkMode ? '#1a1a1a' : '#d32f2f',
          padding: '14px 0',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ color: 'white', fontSize: '1rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} /> ونک • تحویل ۲۰-۳۰ دقیقه
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setDarkMode(!darkMode)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', color: 'white' }}>
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsCartOpen(true)} style={{ position: 'relative', background: darkMode ? '#333' : '#ffb300', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: darkMode ? 'white' : 'black' }}>
                <ShoppingCart size={22} />
                {totalItems > 0 && <span style={{ position: 'absolute', top: '-6px', right: '-6px', background: '#ff1744', color: 'white', fontSize: '12px', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{totalItems}</span>}
              </button>
            </div>
          </div>
        </header>

        {/* هیرو کوچیک‌تر و شیک‌تر */}
        <div style={{
          background: darkMode 
            ? 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.9)), url("https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400") center/cover'
            : 'linear-gradient(rgba(211,47,47,0.7), rgba(211,47,47,0.9)), url("https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400") center/cover',
          padding: '100px 20px 60px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px' }}>فست‌فود شاهین</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>تازه، خوشمزه، سریع!</p>
        </div>

        {/* دسته‌بندی‌ها کوچیک و زیبا */}
        <div style={{ padding: '30px 16px', display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', overflowX: 'auto' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '10px 20px',
                borderRadius: '30px',
                border: 'none',
                background: selectedCategory === cat ? (darkMode ? '#d32f2f' : '#d32f2f') : (darkMode ? '#2a2a2a' : '#e0e0e0'),
                color: selectedCategory === cat ? 'white' : (darkMode ? '#ccc' : '#333'),
                fontSize: '0.95rem',
                fontWeight: '600',
                whiteSpace: 'nowrap'
              }}>
              {cat === 'پرطرفدار' && 'آتش'} {cat}
            </button>
          ))}
        </div>

        {/* منو — همه چیز کوچیک‌تر و قشنگ‌تر */}
        <div style={{ padding: '0 16px 100px', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {filtered.map(item => (
              <div key={item.id} onClick={() => addToCart(item)}
                style={{
                  background: darkMode ? '#1a1a1a' : 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: darkMode ? '0 8px 25px rgba(0,0,0,0.4)' : '0 8px 25px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ height: '180px', position: 'relative', overflow: 'hidden' }}>
                  <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {item.sales > 3000 && <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#ff1744', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 'bold' }}>پرفروش</span>}
                </div>
                <div style={{ padding: '16px' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 'bold', marginBottom: '6px', color: darkMode ? '#fff' : '#222' }}>{item.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffb300', fontSize: '0.9rem' }}>
                    <Star size={16} fill="currentColor" /> {item.rating}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: darkMode ? '#d32f2f' : '#d32f2f' }}>
                      {item.price.toLocaleString()} ₺
                    </span>
                    <div style={{ background: '#d32f2f', color: 'white', width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Plus size={22} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* فوتر کوچیک و شیک */}
        <footer style={{ background: darkMode ? '#0f0f0f' : '#111', color: '#999', padding: '50px 20px 30px', borderTop: darkMode ? '1px solid #333' : 'none' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', fontSize: '0.9rem' }}>
            <h3 style={{ color: darkMode ? '#d32f2f' : '#d32f2f', marginBottom: '12px' }}>فست‌فود شاهین</h3>
            <p>تهران، میدان ونک • تلفن: ۰۲۱-۴۴۲۳۵۶۷۸</p>
            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <a href="#" style={{ color: '#999' }}><Instagram size={20} /></a>
              <a href="#" style={{ color: '#999' }}><Phone size={20} /></a>
            </div>
            <p style={{ marginTop: '20px', fontSize: '0.8rem', color: '#666' }}>© ۱۴۰۴ شاهین فست‌فود - تمامی حقوق محفوظ است</p>
          </div>
        </footer>

        {/* سبد خرید — کوچیک و تمیز */}
        {isCartOpen && (
          <>
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 998 }} onClick={() => setIsCartOpen(false)}></div>
            <div style={{ position: 'fixed', top: 0, right: 0, width: '100%', maxWidth: '400px', height: '100%', background: darkMode ? '#1a1a1a' : 'white', zIndex: 999, overflowY: 'auto', boxShadow: '-10px 0 30px rgba(0,0,0,0.3)' }}>
              <div style={{ padding: '20px', borderBottom: darkMode ? '1px solid #333' : '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: darkMode ? '#fff' : '#222' }}>سبد خرید ({totalItems})</h2>
                <button onClick={() => setIsCartOpen(false)} style={{ color: darkMode ? '#ccc' : '#999' }}><X size={28} /></button>
              </div>
              <div style={{ padding: '20px' }}>
                {cart.length === 0 ? (
                  <p style={{ textAlign: 'center', padding: '60px 20px', color: '#999', fontSize: '1rem' }}>سبد خرید خالیه!</p>
                ) : (
                  <>
                    {cart.map(item => (
                      <div key={item.id} style={{ display: 'flex', gap: '14px', padding: '16px 0', borderBottom: darkMode ? '1px solid #333' : '1px solid #eee' }}>
                        <img src={item.img} alt="" style={{ width: '70px', height: '70px', borderRadius: '12px', objectFit: 'cover' }} />
                        <div style={{ flex: 1 }}>
                          <h4 style={{ fontSize: '1rem', fontWeight: '600', color: darkMode ? '#fff' : '#222' }}>{item.name}</h4>
                          <p style={{ color: '#d32f2f', fontWeight: 'bold', fontSize: '0.95rem' }}>{(item.price * item.quantity).toLocaleString()} ₺</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <button onClick={() => updateQuantity(item.id, -1)} style={{ width: '36px', height: '36px', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '50%' }}><Minus size={16}/></button>
                          <span style={{ fontWeight: 'bold', minWidth: '24px', textAlign: 'center', color: darkMode ? '#fff' : '#222' }}>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} style={{ width: '36px', height: '36px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '50%' }}><Plus size={16}/></button>
                        </div>
                      </div>
                    ))}
                    <div style={{ marginTop: '30px', padding: '20px', background: darkMode ? '#222' : '#fff8e1', borderRadius: '16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#d32f2f' }}>جمع کل: {totalPrice.toLocaleString()} ₺</div>
                      <button style={{ marginTop: '16px', width: '100%', background: '#4caf50', color: 'white', padding: '14px', border: 'none', borderRadius: '12px', fontWeight: 'bold' }}>
                        ثبت سفارش
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}