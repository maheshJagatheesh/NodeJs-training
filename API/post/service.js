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

exports.updatePost = async (postId, data, userId) => {
  const post = await Post.findByPk(postId);
  if (!post) throw new Error('Post not found');
  if (post.userId !== userId) throw new Error('Unauthorized');

  await post.update({
    title: data.title ?? post.title,
    content: data.content ?? post.content,
  });

  return post;
};

exports.deletePost = async (postId, userId) => {
  const post = await Post.findByPk(postId);
  if (!post) throw new Error('Post not found');
  if (post.userId !== userId) throw new Error('Unauthorized');

  await post.destroy();
  return { message: 'Post deleted successfully' };
};