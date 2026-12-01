import { handle } from "../../src/api.js";
export const onRequest = ({ request, env, params }) => handle(request, env, (params.route || []).join("/"));
