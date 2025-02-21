import { NextFunction, Response } from "express";
import {
  AppointmentService,
  PatientService,
  ProviderService,
  StaffService,
} from "../services";
import { BadRequestError, NotFoundError } from "../exceptions";
import { ProtectedRequest } from "../types";

class AppointmentController {
  private service: AppointmentService;
  private provider: ProviderService;
  private staff: StaffService;
  private patient: PatientService;

  constructor() {
    this.service = new AppointmentService();
    this.provider = new ProviderService();
    this.staff = new StaffService();
    this.patient = new PatientService();
  }

  public getAllAppointments = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { limit, skip } = req.query;
      const offsetValue = skip ? Number(skip) : 0;
      const limitValue = limit ? Number(limit) : 20;

      const appointments = await this.service.getAllAppointments(
        offsetValue,
        limitValue
      );

      return res.status(200).json({
        status: "success",
        message: "Appointments retrieved successfully.",
        data: appointments,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public getAppointmentById = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const id = req.params.id;
      if (!id) throw new BadRequestError("Appointment ID is required.");

      const appointment = await this.service.getAppointmentById(id);
      if (!appointment) throw new NotFoundError("Appointment not found.");

      return res.status(200).json({
        status: "success",
        message: "Appointment details retrieved successfully.",
        data: appointment,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public createAppointment = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const {
        title,
        description,
        responsible_departments,
        frequency,
        start_date,
        start_time,
        end_date,
        end_time,
        type,
        patient_id,
        staff_id,
      } = req.body;

      const provider_id = req.user.id;

      const provider = await this.provider.getProvider({
        user_id: provider_id,
      });
      if (!provider) throw new NotFoundError("Provider not found.");

      const staff = await this.staff.getStaffById(staff_id);
      if (!staff) throw new NotFoundError("Staff member not found.");

      const appointment = await this.service.createAppointment({
        title,
        description,
        responsible_departments,
        frequency,
        start_date,
        start_time,
        end_date,
        end_time,
        type,
        patient_id,
        staff_id,
        provider_id: provider.id,
      });

      return res.status(201).json({
        status: "success",
        message: "Appointment created successfully.",
        data: appointment,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public createAppointmentForPatient = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const {
        title,
        description,
        responsible_departments,
        frequency,
        start_date,
        start_time,
        end_date,
        end_time,
        type,
        staff_id,
        patient_id,
      } = req.body;

      if (!patient_id) throw new BadRequestError("Patient ID is required");

      const patient = await this.patient.getPatientById(patient_id);
      if (!patient) throw new NotFoundError("Patient not found.");

      const staff = await this.staff.getStaffById(staff_id);
      if (!staff) throw new NotFoundError("Staff member not found.");

      const provider_id = patient.provider_id;

      const appointment = await this.service.createAppointment({
        title,
        description,
        responsible_departments,
        frequency,
        start_date,
        start_time,
        end_date,
        end_time,
        type,
        patient_id,
        staff_id,
        provider_id,
      });

      return res.status(201).json({
        status: "success",
        message: "Appointment created successfully.",
        data: appointment,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public updateAppointment = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const appointmentId = req.params.id;
      const updatedData = req.body;

      if (!appointmentId) {
        throw new BadRequestError("Appointment ID is required");
      }

      const updatedAppointment = await this.service.updateAppointment(
        appointmentId,
        updatedData
      );

      return res.status(200).json({
        status: "success",
        message: "Appointment updated successfully.",
        data: updatedAppointment,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public deleteAppointment = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const appointmentId = req.params.id;

      await this.service.deleteAppointment(appointmentId);

      return res.status(200).json({
        status: "success",
        message: "Appointment deleted successfully.",
      });
    } catch (err: any) {
      next(err);
    }
  };

  public getAppointmentsByProviderId = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const provider_id = req.user.id;

      const provider = await this.provider.getProvider({
        user_id: provider_id,
      });
      if (!provider) throw new NotFoundError("Provider not found.");

      const appointments = await this.service.getAppointmentsByProviderId(
        provider.id
      );

      return res.status(200).json({
        status: "success",
        message: "Appointments for the provider retrieved successfully.",
        data: appointments,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public getAppointmentsByPatientId = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { patient_id } = req.params;

      const patient = await this.patient.getPatientById(patient_id);

      if (!patient) throw new NotFoundError("Patient not found.");

      const appointments = await this.provider.getAppointmentsByPatientId(
        patient.patient_id
      );

      return res.status(200).json({
        status: "success",
        message: "Appointments for the patient retrieved successfully.",
        data: appointments,
      });
    } catch (err: any) {
      next(err);
    }
  };

  public getAppointmentByPatientAndId = async (
    req: ProtectedRequest,
    res: Response,
    next: NextFunction
  ): Promise<Response> => {
    try {
      const { patient_id, appointment_id } = req.params;

      if (!patient_id || !appointment_id) {
        throw new NotFoundError("Patient_id and Appointment_id Required");
      }

      const patient = await this.patient.getPatientById(patient_id);

      if (!patient) throw new NotFoundError("Patient not found.");

      const appointmentId = await this.service.getAppointmentById(
        appointment_id
      );

      if (!appointmentId) throw new NotFoundError("Patient not found.");

      const appointment = await this.service.getAppointmentById(appointment_id);

      if (!appointment) {
        throw new NotFoundError("Appointment not found.");
      }

      return res.status(200).json({
        status: "success",
        message: "Appointment retrieved successfully.",
        data: appointment,
      });
    } catch (err: any) {
      next(err);
    }
  };
}

export default AppointmentController;
