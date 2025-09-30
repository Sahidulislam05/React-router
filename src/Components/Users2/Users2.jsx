import { use } from "react";

const Users2 = ({ userPromise }) => {
  const usersData = use(userPromise);
  console.log("Users2 suspense data load", usersData);
  return (
    <div>
      <h2> Suspense </h2>
    </div>
  );
};

export default Users2;
