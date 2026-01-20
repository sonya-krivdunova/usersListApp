import React from "react";
import { Link, useParams } from "react-router-dom";
import styled from "styled-components";
import { Container } from "../App";
import {
  formatPosition,
  formatPhone,
  formatBirthday,
  getAge,
  getAgeWord,
} from "../utils/usersProfileFunctions";
import BackIcon from "./UserProfile/BackIcon";
import PhoneIcon from "./UserProfile/PhoneIcon";
import StarIcon from "./UserProfile/StarIcon";

const TopContainer = styled.div`
  background-color: var(--topAppBar-color);
  & * {
    background-color: inherit;
  }
`;

const BackLink = styled(Link)`
  cursor: pointer;
  display: inline-flex;
  margin: 22px 0px 26px 8px;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 32px;
`;

const NikName = styled.div`
  display: flex;
  column-gap: 4px;
  align-items: flex-end;
  margin: 24px 0 12px 0;
`;

const Name = styled.p`
  font-weight: 700;
  font-size: 24px;
  line-height: 28px;
`;

const Nik = styled.p`
  font-weight: 400;
  font-size: 17px;
  line-height: 22px;
  color: var(--grey-color);
`;

const Position = styled.p`
  font-weight: 400;
  font-size: 13px;
  line-height: 16px;
  color: var(--userDepartment-color);
`;

const MainContainer = styled.div`
  padding: 26px 4px 0px 0px;
  display: flex;
  justify-content: space-between;
`;

const FlexColumnContainer = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 44px;
`;

const FlexContainer = styled.div`
  display: flex;
  column-gap: 12px;
  align-items: center;
`;

const Text = styled.p`
  font-size: 16px;
  color: ${(props) => props.$color || "inherit"};
`;

const PhoneLink = styled.a`
  font-size: 16px;
`;

export default function UserProfile({ users }) {
  const params = useParams();
  const userId = params.userId;
  const user = users.find((item) => item.id === userId);

  const months = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];

  return (
    <>
      <TopContainer>
        <Container>
          <BackLink to="/">
            <BackIcon />
          </BackLink>
          <UserInfo>
            <img
              src="/avatar.png"
              alt=""
              width={104}
              height={104}
              style={{
                backgroundColor: "var(--topAppBar-color)",
                boxShadow: "0px 8px 12px 0px rgba(22, 30, 52, 0.08)",
                borderRadius: "104px",
              }}
            />
            <NikName>
              <Name>{`${user.firstName} ${user.lastName}`}</Name>
              <Nik>{user.userTag}</Nik>
            </NikName>
            <Position>{formatPosition(user.position)}</Position>
          </UserInfo>
        </Container>
      </TopContainer>
      <Container>
        <MainContainer>
          <FlexColumnContainer>
            <FlexContainer>
              <PhoneIcon />
              <PhoneLink href={"tel:" + user.phone}>
                {formatPhone(user.phone)}
              </PhoneLink>
            </FlexContainer>
            <FlexContainer>
              <StarIcon />
              <Text>{formatBirthday(user.birthday, months)}</Text>
            </FlexContainer>
          </FlexColumnContainer>
          <Text $color={"var(--grey-color)"}>{`${getAge(
            user.birthday,
          )} ${getAgeWord(user.birthday)}`}</Text>
        </MainContainer>
      </Container>
    </>
  );
}
