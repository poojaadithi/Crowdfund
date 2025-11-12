import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import CampaignCard from './components/CampaignCard'
import CreateCampaignForm from './components/CreateCampaignForm'
import DonateModal from './components/DonateModal'
import Footer from './components/Footer'
import './index.css' // ✅ make sure this line is here for Tailwind + gradient styles

const initialCampaigns = [
  {
    id: 1,
    title: "Clean Water for Rural Communities",
    description: "Bringing clean, safe drinking water to remote villages in need.",
    image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=250&fit=crop",
    goal: 50000,
    funded: 32500,
    creator: "WaterAid Foundation"
  },
  {
    id: 2,
    title: "Solar Power Education Initiative",
    description: "Teaching renewable energy skills to underserved communities.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=250&fit=crop",
    goal: 25000,
    funded: 18750,
    creator: "Green Future Org"
  },
  {
    id: 3,
    title: "Mobile Library for Children",
    description: "Bringing books and learning resources to remote areas.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
    goal: 15000,
    funded: 8200,
    creator: "Books for All"
  }
]

function App() {
  const [campaigns, setCampaigns] = useState([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showDonateModal, setShowDonateModal] = useState(false)
  const [selectedCampaign, setSelectedCampaign] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [toast, setToast] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('campaigns')
    if (saved) {
      setCampaigns(JSON.parse(saved))
    } else {
      setCampaigns(initialCampaigns)
      localStorage.setItem('campaigns', JSON.stringify(initialCampaigns))
    }
  }, [])

  const addCampaign = (campaign) => {
    const newCampaign = {
      ...campaign,
      id: Date.now(),
      funded: 0
    }
    const updated = [...campaigns, newCampaign]
    setCampaigns(updated)
    localStorage.setItem('campaigns', JSON.stringify(updated))
    setShowCreateForm(false)
  }

  const handleDonate = (campaignId, amount) => {
    const updated = campaigns.map(campaign =>
      campaign.id === campaignId
        ? { ...campaign, funded: campaign.funded + amount }
        : campaign
    )
    setCampaigns(updated)
    localStorage.setItem('campaigns', JSON.stringify(updated))
    setShowDonateModal(false)
    setToast('Thank you for your donation 💖')
    setTimeout(() => setToast(''), 3000)
  }

  const openDonateModal = (campaign) => {
    setSelectedCampaign(campaign)
    setShowDonateModal(true)
  }

  const filteredCampaigns = campaigns.filter(campaign =>
    campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* ✅ Your animated header with "Start a Campaign" */}
      <Header onCreateClick={() => setShowCreateForm(true)} />

      {/* ✅ Hero section */}
      <Hero onCreateClick={() => setShowCreateForm(true)} />

      {/* ✅ Search + Campaigns */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold gradient-text mb-4">Featured Campaigns</h2>
            <p className="text-gray-600 mb-6">Discover amazing projects that need your support</p>
            <div className="max-w-md mx-auto">
              <input
                type="text"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
              />
            </div>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {filteredCampaigns.map((campaign, index) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <CampaignCard
                  campaign={campaign}
                  onDonate={() => openDonateModal(campaign)}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ✅ Footer */}
      <Footer />

      {/* ✅ Create Campaign Modal */}
      <AnimatePresence>
        {showCreateForm && (
          <CreateCampaignForm
            onClose={() => setShowCreateForm(false)}
            onSubmit={addCampaign}
          />
        )}
      </AnimatePresence>

      {/* ✅ Donate Modal */}
      <AnimatePresence>
        {showDonateModal && selectedCampaign && (
          <DonateModal
            campaign={selectedCampaign}
            onClose={() => setShowDonateModal(false)}
            onDonate={handleDonate}
          />
        )}
      </AnimatePresence>

      {/* ✅ Toast message */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-2xl shadow-lg z-50"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
