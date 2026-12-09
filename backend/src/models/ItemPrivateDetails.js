import mongoose from 'mongoose';

const itemPrivateDetailsSchema = new mongoose.Schema(
  {
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
      unique: true,
    },
    reporterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    confidentialNotes: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 3000,
    },
    hiddenIdentifiers: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
    collection: 'item_private_details',
  }
);

export const ItemPrivateDetails = mongoose.model('ItemPrivateDetails', itemPrivateDetailsSchema);
