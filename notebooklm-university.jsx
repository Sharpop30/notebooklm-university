import { useState, useEffect, useRef } from "react";
import { BookOpen, Brain, Lightbulb, Rocket, ChevronDown, ChevronUp, Star, Zap, Target, Users, Mic, Video, Map, BarChart3, FileText, GraduationCap, Sparkles, ArrowRight, CheckCircle, Play, Award, Layers, Globe, MessageCircle, PenTool } from "lucide-react";

// ─── Animated Counter ───────────────────────────────────────────
function AnimatedCounter({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Collapsible ────────────────────────────────────────────────
function Collapsible({ title, icon: Icon, children, defaultOpen = false, color = "#7C3AED" }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{
      background: "white", borderRadius: 20, marginBottom: 16,
      boxShadow: open ? `0 8px 32px ${color}22` : "0 2px 12px rgba(0,0,0,0.06)",
      border: `2px solid ${open ? color : "#E9E5F5"}`,
      transition: "all 0.3s ease", overflow: "hidden"
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", padding: "20px 24px",
        display: "flex", alignItems: "center", flexDirection: "row-reverse", gap: 14,
        background: open ? `linear-gradient(135deg, ${color}08, ${color}15)` : "transparent",
        border: "none", cursor: "pointer", transition: "all 0.3s ease"
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
          background: `linear-gradient(135deg, ${color}, ${color}CC)`, color: "white", flexShrink: 0
        }}>
          <Icon size={22} />
        </div>
        <span style={{
          flex: 1, textAlign: "right", fontSize: 18, fontWeight: 700,
          color: "#1E1B4B", fontFamily: "'Heebo', sans-serif"
        }}>{title}</span>
        <div style={{
          width: 36, height: 36, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
          background: open ? color : "#F3F0FF", color: open ? "white" : color, transition: "all 0.3s ease",
          flexShrink: 0
        }}>
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>
      <div style={{
        maxHeight: open ? 2000 : 0, overflow: "hidden",
        transition: "max-height 0.5s ease", padding: open ? "0 24px 24px" : "0 24px"
      }}>
        <div style={{ paddingTop: 8 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── NavCard ────────────────────────────────────────────────────
function NavCard({ number, title, subtitle, icon: Icon, color, onClick, emoji }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `linear-gradient(135deg, ${color}, ${color}DD)` : "white",
        borderRadius: 24, padding: 32, cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        transform: hovered ? "translateY(-8px) scale(1.02)" : "translateY(0)",
        boxShadow: hovered ? `0 20px 40px ${color}44` : "0 4px 20px rgba(124,58,237,0.08)",
        border: `2px solid ${hovered ? "transparent" : "#E9E5F5"}`,
        position: "relative", overflow: "hidden",
        flex: "1 1 280px", minWidth: 260, maxWidth: 400,
        direction: "rtl"
      }}
    >
      <div style={{
        position: "absolute", top: -30, left: -30, width: 120, height: 120, borderRadius: "50%",
        background: hovered ? "rgba(255,255,255,0.15)" : `${color}08`, transition: "all 0.4s ease"
      }} />
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 16,
        background: hovered ? "rgba(255,255,255,0.2)" : `${color}12`,
        padding: "6px 16px", borderRadius: 50, fontSize: 14, fontWeight: 800,
        color: hovered ? "white" : color, fontFamily: "'Heebo', sans-serif",
        transition: "all 0.3s ease"
      }}>
        <span style={{ fontSize: 18 }}>{emoji}</span> שלב {number}
      </div>
      <div style={{
        width: 64, height: 64, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center",
        background: hovered ? "rgba(255,255,255,0.2)" : `linear-gradient(135deg, ${color}15, ${color}25)`,
        marginBottom: 20, transition: "all 0.3s ease"
      }}>
        <Icon size={32} color={hovered ? "white" : color} />
      </div>
      <h3 style={{
        fontSize: 22, fontWeight: 800, color: hovered ? "white" : "#1E1B4B",
        marginBottom: 8, fontFamily: "'Heebo', sans-serif", transition: "all 0.3s ease"
      }}>{title}</h3>
      <p style={{
        fontSize: 15, color: hovered ? "rgba(255,255,255,0.85)" : "#6B7280",
        lineHeight: 1.7, fontFamily: "'Heebo', sans-serif", margin: 0, transition: "all 0.3s ease"
      }}>{subtitle}</p>
      <div style={{
        display: "flex", alignItems: "center", flexDirection: "row-reverse", gap: 8, marginTop: 20,
        color: hovered ? "white" : color, fontWeight: 700, fontSize: 15,
        fontFamily: "'Heebo', sans-serif", transition: "all 0.3s ease"
      }}>
        <ArrowRight size={18} style={{
          transform: hovered ? "translateX(-4px)" : "translateX(0)",
          transition: "transform 0.3s ease", rotate: "180deg"
        }} />
        התחל ללמוד
      </div>
    </div>
  );
}

// ─── Feature Pill ───────────────────────────────────────────────
function FeaturePill({ icon: Icon, label, color = "#7C3AED" }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 18px",
      background: `${color}10`, borderRadius: 50, fontSize: 14, fontWeight: 600,
      color, fontFamily: "'Heebo', sans-serif", border: `1px solid ${color}20`,
      flexDirection: "row-reverse"
    }}>
      <Icon size={16} /> {label}
    </div>
  );
}

// ─── Mini Quiz ───────────────────────────────────────────────────
function MiniQuiz({ question, options, correctIndex }) {
  const [selected, setSelected] = useState(null);
  const colors = ["#7C3AED", "#EC4899", "#F59E0B", "#10B981"];
  return (
    <div style={{
      background: "linear-gradient(135deg, #F5F3FF, #FDF2F8)", borderRadius: 20,
      padding: 28, marginTop: 20, border: "2px solid #E9E5F5", direction: "rtl"
    }}>
      <div style={{ display: "flex", alignItems: "center", flexDirection: "row-reverse", gap: 10, marginBottom: 18 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
          background: "linear-gradient(135deg, #F59E0B, #EF4444)", color: "white"
        }}>
          <Zap size={18} />
        </div>
        <span style={{ fontSize: 16, fontWeight: 800, color: "#1E1B4B", fontFamily: "'Heebo', sans-serif" }}>
          בוחן מהיר!
        </span>
      </div>
      <p style={{ fontSize: 16, fontWeight: 600, color: "#1E1B4B", marginBottom: 16, fontFamily: "'Heebo', sans-serif", textAlign: "right" }}>
        {question}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {options.map((opt, i) => {
          const isCorrect = i === correctIndex;
          const isSelected = selected === i;
          return (
            <button key={i} onClick={() => setSelected(i)} style={{
              padding: "14px 20px", borderRadius: 14, border: "2px solid",
              borderColor: isSelected ? (isCorrect ? "#10B981" : "#EF4444") : "#E9E5F5",
              background: isSelected ? (isCorrect ? "#10B98115" : "#EF444415") : "white",
              cursor: selected !== null ? "default" : "pointer",
              textAlign: "right", fontSize: 15, fontWeight: 600,
              color: isSelected ? (isCorrect ? "#059669" : "#DC2626") : "#4B5563",
              fontFamily: "'Heebo', sans-serif", transition: "all 0.3s ease",
              display: "flex", alignItems: "center", flexDirection: "row-reverse", gap: 12
            }}>
              <span style={{
                width: 32, height: 32, borderRadius: 10, display: "inline-flex", alignItems: "center", justifyContent: "center",
                background: isSelected ? (isCorrect ? "#10B981" : "#EF4444") : `${colors[i]}15`,
                color: isSelected ? "white" : colors[i], fontWeight: 800, fontSize: 14, flexShrink: 0
              }}>
                {isSelected ? (isCorrect ? "✓" : "✗") : ["א", "ב", "ג", "ד"][i]}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <div style={{
          marginTop: 16, padding: "14px 20px", borderRadius: 14, textAlign: "right",
          background: selected === correctIndex ? "#10B98118" : "#F59E0B18",
          border: `1px solid ${selected === correctIndex ? "#10B98140" : "#F59E0B40"}`,
          fontSize: 14, fontWeight: 600,
          color: selected === correctIndex ? "#059669" : "#92400E",
          fontFamily: "'Heebo', sans-serif"
        }}>
          {selected === correctIndex
            ? "🎉 נכון! אתם בדרך הנכונה להיות מובילי למידה עם AI!"
            : "💡 לא בדיוק! זו בדיוק הסיבה שאנחנו כאן. התשובה הנכונה מסומנת למעלה."}
        </div>
      )}
    </div>
  );
}

// ─── Info Card ───────────────────────────────────────────────────
function InfoCard({ emoji, title, desc, color }) {
  return (
    <div style={{
      background: `${color}08`, borderRadius: 16, padding: 20,
      border: `1px solid ${color}20`, textAlign: "right"
    }}>
      <span style={{ fontSize: 32, display: "block", marginBottom: 10 }}>{emoji}</span>
      <div style={{ fontWeight: 800, color: "#1E1B4B", marginBottom: 4, fontSize: 15, fontFamily: "'Heebo', sans-serif" }}>{title}</div>
      <div style={{ fontSize: 13, color: "#6B7280", fontWeight: 600, fontFamily: "'Heebo', sans-serif" }}>{desc}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function NotebookLMUniversity() {
  const [activeSection, setActiveSection] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const sectionRefs = [useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (idx) => {
    setActiveSection(idx);
    sectionRefs[idx]?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const base = {
    fontFamily: "'Heebo', -apple-system, sans-serif",
    direction: "rtl", color: "#1E1B4B",
    background: "#FAFAFE", minHeight: "100vh", overflowX: "hidden"
  };

  return (
    <div style={base}>

      {/* ══════════ STICKY NAV ══════════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrollY > 50 ? "rgba(255,255,255,0.92)" : "transparent",
        backdropFilter: scrollY > 50 ? "blur(20px)" : "none",
        borderBottom: scrollY > 50 ? "1px solid #E9E5F5" : "none",
        transition: "all 0.3s ease", padding: "12px 0", direction: "rtl"
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexDirection: "row-reverse" }}>
            <div style={{
              width: 42, height: 42, borderRadius: 14,
              background: "linear-gradient(135deg, #7C3AED, #EC4899)",
              display: "flex", alignItems: "center", justifyContent: "center", color: "white"
            }}>
              <GraduationCap size={24} />
            </div>
            <span style={{
              fontSize: 18, fontWeight: 900,
              color: scrollY > 50 ? "#7C3AED" : "white",
              transition: "color 0.3s ease"
            }}>
              אוניברסיטת NotebookLM
            </span>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["מה זה?", "שיפור למידה", "שימושים"].map((label, i) => (
              <button key={i} onClick={() => scrollToSection(i)} style={{
                padding: "8px 16px", borderRadius: 50, border: "none",
                background: activeSection === i ? "#7C3AED" : (scrollY > 50 ? "#F3F0FF" : "rgba(255,255,255,0.15)"),
                color: activeSection === i ? "white" : (scrollY > 50 ? "#7C3AED" : "white"),
                fontSize: 13, fontWeight: 700, cursor: "pointer",
                fontFamily: "'Heebo', sans-serif", transition: "all 0.3s ease"
              }}>{label}</button>
            ))}
          </div>
        </div>
      </nav>

      {/* ══════════ HERO ══════════ */}
      <header style={{
        position: "relative",
        background: "linear-gradient(135deg, #4C1D95 0%, #7C3AED 30%, #A855F7 55%, #EC4899 80%, #F472B6 100%)",
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", textAlign: "center", direction: "rtl"
      }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: [200, 300, 150, 250, 180, 220][i],
            height: [200, 300, 150, 250, 180, 220][i],
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(255,255,255,${0.04 + i * 0.01}) 0%, transparent 70%)`,
            top: `${[10, 60, 20, 70, 40, 80][i]}%`,
            left: `${[5, 70, 40, 85, 15, 55][i]}%`,
            transform: `translateY(${scrollY * (0.1 + i * 0.05)}px)`,
            transition: "transform 0.1s linear"
          }} />
        ))}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.03,
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />

        <div style={{ position: "relative", zIndex: 10, maxWidth: 860, padding: "120px 24px 80px" }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)",
            padding: "10px 24px", borderRadius: 50, marginBottom: 32,
            border: "1px solid rgba(255,255,255,0.2)", flexDirection: "row-reverse"
          }}>
            <Sparkles size={18} color="white" />
            <span style={{ color: "white", fontSize: 14, fontWeight: 700, letterSpacing: 0.5 }}>
              קורס אינטראקטיבי חינמי למובילי למידה
            </span>
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: "clamp(36px, 7vw, 68px)", fontWeight: 900, color: "white",
            lineHeight: 1.15, marginBottom: 24, letterSpacing: -1
          }}>
            ברוכים הבאים ל
            <br />
            <span style={{
              background: "linear-gradient(90deg, #FDE68A, #FBBF24, #F59E0B)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block"
            }}>
              אוניברסיטת
            </span>
            <br />
            NotebookLM
          </h1>

          <p style={{
            fontSize: "clamp(16px, 2.5vw, 21px)", color: "rgba(255,255,255,0.88)",
            maxWidth: 640, margin: "0 auto 40px", lineHeight: 1.8, fontWeight: 500
          }}>
            המדריך האינטראקטיבי שלכם לשליטה בכלי AI מבית גוגל —
            המיועד במיוחד <strong style={{ color: "white" }}>למובילי למידה בארגון</strong>.
            אין צורך בניסיון קודם. רק סקרנות!
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollToSection(0)} style={{
              padding: "16px 36px", borderRadius: 50, border: "none",
              background: "white", color: "#7C3AED", fontSize: 17, fontWeight: 800,
              cursor: "pointer", fontFamily: "'Heebo', sans-serif",
              boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
              display: "flex", alignItems: "center", gap: 10, flexDirection: "row-reverse"
            }}>
              <Play size={20} /> התחל ללמוד
            </button>
            <button onClick={() => scrollToSection(2)} style={{
              padding: "16px 36px", borderRadius: 50,
              border: "2px solid rgba(255,255,255,0.4)",
              background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)",
              color: "white", fontSize: 17, fontWeight: 800,
              cursor: "pointer", fontFamily: "'Heebo', sans-serif",
              display: "flex", alignItems: "center", gap: 10, flexDirection: "row-reverse"
            }}>
              <Rocket size={20} /> ראה שימושים
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 48, justifyContent: "center", marginTop: 60, flexWrap: "wrap" }}>
            {[
              { value: 80, suffix: "+", label: "שפות נתמכות" },
              { value: 180, suffix: "+", label: "מדינות זמינות" },
              { value: 3, suffix: "", label: "מודולי למידה" }
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 38, fontWeight: 900, color: "white" }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          animation: "bounce 2s infinite"
        }}>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: 700 }}>גללו למטה לגילוי</span>
          <ChevronDown size={24} color="rgba(255,255,255,0.6)" />
        </div>
      </header>

      {/* ══════════ CARDS ROW ══════════ */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "#F3F0FF", padding: "8px 20px", borderRadius: 50,
            marginBottom: 20, color: "#7C3AED", fontSize: 14, fontWeight: 800,
            flexDirection: "row-reverse"
          }}>
            <Target size={16} /> מסלול הלמידה שלכם
          </div>
          <h2 style={{
            fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 900, color: "#1E1B4B",
            lineHeight: 1.2, marginBottom: 16
          }}>
            בחרו את <span style={{ color: "#7C3AED" }}>ההרפתקה</span> שלכם
          </h2>
          <p style={{ fontSize: 18, color: "#6B7280", maxWidth: 620, margin: "0 auto", fontWeight: 600, lineHeight: 1.7 }}>
            כל מודול עצמאי ואינטראקטיבי. התחילו מההתחלה או קפצו ישר למה שמעניין אתכם.
          </p>
        </div>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
          <NavCard
            number={1} emoji="🔍"
            title="מה זה NotebookLM?"
            subtitle="גלו את עוזר המחקר של גוגל מבוסס AI — מה הוא עושה, איך הוא עובד, ולמה כולם מדברים עליו."
            icon={BookOpen} color="#7C3AED"
            onClick={() => scrollToSection(0)}
          />
          <NavCard
            number={2} emoji="🚀"
            title="שדרגו את הלמידה הארגונית"
            subtitle="גלו כיצד NotebookLM משנה את האופן שבו ארגונים מייצרים תוכן לימודי ומנהלים ידע."
            icon={Brain} color="#EC4899"
            onClick={() => scrollToSection(1)}
          />
          <NavCard
            number={3} emoji="💡"
            title="שימושים בעולם הלמידה הארגונית"
            subtitle="דוגמאות פרקטיות — ממנהלי L&D ועד מנחים — מצאו את זרימת העבודה המושלמת עבורכם."
            icon={Lightbulb} color="#F59E0B"
            onClick={() => scrollToSection(2)}
          />
        </div>
      </section>

      {/* ══════════ SECTION 1: מה זה NotebookLM ══════════ */}
      <section ref={sectionRefs[0]} style={{
        maxWidth: 900, margin: "0 auto", padding: "60px 24px 80px", scrollMarginTop: 80
      }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ fontSize: 48 }}>🔍</span>
          <h2 style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 900, color: "#1E1B4B", marginTop: 12, marginBottom: 16 }}>
            מה זה <span style={{ color: "#7C3AED" }}>NotebookLM</span>?
          </h2>
          <p style={{ fontSize: 18, color: "#6B7280", maxWidth: 600, margin: "0 auto", fontWeight: 600, lineHeight: 1.8 }}>
            תדמיינו עוזר לימוד חכם ביותר שקורא את כל החומרים שלכם ולעולם לא שוכח — ועכשיו הוא בחינם ומוכן לעבוד.
          </p>
        </div>

        {/* Intro block */}
        <div style={{
          background: "linear-gradient(135deg, #7C3AED08, #EC489908)",
          borderRadius: 24, padding: 36, marginBottom: 32, border: "2px solid #E9E5F5", direction: "rtl"
        }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 20, flexWrap: "wrap", flexDirection: "row-reverse" }}>
            <div style={{
              width: 80, height: 80, borderRadius: 24,
              background: "linear-gradient(135deg, #7C3AED, #A855F7)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              <BookOpen size={40} color="white" />
            </div>
            <div style={{ flex: 1, minWidth: 250 }}>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: "#1E1B4B", marginBottom: 12, fontFamily: "'Heebo', sans-serif" }}>
                ההסבר הפשוט
              </h3>
              <p style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.9, marginBottom: 16, fontFamily: "'Heebo', sans-serif" }}>
                <strong>NotebookLM</strong> הוא כלי חינמי מבית <strong>Google</strong> שפועל כעוזר מחקר וירטואלי.
                מעלים מסמכים — PDF, Google Docs, אתרי אינטרנט, סרטוני YouTube — והוא קורא הכל.
                לאחר מכן שואלים שאלות, והוא עונה <em>אך ורק על בסיס המסמכים שלכם</em>. לא מידע אקראי מהאינטרנט. רק המקורות שלכם!
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "flex-end" }}>
                <FeaturePill icon={FileText} label="PDF ומסמכים" />
                <FeaturePill icon={Globe} label="אתרי אינטרנט" color="#EC4899" />
                <FeaturePill icon={Video} label="סרטוני YouTube" color="#F59E0B" />
                <FeaturePill icon={Layers} label="מצגות גוגל" color="#10B981" />
              </div>
            </div>
          </div>
        </div>

        <Collapsible title="איך זה עובד בפועל?" icon={Brain} defaultOpen={true}>
          <div style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.9, direction: "rtl" }}>
            <p style={{ marginBottom: 16, fontFamily: "'Heebo', sans-serif" }}>
              NotebookLM משתמש בטכנולוגיה שנקראת <strong>RAG (Retrieval Augmented Generation)</strong>.
              לא צריך לזכור את השם — הנה הגרסה הפשוטה:
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { step: "1", emoji: "📤", text: "מעלים את המקורות שלכם (מסמכים, קישורים, סרטונים)" },
                { step: "2", emoji: "🧠", text: "ה-AI של גוגל (Gemini) קורא ומבין הכל" },
                { step: "3", emoji: "💬", text: "שואלים שאלות בשפה טבעית" },
                { step: "4", emoji: "✨", text: "מקבלים תשובות המבוססות אך ורק על המקורות — עם ציטוטים!" }
              ].map((item) => (
                <div key={item.step} style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "14px 20px",
                  background: "#F5F3FF", borderRadius: 14, flexDirection: "row-reverse"
                }}>
                  <span style={{ fontSize: 28 }}>{item.emoji}</span>
                  <div style={{ fontFamily: "'Heebo', sans-serif" }}>
                    <span style={{ fontWeight: 800, color: "#7C3AED", fontSize: 13, marginLeft: 8 }}>שלב {item.step}</span>
                    <span style={{ fontWeight: 600 }}>{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Collapsible>

        <Collapsible title="מה הופך אותו למיוחד?" icon={Star} color="#EC4899">
          <div style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.9, direction: "rtl" }}>
            <p style={{ marginBottom: 16, fontFamily: "'Heebo', sans-serif" }}>
              בניגוד לצ'אטבוטים רגילים שמושכים תשובות מכל האינטרנט (ולפעמים ממציאים!),
              NotebookLM <strong>נשאר מחובר למקורות שלכם</strong>. המשמעות:
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                { icon: CheckCircle, title: "ללא המצאות", desc: "תשובות מגיעות רק מהמקורות שהעליתם", color: "#10B981" },
                { icon: FileText, title: "ציטוטים מדויקים", desc: "כל תשובה מקושרת בחזרה לקטע המדויק", color: "#7C3AED" },
                { icon: MessageCircle, title: "שיחה טבעית", desc: "שואלים שאלות כמו עם עמית לעבודה", color: "#EC4899" },
                { icon: Globe, title: "+80 שפות", desc: "עובד בעברית ובמעל ל-80 שפות נוספות", color: "#F59E0B" }
              ].map((f, i) => (
                <div key={i} style={{
                  background: `${f.color}08`, borderRadius: 16, padding: 20,
                  border: `1px solid ${f.color}20`, textAlign: "right"
                }}>
                  <f.icon size={24} color={f.color} style={{ marginBottom: 8 }} />
                  <div style={{ fontWeight: 800, color: "#1E1B4B", marginBottom: 4, fontSize: 15, fontFamily: "'Heebo', sans-serif" }}>{f.title}</div>
                  <div style={{ fontSize: 14, color: "#6B7280", fontWeight: 600, fontFamily: "'Heebo', sans-serif" }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </Collapsible>

        <Collapsible title="לוח הסטודיו — מפעל התוכן שלכם" icon={Sparkles} color="#F59E0B">
          <div style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.9, direction: "rtl" }}>
            <p style={{ marginBottom: 16, fontFamily: "'Heebo', sans-serif" }}>
              <strong>לוח הסטודיו</strong> הוא המקום שבו הקסם האמיתי קורה!
              בלחיצה אחת בלבד ניתן להפוך את המקורות שלכם ל:
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
              {[
                { icon: Mic, label: "פודקאסט קולי", desc: "שיחה כמו ברדיו", color: "#7C3AED" },
                { icon: Video, label: "סרטון וידאו", desc: "סיכום חזותי מונרר", color: "#EC4899" },
                { icon: Map, label: "מפת מחשבה", desc: "ניווט אינטראקטיבי", color: "#10B981" },
                { icon: BarChart3, label: "אינפוגרפיקה", desc: "נתונים ויזואליים", color: "#F59E0B" },
                { icon: Layers, label: "מצגת שקופיות", desc: "מוכנה להצגה", color: "#6366F1" },
                { icon: PenTool, label: "בוחנים", desc: "בדוק את עצמך", color: "#EF4444" }
              ].map((item, i) => (
                <div key={i} style={{
                  background: "white", borderRadius: 16, padding: 18, textAlign: "center",
                  border: `2px solid ${item.color}20`
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 16, margin: "0 auto 10px",
                    background: `${item.color}12`, display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    <item.icon size={24} color={item.color} />
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 14, color: "#1E1B4B", marginBottom: 4, fontFamily: "'Heebo', sans-serif" }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", fontWeight: 600, fontFamily: "'Heebo', sans-serif" }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </Collapsible>

        <MiniQuiz
          question="על מה NotebookLM מבסס את תשובותיו?"
          options={[
            "חיפוש אקראי באינטרנט",
            "רק המקורות שאתם מעלים",
            "מאמרי ויקיפדיה",
            "פוסטים ברשתות חברתיות"
          ]}
          correctIndex={1}
        />
      </section>

      {/* ══════════ SECTION 2: שיפור למידה ══════════ */}
      <section ref={sectionRefs[1]} style={{
        background: "linear-gradient(180deg, #F5F3FF, #FAFAFE)", scrollMarginTop: 80
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "80px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ fontSize: 48 }}>🚀</span>
            <h2 style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 900, color: "#1E1B4B", marginTop: 12, marginBottom: 16 }}>
              איך NotebookLM <span style={{ color: "#EC4899" }}>משדרג</span> את הלמידה הארגונית
            </h2>
            <p style={{ fontSize: 18, color: "#6B7280", maxWidth: 620, margin: "0 auto", fontWeight: 600, lineHeight: 1.8 }}>
              כמו שיש לכם מורה פרטי מבריק שזמין 24/7 ושינן את כל חומרי ההדרכה שלכם.
            </p>
          </div>

          <Collapsible title="הפכו כל חומר הדרכה לפודקאסט" icon={Mic} color="#7C3AED" defaultOpen={true}>
            <div style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.9, direction: "rtl" }}>
              <p style={{ marginBottom: 16, fontFamily: "'Heebo', sans-serif" }}>
                תדמיינו שאתם מעלים נוהל ארגוני בן 50 עמודים ומקבלים בחזרה <strong>פודקאסט של 10 דקות</strong>
                שבו שני מנחי AI דנים ברעיונות המרכזיים — מושלם ללמידה תוך כדי נסיעה לעבודה!
              </p>
              <div style={{
                background: "linear-gradient(135deg, #7C3AED12, #A855F712)",
                borderRadius: 16, padding: 24,
                display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", flexDirection: "row-reverse"
              }}>
                <div style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                }}>
                  <Mic size={36} color="white" />
                </div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ fontWeight: 800, color: "#1E1B4B", marginBottom: 6, fontSize: 17, fontFamily: "'Heebo', sans-serif" }}>
                    ועוד יותר טוב — אפשר להצטרף לשיחה!
                  </div>
                  <div style={{ fontWeight: 600, color: "#6B7280", fontSize: 15, fontFamily: "'Heebo', sans-serif" }}>
                    Audio Overviews אינטראקטיביים מאפשרים לשואל שאלות ולהכווין את הדיון
                    לנושאים שהכי חשובים לארגון שלכם.
                  </div>
                </div>
              </div>
            </div>
          </Collapsible>

          <Collapsible title="למידה ויזואלית — לכל סגנון לומד" icon={Video} color="#EC4899">
            <div style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.9, direction: "rtl" }}>
              <p style={{ marginBottom: 16, fontFamily: "'Heebo', sans-serif" }}>
                לא כולם לומדים מקריאה. <strong>Video Overviews</strong> של NotebookLM יוצרים
                סרטוני הסבר ויזואליים עם תמונות, דיאגרמות ופירוט מובנה — מושלם לעובדים שמעדיפים ללמוד בצפייה.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 16 }}>
                <InfoCard emoji="🎬" title="סרטוני הסבר אוטומטיים" desc="ממסמך לסרטון ויזואלי בלחיצה אחת" color="#EC4899" />
                <InfoCard emoji="🗺️" title="מפות מחשבה אינטראקטיביות" desc="ראו כיצד רעיונות מתחברים" color="#7C3AED" />
                <InfoCard emoji="📊" title="אינפוגרפיקה" desc="נתונים מורכבים בצורה ויזואלית ופשוטה" color="#F59E0B" />
              </div>
            </div>
          </Collapsible>

          <Collapsible title="ייצרו כלי למידה אוטומטיים" icon={GraduationCap} color="#10B981">
            <div style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.9, direction: "rtl" }}>
              <p style={{ marginBottom: 16, fontFamily: "'Heebo', sans-serif" }}>
                כמובילי למידה, תוכלו לייצר אוטומטית כלי הערכה ולמידה מהחומרים הקיימים שלכם:
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { emoji: "📝", title: "בוחנים אוטומטיים", desc: "שאלות לבדיקת הבנה מהחומרים שלכם" },
                  { emoji: "🃏", title: "כרטיסיות לימוד", desc: "Flashcards לתרגול ולחזרה" },
                  { emoji: "📋", title: "מדריכי לימוד", desc: "סיכומים מאורגנים עם הנקודות החשובות" },
                  { emoji: "📑", title: "מסמכי Briefing", desc: "סיכום מנהלים לסקירה מהירה לפני הדרכה" }
                ].map((item, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 16, padding: "16px 20px",
                    background: "#F0FDF4", borderRadius: 14, border: "1px solid #10B98120",
                    flexDirection: "row-reverse"
                  }}>
                    <span style={{ fontSize: 28 }}>{item.emoji}</span>
                    <div>
                      <div style={{ fontWeight: 800, color: "#1E1B4B", fontSize: 15, fontFamily: "'Heebo', sans-serif" }}>{item.title}</div>
                      <div style={{ fontSize: 14, color: "#6B7280", fontWeight: 600, fontFamily: "'Heebo', sans-serif" }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Collapsible>

          <Collapsible title="שיתוף פעולה כמו Google Docs" icon={Users} color="#6366F1">
            <div style={{ fontSize: 16, color: "#4B5563", lineHeight: 1.9, direction: "rtl" }}>
              <p style={{ fontFamily: "'Heebo', sans-serif" }}>
                שתפו Notebooks עם חברי הצוות! אפשר להזמין אנשים כ<strong>צופים</strong> או כ<strong>עורכים</strong>,
                לשלוט במה שהם רואים, ואפילו <strong>לפרסם Notebooks לציבור</strong>.
                מצוין לשיתוף ידע ארגוני, אוגדני הכשרה ומאגרי מידע לכל העובדים.
              </p>
            </div>
          </Collapsible>

          <MiniQuiz
            question="אחד מיתרונות NotebookLM לארגונים הוא:"
            options={[
              "הוא מחפש מידע רק בגוגל",
              "יוצר פודקאסטים, סרטונים, בוחנים ומצגות אוטומטית מהחומרים שלכם",
              "עובד רק עם קבצי Word",
              "דורש רישיון תשלום יקר"
            ]}
            correctIndex={1}
          />
        </div>
      </section>

      {/* ══════════ SECTION 3: שימושים ══════════ */}
      <section ref={sectionRefs[2]} style={{
        maxWidth: 900, margin: "0 auto", padding: "80px 24px", scrollMarginTop: 80
      }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <span style={{ fontSize: 48 }}>💡</span>
          <h2 style={{ fontSize: "clamp(26px, 5vw, 38px)", fontWeight: 900, color: "#1E1B4B", marginTop: 12, marginBottom: 16 }}>
            שימושים <span style={{ color: "#F59E0B" }}>מעשיים</span> בארגון
          </h2>
          <p style={{ fontSize: 18, color: "#6B7280", maxWidth: 620, margin: "0 auto", fontWeight: 600, lineHeight: 1.8 }}>
            ארגונים ברחבי העולם כבר משתמשים ב-NotebookLM לשדרוג הלמידה. כך גם אתם יכולים!
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {[
            {
              emoji: "🎓", title: "פיתוח תוכן הכשרה",
              color: "#7C3AED",
              items: [
                "העלו חומרי הדרכה קיימים → קבלו בוחנים, כרטיסיות ומדריכי לימוד אוטומטיים",
                "צרו פודקאסט מנוהל ה-SOC ← עובדים לומדים תוך כדי נסיעה",
                "הפכו מצגות ישנות לסרטוני הסבר מודרניים בלחיצה אחת",
                "ייצרו גרסאות מותאמות לקהלי יעד שונים מאותו מקור"
              ]
            },
            {
              emoji: "🚀", title: "תהליכי Onboarding לעובדים חדשים",
              color: "#EC4899",
              items: [
                "העלו את כל מסמכי ה-Onboarding → עובד חדש שואל שאלות ומקבל תשובות מדויקות",
                "צרו מדריך אינטראקטיבי מנהלים ונהלים ארגוניים",
                "ייצרו פודקאסט 'ברוך הבא לחברה' מאוגדן הקליטה",
                "בוחן ידע אוטומטי לסיום שלב ה-Onboarding"
              ]
            },
            {
              emoji: "📚", title: "ניהול ידע ארגוני",
              color: "#F59E0B",
              items: [
                "העלו פרוטוקולי ישיבות → סיכום מיידי עם פעולות נדרשות",
                "צרו Notebook מרכזי עם כל הנהלים → עובדים שואלים במקום לחפש",
                "מפות מחשבה לתהליכים מורכבים — ויזואליזציה של תהליכי עבודה",
                "ידע מומחים — תמלילו ראיונות עם מומחים ושמרו את הידע לנצח"
              ]
            },
            {
              emoji: "🏢", title: "מנהלי L&D ו-HR",
              color: "#10B981",
              items: [
                "סקרי עובדים → ניתוח אוטומטי עם תמות ותובנות",
                "מסמכי מדיניות → מדריכים ידידותיים לעובד בשפה פשוטה",
                "הכנת תוכנית שנתית — בנו Notebook עם כל מסמכי האסטרטגיה וקבלו תובנות",
                "הכשרת מנחים — העלו חומרים פדגוגיים וייצרו מדריך Facilitator אוטומטי"
              ]
            },
            {
              emoji: "📊", title: "מנהלים ומקבלי החלטות",
              color: "#6366F1",
              items: [
                "העלו דוחות ענף → שאלו שאלות אסטרטגיות וקבלו תשובות מבוססות נתונים",
                "סיכום מחקרים ארוכים → Briefing Document לפגישת הנהלה",
                "ניתוח מקרים עסקיים — השוו בין מספר מסמכים לקבלת החלטה מושכלת",
                "מצגות מבוססות נתונים — ממסמך גולמי למצגת מוכנה"
              ]
            }
          ].map((uc, i) => (
            <Collapsible key={i} title={`${uc.emoji}  ${uc.title}`} icon={Lightbulb} color={uc.color}
              defaultOpen={i === 0}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 10, direction: "rtl" }}>
                {uc.items.map((item, j) => (
                  <div key={j} style={{
                    display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 16px",
                    background: `${uc.color}06`, borderRadius: 12, border: `1px solid ${uc.color}15`,
                    flexDirection: "row-reverse"
                  }}>
                    <CheckCircle size={18} color={uc.color} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 15, fontWeight: 600, color: "#4B5563", lineHeight: 1.7, fontFamily: "'Heebo', sans-serif" }}>{item}</span>
                  </div>
                ))}
              </div>
            </Collapsible>
          ))}
        </div>

        <MiniQuiz
          question="מנהל L&D רוצה להכין חומרי Onboarding אינטראקטיביים. מה NotebookLM יכול לייצר?"
          options={[
            "רק PDF של הנוהל המקורי",
            "בוחנים, פודקאסט, מפות מחשבה ומדריך אינטראקטיבי — הכל אוטומטי",
            "רק תקציר בטקסט",
            "אימייל עם הסיכום"
          ]}
          correctIndex={1}
        />
      </section>

      {/* ══════════ CTA ══════════ */}
      <section style={{
        background: "linear-gradient(135deg, #4C1D95, #7C3AED, #EC4899)",
        padding: "80px 24px", textAlign: "center", direction: "rtl"
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{
            width: 80, height: 80, borderRadius: 24, margin: "0 auto 24px",
            background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Award size={40} color="white" />
          </div>
          <h2 style={{ fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 900, color: "white", marginBottom: 16, lineHeight: 1.2 }}>
            מוכנים להתחיל?
          </h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.88)", marginBottom: 36, fontWeight: 600, lineHeight: 1.8 }}>
            NotebookLM חינמי לחלוטין לשימוש. פתחו אותו, העלו את המסמך הראשון שלכם,
            ותנו ל-AI לעשות את העבודה הכבדה עבורכם!
          </p>
          <a href="https://notebooklm.google.com" target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: 10, flexDirection: "row-reverse",
            padding: "18px 40px", borderRadius: 50, background: "white",
            color: "#7C3AED", fontSize: 18, fontWeight: 800,
            textDecoration: "none", boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
            fontFamily: "'Heebo', sans-serif"
          }}>
            <Rocket size={22} /> פתחו את NotebookLM עכשיו
          </a>
          <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 48, flexWrap: "wrap" }}>
            {[
              { icon: CheckCircle, text: "חינם לחלוטין" },
              { icon: Globe, text: "תמיכה בעברית" },
              { icon: Zap, text: "מופעל על ידי Gemini" }
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.88)", flexDirection: "row-reverse" }}>
                <item.icon size={18} /> <span style={{ fontWeight: 700, fontSize: 15, fontFamily: "'Heebo', sans-serif" }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer style={{ background: "#1E1B4B", padding: "40px 24px", textAlign: "center", direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12, flexDirection: "row-reverse" }}>
          <GraduationCap size={24} color="#A78BFA" />
          <span style={{ fontSize: 18, fontWeight: 800, color: "#A78BFA", fontFamily: "'Heebo', sans-serif" }}>אוניברסיטת NotebookLM</span>
        </div>
        <p style={{ fontSize: 14, color: "#6B7280", fontWeight: 600, marginBottom: 8, fontFamily: "'Heebo', sans-serif" }}>
          חוויית למידה אינטראקטיבית למובילי למידה בארגון — לשליטה בכלי AI של גוגל.
        </p>
        <p style={{ fontSize: 13, color: "#4B5563", fontWeight: 600, fontFamily: "'Heebo', sans-serif" }}>
          אין קשר ישיר לגוגל. NotebookLM הוא מוצר של Google LLC.
        </p>
      </footer>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(10px); }
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Heebo', sans-serif; direction: rtl; }
        button { font-family: 'Heebo', sans-serif; }
        a { font-family: 'Heebo', sans-serif; }
        @media (max-width: 640px) {
          nav > div > div:last-child button:nth-child(n+2) { display: none; }
        }
      `}</style>
    </div>
  );
}
