import { Model, DataTypes } from 'sequelize';
import sequelize from '../utils/database.js'; 

class Messages extends Model {}

Messages.init({
  message: DataTypes.STRING
}, {
  sequelize,
  modelName: 'Message',
  tableName: 'Messages', 
  timestamps: false,
});

export default Messages;