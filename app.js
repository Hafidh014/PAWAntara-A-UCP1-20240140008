// app.js
const express = require("express");
const path = require("path");
const session = require("express-session");

const requestLogger = require("./middleware/requestLogger");
const pageRoutes = require("./routes/pages");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

// ---- View engine ----
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ---- Global middleware ----
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ---- Session ----
app.use(
    session({
        secret: "ariesta-secret-key",
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: false,
            httpOnly: true
        }
    })
);

// ---- Custom logger middleware ----
app.use(requestLogger);

// ---- Static files ----
app.use(express.static(path.join(__dirname, "public")));

// ---- Routes ----
app.use("/", pageRoutes);
app.use("/api", apiRoutes);

// ---- 404 fallback ----
app.use((req, res) => {
    res.status(404).render("404", {
        title: "Halaman Tidak Ditemukan",
        path: req.originalUrl,
    });
});

// ---- Start server ----
app.listen(PORT, () => {
    console.log(
        `🛒 Toko Sembako Ariesta jalan di http://localhost:${PORT}`
    );
});