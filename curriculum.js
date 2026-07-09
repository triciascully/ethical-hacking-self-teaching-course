/* ================================================================
   THE ETHICAL HACKER'S FIELD MANUAL
   Curriculum data — modeled on the topic outline of the Udacity
   Ethical Hacker Nanodegree (ND350). All explanatory content is
   original and written for self-study.

   Block types used by the renderer (app.js):
     {t:'p',  x:'paragraph text (supports **bold** and `code`)'}
     {t:'h',  x:'subheading'}
     {t:'ul', x:['item', ...]}
     {t:'ol', x:['step', ...]}
     {t:'term', title:'shell', x:['$ command', '# comment', ...]}
     {t:'note', k:'ethics|warn|tip|info', title:'...', x:'body'}
     {t:'tools', x:[{name, purpose, cmd}]}
     {t:'kv', x:[[label, value], ...]}
   ================================================================ */

const CURRICULUM = [

/* =====================  COURSE 0  ============================= */
{
  code: "0",
  title: "Welcome & Ground Rules",
  time: "1 hr",
  blurb: "Orientation, how to use this manual, and the legal and ethical foundation that every later module depends on.",
  lessons: [

  {
    code: "0.1",
    title: "How to Use This Manual",
    time: "15 min",
    kind: "orientation",
    summary: "What this program covers, how the modules fit together, and how to get the most out of self-study.",
    objectives: [
      "Understand the four-course arc and how modules build on each other.",
      "Know how to track progress and use knowledge checks.",
      "Set up a study rhythm and a legal practice lab."
    ],
    blocks: [
      {t:'p', x:"This manual rebuilds the topic arc of a full ethical-hacking program as a self-paced field guide. It has four courses: a **foundation** (this one), **Introduction to Ethical Hacking** (the auditor's toolkit — vulnerability management, system and application auditing, social engineering, and OSINT), **Penetration Testing & Red Teaming** (the full engagement lifecycle from reconnaissance to reporting), and a **capstone** review."},
      {t:'p', x:"Each lesson follows the same shape: learning objectives, concept sections, the tools that matter, a **hands-on lab you run in a legal practice environment**, a knowledge check, and references. Work top to bottom. The methodology compounds — reconnaissance feeds scanning, scanning feeds exploitation, and everything feeds the report."},
      {t:'h', x:"How to study this well"},
      {t:'ul', x:[
        "**Read, then do.** Concept sections are short on purpose. The learning happens in the lab, against a machine you are authorized to attack.",
        "**Keep notes as you go.** Professional testers document constantly. Start a lab notebook now — every command, every finding, every screenshot. Your report is only as good as your notes.",
        "**Don't skip the ethics module.** It is not filler. It is the line between a career and a criminal record.",
        "**Use the knowledge checks honestly.** They exist to surface gaps, not to be passed."
      ]},
      {t:'note', k:'tip', title:'A note for career-switchers', x:"If you're coming from a data or analytics background, you already have the two habits that make good testers: methodical process and a bias toward evidence. Offensive security is largely the disciplined, documented application of curiosity. Lean on what you know about hypotheses, reproducibility, and clean reporting."}
    ],
    lab: {
      env: "Your own machine + a note-taking system",
      goal: "Set up the workspace you'll use for the rest of the program.",
      steps: [
        "Create a dedicated folder for this program and a running lab notebook (Markdown, Obsidian, CherryTree, or plain text — whatever you'll actually keep).",
        "Register a free account on TryHackMe and Hack The Box. These are the legal, intentionally-vulnerable environments you'll practice against.",
        "Bookmark the PortSwigger Web Security Academy (free) — you'll use it heavily in the application-auditing modules.",
        "Decide on your attack platform: install Kali Linux or Parrot OS in a virtual machine (VirtualBox or VMware). Never run scans from a machine you can't afford to rebuild."
      ],
      note: "You do not need to finish setup before reading on — but you cannot do the hands-on labs without a legal target environment. Set this up early."
    },
    quiz: [
      {q:"Why does professional pentesting emphasize continuous note-taking?", options:["It's required by law in all jurisdictions","The final report and reproducibility depend entirely on the quality of your notes","Notes replace the need for automated tools","It slows you down enough to avoid mistakes"], answer:1, explain:"Everything you deliver — the report, remediation guidance, and proof of findings — is reconstructed from notes taken during the engagement. Undocumented findings effectively didn't happen."},
      {q:"What is the correct environment for practicing the techniques in this program?", options:["Any system you can reach on the internet","Intentionally-vulnerable, legal labs you are authorized to use","Your employer's production systems, quietly","A friend's website, with their verbal OK"], answer:1, explain:"Practice only against systems explicitly built and licensed for it (THM, HTB, PortSwigger, your own VMs). Everything else requires written authorization."}
    ],
    refs: [
      {label:"TryHackMe — guided, beginner-friendly labs", note:"tryhackme.com"},
      {label:"Hack The Box — labs and a full academy", note:"hackthebox.com"},
      {label:"PortSwigger Web Security Academy — free, world-class web labs", note:"portswigger.net/web-security"}
    ]
  },

  {
    code: "0.2",
    title: "Law, Ethics & Rules of Engagement",
    time: "30 min",
    kind: "orientation",
    summary: "The single most important module in the program: what makes hacking 'ethical', and the authorization framework that governs every legitimate engagement.",
    objectives: [
      "Explain what legally separates authorized testing from a computer crime.",
      "Describe the core elements of a Rules of Engagement (RoE) document and a scope.",
      "Apply an ethical decision framework when a test drifts toward a grey area.",
      "Understand responsible disclosure."
    ],
    blocks: [
      {t:'note', k:'ethics', title:'The one rule everything else depends on', x:"Authorization is the whole game. The **exact same** port scan, password attack, or exploit is a professional service when you have written permission and scope, and a **felony** when you don't. The techniques in this manual are legal to *learn* and legal to *practice in labs*; they are only legal to *use against a real system* when that system's owner has authorized it in writing, in advance, and you stay inside the agreed scope."},
      {t:'h', x:"What 'ethical' actually means here"},
      {t:'p', x:"An ethical hacker uses offensive techniques **to help a defender**. The intent, the authorization, and the outcome all point at strengthening the target's security. Three conditions must all hold:"},
      {t:'ul', x:[
        "**Authorization** — the owner of the system has given you explicit, written permission to test it.",
        "**Scope** — you act only within the boundaries you were given: specific hosts, networks, applications, times, and techniques.",
        "**Intent & handling** — you aim to find and report weaknesses, you minimize harm, and you protect any sensitive data you encounter."
      ]},
      {t:'h', x:"The laws you are working under"},
      {t:'p', x:"You don't need to be a lawyer, but you must know that unauthorized access is criminalized almost everywhere. In the United States the primary statute is the **Computer Fraud and Abuse Act (CFAA)**. The UK has the **Computer Misuse Act**; the EU has the **Directive on attacks against information systems**; most countries have an equivalent. Data-protection law (GDPR, HIPAA, state privacy laws) governs anything you touch that contains personal data. Ignorance of scope is not a defense."},
      {t:'note', k:'warn', title:'Grey areas that end careers', x:"Port-scanning a company 'just to see', testing a login form you didn't get permission for, pulling data from a bug bounty target outside its stated scope, or 'proving a point' on a system you're annoyed with — these are not clever, they are the exact acts these laws prohibit. When in doubt, stop and get it in writing."},
      {t:'h', x:"Rules of Engagement (RoE) and scope"},
      {t:'p', x:"Every real engagement starts with paperwork, not tools. The **Rules of Engagement** is the contract that makes the work legal and bounded. Before you touch anything, you should have a signed document that pins down:"},
      {t:'kv', x:[
        ["Scope", "Exactly which IPs, domains, applications, and accounts are in-bounds — and which are explicitly out."],
        ["Timing", "The window when testing is allowed (often off-hours) and any blackout dates."],
        ["Techniques", "What's permitted: is social engineering allowed? Denial-of-service? Physical entry? Usually several are excluded."],
        ["Data handling", "How you store, transmit, and destroy anything sensitive you find."],
        ["Escalation", "Who to call immediately if you find a critical flaw, evidence of a prior breach, or you accidentally break something."],
        ["Authorization", "Signatures from someone with the actual authority to grant it — a 'get out of jail' letter you carry for the engagement."]
      ]},
      {t:'h', x:"An ethical decision framework"},
      {t:'p', x:"When something isn't covered by the RoE, don't improvise your way forward. Ask, in order:"},
      {t:'ol', x:[
        "**Is it in scope?** If not, stop.",
        "**Is it authorized?** If the RoE doesn't clearly permit it, treat it as not permitted until you ask.",
        "**Could it cause harm** (downtime, data loss, exposure)? If yes, get explicit sign-off before proceeding.",
        "**Would I be comfortable** describing exactly what I did, in the report, to the client's face? If not, don't do it."
      ]},
      {t:'h', x:"Responsible disclosure"},
      {t:'p', x:"When you find a vulnerability — in an engagement or in the wild via a bug bounty — you disclose it **privately to the owner first**, give them reasonable time to fix it, and don't publish exploit details that would help attackers before a fix exists. Coordinated disclosure protects users. Dumping a working exploit for an unpatched, widely-used system is the opposite of ethical."},
      {t:'note', k:'ethics', title:'Carry this into every later module', x:"From here on, every technique is presented for authorized use. When a lesson says 'scan the target' or 'exploit the service', it always means a target you own or are authorized and scoped to test. That qualifier is permanent and non-negotiable."}
    ],
    lab: {
      env: "Reading + a template you'll reuse",
      goal: "Internalize the authorization framework and build a reusable RoE checklist.",
      steps: [
        "Read a real, public penetration-testing authorization/RoE template (the SANS and PTES sites publish examples) and note the sections.",
        "Draft your own one-page RoE checklist covering scope, timing, permitted techniques, data handling, emergency contacts, and sign-off.",
        "Read a published responsible-disclosure / coordinated vulnerability disclosure policy (many large companies publish theirs) and summarize the timeline they commit to.",
        "Write, in your own words, the difference between a bug bounty 'in scope' and 'out of scope' target and why the distinction is legally load-bearing."
      ],
      note: "Keep the RoE checklist in your lab notebook. You'll reference it in the capstone projects."
    },
    quiz: [
      {q:"What single factor most fundamentally separates ethical hacking from a computer crime?", options:["Using open-source tools instead of commercial ones","Prior written authorization within a defined scope","Working during business hours","Holding a security certification"], answer:1, explain:"The techniques are identical. Authorization within scope is what makes the activity lawful and professional."},
      {q:"You're testing a client's web app (in scope) and notice their unrelated mail server responding on the same network. It looks vulnerable and is NOT in your scope. What do you do?", options:["Test it quickly since you're already on the network","Exploit it to demonstrate thoroughness","Leave it alone and note it for the client to authorize separately","Report it publicly to warn others"], answer:2, explain:"Out of scope means hands-off. You can flag that it's worth a separate, authorized assessment, but you do not touch it. Acting outside scope is unauthorized access."},
      {q:"Which is the best description of responsible (coordinated) disclosure?", options:["Publish the exploit immediately so everyone can protect themselves","Sell the vulnerability to the highest bidder","Report privately to the owner, allow time to fix, then disclose in coordination","Never tell anyone"], answer:2, explain:"Coordinated disclosure reports privately first, gives reasonable remediation time, and avoids arming attackers against unpatched systems."},
      {q:"The RoE for an engagement is silent on whether social engineering is allowed. How should you treat it?", options:["Allowed, since it isn't forbidden","Not permitted until explicitly authorized","Allowed only by phone, not email","Your call as the professional"], answer:1, explain:"If the RoE doesn't clearly permit a technique, treat it as out of bounds and get explicit sign-off. Silence is not consent."}
    ],
    refs: [
      {label:"PTES — Penetration Testing Execution Standard (pre-engagement)", note:"pentest-standard.org"},
      {label:"NIST SP 800-115 — Technical Guide to Information Security Testing", note:"csrc.nist.gov"},
      {label:"Computer Fraud and Abuse Act (CFAA) overview", note:"US primary anti-hacking statute"},
      {label:"OWASP — Vulnerability Disclosure Cheat Sheet", note:"owasp.org"}
    ]
  }

  ]
},

/* =====================  COURSE 1  ============================= */
{
  code: "1",
  title: "Introduction to Ethical Hacking",
  time: "21 hrs",
  blurb: "Step into the auditor's mindset. Find and score vulnerabilities, audit systems and applications, understand social engineering, and gather open-source intelligence.",
  lessons: [

  {
    code: "1.1",
    title: "Welcome to Ethical Hacking",
    time: "2 hrs",
    kind: "lesson",
    summary: "The mindset, the vocabulary, the actors, and the methodologies that structure everything that follows.",
    objectives: [
      "Define ethical hacking and distinguish the main types of security actors.",
      "Explain the CIA triad and how attacks map to it.",
      "Compare the major testing methodologies (PTES, OSSTMM, OWASP, MITRE ATT&CK).",
      "Distinguish black-, grey-, and white-box engagements."
    ],
    blocks: [
      {t:'p', x:"Ethical hacking is the practice of thinking like an attacker in order to help a defender. You systematically look for the ways a system could be misused or broken, then hand that knowledge to the people responsible for protecting it. The value isn't in the break — it's in the **map of weaknesses and the guidance to fix them** that you produce."},
      {t:'h', x:"The vocabulary of actors"},
      {t:'ul', x:[
        "**White hat** — authorized professional who tests to improve security. That's the role this program trains.",
        "**Black hat** — attacker acting without authorization, for personal gain or harm. Their techniques overlap with yours; their authorization and intent do not.",
        "**Grey hat** — operates in between, often testing without permission but without malicious intent. Legally this is still unauthorized access; 'good intentions' is not a defense.",
        "**Red team** — simulates a realistic adversary against an organization, often stealthily, to test detection and response.",
        "**Blue team** — the defenders: detection, response, hardening.",
        "**Purple team** — red and blue working together to improve defenses in a feedback loop."
      ]},
      {t:'h', x:"The CIA triad"},
      {t:'p', x:"Security is usually framed around three properties. Almost every attack is an attack on one of them:"},
      {t:'kv', x:[
        ["Confidentiality", "Information is only accessible to those authorized. Broken by data theft, eavesdropping, weak access control."],
        ["Integrity", "Information and systems aren't altered without authorization. Broken by tampering, injection, unauthorized modification."],
        ["Availability", "Systems and data are usable when needed. Broken by denial-of-service, ransomware, destruction."]
      ]},
      {t:'p', x:"When you find a vulnerability, describing its impact in terms of the triad is what makes a finding legible to a business: 'this allows an unauthenticated attacker to read other users' records' is a confidentiality impact, and that framing drives how urgently it gets fixed."},
      {t:'h', x:"Methodologies: the maps you'll follow"},
      {t:'p', x:"Professionals don't freestyle. They follow published methodologies so that engagements are repeatable, complete, and defensible. The ones worth knowing:"},
      {t:'ul', x:[
        "**PTES** (Penetration Testing Execution Standard) — seven phases from pre-engagement to reporting. A good spine for a full engagement.",
        "**OSSTMM** (Open Source Security Testing Methodology Manual) — a rigorous, metric-driven approach to operational security testing.",
        "**OWASP WSTG** (Web Security Testing Guide) — the definitive checklist for testing web applications. You'll live in this during application auditing.",
        "**MITRE ATT&CK** — a knowledge base of real adversary tactics and techniques. Invaluable for red teaming and for mapping what you did to how real attackers behave.",
        "**NIST SP 800-115** — the US government's technical guide to security testing; useful for framing and vocabulary."
      ]},
      {t:'h', x:"Engagement types: how much you're told"},
      {t:'kv', x:[
        ["Black box", "You get nothing but a target name. Simulates an external attacker; realistic but slow."],
        ["Grey box", "You get partial information (some credentials, an architecture diagram). A pragmatic middle ground — most real engagements."],
        ["White box", "You get full information: source code, credentials, network maps. Maximizes coverage; best for finding the most bugs per hour."]
      ]},
      {t:'note', k:'info', title:'The universal lifecycle', x:"Whatever the methodology, the shape is the same: understand the target (recon) → find weaknesses (scanning/analysis) → confirm them (exploitation, in scope) → understand impact (post-exploitation) → clean up and write it all down (reporting). Everything in Courses 1 and 2 is a zoom-in on one of these phases."}
    ],
    lab: {
      env: "TryHackMe — introductory rooms",
      goal: "Get oriented in a legal lab and map a simple target to the lifecycle.",
      steps: [
        "Complete an introductory TryHackMe room (e.g. an 'intro to offensive security' or 'pentesting fundamentals' room).",
        "For that room, write down which lifecycle phase each task belonged to (recon / scan / exploit / post / report).",
        "Identify which CIA property each vulnerability you encountered actually threatened.",
        "Skim the table of contents of the OWASP WSTG and the top-level tactics in MITRE ATT&CK so you recognize the structure."
      ],
      note: "Goal here is orientation, not speed. You're building the mental frame you'll hang every later technique on."
    },
    quiz: [
      {q:"An attacker modifies transaction amounts in a banking database. Which CIA property is primarily violated?", options:["Confidentiality","Integrity","Availability","Authentication"], answer:1, explain:"Unauthorized alteration of data is an integrity violation."},
      {q:"Which methodology is the go-to checklist specifically for testing web applications?", options:["MITRE ATT&CK","OWASP WSTG","OSSTMM","PTES"], answer:1, explain:"The OWASP Web Security Testing Guide is the definitive web-app testing reference."},
      {q:"In a grey-box engagement, the tester typically has:", options:["No information at all","Partial information such as some credentials or an architecture diagram","Full source code and admin access","Only physical access to the building"], answer:1, explain:"Grey box provides partial knowledge — a realistic and efficient middle ground."},
      {q:"What primarily separates a white-hat's activity from a black-hat's when the techniques are identical?", options:["The tools used","Authorization and intent","The time of day","The operating system"], answer:1, explain:"Same techniques; authorization and intent (and the resulting help to the defender) define the white hat."}
    ],
    refs: [
      {label:"PTES — Penetration Testing Execution Standard", note:"pentest-standard.org"},
      {label:"MITRE ATT&CK — adversary tactics & techniques", note:"attack.mitre.org"},
      {label:"OWASP Web Security Testing Guide", note:"owasp.org/www-project-web-security-testing-guide"},
      {label:"OSSTMM", note:"isecom.org"}
    ]
  },

  {
    code: "1.2",
    title: "Vulnerability Management",
    time: "4 hrs",
    kind: "lesson",
    summary: "Run a vulnerability scan, understand and score what it finds with CVSS, prioritize, and drive the remediation lifecycle.",
    objectives: [
      "Explain the vulnerability management lifecycle.",
      "Run and interpret an automated vulnerability scan.",
      "Score a vulnerability with CVSS and prioritize using context.",
      "Distinguish a scan finding from a confirmed, exploitable vulnerability."
    ],
    blocks: [
      {t:'p', x:"Vulnerability management is the ongoing, organizational process of finding, ranking, fixing, and verifying weaknesses. A penetration test is a point-in-time deep dive; vulnerability management is the continuous hygiene around it. As a tester you'll both run scans and help clients build the process to act on them."},
      {t:'h', x:"The lifecycle"},
      {t:'ol', x:[
        "**Discover** — inventory assets and scan them. You can't protect what you don't know exists.",
        "**Assess / score** — rate each finding's severity and, crucially, its risk *in context*.",
        "**Prioritize** — sequence remediation by real risk, not raw score.",
        "**Remediate** — patch, reconfigure, or mitigate.",
        "**Verify** — re-scan and re-test to confirm the fix actually worked.",
        "**Report & repeat** — feed results back and run continuously."
      ]},
      {t:'h', x:"Scanning: what the tools actually do"},
      {t:'p', x:"A vulnerability scanner probes a target and compares what it sees — open ports, service banners, software versions, configuration responses — against a database of known issues. It's fast and broad but shallow: it reports *potential* vulnerabilities based on signatures. The scanner tells you where to look; it doesn't prove exploitability."},
      {t:'note', k:'warn', title:'False positives and scan safety', x:"Scanners produce false positives (flagging issues that aren't real) and occasionally false negatives (missing real ones). They can also destabilize fragile systems. In a real engagement, scanning is a scoped, authorized activity with agreed timing — never point a scanner at something you don't own or aren't cleared to touch."},
      {t:'tools', x:[
        {name:"Nessus", purpose:"Widely-used commercial vulnerability scanner; broad plugin library and clear reporting.", cmd:"# Configure a scan policy, define the authorized target range, run, then triage results by severity"},
        {name:"OpenVAS / Greenbone", purpose:"Open-source vulnerability scanner; a common free alternative to Nessus.", cmd:"# Set up a target, launch a full-and-fast scan, export the report"},
        {name:"nmap + NSE", purpose:"Port scanner whose scripting engine includes vulnerability-detection scripts.", cmd:"nmap -sV --script vuln <target>   # against an authorized/lab target only"},
        {name:"Nikto", purpose:"Web-server scanner for known dangerous files and misconfigurations.", cmd:"nikto -h http://<lab-target>"}
      ]},
      {t:'h', x:"CVSS: scoring severity"},
      {t:'p', x:"The **Common Vulnerability Scoring System (CVSS)** gives a 0–10 severity score from a set of metrics. The **Base** metrics describe the vulnerability's intrinsic properties: how it's accessed (**Attack Vector**), how hard it is to exploit (**Attack Complexity**), whether **Privileges** or **User Interaction** are required, **Scope** change, and the impact to **Confidentiality, Integrity, and Availability**. **Temporal** and **Environmental** metrics then adjust for exploit maturity and for *your specific environment*."},
      {t:'kv', x:[
        ["0.1 – 3.9", "Low"],
        ["4.0 – 6.9", "Medium"],
        ["7.0 – 8.9", "High"],
        ["9.0 – 10.0", "Critical"]
      ]},
      {t:'note', k:'tip', title:'Score is not priority', x:"A 'critical' CVSS on an isolated test box with no data matters less than a 'high' on an internet-facing server holding customer records. Real prioritization multiplies severity by **exposure** and **asset value**. Increasingly, teams also weight by whether a vulnerability is *actually being exploited in the wild* (e.g. CISA's Known Exploited Vulnerabilities catalog, or exploit-prediction signals) rather than by CVSS alone."},
      {t:'p', x:"This is exactly the kind of prioritization problem where a data background pays off: severity, exposure, exploit-likelihood, and asset criticality are features, and 'what to fix first' is a ranking problem — not a raw-score sort."},
      {t:'h', x:"From scan finding to confirmed vulnerability"},
      {t:'p', x:"The mark of a professional is validating findings. A scanner says 'this service may be vulnerable to X.' You then verify — carefully, in scope — whether it truly is, and document the evidence. Unvalidated scanner output dumped into a report destroys your credibility and buries the client in noise."}
    ],
    lab: {
      env: "OpenVAS/Nessus in a VM against an intentionally-vulnerable target (e.g. Metasploitable 2/3 or a THM scanning room)",
      goal: "Run a real scan and turn raw output into a prioritized, validated shortlist.",
      steps: [
        "Stand up an intentionally-vulnerable VM (Metasploitable) on an isolated host-only network, or use a TryHackMe vulnerability-scanning room.",
        "Run a full vulnerability scan against it with OpenVAS or Nessus Essentials.",
        "Take the top 10 findings and record each one's CVSS base score and vector.",
        "Re-rank them by *contextual risk* (imagine this box is internet-facing and holds customer data) and justify your ordering in your notebook.",
        "Pick one 'high' finding and manually confirm whether it's a true positive before you'd ever put it in a report."
      ],
      note: "Isolated network only. A vulnerable-by-design VM must never be reachable from the internet."
    },
    quiz: [
      {q:"A CVSS base score reflects:", options:["The exact dollar cost of a breach","The intrinsic severity of a vulnerability, independent of your environment","Whether your specific systems are affected","How many scanners detected it"], answer:1, explain:"Base metrics describe intrinsic severity. Environmental/temporal metrics and business context adjust it to real risk."},
      {q:"Why validate scanner findings before reporting them?", options:["Scanners are always wrong","To eliminate false positives and give the client actionable, credible findings","It's legally required","Validation increases the CVSS score"], answer:1, explain:"Scanners produce false positives; validating findings protects your credibility and prevents wasting the client's remediation effort."},
      {q:"A CVSS 9.8 finding sits on an isolated internal test box with no sensitive data. A CVSS 7.5 finding is on an internet-facing app holding customer PII. Which likely deserves remediation first?", options:["The 9.8 always — higher score wins","The 7.5, because exposure and asset value make its real risk higher","Neither; wait for the next scan cycle","Both are identical in priority"], answer:1, explain:"Prioritization weighs severity by exposure and asset value. Raw CVSS alone is not a priority order."},
      {q:"What does an automated vulnerability scan primarily give you?", options:["Proof that each issue is exploitable","A broad, fast list of *potential* issues to investigate","A finished penetration test report","Legal authorization to exploit"], answer:1, explain:"Scans are broad but shallow — potential issues to triage and validate, not proof of exploitability."}
    ],
    refs: [
      {label:"FIRST — CVSS specification & calculator", note:"first.org/cvss"},
      {label:"NVD — National Vulnerability Database", note:"nvd.nist.gov"},
      {label:"CISA Known Exploited Vulnerabilities (KEV) catalog", note:"cisa.gov/kev"},
      {label:"Greenbone/OpenVAS documentation", note:"greenbone.net"}
    ]
  },

  {
    code: "1.3",
    title: "System Auditing",
    time: "4 hrs",
    kind: "lesson",
    summary: "Take a target from scope to report: gather host information, research vulnerabilities, confirm exploitability in a lab, and document findings.",
    objectives: [
      "Use a defined scope to drive an efficient host audit.",
      "Enumerate a system: services, versions, users, shares, and configuration.",
      "Research a discovered service against public vulnerability sources.",
      "Confirm an exploit against an authorized lab target and document it."
    ],
    blocks: [
      {t:'p', x:"System auditing is the host-level version of the full lifecycle. You take one or more machines that are **in scope**, learn everything you safely can about them, research what's known to be wrong with the software they run, and — in a lab or where authorized — confirm which weaknesses are real. The output is a clear, evidence-backed list of findings and fixes."},
      {t:'h', x:"Start from scope"},
      {t:'p', x:"Scope isn't just a legal boundary; it's an efficiency tool. Knowing exactly which hosts, ports, and techniques are in-bounds tells you where to spend time. A tight scope ('these three IPs, no DoS, off-hours only') shapes your entire plan."},
      {t:'h', x:"Enumeration: know the host"},
      {t:'p', x:"Enumeration is the patient, thorough gathering of detail about a system: which services are listening, exact software versions, operating system, user accounts, network shares, and configuration quirks. It's the highest-value phase — most findings come from *noticing* something in enumeration, not from a flashy exploit. Slow, complete enumeration beats fast, sloppy exploitation every time."},
      {t:'tools', x:[
        {name:"nmap", purpose:"Discover open ports, identify services and versions, fingerprint the OS.", cmd:"nmap -sC -sV -p- <lab-target>   # default scripts + version detection, all ports"},
        {name:"enum4linux-ng", purpose:"Enumerate Windows/Samba shares, users, and policies.", cmd:"enum4linux-ng <lab-target>"},
        {name:"smbclient", purpose:"List and connect to SMB shares to check for exposed files.", cmd:"smbclient -L //<lab-target>/ -N"},
        {name:"searchsploit", purpose:"Search the offline Exploit-DB for known issues in a discovered version.", cmd:"searchsploit <service> <version>"}
      ]},
      {t:'h', x:"Vulnerability research"},
      {t:'p', x:"Once enumeration gives you a service and version, you research what's publicly known about it. The chain is: identify the exact software and version → look it up in the **NVD/CVE** databases → read the vulnerability details and affected versions → check whether public proof-of-concept or exploit code exists and what it requires. This is disciplined desk work, and it's where most of the intellectual value lives."},
      {t:'note', k:'info', title:'CVE, NVD, and Exploit-DB', x:"A **CVE** is a unique identifier for a specific vulnerability. The **NVD** enriches CVEs with CVSS scores and affected-version data. **Exploit-DB** (searchable offline via `searchsploit`) catalogs public proof-of-concept exploits. Reading the CVE detail — preconditions, affected versions, impact — tells you whether a finding even applies to your target before you try anything."},
      {t:'h', x:"Confirming exploitability (in a lab / where authorized)"},
      {t:'p', x:"Confirmation means demonstrating that a vulnerability is real and reachable on *this* target — carefully, reversibly, and only within scope. In practice you use a controlled proof-of-concept against an authorized target, capture evidence (the request, the response, a screenshot), and stop at proof. You do **not** cause damage, exfiltrate real data, or go further than needed to establish the finding. The point is to demonstrate risk, not to maximize it."},
      {t:'note', k:'ethics', title:'Proof, not plunder', x:"'Confirmed the vulnerability' means you established it exists and captured minimal evidence. It never means you dumped the customer database, deleted files, or pivoted beyond scope to show off. Minimal-impact proof is both more ethical and more professional."},
      {t:'h', x:"Documenting the finding"},
      {t:'p', x:"Each finding gets: a clear title, the affected asset, severity (with CVSS and *contextual* risk), a plain-language description of the impact, the reproduction steps and evidence, and a concrete remediation. If a developer can't act on your finding, it isn't finished."}
    ],
    lab: {
      env: "Metasploitable / a THM or HTB 'easy' box you are authorized to use",
      goal: "Run a complete host audit end-to-end on one authorized target.",
      steps: [
        "Define a written mini-scope for yourself (target IP, allowed ports, 'no destructive actions') before you start — practice the discipline.",
        "Enumerate the host fully with nmap (-sC -sV -p-) and note every service and version.",
        "Pick one interesting service and research it: find its CVE(s) in the NVD and check searchsploit for a public PoC.",
        "In your isolated lab, confirm one vulnerability with a minimal proof-of-concept and capture evidence (command, output, screenshot).",
        "Write the finding up as a single professional finding entry: title, asset, severity, impact, reproduction, remediation."
      ],
      note: "Every step here is against a target you own or are explicitly authorized to test. That qualifier never lapses."
    },
    quiz: [
      {q:"Which phase produces the majority of real findings in a typical host audit?", options:["The final report","Thorough enumeration","Buying better tools","Covering tracks"], answer:1, explain:"Patient, complete enumeration is where most findings originate — noticing the exposed share or outdated version matters more than any single exploit."},
      {q:"You've identified a service as vsftpd 2.3.4. What's the right next step?", options:["Immediately launch every exploit you can find at it","Research its known CVEs and public PoCs to understand preconditions and impact before acting","Ignore the version number","Rescan from scratch"], answer:1, explain:"Version → CVE research → understand preconditions/impact is the disciplined path. You confirm applicability before attempting anything."},
      {q:"In an authorized engagement, 'confirming' a vulnerability should mean:", options:["Exfiltrating as much data as possible to prove impact","Establishing it's real with minimal, reversible proof and capturing evidence","Deleting files to show you had access","Leaving a persistent backdoor"], answer:1, explain:"Minimal-impact proof demonstrates risk without causing harm or exceeding scope — both more ethical and more professional."},
      {q:"A finding without remediation guidance is:", options:["Complete and ready to ship","Incomplete — the client can't act on it","Only useful to other hackers","Automatically a false positive"], answer:1, explain:"Findings must be actionable. If a developer or admin can't act on it, the finding isn't finished."}
    ],
    refs: [
      {label:"NVD / CVE search", note:"nvd.nist.gov"},
      {label:"Exploit-DB & searchsploit", note:"exploit-db.com"},
      {label:"Nmap reference guide", note:"nmap.org/book"},
      {label:"HackTricks — enumeration methodology reference", note:"community methodology notes"}
    ]
  },

  {
    code: "1.4",
    title: "Application Auditing",
    time: "5 hrs",
    kind: "lesson",
    summary: "Test web applications systematically using the OWASP methodology: intercept and craft HTTP requests, and combine manual and automated techniques to find the OWASP Top 10 classes of flaws.",
    objectives: [
      "Read and craft raw HTTP requests and understand the request/response cycle.",
      "Use an intercepting proxy to inspect and modify application traffic.",
      "Apply the OWASP WSTG methodology and recognize the OWASP Top 10.",
      "Balance automated scanning with essential manual testing."
    ],
    blocks: [
      {t:'p', x:"Web applications are where a huge share of real-world risk lives, because they're exposed by design and assembled from lots of moving parts. Application auditing is systematic testing of that attack surface, driven by the **OWASP Web Security Testing Guide (WSTG)** — a structured checklist covering configuration, authentication, session management, input validation, and more."},
      {t:'h', x:"HTTP is the whole conversation"},
      {t:'p', x:"Everything a web app does is HTTP requests and responses. You must be fluent in them: the **method** (GET, POST, PUT, DELETE), the **path**, **headers** (cookies, auth tokens, content type), and the **body**. Testing a web app is largely the craft of sending deliberately-modified requests and reading closely what comes back."},
      {t:'term', title:'a raw HTTP request', x:[
        "POST /login HTTP/1.1",
        "Host: lab-target.local",
        "Content-Type: application/x-www-form-urlencoded",
        "Cookie: session=abc123",
        "",
        "username=alice&password=hunter2"
      ]},
      {t:'h', x:"The intercepting proxy: your primary instrument"},
      {t:'p', x:"An intercepting proxy sits between your browser and the app so you can see, pause, and modify every request. This is the single most important web-testing skill. You intercept a request, change a parameter the developer assumed you couldn't, and observe whether the app trusted the client when it shouldn't have."},
      {t:'tools', x:[
        {name:"Burp Suite", purpose:"The industry-standard web proxy: intercept, repeat, and analyze requests; Community edition is free.", cmd:"# Proxy > Intercept, capture a request, send to Repeater, modify a parameter, resend"},
        {name:"OWASP ZAP", purpose:"Free, open-source intercepting proxy and scanner — a strong Burp alternative.", cmd:"# Automated scan + manual request editor"},
        {name:"curl", purpose:"Craft precise HTTP requests from the command line.", cmd:"curl -i -X POST -d 'q=test' http://<lab-target>/search"},
        {name:"ffuf / gobuster", purpose:"Discover hidden endpoints and files by fuzzing paths (in scope).", cmd:"ffuf -u http://<lab-target>/FUZZ -w wordlist.txt"}
      ]},
      {t:'h', x:"The OWASP Top 10: the classes that matter most"},
      {t:'p', x:"The OWASP Top 10 is a periodically-updated list of the most critical web-app risk categories. Learn to recognize each class and how it's tested. In brief:"},
      {t:'ul', x:[
        "**Broken Access Control** — users reaching data or actions they shouldn't (e.g. changing an ID in a URL to view someone else's record).",
        "**Cryptographic Failures** — sensitive data exposed through weak or missing encryption.",
        "**Injection** — untrusted input interpreted as code or query (SQL injection, command injection, etc.).",
        "**Insecure Design** — the flaw is in the architecture, not a single line of code.",
        "**Security Misconfiguration** — default creds, verbose errors, unnecessary features left on.",
        "**Vulnerable & Outdated Components** — known-vulnerable libraries and dependencies.",
        "**Identification & Authentication Failures** — weak login, session, or credential handling.",
        "**Software & Data Integrity Failures** — trusting unverified updates or deserialized data.",
        "**Security Logging & Monitoring Failures** — attacks that go unseen because nothing is logged.",
        "**Server-Side Request Forgery (SSRF)** — tricking the server into making requests on the attacker's behalf."
      ]},
      {t:'note', k:'info', title:'Injection & XSS, conceptually', x:"The unifying idea behind injection flaws is **confusion between data and code**: input that the application should treat as inert data gets interpreted as a command, a database query, or executable script (cross-site scripting). The defense is equally unifying — never trust input, and keep data strictly separated from code through parameterized queries, encoding, and validation. You'll practice identifying these safely in the PortSwigger labs below."},
      {t:'h', x:"Automated + manual: you need both"},
      {t:'p', x:"Automated scanners (Burp/ZAP active scan) quickly surface low-hanging fruit and give coverage. But the highest-impact web flaws — broken access control, business-logic errors, chained vulnerabilities — usually require a human who understands what the app is *supposed* to do. Scanners find the obvious; testers find the interesting. Use automation for breadth, manual testing for depth."},
      {t:'note', k:'warn', title:'Scanners are noisy and heavy', x:"Active scanning sends lots of traffic and can submit forms, create records, or trip rate limits. Only run it against authorized targets, in the agreed window, and never blindly against production without sign-off."}
    ],
    lab: {
      env: "PortSwigger Web Security Academy (free) + OWASP Juice Shop",
      goal: "Learn the proxy workflow and find real, representative web vulnerabilities in legal labs.",
      steps: [
        "Set up Burp Suite Community (or ZAP) as your browser proxy and successfully intercept, modify, and forward a request.",
        "Work through the PortSwigger 'Access control' learning path and complete at least two labs — note how changing an identifier grants unauthorized access.",
        "Complete an introductory SQL-injection and a reflected-XSS lab on PortSwigger, focusing on *why* the flaw exists (data/code confusion).",
        "Spin up OWASP Juice Shop locally and find five issues, mapping each to an OWASP Top 10 category.",
        "Write two findings from Juice Shop in full professional format (impact, reproduction, remediation)."
      ],
      note: "PortSwigger and Juice Shop are purpose-built legal training targets. Never run these techniques against a site you don't own or aren't authorized to test."
    },
    quiz: [
      {q:"What is the primary purpose of an intercepting proxy like Burp Suite?", options:["To speed up your internet connection","To view, pause, and modify HTTP requests between browser and app","To automatically fix vulnerabilities","To encrypt your traffic anonymously"], answer:1, explain:"An intercepting proxy lets you inspect and manipulate the request/response cycle — the core of manual web testing."},
      {q:"Changing the ID in a URL from /account?id=1001 to /account?id=1002 and seeing another user's data is an example of:", options:["Cross-site scripting","Broken access control","Cryptographic failure","Denial of service"], answer:1, explain:"Accessing resources you shouldn't by manipulating an identifier is broken access control (an IDOR-style issue)."},
      {q:"The unifying root cause of injection flaws (SQLi, command injection, XSS) is:", options:["Slow servers","Confusion between data and code — input treated as executable","Too much encryption","Using HTTPS"], answer:1, explain:"Injection happens when input meant as inert data is interpreted as code/query/script. Keeping data and code separated is the defense."},
      {q:"Why isn't an automated scanner sufficient on its own for web-app testing?", options:["Scanners are illegal","The highest-impact flaws (access control, business logic) usually require human understanding of intended behavior","Scanners never find anything","Manual testing is faster for everything"], answer:1, explain:"Automation gives breadth on obvious issues; humans find logic and access-control flaws that require understanding what the app should do."}
    ],
    refs: [
      {label:"OWASP Top 10", note:"owasp.org/Top10"},
      {label:"OWASP Web Security Testing Guide (WSTG)", note:"owasp.org/www-project-web-security-testing-guide"},
      {label:"PortSwigger Web Security Academy (free labs)", note:"portswigger.net/web-security"},
      {label:"OWASP Juice Shop", note:"owasp.org/www-project-juice-shop"}
    ]
  },

  {
    code: "1.5",
    title: "Social Engineering",
    time: "3 hrs",
    kind: "lesson",
    summary: "Understand how attackers manipulate people, how authorized phishing simulations are run, and — most importantly — how to help organizations defend against all of it.",
    objectives: [
      "Explain the psychological principles social engineering exploits.",
      "Describe common vectors: phishing, pretexting, vishing, baiting, tailgating.",
      "Outline how an authorized phishing simulation is planned and measured.",
      "Recommend controls that reduce human-factor risk."
    ],
    blocks: [
      {t:'note', k:'ethics', title:'Read this before anything else in this module', x:"Social engineering targets people, which makes it uniquely sensitive. It is **only** ever conducted with explicit written authorization from the organization's leadership, within a tightly-defined scope, and with care for the individuals involved. This module teaches you how it works so you can *test defenses with permission* and *build awareness programs* — not to deceive anyone outside a sanctioned engagement. Using these techniques on people without authorization is manipulation and, frequently, a crime."},
      {t:'p', x:"Technical controls have gotten good; people remain the most reliable way in. Social engineering is the art of manipulating people into taking an action or revealing information. As a tester, you assess this attack surface so the organization can shore it up with training and controls."},
      {t:'h', x:"The psychology it exploits"},
      {t:'p', x:"Nearly every social-engineering pretext leans on a small set of levers:"},
      {t:'ul', x:[
        "**Authority** — people comply with figures who seem to be in charge ('this is IT, we need your password to fix your account').",
        "**Urgency & scarcity** — a ticking clock short-circuits careful thinking ('your account will be closed in 1 hour').",
        "**Trust & familiarity** — impersonating a colleague, vendor, or brand the target already trusts.",
        "**Reciprocity & liking** — a small favor or rapport lowers defenses.",
        "**Fear** — threats of consequences push people to act without verifying."
      ]},
      {t:'h', x:"Common vectors"},
      {t:'kv', x:[
        ["Phishing", "Fraudulent email at scale to harvest credentials or deliver a payload."],
        ["Spear phishing", "Highly-targeted phishing using specifics about the victim (often OSINT-sourced)."],
        ["Vishing", "Voice/phone-based pretexting."],
        ["Smishing", "SMS-based phishing."],
        ["Pretexting", "Inventing a scenario and persona to justify the request."],
        ["Baiting", "Leaving a tempting item (a USB drive, a 'salary' file) for someone to pick up."],
        ["Tailgating", "Physically following an authorized person through a secure door."]
      ]},
      {t:'h', x:"How an authorized phishing simulation works"},
      {t:'p', x:"A sanctioned phishing simulation measures how an organization's people and controls respond — not to 'catch' individuals, but to improve resilience. At a high level, an authorized engagement:"},
      {t:'ol', x:[
        "**Gets written authorization** and agrees scope: which employee groups, what pretext is acceptable, what's off-limits (nothing that could cause real distress or damage).",
        "**Designs a benign scenario** and a tracking-only landing page that records who clicked or submitted — collecting metrics, never real credentials.",
        "**Sends and measures** click-through, submission, and reporting rates using a dedicated simulation platform.",
        "**Reports aggregate results** and, crucially, **feeds them into training** — the deliverable is a more resilient workforce, not a list of people to punish."
      ]},
      {t:'note', k:'info', title:'On "malware and landing pages"', x:"Authorized phishing-simulation platforms (such as the open-source **GoPhish**) create *tracking* landing pages and measure behavior; they don't need to steal real credentials to be useful. Where an engagement is scoped to test payload delivery, that work is done by specialists using controlled, non-destructive test artifacts in an isolated environment, under explicit authorization. This program teaches the **concepts, defense, and measurement** — it does not provide functional malware or credential-harvesting kits, because those aren't necessary to learn the discipline and are dangerous outside a controlled, authorized context."},
      {t:'h', x:"The point is defense"},
      {t:'p', x:"Your real deliverable is helping the organization reduce human-factor risk. The controls that work:"},
      {t:'ul', x:[
        "**Security awareness training** that's continuous and specific, not an annual slideshow.",
        "**Phishing-resistant MFA** so a stolen password isn't enough.",
        "**Easy reporting** — a one-click 'report phishing' button and a culture that rewards reporting over hiding mistakes.",
        "**Technical filters** — email authentication (SPF/DKIM/DMARC), link and attachment scanning.",
        "**Verification procedures** for sensitive requests (call-back on a known number for wire transfers, password resets)."
      ]}
    ],
    lab: {
      env: "Reading, analysis, and a defensive design exercise (no live targeting of anyone)",
      goal: "Learn to recognize and defend against social engineering — and understand simulation ethics.",
      steps: [
        "Complete a phishing-analysis exercise: collect 3–5 real phishing emails (from your own spam folder or a public phishing corpus like the APWG/PhishTank samples) and annotate the psychological levers and technical tells in each.",
        "Read the documentation for an authorized phishing-simulation platform (e.g. GoPhish) to understand how sanctioned simulations are structured and measured — without launching anything at anyone.",
        "Design (on paper) a defensive awareness program for a 50-person company: what training, what controls, how you'd measure improvement.",
        "Write a one-page 'how to verify a suspicious request' guide you could hand to non-technical staff."
      ],
      note: "No exercise here involves deceiving a real person. Live social engineering requires written organizational authorization and is out of scope for solo study."
    },
    quiz: [
      {q:"A caller claims to be from IT, says it's urgent, and asks for your password to 'fix' your account. Which levers are being used?", options:["Only technical exploitation","Authority and urgency","Encryption and hashing","None — this is legitimate"], answer:1, explain:"Impersonating IT (authority) plus a ticking clock (urgency) is a classic pretext. Legitimate IT never needs your password."},
      {q:"An authorized phishing simulation's primary deliverable is:", options:["A list of employees to fire","A more resilient workforce via aggregate metrics fed into training","Harvested real credentials","Proof that people are stupid"], answer:1, explain:"Simulations measure and improve resilience. They report aggregates and drive training — not punishment, and they don't collect real credentials."},
      {q:"Which control most directly reduces the damage when someone DOES enter their password into a phishing page?", options:["A longer annual training video","Phishing-resistant multi-factor authentication","A faster internet connection","Disabling email entirely"], answer:1, explain:"MFA (especially phishing-resistant forms) means a stolen password alone isn't enough to gain access."},
      {q:"What must always precede any real social-engineering testing?", options:["A good pretext","Explicit written authorization and a tightly-defined scope","A convincing costume","A list of employee birthdays"], answer:1, explain:"Because it targets people, social engineering requires explicit written authorization and careful scope every time."}
    ],
    refs: [
      {label:"GoPhish — open-source authorized phishing-simulation framework", note:"getgophish.com"},
      {label:"APWG / PhishTank — phishing sample corpora", note:"apwg.org"},
      {label:"NIST SP 800-50 — building an awareness program", note:"csrc.nist.gov"},
      {label:"CISA — recognizing and avoiding phishing", note:"cisa.gov"}
    ]
  },

  {
    code: "1.6",
    title: "Open-Source Intelligence (OSINT)",
    time: "3 hrs",
    kind: "lesson",
    summary: "Uncover an organization's exposed footprint from public sources, and use link analysis to connect the dots — then help them shrink that footprint.",
    objectives: [
      "Define OSINT and the passive/active reconnaissance distinction.",
      "Enumerate an organization's public footprint: domains, hosts, emails, tech, leaks.",
      "Use exploratory link analysis to connect entities into a picture.",
      "Advise on reducing information leakage."
    ],
    blocks: [
      {t:'p', x:"OSINT is intelligence gathered from publicly available sources: websites, DNS records, certificate logs, social media, code repositories, breach dumps, and search engines. Attackers start here, so testers do too. Everything you find is something the organization has, knowingly or not, exposed to the world."},
      {t:'note', k:'info', title:'Passive vs active', x:"**Passive** reconnaissance collects information without touching the target's systems directly (querying third-party databases, reading public records). **Active** reconnaissance interacts with the target (connecting to its servers). Passive OSINT is low-risk and often needs no special authorization to gather from public sources — but *acting* on it against a target still does."},
      {t:'h', x:"What you're looking for"},
      {t:'ul', x:[
        "**Domains & subdomains** — the full web footprint, including forgotten dev/staging hosts.",
        "**IP ranges & hosts** — what's internet-facing.",
        "**Email addresses & naming conventions** — to understand the org and feed authorized phishing tests.",
        "**Technologies** — frameworks, servers, and versions revealed in headers, pages, and job postings.",
        "**Leaked data** — credentials in past breaches, secrets accidentally committed to public code repos.",
        "**People & relationships** — org structure, vendors, partners (useful context, handled respectfully)."
      ]},
      {t:'tools', x:[
        {name:"theHarvester", purpose:"Aggregate emails, subdomains, and hosts for a domain from many public sources.", cmd:"theHarvester -d example.com -b all"},
        {name:"Shodan", purpose:"Search engine for internet-connected devices; reveals exposed services.", cmd:"# search: org:\"Example Corp\"  or  hostname:example.com"},
        {name:"Amass / subfinder", purpose:"Enumerate subdomains thoroughly from many data sources.", cmd:"amass enum -passive -d example.com"},
        {name:"Maltego", purpose:"Visual link-analysis tool that maps relationships between entities.", cmd:"# Run transforms on a domain to graph related hosts, emails, and infra"},
        {name:"Google dorking", purpose:"Advanced search operators to surface exposed files and pages.", cmd:"site:example.com filetype:pdf   |   intitle:\"index of\" site:example.com"},
        {name:"crt.sh", purpose:"Certificate transparency logs reveal subdomains via issued certs.", cmd:"# query crt.sh for %.example.com"}
      ]},
      {t:'h', x:"Exploratory link analysis"},
      {t:'p', x:"Raw OSINT is a pile of facts. **Link analysis** turns it into understanding by treating entities (domains, IPs, people, emails, organizations) as nodes and their relationships as edges, then looking for structure: which host connects to which, which employee owns which repo, how a partner's infrastructure links back. Tools like Maltego graph this automatically, but the analytical move — hypothesize a connection, gather data, confirm or discard the link, iterate — is exactly the investigative reasoning you already know from data work. This is the skill that bridges directly into cyber *investigation* roles."},
      {t:'note', k:'tip', title:'Your data background is an edge here', x:"OSINT and link analysis are, structurally, entity resolution and graph analysis on messy public data — with a healthy dose of source evaluation. If you've done data mining or built relationships across datasets, you already have the core instincts. The new part is the security context and the sources."},
      {t:'h', x:"Then: reduce the footprint"},
      {t:'p', x:"The defensive deliverable is a list of what's exposed and how to shrink it: decommission forgotten hosts, remove secrets from public repos and rotate them, tighten what's shared in job postings and metadata, enforce privacy on employee accounts where relevant, and monitor for the organization's data appearing in breaches."}
    ],
    lab: {
      env: "Public sources + a domain you own or are authorized to assess",
      goal: "Build a footprint and a link-analysis graph from purely public data.",
      steps: [
        "Pick a domain you own (or a deliberately-public OSINT practice target such as those used in the TryHackMe OSINT rooms).",
        "Use theHarvester, crt.sh, and a subdomain tool to enumerate subdomains, hosts, and email patterns from public sources only.",
        "Use Shodan to see what (if anything) is exposed for that organization.",
        "Build a link-analysis graph (Maltego, or even a hand-drawn node/edge diagram) connecting the entities you found.",
        "Write a short 'exposure report': what's public, why it matters, and how to reduce it."
      ],
      note: "Gather only from public sources and only about a target you own or are authorized to assess. Passive collection is low-risk; acting on findings against a system still requires authorization."
    },
    quiz: [
      {q:"Which best describes passive reconnaissance?", options:["Directly scanning the target's servers","Collecting information from public/third-party sources without touching the target's systems","Phoning employees","Breaking into the building"], answer:1, explain:"Passive recon gathers from public sources without interacting with the target's own systems, minimizing footprint and risk."},
      {q:"Certificate transparency logs (e.g. via crt.sh) are useful for OSINT because they:", options:["Contain user passwords","Reveal subdomains through certificates that were issued for them","Show real-time traffic","Bypass authentication"], answer:1, explain:"Publicly-logged certificates reveal hostnames/subdomains, including ones not otherwise linked."},
      {q:"The core analytical move in exploratory link analysis is:", options:["Running one tool once and reading the output","Treating entities as nodes and relationships as edges, then iteratively hypothesizing and confirming connections","Guessing passwords","Encrypting your findings"], answer:1, explain:"Link analysis is iterative graph reasoning over entities and relationships — hypothesize, gather, confirm/discard, repeat."},
      {q:"A secret API key found committed in a public code repository should be reported with the recommendation to:", options:["Leave it, since it's already public","Remove it from history AND rotate/revoke the key immediately","Email it to the whole team","Publish it in your report verbatim"], answer:1, explain:"Exposed secrets must be revoked/rotated (removing from the repo isn't enough, since it's already been exposed) — and never reproduced in a shared report."}
    ],
    refs: [
      {label:"OSINT Framework — catalog of sources & tools", note:"osintframework.com"},
      {label:"Shodan", note:"shodan.io"},
      {label:"theHarvester / Amass (Kali tools)", note:"kali.org/tools"},
      {label:"crt.sh — certificate transparency search", note:"crt.sh"}
    ]
  },

  {
    code: "1.7",
    title: "PROJECT · Audit ExampleCorp",
    time: "6 hrs",
    kind: "project",
    summary: "Bring Course 1 together: run a full authorized security audit of a fictitious company, from OSINT through vulnerability findings to a written report.",
    objectives: [
      "Execute an end-to-end audit against an authorized target.",
      "Integrate OSINT, vulnerability management, and system/application auditing.",
      "Produce a professional, prioritized, actionable report."
    ],
    blocks: [
      {t:'p', x:"This capstone mirrors the ND350 'Audit ExampleCorp' project. You'll run a complete audit against an authorized, intentionally-vulnerable stand-in for a real company, applying every skill from Course 1 in sequence and delivering the artifact that matters most: the report."},
      {t:'note', k:'ethics', title:'Your target for this project', x:"Use an intentionally-vulnerable environment you control or are authorized to use — for example a local build of OWASP Juice Shop plus a Metasploitable host on an isolated network, or a dedicated multi-machine lab on TryHackMe/Hack The Box. 'ExampleCorp' is whatever legal, purpose-built target you assemble. Do not point any of this at a real organization."},
      {t:'h', x:"Phase 1 — Scope & OSINT"},
      {t:'ul', x:[
        "Write a mini Rules-of-Engagement for yourself: targets, allowed techniques, exclusions, 'no destructive actions'.",
        "Gather the target's footprint from the information your lab exposes (hosts, services, any 'public' info the scenario provides)."
      ]},
      {t:'h', x:"Phase 2 — Vulnerability management"},
      {t:'ul', x:[
        "Run an authorized vulnerability scan across the in-scope hosts.",
        "Triage findings: CVSS score plus contextual risk. Produce a prioritized shortlist."
      ]},
      {t:'h', x:"Phase 3 — System & application auditing"},
      {t:'ul', x:[
        "Enumerate the hosts thoroughly; research discovered services.",
        "Confirm a representative set of vulnerabilities with minimal-impact proof (capture evidence).",
        "Audit the web application against the OWASP Top 10; find and confirm at least three distinct web findings."
      ]},
      {t:'h', x:"Phase 4 — Report"},
      {t:'p', x:"Deliver a professional report containing: an **executive summary** (business-readable, risk-focused), a **methodology** section, a **findings** section (each with title, affected asset, severity, impact, reproduction steps + evidence, and concrete remediation), and an **appendix** of tools and scope. This report is the whole point — a technically brilliant test with a bad report is a failed engagement."},
      {t:'note', k:'tip', title:'Grade yourself like a client would', x:"Could a busy executive understand the risk from your executive summary alone? Could a developer fix each finding from your reproduction steps alone? If both are yes, you've passed."}
    ],
    lab: {
      env: "Your assembled legal 'ExampleCorp' lab",
      goal: "Deliver a complete, professional audit report.",
      steps: [
        "Assemble and document your authorized target environment.",
        "Execute Phases 1–3, keeping meticulous notes and evidence throughout.",
        "Write the full report (executive summary, methodology, prioritized findings, remediation, appendix).",
        "Review it against the two questions in the tip above, then revise."
      ],
      note: "This is the portfolio piece. A sanitized version (no real targets, no sensitive data) is exactly the kind of artifact that demonstrates capability to employers in cyber roles."
    },
    quiz: [
      {q:"The single most important deliverable of the ExampleCorp audit is:", options:["The number of vulnerabilities found","A professional, prioritized, actionable report","The most advanced exploit used","The fastest completion time"], answer:1, explain:"The report is the product. Findings only create value when communicated so the business can act on them."},
      {q:"A good executive summary is written primarily for:", options:["Other penetration testers","Business decision-makers who need to understand risk, not command syntax","Compilers","The legal team only"], answer:1, explain:"The executive summary translates technical findings into business risk for decision-makers."}
    ],
    refs: [
      {label:"PTES — reporting guidance", note:"pentest-standard.org"},
      {label:"OWASP Juice Shop (web target)", note:"owasp.org/www-project-juice-shop"},
      {label:"Sample penetration test report templates (public)", note:"e.g. github.com/juliocesarfort/public-pentesting-reports"}
    ]
  }

  ]
},

/* =====================  COURSE 2  ============================= */
{
  code: "2",
  title: "Penetration Testing & Red Teaming",
  time: "16 hrs",
  blurb: "The full engagement lifecycle: reconnaissance, scanning, gaining and maintaining access, and covering tracks — then packaging it all into a professional report.",
  lessons: [

  {
    code: "2.1",
    title: "Intro to Penetration Testing & Red Team Operations",
    time: "2 hrs",
    kind: "lesson",
    summary: "How a real engagement is structured, how pentesting differs from red teaming, and the phased lifecycle you'll follow for the rest of the course.",
    objectives: [
      "Distinguish a penetration test from a red-team operation.",
      "Walk the five-phase engagement lifecycle.",
      "Explain the value of stealth and detection-testing in red teaming.",
      "Set up a repeatable engagement workflow and note-taking system."
    ],
    blocks: [
      {t:'p', x:"A **penetration test** is a scoped, time-boxed assessment that finds and confirms as many vulnerabilities as possible in a target, then reports them. A **red-team operation** is broader and adversary-focused: it simulates a specific, realistic threat actor pursuing a goal (e.g. 'reach the financial database') to test not just vulnerabilities but the organization's **detection and response** — the blue team. Pentests answer 'what's broken?'; red teams answer 'would we notice and stop a real attacker?'"},
      {t:'kv', x:[
        ["Penetration test", "Broad coverage, find many vulns, usually known to defenders, optimizes for completeness."],
        ["Red team", "Goal-oriented, stealthy, often unannounced to the blue team, optimizes for realism and testing detection."],
        ["Purple team", "Red and blue collaborate in real time to improve defenses iteratively."]
      ]},
      {t:'h', x:"The five-phase lifecycle"},
      {t:'p', x:"This course is organized around the classic offensive lifecycle. Each of the next lessons is one phase:"},
      {t:'ol', x:[
        "**Reconnaissance** — gather information about the target (this is where OSINT from Course 1 returns).",
        "**Scanning & research** — turn information into a map of live hosts, services, and likely weaknesses.",
        "**Gaining access** — exploit a confirmed weakness to establish a foothold (in scope).",
        "**Maintaining access** — establish reliable, controlled access to continue the assessment (persistence, conceptually).",
        "**Covering tracks & reporting** — understand anti-forensics from a defender's perspective, then write the report."
      ]},
      {t:'note', k:'info', title:'Why "covering tracks" is taught defensively', x:"Red teamers study how attackers hide because the *purpose* is to test whether the blue team can still detect them, and to advise on better logging and monitoring. In this manual, that phase is framed around **detection and defense**: knowing what an attacker would try to erase tells defenders exactly what to protect and watch. In an authorized engagement you never destroy real logs or evidence — you document what you did so defenders can trace it."},
      {t:'h', x:"Everything rides on process and notes"},
      {t:'p', x:"Red-team work can run for weeks and produce enormous amounts of data. Without a disciplined workflow — a consistent note structure, timestamps, screenshots, and a running log of every action — you cannot produce a credible report or an honest attack narrative. Set this up before you touch a target."},
      {t:'note', k:'ethics', title:'The scope reminder, restated for this course', x:"Every technique from here through 'gaining access' and 'maintaining access' is described for **authorized, scoped engagements against targets you own or are permitted to test**. Practice happens in legal labs (THM/HTB/your own VMs). This qualifier is permanent."}
    ],
    lab: {
      env: "Reading + workflow setup",
      goal: "Build the engagement workflow you'll use for the rest of the course.",
      steps: [
        "Create an engagement note template with sections for scope, recon, hosts/services, findings, actions log (timestamped), and evidence.",
        "Read the PTES high-level phases and map them to the five-phase lifecycle above.",
        "Pick a beginner Hack The Box or TryHackMe box you're authorized to use as your running practice target for the next lessons.",
        "Write a one-paragraph 'engagement objective' for that box as if it were a red-team goal (e.g. 'obtain administrative access and locate the flag on the target, testing whether standard detections would fire')."
      ],
      note: "Reuse this workflow through lessons 2.2–2.6 so the phases connect into one continuous engagement."
    },
    quiz: [
      {q:"The defining difference between a penetration test and a red-team operation is:", options:["Red teams use better tools","Red teams are goal-oriented and stealthy, testing detection and response, not just finding vulnerabilities","Pen tests are illegal","There is no difference"], answer:1, explain:"Red teaming simulates a realistic adversary pursuing a goal and specifically tests the blue team's ability to detect and respond."},
      {q:"Why is the 'covering tracks' phase taught from a defensive perspective in ethical practice?", options:["To help attackers evade capture","To test whether defenders can still detect activity and to improve logging/monitoring","It isn't taught at all","To destroy evidence efficiently"], answer:1, explain:"Understanding evasion lets red teams test detection and advise defenders on what to log and protect — never to destroy real evidence."},
      {q:"In the five-phase lifecycle, OSINT primarily belongs to which phase?", options:["Reconnaissance","Maintaining access","Reporting","Covering tracks"], answer:0, explain:"OSINT is core to reconnaissance — gathering information about the target before interacting with it."}
    ],
    refs: [
      {label:"PTES — full methodology", note:"pentest-standard.org"},
      {label:"MITRE ATT&CK — for mapping adversary behavior", note:"attack.mitre.org"},
      {label:"Red Team Development and Operations (public guidance)", note:"redteam.guide"}
    ]
  },

  {
    code: "2.2",
    title: "Reconnaissance",
    time: "2.5 hrs",
    kind: "lesson",
    summary: "The first phase: systematically gather information about the target, passively and actively, to build the picture that guides everything after.",
    objectives: [
      "Plan reconnaissance from an engagement objective.",
      "Apply passive and active recon techniques appropriately.",
      "Map the target's external attack surface.",
      "Organize recon output so it feeds scanning cleanly."
    ],
    blocks: [
      {t:'p', x:"Reconnaissance is the disciplined gathering of information about a target before and during an engagement. Good recon is the difference between a focused test and blind flailing. It answers: what does this target expose, what technologies does it run, who and what is connected to it, and where is the surface most likely to be weak?"},
      {t:'h', x:"Passive vs active, revisited for the engagement"},
      {t:'ul', x:[
        "**Passive recon** — no direct interaction with target systems. OSINT, DNS lookups against public resolvers, certificate logs, search engines, public records. Invisible to the target.",
        "**Active recon** — direct interaction: connecting to the target's servers, DNS zone queries against their nameservers, probing responses. More informative, but it touches the target and can be logged — so it only happens **within scope**."
      ]},
      {t:'h', x:"The external attack surface"},
      {t:'p', x:"Your goal is a map of everything the target exposes: domains and subdomains, IP ranges, live hosts, exposed services, web applications, technologies and versions, and any leaked information. Each item is a potential entry point to investigate in the scanning phase."},
      {t:'tools', x:[
        {name:"whois", purpose:"Registration data for a domain or IP range — org, contacts, netblocks.", cmd:"whois example.com"},
        {name:"dig / nslookup", purpose:"Query DNS records (A, MX, NS, TXT) to map infrastructure.", cmd:"dig example.com ANY  ;  dig +short mx example.com"},
        {name:"theHarvester", purpose:"Aggregate emails, subdomains, hosts from public sources (passive).", cmd:"theHarvester -d example.com -b all"},
        {name:"amass / subfinder", purpose:"Thorough subdomain enumeration.", cmd:"amass enum -passive -d example.com"},
        {name:"wappalyzer / whatweb", purpose:"Fingerprint the technologies a web app is built on.", cmd:"whatweb http://<in-scope-host>"},
        {name:"Shodan / Censys", purpose:"Discover internet-facing services without touching the target directly.", cmd:"# search by org, hostname, or IP range"}
      ]},
      {t:'note', k:'tip', title:'DNS is a goldmine', x:"DNS records quietly reveal mail servers (MX), infrastructure providers, subdomains, and sometimes internal naming conventions in TXT records. A careful DNS sweep early often shapes the whole engagement — and much of it is passive."},
      {t:'h', x:"Organize as you go"},
      {t:'p', x:"Recon output is only useful if it's structured. Keep a live inventory: hosts, IPs, services, technologies, and 'interesting' notes. This inventory is the direct input to scanning — the cleaner it is, the more focused your next phase."},
      {t:'note', k:'ethics', title:'Passive is safe; active needs scope', x:"You can gather passive OSINT about most things freely because it uses public sources. The moment you *interact* with the target's own systems (active recon, DNS queries against their servers, connecting to services) you need to be inside an authorized scope. Keep the boundary crisp in your notes: mark each technique passive or active."}
    ],
    lab: {
      env: "TryHackMe/HTB recon room or your own authorized target",
      goal: "Produce a structured recon inventory that feeds the scanning phase.",
      steps: [
        "For your practice box, start a recon inventory (hosts, IPs, services, tech, notes).",
        "Do passive recon first: whois, DNS records, certificate logs, technology fingerprinting from public data.",
        "Then, within the lab's authorized scope, do light active recon: confirm which hosts are live.",
        "Label every finding passive or active in your notes.",
        "Summarize: what's the external attack surface, and which two or three items look most promising to scan next?"
      ],
      note: "In a real engagement, active recon happens only inside the authorized scope and agreed window."
    },
    quiz: [
      {q:"Querying the target's own DNS servers directly is best classified as:", options:["Passive recon","Active recon (it interacts with target systems)","Not recon at all","Exploitation"], answer:1, explain:"Directly interacting with the target's infrastructure is active recon and requires being in scope."},
      {q:"Which recon activity is invisible to the target?", options:["Connecting to its web server","Running a port scan against it","Reading its public certificate transparency logs","Logging into its VPN"], answer:2, explain:"Certificate transparency logs are public third-party data; reading them doesn't touch the target."},
      {q:"The direct purpose of recon output is to:", options:["Serve as the final report","Feed a focused scanning phase by mapping the attack surface","Replace the need for authorization","Prove the test is complete"], answer:1, explain:"Recon builds the attack-surface map that makes scanning focused and efficient."},
      {q:"MX records discovered via DNS primarily reveal:", options:["Web application source code","Mail server infrastructure","User passwords","Encryption keys"], answer:1, explain:"MX (mail exchange) records point to the domain's mail servers, useful infrastructure intelligence."}
    ],
    refs: [
      {label:"OSINT Framework", note:"osintframework.com"},
      {label:"PTES — Intelligence Gathering", note:"pentest-standard.org"},
      {label:"Kali tools: theHarvester, amass, whatweb", note:"kali.org/tools"}
    ]
  },

  {
    code: "2.3",
    title: "Scanning & Research",
    time: "3 hrs",
    kind: "lesson",
    summary: "Turn recon into a concrete plan: discover live hosts and services, fingerprint versions, enumerate deeply, and research the weaknesses you'll target.",
    objectives: [
      "Perform host discovery and port/service scanning methodically.",
      "Fingerprint services and operating systems accurately.",
      "Enumerate services deeply for actionable detail.",
      "Research discovered software for known vulnerabilities and map an attack plan."
    ],
    blocks: [
      {t:'p', x:"Scanning turns your recon map into specifics: which hosts are alive, which ports are open, what's running on them and at what version, and where the promising weaknesses are. Research is the paired activity — taking each discovered service and finding out what's known to be wrong with it. Together they produce your **attack plan**."},
      {t:'h', x:"A methodical scanning progression"},
      {t:'ol', x:[
        "**Host discovery** — which targets in scope are actually up.",
        "**Port scanning** — which TCP/UDP ports are open on each host.",
        "**Service & version detection** — what software is behind each open port, and which version.",
        "**OS fingerprinting** — the likely operating system.",
        "**Deep enumeration** — service-specific probing (web directories, SMB shares, SNMP, database banners) for actionable detail."
      ]},
      {t:'tools', x:[
        {name:"nmap", purpose:"The workhorse: host discovery, port scanning, version/OS detection, and scripted enumeration.", cmd:"nmap -sC -sV -O -p- <in-scope-host>   # scripts, versions, OS, all ports"},
        {name:"nmap NSE", purpose:"Scripts for service-specific enumeration and safe vuln checks.", cmd:"nmap --script vuln,safe <in-scope-host>"},
        {name:"masscan", purpose:"Very fast port discovery across large ranges (use carefully, in scope).", cmd:"masscan <in-scope-range> -p1-65535 --rate 1000"},
        {name:"gobuster / ffuf", purpose:"Enumerate web content and virtual hosts.", cmd:"gobuster dir -u http://<in-scope-host> -w wordlist.txt"},
        {name:"enum4linux-ng / smbclient", purpose:"Enumerate SMB/Windows shares, users, policies.", cmd:"enum4linux-ng <in-scope-host>"},
        {name:"nikto", purpose:"Scan web servers for known issues and misconfigurations.", cmd:"nikto -h http://<in-scope-host>"}
      ]},
      {t:'note', k:'warn', title:'Scanning is loud and can break things', x:"Aggressive scans generate lots of traffic, can trip intrusion-detection, rate limits, and occasionally destabilize fragile services or devices. In a real engagement you tune scan speed and timing to the agreed window, and you never scan out of scope. Fast is not the goal; complete and controlled is."},
      {t:'h', x:"From service to attack plan"},
      {t:'p', x:"For each discovered service+version, research systematically: look it up in the **NVD/CVE** database, read affected versions and preconditions, and check **Exploit-DB** (`searchsploit`) for public proof-of-concept. Then rank your options: which findings are most likely to yield access, with the least risk of breaking something? That ranked list is your plan for the next phase."},
      {t:'note', k:'tip', title:'The prioritization instinct transfers directly', x:"Ranking candidate vulnerabilities by likelihood-of-success and risk is a modeling problem: features are things like exploit maturity, required privileges, and version match; the label is 'will this get me in cleanly?' If you've built predictive models for exploitation likelihood, you already think this way — this is the same reasoning applied hands-on."},
      {t:'h', x:"Document everything"},
      {t:'p', x:"Record every open port, service, version, and the CVEs you associate with each, plus your reasoning for the plan. This becomes both your roadmap and a chunk of your eventual report's methodology section."}
    ],
    lab: {
      env: "Your authorized practice box (THM/HTB) or Metasploitable on an isolated network",
      goal: "Produce a fingerprinted service map and a researched, ranked attack plan.",
      steps: [
        "Run a full nmap scan (-sC -sV -O -p-) against your authorized target and record every service and version.",
        "Pick the two most interesting services and enumerate each deeply with the right tool (web → gobuster/nikto; SMB → enum4linux-ng).",
        "For each promising service, research known CVEs in the NVD and check searchsploit for public PoCs; note preconditions.",
        "Write a ranked attack plan: top three candidate paths to access, ordered by likelihood-of-success and lowest risk of disruption, with your justification.",
        "Save all of this in your engagement notes — you'll act on it in lesson 2.4."
      ],
      note: "Isolated/authorized targets only. Tune scan intensity as if a client's fragile systems were on the line."
    },
    quiz: [
      {q:"What does nmap's -sV flag provide?", options:["A denial-of-service attack","Service and version detection on open ports","Password cracking","Log deletion"], answer:1, explain:"-sV performs service/version detection, telling you what software (and version) sits behind each open port."},
      {q:"After identifying a service and version, the correct research step is to:", options:["Immediately try every exploit","Consult the NVD/CVE and Exploit-DB to learn known issues, affected versions, and preconditions","Delete the service","Ignore it"], answer:1, explain:"Disciplined research (CVE lookup, PoC availability, preconditions) precedes any exploitation attempt."},
      {q:"Why tune scan speed and timing in a real engagement?", options:["To make scans take longer for billing","Aggressive scanning can trip detections and destabilize fragile systems, and must stay within the agreed window","Speed has no effect on anything","To avoid finding vulnerabilities"], answer:1, explain:"Scans are noisy and can disrupt fragile services; professionals control intensity and respect the authorized window and scope."},
      {q:"The output of the scanning & research phase is best described as:", options:["A finished report","A fingerprinted service map plus a researched, ranked attack plan","Legal authorization","A destroyed target"], answer:1, explain:"Scanning + research yields a service map and a prioritized plan for the gaining-access phase."}
    ],
    refs: [
      {label:"Nmap reference guide", note:"nmap.org/book"},
      {label:"NVD / CVE", note:"nvd.nist.gov"},
      {label:"Exploit-DB / searchsploit", note:"exploit-db.com"},
      {label:"PTES — Vulnerability Analysis", note:"pentest-standard.org"}
    ]
  },

  {
    code: "2.4",
    title: "Gaining Access",
    time: "3 hrs",
    kind: "lesson",
    summary: "Execute the attack plan: turn a confirmed weakness into a foothold, understand exploitation categories, and practice safely against authorized lab targets.",
    objectives: [
      "Explain the major categories of exploitation at a working level.",
      "Use an exploitation framework responsibly against a lab target.",
      "Understand credential attacks and privilege escalation conceptually.",
      "Capture minimal-impact proof and document the access path."
    ],
    blocks: [
      {t:'note', k:'ethics', title:'This entire lesson is lab-and-authorization-only', x:"Everything here is practiced against **intentionally-vulnerable machines you own or are explicitly authorized to test** (Metasploitable, HTB/THM boxes, your own VMs). Gaining access to any system without authorization is a crime, full stop. The techniques are described at a conceptual/working level to build understanding — this manual does not provide weaponized exploits for real-world targets, and doesn't need to in order to teach the discipline."},
      {t:'p', x:"Gaining access is where research becomes a foothold. You take the top candidate from your attack plan and use it to get some level of control on the target — proving the vulnerability is real and reachable. The emphasis is on **understanding why an exploit works**, choosing the least-risky path, and capturing just enough proof."},
      {t:'h', x:"Categories of exploitation"},
      {t:'ul', x:[
        "**Vulnerable services** — a network service running known-vulnerable software; a public exploit or misconfiguration yields code execution or access.",
        "**Web application flaws** — the OWASP Top 10 classes from Course 1 (injection, broken access control, etc.) leveraged to reach data or a shell.",
        "**Credential attacks** — obtaining or guessing valid credentials (weak/default passwords, reused creds from breaches, or password-spraying within scope).",
        "**Misconfigurations** — exposed admin panels, default credentials, overly-permissive shares, dangerous settings left on.",
        "**Client-side / social** — getting a user to run something (only within an authorized, scoped social-engineering engagement)."
      ]},
      {t:'h', x:"Exploitation frameworks"},
      {t:'p', x:"Frameworks organize known exploits and payloads so you can test them consistently. The best-known is **Metasploit**. Against an authorized lab target, the workflow is: select a module matching your researched vulnerability, set the target and options, choose a payload, and run — then read the result carefully. The skill isn't clicking 'run'; it's choosing the right module, understanding its preconditions, and knowing what it will do before you fire it."},
      {t:'tools', x:[
        {name:"Metasploit Framework", purpose:"Modular exploitation framework for testing known vulnerabilities against authorized targets.", cmd:"# search <service>; use <module>; set RHOSTS <lab-target>; set payload ...; run"},
        {name:"searchsploit", purpose:"Find a public PoC matching your researched CVE.", cmd:"searchsploit <software> <version>"},
        {name:"Hydra / Medusa", purpose:"Test authentication strength against a service (in scope; e.g. detecting weak/default creds).", cmd:"hydra -l <user> -P <wordlist> <lab-target> <service>"},
        {name:"Burp Repeater", purpose:"Manually exploit web flaws by crafting precise requests.", cmd:"# modify and resend a request to confirm injection/access-control issues"}
      ]},
      {t:'note', k:'warn', title:'Know the blast radius before you fire', x:"Some exploits are unreliable and can crash the target service. In a real engagement that could mean downtime for a client. Prefer the most reliable, least-disruptive path; understand what a module does; and in fragile environments, favor manual confirmation over throwing exploits. 'It worked but I took production down' is a failed engagement."},
      {t:'h', x:"Credentials and privilege escalation (conceptually)"},
      {t:'p', x:"Initial access is often low-privilege. **Privilege escalation** is the process of going from limited access to administrative control, typically by finding a misconfiguration, an over-privileged process, or a local vulnerability. You don't need weaponized detail to understand the shape: enumerate the foothold thoroughly, look for the one thing that's misconfigured, and leverage it. Practicing this safely on HTB/THM boxes is the standard way to learn it — and it's exactly what certifications like the OSCP assess."},
      {t:'h', x:"Proof and documentation"},
      {t:'p', x:"When you gain access, capture minimal proof (a screenshot of the shell, the specific request that worked, the flag) and **stop escalating beyond what the engagement needs**. Document the full path: which vulnerability, which module or request, what access it yielded, and the evidence. This is the heart of your findings and your attack narrative."}
    ],
    lab: {
      env: "Metasploitable or a beginner HTB/THM box you are authorized to use",
      goal: "Gain an authorized foothold and document the full access path.",
      steps: [
        "Take the top candidate from your 2.3 attack plan and confirm its preconditions match the target.",
        "Exploit it against your authorized lab target — via Metasploit for a service, or Burp Repeater for a web flaw.",
        "Capture minimal proof (screenshot/flag) and STOP — don't cause damage or exceed what's needed.",
        "If the box supports it, research and attempt one privilege-escalation step, purely for learning, and note how you'd detect it as a defender.",
        "Write the finding: vulnerability → exploitation method → access gained → evidence → remediation."
      ],
      note: "Every action is against a legal, authorized target. This is precisely the workflow the OSCP-style labs are built to teach."
    },
    quiz: [
      {q:"Before running an exploit module against a target, the professional priority is to:", options:["Run it as fast as possible","Understand its preconditions and blast radius, and prefer the least-disruptive reliable path","Skip research entirely","Target as many systems as possible at once"], answer:1, explain:"Understanding what a module does and choosing reliable, low-impact paths protects the client's systems and your engagement."},
      {q:"Privilege escalation refers to:", options:["Scanning more ports","Moving from limited access to administrative control on a system","Encrypting the target","Writing the report"], answer:1, explain:"Privilege escalation is going from a low-privilege foothold to admin/root, usually via a misconfiguration or local vulnerability."},
      {q:"Upon gaining access in an authorized test, you should:", options:["Exfiltrate as much data as possible","Capture minimal proof and stop escalating beyond engagement needs","Delete the logs to be safe","Install permanent malware"], answer:1, explain:"Minimal-impact proof demonstrates the risk without causing harm or exceeding scope."},
      {q:"Where should all of the techniques in this lesson be practiced?", options:["On any interesting website","On intentionally-vulnerable, authorized lab targets only","On a competitor's servers","On public infrastructure to test yourself"], answer:1, explain:"Only legal, intentionally-vulnerable or explicitly-authorized targets. Everything else is unauthorized access."}
    ],
    refs: [
      {label:"Metasploit Unleashed (free course)", note:"offsec.com/metasploit-unleashed"},
      {label:"Hack The Box / TryHackMe — legal practice boxes", note:"hackthebox.com · tryhackme.com"},
      {label:"OSCP / PWK — the certification this maps to", note:"offsec.com"},
      {label:"GTFOBins & LOLBAS — privilege-escalation reference (defensive too)", note:"gtfobins.github.io"}
    ]
  },

  {
    code: "2.5",
    title: "Maintaining Access",
    time: "2 hrs",
    kind: "lesson",
    summary: "How persistence and command-and-control work, why red teams test them, and how defenders detect and prevent them — framed for authorized engagements.",
    objectives: [
      "Explain persistence and command-and-control conceptually.",
      "Understand why maintaining access is part of a realistic red-team assessment.",
      "Map persistence techniques to detection and defensive controls.",
      "Document access reversibly for clean-up."
    ],
    blocks: [
      {t:'note', k:'ethics', title:'Framing for this lesson', x:"Maintaining access is taught here at a **conceptual and defensive level**. In an authorized red-team engagement, testers may establish controlled, documented, and fully-reversible persistence to assess whether the blue team detects it — and every artifact is removed and reported afterward. This manual explains the concepts and, crucially, the **detection and defense** so you can advise organizations. It does not provide malware, C2 kits, or step-by-step persistence implants."},
      {t:'p', x:"After gaining access, a real adversary wants to keep it even if the machine reboots or their session drops. **Persistence** is any mechanism that re-establishes access automatically. **Command-and-control (C2)** is the channel an attacker uses to communicate with a compromised host. Red teams simulate both — carefully and reversibly — because the real question a red team answers is: *would our defenders notice this and respond?*"},
      {t:'h', x:"Persistence, conceptually"},
      {t:'p', x:"Attackers hide re-entry mechanisms in places the operating system automatically executes: scheduled tasks, startup/boot mechanisms, service definitions, account creation, or altered configuration. MITRE ATT&CK catalogs these under its **Persistence** tactic — and reading ATT&CK is the single best way to understand the landscape at a professional level, because it's written to help *defenders* recognize each technique."},
      {t:'h', x:"Command-and-control, conceptually"},
      {t:'p', x:"C2 traffic tries to blend in with normal network activity — using common protocols and ports, encryption, and timing that mimics legitimate traffic — so it doesn't stand out to defenders. Understanding this is what lets a defender build detections: unusual outbound connections, beaconing patterns, and anomalous DNS are all tells."},
      {t:'h', x:"The defensive payoff — the real deliverable"},
      {t:'p', x:"For every persistence and C2 technique, there's a defensive counter, and *that* is what you deliver to the client:"},
      {t:'kv', x:[
        ["Persistence via scheduled tasks/services", "Monitor for new/modified tasks and services; baseline and alert on changes."],
        ["New account creation", "Alert on account creation and privileged-group changes."],
        ["Startup/boot mechanisms", "File-integrity monitoring on autostart locations."],
        ["C2 beaconing", "Network monitoring for periodic outbound connections and anomalous DNS."],
        ["General", "Endpoint detection & response (EDR), centralized logging, and a tested incident-response plan."]
      ]},
      {t:'note', k:'warn', title:'Reversibility is mandatory', x:"In any authorized engagement, anything you establish must be documented and fully removed during clean-up, and disclosed in the report. Leaving persistence behind — even accidentally — creates real risk for the client and is a serious professional failure. Track every change so you can undo every change."},
      {t:'p', x:"This is also why the blue-team perspective matters so much for a career: the same knowledge that lets a red teamer test persistence lets a defender (or a cyber investigator) recognize it in the wild. The investigative side of security — which is where you're headed — leans heavily on knowing what attacker persistence and C2 look like from the evidence they leave."}
    ],
    lab: {
      env: "MITRE ATT&CK + a lab box you control",
      goal: "Understand persistence through the defender's lens.",
      steps: [
        "Read the MITRE ATT&CK 'Persistence' tactic and pick three techniques; for each, write what it does and how a defender detects it.",
        "On a lab VM you own, inspect where persistence commonly hides: scheduled tasks/cron, services, startup items, and user accounts — as a defender doing a health check.",
        "Read the ATT&CK 'Command and Control' tactic and list three network indicators a blue team would monitor.",
        "Write a one-page 'persistence & C2 detection checklist' you could hand to a defensive team.",
        "Reflect: how does this knowledge support a cyber-investigation role?"
      ],
      note: "This lab is deliberately defensive. You're learning to recognize and counter these techniques, not to deploy them."
    },
    quiz: [
      {q:"In an authorized red-team engagement, why establish (reversible) persistence at all?", options:["To keep access forever","To test whether the blue team detects and responds to it","To damage the target","To avoid writing a report"], answer:1, explain:"Red teams test detection and response. Persistence is simulated to see if defenders notice — then fully removed and reported."},
      {q:"Which is a realistic detection for command-and-control traffic?", options:["Faster CPUs","Monitoring for periodic outbound beaconing and anomalous DNS","Longer passwords","Disabling logging"], answer:1, explain:"C2 often beacons on a schedule and may abuse DNS; network monitoring for these patterns is a core detection."},
      {q:"What must happen to any persistence mechanism established during an authorized test?", options:["It's left in place as a bonus","It's documented, fully removed during clean-up, and disclosed in the report","It's sold to the client","It's hidden from everyone"], answer:1, explain:"Everything must be reversible, removed, and reported. Leaving persistence behind is a serious professional and security failure."},
      {q:"MITRE ATT&CK is especially valuable because it:", options:["Provides ready-to-run malware","Catalogs adversary techniques in a way that helps defenders recognize them","Is a scanning tool","Grants authorization"], answer:1, explain:"ATT&CK documents real adversary tactics/techniques to help defenders detect and mitigate — ideal for learning this material responsibly."}
    ],
    refs: [
      {label:"MITRE ATT&CK — Persistence tactic", note:"attack.mitre.org/tactics/TA0003"},
      {label:"MITRE ATT&CK — Command and Control", note:"attack.mitre.org/tactics/TA0011"},
      {label:"MITRE D3FEND — defensive countermeasures", note:"d3fend.mitre.org"}
    ]
  },

  {
    code: "2.6",
    title: "Covering Tracks & Reporting",
    time: "2.5 hrs",
    kind: "lesson",
    summary: "Understand anti-forensics from the defender's side, then master the deliverable that defines your professional value: the report.",
    objectives: [
      "Explain anti-forensic techniques from a detection/defense perspective.",
      "Understand why ethical testers document rather than destroy.",
      "Structure a professional penetration-test report.",
      "Write findings that non-technical and technical readers can both act on."
    ],
    blocks: [
      {t:'note', k:'ethics', title:'Ethical testers do the opposite of covering tracks', x:"A criminal deletes logs to avoid detection. An ethical tester **documents everything and hands defenders the full trail** so they can improve. This lesson teaches anti-forensics so you understand what real attackers do to evade detection — which is exactly what lets you advise clients on **tamper-resistant logging and detection**. In an authorized engagement you never destroy real logs or evidence."},
      {t:'h', x:"Anti-forensics, from the defender's side"},
      {t:'p', x:"Attackers try to erase or obscure their presence: clearing or editing logs, deleting artifacts, timestomping files, and disabling monitoring. Knowing these techniques tells a defender exactly which protections matter:"},
      {t:'kv', x:[
        ["Log clearing/editing", "Ship logs off-host in real time to a central SIEM the attacker can't reach; make logs append-only."],
        ["Timestomping", "Detect timestamp anomalies; rely on centralized, signed log times."],
        ["Disabling monitoring", "Alert when security agents/EDR stop reporting."],
        ["Artifact deletion", "File-integrity monitoring and immutable audit trails."]
      ]},
      {t:'p', x:"The lesson for the client is nearly always the same: **you can't trust logs an attacker could reach.** Centralized, tamper-evident logging and monitoring is what turns 'we have no idea what happened' into a defensible investigation — which is the backbone of the incident-response and investigation work you're moving toward."},
      {t:'h', x:"The report: your actual product"},
      {t:'p', x:"Everything in this program exists to produce one thing: a report that makes the organization more secure. A brilliant test with a poor report is a failure; a modest test with an excellent report still delivers value. A professional report has a clear structure:"},
      {t:'ol', x:[
        "**Executive summary** — for leadership. Business-readable, risk-focused, no jargon. What's the overall risk, and what are the top priorities?",
        "**Scope & methodology** — what was tested, what wasn't, how, and when. Establishes credibility and boundaries.",
        "**Findings** — the core. Each finding: title, affected asset(s), severity (CVSS + contextual risk), plain-language impact, step-by-step reproduction with evidence, and concrete remediation.",
        "**Attack narrative** — for red-team reports: the story of how you moved from nothing to objective, mapped to detection opportunities.",
        "**Remediation roadmap** — prioritized, realistic fixes.",
        "**Appendices** — tools, raw data, scope details."
      ]},
      {t:'note', k:'tip', title:'The two-reader test', x:"Every finding must serve two readers. Could an executive grasp the risk from the impact statement alone? Could a developer fix it from the reproduction steps alone? Write each finding until both answers are yes. Severity language, screenshots, and precise steps are what get findings fixed."},
      {t:'h', x:"Writing severity and impact well"},
      {t:'p', x:"Translate technical findings into business risk. Don't write 'SQL injection in the id parameter'; write 'an unauthenticated attacker can read and modify all customer records via the search feature (confidentiality and integrity impact), rated High.' The technical detail goes in the reproduction steps; the impact statement speaks to risk. This translation skill — turning technical evidence into a clear, prioritized narrative for decision-makers — is precisely what distinguishes a senior practitioner, and it's where an analytics-and-communication background is a genuine advantage."}
    ],
    lab: {
      env: "Your accumulated engagement notes from 2.2–2.4",
      goal: "Produce a complete, professional penetration-test report.",
      steps: [
        "Read a couple of published, sanitized penetration-test reports to internalize structure and tone.",
        "Assemble your notes from lessons 2.2–2.4 into a full report: executive summary, scope & methodology, findings, and remediation roadmap.",
        "For a red-team framing, add a short attack narrative that maps each step to a detection opportunity a blue team could have used.",
        "Apply the two-reader test to every finding and revise.",
        "Add an anti-forensics-aware 'logging & monitoring recommendations' section based on lesson content."
      ],
      note: "This report — sanitized, no real targets — is a portfolio-grade artifact for cybersecurity job applications."
    },
    quiz: [
      {q:"Why do ethical testers document their actions rather than cover their tracks?", options:["To brag","To give defenders the full trail so they can detect, respond, and improve","To make the report longer","There's no reason"], answer:1, explain:"The ethical tester's value is helping defenders. Full documentation (the opposite of covering tracks) is what enables that."},
      {q:"The most important reason to centralize logs to a SIEM is that:", options:["It looks professional","Logs an attacker can reach can't be trusted; off-host, tamper-evident logs preserve the trail","It's faster","It reduces disk usage"], answer:1, explain:"Attackers target local logs. Centralized, tamper-evident logging preserves evidence and enables investigation."},
      {q:"Which report section is written specifically for non-technical leadership?", options:["The reproduction steps","The executive summary","The tool appendix","The raw scan output"], answer:1, explain:"The executive summary conveys overall risk and priorities in business language for decision-makers."},
      {q:"A finding passes the 'two-reader test' when:", options:["It uses the most technical language possible","An executive can grasp the risk AND a developer can fix it from the steps","It's under one sentence","It has no remediation"], answer:1, explain:"Good findings serve both a risk-focused executive and an implementation-focused developer."}
    ],
    refs: [
      {label:"PTES — Reporting", note:"pentest-standard.org"},
      {label:"Public pentest report samples", note:"github.com/juliocesarfort/public-pentesting-reports"},
      {label:"MITRE ATT&CK — Defense Evasion (for the anti-forensics context)", note:"attack.mitre.org/tactics/TA0005"},
      {label:"NIST SP 800-92 — log management", note:"csrc.nist.gov"}
    ]
  },

  {
    code: "2.7",
    title: "PROJECT · Red Team Operation",
    time: "6 hrs",
    kind: "project",
    summary: "Run a full, goal-oriented engagement lifecycle against an authorized target and deliver a red-team report with an attack narrative and detection recommendations.",
    objectives: [
      "Execute the complete lifecycle: recon → scanning → access → (reversible) persistence → reporting.",
      "Operate against a defined objective like a realistic adversary.",
      "Deliver a professional report with an attack narrative mapped to detection opportunities."
    ],
    blocks: [
      {t:'p', x:"This capstone mirrors the ND350 'Red Teaming Operations' project. You'll run a complete, goal-oriented engagement against an authorized target and produce the full professional deliverable — the artifact that proves you can do the work."},
      {t:'note', k:'ethics', title:'Target selection', x:"Use a legal, authorized environment: a Hack The Box Pro Lab, a multi-machine TryHackMe network, or your own isolated multi-VM lab. Define a clear objective (e.g. 'from external recon, obtain domain-administrator access and reach the target data store'). Nothing here touches a real organization without written authorization."},
      {t:'h', x:"Run the lifecycle"},
      {t:'ol', x:[
        "**Objective & RoE** — write your engagement objective and a self-imposed Rules-of-Engagement (scope, exclusions, no-destruction rule).",
        "**Reconnaissance** — build the attack-surface map.",
        "**Scanning & research** — fingerprint services and produce a ranked attack plan.",
        "**Gaining access** — achieve a foothold with minimal-impact proof; escalate only as the objective requires.",
        "**Maintaining access** — if the lab supports it, establish reversible, documented persistence and note the detection opportunities.",
        "**Reporting** — deliver the full report."
      ]},
      {t:'h', x:"The deliverable"},
      {t:'p', x:"A complete red-team report: executive summary, scope & methodology, an **attack narrative** telling the story from recon to objective, individual findings with evidence and remediation, a **detection & response** section mapping each phase of your attack to how the blue team could have caught it (using MITRE ATT&CK references), and appendices. Clean up every artifact you created and confirm it in the report."},
      {t:'note', k:'tip', title:'This is your headline portfolio piece', x:"A sanitized red-team report demonstrating the full lifecycle — with a clear attack narrative and mature detection recommendations — is compelling evidence for penetration-testing, red-team, and cyber-investigation roles. Treat it like a work sample you'd show an interviewer."}
    ],
    lab: {
      env: "Authorized multi-machine lab (HTB Pro Lab / THM network / your own)",
      goal: "Deliver a complete red-team engagement and report.",
      steps: [
        "Define objective + self-RoE and set up your engagement notes.",
        "Run the full lifecycle end-to-end, timestamping every action and capturing evidence.",
        "Write the red-team report with attack narrative and ATT&CK-mapped detection recommendations.",
        "Confirm all artifacts are cleaned up and documented.",
        "Do a final two-reader-test pass on every finding."
      ],
      note: "Legal, authorized targets only, from first packet to final report."
    },
    quiz: [
      {q:"A red-team report differs from a standard pentest report mainly by including:", options:["Fewer findings","An attack narrative and detection/response recommendations mapped to how a blue team could have caught each step","No executive summary","Only raw scan data"], answer:1, explain:"Red-team reports tell the attack story and, critically, map it to detection opportunities to improve the blue team."},
      {q:"At the end of an authorized engagement, artifacts you created should be:", options:["Left for the next tester","Cleaned up, documented, and confirmed removed in the report","Sold","Hidden"], answer:1, explain:"Clean-up and disclosure of everything you introduced is mandatory and stated in the report."}
    ],
    refs: [
      {label:"MITRE ATT&CK — full matrix for narrative mapping", note:"attack.mitre.org"},
      {label:"Hack The Box Pro Labs / TryHackMe networks", note:"hackthebox.com · tryhackme.com"},
      {label:"Red Team Development and Operations", note:"redteam.guide"}
    ]
  }

  ]
},

/* =====================  COURSE 3  ============================= */
{
  code: "3",
  title: "Capstone & Next Steps",
  time: "1 hr",
  blurb: "Consolidate what you've built, and chart the path from here into a cybersecurity career.",
  lessons: [

  {
    code: "3.1",
    title: "Consolidation & Career Path",
    time: "1 hr",
    kind: "orientation",
    summary: "Tie the whole program together, and map concrete next steps: certifications, practice, portfolio, and the pivot into professional cybersecurity — including investigation roles.",
    objectives: [
      "Review the full ethical-hacking lifecycle as one connected skill.",
      "Identify certifications and continued practice that match your goals.",
      "Assemble a portfolio from your two capstone projects.",
      "Map how offensive skills feed investigative and defensive careers."
    ],
    blocks: [
      {t:'p', x:"You've walked the entire arc: the legal and ethical foundation; vulnerability management; system, application, social, and OSINT auditing; and the full penetration-testing and red-team lifecycle from reconnaissance to reporting. The through-line is a single disciplined loop — understand, find, confirm, understand impact, and communicate — always inside authorization."},
      {t:'h', x:"Where to go next: certifications"},
      {t:'ul', x:[
        "**CompTIA Security+** — broad security fundamentals; a common baseline for hiring.",
        "**CompTIA PenTest+** — vendor-neutral penetration-testing cert aligned closely with this material.",
        "**eJPT (INE)** — practical, beginner-friendly entry pentest cert.",
        "**OSCP (OffSec)** — the respected, hands-on 'try harder' exam that maps directly to Course 2; a strong career accelerator.",
        "**GIAC (e.g. GPEN, GCIH)** — rigorous, respected, especially in enterprise and government.",
        "**For the investigation path** — GCFA/GCFE (forensics), GNFA (network forensics), and blue-team certs pair powerfully with offensive knowledge."
      ]},
      {t:'h', x:"Keep your hands on keyboards"},
      {t:'p', x:"Skills decay without practice. Maintain a steady cadence on Hack The Box and TryHackMe, follow along with new CVEs and write-ups, and consider bug-bounty programs (strictly within each program's scope) as a legal way to test real targets. Participate in CTFs for focused skill-building."},
      {t:'h', x:"Build your portfolio"},
      {t:'p', x:"Your two capstone reports — the ExampleCorp audit and the red-team operation — are the core of a portfolio. Sanitize them (no real targets, no sensitive data), publish write-ups of interesting lab boxes, and keep a public record of your learning. In cybersecurity hiring, demonstrated ability often outweighs credentials, and a clear, well-written report is a rare and valuable signal."},
      {t:'note', k:'tip', title:'The bridge to cyber investigation', x:"Offensive skills are a powerful foundation for investigative and threat-intelligence work. Knowing exactly how attackers do reconnaissance, gain access, persist, and cover tracks is precisely what lets an investigator read the evidence they leave behind. OSINT and link analysis — which you practiced in Course 1 — are core investigative techniques. The same methodical, evidence-first, well-documented mindset that makes a good tester makes a good investigator. You're not switching fields so much as adding the offensive lens to skills you already have."},
      {t:'h', x:"Stay ethical, stay current"},
      {t:'p', x:"The field moves fast and the ethical line never moves. Keep learning, keep practicing legally, always operate within authorization, disclose responsibly, and treat the people and data you encounter with care. That combination — sharp skills plus unquestionable ethics — is exactly what employers in this field are looking for."},
      {t:'note', k:'info', title:'You finished the manual', x:"Mark the lessons complete, revisit the labs you rushed, and pick your next certification target. From here, the best next step is simply to keep going — one authorized box, one write-up, one report at a time."}
    ],
    lab: {
      env: "Planning + portfolio assembly",
      goal: "Turn completion into momentum.",
      steps: [
        "Sanitize and polish your two capstone reports into portfolio pieces.",
        "Choose your next certification target based on your goal (e.g. PenTest+/eJPT to start, OSCP to accelerate, or a forensics cert for the investigation path).",
        "Set a weekly practice cadence (e.g. one HTB/THM box + one write-up per week).",
        "Write a short 'learning in public' plan: where you'll publish write-ups and track progress.",
        "Draft how you'll frame this program and your projects on your résumé and in interviews."
      ],
      note: "Consistency beats intensity. A sustainable weekly rhythm will take you further than occasional marathons."
    },
    quiz: [
      {q:"Which certification most directly maps to the hands-on Course 2 material and is known as a career accelerator?", options:["A generic online badge","OSCP (OffSec Certified Professional)","A typing certificate","None exist"], answer:1, explain:"The OSCP's hands-on exam closely mirrors the full-lifecycle, practical work in Course 2."},
      {q:"Why are offensive skills a strong foundation for cyber-investigation roles?", options:["They aren't related at all","Knowing how attackers operate lets investigators read the evidence attackers leave behind","Investigators never need technical skills","Only certifications matter"], answer:1, explain:"Understanding attacker behavior (recon, access, persistence, evasion) is exactly what enables reading forensic evidence — plus OSINT/link analysis are core investigative skills."},
      {q:"What is emphasized as the most valuable, transferable portfolio artifact from this program?", options:["A high CVSS score","Well-written, sanitized reports demonstrating the full methodology","A fast completion time","The number of tools installed"], answer:1, explain:"Clear, professional reports demonstrating end-to-end capability are a rare and valuable hiring signal."}
    ],
    refs: [
      {label:"OffSec — OSCP / PWK", note:"offsec.com"},
      {label:"CompTIA PenTest+ / Security+", note:"comptia.org"},
      {label:"SANS/GIAC certifications (incl. forensics for the investigation path)", note:"giac.org"},
      {label:"Hack The Box · TryHackMe — ongoing practice", note:"hackthebox.com · tryhackme.com"}
    ]
  }

  ]
}

];

if (typeof module !== 'undefined' && module.exports) { module.exports = CURRICULUM; }
