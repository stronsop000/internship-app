'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SearchResult } from '@/types';

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }

      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      searchAll();
    } else {
      setResults([]);
    }
  }, [query]);

  const searchAll = async () => {
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      setResults(data);
      setSelectedIndex(0);
    } catch (error) {
      console.error('Error searching:', error);
    }
  };

  const handleSelect = (result: SearchResult) => {
    router.push(result.url);
    setIsOpen(false);
    setQuery('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-gray-200">
          <input
            type="text"
            placeholder="Search opportunities, companies, contacts..."
            className="w-full text-lg outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </div>

        {results.length > 0 && (
          <div className="max-h-96 overflow-y-auto">
            {results.map((result, index) => (
              <div
                key={result.id}
                className={`p-4 cursor-pointer border-b border-gray-100 ${
                  index === selectedIndex ? 'bg-blue-50' : 'hover:bg-gray-50'
                }`}
                onClick={() => handleSelect(result)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase text-gray-500 font-medium px-2 py-1 bg-gray-100 rounded">
                    {result.type}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{result.title}</p>
                    {result.subtitle && (
                      <p className="text-sm text-gray-600">{result.subtitle}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {query.length > 0 && results.length === 0 && (
          <div className="p-8 text-center text-gray-500">No results found</div>
        )}

        {query.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            Type to search across all data
          </div>
        )}
      </div>
    </div>
  );
}
