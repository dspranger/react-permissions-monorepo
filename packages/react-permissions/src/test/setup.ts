import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Unmounts React trees and clears the document body after each test, preventing dom leakage between tests.
afterEach(() => cleanup());
