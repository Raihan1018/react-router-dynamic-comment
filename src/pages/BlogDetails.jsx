import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";

const BlogDetails = () => {
  const handleGoBack = () => {
    navigate(-1);
  };
  const blog = useLoaderData();
  const navigate = useNavigate();
  const { name, email, body } = blog;
  return (
    <div className="container mx-auto max-w-screen-md space-y-4 border p-5 rounded-md flex flex-col justify-center mt-20">
      <h2 className="text-xl">Name: {name}</h2>
      <h4 className="text-xl">email: {email}</h4>
      <p className="text-xl">{body}</p>
      <button
        onClick={handleGoBack}
        className="btn btn-primary hover:underline"
      >
        Go Back
      </button>
    </div>
  );
};

export default BlogDetails;
