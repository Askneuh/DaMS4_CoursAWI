import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, tap, throwError, finalize } from 'rxjs';


export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  
  
  return next(req).pipe(
    tap(() => console.log("All good")),
    catchError(err => {
      if (err.status == 401) {
        console.log("Authentication required")
      }
      else if (err.status == 500){
        console.error("Erreur Serveur")
      }
      return throwError(() => err)
    })
  );
};
