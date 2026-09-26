const categories = [
  { title: "Find a dentist", text: "Connect with dentists and specialists across the DENTÉS network." },
  { title: "Find clinical space", text: "Discover available operatories and practice space." },
  { title: "Find dental staff", text: "Connect practices with hygienists and dental assistants." },
  { title: "Discover events", text: "Meet the dental community through DENTÉS gatherings, dinners, and professional events." },
];

export default function Home() {
  return (
    <main>
      <nav className="nav"><div className="brand"><img src="/dentes-logo-transparent.png" alt="DENTÉS" className="brandLogo" /></div><div className="navlinks"><a href="/explore">Explore</a><a href="#network">Network</a><a href="/events">Events</a><a className="textButton" href="/auth">Sign in</a><a className="darkButton" href="/auth">Join DENTÉS</a></div></nav>
      <section className="hero"><p className="eyebrow">THE DENTAL NETWORK</p><h1>Where dentistry<br />connects.</h1><p className="subhead">Find people, clinical space, opportunities, and events — all within one professional dental community.</p><div className="heroActions"><a className="darkButton large" href="/explore">Explore DENTÉS</a><a className="outlineButton large" href="/auth">Create a profile</a></div></section>
      <section id="explore" className="section"><div className="sectionHeading"><p className="eyebrow">EXPLORE</p><h2>Built around how dentistry actually works.</h2></div><div className="grid">{categories.map((category,index)=><article className="card" key={category.title}><span>0{index+1}</span><h3>{category.title}</h3><p>{category.text}</p><a className="arrow" href={category.title==="Discover events"?"/events":"/explore"}>→</a></article>)}</div></section>
      <section id="network" className="statement"><p className="eyebrow">ONE NETWORK · ONLINE + IRL</p><h2>Dentists. Specialists. Hygienists.<br />Assistants. Practices. Space. Events.</h2><p>DENTÉS brings the fragmented pieces of the dental community into one place — and gives that community a reason to meet in real life.</p></section>
      <footer><div className="brand"><img src="/dentes-logo-transparent.png" alt="DENTÉS" className="brandLogo" /></div><p>New York · Tri-State</p></footer>
    </main>
  );
}
