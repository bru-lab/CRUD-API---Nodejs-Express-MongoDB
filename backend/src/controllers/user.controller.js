
import generateToken from "../lib/utils.js"
import User from "../models/user.model.js"
import bcrypt from 'bcrypt'


export const createUser = async (req, res) => {
    const { email, password, first_name } = req.body

    try {
        if (!email || !password || !first_name) {
            res.status(404).send({ message: "All fields are required!" })
            return;
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" })
        }

        const existingUser = await User.findOne({ email })

        if (existingUser) return res.status(400).json({ message: "Email already exists" })

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)


        const newUser = new User({ email, password: hashedPassword, first_name })
        if (newUser) {
            await newUser.save()

            generateToken(newUser._id, res)

            res.status(201).send({
                _id: newUser._id,
                first_name: newUser.first_name,
                email: newUser.email
            })
        }


    } catch (error) {
        console.log("Could not create user", error)
    }

}

export const getUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 })
        res.json(users)
    } catch (error) {
        res.status(500).json({ message: "Error in getUsers" })
    }


}

export const getUserById = async (req, res) => {
    try {


        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);

    } catch (error) {
        console.log("Failed to get user by id:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const updateUser = async (req, res) => {

    try {

        if(Object.keys(req.body).length === 0){
            return res.status(400).json({message: "No data provided for update"})
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }


        res.status(200).json({message:"User updated successfully: ",updatedUser});

    } catch (error) {
        res.status(500).json({ message:"Internal Server Error: ", error });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully!" })
    } catch (error) {
        console.log("Failed to delete user", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}
