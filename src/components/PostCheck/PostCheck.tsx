import {
  
  validateCarousel,
  validateOnlyText,
  validateReel,
  validateStory,
} from "@/lib/postsHelpers";
import { useEffect, useState } from "react";

interface postProps {
  post: any;
}

const PostCheck = ({ post }: postProps) => {
  const [results, setResults] = useState<Record<string, any>>({});

  const checkPostValidation = (post: any, platform: string) => {
    let result: any;

    switch (post.type) {
      case "carousel":
        result = validateCarousel(post, platform);
        break;
      case "reel":
        result = validateReel(post, platform);
        break;
      case "only_text":
        result = validateOnlyText(post, platform);
        break;
      case "story":
        result = validateStory(post, platform);
        break;
      default:
        result = { valid: false, errors: [`Unknown post type`] };
        break;
    }

    return result;
  };

  const checkPostTargetPlatform = (post: any) => {
    const platformsList = ["facebook", "instagram"];
    const validationResults: any = {};

    if (post?.platforms?.length === 0) {
      console.log("valid for all platforms (skipped for now)");
    } else if (post.platforms) {
      const matchedPlatform = post.platforms.some((platform: string) =>
        platformsList.includes(platform)
      );
      if (matchedPlatform) {
        for (let i = 0; i < post.platforms.length; i++) {
          validationResults[post.platforms[i]] = checkPostValidation(post, post.platforms[i]);
        }
      }
    }

    setResults(validationResults);
  };

  useEffect(() => {
    checkPostTargetPlatform(post);
  }, [post]);

  return (
    <div className="w-60 h-auto border border-gray-300 rounded-md p-4 m-2 shadow-sm ">
      <h2 className="text-lg font-semibold mb-2">{post.id}</h2>

      {Object.entries(results).map(([platform, result]: any) => (
        <div key={platform} className="mb-3">
          <h3 className="font-semibold text-lg text-blue-600 ">
            {platform}
          </h3>

          {result.valid ? (
            <p className="text-green-600"> Valid</p>
          ) : (
            <ul className="text-red-600 list-disc list-inside">
              {result.errors.map((err: string, idx: number) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default PostCheck;