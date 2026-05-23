# Scan with Semgrep

## Install

```bash
python -m pip install semgrep
```

## Run Included Rules

```bash
semgrep scan --config labs/rules/semgrep-no-eval.yml labs/vulnerable-snippets
semgrep scan --config labs/rules/semgrep-hardcoded-secret.yml labs/vulnerable-snippets
```

## Expected Learning

- Understand rule IDs
- Read findings
- Connect a finding to risky code
- Recommend safer patterns

