import { useState } from 'react'
import './App.css'
// import type { ReactFormState } from 'react-dom/client'

function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

  const fetchWeather = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      const data = await response.json();

      if (data.cod !== 200) {
        throw new Error(data.message);
      }

      setWeather(data);
    } catch (err: any) {
      setError(err.message === 'city not found' ? 'ไม่พบชื่อเมืองนี้' : 'เกิดข้อผิดพลาด');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold mb-6">Weather App 🌤️</h1>

        {/* Search Bar */}
        <form onSubmit={fetchWeather} className="flex gap-2 mb-8">
          {/* <input
            type="text"
            placeholder="พิมพ์ชื่อเมือง"
            className="px-4 py-2 rounded-lg text-black outline-none focus:ring-2 focus:ring-blue-500 text-white"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          /> */}

          <input type="text" required placeholder="พิมพ์ชื่อเมือง" className="min-w-0 flex-auto rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
            value={city}
            onChange={(e) => setCity(e.target.value)} />

          {/* <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-semibold transition">
            ค้นหา
          </button> */}

          <button className="flex-none rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">ค้นหา</button>

        </form>

        {/* Display Result */}
        {loading && <p className="animate-pulse">กำลังโหลดข้อมูล...</p>}
        {error && <p className="text-red-400">{error}</p>}

        {weather && (
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl text-center w-full max-w-sm border border-white/20">
            <h2 className="text-2xl font-semibold ">{weather.name}, {weather.sys.country}</h2>
            <img
              src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="icon"
              className="mx-auto"
            />
            <p className="text-5xl font-bold my-2">{Math.round(weather.main.temp)}°C</p>
            <p className="text-gray-300 capitalize">{weather.weather[0].description}</p>

            <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
              <div className="bg-white/5 p-3 rounded-lg">
                <p className="text-gray-400">ความชื้น</p>
                <p className="font-semibold">{weather.main.humidity}%</p>
              </div>
              <div className="bg-white/5 p-3 rounded-lg">
                <p className="text-gray-400">ความเร็วลม</p>
                <p className="font-semibold">{weather.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default App
