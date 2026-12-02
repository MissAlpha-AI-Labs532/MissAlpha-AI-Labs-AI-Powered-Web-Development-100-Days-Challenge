
import { useState } from "react";

import {
  FiSearch,
  FiArrowUpRight,
  FiGrid
} from "react-icons/fi";

import { services } from "../data/services";
import ServiceCard from "../components/ServiceCard";

import "../styles/Services.css";

function Services() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Healthcare",
    "Consultation",
    "Online"
  ];

  const filteredServices = services.filter((service) => {

    const searchMatch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.description.toLowerCase().includes(search.toLowerCase()) ||
      service.provider.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || service.category === category;

    return searchMatch && categoryMatch;

  });

  return (
    <main className="services-page">

      {/* PAGE HERO */}

      <section className="services-hero">

        <div className="services-hero-content">

          <span className="section-label">
            <FiGrid /> EXPLORE OUR SERVICES
          </span>

          <h1>
            Find The Right
            <span> Service For You.</span>
          </h1>

          <p>
            Explore our professional services and book
            your preferred appointment in just a few clicks.
          </p>

          <a href="#all-services" className="primary-btn">
            Explore Services <FiArrowUpRight />
          </a>

        </div>

      </section>


      {/* SERVICE LISTING */}

      <section className="service-listing" id="all-services">

        <div className="listing-heading">

          <div>
            <span className="section-label">
              OUR COLLECTION
            </span>

            <h2>Available Services</h2>

            <p>
              Choose a service that matches your needs.
            </p>
          </div>

          <div className="service-count">
            {filteredServices.length} Services Found
          </div>

        </div>


        {/* SEARCH */}

        <div className="service-controls">

          <div className="service-search">
            <FiSearch />

            <input
              type="text"
              placeholder="Search services or providers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>


        {/* CATEGORY FILTER */}

        <div className="category-filters">

          {categories.map((item) => (

            <button
              key={item}
              className={
                category === item
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>

          ))}

        </div>


        {/* SERVICE CARDS */}

        <div className="service-listing-grid">

          {filteredServices.length > 0 ? (

            filteredServices.map((service, index) => (

              <div
                key={service.id}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ServiceCard service={service} />
              </div>

            ))

          ) : (

            <div className="no-services">

              <FiSearch />

              <h3>No Services Found</h3>

              <p>
                Try another search keyword or category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Services;
