import React, { useState } from "react";
import styled from "styled-components";
import FilterIcon from "./SearcnBar/FilterIcon";
import SearchIcon from "./SearcnBar/SearchIcon";

const SearchContainer = styled.div`
  display: flex;
  margin-top: 18px;
  align-items: stretch;
`;

const SearchIconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--topAppBar-color);
  border-radius: 16px 0 0 16px;
  padding: 8px 8px 8px 12px;
`;

const SearchInput = styled.input`
  display: block;
  width: 100%;
  padding-block: 10px;

  border: none;
  background-color: var(--topAppBar-color);

  font-family: inherit;
  font-weight: 400;

  &:focus {
    outline: none;
    caret-color: var(--focus-color);
  }

  &::placeholder {
    color: var(--placeholder-color);
    font-weight: 500;
  }
`;

const SearchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--topAppBar-color);
  border-radius: 0 16px 16px 0;
  padding: 8px 12px;
`;

export default function SearchBar({
  openModal,
  selectedFilter,
  setSearchValue,
  searchValue,
}) {
  const [inputFocus, setInputFocus] = useState(false);

  return (
    <SearchContainer>
      <SearchIconContainer>
        <SearchIcon
          searchIconColor={
            inputFocus ? "var(--black-color)" : "var(--placeholder-color)"
          }
        />
      </SearchIconContainer>
      <SearchInput
        type="text"
        placeholder="Введи имя, тег, почту..."
        value={searchValue}
        onChange={(e) => {
          setSearchValue(e.target.value);
        }}
        onFocus={() => setInputFocus(true)}
        onBlur={() => {
          if (!searchValue) {
            setInputFocus(false);
          }
        }}
      />
      <SearchButton onClick={openModal}>
        <FilterIcon selectedFilter={selectedFilter} />
      </SearchButton>
    </SearchContainer>
  );
}
