console.log("Sharma Cyber Hub Website Ready");


window.onload = function(){

    let button = document.createElement("a");

    button.innerHTML = "💬 WhatsApp";

    button.href = "https://wa.me/917618468400";

    button.target = "_blank";

    button.style.position = "fixed";
    button.style.bottom = "20px";
    button.style.right = "20px";
    button.style.background = "#25D366";
    button.style.color = "white";
    button.style.padding = "15px 25px";
    button.style.borderRadius = "50px";
    button.style.textDecoration = "none";
    button.style.fontWeight = "bold";
    button.style.zIndex = "1000";

    document.body.appendChild(button);

}
