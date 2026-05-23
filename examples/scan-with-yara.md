# Scan with YARA

## Run Included Rule

```bash
yara labs/rules/yara-suspicious-powershell.yar labs/vulnerable-snippets
```

## Review

YARA tells you that a file matched a pattern. It does not automatically prove malicious behavior.

Good reviewers ask:

- Which strings matched?
- Is the file expected?
- Is there a benign explanation?
- What other evidence supports the finding?

