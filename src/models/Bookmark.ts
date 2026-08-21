import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IBookmark extends Document {
  user: Types.ObjectId;
  institute: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BookmarkSchema = new Schema<IBookmark>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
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

// A user can bookmark an institute only once
BookmarkSchema.index({ user: 1, institute: 1 }, { unique: true });

if (mongoose.models.Bookmark) {
  mongoose.deleteModel("Bookmark");
}

const Bookmark: Model<IBookmark> =
  mongoose.models.Bookmark ||
  mongoose.model<IBookmark>("Bookmark", BookmarkSchema);

export default Bookmark;
