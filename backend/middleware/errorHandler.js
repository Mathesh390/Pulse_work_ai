const errorHandler = (error, req, res, next) => {
  console.log(error.message);

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    message: error.message || "Internal Server Error",
    success: false,
  });
};

export default errorHandler;  