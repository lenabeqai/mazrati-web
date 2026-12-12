import { inject } from "@angular/core";
import { catchError, throwError } from "rxjs";
import { AuthService } from "../auth/auth.service";
import { Router } from "@angular/router";
import { ToastService } from "../services/toast.service";
import { HttpInterceptorFn } from "@angular/common/http";

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastr = inject(ToastService);
  const router = inject(Router);
  const auth = inject(AuthService);

  return next(req).pipe(
    catchError((error) => {
      if (error.status === 401 && auth.isLoggedIn()) {
        toastr.error('Session expired. Please login again.');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
