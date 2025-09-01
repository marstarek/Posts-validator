
export const mockPosts: any[] = 
[
    {
        "id": 1,
        "caption": "Carousel OK both.",
        "media": [
            {
                "id": 101,
                "name": "c1-img1.jpg",
                "link": "https://cdn.example.com/c1/img1.jpg",
                "size": 1.2,
                "duration": null
            },
            {
                "id": 102,
                "name": "c1-img2.png",
                "link": "https://cdn.example.com/c1/img2.png",
                "size": 3.4,
                "duration": null
            },
            {
                "id": 103,
                "name": "c1-clip.mp4",
                "link": "https://cdn.example.com/c1/clip.mp4",
                "size": 20,
                "duration": 25
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "carousel"
    },
    {
        "id": 2,
        "caption": "Carousel IG pass, FB fail (image size).",
        "media": [
            {
                "id": 104,
                "name": "c2-img1.jpg",
                "link": "https://cdn.example.com/c2/img1.jpg",
                "size": 9.5,
                "duration": null
            },
            {
                "id": 105,
                "name": "c2-img2.jpg",
                "link": "https://cdn.example.com/c2/img2.jpg",
                "size": 1,
                "duration": null
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "carousel"
    },
    {
        "id": 3,
        "caption": "Carousel fail count.",
        "media": [
            {
                "id": 106,
                "name": "c3-img1.jpg",
                "link": "https://cdn.example.com/c3/img1.jpg",
                "size": 2,
                "duration": null
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "carousel"
    },
    {
        "id": 4,
        "caption": "Carousel image too large for both.",
        "media": [
            {
                "id": 107,
                "name": "c4-img1.jpg",
                "link": "https://cdn.example.com/c4/img1.jpg",
                "size": 12,
                "duration": null
            },
            {
                "id": 108,
                "name": "c4-img2.jpg",
                "link": "https://cdn.example.com/c4/img2.jpg",
                "size": 1,
                "duration": null
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "carousel"
    },
    {
        "id": 5,
        "caption": "Hi there",
        "media": [],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "only_text"
    },
    {
        "id": 6,
        "caption": "12345678901",
        "media": [],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "only_text"
    },
    {
        "id": 7,
        "caption": "This caption is definitely longer than twenty-five characters.",
        "media": [],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "only_text"
    },
    {
        "id": 8,
        "caption": "Reel OK both.",
        "media": [
            {
                "id": 201,
                "name": "r1.mp4",
                "link": "https://cdn.example.com/r1.mp4",
                "size": 25,
                "duration": 30
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "reel"
    },
    {
        "id": 9,
        "caption": "Reel IG pass, FB fail (duration).",
        "media": [
            {
                "id": 202,
                "name": "r2.mp4",
                "link": "https://cdn.example.com/r2.mp4",
                "size": 20,
                "duration": 120
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "reel"
    },
    {
        "id": 10,
        "caption": "Reel FB pass, IG fail (size).",
        "media": [
            {
                "id": 203,
                "name": "r3.mp4",
                "link": "https://cdn.example.com/r3.mp4",
                "size": 450,
                "duration": 40
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "reel"
    },
    {
        "id": 11,
        "caption": "Reel invalid format & duration.",
        "media": [
            {
                "id": 204,
                "name": "r4.mov",
                "link": "https://cdn.example.com/r4.mov",
                "size": 50,
                "duration": 2
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "reel"
    },
    {
        "id": 12,
        "caption": "Story image size edge.",
        "media": [
            {
                "id": 301,
                "name": "s1.jpg",
                "link": "https://cdn.example.com/s1.jpg",
                "size": 2.4,
                "duration": null
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "story"
    },
    {
        "id": 13,
        "caption": "Story video OK.",
        "media": [
            {
                "id": 302,
                "name": "s2.mp4",
                "link": "https://cdn.example.com/s2.mp4",
                "size": 5,
                "duration": 12
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "story"
    },
    {
        "id": 14,
        "caption": "Story video IG pass, FB fail (min duration).",
        "media": [
            {
                "id": 303,
                "name": "s3.mp4",
                "link": "https://cdn.example.com/s3.mp4",
                "size": 4,
                "duration": 8
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "story"
    },
    {
        "id": 15,
        "caption": "Story wrong count.",
        "media": [
            {
                "id": 304,
                "name": "s4.jpg",
                "link": "https://cdn.example.com/s4.jpg",
                "size": 1,
                "duration": null
            },
            {
                "id": 305,
                "name": "s4b.jpg",
                "link": "https://cdn.example.com/s4b.jpg",
                "size": 1,
                "duration": null
            }
        ],
        "platforms": [
            "facebook",
            "instagram"
        ],
        "type": "story"
    }
]
