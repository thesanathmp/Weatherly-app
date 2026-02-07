import { useState, useEffect } from "react";
import Header from "./components/layout/Header";
import SearchBar from "./components/ui/SearchBar";
import WeatherCard from "./components/common/WeatherCard";
import Footer from "./components/layout/Footer";
import AboutSection from "./components/layout/AboutSection";
import { weatherService } from "./services/weatherService";



function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');

  // Test backend connection on component mount
  useEffect(() => {
    const testBackend = async () => {
      try {
        console.log('🔗 Testing backend connection...');
        const health = await weatherService.checkHealth();
        console.log('✅ Backend connected:', health);
        setBackendStatus('connected');
      } catch (err) {
        console.error('❌ Backend connection failed:', err);
        setBackendStatus('disconnected');
      }
    };
    testBackend();
  }, []);

  const handleSearch = async (searchCity) => {
    console.log('🚀 handleSearch function called with:', searchCity);
    setLoading(true);
    setError(null);

    console.log('🔍 Searching for city:', searchCity);
    console.log('🔍 Loading state set to true');

    try {
      console.log('🌐 Calling weatherService.getWeatherByCity...');
      const data = await weatherService.getWeatherByCity(searchCity);
      console.log('✅ Weather data received:', data);
      setWeatherData(data);
    } catch (err) {
      console.error('❌ Search error:', err);
      setError(err.message);
      setWeatherData(null);
    } finally {
      console.log('🏁 Search completed, setting loading to false');
      setLoading(false);
    }
  };

  const handleLocationSearch = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          console.log('📍 Got coordinates:', latitude, longitude);
          const data = await weatherService.getWeatherByCoordinates(latitude, longitude);
          setWeatherData(data);
        } catch (err) {
          console.error('❌ Location search error:', err);
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error('❌ Geolocation error:', err);
        setError("Unable to retrieve your location. Please check your permissions.");
        setLoading(false);
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-300/20 to-purple-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gradient-to-bl from-pink-300/20 to-rose-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-gradient-to-tr from-indigo-300/20 to-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>

      <Header />

      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center mb-16">
          <div className="relative inline-block mb-8">
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
              Weather Forecast
            </h1>
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-2xl -z-10 rounded-full"></div>
          </div>

          <p className="text-gray-600 text-xl md:text-2xl mb-4 font-light max-w-3xl mx-auto leading-relaxed">
            Discover real-time weather conditions for any city around the globe
          </p>


          <SearchBar onSearch={handleSearch} onLocationSearch={handleLocationSearch} loading={loading} />

        </div>


        {weatherData && (
          <div className="flex justify-center mt-8">
            <WeatherCard data={weatherData} />
          </div>
        )}

        {loading && (
          <div className="text-center my-20">
            <div className="relative inline-block">
              <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-8 shadow-lg"></div>
              <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-r-purple-400 rounded-full animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
            <p className="text-gray-700 text-2xl font-medium mb-2">Fetching weather data...</p>
            <p className="text-gray-500 text-lg">This may take a moment</p>
          </div>
        )}

        {error && (
          <div className="text-center my-16">
            <div className="relative inline-block">
              <div className="absolute -inset-2 bg-gradient-to-r from-red-400 to-pink-400 rounded-3xl blur opacity-20"></div>
              <div className="relative p-10 bg-red-50/90 backdrop-blur-sm border border-red-200/50 rounded-3xl max-w-2xl mx-auto shadow-2xl">
                <div className="text-6xl mb-6">⚠️</div>
                <p className="text-red-600 text-2xl font-bold mb-4">{error}</p>
                <p className="text-gray-600 text-lg mb-6">Please try searching for a different city name.</p>
                <button
                  onClick={() => setError(null)}
                  className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full font-medium hover:from-red-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* About Section */}
        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
