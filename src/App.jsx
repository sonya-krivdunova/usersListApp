import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import styled from "styled-components";
import "./App.css";
import { getUsers } from "./services/api.js";
import TopAppBar from "./components/TopAppBar";
import MainSection from "./components/MainSection";
import ModalWindow from "./components/ModalWindow";
import UserProfile from "./components/UserProfile";

export const Container = styled.div`
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: 16px;
`;

const Line = styled.div`
  position: relative;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    background-color: var(--placeholder-color);
    height: 0.3px;
    width: 100%;
  }
`;

export default function App() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState("all");
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("alphabet");
  const [searchValue, setSearchValue] = useState();
  const [tryAgain, setTryAgain] = useState(false);
  const [topAppBarHeight, setTopAppBarHeight] = useState(0);
  const topAppBarRef = useRef(null); //ссылка на DOM-элемент

  useEffect(() => {
    getUsers(setError, setLoading, setUsers, setTryAgain, selectedTab);
  }, [selectedTab, selectedFilter, searchValue, tryAgain]);

  useEffect(() => {
    if (topAppBarRef.current) {
      setTopAppBarHeight(topAppBarRef.current.offsetHeight);

      const resizeObserver = new ResizeObserver(() => {
        setTopAppBarHeight(topAppBarRef.current.offsetHeight);
      });
      resizeObserver.observe(topAppBarRef.current);

      return () => resizeObserver.disconnect();
    }
  }, []);

  function openModal() {
    setModalIsOpen(true);
  }

  function closeModal() {
    setModalIsOpen(false);
  }

  function handleRadioChange(event) {
    setSelectedFilter(event.target.value);
    closeModal();
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <TopAppBar
                selectedTab={selectedTab}
                onTabChange={setSelectedTab}
                openModal={openModal}
                selectedFilter={selectedFilter}
                searchValue={searchValue}
                setSearchValue={setSearchValue}
                ref={topAppBarRef}
              />
              <Line />
              <Container>
                <MainSection
                  selectedTab={selectedTab}
                  selectedFilter={selectedFilter}
                  users={users}
                  loading={loading}
                  error={error}
                  searchValue={searchValue}
                  setSearchValue={setSearchValue}
                  setTryAgain={setTryAgain}
                  topAppBarHeight={topAppBarHeight}
                />
              </Container>
              <ModalWindow
                modalIsOpen={modalIsOpen}
                closeModal={closeModal}
                selectedFilter={selectedFilter}
                handleRadioChange={handleRadioChange}
              />
            </>
          }
        ></Route>
        <Route
          path="/users/:userId"
          element={<UserProfile users={users} />}
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}
