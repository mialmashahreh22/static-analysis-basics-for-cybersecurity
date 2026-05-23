# Manual Review Workflow

## Step 1 - Identify Files

```bash
find . -type f
```

PowerShell:

```powershell
Get-ChildItem -Recurse -File
```

## Step 2 - Search Risky Keywords

```bash
rg -n -i "password|token|secret|eval|exec|md5|verify=false"
```

## Step 3 - Review Context

Do not stop at a keyword. Read the surrounding code and ask whether attacker-controlled input can reach the risky operation.

## Step 4 - Document Findings

```text
Finding:
Evidence:
Impact:
Fix:
Confidence:
```

