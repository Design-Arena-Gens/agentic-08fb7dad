'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Dashboard from '@/components/Dashboard';
import Inventory from '@/components/Inventory';
import Requisitions from '@/components/Requisitions';
import Assets from '@/components/Assets';
import Alerts from '@/components/Alerts';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'inventory':
        return <Inventory />;
      case 'requisitions':
        return <Requisitions />;
      case 'assets':
        return <Assets />;
      case 'alerts':
        return <Alerts />;
      case 'stock-movement':
        return (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Stock Movement</h2>
            <p className="text-gray-600">
              Track gate entries, quality checks, and stock transfers with complete audit trail.
            </p>
          </div>
        );
      case 'reports':
        return (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Reports & Analytics</h2>
            <p className="text-gray-600">
              Generate comprehensive reports for inventory, requisitions, and asset management.
            </p>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
            <p className="text-gray-600">
              Configure system settings, user roles, and access controls.
            </p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto p-6">
        {renderContent()}
      </main>
    </div>
  );
}
