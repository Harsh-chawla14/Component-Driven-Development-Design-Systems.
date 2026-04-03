import '@testing-library/jest-dom';

// Fix for fetch in Jest
global.fetch = jest.fn();