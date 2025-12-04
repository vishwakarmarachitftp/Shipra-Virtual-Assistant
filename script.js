let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
let voice=document.querySelector("#voice")
function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="en"
    window.speechSynthesis.speak(text_speak)
}
function wishMe(){
    let day=new Date()
    let hours=day.getHours()

    if(hours>=0&& hours<12){
        speak("good morning sir")
}
else if  (hours >=12&& hours<16)
{
    speak("good afternoon sir")

}
else if(hours>=16&& hours<20)
{
    speak("good evening sir")
}
else{
    speak("good night sir")
}
}
window.addEventListener('load',()=>{
    wishMe()
})
 let SpeechRecognition =window.SpeechRecognition|| window.webkitSpeechRecognition
 let recognition= new SpeechRecognition()
 recognition.onresult=(event)=>{
   let currentIndex = event.resultIndex
    let transcript= event.results[currentIndex][0].transcript
    content.innerText =transcript
    takeCommand(transcript.toLowerCase())
 }

btn.addEventListener("click",()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"

})
function takeCommand(message){
      btn.style.display="flex"
    voice.style.display="none"

    if (message.includes("hello")){
        speak("hello sir,how can help you?")
    }

else if(message.includes("who are you")){
    speak("i am virtual assistant")


}else if (message.includes("open youtube")){
    speak("opening youtube....")
    window.open("https://www.youtube.com/","_blank")
}
else if (message.includes("open whatsapp")){
    speak("opening whatsapp...")
    window.open("whatsapp://")
}
else if (message.includes("open instagram")){
    speak("opening instagram...")
    window.open("instagram://")
}
else if (message.includes("open google")){
    speak("opening google...")
    window.open("https://www.google.com")

}
    else if (message.includes("open linkedin")){
    speak("opening linkedin...")
    window.open("https://www.linkedin.com")
    }
 else if (message.includes("open calculator")){
    speak("opening calculator...")
    window.open("calculator://")
}
else if (message.includes("time")){
    let time =new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric",hour12:true})
    speak(time)

}else if (message.includes("date")){
    let date =new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
    speak(date)
}else if (message.includes("day")){
    let day=new Date().toLocaleString(undefined,{weekday:"long"})
    speak(day)
}

else if (message.includes("open facebook")){
    speak("opening facebook...")
    window.open("https://www.facebook.com")
}
else{
    let finalText="this is internet regarding" + message.replace("shipra","")|| message.replace("shifra","")
    speak(finalText)
    window.open(`https://www.google.com/search?q=${message.replace("shipra","")}`,"_blank")
}
}
