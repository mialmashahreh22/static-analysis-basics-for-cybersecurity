# Educational vulnerable snippet: do not copy this pattern into real projects.

def find_user(username):
    query = "SELECT * FROM users WHERE name = '" + username + "'"
    return query

print(find_user("alice"))

