import { DataTypes } from "sequelize";
import { sequelize } from "../database/db.js";

export const Lesson = sequelize.define(
  "Lesson",
  {
    lesson_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    topic_id: {
      type: DataTypes.BIGINT,
      allowNull: true,
    },
    video_url: {
      type: DataTypes.TEXT,
    },
    level: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
  },
  {
    tableName: "lessons",
    schema: "public",
    timestamps: false,
  }
);
