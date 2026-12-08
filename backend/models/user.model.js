const { DataTypes, literal } = require('sequelize');

function defineUserModel(sequelize) {
  return sequelize.define('User', {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: literal('gen_random_uuid()') },
    name: { type: DataTypes.TEXT, allowNull: false },
    email: { type: DataTypes.TEXT, allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING(60), allowNull: false, field: 'password_hash' },
  }, {
    tableName: 'users',
    timestamps: false,
  });
}

module.exports = { defineUserModel };
