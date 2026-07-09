/*CMD
  command: 👫 𝑰𝑵𝑽𝑰𝑻𝑬 𝑭𝑹𝑰𝑬𝑵𝑫 $
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var perref = 2; // প্রতি সফল রেফারে ১ টাকা

// ================= BAN CHECK =================
let banStat = Bot.getProperty(user.telegramid + "?Ban");

if (banStat == "ban") {

  Api.sendPhoto({
    photo: "https://ibb.co.com/xKf5cgDk",

    caption:
      "<b>╔══❖ 🚫 𝑨𝑪𝑪𝑬𝑺𝑺 𝑫𝑬𝑵𝑰𝑬𝑫 🚫 ❖══╗</b>\n\n" +
      "⛔ <b>আপনি এই বট থেকে ব্যান হয়েছেন!</b>\n\n" +
      "❌ <i>ফেক রেফার অথবা নিয়ম ভঙ্গ করার কারণে আপনার অ্যাকাউন্ট বন্ধ করা হয়েছে।</i>\n\n" +
      "<b>╚══════════════════════╝</b>",

    parse_mode: "html"
  })

  return;
}

// ================= REF DATA =================
let invLink = RefLib.getRefLink(bot.name, "Bot");

// 👥 Total Refers
let totalRef = Libs.ReferralLib.getRefCount();

// 💸 Total Earnings
let totalEarn = totalRef * perref;

// ================= PREMIUM UI =================
Api.sendPhoto({
  photo: "https://ibb.co.com/xKf5cgDk", // এখানে আপনার imgbb image link দিন

  caption:
    "<b>╔══❖ 🌸 𝑺𝑶𝑪𝑰𝑨𝑳 𝑳𝑰𝑿𝑬 𝑩𝑶𝑻 🌸 ❖══╗</b>\n\n" +

    "━━━━━━ 𝑹𝑬𝑭𝑬𝑹 𝑺𝑻𝑨𝑻𝑺 ━━━━━━\n\n" +

    "👥 <b>𝑻𝒐𝒕𝒂𝒍 𝑹𝒆𝒇𝒆𝒓𝒔:</b> <code>" + totalRef + " User</code>\n" +
    "💰 <b>𝑻𝒐𝒕𝒂𝒍 𝑬𝒂𝒓𝒏𝒆𝒅:</b> <code>" + totalEarn.toFixed(2) + " Taka</code>\n" +
    "🎁 <b>𝑷𝒆𝒓 𝑹𝒆𝒇𝒆𝒓:</b> <code>" + perref + " Taka</code>\n\n" +

    "🔗 <b>𝒀𝒐𝒖𝒓 𝑰𝒏𝒗𝒊𝒕𝒆 𝑳𝒊𝒏𝒌:</b>\n" +
    "<code>" + invLink + "</code>\n\n" +

    "━━━━━━━━━━━━━━━━━━━━\n" +
    "⚠️ <i>ইউজার সঠিকভাবে জয়েন না করলে বোনাস যোগ হবে না।</i>\n" +
    "🚫 <i>ফেক বা ফেক অ্যাকাউন্ট রেফার করলে আইডি ব্যান হবে!</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━\n\n" +

    "<b>╚══❖ 💎 𝑰𝑵𝑽𝑰𝑻𝑬 𝑺𝒀𝑺𝑻𝑬𝑴 💎 ❖══╝</b>",

  parse_mode: "html",

  reply_markup: {
    inline_keyboard: [
      [
        {
          text: "🚀✨ 𝑺𝑯𝑨𝑹𝑬 & 𝑬𝑨𝑹𝑵 ✨🚀",
          url: "https://t.me/share/url?url=" + invLink
        }
      ]
    ]
  }
});

