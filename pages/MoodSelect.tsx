import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Frown, Meh, Smile, Zap, Coffee, Heart } from 'lucide-react';
import { useApp } from '../state';
import { Mood } from '../types';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';

const MOOD_OPTIONS = [
  { id: Mood.TIRED, label: '피곤해요', icon: Frown, color: 'text-blue-500' },
  { id: Mood.LONELY, label: '무기력해요', icon: Meh, color: 'text-stone-500' },
  { id: Mood.STRESSED, label: '스트레스 폭발', icon: Zap, color: 'text-red-500' },
  { id: Mood.EXCITED, label: '설레요', icon: Smile, color: 'text-amber-500' },
  { id: Mood.CALM, label: '차분해지고 싶어요', icon: Coffee, color: 'text-green-600' },
  { id: Mood.HAPPY, label: '행복해요', icon: Heart, color: 'text-pink-500' },
];

export const MoodSelect: React.FC = () => {
  const { mood, setMood } = useApp();
  const navigate = useNavigate();

  const handleNext = () => {
    if (mood) {
      navigate('/draw');
    }
  };

  return (
    <Layout className="p-6">
      <header className="mb-8 text-center mt-8">
        <h1 className="text-2xl font-bold text-stone-800 mb-2">오늘의 커피 운세 뽑기</h1>
        <p className="text-stone-500 text-sm">
          지금 컨디션에 딱 맞는<br />허니앤로이 커피를 골라드릴게요.
        </p>
      </header>

      <div className="flex-1 grid grid-cols-2 gap-3 content-center mb-8">
        {MOOD_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = mood === option.id;
          
          return (
            <button
              key={option.id}
              onClick={() => setMood(option.id)}
              className={`
                p-4 rounded-2xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-3 aspect-[4/3]
                ${isSelected 
                  ? 'border-amber-600 bg-amber-50 shadow-md transform scale-105' 
                  : 'border-stone-100 bg-white hover:border-stone-200 hover:bg-stone-50'}
              `}
            >
              <Icon 
                size={32} 
                className={isSelected ? option.color : 'text-stone-400'} 
                strokeWidth={2}
              />
              <span className={`font-medium text-sm ${isSelected ? 'text-stone-800' : 'text-stone-500'}`}>
                {option.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto pb-4">
        <Button 
          fullWidth 
          onClick={handleNext} 
          disabled={!mood}
        >
          다음 단계로
        </Button>
      </div>
    </Layout>
  );
};