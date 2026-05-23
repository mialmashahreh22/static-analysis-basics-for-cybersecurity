# Secret Scanning

Secret scanning searches for credentials in code, files, and git history.

## Common Secret Types

- API keys
- Passwords
- Tokens
- Private keys
- Database URLs
- Cloud access keys
- Webhook URLs

## Manual Keywords

```text
api_key
password
token
secret
private_key
client_secret
AWS_ACCESS_KEY_ID
DATABASE_URL
```

## Response Steps

1. Revoke or rotate the secret.
2. Remove it from files.
3. Check git history.
4. Add prevention tooling.
5. Document what happened.

