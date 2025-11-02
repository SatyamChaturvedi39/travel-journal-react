import React from "react";

export default function TravelCard({ img, location, maps, title, date, description }) {
  return (
    <article className="travel-card">
      <img className="card-image" src={img} alt={title} />

      <div className="card-content">
        <div className="location-row">
          <i className="fa-solid fa-map-pin map-pin" aria-hidden="true"></i>
          <span className="loc-label">{location.toUpperCase()}</span>
          <a className="maps-link" href={maps} target="_blank" rel="noopener noreferrer">View on Google Maps</a>
        </div>

        <h2 className="card-title">{title}</h2>
        <p className="card-date">{date}</p>
        <p className="card-desc">{description}</p>
      </div>
    </article>
  );
}