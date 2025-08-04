import React, { useState, useEffect } from "react";
import "./Event.css";

const events = [
  {
    title: "AI & Digital Transformation Summit",
    description: "Join global experts and innovators to discuss the future of AI and its impact on industries worldwide.",
    images: [
      "https://media.licdn.com/dms/image/v2/D5622AQE-z3WFdQySEw/feedshare-shrink_800/B56ZcRQ4TrHoAg-/0/1748341351648?e=1756944000&v=beta&t=5tZmedyyaj0Iv0ku2Bh0aC15K42YtWEkWsXbMW3UCMw",
      "https://media.licdn.com/dms/image/v2/D5622AQFXLmvPhNR4Ig/feedshare-shrink_2048_1536/B56ZcRQ4TpHwAo-/0/1748341353220?e=1756944000&v=beta&t=xHB-Sh-d-Ad5zebeIlsf6TYi8GVrxxDl9k43_G9A0CM",
      "https://media.licdn.com/dms/image/v2/D5622AQGUKNBs5xF4GA/feedshare-shrink_2048_1536/B56ZcRQ4TxGoAs-/0/1748341355105?e=1756944000&v=beta&t=GwoVyeuKDcMo1D92wnn5EIsNAGGeQMMnM1CBX_jfx9U"
    ]
  },
  {
    title: "Quantum Computing Workshop",
    description: "Hands-on sessions exploring the fundamentals and real-world applications of quantum computing.",
    images: [
      "https://media.licdn.com/dms/image/v2/D5622AQEex-fhh9Gntg/feedshare-shrink_2048_1536/B56ZeB0AphHQAw-/0/1750229585543?e=1756944000&v=beta&t=4k4nheljgC3mX8h7OdD3AsMvbSziauhzxte_vyF_28Y",
      "https://media.licdn.com/dms/image/v2/D5622AQEl8HANtFAtYw/feedshare-shrink_2048_1536/B56ZeB0ApiGoAw-/0/1750229586903?e=1756944000&v=beta&t=sP3I95kgU2NC_RM4U6CkTkds_Nn_asArxUjBDbm7Q2s",
      "https://media.licdn.com/dms/image/v2/D5622AQF4pZHNRUyzJg/feedshare-shrink_2048_1536/B56ZeB0ApqHQAs-/0/1750229585932?e=1756944000&v=beta&t=0TuCfQf0VfHUYslsY4yvBSlCEQwZgO5SobDQ_Ma7GFo"
    ]
  },
  {
    title: "Healthcare AI Conference",
    description: "Exploring AI-driven solutions for revolutionizing healthcare systems and patient care.",
    images: [
      "https://media.licdn.com/dms/image/v2/D5622AQHjfg_s0oZL0g/feedshare-shrink_2048_1536/B56Zf5ydexHUAo-/0/1752242446131?e=1756944000&v=beta&t=wsRZFhLzt7ZFENMk1tYmn1-PzPej2-zHums9GUQCOR0",
      "https://media.licdn.com/dms/image/v2/D5622AQHKYh0z1oqBsg/feedshare-shrink_2048_1536/B56Zf5ydfjHcA4-/0/1752242446606?e=1756944000&v=beta&t=C8EYMIEN6srJtJkfgFqHlQvvnCAyMEUXa9YxhD-SITo",
      "https://media.licdn.com/dms/image/v2/D5622AQHKYh0z1oqBsg/feedshare-shrink_2048_1536/B56Zf5ydfjHcA4-/0/1752242446606?e=1756944000&v=beta&t=C8EYMIEN6srJtJkfgFqHlQvvnCAyMEUXa9YxhD-SITo"
    ]
  }
];

function EventCard({ event }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000); // Change image every 3 seconds
    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === event.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? event.images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="event-card">
      <div className="slider-container">
        <img
          src={event.images[currentIndex]}
          alt={event.title}
          className="slider-image"
        />
        <button className="prev-btn" onClick={prevSlide}>
          ❮
        </button>
        <button className="next-btn" onClick={nextSlide}>
          ❯
        </button>
      </div>
      <div className="event-info">
        <h3>{event.title}</h3>
        <p>{event.description}</p>
      </div>
    </div>
  );
}

function EventSection() {
  return (
    <section className="event-section">
      <h2 className="event-title">Events</h2>
      <div className="event-grid">
        {events.map((event, index) => (
          <EventCard key={index} event={event} />
        ))}
      </div>
    </section>
  );
}

export default EventSection;
