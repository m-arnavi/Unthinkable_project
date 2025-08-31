import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Link, Image as ImageIcon, X, Search, Settings } from 'lucide-react';
import { searchByImage, searchByUrl } from '../services/api';

const ImageUpload = ({ onSearch, onError, onLoading, onImageUpload, similarityThreshold, onThresholdChange }) => {
  const [dragActive, setDragActive] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchMethod, setSearchMethod] = useState('file'); // 'file' or 'url'
  const fileInputRef = useRef(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFile = (file) => {
    if (file.type.startsWith('image/')) {
      setImageFile(file);
      setImageUrl('');
      setSearchMethod('file');
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target.result);
        onImageUpload({
          type: 'file',
          data: e.target.result,
          name: file.name
        });
      };
      reader.readAsDataURL(file);
    } else {
      onError('Please select a valid image file.');
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleUrlInput = (e) => {
    setImageUrl(e.target.value);
    setImageFile(null);
    setPreviewUrl('');
    setSearchMethod('url');
  };

  const handleUrlSearch = async () => {
    if (!imageUrl.trim()) {
      onError('Please enter a valid image URL.');
      return;
    }

    try {
      setIsSearching(true);
      onLoading(true);
      
      const results = await searchByUrl(imageUrl, similarityThreshold);
      onSearch(results);
      
      onImageUpload({
        type: 'url',
        data: imageUrl,
        name: 'Image URL'
      });
      
    } catch (error) {
      onError(error.message || 'Failed to search by URL. Please try again.');
    } finally {
      setIsSearching(false);
      onLoading(false);
    }
  };

  const handleFileSearch = async () => {
    if (!imageFile) {
      onError('Please select an image file.');
      return;
    }

    try {
      setIsSearching(true);
      onLoading(true);
      
      const results = await searchByImage(imageFile, similarityThreshold);
      onSearch(results);
      
    } catch (error) {
      onError(error.message || 'Failed to search by image. Please try again.');
    } finally {
      setIsSearching(false);
      onLoading(false);
    }
  };

  const clearImage = () => {
    setImageFile(null);
    setImageUrl('');
    setPreviewUrl('');
    onImageUpload(null);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Find Similar Products
          </h2>
          <p className="text-gray-300 text-lg">
            Upload an image or provide a URL to discover visually similar products
          </p>
        </div>

        {/* Search Method Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/10 rounded-xl p-1 backdrop-blur-sm">
            <div className="flex">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSearchMethod('file')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  searchMethod === 'file'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <Upload className="w-5 h-5 inline mr-2" />
                Upload Image
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSearchMethod('url')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  searchMethod === 'url'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <Link className="w-5 h-5 inline mr-2" />
                Image URL
              </motion.button>
            </div>
          </div>
        </div>

        {/* Similarity Threshold Slider */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <label className="text-white font-medium flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Similarity Threshold: {Math.round(similarityThreshold * 100)}%
            </label>
            <span className="text-gray-300 text-sm">
              Higher values = More similar results
            </span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={similarityThreshold}
              onChange={(e) => onThresholdChange(parseFloat(e.target.value))}
              className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>10%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        {/* File Upload Area */}
        {searchMethod === 'file' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <div
              className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                dragActive
                  ? 'border-purple-400 bg-purple-500/20'
                  : 'border-white/30 hover:border-purple-400/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
              />
              
              {!previewUrl ? (
                <div className="space-y-4">
                  <Upload className="w-16 h-16 text-white/60 mx-auto" />
                  <div>
                    <p className="text-white text-lg font-medium mb-2">
                      Drag & drop your image here
                    </p>
                    <p className="text-gray-300 mb-4">
                      or click to browse files
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={openFileDialog}
                      className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
                    >
                      Choose Image
                    </motion.button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative inline-block">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-lg shadow-lg"
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={clearImage}
                      className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                  </div>
                  <p className="text-white font-medium">{imageFile?.name}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* URL Input Area */}
        {searchMethod === 'url' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <div className="flex space-x-4">
              <div className="flex-1">
                <input
                  type="url"
                  placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
                  value={imageUrl}
                  onChange={handleUrlInput}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleUrlSearch}
                disabled={!imageUrl.trim() || isSearching}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                {isSearching ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Search
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Search Button for File Upload */}
        {searchMethod === 'file' && imageFile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleFileSearch}
              disabled={isSearching}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg flex items-center mx-auto"
            >
              {isSearching ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                  Finding Similar Products...
                </>
              ) : (
                <>
                  <Search className="w-6 h-6 mr-3" />
                  Find Similar Products
                </>
              )}
            </motion.button>
          </motion.div>
        )}
      </motion.div>

      {/* Custom CSS for slider */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
};

export default ImageUpload;
