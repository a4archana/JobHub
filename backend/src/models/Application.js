/**
 * Application Model
 * Stores job applications submitted by job seekers
 */
import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    jobSeeker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    jobTitle: String,
    companyName: String,
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'interview'],
      default: 'pending',
    },
    coverLetter: String,
    resume: String,
    resumeName: String,
    appliedAt: {
      type: Date,
      default: Date.now,
    },
    feedback: String,
    interviewDate: Date,
    notes: String,
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate applications
applicationSchema.index({ job: 1, jobSeeker: 1 }, { unique: true });
applicationSchema.index({ jobSeeker: 1 });
applicationSchema.index({ recruiter: 1 });

const Application = mongoose.model('Application', applicationSchema);
export default Application;
