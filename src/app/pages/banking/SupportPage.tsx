import { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function SupportPage() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'support', text: 'Hello! How can we help you today?', time: '10:00 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: newMessage,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        sender: 'support',
        text: 'Thank you for your message. A support representative will be with you shortly.',
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    toast.success('Message sent!');
  };

  return (
    <div data-testid="support-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="support-title">
          Support & Messages
        </h1>
        <p className="text-gray-600">Chat with our support team</p>
      </div>

      <div className="bg-white rounded-lg shadow-md h-[600px] flex flex-col">
        <div className="p-4 border-b bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center">
              <MessageSquare className="text-white" size={20} />
            </div>
            <div>
              <p className="font-medium">DemoBank Support</p>
              <p className="text-sm text-green-600">● Online</p>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto space-y-4" data-testid="chat-messages">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              data-testid={`message-${msg.id}`}
            >
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.sender === 'user'
                  ? 'bg-blue-700 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}>
                <p>{msg.text}</p>
                <p className={`text-xs mt-1 ${
                  msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-4 border-t" data-testid="chat-form">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded"
              data-testid="message-input"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-700 text-white rounded hover:bg-blue-600 flex items-center gap-2"
              data-testid="send-message-btn"
            >
              <Send size={20} />
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
