const { User } = require('../../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


exports.register = async (data)=>{

    const hash = await bcrypt.hash(data.password,10)

    return await User.create({

        name:data.name,
        email:data.email,
        password:hash,
    });
};


exports.login = async (data)=>{
    const user = await User.findOne({where:{email:data.email}})
    if (!user) throw new Error('User not found');

    const match = await bcrypt.compare(data.password,user.password);

    if (!match) throw new Error('Invalid password');

    const token = jwt.sign(
        {id:user.id,email:user.email},
        process.env.JWT_SECRET
    );
    return { user, token };
}