import "dotenv/config";
import express from "express";
import cors from "cors";
import connectionPool from "./utils/db.mjs";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.post("/posts", async (req, res) => {
  const { title, image, category_id, description, content, status_id } =
    req.body ?? {};

  if (
    !title ||
    !image ||
    category_id === undefined ||
    !description ||
    !content ||
    status_id === undefined
  ) {
    return res.status(400).json({
      message:
        "Server could not  create post because there are  missing data from client",
    });
  }

  try {
    await connectionPool.query(
      `INSERT INTO posts (title, image, category_id, description, content, status_id)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [title, image, category_id, description, content, status_id],
    );

    return res.status(201).json({
      message: "Created post  sucessfully",
    });
  } catch (error) {
    console.error("POST /posts failed:", error.code || error.message);

    if (
      error.code === "23503" ||
      error.code === "22P02" ||
      error.code === "23502"
    ) {
      return res.status(400).json({
        message:
          "Server could not  create post because there are  missing data from client",
      });
    }

    return res.status(500).json({
      message: "Server could not  create post because database  connection",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
