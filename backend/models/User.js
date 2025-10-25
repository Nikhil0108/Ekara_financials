// // backend/models/User.js
// module.exports = (sequelize, DataTypes) => {
//   const User = sequelize.define('User', {
//     email: { type: DataTypes.STRING, unique: true, allowNull: false },
//     password: { type: DataTypes.STRING, allowNull: false },
//     basicInfo: { type: DataTypes.JSONB },
//     monthlyExpenses: { type: DataTypes.JSONB },
//     familyInfo: { type: DataTypes.JSONB },
//     riskProfile: { type: DataTypes.JSONB },
//     onboardingComplete: { type: DataTypes.BOOLEAN, defaultValue: false },
//   });
//   return User;
// };

// backend/models/User.js
module.exports = (sequelize, DataTypes) => {
  // const User = sequelize.define('User', {
  //   email: {
  //     type: DataTypes.STRING,
  //     unique: true,
  //     allowNull: false,
  //   },
  //   password: {
  //     type: DataTypes.STRING,
  //     allowNull: false,
  //   },
  //   name: {
  //     type: DataTypes.STRING,
  //   },
  // });
const User = sequelize.define('User', {
  email: { type: DataTypes.STRING, unique: true },
  password: DataTypes.STRING,
}, {
  freezeTableName: true    // ⬅ disables pluralization
});
  return User;
};