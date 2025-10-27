import morgan, { StreamOptions } from "morgan";
import logger from "../config/logger.ts";

// Define stream to send morgan logs to winston
const stream: StreamOptions = {
  write: (message) => logger.info(message.trim()),
};

// Skip logging during tests
const skip = () => process.env.NODE_ENV === "test";

// Use a custom morgan format
const requestLogger = morgan(
  ":method :url :status :res[content-length] - :response-time ms",
  { stream, skip }
);

export default requestLogger;
