import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim:true
    },

    password: {
        type: String,
        required: true,
        minLengh: 6,
    },

    first_name: {
        type: String,
        required: true,
        trim:true

    }
},
{
    timestamps: true
}
)

const user = mongoose.model('User', UserSchema)

export default user