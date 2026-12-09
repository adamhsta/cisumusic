console.log("Hello I am Bonnie");

function setTheme(themeID)
{
   document.getElementById("colours").href = themeID;
}

function previewInstrument(audioCode) {

   const sound = new Audio(audioCode);
   sound.currentTime = 0;
   sound.play();


}