# Risky Patterns

This page summarizes common patterns static analysis can identify.

| Pattern | Example | Risk |
|---|---|---|
| Dynamic code execution | `eval(input)` | Code injection |
| SQL string building | `"SELECT ... " + user` | SQL injection |
| Hardcoded secret | `password = "admin123"` | Credential leak |
| Weak hashing | `hashlib.md5(password)` | Weak password protection |
| Disabled TLS checks | `verify=False` | Man-in-the-middle risk |
| Shell string command | `exec("ping " + host)` | Command injection |
| Unsafe deserialization | `pickle.loads(data)` | Code execution risk |
| Debug mode | `debug=True` | Information disclosure |

## Review Questions

- Does user input reach dangerous functions?
- Are secrets stored in code?
- Are SQL queries parameterized?
- Are cryptographic choices modern?
- Is error output too detailed?
- Are external commands safely built?

