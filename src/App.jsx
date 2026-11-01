import { Routes, Route, Link, Outlet, useLocation, useOutletContext } from 'react-router'
import Detail from './Detail'
import { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import './App.css'


function getCategory(title) {
  const name = title.toLowerCase()

  if (['galaxy', 'galaxies', 'andromeda', 'milky way', 'm104'].some(word => name.includes(word))) {
    return 'Galaxies'
  }

  if (['nebula', 'm42', 'supernova remnant'].some(word => name.includes(word))) {
    return 'Nebulae'
  }

  if (['jupiter', 'saturn', 'mars', 'venus', 'moon', 'lunar', 'ganymede', 'comet', '67p', 'rosetta'].some(word => name.includes(word))) {
    return 'Solar System'
  }

  if (['star', 'sun', 'solar'].some(word => name.includes(word))) {
    return 'Stars'
  }

  if (['aurora', 'rainbow', 'cloud', 'atmosphere', 'eclipse'].some(word => name.includes(word))) {
    return 'Earth & Sky'
  }

  return 'Other'
}


function Dashboard() {
  const { astro, setAstro } = useOutletContext()
  const location = useLocation()

  const apiKey = import.meta.env.VITE_NASA_API_KEY

  useEffect(() => {
    if (astro.length > 0) return
    
    const controller = new AbortController()

    async function fetchSpace() {
      try {
        const response = await fetch(
          `https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${apiKey}&count=25`,
          { signal: controller.signal }
        )

        if (!response.ok) {
          throw new Error('Failed to fetch NASA data')
        }

        const data = await response.json()

        setAstro(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error(error)
        }
      }
    }

    fetchSpace()

    return () => controller.abort()
  }, [apiKey])

  const imageCount = astro.filter(
    item => item.media_type === 'image'
  ).length

  const videoCount = astro.filter(
    item => item.media_type === 'video'
  ).length

  const mediaData = [
    { name: 'Images', value: imageCount },
    { name: 'Videos', value: videoCount }
  ]


  const categories = astro.map(item =>
    getCategory(item.title)
  )

  const categoryData = [
    'Galaxies',
    'Nebulae',
    'Solar System',
    'Stars',
    'Earth & Sky',
    'Other'
  ].map(category => ({
    category: category,
    count: categories.filter(name => name === category).length
  }))


  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.substring(1)

      const section = document.getElementById(sectionId)

      if (section) {
        section.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    }
  }, [location.hash, astro.length])


  return (
    <div className="app-container">
      <header>
        <h1>Cosmic Dashboard</h1>
        <p>Discover astronomy photos from NASA!</p>
      </header>
      <p>Number of discoveries: {astro.length}</p>

      {astro.length > 0 && (
        <div className="chart-container" id="charts">
          <h2>NASA Discoveries by Media Type</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mediaData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {mediaData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={index === 0 ? '#60a5fa' : '#f59e0b'}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      
      {astro.length > 0 && (
        <div className="chart-container">
          <h2>NASA Discoveries by Subject</h2>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={categoryData}
              margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="category"
                angle={-25}
                textAnchor="end"
                height={80}
                interval={0}
              />

              <YAxis
                allowDecimals={false}
              />

              <Tooltip />

              <Bar
                dataKey="count"
                name="Discoveries"
                fill="#a78bfa"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
      <p>
        Subjects are estimated using keywords in NASA discovery
        titles and may not reflect NASA's official classifications.
      </p>


      <div className="astro-container" id="discoveries">
        {astro.length === 0 ? (
          <p>Loading NASA discoveries...</p>
        ) : (
          astro.map((item) => (
            <div className="astro-item" key={item.date}>
              <Link to={`/apod/${item.date}`}>
                <h3>{item.title}</h3>
              </Link>
              <p>Date: {item.date}</p>
              <p>Media type: {item.media_type}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}


function Layout() {
  const [astro, setAstro] = useState([])

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>Cosmic Dashboard</h2>
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/#charts">Visualizations</Link>
          <Link to="/#discoveries">Discoveries</Link>
        </nav>
          <div className="sidebar-info">
          <h3>About the Data</h3>
          <p>
            Data provided by NASA's Astronomy Picture
            of the Day (APOD).
          </p>
        </div>
      </aside>

      <main className="main-content">
        <Outlet context={{ astro, setAstro }} />
      </main>
    </div>
  )
}



function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/apod/:date" element={<Detail />} />
      </Route>
    </Routes>
  )
}


export default App
