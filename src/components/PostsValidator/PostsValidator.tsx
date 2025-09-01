import Loading from "@/shared/Loading/Loading";
import { useQuery } from "@tanstack/react-query";
// import axios from "axios";
import PostCheck from "../PostCheck/PostCheck";
import { mockPosts } from "@/data/mockPosts";

const PostsValidator = () => {
  // const getPosts = async () => {
  //   const res = await axios.get(
  //     "backend "
  //   );
  // console.log(res.data)

  //   return res.data;
  // };
const getPosts = async () => {
  return mockPosts;
};

  const {
    isLoading,
    data: postsData,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    select: (data: any) => {
      console.log(data, "posts data");
      return data;
    },
  });
  return (
    <div className="w-full    ">
      {error && <div>Error: {error.message}</div>}
      {isLoading && <Loading></Loading>}
      <div className="w-full h-[90vh] border border-gray-300 rounded-md p-4 flex  flex-wrap  overflow-y-auto justify-center gap-2 ">
      {postsData &&
        postsData.map((post: any) => {
          return <PostCheck key={post.id} post={post}></PostCheck>;
        })}


      </div>
    </div>
  );
};

export default PostsValidator;
