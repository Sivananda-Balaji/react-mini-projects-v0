import { useRef } from "react";
import "./App.css";
import CustomInput from "./components/CustomInput";

function App() {
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const cityRef = useRef(null);
  const handleSelectName = () => {
    fullNameRef.current.focus();
    fullNameRef.current.select();
  };
  const handleClearAll = () => {
    fullNameRef.current.value = "";
    emailRef.current.value = "";
    cityRef.current.value = "";
    fullNameRef.current.focus();
  };
  return (
    <>
      <div>
        <h2>Input Focus Controller</h2>
        <CustomInput
          labelText="Full Name"
          id="full-name"
          name="full-name"
          type="text"
          inputRef={fullNameRef}
          placeholder="Enter your full name"
        />
        <CustomInput
          labelText="Email"
          id="email"
          name="email"
          type="email"
          inputRef={emailRef}
          placeholder="Enter your email"
        />
        <CustomInput
          labelText="City"
          id="city"
          name="city"
          type="text"
          inputRef={cityRef}
          placeholder="Enter your city"
        />
        <div>
          <div>
            <button onClick={() => fullNameRef.current.focus()}>
              Focus Name
            </button>
            <button onClick={() => emailRef.current.focus()}>
              Focus Email
            </button>
            <button onClick={() => cityRef.current.focus()}>Focus City</button>
          </div>
          <div>
            <button onClick={handleSelectName}>Select Name</button>
            <button onClick={handleClearAll}>Clear All</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
