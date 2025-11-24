# Test Repository for GitHub Client Demo

This is a test repository to demonstrate the GitHub Client functionality.

## Purpose

This repository is used to test:
- ✅ Repository detection by GitHub App
- ✅ Commit tracking
- ✅ Pull request monitoring
- ✅ GitHub Actions workflow tracking
- ✅ Metrics collection

## Setup Instructions

1. **Create a new repository on GitHub** (or use existing one)
2. **Install your GitHub App** on this repository
3. **Push this folder** to the repository
4. **View in the demo UI** at http://localhost:3001

## Test Scenarios

### Scenario 1: Basic Repository Info
- The dashboard should display this repository
- Show star count, fork count, and language stats

### Scenario 2: Commits
- Make commits to this repository
- View them in the "Recent Commits" section

### Scenario 3: Pull Requests
- Create a PR in this repository
- See it appear in the "Pull Requests" section

### Scenario 4: GitHub Actions
- Add a workflow file (see `.github/workflows/test.yml`)
- Workflow runs will appear in the dashboard

## Files in This Test Repo

- `README.md` - This file
- `src/index.js` - Sample JavaScript file
- `src/utils.js` - Sample utility functions
- `.github/workflows/test.yml` - Sample GitHub Actions workflow
- `package.json` - Sample Node.js project config

## Next Steps

After pushing this to GitHub:
1. Open the demo UI: http://localhost:3001
2. Click "Load Repositories"
3. Select this repository
4. Explore all the metrics!

---

**Last Updated:** November 24, 2025
