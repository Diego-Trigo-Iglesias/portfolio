import { toBrowserPath } from "../utils/paths";

/** Works with app routes; useRouteObserver picks up every history change. */
export const useRouter = () => ({
  push: (route: string) => window.history.pushState(null, "", toBrowserPath(route)),
  replace: (route: string) => window.history.replaceState(null, "", toBrowserPath(route)),
  back: () => window.history.back(),
});
