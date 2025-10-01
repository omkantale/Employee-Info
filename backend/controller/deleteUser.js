const User = require("../models/User");

exports.deleteUser=async(req,res)=>{
    try{
        const {_id}=req.body;
    const deleted=await User.findByIdAndDelete(_id);

    res.json({
        success:true,
        message:"The data is deleted",
        data:deleted
    })
    }
    catch(error)
    {
        console.log(error)
        res.send({
            success:false,
            message:"The something went wrong",
        });
    }
};

