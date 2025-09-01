export const ValidationRules:any = {
  "facebook": {
    "carousel": {
      minMedia: 2,
      maxMedia: 10,
      maxImageSizeMB: 8,
    },
    "only_text": {
      maxCaptionLength: 25,
      noMedia: true,
    },
    "reel": {
      maxVideoSizeMB: 1000,
      minDurationSec: 3,
      maxDurationSec: 90,
    },
    "story": {
      exactMediaCount: 1    },
  },
"instagram": {
    "carousel": {
      minMedia: 2,
      maxMedia: 10,
      maxImageSizeMB: 10,
    },
    "only_text": {
      maxCaptionLength: 10,
      noMedia: true,
    },
    "reel": {
      maxVideoSizeMB: 300,
      minDurationSec: 3,
      maxDurationSec: 900,
    },
    "story": {
      exactMediaCount: 1    },
  },
};