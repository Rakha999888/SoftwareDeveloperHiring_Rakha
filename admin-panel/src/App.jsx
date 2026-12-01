import React, { useState } from 'react';
import { 
  ShoppingCart, Users, Wrench, Package, 
  LogOut, Search, RefreshCw, Plus, Trash2,
  Menu, X
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('orders');
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Water Purifier Enterprise OS - India Region (Pure Hindi UI & INR Currency)
  const [orders, setOrders] = useState([
    { id: 'ORD-9021', customer: 'आरव शर्मा', type: 'खुदरा ग्राहक', items: 'एक्वाशील्ड आरओ मॉडल-001', total: '₹24,500', status: 'प्रक्रिया में', date: '2026-12-01 10:24' },
    { id: 'ORD-9022', customer: 'प्रिया पटेल (मुंबई डीलर)', type: 'बी2बी डीलर', items: 'प्योरक्लीन डिस्पेंसर मॉडल-012 (x5)', total: '₹89,000', status: 'सत्यापन बाकी', date: '2026-12-01 11:05' },
    { id: 'ORD-9023', customer: 'ग्रैंड हयात होटल', type: 'एंटरप्राइज', items: 'हाइड्रोक्लीन औद्योगिक आरओ-एक्स2', total: '₹1,45,000', status: 'पूर्ण', date: '2026-11-30 16:40' },
  ]);

  const [dealers, setDealers] = useState([
    { id: 'DLR-101', name: 'प्रिया पटेल', email: 'priya@dealer.califnco.in', status: 'अनुमोदन लंबित', phone: '+91 98765 43210', region: 'महाराष्ट्र' },
    { id: 'DLR-102', name: 'राजेश कुमार', email: 'rajesh@dealer.califnco.in', status: 'स्वीकृत', phone: '+91 91234 56789', region: 'दिल्ली एनसीआर' },
    { id: 'DLR-103', name: 'अनन्या अय्यर', email: 'ananya@dealer.califnco.in', status: 'स्वीकृत', phone: '+91 99887 76655', region: 'कर्नाटक' },
  ]);

  const [services, setServices] = useState([
    { id: 'SRV-301', customer: 'विक्रम सिंह', issue: 'फ़िल्टर बदलना और टीडीएस जांच', status: 'खुला', priority: 'उच्च', date: '2026-12-01' },
    { id: 'SRV-302', customer: 'एपेक्स कॉर्प हब', issue: 'वार्षिक यूवी लैंप बदलना', status: 'प्रगति पर', priority: 'मध्यम', date: '2026-11-29' },
  ]);

  const [products, setProducts] = useState([
    { id: 'SKU-001', name: 'एक्वाशील्ड आरओ मॉडल-001', category: 'आरओ सिस्टम', price: '₹18,500', dealerPrice: '₹14,200', stock: '142 यूनिट' },
    { id: 'SKU-012', name: 'प्योरक्लीन डिस्पेंसर मॉडल-012', category: 'वाटर डिस्पेंसर', price: '₹12,800', dealerPrice: '₹9,900', stock: '85 यूनिट' },
    { id: 'SKU-X2', name: 'हाइड्रोक्लीन औद्योगिक आरओ-एक्स2', category: 'कमर्शियल आरओ', price: '₹1,45,000', dealerPrice: '₹1,20,000', stock: '12 यूनिट' },
    { id: 'SKU-F5', name: 'कार्बन ब्लॉक रिप्लेसमेंट फ़िल्टर', category: 'स्पेयर पार्ट्स', price: '₹1,500', dealerPrice: '₹1,100', stock: '520 यूनिट' },
  ]);

  const [newProduct, setNewProduct] = useState({ name: '', category: 'आरओ सिस्टम', price: '', dealerPrice: '', stock: '' });
  const [showAddModal, setShowAddModal] = useState(false);

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const toggleDealerStatus = (id) => {
    setDealers(dealers.map(d => d.id === id ? { ...d, status: d.status === 'स्वीकृत' ? 'निलंबित' : 'स्वीकृत' } : d));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    const item = {
      id: `SKU-${Math.floor(100 + Math.random() * 900)}`,
      name: newProduct.name,
      category: newProduct.category,
      price: newProduct.price.startsWith('₹') ? newProduct.price : `₹${newProduct.price}`,
      dealerPrice: newProduct.dealerPrice.startsWith('₹') ? newProduct.dealerPrice : `₹${newProduct.dealerPrice}`,
      stock: newProduct.stock.includes('यूनिट') ? newProduct.stock : `${newProduct.stock} यूनिट`
    };
    setProducts([item, ...products]);
    setNewProduct({ name: '', category: 'आरओ सिस्टम', price: '', dealerPrice: '', stock: '' });
    setShowAddModal(false);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const filteredOrders = orders.filter(o => o.customer.toLowerCase().includes(searchTerm.toLowerCase()) || o.id.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredDealers = dealers.filter(d => d.name.toLowerCase().includes(searchTerm.toLowerCase()) || d.region.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredServices = services.filter(s => s.customer.toLowerCase().includes(searchTerm.toLowerCase()) || s.issue.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-zinc-50 flex font-sans text-zinc-900 antialiased selection:bg-emerald-500 selection:text-white text-xs">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-zinc-950 text-zinc-300 flex flex-col border-r border-zinc-800 transition-all duration-300 relative`}>
        <div className="p-5 border-b border-zinc-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold tracking-wider text-xs shadow-sm shrink-0">
              CF
            </div>
            {sidebarOpen && (
              <div className="truncate">
                <h1 className="text-xs font-bold text-white tracking-wide truncate">कैलिफ़्को इंडिया</h1>
                <p className="text-[11px] text-zinc-400 font-medium truncate">वाटर प्यूरीफायर ओएस</p>
              </div>
            )}
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors shrink-0"
            title={sidebarOpen ? "बंद करें" : "खोलें"}
          >
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {sidebarOpen && <div className="px-3 py-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">मुख्य नेविगेशन</div>}
          
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'orders' 
                ? 'bg-zinc-800 text-white font-semibold shadow-xs border-l-2 border-emerald-500' 
                : 'hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
            title="ऑर्डर और लेनदेन"
          >
            <ShoppingCart size={16} className={`${activeTab === 'orders' ? 'text-emerald-400' : 'text-zinc-500'} shrink-0`} /> 
            {sidebarOpen && <span className="truncate">ऑर्डर और लेनदेन</span>}
            {sidebarOpen && <span className="ml-auto bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md font-mono font-bold text-[10px]">{orders.length}</span>}
          </button>

          <button
            onClick={() => setActiveTab('dealers')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'dealers' 
                ? 'bg-zinc-800 text-white font-semibold shadow-xs border-l-2 border-emerald-500' 
                : 'hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
            title="डीलर सत्यापन"
          >
            <Users size={16} className={`${activeTab === 'dealers' ? 'text-emerald-400' : 'text-zinc-500'} shrink-0`} /> 
            {sidebarOpen && <span className="truncate">डीलर सत्यापन</span>}
            {sidebarOpen && (
              <span className="ml-auto bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded-md font-mono font-bold text-[10px]">
                {dealers.filter(d => d.status === 'अनुमोदन लंबित').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'products' 
                ? 'bg-zinc-800 text-white font-semibold shadow-xs border-l-2 border-emerald-500' 
                : 'hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
            title="उत्पाद और एसकेयू"
          >
            <Package size={16} className={`${activeTab === 'products' ? 'text-emerald-400' : 'text-zinc-500'} shrink-0`} /> 
            {sidebarOpen && <span className="truncate">उत्पाद और एसकेयू</span>}
            {sidebarOpen && <span className="ml-auto bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md font-mono font-bold text-[10px]">{products.length}</span>}
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'services' 
                ? 'bg-zinc-800 text-white font-semibold shadow-xs border-l-2 border-emerald-500' 
                : 'hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
            title="सर्विस टिकट"
          >
            <Wrench size={16} className={`${activeTab === 'services' ? 'text-emerald-400' : 'text-zinc-500'} shrink-0`} /> 
            {sidebarOpen && <span className="truncate">सर्विस टिकट</span>}
            {sidebarOpen && <span className="ml-auto bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded-md font-mono font-bold text-[10px]">{services.length}</span>}
          </button>
        </nav>

        <div className="p-4 border-t border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400 bg-zinc-900/40">
          <div className="flex items-center gap-2 truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm animate-pulse shrink-0"></span>
            {sidebarOpen && <span className="font-medium text-zinc-300 truncate">फ़ायरस्टोर कनेक्टेड</span>}
          </div>
          {sidebarOpen && (
            <button className="p-1.5 hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-white transition-colors" title="लॉग आउट">
              <LogOut size={14} />
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-zinc-200 h-16 px-6 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 hover:bg-zinc-100 rounded-lg text-zinc-600 transition-colors"
              title="मेन्यू टॉगल"
            >
              <Menu size={18} />
            </button>
            <div>
              <h2 className="text-xs font-bold text-zinc-900 tracking-tight">
                {activeTab === 'orders' && 'ग्राहक और बी2बी ऑर्डर प्रबंधन'}
                {activeTab === 'dealers' && 'डीलर नेटवर्क सत्यापन और खाते'}
                {activeTab === 'products' && 'उत्पाद सूची और एसकेयू प्रबंधन'}
                {activeTab === 'services' && 'रखरखाव और सर्विस डिस्पैच हब'}
              </h2>
              <p className="text-[11px] text-zinc-500 mt-0.5">क्लाउड फ़ायरस्टोर रीयल-टाइम सिंक (मुद्रा: भारतीय रुपया ₹)</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-zinc-400" size={14} />
              <input
                type="text"
                placeholder="खोजें..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-600 w-60 transition-all text-zinc-900 placeholder:text-zinc-400"
              />
            </div>
            <div className="h-6 w-px bg-zinc-200"></div>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-zinc-950 text-white font-bold text-[11px] flex items-center justify-center">
                RA
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[11px] font-bold text-zinc-900 leading-tight">रखा अकबर</p>
                <p className="text-[10px] font-medium text-emerald-600">लीड एडमिन</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-2xs flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">कुल ऑर्डर</p>
                <p className="text-lg font-bold text-zinc-900 mt-0.5">{orders.length}</p>
                <p className="text-[10px] text-emerald-600 font-medium mt-1">सक्रिय और सत्यापित</p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-zinc-50 border border-zinc-100 text-zinc-700 flex items-center justify-center">
                <ShoppingCart size={16} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-2xs flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">लंबित डीलर</p>
                <p className="text-lg font-bold text-zinc-900 mt-0.5">{dealers.filter(d => d.status === 'अनुमोदन लंबित').length}</p>
                <p className="text-[10px] text-amber-600 font-medium mt-1">केवाईसी सत्यापन बाकी</p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-amber-50/50 border border-amber-100 text-amber-600 flex items-center justify-center">
                <Users size={16} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-2xs flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">उत्पाद एसकेयू</p>
                <p className="text-lg font-bold text-zinc-900 mt-0.5">{products.length}</p>
                <p className="text-[10px] text-emerald-600 font-medium mt-1">कatalog सक्रिय</p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-emerald-50/50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
                <Package size={16} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-2xs flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">सर्विस टिकट</p>
                <p className="text-lg font-bold text-zinc-900 mt-0.5">{services.length}</p>
                <p className="text-[10px] text-zinc-500 font-medium mt-1">प्रगति पर</p>
              </div>
              <div className="w-9 h-9 rounded-lg bg-zinc-50 border border-zinc-100 text-zinc-700 flex items-center justify-center">
                <Wrench size={16} />
              </div>
            </div>
          </div>

          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-xl border border-zinc-200 shadow-2xs overflow-hidden">
              <div className="px-5 py-3 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/50">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                  <span className="font-bold text-zinc-800 text-xs">आने वाले ऑर्डर (भारतीय रुपया ₹)</span>
                </div>
                <button className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-700 bg-white border border-zinc-200 px-3 py-1 rounded-lg hover:bg-zinc-50 transition-colors shadow-2xs">
                  <RefreshCw size={12} /> सिंक करें
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-zinc-50/80 text-zinc-500 uppercase text-[10px] font-bold tracking-wider border-b border-zinc-200">
                      <th className="px-5 py-3 font-semibold">ऑर्डर आईडी</th>
                      <th className="px-5 py-3 font-semibold">ग्राहक / प्रकार</th>
                      <th className="px-5 py-3 font-semibold">उत्पाद विवरण</th>
                      <th className="px-5 py-3 font-semibold">कुल राशि</th>
                      <th className="px-5 py-3 font-semibold">स्थिति</th>
                      <th className="px-5 py-3 font-semibold text-right">कार्रवाई</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {filteredOrders.map(order => (
                      <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors">
                        <td className="px-5 py-3 font-mono font-semibold text-emerald-700">{order.id}</td>
                        <td className="px-5 py-3">
                          <div className="font-semibold text-zinc-900">{order.customer}</div>
                          <div className="text-[10px] text-zinc-500 mt-0.5">{order.type}</div>
                        </td>
                        <td className="px-5 py-3 text-zinc-700">{order.items}</td>
                        <td className="px-5 py-3 font-bold text-zinc-900 font-mono">{order.total}</td>
                        <td className="px-5 py-3">
                          <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            order.status === 'पूर्ण' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 
                            order.status === 'प्रक्रिया में' ? 'bg-zinc-100 text-zinc-800 border border-zinc-200' : 
                            'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right space-x-1.5">
                          <button onClick={() => updateOrderStatus(order.id, 'प्रक्रिया में')} className="px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 rounded-md text-[11px] font-medium transition-colors">प्रक्रिया</button>
                          <button onClick={() => updateOrderStatus(order.id, 'पूर्ण')} className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-md text-[11px] font-medium transition-colors">पूर्ण</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: DEALERS */}
          {activeTab === 'dealers' && (
            <div className="bg-white rounded-xl border border-zinc-200 shadow-2xs overflow-hidden">
              <div className="px-5 py-3 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/50">
                <span className="font-bold text-zinc-800 text-xs">बी2बी डीलर साझेदारी और केवाईसी सत्यापन</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-zinc-50/80 text-zinc-500 uppercase text-[10px] font-bold tracking-wider border-b border-zinc-200">
                      <th className="px-5 py-3 font-semibold">डीलर आईडी</th>
                      <th className="px-5 py-3 font-semibold">पार्टनर का नाम और राज्य</th>
                      <th className="px-5 py-3 font-semibold">आधिकारिक ईमेल</th>
                      <th className="px-5 py-3 font-semibold">व्हाट्सएप नंबर</th>
                      <th className="px-5 py-3 font-semibold">खाता स्थिति</th>
                      <th className="px-5 py-3 font-semibold text-right">सत्यापन</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {filteredDealers.map(dealer => (
                      <tr key={dealer.id} className="hover:bg-zinc-50/50 transition-colors">
                        <td className="px-5 py-3 font-mono font-semibold text-zinc-700">{dealer.id}</td>
                        <td className="px-5 py-3">
                          <div className="font-semibold text-zinc-900">{dealer.name}</div>
                          <div className="text-[10px] text-zinc-500 mt-0.5">{dealer.region}</div>
                        </td>
                        <td className="px-5 py-3 text-zinc-700">{dealer.email}</td>
                        <td className="px-5 py-3 text-zinc-700 font-mono">{dealer.phone}</td>
                        <td className="px-5 py-3">
                          <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            dealer.status === 'स्वीकृत' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}>
                            {dealer.status}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <button 
                            onClick={() => toggleDealerStatus(dealer.id)}
                            className={`px-3 py-1 rounded-md text-[11px] font-medium transition-colors ${
                              dealer.status === 'स्वीकृत' ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200' : 'bg-emerald-700 text-white hover:bg-emerald-800'
                            }`}
                          >
                            {dealer.status === 'स्वीकृत' ? 'निलंबित करें' : 'स्वीकृत करें'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: PRODUCTS & SKU */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-zinc-800 text-xs">वाटर प्यूरीफायर और एसकेयू कैटलॉग प्रबंधन</span>
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-2xs transition-colors"
                >
                  <Plus size={14} /> नया उत्पाद जोड़ें
                </button>
              </div>

              {showAddModal && (
                <div className="bg-white p-4 rounded-xl border border-emerald-200 shadow-sm">
                  <h3 className="text-xs font-bold text-zinc-900 mb-3">नया उत्पाद या एसकेयू जोड़ें</h3>
                  <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    <input
                      type="text"
                      placeholder="उत्पाद का नाम"
                      value={newProduct.name}
                      onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                      className="px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                      required
                    />
                    <select
                      value={newProduct.category}
                      onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                      className="px-3 py-1.5 border border-zinc-200 rounded-lg text-xs bg-white"
                    >
                      <option value="आरओ सिस्टम">आरओ सिस्टम</option>
                      <option value="वाटर डिस्पेंसर">वाटर डिस्पेंसर</option>
                      <option value="कमर्शियल आरओ">कमर्शियल आरओ</option>
                      <option value="स्पेयर पार्ट्स">स्पेयर पार्ट्स</option>
                    </select>
                    <input
                      type="text"
                      placeholder="खुदरा मूल्य (₹)"
                      value={newProduct.price}
                      onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                      className="px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                      required
                    />
                    <input
                      type="text"
                      placeholder="डीलर मूल्य (₹)"
                      value={newProduct.dealerPrice}
                      onChange={e => setNewProduct({...newProduct, dealerPrice: e.target.value})}
                      className="px-3 py-1.5 border border-zinc-200 rounded-lg text-xs"
                      required
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="स्टॉक"
                        value={newProduct.stock}
                        onChange={e => setNewProduct({...newProduct, stock: e.target.value})}
                        className="px-3 py-1.5 border border-zinc-200 rounded-lg text-xs flex-1"
                        required
                      />
                      <button type="submit" className="px-3 py-1.5 bg-emerald-700 text-white rounded-lg text-xs font-semibold">सहेजें</button>
                      <button type="button" onClick={() => setShowAddModal(false)} className="px-3 py-1.5 bg-zinc-200 text-zinc-700 rounded-lg text-xs">रद्द</button>
                    </div>
                  </form>
                </div>
              )}

              <div className="bg-white rounded-xl border border-zinc-200 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-zinc-50/80 text-zinc-500 uppercase text-[10px] font-bold tracking-wider border-b border-zinc-200">
                        <th className="px-5 py-3 font-semibold">एसकेयू आईडी</th>
                        <th className="px-5 py-3 font-semibold">उत्पाद नाम और श्रेणी</th>
                        <th className="px-5 py-3 font-semibold">खुदरा मूल्य</th>
                        <th className="px-5 py-3 font-semibold">डीलर मूल्य (विशेष)</th>
                        <th className="px-5 py-3 font-semibold">स्टॉक स्तर</th>
                        <th className="px-5 py-3 font-semibold text-right">कार्रवाई</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                      {filteredProducts.map(prod => (
                        <tr key={prod.id} className="hover:bg-zinc-50/50 transition-colors">
                          <td className="px-5 py-3 font-mono font-semibold text-emerald-700">{prod.id}</td>
                          <td className="px-5 py-3">
                            <div className="font-semibold text-zinc-900">{prod.name}</div>
                            <div className="text-[10px] text-zinc-500 mt-0.5">{prod.category}</div>
                          </td>
                          <td className="px-5 py-3 font-bold text-zinc-900 font-mono">{prod.price}</td>
                          <td className="px-5 py-3 font-bold text-emerald-600 font-mono">{prod.dealerPrice}</td>
                          <td className="px-5 py-3">
                            <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {prod.stock}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-right">
                            <button 
                              onClick={() => deleteProduct(prod.id)}
                              className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-md transition-colors"
                              title="हटाएं"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SERVICES */}
          {activeTab === 'services' && (
            <div className="bg-white rounded-xl border border-zinc-200 shadow-2xs overflow-hidden">
              <div className="px-5 py-3 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/50">
                <span className="font-bold text-zinc-800 text-xs">सर्विस और मेंटेनेंस टिकटिंग हब</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-zinc-50/80 text-zinc-500 uppercase text-[10px] font-bold tracking-wider border-b border-zinc-200">
                      <th className="px-5 py-3 font-semibold">टिकट आईडी</th>
                      <th className="px-5 py-3 font-semibold">ग्राहक</th>
                      <th className="px-5 py-3 font-semibold">समस्या विवरण</th>
                      <th className="px-5 py-3 font-semibold">प्राथमिकता</th>
                      <th className="px-5 py-3 font-semibold">रिपोर्ट की तारीख</th>
                      <th className="px-5 py-3 font-semibold">स्थिति</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {filteredServices.map(srv => (
                      <tr key={srv.id} className="hover:bg-zinc-50/50 transition-colors">
                        <td className="px-5 py-3 font-mono font-semibold text-emerald-700">{srv.id}</td>
                        <td className="px-5 py-3 font-semibold text-zinc-900">{srv.customer}</td>
                        <td className="px-5 py-3 text-zinc-700">{srv.issue}</td>
                        <td className="px-5 py-3">
                          <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${srv.priority === 'उच्च' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-amber-50 text-amber-800 border border-amber-200'}`}>
                            {srv.priority}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-zinc-500 text-[10px]">{srv.date}</td>
                        <td className="px-5 py-3">
                          <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-100 text-zinc-800 border border-zinc-200">
                            {srv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
