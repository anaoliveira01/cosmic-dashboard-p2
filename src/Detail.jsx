import { Link, useParams } from 'react-router'
import { useState, useEffect } from 'react'
import DOMPurify from 'dompurify'

function Detail() {
  const { date } = useParams()

  const [discovery, setDiscovery] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const apiKey = import.meta.env.VITE_NASA_API_KEY

  useEffect(() => {
    async function fetchDetails() {
        try {
        setLoading(true)
        setError('')

        const response = await fetch(
            `https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${apiKey}&date=${date}`
        )

        if (!response.ok) {
            throw new Error('Failed to fetch discovery')
        }

        const data = await response.json()

        const item = Array.isArray(data)
            ? data.find(entry => entry.date === date)
            : data

        if (!item || item.date !== date) {
            throw new Error('Discovery not found')
        }

        setDiscovery(item)
        } catch (err) {
        setError(err.message)
        } finally {
        setLoading(false)
    }
  }

  fetchDetails()
  }, [date, apiKey])
  return (
    <div className="app-container">
        <Link to="/">← Back to Dashboard</Link>

        {loading ? (
        <p>Loading discovery...</p>
        ) : error ? (
        <p>{error}</p>
        ) : discovery ? (
        <div className="discovery-details">
            <h1>{discovery.title}</h1>

            <p>Date: {discovery.date}</p>
            <p>Media type: {discovery.media_type}</p>

            {discovery.hdurl && (
            <img
                src={discovery.hdurl}
                alt={discovery.alt || discovery.title}
                style={{ maxWidth: '100%' }}
            />
            )}


            <h2>About this discovery</h2>

            <div
            className="explanation"
            dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(discovery.explanation || '')
            }}
            />

            {discovery.credit && (
            <div className="credits">
                <strong>Credit: </strong>
                <span
                dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(discovery.credit)
                }}
                />
            </div>
            )}


            {discovery.permalink && (
            <a
                href={discovery.permalink}
                target="_blank"
                rel="noopener noreferrer"
            >
                View original NASA article
            </a>
            )}
        </div>
        ) : (
        <p>No discovery found.</p>
        )}
    </div>
  )
}

export default Detail
