import React, { useState } from 'react';
import { 
  ShoppingCart, Home, User, Clock, Star, ChevronRight, Bell, 
  TrendingUp, ChevronLeft, CreditCard, Wallet, Plus, X, Check 
} from 'lucide-react';

const QLessApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [orderStatus, setOrderStatus] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('foods');
  const [customizingItem, setCustomizingItem] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const [orderHistory] = useState([
    { id: 1, date: '2024-12-07', items: 'Nasi Lemak, Iced Milo', total: 8.00, status: 'completed' },
    { id: 2, date: '2024-12-06', items: 'Chicken Rice, Mee Goreng', total: 11.00, status: 'completed' },
    { id: 3, date: '2024-12-05', items: 'Roti Canai x2, Milo', total: 9.50, status: 'completed' },
  ]);

  const menuItems = {
    foods: [
      { id: 1, name: 'Nasi Lemak', price: 5.50, time: '10 min', popular: true, image: '🍛', 
        options: ['No Sambal', 'No Coriander', 'Extra Egg (+RM1.50)', 'Add Rendang (+RM3.00)'] },
      { id: 2, name: 'Chicken Rice', price: 6.00, time: '12 min', popular: true, image: '🍗',
        options: ['Roasted', 'Steamed', 'No Cucumber', 'Extra Chicken (+RM2.50)'] },
      { id: 3, name: 'Mee Goreng', price: 5.00, time: '8 min', popular: false, image: '🍜',
        options: ['Less Spicy', 'No Spicy', 'Add Egg (+RM1.00)', 'Extra Vegetables (+RM1.50)'] },
      { id: 4, name: 'Roti Canai', price: 3.50, time: '5 min', popular: false, image: '🫓',
        options: ['Plain', 'With Egg (+RM1.00)', 'With Cheese (+RM1.50)', 'With Sardine (+RM2.00)'] },
      { id: 5, name: 'Nasi Ayam', price: 6.50, time: '10 min', popular: true, image: '🍗',
        options: ['No Coriander', 'Extra Rice (+RM1.00)', 'Add Soup (+RM1.50)'] },
      { id: 6, name: 'Laksa', price: 7.00, time: '12 min', popular: true, image: '🍲',
        options: ['Less Spicy', 'No Spicy', 'Extra Noodles (+RM1.50)', 'Add Prawn (+RM3.00)'] },
      { id: 7, name: 'Nasi Goreng', price: 5.50, time: '10 min', popular: false, image: '🍛',
        options: ['Less Spicy', 'Add Egg (+RM1.00)', 'Add Chicken (+RM2.50)', 'Add Prawn (+RM3.50)'] },
      { id: 8, name: 'Char Kuey Teow', price: 6.50, time: '10 min', popular: true, image: '🍜',
        options: ['Less Spicy', 'No Spicy', 'Add Cockles (+RM2.00)', 'Extra Prawn (+RM3.00)'] },
      { id: 9, name: 'Nasi Kerabu', price: 6.00, time: '12 min', popular: false, image: '🍛',
        options: ['Fried Chicken', 'Grilled Chicken', 'No Herbs', 'Extra Keropok (+RM1.50)'] },
      { id: 10, name: 'Tom Yam Noodles', price: 7.50, time: '15 min', popular: false, image: '🍜',
        options: ['Less Spicy', 'Very Spicy', 'Add Seafood (+RM4.00)', 'Yellow Mee', 'Bee Hoon'] },
    ],
    drinks: [
      { id: 11, name: 'Teh O', price: 2.00, time: '3 min', popular: true, image: '☕',
        tempOptions: ['Hot', 'Ice'], extras: ['Less Sugar', 'No Sugar', 'Extra Sweet'] },
      { id: 12, name: 'Teh', price: 2.30, time: '3 min', popular: true, image: '☕',
        tempOptions: ['Hot', 'Ice'], extras: ['Less Sugar', 'No Sugar', 'Extra Sweet'] },
      { id: 13, name: 'Milo', price: 2.50, time: '3 min', popular: true, image: '🥤',
        tempOptions: ['Hot', 'Ice'], extras: ['Less Sugar', 'No Sugar', 'Extra Milo (+RM0.50)'] },
      { id: 14, name: 'Horlicks', price: 2.80, time: '3 min', popular: false, image: '🥤',
        tempOptions: ['Hot', 'Ice'], extras: ['Less Sugar', 'No Sugar'] },
      { id: 15, name: 'Kopi O', price: 2.00, time: '3 min', popular: false, image: '☕',
        tempOptions: ['Hot', 'Ice'], extras: ['Less Sugar', 'No Sugar', 'Extra Sweet'] },
      { id: 16, name: 'Kopi', price: 2.30, time: '3 min', popular: false, image: '☕',
        tempOptions: ['Hot', 'Ice'], extras: ['Less Sugar', 'No Sugar', 'Extra Sweet'] },
      { id: 17, name: 'Orange Juice', price: 3.50, time: '2 min', popular: true, image: '🍊',
        tempOptions: ['Cold', 'With Ice'], extras: ['Less Sugar', 'No Sugar'] },
      { id: 18, name: 'Teh Tarik', price: 2.80, time: '4 min', popular: true, image: '☕',
        tempOptions: ['Hot', 'Ice'], extras: ['Less Sugar', 'No Sugar', 'Kurang Manis'] },
      { id: 19, name: 'Limau Ais', price: 2.50, time: '2 min', popular: false, image: '🍋',
        tempOptions: ['With Ice'], extras: ['Less Sugar', 'No Sugar', 'Extra Lime'] },
      { id: 20, name: 'Sirap', price: 2.00, time: '2 min', popular: false, image: '🥤',
        tempOptions: ['With Ice'], extras: ['Less Sugar', 'No Sugar'] },
    ],
    snacks: [
      { id: 21, name: 'Curry Puff', price: 2.00, time: '2 min', popular: true, image: '🥟',
        options: ['Chicken', 'Sardine', 'Potato'] },
      { id: 22, name: 'Nasi Lemak Bungkus', price: 3.00, time: '2 min', popular: true, image: '🍱',
        options: ['Small', 'Regular'] },
      { id: 23, name: 'Sandwiches', price: 4.50, time: '5 min', popular: false, image: '🥪',
        options: ['Egg Mayo', 'Tuna', 'Chicken', 'No Onion', 'No Tomato'] },
      { id: 24, name: 'Kuih', price: 1.50, time: '1 min', popular: false, image: '🍡',
        options: ['Kuih Lapis', 'Kuih Seri Muka', 'Kuih Talam', 'Onde-Onde'] },
      { id: 25, name: 'Goreng Pisang', price: 2.50, time: '5 min', popular: true, image: '🍌',
        options: ['Regular', 'With Cheese (+RM1.00)', 'With Chocolate (+RM1.00)'] },
      { id: 26, name: 'Vadai', price: 2.00, time: '2 min', popular: false, image: '🍩',
        options: ['Regular', 'With Chutney'] },
      { id: 27, name: 'Spring Rolls', price: 3.50, time: '5 min', popular: false, image: '🥠',
        options: ['Vegetable', 'Chicken', 'Prawn (+RM1.00)'] },
      { id: 28, name: 'Pau', price: 2.50, time: '3 min', popular: true, image: '🥟',
        options: ['Char Siew', 'Kaya', 'Red Bean', 'Curry'] },
    ]
  };

  const addToCart = (item, customizations = null) => {
    const cartItem = customizations ? { ...item, customizations } : item;
    const existing = cart.find(i => i.id === item.id && JSON.stringify(i.customizations) === JSON.stringify(customizations));
    if (existing) {
      setCart(cart.map(i => i.id === item.id && JSON.stringify(i.customizations) === JSON.stringify(customizations) ? {...i, qty: i.qty + 1} : i));
    } else {
      setCart([...cart, {...cartItem, qty: 1}]);
    }
  };

  const showNotification = (message, type = 'info') => {
    const id = Date.now();
    const notification = { id, message, type };
    setNotifications([...notifications, notification]);
    
    // Auto-remove notification after 3 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(notif => notif.id !== id));
    }, 3000);
  };

  const removeNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const removeFromCart = (cartIndex) => {
    const item = cart[cartIndex];
    if (item.qty === 1) {
      setCart(cart.filter((_, index) => index !== cartIndex));
    } else {
      setCart(cart.map((i, index) => index === cartIndex ? {...i, qty: i.qty - 1} : i));
    }
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  // --- SUB-PAGES ---

  const HomePage = () => (
    <div className="p-6 pb-24">
      <div className="flex justify-between items-center mb-8">
        <header>
          <h1 className="text-3xl font-black text-blue-600 tracking-tight">Q-LESS</h1>
          <p className="text-gray-500 font-medium">University Cafeteria</p>
        </header>
        <button onClick={() => showNotification('You have a new update! 📢', 'info')} className="bg-white p-2 rounded-full shadow-sm relative hover:shadow-md transition-shadow cursor-pointer">
          <Bell className="w-6 h-6 text-gray-600" />
          <span className="absolute top-0 right-0 bg-red-500 w-2 h-2 rounded-full"></span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl p-6 text-white shadow-xl">
          <p className="text-blue-100 text-sm font-semibold uppercase tracking-wider">Current Queue</p>
          <p className="text-4xl font-bold mt-1">12 people</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Est. Wait Time</p>
          <p className="text-4xl font-bold text-blue-600 mt-1">~18 min</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-blue-500" /> Recommended
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {menuItems.foods.filter(i => i.popular).map(item => (
            <div key={item.id} className="min-w-[180px] bg-white rounded-2xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
              <span className="text-4xl">{item.image}</span>
              <h3 className="font-bold mt-3 text-gray-800">{item.name}</h3>
              <p className="text-blue-600 font-bold">RM {item.price.toFixed(2)}</p>
              <button onClick={() => setCustomizingItem(item)} className="w-full mt-3 bg-blue-50 text-blue-600 py-2 rounded-xl font-bold text-sm hover:bg-blue-600 hover:text-white transition-colors">Add</button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar">
        {['foods', 'drinks', 'snacks'].map(cat => (
          <button 
            key={cat} 
            onClick={() => setSelectedCategory(cat)}
            className={`px-8 py-3 rounded-2xl font-bold capitalize transition-all ${selectedCategory === cat ? 'bg-blue-600 text-white shadow-lg scale-105' : 'bg-white text-gray-500 border border-gray-100'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="responsive-grid space-y-3">
        {menuItems[selectedCategory].map(item => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-50 p-5 flex items-center justify-between hover:border-blue-200 transition-colors">
            <div className="flex items-center gap-5">
              <span className="text-5xl">{item.image}</span>
              <div>
                <h3 className="font-bold text-lg text-gray-800">{item.name}</h3>
                <div className="flex items-center text-gray-400 text-sm font-medium mt-1">
                  <Clock className="w-3 h-3 mr-1" /> {item.time}
                </div>
                <p className="text-blue-600 font-black text-lg mt-1">RM {item.price.toFixed(2)}</p>
              </div>
            </div>
            <button onClick={() => setCustomizingItem(item)} className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-md hover:bg-blue-700 active:scale-95 transition-all">Add</button>
          </div>
        ))}
      </div>
    </div>
  );

  const CartPage = () => (
    <div className="p-6 pb-24 max-w-2xl mx-auto">
      <h1 className="text-3xl font-black text-gray-800 mb-8">Checkout</h1>
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
          <ShoppingCart className="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <p className="text-gray-400 font-medium">Your tray is empty</p>
          <button onClick={() => setCurrentPage('home')} className="mt-6 text-blue-600 font-bold underline">Go pick some food</button>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{item.image}</span>
                <div>
                  <h3 className="font-bold text-gray-800">{item.name}</h3>
                  <p className="text-blue-600 font-bold">RM {item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-xl">
                <button onClick={() => removeFromCart(idx)} className="text-xl font-bold text-gray-400">-</button>
                <span className="font-black text-gray-800">{item.qty}</span>
                <button onClick={() => addToCart(item, item.customizations)} className="text-xl font-bold text-blue-600">+</button>
              </div>
            </div>
          ))}
          <div className="mt-10 bg-white rounded-3xl p-6 shadow-xl border border-blue-50">
             <div className="flex justify-between items-center mb-6">
                <span className="text-gray-500 font-bold text-lg">Total Payable</span>
                <span className="text-3xl font-black text-blue-600">RM {totalPrice.toFixed(2)}</span>
             </div>
             <button 
              onClick={() => {
                const num = Math.floor(Math.random() * 100);
                setOrderStatus({ number: num, status: 'preparing', estimatedTime: '15 min', items: [...cart] });
                setCart([]);
                setCurrentPage('orders');
              }}
              className="w-full bg-green-500 text-white py-5 rounded-2xl font-black text-xl shadow-lg shadow-green-100 hover:bg-green-600 transition-all"
             >
               Confirm Order
             </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center">
      {/* Container that stretches on laptop but centers content */}
      <div className="w-full max-w-7xl flex-1 flex flex-col">
        
        {/* Render logic */}
        <main className="flex-1 overflow-y-auto">
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'cart' && <CartPage />}
          {currentPage === 'orders' && <div className="p-6">
            <h1 className="text-3xl font-black mb-8">Active Order</h1>
            {orderStatus ? (
              <div className="bg-white p-8 rounded-3xl shadow-xl text-center border-t-8 border-blue-500">
                <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl font-black text-blue-600">#{orderStatus.number}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Your order is being cooked!</h2>
                <p className="text-gray-400 mt-2">Pick up at Counter 2 in approximately {orderStatus.estimatedTime}</p>
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <button onClick={() => setOrderStatus(null)} className="text-gray-400 font-bold">Clear Order</button>
                </div>
              </div>
            ) : <p className="text-gray-400 text-center py-20">No active orders found.</p>}
          </div>}
          {currentPage === 'profile' && <div className="p-6 text-center py-20"><User className="w-20 h-20 mx-auto text-gray-200" /><h2 className="text-xl font-bold mt-4">Student Profile</h2><p className="text-gray-400">student@um.edu.my</p></div>}
        </main>

        {/* Responsive Navigation Bar */}
        <nav className="fixed bottom-0 w-full bg-white/80 backdrop-blur-md border-t border-gray-100 z-50">
          <div className="max-w-7xl mx-auto flex justify-around items-center py-4 px-6">
            <NavBtn active={currentPage === 'home'} icon={<Home />} label="Home" onClick={() => setCurrentPage('home')} />
            <NavBtn active={currentPage === 'cart'} icon={<ShoppingCart />} label="Tray" onClick={() => setCurrentPage('cart')} count={totalItems} />
            <NavBtn active={currentPage === 'orders'} icon={<Clock />} label="Queue" onClick={() => setCurrentPage('orders')} />
            <NavBtn active={currentPage === 'profile'} icon={<User />} label="Me" onClick={() => setCurrentPage('profile')} />
          </div>
        </nav>
      </div>

      {/* Customization Modal - Always centered */}
      {customizingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button onClick={() => setCustomizingItem(null)} className="absolute top-6 right-6 p-2 bg-gray-50 rounded-full text-gray-400 hover:text-gray-800 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-6 mb-8">
              <span className="text-7xl">{customizingItem.image}</span>
              <div>
                <h2 className="text-3xl font-black text-gray-800">{customizingItem.name}</h2>
                <p className="text-blue-600 text-2xl font-black">RM {customizingItem.price.toFixed(2)}</p>
              </div>
            </div>
            <button 
              onClick={() => { addToCart(customizingItem); setCustomizingItem(null); }}
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-95"
            >
              Add to Tray
            </button>
          </div>
        </div>
      )}

      {/* Notification Toast Container */}
      <div className="fixed top-6 right-6 z-[200] space-y-3 pointer-events-none">
        {notifications.map(notif => (
          <div 
            key={notif.id} 
            className={`p-4 rounded-2xl shadow-xl text-white font-medium animate-in slide-in-from-right-full duration-300 pointer-events-auto cursor-pointer ${
              notif.type === 'success' ? 'bg-green-500' : 
              notif.type === 'error' ? 'bg-red-500' : 
              'bg-blue-500'
            }`}
            onClick={() => removeNotification(notif.id)}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">{notif.type === 'success' ? '✓' : notif.type === 'error' ? '✕' : 'ℹ'}</span>
              <span>{notif.message}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Helper Component for the Navigation Buttons
const NavBtn = ({ active, icon, label, onClick, count }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all relative ${active ? 'text-blue-600 scale-110' : 'text-gray-400 hover:text-gray-600'}`}>
    {React.cloneElement(icon, { size: 24, strokeWidth: active ? 3 : 2 })}
    <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    {count > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">{count}</span>}
  </button>
);

export default QLessApp;