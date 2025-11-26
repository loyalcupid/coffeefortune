import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, Star, RefreshCcw, ExternalLink, Thermometer, Coffee } from 'lucide-react';
import { useApp } from '../state';
import { COFFEE_LIST, FORTUNE_MAPPING } from '../constants';
import { CardId, FortuneResult } from '../types';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';

export const Result: React.FC = () => {
  const { mood, selectedCard, reset } = useApp();
  const navigate = useNavigate();
  const [result, setResult] = useState<FortuneResult | null>(null);

  useEffect(() => {
    if (!mood || !selectedCard) {
      navigate('/');
      return;
    }

    const key = `${mood}_${selectedCard}`;
    const fortune = FORTUNE_MAPPING[key];
    
    // Fallback if mapping missing (safety)
    if (!fortune) {
        console.error("Missing fortune mapping for", key);
        navigate('/');
        return;
    }
    
    setResult(fortune);
  }, [mood, selectedCard, navigate]);

  if (!result || !mood || !selectedCard) return null;

  const coffee = COFFEE_LIST.find(c => c.id === result.coffeeRecommendation.coffeeId);
  const { brewStyle, temperature } = result.coffeeRecommendation;

  const handleStoreClick = () => {
    if (!coffee) return;
    // Construct URL with tracking params
    const params = new URLSearchParams({
        from: 'coffee-fortune',
        coffeeId: coffee.id,
        mood: mood,
        card: selectedCard
    });
    const url = `${coffee.storeUrl}?${params.toString()}`;
    window.open(url, '_blank');
  };

  const handleRetry = () => {
    reset();
    navigate('/');
  };

  const getCardIcon = () => {
    switch (selectedCard) {
        case CardId.SUN: return <Sun size={64} className="text-amber-500" />;
        case CardId.MOON: return <Moon size={64} className="text-indigo-400" />;
        case CardId.STAR: return <Star size={64} className="text-yellow-400" />;
        default: return null;
    }
  };

  return (
    <Layout className="overflow-y-auto">
      {/* Header / Card Reveal */}
      <div className="bg-stone-100 p-8 flex flex-col items-center justify-center rounded-t-3xl border-b border-stone-200">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg mb-4">
            {getCardIcon()}
        </div>
        <div className="text-xs font-bold tracking-wider text-stone-400 uppercase mb-2">Today's Fortune</div>
        <h2 className="text-xl font-bold text-stone-800 text-center break-keep leading-snug">
          {result.title}
        </h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Fortune Text */}
        <div className="text-stone-600 leading-relaxed text-sm text-center px-2">
          {result.message}
        </div>

        <hr className="border-stone-100" />

        {/* Recommendation Card */}
        <div className="bg-white border border-amber-100 rounded-2xl p-5 shadow-sm">
            <div className="text-xs font-bold text-amber-600 mb-3 flex items-center gap-1">
                <Coffee size={14} />
                추천 커피
            </div>
            
            <div className="flex gap-4 items-start">
                 {/* Placeholder Image Logic */}
                <div className="w-20 h-20 bg-stone-100 rounded-lg flex-shrink-0 overflow-hidden">
                    <img 
                        src={`https://picsum.photos/seed/${coffee?.id}/200/200`} 
                        alt={coffee?.name}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div>
                    <h3 className="font-bold text-stone-800 text-sm mb-1">{coffee?.name}</h3>
                    <p className="text-xs text-stone-500 mb-2 line-clamp-2">{coffee?.description}</p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 bg-stone-100 text-stone-600 text-[10px] rounded-md font-medium">
                            {brewStyle === 'POUR_OVER' ? '핸드드립' : brewStyle}
                        </span>
                        <span className="px-2 py-1 bg-stone-100 text-stone-600 text-[10px] rounded-md font-medium flex items-center gap-1">
                             <Thermometer size={10} />
                            {temperature === 'ICED' ? 'ICE' : temperature === 'HOT' ? 'HOT' : 'HOT/ICE'}
                        </span>
                    </div>
                </div>
            </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3 pt-2">
            <Button 
                onClick={handleStoreClick} 
                fullWidth 
                className="flex items-center justify-center gap-2"
            >
                <span>이 커피를 스토어에서 보기</span>
                <ExternalLink size={16} />
            </Button>
            
            <Button 
                onClick={handleRetry} 
                variant="outline" 
                fullWidth
                className="flex items-center justify-center gap-2 border-stone-200 text-stone-500 hover:bg-stone-50"
            >
                <RefreshCcw size={16} />
                <span>다시 뽑기</span>
            </Button>
        </div>
      </div>
    </Layout>
  );
};
