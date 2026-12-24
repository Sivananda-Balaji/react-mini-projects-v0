import { useState } from "react";

const ShowHidePassword = () => {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  return (
    <div>
      <h2>Show / Hide Password</h2>
      <div>
        <label htmlFor="password-input">Password: </label>
        <input
          type={show ? "text" : "password"}
          id="password-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button onClick={() => setShow((prev) => !prev)} type="button">
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
};

export default ShowHidePassword;
