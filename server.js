const express = require("express")
const fs= require("fs")
let products ={
     "name": "Wireless",
    "price": 25.99
}
const app = express()
app.get('/',(req,res)=>{
    fs.readFile("./db.json","utf-8",(err,data)=>{
    if(err){
        res.end("error in data");
    }else{
        const datafromdb= JSON.parse(data)// to convert the data into object form
        let productid = datafromdb.products[datafromdb.products.length-1].id+1;//store in array
        const newproductadd = {...products,id:productid+1}// to add the new product in the array
        datafromdb.products.push(newproductadd);
        // res.end("product added succesfully");
        fs.writeFile("./db.json",JSON.stringify(datafromdb),(err)=>{
            if(err){
                res.end("error in updating the data")
            }
            else{
                res.end("data added");
            }
        })
    }
    });
});
app.delete('/deleteproduct/:id',(req,res)=>{
    const {id}=req.params
    fs.readFile('./db.json',"utf-8",(err,data)=>
    {
        if(err){
            res.end("error in upadating the data")
        }
        else{
            const datafromdb=JSON.parse(data)
            const deldata = datafromdb.products.filter((el)=>el.id!=id)
            fs.writeFile = ('./db.json',JSON.stringify({products:deldata}),(err)=>{
                if(err){
                    res.end("error in data")
                }
                else{
                    res.end("data is deleted from the stack")
                }
            })

        }
    })
    // res.send("data deleted")
    
})
app.listen(3030,()=>{
    console.log("hey your server is running")
})
