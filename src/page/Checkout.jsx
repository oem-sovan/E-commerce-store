import { useState } from "react";
import "../CSS/Checkout.css";
import { useCart } from "../context-sava-data/CartContext";
// icon
import { VscCloseCompact } from "react-icons/vsc";
import { VscClose } from "react-icons/vsc";

import { FcCheckmark } from "react-icons/fc";
//

import { useNavigate } from "react-router-dom";
//
const Checkout = () => {
  const { cart, totalPrice, increaseQty, decreaseQty, deleteItem, clearCart } =
    useCart();
  const [ShowCart, setShowCart] = useState(false);
  //
  const navigate = useNavigate();

  function Popup() {
    setShowCart(true);
  }

  function Popup_not() {
    setShowCart(false);
    navigate("/shop");
    clearCart();
  }
  function Popup_not_side(e) {
    if (e.target === e.currentTarget) {
      setShowCart(false);
      clearCart();
      navigate("/shop");
    }
  }
  function handleClearCart() {
    Popup_not();
    clearCart();
    navigate("/shop");
  }
  return (
    <div className="">
      <div className="container mt-3 color-1">
        <div className="fs-4">Home / Cart / Checkout</div>
        <h2>Checkout</h2>
        <p>Customer information</p>
        <div className="row mt-1 g-2">
          {/* រូបភាព */}
          <div className="col-12 col-md-12 col-lg-7">
            <form className="asdfaa">
              <div className="form-group">
                <div className="sld">
                  <label for="fname">First name</label>
                  <input type="text" />
                </div>
                <div className="sld">
                  <label for="fname">Phone Numder</label>
                  <input type="number" />
                </div>
                <div className="sld">
                  <label for="fname">Address</label>
                  <input type="text" />
                </div>
                <div className="sld">
                  <label for="fname">Transportation Services</label>
                  <select
                    defaultValue="Transportation Services"
                    className="select"
                  >
                    <option disabled={true}>Transportation Services</option>

                    <option>J&T</option>
                    <option>FVG</option>
                    <option>YEB</option>
                  </select>
                </div>
              </div>
            </form>
          </div>

          {/* ព័ត៌មាន */}
          <div className="col-12 col-md-12 col-lg-5 color-while">
            {/* <h1>sdfsfasfafasdf</h1>*/}
            <div className="contern container">
              <h4>Order summary</h4>
              {cart.map((item) => (
                <div className="display_p">
                  <div className="cart-name-1">
                    <span>{item.name}</span>

                    <VscClose />

                    <span> {item.qty}</span>
                  </div>

                  <div className="">${(item.price * item.qty).toFixed(2)}</div>
                </div>
              ))}
              <div className="input_discoun">
                <input
                  placeholder="Discount code "
                  className="adfc"
                  type="text"
                />
                <button className="btn-1">apply</button>
              </div>{" "}
              <div className="cart-name-2">
                <div>Discount</div> <div>$-0.00</div>
              </div>{" "}
              <div className="cart-name-2  boderd">
                <div>Subtotal</div> <div>${(totalPrice + 2).toFixed(2)}</div>
              </div>
              <div className="addf " onClick={Popup}>
                <div className="dcdcd">place order</div>
              </div>
              {ShowCart && (
                <div className="cart-popup" onClick={Popup_not_side}>
                  <div className="popup">
                    <span className="exit" onClick={handleClearCart}>
                      <VscCloseCompact />
                    </span>
                    <div className="bg">
                      <span className="cart-name-suw">
                        <span className="cot">
                          <FcCheckmark />
                        </span>
                      </span>
                    </div>{" "}
                    <h2 className="dvds">Thank you for your order</h2>
                    <p className="dvds">We’ve emailed your confirmation.</p>
                    {cart.map((item) => (
                      <div className="display_p-1">
                        <div className="cart-name-1">
                          <span>{item.name}</span>

                          <VscClose />

                          <span> {item.qty}</span>
                        </div>

                        <div className="">
                          ${(item.price * item.qty).toFixed(2)}
                        </div>
                      </div>
                    ))}
                    <div className="addfd"></div>
                    <h3 className="cart-name-2  boderd-1">
                      <div>Subtotal</div>{" "}
                      <div>${(totalPrice + 2).toFixed(2)}</div>
                    </h3>
                    <button className="dvds-1" onClick={Popup_not}>
                      <span>continue shopping</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
