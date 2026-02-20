# AppVeyor CLI - AI Agent Guide

## Purpose
This CLI provides access to AppVeyor, a continuous integration and deployment platform for Windows, Linux, and macOS applications.

## Installation
```bash
npm install -g @ktmcp-cli/appveyor
```

## Configuration
```bash
appveyor configure --api-key YOUR_API_KEY --account-name YOUR_ACCOUNT
```

## Common Commands

### Project Management
```bash
appveyor projects:list
appveyor projects:list --json
```

### Build Management
```bash
appveyor builds:list PROJECT_SLUG
appveyor builds:get PROJECT_SLUG BUILD_VERSION
appveyor builds:list PROJECT_SLUG --account ACCOUNT_NAME
appveyor builds:list PROJECT_SLUG --json
```

### Deployment
```bash
appveyor deploy PROJECT_SLUG
appveyor deploy PROJECT_SLUG --branch BRANCH_NAME
appveyor deploy PROJECT_SLUG --account ACCOUNT_NAME
```

### View Configuration
```bash
appveyor config:show
```

## Output Formats
- Default: Human-readable formatted list with color-coded status
- `--json`: Raw JSON response from API

## Exit Codes
- 0: Success
- 1: Error (missing config, API error, network error)

## Common Use Cases
1. **CI/CD Automation** - Trigger builds from scripts or other automation
2. **Build Monitoring** - Check build status and history
3. **Multi-Branch Deployment** - Deploy different branches
4. **Integration Testing** - Start builds and wait for results
5. **Status Dashboards** - Extract build data for monitoring

## Error Handling
The CLI provides clear error messages for:
- Missing API credentials
- Invalid project names
- Network errors
- API rate limits
- Build failures

## Best Practices
- Use `--json` for programmatic access
- Store API key securely in config
- Use project slugs (not display names)
- Monitor build status before deploying
