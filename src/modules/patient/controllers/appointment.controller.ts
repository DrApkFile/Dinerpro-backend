import { Response, NextFunction } from "express";
import { ProtectedRequest } from "../../../types";
import { BadRequestError, NotFoundError } from "../../../exceptions";
import AppointmentService from "../services/appointment.service";
import { PatientService, ProviderService } from "../../../services";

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
      let appointment;

      if (!req.params.patient_id) {
        const { start_date, start_time, end_date, end_time, ...rest } =
          req.body;
        const startDateTime = `${start_date}T${start_time}:00.000Z`;
        const endDateTime = `${end_date}T${end_time}:00.000Z`;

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
        if (!patient) throw new BadRequestError(`Invalid request!`);

        const { start_date, start_time, end_date, end_time, ...rest } =
          req.body;
        const startDateTime = `${start_date}T${start_time}:00.000Z`;
        const endDateTime = `${end_date}T${end_time}:00.000Z`;

        appointment = await this.service.createAppointment({
          ...rest,
          start_date: startDateTime,
          end_date: endDateTime,
          patient_id: req.params.patient_id,
          provider_id: provider.id,
        });
      }

      return res.status(201).json({ status: "success", data: appointment });
    } catch (error: any) {
      next(error);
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
