export async function clearRecentlyViewed(request, auth) {
    const response = await request.delete('/api/v1/recently-viewed', {
        headers: { Authorization: `Bearer ${auth.token}` },
    });
    if (response.status() !== 204) {
        throw new Error(`Recently viewed cleanup failed with status ${response.status()}: ${await response.text()}`);
    }
}
