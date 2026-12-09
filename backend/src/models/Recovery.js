import mongoose from 'mongoose';

const recoverySchema = new mongoose.Schema(
  {
    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Match',
      required: true,
      unique: true,
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    finderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: [
        'scheduled',
        'ready_for_pickup',
        'in_transit',
        'handed_over',
        'confirmed_received',
        'disputed',
        'cancelled',
      ],
      default: 'scheduled',
      required: true,
      index: true,
    },
    handoverLocation: {
      type: String,
      trim: true,
      default: null,
    },
    handoverLatitude: {
      type: Number,
      min: -90,
      max: 90,
      default: null,
    },
    handoverLongitude: {
      type: Number,
      min: -180,
      max: 180,
      default: null,
    },
    scheduledAt: {
      type: Date,
      default: null,
    },
    handoverNotes: {
      type: String,
      trim: true,
      default: null,
    },
    ownerConfirmedAt: {
      type: Date,
      default: null,
    },
    finderConfirmedAt: {
      type: Date,
      default: null,
    },
    adminResolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'recoveries',
  }
);

export const Recovery = mongoose.model('Recovery', recoverySchema);
