import "../../CSS/Footer.css";
import LocationMap from "../Map";

const Customer_Care = [
  { name: "Lumen" },
  { name: "Lumen1" },
  { name: "Lumen2" },
  { name: "Lumen3" },
  { name: "Lumen4" },
];

const Help = [{ name: "FAQ" }, { name: "Contact" }, { name: "Retact" }];

const Company = [
  { name: "About" },
  { name: "My account" },
  { name: "Wishlist" },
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
              <div key={index}>{item.name}</div>
            ))}
          </div>

          <div className="fers">
            <h3>Help</h3>
            {Help.map((item, index) => (
              <div key={index}>{item.name}</div>
            ))}
          </div>

          <div className="fers">
            <h3>Company</h3>
            {Company.map((item, index) => (
              <div key={index}>{item.name}</div>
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
