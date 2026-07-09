/*CMD
  command: 🎁 𝑫𝑨𝑰𝑳𝒀 𝑩𝑶𝑵𝑼𝑺 🎁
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

//================= CONFIGURATION =================
var bonusAmount = 1 // প্রতিদিন কত বোনাস দিতে চান (যেমন: ০.৫০ টাকা)
var cooldownHours = 24  // কত ঘণ্টা পর পর বোনাস নিতে পারবে

//================= TIME CHECKING =================
var lastClaimed = User.getProperty("LastBonusClaimed")
var currentTime = new Date().getTime()
var cooldownTime = cooldownHours * 60 * 60 * 1000 // ২৪ ঘণ্টাকে মিলিসেকেন্ডে রূপান্তর

if (lastClaimed && (currentTime - lastClaimed < cooldownTime)) {
  
  // কত সময় বাকি আছে তা হিসাব করা
  var timeLeft = cooldownTime - (currentTime - lastClaimed)
  var hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60))
  var minutesLeft = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60))

  Api.sendMessage({
    text: "<b>❌ আপনি ইতিমধ্যে আজকের বোনাস নিয়েছেন!</b>\n\n" +
          "⏳ আবার বোনাস নিতে অপেক্ষা করুন:\n" +
          "┗➤ <b>" + hoursLeft + " ঘণ্টা " + minutesLeft + " মিনিট</b>",
    parse_mode: "html"
  })

} else {

  //================= ADD BONUS TO BALANCE =================
  var userRes = Libs.ResourcesLib.userRes("balance")
  userRes.add(bonusAmount)

  // বর্তমান সময় সেভ করে রাখা
  User.setProperty("LastBonusClaimed", currentTime, "integer")

  //================= SUCCESS MESSAGE =================
  Api.sendMessage({
    text: "<b>╔══❖ 🎉 𝑫𝑨𝑰𝑳𝒀 𝑩𝑶𝑵𝑼𝑺 🎉 ❖══╗</b>\n\n" +
          "🎁 <b>অভিনন্দন! আপনি দৈনিক বোনাস পেয়েছেন।</b>\n\n" +
          "💰 <b>বোনাস পরিমাণ:</b>\n" +
          "┗➤ +" + bonusAmount + " TK সফলভাবে যোগ হয়েছে।\n\n" +
          "🚀 <i>আগামীকাল আবার এসে ক্লেইম করুন!</i>\n\n" +
          "<b>╚══❖ 💎 Social Like Official 💎 ❖══╝</b>",
    parse_mode: "html"
  })

}

