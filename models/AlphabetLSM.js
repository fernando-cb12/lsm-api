import { DataTypes } from "sequelize";
import { sequelize } from "../database/db.js";

export const AlphabetLSM = sequelize.define(
  "AlphabetLSM",
  {
    letter: {
      type: DataTypes.CHAR,
      primaryKey: true,
      allowNull: false,
    },
    image_url: {
      type: DataTypes.TEXT,
    },
    video_url: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: "alphabet_lsm",
    schema: "public",
    timestamps: false,
  }
);
