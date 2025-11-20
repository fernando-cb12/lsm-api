import { User } from "./User.js";
import { Leaderboard } from "./Leaderboard.js";
import { Lesson } from "./Lesson.js";
import { Topic } from "./Topic.js";
import { Question } from "./Question.js";
import { Progress } from "./progress.js";

/* USERS */
User.hasMany(Leaderboard, { foreignKey: "user_id" });
Leaderboard.belongsTo(User, { foreignKey: "user_id" });

User.hasMany(Progress, { foreignKey: "user_id" });
Progress.belongsTo(User, { foreignKey: "user_id" });

/* TOPICS → LESSONS */
Topic.hasMany(Lesson, { foreignKey: "topic_id" });
Lesson.belongsTo(Topic, { foreignKey: "topic_id" });

/* LESSONS → QUESTIONS */
Lesson.hasMany(Question, { foreignKey: "lesson_id" });
Question.belongsTo(Lesson, { foreignKey: "lesson_id" });

/* LESSONS → PROGRESS */
Lesson.hasMany(Progress, { foreignKey: "lesson_id" });
Progress.belongsTo(Lesson, { foreignKey: "lesson_id" });
