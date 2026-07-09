/*CMD
  command: /mainmenu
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

//================= REF BONUS =================
var refAmount = parseFloat(1)

//================= USER STATUS =================
var userStat = User.getProperty("userStatus")

if (!userStat || userStat == "left") {

  Bot.runCommand("/start")
  return

} else if (
  userStat == "member" ||
  userStat == "administrator" ||
  userStat == "creator"
) {

  //================= REFERRAL BONUS =================
  var referCount = User.getProperty("ReferStatus")

  if (referCount == undefined) {

    let refUser = RefLib.getAttractedBy()

    if (refUser) {

      var refbal = Libs.ResourcesLib.anotherUserRes(
        "balance",
        refUser.telegramid
      )

      refbal.add(refAmount)

      Api.sendMessage({
        chat_id: refUser.telegramid,

        text:
          "<b>╔══❖ 🎉 𝑵𝑬𝑾 𝑹𝑬𝑭𝑬𝑹 𝑱𝑶𝑰𝑵𝑬𝑫 🎉 ❖══╗</b>\n\n" +

          "👤 <b>𝑵𝒆𝒘 𝑼𝒔𝒆𝒓:</b>\n" +
          "┗➤ <i>" + user.first_name + "</i>\n\n" +

          "💰 <b>𝑹𝒆𝒇𝒆𝒓 𝑩𝒐𝒏𝒖𝒔:</b>\n" +
          "┗➤ +3 TK Added Successfully\n\n" +

          "🚀 <i>আরো Refer করে Premium Income করুন</i>\n\n" +

          "<b>╚══❖ 💎 𝑪𝑶𝑫𝑰𝑵𝑮 𝑯𝑶𝑼𝑺𝑬 💎 ❖══╝</b>",

        parse_mode: "html"
      })

      User.setProperty(
        "ReferStatus",
        "valid",
        "string"
      )
    }
  }

  //================= DELETE OLD MESSAGE =================
  if (request.data) {

    Api.deleteMessage({
      message_id: request.message.message_id
    })
  }

  //================= PREMIUM MAIN MENU =================
  Bot.sendKeyboard(

    "💸 𝑴𝒀 𝑩𝑨𝑳𝑨𝑵𝑪𝑬 💸, 👫 𝑰𝑵𝑽𝑰𝑻𝑬 𝑭𝑹𝑰𝑬𝑵𝑫 $\n" +
    "✈️ 𝑻𝑬𝑳𝑬𝑮𝑹𝑨𝑴 ✈️,🎵 𝑻𝑰𝑲𝑻𝑶𝑲 🎵\n" +
    "🚀𝑫𝑬𝑷𝑶𝑺𝑰𝑻 𝑵𝑶𝑾🚀, 📘 𝑭𝑨𝑪𝑬𝑩𝑶𝑶𝑲💥\n" +
    "🎁 𝑫𝑨𝑰𝑳𝒀 𝑩𝑶𝑵𝑼𝑺 🎁",

    "<b>╔══❖ 🌸 𝑪𝑶𝑫𝑰𝑵𝑮 𝑯𝑶𝑼𝑺𝑬 𝑩𝑶𝑻 🌸 ❖══╗</b>\n\n" +

    "👋 <i>আসসালামু আলাইকুম ও স্বাগতম</i> 😊\n\n" +

    "🚀 <b>এটি একটি Premium Earning & Utility Bot</b>\n\n" +

    "👇 <b>মেনু গাইড (বাটন পরিচিতি):</b>\n\n" +

    "💥 <b>My Balance:</b> আপনার অ্যাকাউন্টের মোট পয়েন্ট ও আয় দেখে নিন।\n" +
    "👫 <b>Invite Friends:</b> বন্ধুদের আমন্ত্রণ জানিয়ে আনলিমিটেড পয়েন্ট বোনাস পান।\n" +
    "🔥 <b>Telegram:</b> টেলিগ্রামের প্রিমিয়াম ট্রিকস, বট কোড ও স্ক্রিপ্ট সংগ্রহ করুন।\n" +
    "🎵 <b>TikTok:</b> টিকটক ভাইরাল ট্রিকস এবং সোশ্যাল মিডিয়া সার্ভিস।\n" +
    "🚀 <b>Deposit Now:</b> ব্যালেন্স রিচার্জ করে ভিআইপি অ্যাক্সেস আনলক করুন।\n" +
    "📘 <b>Facebook:</b> ফেসবুক পেজ বুস্টিং এবং প্রিমিয়াম প্রমোশন সার্ভিস।\n\n" +

    "━━━━━━━━━━━━━━━━━━━\n\n" +

    "⚡ <i>নিচের Premium Menu থেকে আপনার পছন্দের অপশন নির্বাচন করুন</i>\n\n" +

    "👑 <b>Powered By @devoloper54</b>\n\n" +

    "<b>╚══❖ 🔥 𝑷𝑹𝑬𝑴𝑰𝑼𝑴 𝑺𝒀𝑺𝑻𝑬𝑴 🔥 ❖══╝</b>",

    { parse_mode: "html" }
  )
}

