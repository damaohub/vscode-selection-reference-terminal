import * as vscode from 'vscode'
import { formatSelectionReference } from './reference'

const commandId = 'selectionReferenceTerminal.sendToTerminal'

export function activate(context: vscode.ExtensionContext): void {
  const command = vscode.commands.registerCommand(commandId, sendSelectionReference)
  context.subscriptions.push(command)
}

export function deactivate(): void {}

function sendSelectionReference(): void {
  const editor = vscode.window.activeTextEditor
  if (!editor) {
    void vscode.window.showInformationMessage('请先打开代码文件并选中代码。')
    return
  }

  if (editor.selection.isEmpty) {
    void vscode.window.showInformationMessage('请先选中要引用的代码片段。')
    return
  }

  if (!['file', 'vscode-remote'].includes(editor.document.uri.scheme)) {
    void vscode.window.showErrorMessage('当前文件无法转换为终端可访问的文件路径。')
    return
  }

  const filePath = vscode.workspace.asRelativePath(editor.document.uri, false)
  if (/[\r\n]/.test(filePath)) {
    void vscode.window.showErrorMessage('文件路径包含换行符，无法安全发送引用。')
    return
  }

  const terminal = vscode.window.activeTerminal
  if (!terminal) {
    void vscode.window.showInformationMessage(
      '请先打开并激活运行 CLI 的 VS Code 集成终端。',
    )
    return
  }

  const { start, end } = editor.selection
  const reference = formatSelectionReference(
    filePath,
    start.line,
    end.line,
    end.character,
  )

  try {
    terminal.show()
    terminal.sendText(reference, false)
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    void vscode.window.showErrorMessage(`发送位置引用失败：${message}`)
  }
}
