import bcrypt from "bcryptjs";
import User from "../model/user.model.js";

export const signUp = async(req, res) => {
    try {

        let { name, email, password } = req.body;

        let salt = await bcrypt.genSalt(10);
        password = await bcrypt.hash(password, salt);

        let user = await User.create({
            name,
            email,
            password
        });

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Internal Server Error"
        });
    }
};


export const signIn = async(req, res) => {
    try {

        let { email, password } = req.body;

        let dbUser = await User.findOne({
            where: { email }
        });

        if (!dbUser)
            return res.status(404).json({
                error: "User not found"
            });

        let status = await bcrypt.compare(password, dbUser.password);

        return status ?
            res.status(200).json({ message: "Login success" }) :
            res.status(401).json({ error: "Invalid password" });

    } catch (err) {
        res.status(500).json({
            error: "Internal Server Error"
        });
    }
};