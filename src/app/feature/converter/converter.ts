import { Component, DestroyRef, inject, signal } from '@angular/core';
import { provideIcons, NgIcon } from '@ng-icons/core';
import { matCurrencyExchange, matRefresh } from '@ng-icons/material-icons/baseline';
import { matChangeCircleOutline } from '@ng-icons/material-icons/outline';
import { SelectField, SelectValueType } from '../../shared/select-field/select-field';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Service } from '../../shared/service/service';
import { map, tap } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-converter',
  imports: [NgIcon, SelectField, ReactiveFormsModule, RouterLink],
  providers: [provideIcons({ matCurrencyExchange, matChangeCircleOutline, matRefresh })],
  templateUrl: './converter.html',
})
export class Converter {
  _fb = inject(FormBuilder);
  _service = inject(Service);
  _df = inject(DestroyRef);

  form = this._fb.group({
    mainCurrancy: [{ value: '', label: '', sambole: '' }],
    mainValue: [1],
    subCurrancy: [{ value: '', label: '', sambole: '' }],
    subValue: [1],
  });

  currencyList = toSignal<SelectValueType[]>(
    this._service.getAllCurrency().pipe(
      map((x: any) =>
        x?.map((c: SelectValueType) => ({
          ...c,
          label: `<span>${c.value}</span> <span>${c.label}</span> `,
        }))
      ),
      tap((x: SelectValueType[]) => {
        this.form.get('mainCurrancy')?.patchValue(x.find((c) => c.value === 'USD')!);
        this.form.get('subCurrancy')?.patchValue(x.find((c) => c.value === 'EUR')!);
        this.convert();
      })
    )
  );

  convert() {
    if (this.form.value.mainCurrancy?.value && this.form.value.subCurrancy?.value) {
      this._service
        .convert(this.form.value.mainCurrancy.value, this.form.value.subCurrancy.value)
        .pipe(takeUntilDestroyed(this._df))
        .subscribe((res: any) => {
          this.form
            .get('subValue')
            ?.patchValue(+res.data[this.form.value.subCurrancy!.value]!.toFixed(2));
        });
    }
  }

  swap() {
    const mainCurrancy = this.form.value.mainCurrancy;
    this.form.get('mainCurrancy')?.patchValue(this.form.value.subCurrancy!);
    this.form.get('subCurrancy')?.patchValue(mainCurrancy!);
    this.convert();
  }
}
