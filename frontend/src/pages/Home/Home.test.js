import { render, screen, waitFor } from '@testing-library/react';
import { API_URL } from '../../utils/constants';
import axios from 'axios';
import Home from '.';

describe('Test Home', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('Test Render', async () => {
    //Arrange: Setup the mock API
    //Listen for any GET requests using the axios module
    const mockGet = jest.spyOn(axios, 'get');
    //Intercept the GET requests and provide a mocked response
    mockGet.mockImplementation((url) => {
      switch (url) {
        case `${API_URL}/api/category/?format=json`:
          return Promise.resolve({
            data: {
              status: 'success',
              data: [
                {
                  id: 1,
                  name: 'Handhelds',
                  description: "So big, you don't need thumbs.",
                },
                {
                  id: 2,
                  name: 'Appeteasers',
                  description: 'Tease the hangry hippo, he get hangrier',
                },
              ],
            },
          });
        default:
          return Promise.resolve({
            data: {
              status: 'fail',
            },
          });
      }
    });

    //Act: Call the Home page
    render(<Home />);

    //Assert: Check the values in the rendered Home page.
    //There should be 2 categories as defined in the mock response above
    expect(await screen.findAllByTestId(/category-item/i)).toHaveLength(2);
    //The word Appeateasers should be in there as defined in the mock response above.
    expect(await screen.findByText('Appeteasers')).toBeInTheDocument();
  });

  test('Negative Test: Test Failed Category call', async () => {
    //Arrange: Setup the mock API
    //Listen for any GET requests using the axios module
    const mockGet = jest.spyOn(axios, 'get');
    mockGet.mockImplementation((url) => {
      switch (url) {
        case `${API_URL}/api/category/?format=json`:
          return Promise.resolve({
            data: {
              status: 'fail',
              data: [
                {
                  id: 1,
                  name: 'Handhelds',
                  description: "So big, you don't need thumbs.",
                },
                {
                  id: 2,
                  name: 'Appeteasers',
                  description: 'Tease the hangry hippo, he get hangrier',
                },
              ],
            },
          });
        default:
          return Promise.resolve({
            data: {
              status: 'fail',
            },
          });
      }
    });
    //Act: Call the Home page
    render(<Home />);
    //Assert: Check the values are NOT in the rendered Home page.  This is because the mocked status value is set to fail.
    expect(screen.queryByTestId(/category-item/i)).not.toBeInTheDocument();
  });

  test('renders categories from the API response', async () => {
    const originalAdapter = axios.defaults.adapter;
    const adapter = jest.fn(async (config) => ({
      config,
      status: 200,
      statusText: 'OK',
      headers: {},
      data: JSON.stringify({
        status: 'success',
        data: [
          { id: 1, name: 'Handhelds', description: "So big, you don't need thumbs." },
          { id: 2, name: 'Appeteasers', description: 'Tease the hangry hippo, he get hangrier' },
        ],
      }),
    }));
    axios.defaults.adapter = adapter;

    try {
      render(<Home />);

      expect(await screen.findAllByTestId(/category-item/i)).toHaveLength(2);
      expect(screen.getByText('Appeteasers')).toBeInTheDocument();
      expect(adapter).toHaveBeenCalledTimes(1);
      expect(adapter).toHaveBeenCalledWith(
        expect.objectContaining({
          method: 'get',
          url: `${API_URL}/api/category/?format=json`,
        })
      );
    } finally {
      axios.defaults.adapter = originalAdapter;
    }
  });
});
