const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

// ===== CONFIG =====
const TOKEN = '8686267591:AAGAHDJg3skAttY3fyZd37Dp98mphHYrrNs';
const bot = new TelegramBot(TOKEN, { polling: true });

const ADMIN_ID = 5690207061;
const PUBLIC_CHANNEL = -1003809400083;
const PRIVATE_CHANNEL = -1003424338064;

const UPI_ID = '8169991737@idfcfirst';

// ===== STATE =====
let userState = {};
let isProcessing = {};

// ===== PRICE =====
async function getPrice(symbol) {
  try {
    const res = await axios.get(
      `https://api.binance.com/api/v3/ticker/price?symbol=${symbol.replace('/', '')}`,
    );
    return res.data.price;
  } catch {
    return 'N/A';
  }
}

// ===== START =====
// bot.onText(/\/start$/, (msg) => {
//   bot.sendMessage(
//     msg.chat.id,
//     `
// 👋 Welcome to TradeNova

// 👉 Use /signal to create signal
// 👉 Subscribe to unlock premium
//   `,
//   );
// })

bot.onText(/\/start$/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `
👋 Welcome to TradeNova 🚀

📊 Get high-quality crypto signals

🔓 Free Channel: Limited signals  
💎 Premium: Full signals + targets

👉 Click below to subscribe
`,
    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '💎 Subscribe Now',
              url: 'https://t.me/TradeNovaSignalsBot?start=subscribe',
            },
          ],
        ],
      },
    }
  );
});
// ===== SUBSCRIBE FLOW =====
bot.onText(/\/start (.+)/, (msg, match) => {
  if (match[1] === 'subscribe') {
    bot.sendMessage(
      msg.chat.id,
      `
💎 TradeNova Premium

💰 ₹299/month

📲 UPI ID:
${UPI_ID}

📸 Send payment screenshot after payment
    `,
    );
  }
});

// ===== SIGNAL FLOW =====

bot.onText(/\/signal/, (msg) => {
  if (msg.chat.id !== ADMIN_ID) {
    return bot.sendMessage(
      msg.chat.id,
      "🚫 You are not allowed to use this command.\n\n👉 Subscribe to access premium signals."
    );
  }

  userState[msg.chat.id] = { step: 'coin' };
  bot.sendMessage(msg.chat.id, '📊 Enter Coin (BTC/USDT):');
});
// bot.onText(/\/signal/, (msg) => {
//   userState[msg.chat.id] = { step: 'coin' };
//   bot.sendMessage(msg.chat.id, '📊 Enter Coin (BTC/USDT):');
// });

// bot.on('message', async (msg) => {
//   const chatId = msg.chat.id;

//   if (!userState[chatId]) return;
//   if (isProcessing[chatId]) return;

//   isProcessing[chatId] = true;

//   try {
//     const s = userState[chatId];

//     switch (s.step) {
//       case 'coin':
//         s.coin = msg.text.toUpperCase();
//         s.price = await getPrice(s.coin);
//         s.step = 'type';
//         return bot.sendMessage(
//           chatId,
//           `💰 Price: ${s.price}\nBUY or SELL?`,
//         );

//       case 'type':
//         s.type = msg.text.toUpperCase();
//         s.step = 'entry';
//         return bot.sendMessage(chatId, '💰 Entry:');

//       case 'entry':
//         s.entry = msg.text;
//         s.step = 'sl';
//         return bot.sendMessage(chatId, '🛑 Stop Loss:');

//       case 'sl':
//         s.sl = msg.text;
//         s.step = 'targets';
//         return bot.sendMessage(
//           chatId,
//           '🎯 Targets (comma separated):',
//         );

//       case 'targets':
//         s.targets = msg.text.split(',').map((t) => t.trim());
//         s.step = 'chart';
//         return bot.sendMessage(chatId, '📊 Chart link:');

//       case 'chart':
//         s.chart = msg.text;
//         s.step = 'confirm';
//         return bot.sendMessage(
//           chatId,
//           formatFull(s) + "\n\nType 'confirm'",
//         );

//       case 'confirm':
//         if (msg.text.toLowerCase() === 'confirm') {
//           await postSignal(s);
//           bot.sendMessage(chatId, '🚀 Signal Posted!');
//         }
//         userState[chatId] = { step: 'coin' };
//         return bot.sendMessage(chatId, 'Next signal:');
//     }
//   } catch (err) {
//     bot.sendMessage(chatId, '❌ Error: ' + err.message);
//   } finally {
//     isProcessing[chatId] = false;
//   }
// });

// bot.on('message', async (msg) => {
//   const chatId = msg.chat.id;

//   // ✅ Ignore non-text (important fix)
//   if (!msg.text) return;

//   if (!userState[chatId]) return;
//   if (isProcessing[chatId]) return;

//   isProcessing[chatId] = true;

//   try {
//     const s = userState[chatId];

//     switch (s.step) {
//       case 'coin':
//         s.coin = msg.text.toUpperCase();
//         s.price = await getPrice(s.coin);
//         s.step = 'type';
//         return bot.sendMessage(chatId, `💰 Price: ${s.price}\nBUY or SELL?`);

//       case 'type':
//         s.type = msg.text.toUpperCase();
//         s.step = 'entry';
//         return bot.sendMessage(chatId, '💰 Entry:');

//       case 'entry':
//         s.entry = msg.text;
//         s.step = 'sl';
//         return bot.sendMessage(chatId, '🛑 Stop Loss:');

//       case 'sl':
//         s.sl = msg.text;
//         s.step = 'targets';
//         return bot.sendMessage(chatId, '🎯 Targets (comma separated):');

//       case 'targets':
//         s.targets = msg.text.split(',').map((t) => t.trim());
//         s.step = 'chart';
//         return bot.sendMessage(chatId, '📊 Chart link:');

//       case 'chart':
//         s.chart = msg.text;
//         s.step = 'confirm';
//         return bot.sendMessage(chatId, formatFull(s) + "\n\nType 'confirm'");

//       case 'confirm':
//         if (msg.text.toLowerCase() === 'confirm') {
//           await postSignal(s);
//           bot.sendMessage(chatId, '🚀 Signal Posted!');
//         }
//         userState[chatId] = { step: 'coin' };
//         return bot.sendMessage(chatId, 'Next signal:');
//     }
//   } catch (err) {
//     bot.sendMessage(chatId, '❌ Error: ' + err.message);
//   } finally {
//     isProcessing[chatId] = false;
//   }
// });

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;

  // ✅ Ignore non-text (important)
  if (!msg.text) return;

  // 🔒 BLOCK NON-ADMIN USERS
  if (chatId !== ADMIN_ID) {
    return; // completely ignore normal users
  }

  if (!userState[chatId]) return;
  if (isProcessing[chatId]) return;

  isProcessing[chatId] = true;

  try {
    const s = userState[chatId];

    switch (s.step) {
      case 'coin':
        s.coin = msg.text.toUpperCase();
        s.price = await getPrice(s.coin);
        s.step = 'type';
        return bot.sendMessage(chatId, `💰 Price: ${s.price}\nBUY or SELL?`);

      case 'type':
        s.type = msg.text.toUpperCase();
        s.step = 'entry';
        return bot.sendMessage(chatId, '💰 Entry:');

      case 'entry':
        s.entry = msg.text;
        s.step = 'sl';
        return bot.sendMessage(chatId, '🛑 Stop Loss:');

      case 'sl':
        s.sl = msg.text;
        s.step = 'targets';
        return bot.sendMessage(chatId, '🎯 Targets (comma separated):');

      case 'targets':
        s.targets = msg.text.split(',').map((t) => t.trim());
        s.step = 'chart';
        return bot.sendMessage(chatId, '📊 Chart link:');

      case 'chart':
        s.chart = msg.text;
        s.step = 'confirm';
        return bot.sendMessage(chatId, formatFull(s) + "\n\nType 'confirm'");

      case 'confirm':
        if (msg.text.toLowerCase() === 'confirm') {
          await postSignal(s);
          bot.sendMessage(chatId, '🚀 Signal Posted!');
        }
        userState[chatId] = { step: 'coin' };
        return bot.sendMessage(chatId, 'Next signal:');
    }
  } catch (err) {
    bot.sendMessage(chatId, '❌ Error: ' + err.message);
  } finally {
    isProcessing[chatId] = false;
  }
});

// ===== FORMAT =====
function formatFree(d) {
  return `
🚀 ${d.coin} ${d.type} SIGNAL

💲 Live Price: ${d.price}

📊 Market Trend: ${d.type === "BUY" ? "Bullish 🟢" : "Bearish 🔴"}

🎯 Target 1: ${d.targets[0] || "----"}
🔒 Remaining Targets Locked

🛑 SL: Hidden

⚡ Confidence: HIGH

👉 Subscribe to unlock full signal
`;
}

function formatFull(d) {
  return `
🚀 ${d.coin} ${d.type} SIGNAL

💰 Entry: ${d.entry}
🛑 SL: ${d.sl}

🎯 Targets:
${d.targets.map((t, i) => `${i + 1}. ${t}`).join('\n')}
`;
}

// ===== BUTTONS =====
function subscribeButton() {
  return {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '💎 Subscribe',
            url: 'https://t.me/TradeNovaSignalsBot?start=subscribe',
          },
        ],
      ],
    },
  };
}

function tradeButtons(d) {
  return {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '🟢 Buy', url: d.chart },
          { text: '🔴 Sell', url: d.chart },
        ],
        [{ text: '📊 Chart', url: d.chart }],
      ],
    },
  };
}

// ===== POST SIGNAL =====
async function postSignal(d) {
  // PUBLIC CHANNEL
  await bot.sendMessage(
    PUBLIC_CHANNEL,
    formatFree(d),
    subscribeButton(),
  );

  // PRIVATE CHANNEL
  await bot.sendMessage(
    PRIVATE_CHANNEL,
    formatFull(d),
    tradeButtons(d),
  );
}

// ===== PAYMENT (SCREENSHOT) =====
bot.on("photo", async (msg) => {
  try {
    const userId = msg.from.id;

    // forward screenshot
    await bot.forwardMessage(ADMIN_ID, msg.chat.id, msg.message_id);

    // send user id
    await bot.sendMessage(ADMIN_ID, `👤 User ID: ${userId}`);

    // reply to user
    await bot.sendMessage(msg.chat.id, "⏳ Waiting for approval...");
  } catch (err) {
    console.log("ERROR:", err.message);
  }
});

// ===== APPROVE USER =====
bot.onText(/\/approve (\d+)/, async (msg, match) => {
  if (msg.chat.id !== ADMIN_ID) return;

  const userId = match[1];

  try {
    const invite = await bot.createChatInviteLink(PRIVATE_CHANNEL, {
      member_limit: 1,
      expire_date: Math.floor(Date.now() / 1000) + 3600,
    });

    await bot.sendMessage(
      userId,
      `
✅ Payment Approved!

🎯 Join Premium Channel (valid 1 hour):

${invite.invite_link}
`,
    );

    bot.sendMessage(msg.chat.id, `✅ Approved user: ${userId}`);
  } catch (err) {
    bot.sendMessage(msg.chat.id, '❌ Error creating invite link');
  }
});

// ===== ERROR =====
bot.on('polling_error', console.log);
