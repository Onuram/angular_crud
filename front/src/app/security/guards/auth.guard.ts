import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PageService } from '../../services/page.service';

export const logged: CanActivateFn = () => {
  const page = inject(PageService);
  const router = inject(Router);
  return page.user() ? true : router.createUrlTree(['']);
};

export const unlogged: CanActivateFn = () => {
  const page = inject(PageService);
  const router = inject(Router);
  return page.user() ? router.createUrlTree(['/home']) : true;
};