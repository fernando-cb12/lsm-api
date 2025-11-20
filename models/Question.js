import { DataTypes } from "sequelize";
import { sequelize } from "../database/db.js";

export const Question = sequelize.define(
  "Question",
  {
    question_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    lesson_id: {
      type: DataTypes.BIGINT,
    },
    question_text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    option_a: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    option_b: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    option_c: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    option_d: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    correct_option: {
      type: DataTypes.CHAR,
      allowNull: false,
      validate: { isIn: [["A", "B", "C", "D"]] },
    },
  },
  {
    tableName: "questions",
    schema: "public",
    timestamps: false,
  }
);
