import mongoose from 'mongoose'

const faqSchema = mongoose.Schema({
    question:{
        type:String
    },
    answer:{
        type:String
    },
})

const categorySchema = mongoose.Schema({
    title:{type:String,}
})

const bannerImageSchema = mongoose.Schema({
    public_id:{
        type:String
    },
    url:{
        type:String
    }
})

const layoutSchema = mongoose.Schema({
    type:{type:String},
    faq:[faqSchema],
    categories : [categorySchema],
    banner:{
        image : {bannerImageSchema},
        title:{type:String},
        subTitle:{type:String}
    }
})

const layoutModel = mongoose.model('layout',layoutSchema)

export default layoutModel