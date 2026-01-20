export const getUsers = function(setError, setLoading, setUsers, setTryAgain, selectedTab) {
    const options = {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    };

    const tabToUrlMap = {
    all: "https://stoplight.io/mocks/kode-frontend-team/koder-stoplight/86566464/users?__example=all",
    designers:
      "https://stoplight.io/mocks/kode-frontend-team/koder-stoplight/86566464/users?__example=design",
    analysts:
      "https://stoplight.io/mocks/kode-frontend-team/koder-stoplight/86566464/users?__example=analytics",
    managers:
      "https://stoplight.io/mocks/kode-frontend-team/koder-stoplight/86566464/users?__example=management",
    ios: "https://stoplight.io/mocks/kode-frontend-team/koder-stoplight/86566464/users?__example=ios",
    android:
      "https://stoplight.io/mocks/kode-frontend-team/koder-stoplight/86566464/users?__example=android",
    };

    setError(null);
    setLoading(true);

    fetch(tabToUrlMap[selectedTab], options)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        return response.json();
      })
      .then((result) => {
        if (result && Array.isArray(result.items)) {
          setUsers(result.items);
        } else if (Array.isArray(result)) {
          setUsers(result);
        } else {
          throw new Error("Неверный формат данных от сервера");
        }
        setError(null);
      })
      .catch((error) => {
        console.error("Ошибка загрузки данных:", error);
        setError(error.message);
        setUsers([]);
      })
      .finally(() => {
        setLoading(false);
        setTryAgain(false);
      });
}