import { model, Schema, Types } from 'mongoose';

interface RefreshTokenDocument {
  userId: Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
}

const refreshTokenSchema = new Schema<RefreshTokenDocument>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  tokenHash: {
    type: String,
    required: true,
    unique: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    expires: 0,
  },
});

const RefreshToken = model<RefreshTokenDocument>(
  'RefreshToken',
  refreshTokenSchema
);

export default RefreshToken;
