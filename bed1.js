 let a = document.getElementById("bedroom1")



 let b = [
    {
    img:"categroies imgs/bedroom mirror/bed1.jpeg",
    p:"Beautiful mirrors for your personal space, from full-length options to decorative pieces that complete your decor",
    anchor:"bed1.html",
    button:"view details"

 },
  {
    img:"categroies imgs/bedroom mirror/bed2.jpeg",
    p:"Beautiful mirrors for your personal space, from full-length options to decorative pieces that complete your decor",
    anchor:"bed2.html",
    button:"view details",

 },
  {
    img:"categroies imgs/bedroom mirror/bed3.jpeg",
    p:"Beautiful mirrors for your personal space, from full-length options to decorative pieces that complete your decor",
    anchor:"bed3.html",
    button:"view details"

 },
]
for(  var i = 0;i<b.length;i++){
    a.innerHTML+=`
    <div class="col-md-4 text-center">
        <div class="card C1">
          <div class="card-body">
            <img
              src="${b[i].img}"
              class="w-100 mt-3">

            <p class="cp">${b[i].p}.
            </p>
            <a href="${b[i].anchor}"><button class="mb-3">${b[i].button}</button></a>


          </div>
        </div>


   
   
   
   
   
   
   
   
   
   
   
    `


}