import { useState } from "react";
import Login from "./components/Login";
import Response from "./components/Response";

import "./App.css";

function App() {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState(null);
  const [submittedUsername, setSubmittedUsername] = useState(null);

  const [username, SetUsername] = useState("");

  function handleEmail(event) {
    setEmailInput(event.target.value);
  }
  function handlePassword(event) {
    setPasswordInput(event.target.value);
  }
  function handleUsername(event) {
    SetUsername(event.target.value);
  }
  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedUsername(username);
    setSubmittedEmail(emailInput);
    setEmailInput("");
    setPasswordInput("");
    SetUsername("");
  }

  function handleLogout() {
    setSubmittedEmail(null);
  }

  if (submittedEmail && submittedUsername) {
    return (
      <Response
        email={submittedEmail}
        onLogout={handleLogout}
        username={submittedUsername}
      />
    );
  }

  return (
    <Login
      emailInput={emailInput}
      passwordInput={passwordInput}
      handleEmail={handleEmail}
      handlePassword={handlePassword}
      handleSubmit={handleSubmit}
      handleUsername={handleUsername}
      username={username}
    />
  );
}

export default App;
