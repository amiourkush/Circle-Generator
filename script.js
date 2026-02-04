document.body.addEventListener("click",(event)=>{

    const div=document.createElement("div");
    div.setAttribute("class","circle");
     div.style.left=`${event.clientX-50}px`
     div.style.top=`${event.clientY-50}px`
    arr=["hello","hii","Kush","is here"]
    bg=["white","pink","orange","green","blue"]
    div.innerText=arr[Math.floor(Math.random()*4)]
    div.style.backgroundColor=bg[Math.floor(Math.random()*6)]
    document.body.append(div);
    setInterval(()=>{
        div.remove();
    },5000)
})