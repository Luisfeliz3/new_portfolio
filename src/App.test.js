import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('lets visitors compare failing and passing payment confirmation runs', () => {
  render(<App />);

  expect(screen.getByRole('status')).toHaveTextContent('Release gate blocked');
  fireEvent.click(screen.getByRole('button', { name: 'Try passing run' }));
  expect(screen.getByRole('status')).toHaveTextContent('Release gate passed');
  expect(screen.getByText('Confirmation shown')).toBeVisible();

  fireEvent.click(screen.getByRole('button', { name: 'Try failing run' }));
  expect(screen.getByRole('status')).toHaveTextContent('Release gate blocked');
  expect(screen.getByText('Confirmation missing')).toBeVisible();
});
