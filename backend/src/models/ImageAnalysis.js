import mongoose from 'mongoose';

const imageAnalysisSchema = new mongoose.Schema(
  {
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
      index: true,
    },
    imageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ItemImage',
      required: true,
      unique: true,
    },
    detectedCategory: {
      type: String,
      default: null,
    },
    detectedBrand: {
      type: String,
      default: null,
    },
    primaryColors: {
      type: [String],
      default: [],
    },
    distinctiveFeatures: {
      type: [String],
      default: [],
    },
    visibleText: {
      type: String,
      default: null,
    },
    conditionAssessment: {
      type: String,
      default: null,
    },
    aiSummary: {
      type: String,
      default: null,
    },
    rawStructuredOutput: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    confidenceScore: {
      type: Number,
      min: 0,
      max: 1,
      default: null,
    },
    modelUsed: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    collection: 'image_analysis',
  }
);

export const ImageAnalysis = mongoose.model('ImageAnalysis', imageAnalysisSchema);
