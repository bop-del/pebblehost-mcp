# Pebblehost MCP Public Repository Design

**Date:** 2026-02-15
**Status:** Approved
**Target Audience:** Pebblehost users, MCP developers, personal use (Boris & Felix)

## Overview

Transform the private Pebblehost MCP implementation into a professional, public GitHub repository with npm publishing. The project enables Minecraft server management through Claude Desktop via the Model Context Protocol.

## Goals

1. **Security:** No credentials exposed in code or git history
2. **Discoverability:** Easy to find and install via npm
3. **Self-explanatory:** Complete documentation for all skill levels
4. **Multi-audience:** Serve personal users, Pebblehost customers, and MCP developers
5. **Professional:** Production-ready v1.0.0 release

## Design Decisions

### 1. Repository Setup & Security

**Approach:**
- Fresh git repository (no history with credentials)
- Sanitize README credentials → placeholders
- Standard `.gitignore` for Node.js projects
- `.env.example` for configuration template
- MIT License for maximum openness

**Security verification:**
- ✅ Code uses environment variables only
- ✅ README credentials sanitized (completed)
- ✅ No `.env` in git
- ✅ Fresh repo = no credential history

**Files to add:**
```
.gitignore       # node_modules, dist, .env, logs
.env.example     # Template with placeholder credentials
LICENSE          # MIT License
.npmignore       # Exclude src/ from npm package
```

### 2. Documentation Structure

**Language:** English primary, preserve German examples in Usage section

**README sections:**
1. **Header:** Project title, description, badges (npm version, license)
2. **Features:** Bullet list of capabilities
3. **Prerequisites:** Node.js >=18, Pebblehost account, Claude Desktop
4. **Quick Start:** 4-line installation snippet
5. **Installation:** Detailed step-by-step with credential acquisition
6. **Usage Examples:** Natural language examples (bilingual)
7. **Available Tools:** Reference table
8. **How It Works:** Architecture diagram and explanation
9. **Troubleshooting:** Common issues and solutions
10. **Contributing:** Link to CONTRIBUTING.md
11. **Future Work:** Testing, features roadmap
12. **License:** MIT

**Additional documentation files:**
- `CONTRIBUTING.md` - Development setup, PR guidelines, architecture
- `CHANGELOG.md` - Semantic versioning history

### 3. Package Distribution

**npm package name:** `pebblehost-mcp`
**Installation method:** Global npm install (recommended)

**package.json enhancements:**
```json
{
  "name": "pebblehost-mcp",
  "version": "1.0.0",
  "description": "MCP server for managing Pebblehost Minecraft servers via Claude",
  "license": "MIT",
  "author": "Boris Diebold",
  "repository": {
    "type": "git",
    "url": "https://github.com/bop-del/pebblehost-mcp"
  },
  "homepage": "https://github.com/bop-del/pebblehost-mcp#readme",
  "bugs": "https://github.com/bop-del/pebblehost-mcp/issues",
  "keywords": [
    "mcp",
    "minecraft",
    "pebblehost",
    "pterodactyl",
    "claude",
    "model-context-protocol"
  ]
}
```

**Distribution channels:**
- npm registry (primary)
- GitHub repository
- Awesome MCP Servers list (if available)
- Community forums (Pebblehost, Reddit r/ClaudeAI, r/admincraft)

### 4. Installation Flow

**Recommended installation:**
```bash
npm install -g pebblehost-mcp
```

**Claude Desktop configuration:**
```json
{
  "mcpServers": {
    "pebblehost": {
      "command": "pebblehost-mcp",
      "env": {
        "PEBBLEHOST_API_KEY": "YOUR_API_KEY_HERE",
        "PEBBLEHOST_SERVER_ID": "YOUR_SERVER_ID_HERE"
      }
    }
  }
}
```

**Credential acquisition guide:**
1. **API Key:** Pebblehost Panel → Account Settings → API Credentials
2. **Server ID:** Panel URL `panel.pebblehost.com/server/XXXXXXXX`

**Alternative (development):**
```bash
git clone https://github.com/bop-del/pebblehost-mcp
cd pebblehost-mcp
npm install
npm run build
# Use full path to dist/index.js in Claude config
```

### 5. Usage Documentation

**Natural language examples** (preserve bilingual):
- Server status checks
- Power control (start/stop/restart)
- File management (read/write configs)
- Player management (whitelist, kick)
- Backup operations
- Console commands

**Tools reference table:**
Complete list of 12 available tools with descriptions

**Troubleshooting:**
- API 401 (invalid key) → regenerate credentials
- API 404 (wrong server ID) → check panel URL
- Server not responding → verify server status in panel
- Permission errors → API key scope
- Rate limiting → Pterodactyl API limits

### 6. Developer Experience

**CONTRIBUTING.md sections:**
- Development setup (fork, clone, install, test)
- Project structure explanation
- Adding new tools (guide for extending functionality)
- Testing approach (manual testing against Pebblehost server)
- PR guidelines (focused changes, documentation updates)

**Architecture documentation:**
```
Claude Desktop ←→ MCP Server ←→ Pterodactyl API ←→ Pebblehost Server
```

**Tech stack:**
- TypeScript (type safety)
- MCP SDK (@modelcontextprotocol/sdk)
- Node.js fetch (HTTP requests)
- Stdio transport (Claude Desktop communication)

**How to extend:**
1. Add tool definition to `tools` array
2. Implement handler in `handleTool()` switch
3. Use `apiRequest()` helper for API calls
4. Update README with tool documentation

### 7. Testing Strategy

**v1.0.0 Approach:**
- No automated tests initially (documented as future work)
- Manual testing against live Pebblehost server
- Integration testing via Claude Desktop

**Future work (add to README):**
- Unit tests for tool handlers
- Integration tests with mock Pterodactyl API
- E2E tests with test server

### 8. Release & Publishing

**Version:** 1.0.0 (immediate public release)

**Publishing checklist:**
1. ✅ Sanitize credentials
2. ⏳ Add all new files (.gitignore, LICENSE, etc.)
3. ⏳ Rewrite README (English, complete sections)
4. ⏳ Update package.json metadata
5. ⏳ Create GitHub repository `bop-del/pebblehost-mcp`
6. ⏳ Initial commit and push
7. ⏳ `npm publish` (requires npm account login)
8. ⏳ Create GitHub Release v1.0.0 with changelog
9. ⏳ Announce (optional: Reddit, X, Pebblehost community)

**CHANGELOG.md initial entry:**
```markdown
# Changelog

## [1.0.0] - 2026-02-15

### Added
- Initial public release
- 12 MCP tools for Minecraft server management
- Server status and resource monitoring
- Power control (start/stop/restart/kill)
- File management (read/write/delete/rename)
- Console command execution
- Backup creation and listing
- Player management (whitelist, kick, etc.)
- Claude Desktop integration via MCP
- Comprehensive documentation and examples
- MIT License

### Security
- Environment variable-based configuration
- No hardcoded credentials
- API key authentication with Pterodactyl
```

**Semantic versioning strategy:**
- Patch (1.0.x): Bug fixes, documentation updates
- Minor (1.x.0): New tools, features
- Major (x.0.0): Breaking API changes

## Repository Structure

```
pebblehost-mcp/
├── .gitignore              # Git ignore rules
├── .npmignore              # npm publish exclusions
├── .env.example            # Configuration template
├── LICENSE                 # MIT License
├── README.md               # Main documentation (enhanced)
├── CONTRIBUTING.md         # Developer guide
├── CHANGELOG.md            # Version history
├── package.json            # Package metadata (enhanced)
├── package-lock.json       # Dependency lock
├── tsconfig.json           # TypeScript config (existing)
├── docs/
│   └── plans/
│       └── 2026-02-15-public-repo-design.md  # This file
├── src/
│   └── index.ts            # MCP server implementation (existing)
├── dist/                   # Built output (gitignored)
└── node_modules/           # Dependencies (gitignored)
```

## File Contents

### .gitignore
```
node_modules/
dist/
.env
*.log
.DS_Store
```

### .env.example
```bash
# Get your API key from: https://panel.pebblehost.com/account/api
PEBBLEHOST_API_KEY=your_api_key_here

# Find your server ID in the panel URL: panel.pebblehost.com/server/XXXXXXXX
PEBBLEHOST_SERVER_ID=your_server_id_here

# Optional: Custom panel URL (default: https://panel.pebblehost.com)
# PEBBLEHOST_PANEL_URL=https://panel.pebblehost.com
```

### .npmignore
```
src/
tsconfig.json
.env.example
*.log
docs/
```

### LICENSE
```
MIT License

Copyright (c) 2026 Boris Diebold

[Standard MIT License text]
```

## Implementation Order

1. Create support files (.gitignore, .env.example, LICENSE, .npmignore)
2. Rewrite README.md (English, complete sections)
3. Create CONTRIBUTING.md
4. Create CHANGELOG.md
5. Update package.json metadata
6. Verify build works (`npm run build`)
7. Initialize git repository
8. Initial commit
9. Create GitHub repository
10. Push to GitHub
11. npm publish
12. Create GitHub Release v1.0.0
13. Update README badges with npm version/license
14. Announce (optional)

## Success Criteria

- ✅ Clean repository with no secrets
- ✅ Professional documentation
- ✅ Published to npm
- ✅ Installable via `npm install -g pebblehost-mcp`
- ✅ Easy setup for first-time users
- ✅ Clear contribution guidelines
- ✅ Proper licensing (MIT)
- ✅ Version tagged and released

## Trade-offs

**Decided against:**
- Bilingual documentation (complexity) → English primary, German examples only
- Automated tests in v1.0.0 (time) → Manual testing, tests in future
- GitHub Pages docs site (overhead) → Everything in README
- Organization package (@pebblehost/mcp) → Simpler package name

**Accepted:**
- No automated tests initially (documented as future work)
- Manual credential setup (no auth flow automation)
- Single file implementation (simple, maintainable)
- Global install recommended (user convenience over isolation)

## Future Enhancements

Documented in README as roadmap:
- Automated tests (unit, integration, E2E)
- Support for multiple servers
- WebSocket console streaming
- Configuration file support
- Docker image
- Additional Pterodactyl features (schedules, databases, etc.)

## Notes

- Original German README preserved in usage examples
- Credentials already sanitized before git init
- No breaking changes expected in 1.x series
- Community feedback will drive prioritization
