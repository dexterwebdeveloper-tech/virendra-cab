import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import "./NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | National Travels</title>
        <meta
          name="description"
          content="The requested page could not be found. Return to National Travels to explore cab booking, airport transfers and outstation taxi services."
        />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <section className="nt404-section">
        <div className="nt404-circle nt404-circle-one"></div>
        <div className="nt404-circle nt404-circle-two"></div>

        <div className="nt404-container">

          <div className="nt404-logo">
            <Link to="/">
              <img
                src="/images/logo.jpg"
                alt="National Travels"
              />
            </Link>
          </div>

          <div className="nt404-badge">
            <span className="nt404-dot"></span>
            Destination Not Found
          </div>

          <div className="nt404-number">
            <span>4</span>

            <span className="nt404-zero">
              <svg
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="currentColor"
                  strokeWidth="12"
                />

                <path
                  d="M50 14C30 14 20 29 20 44C20 65 50 87 50 87C50 87 80 65 80 44C80 29 70 14 50 14Z"
                  fill="#F56620"
                  stroke="#0B1E3D"
                  strokeWidth="5"
                />

                <circle
                  cx="50"
                  cy="42"
                  r="12"
                  fill="#FFFFFF"
                />
              </svg>
            </span>

            <span>4</span>
          </div>

          <div className="nt404-line"></div>

          <h1>Looks Like You Took a Wrong Turn!</h1>

          <p className="nt404-description">
            The page you are looking for may have been
            moved, removed or is no longer available.
            Don't worry, National Travels is here to
            get your journey back on the right road.
          </p>

          <div className="nt404-buttons">

            <Link to="/" className="nt404-home-btn">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 10L12 3L21 10" />
                <path d="M5 9V21H19V9" />
                <path d="M9 21V14H15V21" />
              </svg>

              Back to Home
            </Link>

            <button
              type="button"
              className="nt404-back-btn"
              onClick={() => {
                if (window.history.state?.idx > 0) {
                  navigate(-1);
                } else {
                  navigate("/");
                }
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="M12 19L5 12L12 5" />
              </svg>

              Go Back
            </button>

          </div>

          <div className="nt404-services">
            <span>Airport Transfers</span>
            <span className="nt404-separator"></span>
            <span>Outstation Cabs</span>
            <span className="nt404-separator"></span>
            <span>One Way & Round Trip</span>
          </div>

          <p className="nt404-tagline">
            Your Journey. Our Responsibility.
          </p>

        </div>

        <div className="nt404-road">
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M-50 150 Q250 0 600 105 T1500 35"
              fill="none"
              stroke="#F56620"
              strokeWidth="78"
            />

            <path
              d="M-50 150 Q250 0 600 105 T1500 35"
              fill="none"
              stroke="#FFB703"
              strokeWidth="66"
            />

            <path
              d="M-50 150 Q250 0 600 105 T1500 35"
              fill="none"
              stroke="#08162D"
              strokeWidth="53"
            />

            <path
              d="M-50 150 Q250 0 600 105 T1500 35"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeDasharray="28 22"
            />
          </svg>
        </div>

      </section>
    </>
  );
};

export default NotFound;