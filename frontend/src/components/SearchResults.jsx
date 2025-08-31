import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Grid, List, Star, ShoppingCart, Heart, Share2, RotateCcw } from 'lucide-react';

const SearchResults = ({ results, uploadedImage, similarityThreshold, onReset }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('similarity'); // 'similarity', 'name', 'category', 'price'
  const [filterCategory, setFilterCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Get unique categories
  const categories = ['all', ...new Set(results.map(result => result.category))];

  // Filter and sort results
  const filteredAndSortedResults = results
    .filter(result => filterCategory === 'all' || result.category === filterCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case 'similarity':
          return b.similarity_score - a.similarity_score;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'category':
          return a.category.localeCompare(b.category);
        case 'price':
          return (a.price || 0) - (b.price || 0);
        default:
          return 0;
      }
    });

  const formatSimilarityScore = (score) => {
    return Math.round(score * 100);
  };

  const getSimilarityColor = (score) => {
    if (score >= 0.8) return 'text-green-400';
    if (score >= 0.6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getSimilarityBgColor = (score) => {
    if (score >= 0.8) return 'bg-green-500/20 border-green-500/30';
    if (score >= 0.6) return 'bg-yellow-500/20 border-yellow-500/30';
    return 'bg-red-500/20 border-red-500/30';
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-2xl mb-8"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Query Image and Info */}
          <div className="flex items-center space-x-4">
            {uploadedImage && (
              <div className="relative">
                <img
                  src={uploadedImage.data}
                  alt={uploadedImage.name}
                  className="w-20 h-20 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  Q
                </div>
              </div>
            )}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Search Results
              </h2>
              <div className="flex items-center space-x-4 text-gray-300">
                <span>{filteredAndSortedResults.length} products found</span>
                <span>•</span>
                <span>Threshold: {Math.round(similarityThreshold * 100)}%</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300 flex items-center space-x-2"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onReset}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Search</span>
            </motion.button>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 pt-6 border-t border-white/20"
            >
              <div className="grid md:grid-cols-3 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-white font-medium mb-2">Category</label>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category} className="bg-purple-900 text-white">
                        {category === 'all' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-white font-medium mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="similarity" className="bg-purple-900 text-white">Similarity Score</option>
                    <option value="name" className="bg-purple-900 text-white">Product Name</option>
                    <option value="category" className="bg-purple-900 text-white">Category</option>
                    <option value="price" className="bg-purple-900 text-white">Price</option>
                  </select>
                </div>

                {/* View Mode */}
                <div>
                  <label className="block text-white font-medium mb-2">View Mode</label>
                  <div className="flex bg-white/10 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`flex-1 py-2 px-3 rounded-md transition-all duration-300 ${
                        viewMode === 'grid'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      <Grid className="w-4 h-4 inline mr-2" />
                      Grid
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`flex-1 py-2 px-3 rounded-md transition-all duration-300 ${
                        viewMode === 'list'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      <List className="w-4 h-4 inline mr-2" />
                      List
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Results Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedResults.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Similarity Score Badge */}
                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-bold ${getSimilarityBgColor(product.similarity_score)} border`}>
                  <span className={getSimilarityColor(product.similarity_score)}>
                    {formatSimilarityScore(product.similarity_score)}%
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="mb-3">
                  <span className="inline-block px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full mb-2">
                    {product.category}
                  </span>
                  <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  {product.brand && (
                    <p className="text-gray-400 text-sm mb-2">by {product.brand}</p>
                  )}
                  {product.description && (
                    <p className="text-gray-300 text-sm line-clamp-2">
                      {product.description}
                    </p>
                  )}
                </div>

                {/* Price and Actions */}
                <div className="flex items-center justify-between">
                  {product.price ? (
                    <span className="text-white font-bold text-lg">
                      ${product.price}
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">Price not available</span>
                  )}
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>View</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="space-y-4">
          {filteredAndSortedResults.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ x: 10 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 p-4"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="inline-block px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">
                      {product.category}
                    </span>
                    <div className={`px-2 py-1 rounded-full text-xs font-bold ${getSimilarityBgColor(product.similarity_score)}`}>
                      <span className={getSimilarityColor(product.similarity_score)}>
                        {formatSimilarityScore(product.similarity_score)}% match
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-white font-semibold text-lg mb-1">{product.name}</h3>
                  {product.brand && (
                    <p className="text-gray-400 text-sm mb-1">by {product.brand}</p>
                  )}
                  {product.description && (
                    <p className="text-gray-300 text-sm line-clamp-1">{product.description}</p>
                  )}
                </div>

                <div className="text-right">
                  {product.price ? (
                    <span className="text-white font-bold text-xl block mb-2">${product.price}</span>
                  ) : (
                    <span className="text-gray-400 text-sm block mb-2">Price not available</span>
                  )}
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* No Results */}
      {filteredAndSortedResults.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="text-gray-400 text-lg mb-4">
            No products found with the current filters.
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setFilterCategory('all');
              setSortBy('similarity');
            }}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all duration-300"
          >
            Clear Filters
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default SearchResults;
