import { use } from "react";

const ShowDetails = ({ userPromise }) => {
  const { name, username } = use(userPromise);
  return (
    <div className="text-red-500">
      <h1> User name: {username} </h1>
      <p> Name : {name} </p>
    </div>
  );
};

export default ShowDetails;
