import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import auth from "../firebase";

const PrivateRoute = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate()
  async function getCurUser() {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      }
    });
  }

  useEffect(() => {
    getCurUser();
  }, []);

  if (user) {
    return <Outlet />;
  }
};

export default PrivateRoute;
