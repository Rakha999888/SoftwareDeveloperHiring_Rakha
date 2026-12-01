import React, { useState } from 'react';
import { Building2, ArrowLeft, Package, CheckCircle2, AlertCircle, ShoppingCart, Truck, ShieldCheck, FileText } from 'lucide-react';

export default function DealerPortal({ onBackToRoleSelect }) {
  const [bulkOrders, setBulkOrders] = useState([]);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const wholesaleProducts = [
    { id: 'WHS-501', name: 'कैलिफ़्को कमर्शियल आरओ प्लांट (100 LPH)', retailPrice: 22000, dealerPrice: 15399, minQty: 5, stock: 214 },
    { id: 'WHS-502', name: 'कैलिफ़्को यूवी वाटर डिस्पेंसर (थोक पैक)', retailPrice: 48000, dealerPrice: 33600, minQty: 20, stock: 72 },
    { id: 'WHS-503', name: 'रो+यूवी+एमएफ घरेलू मॉडल (बल्क)', retailPrice: 12000, dealerPrice: 8400, minQty: 2, stock: 150 },
    { id: 'WHS-504', name: 'रिप्लेसमेंट कार्ट्रिज सेट (10 पीस बॉक्स)', retailPrice: 12000, dealerPrice: 8400, minQty: 5, stock: 438 },
    { id: 'WHS-505', name: 'कैलिफ़्को अल्कलाइन स्मार्ट आरओ (बल्क 5 पैक)', retailPrice: 15000, dealerPrice: 10500, minQty: 5, stock: 187 },
    { id: 'WHS-506', name: 'कैलिफ़्को कॉपर प्रो प्यूरीफायर (केस)', retailPrice: 12000, dealerPrice: 8400, minQty: 5, stock: 93 },
    { id: 'WHS-507', name: 'आरओ मेम्ब्रेन 100 GPD (25 पीस कार्टन)', retailPrice: 12000, dealerPrice: 8400, minQty: 10, stock: 92 },
    { id: 'WHS-508', name: 'बूस्टर पंप 100GPD (10 यूनिट बॉक्स)', retailPrice: 48000, dealerPrice: 33600, minQty: 5, stock: 464 },
    { id: 'WHS-509', name: 'एसएमपीएस 24V एडॉप्टर (20 पीस)', retailPrice: 12000, dealerPrice: 8400, minQty: 5, stock: 452 },
    { id: 'WHS-510', name: 'फूड ग्रेड ट्यूबिंग पाइप रोल (50 मीटर)', retailPrice: 65000, dealerPrice: 45500, minQty: 20, stock: 424 },
    { id: 'WHS-511', name: 'यूएफ मेम्ब्रेन (20 पीस पैक)', retailPrice: 65000, dealerPrice: 45500, minQty: 2, stock: 181 },
    { id: 'WHS-512', name: 'जिंक अल्कलाइन कार्ट्रिज (15 पीस)', retailPrice: 5000, dealerPrice: 3500, minQty: 20, stock: 224 },
    { id: 'WHS-513', name: 'कैलिफ़्को 50LPH कमर्शियल प्लांट', retailPrice: 65000, dealerPrice: 45500, minQty: 5, stock: 480 },
    { id: 'WHS-514', name: 'कैलिफ़्को 250LPH इंडस्ट्रियल प्लांट', retailPrice: 12000, dealerPrice: 8400, minQty: 5, stock: 362 },
    { id: 'WHS-515', name: 'स्टेनलेस स्टील वाटर चिलर (80L)', retailPrice: 5000, dealerPrice: 3500, minQty: 2, stock: 456 },
    { id: 'WHS-516', name: 'हॉट एंड कोल्ड डिस्पेंसर (थोक 5 पैक)', retailPrice: 8000, dealerPrice: 5600, minQty: 20, stock: 225 },
    { id: 'WHS-517', name: 'ऑटो फ्लश वाल्व (50 पीस बॉक्स)', retailPrice: 5000, dealerPrice: 3500, minQty: 2, stock: 403 },
    { id: 'WHS-518', name: 'सोनेॉइड वाल्व 24V (30 पीस)', retailPrice: 15000, dealerPrice: 10500, minQty: 10, stock: 491 },
    { id: 'WHS-519', name: 'टीडीएस मीटर डिजिटल (50 पीस)', retailPrice: 65000, dealerPrice: 45500, minQty: 10, stock: 392 },
    { id: 'WHS-520', name: 'वाटर लीकेज अलार्म (25 पीस)', retailPrice: 8000, dealerPrice: 5600, minQty: 20, stock: 211 },
    { id: 'WHS-521', name: 'प्री-फिल्टर हाउसिंग सेट (20 पीस)', retailPrice: 48000, dealerPrice: 33600, minQty: 5, stock: 444 },
    { id: 'WHS-522', name: 'एंटी-स्केल मैग्नेटिक डिवाइस (10 पीस)', retailPrice: 65000, dealerPrice: 45500, minQty: 10, stock: 465 },
    { id: 'WHS-523', name: 'मिनरल स्टोन कार्ट्रिज (30 पीस)', retailPrice: 8000, dealerPrice: 5600, minQty: 5, stock: 470 },
    { id: 'WHS-524', name: 'कैलिफ़्को कॉम्पैक्ट आरओ (10 यूनिट)', retailPrice: 22000, dealerPrice: 15399, minQty: 20, stock: 462 },
    { id: 'WHS-525', name: 'कैलिफ़्को हेरिटेज कॉपर (8 यूनिट)', retailPrice: 15000, dealerPrice: 10500, minQty: 20, stock: 242 },
  ];

  const handleBulkOrder = (prod) => {
    setBulkOrders([...bulkOrders, prod]);
    setOrderSubmitted(true);
    setTimeout(() => setOrderSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans text-zinc-900 antialiased">
      {/* Top Header */}
      <header className="bg-zinc-950 text-white border-b border-zinc-800 h-16 px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBackToRoleSelect}
            className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-lg transition-colors border border-zinc-800"
          >
            <ArrowLeft size={14} />
            <span>भूमिका बदलें</span>
          </button>
          <div className="h-5 w-px bg-zinc-800"></div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
              B2B
            </div>
            <span className="text-xs font-bold tracking-tight text-white">कैलिफ़्को बी2बी डीलर पोर्टल (Wholesale Network)</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-lg text-xs font-semibold">
            <ShieldCheck size={14} />
            <span>KYC सत्यापित डीलर (Approved Partner)</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6 text-left">
        
        {/* Dealer Stats Header */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-1 shadow-2xs">
            <p className="text-[11px] font-semibold text-zinc-500">डीलर पार्टनर आईडी</p>
            <p className="text-base font-bold text-zinc-900">CF-DL-8849 (Mumbai Region)</p>
            <p className="text-[10px] text-emerald-600 font-medium">थोक छूट स्तर: गोल्ड पार्टनर (32%)</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-1 shadow-2xs">
            <p className="text-[11px] font-semibold text-zinc-500">कुल थोक क्रेडिट सीमा</p>
            <p className="text-base font-bold text-zinc-900">₹5,00,000</p>
            <p className="text-[10px] text-blue-600 font-medium">उपलब्ध क्रेडिट: ₹4,25,000</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-1 shadow-2xs">
            <p className="text-[11px] font-semibold text-zinc-500">बल्क ऑर्डर स्थिति</p>
            <p className="text-base font-bold text-zinc-900">3 सक्रिय शिपमेंट</p>
            <p className="text-[10px] text-emerald-600 font-medium">समय पर डिलीवरी: 99.4%</p>
          </div>
        </div>

        {/* Wholesale Catalog */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-zinc-900">विशेष डीलर थोक मूल्य सूची (Wholesale Bulk Catalog)</h2>
              <p className="text-xs text-zinc-500">खुदरा मूल्य पर भारी छूट और न्यूनतम ऑर्डर मात्रा (MOQ) के साथ सीधे कारखाने से आपूर्ति।</p>
            </div>
            {orderSubmitted && (
              <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-1.5 animate-in fade-in">
                <CheckCircle2 size={14} />
                <span>बल्क ऑर्डर सफलतापूर्वक सबमिट हो गया!</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {wholesaleProducts.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-zinc-200 p-6 flex flex-col justify-between space-y-4 shadow-sm hover:border-blue-500/50 transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">{item.id}</span>
                    <span className="text-xs font-medium text-zinc-500">उपलब्ध स्टॉक: {item.stock} यूनिट</span>
                  </div>
                  <h3 className="text-sm font-bold text-zinc-900">{item.name}</h3>
                  <div className="grid grid-cols-2 gap-3 bg-zinc-50 p-3 rounded-lg border border-zinc-100 text-xs">
                    <div>
                      <span className="text-zinc-400 block text-[10px]">खुदरा मूल्य (MRP)</span>
                      <span className="font-semibold text-zinc-700 line-through">₹{item.retailPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="text-emerald-600 block text-[10px] font-bold">डीलर थोक मूल्य</span>
                      <span className="font-extrabold text-emerald-700 text-sm">₹{item.dealerPrice.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 font-medium">
                    <Package size={14} className="text-zinc-400" />
                    <span>न्यूनतम ऑर्डर मात्रा (MOQ): {item.minQty} यूनिट</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                  <span className="text-[11px] text-zinc-400">क्रेडिट अवधि: 30 दिन</span>
                  <button 
                    onClick={() => handleBulkOrder(item)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors shadow-2xs flex items-center gap-1.5"
                  >
                    <ShoppingCart size={13} />
                    <span>बल्क ऑर्डर बुक करें</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}
