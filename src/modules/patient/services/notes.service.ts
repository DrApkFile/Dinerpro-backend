import { INotes } from "../../../interfaces";
import { prisma } from "../../../database";

class NoteService {
  public async getAllNotes(
    skip: number,
    limit: number,
    patient_id: string
  ): Promise<INotes[]> {
    return await prisma.notes.findMany({
      skip,
      take: limit,
      where: { patient_id },
    });
  }

  public async getNote(note_id: string): Promise<INotes> {
    return await prisma.notes.findFirst({ where: { note_id } });
  }

  public async createNote(data: INotes): Promise<INotes> {
    return await prisma.notes.create({ data });
  }

  public async updateNote(
    patient_id: string,
    note_id: string,
    // provider_id: string,
    data: object
  ): Promise<INotes> {
    return await prisma.notes.update({ where: { patient_id, note_id }, data });
  }
}

export default NoteService;
