'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { formatDate } from '@/lib/utils';
import { Plus, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import { Requisition } from '@/lib/types';

export default function Requisitions() {
  const { requisitions, updateRequisition } = useStore();
  const [selectedRequisition, setSelectedRequisition] = useState<Requisition | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredRequisitions = requisitions.filter((req) => {
    if (filterStatus === 'all') return true;
    return req.status === filterStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="w-4 h-4" />;
      case 'APPROVED':
        return <CheckCircle className="w-4 h-4" />;
      case 'REJECTED':
        return <XCircle className="w-4 h-4" />;
      case 'FULFILLED':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      case 'FULFILLED':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'EMERGENCY':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'HIGH':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const handleApprove = (id: string) => {
    updateRequisition(id, {
      status: 'APPROVED',
      approvedBy: 'Admin User',
      approvedDate: new Date(),
    });
    setSelectedRequisition(null);
  };

  const handleReject = (id: string, reason: string) => {
    updateRequisition(id, {
      status: 'REJECTED',
      rejectionReason: reason,
    });
    setSelectedRequisition(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Requisitions</h2>
          <p className="text-gray-600 mt-1">Manage material requisition requests</p>
        </div>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-primary-700">
          <Plus className="w-5 h-5" />
          <span>New Requisition</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex space-x-2">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filterStatus === 'all'
                ? 'bg-primary-100 text-primary-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterStatus('PENDING')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filterStatus === 'PENDING'
                ? 'bg-primary-100 text-primary-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilterStatus('APPROVED')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filterStatus === 'APPROVED'
                ? 'bg-primary-100 text-primary-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Approved
          </button>
          <button
            onClick={() => setFilterStatus('FULFILLED')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              filterStatus === 'FULFILLED'
                ? 'bg-primary-100 text-primary-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Fulfilled
          </button>
        </div>
      </div>

      {/* Requisitions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRequisitions.map((requisition) => (
          <div
            key={requisition.id}
            className={`bg-white rounded-lg shadow overflow-hidden border-l-4 ${
              requisition.priority === 'EMERGENCY'
                ? 'border-red-500'
                : requisition.priority === 'HIGH'
                ? 'border-orange-500'
                : 'border-gray-300'
            }`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {requisition.requisitionNumber}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Requested by {requisition.requestedBy}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDate(requisition.requestedDate)}
                  </p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span
                    className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      requisition.status
                    )}`}
                  >
                    {getStatusIcon(requisition.status)}
                    <span>{requisition.status}</span>
                  </span>
                  {requisition.priority !== 'NORMAL' && (
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                        requisition.priority
                      )}`}
                    >
                      {requisition.priority === 'EMERGENCY' && (
                        <AlertCircle className="w-3 h-3 mr-1" />
                      )}
                      {requisition.priority}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">From:</span>
                  <span className="font-medium">{requisition.fromLocation}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">To:</span>
                  <span className="font-medium">{requisition.toLocation}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Items:</span>
                  <span className="font-medium">{requisition.items.length}</span>
                </div>
              </div>

              {requisition.notes && (
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-xs font-medium text-gray-500 mb-1">Notes</p>
                  <p className="text-sm text-gray-700">{requisition.notes}</p>
                </div>
              )}

              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedRequisition(requisition)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  View Details
                </button>
                {requisition.status === 'PENDING' && (
                  <>
                    <button
                      onClick={() => handleApprove(requisition.id)}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(requisition.id, 'Rejected by admin')}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Requisition Details Modal */}
      {selectedRequisition && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {selectedRequisition.requisitionNumber}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">Requisition Details</p>
                </div>
                <button
                  onClick={() => setSelectedRequisition(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-3">Request Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Requested By:</span>
                      <span className="font-medium">{selectedRequisition.requestedBy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">
                        {formatDate(selectedRequisition.requestedDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Priority:</span>
                      <span className="font-medium">{selectedRequisition.priority}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className="font-medium">{selectedRequisition.status}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-3">Location Details</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">From:</span>
                      <span className="font-medium">{selectedRequisition.fromLocation}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">To:</span>
                      <span className="font-medium">{selectedRequisition.toLocation}</span>
                    </div>
                    {selectedRequisition.approvedBy && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Approved By:</span>
                          <span className="font-medium">{selectedRequisition.approvedBy}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Approved Date:</span>
                          <span className="font-medium">
                            {selectedRequisition.approvedDate &&
                              formatDate(selectedRequisition.approvedDate)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">Requested Items</h4>
                <div className="space-y-3">
                  {selectedRequisition.items.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-gray-900">{item.medicineName}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            Requested: {item.requestedQuantity} units
                          </p>
                          {item.approvedQuantity !== undefined && (
                            <p className="text-sm text-green-600 mt-1">
                              Approved: {item.approvedQuantity} units
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedRequisition.notes && (
                <div className="mt-6">
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Notes</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-700">{selectedRequisition.notes}</p>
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
