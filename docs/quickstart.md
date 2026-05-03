# Quickstart — aurekai-openvsx

Aurekai VS Code extension published to Open VSX Registry.

## Install from Open VSX

Search for "aurekai" in the VS Code Extensions panel (Open VSX source), or:

```bash
code --install-extension aurekai.aurekai-vscode
```

## Commands

| Command | Description |
|---|---|
| `Aurekai: Doctor Deep` | Run `akai doctor --deep` |
| `Aurekai: Verify Manifest` | Run `akai verify --manifest artifact.json` |
| `Aurekai: Release Gate` | Run `akai release gate` |

## Validate

```bash
bash tests/validate-schemas.sh
bash tests/validate-scripts.sh
```
