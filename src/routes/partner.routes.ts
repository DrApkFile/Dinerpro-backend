import express from "express";
import {
  validateJwt,
  checkRole,
  checkProviderType,
  validateReqBody,
} from "../middleware";
import PartnerController from "../controllers/partner.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const partnerController = new PartnerController();
const partnerRouter = express.Router();

// partnerRouter.use(
//   validateJwt(),
//   // checkRole(["provider"]),
//   checkProviderType("hospital")
// );

partnerRouter.get("/get-all-partners", authMiddleware, partnerController.getAllPartners);
partnerRouter.get("/get-partners/me", authMiddleware, partnerController.getMyPartners);
partnerRouter.get("/get-partner/:partner_id", authMiddleware, partnerController.getPartnerById);
partnerRouter.post("/create-partner", authMiddleware, partnerController.createPartner);
partnerRouter.patch("/:partner_id/update", authMiddleware, partnerController.updatePartner);
partnerRouter.delete("/:partner_id", authMiddleware, partnerController.deletePartner);

export default partnerRouter;
