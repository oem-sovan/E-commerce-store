// import React, { useState, useEffect, useRef } from "react";
import { useState, useEffect, useRef } from "react";
import Data from "../Data/Data.js";
import "../CSS/Shop.css";
// icon
import { FaCartArrowDown } from "react-icons/fa";
//
import { Link } from "react-router-dom";
//
import SearchBar from "../components/Page/SearchBar.jsx";
//
import { useSearchParams } from "react-router-dom";
//
const Brands = [
  { name: "All" },
  { name: "lv" },
  { name: "Gucci" },
  { name: "nike" },
  { name: "adidas" },
  { name: "ralphlauren" },
  { name: "h&m" },
  { name: "Uniqlo" },
  { name: "lululemon" },
  { name: "Hermes" },
  { name: "levis" },
  { name: "zara" },
  { name: "timberland" },
  { name: "burberry" },
  { name: "Birkenstock" },
  { name: "converse" },
];
const Item = [
  { type: "hat" },
  { type: "shoes" },
  { type: "shirt" },
  { type: "skirt" },
  { type: "jeans" },
  { type: "slouchy" },
];
const Shop = () => {
  //seach bar
  const [searchParams, setSearchParams] = useSearchParams();
  const typeFromUrl = searchParams.get("type");
  const search = searchParams.get("search") || "";

  const handleSearch = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set("search", value);
    else next.delete("search");
    setSearchParams(next, { replace: true });
  };

  // selectedBrand

  // typeFromUrl យក Category ពី URL។
  // toLowerCase()ប្រើសម្រាប់បម្លែងអក្សរទៅជាអក្សរតូចទាំងអស់។
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedTypes, setSelectedTypes] = useState(
    typeFromUrl ? [typeFromUrl.toLowerCase()] : [],
  );
  // [typeFromUrl.toLowerCase()] ដាក់តម្លៃក្នុង Array។

  // ហេតុអ្វីត្រូវដាក់ក្នុង []?
  // ព្រោះ selectedTypes ត្រូវរក្សាទុក Category ច្រើន។

  const toggleType = (type) => {
    setSelectedTypes(
      (prev) =>
        prev.includes(type)
          ? prev.filter((t) => t !== type) //ប្រើសម្រាប់លុប Category ដែល User បានជ្រើសរើសចេញ។
          : [...prev, type], //Spread Operator ដើម្បីចម្លងទិន្នន័យចាស់ ហើយបន្ថែម Category ថ្មី។
    );
  };
  // ////////////////////////////////////////////////////////////////////
  // const New_data_filter = Data.filter((item) => {
  //   const brandFilter =
  //     selectedBrand === "All" ||
  //     item.produck?.toLowerCase() === selectedBrand.toLowerCase();

  //   // const typeFilter =
  //   //   selectedTypes.length === 0 ||
  //   //   selectedTypes.includes(item.type?.toLowerCase());

  //   // const searchFilter =
  //   //   search.trim() === "" ||
  //   //   item.name?.toLowerCase().includes(search.trim().toLowerCase()) ||
  //   //   item.type?.toLowerCase().includes(search.trim().toLowerCase()) ||
  //   //   item.produck?.toLowerCase().includes(search.trim().toLowerCase());
  //   const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  //   const typeFilter =
  //     selectedTypes.length === 0 ||
  //     selectedTypes.includes(item.type?.toLowerCase());

  //   // ដាក់ name + ម៉ាក + type បញ្ចូលគ្នា ហើយពាក្យនីមួយៗត្រូវមានក្នុងនោះ
  //   const haystack = `${item.name} ${item.produck} ${item.type}`.toLowerCase();
  //   const searchFilter = words.every((w) => haystack.includes(w));

  //   return brandFilter && typeFilter && searchFilter;
  // });

  // ធ្វើឲ្យ filter ប្តូរ ពេល URL ប្តូរ (ឧ. ចុចពី Home ពេលនៅ Shop រួចហើយ)
  const words = search.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const New_data_filter = Data.filter((item) => {
    // Brand Filter
    const brandFilter =
      selectedBrand === "All" ||
      item.produck?.toLowerCase() === selectedBrand.toLowerCase();

    // Category Filter
    const typeFilter =
      selectedTypes.length === 0 ||
      selectedTypes.includes(item.type?.toLowerCase());

    // Search Filter
    const haystack = `${item.name} ${item.produck} ${item.type}`.toLowerCase();

    const searchFilter = words.every((w) => haystack.includes(w));

    // ⭐ Search មាន Priority ខ្ពស់ជាង Filter ទាំងអស់
    if (words.length > 0) {
      return searchFilter;
    }

    return brandFilter && typeFilter;
  });

  useEffect(() => {
    setSelectedTypes(typeFromUrl ? [typeFromUrl.toLowerCase()] : []);
  }, [typeFromUrl]);

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 30, behavior: "smooth" });
  }, [selectedBrand, selectedTypes]);
  // mobile only
  const [showSearch, setShowSearch] = useState(true);
  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return; // មិនខ្វល់ការរំកិលតិចតួច
      setShowSearch(y < lastY || y < 60); // ឡើង ឬនៅជិតលើ = បង្ហាញ
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <section className="home">
        <h4 className="display-modile">Home / Shop</h4>
        <h2 className="asdf-1">All products</h2>{" "}
        <div className={`search-wrap mobile-only ${showSearch ? "" : "hide"}`}>
          <SearchBar value={search} onChange={handleSearch} />
        </div>
        <div className="container mt-2">
          <div className="row">
            <div className="col-12 col-lg-2 spacs-box ">
              <div className="seles-item">
                <section className="display-modile">
                  {" "}
                  <h2>Category</h2>{" "}
                  {Item.map((cat) => (
                    <div className="checkbox-wrapper" key={cat.type}>
                      <label className="filter-option">
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(cat.type)}
                          onChange={() => toggleType(cat.type)}
                        />

                        <svg viewBox="0 0 64 64" height="2em" width="2em">
                          <path
                            d="M 0 16 V 56 A 8 8 90 0 0 8 64 H 56 A 8 8 90 0 0 64 56 V 8 A 8 8 90 0 0 56 0 H 8 A 8 8 90 0 0 0 8 V 16 L 32 48 L 64 16 V 8 A 8 8 90 0 0 56 0 H 8 A 8 8 90 0 0 0 8 V 56 A 8 8 90 0 0 8 64 H 56 A 8 8 90 0 0 64 56 V 16"
                            pathLength="575.0541381835938"
                            className="path"
                          />
                        </svg>

                        <span className="title">{cat.type}</span>
                      </label>
                    </div>
                  ))}
                  <h2>Brand</h2>
                  {Brands.map((brand, index) => (
                    <div className="checkbox-wrapper" key={index}>
                      <label className="filter-option">
                        <input
                          type="radio"
                          name="brand"
                          value={brand.name}
                          checked={selectedBrand === brand.name}
                          onChange={(e) => setSelectedBrand(e.target.value)}
                        />

                        <svg viewBox="0 0 64 64" height="2em" width="2em">
                          <path
                            d="M 0 16 V 56 A 8 8 90 0 0 8 64 H 56 A 8 8 90 0 0 64 56 V 8 A 8 8 90 0 0 56 0 H 8 A 8 8 90 0 0 0 8 V 16 L 32 48 L 64 16 V 8 A 8 8 90 0 0 56 0 H 8 A 8 8 90 0 0 0 8 V 56 A 8 8 90 0 0 8 64 H 56 A 8 8 90 0 0 64 56 V 16"
                            pathLength="575.0541381835938"
                            className="path"
                          />
                        </svg>

                        <span className="title">{brand.name}</span>
                      </label>
                    </div>
                  ))}
                </section>
                {/*  modlie */}{" "}
                <section className="filter-box">
                  {" "}
                  <div className="filter-label">Categories</div>
                  <div className="filter-row">
                    {Item.map((cat) => (
                      <button
                        key={cat.type}
                        type="button"
                        className={`pill ${selectedTypes.includes(cat.type) ? "active" : ""}`}
                        onClick={() => toggleType(cat.type)}
                        aria-pressed={selectedTypes.includes(cat.type)}
                      >
                        {cat.type}
                      </button>
                    ))}
                  </div>
                  <div className="filter-label">Brands</div>
                  <div className="filter-row1">
                    {Brands.map((brand) => (
                      <button
                        key={brand.name}
                        type="button"
                        className={`pill-brand  pill ${
                          selectedBrand.toLowerCase() ===
                          brand.name.toLowerCase()
                            ? "active"
                            : ""
                        }`}
                        onClick={() => setSelectedBrand(brand.name)}
                      >
                        {brand.name}
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            </div>
            {/* <hr /> */}
            <div className="col-12 col-lg-10 spacs-box  ">
              <div className="show-products row g-3 gy-3 ">
                {New_data_filter.length > 0 ? (
                  New_data_filter.map((e) => (
                    <div className="col-6 col-md-4 col-lg-3" key={e.id}>
                      <div className="Trending-itme-1">
                        <Link className="NO-line" to={`/product/${e.id}`}>
                          {/* Product Image */}
                          <div className="discon-1-1">
                            <figure className="hover-gallery sdfff">
                              {e.Photo?.map((img, i) => (
                                <img
                                  className="img-item-1"
                                  key={i}
                                  src={img}
                                  alt={`${e.produck}-${i}`}
                                  loading="lazy"
                                />
                              ))}
                            </figure>

                            {/* Discount */}
                            {e.discoust && (
                              <span className="discoust">-{e.discoust}%</span>
                            )}
                          </div>

                          {/* Product Information */}
                          <div className="item-1">
                            <h3 className="name">{e.produck}</h3>
                            <div className="height-1">
                              <p className="description-1">{e.text}</p>
                            </div>

                            {/* desktop */}
                            <div className="oder-1 not-modile">
                              <div className="price-box-1">
                                <strong className="price-1">${e.total}</strong>{" "}
                                {e.price && (
                                  <span className="old-price-1">
                                    ${e.price}
                                  </span>
                                )}
                              </div>
                              <button className="add-1" type="button">
                                <FaCartArrowDown /> <span>Add</span>
                              </button>
                            </div>

                            {/* mobile */}
                            <div className="oder-1 modile">
                              <div className="price-box-1">
                                <strong className="price-1"> ${e.total}</strong>{" "}
                                {e.price && (
                                  <span className="old-price-1">
                                    ${e.price}
                                  </span>
                                )}
                              </div>
                              <button className="add-1" type="button">
                                <FaCartArrowDown /> <span>Add</span>
                              </button>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="fleax-data ">
                    <h4>No data</h4>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;
