'use client';

import { useStore } from '@/lib/store';
import { isLowStock, isExpiringBatch, isExpiredBatch, formatDate } from '@/lib/utils';
import { AlertTriangle, Package, Calendar, XCircle } from 'lucide-react';

export default function Alerts() {
  const { medicines, requisitions } = useStore();

  const lowStockItems = medicines.filter(isLowStock);
  const expiringItems = medicines.filter((m) =>
    m.batches.some((b) => isExpiringBatch(b, 90) && !isExpiredBatch(b))
  );
  const expiredItems = medicines.filter((m) => m.batches.some((b) => isExpiredBatch(b)));
  const emergencyRequisitions = requisitions.filter((r) => r.priority === 'EMERGENCY' && r.status === 'PENDING');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Alerts & Notifications</h2>
        <p className="text-gray-600 mt-1">Critical alerts requiring immediate attention</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Low Stock</p>
              <p className="text-3xl font-bold text-orange-600 mt-1">{lowStockItems.length}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Expiring Soon</p>
              <p className="text-3xl font-bold text-yellow-600 mt-1">{expiringItems.length}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Expired</p>
              <p className="text-3xl font-bold text-red-600 mt-1">{expiredItems.length}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Emergency Reqs</p>
              <p className="text-3xl font-bold text-emergency-600 mt-1">
                {emergencyRequisitions.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-emergency-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Requisitions Alert */}
      {emergencyRequisitions.length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg shadow">
          <div className="p-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-6 h-6 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-900 mb-3">
                  Emergency Requisitions - Immediate Action Required
                </h3>
                <div className="space-y-3">
                  {emergencyRequisitions.map((req) => (
                    <div key={req.id} className="bg-white rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{req.requisitionNumber}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            Requested by {req.requestedBy} - {formatDate(req.requestedDate)}
                          </p>
                          <p className="text-sm text-gray-600">
                            {req.fromLocation} → {req.toLocation}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">{req.items.length} items requested</p>
                          {req.notes && (
                            <p className="text-sm text-red-700 mt-2 font-medium">{req.notes}</p>
                          )}
                        </div>
                        <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">
                          Review Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Low Stock Alerts */}
      {lowStockItems.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Package className="w-5 h-5 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Low Stock Alerts</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                {lowStockItems.length}
              </span>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {lowStockItems.map((medicine) => {
                const totalStock = medicine.batches.reduce(
                  (sum, batch) => sum + batch.availableQuantity,
                  0
                );
                return (
                  <div
                    key={medicine.id}
                    className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{medicine.name}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {medicine.genericName} - {medicine.category}
                      </p>
                      <div className="flex items-center space-x-4 mt-2 text-sm">
                        <span className="text-gray-600">
                          Current: <span className="font-medium text-orange-700">{totalStock}</span>
                        </span>
                        <span className="text-gray-600">
                          Minimum: <span className="font-medium">{medicine.minimumStock}</span>
                        </span>
                        <span className="text-gray-600">
                          Reorder: <span className="font-medium">{medicine.reorderLevel}</span>
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                          {medicine.project}
                        </span>
                        {medicine.vedClassification === 'V' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                            VITAL
                          </span>
                        )}
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700">
                      Reorder Now
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Expiring Items */}
      {expiringItems.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-yellow-600" />
              <h3 className="text-lg font-semibold text-gray-900">Items Expiring Soon</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                {expiringItems.length}
              </span>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {expiringItems.map((medicine) => {
                const expiringBatches = medicine.batches.filter(
                  (b) => isExpiringBatch(b, 90) && !isExpiredBatch(b)
                );
                return expiringBatches.map((batch) => (
                  <div
                    key={batch.id}
                    className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{medicine.name}</p>
                      <p className="text-sm text-gray-600 mt-1">Batch: {batch.batchNumber}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm">
                        <span className="text-gray-600">
                          Quantity:{' '}
                          <span className="font-medium">{batch.availableQuantity}</span>
                        </span>
                        <span className="text-gray-600">
                          Expiry:{' '}
                          <span className="font-medium text-yellow-700">
                            {formatDate(batch.expiryDate)}
                          </span>
                        </span>
                        <span className="text-gray-600">
                          Location: <span className="font-medium">{batch.locationId}</span>
                        </span>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg text-sm font-medium hover:bg-yellow-700">
                      Plan Usage
                    </button>
                  </div>
                ));
              })}
            </div>
          </div>
        </div>
      )}

      {/* Expired Items */}
      {expiredItems.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-red-600" />
              <h3 className="text-lg font-semibold text-gray-900">Expired Items</h3>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                {expiredItems.length}
              </span>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {expiredItems.map((medicine) => {
                const expiredBatches = medicine.batches.filter((b) => isExpiredBatch(b));
                return expiredBatches.map((batch) => (
                  <div
                    key={batch.id}
                    className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{medicine.name}</p>
                      <p className="text-sm text-gray-600 mt-1">Batch: {batch.batchNumber}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm">
                        <span className="text-gray-600">
                          Quantity:{' '}
                          <span className="font-medium text-red-700">{batch.availableQuantity}</span>
                        </span>
                        <span className="text-gray-600">
                          Expired:{' '}
                          <span className="font-medium text-red-700">
                            {formatDate(batch.expiryDate)}
                          </span>
                        </span>
                        <span className="text-gray-600">
                          Location: <span className="font-medium">{batch.locationId}</span>
                        </span>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">
                      Remove Stock
                    </button>
                  </div>
                ));
              })}
            </div>
          </div>
        </div>
      )}

      {/* No Alerts */}
      {lowStockItems.length === 0 &&
        expiringItems.length === 0 &&
        expiredItems.length === 0 &&
        emergencyRequisitions.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✓</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">All Clear!</h3>
            <p className="text-gray-600">
              No critical alerts at the moment. All inventory levels are healthy.
            </p>
          </div>
        )}
    </div>
  );
}
