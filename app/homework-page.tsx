"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import manifest from "./generated/public-window-v2.json";
import { vancouverDateKey } from "./public-window-selection.mjs";
import "./homework-page.css";

const practice = manifest.homePractice;
const district = practice.districtResources;
const featuredIds = practice.week.featuredIds;
const featuredActivities = featuredIds.map(id => practice.week.activities.find(item => item.id === id)).filter((item): item is (typeof practice.week.activities)[number] => Boolean(item));
const moreActivities = practice.week.activities.filter(item => !featuredIds.includes(item.id));
export function HomeworkDoorway() {
  return <section className="homework-doorway"><div><h2>Homework &amp; Extra Practice</h2><p>Check class work to finish, or choose a short optional activity for home.</p></div><Link href="/homework">Choose your practice →</Link></section>;
}
export default function HomeworkPage() {
  const [printing, setPrinting] = useState(false);
  const [includeChecks, setIncludeChecks] = useState(false);
  const [includeLibrary, setIncludeLibrary] = useState(false);
  useEffect(() => {
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);
    window.addEventListener("beforeprint", before); window.addEventListener("afterprint", after);
    return () => { window.removeEventListener("beforeprint", before); window.removeEventListener("afterprint", after); };
  }, []);
  const today = vancouverDateKey();
  const current = today >= practice.week.from && today <= practice.week.through;
  function printMenu() {
    setPrinting(true);
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => window.print()));
  }
  function activityCard(item: (typeof practice.week.activities)[number], featured: boolean) {
    return <details key={item.id} className="homework-activity" id={`practice-${item.id}`} open={printing || featured}>
      <summary><span><small>{item.subject} · {item.time}</small><strong>{item.title}</strong></span><span className="homework-open-hint" aria-hidden="true">Open / close</span></summary>
      <div className="homework-activity-body">{item.id === "reading" ? <><p className="reading-start-label">START HERE · {item.context}</p><ol className="reading-start-steps">{item.steps.map(step => <li key={step}>{step}</li>)}</ol><details className="reading-example" open={printing}><summary>See an example if you want one</summary><p>{item.example}</p></details></> : <><p>{item.context}</p><p><strong>Example:</strong> {item.example}</p><ol>{item.steps.map(step => <li key={step}>{step}</li>)}</ol></>}{item.extension && <p><strong>Want a challenge?</strong> {item.extension}</p>}<div className="homework-check"><h3>Check after you try</h3><p>{item.check}</p></div><div className="homework-response"><p>My explanation, drawing or notes:</p><div /></div></div>
    </details>;
  }
  return <main className={`content-page homework-page${includeChecks ? " include-checks" : ""}${includeLibrary ? " include-library" : ""}`}>
    <header><p className="eyebrow">FOR STUDENTS &amp; FAMILIES · UPDATED {practice.updatedOn}</p><h1>Homework &amp; Extra Practice</h1>{featuredActivities.some(item => item.id === "reading") && <Link className="reading-start-link" href="/homework#practice-reading"><span><small>OPTIONAL · USE A BOOK YOU ALREADY HAVE</small><strong>Start a reading moment</strong><span>Read or listen, share an idea, point to a detail.</span></span><span aria-hidden="true">↓</span></Link>}<p>{practice.policy}</p><nav aria-label="Homework sections"><Link href="/homework#homework-finish">Class work to finish</Link><Link href="/homework#homework-menu">Optional practice menu</Link><Link href="/homework#homework-resources">Practice links</Link><Link href="/homework#surrey-resources">Surrey Schools resources</Link></nav></header>
    <section id="homework-finish"><h2>Class work to finish</h2><p>{practice.unfinished}</p><p><strong>This menu has no hand-in deadline.</strong> Individual instructions come from your teacher. Check school reminders separately on the <Link href="/families">Families page</Link>.</p><p><strong>For families:</strong> Ask “What did you try?” and “How do you know?” A spoken explanation, drawing or home language can help. If your child is stuck, stop and <a href={manifest.safeLinks.email}>ask Mr. Wyatt privately</a> for help.</p></section>
    <section className="homework-routine"><h2>A routine that fits your family</h2><p>{practice.routine}</p><p>{practice.access}</p><p><strong>When to stop:</strong> {practice.stopRule}</p></section>
    <section id="homework-menu"><header><p className="eyebrow">{current ? "THIS WEEK’S OPTIONAL PRACTICE" : "LATEST PUBLISHED PRACTICE"}</p><h2>{practice.week.label}</h2><p>{practice.week.connection}</p>{!current && <p><strong>This is the latest published menu, not a new assignment for today.</strong> You may reuse familiar activities while the next menu is prepared.</p>}<p><strong>Choose one to start.</strong> Open another subject when you want a different choice. Use paper, draw or explain aloud; no printer is needed.</p></header>
    <div className="homework-print-controls"><button type="button" onClick={printMenu}>{includeLibrary ? 'Print full practice menu' : 'Print featured choices'}</button><label><input type="checkbox" checked={includeChecks} onChange={e => setIncludeChecks(e.target.checked)} /> Include checking guidance in print</label><label><input type="checkbox" checked={includeLibrary} onChange={e => setIncludeLibrary(e.target.checked)} /> Include more practice choices in print</label><p>The default printout includes the {featuredActivities.length} featured choices. Choose one to try; you do not need to complete them all.</p></div>
    <div className="homework-activities homework-featured" aria-label={`${featuredActivities.length} featured optional choices`}>{featuredActivities.map(item => activityCard(item, true))}</div>
    <div className="homework-library"><h3>More practice choices</h3><p>Choose something different whenever you like.</p><div className="homework-activities">{moreActivities.map(item => activityCard(item, false))}</div></div></section>
    <section id="homework-resources" className="homework-resources"><h2>Practice links</h2><p>Use the login details and class instructions Mr. Wyatt provides. If you do not have access yet, use the screen-free choice. You do not need to buy anything.</p><div>{practice.resources.map(item => <article key={item.title}><small>{item.subject}</small><h3>{item.href ? (item.href.startsWith("/") ? <Link href={item.href}>{item.title} →</Link> : <a href={item.href} target="_blank" rel="noreferrer">{item.title} ↗</a>) : item.title}</h3><p>{item.description}</p><p><strong>Screen-free choice:</strong> {item.offline}</p></article>)}</div></section>
    <section id="surrey-resources" className="homework-resources">
      <h2>Surrey Schools resources</h2><p>{district.intro}</p>
      <p><a href={district.directory} target="_blank" rel="noreferrer">Browse Surrey’s student resources ↗</a> · <a href={district.parents} target="_blank" rel="noreferrer">Parent resource directory ↗</a></p>
      <p><strong>Getting access:</strong> {district.access}</p>
      <details><summary>About these links</summary><p>District listings checked {district.checkedOn}. Links open Surrey’s resource pages. These practice ideas are optional class suggestions, not district assignments.</p></details>
      <div>{district.items.map(item => <article key={item.title}>
        <small>{item.subject}</small><h3><a href={item.href} target="_blank" rel="noreferrer">{item.title} ↗</a></h3>
        <p><strong>{item.status}</strong></p><p>{item.description}</p>
        <p><strong>Try this:</strong> {item.activity}</p><p><strong>Screen-free choice:</strong> {item.offline}</p>
      </article>)}</div>
    </section>
    <section className="homework-family-check"><h2>For families: notice understanding</h2><ul>{practice.familyCheck.map(item => <li key={item}>{item}</li>)}</ul><p>Students can explain in a home language, draw, dictate or choose fewer questions. For an individually adapted task, contact Mr. Wyatt privately.</p><p>{manifest.classroomWelcome.spaces.status === "pending" ? manifest.classroomWelcome.spaces.message : "SpacesEDU holds selected student work and feedback. Optional practice does not require a routine upload."}</p><a href={manifest.safeLinks.email}>Ask Mr. Wyatt about home practice</a></section>
  </main>;
}
