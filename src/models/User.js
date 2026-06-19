export class User {
  constructor({ id, name, initials, email, appointments, savedDoctors, records }) {
    this.id = id;
    this.name = name;
    this.initials = initials;
    this.email = email;
    this.appointments = appointments;
    this.savedDoctors = savedDoctors;
    this.records = records;
  }

  get firstName() {
    return this.name.split(" ")[0];
  }

  static fromJSON(data) {
    return new User(data);
  }

  toPlainObject() {
    return {
      id: this.id,
      name: this.name,
      initials: this.initials,
      email: this.email,
      appointments: this.appointments,
      savedDoctors: this.savedDoctors,
      records: this.records,
    };
  }
}
