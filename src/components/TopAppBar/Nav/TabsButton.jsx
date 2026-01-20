import React from "react";
import styled from "styled-components";

const TabButton = styled.button`
  width: 100%;
  display: block;
  padding-block: 8px;
  padding-inline: 12px;
  color: ${(props) =>
    props.$isActive ? "var(--primary-color)" : "var(--grey-color)"};
  font-weight: ${(props) => (props.$isActive ? 600 : 500)};
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: var(--focus-color);
    opacity: ${(props) => (props.$isActive ? 1 : 0)};
  }
`;

export default function TabsButton({ children, onClick, isActive }) {
  return (
    <TabButton $isActive={isActive} onClick={onClick}>
      {children}
    </TabButton>
  );
}
