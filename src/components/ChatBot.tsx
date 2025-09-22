import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatBotProps {
  isOpen: boolean;
  onToggle: () => void;
}

// Add supported languages
const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
  { code: 'bn', label: 'বাংলা', flag: '🇮🇳' },
  { code: 'ta', label: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', label: 'తెలుగు', flag: '🇮🇳' },
  { code: 'ur', label: 'اردو', flag: '🇮🇳' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
];

export const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'नमस्ते! Welcome to Jharkhand Tourism! I can help you in Hindi and English. How can I assist you today?',
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState('en');

  // Add quick replies for more languages
  const quickRepliesMap: Record<string, string[]> = {
    en: ['Best destinations', 'Plan my trip', 'Find local guides', 'Book accommodation'],
    hi: ['सबसे अच्छे पर्यटन स्थल', 'होटल बुकिंग', 'स्थानीय गाइड', 'यात्रा योजना'],
    bn: ['সেরা পর্যটন স্থান', 'ভ্রমণ পরিকল্পনা', 'স্থানীয় গাইড', 'হোটেল বুকিং'],
    ta: ['சிறந்த இடங்கள்', 'பயண திட்டம்', 'உள்ளூர் வழிகாட்டிகள்', 'வசதி முன்பதிவு'],
    te: ['ఉత్తమ ప్రదేశాలు', 'ప్రయాణ ప్రణాళిక', 'స్థానిక గైడ్లు', 'హోటల్ బుకింగ్'],
    ur: ['بہترین مقامات', 'سفر کی منصوبہ بندی', 'مقامی رہنما', 'ہوٹل بکنگ'],
    fr: ['Meilleures destinations', 'Planifier mon voyage', 'Trouver des guides locaux', 'Réserver un hôtel'],
    de: ['Beste Reiseziele', 'Reise planen', 'Lokale Guides finden', 'Unterkunft buchen'],
    es: ['Mejores destinos', 'Planear mi viaje', 'Buscar guías locales', 'Reservar alojamiento'],
  };
  const quickReplies = quickRepliesMap[language] || quickRepliesMap['en'];

  const getBotResponse = (userMessage: string) => {
    const message = userMessage.toLowerCase();
    if (language === 'en' || language === 'hi') {
      if (message.includes('destination') || message.includes('places') || message.includes('स्थल')) {
        return language === 'hi' 
          ? 'झारखंड के प्रमुख पर्यटन स्थल हैं: हुंडरू फॉल्स, नेतरहाट, बेतला राष्ट्रीय उद्यान, देवघर मंदिर। आपको कौन सा स्थान पसंद है?'
          : 'Here are Jharkhand\'s top destinations: Hundru Falls, Netarhat, Betla National Park, Deoghar Temple. Which type of experience interests you most?';
      }
      
      if (message.includes('plan') || message.includes('itinerary') || message.includes('योजना')) {
        return language === 'hi'
          ? 'मैं आपके लिए व्यक्तिगत यात्रा योजना बना सकता हूं। आपके पास कितने दिन हैं और आपका बजट क्या है?'
          : 'I can create a personalized itinerary for you! How many days do you have and what\'s your budget range?';
      }
      
      if (message.includes('guide') || message.includes('गाइड')) {
        return language === 'hi'
          ? 'हमारे पास 1000+ सत्यापित स्थानीय गाइड हैं। आपको किस प्रकार का गाइड चाहिए - एडवेंचर, कल्चरल, या वाइल्डलाइफ?'
          : 'We have 1000+ verified local guides available. What type do you need - adventure, cultural, or wildlife?';
      }
      
      if (message.includes('hotel') || message.includes('accommodation') || message.includes('होटल')) {
        return language === 'hi'
          ? 'आप कहां रुकना चाहते हैं? रांची, नेतरहाट, देवघर? मैं आपके लिए सबसे अच्छे विकल्प खोज सकता हूं।'
          : 'Where would you like to stay? I can find the best accommodations in Ranchi, Netarhat, Deoghar, or other locations.';
      }
      
      return language === 'hi'
        ? 'मुझे खुशी होगी आपकी मदद करने में! आप पर्यटन स्थलों, यात्रा योजना, गाइड बुकिंग या होटल के बारे में पूछ सकते हैं।'
        : 'I\'d be happy to help! You can ask me about destinations, trip planning, guide booking, or accommodations.';
    }
    // For other languages, fallback to English for demo
    return 'Sorry, multilingual support is limited. Please continue in English or Hindi for best results.';
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot response delay
    setTimeout(() => {
      const botMessage: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInputText('');
  };

  const handleQuickReply = (reply: string) => {
    setInputText(reply);
    handleSendMessage();
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-500 text-white rounded-full shadow-2xl hover:scale-105 transition-all duration-200 flex items-center justify-center z-50 border-4 border-white/40"
      >
        <MessageCircle className="h-7 w-7" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-[380px] h-[34rem] bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-emerald-100 flex flex-col z-50 overflow-hidden ring-2 ring-emerald-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-blue-500 to-purple-500 text-white p-5 rounded-t-3xl flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center border-2 border-white/40 shadow">
            <Bot className="h-6 w-6 text-emerald-700" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Jharkhand Assistant</h3>
            <p className="text-xs opacity-90">Available 24/7</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="text-xs bg-white/30 border border-white/40 rounded px-2 py-1 text-gray-900 font-semibold"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.label}
              </option>
            ))}
          </select>
          <button onClick={onToggle} className="text-white/80 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-white/60 to-emerald-50/60">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-end space-x-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg ${message.sender === 'user' ? 'bg-blue-500' : 'bg-emerald-500'}`}>
                {message.sender === 'user' ? <User className="h-5 w-5 text-white" /> : <Bot className="h-5 w-5 text-white" />}
              </div>
              <div className={`p-3 rounded-2xl shadow ${message.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-white/80 text-gray-900 border border-emerald-100'}`}>
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Replies */}
      <div className="px-4 py-2 bg-white/60 border-t border-emerald-100">
        <div className="flex flex-wrap gap-2 justify-center">
          {quickReplies.map((reply, index) => (
            <button
              key={index}
              onClick={() => handleQuickReply(reply)}
              className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full hover:bg-emerald-200 hover:text-emerald-900 transition-colors duration-200 shadow"
            >
              {reply}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-emerald-100 bg-white/80">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={language === 'hi' ? 'अपना संदेश लिखें...' : 'Type your message...'}
            className="flex-1 px-3 py-2 border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm bg-white/90 shadow"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className="p-2 bg-gradient-to-r from-emerald-600 to-blue-500 text-white rounded-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};