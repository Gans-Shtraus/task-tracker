const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", "..", ".env") });
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const removeHttpHeader = require("../middleware/removeHeader");
const cookieParser = require("cookie-parser");

const allowedOrigins = ["http://localhost:5173"];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Origin ${origin} not allowed by CORS`));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

const serverConfig = (app) => {
  app.use(morgan("dev"));
  app.use(cors(corsOptions));
  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());
  app.use(removeHttpHeader);
  app.use(express.static(path.resolve(__dirname, "..", "public")));
  app.use(cookieParser()); // парсит куки
};

module.exports = serverConfig;
