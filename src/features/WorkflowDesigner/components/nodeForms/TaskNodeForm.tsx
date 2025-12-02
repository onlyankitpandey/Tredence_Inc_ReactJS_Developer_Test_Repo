'use client';

import { useState, useEffect } from 'react';
import { TaskNodeData } from '@/shared/types/workflow';

interface TaskNodeFormProps {
  nodeData: TaskNodeData;
  onUpdate: (data: Partial<TaskNodeData>) => void;
}

export default function TaskNodeForm({ nodeData, onUpdate }: TaskNodeFormProps) {
  const [title, setTitle] = useState(nodeData.title || '');
  const [description, setDescription] = useState(nodeData.description || '');
  const [assignee, setAssignee] = useState(nodeData.assignee || '');
  const [dueDate, setDueDate] = useState(nodeData.dueDate || '');
  const [customFields, setCustomFields] = useState<Array<{ key: string; value: string }>>(() => {
    if (nodeData.customFields) {
      return Object.entries(nodeData.customFields).map(([key, value]) => ({ key, value }));
    }
    return [];
  });

  useEffect(() => {
    setTitle(nodeData.title || '');
    setDescription(nodeData.description || '');
    setAssignee(nodeData.assignee || '');
    setDueDate(nodeData.dueDate || '');
  }, [nodeData]);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onUpdate({ title: value });
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    onUpdate({ description: value });
  };

  const handleAssigneeChange = (value: string) => {
    setAssignee(value);
    onUpdate({ assignee: value });
  };

  const handleDueDateChange = (value: string) => {
    setDueDate(value);
    onUpdate({ dueDate: value });
  };

  const handleCustomFieldChange = (index: number, field: 'key' | 'value', value: string) => {
    const newFields = [...customFields];
    newFields[index] = { ...newFields[index], [field]: value };
    setCustomFields(newFields);

    const fieldsObj: Record<string, string> = {};
    newFields.forEach((item) => {
      if (item.key && item.value) {
        fieldsObj[item.key] = item.value;
      }
    });
    onUpdate({ customFields: fieldsObj });
  };

  const addCustomField = () => {
    setCustomFields([...customFields, { key: '', value: '' }]);
  };

  const removeCustomField = (index: number) => {
    const newFields = customFields.filter((_, i) => i !== index);
    setCustomFields(newFields);
    const fieldsObj: Record<string, string> = {};
    newFields.forEach((item) => {
      if (item.key && item.value) {
        fieldsObj[item.key] = item.value;
      }
    });
    onUpdate({ customFields: fieldsObj });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter task title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => handleDescriptionChange(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter task description"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
        <input
          type="text"
          value={assignee}
          onChange={(e) => handleAssigneeChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter assignee name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => handleDueDateChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">Custom Fields (Optional)</label>
          <button
            type="button"
            onClick={addCustomField}
            className="text-xs text-blue-600 hover:text-blue-800 cursor-pointer"
          >
            + Add Field
          </button>
        </div>
        <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2">
          {customFields.map((field, index) => (
            <div key={index} className="flex-col flex gap-2">
              <input
                type="text"
                value={field.key}
                onChange={(e) => handleCustomFieldChange(index, 'key', e.target.value)}
                placeholder="Key"
                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <input
                type="text"
                value={field.value}
                onChange={(e) => handleCustomFieldChange(index, 'value', e.target.value)}
                placeholder="Value"
                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded text-gray-900 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => removeCustomField(index)}
                className="px-2 text-red-600 bg-red-100 rounded-md hover:text-red-800 cursor-pointer"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

