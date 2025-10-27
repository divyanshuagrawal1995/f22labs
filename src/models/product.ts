import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.ts";
import Category from "./category.ts";

class Product extends Model {
  public id: number;
  public name: string;
  public categoryId: number;
  public price:number
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
     categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price:{
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  
  },
  {
    sequelize,
    tableName: "products",
    timestamps:true
  }
);
Category.hasMany(Product, {
  sourceKey: "id",
  foreignKey: "categoryId",
  as: "categories", // alias for association
});

Product.belongsTo(Category, {
  targetKey: "id",
  foreignKey: "categoryId",
  as: "categories",
})
export default Product;
