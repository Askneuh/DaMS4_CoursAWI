import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError, tap, finalize } from 'rxjs';


export const loggingInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
    const t0 = Date.now()
    return next(req).pipe(
        tap(() => console.log('HTTP OK:', req.method, req.url)),
        catchError(err => {
            console.error('HTTP ERR:', req.method, req.url, err.status)
            return throwError(() => err)
        }),
        finalize(() => console.log('HTTP', req.method, req.url, 'durée=', Date.now() - t0, 'ms'))
) 
};
