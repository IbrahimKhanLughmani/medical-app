export class Category {
  constructor({ id, name, image }) {
    this.id = id;
    this.name = name;
    this.image = image;
  }

  static fromJSON(data) {
    return new Category(data);
  }

  static fromArray(arr) {
    return arr.map(Category.fromJSON);
  }

  toPlainObject() {
    return {
      id: this.id,
      name: this.name,
      image: this.image,
    };
  }
}
