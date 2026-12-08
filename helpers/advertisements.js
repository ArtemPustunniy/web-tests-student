import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const photoPath = fileURLToPath(new URL('../assets/test-photo.png', import.meta.url));

function uniqueData(overrides = {}) {
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    return {
        title: `RV-${suffix}`,
        description: `Recently viewed test advertisement ${suffix}`,
        price: 5000,
        quantity: 1,
        ...overrides,
    };
}

export async function createAdvertisement(request, auth, overrides = {}) {
    const data = uniqueData(overrides);
    const response = await request.post('/api/v1/advertisement', {
        headers: { Authorization: `Bearer ${auth.token}` },
        multipart: {
            title: data.title,
            description: data.description,
            price: String(data.price),
            quantity: String(data.quantity),
            photos: {
                name: 'test-photo.png',
                mimeType: 'image/png',
                buffer: await readFile(photoPath),
            },
        },
    });
    if (response.status() !== 201) {
        throw new Error(`Advertisement creation failed with status ${response.status()}: ${await response.text()}`);
    }
    return response.json();
}

export async function deleteOwnedAdvertisement(request, auth, id) {
    const getResponse = await request.get('/api/v1/advertisement', { params: { id } });
    if (getResponse.status() === 404) return;
    if (!getResponse.ok()) {
        throw new Error(`Cannot inspect advertisement ${id}: status ${getResponse.status()}`);
    }

    const advertisement = await getResponse.json();
    if (advertisement.user_id !== auth.user.id) {
        throw new Error(`Refusing to delete advertisement ${id}: owner does not match the test user`);
    }

    const deleteResponse = await request.delete('/api/v1/advertisement', {
        params: { id },
        headers: { Authorization: `Bearer ${auth.token}` },
    });
    if (deleteResponse.status() !== 204) {
        throw new Error(`Advertisement ${id} deletion failed with status ${deleteResponse.status()}`);
    }
}
