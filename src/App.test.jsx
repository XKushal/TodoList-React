import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test.each([true, false])('adds distinct tasks and toggles completion (randomUUID available: %s)', async (hasRandomUUID) => {
  if (!hasRandomUUID) vi.stubGlobal('crypto', { getRandomValues: crypto.getRandomValues.bind(crypto) });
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

afterEach(() => vi.unstubAllGlobals());
