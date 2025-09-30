import { Link, useNavigate } from "react-router";

const Post = ({ post }) => {
  const { id, title } = post;

  const navigate = useNavigate();

  const handleNavigate = () => {
    // navigate("/laptops");
    navigate(`/posts/${id}`);
  };

  return (
    <div style={{ border: "2px solid red", margin: "10px", padding: "20px" }}>
      <h3> {title} </h3>
      <Link to={`/posts/${id}`}>
        <button className="bg-cyan-500 p-2 mt-2 rounded-2xl">
          Show details
        </button>
      </Link>
      <button
        className="bg-indigo-300 p-2 mt-2 rounded-2xl ml-3"
        onClick={handleNavigate}
      >
        Show details of : {id}
      </button>
    </div>
  );
};

export default Post;
