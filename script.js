async function fetchData() {
  let data = await fetch("https://jsonplaceholder.typicode.com/users");
  let jsonData = await data.json();
  let userName = jsonData.map((user) => user.name);
  console.log(userName);
}
fetchData();
