import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('adds distinct tasks and toggles completion after the toolchain upgrade', async () => {
  const user = userEvent.setup();
  render(<App />);
  for (const task of ['First task', 'Second task']) {
    await user.type(screen.getByLabelText(/new todo/i), task);
    await user.click(screen.getByRole('button', {name: "add todo"}));
  }
  expect(screen.getByText('First task')).toBeInTheDocument();
  expect(screen.getByText('Second task')).toBeInTheDocument();
  await user.click(screen.getByText('First task'));
  expect(screen.getByText('First task')).toHaveClass('completed');
  expect(screen.getByText('Second task')).not.toHaveClass('completed');
});
