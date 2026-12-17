import Review from "../models/Review.js";
import Product from "../models/Product.js";

class ReviewController {
  async CreateReview(req, res) {
    try {
      const { productId, rating, text } = req.body;
      const userId = req.user._id;

      if (!productId || !rating || !text) {
        return res.status(400).json({ message: "Заполните все поля" });
      }

      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ message: "Товар не найден" });
      }

      const existing = await Review.findOne({ product: productId, user: userId });
      if (existing) {
        return res.status(400).json({ message: "Вы уже оставляли отзыв" });
      }

      const review = await Review.create({
        product: productId,
        user: userId,
        rating: Number(rating),
        text,
      });

      
      const populatedReview = await review.populate("user", "firstName lastName");

      return res.status(201).json(populatedReview);
    } catch (error) {
      
      return res.status(500).json({ message: "Ошибка при добавлении отзыва: " + error.message });
    }
  }
}

export default new ReviewController();
