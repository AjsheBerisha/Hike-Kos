function showInfo(id){
    let info = document.getElementById(id);
    let popup = document.getElementById("detailsPopup");
    let popupInfo = document.getElementById("popupInfo");

    let trailName = info.parentElement.querySelector("h3").innerText;

    popupInfo.innerHTML = "<h2>" + trailName+ "</h2>" +info.innerHTML;

    popup.hidden = false;
}
function closeInfo(){
    document.getElementById("detailsPopup").hidden = true;
}


//Funksioni per Searchin

function searchTrails(){
    let search = document.getElementById("searchInput").value.toLowerCase();
    let trails = document.querySelectorAll(".trail");

    for(let i=0; i<trails.length; i++){
        let name = trails[i].querySelector("h3").innerText.toLowerCase();

        if(name.includes(search)){
            trails[i].style.display = "block";
        }
        else{
            trails[i].style.display = "none";

        }
    }
}