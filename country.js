let url="http://universities.hipolabs.com/search?name=";
let button=document.querySelector("button");

button.addEventListener("click",async ()=>{
    let country=document.querySelector("input").value;
    console.log(country);
    let colArr=await getColleges(country);
    show(colArr);
});


function show(colArr){
    let list=document.querySelector("#list");
list.innerText="";
    for(col of colArr){
        console.log(col.name)
        let li=document.createElement("li");
        li.innerText=col.name;
        list.appendChild(li);
    }
}

async function getColleges(country){
    try{
        let res=await axios.get(url+country);
        console.log("res:",res);
        return res.data
    }catch(err){
        console.log("error:",err);
        return [];
    }
}
