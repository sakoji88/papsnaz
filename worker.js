import { handle } from "./src/api.js";
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return handle(request, env, url.pathname.slice(5));
    return env.ASSETS.fetch(request);
  }
};
