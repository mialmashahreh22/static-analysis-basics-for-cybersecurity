# Static vs Dynamic Analysis

Static analysis inspects files without running them. Dynamic analysis observes behavior while code or files execute.

| Type | What Happens | Example |
|---|---|---|
| Static | Inspect code, strings, configs, rules | Semgrep, YARA, code review |
| Dynamic | Run and observe behavior | Sandbox, debugger, process monitor |

## When to Start with Static Analysis

Start with static analysis when:

- The file is suspicious.
- You do not trust the source.
- You want to understand likely behavior first.
- You are reviewing code before deployment.
- You want to avoid triggering harmful behavior.

## When Dynamic Analysis Helps

Dynamic analysis helps when:

- Behavior depends on runtime inputs.
- Static review is inconclusive.
- You need network, file, process, or registry behavior.
- You are working in an isolated lab or sandbox.

