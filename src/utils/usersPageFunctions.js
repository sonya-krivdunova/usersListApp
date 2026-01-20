export function alphabetSorted(array) {
  const alphabetSorted = array.sort((a, b) => {
    let firstNameCompare = a.firstName.localeCompare(b.firstName);
    if (firstNameCompare !== 0) return firstNameCompare;
    return a.lastName.localeCompare(b.lastName);
  });
  return alphabetSorted;
}

export function birthdaySorted(array, year, today) {
  const birthdaySorted = array.sort((a, b) => {
    const dateA = new Date(a.birthday);
    const dateB = new Date(b.birthday);
    dateA.setFullYear(year);
    dateB.setFullYear(year);
    if (dateA < today) {
      dateA.setFullYear(year + 1);
    }
    if (dateB < today) {
      dateB.setFullYear(year + 1);
    }
    return dateA - dateB;
  });
  return birthdaySorted;
}

export function getIndexOfFirstNextYearBirthday(list, year, today) {
  function isFirstNextYearBirthday(element) {
    const date = new Date(element.birthday);
    date.setFullYear(year);
    if (date < today) {
      return true;
    }
  }
  return list.findIndex(isFirstNextYearBirthday);
}

export function formatBirthday(userBirthday) {
  return `${new Date(userBirthday).getDate()} ${new Date(userBirthday)
    .toLocaleDateString("ru-RU", { month: "long" })
    .slice(0, 3)}`;
}

export function formatPosition(userPosition) {
  return userPosition.charAt(0).toUpperCase() + userPosition.slice(1);
}

export function getSearchResult(array, inputValue) {
  const filteredArray = array.filter((user) => {
    let userFullName = user.firstName + " " + user.lastName;
    return (
      user.firstName.toLowerCase().slice(0, inputValue.length) ==
        inputValue.toLowerCase() ||
      user.lastName.toLowerCase().slice(0, inputValue.length) ==
        inputValue.toLowerCase() ||
      user.userTag.toLowerCase().slice(0, inputValue.length) ==
        inputValue.toLowerCase() ||
      userFullName.toLowerCase().slice(0, inputValue.length) ==
        inputValue.toLowerCase()
    );
  });
  return filteredArray;
}