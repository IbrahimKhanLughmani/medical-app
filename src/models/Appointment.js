export class Appointment {
  constructor({ id, doctorId, date, time, type, status }) {
    this.id = id;
    this.doctorId = doctorId;
    this.date = date;
    this.time = time;
    this.type = type;
    this.status = status;
  }

  get isUpcoming() {
    return this.status === "upcoming";
  }

  get isCompleted() {
    return this.status === "completed";
  }

  static fromJSON(data) {
    return new Appointment(data);
  }

  static fromArray(arr) {
    return arr.map(Appointment.fromJSON);
  }

  toPlainObject() {
    return {
      id: this.id,
      doctorId: this.doctorId,
      date: this.date,
      time: this.time,
      type: this.type,
      status: this.status,
    };
  }
}
