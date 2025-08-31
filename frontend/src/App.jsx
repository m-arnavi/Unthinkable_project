import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import SearchResults from './components/SearchResults';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [similarityThreshold, setSimilarityThreshold] = useState(0.7);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (results) => {
    setSearchResults(results);
    setShowResults(true);
    setError(null);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setShowResults(false);
  };

  const handleLoading = (loading) => {
    setIsLoading(loading);
  };

  const handleImageUpload = (imageData) => {
    setUploadedImage(imageData);
    setShowResults(false);
    setError(null);
  };

  const resetSearch = () => {
    setSearchResults([]);
    setShowResults(false);
    setError(null);
    setUploadedImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        <Header />
        
        <main className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-300 via-pink-300 to-orange-300 bg-clip-text text-transparent">
              Visual Product Matcher
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Revolutionizing product discovery through intelligent visual search. 
              Upload an image or provide a URL to find visually similar products instantly.
            </p>
            
            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => document.getElementById('upload-section').scrollIntoView({ behavior: 'smooth' })}
              >
                🚀 Experience the Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-900 transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => document.getElementById('overview-section').scrollIntoView({ behavior: 'smooth' })}
              >
                📚 Learn More
              </motion.button>
            </div>
          </motion.div>

          {/* Upload Section */}
          <motion.section
            id="upload-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <ImageUpload
              onSearch={handleSearch}
              onError={handleError}
              onLoading={handleLoading}
              onImageUpload={handleImageUpload}
              similarityThreshold={similarityThreshold}
              onThresholdChange={setSimilarityThreshold}
            />
          </motion.section>

          {/* Results Section */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex justify-center mb-8"
              >
                <LoadingSpinner />
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-8"
              >
                <ErrorMessage message={error} onRetry={resetSearch} />
              </motion.div>
            )}

            {showResults && searchResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                className="mb-16"
              >
                <SearchResults 
                  results={searchResults} 
                  uploadedImage={uploadedImage}
                  similarityThreshold={similarityThreshold}
                  onReset={resetSearch}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Overview Section */}
          <motion.section
            id="overview-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-purple-300 to-orange-300 bg-clip-text text-transparent">
              Intuitive Visual Search
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-200 leading-relaxed mb-8">
                The Visual Product Matcher is a cutting-edge web application designed to transform how users discover products. 
                By simply uploading an image or providing a URL, users can instantly find visually similar items, 
                streamlining the search process and enhancing the shopping experience. 
                This project showcases advanced AI capabilities in image recognition and product matching.
              </p>
              
              {/* Feature Grid */}
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <div className="text-4xl mb-4">🤖</div>
                  <h3 className="text-xl font-semibold text-white mb-3">AI-Powered Matching</h3>
                  <p className="text-gray-300">
                    Advanced CLIP model extracts intricate visual features for precise similarity matching
                  </p>
                </motion.div>
                
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-xl font-semibold text-white mb-3">Lightning Fast</h3>
                  <p className="text-gray-300">
                    Optimized algorithms ensure fast and accurate matching with real-time results
                  </p>
                </motion.div>
                
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-semibold text-white mb-3">Smart Filtering</h3>
                  <p className="text-gray-300">
                    Customizable similarity thresholds and category-based filtering for precise results
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.section>
        </main>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default App;
