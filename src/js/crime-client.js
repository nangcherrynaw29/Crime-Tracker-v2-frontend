const API_URL = 'http://localhost:8080/api';

export async function searchByCriminalName(query) {
    const url = `${API_URL}/criminals?query=${encodeURIComponent(query)}`;

    const response = await fetch(url, {
        headers: {
            'Accept': 'application/json'
        }
    });

    if (!response.ok) {
        return null;
    }

    return await response.json();
}


export async function addCriminal(criminalName, age, address) {
    const payload = {
        criminalName,
        age,
        address
    };

    const response = await fetch(`${API_URL}/criminals`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    return response;
}