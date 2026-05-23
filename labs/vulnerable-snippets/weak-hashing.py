# Educational vulnerable snippet: MD5 is not appropriate for password storage.

import hashlib

password = "student-password"
hashed = hashlib.md5(password.encode()).hexdigest()
print(hashed)

