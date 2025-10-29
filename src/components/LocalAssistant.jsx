import React, { useState, useRef, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';

const LocalAssistant = () => {
const [isOpen, setIsOpen] = useState(false);
const [messages, setMessages] = useState([
{ id: 1, text: "👋 Привет! Я ваш помощник. Напишите, что вы ищете, и я покажу подходящие товары.", sender: 'bot' }
]);
const [inputValue, setInputValue] = useState('');
const [isLoading, setIsLoading] = useState(false);
const messagesEndRef = useRef(null);

const scrollToBottom = () => {
messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
};

useEffect(() => {
scrollToBottom();
}, [messages]);

// ✅ Исправленная функция поиска
const searchProducts = async (query) => {
  if (!query.trim()) return [];

  try {
    const encodedQuery = `%${query.trim()}%`;

    const { data, error } = await supabase
      .from('products')
      .select('id, name_ru, price, category')
      .or(`name_ru.ilike.${encodedQuery},description.ilike.${encodedQuery},category.ilike.${encodedQuery}`)
      .limit(5);

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('❌ Ошибка при поиске товаров:', error);
    return [];
  }
};

const formatProductsResponse = (products) => {
if (!products.length) {
return "😔 К сожалению, ничего не найдено. Попробуйте уточнить запрос.";
}


return (
  "📦 Найдено товаров: " + products.length + "\n\n" +
  products.map((p, i) => `${i + 1}. ${p.name_ru}\n💰 ${p.price} сом\n📂 Категория: ${p.category || "—"}\n`).join("\n")
);


};

const handleSend = async () => {
if (!inputValue.trim() || isLoading) return;

const userMessage = { id: Date.now(), text: inputValue, sender: 'user' };
setMessages(prev => [...prev, userMessage]);
const query = inputValue;
setInputValue('');
setIsLoading(true);

try {
  const products = await searchProducts(query);
  const responseText = formatProductsResponse(products);

  const botMessage = { id: Date.now() + 1, text: responseText, sender: 'bot' };
  setMessages(prev => [...prev, botMessage]);
} catch {
  setMessages(prev => [...prev, {
    id: Date.now() + 1,
    text: "⚠️ Произошла ошибка при поиске. Попробуйте снова.",
    sender: 'bot'
  }]);
} finally {
  setIsLoading(false);
}


};

const handleKeyPress = (e) => {
if (e.key === 'Enter' && !e.shiftKey) {
e.preventDefault();
handleSend();
}
};

return ( <div className="fixed bottom-6 right-6 z-50">
{isOpen ? ( <div className="w-80 h-96 bg-white rounded-2xl shadow-xl flex flex-col border border-sky-100 animate-fadeIn">
{/* Header */} <div className="bg-sky-500 text-white p-4 rounded-t-2xl flex justify-between items-center"> <h3 className="font-bold">AI Помощник</h3>
<button
onClick={() => setIsOpen(false)}
className="text-white hover:text-sky-100 transition-colors"
>
✖ </button> </div>


      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-sky-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs p-3 rounded-2xl text-sm whitespace-pre-wrap font-sans ${
                message.sender === 'user'
                  ? 'bg-sky-500 text-white rounded-br-none'
                  : 'bg-white text-gray-800 border border-sky-100 rounded-bl-none'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-sky-100 text-gray-600 p-3 rounded-2xl rounded-bl-none">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-sky-100 bg-white rounded-b-2xl">
        <div className="flex items-center">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Что вы ищете?"
            className="flex-1 border border-sky-200 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !inputValue.trim()}
            className={`ml-2 p-2 rounded-full transition ${
              isLoading || !inputValue.trim()
                ? 'bg-gray-300 text-gray-500'
                : 'bg-sky-500 text-white hover:bg-sky-600'
            }`}
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  ) : (
    <button
      onClick={() => setIsOpen(true)}
      className="w-14 h-14 bg-sky-500 text-white rounded-full shadow-lg hover:bg-sky-600 transition transform hover:scale-110 flex items-center justify-center"
    >
      💬
    </button>
  )}
</div>


);
};

export default LocalAssistant;


let student = {
  bame: "Axmet",
  surname: "Tolonov",
  age: 15,
  group: "bootcamp A-4",
  isActive: true
}

