import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, catchError, tap, throwError } from 'rxjs';

@Injectable()
export class HttpCustomInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log('⏳ Enviando solicitud HTTP...');

    const modifiedReq = req.clone({
      setHeaders: { 'X-App-Name': 'UserHub' }
    });

    return next.handle(modifiedReq).pipe(
      tap(() => console.log('✅ Respuesta recibida')),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          console.error('❌ Error 404: Recurso no encontrado');
        } else if (error.status === 500) {
          console.error('💥 Error 500: Error interno del servidor');
        }
        return throwError(() => error);
      })
    );
  }
}

