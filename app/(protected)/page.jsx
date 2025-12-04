import LogoutButton from "@/components/auth/logout/LogoutButton";
import React from "react";

const Home = () => {
  return (
    <div className="flex justify-between">
      <h1 className="text-3xl text-red-700">Welcome to the Homepage</h1>
      <LogoutButton />
    </div>
  );
};

export default Home;
