const image = document.getElementById("myImage");
const onButton = document.getElementById("on-Button");
const offButton = document.getElementById("off-Button");

onButton.addEventListener("click", () => {
    image.src = "images/bulb-on.jpg";

});

offButton.addEventListener("click", () => {
   image.src = "images/bulb-off.gif";
});
   


