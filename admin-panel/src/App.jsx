import React, { useState } from 'react';
import RoleSelector from './RoleSelector';
import CustomerPortal from './CustomerPortal';
import DealerPortal from './DealerPortal';
import AdminDashboard from './AdminDashboard';

export default function App() {
  const [selectedRole, setSelectedRole] = useState(null); // 'customer', 'dealer', 'admin'

  if (!selectedRole) {
    return <RoleSelector onSelectRole={(role) => setSelectedRole(role)} />;
  }

  if (selectedRole === 'customer') {
    return <CustomerPortal onBackToRoleSelect={() => setSelectedRole(null)} />;
  }

  if (selectedRole === 'dealer') {
    return <DealerPortal onBackToRoleSelect={() => setSelectedRole(null)} />;
  }

  if (selectedRole === 'admin') {
    return <AdminDashboard onBackToRoleSelect={() => setSelectedRole(null)} />;
  }

  return <RoleSelector onSelectRole={(role) => setSelectedRole(role)} />;
}
