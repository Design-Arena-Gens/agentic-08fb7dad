'use client';

import { useStore } from '@/lib/store';
import { formatCurrency, isLowStock, isExpiringBatch } from '@/lib/utils';
import {
  Package,
  AlertTriangle,
  FileText,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Box,
  Calendar
} from 'lucide-react';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend } from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const { medicines, requisitions, assets } = useStore();

  const totalMedicines = medicines.length;
  const lowStockItems = medicines.filter(isLowStock).length;
  const expiringItems = medicines.filter((m) =>
    m.batches.some((b) => isExpiringBatch(b, 90))
  ).length;
  const totalAssets = assets.length;
  const pendingRequisitions = requisitions.filter((r) => r.status === 'PENDING').length;
  const emergencyRequisitions = requisitions.filter((r) => r.priority === 'EMERGENCY').length;

  const stockValue = medicines.reduce(
    (sum, m) => sum + m.batches.reduce((bsum, b) => bsum + b.availableQuantity * b.unitPrice, 0),
    0
  );
  const assetValue = assets.reduce((sum, a) => sum + a.currentValue, 0);

  const stats = [
    {
      label: 'Total Medicines',
      value: totalMedicines,
      icon: Package,
      color: 'bg-blue-500',
      change: '+12%',
      trend: 'up',
    },
    {
      label: 'Low Stock Items',
      value: lowStockItems,
      icon: AlertTriangle,
      color: 'bg-orange-500',
      change: '-5%',
      trend: 'down',
    },
    {
      label: 'Pending Requisitions',
      value: pendingRequisitions,
      icon: FileText,
      color: 'bg-purple-500',
      change: '+8%',
      trend: 'up',
    },
    {
      label: 'Total Assets',
      value: totalAssets,
      icon: Box,
      color: 'bg-green-500',
      change: '+3%',
      trend: 'up',
    },
  ];

  // ABC-VED Classification Data
  const abcData = {
    labels: ['A Class', 'B Class', 'C Class'],
    datasets: [
      {
        data: [
          medicines.filter((m) => m.abcClassification === 'A').length,
          medicines.filter((m) => m.abcClassification === 'B').length,
          medicines.filter((m) => m.abcClassification === 'C').length,
        ],
        backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899'],
      },
    ],
  };

  const vedData = {
    labels: ['Vital', 'Essential', 'Desirable'],
    datasets: [
      {
        data: [
          medicines.filter((m) => m.vedClassification === 'V').length,
          medicines.filter((m) => m.vedClassification === 'E').length,
          medicines.filter((m) => m.vedClassification === 'D').length,
        ],
        backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
      },
    ],
  };

  // Project Distribution
  const projectData = {
    labels: ['Project 108', 'Project 104', 'Project 1962'],
    datasets: [
      {
        label: 'Medicines Count',
        data: [
          medicines.filter((m) => m.project === '108').length,
          medicines.filter((m) => m.project === '104').length,
          medicines.filter((m) => m.project === '1962').length,
        ],
        backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899'],
      },
    ],
  };

  // Stock Value Trend (mock data)
  const stockTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Stock Value (₹)',
        data: [2500000, 2800000, 2600000, 3000000, 3200000, stockValue],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-600 mt-1">Real-time insights for BAVYA inventory system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
                    )}
                    <span
                      className={`text-sm ${
                        stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                      }`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last month</span>
                  </div>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Stock Value</h3>
            <DollarSign className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-primary-600">{formatCurrency(stockValue)}</p>
          <p className="text-sm text-gray-600 mt-2">Total inventory valuation</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Asset Value</h3>
            <Box className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-green-600">{formatCurrency(assetValue)}</p>
          <p className="text-sm text-gray-600 mt-2">Total asset valuation</p>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Critical Alerts</h3>
          <AlertTriangle className="w-5 h-5 text-orange-500" />
        </div>
        <div className="space-y-3">
          {emergencyRequisitions > 0 && (
            <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-900">
                  {emergencyRequisitions} Emergency Requisition{emergencyRequisitions > 1 ? 's' : ''}
                </p>
                <p className="text-xs text-red-700 mt-1">Immediate attention required for 108 supplies</p>
              </div>
            </div>
          )}
          {lowStockItems > 0 && (
            <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
              <Package className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-orange-900">
                  {lowStockItems} Low Stock Item{lowStockItems > 1 ? 's' : ''}
                </p>
                <p className="text-xs text-orange-700 mt-1">Items below minimum stock level</p>
              </div>
            </div>
          )}
          {expiringItems > 0 && (
            <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
              <Calendar className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-900">
                  {expiringItems} Item{expiringItems > 1 ? 's' : ''} Expiring Soon
                </p>
                <p className="text-xs text-yellow-700 mt-1">Batches expiring within 90 days</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">ABC Classification</h3>
          <div className="h-64 flex items-center justify-center">
            <Pie data={abcData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">VED Classification</h3>
          <div className="h-64 flex items-center justify-center">
            <Pie data={vedData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Distribution</h3>
          <div className="h-64">
            <Bar
              data={projectData}
              options={{
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: true } },
              }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Value Trend</h3>
          <div className="h-64">
            <Line
              data={stockTrendData}
              options={{
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: true } },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
