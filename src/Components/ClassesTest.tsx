import React from "react";

class User {
  email: string;
  name: string;

  constructor(email: string, name: string) {
    this.email = email;
    this.name = name;
  }
}

const hitesh = new User("h@.com", "hitesh");
hitesh.city="hyd";

const ClassesTest = () => {
  // log in console when this component renders
  console.log("User object:", hitesh);

  return (
    <div>
      <h2>User Info</h2>
      <p>Email: {hitesh.email}</p>
      <p>Name: {hitesh.name}</p>
      <p> City: {hitesh.city}</p>

    </div>
  );
};

export default ClassesTest;
