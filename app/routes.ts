import { layout ,route,type RouteConfig, index } from "@react-router/dev/routes";




export default [
 layout("./pages/layout/index.tsx", [
    index("./pages/home/index.tsx"),          // renders at "/"
    route("/create", "./pages/createcv/index.tsx"), // renders at "/contact"
    route("/templates", "./pages/templates/index.tsx"),
    route("/faq","./pages/faq/index.tsx"),
    route("/feedback","./pages/feedback/index.tsx"),
    route("/contact","./pages/contact/index.tsx"),
    route("/entry","./pages/entry/index.tsx"),
    route(
    "/.well-known/appspecific/com.chrome.devtools.json",
    "./pages/debug-null.tsx",
    ),
  ]),

] satisfies RouteConfig;
 
/*
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("./pages/home/index.tsx"),
  route("/create", "./pages/createcv/index.tsx"),
] satisfies RouteConfig;
 */