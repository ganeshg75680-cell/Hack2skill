import mongoose from 'mongoose';

const verificationQuestionSchema = new mongoose.Schema(
  {
    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Match',
      required: true,
      index: true,
    },
    targetItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
    },
    questionOrder: {
      type: Number,
      required: true,
      min: 1,
    },
    questionText: {
      type: String,
      required: true,
      trim: true,
    },
    questionType: {
      type: String,
      enum: ['open_text', 'multiple_choice', 'yes_no'],
      default: 'open_text',
      required: true,
    },
    options: {
      type: [String],
      default: undefined,
    },
    expectedAnswerCriteria: {
      type: String,
      required: true,
      select: false,
    },
    generatedByAgent: {
      type: String,
      default: 'OwnershipVerificationAgent',
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    collection: 'verification_questions',
  }
);

verificationQuestionSchema.index({ matchId: 1, questionOrder: 1 }, { unique: true });

export const VerificationQuestion = mongoose.model(
  'VerificationQuestion',
  verificationQuestionSchema
);
