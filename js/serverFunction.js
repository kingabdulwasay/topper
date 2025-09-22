
import { addMessage, getSessionId, renderChats, renderPDFs, renderProjects, setSessionId, showChatScreen, sidebar } from "./uiFunction.js"
   const chatMessages = document.getElementById('chatMessages');
let projectsArray = []

//CALL AGENT FUNCTION
export async function callAgent(input) {

    const res = await fetch(`http://localhost:3000/backend/agent`, {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify({ input })
    })

    const data = await res.json()

    if (typeof data.response === "object") {
        //  DOWNLOAD PDF 
        if (data.response.file) {
            console.log(data.response.file)
            const buffer = new Uint8Array(Object.values(data.response.file))
            const blob = new Blob([buffer], { type: "application/pdf" })
            let link = document.createElement('a')
            link.href = URL.createObjectURL(blob)
            link.download = 'file'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
            return data.response.output
        }
        // PRINT RESPONSE
    } else if (typeof data.response === 'string') {
        return data.response

    }
    return 'OOPS! Something went wrong'
}

// GET ALL CHATS FUNCTION
export async function getAllChatFromMemory() {

        const res = await fetch(`http://localhost:3000/backend/memoryChats`)
        const data = await res.json()
        const chats = data.reverse()
        sidebar.innerHTML = ''
        chats.map(d => renderChats({ id: d.sessionId, content: d.messages[0].data.content.length > 50 ? d.messages[0].data.content.slice(0, 50) + '...' : d.messages[0].data.content }))

    }

// GET SELECTED CHAT FUNCTION
export async function getChatFromMemory() {
        if (getSessionId()) {
            console.log(getSessionId())

            const res = await fetch(`http://localhost:3000/backend/memoryDoc/${getSessionId()}`)
            const data = await res.json()
            chatMessages.innerHTML = ''
            showChatScreen()
            for (let index = 0; index < data.messages.length; index++) {
                if (data.messages[index].type === "human") {
                    addMessage(data.messages[index].data.content, true)
                } else {
                    addMessage(data.messages[index].data.content, false)

                }
            }
        } else {
            alert('Please select chat!')
        }
    }

// SET LATEST SESSION ID 

export async function getLatestSessionID() {
        const res = await fetch(`http://localhost:3000/backend/getLatestMemory`)
        const data = await res.json()
        setSessionId(data.memory.sessionId)
        console.log('LAST SESSION ID SETTED', await setServerSessionID())
}
export async function setServerSessionID() {
        const res = await fetch(`http://localhost:3000/backend/setSession/${getSessionId()}`)
        if (res.ok) {
            return await res.text()
        }

}
// GENERATE PDF

export async function generatePDF(text) {
    try {
      document.querySelector('.loading-modal').classList.add('active')
        const res = await fetch(`http://localhost:3000/backend/generatePDF`,{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify({text})
        })
        const data = await res.json()
        console.log(data) 
        const buffer = new Uint8Array(Object.values(data))
        const blob = new Blob([buffer], {type:'application/pdf'})
        let link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = "file"
        link.click()
        document.body.appendChild(link)
        link.remove()
        URL.revokeObjectURL(link.href)
    } catch (error) {
        addMessage('OOPS! Something went wrong')
    }finally{
         document.querySelector('.loading-modal').classList.remove('active')
    }
}


// SEND FONTS

export async function sendFonts(font) {
    const res =  await fetch(`http://localhost:3000/backend/font`,{
        method:'POST',
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify({font})
    })
    if (res.ok) {
        
        return true
    }
}

// FETCHING PROJECTS FROM DB
export async function getProjects() {
    try {
  
        const res = await fetch(`http://localhost:3000/backend/projects`)
        const data = await res.json()
        sidebar.innerHTML = ''
        projectsArray = data.reverse()
        console.log('PROJECTS', projectsArray)
        projectsArray.map(d => renderProjects({ id: d.sessionId, files: d.files }))

    } catch (error) {
        alert(error.message)
    }
   
}

// FETCHING PDFs FROM DB
export async function getPDFs() {
    try {
  
        const res = await fetch(`http://localhost:3000/backend/getPDFs`)
        const data = await res.json()
        console.log(data)
        sidebar.innerHTML = ''
        data.pdfs.map(d => renderPDFs({ id: d._id, text: d.content }))

    } catch (error) {
        alert(error.message)
    }
   
}
// CODE EXPLAINATION FUNCTION

export async function explainCode(code) {
    try {
        
        const res =  await fetch(`http://localhost:3000/backend/explaination`,{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify({code})
        })
        
            const data = await res.json()
            console.log(data)
            return data.response
    } catch (error) {
        alert(error.message)
    }
    }

// Enhance Prompt
export async function enhancePrompt(prompt){
       try {
        
        const res =  await fetch(`http://localhost:3000/backend/enhance`,{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify({prompt})
        })
        
            const data = await res.json()
            console.log(data)
            return data.prompt
    } catch (error) {
        alert(error.message)
    }
}
// GENERATE PDF
export async function generatePDFRequest(content) {
    try {
        const res = await fetch(`http://localhost:3000/backend/pdf`,{
            method:'POST',
            headers:{'content-type':'application/json'},
            body: JSON.stringify({withCredentials: false, content})
        })
        const obj = await res.json()
        const buffer = new Uint8Array(Object.values(obj.pdf))
        const blob = new Blob([buffer], {type:'application/pdf'})
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = 'file'
        link.click() 
        document.body.appendChild(link)
        link.remove()
        URL.revokeObjectURL(link.href)
    } catch (error) {
        return error.message
    }
}