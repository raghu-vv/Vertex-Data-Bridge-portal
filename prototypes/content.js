/* Shared copy for the prototypes. Both P1 and P2 render from this, so only the look differs. */
window.VDB = {
  email: "staffing@vertexdatabridge.com",
  jobs: "https://jobs.vertexdatabridge.com",
  vv: "https://www.venture-vertex.com",

  nav: [
    ["home", "Home"], ["staffing", "Staffing"], ["delivery", "Delivery"],
    ["products", "Products"], ["careers", "Careers"], ["about", "About"]
  ],

  home: {
    kicker: "Bengaluru, India",
    title: "Tech talent and delivery, run by engineers.",
    sub: "Vertex Data Bridge hires full-time and contract engineers in AI, cloud, VLSI and enterprise apps. It delivers projects and builds products with Venture Vertex.",
    tiles: [
      ["staffing", "Staffing", "Full-time and contract engineers in AI, cloud, VLSI, ERP and more."],
      ["products", "Products", "We build and bring Venture Vertex's AI platforms to India."],
      ["delivery", "Delivery", "Cloud, data, enterprise apps and lifecycle work, led by us."],
      ["careers", "Careers", "Open roles, freshers welcome. Send us your CV."],
      ["about", "About", "Who we are, our leadership and our partners."]
    ],
    proof: [["27 yrs", "engineering leadership"], ["15,000+", "SaaS environments run at Oracle"], ["40+", "skill sets in our talent pool"], ["MSME", "Udyam registered"]]
  },

  staffing: {
    title: "Engineers for full-time and contract roles.",
    sub: "Every profile is screened by an engineer against what the role needs. We look for evidence of real work, not keyword matches.",
    models: [
      ["Full-time hiring", "Permanent hires matched to the role, the team and how you work. Replacement within the agreed period if it doesn't work out."],
      ["Contract staffing", "Skilled engineers for a project or a peak, for as long as you need them, without a long-term commitment."]
    ],
    tracks: [
      ["AI & Data", ["AI/ML engineering", "GenAI and agents", "OpenAI, Claude, Gemini", "LangChain", "Hugging Face", "Snowflake", "Databricks", "Airflow", "Kafka"]],
      ["Cloud & DevOps", ["AWS", "Azure", "Google Cloud", "OCI", "OpenShift", "Kubernetes", "Terraform", "CI/CD", "SRE"]],
      ["VLSI & Silicon", ["VLSI", "Embedded systems", "IoT", "ROCm", "HIP", "PyTorch", "GPU and AI infrastructure"]],
      ["Enterprise apps", ["Oracle ERP Cloud", "Oracle HCM and SCM", "OIC", "Dynamics 365", "Power Platform", "SAP / HANA"]],
      ["Engineering & QA", ["Java (Spring Boot)", "Python", "Go", "Node.js", "SDE", "SDET / QE", "Security (Okta, Vault)"]]
    ],
    domains: ["Banking and financial services", "Healthcare and life sciences", "Retail and CPG", "Manufacturing and supply chain", "Semiconductors", "Energy and utilities"],
    steps: ["We agree a skills checklist with you", "An engineer screens each profile", "A technical call with the candidate", "You get a shortlist with reasons"]
  },

  delivery: {
    title: "Projects delivered by a team that owns the outcome.",
    sub: "One Vertex Data Bridge lead owns scope, quality and timelines. When a project needs a niche skill, a vetted specialist partner joins, and you still deal with us.",
    signature: ["Lifecycle at scale", "Install, patch and upgrade enterprise software across thousands of environments. Our founder ran this for 15,000+ Oracle Fusion SaaS environments."],
    areas: [
      ["Cloud & platform", "Migration to AWS, Azure, GCP, OCI or IBM Cloud. OpenShift, EKS, AKS. Infrastructure as code."],
      ["App modernisation", "Monoliths to microservices, CI/CD and GitOps, observability from day one."],
      ["Data & AI", "Snowflake and Databricks platforms, pipelines, data quality, GenAI agents for support and IT."],
      ["Enterprise apps", "Oracle Cloud ERP, HCM, SCM and Dynamics 365: integrations, reports, extensions."],
      ["Automation", "AI in ServiceNow, SAP and Salesforce workflows, with governance built in."],
      ["Security", "24/7 monitoring with our security partner, plus identity, secrets and compliance scanning."]
    ]
  },

  products: {
    title: "We build and bring AI platforms to India with Venture Vertex.",
    sub: "Vertex Data Bridge is the India channel partner of Venture Vertex LLC, Dallas. Venture Vertex designs the platforms. Our engineers help build, deploy and support them for Indian enterprises and GCCs.",
    items: [
      ["VARC", "Runtime governance for AI agents", "Checks each AI-agent action before it runs and leaves a signed record a regulator can verify.", "#varc"],
      ["SafetySignal", "AI pharmacovigilance", "Finds drug-safety signals in case narratives and produces submission-ready output.", "#safetysignal"],
      ["InferPulse", "AI-factory economics", "Shows what each AI workload earns against what it costs, every five seconds.", "#inferpulse"]
    ]
  },

  careers: {
    title: "Find your next role. Your branch doesn't box you in.",
    sub: "We place engineers in AI, cloud, VLSI, enterprise apps and DevOps, in full-time and contract roles. Freshers and career-changers are welcome if you can show what you've built.",
    include: ["Your CV", "The role or skills you want", "Years of experience and notice period", "Your city, and whether you'll relocate"],
    campus: "Campus internships and early-career tracks in cloud, AI/ML and VLSI are coming soon.",
    warning: "We never ask candidates to pay a fee. Genuine emails from us come from @vertexdatabridge.com."
  },

  about: {
    title: "An engineering-led partner for talent, delivery and products.",
    sub: "We started Vertex Data Bridge because hiring and delivery go better when engineers are involved from the first conversation.",
    people: [
      ["Raghu Vijendran", "Founder · COO, Venture Vertex LLC", "27 years in enterprise software, 16 of them at Oracle running lifecycle operations for 15,000+ Fusion SaaS environments. Holds two US patents."],
      ["Vyasa Murthy", "Leadership, Venture Vertex", "28+ years in enterprise architecture, cloud modernisation and M&A technology. Led a migration of 1,200+ applications to public cloud."]
    ],
    partners: ["Venture Vertex LLC", "Oracle", "IBM", "NTT", "Happiest Minds", "Manav Energy", "Security services partner", "UK-based GCC"],
    clients: ["Happiest Minds", "SOAIT Solutions"],
    company: [["Registered", "MSME, Udyam registered"], ["Office", "ClayWorks, JP Nagar, Bengaluru"], ["Email", "staffing@vertexdatabridge.com"]]
  }
};

/* Tiny hash router shared by both prototypes: shows one page at a time so each fits about one screen. */
window.vdbRoute = function (render) {
  function go() {
    var id = (location.hash || "#home").slice(1).split("/")[0];
    if (!VDB.nav.some(function (n) { return n[0] === id; })) id = "home";
    render(id);
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", go);
  go();
};
window.mail = function (subject) {
  return "mailto:" + VDB.email + "?subject=" + encodeURIComponent(subject);
};
window.esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
