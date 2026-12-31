---
name: cleanup
description: Clean what lingers on this computer after PRs merge (worktrees, local and remote branches, stashes, dev servers, the app's idle session worktrees). Removes what is safe by rule, asks for the rest.
disable-model-invocation: true
---

# Cleanup

A branch's PR on GitHub tells you it is done: squash merges leave every branch unmerged to git (`git branch --merged` sees none). Invoking `/cleanup` is the go for the **Safe** column. The **Ask** column waits for the user's pick.

Run every command from the main checkout (`git rev-parse --path-format=absolute --git-common-dir`, its parent).

Never touch:

- the main checkout, and the worktree this session runs in with its branch;
- `main`, and `changeset-release/main`, which the Release workflow owns;
- `*-screenshots` branches: PR descriptions load their images from them.

## Steps

1. **Inventory**, read-only. Write the lists to the scratchpad.

   ```bash
   git fetch --prune
   gh pr list --state all --limit 1000 --json number,state,headRefName,headRefOid --jq '.[] | "\(.headRefName) \(.state) \(.number) \(.headRefOid)"' | sort > <scratchpad>/prs.txt
   git worktree list --porcelain
   git for-each-ref refs/heads refs/remotes/origin --format='%(refname:short) %(objectname) %(committerdate:relative)'
   git stash list --format='%H %cr %gs'
   df -k /Users | tail -1
   ```

   For each worktree, also read `git -C <path> status --porcelain` and its lock (the porcelain list prints `locked`).

   Done when every worktree, branch and stash has its PR state, its commits beyond `origin/main` (`git rev-list --count origin/main..<ref>`) and its age.

2. **Classify** each item, first match wins. "Merged" means the tip is in the head of a merged PR of that branch: `git merge-base --is-ancestor <ref> <headRefOid>`. "Closed" means the same with a PR closed unmerged. When git doesn't have the head, get it with `git fetch origin <headRefOid>`. A tip outside every PR's head holds commits that may exist only here.

   | Item | Keep | Safe | Ask |
   | --- | --- | --- | --- |
   | Worktree | an open PR; modified in the last hour (`find <path> -mmin -60 -not -path '*/node_modules/*' -print -quit`); or clean, on a branch that never had a PR: the app knows whether its session is open (step 5); or clean and detached, with no commit beyond `origin/main` or its HEAD in a PR (`gh api repos/{owner}/{repo}/commits/<sha>/pulls`) | clean, not locked, and its branch merged or closed | the rest: dirty, locked, or commits no PR has |
   | Local branch | an open PR, or checked out in a kept worktree | merged, or no commit beyond `origin/main` | the rest: closed, or commits no PR has |
   | Remote branch | an open PR | merged | the rest: closed, or no PR |
   | Stash |  |  | every one: the stash stack is shared with every session |

   A clean detached worktree is one the app keeps ready for new sessions: it reuses or removes those itself.

   `agent-*` worktrees are the Agent tool's; the others are the app's sessions. A locked `agent-*` worktree is locked by the app's process, which outlives the agent: ask, don't force it on your own.

   Done when every item sits in one column.

3. **Ask.** Show one table of the **Ask** items: item, why, age, commits beyond `origin/main` or files changed. Then call `AskUserQuestion` with `multiSelect`, one option per item or per group of alike items, four per question. Act only on what the user picks.

4. **Clean** the **Safe** items and the picked ones, in this order: a branch checked out in a worktree can't be deleted.
   1. Stop the dev servers running from a worktree you remove: `lsof -nP -iTCP -sTCP:LISTEN`, then `lsof -a -p <pid> -d cwd`.
   2. Remove each worktree: `git worktree remove <path>`; `--force --force` only for a picked dirty or locked one. Then `git worktree prune`.
   3. Delete each local branch: `git branch -D <branch>` (squash-merged branches need `-D`). Just before, drop from your list every branch `git worktree list` now shows checked out: other sessions keep working meanwhile.
   4. Delete each remote branch: `git push origin --delete <branch>`.
   5. Drop each picked stash by its sha: find its current `stash@{n}` with `git stash list --format='%H %gd'`, then `git stash drop stash@{n}`.

   Spell out each removal (its paths or branch names in the command), never a loop over a list file: auto mode refuses a bulk delete it can't read.

   Done when `git worktree list` and `git branch` show only the **Keep** items, the never-touch ones and what the user left unpicked.

5. **App sessions.** Call `get_storage_usage`. When it shows idle worktrees of inactive sessions, offer `clean_up_worktrees` with `older_than_days: 30`. It removes only the worktrees, after the app asks the user on its own card; the sessions and branches stay.

6. **Report** in a few lines: what went, per kind, the disk freed, and what stays and why. Measure the disk with `df -k` before and after, not `du`: pnpm clones `node_modules` from its store, so `du` counts gigabytes that removing a worktree does not free.

Done when nothing remains in the **Safe** column and every **Ask** item was the user's call.
