import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('shows the pipeline summary', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /pipeline summary/i })).toBeInTheDocument();
    expect(screen.getByText(/pushes `latest` and commit-sha tags/i)).toBeInTheDocument();
  });
});
