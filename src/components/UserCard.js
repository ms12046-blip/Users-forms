import React from "react";

function UserCard({user}){
  return(
    <div className="user-card">
      <h3>{user.firstName} {user.lastName}</h3>
      <p>возраст: {user.age}</p>
      <p>email: {user.email}</p>
    </div>
  );
}

export default UserCard;