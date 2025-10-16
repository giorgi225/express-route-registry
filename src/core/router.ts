import { RequestHandler, Router } from "express";
import { ApiRouter } from '../types/route.types';

interface RouteRegistryOptions {
    version?: string;
    middleware?: RequestHandler[];
    logging?: boolean;
}

export class RouteRegistry {
    private router: Router;
    private basePath: string;
    private baseMiddleware: RequestHandler[];
    private registeredRoutes: string[] = [];
    private logging: boolean;


    constructor({ version, middleware, logging }: RouteRegistryOptions) {
        this.router = Router();
        this.basePath = version ? `/${version.replace(/^\/+/, "")}` : "";
        this.baseMiddleware = middleware || [];
        this.logging = logging ?? false;
    }

    public registerGroup({ basePath: groupPath = "", middleware: groupMiddleware = [], routes }: ApiRouter.RouteGroup) {
        this._registerRoutes(routes, groupPath, groupMiddleware);
    }

    public getRouter(): Router {
        return this.router;
    }

    public logRegisteredRoutes() {
        if (!this.logging) return;
        console.log("\n🛠️ Registered Routes:");
        this.registeredRoutes.forEach(r => console.log("  • " + r));
        console.log("");
    }

    // -------------------------
    // PRIVATE
    // -------------------------
    private _registerRoutes(routes: ApiRouter.RouteTree, parentPath: string, parentMiddleware: RequestHandler[]) {
        for (const key in routes) {
            const segment = routes[key];
            if (!segment) continue;

            if (this.isRoute(segment)) {
                const { method, path, middleware, handler } = segment;
                const fullPath = this.generateFullPath(parentPath, path);
                const middlewares = [...this.baseMiddleware, ...parentMiddleware, ...middleware];

                this.router[method](fullPath, ...middlewares, handler);

                if (this.logging) {
                    this.registeredRoutes.push(`${method.toUpperCase().padEnd(6)} ${fullPath}`);
                }

            } else {
                this._registerRoutes(segment as ApiRouter.RouteTree, parentPath, parentMiddleware);
            }
        }
    }

    private generateFullPath(groupPath: string, routePath: string) {
        const normalizedGroup = groupPath.startsWith("/") || groupPath === "" ? groupPath : `/${groupPath}`;
        const normalizedRoute = routePath.startsWith("/") ? routePath : `/${routePath}`;
        return `${this.basePath}${normalizedGroup}${normalizedRoute}`;
    }

    private isRoute(segment: ApiRouter.Route | ApiRouter.RouteTree): segment is ApiRouter.Route {
        if (!segment) return false;
        return (
            "method" in segment &&
            "path" in segment &&
            "middleware" in segment &&
            "handler" in segment
        );
    }
}