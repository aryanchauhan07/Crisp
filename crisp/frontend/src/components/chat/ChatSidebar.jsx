import { useState, useEffect } from 'react';
import api from '../../utils/api';

export default function ChatSidebar({ currentThreadId, onThreadSelect, onNewChat }) {
  const [threads, setThreads] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchThreads();
  }, []);

  const fetchThreads = async () => {
    try {
      const data = await api.getChatThreads();
      setThreads(data.threads || []);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch threads:', error);
      setLoading(false);
    }
  };

  const handleDeleteThread = async (threadId, e) => {
    e.stopPropagation();

    if (!confirm('Delete this conversation?')) return;

    try {
      await api.deleteThread(threadId);
      setThreads(threads.filter(t => t._id !== threadId));

      if (currentThreadId === threadId) {
        if (threads.length > 1) {
          const nextThread = threads.find(t => t._id !== threadId);
          onThreadSelect(nextThread._id);
        } else {
          onNewChat();
        }
      }
    } catch (error) {
      console.error('Failed to delete thread:', error);
      alert('Failed to delete conversation');
    }
  };

  const filteredThreads = searchQuery.trim()
    ? threads.filter(thread =>
        thread.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        thread.lastMessage?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : threads;

  return (
    <div className="w-72 h-full flex flex-col border-r" style={{ borderColor: 'var(--glass-border)', background: 'var(--bg-secondary)' }}>
      {/* Premium Header */}
      <div className="p-5 border-b" style={{ borderColor: 'var(--glass-border)' }}>
        <button
          onClick={onNewChat}
          className="w-full btn-primary flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Chat
        </button>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="input-field w-full pl-10 text-sm"
          />
          <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-tertiary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Thread List */}
      <div className="flex-1 overflow-y-auto px-3">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
          </div>
        ) : filteredThreads.length === 0 ? (
          <div className="text-center py-12 text-sm" style={{ color: 'var(--text-tertiary)' }}>
            {searchQuery ? 'No conversations found' : 'No conversations yet'}
          </div>
        ) : (
          <div className="space-y-1.5">
            {filteredThreads.map((thread) => (
              <div
                key={thread._id}
                onClick={() => onThreadSelect(thread._id)}
                className={`group relative p-3.5 rounded-xl cursor-pointer transition-all ${
                  currentThreadId === thread._id
                    ? 'bg-accent/10 border border-accent/30'
                    : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate mb-1" style={{ color: 'var(--text-primary)' }}>
                      {thread.title || 'New Chat'}
                    </h3>
                    <p className="text-xs truncate" style={{ color: 'var(--text-tertiary)' }}>
                      {thread.lastMessage || 'No messages yet'}
                    </p>
                    <p className="text-xs mt-1.5" style={{ color: 'var(--text-tertiary)' }}>
                      {thread.messageCount || 0} {thread.messageCount === 1 ? 'message' : 'messages'}
                    </p>
                  </div>
                  <button
                    onClick={(e) => handleDeleteThread(thread._id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 rounded-lg transition-all"
                  >
                    <svg className="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
