export class Notification {
  constructor({ id, icon, iconBg, iconColor, title, body, time, unread }) {
    this.id = id;
    this.icon = icon;
    this.iconBg = iconBg;
    this.iconColor = iconColor;
    this.title = title;
    this.body = body;
    this.time = time;
    this.unread = unread;
  }

  get isUnread() {
    return this.unread === true;
  }

  static fromJSON(data) {
    return new Notification(data);
  }

  static fromArray(arr) {
    return arr.map(Notification.fromJSON);
  }

  toPlainObject() {
    return {
      id: this.id,
      icon: this.icon,
      iconBg: this.iconBg,
      iconColor: this.iconColor,
      title: this.title,
      body: this.body,
      time: this.time,
      unread: this.unread,
    };
  }
}
