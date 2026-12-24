const CustomInput = ({ labelText, id, inputRef, ...props }) => {
  return (
    <div>
      <label htmlFor={id}>{labelText}</label>
      <br />
      <input {...props} ref={inputRef} id={id} />
    </div>
  );
};

export default CustomInput;
