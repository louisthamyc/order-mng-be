export class User {
  email: string;
  password: string;
  name: string;
  role: string;
  phone_number: string;
  
  constructor(
    email: string,
    password: string,
    name: string,
    role: string,
    phone_number: string,
  ) {
    this.email = email;
    this.password = password;
    this.name = name;
    this.role = role;
    this.phone_number = phone_number;
  }
}
