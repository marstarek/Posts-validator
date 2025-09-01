import { ValidationRules } from "@/constants/postsValidationsEnum";

export function getValidationRule(platform: string, postType: string) {
  return ValidationRules[platform]?.[postType];
}
export function validateCarousel(post: any, platform: string) {
  const rule = getValidationRule(platform, "carousel");
  const errors: string[] = [];
  if (post.media.length === 0) {
    errors.push("Media is required");
    return { valid: false, errors };
  }
  if (post.media.length < rule.minMedia || post.media.length > rule.maxMedia) {
    errors.push(
      `Must have at least ${rule.minMedia} and Cannot exceed ${rule.maxMedia} media items`
    );
  }
  post.media.forEach((med: any) => {
    if (med.sizeMB <= 0) {
      errors.push(`Media must have a valid sizeMB > 0`);
    }
    if (med.sizeMB > rule.maxImageSizeMB) {
      errors.push(`Media image exceeds ${rule.maxImageSizeMB} MB`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}
export function validateOnlyText(post: any, platform: string) {
  const rule = getValidationRule(platform, "only_text");
  const errors: string[] = [];

  if (Array.isArray(post.media) && post.media.length > 0) {
    errors.push("Media is not allowed for text-only posts");
  }
  if (!post.caption) {
    errors.push("Caption is required");
  } else if (post.caption.length > rule.maxCaptionLength) {
    errors.push(
      `Caption cannot exceed ${rule.maxCaptionLength} characters for ${platform}`
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
export function validateReel(post: any, platform: string) {
  const rule = getValidationRule(platform, "reel");
  const errors: string[] = [];

  if (post.media.length === 0) {
    errors.push("Media is required");
    return { valid: false, errors };
  }

  post.media.forEach((med: any) => {
     
    if (!med.name?.toLowerCase().endsWith(".mp4") || !med.duration) {
      errors.push(`Media must be in .mp4 format`);
    }
    if (med.sizeMB > rule.maxVideoSizeMB) {
      errors.push(
        `Media exceeds maximum size of ${rule.maxVideoSizeMB} MB for ${platform}`
      );
    }
    if (
      med.durationSec < rule.minDurationSec ||
      med.durationSec > rule.maxDurationSec
    ) {
      errors.push(
        `Media duration must be between ${rule.minDurationSec} and ${rule.maxDurationSec} seconds for ${platform}`
      );
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}
export function validateStory(post: any, platform: string) {
  const rule = getValidationRule(platform, "story"); // might be null, since no extra constraints
  const errors: string[] = [];

  if (post.media.length !== rule.exactMediaCount) {
    errors.push("Story must contain exactly 1 media item ");
    return { valid: false, errors };
  }

  if (
    !post.media[0]?.name?.toLowerCase().endsWith(".mp4") ||
    !post.media[0]?.name.endsWith(".jpg") ||
    !post.media[0]?.name.endsWith(".jpeg") ||
    !post.media[0]?.name.endsWith(".png") ||
    !post.media[0]?.name.endsWith(".gif") ||
    !post.media[0]?.name.endsWith(".webp")
  ) {
    errors.push(`Story media must be an image or a video`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
