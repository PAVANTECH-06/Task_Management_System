import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import TaskPage from "./components/TaskPage";

function App() {
  const [auth, setAuth] = useState(false);

  return (
    <div className="container">
      {!auth ? (
        <>
          <Signup />
          <Login setAuth={setAuth} />
        </>
      ) : (
        <TaskPage />
      )}
    </div>
  );
}

export default App;