import React from 'react';
import Sidebar from '../../components/Sidebar';

export default function AdminDashboard(){
  const links = [
    { to: '/admin/users', label: 'Manage Users' },
    { to: '/admin/theatres', label: 'Manage Theatres' },
    { to: '/admin/approvals', label: 'Approvals' },
  ];
  return (
    <div style={{display:'flex'}}>
      <Sidebar links={links} />
      <div style={{padding:20}}> <h2>Admin Dashboard</h2></div>
    </div>
  )
}
