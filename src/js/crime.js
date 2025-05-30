import {addCriminal, searchByCrimeName} from './crime-client.js';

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

        const crimes = await searchByCrimeName(query);

        if (!crimes || crimes.length === 0) {
            resultsDiv.textContent = 'No crimes found.';
        } else {
            resultsDiv.innerHTML = `
    <table class="table table-bordered">
        <thead>
            <tr>
                <th>Crime Name </th>
                <th>Number of victims</th>
                <th>Severity Level</th>
            </tr>
        </thead>
        <tbody>
            ${crimes.map(c => `
                <tr>
                    <td>${c.crimeName}</td>
                    <td>${c.numberOfVictims}</td>
                    <td>${c.severityLevel}</td>
                </tr>
            `).join('')}
        </tbody>
    </table>
`;

        }
    }, 300);
});
//add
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
        resultDiv.textContent = 'An error occurred. Please try again with valid inputs.';
    }
});
