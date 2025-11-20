import { DataTypes } from "sequelize";
import { sequelize } from "../database/db.js";

export const Leaderboard = sequelize.define(
  "Leaderboard",
  {
    leaderboard_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    score: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    period_start: {
      type: DataTypes.DATE,
    },
    period_end: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "leaderboards",
    schema: "public",
    timestamps: false,
  }
);
