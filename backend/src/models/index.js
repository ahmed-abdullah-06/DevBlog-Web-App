const { Sequelize } = require("sequelize");
const userModel = require("./user");
const postModel = require("./post");
const commentModel = require("./comment");

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  protocol: "postgres",
  logging: false,
});

const User = userModel(sequelize);
const Post = postModel(sequelize);
const Comment = commentModel(sequelize);

User.hasMany(Post, { foreignKey: "authorId" });
Post.belongsTo(User, { foreignKey: "authorId", as: "author" });

User.hasMany(Comment, { foreignKey: "authorId" });
Comment.belongsTo(User, { foreignKey: "authorId", as: "author" });

Post.hasMany(Comment, { foreignKey: "postId" });
Comment.belongsTo(Post, { foreignKey: "postId" });

module.exports = {
  sequelize,
  User,
  Post,
  Comment,
};
