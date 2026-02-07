const WeatherCard = ({ data }) => {
  return (
    <div className="relative group">
      {/* Glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
      
      <div className="relative bg-white/95 backdrop-blur-md rounded-3xl p-12 shadow-2xl max-w-2xl mx-auto text-center animate-fade-in border border-white/30 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100/50 to-purple-100/50 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-100/50 to-purple-100/50 rounded-full translate-y-12 -translate-x-12"></div>
        
        {/* Header */}
        <div className="relative flex justify-between items-start mb-10">
          <div className="text-left">
            <h2 className="text-4xl font-bold text-gray-800 mb-2">{data.city}</h2>
            <div className="flex items-center gap-2 text-gray-500">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium">Current Weather</span>
            </div>
          </div>
          <div className="relative">
            <div className="text-7xl drop-shadow-lg">{data.icon}</div>
            <div className="absolute -inset-2 bg-gradient-to-r from-indigo-200/30 to-purple-200/30 rounded-full blur-sm -z-10"></div>
          </div>
        </div>
        
        {/* Temperature */}
        <div className="mb-10 relative">
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-9xl font-thin bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-none">
              {data.temperature}
            </span>
            <div className="flex flex-col">
              <span className="text-3xl text-gray-400 font-light">°C</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 mt-2"></div>
            </div>
          </div>
        </div>
        
        {/* Condition */}
        <div className="mb-12">
          <span className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-full text-2xl text-gray-700 font-semibold capitalize border border-indigo-100">
            {data.condition}
          </span>
        </div>
        
        {/* Details */}
        <div className="grid grid-cols-2 gap-6">
          <div className="relative group/item">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur opacity-20 group-hover/item:opacity-30 transition duration-300"></div>
            <div className="relative flex flex-col items-center p-8 bg-gradient-to-br from-blue-50/80 to-indigo-100/80 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-100/50">
              <div className="text-4xl mb-4 drop-shadow-sm">💧</div>
              <span className="text-sm text-gray-600 mb-2 font-medium uppercase tracking-wide">Humidity</span>
              <span className="text-3xl font-bold text-gray-800">{data.humidity}%</span>
              <div className="w-full bg-blue-200 rounded-full h-2 mt-3">
                <div 
                  className="bg-gradient-to-r from-blue-400 to-indigo-500 h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${data.humidity}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="relative group/item">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl blur opacity-20 group-hover/item:opacity-30 transition duration-300"></div>
            <div className="relative flex flex-col items-center p-8 bg-gradient-to-br from-purple-50/80 to-pink-100/80 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-100/50">
              <div className="text-4xl mb-4 drop-shadow-sm">💨</div>
              <span className="text-sm text-gray-600 mb-2 font-medium uppercase tracking-wide">Wind Speed</span>
              <span className="text-3xl font-bold text-gray-800">{data.windSpeed}</span>
              <span className="text-sm text-gray-500 font-medium">km/h</span>
              <div className="flex gap-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <div 
                    key={i}
                    className={`w-2 h-6 rounded-full transition-all duration-500 ${
                      i < Math.min(5, Math.ceil(data.windSpeed / 10)) 
                        ? 'bg-gradient-to-t from-purple-400 to-pink-400' 
                        : 'bg-gray-200'
                    }`}
                    style={{ animationDelay: `${i * 100}ms` }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard