import { NextFunction, Request, Response } from "express";
import { ApiRouter } from "../../types/route.types";

// Middleware that runs for every route in authRouteGroup
const groupMiddleware = (req: Request, res: Response, next: NextFunction) => {
    console.log(`[AuthRouteGroup Middleware] ${req.method} ${req.originalUrl}`);
    next();
}

// Auth route group definition
export const authRouteGroup: ApiRouter.RouteGroup = {
    basePath: "/auth",
    middleware: [groupMiddleware],
    routes: {
        login: {
            method: "post",
            path: "/login",
            middleware: [],
            handler: (req: Request, res: Response) => {
                console.log(`[Handler] POST /auth/login called`);
                res.send("Login");
            }
        },
        register: {
            method: "post",
            path: "/register",
            middleware: [],
            handler: (req: Request, res: Response) => {
                console.log(`[Handler] POST /auth/register called`);
                res.send("Register");
            }
        },
        email: {
            verify: {
                method: "post",
                path: "/verify/email",
                middleware: [],
                handler: (req: Request, res: Response) => {
                    console.log(`[Handler] POST /auth/verify/email called`);
                    res.send("Verify Email Code");
                }
            },
            send: {
                method: "post",
                path: "/send/email",
                middleware: [],
                handler: (req: Request, res: Response) => {
                    console.log(`[Handler] POST /auth/send/email called`);
                    res.send("Send Email Code");
                }
            },
        },
    }
}