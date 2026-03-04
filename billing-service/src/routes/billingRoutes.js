const router = require("express").Router();
const controller = require("../controllers/billingController");

router.post("/", controller.createBill);
router.get("/", controller.getBills);
router.get("/:id", controller.getBillById);
router.put("/:id/pay", controller.payBill);
router.delete("/:id", controller.deleteBill);

module.exports = router;
