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
    location: {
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
    minAge: {
      type: DataTypes.INTEGER,
      allowNull: true,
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

export const User = sequelize.define(
  "User",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    skillLevel: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "users",
    timestamps: false,
  }
);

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