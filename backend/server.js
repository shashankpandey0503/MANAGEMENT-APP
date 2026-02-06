import express from 'express';
const app=express();
app.get('/',(req,res)=>{
    res.send('server is ready');
})
const port=process.env.PORT||3000;
app.get('/api/jokes',(req,res)=>{
    const jokes=[
        {
            id:1,
            content:1
        },
        {
            id:2,
            content:2
        },
        {
            id:3,
            content:3
        },
        {
            id:4,
            content:4
        },
        {
            id:5,
            content:5
        }
    ];
    res.send(jokes);
});
app.listen(port,()=>{
    console.log(`running on ${port}`)
});