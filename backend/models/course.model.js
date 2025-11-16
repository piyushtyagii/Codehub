import mongoose from 'mongoose';
import { UserSchema } from "./user.model.js"
const reviewSchema = new mongoose.Schema({
    user: {
        type: Object,
    },
    rating: {
        type: Number,
        default: 0,
    },
    comment: {
        type: String,
    },
    reviewReplies: [{
        type: Object
    }]
}, { timestamps: true })

const linkSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    url: {
        type: String
    }
})

const questionSchema = new mongoose.Schema({
    user: {
        type: Object, 
    },
    question: {
        type: String,
    },
    questionReplies: [Object],
}, { timestamps: true })

const courseDataSchema = new mongoose.Schema({
    videoUrl: {
        type: String,
    },
    title: {
        type: String,
    },
    videoSection: {
        type: String,
    },
    description: {
        type: String
    },
    videoLength: {
        type: Number
    },
    videoPlayer: {
        type: String
    },
    links: [linkSchema],
    questions: [questionSchema],
})

const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true
    },
    categories: [{
        type: String,
        required: true
    }],
    price: {
        type: Number,
        required: true,
    },
    estimatePrice: {
        type: Number
    },
    thumbnail: {
        public_id: {
            type: String,
        },
        url: {
            type: String,
        }
    },
    tags: {
        type: String,
        required: true,
    },
    courseLevel: {
        type: String,
        required: true,
    },
    demoUrl: {
        type: String,
        required: true,
    },
    benefits: [{
        title: String,
    }],
    preRequisites: [{ title: { type: String } }],
    reviews: [reviewSchema],
    courseData: [courseDataSchema],
    ratings: {
        type: Number,
        default: 0,
    },
    purchased: {
        type: Number,
        default: 0,
    }
}, { timestamps: true })

export const courseModel = mongoose.model("Course", courseSchema)