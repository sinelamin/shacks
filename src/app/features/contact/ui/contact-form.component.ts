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
import { ContactService } from '../core/contact.service';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contact = inject(ContactService);

  readonly sent = this.contact.sent;
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: [
      '',
      [Validators.required, Validators.pattern(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/)],
    ],
    message: [''],
  });

  get nameInvalid(): boolean {
    const c = this.form.controls.name;
    return c.invalid && (c.touched || this.submitted());
  }

  get phoneInvalid(): boolean {
    const c = this.form.controls.phone;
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
    const digits = input.value.replace(/\D/g, '');
    const formatted = this.formatPhone(digits);
    input.value = formatted;
    this.form.controls.phone.setValue(formatted);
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
