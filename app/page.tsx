const categories = [
  { title: "Find a dentist", text: "Connect with dentists and specialists across the DENTÉS network." },
  { title: "Find clinical space", text: "Discover available operatories and practice space." },
  { title: "Find dental staff", text: "Connect practices with hygienists and dental assistants." },
  { title: "Post availability", text: "Share open operatories, staffing availability, or practice needs." },
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <div className="brand">DENTÉS</div>
        <div className="navlinks">
          <a href="#explore">Explore</a>
          <a href="#network">Network</a>
          <button className="textButton">Sign in</button>
          <button className="darkButton">Join DENTÉS</button>
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">THE DENTAL NETWORK</p>
        <h1>Where dentistry<br />connects.</h1>
        <p className="subhead">Find people, clinical space, and opportunities — all within one professional dental network.</p>
        <div className="heroActions">
          <button className="darkButton large">Explore DENTÉS</button>
          <button className="outlineButton large">Create a profile</button>
        </div>
      </section>

      <section id="explore" className="section">
        <div className="sectionHeading">
          <p className="eyebrow">EXPLORE</p>
          <h2>Built around how dentistry actually works.</h2>
        </div>
        <div className="grid">
          {categories.map((category, index) => (
            <article className="card" key={category.title}>
              <span>0{index + 1}</span>
              <h3>{category.title}</h3>
              <p>{category.text}</p>
              <button className="arrow" aria-label={category.title}>→</button>
            </article>
          ))}
        </div>
      </section>

      <section id="network" className="statement">
        <p className="eyebrow">ONE NETWORK</p>
        <h2>Dentists. Specialists. Hygienists.<br />Assistants. Practices. Space.</h2>
        <p>DENTÉS brings the fragmented pieces of the dental community into one place.</p>
      </section>

      <footer><div className="brand">DENTÉS</div><p>New York · Tri-State</p></footer>
    </main>
  );
}
