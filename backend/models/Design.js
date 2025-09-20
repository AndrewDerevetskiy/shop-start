
import mongoose from 'mongoose';
const DesignSchema = new mongoose.Schema({ title: String, data: Object, previewUrl: String, createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }, { timestamps: true });
export default mongoose.model('Design', DesignSchema);
