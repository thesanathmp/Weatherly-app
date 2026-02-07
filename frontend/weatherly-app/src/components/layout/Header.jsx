const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-6 shadow-xl">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="text-4xl">🌤️</span>
          <div>
            <h2 className="text-3xl font-bold">Weatherly</h2>
            <p className="text-blue-100 text-sm">Your Weather Companion</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-6">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-white hover:text-blue-200 font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all cursor-pointer"
          >
            Home
          </a>
          <a
            href="#about-section"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-white hover:text-blue-200 font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all cursor-pointer"
          >
            About
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header