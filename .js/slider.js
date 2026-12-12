let fotografite =[
    "images/malet.jpg",
    "images/malet2.jpg",
    "images/gjeravica.jpg",
    "images/vjellaku.jpg"
];

let index=0;

function fotoPas(){
    index++;

    if(index>= fotografite.length){
        index=0;
    }

    document.getElementById("foto").src = fotografite[index];
}
setInterval(fotoPas, 3000);