import Sequelize, { Model } from "sequelize";

class Sale extends Model {
  static init(sequelize) {
    super.init(
      {
        product_id: {
          type: Sequelize.UUID,
          allowNull: false,
          defaultValue: Sequelize.UUIDV4
        },
        user_id: {
          type: Sequelize.UUID,
          allowNull: false,
          defaultValue: Sequelize.UUIDV4
        },
        brand: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        amount: {
          type: Sequelize.INTEGER,
          allowNull: false,
        },
        unit_price: {
          type: Sequelize.DECIMAL(10, 2),
          allowNull: false
        },
        total: {
          type: Sequelize.DECIMAL(10, 2),
          allowNull: false
        },
        category: {
          type: Sequelize.STRING,
          allowNull: false,
        },
      }, 
      {sequelize})
  }
}

export default Sale;