import { useState, useEffect } from 'react';
import ChatSidebar from '../components/chat/ChatSidebar';
import ChatMain from '../components/chat/ChatMain';
import api from '../utils/api';

export default function Chat({ user }) {
  const [currentThreadId, setCurrentThreadId] = useState(null);
  const [threads, setThreads] = useState([]);

  useEffect(() => {
    loadThreads();
  }, []);

  const loadThreads = async () => {
    try {
      const data = await api.getChatThreads();
      const threadList = data.threads || [];
      setThreads(threadList);

      // Auto-select most recent thread if available
      if (threadList.length > 0 && !currentThreadId) {
        setCurrentThreadId(threadList[0]._id);
      }
    } catch (error) {
      console.error('Failed to load threads:', error);
    }
  };

  const handleNewChat = async () => {
    try {
      const data = await api.createChatThread('New Chat');
      const newThread = data.thread;

      setThreads([newThread, ...threads]);
      setCurrentThreadId(newThread._id);
    } catch (error) {
      console.error('Failed to create thread:', error);
      alert('Failed to create new chat');
    }
  };

  const handleThreadSelect = (threadId) => {
    setCurrentThreadId(threadId);
  };

  const handleThreadUpdate = (threadId) => {
    // Reload threads to update titles and last messages
    loadThreads();

    // Set current thread if creating new one
    if (threadId && threadId !== currentThreadId) {
      setCurrentThreadId(threadId);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex">
      <ChatSidebar
        currentThreadId={currentThreadId}
        onThreadSelect={handleThreadSelect}
        onNewChat={handleNewChat}
      />
      <ChatMain
        threadId={currentThreadId}
        onThreadUpdate={handleThreadUpdate}
      />
    </div>
  );
}
