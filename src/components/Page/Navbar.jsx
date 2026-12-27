import { useState } from "react";
import { NavLink } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";
import Offcanvas from "react-bootstrap/Offcanvas";
import "../../CSS/Navbar.css";
import SearchBar from "./SearchBar";
//
import { BsCalendar2Heart } from "react-icons/bs";
import { BsBox2HeartFill } from "react-icons/bs";

//
import { Link } from "react-router-dom";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";

//
import { useCart } from "../../context-sava-data/CartContext.jsx";
//
const links = [
  { name: "Home", link: "/" },
  { name: "Shop", link: "/shop" },
  { name: "About", link: "/about" },
  { name: "Contact", link: "/contact" },
  { name: "FAQ", link: "/faq" },
];

const Navbar = () => {
  const { totalQty, saveQty } = useCart();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  // ... handleSearch ដូចដើម

  const handleSearch = (value) => {
    if (location.pathname === "/shop") {
      // នៅ Shop រួចហើយ: ប្តូរ search ដោយរក្សា type ផ្សេងៗ
      const next = new URLSearchParams(searchParams);
      if (value) next.set("search", value);
      else next.delete("search");
      setSearchParams(next, { replace: true });
    } else {
      // នៅទំព័រផ្សេង: ទៅ Shop ជាមួយ search
      navigate(`/shop?search=${encodeURIComponent(value)}`);
    }
  };

  return (
    <>
      <article className="al-with">
        <article className="al-with1">
          <div className="navba">
            <div className="item1">
              <div className="icon" onClick={handleShow}>
                <TiThMenu />
              </div>
              <div className="icon1">
                <TiThMenu size={24} />
              </div>
              <h1 className="navbar_title">Lumen Shop</h1>
              <div className="link-go">
                <ul className="a3 mobile-links">
                  {links.map((e) => (
                    <li className="a4" key={e.name}>
                      <NavLink
                        to={e.link}
                        end={e.link === "/"}
                        onClick={handleClose}
                        className={({ isActive }) => (isActive ? "active" : "")}
                      >
                        {e.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="item2">
              <div className="shrach">
                <SearchBar value={search} onChange={handleSearch} />
                {/* <input type="search" placeholder="Search..." /> */}
              </div>
              <div className="elemeat">
                {/* <div className="fallis">
                  <Link className="fals-cart" to="Save/product">
                    <BsCalendar2Heart />{" "}
                  </Link>
                </div> */}
                <Link className="fals fals-cart" to="Save/product">
                  {saveQty > 0 && (
                    <span className="cart-badge-1">{saveQty}</span>
                  )}

                  <div className="Save-data">
                    {/* <BsCalendar2Heart />*/}
                    <BsBox2HeartFill />
                  </div>
                </Link>
                <Link className="fals fals-cart" to="Cart/product">
                  {totalQty > 0 && (
                    <span className="cart-badge">{totalQty}</span>
                  )}

                  <div>🛒</div>
                </Link>
                <div className="profile"></div>
              </div>
            </div>
          </div>
        </article>
      </article>
      <Offcanvas
        className="offcanvas"
        show={show}
        onHide={handleClose}
        placement="start"
      >
        <div className="menu">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Lumen Shop</Offcanvas.Title>
          </Offcanvas.Header>
        </div>
        <Offcanvas.Body>
          <ul className="mobile-links">
            {links.map((e) => (
              <li key={e.name}>
                <NavLink to={e.link} onClick={handleClose}>
                  {e.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Navbar;
