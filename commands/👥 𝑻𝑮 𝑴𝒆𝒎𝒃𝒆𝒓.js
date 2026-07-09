/*CMD
  command: 👥 𝑻𝑮 𝑴𝒆𝒎𝒃𝒆𝒓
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

// ================= TG MEMBER START =================
Api.sendMessage({
  text:
    "<b>╔══❖• 👥 𝑻𝒆𝒍𝒆𝒈𝒓𝒂𝒎 𝑴𝒆𝒎𝒃𝒆𝒓𝒔 •❖══╗</b>\n\n" +
    "💰 <b>১০ টাকা = ১,০০০ মেম্বার</b>\n" +
    "💎 <b>৫ টাকা = ৫০০ মেম্বার (সর্বনিম্ন)</b>\n\n" +
    "⏳ <b>ডেলিভারি টাইম:</b> ১-৫ ঘণ্টা সময় লাগবে।\n\n" +
    "━━━━━━━━━━━━━━━━━━━━\n" +
    "🔗 <b>মেম্বার নিতে আপনার টেলিগ্রাম চ্যানেল বা গ্রুপের লিংকটি নিচে মেসেজ বক্সে দিন:</b>\n" +
    "━━━━━━━━━━━━━━━━━━━━",
  parse_mode: "html",
  reply_markup: { force_reply: true }
});

// পরবর্তী কমান্ড রান হবে
Bot.runCommand("save_tg_member_link");

