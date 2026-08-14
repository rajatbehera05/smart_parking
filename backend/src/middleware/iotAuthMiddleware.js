/**
 * IoT Authentication Middleware - Authenticates requests from ESP32 using the X-IoT-API-Key header
 */
export const iotProtect = (req, res, next) => {
  const apiKey = req.headers["x-iot-api-key"];
  const expectedApiKey = process.env.IOT_API_KEY || "iot_secret_key_change_me_in_production";

  if (!apiKey || apiKey !== expectedApiKey) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized IoT request. Invalid or missing API key",
    });
  }

  next();
};
