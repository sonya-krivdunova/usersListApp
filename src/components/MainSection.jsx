import React from "react";
import LoadingPage from "./MainSection/LoadingPage";
import ErrorPage from "./MainSection/ErrorPage";
import UsersPage from "./MainSection/UsersPage";

export default function MainSection({
  selectedFilter,
  users,
  error,
  loading,
  searchValue,
  setSearchValue,
  setTryAgain,
  topAppBarHeight,
}) {
  if (error) {
    return (
      <ErrorPage
        src={"./flying-sauce.png"}
        topText={"Какой-то сверхразум все сломал"}
        centerText={"Постараемся быстро починить"}
        buttonText={"Попробовать снова"}
        setTryAgain={setTryAgain}
        topAppBarHeight={topAppBarHeight}
      />
    );
  }

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <UsersPage
      users={users}
      selectedFilter={selectedFilter}
      searchValue={searchValue}
      setSearchValue={setSearchValue}
      topAppBarHeight={topAppBarHeight}
    />
  );
}
