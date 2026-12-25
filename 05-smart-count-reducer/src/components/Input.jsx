const Input = ({ labelText, id, ...props }) => {
  return (
    <span>
      <input {...props} id={id} />
      <label htmlFor={id}>{labelText}</label>
    </span>
  );
};

export default Input;
