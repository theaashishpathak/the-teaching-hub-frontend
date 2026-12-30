export type GoogleReview = {
  id: string;
  author: string;
  rating: number;
  relativeTime: string;
  quote: string;
};

export const googleReviewsSummary = {
  rating: 4.8,
  totalReviews: 43,
  mapsUrl:
    "https://www.google.com/maps/place/The+Teaching+Hub/@28.6152408,77.3477562,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce5ea52533899:0xc27413fe490442df!8m2!3d28.6152408!4d77.3477562!16s%2Fg%2F11ghzmjnsy",
  sourceLabel: "Verified public reviews on Google Maps",
};

export const googleReviews: GoogleReview[] = [
  {
    id: "adarsh-tiwari",
    author: "Adarsh Tiwari",
    rating: 5,
    relativeTime: "Google Review",
    quote:
      "One of the best coaching institutes I've ever been to. Best teachers and environment you will ever find in such a decent fees. Already 3 years studying there and still counting.",
  },
  {
    id: "rohan-bisht",
    author: "Rohan Bisht",
    rating: 5,
    relativeTime: "Google Review",
    quote:
      "Best coaching I have ever seen in my whole school life. All the teachers are well educated and experienced. They provide extra classes and notes to make us perfect.",
  },
  {
    id: "palak-tiwari",
    author: "Palak Tiwari",
    rating: 5,
    relativeTime: "Google Review",
    quote:
      "It's one of the best coaching in Khora. The teachers are very supportive. If you are looking for a coaching with best teachers and best fees, you can definitely choose this.",
  },
  {
    id: "vivek-tiwari",
    author: "Vivek Tiwari",
    rating: 5,
    relativeTime: "Google Review",
    quote:
      "One of the best coaching centres in entire Khora. Every teacher is well educated and well experienced in teaching.",
  },
  {
    id: "arjun-chauhan",
    author: "Arjun Chauhan",
    rating: 5,
    relativeTime: "Google Review",
    quote:
      "In my opinion, The Teaching Hub is one of the best coaching centres in Khora Colony. Every teacher in TTH is well educated and experienced.",
  },
  {
    id: "sumit-yadav",
    author: "Sumit Yadav",
    rating: 5,
    relativeTime: "Google Review",
    quote:
      "This is a very good coaching center. They have great teachers, a very supportive environment, and provide quality education.",
  },
];
