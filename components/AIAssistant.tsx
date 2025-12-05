import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { ChatMessage, Movie } from '../types';

interface AIAssistantProps {
  movies: Movie[];
}

const AIAssistant: React.FC<AIAssistantProps> = ({ movies }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'model',
      text: 'Hi! I\'m Prime Bot. Looking for a movie recommendation?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // Add loading state
    const loadingMessage: ChatMessage = {
      id: 'loading',
      role: 'model',
      text: '',
      isLoading: true
    };
    setMessages(prev => [...prev, loadingMessage]);

    // Construct context from available movies
    const catalogContext = movies.map(m => `${m.title} (${m.year}, ${m.genre.join(', ')}): ${m.description}`).join('\n');
    
    const responseText = await getGeminiResponse(userMessage.text, catalogContext);

    // Remove loading and add response
    setMessages(prev => {
        const filtered = prev.filter(m => m.id !== 'loading');
        return [...filtered, {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: responseText
        }];
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-[#19232c] border border-gray-700 w-80 md:w-96 h-[500px] rounded-lg shadow-2xl flex flex-col mb-4 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="bg-[#0f171e] p-4 flex items-center justify-between border-b border-gray-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00a8e1] to-purple-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">Prime Bot</h3>
                <p className="text-xs text-[#00a8e1]">Powered by Gemini</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#19232c] scrollbar-thin scrollbar-thumb-gray-700">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#00a8e1] text-white rounded-tr-sm' 
                      : 'bg-[#2a3440] text-gray-100 rounded-tl-sm'
                  }`}
                >
                  {msg.isLoading ? (
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Thinking...</span>
                    </div>
                  ) : (
                    msg.text
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-[#0f171e] border-t border-gray-800 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask for a recommendation..."
              className="flex-1 bg-[#1b2530] text-white rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#00a8e1] border border-gray-700"
            />
            <button 
              onClick={handleSend}
              className="p-2 bg-[#00a8e1] text-white rounded-full hover:bg-[#0092c4] transition-colors disabled:opacity-50"
              disabled={!inputValue.trim()}
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`${isOpen ? 'bg-gray-600' : 'bg-gradient-to-r from-[#00a8e1] to-[#0073a8]'} text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-200 group`}
      >
         {isOpen ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
         {!isOpen && (
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-black text-xs font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Ask AI
            </span>
         )}
      </button>
    </div>
  );
};

export default AIAssistant;