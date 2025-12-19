'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { formatCurrency, formatDate, getStockStatus, getExpiryStatus } from '@/lib/utils';
import { Search, Filter, Download, Plus, Package, MapPin } from 'lucide-react';
import { Medicine } from '@/lib/types';

export default function Inventory() {
  const { medicines } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [selectedClassification, setSelectedClassification] = useState<string>('all');
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);

  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch =
      medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicine.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicine.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesProject = selectedProject === 'all' || medicine.project === selectedProject;

    const matchesClassification =
      selectedClassification === 'all' ||
      medicine.abcClassification === selectedClassification ||
      medicine.vedClassification === selectedClassification;

    return matchesSearch && matchesProject && matchesClassification;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Inventory Management</h2>
          <p className="text-gray-600 mt-1">Manage pharmaceutical inventory with batch tracking</p>
        </div>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-primary-700">
          <Plus className="w-5 h-5" />
          <span>Add Medicine</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search medicines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Projects</option>
            <option value="108">Project 108</option>
            <option value="104">Project 104</option>
            <option value="1962">Project 1962</option>
          </select>

          <select
            value={selectedClassification}
            onChange={(e) => setSelectedClassification(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Classifications</option>
            <option value="A">ABC - A Class</option>
            <option value="B">ABC - B Class</option>
            <option value="C">ABC - C Class</option>
            <option value="V">VED - Vital</option>
            <option value="E">VED - Essential</option>
            <option value="D">VED - Desirable</option>
          </select>

          <button className="flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Download className="w-5 h-5 text-gray-600" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Medicine
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Classification
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Project
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMedicines.map((medicine) => {
                const totalStock = medicine.batches.reduce(
                  (sum, batch) => sum + batch.availableQuantity,
                  0
                );
                const totalValue = medicine.batches.reduce(
                  (sum, batch) => sum + batch.availableQuantity * batch.unitPrice,
                  0
                );
                const status = getStockStatus(medicine);

                return (
                  <tr key={medicine.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{medicine.name}</div>
                        <div className="text-xs text-gray-500">{medicine.genericName}</div>
                        <div className="text-xs text-gray-400">
                          {medicine.strength} | {medicine.dosageForm}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{medicine.category}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-1">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                          {medicine.abcClassification}
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-800">
                          {medicine.vedClassification}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                        {medicine.project}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {totalStock} {medicine.unit}
                        </div>
                        <div className="text-xs text-gray-500">
                          Min: {medicine.minimumStock} | Reorder: {medicine.reorderLevel}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}
                      >
                        {status.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {formatCurrency(totalValue)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedMedicine(medicine)}
                        className="text-primary-600 hover:text-primary-900 text-sm font-medium"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Medicine Details Modal */}
      {selectedMedicine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedMedicine.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{selectedMedicine.genericName}</p>
                </div>
                <button
                  onClick={() => setSelectedMedicine(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Medicine Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-medium">{selectedMedicine.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Dosage Form:</span>
                      <span className="font-medium">{selectedMedicine.dosageForm}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Strength:</span>
                      <span className="font-medium">{selectedMedicine.strength}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Project:</span>
                      <span className="font-medium">{selectedMedicine.project}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Stock Levels</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Current Stock:</span>
                      <span className="font-medium">
                        {selectedMedicine.batches.reduce((sum, b) => sum + b.availableQuantity, 0)}{' '}
                        {selectedMedicine.unit}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Minimum Stock:</span>
                      <span className="font-medium">{selectedMedicine.minimumStock}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Reorder Level:</span>
                      <span className="font-medium">{selectedMedicine.reorderLevel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Classification:</span>
                      <span className="font-medium">
                        {selectedMedicine.abcClassification} / {selectedMedicine.vedClassification}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">Batch Details</h4>
                <div className="space-y-3">
                  {selectedMedicine.batches.map((batch) => {
                    const expiryStatus = getExpiryStatus(batch);
                    return (
                      <div key={batch.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs text-gray-500">Batch Number</p>
                            <p className="text-sm font-medium mt-1">{batch.batchNumber}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Available Quantity</p>
                            <p className="text-sm font-medium mt-1">
                              {batch.availableQuantity} / {batch.quantity}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Expiry Date</p>
                            <p className="text-sm font-medium mt-1">{formatDate(batch.expiryDate)}</p>
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1 ${expiryStatus.color}`}
                            >
                              {expiryStatus.status}
                            </span>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Unit Price</p>
                            <p className="text-sm font-medium mt-1">{formatCurrency(batch.unitPrice)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Supplier</p>
                            <p className="text-sm font-medium mt-1">{batch.supplier}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Manufacturing Date</p>
                            <p className="text-sm font-medium mt-1">
                              {formatDate(batch.manufacturingDate)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Storage Conditions</p>
                            <p className="text-sm font-medium mt-1">
                              {batch.storageConditions || 'Room Temperature'}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Total Value</p>
                            <p className="text-sm font-medium mt-1">
                              {formatCurrency(batch.availableQuantity * batch.unitPrice)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
