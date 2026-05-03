import * as vscode from 'vscode';
import { execSync } from 'child_process';

export function activate(context: vscode.ExtensionContext) {
    const commands = [
        vscode.commands.registerCommand('aurekai.doctorDeep', () => {
            runAkai(['akai', 'doctor', '--deep', '--json']);
        }),
        vscode.commands.registerCommand('aurekai.manifestVerify', () => {
            runAkai(['akai', 'verify', '--manifest', 'artifact.json', '--json']);
        }),
        vscode.commands.registerCommand('aurekai.releaseGate', () => {
            runAkai(['akai', 'release', 'gate', '--version', '0.8.0-alpha.4', '--json']);
        }),
    ];
    commands.forEach(c => context.subscriptions.push(c));
}

function runAkai(args: string[]) {
    const terminal = vscode.window.createTerminal('Aurekai');
    terminal.sendText(args.join(' '));
    terminal.show();
}

export function deactivate() {}
