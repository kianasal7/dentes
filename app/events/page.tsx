const events = [
  { month: "OCT", day: "16", title: "DENTÉS After Hours", location: "SoHo · New York", time: "7:00 PM", type: "Social · Networking", description: "An evening for dentists, specialists, hygienists, assistants, and the people building the future of dentistry in New York." },
  { month: "NOV", day: "05", title: "The Referral Table", location: "Flatiron · New York", time: "6:30 PM", type: "Dinner · Professional", description: "A smaller-format dinner designed to introduce general dentists and specialists beyond the referral slip." },
  { month: "DEC", day: "04", title: "DENTÉS Winter Social", location: "Manhattan · New York", time: "7:30 PM", type: "Social · Community", description: "A year-end gathering for the DENTÉS community, future members, and selected industry partners." },
];

export default function EventsPage() {
  return (
    <main className="eventsShell">
      <header className="dashNav">
        <a className="brand" href="/dashboard">DENTÉS</a>
        <nav><a href="/dashboard">Explore</a><a href="/dashboard#people">Network</a><a className="activeNav" href="/events">Events</a><a href="/post">Post</a><a className="profileCircle" href="/profile">K</a></nav>
      </header>
      <section className="eventsHero">
        <p className="eyebrow">DENTÉS IRL</p>
        <h1>Meet beyond<br/>the screen.</h1>
        <p>DENTÉS brings the dental community together in real life — from intimate professional dinners to larger social gatherings across New York.</p>
      </section>
      <section className="eventsList">
        <div className="eventsHeading"><p className="eyebrow">UPCOMING</p><h2>Upcoming events</h2></div>
        {events.map((event, index) => (
          <article className="eventRow" key={event.title}>
            <div className="eventDate"><span>{event.month}</span><strong>{event.day}</strong></div>
            <div className="eventNumber">0{index + 1}</div>
            <div className="eventMain"><p className="listingMeta">{event.type}</p><h3>{event.title}</h3><p>{event.description}</p></div>
            <div className="eventDetails"><p>{event.location}</p><p>{event.time}</p></div>
            <button className="outlineButton">View event →</button>
          </article>
        ))}
      </section>
      <section className="eventPartner"><div><p className="eyebrow">HOST WITH DENTÉS</p><h2>Have an idea for<br/>the community?</h2></div><p>DENTÉS events can grow with members, practices, educators, and selected partners. Event submissions and sponsorship tools will come later in V1.</p></section>
    </main>
  );
}
