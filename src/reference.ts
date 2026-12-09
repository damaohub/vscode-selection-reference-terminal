export function formatSelectionReference(
  filePath: string,
  startLine: number,
  endLine: number,
  endCharacter: number,
): string {
  const firstLine = startLine + 1
  const lastLine =
    endLine > startLine && endCharacter === 0 ? endLine : endLine + 1
  const lineRange = `L${firstLine}-L${lastLine}`

  return `@"${filePath} ${lineRange}"`
}
