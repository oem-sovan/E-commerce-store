// import React from "react";
// import us
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";
import "../CSS/Home.css";
//
import img1 from "../assets/fers-img/1.jpg";
import img2 from "../assets/fers-img/2.jpg";
import img3 from "../assets/fers-img/3.jpg";
import vid4 from "../assets/fers-img/4.webm";
// item  boss
import item_img1 from "../assets/item-img/Footwear.png";
import item_img2 from "../assets/item-img/Hat.png";
import item_img3 from "../assets/item-img/Shirt.png";
import item_img4 from "../assets/item-img/skirt.png";
import item_img5 from "../assets/item-img/Trousers.png";
import item_img6 from "../assets/item-img/slouchy.png";

//data
import Data from "../Data/Data.js";
// icon
import { FaCartArrowDown } from "react-icons/fa";
import { RiStarFill } from "react-icons/ri";
//

import { Link } from "react-router-dom";
//

const slides = [
  {
    id: 1,
    title: "Creative UI/UX Design",
    text: "I create clean, user-friendly, and visually engaging interfaces.",
    image: img1,
    color: "#3d168a",
  },
  {
    id: 2,
    title: "Clean Code, Better Performance",
    text: "Building responsive and high-performance websites using React, CSS, and smooth animations.",
    image: img2,
    color: "#fb6c31",
  },
  {
    id: 3,
    title: "Let's Work Together",
    text: "Have an idea or a project in mind? Feel free to contact me. I'd love to work with you.",
    image: img3,
    color: "#181825",
  },
  {
    id: 4,
    title: "Bringing Websites to Life",
    text: "Smooth and creative animations that make every user experience more engaging.",
    video: vid4,
    color: "#000000",
  },
];

const Boss_item = [
  { name: "Hat", type: "hat", img: item_img2 },
  { name: "Shirt", type: "shirt", img: item_img3 },
  { name: "Skirt", type: "skirt", img: item_img4 },
  { name: "Trousers", type: "jeans", img: item_img5 },
  { name: "slouchy", type: "slouchy", img: item_img6 },
  { name: "Footwear", type: "shoes", img: item_img1 },
];
const Comit = [
  {
    star: (
      <>
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
      </>
    ),
    name: "jam sok",
    text: "“The Merino Hoodie is the warmest thing I own. Fits true to size.”",
  },
  {
    star: (
      <>
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
      </>
    ),
    name: "kara",
    text: "“Fast delivery, and the Steel Bottle keeps water cold all day.”",
  },
  {
    star: (
      <>
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
        <RiStarFill />
      </>
    ),
    name: "Sokpat",
    text: "“Great quality tote. Easy returns when I needed another colour.”",
  },
];
const Home = () => {
  const Data_new = Data.filter((d) => d.Situation === "new")
    .filter(
      (item, index, self) =>
        index === self.findIndex((t) => t.produck === item.produck),
    )
    .slice(0, 8);
  const Best_selling = Data.filter((d) => d.sell_Situation === "Normal")
    .filter(
      (item, index, self) =>
        index === self.findIndex((t) => t.produck === item.produck),
    )
    .slice(0, 4);
  const Bling = Data.filter((d) => d.type === "skirt")
    .filter(
      (item, index, self) =>
        index === self.findIndex((t) => t.produck === item.produck),
    )
    .slice(0, 4);
  const Bles = Data.filter((d) => d.type === "jeans")
    .filter(
      (item, index, self) =>
        index === self.findIndex((t) => t.produck === item.produck),
    )
    .slice(0, 4);
  return (
    <div className="home">
      <section className="home-slider">
        <Carousel interval={2500} pause="hover" fade indicators controls>
          {slides.map((s) => (
            <Carousel.Item key={s.tag}>
              {s.video ? (
                <div className="slide-bg" style={{ "--c": s.color }}>
                  <video
                    className="slide-video"
                    src={s.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                </div>
              ) : (
                <div
                  className="slide-bg"
                  style={{
                    "--c": s.color,
                    backgroundImage: `url("${s.image}")`,
                  }}
                />
              )}
              <Carousel.Caption>
                {/* <span className="slide-tag">{s.tag}</span> */}
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </section>
      {/*  */}
      <h1 className="m-3">Shop by category</h1>
      <div className="container">
        <div className="row g-3 gy-3">
          {Boss_item.map((e) => (
            <div className="col-6 col-md-4 col-lg-3" key={e.name}>
              <Link to={`/shop?type=${e.type}`} className="boss-itme">
                <img className="img-item" src={e.img} alt={e.name} />
                <h3>{e.name}</h3>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <div className="ween">
        <h1 className="Trending">Trending now</h1>
        <div>
          <span className="viewall"> View all</span>
        </div>
      </div>
      <div className="row g-3 gy-3">
        {Data_new.map((e, index) => (
          <div className="col-6 col-md-4 col-lg-3" key={index}>
            <div className="Trending-itme">
              {/* Product Image */}
              <div className="discon-1">
                <Link className="NO-line" to={`/product/${e.id}`}>
                  <figure className="hover-gallery">
                    {e.Photo.map((img, i) => (
                      <img
                        className="img-item-1"
                        key={i}
                        src={img}
                        alt={`${e.name}-${i}`}
                        loading="lazy"
                      />
                    ))}
                  </figure>
                </Link>
                {/* Discount */}
                {e.discoust && <span className="discoust">-{e.discoust}%</span>}
              </div>

              {/* Product Information */}
              <div className="item">
                <h3 className="name">{e.produck}</h3>
                <div className="height">
                  <p className="description">{e.text}</p>
                </div>

                {/* Price + Add */}
                <div className="oder">
                  <div className="price-box">
                    <strong className="price"> ${e.total}</strong>
                    {e.price && <span className="old-price">${e.price}</span>}
                  </div>

                  <button className="add" type="button">
                    <FaCartArrowDown /> <span>Add </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="ween">
        <h1 className="Trending">Best sellers</h1>
      </div>
      <div className="row g-3 gy-3">
        {Bles.map((e, index) => (
          <div className="col-6 col-md-4 col-lg-3" key={index}>
            <div className="Trending-itme">
              {/* Product Image */}
              <div className="discon-1">
                <Link className="NO-line" to={`/product/${e.id}`}>
                  <figure className="hover-gallery">
                    {e.Photo.map((img, i) => (
                      <img
                        className="img-item-1"
                        key={i}
                        src={img}
                        alt={`${e.name}-${i}`}
                        loading="lazy"
                      />
                    ))}
                  </figure>

                  {/* Discount */}
                  {e.discoust && (
                    <span className="discoust">-{e.discoust}%</span>
                  )}
                </Link>{" "}
              </div>

              {/* Product Information */}
              <div className="item">
                <h3 className="name">{e.produck}</h3>
                <div className="height">
                  <p className="description">{e.text}</p>
                </div>

                {/* Price + Add */}
                <div className="oder">
                  <div className="price-box">
                    <strong className="price"> ${e.total}</strong>
                    {e.price && <span className="old-price">${e.price}</span>}
                  </div>

                  <button className="add" type="button">
                    <FaCartArrowDown /> <span>Add </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="event">
        <h1>Autumn event: 10% off your first order</h1>
        <div>Enter WELCOME10 at checkout.</div>
        <button>Shop the event</button>
      </div>
      <div className="ween">
        <h1 className="Trending">New arrivals</h1>
      </div>{" "}
      <div className="row g-3 gy-3">
        {Best_selling.map((e, index) => (
          <div className="col-6 col-md-4 col-lg-3" key={index}>
            <div className="Trending-itme">
              {/* Product Image */}
              <div className="discon-1">
                <Link className="NO-line" to={`/product/${e.id}`}>
                  <figure className="hover-gallery">
                    {e.Photo.map((img, i) => (
                      <img
                        className="img-item-1"
                        key={i}
                        src={img}
                        alt={`${e.name}-${i}`}
                        loading="lazy"
                      />
                    ))}
                  </figure>

                  {/* Discount */}
                  {e.discoust && (
                    <span className="discoust">-{e.discoust}%</span>
                  )}
                </Link>{" "}
              </div>

              {/* Product Information */}
              <div className="item">
                <h3 className="name">{e.produck}</h3>
                <div className="height">
                  <p className="description">{e.text}</p>
                </div>

                {/* Price + Add */}
                <div className="oder">
                  <div className="price-box">
                    <strong className="price"> ${e.total}</strong>
                    {e.price && <span className="old-price">${e.price}</span>}
                  </div>

                  <button className="add" type="button">
                    <FaCartArrowDown /> <span>Add </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="ween">
        <h1 className="Trending">Picked for you</h1>
      </div>{" "}
      <div className="row g-3 gy-3">
        {Bling.map((e, index) => (
          <div className="col-6 col-md-4 col-lg-3" key={index}>
            <div className="Trending-itme">
              {/* Product Image */}
              <div className="discon-1">
                <Link className="NO-line" to={`/product/${e.id}`}>
                  <figure className="hover-gallery">
                    {e.Photo.map((img, i) => (
                      <img
                        className="img-item-1"
                        key={i}
                        src={img}
                        alt={`${e.name}-${i}`}
                        loading="lazy"
                      />
                    ))}
                  </figure>

                  {/* Discount */}
                  {e.discoust && (
                    <span className="discoust">-{e.discoust}%</span>
                  )}
                </Link>
              </div>

              {/* Product Information */}
              <div className="item">
                <h3 className="name">{e.produck}</h3>
                <div className="height">
                  <p className="description">{e.text}</p>
                </div>

                {/* Price + Add */}
                <div className="oder">
                  <div className="price-box">
                    <strong className="price"> ${e.total}</strong>
                    {e.price && <span className="old-price">${e.price}</span>}
                  </div>

                  <button className="add" type="button">
                    <FaCartArrowDown /> <span>Add </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="ween">
        <h1 className="Trending">What customers say</h1>
      </div>{" "}
      <div className="comman">
        <div className="row g-3 gy-3">
          {" "}
          {Comit.map((e, i) => (
            <div className="col-sm-4">
              <div className="comint">
                <div key={i} className="comment-item">
                  <span>{e.star}</span>
                  <div className="">{e.text}</div>
                  <h3>{e.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
// import React, { useState, useEffect } from "react";

// import { BsChevronRight, BsChevronLeft } from "react-icons/bs";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../CSS/Home.css";

// import img1 from "../assets/fers-img/1.jpg";
// import img2 from "../assets/fers-img/2.jpg";
// import img3 from "../assets/fers-img/3.jpg";
// import vid4 from "../assets/fers-img/4.webm";

// const slides = [
//   {
//     tag: "01 · UI/UX",
//     title: "ការរចនាដែលមនុស្សចូលចិត្ត",
//     text: "ខ្ញុំបង្កើតចំណុចប្រទាក់ដែលស្អាត ងាយប្រើ និងមានអារម្មណ៍ទាក់ទាញ។",
//     image: img1,
//   },
//   {
//     tag: "02 · Frontend",
//     title: "កូដស្អាត ដំណើរការលឿន",
//     text: "React, CSS និង animation ដែលរលូន ស្របគ្រប់ទំហំអេក្រង់។",
//     image: img2,
//   },
//   {
//     tag: "03 · Collaboration",
//     title: "តោះធ្វើការជាមួយគ្នា",
//     text: "មានគំនិត ឬគម្រោង? សូមទាក់ទងមក ខ្ញុំរីករាយនឹងជួយអ្នក។",
//     image: img3,
//   },
//   {
//     tag: "04 · Motion",
//     title: "ចលនាដែលនាំឲ្យទំព័រមានជីវិត",
//     text: "Animation ដែលរលូន ជួយឲ្យបទពិសោធន៍អ្នកប្រើកាន់តែទាក់ទាញ។",
//     video: vid4,
//   },
// ];
// const AUTOPLAY_MS = 4500;
// const Home = () => {
//   const [index, setIndex] = useState(0);
//   const [paused, setPaused] = useState(false);
//   function next() {
//     setIndex((i) => {
//       return (i + 1) % slides.length;
//     });
//   }
//   function prev() {
//     setIndex((i) => {
//       return (i - 1 + slides.length) % slides.length;
//     });
//   }
//   useEffect(() => {
//     if (paused) return;

//     const item = setInterval(next, AUTOPLAY_MS);
//     return () => clearInterval(item);
//   }, [paused]);
//   const person = slides[index];
//   return (
//     // <section className="home-slider">
//     //   <Carousel interval={4000} pause="hover" fade indicators controls>
//     //     {slides.map((s) => (
//     //       <Carousel.Item key={s.tag}>
//     //         {s.video ? (
//     //           <div className="slide-bg">
//     //             <video
//     //               className="slide-video"
//     //               src={s.video}
//     //               autoPlay
//     //               muted
//     //               loop
//     //               playsInline
//     //             />
//     //           </div>
//     //         ) : (
//     //           <div
//     //             className="slide-bg"
//     //             style={{
//     //               backgroundImage: `url("${s.image}")`,
//     //             }}
//     //           />
//     //         )}
//     //         <Carousel.Caption>
//     //           <span className="slide-tag">{s.tag}</span>
//     //           <h3>{s.title}</h3>
//     //           <p>{s.text}</p>
//     //         </Carousel.Caption>
//     //       </Carousel.Item>
//     //     ))}
//     //   </Carousel>
//     // </section>
//     <section className="testimonial-container">
//       <article
//         key={person.tag}
//         onMouseEnter={() => setPaused(true)}
//         onMouseLeave={() => setPaused(false)}
//       >
//         <div className="person-profile">
//           <div className="img">
//             {person.video ? (
//               <video
//                 src={person.video}
//                 autoPlay
//                 muted
//                 loop
//                 playsInline
//                 className="slide-video"
//               />
//             ) : (
//               <img src={person.image} className="photo" alt={person.tag} />
//             )}
//           </div>

//           <div className="name-job">
//             <h3 className="name">{person.title}</h3>
//             <span className="position">{person.text}</span>
//           </div>
//         </div>
//       </article>

//       <div className="sdf">
//         <button className="prev-btn" onClick={prev} aria-label="Previous">
//           <BsChevronLeft />
//         </button>

//         <button className="next-btn" onClick={next} aria-label="Next">
//           <BsChevronRight />
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Home;
