import React from "react";
import styled from "styled-components";

const ErrorPageContainer = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 12px;
  align-items: center;
  justify-content: center;
  min-height: ${(props) =>
    props.$topAppBarHeight ? `calc(100vh - ${props.$topAppBarHeight}px)` : 0};
`;

const TopText = styled.p`
  font-weight: 600;
  font-size: 17px;
  line-height: 22px;
`;

const CenterText = styled.p`
  font-weight: 400;
  font-size: 16px;
  color: var(--grey-color);
`;

const TryAgainButton = styled.button`
  font-weight: 600;
  font-size: 16px;
  color: var(--focus-color);
  cursor: pointer;
`;

export default function ErrorPage({
  src,
  topText,
  centerText,
  buttonText,
  setTryAgain,
  topAppBarHeight,
}) {
  return (
    <ErrorPageContainer $topAppBarHeight={topAppBarHeight}>
      <img src={src} alt="" width={56} height={56} />
      <TopText>{topText}</TopText>
      <CenterText>{centerText}</CenterText>
      {buttonText && (
        <TryAgainButton onClick={() => setTryAgain(true)}>
          {buttonText}
        </TryAgainButton>
      )}
    </ErrorPageContainer>
  );
}
