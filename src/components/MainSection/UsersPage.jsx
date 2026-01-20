import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import {
  alphabetSorted,
  birthdaySorted,
  getIndexOfFirstNextYearBirthday,
  formatBirthday,
  formatPosition,
  getSearchResult,
} from "../../utils/usersPageFunctions";
import ErrorPage from "./ErrorPage";

const Content = styled.ul`
  display: flex;
  flex-direction: column;
  row-gap: 12px;
  padding-block: 22px;

  li {
    display: flex;
    justify-content: space-between;
  }
`;

const UserNikName = styled.div`
  display: flex;
  align-items: flex-end;
  column-gap: 4px;
  padding-top: 16px;
`;

const UserName = styled.p`
  font-size: 16px;
`;

const UserNik = styled.p`
  font-size: 14px;
  line-height: 18px;
  color: var(--grey-color);
`;

const UserPosition = styled.p`
  font-weight: 400;
  font-size: 13px;
  line-height: 16px;
  color: var(--userDepartment-color);
  margin-top: 3px;
`;

const UserBirthday = styled.p`
  font-weight: 400;
  color: var(--userDepartment-color);
  margin-right: 4px;
  margin-top: 22px;
`;

const UserLink = styled(Link)`
  display: flex;
  column-gap: 16px;
`;

const YearContainer = styled.div`
  margin-top: 18px;
  margin-bottom: 22px;
  display: flex;
  justify-content: space-between;
  padding-inline: 24px;
`;

const Year = styled.p`
  color: var(--placeholder-color);
  margin-inline: 74px;
`;

const Line = styled.div`
  width: 100%;
  background-color: var(--placeholder-color);
  height: 1px;
  margin: auto;
`;

export default function UsersPage({
  selectedFilter,
  users,
  searchValue,
  topAppBarHeight,
}) {
  const today = new Date();
  const year = today.getFullYear();
  let indexAfterLine;
  let sortedUsersList;

  if (selectedFilter === "alphabet") {
    if (searchValue) {
      sortedUsersList = alphabetSorted(getSearchResult(users, searchValue));
    } else {
      sortedUsersList = alphabetSorted(users);
    }
  } else if (selectedFilter === "birthday") {
    if (searchValue) {
      sortedUsersList = birthdaySorted(
        getSeacrhResult(users, searchValue),
        year,
        today,
      );
      indexAfterLine = getIndexOfFirstNextYearBirthday(
        sortedUsersList,
        year,
        today,
      );
    } else {
      sortedUsersList = birthdaySorted(users, year, today);
      indexAfterLine = getIndexOfFirstNextYearBirthday(
        sortedUsersList,
        year,
        today,
      );
    }
  }

  const usersList = sortedUsersList.map((user, index) => (
    <React.Fragment key={user.id}>
      {indexAfterLine !== -1 &&
        index == indexAfterLine &&
        selectedFilter === "birthday" && (
          <YearContainer>
            <Line></Line>
            <Year>{year + 1}</Year>
            <Line></Line>
          </YearContainer>
        )}
      <li>
        <UserLink to={`/users/${user.id}`}>
          <img src="/avatar.png" alt="" width={72} height={72} />
          <div>
            <UserNikName>
              <UserName>{`${user.firstName} ${user.lastName}`}</UserName>
              <UserNik>{user.userTag}</UserNik>
            </UserNikName>
            <UserPosition>{formatPosition(user.position)}</UserPosition>
          </div>
        </UserLink>
        {selectedFilter === "birthday" && (
          <UserBirthday>{formatBirthday(user.birthday)}</UserBirthday>
        )}
      </li>
    </React.Fragment>
  ));

  if (sortedUsersList.length != 0) {
    return <Content>{usersList}</Content>;
  } else {
    return (
      <ErrorPage
        src={"./search.png"}
        topText={"Мы никого не нашли"}
        centerText={"Попробуй скорректировать запрос"}
        topAppBarHeight={topAppBarHeight}
      />
    );
  }
}
