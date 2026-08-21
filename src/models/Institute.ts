import mongoose, {
  Schema,
  Model,
  Types,
  Document,
} from "mongoose";

export type InstituteStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED";

export interface IInstitute extends Document {
  name: string;
  slug: string;
  description: string;

  category: string;

  address: string;
  city: string;
  state: string;
  pincode?: string;

  phone?: string;
  email?: string;
  website?: string;

  images: string[];

  logo?: string;

  rating: number;

  totalReviews: number;

  startingFee: number;

  facilities: string[];

  owner: Types.ObjectId;

  status: InstituteStatus;

  isVerified: boolean;
  verifiedAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}

const InstituteSchema = new Schema<IInstitute>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      minlength: 20,
      maxlength: 5000,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    pincode: {
      type: String,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
    },

    website: {
      type: String,
      trim: true,
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // ADMIN APPROVAL STATUS
    status: {
      type: String,
      enum: [
        "PENDING",
        "APPROVED",
        "REJECTED",
      ],
      default: "PENDING",
      required: true,
      index: true,
    },

    // ADMIN VERIFICATION
    isVerified: {
      type: Boolean,
      default: false,
    },

    verifiedAt: {
      type: Date,
    },

    images: {
  type: [String],
  default: [],
},

facilities: {
  type: [String],
  default: [],
},

logo: {
  type: String,
  trim: true,
},

rating: {
  type: Number,
  default: 0,
  min: 0,
  max: 5,
},

totalReviews: {
  type: Number,
  default: 0,
  min: 0,
},

startingFee: {
  type: Number,
  default: 0,
  min: 0,
},
  },
  {
    timestamps: true,
  }
);

// ---------- INDEXES ----------

// Text index for basic search (name, city, category, description)
InstituteSchema.index(
  {
    name: "text",
    city: "text",
    category: "text",
    description: "text",
  },
  {
    weights: {
      name: 10,
      category: 5,
      city: 5,
      description: 1,
    },
    name: "institute_text_search",
  }
);

// Compound: status + category + city  (listing page filters)
InstituteSchema.index({
  status: 1,
  category: 1,
  city: 1,
});

// Compound: status + rating  (sort by rating)
InstituteSchema.index({
  status: 1,
  rating: -1,
});

// Compound: status + startingFee  (fee range filter / sort)
InstituteSchema.index({
  status: 1,
  startingFee: 1,
});

// Compound: status + createdAt  (newest first default sort)
InstituteSchema.index({
  status: 1,
  createdAt: -1,
});

// Single-field indexes kept for flexibility
InstituteSchema.index({ city: 1, category: 1 });
InstituteSchema.index({ status: 1 });
InstituteSchema.index({ name: 1 });

if (mongoose.models.Institute) {
  mongoose.deleteModel("Institute");
}

const Institute: Model<IInstitute> =
  mongoose.model<IInstitute>(
    "Institute",
    InstituteSchema
  );

export default Institute;