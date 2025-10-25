import { Routes } from '@angular/router';
import { Converter } from './feature/converter/converter';
import { History } from './feature/history/history';
import { historyResolver } from './shared/resolver/history-resolver';

export const routes: Routes = [
  { path: '', component: Converter },
  {
    path: ':id',
    component: History,
    resolve: {
      data: historyResolver,
    },
  },
];
