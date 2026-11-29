import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import bcrypt from "bcrypt";
import { env } from "../src/config/env.ts";
import { sequelize } from "../src/config/sequelize.connection.ts";
import { Admin, Appointment, Customer, Quote, syncDatabase } from "../src/models/index.ts";
import type { AppointmentStatus } from "../src/models/Appointment.model.ts";
import { Server } from "../src/server.ts";
import { AppRoutes } from "../src/routes/index.ts";

if (!env.isTest) throw new Error("Integration tests must run with NODE_ENVIRONMENT=test");

const { app } = new Server({ port: 0, routes: AppRoutes.router });
const USER = "admin_appointments";
const PASS = "Test-password-123";
const HOUR = 60 * 60 * 1000;
const UNKNOWN_CODE = "00000000-0000-4000-8000-000000000000";
const agent = request.agent(app);
let counter = 0;

// Inserts the rows directly because the public booking endpoint only accepts future slots.
// Each appointment gets its own minute so the unique activeSlot column never collides.
const createAppointment = async (status: AppointmentStatus, startsInHours: number) => {
  counter += 1;
  const slotStart = new Date(Date.now() + startsInHours * HOUR + counter * 60 * 1000);
  const paid = status === "CONFIRMED" || status === "COMPLETED";
  const customer = await Customer.create({ name: `Client ${counter}`, phone: String(4490000000 + counter) });
  const quote = await Quote.create({ details: {}, estimatedTotal: 320, referencePhotoPath: "photo.png" });
  return Appointment.create({
    customerId: customer.id,
    quoteId: quote.id,
    slotStart,
    slotEnd: new Date(slotStart.getTime() + 3 * HOUR),
    activeSlot: status === "PENDING" || status === "CONFIRMED" ? slotStart : null,
    status,
    estimatedTotal: 320,
    finalTotal: paid ? 320 : null,
    depositAmount: paid ? 100 : null,
    receiptPath: "receipt.png",
  });
};

const complete = (code: string) => agent.patch(`/api/v1/admin/appointments/${code}/complete`);

beforeAll(async () => {
  await syncDatabase();
  await Admin.create({ username: USER, passwordHash: await bcrypt.hash(PASS, 4) });
  const login = await agent.post("/api/v1/admin/auth/login").send({ username: USER, password: PASS });
  expect(login.status).toBe(200);
});

afterAll(async () => {
  await sequelize.close();
});

describe("PATCH /admin/appointments/:code/complete", () => {
  it("requires an admin session", async () => {
    const appointment = await createAppointment("CONFIRMED", -4);
    const res = await request(app).patch(`/api/v1/admin/appointments/${appointment.code}/complete`);
    expect(res.status).toBe(401);
    await appointment.reload();
    expect(appointment.status).toBe("CONFIRMED");
  });

  it("completes a confirmed appointment whose start time has passed (pending -> confirmed -> completed)", async () => {
    const appointment = await createAppointment("PENDING", -4);
    const confirmed = await agent
      .patch(`/api/v1/admin/appointments/${appointment.code}/confirm`)
      .send({ finalTotal: 350, depositAmount: 100 });
    expect(confirmed.status).toBe(200);

    const res = await complete(appointment.code);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ code: appointment.code, status: "COMPLETED" });

    await appointment.reload();
    expect(appointment.status).toBe("COMPLETED");
    expect(appointment.activeSlot).toBeNull();
    expect(appointment.finalTotal).toBe(350);

    const list = await agent.get("/api/v1/admin/appointments").query({ status: "COMPLETED" });
    expect(list.body.map((item: { code: string }) => item.code)).toContain(appointment.code);
  });

  it("rejects a confirmed appointment that has not started yet", async () => {
    const appointment = await createAppointment("CONFIRMED", 48);
    const res = await complete(appointment.code);
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe("APPOINTMENT_NOT_STARTED");
    await appointment.reload();
    expect(appointment.status).toBe("CONFIRMED");
  });

  it("only completes CONFIRMED appointments", async () => {
    for (const status of ["PENDING", "CANCELLED", "COMPLETED"] as const) {
      const appointment = await createAppointment(status, -4);
      const res = await complete(appointment.code);
      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe("INVALID_STATUS");
      await appointment.reload();
      expect(appointment.status).toBe(status);
    }
  });

  it("returns 404 for an unknown appointment and 400 for an invalid code", async () => {
    expect((await complete(UNKNOWN_CODE)).status).toBe(404);
    expect((await complete("not-a-uuid")).status).toBe(400);
  });
});