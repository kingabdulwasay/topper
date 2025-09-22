import { md } from "../libs/markdown.js";
import { enhancePrompt, explainCode, generatePDF, generatePDFRequest, getAllChatFromMemory, getChatFromMemory, getPDFs, getProjects } from "./serverFunction.js";

let sessionId = ''

let savedContent = ''
export const getSessionId = () => {
    return sessionId
}
export const setSessionId = (id) => {
     sessionId = id
}
export const getContent = () => {
    return savedContent
}
export const setContent = (newContent) => {
     savedContent = newContent
}
export const sidebar = document.querySelector('.chat-history')
    const welcomeContainer = document.querySelector('.welcomeContainer')
const codeContainer = document.querySelector('.codeContainer')
const projectContainer = document.querySelector('.projectContainer')
   const chatInputContainer = document.querySelector('.chat-input-container')
   const chatMessages = document.getElementById('chatMessages');
const chatActions = document.querySelector('.chat-actions')
    const PDFbtn = document.querySelector('.export-pdf')
    const textEditor = new Jodit('#board', {
  height: '100%',  
  minHeight: 300,
width: '100%', 
minWidth: 600,

});
    const presentation = document.querySelector('.presentation')

export function renderChats({ id, content }) {
        const chatItem = document.createElement('div');
        chatItem.classList.add('history-item');
        chatItem.addEventListener('click', () => {

            setSessionId(id)
            getChatFromMemory()
            if (screen.width < 900) {
                closeSidebar()                
            }
        })
        const itemContent = document.createElement('div');
        itemContent.classList.add('history-item-content');
        itemContent.innerHTML = content;

        const actionsButton = document.createElement('div');
        actionsButton.className = 'history-actions';
        actionsButton.innerHTML = '<i class="fas fa-ellipsis-v"></i>';

        const contextMenu = document.createElement('div');
        contextMenu.className = 'context-menu';
        contextMenu.innerHTML = `
        <div class="context-menu-item">
            <i class="fa-solid fa-pen-to-square"></i>
            <span> Text Editor</span>
        </div>
        <div class="context-menu-item">
            <i class="fas fa-code"></i>
            <span>Code Editor</span>
        </div>
        <div class="context-menu-item">
            <i class="fa-solid fa-file-pdf"></i>
            <span>Export PDF</span>
        </div>
        <div class="context-menu-item" data-action="delete">
            <i class="fas fa-trash"></i>
            <span>Delete Chat</span>
        </div>
    `;

        actionsButton.addEventListener('click', (e) => {
            e.stopPropagation();
            const menus = document.querySelectorAll('.context-menu.active');
            menus.forEach(menu => {
                if (menu !== contextMenu) {
                    menu.classList.remove('active');
                }
            });
            contextMenu.classList.toggle('active');
        });

        contextMenu.addEventListener('click', (e) => {
            const action = e.target.closest('.context-menu-item')?.dataset.action;
            if (action) {
                handleContextMenuAction(action, item);
                contextMenu.classList.remove('active');
            }
        });

        chatItem.appendChild(itemContent);
        chatItem.appendChild(actionsButton);
        chatItem.appendChild(contextMenu);
        sidebar.appendChild(chatItem);
    }
export function renderProjects({id, files}) {
    console.log(files)
        const chatItem = document.createElement('div');
        chatItem.classList.add('history-item');
        chatItem.addEventListener('click', () => {

            setSessionId(id)
            if (screen.width < 900) {
                closeSidebar()                
            }
        })
        const itemContent = document.createElement('div');
        itemContent.classList.add('history-item-content');
        for (const [key, value] of Object.entries(files)) {

           if (typeof value == "object") {
            console.log(`${key} is folder`)
           }else{{
            console.log(`${key} is file`)
           }}
        }
        const projectItem = document.createElement('div')
        projectItem.classList.add('project-item')
        projectItem.innerHTML = `  <div class="project-header">
                    <i class="fas fa-folder-open"></i>
                    <span class="project-name">${id}</span>
                </div>`
        
        const filesList = document.createElement('div')
        filesList.classList.add('file-list')

        const tree = document.createElement('div')
        tree.classList.add('file-group')
        renderFiles(files, tree)
       projectItem.appendChild(tree)
 

itemContent.append(projectItem)

        chatItem.appendChild(itemContent);

        sidebar.appendChild(chatItem);
    }
    export function renderPDFs({ id, text }) {
        const chatItem = document.createElement('div');
        chatItem.classList.add('history-item');
        chatItem.addEventListener('click', () => {

            setSessionId(id)
         
            if (screen.width < 900) {
                closeSidebar()                
            }
      
  
        const joditkit = document.querySelector('.jodit-container')
        joditkit.style.display = 'block'
        textEditor.value = md.render(text)
        PDFbtn.style.display = 'block'
        presentation.remove()
        })
        const itemContent = document.createElement('div');
        itemContent.classList.add('history-item-content');
        itemContent.innerHTML = id;

        const actionsButton = document.createElement('div');
        actionsButton.className = 'history-actions';
        actionsButton.innerHTML = '<i class="fas fa-ellipsis-v"></i>';

        const contextMenu = document.createElement('div');
        contextMenu.className = 'context-menu';
        contextMenu.innerHTML = `
        <div class="context-menu-item">
            <i class="fa-solid fa-pen-to-square"></i>
            <span> Text Editor</span>
        </div>
        <div class="context-menu-item">
            <i class="fas fa-code"></i>
            <span>Code Editor</span>
        </div>
        <div class="context-menu-item">
            <i class="fa-solid fa-file-pdf"></i>
            <span>Export PDF</span>
        </div>
        <div class="context-menu-item" data-action="delete">
            <i class="fas fa-trash"></i>
            <span>Delete Chat</span>
        </div>
    `;

        actionsButton.addEventListener('click', (e) => {
            e.stopPropagation();
            const menus = document.querySelectorAll('.context-menu.active');
            menus.forEach(menu => {
                if (menu !== contextMenu) {
                    menu.classList.remove('active');
                }
            });
            contextMenu.classList.toggle('active');
        });

        contextMenu.addEventListener('click', (e) => {
            const action = e.target.closest('.context-menu-item')?.dataset.action;
            if (action) {
                handleContextMenuAction(action, item);
                contextMenu.classList.remove('active');
            }
        });

        chatItem.appendChild(itemContent);
        chatItem.appendChild(actionsButton);
        chatItem.appendChild(contextMenu);
        sidebar.appendChild(chatItem);
    }
function renderFiles(obj, parent){
        
        for (const [key, value] of Object.entries(obj)) {
           
            if ((key !== '' && key != null) && (value !== '' && value != null)) {
                
                if (typeof value === 'object') {
                  
                const group = document.createElement('div')
                group.classList.add('file-group')
         
                    const folder = document.createElement('div')
                    folder.classList.add('file-item','folder')
                    folder.innerHTML = `   <i class="fas fa-folder"></i>
                                <span>${key}</span>`
                    
                    parent.appendChild(folder)
                    parent.appendChild(group)
                    renderFiles(value, group)
    
                }else{
                    
                    const file = document.createElement('div')
                    file.classList.add('file-item')
                    file.innerHTML = `   <i class="fas fa-file"></i>
                                <span>${key}</span>` 
                    file.addEventListener('click', () => {
                        setContent(value)
                        document.getElementById('editor').value = value
                    }) 
                    parent.appendChild(file)
                }
            }
            
        }
}
export  function addMessage(content, isUser = false) {
        const messageGroup = document.createElement('div');
        messageGroup.className = 'message-group';

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';

        const messageBubble = document.createElement('div');
        messageBubble.className = 'message-bubble';


        messageBubble.innerHTML = md.render(content);
        // const messageActions = document.createElement('div');
        // messageActions.className = 'message-actions';
        // if (!isUser) {
        //     const textEditor = document.createElement('button')
        //     textEditor.classList.add("action-btn")
        //     textEditor.title = "Text Editor"
        //     textEditor.innerHTML = `<i class="fa-solid fa-pen-to-square"></i>`
        //     textEditor.addEventListener("click", () => {
        //         setContent(content)
        //         window.location.replace('http://127.0.0.1:5501/text_editor/index.html')
        //     })
        //     const codeEditor = document.createElement('button')
        //     codeEditor.classList.add("action-btn")
        //     codeEditor.title = "Code Editor"
        //     codeEditor.innerHTML = `<i class="fas fa-code"></i>`

        //     codeEditor.addEventListener("click", () => {

        //         window.location.replace('http://127.0.0.1:5501/code_editor/index.html')
        //     })
        //     const exportPDF = document.createElement('button')
        //     exportPDF.classList.add("action-btn")
        //     exportPDF.title = "Export PDF"
        //     exportPDF.innerHTML = `<i class="fa-solid fa-file-pdf"></i>`
        //     exportPDF.addEventListener("click", async () => {
        //         await generatePDF(content)
        //     })
      
        //     messageActions.appendChild(textEditor)
        //     messageActions.appendChild(codeEditor)
        //     messageActions.appendChild(exportPDF)


        // }

        const avatar = document.createElement('div');
        avatar.className = 'avatar';


        if (isUser) {
            const icon = document.createElement('i');
            icon.className = 'fas fa-user';
            avatar.appendChild(icon);
        } else {
            const image = document.createElement('img');
            image.src = "hoshiar.png"
            avatar.appendChild(image);
        }


        // messageBubble.appendChild(messageActions)


        messageContent.appendChild(avatar);
        messageContent.appendChild(messageBubble);
        messageDiv.appendChild(messageContent);
        messageGroup.appendChild(messageDiv);

        chatMessages.appendChild(messageGroup);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // CLICK ON HAMBURGER
    document.querySelector('.mobile-menu-toggle').addEventListener('click', () => {
        
        document.querySelector('.chat-main').style.display = 'none'
        document.querySelector('.sidebar').style.display = 'flex'
        document.querySelector('.sidebar').style.width = '600px'
        document.querySelector('.close-chat').style.display = 'flex'
        document.querySelector('#close-chat').style.display = 'flex'

    })

    // CLOSE SIDEBAR IMPLEMENTATION
        document.querySelector('.close-chat').addEventListener('click', () => {
            closeSidebar()
    })

    // GETTING PROJECTS
    document.getElementById('projects').addEventListener('click', async() => {
        document.querySelector('.loading-modal').classList.add('active')
        await getProjects()
        showCodeScreen()
        document.querySelector('.loading-modal').classList.remove('active')
    })

    
    // GETTING CHATS
    document.getElementById('chats').addEventListener('click', async() => {
        document.querySelector('.loading-modal').classList.add('active')
        await getAllChatFromMemory()
        showWelcomeScreen()
        document.querySelector('.loading-modal').classList.remove('active')
    })
    
    // CODE EXPLANATION
    document.getElementById('explain').addEventListener('click', async() => {
        document.querySelector('.loading-modal').classList.add('active')
   
        const explaination = await explainCode(getContent())
        document.getElementById('editor').style.display = 'none'
        const presentation = document.querySelector('.explaination')
        presentation.style.display = "block"
        presentation.innerHTML = md.render(explaination)

        document.querySelector('.loading-modal').classList.remove('active')
    })

    // COPY CODE
    document.getElementById('copy').addEventListener('click', () => {
        if (getContent()) {
            navigator.clipboard.writeText(getContent())
            alert('Code copied to clipboard!')
        }
    })

  // GET ASSIGNMENTS
    document.getElementById('assignments').addEventListener('click', async () => {
        document.querySelector('.loading-modal').classList.add('active')
        await getPDFs()
        showProjectScreen()
        document.querySelector('.loading-modal').classList.remove('active')
    })

    // 
    document.getElementById('magic').addEventListener('click', async () => {
        document.querySelector('.loading-modal').classList.add('active')
        const res = await enhancePrompt(document.getElementById('prompt').value.trim())
        document.querySelector('.loading-modal').classList.remove('active')
        document.getElementById('prompt').value =  res
    })

    // GENERATE PDF IMPLEMENTATION
    PDFbtn.addEventListener('click', async () => {
        document.querySelector('.loading-modal').classList.add('active')
        await generatePDFRequest(textEditor.value)
        document.querySelector('.loading-modal').classList.remove('active')
    })

    //RESIZE TEXTAREA
    document.getElementById('userInput').addEventListener('input', () => {
    document.getElementById('userInput').style.height = 'auto';            // reset height
    document.getElementById('userInput').style.height = document.getElementById('userInput').scrollHeight + 'px'; // set new height
});

    document.getElementById('prompt').addEventListener('input', () => {
    document.getElementById('prompt').style.height = 'auto';            // reset height
    document.getElementById('prompt').style.height = document.getElementById('prompt').scrollHeight + 'px'; // set new height
});
    // CLOSE SIDEBAR FUNCTION
    export function closeSidebar(){
     
        document.querySelector('.chat-main').style.display = 'flex'
        document.querySelector('.sidebar').style.display = 'none'
        document.querySelector('.close-chat').style.display = 'none'
        document.querySelector('#close-chat').style.display = 'none'
    }
 
  // DEFAULT SCREEN FUNCTION
export function showWelcomeScreen(){
          welcomeContainer.style.display= 'flex'
          codeContainer.style.display = 'none'
         chatMessages.style.display = 'none'
    chatInputContainer.style.display = 'none'  
    projectContainer.style.display = 'none'
    PDFbtn.style.display = 'none'

    }
  // CHAT SCREEN FUNCTION
export  function showChatScreen(){
         welcomeContainer.style.display= 'none'
         chatMessages.style.display = 'block'
    chatInputContainer.style.display = 'flex'
    }
export  function showCodeScreen(){
         welcomeContainer.style.display= 'none'
         chatMessages.style.display = 'none'
         codeContainer.style.display = 'flex'
    chatActions.style.display = 'flex'
    chatInputContainer.style.display = 'none'
    projectContainer.style.display = 'none'
    PDFbtn.style.display = 'none'
    }
export function showProjectScreen(){
    welcomeContainer.style.display= 'none'
        chatInputContainer.style.display = 'none'
    codeContainer.style.display = 'none'
    chatMessages.style.display = 'none'
    chatActions.style.display = 'none'
    projectContainer.style.display = 'flex'
}