const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16 mt-auto overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-purple-500/10 rounded-full blur-xl"></div>

      <div className="relative max-w-7xl mx-auto px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-3xl">🌤️</span>
            <h3 className="text-2xl font-bold">Weatherly</h3>
          </div>
          <p className="text-gray-300 text-lg font-light max-w-2xl mx-auto">
            Your trusted companion for accurate weather forecasts worldwide
          </p>
        </div>


        <div className="text-center border-t border-gray-700 pt-8">
          <p className="text-gray-400 text-lg font-medium">
            &copy; 2025 Weatherly. Made with{' '}
            <span className="text-red-400 animate-pulse">❤️</span>{' '}
            for weather enthusiasts worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
