import type { ContentBlock } from "./blog-posts";

export type ProjectContent = {
  projectId: string;
  tagline: string;
  content: ContentBlock[];
};

export const projectContents: ProjectContent[] = [
  {
    projectId: "securevault",
    tagline:
      "Zero-knowledge encryption for the paranoid — because your passwords deserve better than plaintext.",
    content: [
      { type: "heading", text: "The Problem", level: 2 },
      {
        type: "paragraph",
        text: "Password managers are a single point of failure. If the vault is breached, every credential is exposed. Most commercial solutions store encrypted data alongside the decryption metadata, creating a dangerous coupling. SecureVault was built to eliminate that risk entirely.",
      },
      {
        type: "callout",
        variant: "info",
        text: "SecureVault uses a zero-knowledge architecture — the server never sees your master password or any unencrypted data. Even a complete server compromise reveals nothing.",
      },
      { type: "heading", text: "Solution Overview", level: 2 },
      {
        type: "paragraph",
        text: "SecureVault implements a zero-knowledge architecture where the client handles all cryptographic operations. The server stores only encrypted blobs and never has access to plaintext credentials or the master key. Key derivation uses Argon2id with configurable memory and iteration parameters, producing a 256-bit key that never leaves the client.",
      },
      {
        type: "code",
        language: "typescript",
        filename: "crypto/vault.ts",
        code: `import { argon2id } from "@noble/hashes/argon2";
import { gcm } from "@noble/ciphers/aes";
import { randomBytes } from "@noble/ciphers/webcrypto";

export async function deriveKey(
  password: string,
  salt: Uint8Array
): Promise<Uint8Array> {
  return argon2id(password, salt, {
    t: 3,        // iterations
    m: 65536,    // 64MB memory
    p: 4,        // parallelism
    dkLen: 32,   // 256-bit key
  });
}

export function encrypt(plaintext: string, key: Uint8Array): EncryptedBlob {
  const nonce = randomBytes(12);
  const cipher = gcm(key, nonce);
  const ciphertext = cipher.encrypt(new TextEncoder().encode(plaintext));
  return { nonce, ciphertext };
}`,
      },
      { type: "heading", text: "Key Features", level: 2 },
      {
        type: "list",
        items: [
          "AES-256-GCM encryption with Argon2id key derivation (64MB memory-hard)",
          "Biometric unlock via WebAuthn — fingerprint or face ID on supported devices",
          "Secure sharing with X25519 key exchange — share credentials without exposing your master key",
          "Breach monitoring integration — automatic alerts when credentials appear in known data breaches",
          "Offline-first architecture — full vault access without internet connectivity",
          "End-to-end encrypted sync across devices via conflict-free replicated data types (CRDTs)",
        ],
      },
      {
        type: "terminal",
        command: "securevault audit --check-breaches --verbose",
        output: `Scanning 247 stored credentials...
✓ 241 credentials — no known breaches
⚠ 3 credentials — password reuse detected
✗ 2 credentials — found in recent breach (HaveIBeenPwned)
  → user@example.com (breached 2024-01-15)
  → admin@legacy-app.io (breached 2024-02-03)

Recommendation: Rotate compromised credentials immediately.
Overall vault health: 97.6% — GOOD`,
      },
      { type: "heading", text: "Architecture", level: 2 },
      {
        type: "paragraph",
        text: "The system is split into three layers: a React frontend handling all crypto operations, a stateless Node.js API that stores and retrieves encrypted blobs, and a PostgreSQL database with row-level security policies. The frontend uses Web Workers to offload Argon2id computation, preventing UI blocking during key derivation.",
      },
      {
        type: "code",
        language: "sql",
        filename: "migrations/001_vault_rls.sql",
        code: `-- Row-level security: users can only access their own vaults
ALTER TABLE vaults ENABLE ROW LEVEL SECURITY;

CREATE POLICY vault_owner_policy ON vaults
  USING (owner_id = current_setting('app.current_user_id')::uuid)
  WITH CHECK (owner_id = current_setting('app.current_user_id')::uuid);`,
      },
      { type: "heading", text: "Results & Impact", level: 2 },
      {
        type: "list",
        items: [
          "12,000+ active users managing 2.8M+ encrypted credentials",
          "Zero security incidents since launch — validated by independent audit (NCC Group)",
          "Key derivation completes in <800ms on mid-range mobile devices",
          "99.97% uptime over 18 months of production operation",
          "Open-sourced the crypto core — adopted by 3 other password managers",
        ],
      },
    ],
  },
  {
    projectId: "threatmap",
    tagline:
      "See every attack. Everywhere. In real time.",
    content: [
      { type: "heading", text: "The Problem", level: 2 },
      {
        type: "paragraph",
        text: "Security operations centers drown in alerts — thousands per day from firewalls, IDS sensors, endpoint agents, and threat intel feeds. The raw data is there, but analysts lack spatial and temporal context. Which attacks are coordinated? Where are they originating? What infrastructure is being targeted? ThreatMap transforms noise into actionable intelligence.",
      },
      { type: "heading", text: "Solution Overview", level: 2 },
      {
        type: "paragraph",
        text: "ThreatMap ingests threat intelligence feeds from multiple sources (MISP, OTX, AbuseIPDB) and correlates them with internal network telemetry. Indicators of compromise are geolocated and rendered on an interactive 3D globe using Three.js. Attack patterns emerge visually — botnets light up as coordinated arcs, APT campaigns cluster around target regions, and DDoS attacks pulse with intensity proportional to traffic volume.",
      },
      {
        type: "code",
        language: "python",
        filename: "ingest/correlator.py",
        code: `from elasticsearch import AsyncElasticsearch
from datetime import datetime, timedelta

class ThreatCorrelator:
    """Correlates indicators across multiple threat intel feeds."""

    def __init__(self, es: AsyncElasticsearch):
        self.es = es
        self.correlation_window = timedelta(hours=1)

    async def correlate(self, indicator: dict) -> list[dict]:
        """Find related indicators within the correlation window."""
        query = {
            "bool": {
                "must": [
                    {"range": {
                        "timestamp": {
                            "gte": indicator["timestamp"] - self.correlation_window,
                            "lte": indicator["timestamp"] + self.correlation_window,
                        }
                    }},
                ],
                "should": [
                    {"match": {"source_ip": indicator["source_ip"]}},
                    {"match": {"target_port": indicator["target_port"]}},
                    {"match": {"malware_family": indicator.get("malware_family", "")}},
                ],
                "minimum_should_match": 1,
            }
        }
        result = await self.es.search(index="threat-intel", body={"query": query})
        return [hit["_source"] for hit in result["hits"]["hits"]]`,
      },
      { type: "heading", text: "Key Features", level: 2 },
      {
        type: "list",
        items: [
          "Real-time 3D globe visualization with attack arcs, heatmaps, and cluster analysis",
          "Multi-source threat intel ingestion — MISP, OTX, AbuseIPDB, custom STIX/TAXII feeds",
          "Automated IOC correlation with configurable time windows and confidence scoring",
          "Historical playback — replay attack patterns over any time range to identify trends",
          "WebSocket-based live updates — sub-second latency from detection to visualization",
          "Alert prioritization engine using MITRE ATT&CK framework mapping",
        ],
      },
      {
        type: "terminal",
        command: "threatmap status --live",
        output: `ThreatMap v2.4.1 — Live Dashboard Status
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Active feeds:     7/7 connected
Ingest rate:      2,847 events/sec
Correlation lag:  12ms (p99)
Active sessions:  34 analysts online
Threat level:     ELEVATED

Top attack vectors (last 1h):
  1. SSH brute force    — 12,847 events  (↑ 23%)
  2. SQL injection      — 4,291 events   (↓ 8%)
  3. DNS exfiltration   — 1,038 events   (↑ 156%)  ⚠ ANOMALY
  4. Port scanning      — 891 events     (→ stable)`,
      },
      { type: "heading", text: "Architecture", level: 2 },
      {
        type: "paragraph",
        text: "The backend is a Python asyncio pipeline: ingest workers pull from feeds, normalize events into a common schema, and push to ElasticSearch. A correlation engine runs continuously, grouping related indicators and computing confidence scores. The frontend connects via WebSocket, receiving pre-aggregated updates optimized for rendering. Three.js handles the globe with instanced geometries for performance — we render 50,000+ simultaneous attack indicators at 60fps.",
      },
      { type: "heading", text: "Results & Impact", level: 2 },
      {
        type: "list",
        items: [
          "Deployed across 3 SOC teams monitoring 15,000+ endpoints",
          "Reduced mean time to detect (MTTD) by 43% in first quarter of deployment",
          "Processes 250M+ threat indicators daily with <15ms correlation latency",
          "Identified 2 previously unknown APT campaigns through spatial correlation",
          "Used in 12 incident response engagements to trace attack infrastructure",
        ],
      },
    ],
  },
  {
    projectId: "shellguard",
    tagline:
      "An AI-powered WAF that learns what normal looks like — then blocks everything else.",
    content: [
      { type: "heading", text: "The Problem", level: 2 },
      {
        type: "paragraph",
        text: "Traditional web application firewalls rely on signature-based detection — known attack patterns matched against incoming requests. This fails catastrophically against zero-day exploits, novel injection techniques, and sophisticated attackers who craft payloads specifically to evade regex-based rules. The security industry needed an adaptive approach.",
      },
      { type: "heading", text: "Solution Overview", level: 2 },
      {
        type: "paragraph",
        text: "ShellGuard takes a fundamentally different approach: instead of defining what attacks look like, it learns what legitimate traffic looks like. During a training phase, it builds a behavioral model of normal request patterns — URL structures, parameter distributions, header combinations, and payload characteristics. At runtime, requests that deviate significantly from the learned model are flagged for inspection or blocked outright.",
      },
      {
        type: "code",
        language: "rust",
        filename: "src/engine/anomaly.rs",
        code: `use crate::model::BehavioralModel;
use crate::request::ParsedRequest;

pub struct AnomalyEngine {
    model: BehavioralModel,
    threshold: f64,
}

impl AnomalyEngine {
    pub fn score(&self, request: &ParsedRequest) -> AnomalyScore {
        let features = self.extract_features(request);

        let path_score = self.model.path_deviation(&features.path_tokens);
        let param_score = self.model.param_deviation(&features.query_params);
        let payload_score = self.model.payload_deviation(&features.body);
        let header_score = self.model.header_deviation(&features.headers);

        let composite = (path_score * 0.2)
            + (param_score * 0.3)
            + (payload_score * 0.4)
            + (header_score * 0.1);

        AnomalyScore {
            composite,
            blocked: composite > self.threshold,
            components: [path_score, param_score, payload_score, header_score],
        }
    }
}`,
      },
      { type: "heading", text: "Key Features", level: 2 },
      {
        type: "list",
        items: [
          "ML-based anomaly detection using behavioral modeling — no signatures required",
          "Adaptive rule generation — automatically creates blocking rules from detected patterns",
          "Real-time traffic analysis with <2ms added latency per request",
          "Automated incident response — triggers containment actions on confirmed attacks",
          "False positive tuning via feedback loop — analysts mark false positives to refine the model",
          "Docker-native deployment with Redis-backed distributed state",
        ],
      },
      {
        type: "terminal",
        command: "shellguard status --format compact",
        output: `ShellGuard v3.1.0 — Active Protection
Engine:    RUNNING (anomaly model v47, trained 2024-12-01)
Uptime:    43d 7h 22m
Requests:  1,247,891 analyzed (last 24h)

    Blocked   Flagged   Passed
    ━━━━━━━   ━━━━━━━   ━━━━━━
       847      1,203   1,245,841

Top blocked categories:
  SQLi attempts ........... 412 (48.6%)
  Path traversal .......... 198 (23.4%)
  Command injection ....... 127 (15.0%)
  XSS payloads ............  71 (8.4%)
  Unknown (zero-day?) ......  39 (4.6%)  ← ML-only detection`,
      },
      { type: "heading", text: "Architecture", level: 2 },
      {
        type: "paragraph",
        text: "The core engine is written in Rust for performance-critical request parsing and scoring. The ML model is trained in Python using TensorFlow, exported as a serialized model, and loaded into the Rust runtime via a C FFI bridge. Redis handles distributed state synchronization across multiple ShellGuard instances, ensuring consistent blocking decisions in clustered deployments. The entire system deploys as a Docker sidecar container.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "ShellGuard is open source under the Apache 2.0 license. Contributions welcome — especially for new anomaly detection features and integration adapters.",
      },
      { type: "heading", text: "Results & Impact", level: 2 },
      {
        type: "list",
        items: [
          "2,400+ GitHub stars with active contributor community",
          "Detected 39 zero-day attack patterns that signature-based WAFs missed entirely",
          "False positive rate of 0.08% after model tuning — down from 2.1% at launch",
          "Adds <2ms latency per request at p99 — transparent to end users",
          "Adopted by 3 Fortune 500 companies for production web application protection",
        ],
      },
    ],
  },
  {
    projectId: "cloudfortress",
    tagline:
      "Your cloud is misconfigured. CloudFortress tells you exactly where — before attackers do.",
    content: [
      { type: "heading", text: "The Problem", level: 2 },
      {
        type: "paragraph",
        text: "Cloud misconfiguration is the #1 cause of data breaches in cloud environments. Public S3 buckets, overly permissive IAM roles, unencrypted databases, exposed management ports — these aren't sophisticated attacks, they're basic hygiene failures that slip through because cloud environments are complex and change constantly. Manual security reviews can't keep up.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "According to Gartner, through 2025 99% of cloud security failures will be the customer's fault — primarily due to misconfiguration. CloudFortress automates the detection of these failures.",
      },
      { type: "heading", text: "Solution Overview", level: 2 },
      {
        type: "paragraph",
        text: "CloudFortress continuously scans AWS, GCP, and Azure environments using their native APIs. It evaluates every resource against a comprehensive policy library covering CIS Benchmarks, SOC 2, HIPAA, PCI-DSS, and custom organizational policies. When violations are found, it generates prioritized remediation playbooks with exact CLI commands or Terraform patches to fix each issue.",
      },
      {
        type: "code",
        language: "go",
        filename: "scanner/aws/iam.go",
        code: `package aws

import (
	"context"
	"fmt"
	"github.com/aws/aws-sdk-go-v2/service/iam"
)

// CheckOverlyPermissiveRoles identifies IAM roles with dangerous policy attachments.
func (s *Scanner) CheckOverlyPermissiveRoles(ctx context.Context) ([]Finding, error) {
	roles, err := s.iam.ListRoles(ctx, &iam.ListRolesInput{})
	if err != nil {
		return nil, fmt.Errorf("listing roles: %w", err)
	}

	var findings []Finding
	for _, role := range roles.Roles {
		policies, _ := s.iam.ListAttachedRolePolicies(ctx,
			&iam.ListAttachedRolePoliciesInput{RoleName: role.RoleName})

		for _, p := range policies.AttachedPolicies {
			if *p.PolicyArn == "arn:aws:iam::aws:policy/AdministratorAccess" {
				findings = append(findings, Finding{
					Severity:    Critical,
					Resource:    *role.Arn,
					Rule:        "IAM-001",
					Description: "Role has AdministratorAccess — violates least privilege",
					Remediation: fmt.Sprintf(
						"aws iam detach-role-policy --role-name %s --policy-arn %s",
						*role.RoleName, *p.PolicyArn),
				})
			}
		}
	}
	return findings, nil
}`,
      },
      { type: "heading", text: "Key Features", level: 2 },
      {
        type: "list",
        items: [
          "Multi-cloud scanning — AWS, GCP, and Azure from a single pane of glass",
          "400+ built-in security checks mapped to CIS, SOC 2, HIPAA, and PCI-DSS frameworks",
          "Auto-remediation playbooks with exact CLI commands and Terraform patches",
          "Drift detection — alerts when infrastructure changes introduce new vulnerabilities",
          "Security score dashboard with historical trending and team-level breakdowns",
          "Slack/PagerDuty integration for real-time violation alerts",
        ],
      },
      {
        type: "terminal",
        command: "cloudfortress scan --provider aws --profile production",
        output: `CloudFortress v4.2.0 — Security Scan Results
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Provider:   AWS (account: 123456789012)
Resources:  1,847 scanned across 3 regions
Duration:   2m 34s

Security Score: 87/100 (↑ 4 from last scan)

   Critical    High    Medium    Low
   ━━━━━━━━   ━━━━━   ━━━━━━   ━━━━
      2         7       23       41

Critical findings:
  ✗ S3 bucket "legacy-exports" is publicly readable     [S3-001]
  ✗ RDS instance "prod-db" has public endpoint enabled  [RDS-003]

Remediation playbook generated: ./reports/remediation-2024-12-15.md`,
      },
      { type: "heading", text: "Architecture", level: 2 },
      {
        type: "paragraph",
        text: "CloudFortress is built in Go for fast, concurrent scanning. Each cloud provider has a dedicated scanner module that uses native SDKs to enumerate resources. A policy engine evaluates each resource against a YAML-defined rule library. The React dashboard communicates with the Go backend via gRPC, with scan results stored in PostgreSQL. Terraform integration enables auto-remediation by generating and applying patches through a review-and-approve workflow.",
      },
      { type: "heading", text: "Results & Impact", level: 2 },
      {
        type: "list",
        items: [
          "Scans 10,000+ cloud resources across 3 providers in under 5 minutes",
          "Identified 847 critical misconfigurations in first month of deployment",
          "Reduced cloud security findings by 73% over 6 months through automated remediation",
          "Compliance audit preparation time reduced from 2 weeks to 2 days",
          "Zero cloud-related security incidents since deployment — previously averaged 2/quarter",
        ],
      },
    ],
  },
  {
    projectId: "devflow",
    tagline:
      "Ship faster. Ship safer. Let AI handle the code review.",
    content: [
      { type: "heading", text: "The Problem", level: 2 },
      {
        type: "paragraph",
        text: "Code review is the bottleneck in every engineering team. Senior engineers spend 30-40% of their time reviewing pull requests, creating a constant tension between shipping speed and code quality. Automated linters catch style issues but miss logic bugs, security vulnerabilities, and architectural concerns. DevFlow bridges that gap with AI-powered analysis that thinks like a senior engineer.",
      },
      { type: "heading", text: "Solution Overview", level: 2 },
      {
        type: "paragraph",
        text: "DevFlow integrates directly into the GitHub pull request workflow. When a PR is opened, it runs a multi-stage analysis pipeline: static analysis for common patterns, AI-powered semantic review for logic and security issues, automated test generation for uncovered code paths, and deployment risk assessment based on the blast radius of changes.",
      },
      {
        type: "code",
        language: "typescript",
        filename: "src/pipeline/review.ts",
        code: `import { Octokit } from "@octokit/rest";
import { analyzeWithAI } from "./ai/analyzer";
import { runStaticAnalysis } from "./static/runner";
import { assessDeployRisk } from "./risk/assessor";

export async function reviewPullRequest(pr: PullRequest): Promise<Review> {
  // Run all analysis stages concurrently
  const [staticResults, aiResults, riskAssessment] = await Promise.all([
    runStaticAnalysis(pr.diff),
    analyzeWithAI(pr.diff, pr.context),
    assessDeployRisk(pr.changedFiles, pr.baseMetrics),
  ]);

  const findings = [
    ...staticResults.findings,
    ...aiResults.findings,
  ].sort((a, b) => b.confidence - a.confidence);

  return {
    findings,
    riskLevel: riskAssessment.level,
    suggestedReviewers: riskAssessment.suggestedReviewers,
    autoApprove: findings.every((f) => f.severity === "info")
      && riskAssessment.level === "low",
  };
}`,
      },
      { type: "heading", text: "Key Features", level: 2 },
      {
        type: "list",
        items: [
          "AI-powered semantic code review — catches logic bugs, not just style issues",
          "Automated security scanning integrated into the PR workflow",
          "Test generation for uncovered code paths — suggests and creates missing tests",
          "Deployment risk scoring — assesses blast radius and suggests rollout strategies",
          "Learning from team patterns — adapts review focus based on historical bug patterns",
          "GitHub-native integration — comments directly on PRs with inline suggestions",
        ],
      },
      {
        type: "terminal",
        command: "devflow review --pr 847 --verbose",
        output: `DevFlow v2.1.0 — PR #847 Analysis
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Files changed:  12 (+347 / -89)
Risk level:     MEDIUM (database migration detected)

Analysis Results:
  Static analysis ........ 2 findings
  AI semantic review ..... 4 findings
  Security scan .......... 1 finding (HIGH)
  Test coverage .......... 3 uncovered paths

HIGH: SQL injection vector in user input handling
  → src/api/users.ts:47 — raw string interpolation in query
  → Suggested fix: Use parameterized query (patch attached)

MEDIUM: Race condition in concurrent updates
  → src/services/inventory.ts:123-140
  → Add optimistic locking or SELECT FOR UPDATE

Suggested reviewers: @sarah (DB expert), @mike (security)
Auto-approve: NO (high-severity finding)`,
      },
      { type: "heading", text: "Architecture", level: 2 },
      {
        type: "paragraph",
        text: "DevFlow runs as a Next.js application with a PostgreSQL database for storing analysis results and team configuration. GitHub webhooks trigger the analysis pipeline, which runs as background jobs using a task queue. The AI analysis stage uses the OpenAI API with carefully engineered prompts that include repository context, team coding standards, and historical bug patterns. Results are posted back to GitHub as PR review comments with inline code suggestions.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "DevFlow learns from your team's feedback. When reviewers dismiss a suggestion, the system adjusts its model to reduce similar false positives in future reviews.",
      },
      { type: "heading", text: "Results & Impact", level: 2 },
      {
        type: "list",
        items: [
          "Reduced code review cycle time by 62% — from 4.2 hours to 1.6 hours average",
          "Caught 23 security vulnerabilities in first month that passed human review",
          "Generated 1,200+ test cases covering previously untested code paths",
          "Senior engineer review time reduced by 35% — focus shifted to architecture decisions",
          "Deployed across 8 engineering teams reviewing 200+ PRs per week",
        ],
      },
    ],
  },
  {
    projectId: "netprobe",
    tagline:
      "Reconnaissance done right — automated, thorough, and always authorized.",
    content: [
      { type: "heading", text: "The Problem", level: 2 },
      {
        type: "paragraph",
        text: "Network reconnaissance is the foundation of every penetration test, but it's tedious and error-prone when done manually. Pentesters run the same sequence of tools — Nmap, service enumeration, vulnerability scanning — for every engagement, spending hours on repetitive work before the interesting analysis begins. Worse, manual processes miss things. NetProbe automates the entire reconnaissance phase while maintaining the flexibility that experienced pentesters need.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "NetProbe is designed exclusively for authorized security assessments. Always ensure you have written permission before scanning any network or system.",
      },
      { type: "heading", text: "Solution Overview", level: 2 },
      {
        type: "paragraph",
        text: "NetProbe orchestrates a multi-phase reconnaissance pipeline: host discovery, port scanning, service enumeration, version detection, and vulnerability correlation. Each phase feeds results into the next, building a comprehensive picture of the target environment. Results are correlated against vulnerability databases (NVD, ExploitDB) and presented in an interactive report with attack path suggestions.",
      },
      {
        type: "code",
        language: "python",
        filename: "netprobe/scanner/orchestrator.py",
        code: `from dataclasses import dataclass
from typing import AsyncIterator
from netprobe.scanner import HostDiscovery, PortScanner, ServiceEnum
from netprobe.correlator import VulnCorrelator

@dataclass
class ScanConfig:
    targets: list[str]
    port_range: str = "1-65535"
    intensity: str = "normal"  # quiet | normal | aggressive
    vuln_check: bool = True

async def run_scan(config: ScanConfig) -> AsyncIterator[ScanEvent]:
    # Phase 1: Host discovery
    discovery = HostDiscovery(config.targets)
    live_hosts = []
    async for host in discovery.scan():
        live_hosts.append(host)
        yield ScanEvent("host_found", host)

    # Phase 2: Port scanning
    scanner = PortScanner(live_hosts, config.port_range, config.intensity)
    open_ports = []
    async for result in scanner.scan():
        open_ports.append(result)
        yield ScanEvent("port_found", result)

    # Phase 3: Service enumeration & vuln correlation
    enumerator = ServiceEnum(open_ports)
    correlator = VulnCorrelator() if config.vuln_check else None

    async for service in enumerator.enumerate():
        if correlator:
            vulns = await correlator.check(service)
            service.vulnerabilities = vulns
        yield ScanEvent("service_identified", service)`,
      },
      { type: "heading", text: "Key Features", level: 2 },
      {
        type: "list",
        items: [
          "Multi-phase automated reconnaissance — discovery through vulnerability correlation",
          "Full TCP/UDP port scanning with adaptive timing to avoid detection",
          "Service fingerprinting with version detection and CPE matching",
          "Automatic vulnerability correlation against NVD, ExploitDB, and custom databases",
          "Interactive HTML reports with network topology visualization",
          "Docker-native — runs in isolated containers with no host dependencies",
        ],
      },
      {
        type: "terminal",
        command: "netprobe scan --target 192.168.1.0/24 --intensity normal",
        output: `NetProbe v1.8.0 — Network Reconnaissance
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Target:    192.168.1.0/24 (256 hosts)
Intensity: normal
Started:   2024-12-15 14:32:07 UTC

Phase 1 — Host Discovery
  Live hosts found: 23/256

Phase 2 — Port Scanning (1-65535)
  Total open ports: 147 across 23 hosts

Phase 3 — Service Enumeration
  Services identified: 142/147

Vulnerability Summary:
  Critical .... 3   (CVE-2024-21762, CVE-2023-44487, CVE-2024-3094)
  High ........ 8
  Medium ...... 21
  Low ......... 34

Report: ./reports/scan-192.168.1.0-24-20241215.html
Duration: 8m 42s`,
      },
      { type: "heading", text: "Architecture", level: 2 },
      {
        type: "paragraph",
        text: "NetProbe is written in Python with asyncio for concurrent scanning operations. Nmap provides the core scanning engine via python-nmap bindings, while Scapy handles custom packet crafting for advanced enumeration techniques. A FastAPI backend serves the web interface and REST API. Docker containers isolate scan operations from the host system, and results are stored in SQLite for portability — each engagement gets its own database file that can be shared with the client.",
      },
      { type: "heading", text: "Results & Impact", level: 2 },
      {
        type: "list",
        items: [
          "Used in 50+ authorized penetration testing engagements",
          "Reduces reconnaissance phase from 4-6 hours to 15-30 minutes",
          "Identified 12 critical vulnerabilities that manual scanning missed",
          "1,800+ GitHub stars — top 10 network scanning tool on GitHub trending",
          "Generates client-ready reports that reduce documentation time by 70%",
        ],
      },
    ],
  },
];

export function getProjectContent(
  projectId: string
): ProjectContent | undefined {
  return projectContents.find((p) => p.projectId === projectId);
}
