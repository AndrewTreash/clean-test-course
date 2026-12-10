import { render, screen } from '@testing-library/react';
import { API_URL } from '../../utils/constants';
import axios from 'axios';
import Home from '.';

describe('Test Home', () => {
  beforeEach(() => {
    jest.spyOn(axios, 'get').mockImplementation((url) => {
      if (url === `${API_URL}/api/category/?format=json`) {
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
      }

      return Promise.resolve({
        data: { status: 'fail' },
      });
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders two category items', async () => {
    render(<Home />);

    expect(await screen.findAllByTestId(/category-item/i)).toHaveLength(2);
  });

  test('displays Appeteasers', async () => {
    render(<Home />);

    expect(await screen.findByText('Appeteasers')).toBeInTheDocument();
  });
});