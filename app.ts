interface Product {
  productName: string;
  productPrice: number;
}
let a: Product = {
  productName: "Laptop",
  productPrice: 54000,
};
console.log(a.productName);
console.log(a.productPrice);

type a = {
  name: string;
  city: string;
};
// type a = {
//   name: string;
//   id: string;
// };

let value: a = {
  name: "sagar",
  city: "Pune",
};

// Function interface
interface sum {
  (num1: number, num2: number): number;
}
let addition: sum = (a, b) => {
  return a + b;
};
console.log(addition(10, 20));
let sub: sum = (a, b) => {
  return a - b;
};
console.log(sub(20, 10));
interface greet {
  (name: string): string;
}
let user: greet = (a) => {
  return `Hello ${a}`;
};
console.log(user("sai"));

//  Optional + readonly
interface userInfo {
  name: string;
  age: number;
  gender?: string;
}
let user1: userInfo = { name: "sai", age: 21, gender: "male" };
let user2: userInfo = { name: "sai", age: 24 };

// Ex 2 :
interface newProduct {
  readonly productId: number;
  productName: string;
}
let prod1: newProduct = { productId: 456, productName: "Mouse" };
console.log(prod1.productId);
console.log(prod1.productName);
// prod1.productId = 123;
// console.log(prod1.productId); //123
interface employee {
  empId: number;
  empName: string;
  empAge?: number;
  department?: {
    dName: string;
    readonly dId: number;
    dLocation?: string;
  };
}
let e1: employee = { empId: 101, empName: "sagar" };
let e2: employee = {
  empId: 102,
  empName: "Dipti",
  department: { dName: "S/W devloper", dId: 501, dLocation: "pune" },
};
// e2.department!.dId = 34;
// Ex 1
interface Person {
  name: string;
}
interface Student extends Person {
  rollNumber: number;
}
let s1: Student = { name: "om", rollNumber: 23 };

// Ex 2 :
interface Employee {
  name: string;
  age: number;
  city: string;
  salary?: number;
}
interface Teacher extends Employee {
  specialSub: string;
}
let t1: Teacher = {
  name: "Shubham",
  age: 22,
  city: "Pune",
  specialSub: "Python",
};
console.log(t1.name);
console.log(t1.age);
console.log(t1.city);
console.log(t1.specialSub);
console.log(t1.salary);

interface Contact {
  phone: number;
  email: string;
}
interface Address {
  city: string;
  pincode: number;
}
interface User extends Contact, Address {
  userName: string;
  userAge: number;
}

let u1: User = {
  userName: "Sai",
  userAge: 21,
  phone: 5466789,
  email: "sai@email.com",
  city: "pune",
  pincode: 435678,
};