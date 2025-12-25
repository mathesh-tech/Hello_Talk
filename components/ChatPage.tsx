
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, Menu, X, Sparkles, Clock, ChevronRight } from 'lucide-react';
import { AppState, UserProfile } from '../App';
import Sidebar from './Sidebar';

interface ChatPageProps {
  user: UserProfile;
  onNavigate: (page: AppState) => void;
}

const ChatPage: React.FC<ChatPageProps> = ({ user, onNavigate }) => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I am your English Learning Assistant. How can I help you practice today?' }
  ]);
  const [input, setInput] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const pastChats = [
    { id: 1, title: 'Introduction & Greetings', date: '2 hours ago', preview: 'Hello! How are you doing today?' },
    { id: 2, title: 'Travel Vocabulary', date: 'Yesterday', preview: 'I would like to book a flight to...' },
    { id: 3, title: 'Job Interview Practice', date: '3 days ago', preview: 'Tell me about your strengths.' },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isHistoryOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: "That's a great sentence! Let's try to make it even more natural. You could say..." }]);
    }, 1000);
  };

  const loadPastChat = (id: number) => {
    // Simulate loading
    setMessages([
      { role: 'bot', text: `Loading history from: ${pastChats.find(c => c.id === id)?.title}` },
      { role: 'user', text: 'Can we review what we talked about?' },
      { role: 'bot', text: 'Certainly! We were discussing common English idioms.' }
    ]);
    setIsHistoryOpen(false);
  };

  return (
    <div className="flex w-full h-full relative">
      <button 
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden absolute top-6 left-6 z-50 p-2 bg-slate-900/80 border border-white/10 rounded-lg"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <AnimatePresence>
        {sidebarOpen && (
          <Sidebar 
            user={user} 
            activePage="chat" 
            onNavigate={onNavigate} 
            showSettings={showSettings}
            setShowSettings={setShowSettings}
            onToggleHistory={setIsHistoryOpen}
            isHistoryOpen={isHistoryOpen}
          />
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col h-full bg-transparent relative overflow-hidden">
        <header className="h-20 border-b border-white/10 flex items-center px-12 justify-between bg-slate-950/20 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <Sparkles className="text-cyan-400 w-5 h-5" />
            <h2 className="font-futuristic text-xs tracking-[0.3em] text-white uppercase font-bold">
              {isHistoryOpen ? 'Conversation History' : 'English Practice Session'}
            </h2>
          </div>
          <div className="hidden md:flex space-x-6 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
            <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-green-500 mr-2 shadow-[0_0_5px_green]"></div>Live Learning</span>
            <span>Region: Global</span>
          </div>
        </header>

        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {isHistoryOpen ? (
              <motion.div 
                key="history"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="absolute inset-0 p-8 space-y-4 overflow-y-auto custom-scrollbar"
              >
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] mb-6">Recent Sessions</h3>
                {pastChats.map((chat) => (
                  <button 
                    key={chat.id}
                    onClick={() => loadPastChat(chat.id)}
                    className="w-full bg-slate-900/40 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/30 p-6 rounded-2xl flex items-center justify-between transition-all group"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-white/5 rounded-xl text-cyan-400 group-hover:scale-110 transition-transform">
                        <Clock size={20} />
                      </div>
                      <div className="text-left">
                        <h4 className="text-white font-bold text-sm tracking-wide">{chat.title}</h4>
                        <p className="text-slate-500 text-xs mt-1 italic">"{chat.preview}"</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] text-slate-600 font-bold uppercase mb-2">{chat.date}</span>
                      <ChevronRight size={16} className="text-slate-700 group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </button>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="chat"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                ref={scrollRef} 
                className="absolute inset-0 overflow-y-auto p-8 space-y-6 scroll-smooth custom-scrollbar"
              >
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-cyan-600/20 border border-cyan-500/30 text-white shadow-[0_4px_15px_rgba(8,145,178,0.1)]' 
                        : 'bg-slate-900/60 backdrop-blur-md border border-white/10 text-slate-200 shadow-xl'
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!isHistoryOpen && (
          <div className="p-8 pb-12">
            <div className="max-w-4xl mx-auto relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur opacity-30 group-focus-within:opacity-100 transition duration-500"></div>
              <div className="relative flex items-center bg-slate-900/80 border border-white/10 rounded-2xl p-2 shadow-2xl backdrop-blur-xl">
                <input
                  type="text"
                  placeholder="Ask me anything in English..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-white placeholder:text-slate-600"
                />
                <div className="flex items-center space-x-2 px-2">
                  <button title="Voice Input" className="p-3 text-slate-400 hover:text-cyan-400 hover:bg-white/5 rounded-xl transition-all active:scale-90"><Mic size={20} /></button>
                  <button onClick={handleSend} title="Send Message" className="bg-cyan-600 hover:bg-cyan-500 text-white p-3 rounded-xl transition-all shadow-[0_0_15px_rgba(8,145,178,0.3)] active:scale-95"><Send size={20} /></button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ChatPage;
