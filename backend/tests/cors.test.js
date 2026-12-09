import request from "supertest";
import app from "../app.js";

describe("CORS", () => {
  test("allows the production frontend origin for credentialed preflight requests", async () => {
    const origin = "https://pulse-work-ai-omega.vercel.app";
    const response = await request(app)
      .options("/api/students/register")
      .set("Origin", origin)
      .set("Access-Control-Request-Method", "POST")
      .set("Access-Control-Request-Headers", "content-type");

    expect(response.statusCode).toBe(204);
    expect(response.headers["access-control-allow-origin"]).toBe(origin);
    expect(response.headers["access-control-allow-credentials"]).toBe("true");
  });

  test("does not grant CORS access to an unlisted origin", async () => {
    const response = await request(app)
      .options("/api/students/register")
      .set("Origin", "https://untrusted.example")
      .set("Access-Control-Request-Method", "POST");

    expect(response.headers["access-control-allow-origin"]).toBeUndefined();
  });
});
