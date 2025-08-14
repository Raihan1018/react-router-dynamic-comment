import React from "react";
import { useLoaderData } from "react-router-dom";
import SinglePost from "./SinglePost";

const Posts = () => {
  const posts = useLoaderData();
  // console.log(posts);
  return (
    <div>
      <h1 className="text-center text-xl my-5">Total Post: {posts.length}</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
        {posts.map((post) => (
          <SinglePost key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Posts;
