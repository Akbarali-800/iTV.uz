// import React, { useState, useEffect } from "react";
// import "./Slider.css";

// // Rasmlarni to‘g‘ridan-to‘g‘ri import qilamiz
// import img1 from "../assets/slider/slide1.jpg";
// import img2 from "../assets/slider/slide2.jpg";
// import img3 from "../assets/slider/slide3.jpg";
// import img4 from "../assets/slider/slide4.jpg";

// const slides = [
//   {
//     title: "Fantastik 4",
//     year: 2025,
//     genre: "Fantastika, Jangari",
//     rating: 7.3,
//     image: img1,
//   },
//   {
//     title: "Avengers: Endgame",
//     year: 2019,
//     genre: "Fantastika, Sarguzasht",
//     rating: 8.4,
//     image: img2,
//   },
//   {
//     title: "Spider-Man: No Way Home",
//     year: 2021,
//     genre: "Superqahramon, Sarguzasht",
//     rating: 8.2,
//     image: img3,
//   },
//   {
//     title: "Batman",
//     year: 2022,
//     genre: "Kriminal, Drama",
//     rating: 7.8,
//     image: img4,
//   },
// ];

// const Slider = () => {
//   const [current, setCurrent] = useState(0);

//   // Har 3 sekundda slaydni almashtirish
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % slides.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div
//       className="slider"
//       style={{ backgroundImage: `url(${slides[current].image})` }}
//     >
//       <div className="overlay"></div>

//       <div className="slider-content">
//         <h2>{slides[current].title}</h2>
//         <p>
//           {slides[current].year} • {slides[current].genre} • IMDb:{" "}
//           {slides[current].rating}
//         </p>
//         <button className="watch-btn">Ko‘rish</button>
//       </div>

//       <div className="thumbnails">
//         {slides.map((movie, i) => (
//           <img
//             key={i}
//             src={movie.image}
//             alt={movie.title}
//             className={`thumb ${i === current ? "active" : ""}`}
//             onClick={() => setCurrent(i)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Slider;


import React, { useState, useEffect } from "react";
import "./Slider.css";

// Rasmlarni import qilish
import img1 from "../assets/slider/slide1.jpg";
import img2 from "../assets/slider/slide2.jpg";
import img3 from "../assets/slider/slide3.jpg";
import img4 from "../assets/slider/slide4.jpg";

const slides = [
  {
    title: "Fantastik 4",
    year: 2025,
    genre: "Fantastika, Jangari",
    rating: 7.3,
    image: img1,
  },
  {
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Fantastika, Sarguzasht",
    rating: 8.4,
    image: img2,
  },
  {
    title: "Spider-Man: No Way Home",
    year: 2021,
    genre: "Superqahramon, Sarguzasht",
    rating: 8.2,
    image: img3,
  },
  {
    title: "F1",
    year: 2025,
    genre: " Боевик, Спорт  ",
    rating: 7.8,
    image: img4,
  },
];

const Slider = () => {
  const [current, setCurrent] = useState(0);

  // Har 4 sekundda slaydni almashtirish
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="slider"
      style={{ backgroundImage: `url(${slides[current].image})` }}
    >
      {/* qora overlay */}
      <div className="overlay"></div>

      {/* Matn */}
      <div className="slider-content">
        <h2>{slides[current].title}</h2>
        <p>
          {slides[current].year} • {slides[current].genre} • IMDb:{" "}
          {slides[current].rating}
        </p>
        <button className="watch-btn">Ko‘rish</button>
      </div>

      {/* Thumbnaillar */}
      <div className="thumbnails">
        {slides.map((movie, i) => (
          <img
            key={i}
            src={movie.image}
            alt={movie.title}
            className={`thumb ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
