# YARA Basics

YARA is a pattern-matching tool commonly used for file triage and malware research.

## Example Rule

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

## Run YARA

```bash
yara labs/rules/yara-suspicious-powershell.yar labs/vulnerable-snippets
```

## What YARA Can Match

- Strings
- Hex byte patterns
- File traits
- Conditions combining multiple indicators

## Defensive Note

YARA matches are clues, not final proof. Always validate context before making a conclusion.

