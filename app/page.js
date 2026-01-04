'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'

// Dynamically import the map component to avoid SSR issues with Leaflet
const MapComponent = dynamic(() => import('./components/MapComponent'), {
  ssr: false,
  loading: () => <div className="h-64 bg-gray-200 rounded-lg animate-pulse flex items-center justify-center">Loading map...</div>
})

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    isAttending: '',
    hasPlusOnes: '',
    plusOneName: '',
    wantsToPlay: '',
    skillLevel: 5
  })

  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [americanoExpanded, setAmericanoExpanded] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({
            name: '',
            isAttending: '',
            hasPlusOnes: '',
            plusOneName: '',
            wantsToPlay: '',
            skillLevel: 5
          })
          setSubmitted(false)
        }, 3000)
      } else {
        alert('Something went wrong. Please try again!')
      }
    } catch (error) {
      console.error('Error submitting RSVP:', error)
      alert('Failed to submit RSVP. Please try again!')
    } finally {
      setIsSubmitting(false)
    }
  }

  const scrollToRSVP = () => {
    const rsvpSection = document.getElementById('rsvp-section')
    if (rsvpSection) {
      rsvpSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="invite-card text-center overflow-visible">
          <div className="mb-6">
            <div className="mb-3">
              <span className="text-6xl">🎂</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight pb-2" style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #10b981 50%, #3b82f6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.02em',
              textShadow: '0 0 40px rgba(59, 130, 246, 0.15)'
            }}>
              Karim's 27th Birthday
            </h1>
            <div className="text-2xl sm:text-3xl font-semibold text-gray-700 flex items-center justify-center gap-3">
              <span className="text-3xl">🎾</span>
              <span>Paddle Tournament</span>
              <span className="text-3xl">🎾</span>
            </div>
          </div>

          {/* Karim's Photo */}
          <div className="flex justify-center mb-6">
            <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-xl ring-4 ring-paddle-blue/20">
              <img
                src="/karimimproved.jpg"
                alt="Karim"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 text-lg text-gray-600">
            <p className="text-xl">Join us for an Americano-style paddle tournament</p>

            {/* RSVP Call to Action */}
            <div className="pt-4 border-t border-gray-200 mt-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                Please RSVP below
              </p>
              <button
                onClick={scrollToRSVP}
                className="inline-flex items-center gap-2 text-paddle-blue hover:text-paddle-green transition-colors font-medium"
              >
                <span>Skip to RSVP</span>
                <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Americano Format Explanation */}
        <div className="invite-card bg-gradient-to-br from-blue-50 to-green-50 border-2 border-paddle-blue/20">
          <button
            onClick={() => setAmericanoExpanded(!americanoExpanded)}
            className="w-full flex items-center justify-between text-left group"
          >
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <span className="text-3xl">🎾</span>
              What is Americano Format?
            </h3>
            <svg
              className={`w-6 h-6 text-paddle-blue transition-transform ${americanoExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {americanoExpanded && (
            <div className="mt-6 space-y-4 text-gray-700 animate-fadeIn">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-white/60 p-4 rounded-lg">
                  <span className="text-2xl flex-shrink-0">👥</span>
                  <div>
                    <p className="font-semibold text-paddle-blue">Everyone plays with everyone</p>
                    <p className="text-sm text-gray-600">Rotating partners at varying skill levels</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/60 p-4 rounded-lg">
                  <span className="text-2xl flex-shrink-0">😌</span>
                  <div>
                    <p className="font-semibold text-paddle-blue">Casual & Fun</p>
                    <p className="text-sm text-gray-600">Nothing too serious, just enjoy the game!</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/60 p-4 rounded-lg">
                  <span className="text-2xl flex-shrink-0">⏸️</span>
                  <div>
                    <p className="font-semibold text-paddle-blue">Take Breaks</p>
                    <p className="text-sm text-gray-600">People will be on the sides - feel free to sit out if you prefer</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/60 p-4 rounded-lg">
                  <span className="text-2xl flex-shrink-0">🏆</span>
                  <div>
                    <p className="font-semibold text-paddle-blue">Winner at the End</p>
                    <p className="text-sm text-gray-600">We'll crown a champion by the end of the day!</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Event Details */}
        <div className="invite-card">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Event Details</h2>

          <div className="max-w-2xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3 bg-gradient-to-br from-blue-50 to-white p-4 rounded-lg shadow-sm">
                <span className="text-2xl">📅</span>
                <div>
                  <p className="font-semibold text-gray-700">Date</p>
                  <p className="text-gray-600">Saturday, January 10th, 2026</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-gradient-to-br from-green-50 to-white p-4 rounded-lg shadow-sm">
                <span className="text-2xl">⏰</span>
                <div>
                  <p className="font-semibold text-gray-700">Time</p>
                  <p className="text-gray-600">2:00 PM - 5:30 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-gradient-to-br from-purple-50 to-white p-4 rounded-lg shadow-sm">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-semibold text-gray-700">Location</p>
                  <p className="text-gray-600">Green Padel Club</p>
                  <p className="text-gray-600">Potamias Street 157</p>
                  <p className="text-gray-600">Germasogeia, Limassol, Cyprus</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-gradient-to-br from-yellow-50 to-white p-4 rounded-lg shadow-sm">
                <span className="text-2xl">🏆</span>
                <div>
                  <p className="font-semibold text-gray-700">Format</p>
                  <p className="text-gray-600">Americano Style Tournament</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-gradient-to-br from-orange-50 to-white p-4 rounded-lg shadow-sm">
                <span className="text-2xl">☕</span>
                <div>
                  <p className="font-semibold text-gray-700">Food & Drinks</p>
                  <p className="text-gray-600">Available from the on-site café</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-gradient-to-br from-teal-50 to-white p-4 rounded-lg shadow-sm">
                <span className="text-2xl">🚿</span>
                <div>
                  <p className="font-semibold text-gray-700">Changing Rooms</p>
                  <p className="text-gray-600">Facilities available on-site</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Where - Map and Venue Section */}
        <div className="invite-card">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Where</h2>

          {/* Green Padel Club Info */}
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-paddle-blue mb-4 text-center">Green Padel Club</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="rounded-lg overflow-hidden shadow-md h-64 relative bg-gray-200">
                <img
                  src="https://greenpadelclub.com/wp-content/uploads/2025/10/green-padel-indoor.jpg"
                  alt="Green Padel Club Indoor Courts"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-md h-64 relative bg-gray-200">
                <img
                  src="https://greenpadelclub.com/wp-content/uploads/2025/12/indoor-padel-courts-scaled.jpg"
                  alt="Green Padel Club Facilities"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="text-center mb-6">
              <a
                href="https://greenpadelclub.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-paddle-blue hover:underline font-medium inline-flex items-center gap-2"
              >
                <span>Visit Green Padel Club Website</span>
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* Map */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">Location & Directions</h3>
            <MapComponent />
          </div>
        </div>

        {/* RSVP Form */}
        <div id="rsvp-section" className="invite-card scroll-mt-8 bg-gradient-to-br from-white to-blue-50/30 shadow-xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">RSVP</h2>
          <p className="text-center text-gray-600 mb-6">We'd love to have you join us!</p>

          {submitted ? (
            <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-400 rounded-xl p-8 text-center shadow-lg">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h3>
              <p className="text-green-700 text-lg">Your RSVP has been submitted successfully!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 bg-white/50 p-6 rounded-xl">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  What's your name? *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="John Doe"
                />
              </div>

              {/* Are you coming? */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Are you coming? *
                </label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="isAttending"
                      value="yes"
                      required
                      checked={formData.isAttending === 'yes'}
                      onChange={handleChange}
                      className="w-4 h-4 text-paddle-blue"
                    />
                    <span className="text-gray-700">Yes, I'll be there! 🎉</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="isAttending"
                      value="no"
                      checked={formData.isAttending === 'no'}
                      onChange={handleChange}
                      className="w-4 h-4 text-paddle-blue"
                    />
                    <span className="text-gray-700">Sorry, can't make it 😢</span>
                  </label>
                </div>
              </div>

              {/* Plus Ones */}
              {formData.isAttending === 'yes' && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Are you bringing any +1s? *
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="hasPlusOnes"
                          value="yes"
                          required
                          checked={formData.hasPlusOnes === 'yes'}
                          onChange={handleChange}
                          className="w-4 h-4 text-paddle-blue"
                        />
                        <span className="text-gray-700">Yes</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="hasPlusOnes"
                          value="no"
                          checked={formData.hasPlusOnes === 'no'}
                          onChange={handleChange}
                          className="w-4 h-4 text-paddle-blue"
                        />
                        <span className="text-gray-700">No, just me</span>
                      </label>
                    </div>
                  </div>

                  {/* Plus One Name */}
                  {formData.hasPlusOnes === 'yes' && (
                    <div>
                      <label htmlFor="plusOneName" className="block text-sm font-semibold text-gray-700 mb-2">
                        What's your +1's name?
                      </label>
                      <input
                        type="text"
                        id="plusOneName"
                        name="plusOneName"
                        value={formData.plusOneName}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Jane Doe"
                      />
                    </div>
                  )}

                  {/* Want to Play Paddle */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Do you want to play paddle? *
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="wantsToPlay"
                          value="yes"
                          required
                          checked={formData.wantsToPlay === 'yes'}
                          onChange={handleChange}
                          className="w-4 h-4 text-paddle-blue"
                        />
                        <span className="text-gray-700">Yes, I'm ready to play! 🎾</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="wantsToPlay"
                          value="no"
                          checked={formData.wantsToPlay === 'no'}
                          onChange={handleChange}
                          className="w-4 h-4 text-paddle-blue"
                        />
                        <span className="text-gray-700">No, I'll just watch and cheer</span>
                      </label>
                    </div>
                  </div>

                  {/* Skill Level */}
                  {formData.wantsToPlay === 'yes' && (
                    <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-xl border border-paddle-blue/20">
                      <label htmlFor="skillLevel" className="block text-sm font-semibold text-gray-700 mb-4">
                        What's your paddle skill level? (1-10)
                      </label>
                      <div className="space-y-4">
                        <div className="relative pt-1">
                          <input
                            type="range"
                            id="skillLevel"
                            name="skillLevel"
                            min="1"
                            max="10"
                            value={formData.skillLevel}
                            onChange={handleChange}
                            className="skill-slider w-full h-3 bg-gradient-to-r from-green-200 via-blue-300 to-green-500 rounded-full appearance-none cursor-pointer shadow-inner"
                            style={{
                              background: `linear-gradient(to right, #86efac 0%, #93c5fd ${(formData.skillLevel - 1) * 11.11}%, #22c55e 100%)`
                            }}
                          />
                        </div>
                        <div className="flex justify-between items-center text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <span className="text-lg">🎾</span>
                            <span>Beginner</span>
                          </span>
                          <div className="flex flex-col items-center bg-white px-4 py-2 rounded-lg shadow-md border-2 border-paddle-blue">
                            <span className="text-xs text-gray-500">Your Level</span>
                            <span className="font-bold text-2xl text-paddle-green">{formData.skillLevel}</span>
                          </div>
                          <span className="flex items-center gap-1">
                            <span>Pro</span>
                            <span className="text-lg">🏆</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed text-lg py-4 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Submit RSVP
                      <span className="text-xl">🎉</span>
                    </span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600 pb-8 space-y-4">
          <p className="text-lg font-medium">Can't wait to see you there! 🎉</p>
          <div className="pt-2 border-t border-gray-200 max-w-md mx-auto">
            <p className="text-sm mb-3">Have questions?</p>
            <a
              href="https://wa.me/447903214241"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>WhatsApp: +44 7903 214241</span>
            </a>
          </div>

          {/* Admin Link */}
          <div className="pt-6 mt-6 border-t border-gray-300">
            <a
              href="/admin"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-paddle-blue transition-colors text-sm font-medium"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span>View RSVPs (Admin)</span>
            </a>
            <p className="text-xs text-gray-400 mt-2">Visit /admin to see all responses</p>
          </div>
        </div>
      </div>
    </main>
  )
}
