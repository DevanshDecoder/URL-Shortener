const express=require('express');
const {handleGenerateNewShortURL,
    handleShortId,handleGetAnalytics,
}=require("../controllers/url");
const router=express.Router();

router.post('/',handleGenerateNewShortURL)
router.get('/Analytics/:shortId',handleGetAnalytics)
router.get('/:shortId',handleShortId)

module.exports=router;