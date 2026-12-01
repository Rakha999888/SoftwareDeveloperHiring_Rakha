import React from 'react';
import { ShoppingBag, Building2, ShieldCheck, ArrowRight } from 'lucide-react';

export default function RoleSelector({ onSelectRole }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6 selection:bg-emerald-500 selection:text-white">
      <div className="max-w-4xl w-full mx-auto text-center space-y-8">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium tracking-wide">
            <span>कैलिफ़्को इंडिया (Califnco Enterprise OS)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            पोर्टल भूमिका चुनें (Select Portal Role)
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            वॉटर प्यूरीफायर ई-कॉमर्स और एडमिनिस्ट्रेशन इकोसिस्टम के लिए अपनी भूमिका का चयन करें।
          </p>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          
          {/* Customer Role */}
          <div 
            onClick={() => onSelectRole('customer')}
            className="group relative bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 rounded-2xl p-6 text-left transition-all duration-300 cursor-pointer shadow-lg hover:shadow-emerald-500/5 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShoppingBag size={24} />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">ग्राहक (Customer)</span>
                <h2 className="text-lg font-bold text-white">खुदरा ग्राहक पोर्टल</h2>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                वॉटर प्यूरीफायर कैटलॉग ब्राउज़ करें, कार्ट में जोड़ें, रेज़रपे (Test Mode) से भुगतान करें और सर्विस बुकिंग प्रबंधित करें।
              </p>
            </div>
            <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-emerald-400 group-hover:gap-3 transition-all">
              <span>प्रवेश करें</span>
              <ArrowRight size={14} />
            </div>
          </div>

          {/* Dealer Role */}
          <div 
            onClick={() => onSelectRole('dealer')}
            className="group relative bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 rounded-2xl p-6 text-left transition-all duration-300 cursor-pointer shadow-lg hover:shadow-emerald-500/5 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Building2 size={24} />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-blue-400 uppercase tracking-wider">बी2बी डीलर (B2B Dealer)</span>
                <h2 className="text-lg font-bold text-white">थोक डीलर पोर्टल</h2>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                विशेष थोक मूल्य (Wholesale Pricing), बल्क ऑर्डर, डीलर केवाईसी सत्यापन स्थिति और पार्टनर इन्वेंट्री का प्रबंधन।
              </p>
            </div>
            <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-blue-400 group-hover:gap-3 transition-all">
              <span>प्रवेश करें</span>
              <ArrowRight size={14} />
            </div>
          </div>

          {/* Admin Role */}
          <div 
            onClick={() => onSelectRole('admin')}
            className="group relative bg-zinc-900/80 hover:bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 rounded-2xl p-6 text-left transition-all duration-300 cursor-pointer shadow-lg hover:shadow-emerald-500/5 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-purple-400 uppercase tracking-wider">एडमिन (Admin)</span>
                <h2 className="text-lg font-bold text-white">एडमिनिस्ट्रेशन पैनल</h2>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                ऑर्डर प्रबंधन, डीलर केवाईसी स्वीकृति, उत्पाद एसकेयू नियंत्रण, और मेंटेनेंस सर्विस डेस्क हब।
              </p>
            </div>
            <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-purple-400 group-hover:gap-3 transition-all">
              <span>प्रवेश करें</span>
              <ArrowRight size={14} />
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="pt-8 text-xs text-zinc-500 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>कैलिफ़्को इंडिया वाटर प्यूरीफायर एंटरप्राइज़ ओएस — राउंड 1 असाइनमेंट</span>
          <span>क्लाउड फ़ायरस्टोर रीयल-टाइम सिंक • मुद्रा: ₹ (INR)</span>
        </div>

      </div>
    </div>
  );
}
