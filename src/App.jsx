import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [hour, setHour] = useState('')
  const [absentees, setAbsentees] = useState('')
  const [copied, setCopied] = useState(false)
  const [greeting, setGreeting] = useState('')
  const [recipient, setRecipient] = useState('Sir')

  useEffect(() => {
    const hours = new Date().getHours()
    if (hours < 12) setGreeting('Good Morning')
    else if (hours >= 12 && hours < 16) setGreeting('Good Afternoon')
    else setGreeting('Good Evening')
  }, [])

  const formatMessage = () => {
    if (!hour && !absentees) return 'Start typing to preview the message...'

    const formattedAbsentees = absentees
      .split(',')
      .map(num => num.trim())
      .filter(num => {
        const n = parseInt(num, 10)
        return !isNaN(n) && n >= 1 && n <= 56
      })
      .map(num => {
        const n = parseInt(num, 10)
        return `CH.EN.U4RAI240${n.toString().padStart(2, '0')}`
      })
      .join('\n')

    return `${greeting} ${recipient},
Todays ${hour}${getOrdinal(hour)} hour absentees are:
${formattedAbsentees}`
  }

  const getOrdinal = (n) => {
    if (!n) return ''
    const s = ["th", "st", "nd", "rd"]
    const v = n % 100
    return (s[(v - 20) % 10] || s[v] || s[0])
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(formatMessage())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="card">
      <div>
        <h1>Attendance Marker</h1>
        <p className="greeting">Draft your faculty update instantly.</p>
      </div>

      <div className="form-group">
        <label>Recipient</label>
        <div className="toggle-container">
          <button
            className={`toggle-btn ${recipient === 'Sir' ? 'active' : ''}`}
            onClick={() => setRecipient('Sir')}
          >
            Sir
          </button>
          <button
            className={`toggle-btn ${recipient === 'Madam' ? 'active' : ''}`}
            onClick={() => setRecipient('Madam')}
          >
            Madam
          </button>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="hour">Class Hour</label>
        <input
          id="hour"
          type="number"
          placeholder="e.g. 1"
          value={hour}
          onChange={(e) => setHour(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="absentees">Absentees (Last 2 digits, 1-56)</label>
        <input
          id="absentees"
          type="text"
          placeholder="e.g. 5, 12, 43"
          value={absentees}
          onChange={(e) => setAbsentees(e.target.value)}
        />
      </div>

      <div className="output-container">
        <label style={{ marginLeft: 0, marginBottom: '0.5rem', display: 'block' }}>Message Preview</label>
        <div className="message-preview">
          {formatMessage()}
        </div>
      </div>

      <div className="actions">
        <button className="btn btn-primary" onClick={handleCopy}>
          {copied ? (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              Copy Message
            </>
          )}
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => {
            setHour('')
            setAbsentees('')
          }}
        >
          Clear
        </button>
      </div>
    </div>
  )
}

export default App
