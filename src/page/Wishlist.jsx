import { FaCartArrowDown } from "react-icons/fa";
import { BsHeartFill } from "react-icons/bs";
import { Link } from "react-router-dom";
import Data from "../Data/Data.js";
import { useCart } from "../context-sava-data/CartContext.jsx";
import "../CSS/Shop.css";
import "../CSS/Wishlist.css";
// icon
import { BsFillHeartbreakFill } from "react-icons/bs";

const Wishlist = () => {
  const { saved, toggleSave } = useCart();

  const items = saved
    .map((s) => Data.find((p) => p.id === s.id))
    .filter(Boolean);

  if (items.length === 0) {
    return (
      <div className="container  mt-5">
        <div className="d-flex flex-column justify-content-center align-items-center no-data color-1">
          <h1>🛒</h1>
          <h3>Your save is empty</h3>
          <Link to="/shop" className="cart-link NO-line">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="color-1">
      <div className="container">
        <h1>Wishlist</h1>

        <div className="show-products row g-3 gy-3">
          {items.length > 0 ? (
            items.map((e) => (
              <div className="col-6 col-md-4 col-lg-3" key={e.id}>
                <div className="Trending-itme-1">
                  <Link className="NO-line" to={`/product/${e.id}`}>
                    <div className="discon-1-1">
                      <figure className=" sdfff">
                        <img
                          className="img-item-1"
                          src={e.Photo?.[0]}
                          alt={e.produck}
                          loading="lazy"
                        />
                      </figure>
                      {e.discoust && (
                        <span className="discoust">-{e.discoust}%</span>
                      )}
                    </div>
                  </Link>
                  <div className="item-1">
                    <h3 className="name-1-1">{e.produck}</h3>
                    <p className="description-1">{e.text}</p>

                    <div className="oder-1-1">
                      <div className="price-box-1">
                        {" "}
                        <strong className="price-1">${e.total}</strong>{" "}
                        {e.price && (
                          <span className="old-price-1">${e.price}</span>
                        )}
                      </div>

                      {/* <button
                          className="add-1"
                          type="button"
                          onClick={(ev) => {
                            ev.preventDefault();
                            ev.stopPropagation();
                            addToCart(e, {
                              color: e.color?.[0],
                              size: e.size?.[0],
                            });
                          }}
                        >
                          <FaCartArrowDown /> <span>Add</span>
                        </button> */}

                      <button
                        type="button"
                        className="add1 mt-2"
                        onClick={() => toggleSave(e)}
                      >
                        <span className="hover hover-1">
                          <BsHeartFill />
                        </span>

                        <span className="no-hover hover-1">
                          <BsFillHeartbreakFill />
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* 
                  <button
                    type="button"
                    className="add-1 w-100 mt-1"
                    onClick={() => toggleSave(e)}
                  >
                    <BsHeartFill /> <span>Remove</span>
                  </button> */}
                </div>
              </div>
            ))
          ) : (
            <div className="fleax-data">
              <h4>No data</h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
