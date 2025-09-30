import { Suspense, useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import ShowDetails from "../Showdetails/Showdetails";

const User = ({ user }) => {
  const [showInfo, setShowInfo] = useState(false);

  const [visitHome, setVisitHome] = useState(false);

  const location = useLocation();
  console.log(location);

  const { name, phone, email, id } = user;

  const userPromise = fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  ).then((res) => res.json());

  if (visitHome) {
    return <Navigate to="/"></Navigate>;
  }

  return (
    <div className="border-2 border-yellow-500 rounded-2xl p-2.5 m-2.5">
      <h2>Name : {name} </h2>
      <p> Email : {email} </p>
      <p> Phone : {phone} </p>
      <Link
        className="text-black bg-indigo-300 p-2 mt-2 rounded-2xl ml-3"
        to={`/users/${id}`}
      >
        Show details
      </Link>
      <button
        className="bg-indigo-300 p-2 mt-2 rounded-2xl ml-3"
        onClick={() => setShowInfo(!showInfo)}
      >
        {showInfo ? "Hide" : "Show"}
      </button>
      {showInfo && (
        <Suspense fallback={<p>Loading...</p>}>
          <ShowDetails userPromise={userPromise}></ShowDetails>
        </Suspense>
      )}
      <button
        className="bg-indigo-300 p-2 mt-2 rounded-2xl ml-3"
        onClick={() => setVisitHome(true)}
      >
        Visit Home
      </button>
    </div>
  );
};

export default User;
