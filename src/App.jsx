import { useEffect, useState } from "react";
import "./App.css";
import { v4 as uuidv4 } from "uuid";
import Home from "./Pages/Home/Home";
import {Routes,Route} from "react-router-dom";


function App() {
  const generateUid = () => {
    return uuidv4();
  };
  const userSessionToken = generateUid();
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              uuid={userSessionToken}
            />
          }
        />

      </Routes>
    </>
  );
}

export default App;
