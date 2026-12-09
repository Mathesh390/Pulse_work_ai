import request from "supertest";
import app from "../app.js"; // change to ../server.js if server.js exports the app
import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";

beforeAll(async () => {
  await connectTestDB();
});

beforeEach(async () => {
  await clearTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

describe("Student API Testing", () => {
  test("Get students", async () => {
    const response = await request(app).get("/api/students");
    expect(response.statusCode).toBe(200);
  });

test("post student", async () => {
    const newStudent = {
      name: "Mathesh Karthikeyan",
      email: "matheshkarthikeyan2007@gmail.com",
      department: "CSE",
      age: 19,
      password: "Mathesh390",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "sample_public_id",
    };

    const createRes = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(createRes.statusCode).toBe(201);
    expect(createRes.body.message).toBe("Student created successfully");})  

  test("put student", async () => {
    const newStudent = {
      name: "Mathesh Karthikeyan",
      email: "matheshkarthikeyan2007@gmail.com",
      department: "CSE",
      age: 19,
      password: "Mathesh390",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "sample_public_id",
    };

    const createRes = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(createRes.statusCode).toBe(201);
    expect(createRes.body.message).toBe("Student created successfully");})

 
    test("Delete student", async () => {
    const newStudent = {
      name: "Mathesh Karthikeyan",
      email: "matheshkarthikeyan2007@gmail.com",
      department: "CSE",
      age: 19,
      password: "Mathesh390",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "sample_public_id",
    };

    const createRes = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(createRes.statusCode).toBe(201);
    expect(createRes.body.message).toBe("Student created successfully");

    const studentId = createRes.body.student._id;
    const updateRes = await request(app)
      .delete(`/api/students/${studentId}`)
    expect(updateRes.statusCode).toBe(201);
  });
});