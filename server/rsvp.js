import { DataTypes } from "sequelize";
import { sequelize } from "./db.js";

export const Rsvp = sequelize.define(
  "Rsvp",
  {
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "going",
    },
  },
  {
    tableName: "rsvps",
    timestamps: false,
  }
);