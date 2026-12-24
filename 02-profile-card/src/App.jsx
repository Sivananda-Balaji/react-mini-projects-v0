import "./App.css";
import ProfileCard from "./components/ProfileCard";
import EMPLOYEES from "./data/employee.json";
import Button from "./components/Button";

function App() {
  const handleViewProfile = (name) => {
    alert(`Viewing ${name}'s profile!`);
  };
  const handleSendMessage = (name) => {
    alert(`Sending a message to ${name}`);
  };
  const handleConnect = (name) => {
    alert(`Connecting with ${name}`);
  };
  return (
    <>
      <header>
        <h2>Employee Directory</h2>
      </header>
      <div>
        {EMPLOYEES.map((employee) => {
          return (
            <ProfileCard key={employee.id} employee={employee}>
              {employee.id === 1 && (
                <>
                  <Button
                    type="button"
                    onClick={() => handleViewProfile(employee.name)}
                    disabled={!employee.isAvailable}
                  >
                    View Profile
                  </Button>
                  <Button
                    type="button"
                    onClick={() => handleSendMessage(employee.name)}
                    disabled={!employee.isAvailable}
                  >
                    Send Message
                  </Button>
                </>
              )}
              {employee.id === 2 && (
                <Button
                  type="button"
                  onClick={() => handleConnect(employee.name)}
                  disabled={!employee.isAvailable}
                >
                  Connect
                </Button>
              )}
              {employee.id === 3 && (
                <Button
                  type="button"
                  onClick={() => handleSendMessage(employee.name)}
                  disabled={!employee.isAvailable}
                >
                  Send Message
                </Button>
              )}
            </ProfileCard>
          );
        })}
      </div>
    </>
  );
}

export default App;
