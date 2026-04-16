function login(){
    let u="sumit", p="123";
    if(document.getElementById("user").value==u && document.getElementById("pass").value==p){
        localStorage.setItem("login",true);
        window.location="dashboard.html";
    } else {
        document.getElementById("msg").innerText="Invalid";
    }
}

function logout(){
    localStorage.clear();
    window.location="login.html";
}

// Dashboard logic
if(document.getElementById("list")) load();

function addTask(){
    let sub=document.getElementById("subject").value;
    let task=document.getElementById("task").value;

    let li=document.createElement("li");
    li.className="list-group-item";
    li.setAttribute("data-sub",sub);

    li.innerHTML=`
    <span onclick="complete(this)">${sub} - ${task}</span>
    <button onclick="removeTask(this)" class="btn btn-danger btn-sm float-end">X</button>
    `;

    document.getElementById("list").appendChild(li);
    save(); update();
}

function complete(el){
    el.classList.toggle("completed");
    save(); update();
}

function removeTask(btn){
    btn.parentElement.remove();
    save(); update();
}

function update(){
    let total=document.querySelectorAll("#list li").length;
    let comp=document.querySelectorAll(".completed").length;

    document.getElementById("total").innerText=total;
    document.getElementById("completed").innerText=comp;

    let ctx=document.getElementById("chart");
    new Chart(ctx,{
        type:'doughnut',
        data:{
            labels:['Completed','Remaining'],
            datasets:[{data:[comp,total-comp]}]
        }
    });
}

function save(){
    localStorage.setItem("tasks",document.getElementById("list").innerHTML);
}

function load(){
    document.getElementById("list").innerHTML=localStorage.getItem("tasks")||"";
    update();
}

function filterTasks(){
    let val=document.getElementById("filter").value;

    document.querySelectorAll("#list li").forEach(li=>{
        li.style.display=(val=="all" || li.dataset.sub==val)?"":"none";
    });
}