import "../../CSS/Footer.css";
import LocationMap from "../Map";
import { Link } from "react-router-dom";

const Customer_Care = [
  { name: "Lumen", path: "/" },
  { name: "New Arrivals", path: "/shop" },
  { name: "Best Sellers", path: "/shop" },
  { name: "Products", path: "/shop" },
  { name: "Offers", path: "/shop" },
];

const Help = [
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
  { name: "Return Policy", path: "/return" },
];

const Company = [
  { name: "About", path: "/about" },
  { name: "My Account", path: "/profile" },
  { name: "Wishlist", path: "/wishlist" },
];

const Footer = () => {
  return (
    <footer className="dsq">
      <section className="df">
        <div className="df1">
          <h1 className="colorname">Lumen</h1>
          <p className="our">Everyday goods, made well.</p>
        </div>

        <section className="flex-foorter">
          <div className="fers">
            <h3>Customer Care</h3>
            {Customer_Care.map((item, index) => (
              <Link className="NO-line color-1" to={item.path} key={index}>
                {item.name}
              </Link>
            ))}
          </div>

          <div className="fers">
            <h3>Help</h3>
            {Help.map((item, index) => (
              <Link className="NO-line color-1" to={item.path} key={index}>
                {item.name}
              </Link>
            ))}
          </div>

          <div className="fers">
            <h3>Company</h3>
            {Company.map((item, index) => (
              <Link className="NO-line color-1" to={item.path} key={index}>
                {item.name}
              </Link>
            ))}
          </div>

          <div className="fers1">
            <h3>Our Location</h3>

            <a
              href="https://www.google.com/maps/search/?api=1&query=11.569258,104.919993"
              target="_blank"
              rel="noopener noreferrer"
              className="map-link"
            >
              View on Google Maps ↗
            </a>

            <div>
              <LocationMap />
            </div>
          </div>
        </section>
      </section>

      <div className="footer-bottom">© 2026 Lumen. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
