/**
 * Company Model
 * Stores company profiles for recruiters
 */
import mongoose from 'mongoose';

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Company name is required'],
      unique: true,
    },
    description: String,
    logo: String,
    coverImage: String,
    industry: String,
    companySize: {
      type: String,
      enum: ['1-10', '11-50', '51-200', '201-500', '500+'],
    },
    website: String,
    email: String,
    phone: String,
    location: String,
    country: String,
    founder: String,
    yearEstablished: Number,
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    socialLinks: {
      linkedin: String,
      twitter: String,
      facebook: String,
    },
    jobsPosted: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Company = mongoose.model('Company', companySchema);
export default Company;
