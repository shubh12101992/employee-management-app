import { HttpInterceptorFn } from '@angular/common/http';

export const loggingInterceptor:HttpInterceptorFn = (req,next)=>{
     console.log('HTTP Request:', req.method, req.url);
     const cloneRequest = req.clone({
        setHeaders:{
             'X-App-Name': 'Employee Management App'
        }
     })

    return next(cloneRequest);
}