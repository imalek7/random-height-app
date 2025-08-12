document.getElementById('userForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const fullname = document.getElementById('fullname').value;
    const randomHeight = Math.floor(Math.random() * (200 - 100 + 1)) + 100;

    document.getElementById('result').innerText = `طولك العشوائي هو: ${randomHeight} سم`;

    await fetch('/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, fullname, randomHeight })
    });
});
