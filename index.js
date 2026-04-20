require("dotenv").config();
const express = require("express");
const { testDatabaseConnection } = require("./src/config/database");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
	res.send("Express app is running.");
});

app.get("/db-health", async (req, res) => {
	try {
		await testDatabaseConnection();
		res.status(200).json({ status: "ok", database: "connected" });
	} catch (error) {
		res.status(500).json({
			status: "error",
			database: "disconnected",
			message: error.message,
		});
	}
});

async function startServer() {
	try {
		await testDatabaseConnection();
		console.log("MySQL connection successful.");
	} catch (error) {
		console.error("MySQL connection failed:", error.message);
		console.error("Check DB_HOST, DB_NAME, DB_USER, DB_PASSWORD in .env.");
	}

	app.listen(port, () => {
		console.log(`Server listening on http://localhost:${port}`);
	});
}

startServer();
