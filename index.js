import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { engine } from "express-handlebars";
import passport from "./src/config/passport.config.js";
import { connectDB } from "./src/config/db.config.js";
import sessionsRouter from "./src/routes/sessions.router.js";
import usersRouter from "./src/routes/users.router.js";
import viewsRouter from "./src/routes/views.router.js";
import cartsRouter from "./src/routes/carts.router.js";
import productsRouter from "./src/routes/products.router.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());

// Handlebars
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");
app.use(express.static("public"));

// Rutas
app.use("/", viewsRouter);
app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);
app.use("/api/carts", cartsRouter);
app.use("/api/products", productsRouter);

// Inicialización del servidor
async function initServer() {
  try {
    await connectDB();

    app.listen(PORT, () =>
      console.log(`Servidor funcionando en http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("No se pudo iniciar el servidor:", err);
    process.exit(1);
  }
}

initServer();