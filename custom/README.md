# Local Pots fork

Keep platform code here. Runtime state, credentials and Node live outside Git. Leave src/ and the upstream tests intact. This fork is public. Keep proprietary work in a separate private repository.

On macOS, install Node 24 and run npm ci --ignore-scripts. Set POTS_NODE to the absolute Node 24 binary and POTS_STATE to a dedicated, private directory outside the repo. Defaults use ../../work/node24/bin/node and ../../work/pots-state. Run from the repository root:

    custom/local check
    custom/local start

In another terminal run custom/local status or custom/local setup. Stop the foreground gateway with Ctrl-C. The profile is for offline evaluation with loopback pages only. No shell, external inference, tunnel, or host account access is intended. This is process isolation, not a VM. Keep real credentials out of this environment. Review new code and dependencies before running it.

The weekly GitHub Action targets this fork's main from Crokily:main without checking out upstream code. Merge with a merge commit, not squash, so ancestry is preserved. GitHub may skip automatic CI for bot-created PRs. The Pi workflow checks the pinned Pi family together on Tuesdays. Review changes before merging, especially workflow files and lockfiles.
