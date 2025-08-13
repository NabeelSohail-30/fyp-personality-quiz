import axios from 'axios';

export const saveChat = async (userId, message) => {
   try {
    const res = await fetch("http://192.168.100.20:5000/user/chat-history", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId, // it use user's email
        message, // { type: 'sent' | 'received', text: string }
      }),
    });
   const result = await res.json();
   console.log("✅ Chat saved response:", result);
    return result;
  } catch (err) {
    console.error("❌ Save chat error:", err);
  }
};
