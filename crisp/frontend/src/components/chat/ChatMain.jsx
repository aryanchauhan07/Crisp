import { useState, useEffect, useRef } from 'react';
import api from '../../utils/api';
import MessageBubble from './MessageBubble';

export default function ChatMain({ threadId, onThreadUpdate }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (threadId) {
      fetchMessages();
    } else {
      setMessages([]);
    }
  }, [threadId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchMessages = async () => {
    try {
      const data = await api.getThreadMessages(threadId);
      setMessages(data.messages || []);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    }
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be less than 5MB');
      return;
    }

    setImageFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !imageFile) || loading) return;

    const userInput = input;
    setInput('');
    setLoading(true);

    try {
      let data;

      if (imageFile) {
        // Send with image
        const formData = new FormData();
        formData.append('image', imageFile);
        if (userInput.trim()) {
          formData.append('message', userInput);
        }
        formData.append('mode', 'unified');
        if (threadId) {
          formData.append('threadId', threadId);
        }

        data = await api.sendChatWithImage(formData);
        clearImage();
      } else {
        // Send text only
        data = await api.sendChatMessage(userInput, 'unified', threadId);
      }

      setMessages([...messages, data.userMessage, data.assistantMessage]);

      // Notify parent to refresh thread list
      if (onThreadUpdate) {
        onThreadUpdate(data.threadId);
      }

      // If calories were logged, notify dashboard
      if (data.metadata?.logged) {
        window.dispatchEvent(new CustomEvent('caloriesUpdated'));
        console.log('✅ Food logged to dashboard!');
      }
    } catch (error) {
      console.error('Chat error:', error);
      alert('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full" style={{ background: 'var(--bg-secondary)' }}>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full" style={{ color: 'var(--text-tertiary)' }}>
            <div className="text-center max-w-xl">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-accent/10 flex items-center justify-center border border-accent/20">
                <svg className="w-10 h-10" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h3 className="text-3xl font-lausanne mb-3" style={{ fontWeight: 300, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                <span className="gradient-text">AI Nutrition Console</span>
              </h3>
              <p className="text-base mb-8" style={{ color: 'var(--text-secondary)' }}>
                Ask me anything about nutrition, recipes, or your fitness goals
              </p>
              <div className="glass-card p-6 text-left space-y-3">
                <p className="text-sm font-medium tracking-wider mb-4" style={{ color: 'var(--accent)', letterSpacing: '0.08em' }}>
                  SUGGESTIONS
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  • "Give me a high protein breakfast recipe"
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  • "I ate a banana and 2 eggs"
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  • Upload a food image for instant nutrition tracking
                </p>
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <MessageBubble key={index} message={msg} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="blur-panel p-6" style={{ borderTop: '1px solid var(--glass-border)' }}>
        {/* Image Preview */}
        {imagePreview && (
          <div className="mb-4 relative inline-block">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-40 h-40 object-cover rounded-xl border-2 border-accent/40"
            />
            <button
              onClick={clearImage}
              className="absolute -top-3 -right-3 w-8 h-8 bg-red-500/90 rounded-full flex items-center justify-center hover:bg-red-500 transition-all hover:scale-110"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="flex items-end gap-3">
          {/* Image Upload Button */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
            className="p-3.5 rounded-xl transition-all disabled:opacity-50 hover:scale-105"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--glass-border)'
            }}
            title="Upload image"
          >
            <svg className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>

          {/* Text Input */}
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Message your AI nutrition assistant..."
            rows={1}
            className="input-field flex-1 resize-none"
            disabled={loading}
            style={{ minHeight: '52px', maxHeight: '120px' }}
          />

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={loading || (!input.trim() && !imageFile)}
            className="btn-primary p-3.5 min-w-[52px] flex items-center justify-center"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'var(--bg-primary)' }}></div>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            )}
          </button>
        </div>

        <p className="text-xs mt-4 text-center" style={{ color: 'var(--text-tertiary)' }}>
          Food mentioned in chat is automatically logged to your dashboard
        </p>
      </div>
    </div>
  );
}
