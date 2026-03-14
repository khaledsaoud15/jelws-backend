const {
  addProduct,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");
const { verifyAdminAndAccess } = require("../middlewares/accessToken");

const router = require("express").Router();

router.post("/add", verifyAdminAndAccess, addProduct);
router.get("/", getProduct);
router.put("/update/:id", updateProduct);
router.delete("/delete/:id", deleteProduct);

module.exports = router;
