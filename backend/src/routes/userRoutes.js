import express from 'express'
import { createUser, deleteUser, getUserById, getUsers, updateUser } from '../controllers/user.controller.js'

const userRoute = express.Router()

userRoute.post('/', createUser)
userRoute.get('/', getUsers)
userRoute.get('/:id', getUserById)
userRoute.patch('/:id', updateUser)
userRoute.delete('/:id', deleteUser)

export default userRoute