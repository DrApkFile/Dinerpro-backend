import { Response, NextFunction } from "express";
import { ProtectedRequest } from "../../../types";
import { BadRequestError } from "../../../exceptions";
import DocumentService from "../services/document.service";

class DocumentController {
  private service: DocumentService;

  constructor() {
    this.service = new DocumentService();
  }

  getDocuments = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      console.log("first");
      if (!req.params.patient_id) throw new BadRequestError(`Invalid request!`);

      const { skip, limit } = req.query;

      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      console.log(req.params.patient_id, "Patient ID");
      const documents = await this.service.getAllDocuments(
        req.params.patient_id,
        offsetValue,
        limitValue
      );
      return res.status(200).json({ status: "success", data: documents });
    } catch (error: any) {
      next(error);
    }
  };

  createDocument = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      if (!req.params.patient_id) throw new BadRequestError(`Invalid request!`);

      const document = await this.service.createDocument({
        ...req.body,
        patient_id: req.params.patient_id,
      });
      return res.status(200).json({ status: "success", data: document });
    } catch (error: any) {
      next(error);
    }
  };

  updateDocument = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      if (!req.params.patient_id && !req.params.document_id)
        throw new BadRequestError(`Invalid request!`);

      const document = await this.service.updateDocument(
        req.params.patient_id,
        req.params.document_id,
        { ...req.body }
      );
      return res.status(200).json({ status: "success", data: document });
    } catch (error: any) {
      next(error);
    }
  };
}

export default DocumentController;
