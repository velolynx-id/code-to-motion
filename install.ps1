param(
    [ValidateSet("antigravity", "claude", "codex", "gemini", "all")]
    [string]$Target = "antigravity",
    [switch]$CoreOnly,
    [string]$RepoDir = ".",
    [switch]$ForceReinstall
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

$RepoResolved = (Resolve-Path $RepoDir).Path
$RepoSkillRoots = @(
    (Join-Path $RepoResolved ".agents\skills"),
    (Join-Path $RepoResolved ".claude\skills"),
    (Join-Path $RepoResolved ".gemini\skills"),
    (Join-Path $RepoResolved ".gemini\config\skills"),
    (Join-Path $RepoResolved ".cursor\skills")
)

function Test-CompanionSkillExists {
    param([string]$SkillName, [string]$DestPath)
    if (Test-Path $DestPath) { return $true }
    foreach ($LocalRoot in $RepoSkillRoots) {
        if (Test-Path (Join-Path $LocalRoot $SkillName)) {
            return $true
        }
    }
    return $false
}

$Selected = if ($Target -eq "all") { $TargetRoots.Keys } else { @($Target) }

foreach ($Key in $Selected) {
    $BaseDest = $TargetRoots[$Key]
    New-Item -ItemType Directory -Force -Path $BaseDest | Out-Null
    $InstalledCount = 0
    $SkippedCount = 0
    foreach ($Dir in $SkillDirs) {
        $Dest = Join-Path $BaseDest $Dir.Name
        if ($Dir.Name -ne "code-to-motion" -and -not $ForceReinstall -and (Test-CompanionSkillExists -SkillName $Dir.Name -DestPath $Dest)) {
            Write-Host "Skipped [existing]: $($Dir.Name)"
            $SkippedCount++
            continue
        }
        if (Test-Path $Dest) {
            Remove-Item -Recurse -Force $Dest
        }
        Copy-Item -Recurse -Force $Dir.FullName $Dest
        $InstalledCount++
    }
    Write-Host "Installed [$Key]: $InstalledCount updated, $SkippedCount reused from existing local/global skills in $BaseDest"
}

Write-Host "Done! Prerequisites: 'uv', Node.js 20+, and your chosen voiceover backend (ELEVENLABS_API_KEY, OPENAI_API_KEY, local TTS CLI, custom WAVs, or opt-in GEMINI_API_KEY)."
