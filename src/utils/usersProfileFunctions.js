export function formatPosition(userPosition) {
  return userPosition.charAt(0).toUpperCase() + userPosition.slice(1);
}

export function formatPhone(phone) {
    return `${phone.slice(0, 2)} (${phone.slice(2, 5)}) ${phone.slice(
      5,
      8,
    )} ${phone.slice(8, 10)} ${phone.slice(10, 12)}`;
}

export function formatBirthday(userBirthday, months) {
    const birthday = new Date(userBirthday);
    return `${birthday.getDate()} ${months[birthday.getMonth()]}
        ${birthday.getFullYear()}`;
}

export function getAge(userBirthday) {
    const birthday = new Date(userBirthday);
    const today = new Date();
    const age = today.getFullYear() - birthday.getFullYear();
    const currentYear = today.getFullYear();
    if (today >= birthday.setFullYear(currentYear)) {
      return age;
    } else {
      return age - 1;
    }
}

export function getAgeWord(userBirthday) {
    const age = getAge(userBirthday);
    const cases = ["год", "года", "лет"];
    switch (age % 10) {
      case 1:
        return cases[0];
      case 2:
      case 3:
      case 4:
        return cases[1];
      default:
        return cases[2];
    }
}