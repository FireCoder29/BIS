/* =========================================================
   BIS SMART SITE SEARCH
   Free, client-side search for Benchmark International School.
   Add this file to each BIS page before </body>.
========================================================= */
(() => {
  "use strict";

  const DATA = [
    { title: "Home", description: "Welcome to Benchmark International School.", url: "index.html", section: "Home", aliases: ["home", "homepage", "বাড়ি", "মূল পাতা"] },
    { title: "About Benchmark International School", description: "Learn about BIS, its background, education system and school approach.", url: "about.html#about-school", section: "About Us", aliases: ["about", "about bis", "about school", "school information", "who are you", "tell me about bis", "বিস সম্পর্কে", "স্কুল সম্পর্কে", "স্কুল পরিচিতি"] },
    { title: "School History – Established in 2022", description: "The About page states that Benchmark International School was established in 2022.", url: "about.html#about-school", section: "About Us", aliases: ["history", "established", "establishment", "founded", "when established", "when was bis established", "কবে প্রতিষ্ঠিত", "প্রতিষ্ঠা", "ইতিহাস"] },
    { title: "Education System and Curriculum", description: "National Curriculum of Bangladesh, Bangla and English mediums, from Playgroup to SSC.", url: "about.html#about-school", section: "About Us", aliases: ["education", "education system", "curriculum", "national curriculum", "playgroup", "ssc", "bangla medium", "english medium", "বাংলা ভার্সন", "ইংলিশ ভার্সন", "প্লেগ্রুপ", "এসএসসি", "পাঠ্যক্রম", "শিক্ষা ব্যবস্থা"] },
    { title: "Our Mission", description: "BIS mission and its approach to supportive, innovative learning and academic excellence.", url: "about.html#our-mission", section: "Mission & Vision", aliases: ["mission", "school mission", "লক্ষ্য", "মিশন"] },
    { title: "Our Vision", description: "BIS vision for quality education, modern facilities and dedicated teachers.", url: "about.html#our-vision", section: "Mission & Vision", aliases: ["vision", "school vision", "ভিশন", "দৃষ্টিভঙ্গি"] },
    { title: "School Facilities", description: "Explore the facilities and learning environment at BIS.", url: "about.html#school-facilities", section: "About Us", aliases: ["facilities", "school facilities", "what facilities", "সুবিধা", "স্কুলের সুবিধা"] },
    { title: "Modern Education", description: "Activity-based learning and updated teaching methods.", url: "about.html#facility-modern-education", section: "School Facilities", aliases: ["modern education", "activity based learning", "আধুনিক শিক্ষা"] },
    { title: "Qualified Teachers", description: "Skilled and committed teachers.", url: "about.html#facility-qualified-teachers", section: "School Facilities", aliases: ["teachers", "teacher", "qualified teachers", "শিক্ষক", "শিক্ষকমণ্ডলী"] },
    { title: "Extracurricular Activities", description: "Sports, cultural events, debates and competitions.", url: "about.html#facility-extracurricular", section: "School Facilities", aliases: ["extracurricular", "sports", "cultural activities", "debate", "খেলাধুলা", "সাংস্কৃতিক অনুষ্ঠান", "বিতর্ক"] },
    { title: "Air Conditioned Classrooms", description: "Information about air-conditioned classrooms.", url: "about.html#facility-ac-classrooms", section: "School Facilities", aliases: ["ac classroom", "air conditioning", "air conditioned", "এসি ক্লাসরুম", "শীতাতপ নিয়ন্ত্রিত"] },
    { title: "Admission", description: "Go to the admission information section on the Home page.", url: "index.html#admission", section: "Home", aliases: ["admission", "admissions", "enrolment", "enrollment", "ভর্তি", "ভর্তির তথ্য"] },
    { title: "Admission Details and Notices", description: "Check the Home page Notice Board for admission-related notices.", url: "index.html#notice", section: "Notice Board", aliases: ["admission details", "admission notice", "admission circular", "admission update", "ভর্তি বিজ্ঞপ্তি", "ভর্তির নোটিশ", "ভর্তি সংক্রান্ত তথ্য"] },
    { title: "Student Admission Application Form", description: "Open the online Student Admission Application form.", url: "admission.html#admissionForm", section: "Admission Form", aliases: ["admission form", "apply for admission", "application form", "online admission", "student application", "ভর্তি ফরম", "আবেদন ফরম", "ভর্তি আবেদন"] },
    { title: "Admission – Student Information", description: "The application form asks for student name, date of birth, gender, birth certificate number, grade and section.", url: "admission.html#admissionForm", section: "Student Information", aliases: ["student information", "date of birth", "birth certificate", "grade selection", "class selection", "শিক্ষার্থীর তথ্য", "জন্ম নিবন্ধন", "শ্রেণি"] },
    { title: "Admission – Parents Information", description: "The application form includes father and mother details, phone numbers, occupations and email.", url: "admission.html#admissionForm", section: "Parents Information", aliases: ["parents information", "father phone", "mother phone", "parent details", "অভিভাবকের তথ্য", "বাবার ফোন", "মায়ের ফোন"] },
    { title: "Our Location and Campuses", description: "Find the Auchpara and Dattapara campuses in Tongi, Gazipur.", url: "contact.html#campuses", section: "Location", aliases: ["location", "where is bis", "where is the school", "school address", "campus", "branch", "map", "directions", "লোকেশন", "ঠিকানা", "কোথায়", "স্কুল কোথায়", "গুগল ম্যাপ"] },
    { title: "Auchpara Campus", description: "S.S. Academy Road, Auchpara, Tongi, Gazipur-1711. Campus phone details and map are on the Location page.", url: "contact.html#auchpara-campus", section: "Our Campuses", aliases: ["auchpara", "auchpara campus", "auchpara branch", "ss academy road", "আউচপাড়া", "আউচপাড়া ক্যাম্পাস"] },
    { title: "Dattapara Campus", description: "Bonomala Road, BIS Point, Dattapara, Tongi, Gazipur-1712. Campus phone details and map are on the Location page.", url: "contact.html#dattapara-campus", section: "Our Campuses", aliases: ["dattapara", "dattapara campus", "dattapara branch", "bonomala road", "দত্তপাড়া", "দত্তপাড়া ক্যাম্পাস"] },
    { title: "School Management", description: "Meet the school management team on the Home page.", url: "index.html#management", section: "Home", aliases: ["management", "school management", "governing body", "management committee", "পরিচালনা পর্ষদ", "স্কুল ম্যানেজমেন্ট"] },
    { title: "Notice Board", description: "View school notices and announcements on the Home page.", url: "index.html#notice", section: "Home", aliases: ["notice", "notices", "announcement", "announcements", "latest notice", "নোটিশ", "বিজ্ঞপ্তি", "ঘোষণা"] },
    { title: "Principal's Message", description: "Read the message from the Principal on the Home page.", url: "index.html#principal", section: "Home", aliases: ["principal", "principal message", "head teacher", "প্রিন্সিপাল", "অধ্যক্ষ", "প্রধান শিক্ষকের বক্তব্য"] },
    { title: "A Musical Presentation by Our Principal", description: "Watch the musical presentation section on the Home page.", url: "index.html#principal-music", section: "Home", aliases: ["principal song", "music", "musical presentation", "rupali nodi", "resonance", "jahirul islam song", "গান", "রূপালী নদী"] },
    { title: "Why Choose Our School", description: "Explore the reasons and benefits highlighted on the Home page.", url: "index.html#why-us", section: "Home", aliases: ["why choose bis", "why this school", "benefits", "school advantages", "কেন এই স্কুল", "কেন ভর্তি হব"] },
    { title: "Photo Gallery", description: "Browse school photographs and events.", url: "gallery.html#photo-gallery", section: "Gallery", aliases: ["gallery", "photo gallery", "photos", "pictures", "school photos", "ছবি", "ফটো গ্যালারি", "ছবির গ্যালারি"] },
    { title: "Orientation Day – Dattapara Campus", description: "View the Orientation Day photograph from Dattapara Campus.", url: "gallery.html#orientation-dattapara", section: "Photo Gallery", aliases: ["orientation day", "orientation", "dattapara orientation", "ওরিয়েন্টেশন", "পরিচিতি অনুষ্ঠান"] },
    { title: "Orientation Day – Auchpara Campus", description: "View the Orientation Day photograph from Auchpara Campus.", url: "gallery.html#orientation-auchpara", section: "Photo Gallery", aliases: ["auchpara orientation", "orientation auchpara"] },
    { title: "Pohela Boishakh Celebration", description: "View the Pohela Boishakh celebration photograph.", url: "gallery.html#pohela-boishakh", section: "Photo Gallery", aliases: ["pohela boishakh", "boishakh", "বাংলা নববর্ষ", "পহেলা বৈশাখ"] },
    { title: "Independence Day Drawing Competition", description: "View the drawing competition photograph shown in the gallery.", url: "gallery.html#independence-drawing", section: "Photo Gallery", aliases: ["independence day", "drawing competition", "faber castle", "স্বাধীনতা দিবস", "চিত্রাঙ্কন"] },
    { title: "Morning Assembly", description: "View the Morning Assembly photograph from Dattapara Campus.", url: "gallery.html#morning-assembly", section: "Photo Gallery", aliases: ["morning assembly", "assembly", "সকালের সমাবেশ", "প্রাত্যহিক সমাবেশ"] },
    { title: "Parent Teacher Meeting (PTM)", description: "View the Parent Teacher Meeting photograph.", url: "gallery.html#parent-teacher-meeting", section: "Photo Gallery", aliases: ["ptm", "parent teacher meeting", "parents meeting", "অভিভাবক সভা", "অভিভাবক শিক্ষক সভা"] },
    { title: "MARKS Allrounder Event", description: "View the MARKS Allrounder event photograph.", url: "gallery.html#marks-allrounder", section: "Photo Gallery", aliases: ["marks allrounder", "allrounder", "মার্কস অলরাউন্ডার"] },
    { title: "Public Speaking & Presentation – 2026", description: "View the Public Speaking & Presentation event photograph.", url: "gallery.html#public-speaking", section: "Photo Gallery", aliases: ["public speaking", "presentation", "speaking event", "বক্তৃতা", "উপস্থাপনা"] }
  ];

 const STOP = new Set([
  "the","a","an","is","are","was","were",
  "where","what","how","can","could","do","does",
  "i","we","you","my","your","our","to","of",
  "for","at","in","on","and","please","tell",
  "me","about","find","show","want","know",
  "have","has","get","give","which","who",
  "bis","school",
  "আমাকে","কোথায়","কোথায়","কি","কী","এর","টা","টি"
]);
  const normalize = value => String(value || "").toLowerCase()
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d))
    .replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  const tokens = value => normalize(value).split(" ").filter(t => t && !STOP.has(t));

  function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const row = Array.from({length: b.length + 1}, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0]; row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const old = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = old;
      }
    }
    return row[b.length];
  }

  function score(item, query) {
  const q = normalize(query);
  if (!q) return 0;

  const qWords = tokens(q);
  if (!qWords.length) return 0;

  const fields = [
    item.title,
    item.description,
    item.section,
    ...(item.aliases || [])
  ].map(normalize);

  let best = 0;

  for (const field of fields) {
    if (field === q) {
      best = Math.max(best, 120);
      continue;
    }

    if (field.includes(q)) {
      best = Math.max(best, 105);
    }

    const words = tokens(field);
    if (!words.length) continue;

    let exact = 0;
    let partial = 0;
    let fuzzy = 0;

    for (const qw of qWords) {
      if (words.includes(qw)) {
        exact++;
      } else if (
        words.some(w => w.startsWith(qw) && qw.length >= 3)
      ) {
        partial++;
      } else if (
        qw.length >= 4 &&
        words.some(w => editDistance(w, qw) <= 1)
      ) {
        fuzzy++;
      }
    }

    const matched = exact + partial * 0.8 + fuzzy * 0.65;
    const coverage = matched / qWords.length;

    const result = coverage * 85;

    best = Math.max(best, result);
  }

  return best;
}

  const style = document.createElement("style");
  style.textContent = `
    .bis-search-wrap{position:relative;min-width:0}
    .bis-search-results{position:absolute;top:calc(100% + 9px);right:0;width:min(390px,calc(100vw - 28px));max-height:min(65vh,460px);overflow:auto;z-index:2000;background:#fff;border:1px solid #dfe7ea;border-radius:13px;box-shadow:0 16px 42px rgba(37,52,59,.18);padding:7px;display:none}
    .bis-search-results.is-open{display:block}
    .bis-search-heading{padding:9px 11px 6px;color:#64737a;font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
    .bis-search-result{display:block;width:100%;text-align:left;padding:10px 11px;border:0;border-radius:9px;background:#fff;color:#25343b;text-decoration:none;cursor:pointer}
    .bis-search-result:hover,.bis-search-result:focus{background:#e8f0f3;outline:none}
    .bis-search-result strong{display:block;font-size:.9rem;line-height:1.35}
    .bis-search-result small{display:block;color:#64737a;font-size:.77rem;line-height:1.45;margin-top:3px}
    .bis-search-empty{padding:13px 11px;color:#64737a;font-size:.86rem}
    .bis-search-popular{display:flex;flex-wrap:wrap;gap:6px;padding:4px 9px 10px}
    .bis-search-chip{border:1px solid #dfe7ea;border-radius:30px;background:#f8fafb;color:#2e6f7b;padding:6px 10px;font-size:.76rem;cursor:pointer}
    .bis-search-chip:hover{background:#e8f0f3}
    .bis-search-highlight{outline:3px solid rgba(215,173,91,.75)!important;outline-offset:5px!important;transition:outline .25s ease}
    @media(max-width:600px){.bis-search-results{position:fixed;top:var(--bis-search-top,120px);left:14px;right:14px;width:auto;max-height:60vh}.bis-search-wrap{width:100%}}
  `;
  document.head.appendChild(style);

  function navigate(item) {
    const targetUrl = new URL(item.url, window.location.href);
    const samePage = targetUrl.pathname === window.location.pathname;
    if (!samePage) { window.location.href = targetUrl.href; return; }
    if (targetUrl.hash) {
      const target = document.getElementById(decodeURIComponent(targetUrl.hash.slice(1)));
      if (target) {
        target.scrollIntoView({behavior:"smooth", block:"start"});
        target.classList.add("bis-search-highlight");
        setTimeout(() => target.classList.remove("bis-search-highlight"), 2200);
      } else {
        window.location.hash = targetUrl.hash;
      }
    }
  }

  function initForm(form) {
    const input = form.querySelector('input[type="search"],input[type="text"],input');
    if (!input || form.dataset.bisSearchReady) return;
    form.dataset.bisSearchReady = "true";
    const wrap = document.createElement("div");
    wrap.className = "bis-search-wrap";
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    const panel = document.createElement("div");
    panel.className = "bis-search-results";
    panel.setAttribute("role", "listbox");
    wrap.appendChild(panel);
    let active = -1, current = [];

    function render(query, submit = false) {
      const q = query.trim();
      panel.innerHTML = "";
      active = -1;
      if (!q) {
        panel.innerHTML = '<div class="bis-search-heading">Popular searches</div><div class="bis-search-popular"></div>';
        const chips = panel.querySelector(".bis-search-popular");
        ["Admission","Location","Admission Form","School Management","Photo Gallery"].forEach(label => {
          const b = document.createElement("button"); b.type="button"; b.className="bis-search-chip"; b.textContent=label;
          b.addEventListener("click", () => { input.value=label; const found=rank(label)[0]; if(found) navigate(found.item); close(); });
          chips.appendChild(b);
        });
        panel.classList.add("is-open"); return;
      }
      current = rank(q).filter(x => x.score >= (tokens(q).length > 1 ? 31 : 38)).slice(0, 6);
      if (!current.length) {
        panel.innerHTML = '<div class="bis-search-empty">No relevant results found. Try another keyword.</div>';
      } else {
        panel.innerHTML = '<div class="bis-search-heading">Suggested results</div>';
        current.forEach(({item}) => {
          const a=document.createElement("button"); a.type="button"; a.className="bis-search-result"; a.setAttribute("role","option");
          const strong=document.createElement("strong"); strong.textContent=item.title;
          const small=document.createElement("small"); small.textContent=item.description;
          a.append(strong,small); a.addEventListener("click",()=>{navigate(item);close();});
          panel.appendChild(a);
        });
      }
      panel.classList.add("is-open");
      if (submit && current.length === 1) navigate(current[0].item);
    }
    function rank(q) { return DATA.map(item=>({item,score:score(item,q)})).sort((a,b)=>b.score-a.score); }
    function close(){panel.classList.remove("is-open");}
    input.addEventListener("focus",()=>{const rect=input.getBoundingClientRect();document.documentElement.style.setProperty("--bis-search-top",Math.max(12,rect.bottom+8)+"px");render(input.value);});
    input.addEventListener("input",()=>render(input.value));
    input.addEventListener("keydown",e=>{
      const options=[...panel.querySelectorAll(".bis-search-result")];
      if(e.key==="Escape"){close();return;}
      if(e.key==="ArrowDown"&&options.length){e.preventDefault();active=(active+1)%options.length;options[active].focus();}
      if(e.key==="Enter"&&options.length){e.preventDefault();const focused=document.activeElement.closest(".bis-search-result");const index=options.indexOf(focused);navigate(current[Math.max(0,index)].item);close();}
    });
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const results=rank(input.value).filter(x=>x.score >= (tokens(input.value).length>1?31:38));
      if(results.length) navigate(results[0].item);
      else render(input.value,true);
    });
    document.addEventListener("click",e=>{if(!wrap.contains(e.target))close();});
  }

  function highlightCurrentSection() {
  if (!window.location.hash) return;

  let id;

  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return;
  }

  const target = document.getElementById(id);
  if (!target) return;

  setTimeout(() => {
    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    target.classList.add("bis-search-highlight");

    setTimeout(() => {
      target.classList.remove("bis-search-highlight");
    }, 2500);
  }, 300);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", highlightCurrentSection);
} else {
  highlightCurrentSection();
}

  document.querySelectorAll(".search-form, #site-search, form[role='search']").forEach(initForm);
  window.BIS_SEARCH = { search: q => DATA.map(item=>({item,score:score(item,q)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score), data: DATA };
})();
