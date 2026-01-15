// ProfsWebinar demo JS (no backend)
(() => {
  const webinars = [
    {
      id: "w1",
      title: "AI for Business: Automate Without Losing the Human Touch",
      topic: "ai",
      level: "Beginner",
      duration: "75 min",
      date: "2026-02-05",
      time: "6:30 PM IST",
      speakerId: "s1",
      banner: "assets/webinar-ai.svg",
      description: "Learn practical ways to use AI tools for customer support, internal workflows, and reporting—without compromising quality."
    },
    {
      id: "w2",
      title: "Product Thinking: Build Features Users Actually Want",
      topic: "product",
      level: "Intermediate",
      duration: "90 min",
      date: "2026-02-12",
      time: "7:00 PM IST",
      speakerId: "s2",
      banner: "assets/webinar-product.svg",
      description: "A hands-on session on problem discovery, defining success metrics, and prioritizing roadmaps with clarity."
    },
    {
      id: "w3",
      title: "Marketing in 2026: Positioning That Cuts Through Noise",
      topic: "marketing",
      level: "Beginner",
      duration: "60 min",
      date: "2026-02-19",
      time: "6:00 PM IST",
      speakerId: "s3",
      banner: "assets/webinar-marketing.svg",
      description: "A modern playbook for messaging, proof points, and distribution—designed for fast-moving teams."
    },
    {
      id: "w4",
      title: "Leadership Essentials: Run Better 1:1s and Team Rituals",
      topic: "leadership",
      level: "Intermediate",
      duration: "75 min",
      date: "2026-02-26",
      time: "7:30 PM IST",
      speakerId: "s4",
      banner: "assets/webinar-leadership.svg",
      description: "Upgrade your team routines: effective 1:1s, feedback loops, decision logs, and meeting hygiene."
    },
    {
      id: "w5",
      title: "Prompting Workshop: Write Prompts That Deliver",
      topic: "ai",
      level: "Beginner",
      duration: "80 min",
      date: "2026-03-05",
      time: "6:30 PM IST",
      speakerId: "s1",
      banner: "assets/webinar-prompts.svg",
      description: "Practice prompt patterns for summarization, extraction, brainstorming, and structured outputs—plus a reusable prompt sheet."
    },
    {
      id: "w6",
      title: "Go-to-Market Basics for New Launches",
      topic: "marketing",
      level: "Intermediate",
      duration: "90 min",
      date: "2026-03-12",
      time: "7:00 PM IST",
      speakerId: "s3",
      banner: "assets/webinar-gtm.svg",
      description: "A structured approach to launching: ICP, channels, narratives, pricing considerations, and post-launch measurement."
    }
  ];

  const speakers = [
    {
      id: "s1",
      name: "Dr. Ananya Mehra",
      title: "AI Strategy Consultant • Ex-Product Lead",
      bio: "Works with teams to adopt AI safely and effectively. Focus: automation, analytics, and responsible AI adoption.",
      photo: "assets/speaker-1.svg",
      tags: ["AI", "Automation", "Analytics"]
    },
    {
      id: "s2",
      name: "Rohit Kulkarni",
      title: "Senior Product Manager • SaaS",
      bio: "Builds B2B products end-to-end: discovery, roadmaps, experimentation, and cross-functional execution.",
      photo: "assets/speaker-2.svg",
      tags: ["Product", "Discovery", "Roadmaps"]
    },
    {
      id: "s3",
      name: "Neha Sharma",
      title: "Growth Marketer • Brand & Performance",
      bio: "Helps startups and SMEs craft positioning and run growth loops across content, partnerships, and paid channels.",
      photo: "assets/speaker-3.svg",
      tags: ["Marketing", "Positioning", "GTM"]
    },
    {
      id: "s4",
      name: "Vikram Sen",
      title: "Leadership Coach • Org Development",
      bio: "Focuses on leadership fundamentals: 1:1s, feedback systems, team rituals, and healthy execution culture.",
      photo: "assets/speaker-4.svg",
      tags: ["Leadership", "Coaching", "Teams"]
    }
  ];

  // Helpers
  const byId = (id) => document.getElementById(id);
  const formatTopic = (t) => ({ ai:"AI", product:"Product", marketing:"Marketing", leadership:"Leadership" }[t] || t);

  // Elements
  const webinarGrid = byId("webinarGrid");
  const speakerGrid = byId("speakerGrid");
  const topicFilter = byId("topicFilter");
  const searchInput = byId("searchInput");

  // Toasts
  const actionToast = new bootstrap.Toast(byId("actionToast"));
  const formToast = new bootstrap.Toast(byId("formToast"));

  function showToast(message){
    byId("actionToastBody").textContent = message;
    actionToast.show();
  }

  // Render webinars
  function webinarCard(w){
    const s = speakers.find(x => x.id === w.speakerId);
    const topicLabel = formatTopic(w.topic);

    return `
      <div class="col-md-6 col-lg-4">
        <div class="card card-webinar h-100 shadow-sm border">
          <img src="${w.banner}" class="card-img-top" alt="${w.title}">
          <div class="card-body d-flex flex-column">
            <div class="d-flex flex-wrap gap-2 mb-2">
              <span class="badge text-bg-light border">${topicLabel}</span>
              <span class="badge text-bg-light border">${w.level}</span>
              <span class="badge text-bg-light border">${w.duration}</span>
            </div>

            <h5 class="card-title fw-semibold">${w.title}</h5>
            <div class="small text-muted mb-3">${w.date} • ${w.time}</div>

            <div class="d-flex align-items-center gap-2 mt-auto">
              <img src="${s.photo}" alt="${s.name}" class="rounded-circle border" width="36" height="36">
              <div class="flex-grow-1">
                <div class="fw-semibold small">${s.name}</div>
                <div class="text-muted small">${s.title}</div>
              </div>

              <button class="btn btn-sm btn-primary" data-webinar="${w.id}" data-bs-toggle="modal" data-bs-target="#webinarModal">
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderWebinars(){
    const topic = topicFilter.value;
    const q = (searchInput.value || "").toLowerCase().trim();

    const filtered = webinars.filter(w => {
      const s = speakers.find(x => x.id === w.speakerId);
      const matchesTopic = (topic === "all") ? true : w.topic === topic;
      const matchesQuery = !q || (w.title.toLowerCase().includes(q) || s.name.toLowerCase().includes(q));
      return matchesTopic && matchesQuery;
    });

    webinarGrid.innerHTML = filtered.map(webinarCard).join("");

    // Wire up details buttons
    webinarGrid.querySelectorAll("[data-webinar]").forEach(btn => {
      btn.addEventListener("click", () => openWebinar(btn.getAttribute("data-webinar")));
    });

    // Update next live card
    const next = webinars.slice().sort((a,b) => a.date.localeCompare(b.date))[0];
    const speaker = speakers.find(x => x.id === next.speakerId);
    byId("nextLiveMeta").textContent = `${next.date} • ${next.time} • ${speaker.name}`;
    byId("btnRegisterNext").onclick = () => showToast(`Registered (demo) for: ${next.title}`);
    byId("btnViewSchedule").onclick = () => location.hash = "#webinars";
  }

  function openWebinar(id){
    const w = webinars.find(x => x.id === id);
    const s = speakers.find(x => x.id === w.speakerId);

    byId("webinarModalLabel").textContent = w.title;
    byId("webinarModalImg").src = w.banner;
    byId("webinarModalImg").alt = w.title;
    byId("webinarModalMeta").textContent = `${formatTopic(w.topic)} • ${w.date} • ${w.time}`;
    byId("webinarModalDesc").textContent = w.description;
    byId("webinarModalTopic").textContent = formatTopic(w.topic);
    byId("webinarModalLevel").textContent = w.level;
    byId("webinarModalDuration").textContent = w.duration;

    byId("webinarModalSpeakerImg").src = s.photo;
    byId("webinarModalSpeakerImg").alt = s.name;
    byId("webinarModalSpeakerName").textContent = s.name;
    byId("webinarModalSpeakerTitle").textContent = s.title;

    byId("webinarRegisterBtn").onclick = () => showToast(`Registered (demo) for: ${w.title}`);
  }

  // Render speakers
  function speakerCard(s){
    const tags = s.tags.map(t => `<span class="badge text-bg-light border">${t}</span>`).join(" ");
    return `
      <div class="col-md-6 col-lg-3">
        <div class="card card-speaker h-100 shadow-sm border">
          <div class="card-body">
            <div class="d-flex align-items-center gap-3">
              <img src="${s.photo}" alt="${s.name}" class="speaker-img border">
              <div>
                <div class="fw-semibold">${s.name}</div>
                <div class="text-muted small">${s.title}</div>
              </div>
            </div>
            <p class="text-muted small mt-3 mb-3">${s.bio}</p>
            <div class="d-flex flex-wrap gap-2">${tags}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSpeakers(){
    speakerGrid.innerHTML = speakers.map(speakerCard).join("");
  }

  // Contact form validation (demo)
  function setupContactForm(){
    const form = byId("contactForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fields = ["name","email","subject","message"].map(byId);
      let ok = true;

      fields.forEach(el => {
        el.classList.remove("is-invalid");
        if (!el.value || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value))) {
          el.classList.add("is-invalid");
          ok = false;
        }
      });

      if (!ok) return;

      // Demo success
      form.reset();
      formToast.show();
    });
  }

  // Newsletter demo
  function setupNewsletter(){
    const btn = byId("btnNewsletter");
    const input = byId("newsletterEmail");
    const msg = byId("newsletterMsg");

    btn.addEventListener("click", () => {
      const v = (input.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){
        msg.textContent = "Please enter a valid email.";
        msg.className = "small text-danger mt-2";
        return;
      }
      msg.textContent = "You're subscribed (demo).";
      msg.className = "small text-success mt-2";
      input.value = "";
    });
  }

  // Random speaker helper
  function setupRandomSpeaker(){
    const btn = byId("btnRandomSpeaker");
    btn.addEventListener("click", () => {
      const s = speakers[Math.floor(Math.random() * speakers.length)];
      showToast(`Speaker spotlight: ${s.name} — ${s.title}`);
      location.hash = "#speakers";
    });
  }

  // Init
  function init(){
    byId("year").textContent = new Date().getFullYear();
    renderSpeakers();
    renderWebinars();
    setupContactForm();
    setupNewsletter();
    setupRandomSpeaker();

    topicFilter.addEventListener("change", renderWebinars);
    searchInput.addEventListener("input", renderWebinars);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
