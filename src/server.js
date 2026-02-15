const express = require('express');
const {nanoid} = require('nanoid');

const app = express();
const PORT = 9000;

app.use(express.json());

const books = [];


// TAMBAH BUKU (POST /books)
app.post('/books', (req, res) => {
    const {
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        reading
    } = req.body;

    // Validasi name kosong
    // Validasi readPage > pageCount

    if (!name || !year || !author || !summary || !publisher || !pageCount || !readPage || !reading) {
        return res.status(400).json({
            status: "fail",
            message: "Gagal menambahkan buku. Mohon isi inputan yang kosong"
        });
    }
    if (readPage > pageCount) {
        return res.status(400).json({
            status: "fail",
            message: "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount"
        });
    }

    const id = nanoid(16);
    const insertedAt = new Date().toISOString();
    const updatedAt = insertedAt;
    const finished = pageCount === readPage;

    const newBook = {
        id,
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        finished,
        reading,
        insertedAt,
        updatedAt
    };

    books.push(newBook);

    return res.status(201).json({
        status: "success",
        message: "Buku berhasil ditambahkan",
        data: {
            bookId: id
        }
    });
});


// TAMPILKAN SEMUA BUKU (GET /books)

app.get('/books', (req, res) => {

    const result = books.map(book => ({
        id: book.id,
        name: book.name,
        publisher: book.publisher
    }));

    res.status(200).json({
        status: "success",
        data: {
            books: result
        }
    });
});


// DETAIL BUKU (GET /books/:id)
app.get('/books/:id', (req, res) => {
    const {id} = req.params;

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            status: "fail",
            message: "Buku tidak ditemukan"
        });
    }

    res.status(200).json({
        status: "success",
        data: {
            book
        }
    });
});


// UPDATE BUKU (PUT /books/:id)
app.put('/books/:id', (req, res) => {
    const {id} = req.params;
    const {
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        reading
    } = req.body;

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: "fail",
            message: "Buku tidak ditemukan. Gagal memperbarui buku."
        });
    }

    if (!name || !year || !author || !summary || !publisher || !pageCount || !readPage || !reading) {
        return res.status(400).json({
            status: "fail",
            message: "Gagal menambahkan buku. Mohon isi inputan yang kosong"
        });
    }

    if (readPage > pageCount) {
        return res.status(400).json({
            status: "fail",
            message: "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount"
        });
    }

    const updatedAt = new Date().toISOString();
    const finished = pageCount === readPage;

    books[index] = {
        id,
        name,
        year,
        author,
        summary,
        publisher,
        pageCount,
        readPage,
        finished,
        reading,
        insertedAt: books[index].insertedAt,
        updatedAt
    };

    res.status(200).json({
        status: "success",
        message: "Buku berhasil diperbarui"
    });
});


// HAPUS BUKU (DELETE /books/:id)
app.delete('/books/:id', (req, res) => {
    const {id} = req.params;

    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return res.status(404).json({
            status: "fail",
            message: "Buku tidak ditemukan, Buku gagal dihapus. "
        });
    }

    books.splice(index, 1);

    res.status(200).json({
        status: "success",
        message: "Selamat, Buku berhasil dihapus"
    });
});


// ==============================
app.listen(PORT, () => {
    console.log(`Server berjalan pada http://localhost:${PORT}`);
});
