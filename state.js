let url = "http://universities.hipolabs.com/search?country=India";
let button = document.querySelector("button");

button.addEventListener("click", async () => {
    let state = document.querySelector("input").value.trim().toLowerCase();
    console.log(state);
    
    

    let colArr = await getColleges(state);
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
async function getColleges(state) {
    try {
        let res = await axios.get(url);
        let data = res.data;

        return data.filter(col =>
            col["state-province"] &&
            col["state-province"].toLowerCase().includes(state)
            
        );
    } catch (err) {
        console.log("error:", err);
        return [];
    }
}
