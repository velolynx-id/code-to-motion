param(
    [ValidateSet("antigravity", "claude", "codex", "gemini", "all")]
    [string]$Target = "antigravity",
    [switch]$CoreOnly
)

$ErrorActionPreference = "Stop"
$SkillsRoot = Join-Path $PSScriptRoot "skills"

if (-not (Test-Path (Join-Path $SkillsRoot "code-to-motion"))) {
    throw "Core skill directory not found: $SkillsRoot\code-to-motion"
}

$SkillDirs = if ($CoreOnly) {
    @(Get-Item (Join-Path $SkillsRoot "code-to-motion"))
} else {
    @(Get-ChildItem -Directory $SkillsRoot)
}

$TargetRoots = @{
    antigravity = Join-Path $HOME ".gemini\config\skills"
    claude      = Join-Path $HOME ".claude\skills"
    codex       = Join-Path $HOME ".agents\skills"
    gemini      = Join-Path $HOME ".gemini\skills"
}

$Selected = if ($Target -eq "all") { $TargetRoots.Keys } else { @($Target) }

foreach ($Key in $Selected) {
    $BaseDest = $TargetRoots[$Key]
    New-Item -ItemType Directory -Force -Path $BaseDest | Out-Null
    foreach ($Dir in $SkillDirs) {
        $Dest = Join-Path $BaseDest $Dir.Name
        if (Test-Path $Dest) {
            Remove-Item -Recurse -Force $Dest
        }
        Copy-Item -Recurse -Force $Dir.FullName $Dest
    }
    Write-Host "Installed [$Key]: $($SkillDirs.Count) skill(s) into $BaseDest"
}

Write-Host "Done! Prerequisites: 'uv', Node.js 20+, and your chosen voiceover backend (ELEVENLABS_API_KEY, OPENAI_API_KEY, local TTS CLI, custom WAVs, or opt-in GEMINI_API_KEY)."
