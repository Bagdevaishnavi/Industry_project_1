  // Standard API response helpers so every endpoint returns the same shape:
  // success -> { success:true, message, data }
  // error   -> { success:false, message, errors }

  export const sendSuccess = (res, statusCode, message, data = null) => {
    const body = { success: true, message };
    if (data !== null) body.data = data;
    return res.status(statusCode).json(body);
  };

  export const sendError = (res, statusCode, message, errors = null) => {
    const body = { success: false, message };
    if (errors) body.errors = errors;
    return res.status(statusCode).json(body);
  };
