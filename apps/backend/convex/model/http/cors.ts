import { HTTP_ROUTES } from "../../constants/http";

type CorsHeadersOptions = {
    contentType?: string;
    cacheControl?: string;
    allowedMethods: string;
    extraHeaders?: Record<string, string>;
};

const CHROME_ORIGIN = /^chrome-extension:\/\/[a-p]{32}$/;
const FIREFOX_ORIGIN = /^moz-extension:\/\/[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;

function isConfiguredOrigin(origin: string, configured: string | undefined): boolean {
    if (!configured) return false;
    return configured.split(",").some((entry) => entry.trim().replace(/\/+$/, "") === origin);
}

function getAllowedCorsOrigin(request: Request): string | null {
    const origin = request.headers.get("origin");
    if (!origin) return null;

    if (origin.startsWith("https://") || origin.startsWith("http://")) {
        return isConfiguredOrigin(origin, process.env.CLIENT_ORIGIN) ? origin : null;
    }

    const { pathname } = new URL(request.url);
    if (
        pathname !== HTTP_ROUTES.SAPOPINGUINO_TRANSLATE &&
        pathname !== HTTP_ROUTES.SAPOPINGUINO_RESPELL
    ) {
        return null;
    }

    // Firefox assigns a UUID per installation. User access is verified by authenticatedHttpAction.
    if (FIREFOX_ORIGIN.test(origin)) return origin;
    if (CHROME_ORIGIN.test(origin) && isConfiguredOrigin(origin, process.env.SAPO_EXTENSION_ORIGINS)) {
        return origin;
    }
    return null;
}

export function isAllowedCorsRequest(request: Request): boolean {
    return !request.headers.has("origin") || getAllowedCorsOrigin(request) !== null;
}

export function buildCorsResponseHeaders(
    request: Request,
    options: CorsHeadersOptions
): Headers {
    const headers = new Headers({
        ...(options.contentType ? { "Content-Type": options.contentType } : {}),
        ...(options.cacheControl ? { "Cache-Control": options.cacheControl } : {}),
        "Access-Control-Allow-Methods": options.allowedMethods,
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        Vary: "Origin",
        ...(options.extraHeaders ?? {}),
    });

    const allowedOrigin = getAllowedCorsOrigin(request);
    if (allowedOrigin) {
        headers.set("Access-Control-Allow-Origin", allowedOrigin);
    }

    return headers;
}
