"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, AudioLines, Blocks, Bot, ChevronDown, Compass, Flame,
  Gamepad2, Globe2, Layers3, Menu, Play, Plus, Search, Sparkles,
  Swords, WandSparkles, X, Zap
} from "lucide-react";

type Game = {
  title: string;
  creator: string;
  genre: string;
  players: string;
  color: string;
  art: string;
  icon: string;
  description: string;
  featured?: boolean;
};

const games: Game[] = [
  { title: "Neon Drift", creator: "pixelpilot", genre: "Arcade", players: "2.4k", color: "violet", art: "NEON", icon: "✦", description: "Thread impossible turns in a synthwave city.", featured: true },
  { title: "Mosswood", creator: "fern.exe", genre: "Adventure", players: "1.8k", color: "green", art: "MOSS", icon: "❋", description: "A tiny explorer, a very big forest." },
  { title: "VOID//RUN", creator: "kairo", genre: "Action", players: "986", color: "blue", art: "VOID", icon: "◈", description: "Dash through a shifting digital labyrinth." },
  { title: "Pocket Kingdom", creator: "tinyforge", genre: "Strategy", players: "764", color: "orange", art: "POCKET", icon: "♜", description: "Build a kingdom one clever move at a time." },
  { title: "Starling", creator: "orbitkid", genre: "Puzzle", players: "652", color: "pink", art: "STAR", icon: "✧", description: "Connect constellations and find your way home." },
  { title: "Rooftop Rumble", creator: "mako", genre: "Action", players: "541", color: "red", art: "RUMBLE", icon: "⚡", description: "Fast rounds above a city that never sleeps." }
];

const categories = ["All games", "Arcade", "Adventure", "Action", "Strategy", "Puzzle"];

function GameArt({ game, large = false }: { game: Game; large?: boolean }) {
  return (
    <div className={`game-art art-${game.color} ${large ? "art-large" : ""}`}>
      <div className="art-grid" />
      <span className="art-symbol">{game.icon}</span>
      <span className="art-word">{game.art}</span>
      <span className="art-orbit orbit-one" />
      <span className="art-orbit orbit-two" />
      <span className="art-caption">NEXORA ORIGINALS / 2026</span>
    </div>
  );
}

export default function Home() {
  const [category, setCategory] = useState("All games");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => games.filter(game =>
    (category === "All games" || game.genre === category) &&
    (game.title.toLowerCase().includes(query.toLowerCase()) || game.creator.toLowerCase().includes(query.toLowerCase()))
  ), [category, query]);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="Nexora home"><span className="brand-mark"><Blocks size={21} strokeWidth={2.5} /></span><span>NEXORA<span className="brand-period">.</span></span></a>
        <nav className={mobileOpen ? "nav nav-open" : "nav"}>
          <a className="nav-link active" href="#discover"><Compass size={16} /> Discover</a>
          <a className="nav-link" href="#studio"><WandSparkles size={16} /> Studio <span className="new-tag">NEW</span></a>
          <a className="nav-link" href="#community"><Globe2 size={16} /> Community</a>
        </nav>
        <div className="top-actions">
          <button className="icon-button mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X size={20}/> : <Menu size={20}/>}</button>
          <button className="sign-in" onClick={() => setNotice("Accounts are coming in a later release.")}>Sign in</button>
          <a className="button button-small button-primary" href="#studio"><Plus size={16}/> Create a game</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow glow-a" /><div className="hero-glow glow-b" />
        <div className="hero-content">
          <div className="eyebrow"><span className="pulse-dot" /> YOUR NEXT PLAYGROUND</div>
          <h1>Play beyond<br/><span>the ordinary.</span></h1>
          <p className="hero-copy">Discover worlds made by people like you.<br className="desktop-break"/> Build something wild. Make it yours.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#discover"><Play size={17} fill="currentColor"/> Explore games <ArrowRight size={16}/></a>
            <a className="button button-ghost" href="#studio"><Sparkles size={17}/> Create with AI</a>
          </div>
          <div className="hero-meta"><span><span className="tiny-online"/> A universe in progress</span><span className="meta-divider"/> <span>Built by creators, for creators</span></div>
        </div>
        <div className="hero-visual" aria-label="Abstract Nexora game worlds">
          <div className="visual-backdrop" />
          <div className="floating-chip chip-top"><Zap size={14}/> PLAY. CREATE. REPEAT.</div>
          <div className="hero-game-card">
            <GameArt game={games[0]} large/>
            <div className="hero-card-bottom"><div><span className="mini-label">FEATURED WORLD</span><strong>Neon Drift</strong></div><span className="round-play"><Play size={16} fill="currentColor"/></span></div>
          </div>
          <div className="floating-chip chip-bottom"><span className="chip-avatar">✳</span> Made in the community</div>
          <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">✳</div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Platform highlights">
        <div><span className="stat-icon"><Gamepad2 size={18}/></span><strong>PLAY</strong><span>Instant browser games</span></div>
        <div><span className="stat-icon"><Bot size={18}/></span><strong>CREATE</strong><span>AI-assisted game studio</span></div>
        <div><span className="stat-icon"><Layers3 size={18}/></span><strong>REMIX</strong><span>Make every world your own</span></div>
        <div><span className="stat-icon"><Globe2 size={18}/></span><strong>SHARE</strong><span>Publish to the community</span></div>
      </section>

      <section className="discover section-wrap" id="discover">
        <div className="section-heading"><div><div className="eyebrow section-eyebrow"><Flame size={14}/> THE ARCADE</div><h2>Find your next <span>obsession.</span></h2><p>Fresh worlds, unexpected ideas, endless replay.</p></div><a className="text-link" href="#games">Browse collection <ArrowRight size={16}/></a></div>
        <div className="browse-tools">
          <div className="category-list">{categories.map(item => <button key={item} className={category === item ? "category active-category" : "category"} onClick={() => setCategory(item)}>{item}</button>)}</div>
          <label className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search games or creators..." aria-label="Search games"/></label>
        </div>
        <div className="game-grid" id="games">
          {filtered.map((game, index) => <article className="game-card" key={game.title}>
            <div className="game-art-wrap"><GameArt game={game}/><span className="card-play"><Play size={17} fill="currentColor"/></span>{game.featured && <span className="featured-label">FEATURED</span>}</div>
            <div className="game-info"><div><h3>{game.title}</h3><p>by <span>@{game.creator}</span></p></div><span className="player-count"><span/> {game.players}</span></div>
            <div className="game-foot"><span>{game.genre}</span>{game.title === "Neon Drift" ? <a href="/play/neon-drift">Play now <ArrowRight size={14}/></a> : <button onClick={() => setNotice(`${game.title} is a showcase preview. More playable games are coming soon.`)}>Preview <ArrowRight size={14}/></button>}</div>
          </article>)}
          {filtered.length === 0 && <div className="empty-state"><Search size={25}/><strong>No worlds found</strong><span>Try another title or category.</span><button onClick={() => {setQuery("");setCategory("All games");}}>Clear filters</button></div>}
        </div>
      </section>

      <section className="studio-banner" id="studio">
        <div className="studio-glow"/>
        <div className="studio-copy"><div className="eyebrow"><Sparkles size={14}/> YOUR IDEAS, UNLOCKED</div><h2>Got a game in mind?<br/><span>Let’s make it real.</span></h2><p>Describe the world you imagine. Nexora Studio is being built to help turn your ideas into playable experiences.</p><a className="button button-primary" href="https://github.com/SteveCorner65/NEXORA" target="_blank" rel="noreferrer"><WandSparkles size={17}/> Follow the build <ArrowRight size={16}/></a></div>
        <div className="prompt-preview"><div className="prompt-top"><span className="prompt-dot"/><span className="prompt-dot"/><span className="prompt-dot"/> <span>nexora / studio</span></div><div className="prompt-body"><span className="prompt-label">YOUR GAME IDEA</span><p>“A cozy little island where you<br/> grow plants and befriend spirits...”</p><div className="prompt-bottom"><span><Sparkles size={14}/> AI CREATION</span><span className="prompt-arrow"><ArrowRight size={17}/></span></div></div><div className="prompt-status"><span className="pulse-dot"/> STUDIO IN DEVELOPMENT</div></div>
      </section>

      <section className="community-row section-wrap" id="community"><div className="community-icon"><AudioLines size={23}/></div><div><h3>Made by imagination. Shared with everyone.</h3><p>Nexora is growing into a home for curious players and fearless creators.</p></div><a href="https://github.com/SteveCorner65/NEXORA" target="_blank" rel="noreferrer" className="text-link">See the project <ArrowRight size={16}/></a></section>

      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><Blocks size={19}/></span><span>NEXORA<span className="brand-period">.</span></span></a><span>© 2026 Nexora. A universe in progress.</span><a href="https://github.com/SteveCorner65/NEXORA" target="_blank" rel="noreferrer">Open source project <ArrowRight size={13}/></a></footer>
      {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss"><X size={17}/></button></div>}
    </main>
  );
}
