import mongoose from "mongoose";


export const connectTestDB = async () => {
    await mongoose.connect(
        "mongodb://localhost:27017/studentdb"
    );
    console.log("Connected to test database");
};

export const clearTestDB = async () => {
    await mongoose.connection.db.dropDatabase();
}
export const closeTestDB = async () => {
    await mongoose.connection.close();
    console.log("Disconnected from test database");
}
