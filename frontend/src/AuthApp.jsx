import React, { useState } from "react";
import App from "./App";
import Login from "./pages/login";
import Signup from "./pages/signup";

function AuthApp() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  if (page === "login") {
    return (
      <Login
        onSignup={() => setPage("signup")}
        onLogin={(loggedInUser) => {
          setUser(loggedInUser);
          setPage("app");
        }}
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

  return <App user={user} />;
}

export default AuthApp;