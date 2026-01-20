import React from "react";
import styled from "styled-components";
import LoadingItem from "./LoadingPage/LoadingItem";

const LoadingContainer = styled.ul`
  display: flex;
  flex-direction: column;
  row-gap: 12px;
  padding-top: 22px;

  li {
    display: flex;
    column-gap: 16px;
  }
`;

export default function LoadingPage() {
  return (
    <LoadingContainer>
      <LoadingItem></LoadingItem>
      <LoadingItem></LoadingItem>
      <LoadingItem></LoadingItem>
      <LoadingItem></LoadingItem>
      <LoadingItem></LoadingItem>
      <LoadingItem></LoadingItem>
      <LoadingItem></LoadingItem>
    </LoadingContainer>
  );
}
