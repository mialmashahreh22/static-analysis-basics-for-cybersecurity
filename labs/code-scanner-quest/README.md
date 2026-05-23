# Code Scanner Quest

Code Scanner Quest is a simple browser game for learning static analysis basics.

![Code Scanner Quest preview](code-scanner-preview.png)

## Play Locally

From the repository root:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000/labs/code-scanner-quest/
```

## Install Like an App

Installable browser apps need `localhost` or HTTPS.

1. Open the game from `localhost` or GitHub Pages.
2. Use Chrome or Edge.
3. Open the browser menu.
4. Choose install app when available.

## What It Teaches

- Hardcoded secrets
- Dangerous functions like `eval`
- SQL injection patterns
- Weak hashing
- Disabled TLS verification
- Encoded PowerShell review
- Semgrep rule basics
- YARA rule basics
- Finding validation
