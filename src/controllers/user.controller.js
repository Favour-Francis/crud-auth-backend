import { User } from "../models/user.model.js" // importing the User model


const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // basic validation
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are important" })
        }

        // check if user exists already
        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(400).json({ message: "user already exists" })
        }

        // create user
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false,
        })

        res.status(201).json({
            message: "User registerd successfully",
            user: { id: user._id, email: user.email, username: user.username }

        });

    } catch (error) {
        res.status(500).json(
            { messsage: "Internal server error", error: error.message }
        );

    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log('Login attempt:', {
            contentType: req.headers['content-type'],
            bodyHasEmail: !!email,
            bodyHasPassword: !!password,
        })

        const user = await User.findOne({
            email: email.toLowerCase()
        })

        if (!user) {
            console.log('Login lookup: user not found for', email && email.toLowerCase())
            return res.status(404).json({ message: "User not found" })
        }

        const isMatch = await user.comparePassword(password);
        console.log('Password compare result for', user.email, ':', isMatch)
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" })

        res.status(200).json({
            message: "User Logged",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            }
        })

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

const logoutUser = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({
            email: email.toLowerCase()
        })

        if (!user) return res.status(400).json({ message: "User not found" })

        res.status(200).json({ message: "Logout successfully" })

    } catch (error) {
        res.status(500).json({ message: "Internal server error", error })
    }


}

export {
    registerUser,
    loginUser,
    logoutUser
};