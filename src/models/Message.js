export class Message {
  constructor({ id, doctorId, text, time, unread }) {
    this.id = id;
    this.doctorId = doctorId;
    this.text = text;
    this.time = time;
    this.unread = unread;
  }

  get hasUnread() {
    return this.unread > 0;
  }

  static fromJSON(data) {
    return new Message(data);
  }

  static fromArray(arr) {
    return arr.map(Message.fromJSON);
  }

  toPlainObject() {
    return {
      id: this.id,
      doctorId: this.doctorId,
      text: this.text,
      time: this.time,
      unread: this.unread,
    };
  }
}
