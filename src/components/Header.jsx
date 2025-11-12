import { motion } from 'framer-motion'

const Header = ({ onCreateClick }) => {
  return (
    <motion.header 
      className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center">
            <span className="text-white font-bold text-lg">CF</span>
          </div>
          <span className="text-xl font-bold gradient-text">CrowdFund</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#explore" className="text-gray-600 hover:text-purple-600 transition-colors">Explore</a>
          <a href="#create" className="text-gray-600 hover:text-purple-600 transition-colors">Create</a>
          <a href="#about" className="text-gray-600 hover:text-purple-600 transition-colors">About</a>
        </nav>
        
        <motion.button
          onClick={onCreateClick}
          className="gradient-bg text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Start a Campaign
        </motion.button>
      </div>
    </motion.header>
  )
}

export default Header