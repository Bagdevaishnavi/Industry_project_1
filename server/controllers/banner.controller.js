import Banner from "../models/banner.model.js";


// ================= Add Banner =================

export const addBanner = async (req, res) => {

    try {

        const { title, description } = req.body;

        const image = req.file ? req.file.path : "";

        const banner = await Banner.create({

            title,
            description,
            image

        });

        res.status(201).json({

            success: true,
            message: "Banner Added Successfully",
            banner

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get All Banners =================

export const getBanners = async (req, res) => {

    try {

        const banners = await Banner.find().sort({ createdAt: -1 });

        res.status(200).json({

            success: true,
            banners

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Get Single Banner =================

export const getBanner = async (req, res) => {

    try {

        const banner = await Banner.findById(req.params.id);

        if (!banner) {

            return res.status(404).json({

                success: false,
                message: "Banner not found"

            });

        }

        res.status(200).json({

            success: true,
            banner

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Update Banner =================

export const updateBanner = async (req, res) => {

    try {

        const { title, description, isActive } = req.body;

        const banner = await Banner.findById(req.params.id);

        if (!banner) {

            return res.status(404).json({

                success: false,
                message: "Banner not found"

            });

        }

        banner.title = title || banner.title;
        banner.description = description || banner.description;
        banner.isActive = isActive ?? banner.isActive;

        if (req.file) {

            banner.image = req.file.path;

        }

        await banner.save();

        res.status(200).json({

            success: true,
            message: "Banner Updated Successfully",
            banner

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= Delete Banner =================

export const deleteBanner = async (req, res) => {

    try {

        const banner = await Banner.findById(req.params.id);

        if (!banner) {

            return res.status(404).json({

                success: false,
                message: "Banner not found"

            });

        }

        await Banner.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,
            message: "Banner Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};