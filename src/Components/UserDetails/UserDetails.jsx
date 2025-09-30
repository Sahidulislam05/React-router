import { useLoaderData, useParams } from "react-router";

const UserDetails = () => {
  const user = useLoaderData();

  // const params = useParams();
  const { userId } = useParams();

  console.log(userId);
  const { name, website } = user;
  return (
    <div className="container mx-auto font-bold text-2xl text-red-500">
      <h3> User details here </h3>
      <div className="text-xl text-green-500">
        <h5> Name: {name} </h5>
        <p> Website: {website} </p>
      </div>
    </div>
  );
};

export default UserDetails;
