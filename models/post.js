module.exports = (sequelize, DataTypes) =>{

    return sequelize.define('Post',{

        id:{
            type: DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        title: DataTypes.STRING,
        content: DataTypes.TEXT,
        userId: DataTypes.INTEGER,
    });
};