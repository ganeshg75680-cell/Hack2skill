import mongoose from 'mongoose';

const verificationAnswerSchema = new mongoose.Schema(
  {
    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Match',
      required: true,
      index: true,
    },
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'VerificationQuestion',
      required: true,
    },
    claimantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    answerText: {
      type: String,
      required: true,
      trim: true,
    },
    isCorrect: {
      type: Boolean,
      default: null,
    },
    aiConfidence: {
      type: Number,
      min: 0,
      max: 1,
      default: null,
    },
    aiEvaluationNotes: {
      type: String,
      default: null,
    },
    evaluationStatus: {
      type: String,
      enum: ['pending', 'passed', 'failed', 'uncertain', 'admin_overridden'],
      default: 'pending',
      required: true,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    collection: 'verification_answers',
  }
);

verificationAnswerSchema.index({ questionId: 1, claimantId: 1 }, { unique: true });

export const VerificationAnswer = mongoose.model('VerificationAnswer', verificationAnswerSchema);
