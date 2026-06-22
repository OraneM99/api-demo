async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const userList = await response.json();

  // Parcours des utilisateurs pour afficher leurs informations
  for (user of userList) {
    const address = user.address;
    console.log(
      `Nom : ${user.name}, Adresse : ${address.street}, ${address.zipcode} ${address.city}`,
    );
  }
}

getUsers();

// Fonction qui retourne une chaîne de caractères contenant les noms complets des utilisateurs
async function getUsersName() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const userList = await response.json();

  const userNames = [];

  for (user of userList) {
    userNames.push(user.name);
  }
  return userNames;
}

getUsersName().then((userNames) => console.log(userNames));

// On recherche l'utilisateur par son email
async function searchUserByEmail(email) {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const userList = await response.json();

  // On cherche dans la liste le user qui a le même email
  const user = userList.find((user) => user.email == email);

  return user;
}

searchUserByEmail("Karley_Dach@jasper.info").then((user) => console.log(user));

// On recherche l'utilisateur par son username
async function searchUserByUsername(username) {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const userList = await response.json();

  // On cherche dans la liste le user qui a le même username
  const user = userList.find((user) => user.username == username);
  return user;
}

searchUserByUsername("Elwyn.Skiles").then((user) => console.log(user));
