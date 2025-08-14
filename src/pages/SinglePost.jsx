import React from "react";
import { useNavigate } from "react-router-dom";

const SinglePost = ({ post }) => {
  const { id, name, email } = post;
  const navigate = useNavigate();
  const handleDetails = () => {
    navigate(`${id}`);
  };
  return (
    <div className="border p-4 m-4 rounded-md hover:bg-slate-700 hover:scale-105 transition-all duration- flex flex-col">
      <h1>Name: {name}</h1>
      <h4>email: {email}</h4>
      <div className="mt-auto pt-5">
        <button
          onClick={handleDetails}
          className="btn btn-primary hover:underline"
        >
          Details
        </button>
      </div>
    </div>
  );
};

export default SinglePost;
