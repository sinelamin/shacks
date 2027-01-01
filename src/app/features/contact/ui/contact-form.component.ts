import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ContactService } from '../core/contact.service';
import { FOOTER_PRIVACY_HREF } from '../../footer/data/footer';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contact = inject(ContactService);

  readonly sent = this.contact.sent;
  readonly submitted = signal(false);
  readonly privacyHref = FOOTER_PRIVACY_HREF;

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/)],
    ],
    message: [''],
    consent: [false, [Validators.requiredTrue]],
  });

  get nameInvalid(): boolean {
    const c = this.form.controls.name;
    return c.invalid && (c.touched || this.submitted());
  }

  get phoneInvalid(): boolean {
    const c = this.form.controls.phone;
    return c.invalid && (c.touched || this.submitted());
  }

  get consentInvalid(): boolean {
    const c = this.form.controls.consent;
    return c.invalid && (c.touched || this.submitted());
  }

  onNameInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/[^А-Яа-яЁё\s-]/g, '');
    if (cleaned !== input.value) {
      input.value = cleaned;
      this.form.controls.name.setValue(cleaned);
    }
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    const caret = input.selectionStart ?? value.length;

    const digits = value.replace(/\D/g, '');
    const formatted = this.formatPhone(digits);
    const caretDigitCount = this.getCaretDigitCount(value, caret);

    input.value = formatted;
    this.form.controls.phone.setValue(formatted);
    this.setPhoneCaret(input, formatted, caretDigitCount);
  }

  private getCaretDigitCount(value: string, caret: number): number {
    const digits = value.replace(/\D/g, '');
    const digitsBeforeCaret = value.slice(0, caret).replace(/\D/g, '').length;

    // Если код страны ещё не входит в текущее значение (например, ввод
    // первого символа после очистки поля), маска допишет ведущую «7».
    // Она не должна сдвигать курсор — добавляем её к счётчику.
    const hasCountryCode = digits.startsWith('7') || digits.startsWith('8');
    return hasCountryCode ? digitsBeforeCaret : digitsBeforeCaret + 1;
  }

  onPhoneKeydown(event: KeyboardEvent): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    const caret = input.selectionStart ?? value.length;
    const selectionEnd = input.selectionEnd ?? caret;

    // При выделении текста удаление обрабатывает браузер,
    // а маска применится в onPhoneInput.
    if (caret !== selectionEnd) {
      return;
    }

    if (event.key === 'Backspace') {
      const prevChar = value[caret - 1];
      if (prevChar !== undefined && !/\d/.test(prevChar)) {
        event.preventDefault();
        const digitPos = this.findDigitBackward(value, caret - 1);
        if (digitPos >= 0) {
          this.deletePhoneDigit(input, digitPos);
        }
      }
    } else if (event.key === 'Delete') {
      const nextChar = value[caret];
      if (nextChar !== undefined && !/\d/.test(nextChar)) {
        event.preventDefault();
        const digitPos = this.findDigitForward(value, caret);
        if (digitPos >= 0) {
          this.deletePhoneDigit(input, digitPos);
        }
      }
    }
  }

  private findDigitBackward(value: string, from: number): number {
    for (let i = from; i >= 0; i--) {
      if (/\d/.test(value[i])) {
        return i;
      }
    }
    return -1;
  }

  private findDigitForward(value: string, from: number): number {
    for (let i = from; i < value.length; i++) {
      if (/\d/.test(value[i])) {
        return i;
      }
    }
    return -1;
  }

  private deletePhoneDigit(input: HTMLInputElement, digitPos: number): void {
    const value = input.value;
    const newValue = value.slice(0, digitPos) + value.slice(digitPos + 1);
    const digits = newValue.replace(/\D/g, '');
    const formatted = this.formatPhone(digits);
    const digitsBeforeCaret = value.slice(0, digitPos).replace(/\D/g, '').length;

    input.value = formatted;
    this.form.controls.phone.setValue(formatted);
    this.setPhoneCaret(input, formatted, digitsBeforeCaret);
  }

  private setPhoneCaret(
    input: HTMLInputElement,
    value: string,
    digitsBeforeCaret: number,
  ): void {
    let pos = 0;
    let seen = 0;
    while (pos < value.length && seen < digitsBeforeCaret) {
      if (/\d/.test(value[pos])) {
        seen++;
      }
      pos++;
    }
    input.setSelectionRange(pos, pos);
  }

  private formatPhone(digits: string): string {
    if (digits.length === 0) {
      return '';
    }

    let d = digits;
    if (d.startsWith('8')) {
      d = '7' + d.slice(1);
    }
    if (!d.startsWith('7')) {
      d = '7' + d;
    }
    d = d.slice(0, 11);

    const rest = d.slice(1);
    let out = '+7';
    if (rest.length > 0) {
      out += ' (' + rest.slice(0, 3);
    }
    if (rest.length >= 3) {
      out += ')';
    }
    if (rest.length > 3) {
      out += ' ' + rest.slice(3, 6);
    }
    if (rest.length > 6) {
      out += '-' + rest.slice(6, 8);
    }
    if (rest.length > 8) {
      out += '-' + rest.slice(8, 10);
    }
    return out;
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.contact.submit(this.form.getRawValue());
  }
}
