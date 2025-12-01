// src/components/SearchBar.jsx
import React from "react";
import { Form } from "react-bootstrap";

const SearchBar = ({ searchText, setSearchText }) => {
  return (
    <Form className="my-4">
      <Form.Control
        type="text"
        placeholder="Buscar artesanías (ej. bordado, taza, jaguar)..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
    </Form>
  );
};

export default SearchBar;
