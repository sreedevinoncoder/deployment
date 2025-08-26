import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';

const ErrorMessage = ({ error, onRetry = null, showRetry = true }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-red-50 rounded-lg border border-red-200">
      <div className="flex items-center space-x-3 mb-4">
        <AlertTriangle className="w-6 h-6 text-red-500" />
        <h3 className="text-lg font-semibold text-red-800">
          {error?.error || 'Something went wrong'}
        </h3>
      </div>
      
      <p className="text-red-600 text-center mb-6 max-w-md">
        {error?.message || 'An unexpected error occurred while loading the content.'}
      </p>
      
      {showRetry && onRetry && (
        <Button
          onClick={onRetry}
          variant="outline"
          className="border-red-300 text-red-700 hover:bg-red-50"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      )}
    </div>
  );
};

export default ErrorMessage;