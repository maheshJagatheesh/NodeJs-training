const service = require('./service');

exports.create = async (req, res) => {
  const post = await service.createPost(req.body, req.user.id);
  res.json(post);
};

exports.getAll = async (req, res) => {
  const posts = await service.getPosts();
  res.json(posts);
};