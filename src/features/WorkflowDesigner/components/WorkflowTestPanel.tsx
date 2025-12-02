'use client';

import { useState } from 'react';
import { WorkflowExecutionResult, WorkflowValidationResult } from '@/shared/types/workflow';
import { api } from '@/core/config/api';

interface WorkflowTestPanelProps {
  workflowData: any;
  validationResult: WorkflowValidationResult;
  onClose: () => void;
}

export default function WorkflowTestPanel({
  workflowData,
  validationResult,
  onClose,
}: WorkflowTestPanelProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState<WorkflowExecutionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleRunTest = async () => {
    if (!validationResult.isValid) {
      alert('Please fix validation errors before running the test');
      return;
    }

    setIsRunning(true);
    setError(null);
    setExecutionResult(null);

    try {
      const response = await api.simulateWorkflow(workflowData);
      setExecutionResult(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to simulate workflow');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Workflow Test / Sandbox</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl leading-none cursor-pointer"
          >
            <span className="text-2xl leading-none">×</span>
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1">
          {/* Validation Section */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Validation</h3>
            {validationResult.isValid ? (
              <div className="p-3 bg-green-50 border border-green-200 rounded text-sm text-green-800">
                ✓ Workflow is valid
              </div>
            ) : (
              <div className="p-3 bg-red-50 border border-red-200 rounded">
                <div className="text-sm text-red-800 font-semibold mb-2">Validation Errors:</div>
                <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                  {validationResult.errors.map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
            {validationResult.warnings.length > 0 && (
              <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <div className="text-sm text-yellow-800 font-semibold mb-2">Warnings:</div>
                <ul className="list-disc list-inside text-sm text-yellow-700 space-y-1">
                  {validationResult.warnings.map((warn, idx) => (
                    <li key={idx}>{warn}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Execution Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Execution Log</h3>
              <div className="flex gap-2">
                <button
                  onClick={handleRunTest}
                  disabled={isRunning || !validationResult.isValid}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isRunning ? 'Running...' : 'Run Test'}
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded text-sm text-red-800 mb-4">
                Error: {error}
              </div>
            )}

            {executionResult && (
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                  <div className="text-sm font-semibold text-gray-800 mb-1">Status:</div>
                  <div
                    className={`text-sm ${
                      executionResult.status === 'success'
                        ? 'text-green-600'
                        : executionResult.status === 'failed'
                          ? 'text-red-600'
                          : 'text-yellow-600'
                    }`}
                  >
                    {executionResult.status.toUpperCase()}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-semibold text-gray-800 mb-2">Execution Steps:</div>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {executionResult.steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="p-3 border border-gray-200 rounded bg-white"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="text-sm font-medium text-gray-800">
                            Step {idx + 1}: {step.nodeType}
                          </div>
                          <div
                            className={`text-xs px-2 py-1 rounded ${
                              step.status === 'completed'
                                ? 'bg-green-100 text-green-800'
                                : step.status === 'failed'
                                  ? 'bg-red-100 text-red-800'
                                  : step.status === 'running'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {step.status}
                          </div>
                        </div>
                        <div className="text-xs text-gray-600 mb-1">Node ID: {step.nodeId}</div>
                        <div className="text-sm text-gray-700">{step.message}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {new Date(step.timestamp).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {executionResult.errors && executionResult.errors.length > 0 && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded">
                    <div className="text-sm font-semibold text-red-800 mb-2">Errors:</div>
                    <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                      {executionResult.errors.map((err, idx) => (
                        <li key={idx}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {!executionResult && !isRunning && (
              <div className="p-4 bg-gray-50 border border-gray-200 rounded text-sm text-gray-500 text-center">
                Click &quot;Run Test&quot; to simulate workflow execution
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

