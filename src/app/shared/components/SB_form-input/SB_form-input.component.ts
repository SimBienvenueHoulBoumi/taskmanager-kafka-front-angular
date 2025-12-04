import { Component, Input, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

/**
 * Composant de champ de formulaire réutilisable avec validation.
 * Supporte tous les types d'input standards avec messages d'erreur intégrés.
 */
@Component({
  selector: 'SB-form-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './SB_form-input.component.html',
  styleUrls: ['./SB_form-input.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SB_FormInputComponent),
      multi: true
    }
  ]
})
export class SB_FormInputComponent implements ControlValueAccessor {
  /**
   * Label du champ.
   */
  @Input() label!: string;

  /**
   * Type d'input (text, email, password, number, etc.).
   */
  @Input() type: string = 'text';

  /**
   * FormControl associé (pour la validation).
   */
  @Input() formControl?: FormControl;

  /**
   * Placeholder du champ.
   */
  @Input() placeholder?: string;

  /**
   * Mode lecture seule.
   */
  @Input() readonly: boolean = false;

  /**
   * Message d'aide optionnel.
   */
  @Input() hint?: string;

  /**
   * Indicateur si le champ est requis.
   */
  @Input() required: boolean = false;

  /**
   * Valeur du champ.
   */
  public value: string = '';

  /**
   * Callbacks pour ControlValueAccessor.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  private onChange = (_value: string) => {};
  private onTouched = () => {};

  /**
   * Vérifie si le champ a une erreur.
   */
  hasError(): boolean {
    if (!this.formControl) return false;
    return this.formControl.invalid && (this.formControl.touched || this.formControl.dirty);
  }

  /**
   * Retourne le message d'erreur.
   */
  getErrorMessage(): string {
    if (!this.formControl || !this.hasError()) return '';

    if (this.formControl.hasError('required')) {
      return `${this.label} est requis`;
    }
    if (this.formControl.hasError('email')) {
      return 'Format d\'email invalide';
    }
    if (this.formControl.hasError('minlength')) {
      const minLength = this.formControl.errors?.['minlength']?.requiredLength;
      return `Minimum ${minLength} caractères requis`;
    }
    if (this.formControl.hasError('maxlength')) {
      const maxLength = this.formControl.errors?.['maxlength']?.requiredLength;
      return `Maximum ${maxLength} caractères`;
    }

    return 'Valeur invalide';
  }

  /**
   * Gère les changements de valeur.
   */
  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
  }

  /**
   * Gère le blur du champ.
   */
  onBlur(): void {
    this.onTouched();
  }

  // ControlValueAccessor implementation
  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.readonly = isDisabled;
  }
}

