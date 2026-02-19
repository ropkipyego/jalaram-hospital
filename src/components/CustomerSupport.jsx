import React, { useState } from 'react'

export default function CustomerSupport() {
  const [isAiChatOpen, setIsAiChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    {
      type: 'bot',
      message: 'Hello! I\'m your AI assistant for Jalaram Hospital. How can I help you today?',
      timestamp: new Date()
    }
  ])
  const [showQuickActions, setShowQuickActions] = useState(true)
  const [userInput, setUserInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  // Predefined responses for common questions
  const aiResponses = {
    'hours': 'Our hospital is open 24/7 for emergencies. Regular consultation hours are Monday-Friday 8:00 AM - 6:00 PM, Saturday 8:00 AM - 4:00 PM.',
    'appointment': 'You can book an appointment by clicking the "Book Appointment" button on our website or calling us at 0726100462.',
    'location': 'Jalaram Hospital is located in Kenya. For exact directions, please call us at 0726100462.',
    'emergency': 'For medical emergencies, please call us immediately at 0726100462 or visit our emergency department. We are available 24/7.',
    'services': 'We offer Physician Clinic (General Medicine), Pediatrics & Child Health, Obstetrics & Gynecology, Surgery, Orthopedics & Trauma, ENT, Dental Clinic, Physiotherapy & Rehabilitation, Radiology & Imaging, Laboratory & Diagnostics, Pharmacy, and Emergency & Critical Care services.',
    'contact': 'You can reach us at 0726100462 or email appointments@jalaramhospital.co.ke',
    'insurance': 'We accept various insurance plans. Please contact us at 0726100462 to verify if your insurance is accepted.',
    'covid': 'We follow all COVID-19 safety protocols. Please wear a mask and maintain social distancing when visiting.',
    'default': 'I understand you need help. For specific medical questions or detailed information, please call us at 0726100462 or use WhatsApp. Our staff will be happy to assist you!'
  }

  const getAiResponse = (input) => {
    const lowerInput = input.toLowerCase()
    
    if (lowerInput.includes('hour') || lowerInput.includes('time') || lowerInput.includes('open')) {
      return aiResponses.hours
    } else if (lowerInput.includes('appointment') || lowerInput.includes('book')) {
      return aiResponses.appointment
    } else if (lowerInput.includes('location') || lowerInput.includes('address') || lowerInput.includes('where')) {
      return aiResponses.location
    } else if (lowerInput.includes('emergency') || lowerInput.includes('urgent')) {
      return aiResponses.emergency
    } else if (lowerInput.includes('service') || lowerInput.includes('department') || lowerInput.includes('treatment')) {
      return aiResponses.services
    } else if (lowerInput.includes('contact') || lowerInput.includes('phone') || lowerInput.includes('call')) {
      return aiResponses.contact
    } else if (lowerInput.includes('insurance') || lowerInput.includes('payment')) {
      return aiResponses.insurance
    } else if (lowerInput.includes('covid') || lowerInput.includes('mask') || lowerInput.includes('safety')) {
      return aiResponses.covid
    } else {
      return aiResponses.default
    }
  }

  const handleSendMessage = async (message = userInput) => {
    if (!message.trim()) return

    // Add user message
    const userMessage = {
      type: 'user',
      message: message,
      timestamp: new Date()
    }

    setChatMessages(prev => [...prev, userMessage])
    setUserInput('')
    setIsTyping(true)
    setShowQuickActions(false)

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = {
        type: 'bot',
        message: getAiResponse(message),
        timestamp: new Date()
      }

      setChatMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000)
  }

  const handleQuickAction = (action) => {
    handleSendMessage(action)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Floating AI Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* AI Chat Button */}
        <button
          onClick={() => setIsAiChatOpen(!isAiChatOpen)}
          className="bg-jalaramBlue hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 group"
          title="AI Assistant"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-2 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            AI Assistant
          </span>
        </button>
      </div>

      {/* AI Chat Window */}
      {isAiChatOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-lg shadow-2xl z-50 flex flex-col border">
          {/* Chat Header */}
          <div className="bg-jalaramBlue text-white p-4 rounded-t-lg flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span className="font-semibold">AI Assistant</span>
            </div>
            <button
              onClick={() => setIsAiChatOpen(false)}
              className="text-white hover:text-gray-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    msg.type === 'user'
                      ? 'bg-jalaramBlue text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg text-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Action Buttons */}
            {showQuickActions && chatMessages.length === 1 && (
              <div className="space-y-2">
                <div className="text-xs text-gray-500 text-center">Quick questions:</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleQuickAction('What are your hours?')}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-xs border border-blue-200 transition-colors"
                  >
                    🕒 Hours
                  </button>
                  <button
                    onClick={() => handleQuickAction('How do I book an appointment?')}
                    className="bg-green-50 hover:bg-green-100 text-green-700 px-3 py-2 rounded-lg text-xs border border-green-200 transition-colors"
                  >
                    📅 Appointment
                  </button>
                  <button
                    onClick={() => handleQuickAction('What services do you offer?')}
                    className="bg-purple-50 hover:bg-purple-100 text-purple-700 px-3 py-2 rounded-lg text-xs border border-purple-200 transition-colors"
                  >
                    🏥 Services
                  </button>
                  <button
                    onClick={() => handleQuickAction('Emergency contact')}
                    className="bg-red-50 hover:bg-red-100 text-red-700 px-3 py-2 rounded-lg text-xs border border-red-200 transition-colors"
                  >
                    🚨 Emergency
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your question..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-jalaramBlue"
              />
              <button
                onClick={handleSendMessage}
                disabled={!userInput.trim()}
                className="bg-jalaramBlue text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
