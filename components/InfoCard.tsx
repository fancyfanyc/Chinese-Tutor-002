import React from 'react';
import { CharacterData } from '../types';
import { BookOpen, PenTool, Layout, History, Quote } from 'lucide-react';

interface InfoCardProps {
  data: CharacterData | null;
  loading: boolean;
}

const InfoCard: React.FC<InfoCardProps> = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center p-12 text-gray-400 animate-pulse">
        <div className="text-center">
          <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>Consulting the dictionary...</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden h-full">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex items-baseline gap-4">
        <h2 className="text-4xl font-serif text-gray-900">{data.character}</h2>
        <div className="flex flex-col">
            <span className="text-xl text-cinnabar font-bold">{data.pinyin}</span>
        </div>
      </div>

      <div className="p-6 space-y-6 overflow-y-auto max-h-[600px]">
        {/* Definition */}
        <div>
           <h3 className="text-sm uppercase tracking-wider text-gray-400 font-bold mb-1 flex items-center gap-2">
             <BookOpen size={14} /> Definition
           </h3>
           <p className="text-lg text-gray-800 leading-relaxed font-serif">
             {data.definition}
           </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
            <h4 className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                <Layout size={12} /> Radical
            </h4>
            <p className="text-gray-800 font-medium">{data.radical}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
            <h4 className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                <PenTool size={12} /> Strokes
            </h4>
            <p className="text-gray-800 font-medium">{data.strokeCount}</p>
          </div>
        </div>

        {/* Etymology */}
        <div>
           <h3 className="text-sm uppercase tracking-wider text-gray-400 font-bold mb-2 flex items-center gap-2">
             <History size={14} /> Origin & Etymology
           </h3>
           <p className="text-sm text-gray-600 bg-amber-50 p-4 rounded-lg border border-amber-100 leading-relaxed">
             {data.etymology}
           </p>
        </div>

        {/* Examples */}
        <div>
          <h3 className="text-sm uppercase tracking-wider text-gray-400 font-bold mb-3 flex items-center gap-2">
             <Quote size={14} /> Example Sentences
          </h3>
          <div className="space-y-3">
            {data.examples.map((ex, idx) => (
              <div key={idx} className="border-l-2 border-cinnabar pl-3 py-1">
                <p className="text-lg text-gray-800 font-serif">{ex.sentence}</p>
                <p className="text-sm text-gray-500">{ex.pinyin}</p>
                <p className="text-sm text-gray-600 italic">{ex.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
