"use client";
import { useState } from "react";
const choices = [
  ["A different place", "Read or listen to a story set somewhere you have never been."],
  ["Pass a favourite", "Share a favourite page or passage with someone—or enjoy it again yourself."],
  ["Picture detective", "Explore a picture book, comic or illustrated text. What do the pictures add?"],
  ["A voice to follow", "Listen to someone read, or read a little aloud yourself."],
  ["Your choice", "Choose anything you want to read or listen to. Rereading counts."],
  ["Wonder about it", "Try a true story or nonfiction. What would you like to know more about?"],
  ["Tiny but mighty", "Enjoy a poem, short story or a few pages. Short counts."],
  ["Make a connection", "Find something that reminds you of a place, memory or another story."],
  ["Try a new voice", "Explore a different author, storyteller or language, with support if you like."],
];
export default function WinterReading() {
 const [marked,setMarked]=useState<number[]>([]);
 const [message,setMessage]=useState("");
 return <section className="winter-reading" aria-labelledby="winter-reading-title">
  <div className="winter-reading-intro"><svg viewBox="0 0 240 150" aria-hidden="true"><rect width="240" height="150" rx="20" fill="#173d50"/><circle cx="185" cy="35" r="18" fill="#ffe4a0"/><path d="M0 120Q60 88 120 118T240 112V150H0Z" fill="#dfefec"/><path d="M28 112l22-43 22 43M175 120l22-45 22 45" fill="#6bb5a7"/><path d="M65 60Q93 49 120 65Q147 49 175 60V112Q147 101 120 117Q93 101 65 112Z" fill="#fff5d9" stroke="#efbd75" strokeWidth="3"/><path d="M120 66v49M77 73l30-2M77 85l30-2M133 71l29 3M133 83l29 3" stroke="#537880" strokeWidth="3"/><g fill="#fff"><circle cx="35" cy="30" r="2"/><circle cx="95" cy="23" r="3"/><circle cx="215" cy="76" r="2"/></g></svg><div><p className="eyebrow">A LITTLE WINTER WONDER</p><h2 id="winter-reading-title">Winter Reading Bingo</h2><p>For a quiet moment over the holidays: read independently, read together or listen—in any language.</p><p><strong>Completely optional. No homework, no deadline, no submission and no grade.</strong> Pick one, make a line of three, or skip it. There is no need to finish the board.</p></div></div>
  <details><summary>Open the nine reading choices</summary><p>Use any books or stories you already have. No sign-in or printing. Tap a choice to mark or unmark it if you want; nothing is saved or sent.</p><div className="winter-reading-grid">{choices.map(([title,text],i)=><button type="button" key={title} aria-pressed={marked.includes(i)} onClick={()=>{setMarked(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i]);setMessage("");}}><strong>{marked.includes(i)?"✓ ":""}{title}</strong><span>{text}</span></button>)}</div><button type="button" className="winter-reading-clear" onClick={()=>{setMarked([]);setMessage("All marks cleared. Choose anything—or leave it for another day.");}}>Clear my marks</button><p role="status">{message}</p><p className="winter-reading-note">Marks disappear when this page reloads. No scores, prizes or catch-up pile.</p></details>
  <p className="winter-reading-companion"><strong>A screen-free idea:</strong> Make up a winter story together, taking turns adding a sentence. Any language, any ending.</p>
 </section>;
}
