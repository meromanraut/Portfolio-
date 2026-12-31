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
const linkedin = "https://www.linkedin.com/in/meromanraut/";
const external = { target: "_blank", rel: "noopener noreferrer" };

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
    "Clinical Management System",
    "Team project",
    "I built the patient API and other endpoints in Express. I also worked on authentication, payment integration and database access with TypeORM.",
    "TypeScript, Express, TypeORM, PostgreSQL",
  ],
  [
  "InstituteOS",
  "Learning project",
  "I built a full-stack institute management system to manage students, teachers, courses, enrollments, attendance and payments. It includes JWT authentication, role-based access control and a centralized dashboard.",
  "NestJS, Next.js, TypeScript, PostgreSQL, TypeORM, Docker",
  git + "/InstituteOS",
  "View source code on GitHub",
],
  
  [
    "School Management System",
    "Learning project",
    "I connected a TypeScript student records project to PostgreSQL. The SQL work is available on GitHub.",
    "TypeScript, SQL, PostgreSQL",
    git + "/Student_Mang_sys_postgres-",
    "View SQL on GitHub",
  ],
  [
    "Personal Portfolio",
    "Personal project",
    <>
      I designed and developed my personal portfolio at{" "}
      <a className="link" href="https://romanraut.com.np/" {...external}>
        romanraut.com.np
      </a>{" "}
      with a cinematic filmstrip, scroll-driven animations and an interactive
      portrait. I also built a responsive layout and integrated a contact form
      using the Resend API.
    </>,
    "React, JavaScript, CSS, Node.js, Resend API",
    git + "/Portfolio-",
    "View source code on GitHub",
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
// Keep the portrait fourth even when skills are reordered.
const films = [
  "nestjs",
  "nodejs",
  "python",
  "roman",
  "typescript",
  "javascript",
  "express",
  "react",
  "postgresql",
].map((id) =>
  id === "roman" ? [id, "Roman Raut"] : skills.find((skill) => skill[0] === id),
);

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
  const [filter, setFilter] = useState("All");
  const section = useRef(null);

  useEffect(() => {
    const el = section.current;
    const cards = el.querySelectorAll(".skill");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointer;
    let tilted;

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      el.classList.remove("spotlight-active");
      tilted?.style.removeProperty("--tilt-x");
      tilted?.style.removeProperty("--tilt-y");
      tilted = null;
    }

    function paint() {
      frame = 0;
      const { clientX, clientY, pointerType } = pointer;
      // Batch layout reads before writing to the cards.
      const bounds = Array.from(cards, (card) => card.getBoundingClientRect());
      el.classList.add("spotlight-active");
      let next = null;
      cards.forEach((card, i) => {
        const { left, top, width, height } = bounds[i];
        const x = clientX - left,
          y = clientY - top;
        card.style.setProperty("--glow-x", x + "px");
        card.style.setProperty("--glow-y", y + "px");
        if (
          pointerType === "mouse" &&
          x >= 0 &&
          x < width &&
          y >= 0 &&
          y < height
        ) {
          next = card;
          card.style.setProperty("--tilt-x", (0.5 - y / height) * 12 + "deg");
          card.style.setProperty("--tilt-y", (x / width - 0.5) * 12 + "deg");
        }
      });
      if (tilted && tilted !== next) {
        tilted.style.removeProperty("--tilt-x");
        tilted.style.removeProperty("--tilt-y");
      }
      tilted = next;
    }

    function move(event) {
      if (reduced.matches) return;
      pointer = event;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", reset);
    el.addEventListener("pointercancel", reset);
    reduced.addEventListener("change", reset);
    return () => {
      reset();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
      el.removeEventListener("pointerleave", reset);
      el.removeEventListener("pointercancel", reset);
      reduced.removeEventListener("change", reset);
    };
  }, [filter]);

  return (
    <section id="skills" ref={section}>
      <h2>Skills</h2>
      <div className="filters">
        {["All", ...groups].map((group) => (
          <button
            key={group}
            aria-pressed={filter === group}
            onClick={() => setFilter(group)}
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
  const [art, setArt] = useState(false);
  const button = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    const track = button.current.closest(".filmTrack");
    const reset = () => setArt(false);
    track?.addEventListener("portraitreset", reset);
    return () => track?.removeEventListener("portraitreset", reset);
  }, []);

  return (
    <button
      type="button"
      ref={button}
      className={art ? "portrait art" : "portrait"}
      aria-label="Switch between photo and illustration"
      aria-pressed={art}
      onPointerDown={(e) => {
        input.current = e.pointerType;
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setArt(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setArt(false);
      }}
      onClick={(e) => {
        if (e.detail === 0 || input.current !== "mouse")
          setArt((value) => !value);
      }}
    >
      <img className="original-photo" src="/roman.jpg" alt="Roman Raut" />
      <img className="ghibli-photo" src="/art.webp" alt="" decoding="async" />
    </button>
  );
}

function About() {
  const section = useRef(null);
  useEffect(() => {
    const about = section.current;
    if (!about) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let cursor = null;
    function placeGlow(x, y) {
      about.style.setProperty("--mouse-x", x);
      about.style.setProperty("--mouse-y", y);
    }
    function update() {
      frame = 0;
      if (reduced.matches) {
        about.style.removeProperty("--rotation");
        about.style.removeProperty("--movement");
        placeGlow("30%", "50%");
        return;
      }
      const rect = about.getBoundingClientRect();
      const height = window.innerHeight;
      if (rect.bottom < 0 || rect.top > height) return;
      const progress = (height - rect.top) / (height + rect.height);
      about.style.setProperty("--rotation", progress * 180 + "deg");
      about.style.setProperty("--movement", (progress - 0.5) * 100 + "px");
      if (desktop.matches && cursor)
        placeGlow(cursor.x - rect.left + "px", cursor.y - rect.top + "px");
      else if (!desktop.matches)
        placeGlow(30 + progress * 40 + "%", 20 + progress * 60 + "%");
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function pointer(e) {
      if (!desktop.matches || reduced.matches || e.pointerType === "touch")
        return;
      cursor = { x: e.clientX, y: e.clientY };
      queue();
    }
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    about.addEventListener("pointermove", pointer);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
      about.removeEventListener("pointermove", pointer);
    };
  }, []);
  return (
    <section
      ref={section}
      id="about"
      className="about-section"
      aria-labelledby="about-title"
    >
      <div className="about-background" aria-hidden="true" />
      <div className="lens-stage">
        <div className="lens-dial" aria-hidden="true">
          <span className="dial-ticks" />
          <span className="dial-track" />
          <span className="dial-orbit" />
        </div>
        {/* The floating portrait lands on this exact rectangle. */}
        <div className="photo">
          <Portrait />
        </div>
      </div>
      <div className="about-copy">
        <h2 id="about-title">About Me</h2>
        <p>
          I'm Roman Raut, a backend developer, currently pursuing a B.Sc. in
          Computer Science and Information Technology at Vedas College.
        </p>
        <p>
          I build backend systems and RESTful APIs using NestJS, TypeScript,
          PostgreSQL and TypeORM, with experience in authentication, payment
          integration and database design.
        </p>
        <p>
          During my internship at Nepfinity Technologies, I contributed to Setu
          Pharma and Setu Jewellery.
        </p>
        <p>
          Beyond development, I create educational content for CSIT students
          through{" "}
          <a className="link" href={yt} {...external}>
            GyanWalla
          </a>{" "}
          and Hamro CSIT.
        </p>
      </div>
    </section>
  );
}

// The reel and About own their own images. Only the transition uses the floating copy.

function useFilmScroll(track, pause) {
  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const hero = root.querySelector(".intro");
    const reel = root.querySelector(".reel");
    const still = reel?.querySelector(".still");
    const floating = root.querySelector(".floating");
    const about = root.querySelector("#about");
    const target = about?.querySelector(".photo");
    if (!hero || !still || !floating || !about || !target) {
      console.warn(
        "Film animation disabled. Check .intro, .reel .still, .floating and #about .photo.",
      );
      root.classList.add("about-ready");
      root.style.setProperty("--copy", "1");
      return;
    }
    const media = matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height: 680px)",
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
      const distance = Math.max(1, about.offsetTop);
      const p = media.matches
        ? clamp(Math.round(-root.getBoundingClientRect().top) / distance)
        : 0;
      const ready = p === 1 || !media.matches;
      if (!ready && root.classList.contains("about-ready"))
        root.dispatchEvent(new Event("portraitreset"));
      root.classList.toggle("about-ready", ready);
      if (p === previous && (p === 0 || p === 1)) return;
      previous = p;
      if (p > 0 && !root.classList.contains("rolling")) pause(false);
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
      css.setProperty("--copy", media.matches ? ease((p - 0.78) / 0.22) : 1);
      root.classList.toggle("rolling", p > 0);
      hero.inert = p > 0.2;
      about.inert = p > 0 && p < 1;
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
      // Interpolate from the film frame ratio to the actual portrait ratio.
      floating.style.height =
        mix(src.height, (width * dest.height) / Math.max(1, dest.width), zoom) +
        "px";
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
    function refresh() {
      previous = -1;
      update();
    }
    media.addEventListener("change", refresh);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", refresh);
    };
  }, [track, pause]);
}

function Reel({ track }) {
  const swiped = useRef(false);
  const [idx, set] = useState(0),
    [play, run] = useState(false),
    start = useRef(null);
  useFilmScroll(track, run);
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
        onPointerCancel={() => {
          start.current = null;
        }}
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
                  tabIndex={Math.abs(x) > 3 ? -1 : 0}
                  onClick={() =>
                    document.getElementById("about").scrollIntoView()
                  }
                >
                  <img src="/roman.jpg" alt="Roman Raut" />
                </button>
              ) : (
                <button
                  className="posterLogo"
                  tabIndex={Math.abs(x) > 3 ? -1 : 0}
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
      {projects.map(([title, team, text, tools, url, label], i) =>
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
                  <a {...external} className="link" href={url}>
                    {label ?? "Visit product website"}
                  </a>
                ) : (
                  <small>Private repository</small>
                )}
              </div>
            )}
          </article>
        ),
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
        encodeURIComponent(data.message + "\n" + data.email),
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
              : "Direct sending is unavailable. Open your draft in your email app below.",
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
          <a {...external} href={git}>
            GitHub
          </a>
          <a {...external} href={linkedin}>
            LinkedIn
          </a>
          <a {...external} href={yt}>
            YouTube
          </a>
          <a {...external} href="https://www.facebook.com/me.roman.raut">
            Facebook
          </a>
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
                ),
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
              
            </div>
          </div>
          <div className="credits">
            <a {...external} href={git}>
              GitHub
            </a>
            <a {...external} href={linkedin}>
              LinkedIn
            </a>
            <a {...external} href={yt}>
              YouTube
            </a>
            <a href="#projects">Explore projects</a>
          </div>
        </div>
        <div className="floating" hidden aria-hidden="true">
          <img src="/roman.jpg" alt="" />
        </div>
        <About />
      </div>
      <main>
        <Work />
        <Skills />
        <section id="experience" className="split">
          <h2>Experience</h2>
          <div>
            <small>27 July to 6 November 2026</small>
            <h4>Backend Developer Intern</h4>
            <a
              {...external}
              className="link"
              href="https://nepfinitytechnologies.com/"
            >
              Nepfinity Technologies
            </a>
            <p>
              At Nepfinity I worked on two commercial products. I wrote and
              documented APIs for Setu Pharma and tested backend changes across
              both the pharmacy and jewellery teams.
            </p>
            <div className="links">
              <a {...external} href="/certificate.pdf">
                Internship certificate
              </a>
              <a {...external} href="/recommendation.pdf">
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
          <a {...external} href={cv}>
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
        <iframe
          loading="lazy"
          title="Roman Raut resume"
          src={cv + "#toolbar=0&view=FitH"}
        />
      </dialog>
    </div>
  );
}
// Start the title animation in its final typeface, with a bounded wait on slow connections.
async function initializePortfolio() {
  const root = createRoot(document.getElementById("root"));
  let timeout;
  try {
    await Promise.race([
      document.fonts?.load('400 100px "Bebas Neue"'),
      new Promise((resolve) => {
        timeout = setTimeout(resolve, 800);
      }),
    ]);
  } catch (error) {
    console.warn("Font loading failed:", error);
  } finally {
    clearTimeout(timeout);
    root.render(<App />);
    // React mounts after the browser may have tried to resolve a shared section link.
    const fragment = location.hash.slice(1);
    if (fragment)
      requestAnimationFrame(() =>
        document
          .getElementById(fragment)
          ?.scrollIntoView({ behavior: "instant" }),
      );
  }
}
initializePortfolio();
