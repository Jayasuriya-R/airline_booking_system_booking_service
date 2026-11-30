const UserRepository = require('../repositories/user-repository')
const { StatusCodes } = require('http-status-codes')
const AppError = require('../utils/errors/app-error')
const hashPassword = require('../utils/helper/hashPwd')
const userRepository = new UserRepository()
const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/token');


async function createUser(data){
    try{
        const exisitngUser = await userRepository.getUserByEmail(data.email)
        if(exisitngUser){
            throw new AppError('User already exists',StatusCodes.BAD_REQUEST)
        }
        const hashedPassword = await hashPassword(data.password)
        const user = await userRepository.createUser({
            ...data,
            password: hashedPassword
        })
        return user
    }catch(error){
        if (error instanceof AppError) {
            throw error
        }
        if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
            const explanation = error.errors.map(err => err.message)
            throw new AppError(explanation, StatusCodes.BAD_REQUEST)
        }
        throw new AppError('Cannot Create a new User', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}


async function loginUser(email,password){
  try{
    const user = await userRepository.getUserByEmail(email)
    if(!user){
      throw new AppError('Invalid email or password',StatusCodes.NOT_FOUND)
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', StatusCodes.UNAUTHORIZED);
    }
    const token = generateToken({id:user.id,email:user.email})
    return {
        token,
        user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
        }
    }
  }catch(error){
    if (error instanceof AppError) {
      throw error
  }
}
}

async function getUser(id){
    try{
        const user = await userRepository.get(id)
        return {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
        }
    }catch(error){
        if (error instanceof AppError) {
            throw error
        }
        throw new AppError('Cannot fetch user', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createUser,
    loginUser,
    getUser
}