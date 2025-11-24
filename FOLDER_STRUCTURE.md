# Test Repository Folder Structure

```
test-repo/
│
├── .github/
│   └── workflows/
│       └── test.yml              # GitHub Actions workflow for CI/CD
│
├── src/
│   ├── index.js                  # Main application entry point
│   └── utils.js                  # Utility functions
│
├── .gitignore                    # Git ignore patterns
├── package.json                  # Node.js project configuration
│
├── README.md                     # Main documentation
├── SETUP_GUIDE.md               # Step-by-step setup instructions
├── QUICK_COMMANDS.md            # Quick reference for common commands
└── FOLDER_STRUCTURE.md          # This file
```

## File Descriptions

### Application Files

- **`src/index.js`**
  - Main application entry point
  - Demonstrates basic JavaScript functionality
  - Can be run with `npm start`

- **`src/utils.js`**
  - Utility functions (greet, calculateSum, etc.)
  - Demonstrates modular code organization

### Configuration Files

- **`package.json`**
  - Node.js project metadata
  - Defines scripts: `test` and `start`
  - No dependencies required

- **`.gitignore`**
  - Excludes node_modules, logs, and IDE files
  - Standard Node.js ignore patterns

### CI/CD

- **`.github/workflows/test.yml`**
  - GitHub Actions workflow
  - Runs on push and pull requests
  - Tests: checkout, install, test, run
  - Will appear in dashboard's "Workflow Runs" section

### Documentation

- **`README.md`**
  - Overview of the test repository
  - Purpose and test scenarios
  - Quick start guide

- **`SETUP_GUIDE.md`**
  - Detailed step-by-step setup instructions
  - How to create GitHub repo
  - How to install GitHub App
  - How to verify in dashboard

- **`QUICK_COMMANDS.md`**
  - Quick reference for common Git commands
  - Testing scenarios
  - Useful shortcuts

- **`FOLDER_STRUCTURE.md`**
  - This file
  - Visual overview of the project structure

## What Gets Tracked by GitHub Client

When you push this to GitHub and view in the dashboard:

✅ **Repository Info**
- Name, description, visibility
- Star count, fork count
- Primary language (JavaScript)

✅ **Commits**
- All commits you make
- Author, message, timestamp
- Commit SHA

✅ **Pull Requests**
- Any PRs you create
- State (open/closed/merged)
- Author, title, number

✅ **Workflow Runs**
- GitHub Actions executions
- Status (queued/in_progress/completed)
- Conclusion (success/failure/cancelled)

✅ **Statistics**
- Contributors count
- Language breakdown
- Repository metrics

## Next Steps

1. Follow `SETUP_GUIDE.md` to push this to GitHub
2. Install your GitHub App on the repository
3. View it in the dashboard at http://localhost:3001
4. Make changes and watch them appear in real-time!

---

**Total Files:** 8 files + 1 workflow  
**Languages:** JavaScript, Markdown, YAML  
**Size:** ~5 KB
