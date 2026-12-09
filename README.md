# Selection Reference to Terminal

A user-installed VS Code extension that sends the active editor selection's
workspace-relative file path and line range to the active VS Code integrated
terminal. It sends only a reference, not the selected source code.

For example, selecting lines in a file inserts a reference like:

```text
@"src/pages/example.md L12-L28"
```

## Use

1. Run `npm install`.
2. Run `npm run package` to create `selection-reference-terminal-0.1.2.vsix`.
3. Install it into your VS Code user profile:

   ```sh
   code --install-extension selection-reference-terminal-0.1.2.vsix
   ```

4. In any VS Code workspace, activate the integrated terminal running your CLI.
5. Select code and right-click **Send Selection Location to Terminal** (or run
   it from the Command Palette).

The extension inserts a reference such as `@"src/file.ts L12-L28"` into the
active terminal without pressing Enter. It does not show a terminal picker or a
confirmation dialog. VS Code cannot determine whether the active terminal is
currently waiting for Agent input.

## Development

- `npm test` compiles the extension and runs focused reference-format tests.
- `npm run check` type-checks without emitting files.
- Press `F5` when this directory is open in VS Code to launch an Extension
  Development Host instead of installing the VSIX.

## License

MIT
