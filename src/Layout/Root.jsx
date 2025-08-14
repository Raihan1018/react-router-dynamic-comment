import React from "react";
import NavBar from "../components/NavBar";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import { RiseLoader } from "react-spinners";

const Root = () => {
  const navigation = useNavigation();
  let location = useLocation();
  return (
    <div>
      <NavBar />
      <p className="text-center text-slate-400">{location.pathname}</p>

      {navigation.state === "loading" ? (
        <div className="flex justify-center items-center min-h-screen">
          <RiseLoader color="#b700f5" />
        </div>
      ) : (
        <main>
          <Outlet />
        </main>
      )}
    </div>
  );
};

export default Root;
