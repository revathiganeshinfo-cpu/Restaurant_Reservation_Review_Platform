import Restaurant from "./models/Restaurant.js";

export const createRestaurant = async (req, res) => {

  const restaurant = await Restaurant.create(req.body);

  res.json(restaurant);
};

export const getRestaurants = async (req, res) => {

  const restaurants = await Restaurant.find();

  res.json(restaurants);
};

export const getRestaurant = async (req, res) => {

  const restaurant = await Restaurant.findById(req.params.id);

  res.json(restaurant);
};