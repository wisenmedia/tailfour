import { useState } from "react";
import Login from "./components/Login";
import Response from "./components/Response";

import "./App.css";

function App() {
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState(null);

  function handleEmail(event) {
    setEmailInput(event.target.value);
  }
  function handlePassword(event) {
    setPasswordInput(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedEmail(emailInput);
    setEmailInput("");
    setPasswordInput("");
  }

  function handleLogout() {
    setSubmittedEmail(null);
  }

  if (submittedEmail) {
    return <Response email={submittedEmail} onLogout={handleLogout} />;
  }

  return (
    <Login
      emailInput={emailInput}
      passwordInput={passwordInput}
      handleEmail={handleEmail}
      handlePassword={handlePassword}
      handleSubmit={handleSubmit}
    />
  );
}

export default App;
