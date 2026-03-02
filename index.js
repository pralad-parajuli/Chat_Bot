let prompt = document.querySelector("#prompt");
let chatContainer = document.querySelector(".chat-container");
let imagebtn = document.querySelector("#image");
let imageInput=document.querySelector("#image input");

const URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={Your API Key}";

let user = {
    data: null,

}
async function generateResponse(aiChatBox) {
    let text=aiChatBox.querySelector(".ai-chat-area");
    let RequestOption = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            "contents": [
                {
                    "parts": [
                        {
                            "text": user.data
                        }
                    ]
                }
            ]
        }

        )
    }
    try{

        let response =await fetch(URL, RequestOption);
        let data=await response.json();
        let apiResponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, '$1').trim();
        text.innerHTML=apiResponse;
        

    }
    catch(error){
        console.log("error");
    }
    finally{
        chatContainer.scrollTo({top:chatContainer.scrollHeight,behavior:"smooth"});
    }

}

function createChatBox(html, className) {
    let div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(className);
    return div;
}
function handlechatResponse(message) {
    user.data=message;
    let html = `<img src="user.png" alt="" id="user-image" width="60" style="border-radius:50%;">
      <div class="user-chat-area">${message}

      </div>`;
    let userChatBox = createChatBox(html, "user-chat-box");
    chatContainer.appendChild(userChatBox);
    chatContainer.scrollTo({top:chatContainer.scrollHeight,behavior:"smooth"});

    setTimeout(() => {
        let html = `<img src="ai.png" alt="" id="ai-image" width="60" style="border-radius:50%;">
      <div class="ai-chat-area">

      </div>`;
        let aiChatBox = createChatBox(html, "ai-chat-box");
        chatContainer.appendChild(aiChatBox);
        generateResponse(aiChatBox);
    }, 600);

}
prompt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handlechatResponse(prompt.value);
        prompt.value = "";
    }

});


imagebtn.addEventListener("click",()=>{
   imageInput.click();
});