const { DataTypes, literal } = require('sequelize');

const READING_SLOTS = [
  'Morning (fasting)',
  'After breakfast',
  'After lunch',
  'After dinner',
];
const READING_SLOT_CONSTRAINT = 'readings_user_id_date_slot_unique';

function defineReadingModel(sequelize) {
  return sequelize.define('Reading', {
    id: { type: DataTypes.UUID, primaryKey: true, defaultValue: literal('gen_random_uuid()') },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'user_id',
      references: { model: 'users', key: 'id' },
      onDelete: 'RESTRICT',
    },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    slot: { type: DataTypes.ENUM(...READING_SLOTS), allowNull: false },
    value: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { isInt: true, min: 40, max: 600 },
    },
  }, {
    tableName: 'readings',
    timestamps: false,
    indexes: [{ name: READING_SLOT_CONSTRAINT, unique: true, fields: ['user_id', 'date', 'slot'] }],
  });
}

module.exports = { defineReadingModel, READING_SLOTS, READING_SLOT_CONSTRAINT };
