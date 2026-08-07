/* =============================================================
   QA ENGINEER PORTFOLIO — JAVASCRIPT (v2)
   ✏️  Edit the PROJECT_DATA object below to update project info
   ============================================================= */

/* -----------------------------------------------------------
   PROJECT DATA
   ✏️  Replace values with your actual project info.

   Schema per project:
     category:  short eyebrow label (e.g. "AI-powered", "Zapier Automation")
     title:     project name
     overview:  what it is, what it does, who it's for
     problem:   the manual process / business pain point it replaces
     solution:  how it works — workflow steps, integrations, APIs, AI usage
     tools:     array of tech-stack badges
     video:     YouTube/Vimeo embed URL, e.g.
                  "https://www.youtube.com/embed/YOUR_VIDEO_ID"
                  "https://player.vimeo.com/video/YOUR_VIDEO_ID"
     image:     thumbnail path (used on the project card; kept here too
                so each project's data lives in one place)

   overview / problem / solution / tools are all optional — the modal
   hides any section left blank instead of showing an empty heading.
   ----------------------------------------------------------- */
const PROJECT_DATA = {


    /* --- N8N PROJECTS -------------------------------- */
    1: {
        category: "AI-powered",
        title: "AI Business Optimization System",
        overview: `Automated business audit workflow. Runs website performance scans, analyzes the data with Groq AI, and auto-generates structured reports delivered directly via Google Docs and email.`,
        problem: `Conducting manual technical audits and drafting comprehensive optimization reports takes hours of expert analysis per client.`,
        solution: `Conducting manual technical audits and drafting comprehensive optimization reports takes hours of expert analysis per client.`,
        tools: ["n8n", "JavaScript", "Gemini API", "PageSpeed Insights API", "Google Docs", "Google Drive", "Gmail", "PayPal API"],
        video: "https://www.youtube.com/embed/ntpU8IecIQ8",
        image: "assets/images/n8n1.png"
    },

    2: {
        category: "AI-powered",
        title: "AI Lead Assistant Automation",
        overview: `Automated lead processing and triage workflow. Captures inbound leads, uses AI to screen and qualify inquiries, generates contextual responses, and routes qualified prospects to the correct channel.`,
        problem: `Slow lead response times and manual screening cause high-value prospects to cold off or drop out of the sales pipeline.`,
        solution: `Instantly qualifies and responds to inbound prospects 24/7, routing warm leads directly to sales teams without manual intervention.`,
        tools: ["n8n", "JavaScript", "Groq API", "Google Sheets", "Webhooks"],
        video: "https://www.youtube.com/embed/o5isxY0qA5I",
        image: "assets/images/n8n2.png"
    },

    3: {
        category: "AI-powered",
        title: "AI Chat → Task Creator",
        overview: `Automated task extraction and management workflow. Parses conversational text inputs via AI to automatically construct structured tasks in Trello and Google Sheets while sending confirmation updates to Slack.`,
        problem: `Key action items discussed during casual chat conversations often get forgotten or require tedious manual input into project boards.`,
        solution: `Key action items discussed during casual chat conversations often get forgotten or require tedious manual input into project boards.`,
        tools: ["n8n", "Groq API", "Slack", "Trello", "Google Sheets"],
        video: "https://www.youtube.com/embed/dkRrCdAiP0U",
        image: "assets/images/n8n3.png"
    },

    4: {
        category: "AI-powered",
        title: "Scheduled Reporting Pipeline",
        overview: `Automated analytics synthesis workflow. Periodically pulls performance metrics from Meta Ads, leverages AI to write clear summaries, and sends reports straight to your Gmail inbox.`,
        problem: `Marketers waste hours pulling ad data and writing manual weekly updates for clients and stakeholders.`,
        solution: `Delivers hands-free ad performance insights straight to inbox on a set schedule, eliminating manual data aggregation entirely.`,
        tools: ["n8n", "Groq API", "Gmail", "Cron/Schedule Trigger"],
        video: "https://www.youtube.com/embed/Iv6b9qoTXfc",
        image: "assets/images/n8n4.png"
    },
    /* --- ZAPIER PROJECTS ---------------------------------- */
    5: {
        category: "Zapier Automation",
        title: "Social Media Content Repurposing Engine",
        overview: `Automated multi-channel content repurposing workflow. Ingests blogs and raw text, uses Groq AI to generate platform-tailored copy, and automatically publishes posts across Facebook, Instagram, LinkedIn, and TikTok.`,
        problem: `Automated multi-channel content repurposing workflow. Ingests blogs and raw text, uses Groq AI to generate platform-tailored copy, and automatically publishes posts across Facebook, Instagram, LinkedIn, and TikTok.`,
        solution: `Cuts social media creation and distribution time from hours to seconds by turning raw text into ready-to-publish posts across four platforms at once.`,
        tools: ["Zapier", "Tally", "Google Drive", "Groq API", "JavaScript", "JSON", "Webhooks"],
        video: "https://www.youtube.com/embed/iPrf-nQ79RM",
        image: "assets/images/zap1.png"
    },

    6: {
        category: "Zapier Automation",
        title: "Automated Invoice & Payment Follow-Up System",
        overview: `Automated payment monitoring and receivables workflow. Tracks pending accounts in Google Sheets, automatically dispatches Gmail reminders for unpaid invoices, and sends escalation alerts directly to Slack.`,
        problem: `Chasing overdue payments manually leads to forgotten follow-ups, delayed cash flow, and excessive administrative overhead.`,
        solution: `Eliminates late-payment friction by automating client nudges and internal team alerts, ensuring faster payments with zero manual monitoring.`,
        tools: ["Zapier", "Google Sheets", "Gmail", "Slack", "JavaScript", "PayPal API"],
        video: "https://www.youtube.com/embed/zudsXzTH-lk",
        image: "assets/images/zap2.png"
    },

    7: {
        category: "AI-powered",
        title: "AI Customer Support Triage Bot",
        overview: `Automated email classification and response workflow. Uses AI to organize incoming support emails into billing, complaint, or inquiry categories, generates contextual Gmail drafts, and logs ticket statuses to Google Sheets.`,
        problem: `Support teams get overwhelmed by raw inbox volume, wasting valuable time reading and sorting emails before drafting basic responses.`,
        solution: `Speeds up support response times by pre-sorting inbox chaos and auto-generating tailored email drafts ready for instant team review.`,
        tools: ["Zapier", "Gmail", "Code by Zapier", "Webhooks by Zapier", "Paths by Zapier", "Google Sheets", "AI/LLM API"],
        video: "https://www.youtube.com/embed/n71A6o4f720",
        image: "assets/images/zap3.png"
    },

    8: {
        category: "Monitoring",
        title: "Competitor Monitoring & Alert System",
        overview: `Overview: Automated competitive intelligence tracking workflow. Runs scheduled API checks against stored historical records and triggers real-time alerts only when actual website or pricing changes occur.`,
        problem: `Manually tracking competitor updates is tedious, and constant checking creates alert fatigue when nothing meaningful has changed.`,
        solution: `Delivers hands-free competitive intelligence by filtering out noise and notifying your team on Slack only when genuine market changes occur.`,
        tools: ["Zapier", "Schedule by Zapier", "Google Sheets", "Code by Zapier", "Looping by Zapier", "Webhooks by Zapier", "Filter by Zapier", "Slack"],
        video: "https://www.youtube.com/embed/Ae0f-x8tKHg",
        image: "assets/images/zap4.png"
    },

    /* --- API PROJECTS (template — uncomment & fill in when ready) --------- */
//  9: {
//    category: "Postman · Newman · REST",
//    title: "Banking API Test Collection",
//    overview: `A Postman collection covering BPI REST API endpoints, built to run in CI
// instead of being triggered by hand before every release.`,
//    problem: `Manually clicking through Postman requests before each release is slow and
// easy to skip, and there was no shared, versioned source of truth for what "passing"
// looks like across environments.`,
//    solution: `The collection covers OAuth2 token generation, account balance queries,
// transaction history, and fund transfer initiation, with environment-specific variable
// sets for dev/staging/prod. Newman CLI runs the collection in the pipeline and outputs
// an HTML report attached to each build.`,
//    tools: ["Postman", "Newman", "REST API", "OAuth2", "JSON Schema", "GitHub Actions", "HTML Reporter"],
//    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",  // ✏️ Replace
//    image: "assets/images/proj-api-1.jpg"  // ✏️ Replace
//  },
//  10: {
//    category: "Python · requests · pytest",
//    title: "Automated API Regression",
//    overview: `A Python-based regression suite for REST endpoints, used to catch breaking
// changes before they reach QA.`,
//    problem: `Regression testing REST endpoints by hand doesn't scale once the number of
// endpoints and edge cases grows past what one person can rerun for every change.`,
//    solution: `Built with requests and pytest, the suite validates response status codes,
// response body schema (via jsonschema), header checks, and latency assertions.
// Parameterized tests cover happy paths, edge cases, and error responses, with
// pytest-html generating a report per run and results linked back to Jira.`,
//    tools: ["Python", "requests", "pytest", "jsonschema", "pytest-html", "Git", "Jira"],
//    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",  // ✏️ Replace
//    image: "assets/images/proj-api-2.jpg"  // ✏️ Replace
//  },
//  11: {
//    category: "Charles Proxy · API Mocking · Mobile",
//    title: "Mobile API Interception Tests",
//    overview: `A Charles Proxy workflow for testing how the BPI Mobile App behaves when
// the API doesn't respond the way it's supposed to.`,
//    problem: `Error-state UI behavior — timeouts, malformed payloads, 4xx/5xx responses —
// is hard to reproduce naturally, but still needs to be verified before release.`,
//    solution: `Charles Proxy intercepts and modifies HTTP/HTTPS traffic from the app in
// real time. Breakpoints and rewrite rules inject custom error responses to confirm the
// app degrades gracefully instead of crashing or showing a blank state.`,
//    tools: ["Charles Proxy", "iOS/Android Emulator", "SSL Proxying", "Breakpoints", "Rewrite Rules", "Map Local"],
//    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",  // ✏️ Replace
//    image: "assets/images/proj-api-3.jpg"  // ✏️ Replace
//  }
};

/* -----------------------------------------------------------
   NAVIGATION — sticky + active link highlight
   ----------------------------------------------------------- */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* -----------------------------------------------------------
   MOBILE NAV TOGGLE
   ----------------------------------------------------------- */
const navToggle = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinksEl.classList.toggle('open');
});

navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinksEl.classList.remove('open');
    });
});

/* -----------------------------------------------------------
   PROJECT MODAL
   ----------------------------------------------------------- */
const backdrop = document.getElementById('modalBackdrop');
const closeBtn = document.getElementById('modalClose');
const modalVideo = document.getElementById('modalVideo');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalTools = document.getElementById('modalTools');

/* Case-study text sections. Each entry maps a PROJECT_DATA field to its
   section wrapper + text node, so adding a new section later (e.g. "Result")
   only means adding one line here — no other code needs to change. */
const modalTextSections = [
    {field: 'overview', section: document.getElementById('modalOverviewSection'), text: document.getElementById('modalOverview')},
    {field: 'problem', section: document.getElementById('modalProblemSection'), text: document.getElementById('modalProblem')},
    {field: 'solution', section: document.getElementById('modalSolutionSection'), text: document.getElementById('modalSolution')}
];
const modalToolsSection = document.getElementById('modalToolsSection');

function renderModal(project) {
    modalTag.textContent = project.category || '';
    modalTag.style.display = project.category ? '' : 'none';

    modalTitle.textContent = project.title || '';
    modalVideo.src = project.video || '';

    // Text sections: hide the whole block (heading included) if the field is empty,
    // instead of rendering a heading with nothing under it.
    modalTextSections.forEach(({field, section, text}) => {
        const value = project[field];
        if (value && value.trim()) {
            text.textContent = value.trim();
            section.style.display = '';
        } else {
            section.style.display = 'none';
        }
    });

    // Tools Used: same hide-if-empty rule, rendered as badges.
    if (Array.isArray(project.tools) && project.tools.length) {
        modalTools.innerHTML = project.tools
            .map(t => `<span class="modal-tool-tag">${t}</span>`)
            .join('');
        modalToolsSection.style.display = '';
    } else {
        modalToolsSection.style.display = 'none';
    }
}

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        const id = card.dataset.project;
        const project = PROJECT_DATA[id];
        if (!project) return;

        renderModal(project);

        backdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
});

function closeModal() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
        modalVideo.src = '';
    }, 350);
}

closeBtn.addEventListener('click', closeModal);
backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeModal();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

/* -----------------------------------------------------------
   SCROLL FADE-IN ANIMATION
   ----------------------------------------------------------- */
const animatableSelectors = [
    '.hero-left',
    '.hero-right',
    '.project-category',
    '.skills-tools-grid',
    '.cert-item',
    '.contact-grid',
    '.section-title',
    '.section-label'
];

animatableSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
        el.classList.add('fade-up');
    });
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const siblings = [...entry.target.parentElement.querySelectorAll('.fade-up')];
                const idx = siblings.indexOf(entry.target);
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, idx * 80);
                observer.unobserve(entry.target);
            }
        });
    },
    {threshold: 0.08, rootMargin: '0px 0px -40px 0px'}
);

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* -----------------------------------------------------------
   SMOOTH SCROLL
   ----------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement)
            .getPropertyValue('--nav-h')) || 64;
        window.scrollTo({
            top: target.offsetTop - offset,
            behavior: 'smooth'
        });
    });
});
