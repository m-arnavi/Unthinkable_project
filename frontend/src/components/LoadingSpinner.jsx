import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      {/* Main Spinner */}
      <div className="relative mb-6">
        {/* Outer Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 border-4 border-purple-500/30 rounded-full"
        />
        
        {/* Inner Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute top-2 left-2 w-16 h-16 border-4 border-pink-500/50 rounded-full"
        />
        
        {/* Center Dot */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transform -translate-x-1/2 -translate-y-1/2"
        />
        
        {/* Floating Sparkles */}
        <motion.div
          animate={{ 
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-2 -right-2"
        >
          <Sparkles className="w-6 h-6 text-purple-400" />
        </motion.div>
        
        <motion.div
          animate={{ 
            y: [0, 10, 0],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute -bottom-2 -left-2"
        >
          <Sparkles className="w-6 h-6 text-pink-400" />
        </motion.div>
      </div>

      {/* Loading Text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-center"
      >
        <h3 className="text-2xl font-bold text-white mb-2">
          Finding Similar Products
        </h3>
        <p className="text-gray-300 text-lg">
          Our AI is analyzing your image...
        </p>
      </motion.div>

      {/* Progress Dots */}
      <div className="flex space-x-2 mt-6">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: index * 0.2
            }}
            className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
          />
        ))}
      </div>

      {/* Loading Steps */}
      <div className="mt-8 space-y-3">
        {[
          "Extracting visual features...",
          "Computing embeddings...",
          "Finding similar products...",
          "Ranking results..."
        ].map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.3 }}
            className="flex items-center space-x-3 text-gray-300"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
              className="w-2 h-2 bg-purple-400 rounded-full"
            />
            <span className="text-sm">{step}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LoadingSpinner;
