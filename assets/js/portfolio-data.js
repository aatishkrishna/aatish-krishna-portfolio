/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & CONTENT DATA (EDITABLE SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit any section below to update text, add certificate images, swap project
 * screenshots, update your email address / Formspree endpoint, or add new
 * internships without touching HTML or layout logic.
 */
window.PORTFOLIO_DATA = {
  profile: {
    initials: "AK",
    name: "Aatish Krishna V.",
    displayNameUpper: "Aatish Krishna . V",
    roleHeadline: "Cybersecurity Analyst | SOC Analyst L1 | Cyber Forensics Graduate",
    heroSubtitle: "Cybersecurity Analyst | SOC Analyst L1",
    tagline: "Turning Security Logs Into Actionable Intelligence.",
    availabilityStatus: "Open to SOC Analyst L1 & Entry-Level Cybersecurity Roles",
    location: "Kochi, Kerala, India",
    graduationYear: "2026",
    summary:
      "I am a Cyber Forensics graduate with a strong interest in Security Operations, Threat Detection, Security Monitoring, Log Analysis, and Incident Response. I am continuously improving my practical cybersecurity skills through hands-on labs, technical projects, and industry-oriented training.",
    careerObjective:
      "Seeking an entry-level SOC Analyst L1 or Cybersecurity Analyst opportunity where I can apply my technical knowledge, analytical thinking, troubleshooting abilities, and passion for cybersecurity.",
    avatarUrl: "./assets/images/profile.jpg",
    resumeUrl: "assets/documents/Aatish_Krishna_Resume.pdf",
    resumeFileName: "Aatish_Krishna_Resume.pdf",
    socials: {
      github: "https://github.com/aatishkrishna",
      linkedin: "https://www.linkedin.com/in/aatish-krishna-965b53323",
      // Replace with your public recruiter-facing contact email before publishing:
      emailPlaceholder: "contact.aatishkrishna@example.com",
      // Optional: paste your Formspree endpoint URL (e.g., "https://formspree.io/f/xxxxxxx")
      formspreeEndpoint: ""
    }
  },

  about: {
    paragraphs: [
      "As a Bachelor of Science in Cyber Forensics graduate (Mahatma Gandhi University, Kerala — 2026), my academic training gave me a disciplined foundation in digital investigation, evidence handling, and structured technical analysis.",
      "Through hands-on cybersecurity training at Offenso Hackers Academy in Kochi and practical engineering projects, I focused my preparation squarely on Security Operations Center (SOC) Analyst L1 responsibilities: continuous security monitoring, multi-source log normalization, SIEM analysis with Splunk, alert triage, and incident investigation.",
      "Rather than stopping at theory, I engineered an end-to-end SOC Log Analyzer capable of processing genuine public cybersecurity telemetry (Apache, OpenSSH, Linux Auth, Windows Event, and CSV/JSON datasets), correlating MITRE ATT&CK patterns, profiling suspicious IPs, and producing structured incident reports. I continue strengthening my defensive toolkit daily through structured lab exercises, packet analysis, and CompTIA Security+ study."
    ],
    pillars: [
      { label: "Alert Triage & Escalation", icon: "shield" },
      { label: "Multi-Format Log Analysis", icon: "terminal" },
      { label: "Splunk SIEM & SPL Queries", icon: "activity" },
      { label: "NIST 800-61 & MITRE ATT&CK", icon: "layers" }
    ],
    education: [
      {
        degree: "Bachelor of Science in Cyber Forensics",
        institution: "Mahatma Gandhi University, Kerala",
        period: "Graduated: 2026 (2023 – 2026)"
      },
      {
        degree: "Cybersecurity Training Program (SOC & VAPT Labs)",
        institution: "Offenso Hackers Academy, Kochi",
        period: "Practical Industry-Oriented Training"
      }
    ]
  },

  skills: [
    {
      category: "SOC & Security Operations",
      filterGroup: "soc",
      icon: "shield",
      items: [
        "Security Monitoring",
        "Log Analysis",
        "Incident Response Fundamentals",
        "Threat Detection",
        "Alert Investigation",
        "Alert Triage & Escalation",
        "Phishing Analysis"
      ]
    },
    {
      category: "SIEM & Monitoring",
      filterGroup: "soc",
      icon: "activity",
      items: [
        "Splunk",
        "SPL (Search Processing Language)",
        "Security Dashboards",
        "Log Correlation",
        "MITRE ATT&CK Mapping",
        "NIST 800-61 & Cyber Kill Chain"
      ]
    },
    {
      category: "Networking",
      filterGroup: "tools",
      icon: "globe",
      items: [
        "TCP/IP",
        "DNS",
        "HTTP/HTTPS",
        "Network Fundamentals",
        "OSI Model",
        "Network Traffic Analysis"
      ]
    },
    {
      category: "Operating Systems",
      filterGroup: "dev",
      icon: "cpu",
      items: [
        "Linux",
        "Kali Linux",
        "Windows"
      ]
    },
    {
      category: "Security & Forensics Tools",
      filterGroup: "tools",
      icon: "radar",
      items: [
        "Wireshark",
        "Nmap",
        "VirtualBox",
        "Burp Suite",
        "Metasploit",
        "Autopsy & FTK Imager"
      ]
    },
    {
      category: "Programming & Development",
      filterGroup: "dev",
      icon: "code",
      items: [
        "Python",
        "Flask",
        "Django",
        "HTML",
        "CSS",
        "JavaScript",
        "SQL / MySQL",
        "Bash",
        "Dart / Flutter"
      ]
    }
  ],

  projects: {
    flagship: {
      id: "soc-log-analyzer",
      badge: "Flagship SOC Engineering Project",
      category: "Security Operations / Mini-SIEM",
      title: "AI-Powered SOC Log Analyzer",
      overview:
        "A Python and Flask defensive log analysis & Mini-SIEM web platform engineered to ingest, parse, normalize, and analyze real-world security logs across Apache web servers, OpenSSH, Linux auth/syslog, Windows Event logs, CSV flows, and JSON/NDJSON telemetry.",
      problemStatement:
        "Raw infrastructure logs are fragmented, noisy, and difficult for junior analysts to triage consistently. Without normalized fields, sliding-window correlation, and false-positive safeguards, critical attacks such as brute-force bursts, SQL injection, command injection, and credential exposure are easily missed inside thousands of routine log lines.",
      socWorkflowExplanation:
        "Built specifically to mirror day-to-day SOC Analyst Level 1 triage: raw logs enter a validated ingestion pipeline, trigger deterministic MITRE ATT&CK rules with 'Suspicious Indicator' vs. 'Confirmed Attack Pattern' confidence context, aggregate per-IP behavioral patterns without labeling high traffic malicious from request count alone, escalate correlated alerts into structured Incidents, and generate ReportLab PDF case reports or optional Splunk CIM exports.",
      workflowSteps: [
        {
          step: "01. Ingest & Normalize",
          detail: "Multi-format routing, ReDoS-safe regex guards, ISO-8601 timestamps & SHA-256 deduplication."
        },
        {
          step: "02. Detect & Correlate",
          detail: "10 deterministic rules (SQLi, XSS, CMDI, SSRF, Traversal, Brute Force, Port/404 Scans, UAs, Responses)."
        },
        {
          step: "03. Triage & Profile IPs",
          detail: "Severity classification, triage status history, analyst notes & IP behavior profiling."
        },
        {
          step: "04. Investigate & Report",
          detail: "Incident case grouping, advisory plain-English / AI summarization, PDF reports & Splunk SPL export."
        }
      ],
      features: [
        "Multi-format log file ingestion with 5 integrated real-world public datasets (Elastic & LogHub)",
        "Deterministic log parsing, timestamp normalization, and SHA-256 cross-batch deduplication",
        "10 MITRE ATT&CK threat detection modules with tunable thresholds and false-positive guards",
        "Centralized alert management (New, Investigating, Escalated, Resolved, False Positive) & audit history",
        "Dataset-scoped SOC dashboard with Chart.js analytics and severity classification",
        "IP address behavioral analysis separating traffic volume from confirmed threat indicators",
        "Incident investigation workspace with ReportLab PDF generation and persistent report history",
        "Advisory plain-English & optional OpenAI API incident summarization with prompt-injection guards",
        "Optional Splunk CIM JSON/NDJSON export and SPL query library"
      ],
      technologies: [
        "Python",
        "Flask",
        "SQLite",
        "HTML",
        "CSS",
        "JavaScript",
        "Chart.js",
        "ReportLab",
        "Splunk CIM / SPL"
      ],
      githubUrl: "https://github.com/aatishkrishna/AI-Powered-SOC-Log-Analyzer",
      screenshots: [
        {
          label: "SOC Dashboard",
          src: "./assets/images/projects/soc-dashboard.png",
          caption: "Main SOC Operations Dashboard displaying KPI counters, severity distribution, and telemetry charts."
        },
        {
          label: "Alert Management",
          src: "./assets/images/projects/soc-alerts.png",
          caption: "Centralized security alerts console with severity badges, MITRE ATT&CK IDs, and triage filters."
        },
        {
          label: "Incident Case",
          src: "./assets/images/projects/soc-incident.png",
          caption: "Incident investigation workspace with correlated alerts, analyst notes, and plain-English summary."
        },
        {
          label: "IP Analysis",
          src: "./assets/images/projects/soc-ip-analysis.png",
          caption: "IP behavioral and frequency breakdown distinguishing traffic volume from confirmed rule alerts."
        },
        {
          label: "PDF & Splunk",
          src: "./assets/images/projects/soc-reports-splunk.png",
          caption: "ReportLab incident PDF history and optional Splunk CIM NDJSON/JSON export controls."
        }
      ]
    },
    secondary: [
      {
        id: "email-header-analyzer",
        badge: "Email Security & Phishing Triage",
        title: "Email Header Analyzer",
        overview:
          "A defensive cybersecurity tool focused on examining raw email headers to trace mail delivery relays and identify suspicious phishing or spoofing characteristics.",
        problemStatement:
          "Phishing emails frequently spoof trusted brand display names while routing through unrelated infrastructure. Visually inspecting a message body alone misses subtle authentication mismatches inside raw mail headers.",
        features: [
          "Raw email header parsing and chronological Received hop trace examination",
          "SPF (Sender Policy Framework) authentication result analysis",
          "DKIM (DomainKeys Identified Mail) signature verification inspection",
          "DMARC alignment and domain policy evaluation",
          "Sender metadata comparison (From, Return-Path, Reply-To, Message-ID)"
        ],
        technologies: [
          "Python",
          "Email Security Fundamentals",
          "SPF / DKIM / DMARC",
          "RFC 5322 Header Parsing"
        ],
        screenshot: {
          src: "./assets/images/projects/email-header-analyzer-preview.svg",
          alt: "Email Header Analyzer RFC 5322 and SPF/DKIM/DMARC workflow preview diagram",
          caption: "Architecture Preview — Email Header Analysis & SPF/DKIM/DMARC Verification Workflow"
        },
        // Update slug when published to GitHub:
        githubUrl: "https://github.com/aatishkrishna/email-header-analyzer",
        githubLabel: "View on GitHub"
      },
      {
        id: "faceted-cybersecurity-image",
        badge: "Academic Capstone • ML / Deep Learning",
        title: "Faceted Cybersecurity and Image",
        overview:
          "An academic cybersecurity web and mobile application focused on detecting phishing websites and suspicious online activity by combining Convolutional Neural Networks (CNN) for website screenshot analysis with a Random Forest classifier for URL and image features.",
        problemStatement:
          "Modern phishing campaigns evade static URL blocklists through short-lived domains and visually cloned login pages. Evaluating both structural URL features and visual page screenshots reduces false positives and improves suspicious content detection.",
        features: [
          "Dual-model detection combining CNN screenshot analysis and Random Forest URL/image feature classification",
          "Admin and User modules to submit suspicious URLs/images and review detection verdicts",
          "Real-time detection tracking and persistent record management in MySQL",
          "Cross-platform interface spanning web (Django + Bootstrap) and mobile (Flutter / Dart)"
        ],
        technologies: [
          "Python",
          "Django",
          "MySQL",
          "HTML",
          "CSS",
          "Bootstrap",
          "JavaScript",
          "Flutter",
          "CNN",
          "Random Forest"
        ],
        screenshot: {
          src: "./assets/images/projects/faceted-cybersecurity-preview.svg",
          alt: "Faceted Cybersecurity and Image CNN and Random Forest phishing detection pipeline preview",
          caption: "System Architecture Preview — Hybrid CNN & Random Forest Phishing Detection"
        },
        githubUrl: "https://github.com/aatishkrishna",
        githubLabel: "GitHub Profile"
      }
    ]
  },

  certifications: [
    {
      title: "Cybersecurity Training (SOC & VAPT)",
      issuer: "Offenso Hackers Academy, Kochi",
      status: "Completed",
      statusType: "verified",
      description:
        "Hands-on student trainee program covering simulated SOC alert monitoring, SIEM log analysis, Wireshark packet inspection, incident response reporting, and vulnerability assessment labs.",
      // Add image path here later, e.g., "./assets/images/certificates/offenso.png"
      certificateImage: ""
    },
    {
      title: "CompTIA Security+",
      issuer: "CompTIA",
      status: "Pursuing / In Progress",
      statusType: "progress",
      description:
        "Currently preparing for CompTIA Security+ certification to reinforce enterprise security operations, threat analysis, architecture, and incident response governance.",
      certificateImage: ""
    },
    {
      title: "Certified Ethical Hacker (Course Completion)",
      issuer: "Cisco Networking Academy",
      status: "Verified Credential",
      statusType: "verified",
      description:
        "Completed structured training in ethical reconnaissance, network enumeration, vulnerability discovery, and defensive security remediation principles.",
      certificateImage: ""
    },
    {
      title: "Cyber Threat Management",
      issuer: "Cisco Networking Academy",
      status: "Verified Credential",
      statusType: "verified",
      description:
        "Focused on threat modeling, vulnerability lifecycle management, incident response governance, and defensive risk mitigation strategies.",
      certificateImage: ""
    },
    {
      title: "Blue Team Fundamentals & Certified Cybersecurity Analyst",
      issuer: "CyberWarFare Labs (CWL Labs)",
      status: "Verified Credential",
      statusType: "verified",
      description:
        "Blue-team defensive foundations centered on security alert analysis, detection concepts, log interpretation, and analyst triage workflows.",
      certificateImage: ""
    },
    {
      title: "Virtual Internships & Additional Certificates",
      issuer: "Editable Certificate Slot",
      status: "Ready to Attach",
      statusType: "editable",
      description:
        "Placeholder slot prepared in portfolio-data.js for attaching virtual cybersecurity internship completions or newly earned defensive security certificates with image modal preview.",
      certificateImage: ""
    }
  ],

  experience: [
    {
      role: "Cybersecurity Student Trainee (SOC & VAPT Labs)",
      organization: "Offenso Hackers Academy, Kochi",
      duration: "Hands-On Practical Training",
      responsibilities: [
        "Monitored simulated network traffic and security alerts within structured SOC lab environments",
        "Performed alert triage, severity evaluation, and incident escalation following defined workflows",
        "Conducted vulnerability assessments and controlled lab testing with remediation documentation"
      ],
      skillsGained: [
        "Splunk SIEM",
        "Alert Triage",
        "Wireshark",
        "Incident Documentation",
        "Nmap / Burp Suite / Metasploit"
      ],
      practicalTasks: [
        "Analyzed packet captures in Wireshark to pinpoint anomalous traffic and protocol behavior",
        "Documented simulated security incidents and vulnerability findings in clear structured reports",
        "Mapped observed attack patterns against MITRE ATT&CK and OWASP Top 10 categories"
      ]
    },
    {
      role: "Software Development Intern",
      organization: "Regional Technologies",
      duration: "Oct 2025 – Nov 2025",
      responsibilities: [
        "Worked on Python and Django web application workflows in an industry internship setting",
        "Applied secure web development practices across request handling, routing, and database operations"
      ],
      skillsGained: [
        "Python",
        "Django",
        "MySQL / SQL",
        "Secure Web Application Practices"
      ],
      practicalTasks: [
        "Built and tested backend Django application modules with clean input handling and structured database queries",
        "Strengthened understanding of web application architecture that informs defensive log and vulnerability analysis"
      ]
    },
    {
      role: "Cybersecurity Internship (Editable Entry Slot)",
      organization: "[Organization Name — Editable in portfolio-data.js]",
      duration: "[Start Month YYYY – End Month YYYY]",
      responsibilities: [
        "Editable placeholder: list SOC monitoring, alert review, or security engineering responsibilities",
        "Document escalation procedures or SIEM query tasks completed during internship"
      ],
      skillsGained: [
        "Editable Skill 1",
        "Editable Skill 2",
        "Editable Skill 3"
      ],
      practicalTasks: [
        "Editable practical task: summarize verified hands-on deliverables without fabricating experience"
      ]
    }
  ],

  labs: [
    {
      platform: "TryHackMe",
      title: "SOC Level 1 & Defensive Security Labs",
      description:
        "Regular hands-on defensive practice focused on log investigation, alert triage scenarios, Linux CLI workflows, and network traffic fundamentals.",
      focusAreas: [
        "Log inspection & alert triage exercises",
        "TCP/IP, HTTP, DNS protocol investigations",
        "Introductory incident investigation workflows"
      ]
    },
    {
      platform: "SIEM Lab Environment",
      title: "Splunk Practical Exercises",
      description:
        "Practicing Search Processing Language (SPL) queries, normalized event searches, alert thresholds, and dashboard panel building.",
      focusAreas: [
        "Writing SPL detection & aggregation searches",
        "Building CIM-aligned JSON/NDJSON ingestion pipelines",
        "Investigating authentication bursts & web probes"
      ]
    },
    {
      platform: "Multi-Source Telemetry",
      title: "Security Log Investigations",
      description:
        "Investigating public Apache, OpenSSH, Linux syslog, and Windows Event logs to distinguish benign traffic spikes from genuine exploitation indicators.",
      focusAreas: [
        "HTTP SQLi, XSS, CMDI & SSRF pattern analysis",
        "SSH & Linux auth brute-force window correlation",
        "False-positive identification and rule tuning"
      ]
    },
    {
      platform: "Traffic Inspection",
      title: "Wireshark Packet Analysis",
      description:
        "Capturing and filtering network traffic in lab environments to inspect TCP handshakes, DNS lookups, HTTP requests, and suspicious payloads.",
      focusAreas: [
        "Display filters & stream reconstruction",
        "Identifying anomalous port scans & HTTP probes",
        "Correlating packet evidence with host logs"
      ]
    },
    {
      platform: "OS & CLI Operations",
      title: "Linux Security Labs",
      description:
        "Operating comfortably in Linux and Kali Linux environments inside VirtualBox for log inspection, file permissions review, and service checks.",
      focusAreas: [
        "Inspecting /var/log auth & daemon logs via CLI",
        "Bash scripting and grep/awk text triage",
        "Isolated VirtualBox lab network administration"
      ]
    },
    {
      platform: "OWASP Top 10",
      title: "Web Security Fundamentals",
      description:
        "Understanding common web attack classes so incoming WAF/server logs can be triaged rapidly with accurate remediation advice.",
      focusAreas: [
        "SQL Injection, XSS, Path Traversal & SSRF",
        "Insecure HTTP methods & automated scanner signatures",
        "Burp Suite request inspection fundamentals"
      ]
    }
  ]
};
