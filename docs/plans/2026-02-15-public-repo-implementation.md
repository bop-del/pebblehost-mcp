# Pebblehost MCP Public Repository Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform pebblehost-mcp into a professional public GitHub repository with npm publishing, complete documentation, and v1.0.0 release.

**Architecture:** Git-based repository with npm package distribution, English documentation with bilingual examples, MIT licensed, targeting Pebblehost users and MCP developers.

**Tech Stack:** Node.js, TypeScript, MCP SDK, npm registry, GitHub

---

## Task 1: Create Repository Support Files

**Files:**
- Create: `/Users/boris.diebold/code/mc/pebblehost-mcp/.gitignore`
- Create: `/Users/boris.diebold/code/mc/pebblehost-mcp/.npmignore`
- Create: `/Users/boris.diebold/code/mc/pebblehost-mcp/.env.example`
- Create: `/Users/boris.diebold/code/mc/pebblehost-mcp/LICENSE`

**Step 1: Create .gitignore**

```bash
cd ~/code/mc/pebblehost-mcp
cat > .gitignore << 'EOF'
node_modules/
dist/
.env
*.log
.DS_Store
EOF
```

**Step 2: Create .npmignore**

```bash
cat > .npmignore << 'EOF'
src/
tsconfig.json
.env.example
*.log
docs/
.gitignore
.git
EOF
```

**Step 3: Create .env.example**

```bash
cat > .env.example << 'EOF'
# Get your API key from: https://panel.pebblehost.com/account/api
PEBBLEHOST_API_KEY=your_api_key_here

# Find your server ID in the panel URL: panel.pebblehost.com/server/XXXXXXXX
PEBBLEHOST_SERVER_ID=your_server_id_here

# Optional: Custom panel URL (default: https://panel.pebblehost.com)
# PEBBLEHOST_PANEL_URL=https://panel.pebblehost.com
EOF
```

**Step 4: Create MIT LICENSE**

```bash
cat > LICENSE << 'EOF'
MIT License

Copyright (c) 2026 Boris Diebold

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
EOF
```

**Step 5: Verify files created**

```bash
ls -la | grep -E "^\.(gitignore|npmignore|env\.example)|^LICENSE"
```

Expected: All 4 files listed

**Step 6: Commit support files**

```bash
git add .gitignore .npmignore .env.example LICENSE
git commit -m "chore: add repository support files (.gitignore, .npmignore, .env.example, LICENSE)"
```

---

## Task 2: Update package.json Metadata

**Files:**
- Modify: `/Users/boris.diebold/code/mc/pebblehost-mcp/package.json`

**Step 1: Add repository metadata**

Replace the entire package.json with:

```json
{
  "name": "pebblehost-mcp",
  "version": "1.0.0",
  "description": "MCP server for managing Pebblehost Minecraft servers via Claude",
  "type": "module",
  "main": "dist/index.js",
  "bin": {
    "pebblehost-mcp": "dist/index.js"
  },
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx src/index.ts"
  },
  "keywords": [
    "mcp",
    "minecraft",
    "pebblehost",
    "pterodactyl",
    "claude",
    "model-context-protocol"
  ],
  "author": "Boris Diebold",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/bop-del/pebblehost-mcp.git"
  },
  "homepage": "https://github.com/bop-del/pebblehost-mcp#readme",
  "bugs": {
    "url": "https://github.com/bop-del/pebblehost-mcp/issues"
  },
  "engines": {
    "node": ">=18"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0",
    "tsx": "^4.0.0"
  }
}
```

**Step 2: Verify package.json is valid**

```bash
npm run build
```

Expected: Build succeeds, dist/index.js created

**Step 3: Commit package.json**

```bash
git add package.json
git commit -m "chore: update package.json with repository metadata and keywords"
```

---

## Task 3: Create CHANGELOG.md

**Files:**
- Create: `/Users/boris.diebold/code/mc/pebblehost-mcp/CHANGELOG.md`

**Step 1: Create CHANGELOG.md**

```bash
cat > CHANGELOG.md << 'EOF'
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-15

### Added
- Initial public release
- 12 MCP tools for Minecraft server management
- Server status and resource monitoring (`get_server_status`, `get_server_info`)
- Power control operations (`power_action`: start/stop/restart/kill)
- File management (`list_files`, `read_file`, `write_file`, `delete_file`, `rename_file`)
- Directory operations (`create_directory`)
- Console command execution (`send_command`)
- Backup management (`list_backups`, `create_backup`)
- Console log retrieval (`get_console_log`)
- Claude Desktop integration via MCP protocol
- Comprehensive English documentation with bilingual examples
- MIT License

### Security
- Environment variable-based configuration
- No hardcoded credentials
- Bearer token authentication with Pterodactyl API
- Secure credential management guide
EOF
```

**Step 2: Verify CHANGELOG created**

```bash
cat CHANGELOG.md | head -20
```

Expected: Shows changelog header and v1.0.0 entry

**Step 3: Commit CHANGELOG**

```bash
git add CHANGELOG.md
git commit -m "docs: add CHANGELOG.md for v1.0.0"
```

---

## Task 4: Create CONTRIBUTING.md

**Files:**
- Create: `/Users/boris.diebold/code/mc/pebblehost-mcp/CONTRIBUTING.md`

**Step 1: Create CONTRIBUTING.md**

```bash
cat > CONTRIBUTING.md << 'EOF'
# Contributing to Pebblehost MCP

Thank you for your interest in contributing! This guide will help you get started.

## Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/pebblehost-mcp.git
   cd pebblehost-mcp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create your environment file**
   ```bash
   cp .env.example .env
   # Edit .env with your Pebblehost credentials
   ```

4. **Build the project**
   ```bash
   npm run build
   ```

5. **Test locally**
   - Configure Claude Desktop to use your local build
   - Point to `/full/path/to/pebblehost-mcp/dist/index.js`
   - Test all tools work correctly

## Project Structure

```
pebblehost-mcp/
├── src/
│   └── index.ts          # Main MCP server implementation
├── dist/                 # Built output (generated)
├── docs/
│   └── plans/            # Design and implementation docs
├── package.json          # Package metadata
└── tsconfig.json         # TypeScript configuration
```

### Key Components

- **MCP Server**: Uses [@modelcontextprotocol/sdk](https://github.com/modelcontextprotocol/sdk)
- **Pterodactyl API**: Pebblehost uses [Pterodactyl panel](https://dashflo.net/docs/api/pterodactyl/v1/)
- **Tool Handlers**: Defined in `tools` array, implemented in `handleTool()` switch

## Adding New Tools

To add a new MCP tool:

1. **Add tool definition** to the `tools` array in `src/index.ts`:
   ```typescript
   {
     name: "my_new_tool",
     description: "Clear description of what it does",
     inputSchema: {
       type: "object",
       properties: {
         param: {
           type: "string",
           description: "Parameter description"
         }
       },
       required: ["param"]
     }
   }
   ```

2. **Implement handler** in the `handleTool()` switch statement:
   ```typescript
   case "my_new_tool": {
     const { param } = args;
     const result = await apiRequest("/endpoint", "POST", { param });
     return `Result: ${result}`;
   }
   ```

3. **Use the `apiRequest()` helper** for all Pterodactyl API calls
   - Handles authentication automatically
   - Includes proper headers
   - Provides consistent error handling

4. **Update README.md** with:
   - Tool in the "Available Tools" table
   - Usage example with natural language prompt
   - Any special considerations

## Testing

**Manual Testing:**
- Test against a real Pebblehost server (or Pterodactyl instance)
- Verify tool works through Claude Desktop
- Test error cases (invalid input, API errors)
- Check response formatting is clear

**Automated Tests** (future):
- Unit tests for tool handlers
- Integration tests with mock API
- E2E tests with test server

## Code Style

- Follow existing TypeScript patterns
- Use async/await for asynchronous operations
- Provide clear error messages
- Keep tool handlers focused and simple
- Comment complex logic

## Pull Request Guidelines

1. **Keep changes focused**
   - One feature or fix per PR
   - Don't mix refactoring with new features

2. **Update documentation**
   - README if adding/changing tools
   - CHANGELOG.md with your changes
   - Code comments for complex logic

3. **Test thoroughly**
   - Verify against real Pebblehost server
   - Test error cases
   - Ensure no regressions

4. **Write clear commit messages**
   - Use conventional commits format
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation
   - `chore:` for maintenance

5. **PR Description**
   - Explain what and why
   - Link to related issues
   - Include testing steps

## Architecture

**Data Flow:**
```
Claude Desktop ↔ MCP Server ↔ Pterodactyl API ↔ Pebblehost Server
```

**Authentication:**
- Bearer token passed via `Authorization` header
- Token from `PEBBLEHOST_API_KEY` environment variable
- Server ID from `PEBBLEHOST_SERVER_ID` environment variable

**Communication:**
- MCP uses stdio transport with Claude Desktop
- Server communicates via Pterodactyl REST API
- All API responses converted to text for Claude

## Questions?

- **Issues**: [GitHub Issues](https://github.com/bop-del/pebblehost-mcp/issues)
- **Discussions**: [GitHub Discussions](https://github.com/bop-del/pebblehost-mcp/discussions)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
EOF
```

**Step 2: Verify CONTRIBUTING.md**

```bash
wc -l CONTRIBUTING.md
```

Expected: ~150+ lines

**Step 3: Commit CONTRIBUTING.md**

```bash
git add CONTRIBUTING.md
git commit -m "docs: add CONTRIBUTING.md with development guidelines"
```

---

## Task 5: Rewrite README.md (English with Enhanced Sections)

**Files:**
- Modify: `/Users/boris.diebold/code/mc/pebblehost-mcp/README.md`

**Step 1: Replace README.md with comprehensive English version**

Save the German examples first, then replace with:

```markdown
# Pebblehost MCP Server

[![npm version](https://img.shields.io/npm/v/pebblehost-mcp.svg)](https://www.npmjs.com/package/pebblehost-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

MCP server for managing your Pebblehost Minecraft server directly through Claude Desktop.

## Features

- 🖥️ **Server Status** - Monitor CPU, RAM, disk usage, and uptime
- ⚡ **Server Control** - Start, stop, restart, or kill your server
- 💬 **Console Commands** - Send commands directly (say, kick, whitelist, etc.)
- 📁 **File Management** - Read and edit configuration files
- 💾 **Backups** - List and create server backups
- 🔍 **Server Info** - Detailed server information and resource limits

## Prerequisites

- **Node.js** 18 or higher
- **Pebblehost account** with a Minecraft server
- **Claude Desktop** application installed

## Quick Start

```bash
npm install -g pebblehost-mcp
```

Then configure Claude Desktop (see [Installation](#installation) below).

## Installation

### Step 1: Install the Package

**Global installation (recommended):**
```bash
npm install -g pebblehost-mcp
```

**Or install from source:**
```bash
git clone https://github.com/bop-del/pebblehost-mcp.git
cd pebblehost-mcp
npm install
npm run build
```

### Step 2: Get Your Pebblehost Credentials

#### API Key
1. Go to [https://panel.pebblehost.com](https://panel.pebblehost.com)
2. Click your profile → **Account Settings** → **API Credentials**
3. Click **Create API Key**
4. Copy the generated key (starts with `ptlc_...`)

#### Server ID
1. Open your Minecraft server in the Pebblehost panel
2. Look at the browser URL: `panel.pebblehost.com/server/XXXXXXXX`
3. The `XXXXXXXX` is your server ID

### Step 3: Configure Claude Desktop

Open your Claude Desktop configuration file:

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

Add the following configuration:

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

**If installed from source** (not globally), use:
```json
{
  "mcpServers": {
    "pebblehost": {
      "command": "node",
      "args": ["/full/path/to/pebblehost-mcp/dist/index.js"],
      "env": {
        "PEBBLEHOST_API_KEY": "YOUR_API_KEY_HERE",
        "PEBBLEHOST_SERVER_ID": "YOUR_SERVER_ID_HERE"
      }
    }
  }
}
```

### Step 4: Restart Claude Desktop

Completely quit and reopen Claude Desktop for the changes to take effect.

### Step 5: Verify It Works

Ask Claude:
> "What's the status of my Minecraft server?"

## Usage Examples

Once configured, manage your server through natural conversation with Claude.

### Server Management

**Check server status:**
> "What's the status of my Minecraft server?"
>
> "Wie ist der Status vom Minecraft Server?"

**Control server power:**
> "Start the Minecraft server"
>
> "Restart the server"
>
> "Stop the server"

### File Management

**View configuration files:**
> "Show me the server.properties file"
>
> "Zeig mir die server.properties"

**Edit configuration:**
> "Set spawn-protection to 0 in server.properties"
>
> "Setz spawn-protection auf 0 in server.properties"

**Browse server files:**
> "List files in the plugins directory"
>
> "Show me what's in the logs folder"

### Player Management

**Whitelist operations:**
> "Add Felix_2024 to the whitelist"
>
> "Füg Felix_2024 zur Whitelist hinzu"

**Kick players:**
> "Kick player MaxMustermann with message 'Please don't grief!'"
>
> "Kick den Spieler MaxMustermann mit der Nachricht 'Bitte nicht grieven!'"

**Server commands:**
> "Send the command 'say Server restart in 5 minutes'"
>
> "Give player Steve 64 diamonds"

### Backups

**Manage backups:**
> "List all server backups"
>
> "Create a new backup called 'before-update'"

## Available Tools

| Tool | Description |
|------|-------------|
| `get_server_status` | Get current server status and resource usage (CPU, RAM, disk, uptime) |
| `get_server_info` | Get detailed server information including limits and allocations |
| `send_command` | Send a Minecraft command to the server console |
| `power_action` | Control server power state (start, stop, restart, kill) |
| `list_files` | List files and directories at a given path |
| `read_file` | Read the contents of a file (configs, logs, etc.) |
| `write_file` | Write content to a file (create or overwrite) |
| `delete_file` | Delete a file or directory |
| `create_directory` | Create a new directory |
| `rename_file` | Rename or move a file/directory |
| `list_backups` | List all available server backups |
| `create_backup` | Create a new server backup |
| `get_console_log` | Get recent console log lines (Note: requires WebSocket for full logs) |

## How It Works

This MCP server acts as a bridge between Claude and your Pebblehost Minecraft server:

```
Claude Desktop ↔ MCP Server ↔ Pterodactyl API ↔ Pebblehost Server
```

### Architecture

1. **MCP Protocol**: Implements the Model Context Protocol to communicate with Claude
2. **Pterodactyl API**: Pebblehost uses the Pterodactyl panel; this server calls their API
3. **Tools**: Exposes 12 tools that Claude can invoke to manage your server
4. **Authentication**: Uses Bearer token authentication with your API key

### Technical Stack

- **TypeScript** for type safety
- **MCP SDK** (`@modelcontextprotocol/sdk`) for protocol implementation
- **Node.js fetch API** for HTTP requests
- **Stdio transport** for Claude Desktop communication

## Troubleshooting

### "API error 401"
**Cause**: Invalid or expired API key

**Solution**:
1. Go to [Pebblehost Panel](https://panel.pebblehost.com) → Account → API Credentials
2. Generate a new API key
3. Update your Claude Desktop config with the new key
4. Restart Claude Desktop

### "API error 404"
**Cause**: Incorrect server ID

**Solution**:
1. Open your server in the Pebblehost panel
2. Check the URL: `panel.pebblehost.com/server/XXXXXXXX`
3. Update your Claude Desktop config with the correct server ID
4. Restart Claude Desktop

### Server Not Responding
**Possible causes**:
- Server is offline in the Pebblehost panel
- Server is suspended (check billing/account status)
- Network connectivity issues

**Solution**:
1. Check server status in the Pebblehost panel
2. Verify server is not suspended
3. Try starting the server manually in the panel first

### Permission Errors
**Cause**: API key doesn't have necessary permissions

**Solution**:
- Regenerate your API key in the panel
- Ensure you're using the correct API key for the correct account

### Rate Limiting
**Cause**: Too many API requests in a short time

**Solution**:
- Wait a few minutes before retrying
- Pterodactyl has built-in rate limiting to protect the server

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Development setup
- How to add new tools
- Pull request guidelines
- Testing approach

## Future Work

Planned enhancements for future versions:

- **Testing**: Unit tests, integration tests, E2E tests
- **Multiple Servers**: Support managing multiple Minecraft servers
- **WebSocket Console**: Real-time console log streaming
- **Config Files**: Alternative to environment variables
- **Docker**: Container image for easier deployment
- **Extended Features**: Schedules, databases, and more Pterodactyl features

See [CHANGELOG.md](CHANGELOG.md) for version history.

## License

MIT License - see [LICENSE](LICENSE) file for details.

Copyright (c) 2026 Boris Diebold

## Links

- **npm Package**: [https://www.npmjs.com/package/pebblehost-mcp](https://www.npmjs.com/package/pebblehost-mcp)
- **GitHub Repository**: [https://github.com/bop-del/pebblehost-mcp](https://github.com/bop-del/pebblehost-mcp)
- **Issues**: [https://github.com/bop-del/pebblehost-mcp/issues](https://github.com/bop-del/pebblehost-mcp/issues)
- **MCP Documentation**: [https://modelcontextprotocol.io](https://modelcontextprotocol.io)
- **Pebblehost**: [https://pebblehost.com](https://pebblehost.com)
```

**Step 2: Verify README**

```bash
cat README.md | head -30
```

Expected: Shows new English README with badges

**Step 3: Commit README**

```bash
git add README.md
git commit -m "docs: rewrite README with comprehensive English documentation"
```

---

## Task 6: Verify Build and Functionality

**Files:**
- Verify: `/Users/boris.diebold/code/mc/pebblehost-mcp/dist/index.js`
- Read: `/Users/boris.diebold/code/mc/pebblehost-mcp/package.json`

**Step 1: Clean and rebuild**

```bash
cd ~/code/mc/pebblehost-mcp
rm -rf dist
npm run build
```

Expected: Build succeeds, no errors

**Step 2: Verify dist output**

```bash
ls -lh dist/
head -5 dist/index.js
```

Expected:
- `index.js` and `index.d.ts` exist
- First line is `#!/usr/bin/env node`

**Step 3: Verify executable permission**

```bash
chmod +x dist/index.js
ls -l dist/index.js | grep "rwx"
```

Expected: Shows executable permission

**Step 4: Test bin command runs (dry run)**

```bash
node dist/index.js --help 2>&1 || echo "No help flag, but runs"
```

Expected: Either shows help or runs (will error on missing env vars, that's OK)

**Step 5: Commit if any changes**

```bash
git status
# If dist is tracked (shouldn't be due to .gitignore), no commit needed
```

---

## Task 7: Commit All Changes and Prepare for GitHub

**Files:**
- All uncommitted changes

**Step 1: Check git status**

```bash
cd ~/code/mc/pebblehost-mcp
git status
```

Expected: Working tree clean (all committed in previous tasks)

**Step 2: View commit log**

```bash
git log --oneline
```

Expected: Shows all commits from tasks 1-5

**Step 3: Create annotated tag for v1.0.0**

```bash
git tag -a v1.0.0 -m "Release version 1.0.0

Initial public release with:
- 12 MCP tools for Minecraft server management
- Comprehensive English documentation
- MIT license
- npm package support
"
```

**Step 4: Verify tag**

```bash
git tag -l
git show v1.0.0 --no-patch
```

Expected: Shows v1.0.0 tag with message

---

## Task 8: Create GitHub Repository

**Action:** Manual step - create on GitHub web interface

**Step 1: Go to GitHub**
- Navigate to: https://github.com/new
- Repository name: `pebblehost-mcp`
- Description: "MCP server for managing Pebblehost Minecraft servers via Claude"
- Visibility: **Public**
- Do NOT initialize with README, .gitignore, or license (we have those)

**Step 2: Add remote**

```bash
cd ~/code/mc/pebblehost-mcp
git remote add origin https://github.com/bop-del/pebblehost-mcp.git
```

**Step 3: Verify remote**

```bash
git remote -v
```

Expected: Shows origin pointing to GitHub

**Step 4: Push to GitHub**

```bash
git push -u origin main
git push --tags
```

Expected: All commits and tags pushed

**Step 5: Verify on GitHub**
- Visit: https://github.com/bop-del/pebblehost-mcp
- Check README renders correctly
- Check LICENSE is recognized
- Check v1.0.0 tag appears in releases

---

## Task 9: Publish to npm

**Action:** Publish package to npm registry

**Step 1: Login to npm (if not already)**

```bash
npm whoami || npm login
```

Expected: Shows your npm username or prompts for login

**Step 2: Verify package.json before publishing**

```bash
cat package.json | grep -E '"name"|"version"|"description"|"license"'
```

Expected:
- name: "pebblehost-mcp"
- version: "1.0.0"
- license: "MIT"

**Step 3: Dry run publish**

```bash
npm publish --dry-run
```

Expected: Shows what would be published, no errors

**Step 4: Publish to npm**

```bash
npm publish
```

Expected: Package published successfully

**Step 5: Verify on npm**

```bash
npm view pebblehost-mcp
```

Expected: Shows package details, version 1.0.0

**Step 6: Test global install (in a different directory)**

```bash
cd /tmp
npm install -g pebblehost-mcp
which pebblehost-mcp
```

Expected: Shows installed location

---

## Task 10: Create GitHub Release

**Action:** Create formal release on GitHub

**Step 1: Go to GitHub releases**
- Navigate to: https://github.com/bop-del/pebblehost-mcp/releases/new
- Choose tag: v1.0.0
- Release title: "v1.0.0 - Initial Public Release"

**Step 2: Add release notes**

Copy from CHANGELOG.md:

```markdown
## Initial Public Release

Pebblehost MCP is now available for managing your Pebblehost Minecraft servers directly through Claude Desktop!

### Features

- 🖥️ **Server Status** - Monitor CPU, RAM, disk usage, and uptime
- ⚡ **Server Control** - Start, stop, restart, or kill your server
- 💬 **Console Commands** - Send commands directly
- 📁 **File Management** - Read and edit configuration files
- 💾 **Backups** - List and create server backups

### Installation

```bash
npm install -g pebblehost-mcp
```

See the [README](https://github.com/bop-del/pebblehost-mcp#readme) for full setup instructions.

### What's Included

- 12 MCP tools for comprehensive server management
- Server status and resource monitoring
- Power control operations (start/stop/restart/kill)
- File management (read/write/delete/rename)
- Directory operations
- Console command execution
- Backup management
- Claude Desktop integration via MCP protocol
- Comprehensive documentation with bilingual examples
- MIT License

### Security

- Environment variable-based configuration
- No hardcoded credentials
- Bearer token authentication with Pterodactyl API

---

Full changelog: [CHANGELOG.md](https://github.com/bop-del/pebblehost-mcp/blob/main/CHANGELOG.md)
```

**Step 3: Publish release**

Click "Publish release"

**Step 4: Verify release**

Visit: https://github.com/bop-del/pebblehost-mcp/releases

Expected: v1.0.0 release appears with notes

---

## Task 11: Update README Badges

**Files:**
- Modify: `/Users/boris.diebold/code/mc/pebblehost-mcp/README.md:2-3`

**Step 1: Verify npm package published**

```bash
npm view pebblehost-mcp version
```

Expected: 1.0.0

**Step 2: Badges should already be correct**

The README already has:
```markdown
[![npm version](https://img.shields.io/npm/v/pebblehost-mcp.svg)](https://www.npmjs.com/package/pebblehost-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
```

These will automatically update once npm package is published.

**Step 3: View README on GitHub**

Visit: https://github.com/bop-del/pebblehost-mcp

Expected: Badges show correct version and license

**Step 4: If badges need updating, commit change**

```bash
# Only if changes needed
git add README.md
git commit -m "docs: update README badges"
git push
```

---

## Task 12: Final Verification Checklist

**Action:** Verify everything works end-to-end

**Step 1: GitHub repository check**

Visit https://github.com/bop-del/pebblehost-mcp and verify:
- [ ] README renders correctly with badges
- [ ] LICENSE file recognized (MIT badge)
- [ ] CONTRIBUTING.md accessible
- [ ] CHANGELOG.md accessible
- [ ] v1.0.0 release exists
- [ ] Repository description set
- [ ] Topics/tags set (mcp, minecraft, pebblehost, claude)

**Step 2: npm package check**

```bash
npm view pebblehost-mcp
```

Verify:
- [ ] Version is 1.0.0
- [ ] License is MIT
- [ ] Repository URL correct
- [ ] Keywords include: mcp, minecraft, pebblehost, claude
- [ ] Homepage points to GitHub

**Step 3: Local installation test**

```bash
cd /tmp
npm install -g pebblehost-mcp
pebblehost-mcp --version || echo "Runs but no version flag"
```

Expected: Binary installed globally

**Step 4: Documentation completeness**

Check repository has:
- [ ] README.md (comprehensive)
- [ ] CONTRIBUTING.md
- [ ] CHANGELOG.md
- [ ] LICENSE
- [ ] .gitignore
- [ ] .npmignore
- [ ] .env.example
- [ ] package.json (complete metadata)

**Step 5: Git check**

```bash
cd ~/code/mc/pebblehost-mcp
git status
git log --oneline | head -10
git tag -l
```

Expected:
- [ ] Working tree clean
- [ ] All commits pushed
- [ ] Tag v1.0.0 exists

---

## Success Criteria

- ✅ GitHub repository created and public
- ✅ All documentation files committed
- ✅ package.json has complete metadata
- ✅ npm package published as `pebblehost-mcp@1.0.0`
- ✅ GitHub release v1.0.0 created with notes
- ✅ README badges functional
- ✅ Global install works: `npm install -g pebblehost-mcp`
- ✅ No secrets in repository
- ✅ MIT license applied
- ✅ CONTRIBUTING guide available
- ✅ CHANGELOG started

## Optional: Announce Release (Task 13)

**Action:** Share the release (optional)

**Platforms to consider:**
- Reddit: r/ClaudeAI, r/admincraft
- X/Twitter: Announcement tweet
- Pebblehost community forums/Discord
- Model Context Protocol community

**Announcement template:**

```
🚀 Just released pebblehost-mcp v1.0.0!

Manage your Pebblehost Minecraft server directly through Claude Desktop using the Model Context Protocol.

Features:
- Server status & control
- File management
- Console commands
- Backups

Install: npm install -g pebblehost-mcp

https://github.com/bop-del/pebblehost-mcp
```

---

## Notes

- Design document: `docs/plans/2026-02-15-public-repo-design.md`
- Credentials already sanitized in README
- Git repository already initialized with first commit
- No automated tests in v1.0.0 (documented as future work)
- All tasks can be executed sequentially
- Tasks 8-9 require manual web actions (GitHub UI, npm publish)
