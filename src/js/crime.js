import {addCriminal, searchByCriminalName} from './crime-client.js';

const searchInput = document.getElementById('search-term');
const resultsDiv = document.getElementById('search-results');

let timeoutId;

searchInput.addEventListener('input', () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(async () => {
        const query = searchInput.value.trim();
        if (!query) {
            resultsDiv.innerHTML = '';
            return;
        }

        const criminals = await searchByCriminalName(query);

        if (!criminals || criminals.length === 0) {
            resultsDiv.textContent = 'No criminals found.';
        } else {
            resultsDiv.innerHTML = `
    <table class="table table-bordered">
        <thead>
            <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Address</th>
            </tr>
        </thead>
        <tbody>
            ${criminals.map(c => `
                <tr>
                    <td>${c.name}</td>
                    <td>${c.age}</td>
                    <td>${c.address}</td>
                </tr>
            `).join('')}
        </tbody>
    </table>
`;

        }
    }, 300);
});

document.getElementById('add-criminal-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('criminal-name').value;
    const age = document.getElementById('age').value;
    const address = document.getElementById('address').value;

    const resultDiv = document.getElementById('add-criminal-result');

    try {
        const response = await addCriminal(name, age, address);

        if (response.ok) {
            resultDiv.textContent = 'Criminal added successfully!';
            event.target.reset();
        } else {
            resultDiv.textContent = 'Failed to add criminal. Please try again.';
        }
    } catch (error) {
        console.error(error);
        resultDiv.textContent = 'An error occurred. Please try again.';
    }
});
