
const userService = require('../Services/userService')

const jwtProvider = require('../Config/jwtProvider')
const bcrypt = require('bcrypt')

const register = async (req, res) => {
    try {
        const user = await userService.createUser(req.body);

        const jwt = jwtProvider.generateToken(user._id);

        return res.status(200).send({
            jwt,
            user, // ✅ Include user in response 
            message: 'User registered successfully'
        });

    } catch (error) {
        return res.status(500).send({ error: error.message });
    }
};






const login = async (req, res) => {

    const { password, email } = req.body;

    try {

        const user = await userService.findUserByEmail(email);

        if (!user) {
            return res.status(404).send({ message: 'User Not Found With Email :', email })
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).send({ message: 'Invalid Password' });
        }

        const jwt = jwtProvider.generateToken(user._id);


        return res.status(200).send({ jwt, message: 'Login Success' });

    } catch (error) {
        return res.status(500).send({ error: error.message });

    }
}



module.exports = { register, login }