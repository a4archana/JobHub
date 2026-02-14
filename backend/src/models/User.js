/**
 * User Model
 * Stores user data for Job Seekers, Recruiters, and Admins
 */
import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email format'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false, // Don't return password by default
    },
    role: {
      type: String,
      enum: ['job_seeker', 'recruiter', 'admin'],
      required: [true, 'Role is required'],
    },
    phone: {
      type: String,
      match: [/^\d{10}$/, 'Phone must be 10 digits'],
    },
    profileImage: {
      type: String,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    
    // Job Seeker specific
    ...(true && {
      resume: String,
      skills: [String],
      experience: Number, // in years
      bio: String,
      location: String,
      preferredLocation: [String],
      expectedSalary: {
        min: Number,
        max: Number,
      },
    }),

    // Recruiter specific
    ...(true && {
      companyId: mongoose.Schema.Types.ObjectId,
      companyName: String,
      industry: String,
      website: String,
      companySize: String,
    }),
  },
  {
    timestamps: true,
  }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

// Remove password from response
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

const User = mongoose.model('User', userSchema);
export default User;
