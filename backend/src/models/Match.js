import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema(
  {
    lostItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
      index: true,
    },
    foundItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
      index: true,
    },
    overallScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    visualScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    semanticScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    locationScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    temporalScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    explanation: {
      type: String,
      required: true,
      trim: true,
    },
    matchingSignals: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    status: {
      type: String,
      enum: [
        'pending',
        'notified',
        'verification_in_progress',
        'verified',
        'rejected',
        'disputed',
        'recovered',
        'needs_admin_review',
      ],
      default: 'pending',
      required: true,
      index: true,
    },
    requiresHumanReview: {
      type: Boolean,
      default: false,
      required: true,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'matches',
  }
);

matchSchema.index({ lostItemId: 1, foundItemId: 1 }, { unique: true });
matchSchema.index({ overallScore: -1 });

export const Match = mongoose.model('Match', matchSchema);
