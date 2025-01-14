// import express from "express";
// import { validateJwt, validateReqBody } from "../../../middleware";
// import DispensaryCounterController from "./dispensaryCounter.controller";
// import {
//   addItemToCounterSchema,
//   addItemToCounterByInventoryIDSchema,
//   updateItemOnCounterSchema,
// } from "../../../validations";


// const dispensaryCounterController = new DispensaryCounterController();

// const router = express.Router();
// router.use(validateJwt());

// router.get("/", dispensaryCounterController.getAll);
// router.get("/:id", dispensaryCounterController.getItemByID);
// router.get(
//   "/item/:inventoryId",
//   dispensaryCounterController.getItemByInventoryID
// );


// router.post(
//   "/",
//   validateReqBody(addItemToCounterSchema),
//   dispensaryCounterController.addItem
// );
// router.post(
//   "/inventory",
//   validateReqBody(addItemToCounterByInventoryIDSchema),
//   dispensaryCounterController.addItemByInventoryID
// );
// router.put(
//   "/item/:id",
//   validateReqBody(updateItemOnCounterSchema),
//   dispensaryCounterController.updateItemOnCounter
// );

// export default router;
