import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isApi = req.url.startsWith('/api/')
  const token = localStorage.getItem('token')
  if (!isApi || !token) return next(req)
  const authReq = req.clone({ setHeaders: { Authorization:
  `Bearer ${token}` }})
  return next(authReq)
};
