const { Post, User } = require("../models");

exports.getPosts = async (req, res, next) => {
  try {
    const posts = await Post.findAll({
      include: [{ model: User, as: "author", attributes: ["id", "name", "email"] }],
      order: [["createdAt", "DESC"]],
    });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

exports.getPostById = async (req, res, next) => {
  try {
    const post = await Post.findByPk(Number(req.params.id), {
      include: [{ model: User, as: "author", attributes: ["id", "name", "email"] }],
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    next(error);
  }
};

exports.createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const post = await Post.create({
      title,
      content,
      authorId: req.userId,
    });

    const loadedPost = await Post.findByPk(post.id, {
      include: [{ model: User, as: "author", attributes: ["id", "name", "email"] }],
    });

    res.status(201).json(loadedPost);
  } catch (error) {
    next(error);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const postId = Number(req.params.id);
    const { title, content } = req.body;

    const existingPost = await Post.findByPk(postId);
    if (!existingPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (existingPost.authorId !== req.userId) {
      return res.status(403).json({ message: "You can only edit your own posts" });
    }

    await existingPost.update({ title, content });

    const updatedPost = await Post.findByPk(postId, {
      include: [{ model: User, as: "author", attributes: ["id", "name", "email"] }],
    });

    res.json(updatedPost);
  } catch (error) {
    next(error);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const postId = Number(req.params.id);
    const existingPost = await Post.findByPk(postId);

    if (!existingPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (existingPost.authorId !== req.userId) {
      return res.status(403).json({ message: "You can only delete your own posts" });
    }

    await existingPost.destroy();
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    next(error);
  }
};
