const CrudRepository = require('./crud-repository')
const { User } = require('../models')

class UserRepository extends CrudRepository {
    constructor() {
        super(User)
    }

    async createUser(data) {
        try {
            const user = await User.create(data);
            return {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email
            };
        } catch (error) {
            logger.error('Something went wrong in the Crud Repo:create');
            throw error;
        }
    }
    async getUserByEmail(email) {
        try {
            const user = await User.findOne({ where: { email: email } })
            return user
        } catch (error) {

            throw error
        }

    }
}

module.exports = UserRepository