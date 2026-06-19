export class Doctor {
  constructor({ id, name, position, rating, experience, patients, category, profilePhoto, about }) {
    this.id = id;
    this.name = name;
    this.position = position;
    this.rating = rating;
    this.experience = experience;
    this.patients = patients;
    this.category = category;
    this.profilePhoto = profilePhoto;
    this.about = about;
  }

  get displayRating() {
    return Number(this.rating).toFixed(1);
  }

  get experienceLabel() {
    return `${this.experience} yrs`;
  }

  get patientsLabel() {
    return this.patients >= 1000
      ? `${(this.patients / 1000).toFixed(1)}k`
      : String(this.patients);
  }

  static fromJSON(data) {
    return new Doctor(data);
  }

  static fromArray(arr) {
    return arr.map(Doctor.fromJSON);
  }

  toPlainObject() {
    return {
      id: this.id,
      name: this.name,
      position: this.position,
      rating: this.rating,
      experience: this.experience,
      patients: this.patients,
      category: this.category,
      profilePhoto: this.profilePhoto,
      about: this.about,
    };
  }
}
