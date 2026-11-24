#!/usr/bin/env bash
set -euo pipefail

TARGET="antigravity"
CORE_ONLY="false"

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
    *)
      echo "Unknown option: $1" >&2
      echo "Usage: ./install.sh [--target antigravity|claude|codex|gemini|all] [--core-only]" >&2
      exit 1
      ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILLS_ROOT="$SCRIPT_DIR/skills"

if [[ ! -d "$SKILLS_ROOT/code-to-motion" ]]; then
  echo "Core skill directory not found: $SKILLS_ROOT/code-to-motion" >&2
  exit 1
fi

install_into_root() {
  local label="$1"
  local base_dest="$2"
  local count=0
  mkdir -p "$base_dest"
  if [[ "$CORE_ONLY" == "true" ]]; then
    rm -rf "$base_dest/code-to-motion"
    cp -R "$SKILLS_ROOT/code-to-motion" "$base_dest/code-to-motion"
    count=1
  else
    for dir in "$SKILLS_ROOT"/*/; do
      [[ -d "$dir" ]] || continue
      local name
      name="$(basename "$dir")"
      rm -rf "$base_dest/$name"
      cp -R "${dir%/}" "$base_dest/$name"
      count=$((count + 1))
    done
  fi
  echo "Installed [$label]: $count skill(s) into $base_dest"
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
