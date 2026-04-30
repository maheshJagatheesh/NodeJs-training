const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const db ={}
db.Sequelize = Sequelize;
db.sequelize = sequelize;


db.User = require('./user')(sequelize, Sequelize);
db.Post = require('./post')(sequelize, Sequelize);

// Relationships
db.User.hasMany(db.Post, { foreignKey: 'userId' });
db.Post.belongsTo(db.User, { foreignKey: 'userId' });

module.exports = db;