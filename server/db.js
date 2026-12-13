import { Sequelize, DataTypes } from "sequelize";

export const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL)
  : new Sequelize({
      dialect: "sqlite",
      storage: process.env.DB_PATH || "runs.db",
      logging: false,
    });

export const User = sequelize.define(
  "User",
  {
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
  },
  { tableName: "users", timestamps: false }
);

export const Run = sequelize.define(
  "Run",
  {
    title: { type: DataTypes.STRING, allowNull: false },
    courtName: { type: DataTypes.STRING, allowNull: false },
    gameDate: { type: DataTypes.STRING, allowNull: false },
    gameTime: { type: DataTypes.STRING, allowNull: false },
    skillTier: { type: DataTypes.STRING, allowNull: false },
    maxPlayers: { type: DataTypes.INTEGER, allowNull: false },
  },
  { tableName: "runs", timestamps: false }
);

export const Rsvp = sequelize.define(
  "Rsvp",
  {
    status: { type: DataTypes.STRING, allowNull: false }, // "going" or "waitlist"
  },
  { tableName: "rsvps", timestamps: false }
);

// Associations
User.hasMany(Run, { foreignKey: "hostId", as: "hostedRuns" });
Run.belongsTo(User, { foreignKey: "hostId", as: "host" });

Run.hasMany(Rsvp, { foreignKey: "runId", as: "rsvps" });
Rsvp.belongsTo(Run, { foreignKey: "runId" });
Rsvp.belongsTo(User, { foreignKey: "userId", as: "player" });