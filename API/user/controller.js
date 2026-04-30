const service = require('./service');


exports.register = async (req, res) => {
    try {
      const user = await service.register(req.body);
      res.json(user);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };


  exports.login = async (req, res) => {
    try {
      const data = await service.login(req.body);
      res.json(data);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };