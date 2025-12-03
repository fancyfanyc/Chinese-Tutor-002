import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import { RefreshCw, Play, Edit3, Type } from 'lucide-react';

interface HanziBoardProps {
  character: string;
}

const HanziBoard: React.FC<HanziBoardProps> = ({ character }) => {
  const writerRef = useRef<HanziWriter | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'view' | 'quiz'>('view');
  const [status, setStatus] = useState<string>('');

  useEffect(() => {
    if (containerRef.current) {
      // Initialize Hanzi Writer
      writerRef.current = HanziWriter.create(containerRef.current, character, {
        width: 300,
        height: 300,
        padding: 20,
        showOutline: true,
        strokeAnimationSpeed: 1, // 1x speed
        delayBetweenStrokes: 200, // ms
        strokeColor: '#2d2d2d',
        radicalColor: '#e60012', // Highlight radical in red
        drawingWidth: 20, // Thicker strokes for brush feel
        outlineColor: '#d1d5db',
        showCharacter: true,
        showHintAfterMisses: 3,
        highlightOnVariation: true,
      });

      // Initial animation
      writerRef.current.animateCharacter();
    }

    return () => {
      // Cleanup isn't strictly exposed by the library instance, 
      // but we empty the container on unmount/change
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [character]);

  const handleAnimate = () => {
    if (!writerRef.current) return;
    setMode('view');
    setStatus('Animating...');
    writerRef.current.showCharacter();
    writerRef.current.animateCharacter({
      onComplete: () => setStatus('Animation Complete'),
    });
  };

  const handleLoop = () => {
    if (!writerRef.current) return;
    setMode('view');
    setStatus('Looping...');
    writerRef.current.showCharacter();
    writerRef.current.loopCharacterAnimation();
  };

  const handleQuiz = () => {
    if (!writerRef.current) return;
    setMode('quiz');
    setStatus('Quiz Mode: Write the character!');
    // Hide the guide character for the quiz
    writerRef.current.hideCharacter(); 
    writerRef.current.quiz({
      onComplete: (summary) => {
        setStatus(`Great job! Total mistakes: ${summary.totalMistakes}`);
        // Show character again after success
        setTimeout(() => {
           writerRef.current?.showCharacter();
           writerRef.current?.animateCharacter();
        }, 1000);
      },
    });
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Rice Grid (Mi Zi Ge) Container */}
      <div className="relative p-1 border-4 border-gray-800 rounded shadow-2xl bg-paper">
        <div 
          ref={containerRef} 
          className="mizige-bg w-[300px] h-[300px] cursor-crosshair"
          title={mode === 'quiz' ? 'Draw here!' : 'Watch stroke order'}
        />
        <div className="absolute top-2 right-2 text-xs text-gray-400 font-mono">
           {mode === 'quiz' ? 'PRACTICE' : 'OBSERVE'}
        </div>
      </div>

      <div className="text-center h-6 text-cinnabar font-semibold min-h-[1.5rem]">
        {status}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={handleAnimate}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition active:scale-95 shadow-md"
        >
          <Play size={18} />
          Animate
        </button>
        <button
          onClick={handleLoop}
          className="flex items-center gap-2 px-4 py-2 bg-white text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition active:scale-95 shadow-sm"
        >
          <RefreshCw size={18} />
          Loop
        </button>
        <button
          onClick={handleQuiz}
          className="flex items-center gap-2 px-4 py-2 bg-cinnabar text-white rounded-lg hover:bg-red-700 transition active:scale-95 shadow-md font-bold"
        >
          <Edit3 size={18} />
          Practice
        </button>
      </div>
    </div>
  );
};

export default HanziBoard;
