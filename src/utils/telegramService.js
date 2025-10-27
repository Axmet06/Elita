// Use fetch instead of axios to avoid bundling unnecessary dependencies
export const sendOrderNotification = async (order) => {
  try {
    const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

    // Check if environment variables are available
    if (!token || !chatId) {
      console.warn('Telegram credentials not found. Skipping notification.');
      return;
    }

    // Validate chat ID format (should be a number or start with - for groups)
    if (!/^-?\d+$/.test(chatId)) {
      console.warn('Invalid Telegram chat ID format. Skipping notification.');
      return;
    }

    const message = `
🛒 Новый заказ в Elita Shop!
👤 Имя: ${order.name}
📞 Телефон: ${order.phone}
📦 Адрес: ${order.address}
💬 Комментарий: ${order.comment || '—'}
💰 Сумма: ${order.total} сом
🕐 Статус: new

🛍️ Товары:
${order.items.map(item => `- ${item.name} × ${item.quantity} (${item.price} сом)`).join('\n')}
    `;

    // Use fetch instead of axios
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown',
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      const errorData = JSON.parse(errorText);
      
      // Provide specific error messages for common issues
      if (errorData.description.includes('chat not found')) {
        console.error('❌ Telegram notification error: Chat not found. Please check that:');
        console.error('  1. The bot is added to the chat/group');
        console.error('  2. The chat ID is correct');
        console.error('  3. The bot has permission to send messages in the chat');
      } else {
        console.error('❌ Telegram notification error:', errorData.description);
      }
      
      throw new Error(`Telegram API error: ${response.status} - ${errorData.description}`);
    }

    const result = await response.json();
    console.log('✅ Telegram notification sent successfully:', result);
  } catch (error) {
    // We don't throw the error to prevent breaking the order creation flow
    if (error.name !== 'TelegramAPIError') {
      console.error('❌ Telegram notification error:', error.message);
    }
  }
};