# Selection Reference to Terminal

A user-installed VS Code extension that sends the active editor selection's
workspace-relative file path and line range to the active VS Code integrated
terminal. It sends only a reference, not the selected source code.

For example, selecting lines in a file inserts a reference like:

```text
@"src/pages/example.md L12-L28"
```

## Install and use

Install **Selection Reference to Terminal** from the VS Code Extensions view,
or run:

```sh
code --install-extension damaohub.selection-reference-terminal
```

In any VS Code workspace, activate the integrated terminal running your CLI.
Select code and right-click **Send Selection Location to Terminal** (or run it
from the Command Palette).

The extension inserts a reference such as `@"src/file.ts L12-L28"` into the
active terminal without pressing Enter. It does not show a terminal picker or a
confirmation dialog. VS Code cannot determine whether the active terminal is
currently waiting for Agent input.

## Development

- Run `npm install` to install development dependencies.
- Run `npm run package` to create a `.vsix` package for local testing.
- `npm test` compiles the extension and runs focused reference-format tests.
- `npm run check` type-checks without emitting files.
- Press `F5` when this directory is open in VS Code to launch an Extension
  Development Host instead of installing the VSIX.

## License

MIT
