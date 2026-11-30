'use strict';
const {
  Model
} = require('sequelize');

const { BOOKING_STATUS } = require('../utils/constant');
const { BOOKED, CANCELLED, INITIATED, PENDING } = BOOKING_STATUS;
module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
  Booking.belongsTo(models.User, {
    foreignKey: 'userId',
    as: 'user'
  });
}
  }
  Booking.init({
    flightId: {type:DataTypes.INTEGER,allowNull:false},
    userId: {
  type: DataTypes.INTEGER,
  allowNull: false,
  references: {
    model: 'Users',
    key: 'id'
  },
  onUpdate: 'CASCADE',
  onDelete: 'RESTRICT'
},
    status: {type:DataTypes.ENUM,allowNull:false,values:[BOOKED,CANCELLED,INITIATED,PENDING],defaultValue:INITIATED},
    noOfSeats:{type:DataTypes.INTEGER,allowNull:false,defaultValue:1},
    totalCost: {type:DataTypes.INTEGER,allowNull:false}
  }, {
    sequelize,
    modelName: 'Booking',
  });
  return Booking;
};