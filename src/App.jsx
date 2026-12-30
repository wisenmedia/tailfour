import { useState } from "react";
import Login from "./components/Login";
import Response from "./components/Response";
import Card from "./components/Card";

import "./App.css";

const STORAGE_KEY = "UserLogin";

function saveUserLogin(entry) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const entries = Array.isArray(saved) ? saved : [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...entries, entry]));
  } catch (error) {
    console.error("Could not save UserLogin", error);
  }
}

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
    if (username && emailInput) {
      saveUserLogin({ username, email: emailInput, password: passwordInput });
    }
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
