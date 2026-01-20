export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-[fadeIn_0.4s_ease]`}>
      <div className={`max-w-[70%] p-5 rounded-2xl transition-all ${
        isUser
          ? 'bg-accent shadow-lg'
          : 'glass-card'
      }`} style={isUser ? { color: '#000000' } : {}}>
        {/* Image Attachments */}
        {message.attachments && message.attachments.length > 0 && (
          <div className="mb-4 space-y-3">
            {message.attachments.map((attachment, idx) => (
              <img
                key={idx}
                src={`${API_URL}${attachment.url}`}
                alt={attachment.filename || 'Uploaded image'}
                className="max-w-full rounded-xl border-2"
                style={{
                  maxHeight: '300px',
                  objectFit: 'contain',
                  borderColor: isUser ? 'rgba(0, 0, 0, 0.1)' : 'var(--glass-border)'
                }}
              />
            ))}
          </div>
        )}

        <p className="whitespace-pre-wrap leading-relaxed" style={{
          color: isUser ? '#000000' : 'var(--text-primary)',
          fontWeight: isUser ? 500 : 300
        }}>
          {message.content}
        </p>

        {message.metadata?.macros && (
          <div className="mt-4 pt-4" style={{
            borderTop: isUser ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid var(--glass-border)'
          }}>
            <div className="grid grid-cols-4 gap-3">
              <div>
                <div className="text-lg font-medium" style={{ fontWeight: 500 }}>
                  {message.metadata.macros.calories}
                </div>
                <div className="text-xs opacity-70 uppercase tracking-wider">cal</div>
              </div>
              <div>
                <div className="text-lg font-medium" style={{ fontWeight: 500 }}>
                  {message.metadata.macros.protein}g
                </div>
                <div className="text-xs opacity-70 uppercase tracking-wider">protein</div>
              </div>
              <div>
                <div className="text-lg font-medium" style={{ fontWeight: 500 }}>
                  {message.metadata.macros.carbs}g
                </div>
                <div className="text-xs opacity-70 uppercase tracking-wider">carbs</div>
              </div>
              <div>
                <div className="text-lg font-medium" style={{ fontWeight: 500 }}>
                  {message.metadata.macros.fat}g
                </div>
                <div className="text-xs opacity-70 uppercase tracking-wider">fat</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
