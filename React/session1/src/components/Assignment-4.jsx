import { useState } from "react";
import {UserContext} from "./UserContext"
import ChildComponent from "./childcomponenets";
function Assignment4() {
  const [user, setUser] = useState("Guest");
  return (
    <>
      <UserContext.Provider value={{ user, setUser }}>
        <h1>Main Assignment componenet</h1>
        <p>
          In the sandbox, add a context (e.g. ThemeContext or UserContext), wrap
          part of the app in a Provider, and build a child component that reads
          the value with useContext and displays it (e.g. theme name or user
          name).
        </p>
        <ChildComponent />
      </UserContext.Provider>
    </>
  );
}
export default Assignment4;
