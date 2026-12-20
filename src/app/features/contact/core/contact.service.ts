import { Injectable, signal } from '@angular/core';

export interface ContactPayload {
  readonly name: string;
  readonly phone: string;
  readonly message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly _sent = signal(false);
  readonly sent = this._sent.asReadonly();

  submit(_payload: ContactPayload): void {
    // Заглушка отправки: реальной интеграции пока нет.
    this._sent.set(true);
  }

  reset(): void {
    this._sent.set(false);
  }
}
