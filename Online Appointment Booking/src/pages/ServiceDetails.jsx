
import { useParams, Link } from "react-router-dom";

import {
  FiClock,
  FiStar,
  FiCheckCircle,
  FiArrowLeft,
  FiArrowUpRight,
  FiUser,
  FiCalendar
} from "react-icons/fi";

import { services } from "../data/services";

import "../styles/ServiceDetails.css";

function ServiceDetails() {

  const { id } = useParams();

  const service = services.find(
    (item) => String(item.id) === String(id)
  );

  if (!service) {
    return (
      <div className="service-not-found">

        <h2>Service Not Found</h2>

        <p>
          Sorry, the service you are looking for does not exist.
        </p>

        <Link to="/services">
          <FiArrowLeft /> Back to Services
        </Link>

      </div>
    );
  }

  return (
    <main className="details-page">

      <div className="details-container">

        <Link to="/services" className="back-services">
          <FiArrowLeft /> Back to Services
        </Link>

        <div className="details-layout">

          {/* LEFT SIDE */}

          <section className="details-main">

            <div className={`details-icon ${service.color}`}>
              <FiCalendar />
            </div>

            <span className="details-category">
              {service.category}
            </span>

            <h1>{service.name}</h1>

            <p className="details-description">
              {service.description}
            </p>

            <div className="details-rating">
              <FiStar />
              <strong>{service.rating}</strong>
              <span>({service.reviews} Reviews)</span>
            </div>

            <div className="details-divider"></div>

            <h2>About This Service</h2>

            <p className="details-about">
              Our {service.name} service is designed to
              provide a convenient and professional
              experience. Book your preferred time and
              receive personalized guidance from our provider.
            </p>

            <h2>What's Included</h2>

            <div className="details-features">

              {service.features.map((feature) => (

                <div className="details-feature" key={feature}>
                  <FiCheckCircle />
                  <span>{feature}</span>
                </div>

              ))}

            </div>

            <div className="provider-box">

              <div className="provider-avatar">
                <FiUser />
              </div>

              <div>
                <span>YOUR SERVICE PROVIDER</span>
                <h3>{service.provider}</h3>
                <p>Professional Service Provider</p>
              </div>

            </div>

          </section>

          {/* RIGHT SIDE BOOKING CARD */}

          <aside className="details-booking-card">

            <span className="booking-card-label">
              SERVICE PRICE
            </span>

            <h2>₹{service.price}</h2>

            <p>Per appointment</p>

            <div className="booking-card-divider"></div>

            <div className="booking-detail-row">
              <FiClock />
              <span>Duration</span>
              <strong>{service.duration}</strong>
            </div>

            <div className="booking-detail-row">
              <FiUser />
              <span>Provider</span>
              <strong>{service.provider}</strong>
            </div>

            <div className="booking-card-divider"></div>

            <ul className="booking-benefits">
              <li>
                <FiCheckCircle /> Easy Scheduling
              </li>

              <li>
                <FiCheckCircle /> Flexible Time Slots
              </li>

              <li>
                <FiCheckCircle /> Professional Service
              </li>
            </ul>

            {/* BOOK THIS SERVICE BUTTON */}

            <Link
              to={`/book/${service.id}`}
              className="book-service-btn"
            >
              Book This Service
              <FiArrowUpRight />
            </Link>

            <small>
              Choose your preferred date and time in the next step.
            </small>

          </aside>

        </div>

      </div>

    </main>
  );
}

export default ServiceDetails;
