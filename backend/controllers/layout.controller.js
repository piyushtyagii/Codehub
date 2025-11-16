import { catchAsyncError } from "../middleware/catchAsyncError.js";
import layoutModel from "../models/layout.model.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import cloudinary from 'cloudinary';

//create layout
export const createLayout = catchAsyncError(async (req, res, next) => {
    try {
        const { type } = req.body;
        const isTypeExist = await layoutModel.findOne({ type });
        if (isTypeExist) return next(new ErrorHandler(`${type} already exists`, 400));
        if (type === "Banner") {
            const { image, title, subTitle } = req.body;

            const myCloud = await cloudinary.v2.uploader.upload(image, { folder: "layout" });

            const banner = {
                image: {
                    public_id: myCloud.public_id,
                    url: myCloud.secure_url
                },
                title,
                subTitle

            }

            await layoutModel.create({ type: "Banner", banner: banner })
        }

        if (type === "FAQ") {
            const { faq } = req.body;
            const faqItems = await Promise.all( //promise.all runs all items in parallel and returns the array of faq items when all items get mapped
                faq.map(async item => {
                    return {
                        question: item.question,
                        answer: item.answer
                    };
                })
            );
            await layoutModel.create({ type: "FAQ", faq: faqItems })
        }

        if (type === "Categories") {
            const { categories } = req.body;
            const categoriesItems = Promise.all(
                categories.map(async item => {
                    return {
                        title: item.title
                    }
                })
            )
            await layoutModel.create({ type: "Categories", categories, categoriesItems })
        }

        res.status(200).json({ success: true, message: "Layout created successfully" });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//edit layout
export const editLayout = catchAsyncError(async (req, res, next) => {
    try {
        const { type } = req.body;

        if (type === "Banner") {

            const bannerData = await layoutModel.findOne({ type: "Banner" });
            const { image, title, subTitle } = req.body;

            const data = image.startsWith("https") ? bannerData : await cloudinary.v2.uploader.upload(image, { folder: "layout" })

            const banner = {
                type: "Banner",
                image: {
                    public_id: image.startsWith("https") ? bannerData?.banner?.image?.public_id: data?.public_id,
                    url: image.startsWith("https") ? bannerData?.banner?.image?.url: data?.secure_url,
                },
                title,
                subTitle
            }

            await layoutModel.findByIdAndUpdate(bannerData._id, {banner});
        }

        if (type === "FAQ") {
            const { faq } = req.body;
            const faqData = await layoutModel.findOne({ type: "FAQ" });
            const faqItems = await Promise.all( //promise.all runs all items in parallel and returns the array of faq items when all items get mapped
                faq.map(async item => {
                    return {
                        question: item.question,
                        answer: item.answer
                    };
                })
            );
            await layoutModel.findByIdAndUpdate(faqData._id, { type: "FAQ", faq: faqItems })
        }

        if (type === "Categories") {
            const { categories } = req.body;
            console.log(categories);
            const categoryData = await layoutModel.findOne({ type: "Categories" })
            const categoriesItems = await Promise.all(
                categories.map(async item => {
                    return {
                        title: item.title
                    }
                })
            )
            await layoutModel.findByIdAndUpdate(categoryData._id, { type: "Categories", categories: categoriesItems });
        }

        res.status(200).json({ success: true, message: "Layout updated successfully" });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//get layout by type
export const getLayoutByType = catchAsyncError(async (req, res, next) => {
    try {
        const { type } = req.params;
        const layout = await layoutModel.findOne({ type });

        res.status(201).json({ success: true, layout });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})