import { useState, useEffect, useRef, FormEvent } from 'react';
import { Search, MapPin, Loader2, X } from 'lucide-react';

interface CitySearchProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
  initialValue?: string;
}

export default function CitySearch({ onSearch, isLoading, initialValue = '' }: CitySearchProps) {
  const [query, setQuery] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  // Autofocus search field on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const quickCities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'];

  return (
    <div className="glass-panel rounded-3xl p-5 md:p-6 shadow-xl shadow-blue-900/5 border border-white" id="city-search-container">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="absolute left-4 text-blue-500">
          <MapPin size={20} className="animate-bounce" style={{ animationDuration: '3s' }} />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city... (e.g., Mumbai, Delhi, Bangalore)"
          disabled={isLoading}
          className="w-full pl-12 pr-28 py-4 rounded-2xl bg-slate-50/50 border border-slate-200/80 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100/60 transition-all text-slate-800 placeholder-slate-400 text-base md:text-lg font-medium outline-none disabled:bg-slate-50 disabled:text-slate-400"
          id="city-search-input"
        />

        <div className="absolute right-2 flex items-center gap-1">
          {query && !isLoading && (
            <button
              type="button"
              onClick={handleClear}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors cursor-pointer"
              title="Clear search"
              id="search-clear-btn"
            >
              <X size={18} />
            </button>
          )}

          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-semibold px-4 md:px-5 py-2.5 rounded-xl shadow-md shadow-blue-200 hover:shadow-lg hover:shadow-blue-300 hover:scale-[1.02] active:scale-95 transition-all text-sm md:text-base disabled:from-slate-200 disabled:to-slate-300 disabled:text-slate-400 disabled:shadow-none cursor-pointer disabled:cursor-not-allowed"
            id="city-search-submit-btn"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Search size={18} />
            )}
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </form>

      {/* Quick Search Chips */}
      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100/80 mt-4" id="quick-cities-container">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Popular in India:</span>
        {quickCities.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => {
              setQuery(city);
              onSearch(city);
            }}
            disabled={isLoading}
            className="text-xs md:text-sm font-semibold text-slate-600 bg-slate-50 hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500 hover:text-white hover:shadow-md hover:shadow-blue-100 border border-slate-200/60 hover:border-transparent px-3 py-1.5 rounded-full transition-all cursor-pointer disabled:opacity-60 disabled:pointer-events-none transform hover:-translate-y-0.5 active:translate-y-0"
            id={`quick-city-${city.toLowerCase().replace(' ', '-')}`}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}
