const API_KEY = '54251373-2a4c32186818dc40d01b0d483';
let page = 1
const per_page = 100
const listEl = document.querySelector(".list")
const btnEl = document.querySelector(".btn")

// fetch(`https://pixabay.com/api/?key=${API_KEY}&page=${page}&per_page=${per_page}`).then((res) => res.json()).then((res) => console.log(res))

function getPicturesApi() {
   return fetch(`https://pixabay.com/api/?key=${API_KEY}&page=${page}&per_page=${per_page}&orientation=horizontal`).then((res) => res.json())
}

getPicturesApi().then((res) => createImages(res.hits))

function createImages(array) {
    const item = array.map(({largeImageURL, tags}) => {
        return`   <li class="item">
      <img src="${largeImageURL}" alt="${tags}" class="img">
   </li>`
    }).join("")
    listEl.insertAdjacentHTML("beforeend", item)
}

btnEl.addEventListener('click', onClick)

function onClick() { 
    page += 1
    getPicturesApi().then((res) => {
        console.log(res.hits.length);
        
        if(res.hits.length < 100) {
            btnEl.style.display="none"
            return
        } 
        createImages(res.hits)
    })

}

