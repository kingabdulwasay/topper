   import { callAgent, getAllChatFromMemory, getChatFromMemory, getLatestSessionID, sendFonts } from "./serverFunction.js";

import { addMessage, getSessionId, showChatScreen, showWelcomeScreen, sidebar } from "./uiFunction.js";

  // CHAT SCREEN
   const chatMessages = document.getElementById('chatMessages');

  // PROMPT INPUTS
    const userInput = document.getElementById('userInput');
    const prompt = document.getElementById('prompt')
  // SEND BUTTONS
    const sendButtonWelcomeScreen = document.getElementById('sendToAgent');
    const sendButtonChatScreen = document.getElementById('sendButton');



  document.addEventListener('DOMContentLoaded', async () => {
      
    showWelcomeScreen()
  // GET ALL CHATS IN HISTORY
  await getAllChatFromMemory()






    // await getAllChatFromMemory()

  // OPEN NEW CHAT
  document.querySelector('.new-chat').addEventListener('click', () => {
   fetch(`http://localhost:3000/backend/resetSession`,{
      method:'PUT'
    }).then((res)=>{
      if (res.ok) {
        window.location.reload()
      }
    })
    
  })

  // OPEN FONT MODAL
  document.getElementById('fontSelect').addEventListener('click', () => {
    document.getElementById('fontModal').style.display = 'flex'
  })

    //GET FONTS
    document.querySelector('.font-modal-body').addEventListener('click', (e) => {
      const fontElement = e.target
      const font = fontElement.getAttribute("data-writing")
      if (sendFonts(font) && font !== null) {
      document.getElementById('fontModal').style.display = 'none'
        alert(`Writing Selected: ${font}`)
      }else{
        alert(`Cannot selected. Try again`)
      }
    })
    //CLOSE FONT MODAL
    document.querySelector('.font-modal-close').addEventListener('click', () => {
      document.getElementById('fontModal').style.display = 'none'
    })
  // DEFAULT SCREEN IMPLEMENTATION
    sendButtonWelcomeScreen.addEventListener('click', async () => {
  // CHAT SCREEN AND SEND TASK ON BUTTON CLICK
  const message = prompt.value.trim()
        showChatScreen()
        addMessage(message, true)
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'message bot-message';
        loadingDiv.innerHTML = '<div class="message-content"><div class="avatar"><img src="hoshiar.png" alt=""></div><div class="message-bubble"><p>Thinking...</p></div></div>';
        chatMessages.appendChild(loadingDiv);
        const response = await callAgent(message)
        loadingDiv.remove()
        addMessage(response, false)
        sidebar.innerHTML = ''
        await  getAllChatFromMemory()
        await getLatestSessionID()
    })

    // SEND TASK TO BACKEND
       sendButtonChatScreen.addEventListener('click', async()=>{
    
        addMessage(userInput.value.trim(), true)
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'message bot-message';
        loadingDiv.innerHTML = '<div class="message-content"><div class="avatar"><img src="hoshiar.png" alt=""></div><div class="message-bubble"><p>Thinking...</p></div></div>';
        chatMessages.appendChild(loadingDiv);
        const message =  userInput.value.trim()
        userInput.value = ""
        const response = await callAgent(message)
        loadingDiv.remove()
        addMessage(response, false)
      sidebar.innerHTML = ''
       await  getAllChatFromMemory()
      await getLatestSessionID()

    })
  })



 