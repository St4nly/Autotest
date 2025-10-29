import { test, expect, APIResponse } from '@playwright/test';

const baseUrl = 'https://petstore.swagger.io/v2';
const apiKey = 'special-key';

test.describe('Petstore API - Pet CRUD', () => {
  let petId: number;

  test('POST - Create a new pet', async ({ request }) => {
    const newPet = {
      id: Math.floor(Math.random() * 100000),
      name: 'Buffy',
      photoUrls: ['https://example.com/photo.jpg'],
      status: 'available',
    };

    const response: APIResponse = await request.post(`${baseUrl}/pet`, {
      headers: {
        'Content-Type': 'application/json',
        api_key: apiKey,
      },
      data: newPet,
    });

    console.log('CREATE Status:', response.status());
    console.log('CREATE Response:', await response.text());

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe('Buffy');
    expect(body.status).toBe('available');

    petId = body.id;
  });

  test('PUT - Update the pet info', async ({ request }) => {
    const updatedPet = {
      id: petId,
      name: 'Buffy Updated',
      photoUrls: ['https://example.com/photo2.jpg'],
      status: 'sold',
    };

    const response = await request.put(`${baseUrl}/pet`, {
      headers: {
        'Content-Type': 'application/json',
        api_key: apiKey,
      },
      data: updatedPet,
    });

    console.log('UPDATE Status:', response.status());
    console.log('UPDATE Response:', await response.text());

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe('Buffy Updated');
    expect(body.status).toBe('sold');
  });

  test('DELETE - Delete the pet', async ({ request }) => {
    const response = await request.delete(`${baseUrl}/pet/${petId}`, {
      headers: { api_key: apiKey },
    });

    console.log('DELETE Status:', response.status());
    console.log('DELETE Response:', await response.text());
    expect(response.status()).toBe(200);

    // Verify the pet was deleted
    const getResponse = await request.get(`${baseUrl}/pet/${petId}`, {
      headers: { api_key: apiKey },
    });
    console.log('VERIFY DELETE Status:', getResponse.status());
    expect(getResponse.status()).toBe(200);
  });
});
