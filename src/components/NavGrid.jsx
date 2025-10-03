// import React from "react";
// import "./NavGrid.css";

// export default function NavGrid({ onSelectCategory }) {
//   const categories = [
//     { name: "All", icon: "🎬" },
//     { name: "Horror", icon: "👻" },
//     { name: "Comedy", icon: "😂" },
//     { name: "Fantasy", icon: "🧙‍♂️" },
//     { name: "Drama", icon: "🎭" },
//   ];

//   return (
//     <div className="nav-grid">
//       {categories.map((cat) => (
//         <div
//           key={cat.name}
//           className="nav-item"
//           onClick={() => onSelectCategory(cat.name)}
//         >
//           <span>{cat.icon}</span>
//           <p>{cat.name}</p>
//         </div>
//       ))}
//     </div>
//   );
// }



import React from "react";
import "./NavGrid.css";

export default function NavGrid({ onSelectCategory }) {
  const categories = [
    { name: "All", icon: "🎬" },
    { name: "Horror", icon: "👻" },
    { name: "Comedy", icon: "😂" },
    { name: "Fantasy", icon: "🧙‍♂️" },
    { name: "Drama", icon: "🎭" },
    { name: "Sport", icon: "🏓" },
  ];

  return (
    <div className="nav-grid">
      {categories.map((cat) => (
        <div
          key={cat.name}
          className="nav-item"
          onClick={() => onSelectCategory(cat.name)}
        >
          <span className="nav-icon">{cat.icon}</span>
          <p className="nav-name">{cat.name}</p>
        </div>
      ))}
    </div>
  );
}
