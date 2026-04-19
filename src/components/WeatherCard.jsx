export const WeatherCard = ({data}) => {
  const iconCode = data.weather[0].icon 
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`
  return (
        <div className="bg-white/20 backdrop-blur-md text-white rounded-2xl p-6 mt-6 w-full max-w-md shadow-xl">
      <h2 className="text-3xl font-bold mb-1">{data.name}, {data.sys.country}</h2>
      <div className="flex items-center gap-2 mb-4">
        <img src={iconUrl} alt={data.weather[0].description} className="w-12 h-12" />
        <p className="text-lg capitalize mb-4 text-blue-100">{data.weather[0].description}</p>
      </div>

      <div className="text-6xl font-bold mb-4">{Math.round(data.main.temp)}°C</div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-blue-200">Máxima</p>
          <p className="text-xl font-semibold">{Math.round(data.main.temp_max)}°C</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-blue-200">Mínima</p>
          <p className="text-xl font-semibold">{Math.round(data.main.temp_min)}°C</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-blue-200">Humedad</p>
          <p className="text-xl font-semibold">{data.main.humidity}%</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-blue-200">Viento</p>
          <p className="text-xl font-semibold">{data.wind.speed} m/s</p>
        </div>
      </div>
    </div>
  )
} 