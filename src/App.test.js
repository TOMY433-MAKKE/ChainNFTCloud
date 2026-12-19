// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainNFTCloud title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainNFTCloud/i);
    expect(titleElement).toBeInTheDocument();
});
