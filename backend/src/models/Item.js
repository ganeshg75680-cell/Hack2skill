import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    reporterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    reportType: {
      type: String,
      enum: ['lost', 'found'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 160,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 3000,
    },
    category: {
      type: String,
      enum: [
        'electronics',
        'wallet_bag',
        'keys',
        'documents_id',
        'accessories',
        'clothing',
        'books_stationery',
        'other',
      ],
      required: true,
      index: true,
    },
    brand: {
      type: String,
      trim: true,
      maxlength: 80,
      default: null,
    },
    color: {
      type: String,
      trim: true,
      maxlength: 60,
      default: null,
    },
    locationName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    latitude: {
      type: Number,
      min: -90,
      max: 90,
      default: null,
    },
    longitude: {
      type: Number,
      min: -180,
      max: 180,
      default: null,
    },
    eventDate: {
      type: Date,
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: [
        'open',
        'under_review',
        'matched',
        'verification_pending',
        'recovered',
        'closed',
        'flagged',
      ],
      default: 'open',
      required: true,
    },
    isFlagged: {
      type: Boolean,
      default: false,
      required: true,
    },
    flagReason: {
      type: String,
      trim: true,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'items',
  }
);

itemSchema.index({ reportType: 1, status: 1 });
itemSchema.index({ createdAt: -1 });

export const Item = mongoose.model('Item', itemSchema);
