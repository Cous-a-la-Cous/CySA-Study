import type { DomainId } from "./types";

export interface GlossaryTerm {
  term: string;      // acronym or key term, e.g. "SIEM"
  name?: string;     // expansion, e.g. "Security Information and Event Management"
  def: string;       // exam-focused definition
  domain: DomainId;  // primary domain
}

// Searchable index of CS0-004 terms and abbreviations, organized by primary domain.
export const GLOSSARY: GlossaryTerm[] = [
  // ─── Domain 1: Security Operations ───
  { term: "SIEM", name: "Security Information and Event Management", def: "Central platform that aggregates, normalizes, and correlates logs from many sources to detect incidents and alert analysts.", domain: 1 },
  { term: "SOAR", name: "Security Orchestration, Automation, and Response", def: "Automates response workflows via playbooks — enrichment, quarantine, ticketing — to cut response time and analyst toil.", domain: 1 },
  { term: "EDR", name: "Endpoint Detection and Response", def: "Agent on endpoints recording process, file, registry, and network activity; supports isolation, remote shell, and rollback.", domain: 1 },
  { term: "XDR", name: "Extended Detection and Response", def: "Correlates telemetry across endpoint, network, email, and cloud layers — broader than EDR's endpoint-only view.", domain: 1 },
  { term: "NDR", name: "Network Detection and Response", def: "Analyzes network traffic and flow metadata to detect lateral movement, C2, and exfiltration that endpoints can't see.", domain: 1 },
  { term: "IDS", name: "Intrusion Detection System", def: "Monitors traffic or hosts for malicious patterns and alerts. Passive — detects but doesn't block.", domain: 1 },
  { term: "IPS", name: "Intrusion Prevention System", def: "Inline IDS that actively blocks malicious traffic. Can disrupt business traffic if signatures misfire.", domain: 1 },
  { term: "IOC", name: "Indicator of Compromise", def: "Forensic artifact tied to an intrusion: file hash, malicious IP/domain, registry key, mutex. Used for detection and blocking.", domain: 1 },
  { term: "IOA", name: "Indicator of Attack", def: "Evidence of attacker intent/behavior in progress (e.g., Office spawning PowerShell) — earlier warning than post-compromise IOCs.", domain: 1 },
  { term: "TTP", name: "Tactics, Techniques, and Procedures", def: "How adversaries operate: tactics (goals), techniques (methods), procedures (specific implementations). Mapped via ATT&CK.", domain: 1 },
  { term: "STIX", name: "Structured Threat Information eXpression", def: "Standardized format for describing threat intel — indicators, campaigns, threat actors — so tools can share it.", domain: 1 },
  { term: "TAXII", name: "Trusted Automated eXchange of Intelligence Information", def: "Transport protocol for exchanging STIX threat intel between organizations and platforms.", domain: 1 },
  { term: "ISAC", name: "Information Sharing and Analysis Center", def: "Sector-specific group (finance, healthcare, energy…) where members share threat intelligence relevant to their industry.", domain: 1 },
  { term: "OSINT", name: "Open-Source Intelligence", def: "Intelligence gathered from public sources — social media, breach dumps, DNS records, code repos.", domain: 1 },
  { term: "DGA", name: "Domain Generation Algorithm", def: "Malware technique generating many pseudo-random domains for C2, so blocklisting one domain doesn't kill the channel.", domain: 1 },
  { term: "C2", name: "Command and Control", def: "The channel malware uses to receive instructions and send results — beaconing intervals, DNS tunneling, domain fronting.", domain: 1 },
  { term: "UEBA", name: "User and Entity Behavior Analytics", def: "Baselines normal behavior for users/hosts and flags anomalies — primary tool for insider threat detection.", domain: 1 },
  { term: "DLP", name: "Data Loss Prevention", def: "Inspects data in motion/at rest and blocks or alerts on sensitive data leaving controlled boundaries.", domain: 1 },
  { term: "PCAP", name: "Packet Capture", def: "Raw recorded network traffic for deep analysis in tools like Wireshark — ground truth during investigations.", domain: 1 },
  { term: "NetFlow", name: "Network Flow metadata", def: "Summaries of conversations (who talked to whom, how much, when) — cheaper than PCAP, great for beaconing/exfil detection.", domain: 1 },
  { term: "YARA", name: "YARA rules", def: "Pattern-matching rules that identify and classify malware samples by strings and binary features.", domain: 1 },
  { term: "Sigma", name: "Sigma rules", def: "Vendor-neutral detection-rule format convertible into SIEM-specific queries — write once, deploy anywhere.", domain: 1 },
  { term: "ATT&CK", name: "MITRE ATT&CK", def: "Knowledge base of adversary tactics and techniques observed in real attacks; used to map detections and find coverage gaps.", domain: 1 },
  { term: "Kill Chain", name: "Cyber Kill Chain", def: "Lockheed Martin's 7-stage attack model: Recon → Weaponization → Delivery → Exploitation → Installation → C2 → Actions on Objectives.", domain: 1 },
  { term: "Diamond Model", name: "Diamond Model of Intrusion Analysis", def: "Framework linking four features of any intrusion event: adversary, capability, infrastructure, victim.", domain: 1 },
  { term: "Beaconing", name: "Beaconing", def: "Malware checking in with C2 at regular intervals — detectable as periodic, uniform connections to one destination.", domain: 1 },
  { term: "False Positive", name: "False Positive", def: "Alert on activity that's actually benign. High FP rates cause alert fatigue and desensitize analysts.", domain: 1 },
  { term: "False Negative", name: "False Negative", def: "Real malicious activity that detection missed — more dangerous than false positives because nothing alerts at all.", domain: 1 },
  { term: "MTTD", name: "Mean Time to Detect", def: "Average time from incident start to detection. Core SecOps effectiveness metric.", domain: 1 },
  { term: "Honeypot", name: "Honeypot / Honeytoken", def: "Decoy system, file, or credential that alerts when touched — legitimate users have no reason to interact with it.", domain: 1 },
  { term: "Hallucination", name: "AI Hallucination", def: "Generative AI producing plausible but fabricated content (e.g., a nonexistent CVE). Mitigate with human verification of AI output.", domain: 1 },
  { term: "Prompt Injection", name: "Prompt Injection", def: "Malicious instructions embedded in input that an AI model processes, hijacking its behavior.", domain: 1 },
  { term: "Model Poisoning", name: "Model Poisoning", def: "Corrupting an AI model's training data so the model behaves maliciously or unreliably.", domain: 1 },
  { term: "Event ID 4624", name: "Windows logon success", def: "Successful account logon. Correlated with bursts of 4625s, it can mark a successful brute force.", domain: 1 },
  { term: "Event ID 4625", name: "Windows logon failure", def: "Failed logon attempt. Volume and account spread distinguish brute force from spraying.", domain: 1 },
  { term: "Event ID 4688", name: "Windows process creation", def: "New process created. With command-line auditing enabled, catches encoded PowerShell and LOLBin abuse.", domain: 1 },
  { term: "LOLBins", name: "Living Off the Land Binaries", def: "Legitimate system tools (PowerShell, WMI, PsExec, certutil) abused by attackers to blend in with normal admin activity.", domain: 1 },
  { term: "DNS Tunneling", name: "DNS Tunneling", def: "Encoding data in DNS queries/responses for covert exfiltration or C2 — spotted by volume, TXT records, and odd subdomains.", domain: 1 },
  { term: "Password Spraying", name: "Password Spraying", def: "Trying one or two common passwords across MANY accounts to dodge lockouts — the opposite pattern of brute force.", domain: 1 },
  { term: "Credential Stuffing", name: "Credential Stuffing", def: "Replaying username/password pairs leaked from other breaches, betting on password reuse.", domain: 1 },
];

const GLOSSARY_D2: GlossaryTerm[] = [
  // ─── Domain 2: Vulnerability Management ───
  { term: "CVE", name: "Common Vulnerabilities and Exposures", def: "Unique identifier for a publicly known vulnerability (e.g., CVE-2024-1234) — the shared naming system for vulns.", domain: 2 },
  { term: "CVSS", name: "Common Vulnerability Scoring System", def: "Severity scoring (0–10) from exploitability and impact metrics. Base metrics are constant; temporal and environmental adjust for context.", domain: 2 },
  { term: "EPSS", name: "Exploit Prediction Scoring System", def: "Probability (0–1) that a CVE will be exploited in the wild in the next 30 days. Combines with CVSS for smarter prioritization.", domain: 2 },
  { term: "KEV", name: "CISA Known Exploited Vulnerabilities", def: "CISA's catalog of CVEs confirmed under active exploitation — KEV-listed vulns jump the patching queue regardless of CVSS.", domain: 2 },
  { term: "SBOM", name: "Software Bill of Materials", def: "Inventory of components inside a piece of software — the foundation for supply-chain risk analysis.", domain: 2 },
  { term: "SCA", name: "Software Composition Analysis", def: "Tooling that scans the SBOM/dependencies for known vulnerable libraries and license issues.", domain: 2 },
  { term: "SAST", name: "Static Application Security Testing", def: "Analyzes source code or binaries WITHOUT running them (white-box). Catches flaws early in development.", domain: 2 },
  { term: "DAST", name: "Dynamic Application Security Testing", def: "Tests the RUNNING application from outside (black-box), probing for exploitable behavior.", domain: 2 },
  { term: "Credentialed Scan", name: "Credentialed / Authenticated Scan", def: "Scanner logs into targets (SSH/WMI/SMB) to inspect patches and config from inside — deeper and more accurate than external scans.", domain: 2 },
  { term: "Passive Scanning", name: "Passive Scanning", def: "Infers devices and vulnerabilities by watching network traffic — zero probes sent, ideal for fragile OT/ICS environments.", domain: 2 },
  { term: "Agent-Based Scanning", name: "Agent-Based Scanning", def: "Local agents scan endpoints and report home whenever online — best visibility for roaming laptops that miss scan windows.", domain: 2 },
  { term: "Zero-Day", name: "Zero-Day", def: "Vulnerability unknown to the vendor with no patch available — only compensating controls mitigate it.", domain: 2 },
  { term: "Compensating Control", name: "Compensating Control", def: "Alternative safeguard (segmentation, WAF virtual patching, monitoring) when the primary fix isn't feasible; documented with an exception and expiry.", domain: 2 },
  { term: "ASM", name: "Attack Surface Management", def: "Continuous discovery and inventory of internet-facing assets — you can't protect what you don't know exists.", domain: 2 },
  { term: "CIS Benchmarks", name: "CIS Benchmarks", def: "Consensus-based hardening configuration standards for operating systems, cloud, and applications.", domain: 2 },
  { term: "STIG", name: "Security Technical Implementation Guide", def: "DISA's hardening standards — mandatory for US DoD systems, stricter sibling of CIS Benchmarks.", domain: 2 },
  { term: "CSPM", name: "Cloud Security Posture Management", def: "Continuously audits cloud environments for misconfigurations like public buckets and permissive security groups.", domain: 2 },
  { term: "IaC", name: "Infrastructure as Code", def: "Infrastructure defined in code (Terraform, CloudFormation) — scannable for misconfigurations before deployment (shift left).", domain: 2 },
  { term: "Configuration Drift", name: "Configuration Drift", def: "Systems silently departing from the approved secure baseline over time; detected by baseline compliance scanning.", domain: 2 },
  { term: "Gold Image", name: "Gold Image", def: "Pre-hardened OS template used for consistent, secure deployments — patch the image, not just the fleet.", domain: 2 },
  { term: "VM Escape", name: "Virtual Machine Escape", def: "Breaking out of a guest VM to reach the hypervisor or other guests — mitigated by hypervisor patching and hardware-assisted isolation.", domain: 2 },
  { term: "Container Escape", name: "Container Escape", def: "Breaking container isolation to reach the host — mitigated by least privilege, read-only filesystems, dropped capabilities.", domain: 2 },
  { term: "Shared Responsibility", name: "Shared Responsibility Model", def: "Cloud security split: provider secures the cloud itself, customer secures what's in it. Customer burden: IaaS > PaaS > SaaS.", domain: 2 },
  { term: "Shadow IT", name: "Shadow IT", def: "Unauthorized cloud services and apps outside IT visibility — unpatched, unscanned, and unknown to the vuln program.", domain: 2 },
  { term: "Backport", name: "Backporting", def: "Vendor applies a security fix to an older software version without bumping the version number — a classic cause of scanner false positives.", domain: 2 },
  { term: "XSS", name: "Cross-Site Scripting", def: "Injecting malicious scripts into web pages viewed by other users. Reflected, stored, or DOM-based.", domain: 2 },
  { term: "SQLi", name: "SQL Injection", def: "Attacker-supplied input altering database queries — preventable with parameterized queries/prepared statements.", domain: 2 },
  { term: "IDOR", name: "Insecure Direct Object Reference", def: "Accessing another user's data by modifying an object ID in the request — a broken access-control flaw.", domain: 2 },
  { term: "SSRF", name: "Server-Side Request Forgery", def: "Tricking a server into making requests to internal resources — notorious for hitting cloud metadata endpoints.", domain: 2 },
  { term: "OWASP", name: "Open Worldwide Application Security Project", def: "Community behind the Top 10 web app risks, testing guides, and tools like ZAP.", domain: 2 },
  { term: "Remediation SLA", name: "Remediation SLA/SLO", def: "Governance-set deadlines for fixing vulnerabilities by severity (e.g., critical in 7 days) — the metric vuln programs report against.", domain: 2 },
];

const GLOSSARY_D3: GlossaryTerm[] = [
  // ─── Domain 3: Incident Response & Management ───
  { term: "IRP", name: "Incident Response Plan", def: "The documented plan for responding to incidents: phases, roles, escalation paths, communication procedures.", domain: 3 },
  { term: "Playbook", name: "Playbook", def: "Strategic response workflow for an incident type (e.g., ransomware) — coordinates the overall response.", domain: 3 },
  { term: "Runbook", name: "Runbook", def: "Step-by-step tactical procedure executing part of a playbook — the analyst's checklist.", domain: 3 },
  { term: "Containment", name: "Containment", def: "Limiting an incident's spread — isolating hosts, disabling accounts, blocking C2 — before eradication begins.", domain: 3 },
  { term: "Eradication", name: "Eradication", def: "Removing all malware, persistence mechanisms, and attacker access points so recovery is safe.", domain: 3 },
  { term: "Recovery", name: "Recovery", def: "Restoring systems from clean backups, verifying integrity, and monitoring closely for reinfection.", domain: 3 },
  { term: "Lessons Learned", name: "Post-Incident Activity", def: "Post-incident review: root cause analysis, what worked, what didn't, and concrete improvement actions.", domain: 3 },
  { term: "RCA", name: "Root Cause Analysis", def: "Identifying the underlying cause (not just symptoms) — the 5 Whys technique repeatedly asks 'why'.", domain: 3 },
  { term: "Chain of Custody", name: "Chain of Custody", def: "Documented log of who handled evidence, when, where, and why — required for legal admissibility.", domain: 3 },
  { term: "Order of Volatility", name: "Order of Volatility", def: "Collect most-fragile evidence first: registers/cache → RAM → swap → disk → archived logs and backups.", domain: 3 },
  { term: "Forensic Image", name: "Forensic Image", def: "Bit-for-bit copy of a storage device, hash-verified. Analysts work on copies; the original stays pristine.", domain: 3 },
  { term: "Memory Acquisition", name: "Memory Acquisition", def: "Capturing RAM before shutdown — holds decryption keys, injected code, live sessions, and C2 evidence lost at power-off.", domain: 3 },
  { term: "Static Analysis", name: "Static Malware Analysis", def: "Examining malware without executing it — strings, headers, imports, hashes.", domain: 3 },
  { term: "Dynamic Analysis", name: "Dynamic Malware Analysis", def: "Executing malware in an instrumented sandbox to observe runtime behavior: file drops, registry changes, callbacks.", domain: 3 },
  { term: "Sandbox", name: "Sandbox", def: "Isolated, instrumented environment for safely detonating suspicious files and observing behavior.", domain: 3 },
  { term: "Tabletop Exercise", name: "Tabletop Exercise", def: "Discussion-based walkthrough of a hypothetical incident to validate the IR plan without touching production.", domain: 3 },
  { term: "Red Team", name: "Red Team", def: "Offensive testers emulating real adversaries against your defenses.", domain: 3 },
  { term: "Blue Team", name: "Blue Team", def: "Defenders — detection, response, hardening. Your role as a CySA+ analyst.", domain: 3 },
  { term: "Purple Team", name: "Purple Team", def: "Red and blue collaborating so attack simulations directly improve detections.", domain: 3 },
  { term: "Hacktivist", name: "Hacktivist", def: "Threat actor motivated by political or social causes rather than money or espionage.", domain: 3 },
  { term: "Nation-State Actor", name: "Nation-State / APT", def: "Government-backed actor with deep resources and patience — advanced persistent threat (APT).", domain: 3 },
  { term: "Insider Threat", name: "Insider Threat", def: "Harm from someone with legitimate access — malicious (intentional) or negligent (accidental).", domain: 3 },
  { term: "Dwell Time", name: "Dwell Time", def: "How long an attacker sits undetected in the environment — lower is better; drives hunting programs.", domain: 3 },
  { term: "Isolation vs Segmentation", name: "Isolation vs Segmentation", def: "Isolation cuts a host off during an incident; segmentation is the pre-built network design that makes isolation fast and safe.", domain: 3 },
];

const GLOSSARY_D4: GlossaryTerm[] = [
  // ─── Domain 4: Reporting & Communication ───
  { term: "MTTR", name: "Mean Time to Respond/Repair", def: "Average time from detection to containment/resolution — the response-side counterpart to MTTD.", domain: 4 },
  { term: "MTBF", name: "Mean Time Between Failures", def: "Average uptime between failures — a reliability metric for systems and services.", domain: 4 },
  { term: "KPI", name: "Key Performance Indicator", def: "Metric tracking program performance (patch rates, MTTD trends) — what management dashboards show.", domain: 4 },
  { term: "KRI", name: "Key Risk Indicator", def: "Forward-looking metric signaling rising risk (aging unpatched vulns, expired certs) before incidents happen.", domain: 4 },
  { term: "Risk Register", name: "Risk Register", def: "Living document tracking identified risks, owners, scores, and treatment plans.", domain: 4 },
  { term: "Risk Appetite", name: "Risk Appetite / Tolerance", def: "How much risk the organization is willing to accept — the yardstick for escalation and acceptance decisions.", domain: 4 },
  { term: "Risk Transfer", name: "Risk Transfer", def: "Shifting financial risk to a third party — cyber insurance is the classic example.", domain: 4 },
  { term: "Risk Acceptance", name: "Risk Acceptance", def: "Formally choosing to live with a risk because mitigation costs more than the exposure — documented, time-bound.", domain: 4 },
  { term: "RPO", name: "Recovery Point Objective", def: "How much data loss is tolerable, measured in time — drives backup frequency.", domain: 4 },
  { term: "RTO", name: "Recovery Time Objective", def: "How quickly systems must be restored after an outage — drives recovery architecture.", domain: 4 },
  { term: "GDPR", name: "General Data Protection Regulation", def: "EU privacy law. Breach notification to the supervisory authority without undue delay, within 72 hours where feasible.", domain: 4 },
  { term: "HIPAA", name: "Health Insurance Portability and Accountability Act", def: "US law protecting patient health information (PHI) — dictates handling and breach notification for healthcare data.", domain: 4 },
  { term: "PCI DSS", name: "Payment Card Industry Data Security Standard", def: "Industry standard for protecting cardholder data; applies to anyone processing credit cards.", domain: 4 },
  { term: "Executive Summary", name: "Executive Summary", def: "Leadership-facing report: business impact, risk, trends, and decisions needed — no packet captures.", domain: 4 },
  { term: "Due Diligence", name: "Due Diligence / Due Care", def: "Documented evidence that reasonable security controls and processes were followed — your legal cover after an incident.", domain: 4 },
  { term: "Separation of Duties", name: "Separation of Duties", def: "Splitting critical tasks among multiple people so no one person can commit fraud or catastrophic error alone.", domain: 4 },
];

export const ALL_GLOSSARY: GlossaryTerm[] = [...GLOSSARY, ...GLOSSARY_D2, ...GLOSSARY_D3, ...GLOSSARY_D4];
