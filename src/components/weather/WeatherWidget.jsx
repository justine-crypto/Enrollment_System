import { useState, useEffect } from 'react'
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, MapPin, RefreshCw } from 'lucide-react'

// Mock weather data (replace with real API: openweathermap.org)
const WEATHER_MOCK = {
  city: 'Davao City',
  country: 'PH',
  temp: 29,
  feels_like: 33,
  humidity: 78,
  wind: 12,
  condition: 'Partly Cloudy',
  icon: 'partly-cloudy',
  forecast: [
    { day: 'Mon', icon: 'sunny',         high: 31, low: 24 },
    { day: 'Tue', icon: 'partly-cloudy', high: 29, low: 23 },
    { day: 'Wed', icon: 'rainy',         high: 27, low: 22 },
    { day: 'Thu', icon: 'sunny',         high: 30, low: 24 },
    { day: 'Fri', icon: 'partly-cloudy', high: 29, low: 23 },
  ],
}

const WeatherIcon = ({ icon, size = 24 }) => {
  const cls = `w-${size/4} h-${size/4}`
  if (icon === 'sunny')         return <Sun size={size} className="text-amber-400" />
  if (icon === 'rainy')         return <CloudRain size={size} className="text-sky-400" />
  if (icon === 'partly-cloudy') return <Cloud size={size} className="text-slate-400" />
  return <Sun size={size} className="text-amber-400" />
}

export default function WeatherWidget() {
  const [weather, setWeather]   = useState(null)
  const [loading, setLoading]   = useState(true)
  const [lastUpdated, setLastUpdated] = useState('')

  const fetchWeather = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    // In production, replace with:
    // const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=Davao&appid=${API_KEY}&units=metric`)
    setWeather(WEATHER_MOCK)
    setLastUpdated(new Date().toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' }))
    setLoading(false)
  }

  useEffect(() => { fetchWeather() }, [])

  if (loading) return (
    <div className="card p-5 h-full flex items-center justify-center">
      <div className="text-center">
        <Cloud size={32} className="text-slate-300 mx-auto mb-2 animate-pulse-soft" />
        <p className="text-slate-400 text-sm">Loading weather...</p>
      </div>
    </div>
  )

  return (
    <div className="card p-5 h-full"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', border: 'none' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
          <MapPin size={12} />
          <span>{weather.city}, {weather.country}</span>
        </div>
        <button onClick={fetchWeather}
          className="text-slate-500 hover:text-slate-300 transition-colors p-1 rounded-lg hover:bg-white/10">
          <RefreshCw size={12} />
        </button>
      </div>

      {/* Main temp */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-white font-display text-5xl font-bold">{weather.temp}°</div>
          <div className="text-slate-400 text-sm mt-0.5">{weather.condition}</div>
          <div className="text-slate-500 text-xs mt-0.5">Feels like {weather.feels_like}°C</div>
        </div>
        <WeatherIcon icon={weather.icon} size={56} />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { icon: Droplets,    label: 'Humidity', value: `${weather.humidity}%` },
          { icon: Wind,        label: 'Wind',     value: `${weather.wind} km/h` },
          { icon: Thermometer, label: 'C°',       value: 'Metric' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-xl px-2 py-2 text-center"
            style={{ background: 'rgba(255,255,255,0.06)' }}>
            <Icon size={14} className="text-slate-400 mx-auto mb-1" />
            <div className="text-white text-xs font-medium">{value}</div>
            <div className="text-slate-500 text-xs">{label}</div>
          </div>
        ))}
      </div>

      {/* 5-day forecast */}
      <div className="flex gap-1.5">
        {weather.forecast.map(day => (
          <div key={day.day} className="flex-1 rounded-xl py-2 text-center"
            style={{ background: 'rgba(255,255,255,0.05)' }}>
            <div className="text-slate-500 text-xs mb-1">{day.day}</div>
            <WeatherIcon icon={day.icon} size={16} />
            <div className="text-white text-xs font-medium mt-1">{day.high}°</div>
            <div className="text-slate-600 text-xs">{day.low}°</div>
          </div>
        ))}
      </div>

      <p className="text-slate-600 text-xs text-center mt-3">Updated {lastUpdated}</p>
    </div>
  )
}
