const cards = [
  { title: 'Find a space', text: 'Discover available dental operatories and practices.' },
  { title: 'Find professionals', text: 'Connect with dentists, hygienists, and dental assistants.' },
  { title: 'Post availability', text: 'List open chairs, staffing availability, or practice needs.' },
]

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <div className="brand">DENTÉS</div>
        <button className="login">Sign in</button>
      </nav>

      <section className="hero">
        <p className="eyebrow">THE DENTAL NETWORK</p>
        <h1>Where dental people<br />and practices connect.</h1>
        <p className="subhead">
          Find clinical space, discover professionals, and build your dental network — all in one place.
        </p>
        <div className="actions">
          <button className="primary">Explore DENTÉS</button>
          <button className="secondary">Create profile</button>
        </div>
      </section>

      <section className="cards">
        {cards.map((card) => (
          <article className="card" key={card.title}>
            <span>0{cards.indexOf(card) + 1}</span>
            <h2>{card.title}</h2>
            <p>{card.text}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
