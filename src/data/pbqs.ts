import type { PBQ } from "./types";

// Performance-based questions — exam-style sims modeled on the formats CompTIA
// uses for CySA+ PBQs: sequencing, matching, and log/scenario analysis.
export const PBQS: PBQ[] = [
  {
    kind: "ordering",
    id: "pbq-ir-lifecycle",
    domain: 3,
    title: "Incident response lifecycle",
    prompt:
      "Your organization just detected ransomware on a file server. Arrange the incident response phases in the order the IR plan says they must be executed.",
    items: [
      "Preparation — plans, playbooks, tools, and training in place before incidents",
      "Detection & Analysis — validate the alert, scope the impact, declare the incident",
      "Containment — isolate affected hosts to stop the spread",
      "Eradication — remove malware, persistence, and attacker access",
      "Recovery — restore systems from clean backups and monitor closely",
      "Post-Incident Activity — lessons learned, root cause analysis, improvements",
    ],
    explanation:
      "The IR lifecycle always runs Preparation → Detection & Analysis → Containment → Eradication → Recovery → Post-Incident Activity. Preparation precedes any incident. You cannot eradicate before containing (the attacker is still active), and you cannot safely recover before eradicating (you'd restore onto a compromised foothold). Lessons learned close the loop and feed back into preparation.",
  },
  {
    kind: "ordering",
    id: "pbq-kill-chain",
    domain: 3,
    title: "Cyber Kill Chain",
    prompt:
      "Arrange the seven stages of the Lockheed Martin Cyber Kill Chain in order, from the attacker's first move to their end goal.",
    items: [
      "Reconnaissance — research and select targets",
      "Weaponization — build the payload (e.g., malicious document)",
      "Delivery — transmit the weapon to the target",
      "Exploitation — trigger the vulnerability/execution",
      "Installation — implant persistence on the victim",
      "Command & Control — establish the outbound channel",
      "Actions on Objectives — exfiltrate, encrypt, destroy",
    ],
    explanation:
      "Reconnaissance → Weaponization → Delivery → Exploitation → Installation → Command & Control → Actions on Objectives. Defensive value: every stage is a chance to break the chain, and the earlier you break it, the cheaper it is. Detecting at Delivery or Exploitation (mail filtering, sandboxing) prevents the far costlier Installation and C2 stages.",
  },
  {
    kind: "ordering",
    id: "pbq-volatility",
    domain: 3,
    title: "Order of volatility",
    prompt:
      "You arrive at a running, compromised server that must be imaged. Arrange the evidence sources in the order they should be collected — MOST volatile (lost first) to LEAST volatile.",
    items: [
      "CPU registers and cache",
      "System RAM (running processes, connections, encryption keys)",
      "Swap / page file",
      "Disk — forensic image of the drive",
      "Archived logs and backups stored off the system",
    ],
    explanation:
      "Collect from most volatile to least volatile: registers/cache vanish instantly, RAM disappears at power-off (and holds decryption keys, injected code, live sessions), swap survives a bit longer, disk persists until overwritten, and archived logs/backups are stablest. This is why 'pull the plug' is usually wrong for a running compromised system — it destroys the most valuable evidence.",
  },
  {
    kind: "matching",
    id: "pbq-tool-match",
    domain: 2,
    title: "Match the tool to the job",
    prompt:
      "A vulnerability management program needs the right tool for each task. Match each tool to its PRIMARY purpose.",
    pairs: [
      { left: "Nmap", right: "Host discovery, port scanning, and service/OS fingerprinting" },
      { left: "Nessus", right: "Network vulnerability scanning with credentialed checks" },
      { left: "Burp Suite", right: "Web application testing via intercepting proxy" },
      { left: "ScoutSuite", right: "Cloud configuration auditing (AWS/Azure/GCP misconfigurations)" },
      { left: "Trivy", right: "Container image and IaC vulnerability scanning" },
      { left: "Metasploit", right: "Exploitation framework for validating vulnerabilities" },
    ],
    explanation:
      "Tool-to-purpose mapping is guaranteed exam material. Nmap discovers, Nessus scans for vulns, Burp/ZAP test web apps, ScoutSuite/Prowler audit cloud posture, Trivy/Checkov scan containers and IaC, and Metasploit actively exploits to validate. Notice the pattern: discovery → assessment → validation is the vuln-management toolchain order.",
  },
  {
    kind: "matching",
    id: "pbq-attack-tactics",
    domain: 1,
    title: "MITRE ATT&CK tactics",
    prompt:
      "An alert report references ATT&CK tactics. Match each tactic to what the adversary is trying to accomplish at that stage.",
    pairs: [
      { left: "Initial Access", right: "Get the first foothold (e.g., phishing link execution)" },
      { left: "Persistence", right: "Survive reboots and credential changes (e.g., registry Run keys)" },
      { left: "Privilege Escalation", right: "Gain admin/SYSTEM-level rights" },
      { left: "Defense Evasion", right: "Avoid detection (e.g., disabling logging, timestomping)" },
      { left: "Credential Access", right: "Steal credentials (e.g., dumping LSASS memory)" },
      { left: "Exfiltration", right: "Move stolen data out of the network" },
    ],
    explanation:
      "Tactics are the adversary's goals (the 'why'); techniques are the specific methods (the 'how'). Mapping alerts to tactics tells you where the attacker is in the intrusion — seeing Persistence means they already have access, while seeing Exfiltration means containment is urgent. LSASS dumping is the classic Credential Access technique (T1003).",
  },
  {
    kind: "matching",
    id: "pbq-event-ids",
    domain: 1,
    title: "Windows Security Event IDs",
    prompt:
      "You're writing SIEM detection rules. Match each Windows Security Event ID to the activity it records.",
    pairs: [
      { left: "4624", right: "An account successfully logged on" },
      { left: "4625", right: "A logon attempt FAILED" },
      { left: "4672", right: "Special (admin-equivalent) privileges assigned to a new logon" },
      { left: "4688", right: "A new process was created" },
      { left: "4740", right: "A user account was locked out" },
    ],
    explanation:
      "These five are the workhorses of Windows detection: bursts of 4625s followed by a 4624 signal brute force; 4672 flags privileged logons worth watching; 4688 (with command-line auditing) catches suspicious process launches like encoded PowerShell; 4740 waves indicate lockout-policy triggers from spraying or brute forcing.",
  },
  {
    kind: "matching",
    id: "pbq-ioc-types",
    domain: 1,
    title: "Classify the indicators",
    prompt:
      "A threat intel report lists artifacts from an intrusion. Match each artifact to the type of indicator it is.",
    pairs: [
      { left: "44d88612fea8a8f36de82e1278abb02f", right: "File hash — identifies a known malicious binary" },
      { left: "cdn-metrics-update.net", right: "Domain indicator — possible C2 or staging infrastructure" },
      { left: "185.220.101.47", right: "IP indicator — known Tor exit node / hostile infrastructure" },
      { left: "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run\\svc-update", right: "Host artifact — registry-based persistence" },
      { left: "Global\\msvcsvc_1209", right: "Host artifact — mutex used by the malware family" },
    ],
    explanation:
      "IOCs split into network indicators (IPs, domains, URLs) and host artifacts (hashes, registry keys, mutexes, file paths). Per the Pyramid of Pain, hashes are trivial for attackers to change, IPs and domains slightly harder, and behavioral artifacts costliest — so detect at the highest level you can while still blocking the cheap ones at the perimeter.",
  },
  {
    kind: "matching",
    id: "pbq-containment-match",
    domain: 3,
    title: "Choose the containment play",
    prompt:
      "Four incidents hit at once. Match each scenario to the MOST appropriate first containment action.",
    pairs: [
      { left: "Ransomware spreading laterally via SMB", right: "Isolate affected hosts/VLANs at the network level" },
      { left: "Compromised user credentials in use from foreign IPs", right: "Disable the account and force credential reset" },
      { left: "Malicious attachment delivered to 40 mailboxes", right: "Purge the message from all mailboxes and block the sender" },
      { left: "Host beaconing to a known C2 domain every 60s", right: "Sinkhole/block the domain at egress DNS and isolate the host" },
    ],
    explanation:
      "Containment matches the attack vector: network-borne spread → network isolation; identity compromise → account disablement; email-borne → mailbox purge and sender block; C2 → cut the channel at DNS/egress. In every case, containment buys time for eradication — and evidence preservation (memory, logs) should happen alongside isolation, not after reimaging.",
  },
  {
    kind: "matching",
    id: "pbq-audience-comms",
    domain: 4,
    title: "Tailor incident communication",
    prompt:
      "A data breach affecting customer records must be communicated. Match each audience to what they need to receive.",
    pairs: [
      { left: "Executive leadership", right: "Business impact, risk level, decisions needed, and timeline" },
      { left: "Technical responders", right: "IOCs, affected systems, and specific containment steps" },
      { left: "Legal / privacy counsel", right: "Data types involved and regulatory notification obligations" },
      { left: "Affected customers", right: "What happened, what data was affected, and protective steps to take" },
      { left: "Regulator (e.g., under GDPR)", right: "Formal notification without undue delay — within 72 hours where required" },
    ],
    explanation:
      "Same incident, five different messages. Executives need decisions framed as business risk, not packet captures. Responders need technical specifics. Legal owns notification duties. Customers need plain-language facts and actions. Regulators have hard clocks — GDPR's 72-hour authority notification is the canonical example. Sending the wrong content to the wrong audience is itself a reporting failure.",
  },
];

// Log-analysis and scenario multi-selects (select ALL that apply)
const PBQS_LOGS: PBQ[] = [
  {
    kind: "multiselect",
    id: "pbq-log-bruteforce",
    domain: 1,
    title: "Analyze the authentication log",
    prompt:
      "A VPN gateway log is shown below. Select EVERY line that is consistent with a brute-force / password-guessing attack.",
    scenario: `03:12:01 sshd[881]: Failed password for admin from 203.0.113.44 port 51122
03:12:04 sshd[881]: Failed password for root from 203.0.113.44 port 51124
03:12:07 sshd[881]: Failed password for jsmith from 203.0.113.44 port 51126
03:12:10 sshd[881]: Accepted password for jsmith from 203.0.113.44 port 51128
09:15:42 sshd[912]: Accepted password for analyst1 from 198.51.100.7 port 62001
09:16:03 sshd[912]: session opened for user analyst1 by (uid=0)`,
    options: [
      "03:12:01 Failed password for admin from 203.0.113.44",
      "03:12:04 Failed password for root from 203.0.113.44",
      "03:12:07 Failed password for jsmith from 203.0.113.44",
      "03:12:10 Accepted password for jsmith from 203.0.113.44",
      "09:15:42 Accepted password for analyst1 from 198.51.100.7",
      "09:16:03 session opened for user analyst1",
    ],
    answers: [0, 1, 2, 3],
    explanation:
      "Lines 1–4 are the attack: rapid failures against different accounts from one external IP at 3 AM, followed by a SUCCESS from that same IP — that's the worst line in the log, because it means the guessing worked. Lines 5–6 are normal morning activity from a known internal-range admin address. Response: treat jsmith as compromised (reset credentials, review their session), block 203.0.113.44, and hunt for any other logons from it.",
  },
  {
    kind: "multiselect",
    id: "pbq-log-exfil",
    domain: 1,
    title: "Spot the exfiltration",
    prompt:
      "Egress logs from last night are shown below. Select EVERY entry that suggests data exfiltration or covert C2.",
    scenario: `02:14:11 SRC=10.0.4.22 DST=198.51.100.9   PROTO=TCP/443 BYTES_OUT=1.2 GB
13:40:02 SRC=10.0.4.23 DST=cdn.example.com        PROTO=TCP/443 BYTES_OUT=2 MB
02:15:33 SRC=10.0.4.22 DNS QUERY  xk28f9.a1b2.data-relay-example.net
11:02:47 SRC=10.0.4.25 DST=mail.example.com       PROTO=TCP/587 BYTES_OUT=400 KB
02:16:05 SRC=10.0.4.22 DNS TXT    repeated queries, 900 MB total to data-relay-example.net
14:22:19 SRC=10.0.4.23 DST=update.vendor.com      PROTO=TCP/443 BYTES_OUT=1 MB`,
    options: [
      "02:14 — 1.2 GB outbound from 10.0.4.22 to 198.51.100.9 over TCP/443",
      "13:40 — 2 MB from 10.0.4.23 to cdn.example.com",
      "02:15 — DNS query for xk28f9.a1b2.data-relay-example.net from 10.0.4.22",
      "11:02 — 400 KB from 10.0.4.25 to the company mail server",
      "02:16 — 900 MB of DNS TXT queries from 10.0.4.22 to data-relay-example.net",
      "14:22 — 1 MB from 10.0.4.23 to update.vendor.com",
    ],
    answers: [0, 2, 4],
    explanation:
      "All three 10.0.4.22 entries are hostile: a 1.2 GB outbound transfer at 2 AM, a query for a random-looking subdomain (DGA pattern), and 900 MB of DNS TXT traffic — classic DNS tunneling. The port-443 disguise doesn't make bulk upload benign. The other three lines are small, daytime, and to known-good destinations. Note the investigation value of correlating: any single line might be explainable, but one host doing all three at 2 AM is a confirmed incident.",
  },
  {
    kind: "multiselect",
    id: "pbq-vuln-priority",
    domain: 2,
    title: "Patch first: you can only fix two this cycle",
    prompt:
      "Scanner output is below. Select the TWO vulnerabilities that should be remediated FIRST.",
    scenario: `CVE-A  CVSS 9.8  EPSS 0.94  CISA KEV: YES  Asset: internet-facing payment server
CVE-B  CVSS 7.5  EPSS 0.02  CISA KEV: no   Asset: internal isolated test VM
CVE-C  CVSS 5.0  EPSS 0.40  CISA KEV: no   Asset: internal file server
CVE-D  CVSS 8.1  EPSS 0.71  CISA KEV: no   Asset: internet-facing VPN gateway; public exploit code`,
    options: [
      "CVE-A — 9.8 critical, highest exploitation probability, KEV-listed, payment server",
      "CVE-B — high severity but no exploitation evidence, isolated test asset",
      "CVE-C — medium severity, internal only",
      "CVE-D — high EPSS, public exploit, internet-facing remote-access gateway",
    ],
    answers: [0, 3],
    explanation:
      "Prioritization is exploitability × exposure × asset value, not CVSS alone. CVE-A wins every axis: critical score, 94% near-term exploitation probability, actively exploited (KEV), on a crown-jewel internet-facing asset. CVE-D combines a high EPSS, public exploit code, and a remote-access gateway — the path attackers want most. CVE-B's high CVSS is deflated by zero exploitation evidence and isolation; CVE-C is medium and internal. This is exactly how EPSS + KEV + asset criticality reorders a CVSS-only queue.",
  },
  {
    kind: "multiselect",
    id: "pbq-siem-rule",
    domain: 1,
    title: "Build the password-spraying rule",
    prompt:
      "You're writing a SIEM correlation rule to detect password spraying specifically (NOT ordinary brute force). Select EVERY condition that belongs in the rule.",
    options: [
      "Many failed logons (Event 4625) across MANY DIFFERENT accounts",
      "Attempts concentrated within a short time window",
      "Failures originating from one or a small set of source IPs",
      "A single account failing hundreds of logons in a minute",
      "A successful logon to one of the targeted accounts from the same source shortly after the failures",
    ],
    answers: [0, 1, 2, 4],
    explanation:
      "Spraying tries one or two common passwords across MANY accounts to dodge lockout policies — so the rule keys on breadth (many accounts), tempo (short window), and source concentration (few IPs). Option 3 is the opposite pattern: many failures against ONE account is classic brute force and deserves its own rule. Option 5 isn't required for detection, but correlating a post-spray success from the same source upgrades the alert to a likely compromise.",
  },
];

export const ALL_PBQS: PBQ[] = [...PBQS, ...PBQS_LOGS];

