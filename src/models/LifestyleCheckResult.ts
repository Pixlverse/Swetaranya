import { Schema, type InferSchemaType, Types } from "mongoose";
import { model } from "./_util";

const LifestyleCheckResultSchema = new Schema(
  {
    mode: { type: String, enum: ["quick", "full"] },
    /** Each question as it was asked, with the answer chosen, so a record still reads correctly if the wording changes. */
    answers: [{ _id: false, area: String, question: String, answer: String }],
    /** Score per area, keyed by area name ("Sleep & rest" …), 0–100, higher is steadier. */
    areaScores: { type: Schema.Types.Mixed },
    overallPercentage: { type: Number, min: 0, max: 100 },
    grade: String,
    band: String,
    symptoms: [String],
    age: String,
    focus: String,
    name: { type: String, trim: true },
    note: { type: String, trim: true },
    contactEmail: { type: String, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    followUpRequested: { type: Boolean, default: false },
    followedUp: { type: Boolean, default: false },
    followedUpAt: Date,
    /** Results from the earlier eight-question check. */
    responses: { type: Schema.Types.Mixed },
    scorePercentages: { type: Schema.Types.Mixed },
  },
  { timestamps: { createdAt: true, updatedAt: true } },
);

export type LifestyleCheckResultDoc = InferSchemaType<typeof LifestyleCheckResultSchema> & {
  _id: Types.ObjectId;
  createdAt: Date;
};
export const LifestyleCheckResult = model("LifestyleCheckResult", LifestyleCheckResultSchema);
