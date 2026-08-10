import React, { useState } from "react";
import App from "./App";
import Login from "./pages/login";
import Signup from "./pages/signup";

function AuthApp() {
  const [page, setPage] = useState("login");

  if (page === "login") {
    return (
      <Login
        onSignup={() => setPage("signup")}
        onLogin={() => setPage("app")}
      />
    );
  }

  if (page === "signup") {
    return (
      <Signup
        onLogin={() => setPage("login")}
      />
    );
  }

  return <App />;
}

export default AuthApp;