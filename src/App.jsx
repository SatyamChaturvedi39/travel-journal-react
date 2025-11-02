import React from "react";
import TravelCard from "./components/TravelCard";
import "./App.css";

const cards = [
  {
    title: "Mount Fuji",
    location: "Japan",
    maps: "https://www.google.com/maps?q=mount+fuji",
    img: "https://scrimba.com/links/travel-journal-japan-image-url",
    date: "12 Jan, 2021 - 24 Jan, 2021",
    description:
      "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). It is the single most popular tourist site in Japan, for both Japanese and foreign tourists.",
  },
  {
    title: "Sydney Opera House",
    location: "Australia",
    maps: "https://www.google.com/maps?q=sydney+opera+house",
    img: "https://scrimba.com/links/travel-journal-australia-image-url",
    date: "27 May, 2021 - 8 Jun, 2021",
    description:
      "The Sydney Opera House is a multi-venue performing arts centre. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings.",
  },
  {
    title: "Geirangerfjord",
    location: "Norway",
    maps: "https://www.google.com/maps?q=Geirangerfjord",
    img: "https://scrimba.com/links/travel-journal-norway-image-url",
    date: "01 Oct, 2021 - 18 Nov, 2021",
    description:
      "The Geiranger Fjord is located in the Sunnmøre region of Møre og Romsdal county, Norway. It is one of the most beautiful fjords in the world.",
  },
];

export default function App() {
  return (
    <div className="page-bg">
      <div className="outer-frame">
        <div className="panel">
          <header className="panel-header">
            <div className="header-inner">
              <div className="logo">
                <span className="logo-circle"><i className="fa-solid fa-globe"></i></span>
              </div>
              <div className="header-text">my travel journal.</div>
            </div>
          </header>

          <main className="panel-body">
            {cards.map((c) => (
              <TravelCard key={c.title} {...c} />
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}