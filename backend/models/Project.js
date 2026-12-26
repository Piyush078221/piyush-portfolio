import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
    {
        title: {type: String, required: true, trim: true},
        description: {type: String, required: true},
        techStack: [{type: String}], // e.g. ['React', 'Node.js', 'MongoDB']
        imageUrl: {type: String, default: ''},
        liveUrl: {type: String, default: ''},
        githubUrl: {type: String, default: ''},
        featured: {type: Boolean, default: false},
    },
    {timestamps: true}
);

export default mongoose.model('Project', projectSchema);