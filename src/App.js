import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  const [books, setBooks] = useState([]);
  const [bookName, setBookName] = useState("");

  console.log(books);

  function addBooks() {
    setBooks(books.concat(bookName));
  }
  function deleteBook(index) {
    setBooks(
      books.filter(function (book, i) {
        return i != index;
      }),
    );
  }

  return (
    <div className="App">
      <input
        type="text"
        value={bookName}
        onInput={function (e) {
          setBookName(e.target.value);
        }}
      />
      <button onClick={addBooks}>+</button>
      <ol>
        {books.length > 0
          ? books.map(function (book, index) {
              return (
                <li>
                  {book}
                  <button
                    onClick={function () {
                      deleteBook(index);
                    }}
                  >
                    X
                  </button>
                </li>
              );
            })
          : "No books found"}
      </ol>
    </div>
  );
}

export default App;
