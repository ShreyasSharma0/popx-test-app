import React, { useState } from "react";
import "./App.css";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AccountSettings from "./pages/AccountSettings";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [user, setUser] = useState(null);

  const goTo = (screenName, data = null) => {
    if (data) setUser(data);
    setScreen(screenName);
  };

  return (
    <div className="phone-container">
      {screen === "welcome" && (
        <Welcome
          onLogin={() => goTo("login")}
          onRegister={() => goTo("register")}
        />
      )}
      {screen === "login" && (
        <Login
          onLoginSuccess={() => goTo("settings")}
          onBack={() => goTo("welcome")}
        />
      )}
      {screen === "register" && (
        <Register
          onRegisterSuccess={(formData) => goTo("settings", formData)}
          onBack={() => goTo("welcome")}
        />
      )}
      {screen === "settings" && <AccountSettings user={user} />}
    </div>
  );
}
