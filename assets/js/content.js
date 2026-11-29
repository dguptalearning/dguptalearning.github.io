/* =========================================================================
   SITE CONTENT
   Every word on the home page comes from this file. To update the site,
   edit the text below, save, and upload this one file to GitHub.

   Tips
   - Keep the quotes and commas exactly as they are around each value.
   - To add an item to a list, copy an existing { ... } block, paste it
     after a comma, and change its text.
   - To remove an item, delete its whole { ... } block and the comma after it.
   ========================================================================= */

window.SITE = {

  /* ---------- About you (hero, buttons, contact) ---------- */
  person: {
    name: "Dhruv Gupta",
    eyebrow: "Apache Kafka · Kafka Streams · Java · Pune, India",
    thesis: "I build event-driven systems on Apache Kafka that keep data moving, and",
    thesisHighlight: "keep it correct when something fails.",
    intro: "Team Leader at Michelin. Eleven years in distributed systems, the last three leading Kafka delivery across finance, supply chain and customs, and mentoring a team of ten engineers.",
    openTo: "Open to Senior and Staff backend and streaming roles · Based in Pune, India",
    email: "dguptalearning@gmail.com",
    linkedin: "https://www.linkedin.com/in/dhruvgupta1990",
    github: "https://github.com/dguptalearning",          // leave "" to hide the button
    resume: "assets/docs/Dhruv_Gupta_Resume.pdf",       // replace this PDF to update the download
    location: "Pune, India"
  },

  /* ---------- Caption under the animated topology ---------- */
  topology: {
    caption: "The kind of topology I build at work: events are re-keyed, deduplicated over a two-hour window, and enriched from a GlobalKTable so a record on any partition finds its reference data."
  },

  /* ---------- Numbers strip (works best with 6 items) ---------- */
  highlights: [
    { value: "11", unit: "yrs", label: "in distributed systems" },
    { value: "100+", label: "greenfield Kafka microservices delivered" },
    { value: "1,000", label: "concurrent requests (approx.) at sub-2 s p90 latency" },
    { value: "8M", label: "record updates processed a month" },
    { value: "30%", label: "fewer delivery errors after Scrum to Kanban" },
    { value: "10", label: "engineers mentored on Kafka and system design" }
  ],

  /* ---------- Selected work (case studies) ---------- */
  work: {
    title: "Selected work",
    intro: "Production problems I've designed for, and what changed afterwards. Details are generalised to keep employer specifics private.",
    items: [
      {
        kind: "Topology",
        title: "Enrichment and deduplication in Kafka Streams",
        problem: "Events arrive on any partition and need reference data, and the same message can arrive more than once.",
        action: "Re-keyed the reference topic into a GlobalKTable, so every instance holds the full table and no co-partitioning is needed. Deduplicated by key over a two-hour windowed state store, with retention cleaning out old keys.",
        result: "Every event is enriched wherever it lands, duplicates are dropped before they reach downstream topics, and state stays bounded.",
        tags: ["GlobalKTable", "Windowed state store", "Processor API"]
      },
      {
        kind: "Incident",
        title: "Burst traffic without losing a message",
        problem: "Upstream batch jobs sent bursts that left production consumers lagging behind.",
        action: "Designed a custom Kafka Streams routing topology to spread load across consumers, and added Kubernetes Horizontal Pod Autoscaling so consumer groups scale with throughput.",
        result: "The lag cleared with no data loss, and the pattern became the platform standard for burst traffic.",
        tags: ["Kafka Streams", "Kubernetes HPA", "Consumer groups"]
      },
      {
        kind: "Service",
        title: "1,000 concurrent requests in under two seconds",
        problem: "A mission-critical Spring Boot service on Oracle and PostgreSQL had to hold its SLA under peak load.",
        action: "Owned the high- and low-level design, replaced direct database reads with Redis caching, and added explicit concurrency control and thread management.",
        result: "Approx. 1,000 concurrent requests at sub-2-second p90 latency, alongside 8 million record updates a month. Recognised with Michelin's Bronze Medal.",
        tags: ["Spring Boot", "Redis", "Oracle", "PostgreSQL"]
      },
      {
        kind: "Observability",
        title: "Catching streams that fail silently",
        problem: "A stream that stops quietly looks healthy until something downstream breaks.",
        action: "Built monitoring on consumer lag as a leading indicator, error rates as a quality gate and paused-stream detection, with failed messages routed to a dead-letter queue and Splunk alerts.",
        result: "Failed messages are traced, investigated and replayed without data loss. A move to Grafana for metrics, logs and traces is under way.",
        tags: ["Consumer lag", "Dead-letter queue", "Splunk", "Grafana"]
      },
      {
        kind: "Standards",
        title: "Kafka patterns other teams build on",
        problem: "Fifteen-plus new services across finance, supply chain and customs needed to talk without one failure cascading into the next.",
        action: "Chose Kafka over synchronous REST to decouple producers from consumers, and standardised event contracts, delivery semantics (exactly-once or at-least-once) and stream topologies.",
        result: "Multiple teams now reuse these patterns, and I act as the cross-team reference for distributed-systems design.",
        tags: ["Event contracts", "Exactly-once", "Microservices"]
      },
      {
        kind: "Process",
        title: "30% fewer delivery errors in three months",
        problem: "Across five Program Increment cycles, teams were billed to projects in Sprint 1 before any work arrived, and kept switching context.",
        action: "Quantified the time, resource and cost impact, and won support from the engineering manager, senior leadership and the Agile Coach to move the team from Scrum to Kanban.",
        result: "Delivery errors fell by about 30% within three months.",
        tags: ["Kanban", "PI planning", "Data-led change"]
      }
    ]
  },

  /* ---------- Experience (newest first; current: true marks your current role) ---------- */
  experience: {
    title: "Experience",
    intro: "Eleven years across product companies and enterprise platforms, the last three at Michelin.",
    items: [
      { period: "Oct 2024 – now", role: "Team Leader", org: "Michelin India · Pune", current: true,
        summary: "Lead the design and delivery of Kafka-based services across finance, supply chain and customs. Own the HLD/LLD of a high-concurrency Spring Boot service and mentor ten engineers." },
      { period: "Jun 2023 – Sep 2024", role: "Technical Lead", org: "Michelin India · Pune",
        summary: "Fixed a burst-traffic consumer-lag incident with a routing topology that became the platform standard. Designed contract-first REST APIs on-site with teams in France, and spoke at Michelin's internal Kafka Summit." },
      { period: "Aug 2020 – May 2023", role: "Application Lead", org: "Netrix Global · Pune",
        summary: "Built a real-time security-event ingestion pipeline in Go for Microsoft Sentinel, and an Azure communication platform with event-driven pipelines on Kafka, Apache Storm and Elasticsearch." },
      { period: "Nov 2019 – Aug 2020", role: "Product Engineer", org: "Odek Appcraft · Pune",
        summary: "Fixed production performance bottlenecks on a customer-facing e-commerce platform and introduced observability that cut incident detection and response time." },
      { period: "Dec 2017 – Nov 2019", role: "Software Engineer", org: "Netrix Global · Mumbai",
        summary: "Built a speech transcription and sentiment-analysis pipeline, an IBM Watson Assistant chatbot, and an API load-balancing utility." },
      { period: "Jul 2015 – Nov 2017", role: "Software Engineer", org: "mPhatek Systems · Pune",
        summary: "Redesigned a KPI visualisation platform with geospatial projections on Google Maps, and built a social-media sentiment and engagement analysis app." }
    ]
  },

  /* ---------- What you're building now ---------- */
  building: {
    title: "What I'm building now",
    intro: "Two personal projects on AI-assisted engineering, both meant to remove manual steps from how teams ship code.",
    items: [
      { status: "In progress · 2025 – now", title: "LLM code review gate",
        text: "A Python tool that checks each commit against business requirements and architectural standards, designed to run as an automated quality gate in CI/CD pipelines." },
      { status: "Built · 2025", title: "Java project scaffolding",
        text: "A generator built with GitHub Copilot and prompt engineering that sets up a standard Java project, with pom.xml, configuration and folder layout, from a few inputs." }
    ]
  },

  /* ---------- Notes (each note is its own page in the /notes folder) ---------- */
  notes: {
    title: "Notes",
    intro: "Short write-ups on the design decisions behind my Kafka Streams work.",
    items: [
      { href: "notes/globalktable-ktable-state-stores.html", meta: "Kafka Streams · 5 min read",
        title: "GlobalKTable, KTable or state store? Choosing storage in a Kafka Streams topology",
        summary: "Who writes each one, what every instance holds, why a KTable join can quietly miss, and why my dedup step uses a plain windowed state store." }
    ]
  },

  /* ---------- Skills (works best with 3 or 6 groups) ---------- */
  skills: {
    title: "Skills",
    intro: "The stack I use day to day, grouped by where it sits in a system.",
    groups: [
      { name: "Streaming", items: "Apache Kafka, Kafka Streams (DSL and Processor API, KTable, GlobalKTable, windowed state stores), Kafka Connect, exactly-once semantics, consumer groups, partitioning, dead-letter queues, back-pressure, Apache Storm" },
      { name: "Languages and frameworks", items: "Java (concurrency, collections, JVM), Spring Boot, Spring MVC, Spring Data, Go, Python, SQL" },
      { name: "Architecture", items: "Distributed systems, microservices, event-driven architecture, system design (HLD/LLD), contract-first REST APIs (OpenAPI/Swagger)" },
      { name: "Data", items: "PostgreSQL, Oracle, MongoDB, Redis, Elasticsearch" },
      { name: "Cloud and operations", items: "Kubernetes (Horizontal Pod Autoscaling), Docker, Git, CI/CD, Microsoft Azure, Splunk, Grafana" },
      { name: "AI tooling", items: "LLM applications in Python, GitHub Copilot, prompt engineering" }
    ]
  },

  /* ---------- Speaking, awards, certifications, education ---------- */
  recognition: {
    title: "Speaking, awards and education",
    columns: [
      { name: "Speaking and awards", rows: [
        { title: "Speaker, Michelin internal Kafka Summit", by: "Kafka Streams and event-driven architecture", date: "Talk" },
        { title: "Bronze Medal", by: "Michelin, for an SLA-governed, high-concurrency service", date: "Feb 2026" },
        { title: "Best Employee of the Month", by: "Netrix Global", date: "Sep 2019" }
      ]},
      { name: "Certifications and education", rows: [
        { title: "Confluent Fundamentals for Apache Kafka", by: "Confluent", date: "Apr 2024" },
        { title: "Professional Scrum Master I (PSM I)", by: "Scrum.org", date: "Sep 2024" },
        { title: "Master of Computer Applications", by: "Bharati Vidyapeeth Deemed University, Pune", date: "2012–2015" },
        { title: "Bachelor of Computer Applications", by: "Guru Gobind Singh Indraprastha University, New Delhi", date: "2008–2012" }
      ]}
    ]
  },

  /* ---------- Closing section ---------- */
  contact: {
    title: "Let's talk about streams.",
    text: "I'm happy to talk about stream processing, event-driven architecture or running Kafka at scale."
  }
};
