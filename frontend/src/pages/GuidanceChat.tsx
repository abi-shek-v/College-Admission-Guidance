import React, { useState } from 'react'
import { api } from '../services/api'
import { useStore } from '../services/store'
import { StudentProfile } from '../services/types'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function GuidanceChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(false)
  const studentProfile = useStore((state) => state.studentProfile)

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return
    if (!studentProfile.name) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Please complete your profile first before asking questions.',
        },
      ])
      return
    }

    const userMessage = { role: 'user' as const, content: inputValue }
    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setLoading(true)

    try {
      const response = await api.guidance.getGuidance(studentProfile as StudentProfile, inputValue)
      const assistantMessage = {
        role: 'assistant' as const,
        content: response.data.response,
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error getting guidance:', error)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again later.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="guidance-chat">
      <h1>College Guidance Assistant</h1>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <p>Ask me anything about college admissions, essays, financial aid, or timelines!</p>
          </div>
        )}

        {messages.map((message, index) => (
          <div key={index} className={`message ${message.role}`}>
            <p>{message.content}</p>
          </div>
        ))}

        {loading && <div className="loading">Thinking...</div>}
      </div>

      <div className="chat-input">
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask your college guidance question..."
          disabled={loading}
        />
        <button onClick={handleSendMessage} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  )
}
