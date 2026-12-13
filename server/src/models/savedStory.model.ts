import { model, Schema, Types } from 'mongoose';

interface SavedStorySource {
  name: string;
}

export interface SavedStoryDocument {
  userId: Types.ObjectId;
  source: SavedStorySource;
  author: string;
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: Date;
}

const sourceSchema = new Schema<SavedStorySource>(
  {
    name: { type: String, default: '' },
  },
  { _id: false }
);

const savedStorySchema = new Schema<SavedStoryDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    source: {
      type: sourceSchema,
      required: true,
    },
    author: { type: String, default: '', maxlength: 500 },
    title: { type: String, required: true, maxlength: 1000 },
    description: { type: String, default: '', maxlength: 10000 },
    url: { type: String, required: true, maxlength: 2048 },
    urlToImage: { type: String, default: '', maxlength: 2048 },
    publishedAt: { type: Date, required: true },
  },
  { timestamps: true }
);

savedStorySchema.index({ userId: 1, url: 1 }, { unique: true });
savedStorySchema.index({ userId: 1, createdAt: -1 });

const SavedStoryModel = model<SavedStoryDocument>(
  'SavedStory',
  savedStorySchema
);

export default SavedStoryModel;
