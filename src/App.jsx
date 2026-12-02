
import { useEffect, useRef, useState } from "react";
import { birthday, gallery, storyPhoto } from "./data";

const nav = [
  { id: "story", label: "Story" },
  { id: "lookbook", label: "Lookbook" },
  { id: "countdown", label: "Countdown" },
  { id: "wish", label: "Make a Wish" },
  { id: "wishes", label: "Wishes" },
];

const WHATSAPP_NUMBER = "2347064696450";

function Star({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
    </svg>
  );
}

function Label({ children, dark = false }) {
  return <p className={`label${dark ? " label-dark" : ""}`}>{children}</p>;
}

function AmbientField() {
  return (
    <div className="ambient-field" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) return undefined;
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  return reduced;
}

function Soundtrack() {
  const audioRef = useRef(null);
  const [playbackState, setPlaybackState] = useState("starting");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.volume = 0.55;
    const handlePlaying = () => setPlaybackState("playing");
    const handlePause = () => setPlaybackState("paused");
    const handleError = () => setPlaybackState("error");

    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("error", handleError);
    audio.play().catch((error) => {
      setPlaybackState(error.name === "NotAllowedError" ? "blocked" : "error");
    });

    return () => {
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setPlaybackState("paused");
      return;
    }

    setPlaybackState("starting");
    audio.play().catch((error) => {
      setPlaybackState(error.name === "NotAllowedError" ? "blocked" : "error");
    });
  };

  const buttonLabel = {
    starting: "Starting music...",
    blocked: "Tap to start music",
    playing: "Pause music (playing)",
    paused: "Play music (paused)",
    error: "Retry music",
  }[playbackState];

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/audio/birthday-soundtrack.mp3"
        preload="auto"
        loop
        hidden
      />
      <button
        type="button"
        className="music-prompt"
        data-state={playbackState}
        onClick={togglePlayback}
        disabled={playbackState === "starting"}
        aria-label={`Music control: ${buttonLabel}`}
      >
        <span key={playbackState}>{buttonLabel}</span>
      </button>
    </>
  );
}

function Confetti({ count = 28, flowers = false }) {
  const pieces = Array.from({ length: count }, (_, i) => ({
    left: `${(i * 37 + 5) % 100}%`,
    delay: `${(i % (flowers ? 24 : 9)) * (flowers ? 0.035 : 0.055)}s`,
    duration: `${flowers ? 2.8 + (i % 7) * 0.2 : 1.6 + (i % 6) * 0.18}s`,
    drift: `${(i % 2 === 0 ? 1 : -1) * (flowers ? 25 + (i % 8) * 15 : 18 + (i % 5) * 12)}px`,
    scale: `${flowers ? 0.8 + (i % 5) * 0.12 : 0.75 + (i % 4) * 0.16}`,
    color: i % 3,
    shape: i % 2 === 0 ? "pill" : "ribbon",
  }));

  return (
    <div className={`confetti-field${flowers ? " flower-field" : ""}`} aria-hidden="true">
      {pieces.map((piece, i) => (
        <span
          key={i}
          className={`${flowers ? "flower-piece" : `confetti-piece confetti-${piece.color} confetti-${piece.shape}`}`}
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            "--drift": piece.drift,
            "--scale": piece.scale,
          }}
        >
          {flowers && ["🌸", "🌼", "🌺", "🌷", "💮"][i % 5]}
        </span>
      ))}
    </div>
  );
}

function HeroMedia({ reducedMotion }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const showVideo = !reducedMotion && !failed;
  const poster = "/assets/hero-portrait.jpeg";

  return (
    <div className={`hero-media${ready ? " is-ready" : ""}`} aria-hidden="true">
      <img
        className="hero-poster"
        src={poster}
        alt=""
        loading="eager"
        fetchPriority="high"
      />
      {showVideo && (
        <video
          className="hero-video"
          src="/assets/landing-video.mp4"
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          onPlaying={() => setReady(true)}
          onError={() => setFailed(true)}
        />
      )}
      <div className="hero-media-shade" />
      <div className="hero-orbits">
        <span className="hero-orbit hero-orbit-one" />
        <span className="hero-orbit hero-orbit-two" />
        <span className="hero-orbit-dot hero-orbit-dot-one" />
        <span className="hero-orbit-dot hero-orbit-dot-two" />
      </div>
      <span className="hero-media-caption">The birthday campaign film</span>
    </div>
  );
}

function Countdown() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const year = now.getFullYear();
  const start = new Date(year, 11, 2, 0, 0, 0, 0);
  const end = new Date(year, 11, 3, 0, 0, 0, 0);
  const isToday = now >= start && now < end;
  const target = now >= end ? new Date(year + 1, 11, 2, 0, 0, 0, 0) : start;
  const difference = Math.max(0, target - now);

  const remaining = {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };

  return (
    <section id="countdown" className="countdown-section" data-reveal>
      <div className="countdown-inner">
        <Label>Countdown to the Celebration</Label>
        <h2>Bright days ahead</h2>
        <p className="countdown-status">
          {isToday ? "The celebration is here. Happy birthday." : "Counting down to December 2."}
        </p>
        <div
          className="countdown-grid"
          role="timer"
          aria-label={isToday ? "The birthday celebration is today" : "Countdown to December 2"}
        >
          {Object.entries(remaining).map(([unit, value], index) => (
            <div
              className={`countdown-card${isToday ? " is-today" : ""}`}
              key={unit}
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` }}
            >
              <strong key={value} className="countdown-value">
                {String(value).padStart(2, "0")}
              </strong>
              <span>{unit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MakeAWish({ name, reducedMotion }) {
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(0);

  return (
    <section id="wish" className="wish-section" data-reveal>
      {!reducedMotion && burst > 0 && <Confetti key={burst} count={32} />}
      <div className="wish-inner">
        <Label>Make a Wish</Label>
        <h2>One bright intention</h2>
        <p>Close your eyes, count to three, and open the celebration.</p>
        <button
          type="button"
          className="button button-gold gift-button"
          aria-expanded={open}
          aria-controls="birthday-gift"
          onClick={() => {
            setOpen((value) => !value);
            setBurst((value) => value + 1);
          }}
        >
          {open ? "Close the wish" : "Open your wish"}
          <span aria-hidden="true">✦</span>
        </button>
        <div
          id="birthday-gift"
          className={`gift-card${open ? " open" : ""}`}
          aria-hidden={!open}
          aria-live="polite"
        >
          <div className="gift-card-inner">
            <Star className="gift-star" />
            <p className="gift-quote">
              “{name}, may courage guide every bold dream and joy shine through every step ahead.”
            </p>
            <p className="gift-caption">Keep becoming. Great things are ahead.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const WISHES_KEY = "kazeem-oluwadamilare-birthday-wishes";

function Wishes() {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHES_KEY) || "[]");
      setWishes(Array.isArray(saved) ? saved : []);
    } catch {
      setWishes([]);
    }
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) {
      setStatus("Please add your name and a short message.");
      return;
    }

    const next = [
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        name: cleanName.slice(0, 40),
        message: cleanMessage.slice(0, 240),
        at: Date.now(),
      },
      ...wishes,
    ];

    setWishes(next);
    let saved = true;
    try {
      localStorage.setItem(WISHES_KEY, JSON.stringify(next));
    } catch {
      saved = false;
    }

    setName("");
    setMessage("");

    const whatsappMessage = `Happy Birthday, Kazeem Oluwadamilare!\nFrom: ${cleanName}\n\n${cleanMessage}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatus(
      opened
        ? saved
          ? "Your wish is saved. Opening WhatsApp…"
          : "Your wish is added for this session. Opening WhatsApp…"
        : "Your wish is ready. Open WhatsApp to send it."
    );
  }

  return (
    <section id="wishes" className="wishes-section" data-reveal>
      <div className="wish-form-wrap" data-reveal>
        <Label>Letters to the Cover Star</Label>
        <h2>Leave a birthday wish</h2>
        <p className="privacy-note" id="wish-form-help">
          Wishes are saved on this device and sent directly to WhatsApp.
        </p>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="wish-name">Your name</label>
          <input
            id="wish-name"
            name="name"
            maxLength={40}
            placeholder="e.g. Tunde"
            value={name}
            aria-describedby="wish-form-help wish-form-status"
            onChange={(event) => {
              setName(event.target.value);
              if (status) setStatus("");
            }}
            required
          />
          <label htmlFor="wish-message">Your message</label>
          <textarea
            id="wish-message"
            name="message"
            maxLength={240}
            rows={4}
            placeholder="Write a warm birthday note..."
            value={message}
            aria-describedby="wish-form-help wish-form-status"
            onChange={(event) => {
              setMessage(event.target.value);
              if (status) setStatus("");
            }}
            required
          />
          <button type="submit" className="button button-gold send-button">
            Send wish <span aria-hidden="true">→</span>
          </button>
          <p role="status" id="wish-form-status" className="form-status">
            {status}
          </p>
        </form>
      </div>
      <div className="wish-list" data-reveal style={{ "--reveal-delay": "100ms" }}>
        <p className="wish-count">
          {wishes.length} {wishes.length === 1 ? "wish" : "wishes"}
        </p>
        {wishes.length === 0 ? (
          <p className="empty-wishes">Be the first to write in.</p>
        ) : (
          <ul>
            {wishes.map((wish) => (
              <li key={wish.id || wish.at} className="wish-item">
                <p>“{wish.message}”</p>
                <span>— {wish.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function LookbookCard({ item, index, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  const hasImage = Boolean(item.src) && !failed;

  return (
    <figure
      className="look-card"
      data-reveal
      style={{ "--reveal-delay": `${(index % 8) * 65}ms` }}
    >
      <button
        type="button"
        className="look-trigger"
        onClick={() => hasImage && onOpen(index)}
        aria-label={`View ${item.category}: ${item.caption}`}
        disabled={!hasImage}
      >
        <div className={`look-image${loaded ? " is-loaded" : ""}`}>
          {hasImage ? (
            <>
              {!loaded && <span className="photo-loader" aria-hidden="true">Loading photo…</span>}
              <img
                ref={imgRef}
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                onLoad={() => setLoaded(true)}
                onError={() => setFailed(true)}
              />
            </>
          ) : (
            <div className="look-placeholder">
              <span>LOOK {String(index + 1).padStart(2, "0")}</span>
              <Star />
            </div>
          )}
        </div>
      </button>
      <figcaption>
        <span>{item.kicker}</span>
        <p>{item.caption}</p>
      </figcaption>
    </figure>
  );
}

function Lightbox({ items, activeIndex, onClose, onSelect }) {
  const isOpen = activeIndex !== null;
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onSelect((activeIndex + 1) % items.length);
      if (event.key === "ArrowLeft") onSelect((activeIndex - 1 + items.length) % items.length);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, isOpen, items.length, onClose, onSelect]);

  if (!isOpen) return null;
  const item = items[activeIndex];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(event) => event.stopPropagation()}>
        <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Close preview">
          ✕
        </button>
        <div className="lightbox-media">
          <img src={item.src} alt={item.alt} />
        </div>
        <div className="lightbox-footer">
          <div>
            <span id="lightbox-title">
              {String(activeIndex + 1).padStart(2, "0")} · {item.category}
            </span>
            <p>{item.caption}</p>
          </div>
          <div className="lightbox-controls">
            <button
              type="button"
              onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous photo"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => onSelect((activeIndex + 1) % items.length)}
              aria-label="Next photo"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { name, greatBruce, malay, date } = birthday;
  const galleryFilters = ["Featured", "All Photos", "Portraits", "Style", "Memories"];
  const reducedMotion = usePrefersReducedMotion();
  const [celebration, setCelebration] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState("story");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState("Featured");
  const [visiblePhotoCount, setVisiblePhotoCount] = useState(8);
  const filteredGallery =
    galleryFilter === "Featured"
      ? gallery.filter((item) => item.featured)
      : galleryFilter === "All Photos"
        ? gallery
        : gallery.filter((item) => item.category === galleryFilter);
  const visiblePhotos = filteredGallery.slice(0, visiblePhotoCount);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      elements.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [galleryFilter, reducedMotion, visiblePhotoCount]);

  useEffect(() => {
    let frame = 0;

    function updateScroll() {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);

      let current = nav[0].id;
      for (const item of nav) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= 170) {
          current = item.id;
        }
      }
      setActiveNav(current);
    }

    function onScroll() {
      if (!frame) {
        frame = window.requestAnimationFrame(updateScroll);
      }
    }

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <div className="site">
      <AmbientField />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className="issue-strip">
        <Star /> <span>Birthday Edition</span> <b>·</b> <span>{greatBruce}</span> <b>·</b>
        <span>{malay}</span> <Star />
      </div>

      <header className={`topbar${scrolled ? " is-scrolled" : ""}${menuOpen ? " menu-open" : ""}`}>
        <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />
        <nav aria-label="Main">
          <a href="#top" className="brand" aria-label="Birthday issue home" onClick={() => setMenuOpen(false)}>
            <img className="brand-icon" src="/assets/nav-malay.png" alt="" />
            <span className="brand-title">
              {malay}
              <span>.</span>
            </span>
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <ul id="primary-nav" className={menuOpen ? "is-open" : ""}>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeNav === item.id ? "is-active" : ""}
                  aria-current={activeNav === item.id ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <HeroMedia reducedMotion={reducedMotion} />
          <div className="hero-scrim" aria-hidden="true" />
          {!reducedMotion && celebration > 0 && (
            <Confetti key={celebration} count={120} flowers />
          )}
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span aria-hidden="true" />
                A CELEBRATION OF KAZEEM
              </p>
              <h1 className="hero-title">
                <span className="hero-title-top">Happy Birthday</span>{" "}
                <span className="hero-title-name">{name}</span>
              </h1>
              <div className="hero-aliases">
                <span className="alias alias-gold">{greatBruce}</span>
                <span className="alias">{malay}</span>
              </div>
              <p className="hero-lead">
                For courage, growth, confidence, and every bright chapter still unfolding.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="button button-gold celebrate-button"
                  onClick={() => setCelebration((value) => value + 1)}
                >
                  Celebrate him <span aria-hidden="true">✦</span>
                </button>
                <a href="#lookbook" className="button button-outline outline-button">
                  Explore the lookbook
                </a>
              </div>
            </div>
            <div className="hero-footer">
              <div className="hero-date">
                <span>Celebration</span>
                <strong>{date}</strong>
              </div>
              <p className="hero-footer-note">The Great Bruce · Malay · Special Edition</p>
            </div>
          </div>
        </section>

        <section id="story" className="story-section" data-reveal>
          <figure className="story-photo-frame">
            <img
              className="story-photo"
              src={storyPhoto.src}
              alt={storyPhoto.alt}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="story-copy">
            <Label>The Birthday Story</Label>
            <h2>
              Dear <span>{name}</span>
            </h2>
            <p className="story-lead">
              May this new chapter bring you courage for every bold dream, strength for every challenge, and joy
              in every moment along the way.
            </p>
            <div className="story-body">
              <p>
                Keep growing into all that you’re meant to be. The Great Bruce, known as Malay, moves forward with
                bright energy, confidence, and possibility.
              </p>
            </div>
            <p className="story-signoff">Here’s to courage, becoming, and great things ahead.</p>
          </div>
        </section>

        <section id="lookbook" className="lookbook-section">
          <div className="section-head lookbook-heading" data-reveal>
            <div>
              <Label>The Style Lookbook</Label>
              <h2>
                A portrait of <em>{name}</em>
              </h2>
            </div>
            <p>Portraits, personal style, and memories—curated from the camera roll.</p>
          </div>
          <div className="gallery-filters" role="group" aria-label="Filter photos">
            {galleryFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`gallery-filter${galleryFilter === filter ? " is-active" : ""}`}
                aria-pressed={galleryFilter === filter}
                onClick={() => {
                  setGalleryFilter(filter);
                  setVisiblePhotoCount(8);
                  setLightboxIndex(null);
                }}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className="gallery-count" aria-live="polite">
            {galleryFilter === "Featured" ? "A curated selection" : `Showing ${visiblePhotos.length} of ${filteredGallery.length} photos`}
          </p>
          <div id="lookbook-grid" className="lookbook-grid">
            {visiblePhotos.map((item, index) => (
              <LookbookCard
                key={item.id}
                item={item}
                index={filteredGallery.indexOf(item)}
                onOpen={setLightboxIndex}
              />
            ))}
          </div>
          {filteredGallery.length > 8 && (
            <button
              type="button"
              className="button button-outline gallery-more"
              aria-controls="lookbook-grid"
              onClick={() =>
                setVisiblePhotoCount((count) =>
                  count >= filteredGallery.length ? 8 : Math.min(count + 8, filteredGallery.length)
                )
              }
            >
              {visiblePhotoCount >= filteredGallery.length ? "Show fewer photos" : "Show more photos"}
              <span aria-hidden="true">{visiblePhotoCount >= filteredGallery.length ? "↑" : "↓"}</span>
            </button>
          )}
        </section>

        <section className="moments-section" data-reveal>
          <div className="moments-inner">
            <div className="moments-heading">
              <Label dark>Chapters Ahead</Label>
              <h2>Forward, always.</h2>
            </div>
            <div className="moments-grid">
              {[
                ["The bold leap", "Meet new possibilities with courage and trust your momentum."],
                ["The quiet win", "Celebrate every step that carries you closer to what matters."],
                ["The bright yes", "Choose dreams that inspire confidence and growth."],
              ].map(([title, copy], index) => (
                <article key={title} data-reveal style={{ "--reveal-delay": `${index * 90}ms` }}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Countdown />
        <MakeAWish name={name} reducedMotion={reducedMotion} />
        <Wishes />
      </main>

      <footer data-reveal>
        <div className="footer-inner">
          <div>
            <p className="footer-brand">{name}</p>
            <p className="footer-meta">
              {greatBruce} · {malay} · {date}
            </p>
          </div>
          <nav aria-label="Footer">
            <a href="#top">Cover</a>
            {nav.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      <Soundtrack />

      <Lightbox
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
}
