# Semgrep Basics

Semgrep is a static analysis tool for finding source-code patterns.

## Install

```bash
python -m pip install semgrep
```

## Run a Rule

```bash
semgrep scan --config labs/rules/semgrep-no-eval.yml labs/vulnerable-snippets
```

## Rule Structure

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

## Good Uses

- Detecting insecure coding patterns
- Teaching vulnerability examples
- Reviewing pull requests
- Building lightweight local security checks

