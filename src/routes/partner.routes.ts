import express from "express";
import {
  validateJwt,
  checkRole,
  checkProviderType,
  validateReqBody,
} from "../middleware";
import PartnerController from "../controllers/partner.controller";

const partnerController = new PartnerController();
const partnerRouter = express.Router();

partnerRouter.use(
  validateJwt(),
  checkRole(["provider"]),
  checkProviderType("hospital")
);

partnerRouter.get("/get-all-partners", partnerController.getAllPartners);
partnerRouter.get("/get-partners/me", partnerController.getMyPartners);
partnerRouter.get("/get-partner/:partner_id", partnerController.getPartnerById);
partnerRouter.post("/create-partner", partnerController.createPartner);
partnerRouter.patch("/:partner_id/update", partnerController.updatePartner);
partnerRouter.delete("/:partner_id", partnerController.deletePartner);

export default partnerRouter;
