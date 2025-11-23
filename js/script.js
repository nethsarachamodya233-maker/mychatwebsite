const chatBox = document.getElementById("chatBox"); 
function sendMsg() { 
    const msg = document.getElementById("msg").value; 
    if(msg==="") return; 
    const div = document.createElement("div"); 
    div.textContent = user + ": " + msg; 
    div.style.padding="5px"; 
    div.style.marginBottom="5px"; 
    chatBox.appendChild(div); 
    document.getElementById("msg").value=""; 
    chatBox.scrollTop = chatBox.scrollHeight; 
} 
