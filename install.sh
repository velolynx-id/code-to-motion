#!/usr/bin/env bash
set -euo pipefail

TARGET="antigravity"
CORE_ONLY="false"
REPO_DIR="."
FORCE_REINSTALL="false"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      TARGET="${2:-antigravity}"
      shift 2
      ;;
    --core-only)
      CORE_ONLY="true"
      shift 1
      ;;
    --repo-dir)
      REPO_DIR="${2:-.}"
      shift 2
      ;;
    --force-reinstall)
      FORCE_REINSTALL="true"
      shift 1
      ;;
    *)
      echo "Unknown option: $1" >&2
      echo "Usage: ./install.sh [--target antigravity|claude|codex|gemini|all] [--core-only] [--repo-dir <path>] [--force-reinstall]" >&2
      exit 1
      ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILLS_ROOT="$SCRIPT_DIR/skills"
REPO_ABS="$(cd "$REPO_DIR" && pwd)"

if [[ ! -d "$SKILLS_ROOT/code-to-motion" ]]; then
  echo "Core skill directory not found: $SKILLS_ROOT/code-to-motion" >&2
  exit 1
fi

companion_exists_elsewhere() {
  local skill_name="$1"
  local dest_path="$2"
  [[ -d "$dest_path" ]] && return 0
  for local_root in \
    "$REPO_ABS/.agents/skills" \
    "$REPO_ABS/.claude/skills" \
    "$REPO_ABS/.gemini/skills" \
    "$REPO_ABS/.gemini/config/skills" \
    "$REPO_ABS/.cursor/skills"; do
    if [[ -d "$local_root/$skill_name" ]]; then
      return 0
    fi
  done
  return 1
}

install_into_root() {
  local label="$1"
  local base_dest="$2"
  local updated=0
  local skipped=0
  mkdir -p "$base_dest"
  if [[ "$CORE_ONLY" == "true" ]]; then
    rm -rf "$base_dest/code-to-motion"
    cp -R "$SKILLS_ROOT/code-to-motion" "$base_dest/code-to-motion"
    updated=1
  else
    for dir in "$SKILLS_ROOT"/*/; do
      [[ -d "$dir" ]] || continue
      local name
      name="$(basename "$dir")"
      local dest="$base_dest/$name"
      if [[ "$name" != "code-to-motion" && "$FORCE_REINSTALL" != "true" ]] && companion_exists_elsewhere "$name" "$dest"; then
        echo "Skipped [existing]: $name"
        skipped=$((skipped + 1))
        continue
      fi
      rm -rf "$dest"
      cp -R "${dir%/}" "$dest"
      updated=$((updated + 1))
    done
  fi
  echo "Installed [$label]: $updated updated, $skipped reused from existing local/global skills in $base_dest"
}

case "$TARGET" in
  antigravity) install_into_root "antigravity" "$HOME/.gemini/config/skills" ;;
  claude)      install_into_root "claude"      "$HOME/.claude/skills" ;;
  codex)       install_into_root "codex"       "$HOME/.agents/skills" ;;
  gemini)      install_into_root "gemini"      "$HOME/.gemini/skills" ;;
  all)
    install_into_root "antigravity" "$HOME/.gemini/config/skills"
    install_into_root "claude"      "$HOME/.claude/skills"
    install_into_root "codex"       "$HOME/.agents/skills"
    install_into_root "gemini"      "$HOME/.gemini/skills"
    ;;
  *)
    echo "Invalid target: $TARGET (expected antigravity|claude|codex|gemini|all)" >&2
    exit 1
    ;;
esac

echo "Done! Prerequisites: 'uv', Node.js 20+, and your chosen voiceover backend (ELEVENLABS_API_KEY, OPENAI_API_KEY, local TTS CLI, custom WAVs, or opt-in GEMINI_API_KEY)."
