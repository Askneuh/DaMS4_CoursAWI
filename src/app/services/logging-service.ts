import { Injectable, signal, WritableSignal } from '@angular/core';
import { LogEntry } from '../interface/log-entry';
@Injectable({
  providedIn: 'root'
})
export class LoggingService {
  log1: LogEntry = {
    id:1,
    ts: new Date(),
    message: 'deded',
    scope: 'fed'
  }
  private readonly _entries: WritableSignal<LogEntry[]> = signal<LogEntry[]>([this.log1]);
  readonly entries = this._entries.asReadonly();
  log(message: string, scope?: string) {
    
    const _id = this._entries().length + 1
    const log: LogEntry = {
      id: _id,
      ts: new Date(),
      message: message,
      scope: scope
    };
    this._entries().push(log);
  }

  clear() {
    this._entries.set([])
  }
}
