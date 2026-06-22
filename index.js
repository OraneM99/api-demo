async function getUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const userList = response.json();

    for (const oneUser in userList) {
        console.log(oneUser.name, oneUser.address);
   }
}

getUsers();