import { DataTypes } from "sequelize";
import { sequelize } from "../database/db.js";

export const Progress = sequelize.define(
  "Progress",
  {
    progress_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.UUID,
    },
    lesson_id: {
      type: DataTypes.BIGINT,
    },
    is_completed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    score: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    completion_date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "progress",
    schema: "public",
    timestamps: false,
  }
);
