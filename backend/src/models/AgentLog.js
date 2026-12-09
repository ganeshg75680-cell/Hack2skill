import mongoose from 'mongoose';

const agentLogSchema = new mongoose.Schema(
  {
    traceId: {
      type: String,
      required: true,
      index: true,
    },
    agentName: {
      type: String,
      enum: [
        'Orchestrator',
        'ImageIntelligenceAgent',
        'SmartMatchingAgent',
        'OwnershipVerificationAgent',
        'NotificationAgent',
        'RecoveryCoordinationAgent',
        'AdminMonitoringAgent',
      ],
      required: true,
    },
    action: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['started', 'completed', 'failed', 'skipped', 'escalated'],
      required: true,
      index: true,
    },
    relatedItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      default: null,
    },
    relatedMatchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Match',
      default: null,
    },
    inputPayload: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    outputPayload: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    errorMessage: {
      type: String,
      default: null,
    },
    durationMs: {
      type: Number,
      min: 0,
      default: null,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    collection: 'agent_logs',
  }
);

agentLogSchema.index({ agentName: 1, createdAt: -1 });

export const AgentLog = mongoose.model('AgentLog', agentLogSchema);
