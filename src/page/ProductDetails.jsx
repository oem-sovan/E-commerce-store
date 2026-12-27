import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
//
import { FaCartArrowDown } from "react-icons/fa";
import { CgChevronLeft } from "react-icons/cg";
import { CgChevronRight } from "react-icons/cg";
import { RiStarFill } from "react-icons/ri";
import { AiOutlineArrowLeft } from "react-icons/ai";
import { BsCalendar2Heart } from "react-icons/bs";
import { BsCalendar2HeartFill } from "react-icons/bs";
//
// localhost 🛒
import { useCart } from "../context-sava-data/CartContext.jsx"; // ពិនិត្យ path

//
import "../CSS/ProductDetails.css";

import Data, { COLOR_MAP } from "../Data/Data.js";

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
const Specifications = [
  { name: "Material", item: "Mesh / Leather" },
  { name: "Weight", item: "280 g" },
  { name: "Usage", item: "Casual" },
  { name: "Warranty", item: "6 months" },
];
const interval = 10000;

const ProductDetail = () => {
  //

  const { id } = useParams();
  const product = Data.find((item) => String(item.id) === id);
  const photos = product?.Photo ?? [];

  const [color, setColor] = useState("");
  const [size, setSize] = useState(null);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [startX, setStartX] = useState(null);
  // localhost 🛒
  const { addToCart, toggleSave, isSaved } = useCart();

  const liked = isSaved(product.id);
  // const liked = product ? isSaved(product.id) : false;
  //
  // chang color
  // const [ted, setTed] = useState(false);

  const next = () => setIndex((i) => (i + 1) % photos.length);
  const prev = () => setIndex((i) => (i - 1 + photos.length) % photos.length);

  //
  const related = product
    ? Data.filter((p) => p.type === product.type && p.id !== product.id)
    : [];

  // reset ពេលប្តូរទំនិញ
  useEffect(() => {
    setIndex(0);
  }, [id]);

  // auto-play
  useEffect(() => {
    if (paused || photos.length < 2) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % photos.length),
      interval,
    );
    return () => clearInterval(timer);
  }, [paused, photos.length]);

  // swipe លើ mobile
  const onTouchStart = (e) => {
    setPaused(true);
    setStartX(e.touches[0].clientX);
  };
  const onTouchEnd = (e) => {
    if (startX !== null) {
      const diff = e.changedTouches[0].clientX - startX;
      if (diff > 50) prev();
      else if (diff < -50) next();
    }
    setStartX(null);
    setPaused(false);
  };

  if (!product) {
    return (
      <div className="container ">
        <h3>Product not found</h3>
        <Link to="/shop">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="">
      <div className="container ">
        <div className="row mt-1 g-2">
          {/* រូបភាព */}
          <div className="col-12 col-md-7">
            <div className="img">
              {photos.length > 0 && (
                <>
                  {" "}
                  <div className="item-mig-2">
                    {photos.length > 1 && (
                      <div className="slider-thumbs">
                        {photos.map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt={`${product.name}-thumb-${i}`}
                            className={`thumb ${i === index ? "active" : ""}`}
                            onClick={() => setIndex(i)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="show-img-dig">
                    <Link
                      to="/shop"
                      className="btn-bank NO-line"
                      aria-label="Back to shop"
                    >
                      <AiOutlineArrowLeft />
                    </Link>

                    <div
                      className="slider"
                      onMouseEnter={() => setPaused(true)}
                      onMouseLeave={() => setPaused(false)}
                      onTouchStart={onTouchStart}
                      onTouchEnd={onTouchEnd}
                    >
                      <img
                        className="slider-img"
                        src={photos[index]}
                        alt={`${product.name}-${index}`}
                      />

                      {photos.length > 1 && (
                        <>
                          <button
                            type="button"
                            className="slider-btn left"
                            onClick={prev}
                          >
                            <span>
                              <CgChevronLeft />
                            </span>
                          </button>
                          <button
                            type="button"
                            className="slider-btn right"
                            onClick={next}
                          >
                            <span>
                              <CgChevronRight />
                            </span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="item-mig-2-1">
                    {photos.length > 1 && (
                      <div className="slider-thumbs">
                        {photos.map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt={`${product.name}-thumb-${i}`}
                            className={`thumb ${i === index ? "active" : ""}`}
                            onClick={() => setIndex(i)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ព័ត៌មាន */}
          <div className="col-12 col-md-5 color-while">
            <h2>{product.name}</h2>
            <p>Brand: {product.produck}</p>
            <h2>
              <strong className="color-price">${product.total}</strong>{" "}
              {product.price && (
                <span className="line-through">${product.price}</span>
              )}{" "}
              {product.discoust && <span>-{product.discoust}%</span>}
            </h2>
            <p className="mt-3">{product.text}</p>

            <div className="option-head">
              <h5>Color</h5>
            </div>
            <div className="swatch-row">
              {product.color?.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`color-swatch ${color === c ? "active1" : ""}`}
                  style={{ backgroundColor: COLOR_MAP[c] ?? "#888" }}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
            <h5 className="mt-3">Size</h5>
            <div className="d-flex gap-2 flex-wrap">
              {product.size?.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`color-button ${size === s ? "active1" : ""}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="boss-add  mt-5">
              <button
                className="add-1  "
                type="button"
                disabled={!color || !size}
                // onClick={() => addToCart(product, { color, size })}
                onClick={() => {
                  addToCart(product, { color, size });

                  setColor("");
                  setSize(null);
                }}
              >
                <FaCartArrowDown /> <span>Add to cart</span>
              </button>
              <div className={`save-data-1-2 ${liked ? "dadf" : ""}`}>
                <button
                  type="button"
                  className="save-data-1"
                  onClick={() => toggleSave(product)}
                >
                  {liked ? <BsCalendar2HeartFill /> : <BsCalendar2Heart />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container mt-5 Spec">
        {" "}
        <h2 className="mt-5">Specifications</h2>
        {Specifications.map((e) => (
          <div className="name-3" key={e.name}>
            <div className="name-2">{e.name}</div>
            <div className="name-1">{e.item}</div>
          </div>
        ))}
        <h2 className="mt-5 color-1">Customer reviews</h2>
        <div className="comman">
          <div className="row g-3 gy-3">
            {Comit.map((e, i) => (
              <div className="col-12 col-sm-4" key={i}>
                <div className="comint">
                  <div className="comment-item">
                    <span>{e.star}</span>
                    <div>{e.text}</div>
                    <h3>{e.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        {related.length > 0 && (
          <div className="mt-5">
            <h3 className="mb-3 Spec">Related products {product.type}</h3>
            <div className="row g-3">
              {related.map((e) => (
                <div className="col-6 col-md-4 col-lg-3" key={e.id}>
                  <div className="Trending-itme-1">
                    <Link className="NO-line" to={`/product/${e.id}`}>
                      <div className="discon-1-1">
                        <div className=" sdfff-1">
                          <img
                            className="img-item-1"
                            src={e.Photo?.[0]}
                            alt={e.produck}
                            loading="lazy"
                          />
                        </div>
                        {e.discoust && (
                          <span className="discoust">-{e.discoust}%</span>
                        )}
                      </div>

                      <div className="item-1">
                        <h3 className="name">{e.produck}</h3>
                        <p className="description-1">{e.text}</p>
                        <div className="oder-1">
                          <div className="price-box-1">
                            <strong className="price-1">${e.total}</strong>{" "}
                            {e.price && (
                              <span className="old-price-1">${e.price}</span>
                            )}
                          </div>
                          <button
                            className="add-1"
                            type="button"
                            onClick={(ev) => ev.preventDefault()}
                          >
                            <FaCartArrowDown /> <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
