const prisma = require("../config/db");

exports.getPosts = async (req, res, next) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: "desc" }
    });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

exports.getPostById = async (req, res, next) => {
  try {
    const post = await prisma.post.findUnique({
      where: { id: Number(req.params.id) },
      include: { author: { select: { id: true, name: true, email: true } } }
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

    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId: req.user.id
      },
      include: { author: { select: { id: true, name: true, email: true } } }
    });

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const postId = Number(req.params.id);
    const { title, content } = req.body;

    const existingPost = await prisma.post.findUnique({ where: { id: postId } });
    if (!existingPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (existingPost.authorId !== req.user.id) {
      return res.status(403).json({ message: "You can only edit your own posts" });
    }

    const post = await prisma.post.update({
      where: { id: postId },
      data: { title, content },
      include: { author: { select: { id: true, name: true, email: true } } }
    });

    res.json(post);
  } catch (error) {
    next(error);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const postId = Number(req.params.id);
    const existingPost = await prisma.post.findUnique({ where: { id: postId } });

    if (!existingPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (existingPost.authorId !== req.user.id) {
      return res.status(403).json({ message: "You can only delete your own posts" });
    }

    await prisma.post.delete({ where: { id: postId } });
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    next(error);
  }
};
