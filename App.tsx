import React, { useState, useEffect } from 'react';
import HanziBoard from './components/HanziBoard';
import InfoCard from './components/InfoCard';
import { fetchCharacterData } from './services/geminiService';
import { CharacterData } from './types';
import { Search, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [inputChar, setInputChar] = useState<string>('');
  const [currentChar, setCurrentChar] = useState<string>('永'); // Default character "Yong" (classic stroke example)
  const [characterData, setCharacterData] = useState<CharacterData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load data for the initial character on mount
  useEffect(() => {
    loadCharacterData(currentChar);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadCharacterData = async (char: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCharacterData(char);
      setCharacterData(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load character data.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputChar) return;

    // Validate: Is it a chinese character?
    if (!/[\u4e00-\u9fa5]/.test(inputChar)) {
      setError('Please enter a valid Chinese character.');
      return;
    }

    const char = inputChar[0]; // Take only first character
    setCurrentChar(char);
    setInputChar(''); // Clear input
    loadCharacterData(char);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans selection:bg-red-100 selection:text-red-900">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cinnabar rounded flex items-center justify-center text-white font-serif font-bold text-xl">
              字
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">Hanzi Master Class</h1>
          </div>
          
          <form onSubmit={handleSearch} className="flex items-center relative">
            <input
              type="text"
              value={inputChar}
              onChange={(e) => setInputChar(e.target.value)}
              placeholder="Type a character (e.g. 爱)..."
              className="w-48 sm:w-64 pl-4 pr-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cinnabar focus:border-transparent transition-all bg-gray-50 focus:bg-white"
              maxLength={1}
            />
            <button 
              type="submit" 
              className="absolute right-2 p-1.5 text-gray-400 hover:text-cinnabar transition-colors"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin" size={18}/> : <Search size={18} />}
            </button>
          </form>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center justify-between">
             <span>{error}</span>
             <button onClick={() => setError(null)} className="text-sm underline hover:text-red-800">Dismiss</button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Hanzi Writer */}
          <div className="lg:col-span-5 flex flex-col items-center">
             <div className="sticky top-24 w-full flex flex-col items-center">
                <div className="mb-4 text-center">
                   <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Stroke Order & Practice</h2>
                </div>
                <HanziBoard character={currentChar} />
                
                <div className="mt-8 text-center max-w-sm">
                   <p className="text-sm text-gray-500 italic">
                     Tip: Switch to "Practice" mode to test your writing skills. The system will grade your stroke accuracy.
                   </p>
                </div>
             </div>
          </div>

          {/* Right Column: Information */}
          <div className="lg:col-span-7 h-full">
            <InfoCard data={characterData} loading={loading} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
