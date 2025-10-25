import { inject } from '@angular/core';
import { ActivatedRoute, ResolveFn, Router } from '@angular/router';
import { Service } from '../service/service';
import { Observable } from 'rxjs';

export const historyResolver: ResolveFn<Observable<Object> | boolean> = (route, state) => {
  const router = inject(Router);
  const service = inject(Service);
  const id = route.paramMap.get('id');
  if (!id) {
    router.navigate(['/']);
    return false;
  }
  return service.convert(id, '');
};
