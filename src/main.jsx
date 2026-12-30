import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/bebas-neue/latin-400.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/caveat/latin-700.css";
import "./style.css";
const cv = "/Roman-Raut-CV.pdf";
const git = "https://github.com/meromanraut";
const yt = "https://www.youtube.com/@GYAN_WALLA";
const projects = [
  [
    "Setu Pharma",
    "Nepfinity Technologies",
    "Pharmacies use Setu Pharma to track stock, expiry dates and sales. I built several API endpoints, integrated Swagger, tested the backend and fixed bugs with the team.",
    "NestJS, PostgreSQL, Swagger",
    "https://setupharma.com/",
  ],
  [
    "Setu Jewellers ERP",
    "Nepfinity Technologies",
    "I tested backend workflows and fixed bugs in the software that jewellery shops use to manage stock, orders and repairs.",
    "Backend testing, debugging",
    "https://setujewellerserp.com/",
  ],
  [
    "Institute Management System",
    "Team project",
    "I developed several APIs in NestJS, integrated payments and authentication, and used TypeORM to connect the backend to PostgreSQL.",
    "NestJS, TypeORM, PostgreSQL",
  ],
  [
    "Clinical Management System",
    "Team project",
    "I built the patient API and other endpoints in Express. I also worked on authentication, payment integration and database access with TypeORM.",
    "TypeScript, Express, TypeORM, PostgreSQL",
  ],
  [
    "School Management System",
    "Learning project",
    "I connected a TypeScript student records project to PostgreSQL. The SQL work is available on GitHub.",
    "TypeScript, SQL, PostgreSQL",
    git + "/Student_Mang_sys_postgres-",
  ],
];
const skills = [
  ["nestjs", "NestJS", "Backend"],
  ["nodejs", "Node.js", "Backend"],
  ["python", "Python", "Languages"],
  ["typescript", "TypeScript", "Languages"],
  ["javascript", "JavaScript", "Languages"],
  ["express", "Express", "Backend"],
  ["typeorm", "TypeORM", "Data"],
  ["sql", "SQL", "Data"],
  ["swagger", "Swagger", "Tools"],
  ["postman", "Postman", "Tools"],
  ["docker", "Docker", "Tools"],
  ["git", "Git", "Tools"],
  ["github", "GitHub", "Tools"],
  ["react", "React", "Frontend"],
  ["postgresql", "PostgreSQL", "Data"],
];
const films = [
  skills[0],
  ["roman", "Roman Raut"],
  ...skills.slice(1, 6),
  ...skills.slice(-2),
];
const groups = ["Backend", "Data", "Languages", "Frontend", "Tools"];
function Mark({ id }) {
  return id === "sql" ? (
    <span className="sql" aria-hidden="true">
      SQL
    </span>
  ) : (
    <img className="mark" alt="" src={"/" + id + ".svg"} />
  );
}
function Skills() {
  const [filter, set] = useState("All");
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="filters">
        {["All", ...groups].map((group) => (
          <button
            key={group}
            aria-pressed={filter === group}
            onClick={() => set(group)}
          >
            {group}
          </button>
        ))}
      </div>
      <div className="skillgrid">
        {groups
          .filter((g) => filter === "All" || g === filter)
          .flatMap((g) => skills.filter((s) => s[2] === g))
          .map(([id, name]) => (
            <div className="skill" key={id}>
              <Mark id={id} />
              {name}
            </div>
          ))}
      </div>
    </section>
  );
}
function Portrait() {
  const [tap, setTap] = useState(false);
  return (
    <button
      className={"portrait " + (tap ? "art" : "")}
      onClick={() => setTap(!tap)}
      onMouseLeave={() => setTap(false)}
      aria-label="Switch between photo and illustration"
      aria-pressed={tap}
    >
      <img src="/roman.jpg" alt="Roman Raut at night" />
      <span className="tiles">
        {Array.from({ length: 108 }, (_, i) => (
          <i
            key={i}
            style={{
              backgroundPosition:
                (i % 9) * 12.5 + "% " + (Math.floor(i / 9) * 100) / 11 + "%",
              transitionDelay: ((i * 47) % 101) * 3 + "ms",
            }}
          />
        ))}
      </span>
    </button>
  );
}
// The reel and About own their own images. Only the transition uses the floating copy.
function useFilmScroll(track, index, pause) {
  useEffect(() => {
    const root = track.current;
    const hero = root.querySelector(".intro");
    const reel = root.querySelector(".reel");
    const still = reel.querySelector(".still");
    const floating = root.querySelector(".floating");
    const about = root.querySelector("#about");
    const target = about.querySelector(".photo");
    const media = matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height: 680px)"
    );
    const clamp = (n) => Math.max(0, Math.min(1, n));
    const ease = (n) => {
      const t = clamp(n);
      return t * t * (3 - 2 * t);
    };
    const mix = (a, b, t) => a + (b - a) * t;
    let raf = 0,
      previous = -1;
    function paint() {
      raf = 0;
      const distance = about.offsetTop;
      const p = media.matches
        ? clamp(-root.getBoundingClientRect().top / distance)
        : 0;
      if (p === previous && (p === 0 || p === 1)) return;
      previous = p;
      if (p > 0) pause(false);
      const straighten = ease(p / 0.38);
      const zoom = ease((p - 0.38) / 0.29);
      const land = ease((p - 0.71) / 0.29);
      const flying = p >= 0.38 && p < 1;
      const css = root.style;
      css.setProperty("--curve", 1 - straighten);
      css.setProperty("--shift", -Number(still.dataset.slot) * straighten);
      css.setProperty("--titles", 1 - ease(p / 0.21));
      css.setProperty("--wipe", ease(p / 0.42));
      css.setProperty("--strip", 1 - ease((p - 0.38) / 0.21));
      css.setProperty("--copy", ease((p - 0.78) / 0.22));
      root.classList.toggle("rolling", p > 0);
      hero.inert = p > 0.2;
      about.inert = p > 0 && p < 0.93;
      floating.hidden = !flying;
      still.style.opacity = flying || p === 1 ? 0 : 1;
      target.style.opacity = p === 0 || p === 1 ? 1 : 0;
      if (!flying) return;
      const dest = target.getBoundingClientRect();
      const src = still.getBoundingClientRect();
      const w = document.documentElement.clientWidth;
      const h = hero.clientHeight;
      const peak = Math.min(w * 0.84, h * 0.59, 600);
      const width = mix(mix(src.width, peak, zoom), dest.width, land);
      const x = mix(src.left + src.width / 2, w / 2, zoom);
      const y = mix(src.top + src.height / 2, h / 2, zoom);
      floating.style.width = width + "px";
      floating.style.transform =
        "translate3d(" +
        mix(x, dest.left + dest.width / 2, land) +
        "px," +
        mix(y, dest.top + dest.height / 2, land) +
        "px,0) translate(-50%,-50%)";
    }
    function update() {
      if (!raf) raf = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
    };
  }, [track, index, pause]);
}
function Reel({ track }) {
  const swiped = useRef(false);
  const [idx, set] = useState(0),
    [play, run] = useState(false),
    start = useRef(null);
  useFilmScroll(track, idx, run);
  const move = (n) => set((v) => (v + n + films.length) % films.length);
  useEffect(() => {
    if (play) {
      const t = setInterval(() => move(1), 3200);
      return () => clearInterval(t);
    }
  }, [play]);
  return (
    <div
      className="gallery"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
    >
      <div
        className="reel"
        onClickCapture={(e) => {
          if (swiped.current) {
            e.stopPropagation();
            swiped.current = false;
          }
        }}
        onPointerDown={(e) => {
          swiped.current = false;
          start.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (
            start.current != null &&
            Math.abs(e.clientX - start.current) > 44
          ) {
            swiped.current = true;
            move(e.clientX < start.current ? 1 : -1);
            run(false);
          }
          start.current = null;
        }}
      >
        {films.map(([id, name], i) => {
          const x = ((i - idx + films.length + 4) % films.length) - 4;
          const photo = id === "roman";
          return (
            <div
              data-slot={x}
              className={
                "frame " + (photo ? "still " : "") + (!x ? "focus" : "")
              }
              key={id}
              style={{ "--x": x, "--a": Math.abs(x), zIndex: 5 - Math.abs(x) }}
            >
              {photo ? (
                <button
                  aria-label="About Roman"
                  tabIndex={Math.abs(x) > 2 ? -1 : 0}
                  onClick={() =>
                    document.getElementById("about").scrollIntoView()
                  }
                >
                  <img src="/roman.jpg" alt="Roman Raut" />
                </button>
              ) : (
                <button
                  className="posterLogo"
                  tabIndex={Math.abs(x) > 2 ? -1 : 0}
                  aria-label={x ? "Show " + name : "Explore skills"}
                  onClick={() => {
                    run(false);
                    if (x) set(i);
                    else document.querySelector("#skills").scrollIntoView();
                  }}
                >
                  <Mark id={id} />
                  <span>{name}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
      <div className="player">
        <button
          aria-label="Previous skill"
          onClick={() => {
            run(false);
            move(-1);
          }}
        >
          ❮
        </button>
        <button
          className="play"
          aria-label={play ? "Pause reel" : "Play reel"}
          onClick={() => run(!play)}
        >
          {play ? "Ⅱ" : "▶"}
        </button>
        <button
          aria-label="Next skill"
          onClick={() => {
            run(false);
            move(1);
          }}
        >
          ❯
        </button>
      </div>
    </div>
  );
}
function Work() {
  const [active, select] = useState(0),
    [filter, filterBy] = useState(0);
  return (
    <section id="projects">
      <div className="row">
        <h2>Selected projects</h2>
        <div className="filters">
          {["All", "Commercial", "Learning"].map((s, i) => (
            <button
              key={s}
              aria-pressed={filter === i}
              onClick={() => {
                filterBy(i);
                select(i === 2 ? 2 : 0);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      {projects.map(([title, team, text, tools, url], i) =>
        filter && filter !== (i < 2 ? 1 : 2) ? null : (
          <article key={title}>
            <button
              className="row project"
              aria-expanded={active === i}
              onClick={() => select(active === i ? -1 : i)}
            >
              {title}
              <small>{team}</small>
              <b>{active === i ? "−" : "+"}</b>
            </button>
            {active === i && (
              <div className="body">
                <p>{text}</p>
                <strong>{tools}</strong>
                {url ? (
                  <a
                    className="link"
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {i === 4 ? "View SQL on GitHub" : "Visit product website"}
                  </a>
                ) : (
                  <small>Private repository</small>
                )}
              </div>
            )}
          </article>
        )
      )}
    </section>
  );
}
function Contact() {
  const [status, set] = useState(""),
    [draft, setDraft] = useState("");
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form));
    setDraft(
      "?subject=" +
        encodeURIComponent("Portfolio enquiry from " + data.name) +
        "&body=" +
        encodeURIComponent(data.message + "\n" + data.email)
    );
    set("Sending…");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (r.ok && (await r.json()).ok) {
        set("Thanks, your message was sent.");
        form.reset();
        setDraft("");
      } else
        set(
          r.status === 429
            ? "Please wait a minute before trying again."
            : r.status === 400
            ? "Please check your email address."
            : "Direct sending is unavailable. Open your draft in your email app below."
        );
    } catch {
      set("Unable to send. You can open your draft below.");
    }
  }
  return (
    <section id="contact" className="split">
      <div>
        <h2>Get in touch</h2>
        <a className="link" href="mailto:romanraut321@gmail.com">
          romanraut321@gmail.com
        </a>
        <p>
          <a href="tel:+9779810195503">+977 9810195503</a>
          <br />
          New Baneshwor, Kathmandu
        </p>
        <div className="links">
          <a href={git}>GitHub</a>
          <a href="https://www.linkedin.com/in/meromanraut/">LinkedIn</a>
          <a href={yt}>YouTube</a>
          <a href="https://www.facebook.com/me.roman.raut">Facebook</a>
        </div>
      </div>
      <form onSubmit={submit}>
        <label>
          Your name
          <input required name="name" maxLength="90" />
        </label>
        <label>
          Email
          <input type="email" required name="email" maxLength="254" />
        </label>
        <input name="website" hidden autoComplete="off" />
        <label>
          Message
          <textarea name="message" required rows="4" maxLength="3000" />
        </label>
        <button className="pill" disabled={status === "Sending…"}>
          Send message
        </button>
        <p role="status">{status}</p>
        {draft && status !== "Sending…" && (
          <a className="link" href={"mailto:romanraut321@gmail.com" + draft}>
            Open email draft
          </a>
        )}
      </form>
    </section>
  );
}
function App() {
  const track = useRef(null);
  const [open, toggle] = useState(false),
    [light, theme] = useState(false),
    dialog = useRef();
  return (
    <div className={light ? "light" : ""}>
      <div className="filmTrack" id="home" ref={track}>
        <div className="intro">
          <header>
            <a className="signature" href="#home">
              Roman Raut
            </a>
            <nav className={open ? "open" : ""}>
              {["About", "Projects", "Skills", "Experience", "Contact"].map(
                (t) => (
                  <a
                    key={t}
                    href={"#" + t.toLowerCase()}
                    onClick={() => toggle(false)}
                  >
                    {t}
                  </a>
                )
              )}
            </nav>
            <div className="buttons">
              <button
                className="sun"
                aria-label="Change color theme"
                onClick={() => theme(!light)}
              >
                {light ? "☾" : "☼"}
              </button>
              <button
                className="pill"
                onClick={() => {
                  toggle(false);
                  dialog.current.showModal();
                }}
              >
                Resume
              </button>
              <button
                className="menu"
                aria-label="Navigation"
                aria-expanded={open}
                onClick={() => toggle(!open)}
              >
                {open ? "×" : "☰"}
              </button>
            </div>
          </header>
          <div className="poster">
            <h1>Roman Raut</h1>
            <Reel track={track} />
            <div className="caption">
              <h3>Backend Developer</h3>
              <p>Based in Kathmandu, Nepal</p>
            </div>
          </div>
          <div className="credits">
            <a href={git}>GitHub</a>
            <a href="https://www.linkedin.com/in/meromanraut/">LinkedIn</a>
            <a href={yt}>YouTube</a>
            <a href="#projects">Explore projects</a>
          </div>
        </div>
        <div className="floating" hidden aria-hidden="true">
          <img src="/roman.jpg" alt="" />
        </div>
        <section id="about" className="split">
          <div className="photo">
            <Portrait />
          </div>
          <div>
            <h2>Off screen</h2>
            <p>
              I’m Roman, a film fan and seventh semester CSIT student at Vedas
              College. I like figuring out how things work, whether it’s a scene
              in a movie or the code behind a payment.
            </p>
            <p>
              When I’m away from my editor, I make course videos for GyanWalla
              and Hamro CSIT. Explaining a topic to other students is how I find
              the gaps in my own understanding.
            </p>
            <a className="link" href={yt}>
              Watch GyanWalla
            </a>
          </div>
        </section>
      </div>
      <main>
        <Work />
        <Skills />
        <section id="experience" className="split">
          <h2>Experience</h2>
          <div>
            <small>27 July to 6 November 2026</small>
            <h4>Backend Developer Intern</h4>
            <a className="link" href="https://nepfinitytechnologies.com/">
              Nepfinity Technologies
            </a>
            <p>
              At Nepfinity I worked on two commercial products. I wrote and
              documented APIs for Setu Pharma and tested backend changes across
              both the pharmacy and jewellery teams.
            </p>
            <div className="links">
              <a href="/certificate.pdf" target="_blank">
                Internship certificate
              </a>
              <a href="/recommendation.pdf" target="_blank">
                Recommendation letter
              </a>
            </div>
          </div>
        </section>
        <section className="split">
          <h2>Education</h2>
          <div>
            {[
              ["Vedas College", "B.Sc. CSIT, Tribhuvan University, Semester 7"],
              ["Premier Secondary School", "Grade XII, Science, 2022"],
              ["Mahendra Boudha Secondary School", "SEE, 2020"],
            ].map(([a, b]) => (
              <div key={a} className="school">
                <h4>{a}</h4>
                <small>{b}</small>
              </div>
            ))}
          </div>
        </section>
        <Contact />
        <footer className="row">
          <a className="signature" href="#home">
            Roman Raut
          </a>
          <a href="#home">Back to top</a>
        </footer>
      </main>
      <dialog ref={dialog} aria-label="Resume">
        <div className="row">
          <a href={cv} target="_blank">
            Open PDF
          </a>
          <a download href={cv}>
            Download CV
          </a>
          <button
            aria-label="Close resume"
            onClick={() => dialog.current.close()}
          >
            ×
          </button>
        </div>
        <iframe title="Roman Raut resume" src={cv + "#toolbar=0&view=FitH"} />
      </dialog>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
