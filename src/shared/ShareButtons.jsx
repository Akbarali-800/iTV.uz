// import React from "react";
// import "./ShareButtons.css";

// export default function ShareButtons({ url, title }) {
//   const encodedUrl = encodeURIComponent(url);
//   const encodedTitle = encodeURIComponent(title);

//   return (
//     <div className="share-buttons">
//       <a
//         href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="share-btn telegram"
//       >
//         📩 Telegram
//       </a>

//       <a
//         href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="share-btn facebook"
//       >
//         👍 Facebook
//       </a>

//       <a
//         href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="share-btn twitter"
//       >
//         🐦 Twitter
//       </a>

//       <a
//         href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="share-btn whatsapp"
//       >
//         💬 WhatsApp
//       </a>
//     </div>
//   );
// }


import React from "react";
import "./ShareButtons.css";

export default function ShareButtons({ movie }) {
  const currentUrl = window.location.href;
  const text = `Men bu kinoni tavsiya qilaman: ${movie.title}`;

  const shareTelegram = () => {
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(
        text
      )}`,
      "_blank"
    );
  };

  const shareFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      "_blank"
    );
  };

  return (
    <div className="share-buttons">
      <h3>Ulashish</h3>
      <button onClick={shareTelegram} className="telegram-btn">Telegram</button>
      <button onClick={shareFacebook} className="facebook-btn">Facebook</button>
    </div>
  );
}
