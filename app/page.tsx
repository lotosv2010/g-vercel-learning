'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';
import { DefaultChatTransport } from 'ai';

const transport = new DefaultChatTransport({
  api: '/api/chat',
});

export default function Home() {
  const { messages, sendMessage, status } = useChat({
    transport,
  });
  const [input, setInput] = useState<string>('');

  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Next.js + Ollama 本地 AI 聊天</h1>

      <div style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '1rem',
        minHeight: '400px',
        maxHeight: '500px',
        overflowY: 'auto',
        marginBottom: '1rem'
      }}>
        {messages.length === 0 && (
          <p style={{ color: '#999' }}>开始与本地 Ollama 模型聊天...</p>
        )}
        {messages.map((message: any) => (
          <div
            key={message.id}
            style={{
              marginBottom: '1rem',
              padding: '0.75rem',
              borderRadius: '6px',
              backgroundColor: message.role === 'user' ? '#f0f0f0' : '#e3f2fd'
            }}
          >
            <strong>{message.role === 'user' ? '你' : 'AI'}:</strong>
            <p style={{ margin: '0.5rem 0 0 0', whiteSpace: 'pre-wrap' }}>
              {typeof message.content === 'string'
                ? message.content
                : message.parts?.map((p: any) => p.text).join('')}
            </p>
          </div>
        ))}
        {status === 'streaming' && <p style={{ color: '#999' }}>Thinking...</p>}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) {
            console.log('Sending message:', input.trim());
            sendMessage({ text: input.trim() });
            setInput('');
          }
        }}
        style={{ display: 'flex', gap: '0.5rem' }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={status === 'streaming'}
          style={{
            flex: 1,
            padding: '0.75rem',
            fontSize: '1rem',
            borderRadius: '6px',
            border: '1px solid #ccc'
          }}
        />
        <button
          type="submit"
          disabled={status === 'streaming'}
          style={{
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: status === 'streaming' ? '#ccc' : '#0070f3',
            color: 'white',
            cursor: status === 'streaming' ? 'not-allowed' : 'pointer'
          }}
        >
          Send
        </button>
      </form>
    </main>
  );
}
