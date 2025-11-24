# Setup Guide - Test Repository

Follow these steps to push this test repository to GitHub and test the GitHub Client dashboard.

## Step 1: Create a GitHub Repository

### Option A: Using GitHub Web Interface
1. Go to https://github.com/new
2. Repository name: `github-client-test` (or any name you prefer)
3. Description: "Test repository for GitHub Client demo"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README (we already have one)
6. Click "Create repository"

### Option B: Using GitHub CLI
```bash
gh repo create github-client-test --public --description "Test repository for GitHub Client demo"
```

## Step 2: Initialize Git in This Folder

Open terminal in the `test-repo` folder and run:

```bash
cd test-repo
git init
git add .
git commit -m "Initial commit: Add test repository for GitHub Client demo"
```

## Step 3: Connect to GitHub Repository

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/github-client-test.git
git branch -M main
git push -u origin main
```

Or if you used GitHub CLI:
```bash
git remote add origin $(gh repo view --json url -q .url)
git branch -M main
git push -u origin main
```

## Step 4: Install GitHub App on This Repository

1. Go to your GitHub App settings:
   - https://github.com/settings/apps/YOUR_APP_NAME
   
2. Click "Install App" in the left sidebar

3. Select your account/organization

4. Choose "Only select repositories"

5. Select the `github-client-test` repository

6. Click "Install"

## Step 5: Verify in the Dashboard

1. Make sure the demo UI is running:
   ```bash
   # In the main project folder (not test-repo)
   npx ts-node src/demo-ui.ts
   ```

2. Open http://localhost:3001 in your browser

3. Click "Load Repositories"

4. You should see your `github-client-test` repository!

5. Click on it to view:
   - ✅ Repository stats (stars, forks, languages)
   - ✅ Recent commits
   - ✅ Pull requests (none yet)
   - ✅ Workflow runs (will appear after first push)

## Step 6: Test Different Scenarios

### Test Commits
```bash
# Make a change
echo "console.log('Testing commits');" >> src/index.js
git add .
git commit -m "Test: Add console log"
git push

# Refresh dashboard to see new commit
```

### Test Pull Requests
```bash
# Create a new branch
git checkout -b feature/test-pr
echo "// New feature" >> src/utils.js
git add .
git commit -m "Add new feature"
git push -u origin feature/test-pr

# Create PR on GitHub
gh pr create --title "Test PR" --body "Testing PR tracking"

# View in dashboard
```

### Test Workflow Runs
The workflow will automatically run when you push to main or create a PR.
Check the "Workflow Runs" section in the dashboard!

## Troubleshooting

### Repository Not Showing Up?
- Verify the GitHub App is installed on the repository
- Check the installation ID in `.env` matches your installation
- Restart the demo UI server

### No Commits Showing?
- Make sure you've pushed at least one commit
- The repository might be empty initially

### Workflow Not Running?
- GitHub Actions must be enabled on your repository
- Check the "Actions" tab on GitHub to see if workflows are running

## What to Expect

After setup, your dashboard should show:

```
📦 Repositories
  └─ github-client-test (public)
     ⭐ 0 | 🍴 0

📊 Repository Stats
  ⭐ Stars: 0
  🍴 Forks: 0
  👥 Contributors: 1
  📝 Languages: JavaScript

💻 Recent Commits
  └─ abc1234 - Initial commit: Add test repository
     by Your Name • Nov 24, 2025

🔀 Pull Requests
  └─ (Create a PR to see it here)

⚙️ Workflow Runs
  └─ Test Workflow - completed (success)
```

## Next Steps

Once everything is working:
1. ✅ Make more commits and watch them appear
2. ✅ Create PRs and see them tracked
3. ✅ Trigger workflows and monitor their status
4. ✅ Test the automatic token refresh by leaving the dashboard open

Enjoy testing the GitHub Client! 🚀
