import { useState } from 'react'
import { motion } from 'framer-motion'

const DonateModal = ({ campaign, onClose, onDonate }) => {
  const [amount, setAmount] = useState('')
  const [customAmount, setCustomAmount] = useState('')
  const [isCustom, setIsCustom] = useState(false)

  const presetAmounts = [10, 25, 50, 100, 250, 500]

  const handleDonate = () => {
    const donationAmount = isCustom ? parseInt(customAmount) : parseInt(amount)
    if (donationAmount > 0) {
      onDonate(campaign.id, donationAmount)
    }
  }

  const handlePresetClick = (preset) => {
    setAmount(preset.toString())
    setIsCustom(false)
    setCustomAmount('')
  }

  const handleCustomClick = () => {
    setIsCustom(true)
    setAmount('')
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-2xl p-8 max-w-md w-full"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold gradient-text">Make a Donation</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-2">{campaign.title}</h3>
          <p className="text-gray-600 text-sm">{campaign.description}</p>
        </div>

        <div className="mb-6">
          <h4 className="font-medium text-gray-700 mb-3">Choose an amount:</h4>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {presetAmounts.map((preset) => (
              <motion.button
                key={preset}
                onClick={() => handlePresetClick(preset)}
                className={`py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                  amount === preset.toString() && !isCustom
                    ? 'border-purple-500 bg-purple-50 text-purple-600'
                    : 'border-gray-200 hover:border-purple-300'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                ${preset}
              </motion.button>
            ))}
          </div>

          <motion.button
            onClick={handleCustomClick}
            className={`w-full py-3 px-4 rounded-xl border-2 font-medium transition-all ${
              isCustom
                ? 'border-purple-500 bg-purple-50 text-purple-600'
                : 'border-gray-200 hover:border-purple-300'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Custom Amount
          </motion.button>

          {isCustom && (
            <motion.div
              className="mt-3"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                min="1"
              />
            </motion.div>
          )}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <motion.button
            onClick={handleDonate}
            disabled={!amount && !customAmount}
            className="flex-1 gradient-bg text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Donate ${isCustom ? customAmount : amount}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default DonateModal