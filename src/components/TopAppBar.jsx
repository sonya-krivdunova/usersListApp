import React, { forwardRef } from "react";
import { isDesktop, isMobile } from "react-device-detect";
import styled from "styled-components";
import { Container } from "../App";
import Nav from "./TopAppBar/Nav";
import SearchBar from "./TopAppBar/SearchBar";

const H1 = styled.h1`
  font-weight: 700;
  font-size: 24px;
  line-height: 28px;
  padding-top: 16px;
`;

const TopAppBar = forwardRef(function TopAppBar(
  {
    selectedTab,
    onTabChange,
    openModal,
    selectedFilter,
    searchValue,
    setSearchValue,
  },
  ref,
) {
  const deviceType = isDesktop ? "desktop" : isMobile ? "mobile" : "unknown";
  return (
    <Container ref={ref}>
      {deviceType === "desktop" && <H1>Поиск</H1>}
      <SearchBar
        openModal={openModal}
        selectedFilter={selectedFilter}
        searchValue={searchValue}
        setSearchValue={setSearchValue}
      />
      <Nav selectedTab={selectedTab} onTabChange={onTabChange} />
    </Container>
  );
});

export default TopAppBar;
