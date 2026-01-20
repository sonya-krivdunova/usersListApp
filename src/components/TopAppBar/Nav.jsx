import React from "react";
import styled from "styled-components";
import TabsButton from "./Nav/TabsButton";

const NavContainer = styled.nav`
  margin-top: 14px;
  border-top: 5px;
  position: relative;
`;

const TabsList = styled.ul`
  display: flex;
`;

export default function Nav({ selectedTab, onTabChange }) {
  const buttons = [
    { id: 1, text: "Все", department: "all" },
    { id: 2, text: "Designers", department: "designers" },
    { id: 3, text: "Analysts", department: "analysts" },
    { id: 4, text: "Managers", department: "managers" },
    { id: 5, text: "iOS", department: "ios" },
    { id: 6, text: "Android", department: "android" },
  ];

  const buttonsList = buttons.map((button) => (
    <li key={button.id}>
      <TabsButton
        onClick={() => {
          onTabChange(button.department);
        }}
        isActive={selectedTab == button.department ? true : false}
      >
        {button.text}
      </TabsButton>
    </li>
  ));

  return (
    <NavContainer>
      <TabsList>{buttonsList}</TabsList>
    </NavContainer>
  );
}
