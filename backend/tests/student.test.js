import request from "supertest";
import app from "../app.js"; // change to ../server.js if server.js exports the app
import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";

beforeAll(async () => {
  await connectTestDB();
}, 30000);

beforeEach(async () => {
  await clearTestDB();
}, 30000);

afterAll(async () => {
  await closeTestDB();
}, 30000);

describe("Student API Testing", () => {
  // test case 1
  test("GET students", async () => {
    const response = await request(app).get("/api/students");

    expect(response.statusCode).toBe(200);
  });

  // test case 2
  test("POST student", async () => {
    const newStudent = {
      name: "pratho",
      email: "pratho@gmail.com",
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123",
    };

    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
  });

  // test case 3
  test("put student", async () => {
    const newStudent = {
      name: "pratho",
      email: "pratho@gmail.com",
      department: "CSE",
      age: 22,
      password: "password123",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123",
    };

    const response = await request(app)
      .post("/api/students")
      .send(newStudent);

    let studentId = response.body.student._id;

    const updatedStudent = {
      name: "sri",
      email: "sri@gmail.com",
      department: "CSBS",
      age: 32,
      password: "password",
      imageUrl: "http://example.com/image.jpg",
      imagePublicId: "image123",
    };

    // update student
    const respons = await request(app)
      .put(`/api/students/${studentId}`)
      .send(updatedStudent);

    expect(respons.statusCode).toBe(200);
  });
});