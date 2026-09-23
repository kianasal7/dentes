"use client";

import { useState } from "react";

const roles = [
  { id: "dentist", title: "Dentist or specialist", text: "Build your professional profile, connect, refer, and find clinical opportunities." },
  { id: "practice", title: "Practice", text: "List operatories, find professionals, and share staffing or clinical needs." },
  { id: "hygienist", title: "Dental hygienist", text: "Create your profile, share availability, and discover practices looking for coverage." },
  { id: "assistant", title: "Dental assistant", text: "Connect with practices and share your availability for opportunities." },
];

export default function OnboardingPage() {
  const [selected, setSelected] = useState("");
  return (
    <main className="onboardingShell">
      <header className="simpleHeader"><a className="brand" href="/">DENTÉS</a><span>01 / PROFILE</span></header>
      <section className="onboardingContent">
        <p className="eyebrow">WELCOME TO DENTÉS</p>
        <h1>How will you use<br />the network?</h1>
        <p className="onboardingIntro">Choose your primary profile. You’ll still be able to explore the full DENTÉS network.</p>
        <div className="roleGrid">
          {roles.map((role) => (
            <button key={role.id} onClick={() => setSelected(role.id)} className={`roleCard ${selected === role.id ? "selected" : ""}`}>
              <span className="roleDot" />
              <h2>{role.title}</h2>
              <p>{role.text}</p>
            </button>
          ))}
        </div>
        <button className="darkButton continueButton" disabled={!selected}>Continue →</button>
      </section>
    </main>
  );
}
