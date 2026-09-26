export default function ExplorePage() {
  return (
    <main>
      <nav className="nav">
        <a className="brandLink" href="/">
          <img
            src="/dentes-logo-transparent.png"
            alt="DENTÉS"
            className="brandLogo"
          />
        </a>

        <div className="navlinks">
          <a href="/explore">Explore</a>
          <a href="/people">Network</a>
          <a href="/events">Events</a>
          <a href="/auth">Sign in</a>
          <a className="darkButton" href="/auth">Join DENTÉS</a>
        </div>
      </nav>

      <section className="exploreHero">
        <p className="eyebrow">EXPLORE DENTÉS</p>
        <h1>Everything dentistry,<br />in one place.</h1>
        <p className="exploreIntro">
          Discover the people, spaces, opportunities, and events
          shaping the dental community.
        </p>
      </section>

      <section className="exploreGrid">
        <a href="/people" className="exploreCard">
          <span>01</span>
          <div>
            <p className="eyebrow">NETWORK</p>
            <h2>People</h2>
            <p>Dentists, specialists, hygienists, assistants, and collaborators.</p>
          </div>
          <b>→</b>
        </a>

        <a href="/space" className="exploreCard">
          <span>02</span>
          <div>
            <p className="eyebrow">CLINICAL</p>
            <h2>Space</h2>
            <p>Discover operatories and clinical space available across the network.</p>
          </div>
          <b>→</b>
        </a>

        <a href="/opportunities" className="exploreCard">
          <span>03</span>
          <div>
            <p className="eyebrow">WORK</p>
            <h2>Opportunities</h2>
            <p>Jobs, coverage, associateships, partnerships, and collaborations.</p>
          </div>
          <b>→</b>
        </a>

        <a href="/events" className="exploreCard">
          <span>04</span>
          <div>
            <p className="eyebrow">COMMUNITY</p>
            <h2>Events</h2>
            <p>DENTÉS gatherings, dinners, education, and professional events.</p>
          </div>
          <b>→</b>
        </a>
      </section>
    </main>
  );
}
