import request from "supertest";
import app from "../app";

describe("Users API", () => {
  it("GET /api/users should return list of users", async () => {
    const res = await request(app).get("/api/users");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: "List of users" });
  });

  it("POST /api/users should create a user", async () => {
    const res = await request(app)
      .post("/api/users")
      .send({ name: "John" });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: "User John created" });
  });
});
