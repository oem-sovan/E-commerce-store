import React from "react";
import "../CSS/Contact.css";
import { FaTelegramPlane } from "react-icons/fa";

import { FaTiktok } from "react-icons/fa";

import { BsInstagram } from "react-icons/bs";

import { FaFacebookF } from "react-icons/fa";

const FORM_URL = "https://formsubmit.co/oemsovanml@gmail.com";

const fields = [
  { type: "text", name: "name", placeholder: "Enter your full name..." },
  { type: "email", name: "email", placeholder: "Enter your email address..." },
  { type: "text", name: "subject", placeholder: "Enter your subject..." },
];

const Contact = () => {
  return (
    <section className="contact-page">
      <div className="container contact-container">
        {/* Header */}
        <div className="contact-header">
          <p className="contact-breadcrumb">Home Contact us</p>

          <h1 className="contact-title">Contact Us</h1>

          <p className="contact-description">
            Have a question or project in mind? We'd love to hear from you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="row g-4 contact-row">
          {/* Contact Information */}
          <div className="col-12 col-lg-6">
            <div className="contact-info-card">
              <div className="contact-info-heading">
                <span className="contact-subtitle">GET IN TOUCH</span>
                <h2>Let's Talk Together</h2>
                <p>
                  Feel free to contact me anytime. I'm always ready to discuss
                  new projects and creative ideas.
                </p>
              </div>

              <div className="contact-info-list">
                <a
                  href="mailto:oemsovanml@gmail.com"
                  className="contact-info-item"
                >
                  <span className="contact-icon">📧</span>
                  <div>
                    <small>Email</small>
                    <p>oemsovanml@gmail.com</p>
                  </div>
                </a>

                <a href="tel:+85566475611" className="contact-info-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <small>Phone</small>
                    <p>+855 664 756 11</p>
                  </div>
                </a>

                <div className="contact-info-item">
                  <span className="contact-icon">📍</span>
                  <div>
                    <small>Location</small>
                    <p>12 Street 51, Phnom Penh, Cambodia</p>
                  </div>
                </div>
              </div>

              <div className="dis mt-4 fs-3">
                <div className="itemq">
                  <samp>
                    <FaTelegramPlane />
                  </samp>
                  <span>Telegram</span>
                </div>
                <div className="itemq">
                  <samp>
                    <FaTiktok />
                  </samp>
                  <span>Tik tok</span>
                </div>
                <div className="itemq">
                  <samp>
                    <BsInstagram />
                  </samp>
                  <span>Instagram </span>
                </div>
                <div className="itemq">
                  <samp>
                    <FaFacebookF />
                  </samp>
                  <span>Facebook</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="contact-form-card">
              <div className="contact-form-heading">
                <span className="contact-subtitle">SEND MESSAGE</span>
                <h2>Send Me a Message</h2>
                <p>
                  Fill out the form below and I'll get back to you as soon as
                  possible.
                </p>
              </div>

              <form className="contact-form" action={FORM_URL} method="POST">
                {fields.map((f) => (
                  <input
                    key={f.name}
                    {...f}
                    className="contact-input"
                    required
                  />
                ))}

                <textarea
                  className="contact-textarea"
                  name="message"
                  placeholder="Write your message here..."
                  required
                />

                <input type="hidden" name="_captcha" value="false" />

                <input
                  type="hidden"
                  name="_subject"
                  value="New Contact Form Message"
                />

                <input
                  type="hidden"
                  name="_next"
                  value={`${window.location.origin}/contact`}
                />

                <button type="submit" className="contact-submit-btn">
                  <span>Send Message</span>
                  <span className="contact-arrow">→</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
