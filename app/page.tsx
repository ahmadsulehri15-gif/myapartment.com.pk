"use client";

import { useEffect, useMemo, useState } from "react";

type Project = {
  name: string;
  city: string;
  area: string;
  type: string;
  initials: string;
  tone: string;
};

const projects: Project[] = [
  {
    name: "Emaar Oceanfront",
    city: "Karachi",
    area: "DHA Phase 8",
    type: "Waterfront living",
    initials: "EO",
    tone: "ocean",
  },
  {
    name: "The Centaurus Residencia",
    city: "Islamabad",
    area: "F-8 / Jinnah Avenue",
    type: "City apartments",
    initials: "CR",
    tone: "stone",
  },
  {
    name: "Zameen Opal",
    city: "Lahore",
    area: "Pine Avenue",
    type: "Modern residences",
    initials: "ZO",
    tone: "sunset",
  },
  {
    name: "Bahria Town Apartments",
    city: "Karachi",
    area: "Bahria Town",
    type: "Community living",
    initials: "BT",
    tone: "garden",
  },
  {
    name: "Goldcrest Views",
    city: "Lahore",
    area: "DHA Phase 6",
    type: "High-rise residences",
    initials: "GV",
    tone: "blue",
  },
  {
    name: "Gulberg Greens",
    city: "Islamabad",
    area: "Islamabad Expressway",
    type: "Apartments & community",
    initials: "GG",
    tone: "olive",
  },
];

const cities = ["All cities", "Karachi", "Lahore", "Islamabad"];

function shuffle(items: Project[]) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

export default function Home() {
  const [orderedProjects, setOrderedProjects] = useState(projects);
  const [activeCity, setActiveCity] = useState("All cities");
  const [search, setSearch] = useState("");

  useEffect(() => {
    setOrderedProjects(shuffle(projects));
  }, []);

  const visibleProjects = useMemo(() => {
    const term = search.trim().toLowerCase();
    return orderedProjects.filter((project) => {
      const matchesCity =
        activeCity === "All cities" || project.city === activeCity;
      const matchesSearch =
        !term ||
        `${project.name} ${project.city} ${project.area}`
          .toLowerCase()
          .includes(term);
      return matchesCity && matchesSearch;
    });
  }, [activeCity, orderedProjects, search]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="MyApartment home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 14.5 16 5l11 9.5V27H5V14.5Z" />
              <path d="M12 27v-8h8v8M10 14h.01M16 14h.01M22 14h.01" />
            </svg>
          </span>
          <span>
            <strong>myapartment</strong>
            <small>.com.pk</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#projects">Explore projects</a>
          <a href="#about">About us</a>
        </nav>
        <a className="nav-cta" href="#projects">
          Find a home <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A better way to find home</p>
          <h1>
            Find your place
            <br />
            in <em>Pakistan.</em>
          </h1>
          <p className="hero-description">
            A thoughtful guide to apartment projects in the cities you love.
            Explore your options and picture what’s next.
          </p>
          <a className="primary-button" href="#projects">
            Explore apartments <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-note">
            <span className="note-line" />
            <span>Made for finding a place to call yours.</span>
          </div>
        </div>
        <div className="hero-art" role="img" aria-label="Illustration of modern city apartments">
          <div className="sun" />
          <div className="art-label">A city of possibilities</div>
          <div className="building building-back">
            <i /><i /><i /><i /><i /><i />
          </div>
          <div className="building building-front">
            <div className="building-roof" />
            <i /><i /><i /><i /><i /><i /><i /><i />
          </div>
          <div className="building building-side">
            <i /><i /><i /><i /><i /><i />
          </div>
          <div className="art-ground" />
          <div className="art-caption"><span>01</span> YOUR NEXT CHAPTER</div>
        </div>
        <div className="hero-index">01 — 03</div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> A place to begin</p>
            <h2>Explore apartment<br />projects.</h2>
          </div>
          <p className="section-intro">
            From the coast to the capital, discover places shaping city life
            across Pakistan.
          </p>
        </div>

        <div className="project-controls">
          <div className="city-tabs" aria-label="Filter projects by city">
            {cities.map((city) => (
              <button
                className={activeCity === city ? "city-tab active" : "city-tab"}
                key={city}
                onClick={() => setActiveCity(city)}
                type="button"
              >
                {city}
              </button>
            ))}
          </div>
          <label className="search-box">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="8.8" cy="8.8" r="5.8" />
              <path d="m13 13 4 4" />
            </svg>
            <input
              aria-label="Search projects or areas"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects or areas"
              type="search"
              value={search}
            />
          </label>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className="project-card" key={project.name}>
              <div className={`project-art ${project.tone}`}>
                <span className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="mini-building">
                  <span /><span /><span /><span /><span /><span />
                </div>
                <span className="project-initials">{project.initials}</span>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </div>
              <div className="project-info">
                <div>
                  <p>{project.city} <span>·</span> {project.area}</p>
                  <h3>{project.name}</h3>
                </div>
                <span className="project-type">{project.type}</span>
              </div>
            </article>
          ))}
          {visibleProjects.length === 0 && (
            <p className="empty-state">No projects match that search. Try another city or area.</p>
          )}
        </div>
        <p className="listing-note">
          Project information is a starting point for your own research.
          Availability and details may change.
        </p>
      </section>

      <footer id="about">
        <a className="brand footer-brand" href="#" aria-label="MyApartment home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 14.5 16 5l11 9.5V27H5V14.5Z" />
              <path d="M12 27v-8h8v8M10 14h.01M16 14h.01M22 14h.01" />
            </svg>
          </span>
          <span><strong>myapartment</strong><small>.com.pk</small></span>
        </a>
        <p>Find a place that feels like yours.</p>
        <span className="copyright">© 2026 MyApartment.com.pk</span>
      </footer>
    </main>
  );
}
