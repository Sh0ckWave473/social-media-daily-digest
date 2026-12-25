# Social Media Daily Digest

A social media analysis tool that tracks a user's recommendations and interests, then curates a finite playlist of content to watch for the day. It is for people who want to keep up with accounts they follow without staying in social apps for too long.

The product design and MVP scope are in [DESIGN.md](./DESIGN.md). The first build is a responsive Next.js and TypeScript prototype with sample digest content and an embedded YouTube player. Google sign-in, account connection, and live YouTube data are not implemented yet.

## Development setup

See the [web app setup guide](./web/README.md) for workstation prerequisites, clone and install steps, the library list, and development commands.

## Git workflow

Use a short-lived branch for each change. The examples below use PowerShell and assume the remote is named `origin` and the default branch is `main`.

The `web-build` GitHub Actions check in [`.github/workflows/web-build.yml`](./.github/workflows/web-build.yml) installs the app dependencies and runs its production build on pull requests targeting `main` and pushes to `main`.

### Start a change

Update local `main`, then create a feature branch from it:

```powershell
git status
git switch main
git fetch --prune origin
git pull --ff-only origin main
git switch -c feature/short-description
```

Check `git status` before switching branches. Commit or stash any unfinished changes first.

### Commit and push

After making the change, review and stage only the files you intend to include:

```powershell
git status
git add path/to/file another/path
git diff --cached --check
git diff --cached
git commit -m "Describe the change"
git push -u origin feature/short-description
```

For later commits on the same branch, use `git push` without `-u`. The first push uses `-u` to set the upstream branch.

### Update a feature branch with main

Before opening a pull request, bring a long-running feature branch up to date:

```powershell
git fetch origin
git switch feature/short-description
git rebase origin/main
git push --force-with-lease
```

Rebase moves your branch commits on top of the latest `main`. Because that changes commit IDs, the push needs `--force-with-lease`; it checks that the remote branch has not changed unexpectedly before updating it. Only rebase your own feature branch, not shared work. For a new branch, create it from the latest `main` and skip this step.

### Open and finish a pull request

Push the branch, then open a pull request on GitHub with `main` as the base branch. Describe the change and note any relevant checks or limitations. After the pull request is merged, update local `main` and remove the finished branch:

```powershell
git switch main
git fetch --prune origin
git pull --ff-only origin main
git branch -d feature/short-description
```

If GitHub has not deleted the remote feature branch automatically, delete it there or run `git push origin --delete feature/short-description`. Use `git branch -d` for local cleanup; it refuses to delete a branch Git does not recognize as merged.

### Protect `main` on GitHub

In the repository on GitHub, open **Settings → Rules → Rulesets** (or **Settings → Branches** for a classic branch protection rule) and create a rule targeting `main`. Require a pull request before merging, require the `web-build` status check to pass, and block force pushes and branch deletion. A pull request rule prevents ordinary direct pushes to `main`; optionally prevent administrators from bypassing the rule if you want that restriction to apply to them too. GitHub must see a `web-build` run at least once before it can be selected as a required check.
