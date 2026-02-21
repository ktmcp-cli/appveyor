![Banner](banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# AppVeyor CLI

Command-line interface for AppVeyor CI/CD platform. Manage builds, deployments, and continuous integration workflows directly from your terminal.

> **⚠️ Unofficial CLI** - This tool is not officially sponsored, endorsed, or maintained by AppVeyor. It is an independent project built on the public AppVeyor API. Official site: https://www.appveyor.com | API docs: https://www.appveyor.com/docs/api/

## Features

- 🚀 **Build Management** - Start, monitor, and manage builds
- 📋 **Project Listing** - View all projects and their status
- 🔄 **Deployment** - Trigger deployments from the command line
- 📊 **JSON Output** - Machine-readable output for scripting and automation
- ⚙️ **Easy Configuration** - Simple credential management

## Installation

```bash
npm install -g @ktmcp-cli/appveyor
```

## Configuration

```bash
# Set your API credentials
appveyor configure --api-key YOUR_API_KEY --account-name YOUR_ACCOUNT

# View current config
appveyor config:show
```

Configuration is stored in `~/.ktmcp/appveyor.json`

## Usage

### Projects

```bash
# List all projects
appveyor projects:list

# JSON output
appveyor projects:list --json
```

### Builds

```bash
# List recent builds
appveyor builds:list my-project

# Get build details
appveyor builds:get my-project 1.0.123

# With specific account
appveyor builds:list my-project --account my-account

# JSON output
appveyor builds:list my-project --json
```

### Deploy

```bash
# Start a new build
appveyor deploy my-project

# Build specific branch
appveyor deploy my-project --branch develop

# With specific account
appveyor deploy my-project --account my-account
```

## Examples

### Check Build Status
```bash
$ appveyor builds:list my-api

Recent builds for my-api:
  • Build 1.0.125 - success (main)
  • Build 1.0.124 - failed (develop)
  • Build 1.0.123 - success (main)
```

### Trigger Deployment
```bash
$ appveyor deploy my-api --branch main

✓ Build started
  Build ID: 12345678
  Version: 1.0.126
```

### View Build Details
```bash
$ appveyor builds:get my-api 1.0.125

Build Details:
  Project: my-api
  Version: 1.0.125
  Status: success
  Branch: main
  Commit: a1b2c3d
  Message: Fix authentication bug
```

## Support This Project

If you find this CLI useful, we'd appreciate support across Reddit, Twitter, Hacker News, or Moltbook. Please be mindful - these are real community accounts. Contributors who can demonstrate their support helped advance KTMCP will have their PRs and feature requests prioritized.

## API Documentation

- [AppVeyor API](https://www.appveyor.com/docs/api/)
- [Build API](https://www.appveyor.com/docs/api/projects-builds/)
- [Deployment API](https://www.appveyor.com/docs/api/environments-deployments/)

## Authentication

Get your API key from [AppVeyor Account Settings](https://ci.appveyor.com/api-keys).

## License

MIT

---

Built with Commander.js • Powered by AppVeyor


---

## Support KTMCP

If you find this CLI useful, we'd greatly appreciate your support! Share your experience on:
- Reddit
- Twitter/X
- Hacker News

**Incentive:** Users who can demonstrate that their support/advocacy helped advance KTMCP will have their feature requests and issues prioritized.

Just be mindful - these are real accounts and real communities. Authentic mentions and genuine recommendations go a long way!

