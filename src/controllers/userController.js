export const getUser =(req,res)=>{
    try {
        res.status(200).json({
            success:true,
            message:"User fetched successfully."
        })
    } catch (error) {
        console.log("getUser----->>",error)
    }
}


export const createUser =(req,res)=>{
    try {
        const userData=req.body;

        res.status(201).json({
            success:true,
            message:"User created successfully.",
            data:userData
        })
    } catch (error) {
        console.log("createUser----->>",error)
    }
}