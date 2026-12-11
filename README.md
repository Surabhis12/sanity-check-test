# Sanity Check Action: Demo and Validation Repository

This repository demonstrates and validates **[Multi-Language Sanity Check Action](https://github.com/Surabhis12/sanity-check-action)**, a reusable GitHub Action that automatically reviews the source files changed in a pull request for common code-quality problems and security mistakes.

It contains a minimal CI workflow that consumes the action, plus a set of reference samples (flawed and clean) in seven languages that are used to prove the action behaves correctly.

## What this demonstrates

- A **reusable composite GitHub Action**, published with semantic version tags and consumed from a separate repository
- **Automated pull request review** across C/C++, JavaScript/TypeScript, Rust, Kotlin, Swift, Java and Dart/Flutter
- **Actionable feedback** in the pull request itself: a results comment, a pass/fail label and a pass/fail status check
- **Least-privilege CI**: the workflow requests only the permissions it needs, and the action uses plain `git diff` instead of third-party changed-file actions

## How it works

```mermaid
flowchart LR
    A[Pull request opened or updated] --> B[Find changed source files with git diff]
    B --> C{Supported files changed?}
    C -- No --> G[Report: nothing to check, pass]
    C -- Yes --> D[Run dependency scan and per-language checks]
    D --> E[Post results comment and apply label]
    E --> F{Issues found?}
    F -- Yes --> H[Fail the status check]
    F -- No --> I[Pass the status check]
```

Only the files changed in the pull request are analysed, so runs typically finish in around 10 to 15 seconds.

## Repository layout

```
.
├── .github/workflows/sanity-check.yml   # CI workflow that calls the action
└── samples/
    ├── bad/    # one deliberately flawed file per language
    └── good/   # one clean reference file per language
```

The `samples/` folder is excluded from routine runs (`ignore-patterns: 'samples/**'`) so that ordinary pull requests are not failed by the deliberate flaws. The samples are scanned only when they are copied into a pull request, as shown below.

## Sample coverage

| Language | Flawed sample demonstrates | Clean sample |
|---|---|---|
| JavaScript | `console.log`, `var`, loose equality, `eval()`, SQL built by string concatenation | `good.js` |
| Java | Wildcard import, `System.out.println` | `Good.java` |
| Rust | `unwrap()`, `println!` in library code | `good.rs` |
| Kotlin | Wildcard import, force unwrap (`!!`) | `Good.kt` |
| Swift | Force unwrap (`!`), force cast (`as!`) | `Good.swift` |
| Dart/Flutter | `print()` calls | `good.dart` |
| C/C++ | Unsafe `gets()` and `strcpy()` | `good.c` |

The samples intentionally contain no credentials, so secret scanners do not raise unrelated alerts.

## Verified results

| Scenario | Pull request | Outcome |
|---|---|---|
| Flawed Java file | [#88](https://github.com/Surabhis12/sanity-check-test/pull/88) | Failed. Three issues reported with file and line numbers, `sanity-check-failed` label applied |
| Flawed samples in all 7 languages | [#89](https://github.com/Surabhis12/sanity-check-test/pull/89) | Failed. `sanity-check-failed` label applied |
| Clean samples in all 7 languages | [#90](https://github.com/Surabhis12/sanity-check-test/pull/90) | Passed. `sanity-check-passed` label applied |

## Try it yourself

1. Create a branch and copy a flawed sample out of `samples/`:

   ```bash
   git checkout -b demo-flawed
   mkdir -p src
   cp samples/bad/Bad.java src/
   git add src
   git commit -m "Add flawed Java file"
   git push -u origin demo-flawed
   ```

2. Open a pull request. The **Sanity Check** workflow runs, the pull request gets a results comment and the `sanity-check-failed` label, and the status check fails.

3. Repeat with `samples/good/Good.java` to see the pass path.

The **Sanity Check** workflow can also be started manually from the **Actions** tab to scan the entire repository.

## Using the action in your own repository

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- uses: Surabhis12/sanity-check-action@v1.1.3
  with:
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

See the [action repository](https://github.com/Surabhis12/sanity-check-action) for all inputs and configuration options.

## Notes

- A failed check marks the pull request but does not block merging by default. To enforce it, require the **Sanity Check** status check in a branch protection rule.
- The checks are pattern-based, so occasional false positives and misses are expected. The action can be tuned with `ignore-patterns` or by disabling individual languages.

## Tech stack

GitHub Actions (composite action), Bash, `cppcheck`, `ktlint`, `actions/github-script`

## License

MIT. See [LICENSE](LICENSE).
