import mongoose from "mongoose";

const QualificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, enum: ["Mr.", "Ms.", "Mrs.", "Dr.", "Mx.", "Prof."] },
    firstname: { type: String, required: true },
    lastname:  { type: String, required: true },
    email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
    completion:{ type: Date,   required: true },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Qualification", QualificationSchema);
