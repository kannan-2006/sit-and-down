function sitDown() {
    document.getElementById('boyImage').src = "https://res.cloudinary.com/dozmg7enq/image/upload/v1760867967/boy-sitting-image_io3rck.png";
    document.getElementById('text-status').textContent = "SIT DOWN";
    document.getElementById('stand-up').style.backgroundColor = "#05fc74";
    document.getElementById('sit-down').style.backgroundColor = "#fcf405";
}

function standUp() {
    document.getElementById('boyImage').src = "https://res.cloudinary.com/dozmg7enq/image/upload/v1760867965/boy-stand-image_q5jgdg.png";
    document.getElementById('text-status').textContent = "STAND UP";
    document.getElementById('sit-down').style.backgroundColor = "#05fc74";
    document.getElementById('stand-up').style.backgroundColor = "#fcf405";
}