import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../src/App';

describe('TicketHub', () => {
  it('shows event cards and sold-out events', () => {
    render(<App />);
    expect(screen.getAllByRole('article')).toHaveLength(7);
    expect(screen.getByText('Champions League Semi-Final')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled();
  });

  it('filters events by search text', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Search'), 'Jazz');
    expect(screen.getByText('Jazz & Wine Evening')).toBeInTheDocument();
    expect(screen.queryByText('Hamlet - Open Air Theatre')).not.toBeInTheDocument();
  });

  it('filters events by category', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.selectOptions(screen.getByLabelText('Category'), 'Sports');
    expect(screen.getByText('City Derby: United vs Rovers')).toBeInTheDocument();
    expect(screen.queryByText('Jazz & Wine Evening')).not.toBeInTheDocument();
  });

  it('opens and closes the booking dialog', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole('button', { name: 'Book tickets' })[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close booking' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
