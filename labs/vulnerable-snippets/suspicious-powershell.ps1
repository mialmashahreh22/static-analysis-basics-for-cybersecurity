# Educational suspicious-looking snippet for static analysis practice.
# This does not run a harmful payload.

$encoded = "VwByAGkAdABlAC0ASABvAHMAdAAgACIATABlAGEAcgBuAGkAbgBnACAAcwB0AGEAdABpAGMAIABhAG4AYQBsAHkAcwBpAHMAIgA="
powershell.exe -NoProfile -EncodedCommand $encoded

