const { Post } = require('../../models');

exports.createPost = async (data, userId) => {
  return await Post.create({
    title: data.title,
    content: data.content,
    userId,
  });
};

exports.getPosts = async () => {
  return await Post.findAll();
};