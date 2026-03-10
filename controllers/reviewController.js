import Review from "./models/Review.js";

export const createReview = async (req, res) => {

  const review = await Review.create({
    ...req.body,
    user: req.user.id
  });

  res.json(review);
};

export const getReviews = async (req, res) => {

  const reviews = await Review.find()
    .populate("user")
    .populate("restaurant");

  res.json(reviews);
};