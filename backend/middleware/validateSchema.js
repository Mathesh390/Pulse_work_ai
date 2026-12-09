function validateSchema(req, res, next) {
    const { name, email, department, age } = req.body || {};

    const numericAge = Number(age);

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof department !== "string" ||
        age === undefined ||
        age === null ||
        age === "" ||
        !Number.isFinite(numericAge)
    ) {
        return res.status(400).json({
            message: "Invalid Input type",
            success: false
        });
    }

    if (!name.trim() || !email.trim() || !department.trim()) {
        return res.status(400).json({
            message: "Missing required fields",
            success: false
        });
    }

    if (numericAge < 18 || numericAge > 50) {
        return res.status(400).json({
            message: "Age must be between 18 and 50",
            success: false
        });
    }

    req.body.age = numericAge;

    next();
}

export default validateSchema;