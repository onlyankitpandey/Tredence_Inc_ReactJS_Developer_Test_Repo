'use client';

import { useState, useEffect } from 'react';
import { ApprovalNodeData } from '@/shared/types/workflow';

interface ApprovalNodeFormProps {
  nodeData: ApprovalNodeData;
  onUpdate: (data: Partial<ApprovalNodeData>) => void;
}

export default function ApprovalNodeForm({ nodeData, onUpdate }: ApprovalNodeFormProps) {
  const [title, setTitle] = useState(nodeData.title || '');
  const [approverRole, setApproverRole] = useState(nodeData.approverRole || 'Manager');
  const [autoApproveThreshold, setAutoApproveThreshold] = useState(
    nodeData.autoApproveThreshold || 0
  );

  useEffect(() => {
    setTitle(nodeData.title || '');
    setApproverRole(nodeData.approverRole || 'Manager');
    setAutoApproveThreshold(nodeData.autoApproveThreshold || 0);
  }, [nodeData]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleApproverRoleChange = (value: string) => {
    setApproverRole(value);
    onUpdate({ approverRole: value });
  };

  const handleThresholdChange = (value: number) => {
    setAutoApproveThreshold(value);
    onUpdate({ autoApproveThreshold: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter approval title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Approver Role</label>
        <select
          value={approverRole}
          onChange={(e) => handleApproverRoleChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
          <option value="VP">VP</option>
          <option value="CEO">CEO</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Auto-Approve Threshold
        </label>
        <input
          type="number"
          value={autoApproveThreshold}
          onChange={(e) => handleThresholdChange(Number(e.target.value))}
          min="0"
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="0"
        />
        <p className="text-xs text-gray-500 mt-1">
          Auto-approve if value is below this threshold
        </p>
      </div>
    </div>
  );
}

