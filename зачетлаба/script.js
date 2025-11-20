// Данные книг
const booksData = [
    {
        id: 1,
        title: "Мастер и Маргарита",
        genre: "fantasy",
        description: "Роман Михаила Булгакова, сочетающий в себе элементы сатиры, фантастики и философской притчи. Действие происходит в Москве 1930-х годов и в древнем Иерусалиме.",
        image: "https://i.imgur.com/9B8cW8v.jpg"
    },
    {
        id: 2,
        title: "Преступление и наказание",
        genre: "romance",
        description: "Роман Фёдора Достоевского, одно из важнейших произведений мировой литературы. История бывшего студента Родиона Раскольникова, совершившего убийство.",
        image: "https://i.imgur.com/7V9Xa2J.jpg"
    },
    {
        id: 3,
        title: "1984",
        genre: "fantasy",
        description: "Антиутопический роман Джорджа Оруэлла, изображающий тоталитарное общество под постоянным контролем 'Большого Брата'. Классика политической сатиры.",
        image: "https://i.imgur.com/5qY9Q2W.jpg"
    },
    {
        id: 4,
        title: "Маленький принц",
        genre: "romance",
        description: "Философская сказка Антуана де Сент-Экзюпери, обращённая как к детям, так и к взрослым. История мальчика с далёкой планеты, путешествующего по Вселенной.",
        image: "https://i.imgur.com/3Q2Q2Z2.jpg"
    },
    {
        id: 5,
        title: "Гарри Поттер и философский камень",
        genre: "fantasy",
        description: "Первая книга серии о юном волшебнике Гарри Поттере, написанная Дж. К. Роулинг. История мальчика, узнавшего о своём магическом происхождении.",
        image: "https://i.imgur.com/8Y8Yc1F.jpg"
    },
    {
        id: 6,
        title: "Война и мир",
        genre: "romance",
        description: "Роман-эпопея Льва Толстого, описывающий русское общество в эпоху войн против Наполеона. Одно из величайших произведений русской литературы.",
        image: "https://i.imgur.com/2Z2Z2Z2.jpg"
    }
];

// Функция для создания карточки книги
function createBookCard(book) {
    return `
        <div class="book-card" data-id="${book.id}" data-genre="${book.genre}">
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}" loading="lazy">
            </div>
            <div class="book-content">
                <h3>${book.title}</h3>
                <p>${book.description}</p>
                <button class="details-btn">Подробнее</button>
            </div>
        </div>
    `;
}

// Функция для отображения книг
function displayBooks(books) {
    const booksGrid = document.getElementById('booksGrid');
    booksGrid.innerHTML = books.map(book => createBookCard(book)).join('');
    
    // Добавляем обработчики событий для кнопок "Подробнее"
    document.querySelectorAll('.details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const bookId = this.closest('.book-card').getAttribute('data-id');
            const book = books.find(b => b.id == bookId);
            alert(`Вы выбрали книгу: "${book.title}"\nЖанр: ${getGenreName(book.genre)}`);
        });
    });
}

// Функция для получения названия жанра
function getGenreName(genre) {
    const genres = {
        'fantasy': 'Фантастика',
        'detective': 'Детектив',
        'romance': 'Роман'
    };
    return genres[genre] || genre;
}

// Функция для фильтрации книг
function filterBooks() {
    const titleFilter = document.getElementById('bookTitle').value.toLowerCase();
    const genreFilter = document.getElementById('bookGenre').value;
    
    const filteredBooks = booksData.filter(book => {
        const matchesTitle = book.title.toLowerCase().includes(titleFilter);
        const matchesGenre = !genreFilter || book.genre === genreFilter;
        
        return matchesTitle && matchesGenre;
    });
    
    displayBooks(filteredBooks);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Обработчик формы фильтрации
    document.getElementById('filterForm').addEventListener('submit', function(e) {
        e.preventDefault();
        filterBooks();
    });
    
    // Обработчики для сброса фильтров при изменении
    document.getElementById('bookTitle').addEventListener('input', filterBooks);
    document.getElementById('bookGenre').addEventListener('change', filterBooks);
});