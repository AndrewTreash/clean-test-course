import { render, screen } from '@testing-library/react';
import App from './App';
import axios from 'axios';
import { BrowserRouter } from 'react-router-dom';

jest.mock('axios');

test('renders the welcome message', async () => {
  axios.get.mockResolvedValue({ data: { status: 'success', data: [] } });
  render(<App />, { wrapper: BrowserRouter });
  expect(await screen.findByText(/Welcome/i)).toBeInTheDocument();
});
