import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per render: a module-level QueryClient leaks cached data between prerendered pages.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // "/" at a domain root, "/spirit-of-jerusalem/" on GitHub Pages (set by BASE_PATH at build).
    basepath: import.meta.env.BASE_URL,
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
