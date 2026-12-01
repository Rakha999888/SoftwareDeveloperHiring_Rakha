import React, { useState } from 'react';
import { ShoppingCart, Users, Wrench, Package, CheckCircle, XCircle, Clock, TrendingUp, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('orders');

  // Mock initial state for demo / live inspection
  const [orders, setOrders] = useState([
    { id: 'ORD-9021', customer: 'Budi Santoso', type: 'Customer', items: 'AquaShield RO Model-001', total: '₹18,500', status: 'Processing', date: '2026-12-01 10:24' },
    { id: 'ORD-9022', customer: 'Siti Rahma (Dealer)', type: 'Dealer', items: 'PureClean Dispenser Model-012 x5', total: '₹45,000', status: 'Pending', date: '2026-12-01 11:05' },
  ]);

  const [dealers, setDealers] = useState([
    { id: 'DLR-101', name: 'Siti Rahma', email: 'siti@dealer.com', status: 'Pending Approval', phone: '+91 98765 43210' },
    { id: 'DLR-102', name: 'Rahmat Hidayat', email: 'rahmat@dealer.com', status: 'Approved', phone: '+91 91234 56789' },
  ]);

  const [services, setServices] = useState([
    { id: 'SRV-301', customer: 'Andi Pratama', issue: 'Filter replacement & routine maintenance', status: 'Open', date: '2026-12-01' },
  ]);

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const toggleDealerStatus = (id) => {
    setDealers(dealers.map(d => d.id === id ? { ...d, status: d.status === 'Approved' ? 'Rejected' : 'Approved' } : d));
  };

  return (
    <div className="min-h-screen bg-slate-100 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="text-blue-500" /> Califnco Admin
          </h1>
          <p className="text-xs text-slate-500 mt-1">Water Purifier Enterprise Portal</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'orders' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <ShoppingCart size={18} /> Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('dealers')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'dealers' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <Users size={18} /> Dealer Approvals
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${activeTab === 'services' ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <Wrench size={18} /> Service Desk
          </button>
        </nav>
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
          Vercel Production Live • v1.0
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 px-8 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800 capitalize">{activeTab} Management</h2>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
              ● System Online (Firebase Connected)
            </span>
            <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
              AD
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-8 flex-1 overflow-y-auto">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Total Orders</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{orders.length}</p>
                </div>
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><ShoppingCart size={22} /></div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Pending Dealers</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{dealers.filter(d => d.status === 'Pending Approval').length}</p>
                </div>
                <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Users size={22} /></div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Service Tickets</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{services.length}</p>
                </div>
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg"><Wrench size={22} /></div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Catalog Items</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">54</p>
                </div>
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><Package size={22} /></div>
              </div>
            </div>
          </div>

          {/* Tab 1: Orders */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 font-semibold text-slate-800">Live Orders & Transactions</div>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 uppercase text-xs border-b border-slate-200">
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer / Dealer</th>
                    <th className="p-4">Items</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50">
                      <td className="p-4 font-medium text-blue-600">{order.id}</td>
                      <td className="p-4">
                        <div className="font-medium text-slate-900">{order.customer}</div>
                        <div className="text-xs text-slate-500">{order.type}</div>
                      </td>
                      <td className="p-4 text-slate-600">{order.items}</td>
                      <td className="p-4 font-semibold text-slate-900">{order.total}</td>
                      <td className="p-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${order.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : order.status === 'Processing' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 flex gap-2">
                        <button onClick={() => updateOrderStatus(order.id, 'Processing')} className="px-3 py-1 bg-blue-50 text-blue-600 rounded text-xs font-medium hover:bg-blue-100">Process</button>
                        <button onClick={() => updateOrderStatus(order.id, 'Completed')} className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded text-xs font-medium hover:bg-emerald-100">Complete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 2: Dealers */}
          {activeTab === 'dealers' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 font-semibold text-slate-800">Dealer Approvals & Management</div>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 uppercase text-xs border-b border-slate-200">
                    <th className="p-4">Dealer ID</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {dealers.map(dealer => (
                    <tr key={dealer.id} className="hover:bg-slate-50">
                      <td className="p-4 font-medium text-slate-700">{dealer.id}</td>
                      <td className="p-4 font-semibold text-slate-900">{dealer.name}</td>
                      <td className="p-4 text-slate-600">{dealer.email}</td>
                      <td className="p-4 text-slate-600">{dealer.phone}</td>
                      <td className="p-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${dealer.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : dealer.status === 'Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}`}>
                          {dealer.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <button 
                          onClick={() => toggleDealerStatus(dealer.id)}
                          className={`px-3 py-1 rounded text-xs font-medium ${dealer.status === 'Approved' ? 'bg-rose-50 text-rose-600 hover:bg-rose-100' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'}`}
                        >
                          {dealer.status === 'Approved' ? 'Revoke / Reject' : 'Approve Dealer'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 3: Services */}
          {activeTab === 'services' && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 font-semibold text-slate-800">Service Desk & Maintenance Requests</div>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 uppercase text-xs border-b border-slate-200">
                    <th className="p-4">Ticket ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Issue Description</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {services.map(srv => (
                    <tr key={srv.id} className="hover:bg-slate-50">
                      <td className="p-4 font-medium text-indigo-600">{srv.id}</td>
                      <td className="p-4 font-medium text-slate-900">{srv.customer}</td>
                      <td className="p-4 text-slate-600">{srv.issue}</td>
                      <td className="p-4 text-slate-500">{srv.date}</td>
                      <td className="p-4">
                        <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {srv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
