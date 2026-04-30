const service = require('./service');

exports.create = async (req, res) => {
  const post = await service.createPost(req.body, req.user.id);
  res.json(post);
};

exports.getAll = async (req, res) => {
  const posts = await service.getPosts();
  res.json(posts);
};

exports.update = async (req, res) => {
  try {
    const post = await service.updatePost(req.params.id, req.body, req.user.id);
    res.json(post);
  } catch (err) {
    res.status(err.message === 'Unauthorized' ? 403 : 404).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const result = await service.deletePost(req.params.id, req.user.id);
    res.json(result);
  } catch (err) {
    res.status(err.message === 'Unauthorized' ? 403 : 404).json({ message: err.message });
  }
};