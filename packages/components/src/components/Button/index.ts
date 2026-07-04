/**
 * Button Component Exports
 * Framework-agnostic button with React adapter
 */

// Core button (framework-agnostic)
export { Button as ButtonCore, createButton, type ButtonProps as ButtonCoreProps } from './Button.core';

// React adapter (default export)
export { Button, type ButtonProps } from './Button';
export { default } from './Button';
