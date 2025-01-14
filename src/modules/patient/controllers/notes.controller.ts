import { Response, NextFunction } from "express";
import { ProtectedRequest } from "../../../types";
import { BadRequestError } from "../../../exceptions";
import NoteService from "../services/notes.service";

class NoteController {
  private service: NoteService;

  constructor() {
    this.service = new NoteService();
  }

  getNotes = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      if (!req.params.patient_id) throw new BadRequestError(`Invalid request!`);

      const { skip, limit } = req.query;

      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const notes = await this.service.getAllNotes(
        offsetValue,
        limitValue,
        req.params.patient_id
      );

      return res.status(200).json({ status: "success", data: notes });
    } catch (error: any) {
      next(error);
    }
  };

  createNote = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      if (!req.params.patient_id) throw new BadRequestError(`Invalid request!`);

      const note = await this.service.createNote({
        ...req.body,
        patient_id: req.params.patient_id,
      });
      return res.status(201).json({ status: "success", data: note });
    } catch (error: any) {
      next(error);
    }
  };

  updateNote = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      if (!req.params.patient_id && !req.params.note_id)
        throw new BadRequestError(`Invalid request!`);

      const note = await this.service.updateNote(
        req.params.patient_id,
        req.params.note_id,
        { ...req.body }
      );
      return res.status(200).json({ status: "success", data: note });
    } catch (error: any) {
      next(error);
    }
  };
}

export default NoteController;
