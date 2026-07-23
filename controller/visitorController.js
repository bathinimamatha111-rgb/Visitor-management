const Visitor = require("../model/visitor");

const createVisitor = async (req, res) => {
    try {

        // Step 1: Receive data from frontend
        const {
            visitorName,
            mobileNumber,
            personToMeet,
            purpose,
            checkInTime
        } = req.body;

        // Step 2: Validate required fields
        if (!visitorName || !mobileNumber || !personToMeet || !purpose) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        // Step 3: Save visitor into database
        const visitor = await Visitor.create({
            visitorName,
            mobileNumber,
            personToMeet,
            purpose,
            checkInTime
        });

        // Step 4: Return success response
        res.status(201).json({
            message: "Visitor registered successfully",
            data: visitor
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const getallvisitors=async(req,res)=>{
    try{
   const visitors = await Visitor.find();

        res.status(200).json({
            message: "Visitors fetched successfully",
            data: visitors
        });
    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};
    const searchVisitors = async (req, res) => {
    try {

        // Receive search value
        const searchVisitor = req.query.searchVisitor;

        // Search database
        const visitors = await Visitor.find({
            $or: [
                { visitorName: { $regex: searchVisitor, $options: "i" } },
                { mobileNumber: { $regex: searchVisitor, $options: "i" } }
            ]
        });

        // Return matching visitors
        res.status(200).json({
            message: "Visitors fetched successfully",
            data: visitors
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });

        // Return error

    }
};
const checkoutVisitor = async (req, res) => {
    try {
        // Step 1: Get Visitor ID from URL
        const visitorId = req.params.id;
        // Step 2: Find visitor and update
        const visitor = await Visitor.findByIdAndUpdate(
            visitorId,
            {
                status: "Checked Out",
                checkOutTime: new Date()
            },
            {  returnDocument: "after"}
        );
        // Step 3: Check if visitor exists
        if (!visitor) {
            return res.status(404).json({
                message: "Visitor not found"
            });
        }
        // Step 4: Success Response
        res.status(200).json({
            message: "Visitor checked out successfully",
            data: visitor
        });
    } catch (error) {
        // Step 5: Error Response
        res.status(500).json({
            message: error.message
        });
    }
};
module.exports = {
    createVisitor,
    getallvisitors,
    searchVisitors,
    checkoutVisitor
};

    
