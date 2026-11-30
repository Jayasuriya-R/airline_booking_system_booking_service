const {UserService} = require('../services');
const { StatusCodes } = require('http-status-codes');
const { SuccessResponse, ErrorResponse } = require('../utils/common');
async function createUser(req,res){
    const data = req.body;
    try{
      const response = await UserService.createUser(data)
      return res
        .status(StatusCodes.CREATED)
        .json(SuccessResponse('Successfully created User', response))
   } catch (error) {
     return res
       .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
       .json(ErrorResponse('Something went wrong while creating User', error))
   }
}
async function loginUser(req,res){
  const {email,password} = req.body;  
  try{
    const response = await UserService.loginUser(email,password)
    return res
      .status(StatusCodes.OK)
      .json(SuccessResponse('Successfully logged in', response))
  } catch (error) {
    return res
      .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
      .json(ErrorResponse('Something went wrong while logging in', error))
  } 
}

async function getUser(req,res){
    const { id } = req.params;
    try{
        const response = await UserService.getUser(id)
        return res
            .status(StatusCodes.OK)
            .json(SuccessResponse('Successfully fetched user', response))
    } catch (error) {
        return res
            .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
            .json(ErrorResponse('Something went wrong while fetching user', error))
    }
}

module.exports = {
    createUser,
    loginUser,
    getUser
}