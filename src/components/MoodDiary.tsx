import { useState } from 'react';
import { ChevronLeft, Plus, Calendar as CalendarIcon, List, Smile, Frown, Meh, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface MoodDiaryProps {
  onBack: () => void;
}

export default function MoodDiary({ onBack }: MoodDiaryProps) {
  const [view, setView] = useState<'list' | 'calendar'>('list');

  const mockEntries = [
    { id: 1, date: '2023-10-27', time: '14:30', mood: 'happy', text: '今天天气真好，和朋友去喝了咖啡，心情很放松。', icon: Smile, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { id: 2, date: '2023-10-26', time: '09:15', mood: 'neutral', text: '平淡的一天，按部就班地工作。', icon: Meh, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { id: 3, date: '2023-10-25', time: '21:40', mood: 'sad', text: '遇到了一些挫折，感觉有点沮丧，希望能快点调整过来。', icon: Frown, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { id: 4, date: '2023-10-24', time: '18:20', mood: 'loved', text: '收到了意外的礼物，非常开心！', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-500/10' },
  ];

  return (
    <div className="h-full w-full bg-[#0a0a0a] flex flex-col overflow-hidden relative">
      {/* Header */}
      <div className="p-4 pt-12 flex items-center justify-between border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-xl shrink-0 z-20">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-white transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-white font-bold text-lg tracking-wide">情绪日记</h2>
        <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
          <button 
            onClick={() => setView('list')}
            className={`p-1.5 rounded-full transition-colors ${view === 'list' ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-gray-200'}`}
          >
            <List className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setView('calendar')}
            className={`p-1.5 rounded-full transition-colors ${view === 'calendar' ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-gray-200'}`}
          >
            <CalendarIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 relative z-10">
        {view === 'list' ? (
          <div className="space-y-4 pb-24">
            {mockEntries.map((entry) => {
              const Icon = entry.icon;
              return (
                <motion.div 
                  key={entry.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-zinc-900/60 border border-white/5 rounded-3xl p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${entry.bg} ${entry.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-white font-bold text-sm">{entry.date}</div>
                        <div className="text-xs text-gray-500">{entry.time}</div>
                      </div>
                    </div>
                    <button className="text-gray-500 hover:text-gray-300">
                      <MoreHorizontalIcon />
                    </button>
                  </div>
                  <p className="text-gray-300 text-[15px] leading-relaxed">
                    {entry.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <CalendarIcon className="w-16 h-16 mb-4 opacity-20" />
            <p>日历视图开发中...</p>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button className="absolute bottom-8 right-6 w-14 h-14 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:shadow-[0_0_30px_rgba(236,72,153,0.6)] transition-all active:scale-95 z-20">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}

function MoreHorizontalIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="1"/>
      <circle cx="19" cy="12" r="1"/>
      <circle cx="5" cy="12" r="1"/>
    </svg>
  );
}
