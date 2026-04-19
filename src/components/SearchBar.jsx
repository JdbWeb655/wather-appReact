import { useState } from "react"


export const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('')

  const handleSubmit = () => {
    if(city.trim() === '') return
    onSearch(city)    
  }
  const handleKeyDown = (e) => {
    if(e.key === 'Enter') {
      handleSubmit()
    }
  }
  return (
    <div className="flex gap-2 w-full max-w-md ">
      <input 
        type="text" 
        placeholder="Buscar ciudad..."
        value={ city }
        onChange={ (e) => setCity(e.target.value) }
        onKeyDown={ handleKeyDown }
        className="flex-1 px-4 py-2 rounded-xl outline-none text-gray-800 bg-white shadow-md placeholder-gray-400 border-2 border-white focus:border-yellow-400 transition-colors"
      />
      <button
        onClick={ handleSubmit }
        className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-4 py-2 rounded-xl shadow-md transition-colors"
      >
        Buscar
      </button>
    </div>
  )
} 