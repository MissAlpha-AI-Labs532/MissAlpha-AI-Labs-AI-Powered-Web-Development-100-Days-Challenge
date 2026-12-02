
import {
  FiHeart,
  FiSmile,
  FiUsers,
  FiVideo,
  FiActivity,
  FiMonitor,
  FiClock,
  FiStar,
  FiArrowUpRight
} from "react-icons/fi";

import { Link } from "react-router-dom";

import "../styles/ServiceCard.css";

const iconMap = {
  health: <FiHeart />,
  dental: <FiSmile />,
  consultation: <FiUsers />,
  online: <FiVideo />,
  fitness: <FiActivity />,
  video: <FiMonitor />
};

function ServiceCard({ service }) {
  return (
    <article className="listing-card">

      <div className="listing-card-top">

        <div className={`listing-icon ${service.color}`}>
          {iconMap[service.icon]}
        </div>

        <span className="listing-category">
          {service.category}
        </span>

      </div>

      <div className="listing-rating">
        <FiStar />
        <strong>{service.rating}</strong>
        <span>({service.reviews} reviews)</span>
      </div>

      <h3>{service.name}</h3>

      <p className="listing-description">
        {service.description}
      </p>

      <div className="listing-provider">
        <span>Service Provider</span>
        <strong>{service.provider}</strong>
      </div>

      <div className="listing-card-bottom">

        <div className="listing-price">
          <strong>₹{service.price}</strong>
          <span>
            <FiClock /> {service.duration} min
          </span>
        </div>

        <Link
          to={`/services/${service.id}`}
          className="listing-details-btn"
        >
          Details <FiArrowUpRight />
        </Link>

      </div>

    </article>
  );
}

export default ServiceCard;
