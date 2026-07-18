import { useState, useEffect, useRef, useCallback } from "react";
import {
  Github, Linkedin, Mail, Phone, FileText, ArrowUp, Moon, Sun,
  ExternalLink, MapPin, Send, Sparkles, X, MessageSquare,
  GraduationCap, FlaskConical, Award, Code2, Cpu, Database,
  Wrench, Layout, Terminal, Users, BadgeCheck,
} from "lucide-react";

/* ============================================================================
   PORTFOLIO — Anmol Krishna
   ============================================================================ */

/* ---------------------------------- DATA ---------------------------------- */

const profile = {
  firstName: "Anmol",
  lastName: "Krishna",
  roles: ["B.Tech CSE @ KIIT", "Systems & ML Researcher", "Full-Stack Developer"],
  location: "Bhubaneswar, India",
  email: "anmolkrishna80@gmail.com",
  phone: "+91-9304354160",
  phoneTel: "+919304354160",
  github: "https://github.com/Krishn4nmol",
  linkedin: "https://linkedin.com/in/krishn4nmol",
  resume: "https://drive.google.com/file/d/1Gpdz3z93D8Oi3UWggNbMZxYW12u34Su9/view?usp=sharing",
  about:
    "I'm a third-year CSE student at KIIT University (CGPA 9.77) working where systems meet machine learning.",
  aboutBullets: [
    "Systems & ML researcher — serverless scheduling with RL",
    "Medical image classification",
    "Full-stack developer and DSA enthusiast",
    "Focused on turning research into deployable, real-world software",
  ],
};

const skills = [
  { group: "Languages", icon: Code2, items: ["Java", "C", "C++", "Python", "JavaScript", "Bash", "SQL"] },
  { group: "ML / Research", icon: Cpu, items: ["PyTorch", "Reinforcement Learning (PPO/SAC)", "Transformers", "MediaPipe", "Computer Vision"] },
  { group: "Frontend", icon: Layout, items: ["React", "TypeScript", "Tailwind CSS", "HTML", "CSS"] },
  { group: "Backend / Data", icon: Terminal, items: ["Node.js", "Express", "Supabase", "MongoDB"] },
  { group: "Tools", icon: Wrench, items: ["Git", "GitHub", "UiPath", "Streamlit", "Overleaf", "Docker"] },
];

const projects = [
  {
    name: "TWASAC",
    blurb: "Transformer-Attention Soft Actor-Critic for serverless cold-start mitigation — an improvement over CASR.",
    status: "Under review · IEEE Access",
    bullets: [
      "Cut cold-start rate by 11.97–18.57 pp over the CASR baseline across 7 random seeds, with cross-seed std of just 0.09–0.24 pp.",
      "Lifted container utilization by 98–214% and reduced carbon emissions by 10.4–16.8%.",
      "Validated with paired t-tests (p < 0.001) and Cohen's d > 3.0, plus ablations, sensitivity analysis, and LSTM/GRU encoder comparisons.",
    ],
    tech: ["PyTorch", "Transformer", "Soft Actor-Critic", "W-TinyLFU"],
    tags: ["Research", "RL Systems"],
    github: "https://github.com/Krishn4nmol/TWASAC",
    live: "",
  },
  {
    name: "CASR Reproduction Study",
    blurb: "Independent reproduction and extension of the CASR serverless scheduler, with a novel K=4 queue analysis.",
    status: "Submitted · engrXiv",
    bullets: [
      "Re-implemented CASR from scratch in Python (W-TinyLFU S-Cache + PPO agent), verified on 1,332,032 Azure Functions 2019 invocations against 5 baselines.",
      "Eliminated wasted memory time across all workloads and cut cold-start rate by up to 14.9 pp vs FaaSCache.",
      "Introduced K=4 queue granularity for up to 5.9 pp further cold-start reduction over the original K=3 design.",
    ],
    tech: ["Python", "PPO / RL", "W-TinyLFU", "Azure Functions"],
    tags: ["Research", "Systems"],
    github: "https://github.com/Krishn4nmol/CASR_Project",
    live: "",
  },
  {
    name: "DermaScan",
    blurb: "Lightweight, attention-augmented CNNs for 7-class skin-lesion classification.",
    status: "",
    bullets: [
      "Trained MobileNetV3, EfficientNet-B0 and ShuffleNetV2 with CBAM attention on HAM10000 (10,015 images).",
      "ShuffleNetV2 reached the best balanced accuracy (0.733) at only 1.39M params and 12 ms CPU latency; EfficientNet-B0 led on AUC (0.931).",
      "Grad-CAM confirmed lesion-focused attention; deployed as a live, edge-ready Streamlit demo.",
    ],
    tech: ["PyTorch", "CBAM", "Grad-CAM", "Streamlit"],
    tags: ["Research", "Computer Vision"],
    github: "https://github.com/Krishn4nmol/DermaScan",
    live: "https://dermascan-skin-detection.streamlit.app",
  },
  {
    name: "Attention Span Optimizer",
    blurb: "Real-time attention tracking that adapts video playback with RL.",
    status: "",
    bullets: [
      "MediaPipe eye-tracking feeds a PPO agent (Stable-Baselines3) that drives an adaptive VLC player.",
      "Live Streamlit dashboard surfaces attention metrics; built end-to-end.",
    ],
    tech: ["MediaPipe", "RL", "OpenCV", "Streamlit"],
    tags: ["ML", "Systems"],
    github: "https://github.com/Krishn4nmol/attention-optimizer",
    live: "",
  },
];

const experience = [
  {
    role: "Research Intern",
    org: "IIT Patna · Dr. Rajiv Misra",
    period: "May – Jul 2026",
    points: [
      "Built TWASAC, a Transformer-Attention SAC scheduler cutting serverless cold-starts by 11.97–18.57 pp over CASR (co-authored, under IEEE Access review).",
      "Reproduced and extended CASR from scratch in Python, adding a K=4 queue analysis (submitted to engrXiv).",
    ],
    links: [],
  },
  {
    role: "Research Contributor",
    org: "IIIT Allahabad · DeLTA Lab · Dr. Shiv Ram Dubey",
    period: "Jun 2026",
    points: [
      "Built DermaScan: attention-augmented lightweight CNNs for skin-lesion classification on HAM10000.",
    ],
    links: [
      { label: "Live demo", url: "https://dermascan-skin-detection.streamlit.app" },
      { label: "Certificate", url: "https://drive.google.com/file/d/1SOwS3lmjYPmdocyDXLo9F3SQYmRs5quh/view?usp=drivesdk" },
    ],
  },
  {
    role: "Student Ambassador",
    org: "Google",
    period: "May 2026 – Present",
    points: [
      "Represent Google Gemini's student programs on campus; run activities and create technical content (GID: 6279).",
    ],
    links: [],
  },
  {
    role: "Student Ambassador",
    org: "Adobe",
    period: "Sep 2025 – May 2026",
    points: [
      "Campus point of contact for Adobe initiatives; selected in the top 80 of 1,500+ applicants.",
    ],
    links: [
      { label: "Certificate", url: "https://drive.google.com/file/d/1EAdpe7nFxAqoM0ss4apKVqJ9VkkXcH1K/view?usp=drivesdk" },
    ],
  },
  {
    role: "Sanchar Mitra · Student Volunteer",
    org: "Department of Telecommunications (DoT) · Sanchar Saathi",
    period: "Feb 2026 – Present",
    points: [
      "Volunteer for the Sanchar Saathi citizen-safety telecom initiative.",
    ],
    links: [],
  },
];

const societies = [
  {
    role: "Student Mentor",
    org: "USC.KIIT — UiPath Student Community",
    period: "Sep 2025 – May 2026",
    points: [
      "Mentored 100+ students in RPA & automation using UiPath (Domain: RPA & AI).",
      "Received the Dedicated RPA Mentor Award; UiPath Student Developer certified.",
    ],
    links: [
      { label: "Certificate", url: "https://drive.google.com/file/d/1ewpaRmpaU8cAT6LjXMWfjNE5S78IIA8Q/view?usp=drivesdk" },
    ],
  },
  {
    role: "PR Representative",
    org: "Mood Indigo 2025, IIT Bombay",
    period: "Sep – Dec 2025",
    points: [
      "Represented KIIT University at Asia's largest college cultural festival.",
    ],
    links: [
      { label: "Certificate", url: "https://drive.google.com/file/d/1eNSSoAVuAoXJAQvP5dda5rE8dSOUrc7y/view?usp=drivesdk" },
    ],
  },
];

const achievements = [
  "CGPA 9.77 in B.Tech CSE at KIIT — including a perfect 10.00 SGPA in the 2nd semester",
  "Authored/co-authored 3 research papers on serverless RL and medical imaging (1 under IEEE Access review, 1 submitted to engrXiv, and 1 submitted to DeLTA lab, IIIT Allahabad)",
  "Selected in the top 80 of 1,500+ students as an Adobe Student Ambassador",
  "Mentored 100+ students in RPA & automation — earned the Dedicated RPA Mentor Award",
  "NCC Naval Wing 'A' Certificate holder",
];

const education = [
  { title: "B.Tech, Computer Science & Engineering", org: "Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar", period: "2024 – 2028", note: "CGPA 9.77" },
  { title: "Senior Secondary (Class XII, CBSE)", org: "Holy Mission Secondary School, Patna", period: "2024", note: "84.20%" },
  { title: "Matriculation (Class X, CBSE)", org: "Loyola High School, Patna", period: "2022", note: "97.00%" },
];

const semesters = [
  { sem: "Semester 1", sgpa: "9.85", cgpa: "9.85", courses: "Differential Equations & Linear Algebra · Basic Electronics · Basic Electrical Engineering", marksheet: "https://drive.google.com/file/d/1LnMuMe67KxaxPVfPd_ccdZzGcHuogvvY/view?usp=drivesdk" },
  { sem: "Semester 2", sgpa: "10.00", cgpa: "9.93", courses: "Programming Lab · Optimization Technique · Transforms & Numerical Methods", marksheet: "https://drive.google.com/file/d/1RVWtyBCqw0j7r84JNXtP9MmyUSR3MSFD/view?usp=drivesdk", award: { label: "KIIT Merit Scholarship", url: "https://drive.google.com/file/d/1IPx2JtGFbChqybDPg6id0143q3h5KaJn/view?usp=drivesdk" } },
  { sem: "Semester 3", sgpa: "9.62", cgpa: "9.82", courses: "Data Structures · Automata Theory & Formal Languages · Probability & Statistics · Digital Systems Design", marksheet: "https://drive.google.com/file/d/1TWOS9r16yi1sd6Xc1yNLX1g7GDy9Fs2D/view?usp=drivesdk" },
  { sem: "Semester 4", sgpa: "9.63", cgpa: "9.77", courses: "Operating Systems · OOP with Java · DBMS · Computer Organization & Architecture · Discrete Mathematics · MATLAB Applications", marksheet: "https://drive.google.com/file/d/1jGFOOhAWVUCx7xLltW9SYQkO9g3xXLO6/view?usp=drivesdk" },
];

const certifications = [
  { name: "Programming in Modern C++", provider: "NPTEL · IIT Kharagpur (Elite)", note: "Jan–Apr 2026 · Score 62%", url: "https://drive.google.com/file/d/1kRrQnQQ9xMiruXCxLlt6iwSzyOSB-OVA/view?usp=drivesdk" },
  { name: "McKinsey Forward Program", provider: "McKinsey.org", note: "Jun 2026", url: "https://drive.google.com/file/d/1tc24xObwRXtfVLwqqE3RMG8tpAuJmUf8/view?usp=drivesdk" },
];

const codingProfiles = [
  { name: "GitHub", handle: "@Krishn4nmol", rating: "", url: "https://github.com/Krishn4nmol" },
  { name: "LeetCode", handle: "@Cookscancook", rating: "", url: "https://leetcode.com/u/Cookscancook/" },
  { name: "CodeChef", handle: "@krishn4nmol", rating: "3\u2605", url: "https://www.codechef.com/users/krishn4nmol" },
  { name: "Codeforces", handle: "@Cookscancook", rating: "Expert", url: "https://codeforces.com/profile/Cookscancook" },
];

/* Chatbot knowledge base — every answer below is cross-checked against the
   data arrays above (experience, societies, achievements, education,
   semesters, certifications, codingProfiles) so nothing here drifts from
   what's actually shown on the page. */
const chatKB = [
  { keys: ["hi", "hello", "hey", "yo"], a: "Hey! I'm Anmol's assistant. Ask me about his projects, research, skills, experience, achievements, education, or how to reach him." },
  { keys: ["who", "about", "yourself", "introduce", "background"], a: profile.about },

  // Education — general + KIIT + schools
  { keys: ["study", "college", "university", "kiit", "degree", "education"], a: "Anmol is a third-year B.Tech CSE student at Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar (2024–2028), currently holding a 9.77 CGPA." },
  { keys: ["cgpa", "gpa", "overall grade"], a: "Anmol's current CGPA is 9.77, built up over 4 semesters with SGPAs of 9.85, 10.00, 9.62 and 9.63." },
  { keys: ["sgpa", "semester", "sem 1", "sem 2", "sem 3", "sem 4", "marksheet", "grade report"], a: "Semester-wise: Sem 1 — 9.85 SGPA / 9.85 CGPA. Sem 2 — 10.00 SGPA / 9.93 CGPA (also earned him the KIIT Merit Scholarship). Sem 3 — 9.62 SGPA / 9.82 CGPA. Sem 4 — 9.63 SGPA / 9.77 CGPA. All official marksheets are linked in the Academic Record section." },
  { keys: ["scholarship", "merit"], a: "Anmol was awarded the KIIT Merit Scholarship for securing a 9.93 CGPA and a perfect 10.00 SGPA in his 2nd semester." },
  { keys: ["class 12", "class xii", "12th", "senior secondary", "holy mission"], a: "Anmol scored 84.20% in Class XII (CBSE) from Holy Mission Secondary School, Patna, in 2024." },
  { keys: ["class 10", "class x", "10th", "matriculation", "loyola"], a: "Anmol scored 97.00% in Class X (CBSE) from Loyola High School, Patna, in 2022." },
  { keys: ["course", "courses", "subjects", "curriculum", "matlab"], a: "Key coursework spans Data Structures, Automata Theory & Formal Languages, Operating Systems, DBMS, OOP with Java, Computer Organization & Architecture, Discrete Mathematics, Probability & Statistics, Digital Systems Design, and MATLAB Applications." },

  // Projects — overview + each one individually
  { keys: ["project", "projects", "built", "made", "work on"], a: "Highlights: TWASAC (Transformer-SAC serverless scheduler, under IEEE Access review), a CASR reproduction study (submitted to engrXiv), DermaScan (medical-image classification, live demo), and an Attention Span Optimizer. Ask about any one!" },
  { keys: ["twasac", "cold start", "soft actor", "sac", "transformer"], a: "TWASAC is Anmol's Transformer-Attention Soft Actor-Critic scheduler (an improvement over CASR). It cuts serverless cold-starts by 11.97–18.57 pp over the baseline across 7 seeds (std just 0.09–0.24 pp), lifts container utilization 98–214%, cuts carbon emissions 10.4–16.8%, and is statistically validated (p < 0.001, Cohen's d > 3.0). Currently under IEEE Access review." },
  { keys: ["casr", "reproduction", "scheduling", "w-tinylfu", "queue", "ppo", "k=4"], a: "Anmol independently re-implemented the CASR serverless scheduler in Python (W-TinyLFU S-Cache + PPO agent), verified on 1,332,032 real Azure Functions 2019 invocations against 5 baselines. He extended it with a novel K=4 queue design for up to 5.9 pp extra cold-start reduction over the original K=3. Submitted to engrXiv." },
  { keys: ["dermascan", "skin", "lesion", "ham10000", "medical", "cbam", "cnn", "grad-cam"], a: "DermaScan classifies 7 types of skin lesions using MobileNetV3, EfficientNet-B0 and ShuffleNetV2 with CBAM attention on HAM10000 (10,015 images). ShuffleNetV2 hit the best balanced accuracy (0.733) at just 1.39M params and 12ms CPU latency; EfficientNet-B0 led on AUC (0.931). Grad-CAM confirmed lesion-focused attention. There's a live Streamlit demo, deployable on edge devices." },
  { keys: ["attention span", "optimizer", "eye", "mediapipe", "video"], a: "The Attention Span Optimizer tracks attention in real time with MediaPipe eye-tracking, feeds a PPO agent (Stable-Baselines3), and adapts video playback accordingly — with a live Streamlit dashboard. Built end-to-end by Anmol." },

  // Skills
  { keys: ["skill", "skills", "tech", "stack", "language", "languages", "know", "toolkit"], a: "Languages: Java, C, C++, Python, JavaScript, Bash, SQL. ML/Research: PyTorch, Reinforcement Learning (PPO/SAC), Transformers, MediaPipe, Computer Vision. Web: React, TypeScript, Tailwind CSS, Node.js, Express, Supabase, MongoDB. Tools: Git, GitHub, UiPath, Streamlit, Overleaf, Docker." },

  // Experience — overview + individual roles
  { keys: ["experience", "internship", "intern", "research intern"], a: "Research internships at IIT Patna (serverless scheduling + RL, under Dr. Rajiv Misra, May–Jul 2026) and IIIT Allahabad's DeLTA lab (medical image classification, under Dr. Shiv Ram Dubey, Jun 2026), plus Student Ambassador roles for Google Gemini and Adobe, and volunteer work with Sanchar Saathi." },
  { keys: ["iit patna", "rajiv misra"], a: "At IIT Patna (May–Jul 2026, under Dr. Rajiv Misra), Anmol built TWASAC — a Transformer-Attention SAC scheduler cutting serverless cold-starts by 11.97–18.57 pp over CASR (co-authored, under IEEE Access review) — and independently reproduced and extended CASR with a novel K=4 queue analysis (submitted to engrXiv)." },
  { keys: ["iiit allahabad", "delta lab", "shiv ram dubey"], a: "At IIIT Allahabad's DeLTA lab (Jun 2026, under Dr. Shiv Ram Dubey), Anmol built DermaScan — attention-augmented lightweight CNNs for skin-lesion classification on HAM10000, with a live Streamlit demo." },
  { keys: ["ambassador", "google", "gemini student"], a: "Anmol is a Google Gemini Student Ambassador (May 2026 – present, GID: 6279), representing Google Gemini's student programs on campus and creating technical content." },
  { keys: ["adobe"], a: "Anmol was an Adobe Student Ambassador (Sep 2025 – May 2026) — campus point of contact for Adobe initiatives, selected in the top 80 of 1,500+ applicants." },
  { keys: ["sanchar", "dot", "telecommunications", "sanchar mitra", "sanchar saathi"], a: "Anmol is a Sanchar Mitra (Student Volunteer) with the Department of Telecommunications' Sanchar Saathi citizen-safety initiative, since Feb 2026." },

  // Societies / clubs
  { keys: ["mentor", "society", "societies", "club", "usc", "rpa", "uipath"], a: "Anmol is a Student Mentor at USC.KIIT (UiPath Student Community, Sep 2025 – May 2026), where he mentored 100+ students in RPA & automation using UiPath — earning the Dedicated RPA Mentor Award — and is UiPath Student Developer certified." },
  { keys: ["mood indigo", "pr representative", "iit bombay"], a: "Anmol was PR Representative for KIIT University at Mood Indigo 2025, IIT Bombay (Sep–Dec 2025) — Asia's largest college cultural festival." },

  // Publications
  { keys: ["publication", "paper", "papers", "published", "preprint", "ieee", "arxiv", "engrxiv"], a: "Three papers: TWASAC (co-authored, under IEEE Access review), a CASR reproduction study (submitted to engrXiv), and DermaScan (submitted to DeLTA lab, IIIT Allahabad)." },

  // Achievements — general + specific
  { keys: ["achievement", "achievements", "award", "awards"], a: "Highlights: 9.77 CGPA with a perfect 10.00 SGPA in Sem 2 (and the KIIT Merit Scholarship that came with it), 3 research papers authored/co-authored, top-80-of-1,500+ selection as an Adobe Student Ambassador, the Dedicated RPA Mentor Award for mentoring 100+ students, and an NCC Naval Wing 'A' Certificate." },
  { keys: ["ncc", "naval"], a: "Anmol holds an NCC Naval Wing 'A' Certificate." },

  // Certifications
  { keys: ["certification", "certificate", "certified", "nptel", "modern c++"], a: "Anmol completed NPTEL's Programming in Modern C++ (Elite certification, IIT Kharagpur, Jan–Apr 2026, scored 62%)." },
  { keys: ["mckinsey", "forward program"], a: "Anmol completed the McKinsey.org Forward program (Jun 2026), covering problem-solving frameworks, communication and digital-toolkit skills." },

  // Coding profiles — overview + individual
  { keys: ["dsa", "competitive", "coding", "practice", "rating"], a: "Anmol is an active competitive programmer — Expert-rated on Codeforces, 3\u2605 on CodeChef, and active on LeetCode and GitHub — alongside working through structured DSA in Java." },
  { keys: ["leetcode"], a: "Anmol's LeetCode handle is @Cookscancook — linked in the Coding Profiles section." },
  { keys: ["codechef"], a: "Anmol is 3\u2605 rated on CodeChef under @krishn4nmol." },
  { keys: ["codeforces"], a: "Anmol holds an Expert rating on Codeforces under @Cookscancook." },
  { keys: ["github"], a: "Anmol's GitHub is @Krishn4nmol — all his major projects (TWASAC, CASR, DermaScan, Attention Span Optimizer) are public there." },

  // Hire / contact
  { keys: ["hire", "why", "strength", "good", "fit", "available", "opportunity", "opportunities", "job", "recruit"], a: "Yes — Anmol is open to SDE internships and roles. His edge: he spans systems, ML and full-stack, and turns research into things that actually ship. Reach out via the contact form, email, or phone below!" },
  { keys: ["resume", "cv", "download"], a: profile.resume ? `Grab Anmol's resume here: ${profile.resume}` : "The resume link is being added shortly — reach out via the contact form, email or phone and Anmol will send it over." },
  { keys: ["contact", "reach", "email", "phone", "call", "number", "linkedin", "connect", "message"], a: `You can reach Anmol by dropping a message on the contact form below, by email (${profile.email}), or by phone (${profile.phone}). He's also on GitHub and LinkedIn.` },
  { keys: ["location", "where", "based", "city"], a: `Anmol is based in ${profile.location}.` },
];

const chatSuggestions = [
  "What are your best projects?",
  "Tell me about TWASAC",
  "What are your achievements?",
  "How can I contact Anmol?",
];

/* ------------------------------- HOOKS/UTILS ------------------------------ */

function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setShown(true), io.disconnect()),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

function Reveal({ children, delay = 0, tag: Tag = "div", className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

function useTypedRoles(roles) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const full = roles[i % roles.length];
    let t;
    if (!del && text === full) t = setTimeout(() => setDel(true), 1500);
    else if (del && text === "") { setDel(false); setI((v) => v + 1); }
    else {
      t = setTimeout(() => {
        setText(del ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }, del ? 40 : 80);
    }
    return () => clearTimeout(t);
  }, [text, del, i, roles]);
  return text;
}

function findAnswer(input) {
  const q = input.toLowerCase();
  let best = null, score = 0;
  for (const item of chatKB) {
    const s = item.keys.reduce((acc, k) => acc + (q.includes(k) ? k.length : 0), 0);
    if (s > score) { score = s; best = item; }
  }
  return score > 0
    ? best.a
    : "Good question — I don't have a canned answer for that one. Drop it in the contact form below and Anmol will follow up, or email/call him directly.";
}

/* -------------------------------- CHATBOT --------------------------------- */

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: "bot", text: "Hi! I'm Anmol's assistant \uD83D\uDC4B Ask me anything about his work — or tap a suggestion below." },
  ]);
  const [val, setVal] = useState("");
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  const send = useCallback((text) => {
    const q = (text ?? val).trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setVal("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: findAnswer(q) }]);
    }, 550 + Math.random() * 400);
  }, [val]);

  return (
    <>
      <button className={`chat-fab ${open ? "hide" : ""}`} onClick={() => setOpen(true)} aria-label="Ask Anmol">
        <MessageSquare size={20} /> <span>Ask Anmol</span>
      </button>

      <div className={`chat-panel ${open ? "open" : ""}`} role="dialog" aria-label="Ask Anmol">
        <div className="chat-head">
          <div className="chat-head-title"><Sparkles size={16} /> Ask Anmol</div>
          <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button>
        </div>

        <div className="chat-body" ref={bodyRef}>
          {msgs.map((m, idx) => (<div key={idx} className={`bubble ${m.from}`}>{m.text}</div>))}
          {typing && (<div className="bubble bot typing"><span></span><span></span><span></span></div>)}
          {msgs.length <= 1 && (
            <div className="chips">
              {chatSuggestions.map((s) => (<button key={s} className="chip" onClick={() => send(s)}>{s}</button>))}
            </div>
          )}
        </div>

        <div className="chat-input">
          <input
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about projects, research, skills…"
            aria-label="Message"
          />
          <button onClick={() => send()} aria-label="Send"><Send size={16} /></button>
        </div>
      </div>
    </>
  );
}

/* ------------------------------ TIMELINE BLOCK ---------------------------- */

function Timeline({ items, icon: Icon = FlaskConical }) {
  return (
    <div className="timeline">
      {items.map((e, i) => (
        <Reveal key={i} delay={i * 80} className="tl-item">
          <div className="tl-dot"><Icon size={13} /></div>
          <div className="tl-body">
            <div className="tl-row"><h3>{e.role}</h3>{e.period && <span className="tl-period">{e.period}</span>}</div>
            <p className="tl-org">{e.org}</p>
            <ul>{e.points.map((pt, j) => <li key={j}>{pt}</li>)}</ul>
            {e.links && e.links.length > 0 && (
              <div className="tl-links">
                {e.links.map((l) => (
                  <a key={l.url} className="tl-link" href={l.url} target="_blank" rel="noreferrer">
                    {l.label} <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------ MAIN COMPONENT ---------------------------- */

export default function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const typed = useTypedRoles(profile.roles);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      setProgress(p * 100);
      setShowTop(h.scrollTop > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    ["about", "About"], ["skills", "Skills"], ["work", "Work"],
    ["experience", "Experience"], ["education", "Education"], ["contact", "Contact"],
  ];
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="root" data-theme={theme}>
      <style>{CSS}</style>

      <div className="progress" style={{ width: `${progress}%` }} />

      {/* NAV */}
      <nav className="nav">
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          {profile.firstName} {profile.lastName}<span className="dot">.</span>
        </button>
        <div className="nav-links">
          {nav.map(([id, label]) => (<button key={id} onClick={() => go(id)}>{label}</button>))}
        </div>
        <button className="theme-btn" onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} aria-label="Toggle theme">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="hero-glow" />
        <div className="container">
          <h1 className="hero-name">
            {profile.firstName} <span className="last">{profile.lastName}</span>
          </h1>
          <div className="hero-role">
            <span>{typed}</span><span className="caret">▍</span>
          </div>
          <div className="hero-cta">
            {profile.resume
              ? <a className="btn primary" href={profile.resume} target="_blank" rel="noreferrer"><FileText size={16} /> Resume</a>
              : <button className="btn primary" onClick={() => go("contact")}><FileText size={16} /> Resume (soon)</button>}
            <button className="btn ghost" onClick={() => go("contact")}><Mail size={16} /> Contact</button>
            <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container narrow">
          <Reveal><p className="label">// About</p></Reveal>
          <Reveal delay={80}><h2 className="h2">Systems thinking, shipped as software.</h2></Reveal>
          <Reveal delay={160}><p className="prose">{profile.about}</p></Reveal>
          <Reveal delay={220}>
            <ul className="about-list">
              {profile.aboutBullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section alt">
        <div className="container">
          <Reveal><p className="label">// Skills</p></Reveal>
          <Reveal delay={80}><h2 className="h2">Toolkit</h2></Reveal>
          <div className="skill-grid">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 60} className="skill-card">
                <div className="skill-head"><s.icon size={16} /> {s.group}</div>
                <div className="tags">{s.items.map((it) => <span key={it} className="tag">{it}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="section">
        <div className="container">
          <Reveal><p className="label">// Work</p></Reveal>
          <Reveal delay={80}><h2 className="h2">Featured projects</h2></Reveal>
          <div className="proj-grid">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 90} className="proj-card">
                <div className="proj-top">
                  <h3>{p.name}</h3>
                  <div className="proj-links">
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>}
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" aria-label="Live"><ExternalLink size={17} /></a>}
                  </div>
                </div>
                <p className="proj-blurb">{p.blurb}</p>
                {p.status && <span className="status-pill">{p.status}</span>}
                <ul className="proj-bullets">{p.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
                <div className="tags">{p.tech.map((t) => <span key={t} className="tag mono">{t}</span>)}</div>
                <div className="proj-tags">{p.tags.map((t) => <span key={t} className="pill">{t}</span>)}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section alt">
        <div className="container narrow">
          <Reveal><p className="label">// Experience</p></Reveal>
          <Reveal delay={80}><h2 className="h2">Where I've worked</h2></Reveal>
          <Timeline items={experience} icon={FlaskConical} />

          <Reveal className="ach-block">
            <div className="ach-head"><Award size={16} /> Achievements</div>
            <ul className="ach-list">{achievements.map((a, i) => <li key={i}>{a}</li>)}</ul>
          </Reveal>
        </div>
      </section>

      {/* SOCIETIES & CLUBS */}
      <section id="societies" className="section">
        <div className="container narrow">
          <Reveal><p className="label">// Societies &amp; Clubs</p></Reveal>
          <Reveal delay={80}><h2 className="h2">Beyond the coursework</h2></Reveal>
          <Timeline items={societies} icon={Users} />
        </div>
      </section>

      {/* EDUCATION + PROFILES */}
      <section id="education" className="section alt">
        <div className="container">
          <Reveal><p className="label">// Education &amp; Profiles</p></Reveal>
          <div className="two-col">
            <div>
              <Reveal delay={60}><h2 className="h2">Education</h2></Reveal>
              <div className="edu-list">
                {education.map((e, i) => (
                  <Reveal key={i} delay={i * 70} className="edu-item">
                    <GraduationCap size={16} className="edu-ic" />
                    <div>
                      <div className="edu-row"><strong>{e.title}</strong><span>{e.period}</span></div>
                      <p>{e.org}</p>
                      <span className="edu-note">{e.note}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div>
              <Reveal delay={60}><h2 className="h2">Coding profiles</h2></Reveal>
              <div className="profile-grid">
                {codingProfiles.map((c, i) => (
                  <Reveal key={c.name} delay={i * 60} className="profile-card">
                    <a href={c.url} target="_blank" rel="noreferrer" className="profile-inner">
                      <div className="profile-row">
                        <span className="profile-name">{c.name}</span>
                        {c.rating && <span className="rating-badge">{c.rating}</span>}
                      </div>
                      <span className="profile-handle mono">{c.handle}</span>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMIC RECORD */}
      <section id="academics" className="section">
        <div className="container">
          <Reveal><p className="label">// Academic Record</p></Reveal>
          <Reveal delay={80}><h2 className="h2">Semester-wise performance</h2></Reveal>
          <div className="sem-grid">
            {semesters.map((s, i) => (
              <Reveal key={s.sem} delay={i * 70} className="sem-card">
                <div className="sem-top">
                  <span className="sem-name">{s.sem}</span>
                  <a className="sem-link" href={s.marksheet} target="_blank" rel="noreferrer">Marksheet <ExternalLink size={12} /></a>
                </div>
                <div className="sem-stats">
                  <div><span className="sem-num">{s.sgpa}</span><span className="sem-lbl">SGPA</span></div>
                  <div><span className="sem-num">{s.cgpa}</span><span className="sem-lbl">CGPA</span></div>
                </div>
                <p className="sem-courses">{s.courses}</p>
                {s.award && (
                  <a className="sem-award" href={s.award.url} target="_blank" rel="noreferrer">
                    <Award size={13} /> {s.award.label} <ExternalLink size={11} />
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="section alt">
        <div className="container narrow">
          <Reveal><p className="label">// Certifications</p></Reveal>
          <Reveal delay={80}><h2 className="h2">Certifications</h2></Reveal>
          <div className="cert-grid">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 70} className="cert-card">
                <div className="cert-info">
                  <div className="cert-head"><BadgeCheck size={16} /> <h3>{c.name}</h3></div>
                  <p className="cert-prov">{c.provider}</p>
                  <span className="cert-note">{c.note}</span>
                </div>
                <a className="cert-link" href={c.url} target="_blank" rel="noreferrer">View <ExternalLink size={14} /></a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <ContactSection />

      {/* FOOTER */}
      <footer className="footer">
        <div className="container foot-inner">
          <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
          <div className="foot-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
            <a href={`mailto:${profile.email}`}><Mail size={18} /></a>
            <a href={`tel:${profile.phoneTel}`}><Phone size={18} /></a>
          </div>
        </div>
      </footer>

      {/* FLOATING */}
      <button className={`totop ${showTop ? "show" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
        <ArrowUp size={18} />
      </button>
      <ChatBot />
    </div>
  );
}

/* ------------------------------ CONTACT FORM ------------------------------ */

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const API = import.meta.env.VITE_API_URL || "";

  const submit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      const res = await fetch(`${API}/api/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "", website: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (e) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const btnText =
    status === "sending" ? "Sending…" :
    status === "sent" ? "Sent — thank you!" :
    status === "error" ? "Try again" : "Send message";

  return (
    <section id="contact" className="section">
      <div className="container narrow">
        <Reveal><p className="label">// Contact</p></Reveal>
        <Reveal delay={80}><h2 className="h2">Let's talk</h2></Reveal>
        <Reveal delay={140}>
          <p className="prose">Open to SDE roles and internships. Drop a question or message and it'll reach me.</p>
        </Reveal>

        <div className="contact-wrap">
          <Reveal delay={120} className="contact-form">
            <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <textarea placeholder="Your message or question…" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            {/* honeypot — hidden from people, catches spam bots */}
            <input
              type="text" tabIndex={-1} autoComplete="off" aria-hidden="true"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
            />
            <button className="btn primary full" onClick={submit} disabled={status === "sending"}>
              <Send size={16} /> {btnText}
            </button>
            {status === "sent" && <p className="sent-note">Thanks — your message was saved. Anmol will get back to you.</p>}
            {status === "error" && <p className="sent-note" style={{ color: "var(--amber)" }}>Couldn't send right now — please email or call instead.</p>}
          </Reveal>

          <Reveal delay={200} className="contact-side">
            <a href={`mailto:${profile.email}`} className="contact-line"><Mail size={16} /> {profile.email}</a>
            <a href={`tel:${profile.phoneTel}`} className="contact-line"><Phone size={16} /> {profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-line"><Linkedin size={16} /> {profile.linkedin.replace("https://", "")}</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-line"><Github size={16} /> {profile.github.replace("https://", "")}</a>
            <span className="contact-line"><MapPin size={16} /> {profile.location}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- CSS ----------------------------------- */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;450;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

.root{
  --bg:#0b0e14; --surface:#12161f; --surface-2:#171c27;
  --line:#232a37; --text:#e6edf3; --muted:#8b96a8;
  --primary:#7c8cff; --cyan:#39d6e6; --amber:#f5a623;
  --grad:linear-gradient(120deg,#7c8cff 0%,#39d6e6 100%);
  --shadow:0 10px 40px rgba(0,0,0,.35);
  font-family:'Inter',system-ui,sans-serif; color:var(--text); background:var(--bg);
  min-height:100vh; line-height:1.6; overflow-x:hidden;
}
.root[data-theme="light"]{
  --bg:#fafbfd; --surface:#ffffff; --surface-2:#f2f5fa;
  --line:#e5e9f0; --text:#111725; --muted:#5a6577;
  --shadow:0 10px 40px rgba(30,50,90,.10);
}
*{box-sizing:border-box;margin:0}
a{color:inherit;text-decoration:none}
button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}
.mono{font-family:'JetBrains Mono',monospace}
.container{max-width:1080px;margin:0 auto;padding:0 24px}
.container.narrow{max-width:760px}

.progress{position:fixed;top:0;left:0;height:2px;background:var(--grad);z-index:100;transition:width .1s}

.nav{position:sticky;top:0;z-index:50;display:flex;align-items:center;justify-content:space-between;
  padding:14px 24px;backdrop-filter:blur(12px);background:color-mix(in srgb,var(--bg) 82%,transparent);
  border-bottom:1px solid var(--line)}
.brand{font-family:'Space Grotesk';font-weight:700;font-size:1.15rem;letter-spacing:-.02em}
.brand .dot{color:var(--cyan)}
.nav-links{display:flex;gap:4px}
.nav-links button{padding:7px 12px;border-radius:8px;font-size:.9rem;color:var(--muted);transition:.2s}
.nav-links button:hover{color:var(--text);background:var(--surface)}
.theme-btn{width:38px;height:38px;border-radius:9px;display:grid;place-items:center;border:1px solid var(--line);transition:.2s}
.theme-btn:hover{background:var(--surface)}
@media(max-width:680px){.nav-links{display:none}}

.hero{position:relative;padding:120px 0 96px;overflow:hidden}
.hero-glow{position:absolute;top:-120px;left:50%;transform:translateX(-50%);width:680px;height:680px;
  background:radial-gradient(circle,rgba(124,140,255,.22),transparent 62%);pointer-events:none;filter:blur(10px)}
.hero-name{font-family:'Space Grotesk';font-weight:700;font-size:clamp(2.6rem,8vw,5rem);line-height:1.02;letter-spacing:-.03em}
.hero-name .last{background:var(--grad);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.hero-role{font-family:'JetBrains Mono';font-size:clamp(1rem,3vw,1.5rem);color:var(--muted);margin:16px 0 4px;min-height:1.6em}
.caret{color:var(--cyan);animation:blink 1s step-end infinite}
@keyframes blink{50%{opacity:0}}
.hero-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}

.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:11px;font-weight:500;font-size:.92rem;transition:.2s;border:1px solid var(--line)}
.btn.primary{background:var(--grad);color:#08101c;border:none;font-weight:600}
.btn.primary:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(124,140,255,.35)}
.btn.ghost{background:var(--surface)}
.btn.ghost:hover{border-color:var(--primary);color:var(--text);transform:translateY(-2px)}
.btn.full{width:100%;justify-content:center}

.section{padding:88px 0}
.section.alt{background:var(--surface)}
.label{font-family:'JetBrains Mono';font-size:.82rem;color:var(--cyan);margin-bottom:12px}
.h2{font-family:'Space Grotesk';font-weight:600;font-size:clamp(1.7rem,4vw,2.5rem);letter-spacing:-.02em;margin-bottom:26px}
.prose{color:var(--muted);font-size:1.05rem;max-width:640px}

.about-list{list-style:none;display:grid;gap:11px;margin-top:22px}
.about-list li{position:relative;padding-left:22px;color:var(--muted);font-size:1rem}
.about-list li::before{content:'▹';position:absolute;left:0;color:var(--cyan)}

.skill-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}
.skill-card{background:var(--surface-2);border:1px solid var(--line);border-radius:16px;padding:20px;transition:.25s}
.section.alt .skill-card{background:var(--bg)}
.skill-card:hover{border-color:var(--primary);transform:translateY(-3px)}
.skill-head{display:flex;align-items:center;gap:8px;font-weight:600;margin-bottom:14px;font-size:.95rem}
.skill-head svg{color:var(--cyan)}
.tags{display:flex;flex-wrap:wrap;gap:8px}
.tag{font-size:.8rem;padding:5px 11px;border-radius:8px;background:var(--surface);border:1px solid var(--line);color:var(--muted)}
.section.alt .tag{background:var(--surface-2)}
.tag.mono{font-family:'JetBrains Mono';font-size:.74rem}

.proj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:20px}
.proj-card{background:var(--surface-2);border:1px solid var(--line);border-radius:18px;padding:24px;transition:.25s;position:relative;overflow:hidden;display:flex;flex-direction:column}
.proj-card::before{content:'';position:absolute;inset:0 0 auto 0;height:3px;background:var(--grad);opacity:0;transition:.25s}
.proj-card:hover{transform:translateY(-4px);border-color:var(--primary);box-shadow:var(--shadow)}
.proj-card:hover::before{opacity:1}
.proj-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.proj-top h3{font-family:'Space Grotesk';font-size:1.25rem;font-weight:600}
.proj-links{display:flex;gap:12px;color:var(--muted)}
.proj-links a:hover{color:var(--cyan)}
.proj-blurb{color:var(--text);font-weight:500;margin-bottom:10px;font-size:.96rem}
.status-pill{align-self:flex-start;font-family:'JetBrains Mono';font-size:.68rem;color:var(--amber);border:1px solid var(--amber);border-radius:20px;padding:2px 10px;margin-bottom:14px;opacity:.9}
.proj-bullets{list-style:none;display:grid;gap:8px;margin:0 0 16px}
.proj-bullets li{position:relative;padding-left:18px;color:var(--muted);font-size:.88rem;line-height:1.5}
.proj-bullets li::before{content:'▹';position:absolute;left:0;color:var(--cyan)}
.proj-tags{display:flex;gap:6px;margin-top:12px}
.pill{font-size:.7rem;text-transform:uppercase;letter-spacing:.05em;color:var(--cyan);border:1px solid var(--line);padding:3px 9px;border-radius:20px}

.timeline{position:relative;margin-top:8px;padding-left:4px}
.tl-item{position:relative;padding:0 0 30px 34px;border-left:2px solid var(--line)}
.tl-item:last-child{border-left-color:transparent}
.tl-dot{position:absolute;left:-15px;top:0;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;
  background:var(--surface);border:2px solid var(--primary);color:var(--cyan)}
.tl-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.tl-row h3{font-family:'Space Grotesk';font-size:1.1rem;font-weight:600}
.tl-period{font-family:'JetBrains Mono';font-size:.78rem;color:var(--cyan)}
.tl-org{color:var(--muted);font-size:.9rem;margin:2px 0 8px}
.tl-body ul{padding-left:18px;color:var(--muted);font-size:.9rem}
.tl-body li{margin-bottom:4px}
.tl-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.tl-link{display:inline-flex;align-items:center;gap:5px;font-size:.76rem;font-family:'JetBrains Mono';color:var(--cyan);border:1px solid var(--line);border-radius:8px;padding:4px 10px;transition:.2s}
.tl-link:hover{border-color:var(--primary);background:var(--surface)}

.ach-block{margin-top:14px;background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:22px}
.section.alt .ach-block{background:var(--surface-2)}
.ach-head{display:flex;align-items:center;gap:8px;font-weight:600;margin-bottom:12px}
.ach-head svg{color:var(--amber)}
.ach-list{list-style:none;display:grid;gap:8px}
.ach-list li{position:relative;padding-left:20px;color:var(--muted);font-size:.92rem}
.ach-list li::before{content:'▹';position:absolute;left:0;color:var(--cyan)}

.two-col{display:grid;grid-template-columns:1fr 1fr;gap:44px}
@media(max-width:760px){.two-col{grid-template-columns:1fr;gap:36px}}
.edu-list{display:grid;gap:14px}
.edu-item{display:flex;gap:12px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px}
.section.alt .edu-item{background:var(--surface-2)}
.edu-ic{color:var(--cyan);flex-shrink:0;margin-top:2px}
.edu-row{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.edu-row span{font-family:'JetBrains Mono';font-size:.76rem;color:var(--muted)}
.edu-item p{color:var(--muted);font-size:.88rem;margin:2px 0}
.edu-note{font-size:.8rem;color:var(--cyan);font-family:'JetBrains Mono'}
.profile-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.profile-inner{display:flex;flex-direction:column;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;transition:.2s}
.section.alt .profile-inner{background:var(--surface-2)}
.profile-inner:hover{border-color:var(--primary);transform:translateY(-3px)}
.profile-row{display:flex;align-items:center;gap:8px}
.profile-name{font-weight:600;font-size:.95rem}
.rating-badge{font-family:'JetBrains Mono';font-size:.68rem;color:var(--amber);border:1px solid var(--amber);border-radius:6px;padding:1px 7px;margin-left:auto}
.profile-handle{font-size:.78rem;color:var(--muted)}

.sem-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.sem-card{background:var(--surface-2);border:1px solid var(--line);border-radius:16px;padding:20px;transition:.25s}
.sem-card:hover{border-color:var(--primary);transform:translateY(-3px)}
.sem-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.sem-name{font-family:'Space Grotesk';font-weight:600;font-size:1.05rem}
.sem-link{display:inline-flex;align-items:center;gap:5px;font-size:.72rem;font-family:'JetBrains Mono';color:var(--cyan)}
.sem-link:hover{color:var(--primary)}
.sem-stats{display:flex;gap:26px;margin-bottom:14px}
.sem-stats > div{display:flex;flex-direction:column}
.sem-num{font-family:'Space Grotesk';font-size:1.7rem;font-weight:700;background:var(--grad);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;line-height:1}
.sem-lbl{font-family:'JetBrains Mono';font-size:.68rem;color:var(--muted);margin-top:5px;letter-spacing:.04em}
.sem-courses{color:var(--muted);font-size:.84rem;line-height:1.5}
.sem-award{display:inline-flex;align-items:center;gap:6px;margin-top:14px;font-size:.75rem;font-family:'JetBrains Mono';color:var(--amber);border:1px solid var(--amber);border-radius:8px;padding:5px 11px;transition:.2s}
.sem-award:hover{background:var(--surface)}

.cert-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:8px}
@media(max-width:600px){.cert-grid{grid-template-columns:1fr}}
.cert-card{display:flex;justify-content:space-between;align-items:center;gap:14px;background:var(--surface-2);border:1px solid var(--line);border-radius:16px;padding:20px;transition:.25s}
.cert-card:hover{border-color:var(--primary);transform:translateY(-3px)}
.cert-head{display:flex;align-items:center;gap:7px;margin-bottom:4px}
.cert-head svg{color:var(--cyan);flex-shrink:0}
.cert-head h3{font-family:'Space Grotesk';font-size:1.02rem;font-weight:600}
.cert-prov{color:var(--muted);font-size:.85rem}
.cert-note{font-family:'JetBrains Mono';font-size:.7rem;color:var(--cyan)}
.cert-link{display:inline-flex;align-items:center;gap:5px;font-size:.82rem;color:var(--cyan);border:1px solid var(--line);border-radius:9px;padding:8px 12px;flex-shrink:0;transition:.2s}
.cert-link:hover{border-color:var(--primary);background:var(--surface)}

.contact-wrap{display:grid;grid-template-columns:1.4fr 1fr;gap:28px;margin-top:28px}
@media(max-width:680px){.contact-wrap{grid-template-columns:1fr}}
.contact-form{display:flex;flex-direction:column;gap:12px}
.contact-form input,.contact-form textarea{background:var(--surface);border:1px solid var(--line);border-radius:11px;padding:12px 14px;color:var(--text);font-family:inherit;font-size:.94rem;transition:.2s;resize:vertical}
.contact-form input:focus,.contact-form textarea:focus{outline:none;border-color:var(--primary)}
.sent-note{font-size:.82rem;color:var(--cyan)}
.contact-side{display:flex;flex-direction:column;gap:14px;justify-content:center}
.contact-line{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:.9rem;transition:.2s;word-break:break-all}
.contact-line svg{color:var(--cyan);flex-shrink:0}
a.contact-line:hover{color:var(--text)}

.footer{border-top:1px solid var(--line);padding:26px 0}
.foot-inner{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.foot-inner span{color:var(--muted);font-size:.85rem}
.foot-links{display:flex;gap:16px;color:var(--muted)}
.foot-links a:hover{color:var(--cyan)}

.totop{position:fixed;bottom:24px;left:24px;width:42px;height:42px;border-radius:50%;background:var(--surface);
  border:1px solid var(--line);display:grid;place-items:center;opacity:0;pointer-events:none;transition:.25s;z-index:40;box-shadow:var(--shadow)}
.totop.show{opacity:1;pointer-events:auto}
.totop:hover{border-color:var(--primary);color:var(--cyan)}

.chat-fab{position:fixed;bottom:24px;right:24px;z-index:60;display:flex;align-items:center;gap:8px;
  padding:13px 18px;border-radius:30px;background:var(--grad);color:#08101c;font-weight:600;font-size:.9rem;
  box-shadow:0 8px 30px rgba(124,140,255,.4);transition:.25s}
.chat-fab:hover{transform:translateY(-2px)}
.chat-fab.hide{opacity:0;pointer-events:none;transform:scale(.8)}
.chat-panel{position:fixed;bottom:24px;right:24px;z-index:61;width:min(380px,calc(100vw - 32px));height:min(560px,calc(100vh - 48px));
  background:var(--surface);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);
  display:flex;flex-direction:column;overflow:hidden;opacity:0;pointer-events:none;transform:translateY(20px) scale(.96);transition:.28s cubic-bezier(.2,.8,.2,1)}
.chat-panel.open{opacity:1;pointer-events:auto;transform:none}
.chat-head{display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid var(--line);background:var(--surface-2)}
.chat-head-title{display:flex;align-items:center;gap:8px;font-family:'Space Grotesk';font-weight:600}
.chat-head-title svg{color:var(--cyan)}
.chat-close{color:var(--muted)}.chat-close:hover{color:var(--text)}
.chat-body{flex:1;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:12px}
.bubble{max-width:85%;padding:11px 14px;border-radius:14px;font-size:.9rem;line-height:1.5}
.bubble.bot{align-self:flex-start;background:var(--surface-2);border:1px solid var(--line);border-bottom-left-radius:4px}
.bubble.user{align-self:flex-end;background:var(--grad);color:#08101c;border-bottom-right-radius:4px;font-weight:500}
.bubble.typing{display:flex;gap:4px;align-items:center}
.bubble.typing span{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:bounce 1.2s infinite}
.bubble.typing span:nth-child(2){animation-delay:.15s}.bubble.typing span:nth-child(3){animation-delay:.3s}
@keyframes bounce{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-5px);opacity:1}}
.chips{display:flex;flex-direction:column;gap:8px;margin-top:6px}
.chip{text-align:left;padding:10px 13px;border-radius:11px;border:1px solid var(--line);background:var(--surface-2);font-size:.85rem;color:var(--text);transition:.18s}
.chip:hover{border-color:var(--primary);color:var(--cyan)}
.chat-input{display:flex;gap:8px;padding:14px;border-top:1px solid var(--line)}
.chat-input input{flex:1;background:var(--surface-2);border:1px solid var(--line);border-radius:11px;padding:10px 13px;color:var(--text);font-family:inherit;font-size:.9rem}
.chat-input input:focus{outline:none;border-color:var(--primary)}
.chat-input button{width:42px;border-radius:11px;background:var(--grad);color:#08101c;display:grid;place-items:center;flex-shrink:0}

.reveal{opacity:0;transform:translateY(24px);transition:opacity .6s ease,transform .6s ease}
.reveal.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}.caret{animation:none}}
`;
