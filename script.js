const accept = document.querySelector('.in')
const reject = document.querySelector('.out')
const display = document.querySelector('.display-item')
const result = document.querySelector('.result-list')
const headingResult = document.querySelector('.heading-result')

let items = [
    // Mercearia
    { title: "Arroz", category: "Mercearia" },
    { title: "Feijão", category: "Mercearia" },
    { title: "Macarrão", category: "Mercearia" },
    { title: "Farinha de trigo", category: "Mercearia" },
    { title: "Açúcar", category: "Mercearia" },
    { title: "Sal", category: "Mercearia" },
    { title: "Azeite de oliva", category: "Mercearia" },
    { title: "Óleo de soja", category: "Mercearia" },
    { title: "Molho de tomate", category: "Mercearia" },
    { title: "Milho enlatado", category: "Mercearia" },
    { title: "Ervilha enlatada", category: "Mercearia" },
    { title: "Caldo de galinha", category: "Mercearia" },
    { title: "Pimenta-do-reino", category: "Mercearia" },
    { title: "Orégano", category: "Mercearia" },
    { title: "Fermento químico", category: "Mercearia" },
    { title: "Leite condensado", category: "Mercearia" },
    { title: "Creme de leite", category: "Mercearia" },
    { title: "Achocolatado em pó", category: "Mercearia" },
    { title: "Milho de pipoca", category: "Mercearia" },
    { title: "Filtro de café", category: "Mercearia" },
    { title: "Mostarda", category: "Mercearia" },
    { title: "Ketchup", category: "Mercearia" },
    { title: "Maionese", category: "Mercearia" },

    // Padaria
    { title: "Pão de forma", category: "Padaria" },
    { title: "Biscoito salgado", category: "Padaria" },
    { title: "Biscoito doce", category: "Padaria" },
    { title: "Torradas", category: "Padaria" },

    // Laticínios
    { title: "Leite", category: "Laticínios" },
    { title: "Queijo", category: "Laticínios" },
    { title: "Iogurte", category: "Laticínios" },
    { title: "Manteiga", category: "Laticínios" },
    { title: "Requeijão", category: "Laticínios" },
    { title: "Ovos", category: "Laticínios" },

    // Carnes e proteínas
    { title: "Carne moída", category: "Açougue" },
    { title: "Frango (peito ou coxa)", category: "Açougue" },
    { title: "Linguiça", category: "Açougue" },
    { title: "Peixe (filé)", category: "Açougue" },
    { title: "Bacon", category: "Açougue" },
    { title: "Carne bovina em bife", category: "Açougue" },

    // Hortifruti - Frutas
    { title: "Banana", category: "Frutas" },
    { title: "Maçã", category: "Frutas" },
    { title: "Laranja", category: "Frutas" },
    { title: "Mamão", category: "Frutas" },
    { title: "Abacate", category: "Frutas" },
    { title: "Uva", category: "Frutas" },
    { title: "Melancia", category: "Frutas" },
    { title: "Pêra", category: "Frutas" },
    { title: "Bergamota", category: "Frutas" },

    // Hortifruti - Legumes e Verduras
    { title: "Alface", category: "Verduras" },
    { title: "Tomate", category: "Verduras" },
    { title: "Cenoura", category: "Verduras" },
    { title: "Batata", category: "Verduras" },
    { title: "Cebola", category: "Verduras" },
    { title: "Alho", category: "Verduras" },
    { title: "Couve", category: "Verduras" },
    { title: "Brócolis", category: "Verduras" },
    { title: "Abobrinha", category: "Verduras" },
    { title: "Chuchu", category: "Verduras" },

    // Bebidas
    { title: "Café", category: "Bebidas" },
    { title: "Chá", category: "Bebidas" },
    { title: "Refrigerante", category: "Bebidas" },
    { title: "Suco de frutas", category: "Bebidas" },
    { title: "Água mineral", category: "Bebidas" },
    { title: "Cerveja", category: "Bebidas" },
    { title: "Água de coco", category: "Bebidas" },

    // Limpeza
    { title: "Detergente", category: "Limpeza" },
    { title: "Sabão em pó", category: "Limpeza" },
    { title: "Desinfetante", category: "Limpeza" },
    { title: "Água sanitária", category: "Limpeza" },
    { title: "Esponja de cozinha", category: "Limpeza" },
    { title: "Saco de lixo", category: "Limpeza" },
    { title: "Lustra móveis", category: "Limpeza" },
    { title: "Limpa vidros", category: "Limpeza" },
    { title: "Vassoura", category: "Limpeza" },
    { title: "Rodo", category: "Limpeza" },

    // Higiene pessoal
    { title: "Papel higiênico", category: "Higiene" },
    { title: "Sabonete", category: "Higiene" },
    { title: "Shampoo", category: "Higiene" },
    { title: "Condicionador", category: "Higiene" },
    { title: "Creme dental", category: "Higiene" },
    { title: "Escova de dentes", category: "Higiene" },
    { title: "Desodorante", category: "Higiene" },
    { title: "Fio dental", category: "Higiene" },
    { title: "Hastes flexíveis", category: "Higiene" },
    { title: "Lenço umedecido", category: "Higiene" },

    // Outros / Utilidades
    { title: "Papel toalha", category: "Utilidades" },
    { title: "Filme plástico", category: "Utilidades" },
    { title: "Papel alumínio", category: "Utilidades" },
    { title: "Velas", category: "Utilidades" },
    { title: "Fósforos", category: "Utilidades" },
    { title: "Isqueiro", category: "Utilidades" },
    { title: "Saco para freezer", category: "Utilidades" },

    // Lanches / Outros
    { title: "Salgadinho", category: "Lanches" },
    { title: "Chocolate", category: "Lanches" }
]

let newItems = []

accept.addEventListener("click", addToItemsList)
reject.addEventListener("click", rejectItems)

function emptyChecking() {
    let itemsIsNotEmpty = items.length > 0

    if (itemsIsNotEmpty) {
        display.innerHTML = `
			<p>${items[0].title}</p>
		`
    } else {
        display.innerHTML = `
			<p>Lista finalizada</p>
		`
        accept.setAttribute("disabled", "")
        reject.setAttribute("disabled", "")

        mountShopList()
    }
}

function addToItemsList() {
    newItems.push(items[0])
    items.shift()
    emptyChecking()
}

function rejectItems() {
    items.shift()
    emptyChecking()
}
function mountShopList() {
    headingResult.innerHTML = `<h2>Comprar</h2>`
    for (i = 0; i < newItems.length; i++) {
        result.innerHTML += `<li>${newItems[i].title} - ${newItems[i].category}</li>`
        console.log(newItems)
    }
}

emptyChecking()
