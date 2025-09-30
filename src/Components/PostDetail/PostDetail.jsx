import { useLoaderData, useNavigate } from "react-router";

const PostDetail = () => {
  const myData = useLoaderData();
  const navigate = useNavigate();

  return (
    <div className="mt-10 p-10">
      <h2 className="font-bold"> {myData.title} </h2>
      <p className="font-semibold text-fuchsia-500"> {myData.body} </p>
      <button
        onClick={() => navigate(-1)}
        className="bg-pink-500 text-white font-semibold p-2 mt-2 rounded-2xl"
      >
        🔙 Go...back
      </button>
    </div>
  );
};

export default PostDetail;
