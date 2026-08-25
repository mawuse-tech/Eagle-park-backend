export const notFoundHandler = (request, response) => {
  response.status(404).json({
    success: false,
    message: `Route not found: ${request.method} ${request.originalUrl}`,
  });
};

export const errorHandler = (error, request, response, next) => {
  const statusCode = error.statusCode || error.status || 500;

  response.status(statusCode).json({
    success: false,
    message: error.message || 'Internal server error',
  });
};
