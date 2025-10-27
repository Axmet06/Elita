// Supabase Edge Function for Telegram notifications
const TELEGRAM_BOT_TOKEN = Deno.env.get('TELEGRAM_BOT_TOKEN');
const TELEGRAM_CHAT_ID = Deno.env.get('TELEGRAM_CHAT_ID');

export default async function telegramNotification(req) {
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const { order } = await req.json();
    
    if (!order) {
      return new Response(
        JSON.stringify({ error: 'Order data is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Format the order message
    let message = `🔔 *НОВЫЙ ЗАКАЗ*\n\n`;
    message += `👤 *Имя:* ${order.name}\n`;
    message += `📱 *Телефон:* ${order.phone}\n`;
    message += `📍 *Адрес:* ${order.address}\n`;
    message += `💬 *Комментарий:* ${order.comment || 'Нет'}\n\n`;
    message += `🛒 *Товары:*\n`;
    
    if (order.items && order.items.length > 0) {
      order.items.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - ${item.quantity} шт. - ${item.price} сом\n`;
      });
    }
    
    message += `\n💰 *Общая сумма:* ${order.total} сом`;
    
    // Send message to Telegram
    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown',
      }),
    });
    
    const data = await response.json();
    
    if (data.ok) {
      return new Response(
        JSON.stringify({ success: true, message: 'Notification sent successfully' }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } else {
      return new Response(
        JSON.stringify({ error: 'Failed to send notification', details: data.description }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}