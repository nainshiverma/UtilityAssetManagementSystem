import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem('token');

  if (token) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`

      }
    });

    console.log("Interceptor running");
    console.log(localStorage.getItem('token'));

    return next(clonedReq);
  }

  return next(req);
};
