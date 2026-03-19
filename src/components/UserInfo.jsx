import React from "react";

function UserInfo() {
  const name = "Adema";
  const isLoggedIn = true;

  return (
    <div className="user-info">
      <h3>Welcome</h3>
      {isLoggedIn ? (
        <p4>User: {name}</p4>
      ) : (
        <p>Please come in</p>
      )}
    </div>
  );
}

export default UserInfo;