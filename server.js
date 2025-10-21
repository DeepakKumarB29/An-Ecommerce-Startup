import express from "express";

const app = express();
const PORT = 3000;

const usersRoutes = express.Router();
const productsRoutes = express.Router();
const cartsRoutes = express.Router();

app.get("/", (req, res) => {
  res.send("Welcome to the Student & Course Portal API!");
});

usersRoutes
  .route("/")
  .get((req, res) => {
    res.send("Fetching all users");
  })
  .post((req, res) => {
    res.send("Adding a new user");
  });

productsRoutes
  .route("/")
  .get((req, res) => {
    res.send("Fetching all products");
  })
  .post((req, res) => {
    res.send("Adding a new product");
  });

usersRoutes.get("/:id", (req, res) => {
  const userId = req.params.id;
  res.send(`Fetching user with ID: ${userId}`);
});

productsRoutes.get("/:id", (req, res) => {
  const productId = req.params.id;
  res.send(`Fetching product with ID: ${productId}`);
});

cartsRoutes
  .route("/:userId")
  .get((req, res) => {
    const userId = req.params.userId;
    res.send(`Fetching cart for user with ID: ${userId}`);
  })
  .post((req, res) => {
    const userId = req.params.userId;
    res.send(`Adding product to cart for user with ID: ${userId}`);
  });

app.use("/users", usersRoutes);
app.use("/products", productsRoutes);
app.use("/cart", cartsRoutes);

app.use((req, res) => {
  res.status(404).send("page not found");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
