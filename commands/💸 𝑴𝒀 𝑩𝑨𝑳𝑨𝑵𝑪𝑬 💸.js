/*CMD
  command: 💸 𝑴𝒀 𝑩𝑨𝑳𝑨𝑵𝑪𝑬 💸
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

// ================= USER DATA =================
var res_balance = Libs.ResourcesLib.userRes("balance");

// 💰 Balance Check
var balanceVal = res_balance.value() ? res_balance.value() : 0;

// 👥 Total Referrals
var refVal = Libs.ReferralLib.getRefCount();

// 🛡 User Status
var userStatus =
  User.getProperty("userStatus") == "member"
    ? "🟢 𝑨𝒄𝒕𝒊𝒗𝒆"
    : "🔴 𝑰𝒏𝒂𝒄𝒕𝒊𝒗𝒆";

// ================= PREMIUM PHOTO =================
Api.sendPhoto({
  photo: "https://ibb.co.com/jk6f5WnN", // এখানে আপনার imgbb image link দিন

  caption:
    "<b>╔══❖ 🌸 𝑺𝑶𝑪𝑰𝑨𝑳 𝑳𝑰𝑿𝑬 𝑩𝑶𝑻 🌸 ❖══╗</b>\n\n" +

    "👤 <b>𝑵𝒂𝒎𝒆:</b> <i>" + user.first_name + "</i>\n" +
    "🆔 <b>𝑼𝒔𝒆𝒓 𝑰𝑫:</b> <code>" + user.telegramid + "</code>\n\n" +

    "━━━━━━ 𝒀𝑶𝑼𝑹 𝑺𝑻𝑨𝑻𝑺 ━━━━━━\n\n" +

    "💰 <b>𝑩𝒂𝒍𝒂𝒏𝒄𝒆:</b> <code>" + balanceVal.toFixed(2) + " Taka</code>\n" +
    "👥 <b>𝑹𝒆𝒇𝒆𝒓𝒔:</b> <code>" + refVal + " User</code>\n" +
    "🛡 <b>𝑺𝒕𝒂𝒕𝒖𝒔:</b> " + userStatus + "\n\n" +

    "━━━━━━━━━━━━━━━━━━━━\n" +
    "✨ <i>Invite friends & boost your earnings daily!</i>\n" +
    "━━━━━━━━━━━━━━━━━━━━\n\n" +

    "<b>╚══❖ 💎 𝑷𝑹𝑬𝑴𝑰𝑼𝑴 𝑷𝑹𝑶𝑭𝑰𝑳𝑬 💎 ❖══╝</b>",

  parse_mode: "html"
});

