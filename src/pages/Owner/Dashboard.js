import React from 'react';
import Sidebar from '../../components/Sidebar';

export default function OwnerDashboard(){
  const links = [
    { to: '/owner/add-movie', label: 'Add / Edit Movie' },
    { to: '/owner/manage-shows', label: 'Manage Shows' },
    { to: '/owner/bookings', label: 'View Bookings' },
  ];
  return (
    <div style={{display:'flex'}}>
      <Sidebar links={links} />
      <div style={{padding:20}}> <h2>Theatre Owner Dashboard</h2></div>
    </div>
  )
}
