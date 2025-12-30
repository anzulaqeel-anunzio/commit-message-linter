# Commit Message Linter

Ensure your project's commit history remains clean and standardized. This GitHub Action verifies that PR/Commit messages match a specified regex pattern, such as Conventional Commits.

## Features

-   **Regex Validation**: Enforce any commit style (e.g., `feat:`, `fix:`).
-   **Custom Error Messages**: Helpful feedback for contributors.
-   **Pull Request Support**: Checks all commits within a PR.

## Usage

Create a workflow file (e.g., `.github/workflows/commit-lint.yml`):

```yaml
name: Lint Commits
on: [pull_request]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          fetch-depth: 0 # Important to get commit history
      - name: Commit Message Linter
        uses: ./
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          pattern: '^(feat|fix|docs|style|refactor|perf|test|chore)(\(.+\))?: .+'
          failure_message: 'Commit message must follow Conventional Commits format (e.g., "feat: add new feature")'
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `token` | GITHUB_TOKEN | `${{ github.token }}` |
| `pattern` | Regex pattern to validate against | `^(feat|fix|docs|style|refactor|test|chore): .+` |
| `failure_message` | Message to display on failure | `Invalid commit message format.` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
