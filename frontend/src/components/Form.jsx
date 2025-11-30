import React from "react";
import axios from "axios";
import { useRef } from "react";

const Form = () => {
  const username = useRef();
  const password = useRef();

  const onSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:3000/api/v1/auth/register", {
      username: username.current.value,
      password: password.current.value,
    });
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <input
          ref={username}
          type="text"
          name="name"
          id="name"
          placeholder="Enter Email"
          className=" m-4 p-4 outline-2"
        />
        <input
          ref={password}
          type="password"
          name="password"
          id="password"
          placeholder="Enter Password"
          className=" m-4 p-4 outline-2"
        />
        <button type="submit" className="m-4 p-4 ">
          {" "}
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;
