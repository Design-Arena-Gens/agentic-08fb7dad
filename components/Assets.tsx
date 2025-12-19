'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { formatCurrency, formatDate, generateQRCode } from '@/lib/utils';
import { Search, Plus, QrCode, Wrench, TrendingDown } from 'lucide-react';
import { Asset } from '@/lib/types';

export default function Assets() {
  const { assets } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.assetNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = selectedType === 'all' || asset.type === selectedType;

    return matchesSearch && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-800';
      case 'MAINTENANCE':
        return 'bg-yellow-100 text-yellow-800';
      case 'RETIRED':
        return 'bg-gray-100 text-gray-800';
      case 'DISPOSED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    // You can add specific icons for different asset types
    return '📦';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Asset Management</h2>
          <p className="text-gray-600 mt-1">
            Track and manage medical equipment and IT assets
          </p>
        </div>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-primary-700">
          <Plus className="w-5 h-5" />
          <span>Add Asset</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative col-span-2">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Types</option>
            <option value="MEDICAL_EQUIPMENT">Medical Equipment</option>
            <option value="IT_ASSET">IT Assets</option>
            <option value="FURNITURE">Furniture</option>
            <option value="VEHICLE">Vehicles</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Assets</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{assets.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📦</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {assets.filter((a) => a.status === 'ACTIVE').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">✓</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Maintenance</p>
              <p className="text-2xl font-bold text-yellow-600 mt-1">
                {assets.filter((a) => a.status === 'MAINTENANCE').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Wrench className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-primary-600 mt-1">
                {formatCurrency(assets.reduce((sum, a) => sum + a.currentValue, 0))}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map((asset) => (
          <div key={asset.id} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-2xl">{getTypeIcon(asset.type)}</span>
                    <h3 className="text-lg font-semibold text-gray-900">{asset.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{asset.assetNumber}</p>
                  <p className="text-xs text-gray-500 mt-1">{asset.category}</p>
                </div>
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    asset.status
                  )}`}
                >
                  {asset.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                {asset.model && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Model:</span>
                    <span className="font-medium">{asset.model}</span>
                  </div>
                )}
                {asset.manufacturer && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Manufacturer:</span>
                    <span className="font-medium">{asset.manufacturer}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Purchase Date:</span>
                  <span className="font-medium">{formatDate(asset.purchaseDate)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current Value:</span>
                  <span className="font-medium">{formatCurrency(asset.currentValue)}</span>
                </div>
                {asset.nextMaintenanceDate && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Next Maintenance:</span>
                    <span className="font-medium">{formatDate(asset.nextMaintenanceDate)}</span>
                  </div>
                )}
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedAsset(asset)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  View Details
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <QrCode className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Asset Details Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedAsset.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{selectedAsset.assetNumber}</p>
                </div>
                <button
                  onClick={() => setSelectedAsset(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-3">Asset Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium">{selectedAsset.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{selectedAsset.category}</span>
                    </div>
                    {selectedAsset.model && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Model:</span>
                        <span className="font-medium">{selectedAsset.model}</span>
                      </div>
                    )}
                    {selectedAsset.manufacturer && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Manufacturer:</span>
                        <span className="font-medium">{selectedAsset.manufacturer}</span>
                      </div>
                    )}
                    {selectedAsset.serialNumber && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Serial Number:</span>
                        <span className="font-medium">{selectedAsset.serialNumber}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className="font-medium">{selectedAsset.status}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-3">Financial Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Purchase Date:</span>
                      <span className="font-medium">{formatDate(selectedAsset.purchaseDate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Purchase Price:</span>
                      <span className="font-medium">{formatCurrency(selectedAsset.purchasePrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Current Value:</span>
                      <span className="font-medium">{formatCurrency(selectedAsset.currentValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Depreciation Rate:</span>
                      <span className="font-medium">{selectedAsset.depreciationRate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Depreciated Value:</span>
                      <span className="font-medium">
                        {formatCurrency(
                          selectedAsset.purchasePrice - selectedAsset.currentValue
                        )}
                      </span>
                    </div>
                    {selectedAsset.warrantyExpiry && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Warranty Expiry:</span>
                        <span className="font-medium">
                          {formatDate(selectedAsset.warrantyExpiry)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-500 mb-3">
                  Maintenance & Calibration
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedAsset.lastMaintenanceDate && (
                    <div className="border border-gray-200 rounded-lg p-4">
                      <p className="text-xs text-gray-500 mb-1">Last Maintenance</p>
                      <p className="text-sm font-medium">
                        {formatDate(selectedAsset.lastMaintenanceDate)}
                      </p>
                    </div>
                  )}
                  {selectedAsset.nextMaintenanceDate && (
                    <div className="border border-gray-200 rounded-lg p-4">
                      <p className="text-xs text-gray-500 mb-1">Next Maintenance</p>
                      <p className="text-sm font-medium">
                        {formatDate(selectedAsset.nextMaintenanceDate)}
                      </p>
                    </div>
                  )}
                  {selectedAsset.calibrationDate && (
                    <div className="border border-gray-200 rounded-lg p-4">
                      <p className="text-xs text-gray-500 mb-1">Last Calibration</p>
                      <p className="text-sm font-medium">
                        {formatDate(selectedAsset.calibrationDate)}
                      </p>
                    </div>
                  )}
                  {selectedAsset.nextCalibrationDate && (
                    <div className="border border-gray-200 rounded-lg p-4">
                      <p className="text-xs text-gray-500 mb-1">Next Calibration</p>
                      <p className="text-sm font-medium">
                        {formatDate(selectedAsset.nextCalibrationDate)}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {selectedAsset.qrCode && (
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-3">QR Code & Barcode</h4>
                  <div className="flex space-x-4">
                    <div className="border border-gray-200 rounded-lg p-4">
                      <p className="text-xs text-gray-500 mb-2">QR Code</p>
                      <img
                        src={generateQRCode(selectedAsset.assetNumber)}
                        alt="QR Code"
                        className="w-32 h-32"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
