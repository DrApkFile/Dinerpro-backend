import { IDocument } from "../../../interfaces";
import { prisma } from "../../../database";

class DocumentService {
  public async getAllDocuments(
    patient_id: string,
    skip: number,
    limit: number
  ): Promise<IDocument[]> {
    return await prisma.documents.findMany({
      skip,
      take: limit,
      where: { patient_id },
    });
  }

  public async getDocument(patient_id: string): Promise<IDocument | null> {
    return await prisma.documents.findFirst({
      where: { patient_id },
    });
  }

  public async createDocument(data: IDocument): Promise<IDocument> {
    return await prisma.documents.create({
      data,
    });
  }

  public async updateDocument(
    patient_id: string,
    document_id: string,
    data: object
  ): Promise<IDocument> {
    return await prisma.documents.update({
      where: { patient_id, document_id },
      data: {
        ...data,
      },
    });
  }
}

export default DocumentService;
