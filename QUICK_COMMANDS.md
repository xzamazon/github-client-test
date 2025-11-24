# Quick Commands Reference

## Initial Setup (One Time)

```bash
# Navigate to test-repo folder
cd test-repo

# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: Add test repository for GitHub Client demo"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/github-client-test.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Making Test Commits

```bash
# Make a change
echo "// Test change $(date)" >> src/index.js

# Commit and push
git add .
git commit -m "Test: Update at $(date)"
git push
```

## Creating Test Pull Requests

```bash
# Create feature branch
git checkout -b feature/test-$(date +%s)

# Make changes
echo "// Feature test" >> src/utils.js

# Commit and push
git add .
git commit -m "Add test feature"
git push -u origin HEAD

# Create PR (using GitHub CLI)
gh pr create --title "Test PR" --body "Testing PR tracking" --web
```

## Viewing in Dashboard

```bash
# Start the demo UI (from main project folder)
cd ..
npx ts-node src/demo-ui.ts

# Open browser
open http://localhost:3001
```

## Checking GitHub App Installation

```bash
# List installations (using GitHub CLI)
gh api /app/installations

# Or visit in browser
open https://github.com/settings/installations
```

## Useful Git Commands

```bash
# Check status
git status

# View commit history
git log --oneline -10

# View remote URL
git remote -v

# Pull latest changes
git pull

# View branches
git branch -a
```

## Testing Scenarios

### Scenario 1: Multiple Commits
```bash
for i in {1..5}; do
  echo "// Commit $i" >> src/index.js
  git add .
  git commit -m "Test commit $i"
done
git push
```

### Scenario 2: Simulate Team Activity
```bash
# Create multiple branches
git checkout -b feature/auth
echo "// Auth feature" >> src/utils.js
git add . && git commit -m "Add auth"
git push -u origin feature/auth

git checkout main
git checkout -b feature/api
echo "// API feature" >> src/utils.js
git add . && git commit -m "Add API"
git push -u origin feature/api
```

### Scenario 3: Trigger Workflow
```bash
# Any push to main triggers the workflow
git checkout main
echo "// Trigger workflow" >> README.md
git add . && git commit -m "Trigger workflow test"
git push
```

## Cleanup (If Needed)

```bash
# Remove remote
git remote remove origin

# Delete local git
rm -rf .git

# Start fresh
git init
```

---

**Tip:** Keep the dashboard open while making changes to see real-time updates!
