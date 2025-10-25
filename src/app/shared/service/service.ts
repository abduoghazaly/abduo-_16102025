import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { SelectValueType } from '../select-field/select-field';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Service {
  http = inject(HttpClient);

  private readonly apiKey = <PUT YOU APIKEY HERE>;

  getAllCurrency() {
    return this.http
      .get<SelectValueType[]>(`https://api.freecurrencyapi.com/v1/currencies?apikey=${this.apiKey}`)
      .pipe(
        map((x: any) => {
          const c: SelectValueType[] = Object.keys(x.data).map((v: string) => ({
            sambole: x?.data[v]?.symbol,
            value: x?.data[v]?.code,
            label: x?.data[v]?.name,
          }));
          return c;
        })
      );
  }

  convert(base: string, sub: string) {
    return this.http.get(
      `https://api.freecurrencyapi.com/v1/latest?apikey=${this.apiKey}&currencies=${sub}&base_currency=${base}`
    );
  }
}
