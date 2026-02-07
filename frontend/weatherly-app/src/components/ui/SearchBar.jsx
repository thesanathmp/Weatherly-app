import { useState } from 'react'

const SearchBar = ({ onSearch, onLocationSearch, loading }) => {
  const [inputValue, setInputValue] = useState('')

  console.log('🔧 SearchBar rendered with props:', { onSearch: typeof onSearch, loading });

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('🔍 Search form submitted with:', inputValue);
    console.log('🔍 Input value trimmed:', inputValue.trim());
    console.log('🔍 Loading state:', loading);
    console.log('🔍 onSearch function:', typeof onSearch);

    if (inputValue.trim() && !loading) {
      console.log('✅ Calling onSearch with:', inputValue.trim());
      onSearch(inputValue.trim())
    } else {
      console.log('❌ Search blocked - inputValue:', inputValue.trim(), 'loading:', loading);
    }
  }

  return (
    <form className="w-full max-w-2xl mx-auto" onSubmit={handleSubmit}>
      <div className="flex bg-white rounded-full shadow-2xl overflow-hidden border border-gray-100">
        <input
          type="text"
          placeholder="Search for any city worldwide..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-1 px-8 py-5 border-none outline-none text-lg bg-transparent placeholder-gray-400 disabled:opacity-70"
          disabled={loading}
        />
        <button
          type="button"
          onClick={onLocationSearch}
          disabled={loading}
          className="px-4 py-5 bg-transparent text-gray-400 hover:text-blue-500 transition-colors duration-300 border-l border-gray-100"
          title="Use my location"
        >
          📍
        </button>
        <button
          type="submit"
          className="px-8 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-2xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-70 disabled:cursor-not-allowed min-w-[100px] transition-all duration-300"
          disabled={loading || !inputValue.trim()}
          onClick={(e) => {
            console.log('🖱️ Button clicked!');
            console.log('🖱️ Button disabled?', loading || !inputValue.trim());
          }}
        >
          {loading ? (
            <span className="animate-spin inline-block">🔄</span>
          ) : (
            '🔍'
          )}
        </button>
      </div>
    </form>
  )
}

export default SearchBar