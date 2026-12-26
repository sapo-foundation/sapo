import { afterEach, beforeEach, describe, expect, it } from "@jest/globals";
import { HTTP_ROUTES, POST_OPTIONS_METHODS } from "../constants/http";
import { buildCorsResponseHeaders, isAllowedCorsRequest } from "../model/http/cors";
import { handleCorsOptionsRequest } from "../model/http/responses";
import { readBoundedJsonRequestBody, readBoundedRequestText } from "../model/http/requestBody";
import {
    formatErrorMessage,
    isRecord,
    parseString,
    parseTimestampMs,
    timingSafeEqual,
} from "../model/valueParsing";

describe("valueParsing", () => {
    it("rejects arrays in isRecord", () => {
        expect(isRecord({})).toBe(true);
        expect(isRecord({ a: 1 })).toBe(true);
        expect(isRecord([])).toBe(false);
        expect(isRecord(null)).toBe(false);
        expect(isRecord("str")).toBe(false);
    });

    it("parses strings and timestamps safely", () => {
        expect(parseString("  hello  ")).toBe("hello");
        expect(parseString("   ")).toBeNull();
        expect(parseTimestampMs(1700000000000)).toBe(1700000000000);
        expect(parseTimestampMs(-1)).toBeNull();
        expect(parseTimestampMs("2026-06-01T00:00:00Z")).toBe(Date.parse("2026-06-01T00:00:00Z"));
    });

    it("compares strings in constant time", () => {
        expect(timingSafeEqual("secret-123", "secret-123")).toBe(true);
        expect(timingSafeEqual("secret-123", "secret-124")).toBe(false);
        expect(timingSafeEqual("short", "much-longer")).toBe(false);
    });

    it("formats errors cleanly", () => {
        expect(formatErrorMessage(new Error("  boom  "))).toBe("boom");
        expect(formatErrorMessage("string failure")).toBe("string failure");
        expect(formatErrorMessage(null)).toBe("Unknown error");
    });
});

describe("http/cors", () => {
    const originalClientOrigin = process.env.CLIENT_ORIGIN;
    const originalExtOrigins = process.env.SAPO_EXTENSION_ORIGINS;
    const chromeOrigin = "chrome-extension://aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
    const firefoxOrigin = "moz-extension://12345678-1234-4321-aaaa-123456789abc";

    beforeEach(() => {
        delete process.env.CLIENT_ORIGIN;
        delete process.env.SAPO_EXTENSION_ORIGINS;
    });

    afterEach(() => {
        if (originalClientOrigin === undefined) {
            delete process.env.CLIENT_ORIGIN;
        } else {
            process.env.CLIENT_ORIGIN = originalClientOrigin;
        }
        if (originalExtOrigins === undefined) {
            delete process.env.SAPO_EXTENSION_ORIGINS;
        } else {
            process.env.SAPO_EXTENSION_ORIGINS = originalExtOrigins;
        }
    });

    it("fails closed when CLIENT_ORIGIN is unset and normalizes trailing slashes", () => {
        const req = new Request(`https://app.convex.site${HTTP_ROUTES.SAPOPINGUINO_TRANSLATE}`, {
            headers: { Origin: "https://sapo.surf" },
        });
        expect(isAllowedCorsRequest(req)).toBe(false);

        process.env.CLIENT_ORIGIN = "https://sapo.surf/, https://www.sapo.surf/";
        expect(isAllowedCorsRequest(req)).toBe(true);
        const headers = responseHeaders(req);
        expect(headers.get("Access-Control-Allow-Origin")).toBe("https://sapo.surf");
    });

    function request(origin: string, path: string, method = "POST") {
        return new Request(`https://app.convex.site${path}`, { method, headers: { Origin: origin } });
    }

    function responseHeaders(req: Request) {
        return buildCorsResponseHeaders(req, { allowedMethods: POST_OPTIONS_METHODS });
    }

    function preflight(origin: string, path: string) {
        return handleCorsOptionsRequest(request(origin, path, "OPTIONS"), responseHeaders);
    }

    const aiRoutes = [HTTP_ROUTES.SAPOPINGUINO_TRANSLATE, HTTP_ROUTES.SAPOPINGUINO_RESPELL];

    it.each([firefoxOrigin, "moz-extension://aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee"])(
        "accepts %s without registration and echoes only that origin",
        (origin) => {
            for (const path of aiRoutes) {
                expect(isAllowedCorsRequest(request(origin, path))).toBe(true);
                const response = preflight(origin, path);
                expect(response.status).toBe(204);
                expect(response.headers.get("Access-Control-Allow-Origin")).toBe(origin);
                expect(response.headers.get("Vary")).toBe("Origin");
                expect(response.headers.has("Access-Control-Allow-Credentials")).toBe(false);
            }
            process.env.SAPO_EXTENSION_ORIGINS = chromeOrigin;
            for (const path of aiRoutes) {
                const headers = responseHeaders(request(origin, path));
                expect(headers.get("Access-Control-Allow-Origin")).toBe(origin);
            }
        }
    );

    it.each(aiRoutes)("requires an exact Chrome ID on %s", (path) => {
        const req = request(chromeOrigin, path);
        process.env.CLIENT_ORIGIN = chromeOrigin;
        expect(isAllowedCorsRequest(req)).toBe(false);
        process.env.SAPO_EXTENSION_ORIGINS = "chrome-extension://bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";
        expect(isAllowedCorsRequest(req)).toBe(false);
        process.env.SAPO_EXTENSION_ORIGINS += `, ${chromeOrigin}/`;
        expect(isAllowedCorsRequest(req)).toBe(true);
        expect(preflight(chromeOrigin, path).headers.get("Access-Control-Allow-Origin")).toBe(chromeOrigin);
    });

    it("keeps website access to subscription reconciliation separate from extension permissions", () => {
        const path = HTTP_ROUTES.SUBSCRIPTION_RECONCILIATION;
        process.env.CLIENT_ORIGIN = "http://127.0.0.1:3000, https://sapo.surf";
        expect(isAllowedCorsRequest(request("http://127.0.0.1:3000", path))).toBe(true);
        expect(preflight("https://sapo.surf", path).status).toBe(204);
        expect(preflight("https://sapo.surf.example.invalid", path).status).toBe(403);
    });

    it.each([chromeOrigin, firefoxOrigin])("keeps %s off other routes even if misconfigured", (origin) => {
        process.env.CLIENT_ORIGIN = origin;
        process.env.SAPO_EXTENSION_ORIGINS = origin;
        for (const path of [HTTP_ROUTES.SUBSCRIPTION_RECONCILIATION, "/sapopinguino-translate/extra"]) {
            expect(isAllowedCorsRequest(request(origin, path))).toBe(false);
            expect(preflight(origin, path).status).toBe(403);
        }
    });

    it.each([
        "",
        "null",
        "https://example.invalid",
        "chrome-extension://invalid",
        "moz-extension://selection@sapo.surf",
        "moz-extension://*",
        "moz-extension://12345678-1234-4321-aaaa-123456789abg",
        `${firefoxOrigin}/`,
        `${firefoxOrigin}/page`,
        `${firefoxOrigin}.example.invalid`,
        `${firefoxOrigin}:443`,
        `${firefoxOrigin}, https://example.invalid`,
    ])("rejects invalid or untrusted origin %s", (origin) => {
        process.env.SAPO_EXTENSION_ORIGINS = origin;
        for (const path of aiRoutes) {
            expect(isAllowedCorsRequest(request(origin, path))).toBe(false);
            const response = preflight(origin, path);
            expect(response.status).toBe(403);
            expect(response.headers.has("Access-Control-Allow-Origin")).toBe(false);
        }
    });

    it("preserves requests without an Origin header", () => {
        const req = new Request(`https://app.convex.site${HTTP_ROUTES.SAPOPINGUINO_TRANSLATE}`);
        expect(isAllowedCorsRequest(req)).toBe(true);
        expect(responseHeaders(req).has("Access-Control-Allow-Origin")).toBe(false);
    });
});

describe("http/requestBody", () => {
    it("enforces strict Content-Length and streaming byte limits", async () => {
        const oversizedHeaderReq = new Request("https://example.com", {
            method: "POST",
            headers: { "content-length": "999" },
            body: "small",
        });
        expect(await readBoundedRequestText(oversizedHeaderReq, 100)).toEqual({
            ok: false,
            status: 413,
        });

        const oversizedStreamReq = new Request("https://example.com", {
            method: "POST",
            body: "a".repeat(200),
        });
        expect(await readBoundedRequestText(oversizedStreamReq, 100)).toEqual({
            ok: false,
            status: 413,
        });

        const validJsonReq = new Request("https://example.com", {
            method: "POST",
            headers: { "content-length": "   " },
            body: JSON.stringify({ hello: "world" }),
        });
        expect(await readBoundedJsonRequestBody(validJsonReq, { maxBytes: 100 })).toEqual({
            ok: true,
            body: { hello: "world" },
        });
    });
});
