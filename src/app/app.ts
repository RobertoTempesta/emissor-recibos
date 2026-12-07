import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { amountInWords } from './amount-in-words';

const real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const dateInputFormat = new Intl.DateTimeFormat('sv-SE');

function parseCents(value: string): number | null {
  const text = value.trim().replace(/^R\$\s*/, '');
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(text)) return null;

  const [integer, fraction = ''] = text.replace(/\./g, '').split(',');
  const cents = Number(integer) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(cents) && cents > 0 && cents <= 999_999_999_999
    ? cents
    : null;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly builder = inject(FormBuilder).nonNullable;

  protected readonly form = this.builder.group({
    amount: ['', (control: AbstractControl<string>) => parseCents(control.value) === null ? { amount: true } : null],
    payer: ['', [Validators.required, Validators.pattern(/\S/)]],
    recipient: ['', [Validators.required, Validators.pattern(/\S/)]],
    reference: ['', [Validators.required, Validators.pattern(/\S/)]],
    date: [dateInputFormat.format(new Date()), Validators.required],
    place: [''],
    notes: [''],
  });

  protected get formattedAmount(): string {
    const cents = parseCents(this.form.controls.amount.value);
    return cents === null ? '' : real.format(cents / 100);
  }

  protected get writtenAmount(): string {
    const cents = parseCents(this.form.controls.amount.value);
    return cents === null ? '' : amountInWords(cents);
  }

  protected get formattedDate(): string {
    return this.form.controls.date.value.split('-').reverse().join('/');
  }

  protected printReceipt(): void {
    this.form.markAllAsTouched();
    if (this.form.valid) window.print();
  }

  protected newReceipt(): void {
    this.form.reset({ date: dateInputFormat.format(new Date()) });
  }
}
