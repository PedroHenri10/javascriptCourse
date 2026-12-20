const title = document.querySelector('.section-title h1')
const btnContainer = document.querySelector('.btn-container')
const container = document.querySelector('.container')
let index = 0
let pages = []

const paginate = (followers) => {
    const itemsPerPage = 9
    const numberOfPages = Math.ceil(followers.length / itemsPerPage)
    return Array.from({ length: numberOfPages }, (_, pageIndex) => {
        const start = pageIndex * itemsPerPage
        return followers.slice(start, start + itemsPerPage)
    })
}

const displayFollowers = (followers) => {
    container.innerHTML = followers.map((person) => {
        const { avatar_url, login, html_url } = person
        return `<article class="card"><img src="${avatar_url}" alt="${login}" /><h4>${login}</h4><a href="${html_url}" class="btn" target="_blank" rel="noopener noreferrer">view profile</a></article>`
    }).join('')
}

const displayButtons = () => {
    const buttons = pages.map((_, pageIndex) =>
        `<button class="page-btn ${index === pageIndex ? 'active-btn' : ''}" data-index="${pageIndex}">${pageIndex + 1}</button>`
    )
    buttons.unshift('<button class="prev-btn">prev</button>')
    buttons.push('<button class="next-btn">next</button>')
    btnContainer.innerHTML = buttons.join('')
}

const setupUI = () => {
    displayFollowers(pages[index])
    displayButtons()
}

const init = async () => {
    try {
        const url = 'https://api.github.com/users/john-smilga/followers?per_page=100'
        const response = await fetch(url)
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const followers = await response.json()
        if (!Array.isArray(followers)) throw new Error('Invalid followers response')
        title.textContent = 'pagination'
        pages = paginate(followers)
        setupUI()
    } catch (error) {
        console.error(error)
        title.textContent = 'Could not load followers'
        container.innerHTML = ''
        btnContainer.innerHTML = ''
    }
}

btnContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('page-btn')) {
        index = Number.parseInt(event.target.dataset.index, 10)
    }
    if (event.target.classList.contains('next-btn')) {
        index = index >= pages.length - 1 ? 0 : index + 1
    }
    if (event.target.classList.contains('prev-btn')) {
        index = index <= 0 ? pages.length - 1 : index - 1
    }
    setupUI()
})

window.addEventListener('load', init);