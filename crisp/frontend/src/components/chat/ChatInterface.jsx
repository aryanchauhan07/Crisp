import { useState, useEffect, useRef } from 'react';
import api from '../../utils/api';
import MessageBubble from './MessageBubble';
import ModeToggle from './ModeToggle';

export default function ChatInterface({ user }) {
  const [mode, setMode] = useState('meal');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchHistory();
  }, [mode]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchHistory = async () => {
    try {
      const data = await api.get(`/api/chat/history?mode=${mode}&limit=20`);
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userInput = input;
    setInput('');
    setLoading(true);

    try {
      const data = await api.post('/api/chat', { 
        message: userInput, 
        mode 
      });
      
      setMessages([...messages, data.userMessage, data.assistantMessage]);

      // ✨ If calories were logged, notify dashboard to refresh
      if (data.metadata?.logged && mode === 'calories') {
        window.dispatchEvent(new CustomEvent('caloriesUpdated'));
        
        // Show success notification
        console.log('✅ Calories added to dashboard!');
      }
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col glass-card p-6">
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <p className="mb-4">Start a conversation...</p>
              {mode === 'calories' && (
                <div className="text-sm text-gray-500 space-y-2">
                  <p>💡 Just tell me what you ate!</p>
                  <p className="text-neon-green">Try: "I ate a banana and 2 eggs"</p>
                  <p className="text-xs mt-4">Calories are automatically added to your dashboard</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <MessageBubble key={index} message={msg} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="space-y-4">
        <ModeToggle mode={mode} setMode={setMode} />
        <div className="flex space-x-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={
              mode === 'meal' 
                ? 'Ask for a recipe...' 
                : 'What did you eat? (e.g., "I ate chicken and rice")'
            }
            className="flex-1 p-3 bg-dark-bg border border-white/10 rounded-lg focus:border-neon-green focus:outline-none transition"
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-neon-green text-dark-bg font-bold rounded-lg hover:bg-green-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '...' : 'Send'}
          </button>
        </div>
        {mode === 'calories' && (
          <p className="text-xs text-gray-500 text-center">
            ✨ Calories automatically added to your dashboard
          </p>
        )}
      </div>
    </div>
  );
}