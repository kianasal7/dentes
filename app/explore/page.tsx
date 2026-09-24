const categories = [
  { number: "01", eyebrow: "PEOPLE", title: "Find your dental network.", text: "Discover dentists, specialists, hygienists, assistants, and other professionals across the DENTÉS community.", href: "/dashboard#people", action: "Explore people" },
  { number: "02", eyebrow: "CLINICAL SPACE", title: "Find a place to practice.", text: "Browse operatories and clinical space available by day, location, and practice type across New York and the Tri-State area.", href: "/dashboard#spaces", action: "Browse spaces" },
  { number: "03", eyebrow: "OPPORTUNITIES", title: "Find what’s next.", text: "Discover staffing needs, collaborations, practice opportunities, and posts from people across the network.", href: "/dashboard#needs", action: "View opportunities" },
];

export default function ExplorePage() {
  return (
    <main>
      <header className="dashNav">
        <a className="brand" href="/">DENTÉS</a>
        <nav>
          <a className="activeNav" href="/explore">Explore</a>
          <a href="/dashboard">Network</a>
          <a href="/events">Events</a>
          <a href="/post">Post</a>
          <a className="profileCircle" href="/profile">K</a>
        </nav>
      </header>

      <section className="exploreHero">
        <p className="eyebrow">EXPLORE DENTÉS</p>
        <h1>Everything dentistry,<br />in one place.</h1>
        <p>Find the people, places, and opportunities that move your career and practice forward.</p>
      </section>

      <section className="exploreCategories">
        {categories.map((category) => (
          <a className="exploreCategory" href={category.href} key={category.number}>
            <span className="exploreNumber">{category.number}</span>
            <div>
              <p className="eyebrow">{category.eyebrow}</p>
              <h2>{category.title}</h2>
              <p className="exploreText">{category.text}</p>
            </div>
            <span className="exploreAction">{category.action} →</span>
          </a>
        ))}
      </section>

      <section className="exploreEvents">
        <div>
          <p className="eyebrow">DENTÉS IRL</p>
          <h2>The network doesn’t end online.</h2>
        </div>
        <div>
          <p>Dinners, social gatherings, and professional events designed to bring the dental community together in real life.</p>
          <a className="lightButton" href="/events">Explore events →</a>
        </div>
      </section>
    </main>
  );
}
