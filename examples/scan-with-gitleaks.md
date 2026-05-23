# Scan with Gitleaks

Gitleaks is a secret scanner.

## Example

```bash
gitleaks detect --source .
```

## What to Review

- File path
- Line number
- Secret type
- Whether the secret is real
- Whether it exists in git history

## Important

If a real secret was committed, rotate it. Removing it from the latest file is not enough.

