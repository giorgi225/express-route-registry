import { RequestHandler } from "express";

export namespace ApiRouter {
    export type HTTPMethod = "get" | "post" | "put" | "delete" | "patch";

    export type Route = {
        method: HTTPMethod;
        path: string;
        middleware: RequestHandler[];
        handler: RequestHandler;
    }

    export interface RouteTree {
        [key: string]: RouteTree | Route;
    }

    export interface RouteGroup {
        basePath?: string;
        middleware: RequestHandler[];
        routes: RouteTree;
    }
}