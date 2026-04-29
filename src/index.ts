import express from "express";
import type  { Bookmark } from "./bookmark";

const app = express();

app.use(express.json());

const port = 3000;

let bookmarks: Bookmark[] = [
  { id: 1, url: "https://expressjs.com", title: "Express.js", tag: "node" },
  {
    id: 2,
    url: "https://typescriptlang.org",
    title: "TypeScript",
    tag: "typescript",
  },
  { id: 3, url: "https://developer.mozilla.org", title: "MDN Web Docs" },
];

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

// GET /
app.get("/", (req, res) => {
    res.send("Hello World");
});

// GET /bookmarks OR // GET /bookmarks?tag=tag
app.get("/bookmarks", (req, res) => {
    const tag = req.query.tag as string | undefined;
    if (tag) {
        const filtered = bookmarks.filter(bm => bm.tag === tag);
        //return res.status(200).json(filtered);
        res.status(200).json(filtered);
        return;
    }

    res.status(200).json(bookmarks);
});

// GET /bookmarks/123
app.get("/bookmarks/:id", (req, res) => {
    const id = Number(req.params.id);
    const  bookmark = bookmarks.find((bm) => bm.id === id);

    if (!bookmark) {
        res.status(404).json({"status": 404, "error": `Bookmark with id ${id} not found`});
        return;
    }

    res.status(200).json(bookmark);
});

// POST /bookmarks
app.post("/bookmarks", (req, res) => {
    const newBookmark = req.body;

    if (!newBookmark.url) {
        res.status(400).json({ "error": "Missing required field: url" });
        return;
    }

    if (!newBookmark.title) {
        res.status(400).json({ "error": "Missing required field: title" });
        return;
    }

    const newId = bookmarks.length + 1;
    newBookmark.id = newId;
    bookmarks.push(newBookmark);
    res.status(201).json(newBookmark);
});

// DELETE /bookmarks/123
app.delete("/bookmarks/:id", (req, res) => {
    const id = Number(req.params.id);
    bookmarks = bookmarks.filter((bookmark) => bookmark.id !== id);
    res.status(204).send();
});

// PATCH /bookmarks/123
app.patch("/bookmarks/:id", (req, res) => {
    const id = Number(req.params.id);
    const bookmarkUpdate = req.body;
    const bookmark: Bookmark = bookmarks.filter((bookmark) => bookmark.id === id)[0]; // ??? - use find()?

    if (!bookmark) {
        res.status(404).json({"status": 404, "error": `Bookmark with id ${id} not found`});
        return;
    }

    bookmark.url = bookmarkUpdate.url ? bookmarkUpdate.url : bookmark.url;
    bookmark.title = bookmarkUpdate.title ? bookmarkUpdate.title : bookmark.title;
    bookmark.tag = bookmarkUpdate.tag ? bookmarkUpdate.tag : bookmark.tag;

    bookmarks = bookmarks.filter((bm) => bm.id !== id);
    bookmarks.push(bookmark);

    res.status(201).json(bookmark);
})