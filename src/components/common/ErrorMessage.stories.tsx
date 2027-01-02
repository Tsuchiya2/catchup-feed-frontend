import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { NetworkError as ConnectionError } from '@/lib/api/errors';
import { ErrorMessage } from './ErrorMessage';

/**
 * ErrorMessage Component
 *
 * Displays error messages in an alert with an optional retry button.
 * Uses the Alert component for consistent styling.
 */
const meta = {
  title: 'Common/ErrorMessage',
  component: ErrorMessage,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    error: {
      control: 'text',
      description: 'Error message or Error object',
    },
    onRetry: {
      action: 'retry',
      description: 'Optional retry callback',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
  },
  args: {
    onRetry: fn(),
  },
} satisfies Meta<typeof ErrorMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default error message with retry button
 */
export const Default: Story = {
  args: {
    error: '読み込みに失敗しました。もう一度お試しください。',
    onRetry: fn(),
  },
};

/**
 * Error message from Error object
 */
export const ErrorObject: Story = {
  args: {
    error: new ConnectionError(),
    onRetry: fn(),
  },
};

/**
 * Error message without retry button
 */
export const NoRetry: Story = {
  args: {
    error: 'この操作を行う権限がありません。',
    onRetry: undefined,
  },
};

/**
 * Short error message
 */
export const ShortMessage: Story = {
  args: {
    error: 'エラーが発生しました',
    onRetry: fn(),
  },
};

/**
 * Long error message
 */
export const LongMessage: Story = {
  args: {
    error:
      'ソースを保存できませんでした。フィード URL がすでに登録されているか、使えない URL の可能性があります。URL に問題がなければ、時間をおいてもう一度お試しください。',
    onRetry: fn(),
  },
};

/**
 * Network error
 */
export const NetworkError: Story = {
  args: {
    error:
      'サーバーに接続できませんでした。通信環境を確認するか、時間をおいてもう一度お試しください。',
    onRetry: fn(),
  },
};

/**
 * API error
 */
export const APIError: Story = {
  args: {
    error: 'サーバーで問題が発生しました。時間をおいて、もう一度お試しください。',
    onRetry: fn(),
  },
};

/**
 * Authentication error
 */
export const AuthError: Story = {
  args: {
    error: 'ログインの有効期限が切れました。もう一度ログインしてください。',
    onRetry: undefined,
  },
};

/**
 * Multiple error messages
 */
export const MultipleErrors: Story = {
  render: () => (
    <div className="flex flex-col gap-4 max-w-2xl">
      <ErrorMessage error="記事を読み込めませんでした" onRetry={fn()} />
      <ErrorMessage error="ソースを読み込めませんでした" onRetry={fn()} />
      <ErrorMessage error="ログインの有効期限が切れました。もう一度ログインしてください。" />
    </div>
  ),
};

/**
 * Error in a card context
 */
export const InCardContext: Story = {
  render: () => (
    <div className="max-w-2xl border rounded-lg p-6 bg-card">
      <h2 className="text-xl font-bold mb-4">Recent Articles</h2>
      <ErrorMessage error="最近の記事を読み込めませんでした" onRetry={fn()} />
    </div>
  ),
};

/**
 * Error with custom styling
 */
export const CustomStyling: Story = {
  args: {
    error: '見た目を変えたエラー',
    onRetry: fn(),
    className: 'border-2 shadow-lg',
  },
};
