import { Response, NextFunction } from "express";
import { ProtectedRequest } from "../../../types";
import { BadRequestError, NotFoundError } from "../../../exceptions";
import AppointmentService from "../services/appointment.service";
import { PatientService, ProviderService } from "../../../services";
import { Prisma } from "@prisma/client";

class AppointmentController {
  private provider: ProviderService;
  private patient: PatientService;
  service: AppointmentService;

  constructor() {
    this.service = new AppointmentService();
    this.provider = new ProviderService();
    this.patient = new PatientService();
  }

  getAllAppointments = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { skip, limit } = req.query;

      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const appointments = await this.service.getAllAppointments(
        offsetValue,
        limitValue
      );

      return res.status(200).json({ status: "success", data: appointments });
    } catch (error: any) {
      next(error);
    }
  };

  getAppointmentsForPatient = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const patient = await this.patient.getPatientById(req.params.patient_id);
      if (!patient) throw new NotFoundError(`Patient not found!`);

      const { skip, limit } = req.query;

      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const appointments = await this.service.getAppointments(
        { patient_id: req.params.patient_id },
        offsetValue,
        limitValue
      );

      return res.status(200).json({ status: "success", data: appointments });
    } catch (error: any) {
      next(error);
    }
  };

  getAppointmentsForProvider = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      if (!provider) throw new NotFoundError(`Provider not found!`);

      const { skip, limit } = req.query;

      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const appointments = await this.service.getAppointments(
        { provider_id: provider.id },
        offsetValue,
        limitValue
      );

      return res.status(200).json({ status: "success", data: appointments });
    } catch (error: any) {
      next(error);
    }
  };

  getAppointmentForProvider = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });

      const appointment = await this.service.getAppointment({
        appointment_id: req.params.appointment_id,
        provider_id: provider.id,
      });

      if (!appointment) throw new NotFoundError(`Appointment not found!`);

      return res.status(200).json({ status: "success", data: appointment });
    } catch (error: any) {
      next(error);
    }
  };

  getAppointmentForPatient = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      const patient = await this.patient.getPatientById(req.params.patient_id);
      if (!patient) throw new NotFoundError(`Patient not found!`);

      const appointment = await this.service.getAppointment({
        appointment_id: req.params.appointment_id,
        patient_id: patient.patient_id,
        provider_id: provider.id,
      });

      if (!appointment) throw new NotFoundError(`Appointment not found!`);

      return res.status(200).json({ status: "success", data: appointment });
    } catch (error: any) {
      next(error);
    }
  };
  createAppointment = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });

      if (!provider) {
        return res.status(404).json({
          status: "failed",
          message: "Provider not found.",
        });
      }

      const { start_date, start_time, end_date, end_time, ...rest } = req.body;

      if (!start_date || !start_time || !end_date || !end_time) {
        return res.status(400).json({
          status: "failed",
          message:
            "Missing required fields. 'start_date', 'start_time', 'end_date', and 'end_time' are required.",
        });
      }

      const startDateTime = new Date(
        `${start_date}T${start_time}:00.000Z`
      ).toISOString();
      const endDateTime = new Date(
        `${end_date}T${end_time}:00.000Z`
      ).toISOString();

      let appointment: any;

      if (!req.params.patient_id) {
        appointment = await this.service.createAppointment({
          ...rest,
          start_date: startDateTime,
          end_date: endDateTime,
          provider_id: provider.id,
        });
      } else {
        const patient = await this.patient.getPatientById(
          req.params.patient_id
        );
        if (!patient) {
          return res.status(400).json({
            status: "failed",
            message: "Invalid patient ID provided.",
          });
        }

        appointment = await this.service.createAppointment({
          ...rest,
          start_date: startDateTime,
          end_date: endDateTime,
          patient_id: req.params.patient_id,
          provider_id: provider.id,
        });
      }

      return res.status(201).json({
        status: "success",
        message: "Appointment created successfully.",
        data: appointment,
      });
    } catch (error: any) {
      console.error("Error creating appointment:", error);

      let statusCode = 500;
      let errorMessage =
        "An unexpected error occurred while creating the appointment.";

      if (error instanceof Prisma.PrismaClientValidationError) {
        statusCode = 400;
        errorMessage =
          "Invalid data format. Please check your request payload.";
      }

      return res.status(statusCode).json({
        status: "failed",
        message: errorMessage,
        details: error.message,
      });
    }
  };

  updateAppointment = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider = await this.provider.getProvider({
        user_id: req.user.id,
      });
      let appointment;

      if (!req.params.patient_id) {
        appointment = await this.service.updateAppointment(
          req.body.patient_id,
          req.params.appointment_id,
          { ...req.body, provider_id: provider.id }
        );
      } else {
        const patient = await this.patient.getPatientById(
          req.params.patient_id
        );
        if (!patient) throw new NotFoundError(`Patient not found!`);

        appointment = await this.service.updateAppointment(
          req.body.patient_id,
          req.params.appointment_id,
          { ...req.body, provider_id: provider.id }
        );
      }

      return res.status(200).json({ status: "success", data: appointment });
    } catch (error: any) {
      next(error);
    }
  };
}

export default AppointmentController;
