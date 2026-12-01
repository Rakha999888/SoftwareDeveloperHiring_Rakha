import React, { useState } from 'react';
import { ShieldCheck, ArrowLeft, Users, ShoppingBag, Wrench, CheckCircle, XCircle, Search, TrendingUp, DollarSign } from 'lucide-react';

export default function AdminDashboard({ onBackToRoleSelect }) {
  const [activeTab, setActiveTab] = useState('orders');
  const [dealers, setDealers] = useState([
    { id: 'DL-801', name: 'राज ट्रेडर्स, मुंबई', gst: '27AAAAA0000A1Z5', status: 'pending', amount: '₹1,50,000' },
    { id: 'DL-802', name: 'बालाजी वाटर सॉल्यूशंस, दिल्ली', gst: '07BBBBB1111B2Z6', status: 'approved', amount: '₹3,20,000' },
    { id: 'DL-803', name: 'गंगा एंटरप्राइजेस, पटना', gst: '10CCCCC2222C3Z7', status: 'pending', amount: '₹95,000' }
  ]);

  const toggleDealerStatus = (id, newStatus) => {
    setDealers(dealers.map(d => d.id === id ? { ...d, status: newStatus } : d));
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
            <div className="w-7 h-7 rounded-lg bg-purple-600 text-white font-bold text-xs flex items-center justify-center">
              ADM
            </div>
            <span className="text-xs font-bold tracking-tight text-white">कैलिफ़्को एडमिनिस्ट्रेशन पैनल (Admin Dashboard)</span>
          </div>
        </div>

        <nav className="flex items-center gap-1 bg-zinc-900 p-1 rounded-lg text-xs font-medium border border-zinc-800">
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 rounded-md transition-colors ${activeTab === 'orders' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-white'}`}
          >
            ऑर्डर प्रबंधन
          </button>
          <button 
            onClick={() => setActiveTab('dealers')}
            className={`px-3 py-1.5 rounded-md transition-colors ${activeTab === 'dealers' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-white'}`}
          >
            डीलर केवाईसी स्वीकृति
          </button>
          <button 
            onClick={() => setActiveTab('service')}
            className={`px-3 py-1.5 rounded-md transition-colors ${activeTab === 'service' ? 'bg-zinc-800 text-white font-semibold' : 'text-zinc-400 hover:text-white'}`}
          >
            सर्विस डेस्क हब
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6 text-left">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-1 shadow-2xs">
            <p className="text-[11px] font-semibold text-zinc-500">कुल मासिक राजस्व</p>
            <p className="text-lg font-extrabold text-zinc-900">₹48,92,000</p>
            <p className="text-[10px] text-emerald-600 font-medium">+18.4% पिछले महीने से</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-1 shadow-2xs">
            <p className="text-[11px] font-semibold text-zinc-500">सक्रिय ऑर्डर</p>
            <p className="text-lg font-extrabold text-zinc-900">342 यूनिट</p>
            <p className="text-[10px] text-blue-600 font-medium">98.2% समय पर डिलीवरी</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-1 shadow-2xs">
            <p className="text-[11px] font-semibold text-zinc-500">पंजीकृत डीलर</p>
            <p className="text-lg font-extrabold text-zinc-900">84 पार्टर्स</p>
            <p className="text-[10px] text-purple-600 font-medium">2 नए अनुमोदन प्रतीक्षित</p>
          </div>
          <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-1 shadow-2xs">
            <p className="text-[11px] font-semibold text-zinc-500">सर्विस टिकट</p>
            <p className="text-lg font-extrabold text-zinc-900">14 लंबित</p>
            <p className="text-[10px] text-amber-600 font-medium">औसत समाधान समय: 4.2 घंटे</p>
          </div>
        </div>

        {activeTab === 'orders' && (
          <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-zinc-900">कस्टमर और डीलर ऑर्डर प्रबंधन (Order Management)</h2>
                <p className="text-xs text-zinc-500">सभी इनकमिंग ऑर्डर्स और शिपमेंट की स्थिति की निगरानी।</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600 font-semibold">
                  <tr>
                    <th className="p-3">ऑर्डर आईडी</th>
                    <th className="p-3">ग्राहक / डीलर नाम</th>
                    <th className="p-3">उत्पाद</th>
                    <th className="p-3">कुल मूल्य</th>
                    <th className="p-3">भुगतान स्थिति</th>
                    <th className="p-3">शिपिंग स्थिति</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 font-medium text-zinc-800">
                  <tr>
                    <td className="p-3 font-bold text-zinc-900">#ORD-9021</td>
                    <td className="p-3">राहुल शर्मा (खुदरा)</td>
                    <td className="p-3">कैलिफ़्को रो+यूवी+एमएफ प्यूरीफायर</td>
                    <td className="p-3 font-extrabold text-zinc-900">₹14,999</td>
                    <td className="p-3"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">सफल (Paid)</span></td>
                    <td className="p-3"><span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-[10px]">डिस्पैच होने वाला है</span></td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-zinc-900">#ORD-9022</td>
                    <td className="p-3">राज ट्रेडर्स (बी2बी डीलर)</td>
                    <td className="p-3">कमर्शियल आरओ प्लांट (100 LPH)</td>
                    <td className="p-3 font-extrabold text-zinc-900">₹48,000</td>
                    <td className="p-3"><span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-bold">क्रेडिट पर स्वीकृत</span></td>
                    <td className="p-3"><span className="bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-[10px]">पैक किया जा रहा है</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'dealers' && (
          <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-4 shadow-sm">
            <div>
              <h2 className="text-sm font-bold text-zinc-900">डीलर केवाईसी स्वीकृति और सत्यापन (Dealer Approval & KYC)</h2>
              <p className="text-xs text-zinc-500">नए थोक डीलरों के जीएसटी (GST) और व्यावसायिक दस्तावेजों की समीक्षा करें।</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600 font-semibold">
                  <tr>
                    <th className="p-3">डीलर आईडी</th>
                    <th className="p-3">व्यापार का नाम</th>
                    <th className="p-3">जीएसटी नंबर (GSTIN)</th>
                    <th className="p-3">प्रस्तावित वॉल्यूम</th>
                    <th className="p-3">स्थिति</th>
                    <th className="p-3 text-right">कारवाई</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 font-medium text-zinc-800">
                  {dealers.map((dealer) => (
                    <tr key={dealer.id}>
                      <td className="p-3 font-bold text-zinc-900">{dealer.id}</td>
                      <td className="p-3">{dealer.name}</td>
                      <td className="p-3 font-mono text-zinc-600">{dealer.gst}</td>
                      <td className="p-3 font-bold text-zinc-900">{dealer.amount}</td>
                      <td className="p-3">
                        {dealer.status === 'approved' ? (
                          <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded text-[10px] font-bold">स्वीकृत (Approved)</span>
                        ) : (
                          <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded text-[10px] font-bold">लंबित समीक्षा (Pending)</span>
                        )}
                      </td>
                      <td className="p-3 text-right space-x-2">
                        {dealer.status !== 'approved' && (
                          <button 
                            onClick={() => toggleDealerStatus(dealer.id, 'approved')}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded text-[11px] font-semibold"
                          >
                            स्वीकृत करें
                          </button>
                        )}
                        <button 
                          onClick={() => toggleDealerStatus(dealer.id, 'rejected')}
                          className="bg-zinc-100 hover:bg-zinc-200 text-zinc-700 px-3 py-1 rounded text-[11px] font-semibold"
                        >
                          अस्वीकृत
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'service' && (
          <div className="bg-white rounded-xl border border-zinc-200 p-6 space-y-4 shadow-sm">
            <div>
              <h2 className="text-sm font-bold text-zinc-900">सर्विस डेस्क और मेंटेनेंस हब (Service Desk)</h2>
              <p className="text-xs text-zinc-500">तकनीशियनों को टिकट असाइन करें और इंस्टॉलेशन अनुरोधों की निगरानी करें।</p>
            </div>
            <div className="space-y-3">
              <div className="bg-zinc-50 border border-zinc-200/80 rounded-xl p-4 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-zinc-900">#SRV-9082</span>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">तकनीशियन असाइन होना बाकी</span>
                  </div>
                  <p className="text-xs text-zinc-600 font-medium">ग्राहक: राहुल शर्मा — वार्षिक रखरखाव अनुबंध (AMC Service)</p>
                  <p className="text-[11px] text-zinc-400">पता: अंधेरी वेस्ट, मुंबई • पिनकोड: 400053</p>
                </div>
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-2xs">
                  तकनीशियन असाइन करें
                </button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
