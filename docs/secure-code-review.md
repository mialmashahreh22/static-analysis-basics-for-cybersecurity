# Secure Code Review

Secure code review combines human reasoning with automated tools.

## Review Areas

| Area | Questions |
|---|---|
| Input validation | Where does input enter the app? |
| Authentication | Can users prove identity securely? |
| Authorization | Can users access only what they should? |
| Secrets | Are credentials outside source code? |
| Cryptography | Are modern algorithms used correctly? |
| File handling | Can users access unintended paths? |
| Command execution | Is shell execution avoided or controlled? |
| Logging | Are secrets excluded from logs? |
| Error handling | Are errors useful but not revealing? |

## Finding Format

```text
Title:
Risk:
Evidence:
Impact:
Recommendation:
```

