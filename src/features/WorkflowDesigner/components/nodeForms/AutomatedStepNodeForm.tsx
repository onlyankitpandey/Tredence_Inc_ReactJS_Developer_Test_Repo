'use client';

import { useState, useEffect } from 'react';
import { AutomatedStepNodeData } from '@/shared/types/workflow';
import { AutomationAction } from '@/shared/types/workflow';
import { api } from '@/core/config/api';

interface AutomatedStepNodeFormProps {
  nodeData: AutomatedStepNodeData;
  onUpdate: (data: Partial<AutomatedStepNodeData>) => void;
}

export default function AutomatedStepNodeForm({ nodeData, onUpdate }: AutomatedStepNodeFormProps) {
  const [title, setTitle] = useState(nodeData.title || '');
  const [actionId, setActionId] = useState(nodeData.actionId || '');
  const [actionParams, setActionParams] = useState<Record<string, string>>(
    nodeData.actionParams || {}
  );
  const [availableActions, setAvailableActions] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAutomations();
  }, []);

  useEffect(() => {
    setTitle(nodeData.title || '');
    setActionId(nodeData.actionId || '');
    setActionParams(nodeData.actionParams || {});
  }, [nodeData]);

  const loadAutomations = async () => {
    try {
      setLoading(true);
      const response = await api.getAutomations();
      setAvailableActions(response.data);
      if (response.data.length > 0 && !actionId) {
        setActionId(response.data[0].id);
        onUpdate({ actionId: response.data[0].id, actionParams: {} });
      }
    } catch (error) {
      console.error('Failed to load automations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleActionChange = (value: string) => {
    setActionId(value);
    const selectedAction = availableActions.find((a) => a.id === value);
    const newParams: Record<string, string> = {};
    if (selectedAction) {
      selectedAction.params.forEach((param) => {
        newParams[param] = actionParams[param] || '';
      });
    }
    setActionParams(newParams);
    onUpdate({ actionId: value, actionParams: newParams });
  };

  const handleParamChange = (paramName: string, value: string) => {
    const newParams = { ...actionParams, [paramName]: value };
    setActionParams(newParams);
    onUpdate({ actionParams: newParams });
  };

  const selectedAction = availableActions.find((a) => a.id === actionId);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter step title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Action</label>
        {loading ? (
          <div className="text-sm text-gray-500">Loading actions...</div>
        ) : (
          <select
            value={actionId}
            onChange={(e) => handleActionChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select an action</option>
            {availableActions.map((action) => (
              <option key={action.id} value={action.id}>
                {action.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Action Parameters</label>
          <div className="space-y-2">
            {selectedAction.params.map((param) => (
              <div key={param}>
                <label className="block text-xs text-gray-600 mb-1">{param}</label>
                <input
                  type="text"
                  value={actionParams[param] || ''}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={`Enter ${param}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

