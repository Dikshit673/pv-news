import { type HydratedDocument, model, Schema } from 'mongoose';

export interface UserDocument {
  email: string;
  passwordHash: string;
}

export type UserRecord = HydratedDocument<UserDocument>;

const userSchema = new Schema<UserDocument>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
  },
  { timestamps: true }
);

const User = model<UserDocument>('User', userSchema);

export default User;
