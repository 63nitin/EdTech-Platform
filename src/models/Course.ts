import mongoose, {
  Schema,
  Model,
  Types,
  Document,
} from "mongoose";

export interface ICourse extends Document {
  name: string;
  description?: string;
  duration: string;
  fees: number;
  institute: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 200,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },

    duration: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    fees: {
      type: Number,
      required: true,
      min: 0,
    },

    institute: {
      type: Schema.Types.ObjectId,
      ref: "Institute",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index: list all courses for an institute sorted by creation date
CourseSchema.index({ institute: 1, createdAt: -1 });

const Course: Model<ICourse> =
  mongoose.models.Course ||
  mongoose.model<ICourse>("Course", CourseSchema);

export default Course;
