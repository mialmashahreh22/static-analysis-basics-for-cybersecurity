# Static Analysis Basics for Cybersecurity

<p align="center">
  <img src="https://img.shields.io/badge/Static_Analysis-Cybersecurity-0078D4?style=for-the-badge&logo=semanticrelease&logoColor=white" alt="Static Analysis">
  <img src="https://img.shields.io/badge/Semgrep-Code_Scanning-00ADD8?style=for-the-badge&logo=semgrep&logoColor=white" alt="Semgrep">
  <img src="https://img.shields.io/badge/YARA-Pattern_Matching-6F42C1?style=for-the-badge" alt="YARA">
  <img src="https://img.shields.io/badge/Secret_Scanning-Gitleaks-F97316?style=for-the-badge&logo=git&logoColor=white" alt="Secret Scanning">
  <img src="https://img.shields.io/badge/Level-Beginner_to_Advanced-22C55E?style=for-the-badge" alt="Beginner to Advanced">
</p>

<p align="center">
  A colorful, practical guide to static analysis for cybersecurity students: secure code review, risky patterns, Semgrep, YARA, secret scanning, safe practice snippets, and an interactive browser lab.
</p>

---

## Quick View

| Area | What You Learn | Cybersecurity Value |
|---|---|---|
| Static analysis basics | Inspect files without executing them | Review suspicious or risky code safely |
| Static vs dynamic analysis | Compare code review and runtime observation | Pick the right analysis method |
| Risky patterns | `eval`, SQL injection, weak hashes, hardcoded secrets | Spot common security issues quickly |
| Secret scanning | API keys, tokens, passwords, private keys | Prevent credential leaks |
| Semgrep | Source-code pattern rules | Build lightweight secure coding checks |
| YARA | File and malware-style pattern matching | Identify suspicious strings and file traits |
| Manual review workflow | Repeatable code review steps | Document findings clearly |
| Interactive lab | Code Scanner Quest | Learn by playing short analysis missions |

---

## Table of Contents

- [1. What Is Static Analysis?](#1-what-is-static-analysis)
- [2. Static vs Dynamic Analysis](#2-static-vs-dynamic-analysis)
- [3. Why Static Analysis Matters](#3-why-static-analysis-matters)
- [4. Common Risky Patterns](#4-common-risky-patterns)
- [5. Secret Scanning Basics](#5-secret-scanning-basics)
- [6. Semgrep Basics](#6-semgrep-basics)
- [7. YARA Basics](#7-yara-basics)
- [8. Manual Review Workflow](#8-manual-review-workflow)
- [9. Static Analysis Tools](#9-static-analysis-tools)
- [10. Web-Based Lab: Code Scanner Quest](#10-web-based-lab-code-scanner-quest)
- [11. Practice Files](#11-practice-files)
- [12. Checklist](#12-checklist)
- [13. Repository Structure](#13-repository-structure)
- [14. Resources](#14-resources)
- [15. Conclusion](#15-conclusion)

---

## 1. What Is Static Analysis?

Static analysis is the process of inspecting source code, scripts, configuration files, logs, binaries, or text files **without running them**.

The main goal is to find security issues before the code executes.

```text
Read file -> identify risky pattern -> understand impact -> recommend safer fix
```

Static analysis can be done manually by humans or automatically by tools.

### Examples

| File Type | Static Analysis Example |
|---|---|
| JavaScript | Find `eval(userInput)` |
| Python | Find SQL queries built with string concatenation |
| `.env` | Find hardcoded API keys |
| PowerShell | Find encoded commands |
| Binary | Extract readable strings |
| YAML | Review insecure CI/CD settings |
| Dockerfile | Find risky root user usage |

---

## 2. Static vs Dynamic Analysis

| Analysis Type | Meaning | Example | Strength |
|---|---|---|---|
| Static analysis | Inspect without running | Code review, Semgrep, YARA, secret scanning | Safer first look |
| Dynamic analysis | Observe while running | Sandbox, debugger, traffic capture | Shows runtime behavior |

### Simple Comparison

```text
Static analysis:
  "What does the file appear to do?"

Dynamic analysis:
  "What does the file actually do when executed?"
```

### Cybersecurity Note

Static analysis is often the safer first step when reviewing suspicious files, because running unknown code can be dangerous.

---

## 3. Why Static Analysis Matters

Static analysis helps defenders and developers:

- Find insecure code early
- Detect hardcoded secrets
- Review scripts before execution
- Triage suspicious files
- Build secure coding habits
- Understand application risk
- Support secure code review
- Catch repeated bug patterns
- Create guardrails in CI/CD

It is especially useful for cybersecurity students because it teaches how vulnerabilities look in real code.

---

## 4. Common Risky Patterns

<img src="https://img.shields.io/badge/Risky_Patterns-Code_Review-red?style=flat-square" alt="Risky Patterns">

| Pattern | Why It Is Risky | Safer Direction |
|---|---|---|
| `eval(userInput)` | Code injection | Avoid dynamic execution |
| SQL string concatenation | SQL injection | Use parameterized queries |
| Hardcoded passwords | Credential leaks | Use secret managers |
| `md5(password)` | Weak hashing | Use modern password hashing |
| TLS verification disabled | MITM risk | Keep certificate validation on |
| Unsafe deserialization | Code execution or object injection | Validate types and inputs |
| Shell command building | Command injection | Avoid shell or use safe argument arrays |
| Broad CORS rules | Data exposure | Restrict trusted origins |
| Debug mode in production | Information leakage | Disable debug settings |
| Encoded PowerShell | Obfuscation indicator | Decode and investigate intent |

### Example: Hardcoded Secret

```js
const apiKey = "sk_live_123456789";
```

Problem:

```text
The secret is stored directly in source code.
```

Better direction:

```text
Use environment variables or a secret manager.
```

### Example: SQL Injection Risk

```python
query = "SELECT * FROM users WHERE name = '" + username + "'"
```

Problem:

```text
User input is inserted directly into a SQL query.
```

Better direction:

```text
Use parameterized queries.
```

---

## 5. Secret Scanning Basics

Secret scanning looks for credentials accidentally stored in files or git history.

### Common Secret Keywords

```text
api_key
access_key
secret
token
password
PRIVATE KEY
AWS_ACCESS_KEY_ID
GITHUB_TOKEN
DATABASE_URL
```

### What to Do If a Secret Is Found

1. Do not use the leaked secret.
2. Revoke or rotate it immediately.
3. Remove it from current files.
4. Check git history.
5. Add prevention, such as `.gitignore`, pre-commit hooks, and CI scanning.
6. Document the incident.

### Cybersecurity Note

Deleting a secret from the latest commit is not enough if it exists in git history. Treat exposed credentials as compromised.

---

## 6. Semgrep Basics

<img src="https://img.shields.io/badge/Semgrep-Custom_Rules-00ADD8?style=flat-square" alt="Semgrep">

Semgrep is a static analysis tool that finds patterns in source code. Rules are written in YAML and can look similar to the code patterns you want to detect.

### Example Rule: Detect `eval`

```yaml
rules:
  - id: no-eval-js
    message: Avoid eval because it can execute untrusted code.
    severity: ERROR
    languages:
      - javascript
      - typescript
    pattern: eval(...)
```

### Run Semgrep

```bash
semgrep scan --config labs/rules/semgrep-no-eval.yml labs/vulnerable-snippets
```

### When Semgrep Is Useful

- Secure coding checks
- Finding repeated bug patterns
- Reviewing pull requests
- Teaching vulnerability patterns
- Creating local rules for projects

---

## 7. YARA Basics

<img src="https://img.shields.io/badge/YARA-File_Patterns-6F42C1?style=flat-square" alt="YARA">

YARA is a pattern-matching tool often used in malware research and file triage. It can search for strings, byte patterns, and conditions inside files.

### Example Rule

```yara
rule SuspiciousPowerShellEncodedCommand
{
    strings:
        $p1 = "powershell" nocase
        $p2 = "-enc" nocase

    condition:
        all of them
}
```

### Run YARA

```bash
yara labs/rules/yara-suspicious-powershell.yar labs/vulnerable-snippets
```

### When YARA Is Useful

- File triage
- Malware-family indicators
- Suspicious script review
- Pattern-based detection
- Digital forensics labs

---

## 8. Manual Review Workflow

Use this repeatable workflow when reviewing code:

```text
1. Identify the file type and language
2. Read the project structure
3. Search for risky keywords
4. Review input handling
5. Review authentication and authorization logic
6. Review secrets and configuration files
7. Run automated scanners
8. Manually verify findings
9. Explain impact
10. Recommend safer code
```

### Useful Manual Search Commands

PowerShell:

```powershell
Select-String -Path .\**\* -Pattern "password","token","eval","exec","md5" -CaseSensitive:$false
```

Linux/macOS:

```bash
grep -RniE "password|token|eval|exec|md5" .
```

With ripgrep:

```bash
rg -n -i "password|token|eval|exec|md5"
```

---

## 9. Static Analysis Tools

| Tool | Main Use | Good For |
|---|---|---|
| Semgrep | Source-code pattern scanning | JavaScript, Python, Java, Go, and more |
| Bandit | Python security scanning | Python projects |
| Gitleaks | Secret scanning | Git repos and files |
| TruffleHog | Secret scanning | Git history and secrets |
| YARA | File pattern matching | Malware/file triage |
| ESLint security plugins | JavaScript linting | JS/TS security checks |
| `rg` / `grep` | Text search | Manual review |
| `strings` | Extract readable strings | Binary triage |
| `file` | Identify file type | Unknown files |
| `exiftool` | Metadata review | Documents and images |

---

## 10. Web-Based Lab: Code Scanner Quest

`Code Scanner Quest` is an interactive browser game included in this repository. Players review short code snippets, identify the issue, earn points, unlock badges, and learn secure code review basics.

![Code Scanner Quest preview](labs/code-scanner-quest/code-scanner-preview.png)

### Run Locally

```bash
git clone https://github.com/mialmashahreh22/static-analysis-basics-for-cybersecurity.git
cd static-analysis-basics-for-cybersecurity
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/labs/code-scanner-quest/
```

### Install Like an App

In Chrome, Edge, or another modern browser:

1. Open the lab from `localhost` or GitHub Pages.
2. Use the browser menu.
3. Choose install app or add to desktop when available.

---

## 11. Practice Files

The `labs/vulnerable-snippets` folder contains safe educational examples.

| File | Teaches |
|---|---|
| `javascript-eval.js` | Code injection risk |
| `python-sql-injection.py` | SQL injection risk |
| `hardcoded-secret.env` | Secret leakage |
| `suspicious-powershell.ps1` | Encoded command review |
| `weak-hashing.py` | Weak hashing |

These files are intentionally vulnerable for learning. Do not copy the patterns into real projects.

---

## 12. Checklist

Use the checklist in:

```text
checklists/static-analysis-checklist.md
```

It helps reviewers check:

- Inputs
- Authentication
- Authorization
- Secrets
- Cryptography
- Command execution
- File handling
- Dependencies
- Logs
- Error handling
- Configuration

---

## 13. Repository Structure

```text
static-analysis-basics-for-cybersecurity/
|-- README.md
|-- docs/
|   |-- static-vs-dynamic.md
|   |-- risky-patterns.md
|   |-- semgrep-basics.md
|   |-- yara-basics.md
|   |-- secret-scanning.md
|   `-- secure-code-review.md
|-- examples/
|   |-- scan-with-semgrep.md
|   |-- scan-with-gitleaks.md
|   |-- scan-with-yara.md
|   `-- manual-review-workflow.md
|-- labs/
|   |-- code-scanner-quest/
|   |-- vulnerable-snippets/
|   `-- rules/
|-- checklists/
|   `-- static-analysis-checklist.md
`-- resources/
    `-- learning-resources.md
```

---

## 14. Resources

| Resource | Use |
|---|---|
| [OWASP Code Review Guide](https://owasp.org/www-project-code-review-guide/) | Secure code review methodology |
| [Semgrep Docs](https://semgrep.dev/docs/) | Semgrep scanning and rules |
| [Semgrep Rule Syntax](https://semgrep.dev/docs/writing-rules/rule-syntax) | Writing custom rules |
| [YARA Documentation](https://yara.readthedocs.io/en/latest/) | YARA rules and scanning |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | Secret scanning |
| [OWASP Top 10](https://owasp.org/www-project-top-ten/) | Common web application risks |
| [MITRE ATT&CK](https://attack.mitre.org/) | Adversary tactics and techniques |

---

## 15. Conclusion

Static analysis is a powerful cybersecurity skill because it teaches you how vulnerabilities look before they become incidents.

By learning code review, risky patterns, Semgrep rules, YARA rules, and secret scanning, students build a foundation for secure development, incident response, malware triage, and application security.

This project is designed to be practical: read the guide, scan the snippets, play the lab, and build the habit of asking:

```text
What can this code do, and what could go wrong?
```

