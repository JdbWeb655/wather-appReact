import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { WeatherCard } from './components/WeatherCard'

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (city) => {
    setLoading(true)
    setError(null)
    try {
      const API_KEY = import.meta.env.VITE_API_KEY
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      )
      if (!response.ok) {
        throw new Error('Ciudad no encontrada')
      }
      const data = await response.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
    }finally {
      setLoading(false)
    }
  }
  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-800 to-blue-200 flex flex-col items-center justify-center p-4'>
      <h1 className="text-3xl font-bold text-blue-200 mb-4">App del Clima</h1>
      <SearchBar onSearch={handleSearch}/>
      { loading && <p className='text-white mt-4'>Cargando...</p>}
      { error && <p className='text-red-300 mt-4'>{error}</p>}
      { weather && <WeatherCard data={weather} /> }
    </div>
  )
}

export default App
