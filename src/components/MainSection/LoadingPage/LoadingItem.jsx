import React from "react";
import styled from "styled-components";

const Loading = styled.div`
  background: var(--linear-gradient);
  border-radius: 50px;
`;

const LoadingAvatar = styled(Loading)`
  width: 72px;
  height: 72px;
`;

const LoadingNikName = styled(Loading)`
  width: 144px;
  height: 16px;
  margin-top: 19px;
  margin-bottom: 6px;
`;

const LoadingDepartment = styled(Loading)`
  width: 80px;
  height: 12px;
`;

export default function LoadingItem() {
  return (
    <li>
      <LoadingAvatar />
      <div>
        <LoadingNikName />
        <LoadingDepartment />
      </div>
    </li>
  );
}
