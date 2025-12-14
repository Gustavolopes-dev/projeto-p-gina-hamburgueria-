const list = document.querySelector('.image-food')
const buttonShowAll = document.querySelector('#show-all')
const buttonDescount = document.querySelector('#discount')
const buttonTotal = document.querySelector('#total')
const buttonSelect = document.querySelector('#select')


function formateCurrency(value){
  const newValue = value.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})
  return newValue
}


function showAll(productsArray) {
  let myLi = ''

  productsArray.forEach((product) => {
    myLi += `
         <li class="image"> 
            <img class="big-food" src=" ${product.src} ">
            <p> ${product.name}</p>
            <p class="money"><strong> R$ ${formateCurrency(product.price)}</strong></p>
        </li>
        `

  })

  list.innerHTML = myLi;

}

function showDescount() {
  const newPrice = menuOptions.map((product) => ({
    ...product,
    price: product.price * 0.9,

  }))

  showAll(newPrice)
}

function sumAllItems() {
  const totalValue = menuOptions.reduce((acc, product) => acc + product.price, 0)
  list.innerHTML = `
         <li class="image"> 
         <p>O valor total dos produtos é R$ ${formateCurrency(totalValue)}</p>
         </li>
        `

  console.log(`O valor total dos produtos é R$ ${totalValue}`)
}

function selectVegan() {
  const veganItems = menuOptions.filter((product) => product.vegan)
  showAll(veganItems)

  console.log(veganItems)
}



buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonDescount.addEventListener('click', showDescount)
buttonTotal.addEventListener('click', sumAllItems)
buttonSelect.addEventListener('click', selectVegan )

