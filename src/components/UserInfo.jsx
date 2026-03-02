import React from "react";

function UserInfo() {
  const name = "Adema";
  const isLoggedIn = true;

  return (
    <div>
      <h2>User: {name}</h2>

      {isLoggedIn ? (
        <p>Welcome</p>
      ) : (
        <p>Please come in</p>
      )}
    </div>
  );
}

export default UserInfo;