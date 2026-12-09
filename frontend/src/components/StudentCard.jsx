import React from "react";

const StudentCard = ({ name, email, age, course }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 border hover:shadow-xl transition-all duration-300">
      <h2 className="text-xl font-bold text-blue-600 mb-2">
        Name: {name}
      </h2>

      <p className="text-gray-700 ">
        <span className="font-semibold">Email:</span> {email}
      </p>

      <p className="text-gray-700">
        <span className="font-semibold">Age:</span> {age}
      </p>

      <p className="text-gray-700">
        <span className="font-semibold">Course:</span> {course}
      </p>
    </div>
  );
};

export default StudentCard;