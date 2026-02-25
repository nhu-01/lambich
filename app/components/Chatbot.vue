<template>
    <div class = "chatbot-container"> <!--wrap the whole chatbot -->
        <div class="chat-box"> <!--scrollable area --> 
            <div v-for="(msg, i) in messages" :key="i" :class="msg.type">
                {{ msg.text }}
            </div>
            <form @submit.prevent="sendMessage" class="chat-input">
                <input v-model="input" placeholder="Ask me something..." />
                <button type="submit">Send</button>
            </form>
        </div>
    </div>
</template>

<!--script logic-->
<script setup>
import { ref } from 'vue' //ref is reactive variable

const input = ref('') //store text from input box
const messages = ref([]) //store all chat messages

async function  sendMessage() {
    if (!input.value) return //ignore empty input

    messages.value.push({text: input.value, type: 'user'})

    // Call server API from OpenAI
    /*const res = await $fetch('/api/chat', {
        method: 'POST',
        body: {message: input.value}
    })
        */

    //Add AI to reponse to message
    messages.value.push({text: res.reply, type:'ai'})

    //simulated AI for testing
    await new Promise(resolve => setTimeout(resolve, 500))
    messages.value.push({text: "This is a test from AI", type: 'ai'})

    //clear input box
    input.value = ''
}
</script>

<style scoped>
.chatbot-container {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 300px;
    background: #fff;
    border: 2px solid #007bff;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    z-index: 1000;
}

.chat-box{
    padding: 10px;
    max-height: 300px;
    overflow-y: auto;
    flex-grow: 1;
}

.user {
    text-align: right;
    color: #007bff;
    margin: 5px 0;
}

.ai{
    text-align: left;
    color: #333;
    margin: 5px 0;
}

.chat-input {
    display: flex;
    border-top: 1px solid #ccc;
}

.chat-input input {
    flex-grow: 1;
    padding: 5px;
    border: none;
    outline: none;
}

.chat-input button {
    padding: 5px 10px;
    background: #007bff;
    color: white;
    border: none;
    cursor: pointer;
}
</style>