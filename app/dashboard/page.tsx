const spaces = [
  { area: "Midtown East", type: "General / Specialty", availability: "Mon · Wed · Fri", detail: "1 equipped operatory" },
  { area: "Flatiron", type: "Specialty ready", availability: "Tue · Thu", detail: "CBCT · scanner" },
  { area: "Upper East Side", type: "General dentistry", availability: "Flexible", detail: "2 operatories" },
];

const people = [
  { name: "Dr. Maya Chen", role: "Periodontist", area: "Manhattan" },
  { name: "Sofia Rivera, RDH", role: "Dental hygienist", area: "Brooklyn · Manhattan" },
  { name: "Jordan Lee", role: "Dental assistant", area: "Queens · Manhattan" },
];

export default function DashboardPage() {
  return (
    <main className="dashboardShell">
      <header className="dashNav"><a className="brand" href="/">DENTÉS</a><nav><a href="#spaces">Spaces</a><a href="#people">People</a><a href="#needs">Needs</a><button className="profileCircle">K</button></nav></header>
      <section className="dashHero"><p className="eyebrow">NEW YORK · TRI-STATE</p><h1>The dental network,<br />in one place.</h1><div className="searchBar"><span>⌕</span><input placeholder="Search dentists, specialists, spaces, staff…"/><button>Search</button></div></section>
      <section className="dashSection" id="spaces"><div className="dashSectionHead"><div><p className="eyebrow">CLINICAL SPACE</p><h2>Available operatories</h2></div><a href="#">View all →</a></div><div className="listingGrid">{spaces.map((space)=><article className="listingCard" key={space.area}><div className="listingImage"><span>DENTÉS SPACE</span></div><div className="listingBody"><p className="listingMeta">{space.area}</p><h3>{space.detail}</h3><p>{space.type}</p><div className="listingFoot"><span>{space.availability}</span><button>♡</button></div></div></article>)}</div></section>
      <section className="dashSection peopleSection" id="people"><div className="dashSectionHead"><div><p className="eyebrow">NETWORK</p><h2>People to know</h2></div><a href="#">Explore network →</a></div><div className="peopleList">{people.map((person,index)=><article className="personRow" key={person.name}><span className="personNumber">0{index+1}</span><div className="avatar">{person.name.charAt(0)}</div><div className="personName"><h3>{person.name}</h3><p>{person.role}</p></div><p>{person.area}</p><button>View profile →</button></article>)}</div></section>
      <section className="needBanner" id="needs"><div><p className="eyebrow">POST TO THE NETWORK</p><h2>Have space, availability,<br/>or a staffing need?</h2></div><button className="lightButton">Create a post →</button></section>
    </main>
  );
}
