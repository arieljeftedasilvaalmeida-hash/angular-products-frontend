import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "../services/auth.service";

//interceptor angular
export const authInterceptor: HttpInterceptorFn = (req, next) => {

    //pega o service
    const authService = inject(AuthService);

    //pegar token
    const token = authService.obterToken();

    //se tiver token, adiciona no header
    if(token){
        const cloned = req.clone({
            setHeaders: { Authorization: `Bearer ${token}` }
        });

        return next(cloned);
    }

    return next(req); 
};
