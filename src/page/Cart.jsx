import { Link } from "react-router-dom";
import { useCart } from "../context-sava-data/CartContext";
import "../CSS/Cart.css";
import { FaTrashAlt } from "react-icons/fa";
import { COLOR_MAP } from "../Data/Data";
// const  COLOR_MAP
// import { Outlet } from "react-router-dom";
//
import { Outlet, useLocation } from "react-router-dom";
//
const Cart = () => {
  const { cart, totalPrice, increaseQty, decreaseQty, deleteItem, clearCart } =
    useCart();
  // const location = useLocation();

  // if (location.pathname === "/cart/product/checkout") {
  //   return <Outlet />;
  // }

  if (cart.length === 0) {
    return (
      <div className="container  mt-5">
        <div className="d-flex flex-column justify-content-center align-items-center no-data color-1">
          <h1>🛒</h1>
          <h3>Your cart is empty</h3>
          <Link to="/shop" className="cart-link NO-line">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container  color-1">
      {" "}
      <p className="color-1">Home / Cart</p>{" "}
      <div className="d-flex justify-content-between">
        <h2 className="color-1">Cart</h2>
        <button className="cart-clear" onClick={clearCart}>
          Clear all
        </button>
      </div>
      <div className="row mt-1 g-2">
        <div className="col-12 col-md-12 col-lg-8">
          {" "}
          {cart.map((item) => (
            <div className="cart-item color-1" key={item.key}>
              <div className="cart-item-1 ">
                <img className="cart-img" src={item.img} alt={item.name} />

                <div className="cart-info-1">
                  <div className="cart-brand">Brand : {item.brand}</div>
                  <div className="cart-name">Produck : {item.name}</div>
                  <div className="cart-price">
                    Price$ : {item.price.toFixed(2)}
                  </div>
                </div>

                {/* mobile  */}
                <div className="cart-info cart-info1">
                  <div className="cart-info">
                    {" "}
                    <div className="cart-opt">
                      {" "}
                      <div className="cart-brand">Brand : {item.brand}</div>
                      {item.color && (
                        <div className="swatch-row">
                          <span>Color:</span>
                          <button
                            type="button"
                            title={item.color}
                            aria-label={`Selected color: ${item.color}`}
                            className="color-swatch "
                            style={{
                              backgroundColor: COLOR_MAP[item.color] ?? "#888",
                            }}
                          />
                        </div>
                      )}
                      {item.size && <span>Size: {item.size}</span>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="cart-info cart-info2">
                <div className="cart-info">
                  {" "}
                  <div className="cart-brand1">Brand : {item.brand}</div>
                  <div className="cart-opt">
                    {item.color && (
                      <div className="swatch-row">
                        <span>Color:</span>
                        <button
                          type="button"
                          title={item.color}
                          aria-label={`Selected color: ${item.color}`}
                          className="color-swatch "
                          style={{
                            backgroundColor: COLOR_MAP[item.color] ?? "#888",
                          }}
                        />
                      </div>
                    )}

                    {item.size && <span>Size: {item.size}</span>}
                  </div>
                </div>
              </div>

              <div className="cart-side">
                <div className="cart-qty">
                  <button type="button" onClick={() => decreaseQty(item.key)}>
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" onClick={() => increaseQty(item.key)}>
                    +
                  </button>
                </div>
                <div className="cart-line">
                  ${(item.price * item.qty).toFixed(2)}
                </div>
                <button
                  type="button"
                  className="cart-del"
                  onClick={() => deleteItem(item.key)}
                >
                  <FaTrashAlt />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="col-12 col-md-12 col-lg-4">
          <div className="cart-item-2 fs-4 color-1">
            <h3>Order summary</h3>
            <div className="Sumlotal">
              <div>Subtotal</div>
              <div>${totalPrice.toFixed(2)}</div>
            </div>

            <div className="Sumlotal">
              <div>Discount</div>
              <div>$ 0.00</div>
            </div>
            <div className="Sumlotal ling">
              <div>Shipping</div>
              <div>+2</div>
            </div>
            <div className="Sumlotal">
              <div>Total</div>
              <div>${(totalPrice + 2).toFixed(2)}</div>
            </div>
            <div className="addf">
              <Link
                to="/cart/product/checkout"
                className="asdf NO-line color-1"
              >
                Proceed to checkout
              </Link>
            </div>
          </div>
        </div>
      </div>{" "}
      <Outlet />
    </div>
  );
};

export default Cart;
