import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="py-4 text-white bg-gray-900 border-top ">
      <div className="container">
        <div className="row px-4 gy-4">
          {/* Section 1 */}
          <div className="col-6 col-md-3">
            <h5>Section</h5>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">Home</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">About Explore Plus</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">Pricing</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">FAQs</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">About</a>
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="col-6 col-md-3">
            <h5>Resources</h5>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">Docs</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">Support</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">Contact</a>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="col-6 col-md-3">
            <h5>Company</h5>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">About Us</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">Careers</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-white">Blog</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-md-3">
            <h5>Subscribe</h5>
            <p>Get updates and special offers.</p>
            <form className="d-flex flex-column flex-sm-row gap-2 w-100">
              <input
                type="email"
                className="form-control"
                placeholder="Email address"
              />
              <button className="btn btn-primary" type="button">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center py-4 mt-4 border-top text-center text-sm-start">
          <p className="mb-0">© 2025 Company, Inc. All rights reserved.</p>
          <div className="d-flex gap-3 mt-3 mt-sm-0">
            <a href="#" className="text-white fs-4">
              <FaInstagram />
            </a>
            <a href="#" className="text-white fs-4">
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
