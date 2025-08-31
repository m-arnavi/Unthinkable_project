import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home, HelpCircle } from 'lucide-react';

const ErrorMessage = ({ message, onRetry, onGoHome }) => {
  const getErrorMessage = (msg) => {
    if (msg.includes('network') || msg.includes('fetch')) {
      return {
        title: 'Connection Error',
        description: 'Unable to connect to the server. Please check your internet connection and try again.',
        icon: '🌐',
        suggestions: [
          'Check your internet connection',
          'Try refreshing the page',
          'Wait a few minutes and try again'
        ]
      };
    }
    
    if (msg.includes('image') || msg.includes('file')) {
      return {
        title: 'Image Processing Error',
        description: 'There was an issue processing your image. Please try with a different image or format.',
        icon: '🖼️',
        suggestions: [
          'Use a different image format (JPG, PNG, GIF)',
          'Ensure the image is not corrupted',
          'Try a smaller image file'
        ]
      };
    }
    
    if (msg.includes('similarity') || msg.includes('threshold')) {
      return {
        title: 'No Results Found',
        description: 'No products match your similarity threshold. Try lowering the threshold or use a different image.',
        icon: '🔍',
        suggestions: [
          'Lower the similarity threshold',
          'Try a different image',
          'Check if the image is clear and well-lit'
        ]
      };
    }
    
    // Default error
    return {
      title: 'Something Went Wrong',
      description: message || 'An unexpected error occurred. Please try again.',
      icon: '❌',
      suggestions: [
        'Refresh the page and try again',
        'Check your input and try again',
        'Contact support if the problem persists'
      ]
    };
  };

  const errorInfo = getErrorMessage(message);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      <div className="bg-red-500/10 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20 shadow-2xl text-center">
        {/* Error Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
          className="mb-6"
        >
          <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">{errorInfo.icon}</span>
          </div>
          <AlertTriangle className="w-12 h-12 text-red-400 mx-auto" />
        </motion.div>

        {/* Error Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-3xl font-bold text-white mb-4"
        >
          {errorInfo.title}
        </motion.h2>

        {/* Error Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-gray-300 text-lg mb-6 leading-relaxed"
        >
          {errorInfo.description}
        </motion.p>

        {/* Suggestions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-8"
        >
          <h4 className="text-white font-semibold mb-3 flex items-center justify-center">
            <HelpCircle className="w-5 h-5 mr-2" />
            Suggestions:
          </h4>
          <ul className="space-y-2">
            {errorInfo.suggestions.map((suggestion, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="text-gray-300 text-sm flex items-center justify-center"
              >
                <span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>
                {suggestion}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {onRetry && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRetry}
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Try Again</span>
            </motion.button>
          )}
          
          {onGoHome && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGoHome}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-all duration-300 flex items-center space-x-2 border border-white/20"
            >
              <Home className="w-5 h-5" />
              <span>Go Home</span>
            </motion.button>
          )}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-all duration-300 flex items-center space-x-2 border border-white/20"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Refresh Page</span>
          </motion.button>
        </motion.div>

        {/* Technical Details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-6 pt-6 border-t border-red-500/20"
        >
          <details className="text-left">
            <summary className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
              Technical Details
            </summary>
            <div className="mt-3 p-3 bg-black/20 rounded-lg">
              <code className="text-red-300 text-xs break-all">
                {message || 'No error details available'}
              </code>
            </div>
          </details>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ErrorMessage;
