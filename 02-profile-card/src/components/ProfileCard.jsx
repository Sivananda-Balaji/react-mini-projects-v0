const ProfileCard = ({ employee, children }) => {
  const { name, designation, location, email, isAvailable } = employee;
  const buttonlabelText = isAvailable ? "Available" : "Unavailable";
  return (
    <div>
      <div>
        <p>{name}</p>
        <p>{designation}</p>
      </div>
      <div>
        <p>Location: {location}</p>
        <p>Email: {email}</p>
        <p>Status: {buttonlabelText}</p>
      </div>
      <br />
      <div>{children}</div>
      <hr />
    </div>
  );
};

export default ProfileCard;
