# AGENTS.md

## Cursor Cloud specific instructions

### Current repository state

As of this writing, this repository is an **empty starter / stub**. The only
tracked file (besides this one) is `README.md`, which contains just the title
`# Ai`. There is currently:

- No application or library source code
- No dependency manifest (`package.json`, `requirements.txt`, `pyproject.toml`,
  `go.mod`, `Cargo.toml`, etc.)
- No services, database, Docker, or devcontainer configuration
- No tests, linting, or build configuration

Because there is no project to build, there is **nothing to install, lint,
test, build, or run** yet. The environment update script is intentionally a
no-op until a dependency manifest is added.

### Available toolchain (pre-installed on the VM)

The Cloud VM already has these runtimes/package managers available, so once code
is added you can likely use them without extra system setup:

| Tool   | Version (verified) |
| ------ | ------------------ |
| Node   | v22.14.0           |
| npm    | 10.9.7             |
| pnpm   | 10.33.3            |
| Python | 3.12.3             |
| pip    | 24.0               |
| Go     | 1.22.2             |
| Rust   | 1.83.0             |
| Java   | OpenJDK 21         |
| git    | 2.43.0             |

### When real code is added

Once an application and a dependency manifest land in this repo, update the
Cloud Agent environment update script (via the environment setup flow) to install
those dependencies (e.g. `npm install` / `pnpm install` / `pip install -r
requirements.txt` / `uv sync`), and replace the notes above with the actual
service descriptions plus the standard lint/test/build/run commands.
