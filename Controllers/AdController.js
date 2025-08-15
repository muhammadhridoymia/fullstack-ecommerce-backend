const adbannermodel =require("../Models/Adbannermodel")
exports.Adbanner = async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'Upload banner is unsuccessful' });
      }
      const adbanner = req.file.path;
      console.log(adbanner)
      const new_adbanner = new adbannermodel({ adbanner });
      await new_adbanner.save();
      res.status(201).json({ message: 'Banner uploaded successfully', new_adbanner });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  
exports.GetAdbanner=async (req,res)=>{
    try {
      // const find_banner= await adbannermodel.find({},"adbanner");
      const find_banner = await adbannermodel.find({}, 'adbanner').sort({ createdAt: -1 });
      res.json(find_banner)
      console.log(find_banner);
    } catch (error) {
        console.log(error);
        res.status(500).json({error:error.message})
    }
};