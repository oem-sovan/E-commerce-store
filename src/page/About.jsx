import "../CSS/About.css";
import { MdOutlineDesignServices } from "react-icons/md";
import { RiCustomerService2Line } from "react-icons/ri";
import { FaRegCircleUser } from "react-icons/fa6";
const About = () => {
  return (
    <div>
      <div className="container mt-4 color-1">
        <p>Home / About us</p>
        <h1 className="fs- "> We make fewer, better things.</h1>

        <div class="row mt-3">
          <div class="col-12 col-md-12 col-lg-6">
            <p className="fs-4">
              Lumen began in 2025 in a small Phnom Penh studio with one
              question: why do everyday goods wear out so fast? We now work with
              a short list of makers to produce shoes, clothes and home pieces
              meant to last years.
            </p>
          </div>
          <div class="col-12 col-md-12 col-lg-6">
            <div className="disd">
              <div className="disd-1">
                <div>Mission</div>
                <div>Make quality affordable.</div>
                <div>Vision</div>
                <div>A home and wardrobe with nothing disposable.</div>
              </div>
            </div>
          </div>{" "}
          <h1 className="mt-3">Our values</h1>
        </div>
        <div class="row mt-3">
          <div class="col-12 col-md-4 col-lg-4">
            <div className="boder-values">
              <h4>Built to last</h4>
              <p className="">Materials chosen for years of use.</p>
            </div>
          </div>
          <div class="col-12 col-md-4 col-lg-4">
            <div className="boder-values">
              <h4>Fair making</h4>
              <p className="">Every partner factory is audited.</p>
            </div>
          </div>
          <div class="col-12 col-md-4 col-lg-4">
            <div className="boder-values">
              <h4>Honest pricing</h4>
              <p className="">No inflated markups or fake sales.</p>
            </div>
          </div>
        </div>
        <div class="container mt-5"></div>
        <h1>The team</h1>
        <div class="row mt-3">
          <div class="col-12 col-md-4 col-lg-4">
            <div className="boder-values-1">
              <h4>
                <FaRegCircleUser />
              </h4>
              <p className="">OEM SOVAN</p>
              <p className="">Founder</p>
            </div>
          </div>
          <div class="col-12 col-md-4 col-lg-4">
            <div className="boder-values-1">
              <h4>
                <RiCustomerService2Line />
              </h4>
              <p className="">OEM SOVAN</p>
              <p className="">Customer care</p>
            </div>
          </div>{" "}
          <div class="col-12 col-md-4 col-lg-4">
            <div className="boder-values-1">
              <h4>
                <MdOutlineDesignServices />
              </h4>
              <p className="">Ai</p>
              <p className="">Head of design</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
