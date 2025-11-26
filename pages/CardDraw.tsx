import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Star, HelpCircle } from 'lucide-react';
import { useApp } from '../state';
import { CardId } from '../types';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';

// Shuffle helper
const shuffle = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export const CardDraw: React.FC = () => {
  const { mood, setSelectedCard } = useApp();
  const navigate = useNavigate();
  
  // Local state for the shuffled cards in view
  const [cards, setCards] = useState<CardId[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    // Redirect if no mood selected
    if (!mood) {
      navigate('/');
      return;
    }
    // Initialize shuffled cards
    setCards(shuffle([CardId.SUN, CardId.MOON, CardId.STAR]));
  }, [mood, navigate]);

  const handleCardClick = (index: number) => {
    if (isRevealed) return; // Prevent clicking after reveal
    setSelectedIndex(index);
    setIsRevealed(true);
    
    // Store selected card in global state
    setSelectedCard(cards[index]);
  };

  const handleSeeResult = () => {
    navigate('/result');
  };

  const getCardIcon = (id: CardId) => {
    switch (id) {
      case CardId.SUN: return <Sun size={48} className="text-amber-500" />;
      case CardId.MOON: return <Moon size={48} className="text-indigo-400" />;
      case CardId.STAR: return <Star size={48} className="text-yellow-400" />;
    }
  };

  return (
    <Layout className="p-6 bg-stone-800">
      <header className="mb-12 text-center mt-8">
        <h1 className="text-2xl font-bold text-white mb-2">오늘의 커피 운세 카드</h1>
        <p className="text-stone-400 text-sm">
          직감적으로 끌리는 카드를<br />한 장만 선택해주세요.
        </p>
      </header>

      <div className="flex-1 flex justify-center items-center gap-4 h-64 perspective-1000">
        {cards.map((cardId, index) => {
          const isSelected = selectedIndex === index;
          const isOther = selectedIndex !== null && !isSelected;

          return (
            <motion.div
              key={index}
              className="relative w-28 h-44 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: isOther ? 0.3 : 1, 
                y: isSelected ? -20 : 0,
                scale: isSelected ? 1.1 : 1
              }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleCardClick(index)}
              whileHover={!isRevealed ? { y: -10 } : {}}
            >
              <div 
                className="w-full h-full relative transition-all duration-700 transform-style-3d"
                style={{ 
                    transformStyle: 'preserve-3d',
                    transform: isSelected && isRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)'
                }}
              >
                {/* Back of Card (Face Down) */}
                <div 
                  className="absolute w-full h-full bg-gradient-to-br from-amber-700 to-amber-900 rounded-xl border-2 border-amber-600 shadow-xl flex items-center justify-center backface-hidden"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                    <div className="text-amber-500/30">
                        <HelpCircle size={32} />
                    </div>
                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                </div>

                {/* Front of Card (Face Up) */}
                <div 
                  className="absolute w-full h-full bg-white rounded-xl shadow-xl border-2 border-stone-200 flex flex-col items-center justify-center transform-style-3d backface-hidden"
                  style={{ 
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)' 
                    }}
                >
                  {getCardIcon(cardId)}
                  <span className="mt-4 font-bold text-stone-600 text-sm">{cardId}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-auto pb-4 h-20">
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button fullWidth onClick={handleSeeResult} variant="secondary">
                결과 보기
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
};
