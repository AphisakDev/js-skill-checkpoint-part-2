// เริ่มเขียนโค้ดตรงนี้
async function getUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        console.log(data)

        const result = data
           .map((user) => user.name)
           .filter((name) => name.length > 17)

        return result;
           
    } catch (error) {
        console.log(error);
    }
}

console.log(await getUsers());
