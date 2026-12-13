import { DataTypes } from "sequelize";
import { sequelize } from "./db.js";

export const Run = sequelize.define(
  "Run",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    courtName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gameDate: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gameTime: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    skillLevel: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    maxPlayers: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "runs",
    timestamps: false,
  }
);
