rule SuspiciousPowerShellEncodedCommand
{
    meta:
        description = "Educational rule for PowerShell encoded command patterns"
        author = "mialmashahreh22"

    strings:
        $powershell = "powershell" nocase
        $encoded1 = "-EncodedCommand" nocase
        $encoded2 = "-enc" nocase

    condition:
        $powershell and any of ($encoded*)
}

