import mongoose from 'mongoose';

const itemImageSchema = new mongoose.Schema(
  {
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
      index: true,
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    bucketName: {
      type: String,
      default: 'item_images',
      required: true,
    },
    gridfsFileId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      unique: true,
    },
    originalFilename: {
      type: String,
      required: true,
      trim: true,
    },
    mimeType: {
      type: String,
      enum: ['image/jpeg', 'image/png', 'image/webp'],
      required: true,
    },
    fileSizeBytes: {
      type: Number,
      required: true,
      min: 1,
      max: 5242880,
    },
    isPrimary: {
      type: Boolean,
      default: false,
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    collection: 'item_images',
  }
);

export const ItemImage = mongoose.model('ItemImage', itemImageSchema);
