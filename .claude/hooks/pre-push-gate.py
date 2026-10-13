#!/usr/bin/env python3
"""Hook PreToolUse (Bash) : bloque `git push` tant que le sous-agent de relecture
n'a pas validé le commit HEAD du dépôt concerné.

Le sous-agent écrit le SHA validé dans <git-dir>/claude-review-approved (hors du
dépôt suivi, jamais commité). Un nouveau commit change HEAD, donc invalide la
validation précédente : il faut relancer la relecture.

Code de sortie 2 = appel refusé, le message stderr est renvoyé à Claude.
"""
import json
import os
import shlex
import subprocess
import sys

MARKER = "claude-review-approved"
SEPARATORS = {"&&", "||", ";", "|", "&", "\n"}


def git(repo, *args):
    out = subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True)
    return out.stdout.strip() if out.returncode == 0 else None


def segments(command):
    lexer = shlex.shlex(command, posix=True, punctuation_chars=";&|")
    lexer.whitespace_split = True
    current = []
    for token in lexer:
        if token in SEPARATORS or set(token) <= set(";&|"):
            if current:
                yield current
            current = []
        else:
            current.append(token)
    if current:
        yield current


def push_targets(command, cwd):
    """Répertoires dans lesquels la commande lance un `git push`."""
    directory = cwd
    for words in segments(command):
        while words and "=" in words[0] and not words[0].startswith("-"):
            words = words[1:]  # VAR=valeur git push
        if not words:
            continue
        if words[0] == "cd" and len(words) > 1:
            directory = os.path.join(directory, os.path.expanduser(words[1]))
            continue
        if words[0] != "git":
            continue
        repo, i = directory, 1
        while i < len(words) and words[i].startswith("-"):
            if words[i] == "-C" and i + 1 < len(words):
                repo = os.path.join(repo, os.path.expanduser(words[i + 1]))
                i += 2
            elif words[i] in ("-c", "--git-dir", "--work-tree") and i + 1 < len(words):
                i += 2
            else:
                i += 1
        if i < len(words) and words[i] == "push":
            yield repo


def main():
    data = json.load(sys.stdin)
    command = data.get("tool_input", {}).get("command", "")
    cwd = data.get("cwd") or os.getcwd()
    if "push" not in command:
        return 0
    try:
        targets = list(push_targets(command, cwd))
    except ValueError:
        targets = [cwd] if "git push" in command else []

    for repo in targets:
        git_dir = git(repo, "rev-parse", "--absolute-git-dir")
        head = git(repo, "rev-parse", "HEAD")
        if not git_dir or not head:
            continue
        try:
            with open(os.path.join(git_dir, MARKER)) as f:
                approved = f.read().strip()
        except OSError:
            approved = ""
        if approved != head:
            name = os.path.basename(os.path.dirname(git_dir)).lower()
            print(
                f"Push bloqué : le HEAD {head[:8]} de '{name}' n'a pas été validé par la relecture.\n"
                f"Lance d'abord le sous-agent '{name}-pre-push-reviewer' (outil Agent) avec seulement "
                f"le chemin du dépôt, sans lui expliquer les changements. "
                f"Il enregistre lui-même la validation si tout est bon. "
                f"N'écris jamais {MARKER} toi-même.",
                file=sys.stderr,
            )
            return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
