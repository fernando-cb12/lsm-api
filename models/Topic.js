import { DataTypes } from "sequelize";
import { sequelize } from "../database/db.js";

export const Topic = sequelize.define(
  "Topic",
  {
    topic_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    image_url: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: "topics",
    schema: "public",
    timestamps: false,
  }
);
