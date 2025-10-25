import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  forwardRef,
  inject,
  input,
  output,
  Renderer2,
  signal,
  viewChild,
} from '@angular/core';
import { ControlValueAccessor, FormGroupDirective, NG_VALUE_ACCESSOR } from '@angular/forms';

export type SelectValueType = {
  sambole: string;
  value: string;
  label: string;
};

@Component({
  selector: 'app-select-field',
  imports: [CommonModule],
  templateUrl: './select-field.html',
  styleUrl: './select-field.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectField),
      multi: true,
    },
  ],
})
export class SelectField implements ControlValueAccessor {
  parentF = inject(FormGroupDirective);
  renderer = inject(Renderer2);

  optionList = viewChild<ElementRef>('optionList');
  selectDiv = viewChild<ElementRef>('selectDiv');

  valueList = input<SelectValueType[] | undefined>([]);
  formControlName = input.required<string>();

  change = output<SelectValueType>();

  selectedValue = signal<SelectValueType | null>(null);
  isOpended = signal<boolean>(false);

  onChange = (selectedValue: SelectValueType) => {};
  onTouched = () => {};

  writeValue(obj: SelectValueType): void {
    this.selectedValue.update(() => obj);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {}

  onSelect(selectedValue: SelectValueType) {
    this.selectedValue.update(() => selectedValue);
    this.onChange(selectedValue);
    this.onTouched();
    this.change.emit(selectedValue);
    this.isOpended.set(false);
  }

  openDropdown() {
    const rendererListen = this.renderer.listen('window', 'click', (e: Event) => {
      if (
        e.target !== this.optionList()?.nativeElement &&
        e.target !== this.selectDiv()?.nativeElement &&
        !this.selectDiv()?.nativeElement.contains(e.target)
      ) {
        this.isOpended.set(false);
        rendererListen();
      }
    });
    this.isOpended.set(true);
  }
}
