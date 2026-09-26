"use client";

import { useMemo, useState } from "react";

const people = [
  { initials: "AM", name: "Alex Morgan, DDS", role: "General Dentist", specialty: "General", practice: "Morgan Dental Studio", location: "SoHo, Manhattan", bio: "Restorative and cosmetic dentistry with a focus on collaborative patient care." },
  { initials: "SC", name: "Sofia Chen, DDS", role: "Orthodontist", specialty: "Ortho", practice: "Chen Orthodontics", location: "Flatiron, Manhattan", bio: "Orthodontics, aligner therapy, and interdisciplinary treatment planning." },
  { initials: "DR", name: "Daniel Rivera, DMD", role: "Periodontist", specialty: "Perio", practice: "Rivera Perio NYC", location: "Upper East Side", bio: "Periodontal therapy, implants, and collaborative specialty care." },
  { initials: "MP", name: "Maya Patel, DDS", role: "Endodontist", specialty: "Endo", practice: "Manhattan Endodontics", location: "Midtown East", bio: "Endodontic diagnosis and treatment with an emphasis on efficient referrals." },
  { initials: "JL", name: "Jordan Lee, RDH", role: "Dental Hygienist", specialty: "Hygiene", practice: "Available for select days", location: "Brooklyn + Manhattan", bio: "Patient-centered preventive care and periodontal maintenance." },
  { initials: "NA", name: "Nina Ahmed", role: "Dental Assistant", specialty: "Assistants", practice: "Open to opportunities", location: "Queens + Manhattan", bio: "Chairside assisting experience across general and specialty practices." },
  { initials: "OB", name: "Olivia Bennett, DDS", role: "Oral & Maxillofacial Surgeon", specialty: "OMFS", practice: "Bennett Oral Surgery", location: "Tribeca, Manhattan", bio: "Oral surgery and implant care with a referral-focused practice." },
  { initials: "ET", name: "Ethan Thompson, DDS", role: "General Dentist", specialty: "General", practice: "West Village Dental", location: "West Village", bio: "Comprehensive dentistry and long-term interdisciplinary patient care." },
];

const filters = ["All", "General", "Ortho", "Perio", "Endo", "OMFS", "Hygiene", "Assistants"];

export default function PeoplePage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return people.filter((person) => {
      const matchesFilter = filter === "All" || person.specialty === filter;
      const haystack = `${person.name} ${person.role} ${person.specialty} ${person.practice} ${person.location}`.toLowerCase();
      return matchesFilter && (!q || haystack.includes(q));
    });
  }, [query, filter]);

  return (
    <main>
      <header className="dashNav">
        <a className="brand" href="/"><img src="/dentes-logo-transparent.png" alt="DENTÉS" className="brandLogo" /></a>
        <nav>
          <a className="activeNav" href="/explore">Explore</a>
          <a href="/dashboard">Network</a>
          <a href="/events">Events</a>
          <a href="/post">Post</a>
          <a className="profileCircle" href="/profile">K</a>
        </nav>
      </header>

      <section className="peopleHero">
        <p className="eyebrow">THE DENTÉS COMMUNITY</p>
        <h1>Discover the<br />people behind dentistry.</h1>
        <p>Find dentists, specialists, hygienists, assistants, and collaborators across the network.</p>
      </section>

      <section className="peopleDirectory">
        <div className="peopleTools">
          <div className="peopleSearch">
            <span>⌕</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, specialty, practice, or neighborhood" />
          </div>
          <div className="peopleFilters">
            {filters.map((item) => (
              <button key={item} className={filter === item ? "selectedFilter" : ""} onClick={() => setFilter(item)}>{item}</button>
            ))}
          </div>
        </div>

        <div className="directoryHead">
          <p className="eyebrow">PEOPLE</p>
          <span>{results.length} members</span>
        </div>

        <div className="memberGrid">
          {results.map((person) => (
            <article className="memberCard" key={person.name}>
              <div className="memberTop">
                <div className="memberAvatar">{person.initials}</div>
                <span>{person.specialty}</span>
              </div>
              <div className="memberBody">
                <p className="memberRole">{person.role}</p>
                <h2>{person.name}</h2>
                <p className="memberBio">{person.bio}</p>
              </div>
              <div className="memberMeta">
                <div><span>PRACTICE</span><p>{person.practice}</p></div>
                <div><span>LOCATION</span><p>{person.location}</p></div>
              </div>
              <a className="memberLink" href="/profile">View profile <span>→</span></a>
            </article>
          ))}
        </div>

        {results.length === 0 && <div className="emptyDirectory"><h2>No matches yet.</h2><p>Try another specialty, name, or neighborhood.</p></div>}
      </section>
    </main>
  );
}
