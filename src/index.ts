import express from "express";
import { RouteRegistry } from "./core/router";
import { authRouteGroup } from "./router/auth/routes";

const app = express();

// Initialize versioned route registries
const routerV1 = new RouteRegistry({ version: "v1", logging: true });
const routerV2 = new RouteRegistry({ version: "v2", logging: true });

// Register route groups
routerV1.registerGroup(authRouteGroup);
routerV2.registerGroup(authRouteGroup);

// Mount routers under /api
app.use("/api", routerV1.getRouter());
app.use("/api", routerV2.getRouter());

// Log all registered routes
routerV1.logRegisteredRoutes();
routerV2.logRegisteredRoutes();

// Start the server
app.listen(8000, () => console.log("Server running at http://localhost:8000"));